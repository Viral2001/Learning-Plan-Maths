# Class 12, Chapter 3: Matrices

On **staging** as `cbse_eng_maths12_ch3_v3`, chapter id 1442, active since 7 December 2026 (earlier versions are archived).
Built to `docs/karan-MD/NCERT_Maths_11-12_LP_Master_Prompt.md`, with media counts matched to the latest Class 6-8 chapters.

## What is in the plan

| Item | Count |
|---|---|
| Modules / topics / cards | 7 / 63 / 223 |
| Solved examples | 25 of 25 |
| Exercise 3.1 to 3.4 and Miscellaneous questions | 56 of 56 (worked solution 12, guided 25, independent 19) |
| Concept image slots (every teaching card) | 61 |
| Video slots (teaching cards only) | 59 |
| Tool specs / question diagram slots | 11 / 0 |

Files: `LP.md` (full design document), `cbse_eng_maths12_ch3.json` (uploaded plan), `content/` (source).

## Media added in version 2

- Every teaching card has a concept image and a video; the closing summary has an image only.
- The plan holds textbook questions only, so there are no other question items.
- Diagram slots follow the Class 5-8 identification rules: only where a figure is needed; every textbook question has a recorded decision (`content/media_m*.py`).
- Videos use the master prompt's 13 fields, not the Class 6-8 Keeko scripts, so the Class 6-8 video pipeline cannot render them as they are.
- The new media were reviewed separately: no maths errors; answers revealed before pauses and incomplete older solution videos were fixed.
- Version 2 also fixes a case study in module 3 that showed a literal backslash-n, and the concept map, which wrongly said scalar multiples need matrices of the same order.
- About 214 minutes of video are specified. Estimated learning time in the plan is unchanged at 19.7 hours; it was not recalculated after the solution videos were removed.

## Tools: 11 in all = 8 earlier tools kept + 3 new tools from the Interactive Math Tool Design Framework (2 December)

The framework allocates **3 tools to Matrices** in its own worked example. Each is written to its 21-field template, with a different category and action; order, types, equality, addition and scalar multiples have no tool (low difficulty: videos, worked examples, practice).

| Tool | Category | Card | Why a tool |
|---|---|---|---|
| M12-CH03-T01 Matrix Multiplication Comparison Lab | Cat. 11 Comparison and Analysis | When Are Both AB and BA Defined? | Highest misconception density: row-by-column, compatibility, AB against BA, zero products |
| M12-CH03-T02 Transpose, Reversal and Symmetric Split | Cat. 10 Proof Exploration | Why the Order Reverses in a Product (also used on Theorem 2) | Flip, the reversal law, and the unique symmetric plus skew split |
| M12-CH03-T03 Invertible Matrices on the Unit Square | Cat. 5 Geometric Manipulation | Invertible Matrices and the Inverse | Undoing a matrix; why a flat one cannot be undone (area readout is a labelled preview, not assessed) |

Left out on purpose: the framework's unit-square composition panel inside Tool 1, because these pages give no geometric reading of products and Tool 3 already carries the unit square. The triage table for every section is in `LP.md`.


The 8 earlier tools are exactly as they were (same ids and specs). Each new tool sits on a card that has no other tool, because no live plan carries two tools on one card. Where an earlier tool and a new one cover similar ground (for example the earlier Transpose Builder and the new Transpose, Reversal and Symmetric Split lab) they are on different, neighbouring cards.

## Solution videos removed (7 December)

On the owner's instruction, textbook questions and their solutions carry no video: all 81 solution videos of this chapter were taken out. Nothing else changed: question and answer text, images, diagrams, tools and teaching-card videos are as before. The removed video specifications are still in `content/` (`question_videos=False` in `content/chapter.py` leaves them out of the plan).

## Not done yet

- No video, tool or diagram has been made. All are written specs with empty slots. Tool urls are reserved paths that do not exist yet.
- The plan has not been looked at inside the app. Maths was only checked to parse with KaTeX; wide 3 x 4 matrices and long matrix chains should be checked on a phone.
- The repo validator was skipped, with approval, for this one upload. It cannot pass: video slots have no Class 6-8 style scripts, and its other failing rules are written for Classes 6 to 10.

## How it was checked

- 308 sympy checks on the answers, all passing; structure, upload preflight and LaTeX checks clean (the only warnings are the option label "(B)" beside a matrix named B).
- Two independent reviews compared the book questions with the page images and re-solved them: no wrong numbers and no wrong final answers. They fixed slips in tool specs, one overstated claim about inverses, a diagram that gave away an exercise answer, and video pause times.
- There is no printed answer key in the supplied PDF, so answers were not compared with one.
- Server read-back: identical to the file apart from `grade` and an activation flag the server adds. The stored grade is 85, the internal grade id. It was shown as 12 for a while through a database edit; on 8 December it was put back to 85 on the owner's instruction so the chapter can be fetched on staging (`_db_fixes/2026-12-08_grade_back_to_internal_ids_before.json` has the undo). Do not change it to 12 again.

## Please confirm

- Elementary row operations are not in these pages, so they are not taught.
- Added beyond the chapter text: reasons for the transpose properties, for IA = AI = A and for diagonal matrices commuting, a two sided check in Theorem 4, the induction principle used by Example 23, and some items marked "Extension".
- Estimated learning time is 19.7 hours; the per-module minutes are a judgement, not a measured figure.

## Slips in the book (the plan uses the corrected value)

- Page 47: part labels and a stray plus sign in the scalar multiplication proof.
- Page 66: Q' shows 5/3; it is 5/2.
- Page 69: the proof of Theorem 4 starts "(AB)(AB)^-1 = 1"; it is I.
- Page 70, Example 23: row 2, column 1 of the product has a plus sign where it must be minus.

## Open points from the writers

- The sample matrix B on pages 36 to 37 has the entry 2 + i although the note limits entries to real values.
- Exercise 3.1 Q6(ii) has two solutions; both are given.
- Miscellaneous Q10: options (A) and (C) are also literally true for a square zero matrix; the key (B) is the intended one.

## Textbook questions only (2 December)

On the owner's instruction the plan holds **textbook questions only**: every solved example, every exercise question and every miscellaneous exercise question, each with its question card and answer card. The questions this plan had written itself are removed (diagnostic check, MCQ, assertion-reason, case-based, higher order, exit check and chapter test items), with their topics, diagram decisions and the chapter test blueprint. The teaching cards, videos, tools and concept images are unchanged. Still in the plan, as teaching scaffolding rather than question cards: the recall questions at the start of each module, the partly worked examples and predict prompts inside teaching cards, the pause and post-video questions inside video specs, and each tool's challenge tiers.
