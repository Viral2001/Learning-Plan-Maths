# Class 12, Chapter 4 "Determinants": module contract

Pages: `$SC/pages12_ch4/pNN.png`, printed page = 75 + NN (`p01` = 76, `p28` = 103).
Counts (from the page images): 19 solved examples; Exercise 4.1: 8, 4.2: 5, 4.3: 5, 4.4: 18, 4.5: 16;
Miscellaneous Exercise: 9. Total 80 textbook questions. Do not edit `chapter.py`.

## Read first: minus signs that are not drawn

The PDF draws a missing glyph for 12 minus signs. The page images (and any re-render) show a blank gap.
Use these corrected values.

| Page | Where | Correct |
|---|---|---|
| 96 (p21) | Example 18, matrix $A$, row 3 | $1, -2, 1$ |
| 98 (p23) | Example 19, statement | $\begin{bmatrix}1&-1&2\\0&2&-3\\3&-2&4\end{bmatrix}\begin{bmatrix}-2&0&1\\9&2&-3\\6&1&-2\end{bmatrix}$ |
| 99 (p24) | Example 19, line "or" | second matrix $\begin{bmatrix}-2&0&1\\9&2&-3\\6&1&-2\end{bmatrix}$ |
| 99 (p24) | Miscellaneous Exercise Q4 | $A=\begin{bmatrix}1&-2&1\\-2&3&1\\1&1&5\end{bmatrix}$ |

No other page has a missing glyph.

## Modules

### M1. Determinants and Their Expansion (short: "Determinants")

* Sections 4.1, 4.2, 4.2.1, 4.2.2, 4.2.3. Printed pages 76 to 82 (p01 to p07, up to the start of section 4.3).
* Questions (13): `eg1` (p77), `eg2` (77), `eg3` (80), `eg4` (80), `eg5` (81), `ex4.1.q1` (81), `ex4.1.q2` (81),
  `ex4.1.q3` (81), `ex4.1.q4` (81), `ex4.1.q5` (81), `ex4.1.q6` (82), `ex4.1.q7` (82), `ex4.1.q8` (82)
* Labels: `Introduction`, `D: determinant of a square matrix`, `Remarks: notation and square matrices`,
  `D: determinant of order one`, `D: determinant of order two`, `D: determinant of order three`,
  `Note: four steps together`, `Proof: expansions agree`, `Remarks: line and signs`, `P: determinant of kB`
* Misconceptions: MC1, MC2, MC3
* Watch:
  * M1 opens with the framing topic (`Introduction`) and "What You Already Know". The introduction links
    $a_1b_2 - a_2b_1$ to a unique solution of two equations. It also lists what the chapter covers.
  * Determinant as a function from square matrices to numbers (p77). Remarks p77: $|A|$ is not modulus; only
    square matrices have determinants.
  * p77 has the crossed arrows picture for order two (a concept image). pp78 to 80: the four steps along $R_1$,
    then $R_2$ (eq. 2) and $C_1$ (eq. 3); all three give the same six terms. $R_3, C_2, C_3$ are left to the
    reader: state that they agree. The Note on p79 says the four steps are applied together from then on.
  * Remarks p80: (i) most zeros, (ii) $+1$ or $-1$ by parity of $i+j$, (iii) $A = kB$ gives $|A| = k^n|B|$,
    $n = 1, 2, 3$ (with the book's $2 \times 2$ illustration). Add the reason.
  * Shared instructions: "Evaluate the determinants in Exercises 1 and 2." governs q1 and q2 (q2 has (i), (ii)).
    q5 has four parts; (iii) and (iv) are on p82. q7 has (i), (ii). q8 is multiple choice.
  * `eg4` statement is on p80, its solution on p81.

### M2. Area of a Triangle (short: "Area of a Triangle")

* Section 4.3. Printed pages 82 to 83 (p07, p08).
* Questions (7): `eg6` (p82), `eg7` (83), `ex4.2.q1` (83), `ex4.2.q2` (83), `ex4.2.q3` (83), `ex4.2.q4` (83),
  `ex4.2.q5` (83)
* Labels: `P: area of a triangle`, `Remarks: area, sign and collinearity`
* Misconceptions: MC4
* Watch:
  * Start from the coordinate formula of earlier classes (p82), then write it as the determinant, eq. (1).
  * Remarks: absolute value; both signs when the area is given; collinear points give area zero.
  * The line through two points by determinants appears only in `eg7`. Teach the method with your own points.
  * `eg7` keeps the "(Why?)" idea in the solution (A, B, P are collinear). Misprint: the determinant for ABD is
    $3k$, not $-3k$; $k = \pm 2$ still.
  * `ex4.2.q1`: "Find area of the triangle with vertices at the point given in each of the following", three parts.
    q3 and q4 have (i), (ii). q5 is multiple choice.
  * Triangle figures: concept images and, where useful, optional question or solution diagrams.

### M3. Minors and Cofactors (short: "Minors and Cofactors")

* Section 4.4. Printed pages 84 to 87 (p09 to p12, up to section 4.5).
* Questions (9): `eg8` (p84), `eg9` (84), `eg10` (85), `eg11` (86), `ex4.3.q1` (87), `ex4.3.q2` (87),
  `ex4.3.q3` (87), `ex4.3.q4` (87), `ex4.3.q5` (87)
* Labels: `Definition 1`, `Definition 2`, `Remark: order of a minor`, `P: expansion by cofactors`,
  `Proof: expansion by cofactors`, `P: other cofactors give zero`, `Proof: other cofactors give zero`
* Misconceptions: MC5, MC6
* Watch:
  * The remark on p85 says "in Example 21"; it means the determinant of Example 10.
  * Note on p85: $a_{11}A_{21} + a_{12}A_{22} + a_{13}A_{23} = 0$. The printed signs $(-1)^{1+1}, (-1)^{1+2},
    (-1)^{1+3}$ are wrong (use $2+1, 2+2, 2+3$). It uses "two identical rows give zero", which these pages no
    longer state as a property: justify it by direct expansion.
  * Shared instruction "Write Minors and Cofactors of the elements of following determinants:" governs q1 and q2
    (each has (i), (ii)). q5 is multiple choice; copy the four options exactly.

### M4. Adjoint and Inverse of a Matrix (short: "Adjoint and Inverse")

* Sections 4.5, 4.5.1. Printed pages 87 to 93 (p12 to p18, up to section 4.6).
* Questions (22): `eg12` (p88), `eg13` (90), `eg14` (91), `eg15` (92), `ex4.4.q1` (92), `ex4.4.q2` (92),
  `ex4.4.q3` (92), `ex4.4.q4` (92), `ex4.4.q5` (92), `ex4.4.q6` (92), `ex4.4.q7` (92), `ex4.4.q8` (93),
  `ex4.4.q9` (93), `ex4.4.q10` (93), `ex4.4.q11` (93), `ex4.4.q12` (93), `ex4.4.q13` (93), `ex4.4.q14` (93),
  `ex4.4.q15` (93), `ex4.4.q16` (93), `ex4.4.q17` (93), `ex4.4.q18` (93)
* Labels: `Definition 3`, `Remark: adjoint of order two`, `Theorem 1`, `Verification: Theorem 1`, `Definition 4`,
  `Definition 5`, `Theorem 2`, `Theorem 3`, `P: determinant of adjoint`, `Proof: determinant of adjoint`,
  `Theorem 4`, `Proof: Theorem 4`
* Misconceptions: MC7, MC8, MC9
* Watch:
  * p88 figure for order two: interchange $a_{11}, a_{22}$; change the signs of $a_{12}, a_{21}$ (concept image).
  * Theorem 1 "without proof" but verified for order three (pp88, 89). Theorems 2 and 3 without proof; keep the
    book's examples of a singular and a non-singular matrix (p89).
  * Remark pp89, 90: $|\operatorname{adj} A|\,|A| = |A|^3$ (answer the "Why?": a factor $|A|$ from each of three
    rows), so $|\operatorname{adj} A| = |A|^2$; in general $|A|^{n-1}$. The argument assumes $|A| \ne 0$.
  * Theorem 4: both directions, with the reason for every step. Its proof uses Theorem 3.
  * `eg13` runs on to p91; `eg15` finds the inverse from a matrix equation.
  * Shared instructions: "Find adjoint of each of the matrices" (q1, q2); "Verify $A(\operatorname{adj} A) =
    (\operatorname{adj} A)A = |A| I$" (q3, q4); "Find the inverse of each of the matrices (if it exists)" (q5 to
    q11; q8 to q11 are on p93). q17 and q18 are multiple choice.
  * Large module: use several teaching topics, each followed by its questions, in textbook order.

### M5. Systems of Linear Equations (short: "Linear Systems")

* Sections 4.6, 4.6.1. Printed pages 93 to 98 (p18 to p23, up to the Miscellaneous Examples).
* Questions (19): `eg16` (p95), `eg17` (95), `eg18` (96), `ex4.5.q1` (97), `ex4.5.q2` (97), `ex4.5.q3` (97),
  `ex4.5.q4` (97), `ex4.5.q5` (97), `ex4.5.q6` (97), `ex4.5.q7` (97), `ex4.5.q8` (97), `ex4.5.q9` (97),
  `ex4.5.q10` (97), `ex4.5.q11` (97), `ex4.5.q12` (97), `ex4.5.q13` (97), `ex4.5.q14` (97), `ex4.5.q15` (98),
  `ex4.5.q16` (98)
* Labels: `D: consistent and inconsistent system`, `Note: unique solutions only`, `Matrix form of a system`,
  `Derivation: matrix method`, `Case: singular matrix`
* Misconceptions: MC10, MC11
* Watch:
  * Case I (p94): derive $X = A^{-1}B$ step by step, with uniqueness. Case II (pp94, 95): $(\operatorname{adj} A)B
    \ne O$ means no solution; $= O$ means consistent (infinitely many) or inconsistent (none). Do not go on to
    solving infinitely-many-solution systems.
  * `eg18`: use the corrected row $1, -2, 1$ (table above). `eg17` ends on p96, `eg18` on p97.
  * Shared instructions: "Examine the consistency of the system of equations" (q1 to q6); "Solve system of linear
    equations, using matrix method" (q7 to q14). q11 has $\frac{3}{2}$ on a right side.
  * `ex4.5.q4` contains the parameter $a$: treat $a \ne 0$ and $a = 0$ separately.
  * q15: find $A^{-1}$, then use it (three equations on p98). q16: word problem in rupees (write the rupee sign
    as in the book, outside math, e.g. ₹$60$).

### M6. Mixed Revision (short: "Revision", `revision=True`)

* Sections "4.2 to 4.6.1". Printed pages 98 to 103 (p23 to p28).
* Questions (10): `eg19` (p98), `misc.q1` (99), `misc.q2` (99), `misc.q3` (99), `misc.q4` (99), `misc.q5` (99),
  `misc.q6` (99), `misc.q7` (100), `misc.q8` (100), `misc.q9` (100)
* Labels (both on the closing summary card): `Summary`, `Historical Note`
* Misconceptions (the module needs some; revisit these): MC8, MC11
* Watch:
  * Order: topic "Choosing the Right Method", `qtopic("Example")`, `qtopic("Miscellaneous Exercise")`, summary
    topic "Chapter Summary" (summary sheet and concept map from `chapter.py` as text; Historical Note pp103 as a
    `history` block; image only, no video).
  * `eg19` and `misc.q4`: corrected minus signs (table above).
  * p100: drop the stray line "Using properties of determinants in Exercises 11 to 15, prove that:" above q7.
    "Choose the correct answer" governs q8 and q9 (the printed numbers 17 to 19 are wrong). q8 options are four
    matrices; q9 options (A) to (D) are about $\operatorname{Det}(A)$.
  * Solve `misc.q1`, `q2`, `q5`, `q6` by expansion (properties of determinants are not available).
  * Do not teach the Summary's leftover heading about "properties". Spelling in the history: Vandermonde.
  * No portraits or people in any image.

## Author chunk table

| Chunk | Modules | Questions | Printed pages |
|---|---|---|---|
| A | M1, M2, M3 | 13 + 7 + 9 = 29 | 76 to 87 |
| B | M4 | 22 | 87 to 93 |
| C | M5, M6 | 19 + 10 = 29 | 93 to 103 |

## For every author

* Video ids `C4-V<module><nn>` (card videos 01 to 49, question videos 51 to 99), e.g. `C4-V101`, `C4-V451`.
* Write $\operatorname{adj} A$, determinants with `vmatrix`, matrices with `bmatrix`.
* Properties of determinants (row and column operations on a determinant) are deleted: never use them in a
  solution, hint, card or video, except the justified equal rows fact in the M3 note.
