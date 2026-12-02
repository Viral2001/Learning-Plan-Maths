# -*- coding: utf-8 -*-
from dsl import module, topic, qtopic, concept, q, video, tool15, diagram

# ------------------------------------------------------------------ videos
V301 = video(
    vid="C4-V301",
    title=r"The four values of the powers of i",
    concept=r"Integer powers of $i$ and their cycle of period four",
    pages="79 to 80",
    objective=r"Evaluate $i^n$ for any integer $n$ and justify the cycle.",
    category="Mathematical derivations and proofs",
    scenes=[
        ("0:00-0:50",
         r"How can we find $i$ to the power two thousand twenty six without two thousand multiplications? Let us multiply by $i$ a few times and watch.",
         r"$i$, $i^2$, $i^3$, $i^4$ written on four points of a ring, filled one at a time."),
        ("0:50-2:00",
         r"$i$ cubed is $i$ squared times $i$, which is minus $i$. $i$ to the fourth is the square of $i$ squared, which is one. After one, the list starts again.",
         r"$i^3 = i^2 \cdot i = -i$, $i^4 = (i^2)^2 = 1$, $i^5 = i$, $i^6 = -1$; arrows go round the ring."),
        ("2:00-3:10",
         r"Negative powers go round the other way. One over $i$: multiply top and bottom by $i$ and get minus $i$.",
         r"$i^{-1} = \frac{1}{i} \cdot \frac{i}{i} = \frac{i}{-1} = -i$, then $i^{-2} = -1$, $i^{-3} = i$, $i^{-4} = 1$."),
        ("3:10-4:10",
         r"For any integer $k$, $i$ to the four $k$ is one to the $k$, which is one. So only the remainder after dividing by four matters.",
         r"$i^{4k + r} = (i^4)^k \, i^r = i^r$ with $r = 0, 1, 2, 3$."),
        ("4:10-5:20",
         r"Now use it. Minus five $i$ times one eighth $i$ is five eighths. In the second part we collect the numbers and are left with $i$ to the fifth.",
         r"$(-5i)\left(\frac{1}{8}i\right) = \frac{5}{8}$ and $(-i)(2i)\left(-\frac{1}{8}i\right)^3 = \frac{1}{256}i^5 = \frac{1}{256}i$."),
        ("5:20-6:00",
         r"Do not expect new values as the exponent grows. There are only four: $i$, minus one, minus $i$ and one.",
         r"The ring with exactly four points, a large exponent landing on one of them."),
    ],
    equations=[r"$i^{4k} = 1$, $i^{4k + 1} = i$, $i^{4k + 2} = -1$, $i^{4k + 3} = -i$",
               r"Ring diagram with four positions $1, i, -1, -i$"],
    examples=["Example 2"],
    pauses=[
        ("1:40", r"Predict $i^7$.", r"$-i$"),
        ("3:40", r"What remainder does $2026$ leave on division by $4$, and what is $i^{2026}$?", r"Remainder $2$, so $-1$."),
    ],
    takeaway=r"Only the remainder of the exponent on division by $4$ decides the value of $i^n$.",
    minutes=6,
    post_check=[
        (r"What is $i^{40}$?", r"$1$"),
        (r"What is $i^{-5}$?", r"$-i$"),
        (r"How many different values does $i^n$ take for integer $n$?", r"$4$"),
    ],
    summary=r"Powers of $i$ are computed one step at a time, extended to negative exponents, shown to repeat every four steps and used to simplify products.",
)

V302 = video(
    vid="C4-V302",
    title=r"Square roots of negative numbers and the rule that breaks",
    concept=r"Square roots of a negative real number and the limits of $\sqrt{a}\sqrt{b} = \sqrt{ab}$",
    pages="79 to 81",
    objective=r"Write $\sqrt{-a}$ in terms of $i$ and explain why the product rule fails for two negatives.",
    category="Concept recap and misconception correction",
    scenes=[
        ("0:00-1:10",
         r"Both $i$ and minus $i$ square to minus one. Both root three $i$ and its negative square to minus three. So a negative number has two square roots.",
         r"$i^2 = (-i)^2 = -1$; $(\sqrt{3}\,i)^2 = (-\sqrt{3}\,i)^2 = -3$."),
        ("1:10-2:10",
         r"But the symbol root of minus three means only one of them, root three times $i$. In general, root of minus $a$ is root $a$ times $i$ when $a$ is positive.",
         r"$\sqrt{-a} = \sqrt{a}\,i$ for $a > 0$, boxed."),
        ("2:10-3:40",
         r"Now a trap. Suppose root $a$ times root $b$ is always root of $ab$. Then $i$ squared would be root of one, which is one. But $i$ squared is minus one. So the rule cannot hold for two negative numbers.",
         r"$i^2 = \sqrt{-1}\sqrt{-1} = \sqrt{(-1)(-1)} = 1$, crossed out against $i^2 = -1$."),
        ("3:40-4:40",
         r"The safe habit is to write each root with $i$ first. Root of minus four times root of minus nine is two $i$ times three $i$, which is minus six, not six.",
         r"$\sqrt{-4}\sqrt{-9} = (2i)(3i) = -6$ beside $\sqrt{36} = 6$."),
        ("4:40-6:00",
         r"Try the same habit on a product with surds. Root of minus two becomes root two $i$. Then expand and replace $i$ squared by minus one.",
         r"$(-\sqrt{3} + \sqrt{-2})(2\sqrt{3} - i) = (-6 + \sqrt{2}) + \sqrt{3}(1 + 2\sqrt{2})i$ built line by line."),
    ],
    equations=[r"$\sqrt{-a} = \sqrt{a}\,i$ for $a > 0$", r"$\sqrt{a}\sqrt{b} \neq \sqrt{ab}$ when $a < 0$ and $b < 0$"],
    examples=["Example 4"],
    pauses=[
        ("1:50", r"Write $\sqrt{-49}$ and $\sqrt{-5}$ using $i$.", r"$7i$ and $\sqrt{5}\,i$."),
        ("2:50", r"Where could the argument $i^2 = \sqrt{1}$ have gone wrong?", r"In joining two roots of negative numbers into one root."),
        ("3:45", r"Work out $\sqrt{-4}\,\sqrt{-9}$ yourself.", r"$(2i)(3i) = -6$"),
    ],
    takeaway=r"Change $\sqrt{-a}$ into $\sqrt{a}\,i$ before multiplying.",
    minutes=6,
    post_check=[
        (r"What is $\sqrt{-16}$?", r"$4i$"),
        (r"What is $\sqrt{-2}\sqrt{-8}$?", r"$-4$"),
    ],
    summary=r"The two square roots of a negative number are found, the meaning of the root symbol is fixed, and a contradiction shows why the product rule for roots fails for two negative numbers.",
)

V303 = video(
    vid="C4-V303",
    title=r"A negative power of i",
    concept=r"Reducing $i^{-39}$ with the cycle of powers",
    pages="82",
    objective=r"Evaluate a negative integer power of $i$.",
    category="Solved examples and problem solving",
    scenes=[
        ("0:00-0:30", r"We want $i$ to the power minus thirty nine in the form $a + ib$.", r"$i^{-39}$ at the top."),
        ("0:30-1:20",
         r"Method one. Write minus thirty nine as four times minus ten, plus one. The remainder one is not negative, which is what we need.",
         r"$-39 = 4(-10) + 1$, then $i^{-39} = (i^4)^{-10} \cdot i = i$."),
        ("1:20-2:10",
         r"Method two. Take the reciprocal. $i$ to the thirty nine is minus $i$, and one over minus $i$ is $i$.",
         r"$i^{39} = i^{36} \cdot i^3 = -i$, then $\frac{1}{-i} \cdot \frac{i}{i} = i$."),
        ("2:10-2:30", r"Both methods agree. In the required form the answer is zero plus one $i$.", r"$0 + 1i$ boxed."),
    ],
    equations=[r"$i^{4k + 1} = i$", r"$\frac{1}{-i} = i$"],
    examples=["none: concept only"],
    pauses=[("0:30", r"Write $-39$ as $4k + r$ with $0 \leq r < 4$.", r"$4(-10) + 1$")],
    takeaway=r"For a negative exponent, keep the remainder between $0$ and $3$.",
    minutes=2.5,
    post_check=[
        (r"What is $i^{-7}$?", r"$i$"),
        (r"What is $i^{-8}$?", r"$1$"),
    ],
    summary=r"A negative power of $i$ is evaluated in two ways, using the remainder on division by four and using the reciprocal.",
)

V304 = video(
    vid="C4-V304",
    title=r"Cubing a complex number with two negative terms",
    concept=r"The cube identity applied to a complex number",
    pages="83",
    objective=r"Expand a cube of a complex number with correct signs.",
    category="Solved examples and problem solving",
    scenes=[
        ("0:00-0:40",
         r"We want the cube of minus two minus one third $i$. Both terms are negative, so take the minus sign out first. A cube keeps the sign.",
         r"$\left(-2 - \frac{1}{3}i\right)^3 = -\left(2 + \frac{1}{3}i\right)^3$."),
        ("0:40-1:40",
         r"Use the cube of a sum. There are four terms with coefficients one, three, three, one.",
         r"$2^3 + 3(2^2)\left(\frac{i}{3}\right) + 3(2)\left(\frac{i}{3}\right)^2 + \left(\frac{i}{3}\right)^3$."),
        ("1:40-2:40",
         r"Now simplify each term. $i$ squared is minus one and $i$ cubed is minus $i$.",
         r"$8 + 4i - \frac{2}{3} - \frac{1}{27}i = \frac{22}{3} + \frac{107}{27}i$."),
        ("2:40-3:30",
         r"Finally put back the minus sign in front of both parts.",
         r"$-\frac{22}{3} - \frac{107}{27}i$ boxed."),
    ],
    equations=[r"$(z_1 + z_2)^3 = z_1^3 + 3z_1^2 z_2 + 3z_1 z_2^2 + z_2^3$"],
    examples=["none: concept only"],
    pauses=[("1:30", r"What are $\left(\frac{i}{3}\right)^2$ and $\left(\frac{i}{3}\right)^3$?",
             r"$-\frac{1}{9}$ and $-\frac{1}{27}i$.")],
    takeaway=r"Take out a common minus sign first, then use the cube identity and reduce the powers of $i$.",
    minutes=3.5,
    post_check=[
        (r"What is $(-1 - i)^3$?", r"$2 - 2i$"),
        (r"What is $(2i)^3$?", r"$-8i$"),
    ],
    summary=r"The cube of a complex number with two negative terms is expanded with the cube identity after taking out the common sign.",
)

# ------------------------------------------------------------------ tool
T301 = tool15(
    tid="C4-T301",
    title=r"Power Dial and Root Rule Tester",
    concept=r"Cycle of powers of $i$ and the product of square roots",
    pages="79 to 80",
    objective=r"Predict values of $i^n$ and decide when $\sqrt{a}\sqrt{b} = \sqrt{ab}$ holds.",
    purpose=r"This tool makes the period four cycle of $i^n$ and the sign change in $\sqrt{a}\sqrt{b}$ visible.",
    tool_type="Two mode explorer: dial for powers and tester for the root rule",
    stage="Explore",
    interface=[
        r"Mode buttons: Power dial, Root rule.",
        r"Power dial: a circle with a pointer. A stop appears, with its value, only when the pointer first reaches it, so the number of different values is not shown in advance.",
        r"Buttons Times $i$ and Divide by $i$ move the pointer one stop and raise or lower the exponent counter $n$ by one.",
        r"A number box to jump to any integer $n$ from $-10000$ to $10000$.",
        r"A linked line of working: $n = 4k + r$ with $0 \leq r < 4$, then $i^n = i^r$.",
        r"A table that records each visited pair $n$, $i^n$.",
        r"Root rule mode: two sliders for $a$ and $b$, integers from $-12$ to $12$.",
        r"Two linked panels: $\sqrt{a} \times \sqrt{b}$ worked through $i$, and $\sqrt{ab}$, with a sign showing equal or not equal.",
        r"A four cell map of the signs of $a$ and $b$ that fills as cases are tested, plus a separate row for zero.",
    ],
    actions=[
        r"Predict $i^7$, then press Times $i$ from $n = 0$ until $n = 7$.",
        r"Press Divide by $i$ from $n = 0$ down to $n = -6$ and record the values.",
        r"Predict $i^{2026}$ and $i^{-23}$, then jump to those exponents and read $k$ and $r$.",
        r"After you have studied square roots of negative numbers, come back and switch to Root rule. First predict whether the two panels agree for $a = 4$, $b = 9$.",
        r"Test one pair in each sign case, and one pair with a zero.",
        r"State in your own words the case in which the panels disagree.",
    ],
    predict=[
        r"After how many presses of Times $i$ does the pointer return to $1$?",
        r"What value will $i^{-1}$ have?",
        r"For $a = -5$ and $b = -5$, will $\sqrt{a}\sqrt{b}$ be $5$ or $-5$?",
    ],
    notice=r"$i^n$ takes only the values $1, i, -1, -i$ and depends only on the remainder of $n$ on division by $4$. The two root panels disagree exactly when both $a$ and $b$ are negative.",
    feedback=[
        (r"Predicts $i^{-1} = i$", r"Dividing by $i$ moves the pointer backwards. Check: $i \times (-i) = 1$."),
        (r"Takes remainder $-3$ for $n = -23$", r"Choose $k$ so that the remainder is from $0$ to $3$: $-23 = 4(-6) + 1$."),
        (r"Predicts a new value for a large exponent", r"The dial never shows more than four values. Divide the exponent by $4$ and keep the remainder."),
        (r"Predicts that the panels agree for two negatives", r"Rewrite each root first: $\sqrt{-4} = 2i$. Then multiply and watch $i^2$."),
        (r"Correct prediction", r"Correct. Say which fact about $i$ made the result."),
    ],
    challenge=r"Find $i + i^2 + i^3 + \dots + i^{100}$ with the dial and explain the answer by grouping.",
    rules=[
        r"$i^{4k} = 1$, $i^{4k + 1} = i$, $i^{4k + 2} = -1$, $i^{4k + 3} = -i$ for every integer $k$.",
        r"The remainder must be reduced to $0, 1, 2$ or $3$ also for negative $n$.",
        r"For $x < 0$, $\sqrt{x}$ is shown as $\sqrt{-x}\,i$.",
        r"If $a < 0$ and $b < 0$ then $\sqrt{a}\sqrt{b} = -\sqrt{ab}$; in all other cases the two are equal.",
        r"If $a = 0$ or $b = 0$ both panels show $0$.",
        r"Surds are kept exact and simplified, never shown as decimals.",
    ],
    accessibility=r"Large buttons for phone use. The pointer position is also written in words beside the dial, and equal or not equal is shown with words and symbols, not colour alone. Sliders have plus and minus buttons for keyboard use.",
    minutes=10,
)

# ------------------------------------------------------------------ questions
QUESTIONS = [
    q(qid="eg2", kind="example", level="easy", page=80,
      question=r"""Express the following in the form of $a + bi$:
(i) $(-5i)\left(\frac{1}{8}i\right)$
(ii) $(-i)(2i)\left(-\frac{1}{8}i\right)^3$""",
      steps=[r"(i) $(-5i)\left(\frac{1}{8}i\right) = \frac{-5}{8}i^2 = \frac{-5}{8}(-1) = \frac{5}{8} = \frac{5}{8} + i0$.",
             r"(ii) Collect the numbers and the powers of $i$: $(-i)(2i)\left(-\frac{1}{8}i\right)^3 = 2 \times \frac{1}{8 \times 8 \times 8} \times i^5$. The two minus signs from $(-i)$ and from the cube cancel.",
             r"$= \frac{1}{256}(i^2)^2 \, i = \frac{1}{256}i$."],
      answer=r"(i) $\frac{5}{8} + 0i$ (ii) $0 + \frac{1}{256}i$",
      verify=[r"eq((-5*i_)*(R(1,8)*i_), R(5,8))", r"eq((-i_)*(2*i_)*(-R(1,8)*i_)**3, R(1,256)*i_)"]),
    q(qid="eg3", kind="example", level="medium", page=81,
      question=r"""Express $(5 - 3i)^3$ in the form $a + ib$.""",
      steps=[r"Use $(z_1 - z_2)^3 = z_1^3 - 3z_1^2 z_2 + 3z_1 z_2^2 - z_2^3$ with $z_1 = 5$ and $z_2 = 3i$.",
             r"$(5 - 3i)^3 = 5^3 - 3 \times 5^2 \times (3i) + 3 \times 5 \times (3i)^2 - (3i)^3$.",
             r"$= 125 - 225i - 135 + 27i$, since $(3i)^2 = -9$ and $(3i)^3 = -27i$.",
             r"$= -10 - 198i$."],
      answer=r"$-10 - 198i$",
      verify=[r"eq((5 - 3*i_)**3, -10 - 198*i_)"]),
    q(qid="eg4", kind="example", level="medium", page=81,
      question=r"""Express $\left(-\sqrt{3} + \sqrt{-2}\right)\left(2\sqrt{3} - i\right)$ in the form of $a + ib$.""",
      steps=[r"First write $\sqrt{-2} = \sqrt{2}\,i$.",
             r"$\left(-\sqrt{3} + \sqrt{-2}\right)\left(2\sqrt{3} - i\right) = \left(-\sqrt{3} + \sqrt{2}\,i\right)\left(2\sqrt{3} - i\right)$.",
             r"$= -6 + \sqrt{3}\,i + 2\sqrt{6}\,i - \sqrt{2}\,i^2$.",
             r"Since $i^2 = -1$, this is $(-6 + \sqrt{2}) + \sqrt{3}\,(1 + 2\sqrt{2})\,i$."],
      answer=r"$(-6 + \sqrt{2}) + \sqrt{3}\,(1 + 2\sqrt{2})\,i$",
      verify=[r"eq((-sqrt(3) + sqrt(-2))*(2*sqrt(3) - i_), (-6 + sqrt(2)) + sqrt(3)*(1 + 2*sqrt(2))*i_)"]),

    q(qid="ex4.1.q1", kind="exercise", level="easy", page=82, assign="c",
      question=r"""Express in the form $a + ib$:
$(5i)\left(-\frac{3}{5}i\right)$""",
      steps=[r"$(5i)\left(-\frac{3}{5}i\right) = -3i^2$.", r"Since $i^2 = -1$, this equals $3$."],
      answer=r"$3 + 0i$",
      verify=[r"eq((5*i_)*(-R(3,5)*i_), 3)"]),
    q(qid="ex4.1.q2", kind="exercise", level="easy", page=82, assign="b",
      question=r"""Express in the form $a + ib$:
$i^9 + i^{19}$""",
      hints=[r"Reduce each power separately using $i^4 = 1$.",
             r"Find the remainders of $9$ and $19$ on division by $4$."],
      errors=[(r"$i^9 + i^{19} = i^{28} = 1$", r"Exponents add when powers are multiplied, not when they are added."),
              (r"$2i$", r"$19$ leaves remainder $3$, so $i^{19} = i^3 = -i$, not $i$.")],
      steps=[r"$i^9 = (i^4)^2 \, i = i$.", r"$i^{19} = (i^4)^4 \, i^3 = -i$.", r"So $i^9 + i^{19} = i - i = 0$."],
      answer=r"$0 + 0i$",
      verify=[r"eq(i_**9 + i_**19, 0)"]),
    q(qid="ex4.1.q3", kind="exercise", level="medium", page=82, assign="a", video=V303,
      question=r"""Express in the form $a + ib$:
$i^{-39}$""",
      steps=[r"$-39 = 4 \times (-10) + 1$.",
             r"So $i^{-39} = (i^4)^{-10} \, i = i$."],
      answer=r"$0 + 1i$",
      verify=[r"eq(i_**(-39), i_)"]),
    q(qid="ex4.1.q8", kind="exercise", level="easy", page=83, assign="c",
      question=r"""Express in the form $a + ib$:
$(1 - i)^4$""",
      steps=[r"$(1 - i)^2 = 1 - 2i + i^2 = -2i$.", r"$(1 - i)^4 = (-2i)^2 = 4i^2 = -4$."],
      answer=r"$-4 + 0i$",
      verify=[r"eq((1 - i_)**4, -4)"]),
    q(qid="ex4.1.q9", kind="exercise", level="medium", page=83, assign="b",
      question=r"""Express in the form $a + ib$:
$\left(\frac{1}{3} + 3i\right)^3$""",
      hints=[r"Use the identity for $(z_1 + z_2)^3$ with $z_1 = \frac{1}{3}$ and $z_2 = 3i$.",
             r"Work out $(3i)^2$ and $(3i)^3$ before multiplying by the coefficients."],
      errors=[(r"$\frac{1}{27} + 27i$ or $\frac{1}{27} - 27i$", r"A cube of a sum has four terms. The two middle terms cannot be dropped."),
              (r"$\frac{244}{27} + 28i$", r"Here $i^2$ was taken as $1$. Use $i^2 = -1$ and $i^3 = -i$.")],
      steps=[r"$\left(\frac{1}{3}\right)^3 + 3\left(\frac{1}{3}\right)^2(3i) + 3\left(\frac{1}{3}\right)(3i)^2 + (3i)^3$.",
             r"$= \frac{1}{27} + i - 9 - 27i$.",
             r"Real part: $\frac{1}{27} - 9 = -\frac{242}{27}$. Imaginary part: $1 - 27 = -26$."],
      answer=r"$-\frac{242}{27} - 26i$",
      verify=[r"eq((R(1,3) + 3*i_)**3, -R(242,27) - 26*i_)"]),
    q(qid="ex4.1.q10", kind="exercise", level="medium", page=83, assign="a", video=V304,
      question=r"""Express in the form $a + ib$:
$\left(-2 - \frac{1}{3}i\right)^3$""",
      steps=[r"$\left(-2 - \frac{1}{3}i\right)^3 = -\left(2 + \frac{1}{3}i\right)^3$.",
             r"$\left(2 + \frac{i}{3}\right)^3 = 8 + 3(4)\left(\frac{i}{3}\right) + 3(2)\left(\frac{i}{3}\right)^2 + \left(\frac{i}{3}\right)^3$.",
             r"$= 8 + 4i - \frac{2}{3} - \frac{i}{27} = \frac{22}{3} + \frac{107}{27}i$.",
             r"Change the sign of both parts."],
      answer=r"$-\frac{22}{3} - \frac{107}{27}i$",
      verify=[r"eq((-2 - R(1,3)*i_)**3, -R(22,3) - R(107,27)*i_)"]),

    q(qid="m3.mcq1", kind="mcq", level="easy",
      question=r"""$i^{57}$ equals
(A) $i$
(B) $-1$
(C) $-i$
(D) $1$""",
      steps=[r"$57 = 4 \times 14 + 1$, so $i^{57} = i$."],
      answer=r"(A) $i$",
      verify=[r"eq(i_**57, i_)"]),
    q(qid="m3.mcq2", kind="mcq", level="medium",
      question=r"""$\sqrt{-16} \times \sqrt{-25}$ equals
(A) $20$
(B) $-20$
(C) $20i$
(D) $-20i$""",
      steps=[r"$\sqrt{-16} = 4i$ and $\sqrt{-25} = 5i$.", r"$(4i)(5i) = 20i^2 = -20$."],
      answer=r"(B) $-20$",
      verify=[r"eq(sqrt(-16)*sqrt(-25), -20)"]),
    q(qid="m3.mcq3", kind="mcq", level="easy",
      question=r"""$(1 + i)^2$ equals
(A) $0$
(B) $2$
(C) $2i$
(D) $-2i$""",
      steps=[r"$(1 + i)^2 = 1 + 2i + i^2 = 2i$."],
      answer=r"(C) $2i$",
      verify=[r"eq((1 + i_)**2, 2*i_)"]),
    q(qid="m3.ar", kind="ar", level="medium", competency=True,
      question=r"""Assertion (A): For every integer $n$, $i^n + i^{n + 1} + i^{n + 2} + i^{n + 3} = 0$.
Reason (R): $1 + i + i^2 + i^3 = 0$, and the given sum equals $i^n (1 + i + i^2 + i^3)$.
Choose the correct option.
(A) Both A and R are true and R is the correct explanation of A.
(B) Both A and R are true but R is not the correct explanation of A.
(C) A is true but R is false.
(D) A is false but R is true.""",
      steps=[r"$1 + i + i^2 + i^3 = 1 + i - 1 - i = 0$, and $i^n$ is a common factor. So R is true.",
             r"The sum is therefore $i^n \times 0 = 0$, so A is true and R explains it."],
      answer=r"(A)",
      verify=[r"all(eq(i_**k_ + i_**(k_ + 1) + i_**(k_ + 2) + i_**(k_ + 3), 0) for k_ in range(-6, 7))"]),
    q(qid="m3.case", kind="case", level="medium", competency=True,
      question=r"""The controller of a decorative lamp stores a number which starts at $1$. At every tick it multiplies the stored number by $i$. The lamp shows white for $1$, yellow for $i$, red for $-1$ and blue for $-i$.
(i) Which colour does the lamp show after $3$ ticks?
(ii) Which colour does it show after $50$ ticks?
(iii) After the $100$th tick, at which tick does it next show red?
(iv) A reverse button divides the stored number by $i$. Starting again from $1$, which colour appears after pressing it $15$ times?
(v) Starting again from $1$, find the sum of the numbers stored after ticks $1, 2, 3, \dots, 100$.""",
      steps=[r"After $n$ ticks the stored number is $i^n$.",
             r"(i) $i^3 = -i$: blue.",
             r"(ii) $50 = 4 \times 12 + 2$, so $i^{50} = -1$: red.",
             r"(iii) Red means $n$ leaves remainder $2$ on division by $4$. The first such $n$ after $100$ is $102$.",
             r"(iv) The number is $i^{-15}$. Since $-15 = 4 \times (-4) + 1$, it is $i$: yellow.",
             r"(v) Each block of four consecutive powers adds to $0$. The $100$ terms form $25$ blocks, so the sum is $0$."],
      answer=r"(i) blue (ii) red (iii) tick $102$ (iv) yellow (v) $0$",
      verify=[r"eq(i_**3, -i_)", r"eq(i_**50, -1)", r"eq(i_**102, -1)", r"eq(i_**(-15), i_)",
              r"eq(sum(i_**k_ for k_ in range(1, 101)), 0)"]),
    q(qid="m3.hots", kind="hots", level="hard",
      question=r"""Extension: Evaluate $\sum_{n = 1}^{13} \left(i^n + i^{n + 1}\right)$.""",
      steps=[r"Since $i^n + i^{n + 1} = i^n (1 + i)$, the sum is $(1 + i)(i + i^2 + \dots + i^{13})$.",
             r"The first $12$ powers form three blocks of four, each with sum $0$.",
             r"So $i + i^2 + \dots + i^{13} = i^{13} = i$.",
             r"The required sum is $(1 + i)\,i = -1 + i$."],
      answer=r"$-1 + i$",
      verify=[r"eq(sum(i_**k_ + i_**(k_ + 1) for k_ in range(1, 14)), -1 + i_)"]),
    q(qid="m3.hots2", kind="hots", level="hard",
      question=r"""A student writes: $1 = \sqrt{1} = \sqrt{(-1)(-1)} = \sqrt{-1}\,\sqrt{-1} = i \times i = -1$.
Identify the faulty step and explain it.""",
      steps=[r"$1 = \sqrt{1}$ and $\sqrt{1} = \sqrt{(-1)(-1)}$ are correct.",
             r"The step $\sqrt{(-1)(-1)} = \sqrt{-1}\,\sqrt{-1}$ uses $\sqrt{ab} = \sqrt{a}\sqrt{b}$ with $a$ and $b$ both negative.",
             r"The rule does not hold in that case: the left side is $1$ and the right side is $-1$."],
      answer=r"The third equality is false, because $\sqrt{ab} \neq \sqrt{a}\sqrt{b}$ when $a, b$ are both negative.",
      verify=[r"eq(sqrt((-1)*(-1)), 1)", r"eq(sqrt(-1)*sqrt(-1), -1)"]),

    q(qid="m3.exit1", kind="exit", level="easy",
      question=r"""Find $i^{99} + i^{-18}$ in the form $a + ib$.""",
      steps=[r"$99 = 4 \times 24 + 3$, so $i^{99} = -i$.",
             r"$-18 = 4 \times (-5) + 2$, so $i^{-18} = -1$."],
      answer=r"$-1 - i$",
      verify=[r"eq(i_**99 + i_**(-18), -1 - i_)"]),
    q(qid="m3.exit2", kind="exit", level="medium",
      question=r"""Find $\sqrt{-18} \times \sqrt{-2}$.""",
      steps=[r"$\sqrt{-18} = 3\sqrt{2}\,i$ and $\sqrt{-2} = \sqrt{2}\,i$.", r"The product is $6i^2 = -6$."],
      answer=r"$-6$",
      verify=[r"eq(sqrt(-18)*sqrt(-2), -6)"]),
    q(qid="m3.exit3", kind="exit", level="medium",
      question=r"""Express $(2 - i)^3$ in the form $a + ib$.""",
      steps=[r"$(2 - i)^3 = 8 - 12i + 6i^2 - i^3$.", r"$= 8 - 12i - 6 + i = 2 - 11i$."],
      answer=r"$2 - 11i$",
      verify=[r"eq((2 - i_)**3, 2 - 11*i_)"]),
]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name=r"Powers of i",
        sections=["4.3.5"],
        objective=r"Evaluate integer powers of $i$.",
        key_terms=["power of $i$", "period four"],
        summary=r"Powers of $i$, positive and negative, repeat in a cycle of four values.",
        concepts=[
            concept(
                name=r"Looking for a Pattern",
                role="explore",
                pages="79",
                objective=r"Investigate the pattern in successive powers of $i$.",
                bloom="Analyse",
                key_terms=["pattern"],
                tool=T301,
                blocks=[
                    ("hook", r"""What is $i^{2026}$? Find a way that does not need two thousand multiplications."""),
                    ("explore", r"""Start with $i$. Multiply by $i$ again and again and record $i^2, i^3, \dots, i^8$.
Then start from $i^0 = 1$ and divide by $i$ again and again to get $i^{-1}, i^{-2}, i^{-3}, i^{-4}$."""),
                    ("predict", r"""How many different values do you expect in the whole list? Predict $i^{12}$ before computing it."""),
                ],
            ),
            concept(
                name=r"The Cycle of Powers",
                role="derive",
                pages="79",
                objective=r"Derive the values of $i^{4k}$, $i^{4k + 1}$, $i^{4k + 2}$ and $i^{4k + 3}$ for every integer $k$.",
                bloom="Analyse",
                refs=["P: powers of i", "Derivation: powers of i"],
                key_terms=["cycle", "remainder"],
                misconceptions=["MC8"],
                videos=[V301],
                blocks=[
                    ("derivation", r"""Positive powers, using $i^2 = -1$:
$i^3 = i^2 \cdot i = (-1)\,i = -i$,
$i^4 = (i^2)^2 = (-1)^2 = 1$,
$i^5 = (i^2)^2 \cdot i = (-1)^2\, i = i$,
$i^6 = (i^2)^3 = (-1)^3 = -1$, and so on."""),
                    ("derivation", r"""Negative powers:
$i^{-1} = \frac{1}{i} \times \frac{i}{i} = \frac{i}{-1} = -i$,
$i^{-2} = \frac{1}{i^2} = \frac{1}{-1} = -1$,
$i^{-3} = \frac{1}{i^3} = \frac{1}{-i} \times \frac{i}{i} = \frac{i}{1} = i$,
$i^{-4} = \frac{1}{i^4} = \frac{1}{1} = 1$."""),
                    ("formula", r"""In general, for any integer $k$:
$i^{4k} = 1$, $i^{4k + 1} = i$, $i^{4k + 2} = -1$, $i^{4k + 3} = -i$."""),
                    ("proof", r"""$i^{4k} = (i^4)^k = 1^k = 1$, and this holds for negative $k$ also.
Then $i^{4k + 1} = i^{4k} \cdot i = i$, $i^{4k + 2} = i^{4k} \cdot i^2 = -1$ and $i^{4k + 3} = i^{4k} \cdot i^3 = -i$."""),
                    ("watch_for", r"""$i^n$ does not keep giving new values as $n$ grows. For integer $n$ it takes only $i, -1, -i, 1$, repeating with period $4$."""),
                ],
            ),
            concept(
                name=r"Using the Cycle",
                role="apply",
                pages="79",
                objective=r"Evaluate any integer power of $i$ from the remainder of its exponent.",
                bloom="Apply",
                key_terms=["remainder"],
                blocks=[
                    ("text", r"""To find $i^n$: write $n = 4k + r$ with $k$ an integer and $r = 0, 1, 2$ or $3$. Then $i^n = i^r$.
For a negative $n$, still keep $r$ from $0$ to $3$. For example, $-23 = 4 \times (-6) + 1$, so $i^{-23} = i$."""),
                    ("teaching_example", r"""Find $i^{50} + i^{-13}$. Complete the steps.
Step 1: $50 = 4 \times 12 + \boxed{?}$, so $i^{50} = \boxed{?}$.
Step 2: $-13 = 4 \times (-4) + \boxed{?}$, so $i^{-13} = \boxed{?}$.
Check: remainders $2$ and $3$, values $-1$ and $-i$, sum $-1 - i$."""),
                    ("note", r"""Any four consecutive powers of $i$ add to zero. For example, $i + i^2 + i^3 + i^4 = i - 1 - i + 1 = 0$."""),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg2"],
           summary=r"Products of imaginary numbers written in the form $a + bi$."),
    qtopic(group="Exercise 4.1", qids=["ex4.1.q1", "ex4.1.q2", "ex4.1.q3"],
           summary=r"A product and two powers of $i$."),
    topic(
        name=r"Square Roots of Negative Numbers",
        sections=["4.3.6"],
        objective=r"Work correctly with square roots of negative real numbers.",
        key_terms=[r"$\sqrt{-a}$", "square roots"],
        summary=r"A negative real number has two square roots. The symbol $\sqrt{-a}$ means $\sqrt{a}\,i$. The rule $\sqrt{a}\sqrt{b} = \sqrt{ab}$ fails when both numbers are negative.",
        concepts=[
            concept(
                name=r"Two Square Roots and One Symbol",
                role="formalise",
                pages="79",
                objective=r"Express the square root of a negative real number in the form $\sqrt{a}\,i$.",
                bloom="Apply",
                refs=["P: square roots of a negative number"],
                key_terms=["square root"],
                blocks=[
                    ("explore", r"""Square $i$ and $-i$. Then square $\sqrt{3}\,i$ and $-\sqrt{3}\,i$. What do you notice?"""),
                    ("text", r"""$i^2 = -1$ and $(-i)^2 = i^2 = -1$. Therefore the square roots of $-1$ are $i$ and $-i$.
However, by the symbol $\sqrt{-1}$ we mean $i$ only.
So $i$ and $-i$ are both solutions of $x^2 + 1 = 0$, that is, of $x^2 = -1$."""),
                    ("text", r"""Similarly, $(\sqrt{3}\,i)^2 = (\sqrt{3})^2 i^2 = 3(-1) = -3$ and $(-\sqrt{3}\,i)^2 = (-\sqrt{3})^2 i^2 = -3$.
Therefore the square roots of $-3$ are $\sqrt{3}\,i$ and $-\sqrt{3}\,i$.
Again, the symbol $\sqrt{-3}$ is meant to represent $\sqrt{3}\,i$ only."""),
                    ("formula", r"""Generally, if $a$ is a positive real number, then $\sqrt{-a} = \sqrt{a}\,\sqrt{-1} = \sqrt{a}\,i$."""),
                    ("teaching_example", r"""Complete: $\sqrt{-25} = \boxed{?}$, $\sqrt{-50} = \boxed{?}$, the square roots of $-16$ are $\boxed{?}$, and the solutions of $x^2 + 49 = 0$ are $\boxed{?}$.
Check: $5i$; $5\sqrt{2}\,i$; $4i$ and $-4i$; $7i$ and $-7i$."""),
                    ("explore", r"""Before the next card, open the Root Rule Breaker and lock a prediction for each sign case."""),
                ],
            ),
            concept(
                name=r"When the Root Rule Breaks",
                role="derive",
                pages="79 to 80",
                objective=r"Explain why $\sqrt{a}\sqrt{b} = \sqrt{ab}$ fails when both $a$ and $b$ are negative.",
                bloom="Understand",
                refs=["Argument: product of square roots"],
                key_terms=["contradiction"],
                misconceptions=["MC3"],
                videos=[V302],
                blocks=[
                    ("recall", r"""We know that $\sqrt{a} \times \sqrt{b} = \sqrt{ab}$ for all positive real numbers $a$ and $b$."""),
                    ("proof", r"""The rule also holds when one of $a, b$ is positive and the other negative. Take $a > 0$ and $b = -c$ with $c > 0$.
$\sqrt{a}\,\sqrt{b} = \sqrt{a}\,\sqrt{c}\,i = \sqrt{ac}\,i = \sqrt{-ac} = \sqrt{ab}$."""),
                    ("derivation", r"""What if $a < 0$ and $b < 0$? Suppose $\sqrt{a} \times \sqrt{b} = \sqrt{ab}$ held for all real numbers. Then
$i^2 = \sqrt{-1}\,\sqrt{-1} = \sqrt{(-1)(-1)} = \sqrt{1} = 1$,
which is a contradiction to the fact that $i^2 = -1$.
Therefore $\sqrt{a} \times \sqrt{b} \neq \sqrt{ab}$ if both $a$ and $b$ are negative real numbers."""),
                    ("proof", r"""To see it for every such pair, let $a = -p$ and $b = -q$ with $p, q > 0$. Then $\sqrt{a}\,\sqrt{b} = (\sqrt{p}\,i)(\sqrt{q}\,i) = -\sqrt{pq}$, while $\sqrt{ab} = \sqrt{pq}$. These differ in sign."""),
                    ("note", r"""If any of $a$ and $b$ is zero, then clearly $\sqrt{a} \times \sqrt{b} = \sqrt{ab} = 0$."""),
                    ("watch_for", r"""$\sqrt{-4}\,\sqrt{-9} = (2i)(3i) = -6$, but $\sqrt{(-4)(-9)} = \sqrt{36} = 6$. Write every root with $i$ before you multiply."""),
                ],
            ),
        ],
    ),
    topic(
        name=r"Identities",
        sections=["4.3.7"],
        objective=r"Prove and apply the standard identities for complex numbers.",
        key_terms=["identity", "distributive law"],
        summary=r"The familiar identities for squares and cubes hold for all complex numbers.",
        concepts=[
            concept(
                name=r"The Square of a Sum",
                role="derive",
                pages="80",
                objective=r"Prove the identity for $(z_1 + z_2)^2$, giving the law used at each step.",
                bloom="Analyse",
                refs=["P: identities", "Proof: square of a sum"],
                key_terms=["identity"],
                blocks=[
                    ("explore", r"""You know $(a + b)^2 = a^2 + 2ab + b^2$ for real numbers. Which laws of arithmetic did that use? Do complex numbers obey those laws?"""),
                    ("theorem", r"""For all complex numbers $z_1$ and $z_2$:
$(z_1 + z_2)^2 = z_1^2 + z_2^2 + 2 z_1 z_2$."""),
                    ("proof", r"""$(z_1 + z_2)^2 = (z_1 + z_2)(z_1 + z_2)$ (meaning of a square)
$= (z_1 + z_2)\,z_1 + (z_1 + z_2)\,z_2$ (distributive law)
$= z_1^2 + z_2 z_1 + z_1 z_2 + z_2^2$ (distributive law)
$= z_1^2 + z_1 z_2 + z_1 z_2 + z_2^2$ (commutative law of multiplication)
$= z_1^2 + 2 z_1 z_2 + z_2^2$ (adding like terms)."""),
                ],
            ),
            concept(
                name=r"More Identities",
                role="apply",
                pages="80",
                objective=r"Apply the standard identities to expand squares and cubes of complex numbers.",
                bloom="Apply",
                refs=["P: identities"],
                key_terms=["cube identity", "difference of squares"],
                blocks=[
                    ("property", r"""In the same way the following identities hold for all complex numbers.
(i) $(z_1 - z_2)^2 = z_1^2 - 2 z_1 z_2 + z_2^2$
(ii) $(z_1 + z_2)^3 = z_1^3 + 3 z_1^2 z_2 + 3 z_1 z_2^2 + z_2^3$
(iii) $(z_1 - z_2)^3 = z_1^3 - 3 z_1^2 z_2 + 3 z_1 z_2^2 - z_2^3$
(iv) $z_1^2 - z_2^2 = (z_1 + z_2)(z_1 - z_2)$
In fact, many other identities which are true for all real numbers can be proved to be true for all complex numbers."""),
                    ("proof", r"""(i) Put $-z_2$ in place of $z_2$ in the proved identity. Since $(-z_2)^2 = z_2^2$, we get $z_1^2 - 2 z_1 z_2 + z_2^2$.
(ii) $(z_1 + z_2)^3 = (z_1^2 + 2 z_1 z_2 + z_2^2)(z_1 + z_2)$. Distribute: $z_1^3 + z_1^2 z_2 + 2 z_1^2 z_2 + 2 z_1 z_2^2 + z_1 z_2^2 + z_2^3$. Collect like terms."""),
                    ("proof", r"""(iii) Put $-z_2$ in place of $z_2$ in (ii).
(iv) $(z_1 + z_2)(z_1 - z_2) = z_1^2 - z_1 z_2 + z_2 z_1 - z_2^2 = z_1^2 - z_2^2$, since $z_1 z_2 = z_2 z_1$."""),
                    ("teaching_example", r"""Expand $(3 - 2i)^3$ with identity (iii). Complete the steps.
Step 1: $27 - 3(9)(2i) + 3(3)(2i)^2 - (2i)^3$.
Step 2: $(2i)^2 = \boxed{?}$ and $(2i)^3 = \boxed{?}$.
Step 3: collect the parts.
Check: $-4$ and $-8i$; the result is $27 - 54i - 36 + 8i = -9 - 46i$."""),
                    ("watch_for", r"""In $(3i)^3$ cube both factors: $(3i)^3 = 27 i^3 = -27i$."""),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg3", "eg4"],
           summary=r"A cube and a product containing the square root of a negative number."),
    qtopic(group="Exercise 4.1", qids=["ex4.1.q8", "ex4.1.q9", "ex4.1.q10"],
           summary=r"Fourth power and cubes of complex numbers."),
    qtopic(group="Challenge on Powers and Identities",
           qids=["m3.mcq1", "m3.mcq2", "m3.mcq3", "m3.ar", "m3.case", "m3.hots", "m3.hots2"],
           summary=r"Objective, reasoning, case based and higher order questions on powers, roots and identities."),
    topic(
        name=r"Look Back: Powers and Identities",
        sections=["4.3.5 to 4.3.7"],
        objective=r"Review the cycle of powers, square roots of negative numbers and the identities.",
        summary=r"Key results, two common mistakes and a checklist.",
        concepts=[
            concept(
                name=r"Powers, Roots and Identities in Brief",
                role="reflect",
                pages="79 to 81",
                misconceptions=["MC3", "MC8"],
                blocks=[
                    ("summary", r"""1. $i^{4k} = 1$, $i^{4k + 1} = i$, $i^{4k + 2} = -1$, $i^{4k + 3} = -i$ for any integer $k$.
2. For $a > 0$, $\sqrt{-a} = \sqrt{a}\,i$. The square roots of $-a$ are $\sqrt{a}\,i$ and $-\sqrt{a}\,i$.
3. If $a < 0$ and $b < 0$ then $\sqrt{a}\sqrt{b} \neq \sqrt{ab}$.
4. The identities for $(z_1 \pm z_2)^2$, $(z_1 \pm z_2)^3$ and $z_1^2 - z_2^2$ hold for all complex numbers."""),
                    ("watch_for", r"""Mistake: $\sqrt{a}\sqrt{b} = \sqrt{ab}$ for all real $a, b$. Counter example: $\sqrt{-4}\sqrt{-9} = -6$ but $\sqrt{36} = 6$."""),
                    ("watch_for", r"""Mistake: $i^n$ keeps producing new values. Counter example: $i^{101} = i^1 = i$, one of only four values."""),
                    ("checklist", r"""I can evaluate any integer power of $i$.
I can write a square root of a negative number with $i$.
I can explain when the product rule for roots fails.
I can prove the square of a sum and use the cube identities."""),
                ],
            ),
        ],
    ),
    qtopic(group="Exit Check on Powers and Identities", qids=["m3.exit1", "m3.exit2", "m3.exit3"],
           summary=r"Three quick questions: powers, roots and a cube."),
]

MODULE = module(
    mid="M3",
    title=r"Powers of i, Square Roots of Negatives and Identities",
    short="Powers and Identities",
    sections="4.3.5 to 4.3.7",
    pages="79 to 81",
    summary=r"The cycle of the powers of $i$, square roots of negative real numbers and the identities for complex numbers.",
    objectives=[
        r"Evaluate integer powers of $i$.",
        r"Work with square roots of negative real numbers and state when the product rule fails.",
        r"Prove and apply the standard identities.",
    ],
    success=[
        r"I can reduce any power of $i$ to $1, i, -1$ or $-i$.",
        r"I can write $\sqrt{-a}$ as $\sqrt{a}\,i$ before calculating.",
        r"I can expand a cube of a complex number without sign errors.",
    ],
    minutes=130,
    recall=[
        (r"Compute $(1 + i)(1 - i)$.", r"$2$.", "previous module"),
        (r"What is the multiplicative inverse of $1 - 2i$?", r"$\frac{1}{5} + \frac{2}{5}i$.", "previous module"),
        (r"Expand $(p - q)^3$ for real numbers $p$ and $q$.",
         r"$p^3 - 3p^2 q + 3pq^2 - q^3$.", "Class 9"),
    ],
    progression={
        "Hook": (r"Finding $i^{2026}$ without long multiplication.", "Card: Looking for a Pattern"),
        "Recall": (r"Products, inverses and the cube formula for real numbers.", "Recall questions on the first card"),
        "Explore": (r"Students list powers of $i$ and test the root rule.", "C4-T301"),
        "Understand": (r"Why only the remainder of the exponent matters and where the root rule fails.", "C4-V301, C4-V302"),
        "Formalise": (r"Cycle formula, meaning of $\sqrt{-a}$ and the identities.", "Teaching cards"),
        "Derive and Prove": (r"Derivation of the powers, the contradiction argument (tested in a tool) and the identity proofs.", "Teaching cards, M11-CH04-T01 on Two Square Roots and One Symbol (tried before the derivation)"),
        "Apply": (r"Solved examples on products, a cube and surds.", "Examples 2, 3 and 4"),
        "Practise": (r"Exercise 4.1 questions 1 to 3 and 8 to 10.", "ex4.1.q1 to ex4.1.q3, ex4.1.q8 to ex4.1.q10"),
        "Challenge": (r"Lamp case study, assertion and reason, series of powers and a faulty proof.", "m3.case, m3.ar, m3.hots, m3.hots2"),
        "Reflect": (r"Two misconceptions and exit check.", "Look Back card, m3.exit1 to m3.exit3"),
    },
    misconceptions=["MC3", "MC8"],
    topics=TOPICS,
    questions=QUESTIONS,
    exit_reveals=[
        ("m3.exit1", r"An error here usually comes from taking a negative remainder for a negative exponent."),
        ("m3.exit2", r"Answering $6$ shows that the product rule for roots was applied to two negative numbers."),
        ("m3.exit3", r"A wrong sign shows that $i^2$ and $i^3$ are not yet reduced correctly inside the identity."),
    ],
)
