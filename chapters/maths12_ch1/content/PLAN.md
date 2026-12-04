# Class 12, Chapter 1: Relations and Functions. Module contract

Pages: `$SC/pages12_ch1/pNN.png`, where `pNN` is printed page NN (1 to 17). Read your pages as images.
61 textbook questions: Examples 1 to 26, Exercise 1.1 (16), Exercise 1.2 (12), Miscellaneous Exercise (7).
There is no exercise after section 1.4. Each question id below belongs to exactly one module.

## Author chunk table

| Chunk | Modules | Textbook questions |
|---|---|---|
| A | M1, M2 (`m1.py`, `m2.py`) | 10 + 12 = 22 |
| B | M3 (`m3.py`) | 20 |
| C | M4, M5 (`m4.py`, `m5.py`) | 3 + 16 = 19 |

## Notation (all authors)

* Number sets: `$\mathbb{N}$` (starts at 1), `$\mathbb{Z}$`, `$\mathbb{R}$`; the non-zero reals are `$\mathbb{R}_*$`.
  A relation is `$R$`, so never use bold or italic R for the reals.
* Empty set `$\phi$`; "related to" `$a\,R\,b$`; equivalence class `$[a]$`; subset `$\subset$` as printed.
* Composition (printed "gof") is `$g \circ f$`; identity functions `$I_X$`, `$I_{\mathbb{N}}$`; inverse `$f^{-1}$`.
* Braces of a set inside a raw string: `\{ ... \}`.

## Page traps

* **Exercise 1.2 Q5**: the third case of the signum function shows as "1, if x < 0". The minus sign is an
  unreadable glyph in the file. Write `$-1$` for `$x < 0$`.
* **Example 12** (p9): the brace of the piecewise function does not display. It is `$x + 1$` if `$x$` is odd,
  `$x - 1$` if `$x$` is even.
* **Example 20** (p13 to 14): stray brace in `$R_2$` and `$\{x, y\} \in R_2$` written for `$(x, y) \in R_2$`; use the
  corrected forms (see `book_errata` in `chapter.py`).
* Binary operations are named on p1 and p16 but not taught. Do not teach them, or any composition or inverse
  theorem that is not on pp12 to 13 (no associativity, no `$(g \circ f)^{-1}$`).

## Rules for all modules

* Teaching cards and videos use **your own sets and functions**. Do not reuse a textbook question's data as a
  card example: congruent, similar, perpendicular or parallel relations; `$a \le b$`, `$a \le b^2$`, `$a \le b^3$`,
  `$b = a + 1$`, `$\{(1,2),(2,1)\}$`; `$|a - b|$` even or a multiple of 4; `$2x$`, `$4x + 3$`, `$3 - 4x$`, `$1 + x^2$`,
  `$x^2$`, `$x^3$`, `$x^4$`, `$3x$`, `$\frac1x$`, `$|x|$`, `$[x]$`, signum, `$\frac{x}{1+|x|}$`; `$\cos x$` with `$3x^2$`.
  The textbook's own illustrations named below (extreme relations, parity classes, classes modulo 3, the four
  mapping diagrams) belong in teaching cards.
* The counter-examples of the chapter misconceptions are for the Look Back card of the home module.
* `verify` has Python builtins, so finite relations can be tested directly, for example
  `"all((y, x) in {(1,2),(2,1)} for (x, y) in {(1,2),(2,1)})"`. In that namespace `R` is `Rational`, `N`, `S` and
  `E` are sympy objects: do not use them as names for sets. Every question whose text has no "show", "prove",
  "verify", "why" or "explain" must have a `verify`.
* Exercise and miscellaneous assignment over the chapter (35 questions): about 7 `a`, 16 `b`, 12 `c`. The
  per module split below is a guide.
* Video ids `C1-V<module><nn>`: card videos 01 to 49, question videos 51 to 99 (so `C1-V101`, `C1-V151`).

---

## M1: Relations and Their Types

* Short name: **Relations**. Sections 1.1, 1.2 (first part). Printed pages 1 to 3; Exercise 1.1 Q1 to Q6 on pp5 to 6.
* Questions (10): `eg1` (p2), `eg2`, `eg3`, `eg4` (p3), `ex1.1.q1` to `ex1.1.q5` (p5), `ex1.1.q6` (p6).
* Assignment guide for the 6 exercise questions: 1 `a`, 3 `b`, 2 `c`.
* Misconceptions: **MC1, MC2, MC3**.
* Recall sources are earlier classes (Cartesian product, relation in roster and set builder form, subsets,
  empty set).

| Topic | Refs it must tag | Questions topic after it |
|---|---|---|
| framing (hook card) | `Introduction` (the five student relations (i) to (v) of p1; give no definition) | |
| What You Already Know (recall card) | | |
| A relation as a set of pairs | `D: relation from A to B`, `Remark: the notation a R b` | |
| Two extreme relations | `Illustration: two extreme relations`, `Definition 1`, `Definition 2`, `D: trivial relations` | Example: `eg1` |
| Reflexive, symmetric, transitive; equivalence relation | `Definition 3`, `Definition 4` (one or two cards, as you judge; more is better than a crowded card) | Example: `eg2`, `eg3`, `eg4`; Exercise 1.1: `ex1.1.q1` to `ex1.1.q6` |
| Look Back: Relations | | |

Watch:
* `ex1.1.q1` is one question with (i) to (iv) and (v)(a) to (e): nine relations. Put the shared instruction and
  every part in the statement. Its video has at most 4 minutes: use one verdict table, work (i) to (iv) and treat
  (v) briefly. State the everyday assumptions for (v). (ii) and (v)(d) are transitive vacuously.
* `eg3` has a figure: horizontal lines L1 (bottom) and L3 (top), vertical segment L2 joining them. It is a
  solution figure.
* The Remark on p2 also recalls the two ways of writing a relation (roster and set builder), with the
  illustration `$b = a + 1$` on `$\{1,2,3,4\}$`. Teach the notation with your own rule.

## M2: Equivalence Relations and Equivalence Classes

* Short name: **Equivalence**. Section 1.2 (second part). Printed pages 3 to 7.
* Questions (12): `eg5` (p3), `eg6` (p4, solution p5), `ex1.1.q7` to `ex1.1.q14` (p6), `ex1.1.q15`, `ex1.1.q16` (p7).
* Assignment guide for the 10 exercise questions: 2 `a`, 4 `b`, 4 `c`.
* Misconceptions: **MC4, MC5**.

| Topic | Refs it must tag | Questions topic after it |
|---|---|---|
| Proving that a relation is an equivalence relation (method, own relation) | | Example: `eg5` |
| Even and odd integers: equivalence classes | `Illustration: even and odd integers`, `D: equivalence class`, `P: equivalence classes partition the set` | |
| From a partition back to a relation | `P: a partition gives an equivalence relation`, `Illustration: integers by remainder on division by 3` | Example: `eg6`; Exercise 1.1: `ex1.1.q7` to `ex1.1.q16` |
| Look Back: Equivalence | | |

Watch:
* The parity discussion on p4 continues `eg5`: E, O, `$[0] \ne [1]$`, `$[0] = [2r]$`, `$[1] = [2r+1]$`, then the three
  conditions (i) to (iii) for a general equivalence relation. Modulo 3: the three listed sets, `$A_1 = [3r]$`,
  `$A_2 = [3r+1]$`, `$A_3 = [3r+2]$`. The chapter gives no printed proof of the partition result; mark any reason as added.
* The summary (p16) defines `$[a]$` as the set of all `$b$` related to `$a$`; use that definition.
* `ex1.1.q9`: set `$\{x \in \mathbb{Z} : 0 \le x \le 12\}$`, two relations, and the closing instruction
  "Find the set of all elements related to 1 in each case".
* `ex1.1.q10`: five open parts. Give your own relations, different from M1's card examples and from MC3 where possible.
  `verify` all five.
* `ex1.1.q11`: points in a plane; solution figure (circle with centre the origin through P).
  `ex1.1.q12`: triangles 3, 4, 5; 5, 12, 13; 6, 8, 10. `ex1.1.q14`: line `$y = 2x + 4$`; a line counts as parallel to itself.
* `ex1.1.q15`, `ex1.1.q16` are MCQs: options (A) to (D) on their own lines.

## M3: One-One, Onto and Bijective Functions

* Short name: **Types of Functions**. Section 1.3. Printed pages 7 to 11.
* Questions (20): `eg7`, `eg8` (p8), `eg9`, `eg10`, `eg11` (p9), `eg12` (p9, solution p10), `eg13`, `eg14` (p10),
  `ex1.2.q1` to `ex1.2.q3` (p10), `ex1.2.q4` to `ex1.2.q12` (p11).
* Assignment guide for the 12 exercise questions: 2 `a`, 6 `b`, 4 `c`.
* Misconceptions: **MC6, MC7, MC8**.

| Topic | Refs it must tag | Questions topic after it |
|---|---|---|
| Mapping diagrams; one-one and many-one | `Illustration: four mapping diagrams`, `Definition 5` | |
| Onto and bijective functions | `Definition 6`, `P: onto means range equals co-domain`, `Definition 7` | Example: `eg7`, `eg8`, `eg9` |
| Testing a rule on N, Z and R (own functions) | | Example: `eg10` to `eg14` |
| Finite and infinite sets | `P: finite set, one-one exactly when onto` | Exercise 1.2: `ex1.2.q1` to `ex1.2.q12` |
| Look Back: Types of Functions | | |

Watch:
* The four diagrams (p8), `$X_1 = \{1,2,3,4\}$` each time:
  `$f_1$` into `$\{a,b,c,d,e,f\}$`: 1 to a, 2 to b, 3 to d, 4 to c (one-one, not onto).
  `$f_2$` into `$\{a,b,c,d,e,f\}$`: 1 to b, 2 to b, 3 to c, 4 to d (neither).
  `$f_3$` into `$X_3 = \{a,b,c\}$`: 1 to a, 2 to a, 3 to b, 4 to c (onto, many-one).
  `$f_4$` into `$X_4 = \{a,b,c,d\}$`: 1 to b, 2 to c, 3 to a, 4 to d (bijective).
* The finite set remark (p10) comes after `eg13` and `eg14` and cites `eg8` and `eg10` for infinite sets.
  The card before `eg13` must not state the result.
* Printed graphs: `eg9` (line `$y = 2x$`) and `eg11` (`$y = x^2$` with the equal images of `$-1$` and 1). Keep the
  "(Why?)" of `eg11` and answer it in the solution.
* `ex1.2.q1` has a second question (domain replaced by `$\mathbb{N}$`, co-domain still `$\mathbb{R}_*$`).
  `ex1.2.q2` has parts (i) to (v); `ex1.2.q7` parts (i), (ii). `ex1.2.q3` greatest integer `$[x]$`, `ex1.2.q4` modulus,
  `ex1.2.q5` signum (see page traps): decide on graphs. `ex1.2.q9` is piecewise:
  `$\frac{n+1}{2}$` for odd `$n$`, `$\frac{n}{2}$` for even `$n$`. `ex1.2.q10`: `$A = \mathbb{R} - \{3\}$`,
  `$B = \mathbb{R} - \{1\}$`, `$f(x) = \frac{x-2}{x-3}$`. `ex1.2.q11` (`$x^4$`) and `q12` (`$3x$`) are MCQs.

## M4: Composition and Invertible Functions

* Short name: **Composition**. Section 1.4. Printed pages 12 to 13.
* Questions (3): `eg15`, `eg16` (p12), `eg17` (p12, solution p13). No exercise.
* Misconceptions: **MC9, MC10, MC11**.

| Topic | Refs it must tag | Questions topic after it |
|---|---|---|
| Composing two functions | `Definition 8`, `Illustration: picture of a composition` | Example: `eg15`, `eg16` |
| Invertible functions and the inverse | `Definition 9`, `P: invertible exactly when one-one and onto` | Example: `eg17` |
| Look Back: Composition | | |

Watch:
* The module is short in questions, not in ideas: give composition and inverse enough cards (order of the two
  functions, domains that must match, `$I_X$` and `$I_Y$`, finding an inverse by solving `$y = f(x)$`, proving
  invertibility without finding the inverse) and a partly worked example of your own.
* The picture of composition: sets A, B, C with `$x$`, `$f(x)$`, `$g(f(x))$`; arrows `$f$`, `$g$` and a lower arrow
  `$g \circ f$` from A to C.
* The link "invertible exactly when one-one and onto" is stated on p12 without a printed proof; mark any reason as added.
* `eg15`: `$f : \{2,3,4,5\} \to \{3,4,5,9\}$`, `$g : \{3,4,5,9\} \to \{7,11,15\}$`; solution figure is natural.
  `eg17`: `$Y = \{y \in \mathbb{N} : y = 4x+3 \text{ for some } x \in \mathbb{N}\}$`; follow the book's method.

## M5: Mixed Revision (`revision=True`)

* Short name: **Revision**. Sections 1.2 to 1.4. Printed pages 13 to 17.
* Questions (16): Miscellaneous Examples `eg18`, `eg19` (p13), `eg20` (p13, solution to p14), `eg21` to `eg24` (p14),
  `eg25` (p14, solution p15), `eg26` (p15); Miscellaneous Exercise `misc.q1` to `misc.q5` (p15), `misc.q6`,
  `misc.q7` (p16).
* Assignment guide for the 7 miscellaneous questions: 2 `a`, 3 `b`, 2 `c`.
* Misconceptions: **MC12** (home), also list **MC4, MC8**.

| Topic | Refs it must tag | Questions topic after it |
|---|---|---|
| Choosing the Right Method (several cards: mixed relation proofs; counting functions and relations on a small set; equal functions and sums of functions) | `D: equal functions` | Example: `eg18` to `eg26`; Miscellaneous Exercise: `misc.q1` to `misc.q7` |
| Chapter Summary (`kind="summary"`): summary sheet card, then concept map and history card | `Summary`, `Historical Note` | |

Watch:
* No separate Look Back topic is needed. Put MC12 with its counter-example in a `watch_for` on the summary
  sheet card, which comes after `eg25` and `eg26`; no earlier card should give that idea away.
* Counting cards must not solve `eg22` to `eg24`, `misc.q4`, `misc.q6` or `misc.q7` in disguise: use other pairs
  or another small set.
* `eg19`: ordered pairs of positive integers, `$(x,y)\,R\,(u,v) \Leftrightarrow xv = yu$`.
  `eg25`: `$I_{\mathbb{N}} + I_{\mathbb{N}}$`. `eg26`: `$\sin x$`, `$\cos x$` on `$[0, \frac{\pi}{2}]$`.
* `misc.q1`: `$f : \mathbb{R} \to \{x \in \mathbb{R} : -1 < x < 1\}$`, `$f(x) = \frac{x}{1+|x|}$`.
  `misc.q5`: `$A = \{-1,0,1,2\}$`, `$B = \{-4,-2,0,2\}$`, `$f(x) = x^2 - x$`, `$g(x) = 2\left|x - \frac12\right| - 1$`;
  keep the printed hint (definition of equal functions) in the statement.
  `misc.q6`, `misc.q7` are MCQs with options 1, 2, 3, 4.
* History card: Descartes (1637), James Gregory (1667), Leibnitz (1673, 1714), John Bernoulli (1718),
  Euler (1734), Lagrange (1793), Dirichlet, Cantor. Take the facts from p17 only, with corrected spellings.
