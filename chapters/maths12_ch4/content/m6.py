# -*- coding: utf-8 -*-
"""Class 12, Chapter 4, Module 6: Mixed revision and chapter summary."""
from dsl import module, topic, qtopic, concept, q, video, concept_image, diagram

SOLVED = "Solved examples and problem-solving methods"


def L(*lines):
    return "\n".join(lines)


# ====================================================================================== concept images
I_METHOD = concept_image(
    title="Read the wording, then choose the first move",
    description="Five kinds of mixed question on determinants, each joined to the first step that suits it.",
    spec=(r"16:9, white background, five horizontal rows. Each row has a box on the left in #0072B2, an arrow in #6B7280 and a "
          r"box on the right in #009E73. Row 1: 'determinant with zeros' to 'expand along that row or column'. Row 2: 'show it "
          r"is free of θ' to 'expand, then simplify'. Row 3: 'inverse of a product' to 'reverse the order of the inverses'. "
          r"Row 4: 'system of linear equations' to 'write AX = B, test |A|'. Row 5: 'unknowns in denominators' to 'substitute, "
          r"then solve'."),
    labels=["determinant with zeros", "expand along that row or column", "show it is free of θ", "expand, then simplify",
            "inverse of a product", "reverse the order of the inverses", "system of linear equations",
            "write AX = B, test |A|", "unknowns in denominators", "substitute, then solve"],
    context=r"The five routes are those used on the mixed examples and exercises of the chapter.",
    alt="Five kinds of question and the first step suited to each.",
    checks=["Each left box has exactly one arrow", "No numerical answer appears"])

I_TRIG = concept_image(
    title="Expand where the zeros are",
    description="A determinant of order three with angle entries whose third column has two zeros, so that only one smaller determinant is needed.",
    spec=(r"16:9, white background. Left: a determinant between two vertical bars with rows (cos θ, −sin θ, 0), (sin θ, cos θ, 0), "
          r"(x, y, 1). The third column is shaded and tagged 'expand along this column' in #CC79A7. The entry 1 is circled in "
          r"#E69F00, with its row and its column struck through by thin #6B7280 lines. An arrow to the right leads to a "
          r"determinant of order two with rows (cos θ, −sin θ), (sin θ, cos θ), tagged 'the only minor needed' in #0072B2."),
    labels=["cos θ", "−sin θ", "0", "sin θ", "x", "y", "1", "expand along this column", "the only minor needed"],
    context=r"Expanding along the third column gives $1 \cdot (\cos^2\theta + \sin^2\theta) = 1$; the value is not drawn because the card asks for it.",
    alt="Expanding along a column with two zeros leaves a single determinant of order two.",
    checks=["The third column reads 0, 0, 1", "The minor keeps the four angle entries in their places"],
    must_not_show=["the value of the determinant"])

I_PRODUCT = concept_image(
    title="Inverses without new cofactors",
    description="Four facts that give an inverse or its determinant from information already known.",
    spec=(r"16:9, white background, four rounded boxes in a two by two grid. Top left in #0072B2: 'AB = kI, k ≠ 0' with an "
          r"arrow to 'A⁻¹ = (1/k) B'. Top right in #E69F00: '(AB)⁻¹ = B⁻¹A⁻¹'. Bottom left in #009E73: '(A⁻¹)⁻¹ = A'. Bottom "
          r"right in #CC79A7: '|A⁻¹| = 1/|A|'. A caption along the bottom: 'A and B square, inverses must exist'."),
    labels=["AB = kI, k ≠ 0", "A⁻¹ = (1/k) B", "(AB)⁻¹ = B⁻¹A⁻¹", "(A⁻¹)⁻¹ = A", "|A⁻¹| = 1/|A|",
            "A and B square, inverses must exist"],
    context=r"From $AB = kI$ with $k \ne 0$: $A \cdot \frac{1}{k}B = I$, so $A^{-1} = \frac{1}{k}B$. From $AA^{-1} = I$: $|A| |A^{-1}| = 1$.",
    alt="Four facts about inverses that avoid recomputing cofactors.",
    checks=["In the reversal law the inverse of B stands first", "The condition k not equal to zero is shown"])

I_SUBST = concept_image(
    title="A system in disguise",
    description="A cycle that replaces reciprocals of the unknowns by new letters, solves a linear system and returns to the original unknowns.",
    spec=(r"16:9, white background, five rounded boxes in a clockwise loop joined by arrows. Box 1 in #D55E00: 'equations in "
          r"1/x, 1/y, 1/z'. Box 2: 'put u = 1/x, v = 1/y, w = 1/z'. Box 3 in #0072B2: 'linear system in u, v, w'. Box 4: "
          r"'solve by the matrix method'. Box 5 in #009E73: 'x = 1/u, y = 1/v, z = 1/w'. Under box 5 the note 'needs u, v, w "
          r"all non-zero'."),
    labels=["equations in 1/x, 1/y, 1/z", "put u = 1/x, v = 1/y, w = 1/z", "linear system in u, v, w",
            "solve by the matrix method", "x = 1/u, y = 1/v, z = 1/w", "needs u, v, w all non-zero"],
    context=r"The substitution is valid for non-zero $x$, $y$, $z$; the new unknowns are then non-zero too.",
    alt="Equations with unknowns in denominators become a linear system after a substitution.",
    checks=["The last box takes reciprocals again", "The non-zero condition is written"])

I_SUMMARY = concept_image(
    title="Determinants on one sheet",
    description="Six panels holding the main results of the chapter: determinants, areas, cofactors, the adjoint, the inverse and linear systems.",
    spec=(r"16:9, white background, six rounded panels in two rows of three, all of equal size, each with a heading and two "
          r"lines. Panel 1 in #0072B2, heading 'Determinant': 'order 2: a₁₁a₂₂ − a₂₁a₁₂'; 'order 3: expand along any row or "
          r"column'. Panel 2 in #E69F00, heading 'Triangle': 'area: half the absolute value of a determinant'; 'collinear: the "
          r"determinant is 0'. Panel 3 in #CC79A7, heading 'Cofactors': 'Aᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ'; '|A| = a₁₁A₁₁ + a₁₂A₁₂ + "
          r"a₁₃A₁₃'. Panel 4 in #009E73, heading 'Adjoint': 'transpose of the cofactor matrix'; 'A(adj A) = (adj A)A = |A| I'. "
          r"Panel 5 in #6B7280, heading 'Inverse': 'exists exactly when |A| ≠ 0'; 'A⁻¹ = (adj A) / |A|'. Panel 6 in #D55E00, "
          r"heading 'Systems': '|A| ≠ 0: X = A⁻¹B'; '|A| = 0: examine (adj A)B'."),
    labels=["Determinant", "order 2: a₁₁a₂₂ − a₂₁a₁₂", "order 3: expand along any row or column", "Triangle",
            "area: half the absolute value of a determinant", "collinear: the determinant is 0", "Cofactors",
            "Aᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ", "|A| = a₁₁A₁₁ + a₁₂A₁₂ + a₁₃A₁₃", "Adjoint", "transpose of the cofactor matrix",
            "A(adj A) = (adj A)A = |A| I", "Inverse", "exists exactly when |A| ≠ 0", "A⁻¹ = (adj A) / |A|", "Systems",
            "|A| ≠ 0: X = A⁻¹B", "|A| = 0: examine (adj A)B"],
    context=r"These are the results of the chapter summary. The area is $\frac{1}{2}$ of the absolute value of the determinant with rows $(x_i, y_i, 1)$.",
    alt="Summary panels for determinants, triangle area, cofactors, the adjoint, the inverse and linear systems.",
    checks=["There are exactly six panels", "The cofactor sign is the power i plus j of minus one",
            "No panel states a rule about row or column operations"])


# ========================================================================================= card videos
V601 = video(
    vid="C4-V601", title="Choosing your first move",
    concept="Selecting a method in a mixed question on determinants, inverses and systems", pages="98 to 100",
    objective="Choose a suitable first step for a mixed question from its wording.",
    category="Concept recap and misconception correction",
    scenes=[
        ("0:00-0:45", r"Mixed questions look different, yet each wording points to a first step. For a plain determinant, look for zeros before you expand.",
         r"$\begin{vmatrix}2 & 0 & 5\\1 & 0 & 3\\4 & 7 & 1\end{vmatrix}$"),
        ("0:45-1:35", r"The second column has two zeros, so only one smaller determinant survives. If the question asks to show that something does not depend on an angle, expand fully and simplify. If it asks for the inverse of a product, use the inverses in reverse order.",
         r"Column $2$ shaded; the routes listed beside their wording."),
        ("1:35-2:20", r"For a system, write $AX = B$ and test the determinant. When unknowns sit in denominators, rename their reciprocals first.",
         r"$AX = B$; $u = \frac{1}{x}$."),
        ("2:20-3:00", r"Two traps. Here is a matrix with no zero entry. Can you invert it?",
         r"$\begin{bmatrix}2 & 6\\1 & 3\end{bmatrix}$"),
        ("3:00-3:45", r"Its determinant is zero, so it has no inverse. And in a system, a zero determinant is not yet a verdict: compute the adjoint times the constants.",
         r"$|A| = 6 - 6 = 0$; then the note: $|A| = 0$, examine $(\operatorname{adj} A)B$."),
    ],
    equations=[r"$A^{-1}$ exists exactly when $|A| \ne 0$", r"$(AB)^{-1} = B^{-1}A^{-1}$"],
    examples=["none: concept only"],
    pauses=[("0:42", r"Along which row or column is this determinant quickest to expand?", "The second column, which has two zeros."),
            ("2:55", r"Is $\begin{bmatrix}2 & 6\\1 & 3\end{bmatrix}$ invertible?", "No, its determinant is $0$.")],
    takeaway="Read what is asked, pick the first step, and always test the determinant before using an inverse.",
    minutes=3.75,
    post_check=[(r"$P^{-1}$ and $Q$ are given and $(PQ)^{-1}$ is wanted. What do you do?", r"Find $Q^{-1}$ and form $Q^{-1}P^{-1}$"),
                (r"Is $\begin{bmatrix}3 & 9\\2 & 6\end{bmatrix}$ invertible?", "No"),
                (r"Along which row or column is $\begin{vmatrix}0 & 4 & 1\\2 & 5 & 3\\0 & 6 & 7\end{vmatrix}$ quickest to expand?", "The first column")],
    summary="A short guide to the first step in mixed questions, with a reminder of when an inverse exists and what a zero determinant does not settle.")

V602 = video(
    vid="C4-V602", title="Letters and angles inside a determinant",
    concept="Expanding determinants with literal and trigonometric entries", pages="99",
    objective="Expand a determinant with letters or angles and simplify it completely.",
    category="Concept explanation",
    scenes=[
        ("0:00-0:40", r"With letters and angles we still only expand. The skill lies in choosing the line and in simplifying at the end. Take this one and pick your line.",
         r"$\begin{vmatrix}a & 0 & 0\\3 & \sin\theta & \cos\theta\\5 & -\cos\theta & \sin\theta\end{vmatrix}$"),
        ("0:40-1:30", r"The first row has two zeros. One minor remains, and the identity of sine and cosine finishes the work.",
         r"$a(\sin^2\theta + \cos^2\theta) = a$"),
        ("1:30-2:10", r"No angle is left, so the value is independent of $\theta$. Notice that the entries three and five never mattered. Now a determinant with letters only. Expand it along the first row.",
         r"$\begin{vmatrix}a & b & 0\\0 & a & b\\b & 0 & a\end{vmatrix}$"),
        ("2:10-3:00", r"The first term is $a$ cubed. The second carries a minus sign and its minor is minus $b$ squared, so it adds $b$ cubed. The value factorises as a sum of cubes.",
         r"$a(a^2) - b(0 - b^2) = a^3 + b^3 = (a + b)(a^2 - ab + b^2)$"),
        ("3:00-3:30", r"A useful habit: put easy values into the question and into your answer. Equal results do not prove the answer, but unequal ones show a slip.",
         r"$a = 1$, $b = 0$: both give $1$."),
    ],
    equations=[r"$\sin^2\theta + \cos^2\theta = 1$", r"$a^3 + b^3 = (a + b)(a^2 - ab + b^2)$"],
    examples=["none: concept only"],
    pauses=[("0:40", r"Expand the first determinant along its first row. What is its value?", r"$a$"),
            ("2:05", r"Expand the second determinant along its first row.", r"$a^3 + b^3$")],
    takeaway="Expand along the line with most zeros, keep every sign, and simplify with identities only at the end.",
    minutes=3.5,
    post_check=[(r"Evaluate $\begin{vmatrix}2\sin\theta & 2\cos\theta\\-\cos\theta & \sin\theta\end{vmatrix}$.", r"$2$"),
                (r"Evaluate $\begin{vmatrix}a & 0 & b\\0 & 1 & 0\\b & 0 & a\end{vmatrix}$.", r"$a^2 - b^2$"),
                (r"Does the value of $\begin{vmatrix}1 & 0\\0 & \cos\theta\end{vmatrix}$ depend on $\theta$?", "Yes")],
    summary="Two determinants with letters and angles are expanded along suitable rows and simplified to a short expression.")

V603 = video(
    vid="C4-V603", title="Inverses you get from a product",
    concept="Reading an inverse from a product and using the rules for inverses", pages="98 to 99",
    objective="Obtain an inverse from a known product and use it to solve a system.",
    category="Concept explanation",
    scenes=[
        ("0:00-0:40", r"Computing nine cofactors is not the only way to an inverse. Multiply this pair of matrices.",
         r"$A = \begin{bmatrix}2 & 1\\5 & 3\end{bmatrix}$, $C = \begin{bmatrix}3 & -1\\-5 & 2\end{bmatrix}$"),
        ("0:40-1:30", r"The product is the identity. For square matrices that is enough: neither determinant can be zero, and so $C$ is the inverse of $A$.",
         r"$AC = I$, $|A| |C| = 1$, $C = A^{-1}$"),
        ("1:30-2:20", r"Now a system with these coefficients needs no further work with determinants. Solve it.",
         r"$2x + y = 1$, $5x + 3y = 4$"),
        ("2:20-3:00", r"Multiply $C$ into the constants. We get minus one and three.",
         r"$X = C\begin{bmatrix}1\\4\end{bmatrix} = \begin{bmatrix}-1\\3\end{bmatrix}$"),
        ("3:00-4:00", r"Three companions of this idea. The inverse of a product takes the inverses in reverse order. The inverse of the inverse is the matrix itself. And since the product of $A$ with its inverse is the identity, the two determinants are reciprocals.",
         r"$(AB)^{-1} = B^{-1}A^{-1}$, $(A^{-1})^{-1} = A$, $|A^{-1}| = \frac{1}{|A|}$"),
    ],
    equations=[r"$AC = I$ gives $C = A^{-1}$", r"$(AB)^{-1} = B^{-1}A^{-1}$", r"$|A^{-1}| = \frac{1}{|A|}$"],
    examples=["none: concept only"],
    pauses=[("0:35", r"Compute the product $AC$.", r"$\begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$"),
            ("2:15", r"Use $C$ to solve $2x + y = 1$, $5x + 3y = 4$.", r"$x = -1$, $y = 3$")],
    takeaway="A product equal to a non-zero multiple of the identity hands you the inverse.",
    minutes=4,
    post_check=[(r"If $PQ = 5I$ for square matrices $P$ and $Q$, what is $P^{-1}$?", r"$\frac{1}{5}Q$"),
                (r"If $|A| = 4$, what is $|A^{-1}|$?", r"$\frac{1}{4}$"),
                (r"If $P^{-1} = \begin{bmatrix}1 & 1\\0 & 1\end{bmatrix}$ and $Q^{-1} = \begin{bmatrix}1 & 0\\1 & 1\end{bmatrix}$, find $(PQ)^{-1}$.", r"$\begin{bmatrix}1 & 1\\1 & 2\end{bmatrix}$")],
    summary="An inverse is read off from a product equal to the identity, used to solve a system, and followed by three rules about inverses.")

V604 = video(
    vid="C4-V604", title="Equations that become linear",
    concept="Solving equations in the reciprocals of the unknowns by substitution", pages="100",
    objective="Reduce equations in reciprocals of the unknowns to a linear system and solve it.",
    category="Applications and mathematical modelling",
    scenes=[
        ("0:00-0:45", r"These equations are not linear in $x$ and $y$, because the letters sit in denominators. Yet each one only ever uses one over $x$ and one over $y$.",
         r"$\frac{3}{x} + \frac{2}{y} = 12$, $\;\frac{1}{x} - \frac{1}{y} = -1$"),
        ("0:45-1:35", r"Give those reciprocals new names. In $u$ and $v$ the system is linear. Solve it.",
         r"$u = \frac{1}{x}$, $v = \frac{1}{y}$: $3u + 2v = 12$, $u - v = -1$"),
        ("1:35-2:30", r"The determinant is minus five. The inverse gives $u = 2$ and $v = 3$.",
         r"$A = \begin{bmatrix}3 & 2\\1 & -1\end{bmatrix}$, $|A| = -5$, $\begin{bmatrix}u\\v\end{bmatrix} = \begin{bmatrix}2\\3\end{bmatrix}$"),
        ("2:30-3:15", r"These are not yet the answer. Go back to the original letters.",
         r"$u = 2$, $v = 3$ with $x$ and $y$ left blank."),
        ("3:15-3:30", r"So $x$ is one half and $y$ is one third. Check in the first equation: six plus six is twelve.",
         r"$x = \frac{1}{2}$, $y = \frac{1}{3}$"),
    ],
    equations=[r"$u = \frac{1}{x}$, $v = \frac{1}{y}$"],
    examples=["none: concept only"],
    pauses=[("1:30", r"Solve $3u + 2v = 12$, $u - v = -1$.", r"$u = 2$, $v = 3$"),
            ("3:10", r"What are $x$ and $y$?", r"$x = \frac{1}{2}$, $y = \frac{1}{3}$")],
    takeaway="Substitute, solve the linear system, and return to the original unknowns.",
    minutes=3.5,
    post_check=[(r"If $u = \frac{1}{x}$ and $u = 4$, what is $x$?", r"$\frac{1}{4}$"),
                (r"Solve $\frac{1}{x} + \frac{2}{y} = 4$, $\frac{1}{x} - \frac{2}{y} = 0$.", r"$x = \frac{1}{2}$, $y = 1$"),
                (r"Can the value $u = 0$ of $u = \frac{1}{x}$ give a value of $x$?", "No")],
    summary="Equations with unknowns in denominators are turned into a linear system by substitution, solved and converted back.")


# ====================================================================================== teaching cards
C_METHOD = concept(
    name="Reading a Mixed Question", role="recall", pages="98 to 100", videos=[V601], diagrams=[I_METHOD],
    key_terms=["expansion", "inverse", "matrix method"], misconceptions=["MC11"],
    objective=r"Choose a suitable method for a mixed question on determinants, inverses and linear systems.",
    bloom="Evaluate",
    blocks=[
        ("text", r"A mixed question does not tell you which method to use. Read what is asked, then choose the first step."),
        ("summary", L(r"A determinant to evaluate: expand along the row or column with the most zeros.",
                      r"A value claimed to be independent of a letter: expand completely and show that the letter disappears.",
                      r"An inverse of a product: use the inverses in reverse order.",
                      r"An identity to verify about $\operatorname{adj} A$ or $A^{-1}$: work out the two sides separately and compare.",
                      r"A linear system: write $AX = B$ and test $|A|$.",
                      r"A multiple choice question about the values of a determinant: first find the determinant as an expression, then find the values it can take.")),
        ("watch_for", r"When $|A| = 0$ a system is not yet decided. Compute $(\operatorname{adj} A)B$: if it is not $O$ there is no solution, and if it is $O$ look at the equations."),
    ])

C_TRIG = concept(
    name="Determinants with Letters and Angles", role="derive", pages="99 to 100", videos=[V602], diagrams=[I_TRIG],
    key_terms=["literal entries", "trigonometric identity", "independent of an angle"],
    objective=r"Expand determinants with literal and trigonometric entries and prove that a value is free of a given letter.",
    bloom="Analyse",
    blocks=[
        ("text", r"A determinant with letters or angles is still evaluated by expansion. Choose the line with the most zeros, give each term the sign $(-1)^{i+j}$, and write all the terms before you simplify."),
        ("formula", r"The identity used most often is $\sin^2\theta + \cos^2\theta = 1$. Since $-1 \le \sin\theta \le 1$, we also have $0 \le \sin^2\theta \le 1$."),
        ("note", r"To prove that a determinant is independent of $\theta$, expand it with $\theta$ kept general and show that no $\theta$ is left. Trying two or three values of $\theta$ can disprove such a claim, but it can never prove it."),
        ("teaching_example", L(r"Show that $\begin{vmatrix}1 & x & y\\0 & \sin\theta & -\cos\theta\\0 & \cos\theta & \sin\theta\end{vmatrix}$ does not depend on $\theta$, $x$ or $y$. Complete the blanks.",
                               r"Step 1: the line with two zeros is ____ .",
                               r"Step 2: expanding along it, only the minor of the entry $1$ remains: ____ .",
                               r"Step 3: simplify with the identity.",
                               r"Check yourself: expanding along the first column gives $\sin^2\theta + \cos^2\theta = 1$.")),
    ])

C_PRODUCT = concept(
    name="Using Products and Known Inverses", role="apply", pages="98 to 99", videos=[V603], diagrams=[I_PRODUCT],
    key_terms=["inverse from a product", "reversal law", "determinant of an inverse"], misconceptions=["MC8"],
    objective=r"Obtain an inverse from a known product or from known inverses and use it without recomputing cofactors.",
    bloom="Apply",
    blocks=[
        ("derivation", L(r"Let $A$ and $B$ be square matrices of the same order with $AB = kI$ and $k \ne 0$. Then $A\left(\frac{1}{k}B\right) = I$.",
                         r"Taking determinants, $|A| \left|\frac{1}{k}B\right| = 1$, so $|A| \ne 0$ and $A^{-1}$ exists.",
                         r"Pre-multiplying $A\left(\frac{1}{k}B\right) = I$ by $A^{-1}$ gives $A^{-1} = \frac{1}{k}B$.")),
        ("formula", L(r"For invertible matrices of the same order: $(AB)^{-1} = B^{-1}A^{-1}$ and $(A^{-1})^{-1} = A$.",
                      r"From $AA^{-1} = I$ we get $|A| |A^{-1}| = 1$, so $|A^{-1}| = \frac{1}{|A|}$.",
                      r"From $A^{-1} = \frac{1}{|A|}\operatorname{adj} A$ we get $\operatorname{adj} A = |A| A^{-1}$.")),
        ("teaching_example", L(r"Let $P = \begin{bmatrix}1 & 2\\1 & 3\end{bmatrix}$ and $Q = \begin{bmatrix}3 & -2\\-1 & 1\end{bmatrix}$. Complete the blanks.",
                               r"Step 1: $PQ = $ ____ .",
                               r"Step 2: therefore $P^{-1} = $ ____ .",
                               r"Step 3: solve $x + 2y = 4$, $x + 3y = 7$ by multiplying this inverse into the constants.",
                               r"Check yourself: $PQ = I$, $P^{-1} = Q$, $x = -2$ and $y = 3$.")),
        ("watch_for", r"Not every non-zero square matrix has an inverse: $\begin{bmatrix}2 & 6\\1 & 3\end{bmatrix}$ has no zero entry, but its determinant is $0$. Test $|A| \ne 0$ before you write $A^{-1}$."),
    ])

C_SUBST = concept(
    name="Systems in Disguise", role="challenge", pages="100", videos=[V604], diagrams=[I_SUBST],
    key_terms=["substitution", "reciprocal"],
    objective=r"Reduce equations in the reciprocals of the unknowns to a linear system and solve it.",
    bloom="Apply",
    blocks=[
        ("text", r"Some systems are not linear in $x$, $y$, $z$ but are linear in $\frac{1}{x}$, $\frac{1}{y}$, $\frac{1}{z}$. Rename these reciprocals, solve the linear system and then take reciprocals again."),
        ("formula", r"Put $u = \frac{1}{x}$, $v = \frac{1}{y}$, $w = \frac{1}{z}$, where $x$, $y$, $z$ are not $0$."),
        ("teaching_example", L(r"Solve $\frac{1}{x} + \frac{1}{y} = 5$ and $\frac{1}{x} - \frac{1}{y} = 1$. Complete the blanks.",
                               r"Step 1: with $u = \frac{1}{x}$ and $v = \frac{1}{y}$ the system is ____ .",
                               r"Step 2: $|A| = $ ____ and $\begin{bmatrix}u\\v\end{bmatrix} = A^{-1}B = $ ____ .",
                               r"Step 3: return to $x$ and $y$.",
                               r"Check yourself: $|A| = -2$, $u = 3$, $v = 2$, so $x = \frac{1}{3}$ and $y = \frac{1}{2}$.")),
        ("watch_for", r"The values found by the matrix method are $u$, $v$, $w$. They are not yet $x$, $y$, $z$."),
    ])

C_SUMMARY = concept(
    name="Chapter Summary Sheet", role="reflect", pages="101 to 103", diagrams=[I_SUMMARY],
    key_terms=["summary", "concept map", "history of determinants"], refs=["Summary", "Historical Note"],
    blocks=[
        ("summary", L(r"Only square matrices have determinants. Order one: for $A = [a_{11}]$, $|A| = a_{11}$.",
                      r"Order two: $\begin{vmatrix}a_{11} & a_{12}\\a_{21} & a_{22}\end{vmatrix} = a_{11}a_{22} - a_{21}a_{12}$.",
                      r"Order three, along the first row: $\begin{vmatrix}a_1 & b_1 & c_1\\a_2 & b_2 & c_2\\a_3 & b_3 & c_3\end{vmatrix} = a_1\begin{vmatrix}b_2 & c_2\\b_3 & c_3\end{vmatrix} - b_1\begin{vmatrix}a_2 & c_2\\a_3 & c_3\end{vmatrix} + c_1\begin{vmatrix}a_2 & b_2\\a_3 & b_3\end{vmatrix}$. Every row and every column gives the same value.",
                      r"If $A = kB$ for square matrices of order $n = 1, 2, 3$, then $|A| = k^n |B|$.")),
        ("summary", L(r"Area of a triangle with vertices $(x_1, y_1)$, $(x_2, y_2)$, $(x_3, y_3)$: $\Delta = \frac{1}{2}\begin{vmatrix}x_1 & y_1 & 1\\x_2 & y_2 & 1\\x_3 & y_3 & 1\end{vmatrix}$, taken in absolute value.",
                      r"If the area is given, use both signs. Three points are collinear when this determinant is $0$.")),
        ("summary", L(r"The minor $M_{ij}$ is the determinant left after deleting row $i$ and column $j$. The cofactor is $A_{ij} = (-1)^{i+j}M_{ij}$.",
                      r"$|A| = a_{11}A_{11} + a_{12}A_{12} + a_{13}A_{13}$, and similarly for any row or column.",
                      r"Elements of one row with the cofactors of another give zero, for example $a_{11}A_{21} + a_{12}A_{22} + a_{13}A_{23} = 0$.")),
        ("summary", L(r"$\operatorname{adj} A$ is the transpose of the matrix of cofactors, and $A(\operatorname{adj} A) = (\operatorname{adj} A)A = |A| I$.",
                      r"$A$ is singular if $|A| = 0$ and non-singular if $|A| \ne 0$. Also $|AB| = |A| |B|$, and $|\operatorname{adj} A| = |A|^{n-1}$ for order $n$.",
                      r"$A$ is invertible if and only if $|A| \ne 0$. Then $A^{-1} = \frac{1}{|A|}\operatorname{adj} A$ and $(A^{-1})^{-1} = A$.")),
        ("summary", L(r"A linear system is written $AX = B$. If $|A| \ne 0$ it has the unique solution $X = A^{-1}B$.",
                      r"A system is consistent if a solution exists. If $|A| = 0$ and $(\operatorname{adj} A)B \ne O$ there is no solution.",
                      r"If $|A| = 0$ and $(\operatorname{adj} A)B = O$, the system may or may not be consistent.")),
        ("summary", L(r"Concept map.",
                      r"A square matrix $\rightarrow$ is given $\rightarrow$ one number, its determinant.",
                      r"A determinant of order three $\rightarrow$ is expanded into $\rightarrow$ determinants of order two.",
                      r"Coordinates of three points $\rightarrow$ give through a determinant $\rightarrow$ the area of a triangle and a test for collinearity.",
                      r"Minors with signs $\rightarrow$ form $\rightarrow$ cofactors.",
                      r"The transpose of the cofactor matrix $\rightarrow$ is $\rightarrow$ the adjoint.",
                      r"A non-zero value of $|A|$ $\rightarrow$ guarantees $\rightarrow$ an inverse built from the adjoint.",
                      r"The inverse $A^{-1}$ $\rightarrow$ solves $\rightarrow$ the system $AX = B$.",
                      r"$|A| = 0$ with $(\operatorname{adj} A)B \ne O$ $\rightarrow$ shows $\rightarrow$ an inconsistent system.")),
        ("history", L(r"Historical note. The Chinese method of representing the coefficients of the unknowns of several linear equations by rods on a calculating board naturally led to a simple method of elimination. The arrangement of the rods was precisely that of the numbers in a determinant, and so the Chinese early developed the idea of subtracting columns and rows as in the simplification of a determinant (Mikami, China).",
                      r"Seki Kowa, the greatest of the Japanese mathematicians of the seventeenth century, showed in his work Kai Fukudai no Ho in 1683 that he had the idea of determinants and of their expansion. He used this device only to eliminate a quantity from two equations, and not directly to solve a set of simultaneous linear equations (T. Hayashi, The Fakudoi and Determinants in Japanese Mathematics, in the proceedings of the Tokyo Mathematical Society, V).",
                      r"Vandermonde was the first to recognise determinants as independent functions, and may be called the formal founder. Laplace (1772) gave a general method of expanding a determinant in terms of its complementary minors. In 1773 Lagrange treated determinants of the second and third orders and used them for purposes other than the solution of equations. In 1801 Gauss used determinants in his theory of numbers.",
                      r"The next great contributor was Jacques-Philippe-Marie Binet (1812), who stated the theorem on the product of two matrices of $m$ columns and $n$ rows, which in the special case $m = n$ reduces to the multiplication theorem. On the same day Cauchy (1812) presented a paper on the same subject. He used the word determinant in its present sense and gave a more satisfactory proof of the multiplication theorem than Binet's.",
                      r"The greatest contributor to the theory was Carl Gustav Jacob Jacobi. After him the word determinant received its final acceptance.")),
        ("checklist", L(r"I can evaluate determinants of order up to three and use them for the area of a triangle.",
                        r"I can find minors, cofactors, the adjoint and, when it exists, the inverse.",
                        r"I can test a linear system for consistency and solve it by the matrix method.")),
    ])


# ====================================================================================== question videos
V651 = video(
    vid="C4-V651", title="Example 19: a product that solves a system", concept="Using a product of two matrices to solve a linear system",
    pages="98 to 99", objective="Recognise an inverse from a product and use it to solve a system of three equations.",
    category=SOLVED,
    scenes=[
        ("0:00-0:40", r"Use the product of these two matrices to solve $x - y + 2z = 1$, $2y - 3z = 1$ and $3x - 2y + 4z = 2$. Pause and multiply the matrices first.",
         r"$\begin{bmatrix}1 & -1 & 2\\0 & 2 & -3\\3 & -2 & 4\end{bmatrix}\begin{bmatrix}-2 & 0 & 1\\9 & 2 & -3\\6 & 1 & -2\end{bmatrix}$ and the system."),
        ("0:40-1:40", r"Row by column. Every diagonal entry comes to one and every other entry to zero.",
         r"$\begin{bmatrix}-2 - 9 + 12 & 0 - 2 + 2 & 1 + 3 - 4\\0 + 18 - 18 & 0 + 4 - 3 & 0 - 6 + 6\\-6 - 18 + 24 & 0 - 4 + 4 & 3 + 6 - 8\end{bmatrix} = I$"),
        ("1:40-2:30", r"Call the first matrix $P$ and the second $Q$. For square matrices, $PQ = I$ means that $Q$ is the inverse of $P$. And $P$ is exactly the coefficient matrix of our system.",
         r"$Q = P^{-1}$; $PX = \begin{bmatrix}1\\1\\2\end{bmatrix}$"),
        ("2:30-3:00", r"So no cofactors are needed. Write the solution and compute it.",
         r"$X = QB$ with the product left blank."),
        ("3:00-3:45", r"We get zero, five and three. In the first equation, minus five plus six is one.",
         r"$X = \begin{bmatrix}-2 + 0 + 2\\9 + 2 - 6\\6 + 1 - 4\end{bmatrix} = \begin{bmatrix}0\\5\\3\end{bmatrix}$"),
    ],
    equations=[r"$PQ = I$ gives $Q = P^{-1}$", r"$X = P^{-1}B$"], examples=["Example 19"],
    pauses=[("0:38", r"Multiply the two matrices.", r"The identity matrix of order $3$."),
            ("2:55", r"Compute $X = QB$.", r"$x = 0$, $y = 5$, $z = 3$")],
    takeaway="When a given product is the identity, each factor is the inverse of the other.", minutes=3.75,
    post_check=[(r"If $PQ = 2I$ for square matrices of order $3$, write the solution of $PX = B$.", r"$X = \frac{1}{2}QB$"),
                (r"If $P^{-1} = \begin{bmatrix}1 & 0 & 0\\1 & 1 & 0\\0 & 0 & 1\end{bmatrix}$ and $B = \begin{bmatrix}2\\3\\4\end{bmatrix}$, solve $PX = B$.", r"$\begin{bmatrix}2\\5\\4\end{bmatrix}$")],
    summary="A product of two matrices turns out to be the identity, so one factor is used as the inverse of the other to solve a system.")

V652 = video(
    vid="C4-V652", title="A determinant that ignores the angle", concept="Proving that a determinant is independent of an angle",
    pages="99", objective="Expand a determinant with trigonometric entries and show that its value does not depend on the angle.",
    category=SOLVED,
    scenes=[
        ("0:00-0:40", r"Prove that this determinant is independent of $\theta$. Pause and expand along the first row.",
         r"$\begin{vmatrix}x & \sin\theta & \cos\theta\\-\sin\theta & -x & 1\\\cos\theta & 1 & x\end{vmatrix}$"),
        ("0:40-1:40", r"Three terms, with signs plus, minus, plus. Each multiplies a determinant of order two.",
         r"$x(-x^2 - 1) - \sin\theta(-x\sin\theta - \cos\theta) + \cos\theta(-\sin\theta + x\cos\theta)$"),
        ("1:40-2:30", r"Now open the brackets. Watch for the two products of sine and cosine, and for the two squares.",
         r"$-x^3 - x + x\sin^2\theta + \sin\theta\cos\theta - \sin\theta\cos\theta + x\cos^2\theta$"),
        ("2:30-3:15", r"The mixed products cancel and the squares add up to one, so the two terms in $x$ cancel too. What remains is minus $x$ cubed. There is no $\theta$ in it, which is what we had to prove.",
         r"$= -x^3 - x + x(\sin^2\theta + \cos^2\theta) = -x^3$"),
    ],
    equations=[r"$\sin^2\theta + \cos^2\theta = 1$"], examples=["Miscellaneous Exercise Q1"],
    pauses=[("0:38", r"Write the three terms of the expansion along the first row.", r"$x(-x^2 - 1) - \sin\theta(-x\sin\theta - \cos\theta) + \cos\theta(-\sin\theta + x\cos\theta)$"),
            ("2:25", r"Simplify the expression. What is left?", r"$-x^3$")],
    takeaway=r"A determinant is independent of $\theta$ when full expansion leaves no $\theta$.", minutes=3.25,
    post_check=[(r"Evaluate $\begin{vmatrix}x & \sin\theta\\\sin\theta & x\end{vmatrix} + \sin^2\theta$.", r"$x^2$"),
                (r"Evaluate $\begin{vmatrix}1 & 0 & 0\\0 & \sin\theta & \cos\theta\\0 & -\cos\theta & \sin\theta\end{vmatrix}$.", r"$1$")],
    summary="A determinant containing an angle is expanded and simplified until the angle disappears.")

V653 = video(
    vid="C4-V653", title="Two angles, one simple value", concept="Evaluating a determinant with two angles",
    pages="99", objective="Evaluate a determinant with two angles by expanding along a well chosen line.",
    category=SOLVED,
    scenes=[
        ("0:00-0:40", r"Evaluate this determinant with two angles. Pause: which row or column would you expand along, and why?",
         r"$\begin{vmatrix}\cos\alpha\cos\beta & \cos\alpha\sin\beta & -\sin\alpha\\-\sin\beta & \cos\beta & 0\\\sin\alpha\cos\beta & \sin\alpha\sin\beta & \cos\alpha\end{vmatrix}$"),
        ("0:40-1:50", r"The third column contains a zero, so only two cofactors are needed. Find the cofactor of the first entry of that column and the cofactor of the last.",
         r"$A_{13} = \begin{vmatrix}-\sin\beta & \cos\beta\\\sin\alpha\cos\beta & \sin\alpha\sin\beta\end{vmatrix}$, $A_{33} = \begin{vmatrix}\cos\alpha\cos\beta & \cos\alpha\sin\beta\\-\sin\beta & \cos\beta\end{vmatrix}$"),
        ("1:50-2:40", r"Each one collapses with the identity in beta. The first is minus sine alpha and the second is cosine alpha.",
         r"$A_{13} = -\sin\alpha(\sin^2\beta + \cos^2\beta) = -\sin\alpha$, $A_{33} = \cos\alpha(\cos^2\beta + \sin^2\beta) = \cos\alpha$"),
        ("2:40-3:30", r"Multiply each cofactor by its element and add. The identity in alpha finishes it: the value is one.",
         r"$(-\sin\alpha)(-\sin\alpha) + (\cos\alpha)(\cos\alpha) = 1$"),
    ],
    equations=[r"$\sin^2\beta + \cos^2\beta = 1$", r"$\sin^2\alpha + \cos^2\alpha = 1$"], examples=["Miscellaneous Exercise Q2"],
    pauses=[("0:38", r"Which row or column is the most convenient, and why?", "The third column, or the second row, because it contains a zero."),
            ("2:40", r"Combine the two cofactors with their elements. What is the value?", r"$1$")],
    takeaway="A single zero saves one third of the work; the identity can then be used twice.", minutes=3.5,
    post_check=[(r"Evaluate $\begin{vmatrix}\cos\alpha & 0 & -\sin\alpha\\0 & 1 & 0\\\sin\alpha & 0 & \cos\alpha\end{vmatrix}$.", r"$1$"),
                (r"Evaluate $\begin{vmatrix}\cos\beta & \sin\beta & 0\\-\sin\beta & \cos\beta & 0\\0 & 0 & 5\end{vmatrix}$.", r"$5$")],
    summary="A determinant with two angles is expanded along the column containing a zero and reduced to a single number.")

V654 = video(
    vid="C4-V654", title="The inverse of a product, given one inverse", concept="Finding the inverse of a product of matrices",
    pages="99", objective="Find the inverse of a product when the inverse of one factor is given.",
    category=SOLVED,
    scenes=[
        ("0:00-0:40", r"The inverse of $A$ is given, together with the matrix $B$. Find the inverse of $AB$. Pause: do you need $A$ itself?",
         r"$A^{-1} = \begin{bmatrix}3 & -1 & 1\\-15 & 6 & -5\\5 & -2 & 2\end{bmatrix}$, $B = \begin{bmatrix}1 & 2 & -2\\-1 & 3 & 0\\0 & -2 & 1\end{bmatrix}$"),
        ("0:40-1:15", r"No. The inverse of a product is the inverse of $B$ times the inverse of $A$. So only $B$ has to be inverted.",
         r"$(AB)^{-1} = B^{-1}A^{-1}$"),
        ("1:15-2:30", r"The determinant of $B$ is one. Its cofactors, transposed, give the adjoint, which here is already the inverse.",
         r"$|B| = 1(3) - 2(-1) + (-2)(2) = 1$; $B^{-1} = \begin{bmatrix}3 & 2 & 6\\1 & 1 & 2\\2 & 2 & 5\end{bmatrix}$"),
        ("2:30-3:15", r"Now multiply in the right order: inverse of $B$ first, inverse of $A$ second.",
         r"$B^{-1}A^{-1}$ set up, entries blank."),
        ("3:15-4:00", r"Row by column gives this matrix.",
         r"$(AB)^{-1} = \begin{bmatrix}9 & -3 & 5\\-2 & 1 & 0\\1 & 0 & 2\end{bmatrix}$"),
    ],
    equations=[r"$(AB)^{-1} = B^{-1}A^{-1}$"], examples=["Miscellaneous Exercise Q3"],
    pauses=[("0:38", r"Write $(AB)^{-1}$ in terms of the inverses of the factors.", r"$B^{-1}A^{-1}$"),
            ("3:10", r"Multiply $B^{-1}A^{-1}$.", r"$\begin{bmatrix}9 & -3 & 5\\-2 & 1 & 0\\1 & 0 & 2\end{bmatrix}$")],
    takeaway="Use the reversal law and invert only what you do not already have.", minutes=4,
    post_check=[(r"If $|P| = -1$ and $\operatorname{adj} P = \begin{bmatrix}3 & -2\\-2 & 1\end{bmatrix}$, find $P^{-1}$.", r"$\begin{bmatrix}-3 & 2\\2 & -1\end{bmatrix}$"),
                (r"Find the inverse of $\begin{bmatrix}5 & 3\\8 & 5\end{bmatrix}$.", r"$\begin{bmatrix}5 & -3\\-8 & 5\end{bmatrix}$")],
    summary="The inverse of a product is found by inverting the second factor and multiplying the two inverses in reverse order.")

V655 = video(
    vid="C4-V655", title="Two identities, checked on one matrix", concept="Verifying identities about the adjoint and the inverse",
    pages="99", objective="Verify two identities involving the adjoint and the inverse for a given matrix.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", r"For this matrix, verify that the inverse of the adjoint equals the adjoint of the inverse, and that the inverse of the inverse is $A$. Pause and find $|A|$ and the adjoint.",
         r"$A = \begin{bmatrix}1 & -2 & 1\\-2 & 3 & 1\\1 & 1 & 5\end{bmatrix}$"),
        ("0:30-1:10", r"The determinant is minus thirteen. Here are the adjoint and the inverse.",
         r"$\operatorname{adj} A = \begin{bmatrix}14 & 11 & -5\\11 & 4 & -3\\-5 & -3 & -1\end{bmatrix}$, $A^{-1} = -\frac{1}{13}\operatorname{adj} A$"),
        ("1:10-2:00", r"Left side of the first identity: invert the adjoint. Its determinant is one hundred and sixty nine, the square of $|A|$.",
         r"$[\operatorname{adj} A]^{-1} = \frac{1}{169}\begin{bmatrix}-13 & 26 & -13\\26 & -39 & -13\\-13 & -13 & -65\end{bmatrix} = \frac{1}{13}\begin{bmatrix}-1 & 2 & -1\\2 & -3 & -1\\-1 & -1 & -5\end{bmatrix}$"),
        ("2:00-2:50", r"Right side: take cofactors of the inverse itself. Each is a determinant of order two, so one over thirteen appears twice. Here is the first. Now find the one in row one, column two.",
         r"First cofactor: $\frac{1}{169}\begin{vmatrix}-4 & 3\\3 & 1\end{vmatrix} = -\frac{1}{13}$; the rest to follow."),
        ("2:50-3:30", r"It is two over thirteen. With all nine found and transposed, the two sides agree. For the second identity, the determinant of the inverse is minus one over thirteen. Now divide the adjoint of the inverse by this number.",
         r"$\operatorname{adj}(A^{-1}) = \frac{1}{13}\begin{bmatrix}-1 & 2 & -1\\2 & -3 & -1\\-1 & -1 & -5\end{bmatrix}$, $|A^{-1}| = -\frac{1}{13}$"),
        ("3:30-4:00", r"It gives back $A$ exactly. Both identities are verified.",
         r"$(A^{-1})^{-1} = \frac{\operatorname{adj}(A^{-1})}{|A^{-1}|} = \begin{bmatrix}1 & -2 & 1\\-2 & 3 & 1\\1 & 1 & 5\end{bmatrix} = A$"),
    ],
    equations=[r"$[\operatorname{adj} A]^{-1} = \operatorname{adj}(A^{-1})$", r"$(A^{-1})^{-1} = A$"], examples=["Miscellaneous Exercise Q4"],
    pauses=[("0:28", r"Find $|A|$.", r"$-13$"),
            ("2:45", r"Find the cofactor of the entry in row $1$, column $2$ of $A^{-1}$.", r"$\frac{2}{13}$"),
            ("3:25", r"Find the first row of $\operatorname{adj}(A^{-1})$ divided by $|A^{-1}|$.", r"$1, -2, 1$")],
    takeaway="Verify an identity by computing the two sides independently, taking care with the scalar factor in each cofactor.", minutes=4,
    post_check=[(r"For a matrix of order $3$ with $|A| = 5$, what is $|\operatorname{adj} A|$?", r"$25$"),
                (r"For $A = \begin{bmatrix}2 & 1\\1 & 1\end{bmatrix}$, find $\operatorname{adj}(A^{-1})$.", r"$\begin{bmatrix}2 & 1\\1 & 1\end{bmatrix}$"),
                (r"For a number $k$ and a matrix $A$ of order $3$, is $\operatorname{adj}(kA) = k^2 \operatorname{adj} A$?", "Yes")],
    summary="Two identities about the adjoint and the inverse are verified for a symmetric matrix of order three by computing each side separately.")

V656 = video(
    vid="C4-V656", title="A cyclic determinant in x and y", concept="Evaluating a determinant with literal entries",
    pages="99", objective="Evaluate a determinant of order three with literal entries and factorise the result.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", r"Evaluate this determinant in $x$ and $y$. Pause and expand along the first row.",
         r"$\begin{vmatrix}x & y & x+y\\y & x+y & x\\x+y & x & y\end{vmatrix}$"),
        ("0:35-1:25", r"Three terms with their two by two determinants.",
         r"$x[(x+y)y - x^2] - y[y^2 - x(x+y)] + (x+y)[xy - (x+y)^2]$"),
        ("1:25-2:30", r"Expand each product separately, so that no sign is lost.",
         r"$(x^2y + xy^2 - x^3) + (x^2y + xy^2 - y^3) - (x^3 + 2x^2y + 2xy^2 + y^3)$"),
        ("2:30-3:00", r"Now collect like terms yourself.",
         r"The same line with the like terms underlined."),
        ("3:00-3:30", r"All mixed terms cancel. We are left with minus two times the sum of the cubes.",
         r"$= -2(x^3 + y^3)$"),
    ],
    equations=[r"$-2(x^3 + y^3)$"], examples=["Miscellaneous Exercise Q5"],
    pauses=[("0:33", r"Write the three terms of the expansion along the first row.", r"$x[(x+y)y - x^2] - y[y^2 - x(x+y)] + (x+y)[xy - (x+y)^2]$"),
            ("2:55", r"Collect like terms. What is the value?", r"$-2(x^3 + y^3)$")],
    takeaway="Expand term by term and collect only at the end; mixed terms cancel in pairs.", minutes=3.5,
    post_check=[(r"Evaluate $\begin{vmatrix}a & b\\b & a\end{vmatrix}$ in factorised form.", r"$(a - b)(a + b)$"),
                (r"Factorise $x^3 + 8$.", r"$(x + 2)(x^2 - 2x + 4)$")],
    summary="A determinant with entries in two letters is expanded along its first row and simplified to a compact factor form.")

V657 = video(
    vid="C4-V657", title="A column of ones", concept="Evaluating a determinant with literal entries by expanding along a column",
    pages="99", objective="Evaluate a determinant of order three by expanding along a column of ones.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", r"Evaluate this determinant whose first column is all ones. Pause and choose your line of expansion.",
         r"$\begin{vmatrix}1 & x & y\\1 & x+y & y\\1 & x & x+y\end{vmatrix}$"),
        ("0:35-1:30", r"Along the first column every element is one, so we only combine its three minors, with the signs plus, minus, plus.",
         r"$\begin{vmatrix}x+y & y\\x & x+y\end{vmatrix} - \begin{vmatrix}x & y\\x & x+y\end{vmatrix} + \begin{vmatrix}x & y\\x+y & y\end{vmatrix}$"),
        ("1:30-2:20", r"Evaluate the three small determinants one at a time.",
         r"$(x^2 + xy + y^2) - x^2 + (-y^2)$"),
        ("2:20-3:00", r"The squares cancel, and only the product of $x$ and $y$ survives.",
         r"$= xy$"),
    ],
    equations=[r"$A_{11} + A_{21} + A_{31}$"], examples=["Miscellaneous Exercise Q6"],
    pauses=[("0:33", r"Write the expansion along the first column.", r"$\begin{vmatrix}x+y & y\\x & x+y\end{vmatrix} - \begin{vmatrix}x & y\\x & x+y\end{vmatrix} + \begin{vmatrix}x & y\\x+y & y\end{vmatrix}$"),
            ("2:15", r"Add the three results. What is the value?", r"$xy$")],
    takeaway="A column of ones turns the determinant into a signed sum of three small ones.", minutes=3,
    post_check=[(r"Evaluate $\begin{vmatrix}1 & p & q\\0 & r & 0\\0 & 0 & s\end{vmatrix}$.", r"$rs$"),
                (r"Evaluate $\begin{vmatrix}1 & 1 & 1\\1 & 2 & 1\\1 & 1 & 3\end{vmatrix}$.", r"$2$")],
    summary="A determinant with a column of ones is expanded along that column and simplified to a product.")

V658 = video(
    vid="C4-V658", title="Unknowns in the denominators", concept="Solving a system in the reciprocals of the unknowns",
    pages="100", objective="Reduce a system in reciprocals to a linear system, solve it by the matrix method and return to the unknowns.",
    category=SOLVED,
    scenes=[
        ("0:00-0:40", r"Solve $\frac{2}{x} + \frac{3}{y} + \frac{10}{z} = 4$, $\frac{4}{x} - \frac{6}{y} + \frac{5}{z} = 1$ and $\frac{6}{x} + \frac{9}{y} - \frac{20}{z} = 2$. Pause: how can this become linear?",
         r"The three equations."),
        ("0:40-1:25", r"Rename the reciprocals $u$, $v$ and $w$. The determinant of the new coefficient matrix is one thousand two hundred.",
         r"$A = \begin{bmatrix}2 & 3 & 10\\4 & -6 & 5\\6 & 9 & -20\end{bmatrix}$, $B = \begin{bmatrix}4\\1\\2\end{bmatrix}$, $|A| = 150 + 330 + 720 = 1200$"),
        ("1:25-2:35", r"The cofactors, transposed, give the adjoint.",
         r"$\operatorname{adj} A = \begin{bmatrix}75 & 150 & 75\\110 & -100 & 30\\72 & 0 & -24\end{bmatrix}$"),
        ("2:35-3:20", r"Multiply into $B$ and divide by the determinant. Then remember what the letters stand for.",
         r"$\begin{bmatrix}u\\v\\w\end{bmatrix} = \frac{1}{1200}(\operatorname{adj} A)B$"),
        ("3:20-4:00", r"We get $u$ one half, $v$ one third and $w$ one fifth. Taking reciprocals, $x = 2$, $y = 3$ and $z = 5$. In the first equation, one plus one plus two is four.",
         r"$\frac{1}{1200}\begin{bmatrix}600\\400\\240\end{bmatrix} = \begin{bmatrix}\frac{1}{2}\\\frac{1}{3}\\\frac{1}{5}\end{bmatrix}$, so $x = 2$, $y = 3$, $z = 5$."),
    ],
    equations=[r"$u = \frac{1}{x}$, $v = \frac{1}{y}$, $w = \frac{1}{z}$"], examples=["Miscellaneous Exercise Q7"],
    pauses=[("0:38", r"Which substitution makes the system linear?", r"$u = \frac{1}{x}$, $v = \frac{1}{y}$, $w = \frac{1}{z}$"),
            ("3:15", r"Compute $u$, $v$, $w$ and then $x$, $y$, $z$.", r"$u = \frac{1}{2}$, $v = \frac{1}{3}$, $w = \frac{1}{5}$, so $x = 2$, $y = 3$, $z = 5$")],
    takeaway="Solve for the reciprocals, then invert each value.", minutes=4,
    post_check=[(r"Solve $\frac{2}{x} + \frac{1}{y} = 5$, $\frac{1}{x} + \frac{1}{y} = 3$.", r"$x = \frac{1}{2}$, $y = 1$"),
                (r"For $\frac{5}{x} - \frac{1}{y} = 3$, $\frac{2}{x} + \frac{3}{y} = 8$, what is the coefficient matrix of the system in $\frac{1}{x}$ and $\frac{1}{y}$?", r"$\begin{bmatrix}5 & -1\\2 & 3\end{bmatrix}$")],
    summary="A system with the unknowns in denominators is made linear, solved by the matrix method and converted back.")

V659 = video(
    vid="C4-V659", title="Inverting a diagonal matrix", concept="The inverse of a diagonal matrix with non-zero diagonal entries",
    pages="100", objective="Find the inverse of a diagonal matrix of order three and choose the matching option.",
    category=SOLVED,
    scenes=[
        ("0:00-0:45", r"The numbers $x$, $y$, $z$ are not zero. Which of four matrices is the inverse of this diagonal matrix? Pause and decide.",
         r"$A = \begin{bmatrix}x & 0 & 0\\0 & y & 0\\0 & 0 & z\end{bmatrix}$; options (A) diagonal of $x^{-1}, y^{-1}, z^{-1}$; (B) $xyz$ times that matrix; (C) $\frac{1}{xyz}A$; (D) $\frac{1}{xyz}I$."),
        ("0:45-1:30", r"The determinant is the product of the three entries, and it is not zero. Only the diagonal cofactors survive.",
         r"$|A| = xyz$; $A_{11} = yz$, $A_{22} = xz$, $A_{33} = xy$"),
        ("1:30-2:05", r"Divide the adjoint by the determinant yourself.",
         r"$A^{-1} = \frac{1}{xyz}\begin{bmatrix}yz & 0 & 0\\0 & xz & 0\\0 & 0 & xy\end{bmatrix}$"),
        ("2:05-2:45", r"Each diagonal entry reduces to a reciprocal. The correct choice is (A). Multiplying $A$ by it gives the identity at once.",
         r"$A^{-1} = \begin{bmatrix}x^{-1} & 0 & 0\\0 & y^{-1} & 0\\0 & 0 & z^{-1}\end{bmatrix}$: option (A)."),
    ],
    equations=[r"$|A| = xyz$", r"$A^{-1} = \frac{1}{|A|}\operatorname{adj} A$"], examples=["Miscellaneous Exercise Q8"],
    pauses=[("0:43", r"Find $|A|$ and the three diagonal cofactors.", r"$|A| = xyz$; the cofactors are $yz$, $xz$, $xy$."),
            ("2:00", r"Simplify each diagonal entry. Which option is correct?", r"The entries are $x^{-1}$, $y^{-1}$, $z^{-1}$: option (A).")],
    takeaway="The inverse of a diagonal matrix with non-zero entries has the reciprocals on its diagonal.", minutes=2.75,
    post_check=[(r"Find the inverse of $\begin{bmatrix}2 & 0\\0 & 5\end{bmatrix}$.", r"$\begin{bmatrix}\frac{1}{2} & 0\\0 & \frac{1}{5}\end{bmatrix}$"),
                ("Is the diagonal matrix of order $3$ with diagonal entries $3$, $0$, $5$ invertible?", "No")],
    summary="The inverse of a diagonal matrix with non-zero entries is derived from its determinant and cofactors and matched with an option.")

V660 = video(
    vid="C4-V660", title="How large can this determinant be?", concept="The range of a determinant with a trigonometric entry",
    pages="100", objective="Express a determinant as a function of an angle and find the set of values it takes.",
    category=SOLVED,
    scenes=[
        ("0:00-0:45", r"Here $\theta$ runs from zero to two pi. Is the determinant zero, in an interval open at both ends, in an unbounded interval, or in a closed interval? Pause and expand first.",
         r"$A = \begin{bmatrix}1 & \sin\theta & 1\\-\sin\theta & 1 & \sin\theta\\-1 & -\sin\theta & 1\end{bmatrix}$; options (A) $\operatorname{Det}(A) = 0$, (B) $(2, \infty)$, (C) $(2, 4)$, (D) $[2, 4]$."),
        ("0:45-1:40", r"Expanding along the first row, the middle term vanishes, and the other two are equal.",
         r"$(1 + \sin^2\theta) - \sin\theta(-\sin\theta + \sin\theta) + (\sin^2\theta + 1) = 2 + 2\sin^2\theta$"),
        ("1:40-2:15", r"Now think about the values of the square of sine on the whole interval, and whether the end values are reached.",
         r"$\operatorname{Det}(A) = 2(1 + \sin^2\theta)$"),
        ("2:15-3:00", r"The square runs from zero to one, and both ends occur, for example at zero and at half pi. So the determinant fills the closed interval from two to four: option (D).",
         r"$0 \le \sin^2\theta \le 1$, so $2 \le \operatorname{Det}(A) \le 4$: option (D)."),
    ],
    equations=[r"$\operatorname{Det}(A) = 2 + 2\sin^2\theta$", r"$0 \le \sin^2\theta \le 1$"], examples=["Miscellaneous Exercise Q9"],
    pauses=[("0:43", r"Expand the determinant. What expression in $\theta$ do you get?", r"$2 + 2\sin^2\theta$"),
            ("2:10", r"Which values does this expression take, and are the end values included?", r"All values in $[2, 4]$, ends included.")],
    takeaway="First find the determinant as an expression, then ask which values it really attains.", minutes=3,
    post_check=[(r"What is the set of values of $3 - \sin^2\theta$ for real $\theta$?", r"$[2, 3]$"),
                (r"What is the greatest value of $\begin{vmatrix}1 & \cos\theta\\-\cos\theta & 1\end{vmatrix}$?", r"$2$")],
    summary="A determinant containing the sine of an angle is expanded and its range over a full turn is found.")


# ============================================================================================ diagrams
D_Q9 = diagram(
    title="Values of the determinant over a full turn",
    description=r"The graph of Det(A) = 2 + 2 sin² θ for θ from 0 to 2π, oscillating between the heights 2 and 4, with the points where each of these heights is reached.",
    spec=(r"16:9, white background. Horizontal axis θ from 0 to 2π with ticks labelled '0', 'π/2', 'π', '3π/2', '2π'; vertical "
          r"axis from 0 to 5 with ticks labelled '2' and '4' only. Smooth curve y = 2 + 2 sin² θ in #0072B2 from (0, 2) through "
          r"(π/4, 3), (π/2, 4), (3π/4, 3), (π, 2), (5π/4, 3), (3π/2, 4), (7π/4, 3) to (2π, 2). Dashed horizontal lines at "
          r"heights 2 and 4 in #6B7280. Filled dots in #009E73 at (0, 2), (π/2, 4), (π, 2), (3π/2, 4) and (2π, 2). The vertical "
          r"axis between heights 2 and 4 is thickened in #009E73. Curve tag 'Det(A) = 2 + 2 sin² θ'."),
    alt="A curve swinging twice between 2 and 4 as the angle goes once round, reaching both values.",
    checks=["The curve starts and ends at height 2", "Height 4 is reached exactly at π/2 and 3π/2",
            "The curve never goes below 2 or above 4", "All five marked points are filled dots"],
    labels=["θ", "Det(A)", "0", "π/2", "π", "3π/2", "2π", "2", "4", "Det(A) = 2 + 2 sin² θ"],
    reason="The picture shows that both end values of the range are attained, which decides between the open and the closed interval.",
    reason_codes=["GRAPH_CHART"], diagram_type="graph")


# =========================================================================================== questions
EG = [
    q(qid="eg19", kind="example", page=98, level="medium", video=V651,
      question=L(r"Use product $\begin{bmatrix}1 & -1 & 2\\0 & 2 & -3\\3 & -2 & 4\end{bmatrix}\begin{bmatrix}-2 & 0 & 1\\9 & 2 & -3\\6 & 1 & -2\end{bmatrix}$ to solve the system of equations",
                 r"$x - y + 2z = 1$",
                 r"$2y - 3z = 1$",
                 r"$3x - 2y + 4z = 2$"),
      steps=[r"Consider the product $\begin{bmatrix}1 & -1 & 2\\0 & 2 & -3\\3 & -2 & 4\end{bmatrix}\begin{bmatrix}-2 & 0 & 1\\9 & 2 & -3\\6 & 1 & -2\end{bmatrix} = \begin{bmatrix}-2 - 9 + 12 & 0 - 2 + 2 & 1 + 3 - 4\\0 + 18 - 18 & 0 + 4 - 3 & 0 - 6 + 6\\-6 - 18 + 24 & 0 - 4 + 4 & 3 + 6 - 8\end{bmatrix} = \begin{bmatrix}1 & 0 & 0\\0 & 1 & 0\\0 & 0 & 1\end{bmatrix}$.",
             r"Both matrices are square and their product is $I$. Taking determinants shows that neither is singular, and multiplying on the left by the inverse of the first gives $\begin{bmatrix}1 & -1 & 2\\0 & 2 & -3\\3 & -2 & 4\end{bmatrix}^{-1} = \begin{bmatrix}-2 & 0 & 1\\9 & 2 & -3\\6 & 1 & -2\end{bmatrix}$.",
             r"The given system in matrix form is $\begin{bmatrix}1 & -1 & 2\\0 & 2 & -3\\3 & -2 & 4\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix} = \begin{bmatrix}1\\1\\2\end{bmatrix}$.",
             r"Therefore $\begin{bmatrix}x\\y\\z\end{bmatrix} = \begin{bmatrix}-2 & 0 & 1\\9 & 2 & -3\\6 & 1 & -2\end{bmatrix}\begin{bmatrix}1\\1\\2\end{bmatrix} = \begin{bmatrix}-2 + 0 + 2\\9 + 2 - 6\\6 + 1 - 4\end{bmatrix} = \begin{bmatrix}0\\5\\3\end{bmatrix}$."],
      answer=r"$x = 0$, $y = 5$, $z = 3$",
      verify=["eq(M([[1,-1,2],[0,2,-3],[3,-2,4]])*M([[-2,0,1],[9,2,-3],[6,1,-2]]), eye(3))",
              "solve([x-y+2*z-1, 2*y-3*z-1, 3*x-2*y+4*z-2], [x,y,z], dict=True) == [{x: 0, y: 5, z: 3}]"]),
]

MISC = [
    q(qid="misc.q1", kind="misc", page=99, level="medium", assign="b", video=V652,
      question=r"Prove that the determinant $\begin{vmatrix}x & \sin\theta & \cos\theta\\-\sin\theta & -x & 1\\\cos\theta & 1 & x\end{vmatrix}$ is independent of $\theta$.",
      hints=[r"Expand along the first row with $\theta$ kept general, minding the sign of the middle term.",
             r"Write each determinant of order two fully before you multiply it by its element.",
             r"Look for two terms that cancel, and for two terms that combine through an identity."],
      errors=[(r"Putting $\theta = 0$ and $\theta = \frac{\pi}{2}$, getting the same value and calling it a proof", r"Two values do not prove a statement for every $\theta$. Expand with $\theta$ kept general."),
              (r"Ending with $-x^3 + 2\sin\theta\cos\theta$", r"In the third minor the product of $-\sin\theta$ and $1$ stays negative, so the two terms in $\sin\theta\cos\theta$ cancel.")],
      steps=[r"Expanding along the first row, $\Delta = x\begin{vmatrix}-x & 1\\1 & x\end{vmatrix} - \sin\theta\begin{vmatrix}-\sin\theta & 1\\\cos\theta & x\end{vmatrix} + \cos\theta\begin{vmatrix}-\sin\theta & -x\\\cos\theta & 1\end{vmatrix}$.",
             r"$\Delta = x(-x^2 - 1) - \sin\theta(-x\sin\theta - \cos\theta) + \cos\theta(-\sin\theta + x\cos\theta)$.",
             r"$\Delta = -x^3 - x + x\sin^2\theta + \sin\theta\cos\theta - \sin\theta\cos\theta + x\cos^2\theta$.",
             r"$\Delta = -x^3 - x + x(\sin^2\theta + \cos^2\theta) = -x^3$.",
             r"The value contains no $\theta$, so the determinant is independent of $\theta$."],
      answer=r"$\Delta = -x^3$, which is independent of $\theta$.",
      verify=["eq(M([[x,sin(theta),cos(theta)],[-sin(theta),-x,1],[cos(theta),1,x]]).det(), -x**3)"]),
    q(qid="misc.q2", kind="misc", page=99, level="medium", assign="c", video=V653,
      question=r"Evaluate $\begin{vmatrix}\cos\alpha\cos\beta & \cos\alpha\sin\beta & -\sin\alpha\\-\sin\beta & \cos\beta & 0\\\sin\alpha\cos\beta & \sin\alpha\sin\beta & \cos\alpha\end{vmatrix}$.",
      steps=[r"The third column contains a zero, so expand along it: $\Delta = (-\sin\alpha)A_{13} + 0 \cdot A_{23} + (\cos\alpha)A_{33}$.",
             r"$A_{13} = \begin{vmatrix}-\sin\beta & \cos\beta\\\sin\alpha\cos\beta & \sin\alpha\sin\beta\end{vmatrix} = -\sin\alpha(\sin^2\beta + \cos^2\beta) = -\sin\alpha$.",
             r"$A_{33} = \begin{vmatrix}\cos\alpha\cos\beta & \cos\alpha\sin\beta\\-\sin\beta & \cos\beta\end{vmatrix} = \cos\alpha(\cos^2\beta + \sin^2\beta) = \cos\alpha$.",
             r"$\Delta = (-\sin\alpha)(-\sin\alpha) + (\cos\alpha)(\cos\alpha) = \sin^2\alpha + \cos^2\alpha = 1$."],
      answer=r"$1$",
      verify=["eq(M([[cos(a)*cos(b),cos(a)*sin(b),-sin(a)],[-sin(b),cos(b),0],[sin(a)*cos(b),sin(a)*sin(b),cos(a)]]).det(), 1)"]),
    q(qid="misc.q3", kind="misc", page=99, level="medium", assign="a", video=V654,
      question=r"If $A^{-1} = \begin{bmatrix}3 & -1 & 1\\-15 & 6 & -5\\5 & -2 & 2\end{bmatrix}$ and $B = \begin{bmatrix}1 & 2 & -2\\-1 & 3 & 0\\0 & -2 & 1\end{bmatrix}$, find $(AB)^{-1}$",
      steps=[r"We have $(AB)^{-1} = B^{-1}A^{-1}$, and $A^{-1}$ is given. So we need $B^{-1}$.",
             r"$|B| = 1(3 - 0) - 2(-1 - 0) - 2(2 - 0) = 3 + 2 - 4 = 1 \ne 0$, so $B^{-1}$ exists.",
             r"Cofactors of $B$: $B_{11} = 3$, $B_{12} = 1$, $B_{13} = 2$, $B_{21} = 2$, $B_{22} = 1$, $B_{23} = 2$, $B_{31} = 6$, $B_{32} = 2$, $B_{33} = 5$.",
             r"$B^{-1} = \frac{1}{|B|}\operatorname{adj} B = \begin{bmatrix}3 & 2 & 6\\1 & 1 & 2\\2 & 2 & 5\end{bmatrix}$.",
             r"$(AB)^{-1} = B^{-1}A^{-1} = \begin{bmatrix}3 & 2 & 6\\1 & 1 & 2\\2 & 2 & 5\end{bmatrix}\begin{bmatrix}3 & -1 & 1\\-15 & 6 & -5\\5 & -2 & 2\end{bmatrix} = \begin{bmatrix}9 & -3 & 5\\-2 & 1 & 0\\1 & 0 & 2\end{bmatrix}$."],
      answer=r"$(AB)^{-1} = \begin{bmatrix}9 & -3 & 5\\-2 & 1 & 0\\1 & 0 & 2\end{bmatrix}$",
      verify=["M([[1,2,-2],[-1,3,0],[0,-2,1]]).det() == 1",
              "eq(M([[1,2,-2],[-1,3,0],[0,-2,1]]).adjugate(), M([[3,2,6],[1,1,2],[2,2,5]]))",
              "eq((M([[3,-1,1],[-15,6,-5],[5,-2,2]]).inv()*M([[1,2,-2],[-1,3,0],[0,-2,1]])).inv(), M([[9,-3,5],[-2,1,0],[1,0,2]]))"]),
    q(qid="misc.q4", kind="misc", page=99, level="hard", assign="b", video=V655,
      question=L(r"Let $A = \begin{bmatrix}1 & -2 & 1\\-2 & 3 & 1\\1 & 1 & 5\end{bmatrix}$. Verify that",
                 r"(i) $[\operatorname{adj} A]^{-1} = \operatorname{adj}(A^{-1})$",
                 r"(ii) $(A^{-1})^{-1} = A$"),
      hints=[r"Begin with $|A|$ and the nine cofactors of $A$. The matrix is symmetric, which shortens the work.",
             r"For (i), work out the two sides separately: invert $\operatorname{adj} A$, then take the adjoint of $A^{-1}$.",
             r"A cofactor of $A^{-1}$ is a determinant of order $2$. How often does a common factor of $A^{-1}$ enter it?",
             r"For (ii), you need $|A^{-1}|$ and $\operatorname{adj}(A^{-1})$."],
      errors=[(r"Writing $\operatorname{adj}(A^{-1})$ with the common factor of $A^{-1}$ taken only once", r"Each cofactor of $A^{-1}$ multiplies two entries, so the factor $-\frac{1}{13}$ enters twice and becomes $\frac{1}{169}$."),
              (r"Using $|A^{-1}| = |A|$", r"$|A^{-1}| = \frac{1}{|A|} = -\frac{1}{13}$.")],
      steps=[r"$|A| = 1(15 - 1) + 2(-10 - 1) + 1(-2 - 3) = 14 - 22 - 5 = -13 \ne 0$, so $A^{-1}$ exists.",
             r"Cofactors: $A_{11} = 14$, $A_{12} = 11$, $A_{13} = -5$, $A_{21} = 11$, $A_{22} = 4$, $A_{23} = -3$, $A_{31} = -5$, $A_{32} = -3$, $A_{33} = -1$. So $\operatorname{adj} A = \begin{bmatrix}14 & 11 & -5\\11 & 4 & -3\\-5 & -3 & -1\end{bmatrix}$.",
             r"$A^{-1} = \frac{1}{|A|}\operatorname{adj} A = \frac{1}{13}\begin{bmatrix}-14 & -11 & 5\\-11 & -4 & 3\\5 & 3 & 1\end{bmatrix}$.",
             r"(i) Let $C = \operatorname{adj} A$. Then $|C| = 14(-13) - 11(-26) - 5(-13) = 169$, and $\operatorname{adj} C = \begin{bmatrix}-13 & 26 & -13\\26 & -39 & -13\\-13 & -13 & -65\end{bmatrix}$.",
             r"So $[\operatorname{adj} A]^{-1} = \frac{1}{169}\operatorname{adj} C = \frac{1}{13}\begin{bmatrix}-1 & 2 & -1\\2 & -3 & -1\\-1 & -1 & -5\end{bmatrix}$.",
             r"For $\operatorname{adj}(A^{-1})$, each cofactor of $A^{-1}$ is $\frac{1}{169}$ times the corresponding cofactor of $\begin{bmatrix}-14 & -11 & 5\\-11 & -4 & 3\\5 & 3 & 1\end{bmatrix}$, which gives $\operatorname{adj}(A^{-1}) = \frac{1}{13}\begin{bmatrix}-1 & 2 & -1\\2 & -3 & -1\\-1 & -1 & -5\end{bmatrix}$. The two sides agree.",
             r"(ii) $|A^{-1}| = \frac{1}{13}\left(-14\left(-\frac{1}{13}\right) - 11\left(\frac{2}{13}\right) + 5\left(-\frac{1}{13}\right)\right) = -\frac{13}{169} = -\frac{1}{13}$.",
             r"$(A^{-1})^{-1} = \frac{1}{|A^{-1}|}\operatorname{adj}(A^{-1}) = -13 \cdot \frac{1}{13}\begin{bmatrix}-1 & 2 & -1\\2 & -3 & -1\\-1 & -1 & -5\end{bmatrix} = \begin{bmatrix}1 & -2 & 1\\-2 & 3 & 1\\1 & 1 & 5\end{bmatrix} = A$."],
      answer=r"Both are verified: $[\operatorname{adj} A]^{-1} = \operatorname{adj}(A^{-1}) = \frac{1}{13}\begin{bmatrix}-1 & 2 & -1\\2 & -3 & -1\\-1 & -1 & -5\end{bmatrix}$ and $(A^{-1})^{-1} = A$.",
      verify=["M([[1,-2,1],[-2,3,1],[1,1,5]]).det() == -13",
              "eq(M([[1,-2,1],[-2,3,1],[1,1,5]]).adjugate(), M([[14,11,-5],[11,4,-3],[-5,-3,-1]]))",
              "eq(M([[14,11,-5],[11,4,-3],[-5,-3,-1]]).adjugate(), M([[-13,26,-13],[26,-39,-13],[-13,-13,-65]]))",
              "eq(M([[1,-2,1],[-2,3,1],[1,1,5]]).adjugate().inv(), M([[1,-2,1],[-2,3,1],[1,1,5]]).inv().adjugate())",
              "eq(M([[1,-2,1],[-2,3,1],[1,1,5]]).inv().adjugate(), R(1,13)*M([[-1,2,-1],[2,-3,-1],[-1,-1,-5]]))",
              "eq(M([[1,-2,1],[-2,3,1],[1,1,5]]).inv().det(), -R(1,13))",
              "eq(M([[1,-2,1],[-2,3,1],[1,1,5]]).inv().inv(), M([[1,-2,1],[-2,3,1],[1,1,5]]))"]),
    q(qid="misc.q5", kind="misc", page=99, level="medium", assign="b", video=V656,
      question=r"Evaluate $\begin{vmatrix}x & y & x+y\\y & x+y & x\\x+y & x & y\end{vmatrix}$",
      hints=[r"Expand along the first row, with signs plus, minus, plus.",
             r"Expand each of the three products completely before adding them.",
             r"Collect like terms, and look for a common factor at the end."],
      errors=[(r"$0$, because all three rows have the same total", r"Equal row totals do not make a determinant zero: the identity matrix of order $3$ has equal row totals and determinant $1$. Expand fully."),
              (r"$2(x^3 + y^3)$", r"Test $x = 1$, $y = 0$ in the original determinant to check the sign of your result.")],
      steps=[r"Expanding along the first row, $\Delta = x[(x+y)y - x^2] - y[y^2 - x(x+y)] + (x+y)[yx - (x+y)^2]$.",
             r"The first two terms are $(x^2y + xy^2 - x^3) + (x^2y + xy^2 - y^3)$.",
             r"The third term is $(x+y)(-x^2 - xy - y^2) = -x^3 - 2x^2y - 2xy^2 - y^3$.",
             r"Adding, the terms in $x^2y$ and $xy^2$ cancel: $\Delta = -2x^3 - 2y^3$."],
      answer=r"$-2(x^3 + y^3)$",
      verify=["eq(M([[x,y,x+y],[y,x+y,x],[x+y,x,y]]).det(), -2*(x**3+y**3))",
              "M([[1,0,1],[0,1,1],[1,1,0]]).det() == -2"]),
    q(qid="misc.q6", kind="misc", page=99, level="easy", assign="c", video=V657,
      question=r"Evaluate $\begin{vmatrix}1 & x & y\\1 & x+y & y\\1 & x & x+y\end{vmatrix}$",
      steps=[r"Expand along the first column, whose entries are all $1$.",
             r"$\Delta = \begin{vmatrix}x+y & y\\x & x+y\end{vmatrix} - \begin{vmatrix}x & y\\x & x+y\end{vmatrix} + \begin{vmatrix}x & y\\x+y & y\end{vmatrix}$.",
             r"$\Delta = [(x+y)^2 - xy] - [x(x+y) - xy] + [xy - y(x+y)]$.",
             r"$\Delta = (x^2 + xy + y^2) - x^2 - y^2 = xy$."],
      answer=r"$xy$",
      verify=["eq(M([[1,x,y],[1,x+y,y],[1,x,x+y]]).det(), x*y)"]),
    q(qid="misc.q7", kind="misc", page=100, level="hard", assign="a", video=V658,
      question=L(r"Solve the system of equations",
                 r"$\frac{2}{x} + \frac{3}{y} + \frac{10}{z} = 4$",
                 r"$\frac{4}{x} - \frac{6}{y} + \frac{5}{z} = 1$",
                 r"$\frac{6}{x} + \frac{9}{y} - \frac{20}{z} = 2$"),
      steps=[r"Put $u = \frac{1}{x}$, $v = \frac{1}{y}$, $w = \frac{1}{z}$. Then $2u + 3v + 10w = 4$, $\;4u - 6v + 5w = 1$, $\;6u + 9v - 20w = 2$.",
             r"This is $AX = B$ with $A = \begin{bmatrix}2 & 3 & 10\\4 & -6 & 5\\6 & 9 & -20\end{bmatrix}$, $X = \begin{bmatrix}u\\v\\w\end{bmatrix}$, $B = \begin{bmatrix}4\\1\\2\end{bmatrix}$.",
             r"$|A| = 2(120 - 45) - 3(-80 - 30) + 10(36 + 36) = 150 + 330 + 720 = 1200 \ne 0$.",
             r"Cofactors: $A_{11} = 75$, $A_{12} = 110$, $A_{13} = 72$, $A_{21} = 150$, $A_{22} = -100$, $A_{23} = 0$, $A_{31} = 75$, $A_{32} = 30$, $A_{33} = -24$.",
             r"$X = A^{-1}B = \frac{1}{1200}\begin{bmatrix}75 & 150 & 75\\110 & -100 & 30\\72 & 0 & -24\end{bmatrix}\begin{bmatrix}4\\1\\2\end{bmatrix} = \frac{1}{1200}\begin{bmatrix}600\\400\\240\end{bmatrix} = \begin{bmatrix}\frac{1}{2}\\\frac{1}{3}\\\frac{1}{5}\end{bmatrix}$.",
             r"So $u = \frac{1}{2}$, $v = \frac{1}{3}$, $w = \frac{1}{5}$, and taking reciprocals, $x = 2$, $y = 3$, $z = 5$."],
      answer=r"$x = 2$, $y = 3$, $z = 5$",
      verify=["M([[2,3,10],[4,-6,5],[6,9,-20]]).det() == 1200",
              "eq(M([[2,3,10],[4,-6,5],[6,9,-20]]).adjugate(), M([[75,150,75],[110,-100,30],[72,0,-24]]))",
              "eq(M([[2,3,10],[4,-6,5],[6,9,-20]]).LUsolve(M([4,1,2])), M([R(1,2),R(1,3),R(1,5)]))",
              "eq(M([[R(2,2),R(3,3),R(10,5)],[R(4,2),-R(6,3),R(5,5)],[R(6,2),R(9,3),-R(20,5)]])*M([1,1,1]), M([4,1,2]))"]),
    q(qid="misc.q8", kind="misc", page=100, level="easy", assign="c", video=V659,
      question=L(r"Choose the correct answer. If $x$, $y$, $z$ are nonzero real numbers, then the inverse of matrix $A = \begin{bmatrix}x & 0 & 0\\0 & y & 0\\0 & 0 & z\end{bmatrix}$ is",
                 r"(A) $\begin{bmatrix}x^{-1} & 0 & 0\\0 & y^{-1} & 0\\0 & 0 & z^{-1}\end{bmatrix}$",
                 r"(B) $xyz\begin{bmatrix}x^{-1} & 0 & 0\\0 & y^{-1} & 0\\0 & 0 & z^{-1}\end{bmatrix}$",
                 r"(C) $\frac{1}{xyz}\begin{bmatrix}x & 0 & 0\\0 & y & 0\\0 & 0 & z\end{bmatrix}$",
                 r"(D) $\frac{1}{xyz}\begin{bmatrix}1 & 0 & 0\\0 & 1 & 0\\0 & 0 & 1\end{bmatrix}$"),
      steps=[r"$|A| = xyz \ne 0$ because $x$, $y$, $z$ are nonzero.",
             r"The cofactors off the diagonal are $0$, and $A_{11} = yz$, $A_{22} = xz$, $A_{33} = xy$.",
             r"$A^{-1} = \frac{1}{xyz}\begin{bmatrix}yz & 0 & 0\\0 & xz & 0\\0 & 0 & xy\end{bmatrix} = \begin{bmatrix}x^{-1} & 0 & 0\\0 & y^{-1} & 0\\0 & 0 & z^{-1}\end{bmatrix}$."],
      answer=r"(A)",
      verify=["eq(M([[x,0,0],[0,y,0],[0,0,z]]).inv(), M([[1/x,0,0],[0,1/y,0],[0,0,1/z]]))",
              "eq(M([[x,0,0],[0,y,0],[0,0,z]]).det(), x*y*z)"]),
    q(qid="misc.q9", kind="misc", page=100, level="medium", assign="b", video=V660, s_diagram=D_Q9,
      question=L(r"Choose the correct answer. Let $A = \begin{bmatrix}1 & \sin\theta & 1\\-\sin\theta & 1 & \sin\theta\\-1 & -\sin\theta & 1\end{bmatrix}$, where $0 \le \theta \le 2\pi$. Then",
                 r"(A) $\operatorname{Det}(A) = 0$",
                 r"(B) $\operatorname{Det}(A) \in (2, \infty)$",
                 r"(C) $\operatorname{Det}(A) \in (2, 4)$",
                 r"(D) $\operatorname{Det}(A) \in [2, 4]$"),
      hints=[r"Expand the determinant and simplify it to an expression in $\sin\theta$.",
             r"Which values can $\sin^2\theta$ take when $0 \le \theta \le 2\pi$?",
             r"Decide whether the two end values of your range are actually reached."],
      errors=[(r"Choosing (C), the open interval", r"Check $\theta = 0$ and $\theta = \frac{\pi}{2}$. The end values of the range are attained."),
              (r"Choosing (B), an unbounded interval", r"$\sin\theta$ lies between $-1$ and $1$, so the determinant cannot grow without bound.")],
      steps=[r"Expanding along the first row, $\operatorname{Det}(A) = 1(1 + \sin^2\theta) - \sin\theta(-\sin\theta + \sin\theta) + 1(\sin^2\theta + 1)$.",
             r"$\operatorname{Det}(A) = 2 + 2\sin^2\theta$.",
             r"For $0 \le \theta \le 2\pi$ we have $0 \le \sin^2\theta \le 1$, so $2 \le \operatorname{Det}(A) \le 4$.",
             r"The value $2$ occurs at $\theta = 0$ and the value $4$ at $\theta = \frac{\pi}{2}$, and all values between them occur. So $\operatorname{Det}(A) \in [2, 4]$."],
      answer=r"(D) $\operatorname{Det}(A) \in [2, 4]$",
      verify=["eq(M([[1,sin(theta),1],[-sin(theta),1,sin(theta)],[-1,-sin(theta),1]]).det(), 2+2*sin(theta)**2)",
              "minimum(2+2*sin(theta)**2, theta, Interval(0, 2*pi)) == 2 and maximum(2+2*sin(theta)**2, theta, Interval(0, 2*pi)) == 4"]),
]


# =================================================================================== diagram decisions
ALG = ("none", "none", "LATEX_ARITHMETIC: matrices, determinants and linear equations; no figure is asked for")
ANGLE = ("none", "none", "LATEX_ARITHMETIC: an expansion that uses a trigonometric identity; the angles are only symbols and there is no geometric figure")

DECISIONS = {"eg19": ALG, "misc.q1": ANGLE, "misc.q2": ANGLE}
DECISIONS.update({"misc.q%d" % i: ALG for i in range(3, 9)})
DECISIONS["misc.q9"] = ("none", "optional",
                        "GRAPH_CHART: a graph of the determinant against the angle shows that both end values of the range are attained")


# ============================================================================================== module
MODULE = module(
    mid="M6", title="Mixed Revision", short="Revision", sections="4.2 to 4.6.1", pages="98 to 103", revision=True,
    summary=r"Mixed examples and exercises from the whole chapter, followed by the summary sheet, the concept map and a historical note.",
    objectives=[
        r"Choose and carry out a suitable method in mixed questions on determinants.",
        r"Evaluate and prove results about determinants with literal and trigonometric entries.",
        r"Use products and known inverses to find inverses and verify identities.",
        r"Solve linear systems, including those that become linear after a substitution.",
        r"Review the whole chapter through its summary and history.",
    ],
    success=[
        r"I can prove that a determinant is independent of an angle.",
        r"I can find the inverse of a product and verify identities about the adjoint.",
        r"I can solve a system in $\frac{1}{x}$, $\frac{1}{y}$, $\frac{1}{z}$.",
        r"I can state the main results of the chapter from memory.",
    ],
    minutes=150,
    recall=[
        (r"If $|A| \ne 0$, what is the solution of $AX = B$?", r"$X = A^{-1}B$", "previous module"),
        (r"How is $|\operatorname{adj} A|$ related to $|A|$ for a matrix of order $3$?", r"$|\operatorname{adj} A| = |A|^2$", "earlier in this chapter"),
        (r"For invertible matrices $A$ and $B$ of the same order, what is $(AB)^{-1}$?", r"$B^{-1}A^{-1}$", "Class 12, Matrices"),
        (r"What is $\sin^2\theta + \cos^2\theta$?", r"$1$", "Class 10"),
    ],
    progression={
        "Hook": ("Questions that look alike need different first steps.", "Video C4-V601"),
        "Recall": ("The matrix method, the determinant of the adjoint, the inverse of a product and a trigonometric identity.", "Recall questions and card 'Reading a Mixed Question'"),
        "Explore": ("Students look for the line that makes an expansion shortest.", "Card 'Determinants with Letters and Angles', video C4-V602"),
        "Understand": ("Each kind of wording points to a method.", "Card 'Reading a Mixed Question'"),
        "Formalise": ("The facts about inverses and the substitution by reciprocals are stated.", "Cards 'Using Products and Known Inverses' and 'Systems in Disguise'"),
        "Derive and Prove": ("An inverse read from a product, and proofs that a value is free of an angle.", "Card 'Using Products and Known Inverses', Miscellaneous Exercise questions 1 and 4"),
        "Apply": ("The miscellaneous example and partly worked mixed examples.", "Example 19, videos C4-V603 and C4-V604"),
        "Practise": ("All questions of the Miscellaneous Exercise, with hints and videos.", "Miscellaneous Exercise question topic"),
        "Challenge": ("Identities about the adjoint, a system in reciprocals and the range of a determinant.", "Miscellaneous Exercise questions 4, 7 and 9"),
        "Reflect": ("Summary sheet, concept map, historical note and checklist for the whole chapter.", "Chapter Summary topic"),
    },
    misconceptions=["MC8", "MC11"],
    topics=[
        topic(name="Choosing the Right Method", sections=["4.2", "4.5", "4.6.1"],
              summary=r"How to read a mixed question, handle letters and angles, use known inverses and solve systems in disguise.",
              objective=r"Select and carry out suitable methods in mixed problems on determinants.",
              concepts=[C_METHOD, C_TRIG, C_PRODUCT, C_SUBST]),
        qtopic(group="Example", qids=["eg19"], summary=r"A product of two matrices used to solve a system."),
        qtopic(group="Miscellaneous Exercise", qids=["misc.q%d" % i for i in range(1, 10)],
               summary=r"Mixed practice on the whole chapter."),
        topic(name="Chapter Summary", sections=["4.2", "4.3", "4.4", "4.5", "4.6"], kind="summary",
              summary=r"The summary sheet, the concept map and the history of determinants.",
              concepts=[C_SUMMARY]),
    ],
    questions=EG + MISC,
    diagram_decisions=DECISIONS,
)
