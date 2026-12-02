# Rewriting the tools of a Class 11 or 12 plan to the Interactive Math Tool Design Framework

The user supplied `docs/karan-MD/Interactive Math Tool Design Framework.pdf` (89 pages). It decides **how many
tools a chapter gets** and **how each tool is described**. The old 15-field tool specs in these plans did
not follow it and have been removed from the module files (the builder now reports 0 tools). You write the
replacement tools: nothing is built, each tool is a specification of a placeholder.

All paths are relative to `/root/maths-learning-plan/Learning-Plan-Maths`.

## Read first, in this order

1. The framework text, already extracted and cleaned (the PDF itself is the original):
   `/tmp/claude-1506/-root-maths-learning-plan/3c54f71a-4fc8-4a1e-93f1-35dfbcb60cd6/scratchpad/toolframework_norm.txt`
   Lines 51 to 72 (the 15 tool categories and the decision filter), 73 to 82 (colours, notation, layout), 83 to 106
   (controls, feedback architecture, the 7 UI patterns, the 5 interaction flows, age-appropriate design),
   107 to 130 (triage gates A to C, combine or separate, the 21-field template, five example descriptions),
   131 to 152 (worked chapters: **Demonstration 1 is Matrices**), 153 to 165 (17 anti-patterns, the 10-gate
   pre-development checklist). Read all of it; your spec is judged against it.
2. `chapters/_senior_11_12/dsl.py`, the function `tool(...)`: the 21 fields, with the checks the builder enforces.
3. `chapters/<folder>/content/m*.py` (cards, videos, questions) and `media_m*.py` (concept images and videos):
   what each card teaches, so each tool sits at the right point and never repeats a card or gives away a
   question. Book page images are listed in your task message.
4. The old tool specs, for ideas only (they follow another template and the wrong count):
   `/tmp/claude-1506/-root-maths-learning-plan/3c54f71a-4fc8-4a1e-93f1-35dfbcb60cd6/scratchpad/old_tools_class11.md`
   and `old_tools_class12.md`.

## What you write

One new file, `chapters/<folder>/content/tools.py`:

```python
# -*- coding: utf-8 -*-
from dsl import tool

TOOLS = {
    "<exact teaching card name the tool sits on>": tool(tid="M12-CH03-T01", name=..., ...),   # all 21 fields
}
TRIAGE = [   # the framework's 7-column chapter-to-tool table, minus the section reference column folded into "Concept"
    ("<NCERT concept, sections and pages>", "Low | Medium | High", "<student learning need>",
     "<concrete student action; Cat. n or N/A>", "Yes (Tool n) | Merge into Tool n | No", "<reason from gates A to C>"),
]
```

`TRIAGE` must cover **every** section and subsection of the chapter, so the reader sees why each one has a
tool, merges into one, or goes to videos and worked examples. Every tool needs a row that says
`Yes (Tool n)`. A tool is homed on **one** card (`TOOLS` key); other cards may send the student back to it:
list their names in `also_used_on` and edit those cards' text to say so.

You may also edit `m*.py` and `media_m*.py` **only** to fix references to tools that no longer exist or have
changed: card text such as "Use the tool", a video that says "now go to the tool", the module `progression`
tables, a concept image that shows a removed tool. Do not change maths, questions or solutions. Report every
such edit.

## Hard rules (from the framework; the builder checks most of them)

* **Fields.** All 21, deterministic, no filler. Name 6 words or fewer. Objective starts with a constructive verb.
  Experience is 2 or 3 sentences, the "aha" the student discovers by acting.
* **One concept per tool**: one core idea or one tightly coupled contrast pair (anti-pattern 8). Distinct
  category and cognitive verb from the sibling tools of the chapter (anti-pattern 9).
* **Budget**: at most 4 visible primary controls per phase, at most 3 linked representations at once, at
  least 65% of the viewport is the live canvas, no slider walls (a slider needs a visible critical value or a
  snap), no more than 3 concurrent sliders.
* **Phases** (Tab 1 Explore, Tab 2 Investigate, Tab 3 Challenge, or the flow's own stages): each prompt is a
  single imperative sentence of 15 words or fewer. Explore feedback is immediate; the challenge is delayed:
  the student commits, presses Test, and sees the consequence of their own input.
* **Feedback is interpretive** (field 16): show the mathematical consequence of what the student did,
  never "Wrong". Cover: parameter change, correct move, incorrect move, invalid build, relationship reached,
  stuck. Three hint tiers: 1 visual spotlight (pulses the relevant feature), 2 conceptual nudge (a question),
  3 worked micro-step (one step, the student finishes). Tier 1 must not spoil the answer.
* **Challenge** (field 18): exactly three tiers, Canonical, Boundary or misconception, Inverse or synthesis,
  each with exact acceptance logic (what values, what tolerance, what counts as done).
* **Edge cases** (field 14): every singularity and boundary the maths has: undefined products, mismatched
  orders, singular matrices, zero, division by zero, the point at the origin, and so on, each with the exact rule.
  Use exact integers and fractions; no floating-point acceptance unless a tolerance is stated.
* **Visual tokens** (field 21): colours cobalt `#1D4ED8` primary object, magenta `#BE185D` derived or contrasting
  object, teal `#0F766E` auxiliary construction, amber `#B45309` critical or invariant, slate `#94A3B8`
  reference grid and ghost baseline; never colour alone (add dash style and a direct text label); contrast
  at least 4.5:1 for text and 3:1 for graphics; touch targets at least 44 by 44 px; animation only functional,
  150 to 250 ms; 1:1 aspect ratio on any coordinate plane; KaTeX for all maths; tabular numerals; load under
  1.5 s; silent; full keyboard operation; Undo and Reset always visible.
* **No** badges, points, stars, confetti, leaderboards, mascots, cartoons, sound. No instruction paragraphs.
* **No textbook branding** in any field: never write "NCERT", "CBSE", "textbook" or "page 12" ("pages 50 to 61"
  is fine in `reference`).
* **Do not give away what a card asks the student to find** (read the card's predict and explore blocks and
  the Starting Check, exit and test questions) and **do not duplicate a question**: the tool's default
  values and challenge cases must differ from every question of the chapter.
* **Stay inside the chapter's pages.** Anything beyond them (a preview, a connection to a later chapter) must be
  labelled as such in the tool and must not be assessed.
* **Maths in all fields is inline LaTeX between single dollar signs, raw strings**; no unicode maths; no em or en dash.

## Verify

Check every default state, example, challenge acceptance case and edge case with sympy (exact arithmetic),
and write down what you checked. Then:

```bash
cd /root/maths-learning-plan/Learning-Plan-Maths
python3 -B chapters/_senior_11_12/build.py chapters/<folder> --check --json <scratch>/draft.json
cd <scratchpad>/katex && node check.js <scratch>/draft.json
```

Both must be clean (the "(B)" label warnings are false alarms). Upload nothing, do not run the build without
`--check`.

## Report (your final message)

The tools (id, name, category, UI pattern, flow, card); the triage decisions in one line each; the edits you
made to other files; what you verified with sympy; anything in the framework you could not satisfy or any
judgement call; anything wrong you noticed in the existing lesson. Short, no file contents.
