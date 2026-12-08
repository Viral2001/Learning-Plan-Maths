# -*- coding: utf-8 -*-
"""Class 5 Ch 3: new video briefs for C1, C3, C38, C39 on top of the live v25, uploaded to STAGING as v26 (active).

    python3 -X utf8 build_v26.py          build cbse_eng_maths5_ch3.json from the .before.json, send nothing
    python3 -X utf8 build_v26.py --go     build, upload as a new version, read back and compare with v25

The user's choices on 8 Dec 2026: only the four videos' descriptions change (lesson text and pictures stay), C1's
repeated sentence merged, v26 active, validation stamp skipped. Refuses if v25 is no longer the newest active version or
changed since .before.json was saved.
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
CH = "cbse_eng_maths5_ch3"
API = BASE + "/agentapi/api/lp2/learning-plans/chapter/" + CH
BEFORE = os.path.join(HERE, CH + "_v25.before.json")
OUT = os.path.join(HERE, CH + ".json")

BRIEFS = {
    "M1.S1.T1.C1.VID1": (
        'Hook video: A classroom with the board in front, the door on the left, the window on the right and a plain wall '
        'at the back. Four children stand in the middle, all facing the board. The teacher says "Start spinning!" and the '
        'children turn on the spot, their whole bodies rotating smoothly at slightly different speeds for about 5 seconds. '
        'The teacher says "Stop!" and they stop with a small natural wobble, each facing a different side: window, door, '
        'board and wall. The narrator asks: "Who is facing the window? The door? The board? The wall?" and a spotlight '
        'with a small arrow shows each child\'s direction.'),
    "M1.S2.T2.C3.VID1": (
        'Concept video: A classroom. Ashutosh and Sahana each stand on one spot, one foot fixed, facing the door. '
        'Ashutosh turns slowly until he faces the door again, with his whole body rotating and a full circle traced on '
        'the floor. The narrator explains: "Ashutosh started facing the door and turned until he faced the door again. '
        'This much turn is called a full turn." Sahana then turns until her back is to the door, tracing a half-moon. The '
        'narrator explains: "Sahana turned until she faced the opposite way. This much turn is called a half turn, half '
        'of a full turn." A clock beside each child shows the minute hand turning with them: a full circle for Ashutosh '
        'and half a circle for Sahana. Then the narrator says "The minute hand also makes a full turn when it comes back '
        'to where it started".'),
    "M2.S10.T10.C38.VID1": (
        'Concept video: A tracing paper appears and a circle is traced on it with a bangle. Scissors move slowly around '
        'the line, cut out the circle, and the extra paper falls away. The circle folds in half and opens, showing 2 '
        'equal parts (Fold 1). It folds again into a quarter and opens, showing 4 parts (Fold 2). One more fold makes a '
        'thin wedge, and when it opens, 8 equal parts glow (Fold 3). A straw is placed from the centre to point A and the '
        'parts are numbered 1 to 8. The straw turns step by step as the parts fill: 2/8 = 1/4, 4/8 = 1/2, 6/8 = 3/4 and '
        '8/8 = a full turn. It works this example: the straw turns 5 parts (5/8, shaded yellow), then 2 more parts in the '
        'same direction (2/8, shaded pink), so 5/8 + 2/8 = 7/8. The one part left blinks to show that 1/8 more turn makes '
        'a full turn.'),
    "M2.S10.T10.C39.VID1": (
        'Concept video: A tracing paper appears and a circle is traced on it with a bangle. Scissors move slowly around '
        'the line, cut out the circle, and the extra paper falls away. The circle folds in half into a semicircle. The '
        'semicircle then folds into three equal parts, one side over and one side under, like a fan. When it opens, 6 '
        'equal parts glow. A straw is placed from the centre to point A. It turns 1 part (1/6 turn), then 2 parts (2/6 '
        'turn) as the parts fill. Next, one 1/6 part folds in half along a dashed line and opens into two smaller pieces, '
        'each labelled 1/12, showing that half of a 1/6 turn is a 1/12 turn. It works this example: small 1/12 blocks '
        'slide in and cover the parts one by one. 2 pieces of 1/12 make 1/6, 4 pieces make 2/6, and 6 pieces make 3/6, '
        'which is a half turn.'),
}


def get(url):
    with urllib.request.urlopen(url, timeout=120) as r:
        return json.load(r)


def live(version):
    pj = get(API + "?version=%d" % version)["data"]["plan"]["planJson"]
    return json.loads(pj) if isinstance(pj, str) else pj


def versions():
    return sorted(get(API + "/versions")["data"], key=lambda v: -v["version"])


def leaves(o, path=()):
    if isinstance(o, dict):
        for k, v in o.items():
            yield from leaves(v, path + (k,))
    elif isinstance(o, list):
        for i, v in enumerate(o):
            yield from leaves(v, path + (i,))
    else:
        yield path, o


def build():
    plan = json.load(open(BEFORE, encoding="utf-8"))
    done = []
    for module in plan["modules"]:
        for segment in module["segments"]:
            for topic in segment["topics"]:
                for media in topic.get("media", []):
                    if media["id"] in BRIEFS:
                        assert media["type"] == "video"
                        media["description"] = BRIEFS[media["id"]]
                        done.append(media["id"])
    assert sorted(done) == sorted(BRIEFS), done
    plan.update(version=26, plan_id=CH + "_v26")
    json.dump(plan, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("built v26 with new briefs for", ", ".join(done))
    return plan


def main():
    plan = build()
    if "--go" not in sys.argv:
        return
    rows = versions()
    assert rows[0]["version"] == 25 and rows[0]["isActive"], "newest is no longer an active v25: %s" % rows[0]
    assert live(25) == json.load(open(BEFORE, encoding="utf-8")), "v25 changed since it was saved; stopping"
    spec = importlib.util.spec_from_file_location("upload_lp", os.path.join(ROOT, "upload", "upload_lp.py"))
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    status, text, _ = m.post(BASE + m.PATH + "?activate=true", OUT,
                             {"chapter_master_id": str(plan["chapter_master_id"]), "phase": str(plan["phase"])}, 600)
    print("http", status)
    if status >= 400 or not m.report(json.loads(text)):
        raise SystemExit("upload failed: %s" % text[:600])

    old, new = dict(leaves(live(25))), dict(leaves(live(26)))
    changed = ["/".join(map(str, k)) for k in sorted(set(old) | set(new), key=str) if old.get(k) != new.get(k)]
    links = lambda d: {k: v for k, v in d.items() if isinstance(v, str) and v.startswith("http")}
    print("v25 -> v26 differences:", len(changed))
    for c in changed:
        print("   ", c)
    print("same set of fields:", set(old) == set(new), "| links:", len(links(old)), "identical:", links(old) == links(new))
    sent = dict(leaves(plan))
    print("read-back differs from what was sent in:", ["/".join(map(str, k)) for k in set(sent) | set(new) if sent.get(k) != new.get(k)])
    for v in versions()[:3]:
        print("  v%s %s" % (v["version"], v["status"]))


if __name__ == "__main__":
    main()
