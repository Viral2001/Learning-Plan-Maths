# -*- coding: utf-8 -*-
"""Proof that the built plan only MOVES the live v28, and that its questions are in the book's order.

    python3 verify.py [plan.json] [--http]
"""
import concurrent.futures
import io
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
# every question of textbooks/class-5/eemm101.pdf that the plan carries, in the order the pages print them
BOOK = """r.thousands r.tok_a r.tok_b
LUDa.Q1abc LUDa.Q1defg LUDa.Q1hi LUDa.Q2read LUDa.Q2write LUDa.Q3 LUDa.Q4 LUDa.Q5
rab.tens rab.hundreds rab.thousands rab.table LUT.Q1 LUT.Q2 LUT.Q3
LUDb.Q1 LUDb.Q2ad LUDb.Q2eh ar.book ar.mathsbook ar.classroom ar.tree_village
pm.river pm.pebbles pm.mira_process pm.mira_explore pm.mira_table pm.mira_asks
LUDc.Q1 LUDc.Q2 LUDc.Q3 LUDc.Q4 LUDc.Q5 LUDc.Q6 LUDc.Q7 LUDc.Q8ab LUDc.Q8cg LUDc.Q9a LUDc.Q9b
kh.mistake kh.eighteen kh.more""".split()
ID = re.compile(r"M\d+\.S\d+(?:\.T\d+(?:\.C\d+)?)?(?![\d])")
errors = []


def load(path):
    return json.load(io.open(path, encoding="utf-8"))


def topics(p):
    return [t for m in p["modules"] for s in m["segments"] for t in s["topics"]]


def walk(o, fn):
    if isinstance(o, dict):
        return {walk(k, fn): walk(v, fn) for k, v in o.items()}
    if isinstance(o, list):
        return [walk(v, fn) for v in o]
    if isinstance(o, str) and not o.startswith("http"):
        return fn(o)
    return o


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    old = load(os.path.join(HERE, "source_v28.json"))
    new = load(args[0] if args else os.path.join(HERE, "cbse_eng_maths5_ch1.json"))
    back = new["source_metadata"]["book_order"]["renumbered_from"]

    def undo(o):
        return walk(o, lambda s: ID.sub(lambda mo: back.get(mo.group(0), mo.group(0)), s))

    goal = new["source_metadata"]["book_order"]["objectives_renumbered_from"]
    was_goal = lambda x: goal.get(x, x) if x else x

    def undo_goals(c):
        c = dict(c)
        c["objective_id"] = was_goal(c["objective_id"])
        for key in ("objective_ids", "mixed_objective_ids", "recap_objective_ids"):
            if key in c:
                c[key] = [was_goal(x) for x in c[key]]
        return c

    if [o["objective_id"] for o in new["objectives"]] != ["O%d" % i for i in range(1, len(old["objectives"]) + 1)]:
        errors.append("objectives are not numbered in order")
    back_goals = {}
    for o in new["objectives"]:
        u = undo(o)
        u["objective_id"] = was_goal(u["objective_id"])
        back_goals[u["objective_id"]] = u
    if back_goals != {o["objective_id"]: o for o in old["objectives"]}:
        errors.append("an objective changed")
    if {k: was_goal(v) for k, v in new["strand_to_objective_map"].items()} != old["strand_to_objective_map"]:
        errors.append("strand map differs")

    old_c = {c["concept_id"]: c for t in topics(old) for c in t["concepts"]}
    new_c = [c for t in topics(new) for c in t["concepts"]]
    renamed = []
    seen = set()
    for c in new_c:
        u = undo_goals(undo(c))
        was = old_c[u["concept_id"]]
        seen.add(u["concept_id"])
        if u["concept_name"] != was["concept_name"]:
            renamed.append("%s: %s -> %s" % (u["concept_id"], was["concept_name"], u["concept_name"]))
            u = json.loads(json.dumps(u, ensure_ascii=False)
                           .replace("[Image: %s:" % u["concept_name"], "[Image: %s:" % was["concept_name"]))
            u["concept_name"] = was["concept_name"]
        if u != was:
            errors.append("concept %s changed: %s" % (was["concept_id"],
                                                      [k for k in set(u) | set(was) if u.get(k) != was.get(k)]))
    if seen != set(old_c) or len(new_c) != len(old_c):
        errors.append("concepts: %d old, %d new" % (len(old_c), len(new_c)))

    old_m = {n["id"]: n for t in topics(old) for n in t["media"]}
    new_m = [n for t in topics(new) for n in t["media"]]
    carried = {"video": 0, "image": 0, "2d_tool": 0}
    for n in new_m:
        u = undo(n)
        was = old_m.get(u["id"])
        if was is None:
            errors.append("unknown media %s" % n["id"])
            continue
        if n["type"] == "2d_tool" and n["id"] != was["id"]:
            for key, ext in (("2d_tool_url", "tsx"), ("2d_tool_json", "json")):
                if not n[key].endswith("/%s/%s.%s" % (n["id"], n["id"], ext)):
                    errors.append("%s %s: %s" % (n["id"], key, n[key]))
                u[key] = was[key]
                a = io.open(os.path.join(HERE, "tools_v28", "%s.%s" % (was["id"], ext)), encoding="utf-8").read()
                b = io.open(os.path.join(HERE, "Tools", n["id"], "%s.%s" % (n["id"], ext)), encoding="utf-8").read()
                if ID.sub("ID", a) != ID.sub("ID", b):
                    errors.append("tool copy %s.%s differs in more than ids" % (n["id"], ext))
                if was["id"] in b or n["id"] not in b:
                    errors.append("tool copy %s.%s still has the old id" % (n["id"], ext))
        if u != was:
            errors.append("media %s changed: %s" % (was["id"],
                                                    [k for k in set(u) | set(was) if u.get(k) != was.get(k)]))
        carried[was["type"]] += 1
    if sorted(undo(n)["id"] for n in new_m) != sorted(old_m):
        errors.append("media set differs: %d old, %d new" % (len(old_m), len(new_m)))

    for t in topics(new):
        cids = {c["concept_id"] for c in t["concepts"]}
        have = {n["id"] for n in t["media"]}
        for n in t["media"]:
            if n["concept_id"] not in cids or not n["id"].startswith(n["concept_id"] + "."):
                errors.append("%s is in the wrong topic" % n["id"])
        for c in t["concepts"]:
            errors.extend("%s lists missing %s" % (c["concept_id"], x) for x in c["media_ids"] if x not in have)
            for b in c["content"]:
                for f in ("image_media_id", "solution_image_media_id", "video_media_id"):
                    if b.get(f) and b[f] not in have:
                        errors.append("%s %s points outside its topic" % (c["concept_id"], f))
    tokens = lambda p: sorted(re.findall(r"\{\{DIAGRAM:([^}]+)\}\}", json.dumps(p["modules"], ensure_ascii=False)))
    if sorted(undo(tokens(new))) != tokens(old):
        errors.append("picture tokens differ")

    order = [c["content"][0]["coverage_id"] for c in new_c if c.get("qt_part") == "question"]
    if order != BOOK:
        errors.append("question order differs from the book: %s" % order)
    for q, a in ((c, new_c[i + 1]) for i, c in enumerate(new_c) if c.get("qt_part") == "question"):
        if a.get("qt_part") != "answer" or a["content"][0]["coverage_id"] != q["content"][0]["coverage_id"]:
            errors.append("%s is not followed by its answer" % q["concept_id"])

    print("cards %d of %d, videos %d, pictures %d, tools %d carried; %d questions checked against the book"
          % (len(new_c), len(old_c), carried["video"], carried["image"], carried["2d_tool"], len(order)))
    print("question numbers that changed: %d" % len(renamed))

    if "--http" in sys.argv:
        urls = sorted({n[k] for n in new_m for k in ("video_url", "image_url", "2d_tool_url", "2d_tool_json")
                       if n.get(k)})

        def status(u):
            return u, subprocess.run(["curl", "-s", "-o", "/dev/null", "-I", "--max-time", "60", "-w", "%{http_code}",
                                      u], capture_output=True, text=True).stdout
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
