# -*- coding: utf-8 -*-
"""Class 11, Chapter 4: chapter-level facts, shared by every module file in this folder."""
from dsl import chapter

CHAPTER = chapter(
    question_videos=True,   # solution videos on textbook questions (owner's rule of 7 December 2026)
    chapter_id="cbse_eng_maths11_ch4",
    chapter_master_id=1441,
    subject_ref_id=183,
    grade=11,
    number=4,
    name="Complex Numbers and Quadratic Equations",
    textbook_url="https://media.singularity-learn.com/singularity_frontend_assest/textbooks/c1ff25ee-af97-41e7-8578-79a5c3edad8f.pdf",
    book_pages="76 to 88",
    big_idea=r"The real numbers cannot solve $x^2 + 1 = 0$. Adding one new number $i$ with $i^2 = -1$ gives a number system, the complex numbers $a + ib$, in which we can add, subtract, multiply and divide, and in which every number is also a point of a plane.",
    why_it_matters=r"Complex numbers join algebra with geometry: modulus is a distance and conjugation is a mirror reflection. They are used in alternating current circuits, signal processing, control systems and computer graphics, and they appear throughout higher mathematics.",
    leads_to=r"Quadratic equations with negative discriminant, polynomial roots, trigonometric and polar forms in higher study, vectors and three dimensional geometry, and JEE level problems on loci in the complex plane.",
    inventory={
        "sections": [
            ("4.1", "Introduction", 76), ("4.2", "Complex Numbers", 76), ("4.3", "Algebra of Complex Numbers", 77),
            ("4.3.1", "Addition of two complex numbers", 77), ("4.3.2", "Difference of two complex numbers", 77),
            ("4.3.3", "Multiplication of two complex numbers", 78), ("4.3.4", "Division of two complex numbers", 78),
            ("4.3.5", "Power of i", 79), ("4.3.6", "The square roots of a negative real number", 79),
            ("4.3.7", "Identities", 80), ("4.4", "The Modulus and the Conjugate of a Complex Number", 81),
            ("4.5", "Argand Plane and Polar Representation", 83),
        ],
        "definitions": [
            "D: the number i", "D: complex number", "D: real and imaginary parts", "D: equality of complex numbers",
            "D: sum", "D: difference", "D: product", "D: quotient", "D: modulus", "D: conjugate", "D: Argand plane",
            "D: real axis and imaginary axis",
        ],
        "theorems": [
            "P: laws of addition", "P: laws of multiplication", "P: multiplicative inverse", "P: powers of i",
            "P: square roots of a negative number", "P: identities", "P: modulus and conjugate results",
            "P: inverse using the conjugate",
        ],
        "proofs": [
            "Proof: square of a sum", "Derivation: powers of i", "Argument: product of square roots",
            "Derivation: inverse using the conjugate",
        ],
        "other": [
            "Introduction", "Fig 4.1", "Fig 4.2", "Fig 4.3", "Summary", "Historical Note",
        ],
        "examples": 8,
        "exercises": {"4.1": 14, "misc": 14},
    },
    deleted=[
        ("Polar representation of a complex number", "The heading of section 4.5 still says 'and Polar Representation', but these pages contain no polar form."),
        ("Quadratic equations with complex roots, and square roots of a complex number", "Named in the chapter title and introduction, but these pages contain no section on them."),
    ],
    prerequisites=[
        (r"Real numbers and the fact that the square of a real number is never negative", "Classes 9 and 10", r"Why $x^2 = -1$ needs a new number"),
        (r"Solving quadratic equations and the discriminant $b^2 - 4ac$", "Class 10", "Motivating complex numbers"),
        (r"Algebraic identities such as $(a+b)^2$ and $a^2 - b^2$", "Classes 8 and 9", "Identities and division"),
        (r"Surds and rationalising a denominator", "Class 9", "Writing a quotient in the form $a + ib$"),
        (r"Points on the coordinate plane and the distance formula", "Classes 9 and 10", "The Argand plane and the modulus"),
    ],
    misconceptions=[
        ("MC1", r"A number with $i$ in it is not a real thing, so it cannot be calculated with.", r"$i$ is defined by $i^2 = -1$ and then obeys the usual laws: $(2 + 3i) + (1 - i) = 3 + 2i$.", "M1"),
        ("MC2", r"The imaginary part of $a + ib$ is $ib$.", r"$\text{Im}(2 + 5i) = 5$, a real number, not $5i$.", "M1"),
        ("MC3", r"$\sqrt{a}\sqrt{b} = \sqrt{ab}$ for all real numbers.", r"$\sqrt{-4}\sqrt{-9} = (2i)(3i) = -6$, but $\sqrt{36} = 6$.", "M3"),
        ("MC4", r"$|z_1 + z_2| = |z_1| + |z_2|$ always.", r"For $z_1 = 1$ and $z_2 = i$: $|1 + i| = \sqrt{2}$ while $|1| + |i| = 2$.", "M4"),
        ("MC5", r"The conjugate changes the sign of both parts, or of the first term written.", r"The conjugate of $-3i - 5$ is $3i - 5$: only the sign of the imaginary part changes.", "M4"),
        ("MC6", r"Complex numbers can be compared with $>$ and $<$ like real numbers.", r"$2 + 3i$ and $3 + 2i$ are two different points at the same distance from the origin; neither is greater.", "M5"),
        ("MC7", r"$\frac{1}{a + ib} = \frac{1}{a} + \frac{1}{ib}$.", r"For $a = b = 1$ the left side is $\frac{1 - i}{2}$ and the right side is $1 - i$.", "M2"),
        ("MC8", r"$i^n$ keeps giving new values as $n$ grows.", r"$i^n$ only takes the four values $i, -1, -i, 1$, repeating with period $4$.", "M3"),
    ],
    spaced_review=[
        ("After 1 week", ["eg1", "ex4.1.q5", "ex4.1.q1", "ex4.1.q8"]),
        ("After 3 weeks", ["ex4.1.q11", "ex4.1.q14", "misc.q3", "misc.q7"]),
        ("After 6 weeks", ["eg8", "misc.q5", "misc.q11", "misc.q14"]),
    ],
    summary_sheet=[
        r"A complex number is $a + ib$ with $a, b$ real; $a = \text{Re}\,z$ and $b = \text{Im}\,z$.",
        r"$a + ib = c + id$ exactly when $a = c$ and $b = d$.",
        r"$z_1 + z_2 = (a + c) + i(b + d)$ and $z_1 z_2 = (ac - bd) + i(ad + bc)$.",
        r"For $z = a + ib \ne 0$: $z^{-1} = \frac{a}{a^2 + b^2} + i\,\frac{-b}{a^2 + b^2} = \frac{\overline{z}}{|z|^2}$.",
        r"For any integer $k$: $i^{4k} = 1$, $i^{4k+1} = i$, $i^{4k+2} = -1$, $i^{4k+3} = -i$.",
        r"For $a > 0$: $\sqrt{-a} = \sqrt{a}\,i$. If both $a, b < 0$ then $\sqrt{a}\sqrt{b} \ne \sqrt{ab}$.",
        r"$|z| = \sqrt{a^2 + b^2}$, $\overline{z} = a - ib$ and $z\,\overline{z} = |z|^2$.",
        r"$|z_1 z_2| = |z_1||z_2|$, $\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}$, $\overline{z_1 z_2} = \overline{z_1}\,\overline{z_2}$, $\overline{z_1 \pm z_2} = \overline{z_1} \pm \overline{z_2}$, $\overline{\left(\frac{z_1}{z_2}\right)} = \frac{\overline{z_1}}{\overline{z_2}}$ (with $z_2 \ne 0$ for quotients).",
        r"In the Argand plane $x + iy$ is the point $(x, y)$; $|z|$ is its distance from the origin and $\overline{z}$ is its reflection in the real axis.",
    ],
    concept_map=[
        (r"Equation $x^2 + 1 = 0$", "forces us to define", r"the number $i$"),
        (r"The number $i$", "builds", r"complex numbers $a + ib$"),
        (r"Complex numbers", "can be", "added, subtracted, multiplied and divided"),
        ("Multiplication", "gives", r"the cycle of powers of $i$ and the usual identities"),
        ("Conjugate and modulus", "give", "the multiplicative inverse and division"),
        ("Argand plane", "shows", "modulus as distance and conjugate as reflection"),
    ],
    unsure=[
        r"Miscellaneous Exercise Q4 uses the square root of a complex number, which these pages never define. It is read as $(x - iy)^2 = \frac{a - ib}{c - id}$ and proved with moduli.",
        r"Miscellaneous Exercise Q4, Q6, Q10 and Q13 do not say the letters are real (Q10 also needs $x$ and $y$ non-zero); the solutions state these assumptions.",
        "Example 8 does not say that a and b are not both zero; the solution states it.",
        "Added beyond the chapter text: short proofs of the addition laws and of some multiplication laws (stated without proof there), an argument that complex numbers cannot be ordered, and a few questions marked Extension.",
        "The section 4.5 heading mentions polar representation, but these pages contain none, so it is not taught.",
    ],
    book_errata=[
        (78, r"The multiplicative inverse is said to exist for $z = a + ib$ with $a \ne 0$, $b \ne 0$.", r"It exists for every non-zero $z$, that is when $a$ and $b$ are not both zero."),
        (87, r"The Summary repeats the condition $a \ne 0$, $b \ne 0$.", r"The condition is $a^2 + b^2 \ne 0$."),
        (84, r"The conjugate is printed as $z = x - iy$ without the bar.", r"$\overline{z} = x - iy$."),
    ],
)
