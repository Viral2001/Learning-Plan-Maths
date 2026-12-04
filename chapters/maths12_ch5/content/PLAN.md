# Class 12 Chapter 5, Continuity and Differentiability: module contract

Pages: `$SC/pages12_ch5/pNN.png`, printed page = NN + 103 (p01 = 104, p43 = 146). Inventory labels, misconception
ids and book misprints live in `content/chapter.py`; use the labels exactly. Textbook total: 43 solved examples +
115 exercise questions + 22 miscellaneous = **180**.

## Modules

| Module | Title (short) | Sections | Printed pages (PNG) | Examples | Exercise questions | Total |
|---|---|---|---|---|---|---|
| M1 | Continuity at a Point and on a Domain (Continuity) | 5.1, 5.2 | 104 to 112, 116 to 117 (p01-p09, p13-p14) | eg1 to eg15 | ex5.1.q1 to q18 | 33 |
| M2 | Algebra and Composition of Continuous Functions (Continuity Rules) | 5.2.1 | 113 to 115, 117 to 118 (p10-p12, p14-p15) | eg16 to eg20 | ex5.1.q19 to q34 | 21 |
| M3 | Differentiability and the Chain Rule (Chain Rule) | 5.3, 5.3.1 | 118 to 122 (p15-p19) | eg21 | ex5.2.q1 to q10 | 11 |
| M4 | Implicit and Inverse Trigonometric Derivatives (Implicit Derivatives) | 5.3.2, 5.3.3 | 122 to 125 (p19-p22) | eg22 to eg24 | ex5.3.q1 to q15 | 18 |
| M5 | Exponential and Logarithmic Functions (Exponentials and Logs) | 5.4 | 125 to 130 (p22-p27) | eg25, eg26 | ex5.4.q1 to q10 | 12 |
| M6 | Logarithmic Differentiation (Log Differentiation) | 5.5 | 130 to 134 (p27-p31) | eg27 to eg30 | ex5.5.q1 to q18 | 22 |
| M7 | Parametric Forms and Second Order Derivatives (Parametric and Second Order) | 5.6, 5.7 | 134 to 140 (p31-p37) | eg31 to eg38 | ex5.6.q1 to q11, ex5.7.q1 to q17 | 36 |
| M8 | Mixed Revision (Revision), `revision=True` | 5.2 to 5.7, Summary | 140 to 146 (p37-p43) | eg39 to eg43 | misc.q1 to q22 | 27 |

Each id of the chapter appears in exactly one module.

## Author chunks

| Chunk | Modules | Textbook questions |
|---|---|---|
| A | M1 | 33 |
| B | M2, M3 | 32 |
| C | M4, M5 | 30 |
| D | M6 | 22 |
| E | M7 | 36 |
| F | M8 | 27 |
| Total | 8 modules | 180 |

## Rules for every author of this chapter

* `log x` is the natural logarithm (base e). The chapter says so on p127; M5 teaches it. In `verify` use `log`,
  and `E` or `exp` for the number e (`e` is a plain symbol). `lambda` is a Python word: use `k` for it, and `k`
  for the constant kappa. Capital constants A, B are not defined in `verify`: use `a`, `b`.
* Cosecant is `\operatorname{cosec}`. Piecewise functions use `cases` inside one `$...$` span.
* Greatest integer function is written `$[x]$` as in the chapter.
* `verify` for implicit derivatives: compare the stated result with `-diff(F, x)/diff(F, y)` for `F = 0`
  (symbols x, y), or check at a point on the curve. For piecewise continuity use one sided
  `limit(..., x, c, '-')` and `limit(..., x, c, '+')`.
* Where a question needs a domain that the chapter does not state (log of a base, square root), say in the
  solution which domain is assumed. Do not add it to the question statement.
* Derivatives of inverse functions after a substitution: state the interval on which
  `sin^{-1}(sin t) = t` (and the like) is being used, and check it against the given domain of x.
* Video ids `C5-V<module digit><nn>`: card videos 01 to 49, question videos 51 to 99.
* Assign exercise and miscellaneous questions about 20% `a`, 45% `b`, 35% `c` inside each module.
* Teaching examples and post-video questions use functions of your own; many textbook items are small variants
  of each other, so compare with the whole exercise before choosing numbers.
* Tools are written later by the tool writer; authors add none.

## M1: Continuity at a Point and on a Domain

* `short="Continuity"`, sections "5.1, 5.2", pages "104 to 112, 116 to 117".
* Questions: eg1 to eg15 (pages: eg1-eg4 p106, eg5-eg6 p107, eg7-eg9 p108, eg10-eg11 p110, eg12-eg13 p111,
  eg14-eg15 p112); ex5.1.q1 to q13 (p116), ex5.1.q14 to q18 (p117).
* Tags: `Introduction`, `Two informal examples`, `Definition 1`, `D: point of discontinuity`, `Definition 2`,
  `D: continuity on a closed interval`, `Note: end points and one point domain`, `Infinity near zero`,
  `Note: pen lifted where undefined`.
* Misconceptions: MC1, MC2, MC3.
* Suggested order: framing; What You Already Know; Continuity at a Point (two informal examples, Definition 1 and
  its rephrasing, point of discontinuity) then eg1-eg4, ex5.1.q1, q2; Continuous Functions (Definition 2, closed
  interval, one sided limits at the ends, singleton domain) then eg5-eg9, ex5.1.q3-q5; Behaviour of 1/x Near 0
  (two tables, plus and minus infinity are not real numbers, graph; no questions of its own); Points of Discontinuity of Functions in Pieces (cases method, pen lifted only where undefined) then
  eg10-eg13, ex5.1.q6-q13; Polynomials, Step Functions and Unknown Constants then eg14, eg15, ex5.1.q14-q18;
  Look Back.
* Watch:
  - Shared instruction "Find all points of discontinuity of f, where f is defined by" governs q6 to q12 only.
    q13 has its own wording. "Discuss the continuity of the function f, where f is defined by" governs q14 to q16.
  - ex5.1.q3 has parts (a) to (d); keep the four parts and their excluded points (x not 5, x not minus 5).
  - q14 is defined only on 0 to 10; q7 and q16 have three pieces: read the inequality signs on the page image.
  - Figures on p104-p105 (two step graphs), p109 (graph of 1/x, tables 5.1 and 5.2), p110 (graphs for eg10 and
    eg11), p111 (eg12 and eg13), p112 (greatest integer graph for eg15). Give the solved examples that use a
    graph a solution diagram.
  - Misprints: the 1/x graph label (-1/3, 3) should be (-1/3, -3); the eg11 graph omits the filled point (1, 0).
  - eg3 and eg7 both concern the modulus function; eg7 uses eg3.
  - eg12: the function is not defined at 0, so it is continuous on its whole domain.

## M2: Algebra and Composition of Continuous Functions

* `short="Continuity Rules"`, sections "5.2.1", pages "113 to 115, 117 to 118".
* Questions: eg16, eg17 (p114), eg18-eg20 (p115); ex5.1.q19 to q24 (p117), ex5.1.q25 to q34 (p118).
* Tags: `Theorem 1`, `Proof: Theorem 1 for sums`, `Remarks: constant multiple and reciprocal`,
  `Fact: sine tends to zero`, `Remark: cosine continuity`, `Recall: composite function`, `Theorem 2`.
* Misconceptions: MC4.
* Suggested order: Algebra of Continuous Functions (Theorem 1, printed proof of the sum, prove the other three
  parts as the reader's task, two remarks) then eg16; Continuity of Trigonometric Functions (the substitution
  x = c + h, limits of sine and cosine at 0, cosine remark) then eg17, eg18, ex5.1.q19-q25; Choosing Constants
  that Make a Function Continuous then ex5.1.q26-q30; Continuity of Composite Functions (Theorem 2, stated without
  proof) then eg19, eg20, ex5.1.q31-q34; Look Back.
* Watch:
  - Shared instruction "Find the values of k so that the function f is continuous at the indicated point in
    Exercises 26 to 29" must be in q26, q27, q28 and q29, each with its point.
  - q18 uses lambda, asks about x = 0 and also x = 1. q21 has parts (a) to (c). q22 names four functions: give the
    domain of each.
  - eg16 uses eg14 (polynomials are continuous, taught in M1). eg20 uses eg7.
  - eg17 needs both the limit of sin h (0) and of cos h (1); only the first is announced on the page.
  - q23 uses the Class 11 limit of sin x over x; q24 needs the squeeze argument.

## M3: Differentiability and the Chain Rule

* `short="Chain Rule"`, sections "5.3, 5.3.1", pages "118 to 122".
* Questions: eg21 (p121); ex5.2.q1 to q10 (p122).
* Tags: `D: derivative`, `P: rules and standard derivatives`, `D: differentiability`, `Theorem 3`,
  `Proof: Theorem 3`, `Corollary 1`, `Proof: modulus not differentiable at 0`, `Derivation: composite power example`,
  `Theorem 4`, `P: chain rule for three functions`.
* Misconceptions: MC5, MC6.
* Suggested order: The Derivative and Differentiability (definition at a point and as a function, notation, three
  rules, table 5.3, one sided derivatives, closed and open intervals); Differentiable Implies Continuous (Theorem 3,
  every step, Corollary 1, converse fails for the modulus); The Chain Rule (the cube of 2x + 1 two ways, Theorem 4
  stated without proof, three functions) then eg21, ex5.2.q1-q8; Where a Derivative Fails to Exist then ex5.2.q9,
  q10; Look Back.
* Watch:
  - Shared instruction "Differentiate the functions with respect to x" governs ex5.2.q1 to q8.
  - q7 is twice the square root of cot of x squared. q10 is the greatest integer function on 0 to 3.
  - q9, q10 need one sided difference quotients; a sketch is a sensible optional solution diagram.

## M4: Implicit and Inverse Trigonometric Derivatives

* `short="Implicit Derivatives"`, sections "5.3.2, 5.3.3", pages "122 to 125".
* Questions: eg22, eg23 (p123), eg24 (p124); ex5.3.q1 to q15 (p125).
* Tags: `D: explicit and implicit functions`, `Remark: inverse trig continuity`, `P: inverse trig derivatives`.
* Misconceptions: MC7, MC8.
* Suggested order: Explicit and Implicit Functions (the two relations of p122, differentiate term by term) then
  eg22, eg23, ex5.3.q1-q8; Derivatives of Inverse Trigonometric Functions (continuity stated without proof, the
  table with domains, derive inverse cosine and inverse tangent in the card; the inverse sine derivation is eg24)
  then eg24; Simplifying by Substitution then ex5.3.q9-q15; Look Back.
* Watch:
  - "Find dy/dx in the following" governs all of ex5.3.
  - q9 gives **no interval**: state both branches (|x| < 1 and |x| > 1).
  - q10 to q15 each carry an interval; copy it exactly. q15 is an inverse secant.
  - eg23 states the condition y not equal to (2n + 1) pi.
  - The table on p124 is misprinted (f^1, "Domain off"): print f'(x) and domain of f'.

## M5: Exponential and Logarithmic Functions

* `short="Exponentials and Logs"`, sections "5.4", pages "125 to 130".
* Questions: eg25, eg26 (p129; eg26 (iii), (iv) finish on p130); ex5.4.q1 to q10 (p130).
* Tags: `Growth of powers and exponentials`, `Definition 3`, `P: exponential features`, `D: natural exponential and e`,
  `Definition 4`, `D: logarithmic function`, `Note: log means base e`, `P: logarithm features`, `P: change of base`,
  `Proof: change of base`, `P: log of product, power, quotient`, `Proof: log of a product`, `Theorem 5`.
* Misconceptions: MC9.
* Suggested order: Growth Faster than Any Power (curves y = x to x^4 and 10^x, the 10^x against x^100 comparison);
  Exponential Functions (Definition 3, five features, common and natural exponential, the series for e); Logarithms
  as Inverses (Definition 4, numerical instances, the function from positive reals to reals, six observations,
  mirror image in y = x); Laws of Logarithms (change of base and product with proofs, power and quotient left to the
  reader: prove them) then eg25; Derivatives of e^x and log x (Theorem 5, no proof) then eg26, ex5.4.q1-q10; Look Back.
* Watch:
  - Figures on p126 (growth), p127 (logs to bases 2, e, 10), p128 (e^x, log x and y = x).
  - p129 drops the base b on the right in two laws: restore it.
  - eg26 has four parts. ex5.4.q6 is a sum of five exponentials with powers x to x^5 (written with dots).
  - q9 says x > 0 but is not defined at x = 1: say so in the solution.
  - Many statements of 5.4 are motivational and unproved; say so, do not invent proofs.

## M6: Logarithmic Differentiation

* `short="Log Differentiation"`, sections "5.5", pages "130 to 134".
* Questions: eg27, eg28 (p131), eg29 (p132), eg30 (p132; solution to p133); ex5.5.q1 to q18 (p134).
* Tags: `D: logarithmic differentiation`, `Derivation: logarithmic differentiation`, `Note: positivity for logarithms`.
* Misconceptions: MC10.
* Suggested order: The Method (form u(x) to the v(x), derivation, positivity) then eg27, eg28, eg29, ex5.5.q1-q5;
  Sums of Variable Powers (split into separate terms; never take the log of a sum) then eg30, ex5.5.q6-q11;
  Relations with Variable Powers then ex5.5.q12-q15; Products of Several Functions then ex5.5.q16-q18; Look Back.
* Watch:
  - "Differentiate the functions given in Exercises 1 to 11 w.r.t. x" governs q1 to q11; "Find dy/dx of the
    functions given in Exercises 12 to 15" governs q12 to q15.
  - Read exponents on the page image: q6 has exponent 1 + 1/x on the second term; q10 has exponent x cos x;
    q11 has exponent 1/x on (x sin x).
  - q16 also asks for f'(1). q17 asks three methods and whether they agree. q18 asks two methods.
  - eg28 gives the derivative of a^x two ways.

## M7: Parametric Forms and Second Order Derivatives

* `short="Parametric and Second Order"`, sections "5.6, 5.7", pages "134 to 140".
* Questions: eg31, eg32 (p135), eg33, eg34 (p136), eg35-eg37 (p138), eg38 (p139); ex5.6.q1 to q11 (p137);
  ex5.7.q1 to q11 (p139), ex5.7.q12 to q17 (p140).
* Tags: `D: parametric form`, `Derivation: parametric derivative`, `Note: answer in the parameter`,
  `D: second order derivative`, `Remark: higher order derivatives`.
* Misconceptions: MC11, MC12.
* Suggested order: Parametric Form and Its Derivative then eg31, eg32, eg33; Answers in the Parameter and
  Parametrising a Curve then eg34, ex5.6.q1-q11; Second Order Derivative (all notations, higher orders) then eg35,
  ex5.7.q1-q10; Relations Between y and Its Derivatives then eg36-eg38, ex5.7.q11-q17; Look Back.
* Watch:
  - "If x and y are connected parametrically by the equations given in Exercises 1 to 10, without eliminating the
    parameter, find dy/dx" governs ex5.6.q1 to q10. "Find the second order derivatives of the functions given in
    Exercises 1 to 10" governs ex5.7.q1 to q10.
  - ex5.6.q7 has a square root of cos 2t in both denominators; q8 has log tan(t/2) inside the bracket;
    q11 is a square root of a to an inverse sine or cosine power (a > 0 assumed).
  - ex5.7.q12 wants the answer in terms of y alone. q13 and q17 use the notation y_1, y_2.
  - eg38 gives two solutions; keep both.
  - eg34 has an unbalanced bracket in print.

## M8: Mixed Revision

* `short="Revision"`, `revision=True`, sections "5.2 to 5.7", pages "140 to 146".
* Questions: eg39 (p140, ends p141), eg40 (p141, ends p142), eg41, eg42 (p143; eg42 ends p144), eg43 (p144);
  misc.q1 to q10 (p144), misc.q11 to q22 (p145).
* Tags: `Summary`.
* Misconceptions: MC13 (home), and list MC5, MC8, MC10 again.
* Order: teaching topic Choosing the Right Method; qtopic Example (eg39-eg43); qtopic Miscellaneous Exercise
  (q1-q22); `kind="summary"` topic Chapter Summary (summary sheet and concept map as text, image only).
* Watch:
  - "Differentiate w.r.t. x the function in Exercises 1 to 11" governs misc.q1 to q11; keep each interval.
  - **eg40 has two real errors.** Part (i): the printed answer -1 holds only for -pi/2 < x < pi/2; in general the
    derivative is -cos x/|cos x| where cos x is not 0. Part (iii): the printed derivative holds only for x < 0; for
    x > 0 it has the opposite sign, and there is no derivative at 0. Follow the book's method, state the interval, and
    give the other branch in the solution, answer and video. Part (ii): derivative 1/2 is right on the whole domain,
    which is all reals except odd multiples of pi (the page words this wrongly).
  - eg41: work on 0 < x < pi. eg42: take t > 0 and t not 1 (a general positive power needs a positive base).
  - misc.q12: the interval contains t = 0, where dx/dt = 0; give the result for t not 0 and say so.
  - misc.q14: the printed line reads "for , -1 < x < 1" (stray comma).
  - misc.q15: the expression is -c on the upper arc and c on the lower arc: constant on each arc, independent of a, b.
  - misc.q19 asks for the cosine sum formula by differentiating the sine one (say which letter is the variable).
    misc.q20 needs an example with exactly two corners and a justification (graph: solution diagram). misc.q21 is a
    determinant with only the first row depending on x. misc.q22: derivatives exist on -1 < x < 1.
