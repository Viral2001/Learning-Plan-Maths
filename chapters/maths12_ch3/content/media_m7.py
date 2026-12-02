# -*- coding: utf-8 -*-
"""Media of Class 12, Chapter 3, Module 7: concept images, card videos, question videos, diagram decisions."""
from dsl import video, concept_image

SOLVED = "Solved examples and problem-solving methods"

PALETTE_NOTE = (r" White background, 16:9, ink $\#2B2B2B$ for all text and brackets unless a colour is named.")

# =========================================================================================== concept images
I_METHOD = concept_image(
    title="The wording points to the method",
    description="A decision chart: first write the orders, then match the wording of the question to a method.",
    spec=r"At the top centre one blue $\#0072B2$ box: Write the order of every matrix. From it a vertical grey $\#6B7280$ line runs down the middle, and six rows branch from it. Each row has a left box with the clue (orange $\#E69F00$ outline), a right pointing arrow and a right box with the method (green $\#009E73$ outline). Row 1: unknown numbers, then equality of matrices. Row 2: symmetric or skew?, then transpose the whole expression. Row 3: polynomial in A, then find $A^2$ first; constant times I. Row 4: formula for $A^n$, then mathematical induction. Row 5: unknown matrix, then its order first, then its entries. Row 6: data in a table, then label rows and columns. At the bottom, a vermilion $\#D55E00$ warning strip with two phrases: AB need not equal BA, and AB = O does not force A = O or B = O." + PALETTE_NOTE,
    labels=["Write the order of every matrix", "unknown numbers", "equality of matrices", "symmetric or skew?",
            "transpose the whole expression", "polynomial in A", "find A² first; constant times I", "formula for Aⁿ",
            "mathematical induction", "unknown matrix", "its order first, then its entries", "data in a table",
            "label rows and columns", "AB need not equal BA", "AB = O does not force A = O or B = O"],
    context=r"The method list of the card. Both warnings are true: matrix multiplication is not commutative and non zero matrices can have a zero product.",
    alt="Chart that links the wording of a mixed matrix question to the method to use.",
    checks=["There are exactly six clue and method rows.", "Each clue is joined to the method on its own row."],
    must_not_show=["a worked answer to any question"])

I_INDUCTION = concept_image(
    title="Induction: a first step and a step that repeats",
    description="A chain of statements for one, two, three and four, linked by arrows, with the two things that must be proved written above it.",
    spec=r"Upper part, two boxes side by side. Left box, blue $\#0072B2$ outline: 1. P(1) is true. Right box, orange $\#E69F00$ outline: 2. P(k) true gives P(k + 1) true. Middle: a horizontal chain of four equal boxes labelled P(1), P(2), P(3), P(4), then three dots. The first box is filled blue with white text. An orange arrow runs from each box to the next, including from P(4) to the dots. Below the chain a green $\#009E73$ line: P(n) is true for every natural number n. At the bottom, in a grey $\#6B7280$ bordered strip: for powers use $A^{k+1} = A \cdot A^{k}$." + PALETTE_NOTE,
    labels=["1. P(1) is true", "2. P(k) true gives P(k + 1) true", "P(1)", "P(2)", "P(3)", "P(4)", "…",
            "P(n) is true for every natural number n", "for powers use Aᵏ⁺¹ = A · Aᵏ"],
    context=r"The principle of mathematical induction: $P(1)$ and the implication from $P(k)$ to $P(k+1)$ give $P(n)$ for all $n \in \mathbf{N}$. $A^{k+1} = A \cdot A^{k}$.",
    alt="The first statement is true and each statement leads to the next, so all of them are true.",
    checks=["Arrows point from left to right only.", "Only the first box of the chain is filled."],
    must_not_show=["any particular matrix or any computed power"])

I_UNKNOWN = concept_image(
    title="Each column of X gives its own equations",
    description="A general two by two matrix equation with the unknown matrix on the right of the known one, showing which entries produce which pair of equations.",
    spec=r"One row: bracketed matrix with rows (p, q), (r, s) named known, then bracketed matrix with rows (a, b), (c, d) named X, then an equals sign, then bracketed matrix with rows (e, f), (g, h) named result. Write $2 \times 2$ under each of the three. In X and in the result shade column 1 blue $\#0072B2$ and column 2 orange $\#E69F00$. Under the equation, on the left in blue, two lines: pa + qc = e and ra + sc = g. On the right in orange, two lines: pb + qd = f and rb + sd = h. A blue arrow joins column 1 of X to the blue equations and an orange arrow joins column 2 of X to the orange equations." + PALETTE_NOTE,
    labels=["known", "X", "result", "2 × 2", "p", "q", "r", "s", "a", "b", "c", "d", "e", "f", "g", "h", "=",
            "pa + qc = e", "ra + sc = g", "pb + qd = f", "rb + sd = h"],
    context=r"$\begin{bmatrix}p & q\\r & s\end{bmatrix}\begin{bmatrix}a & b\\c & d\end{bmatrix} = \begin{bmatrix}pa+qc & pb+qd\\ra+sc & rb+sd\end{bmatrix}$, so column $j$ of $X$ alone produces column $j$ of the result.",
    alt="Column one of the unknown matrix gives one pair of equations and column two gives another pair.",
    checks=["The blue equations contain only a and c as unknowns.", "The orange equations contain only b and d as unknowns."],
    must_not_show=["numerical values for any letter"])

I_SUMMARY = concept_image(
    title="The chapter results at a glance",
    description="Five panels holding the main results on order, operations, the transpose, symmetry and the inverse.",
    spec=r"Five rounded panels of equal style: three in a top row and two in a bottom row, each with a heading and its lines. Panel 1, blue $\#0072B2$, heading Order: m rows, n columns: order $m \times n$; square when m = n. Panel 2, orange $\#E69F00$, heading Operations: A + B needs the same order; kA multiplies every entry; $(m \times n)(n \times p)$ gives $m \times p$. Panel 3, focus $\#CC79A7$, heading Transpose: $(A')' = A$; $(kA)' = kA'$; $(A + B)' = A' + B'$; $(AB)' = B'A'$. Panel 4, green $\#009E73$, heading Symmetry: symmetric: $A' = A$; skew symmetric: $A' = -A$; for square A: $A = \frac{1}{2}(A + A') + \frac{1}{2}(A - A')$. Panel 5, grey $\#6B7280$, heading Inverse: AB = BA = I means $B = A^{-1}$; the inverse is unique; $(AB)^{-1} = B^{-1}A^{-1}$." + PALETTE_NOTE,
    labels=["Order", "m rows, n columns: order m × n", "square when m = n", "Operations", "A + B needs the same order",
            "kA multiplies every entry", "(m × n)(n × p) gives m × p", "Transpose", "(A′)′ = A", "(kA)′ = kA′",
            "(A + B)′ = A′ + B′", "(AB)′ = B′A′", "Symmetry", "symmetric: A′ = A", "skew symmetric: A′ = −A",
            "for square A: A = ½(A + A′) + ½(A − A′)", "Inverse", "AB = BA = I means B = A⁻¹", "the inverse is unique",
            "(AB)⁻¹ = B⁻¹A⁻¹"],
    context=r"Results of the summary sheet. The inverse statements are for square matrices of the same order; $(AB)^{-1} = B^{-1}A^{-1}$ is for invertible $A$ and $B$.",
    alt="Summary panels for order, operations, transpose, symmetry and inverse of matrices.",
    checks=["Both rules for a product, transpose and inverse, show the factors reversed.", "There are exactly five panels."],
    must_not_show=["a rule stating that AB equals BA"])

I_MAP = concept_image(
    title="How the ideas of matrices connect",
    description="A concept map of six links running from a table of data to the inverse of a square matrix.",
    spec=r"Six horizontal links stacked from top to bottom. Each link is a left box, an arrow pointing right with its verb written on it, and a right box. Link 1: A table of data, verb is written as, a matrix with an order. Link 2: Order and entries, verb decide, type and equality. Link 3: Same order, verb allows, addition and subtraction. Link 4: Columns of A match rows of B, verb allows, the product AB. Link 5: Transpose, verb defines, symmetric and skew symmetric. Link 6: Identity matrix I, verb defines, inverse of a square matrix. Left boxes blue $\#0072B2$ outline, right boxes green $\#009E73$ outline, arrows grey $\#6B7280$." + PALETTE_NOTE,
    labels=["A table of data", "is written as", "a matrix with an order", "Order and entries", "decide", "type and equality",
            "Same order", "allows", "addition and subtraction", "Columns of A match rows of B", "the product AB", "Transpose",
            "defines", "symmetric and skew symmetric", "Identity matrix I", "inverse of a square matrix"],
    context=r"The six relations of the chapter concept map. $AB$ is defined when the number of columns of $A$ equals the number of rows of $B$; addition and subtraction need the same order. A scalar multiple is defined for every matrix, so it is left off the same order link.",
    alt="Concept map from a table of data through operations and the transpose to the inverse.",
    checks=["There are exactly six links.", "Each verb sits on the arrow of its own link."],
    must_not_show=["any link that is not in the list"])

# =========================================================================================== card videos
V721 = video(
    vid="C3-V721", title="From a pattern in powers to a proof", concept="Mathematical induction for powers of a matrix", pages="70",
    objective="Guess a formula for the powers of a matrix and prove it by mathematical induction.",
    category="Mathematical derivations and proofs",
    scenes=[
        ("0:00-0:40", r"A power of a square matrix is a repeated product. Take this diagonal matrix. Work out its square and its cube, and look for a pattern.",
         r"$A = \begin{bmatrix}2 & 0\\0 & 3\end{bmatrix}$, $A^2 = AA$, $A^3 = A \cdot A^2$."),
        ("0:40-1:30", r"The diagonal entries are being raised to the same power as the matrix. So our guess is a formula for $A^n$.",
         r"$A^2 = \begin{bmatrix}4 & 0\\0 & 9\end{bmatrix}$, $A^3 = \begin{bmatrix}8 & 0\\0 & 27\end{bmatrix}$; guess $A^n = \begin{bmatrix}2^n & 0\\0 & 3^n\end{bmatrix}$."),
        ("1:30-2:10", r"A few cases only suggest a formula; they say nothing about $n = 100$. Induction closes the gap with two checks: a first case, and a step from any case to the next one.",
         r"$P(n)$: the guessed formula. Check $P(1)$; show $P(k)$ gives $P(k+1)$."),
        ("2:10-3:00", r"For $n = 1$ the formula gives $A$ itself. Next, suppose it holds for one value $k$. We may now use that statement as a fact.",
         r"$P(1)$ true; assume $A^k = \begin{bmatrix}2^k & 0\\0 & 3^k\end{bmatrix}$."),
        ("3:00-4:20", r"Build the next power as $A$ times $A^k$, and put the assumed matrix in place of $A^k$. After multiplying, the answer has exactly the shape of the formula with $k + 1$ in place of $k$.",
         r"$A^{k+1} = \begin{bmatrix}2 & 0\\0 & 3\end{bmatrix}\begin{bmatrix}2^k & 0\\0 & 3^k\end{bmatrix} = \begin{bmatrix}2^{k+1} & 0\\0 & 3^{k+1}\end{bmatrix}$."),
        ("4:20-5:00", r"Both checks are done, so by the principle of mathematical induction the formula holds for every natural number $n$.",
         r"$A^n = \begin{bmatrix}2^n & 0\\0 & 3^n\end{bmatrix}$ for all $n \in \mathbf{N}$."),
    ],
    equations=[r"$A^{k+1} = A \cdot A^{k}$", r"$A^n = \begin{bmatrix}2^n & 0\\0 & 3^n\end{bmatrix}$"],
    examples=["none: concept only"],
    pauses=[("0:40", r"Compute $A^2$ and $A^3$, then guess $A^n$.", r"$A^n = \begin{bmatrix}2^n & 0\\0 & 3^n\end{bmatrix}$ is the natural guess."),
            ("3:00", r"Which product will take you to $A^{k+1}$, and where does the assumption enter?", r"$A^{k+1} = A \cdot A^{k}$, with the assumed matrix put in place of $A^{k}$.")],
    takeaway=r"Small powers suggest the formula; induction proves it, using $A^{k+1} = A \cdot A^{k}$ for the step.",
    minutes=5,
    post_check=[(r"If $A = \begin{bmatrix}2 & 0\\0 & 3\end{bmatrix}$, what is $A^4$?", r"$\begin{bmatrix}16 & 0\\0 & 81\end{bmatrix}$"),
                ("In a proof by induction, which case is assumed while proving the case $k + 1$?", r"The case $k$"),
                (r"Does checking $n = 1, 2, 3$ prove a statement for every natural number $n$?", "No")],
    summary="A formula for the powers of a diagonal matrix is guessed from two cases and then proved by mathematical induction. The role of each part of the proof is explained.")

V722 = video(
    vid="C3-V722", title="One matrix equation, several ordinary equations",
    concept="Solving for an unknown matrix that stands on the right", pages="71",
    objective="Turn a matrix equation into linear equations and solve for the unknown matrix.",
    category="Concept explanation",
    scenes=[
        ("0:00-0:40", r"Here the unknown is a whole matrix $X$, standing to the right of a known one. Before choosing any letters, ask what order $X$ can have.",
         r"$\begin{bmatrix}2 & 1\\1 & 1\end{bmatrix}X = \begin{bmatrix}7 & 3\\5 & 2\end{bmatrix}$."),
        ("0:40-1:30", r"The known factor has $2$ columns, so $X$ needs $2$ rows. The result has $2$ columns, so $X$ has $2$ columns. Now give each place a letter and multiply.",
         r"$X = \begin{bmatrix}a & b\\c & d\end{bmatrix}$; left side $= \begin{bmatrix}2a+c & 2b+d\\a+c & b+d\end{bmatrix}$."),
        ("1:30-2:40", r"Equal matrices have equal entries, so we have four equations. Look at which letters go together: $a$ and $c$ come only from the first column, and $b$ and $d$ only from the second.",
         r"$2a + c = 7$, $a + c = 5$ and, separately, $2b + d = 3$, $b + d = 2$."),
        ("2:40-3:20", r"So we solve two small systems. Subtracting inside each pair gives one letter at once, and the other follows.",
         r"$a = 2$, $c = 3$; $b = 1$, $d = 1$."),
        ("3:20-4:00", r"Multiply back to check. If the unknown stood on the left instead, the rows would pair up rather than the columns, so always write out the product before comparing.",
         r"$\begin{bmatrix}2 & 1\\1 & 1\end{bmatrix}\begin{bmatrix}2 & 1\\3 & 1\end{bmatrix} = \begin{bmatrix}7 & 3\\5 & 2\end{bmatrix}$."),
    ],
    equations=[r"$2a + c = 7$, $a + c = 5$", r"$2b + d = 3$, $b + d = 2$"],
    examples=["none: concept only"],
    pauses=[("0:40", r"What is the order of $X$?", r"$2 \times 2$"),
            ("2:40", r"Solve $2a + c = 7$ and $a + c = 5$.", r"$a = 2$, $c = 3$")],
    takeaway=r"Fix the order of $X$, multiply with letters, compare entries, and check by multiplying back.",
    minutes=4,
    post_check=[(r"If $A$ is $2 \times 2$ and $AX$ is $2 \times 1$, what is the order of $X$?", r"$2 \times 1$"),
                (r"Find $X$ if $\begin{bmatrix}1 & 0\\0 & 2\end{bmatrix}X = \begin{bmatrix}3\\8\end{bmatrix}$.", r"$\begin{bmatrix}3\\4\end{bmatrix}$")],
    summary="A matrix equation with the unknown on the right is solved by fixing its order and comparing entries. The video shows how the equations separate into two small systems.")

# =========================================================================================== question videos
V751 = video(
    vid="C3-V751", title="Powers of a rotation type matrix by induction", concept="Example 23", pages="70",
    objective=r"Prove the formula for $A^n$ for a matrix with cosine and sine entries.", category=SOLVED,
    scenes=[
        ("0:00-0:35", r"We must prove a formula for $A^n$ for every natural number $n$. Pause and plan the proof before watching.",
         r"$A = \begin{bmatrix}\cos\theta & \sin\theta\\-\sin\theta & \cos\theta\end{bmatrix}$; to prove $A^n = \begin{bmatrix}\cos n\theta & \sin n\theta\\-\sin n\theta & \cos n\theta\end{bmatrix}$."),
        ("0:35-1:20", r"The claim is about every natural number, so we use induction. Call the formula $P(n)$. For $n = 1$ the right side is just $A$, so $P(1)$ is true. Now assume $P(k)$.",
         r"$P(1)$ true; assume $A^k = \begin{bmatrix}\cos k\theta & \sin k\theta\\-\sin k\theta & \cos k\theta\end{bmatrix}$."),
        ("1:20-2:40", r"To reach the next case, write $A^{k+1}$ as $A \cdot A^k$, so that the assumption can be used. Multiply row by column, keeping the signs.",
         r"Row 1: $\cos\theta\cos k\theta - \sin\theta\sin k\theta$ and $\cos\theta\sin k\theta + \sin\theta\cos k\theta$. Row 2: $-\sin\theta\cos k\theta - \cos\theta\sin k\theta$ and $-\sin\theta\sin k\theta + \cos\theta\cos k\theta$."),
        ("2:40-3:30", r"Each entry is one side of an addition formula. So the four entries become the cosine and sine of $\theta + k\theta$, which is $(k+1)\theta$.",
         r"$A^{k+1} = \begin{bmatrix}\cos(k+1)\theta & \sin(k+1)\theta\\-\sin(k+1)\theta & \cos(k+1)\theta\end{bmatrix}$."),
        ("3:30-4:00", r"So $P(k+1)$ is true whenever $P(k)$ is true. With $P(1)$ already checked, the principle of mathematical induction gives the formula for all natural numbers $n$.",
         r"$P(n)$ is true for all $n \in \mathbf{N}$."),
    ],
    equations=[r"$A^{k+1} = A \cdot A^{k}$", r"$\cos(x+y) = \cos x\cos y - \sin x\sin y$", r"$\sin(x+y) = \sin x\cos y + \cos x\sin y$"],
    examples=["Example 23"],
    pauses=[("0:35", "Try it yourself. What are the two things you must show?", r"That $P(1)$ is true, and that $P(k)$ implies $P(k+1)$."),
            ("2:40", r"Which single cosine equals $\cos\theta\cos k\theta - \sin\theta\sin k\theta$?", r"$\cos(\theta + k\theta) = \cos(k+1)\theta$")],
    takeaway=r"In the induction step use $A^{k+1} = A \cdot A^{k}$ and then the addition formulae.",
    minutes=4,
    post_check=[(r"With this matrix $A$, what is the entry in row $1$, column $2$ of $A^3$?", r"$\sin 3\theta$"),
                (r"With this matrix $A$ and $\theta = \frac{\pi}{2}$, what is $A^2$?", r"$\begin{bmatrix}-1 & 0\\0 & -1\end{bmatrix}$")],
    summary="The formula for the powers of a matrix with cosine and sine entries is proved by induction, with the addition formulae completing the step.")

V752 = video(
    vid="C3-V752", title="When is a product of symmetric matrices symmetric", concept="Example 24", pages="70 to 71",
    objective=r"Prove both directions of the condition for $AB$ to be symmetric when $A$ and $B$ are symmetric.", category=SOLVED,
    scenes=[
        ("0:00-0:40", r"$A$ and $B$ are symmetric matrices of the same order. We must show that $AB$ is symmetric if and only if $AB = BA$. Pause and plan it first.",
         r"Given $A' = A$, $B' = B$; to show: $AB$ symmetric $\iff AB = BA$."),
        ("0:40-1:50", r"The words if and only if ask for two proofs. First, suppose $AB$ is symmetric, so its transpose is itself. But the reversal law and symmetry turn that same transpose into $BA$. So $AB = BA$.",
         r"$AB = (AB)' = B'A' = BA$."),
        ("1:50-2:30", r"Now the other direction. This time we start from $AB = BA$ and look at the transpose of $AB$. The reversal law gives $BA$, and the assumption turns it into $AB$.",
         r"$(AB)' = B'A' = BA = AB$."),
        ("2:30-3:00", r"So $AB$ is symmetric. Both directions are proved: for symmetric matrices of the same order, the product is symmetric exactly when they commute.",
         r"$AB$ symmetric $\iff AB = BA$."),
    ],
    equations=[r"$(AB)' = B'A' = BA$"],
    examples=["Example 24"],
    pauses=[("0:40", "Try it yourself. How many statements must be proved, and which are they?", r"Two: if $AB$ is symmetric then $AB = BA$; and if $AB = BA$ then $AB$ is symmetric."),
            ("1:50", r"For the converse, start from $AB = BA$ and simplify $(AB)'$.", r"$(AB)' = B'A' = BA = AB$")],
    takeaway=r"For symmetric $A$ and $B$, $(AB)' = BA$, so $AB$ is symmetric exactly when $BA = AB$.",
    minutes=3,
    post_check=[(r"If $A' = A$ and $B' = B$ have the same order, what is $(AB)'$ without any primes?", r"$BA$"),
                (r"If $A$ is symmetric, is $A \cdot A$ symmetric?", "Yes, because $A$ commutes with itself")],
    summary="Each direction of the statement is proved with the reversal law and the symmetry of the two matrices.")

V753 = video(
    vid="C3-V753", title="Solving CD minus AB equals zero for D", concept="Example 25", pages="71 to 72",
    objective=r"Find a matrix $D$ that satisfies $CD - AB = O$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", r"Three $2 \times 2$ matrices are given and we need $D$ with $CD - AB = O$. Pause and try it first.",
         r"$A = \begin{bmatrix}2 & -1\\3 & 4\end{bmatrix}$, $B = \begin{bmatrix}5 & 2\\7 & 4\end{bmatrix}$, $C = \begin{bmatrix}2 & 5\\3 & 8\end{bmatrix}$."),
        ("0:35-1:30", r"The expression $CD - AB$ must be defined, which forces $D$ to be a $2 \times 2$ matrix. Name its entries, and find the two products.",
         r"$D = \begin{bmatrix}a & b\\c & d\end{bmatrix}$, $CD = \begin{bmatrix}2a+5c & 2b+5d\\3a+8c & 3b+8d\end{bmatrix}$, $AB = \begin{bmatrix}3 & 0\\43 & 22\end{bmatrix}$."),
        ("1:30-2:20", r"The difference is the zero matrix, so every entry of it is zero. The four equations split into one pair for $a$ and $c$ and another for $b$ and $d$.",
         r"$2a+5c-3 = 0$, $3a+8c-43 = 0$; $2b+5d = 0$, $3b+8d-22 = 0$."),
        ("2:20-3:10", r"Solve the first pair by eliminating $a$: three times the first equation and twice the second differ only in the terms with $c$.",
         r"$6a + 15c = 9$, $6a + 16c = 86$, so $c = 77$ and $a = -191$."),
        ("3:10-4:00", r"The second pair is solved the same way. Putting the four values in their places gives $D$.",
         r"$b = -110$, $d = 44$; $D = \begin{bmatrix}-191 & -110\\77 & 44\end{bmatrix}$."),
    ],
    equations=[r"$CD - AB = O$", r"$2a+5c = 3$, $3a+8c = 43$", r"$2b+5d = 0$, $3b+8d = 22$"],
    examples=["Example 25"],
    pauses=[("0:35", r"Try it yourself. What must be the order of $D$?", r"$2 \times 2$"),
            ("3:10", r"Solve $2b + 5d = 0$ and $3b + 8d = 22$ yourself.", r"$b = -110$, $d = 44$")],
    takeaway=r"Fix the order of $D$, reduce $CD - AB = O$ to linear equations in pairs, and solve.",
    minutes=4,
    post_check=[(r"If $\begin{bmatrix}1 & 0\\1 & 1\end{bmatrix}D = \begin{bmatrix}2 & 3\\5 & 4\end{bmatrix}$, find $D$.", r"$\begin{bmatrix}2 & 3\\3 & 1\end{bmatrix}$"),
                (r"If $C$ is $2 \times 2$ and $AB$ is $2 \times 3$, what order must $D$ have for $CD - AB = O$?", r"$2 \times 3$")],
    summary="The order of the unknown matrix is fixed, the matrix equation is turned into two pairs of linear equations, and the pairs are solved.")

V754 = video(
    vid="C3-V754", title="Proving that AB minus BA is skew symmetric", concept="Miscellaneous Exercise, question 1", pages="72",
    objective=r"Prove that $AB - BA$ is skew symmetric for symmetric matrices $A$ and $B$.", category=SOLVED,
    scenes=[
        ("0:00-0:40", r"We are told that $A$ and $B$ are symmetric, and we must prove that $AB - BA$ is skew symmetric. Pause and write your own proof first.",
         r"To prove: $(AB - BA)' = -(AB - BA)$."),
        ("0:40-1:40", r"Write down what is given: $A' = A$ and $B' = B$, with $A$ and $B$ of the same order. A pair of numerical matrices would test only one case, so we work with the symbols. Transpose the whole expression.",
         r"$(AB - BA)' = (AB)' - (BA)' = B'A' - A'B'$."),
        ("1:40-2:30", r"The reversal law has turned each product around. Now use symmetry to remove the primes. The two terms have exchanged places compared with the start.",
         r"$B'A' - A'B' = BA - AB = -(AB - BA)$."),
        ("2:30-3:00", r"The transpose equals the negative of the expression, and that is the definition of skew symmetric. The proof is complete.",
         r"$AB - BA$ is skew symmetric."),
    ],
    equations=[r"$(AB)' = B'A'$", r"$(AB - BA)' = -(AB - BA)$"],
    examples=["Miscellaneous Exercise Q1"],
    pauses=[("0:40", "Try it yourself. What is given, and what must you reach?", r"Given $A' = A$ and $B' = B$; reach $(AB - BA)' = -(AB - BA)$."),
            ("1:40", r"Replace $A'$ and $B'$ in $B'A' - A'B'$. What do you get?", r"$BA - AB$")],
    takeaway="To prove a symmetry statement, transpose the whole expression and use only what is given.",
    minutes=3,
    post_check=[(r"For $A = \begin{bmatrix}1 & 2\\2 & 0\end{bmatrix}$ and $B = \begin{bmatrix}0 & 1\\1 & 3\end{bmatrix}$, find $AB - BA$.", r"$\begin{bmatrix}0 & 7\\-7 & 0\end{bmatrix}$"),
                (r"If $A' = A$ and $B' = B$ have the same order, simplify $(2AB - 2BA)'$.", r"$-(2AB - 2BA)$")],
    summary="The transpose of the difference of the two products is simplified with the reversal law and symmetry until it equals the negative of the expression.")

V755 = video(
    vid="C3-V755", title="The type of B' A B follows the type of A", concept="Miscellaneous Exercise, question 2", pages="72",
    objective=r"Show that $B'AB$ is symmetric or skew symmetric according to the type of $A$.", category=SOLVED,
    scenes=[
        ("0:00-0:40", r"We must show that $B'AB$ has the same type as $A$: symmetric if $A$ is symmetric, skew symmetric if $A$ is skew symmetric. Pause and try first.",
         r"$B'AB$, with $A' = A$ or $A' = -A$."),
        ("0:40-1:40", r"Transpose first, and decide the cases later. Treat the product as $B'$ times $AB$, reverse the order, then reverse $AB$ as well. Transposing $B'$ gives back $B$.",
         r"$(B'AB)' = (AB)'(B')' = (B'A')B = B'A'B$."),
        ("1:40-2:20", r"First case: $A$ is symmetric. Replace $A'$ by $A$, and the transpose is the matrix we started with. So $B'AB$ is symmetric.",
         r"$A' = A$: $(B'AB)' = B'AB$."),
        ("2:20-3:00", r"Second case: $A$ is skew symmetric. The minus sign is a constant factor, so it comes to the front, and $B'AB$ is skew symmetric. Nothing was assumed about $B$.",
         r"$A' = -A$: $(B'AB)' = B'(-A)B = -B'AB$."),
    ],
    equations=[r"$(B'AB)' = B'A'B$"],
    examples=["Miscellaneous Exercise Q2"],
    pauses=[("0:40", r"Try it yourself. Which law do you need, and what is $(B')'$?", r"The reversal law, and $(B')' = B$."),
            ("2:20", r"Now take $A' = -A$. What is $(B'AB)'$?", r"$B'(-A)B = -B'AB$")],
    takeaway=r"$(B'AB)' = B'A'B$, so $B'AB$ inherits the type of $A$ whatever $B$ is.",
    minutes=3,
    post_check=[(r"Simplify $(BAB')'$.", r"$BA'B'$"),
                (r"If $A$ is symmetric and $B'AB$ is defined, what type of matrix is $B'AB$?", "Symmetric")],
    summary="The product of three matrices is transposed once, and the two cases for the middle matrix then give the two conclusions.")

V756 = video(
    vid="C3-V756", title="A row, a matrix and a column that give zero", concept="Miscellaneous Exercise, question 4", pages="72",
    objective=r"Solve for $x$ from a triple product equal to the zero matrix.", category=SOLVED,
    scenes=[
        ("0:00-0:35", r"A row, a square matrix and a column containing $x$ multiply to give $O$. We need $x$. Pause and try it first.",
         r"$\begin{bmatrix}1 & 2 & 1\end{bmatrix}\begin{bmatrix}1 & 2 & 0\\2 & 0 & 1\\1 & 0 & 2\end{bmatrix}\begin{bmatrix}0\\2\\x\end{bmatrix} = O$."),
        ("0:35-1:30", r"The orders are $1 \times 3$, $3 \times 3$ and $3 \times 1$, so the answer is a single entry. We may group the first two factors. The row meets each column of the square matrix in turn.",
         r"$\begin{bmatrix}1 & 2 & 1\end{bmatrix}\begin{bmatrix}1 & 2 & 0\\2 & 0 & 1\\1 & 0 & 2\end{bmatrix} = \begin{bmatrix}6 & 2 & 4\end{bmatrix}$."),
        ("1:30-2:20", r"Now multiply this row by the column. Only one number comes out, and it contains $x$.",
         r"$\begin{bmatrix}6 & 2 & 4\end{bmatrix}\begin{bmatrix}0\\2\\x\end{bmatrix} = \begin{bmatrix}4 + 4x\end{bmatrix}$."),
        ("2:20-3:00", r"The zero matrix here has one entry, so that single entry must vanish. This gives the value of $x$.",
         r"$4 + 4x = 0$, so $x = -1$."),
    ],
    equations=[r"$4 + 4x = 0$"],
    examples=["Miscellaneous Exercise Q4"],
    pauses=[("0:35", "Try it yourself. What is the order of the whole product?", r"$1 \times 1$"),
            ("1:30", r"Multiply $\begin{bmatrix}6 & 2 & 4\end{bmatrix}$ by the column and write the equation.", r"$4 + 4x = 0$")],
    takeaway=r"A $1 \times 1$ matrix equation is one ordinary equation.",
    minutes=3,
    post_check=[(r"Solve $\begin{bmatrix}2 & x\end{bmatrix}\begin{bmatrix}3\\1\end{bmatrix} = O$.", r"$x = -6$"),
                (r"What is the order of a product of matrices of orders $1 \times 3$, $3 \times 3$ and $3 \times 1$?", r"$1 \times 1$")],
    summary="The triple product is reduced to one entry in two multiplications, and setting that entry to zero gives the value of the unknown.")

V757 = video(
    vid="C3-V757", title="A matrix that satisfies a quadratic relation", concept="Miscellaneous Exercise, question 5", pages="72",
    objective=r"Show that $A^2 - 5A + 7I = O$ for a given matrix.", category=SOLVED,
    scenes=[
        ("0:00-0:35", r"For this matrix we must show that $A^2 - 5A + 7I$ is zero. Pause and try it first.",
         r"$A = \begin{bmatrix}3 & 1\\-1 & 2\end{bmatrix}$."),
        ("0:35-1:30", r"The square means the matrix product $AA$, not the square of each entry. Multiply row by column.",
         r"$A^2 = \begin{bmatrix}8 & 5\\-5 & 3\end{bmatrix}$."),
        ("1:30-2:10", r"A number cannot be added to a matrix, so the constant term is $7$ times the identity. Write $5A$ and $7I$.",
         r"$5A = \begin{bmatrix}15 & 5\\-5 & 10\end{bmatrix}$, $7I = \begin{bmatrix}7 & 0\\0 & 7\end{bmatrix}$."),
        ("2:10-3:00", r"Combine the three matrices place by place. Every entry comes out as zero, so the result is the zero matrix of order $2$.",
         r"$A^2 - 5A + 7I = \begin{bmatrix}8-15+7 & 5-5+0\\-5+5+0 & 3-10+7\end{bmatrix} = \begin{bmatrix}0 & 0\\0 & 0\end{bmatrix} = O$."),
    ],
    equations=[r"$A^2 - 5A + 7I = O$"],
    examples=["Miscellaneous Exercise Q5"],
    pauses=[("0:35", "Try it yourself. What does the term $7$ stand for here?", r"$7I$"),
            ("2:10", r"What is the entry in row $1$, column $1$ of $A^2 - 5A + 7I$?", r"$8 - 15 + 7 = 0$")],
    takeaway=r"Find $A^2$ first, and read the constant term as a multiple of $I$.",
    minutes=3,
    post_check=[(r"For $A = \begin{bmatrix}1 & 1\\0 & 1\end{bmatrix}$, find $A^2 - 2A + I$.", r"$\begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$"),
                (r"Write $4I$ for order $2$.", r"$\begin{bmatrix}4 & 0\\0 & 4\end{bmatrix}$")],
    summary="The square of the matrix, a multiple of it and a multiple of the identity are combined to give the zero matrix.")

V758 = video(
    vid="C3-V758", title="A triple product that leads to a quadratic", concept="Miscellaneous Exercise, question 6", pages="72",
    objective=r"Solve for $x$ when $x$ appears in both the row and the column of a triple product.", category=SOLVED,
    scenes=[
        ("0:00-0:35", r"This time $x$ appears both in the row and in the column. The product equals $O$. Pause and try it first.",
         r"$\begin{bmatrix}x & -5 & -1\end{bmatrix}\begin{bmatrix}1 & 0 & 2\\0 & 2 & 1\\2 & 0 & 3\end{bmatrix}\begin{bmatrix}x\\4\\1\end{bmatrix} = O$."),
        ("0:35-1:40", r"Take the row through the square matrix first. Each new entry uses one whole column of the square matrix.",
         r"$\begin{bmatrix}x & -5 & -1\end{bmatrix}\begin{bmatrix}1 & 0 & 2\\0 & 2 & 1\\2 & 0 & 3\end{bmatrix} = \begin{bmatrix}x-2 & -10 & 2x-8\end{bmatrix}$."),
        ("1:40-2:30", r"Now multiply by the column. The terms in $x$ to the first power cancel, which leaves a simple quadratic.",
         r"$(x-2)x + (-10)(4) + (2x-8)(1) = x^2 - 48$."),
        ("2:30-3:00", r"A square equal to $48$ has two roots, one positive and one negative. Both satisfy the equation, so keep both.",
         r"$x^2 = 48$, $x = \pm 4\sqrt{3}$."),
    ],
    equations=[r"$x^2 - 48 = 0$"],
    examples=["Miscellaneous Exercise Q6"],
    pauses=[("0:35", "Try it yourself. How many equations in $x$ will the matrix equation give?", r"One, because the product is $1 \times 1$."),
            ("1:40", r"Multiply $\begin{bmatrix}x-2 & -10 & 2x-8\end{bmatrix}$ by the column and solve.", r"$x^2 - 48 = 0$, so $x = \pm 4\sqrt{3}$.")],
    takeaway="When the unknown enters twice, expect a quadratic and give both roots.",
    minutes=3,
    post_check=[(r"Solve $\begin{bmatrix}x & 2\end{bmatrix}\begin{bmatrix}x\\-8\end{bmatrix} = O$.", r"$x = \pm 4$"),
                (r"Simplify $\sqrt{48}$.", r"$4\sqrt{3}$")],
    summary="Two multiplications reduce the matrix equation to a quadratic in the unknown, and both roots are given.")

V759 = video(
    vid="C3-V759", title="Revenue and gross profit with matrices", concept="Miscellaneous Exercise, question 7", pages="72 to 73",
    objective="Model sales in two markets with matrices and find revenue and gross profit.", category=SOLVED,
    scenes=[
        ("0:00-0:45", r"A manufacturer sells three products in two markets. Prices and costs per unit are given. We want the revenue of each market and the gross profit. Pause and set it up first.",
         r"Sales: I: $10000, 2000, 18000$; II: $6000, 20000, 8000$. Prices ₹$2.50$, ₹$1.50$, ₹$1.00$. Costs ₹$2.00$, ₹$1.00$, $50$ paise."),
        ("0:45-1:40", r"Put markets in the rows and products in the columns. Then the prices must form a column in the same product order, so that each row of sales meets its prices.",
         r"$S = \begin{bmatrix}10000 & 2000 & 18000\\6000 & 20000 & 8000\end{bmatrix}$, price column $\begin{bmatrix}2.50\\1.50\\1.00\end{bmatrix}$."),
        ("1:40-2:30", r"The product gives one total for each market. These two numbers are the revenues.",
         r"$S\begin{bmatrix}2.50\\1.50\\1.00\end{bmatrix} = \begin{bmatrix}46000\\53000\end{bmatrix}$."),
        ("2:30-3:20", r"Costs work the same way, with one care: every entry must be in rupees, so $50$ paise is written as $0.50$.",
         r"$S\begin{bmatrix}2.00\\1.00\\0.50\end{bmatrix} = \begin{bmatrix}31000\\36000\end{bmatrix}$."),
        ("3:20-4:00", r"Gross profit is revenue minus cost, market by market. Adding the two gives the total.",
         r"$\begin{bmatrix}46000\\53000\end{bmatrix} - \begin{bmatrix}31000\\36000\end{bmatrix} = \begin{bmatrix}15000\\17000\end{bmatrix}$; total ₹$32000$."),
    ],
    equations=[r"revenue $= S \times$ price column", r"gross profit $=$ revenue $-$ cost"],
    examples=["Miscellaneous Exercise Q7"],
    pauses=[("0:45", "Try it yourself. What are the orders of the sales matrix and the price column?", r"$2 \times 3$ and $3 \times 1$."),
            ("2:30", "Write the cost column in rupees.", r"$\begin{bmatrix}2.00\\1.00\\0.50\end{bmatrix}$")],
    takeaway="Label rows and columns so that the product has a meaning, and keep all money in one unit.",
    minutes=4,
    post_check=[(r"A shop sells $\begin{bmatrix}10 & 20\end{bmatrix}$ units of two items priced ₹$3$ and ₹$2$. Find the revenue.", r"₹$70$"),
                (r"Write $25$ paise in rupees.", r"₹$0.25$")],
    summary="The sales data are written as a matrix, multiplied by price and cost columns, and the difference gives the gross profit for each market and in total.")

V760 = video(
    vid="C3-V760", title="The condition for A squared to be the identity", concept="Miscellaneous Exercise, question 9", pages="73",
    objective=r"Find the relation between the entries of a matrix whose square is the identity.", category=SOLVED,
    scenes=[
        ("0:00-0:40", r"The matrix has $\alpha$ and $-\alpha$ on its diagonal, and $A^2 = I$. We must choose the correct relation. Pause and try first.",
         r"$A = \begin{bmatrix}\alpha & \beta\\\gamma & -\alpha\end{bmatrix}$; (A) $1+\alpha^2+\beta\gamma = 0$ (B) $1-\alpha^2+\beta\gamma = 0$ (C) $1-\alpha^2-\beta\gamma = 0$ (D) $1+\alpha^2-\beta\gamma = 0$"),
        ("0:40-1:40", r"Square the matrix. Off the diagonal the two terms are equal and opposite, because numbers commute. Both diagonal entries come out the same.",
         r"$A^2 = \begin{bmatrix}\alpha^2+\beta\gamma & 0\\0 & \alpha^2+\beta\gamma\end{bmatrix}$."),
        ("1:40-2:20", r"Now compare with the identity. The zeros already agree, so only the diagonal gives a condition.",
         r"$\alpha^2 + \beta\gamma = 1$."),
        ("2:20-3:00", r"Bring everything to one side. This matches option (C).",
         r"$1 - \alpha^2 - \beta\gamma = 0$: option (C)."),
    ],
    equations=[r"$A^2 = (\alpha^2 + \beta\gamma)I$", r"$\alpha^2 + \beta\gamma = 1$"],
    examples=["Miscellaneous Exercise Q9"],
    pauses=[("0:40", "Try it yourself. What will you compute first?", r"$A^2$"),
            ("1:40", r"Set $A^2 = I$. What equation do you get?", r"$\alpha^2 + \beta\gamma = 1$")],
    takeaway=r"Here $A^2 = (\alpha^2 + \beta\gamma)I$, so $A^2 = I$ means $\alpha^2 + \beta\gamma = 1$.",
    minutes=3,
    post_check=[(r"If $A = \begin{bmatrix}3 & 4\\-2 & -3\end{bmatrix}$, what is $A^2$?", r"$\begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$"),
                (r"For $A = \begin{bmatrix}2 & 1\\k & -2\end{bmatrix}$, which $k$ gives $A^2 = I$?", r"$k = -3$")],
    summary="The square of the matrix is computed and compared with the identity, which gives one relation between the entries.")

V761 = video(
    vid="C3-V761", title="A matrix that is symmetric and skew symmetric", concept="Miscellaneous Exercise, question 10", pages="73",
    objective="Deduce what a matrix must be if it is both symmetric and skew symmetric.", category=SOLVED,
    scenes=[
        ("0:00-0:30", r"A matrix is both symmetric and skew symmetric. What must it be? Pause and choose with a reason.",
         "(A) a diagonal matrix (B) a zero matrix (C) a square matrix (D) none of these"),
        ("0:30-0:55", r"Write both facts first. Symmetric says what $A'$ equals, and skew symmetric says it again in a second way.",
         r"$A' = A$ and $A' = -A$."),
        ("0:55-2:00", r"The same transpose equals two things, so they equal each other, which forces $A$ to be zero. A square zero matrix is also square and diagonal, but only (B) says exactly what $A$ must be, and it implies the other two. So we choose (B).",
         r"$A = A' = -A$, so $2A = O$ and $A = O$: option (B)."),
    ],
    equations=[r"$A' = A$ and $A' = -A$ give $A = O$"],
    examples=["Miscellaneous Exercise Q10"],
    pauses=[("0:30", "Try it yourself. Write what the two words say about $A'$.", r"$A' = A$ and $A' = -A$."),
            ("0:55", r"Both $A' = A$ and $A' = -A$ hold. What does this force $A$ to be?", r"$A = -A$, so $A$ is the zero matrix.")],
    takeaway=r"The only matrices that are both symmetric and skew symmetric are square zero matrices.",
    minutes=2,
    post_check=[(r"If $A = -A$ for a matrix $A$, what is $A$?", "The zero matrix"),
                (r"Is every diagonal matrix both symmetric and skew symmetric?", "No, only the zero matrix is both")],
    summary="The two defining conditions are combined to show that the matrix is zero, and the options are compared.")

V762 = video(
    vid="C3-V762", title="Expanding with a matrix whose square is itself", concept="Miscellaneous Exercise, question 11", pages="73",
    objective=r"Simplify $(I + A)^3 - 7A$ when $A^2 = A$.", category=SOLVED,
    scenes=[
        ("0:00-0:40", r"We know that $A^2 = A$, and we must simplify $(I+A)^3 - 7A$. Pause and try it first.",
         r"$A^2 = A$; $(I+A)^3 - 7A$: (A) $A$ (B) $I - A$ (C) $I$ (D) $3A$"),
        ("0:40-1:30", r"Matrices do not usually commute, but $I$ commutes with every square matrix of its order. So here the cube expands just as it does for numbers.",
         r"$(I+A)^3 = I + 3A + 3A^2 + A^3$."),
        ("1:30-2:20", r"Now reduce the powers. $A^2$ is $A$, and $A^3$ is $A^2$ times $A$, which is $A$ times $A$, again $A$.",
         r"$I + 3A + 3A + A = I + 7A$."),
        ("2:20-3:00", r"Subtracting $7A$ leaves only the identity, so the answer is (C).",
         r"$(I+A)^3 - 7A = I$: option (C)."),
    ],
    equations=[r"$(I+A)^3 = I + 3A + 3A^2 + A^3$", r"$A^3 = A$ when $A^2 = A$"],
    examples=["Miscellaneous Exercise Q11"],
    pauses=[("0:40", r"Try it yourself. May $(I+A)^3$ be expanded like a cube of numbers, and why?", r"Yes, because $I$ and $A$ commute."),
            ("1:30", r"Use $A^2 = A$ to simplify $I + 3A + 3A^2 + A^3$.", r"$I + 7A$")],
    takeaway=r"Powers of $A$ collapse to $A$ when $A^2 = A$, and $I$ commutes with $A$.",
    minutes=3,
    post_check=[(r"If $A^2 = A$, simplify $(I+A)^2$.", r"$I + 3A$"),
                (r"If $A^2 = A$, what is $A^5$?", r"$A$")],
    summary="The cube is expanded because the identity commutes with the matrix, the powers are reduced, and the expression collapses.")

# =========================================================================================== re-scoped older videos
# V701 showed the key step of Miscellaneous question 2 and an expression from question 5 before students try them.
# V702 and V703 did not open by posing the question and showed results before the last pause.
V701_NEW = video(
    vid="C3-V701", title="Choosing your move in a mixed matrix question",
    concept="Selecting a method: equality of matrices, the transpose test, induction and unknown matrices",
    pages="70 to 74",
    objective="Choose a suitable first step for a mixed question on matrices from its orders and wording.",
    category="Concept recap and misconception correction",
    scenes=[
        ("0:00-0:50",
         r"Before any calculation, write the order under every matrix. This tells you whether the expression exists and what order the answer has.",
         r"A product with orders written underneath: $(2 \times 3)(3 \times 4)(4 \times 1) = 2 \times 1$"),
        ("0:50-1:50",
         r"If you must find unknown numbers, make both sides into single matrices of the same order and compare entry by entry.",
         r"$\begin{bmatrix}x+3 & 4\\0 & y\end{bmatrix} = \begin{bmatrix}5 & 4\\0 & 1\end{bmatrix}$ becomes $x = 2$, $y = 1$"),
        ("1:50-2:50",
         r"If the question says symmetric or skew symmetric, do not write entries. Take the transpose of the whole expression and apply the rules. You have already seen this with $AA'$.",
         r"$(AA')' = (A')'A' = AA'$, with the reversal marked by arrows"),
        ("2:50-4:00",
         r"For powers, compute the square and the cube, guess the pattern and prove it by induction. For a polynomial in $A$, compute the square first and keep the identity matrix with the constant term.",
         r"$A^{k+1} = A \cdot A^{k}$ boxed; $A^2 - 6A + 4I$ with $4I$ highlighted"),
        ("4:00-5:00",
         r"For an unknown matrix, find its order first, then name its entries. Two traps remain: matrices do not commute, and a zero product does not force a zero factor.",
         r"$X_{? \times ?}$; $AB \neq BA$ in general, and $AB = O$ is possible with $A \neq O$, $B \neq O$"),
    ],
    equations=[r"$(AB)' = B'A'$", r"$A^{k+1} = A \cdot A^{k}$"],
    examples=["none: concept only"],
    pauses=[("0:45", r"$A$ is $3 \times 2$ and $XA$ is $2 \times 2$. What is the order of $X$?", r"$2 \times 3$"),
            ("2:45", r"What is the first step to decide whether $A'A$ is symmetric?", "Take its transpose.")],
    takeaway="Read the orders first, then pick the tool: equality, transpose, induction or unknown entries.", minutes=5,
    post_check=[("To prove a statement about symmetry of an expression, what do you compute?", "Its transpose"),
                (r"Which is the constant term in $A^2 - 6A + 4I$ when $A$ is a matrix?", r"$4I$")],
    summary=r"A short guide to reading mixed matrix questions: orders first, then equality of matrices, the transpose test, induction for powers, and the order of an unknown matrix.")

_A73 = r"\begin{bmatrix}0 & 2y & z\\x & y & -z\\x & -y & z\end{bmatrix}"
_M78 = r"\begin{bmatrix}1 & 2 & 3\\4 & 5 & 6\end{bmatrix}"
_R78 = r"\begin{bmatrix}-7 & -8 & -9\\2 & 4 & 6\end{bmatrix}"

V702_NEW = video(
    vid="C3-V702", title="Finding unknowns from a transpose times matrix equation",
    concept="Miscellaneous Exercise, question 3", pages="72",
    objective="Solve for unknown entries of a matrix from the condition A'A = I.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30",
         r"This matrix has the unknowns $x$, $y$ and $z$, and it satisfies $A'A = I$. Find their values. Pause and try it first.",
         r"$A = " + _A73 + r"$, $A'A = I$"),
        ("0:30-0:50",
         r"The condition contains $A'$, so write it first. The rows of $A$ become its columns.",
         r"$A' = \begin{bmatrix}0 & x & x\\2y & y & -y\\z & -z & z\end{bmatrix}$"),
        ("0:50-2:00",
         r"Each entry of $A'A$ is one column of $A$ multiplied into another column. On the diagonal a column meets itself, which gives a sum of squares. Off the diagonal the terms cancel.",
         r"After the pause: $A'A = \begin{bmatrix}2x^2 & 0 & 0\\0 & 6y^2 & 0\\0 & 0 & 3z^2\end{bmatrix}$"),
        ("2:00-3:00",
         r"Compare with the identity entry by entry. The zeros already agree. Each diagonal equation has two roots, so keep both signs, and the three signs may be chosen independently.",
         r"After the pause: $2x^2 = 1$, $6y^2 = 1$, $3z^2 = 1$, so $x = \pm\frac{1}{\sqrt{2}}$, $y = \pm\frac{1}{\sqrt{6}}$, $z = \pm\frac{1}{\sqrt{3}}$"),
    ],
    equations=[r"$A'A = I$"],
    examples=["Miscellaneous Exercise Q3"],
    pauses=[("0:25", r"Which matrix must you write first, and which product will you form?", r"$A'$, then $A'A$"),
            ("0:55", r"Find the entry in row $1$, column $1$ of $A'A$.", r"$x^2 + x^2 = 2x^2$"),
            ("2:05", r"Set $A'A$ equal to $I$ and solve for $x$, $y$ and $z$.",
             r"$x = \pm\frac{1}{\sqrt{2}}$, $y = \pm\frac{1}{\sqrt{6}}$, $z = \pm\frac{1}{\sqrt{3}}$")],
    takeaway=r"$A'A = I$ compares each column of $A$ with every column; do not drop the negative roots.", minutes=3,
    post_check=[(r"For $B = \begin{bmatrix}u & v\\u & -v\end{bmatrix}$, find $B'B$.",
                 r"$\begin{bmatrix}2u^2 & 0\\0 & 2v^2\end{bmatrix}$"),
                (r"Solve $5k^2 = 1$.", r"$k = \pm\frac{1}{\sqrt{5}}$")],
    summary=r"The product $A'A$ is formed for a $3 \times 3$ matrix with unknown entries and compared with $I$ to find $x$, $y$ and $z$ with both signs.")

V703_NEW = video(
    vid="C3-V703", title="Finding an unknown matrix in a product",
    concept="Miscellaneous Exercise, question 8", pages="73",
    objective="Find the order and the entries of an unknown matrix in a matrix equation.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35",
         r"We must find the matrix $X$ which, written before the first matrix, gives the second. Pause and try it first.",
         r"$X" + _M78 + r" = " + _R78 + r"$"),
        ("0:35-1:15",
         r"Start with the order. $X$ must have as many columns as the known factor has rows, and as many rows as the result. Then give each place a letter and multiply.",
         r"After the pause: $X$ is $2 \times 2$; $X = \begin{bmatrix}a & b\\c & d\end{bmatrix}$, left side $= \begin{bmatrix}a+4b & 2a+5b & 3a+6b\\c+4d & 2c+5d & 3c+6d\end{bmatrix}$"),
        ("1:15-1:45",
         r"Compare the first rows. The first two places give two equations in $a$ and $b$.",
         r"$a + 4b = -7$, $2a + 5b = -8$, so $a = 1$, $b = -2$"),
        ("1:45-2:25",
         r"The second rows work the same way for $c$ and $d$. Try it before you see it.",
         r"After the pause: $c + 4d = 2$, $2c + 5d = 4$, so $c = 2$, $d = 0$"),
        ("2:25-3:00",
         r"Each row has one equation to spare. Use these two as a check before writing the answer.",
         r"$3a + 6b = -9$ and $3c + 6d = 6$ both hold; $X = \begin{bmatrix}1 & -2\\2 & 0\end{bmatrix}$"),
    ],
    equations=[r"$X \cdot (2 \times 3) = (2 \times 3)$ forces $X$ to be $2 \times 2$"],
    examples=["Miscellaneous Exercise Q8"],
    pauses=[("0:30", r"What is the order of $X$?", r"$2 \times 2$"),
            ("1:50", r"Find $c$ and $d$ from $c + 4d = 2$ and $2c + 5d = 4$.", r"$c = 2$, $d = 0$")],
    takeaway="Fix the order of the unknown matrix first; then compare entries and check the spare equations.", minutes=3,
    post_check=[(r"If $X$ times a $2 \times 3$ matrix is $4 \times 3$, what is the order of $X$?", r"$4 \times 2$"),
                (r"Find $X$ if $X\begin{bmatrix}1 & 0\\0 & 2\end{bmatrix} = \begin{bmatrix}3 & 8\end{bmatrix}$.",
                 r"$\begin{bmatrix}3 & 4\end{bmatrix}$")],
    summary=r"The order of $X$ is found first, then four unknown entries are solved from two pairs of linear equations and checked.")


# =========================================================================================== diagram decisions
NONE_ALG = ("none", "none", "LATEX_ARITHMETIC: matrix products and equations are typeset as text")
NONE_PROOF = ("none", "none", "TEXT_SUFFICIENT: an algebraic proof with transpose rules, no figure")
NONE_TABLE = ("none", "none", "LATEX_TABLE: the data and results are plain tables of numbers, typeset as matrices")
NONE_WORDS = ("none", "none", "TEXT_SUFFICIENT: all information is in the words and matrices")

MEDIA = dict(
    cards={
        "Reading a Mixed Question": dict(image=I_METHOD),
        "Proving a Pattern for Powers": dict(image=I_INDUCTION, video=V721),
        "Matrix Equations and Hidden Linear Equations": dict(image=I_UNKNOWN, video=V722),
        "Chapter Summary Sheet": dict(image=I_SUMMARY),
        "Concept Map of the Chapter": dict(image=I_MAP),
    },
    questions={
        "eg23": dict(video=V751),
        "eg24": dict(video=V752),
        "eg25": dict(video=V753),
        "misc.q1": dict(video=V754),
        "misc.q2": dict(video=V755),
        "misc.q4": dict(video=V756),
        "misc.q5": dict(video=V757),
        "misc.q6": dict(video=V758),
        "misc.q7": dict(video=V759),
        "misc.q9": dict(video=V760),
        "misc.q10": dict(video=V761),
        "misc.q11": dict(video=V762),
    },
    diagrams={
        "eg23": ("none", "none", "LATEX_ARITHMETIC: an induction proof with trigonometric matrices, no geometric figure is asked for"),
        "eg24": NONE_PROOF,
        "eg25": NONE_ALG,
        "misc.q1": NONE_PROOF,
        "misc.q2": NONE_PROOF,
        "misc.q3": NONE_ALG,
        "misc.q4": NONE_ALG,
        "misc.q5": NONE_ALG,
        "misc.q6": NONE_ALG,
        "misc.q7": NONE_TABLE,
        "misc.q8": NONE_ALG,
        "misc.q9": NONE_ALG,
        "misc.q10": NONE_WORDS,
        "misc.q11": NONE_ALG,
    },
    replace_videos={"C3-V701": V701_NEW, "C3-V702": V702_NEW, "C3-V703": V703_NEW},
)
