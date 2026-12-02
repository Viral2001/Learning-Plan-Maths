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

    q(qid="eg1", kind="example", level="easy", page=77,
      question=r"""If $4x + i(3x - y) = 3 + i(-6)$, where $x$ and $y$ are real numbers, then find the values of $x$ and $y$.""",
      steps=[r"We have $4x + i(3x - y) = 3 + i(-6)$.",
             r"Since $x$ and $y$ are real, $4x$ and $3x - y$ are real. So we may equate the real parts and the imaginary parts of the two sides.",
             r"Real parts: $4x = 3$, so $x = \frac{3}{4}$.",
             r"Imaginary parts: $3x - y = -6$.",
             r"So $y = 3x + 6 = \frac{9}{4} + 6 = \frac{33}{4}$."],
      answer=r"$x = \frac{3}{4}$ and $y = \frac{33}{4}$.",
      verify=[r"eq(4*R(3,4) + i_*(3*R(3,4) - R(33,4)), 3 + i_*(-6))"]),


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
        "Recall": (r"Squares, discriminant, identities, rationalising and distance.", "Recall block on the first card"),
        "Explore": (r"Students try $x^2 = -1$ and predict what kind of number could solve it.", "Card: An Equation Real Numbers Cannot Solve"),
        "Understand": (r"Parts of a complex number and how $i$ was accepted over time.", "C4-V102, history card, parts card"),
        "Formalise": (r"Definitions of $i$, complex number, real and imaginary parts and equality.", "Teaching cards"),
        "Derive and Prove": (r"Reasoning that no real number can have square $-1$.", "Card: An Equation Real Numbers Cannot Solve"),
        "Apply": (r"Equating parts to find real unknowns.", "Partly worked example, then Example 1"),
        "Practise": (r"Reading parts and solving equalities.", "Challenge MCQs"),
        "Challenge": (r"The harder textbook examples and exercises of this module.", "Questions topics of this module"),
        "Reflect": (r"Key ideas, two misconceptions.", "Look Back card"),
    },
    misconceptions=["MC1", "MC2"],
    topics=TOPICS,
    questions=QUESTIONS,
)
