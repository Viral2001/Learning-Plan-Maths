# Class 12, Chapter 1: Relations and Functions

On **staging** as `cbse_eng_maths12_ch1_v2`, chapter id 1447, active since 7 December 2026 (earlier versions are archived).
Built to `docs/karan-MD/NCERT_Maths_11-12_LP_Master_Prompt.md` (tool section v3, which carries the rules of the Interactive Math Tool Design Framework), with the shape and media of Class 12 Chapter 3.

## What is in the plan

| Item | Count |
|---|---|
| Modules / topics / cards | 5 / 33 / 168 |
| Solved examples | 26 of 26 |
| Exercise 1.1 to 1.2 and Miscellaneous questions | 35 of 35 (worked solution 7, guided 16, independent 12) |
| Concept image slots (every teaching card) | 46 |
| Video slots (teaching cards only) | 44 |
| Diagram slots on questions: question side / solution side | 0 / 15 |
| Tool specs | 8 |

About 172 minutes of video are specified. Estimated learning time in the plan is unchanged at 13.3 hours; it was not recalculated after the solution videos were removed.

Files: `LP.md` (full design document), `cbse_eng_maths12_ch1.json` (uploaded plan), `content/` (source).

## Tools

| Tool | Category | Card | Why a tool |
|---|---|---|---|
| M12-CH01-T01 Relation Property Test Bench | Cat. 2: Mathematical Construction Environment | Transitive Relations | The student builds a relation and is shown the exact missing loop, one-way pair or broken chain |
| M12-CH01-T05 Counter-example Hunt for Relation Rules | Cat. 8: Experimentation & Discovery Playground | Equivalence Relations | On an infinite set one test can disprove a property, while passing tests prove nothing |
| M12-CH01-T02 Equivalence Class Sorter | Cat. 11: Comparison & Analysis Tool | The Class of an Element | The student collects and compares sets of related elements, under equivalence rules and under rules that each fail one property |
| M12-CH01-T06 Equivalence Classes in the Plane | Cat. 2: Mathematical Construction Environment | Classes Divide the Whole Set | Classes of points can be curves, branches or strips, and two classes coincide or never meet |
| M12-CH01-T03 Domain, Co-domain and Horizontal Line | Cat. 4: Graph Exploration Tool | One Formula, Different Sets | The rule stays fixed while domain and co-domain change, probed with a horizontal line |
| M12-CH01-T07 Spare Room on the Natural Numbers | Cat. 9: Pattern Exploration Tool | Rules Given in Pieces | With a few values free, missed outputs and spare arrows are linked on the natural numbers |
| M12-CH01-T08 Composite Function Target Builder | Cat. 13: Game-Based Mathematical Challenge | Composition of Two Functions | Changing the order of composition changes the result, including which inputs survive |
| M12-CH01-T04 Build the Return Map | Cat. 10: Proof Exploration Tool | Invertible Functions and the Inverse | The student draws return arrows and finds that for some functions every choice fails |

Two tools in each of the four teaching modules; none in the mixed revision module.

Tools take about 99 minutes, roughly 12% of the plan's estimated time, and videos about 22%. The framework suggests 25 to 35% for tools and 10 to 15% for videos. The plan's estimated time was not recalculated.

### Weaker tools, please decide whether to keep them

The independent review marked these as not clearly worth more than a video and a worked example (quality gate 2). They are in the plan because of the two per module rule.

- **M12-CH01-T06 Equivalence Classes in the Plane**: Equal-or-disjoint is already found in T02 and stated above it on its card; only the shapes of the sets are new. No clearly better second concept in the module. Tiers moved to rules J, G, L and Y.
- **M12-CH01-T08 Composite Function Target Builder**: Close to substitution that the video and worked card cover; order, lost inputs and target building add only a little. No better distinct concept in the module beside T04.

### Quality gate sign-off (Section 5.13 of the master prompt)

| Tool | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | Note |
|---|---|---|---|---|---|---|---|---|---|---|---|
| M12-CH01-T01 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | The free Construct tab can still rehearse a tier by rebuilding it; no state shows an answer on its own; left as is. |
| M12-CH01-T02 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Live pair count in tier 3 and the shared letters of the reverse tab removed. |
| M12-CH01-T03 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Apply tiers moved to rules k and m that the free tabs cannot load. |
| M12-CH01-T04 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | No change. |
| M12-CH01-T05 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Shares the three properties with T01 and its card states the one counter-example half; rules B, C and D are possible answers to the open-ended Exercise 1.1 Q10, left as is. |
| M12-CH01-T06 | Pass | Weak | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Equal-or-disjoint is already found in T02 and stated above it on its card; only the shapes of the sets are new. No clearly better second concept in the module. Tiers moved to rules J, G, L and Y. |
| M12-CH01-T07 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Free shifts limited to -2 to 2 and tiers moved to shifts 3 and -3; Example 10's function can still be built but is neither default nor challenge. |
| M12-CH01-T08 | Pass | Weak | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Close to substitution that the video and worked card cover; order, lost inputs and target building add only a little. No better distinct concept in the module beside T04. |

## Solution videos removed (7 December)

On the owner's instruction, textbook questions and their solutions carry no video: all 61 solution videos of this chapter were taken out. Nothing else changed: question and answer text, images, diagrams, tools and teaching-card videos are as before. The removed video specifications are still in `content/` (`question_videos=False` in `content/chapter.py` leaves them out of the plan).

## Not done yet

- No video, image, diagram or tool has been made. All are written specs with empty slots. Tool urls are reserved paths that do not exist yet.
- The plan has not been looked at inside the app. Maths was only checked to parse with KaTeX; long formulas should be checked on a phone.
- The repo validator was skipped, with approval, for this upload. It cannot pass: video slots have no Class 6-8 style scripts, and its other failing rules are written for Classes 6 to 10.
- Videos use the master prompt's 13 fields, not the Class 6-8 Keeko scripts, so the Class 6-8 video pipeline cannot render them as they are.
- For whoever renders the videos: where a pause falls inside a scene, the scene's list of what is shown can include the result. It must appear only after the pause.

## How it was checked

- 104 sympy checks on the answers, all passing; structure, upload preflight, LaTeX and chapter-id checks clean.
- Every module was reviewed independently against the page images and re-solved: no wrong final answer was found. The reviews fixed places where a video or image gave an answer away, and some narration and wording.
- All tools, old and new, had a further independent review against Section 5. It found and fixed places where a challenge answer could be obtained from an open tab before committing, and gaps a developer would have had to ask about. The sign-off table above records its verdicts.
- The chapter PDF has no printed answer key, so answers were not compared with one.
- Server read-back: identical to the file apart from `grade` and an activation flag the server adds. The stored grade is 85, the internal grade id. It was shown as 12 for a while through a database edit; on 8 December it was put back to 85 on the owner's instruction so the chapter can be fetched on staging (`_db_fixes/2026-12-08_grade_back_to_internal_ids_before.json` has the undo). Do not change it to 12 again.

## Please confirm

- Binary operations are named in the introduction but are not in these pages, so they are not taught.
- Added beyond the chapter text, and labelled as added on the cards: reasons for the two results on partitions, for 'onto exactly when range equals co-domain', for the finite set property and for 'invertible exactly when one-one and onto'; reading one-one and onto from a graph with horizontal lines; an extra block on composition and inverses in the summary sheet.

## Open points recorded while writing

- Exercise 1.2 Q5: in the supplied copy the minus sign of the third case of the signum function does not display (the file holds an unreadable glyph there). The plan uses $f(x) = -1$ for $x < 0$.
- The chapter states without proof that equivalence classes partition the set, and that a function is invertible exactly when it is one-one and onto. Any reason the plan gives for these is added and marked as a reason, not a printed proof. No formal theorem or proof is printed in these pages.
- Exercise 1.1 Q14 needs the convention that a line is parallel to itself.
- Exercise 1.1 Q1(v) assumes each person has one place of work and lives in one locality, and reads the family relations in their everyday sense.
- Exercise 1.1 Q10 is open ended: each part has many correct answers, and the plan gives one.
- Miscellaneous Exercise Q3: $\subset$ is read as 'is a subset of', with equality allowed.
- The definition of equal functions appears only inside the hint of Miscellaneous Exercise Q5.
- $\mathbb{N}$ is taken to start at $1$, as the solved examples do.

## Slips in the book

| Page | As printed | What the plan does |
|---|---|---|
| 11 | Exercise 1.2 Q5: the third case of the signum function displays as 1 when x < 0, with the minus sign missing. | $f(x) = -1$ if $x < 0$. |
| 13 | Example 20: the set builder form of $R_2$ has a stray closing brace after $\{1, 4, 7\}$. | $R_2 = \{(x, y) : \{x, y\} \subset \{1, 4, 7\} \text{ or } \{x, y\} \subset \{2, 5, 8\} \text{ or } \{x, y\} \subset \{3, 6, 9\}\}$. |
| 14 | The Example 20 solution (begun on the previous page) writes $\{x, y\} \in R_2$ and $\{x, y\} \in R_1$. | The members of the relations are ordered pairs: $(x, y) \in R_2$ and $(x, y) \in R_1$. |
| 17 | The Historical Note prints 'Joeph Louis Lagrange', 'Lejeunne Dirichlet' and 'the notion f(x)'. | Joseph Louis Lagrange, Lejeune Dirichlet and 'the notation f(x)'. |
| 2 | The Remark after the list of relations says 'raster method'. | It is the roster method. |
| 8 | The Example 7 solution speaks of the image of any element of $X$. | The set is $A$. |
| 17 | The Historical Note prints 'Theorie des functions analytiques'. | Theorie des fonctions analytiques. |

## Textbook questions only

The plan holds textbook questions only: every solved example, exercise question and miscellaneous question, each with a question card and an answer card. Teaching scaffolding stays inside the cards and media: the recall questions at the start of each module, partly worked examples and predict prompts, the pause and post-video questions in video specs, and each tool's challenge tiers.
