# -*- coding: utf-8 -*-
"""Build Class 7 Ch 6 'Number Play' v64 from the live v63: animation instructions in the 14 videos of section 8 (spec.py).
STAGING only.

    python3 -I build_v64.py          build, check, write out/cbse_eng_maths7_ch6_v64.json and HANDBACK.md; send nothing
    python3 -I build_v64.py --go     also upload it ACTIVE (as for Class 6 Ch 3, validation stamp skipped), read back, compare
"""
import copy
import importlib.util
import json
import os
import re
import sys
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", "..", ".."))
BASE = "https://staging.singularity-learn.com"
API = BASE + "/agentapi/api/lp2/learning-plans/chapter/"
CID, MASTER, OLD, NEW = "cbse_eng_maths7_ch6", 62, 63, 64
SRC = os.path.join(HERE, "source", "%s_v%d.json" % (CID, OLD))
OUT = os.path.join(HERE, "out", "%s_v%d.json" % (CID, NEW))
WPS = 173 / 60.0
ORDER = ["M1.S2.T2.C2", "M1.S2.T2.C3", "M1.S2.T2.C4", "M1.S4.T4.C9", "M1.S4.T4.C11", "M1.S4.T4.C13", "M1.S4.T4.C15", "M1.S4.T4.C17",
         "M1.S4.T4.C21", "M1.S4.T4.C23", "M1.S4.T4.C25", "M1.S4.T4.C27", "M1.S4.T4.C29", "M5.S26.T26.C126"]
ORDINAL = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth"]
FORBIDDEN = re.compile(r"\b(jump\w*|bounc\w*|spin\w*|wav(e|es|ing)|grow\w*|shrink\w*|fl(y|ies|ying)|hop\w*|looks? right)\b", re.I)

sp = importlib.util.spec_from_file_location("spec", os.path.join(HERE, "spec.py"))
S = importlib.util.module_from_spec(sp)
sp.loader.exec_module(S)


def get(path):
    with urllib.request.urlopen(urllib.request.Request(API + path, headers={"User-Agent": "curl/8"}), timeout=180) as r:
        return json.load(r)["data"]


def plan_of(ver):
    p = get("%s?version=%d" % (CID, ver))["plan"]
    pj = p["planJson"]
    return (json.loads(pj) if isinstance(pj, str) else pj), p


def media_of(plan):
    out = {}
    for m in plan["modules"]:
        for s in m["segments"]:
            for t in s["topics"]:
                for md in t["media"]:
                    assert md["id"] not in out, md["id"]
                    out[md["id"]] = md
    return out


def plain(line):
    return re.sub(r"<bookmark\s+mark=['\"][^'\"]*['\"]\s*/>", "", line).strip()


def names(ks, word="child"):
    ks = [str(k) for k in ks]
    if len(ks) == 1:
        return "%s %s" % (word, ks[0])
    return "%s %s and %s" % ("children" if word == "child" else word + "s", ", ".join(ks[:-1]), ks[-1])


def seq(xs):
    return ", ".join(str(x) for x in xs)


def calls_of(line, ranks):
    return {k: sum(1 for f in line[:i] if ranks[f] > ranks[k]) for i, k in enumerate(line)}


class Stage:
    """Simulates the children of one video so that every sentence is computed, not typed."""

    def __init__(self, vid, v):
        self.vid, self.v = vid, v
        self.ranks = dict(v["ranks"])
        self.line = None
        self.original = None
        self.ladder = []
        self.places = None
        self.shown = False
        self.bubbles = {}
        self.tokens = None
        self.notes = []
        self.slides = 0
        self.slid = []

    def clear(self):
        self.line, self.ladder, self.places, self.bubbles, self.shown = None, [], None, {}, False

    def current(self):
        if self.line is not None:
            return list(self.line)
        return [c for c in (self.places or []) if c]

    def state(self):
        if not self.shown:
            return "no children"
        if self.ladder:
            rest = [c for c in self.original if c not in self.ladder]
            return "height ladder, tallest end first: %s%s" % (seq(self.ladder), "; not yet on it: %s" % seq(rest) if rest else "")
        if self.places is not None and self.line is None:
            return "places 1 to 7: %s (the other children wait at the side)" % seq(c if c else "empty" for c in self.places)
        return "children in line, front to back: %s (height ranks %s)" % (seq(self.line), seq(self.ranks[c] for c in self.line))

    def do(self, act):
        kind = act[0]
        if kind == "show":
            line, ranks = act[1], act[2]
            self.ranks = dict(ranks) if ranks else dict(self.v["ranks"])
            assert len(set(self.ranks[c] for c in line)) == len(line)
            self.line, self.ladder, self.places, self.bubbles, self.shown = list(line), [], None, {}, True
            if self.original is None:
                self.original = list(line)
            return "SHOW ALL: the line of children appears, large, front to back %s, at height ranks %s" % (names(line), seq(self.ranks[c] for c in line))
        if kind == "pause":
            return "PAUSE: \"Stop the video, say your answer\"; the answer comes only after the pause"
        assert self.shown, (self.vid, "move before SHOW ALL", act)
        if kind == "ring":
            ks = act[1]
            assert all(k in self.ranks for k in ks)
            return "RING on %s%s" % (names(ks), " in turn" if len(ks) > 1 else "")
        if kind == "tokens":
            k = act[1]
            line = self.current()
            front = line[:line.index(k)]
            subset = act[2] if len(act) > 2 else front
            assert subset and all(f in front for f in subset), (self.vid, k, front, subset)
            green = [f for f in subset if self.ranks[f] > self.ranks[k]]
            red = [f for f in subset if f not in green]
            if len(act) == 2 and self.v["calls"] is not None and self.v["mode"] in ("find", "count"):
                if self.ranks == self.v["ranks"]:
                    assert len(green) == self.v["calls"][k - 1], (self.vid, k, green)
            self.tokens = (k, front, subset)
            if green and red:
                colours = ", ".join("child %d %s" % (f, "green" if f in green else "red") for f in subset)
            else:
                colours = "all green" if green else "all red"
                if len(subset) == 1:
                    colours = "child %d %s" % (subset[0], "green" if green else "red")
            return "TOKENS on %s (%s) as child %d is counted" % (names(subset), colours, k)
        if kind == "group":
            k, front, _ = self.tokens
            assert k == act[1]
            green = [f for f in front if self.ranks[f] > self.ranks[k]]
            red = [f for f in front if f not in green]
            def together(xs):
                i = [front.index(x) for x in xs]
                return not i or max(i) - min(i) + 1 == len(i)
            if not (together(green) and together(red)):
                self.notes.append("GROUP is left out for child %d where the green and red children do not stand side by side." % k)
                return None
            parts = []
            if green:
                parts.append("one rectangle round green %s" % names(green))
            if red:
                parts.append("one rectangle round red %s" % names(red))
            return "GROUP: " + " and ".join(parts)
        if kind == "bubble":
            pairs = act[1]
            for k, n in pairs:
                if self.v["mode"] in ("find", "places"):
                    assert n == self.v["calls"][k - 1], (self.vid, k, n)
                    assert n == calls_of(sorted(self.v["ranks"]), self.v["ranks"])[k], (self.vid, "call does not match ranks", k, n)
                else:
                    line = self.current()
                    assert n == calls_of(line, self.ranks)[k], (self.vid, k, n, line)
                assert self.bubbles.get(k, n) == n
                self.bubbles[k] = n
            if len(pairs) == 1:
                return "BUBBLE \"%d\" above child %d" % (pairs[0][1], pairs[0][0])
            return "BUBBLE " + ", ".join("\"%d\" above child %d" % (n, k) for k, n in pairs) + ", each as it is reached"
        if kind == "ladder":
            k = act[1]
            n = self.v["calls"][k - 1]
            before = list(self.ladder)
            assert k not in before and n <= len(before), (self.vid, k, n, before)
            self.ladder = before[:n] + [k] + before[n:]
            self.line = None
            self.slides += 1
            self.slid.append(k)
            if not before:
                where = "onto the empty height ladder"
            elif n == 0:
                where = "into the top (tallest) ladder place, above child %d, and the others step aside" % before[0]
            elif n == len(before):
                where = "into the bottom ladder place, below %s" % ("child %d" % before[-1])
            else:
                where = "into the ladder place right below %s and above child %d, and the others step aside" % (names(before[:n]), before[n])
            if len(self.ladder) == len(self.v["ranks"]):
                r = [self.v["ranks"][c] for c in self.ladder]
                assert r == sorted(r, reverse=True), (self.vid, "ladder not in height order", self.ladder, r)
            return "SLIDE INTO PLACE: child %d slides %s (ladder, tallest end first: %s); RING on child %d" % (k, where, seq(self.ladder), k)
        if kind == "back":
            self.line, self.ladder = list(self.original), []
            self.slides += 1
            self.slid.append("all")
            return "BACK TO LINE: the children return to the line, front to back %s" % seq(self.line)
        if kind == "line":
            new, who = act[1], act[2]
            old = list(self.line)
            assert sorted(new) == sorted(old) and new != old, (self.vid, old, new)
            cleared = "; the earlier BUBBLEs clear" if self.bubbles else ""
            self.line, self.bubbles = list(new), {}
            self.slides += 1
            self.slid.append(who or "all")
            changed = [i for i in range(len(old)) if old[i] != new[i]]
            tail = " (line now, front to back: %s; ranks %s)%s" % (seq(new), seq(self.ranks[c] for c in new), cleared)
            if who and len(changed) == 2 and old[changed[0]] == new[changed[1]]:
                other = new[changed[1]]
                return "SLIDE INTO PLACE: children %d and %d slide along the floor and change places" % (who, other) + tail
            if who:
                i = new.index(who)
                assert [c for c in new if c != who] == [c for c in old if c != who], (self.vid, "others change order", old, new)
                spot = "front" if i == 0 else "back" if i == len(new) - 1 else "%s place" % ORDINAL[i]
                return "SLIDE INTO PLACE: child %d slides along the floor to the %s and the others step aside" % (who, spot) + tail
            return "SLIDE INTO PLACE: the children slide along the floor into the new order, all at once, stepping aside for each other" + tail
        if kind == "aside":
            self.places, self.line, self.bubbles = [None] * len(self.line), None, {}
            self.slides += 1
            self.slid.append("all")
            return "SLIDE INTO PLACE: all seven children slide along the floor to one side, leaving the seven places of the line empty"
        if kind == "place":
            k = act[1]
            assert self.places[k - 1] is None and all(self.places[:k - 1])
            self.places[k - 1] = k
            self.slides += 1
            self.slid.append(k)
            if all(self.places):
                self.line = list(self.places)
                assert calls_of(self.line, self.ranks) == {i + 1: c for i, c in enumerate(self.v["calls"])}
            return "SLIDE INTO PLACE: child %d slides into the %s place; RING on child %d" % (k, ORDINAL[k - 1], k)
        raise AssertionError(act)


def header(vid, v):
    cast = "; ".join("child %d = %s, height rank %d" % (k, S.CAST[k], v["ranks"][k]) for k in sorted(v["ranks"]))
    called = " Numbers called, child 1 to child %d: %s." % (len(v["calls"]), seq(v["calls"])) if v["calls"] else ""
    keep = " Each child keeps her or his BUBBLE while on the height ladder." if v["mode"] == "find" else ""
    return ("CHILDREN: 3D animated-film children in school clothes, full body, all facing left, the front of the line on the left, on one floor, same size and "
            "position in every scene; outfits, faces and direction never change; drawn heights follow the ranks (1 = shortest): %s.%s "
            "Only these moves are used: SHOW ALL, BUBBLE, RING, TOKENS (key: green = taller counts, red = shorter skip), GROUP, SLIDE INTO PLACE, "
            "BACK TO LINE, PAUSE. A RING, TOKENS or GROUP lasts for its own line; a BUBBLE stays until the line changes order or leaves; children "
            "stand still unless SLIDE INTO PLACE or BACK TO LINE is written.%s" % (cast, called, keep))


def set_path(node, path, old, new):
    parts = path.split(".")
    for p in parts[:-1]:
        node = node[int(p)] if isinstance(node, list) else node[p]
    last = int(parts[-1]) if isinstance(node, list) else parts[-1]
    assert node[last].count(old) == 1, (path, old, node[last])
    node[last] = node[last].replace(old, new)


def build():
    old = json.load(open(SRC, encoding="utf-8"))
    plan = copy.deepcopy(old)
    media = media_of(plan)
    assert sorted(S.VIDEOS) == sorted(o + ".VID1" for o in ORDER)
    report, changed_lines = {}, []
    for short in ORDER:
        vid = short + ".VID1"
        v, node = S.VIDEOS[vid], media[vid]
        vs = node["video_script"]
        assert [b["key"] for b in vs["beats"]] and set(v["beats"]) == set(b["key"] for b in vs["beats"]), (vid, [b["key"] for b in vs["beats"]])
        # narration fixes first, so that line lengths are measured on the final words
        for key, was, now in S.NARRATION.get(vid, []):
            beat = next(b for b in vs["beats"] if b["key"] == key)
            hits = [i for i, l in enumerate(beat["narration"]) if plain(l) == was]
            assert len(hits) == 1, (vid, key, was)
            beat["narration"][hits[0]] = beat["narration"][hits[0]].replace(was, now) if was in beat["narration"][hits[0]] else None
            assert plain(beat["narration"][hits[0]]) == now
            changed_lines.append((vid, key, hits[0] + 1, was, now))
        for path, was, now in S.TEXT_FIXES.get(vid, []):
            set_path(node, path, was, now)
        stage = Stage(vid, v)
        rows, slides_at = [], []
        for bi, beat in enumerate(vs["beats"]):
            b = v["beats"][beat["key"]]
            assert len(b["lines"]) == len(beat["narration"]), (vid, beat["key"], len(b["lines"]), len(beat["narration"]))
            if beat["key"] in ("recap_turn", "kiko_real") and vid == "M1.S2.T2.C2.VID1":
                stage.clear()
            start_state = stage.state()
            sentences, moved = [], []
            for li, (line, acts) in enumerate(zip(beat["narration"], b["lines"])):
                before = stage.slides
                stage.slid = []
                parts = [p for p in (stage.do(a) for a in acts) if p]
                if parts:
                    text = "; ".join(parts) + "."
                else:
                    text = ("no new move; the children stand still." if stage.shown else "no children on screen yet." if bi == 0 else "no children on screen.")
                n = stage.slides - before
                longer = b.get("longer", {}).get(li)
                if n:
                    secs = len(plain(line).split()) / WPS
                    moved.append((li + 1, stage.slid))
                    slides_at.append((beat["key"], li + 1, "BACK TO LINE" if any(a[0] == "back" for a in acts) else "SLIDE INTO PLACE", plain(line)))
                    if secs < 2.0 * n:
                        assert longer, (vid, beat["key"], li, "needs longer wording", n, round(secs, 1), plain(line))
                        assert len(longer.split()) / WPS >= 2.0 * n, (vid, beat["key"], li, "suggestion still short", n, round(len(longer.split()) / WPS, 1))
                        text += " Lengthen this line (each slide needs at least two seconds); suggested wording: “%s”" % longer
                    else:
                        assert not longer, (vid, beat["key"], li, "suggestion not needed")
                else:
                    assert not longer
                sentences.append(text)
                rows.append((beat["key"], li + 1, plain(line), text))
            # bookmarks
            marks = beat.get("marks") or {}
            assert set(b["marks"]) == set(marks), (vid, beat["key"], sorted(marks), sorted(b["marks"]))
            new_marks = {}
            for mk, was in marks.items():
                li = next(i for i, l in enumerate(beat["narration"]) if re.search(r"mark=['\"]%s['\"]" % re.escape(mk), l))
                mode = b["marks"][mk]
                said = sentences[li].split(" Lengthen this line")[0]
                if mode == "keep":
                    new_marks[mk] = was
                elif mode == "line":
                    new_marks[mk] = said
                elif mode == "keep+":
                    new_marks[mk] = was if said.startswith("no ") else "%s; %s" % (was, said)
                elif mode.endswith("; "):
                    new_marks[mk] = mode + said
                else:
                    new_marks[mk] = mode
            if short in ("M1.S4.T4.C21", "M1.S4.T4.C27", "M1.S4.T4.C29"):          # the two line frames are result cards now
                for mk in new_marks:
                    new_marks[mk] = (new_marks[mk].replace("two empty line frames", "two empty result cards").replace("the two frames hold", "the two result cards hold")
                                     .replace("the left frame", "the 'holds?' result card").replace("the right frame", "the 'fails?' result card")
                                     .replace("marks the frame", "marks the card"))
                    assert "frame" not in new_marks[mk].replace("the frame holds", ""), (vid, mk, new_marks[mk])
            beat["marks"] = new_marks
            has_children = stage.shown or start_state != "no children"
            body = "Plan elements: %s\n" % b["scene"] + "\n".join("%d) On screen: %s" % (i + 1, t) for i, t in enumerate(sentences))
            beat["on_screen"] = (header(vid, v) + "\n" + body) if bi == 0 else body
            beat["removed"] = b["removed"]
            kept = []
            for c in beat.get("carries_over") or []:
                if "frame" in c:
                    kept.append("the two result cards" if "two" in c else "the 'holds' result card")
                elif c == "anchor" or c.startswith(("the recap board", "lines ")):
                    kept.append(c)
            if bi and start_state != "no children":
                kept.append(start_state)
            beat["carries_over"] = kept
            beat["moves_through"] = ("; ".join("line %d: %s" % (i, "the children slide" if "all" in who else "%s slides" % names(who)) for i, who in moved)
                                     + " along the floor and the others step aside; every other child stands still") if moved else "nothing: no child changes place"
            if has_children:
                beat["colours"] = "children: gold RING; green and red TOKENS and GROUP only (green = taller counts, red = shorter skip); bubbles show the called numbers"
        vs["maths_rules"] = vs["maths_rules"] + ["animation cast and height ranks (1 = shortest), child 1 upward: %s%s" % (
            ", ".join("child %d rank %d" % (k, v["ranks"][k]) for k in sorted(v["ranks"])), "; numbers called: %s" % seq(v["calls"]) if v["calls"] else "")]
        notes = list(v["notes"])
        for n_ in stage.notes:
            if not any(x.startswith("GROUP is left out") for x in notes):
                notes.append(n_)
        if notes:
            first = vs["beats"][0]
            first["on_screen"] = first["on_screen"].replace("\nPlan elements: ", "\nNOTES: " + " ".join(notes) + "\nPlan elements: ", 1)
        report[vid] = {"rows": rows, "slides": slides_at, "notes": notes, "stage": stage}
    plan["version"] = NEW
    plan["plan_id"] = "%s_v%d" % (CID, NEW)
    plan["_activate"] = True
    plan["source_metadata"]["video_animation_v64"] = {
        "from": "%s_v%d" % (CID, OLD),
        "on": "2026-12-04",
        "videos": [o + ".VID1" for o in ORDER],
        "note": "Animation instructions (fixed cast of children, eight allowed moves, one 'On screen' sentence per narration line) written into "
                "the 14 videos that show children. Questions, numbers, answers, teaching order and all other media unchanged. %d narration lines "
                "changed to fit the data and the cast." % len(changed_lines),
    }
    return plan, old, report, changed_lines


# ---------------------------------------------------------------- checks
def check(plan, old, report, changed_lines):
    errs = []
    m_new, m_old = media_of(plan), media_of(old)
    assert list(m_new) == list(m_old)
    ids = [o + ".VID1" for o in ORDER]
    changed = [k for k in m_old if m_old[k] != m_new[k]]
    if sorted(changed) != sorted(ids):
        errs.append("changed media nodes: %s" % changed)
    a, b = copy.deepcopy(old), copy.deepcopy(plan)
    for p in (a, b):
        for k in ("version", "plan_id", "_activate"):
            p.pop(k, None)
        p["source_metadata"].pop("video_animation_v64", None)
        for m in p["modules"]:
            for s in m["segments"]:
                for t in s["topics"]:
                    t["media"] = [x for x in t["media"] if x["id"] not in ids]
    if a != b:
        errs.append("something outside the 14 videos changed")
    n_narr = 0
    for vid in ids:
        o, n = m_old[vid], m_new[vid]
        allowed_top = {"video_script"} | {p.split(".")[0] for p, _, _ in S.TEXT_FIXES.get(vid, [])}
        diff = {k for k in set(o) | set(n) if o.get(k) != n.get(k)}
        if diff - allowed_top:
            errs.append("%s: changed %s" % (vid, diff - allowed_top))
        for k in ("video_url", "planned_url", "photos", "video_duration_seconds", "interaction_points", "concept_id", "serves_items"):
            if o.get(k) != n.get(k):
                errs.append("%s: %s changed" % (vid, k))
        os_, ns = o["video_script"], n["video_script"]
        allowed = {"beats", "maths_rules"} | {p.split(".")[1] for p, _, _ in S.TEXT_FIXES.get(vid, []) if p.startswith("video_script.")}
        if list(os_) != list(ns) or {k for k in os_ if os_[k] != ns[k]} - allowed:
            errs.append("%s: script keys changed: %s" % (vid, {k for k in os_ if os_[k] != ns[k]} - allowed))
        for k in ("final_answer", "hold_back", "never_show"):
            if os_[k] != ns[k]:
                errs.append("%s: %s changed" % (vid, k))
        for x, y in zip(os_["beats"], ns["beats"]):
            tag = vid + " " + x["key"]
            if x["key"] != y["key"] or list(x) != list(y):
                errs.append(tag + ": beat order or fields changed")
            for f in x:
                if x[f] != y[f] and f not in ("marks", "on_screen", "removed", "carries_over", "moves_through", "colours", "narration"):
                    errs.append(tag + ": changed " + f)
            if list(x.get("marks") or {}) != list(y.get("marks") or {}):
                errs.append(tag + ": bookmarks changed")
            if len(x["narration"]) != len(y["narration"]):
                errs.append(tag + ": narration lines added or removed")
            for p, q in zip(x["narration"], y["narration"]):
                if p != q:
                    n_narr += 1
                    if not any(c[0] == vid and c[1] == x["key"] and plain(p) == c[3] and plain(q) == c[4] for c in changed_lines):
                        errs.append(tag + ": unlisted narration change: " + q)
                    if re.findall(r"<bookmark[^>]*>", p) != re.findall(r"<bookmark[^>]*>", q):
                        errs.append(tag + ": bookmarks in narration changed")
            if "Photo:" in x["on_screen"] and "photo" not in y["on_screen"].lower():
                errs.append(tag + ": photo mention lost")
            text = y["on_screen"] + " " + " ".join((y.get("marks") or {}).values())
            if re.search(r"equal height|plain outlines|stick child|heights are unknown", text, re.I):
                errs.append(tag + ": old equal-height wording left")
        # the On screen sentences use only the allowed moves
        for _, _, narration, sentence in report[vid]["rows"]:
            core = sentence.split(" Lengthen this line")[0]
            if FORBIDDEN.search(core):
                errs.append("%s: forbidden movement word in: %s" % (vid, core))
            caps = set(re.findall(r"\b[A-Z]{2,}(?: [A-Z]{2,})*\b", core))
            if caps - {"SHOW ALL", "BUBBLE", "RING", "TOKENS", "GROUP", "SLIDE INTO PLACE", "BACK TO LINE", "PAUSE", "BUBBLEs"}:
                errs.append("%s: unknown move %s" % (vid, caps))
        st = report[vid]["stage"]
        for k in st.v["ranks"]:
            if not any("child %d" % k in s or re.search(r"children [\d, and]*\b%d\b" % k, s) for _, _, _, s in report[vid]["rows"]):
                errs.append("%s: child %d never used" % (vid, k))
    if n_narr != len(changed_lines):
        errs.append("narration changes: %d found, %d listed" % (n_narr, len(changed_lines)))
    if errs:
        print("\n".join("ERROR " + e for e in errs[:60]))
        raise SystemExit("%d check errors" % len(errs))
    kinds = {}
    for md in m_new.values():
        kinds[md["type"]] = kinds.get(md["type"], 0) + 1
    print("checks ok: 14 videos changed, %d narration lines given an On screen sentence, %d narration lines reworded; all other %d media nodes identical"
          % (sum(len(report[v]["rows"]) for v in ids), n_narr, len(m_old) - 14))
    print("media nodes:", kinds, "| with video_url:", sum(1 for x in m_new.values() if x.get("video_url")),
          "| with image_url:", sum(1 for x in m_new.values() if x.get("image_url")))


# ---------------------------------------------------------------- hand-back (section 7 of the instruction)
def handback(plan, report, changed_lines):
    m = media_of(plan)
    out = ["# Class 7 Chapter 6, Number Play: animation instructions for the 14 videos with children", "",
           "Children are named child 1 to child 8 as in the cast. Height rank 1 is the shortest. TOKENS key: green = taller counts, red = shorter skip.",
           "A RING, TOKENS or GROUP lasts for its own line. A BUBBLE stays until the line changes order or leaves the screen.", ""]
    for short in ORDER:
        vid = short + ".VID1"
        v, r, node = S.VIDEOS[vid], report[vid], m[vid]
        out += ["## %s: %s" % (vid, node["title"]), ""]
        out.append("**Children:** %s" % ", ".join("child %d" % k for k in sorted(v["ranks"])))
        out.append("**Height ranks (child 1 upward):** %s" % seq(v["ranks"][k] for k in sorted(v["ranks"])))
        if v["calls"]:
            out.append("**Numbers called (child 1 upward):** %s" % seq(v["calls"]))
        else:
            seen = []
            st = r["stage"]
            lines = {"M1.S2.T2.C4.VID1": [[1, 2, 3, 4, 5, 6, 7, 8]], "M1.S4.T4.C21.VID1": [[2, 3, 4, 5, 1], [3, 2, 5, 4, 1]],
                     "M1.S4.T4.C23.VID1": [[1, 2, 3, 4, 5, 6], [6, 1, 2, 3, 4, 5], [1, 2, 6, 3, 4, 5]],
                     "M1.S4.T4.C25.VID1": [[1, 2, 3, 4, 5], [4, 2, 3, 1, 5]], "M1.S4.T4.C27.VID1": [[2, 1, 3, 5, 4], [4, 5, 3, 1, 2]],
                     "M1.S4.T4.C29.VID1": [[2, 4, 1, 5, 3], [3, 2, 4, 1, 5]]}[vid]
            for ln in lines:
                c = calls_of(ln, v["ranks"])
                seen.append("children %s (ranks %s) call %s" % (seq(ln), seq(v["ranks"][k] for k in ln), seq(c[k] for k in ln)))
            out.append("**Lines, front to back:** " + "; ".join(seen))
        if vid == "M1.S2.T2.C2.VID1":
            out.append("**Your turn line:** children 1 to 5, ranks 4, 2, 5, 1, 3; they call 0, 1, 0, 3, 2 (not shown)")
        out.append("**Lines with SLIDE INTO PLACE or BACK TO LINE:** " + ("; ".join("%s line %d (%s)" % (k, i, kind) for k, i, kind, _ in r["slides"]) or "none"))
        for n in r["notes"]:
            out.append("- Note: " + n)
        out.append("")
        beat = None
        for key, i, narration, sentence in r["rows"]:
            if key != beat:
                out += ["### %s" % key, ""]
                beat = key
            out += ["%d. %s" % (i, narration), "   On screen: %s" % sentence]
        out.append("")
    out += ["## Changed narration lines", ""]
    for vid, key, i, was, now in changed_lines:
        out.append("- %s, %s line %d: “%s” → “%s”" % (vid, key, i, was, now))
    out += ["", "The same he/she change was made in the title, question card and descriptive text of M1.S4.T4.C23.VID1, and in the descriptive text of M1.S2.T2.C4.VID1 and M1.S4.T4.C25.VID1.", ""]
    open(os.path.join(HERE, "HANDBACK.md"), "w", encoding="utf-8").write("\n".join(out))


def main():
    go = "--go" in sys.argv[1:]
    plan, old, report, changed_lines = build()
    check(plan, old, report, changed_lines)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    json.dump(plan, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    handback(plan, report, changed_lines)
    print("wrote", OUT, "and HANDBACK.md")
    if not go:
        print("dry run, nothing sent (v%d stays the live plan)" % OLD)
        return
    if max(v["version"] for v in get(CID + "/versions")) != OLD:
        raise SystemExit("newest version is no longer %d: someone added a version, stop" % OLD)
    live, meta = plan_of(OLD)
    if live != old or not meta["isActive"]:
        raise SystemExit("live v%d differs from source/ or is not active: stop" % OLD)
    s = importlib.util.spec_from_file_location("upload_lp", os.path.join(ROOT, "upload", "upload_lp.py"))
    u = importlib.util.module_from_spec(s)
    s.loader.exec_module(u)
    url = BASE + u.PATH + "?activate=true"
    print("POST", url)
    status, text, sent = u.post(url, OUT, {"chapter_master_id": str(MASTER), "phase": "2"}, 600)
    print("http", status, "sent MB", round(sent / 1048576, 2))
    answer = json.loads(text)
    print(json.dumps({k: answer[k] for k in answer if k != "diff"}, ensure_ascii=False)[:1500])
    if status >= 400 or not answer.get("success") or answer.get("validation_errors"):
        raise SystemExit("upload failed")
    back, meta = plan_of(NEW)
    print("v%d meta:" % NEW, {k: meta[k] for k in meta if k != "planJson"})
    print("read-back identical to the local file:", back == plan)
    print("versions after:", [(v["version"], v["status"], v["isActive"]) for v in get(CID + "/versions")[:3]])
    prev, _ = plan_of(OLD)
    print("v%d (now archived) still identical to the saved copy:" % OLD, prev == old)


if __name__ == "__main__":
    main()
