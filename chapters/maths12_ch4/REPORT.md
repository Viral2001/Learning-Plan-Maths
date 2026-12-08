# Class 12, Chapter 4: Determinants

On **staging** as `cbse_eng_maths12_ch4_v2`, chapter id 1445, active since 7 December 2026 (earlier versions are archived).
Built to `docs/karan-MD/NCERT_Maths_11-12_LP_Master_Prompt.md` (tool section v3, which carries the rules of the Interactive Math Tool Design Framework), with the shape and media of Class 12 Chapter 3.

## What is in the plan

| Item | Count |
|---|---|
| Modules / topics / cards | 6 / 55 / 209 |
| Solved examples | 19 of 19 |
| Exercise 4.1 to 4.5 and Miscellaneous questions | 61 of 61 (worked solution 13, guided 27, independent 21) |
| Concept image slots (every teaching card) | 49 |
| Video slots (teaching cards only) | 48 |
| Diagram slots on questions: question side / solution side | 0 / 4 |
| Tool specs | 10 |

About 181 minutes of video are specified. Estimated learning time in the plan is unchanged at 19.8 hours; it was not recalculated after the solution videos were removed.

Files: `LP.md` (full design document), `cbse_eng_maths12_ch4.json` (uploaded plan), `content/` (source).

## Tools

| Tool | Category | Card | Why a tool |
|---|---|---|---|
| M12-CH04-T01 Six Lines, One Determinant Value | Cat. 6: Step-by-Step Problem-Solving Environment | Every Row and Column Agrees | The student's own signs on any row or column keep or break the agreement of the totals |
| M12-CH04-T02 Third Vertex: Area and Sign | Cat. 5: Geometric Manipulation Tool | Sign, Given Area and Collinearity | Placing equal-area vertices produces two parallel lines, one for each sign of the determinant |
| M12-CH04-T03 Where Should the Cofactors Go? | Cat. 2: Mathematical Construction Environment | Cofactors: Which Way Round? | The student builds the adjoint arrangement from cofactor tiles before it is defined |
| M12-CH04-T04 Determinants of Products and Sums | Cat. 8: Experimentation & Discovery Playground | Products and Their Determinants | A theorem stated without proof is tested on the student's own pairs, set against the false rule for sums |
| M12-CH04-T05 Turn, Slide and Count Solutions | Cat. 4: Graph Exploration Tool | Explore: Move One Line | Turning and sliding a line shows one, no or infinitely many solutions, linked to \|A\| and (adj A)B |
| M12-CH04-T06 Scale Every Entry: Which Power? | Cat. 9: Pattern Exploration Tool | The Determinant of kB | The determinant of kB takes one factor k from every row; rival rules are tested |
| M12-CH04-T07 Survey a Plot by Triangles | Cat. 14: Application-Based Problem Environment | Area from Vertex Coordinates | In a plot cut into triangles, each area is added or taken away according to the ground it covers |
| M12-CH04-T08 What a Cofactor Measures | Cat. 3: Parameter Manipulation Tool | The Cofactor of an Element | A cofactor is the change in the determinant for each unit step of its entry |
| M12-CH04-T09 Any Row Against Fixed Cofactors | Cat. 10: Proof Exploration Tool | Cofactors of Another Row | Pairing any row with fixed cofactors gives a determinant with that row replaced, so another row gives 0 |
| M12-CH04-T10 Blend to Order: Is It Possible? | Cat. 7: Mathematical Modelling Simulator | Turning Sentences into a System | A unique solution can be unusable, and a zero determinant gives many solutions or none |

Two tools in each of the five teaching modules; none in the mixed revision module.

Tools take about 102 minutes, roughly 9% of the plan's estimated time, and videos about 15%. The framework suggests 25 to 35% for tools and 10 to 15% for videos. The plan's estimated time was not recalculated.

### Weaker tools, please decide whether to keep them

The independent review marked these as not clearly worth more than a video and a worked example (quality gate 2). They are in the plan because of the two per module rule.

- **M12-CH04-T06 Scale Every Entry: Which Power?**: Modest: a short video and one worked example nearly cover it. New free matrices; tier 2 matrices held, but its multiplier shows its effect on any matrix.
- **M12-CH04-T07 Survey a Plot by Triangles**: Weakest: an application of the triangle formula to cut plots, with no misconception listed by the chapter; the module's other ideas already sit in Tool 2.

### Quality gate sign-off (Section 5.13 of the master prompt)

| Tool | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | Note |
|---|---|---|---|---|---|---|---|---|---|---|---|
| M12-CH04-T01 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Investigate stays usable; its totals are dashed while it holds an unpassed tier's determinant. |
| M12-CH04-T02 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Refine now has its own base, which no free control can set. |
| M12-CH04-T03 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Challenge matrices cannot be set up in Build or Compare. |
| M12-CH04-T04 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | New free pair; tiers 1 and 3 held in the free tabs; tier 2 uses an entry outside the free grids. |
| M12-CH04-T05 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Tier 1 uses another system; tier 2 held at k = 6, though the home card's own pairs already meet that case. |
| M12-CH04-T06 | Pass | Weak | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Modest: a short video and one worked example nearly cover it. New free matrices; tier 2 matrices held, but its multiplier shows its effect on any matrix. |
| M12-CH04-T07 | Pass | Weak | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Weakest: an application of the triangle formula to cut plots, with no misconception listed by the chapter; the module's other ideas already sit in Tool 2. |
| M12-CH04-T08 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Free readouts dashed when eight entries match an unpassed tier. |
| M12-CH04-T09 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Observe dashed when two rows match an unpassed tier. Close to Tool 3 and one video, but feeding any numbers is its own action. |
| M12-CH04-T10 | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | Pass | New free defaults; each tier's data held in Explore and Investigate. |

## Solution videos removed (7 December)

On the owner's instruction, textbook questions and their solutions carry no video: all 80 solution videos of this chapter were taken out. Nothing else changed: question and answer text, images, diagrams, tools and teaching-card videos are as before. The removed video specifications are still in `content/` (`question_videos=False` in `content/chapter.py` leaves them out of the plan).

## Not done yet

- No video, image, diagram or tool has been made. All are written specs with empty slots. Tool urls are reserved paths that do not exist yet.
- The plan has not been looked at inside the app. Maths was only checked to parse with KaTeX; long formulas should be checked on a phone.
- The repo validator was skipped, with approval, for this upload. It cannot pass: video slots have no Class 6-8 style scripts, and its other failing rules are written for Classes 6 to 10.
- Videos use the master prompt's 13 fields, not the Class 6-8 Keeko scripts, so the Class 6-8 video pipeline cannot render them as they are.
- For whoever renders the videos: where a pause falls inside a scene, the scene's list of what is shown can include the result. It must appear only after the pause.

## How it was checked

- 181 sympy checks on the answers, all passing; structure, upload preflight, LaTeX and chapter-id checks clean.
- Every module was reviewed independently against the page images and re-solved: no wrong final answer was found. The reviews fixed images, titles and pauses that gave answers away, repeated post-video checks and some wording.
- All tools, old and new, had a further independent review against Section 5. It found and fixed places where a challenge answer could be obtained from an open tab before committing, and gaps a developer would have had to ask about. The sign-off table above records its verdicts.
- The chapter PDF has no printed answer key, so answers were not compared with one.
- Server read-back: identical to the file apart from `grade` and an activation flag the server adds. The stored grade is 85, the internal grade id. It was shown as 12 for a while through a database edit; on 8 December it was put back to 85 on the owner's instruction so the chapter can be fetched on staging (`_db_fixes/2026-12-08_grade_back_to_internal_ids_before.json` has the undo). Do not change it to 12 again.

## Please confirm

- **Minus signs missing from the PDF.** Twelve are not drawn on pages 96, 98 and 99. In Examples 18 and 19 the printed working confirms the restored values. In Miscellaneous Question 4 the only evidence is the position of the empty characters in front of the two entries 2; solving cannot settle it. Please compare that matrix with a printed book.
- Properties of determinants are no longer in the chapter and are not taught.
- Added beyond the chapter text: a proof and a 3 by 3 example on the card about the second case of linear systems, a general version of the method that finds an inverse from a cubic equation, and some short derivations recalled from the Matrices chapter.

- Tool T05, tier 2, can be answered by someone who has just drawn the pairs listed on its home card, and the answer to tier 2 of Tool T06 can be seen with any matrix in its free tab. Both were left as they are.

## Open points recorded while writing

- The supplied PDF leaves 12 minus signs undrawn (a missing glyph) on pages 96, 98 and 99. They are restored. In Example 18 and Example 19 the printed working confirms them; in Miscellaneous Exercise Q4 the evidence is only the two missing glyphs in front of the entries $2$, giving $\begin{bmatrix}1 & -2 & 1\\-2 & 3 & 1\\1 & 1 & 5\end{bmatrix}$.
- Exercise 4.5 Q4 has a parameter: $|A| = a$, so the system is consistent only when $a \ne 0$, and inconsistent when $a = 0$. Both cases are given.
- The note on minors and cofactors uses the fact that a determinant with two identical rows is zero, a property these pages no longer state. The plan justifies it by direct expansion.
- The rule $|A| = k^n |B|$ is shown on one example and stated for orders one to three. The reason added by the plan is that every term of the expansion takes exactly one factor from each row.
- $|\operatorname{adj} A| = |A|^{n-1}$ is stated for any square matrix, but the printed argument is for order three and divides by $|A|$, so it assumes $|A| \ne 0$.
- Theorems 1, 2 and 3 are stated without proof (Theorem 1 is verified for order three). The proof of Theorem 4 relies on Theorem 3.
- The introduction limits the chapter to real entries, while the definition of a determinant allows a real or complex value.
- No exercise needs the case in which the coefficient matrix is singular and (adj A) B is the zero matrix; it is taught from the chapter statement only.

## Slips in the book

| Page | As printed | What the plan does |
|---|---|---|
| 83 | In Example 7 the determinant for triangle ABD gives $\frac{-3k}{2} = \pm 3$, so $k = \mp 2$. | The determinant equals $3k$, so $\frac{3k}{2} = \pm 3$ and $k = \pm 2$. The two values are unchanged. |
| 85 | The remark after Example 10 speaks of the determinant in Example 21. | It is the determinant of Example 10. |
| 85 | In the note, the cofactors $A_{21}, A_{22}, A_{23}$ are expanded with the signs $(-1)^{1+1}, (-1)^{1+2}, (-1)^{1+3}$. | The signs are $(-1)^{2+1}, (-1)^{2+2}, (-1)^{2+3}$. The sum is still $0$. |
| 96 | In Example 18 the third row of $A$ shows $1, 2, 1$ (a minus sign is not drawn). | The row is $1, -2, 1$, from $x - 2y + z = 0$. |
| 98 | In the statement of Example 19 all six minus signs of the two matrices are not drawn. | The product is $\begin{bmatrix}1 & -1 & 2\\0 & 2 & -3\\3 & -2 & 4\end{bmatrix}\begin{bmatrix}-2 & 0 & 1\\9 & 2 & -3\\6 & 1 & -2\end{bmatrix}$. |
| 99 | In the solution of Example 19 the three minus signs of the inverse matrix are not drawn in the line that begins with or. | The matrix is $\begin{bmatrix}-2 & 0 & 1\\9 & 2 & -3\\6 & 1 & -2\end{bmatrix}$. |
| 99 | In Miscellaneous Exercise Q4 two minus signs of A are not drawn. | $A = \begin{bmatrix}1 & -2 & 1\\-2 & 3 & 1\\1 & 1 & 5\end{bmatrix}$. |
| 100 | A leftover instruction above Miscellaneous Exercise Q7 asks to use properties of determinants in Exercises 11 to 15. | It governs no question here and is dropped. |
| 100 | The instruction above Miscellaneous Exercise Q8 names Exercise 17 to 19. | It governs Questions 8 and 9. |
| 101 | The Summary has the heading that for any square matrix A the determinant satisfies the following properties, but lists no properties of determinants. | The heading is a leftover and is not taught. |
| 101 | The Summary reads: Cofactor of a_ij of given by. | Cofactor of a_ij is given by. |
| 103 | The Historical Note spells the name Vendermonde. | Vandermonde. |
| 85 | The note calls the sum of products of elements with the cofactors of another row $\Delta$. | That sum is $0$; it is not the determinant $\Delta$. |

## Textbook questions only

The plan holds textbook questions only: every solved example, exercise question and miscellaneous question, each with a question card and an answer card. Teaching scaffolding stays inside the cards and media: the recall questions at the start of each module, partly worked examples and predict prompts, the pause and post-video questions in video specs, and each tool's challenge tiers.
