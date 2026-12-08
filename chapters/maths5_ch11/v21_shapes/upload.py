# -*- coding: utf-8 -*-
"""Class 5 Ch 11 on STAGING: put v21 back as it was, then upload the C45/C46 wording fix as v22 (active).

    python3 -X utf8 upload.py          dry run, sends nothing
    python3 -X utf8 upload.py --go     send both

The user asked on 8 Dec 2026 for v21 to stay as the old plan so the two can be compared. Run order matters: v21 is
restored first (force=true), then v22 is created, which archives v21. Validation stamp skipped, as approved for this fix.
Refuses if anyone saved the chapter since the first (in place) upload. replace_all is never used.
"""
import importlib.util
import json
import os
import sys
import urllib.request

sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
BASE = "https://staging.singularity-learn.com"
CH = "cbse_eng_maths5_ch11"
API = BASE + "/agentapi/api/lp2/learning-plans/chapter/" + CH
MASTER, PHASE = 213, 2
FIXED = os.path.join(HERE, CH + ".json")
BEFORE = os.path.join(HERE, CH + "_v21.before.json")


def get(url):
    with urllib.request.urlopen(url, timeout=120) as r:
        return json.load(r)


def live(version):
    pj = get(API + "?version=%d" % version)["data"]["plan"]["planJson"]
    return json.loads(pj) if isinstance(pj, str) else pj


def versions():
    return sorted(get(API + "/versions")["data"], key=lambda v: -v["version"])


def same(a, b):
    """Equal apart from the server's own _activate flag."""
    return dict(a, _activate=None) == dict(b, _activate=None)


def send(m, path, force):
    url = BASE + m.PATH + "?activate=true" + ("&force=true" if force else "")
    status, text, _ = m.post(url, path, {"chapter_master_id": str(MASTER), "phase": str(PHASE)}, 600)
    print("http", status, "force" if force else "new version")
    if status >= 400 or not m.report(json.loads(text)):
        raise SystemExit("upload failed: %s" % text[:600])


def main():
    before = json.load(open(BEFORE, encoding="utf-8"))
    fixed = json.load(open(FIXED, encoding="utf-8"))
    rows = versions()
    assert rows[0]["version"] == 21 and rows[0]["isActive"], "newest is no longer an active v21: %s" % rows[0]
    assert same(live(21), fixed), "live v21 changed since the in-place upload; stopping"
    print("checks pass: newest is v21, nobody saved it since the in-place upload")
    if "--go" not in sys.argv:
        print("dry run, nothing sent")
        return
    spec = importlib.util.spec_from_file_location("upload_lp", os.path.join(ROOT, "upload", "upload_lp.py"))
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)

    send(m, BEFORE, force=True)
    assert same(live(21), before), "v21 did not come back as before; v22 not sent"
    print("v21 restored to its original content")

    fixed.update(version=22, plan_id=CH + "_v22")
    json.dump(fixed, open(FIXED, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    send(m, FIXED, force=False)
    assert same(live(22), fixed), "v22 read back differently from what was sent"
    print("v22 read back as sent")
    for v in versions()[:3]:
        print("  v%s %s" % (v["version"], v["status"]), v.get("createdByFirstName") or "")


if __name__ == "__main__":
    main()
