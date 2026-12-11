# Brief: make ONE chapter's learning plan NCERT word-for-word

You are given one chapter key `<class>_<chapter>` (e.g. `6_4`). You write one file, `spec.py`, that says what the chapter's new plan contains. A shared engine builds the plan from it, carries every video, picture and tool across, renumbers the ids and checks everything. **You never upload.**

Repo: `/root/maths-learning-plan/Learning-Plan-Maths`. Engine folder (E): `chapters/_ncert_rollout`.

## 0. Rules you must follow

Read `docs/karan-MD/NCERT_WORD_FOR_WORD_LP_PROMPT.md` completely first. Part 1 is the user's prompt; Part 2 is how the user decided to apply it. In short: NCERT words only, in book order; every question and its answer in separate concepts inside a "Questions: ..." topic after the lesson; all maths in LaTeX; nothing from the book skipped; no media ever lost.

## 1. Steps

1. `cd /root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout && python3 -B engine.py prepare <key>`
2. Read **every** textbook page image `/dev/shm/ncert/<key>/pNN.png` with the Read tool, in order, including NCERT's answer pages at the end if the PDF has them. Transcribe from the images; `book.txt` beside them is only the PDF text layer (it loses superscripts, fractions and layout), useful for copying prose.
3. Read the **whole** dump `/dev/shm/ncert/<key>/dump.txt`: the live plan, concept by concept, with the media on each. (Picture descriptions are shortened there; the full ones, and each video's narration under `video_script.beats[].narration`, are in `ncert_verbatim/source.json`.)
4. Write `chapters/maths<c>_ch<n>/ncert_verbatim/spec.py`.
5. `python3 -B engine.py build <key>` then `python3 -B engine.py check <key>`. Fix and repeat until `ERRORS: 0`.
6. Work through the two lists `check` prints. "LINES NOT FOUND IN THE BOOK": compare with the page image and fix any paraphrase or typo. "BOOK TEXT NOT IN THE PLAN": add every real sentence or question you left out. Page headers, figure labels and broken PDF text can stay.

## 2. spec.py

`L`, `Q` and `W` are already defined when the file is run (do not import them). Use raw strings `r"..."` for anything with LaTeX.

```python
BOOK_PAGES = (1, 18)          # PDF pages of the chapter itself, WITHOUT NCERT's answer pages

PLAN = {                      # every module of the live plan, in the same order, with its topic ids in BOOK order
    "M1": ["M1.S1.T1", "M1.S2.T2", "M1.S3.T3"],
    "M2": ["M2.S4.T4", "N1", "M2.S5.T5"],     # N1 is a new topic
}
NEW_TOPICS = {                # only if needed
    "N1": {"name": "Questions: Figure it Out", "like": "M1.S3.T3", "kind": "questions"},   # kind: "lesson" or "questions"; like: an existing topic to copy its fields from
    # a new LESSON topic should also give "summary": one NCERT sentence
}

CONTENT = {                   # for every topic in PLAN, its concepts in order: all L(...) or all Q(...)/W(...)
    "M1.S2.T2": [
        L("C2", [                                   # an existing concept, by its number in the dump
            r"1.1 Square Numbers",
            r"Why are the numbers, $1$, $4$, $9$, $16$, …, called squares? We know that ...",
            r"[[fig:area_table]]",                  # a NEW picture goes exactly here
            r"In general, for any number $n$, we write $n \times n = n^2$.",
        ]),
        L(None, [r"..."], name="Cube roots"),       # a new concept, only if the book has a part no concept can hold
    ],
    "M1.S3.T3": [
        Q(old=("C6", "C7"),                         # reuse an existing question concept and answer concept (their media stay)
          label="Lockers: which lockers stay open",
          q=[r"Write the locker numbers that remain open."],
          a=[r"$1$, $4$, $9$, $16$, $25$."]),       # NCERT's own answer, word for word
        W(old=None,                                 # new pair; NCERT prints no answer, so we write one
          label="Lockers: the factors of 36",
          q=[r"... Check if this is true."],
          steps=[r"Write the factor pairs: $36 = 1 \times 36 = 2 \times 18$.", r"..."],
          answer=r"Yes. $36$ has $9$ factors.",
          qfig="factor_picture"),                   # optional new picture on the question (afig= on the answer)
        Q(old="C9", q=[...], a=[...], figure_it_out=True, label="Figure it Out, Q1"),
                                                    # old="C9": ONE old concept held question and answer; it becomes the
                                                    # question, its video moves to the new answer concept
    ],
}

FIGURES = {                   # description of every new picture used above
    "area_table": {
        "title": "Squares: side and area", "page": 3,
        "alt": "A two-column table of sidelengths 1 to 5 and 10 with their areas.",
        "text": ["Sidelength", "Area", "1", "1 × 1 = 1 sq. unit"],          # every word and number printed in it
        "draw": "A table with two columns ... exact rows ...",              # enough to draw it exactly; never mention the book, NCERT or a page
        "checks": ["Six rows"], "avoid": ["any extra row"],
    },
}

DROP = {}                     # {"C45": "reason"}: only a concept with NO media and no objective anchored on it
NOTES = [                     # short sentences for the report: misprints in the book, wrong things in old videos, judgement calls
    r"Page 8 prints 202 = 400; written as 20^2 = 400.",
]
```

Moving media (only when needed): `take_q=["C12.IMG2"]`, `take_a=["C12.VID1"]` on a Q/W, `take=[...]` on an L, move a picture or video to this concept. `absorb=["C14"]` folds a whole old concept into this one (all its media move over, the concept disappears). `[[keep:C25.IMG2]]` in a lesson line sets where an existing diagram sits in the text (otherwise it is added at the end; existing diagrams and their tokens are kept automatically, you never write `{{DIAGRAM:...}}` yourself).

A very long chapter may be split: write `part1.py`, `part2.py` beside `spec.py`, each starting with
`import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout"); from engine import L, Q, W`
and combine their dictionaries in `spec.py`.

## 3. Content rules

**Every existing concept must be accounted for** (used in CONTENT, absorbed, or DROPped). The engine refuses otherwise. A topic whose pairs have all moved elsewhere is simply left out of PLAN.

**Lessons**
- NCERT's exact wording: every heading, subheading, definition, explanation, solved example, activity text, table, box and summary line, in book order. One paragraph per list item.
- Each old concept gets the NCERT passage that matches what its video / picture / tool is about. Reorder concepts inside a topic so the text reads in book order.
- A concept that matches no passage ("Practice: ...", "Pull it together", recap, hook): give it the related NCERT lines, often from the chapter's Summary. Do not leave it empty and do not write your own text.
- Questions do not belong in lesson text. A rhetorical question the book answers in the same breath stays; anything the book marks as a question (? icon, Figure it Out, Math Talk, Try This, activity, puzzle) goes to a Questions topic. The explanation the book prints after such a question is still lesson text AND is that question's answer.

**Questions**
- Every one the book asks, including Math Talk prompts, Try This, hands-on activities and puzzles. One Q/W per question; never two questions in one. A numbered question with parts (i), (ii) is one question, unless the old plan already has one pair per part (then keep the pairs and give each the stem and its part).
- Book order. A "Figure it Out" set stays together at the point the book prints it, in a Questions topic placed there (move the old pairs into it, or make a new topic).
- `Q(...)` when NCERT prints the answer: its answer pages first, else the explanation in the chapter text. Copy it exactly and add nothing, even if it is only "No". The same when the answer pages give only a note ("Teacher student discussion is required", "Refer Table 2, page 4"): keep NCERT's words, do not write your own (user decision).
- `W(...)` when NCERT prints none: step by step, short, correct. Reuse the old plan's working if it solved the same question. **Check every number by computing it** (run python), and for a puzzle verify the solution by code. If the answer is open (a discussion or "try it yourself" activity), give a model answer and begin the `answer` with "Sample answer: ".
- Map old pairs to the NCERT question they were about, so their videos stay with the right content. An old pair that is not an NCERT question at all: if it has media, `absorb` it into the closest NCERT question; if not, `DROP` it. Stubs ("Read the question in the book ...") get the real NCERT question named by the concept's title.

**LaTeX**
- Every number, variable, expression and symbol in `$...$`, including plain numbers in a sentence (`$100$ lockers`). Ordinals `$2\text{nd}$`, units `$5$ cm`, `$441 \text{ m}^2$`, fractions `$\frac{3}{5}$`, `$\angle ABC$`, `$90^\circ$`, `$\times$`, `$\sqrt[3]{8}$`.
- Section numbers at the start of a heading line ("1.1 Square Numbers") and "Fig. 2.3" may stay plain.
- Inline `$...$` only, no `$$`. Dashes: the engine turns long dashes into hyphens.

**Pictures**
- Existing diagrams stay. Add a new one (placeholder) only where it is needed: a question depends on a figure or table, the answer is a drawing, or the lesson text points to a figure that no existing picture of that concept shows. No decorative pictures. A question's picture must not give its answer away.

**The book's own mistakes:** where it prints wrong maths, write the correct value and say so in NOTES. Leave other slips as printed and note them.

## 4. Limits

Edit only your chapter's `ncert_verbatim/` folder. Never run `engine.py ship`, never upload or POST anything, never edit `engine.py` (if it has a bug, stop and report it exactly), never read `.env` or key files, no git commands. Write temporary files in `/dev/shm/ncert/<key>/`.

## 5. Your final message (at most 20 lines)

First line: `CHAPTER <key>: PASSED` or `CHAPTER <key>: BLOCKED - <why>`.
Then: videos x/x, pictures y/y, tools z/z; wording %, coverage %; question pairs, written answers, new picture slots.
Then only what the lead must know: engine problems, concepts dropped or absorbed, mistakes in the book or in old videos, anything you are unsure about. No code.
