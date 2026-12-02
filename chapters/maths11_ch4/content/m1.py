# -*- coding: utf-8 -*-
from dsl import module, topic, qtopic, concept, q, video, tool15, diagram

# ------------------------------------------------------------------ videos
V101 = video(
    vid="C4-V101",
    title=r"Why we need new numbers",
    concept=r"Chapter motivation: an equation that real numbers cannot solve",
    pages="76 and 87",
    objective=r"Explain, with an example, why the real number system is not enough.",
    category="Chapter introduction and mathematical motivation",
    scenes=[
        ("0:00-0:50",
         r"Here is an old puzzle. Find two numbers whose sum is ten and whose product is forty. Try it before we go on.",
         r"Tablet ink: $x + y = 10$ and $xy = 40$. A small table of pairs $(1, 9)$, $(2, 8)$, $(3, 7)$ fills in with the products $9$, $16$, $21$."),
        ("0:50-2:10",
         r"Call one number $x$. The other is ten minus $x$. Let us rewrite their product as twenty five minus the square of $x$ minus five. A square of a real number is never negative, so the product can never be more than twenty five.",
         r"Chain $x(10 - x) = 25 - (x - 5)^2$, with the square circled. Graph of $y = x(10 - x)$ with highest point $(5, 25)$ and the line $y = 40$ above it, never touching."),
        ("2:10-3:00",
         r"A product of forty would need the square of $x$ minus five to be minus fifteen. No real number does that. The simplest equation with the same trouble is $x$ squared plus one equals zero.",
         r"$(x - 5)^2 = -15$ and $x^2 = -1$ side by side, each marked: no real solution."),
        ("3:00-4:20",
         r"We have met walls like this before. $x + 5 = 2$ needed negative integers. $3x = 2$ needed fractions. $x^2 = 2$ needed irrational numbers. Each time the number system grew, and the old numbers stayed inside it.",
         r"Nested loops drawn one by one: natural numbers, integers, rational numbers, real numbers, each with the equation that forced it. A larger empty loop appears around the real numbers."),
        ("4:20-5:30",
         r"The next loop needs just one new ingredient: a number whose square is minus one. In this chapter we build it, calculate with it, measure its size and see every such number as a point of a plane. You will also be able to check the strange answer to our puzzle.",
         r"A road map in ink: a new number, four operations, modulus and conjugate, a plane with a few points."),
    ],
    equations=[r"$x(10 - x) = 25 - (x - 5)^2$", r"$(x - 5)^2 = -15$", r"$x^2 + 1 = 0$",
               r"Graph of $y = x(10 - x)$ with the line $y = 40$", r"Nested number systems"],
    examples=["none: concept only"],
    pauses=[
        ("0:45", r"Find the largest product you can make from two real numbers with sum $10$.",
         r"$25$, from $5$ and $5$."),
        ("2:10", r"A product of $40$ needs $(x - 5)^2$ to be what? Is that possible for a real $x$?",
         r"$-15$. No, the square of a real number is never negative."),
        ("4:20", r"What property must one new number have, so that $x^2 + 1 = 0$ can be solved?",
         r"Its square must be $-1$."),
    ],
    takeaway=r"Some equations have no real solution, so mathematicians extend the number system, as they did several times before.",
    minutes=5.5,
    post_check=[
        (r"What is the largest possible product of two real numbers whose sum is $10$?", r"$25$"),
        (r"Which of $x + 3 = 0$, $x^2 - 3 = 0$, $x^2 + 3 = 0$ has no real solution?", r"$x^2 + 3 = 0$"),
    ],
    summary=r"A puzzle about two numbers with sum $10$ and product $40$ shows that real numbers are not enough. The video compares this with earlier extensions of the number system and sets out what the chapter will build.",
)

V102 = video(
    vid="C4-V102",
    title=r"Complex numbers: their parts and when they are equal",
    concept=r"The number $i$, the form $a + ib$, real part, imaginary part and equality",
    pages="76 to 77",
    objective=r"Read the parts of a complex number and solve an equality of complex numbers for real unknowns.",
    category="Concept explanation",
    scenes=[
        ("0:00-0:50",
         r"We write the square root of minus one as the letter $i$. So $i$ squared is minus one, and $i$ solves $x^2 + 1 = 0$.",
         r"$i = \sqrt{-1}$, $i^2 = -1$, then $i^2 + 1 = 0$ written line by line."),
        ("0:50-2:00",
         r"Now join a real number $a$ with a real multiple of $i$. Any number of the form $a$ plus $i b$ is called a complex number.",
         r"$a + ib$ with arrows: $a$ real, $b$ real. Three examples appear: $2 + i3$, $(-1) + i\sqrt{3}$, $4 + i\left(\frac{-1}{11}\right)$."),
        ("2:00-3:10",
         r"The number $a$ is the real part. The number $b$ is the imaginary part. Notice that the imaginary part is $b$ itself, without the $i$. So it is a real number.",
         r"$z = 2 + 5i$ with $\text{Re}\,z = 2$ boxed and $\text{Im}\,z = 5$ boxed. A struck out $\text{Im}\,z = 5i$."),
        ("3:10-4:10",
         r"When are two complex numbers equal? Their real parts must match, and their imaginary parts must match. So one complex equation is two real equations.",
         r"$a + ib = c + id$ splits into two ink arrows: $a = c$ and $b = d$."),
        ("4:10-5:30",
         r"Let us use this. Four $x$ plus $i$ times $3x - y$ equals three plus $i$ times minus six. Because $x$ and $y$ are real, we may compare parts. First $4x = 3$, then $3x - y = -6$.",
         r"$4x + i(3x - y) = 3 + i(-6)$; the real parts highlighted, then the imaginary parts. $x = \frac{3}{4}$, then $y = \frac{33}{4}$."),
        ("5:30-6:00",
         r"Remember three things: $i$ squared is minus one, the imaginary part is a real number, and equality means both parts agree.",
         r"Three short ink lines, ticked one at a time."),
    ],
    equations=[r"$i^2 = -1$", r"$z = a + ib$", r"$\text{Re}\,z = a$, $\text{Im}\,z = b$",
               r"$a + ib = c + id$ exactly when $a = c$ and $b = d$"],
    examples=["Example 1"],
    pauses=[
        ("2:45", r"What are the real and imaginary parts of $-7i$?", r"$\text{Re} = 0$, $\text{Im} = -7$."),
        ("4:30", r"Write the two real equations before the video does.", r"$4x = 3$ and $3x - y = -6$."),
    ],
    takeaway=r"A complex number carries two real numbers, so an equation between complex numbers gives two real equations.",
    minutes=6,
    post_check=[
        (r"What is $\text{Im}\,z$ for $z = 6 - 2i$?", r"$-2$"),
        (r"If $x + 2i = 5 + yi$ with $x, y$ real, what are $x$ and $y$?", r"$x = 5$, $y = 2$"),
        (r"True or false: every real number is a complex number.", r"True, since $a = a + i0$."),
    ],
    summary=r"The video defines $i$ and the form $a + ib$, names the real and imaginary parts, states when two complex numbers are equal and works through finding real $x$ and $y$ from one complex equation.",
)

# ------------------------------------------------------------------ questions
QUESTIONS = [
    q(qid="diag.q1", kind="diag", level="easy",
      question=r"""Which of the equations $x^2 - 9 = 0$, $x^2 = 0$ and $x^2 + 9 = 0$ has no real solution? Give a reason.""",
      steps=[r"$x^2 - 9 = 0$ gives $x = 3$ or $x = -3$.",
             r"$x^2 = 0$ gives $x = 0$.",
             r"$x^2 + 9 = 0$ gives $x^2 = -9$. The square of a real number is never negative, so no real $x$ works."],
      answer=r"$x^2 + 9 = 0$ has no real solution.",
      verify=[r"eq(3**2 - 9, 0)", r"solveset(x**2 + 9, x, S.Reals) == S.EmptySet"]),
    q(qid="diag.q2", kind="diag", level="easy",
      question=r"""Find the discriminant of $x^2 + 2x + 5 = 0$. What does it tell you about the real roots?""",
      steps=[r"Here $a = 1$, $b = 2$, $c = 5$.",
             r"$D = b^2 - 4ac = 4 - 20 = -16$.",
             r"Since $D < 0$, the equation has no real roots."],
      answer=r"$D = -16$, so there are no real roots.",
      verify=[r"eq(2**2 - 4*1*5, -16)", r"discriminant(x**2 + 2*x + 5, x) == -16"]),
    q(qid="diag.q3", kind="diag", level="easy",
      question=r"""Using standard identities, simplify $(3 + \sqrt{2})^2$ and $(3 + \sqrt{2})(3 - \sqrt{2})$.""",
      steps=[r"$(3 + \sqrt{2})^2 = 9 + 6\sqrt{2} + 2 = 11 + 6\sqrt{2}$.",
             r"$(3 + \sqrt{2})(3 - \sqrt{2}) = 3^2 - (\sqrt{2})^2 = 9 - 2 = 7$."],
      answer=r"$11 + 6\sqrt{2}$ and $7$.",
      verify=[r"eq((3 + sqrt(2))**2, 11 + 6*sqrt(2))", r"eq((3 + sqrt(2))*(3 - sqrt(2)), 7)"]),
    q(qid="diag.q4", kind="diag", level="easy",
      question=r"""Rationalise the denominator of $\frac{1}{3 - \sqrt{2}}$.""",
      steps=[r"Multiply the numerator and the denominator by $3 + \sqrt{2}$.",
             r"$\frac{1}{3 - \sqrt{2}} = \frac{3 + \sqrt{2}}{9 - 2} = \frac{3 + \sqrt{2}}{7}$."],
      answer=r"$\frac{3 + \sqrt{2}}{7}$",
      verify=[r"eq(1/(3 - sqrt(2)), (3 + sqrt(2))/7)"]),
    q(qid="diag.q5", kind="diag", level="easy",
      question=r"""In the coordinate plane, find the distance of the point $P(-3, 4)$ from the origin, and write the coordinates of the mirror image of $P$ in the $x$-axis.""",
      steps=[r"The distance from the origin is $\sqrt{(-3)^2 + 4^2} = \sqrt{25} = 5$.",
             r"Reflection in the $x$-axis keeps the first coordinate and changes the sign of the second."],
      answer=r"Distance $5$; mirror image $(-3, -4)$.",
      verify=[r"eq(sqrt((-3)**2 + 4**2), 5)"]),

    q(qid="eg1", kind="example", level="easy", page=77,
      question=r"""If $4x + i(3x - y) = 3 + i(-6)$, where $x$ and $y$ are real numbers, then find the values of $x$ and $y$.""",
      steps=[r"We have $4x + i(3x - y) = 3 + i(-6)$.",
             r"Since $x$ and $y$ are real, $4x$ and $3x - y$ are real. So we may equate the real parts and the imaginary parts of the two sides.",
             r"Real parts: $4x = 3$, so $x = \frac{3}{4}$.",
             r"Imaginary parts: $3x - y = -6$.",
             r"So $y = 3x + 6 = \frac{9}{4} + 6 = \frac{33}{4}$."],
      answer=r"$x = \frac{3}{4}$ and $y = \frac{33}{4}$.",
      verify=[r"eq(4*R(3,4) + i_*(3*R(3,4) - R(33,4)), 3 + i_*(-6))"]),

    q(qid="m1.mcq1", kind="mcq", level="easy",
      question=r"""If $z = -\sqrt{5} - 7i$, then $\text{Im}\,z$ is
(A) $-7i$
(B) $7$
(C) $-7$
(D) $-\sqrt{5}$""",
      steps=[r"Write $z = (-\sqrt{5}) + i(-7)$.",
             r"The imaginary part is the real number that multiplies $i$, which is $-7$."],
      answer=r"(C) $-7$",
      verify=[r"eq(im(-sqrt(5) - 7*i_), -7)"]),
    q(qid="m1.mcq2", kind="mcq", level="easy",
      question=r"""Which one of the following statements is true?
(A) $i$ is a real number whose square is $-1$.
(B) $i$ is a solution of $x^2 + 1 = 0$.
(C) $x^2 + 1 = 0$ has exactly one solution among the real numbers.
(D) $i^2 = 1$.""",
      steps=[r"By definition $i^2 = -1$, so $i^2 + 1 = 0$.",
             r"No real number has a negative square, so $i$ is not real and $x^2 + 1 = 0$ has no real solution."],
      answer=r"(B)",
      verify=[r"eq(i_**2 + 1, 0)"]),
    q(qid="m1.mcq3", kind="mcq", level="medium",
      question=r"""For real numbers $x$ and $y$, the equation $(x - 2) + i(y + 3) = 0$ holds exactly when
(A) $x = 2$ and $y = -3$
(B) $x = -2$ and $y = 3$
(C) $x = 2$ and $y = 3$
(D) $x - 2 = -(y + 3)$, with no other condition on $x$ and $y$""",
      steps=[r"Write the right side as $0 + i0$.",
             r"Equate real parts: $x - 2 = 0$. Equate imaginary parts: $y + 3 = 0$."],
      answer=r"(A) $x = 2$ and $y = -3$",
      verify=[r"eq((2 - 2) + i_*(-3 + 3), 0)"]),
    q(qid="m1.ar", kind="ar", level="easy", competency=True,
      question=r"""Assertion (A): The imaginary part of $3 - 4i$ is $-4$.
Reason (R): For $z = a + ib$, where $a$ and $b$ are real, the imaginary part of $z$ is the real number $b$.
Choose the correct option.
(A) Both A and R are true and R is the correct explanation of A.
(B) Both A and R are true but R is not the correct explanation of A.
(C) A is true but R is false.
(D) A is false but R is true.""",
      steps=[r"$3 - 4i = 3 + i(-4)$, so $b = -4$. The assertion is true.",
             r"The reason is the definition of the imaginary part, so it is true.",
             r"The assertion follows directly from this definition."],
      answer=r"(A)",
      verify=[r"eq(im(3 - 4*i_), -4)"]),
    q(qid="m1.case", kind="case", level="medium", competency=True,
      question=r"""Engineers who work with alternating current describe a circuit part by its impedance, a complex number $Z = R + iX$. The real part $R$ is the resistance and the imaginary part $X$ is the reactance, both measured in ohms.
(i) Part P has $Z = 12 + 5i$. State its resistance and its reactance.
(ii) Part Q has resistance $8$ ohms and reactance $-3$ ohms. Write its impedance in the form $a + ib$.
(iii) A plain resistor of $20$ ohms has zero reactance. Write its impedance as a complex number.
(iv) Part S has $Z = (2x - 1) + i(y + 4)$ with $x, y$ real. It must match a part with $Z = 9 - 2i$. Find $x$ and $y$.
(v) A trainee says that the reactance of part P is $5i$ ohms. Correct the statement.""",
      steps=[r"(i) $\text{Re}\,Z = 12$ and $\text{Im}\,Z = 5$: resistance $12$ ohms, reactance $5$ ohms.",
             r"(ii) $Z = 8 + i(-3) = 8 - 3i$.",
             r"(iii) $Z = 20 + i0$.",
             r"(iv) Equate real parts: $2x - 1 = 9$, so $x = 5$. Equate imaginary parts: $y + 4 = -2$, so $y = -6$.",
             r"(v) The reactance is the imaginary part, which is the real number $5$. The term $5i$ is not the imaginary part."],
      answer=r"(i) $12$ ohms and $5$ ohms (ii) $8 - 3i$ (iii) $20 + 0i$ (iv) $x = 5$, $y = -6$ (v) the reactance is $5$ ohms.",
      verify=[r"eq(im(12 + 5*i_), 5)", r"eq((2*5 - 1) + i_*(-6 + 4), 9 - 2*i_)"]),
    q(qid="m1.hots", kind="hots", level="hard",
      question=r"""(i) Find all complex numbers $x + iy$ ($x, y$ real) for which $(x^2 - 5x + 6) + i(y^2 - 4) = 0$.
(ii) A student says that $a + ib = 0$ always forces $a = 0$ and $b = 0$. Find values of $a$ and $b$ which are not both real and show that the statement then fails.""",
      steps=[r"(i) Since $x$ and $y$ are real, both brackets are real. So $x^2 - 5x + 6 = 0$ and $y^2 - 4 = 0$.",
             r"$x^2 - 5x + 6 = (x - 2)(x - 3) = 0$ gives $x = 2$ or $3$. Also $y = 2$ or $-2$.",
             r"The two conditions are independent, so there are four numbers.",
             r"(ii) Take $a = i$ and $b = -1$. Then $a + ib = i + i(-1) = i - i = 0$, although neither $a$ nor $b$ is zero.",
             r"So equating parts is allowed only when $a$ and $b$ are real."],
      answer=r"(i) $2 + 2i$, $2 - 2i$, $3 + 2i$, $3 - 2i$ (ii) for example $a = i$, $b = -1$.",
      verify=[r"all(eq((p_**2 - 5*p_ + 6) + i_*(s_**2 - 4), 0) for p_ in (2, 3) for s_ in (2, -2))",
              r"eq(i_ + i_*(-1), 0)"]),

    q(qid="m1.exit1", kind="exit", level="easy",
      question=r"""Write $\text{Re}\,z$ and $\text{Im}\,z$ for $z = -4i$. Is $z$ equal to $-4$?""",
      steps=[r"$z = 0 + i(-4)$, so $\text{Re}\,z = 0$ and $\text{Im}\,z = -4$.",
             r"$-4 = -4 + i0$. The real parts $0$ and $-4$ differ, so the numbers are not equal."],
      answer=r"$\text{Re}\,z = 0$, $\text{Im}\,z = -4$, and $z \neq -4$.",
      verify=[r"eq(re(-4*i_), 0)", r"eq(im(-4*i_), -4)"]),
    q(qid="m1.exit2", kind="exit", level="medium",
      question=r"""Find real numbers $x$ and $y$ if $(3x - 1) + i(x + y) = 5 + 4i$.""",
      steps=[r"Equate real parts: $3x - 1 = 5$, so $x = 2$.",
             r"Equate imaginary parts: $x + y = 4$, so $y = 2$."],
      answer=r"$x = 2$, $y = 2$.",
      verify=[r"eq((3*2 - 1) + i_*(2 + 2), 5 + 4*i_)"]),
    q(qid="m1.exit3", kind="exit", level="easy",
      question=r"""Explain why no real number satisfies $x^2 = -1$, and name a number that does.""",
      steps=[r"If $x$ is real then $x^2 \geq 0$, so $x^2$ cannot equal $-1$.",
             r"The number $i$ is defined so that $i^2 = -1$. The number $-i$ also works, since $(-i)^2 = -1$."],
      answer=r"A real square is never negative; $i$ satisfies the equation (so does $-i$).",
      verify=[r"eq(i_**2, -1)"]),
]
# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name=r"Why Do We Need New Numbers?",
        kind="framing",
        sections=["4.1"],
        summary=r"A puzzle that no pair of real numbers can solve shows why a larger number system is needed.",
        concepts=[
            concept(
                name=r"A Puzzle With No Real Answer",
                role="hook",
                pages="76",
                videos=[V101],
                blocks=[
                    ("hook", r"""Find two numbers whose sum is $10$ and whose product is $40$.
Try $1$ and $9$, then $4$ and $6$, then $5$ and $5$. How close can you get?"""),
                    ("explore", r"""Call the numbers $x$ and $10 - x$. Then
$x(10 - x) = 25 - (x - 5)^2$.
A square of a real number is never negative. So the product is at most $25$."""),
                    ("predict", r"""Does this mean the puzzle has no answer at all, or only no answer among the real numbers? Write down your guess."""),
                    ("text", r"""This chapter builds a larger family of numbers. In that family the puzzle does have an answer."""),
                    ("history", r"""The great mathematician Gauss said: Mathematics is the Queen of Sciences and Arithmetic is the Queen of Mathematics."""),
                ],
            ),
        ],
    ),
    topic(
        name=r"What You Already Know",
        sections=["4.1"],
        objective=r"Recall the facts from earlier classes that this chapter builds on.",
        summary=r"A quick return to squares, the discriminant, identities, rationalising and the coordinate plane, followed by a five question check.",
        concepts=[
            concept(
                name=r"Tools You Bring With You",
                role="recall",
                pages="76",
                blocks=[
                    ("recall", r"""This chapter leans on five skills.
1. Squares of real numbers: needed to see why a new number is required.
2. Quadratic equations and the discriminant $b^2 - 4ac$: the motivation for the chapter.
3. Identities such as $(a + b)^2$ and $a^2 - b^2$: used in products and quotients.
4. Surds and rationalising a denominator: the same idea divides complex numbers.
5. The coordinate plane and distance: used to draw complex numbers."""),
                    ("text", r"""Answer the five starting questions next, one for each skill. If one is hard, revise that skill before going on."""),
                ],
            ),
        ],
    ),
    qtopic(group="Starting Check", qids=["diag.q1", "diag.q2", "diag.q3", "diag.q4", "diag.q5"],
           summary=r"Five short questions on the facts this chapter uses."),
    topic(
        name=r"The Number i",
        sections=["4.1", "4.2"],
        objective=r"Explain why the number $i$ is introduced and what defines it.",
        key_terms=[r"$i$", "extension of the number system"],
        summary=r"The equation $x^2 + 1 = 0$ has no real solution. A new number $i$ with $i^2 = -1$ solves it. Its acceptance took many centuries.",
        concepts=[
            concept(
                name=r"An Equation Real Numbers Cannot Solve",
                role="explore",
                pages="76",
                objective=r"Explain why the real number system must be extended to solve $x^2 + 1 = 0$.",
                bloom="Understand",
                refs=["Introduction"],
                key_terms=["real number system", "discriminant"],
                blocks=[
                    ("explore", r"""Solve, if you can, $x^2 = 9$, $x^2 = 2$, $x^2 = 0$ and $x^2 = -1$. Use only real numbers.
Which one fails? What property of real squares stops it?"""),
                    ("text", r"""In earlier classes you studied linear equations in one and two variables, and quadratic equations in one variable.
You saw that $x^2 + 1 = 0$ has no real solution. It gives $x^2 = -1$, but the square of every real number is non-negative."""),
                    ("text", r"""So we need to extend the real number system to a larger system, in which $x^2 = -1$ can be solved.
The wider aim is to solve $ax^2 + bx + c = 0$ when $D = b^2 - 4ac < 0$. This is not possible in the system of real numbers."""),
                    ("predict", r"""Suppose a number $j$ satisfies $j^2 = -1$. Can $j$ be a positive real number, a negative real number, or zero? Decide before reading on."""),
                    ("remark", r"""It can be none of these. Positive and negative real numbers have positive squares, and $0^2 = 0$. So $j$ must be a new kind of number."""),
                ],
            ),
            concept(
                name=r"Defining the Number i",
                role="formalise",
                pages="76",
                objective=r"State the defining property of $i$ and use it to test whether a number solves an equation.",
                bloom="Apply",
                refs=["D: the number i"],
                key_terms=[r"$i$", r"$\sqrt{-1}$"],
                misconceptions=["MC1"],
                blocks=[
                    ("definition", r"""Let us denote $\sqrt{-1}$ by the symbol $i$. Then we have $i^2 = -1$."""),
                    ("text", r"""In plain words: $i$ is a new number, not a real number, whose square is $-1$.
Since $i^2 + 1 = -1 + 1 = 0$, the number $i$ is a solution of the equation $x^2 + 1 = 0$."""),
                    ("teaching_example", r"""Test whether $i$ solves $x^4 - 1 = 0$. Complete the missing steps.
Step 1: $i^4 = (i^2)^2$.
Step 2: $(i^2)^2 = (\boxed{?})^2$.
Step 3: so $i^4 - 1 = \boxed{?}$.
Check: $i^2 = -1$, so $i^4 = (-1)^2 = 1$ and $i^4 - 1 = 0$. Yes, $i$ is a solution."""),
                    ("watch_for", r"""It is a mistake to think that we cannot calculate with $i$ because it is not real. $i$ is fixed by one rule, $i^2 = -1$. The next sections define addition and multiplication so that the usual laws still work, for example $(2 + 3i) + (1 - i) = 3 + 2i$."""),
                ],
            ),
            concept(
                name=r"The Long Road to i",
                role="understand",
                pages="87 to 88",
                objective=r"Describe how mathematicians gradually came to accept square roots of negative numbers.",
                bloom="Understand",
                refs=["Historical Note"],
                key_terms=["Mahavira", "Bhaskara", "Cardan", "Euler", "Hamilton"],
                blocks=[
                    ("history", r"""The Greeks already recognised that a negative number has no square root among the real numbers.
The Indian mathematician Mahavira (850) was the first to state this difficulty clearly. In his work Ganitasara Sangraha he says that, in the nature of things, a negative quantity is not a square, so it has no square root.
Bhaskara, in his work Bijaganita written in 1150, also says that there is no square root of a negative quantity, for it is not a square."""),
                    ("history", r"""Cardan (1545) considered the problem $x + y = 10$, $xy = 40$. He obtained $x = 5 + \sqrt{-15}$ and $y = 5 - \sqrt{-15}$, and then set these numbers aside as useless.
Albert Girard (about 1625) accepted square roots of negative numbers. He said that this lets us get as many roots as the degree of the polynomial equation.
Euler was the first to use the symbol $i$ for $\sqrt{-1}$.
W. R. Hamilton (about 1830) regarded $a + ib$ as an ordered pair $(a, b)$ of real numbers. This gave a purely mathematical definition and avoided the so called imaginary numbers."""),
                    ("remark", r"""Look at Cardan's two numbers again. Their sum is $10$ because the square root terms cancel. That is the puzzle from the start of this chapter."""),
                ],
            ),
        ],
    ),
    topic(
        name=r"Complex Numbers and Their Parts",
        sections=["4.2"],
        objective=r"Describe a complex number by its two real parts and decide when two complex numbers are equal.",
        key_terms=["complex number", "real part", "imaginary part", "equality"],
        summary=r"A complex number has the form $a + ib$ with $a, b$ real. Its real part is $a$ and its imaginary part is $b$. Two complex numbers are equal when both parts agree.",
        concepts=[
            concept(
                name=r"The Form a + ib",
                role="formalise",
                pages="76",
                objective=r"Identify complex numbers and write a given number in the form $a + ib$.",
                bloom="Understand",
                refs=["D: complex number"],
                key_terms=["complex number"],
                videos=[V102],
                blocks=[
                    ("explore", r"""Think about $(x - 2)^2 = -9$. Since $(3i)^2 = 9i^2 = -9$, we can take $x - 2 = 3i$.
What does the solution $x$ look like? It is a real number plus a real multiple of $i$."""),
                    ("definition", r"""A number of the form $a + ib$, where $a$ and $b$ are real numbers, is defined to be a complex number."""),
                    ("text", r"""For example, $2 + i3$, $(-1) + i\sqrt{3}$ and $4 + i\left(\frac{-1}{11}\right)$ are complex numbers.
We often name a complex number by one letter, $z = a + ib$."""),
                    ("note", r"""$i3$ and $3i$ mean the same thing: $3$ times $i$.
Every real number $a$ can be written as $a + i0$, so the real numbers sit inside the complex numbers.
A number such as $0 + i7$, written simply $7i$, has no real term."""),
                    ("predict", r"""Write $-5$, $-i$ and $\sqrt{2} - 6i$ in the form $a + ib$. Check: $-5 + i0$, $0 + i(-1)$, $\sqrt{2} + i(-6)$."""),
                ],
            ),
            concept(
                name=r"Real Part and Imaginary Part",
                role="understand",
                pages="76",
                objective=r"Read the real part and the imaginary part of any complex number, including one with a missing term.",
                bloom="Understand",
                refs=["D: real and imaginary parts"],
                key_terms=[r"$\text{Re}\,z$", r"$\text{Im}\,z$"],
                misconceptions=["MC2"],
                blocks=[
                    ("definition", r"""For the complex number $z = a + ib$, $a$ is called the real part, denoted by $\text{Re}\,z$, and $b$ is called the imaginary part, denoted by $\text{Im}\,z$, of the complex number $z$."""),
                    ("text", r"""For example, if $z = 2 + i5$, then $\text{Re}\,z = 2$ and $\text{Im}\,z = 5$."""),
                    ("watch_for", r"""The imaginary part is a real number. $\text{Im}(2 + 5i) = 5$, not $5i$.
The sign belongs to the part: $\text{Im}(7 - 3i) = -3$."""),
                    ("teaching_example", r"""Complete the missing entries.
$z = -3 - i\sqrt{7}$: $\text{Re}\,z = -3$, $\text{Im}\,z = \boxed{?}$.
$z = 6i$: $\text{Re}\,z = \boxed{?}$, $\text{Im}\,z = 6$.
$z = -4$: $\text{Re}\,z = \boxed{?}$, $\text{Im}\,z = \boxed{?}$.
Check: $-\sqrt{7}$; then $0$; then $-4$ and $0$."""),
                ],
            ),
            concept(
                name=r"When Are Two Complex Numbers Equal?",
                role="apply",
                pages="76 to 77",
                objective=r"Find real unknowns from an equation between complex numbers by equating parts.",
                bloom="Apply",
                refs=["D: equality of complex numbers"],
                key_terms=["equality", "equating parts"],
                blocks=[
                    ("predict", r"""Can $x + 3i$ and $5 + yi$ be the same number? For which real $x$ and $y$?"""),
                    ("definition", r"""Two complex numbers $z_1 = a + ib$ and $z_2 = c + id$ are equal if $a = c$ and $b = d$."""),
                    ("text", r"""So one equation between two complex numbers gives two equations between real numbers: one for the real parts and one for the imaginary parts.
We use this both ways. If both parts agree, the numbers are equal. If the numbers are equal, we may equate their real parts and their imaginary parts."""),
                    ("note", r"""Check first that the letters stand for real numbers. Only then are the two brackets in $a + ib$ the real and imaginary parts."""),
                    ("teaching_example", r"""Find real $x$ and $y$ if $(x + 2y) + i(2x - y) = 5 + 5i$. Complete the missing steps.
Step 1: real parts give $x + 2y = 5$.
Step 2: imaginary parts give $\boxed{?}$.
Step 3: solving the pair gives $x = \boxed{?}$ and $y = \boxed{?}$.
Check: $2x - y = 5$; $x = 3$ and $y = 1$. Substituting, $(3 + 2) + i(6 - 1) = 5 + 5i$."""),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg1"],
           summary=r"Finding two real unknowns from one equation between complex numbers."),
    qtopic(group="Challenge on Complex Numbers",
           qids=["m1.mcq1", "m1.mcq2", "m1.mcq3", "m1.ar", "m1.case", "m1.hots"],
           summary=r"Objective, reasoning, case based and higher order questions on the form $a + ib$ and equality."),
    topic(
        name=r"Look Back: Complex Numbers",
        sections=["4.1", "4.2"],
        objective=r"Review the meaning of $i$, the parts of a complex number and equality.",
        summary=r"Key ideas, two common mistakes and a checklist.",
        concepts=[
            concept(
                name=r"What Must Stay With You",
                role="reflect",
                pages="76 to 77",
                misconceptions=["MC1", "MC2"],
                blocks=[
                    ("summary", r"""1. $x^2 + 1 = 0$ has no real solution, so the number system is extended.
2. $i = \sqrt{-1}$ and $i^2 = -1$.
3. A complex number is $z = a + ib$ with $a, b$ real; $\text{Re}\,z = a$ and $\text{Im}\,z = b$.
4. $a + ib = c + id$ exactly when $a = c$ and $b = d$."""),
                    ("watch_for", r"""Mistake: a number with $i$ in it cannot be calculated with. Counter example: $i$ obeys $i^2 = -1$ and the usual laws, so $(2 + 3i) + (1 - i) = 3 + 2i$."""),
                    ("watch_for", r"""Mistake: the imaginary part of $a + ib$ is $ib$. Counter example: $\text{Im}(2 + 5i) = 5$, a real number, not $5i$."""),
                    ("checklist", r"""I can explain why $i$ is needed.
I can write any given number in the form $a + ib$.
I can state the real part and the imaginary part.
I can solve for real unknowns by equating parts."""),
                ],
            ),
        ],
    ),
    qtopic(group="Exit Check on Complex Numbers", qids=["m1.exit1", "m1.exit2", "m1.exit3"],
           summary=r"Three quick questions on parts, equality and the number $i$."),
]

MODULE = module(
    mid="M1",
    title=r"The Number i and Complex Numbers",
    short="Complex Numbers",
    sections="4.1, 4.2",
    pages="76 to 77",
    summary=r"Why real numbers are not enough, the number $i$, complex numbers $a + ib$, their real and imaginary parts, and equality.",
    objectives=[
        r"Explain why the real number system is extended and state that $i^2 = -1$.",
        r"Identify the real part and the imaginary part of a complex number.",
        r"Use equality of complex numbers to find real unknowns.",
    ],
    success=[
        r"I can say why $x^2 + 1 = 0$ needs a new number.",
        r"I can write numbers in the form $a + ib$ and name both parts.",
        r"I can turn one complex equation into two real equations.",
    ],
    minutes=100,
    recall=[
        (r"Which kind of number do you need to solve $x + 7 = 3$, and which to solve $5x = 2$?",
         r"$x = -4$ needs integers; $x = \frac{2}{5}$ needs rational numbers.", "Classes 7 and 8"),
        (r"Can $x^2 = 2$ be solved with a rational number? With a real number?",
         r"No rational number works. The real solutions are $\sqrt{2}$ and $-\sqrt{2}$.", "Class 9"),
        (r"What are $(\sqrt{5})^2$ and $(-\sqrt{5})^2$?",
         r"Both are $5$.", "Class 9"),
    ],
    progression={
        "Hook": (r"The puzzle: two numbers with sum $10$ and product $40$.", "C4-V101 and the framing card"),
        "Recall": (r"Squares, discriminant, identities, rationalising and distance.", "Starting Check, diag.q1 to diag.q5"),
        "Explore": (r"Students try $x^2 = -1$ and predict what kind of number could solve it.", "Card: An Equation Real Numbers Cannot Solve"),
        "Understand": (r"Parts of a complex number and how $i$ was accepted over time.", "C4-V102, history card, parts card"),
        "Formalise": (r"Definitions of $i$, complex number, real and imaginary parts and equality.", "Teaching cards"),
        "Derive and Prove": (r"Reasoning that no real number can have square $-1$.", "Card: An Equation Real Numbers Cannot Solve"),
        "Apply": (r"Equating parts to find real unknowns.", "Partly worked example, then Example 1"),
        "Practise": (r"Reading parts and solving equalities.", "Challenge MCQs"),
        "Challenge": (r"Case study on impedance, assertion and reason, higher order question.", "m1.case, m1.ar, m1.hots"),
        "Reflect": (r"Key ideas, two misconceptions and exit check.", "Look Back card, m1.exit1 to m1.exit3"),
    },
    misconceptions=["MC1", "MC2"],
    topics=TOPICS,
    questions=QUESTIONS,
    exit_reveals=[
        ("m1.exit1", r"Giving $\text{Im}\,z = -4i$, or saying $-4i = -4$, shows that the imaginary part is still being confused with the imaginary term."),
        ("m1.exit2", r"A wrong pair usually means the two parts were mixed in one equation; real and imaginary parts must be equated separately."),
        ("m1.exit3", r"Saying that $-1$ or $1$ works shows that the sign of a real square is not yet secure."),
    ],
)
