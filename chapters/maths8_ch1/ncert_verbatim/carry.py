# -*- coding: utf-8 -*-
"""Is every video, picture and tool of live v48 carried into the renumbered file that is uploaded?

    python3 carry.py [plan.json]     default cbse_eng_maths8_ch1.json
    python3 carry.py --http          also ask the server for every file
"""
import collections
import concurrent.futures
import io
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.abspath(os.path.join(HERE, "..", "..", "..")))
from gates.media_content import preflight           # noqa: E402

errors = []
ID = re.compile(r"M\d+\.S\d+\.T\d+\.C\d+(?!\d)(?:\.2D\d+)?(?:\.DONE)?")


def load(path):
    return json.load(io.open(path, encoding="utf-8"))


def topics(p):
    return [t for m in p["modules"] for s in m["segments"] for t in s["topics"]]


def identity(c):
    """What a concept is about, whatever its number."""
    if c.get("qt_part"):
        return (c["qt_part"], c["content"][0].get("coverage_id"))
    return ("lesson", c["concept_name"])


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    old = load(os.path.join(HERE, "source_v48.json"))
    new = load(args[0] if args else os.path.join(HERE, "cbse_eng_maths8_ch1.json"))
    new_id = {v: k for k, v in new["source_metadata"]["ncert_verbatim"]["renumbered_from"].items()}
    old_c = {c["concept_id"]: c for t in topics(old) for c in t["concepts"]}
    new_c = {c["concept_id"]: c for t in topics(new) for c in t["concepts"]}
    new_nodes = [n for t in topics(new) for n in t["media"]]

    done = collections.Counter()
    for t in topics(old):
        for n in t["media"]:
            kind = n["type"]
            if kind == "video":
                found = [x for x in new_nodes if x["type"] == "video" and x.get("video_url") == n["video_url"]]
            elif kind == "image":
                found = [x for x in new_nodes if x["type"] == "image" and x.get("image_url") == n["image_url"]]
            else:
                found = [x for x in new_nodes if x["type"] == "2d_tool" and x["tool_name"] == n["tool_name"]]
            if len(found) != 1:
                errors.append("%s %s: found %d times" % (kind, n["id"], len(found)))
                continue
            m = found[0]
            home = new_c[m["concept_id"]]
            if m["id"] not in home["media_ids"]:
                errors.append("%s is not listed on its concept" % m["id"])
            moved_picture = n["id"] == "M4.S25.T25.C113.IMG2"
            if not moved_picture:
                expect = new_id.get(n["concept_id"], n["concept_id"])
                if m["concept_id"] != expect:
                    errors.append("%s moved from concept %s to %s" % (n["id"], expect, m["concept_id"]))
                was = old_c[n["concept_id"]]
                # question concepts keep their coverage id, lessons keep their name
                if identity(home) != identity(was):
                    errors.append("%s now sits on different content: %s -> %s" % (n["id"], identity(was), identity(home)))
            if kind == "2d_tool":
                suffix = "/%s/%s." % (m["id"], m["id"])
                for key in ("2d_tool_url", "2d_tool_json"):
                    if m[key] != n[key].replace("/%s/%s." % (n["id"], n["id"]), suffix):
                        errors.append("%s %s unexpected: %s" % (m["id"], key, m[key]))
                if m["id"] != n["id"]:
                    for ext in ("tsx", "json"):
                        a = io.open(os.path.join(HERE, "tools_v48", "%s.%s" % (n["id"], ext)), encoding="utf-8").read()
                        b = io.open(os.path.join(HERE, "Tools", m["id"], "%s.%s" % (m["id"], ext)),
                                    encoding="utf-8").read()
                        if ID.sub("ID", a) != ID.sub("ID", b):
                            errors.append("tool copy %s.%s differs in more than its ids" % (m["id"], ext))
                        if n["id"] in b or m["id"] not in b:
                            errors.append("tool copy %s.%s still has the old id" % (m["id"], ext))
            done[kind] += 1

    # the renumbered file itself
    for t in topics(new):
        cids = {c["concept_id"] for c in t["concepts"]}
        have = {x["id"] for x in t["media"]}
        images = {}
        for x in t["media"]:
            if x["concept_id"] not in cids or not x["id"].startswith(x["concept_id"] + "."):
                errors.append("%s is in the wrong place" % x["id"])
            if x["type"] == "image":
                images.setdefault(x["concept_id"], []).append(x["id"])
        for cid, lst in images.items():
            if lst != ["%s.IMG%d" % (cid, i) for i in range(1, len(lst) + 1)]:
                errors.append("image numbering %s: %s" % (cid, lst))
        for c in t["concepts"]:
            errors.extend("%s lists missing %s" % (c["concept_id"], x) for x in c["media_ids"] if x not in have)
            for b in c["content"]:
                for f in ("image_media_id", "solution_image_media_id", "video_media_id"):
                    if b.get(f) and b[f] not in have:
                        errors.append("%s.%s -> missing %s" % (c["concept_id"], f, b[f]))
    tokens = set(re.findall(r"\{\{DIAGRAM:([^}]+)\}\}", json.dumps(new["modules"], ensure_ascii=False)))
    diagrams = {x["id"] for x in new_nodes if x["title"].startswith("DIAGRAM")}
    if tokens != diagrams:
        errors.append("picture tokens do not match: %s" % sorted(tokens ^ diagrams))
    errors.extend("platform preflight: " + p for p in preflight(new))

    total = collections.Counter(n["type"] for t in topics(old) for n in t["media"])
    for kind, label in (("video", "videos"), ("image", "pictures"), ("2d_tool", "tools")):
        print("%-9s carried over %d of %d" % (label, done[kind], total[kind]))

    if "--http" in sys.argv:
        waiting = {x["id"] for x in new_nodes
                   if x["title"].startswith("DIAGRAM") and x.get("context", "").endswith("not generated yet.")}
        urls = [x[k] for x in new_nodes if x["id"] not in waiting
                for k in ("video_url", "image_url", "2d_tool_url", "2d_tool_json") if x.get(k)]

        def status(u):
            return u, subprocess.run(["curl", "-s", "-o", "/dev/null", "-I", "--max-time", "60", "-w", "%{http_code}", u],
                                     capture_output=True, text=True).stdout
        with concurrent.futures.ThreadPoolExecutor(12) as pool:
            got = list(pool.map(status, urls))
        broken = [(u, s) for u, s in got if s != "200"]
        errors.extend("file not reachable (%s): %s" % (s, u) for u, s in broken)
        print("files reachable on the server: %d of %d" % (len(urls) - len(broken), len(urls)))

    print("PROBLEMS: %d" % len(errors))
    for e in errors[:40]:
        print("  -", e)
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
