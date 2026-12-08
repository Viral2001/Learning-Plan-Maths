# Authoring guide: Class 11 and 12 learning plans

> **7 December 2026, supersedes anything below about solution videos:** textbook questions and their solutions carry
> **no video** (`question_videos=False`, the default). Videos belong to teaching cards only. Plans built before this
> that still carry solution videos set `question_videos=True` in `chapter.py` (only Class 11 Chapter 4).

You write Python content files. A shared builder turns them into the upload JSON and the design
document. Read these first, in this order:

1. `docs/karan-MD/NCERT_Maths_11-12_LP_Master_Prompt.md` : the user's master prompt. It is binding:
   pedagogy (Section 3), the 13 video fields (Section 4), the 15 tool fields (Section 5), practice
   rules (Section 6), quality rules (Section 8).
2. This guide.
3. `chapters/_senior_11_12/dsl.py` : the exact fields of every helper.
4. `chapters/<folder>/content/chapter.py` : chapter facts, inventory labels, misconception ids.
   Do not edit it. If you think something in it is wrong, say so in your report.
5. The chapter itself, as page images (read every page of your range, and its neighbours when an
   exercise or a definition spills over). The paths are in your task message.

All paths are relative to `/root/maths-learning-plan/Learning-Plan-Maths`.

> **2 December 2026, supersedes everything below about extra questions.** The plans hold **textbook questions only**:
> every solved example, exercise question and miscellaneous question of the chapter (ids `eg*`, `ex*.q*`, `misc.q*`),
> nothing else. Do not write diagnostic, challenge (MCQ, assertion-reason, case, higher order), exit-check or
> chapter-test items; the builder fails on any other question id, and `chapter.py` has no test blueprint. The recall
> questions on a module's first card, the partly worked examples inside cards, video pauses and post-video checks and
> the tools' challenge tiers stay: they are teaching scaffolding, not question cards.

User decisions already taken: English; videos, tools and diagrams are **specs only** (nothing
rendered, coded or drawn); students see the **Class 6-8 layout** (concept topics, each followed by
"Questions: ..." topics with a question card and an answer card per question); build straight
through, no review stop. Deleted content = anything not in these pages; do not teach it.

## What you produce

One file per module: `chapters/<folder>/content/m<N>.py`, each starting

```python
# -*- coding: utf-8 -*-
from dsl import module, topic, qtopic, concept, q, video, tool, diagram

MODULE = module(mid="M2", title=..., short=..., ...)
```

Every string with maths is a raw string `r"..."`. Plain Python only; you may define variables for
long pieces (videos, tools, questions) above `MODULE`. Do not create other files in the repo. Scratch
files go in your own subfolder of the session scratchpad.

## Topic order inside a module

```
(M1 only) topic kind="framing"  : chapter opening, one concept (role "hook") with the chapter intro video
(M1 only) topic "What You Already Know" (role "recall") -> qtopic "Starting Check" (the 5 diag items)
topic (teaching)  -> qtopic "Example" -> qtopic "Exercise S"        (only the groups this topic practises)
topic (teaching)  -> qtopic ...
...
qtopic "Challenge on <short>"   : 3 mcq, 1 assertion-reason, 1 case study, 1+ HOTS
topic "Look Back: <short>"      : role "reflect"; key ideas, misconceptions with counter-examples, "I can" checklist
qtopic "Exit Check on <short>"  : 2 or 3 exit items, with exit_reveals
```

A qtopic must come after a teaching topic (or after another qtopic). The final revision module
(`revision=True`) is instead: teaching topic "Choosing the Right Method" -> qtopic "Example" (the
miscellaneous examples) -> qtopic "Miscellaneous Exercise" -> qtopic "Chapter Test" ->
topic kind="summary" "Chapter Summary" (summary sheet and concept map as text).

The module's `recall` questions are added automatically to the top of its first teaching card, so do
not repeat them in your own cards.

## Teaching cards (concept)

* Student-facing prose, ages 16 to 18, full Class 11/12 depth, short sentences, plain English.
* Cover **every** definition, property, formula, proof, derivation, note and remark in your pages.
  State definitions as the chapter states them, then give a plain-language meaning. Give every step
  of every proof with its reason. Tag the card's `refs` with the exact labels from `chapter.py`
  inventory (your task message says which labels are yours). The build fails if a label is untaught.
* Follow Hook, Recall, Explore, Understand, Formalise, Derive and Prove, Apply, Practise, Challenge,
  Reflect through the module (`role=`). Explore before formal statement; state formal results
  explicitly.
* The chapter's numbered solved examples belong in Questions topics, **not** in teaching cards.
  Teaching cards may carry your own small examples, including at least one partly worked example per
  module (`teaching_example` block) where the student completes the missing steps.
* Every card with an `objective` gets an objective that starts with a verb (State, Explain, Compute,
  Prove, ...). Objectives must not repeat each other.
* Block kinds are listed in `dsl.BLOCK_KINDS`. Write each block as readable text; use `\n` for lines.

## Text rules (the build checks them)

* All maths inside single dollar signs: `$z = a + ib$`. No `$$`, no unicode maths (×, −, ², √) :
  use `\times`, `-`, `^2`, `\sqrt{}`. Matrices: `$\begin{bmatrix}1 & 2\\3 & 4\end{bmatrix}$` (one
  `$...$` span per matrix equation, no line break inside a span). Transpose: `$A'$`. Conjugate:
  `\overline{z}`. Real part: `$\text{Re}\,z$`. Rupee sign outside the dollars: `₹$30{,}000$`.
* No em dash or en dash anywhere. Use a comma, a colon, brackets or the word "to".
* Never write "NCERT", "CBSE", "textbook" or "page 12" in anything a student sees (cards, questions,
  answers, titles, tool and diagram text). Say "this chapter". `pages=` fields are internal and fine.
* Do not cite figure numbers in student text.

## Questions

* Ids: `eg7` (Example 7), `ex4.1.q3`, `misc.q2`, `diag.q1`, `m2.mcq1`, `m2.ar`, `m2.case`,
  `m2.hots`, `m2.exit1`, `test.q4`.
* **Transcribe book questions exactly** from the page images: every number, sign, option and part.
  Include a shared instruction ("Express in the form $a + ib$", "Choose the correct answer") in each
  question it governs, and any shared data ("Assume X, Y, ... are matrices of order ...") too. Parts
  on their own lines as (i), (ii). MCQ options on their own lines as (A) to (D).
* `steps` is the full board-style solution with reasons; `answer` the final result. Solve every
  question yourself; never copy the printed answer without checking. For solved examples follow the
  chapter's method. If the chapter has a misprint, use the correct value and report it.
* Assignment of exercise and miscellaneous questions: about 20% `a` (a video: pick one
  representative of each question type), 45% `b` (guided: 2 to 4 progressive `hints` that do not
  give the answer away, and `errors`: likely wrong responses with feedback), 35% `c`.
* `verify`: python boolean expressions, evaluated with `from sympy import *`, symbols
  `a b c d e f g h k l m n p q r s t u v w x y z theta alpha beta gamma`, `i_` = imaginary unit,
  `M` = Matrix, `R` = Rational, `eq(left, right)` = equality after simplification (numbers or
  matrices). `E`, `I`, `S`, `N`, `O` keep their sympy meanings. Check the **answer you state**
  against the data of the question, e.g. `eq((1 - i_)**4, -4)` or
  `eq(M([[1,2],[3,4]]) * M([[0],[1]]), M([[2],[4]]))`. Every computational book item needs one; for
  proofs, check an instance. Add them to your own items (mcq, case, test, ...) too.
* Per module (not the revision module): 3 `mcq`, 1 `ar`, 1 `case` (a real-life context with 4 or 5
  linked sub-parts on their own lines as (i) to (v)), 1+ `hots` (mark JEE-level ones "Extension:" at
  the start), 2 or 3 `exit`. Mark case, applied and assertion-reason items `competency=True`.
  Assertion-reason uses the standard four options (A) both true and R explains A, (B) both true, R
  does not explain A, (C) A true, R false, (D) A false, R true.

## Videos

Ids `C<chapter>-V<module><two digits>`, e.g. `C4-V201`. One coherent idea per video, 4 to 8 minutes,
never over 12; question videos (assign a) 2 to 4 minutes. A pause about every 2 to 3 minutes.
Scenes carry timestamps with what is said and what is shown (tablet-ink board style, narration over
visuals, no paragraphs on screen). Concept videos name the chapter examples they demonstrate in
`examples` as "Example 3" (or "none: concept only"). 2 or 3 auto-gradable post-video questions with
answers. Do not repeat one explanation across videos. Do not make a video for every small definition.

## Tools

Ids `C<chapter>-T<module><two digits>`. Usually 1 per module, 2 where the module is large; only where
the student's own action shows something a video or a static figure cannot. The student must act.
Representations stay linked. State exact maths and edge cases (undefined values, order mismatch, ...).
Fill all 15 fields concretely enough for a developer to build it without asking questions.

## Diagrams (slots only)

`diagram(...)` on a concept (`diagrams=[...]`), or `q_diagram=` / `s_diagram=` on a question, only
where a figure is really needed (a plane with points, an arrow showing row times column, ...). A
matrix or a table is LaTeX text, not a figure. A question figure shows only what is given; a solution
figure shows the finished state. Specify every label, coordinate and value.

## Check your work

```bash
cd /root/maths-learning-plan/Learning-Plan-Maths
python3 -B chapters/_senior_11_12/build.py chapters/<folder> --only m2.py,m3.py --json <scratch>/draft.json
cd <session scratchpad>/katex && node check.js <scratch>/draft.json      # every maths span must render
```

`--only` loads just your files (other people may be writing other modules at the same time) and skips
whole-chapter counts. Without the other modules, a "misconception names unknown module" message is
not possible in partial mode. Finish only when the build prints `all checks passed` and the KaTeX
check reports 0 failing. Then re-read your question statements against the page images once more.

## Your report (your final message)

Short, plain: files written; counts (teaching cards, questions, videos, tools, diagrams); build and
KaTeX result as printed; book misprints or ambiguities found (page, what, what you did); anything you
are unsure about. Do not paste file contents.
