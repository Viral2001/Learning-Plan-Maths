# -*- coding: utf-8 -*-
"""Build one Class 11 or 12 learning plan from its authored content.

    python3 -B chapters/_senior_11_12/build.py chapters/maths11_ch4            build + check + write
    python3 -B chapters/_senior_11_12/build.py chapters/maths11_ch4 --check    check only, write nothing
    python3 -B chapters/_senior_11_12/build.py chapters/maths11_ch4 --partial  skip whole-chapter counts
                                                                               (while modules are being written)
    ... --only m1.py,m2.py     load only these module files (implies --partial)
    ... --json /some/draft.json   also write the plan there (for the KaTeX render check)

Writes <chapter_id>.json (Phase 2 upload shape, Class 6-8 question layout: concept topics, each
followed by "Questions: ..." topics holding a question card and an answer card per question) and
LP.md (the design document in the order Section 7 of the master prompt asks for).
All videos, tools and diagrams are written as specs with empty slots; nothing is rendered.
"""
from __future__ import annotations

import importlib.util
import io
import json
import math
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
sys.path.insert(0, ROOT)

import dsl  # noqa: E402
from core.solutions import latex_checker  # noqa: E402
from core.solutions.schema import tex_to_plain  # noqa: E402
from gates import media_content  # noqa: E402

ASSET = ("https://media.singularity-learn.com/learning_plan_assets/V2/cbse/cbse/english/"
         "class_%s/mathematics/ch_%s")
BANNED = re.compile(r"\bNCERT\b|\bCBSE\b|\btextbook\b|\bpage\s+\d+\b", re.IGNORECASE)
BOOK_QID = re.compile(r"^(eg\d+|ex\d+\.\d+\.q\d+|misc\.q\d+)$")
ASSIGN_WORD = {"a": "video", "b": "guided", "c": "independent"}
# the house text of chapter_template/media_specs.py.template
HOUSE_REJECTIONS = [
    "any count of objects, cells, ticks or rows that differs from the numbers stated in the spec",
    "any text beyond the listed visible text, or any listed text misspelled or altered",
    "any board name, publisher name, book title, page number or curriculum branding anywhere in the frame",
    "a hyphen used in place of a minus sign on any labelled number",
]
FLAT_NEGATIVE = (
    "photorealistic rendering, photographic texture, 3D render, studio lighting or depth-of-field blur; gradients, "
    "drop shadows, bevels or glossy highlights; ornamental borders, mascots, emoji or speech bubbles that carry no "
    "information; watermarks, signatures, logos, stock imagery; garbled or misspelled words, invented digits, "
    "duplicated or contradictory labels, handwriting or script fonts, wording in any script other than English; text "
    "cropped at the edge, labels overlapping the object they name; any board name, publisher name, book title, page "
    "number or curriculum branding anywhere in the frame or on any prop; a hyphen used as a minus sign")
ASSIGN_LONG = {"a": "(a) solved in a video", "b": "(b) guided practice with hints",
               "c": "(c) independent practice"}
BLOCK_MAP = {"hook": "hook", "recall": "recall", "explore": "explore", "text": "teaching",
             "definition": "definition", "property": "property", "theorem": "theorem_statement",
             "proof": "proof", "derivation": "derivation", "formula": "formula",
             "teaching_example": "example_walkthrough", "note": "note", "remark": "remark",
             "predict": "predict", "watch_for": "watch_for", "history": "history_note",
             "summary": "summary_points", "checklist": "checklist"}
SEG_ROLE = {"hook": "hook", "recall": "teaching", "explore": "teaching", "understand": "teaching",
            "formalise": "teaching", "derive": "teaching", "apply": "teaching", "practise": "doer",
            "challenge": "doer", "reflect": "recap"}


# ---------------------------------------------------------------------------- loading
def load_py(path, name):
    spec = importlib.util.spec_from_file_location(name, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def load(folder, only=None):
    content = os.path.join(folder, "content")
    ch = load_py(os.path.join(content, "chapter.py"), "chapter_content").CHAPTER
    files = sorted((f for f in os.listdir(content) if re.match(r"m\d+\.py$", f)),
                   key=lambda f: int(f[1:-3]))
    if only:
        files = [f for f in files if f in only]
    modules = [load_py(os.path.join(content, f), "module_%s" % f[:-3]).MODULE for f in files]
    # content/media_mN.py adds the media of module mN (concept images and videos, question videos, diagrams)
    for f, mod in zip(files, modules):
        overlay = os.path.join(content, "media_%s" % f)
        mod.setdefault("diagram_decisions", {})
        if os.path.exists(overlay):
            apply_overlay(mod, load_py(overlay, "media_%s" % f[:-3]).MEDIA)
    apply_tools(ch, modules, folder, strict=not only)
    return ch, modules


def apply_overlay(mod, media):
    unknown = set(media) - {"cards", "questions", "diagrams", "replace_videos"}
    if unknown:
        raise SystemExit("%s media: unknown keys %s" % (mod["mid"], sorted(unknown)))
    cards = {}
    for entry in mod["topics"]:
        for c in entry.get("concepts") or []:
            cards.setdefault(c["name"], []).append(c)
    items = {x["qid"]: x for x in mod["questions"]}
    for name, add in media.get("cards", {}).items():
        if len(cards.get(name) or []) != 1:
            raise SystemExit("%s media: no single teaching card named %r (cards: %s)" % (mod["mid"], name, list(cards)))
        card = cards[name][0]
        if set(add) - {"image", "video"}:
            raise SystemExit("%s media card %r: only image and video" % (mod["mid"], name))
        if add.get("image"):
            # an older figure without a label list may be restated here; a complete one may not be overwritten
            if card["diagrams"] and card["diagrams"][0].get("labels"):
                raise SystemExit("%s media: card %r already has an image" % (mod["mid"], name))
            card["diagrams"] = [add["image"]] + card["diagrams"][1:]
        if add.get("video"):
            if card["videos"]:
                raise SystemExit("%s media: card %r already has a video (use replace_videos)" % (mod["mid"], name))
            card["videos"] = [add["video"]]
    for qid, add in media.get("questions", {}).items():
        if qid not in items:
            raise SystemExit("%s media: unknown question %r" % (mod["mid"], qid))
        if set(add) - {"video", "q_diagram", "s_diagram"}:
            raise SystemExit("%s media question %s: only video, q_diagram, s_diagram" % (mod["mid"], qid))
        for key, value in add.items():
            if items[qid][key]:
                raise SystemExit("%s media: question %s already has a %s" % (mod["mid"], qid, key))
            items[qid][key] = value
    for vid, new in media.get("replace_videos", {}).items():
        hits = 0
        for c in [c for group in cards.values() for c in group]:
            for i, v in enumerate(c["videos"]):
                if v["vid"] == vid:
                    c["videos"][i], hits = new, hits + 1
        for x in items.values():
            if x["video"] and x["video"]["vid"] == vid:
                x["video"], hits = new, hits + 1
        if hits != 1:
            raise SystemExit("%s media: replace_videos %s matched %d videos" % (mod["mid"], vid, hits))
    mod["diagram_decisions"] = dict(mod.get("diagram_decisions") or {}, **media.get("diagrams", {}))


def apply_tools(ch, modules, folder, strict=True):
    """content/tools.py: TOOLS = {card name: tool(...)} and TRIAGE = [rows of the chapter-to-tool table]."""
    path = os.path.join(folder, "content", "tools.py")
    ch["tool_triage"] = []
    if not os.path.exists(path):
        return
    mod = load_py(path, "tools_content")
    cards = {}
    for m in modules:
        for entry in m["topics"]:
            for c in entry.get("concepts") or []:
                cards.setdefault(c["name"], []).append(c)
    for name, spec in mod.TOOLS.items():
        if len(cards.get(name) or []) != 1:
            if strict:
                raise SystemExit("tools.py: no single teaching card named %r" % name)
            continue
        if cards[name][0]["tool"]:
            raise SystemExit("tools.py: card %r already has a tool" % name)
        cards[name][0]["tool"] = spec
    ch["tool_triage"] = [list(r) for r in getattr(mod, "TRIAGE", [])]


# ---------------------------------------------------------------------------- text helpers
_MATRIX_RE = re.compile(r"\\begin\{(bmatrix|vmatrix|pmatrix|matrix|cases|aligned)\}(.*?)\\end\{\1\}", re.S)


def _flat_matrix(m):
    rows = [r.strip() for r in re.split(r"\\\\(?:\[[^\]]*\])?", m.group(2)) if r.strip()]
    body = "; ".join(", ".join(c.strip().rstrip(",") for c in r.split("&") if c.strip()) for r in rows)
    return {"vmatrix": "|%s|", "cases": "{%s}", "aligned": "%s"}.get(m.group(1), "[%s]") % body


_PLAIN_WORDS = {"ne": "\u2260", "neq": "\u2260", "le": "\u2264", "leq": "\u2264", "ge": "\u2265", "geq": "\u2265",
                "pm": "\u00b1", "Rightarrow": "=>", "implies": "=>", "iff": "<=>", "Leftrightarrow": "<=>",
                "to": "->", "rightarrow": "->", "ldots": "...", "cdots": "...", "dots": "...", "vdots": "...",
                "prime": "'", "quad": " ", "qquad": " "}


def to_plain(text):
    s = _MATRIX_RE.sub(_flat_matrix, text)
    s = s.replace(r"\left", "").replace(r"\right", "")
    s = re.sub(r"\\(?:overline|bar)\{((?:[^{}]|\{[^{}]*\})*)\}", r"conj(\1)", s)
    s = re.sub(r"(?<=[A-Za-z0-9}])(?=\\(?:sin|cos|tan|cot|sec|csc)(?![a-z]))", " ", s)
    # "-\sin\theta" must not become "sintheta"
    s = re.sub(r"\\(sin|cos|tan|cot|sec|csc|log)\s*(?=\\)", r"\\\1 ", s)
    s = s.replace(r"\dfrac", r"\frac").replace(r"\tfrac", r"\frac").replace(r"\%", "%")
    # a trigonometric function of a fraction keeps its brackets: "tan (a)/(2)" would read as tan(a) / 2
    s = re.sub(r"\\(sin|cos|tan|cot|sec|csc)\s*\\frac\{([^{}]*)\}\{([^{}]*)\}", r"\\\1((\2)/(\3))", s)
    s = re.sub(r"\\(?:mathbb|mathbf|operatorname)\{([^{}]*)\}", r"\1", s)
    s = re.sub(r"\\([a-zA-Z]+)", lambda m: _PLAIN_WORDS.get(m.group(1), m.group(0)), s)
    return tex_to_plain(s)


def label_of(item, counters):
    """(question card name, answer card name) for a question dict inside one Questions topic."""
    qid, kind = item["qid"], item["kind"]
    if kind == "example":
        base = "Example %s" % qid[2:]
        return "%s: Q" % base, "%s: Ans" % base
    m = re.match(r"ex(\d+\.\d+)\.q(\d+)$", qid)
    if m:
        return "Exercise %s: Q%s" % m.groups(), "Exercise %s: Ans%s" % m.groups()
    m = re.match(r"misc\.q(\d+)$", qid)
    if m:
        return "Miscellaneous Exercise: Q%s" % m.group(1), "Miscellaneous Exercise: Ans%s" % m.group(1)
    base = {"diag": "Starting Check", "mcq": "Multiple Choice", "ar": "Assertion and Reason",
            "case": "Case Study", "hots": "Think Deeper", "exit": "Exit Check",
            "test": "Chapter Test"}[kind]
    counters[base] = counters.get(base, 0) + 1
    n = counters[base]
    if kind in ("ar", "case", "hots") and n == 1:
        return "%s: Q" % base, "%s: Ans" % base
    return "%s: Q%d" % (base, n), "%s: Ans%d" % (base, n)


def book_label(qid, kind):
    if kind == "example":
        return "Example %s" % qid[2:]
    m = re.match(r"ex(\d+\.\d+)\.q(\d+)$", qid)
    if m:
        return "Exercise %s, Q%s" % m.groups()
    m = re.match(r"misc\.q(\d+)$", qid)
    if m:
        return "Miscellaneous Exercise, Q%s" % m.group(1)
    return {"diag": "Starting Check", "mcq": "Multiple Choice", "ar": "Assertion and Reason",
            "case": "Case Study", "hots": "Think Deeper", "exit": "Exit Check",
            "test": "Chapter Test"}[kind] + " (%s)" % qid


def seconds(stamp):
    parts = [int(p) for p in re.findall(r"\d+", stamp.split("-")[0])]
    return parts[0] * 60 + parts[1] if len(parts) >= 2 else (parts[0] * 60 if parts else 0)


def number_list(numbers, prefix=""):
    """[1, 3, 7, 8, 9] -> "1, 3 and 7 to 9" (with prefix "Q": "Q1, Q3 and Q7 to Q9")."""
    numbers = sorted(numbers)
    runs = [[numbers[0]]]
    for n in numbers[1:]:
        if n == runs[-1][-1] + 1:
            runs[-1].append(n)
        else:
            runs.append([n])
    parts = []
    for r in runs:
        if len(r) >= 3:
            parts.append("%s%d to %s%d" % (prefix, r[0], prefix, r[-1]))
        else:
            parts += ["%s%d" % (prefix, n) for n in r]
    return parts[0] if len(parts) == 1 else "%s and %s" % (", ".join(parts[:-1]), parts[-1])


def qtopic_name(entry, repeated):
    """A group used by more than one Questions topic (Example, Exercise x.y) gets its numbers in the name."""
    group = entry["group"]
    if group not in repeated:
        return "Questions: %s" % group
    numbers = [int(re.search(r"(\d+)$", qid).group(1)) for qid in entry["qids"]]
    if group == "Example":
        return "Questions: %s %s" % ("Example" if len(numbers) == 1 else "Examples", number_list(numbers))
    return "Questions: %s (%s)" % (group, number_list(numbers, "Q"))


# ---------------------------------------------------------------------------- media nodes
class Media:
    def __init__(self, ch):
        self.ch = ch
        self.base = ASSET % (ch["grade"], ch["number"])
        self.where = "Class %s '%s'" % (ch["grade"], ch["name"])

    def video(self, mid, cid, v, role, serves=()):
        url = "%s/video/%s.mp4" % (self.base, mid)
        return {
            "id": mid, "type": "video", "subtype": "generated", "title": v["title"],
            "concept_id": cid, "home_concept_id": cid, "related_concept_ids": [],
            "video_url": url, "planned_url": url, "serves_items": list(serves),
            "aspect_ratio": "16:9", "video_role": role, "build_status": "placeholder",
            "description": v["summary"],
            "context": "%s. %s video %s, book pages %s." % (self.where, v["category"], v["vid"], v["pages"]),
            "teaching_notes": "Learning objective: %s Key takeaway: %s" % (v["objective"], v["takeaway"]),
            "instructions_for_student": (
                "Try the question in your notebook first. Then watch, and pause to answer whenever the video asks "
                "you to." if role == "exercise" else "Watch, and pause to answer whenever the video asks you to."),
            "video_duration_seconds": int(round(v["minutes"] * 60)),
            "interactive": True,
            "interaction_points": [
                {"id": "%s.P%d" % (mid, i), "at_s": seconds(p[0]), "type": "open", "prompt": p[1],
                 "answer": p[2], "pause_s": 10} for i, p in enumerate(v["pauses"], 1)],
            "video_spec": {
                "video_id": v["vid"], "title": v["title"], "covered_concept": v["concept"],
                "source_pages": v["pages"], "learning_objective": v["objective"], "category": v["category"],
                "explanation_sequence": [{"time": s[0], "said": s[1], "shown": s[2]} for s in v["scenes"]],
                "equations_and_diagrams": v["equations"], "examples": v["examples"],
                "pauses": [{"time": p[0], "prompt": p[1], "expected_answer": p[2]} for p in v["pauses"]],
                "key_takeaway": v["takeaway"], "suggested_minutes": v["minutes"],
                "post_video_check": [{"question": a, "answer": b} for a, b in v["post_check"]],
            },
        }

    def tool15(self, mid, cid, t, objective_id):
        config = {
            "tool_id": "tool_%s" % t["tid"].lower().replace("-", "_"),
            "tool_objective": t["objective"], "purpose": t["purpose"], "tool_type": t["tool_type"],
            "placement": {"beat": t["stage"], "where": t["concept"]},
            "screen": t["interface"], "student_does": t["actions"], "challenges": t["actions"],
            "tasks": t["actions"], "predict_first": " ".join(t["predict"]),
            "predictions": t["predict"], "done_when": t["notice"], "notice": t["notice"],
            "feedback": ["%s: %s" % (a, b) for a, b in t["feedback"]],
            "extension": t["challenge"], "maths_rules": t["rules"], "accessibility": t["accessibility"],
            "time_minutes": t["minutes"], "objective_id": objective_id,
            "tool_questions": {"status": "placeholder", "note": "Questions are authored when the tool is built; "
                               "the tasks and predictions are the brief.",
                               "learn": {"count": 0, "items": []}, "practice": {"count": 0, "items": []}},
        }
        steps = " ".join("%d. %s" % (i, s) for i, s in enumerate(t["actions"], 1))
        return {
            "id": mid, "type": "2d_tool", "subtype": "simulation", "title": t["title"],
            "tool_name": t["title"], "tool_id": config["tool_id"],
            "concept_id": cid, "home_concept_id": cid, "related_concept_ids": [], "reused_in_topics": [],
            "2d_tool_url": "%s/2dtool_v3/%s/%s.tsx" % (self.base, mid, mid),
            "2d_tool_json": "", "publication_id": 1, "build_status": "placeholder",
            "description": "%s %s Tool type: %s. On screen: %s" % (t["purpose"], t["notice"], t["tool_type"],
                                                                  " ".join(t["interface"])),
            "context": "%s. Tool %s, book pages %s, %s stage." % (self.where, t["tid"], t["pages"], t["stage"]),
            "tool_config": config,
            "teaching_notes": ["Ask for the prediction before the student touches anything.",
                               "The student should conclude: %s" % t["notice"]],
            "instructions_for_student": steps,
        }

    def tool(self, mid, cid, t, objective_id, card_name):
        fb_events = [{"event": e, "response": r} for e, r in t["feedback"]]
        config = {
            # the 21 fields of the developer-ready template (Interactive Math Tool Design Framework, Deliverable 6)
            "tool_id": t["tid"], "tool_name": t["name"], "class_subject": t["class_subject"],
            "chapter": t["chapter"], "reference": t["reference"], "exact_concept": t["concept"],
            "tool_category": t["category"], "ui_pattern": t["ui_pattern"],
            "learning_objective": t["objective"], "core_learning_experience": t["experience"],
            "initial_screen": t["initial_screen"],
            "main_interactive_objects": [{"name": n, "kind": k, "spec": x} for n, k, x in t["objects"]],
            "linked_representations": t["representations"],
            "student_actions": t["actions"], "interaction_behaviour": t["behaviour"],
            "mathematical_rules": t["rules"],
            "visual_response": [{"action": a, "response": r} for a, r in t["visual_response"]],
            "feedback_mechanism": {
                "events": fb_events,
                "hint_ladder": {"tier_1_visual_spotlight": t["hints"][0], "tier_2_conceptual_nudge": t["hints"][1],
                                "tier_3_worked_micro_step": t["hints"][2]},
                "timing": {p["name"]: p["feedback"] for p in t["phases"]}},
            "interaction_flow": t["flow"], "phases": t["phases"],
            "challenge": [{"tier": a, "task": b, "acceptance": c} for a, b, c in t["challenge"]],
            "completion_state": t["completion"], "reset_replay": t["reset"], "ui_constraints": t["constraints"],
            # keys the Class 6-8 tool pipeline already reads, filled from the fields above
            "tool_objective": t["objective"], "tool_type": t["category"],
            "placement": {"card": card_name, "also_used_on": t["also_used_on"], "flow": t["flow"]},
            "screen": t["representations"], "student_does": t["actions"],
            "tasks": [b for _, b, _ in t["challenge"]], "challenges": [b for _, b, _ in t["challenge"]],
            "predict_first": t["phases"][0]["prompt"] if t["flow"].startswith("Predict") else "",
            "done_when": t["completion"], "feedback": ["%s: %s" % (e, r) for e, r in t["feedback"]],
            "maths_rules": t["rules"], "time_minutes": t["minutes"], "objective_id": objective_id,
            "student_controls": [{"control": n, "effect": x} for n, _, x in t["objects"]],
            "tool_questions": {"status": "placeholder", "note": "Questions are authored when the tool is built; "
                               "the challenge tiers and phase prompts are the brief.",
                               "learn": {"count": 0, "items": []}, "practice": {"count": 0, "items": []}},
        }
        actions = "; ".join(t["actions"])
        description = "\n\n".join([
            t["experience"],
            "On load: %s" % t["initial_screen"],
            "The student %s." % actions,
            "Feedback: " + " ".join("%s: %s" % (e, r) for e, r in t["feedback"][:4]),
            "Challenge: " + " ".join("%s. %s" % (a, b) for a, b, _ in t["challenge"]),
            "Takeaway: %s" % t["completion"]])
        return {
            "id": mid, "type": "2d_tool", "subtype": "simulation", "title": t["name"],
            "tool_name": t["name"], "tool_id": t["tid"],
            "concept_id": cid, "home_concept_id": cid, "related_concept_ids": [], "reused_in_topics": [],
            "2d_tool_url": "%s/2dtool_v3/%s/%s.tsx" % (self.base, mid, mid),
            "2d_tool_json": "", "publication_id": 1, "build_status": "placeholder",
            "description": description,
            "context": "%s. Tool %s, %s, %s." % (self.where, t["tid"], t["reference"], t["category"]),
            "tool_config": config,
            "teaching_notes": ["Ask for the prediction before the student touches anything." if t["flow"].startswith("Predict")
                               else "Let the student act before you explain.",
                               "Tier 1 hint: %s" % t["hints"][0]],
            "instructions_for_student": t["phases"][0]["prompt"],
        }

    def image(self, mid, cid, d, role, concept_name):
        figure = role in ("question", "solution")
        title = ("DIAGRAM · %s" % d["title"]) if figure else d["title"]
        url = "%s/%s/%s.png" % (self.base, "diagram_v1" if figure else "image_v3", mid)
        context = "%s, card '%s'." % (self.where, concept_name)
        if d.get("context"):
            context += " " + d["context"]
        composition = ("%s " % d["composition"]) if d.get("composition") else ""
        node = {
            "id": mid, "type": "image", "subtype": "illustration" if figure else "generated", "title": title,
            "labels": d.get("labels") or [],
            "concept_id": cid, "home_concept_id": cid, "related_concept_ids": [],
            "image_url": url, "planned_url": url,
            "aspect_ratio": "16:9", "image_dimensions": "1920x1080" if figure else "1456x816",
            "build_status": "placeholder", "description": d["description"], "context": context,
            "generation_prompt": composition + d["spec"],
            "accuracy_constraints": "\n".join(d["checks"] + HOUSE_REJECTIONS),
            "negative_prompt": "; ".join(list(d["must_not_show"]) + [FLAT_NEGATIVE]),
            "image_category": "concept", "teaching_notes": d["alt"],
            "instructions_for_student": "Look carefully at the figure." if figure else d["title"],
        }
        if figure:
            node["image_role"] = role
            node["diagram_spec"] = {
                "reason": d.get("reason") or d["alt"], "reason_codes": d.get("reason_codes") or [],
                "diagram_type": d.get("diagram_type") or "geometry_figure", "alt_text": d["alt"],
                "content": d["description"], "manim_description": d["spec"], "visible_text": d.get("labels") or [],
                "accuracy_checks": d["checks"], "must_not_show": d["must_not_show"], "derived_from": None,
                "aspect_ratio": "16:9"}
        return node


# ---------------------------------------------------------------------------- assembly
def paragraph(kind, text, **extra):
    block = {"type": "paragraph", "block_kind": kind, "text": text, "publication_text": text}
    block.update(extra)
    return block


def answer_text(item, token, reveals):
    lines = []
    if token:
        lines.append(token)
    for i, h in enumerate(item["hints"], 1):
        lines.append("Hint $%d$: %s" % (i, h))
    if item["hints"]:
        lines.append("Solution:")
    lines += ["$%d$. %s" % (i, s) for i, s in enumerate(item["steps"], 1)]
    lines.append("Answer: %s" % item["answer"])
    for wrong, feedback in item["errors"]:
        lines.append("Common slip: %s %s" % (wrong.rstrip(".") + ".", feedback))
    if item["marking"]:
        total = sum(m for _, m in item["marking"])
        lines.append("Marking ($%d$ %s): %s" % (total, "mark" if total == 1 else "marks",
                                                "; ".join("%s ($%d$)" % (s, m) for s, m in item["marking"])))
    if reveals:
        lines.append("If this went wrong: %s" % reveals)
    return "\n".join(lines)


class Builder:
    def __init__(self, ch, modules):
        self.ch, self.modules = ch, modules
        self.media = Media(ch)
        self.topic_n = 0
        self.concept_n = 0
        self.obj_n = 0
        self.topic_obj_n = 0
        self.objectives = []
        self.strand_map = {}
        self.video_coverage = []
        self.coverage = {}
        self.index = []       # one row per teaching card, for the coverage matrix
        self.qindex = {}      # qid -> {module, concept_q, concept_a}
        self.tool_summary = {}
        self.video_summary = {}

    def new_concept_id(self, topic_id):
        self.concept_n += 1
        return "%s.C%d" % (topic_id, self.concept_n)

    def concept_card(self, mod, topic_id, c, media_out, recap_recall=None):
        cid = self.new_concept_id(topic_id)
        nodes = []
        for i, d in enumerate(c["diagrams"], 1):
            nodes.append(self.media.image("%s.IMG%d" % (cid, i), cid, d, "concept", c["name"]))
        videos = []
        for i, v in enumerate(c["videos"], 1):
            node = self.media.video("%s.VID%d" % (cid, i), cid, v, "hook" if c["role"] == "hook" else "worked")
            videos.append(node)
            self.video_summary[v["vid"]] = {"title": v["title"], "media_id": node["id"], "module": mod["mid"]}
            items = [e for e in v["examples"] if e.lower().startswith("example")]
            for e in items or [c["name"]]:
                num = re.search(r"\d+", e) if items else None
                self.video_coverage.append({
                    "kind": "worked" if items else "concept",
                    "item_id": ("eg%s" % num.group(0)) if num else cid,
                    "video_id": node["id"], "book_item": e})
        objective_id = None
        if c["objective"]:
            self.obj_n += 1
            objective_id = "O%d" % self.obj_n
        tools = []
        if c["tool"]:
            if "class_subject" in c["tool"]:        # a 21-field tool of the framework
                node = self.media.tool("%s.2D1" % cid, cid, c["tool"], objective_id, c["name"])
                self.tool_summary[c["tool"]["tid"]] = {"title": c["tool"]["name"], "media_id": node["id"],
                                                        "module": mod["mid"], "purpose": c["tool"]["concept"],
                                                        "category": c["tool"]["category"], "card": c["name"], "kind": "framework"}
            else:                                   # an earlier 15-field tool, kept as it was
                node = self.media.tool15("%s.2D1" % cid, cid, c["tool"], objective_id)
                self.tool_summary[c["tool"]["tid"]] = {"title": c["tool"]["title"], "media_id": node["id"],
                                                        "module": mod["mid"], "purpose": c["tool"]["purpose"],
                                                        "category": c["tool"]["tool_type"], "card": c["name"], "kind": "earlier"}
            tools.append(node)
        blocks = []
        for k, t in c["blocks"]:
            if k != "predict":
                blocks.append(paragraph(BLOCK_MAP[k], t))
                continue
            # the prompt must never carry its own answer: "... Check: <answer>" becomes a second block
            parts = re.split(r"\s+(?=(?:Then check|Check):)", t, maxsplit=1)
            blocks.append(paragraph("predict", parts[0], prompt=parts[0]))
            if len(parts) > 1:
                blocks.append(paragraph("teaching", parts[1].replace("Then check:", "Check:", 1)))
        if recap_recall:
            body = "\n".join("$%d$. %s" % (i, r[0]) for i, r in enumerate(recap_recall, 1))
            answers = "\n".join("$%d$. %s" % (i, r[1]) for i, r in enumerate(recap_recall, 1))
            blocks.insert(0, paragraph("recall", "Quick recall. Answer from memory first.\n%s\nCheck your answers:\n%s"
                                       % (body, answers)))
        own = nodes + videos + tools
        media_out.extend(own)
        card = {
            "concept_id": cid, "concept_name": c["name"], "content": blocks, "key_terms": c["key_terms"],
            "media_ids": [n["id"] for n in own], "video_media_ids": [n["id"] for n in videos],
            "ncert_refs": list(c["refs"]), "objective_id": objective_id,
            "objective_ids": [objective_id] if objective_id else [],
            "is_enrichment": objective_id is None, "enrichment_type": "content" if objective_id else "enrichment",
            "concept_kind": "teach", "source_segment_role": SEG_ROLE[c["role"]],
            "source_media": "video" if videos else "2d_tool" if tools else "image" if nodes else None,
            "misconceptions": c["misconceptions"], "mixed_objective_ids": [], "recap_objective_ids": [],
        }
        for ref in c["refs"]:
            self.coverage.setdefault(ref, []).append(cid)
        return card, objective_id

    def question_cards(self, mod, topic_id, item, names, media_out):
        reveals = dict((a, b) for a, b in mod["exit_reveals"]).get(item["qid"])
        book_kind = {"example": "example", "exercise": "exercise", "misc": "exercise"}.get(item["kind"], "other")
        label = book_label(item["qid"], item["kind"])
        common = {
            "item_kind": {"example": "example", "exercise": "exercise", "misc": "exercise"}.get(item["kind"], "practice"),
            "book_kind": book_kind, "book_number": label, "coverage_id": item["qid"], "exercise_id": item["qid"],
            "ncert_refs": [item["qid"]], "question_type": item["kind"], "difficulty": item["level"],
            "competency_based": item["competency"],
        }
        if item["assign"]:
            common["practice_mode"] = ASSIGN_WORD[item["assign"]]

        # question card
        qcid = self.new_concept_id(topic_id)
        qnodes, token = [], None
        if item["q_diagram"]:
            mid = "%s.IMG1" % qcid
            qnodes.append(self.media.image(mid, qcid, item["q_diagram"], "question", names[0]))
            token = "{{DIAGRAM:%s}}" % mid
        stem = item["question"]
        if item["marking"] and not stem.startswith("["):      # a test question shows what it is worth
            total = sum(m for _, m in item["marking"])
            stem = "[$%d$ %s] %s" % (total, "mark" if total == 1 else "marks", stem)
        qtex = stem + ("\n" + token if token else "")
        qblock = paragraph("worked_example", qtex, question=to_plain(item["question"]), question_tex=qtex,
                           steps=[], answer="", **common)
        if token:
            qblock["image_media_id"] = qnodes[0]["id"]
        media_out.extend(qnodes)

        # answer card
        acid = self.new_concept_id(topic_id)
        anodes, atoken = [], None
        if item["s_diagram"]:
            mid = "%s.IMG1" % acid
            anodes.append(self.media.image(mid, acid, item["s_diagram"], "solution", names[1]))
            atoken = "{{DIAGRAM:%s}}" % mid
        videos = []
        if item["video"]:
            node = self.media.video("%s.VID1" % acid, acid, item["video"], "exercise", [item["qid"]])
            videos.append(node)
            self.video_summary[item["video"]["vid"]] = {"title": item["video"]["title"], "media_id": node["id"],
                                                        "module": mod["mid"]}
            self.video_coverage.append({"kind": "worked" if item["kind"] == "example" else "exercise",
                                        "item_id": item["qid"], "video_id": node["id"],
                                        "book_item": label})
        text = answer_text(item, atoken, reveals)
        ablock = paragraph(
            "worked_example", text, question=to_plain(item["question"]),
            steps=[to_plain(s) for s in item["steps"]],
            steps_tex=(["%s\n%s" % (atoken, item["steps"][0])] + item["steps"][1:]) if atoken else item["steps"],
            answer=to_plain(item["answer"]), answer_tex=item["answer"], **common)
        if item["hints"]:
            ablock["hints"] = item["hints"]
        if item["errors"]:
            ablock["step_feedback"] = [{"response": a, "feedback": b} for a, b in item["errors"]]
        if item["marking"]:
            ablock["marking_scheme"] = [{"step": a, "marks": b} for a, b in item["marking"]]
        if atoken:
            ablock["solution_image_media_id"] = anodes[0]["id"]
        media_out.extend(videos + anodes)

        cards = []
        for cid, name, block, part, nodes, vids in ((qcid, names[0], qblock, "question", qnodes, []),
                                                    (acid, names[1], ablock, "answer", anodes, videos)):
            own = vids + nodes
            cards.append({
                "concept_id": cid, "concept_name": name, "content": [block], "qt_part": part,
                "key_terms": [], "media_ids": [n["id"] for n in own], "video_media_ids": [n["id"] for n in vids],
                "ncert_refs": [item["qid"]], "objective_id": None, "objective_ids": [], "is_enrichment": True,
                "enrichment_type": "enrichment", "concept_kind": part, "source_segment_role": "practice",
                "source_media": "video" if vids else "image" if nodes else None, "misconceptions": [],
                "mixed_objective_ids": [], "recap_objective_ids": [],
            })
        self.coverage.setdefault(item["qid"], []).extend([qcid, acid])
        self.qindex[item["qid"]] = {"module": mod["mid"], "q": qcid, "a": acid, "item": item}
        return cards

    def build(self):
        ch = self.ch
        modules_out = []
        previous_topic = None
        groups = [e["group"] for m in self.modules for e in m["topics"] if e["type"] == "qtopic"]
        repeated = {g for g in groups if groups.count(g) > 1}
        self.repeated = repeated
        for mod in self.modules:
            qmap = {x["qid"]: x for x in mod["questions"]}
            segments = []
            first_teaching = True
            last_row = None
            for entry in mod["topics"]:
                self.topic_n += 1
                topic_id = "%s.S%d.T%d" % (mod["mid"], self.topic_n, self.topic_n)
                media_out, cards, learning = [], [], []
                topic_objective = None
                if entry["type"] == "topic":
                    name = entry["name"]
                    # the prerequisite card sits right before the starting check, so the recall questions (with
                    # their answers) go to the first card after it instead of giving that check away
                    # module 1 opens with a prerequisites card ("What You Already Know"); the recall questions, with
                    # their answers, go to the first card after it, as they always have
                    takes_recall = entry["kind"] == "teaching" and not (
                        mod["mid"] == "M1" and entry["concepts"][0]["role"] == "recall")
                    recall = mod["recall"] if (takes_recall and first_teaching) else None
                    if takes_recall:
                        first_teaching = False
                    for k, c in enumerate(entry["concepts"]):
                        card, oid = self.concept_card(mod, topic_id, c, media_out, recall if k == 0 else None)
                        cards.append(card)
                        row = {"module": mod["mid"], "topic": name, "pages": c["pages"],
                               "sections": entry["sections"], "concept": c["name"], "ideas": c["key_terms"],
                               "refs": c["refs"], "objective": c["objective"] or "",
                               "videos": [v["vid"] for v in c["videos"]],
                               "tools": [c["tool"]["tid"]] if c["tool"] else [], "questions": [], "practice": []}
                        self.index.append(row)
                        last_row = row
                        if oid:
                            legacy = "T%d.D%d" % (self.topic_n, k)
                            obj = {"objective_id": oid, "anchor": [card["concept_id"]], "home_topic_id": topic_id,
                                   "objective_text": c["objective"], "bloom_level": c["bloom"], "strand": mod["mid"],
                                   "strand_name": mod["title"], "legacy_id": legacy, "status": "taught",
                                   "objective_level": "concept"}
                            self.objectives.append(obj)
                            self.strand_map[legacy] = oid
                            learning.append(obj)
                    if entry["objective"]:
                        self.topic_obj_n += 1
                        topic_objective = {"objective_id": "TO%d" % self.topic_obj_n, "home_topic_id": topic_id,
                                           "objective_text": entry["objective"], "bloom_level": "Understand",
                                           "objective_level": "topic"}
                    kind = entry["kind"]
                    topic_type = {"framing": "framing", "teaching": "instructional", "summary": "summary"}[kind]
                    source_type = {"framing": "framing", "teaching": "instructional/exploration",
                                   "summary": "summary"}[kind]
                    category = {"framing": "introduction", "teaching": "concept", "summary": "summary"}[kind]
                    sections = entry["sections"]
                    key_terms = entry["key_terms"]
                    summary = entry["summary"]
                    enrichment = kind == "framing"
                else:
                    name = qtopic_name(entry, repeated)
                    counters = {}
                    for qid in entry["qids"]:
                        item = qmap.get(qid)
                        if item is None:
                            raise SystemExit("module %s: qtopic %r names unknown question %r" % (mod["mid"], name, qid))
                        cards += self.question_cards(mod, topic_id, item, label_of(item, counters), media_out)
                        if last_row is not None:
                            key = "questions" if item["kind"] in ("example", "exercise", "misc") else "practice"
                            last_row[key].append(qid)
                    topic_type, source_type, category = "instructional", "exercise", "enrichment"
                    sections, key_terms, summary, enrichment = [], [], entry["summary"], True
                types = sorted({n["type"] for n in media_out})
                order = [t for t in ("2d_tool", "video", "image") if t in types]
                words = sum(len(b["text"].split()) for c in cards for b in c["content"])
                minutes = sum((n.get("video_duration_seconds") or 0) / 60.0 for n in media_out) \
                    + sum((n.get("tool_config") or {}).get("time_minutes", 0) for n in media_out) \
                    + (4 * len(entry.get("qids", [])) if entry["type"] == "qtopic" else 3 * len(cards))
                bullets = [c["concept_name"] for c in cards]
                topic = {
                    "topic_id": topic_id, "topic_name": name, "topic_type": topic_type, "source_type": source_type,
                    "topic_category": category, "is_enrichment": enrichment, "topic_objective": topic_objective,
                    "summary": summary, "brief_summary": summary, "detailed_summary": summary,
                    "original_chunk": summary, "publication_chunk": summary, "concept_bullets": bullets,
                    "key_terms": key_terms, "depends_on": [previous_topic] if previous_topic else [],
                    "difficulty": "", "objective_ids": [o["objective_id"] for o in learning],
                    "learning_objectives": learning, "important_points": [],
                    "recall_questions": [], "source_topic_ids": sections, "ncert_sections": sections,
                    "estimated_minutes": int(round(minutes)), "estimated_exchanges": 0,
                    "word_count": {"original": words}, "concepts": cards, "media": media_out,
                    "available_content_types": types,
                    "primary_content_type": order[0] if order else None,
                    "secondary_content_type": order[1] if len(order) > 1 else None,
                    "tertiary_content_type": order[2] if len(order) > 2 else None,
                }
                previous_topic = topic_id
                segments.append({
                    "segment_id": "%s.S%d" % (mod["mid"], self.topic_n), "segment_name": name,
                    "summary": summary, "brief_summary": summary, "detailed_summary": summary,
                    "important_points": [], "recall_questions": [],
                    "segment_objective_ids": [o["objective_id"] for o in learning], "topics": [topic],
                })
            modules_out.append({
                "module_id": mod["mid"], "module_name": mod["title"], "summary": mod["summary"],
                "brief_summary": mod["summary"], "detailed_summary": mod["summary"],
                "important_points": mod["success"], "learning_objectives": mod["objectives"],
                "estimated_minutes": mod["minutes"], "segments": segments,
            })
        total_minutes = sum(m["minutes"] for m in self.modules)
        inv = ch["inventory"]
        plan = {
            "board": "CBSE", "grade": ch["grade"], "level": "", "phase": 2, "subject": "Mathematics",
            "version": 1, "plan_id": "%s_v1" % ch["chapter_id"], "chapter_id": ch["chapter_id"],
            "chapter_master_id": ch["chapter_master_id"], "subject_ref_id": ch["subject_ref_id"],
            "medium_id": 1, "publication_id": 1, "chapter_name": ch["name"], "unit_title": ch["name"],
            "unit_number": ch["number"], "textbook": "Mathematics, Textbook for Class %s (NCERT)" % ch["grade"],
            "textbook_url": ch["textbook_url"], "estimated_time": round(total_minutes / 60.0, 2),
            "modules": modules_out, "objectives": self.objectives, "strand_to_objective_map": self.strand_map,
            "video_coverage": self.video_coverage,
            "source_metadata": {
                "book": "Class %s Mathematics, Chapter %s (printed pages %s)" % (ch["grade"], ch["number"],
                                                                                  ch["book_pages"]),
                "class": "Class %s" % ch["grade"], "design": "NCERT Maths 11-12 LP master prompt v2",
                "language": "English", "session": "2026-27",
                "ncert_coverage": self.coverage,
                "assignment": [{"item": qid, "assign": info["item"]["assign"], "module": info["module"]}
                               for qid, info in self.qindex.items() if info["item"]["assign"]],
                "inventory": inv, "not_covered": ch["deleted"], "tools": self.tool_summary,
                "tool_allocation": ch.get("tool_triage") or [],
                "videos": self.video_summary,
            },
        }
        return plan


# ---------------------------------------------------------------------------- checks
def all_strings(obj, path=""):
    if isinstance(obj, str):
        yield path, obj
    elif isinstance(obj, dict):
        for k, v in obj.items():
            yield from all_strings(v, "%s.%s" % (path, k))
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            yield from all_strings(v, "%s[%d]" % (path, i))


def text_problems(ch, modules):
    """Hygiene on every authored string."""
    problems = []
    for owner, obj in [("chapter", ch)] + [(m["mid"], m) for m in modules]:
        for path, s in all_strings(obj):
            where = "%s%s" % (owner, path)
            if "—" in s or "–" in s:
                problems.append("%s: em or en dash" % where)
            if s.count("$") % 2:
                problems.append("%s: unbalanced $ in %r" % (where, s[:80]))
                continue
            if ".verify[" in path:
                continue
            spans = re.findall(r"\$([^$]*)\$", s)
            for span in spans:
                if span.count("{") - span.count("\\{") != span.count("}") - span.count("\\}"):
                    problems.append("%s: unbalanced braces in $%s$" % (where, span[:60]))
                if span.count(r"\begin{") != span.count(r"\end{"):
                    problems.append("%s: begin without end in $%s$" % (where, span[:60]))
                if not span.strip():
                    problems.append("%s: empty maths span" % where)
            outside = re.sub(r"\$[^$]*\$", " ", s)
            if re.search(r"\\(frac|begin|sqrt|times|overline|bar|theta|alpha|beta)\b", outside):
                problems.append("%s: LaTeX command outside $...$: %r" % (where, outside[:80]))
            if re.search(r"\\n(?![a-z])", s):
                problems.append("%s: a literal backslash-n will be shown to students: %r" % (where, s[:80]))
            if re.search(r"[\x00-\x08\x0b-\x1f]", s):
                problems.append("%s: control character, a backslash was probably lost (use raw strings): %r"
                                % (where, s[:60]))
    return problems


def student_facing(plan):
    for m in plan["modules"]:
        yield m["module_name"], m["module_name"]
        yield m["module_id"] + " summary", m["summary"]
        for s in m["segments"]:
            for t in s["topics"]:
                yield t["topic_id"], t["topic_name"]
                yield t["topic_id"], t["summary"]
                for c in t["concepts"]:
                    yield c["concept_id"], c["concept_name"]
                    for b in c["content"]:
                        yield c["concept_id"], b["text"]
                for n in t["media"]:
                    for field in ("title", "instructions_for_student", "generation_prompt", "accuracy_constraints",
                                  "negative_prompt", "tool_name", "description", "labels"):
                        if n.get(field):
                            yield n["id"], n[field] if isinstance(n[field], str) else " ".join(n[field])
                    if n.get("tool_config"):
                        yield n["id"], json.dumps(n["tool_config"], ensure_ascii=False)


def plan_problems(plan):
    problems, warnings = [], []
    for p in media_content.preflight(plan):
        problems.append("preflight: %s" % p)
    for where, text in student_facing(plan):
        hit = BANNED.search(text)
        if hit:
            problems.append("%s: banned word %r in student-facing text" % (where, hit.group(0)))
    for m in plan["modules"]:
        for s in m["segments"]:
            for t in s["topics"]:
                for c in t["concepts"]:
                    for b in c["content"]:
                        for issue in latex_checker.check(b["text"]):
                            (problems if issue.fixable else warnings).append(
                                "%s: latex %s: %s" % (c["concept_id"], issue.kind, issue.message))
    return problems, warnings


def verify_problems(modules):
    import sympy
    problems, count, checked = [], 0, 0
    ns = {}
    exec("from sympy import *", ns)
    for name in "a b c d e f g h k l m n p q r s t u v w x y z theta alpha beta gamma".split():
        ns[name] = sympy.Symbol(name)
    ns["i_"] = sympy.I
    ns["M"] = sympy.Matrix
    ns["R"] = sympy.Rational

    def eq(a, b):
        diff = a - b
        if isinstance(diff, sympy.MatrixBase):
            return all(sympy.simplify(sympy.expand_complex(v)) == 0 or sympy.simplify(v) == 0 for v in diff)
        return sympy.simplify(diff) == 0 or sympy.simplify(sympy.expand_complex(diff)) == 0 \
            or sympy.simplify(sympy.radsimp(diff)) == 0

    ns["eq"] = eq
    for mod in modules:
        for item in mod["questions"]:
            if item["verify"]:
                checked += 1
            for expr in item["verify"]:
                count += 1
                try:
                    ok = eval(expr, dict(ns))
                    if ok is not True and ok != sympy.true:
                        problems.append("%s %s: verify is not True: %s -> %r" % (mod["mid"], item["qid"], expr, ok))
                except Exception as err:
                    problems.append("%s %s: verify raised %r on %s" % (mod["mid"], item["qid"], err, expr))
    return problems, count, checked


def structure_problems(ch, modules, partial):
    problems = []
    questions = {}
    placed = {}
    for mod in modules:
        ids = {x["qid"] for x in mod["questions"]}
        for item in mod["questions"]:
            if item["qid"] in questions:
                problems.append("question id %s defined twice" % item["qid"])
            questions[item["qid"]] = (mod["mid"], item)
        for entry in mod["topics"]:
            if entry["type"] == "qtopic":
                for qid in entry["qids"]:
                    if qid not in ids:
                        problems.append("%s: qtopic %s names %s which the module does not define"
                                        % (mod["mid"], entry["group"], qid))
                    placed[qid] = placed.get(qid, 0) + 1
        if mod["topics"][0]["type"] == "qtopic":
            problems.append("%s: a module cannot start with a Questions topic" % mod["mid"])
        for item in mod["questions"]:
            if not BOOK_QID.match(item["qid"]):
                problems.append("%s: %s is not a textbook question; the plan holds textbook questions only"
                                % (mod["mid"], item["qid"]))
        for item in mod["questions"]:
            if item["kind"] in ("example", "exercise", "misc") and not item["verify"] \
                    and not re.search(r"prove|show|verify|why|explain", item["question"], re.I):
                problems.append("%s: computational book item without a verify expression" % item["qid"])
    for qid in questions:
        if placed.get(qid, 0) != 1:
            problems.append("question %s is placed in %d Questions topics (must be 1)" % (qid, placed.get(qid, 0)))

    problems += media_problems(modules, bool(ch.get("question_videos")))
    problems += tool_problems(ch, modules, partial)
    for mod in modules:
        for item in mod["questions"]:
            v = item["video"]
            if v and len(v["pauses"]) < max(1, int(v["minutes"] // 3)):
                problems.append("%s: needs a pause about every 2 to 3 minutes" % v["vid"])

    vids, tids, refs = [], [], set()
    for mod in modules:
        for entry in mod["topics"]:
            for c in entry.get("concepts") or []:
                vids += [v["vid"] for v in c["videos"]]
                if c["tool"]:
                    tids.append(c["tool"]["tid"])
                refs.update(c["refs"])
                for v in c["videos"]:
                    if len(v["pauses"]) < max(1, int(v["minutes"] // 3)):
                        problems.append("%s: needs a pause about every 2 to 3 minutes" % v["vid"])
        for item in mod["questions"]:
            if item["video"]:
                vids.append(item["video"]["vid"])
    for label, ids in (("video", vids), ("tool", tids)):
        dup = sorted({x for x in ids if ids.count(x) > 1})
        if dup:
            problems.append("duplicate %s ids: %s" % (label, dup))

    if partial:
        return problems

    inv = ch["inventory"]
    want = ["eg%d" % i for i in range(1, inv["examples"] + 1)]
    for ex, count in inv["exercises"].items():
        prefix = "misc" if ex == "misc" else "ex%s" % ex
        want += ["%s.q%d" % (prefix, i) for i in range(1, count + 1)]
    for qid in want:
        if qid not in questions:
            problems.append("book item %s is missing" % qid)
    for qid, (_, item) in questions.items():
        if item["kind"] in ("example", "exercise", "misc") and qid not in want:
            problems.append("book item %s is not in the inventory (invented number?)" % qid)
    for group in ("definitions", "theorems", "proofs", "other"):
        for label in inv.get(group, []):
            if label not in refs:
                problems.append("inventory %s %r is taught by no card (concept refs)" % (group, label))
    mids = {m["mid"] for m in modules}
    for mc in ch["misconceptions"]:
        if mc[3] not in mids:
            problems.append("misconception %s names unknown module %s" % (mc[0], mc[3]))
        elif mc[0] not in next(m for m in modules if m["mid"] == mc[3])["misconceptions"]:
            problems.append("module %s does not list misconception %s" % (mc[3], mc[0]))
    for when, qids in ch["spaced_review"]:
        for qid in qids:
            if not BOOK_QID.match(qid):
                problems.append("spaced review %s names %s, which is not a textbook question" % (when, qid))
            if qid not in questions:
                problems.append("spaced review %s names unknown question %s" % (when, qid))
    return problems


def tool_problems(ch, modules, partial):
    """The framework's allocation rules: 1 to 5 tools per chapter, ids in order of appearance, distinct categories
    and cognitive verbs, every tool justified in the triage table."""
    problems = []
    tools = [c["tool"] for m in modules for e in m["topics"] for c in e.get("concepts") or []
             if c["tool"] and "class_subject" in c["tool"]]
    if partial:
        return problems
    per_module = ch.get("tool_rule") == "per_module"      # master prompt v2: 1 to 2 per module, only where it earns it
    two = ch.get("tool_rule") == "two_per_module"         # master prompt v3 (3 December 2026): see two_per_module_problems
    if two:
        problems += two_per_module_problems(ch, modules, tools)
    elif per_module:
        if not tools:
            problems.append("tools: the chapter has no tool")
        for m in modules:
            n = sum(1 for e in m["topics"] for c in e.get("concepts") or [] if c["tool"])
            if n > 2:
                problems.append("tools: module %s has %d tools, the master prompt allows at most 2" % (m["mid"], n))
        names = [t["name"].lower() for t in tools]
        if len(set(names)) != len(names):
            problems.append("tools: two tools share a name")
    elif not 1 <= len(tools) <= 5:
        problems.append("tools: %d tools in the chapter, the framework allows 1 to 5" % len(tools))
    want = ["M%s-CH%02d-T%02d" % (ch["grade"], ch["number"], i) for i in range(1, len(tools) + 1)]
    if two:   # ids already published are kept, so new tools take the next numbers wherever they sit
        if sorted(t["tid"] for t in tools) != want:
            problems.append("tools: ids must be %s, each once, got %s" % (want, sorted(t["tid"] for t in tools)))
    elif [t["tid"] for t in tools] != want:
        problems.append("tools: ids must run %s in order of appearance, got %s" % (want, [t["tid"] for t in tools]))
    cats = [t["category"] for t in tools]
    if not per_module and not two and len(set(cats)) != len(cats):
        problems.append("tools: two tools share a category (%s); the framework wants distinct categories in a chapter" % cats)
    for t in tools:
        if t["class_subject"] != "Class %s Mathematics" % ch["grade"]:
            problems.append("%s: class_subject is %r" % (t["tid"], t["class_subject"]))
        if not t["chapter"].startswith("Chapter %s" % ch["number"]) or ch["name"] not in t["chapter"]:
            problems.append("%s: chapter field %r does not match the chapter" % (t["tid"], t["chapter"]))
    triage = ch.get("tool_triage") or []
    if not triage:
        problems.append("tools: no triage table (content/tools.py TRIAGE)")
    for r in triage:
        if len(r) != 6:
            problems.append("tools: a triage row needs 6 columns, got %d: %r" % (len(r), r[0] if r else r))
    yes = " ".join(r[4] for r in triage if len(r) == 6)
    for t in tools:
        i = int(t["tid"].rsplit("T", 1)[1])
        if not re.search(r"Tool %d(?!\d)" % i, yes):
            problems.append("%s: no triage row says 'Yes (Tool %d)'" % (t["tid"], i))
    return problems


FEEDBACK_EVENTS = (("parameter change", r"parameter|change"), ("correct move", r"(?<!in)correct"),
                   ("incorrect move", r"incorrect"), ("invalid build", r"invalid"),
                   ("relationship reached", r"relationship"), ("pattern discovered", r"pattern"),
                   ("stuck", r"stuck"), ("challenge completed", r"complet"))


def two_per_module_problems(ch, modules, tools):
    """Section 5 of the master prompt v3: two tools in every teaching module, none in revision, distinct
    categories within a module, none more than three times in the chapter, and every feedback event written."""
    problems = []
    for m in modules:
        here = [c["tool"] for e in m["topics"] for c in e.get("concepts") or [] if c["tool"]]
        want = 0 if m.get("revision") else 2
        if len(here) != want:
            problems.append("tools: module %s has %d tools, the master prompt wants %d" % (m["mid"], len(here), want))
        if len(here) == 2 and here[0].get("category") == here[1].get("category"):
            problems.append("tools: the two tools of module %s share a category" % m["mid"])
    cats = [t["category"] for t in tools]
    for cat in sorted(set(cats)):
        if cats.count(cat) > 3:
            problems.append("tools: category %r is used %d times, at most 3 in a chapter" % (cat, cats.count(cat)))
    names = [t["name"].lower() for t in tools]
    if len(set(names)) != len(names):
        problems.append("tools: two tools share a name")
    for t in tools:
        events = " | ".join(e for e, _ in t["feedback"]).lower()
        for label, pattern in FEEDBACK_EVENTS:
            if not re.search(pattern, events):
                problems.append("%s: feedback has no '%s' event" % (t["tid"], label))
        done = t["completion"].lower()
        for word in ("takeaway", "sandbox", "next practice"):
            if word not in done:
                problems.append("%s: completion state does not mention '%s'" % (t["tid"], word))
        for obj in t["objects"]:
            if "slider" in (obj[0] + " " + obj[1]).lower() and not re.search(r"typ|numeric|box|tap to edit|click", obj[2].lower()):
                problems.append("%s: slider %r has no typed value entry" % (t["tid"], obj[0]))
    return problems


def media_problems(modules, question_videos=False):
    """The media counts of the live Class 6-8 chapters: every teaching card has a concept image and a video (the
    closing summary card an image only), every book question has a solution video, and every question item has a
    recorded diagram decision (docs/karan-MD/diagram_identification_prompt) that matches its diagrams."""
    problems = []
    for mod in modules:
        for entry in mod["topics"]:
            for c in entry.get("concepts") or []:
                if len(c["diagrams"]) < 1:
                    problems.append("%s: card %r has no concept image" % (mod["mid"], c["name"]))
                elif not c["diagrams"][0].get("labels"):
                    problems.append("%s: concept image of card %r lists no labels" % (mod["mid"], c["name"]))
                if entry["kind"] != "summary" and not c["videos"]:
                    problems.append("%s: card %r has no video" % (mod["mid"], c["name"]))
        decisions = mod.get("diagram_decisions") or {}
        for item in mod["questions"]:
            if question_videos and item["kind"] in ("example", "exercise", "misc") and not item["video"]:
                problems.append("%s: book question %s has no video" % (mod["mid"], item["qid"]))
            row = decisions.get(item["qid"])
            if not row or len(row) != 3:
                problems.append("%s: question %s has no diagram decision (q, s, why)" % (mod["mid"], item["qid"]))
                continue
            for side, decision, key in (("question", row[0], "q_diagram"), ("solution", row[1], "s_diagram")):
                if decision not in ("required", "optional", "none"):
                    problems.append("%s %s: bad %s decision %r" % (mod["mid"], item["qid"], side, decision))
                elif (decision == "none") == bool(item[key]):
                    problems.append("%s %s: %s decision %r does not match the diagram being %s"
                                    % (mod["mid"], item["qid"], side, decision, "present" if item[key] else "absent"))
        extra = set(decisions) - {x["qid"] for x in mod["questions"]}
        if extra:
            problems.append("%s: diagram decisions for unknown questions %s" % (mod["mid"], sorted(extra)))
    return problems


# ---------------------------------------------------------------------------- the design document
def md_cell(value):
    if isinstance(value, (list, tuple)):
        value = ", ".join(str(v) for v in value)
    return str(value).replace("|", r"\vert ").replace("\n", " ") or "none"


def table(header, rows):
    out = ["| %s |" % " | ".join(header), "|%s|" % "|".join("---" for _ in header)]
    out += ["| %s |" % " | ".join(md_cell(v) for v in row) for row in rows]
    return "\n".join(out)


def bullets(items, numbered=False):
    return "\n".join(("%d. %s" % (i, x)) if numbered else "- %s" % x for i, x in enumerate(items, 1))


def short_ref(qid):
    if qid.startswith("eg"):
        return "Ex.%s" % qid[2:]
    m = re.match(r"ex(\d+\.\d+)\.q(\d+)$", qid)
    if m:
        return "%s Q%s" % m.groups()
    m = re.match(r"misc\.q(\d+)$", qid)
    if m:
        return "Misc Q%s" % m.group(1)
    return qid


def md_video(v, media_id):
    out = ["#### Video %s: %s" % (v["vid"], v["title"]), "",
           table(["Field", "Detail"], [
               ["1. Video ID", "%s (slot %s)" % (v["vid"], media_id)], ["2. Title", v["title"]],
               ["3. Covered concept", v["concept"]], ["4. Book pages", v["pages"]],
               ["5. Learning objective", v["objective"]], ["6. Category", v["category"]],
               ["9. Examples demonstrated", v["examples"]], ["11. Key takeaway", v["takeaway"]],
               ["12. Suggested duration", "%s minutes" % v["minutes"]]]),
           "", "**7. Explanation sequence**", "", table(["Time", "What is said", "What is shown"], v["scenes"]),
           "", "**8. Equations and diagrams**", "", bullets(v["equations"]),
           "", "**10. Pause and think**", "", table(["Time", "Prompt", "Expected answer"], v["pauses"]),
           "", "**13. Post-video check**", "",
           bullets(["%s Answer: %s" % (a, b) for a, b in v["post_check"]], numbered=True), ""]
    return "\n".join(out)


def md_tool15(t, media_id):
    return "\n".join([
        "#### Tool %s: %s" % (t["tid"], t["title"]), "",
        table(["Field", "Detail"], [
            ["1. Tool ID", "%s (slot %s)" % (t["tid"], media_id)], ["2. Title", t["title"]],
            ["3. Concept and pages", "%s (pages %s)" % (t["concept"], t["pages"])],
            ["4. Objective and purpose", "%s %s" % (t["objective"], t["purpose"])],
            ["5. Tool type", t["tool_type"]], ["6. Progression stage", t["stage"]],
            ["10. What the student should conclude", t["notice"]], ["12. Challenge / extension", t["challenge"]],
            ["14. Accessibility and device", t["accessibility"]], ["15. Time on task", "%s minutes" % t["minutes"]]]),
        "", "**7. Interface**", "", bullets(t["interface"]),
        "", "**8. Student actions**", "", bullets(t["actions"], numbered=True),
        "", "**9. Predict, then check**", "", bullets(t["predict"]),
        "", "**11. Feedback logic**", "", table(["Response", "Feedback shown"], t["feedback"]),
        "", "**13. Rules and edge cases the tool must handle**", "", bullets(t["rules"]), ""])


def md_tool(t, media_id, card=""):
    cell = lambda x: x
    return "\n".join([
        "#### Tool %s: %s" % (t["tid"], t["name"]), "",
        table(["Field", "Specification"], [
            ["1. Tool ID", "%s (slot %s)" % (t["tid"], media_id)], ["2. Tool name", t["name"]],
            ["3. Class and subject", t["class_subject"]], ["4. Chapter", t["chapter"]],
            ["5. Reference", t["reference"]], ["6. Exact concept", t["concept"]],
            ["7. Tool category and UI pattern", "%s. %s" % (t["category"], t["ui_pattern"])],
            ["8. Learning objective", t["objective"]], ["9. Core learning experience", t["experience"]],
            ["10. Initial screen and visual environment", t["initial_screen"]],
            ["17. Interaction flow", t["flow"]],
            ["19. Completion state", t["completion"]], ["20. Reset and replay", t["reset"]],
            ["Sits on the card", card + ("; also used on: %s" % "; ".join(t["also_used_on"]) if t["also_used_on"] else "")],
            ["Suggested time on task", "%s minutes" % t["minutes"]]]),
        "", "**11. Main interactive objects** (linked representations shown at once: %s)" % ", ".join(t["representations"]), "",
        table(["Control", "Kind", "Specification"], t["objects"]),
        "", "**12. Student actions**", "", bullets(t["actions"], numbered=True),
        "", "**13. Interaction behaviour**", "", bullets(t["behaviour"]),
        "", "**14. Mathematical rules and logic**", "", bullets(t["rules"]),
        "", "**15. Visual response to student actions**", "", table(["Student action", "Visual and symbolic response"], t["visual_response"]),
        "", "**16. Feedback mechanism**", "", table(["Event", "Interpretive response"], t["feedback"]),
        "", "Hint ladder: tier 1 (visual spotlight) %s | tier 2 (conceptual nudge) %s | tier 3 (worked micro-step) %s" % tuple(t["hints"]),
        "", "**17. Phases**", "",
        table(["Phase", "Purpose", "Task prompt", "Visible controls", "Feedback"],
              [[p["name"], p["purpose"], p["prompt"], p["controls"], p["feedback"]] for p in t["phases"]]),
        "", "**18. Challenge or application**", "", table(["Tier", "Task", "Acceptance logic"], t["challenge"]),
        "", "**21. Important UI and visual constraints**", "", bullets(t["constraints"]), ""])


def md_question(item, info):
    head = "**%s**" % book_label(item["qid"], item["kind"])
    tags = [item["level"]]
    if item["page"]:
        tags.append("p%s" % item["page"])
    if item["assign"]:
        tags.append(ASSIGN_LONG[item["assign"]])
    if item["competency"]:
        tags.append("competency based")
    out = ["%s (%s)" % (head, ", ".join(tags)), "", item["question"].replace("\n", "  \n"), ""]
    for side, d in (("question", item["q_diagram"]), ("solution", item["s_diagram"])):
        if d:
            out += ["Diagram slot (%s side): *%s*. %s Drawing: %s" % (side, d["title"], d["description"], d["spec"]), ""]
    if item["video"]:
        out += ["Solution video: %s (specification under Video specifications)." % item["video"]["vid"], ""]
    if item["hints"]:
        out += ["Hints:", bullets(item["hints"], numbered=True), ""]
    out += ["Solution:", bullets(item["steps"], numbered=True), "", "Answer: %s" % item["answer"], ""]
    if item["errors"]:
        out += ["Common wrong responses:", bullets(["%s %s" % (a.rstrip(".") + ".", b) for a, b in item["errors"]]), ""]
    if item["marking"]:
        out += ["Marking scheme:", bullets(["%s (%d)" % (a, b) for a, b in item["marking"]]), ""]
    return "\n".join(out)


def design_document(ch, modules, builder, verify_count, verify_items, warnings):
    qi = builder.qindex
    out = ["# Class %s Mathematics, Chapter %s: %s" % (ch["grade"], ch["number"], ch["name"]), "",
           "Learning plan, academic session 2026-27. Language: English. Printed pages %s. Upload: chapter id %s "
           "(`%s`). Every video, tool and diagram below is a specification with an empty slot; none has been "
           "rendered, coded or drawn." % (ch["book_pages"], ch["chapter_master_id"], ch["chapter_id"]), "",
           "## 1. Chapter overview", "", "**Big idea.** %s" % ch["big_idea"], "",
           "**Why it matters.** %s" % ch["why_it_matters"], "", "**Where it leads.** %s" % ch["leads_to"], "",
           "## 2. Textbook coverage matrix", ""]
    rows = []
    for r in builder.index:
        comp = "%s; videos: %s; tools: %s; practice: %s" % (
            r["module"], ", ".join(r["videos"]) or "none", ", ".join(r["tools"]) or "none",
            ", ".join(r["practice"]) or "none")
        examples = [short_ref(x) for x in r["questions"] if x.startswith("eg")]
        exercises = ["%s (%s)" % (short_ref(x), qi[x]["item"]["assign"]) for x in r["questions"]
                     if not x.startswith("eg") and x in qi]
        taught = [re.sub(r"^[DP]: ", "", x) for x in r["refs"]]
        rows.append([r["pages"], r["sections"], r["concept"], r["ideas"], taught, examples, exercises,
                     r["objective"], comp, "Covered"])
    out.append(table(["Page", "Section", "Concept", "Important ideas", "Definitions, properties, formulas, proofs",
                      "Solved examples", "Exercise questions (assignment)", "Learning objective", "LP component",
                      "Status"], rows))
    if ch["book_errata"]:
        out += ["", "**Printing slips found in the book** (the plan uses the corrected value):", "",
                table(["Page", "Book prints", "Correct"], ch["book_errata"])]
    out += ["", "## 3. Prerequisites", "",
            table(["Prerequisite", "Learnt in", "Needed for"], ch["prerequisites"]), "",
            "The plan holds the textbook's own questions only (solved examples, exercises and the miscellaneous "
            "exercise); it has no diagnostic, challenge, exit or chapter-test questions of its own.", "",
            "## 4. Module list and learning sequence", ""]
    rows = []
    for m in modules:
        covered = [short_ref(x["qid"]) for x in m["questions"] if x["kind"] in ("example", "exercise", "misc")]
        subs = [c["name"] for e in m["topics"] for c in e.get("concepts") or []]
        rows.append([m["mid"], m["title"], "%s (pp %s)" % (m["sections"], m["pages"]), subs, covered or "none",
                     "%s min" % m["minutes"]])
    out.append(table(["Module", "Title", "Sections and pages", "Sub-concepts", "Examples and exercises", "Time"], rows))
    out += ["", "Sequence: %s." % " then ".join(m["mid"] for m in modules), ""]
    if ch.get("tool_triage"):
        fw = [t for t in builder.tool_summary.values() if t["kind"] == "framework"]
        early = [(k, t) for k, t in builder.tool_summary.items() if t["kind"] == "earlier"]
        if ch.get("tool_rule") == "two_per_module":
            out += ["### Tool allocation (concept-to-tool triage)", "",
                    "Tool count follows the master prompt (Section 5): two tools in every teaching module and none in the "
                    "revision module. Every section was triaged against the three gates of the Interactive Math Tool Design "
                    "Framework, and each tool is described with its 21-field template. Result: %d tools."
                    % len(builder.tool_summary), "",
                    table(["Concept", "Difficulty", "Student need", "Interaction and tool category", "Separate tool?", "Reason"],
                          ch["tool_triage"]), ""]
        elif ch.get("tool_rule") == "per_module":
            out += ["### Tool allocation (concept-to-tool triage)", "",
                    "Tool count follows the master prompt (Section 5): usually 1 to 2 tools per module, only where the student's "
                    "own action shows something a video or a static figure cannot. Every concept was triaged; each tool is "
                    "described with the 21-field template of the Interactive Math Tool Design Framework. Result: %d tools."
                    % len(builder.tool_summary), "",
                    table(["Concept", "Difficulty", "Student need", "Interaction and tool category", "Separate tool?", "Reason"],
                          ch["tool_triage"]), ""]
        else:
            out += ["### Tool allocation (concept-to-tool triage)", "",
                "The Interactive Math Tool Design Framework sends every concept through three gates (conceptual necessity, "
                "action necessity, architectural efficiency); definitions, notation and routine procedures go to videos, worked "
                "examples and practice. The framework's own result for this chapter is %d tools, listed in the table below as "
                "'Yes (Tool n)'. The plan keeps its %d earlier tools as they were, at the owner's request, so the chapter has "
                "%d tools in all: %d earlier and %d framework tools, each on its own card (one tool per card)."
                % (len(fw), len(early), len(builder.tool_summary), len(early), len(fw)), "",
                table(["Concept", "Difficulty", "Student need", "Interaction and tool category", "Separate tool?", "Reason"],
                      ch["tool_triage"]), "",
                "Earlier tools kept: " + "; ".join("%s %s (card: %s)" % (k, t["title"], t["card"]) for k, t in early) + ".", ""]
    out += ["### Chapter-level misconceptions", "",
            table(["ID", "Misconception", "Counter-example", "Addressed in"], ch["misconceptions"]), "",
            "## 5. Modules", ""]
    for m in modules:
        out += ["## %s. %s" % (m["mid"], m["title"]), "",
                "Sections %s, pages %s. Estimated learning time %s minutes." % (m["sections"], m["pages"], m["minutes"]),
                "", "**Learning objectives**", "", bullets(m["objectives"], numbered=True), "",
                "**Success criteria**", "", bullets(m["success"]), "", "### Progression", "",
                table(["Stage", "What happens", "Delivered by"],
                      [[s, m["progression"][s][0], m["progression"][s][1]] for s in dsl.STAGES]), "",
                "**Recall (retrieval) questions**", "",
                table(["Question", "Answer", "Drawn from"], m["recall"]), ""]
        out += ["### Teaching cards", ""]
        videos, tools = [], []
        for e in m["topics"]:
            if e["type"] == "topic":
                out += ["#### Topic: %s" % e["name"], ""]
                for c in e["concepts"]:
                    out += ["**%s** (%s, p %s)" % (c["name"], c["role"], c["pages"]), ""]
                    out += [t.replace("\n", "  \n") + "\n" for _, t in c["blocks"]]
                    for d in c["diagrams"]:
                        out += ["Concept image slot: *%s*. %s Drawing: %s Visible text: %s"
                                % (d["title"], d["description"], d["spec"], "; ".join(d.get("labels") or [])), ""]
                    videos += c["videos"]
                    if c["tool"]:
                        tools.append(c["tool"])
            else:
                out += ["#### Topic: %s" % qtopic_name(e, builder.repeated), "",
                        "Items: %s." % ", ".join(short_ref(x) for x in e["qids"]), ""]
        videos += [x["video"] for x in m["questions"] if x["video"]]
        out += ["### Video specifications", ""]
        out += [md_video(v, builder.video_summary[v["vid"]]["media_id"]) for v in videos] or ["None in this module.", ""]
        out += ["### Tool specifications", ""]
        out += [(md_tool(t, builder.tool_summary[t["tid"]]["media_id"], builder.tool_summary[t["tid"]]["card"])
                 if "class_subject" in t else md_tool15(t, builder.tool_summary[t["tid"]]["media_id"]))
                for t in tools] or ["None in this module.", ""]
        out += ["### Practice and assessment", ""]
        groups = (("Solved examples", ("example",)), ("Guided practice (b)", ("b",)),
                  ("Independent practice (c)", ("c",)), ("Exercise questions solved in a video (a)", ("a",)))
        reveals = {}
        for title, keys in groups:
            items = [x for x in m["questions"] if (x["assign"] in keys if keys[0] in ("a", "b", "c") else x["kind"] in keys)]
            if not items:
                continue
            out += ["#### %s" % title, ""]
            for x in items:
                out.append(md_question(x, qi[x["qid"]]))
                if x["qid"] in reveals:
                    out += ["A wrong answer shows: %s" % reveals[x["qid"]], ""]
        out += ["### Misconceptions addressed", "",
                bullets(["%s: %s Counter-example: %s" % (a, b, c) for a, b, c, _ in ch["misconceptions"]
                         if a in m["misconceptions"]]) or "None.", ""]
    revision = [x for m in modules for x in m["questions"] if x["kind"] == "misc"]
    out += ["## 6. Chapter assessment, revision and spaced review", "", "### Mixed revision set", "",
            table(["Miscellaneous Exercise question", "Assignment", "Level", "Module"],
                  [[short_ref(x["qid"]), ASSIGN_LONG[x["assign"]], x["level"], qi[x["qid"]]["module"]] for x in revision]),
            "", "### Spaced-review plan", "",
            table(["When", "Items that reappear in Recall"],
                  [[w, [short_ref(x) for x in ids]] for w, ids in ch["spaced_review"]]), "",
            "### Summary sheet", "", bullets(ch["summary_sheet"]), "", "### Concept map", "",
            table(["From", "Relation", "To"], ch["concept_map"]), "", "## 7. Final coverage check", ""]
    inv = ch["inventory"]
    refs = {r for row in builder.index for r in row["refs"]}
    count_rows = [["Sections and subsections", len(inv["sections"]), len(inv["sections"])]]
    for group, title in (("definitions", "Definitions"), ("theorems", "Theorems"), ("proofs", "Proofs and derivations"),
                         ("other", "Notes, remarks and other items")):
        listed = inv.get(group, [])
        count_rows.append([title, len(listed), len([x for x in listed if x in refs])])
    count_rows.append(["Solved examples", inv["examples"], len([x for x in qi if qi[x]["item"]["kind"] == "example"])])
    for ex, n in inv["exercises"].items():
        name = "Miscellaneous Exercise" if ex == "misc" else "Exercise %s" % ex
        prefix = "misc." if ex == "misc" else "ex%s." % ex
        count_rows.append([name + " questions", n, len([x for x in qi if x.startswith(prefix)])])
    out += [table(["Item", "In the chapter", "Assigned in the plan"], count_rows), "",
            "### Sections", "", table(["Section", "Title", "Page"], inv["sections"]), "",
            "### Every exercise question and its assignment", "",
            table(["Question", "Assignment", "Module"],
                  [[short_ref(x["qid"]), ASSIGN_LONG[x["assign"]], qi[x["qid"]]["module"]]
                   for m in modules for x in m["questions"] if x["assign"]]), "",
            "### Deleted or absent: not covered", "", table(["Topic", "Note"], ch["deleted"] or [["none", ""]]), "",
            "### Correctness and numbering", "",
            "- %d machine checks (sympy) on %d questions all pass. Proof-type items are checked on instances."
            % (verify_count, verify_items),
            "- Example and exercise numbers match the chapter inventory; the build fails on a missing or unlisted number.",
            "", "### Items the author is unsure about", "", bullets(ch["unsure"]) or "- none", ""]
    text = "\n".join(out)
    if not ch.get("question_videos"):
        text = text.replace(ASSIGN_LONG["a"], "(a) fully worked solution").replace(
            "Exercise questions solved in a video (a)", "Exercise questions with a fully worked solution (a)")
    return text


# ---------------------------------------------------------------------------- main
def strip_question_videos(plan):
    """Owner's rule of 7 December 2026: textbook questions and their solutions carry no video. Takes the solution
    videos (video_role "exercise") out of a plan and out of everything that points at them: topic media and content
    types, card media ids, the "video" practice tag, video_coverage and source_metadata.videos. Teaching-card videos,
    text, images, tools and times stay as they are. Returns the removed media ids."""
    removed = set()
    for module in plan["modules"]:
        for segment in module["segments"]:
            for topic in segment["topics"]:
                drop = {m["id"] for m in topic["media"] if m["type"] == "video" and m.get("video_role") == "exercise"}
                for card in topic["concepts"]:
                    for block in card.get("content") or []:
                        if block.get("practice_mode") == "video":
                            del block["practice_mode"]
                if not drop:
                    continue
                removed |= drop
                topic["media"] = [m for m in topic["media"] if m["id"] not in drop]
                types = sorted({m["type"] for m in topic["media"]})
                order = [t for t in ("2d_tool", "video", "image") if t in types]
                topic["available_content_types"] = types
                for i, key in enumerate(("primary_content_type", "secondary_content_type", "tertiary_content_type")):
                    topic[key] = order[i] if len(order) > i else None
                kind_of = {m["id"]: m["type"] for m in topic["media"]}
                for card in topic["concepts"]:
                    if not drop & set(card.get("media_ids") or []):
                        continue
                    card["media_ids"] = [i for i in card["media_ids"] if i not in drop]
                    card["video_media_ids"] = [i for i in card.get("video_media_ids") or [] if i not in drop]
                    kinds = {kind_of[i] for i in card["media_ids"] if i in kind_of}
                    card["source_media"] = ("video" if card["video_media_ids"] else "2d_tool" if "2d_tool" in kinds
                                            else "image" if kinds else None)
    plan["video_coverage"] = [x for x in plan.get("video_coverage") or [] if x.get("video_id") not in removed]
    meta = plan.get("source_metadata") or {}
    if "videos" in meta:
        meta["videos"] = {k: v for k, v in meta["videos"].items() if v.get("media_id") not in removed}
    text = json.dumps(plan, ensure_ascii=False)
    left = [i for i in removed if re.search(re.escape(i) + r"(?![0-9])", text)]
    if left:
        raise SystemExit("solution videos are still referenced: %s" % sorted(left)[:5])
    return removed


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    folder = os.path.abspath(sys.argv[1])
    check_only = "--check" in sys.argv
    partial = "--partial" in sys.argv
    only = None
    if "--only" in sys.argv:
        only = sys.argv[sys.argv.index("--only") + 1].split(",")
        partial = True
    ch, modules = load(folder, only)
    problems = text_problems(ch, modules)
    problems += structure_problems(ch, modules, partial)
    vproblems, vcount, vitems = verify_problems(modules)
    problems += vproblems
    builder = Builder(ch, modules)
    plan = builder.build()
    if not ch.get("question_videos"):
        dropped = strip_question_videos(plan)
        for key in [k for k, v in builder.video_summary.items() if v["media_id"] in dropped]:
            del builder.video_summary[key]
        for m in modules:                   # after the checks and the build: the design document lists none either
            for item in m["questions"]:
                item["video"] = None
    pproblems, warnings = plan_problems(plan)
    if partial:
        pproblems = [p for p in pproblems if "preflight: no objectives" not in p]
    problems += pproblems

    stats = media_content.summarise(plan)
    kinds = {}
    for m in modules:
        for x in m["questions"]:
            kinds[x["assign"] or x["kind"]] = kinds.get(x["assign"] or x["kind"], 0) + 1
    print("modules %(modules)d, topics %(topics)d, concepts %(concepts)d, objectives %(objectives)d, "
          "media %(media)d, tools %(tools)d" % stats)
    print("questions:", dict(sorted(kinds.items())))
    print("videos: %d, verify checks: %d on %d questions" % (len(builder.video_summary), vcount, vitems))
    if warnings:
        print("%d warning(s):" % len(warnings))
        for w in warnings[:40]:
            print("  ~", w)
    if problems:
        print("%d PROBLEM(S):" % len(problems))
        for p in problems:
            print("  -", p)
    else:
        print("all checks passed")

    if "--json" in sys.argv:
        target = sys.argv[sys.argv.index("--json") + 1]
        with io.open(target, "w", encoding="utf-8") as f:
            json.dump(plan, f, ensure_ascii=False, indent=1)
        print("wrote draft plan %s" % target)
    if not check_only and not partial:
        out = os.path.join(folder, "%s.json" % ch["chapter_id"])
        with io.open(out, "w", encoding="utf-8") as f:
            json.dump(plan, f, ensure_ascii=False, indent=1)
        with io.open(os.path.join(folder, "LP.md"), "w", encoding="utf-8") as f:
            f.write(design_document(ch, modules, builder, vcount, vitems, warnings))
        print("wrote %s and LP.md" % out)
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
