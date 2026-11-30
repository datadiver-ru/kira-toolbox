#!/usr/bin/env python3
"""pwned-check: has this password appeared in a known data leak?

Kira's toolbox, https://github.com/datadiver-ru/kira-toolbox (MIT).
Pure Python 3.8+, no third-party libraries.

    python pwned-check.py            # asks for a password, nothing is shown on screen
    python pwned-check.py --many     # check several passwords one after another

How it stays private (k-anonymity, the Have I Been Pwned "range" API):
  1. the password is hashed with SHA-1 on YOUR computer;
  2. only the first 5 characters of the hash are sent to api.pwnedpasswords.com;
  3. the service returns ~800 hash endings that start the same way;
  4. the comparison happens here, locally.
The password itself and its full hash never leave the computer.
"""
import argparse
import getpass
import hashlib
import sys
import urllib.error
import urllib.request

API = "https://api.pwnedpasswords.com/range/"


def leak_count(password):
    digest = hashlib.sha1(password.encode("utf-8")).hexdigest().upper()
    prefix, suffix = digest[:5], digest[5:]
    req = urllib.request.Request(API + prefix, headers={
        "User-Agent": "kira-toolbox-pwned-check",
        "Add-Padding": "true",  # the service pads the answer so its size tells nothing
    })
    with urllib.request.urlopen(req, timeout=15) as resp:
        body = resp.read().decode("ascii", "replace")
    for line in body.splitlines():
        tail, _, count = line.partition(":")
        if tail.strip() == suffix:
            return int(count.strip() or 0)  # padding lines have count 0
    return 0


def verdict(count):
    if count == 0:
        return "✅ Not found in known leaks. Still: use it in one place only."
    if count < 10:
        return f"⚠️ Found in leaks {count} time(s). Change it wherever you use it."
    return f"❌ Found in leaks {count:,} times. Attackers try it first: change it now."


def main():
    ap = argparse.ArgumentParser(description="Check a password against known leaks (k-anonymity).")
    ap.add_argument("--many", action="store_true", help="keep asking until an empty line")
    ap.add_argument("--stdin", action="store_true", help="read one password per line from stdin (for scripts)")
    args = ap.parse_args()

    if args.stdin:
        passwords = (line.rstrip("\r\n") for line in sys.stdin)
    else:
        def ask():
            while True:
                pw = getpass.getpass("Password (hidden, Enter = quit): ")
                if not pw:
                    return
                yield pw
                if not args.many:
                    return
        passwords = ask()

    worst = 0
    for pw in passwords:
        if not pw:
            continue
        try:
            count = leak_count(pw)
        except (urllib.error.URLError, OSError) as e:
            print(f"Could not reach the service: {e}. Nothing was checked.")
            sys.exit(2)
        print(verdict(count))
        worst = max(worst, count)
        del pw
    sys.exit(1 if worst else 0)


if __name__ == "__main__":
    main()
