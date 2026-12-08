# -*- coding: utf-8 -*-
"""Class 5 Ch 11, C45 + C46: stop calling the 4 by 4 and 5 by 5 squares "rectangles".

    python3 -I patch.py        reads cbse_eng_maths5_ch11_v21.before.json (the live v21), writes cbse_eng_maths5_ch11.json

Only the concept and media nodes of M2.S11.T11.C45 / C46 are touched. The 8x2, 16x1, 7x3, 9x1 and 1x8 shapes stay
"rectangle". This script keeps version 21; upload.py then stamps the output as version 22 before sending it, so the
.json committed beside it is the v22 plan.
"""
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "cbse_eng_maths5_ch11_v21.before.json")
OUT = os.path.join(HERE, "cbse_eng_maths5_ch11.json")

# plain phrase swaps, applied to every string inside the C45/C46 nodes
SWAPS = [
    ("three differently shaped rectangles", "three different shapes"),
    ("Three light green rectangles", "Three light green shapes"),
    ("Three amber rectangles", "Three amber shapes"),
    ("Three rectangles", "Three shapes"),
    ("three rectangles", "three shapes"),
    ("all 3 rectangles", "all 3 shapes"),
    ("4 by 4 rectangle", "4 by 4 square"),
    ("5 by 5 rectangle", "5 by 5 square"),
    ("a blue grid rectangle with an orange border", "a blue grid shape with an orange border"),
    ("Every rectangle is divided", "Every shape is divided"),
    ("every rectangle has exactly", "every shape has exactly"),
    ("a rectangle with a number of unit squares", "a shape with a number of unit squares"),
    ("a rectangle whose border", "a shape whose border"),
    ("or rectangles drawn with", "or shapes drawn with"),
]


def fix(s):
    # image prompt: item (1) is the square, all the way up to item (2)
    s = re.sub(r"\(1\) a rectangle of (4 by 4|5 by 5).*?(?=\(2\))",
               lambda m: m.group(0).replace("rectangle", "square"), s, flags=re.S)
    for old, new in SWAPS:
        s = s.replace(old, new)
    # diagram drawing notes: "Rectangle 1/2/3" numbers the three shapes
    s = re.sub(r"\bRectangle ([123])\b", r"Shape \1", s)
    s = re.sub(r"\babove rectangle ([123])\b", r"above shape \1", s)
    return s


def apply(node):
    if isinstance(node, dict):
        return {k: apply(v) for k, v in node.items()}
    if isinstance(node, list):
        return [apply(v) for v in node]
    return fix(node) if isinstance(node, str) else node


def main():
    plan = json.load(open(SRC, encoding="utf-8"))
    topic = plan["modules"][1]["segments"][0]["topics"][0]
    assert topic["topic_id"] == "M2.S11.T11"
    targets = ("M2.S11.T11.C45", "M2.S11.T11.C46")
    done = []
    for i, c in enumerate(topic["concepts"]):
        if c["concept_id"] in targets:
            topic["concepts"][i] = apply(c)
            done.append(c["concept_id"])
    for i, m in enumerate(topic["media"]):
        if m["id"].rsplit(".", 1)[0] in targets:
            new = apply(m)
            # the video's "source" strings are the first 60 characters of the worked question
            if m["type"] == "video":
                cid = m["id"].rsplit(".", 1)[0]
                concept = next(c for c in topic["concepts"] if c["concept_id"] == cid)
                question = next(b["question"] for b in concept["content"] if b.get("question"))
                new["video_script"]["source"] = [question[:60]]
                new["source_video_walkthrough"]["items"] = [question[:60]]
            topic["media"][i] = new
            done.append(m["id"])
    assert len(done) == 8, done
    json.dump(plan, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("patched", done)


if __name__ == "__main__":
    main()
