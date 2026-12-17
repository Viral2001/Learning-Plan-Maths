# -*- coding: utf-8 -*-
"""Read every live plan back and compare it with the backup taken before the work."""
import concurrent.futures, gzip, json, re
import detsol as d, engine as nv

rows = nv.load_json(d.path("rows.json"))
status = nv.load_json(d.path("STATUS.json"))
keys = sorted({r["key"] for r in rows}, key=nv.parse_key)


def one(key):
    active, newest = nv.live_versions(key)
    new = nv.live_plan(key, active)
    old = json.load(gzip.open(d.path("backup", "%s_v%d.json.gz" % (new["chapter_id"], status[key]["from_version"])), "rt", encoding="utf-8"))
    mine = [r for r in rows if r["key"] == key]
    sols = d.load_solutions(key)
    problems = []
    if active != status[key]["version"]:
        problems.append("active v%d, we uploaded v%d" % (active, status[key]["version"]))
    problems += d.outside_changes(old, new, {r["aid"] for r in mine})
    if [t.get("media") for t in nv.topics_of(old)] != [t.get("media") for t in nv.topics_of(new)]:
        problems.append("media changed")
    index = {a["concept_id"]: a["content"][0] for t, q, a in d.pairs(new)}
    before = {a["concept_id"]: a["content"][0] for t, q, a in d.pairs(old)}
    done = 0
    for r in mine:
        b, s = index[r["aid"]], sols[r["aid"]]
        if len(b["steps"]) >= 3 and len(b["steps_tex"]) == len(b["steps"]) and b["answer_tex"] == s["answer"] \
                and d.TOKEN.findall(b["text"]) == d.TOKEN.findall(before[r["aid"]]["text"]):
            done += 1
        else:
            problems.append("%s is not the new solution" % r["aid"])
        for rx in d.BANNED:
            m = re.search(rx, d.TOKEN.sub(" ", b["text"]), re.I | re.M)
            if m:
                problems.append("%s: banned %r" % (r["aid"], m.group(0)))
    media = sum(len(t.get("media") or []) for t in nv.topics_of(new))
    return key, active, done, len(mine), media, problems


with concurrent.futures.ThreadPoolExecutor(6) as pool:
    result = list(pool.map(one, keys))
for key, active, done, total, media, problems in result:
    if problems:
        print(key, "v%d" % active, problems[:5])
print("chapters: %d   with problems: %d   new solutions live: %d of %d   media items: %d" %
      (len(result), sum(bool(x[5]) for x in result), sum(x[2] for x in result), sum(x[3] for x in result), sum(x[4] for x in result)))
