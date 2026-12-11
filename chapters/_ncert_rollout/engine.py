# -*- coding: utf-8 -*-
"""NCERT word-for-word rollout, Class 6-8. Rules: docs/karan-MD/NCERT_WORD_FOR_WORD_LP_PROMPT.md

    python3 engine.py prepare 6_1    fetch the LIVE plan, render the textbook pages, write the dump the writer reads
    python3 engine.py build   6_1    live plan + spec.py -> the new plan (renumbered) and the tool copies
    python3 engine.py check   6_1    every check; exit 0 only when the chapter may be uploaded
    python3 engine.py ship    6_1    re-read live, upload tools and plan, read back, record      (the lead only)
    python3 engine.py status

A chapter's writer produces one thing: chapters/maths<c>_ch<n>/ncert_verbatim/spec.py (see AGENT_BRIEF.md).
The engine never drops a video, picture or tool: a spec that would is refused.
"""
from __future__ import annotations

import collections
import concurrent.futures
import copy
import fcntl
import io
import json
import os
import re
import runpy
import subprocess
import sys
import time
import unicodedata
import urllib.error
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, "..", ".."))
ROOT = os.path.dirname(REPO)
sys.path.insert(0, REPO)
sys.path.insert(0, os.path.join(REPO, "upload"))
from core.solutions.schema import tex_to_plain          # noqa: E402
from gates.media_content import preflight               # noqa: E402
import upload_lp                                        # noqa: E402
import upload_tool                                      # noqa: E402

BASE = "https://staging.singularity-learn.com"
API = BASE + "/agentapi/api/lp2/learning-plans/chapter/cbse_eng_maths%d_ch%d"
LB = "https://media.singularity-learn.com/"
GCS = "https://storage.googleapis.com/"
ASSETS = LB + "learning_plan_assets/V2/cbse/cbse/english/class_%d/mathematics/ch_%d/diagram_nv1"
DIAGRAM = "DIAGRAM · "
CHAPTERS = ["6_%d" % n for n in range(1, 11)] + ["7_%d" % n for n in range(1, 16)] + \
    ["8_%d" % n for n in range(2, 15)]                 # 8_1 was done first, by hand
URL_FIELDS = ("video_url", "image_url", "2d_tool_url", "2d_tool_json")


# ============================================================================================ basics
def parse_key(key):
    c, n = key.split("_")
    return int(c), int(n)


def chdir(key):
    return os.path.join(REPO, "chapters", "maths%d_ch%d" % parse_key(key), "ncert_verbatim")


def shm(key):
    return os.path.join("/dev/shm/ncert", key)


def book_path(key):
    c, n = parse_key(key)
    if c == 6:
        name = "fegp1%02d" % n
    elif c == 7:
        name = "gegp1%02d" % n if n <= 8 else "gegp2%02d" % (n - 8)
    else:
        name = "hegp1%02d" % n if n <= 7 else "hegp2%02d" % (n - 7)
    return os.path.join(REPO, "textbooks", "class%d" % c, name + ".pdf")


def load_json(path):
    with io.open(path, encoding="utf-8") as handle:
        return json.load(handle)


def save_json(path, obj, indent=1):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with io.open(path, "w", encoding="utf-8") as handle:
        json.dump(obj, handle, ensure_ascii=False, indent=indent)


def http_json(url):
    last = None
    for attempt in range(8):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "curl/8"})
            with urllib.request.urlopen(req, timeout=180) as r:
                return json.load(r)
        except Exception as err:                        # staging answers 502 now and then
            last = err
            time.sleep(8 + 6 * attempt)
    raise SystemExit("cannot read %s: %s" % (url, last))


def http_bytes(url):
    """The file, or None when it does not exist."""
    for attempt in range(4):
        r = subprocess.run(["curl", "-s", "-w", "\n%{http_code}", "--max-time", "90", url], capture_output=True)
        body, _, code = r.stdout.rpartition(b"\n")
        if code == b"200":
            return body
        if code in (b"404", b"403"):
            return None
        time.sleep(5)
    raise SystemExit("cannot fetch %s (http %s)" % (url, code.decode()))


def http_status(urls):
    def one(u):
        for attempt in range(3):
            code = subprocess.run(["curl", "-s", "-o", "/dev/null", "-I", "--max-time", "60", "-w", "%{http_code}", u],
                                  capture_output=True, text=True).stdout
            if code in ("200", "404", "403"):
                break
            time.sleep(4)
        return u, code
    with concurrent.futures.ThreadPoolExecutor(10) as pool:
        return dict(pool.map(one, sorted(set(urls))))


def live_versions(key):
    versions = http_json(API % parse_key(key) + "/versions")["data"]
    active = [v["version"] for v in versions if v.get("isActive")]
    if len(active) != 1:
        raise SystemExit("%s: active versions = %s" % (key, active))
    return active[0], max(v["version"] for v in versions)


def live_plan(key, version):
    data = http_json(API % parse_key(key) + "?version=%d" % version)["data"]["plan"]["planJson"]
    return json.loads(data) if isinstance(data, str) else data


def topics_of(plan):
    return [t for m in plan["modules"] for s in m["segments"] for t in s["topics"]]


def media_of(plan):
    return [n for t in topics_of(plan) for n in t.get("media") or []]


def cnum(cid):
    return int(cid.rsplit(".C", 1)[1])


def short(media_id):
    return "C" + media_id.rsplit(".C", 1)[1]


def is_question_topic(t):
    return t["topic_name"].strip().lower().startswith("question")


# ============================================================================================ prepare
def render_book(key):
    import pypdfium2 as pdfium
    out = shm(key)
    os.makedirs(out, exist_ok=True)
    pdf_path = book_path(key)
    pdf = pdfium.PdfDocument(pdf_path)
    text = []
    for i in range(len(pdf)):
        png = os.path.join(out, "p%02d.png" % (i + 1))
        try:
            page = pdf[i]
            if not os.path.exists(png):
                page.render(scale=1.7).to_pil().save(png)
            text.append(page.get_textpage().get_text_range())
        except Exception:
            subprocess.run(["mutool", "draw", "-q", "-r", "122", "-o", png, pdf_path, str(i + 1)], check=False)
            r = subprocess.run(["mutool", "draw", "-q", "-F", "txt", pdf_path, str(i + 1)], capture_output=True)
            text.append(r.stdout.decode("utf-8", "replace"))
    with io.open(os.path.join(out, "book.txt"), "w", encoding="utf-8") as handle:
        for i, t in enumerate(text):
            handle.write("=====PAGE %d=====\n%s\n" % (i + 1, t.replace("\r", "")))
    return len(text)


def dump_plan(key, plan, version):
    lines = ["CHAPTER %s   %s   \"%s\"   live version v%d" % (key, plan["chapter_id"], plan.get("chapter_name"), version),
             "Textbook: %s   page images %s/pNN.png   text %s/book.txt" % (book_path(key), shm(key), shm(key)), ""]

    def clip(s, n):
        s = " / ".join(x.strip() for x in str(s or "").split("\n") if x.strip())
        return s if len(s) <= n else s[:n] + " ..."

    for m in plan["modules"]:
        lines.append("\n######## MODULE %s  %s" % (m["module_id"], m.get("module_name")))
        for s in m["segments"]:
            for t in s["topics"]:
                kind = "QUESTIONS" if is_question_topic(t) else (t.get("topic_type") or "")
                lines.append("\n===== TOPIC %s  \"%s\"  [%s]" % (t["topic_id"], t["topic_name"], kind))
                nodes = {n["id"]: n for n in t.get("media") or []}
                for c in t["concepts"]:
                    cid = c["concept_id"]
                    part = {"question": "Q  ", "answer": "ANS"}.get(c.get("qt_part"), "   ")
                    lines.append("\n  C%d %s \"%s\"" % (cnum(cid), part, c.get("concept_name")))
                    for n in nodes.values():
                        if n.get("concept_id") != cid:
                            continue
                        ref = short(n["id"])
                        if n["type"] == "video":
                            lines.append("      media %s VIDEO: %s | %s" % (ref, n.get("title"), clip(n.get("description"), 200)))
                        elif n["type"] == "2d_tool":
                            lines.append("      media %s TOOL: %s | %s" % (ref, n.get("tool_name") or n.get("title"), clip(n.get("description"), 160)))
                        elif str(n.get("title", "")).startswith(DIAGRAM):
                            lines.append("      media %s EXISTING DIAGRAM (%s): %s | %s" % (ref, n.get("image_role") or "lesson", n.get("title"), clip(n.get("description"), 260)))
                        else:
                            lines.append("      media %s IMAGE: %s | %s" % (ref, n.get("title"), clip(n.get("description"), 180)))
                    for b in c.get("content") or []:
                        extra = " ".join("%s=%s" % (k, b[k]) for k in ("book_number", "coverage_id") if b.get(k))
                        bk = b.get("block_kind")
                        limit = 2500 if bk in ("worked_example", "exercise", "exercise_question", "textbook_text") or part.strip() else 350
                        lines.append("      [%s] %s" % (bk, extra))
                        lines.append("        " + clip(b.get("text"), limit))
    with io.open(os.path.join(shm(key), "dump.txt"), "w", encoding="utf-8") as handle:
        handle.write("\n".join(lines) + "\n")


def cmd_prepare(key):
    active, newest = live_versions(key)
    plan = live_plan(key, active)
    d = chdir(key)
    save_json(os.path.join(d, "source.json"), plan)
    save_json(os.path.join(d, "meta.json"), {"key": key, "live_version": active, "newest_version": newest})
    pages = render_book(key)
    dump_plan(key, plan, active)
    n = collections.Counter(x["type"] for x in media_of(plan))
    print("%s ready: live v%d (newest v%d), %d textbook pages, %d concepts, %d videos / %d pictures / %d tools" %
          (key, active, newest, pages, sum(len(t["concepts"]) for t in topics_of(plan)), n["video"], n["image"], n["2d_tool"]))
    print("  dump : %s/dump.txt\n  pages: %s/p01.png ..\n  write: %s/spec.py" % (shm(key), shm(key), d))


# ============================================================================================ the spec
def L(old=None, lines=(), name=None, take=(), absorb=()):
    """A lesson concept. old = "C12" (an existing concept) or None for a new one (then name= is required)."""
    return dict(kind="lesson", old=old, lines=list(lines), name=name, take=list(take), absorb=list(absorb))


def _pair(old):
    if not old:
        return []
    return [old] if isinstance(old, str) else list(old)


def Q(old=None, q=(), a=(), label="", cov="", qfig=None, afig=None, take_q=(), take_a=(), absorb=(), figure_it_out=False):
    """A question whose answer NCERT prints (answer pages or chapter text). Every line is NCERT wording."""
    return dict(kind="q", written=False, old=_pair(old), q=list(q), a=list(a), steps=[], answer="", label=label, cov=cov,
                qfig=qfig, afig=afig, take_q=list(take_q), take_a=list(take_a), absorb=list(absorb), fio=figure_it_out)


def W(old=None, q=(), steps=(), answer="", label="", cov="", qfig=None, afig=None, take_q=(), take_a=(), absorb=(),
      figure_it_out=False):
    """A question NCERT prints no answer for: q is NCERT wording, steps and answer are written by us."""
    return dict(kind="q", written=True, old=_pair(old), q=list(q), a=[], steps=list(steps), answer=answer, label=label,
                cov=cov, qfig=qfig, afig=afig, take_q=list(take_q), take_a=list(take_a), absorb=list(absorb),
                fio=figure_it_out)


def load_spec(key):
    path = os.path.join(chdir(key), "spec.py")
    if not os.path.exists(path):
        raise SystemExit("no spec at %s" % path)
    sys.path.insert(0, chdir(key))
    try:
        ns = runpy.run_path(path, init_globals={"L": L, "Q": Q, "W": W})
    finally:
        sys.path.remove(chdir(key))
    spec = {k: ns.get(k) for k in ("BOOK_PAGES", "PLAN", "NEW_TOPICS", "CONTENT", "FIGURES", "DROP", "NOTES")}
    for k, empty in (("NEW_TOPICS", {}), ("FIGURES", {}), ("DROP", {}), ("NOTES", [])):
        spec[k] = spec[k] or empty
    for k in ("BOOK_PAGES", "PLAN", "CONTENT"):
        if not spec[k]:
            raise SystemExit("spec.py must define %s" % k)
    return spec


# ============================================================================================ build
QUESTION_TEMPLATE = {
    "tier": None, "content": [], "qt_part": "question",
    "adaptive": {"say": False, "tier": None, "rescue": False, "discovery": False, "hint_ladder": False,
                 "added_for_tier": [], "check_my_thinking": False},
    "key_terms": [], "media_ids": [], "concept_id": "", "ncert_refs": [], "concept_name": "", "objective_id": None,
    "source_media": None, "is_enrichment": True, "objective_ids": [], "predict_first": "", "misconceptions": [],
    "enrichment_type": "enrichment", "mixed_objective_ids": [], "recap_objective_ids": [], "source_segment_role": "practice",
}
LESSON_TEMPLATE = {
    "content": [], "key_terms": [], "media_ids": [], "concept_id": "", "ncert_refs": [], "bloom_level": "Understand",
    "concept_name": "", "objective_id": None, "is_enrichment": False, "objective_ids": [], "misconceptions": [],
    "source_segment_role": None,
}


PLAIN_SIGNS = {"ldots": "…", "cdots": "⋯", "dots": "…", "rightarrow": "→", "Rightarrow": "⇒", "leftarrow": "←",
               "to": "→", "quad": " ", "qquad": " ", "square": "□", "Box": "□", "infty": "∞", "le": "≤", "ge": "≥",
               "sim": "~", "times": "×", "mid": "|", "leftrightarrow": "↔", "longleftrightarrow": "↔",
               "longrightarrow": "→", "star": "★", "bullet": "•", "pm": "±", "approx": "≈", "neq": "≠", "propto": "∝"}
# commands that sit over or round their argument
PLAIN_WRAPS = {"overrightarrow": "\u2192", "overleftrightarrow": "\u2194", "overleftarrow": "\u2190", "vec": "\u2192",
               "boxed": "", "underline": "", "overbrace": "", "underbrace": "", "mathbf": "", "mathit": "", "cancel": "", "bcancel": "", "xcancel": "",
               "hat": "\u0302", "widehat": "\u0302", "dot": "\u0307", "ddot": "\u0308"}


SUBSCRIPT = str.maketrans("0123456789", "\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089")
SUPERSCRIPT = str.maketrans("0123456789-+n", "\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079\u207b\u207a\u207f")


def _power(found):
    body = (found.group(1) if found.group(1) is not None else found.group(2)).replace(" ", "")
    if body and all(ch in "0123456789-+n" for ch in body):
        return body.translate(SUPERSCRIPT)
    return "^(%s)" % body


def powers(t):
    """Exponents first: core.solutions.schema.tex_to_plain turns ^{20} into a squared sign followed by 0, and
    cannot read a fraction whose parts still hold braces."""
    t = re.sub(r"\^\{\\text\{\s*(st|nd|rd|th)\s*\}\}", r"\1", t)
    t = re.sub(r"\^\{?\\circ\}?", "\u00b0", t)
    t = re.sub(r"(?<=[A-Za-z)])_(?:\{(\d+)\}|(\d))", lambda m: (m.group(1) or m.group(2)).translate(SUBSCRIPT), t)
    return re.sub(r"\^\{([^{}\\]*)\}|\^(\d)", _power, t)


def plain(t):
    t = powers(t)
    t = re.sub(r"\\underline\{\\hspace\{[^{}]*\}\}", "___", t)
    t = re.sub(r"\\(?:overline|bar)\{([^{}]*)\}", lambda m: "".join(ch + "\u0305" for ch in m.group(1)), t)
    for _ in range(2):
        t = re.sub(r"\\(%s)\{([^{}]*)\}" % "|".join(PLAIN_WRAPS), lambda m: m.group(2) + PLAIN_WRAPS[m.group(1)], t)
    t = re.sub(r"\\(?:begin|end)\{\w+\*?\}(?:\{[^{}]*\})?", " ", t).replace("&", " ")
    t = re.sub(r"\\hspace\{[^{}]*\}", " ", t)
    t = re.sub(r"\\(left|right)(?![a-zA-Z])", "", t)
    t = re.sub(r"\\(%s)(?![a-zA-Z])" % "|".join(PLAIN_SIGNS), lambda m: PLAIN_SIGNS[m.group(1)], t)
    t = t.replace(r"\sqrt[3]{\ }", "∛").replace(r"\sqrt{\ }", "√")
    t = re.sub(r"\\sqrt\[3\]\{([^{}]*)\}", "∛\\1", t)
    t = t.replace(r"n^{\text{th}}", "nth").replace(r"\pm", "±").replace(r"\#", "#").replace(r"\_", "_")
    t = t.replace(r"\vdots", "⋮").replace(r"\angle", "∠").replace(r"\triangle", "△").replace(r"\cong", "≅")
    t = t.replace(r"\parallel", "∥").replace(r"\perp", "⊥").replace(r"\leq", "≤").replace(r"\geq", "≥").replace(r"\%", "%")
    return tex_to_plain(t)


def walk(o, fn):
    """fn applied to every string value and key; urls are left alone."""
    if isinstance(o, dict):
        return {walk(k, fn): walk(v, fn) for k, v in o.items()}
    if isinstance(o, list):
        return [walk(v, fn) for v in o]
    if isinstance(o, str) and not o.startswith("http"):
        return fn(o)
    return o


def no_dash(o):
    """The platform allows no em or en dash. Only the dash changes, never a word."""
    def fix(s):
        if "\u2014" not in s and "\u2013" not in s:
            return s
        s = re.sub("[ \t]*\u2014[ \t]*", " - ", s).replace("\u2013", "-")
        return re.sub("[ \t]+(?=\n|$)", "", s)
    return walk(o, fix)


def token(mid):
    return "{{DIAGRAM:%s}}" % mid


class Source:
    """The live plan, indexed, with its dangling media references repaired."""

    def __init__(self, plan):
        self.plan = plan
        self.topics = {t["topic_id"]: t for t in topics_of(plan)}
        self.segments = {s["topics"][0]["topic_id"]: s for m in plan["modules"] for s in m["segments"]}
        for m in plan["modules"]:
            for s in m["segments"]:
                assert len(s["topics"]) == 1, "segment %s holds %d topics" % (s["segment_id"], len(s["topics"]))
        self.concepts, self.topic_of = {}, {}
        for t in self.topics.values():
            for c in t["concepts"]:
                n = cnum(c["concept_id"])
                assert n not in self.concepts, "two concepts numbered C%d" % n
                self.concepts[n] = c
                self.topic_of[n] = t["topic_id"]
        self.media = {}
        self.order = []
        for t in self.topics.values():
            for node in t.get("media") or []:
                assert node["id"] not in self.media, "media id twice: " + node["id"]
                self.media[node["id"]] = node
                self.order.append(node["id"])
        by_concept = collections.defaultdict(list)
        for mid in self.order:
            by_concept[self.media[mid]["concept_id"]].append(mid)
        self.dangling = 0
        ids = {c["concept_id"] for c in self.concepts.values()}
        orphans = [m for m in self.order if self.media[m]["concept_id"] not in ids]
        assert not orphans, "media whose concept does not exist: %s" % orphans[:5]
        self.own = by_concept

    def concept(self, ref):
        m = re.fullmatch(r"(?:.*\.)?C(\d+)", ref or "")
        if not m or int(m.group(1)) not in self.concepts:
            raise SystemExit("spec names a concept the live plan does not have: %r" % ref)
        return int(m.group(1))

    def media_ref(self, ref):
        m = re.fullmatch(r"(?:.*\.)?(C\d+)\.([A-Z0-9]+\d)", ref or "")
        if m:
            n = int(m.group(1)[1:])
            if n in self.concepts:
                mid = self.concepts[n]["concept_id"] + "." + m.group(2)
                if mid in self.media:
                    return mid
        raise SystemExit("spec names a media id the live plan does not have: %r" % ref)


def figure_node(spec, name, key, concept_id, index, side):
    if name not in spec["FIGURES"]:
        raise SystemExit("figure %r is not described in FIGURES" % name)
    f = spec["FIGURES"][name]
    for field in ("title", "alt", "draw", "page"):
        if not f.get(field):
            raise SystemExit("FIGURES[%r] needs %r" % (name, field))
    mid = "%s.IMG%d" % (concept_id, 900 + index)           # a temporary number; the renumbering gives the real one
    word = {"question": " question figure", "solution": " solution figure", None: " figure"}[side]
    checks, avoid = list(f.get("checks") or []), list(f.get("avoid") or [])
    node = {
        "id": mid, "type": "image", "title": "%s%s%s" % (DIAGRAM, f["title"], word), "concept_id": concept_id,
        "home_concept_id": concept_id, "image_category": "concept", "subtype": "illustration",
        "build_status": "placeholder", "aspect_ratio": "16:9", "image_dimensions": "1920x1080", "image_url": "",
        "planned_url": "", "description": f["alt"], "labels": list(f.get("text") or []),
        "context": "%s. PLACEHOLDER: specified, not generated yet." % f["title"],
        "diagram_spec": {
            "reason": f.get("reason") or "The textbook shows this figure or the answer needs it.",
            "reason_codes": ["book_figure"], "diagram_type": name, "aspect_ratio": "16:9", "alt_text": f["alt"],
            "visible_text": list(f.get("text") or []), "manim_description": f["draw"], "must_not_show": avoid,
            "accuracy_checks": checks, "derived_from": None,
            "render_note": "16:9 card with logo and watermark, no title banner.",
            "content": {"type": name, "source_page": f["page"], "instructions": f["draw"]},
        },
        "generation_prompt": f["draw"], "negative_prompt": "; ".join(avoid), "accuracy_constraints": "\n".join(checks),
        "render_source": {"engine": "manim", "scene": "nv_" + name, "code_url": "", "style_url": ""},
        "instructions_for_student": "Compare this with your own working, step by step." if side == "solution"
        else "Look carefully at the figure.",
        "teaching_notes": "Show only after the student has attempted the question." if side == "solution" else "",
        "related_concept_ids": [], "source_image_key": "",
    }
    if side:
        node["image_role"] = side
    return no_dash(node)


def build_plan(key):
    meta = load_json(os.path.join(chdir(key), "meta.json"))
    live = load_json(os.path.join(chdir(key), "source.json"))
    src = Source(copy.deepcopy(live))
    spec = load_spec(key)
    plan = src.plan
    problems = []

    # ------------------------------------------------------------ the new topic list
    module_ids = [m["module_id"] for m in plan["modules"]]
    layout = list(spec["PLAN"].items()) if isinstance(spec["PLAN"], dict) else list(spec["PLAN"])
    if [m for m, _ in layout] != module_ids:
        raise SystemExit("PLAN must list the modules %s in order, got %s" % (module_ids, [m for m, _ in layout]))
    order = [tid for _, tids in layout for tid in tids]
    if len(order) != len(set(order)):
        raise SystemExit("a topic is listed twice in PLAN")
    for tid in order:
        if tid not in src.topics and tid not in spec["NEW_TOPICS"]:
            raise SystemExit("PLAN names an unknown topic %r" % tid)
        if tid not in spec["CONTENT"]:
            raise SystemExit("CONTENT has nothing for topic %r" % tid)
    for tid in spec["CONTENT"]:
        if tid not in order:
            raise SystemExit("CONTENT[%r] is not in PLAN" % tid)

    temp_topic = {}
    for i, name in enumerate(spec["NEW_TOPICS"], 1):
        module = next(m for m, tids in layout if name in tids)
        temp_topic[name] = "%s.S%d.T%d" % (module, 900 + i, 900 + i)

    # ------------------------------------------------------------ which concept is used where
    used = {}                       # old concept number -> where
    def use(n, where):
        if n in used:
            problems.append("C%d is used twice (%s and %s)" % (n, used[n], where))
        used[n] = where

    next_new = [9000]

    def new_id(tid):
        next_new[0] += 1
        return "%s.C%d" % (tid, next_new[0])

    target = {mid: src.media[mid]["concept_id"] for mid in src.order}        # media -> concept it will sit on
    moved = {}
    absorbed_into = {}
    taken = []                      # media moved one by one, in the order the spec lists them
    planned = []                    # (topic, [(concept dict, payload)])

    for tref in order:
        tid = temp_topic.get(tref, tref)
        entries = spec["CONTENT"][tref]
        kinds = {e["kind"] for e in entries}
        if len(kinds) != 1:
            problems.append("topic %s mixes lessons and questions, or is empty" % tref)
            continue
        is_q = kinds == {"q"}
        declared_q = (spec["NEW_TOPICS"][tref].get("kind") == "questions") if tref in spec["NEW_TOPICS"] \
            else is_question_topic(src.topics[tref])
        if is_q != declared_q:
            problems.append("topic %s: a %s topic holds %s" % (tref, "questions" if declared_q else "lesson",
                                                             "questions" if is_q else "lessons"))
        rows = []
        for i, e in enumerate(entries, 1):
            if e["kind"] == "lesson":
                if e["old"]:
                    n = src.concept(e["old"])
                    use(n, tref)
                    c = copy.deepcopy(src.concepts[n])
                else:
                    if not e["name"]:
                        problems.append("a new lesson concept in %s has no name" % tref)
                    c = copy.deepcopy(LESSON_TEMPLATE)
                    c["concept_id"] = new_id(tid)
                    c["concept_name"] = e["name"]
                for ref in e["take"]:
                    mid = src.media_ref(ref)
                    target[mid] = c["concept_id"]
                    moved[mid] = True
                    taken.append(mid)
                for ref in e["absorb"]:
                    n2 = src.concept(ref)
                    use(n2, "absorbed into %s" % c["concept_id"])
                    absorbed_into[src.concepts[n2]["concept_id"]] = c["concept_id"]
                    for mid in src.own.get(src.concepts[n2]["concept_id"], []):
                        target[mid] = c["concept_id"]
                        moved[mid] = True
                rows.append((c, ("lesson", e)))
            else:
                if len(e["old"]) > 2:
                    problems.append("%s item %d: old takes at most (question, answer)" % (tref, i))
                olds = [src.concept(x) for x in e["old"][:2]]
                for n in olds:
                    use(n, tref)
                if olds:
                    qc = copy.deepcopy(src.concepts[olds[0]])
                else:
                    qc = copy.deepcopy(QUESTION_TEMPLATE)
                    qc["concept_id"] = new_id(tid)
                if len(olds) == 2:
                    ac = copy.deepcopy(src.concepts[olds[1]])
                else:
                    ac = copy.deepcopy(QUESTION_TEMPLATE)
                    ac["concept_id"] = new_id(tid)
                if len(olds) == 1:                   # one old concept held both: its videos and solution pictures go to the answer
                    for mid in src.own.get(qc["concept_id"], []):
                        node = src.media[mid]
                        if node["type"] == "video" or node.get("image_role") == "solution":
                            target[mid] = ac["concept_id"]
                            moved[mid] = True
                for field, c in (("take_q", qc), ("take_a", ac)):
                    for ref in e[field]:
                        mid = src.media_ref(ref)
                        target[mid] = c["concept_id"]
                        moved[mid] = True
                        taken.append(mid)
                        node = src.media[mid]
                        role = "question" if field == "take_q" else "solution"
                        if node["type"] == "image" and node.get("image_role") not in (None, role):
                            was = node["image_role"]
                            node["image_role"] = role
                            node["title"] = str(node.get("title", "")).replace(was + " figure", role + " figure")
                            if node.get("context"):
                                node["context"] = node["context"].replace(was.capitalize() + " figure", role.capitalize() + " figure")
                for ref in e["absorb"]:
                    n2 = src.concept(ref)
                    use(n2, "absorbed into %s" % ac["concept_id"])
                    absorbed_into[src.concepts[n2]["concept_id"]] = ac["concept_id"]
                    for mid in src.own.get(src.concepts[n2]["concept_id"], []):
                        node = src.media[mid]
                        home = qc if node.get("image_role") == "question" else ac
                        target[mid] = home["concept_id"]
                        moved[mid] = True
                rows.append((qc, ("question", e, i)))
                rows.append((ac, ("answer", e, i)))
        planned.append((tref, tid, rows))

    for ref, why in spec["DROP"].items():
        n = src.concept(ref)
        use(n, "dropped")
        cid = src.concepts[n]["concept_id"]
        stranded = [m for m in src.own.get(cid, []) if target[m] == cid]
        if stranded:
            problems.append("DROP C%d: it has media %s. Move them (take/absorb) or keep the concept." % (n, [short(m) for m in stranded]))
        if any(cid in (o.get("anchor") or []) for o in plan.get("objectives") or []):
            problems.append("DROP C%d: a learning objective is anchored on it; use absorb instead" % n)
    unused = sorted(set(src.concepts) - set(used))
    if unused:
        problems.append("these concepts of the live plan are not in the spec (use, absorb or DROP each): " +
                        ", ".join("C%d" % n for n in unused))
    kept_ids = {c["concept_id"] for _, _, rows in planned for c, _ in rows}
    for mid, cid in target.items():
        if cid not in kept_ids:
            problems.append("media %s would be left behind (its concept %s is not in the new plan)" % (short(mid), short(cid)))
    if problems:
        raise SystemExit("SPEC PROBLEMS:\n  - " + "\n  - ".join(problems[:40]))

    # ------------------------------------------------------------ media of each concept, in the old order
    nodes_of = collections.defaultdict(list)
    for mid in src.order:
        nodes_of[target[mid]].append(src.media[mid])
    rank = {m: i for i, m in enumerate(taken)}
    for lst in nodes_of.values():          # a concept's own media first, then the moved ones as the spec lists them
        lst.sort(key=lambda n: (1, rank[n["id"]]) if n["id"] in rank else (0, 0))
    for mid in moved:
        node = src.media[mid]
        node["concept_id"] = target[mid]
        if "home_concept_id" in node:
            node["home_concept_id"] = target[mid]
    new_figures = []

    def add_figure(name, cid, side):
        node = figure_node(spec, name, key, cid, len(new_figures) + 1, side)
        new_figures.append(node["id"])
        nodes_of[cid].append(node)
        return node["id"]

    def diagrams(cid):
        return [n["id"] for n in nodes_of[cid] if str(n.get("title", "")).startswith(DIAGRAM)]

    # ------------------------------------------------------------ write the content
    counter = [0]
    for tref, tid, rows in planned:
        tname = spec["NEW_TOPICS"][tref]["name"] if tref in spec["NEW_TOPICS"] else src.topics[tref]["topic_name"]
        prefix = re.sub(r"^\s*Questions\s*[:\-]?\s*", "", tname) or "Questions"
        for c, payload in rows:
            cid = c["concept_id"]
            if payload[0] == "lesson":
                e = payload[1]
                if not e["lines"]:
                    raise SystemExit("%s: lesson concept with no lines" % short(cid))
                lines, placed = [], set()
                for line in e["lines"]:
                    fm = re.fullmatch(r"\[\[fig:(\w+)\]\]", line.strip())
                    km = re.fullmatch(r"\[\[keep:([\w.]+)\]\]", line.strip())
                    if fm:
                        lines.append(token(add_figure(fm.group(1), cid, None)))
                    elif km:
                        mid = src.media_ref(km.group(1))
                        if target[mid] != cid:
                            raise SystemExit("[[keep:%s]] is not on concept %s; use take=" % (km.group(1), short(cid)))
                        lines.append(token(mid))
                        placed.add(mid)
                    else:
                        lines.append(line)
                for mid in diagrams(cid):
                    if token(mid) not in lines:
                        lines.append(token(mid))
                body = "\n".join(lines)
                block = {"text": body, "type": "paragraph", "lines": lines, "block_kind": "textbook_text",
                         "publication_text": body}
                refs = []
                for b in c.get("content") or []:
                    refs += [r for r in b.get("ncert_refs") or [] if r not in refs]
                if refs:
                    block["ncert_refs"] = refs
                vids = [n["id"] for n in nodes_of[cid] if n["type"] == "video"]
                if vids:
                    block["video_media_id"] = vids[0]
                if diagrams(cid):
                    block["image_media_id"] = diagrams(cid)[0]
                c["content"] = [no_dash(block)]
                c.pop("qt_part", None)
                if e["name"]:
                    c["concept_name"] = e["name"]
                continue

            part, e, index = payload
            old_blocks = c.get("content") or []
            first = old_blocks[0] if old_blocks else {}
            wanted = e["qfig"] if part == "question" else e["afig"]
            side = "question" if part == "question" else "solution"
            if wanted:
                for name in ([wanted] if isinstance(wanted, str) else wanted):
                    add_figure(name, cid, side)
            pictures = diagrams(cid)
            if not e["q"]:
                raise SystemExit("question with no text in %s" % tref)
            q_tex = "\n".join(e["q"])
            refs = []
            for r in [e["cov"]] + [r for b in old_blocks for r in b.get("ncert_refs") or []]:
                if r and r not in refs:
                    refs.append(r)
            if part == "question":
                counter[0] += 1
            cov = e["cov"] or "nv.%d" % counter[0]
            if cov not in refs:
                refs.insert(0, cov)
            fio = e["fio"]
            block = {"type": "paragraph", "block_kind": "exercise" if fio else "worked_example",
                     "item_kind": "figure_it_out" if fio else "prompt", "ncert_refs": refs,
                     "book_number": e["label"] or first.get("book_number") or "%s, Q%d" % (prefix, index),
                     "coverage_id": cov, "exercise_id": cov}
            if not fio:
                block["book_kind"] = "prompt"
                block["example_id"] = first.get("example_id") or "E0"
            if part == "question":
                body = q_tex + "".join("\n" + token(p) for p in pictures)
                block.update({"text": body, "question": plain(q_tex), "question_tex": body, "publication_text": body,
                              "steps": [], "answer": ""})
                if pictures:
                    block["image_media_id"] = pictures[0]
            else:
                head = "".join(token(p) + "\n" for p in pictures)
                if e["written"]:
                    if not e["steps"] or not e["answer"]:
                        raise SystemExit("W() needs steps and answer: %s" % q_tex[:80])
                    steps, answer = e["steps"], e["answer"]
                    body = head + "\n".join("$%d$. %s" % (k, s) for k, s in enumerate(steps, 1)) + "\nAnswer: " + answer
                    steps_tex, answer_tex = [head + steps[0]] + steps[1:], answer
                else:
                    if not e["a"]:
                        raise SystemExit("Q() needs the NCERT answer a=[...]: %s" % q_tex[:80])
                    steps, steps_tex = [], []
                    answer = "\n".join(e["a"])
                    body = head + ("Answer: " if len(e["a"]) == 1 else "Answer:\n") + answer
                    answer_tex = head + answer
                block.update({"text": body, "publication_text": body, "question": plain(q_tex),
                              "steps": [plain(s) for s in steps], "steps_tex": steps_tex,
                              "answer": plain(answer), "answer_tex": answer_tex})
                if pictures:
                    block["solution_image_media_id"] = pictures[0]
                    if len(pictures) > 1:
                        block["solution_image_media_ids"] = pictures
            vids = [n["id"] for n in nodes_of[cid] if n["type"] == "video"]
            if vids:
                block["video_media_id"] = vids[0]
                c["video_media_ids"] = vids
                c["source_media"] = "video"
            else:
                c.pop("video_media_ids", None)
            c["content"] = [no_dash(block)]
            c["qt_part"] = part
            c["ncert_refs"] = refs
            c["concept_name"] = no_dash("%s: %s%d" % (prefix, "Q" if part == "question" else "Ans", index))
            c.setdefault("source_segment_role", "practice")

    # self-written text students see outside the content blocks: NCERT words only (user decision)
    for _, _, rows in planned:
        for c, _payload in rows:
            for field in ("predict_first", "concept_description"):
                if c.get(field):
                    c[field] = ""

    # ------------------------------------------------------------ topics, segments, media lists
    old_home = {src.concepts[n]["concept_id"]: src.topic_of[n] for n in src.concepts}
    segments = {}
    topics = {}
    for tref, tid, rows in planned:
        if tref in spec["NEW_TOPICS"]:
            nt = spec["NEW_TOPICS"][tref]
            like = nt.get("like")
            if like not in src.topics:
                raise SystemExit("NEW_TOPICS[%r] needs like= an existing topic id" % tref)
            seg = copy.deepcopy({k: v for k, v in src.segments[like].items() if k != "topics"})
            top = copy.deepcopy({k: v for k, v in src.topics[like].items() if k not in ("concepts", "media")})
            name = nt["name"]
            summary = nt.get("summary") or ("Practise: %s." % re.sub(r"^Questions:\s*", "", name))
            seg.update({"segment_id": tid.rsplit(".", 1)[0], "segment_name": name, "summary": summary,
                        "brief_summary": summary, "detailed_summary": summary, "important_points": [],
                        "recall_questions": [], "segment_objective_ids": []})
            top.update({"topic_id": tid, "topic_name": name, "summary": summary, "brief_summary": summary,
                        "detailed_summary": summary, "objective_ids": [], "learning_objectives": [], "key_terms": []})
            for k in ("topic_summary", "original_chunk", "publication_chunk"):
                if k in top:
                    top[k] = summary
            if "topic_objective" in top:
                top["topic_objective"] = None
            if "depends_on" in top:
                top["depends_on"] = []
            if "session_minutes" in top:
                top["session_minutes"] = None
            seg, top = no_dash(seg), no_dash(top)
        else:
            seg = {k: v for k, v in src.segments[tref].items() if k != "topics"}
            top = src.topics[tref]
        top["concepts"] = [c for c, _ in rows]
        lst = []
        for c in top["concepts"]:
            mine = nodes_of[c["concept_id"]]
            lst += mine
            c["media_ids"] = [n["id"] for n in mine]
        top["media"] = lst
        if tref in spec["NEW_TOPICS"] and "available_content_types" in top:
            top["available_content_types"] = [x for x in ("video", "image", "2d_tool") if any(n["type"] == x for n in lst)] or ["image"]
        if "concept_bullets" in top:
            top["concept_bullets"] = [c["concept_name"] for c in top["concepts"]]
        seg["topics"] = [top]
        segments[tid], topics[tid] = seg, top
    previous = None
    seen = set()
    for _, tid, _rows in planned:
        top = topics[tid]
        if "depends_on" in top:
            ok = top["depends_on"] and all(x in seen for x in top["depends_on"])
            top["depends_on"] = top["depends_on"] if ok else ([previous] if previous else [])
        seen.add(tid)
        previous = tid
    for module, (_, tids) in zip(plan["modules"], layout):
        module["segments"] = [segments[temp_topic.get(t, t)] for t in tids]
        if not module["segments"]:
            raise SystemExit("module %s would be empty" % module["module_id"])

    # ------------------------------------------------------------ objectives follow their concept
    where = {c["concept_id"]: t["topic_id"] for t in topics.values() for c in t["concepts"]}
    entries = {}
    for t in src.topics.values():
        for o in t.get("learning_objectives") or []:
            if isinstance(o, dict):
                entries.setdefault(t["topic_id"], []).append(o)
    touched = set()
    for o in plan.get("objectives") or []:
        original = list(o.get("anchor") or [])
        anchors = [absorbed_into.get(a, a) for a in original]
        if original:
            o["anchor"] = anchors
        if anchors and anchors[0] in where:
            was, now = o.get("home_topic_id"), where[anchors[0]]
            if was and was != now and (anchors[0] != original[0] or old_home.get(anchors[0], was) != now):
                o["home_topic_id"] = now
                touched.update({was, now})
                for t in (was, now):
                    if t in topics and "objective_ids" in topics[t]:
                        ids = [x for x in topics[t]["objective_ids"] if x != o["objective_id"]]
                        if t == now:
                            ids.append(o["objective_id"])
                        topics[t]["objective_ids"] = ids
                        if "segment_objective_ids" in segments[t]:
                            segments[t]["segment_objective_ids"] = list(ids)
    if touched:
        every = [o for lst in entries.values() for o in lst]
        for tid, top in topics.items():
            if "learning_objectives" not in top:
                continue
            keep = []
            for o in every:
                a = [absorbed_into.get(x, x) for x in o.get("anchor") or []]
                if a and where.get(a[0]) == tid:
                    keep.append(dict(o, anchor=a, home_topic_id=tid))
            if tid in touched:
                top["learning_objectives"] = keep

    # an objective whose home topic is gone (its questions moved elsewhere) moves to the topic of its concept;
    # the server refuses a plan that names a missing topic
    for o in plan.get("objectives") or []:
        anchors = o.get("anchor") or []
        if o.get("home_topic_id") and o["home_topic_id"] not in topics and anchors and anchors[0] in where:
            gone, now = o["home_topic_id"], where[anchors[0]]
            o["home_topic_id"] = now
            top = topics[now]
            if "objective_ids" in top and o["objective_id"] not in top["objective_ids"]:
                top["objective_ids"] = top["objective_ids"] + [o["objective_id"]]
                if "segment_objective_ids" in segments[now]:
                    segments[now]["segment_objective_ids"] = list(top["objective_ids"])
            have = {x.get("objective_id") for x in top.get("learning_objectives") or [] if isinstance(x, dict)}
            for x in entries.get(gone, []):
                if "learning_objectives" in top and x.get("objective_id") not in have \
                        and [absorbed_into.get(a, a) for a in x.get("anchor") or []][:1] == anchors[:1]:
                    top["learning_objectives"] = top["learning_objectives"] + [dict(x, anchor=anchors, home_topic_id=now)]

    # ------------------------------------------------------------ metadata
    sm = plan.setdefault("source_metadata", {})
    if "ncert_coverage" in sm:
        coverage = {}
        for t in topics_of(plan):
            for c in t["concepts"]:
                for r in c.get("ncert_refs") or []:
                    coverage.setdefault(r, []).append(c["concept_id"])
        sm["ncert_coverage"] = coverage
    version = meta["newest_version"] + 1
    plan["version"] = version
    plan["plan_id"] = "%s_v%d" % (plan["chapter_id"], version)
    plan["_activate"] = True
    sm["ncert_verbatim"] = {
        "from": "%s_v%d" % (plan["chapter_id"], meta["live_version"]),
        "note": "Lesson text and question/answer wording made word for word with the NCERT chapter. Questions in book "
                "order. Answers NCERT does not print are written step by step. All videos, images and tools carried "
                "over; new pictures are DIAGRAM placeholders.",
        "book_notes": no_dash(list(spec["NOTES"])),
    }
    info = {"version": version, "live_version": meta["live_version"], "new_figures": len(new_figures),
            "written_answers": [], "dropped": spec["DROP"], "absorbed": len(absorbed_into),
            "dangling_refs_before": sum(1 for t in topics_of(live) for c in t["concepts"] for x in c.get("media_ids") or []
                                        if x not in src.media and not x.endswith(".IMG9"))}
    for tref, tid, rows in planned:
        for c, payload in rows:
            if payload[0] == "question" and payload[1]["written"]:
                info["written_answers"].append(c["content"][0]["book_number"])
    return plan, info, {k: v for k, v in target.items()}, new_figures


def renumber(plan, figure_ids):
    """Segments, topics and concepts 1, 2, 3 in reading order; media numbered per concept. Urls untouched.
    Returns (plan, names old->new)."""
    names = {}
    seg_n = con_n = 0
    for mi, m in enumerate(plan["modules"], 1):
        for s in m["segments"]:
            seg_n += 1
            new_seg = "%s.S%d" % (m["module_id"], seg_n)
            names[s["segment_id"]] = new_seg
            for t in s["topics"]:
                new_topic = "%s.T%d" % (new_seg, seg_n)
                names[t["topic_id"]] = new_topic
                nodes = {}
                for n in t["media"]:
                    nodes.setdefault(n["concept_id"], []).append(n)
                for c in t["concepts"]:
                    con_n += 1
                    new_c = "%s.C%d" % (new_topic, con_n)
                    names[c["concept_id"]] = new_c
                    count = collections.Counter()
                    for n in nodes.get(c["concept_id"], []):
                        kind = re.match(r".*\.([A-Z0-9]*?[A-Z])(\d+)$", n["id"]).group(1)
                        count[kind] += 1
                        names[n["id"]] = "%s.%s%d" % (new_c, kind, count[kind])
    rx = re.compile(r"M\d+\.S\d+(?:\.T\d+(?:\.C\d+(?:\.(?:IMG|VID|2D|3D|SIM)\d+)?)?)?(?!\d)")

    def swap(found):
        s = found.group(0)
        if s in names:
            return names[s]
        m = re.match(r"(.*\.C\d+)(\..+)$", s)
        if m and m.group(1) in names:
            return names[m.group(1)] + m.group(2)
        return s

    out = walk(plan, lambda s: rx.sub(swap, s))
    return out, names


def is_new_figure(n):
    """A picture slot this run made (not an old never-drawn picture of the live plan)."""
    return str((n.get("render_source") or {}).get("scene", "")).startswith("nv_")


def finish_new_figures(plan, key):
    base = ASSETS % parse_key(key)
    for n in media_of(plan):
        if is_new_figure(n) and n.get("image_url") == "":
            url = "%s/%s.png" % (base, n["id"])
            n["image_url"] = n["planned_url"] = url
            n["render_source"]["code_url"] = "%s/code/%s.py" % (base, n["id"])
            n["render_source"]["style_url"] = "%s/code/_style.py" % base


TOOL_ID = re.compile(r"M\d+\.S\d+\.T\d+\.C\d+(?!\d)(?:\.2D\d+)?(?:\.DONE)?")


def copy_tools(key, plan, names, live):
    """A tool reports "finished" under the id written inside its own files, so a renumbered tool gets a copy of
    the two files under the new id. The old files are never overwritten."""
    old_nodes = {n["id"]: n for n in media_of(live) if n["type"] == "2d_tool"}
    new_nodes = {n["id"]: n for n in media_of(plan) if n["type"] == "2d_tool"}
    copies, notes = [], []
    orig = os.path.join(chdir(key), "tools_orig")
    os.makedirs(orig, exist_ok=True)
    for old_id, old in old_nodes.items():
        new_id = names.get(old_id, old_id)
        node = new_nodes.get(new_id)
        if node is None:
            raise SystemExit("tool %s vanished in the renumbering" % old_id)
        url, jurl = old.get("2d_tool_url") or "", old.get("2d_tool_json") or ""
        m = re.search(r"/([^/]+)\.tsx$", url)
        stale = bool(m and re.fullmatch(r"M\d+\.S\d+\.T\d+\.C\d+\.2D\d+", m.group(1)) and m.group(1) != new_id)
        if new_id == old_id and not stale:
            continue
        event = (node.get("tool_config") or {}).get("terminal_event")
        if isinstance(event, dict) and event.get("doneId"):
            event["doneId"] = new_id + ".DONE"
        if not m or not jurl:
            notes.append("%s: no tool files to copy (url %r)" % (new_id, url[-60:]))
            continue
        file_id = m.group(1)
        files = {}
        for ext, u in (("tsx", url), ("json", jurl)):
            cached = os.path.join(orig, "%s.%s" % (old_id, ext))
            if os.path.exists(cached):
                data = open(cached, "rb").read()
            else:
                data = http_bytes(u.replace(LB, GCS) + "?cb=%d" % time.time())
                if data is not None:
                    open(cached, "wb").write(data)
            files[ext] = data
        if files["tsx"] is None or files["json"] is None:
            notes.append("%s: the tool's files do not load in the live plan either; urls left as they are" % new_id)
            continue
        mine = {old_id, file_id}
        concepts = {x.rsplit(".", 1)[0] for x in mine if ".C" in x}
        new_concept = new_id.rsplit(".", 1)[0]

        def swap(found):
            s = found.group(0)
            if s.endswith(".DONE"):
                return new_id + ".DONE"
            if s in mine:
                return new_id
            if s in concepts:
                return new_concept
            return s

        out = {ext: TOOL_ID.sub(swap, data.decode("utf-8")).encode("utf-8") for ext, data in files.items()}
        root = url.split("/2dtool/", 1)[0] + "/2dtool" if "/2dtool/" in url else os.path.dirname(os.path.dirname(url))
        folder = "%s/%s" % (root, new_id)
        for attempt, candidate in enumerate((folder, "%s/nv%d/%s" % (root, plan["version"], new_id),
                                             "%s/nv%db/%s" % (root, plan["version"], new_id))):
            clash = False
            for ext in ("tsx", "json"):
                there = http_bytes("%s/%s.%s?cb=%d" % (candidate.replace(LB, GCS), new_id, ext, time.time()))
                if there is not None and there != out[ext]:
                    clash = True
            if not clash:
                folder = candidate
                break
        else:
            raise SystemExit("no free folder for the copy of tool %s" % new_id)
        local = os.path.join(chdir(key), "Tools", new_id)
        os.makedirs(local, exist_ok=True)
        for ext in ("tsx", "json"):
            open(os.path.join(local, "%s.%s" % (new_id, ext)), "wb").write(out[ext])
        node["2d_tool_url"] = "%s/%s.tsx" % (folder, new_id)
        node["2d_tool_json"] = "%s/%s.json" % (folder, new_id)
        copies.append({"old": old_id, "new": new_id, "url": node["2d_tool_url"]})
    return copies, notes


def cmd_build(key):
    plan, info, target, figures = build_plan(key)
    live = load_json(os.path.join(chdir(key), "source.json"))
    plan, names = renumber(plan, figures)
    finish_new_figures(plan, key)
    copies, tool_notes = copy_tools(key, plan, names, live)
    stats = plan["source_metadata"].get("summary_stats")
    if isinstance(stats, dict):
        ts = topics_of(plan)
        for k, v in (("topics", len(ts)), ("concepts", sum(len(t["concepts"]) for t in ts)),
                     ("images", sum(n["type"] == "image" for n in media_of(plan))),
                     ("question_topics", sum(is_question_topic(t) for t in ts)),
                     ("question_concepts", sum(c.get("qt_part") == "question" for t in ts for c in t["concepts"]))):
            if k in stats:
                stats[k] = v
    info.update({"tool_copies": copies, "tool_notes": tool_notes,
                 "media": {m: names.get(m, m) for m in (n["id"] for n in media_of(live))},
                 "target": {m: names.get(c, c) for m, c in target.items()}})
    plan["source_metadata"]["ncert_verbatim"]["renumbered_from"] = {v: k for k, v in names.items()
                                                                 if v != k and not re.search(r"\.S9\d\d(\.|$)|\.C9\d{3}(\.|$)|\.IMG9\d\d$", k)}
    out = os.path.join(chdir(key), plan["chapter_id"] + ".json")
    save_json(out, plan)
    save_json(os.path.join(chdir(key), "build_info.json"), info)
    ts = topics_of(plan)
    print("built %s: v%d, %d topics, %d concepts, %d question pairs, %d new picture slots, %d tool copies" %
          (key, info["version"], len(ts), sum(len(t["concepts"]) for t in ts),
           sum(c.get("qt_part") == "question" for t in ts for c in t["concepts"]), info["new_figures"], len(copies)))
    for n in tool_notes:
        print("  note:", n)


# ============================================================================================ check
def book_words(text, n):
    s = unicodedata.normalize("NFKC", text).lower()
    return re.findall(r"[a-z]{%d,}" % n, s)


def lp_words(line, n):
    t = re.sub(r"\{\{DIAGRAM:[^}]+\}\}|\[\[\w+:[^\]]+\]\]", " ", line)
    t = re.sub(r"\\text\{\s*(?:st|nd|rd|th)\s*\}", " ", t)
    t = re.sub(r"\\(?:text|textbf|textit|mathrm)\{([^{}]*)\}", r" \1 ", t)
    t = re.sub(r"\\[a-zA-Z]+", " ", t)
    return book_words(t, n)


def pages_of(key):
    with io.open(os.path.join(shm(key), "book.txt"), encoding="utf-8") as handle:
        parts = re.split(r"=====PAGE (\d+)=====\n", handle.read())[1:]
    return {int(parts[i]): parts[i + 1] for i in range(0, len(parts), 2)}


def verbatim_report(key, spec):
    if not os.path.exists(os.path.join(shm(key), "book.txt")):
        render_book(key)
    pages = pages_of(key)
    joined = " " + " ".join(book_words("\n".join(pages.values()), 2)) + " "
    total = hit = 0
    weak = []
    for tref, entries in spec["CONTENT"].items():
        for e in entries:
            if e["kind"] == "lesson":
                rows = [(e["old"] or e["name"], line) for line in e["lines"]]
            else:
                who = "+".join(e["old"]) or e["label"] or "new question"
                rows = [(who + " Q", line) for line in e["q"]]
                if not e["written"]:
                    rows += [(who + " A", line) for line in e["a"]]
            for who, line in rows:
                w = lp_words(line, 2)
                if len(w) < 4:
                    continue
                grams = [" " + " ".join(w[i:i + 4]) + " " for i in range(len(w) - 3)]
                found = sum(g in joined for g in grams)
                total += len(grams)
                hit += found
                if found / len(grams) < 0.6 and len(w) >= 7:
                    weak.append((found / len(grams), tref, who, line))
    lp = " "
    for entries in spec["CONTENT"].values():
        for e in entries:
            lines = e["lines"] if e["kind"] == "lesson" else e["q"] + e["a"] + e["steps"] + [e["answer"]]
            lp += " ".join(lp_words("\n".join(lines), 3)) + " | "
    for f in spec["FIGURES"].values():
        lp += " ".join(book_words(" ".join(f.get("text") or []), 3)) + " | "
    lo, hi = spec["BOOK_PAGES"]
    words = []
    for p in range(lo, hi + 1):
        text = re.sub(r"Reprint \d{4}-\d{2}|Ganita Prakash\s*\|?\s*Grade \d|\S+\.indd.*|Math\s+Talk|Try\s+This", " ", pages.get(p, ""))
        words += [(w, p) for w in book_words(text, 3)]
    covered = [False] * len(words)
    for i in range(len(words) - 2):
        if " " + " ".join(w for w, _ in words[i:i + 3]) + " " in lp:
            covered[i] = covered[i + 1] = covered[i + 2] = True
    runs, run = [], []
    for (w, p), c in zip(words + [("", 0)], covered + [True]):
        if not c:
            run.append((w, p))
        elif run:
            if len(run) >= 5:
                runs.append((len(run), run[0][1], " ".join(x for x, _ in run)))
            run = []
    return (hit / total if total else 0.0), sorted(weak), (sum(covered) / len(words) if words else 0.0), sorted(runs, reverse=True)


def katex_errors(formulas):
    js = ("const k=require(%s);const f=JSON.parse(require('fs').readFileSync(0,'utf8'));const e=[];"
          "for(const x of f){try{k.renderToString(x,{throwOnError:true,strict:'ignore'})}catch(err){e.push([x,err.message])}}"
          "console.log(JSON.stringify(e))") % json.dumps(os.path.join(ROOT, "Image-Pipeline-Maths", "node_modules", "katex"))
    r = subprocess.run(["node", "-e", js], input=json.dumps(sorted(formulas)), capture_output=True, text=True)
    if r.returncode:
        raise SystemExit("KaTeX did not run: " + r.stderr[:300])
    return json.loads(r.stdout)


def preflight_kind(problem):
    return re.sub(r"M\d+\.S\d+\.T\d+(\.C\d+)?(\.\w+)?|\d+", "#", problem)[:70]


def carry_problems(live, plan, info):
    """Every video, picture and tool of the live plan, found again in the new one."""
    errors = []
    new_nodes = {n["id"]: n for n in media_of(plan)}
    new_concepts = {c["concept_id"]: c for t in topics_of(plan) for c in t["concepts"]}
    done = collections.Counter()
    for old in media_of(live):
        nid = info["media"][old["id"]]
        node = new_nodes.get(nid)
        if node is None:
            errors.append("%s %s of the live plan is missing" % (old["type"], old["id"]))
            continue
        if node["type"] != old["type"]:
            errors.append("%s changed type" % old["id"])
        copied = {c["new"] for c in info["tool_copies"]}
        for f in URL_FIELDS:
            if old.get(f) and node.get(f) != old.get(f) and not (old["type"] == "2d_tool" and nid in copied):
                errors.append("%s: %s changed" % (old["id"], f))
        home = info["target"][old["id"]]
        if node["concept_id"] != home or home not in new_concepts or nid not in new_concepts[home]["media_ids"]:
            errors.append("%s is not attached to its concept (%s)" % (old["id"], home))
        done[old["type"]] += 1
    total = collections.Counter(n["type"] for n in media_of(live))
    return errors, done, total


def run_check(key, quiet=False):
    spec = load_spec(key)
    d = chdir(key)
    live = load_json(os.path.join(d, "source.json"))
    info = load_json(os.path.join(d, "build_info.json"))
    plan = load_json(os.path.join(d, live["chapter_id"] + ".json"))
    errors, done, total = carry_problems(live, plan, info)
    warnings = []

    for t in topics_of(plan):
        by_id = {n["id"]: n for n in t["media"]}
        cids = {c["concept_id"] for c in t["concepts"]}
        per = collections.defaultdict(list)
        for n in t["media"]:
            if n["concept_id"] not in cids or not n["id"].startswith(n["concept_id"] + "."):
                errors.append("%s sits in the wrong place" % n["id"])
            per[(n["concept_id"], re.sub(r"\d+$", "", n["id"].rsplit(".", 1)[1]) if n["type"] != "2d_tool" else "2D")].append(n["id"])
        for (cid, kind), lst in per.items():
            want = ["%s.%s%d" % (cid, kind, i) for i in range(1, len(lst) + 1)]
            if kind == "IMG" and lst != want:
                errors.append("image numbering %s: %s" % (cid, lst))
        for c in t["concepts"]:
            for x in c.get("media_ids") or []:
                if x not in by_id:
                    errors.append("%s lists missing media %s" % (c["concept_id"], x))
            if not c.get("content") or not str(c["content"][0].get("text", "")).strip():
                errors.append("empty concept " + c["concept_id"])
            for b in c.get("content") or []:
                for f in ("image_media_id", "solution_image_media_id", "video_media_id"):
                    if b.get(f) and b[f] not in by_id:
                        errors.append("%s.%s -> missing %s" % (c["concept_id"], f, b[f]))
        parts = [c.get("qt_part") for c in t["concepts"]]
        if is_question_topic(t):
            if parts != ["question", "answer"] * (len(parts) // 2):
                errors.append("not question/answer pairs: %s %s" % (t["topic_id"], t["topic_name"]))
        elif any(parts):
            errors.append("a question concept inside lesson topic " + t["topic_name"])

    topic_ids = {t["topic_id"] for t in topics_of(plan)}
    concept_ids = {c["concept_id"] for t in topics_of(plan) for c in t["concepts"]}
    for o in plan.get("objectives") or []:
        if o.get("home_topic_id") and o["home_topic_id"] not in topic_ids:
            errors.append("objective %s: its home topic %s is not in the plan" % (o.get("objective_id"), o["home_topic_id"]))
        errors += ["objective %s is anchored on a missing concept %s" % (o.get("objective_id"), a)
                   for a in o.get("anchor") or [] if a not in concept_ids]

    body = json.dumps(plan["modules"], ensure_ascii=False)
    tokens = set(re.findall(r"\{\{DIAGRAM:([^}<>]+)\}\}", body))
    diagrams = {n["id"] for n in media_of(plan) if str(n.get("title", "")).startswith(DIAGRAM)}
    errors += ["picture token with no picture: " + x for x in sorted(tokens - diagrams)]
    errors += ["diagram with no token in the text: " + x for x in sorted(diagrams - tokens)]

    formulas = {}
    for t in topics_of(plan):
        for c in t["concepts"]:
            name = "%s %s" % (c["concept_id"].rsplit(".", 1)[1], c["concept_name"])
            for b in c.get("content") or []:
                fields = [b.get(k) for k in ("text", "question_tex", "answer_tex")] + (b.get("steps_tex") or [])
                for s in fields:
                    if not s:
                        continue
                    if "\u2014" in s or "\u2013" in s:
                        errors.append("long dash in " + name)
                    s = re.sub(r"\{\{DIAGRAM:[^}]+\}\}", " ", s)
                    parts = re.split(r"(?<!\\)\$", s)
                    if len(parts) % 2 == 0:
                        errors.append("unbalanced $ in %s: %s" % (name, s[:90]))
                        continue
                    for f in parts[1::2]:
                        formulas.setdefault(f, name)
                    outside = " ".join(parts[0::2])
                    outside = re.sub(r"(?m)^\s*(Answer:)?\s*\(?\d{1,2}[.)]\s", " ", outside)
                    outside = re.sub(r"(?m)^\s*\d{1,2}\.\d{1,2}\s+(?=[A-Z])", " ", outside)
                    outside = re.sub(r"\b(Fig\.|Figure|Table|Section|Chapter)\s*\d+(\.\d+)*", " ", outside)
                    m = re.search(r"[0-9×÷²³√∛=+<>^\\]", outside)
                    if m:
                        errors.append("maths outside LaTeX in %s: ...%s..." % (name, outside[max(0, m.start() - 35):m.start() + 25].replace("\n", " ")))
    for f, msg in katex_errors(formulas):
        errors.append("LaTeX does not render in %s: %s (%s)" % (formulas.get(f), f, msg[:80]))

    before = collections.Counter(preflight_kind(p) for p in preflight(live))
    for p in preflight(plan):
        if preflight_kind(p) not in before:
            errors.append("platform preflight: " + p[:220])
    for n in media_of(plan):
        if is_new_figure(n):
            if re.search(r"\b(NCERT|textbook|book page|Ganita Prakash)\b", n.get("generation_prompt", ""), re.I):
                errors.append("figure instructions must not mention the book: " + n["title"])

    verbatim, weak, coverage, runs = verbatim_report(key, spec)
    if verbatim < 0.90:
        errors.append("only %.1f%% of the NCERT-sourced wording is found in the textbook (need 90%%)" % (100 * verbatim))
    if coverage < 0.85:
        errors.append("only %.1f%% of the textbook chapter's words are in the plan (need 85%%)" % (100 * coverage))

    report = {"errors": errors, "verbatim": round(verbatim, 4), "coverage": round(coverage, 4),
              "carried": dict(done), "live_media": dict(total),
              "weak_lines": [{"found": round(s, 2), "topic": t, "concept": w, "line": ln} for s, t, w, ln in weak[:60]],
              "missing_from_plan": [{"words": n, "page": p, "text": x} for n, p, x in runs[:60]]}
    save_json(os.path.join(d, "check_report.json"), report)
    if not quiet:
        for kind, label in (("video", "videos"), ("image", "pictures"), ("2d_tool", "tools")):
            print("%-9s carried over %d of %d" % (label, done[kind], total[kind]))
        print("wording found in the textbook: %.1f%%     textbook words present in the plan: %.1f%%" % (100 * verbatim, 100 * coverage))
        if weak:
            print("\nLINES NOT FOUND IN THE BOOK (read the page and fix, unless it is only a PDF extraction effect):")
            for s, t, w, ln in weak[:25]:
                print("  %3d%%  %s %s | %s" % (100 * s, t, w, ln[:150]))
        if runs:
            print("\nBOOK TEXT NOT IN THE PLAN (page: words) - add it unless it is a page header, figure label or credit:")
            for n, p, x in runs[:25]:
                print("  p%-3d %s" % (p, x[:200]))
        print("\nERRORS: %d" % len(errors))
        for e in errors[:50]:
            print("  -", e)
    return report


def cmd_check(key):
    return 1 if run_check(key)["errors"] else 0


# ============================================================================================ ship
def set_status(key, **fields):
    path = os.path.join(HERE, "STATUS.json")
    with open(path + ".lock", "w") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        data = load_json(path) if os.path.exists(path) else {}
        data.setdefault(key, {}).update(fields)
        save_json(path, data)


def upload_tools(key, info):
    for t in info["tool_copies"]:
        local = os.path.join(chdir(key), "Tools", t["new"])
        folder = os.path.dirname(t["url"].split("/learning_plan_assets/", 1)[1])
        files = []
        for ext in ("json", "tsx"):
            data = open(os.path.join(local, "%s.%s" % (t["new"], ext)), "rb").read()
            files.append(("files", "%s.%s" % (t["new"], ext), upload_tool.TYPES["." + ext], data))
        url_dir = t["url"].rsplit("/", 1)[0]
        same = all(http_bytes("%s/%s?cb=%d" % (url_dir.replace(LB, GCS), f[1], time.time())) == f[3] for f in files)
        if same:
            continue
        ctype, body = upload_tool.multipart([("folder_name", folder), ("bucket_name", upload_tool.BUCKET)], files)
        for attempt in range(4):
            try:
                req = urllib.request.Request(BASE + "/agentapi/api/topics/upload", data=body, headers={"Content-Type": ctype})
                with urllib.request.urlopen(req, timeout=240) as r:
                    reply = json.loads(r.read().decode("utf-8", "replace"))
                if reply.get("success"):
                    break
            except Exception as err:
                reply = str(err)
            time.sleep(10)
        for f in files:
            got = http_bytes("%s/%s?cb=%d" % (url_dir.replace(LB, GCS), f[1], time.time()))
            if got != f[3]:
                raise SystemExit("tool file %s did not arrive intact: %s" % (f[1], str(reply)[:200]))
    return len(info["tool_copies"])


def cmd_reship(key):
    """A corrected version over our own upload. Only when live is still exactly what we uploaded."""
    d = chdir(key)
    live = load_json(os.path.join(d, "source.json"))
    active, newest = live_versions(key)
    if live_plan(key, active) != load_json(os.path.join(d, live["chapter_id"] + ".json")):
        print("live v%d is not what we uploaded (someone changed it since): not touching" % active)
        return 1
    meta = load_json(os.path.join(d, "meta.json"))
    meta["newest_version"] = newest
    save_json(os.path.join(d, "meta.json"), meta)
    return cmd_ship(key, again=True)


def cmd_ship(key, again=False):
    d = chdir(key)
    meta = load_json(os.path.join(d, "meta.json"))
    active, newest = live_versions(key)
    current = live_plan(key, active)
    if not again and (current.get("source_metadata") or {}).get("ncert_verbatim"):
        print("live v%d is already the NCERT version; use reship for a correction" % active)
        return 1
    if not again and (current != load_json(os.path.join(d, "source.json")) or newest != meta["newest_version"]):
        print("live moved since the chapter was prepared (now v%d, newest v%d): rebuilding on it" % (active, newest))
        save_json(os.path.join(d, "source.json"), current)
        meta.update(live_version=active, newest_version=newest)
        save_json(os.path.join(d, "meta.json"), meta)
        import shutil
        shutil.rmtree(os.path.join(d, "tools_orig"), ignore_errors=True)
    shutil_dir = os.path.join(d, "Tools")
    if os.path.isdir(shutil_dir):
        import shutil
        shutil.rmtree(shutil_dir)
    cmd_build(key)
    report = run_check(key, quiet=True)
    if report["errors"]:
        set_status(key, state="check failed", errors=report["errors"][:10])
        print("NOT UPLOADED, checks fail:")
        for e in report["errors"][:20]:
            print("  -", e)
        return 1
    live = load_json(os.path.join(d, "source.json"))
    plan_path = os.path.join(d, live["chapter_id"] + ".json")
    plan = load_json(plan_path)
    info = load_json(os.path.join(d, "build_info.json"))
    set_status(key, state="uploading")
    n_tools = upload_tools(key, info)
    print("tool copies on the server: %d" % n_tools)
    # the local stamp check is skipped with the user's OK (11 Dec 2026): the live plans fail it already
    status, text, _ = upload_lp.post(BASE + upload_lp.PATH + "?activate=true", plan_path,
                                     {"chapter_master_id": str(plan["chapter_master_id"]), "phase": str(plan["phase"])}, 600)
    try:
        answer = json.loads(text)
    except ValueError:
        answer = {"raw": text[:300]}
    if status >= 400 or not answer.get("success") or answer.get("validation_errors") or answer.get("action") == "validated_only":
        errs = answer.get("validation_errors") or [answer.get("detail") or answer.get("message") or answer.get("raw")]
        set_status(key, state="server refused", errors=[str(e) for e in errs[:10]])
        print("SERVER REFUSED (http %s):" % status)
        for e in errs[:15]:
            print("  -", e)
        return 1
    version = plan["version"]
    back = live_plan(key, version)
    active_now, _ = live_versions(key)
    identical = back == plan
    old_same = live_plan(key, info["live_version"]) == live
    errors, done, total = carry_problems(live, back, info)
    placeholders = {n["id"] for n in media_of(back) if str(n.get("context", "")).endswith("not generated yet.")
                    and str(n.get("title", "")).startswith(DIAGRAM)}
    new_urls = [n[f] for n in media_of(back) if n["id"] not in placeholders for f in URL_FIELDS if n.get(f)]
    old_urls = [n[f] for n in media_of(live) for f in URL_FIELDS if n.get(f)]
    was = http_status(old_urls)
    now = http_status(new_urls)
    broken_before = {u for u, s in was.items() if s != "200"}
    newly_broken = [u for u, s in now.items() if s != "200" and u not in broken_before]
    ok = identical and old_same and active_now == version and not errors and not newly_broken
    set_status(key, state="uploaded" if ok else "uploaded - VERIFY FAILED", version=version, from_version=info["live_version"],
               carried=dict(done), pairs=sum(c.get("qt_part") == "question" for t in topics_of(back) for c in t["concepts"]),
               written=len(info["written_answers"]), new_figures=info["new_figures"], tool_copies=n_tools,
               verbatim=report["verbatim"], coverage=report["coverage"], broken_before=len(broken_before),
               errors=(errors + newly_broken)[:10])
    write_report(key, report, info, live, back)
    print("uploaded %s v%d (was v%d): identical=%s previous unchanged=%s active=%s" % (key, version, info["live_version"], identical, old_same, active_now == version))
    for kind, label in (("video", "videos"), ("image", "pictures"), ("2d_tool", "tools")):
        print("  %-9s carried over %d of %d" % (label, done[kind], total[kind]))
    print("  media files that load: %d of %d (already broken in the old live plan: %d, newly broken: %d)" %
          (sum(s == "200" for s in now.values()), len(now), len(broken_before), len(newly_broken)))
    return 0 if ok else 1


def write_report(key, report, info, live, plan):
    c, n = parse_key(key)
    count = lambda p, kind: sum(x["type"] == kind for x in media_of(p))
    pairs = lambda p: sum(x.get("qt_part") == "question" for t in topics_of(p) for x in t["concepts"])
    concepts = lambda p: sum(len(t["concepts"]) for t in topics_of(p))
    lines = ["# Class %d Chapter %d, %s: NCERT word-for-word version (v%d)" % (c, n, plan.get("chapter_name"), plan["version"]), "",
             "Built from live v%d, uploaded to staging and active. v%d is archived, unchanged." % (info["live_version"], info["live_version"]), "",
             "| | v%d | v%d |" % (info["live_version"], plan["version"]), "|---|---|---|",
             "| Concepts | %d | %d |" % (concepts(live), concepts(plan)),
             "| Question and answer pairs | %d | %d |" % (pairs(live), pairs(plan)),
             "| Videos | %d | %d |" % (count(live, "video"), count(plan, "video")),
             "| Pictures | %d | %d |" % (count(live, "image"), count(plan, "image")),
             "| Tools | %d | %d |" % (count(live, "2d_tool"), count(plan, "2d_tool")), "",
             "Every video, picture and tool of v%d is carried over. IDs are renumbered (old to new in the plan under "
             "`source_metadata.ncert_verbatim.renumbered_from`, new id first); %d tools were copied under their new ids." %
             (info["live_version"], len(info["tool_copies"])), "",
             "Checks: %.1f%% of the NCERT-sourced wording is found in the textbook's text, and %.1f%% of the chapter's words "
             "are in the plan (the rest is mostly page headers and labels inside figures)." % (100 * report["verbatim"], 100 * report["coverage"]), "",
             "## New picture slots still to be drawn: %d" % info["new_figures"], "",
             "## Answers written by us (NCERT prints none): %d, please review" % len(info["written_answers"]), ""]
    lines += ["- " + x for x in info["written_answers"]]
    notes = plan["source_metadata"]["ncert_verbatim"].get("book_notes") or []
    if notes:
        lines += ["", "## Notes on the textbook and the lesson", ""] + ["- " + str(x) for x in notes]
    if info["dropped"]:
        lines += ["", "## Concepts removed (they held no media)", ""] + ["- %s: %s" % kv for kv in info["dropped"].items()]
    if info["tool_notes"]:
        lines += ["", "## Tools", ""] + ["- " + x for x in info["tool_notes"]]
    with io.open(os.path.join(chdir(key), "REPORT.md"), "w", encoding="utf-8") as handle:
        handle.write("\n".join(lines) + "\n")


def cmd_status():
    path = os.path.join(HERE, "STATUS.json")
    data = load_json(path) if os.path.exists(path) else {}
    n = collections.Counter()
    for key in CHAPTERS:
        s = data.get(key, {})
        if s:
            state = s.get("state")
        elif os.path.exists(os.path.join(chdir(key), "check_report.json")):
            state = "written"
        elif os.path.exists(os.path.join(chdir(key), "spec.py")):
            state = "writing"
        elif os.path.exists(os.path.join(chdir(key), "source.json")):
            state = "prepared"
        else:
            state = "-"
        n[state] += 1
        print("%-5s %-24s %s" % (key, state, "v%s" % s["version"] if s.get("version") else ""))
    print(dict(n))


if __name__ == "__main__":
    args = sys.argv[1:]
    if args[:1] == ["status"]:
        cmd_status()
        sys.exit(0)
    if len(args) != 2 or args[0] not in ("prepare", "build", "check", "ship", "reship"):
        print(__doc__)
        sys.exit(2)
    if args[1] == "8_1":
        sys.exit("8_1 is already done (chapters/maths8_ch1/ncert_verbatim); this engine must not touch it")
    sys.exit({"prepare": cmd_prepare, "build": cmd_build, "check": cmd_check, "ship": cmd_ship, "reship": cmd_reship}[args[0]](args[1]) or 0)
