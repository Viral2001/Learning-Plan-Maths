# Class 12, Chapter 6: Application of Derivatives

On **staging** as `cbse_eng_maths12_ch6_v2`, chapter id 1443, active since 7 December 2026 (earlier versions are archived).
Built to `docs/karan-MD/NCERT_Maths_11-12_LP_Master_Prompt.md` (tool section v3, which carries the rules of the Interactive Math Tool Design Framework), with the shape and media of Class 12 Chapter 3.

## What is in the plan

| Item | Count |
|---|---|
| Modules / topics / cards | 6 / 67 / 314 |
| Solved examples | 37 of 37 |
| Exercise 6.1 to 6.3 and Miscellaneous questions | 82 of 82 (worked solution 18, guided 37, independent 27) |
| Concept image slots (every teaching card) | 76 |
| Video slots (teaching cards only) | 74 |
| Diagram slots on questions: question side / solution side | 19 / 42 |
| Tool specs | 10 |

About 278 minutes of video are specified. Estimated learning time in the plan is unchanged at 26.0 hours; it was not recalculated after the solution videos were removed.

Files: `LP.md` (full design document), `cbse_eng_maths12_ch6.json` (uploaded plan), `content/` (source).

## Tools

| Tool | Category | Card | Why a tool |
|---|---|---|---|
| M12-CH06-T01 Linked Rates on One Clock | Cat. 7: Mathematical Modelling Simulator | Two Quantities on One Clock | Rates act over time: the student runs growing shapes and a sliding ladder and links the three rates |
| M12-CH06-T02 Slope Sign, Rise and Fall | Cat. 4: Graph Exploration Tool | Slopes that Point the Way | The student builds the graph of the derivative and hunts for points that move against its sign, before Theorem 1 |
| M12-CH06-T03 Two Tests at a Critical Point | Cat. 11: Comparison & Analysis Tool | How the Slope Changes at a Turn | The student commits to a verdict from each test and compares them, including where the second derivative test is silent |
| M12-CH06-T04 Open Box Design Laboratory | Cat. 12: Interactive Laboratory | Explore: Which Box Holds the Most? | The student cuts trial boxes, commits to an estimate, builds the volume function and rejects the impossible root |
| M12-CH06-T05 Interval Ends and Extreme Values | Cat. 3: Parameter Manipulation Tool | Explore: Does the Interval Matter? | The student moves and opens the ends of an interval and sees greatest and least values shift or disappear |
| M12-CH06-T06 Vessel Shape and Level Speed | Cat. 2: Mathematical Construction Environment | Spheres and Variable Diameters | A steady inflow gives an unsteady level, because the surface area links the two rates |
| M12-CH06-T07 Rewrite Until the Sign Shows | Cat. 6: Step-by-Step Problem-Solving Environment | Deciding the Sign of a Harder Derivative | A sign is proved factor by factor, and the domain decides which factors matter |
| M12-CH06-T08 Why a Smooth Turn Is Flat | Cat. 10: Proof Exploration Tool | Local Maxima and Local Minima | Why a smooth turn is flat, and which conditions the result needs |
| M12-CH06-T09 Smallest Cone Around a Ball | Cat. 5: Geometric Manipulation Tool | Cross-Sections: Linking the Dimensions of Solids | One cross section links a cone and a ball, and a least volume exists on a domain without end points |
| M12-CH06-T10 Placing an Extreme Value to Order | Cat. 13: Game-Based Mathematical Challenge | Working Back from an Extreme Value | A zero slope only names the candidate constant; the whole interval decides |

Two tools in each of the five teaching modules; none in the mixed revision module.

Tools take about 116 minutes, roughly 7% of the plan's estimated time, and videos about 18%. The framework suggests 25 to 35% for tools and 10 to 15% for videos. The plan's estimated time was not recalculated.

### Weaker tools, please decide whether to keep them

The independent review marked these as not clearly worth more than a video and a worked example (quality gate 2). They are in the plan because of the two per module rule.

- **M12-CH06-T07 Rewrite Until the Sign Shows**: Close to the card's four-step routine and its 4 minute video; domain chips, branching and refuted bins give only a narrow margin.
- **M12-CH06-T10 Placing an Extreme Value to Order**: Smallest margin over a video with a worked example; a movable target was added, and moving the left end still resembles T05.

### Quality gate sign-off (Section 5.13 of the master prompt)

| Tool | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | Note |
|---|---|---|---|---|---|---|---|---|---|---|---|
| M12-CH06-T01 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Tier 3 moved to a 37 m ladder because its old answer could be read in the open Investigate tab. |
| M12-CH06-T02 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | No change. |
| M12-CH06-T03 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | No change. |
| M12-CH06-T04 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | No change. |
| M12-CH06-T05 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Challenges moved to a new curve Q that no earlier tab shows. |
| M12-CH06-T06 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Tier 1 vessel and an unreachable feedback state fixed; the two building tiers can be rehearsed in Experiment, as in any construction tool. |
| M12-CH06-T07 | Pass | Weak | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Close to the card's four-step routine and its 4 minute video; domain chips, branching and refuted bins give only a narrow margin. |
| M12-CH06-T08 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | The chord chain is now unassessed explanation; all three tiers test conditions of the result. |
| M12-CH06-T09 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | 3D is justified by the solids, though the algebra lives in the 2D section. |
| M12-CH06-T10 | Pass | Weak | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Smallest margin over a video with a worked example; a movable target was added, and moving the left end still resembles T05. |

## Solution videos removed (7 December)

On the owner's instruction, textbook questions and their solutions carry no video: all 119 solution videos of this chapter were taken out. Nothing else changed: question and answer text, images, diagrams, tools and teaching-card videos are as before. The removed video specifications are still in `content/` (`question_videos=False` in `content/chapter.py` leaves them out of the plan).

## Not done yet

- No video, image, diagram or tool has been made. All are written specs with empty slots. Tool urls are reserved paths that do not exist yet.
- The plan has not been looked at inside the app. Maths was only checked to parse with KaTeX; long formulas should be checked on a phone.
- The repo validator was skipped, with approval, for this upload. It cannot pass: video slots have no Class 6-8 style scripts, and its other failing rules are written for Classes 6 to 10.
- Videos use the master prompt's 13 fields, not the Class 6-8 Keeko scripts, so the Class 6-8 video pipeline cannot render them as they are.
- For whoever renders the videos: where a pause falls inside a scene, the scene's list of what is shown can include the result. It must appear only after the pause.
- There is no textbook link for this chapter on the server, so the plan's textbook link is empty.

## How it was checked

- 310 sympy checks on the answers, all passing; structure, upload preflight, LaTeX and chapter-id checks clean.
- Every module was reviewed independently against the page images and re-solved: no wrong final answer was found. The reviews fixed pauses that asked for something already on screen, post-video checks answered inside their own video, some unlabelled added reasons, and colour codes in image specs that were wrapped as maths.
- All tools, old and new, had a further independent review against Section 5. It found and fixed places where a challenge answer could be obtained from an open tab before committing, and gaps a developer would have had to ask about. The sign-off table above records its verdicts.
- The chapter PDF has no printed answer key, so answers were not compared with one.
- Server read-back: identical to the file apart from `grade` and an activation flag the server adds. The stored grade is 85, the internal grade id. It was shown as 12 for a while through a database edit; on 8 December it was put back to 85 on the owner's instruction so the chapter can be fetched on staging (`_db_fixes/2026-12-08_grade_back_to_internal_ids_before.json` has the undo). Do not change it to 12 again.

## Please confirm

- The introduction mentions tangents and normals and approximations, but these pages contain neither, so neither is taught.
- The proof of Theorem 1 and Miscellaneous Question 13 use the Mean Value Theorem, which this edition's Chapter 5 does not contain. It is stated and marked as used without proof.
- Exercise 6.2 Question 14 is answered a >= -2 (least value -2).
- Added reasons, labelled as extra on the cards: a difference quotient argument for one case of Theorem 2, the second derivative test derived from the first, and a remark on when a single critical point gives the greatest value.
- Miscellaneous Question 9 is read with a right angled triangle, and Question 5 assumes a > b.

## Open points recorded while writing

- The proof of Theorem 1 uses the Mean Value Theorem, which the preceding chapter of this edition does not contain. The plan states it as a result used without proof.
- Theorem 1 (a) assumes $f' \ge 0$ but the printed proof argues with $f' > 0$. The plan gives both conclusions. Parts (b) and (c) are left to the reader in the chapter; the plan supplies them.
- Exercise 6.2 Q12 has two correct options, (A) and (B).
- Exercise 6.3 Q6: for $p(x) = 41 - 72x - 18x^2$ the greatest value $113$ occurs at $x = -2$, which is not a sensible number of units. It is answered as printed.
- Miscellaneous Exercise Q3 gives no domain. The plan gives the intervals for all real $x$ and shows them on $(0, 2\pi)$.
- The motivating helicopter problem in section 6.4 puts the soldier at $(1, 2)$; the solved Example 29 puts the soldier at $(3, 7)$. Both are kept as printed.
- The statement that every monotonic function takes its greatest and least values at the end points needs a closed interval as domain. The chapter states it without proof.
- Theorem 3 (iii) calls every critical point without a change of sign a point of inflexion. This fits the smooth functions of the chapter, not every corner of a graph.
- Example 31 takes pi as 22/7 and Miscellaneous Exercise Q16 needs pi taken as 3.14 to match option (A).

## Slips in the book

| Page | As printed | What the plan does |
|---|---|---|
| 148 | Example 1 asks for the rate of change of area 'per second' with respect to the radius and answers in square cm per second. | A rate with respect to the radius is not per second: $\frac{dA}{dr} = 10\pi$ square cm per cm of radius. |
| 151 | Exercise 6.1 Q9 says 'when the later is 10 cm'. | 'when the latter is 10 cm', that is, when the radius is 10 cm. |
| 153 | The third graph, a horizontal segment, is labelled 'Neither Increasing nor Decreasing function'. | By Definition 1 a constant function is both increasing and decreasing; it is neither strictly increasing nor strictly decreasing. |
| 154 | The Remarks print the derivative with a stray symbol in place of the prime. | $f'(x) > 0$ and $f'(x) < 0$. |
| 154 | The proof of Theorem 1 (a) cites 'Theorem 8 in Chapter 5' for the Mean Value Theorem. | The preceding chapter of this edition has no such theorem; the Mean Value Theorem has to be stated where it is used. |
| 159 | In Exercise 6.2 Q12 and Q13 (B) and (C) the brackets of the intervals are missing. | $\left(0, \frac{\pi}{2}\right)$ in Q12; (B) $\left(\frac{\pi}{2}, \pi\right)$ and (C) $\left(0, \frac{\pi}{2}\right)$ in Q13. |
| 160 | Definition 3 requires $f(c) > f(x)$, and $f(c) < f(x)$, for all $x$ in I, which cannot hold at $x = c$. | $f(c) \ge f(x)$ for a maximum and $f(c) \le f(x)$ for a minimum, for all $x$ in I. |
| 162 | The Note after Example 15 says the function in Example 27 is not differentiable at x = 0. | It means the modulus function of Example 15. |
| 164 | The text refers to Fig 6.14 (b) for the graph near a local minimum. | Fig 6.12 (b). |
| 164 | The Note says that if $f$ is continuous at $c$ and $f'(c) = 0$, then $f$ is differentiable on some interval $(c - h, c + h)$. | This does not follow in general. The first derivative test needs the derivative to exist near c on both sides, which is true for the functions of the chapter. |
| 166 | The Remark after Example 18 refers to 'Example 30'. | Example 18. |
| 167 | Example 20 says the local minima are at x = -1 and -2. | They are at x = 1 and x = -2, with values 7 and -20. |
| 168 | The Remark after Example 22 says 'Proceeding as in Example 34'. | Example 22. |
| 169 | The Note after Example 23 refers to 'Example 35'. | Example 23. |
| 177 | The instruction reads 'Choose the correct answer in Questions 27 and 29'. | It governs Questions 27 to 29. |
| 181 | In Example 34 the brackets of the interval are missing in 'for all x in 0, pi/4'. | $\left(0, \frac{\pi}{4}\right)$. |
| 181 | Example 35 writes $dr = \frac{dr}{dt}\Delta t = 0.05$ cm per second, mixing a differential with a rate. | $\frac{dr}{dt} = 0.05$ cm per second and $\frac{dA}{dt} = 2\pi r\frac{dr}{dt} = 0.32\pi$ square cm per second. |
| 184 | Miscellaneous Exercise Q9 speaks of the hypotenuse of 'a triangle'. | The triangle is right angled. |
| 185 | The Summary defines 'increasing' by $f(x_1) < f(x_2)$. | By Definition 1, increasing means $f(x_1) \le f(x_2)$; the strict inequality defines strictly increasing. |
| 170 | Example 25 gets QB = x from triangle APD being similar to triangle BQC. | Similarity alone does not give it; the triangles are congruent (equal hypotenuses and equal heights). |
| 174 | Example 29 prints 'solider'. | soldier. |
| 176 | Exercise 6.3 Q24 prints 'root 2 time the radius'. | root 2 times the radius. |
| 180 | The sample point lines of Example 33 write f'(x) as the product of the three factors without the factor 6/5. | The factor 6/5 belongs there; the signs are unaffected. |

## Textbook questions only

The plan holds textbook questions only: every solved example, exercise question and miscellaneous question, each with a question card and an answer card. Teaching scaffolding stays inside the cards and media: the recall questions at the start of each module, partly worked examples and predict prompts, the pause and post-video questions in video specs, and each tool's challenge tiers.
