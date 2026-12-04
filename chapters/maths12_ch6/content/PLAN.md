# Class 12, Chapter 6, Application of Derivatives: module contract

Pages: image `pNN.png` is printed page `146 + NN` (p01 = 147, p40 = 186). Video ids `C6-V<module><nn>`
(card videos 01 to 49, question videos 51 to 99). Misconception ids and inventory labels are defined in
`chapter.py`; tag each label below in the `refs` of at least one card of the owning module, spelled exactly.

## Counts (from the page images)

| Block | Count | Pages |
|---|---|---|
| Solved examples | 37 (eg1 to eg37; eg30 to eg37 are the miscellaneous examples) | 148 to 183 |
| Exercise 6.1 | 18 | 150 to 152 |
| Exercise 6.2 | 19 | 158 to 159 |
| Exercise 6.3 | 29 | 174 to 177 |
| Miscellaneous Exercise | 16 | 183 to 185 |
| Total textbook questions | 119 | |

## Rules for every author

* Not in these pages, so not taught: equations of tangents and normals, and approximations by differentials.
  The printed introduction promises both; the opening card and video must not. Short slope segments drawn on a
  graph to show the sign of $f'$ are fine. No integration.
* Printing slips are listed in `chapter.py` `book_errata`. Use the corrected form in student text.
* `verify`: Euler's number is `E`, `log` is natural. Fractional powers of negative numbers (Example 28 and
  any cube root) need `real_root(x, 3)`; plain `x**R(1,3)` gives a complex root.
* Teaching cards, post-video checks and misconception examples use numbers of your own, never a textbook
  question's function or data.
* Multi-part items (6.2 Q6; 6.3 Q1, Q2, Q3, Q5) may need a question video longer than the usual 2 to 4
  minutes. Stay well under 12 and keep a pause about every 2 to 3 minutes.

## M1. Rate of Change of Quantities

* short: `Rates of Change`. sections `["6.1", "6.2"]`. pages 147 to 152 (p01 to p06). 24 questions.
* Questions: `eg1` `eg2` `eg3` `eg4` `eg5` `eg6`; `ex6.1.q1` to `ex6.1.q18` (every number).
* Labels: `Introduction`, `D: rate of change`, `Derivation: related rates`, `Note: sign of dy/dx`,
  `D: marginal cost and revenue`.
* Misconceptions: MC1, MC2, MC3.
* Watch:
  * M1 only: framing topic (hook; the chapter opening and the quotation may be used), then "What You Already Know".
  * Cover $\frac{dy}{dx}$, its value at $x = x_0$, and $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$ with $\frac{dx}{dt} \ne 0$.
  * Marginal cost and marginal revenue are defined inside Examples 5 and 6; define them in a card too.
  * Example 1 and Q1, Q9, Q17: a rate with respect to the radius is per unit of radius, not per second.
    Say so; keep the question wording as printed.
  * Example 4 and Q7 have parts (a), (b). Example 5 answer is printed as 30.02 (nearly); the exact value is 30.015.
  * Q10 mixes metres (lengths) and cm per second (rate). Q12, Q13 have fractions in the data: read them on p05.
  * Q17 and Q18 share "Choose the correct answer"; Q18 is on p06.
  * Figures are likely needed for the ladder (Q10) and the sand cone (Q14); decide each by the diagram prompt.

## M2. Increasing and Decreasing Functions

* short: `Increasing and Decreasing`. sections `["6.3"]`. pages 152 to 159 (p06 to p13). 26 questions.
* Questions: `eg7` `eg8` `eg9` `eg10` `eg11` `eg12` `eg13`; `ex6.2.q1` to `ex6.2.q19` (every number).
* Labels: `Graph of the square function`, `Definition 1`, `Graphs: increasing and decreasing`, `Definition 2`,
  `Theorem 1`, `Proof: Theorem 1`, `Remark: generalised test`, `Method: sign table`.
* Misconceptions: MC4, MC5.
* Watch:
  * Page 152 has the graph of $x^2$ with two value tables (left and right of the origin). Good Explore material.
  * Definition 1 has five parts: increasing ($\le$), decreasing ($\ge$), constant, strictly increasing, strictly
    decreasing. Keep the inequalities exact. The chapter summary words "increasing" strictly; follow Definition 1.
  * The third graph on p153 is a constant segment: call it neither strictly increasing nor strictly decreasing.
  * Theorem 1 needs $f$ continuous on $[a, b]$ and differentiable on $(a, b)$. Its proof uses the Mean Value
    Theorem, which the preceding chapter of this edition does not contain: state it first, as a result used
    without proof. The printed proof argues with $f' > 0$; give that and the $f' \ge 0$ conclusion, then prove
    (b) and (c), which are left to the reader.
  * The Remarks (p154): $f' > 0$ inside an interval and $f$ continuous on it gives increasing; likewise decreasing.
  * Examples 10 to 13 use number lines (and tables in 11 and 13). Example 12 first gets half-open intervals, then
    closes them by continuity: follow it.
  * Q6 (a) to (e) share one instruction ("strictly increasing or decreasing"). Q12, Q13 (B), (C) lack brackets in
    print: open intervals. Q12 has two correct options. Q12, Q13, Q19 are multiple choice.

## M3. Maxima, Minima and the Derivative Tests

* short: `Local Maxima and Minima`. sections `["6.4"]`. pages 159 to 167 (p13 to p21); its exercise questions
  are on pages 174 and 175 (p28, p29). 12 questions.
* Questions: `eg14` `eg15` `eg16` `eg17` `eg18` `eg19` `eg20` `eg21`; `ex6.3.q1` `ex6.3.q2` `ex6.3.q3` `ex6.3.q4`.
* Labels: `Motivating problems`, `Definition 3`, `Remark: extrema from graphs`, `Note: restricted domain`,
  `Remark: including end points`, `D: monotonic function`, `P: end point results`, `D: turning points`,
  `Definition 4`, `Argument: zero slope at turning points`, `Theorem 2`, `Remark: converse of Theorem 2`,
  `D: critical point`, `Theorem 3`, `D: point of inflection`, `Note: local extreme values`,
  `Graph: kinds of extrema`, `Remark: no sign change`, `Theorem 4`, `Note: twice differentiable`.
* Misconceptions: MC6, MC7, MC8, MC9.
* Suggested order: extreme values on an interval (then eg14 to eg16, Q1, Q2); local extrema, Theorem 2 and
  critical points; first derivative test (eg17 to eg19); second derivative test (eg20, eg21, Q3, Q4); Look Back.
  This is the densest theory of the chapter: use enough cards.
* Watch:
  * The three motivating problems (orange grove, ball from a building, helicopter with the soldier at $(1, 2)$)
    are hooks, not question cards. Do not confuse the third with Example 29.
  * Definition 3 is printed with strict inequalities: state it with $\ge$ and $\le$. Definition 4: interior point.
  * Two results on p162 are stated without proof (monotonic functions at end points; continuous functions on a
    closed interval). Define monotonic.
  * Theorem 2 is stated without proof. Do not teach the claim in the p164 Note that continuity at $c$ with
    $f'(c) = 0$ forces differentiability around $c$; teach the definition of a critical point only.
  * Both spellings "inflection" and "inflexion" occur.
  * Examples 18 and 21 use the same function by the two tests. Example 20: the minima are at $x = 1$ and $x = -2$.
  * Examples 14, 15, 16, 19 are read from graphs. Q3 shares its instruction over parts (i) to (viii), with the
    domains printed beside (iii), (iv), (vi), (viii).

## M4. Applied Maxima and Minima

* short: `Optimisation`. sections `["6.4"]`. pages 167 to 171 (p21 to p25); its exercise questions are on pages
  175 to 177 (p29 to p31). 22 questions.
* Questions: `eg22` `eg23` `eg24` `eg25` `eg26`; `ex6.3.q6`; `ex6.3.q13` to `ex6.3.q28` (every number).
* Labels: `Method: applied maxima and minima`, `Remark: sum k`, `Note: choosing the test`.
* Misconceptions: MC10.
* Watch:
  * Teach the method with your own problems (the ball from a building of M3 is a good revisit).
  * Q6 as printed has its maximum at a negative number of units: answer as printed and say so.
  * Example 23 uses the first derivative test and a parameter $c$ with $\frac{1}{2} \le c \le 5$; the Note after it
    says why. Remark after Example 22: sum $k$.
  * Examples 24, 25, 26 have figures (poles p169, trapezium p169, cylinder in a cone p171). A question figure
    shows only the given data.
  * Q23 to Q26 are proofs on solids; they and Q17 to Q22 need figure decisions with care.
  * Q27 and Q28 are multiple choice ("Choose the correct answer"). Q29 belongs to M5.

## M5. Absolute Maxima and Minima on a Closed Interval

* short: `Closed Intervals`. sections `["6.4.1"]`. pages 171 to 175 (p25 to p29); Q10 to Q12 on p175 and p176,
  Q29 on p177 (p31). 11 questions.
* Questions: `eg27` `eg28` `eg29`; `ex6.3.q5`; `ex6.3.q7` `ex6.3.q8` `ex6.3.q9` `ex6.3.q10` `ex6.3.q11`
  `ex6.3.q12`; `ex6.3.q29`.
* Labels: `D: absolute maximum and minimum`, `Absolute and local values`, `Theorem 5`, `Theorem 6`, `Working Rule`.
* Misconceptions: MC11.
* Watch:
  * Start from $f(x) = x + 2$ on $(0, 1)$ and $[0, 1]$ (the chapter's own illustration) and the graph on p172.
  * Theorems 5 and 6 are stated without proof. A reason for Theorem 6 from Theorem 2 may be given, marked as an
    explanation. Working Rule: all four steps.
  * Example 28 has a point where $f'$ does not exist. Example 29 has no end points and compares with $f(0)$.
  * Q5 (i) to (iv) each have their own interval. Q9 gives no interval. Q29 is multiple choice
    ("Choose the correct answer"), with a cube root over $0 \le x \le 1$.

## M6. Mixed Revision of Application of Derivatives (revision=True)

* short: `Mixed Revision`. sections `["6.2", "6.3", "6.4"]`. pages 177 to 186 (p31 to p40). 24 questions.
* Questions: `eg30` `eg31` `eg32` `eg33` `eg34` `eg35` `eg36` `eg37`; `misc.q1` to `misc.q16` (every number).
* Labels: `Summary`.
* Misconceptions: MC12.
* Shape: "Choosing the Right Method", `qtopic("Example", ...)`, `qtopic("Miscellaneous Exercise", ...)`,
  `kind="summary"` topic "Chapter Summary" (summary sheet and concept map as text; image only, no video).
* Watch:
  * Example 31 uses $\pi = \frac{22}{7}$. Examples 31, 32, 36 have figures (p178, p179, p182). Example 36 asks
    "Why?" about rejecting $x = 3$: answer it.
  * Example 35: write it with $\frac{dr}{dt}$ and $\frac{dA}{dt}$; differentials are not taught here.
  * Misc Q3 gives no domain: give the general intervals and show them on $(0, 2\pi)$. Misc Q4 is a case for MC12.
  * Misc Q9 means a right angled triangle. Misc Q16 is multiple choice (on p185) and uses $\pi = 3.14$.
  * Misc Q13 is the strict form of Theorem 1 (a) on $(a, b)$: prove it with the Mean Value Theorem.

## Author chunks

| Chunk | Modules | Textbook questions |
|---|---|---|
| A | M1 | 24 |
| B | M2, M3 | 38 (26 + 12) |
| C | M4, M5 | 33 (22 + 11) |
| D | M6 | 24 |
| Total | | 119 |
