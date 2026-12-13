# -*- coding: utf-8 -*-
"""v30 of cbse_eng_maths5_ch1 = the live v29 without the "[Image: ...]" lines in answers that lack a picture.

    python3 image_lines.py    reads source_v29.json, writes cbse_eng_maths5_ch1_v30.json

User's rule (12 Dec 2026): the line stays where the question has BOTH its question picture and its solution
picture; if either is missing, the line is removed.
"""
import copy
import io
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
LINE = re.compile(r"\[Image:[^\]\n]*\]")
EXPECT_REMOVED = [9, 14, 16, 21, 23, 30, 32, 45, 57, 59, 61, 63, 71, 83, 89, 91, 93, 95, 97, 99, 112, 114, 116, 120]
EXPECT_KEPT = [38, 40, 128, 130, 132]


def concepts(plan):
    return [c for m in plan["modules"] for s in m["segments"] for t in s["topics"] for c in t["concepts"]]


def pictures(plan):
    return {(n["concept_id"], n.get("image_role")) for m in plan["modules"] for s in m["segments"]
            for t in s["topics"] for n in t["media"] if n["type"] == "image" and n.get("image_url")}


def without_lines(text):
    """The text with each whole "[Image: ...]" line dropped; every other line exactly as it was."""
    lines = text.split("\n")
    for line in lines:
        assert not LINE.search(line) or LINE.fullmatch(line.strip()), line
    return "\n".join(x for x in lines if not LINE.fullmatch(x.strip()))


def main():
    old = json.load(io.open(os.path.join(HERE, "source_v29.json"), encoding="utf-8"))
    assert old["version"] == 29
    plan = copy.deepcopy(old)
    have = pictures(plan)
    cards = concepts(plan)
    removed, kept, count = [], [], 0
    for i, c in enumerate(cards):
        if not any(LINE.search(b.get("text") or "") for b in c["content"]):
            continue
        assert c.get("qt_part") == "answer" and cards[i - 1].get("qt_part") == "question"
        number = int(c["concept_id"].rsplit(".C", 1)[1])
        if (cards[i - 1]["concept_id"], "question") in have and (c["concept_id"], "solution") in have:
            kept.append(number)
            continue
        removed.append(number)
        for b in c["content"]:
            count += len(LINE.findall(b.get("text") or ""))
            for key in ("text", "publication_text"):
                if b.get(key):
                    b[key] = without_lines(b[key])
    assert removed == EXPECT_REMOVED and kept == EXPECT_KEPT and count == 48, (removed, kept, count)

    # nothing but those two text fields of those cards may differ
    for a, b in zip(concepts(old), concepts(plan)):
        x, y = copy.deepcopy(a), copy.deepcopy(b)
        for block_a, block_b in zip(x["content"], y["content"]):
            for key in ("text", "publication_text"):
                if block_a.get(key) != block_b.get(key):
                    assert without_lines(block_a[key]) == block_b[key]
                    block_b[key] = block_a[key]
        assert x == y, a["concept_id"]
    rest_old, rest_new = copy.deepcopy(old), copy.deepcopy(plan)
    for p in (rest_old, rest_new):
        for m in p["modules"]:
            for s in m["segments"]:
                for t in s["topics"]:
                    t["concepts"] = []
    assert rest_old == rest_new

    plan["version"] = 30
    plan["plan_id"] = "cbse_eng_maths5_ch1_v30"
    with io.open(os.path.join(HERE, "cbse_eng_maths5_ch1_v30.json"), "w", encoding="utf-8") as handle:
        json.dump(plan, handle, ensure_ascii=False, indent=2)
    print("removed %d lines from %d answers; kept the lines in %s"
          % (count, len(removed), ", ".join("C%d" % n for n in kept)))


if __name__ == "__main__":
    main()
