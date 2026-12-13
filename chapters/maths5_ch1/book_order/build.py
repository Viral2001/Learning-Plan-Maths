# -*- coding: utf-8 -*-
"""v29 of cbse_eng_maths5_ch1 = the live v28 with its concepts put in the textbook's order.

    python3 build.py    reads source_v28.json and tools_v28/, writes
                          cbse_eng_maths5_ch1.json   THE FILE THAT IS UPLOADED
                          Tools/<new id>/            copies of the tools whose id changed

Nothing is added, removed or reworded. Cards move, question numbers inside a topic follow the new
grouping, and ids are renumbered 1, 2, 3 ... because the upload server accepts nothing else.

User's decisions (12 Dec 2026): the book's last "Let Us Do" set stays where the book prints it; a book
question split over several cards keeps its cards, placed together; the plan's own teaching and tool
concepts sit just before the questions they prepare for.
"""
import collections
import copy
import io
import json
import os
import re
import subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
CHAPTER, OLD_VERSION, VERSION = "cbse_eng_maths5_ch1", 28, 29

# topics by their number in v28; "PM2" is the second half of the Pastime Mathematics questions, split so that
# the book's worked example (T29) comes before the questions that use it
ORDER = [
    ("M1", ["T1", "T2", "T3", "T4", "T5", "T6", "T10", "T11", "T8", "T9"]),
    ("M2", ["T12", "T13", "T14", "T15", "T18", "T19", "T20", "T21"]),
    ("M3", ["T22", "T23", "T24", "T25", "T26", "T27", "T28", "T29", "PM2", "T16", "T17", "T30", "T31", "T32"]),
]
# question cards (question, answer, question, answer ...) of the topics whose content changes
CARDS = {
    "T9": [17, 18, 22, 23],                                 # Let Us Do Q2: number names, both halves together
    "T13": [37, 38, 39, 40],                                # Let Us Do Q3, Q4
    "T17": list(range(41, 53)) + list(range(61, 71)),       # the book's last Let Us Do, Q1 to Q9
    "T28": [113, 114, 115, 116],                            # river crossing, pile of pebbles
    "PM2": list(range(117, 123)),                           # Mira's "let us explore", table, last question
}
RENUMBER_QUESTIONS = ("T9", "T17")          # two topics were joined into these, so Q1, Q2 ... run again
MODULE_SUMMARY = {
    "M2": (" breaking numbers into tens, hundreds and thousands,", ""),
    "M3": (" three puzzles on a train,", " three puzzles on a train, breaking numbers into tens, hundreds and "
                                         "thousands,"),
}
ID = re.compile(r"M\d+\.S\d+(?:\.T\d+(?:\.C\d+)?)?(?![\d])")


def walk(o, fn):
    """fn applied to every string value and key, urls left alone."""
    if isinstance(o, dict):
        return {walk(k, fn): walk(v, fn) for k, v in o.items()}
    if isinstance(o, list):
        return [walk(v, fn) for v in o]
    if isinstance(o, str) and not o.startswith("http"):
        return fn(o)
    return o


def num(cid):
    return int(cid.rsplit(".C", 1)[1])


def rename(concept, name):
    old = concept["concept_name"]
    concept["concept_name"] = name
    concept["content"] = walk(concept["content"],
                              lambda s: s.replace("[Image: %s:" % old, "[Image: %s:" % name))


def head(url):
    return subprocess.run(["curl", "-s", "-o", "/dev/null", "-I", "--max-time", "60", "-w", "%{http_code}", url],
                          capture_output=True, text=True).stdout


def arrange(plan):
    segment, topic = {}, {}
    for m in plan["modules"]:
        for s in m["segments"]:
            (t,) = s["topics"]
            key = "T%s" % t["topic_id"].split(".T")[1]
            segment[key], topic[key] = s, t
    concepts = {num(c["concept_id"]): c for t in topic.values() for c in t["concepts"]}
    media = collections.defaultdict(list)
    for t in topic.values():
        for n in t["media"]:
            media[n["concept_id"]].append(n)

    segment["PM2"] = copy.deepcopy(segment["T28"])
    topic["PM2"] = segment["PM2"]["topics"][0]
    segment["PM2"]["segment_id"] = "M3.S98"
    topic["PM2"]["topic_id"] = "M3.S98.T98"

    for key, numbers in CARDS.items():
        cards = [concepts[n] for n in numbers]
        if key in RENUMBER_QUESTIONS:
            for i, (q, a) in enumerate(zip(cards[::2], cards[1::2]), 1):
                assert (q["qt_part"], a["qt_part"]) == ("question", "answer")
                prefix = q["concept_name"].rsplit(":", 1)[0]
                for c, name in ((q, "%s: Q%d" % (prefix, i)), (a, "%s: Ans%d" % (prefix, i))):
                    if c["concept_name"] != name:
                        rename(c, name)
        topic[key]["concepts"] = cards
        topic[key]["media"] = [n for c in cards for n in media[c["concept_id"]]]
        topic[key]["concept_bullets"] = [c["concept_name"] for c in cards]

    for m in plan["modules"]:
        keys = dict(ORDER)[m["module_id"]]
        m["segments"] = [segment[k] for k in keys]
        if m["module_id"] in MODULE_SUMMARY:
            was, now = MODULE_SUMMARY[m["module_id"]]
            assert was in m["module_summary"]
            m["module_summary"] = m["module_summary"].replace(was, now)

    previous = None
    for _, keys in ORDER:
        for k in keys:
            topic[k]["depends_on"] = [previous] if previous else []
            previous = topic[k]["topic_id"]

    place = {topic[k]["topic_id"]: i for i, k in enumerate(k for _, keys in ORDER for k in keys)}
    plan["objectives"].sort(key=lambda o: place[o["home_topic_id"]])

    used = [c["concept_id"] for m in plan["modules"] for s in m["segments"] for c in s["topics"][0]["concepts"]]
    assert len(used) == len(set(used)) == len(concepts) == 133, len(used)
    assert sum(len(s["topics"][0]["media"]) for m in plan["modules"] for s in m["segments"]) == \
        sum(len(x) for x in media.values()) == 132


def renumber_objectives(plan):
    """O1, O2, ... in the order the objectives now come: the server refuses any other numbering."""
    names = {o["objective_id"]: "O%d" % i for i, o in enumerate(plan["objectives"], 1)}
    one = lambda x: names[x] if x else x
    for o in plan["objectives"]:
        o["objective_id"] = one(o["objective_id"])
    for m in plan["modules"]:
        for s in m["segments"]:
            s["segment_objective_ids"] = [one(x) for x in s["segment_objective_ids"]]
            for t in s["topics"]:
                t["objective_ids"] = [one(x) for x in t["objective_ids"]]
                for o in t["learning_objectives"]:
                    o["objective_id"] = one(o["objective_id"])
                for c in t["concepts"]:
                    c["objective_id"] = one(c["objective_id"])
                    for key in ("objective_ids", "mixed_objective_ids", "recap_objective_ids"):
                        if key in c:
                            c[key] = [one(x) for x in c[key]]
    plan["strand_to_objective_map"] = {k: one(v) for k, v in plan["strand_to_objective_map"].items()}
    return names


def renumber(plan):
    names, seg_n, con_n = {}, 0, 0
    for mi, m in enumerate(plan["modules"], 1):
        for s in m["segments"]:
            seg_n += 1
            new_seg = "M%d.S%d" % (mi, seg_n)
            names[s["segment_id"]] = new_seg
            for t in s["topics"]:
                new_topic = "%s.T%d" % (new_seg, seg_n)
                names[t["topic_id"]] = new_topic
                for c in t["concepts"]:
                    con_n += 1
                    names[c["concept_id"]] = "%s.C%d" % (new_topic, con_n)
    # "<topic>.TOBJ1" is an objective's own number (already out of step in v28), not a place in the plan
    kept = [[(t.get("topic_objective") or {}).get("objective_id") for t in s["topics"]]
            for m in plan["modules"] for s in m["segments"]]
    out = walk(plan, lambda s: ID.sub(lambda mo: names.get(mo.group(0), mo.group(0)), s))
    for s, ids in zip((s for m in out["modules"] for s in m["segments"]), kept):
        for t, old in zip(s["topics"], ids):
            if old:
                t["topic_objective"]["objective_id"] = old
    return out, names


def tools(plan, names):
    """Each tool whose id changed gets its two files again under the new id. v28's files are never touched."""
    back = {v: k for k, v in names.items()}
    moves = []
    for m in plan["modules"]:
        for s in m["segments"]:
            for t in s["topics"]:
                for n in t["media"]:
                    if n["type"] != "2d_tool":
                        continue
                    concept, suffix = n["id"].rsplit(".", 1)
                    old_concept = back[concept]
                    old = "%s.%s" % (old_concept, suffix)
                    if old == n["id"]:
                        continue
                    new = n["id"]
                    texts = {}
                    for ext in ("tsx", "json"):
                        src = os.path.join(HERE, "tools_v%d" % OLD_VERSION, "%s.%s" % (old, ext))
                        text = io.open(src, "rb").read().decode("utf-8")
                        text = re.sub(re.escape(old) + r"(?!\d)", new, text)
                        texts[ext] = re.sub(re.escape(old_concept) + r"(?!\d)", concept, text)
                    folder = "2dtool"
                    for key, ext in (("2d_tool_url", "tsx"), ("2d_tool_json", "json")):
                        was = "/2dtool/%s/%s.%s" % (old, old, ext)
                        assert n[key].endswith(was), (old, n[key])
                        url = n[key][:-len(was)] + "/2dtool/%s/%s.%s" % (new, new, ext)
                        if head(url) == "200":      # an earlier version owns that folder: never overwrite it
                            have = subprocess.run(["curl", "-s", "--max-time", "90", url], capture_output=True).stdout
                            if have != texts[ext].encode("utf-8"):
                                folder = "2dtool_v%d" % VERSION
                    for key, ext in (("2d_tool_url", "tsx"), ("2d_tool_json", "json")):
                        was = "/2dtool/%s/%s.%s" % (old, old, ext)
                        n[key] = n[key][:-len(was)] + "/%s/%s/%s.%s" % (folder, new, new, ext)
                    event = (n.get("tool_config") or {}).get("terminal_event")
                    if event and event.get("doneId"):
                        event["doneId"] = new + ".DONE"
                    target = os.path.join(HERE, "Tools", new)
                    os.makedirs(target, exist_ok=True)
                    for ext in ("tsx", "json"):
                        with io.open(os.path.join(target, "%s.%s" % (new, ext)), "wb") as handle:
                            handle.write(texts[ext].encode("utf-8"))
                    moves.append((old, new, folder))
    return moves


def main():
    plan = json.load(io.open(os.path.join(HERE, "source_v%d.json" % OLD_VERSION), encoding="utf-8"))
    assert plan["chapter_id"] == CHAPTER and plan["version"] == OLD_VERSION
    arrange(plan)
    objectives = renumber_objectives(plan)
    plan, names = renumber(plan)
    moves = tools(plan, names)
    plan["version"] = VERSION
    plan["plan_id"] = "%s_v%d" % (CHAPTER, VERSION)
    plan["source_metadata"]["book_order"] = {
        "objectives_renumbered_from": {new: old for old, new in objectives.items() if new != old},
        "from": "%s_v%d" % (CHAPTER, OLD_VERSION),
        "note": "Concepts put in the textbook's order; nothing added, removed or reworded.",
        "renumbered_from": {new: old for old, new in names.items() if new != old and not old.endswith((".S98", ".T98"))},
    }
    with io.open(os.path.join(HERE, "%s.json" % CHAPTER), "w", encoding="utf-8") as handle:
        json.dump(plan, handle, ensure_ascii=False, indent=2)
    for old, new, folder in moves:
        print("tool %-22s -> %-22s (%s/)" % (old, new, folder))
    print("built %s v%d" % (CHAPTER, VERSION))


if __name__ == "__main__":
    main()
