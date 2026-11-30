"""Makes a test photo with fake EXIF (GPS of Red Square, phone model, date) for photo-clean.

    python tests/make-sample.py any.jpg sample.jpg
The input JPEG gets a synthetic EXIF block; no real location is involved.
"""
import struct
import sys


def ascii_entry(tag, text):
    return tag, 2, text.encode() + b"\0"


def build_ifd(entries, base, next_ifd=0):
    """entries: list of (tag, type, bytes). Returns IFD bytes placed at offset `base`."""
    head = struct.pack("<H", len(entries))
    data_start = base + 2 + 12 * len(entries) + 4
    body, extra = b"", b""
    for tag, typ, raw in entries:
        size = {1: 1, 2: 1, 3: 2, 4: 4, 5: 8}[typ]
        count = len(raw) // size
        if len(raw) <= 4:
            body += struct.pack("<HHI", tag, typ, count) + raw.ljust(4, b"\0")
        else:
            body += struct.pack("<HHII", tag, typ, count, data_start + len(extra))
            extra += raw + (b"\0" if len(raw) % 2 else b"")
    return head + body + struct.pack("<I", next_ifd) + extra


def rational(*pairs):
    return b"".join(struct.pack("<II", a, b) for a, b in pairs)


def make_exif():
    # layout: header(8) | IFD0 | EXIF IFD | GPS IFD
    exif_entries = [ascii_entry(0x9003, "2026:11:28 14:03:51")]
    gps_entries = [
        (0x0001, 2, b"N\0"), (0x0002, 5, rational((55, 1), (45, 1), (2088, 100))),
        (0x0003, 2, b"E\0"), (0x0004, 5, rational((37, 1), (37, 1), (228, 100))),
    ]
    ifd0_entries = [ascii_entry(0x010F, "Xiaomi"), ascii_entry(0x0110, "Redmi Note 13 Pro"),
                    (0x8769, 4, b"\0\0\0\0"), (0x8825, 4, b"\0\0\0\0")]
    ifd0 = build_ifd(ifd0_entries, 8)
    exif_at = 8 + len(ifd0)
    exif = build_ifd(exif_entries, exif_at)
    gps_at = exif_at + len(exif)
    gps = build_ifd(gps_entries, gps_at)
    ifd0_entries[2] = (0x8769, 4, struct.pack("<I", exif_at))
    ifd0_entries[3] = (0x8825, 4, struct.pack("<I", gps_at))
    ifd0 = build_ifd(ifd0_entries, 8)
    tiff = b"II*\0" + struct.pack("<I", 8) + ifd0 + exif + gps
    return b"Exif\0\0" + tiff


def main():
    src, dst = sys.argv[1], sys.argv[2]
    data = open(src, "rb").read()
    assert data[:2] == b"\xff\xd8"
    payload = make_exif()
    app1 = b"\xff\xe1" + struct.pack(">H", len(payload) + 2) + payload
    com = b"\xff\xfe" + struct.pack(">H", 2 + 16) + b"shot by Kira :-)"
    open(dst, "wb").write(data[:2] + app1 + com + data[2:])
    print("sample written:", dst)


if __name__ == "__main__":
    main()
