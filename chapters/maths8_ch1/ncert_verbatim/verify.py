# -*- coding: utf-8 -*-
"""Checks on the built plan (before renumbering) against the live v48 it came from.   python3 verify.py

carry.py then checks the renumbered file that is uploaded."""
import io
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", "..", ".."))
errors = []


def bad(msg):
    errors.append(msg)


def load(name):
    return json.load(io.open(os.path.join(HERE, name), encoding="utf-8"))


def topics(p):
    return [t for m in p["modules"] for s in m["segments"] for t in s["topics"]]


def main():
    old = load("source_v48.json")
    new = load(sys.argv[2] if len(sys.argv) > 2 else "before_renumber.json")
    old_c = {c["concept_id"]: c for t in topics(old) for c in t["concepts"]}
    new_list = [c for t in topics(new) for c in t["concepts"]]
    new_c = {c["concept_id"]: c for c in new_list}
    old_m = {n["id"]: n for t in topics(old) for n in t["media"]}
    new_m = {n["id"]: n for t in topics(new) for n in t["media"]}

    # nothing lost
    if len(new_c) != len(new_list):
        bad("duplicate concept ids")
    if len(new_m) != sum(len(t["media"]) for t in topics(new)):
        bad("duplicate media ids")
    for k in old_c:
        if k not in new_c:
            bad("concept lost: " + k)
    kept = changed = 0
    for k, n in old_m.items():
        if k in new_m:
            if new_m[k] != n:
                bad("media changed: " + k)
                changed += 1
            else:
                kept += 1
        elif not any(x.get("image_url") == n.get("image_url") for x in new_m.values()):
            bad("media lost: " + k)
    urls = lambda p: sorted(n.get(f) for t in topics(p) for n in t["media"]
                            for f in ("video_url", "image_url", "2d_tool_url", "2d_tool_json") if n.get(f))
    missing = set(urls(old)) - set(urls(new))
    if missing:
        bad("urls lost: %s" % sorted(missing))

    # links
    for t in topics(new):
        by_id = {n["id"]: n for n in t["media"]}
        cids = {c["concept_id"] for c in t["concepts"]}
        for n in t["media"]:
            if n["concept_id"] not in cids:
                bad("media %s sits in %s but belongs to %s" % (n["id"], t["topic_id"], n["concept_id"]))
        for c in t["concepts"]:
            for x in c["media_ids"]:
                if x not in by_id:
                    bad("%s lists missing media %s" % (c["concept_id"], x))
            for n in t["media"]:
                if n["concept_id"] == c["concept_id"] and n["id"] not in c["media_ids"]:
                    bad("%s does not list its media %s" % (c["concept_id"], n["id"]))
            for b in c["content"]:
                for f in ("image_media_id", "solution_image_media_id", "video_media_id"):
                    if b.get(f) and b[f] not in by_id:
                        bad("%s.%s -> missing %s" % (c["concept_id"], f, b[f]))
            if not c["content"] or not c["content"][0].get("text", "").strip():
                bad("empty concept " + c["concept_id"])
        images = {}
        for n in t["media"]:
            if n["type"] == "image":
                images.setdefault(n["concept_id"], []).append(n["id"])
        for cid, lst in images.items():
            if lst != ["%s.IMG%d" % (cid, i) for i in range(1, len(lst) + 1)]:
                bad("image numbering %s: %s" % (cid, lst))

    # diagram tokens
    body = json.dumps(new["modules"], ensure_ascii=False)
    tokens = set(re.findall(r"\{\{DIAGRAM:([^}]+)\}\}", body))
    diagrams = {k for k, n in new_m.items() if n["title"].startswith("DIAGRAM")}
    for x in tokens - diagrams:
        bad("token without picture " + x)
    for x in diagrams - tokens:
        bad("picture without token " + x)
    for x in diagrams:
        cid = new_m[x]["concept_id"]
        if "{{DIAGRAM:%s}}" % x not in new_c[cid]["content"][0]["text"]:
            bad("token of %s is not in its own concept" % x)

    # question topics: Q then Ans, nothing else
    for t in topics(new):
        parts = [c.get("qt_part") for c in t["concepts"]]
        if t["topic_name"].startswith("Questions"):
            if parts != ["question", "answer"] * (len(parts) // 2):
                bad("not Q/A pairs: " + t["topic_id"])
            for i, c in enumerate(t["concepts"]):
                want = "%s%d" % ("Q" if i % 2 == 0 else "Ans", i // 2 + 1)
                if not c["concept_name"].endswith(": " + want):
                    bad("name %s %s" % (c["concept_id"], c["concept_name"]))
        elif any(parts):
            bad("question inside a lesson topic: " + t["topic_id"])

    # LaTeX: every $...$ renders; no maths left outside
    formulas = []
    for c in new_list:
        for b in c["content"]:
            fields = [b.get(k) for k in ("text", "publication_text", "question_tex", "answer_tex")]
            fields += b.get("steps_tex") or []
            fields += b.get("lines") or []
            for s in fields:
                if not s:
                    continue
                s = re.sub(r"\{\{DIAGRAM:[^}]+\}\}", " ", s)
                parts = re.split(r"(?<!\\)\$", s)
                if len(parts) % 2 == 0:
                    bad("unbalanced $ in %s: %s" % (c["concept_id"], s[:80]))
                    continue
                formulas += [(c["concept_id"], f) for f in parts[1::2]]
                outside = " ".join(parts[0::2])
                outside = re.sub(r"(?m)^\s*(Answer:)?\s*[123]\. ", " ", outside)
                outside = re.sub(r"\b1\.[123] [A-Z]", " ", outside)
                m = re.search(r"[0-9×÷²³√∛=+<>^\\]", outside)
                if m:
                    bad("maths outside LaTeX in %s: ...%s..." % (c["concept_id"], outside[max(0, m.start() - 30):m.start() + 30]))
    unique = sorted({f for _, f in formulas})
    js = ("const k=require(%s);const f=JSON.parse(require('fs').readFileSync(0,'utf8'));const e=[];"
          "for(const x of f){try{k.renderToString(x,{throwOnError:true,strict:'ignore'})}catch(err){e.push([x,err.message])}}"
          "console.log(JSON.stringify(e))") % json.dumps(os.path.join(ROOT, "Image-Pipeline-Maths", "node_modules", "katex"))
    run = subprocess.run(["node", "-e", js], input=json.dumps(unique), capture_output=True, text=True)
    if run.returncode:
        bad("KaTeX did not run: " + run.stderr[:300])
    else:
        for x, msg in json.loads(run.stdout):
            bad("LaTeX does not render: %s  (%s)" % (x, msg[:100]))

    print("concepts %d -> %d, media %d -> %d (%d identical)" % (len(old_c), len(new_c), len(old_m), len(new_m), kept))
    print("question/answer pairs:", sum(1 for c in new_list if c.get("qt_part") == "question"))
    print("pictures with tokens:", len(diagrams), " distinct formulas rendered:", len(unique))
    print("PROBLEMS: %d" % len(errors))
    for e in errors[:60]:
        print("  -", e)
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
