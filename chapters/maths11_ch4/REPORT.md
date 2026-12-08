# Class 11, Chapter 4: Complex Numbers and Quadratic Equations

On **staging** as `cbse_eng_maths11_ch4_v2`, chapter id 1441, active since 30 November 2026 (version 1 is archived).
Built to `docs/karan-MD/NCERT_Maths_11-12_LP_Master_Prompt.md`, with media counts matched to the latest Class 6-8 chapters.

## What is in the plan

| Item | Count |
|---|---|
| Modules / topics / cards | 6 / 33 / 115 |
| Solved examples | 8 of 8 |
| Exercise 4.1 and Miscellaneous questions | 28 of 28 (video 6, guided 12, independent 10) |
| Concept image slots (every teaching card) | 43 |
| Video slots: teaching cards / book question solutions | 42 / 36 |
| Tool specs / question diagram slots | 7 / 0 |

Files: `LP.md` (full design document), `cbse_eng_maths11_ch4.json` (uploaded plan), `content/` (source).

## Media added in version 2

- Every teaching card has a concept image and a video; the closing summary has an image only.
- Every solved example, exercise and Miscellaneous question has a solution video. The plan holds textbook questions only, so there are no other question items.
- Diagram slots follow the Class 5-8 identification rules: only where a figure is needed; every textbook question has a recorded decision (`content/media_m*.py`).
- Videos use the master prompt's 13 fields, not the Class 6-8 Keeko scripts, so the Class 6-8 video pipeline cannot render them as they are.
- The new media were reviewed separately: no maths errors; answers revealed before pauses and incomplete older solution videos were fixed.
- About 274 minutes of video are specified. The plan's estimated learning time was not recalculated for it.

## Tools: 7 in all = 4 earlier tools kept + 3 new tools from the Interactive Math Tool Design Framework (2 December)

The framework (`docs/karan-MD/Interactive Math Tool Design Framework.pdf`) sets tool counts from a concept-to-tool triage, not a quota. This chapter is its 'moderately complex' archetype (2 to 3 tools); the framework gives **3 tools**, each written to the framework's 21-field template, with a different category and action.

| Tool | Category | Card | Why a tool |
|---|---|---|---|
| M11-CH04-T01 Root Rule Breaker | Cat. 10 Proof Exploration | Two Square Roots and One Symbol | The rule that the square root of a product is the product of the roots fails for two negatives: counterexample hunting, tried before the card that derives it |
| M11-CH04-T02 Product and Conjugate Compare Lab | Cat. 11 Comparison and Analysis | Dividing With the Conjugate | Product, quotient and conjugate rules against the sum, as a contrast pair |
| M11-CH04-T03 Argand Plane Lab | Cat. 1 Interactive Visualiser | The Argand Plane | Point, modulus as distance, conjugate as mirror image, cycle of powers of i |

Definitions, the four operations, identities and division by the conjugate have no tool (videos and worked examples). The triage table for every section is in `LP.md`. The framework's generic row for complex numbers mentions argument and rotation; these pages contain neither, so no tool uses them.


The 4 earlier tools are exactly as they were (same ids and specs). Each new tool sits on a card that has no other tool, because no live plan carries two tools on one card. Where an earlier tool and a new one cover similar ground (for example the earlier Transpose Builder and the new Transpose, Reversal and Symmetric Split lab) they are on different, neighbouring cards.

## Not done yet

- No video, tool or diagram has been made. All are written specs with empty slots. Tool urls are reserved paths that do not exist yet.
- The plan has not been looked at inside the app. Maths was only checked to parse with KaTeX.
- The repo validator was skipped, with approval, for this one upload. It cannot pass: video slots have no Class 6-8 style scripts, and its other failing rules are written for Classes 6 to 10.

## How it was checked

- 147 sympy checks on the answers, all passing; structure, upload preflight and LaTeX checks clean.
- A second, independent review compared every book question with the page images and re-solved everything: no transcription errors and no wrong final answers. It fixed slips in tool specs, feedback text and video pause times.
- There is no printed answer key in the supplied PDF, so answers were not compared with one.
- Server read-back: identical to the file apart from `grade` and an activation flag the server adds. The stored grade is 84, the internal grade id. It was shown as 11 for a while through a database edit; on 8 December it was put back to 84 on the owner's instruction so the chapter can be fetched on staging (`_db_fixes/2026-12-08_grade_back_to_internal_ids_before.json` has the undo). Do not change it to 11 again.

## Please confirm

- The chapter title says "Quadratic Equations" and the section 4.5 heading says "Polar Representation", but these pages contain neither, so neither is taught.
- Added beyond the chapter text: proofs of the addition laws and some multiplication laws, an argument that complex numbers cannot be ordered, and some questions marked "Extension".
- Estimated learning time is 12.3 hours; the per-module minutes are a judgement, not a measured figure.

## Slips in the book (the plan uses the corrected value)

- Pages 78 and 87: the inverse is said to need a ≠ 0 and b ≠ 0. It needs only a, b not both zero.
- Page 84: the conjugate is printed without its bar.

## Open points from the writers

- Miscellaneous Q4 uses the square root of a complex number, which these pages never define. It is read as the squared form and proved with moduli.
- Miscellaneous Q4, Q6, Q10, Q13 and Example 8 leave conditions unstated (letters real, non-zero); the solutions state them.

## Textbook questions only (2 December)

On the owner's instruction the plan holds **textbook questions only**: every solved example, every exercise question and every miscellaneous exercise question, each with its question card and answer card. The questions this plan had written itself are removed (diagnostic check, MCQ, assertion-reason, case-based, higher order, exit check and chapter test items), with their topics, diagram decisions and the chapter test blueprint. The teaching cards, videos, tools and concept images are unchanged. Still in the plan, as teaching scaffolding rather than question cards: the recall questions at the start of each module, the partly worked examples and predict prompts inside teaching cards, the pause and post-video questions inside video specs, and each tool's challenge tiers.
