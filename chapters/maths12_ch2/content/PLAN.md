# Class 12 chapter 2, Inverse Trigonometric Functions: module contract

Pages: image `pNN.png` is printed page NN + 17 (`p01` = 18, `p09` = 26, `p14` = 31, `p16` = 33).
Textbook questions: 6 examples + Exercise 2.1 (14) + Exercise 2.2 (15) + Miscellaneous Exercise (14) = **49**.
Examples 1 to 5 are in the chapter body; Example 6 is the only miscellaneous example.

## Modules

| Mod | Title | Short name | Sections | Printed pages | Textbook questions owned | n |
|---|---|---|---|---|---|---|
| M1 | Inverting Sine and Cosine | Inverse Sine and Cosine | 2.1, 2.2 | 18 to 21, Note on 26, questions on 26 and 27, Historical Note 33 | `eg1`; `ex2.1.q1`, `q2`, `q5`, `q9`, `q12`, `q13` | 7 |
| M2 | The Other Four Inverse Functions | Four More Inverses | 2.2 | 21 to 25, questions on 26 and 27 | `eg2`; `ex2.1.q3`, `q4`, `q6`, `q7`, `q8`, `q10`, `q11`, `q14` | 9 |
| M3 | Properties and Simplest Forms | Properties and Simplification | 2.3 | 27 to 30 | `eg3`, `eg4`, `eg5`; `ex2.2.q1` to `ex2.2.q15` | 18 |
| M4 | Mixed Revision (`revision=True`) | Mixed Revision | 2.2, 2.3 | 30 to 32 | `eg6`; `misc.q1` to `misc.q14` | 15 |

Question pages: `eg1`, `eg2`, `ex2.1.q1` to `q6` page 26; `ex2.1.q7` to `q14` page 27; `eg3`, `eg4` page 28;
`eg5`, `ex2.2.q1` to `q9` page 29; `ex2.2.q10` to `q15`, `eg6` page 30; `misc.q1` to `q14` page 31.

## M1 Inverting Sine and Cosine

Suggested order of topics:

1. `framing`: hook card (refs `Introduction`, `Historical Note`; a short `history` block from page 33, Aryabhata from page 18).
2. "What You Already Know", role `recall` (refs `Recall: six trigonometric functions`, `Recall: inverse of a function`):
   all six functions with domain and range (page 18); inverse function, $f^{-1} \circ f$ and $f \circ f^{-1}$ (page 19).
3. Restricting sine, branches, principal value branch, principal value (refs `D: inverse sine`,
   `D: branch and principal value branch`, `D: principal value`, `Note: inverse is not reciprocal`,
   `Note: principal branch by default`).
4. Graph of inverse sine (refs `Derivation: inverse graph by swapping axes`, `Remark: mirror image in y = x`,
   `Graph: inverse sine`). Then `Example`: `eg1`; `Exercise 2.1`: `q1`, `q13`.
5. Inverse cosine and its graph (refs `D: inverse cosine`, `Graph: inverse cosine`). Then `Exercise 2.1`: `q2`,
   `q5`, `q9`, `q12`.
6. "Look Back: Inverse Sine and Cosine".

Misconceptions: MC1, MC2, MC3.

## M2 The Other Four Inverse Functions

1. Inverse cosecant and inverse secant (refs `D: inverse cosecant`, `Graph: inverse cosecant`,
   `D: inverse secant`, `Graph: inverse secant`). Then `Exercise 2.1`: `q3`, `q7`, `q10`.
2. Inverse tangent and inverse cotangent (refs `D: inverse tangent`, `Graph: inverse tangent`,
   `D: inverse cotangent`, `Graph: inverse cotangent`). Then `Example`: `eg2`; `Exercise 2.1`: `q4`, `q6`, `q8`.
3. All six principal branches together (ref `Table: domains and principal ranges`, page 25). Then
   `Exercise 2.1`: `q11`, `q14`.
4. "Look Back: Four More Inverses".

Misconceptions: MC4, MC5.

## M3 Properties and Simplest Forms

1. When a function and its inverse cancel (refs `Note: where properties hold`, `P: sine of inverse sine`,
   `P: inverse sine of sine`, `P: other function pairs`; opening of section 2.3, page 27). Then `Exercise 2.2`:
   `q10`, `q11`, `q13`.
2. Proving results by substitution. Then `Example`: `eg3`; `Exercise 2.2`: `q1`, `q2`.
3. Writing expressions in simplest form. Then `Example`: `eg4`, `eg5`; `Exercise 2.2`: `q3` to `q7`.
4. Values of combined expressions. Then `Exercise 2.2`: `q8`, `q9`, `q12`, `q14`, `q15`.
5. "Look Back: Properties and Simplification".

Misconceptions: MC6, MC7.

## M4 Mixed Revision (last module)

1. "Choosing the Right Method" (teaching).
2. `Example`: `eg6`.
3. `Miscellaneous Exercise`: `misc.q1` to `misc.q14`.
4. `summary` topic "Chapter Summary": summary sheet card (ref `Summary`, page 32) and concept map card, from
   `chapter.py`.

Misconception: MC8.

## Every inventory label, once

| Mod | Labels to tag in `refs` |
|---|---|
| M1 | `Introduction`, `Historical Note`, `Recall: six trigonometric functions`, `Recall: inverse of a function`, `D: inverse sine`, `D: branch and principal value branch`, `D: principal value`, `D: inverse cosine`, `Derivation: inverse graph by swapping axes`, `Remark: mirror image in y = x`, `Graph: inverse sine`, `Graph: inverse cosine`, `Note: inverse is not reciprocal`, `Note: principal branch by default` |
| M2 | `D: inverse cosecant`, `D: inverse secant`, `D: inverse tangent`, `D: inverse cotangent`, `Graph: inverse cosecant`, `Graph: inverse secant`, `Graph: inverse tangent`, `Graph: inverse cotangent`, `Table: domains and principal ranges` |
| M3 | `Note: where properties hold`, `P: sine of inverse sine`, `P: inverse sine of sine`, `P: other function pairs` |
| M4 | `Summary` |

## Watch (all authors)

* **sympy `acot` is not the book's $\cot^{-1}$** (sympy gives negative angles). In `verify` write
  `pi/2 - atan(t)` for $\cot^{-1}t$. `asec` and `acsc` agree with the book; cosecant is `csc`.
* If `eq` cannot simplify an inverse trigonometric identity, test numbers inside the stated domain, for example
  `abs(N(lhs.subs(x, R(1,3)) - rhs.subs(x, R(1,3)), 30)) < 1e-20`; use several points, both signs where allowed.
  In `ex2.2.q6`, `q7` the name `a` is a plain symbol: substitute a positive number.
* The page images drop some tall brackets (Example 4, `ex2.1.q11`, `q12`, `ex2.2.q3`, `q6`, `misc.q8`).
  Transcribe with the brackets around the whole argument.
* Not in these pages, so never quote them as known results: identities for $\sin^{-1}(-x)$, $\cos^{-1}(-x)$,
  $\sin^{-1}x + \cos^{-1}x$, reciprocal arguments, and the sum or double formulae for $\tan^{-1}$. Get angles from
  the principal range, or substitute and use Class 11 formulae.
* In every substitution state the interval of $\theta$ and show that the new angle lies in the principal range
  before cancelling.
* Printed shared instructions: Exercise 2.1 `q1` to `q10` "Find the principal values of the following:", `q11`,
  `q12` "Find the values of the following:". Exercise 2.2 `q1`, `q2` "Prove the following:", `q3` to `q7` "Write the
  following functions in the simplest form:", `q8`, `q9` "Find the values of each of the following:", `q10` to
  `q12` "Find the values of each of the expressions in Exercises 16 to 18." (misprint: write "Find the value of
  the following expression:"). Miscellaneous `q1`, `q2` "Find the value of the following:", `q3` to `q10` "Prove
  that", `q11`, `q12` "Solve the following equations:". Each condition on $x$, $y$, $a$ is part of its question.
* MCQs (options (A) to (D)): `ex2.1.q13`, `q14`, `ex2.2.q13`, `q14`, `q15`, `misc.q13`, `q14`.
* Cards, concept images, video examples and post-video checks must not use the numbers of a textbook question.
* No question refers to a figure. Decide each diagram by the diagram prompt; a solution graph or unit circle
  helps only where the position of an angle against the principal range is the point.

## Watch (by item)

* Page 19: the first listed interval for sine is misprinted (see `book_errata`). Page 23: secant range misprint.
* Graphs on pages 20 to 25: each pair shows the function and its inverse; the thick part of the inverse graph is
  the principal branch. The graphs are concept images; draw the asymptotes of the cosecant, secant, tangent and
  cotangent pairs.
* `eg1`: use the closed interval for the principal range (the page prints it open).
* `eg3`: two parts with different intervals; part (ii) is only "proceeding as above" in print, so write it in full.
* `eg4`: interval $-\frac{3\pi}{2} < x < \frac{\pi}{2}$; add a line for $x = -\pi$, where $\tan\frac{x}{2}$ is
  undefined.
* `ex2.2.q5`: the interval contains $x = \frac{\pi}{2}$, where division by $\cos x$ fails; cover it.
* `eg6`: the book first writes the tempting wrong value and then rejects it. Keep that method, but label the first
  line clearly as a step that is not valid here.
* `misc.q10`: the printed hint "[Hint: Put $x = \cos 2\theta$]" belongs to the statement.
* `misc.q11`: give $x = \frac{\pi}{4}$ and state that all $x = n\pi + \frac{\pi}{4}$ satisfy the equation.
* `misc.q14`: test every root in the original equation.

## Author chunk table

| Chunk | Modules | Textbook questions | Page images to read |
|---|---|---|---|
| A | M1, M2 | 16 | `p01` to `p10`, `p16` (and `p15` for the summary) |
| B | M3, M4 | 33 | `p10` to `p15` (and `p02`, `p08` for the ranges) |

Video ids: `C2-V<module><nn>`, cards 01 to 49, questions 51 to 99 (for example `C2-V101`, `C2-V351`).
