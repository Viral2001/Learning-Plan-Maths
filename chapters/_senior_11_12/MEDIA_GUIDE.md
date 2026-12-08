# Adding the pipeline media to a Class 11 or 12 plan

> **7 December 2026, supersedes anything below about solution videos:** textbook questions and their solutions carry
> **no video** (`question_videos=False`, the default). Videos belong to teaching cards only. Plans built before this
> that still carry solution videos set `question_videos=True` in `chapter.py` (only Class 11 Chapter 4).

The lesson text, questions and solutions of these two chapters are written and independently
reviewed, and version 1 is live. The user pointed out that the media do not follow the pipeline used
in the latest Class 6-8 maths plans. Your job is to add the missing media **specifications** (empty
slots: nothing is rendered or drawn). Do not change lesson text, questions or solutions.

## The user's decisions

1. **Every teaching card gets one concept image and one video** (the closing "Chapter Summary" card:
   image only).
2. **Every book question gets a solution video**: solved examples, exercise questions and
   Miscellaneous questions (ids `eg*`, `ex*.q*`, `misc.q*`). Your own practice items (diag, mcq, ar,
   case, hots, exit, test) get **no** video.
3. Videos keep the **13 fields of the user's master prompt** (Section 4), no mascot.
4. Diagram slots follow the diagram identification rules: only where a question or solution needs a
   figure.

All paths are relative to `/root/maths-learning-plan/Learning-Plan-Maths`.

## Read first

* `chapters/_senior_11_12/dsl.py` : `video(...)`, `concept_image(...)`, `diagram(...)`.
* `docs/karan-MD/NCERT_Maths_11-12_LP_Master_Prompt.md` Section 4 (video rules).
* `docs/karan-MD/diagram_identification_prompt (1).md`, sections 3 to 5 (when a figure is required,
  optional or none; what may be inside it).
* `chapter_template/MEDIA_BRIEF.md.template`, section 2 (how an image is specified).
* Your module files `chapters/<folder>/content/m<N>.py` : the cards, questions and the videos that
  already exist.
* The chapter page images when you need to check a number (paths in your task message).

## What you write

One new file per module, `chapters/<folder>/content/media_m<N>.py`, and nothing else in the repo:

```python
# -*- coding: utf-8 -*-
from dsl import video, concept_image, diagram

MEDIA = dict(
    cards={
        "<exact card name>": dict(image=concept_image(...), video=video(...)),  # give only what is missing
    },
    questions={
        "ex3.2.q4": dict(video=video(...)),                     # plus q_diagram= / s_diagram= if needed
    },
    diagrams={                                                  # EVERY question item of the module
        "ex3.2.q4": ("none", "none", "LATEX_TABLE: matrices are typeset as text"),   # (question side, solution side, why)
    },
    replace_videos={},                                          # only if an existing video must be re-scoped
)
```

A card that already has a video keeps it: give it only an image. A card whose old figure has no
`labels` list needs a `concept_image` restating that figure (same content, with `labels` and
`context`). The build fails and names every gap, so run it often.

## Video ids and lengths

* New card videos: `C<chapter>-V<module><nn>` with nn from 21 (module 3 of chapter 4: `C4-V321`).
* New question videos: nn from 51 (`C3-V451`).
* Card videos: 2 to 5 minutes, one idea, only that card's content. Never re-teach another card's or
  an existing video's explanation: say what was shown before and move on. A "Look Back" card gets a
  "Concept recap and misconception correction" video. The chapter's recall or prerequisite card gets
  a short warm-up video that does **not** answer the Starting Check questions.
* Question videos: 2 to 4 minutes, category "Solved examples and problem-solving methods". The video
  solves **that** question with exactly the data, method and final answer of its written solution in
  the module file. It opens by posing the question and a pause for the student to try first. Say why
  each step works. Do not reveal the answer before the last pause.
* All 13 fields: scenes with timestamps that run from 0:00 to the stated length, narration (said) and
  board (shown, tablet-ink style, no paragraphs on screen); equations; examples (`["Example 3"]` or
  `["Exercise 3.2 Q4"]` or `["none: concept only"]`); at least one pause (about one every 2 to 3
  minutes) with time, prompt and expected answer; key takeaway; 2 or 3 auto-gradable post-video
  questions with answers (new small variations, solved correctly); a 2 to 4 sentence summary.
* Do not give the same post-video question twice in a module.

## Concept images

One figure that carries that card's mathematics: a diagram that makes a step visible (a grid with the
row and column highlighted, arrows from entry to entry, points on the Argand plane, a cycle of powers,
a flow of a proof, a concept map for recap cards). Not decoration, no people or mascots.

* `spec`: so exact that someone who never saw it could draw it (positions, every value, colours by
  role: first `#0072B2`, second `#E69F00`, positive/answer `#009E73`, negative `#D55E00`, focus
  `#CC79A7`, construction `#6B7280`, ink `#2B2B2B`, white background, 16:9).
* `labels`: the **complete** list of visible text, short, plain text (no LaTeX, no `$`); write
  negative numbers with the minus sign `−` (U+2212). Nothing else may appear in the picture.
* `context`: the maths behind the numbers, recomputed. `checks`: facts the drawing must satisfy.
* A picture on a "predict" or "explore" card must not give away what the card asks the student to find.

## Diagrams on questions

Decide the question side and the solution side separately for **every** question item (including your
own practice and test items) by the rules in the identification document: `required`, `optional` or
`none`, with the reason code and a few words. Matrices, tables and algebra are LaTeX text, not
figures. Figures are for: points and loci on the Argand plane or coordinate plane, geometric
relations, graphs, and answers that are themselves a drawing. When `required` or `optional`, write
the `diagram(...)` with `reason`, `reason_codes`, `diagram_type`, `labels` (visible text) and the
exact `spec`. A question figure shows only what is given; a solution figure shows the finished state.
Be strict: most items are `none`.

## Text rules (the build checks them)

All maths in narration, board text, prompts and answers is inline LaTeX between single dollar signs,
raw strings. No unicode maths outside image `labels`. No em or en dash anywhere. Never write "NCERT",
"CBSE", "textbook" or "page 12" in anything a student sees or that is drawn.

## Check

```bash
cd /root/maths-learning-plan/Learning-Plan-Maths
python3 -B chapters/_senior_11_12/build.py chapters/<folder> --only m1.py,m2.py --json <scratch>/draft.json
cd <session scratchpad>/katex && node check.js <scratch>/draft.json
```

`--only` loads just your modules (others are being written at the same time). Finish only when it
prints `all checks passed` and KaTeX shows 0 failing. Then verify the numbers inside your videos and
pictures with sympy (products, sums, moduli, powers): the build does not check them.

## Report (your final message)

Files written; counts (concept images, card videos, question videos, diagram slots by side); build
and KaTeX result; anything you noticed that is wrong in the existing lesson content (do not fix it,
report it); anything you are unsure about. Short, no file contents.
