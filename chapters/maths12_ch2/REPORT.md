# Class 12, Chapter 2: Inverse Trigonometric Functions

On **staging** as `cbse_eng_maths12_ch2_v2`, chapter id 1446, active since 7 December 2026 (earlier versions are archived).
Built to `docs/karan-MD/NCERT_Maths_11-12_LP_Master_Prompt.md` (tool section v3, which carries the rules of the Interactive Math Tool Design Framework), with the shape and media of Class 12 Chapter 3.

## What is in the plan

| Item | Count |
|---|---|
| Modules / topics / cards | 4 / 32 / 133 |
| Solved examples | 6 of 6 |
| Exercise 2.1 to 2.2 and Miscellaneous questions | 43 of 43 (worked solution 9, guided 19, independent 15) |
| Concept image slots (every teaching card) | 35 |
| Video slots (teaching cards only) | 33 |
| Diagram slots on questions: question side / solution side | 0 / 14 |
| Tool specs | 6 |

About 120 minutes of video are specified. Estimated learning time in the plan is unchanged at 11.7 hours; it was not recalculated after the solution videos were removed.

Files: `LP.md` (full design document), `cbse_eng_maths12_ch2.json` (uploaded plan), `content/` (source).

## Tools

| Tool | Category | Card | Why a tool |
|---|---|---|---|
| M12-CH02-T01 Invertible Windows on the Wave | Cat. 2: Mathematical Construction Environment | Where Can Sine Be Inverted? | The student builds a window on sine or cosine, tests whether it allows an inverse, and sees one input give different angles on different branches |
| M12-CH02-T05 The Angle Behind a Reading | Cat. 14: Application-Based Problem Environment | Principal Value and the Symbol | A negative reading gives a negative or an obtuse angle, and equal reading steps turn an arm unequally |
| M12-CH02-T02 Four Inverses on One Circle | Cat. 5: Geometric Manipulation Tool | Reciprocals and a Gap | A point on the unit circle shows why no angle gives sec or cosec a value strictly between -1 and 1 |
| M12-CH02-T06 Order of Angles Across the Gap | Cat. 4: Graph Exploration Tool | Inverse Cotangent | How the inverse secant and cosecant move on each piece and across their gap |
| M12-CH02-T03 Which Angle Comes Back? | Cat. 11: Comparison & Analysis Tool | Does the Inverse Always Undo? | The student predicts the angle that comes back, records round trips and switches the order of composition |
| M12-CH02-T04 When Does the Identity Break? | Cat. 10: Proof Exploration Tool | Why the Interval Matters | The student breaks a claimed substitution identity, finds where it holds and builds the replacement |

Two tools in each of the three teaching modules; none in the mixed revision module.

Tools take about 66 minutes, roughly 9% of the plan's estimated time, and videos about 17%. The framework suggests 25 to 35% for tools and 10 to 15% for videos. The plan's estimated time was not recalculated.

### Weaker tools, please decide whether to keep them

The independent review marked these as not clearly worth more than a video and a worked example (quality gate 2). They are in the plan because of the two per module rule.

- **M12-CH02-T05 The Angle Behind a Reading**: Weak: a video with a worked example can show the signed readings and unequal turns; only the readings swept by the student and the band design add to it. Modelled setting is captioned.
- **M12-CH02-T06 Order of Angles Across the Gap**: Weak: one narrow idea, and the opening prediction follows from the principal ranges on the Inverse Secant card; tier 3 is the main gain over a video.

### Quality gate sign-off (Section 5.13 of the master prompt)

| Tool | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | Note |
|---|---|---|---|---|---|---|---|---|---|---|---|
| M12-CH02-T01 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Tier 2 input moved off the probe grid; kept copies no longer drawn in Refine. |
| M12-CH02-T02 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Tier 2 inputs can no longer be set on the free input handle; earlier paint hidden in Challenge. |
| M12-CH02-T03 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Explain starts moved to a pi/24 grid; five starts used as questions or pauses are not computed in free tabs. |
| M12-CH02-T04 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Tier 1 graph and freed handle no longer show what tier 3 asks. |
| M12-CH02-T05 | Pass | Weak | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Weak: a video with a worked example can show the signed readings and unequal turns; only the readings swept by the student and the band design add to it. Modelled setting is captioned. |
| M12-CH02-T06 | Pass | Weak | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Weak: one narrow idea, and the opening prediction follows from the principal ranges on the Inverse Secant card; tier 3 is the main gain over a video. |

## Solution videos removed (7 December)

On the owner's instruction, textbook questions and their solutions carry no video: all 49 solution videos of this chapter were taken out. Nothing else changed: question and answer text, images, diagrams, tools and teaching-card videos are as before. The removed video specifications are still in `content/` (`question_videos=False` in `content/chapter.py` leaves them out of the plan).

## Not done yet

- No video, image, diagram or tool has been made. All are written specs with empty slots. Tool urls are reserved paths that do not exist yet.
- The plan has not been looked at inside the app. Maths was only checked to parse with KaTeX; long formulas should be checked on a phone.
- The repo validator was skipped, with approval, for this upload. It cannot pass: video slots have no Class 6-8 style scripts, and its other failing rules are written for Classes 6 to 10.
- Videos use the master prompt's 13 fields, not the Class 6-8 Keeko scripts, so the Class 6-8 video pipeline cannot render them as they are.
- For whoever renders the videos: where a pause falls inside a scene, the scene's list of what is shown can include the result. It must appear only after the pause.

## How it was checked

- 80 sympy checks on the answers, all passing; structure, upload preflight, LaTeX and chapter-id checks clean.
- Every module was reviewed independently against the page images and re-solved, with identities checked numerically over their whole intervals: no wrong answer, step or hint was found. The reviews fixed pauses and titles that gave answers away, repeated post-video checks and some graph tags.
- All tools, old and new, had a further independent review against Section 5. It found and fixed places where a challenge answer could be obtained from an open tab before committing, and gaps a developer would have had to ask about. The sign-off table above records its verdicts.
- The chapter PDF has no printed answer key, so answers were not compared with one.
- Server read-back: identical to the file apart from `grade` and an activation flag the server adds. The stored grade is 85, the internal grade id. It was shown as 12 for a while through a database edit; on 8 December it was put back to 85 on the owner's instruction so the chapter can be fetched on staging (`_db_fixes/2026-12-08_grade_back_to_internal_ids_before.json` has the undo). Do not change it to 12 again.

## Please confirm

- Identities for reciprocal, negative and complementary arguments, sum and difference formulae for the inverse functions, and properties outside the principal branches are not in these pages, so they are not taught.
- Added beyond the chapter text: a midpoint and slope proof that the inverse graph is the mirror image in y = x, counter-examples for common errors, and some worked examples of the plan's own.
- The inverse functions have few standard angles, so some card and video values are close relatives of textbook ones.
- The unit circle solution figures are marked optional; they can be dropped if not wanted.

## Open points recorded while writing

- The chapter writes that $x = \sin y$ gives $y = \sin^{-1}x$ without repeating the condition $y \in [-\frac{\pi}{2}, \frac{\pi}{2}]$. The plan states the condition.
- In Example 4 the step that introduces $\tan\frac{x}{2}$ is not defined at $x = -\pi$, which lies in the given interval. The final result still holds there and is checked directly.
- In Exercise 2.2 Q5 the usual division by $\cos x$ is not possible at $x = \frac{\pi}{2}$, which lies in the given interval. The result still holds there.
- Miscellaneous Exercise Q11: every $x = n\pi + \frac{\pi}{4}$, $n \in \mathbf{Z}$, satisfies the equation. The value usually quoted is $x = \frac{\pi}{4}$. Both are stated.
- Miscellaneous Exercise Q10: the identity also holds on a wider interval than the printed one. The printed condition is kept.
- Exercise 2.2 Q6 does not state $a > 0$; it follows from $|x| < a$.
- Added beyond the chapter text: reasons for the mirror image in the line y = x, counter-examples for common errors, and conditions on the angle after each substitution.

## Slips in the book

| Page | As printed | What the plan does |
|---|---|---|
| 19 | In the first list of intervals on which sine is one-one, the first interval reads $[-\frac{3\pi}{2}, \frac{\pi}{2}]$. | It is $[-\frac{3\pi}{2}, -\frac{\pi}{2}]$, as printed a few lines later. |
| 23 | The secant function on each listed interval is said to have range $\mathbf{R} - \{-1, 1\}$. | The range is $\mathbf{R} - (-1, 1)$. |
| 26 | Example 1 gives the range of the principal value branch of $\sin^{-1}$ as the open interval $(-\frac{\pi}{2}, \frac{\pi}{2})$. | It is the closed interval $[-\frac{\pi}{2}, \frac{\pi}{2}]$. |
| 30 | The instruction above questions 10 to 12 of Exercise 2.2 refers to Exercises 16 to 18. | It refers to questions 10 to 12. |
| 33 | The Historical Note spells the astronomer's name Sir John F.W. Hersehel. | Sir John F. W. Herschel. |

## Textbook questions only

The plan holds textbook questions only: every solved example, exercise question and miscellaneous question, each with a question card and an answer card. Teaching scaffolding stays inside the cards and media: the recall questions at the start of each module, partly worked examples and predict prompts, the pause and post-video questions in video specs, and each tool's challenge tiers.
