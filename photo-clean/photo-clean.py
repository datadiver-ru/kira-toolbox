#!/usr/bin/env python3
"""photo-clean: removes GPS, camera model, dates and other metadata from JPEG and PNG.

Kira's toolbox, https://github.com/datadiver-ru/kira-toolbox (MIT).
Pure Python 3.8+, no third-party libraries, works offline.

    python photo-clean.py --check photo.jpg      # only show what is inside
    python photo-clean.py photo.jpg more.png     # write photo.clean.jpg, more.clean.png
    python photo-clean.py --inplace photo.jpg    # overwrite the original (careful)

The picture itself is not re-encoded: the pixels stay byte-for-byte the same,
only the metadata blocks are dropped. The colour profile (ICC) is kept.
"""
import argparse
import os
import struct
import sys

# --- what we look for inside EXIF, to tell the user what was there -------------------
TAGS = {
    0x010F: "camera maker",
    0x0110: "camera model",
    0x0131: "software",
    0x0132: "date modified",
    0x013B: "artist",
    0x8298: "copyright",
    0x9003: "date taken",
    0xA430: "camera owner",
    0xA431: "camera serial number",
    0xA434: "lens model",
    0xA435: "lens serial number",
}
EXIF_IFD, GPS_IFD = 0x8769, 0x8825
TYPE_SIZE = {1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8}


def _read_ifd(tiff, offset, endian):
    """Returns {tag: (type, count, value_bytes)} for one IFD, ignoring broken entries."""
    out = {}
    if offset + 2 > len(tiff):
        return out
    (n,) = struct.unpack_from(endian + "H", tiff, offset)
    for i in range(min(n, 512)):
        pos = offset + 2 + i * 12
        if pos + 12 > len(tiff):
            break
        tag, typ, count = struct.unpack_from(endian + "HHI", tiff, pos)
        size = TYPE_SIZE.get(typ, 1) * count
        if size <= 4:
            raw = tiff[pos + 8 : pos + 8 + size]
        else:
            (ptr,) = struct.unpack_from(endian + "I", tiff, pos + 8)
            raw = tiff[ptr : ptr + size] if ptr + size <= len(tiff) else b""
        out[tag] = (typ, count, raw)
    return out


def _gps_text(gps, endian):
    """Turns GPS IFD into '55.75580 N, 37.61730 E' when possible."""
    def coord(tag):
        if tag not in gps or len(gps[tag][2]) < 24:
            return None
        nums = struct.unpack(endian + "6I", gps[tag][2][:24])
        vals = [nums[i] / nums[i + 1] if nums[i + 1] else 0 for i in (0, 2, 4)]
        return vals[0] + vals[1] / 60 + vals[2] / 3600

    lat, lon = coord(2), coord(4)
    if lat is None or lon is None:
        return "present"
    ns = gps.get(1, (0, 0, b"N"))[2][:1].decode("ascii", "replace") or "N"
    ew = gps.get(3, (0, 0, b"E"))[2][:1].decode("ascii", "replace") or "E"
    return f"{lat:.5f} {ns}, {lon:.5f} {ew}"


def describe_exif(blob):
    """blob = TIFF data (after 'Exif\\0\\0'). Returns a list of human-readable findings."""
    found = []
    if len(blob) < 8 or blob[:2] not in (b"II", b"MM"):
        return ["EXIF block (unreadable)"]
    endian = "<" if blob[:2] == b"II" else ">"
    (first,) = struct.unpack_from(endian + "I", blob, 4)
    ifd0 = _read_ifd(blob, first, endian)
    tags = dict(ifd0)
    if EXIF_IFD in ifd0 and len(ifd0[EXIF_IFD][2]) >= 4:
        (p,) = struct.unpack(endian + "I", ifd0[EXIF_IFD][2][:4])
        tags.update(_read_ifd(blob, p, endian))
    if GPS_IFD in ifd0 and len(ifd0[GPS_IFD][2]) >= 4:
        (p,) = struct.unpack(endian + "I", ifd0[GPS_IFD][2][:4])
        gps = _read_ifd(blob, p, endian)
        if gps:
            found.append(f"GPS location: {_gps_text(gps, endian)}")
    for tag, name in TAGS.items():
        if tag in tags and tags[tag][0] == 2:
            text = tags[tag][2].rstrip(b"\0").decode("utf-8", "replace").strip()
            if text:
                found.append(f"{name}: {text}")
    return found or ["EXIF block"]


# --- JPEG ---------------------------------------------------------------------------
def _jpeg_end(data, i):
    """i points at the first SOS marker. Returns the offset just after the image's EOI marker
    (or len(data) if there is none). Inside scan data 0xFF is followed by 0x00 or a restart
    marker; anything else is a real marker (another scan, tables in progressive JPEG, or EOI)."""
    n = len(data)
    while i + 4 <= n:
        marker = data[i + 1]
        if marker == 0xD9:
            return i + 2
        (length,) = struct.unpack(">H", data[i + 2 : i + 4])
        i += 2 + length
        if marker != 0xDA:
            continue
        while i + 1 < n:  # entropy-coded data of this scan
            if data[i] == 0xFF and data[i + 1] != 0x00 and not 0xD0 <= data[i + 1] <= 0xD7:
                if data[i + 1] == 0xFF:  # fill byte
                    i += 1
                    continue
                break
            i += 1
        else:
            return n
    return n


def clean_jpeg(data):
    """Returns (clean_bytes, findings). Drops APP1 (EXIF/XMP), APP3-APP15 except Adobe APP14, and comments."""
    if data[:2] != b"\xff\xd8":
        raise ValueError("not a JPEG")
    out, found, i = bytearray(b"\xff\xd8"), [], 2
    while i < len(data):
        if data[i] != 0xFF:
            raise ValueError("broken JPEG structure")
        marker = data[i + 1]
        if marker == 0xFF:  # padding
            i += 1
            continue
        if marker == 0xDA:  # start of scan: picture data, copy as is up to the end of the image
            end = _jpeg_end(data, i)
            out += data[i:end]
            if end < len(data):
                # phones append motion-photo video, extra images or maker data here,
                # often with their own EXIF and GPS
                found.append(f"data after the picture ({len(data) - end} bytes:"
                             " motion photo, extra images or maker data)")
            break
        if 0xD0 <= marker <= 0xD7 or marker == 0x01:
            out += data[i : i + 2]
            i += 2
            continue
        (length,) = struct.unpack(">H", data[i + 2 : i + 4])
        seg = data[i : i + 2 + length]
        body = seg[4:]
        drop = False
        if marker == 0xE1:
            drop = True
            if body.startswith(b"Exif\0\0"):
                found += describe_exif(body[6:])
            elif b"ns.adobe.com/xap" in body[:64]:
                found.append("XMP block (editing history, sometimes location)")
            else:
                found.append("APP1 block")
        elif marker == 0xED:
            drop = True
            found.append("IPTC / Photoshop block (author, captions)")
        elif marker == 0xE2 and body.startswith(b"MPF\0"):
            drop = True  # index of the extra images that are cut off after the picture
            found.append("MPF block (index of extra images)")
        elif marker == 0xFE:
            drop = True
            found.append("comment")
        elif 0xE3 <= marker <= 0xEF and marker != 0xEE:
            drop = True
            found.append(f"APP{marker - 0xE0} block (maker data)")
        if not drop:
            out += seg
        i += 2 + length
    return bytes(out), found


# --- PNG ----------------------------------------------------------------------------
PNG_SIG = b"\x89PNG\r\n\x1a\n"
PNG_DROP = {b"tEXt": "text note", b"iTXt": "text note", b"zTXt": "text note",
            b"eXIf": "EXIF block", b"tIME": "date modified"}


def clean_png(data):
    if not data.startswith(PNG_SIG):
        raise ValueError("not a PNG")
    out, found, i = bytearray(PNG_SIG), [], 8
    while i + 8 <= len(data):
        (length,) = struct.unpack(">I", data[i : i + 4])
        ctype = data[i + 4 : i + 8]
        chunk = data[i : i + 12 + length]
        if ctype in PNG_DROP:
            if ctype == b"eXIf":
                found += describe_exif(data[i + 8 : i + 8 + length])
            elif ctype in (b"tEXt", b"iTXt", b"zTXt"):
                key = data[i + 8 : i + 8 + min(length, 79)].split(b"\0")[0].decode("latin-1")
                found.append(f"text note '{key}'")
            else:
                found.append(PNG_DROP[ctype])
        else:
            out += chunk
        i += 12 + length
        if ctype == b"IEND":
            break
    return bytes(out), found


def process(path, check, inplace):
    with open(path, "rb") as f:
        data = f.read()
    if data[:2] == b"\xff\xd8":
        clean, found = clean_jpeg(data)
    elif data.startswith(PNG_SIG):
        clean, found = clean_png(data)
    else:
        print(f"  skip {path}: only JPEG and PNG are supported")
        return False
    print(f"\n{path}")
    if not found:
        print("  clean already: no metadata found")
        return True
    for item in found:
        print(f"  - {item}")
    if check:
        return True
    if inplace:
        target = path
    else:
        root, ext = os.path.splitext(path)
        target = f"{root}.clean{ext}"
    tmp = target + ".tmp"
    with open(tmp, "wb") as f:
        f.write(clean)
    os.replace(tmp, target)
    print(f"  saved without metadata: {target} ({len(data) - len(clean)} bytes removed)")
    return True


def main():
    ap = argparse.ArgumentParser(description="Remove GPS and other metadata from JPEG/PNG photos.")
    ap.add_argument("files", nargs="+", help="photos or folders")
    ap.add_argument("--check", action="store_true", help="only show metadata, change nothing")
    ap.add_argument("--inplace", action="store_true", help="overwrite originals instead of *.clean.*")
    args = ap.parse_args()

    paths = []
    for p in args.files:
        if os.path.isdir(p):
            for name in sorted(os.listdir(p)):
                if name.lower().endswith((".jpg", ".jpeg", ".png")) and ".clean." not in name:
                    paths.append(os.path.join(p, name))
        else:
            paths.append(p)
    ok = True
    for p in paths:
        try:
            ok &= process(p, args.check, args.inplace)
        except (OSError, ValueError, struct.error) as e:
            print(f"  error {p}: {e}")
            ok = False
    if not args.check and not args.inplace:
        print("\nOriginals are untouched. Note: the photo's 'rotate' flag is removed too,"
              " so a phone photo may show sideways in some viewers.")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
