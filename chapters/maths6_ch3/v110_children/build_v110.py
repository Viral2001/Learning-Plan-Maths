# -*- coding: utf-8 -*-
"""Build Class 6 Ch 3 'Number Play' v110 from the live v109: children's appearance and movement written out in ten videos
(beats.py). STAGING only.

    python3 -I build_v110.py          build, check, write out/cbse_eng_maths6_ch3_v110.json and CHANGES.md; send nothing
    python3 -I build_v110.py --go     also upload it ACTIVE (user's decision 4 Dec 2026: active, validation stamp skipped
                                      as for v109), read it back and compare
"""
import copy
import importlib.util
import json
import os
import re
import sys
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
BASE = "https://staging.singularity-learn.com"
API = BASE + "/agentapi/api/lp2/learning-plans/chapter/"
CID, MASTER, OLD, NEW = "cbse_eng_maths6_ch3", 187, 109, 110
SRC = os.path.join(HERE, "source", "%s_v%d.json" % (CID, OLD))
OUT = os.path.join(HERE, "out", "%s_v%d.json" % (CID, NEW))
WORDS = ("ENTER-TOGETHER", "HIGHLIGHT", "WALK", "SHUFFLE", "ENTER-FROM-SIDE", "SHIFT", "RESIZE", "BUBBLE-FILL")
NOTE = "(Note for the video team, not shown on screen.)"

spec = importlib.util.spec_from_file_location("beats", os.path.join(HERE, "beats.py"))
B = importlib.util.module_from_spec(spec)
spec.loader.exec_module(B)


def get(path):
    with urllib.request.urlopen(urllib.request.Request(API + path, headers={"User-Agent": "curl/8"}), timeout=180) as r:
        return json.load(r)["data"]


def plan_of(ver):
    p = get("%s?version=%d" % (CID, ver))["plan"]
    pj = p["planJson"]
    return (json.loads(pj) if isinstance(pj, str) else pj), p


def media_of(plan):
    out = {}
    for m in plan["modules"]:
        for s in m["segments"]:
            for t in s["topics"]:
                for md in t["media"]:
                    assert md["id"] not in out, md["id"]
                    out[md["id"]] = md
    return out


def summary(vid, video_script):
    hs = B.VIDEO_HEIGHTS[vid]
    marks = " ".join(v for b in video_script["beats"] for v in (b.get("marks") or {}).values())
    count = {w: len(re.findall(r"(?<![A-Z-])%s:" % w, marks)) for w in WORDS}
    used = "; ".join("%s %s, %d cm" % (c, B.CAST[c], h) for c, h in sorted(B.H[hs].items()))
    extra = " In the equal-height step each of them is resized to 130 cm." if vid == "M1.S3.T3.C8.VID1" else ""
    return "%s Children used: %s.%s Movements used: %s." % (NOTE, used, extra, ", ".join("%s %d" % (w, count[w]) for w in WORDS))


def build():
    old = json.load(open(SRC, encoding="utf-8"))
    plan = copy.deepcopy(old)
    media = media_of(plan)
    assert sorted(B.EDITS) == sorted(B.VIDEO_HEIGHTS) and len(B.EDITS) == 10
    for vid, edits in B.EDITS.items():
        vs = media[vid]["video_script"]
        by_key = {b["key"]: b for b in vs["beats"]}
        for key, change in edits.items():
            beat = by_key[key]
            for field, value in change.items():
                if field == "marks":
                    unknown = set(value) - set(beat["marks"])
                    assert not unknown, (vid, key, "unknown bookmark", unknown)
                    beat["marks"] = {k: value.get(k, v) for k, v in beat["marks"].items()}
                else:
                    assert field in ("on_screen", "removed", "carries_over", "moves_through", "pause_after") and field in beat, (vid, key, field)
                    beat[field] = copy.deepcopy(value)
        if vid in B.RULE_FIX:
            before, after = B.RULE_FIX[vid]
            assert vs["maths_rules"].count(before) == 1
            vs["maths_rules"] = [after if r == before else r for r in vs["maths_rules"]]
            old_h = by_key["recap_turn"]["marks"]["h"]
            assert "132" not in old_h
        last = vs["beats"][-1]
        last["on_screen"] = last["on_screen"] + "\n" + summary(vid, vs)
    plan["version"] = NEW
    plan["plan_id"] = "%s_v%d" % (CID, NEW)
    plan["_activate"] = True
    plan["source_metadata"]["video_children_v110"] = {
        "from": "%s_v%d" % (CID, OLD),
        "on": "2026-12-04",
        "videos": sorted(B.EDITS),
        "note": "Children's appearance, places, heights and movements written out in the beats of the ten videos that show children "
                "(cast c1 to c8; marks start with the fixed animation words). Narration, mathematics, beat order, photos, video "
                "links and all other media unchanged; one stale 'your turn' height note corrected in M1.S2.T2.C2.VID1.",
    }
    return plan, old


# ---------------------------------------------------------------- checks
def check(plan, old):
    errs = []
    m_new, m_old = media_of(plan), media_of(old)
    assert list(m_new) == list(m_old)
    changed_nodes = [k for k in m_old if m_old[k] != m_new[k]]
    if sorted(changed_nodes) != sorted(B.EDITS):
        errs.append("changed media nodes are %s" % changed_nodes)
    # nothing outside the ten video scripts, the version stamps and the note changed
    a, b = copy.deepcopy(old), copy.deepcopy(plan)
    for p in (a, b):
        for k in ("version", "plan_id", "_activate"):
            p.pop(k, None)
        p["source_metadata"].pop("video_children_v110", None)
        for mid, md in media_of(p).items():
            if mid in B.EDITS:
                md.pop("video_script")
    if a != b:
        errs.append("something outside the ten video scripts changed")
    for vid in B.EDITS:
        o, n = m_old[vid]["video_script"], m_new[vid]["video_script"]
        if [x for x in o if o[x] != n[x]] not in (["beats"], ["maths_rules", "beats"], ["beats", "maths_rules"]):
            errs.append("%s: script keys changed: %s" % (vid, [x for x in o if o[x] != n[x]]))
        if list(o) != list(n) or [x["key"] for x in o["beats"]] != [x["key"] for x in n["beats"]]:
            errs.append(vid + ": script keys or beat order changed")
        for x, y in zip(o["beats"], n["beats"]):
            tag = vid + " " + x["key"]
            if list(x) != list(y):
                errs.append(tag + ": beat fields changed")
            for f in x:
                if x[f] != y[f] and f not in ("marks", "on_screen", "removed", "carries_over", "moves_through", "pause_after"):
                    errs.append(tag + ": changed " + f)
            if list(x.get("marks") or {}) != list(y.get("marks") or {}):
                errs.append(tag + ": bookmarks changed")
            for k, v in (y.get("marks") or {}).items():
                if v == x["marks"][k]:
                    continue
                if k == "tanker":
                    continue
                if not v.startswith(tuple(w + ":" for w in WORDS)):
                    errs.append(tag + " mark %s does not start with an animation word: %s" % (k, v))
                if not v.endswith(".") or re.search(r"\.\s+[A-Z]", v):
                    errs.append(tag + " mark %s is not one sentence: %s" % (k, v))
        # every id used belongs to the video's cast, and every height written next to an id is that child's height
        text = " ".join([b_["on_screen"] + " " + b_["removed"] + " " + b_["moves_through"] + " " + " ".join(b_["carries_over"]) + " "
                         + " ".join((b_.get("marks") or {}).values()) for b_ in n["beats"]])
        heights = B.H[B.VIDEO_HEIGHTS[vid]]
        for c in set(re.findall(r"\bc\d\b", text)):
            if c not in heights:
                errs.append("%s: %s is used but has no height" % (vid, c))
        pairs = re.findall(r"\b(c[1-8]) \((?:[a-z ]+, )?(\d{3}) cm|\b(c[1-8]),? (\d{3}) cm", text)
        for p in pairs:
            c, h = (p[0], p[1]) if p[0] else (p[2], p[3])
            if heights.get(c) != int(h):
                errs.append("%s: %s written as %s cm, should be %s" % (vid, c, h, heights.get(c)))
        for c in heights:
            if c not in text:
                errs.append("%s: cast member %s never mentioned" % (vid, c))
    # mathematics of every line
    for vid, line, bubbles in B.LINES:
        h = [B.H[B.VIDEO_HEIGHTS[vid]][c] for c in line.split()]
        says = [sum(1 for j in (i - 1, i + 1) if 0 <= j < len(h) and h[j] > h[i]) for i in range(len(h))]
        if says != bubbles:
            errs.append("%s line %s gives %s, plan says %s" % (vid, line, says, bubbles))
    h3 = B.H["c3"]
    if [h3[c] for c in "c1 c2 c3 c4 c5".split()] != [120, 125, 140, 145, 150] or [h3[c] for c in "c5 c1 c4 c2 c3".split()] != [150, 120, 145, 125, 140]:
        errs.append("the SHUFFLE lists do not match the cast heights")
    h6 = B.H["c6"]
    line6 = "c1 c3 c5 c4 c2".split()
    if sorted(h6.values())[:2] != sorted((h6[line6[0]], h6[line6[-1]])):
        errs.append("C6: the two shortest are not at the ends")
    for vid in B.VIDEO_HEIGHTS:
        if len(set(B.H[B.VIDEO_HEIGHTS[vid]].values())) != len(B.H[B.VIDEO_HEIGHTS[vid]]):
            errs.append(vid + ": two children share a height")
    # SHUFFLE / WALK counts and the identical pair
    c3, c18 = m_new["M1.S2.T2.C3.VID1"]["video_script"]["beats"], m_new["M1.S3.T3.C18.VID1"]["video_script"]["beats"]
    if c3 != c18:
        errs.append("C3 and C18 (same question) do not have identical beats")
    for vid, want in (("M1.S2.T2.C3.VID1", 1), ("M1.S3.T3.C18.VID1", 1)):
        got = sum(v.count("SHUFFLE:") for b_ in m_new[vid]["video_script"]["beats"] for v in (b_.get("marks") or {}).values())
        if got != want:
            errs.append("%s: %d SHUFFLE" % (vid, got))
    if errs:
        print("\n".join("ERROR " + e for e in errs[:60]))
        raise SystemExit("%d check errors" % len(errs))
    n_marks = sum(1 for v in B.EDITS for x, y in zip(m_old[v]["video_script"]["beats"], m_new[v]["video_script"]["beats"])
                  for k in (x.get("marks") or {}) if x["marks"][k] != y["marks"][k])
    print("checks ok: 10 video scripts changed (%d marks rewritten), narration, bookmarks, beat order, photos, links and all other "
          "%d media nodes identical; %d lines of children recomputed" % (n_marks, len(m_old) - 10, len(B.LINES)))
    kinds = {}
    for md in m_new.values():
        kinds[md["type"]] = kinds.get(md["type"], 0) + 1
    print("media nodes:", kinds, "| with video_url:", sum(1 for x in m_new.values() if x.get("video_url")),
          "| with image_url:", sum(1 for x in m_new.values() if x.get("image_url")))


def changes_md(plan, old):
    m_new, m_old = media_of(plan), media_of(old)
    out = ["# Class 6 Chapter 3 'Number Play', v110: children in the video scripts", "",
           "Built from the live v109 (4 Dec 2026). Only the fields marks, on_screen, removed, carries_over, moves_through and pause_after of the beats below changed.", ""]
    for vid in sorted(B.EDITS, key=lambda v: (int(v.split(".S")[1].split(".")[0]), int(v.split(".C")[1].split(".")[0]))):
        n = m_new[vid]["video_script"]
        out += ["## %s: %s" % (vid, m_new[vid]["title"]), ""]
        for x, y in zip(m_old[vid]["video_script"]["beats"], n["beats"]):
            if x == y:
                continue
            out.append("### beat `%s`" % y["key"])
            for k, v in (y.get("marks") or {}).items():
                if x["marks"][k] != v:
                    out.append("- mark `%s`: %s" % (k, v))
            for f in ("on_screen", "removed", "moves_through", "carries_over", "pause_after"):
                if x[f] != y[f]:
                    out.append("- %s: %s" % (f, "; ".join(y[f]) if isinstance(y[f], list) else y[f]))
            out.append("")
    open(os.path.join(HERE, "CHANGES.md"), "w", encoding="utf-8").write("\n".join(out) + "\n")


def main():
    go = "--go" in sys.argv[1:]
    plan, old = build()
    check(plan, old)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    json.dump(plan, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    changes_md(plan, old)
    print("wrote", OUT, "and CHANGES.md")
    if not go:
        print("dry run, nothing sent (v%d stays the live plan)" % OLD)
        return
    versions = get(CID + "/versions")
    if max(v["version"] for v in versions) != OLD:
        raise SystemExit("newest version is no longer %d: someone added a version, stop" % OLD)
    live, meta = plan_of(OLD)
    if live != old or not meta["isActive"]:
        raise SystemExit("live v%d differs from source/ or is not active: stop" % OLD)
    s = importlib.util.spec_from_file_location("upload_lp", os.path.join(ROOT, "upload", "upload_lp.py"))
    m = importlib.util.module_from_spec(s)
    s.loader.exec_module(m)
    url = BASE + m.PATH + "?activate=true"
    print("POST", url)
    status, text, sent = m.post(url, OUT, {"chapter_master_id": str(MASTER), "phase": "2"}, 600)
    print("http", status, "sent MB", round(sent / 1048576, 2))
    answer = json.loads(text)
    print(json.dumps({k: answer[k] for k in answer if k != "diff"}, ensure_ascii=False)[:1500])
    if status >= 400 or not answer.get("success") or answer.get("validation_errors"):
        raise SystemExit("upload failed")
    back, meta = plan_of(NEW)
    print("v%d meta:" % NEW, {k: meta[k] for k in meta if k != "planJson"})
    print("read-back identical to the local file:", back == plan)
    print("versions after:", [(v["version"], v["status"], v["isActive"]) for v in get(CID + "/versions")[:3]])
    prev, _ = plan_of(OLD)
    print("v%d (now archived) still identical to the saved copy:" % OLD, prev == old)


if __name__ == "__main__":
    main()
