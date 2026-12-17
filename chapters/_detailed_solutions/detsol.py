# -*- coding: utf-8 -*-
"""Detailed step-by-step solutions for the one-line answers of Class 6-8 (Excel list). Rules: AGENT_BRIEF.md

    python3 -B detsol.py match            Excel rows -> live question/answer concepts (rows.json)   (once)
    python3 -B detsol.py prepare 6_1      fetch the LIVE plan, back it up, render the book, dump the questions
    python3 -B detsol.py check   6_1      solutions/6_1.py -> the new plan + every check; exit 0 = may upload
    python3 -B detsol.py show    6_1      the new solutions as stored, for reading
    python3 -B detsol.py ship    6_1      re-read live, upload, read back, report        (the lead only)
    python3 -B detsol.py status

Only the content block of a listed ANSWER concept changes (text, publication_text, steps, steps_tex, answer,
answer_tex). Media, ids, questions and everything else are the live plan's, untouched.
"""
from __future__ import annotations

import ast
import collections
import copy
import fcntl
import gzip
import io
import json
import operator
import os
import re
import runpy
import subprocess
import sys
import time
import unicodedata
from fractions import Fraction

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, "..", ".."))
ROOT = os.path.dirname(REPO)
sys.path.insert(0, os.path.join(REPO, "chapters", "_ncert_rollout"))
import engine as nv                                          # noqa: E402  (live reads, plain(), upload_lp, KaTeX)

XLSX = os.path.join(ROOT, "maths-focus-topic-map", "maths_questions_grade6-10_1step.xlsx")
SHM = "/dev/shm/detsol"
CHANGED_FIELDS = ("text", "publication_text", "steps", "steps_tex", "answer", "answer_tex")
TOKEN = re.compile(r"\{\{DIAGRAM:[^}]+\}\}")


def shm(key):
    return os.path.join(SHM, key)


def path(*p):
    return os.path.join(HERE, *p)


# ============================================================================================ the Excel
def read_xlsx(file):
    import xml.etree.ElementTree as ET
    import zipfile
    ns = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
    z = zipfile.ZipFile(file)
    shared = []
    for si in ET.fromstring(z.read("xl/sharedStrings.xml")).findall(ns + "si"):
        shared.append("".join(t.text or "" for t in si.iter(ns + "t")))
    rels = {r.get("Id"): r.get("Target") for r in ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))}
    out = {}
    for s in ET.fromstring(z.read("xl/workbook.xml")).find(ns + "sheets"):
        target = rels[s.get("{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id")].lstrip("/")
        target = target if target.startswith("xl/") else "xl/" + target
        rows = []
        for row in ET.fromstring(z.read(target)).iter(ns + "row"):
            vals = {}
            for c in row.findall(ns + "c"):
                n = 0
                for ch in re.match(r"[A-Z]+", c.get("r")).group():
                    n = n * 26 + ord(ch) - 64
                v = c.find(ns + "v")
                if c.get("t") == "s":
                    vals[n - 1] = shared[int(v.text)]
                elif c.get("t") == "inlineStr":
                    vals[n - 1] = "".join(x.text or "" for x in c.iter(ns + "t"))
                else:
                    vals[n - 1] = v.text if v is not None else None
            if vals:
                rows.append([vals.get(i) for i in range(max(vals) + 1)])
        out[s.get("name")] = rows
    return out


def pairs(plan):
    for t in nv.topics_of(plan):
        cs = t["concepts"]
        for i, c in enumerate(cs):
            if c.get("qt_part") == "question":
                assert cs[i + 1].get("qt_part") == "answer"
                yield t, c, cs[i + 1]


def tight(s):
    return re.sub(r"\s+", "", unicodedata.normalize("NFC", str(s or "")))


def loose(s):
    s = unicodedata.normalize("NFKC", str(s or "")).strip()
    s = re.sub(r"^\d{1,2}\.\s+", "", s)
    return re.sub(r"[\s^()]", "", s)


def cmd_match():
    book = read_xlsx(XLSX)
    rows, plans, problems = [], {}, []
    for g in ("6", "7", "8"):
        for i, r in enumerate(book["Grade %s" % g][1:], 2):
            r = (r + [None] * 7)[:7]
            key = "%s_%s" % (g, r[0])
            if key not in plans:
                active, newest = nv.live_versions(key)
                plans[key] = list(pairs(nv.live_plan(key, active)))
            hits, how = [], ""
            for how, same in (("exact", tight), ("loose", loose)):
                hits = [(t, q, a) for t, q, a in plans[key]
                        if same(r[5]) in (same(q["content"][0].get("question")), same(q["content"][0].get("text")))]
                if hits:
                    break
            if len(hits) > 1:
                narrowed = [h for h in hits if h[1]["concept_name"] == r[3]]
                hits = narrowed if len(narrowed) == 1 else hits
            if len(hits) != 1:
                problems.append((key, i, r[3], len(hits)))
                continue
            t, q, a = hits[0]
            rows.append({"key": key, "row": i, "label": r[3], "book": r[2], "question": r[5], "excel_answer": r[6],
                         "qid": q["concept_id"], "aid": a["concept_id"], "name": q["concept_name"], "how": how})
    twice = [k for k, v in collections.Counter((x["key"], x["aid"]) for x in rows).items() if v > 1]
    nv.save_json(path("rows.json"), rows)
    print("rows matched: %d   not matched: %s   two rows on one answer: %s" % (len(rows), problems, twice))
    print("label differs from concept name:", [(x["key"], x["row"]) for x in rows if x["label"] != x["name"]])


def rows_of(key):
    return [r for r in nv.load_json(path("rows.json")) if r["key"] == key]


# ============================================================================================ prepare
def fetch_live(key):
    active, newest = nv.live_versions(key)
    return nv.live_plan(key, active), active, newest


def backup(plan, version):
    name = path("backup", "%s_v%d.json.gz" % (plan["chapter_id"], version))
    if not os.path.exists(name):
        os.makedirs(os.path.dirname(name), exist_ok=True)
        with gzip.open(name, "wt", encoding="utf-8") as handle:
            json.dump(plan, handle, ensure_ascii=False)


def cmd_prepare(key):
    plan, active, newest = fetch_live(key)
    backup(plan, active)
    os.makedirs(os.path.join(shm(key), "img"), exist_ok=True)
    nv.save_json(os.path.join(shm(key), "source.json"), plan)
    nv.save_json(os.path.join(shm(key), "meta.json"), {"live_version": active, "newest_version": newest})
    nv.shm = shm                                             # render the textbook into our own folder
    pages = nv.render_book(key)
    index = {a["concept_id"]: (t, q, a) for t, q, a in pairs(plan)}
    rows = rows_of(key)
    out = ["CHAPTER %s  %s  \"%s\"  live v%d   %d questions to solve" %
           (key, plan["chapter_id"], plan.get("chapter_name"), active, len(rows)),
           "Textbook pages: %s/p01.png .. p%02d.png   text layer: %s/book.txt" % (shm(key), pages, shm(key)), ""]
    pictures = videos = 0
    for n, row in enumerate(rows, 1):
        t, q, a = index[row["aid"]]
        qb, ab = q["content"][0], a["content"][0]
        out += ["", "=" * 100,
                "[%d/%d]  ANSWER CONCEPT %s    (%s)" % (n, len(rows), a["concept_id"], q["concept_name"]),
                "TOPIC: %s" % t["topic_name"], "BOOK NUMBER: %s" % qb.get("book_number"),
                "QUESTION:", "  " + TOKEN.sub("[picture]", qb.get("text", "")).replace("\n", "\n  "),
                "CURRENT ANSWER IN THE PLAN:", "  " + TOKEN.sub("[picture]", ab.get("text", "")).replace("\n", "\n  "),
                "EXCEL ANSWER (only a reference, can be wrong):", "  " + str(row["excel_answer"]).replace("\n", "\n  ")]
        for label, c in (("QUESTION", q), ("ANSWER", a)):
            for node in t.get("media") or []:
                if node.get("concept_id") != c["concept_id"]:
                    continue
                if node["type"] == "image" and node.get("image_url"):
                    file = os.path.join(shm(key), "img", node["id"] + ".png")
                    if not os.path.exists(file):
                        data = nv.http_bytes(node["image_url"])
                        if data:
                            open(file, "wb").write(data)
                    pictures += os.path.exists(file)
                    out += ["%s PICTURE: %s" % (label, file if os.path.exists(file) else "(file does not load)"),
                            "  title: %s" % node.get("title"), "  description: %s" % node.get("description")]
                elif node["type"] == "video":
                    videos += 1
                    beats = (node.get("video_script") or {}).get("beats") or []
                    said = " ".join(" ".join(b.get("narration") or []) for b in beats)
                    said = re.sub(r"<[^>]+>", "", said) or str(node.get("description"))
                    out += ["%s VIDEO narration (stays as it is): %s" % (label, said)]
    with io.open(os.path.join(shm(key), "questions.txt"), "w", encoding="utf-8") as handle:
        handle.write("\n".join(out) + "\n")
    print("%s ready: live v%d (newest v%d), %d questions, %d pictures, %d videos, %d book pages -> %s/questions.txt" %
          (key, active, newest, len(rows), pictures, videos, pages, shm(key)))


# ============================================================================================ solutions -> plan
def load_solutions(key):
    file = path("solutions", "%s.py" % key)
    if not os.path.exists(file):
        raise SystemExit("no solutions file %s" % file)
    return runpy.run_path(file)["S"]


def plain(t):
    return re.sub(r"([∠△]) +", r"\1", nv.plain(t))


def new_block(old, sol):
    tokens = TOKEN.findall(old.get("text", ""))
    head = "".join(x + "\n" for x in tokens)
    if tokens and not old["text"].startswith(head):
        raise SystemExit("picture token is not at the head of: %r" % old["text"][:80])
    steps, answer = sol["steps"], sol["answer"]
    body = head + "\n".join("$%d$. %s" % (k, s) for k, s in enumerate(steps, 1)) + "\nAnswer: " + answer
    block = copy.deepcopy(old)
    block.update({"text": body, "publication_text": body, "steps": [plain(s) for s in steps],
                  "steps_tex": [head + steps[0]] + list(steps[1:]), "answer": plain(answer), "answer_tex": answer})
    return block


def apply(plan, key, meta, sols):
    new = copy.deepcopy(plan)
    concepts = {c["concept_id"]: c for t in nv.topics_of(new) for c in t["concepts"]}
    done = 0
    for row in rows_of(key):
        sol = sols.get(row["aid"])
        if not sol or sol.get("status") == "figure_needed":
            continue
        c = concepts[row["aid"]]
        c["content"][0] = new_block(c["content"][0], sol)
        done += 1
    version = meta["newest_version"] + 1
    new["version"] = version
    new["plan_id"] = "%s_v%d" % (new["chapter_id"], version)
    new["_activate"] = True
    new.setdefault("source_metadata", {})["detailed_solutions"] = {
        "from": "%s_v%d" % (new["chapter_id"], meta["live_version"]), "questions": done,
        "note": "Step-by-step solutions for one-line answers. Nothing else changed."}
    return new


def outside_changes(old, new, allowed):
    """Every difference between the two plans that is not an allowed field of a listed answer block."""
    a, b = copy.deepcopy(old), copy.deepcopy(new)
    for p in (a, b):
        for k in ("version", "plan_id", "_activate"):
            p.pop(k, None)
        (p.get("source_metadata") or {}).pop("detailed_solutions", None)
        for t in nv.topics_of(p):
            for c in t["concepts"]:
                if c["concept_id"] in allowed:
                    for f in CHANGED_FIELDS:
                        c["content"][0].pop(f, None)
    if (old.get("source_metadata") is None) != (new.get("source_metadata") is None):
        a.pop("source_metadata", None)
        b.pop("source_metadata", None)
    return [] if a == b else ["something outside the listed answers changed"]


# ============================================================================================ checks
BANNED = [r"\brefer(s|red)?\b", r"see (the )?(text ?book|book|page|table)", r"\bpages?\s*\$?\d", r"try (it )?yourself",
          r"try for (the )?other", r"\bdiscuss", r"teacher[ -]student", r"\bhint\s*:", r"\bclearly\b", r"\bobviously\b",
          r"it can be seen", r"here is one way\s*:\s*$", r"\btext ?book\b", r"\bNCERT\b", r"\bdo it yourself\b",
          r"left (as|for) (an )?(exercise|you)"]
GROUPED = (re.compile(r"\d{1,2}(\{,\}\d{2})*\{,\}\d{3}"), re.compile(r"\d{1,3}(\{,\}\d{3})+"))


def braces(s, i):
    """s[i] == '{' -> (inside, index after the closing brace)"""
    depth = 0
    for j in range(i, len(s)):
        depth += {"{": 1, "}": -1}.get(s[j], 0)
        if depth == 0:
            return s[i + 1:j], j + 1
    raise ValueError("unbalanced")


def defrac(s):
    while True:
        m = re.search(r"(?:(\d+)\s*)?\\[dt]?frac\s*", s)
        if not m:
            return s
        i = m.end()
        parts = []
        for _ in range(2):
            while i < len(s) and s[i] == " ":
                i += 1
            if s[i] == "{":
                inner, i = braces(s, i)
            else:
                inner, i = s[i], i + 1
            parts.append(defrac(inner))
        frac = "((%s)/(%s))" % tuple(parts)
        if m.group(1):
            frac = "(%s+%s)" % (m.group(1), frac)
        s = s[:m.start()] + frac + s[i:]


OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv}


def value(expr):
    def walk(n):
        if isinstance(n, ast.Constant):
            return Fraction(str(n.value))
        if isinstance(n, ast.UnaryOp) and isinstance(n.op, (ast.USub, ast.UAdd)):
            return -walk(n.operand) if isinstance(n.op, ast.USub) else walk(n.operand)
        if isinstance(n, ast.BinOp) and type(n.op) in OPS:
            return OPS[type(n.op)](walk(n.left), walk(n.right))
        if isinstance(n, ast.BinOp) and isinstance(n.op, ast.Pow):
            base, power = walk(n.left), walk(n.right)
            if power.denominator != 1 or abs(power) > 400:
                raise ValueError("power")
            return base ** int(power)
        raise ValueError("not arithmetic")
    return walk(ast.parse(expr, mode="eval").body)


REL = {"=": operator.eq, "<": operator.lt, ">": operator.gt, "<=": operator.le, ">=": operator.ge, "!=": operator.ne}


def false_relations(formula):
    """The relations of one $...$ that are plainly wrong arithmetic. Anything with letters is skipped."""
    s = formula.replace("{,}", "").replace("\\left", "").replace("\\right", "")
    if "\\%" in s or ":" in s or "\\pm" in s:
        return []
    s = re.sub(r"\^\s*\{\s*\\circ\s*\}|\^\s*\\circ|\\degree", "", s)
    for a, b in (("\\leq", " <= "), ("\\geq", " >= "), ("\\neq", " != "), ("\\le ", " <= "), ("\\ge ", " >= "),
                 ("\\lt", " < "), ("\\gt", " > ")):
        s = s.replace(a, b)
    bad = []
    for chain in re.split(r"\\Rightarrow|\\implies|\\quad|\\qquad|\\to\b|\\approx|\\sim|\\text\{\s*(?:or|and|so)\s*\}|(?<!\\);|,(?=\s)", s):
        parts = re.split(r"(<=|>=|!=|=|<|>)", chain)
        sides, units = parts[0::2], []
        values = []
        for side in sides:
            units.append(tuple(re.findall(r"\\text\{([^{}]*)\}", side)))
            x = re.sub(r"\\(?:text|mathrm)\{[^{}]*\}(\s*\^\s*\{?\d\}?)?|₹|\\ |\\,|\\;|\\!", " ", side)
            try:
                x = defrac(x)
                x = x.replace("\\times", "*").replace("\\cdot", "*").replace("\\div", "/")
                x = re.sub(r"\\sqrt\s*\{", "SQRT{", x)
                if "SQRT" in x or "\\" in x or "|" in x:
                    raise ValueError("cannot read")
                x = re.sub(r"\^\s*\{", "**{", x).replace("^", "**").replace("{", "(").replace("}", ")")
                x = x.replace("[", "(").replace("]", ")")
                x = re.sub(r"(\d|\))\s*\(", r"\1*(", x).strip()
                values.append(value(x))
            except Exception:
                values.append(None)
        for i, rel in enumerate(parts[1::2]):
            left, right = values[i], values[i + 1]
            if left is None or right is None:
                continue
            if units[i] and units[i + 1] and units[i] != units[i + 1]:
                continue
            if not REL[rel](left, right):
                bad.append("%s %s %s" % (sides[i].strip(), rel, sides[i + 1].strip()))
    return bad


def check_solution(sol, aid):
    errors, warnings, formulas = [], [], []
    status = sol.get("status")
    if status not in ("updated", "corrected", "figure_needed"):
        return ["%s: status must be updated, corrected or figure_needed" % aid], [], []
    if status != "updated" and not str(sol.get("note", "")).strip():
        errors.append("%s: status %s needs a note" % (aid, status))
    if status == "figure_needed":
        return errors, warnings, formulas
    steps, answer = sol.get("steps") or [], str(sol.get("answer") or "")
    if len(steps) < 3:
        errors.append("%s: only %d steps (at least 3)" % (aid, len(steps)))
    if len(answer.split()) < 4 or not re.search(r"[.!?]\s*$", answer):
        errors.append("%s: the answer must be a full sentence ending with a full stop: %r" % (aid, answer[:80]))
    meant_wrong = set(sol.get("wrong") or [])
    for where, line in [("step %d" % i, s) for i, s in enumerate(steps, 1)] + [("answer", answer)]:
        tag = "%s %s" % (aid, where)
        if not line.strip() or "\n" in line:
            errors.append("%s: empty, or holds a line break" % tag)
        for rx in BANNED:
            m = re.search(rx, line, re.I)
            if m:
                errors.append("%s: banned phrase %r" % (tag, m.group(0)))
        if "\u2014" in line or "\u2013" in line:
            errors.append("%s: long dash (use a plain hyphen)" % tag)
        if TOKEN.search(line):
            errors.append("%s: do not write picture tokens, the engine keeps them" % tag)
        if "$$" in line:
            errors.append("%s: use single $ only" % tag)
        parts = re.split(r"(?<!\\)\$", line)
        if len(parts) % 2 == 0:
            errors.append("%s: unbalanced $" % tag)
            continue
        outside = " ".join(parts[0::2])
        outside = re.sub(r"\b(Fig\.|Figure|Table|Section|Chapter)\s*\d+(\.\d+)*", " ", outside)
        m = re.search(r"[0-9×÷²³√∛=+<>^\\∠△°∥⊥½¼¾]", outside)
        if m:
            errors.append("%s: maths outside LaTeX near ...%s..." % (tag, outside[max(0, m.start() - 30):m.start() + 20]))
        if re.search(r"[×÷²³√∠△°∥⊥½¼¾₹]", " ".join(parts[1::2])):
            errors.append("%s: unicode maths sign or ₹ inside $...$ (use LaTeX commands, ₹ outside)" % tag)
        for f in parts[1::2]:
            formulas.append((f, tag))
            if f not in meant_wrong:
                errors += ["%s: WRONG ARITHMETIC: %s   (in $%s$)" % (tag, b, f) for b in false_relations(f)]
            for number in re.findall(r"\d+(?:\{,\}\d+)+", f):
                if not any(g.fullmatch(number) for g in GROUPED):
                    errors.append("%s: commas are misplaced in %s" % (tag, number))
            if re.search(r"(?<![\d.])\d{5,}", f):
                warnings.append("%s: long number without {,} grouping in $%s$" % (tag, f))
        try:
            if "\\" in plain(line):
                errors.append("%s: the plain-text copy keeps a LaTeX command: %s" % (tag, plain(line)[:80]))
        except Exception as err:
            errors.append("%s: cannot make the plain-text copy (%s)" % (tag, err))
    return errors, warnings, formulas


def preflight_new(old, new):
    before = collections.Counter(nv.preflight_kind(p) for p in nv.preflight(old))
    return ["platform preflight: " + p[:200] for p in nv.preflight(new) if nv.preflight_kind(p) not in before]


def run_check(key, quiet=False):
    plan = nv.load_json(os.path.join(shm(key), "source.json"))
    meta = nv.load_json(os.path.join(shm(key), "meta.json"))
    rows, sols = rows_of(key), load_solutions(key)
    errors, warnings, formulas = [], [], {}
    wanted = [r["aid"] for r in rows]
    errors += ["no solution for %s" % a for a in wanted if a not in sols]
    errors += ["solution for a concept that is not on the list: %s" % a for a in sols if a not in wanted]
    for aid in wanted:
        if aid in sols:
            e, w, f = check_solution(sols[aid], aid)
            errors += e
            warnings += w
            for formula, tag in f:
                formulas.setdefault(formula, tag)
    for f, msg in nv.katex_errors(formulas):
        errors.append("%s: LaTeX does not render: %s (%s)" % (formulas.get(f), f, msg[:80]))
    new = None
    if not errors:
        new = apply(plan, key, meta, sols)
        allowed = {a for a in wanted if sols[a]["status"] != "figure_needed"}
        errors += outside_changes(plan, new, allowed)
        errors += preflight_new(plan, new)
        nv.save_json(os.path.join(shm(key), plan["chapter_id"] + ".json"), new)
    if not quiet:
        for e in errors[:60]:
            print("  -", e)
        for w in warnings[:10]:
            print("  warning:", w)
        counts = collections.Counter(s.get("status") for s in sols.values())
        print("%s: %d questions listed, %s, ERRORS: %d" % (key, len(rows), dict(counts), len(errors)))
    return errors, new


def cmd_show(key):
    errors, new = run_check(key, quiet=True)
    if errors:
        return run_check(key)
    sols = load_solutions(key)
    index = {a["concept_id"]: (q, a) for t, q, a in pairs(new)}
    for r in rows_of(key):
        q, a = index[r["aid"]]
        print("\n=== %s  %s  [%s]" % (r["aid"], q["concept_name"], sols[r["aid"]]["status"]))
        print("Q:", q["content"][0]["text"])
        print(a["content"][0]["text"])
        if sols[r["aid"]].get("note"):
            print("NOTE:", sols[r["aid"]]["note"])


# ============================================================================================ ship
def set_status(key, **fields):
    file = path("STATUS.json")
    with open(file + ".lock", "w") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        data = nv.load_json(file) if os.path.exists(file) else {}
        data.setdefault(key, {}).update(fields)
        nv.save_json(file, data)


def one_line(s):
    return TOKEN.sub("", str(s)).strip().replace("\n", " / ").replace("|", "\\|")


def write_report(key, old, new, info):
    sols = load_solutions(key)
    before = {a["concept_id"]: a["content"][0] for t, q, a in pairs(old)}
    after = {a["concept_id"]: a["content"][0] for t, q, a in pairs(new)}
    names = {"updated": "Updated", "corrected": "Answer corrected", "figure_needed": "FIGURE NEEDED"}
    counts = collections.Counter(sols[r["aid"]]["status"] for r in rows_of(key))
    c, n = nv.parse_key(key)
    out = ["# Class %d Chapter %d, %s: v%d (was v%d)" % (c, n, new.get("chapter_name"), info["version"], info["from"]), "",
           "%d questions in the Excel: %s." % (len(rows_of(key)), ", ".join("%d %s" % (v, names[k]) for k, v in counts.items())), "",
           "| Question | Status | Old answer | New answer | Note |", "|---|---|---|---|---|"]
    for r in rows_of(key):
        sol = sols[r["aid"]]
        old_answer = re.sub(r"^Answer:\s*", "", one_line(before[r["aid"]]["text"]))
        out.append("| %s | %s | %s | %s | %s |" % (r["label"], names[sol["status"]], old_answer,
                   one_line(after[r["aid"]]["answer_tex"]) if sol["status"] != "figure_needed" else "unchanged",
                   one_line(sol.get("note", ""))))
    os.makedirs(path("reports"), exist_ok=True)
    with io.open(path("reports", "%s.md" % key), "w", encoding="utf-8") as handle:
        handle.write("\n".join(out) + "\n")
    return counts


def cmd_ship(key):
    plan = nv.load_json(os.path.join(shm(key), "source.json"))
    meta = nv.load_json(os.path.join(shm(key), "meta.json"))
    current, active, newest = fetch_live(key)
    if (current.get("source_metadata") or {}).get("detailed_solutions"):
        print("%s: live v%d already holds these solutions; not uploading again" % (key, active))
        return 1
    if current != plan or newest != meta["newest_version"]:
        print("%s: live moved since prepare (now v%d, newest v%d): run prepare again and re-check the ids" % (key, active, newest))
        return 1
    errors, new = run_check(key, quiet=True)
    if errors:
        set_status(key, state="check failed", errors=errors[:10])
        print("NOT UPLOADED, checks fail:")
        for e in errors[:20]:
            print("  -", e)
        return 1
    file = os.path.join(shm(key), plan["chapter_id"] + ".json")
    set_status(key, state="uploading")
    # the local stamp check is skipped with the user's OK (17 Dec 2026), as on the earlier uploads
    status, text, _ = nv.upload_lp.post(nv.BASE + nv.upload_lp.PATH + "?activate=true", file,
                                        {"chapter_master_id": str(new["chapter_master_id"]), "phase": str(new["phase"])}, 600)
    try:
        answer = json.loads(text)
    except ValueError:
        answer = {"raw": text[:300]}
    if status >= 400 or not answer.get("success") or answer.get("validation_errors") or answer.get("action") == "validated_only":
        errs = answer.get("validation_errors") or [answer.get("detail") or answer.get("message") or answer.get("raw")]
        set_status(key, state="server refused", errors=[str(e) for e in errs[:10]])
        print("%s SERVER REFUSED (http %s):" % (key, status))
        for e in errs[:15]:
            print("  -", e)
        return 1
    version = new["version"]
    back = nv.live_plan(key, version)
    active_now, _ = nv.live_versions(key)
    identical = back == new
    old_same = nv.live_plan(key, meta["live_version"]) == plan
    media_same = [t.get("media") for t in nv.topics_of(back)] == [t.get("media") for t in nv.topics_of(plan)]
    ok = identical and old_same and media_same and active_now == version
    counts = write_report(key, plan, back, {"version": version, "from": meta["live_version"]})
    set_status(key, state="uploaded" if ok else "uploaded - VERIFY FAILED", version=version,
               from_version=meta["live_version"], counts=dict(counts), media=len(nv.media_of(back)), errors=[])
    print("%s uploaded v%d (was v%d): identical=%s previous unchanged=%s media unchanged=%s (%d) active=%s" %
          (key, version, meta["live_version"], identical, old_same, media_same, len(nv.media_of(back)), active_now == version))
    return 0 if ok else 1


def cmd_status():
    data = nv.load_json(path("STATUS.json")) if os.path.exists(path("STATUS.json")) else {}
    for key in sorted({r["key"] for r in nv.load_json(path("rows.json"))}, key=nv.parse_key):
        s = data.get(key, {})
        have = os.path.exists(path("solutions", "%s.py" % key))
        print("%-5s %3d rows  solutions=%-3s %s %s" % (key, len(rows_of(key)), "yes" if have else "no", s.get("state", ""),
              "v%s" % s["version"] if s.get("version") else ""))


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd in ("match", "status"):
        sys.exit({"match": cmd_match, "status": cmd_status}[cmd]())
    codes = []
    for k in sys.argv[2:]:
        if cmd == "prepare":
            cmd_prepare(k)
        elif cmd == "check":
            codes.append(1 if run_check(k)[0] else 0)
        elif cmd == "show":
            cmd_show(k)
        elif cmd == "ship":
            codes.append(cmd_ship(k))
    sys.exit(max(codes or [0]))
