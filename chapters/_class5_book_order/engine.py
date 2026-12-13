# -*- coding: utf-8 -*-
"""Class 5 NCERT plans put in the textbook's order, one chapter at a time (the method used for Ch 1).

    python3 engine.py fetch N     live plan and tool files -> chapters/maths5_chN/book_order/
    python3 engine.py check N     is spec/chN.json complete, and does it give the book's question order?
    python3 engine.py build N     the new plan and the tool copies (local only), then verified
    python3 engine.py gate N      pre-upload check on the live and the new plan: any NEW failure?
    python3 engine.py upload N    tool copies, then the plan as a new ACTIVE version, then read back

spec/chN.json:
    {"chapter": N,
     "book": [["<coverage_id>", <pdf page>], ...]     every question, in the order the textbook prints them
     "modules": {"M1": ["T1", "T2", ...], ...}         every topic of the live plan, in its new place
     "cards": {"T9": [17, 22]}                         only topics whose question cards change (question card
                                                       numbers, new order; answers follow by themselves)
     "copies": {"NEW1": "T28"}                         a question topic split in two: new key -> topic it copies
     "module_summaries": {"M2": "..."}                 only if a moved topic makes a summary wrong
     "notes": [...], "doubts": [...]}

Only moves. The one removal (user, 12 Dec 2026): "[Image: ...]" lines of an answer go when the question picture
or the solution picture is missing. Images, videos and tools keep their files; a tool whose id changes gets a
copy under the new id, because it reports "finished" under the id written inside it.
"""
import collections
import concurrent.futures
import copy
import io
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, "..", ".."))
API = "https://staging.singularity-learn.com/agentapi/api/lp2/learning-plans/chapter/cbse_eng_maths5_ch%d"
ID = re.compile(r"M\d+\.S\d+(?:\.T\d+(?:\.C\d+)?)?(?![\d])")
LINE = re.compile(r"\[Image:[^\]\n]*\]")
QNAME = re.compile(r": Q(\d+)$")


# ------------------------------------------------------------------------------------------------ small things
def folder(n):
    return os.path.join(REPO, "chapters", "maths5_ch%d" % n, "book_order")


def load(path):
    return json.load(io.open(path, encoding="utf-8"))


def dump(obj, path):
    with io.open(path, "w", encoding="utf-8") as handle:
        json.dump(obj, handle, ensure_ascii=False, indent=2)


def get(url, seconds=180):
    return subprocess.run(["curl", "-s", "--max-time", str(seconds), url], capture_output=True, check=True).stdout


def head(url):
    return subprocess.run(["curl", "-s", "-o", "/dev/null", "-I", "--max-time", "60", "-w", "%{http_code}", url],
                          capture_output=True, text=True).stdout


def topics(p):
    return [t for m in p["modules"] for s in m["segments"] for t in s["topics"]]


def concepts(p):
    return [c for t in topics(p) for c in t["concepts"]]


def num(cid):
    return int(cid.rsplit(".C", 1)[1])


def walk(o, fn):
    """fn applied to every string value and key, urls left alone."""
    if isinstance(o, dict):
        return {walk(k, fn): walk(v, fn) for k, v in o.items()}
    if isinstance(o, list):
        return [walk(v, fn) for v in o]
    if isinstance(o, str) and not o.startswith("http"):
        return fn(o)
    return o


def live(n):
    """(versions list, active version number, active plan)"""
    versions = json.loads(get(API % n + "/versions"))["data"]
    data = json.loads(get(API % n))["data"]["plan"]
    plan = data["planJson"]
    return versions, data["version"], json.loads(plan) if isinstance(plan, str) else plan


def source(n):
    info = load(os.path.join(folder(n), "source.json"))
    return info, load(os.path.join(folder(n), "source_v%d.json" % info["version"]))


def missing_pictures(plan):
    """Answer card ids whose lines must go: question picture or solution picture missing."""
    have = {(x["concept_id"], x.get("image_role")) for t in topics(plan) for x in t["media"]
            if x["type"] == "image" and x.get("image_url")}
    cards = concepts(plan)
    drop, keep = set(), set()
    for i, c in enumerate(cards):
        if not any(LINE.search(b.get("text") or "") for b in c["content"]):
            continue
        assert c.get("qt_part") == "answer" and cards[i - 1].get("qt_part") == "question", c["concept_id"]
        both = (cards[i - 1]["concept_id"], "question") in have and (c["concept_id"], "solution") in have
        (keep if both else drop).add(c["concept_id"])
    return drop, keep


def strip_lines(concept):
    """Whole "[Image: ...]" lines out of a card's two shown texts. Returns how many went from `text`."""
    gone = 0
    for block in concept["content"]:
        gone += len(LINE.findall(block.get("text") or ""))
        for key in ("text", "publication_text"):
            if block.get(key):
                lines = block[key].split("\n")
                for x in lines:
                    assert not LINE.search(x) or LINE.fullmatch(x.strip()), (concept["concept_id"], x)
                block[key] = "\n".join(x for x in lines if not LINE.fullmatch(x.strip()))
    return gone


# ------------------------------------------------------------------------------------------------ fetch
def fetch(n):
    versions, active, plan = live(n)
    out = folder(n)
    os.makedirs(os.path.join(out, "tools_v%d" % active), exist_ok=True)
    assert plan["version"] == active and plan["chapter_id"] == "cbse_eng_maths5_ch%d" % n
    dump(plan, os.path.join(out, "source_v%d.json" % active))
    dump({"version": active, "max_version": max(v["version"] for v in versions)}, os.path.join(out, "source.json"))
    for t in topics(plan):
        for x in t["media"]:
            if x["type"] == "2d_tool":
                for key, ext in (("2d_tool_url", "tsx"), ("2d_tool_json", "json")):
                    with io.open(os.path.join(out, "tools_v%d" % active, "%s.%s" % (x["id"], ext)), "wb") as handle:
                        handle.write(get(x[key]))
    print("ch%d: live v%d saved" % (n, active))


# ------------------------------------------------------------------------------------------------ arrange
def keyed(plan):
    segment, topic = {}, {}
    for m in plan["modules"]:
        for s in m["segments"]:
            (t,) = s["topics"]
            key = "T%s" % t["topic_id"].split(".T")[1]
            segment[key], topic[key] = s, t
    return segment, topic


def arrange(plan, spec):
    """Puts the topics and cards of `plan` in the order the spec gives, in place. Returns the relabelled cards."""
    segment, topic = keyed(plan)
    cards = {num(c["concept_id"]): c for c in concepts(plan)}
    order = [c["concept_id"] for c in concepts(plan)]
    media = collections.defaultdict(list)
    for t in topic.values():
        for x in t["media"]:
            media[x["concept_id"]].append(x)
    total_media = sum(len(v) for v in media.values())
    original = {k: [c["concept_id"] for c in t["concepts"]] for k, t in topic.items()}

    placed = [k for keys in spec["modules"].values() for k in keys]
    assert list(spec["modules"]) == [m["module_id"] for m in plan["modules"]], "modules must be %s" % [
        m["module_id"] for m in plan["modules"]]
    assert len(placed) == len(set(placed)), "a topic is placed twice"
    for i, (new, old) in enumerate(sorted((spec.get("copies") or {}).items())):
        assert new not in topic and old in topic, (new, old)
        segment[new] = copy.deepcopy(segment[old])
        topic[new] = segment[new]["topics"][0]
        m = segment[new]["segment_id"].split(".")[0]
        segment[new]["segment_id"] = "%s.S%d" % (m, 900 + i)
        topic[new]["topic_id"] = "%s.S%d.T%d" % (m, 900 + i, 900 + i)
    unknown = [k for k in placed if k not in topic]
    assert not unknown, "unknown topics %s" % unknown

    renamed = {}
    for key, numbers in (spec.get("cards") or {}).items():
        assert key in placed, "%s has cards but no place" % key
        chosen = []
        for x in numbers:
            q = cards[x]
            assert q.get("qt_part") == "question", "C%d is not a question card" % x
            a = cards[x + 1]
            assert a.get("qt_part") == "answer" and a["content"][0]["coverage_id"] == q["content"][0]["coverage_id"]
            chosen += [q, a]
        assert all(c.get("qt_part") for c in topic[key]["concepts"]), "%s is not a question topic" % key
        topic[key]["concepts"] = chosen

    lines_drop, _ = missing_pictures_cache[id(plan)]
    removed = 0
    for c in cards.values():
        if c["concept_id"] in lines_drop:
            removed += strip_lines(c)

    def relabel(c, new):
        old = c["concept_name"]
        if new != old:
            renamed[c["concept_id"]] = (renamed.get(c["concept_id"], (old,))[0], new)
            c["concept_name"] = new
            c["content"] = walk(c["content"], lambda s: s.replace("[Image: %s:" % old, "[Image: %s:" % new))

    # "prefix": {"20": "Playing with a Grid"} - a card that moved under another section takes that heading
    for x, prefix in (spec.get("prefix") or {}).items():
        for c in (cards[int(x)], cards[int(x) + 1]):
            relabel(c, "%s: %s" % (prefix, c["concept_name"].rsplit(": ", 1)[1]))

    for key in (spec.get("cards") or {}):
        qs = topic[key]["concepts"][::2]
        found = [(c, int(QNAME.search(c["concept_name"]).group(1))) for c in qs if QNAME.search(c["concept_name"])]
        numbers = [k for _, k in found]
        good = numbers == sorted(set(numbers)) if key in (spec.get("copies") or {}) \
            else numbers == list(range(1, len(numbers) + 1))
        if not good:
            for i, (q, _) in enumerate(found, 1):
                a = topic[key]["concepts"][topic[key]["concepts"].index(q) + 1]
                for c, tag in ((q, "Q"), (a, "Ans")):
                    relabel(c, re.sub(r": (?:Q|Ans)\d+$", ": %s%d" % (tag, i), c["concept_name"]))

    for key in placed:
        t = topic[key]
        if [c["concept_id"] for c in t["concepts"]] != original.get(key):
            t["media"] = [x for c in t["concepts"] for x in media[c["concept_id"]]]
            t["concept_bullets"] = [c["concept_name"] for c in t["concepts"]]

    for m in plan["modules"]:
        m["segments"] = [segment[k] for k in spec["modules"][m["module_id"]]]
        assert m["segments"], "%s would be empty" % m["module_id"]
        if m["module_id"] in (spec.get("module_summaries") or {}):
            m["module_summary"] = spec["module_summaries"][m["module_id"]]
    previous = None
    for key in placed:
        topic[key]["depends_on"] = [previous] if previous else []
        previous = topic[key]["topic_id"]

    used = [c["concept_id"] for c in concepts(plan)]
    lost = sorted(num(x) for x in set(order) - set(used))
    assert not lost and len(used) == len(set(used)) == len(order), \
        "cards lost %s, or used twice %s" % (lost, [x for x, k in collections.Counter(used).items() if k > 1])
    assert sum(len(t["media"]) for t in topics(plan)) == total_media, "media lost: a dropped topic had some"

    place = {topic[k]["topic_id"]: i for i, k in enumerate(placed)}
    plan["objectives"].sort(key=lambda o: place[o["home_topic_id"]])
    return renamed, removed


missing_pictures_cache = {}


def book_order_problem(plan, spec):
    got = [c["content"][0]["coverage_id"] for c in concepts(plan) if c.get("qt_part") == "question"]
    want = [x[0] for x in spec["book"]]
    if got == want:
        pages = [x[1] for x in spec["book"]]
        return None if pages == sorted(pages) else "pages in `book` go backwards: %s" % pages
    if sorted(got) != sorted(want):
        return "`book` must list every question once; missing %s, unknown or repeated %s" % (
            sorted(set(got) - set(want)), sorted(set(want) - set(got)) or
            [k for k, v in collections.Counter(want).items() if v > 1])
    i = next(i for i, (a, b) in enumerate(zip(got, want)) if a != b)
    return "plan order differs from `book` at question %d: plan has %s, book has %s" % (i + 1, got[i:i + 4],
                                                                                      want[i:i + 4])


def arranged(n):
    info, src = source(n)
    spec = load(os.path.join(HERE, "spec", "ch%d.json" % n))
    plan = copy.deepcopy(src)
    missing_pictures_cache[id(plan)] = missing_pictures(plan)
    renamed, removed = arrange(plan, spec)
    return info, src, spec, plan, renamed, removed


def check(n):
    _, _, spec, plan, renamed, removed = arranged(n)
    problem = book_order_problem(plan, spec)
    print("ch%d: %s" % (n, problem or "OK, %d questions in the book's order, %d cards relabelled, %d image "
                                       "lines removed" % (len(spec["book"]), len(renamed), removed)))
    return 1 if problem else 0


# ------------------------------------------------------------------------------------------------ build
def renumber_objectives(plan):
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
    # "<topic>.TOBJ1" is an objective's own number (already out of step before), not a place in the plan
    kept = [[(t.get("topic_objective") or {}).get("objective_id") for t in s["topics"]]
            for m in plan["modules"] for s in m["segments"]]
    out = walk(plan, lambda s: ID.sub(lambda mo: names.get(mo.group(0), mo.group(0)), s))
    for s, ids in zip((s for m in out["modules"] for s in m["segments"]), kept):
        for t, old in zip(s["topics"], ids):
            if old:
                t["topic_objective"]["objective_id"] = old
    return out, names


def tools(n, plan, names, old_version, new_version):
    """Each tool whose id changed gets its two files again under the new id. The old files are never touched."""
    out = folder(n)
    back = {v: k for k, v in names.items()}
    moves = []
    for t in topics(plan):
        for x in t["media"]:
            if x["type"] != "2d_tool":
                continue
            concept, suffix = x["id"].rsplit(".", 1)
            old_concept = back.get(concept, concept)
            old, new = "%s.%s" % (old_concept, suffix), x["id"]
            if old == new:
                continue
            texts = {}
            for ext in ("tsx", "json"):
                text = io.open(os.path.join(out, "tools_v%d" % old_version, "%s.%s" % (old, ext)), "rb").read()
                text = text.decode("utf-8")
                text = re.sub(re.escape(old) + r"(?!\d)", new, text)
                texts[ext] = re.sub(re.escape(old_concept) + r"(?!\d)", concept, text)
                assert new in texts[ext], "%s.%s does not carry its own id: look at it by hand" % (old, ext)
            where = "2dtool"
            urls = {}
            for key, ext in (("2d_tool_url", "tsx"), ("2d_tool_json", "json")):
                tail = re.search(r"/(2dtool[^/]*)/%s/%s\.%s$" % (re.escape(old), re.escape(old), ext), x[key])
                assert tail, (old, x[key])
                urls[key] = x[key][:tail.start()]
                url = "%s/2dtool/%s/%s.%s" % (urls[key], new, new, ext)
                if head(url) == "200" and get(url) != texts[ext].encode("utf-8"):
                    where = "2dtool_v%d" % new_version      # another version owns that folder: never overwrite
            for key, ext in (("2d_tool_url", "tsx"), ("2d_tool_json", "json")):
                x[key] = "%s/%s/%s/%s.%s" % (urls[key], where, new, new, ext)
            event = (x.get("tool_config") or {}).get("terminal_event")
            if event and event.get("doneId"):
                event["doneId"] = new + ".DONE"
            target = os.path.join(out, "Tools", new)
            os.makedirs(target, exist_ok=True)
            for ext in ("tsx", "json"):
                with io.open(os.path.join(target, "%s.%s" % (new, ext)), "wb") as handle:
                    handle.write(texts[ext].encode("utf-8"))
            moves.append({"old": old, "new": new, "folder": where})
    return moves


def target(n):
    return os.path.join(folder(n), "cbse_eng_maths5_ch%d.json" % n)


def build(n):
    info, src, spec, plan, renamed, removed = arranged(n)
    problem = book_order_problem(plan, spec)
    assert not problem, problem
    objectives = renumber_objectives(plan)
    plan, names = renumber(plan)
    new_version = info["max_version"] + 1
    moves = tools(n, plan, names, info["version"], new_version)
    plan["version"] = new_version
    plan["plan_id"] = "cbse_eng_maths5_ch%d_v%d" % (n, new_version)
    temporary = re.compile(r"\.[ST]9\d\d")
    plan["source_metadata"]["book_order"] = {
        "from": "cbse_eng_maths5_ch%d_v%d" % (n, info["version"]),
        "note": "Concepts put in the textbook's order; image lines removed where a picture is missing.",
        "objectives_renumbered_from": {v: k for k, v in objectives.items() if k != v},
        "renumbered_from": {v: k for k, v in names.items() if v != k and not temporary.search(k)},
        "relabelled": {names[k]: v[0] for k, v in renamed.items()},
        "image_lines_removed": removed,
        "tool_copies": moves,
    }
    dump(plan, target(n))
    print("ch%d: built v%d, %d tools copied" % (n, new_version, len(moves)))
    return verify(n)


# ------------------------------------------------------------------------------------------------ verify
def verify(n, plan=None, http=False):
    """Independent of arrange(): compares the finished file with the live source."""
    info, old = source(n)
    spec = load(os.path.join(HERE, "spec", "ch%d.json" % n))
    new = plan or load(target(n))
    meta = new["source_metadata"]["book_order"]
    back, goal = meta["renumbered_from"], meta["objectives_renumbered_from"]
    was_goal = lambda x: goal.get(x, x) if x else x
    errors = []

    def undo(o):
        return walk(o, lambda s: ID.sub(lambda mo: back.get(mo.group(0), mo.group(0)), s))

    def undo_goals(c):
        c = dict(c)
        c["objective_id"] = was_goal(c["objective_id"])
        for key in ("objective_ids", "mixed_objective_ids", "recap_objective_ids"):
            if key in c:
                c[key] = [was_goal(x) for x in c[key]]
        return c

    drop, keep = missing_pictures(old)
    old_c = {c["concept_id"]: c for c in concepts(old)}
    seen = []
    for c in concepts(new):
        u = undo_goals(undo(c))
        was = copy.deepcopy(old_c[u["concept_id"]])
        seen.append(u["concept_id"])
        if u["concept_id"] in drop:
            strip_lines(was)
        if u["concept_name"] != was["concept_name"]:
            if meta["relabelled"].get(c["concept_id"]) != was["concept_name"]:
                errors.append("%s renamed without record" % u["concept_id"])
            u = json.loads(json.dumps(u, ensure_ascii=False).replace("[Image: %s:" % u["concept_name"],
                                                                     "[Image: %s:" % was["concept_name"]))
            u["concept_name"] = was["concept_name"]
        if u != was:
            errors.append("card %s changed: %s" % (was["concept_id"],
                                                   [k for k in set(u) | set(was) if u.get(k) != was.get(k)]))
    if sorted(seen) != sorted(old_c):
        errors.append("cards: %d old, %d new" % (len(old_c), len(seen)))
    left = {undo(c["concept_id"]) for c in concepts(new) for b in c["content"] if LINE.search(b.get("text") or "")}
    if left != keep:
        errors.append("image lines left in the wrong cards: %s" % sorted(left ^ keep))

    old_m = {x["id"]: x for t in topics(old) for x in t["media"]}
    new_m = [x for t in topics(new) for x in t["media"]]
    carried = collections.Counter()
    for x in new_m:
        u = undo(x)
        was = old_m.get(u["id"])
        if was is None:
            errors.append("unknown media %s" % x["id"])
            continue
        if x["type"] == "2d_tool" and x["id"] != was["id"]:
            for key, ext in (("2d_tool_url", "tsx"), ("2d_tool_json", "json")):
                if not x[key].endswith("/%s/%s.%s" % (x["id"], x["id"], ext)):
                    errors.append("%s %s: %s" % (x["id"], key, x[key]))
                u[key] = was[key]
                a = io.open(os.path.join(folder(n), "tools_v%d" % info["version"], "%s.%s" % (was["id"], ext)),
                            encoding="utf-8").read()
                b = io.open(os.path.join(folder(n), "Tools", x["id"], "%s.%s" % (x["id"], ext)),
                            encoding="utf-8").read()
                if ID.sub("ID", a) != ID.sub("ID", b):
                    errors.append("tool copy %s.%s differs in more than ids" % (x["id"], ext))
                if re.search(re.escape(was["id"]) + r"(?!\d)", b) or x["id"] not in b:
                    errors.append("tool copy %s.%s still has the old id" % (x["id"], ext))
        if u != was:
            errors.append("media %s changed: %s" % (was["id"],
                                                    [k for k in set(u) | set(was) if u.get(k) != was.get(k)]))
        carried[was["type"]] += 1
    if sorted(undo(x)["id"] for x in new_m) != sorted(old_m):
        errors.append("media set differs: %d old, %d new" % (len(old_m), len(new_m)))

    for t in topics(new):
        cids = {c["concept_id"] for c in t["concepts"]}
        have = {x["id"] for x in t["media"]}
        for x in t["media"]:
            if x["concept_id"] not in cids or not x["id"].startswith(x["concept_id"] + "."):
                errors.append("%s is in the wrong topic" % x["id"])
        for c in t["concepts"]:
            errors.extend("%s lists missing %s" % (c["concept_id"], x) for x in c["media_ids"] if x not in have)
            for b in c["content"]:
                for f in ("image_media_id", "solution_image_media_id", "video_media_id"):
                    if b.get(f) and b[f] not in have:
                        errors.append("%s %s points outside its topic" % (c["concept_id"], f))
    tokens = lambda p: sorted(re.findall(r"\{\{DIAGRAM:([^}]+)\}\}", json.dumps(p["modules"], ensure_ascii=False)))
    if sorted(undo(tokens(new))) != tokens(old):
        errors.append("picture tokens differ")

    if [o["objective_id"] for o in new["objectives"]] != ["O%d" % i for i in range(1, len(old["objectives"]) + 1)]:
        errors.append("objectives are not numbered in order")
    again = {}
    for o in new["objectives"]:
        u = undo(o)
        u["objective_id"] = was_goal(u["objective_id"])
        again[u["objective_id"]] = u
    if again != {o["objective_id"]: o for o in old["objectives"]}:
        errors.append("an objective changed")
    if {k: was_goal(v) for k, v in new["strand_to_objective_map"].items()} != old["strand_to_objective_map"]:
        errors.append("strand map differs")

    # everything outside modules/objectives
    for key in set(old) | set(new):
        if key in ("modules", "objectives", "strand_to_objective_map", "version", "plan_id", "source_metadata",
                   "_activate"):
            continue
        if undo(new.get(key)) != old.get(key):
            errors.append("top-level %s changed" % key)
    problem = book_order_problem(new, spec)
    if problem:
        errors.append(problem)

    if http:
        urls = sorted({x[k] for x in new_m for k in ("video_url", "image_url", "2d_tool_url", "2d_tool_json")
                       if x.get(k)})
        with concurrent.futures.ThreadPoolExecutor(12) as pool:
            got = list(zip(urls, pool.map(head, urls)))
        broken = [(u, s) for u, s in got if s != "200"]
        errors.extend("file not reachable (%s): %s" % (s, u) for u, s in broken)
        print("files reachable on the server: %d of %d" % (len(urls) - len(broken), len(urls)))

    print("ch%d verify: cards %d/%d, videos %d, pictures %d, tools %d; lines removed %d, left %d answers; "
          "relabelled %d; PROBLEMS %d" % (n, len(seen), len(old_c), carried["video"], carried["image"],
                                          carried["2d_tool"], meta["image_lines_removed"], len(left),
                                          len(meta["relabelled"]), len(errors)))
    for e in errors[:30]:
        print("  -", e)
    return 1 if errors else 0


# ------------------------------------------------------------------------------------------------ gate, upload
def gate(n):
    info, _ = source(n)
    new = load(target(n))
    back = new["source_metadata"]["book_order"]["renumbered_from"]
    config = os.path.join(REPO, "chapters", "maths5_ch%d" % n, "new_design", "chapter.config.json")
    found = []
    for path in (os.path.join(folder(n), "source_v%d.json" % info["version"]), target(n)):
        run = subprocess.run([sys.executable, "-B", os.path.join(REPO, "validation", "validate_local.py"), path,
                              config], capture_output=True, text=True, cwd=REPO)
        lines = [x for x in run.stdout.splitlines() if x.startswith("  -")]
        assert run.returncode == 0 or lines, run.stdout[-800:] + run.stderr[-800:]
        found.append(lines)
    before = collections.Counter(found[0])
    after = collections.Counter(ID.sub(lambda m: back.get(m.group(0), m.group(0)), x) for x in found[1])
    fresh = after - before
    print("ch%d gate: live %d failures, new %d, only in new %d" % (n, len(found[0]), len(found[1]),
                                                                   sum(fresh.values())))
    for x in list(fresh)[:15]:
        print("   NEW", x.strip()[:200])
    dump({"live": len(found[0]), "new": len(found[1]), "only_new": sum(fresh.values()),
          "sha": sha(target(n))}, os.path.join(folder(n), "gate.json"))
    return 1 if fresh else 0


def sha(path):
    import hashlib
    return hashlib.sha256(io.open(path, "rb").read()).hexdigest()


def upload(n, skip_preflight=False):
    """Run only with the user's OK. The stamp check is skipped, and only if gate() found nothing new.
    skip_preflight: the uploader's second check too (user's OK for Ch 5, 6, 7, 13, 14, 15, 13 Dec 2026), and only
    when the new plan has exactly the problems the live one has."""
    info, _ = source(n)
    new = load(target(n))
    gate_result = load(os.path.join(folder(n), "gate.json"))
    assert gate_result["only_new"] == 0 and gate_result["sha"] == sha(target(n)), "run gate on this file first"
    versions, active, now = live(n)
    assert (active, max(v["version"] for v in versions)) == (info["version"], info["max_version"]), \
        "live changed since fetch: v%d is active" % active
    assert now == source(n)[1], "the live plan was edited since fetch"
    for move in new["source_metadata"]["book_order"]["tool_copies"]:
        node = next(x for t in topics(new) for x in t["media"] if x["id"] == move["new"])
        done = True
        for key, ext in (("2d_tool_url", "tsx"), ("2d_tool_json", "json")):
            mine = io.open(os.path.join(folder(n), "Tools", move["new"], "%s.%s" % (move["new"], ext)), "rb").read()
            if head(node[key]) == "200":
                assert get(node[key]) == mine, "folder in use: %s" % node[key]
            else:
                done = False
        if not done:
            run = subprocess.run([sys.executable, "-B", os.path.join(REPO, "upload", "upload_tool.py"),
                                  os.path.join(folder(n), "Tools", move["new"]), target(n)],
                                 capture_output=True, text=True, cwd=REPO)
            assert run.returncode == 0 and '"success": true' in run.stdout, run.stdout[-800:] + run.stderr[-800:]
        for key, ext in (("2d_tool_url", "tsx"), ("2d_tool_json", "json")):
            mine = io.open(os.path.join(folder(n), "Tools", move["new"], "%s.%s" % (move["new"], ext)), "rb").read()
            assert get(node[key]) == mine, "uploaded tool differs: %s" % node[key]
    assert verify(n, http=True) == 0
    wrapper = ("import sys; sys.path.insert(0, %r); import upload_lp; "
               "upload_lp.stamp_problem = lambda path, plan, phase: None; sys.exit(upload_lp.main())"
               % os.path.join(REPO, "upload"))
    extra = []
    if skip_preflight:
        sys.path.insert(0, REPO)
        from gates.media_content import preflight
        back_ids = new["source_metadata"]["book_order"]["renumbered_from"]
        mine = collections.Counter(ID.sub(lambda m: back_ids.get(m.group(0), m.group(0)), x) for x in preflight(new))
        assert mine == collections.Counter(preflight(source(n)[1])), "the new plan has its own preflight problem"
        extra = ["--skip-preflight"]
    run = subprocess.run([sys.executable, "-B", "-c", wrapper, target(n)] + extra, capture_output=True, text=True,
                         cwd=REPO)
    print(run.stdout[-1500:])
    assert run.returncode == 0, run.stderr[-800:]
    versions, active, back = live(n)
    differs = [k for k in set(back) | set(new) if k != "_activate" and back.get(k) != new.get(k)]
    assert active == new["version"] and not differs, (active, differs)
    print("ch%d: v%d ACTIVE, read back identical; v%d archived" % (n, active, info["version"]))
    return 0


if __name__ == "__main__":
    what, chapter = sys.argv[1], int(sys.argv[2])
    if what == "upload" and sys.argv[3:] == ["skip-preflight"]:
        sys.exit(upload(chapter, skip_preflight=True) or 0)
    sys.exit({"fetch": fetch, "check": check, "build": build, "gate": gate, "upload": upload,
              "verify": verify}[what](chapter) or 0)
