# -*- coding: utf-8 -*-
"""REPORT.md: summary, corrected answers, then every chapter's table."""
import io, collections
import detsol as d, engine as nv

rows = nv.load_json(d.path("rows.json"))
status = nv.load_json(d.path("STATUS.json"))
extra = nv.load_json(d.path("NOT_IN_EXCEL.json"))
keys = sorted({r["key"] for r in rows}, key=nv.parse_key)
sols = {k: d.load_solutions(k) for k in keys}
count = collections.Counter(sols[r["key"]][r["aid"]]["status"] for r in rows)

out = ["# Step-by-step solutions, Class 6, 7 and 8 (17 December 2026)", "",
       "%d questions in %d chapters, all uploaded to staging as new active versions: %d updated, %d answers corrected, %d marked FIGURE NEEDED."
       % (len(rows), len(keys), count["updated"], count["corrected"], count["figure_needed"]),
       "Class 8 Chapters 8 and 13 have no rows in the Excel and were not changed.", "",
       "Read back from staging after upload: only the listed answer blocks differ from the previous versions; every video, picture and tool is unchanged.",
       "To roll back a chapter, activate its previous version.", "",
       "## Versions", "", "| Class | Chapter | Questions | Now live | Previous |", "|---|---|---|---|---|"]
for k in keys:
    c, n = nv.parse_key(k)
    out.append("| %d | %d | %d | v%d | v%d |" % (c, n, len(d.rows_of(k)), status[k]["version"], status[k]["from_version"]))

out += ["", "## Corrected answers (please review)", "", "| Chapter | Question | Why |", "|---|---|---|"]
for r in rows:
    s = sols[r["key"]][r["aid"]]
    if s["status"] == "corrected":
        out.append("| %s | %s | %s |" % (r["key"].replace("_", "."), r["label"], d.one_line(s["note"].replace("MEDIA: ", "In short: "))))

out += ["", "## Pictures and videos that say something different (not changed)", "",
        "| Chapter | Question | What |", "|---|---|---|"]
for r in rows:
    s = sols[r["key"]][r["aid"]]
    note = s.get("note") or ""
    if "MEDIA" in note:
        out.append("| %s | %s | %s |" % (r["key"].replace("_", "."), r["label"], d.one_line(note[note.index("MEDIA"):].replace("MEDIA:", ""))))
for key, cid, what in (("8_11", "C103", "The answer picture shows only the curved sector of the cone's net; a cone with a base also needs the circle."),
                       ("8_12", "C35", "The picture's description says sixteen orange dots; the picture itself correctly shows 17.")):
    for r in rows:
        if r["key"] == key and r["aid"].endswith("." + cid):
            out.append("| %s | %s | %s |" % (key.replace("_", "."), r["label"], what))

out += ["", "## Left for you to decide (not changed)", "",
        "- Class 8 Chapter 5, lesson card M2.S15.T15.C110 still states the textbook's rule that for any multiple of 10 the remainder on dividing by 9 is the number of tens (and likewise for 100). It fails from 90 (and 900) onwards. The two answers are corrected; the lesson card keeps NCERT's words.",
        "- %d answers that are NOT in the Excel contain wording such as 'Try more', 'refer' or 'discuss'. Some are fine; many are unfinished. List: NOT_IN_EXCEL.json." % sum(len(v) for v in extra.values()),
        "", "## Every question", ""]
for k in keys:
    text = io.open(d.path("reports", "%s.md" % k), encoding="utf-8").read()
    out += ["#" + text.replace("\n# ", "\n## "), ""]
io.open(d.path("REPORT.md"), "w", encoding="utf-8").write("\n".join(out))
print(dict(count), "| not-in-Excel:", sum(len(v) for v in extra.values()))
