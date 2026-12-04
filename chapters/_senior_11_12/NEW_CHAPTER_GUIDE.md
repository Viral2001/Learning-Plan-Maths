# Class 12 chapters 1, 2, 4, 5 and 6: how to build them

Five new learning plans, built like the finished chapter `chapters/maths12_ch3`. This guide **supersedes**
`AUTHOR_GUIDE.md` and `MEDIA_GUIDE.md` wherever they differ. All paths are relative to
`/root/maths-learning-plan/Learning-Plan-Maths`. The session scratchpad is
`SC=/tmp/claude-1506/-root-maths-learning-plan/3c54f71a-4fc8-4a1e-93f1-35dfbcb60cd6/scratchpad`.

## The sources, and what each one decides

| Source | Decides |
|---|---|
| The chapter pages, `$SC/pages12_ch<N>/pNN.png` (PDF `textbooks/class12/lemh10<N>.pdf`) | **All content, all questions.** Single source of truth |
| `docs/karan-MD/NCERT_Maths_11-12_LP_Master_Prompt.md` | **Pedagogy** (Sections 2 to 6, 8), the 13 video fields, and in Section 5 (v3) **everything about tools**: how many, categories, flows, UI, feedback, visual design, the 21 fields, quality gates |
| `docs/karan-MD/Interactive Math Tool Design Framework_11&12.pdf` (text: `$SC/toolframework_norm.txt`) | **How a tool is described** (21 fields) |
| `chapters/maths12_ch3/` (content, `LP.md`) | **Reference for the shape and the media.** Read parts of it, not all |
| `chapters/_senior_11_12/dsl.py` | The helpers and their checks |

Printed page of PDF page `p01`: chapter 1 -> 1, chapter 2 -> 18, chapter 4 -> 76, chapter 5 -> 104,
chapter 6 -> 147.

## The owner's decisions (binding)

1. **Textbook questions only**: every solved example, every exercise question and every miscellaneous
   question. Question ids are `eg<n>`, `ex<x.y>.q<n>`, `misc.q<n>`. No diagnostic, MCQ, assertion-reason,
   case, higher-order, exit or test items of your own. The builder rejects them.
2. Class 6-8 layout: teaching topics, each followed by `Questions: ...` topics (a question card and an
   answer card per question), in textbook order.
3. **Every teaching card gets one concept image and one video.** The closing chapter-summary card gets an
   image only.
4. **Every textbook question gets a solution video** and a recorded diagram decision.
5. English. Videos, images, diagrams and tools are **specifications only**; nothing is rendered.
6. Teach only what is in these pages (rationalised or deleted content is not taught; list it).
7. Tools: **two in every teaching module, none in revision** (master prompt Section 5, 3 December 2026), each
   described with the 21 fields.

## Files of a chapter folder `chapters/maths12_ch<N>/content/`

| File | Written by | Holds |
|---|---|---|
| `chapter.py` | planner | `CHAPTER = chapter(...)` |
| `PLAN.md` | planner | the module contract the authors follow |
| `m1.py`, `m2.py`, ... | authors | one `MODULE = module(...)` each, **with all media inline** |
| `tools.py` | tool writer | `TOOLS`, `TRIAGE` |

Chapter constants:

| Ch | folder / chapter_id | chapter_master_id | name (as in the book) | textbook_url |
|---|---|---|---|---|
| 1 | maths12_ch1 / cbse_eng_maths12_ch1 | 1447 | Relations and Functions | https://media.singularity-learn.com/singularity_frontend_assest/textbooks/94f333fa-a766-4fb2-81a8-78f5b27f0c3d.pdf |
| 2 | maths12_ch2 / cbse_eng_maths12_ch2 | 1446 | Inverse Trigonometric Functions | https://media.singularity-learn.com/singularity_frontend_assest/textbooks/12429bd5-b569-4b9d-bb56-f55d33ae5c95.pdf |
| 4 | maths12_ch4 / cbse_eng_maths12_ch4 | 1445 | Determinants | https://media.singularity-learn.com/singularity_frontend_assest/textbooks/bf45536b-5272-43eb-8801-07049c23ca2c.pdf |
| 5 | maths12_ch5 / cbse_eng_maths12_ch5 | 1444 | Continuity and Differentiability | https://media.singularity-learn.com/singularity_frontend_assest/textbooks/85e71a82-83b1-4226-8cae-ae792db390ed.pdf |
| 6 | maths12_ch6 / cbse_eng_maths12_ch6 | 1443 | Application of Derivatives | "" (none on the server) |

All: `grade=12`, `subject_ref_id=184`, `tool_rule="two_per_module"`.

## Role: planner (one per chapter)

Read **every page** of the chapter as images. Write:

* `content/chapter.py`, with every field of `dsl.chapter` (look at `chapters/maths12_ch3/content/chapter.py`):
  `inventory` with `sections` (number, title, printed page), `definitions`, `theorems`, `proofs`, `other`
  (labels you choose; each must later be taught by exactly some card's `refs`; keep them short and unique),
  `examples` (the highest solved-example number) and `exercises` (`{"1.1": 16, ..., "misc": 7}`; count the
  questions **on the page images**, never from text extraction); `deleted`; `prerequisites`; at least 5
  `misconceptions` `(id, wrong idea, counter-example, module id)`; `spaced_review` (textbook question ids only);
  `summary_sheet`; `concept_map`; `unsure`; `book_errata` for misprints you see.
* `content/PLAN.md`: for each module `M1..Mk` its title, short name, sections, printed pages, the exact
  textbook question ids it owns (every id of the chapter exactly once), the inventory labels it must tag,
  its misconception ids, and a note on anything an author must watch (figures, shared instructions, data on
  another page). **At most 45 textbook questions in a module** and one coherent idea range per module. The last
  module is the mixed revision (`revision=True`): the miscellaneous examples and the miscellaneous exercise
  (split it into two revision modules if that exceeds 45). Then an **author chunk table**: groups of
  consecutive modules, each group at most about 45 textbook questions.

Check that `chapter.py` loads: `python3 -B -c "import sys; sys.path.insert(0,'chapters/_senior_11_12'); import runpy; runpy.run_path('chapters/maths12_ch<N>/content/chapter.py')"`.

## Role: author (modules of one chunk)

### Module shape

* **M1 only**: topic `kind="framing"` (one card, role `hook`, the chapter introduction video and image), then a
  topic "What You Already Know" (card role `recall`: the prerequisites, with a short warm-up video and image).
  The module's `recall` questions are added automatically to the first teaching card after it.
* Teaching topics (`kind="teaching"`, with `objective`), each followed by `qtopic(group="Example", ...)` and/or
  `qtopic(group="Exercise 1.1", ...)` for the textbook questions that topic practises. Keep textbook order.
* A "Look Back: <short>" teaching topic (role `reflect`): key ideas, each misconception with a counter-example,
  an "I can" checklist. Its video category is "Concept recap and misconception correction".
* Revision module: teaching topic "Choosing the Right Method", `qtopic("Example", ...)` for the miscellaneous
  examples, `qtopic("Miscellaneous Exercise", ...)`, and (last module of the chapter) a `kind="summary"` topic
  "Chapter Summary" with the summary sheet and concept map as text.
* `progression` needs all ten stages; "Practise" and "Challenge" refer to textbook questions only.

### Cards

Student-facing prose for ages 16 to 18, full Class 12 depth, short sentences. Cover **every** definition,
theorem, proof, derivation, note and remark of your pages, with reasons, and tag the `refs` labels from
`PLAN.md`. Follow Hook, Recall, Explore, Understand, Formalise, Derive and Prove, Apply, Practise, Challenge,
Reflect. Explore before the formal statement; state results explicitly. Include at least one partly worked
example per module (`teaching_example`, with numbers of your own). The textbook's solved examples belong in
Questions topics, not in teaching cards. A `predict` block that ends "... Check: answer" is split so the prompt
never shows its answer; never put the answer in the prompt itself.

### Questions

* **Transcribe exactly** from the page images: every number, sign, option, part and shared instruction (put the
  shared instruction and shared data into every question it governs). Parts on their own lines as (i), (ii);
  MCQ options on their own lines as (A) to (D).
* `steps` is a full board-style solution with reasons; `answer` the final result. Solve each yourself; there is
  no answer key. For solved examples follow the book's method. A misprint: use the correct value and report it.
* Exercise and miscellaneous questions get `assign`: about 20% `a`, 45% `b` (2 to 4 progressive `hints` that do
  not give the answer, and `errors` with feedback), 35% `c`.
* `verify`: sympy boolean expressions that check **your stated answer against the question's data** (see
  `AUTHOR_GUIDE.md`). Names `a`...`z` are plain symbols (**`e` is a symbol: use `E` or `exp`** for Euler's
  number); `i_` imaginary unit; `diff`, `integrate`, `limit`, `solve`, trig and `log` (natural) come from
  sympy; `M` = Matrix, `R` = Rational, `eq(left, right)`. Every computational item needs one; for a proof check
  an instance.
* **Every** question gets `video=video(...)`.
* Every question gets a row in `module(diagram_decisions={qid: (question side, solution side, "REASON: why")})`
  with `required` / `optional` / `none`, following `docs/karan-MD/diagram_identification_prompt (1).md`
  sections 3 to 5, and the matching `q_diagram=` / `s_diagram=` `diagram(...)` when not `none`. A question that
  refers to a figure, graphs to be read or drawn, and answers that are drawings need figures; algebra, tables
  and determinants are LaTeX. A question figure shows only what is given.

### Videos (13 fields; `video(...)`)

* Ids `C<ch>-V<module><nn>`: card videos nn 01 to 49, question videos 51 to 99.
* Card videos 2 to 5 minutes, one idea, only that card's content; never re-teach another card or video.
* Question videos 2 to 4 minutes, category "Solved examples and problem-solving methods",
  `examples=["Example 3"]` / `["Exercise 5.2 Q4"]` / `["Miscellaneous Exercise Q3"]`. **Open by posing the
  question and pausing so the student tries it.** Solve exactly the written solution, with the full data on the
  board. **Never say or show a result before the pause that asks for it; the final answer comes after the last
  pause.** The pause asks for something not yet on screen.
* Scenes with timestamps from 0:00 to the stated length (said, shown; tablet-ink board, no paragraphs on
  screen); at least one pause, about one every 2 to 3 minutes, with time, prompt, expected answer.
* 2 or 3 auto-gradable post-video questions: new small variations, solved correctly, **not answered inside the
  video**, not equal to any textbook question, not repeated within the module.

### Concept images (`concept_image(...)` in `concept(diagrams=[...])`)

One figure that carries that card's mathematics (a graph, a mapping diagram, an arrow diagram, a structure).
`spec` exact enough to draw without seeing it; `labels` = the **complete** list of visible text, plain text, no
LaTeX, negative numbers with the minus sign U+2212; `context` the maths recomputed; `checks`. Colours: first
`#0072B2`, second `#E69F00`, answer `#009E73`, negative `#D55E00`, focus `#CC79A7`, construction `#6B7280`, ink
`#2B2B2B`. White background, 16:9, no people or decoration. Never give away what a predict or explore card asks.

### Text rules (the builder checks them)

All maths in inline LaTeX between single dollar signs, raw strings `r"..."`; no `$$`; no unicode maths outside
image `labels`; matrices `bmatrix`, determinants `vmatrix`, one `$...$` span per equation. No em or en dash.
Never "NCERT", "CBSE", "textbook" or "page 12" in anything a student sees or that is drawn; no figure numbers.
Cosecant is `\operatorname{cosec}` (`\cosec` does not render). The shared checker also rejects `\limits`,
`\leftrightarrow` (use `\Leftrightarrow`), `\textbf`, `\cosh`, `\sinh`, `\neg`, `\simeq`. Piecewise functions:
`\begin{cases} ... \end{cases}` inside one `$...$` span. Greek `\varepsilon` is fine.
Inside a raw string `\n` is two literal characters: close the raw string and add a normal `"\n"`.

### Check

```bash
cd /root/maths-learning-plan/Learning-Plan-Maths
python3 -B chapters/_senior_11_12/build.py chapters/maths12_ch<N> --only m1.py,m2.py --json $SC/<yours>/draft.json
cd $SC/katex && node check.js $SC/<yours>/draft.json
```

`--only` loads just your files. Finish only when it prints `all checks passed` and KaTeX shows 0 failing
(warnings about the option label "(B)" beside a matrix B are false alarms). Write each module file and check it
before starting the next. Then re-read your question statements against the page images once more.

## Role: reviewer

Independent: do not trust the writer; the sympy checks only prove an answer fits the numbers as typed. In this
order: (1) every question against the page image (number, sign, option, part, shared instruction, none missing);
(2) solve each yourself before reading the solution: answer, steps, hints, error feedback; (3) cards:
definitions, theorems, conditions, nothing missing from the pages, nothing overstated, nothing outside the
pages presented as part of the chapter; (4) videos: data and numbers match, nothing revealed before its pause,
post-checks correct; concept images and diagram decisions correct. Fix with small edits, rebuild with `--only`,
run KaTeX. Report only real findings, one line each.

## Role: tool writer

Follow **Section 5 of the master prompt** (all of it) and `chapters/_senior_11_12/TOOL_GUIDE.md`. Write
`content/tools.py` (`TOOLS = {card name: tool(...)}`, `TRIAGE`) with ids `M12-CH0<N>-T01...`. Two tools in every
teaching module, none in revision; ids already published are never renumbered, new tools take the next numbers.
A tool sits **before** the card that states the result it lets the student discover where possible. Add one explore
line on the home card that names the tool. Verify every default, example and acceptance rule with sympy, and make
sure no default or challenge case duplicates a textbook question. TRIAGE covers every section; each tool has a row
"Yes (Tool n)". Then run the full `--check` build and KaTeX.

## Report (every role)

Short: files written, counts, build and KaTeX result as printed, book misprints, anything you are unsure of.
No file contents.
