# -*- coding: utf-8 -*-
"""Media of Class 12, Chapter 3, Module 5: concept images, card videos, question videos, diagram decisions."""
from dsl import video, concept_image

SOLVED = "Solved examples and problem-solving methods"
PROOF = "Mathematical derivations and proofs"
CONCEPT = "Concept explanation"

PALETTE_NOTE = (r" White background, 16:9, ink $\#2B2B2B$ for all numbers, brackets and text unless a colour is named.")

# =========================================================================================== concept images
I_HOOK = concept_image(
    title="Two ways to write a marks table",
    description=r"Two marks tables side by side: $A$ with one row for each of two students and $B$ with one row for each of three subjects. The number $41$ is ringed in $A$ only, and an open question mark stands between the tables.",
    spec=r"Left half: a bracketed matrix named A. Column headings above it from left to right: Maths, Physics, Chemistry. Row headings at its left from top to bottom: Riya, Sam. Row 1: $45$, $38$, $41$. Row 2: $36$, $44$, $39$. Draw a ring in focus colour $\#CC79A7$ round the $41$. Right half: a bracketed matrix named B. Column headings above it: Riya, Sam. Row headings at its left: Maths, Physics, Chemistry. Row 1: $45$, $36$. Row 2: $38$, $44$. Row 3: $41$, $39$. Nothing in B is ringed or coloured. In the gap between the two matrices draw one large question mark in construction grey $\#6B7280$." + PALETTE_NOTE,
    labels=["A", "B", "Riya", "Sam", "Maths", "Physics", "Chemistry", "45", "38", "41", "36", "44", "39", "?"],
    context=r"$A = \begin{bmatrix}45 & 38 & 41\\36 & 44 & 39\end{bmatrix}$ is $2 \times 3$ and $B = \begin{bmatrix}45 & 36\\38 & 44\\41 & 39\end{bmatrix}$ is $3 \times 2$, with $B = A'$. The picture must not say where $41$ sits in $B$ or whether the matrices are equal.",
    alt="One set of marks written with students as rows and again with subjects as rows.",
    checks=[r"$A$ has exactly 2 rows and 3 columns; $B$ has exactly 3 rows and 2 columns.",
            r"Only the $41$ in $A$ is ringed."],
    must_not_show=["any ring, colour or arrow on an entry of B", "the orders of the two matrices", "an equals or not equals sign between A and B"])

I_EXPLORE_T = concept_image(
    title="The task: write each row as a column",
    description=r"A $3 \times 2$ matrix with every entry tagged by its position, the instruction for turning rows into columns, and an empty box for the matrix the student has to build.",
    spec=r"Left: a large bracketed matrix named A with the order $3 \times 2$ written under it. It shows position names as its entries: row 1 is $a_{11}$, $a_{12}$; row 2 is $a_{21}$, $a_{22}$; row 3 is $a_{31}$, $a_{32}$. Put a rounded box round each row: row 1 in blue $\#0072B2$ with a solid line, row 2 in orange $\#E69F00$ with a dashed line, row 3 in focus colour $\#CC79A7$ with a dotted line. Middle: three lines of text one below the other: row 1 $\rightarrow$ column 1, row 2 $\rightarrow$ column 2, and so on. Right: one large dashed square in construction grey $\#6B7280$ with the words new matrix above it and a single question mark in its centre. The square has no grid lines, no cells and no brackets. Along the bottom, three short questions in a row: Order?, Where does $a_{32}$ go?, Do it twice?" + PALETTE_NOTE,
    labels=["A", "3 × 2", "a₁₁", "a₁₂", "a₂₁", "a₂₂", "a₃₁", "a₃₂", "row 1 → column 1", "row 2 → column 2", "and so on",
            "new matrix", "?", "Order?", "Where does a₃₂ go?", "Do it twice?"],
    context=r"The new matrix is $A'$, of order $2 \times 3$, with $a_{32}$ in row $2$, column $3$; doing it twice returns $A$. None of this may appear.",
    alt="A three by two matrix with tagged positions, the instruction to turn rows into columns and an empty box for the result.",
    checks=[r"The left matrix has 3 rows and 2 columns with the six position names in the usual places.",
            "The box on the right is completely empty apart from one question mark."],
    must_not_show=["any grid, cell or bracket inside the box on the right", "the order of the new matrix", "the new position of any entry"])

I_DEF_T = concept_image(
    title="Rows become columns",
    description=r"On the left the $3 \times 2$ matrix with rows $(3, 5)$, $(\sqrt{3}, 1)$ and $(0, -\frac{1}{5})$; on the right its transpose, the $2 \times 3$ matrix with rows $(3, \sqrt{3}, 0)$ and $(5, 1, -\frac{1}{5})$. Each row on the left is matched with the column on the right that holds the same numbers.",
    spec=r"Two bracketed matrices side by side with a wide gap. Left: name A above, order $3 \times 2$ underneath, row 1 is $3$, $5$; row 2 is $\sqrt{3}$, $1$; row 3 is $0$, $-\frac{1}{5}$ (draw this fraction as one short piece of text with a true minus sign, U+2212). Right: name $A'$ above, order $2 \times 3$ underneath, row 1 is $3$, $\sqrt{3}$, $0$; row 2 is $5$, $1$, $-\frac{1}{5}$. Outline row 1, row 2, row 3 of the left matrix in turn with a solid blue $\#0072B2$ box, a dashed orange $\#E69F00$ box and a dotted focus $\#CC79A7$ box, labelled row 1, row 2, row 3. Outline column 1, column 2, column 3 of the right matrix with the same colour and line style, labelled column 1, column 2, column 3 underneath the boxes. Draw one arrow in the same colour from each left row to its right column; the arrows must not cross any number." + PALETTE_NOTE,
    labels=["A", "A′", "3 × 2", "2 × 3", "3", "5", "√3", "1", "0", "−1/5", "row 1", "row 2", "row 3",
            "column 1", "column 2", "column 3"],
    context=r"$\begin{bmatrix}3 & 5\\\sqrt{3} & 1\\0 & -\frac{1}{5}\end{bmatrix}' = \begin{bmatrix}3 & \sqrt{3} & 0\\5 & 1 & -\frac{1}{5}\end{bmatrix}$, so $(A')_{ij} = a_{ji}$ and the order $3 \times 2$ becomes $2 \times 3$.",
    alt="Row one, two and three of a three by two matrix become column one, two and three of its two by three transpose.",
    checks=[r"Left matrix rows are $(3, 5)$, $(\sqrt{3}, 1)$, $(0, -\frac{1}{5})$.",
            r"Right matrix rows are $(3, \sqrt{3}, 0)$ and $(5, 1, -\frac{1}{5})$.",
            "Each arrow joins row k on the left to column k on the right."],
    must_not_show=["any other entries or a fourth row or column"])

I_PROP_T = concept_image(
    title="Add then transpose, or transpose then add",
    description=r"Two routes from the same pair of $2 \times 3$ matrices. The upper route adds and then transposes, the lower route transposes and then adds, and both end at the same $3 \times 2$ matrix.",
    spec=r"At the far left, one above the other, the bracketed matrices A with rows $(1, 2, 0)$, $(3, 1, 4)$ and B with rows $(2, 0, 5)$, $(1, 3, 1)$. Upper route, left to right: an arrow labelled add leading to the matrix A + B with rows $(3, 2, 5)$, $(4, 4, 5)$, then an arrow labelled transpose. Lower route, left to right: an arrow labelled transpose leading to the matrix $A'$ with rows $(1, 3)$, $(2, 1)$, $(0, 4)$ and the matrix $B'$ with rows $(2, 1)$, $(0, 3)$, $(5, 1)$, then an arrow labelled add. Both routes end at one single matrix at the far right with rows $(3, 4)$, $(2, 4)$, $(5, 5)$, outlined in answer green $\#009E73$, with the words same matrix under it and the names $(A + B)'$ above it and $A' + B'$ below the words. Upper route arrows blue $\#0072B2$, lower route arrows orange $\#E69F00$. Along the bottom edge write in one line: $(A')' = A$, then $(kA)' = kA'$, then $(A + B)' = A' + B'$." + PALETTE_NOTE,
    labels=["A", "B", "A + B", "A′", "B′", "(A + B)′", "A′ + B′", "add", "transpose", "same matrix", "(A′)′ = A",
            "(kA)′ = kA′", "(A + B)′ = A′ + B′", "0", "1", "2", "3", "4", "5"],
    context=r"$A + B = \begin{bmatrix}3 & 2 & 5\\4 & 4 & 5\end{bmatrix}$, $(A+B)' = \begin{bmatrix}3 & 4\\2 & 4\\5 & 5\end{bmatrix}$ and $\begin{bmatrix}1 & 3\\2 & 1\\0 & 4\end{bmatrix} + \begin{bmatrix}2 & 1\\0 & 3\\5 & 1\end{bmatrix} = \begin{bmatrix}3 & 4\\2 & 4\\5 & 5\end{bmatrix}$.",
    alt="Adding then transposing and transposing then adding give the same three by two matrix.",
    checks=[r"$A + B$ is the entry by entry sum of $A$ and $B$.", r"The final matrix is the transpose of $A + B$ and also $A' + B'$.",
            "Both routes end at the same single matrix."],
    must_not_show=["a second, different final matrix", "any product of A and B"])

I_PROD_T = concept_image(
    title="The same three pairs make both entries",
    description=r"One entry of $AB$ is followed into $(AB)'$ and rebuilt from row $2$ of $B'$ and column $1$ of $A'$, using the same three pairs of numbers.",
    spec=r"Two horizontal bands. Upper band: bracketed matrix A with rows $(1, 2, 3)$, $(0, 1, 4)$, times bracketed matrix B with rows $(2, 1)$, $(3, 0)$, $(1, 5)$, equals bracketed matrix AB with rows $(11, 16)$, $(7, 20)$. Highlight row 1 of A in blue $\#0072B2$, column 2 of B in orange $\#E69F00$ and the entry $16$ of AB in answer green $\#009E73$. Under the band write: $1 \times 1 + 2 \times 0 + 3 \times 5 = 16$. Lower band: bracketed matrix $B'$ with rows $(2, 3, 1)$, $(1, 0, 5)$, times bracketed matrix $A'$ with rows $(1, 0)$, $(2, 1)$, $(3, 4)$, equals bracketed matrix $(AB)'$ with rows $(11, 7)$, $(16, 20)$. Highlight row 2 of $B'$ in orange, column 1 of $A'$ in blue and the entry $16$ in row 2, column 1 of $(AB)'$ in green. Under the band write: $1 \times 1 + 0 \times 2 + 5 \times 3 = 16$. A grey $\#6B7280$ curved arrow runs from the green $16$ of the upper band to the green $16$ of the lower band." + PALETTE_NOTE,
    labels=["A", "B", "AB", "B′", "A′", "(AB)′", "×", "=", "0", "1", "2", "3", "4", "5", "7", "11", "16", "20",
            "1×1 + 2×0 + 3×5 = 16", "1×1 + 0×2 + 5×3 = 16"],
    context=r"$AB = \begin{bmatrix}11 & 16\\7 & 20\end{bmatrix}$, $(AB)' = \begin{bmatrix}11 & 7\\16 & 20\end{bmatrix}$ and $B'A' = \begin{bmatrix}2 & 3 & 1\\1 & 0 & 5\end{bmatrix}\begin{bmatrix}1 & 0\\2 & 1\\3 & 4\end{bmatrix} = \begin{bmatrix}11 & 7\\16 & 20\end{bmatrix}$. Row $1$ of $A$ with column $2$ of $B$ is $1 + 0 + 15 = 16$.",
    alt="Row one of A with column two of B gives sixteen, and row two of B transpose with column one of A transpose gives the same sixteen.",
    checks=[r"$AB$ has rows $(11, 16)$ and $(7, 20)$.", r"$(AB)'$ has rows $(11, 7)$ and $(16, 20)$ and equals $B'A'$.",
            "The highlighted row and column in each band produce the highlighted entry."],
    must_not_show=[r"a product written as $A'B'$"])

I_DEF_S = concept_image(
    title="Mirror across the main diagonal",
    description=r"Two $3 \times 3$ matrices. The first, labelled symmetric, has equal mirror entries. The second, labelled skew symmetric, has mirror entries of opposite sign and zeros on the diagonal.",
    spec=r"Two bracketed $3 \times 3$ matrices side by side. Left, titled symmetric: rows $(2, 4, -3)$, $(4, 1, 6)$, $(-3, 6, 5)$. Right, titled skew symmetric: rows $(0, 2, -5)$, $(-2, 0, 3)$, $(5, -3, 0)$. Write every minus sign as U+2212. Draw a dashed construction grey $\#6B7280$ line along each main diagonal from top left to bottom right. In each matrix join the three mirror pairs, positions $(1,2)$ with $(2,1)$, $(1,3)$ with $(3,1)$ and $(2,3)$ with $(3,2)$, by curved double headed arrows, one colour for each pair: blue $\#0072B2$, orange $\#E69F00$, focus $\#CC79A7$. Under the left matrix write: entry (i, j) = entry (j, i). Under the right matrix write two lines: entry (i, j) = minus entry (j, i), the minus drawn as U+2212, then diagonal entries are 0." + PALETTE_NOTE,
    labels=["symmetric", "skew symmetric", "0", "1", "2", "3", "4", "5", "6", "−2", "−3", "−5",
            "entry (i, j) = entry (j, i)", "entry (i, j) = −entry (j, i)", "diagonal entries are 0"],
    context=r"$\begin{bmatrix}2 & 4 & -3\\4 & 1 & 6\\-3 & 6 & 5\end{bmatrix}$ equals its transpose; $\begin{bmatrix}0 & 2 & -5\\-2 & 0 & 3\\5 & -3 & 0\end{bmatrix}$ has transpose equal to its negative.",
    alt="In a symmetric matrix mirror entries are equal; in a skew symmetric matrix they are opposite and the diagonal is zero.",
    checks=["The first matrix equals its transpose.", "The second matrix equals the negative of its transpose.",
            "The dashed line runs along the main diagonal only."],
    must_not_show=["a line along the other diagonal"])

I_TEST_S = concept_image(
    title="Let the transpose decide the type",
    description=r"A flow chart for classifying a matrix expression $M$: find $M'$ with the transpose rules and compare it with $M$ and with $-M$.",
    spec=r"A flow chart read from top to bottom. Box 1, blue $\#0072B2$ outline: Name the expression M. Arrow down to box 2, blue outline: Find $M'$ with the transpose rules. Arrow down to diamond 1: $M' = M$? Its yes arrow goes right to a green $\#009E73$ box: symmetric. Its no arrow goes down to diamond 2: $M' = -M$? The yes arrow of diamond 2 goes right to a green box: skew symmetric. The no arrow goes down to a vermilion $\#D55E00$ box: neither. At the left side, a panel with a grey $\#6B7280$ border lists three rules one below the other: $(X + Y)' = X' + Y'$, $(kX)' = kX'$, $(XY)' = Y'X'$. A small note at the bottom right: M = O passes both tests." + PALETTE_NOTE,
    labels=["Name the expression M", "Find M′ with the transpose rules", "M′ = M?", "M′ = −M?", "yes", "no",
            "symmetric", "skew symmetric", "neither", "(X + Y)′ = X′ + Y′", "(kX)′ = kX′", "(XY)′ = Y′X′",
            "M = O passes both tests"],
    context=r"$M$ is symmetric when $M' = M$ and skew symmetric when $M' = -M$. Both hold only when $M = -M$, that is $M = O$ (square).",
    alt="Flow chart: compare the transpose of an expression with the expression and with its negative.",
    checks=[r"The yes branch of $M' = M$ leads to symmetric and the yes branch of $M' = -M$ leads to skew symmetric.",
            "The rule for a product shows the factors in reverse order."],
    must_not_show=["any particular expression such as A times A transpose"])

I_EXPLORE_S = concept_image(
    title="The puzzle: one matrix, two special pieces",
    description=r"The matrix $A$ on the left of an equals sign and two empty grids $P$ and $Q$ to be filled, one symmetric and one skew symmetric, with one mirror pair marked in all three.",
    spec=r"In one row from left to right: bracketed matrix A with rows $(2, 7)$, $(1, 4)$; an equals sign; a bracketed $2 \times 2$ grid named P with four question marks; a plus sign; a bracketed $2 \times 2$ grid named Q with four question marks. Under P write symmetric and, below it, $P' = P$. Under Q write skew symmetric and, below it, $Q' = -Q$. In A shade the two off diagonal places, holding $7$ and $1$, in focus colour $\#CC79A7$, and shade the same two places in P and in Q. Join the two shaded places of each matrix with a thin grey $\#6B7280$ curved line." + PALETTE_NOTE,
    labels=["A", "P", "Q", "2", "7", "1", "4", "?", "=", "+", "symmetric", "skew symmetric", "P′ = P", "Q′ = −Q"],
    context=r"The only solution is $P = \begin{bmatrix}2 & 4\\4 & 4\end{bmatrix}$ and $Q = \begin{bmatrix}0 & 3\\-3 & 0\end{bmatrix}$. No entry of $P$ or $Q$ may be shown.",
    alt="The matrix A is to be written as an unknown symmetric matrix plus an unknown skew symmetric matrix.",
    checks=["All eight places of P and Q show a question mark.", r"$A$ has rows $(2, 7)$ and $(1, 4)$."],
    must_not_show=["any number or zero inside P or Q", "the formula with halves"])

I_THM1 = concept_image(
    title="One mirror pair in the sum and in the difference",
    description=r"A $3 \times 3$ matrix $A$, with $A + A'$ and $A - A'$ below it. One mirror pair is followed: it becomes two equal numbers in the sum and two opposite numbers in the difference.",
    spec=r"Top centre: bracketed matrix A with rows $(1, 8, 2)$, $(2, 5, 6)$, $(4, 0, 3)$. Shade the entry $8$ (row 1, column 2) blue $\#0072B2$ and the entry $2$ in row 2, column 1 orange $\#E69F00$. Two arrows go down, one to the left and one to the right. Lower left: bracketed matrix $A + A'$ with rows $(2, 10, 6)$, $(10, 10, 6)$, $(6, 6, 6)$, with the two $10$ entries in row 1 column 2 and row 2 column 1 shaded green $\#009E73$; under it write $8 + 2 = 2 + 8$ and then symmetric. Lower right: bracketed matrix $A - A'$ with rows $(0, 6, -2)$, $(-6, 0, 6)$, $(2, -6, 0)$, with $6$ in row 1 column 2 and $-6$ in row 2 column 1 shaded green and vermilion $\#D55E00$; under it write $8 - 2 = -(2 - 8)$ and then skew symmetric. A dashed grey $\#6B7280$ line runs along the main diagonal of each of the two lower matrices." + PALETTE_NOTE,
    labels=["A", "A + A′", "A − A′", "0", "1", "2", "3", "4", "5", "6", "8", "10", "−2", "−6",
            "8 + 2 = 2 + 8", "8 − 2 = −(2 − 8)", "symmetric", "skew symmetric"],
    context=r"$A' = \begin{bmatrix}1 & 2 & 4\\8 & 5 & 0\\2 & 6 & 3\end{bmatrix}$, $A + A' = \begin{bmatrix}2 & 10 & 6\\10 & 10 & 6\\6 & 6 & 6\end{bmatrix}$ and $A - A' = \begin{bmatrix}0 & 6 & -2\\-6 & 0 & 6\\2 & -6 & 0\end{bmatrix}$.",
    alt="A mirror pair of a matrix gives equal entries in A plus its transpose and opposite entries in A minus its transpose.",
    checks=[r"$A + A'$ equals its transpose.", r"$A - A'$ equals the negative of its transpose and has a zero diagonal."],
    must_not_show=["a factor of one half"])

I_THM2 = concept_image(
    title="Halve the sum and halve the difference",
    description=r"A flow from a $2 \times 2$ matrix $A$ to its symmetric part $P$ and skew symmetric part $Q$, and back to $A$ as $P + Q$.",
    spec=r"Left: bracketed matrix A with rows $(3, 9)$, $(1, 5)$. Two arrows split to the right. Upper arrow labelled $\frac{1}{2}(A + A')$, blue $\#0072B2$, leads to bracketed matrix P with rows $(3, 5)$, $(5, 5)$ and the word symmetric. Lower arrow labelled $\frac{1}{2}(A - A')$, orange $\#E69F00$, leads to bracketed matrix Q with rows $(0, 4)$, $(-4, 0)$ and the word skew symmetric. The two branches join again at the right in a single line: P + Q = followed by a bracketed matrix with rows $(3, 9)$, $(1, 5)$ outlined in green $\#009E73$ and the name A under it." + PALETTE_NOTE,
    labels=["A", "P", "Q", "½(A + A′)", "½(A − A′)", "symmetric", "skew symmetric", "P + Q =", "0", "1", "3", "4", "5", "9", "−4"],
    context=r"$\frac{1}{2}(A + A') = \frac{1}{2}\begin{bmatrix}6 & 10\\10 & 10\end{bmatrix} = \begin{bmatrix}3 & 5\\5 & 5\end{bmatrix}$ and $\frac{1}{2}(A - A') = \frac{1}{2}\begin{bmatrix}0 & 8\\-8 & 0\end{bmatrix} = \begin{bmatrix}0 & 4\\-4 & 0\end{bmatrix}$.",
    alt="The matrix A splits into half of A plus its transpose and half of A minus its transpose, which add back to A.",
    checks=[r"$P' = P$.", r"$Q' = -Q$.", r"$P + Q$ has rows $(3, 9)$ and $(1, 5)$."],
    must_not_show=["any third part"])

I_REFLECT = concept_image(
    title="Transpose and symmetry on one map",
    description="A concept map joining the transpose, its four properties, the two special types of square matrix and the splitting formula.",
    spec=r"Centre top: a blue $\#0072B2$ box: Transpose $A'$: rows become columns. A line to the left leads to a box listing four lines: $(A')' = A$, $(kA)' = kA'$, $(A + B)' = A' + B'$, $(AB)' = B'A'$. Two lines downward from the centre box lead to an orange $\#E69F00$ box: symmetric: $A' = A$, and a focus $\#CC79A7$ box: skew symmetric: $A' = -A$, with the small line zero diagonal under it. Lines from both of these boxes meet in a green $\#009E73$ box at the bottom: for square A: $A = \frac{1}{2}(A + A') + \frac{1}{2}(A - A')$." + PALETTE_NOTE,
    labels=["Transpose A′: rows become columns", "(A′)′ = A", "(kA)′ = kA′", "(A + B)′ = A′ + B′", "(AB)′ = B′A′",
            "symmetric: A′ = A", "skew symmetric: A′ = −A", "zero diagonal", "for square A: A = ½(A + A′) + ½(A − A′)"],
    context=r"The results of sections on the transpose and on symmetric and skew symmetric matrices; the split holds for square matrices only.",
    alt="Concept map of the transpose, its properties, symmetric and skew symmetric matrices and the split of a square matrix.",
    checks=["The product property shows the factors reversed.", "The splitting formula is marked for square matrices."],
    must_not_show=[r"the rule $(AB)' = A'B'$"])

# =========================================================================================== card videos
V521 = video(
    vid="C3-V521", title="One set of marks, two layouts", concept="Two layouts of one table of data", pages="61",
    objective="Notice that one table of data can be laid out in two ways and ask how the two layouts are connected.",
    category="Chapter introduction and mathematical motivation",
    scenes=[
        ("0:00-0:40", r"A teacher writes down the marks of two students, Riya and Sam, in Maths, Physics and Chemistry. She gives each student a row.",
         r"$A = \begin{bmatrix}45 & 38 & 41\\36 & 44 & 39\end{bmatrix}$ written in ink, with student names at the rows and subjects over the columns."),
        ("0:40-1:20", r"A second teacher records the very same marks, but she gives each subject a row. Her table looks as if the first one has been turned.",
         r"$B = \begin{bmatrix}45 & 36\\38 & 44\\41 & 39\end{bmatrix}$ appears beside $A$ with its headings; nothing in it is highlighted."),
        ("1:20-2:00", r"Look at the number $41$ in the first table. Where would you look for it in the second one? And would you call the two matrices equal? Write down your answers, and test them as you work through the next cards.",
         r"$41$ ringed in $A$ only; two open questions written beside $B$."),
    ],
    equations=[r"$A = \begin{bmatrix}45 & 38 & 41\\36 & 44 & 39\end{bmatrix}$", r"$B = \begin{bmatrix}45 & 36\\38 & 44\\41 & 39\end{bmatrix}$"],
    examples=["none: concept only"],
    pauses=[("1:20", r"In the table $A$, whose mark in which subject is the number $41$?", r"Riya's mark in Chemistry.")],
    takeaway="The same data can have the students along the rows or along the columns, so we need a precise way to describe that change.",
    minutes=2,
    post_check=[(r"In $A = \begin{bmatrix}45 & 38 & 41\\36 & 44 & 39\end{bmatrix}$, which entry is in row $2$, column $2$?", r"$44$"),
                (r"A table has one row for each of $4$ students and one column for each of $2$ subjects. What is its order?", r"$4 \times 2$")],
    summary="Two teachers record one set of marks in two layouts. The student reads an entry and is left to predict how the two layouts are related.")

V522 = video(
    vid="C3-V522", title="Addresses of entries and the row to column task", concept="Position of an entry before an exploration",
    pages="61",
    objective="Read the position of an entry and set up the task of writing the rows of a matrix as columns.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:45", r"Every entry of a matrix has an address: first the row, then the column. For $a_{21}$ we go to row $2$ and then to column $1$.",
         r"$A = \begin{bmatrix}7 & 2\\-3 & 5\\0 & 9\end{bmatrix}$ with each place tagged $a_{ij}$; a pointer moves along row $2$ and stops at column $1$."),
        ("0:45-1:30", r"In this exploration you move numbers from old addresses to new ones, with one instruction: write row $1$ as column $1$, row $2$ as column $2$, and so on. A row is read from left to right, and a column is written from top to bottom.",
         r"A horizontal strip marked 'row, read across' and a vertical strip marked 'column, write down'. No new matrix is drawn."),
        ("1:30-2:00", r"Before you move anything, write your predictions: the order of the new matrix, the new address of $a_{32}$, and what a second round would do. Then build it and compare.",
         r"A record sheet with three blank lines: order of the new matrix, new address of $a_{32}$, after doing it twice."),
    ],
    equations=[r"$A = [a_{ij}]$: first subscript row, second subscript column"],
    examples=["none: concept only"],
    pauses=[("1:30", r"In the matrix $A$ on screen, which number is $a_{32}$?", r"$9$, in row $3$ and column $2$.")],
    takeaway="Record the old address and the new address of every entry, and compare them with your predictions.",
    minutes=2,
    post_check=[(r"In $\begin{bmatrix}7 & 2\\-3 & 5\\0 & 9\end{bmatrix}$, what is $a_{21}$?", r"$-3$"),
                (r"In the symbol $a_{ij}$, does $i$ name the row or the column?", "The row")],
    summary="The video recalls how the position of an entry is read and sets up the exploration without giving its results. The student writes predictions before using the tool.")

V523 = video(
    vid="C3-V523", title="What the transpose of a matrix is", concept="Definition and notation of the transpose", pages="61",
    objective="Write the transpose of a matrix with its order and read the entry rule for it.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:40", r"In the exploration you turned rows into columns. The matrix obtained this way is called the transpose of $A$, written $A'$ or $A^{T}$.",
         r"$A = \begin{bmatrix}3 & 5\\\sqrt{3} & 1\\0 & -\frac{1}{5}\end{bmatrix}$ with the order $3 \times 2$ underneath."),
        ("0:40-1:40", r"Build it one row at a time. Row $1$ of $A$ is written downwards as column $1$. Row $2$ becomes column $2$, and row $3$ becomes column $3$.",
         r"$A' = \begin{bmatrix}3 & \sqrt{3} & 0\\5 & 1 & -\frac{1}{5}\end{bmatrix}$ filled column by column; order $2 \times 3$."),
        ("1:40-2:30", r"In symbols, the entry in row $i$, column $j$ of $A'$ is $a_{ji}$. The two subscripts exchange places, so an $m \times n$ matrix becomes $n \times m$.",
         r"$A = [a_{ij}]_{m \times n}$ and $A' = [a_{ji}]_{n \times m}$; an arrow takes $a_{12} = 5$ to row $2$, column $1$."),
        ("2:30-3:00", r"In a square matrix the diagonal entries stay put, while the others change places across the diagonal. So $A'$ is usually a different matrix from $A$.",
         r"$\begin{bmatrix}1 & 2\\3 & 4\end{bmatrix}' = \begin{bmatrix}1 & 3\\2 & 4\end{bmatrix}$ with $1$ and $4$ ringed."),
    ],
    equations=[r"$A' = [a_{ji}]_{n \times m}$ when $A = [a_{ij}]_{m \times n}$"],
    examples=["none: concept only"],
    pauses=[("1:40", r"Where in $A'$ does the entry $-\frac{1}{5}$ of $A$ sit?", r"It is in row $3$, column $2$ of $A$, so it is in row $2$, column $3$ of $A'$.")],
    takeaway=r"The rows of $A$ are the columns of $A'$: the entry $(i, j)$ of $A'$ is $a_{ji}$, and the order $m \times n$ becomes $n \times m$.",
    minutes=3,
    post_check=[(r"Write the transpose of $\begin{bmatrix}6 & -1\\2 & 0\end{bmatrix}$.", r"$\begin{bmatrix}6 & 2\\-1 & 0\end{bmatrix}$"),
                (r"What is the order of the transpose of a $1 \times 4$ matrix?", r"$4 \times 1$")],
    summary=r"The transpose is defined and a $3 \times 2$ matrix is turned into its $2 \times 3$ transpose row by row. The entry rule and the behaviour of the diagonal are shown.")

V524 = video(
    vid="C3-V524", title="Why three transpose rules always hold", concept="Properties of the transpose for a matrix, a multiple and a sum",
    pages="61 to 62",
    objective=r"Justify $(A')' = A$, $(kA)' = kA'$ and $(A+B)' = A' + B'$ by following one entry.",
    category=PROOF,
    scenes=[
        ("0:00-0:50", r"Transpose a matrix, then transpose the answer. The order goes $m \times n$, then $n \times m$, then $m \times n$ again, and every entry swaps its subscripts twice, so it returns home.",
         r"$A = \begin{bmatrix}1 & 2 & 0\\3 & 1 & 4\end{bmatrix}$, $A' = \begin{bmatrix}1 & 3\\2 & 1\\0 & 4\end{bmatrix}$, then $(A')' = A$."),
        ("0:50-1:50", r"Now a constant factor. The entry $(i, j)$ of $(kA)'$ is $k a_{ji}$, and that is $k$ times the entry of $A'$ in the same place. Here is the check with $k = 3$.",
         r"$(3A)' = \begin{bmatrix}3 & 9\\6 & 3\\0 & 12\end{bmatrix} = 3A'$."),
        ("1:50-3:10", r"For a sum, $A$ and $B$ must have the same order. The entry $(i, j)$ of $(A+B)'$ is $a_{ji} + b_{ji}$: one entry of $A'$ plus the matching entry of $B'$.",
         r"$B = \begin{bmatrix}2 & 0 & 5\\1 & 3 & 1\end{bmatrix}$, $A + B = \begin{bmatrix}3 & 2 & 5\\4 & 4 & 5\end{bmatrix}$, $(A+B)' = \begin{bmatrix}3 & 4\\2 & 4\\5 & 5\end{bmatrix} = A' + B'$."),
        ("3:10-4:00", r"Since $A - B = A + (-1)B$, the last two rules together give the difference rule. The transpose of a product behaves differently, and it has its own card.",
         r"$(A-B)' = A' + (-1)B' = A' - B'$."),
    ],
    equations=[r"$(A')' = A$", r"$(kA)' = kA'$", r"$(A+B)' = A' + B'$"],
    examples=["none: concept only"],
    pauses=[("1:50", r"With $B = \begin{bmatrix}2 & 0 & 5\\1 & 3 & 1\end{bmatrix}$ and $A$ as on screen, what is the entry in row $2$, column $1$ of $(A+B)'$?", r"It is $a_{12} + b_{12} = 2 + 0 = 2$.")],
    takeaway="Each of the three rules holds because the two sides have the same order and the same number in every place.",
    minutes=4,
    post_check=[(r"If $A' = \begin{bmatrix}1 & 4\\-2 & 0\end{bmatrix}$, what is $(5A)'$?", r"$\begin{bmatrix}5 & 20\\-10 & 0\end{bmatrix}$"),
                (r"Simplify $((P')')'$ for a matrix $P$.", r"$P'$"),
                (r"If $A$ and $B$ have the same order, write $(2A - B)'$ using $A'$ and $B'$.", r"$2A' - B'$")],
    summary="The rules for a double transpose, a constant multiple and a sum are justified entry by entry and checked on small matrices. The difference rule follows from them.")

V501_NEW = video(
    vid="C3-V501", title="Why the transpose of a product reverses the order", concept="The reversal law for the transpose of a product",
    pages="61 to 63",
    objective="Explain why the transpose of a product reverses the order of the factors.",
    category=PROOF,
    scenes=[
        ("0:00-0:50", r"A sum can be transposed term by term. For a product it is tempting to write $A'B'$. Let us test that guess with orders alone. Take $A$ of order $4 \times 2$ and $B$ of order $2 \times 3$.",
         r"$A_{4 \times 2} B_{2 \times 3}$: $AB$ is $4 \times 3$, so $(AB)'$ is $3 \times 4$."),
        ("0:50-1:40", r"$A'B'$ asks for a $2 \times 4$ matrix times a $3 \times 2$ matrix, which does not exist. $B'A'$ is $3 \times 2$ times $2 \times 4$, and that gives $3 \times 4$, the order we need.",
         r"Orders written under each factor; $A'B'$ crossed out, $B'A'$ marked $3 \times 4$."),
        ("1:40-3:00", r"Orders are only a hint, so follow one entry. Row $1$ of this $A$ with column $2$ of this $B$ gives $16$. In $(AB)'$ that $16$ moves to row $2$, column $1$.",
         r"$A = \begin{bmatrix}1 & 2 & 3\\0 & 1 & 4\end{bmatrix}$, $B = \begin{bmatrix}2 & 1\\3 & 0\\1 & 5\end{bmatrix}$, $AB = \begin{bmatrix}11 & 16\\7 & 20\end{bmatrix}$, $(AB)' = \begin{bmatrix}11 & 7\\16 & 20\end{bmatrix}$."),
        ("3:00-3:50", r"Now look at row $2$, column $1$ of $B'A'$. Row $2$ of $B'$ is column $2$ of $B$, and column $1$ of $A'$ is row $1$ of $A$. The same three pairs are multiplied, so we get $16$ again.",
         r"$B' = \begin{bmatrix}2 & 3 & 1\\1 & 0 & 5\end{bmatrix}$, $A' = \begin{bmatrix}1 & 0\\2 & 1\\3 & 4\end{bmatrix}$; $1 \cdot 1 + 0 \cdot 2 + 5 \cdot 3 = 16$."),
        ("3:50-5:00", r"The same happens in every place. One side adds the products $a_{ij} b_{jk}$ and the other adds $b_{jk} a_{ij}$, and numbers commute. So $(AB)' = B'A'$. Applying the law twice handles three factors.",
         r"$\sum_{j} a_{ij} b_{jk} = \sum_{j} b_{jk} a_{ij}$; boxed $(AB)' = B'A'$ and $(ABC)' = C'B'A'$."),
    ],
    equations=[r"$(AB)' = B'A'$", r"$(ABC)' = C'B'A'$", r"$\sum_{j} a_{ij} b_{jk} = \sum_{j} b_{jk} a_{ij}$"],
    examples=["none: concept only"],
    pauses=[("0:50", r"$A$ is $4 \times 2$ and $B$ is $2 \times 3$. Which of $A'B'$ and $B'A'$ is defined, and with what order?", r"$A'B'$ is not defined; $B'A'$ is $3 \times 4$."),
            ("3:00", r"Which row of $B'$ and which column of $A'$ make the entry in row $2$, column $1$ of $B'A'$?", r"Row $2$ of $B'$ and column $1$ of $A'$.")],
    takeaway=r"$(AB)' = B'A'$: transpose each factor and reverse the order.", minutes=5,
    post_check=[(r"$P$ is $5 \times 2$ and $Q$ is $2 \times 3$. What is the order of $(PQ)'$?", r"$3 \times 5$"),
                (r"Write $(PQR)'$ using $P'$, $Q'$ and $R'$.", r"$R'Q'P'$"),
                (r"If $B'A' = \begin{bmatrix}2 & 5\\-1 & 4\end{bmatrix}$, what is $AB$?", r"$\begin{bmatrix}2 & -1\\5 & 4\end{bmatrix}$")],
    summary="Orders show that the factors cannot keep their places, and one entry is then followed through both sides. The general sum of products proves the reversal law.")

V525 = video(
    vid="C3-V525", title="Matrices that mirror themselves", concept="Symmetric and skew symmetric matrices and their diagonals",
    pages="63 to 64",
    objective="Recognise symmetric and skew symmetric matrices and show why a skew symmetric matrix has a zero diagonal.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", r"Take a square matrix and transpose it. Sometimes nothing at all changes. A square matrix with $A' = A$ is called symmetric.",
         r"$A = \begin{bmatrix}\sqrt{3} & 2 & 3\\2 & -1.5 & -1\\3 & -1 & 1\end{bmatrix}$ with $A' = A$ written beside it."),
        ("0:50-1:40", r"In entries this says $a_{ij} = a_{ji}$. The main diagonal acts like a mirror: each entry above it has an equal partner below it.",
         r"A dashed diagonal; the three mirror pairs of $A$ joined in three styles."),
        ("1:40-2:30", r"The second special case is $A' = -A$. Such a matrix is called skew symmetric: each entry is the negative of its mirror partner.",
         r"$B = \begin{bmatrix}0 & e & f\\-e & 0 & g\\-f & -g & 0\end{bmatrix}$ and $B' = -B$."),
        ("2:30-3:20", r"What about the diagonal? An entry $a_{ii}$ is its own mirror partner, so it must equal its own negative. The only such number is zero.",
         r"$a_{ii} = -a_{ii}$, so $2a_{ii} = 0$ and $a_{ii} = 0$."),
        ("3:20-4:00", r"Two warnings. Only a square matrix can be of either type, because $A'$ must have the order of $A$. And a zero diagonal on its own proves nothing: the mirror entries must also be opposite.",
         r"$C = \begin{bmatrix}0 & 3\\2 & 0\end{bmatrix}$ and $C' = \begin{bmatrix}0 & 2\\3 & 0\end{bmatrix}$: neither $C$ nor $-C$."),
    ],
    equations=[r"$A' = A$", r"$A' = -A$", r"$a_{ii} = 0$ when $A' = -A$"],
    examples=["none: concept only"],
    pauses=[("2:30", r"In a skew symmetric matrix, what values can $a_{11}$ take?", r"Only $0$, because $a_{11} = -a_{11}$."),
            ("3:20", r"Is $\begin{bmatrix}0 & 3\\2 & 0\end{bmatrix}$ skew symmetric?", r"No, because $3$ and $2$ are not negatives of each other.")],
    takeaway=r"Symmetric means $A' = A$; skew symmetric means $A' = -A$, which forces every diagonal entry to be $0$.",
    minutes=4,
    post_check=[(r"The matrix $\begin{bmatrix}2 & x\\-7 & 5\end{bmatrix}$ is symmetric. Find $x$.", r"$x = -7$"),
                (r"The matrix $\begin{bmatrix}0 & y\\9 & 0\end{bmatrix}$ is skew symmetric. Find $y$.", r"$y = -9$"),
                (r"Can a $2 \times 3$ matrix be symmetric?", "No, only a square matrix can")],
    summary="Symmetric and skew symmetric matrices are defined and seen as mirror patterns about the main diagonal. The zero diagonal of a skew symmetric matrix is proved.")

V526 = video(
    vid="C3-V526", title="Classifying an expression without its entries", concept="Testing a matrix expression by finding its transpose",
    pages="63 to 64",
    objective="Classify a power of a skew symmetric matrix by finding its transpose.",
    category=PROOF,
    scenes=[
        ("0:00-0:45", r"Suppose all you know about a square matrix $A$ is that $A' = -A$. Is $A^2$ symmetric, skew symmetric, or neither? No entries are given, but we can still take a transpose.",
         r"$M = A^2$; the aim: compare $M'$ with $M$ and with $-M$."),
        ("0:45-1:50", r"Write $A^2$ as the product $AA$ and use the reversal law. Each factor $A'$ is then replaced by $-A$, and the two minus signs cancel. So $A^2$ is symmetric.",
         r"$(AA)' = A'A' = (-A)(-A) = A^2$."),
        ("1:50-2:30", r"The same steps answer a new question. For $A^3$ there are three factors, so three minus signs appear and one of them survives. So $A^3$ is skew symmetric.",
         r"$(A^3)' = A'A'A' = (-A)^3 = -A^3$."),
        ("2:30-3:00", r"A numerical case agrees with both results. Such a check supports the proof, but it never replaces it.",
         r"$A = \begin{bmatrix}0 & 2\\-2 & 0\end{bmatrix}$, $A^2 = \begin{bmatrix}-4 & 0\\0 & -4\end{bmatrix}$, $A^3 = \begin{bmatrix}0 & -8\\8 & 0\end{bmatrix}$."),
    ],
    equations=[r"$(A^2)' = A^2$ when $A' = -A$", r"$(A^3)' = -A^3$ when $A' = -A$"],
    examples=["none: concept only"],
    pauses=[("0:45", r"What is the first thing you would write to decide what kind of matrix $A^2$ is?", r"Its transpose, $(A^2)' = (AA)'$."),
            ("1:50", r"What is $(A^3)'$ when $A' = -A$?", r"$(-A)^3 = -A^3$")],
    takeaway=r"Name the expression $M$, find $M'$ with the transpose rules, and compare it with $M$ and with $-M$.",
    minutes=3,
    post_check=[(r"If $A' = A$, is $3A$ symmetric or skew symmetric?", "Symmetric"),
                (r"If $M' = -M$, what type of matrix is $M$?", "Skew symmetric"),
                (r"If $A' = -A$ and $B' = -B$ have the same order, what is $(A - B)'$?", r"$-(A - B)$")],
    summary="The square and the cube of a skew symmetric matrix are classified using only transpose rules. A numerical case is used as a check.")

V527 = video(
    vid="C3-V527", title="A puzzle: split one matrix into two special pieces", concept="Setting up the search for a symmetric and a skew symmetric piece",
    pages="63 to 64",
    objective="State the conditions that a symmetric and a skew symmetric piece of a given matrix must satisfy.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:20", r"Here are a matrix $A$ and its transpose. Is $A$ one of the two special types?",
         r"$A = \begin{bmatrix}2 & 7\\1 & 4\end{bmatrix}$ and $A' = \begin{bmatrix}2 & 1\\7 & 4\end{bmatrix}$ side by side."),
        ("0:20-0:50", r"It is neither: the transpose differs from $A$, and it differs from $-A$ as well. So here is the puzzle. Can we break $A$ into two pieces, one of each special type?",
         r"$-A = \begin{bmatrix}-2 & -7\\-1 & -4\end{bmatrix}$, then $A = P + Q$ with two empty grids."),
        ("0:50-1:30", r"A proposed answer must pass three tests. $P$ must be symmetric, $Q$ must be skew symmetric, and together they must give back $A$.",
         r"Three boxes to tick: $P' = P$, $Q' = -Q$, $P + Q = A$."),
        ("1:30-2:00", r"Work with one mirror pair at a time. The two entries of $P$ in that pair are tied together, and so are those of $Q$. Choose, add and test. Keep a record, and ask whether any other choice could have worked.",
         r"Empty grids $P$ and $Q$ with mirror places joined by a line; a blank record table."),
    ],
    equations=[r"$A = P + Q$ with $P' = P$ and $Q' = -Q$"],
    examples=["none: concept only"],
    pauses=[("0:20", r"Is $A = \begin{bmatrix}2 & 7\\1 & 4\end{bmatrix}$ symmetric, skew symmetric or neither?", r"Neither, since $A'$ equals neither $A$ nor $-A$.")],
    takeaway=r"A split of $A$ means $A = P + Q$ with $P' = P$ and $Q' = -Q$, and all three conditions must be tested.",
    minutes=2,
    post_check=[(r"Is $\begin{bmatrix}0 & 3\\-3 & 0\end{bmatrix}$ symmetric or skew symmetric?", "Skew symmetric"),
                (r"A student offers $P = \begin{bmatrix}1 & 5\\2 & 3\end{bmatrix}$ as a symmetric piece. Is $P$ symmetric?", r"No, because $5 \ne 2$")],
    summary="A matrix that is neither symmetric nor skew symmetric is shown, and the puzzle of splitting it is set with its three tests. No solution is given.")

V528 = video(
    vid="C3-V528", title="Proof of Theorem 1: adding and subtracting the transpose", concept="Theorem 1 on a square matrix and its transpose",
    pages="64",
    objective=r"Prove that $A + A'$ is symmetric and $A - A'$ is skew symmetric for a square matrix $A$.",
    category=PROOF,
    scenes=[
        ("0:00-0:40", r"Most square matrices are neither symmetric nor skew symmetric. Yet from any square matrix we can make one of each, by adding its transpose or by subtracting it.",
         r"$A = \begin{bmatrix}1 & 8 & 2\\2 & 5 & 6\\4 & 0 & 3\end{bmatrix}$ and $A' = \begin{bmatrix}1 & 2 & 4\\8 & 5 & 0\\2 & 6 & 3\end{bmatrix}$."),
        ("0:40-1:40", r"Follow one mirror pair. In the sum we get $8 + 2$ and $2 + 8$, which must agree. In the difference we get $8 - 2$ and $2 - 8$, which are opposites, and each diagonal entry is a number minus itself.",
         r"$A + A' = \begin{bmatrix}2 & 10 & 6\\10 & 10 & 6\\6 & 6 & 6\end{bmatrix}$, $A - A' = \begin{bmatrix}0 & 6 & -2\\-6 & 0 & 6\\2 & -6 & 0\end{bmatrix}$."),
        ("1:40-2:40", r"One example is not a proof. So name the sum $B = A + A'$ and transpose it. The sum rule gives $A' + (A')'$, the double transpose returns $A$, and the order of addition does not matter.",
         r"$B' = (A + A')' = A' + (A')' = A' + A = A + A' = B$, each step with its rule."),
        ("2:40-3:30", r"Now name the difference $C = A - A'$. The same rules give $A' - A$, which is $-C$.",
         r"$C' = (A - A')' = A' - (A')' = A' - A = -C$."),
        ("3:30-4:00", r"Notice where we needed a square matrix. If $A$ were $2 \times 3$, then $A'$ would be $3 \times 2$, and neither the sum nor the difference would exist.",
         r"A $2 \times 3$ box plus a $3 \times 2$ box, crossed out."),
    ],
    equations=[r"$(A + A')' = A + A'$", r"$(A - A')' = -(A - A')$"],
    examples=["none: concept only"],
    pauses=[("0:40", r"For this $A$, work out the entries of $A + A'$ in row $1$, column $2$ and in row $2$, column $1$.", r"Both are $10$."),
            ("2:40", r"Predict $C'$ when $C = A - A'$.", r"$C' = -C$")],
    takeaway=r"For every square matrix $A$ with real entries, $A + A'$ is symmetric and $A - A'$ is skew symmetric.",
    minutes=4,
    post_check=[(r"For $A = \begin{bmatrix}3 & 9\\4 & 1\end{bmatrix}$, write $A + A'$.", r"$\begin{bmatrix}6 & 13\\13 & 2\end{bmatrix}$"),
                (r"For $A = \begin{bmatrix}3 & 9\\4 & 1\end{bmatrix}$, write $A - A'$.", r"$\begin{bmatrix}0 & 5\\-5 & 0\end{bmatrix}$")],
    summary="A mirror pair is followed through the sum and the difference, and both statements of Theorem 1 are then proved with the transpose rules. The need for a square matrix is explained.")

V502_NEW = video(
    vid="C3-V502", title="Every square matrix splits into a symmetric and a skew symmetric part",
    concept="Theorem 2 and the splitting of a square matrix", pages="64 to 66",
    objective="Show that every square matrix is the sum of a symmetric and a skew symmetric matrix, and carry out the split.",
    category=PROOF,
    scenes=[
        ("0:00-0:40", r"Theorem 1 gave two special matrices made from a square matrix $A$: the symmetric $A + A'$ and the skew symmetric $A - A'$. What happens if we add them?",
         r"$(A + A') + (A - A') = \;?$"),
        ("0:40-1:40", r"The two copies of $A'$ cancel and we are left with $2A$. So we take half of each piece, and then the two halves add to exactly $A$.",
         r"$A = \frac{1}{2}(A+A') + \frac{1}{2}(A-A')$."),
        ("1:40-2:40", r"Halving does not spoil either type, because a constant stays outside a transpose. So every square matrix is a symmetric matrix plus a skew symmetric matrix.",
         r"$\left(\frac{1}{2}(A+A')\right)' = \frac{1}{2}(A+A')$ and $\left(\frac{1}{2}(A-A')\right)' = -\frac{1}{2}(A-A')$."),
        ("2:40-4:20", r"Try it on this matrix. Write $A'$, add and halve to get $P$. Then subtract $A'$ from $A$ and halve to get $Q$. Keep the halves as fractions.",
         r"$A = \begin{bmatrix}2 & 5 & -1\\0 & 3 & 4\\2 & 1 & 6\end{bmatrix}$, $A' = \begin{bmatrix}2 & 0 & 2\\5 & 3 & 1\\-1 & 4 & 6\end{bmatrix}$, $P = \begin{bmatrix}2 & \frac{5}{2} & \frac{1}{2}\\\frac{5}{2} & 3 & \frac{5}{2}\\\frac{1}{2} & \frac{5}{2} & 6\end{bmatrix}$, $Q = \begin{bmatrix}0 & \frac{5}{2} & -\frac{3}{2}\\-\frac{5}{2} & 0 & \frac{3}{2}\\\frac{3}{2} & -\frac{3}{2} & 0\end{bmatrix}$."),
        ("4:20-5:00", r"Always finish with three checks: $P' = P$, $Q' = -Q$, and $P + Q$ gives back the matrix you started with.",
         r"Three ticks: $P' = P$, $Q' = -Q$, $P + Q = A$."),
    ],
    equations=[r"$A = \frac{1}{2}(A+A') + \frac{1}{2}(A-A')$", r"$P = \frac{1}{2}(A+A')$, $Q = \frac{1}{2}(A-A')$"],
    examples=["none: concept only"],
    pauses=[("0:40", r"Add $A + A'$ and $A - A'$. What do you get?", r"$2A$"),
            ("3:20", r"Before $Q$ is computed for the matrix on screen, what will its diagonal be?", "Three zeros, because a skew symmetric matrix has a zero diagonal.")],
    takeaway=r"$A = P + Q$ with $P = \frac{1}{2}(A+A')$ symmetric and $Q = \frac{1}{2}(A-A')$ skew symmetric.",
    minutes=5,
    post_check=[(r"Find the symmetric part of $\begin{bmatrix}5 & 8\\2 & -1\end{bmatrix}$.", r"$\begin{bmatrix}5 & 5\\5 & -1\end{bmatrix}$"),
                (r"Find the skew symmetric part of $\begin{bmatrix}5 & 8\\2 & -1\end{bmatrix}$.", r"$\begin{bmatrix}0 & 3\\-3 & 0\end{bmatrix}$")],
    summary=r"Theorem 1 is used to obtain the formula that splits any square matrix, and the two parts are shown to keep their types. A $3 \times 3$ matrix is then split and checked.")

V529 = video(
    vid="C3-V529", title="Three wrong ideas about transpose and symmetry", concept="Recap of the transpose and of symmetric matrices",
    pages="61 to 68",
    objective="Correct three common wrong ideas about the transpose and about symmetric matrices.",
    category="Concept recap and misconception correction",
    scenes=[
        ("0:00-0:40", r"Three results carry this part: the transpose turns rows into columns, a square matrix may equal its transpose or its negative, and every square matrix is a sum of one of each type.",
         r"Three lines: $A' = [a_{ji}]$; $A' = A$ or $A' = -A$; $A = \frac{1}{2}(A+A') + \frac{1}{2}(A-A')$."),
        ("0:40-1:40", r"First wrong idea: a product keeps its order when transposed. With these two matrices, $A'B'$ is not equal to $(AB)'$, while $B'A'$ is.",
         r"$A = \begin{bmatrix}1 & 2\\0 & 1\end{bmatrix}$, $B = \begin{bmatrix}3 & 0\\1 & 1\end{bmatrix}$, $(AB)' = \begin{bmatrix}5 & 1\\2 & 1\end{bmatrix} = B'A'$, but $A'B' = \begin{bmatrix}3 & 1\\6 & 3\end{bmatrix}$."),
        ("1:40-2:20", r"Second wrong idea: a product of symmetric matrices is symmetric. Both factors here mirror themselves, but their product does not.",
         r"$\begin{bmatrix}2 & 1\\1 & 0\end{bmatrix}\begin{bmatrix}1 & 0\\0 & 3\end{bmatrix} = \begin{bmatrix}2 & 3\\1 & 0\end{bmatrix}$."),
        ("2:20-3:00", r"Third wrong idea: zeros on the diagonal make a matrix skew symmetric. The mirror entries must be opposite as well, and here they are not.",
         r"$\begin{bmatrix}0 & 5\\2 & 0\end{bmatrix}$: $5 \ne -2$."),
    ],
    equations=[r"$(AB)' = B'A'$", r"$A = \frac{1}{2}(A+A') + \frac{1}{2}(A-A')$"],
    examples=["none: concept only"],
    pauses=[("0:40", r"Which do you expect to equal $(AB)'$ in general, $A'B'$ or $B'A'$?", r"$B'A'$"),
            ("1:40", r"Find $\begin{bmatrix}2 & 1\\1 & 0\end{bmatrix}\begin{bmatrix}1 & 0\\0 & 3\end{bmatrix}$. Is it symmetric?", r"It is $\begin{bmatrix}2 & 3\\1 & 0\end{bmatrix}$, which is not symmetric.")],
    takeaway=r"Decide the type of a matrix by comparing $M'$ with $M$ and with $-M$, and remember that a transposed product reverses its order.",
    minutes=3,
    post_check=[(r"True or false: $(AB)' = B'A'$ whenever $AB$ is defined.", "True"),
                (r"Is $\begin{bmatrix}0 & -4\\4 & 0\end{bmatrix}$ skew symmetric?", "Yes"),
                (r"If $A$ and $B$ are symmetric of the same order, which product of $A$ and $B$ equals $(AB)'$?", r"$BA$")],
    summary="The key results are recalled and three wrong ideas are tested against counter examples. Each is replaced by the correct statement.")

# =========================================================================================== question videos
V551 = video(
    vid="C3-V551", title="Checking three transpose rules on given matrices", concept="Example 20", pages="61 to 62",
    objective="Verify the double transpose, sum and constant multiple rules for two given matrices.", category=SOLVED,
    scenes=[
        ("0:00-0:30", r"We have two $2 \times 3$ matrices and three statements to verify. Pause and try all three yourself first.",
         r"$A = \begin{bmatrix}3 & \sqrt{3} & 2\\4 & 2 & 0\end{bmatrix}$, $B = \begin{bmatrix}2 & -1 & 2\\1 & 2 & 4\end{bmatrix}$; (i) $(A')' = A$ (ii) $(A+B)' = A' + B'$ (iii) $(kB)' = kB'$."),
        ("0:30-1:20", r"For part (i), write rows as columns to get $A'$. Doing the same again sends every entry back to its first place, so we return to $A$.",
         r"$A' = \begin{bmatrix}3 & 4\\\sqrt{3} & 2\\2 & 0\end{bmatrix}$, $(A')' = \begin{bmatrix}3 & \sqrt{3} & 2\\4 & 2 & 0\end{bmatrix} = A$."),
        ("1:20-2:30", r"To verify an identity, work out each side on its own. Left side: add, then transpose. Right side: transpose each matrix, then add. Keep $\sqrt{3} - 1$ exact; a decimal would spoil the comparison.",
         r"$A + B = \begin{bmatrix}5 & \sqrt{3}-1 & 4\\5 & 4 & 4\end{bmatrix}$, $(A+B)' = \begin{bmatrix}5 & 5\\\sqrt{3}-1 & 4\\4 & 4\end{bmatrix}$; $B' = \begin{bmatrix}2 & 1\\-1 & 2\\2 & 4\end{bmatrix}$ and $A' + B'$ gives the same."),
        ("2:30-3:30", r"In part (iii), every entry of $kB$ carries the factor $k$. It still carries it after transposing, so $k$ can be taken outside, and what remains is $B'$.",
         r"$kB = \begin{bmatrix}2k & -k & 2k\\k & 2k & 4k\end{bmatrix}$, $(kB)' = \begin{bmatrix}2k & k\\-k & 2k\\2k & 4k\end{bmatrix} = k\begin{bmatrix}2 & 1\\-1 & 2\\2 & 4\end{bmatrix} = kB'$."),
        ("3:30-4:00", r"All three statements are verified. In each case the two sides were built separately and agreed in every place.",
         r"Three ticks beside (i), (ii) and (iii)."),
    ],
    equations=[r"$(A')' = A$", r"$(A+B)' = A' + B'$", r"$(kB)' = kB'$"],
    examples=["Example 20"],
    pauses=[("0:30", r"Try it yourself. How will you organise the check in part (ii)?", r"Find $(A+B)'$ and $A' + B'$ separately and compare them."),
            ("2:30", r"Before part (iii) is worked: what is the entry in row $2$, column $1$ of $(kB)'$?", r"$-k$")],
    takeaway="To verify a matrix identity, compute the left side and the right side separately and compare entry by entry.",
    minutes=4,
    post_check=[(r"If $B = \begin{bmatrix}2 & -1 & 2\\1 & 2 & 4\end{bmatrix}$, write $(3B)'$.", r"$\begin{bmatrix}6 & 3\\-3 & 6\\6 & 12\end{bmatrix}$"),
                (r"If $(A')' = \begin{bmatrix}4 & \sqrt{5}\end{bmatrix}$, what is $A$?", r"$\begin{bmatrix}4 & \sqrt{5}\end{bmatrix}$")],
    summary="Three transpose rules are verified for two given matrices by computing each side separately.")

V552 = video(
    vid="C3-V552", title="Verifying the reversal law for a column times a row", concept="Example 21", pages="63",
    objective=r"Verify $(AB)' = B'A'$ for a given column matrix and row matrix.", category=SOLVED,
    scenes=[
        ("0:00-0:30", r"Here $A$ is a column and $B$ is a row, and we must verify $(AB)' = B'A'$. Pause and try it yourself first.",
         r"$A = \begin{bmatrix}-2\\4\\5\end{bmatrix}$, $B = \begin{bmatrix}1 & 3 & -6\end{bmatrix}$."),
        ("0:30-1:30", r"Start inside the bracket. A $3 \times 1$ matrix times a $1 \times 3$ matrix is $3 \times 3$. Each row of $A$ is a single number, so each row of the product is that number times $B$.",
         r"$AB = \begin{bmatrix}-2 & -6 & 12\\4 & 12 & -24\\5 & 15 & -30\end{bmatrix}$."),
        ("1:30-2:20", r"Now turn rows into columns to get the left side. For the right side, transpose each matrix and keep $B'$ in front, because only that order matches the way rows pair with columns.",
         r"$(AB)' = \begin{bmatrix}-2 & 4 & 5\\-6 & 12 & 15\\12 & -24 & -30\end{bmatrix}$; $B' = \begin{bmatrix}1\\3\\-6\end{bmatrix}$, $A' = \begin{bmatrix}-2 & 4 & 5\end{bmatrix}$."),
        ("2:20-3:00", r"Multiply $B'$ by $A'$. Every place agrees with the left side, so the statement is verified.",
         r"$B'A' = \begin{bmatrix}-2 & 4 & 5\\-6 & 12 & 15\\12 & -24 & -30\end{bmatrix} = (AB)'$."),
    ],
    equations=[r"$(AB)' = B'A'$"],
    examples=["Example 21"],
    pauses=[("0:30", r"Try it yourself. What is the order of $AB$?", r"$3 \times 3$"),
            ("1:30", r"With $AB$ on screen, what is the first row of $(AB)'$?", r"The first column of $AB$ written across: $-2$, $4$, $5$.")],
    takeaway="Compute the two sides independently: transpose the finished product on one side, and multiply the transposes in reverse order on the other.",
    minutes=3,
    post_check=[(r"If $A$ is $3 \times 1$ and $B$ is $1 \times 3$, what is the order of $B'A'$?", r"$3 \times 3$"),
                (r"If $A = \begin{bmatrix}2\\1\end{bmatrix}$ and $B = \begin{bmatrix}3 & -1\end{bmatrix}$, find $(AB)'$.", r"$\begin{bmatrix}6 & 3\\-2 & -1\end{bmatrix}$")],
    summary="The product of a column and a row is transposed, and the product of the transposes in reverse order is computed. The two matrices agree.")

V553 = video(
    vid="C3-V553", title="Splitting a given matrix into its two parts", concept="Example 22", pages="65 to 66",
    objective="Express a given matrix as the sum of a symmetric and a skew symmetric matrix.", category=SOLVED,
    scenes=[
        ("0:00-0:30", r"We must write this matrix $B$ as a symmetric matrix plus a skew symmetric matrix. Pause and try it first.",
         r"$B = \begin{bmatrix}2 & -2 & -4\\-1 & 3 & 4\\1 & -2 & -3\end{bmatrix}$."),
        ("0:30-1:10", r"Theorem 2 tells us what to build: half of $B + B'$ and half of $B - B'$. Both need the transpose, so write it first.",
         r"$B' = \begin{bmatrix}2 & -1 & 1\\-2 & 3 & -2\\-4 & 4 & -3\end{bmatrix}$."),
        ("1:10-2:20", r"Add and halve to get $P$. Its mirror entries agree, so $P' = P$ and $P$ is symmetric, as the theorem promises.",
         r"$P = \frac{1}{2}\begin{bmatrix}4 & -3 & -3\\-3 & 6 & 2\\-3 & 2 & -6\end{bmatrix} = \begin{bmatrix}2 & -\frac{3}{2} & -\frac{3}{2}\\-\frac{3}{2} & 3 & 1\\-\frac{3}{2} & 1 & -3\end{bmatrix}$."),
        ("2:20-3:10", r"Subtract $B'$ from $B$, in that order, and halve to get $Q$. The diagonal is zero and mirror entries are opposite, so $Q' = -Q$.",
         r"$Q = \frac{1}{2}\begin{bmatrix}0 & -1 & -5\\1 & 0 & 6\\5 & -6 & 0\end{bmatrix} = \begin{bmatrix}0 & -\frac{1}{2} & -\frac{5}{2}\\\frac{1}{2} & 0 & 3\\\frac{5}{2} & -3 & 0\end{bmatrix}$."),
        ("3:10-4:00", r"Last, check the sum. $P + Q$ gives back $B$, so the answer is $B = P + Q$, with the symmetric part first.",
         r"$P + Q = \begin{bmatrix}2 & -2 & -4\\-1 & 3 & 4\\1 & -2 & -3\end{bmatrix} = B$."),
    ],
    equations=[r"$P = \frac{1}{2}(B+B')$", r"$Q = \frac{1}{2}(B-B')$", r"$B = P + Q$"],
    examples=["Example 22"],
    pauses=[("0:30", r"Try it yourself. Which two matrices will you compute?", r"$\frac{1}{2}(B+B')$ and $\frac{1}{2}(B-B')$."),
            ("2:20", r"Find the entry of $\frac{1}{2}(B-B')$ in row $1$, column $3$.", r"$\frac{1}{2}(-4 - 1) = -\frac{5}{2}$")],
    takeaway=r"Write $B'$, form $\frac{1}{2}(B+B')$ and $\frac{1}{2}(B-B')$, and check type and sum.",
    minutes=4,
    post_check=[(r"What is the diagonal of the skew symmetric part of any square matrix?", "All zeros"),
                (r"Find the symmetric part of $\begin{bmatrix}2 & -2\\-1 & 3\end{bmatrix}$.", r"$\begin{bmatrix}2 & -\frac{3}{2}\\-\frac{3}{2} & 3\end{bmatrix}$")],
    summary="The symmetric and skew symmetric parts of a given matrix are found from its transpose and checked.")

V554 = video(
    vid="C3-V554", title="Writing the transposes of three matrices", concept="Exercise 3.3, question 1", pages="66",
    objective="Find the transposes of a column matrix and two square matrices.", category=SOLVED,
    scenes=[
        ("0:00-0:30", r"Three matrices are given and we want the transpose of each. Pause and try them first.",
         r"(i) $\begin{bmatrix}5\\\frac{1}{2}\\-1\end{bmatrix}$ (ii) $\begin{bmatrix}1 & -1\\2 & 3\end{bmatrix}$ (iii) $\begin{bmatrix}-1 & 5 & 6\\\sqrt{3} & 5 & 6\\2 & 3 & -1\end{bmatrix}$"),
        ("0:30-1:10", r"A transpose writes each row as a column. In part (i) the three rows hold one number each, so the column turns into a row. In part (ii), row $1$ goes down as column $1$ and row $2$ as column $2$.",
         r"(i) $\begin{bmatrix}5 & \frac{1}{2} & -1\end{bmatrix}$ (ii) $\begin{bmatrix}1 & 2\\-1 & 3\end{bmatrix}$"),
        ("1:10-2:00", r"Part (iii) works the same way, one row at a time. The diagonal entries stay where they were, which gives a quick check.",
         r"(iii) $\begin{bmatrix}-1 & \sqrt{3} & 2\\5 & 5 & 3\\6 & 6 & -1\end{bmatrix}$ with the diagonal $-1, 5, -1$ ringed."),
    ],
    equations=[r"$(A')_{ij} = a_{ji}$"],
    examples=["Exercise 3.3 Q1"],
    pauses=[("0:30", "Try it yourself. What is the order of each transpose?", r"(i) $1 \times 3$, (ii) $2 \times 2$, (iii) $3 \times 3$."),
            ("1:10", r"What is the first column of the transpose in part (iii)?", r"The first row written downwards: $-1$, $5$, $6$.")],
    takeaway="Take the rows one at a time and write each as a column; in a square matrix the diagonal does not move.",
    minutes=2,
    post_check=[(r"Find the transpose of $\begin{bmatrix}7 & -2 & \sqrt{2}\end{bmatrix}$.", r"$\begin{bmatrix}7\\-2\\\sqrt{2}\end{bmatrix}$"),
                (r"Find the transpose of $\begin{bmatrix}4 & 9\\-6 & 1\end{bmatrix}$.", r"$\begin{bmatrix}4 & -6\\9 & 1\end{bmatrix}$")],
    summary="The transposes of a column matrix and of two square matrices are written row by row.")

V555 = video(
    vid="C3-V555", title="Transpose of a sum and of a difference", concept="Exercise 3.3, question 2", pages="66",
    objective=r"Verify $(A+B)' = A' + B'$ and $(A-B)' = A' - B'$ for two given square matrices.", category=SOLVED,
    scenes=[
        ("0:00-0:30", r"Two $3 \times 3$ matrices are given. We must verify the transpose rule for their sum and for their difference. Pause and try first.",
         r"$A = \begin{bmatrix}-1 & 2 & 3\\5 & 7 & 9\\-2 & 1 & 1\end{bmatrix}$, $B = \begin{bmatrix}-4 & 1 & -5\\1 & 2 & 0\\1 & 3 & 1\end{bmatrix}$."),
        ("0:30-1:10", r"Both right sides need the two transposes, so find them once and reuse them.",
         r"$A' = \begin{bmatrix}-1 & 5 & -2\\2 & 7 & 1\\3 & 9 & 1\end{bmatrix}$, $B' = \begin{bmatrix}-4 & 1 & 1\\1 & 2 & 3\\-5 & 0 & 1\end{bmatrix}$."),
        ("1:10-2:20", r"Part (i). On the left, add first and transpose the total. On the right, add the two transposes. The two results are the same matrix.",
         r"$A + B = \begin{bmatrix}-5 & 3 & -2\\6 & 9 & 9\\-1 & 4 & 2\end{bmatrix}$, $(A+B)' = \begin{bmatrix}-5 & 6 & -1\\3 & 9 & 4\\-2 & 9 & 2\end{bmatrix} = A' + B'$."),
        ("2:20-3:30", r"Part (ii). Follow the same plan with subtraction, and watch the signs: subtracting a negative entry adds. The difference keeps its order, $A$ first.",
         r"$A - B = \begin{bmatrix}3 & 1 & 8\\4 & 5 & 9\\-3 & -2 & 0\end{bmatrix}$, $(A-B)' = \begin{bmatrix}3 & 4 & -3\\1 & 5 & -2\\8 & 9 & 0\end{bmatrix} = A' - B'$."),
        ("3:30-4:00", r"Both identities are verified. Notice that each side was computed without using the other.",
         r"Two ticks: $(A+B)' = A' + B'$ and $(A-B)' = A' - B'$."),
    ],
    equations=[r"$(A+B)' = A' + B'$", r"$(A-B)' = A' - B'$"],
    examples=["Exercise 3.3 Q2"],
    pauses=[("0:30", "Try it yourself. Which matrices will you need for the two right sides?", r"$A'$ and $B'$."),
            ("2:20", r"Before part (ii) is worked: what is the first row of $(A-B)'$?", r"The first column of $A - B$: $3$, $4$, $-3$.")],
    takeaway=r"Find $A'$ and $B'$ once, then compare each combined and transposed matrix with the combined transposes.",
    minutes=4,
    post_check=[(r"If $A' = \begin{bmatrix}1 & 2\\3 & 4\end{bmatrix}$ and $B' = \begin{bmatrix}0 & 5\\-1 & 2\end{bmatrix}$, find $(A+B)'$.", r"$\begin{bmatrix}1 & 7\\2 & 6\end{bmatrix}$"),
                (r"If $A' = \begin{bmatrix}1 & 2\\3 & 4\end{bmatrix}$ and $B' = \begin{bmatrix}0 & 5\\-1 & 2\end{bmatrix}$, find $(A-B)'$.", r"$\begin{bmatrix}1 & -3\\4 & 2\end{bmatrix}$")],
    summary="The transposes of two matrices are found once and used to verify the sum and difference rules.")

V556 = video(
    vid="C3-V556", title="Using transpose rules when A' is given", concept="Exercise 3.3, question 4", pages="67",
    objective=r"Find $(A+2B)'$ from $A'$ and $B$.", category=SOLVED,
    scenes=[
        ("0:00-0:30", r"We are given $A'$ and $B$, and asked for $(A+2B)'$. Pause and try it first.",
         r"$A' = \begin{bmatrix}-2 & 3\\1 & 2\end{bmatrix}$, $B = \begin{bmatrix}-1 & 0\\1 & 2\end{bmatrix}$; find $(A+2B)'$."),
        ("0:30-1:10", r"Break the bracket with two rules. A sum is transposed term by term, and the constant $2$ stays outside. So $A'$ appears exactly as it was given, and we never need $A$ itself.",
         r"$(A+2B)' = A' + (2B)' = A' + 2B'$."),
        ("1:10-2:00", r"Now transpose $B$ and double every entry. Notice that $A'$ is already a transpose, so it is not transposed again.",
         r"$B' = \begin{bmatrix}-1 & 1\\0 & 2\end{bmatrix}$, $2B' = \begin{bmatrix}-2 & 2\\0 & 4\end{bmatrix}$."),
        ("2:00-3:00", r"Add the two matrices entry by entry. This is the required matrix.",
         r"$A' + 2B' = \begin{bmatrix}-4 & 5\\1 & 6\end{bmatrix} = (A+2B)'$."),
    ],
    equations=[r"$(A+2B)' = A' + 2B'$"],
    examples=["Exercise 3.3 Q4"],
    pauses=[("0:30", "Try it yourself. Do you need to find $A$ first?", r"No, because $(A+2B)' = A' + 2B'$ and $A'$ is given."),
            ("2:00", r"Add $A'$ and $2B'$ yourself.", r"$\begin{bmatrix}-4 & 5\\1 & 6\end{bmatrix}$")],
    takeaway=r"Apply the rules to the bracket first: $(A+2B)' = A' + 2B'$.",
    minutes=3,
    post_check=[(r"If $A' = \begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$ and $B' = \begin{bmatrix}2 & 1\\0 & 3\end{bmatrix}$, find $(A+3B)'$.", r"$\begin{bmatrix}7 & 3\\0 & 10\end{bmatrix}$"),
                (r"Express $(3A - 2B)'$ using $A'$ and $B'$.", r"$3A' - 2B'$")],
    summary="The sum and constant multiple rules reduce the question to adding the given transpose to twice the transpose of the second matrix.")

V557 = video(
    vid="C3-V557", title="Reversal law checked on two column and row pairs", concept="Exercise 3.3, question 5", pages="67",
    objective=r"Verify $(AB)' = B'A'$ for two pairs made of a column matrix and a row matrix.", category=SOLVED,
    scenes=[
        ("0:00-0:30", r"In both parts $A$ is a column and $B$ is a row, and we must verify $(AB)' = B'A'$. Pause and try first.",
         r"(i) $A = \begin{bmatrix}1\\-4\\3\end{bmatrix}$, $B = \begin{bmatrix}-1 & 2 & 1\end{bmatrix}$ (ii) $A = \begin{bmatrix}0\\1\\2\end{bmatrix}$, $B = \begin{bmatrix}1 & 5 & 7\end{bmatrix}$"),
        ("0:30-1:20", r"Part (i), left side. Each row of the product is one entry of $A$ times the row $B$. Then turn the rows into columns.",
         r"$AB = \begin{bmatrix}-1 & 2 & 1\\4 & -8 & -4\\-3 & 6 & 3\end{bmatrix}$, $(AB)' = \begin{bmatrix}-1 & 4 & -3\\2 & -8 & 6\\1 & -4 & 3\end{bmatrix}$."),
        ("1:20-1:50", r"Right side: $B'$ is a column and $A'$ is a row, with $B'$ in front. Their product matches the left side.",
         r"$B'A' = \begin{bmatrix}-1\\2\\1\end{bmatrix}\begin{bmatrix}1 & -4 & 3\end{bmatrix} = (AB)'$."),
        ("1:50-3:00", r"Part (ii) follows the same plan. The first entry of $A$ is $0$, so $AB$ has a row of zeros and its transpose has a column of zeros. Again the two sides agree.",
         r"$AB = \begin{bmatrix}0 & 0 & 0\\1 & 5 & 7\\2 & 10 & 14\end{bmatrix}$, $(AB)' = \begin{bmatrix}0 & 1 & 2\\0 & 5 & 10\\0 & 7 & 14\end{bmatrix} = \begin{bmatrix}1\\5\\7\end{bmatrix}\begin{bmatrix}0 & 1 & 2\end{bmatrix} = B'A'$."),
    ],
    equations=[r"$(AB)' = B'A'$"],
    examples=["Exercise 3.3 Q5"],
    pauses=[("0:30", r"Try it yourself. What is the order of $AB$, and which product stands on the right side?", r"$3 \times 3$, and $B'A'$."),
            ("1:50", r"Before part (ii) is worked: what is the first row of $AB$ in part (ii)?", r"$0$, $0$, $0$")],
    takeaway=r"Find $(AB)'$ and $B'A'$ separately, keeping $B'$ in front.",
    minutes=3,
    post_check=[(r"If $A = \begin{bmatrix}1\\2\end{bmatrix}$ and $B = \begin{bmatrix}0 & 4\end{bmatrix}$, find $(AB)'$.", r"$\begin{bmatrix}0 & 0\\4 & 8\end{bmatrix}$"),
                (r"For a $3 \times 1$ matrix $A$ and a $1 \times 3$ matrix $B$, what is the order of $A'B'$?", r"$1 \times 1$")],
    summary="For both pairs the transposed product and the product of the transposes in reverse order are computed and agree.")

V558 = video(
    vid="C3-V558", title="Showing that a matrix is symmetric or skew symmetric", concept="Exercise 3.3, question 7", pages="67",
    objective="Prove the type of two given matrices from their transposes.", category=SOLVED,
    scenes=[
        ("0:00-0:25", r"We must show that the first matrix is symmetric and the second is skew symmetric. Pause and try first.",
         r"(i) $A = \begin{bmatrix}1 & -1 & 5\\-1 & 2 & 1\\5 & 1 & 3\end{bmatrix}$ (ii) $A = \begin{bmatrix}0 & 1 & -1\\-1 & 0 & 1\\1 & -1 & 0\end{bmatrix}$"),
        ("0:25-1:10", r"The definition tells us what to do: write $A'$ and compare. In part (i) the transpose is the same matrix, so $A' = A$ and $A$ is symmetric.",
         r"(i) $A' = \begin{bmatrix}1 & -1 & 5\\-1 & 2 & 1\\5 & 1 & 3\end{bmatrix} = A$."),
        ("1:10-2:00", r"In part (ii), every entry of $A'$ is the negative of the entry of $A$ in the same place. So $A' = -A$, and $A$ is skew symmetric.",
         r"(ii) $A' = \begin{bmatrix}0 & -1 & 1\\1 & 0 & -1\\-1 & 1 & 0\end{bmatrix} = -A$."),
    ],
    equations=[r"$A' = A$ (symmetric)", r"$A' = -A$ (skew symmetric)"],
    examples=["Exercise 3.3 Q7"],
    pauses=[("0:25", "Try it yourself. What will you compare in each part?", r"In (i) $A'$ with $A$; in (ii) $A'$ with $-A$."),
            ("1:10", r"Write the first row of $A'$ for the matrix in part (ii).", r"$0$, $-1$, $1$")],
    takeaway="Quote the definition: find the transpose, compare it with the matrix or its negative, and state the conclusion.",
    minutes=2,
    post_check=[(r"Is $\begin{bmatrix}4 & -3\\-3 & 9\end{bmatrix}$ symmetric or skew symmetric?", "Symmetric"),
                (r"Is $\begin{bmatrix}0 & 7\\-7 & 0\end{bmatrix}$ symmetric or skew symmetric?", "Skew symmetric")],
    summary="The transpose of each matrix is written and compared with the matrix and with its negative.")

V559 = video(
    vid="C3-V559", title="Verifying the type of A plus A' and A minus A'", concept="Exercise 3.3, question 8", pages="67",
    objective=r"Verify that $A + A'$ is symmetric and $A - A'$ is skew symmetric for a given matrix.", category=SOLVED,
    scenes=[
        ("0:00-0:30", r"For this matrix we must verify the type of $A + A'$ and of $A - A'$. Pause and try first.",
         r"$A = \begin{bmatrix}1 & 5\\6 & 7\end{bmatrix}$; (i) $A + A'$ is symmetric (ii) $A - A'$ is skew symmetric."),
        ("0:30-1:30", r"Write $A'$ and add. It is not enough to say the result looks symmetric. We transpose the new matrix and see that it comes back unchanged.",
         r"$A' = \begin{bmatrix}1 & 6\\5 & 7\end{bmatrix}$, $A + A' = \begin{bmatrix}2 & 11\\11 & 14\end{bmatrix} = (A + A')'$."),
        ("1:30-2:20", r"Now subtract, keeping the order $A - A'$. In row $1$, column $2$ we get $5 - 6$, and in row $2$, column $1$ we get $6 - 5$.",
         r"$A - A' = \begin{bmatrix}0 & -1\\1 & 0\end{bmatrix}$."),
        ("2:20-3:00", r"Transpose this matrix and compare it with its negative. They are equal, so $A - A'$ is skew symmetric.",
         r"$(A - A')' = \begin{bmatrix}0 & 1\\-1 & 0\end{bmatrix} = -(A - A')$."),
    ],
    equations=[r"$(A+A')' = A+A'$", r"$(A-A')' = -(A-A')$"],
    examples=["Exercise 3.3 Q8"],
    pauses=[("0:30", "Try it yourself. What is the first matrix you will write?", r"$A' = \begin{bmatrix}1 & 6\\5 & 7\end{bmatrix}$"),
            ("1:30", r"Compute $A - A'$ yourself, with care for the signs.", r"$\begin{bmatrix}0 & -1\\1 & 0\end{bmatrix}$")],
    takeaway="To verify a type, form the matrix, transpose it, and compare it with itself or with its negative.",
    minutes=3,
    post_check=[(r"For $A = \begin{bmatrix}2 & 3\\8 & 4\end{bmatrix}$, find $A + A'$.", r"$\begin{bmatrix}4 & 11\\11 & 8\end{bmatrix}$"),
                (r"For $A = \begin{bmatrix}2 & 3\\8 & 4\end{bmatrix}$, find $A - A'$.", r"$\begin{bmatrix}0 & -5\\5 & 0\end{bmatrix}$")],
    summary="The sum and the difference of a matrix and its transpose are formed, transposed and classified.")

V560 = video(
    vid="C3-V560", title="The two parts of a skew symmetric matrix", concept="Exercise 3.3, question 9", pages="67",
    objective=r"Find $\frac{1}{2}(A+A')$ and $\frac{1}{2}(A-A')$ for a matrix with letter entries.", category=SOLVED,
    scenes=[
        ("0:00-0:30", r"Here the entries are letters. We want half of $A + A'$ and half of $A - A'$. Pause and try first.",
         r"$A = \begin{bmatrix}0 & a & b\\-a & 0 & c\\-b & -c & 0\end{bmatrix}$."),
        ("0:30-1:20", r"Write rows as columns. Compare the result with $A$: every sign has been reversed, so $A' = -A$.",
         r"$A' = \begin{bmatrix}0 & -a & -b\\a & 0 & -c\\b & c & 0\end{bmatrix} = -A$."),
        ("1:20-2:10", r"That settles both questions. The sum $A + A'$ is $A + (-A)$, the zero matrix. The difference $A - A'$ is $A - (-A)$, which is $2A$.",
         r"$A + A' = O$, $A - A' = 2A$."),
        ("2:10-3:00", r"Halving gives the zero matrix and $A$ itself. This fits the theory: a skew symmetric matrix has no symmetric part.",
         r"$\frac{1}{2}(A+A') = \begin{bmatrix}0 & 0 & 0\\0 & 0 & 0\\0 & 0 & 0\end{bmatrix}$, $\frac{1}{2}(A-A') = \begin{bmatrix}0 & a & b\\-a & 0 & c\\-b & -c & 0\end{bmatrix}$."),
    ],
    equations=[r"$A' = -A$", r"$\frac{1}{2}(A+A') = O$", r"$\frac{1}{2}(A-A') = A$"],
    examples=["Exercise 3.3 Q9"],
    pauses=[("0:30", r"Try it yourself. Write $A'$ and say how it is related to $A$.", r"$A' = -A$"),
            ("1:20", r"Using $A' = -A$, what are $A + A'$ and $A - A'$?", r"$O$ and $2A$.")],
    takeaway=r"When $A' = -A$, the symmetric part is $O$ and the skew symmetric part is $A$.",
    minutes=3,
    post_check=[(r"If $A' = -A$, what is $A - A'$ in terms of $A$?", r"$2A$"),
                (r"For $A = \begin{bmatrix}0 & p\\-p & 0\end{bmatrix}$, what is $\frac{1}{2}(A+A')$?", r"$\begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$")],
    summary="Noticing that the transpose is the negative of the matrix gives both required matrices at once.")

V561 = video(
    vid="C3-V561", title="What kind of matrix is AB minus BA", concept="Exercise 3.3, question 11", pages="68",
    objective=r"Decide the type of $AB - BA$ for symmetric matrices $A$ and $B$.", category=SOLVED,
    scenes=[
        ("0:00-0:40", r"$A$ and $B$ are symmetric matrices of the same order. We must decide what $AB - BA$ is. Pause and choose an option with a reason.",
         r"$AB - BA$ is: (A) skew symmetric (B) symmetric (C) zero matrix (D) identity matrix."),
        ("0:40-1:40", r"The type of a matrix is decided by its transpose. A difference is transposed term by term, and each product is transposed by reversing its factors.",
         r"$(AB - BA)' = (AB)' - (BA)' = B'A' - A'B'$."),
        ("1:40-2:30", r"Now use symmetry: replace $A'$ by $A$ and $B'$ by $B$. The two products have changed places, so the whole expression has changed sign.",
         r"$B'A' - A'B' = BA - AB = -(AB - BA)$."),
        ("2:30-3:00", r"The transpose is the negative of the matrix, so the answer is (A), skew symmetric. It need not be zero, because $AB$ and $BA$ can differ.",
         r"Option (A) circled."),
    ],
    equations=[r"$(AB - BA)' = -(AB - BA)$"],
    examples=["Exercise 3.3 Q11"],
    pauses=[("0:40", "Try it yourself. What will you compute to decide the type?", r"The transpose $(AB - BA)'$."),
            ("1:40", r"Replace $A'$ and $B'$ in $B'A' - A'B'$. How does the result compare with $AB - BA$?", r"It is $BA - AB$, the negative of $AB - BA$.")],
    takeaway=r"For symmetric $A$ and $B$ of the same order, $AB - BA$ is skew symmetric.",
    minutes=3,
    post_check=[(r"If $M' = -M$ and $M$ is $2 \times 2$, what is $m_{11}$?", r"$0$"),
                (r"For symmetric $A$ and $B$ of the same order, is $AB + BA$ symmetric or skew symmetric?", "Symmetric")],
    summary="The transpose of the expression is found with the difference rule and the reversal law, and symmetry then identifies its type.")

V562 = video(
    vid="C3-V562", title="Finding the angle from A plus A' equals I", concept="Exercise 3.3, question 12", pages="68",
    objective=r"Find an angle from a matrix equation that involves a transpose.", category=SOLVED,
    scenes=[
        ("0:00-0:40", r"We are given a matrix with cosines and sines, and the condition $A + A' = I$. We must pick the value of $\alpha$. Pause and try first.",
         r"$A = \begin{bmatrix}\cos\alpha & -\sin\alpha\\\sin\alpha & \cos\alpha\end{bmatrix}$; (A) $\frac{\pi}{6}$ (B) $\frac{\pi}{3}$ (C) $\pi$ (D) $\frac{3\pi}{2}$"),
        ("0:40-1:40", r"Write $A'$ and add. The two sine entries now have opposite signs in each place off the diagonal, so they cancel. Each diagonal entry is counted twice.",
         r"$A' = \begin{bmatrix}\cos\alpha & \sin\alpha\\-\sin\alpha & \cos\alpha\end{bmatrix}$, $A + A' = \begin{bmatrix}2\cos\alpha & 0\\0 & 2\cos\alpha\end{bmatrix}$."),
        ("1:40-2:20", r"Two matrices are equal when their entries are equal. The zeros already match, and the diagonal gives one equation.",
         r"$\begin{bmatrix}2\cos\alpha & 0\\0 & 2\cos\alpha\end{bmatrix} = \begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$."),
        ("2:20-3:00", r"So $2\cos\alpha = 1$. Among the options, only $\frac{\pi}{3}$ has cosine one half, so the answer is (B).",
         r"$\cos\alpha = \frac{1}{2}$, $\alpha = \frac{\pi}{3}$."),
    ],
    equations=[r"$A + A' = I$", r"$2\cos\alpha = 1$"],
    examples=["Exercise 3.3 Q12"],
    pauses=[("0:40", r"Try it yourself. What is the first matrix you need besides $A$?", r"$A'$"),
            ("1:40", r"Set $A + A'$ equal to $I$. Which equation in $\alpha$ do you get?", r"$2\cos\alpha = 1$")],
    takeaway=r"$A + A'$ has diagonal entries $2\cos\alpha$ here, so $A + A' = I$ gives $\cos\alpha = \frac{1}{2}$.",
    minutes=3,
    post_check=[(r"For $A = \begin{bmatrix}\cos\alpha & -\sin\alpha\\\sin\alpha & \cos\alpha\end{bmatrix}$, which $\alpha$ in $[0, \pi]$ gives $A + A' = O$?", r"$\frac{\pi}{2}$"),
                (r"For the same kind of matrix, which acute angle $\alpha$ gives $A + A' = \sqrt{2}\,I$?", r"$\frac{\pi}{4}$")],
    summary="The transpose is added to the matrix, the result is compared with the identity, and the resulting equation in the angle is solved.")

# =========================================================================================== re-scoped question videos
# The older videos of Exercise 3.3 questions 3, 6 and 10 did not open by posing the question for the student to
# try, did not show all the given matrices and, in parts, showed results before the pause that asks for them.
_AD3 = r"\begin{bmatrix}3 & 4\\-1 & 2\\0 & 1\end{bmatrix}"
_B3 = r"\begin{bmatrix}-1 & 2 & 1\\1 & 2 & 3\end{bmatrix}"
_A6I = r"\begin{bmatrix}\cos\alpha & \sin\alpha\\-\sin\alpha & \cos\alpha\end{bmatrix}"
_A6II = r"\begin{bmatrix}\sin\alpha & \cos\alpha\\-\cos\alpha & \sin\alpha\end{bmatrix}"
_M1 = r"\begin{bmatrix}3 & 5\\1 & -1\end{bmatrix}"
_M2 = r"\begin{bmatrix}6 & -2 & 2\\-2 & 3 & -1\\2 & -1 & 3\end{bmatrix}"
_M3 = r"\begin{bmatrix}3 & 3 & -1\\-2 & -2 & 1\\-4 & -5 & 2\end{bmatrix}"
_M4 = r"\begin{bmatrix}1 & 5\\-1 & 2\end{bmatrix}"
_O3 = r"\begin{bmatrix}0 & 0 & 0\\0 & 0 & 0\\0 & 0 & 0\end{bmatrix}"

V503_NEW = video(
    vid="C3-V503",
    title="Starting from the transpose: checking the sum and difference rules",
    concept="Exercise 3.3, question 3", pages="66",
    objective="Recover a matrix from its transpose and verify the transpose rules for a sum and a difference.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30",
         r"We are given $A'$ and $B$, and we must verify $(A+B)' = A' + B'$ and $(A-B)' = A' - B'$. Pause and try it first.",
         r"$A' = " + _AD3 + r"$, $B = " + _B3 + r"$"),
        ("0:30-1:00",
         r"The left sides need $A$ itself. Transposing twice returns the matrix, so $A$ is the transpose of $A'$. Both $A$ and $B$ are $2 \times 3$, so they can be added.",
         r"$A = (A')' = \begin{bmatrix}3 & -1 & 0\\4 & 2 & 1\end{bmatrix}$, $B' = \begin{bmatrix}-1 & 1\\2 & 2\\1 & 3\end{bmatrix}$"),
        ("1:00-1:50",
         r"Part (i). On the left, add first and then transpose. On the right, add the two transposes. Each side is built separately, and they agree.",
         r"$A + B = \begin{bmatrix}2 & 1 & 1\\5 & 4 & 4\end{bmatrix}$, $(A+B)' = \begin{bmatrix}2 & 5\\1 & 4\\1 & 4\end{bmatrix} = A' + B'$"),
        ("1:50-3:00",
         r"Part (ii) is the same plan with subtraction. Take care with the signs when an entry of $B$ is negative. The two sides agree again.",
         r"After the pause: $A - B = \begin{bmatrix}4 & -3 & -1\\3 & 0 & -2\end{bmatrix}$, $(A-B)' = \begin{bmatrix}4 & 3\\-3 & 0\\-1 & -2\end{bmatrix} = A' - B'$"),
    ],
    equations=[r"$A = (A')'$", r"$(A+B)' = A' + B'$", r"$(A-B)' = A' - B'$"],
    examples=["Exercise 3.3 Q3"],
    pauses=[
        ("0:25", r"Which matrix must you find before you can compute the left sides, and what is it?",
         r"$A = \begin{bmatrix}3 & -1 & 0\\4 & 2 & 1\end{bmatrix}$, the transpose of $A'$"),
        ("1:55", r"Before part (ii) is worked: find the entry in row $1$, column $1$ of $A' - B'$.", r"$3 - (-1) = 4$"),
    ],
    takeaway=r"If $A'$ is given, $A$ is its transpose; then each side of a transpose identity is computed separately.",
    minutes=3,
    post_check=[
        (r"If $A'$ has order $5 \times 2$, what is the order of $A$?", r"$2 \times 5$"),
        (r"If $A' = \begin{bmatrix}2 & 7\\1 & 0\end{bmatrix}$, what is $A$?", r"$\begin{bmatrix}2 & 1\\7 & 0\end{bmatrix}$"),
    ],
    summary=r"The matrix $A$ is recovered from $A'$, and both sides of the sum and difference rules are computed and compared.")

V504_NEW = video(
    vid="C3-V504",
    title="When the transpose times the matrix gives the identity",
    concept="Exercise 3.3, question 6", pages="67",
    objective="Verify that A'A = I for two matrices with trigonometric entries.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30",
         r"There are two matrices with entries $\sin\alpha$ and $\cos\alpha$. For each one we must verify that $A'A = I$. Pause and try both first.",
         r"(i) $A = " + _A6I + r"$ (ii) $A = " + _A6II + r"$"),
        ("0:30-1:00",
         r"Part (i). Write $A'$ by turning the rows into columns. The diagonal stays, and only the two sine entries change places.",
         r"(i) $A' = \begin{bmatrix}\cos\alpha & -\sin\alpha\\\sin\alpha & \cos\alpha\end{bmatrix}$"),
        ("1:00-2:00",
         r"Now multiply $A'$ by $A$, row into column. On the diagonal we meet $\cos^2\alpha + \sin^2\alpha$. Off the diagonal the same product appears twice with opposite signs, so it cancels.",
         r"$A'A = \begin{bmatrix}\cos^2\alpha + \sin^2\alpha & \cos\alpha\sin\alpha - \sin\alpha\cos\alpha\\\sin\alpha\cos\alpha - \cos\alpha\sin\alpha & \sin^2\alpha + \cos^2\alpha\end{bmatrix} = \begin{bmatrix}1 & 0\\0 & 1\end{bmatrix} = I$"),
        ("2:00-3:00",
         r"In part (ii) sine and cosine have swapped places, so do not copy the answer from part (i). Write the new $A'$ and multiply again. The same identity for $\sin^2\alpha + \cos^2\alpha$ finishes it.",
         r"After the pause: (ii) $A' = \begin{bmatrix}\sin\alpha & -\cos\alpha\\\cos\alpha & \sin\alpha\end{bmatrix}$, $A'A = \begin{bmatrix}\sin^2\alpha + \cos^2\alpha & \sin\alpha\cos\alpha - \cos\alpha\sin\alpha\\\cos\alpha\sin\alpha - \sin\alpha\cos\alpha & \cos^2\alpha + \sin^2\alpha\end{bmatrix} = I$"),
    ],
    equations=[r"$\sin^2\alpha + \cos^2\alpha = 1$", r"$A'A = I$"],
    examples=["Exercise 3.3 Q6"],
    pauses=[
        ("0:25", r"What is the first matrix you will write for each part?", r"The transpose $A'$"),
        ("2:05", r"For part (ii), find the entries of $A'A$ in row $1$, column $1$ and in row $1$, column $2$.",
         r"$\sin^2\alpha + \cos^2\alpha = 1$ and $\sin\alpha\cos\alpha - \cos\alpha\sin\alpha = 0$"),
    ],
    takeaway=r"Each entry of $A'A$ pairs one column of $A$ with another: a column with itself gives $1$ here, and two different columns give $0$.",
    minutes=3,
    post_check=[
        (r"For $A = \begin{bmatrix}0 & 1\\-1 & 0\end{bmatrix}$, find $A'A$.", r"$\begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$"),
        (r"For $A = \begin{bmatrix}1 & 1\\0 & 1\end{bmatrix}$, is $A'A = I$?", "No"),
    ],
    summary=r"For two matrices with sine and cosine entries, $A'$ is written and the product $A'A$ is simplified to $I$.")

V505_NEW = video(
    vid="C3-V505",
    title="Four matrices split into symmetric plus skew symmetric",
    concept="Exercise 3.3, question 10", pages="67 to 68",
    objective="Express given square matrices as the sum of a symmetric and a skew symmetric matrix and check the result.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35",
         r"We must write each of these four matrices as a symmetric matrix plus a skew symmetric matrix. Pause and try them first.",
         r"(i) $" + _M1 + r"$ (ii) $" + _M2 + r"$ (iii) $" + _M3 + r"$ (iv) $" + _M4 + r"$"),
        ("0:35-1:15",
         r"One recipe serves all four. Call the matrix $A$. $P$ is half of $A + A'$ and is symmetric. $Q$ is half of $A - A'$ and is skew symmetric. Their sum is $A$. Here it is for part (i).",
         r"$P = \frac{1}{2}(A+A')$, $Q = \frac{1}{2}(A-A')$; (i) $" + _M1 + r" = \begin{bmatrix}3 & 3\\3 & -1\end{bmatrix} + \begin{bmatrix}0 & 2\\-2 & 0\end{bmatrix}$"),
        ("1:15-1:45",
         r"Look before you compute. In part (ii), compare each entry with its mirror partner and decide what that does to $Q$.",
         r"(ii) $" + _M2 + r"$; after the pause $A' = A$, so $A = " + _M2 + r" + " + _O3 + r"$"),
        ("1:45-3:10",
         r"Part (iii) needs the full recipe. Write $A'$, form the sum and the difference, and keep the halves as fractions.",
         r"(iii) $A' = \begin{bmatrix}3 & -2 & -4\\3 & -2 & -5\\-1 & 1 & 2\end{bmatrix}$; after the pause $P = \begin{bmatrix}3 & \frac{1}{2} & -\frac{5}{2}\\\frac{1}{2} & -2 & -2\\-\frac{5}{2} & -2 & 2\end{bmatrix}$, $Q = \begin{bmatrix}0 & \frac{5}{2} & \frac{3}{2}\\-\frac{5}{2} & 0 & 3\\-\frac{3}{2} & -3 & 0\end{bmatrix}$"),
        ("3:10-4:00",
         r"Finish part (iv) yourself, then compare. Check every answer in the same way: $P' = P$, $Q' = -Q$, and $P + Q$ gives back the matrix you started with.",
         r"After the pause: (iv) $" + _M4 + r" = \begin{bmatrix}1 & 2\\2 & 2\end{bmatrix} + \begin{bmatrix}0 & 3\\-3 & 0\end{bmatrix}$; ticks for $P' = P$, $Q' = -Q$, $P + Q = A$"),
    ],
    equations=[r"$P = \frac{1}{2}(A+A')$", r"$Q = \frac{1}{2}(A-A')$", r"$A = P + Q$"],
    examples=["Exercise 3.3 Q10"],
    pauses=[
        ("0:30", r"Which two matrices will you form in each part?", r"$\frac{1}{2}(A+A')$ and $\frac{1}{2}(A-A')$"),
        ("1:20", r"Look at the matrix in part (ii). What can you say before computing anything?", r"It is symmetric, so $Q = O$."),
        ("1:50", r"In part (iii), what must the diagonal of $Q$ be, and what is the diagonal of $P$?",
         r"$Q$ has zeros; $P$ has the diagonal of $A$, namely $3$, $-2$, $2$."),
        ("3:15", r"Split the matrix of part (iv) yourself.",
         r"$\begin{bmatrix}1 & 2\\2 & 2\end{bmatrix} + \begin{bmatrix}0 & 3\\-3 & 0\end{bmatrix}$"),
    ],
    takeaway=r"The diagonal of $A$ goes entirely into the symmetric part; each mirror pair is shared as average and half difference.",
    minutes=4,
    post_check=[
        (r"In $\begin{bmatrix}4 & 9\\1 & 0\end{bmatrix}$, what is the entry in row $1$, column $2$ of the skew symmetric part?", r"$4$"),
        (r"Find the symmetric part of $\begin{bmatrix}4 & 9\\1 & 0\end{bmatrix}$.", r"$\begin{bmatrix}4 & 5\\5 & 0\end{bmatrix}$"),
    ],
    summary=r"Each of the four matrices is written as $P + Q$ with $P$ symmetric and $Q$ skew symmetric, with the checks at the end.")


# =========================================================================================== diagram decisions
NONE_VERIFY = ("none", "none", "LATEX_ARITHMETIC: matrices and their transposes are typeset as text")
NONE_PROOF = ("none", "none", "TEXT_SUFFICIENT: an algebraic argument with transpose rules, no figure")
NONE_MCQ = ("none", "none", "TEXT_SUFFICIENT: orders, entries and rules are all in the words and matrices")

MEDIA = dict(
    cards={
        "Same Table, Turned Sideways": dict(image=I_HOOK, video=V521),
        "Explore: Where Does Each Entry Go?": dict(image=I_EXPLORE_T, video=V522),
        "The Transpose of a Matrix": dict(image=I_DEF_T, video=V523),
        "Properties of the Transpose": dict(image=I_PROP_T, video=V524),
        "Why the Order Reverses in a Product": dict(image=I_PROD_T),
        "Symmetric and Skew Symmetric Matrices": dict(image=I_DEF_S, video=V525),
        "Testing an Expression with Its Transpose": dict(image=I_TEST_S, video=V526),
        "Explore: Two Parts of One Matrix": dict(image=I_EXPLORE_S, video=V527),
        "Theorem 1: Adding and Subtracting the Transpose": dict(image=I_THM1, video=V528),
        "Theorem 2: Splitting Any Square Matrix": dict(image=I_THM2),
        "Look Back: Transpose and Symmetry": dict(image=I_REFLECT, video=V529),
    },
    questions={
        "eg20": dict(video=V551),
        "eg21": dict(video=V552),
        "eg22": dict(video=V553),
        "ex3.3.q1": dict(video=V554),
        "ex3.3.q2": dict(video=V555),
        "ex3.3.q4": dict(video=V556),
        "ex3.3.q5": dict(video=V557),
        "ex3.3.q7": dict(video=V558),
        "ex3.3.q8": dict(video=V559),
        "ex3.3.q9": dict(video=V560),
        "ex3.3.q11": dict(video=V561),
        "ex3.3.q12": dict(video=V562),
    },
    diagrams={
        "eg20": NONE_VERIFY,
        "eg21": NONE_VERIFY,
        "eg22": NONE_VERIFY,
        "ex3.3.q1": NONE_VERIFY,
        "ex3.3.q2": NONE_VERIFY,
        "ex3.3.q3": NONE_VERIFY,
        "ex3.3.q4": NONE_VERIFY,
        "ex3.3.q5": NONE_VERIFY,
        "ex3.3.q6": ("none", "none", "LATEX_ARITHMETIC: trigonometric matrix products, no geometric figure is asked for"),
        "ex3.3.q7": NONE_VERIFY,
        "ex3.3.q8": NONE_VERIFY,
        "ex3.3.q9": NONE_VERIFY,
        "ex3.3.q10": NONE_VERIFY,
        "ex3.3.q11": NONE_PROOF,
        "ex3.3.q12": ("none", "none", "LATEX_ARITHMETIC: an equation between matrices solved for an angle, no figure"),
        "m5.mcq1": NONE_MCQ,
        "m5.mcq2": NONE_MCQ,
        "m5.mcq3": NONE_MCQ,
        "m5.ar": NONE_PROOF,
        "m5.case": ("none", "none", "LATEX_TABLE: the lending data is a plain matrix and every answer is numbers or words"),
        "m5.hots": NONE_PROOF,
        "m5.hots2": NONE_PROOF,
        "m5.exit1": NONE_VERIFY,
        "m5.exit2": NONE_MCQ,
        "m5.exit3": NONE_VERIFY,
    },
    # V501 and V502 are re-scoped: the definition, the sum and multiple rules and Theorem 1 now have their own
    # card videos, and Examples 21 and 22 have their own solution videos.
    replace_videos={"C3-V501": V501_NEW, "C3-V502": V502_NEW,
                    "C3-V503": V503_NEW, "C3-V504": V504_NEW, "C3-V505": V505_NEW},
)
