# -*- coding: utf-8 -*-
"""Build v49 of cbse_eng_maths8_ch1 = the live v48 with its text made NCERT word-for-word (content.py).

    python3 build.py    reads source_v48.json (and tools_v48/), writes
                          before_renumber.json     the new plan still on v48's ids, for verify.py
                          cbse_eng_maths8_ch1.json the same plan renumbered: THE FILE THAT IS UPLOADED
                          Tools/<new id>/          copies of the renumbered tools' two files

The upload server only accepts ids numbered 1, 2, 3 ... in reading order, so the final plan is renumbered
(user's decision, 11 Dec 2026). Every video and picture keeps its url. A tool reports "finished" under the id
written inside its own file, so each renumbered tool gets a copy carrying the new id; v48's files stay.

Every concept, media node and url of v48 is carried over. Only these change:
  * lesson concepts: content replaced by the NCERT text;
  * question/answer concepts: wording and answers replaced; some move so the order matches the book;
  * 26 new question/answer pairs, 4 new topics, 13 new picture placeholders;
  * one built picture (the filled 1-17 row, an answer) moves from a lesson to its answer concept.
"""
import copy
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
sys.path.insert(0, REPO)
sys.path.insert(0, HERE)
from core.solutions.schema import tex_to_plain          # noqa: E402
import content as C                                     # noqa: E402

VERSION = 49
DIAGRAM = "DIAGRAM · "
DIR = "https://media.singularity-learn.com/learning_plan_assets/V2/cbse/cbse/english/class_8/mathematics/ch_1/diagram_v1"

ORDER = [
    ("M1", ["M1.S1", "M1.S2", "M1.S3"]),
    ("M2", ["M2.S4", "M2.S5", "M2.S6", "M2.S7", "M2.S9", "M2.S10", "M2.S11", "M2.S12", "M2.S13", "M2.S14",
            "M2.S16", "M2.S17", "M2.S15"]),
    ("M3", ["M3.S18", "M3.S19", "M3.S20", "M3.S21", "M3.S22", "M3.S23", "M3.S26", "M3.S27", "M3.S28", "M3.S24"]),
    ("M4", ["M4.S25", "M4.S29"]),
]
# lesson topics: concept numbers in book order (C27 comes before C26: the book works 36² before it tries 38)
LESSONS = {
    "M1.S1": [1], "M1.S2": [2, 3, 4, 5], "M2.S4": [12, 13, 14, 15, 16], "M2.S6": [25, 27, 26, 28],
    "M2.S9": [35, 36, 37, 38], "M2.S11": [45, 46, 47, 48], "M2.S13": [53, 54, 55], "M2.S16": [66, 67, 68, 69],
    "M3.S18": [76, 77, 78, 79], "M3.S20": [86, 87], "M3.S22": [98, 99, 100], "M3.S26": [88, 89],
    "M3.S28": [112], "M4.S25": [111, 113],
}
PREFIX = {
    "M1.S3": "Which Lockers Stay Open?", "M2.S5": "Squares as Areas, Digits and Zeros",
    "M2.S7": "Squares from Odd Numbers", "M2.S10": "Gaps Between Squares and Triangular Numbers",
    "M2.S12": "Square Roots: The Side from the Area", "M2.S14": "Prime Factors Decide Squares",
    "M2.S17": "Estimating Square Roots", "M2.S15": "Figure it out", "M3.S19": "Cubes: Building with Unit Cubes",
    "M3.S21": "Taxicab Numbers and Cube Patterns", "M3.S23": "Cube Roots by Grouping in Threes",
    "M3.S27": "Successive Differences", "M3.S24": "Figure it out", "M4.S29": "Square Pairs",
}


def topic_id(seg):
    return "%s.T%s" % (seg, seg.split(".S")[1])


def num(cid):
    return int(cid.rsplit(".C", 1)[1])


def plain(t):
    t = t.replace(r"\left", "").replace(r"\right", "")
    t = t.replace(r"\sqrt[3]{\ }", "∛").replace(r"\sqrt{\ }", "√")
    t = re.sub(r"\\sqrt\[3\]\{([^{}]*)\}", "∛\\1", t)
    t = t.replace(r"n^{\text{th}}", "nth").replace(r"\pm", "±").replace(r"\#", "#").replace(r"\_", "_")
    t = t.replace(r"\vdots", "⋮")
    t = re.sub(r"\^3(?!\d)", "³", t)
    t = re.sub(r"\^2(?!\d)", "²", t)
    return tex_to_plain(t)


def token(mid):
    return "{{DIAGRAM:%s}}" % mid


def figure_node(name, concept, n, side):
    f = C.FIGURES[name]
    mid = "%s.IMG%d" % (concept, n)
    url = "%s/%s.png" % (DIR, mid)
    word = {"question": " question figure", "solution": " solution figure", None: " figure"}[side]
    reason = "NCERT prints this figure or table on page %d of the chapter and the text depends on it." % f["page"]
    if name == "circle_32_filled":
        reason = "The answer is an arrangement round a circle; a list of numbers alone does not show it."
    if name == "cube_3":
        reason = "The answer counts the unit cubes of a 3 by 3 by 3 cube, which NCERT draws on page 12."
    node = {
        "id": mid, "type": "image", "title": "%s%s%s" % (DIAGRAM, f["title"], word), "concept_id": concept,
        "home_concept_id": concept, "image_category": "concept", "subtype": "illustration",
        "build_status": "placeholder", "aspect_ratio": "16:9", "image_dimensions": "1920x1080", "image_url": url,
        "planned_url": url, "description": f["alt"], "labels": list(f["text"]),
        "context": "%s. NCERT page %d. PLACEHOLDER: specified, not generated yet." % (f["title"], f["page"]),
        "diagram_spec": {
            "reason": reason, "reason_codes": ["book_figure"], "diagram_type": name, "aspect_ratio": "16:9",
            "alt_text": f["alt"], "visible_text": list(f["text"]), "manim_description": f["draw"],
            "must_not_show": list(f["avoid"]), "accuracy_checks": list(f["checks"]), "derived_from": None,
            "render_note": "16:9 card with logo and watermark, no title banner.",
            "content": {"type": name, "book_page": f["page"], "instructions": f["draw"]},
        },
        "generation_prompt": f["draw"], "negative_prompt": "; ".join(f["avoid"]),
        "accuracy_constraints": "\n".join(f["checks"]),
        "render_source": {"engine": "manim", "scene": "c8_1_" + name, "code_url": "%s/code/%s.py" % (DIR, mid),
                          "style_url": "%s/code/_style.py" % DIR},
        "instructions_for_student": "Compare this with your own working, step by step." if side == "solution"
        else "Look carefully at the figure.",
        "teaching_notes": "Show only after the student has attempted the question." if side == "solution" else "",
        "related_concept_ids": [], "source_image_key": "",
    }
    if side:
        node["image_role"] = side
    return node


def walk(o, fn):
    """fn applied to every string value and key, urls left alone."""
    if isinstance(o, dict):
        return {walk(k, fn): walk(v, fn) for k, v in o.items()}
    if isinstance(o, list):
        return [walk(v, fn) for v in o]
    if isinstance(o, str) and not o.startswith("http"):
        return fn(o)
    return o


def no_long_dashes(plan):
    """The platform check allows no em or en dash. Only the dash character changes, never a word."""
    def fix(s):
        if "\u2014" not in s and "\u2013" not in s:
            return s
        s = re.sub("[ \t]*\u2014[ \t]*", " - ", s).replace("\u2013", "-")
        return re.sub("[ \t]+(?=\n|$)", "", s)
    return walk(plan, fix)


def renumber(plan):
    """Segment, topic and concept numbers 1, 2, 3 ... in reading order; media ids follow their concept.
    Video and picture urls are never touched. Returns (plan, [(old tool id, new tool id)])."""
    names = {}
    seg_n = con_n = 0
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
    token_re = re.compile(r"M\d+\.S\d+(?:\.T\d+(?:\.C\d+)?)?(?![\d])")
    out = walk(plan, lambda s: token_re.sub(lambda mo: names.get(mo.group(0), mo.group(0)), s))
    # a new picture slot has no file yet, so its planned file name follows its new id
    for m in out["modules"]:
        for s in m["segments"]:
            for t in s["topics"]:
                for n in t["media"]:
                    if n.get("build_status") == "placeholder" and n["title"].startswith(DIAGRAM) \
                            and n["context"].endswith("specified, not generated yet."):
                        url = "%s/%s.png" % (DIR, n["id"])
                        n["image_url"] = n["planned_url"] = url
                        n["render_source"]["code_url"] = "%s/code/%s.py" % (DIR, n["id"])
    back = {v: k for k, v in names.items()}
    moves = []
    for m in out["modules"]:
        for s in m["segments"]:
            for t in s["topics"]:
                for n in t["media"]:
                    if n["type"] != "2d_tool":
                        continue
                    concept, suffix = n["id"].rsplit(".", 1)
                    old = "%s.%s" % (back.get(concept, concept), suffix)
                    if old == n["id"]:
                        continue
                    moves.append((old, n["id"]))
                    for key in ("2d_tool_url", "2d_tool_json"):
                        was = "/%s/%s." % (old, old)
                        assert was in n[key], (old, n[key])
                        n[key] = n[key].replace(was, "/%s/%s." % (n["id"], n["id"]))
                    event = (n.get("tool_config") or {}).get("terminal_event")
                    if event and event.get("doneId"):
                        event["doneId"] = n["id"] + ".DONE"
    out["source_metadata"]["ncert_verbatim"]["renumbered_from"] = {v: k for k, v in names.items() if v != k}
    return out, moves


def tool_copies(moves):
    """Each renumbered tool's two files again, with its ids changed and nothing else."""
    ids = re.compile(r"M\d+\.S\d+\.T\d+\.C\d+(?!\d)(?:\.2D\d+)?(?:\.DONE)?")
    for old, new in moves:
        old_concept, new_concept = old.rsplit(".", 1)[0], new.rsplit(".", 1)[0]

        def swap(found, old=old, new=new, old_concept=old_concept, new_concept=new_concept):
            s = found.group(0)
            if s.endswith(".DONE"):             # also the stale ids an earlier renumbering left behind
                return new + ".DONE"
            if s == old:
                return new
            if s == old_concept:
                return new_concept
            raise SystemExit("unexpected id %s inside tool %s" % (s, old))

        folder = os.path.join(HERE, "Tools", new)
        os.makedirs(folder, exist_ok=True)
        for ext in ("tsx", "json"):
            with io.open(os.path.join(HERE, "tools_v48", "%s.%s" % (old, ext)), "rb") as handle:
                text = handle.read().decode("utf-8")
            with io.open(os.path.join(folder, "%s.%s" % (new, ext)), "wb") as handle:
                handle.write(ids.sub(swap, text).encode("utf-8"))


def main():
    src = json.load(io.open(os.path.join(HERE, "source_v48.json"), encoding="utf-8"))
    plan = copy.deepcopy(src)
    assert plan["chapter_id"] == "cbse_eng_maths8_ch1" and plan["version"] == 48

    old_topics = {t["topic_id"]: t for m in plan["modules"] for s in m["segments"] for t in s["topics"]}
    old_segments = {s["segment_id"]: s for m in plan["modules"] for s in m["segments"]}
    concepts = {num(c["concept_id"]): c for t in old_topics.values() for c in t["concepts"]}
    media = {n["id"]: n for t in old_topics.values() for n in t["media"]}
    assert len(concepts) == 113 and len(media) == 105
    old_media_lists = {tid: [n["id"] for n in t["media"]] for tid, t in old_topics.items()}
    rank = {x: i for i, x in enumerate(x for ids_ in old_media_lists.values() for x in ids_)}

    template_q, template_a = copy.deepcopy(concepts[6]), copy.deepcopy(concepts[7])
    next_id = [114]
    new_nodes = {}          # concept id -> new picture nodes
    topic_concepts = {}     # segment id -> concept list in order
    moved_picture = {}

    # ------------------------------------------------------------------ lessons
    for seg, numbers in LESSONS.items():
        out = []
        for n in numbers:
            c = concepts[n]
            cid = c["concept_id"]
            lines = []
            for line in C.LESSON[n]:
                m = re.fullmatch(r"\[\[fig:(\w+)\]\]", line)
                if not m:
                    lines.append(line)
                    continue
                have = [x for x in c["media_ids"] if ".IMG" in x] + [x["id"] for x in new_nodes.get(cid, [])]
                node = figure_node(m.group(1), cid, len(have) + 1, None)
                new_nodes.setdefault(cid, []).append(node)
                lines.append(token(node["id"]))
            text = "\n".join(lines)
            block = {"text": text, "type": "paragraph", "lines": lines, "block_kind": "textbook_text",
                     "publication_text": text}
            refs, video = [], None
            for b in c["content"]:
                refs += [r for r in b.get("ncert_refs") or [] if r not in refs]
                video = video or b.get("video_media_id")
            if refs:
                block["ncert_refs"] = refs
            if video:
                block["video_media_id"] = video
            c["content"] = [block]
            out.append(c)
        topic_concepts[seg] = out

    # ------------------------------------------------------------------ questions and answers
    for _, segs in ORDER:
        for seg in segs:
            if seg not in C.QUESTIONS:
                continue
            out = []
            for i, item in enumerate(C.QUESTIONS[seg], 1):
                pair = []
                for part in ("question", "answer"):
                    if item["old"]:
                        n = item["old"][0 if part == "question" else 1]
                        c = concepts[n]
                        assert c["qt_part"] == part, (n, part)
                        block = copy.deepcopy(c["content"][0])
                        assert len(c["content"]) == 1
                    else:
                        c = copy.deepcopy(template_q if part == "question" else template_a)
                        c["concept_id"] = "%s.C%d" % (topic_id(seg), next_id[0])
                        next_id[0] += 1
                        c["media_ids"] = []
                        c.pop("video_media_ids", None)
                        c["source_media"] = None
                        figure = item.get("kind") == "figure_it_out"
                        block = {"type": "paragraph", "block_kind": "exercise" if figure else "worked_example"}
                        if not figure:
                            block["example_id"] = "E0"
                    cid = c["concept_id"]
                    kind = item["kind"] or block.get("item_kind") or "prompt"
                    if kind == "figure_it_out":
                        block["item_kind"] = "figure_it_out"
                        block.pop("book_kind", None)
                        block["block_kind"] = "exercise"
                        block.pop("example_id", None)
                    else:
                        block["item_kind"] = block["book_kind"] = kind
                    block.update({"ncert_refs": [item["cov"]], "book_number": item["label"],
                                  "coverage_id": item["cov"], "exercise_id": item["cov"]})
                    c["ncert_refs"] = [item["cov"]]
                    for key in ("image_media_id", "solution_image_media_id", "q_figure", "s_figure"):
                        block.pop(key, None)

                    # the picture of this half: an existing diagram stays, a new one is added, or the built row moves in
                    side = "question" if part == "question" else "solution"
                    wanted = item["qfig"] if part == "question" else item["afig"]
                    picture = None
                    existing = [x for x in c["media_ids"] if x in media and media[x]["title"].startswith(DIAGRAM)]
                    if existing:
                        assert not wanted
                        picture = existing[0]
                    elif wanted and wanted.startswith("MOVE:"):
                        old_id = wanted[5:]
                        new_id = cid + ".IMG1"
                        moved_picture[old_id] = new_id
                        picture = new_id
                        c["media_ids"] = c["media_ids"] + [new_id]
                    elif wanted:
                        have = [x for x in c["media_ids"] if ".IMG" in x]
                        node = figure_node(wanted, cid, len(have) + 1, side)
                        new_nodes.setdefault(cid, []).append(node)
                        picture = node["id"]

                    q_tex = "\n".join(item["q"])
                    if part == "question":
                        body = q_tex + ("\n" + token(picture) if picture else "")
                        block.update({"text": body, "question": plain(q_tex), "question_tex": body,
                                      "publication_text": body, "steps": [], "answer": ""})
                        block.pop("steps_tex", None)
                        block.pop("answer_tex", None)
                        if picture:
                            block["image_media_id"] = picture
                    else:
                        block.pop("question_tex", None)
                        head = token(picture) + "\n" if picture else ""
                        if item["src"] == "written":
                            steps = item["steps"]
                            answer = item["answer"]
                            body = head + "\n".join("$%d$. %s" % (k, s) for k, s in enumerate(steps, 1)) + \
                                "\nAnswer: " + answer
                            steps_tex = [head + steps[0]] + steps[1:]
                            answer_tex = answer
                        else:
                            answer = "\n".join(item["ncert"])
                            body = head + ("Answer: " if len(item["ncert"]) == 1 else "Answer:\n") + answer
                            steps, steps_tex = [], []
                            answer_tex = head + answer
                        block.update({"text": body, "publication_text": body, "question": plain(q_tex),
                                      "steps": [plain(s) for s in steps], "steps_tex": steps_tex,
                                      "answer": plain(answer), "answer_tex": answer_tex})
                        if picture:
                            block["solution_image_media_id"] = picture
                    c["content"] = [block]
                    c["concept_name"] = "%s: %s%d" % (PREFIX[seg], "Q" if part == "question" else "Ans", i)
                    pair.append(c)
                out += pair
            topic_concepts[seg] = out

    # ------------------------------------------------------------------ media: the filled row moves to its answer
    assert list(moved_picture) == ["M4.S25.T25.C113.IMG2"]
    for old_id, new_id in moved_picture.items():
        node = media.pop(old_id)
        node.update({"id": new_id, "concept_id": new_id.rsplit(".", 1)[0], "home_concept_id": new_id.rsplit(".", 1)[0],
                     "image_role": "solution", "title": DIAGRAM + "Square Pairs: 1 to 17 in a row solution figure",
                     "context": "Solution figure of Square Pairs: 1 to 17 in a row.",
                     "instructions_for_student": "Compare this with your own working, step by step.",
                     "teaching_notes": "Show only after the student has attempted the question."})
        media[new_id] = node
        concepts[113]["media_ids"] = [x for x in concepts[113]["media_ids"] if x != old_id]

    # ------------------------------------------------------------------ topics and segments
    def new_segment(seg, base_seg, name, summary):
        s = copy.deepcopy(old_segments[base_seg])
        t = copy.deepcopy(old_topics[topic_id(base_seg)])
        s.update({"segment_id": seg, "segment_name": name, "summary": summary, "brief_summary": summary,
                  "detailed_summary": summary, "important_points": [], "recall_questions": [],
                  "segment_objective_ids": []})
        t.update({"topic_id": topic_id(seg), "topic_name": name, "summary": summary, "brief_summary": summary,
                  "detailed_summary": summary, "objective_ids": [], "learning_objectives": [], "key_terms": [],
                  "media": []})
        for key in ("topic_summary", "original_chunk", "publication_chunk"):
            if key in t:
                t[key] = summary
        old_segments[seg] = s
        old_topics[topic_id(seg)] = t
        s["topics"] = [t]
        return s, t

    s26, t26 = new_segment("M3.S26", "M3.S20", "Successive Differences",
                           "We know that the differences between consecutive perfect squares gives the sequence of "
                           "odd numbers.")
    new_segment("M3.S27", "M3.S21", "Questions: Successive Differences", "Practise: Successive Differences.")
    s28, t28 = new_segment("M3.S28", "M3.S20", "A Pinch of History",
                           "The first known list of perfect squares and perfect cubes was compiled by the "
                           "Babylonians as far back as 1700 BCE.")
    new_segment("M4.S29", "M3.S21", "Questions: Square Pairs", "Practise: Square Pairs.")
    t26["key_terms"] = ["successive differences"]
    t28["key_terms"] = ["varga", "ghana", "mula"]
    for t in (t26, t28):
        t["topic_objective"] = None
    old_topics["M3.S27.T27"]["source_topic_ids"] = ["1.2"]
    t28["source_topic_ids"] = ["1.3"]
    old_topics["M4.S29.T29"]["source_topic_ids"] = ["puzzle"]

    # successive differences now has its own lesson topic, so its two objectives go with it
    moved = {concepts[88]["concept_id"], concepts[89]["concept_id"]}
    t20 = old_topics["M3.S20.T20"]
    going = [o for o in plan["objectives"] if o["anchor"][0] in moved]
    ids = [o["objective_id"] for o in going]
    for o in going:
        o["home_topic_id"] = "M3.S26.T26"
    t26["learning_objectives"] = [dict(o, home_topic_id="M3.S26.T26") for o in t20["learning_objectives"]
                                  if o["anchor"][0] in moved]
    t20["learning_objectives"] = [o for o in t20["learning_objectives"] if o["anchor"][0] not in moved]
    t26["objective_ids"] = list(ids)
    t20["objective_ids"] = [x for x in t20["objective_ids"] if x not in ids]
    s26["segment_objective_ids"] = list(ids)
    old_segments["M3.S20"]["segment_objective_ids"] = [
        x for x in old_segments["M3.S20"]["segment_objective_ids"] if x not in ids]

    home = {c["concept_id"]: topic_id(seg) for seg, cs in topic_concepts.items() for c in cs}
    rank.update({moved_picture[k]: rank[k] for k in moved_picture})

    previous = None
    modules = {m["module_id"]: m for m in plan["modules"]}
    for mid, segs in ORDER:
        out = []
        for seg in segs:
            s = old_segments[seg]
            tid = topic_id(seg)
            t = old_topics[tid]
            cs = topic_concepts[seg]
            t["concepts"] = cs
            mine = {c["concept_id"] for c in cs}
            stay = [media[x] for x in old_media_lists.get(tid, []) if x in media and media[x]["concept_id"] in mine]
            came = sorted((n for n in media.values() if n["concept_id"] in mine and n not in stay),
                          key=lambda n: rank[n["id"]])
            lst = stay + came
            for c in cs:
                for node in new_nodes.get(c["concept_id"], []):
                    at = [i for i, n in enumerate(lst) if n["concept_id"] == c["concept_id"] and n["type"] == "image"]
                    lst.insert(at[-1] + 1 if at else len(lst), node)
                    if node["id"] not in c["media_ids"]:
                        pos = [i for i, x in enumerate(c["media_ids"]) if ".IMG" in x]
                        c["media_ids"].insert(pos[-1] + 1 if pos else 0, node["id"])
            t["media"] = lst
            t["concept_bullets"] = [c["concept_name"] for c in cs]
            t["depends_on"] = [previous] if previous else []
            previous = tid
            s["topics"] = [t]
            out.append(s)
        modules[mid]["segments"] = out

    assert sum(len(v) for v in new_nodes.values()) == len(C.FIGURES)
    assert all(cid in home for cid in new_nodes)

    plan["version"] = VERSION
    plan["plan_id"] = "cbse_eng_maths8_ch1_v%d" % VERSION
    plan["_activate"] = True
    plan.setdefault("source_metadata", {})["ncert_verbatim"] = {
        "from": "cbse_eng_maths8_ch1_v48",
        "note": "Lesson text and question/answer wording made word for word with NCERT Ganita Prakash Class 8 "
                "Part I Chapter 1. Questions in book order. Answers NCERT does not print are written step by step. "
                "All videos, images and tools carried over; new pictures are DIAGRAM placeholders.",
        "book_misprints_corrected": ["page 8: '202 = 400' written as 20^2 = 400",
                                     "page 14: cube root of 1000 written as 10, the book prints 3"],
    }
    # successive differences keeps its objective sentence at topic level too
    if going:
        t26["topic_objective"] = {"objective_id": "M3.S26.T26.TOBJ1", "home_topic_id": "M3.S26.T26",
                                  "objective_text": going[0]["objective_text"]}

    # the NCERT coverage index follows the concepts
    coverage = {}
    for m in plan["modules"]:
        for s in m["segments"]:
            for t in s["topics"]:
                for c in t["concepts"]:
                    for ref in c.get("ncert_refs") or []:
                        coverage.setdefault(ref, []).append(c["concept_id"])
    plan["source_metadata"]["ncert_coverage"] = coverage
    all_topics = [t for m in plan["modules"] for s in m["segments"] for t in s["topics"]]
    nodes = [n for t in all_topics for n in t["media"]]
    plan["source_metadata"]["summary_stats"].update({
        "topics": len(all_topics), "concepts": sum(len(t["concepts"]) for t in all_topics),
        "images": sum(n["type"] == "image" for n in nodes),
        "question_topics": sum(t["topic_name"].startswith("Questions") for t in all_topics),
        "question_concepts": sum(c.get("qt_part") == "question" for t in all_topics for c in t["concepts"]),
        "diagram_placeholders": sum(n["title"].startswith(DIAGRAM) for n in nodes),
    })
    plan = no_long_dashes(plan)
    with io.open(os.path.join(HERE, "before_renumber.json"), "w", encoding="utf-8") as handle:
        json.dump(plan, handle, ensure_ascii=False, indent=1)
    plan, moves = renumber(plan)
    out = os.path.join(HERE, "cbse_eng_maths8_ch1.json")
    with io.open(out, "w", encoding="utf-8") as handle:
        json.dump(plan, handle, ensure_ascii=False, indent=1)
    tool_copies(moves)
    print("renumbered; %d tools copied under their new ids" % len(moves))
    n_concepts = sum(len(t["concepts"]) for m in plan["modules"] for s in m["segments"] for t in s["topics"])
    n_topics = sum(len(s["topics"]) for m in plan["modules"] for s in m["segments"])
    n_media = sum(len(t["media"]) for m in plan["modules"] for s in m["segments"] for t in s["topics"])
    print("wrote %s\n  topics %d, concepts %d (was 113), media %d (was 105), new pictures %d" %
          (out, n_topics, n_concepts, n_media, len(C.FIGURES)))


if __name__ == "__main__":
    main()
