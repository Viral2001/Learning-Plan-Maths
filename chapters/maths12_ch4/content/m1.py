# -*- coding: utf-8 -*-
"""M1: Determinants and Their Expansion (4.1, 4.2, 4.2.1, 4.2.2, 4.2.3, pages 76 to 82)."""
from dsl import module, topic, qtopic, concept, q, video, concept_image

INTRO = "Chapter introduction and mathematical motivation"
CONCEPT = "Concept explanation"
DERIVE = "Mathematical derivations and proofs"
SOLVED = "Solved examples and problem-solving methods"
RECAP = "Concept recap and misconception correction"
NONE = ["none: concept only"]

# ------------------------------------------------------------------ concept images
I_WHY = concept_image(
    title="A square matrix is given one number",
    description=r"A square matrix on the left feeds an arrow into a single box marked as one number, and three short arrows lead from that number to three uses: area of a triangle, inverse of a matrix and solving linear equations.",
    spec="White background, 16:9. On the left a 2 by 2 matrix in large square brackets with top row 'a₁' and 'b₁' and bottom row 'a₂' and 'b₂', in blue #0072B2, with the caption 'square matrix A' below it. A thick grey (#6B7280) arrow tagged 'determinant' leads to a rounded box in the centre with the text 'one number' in green #009E73. From the right side of the box three thinner arrows fan out to three rounded boxes stacked vertically, with the texts 'area of a triangle', 'inverse of a matrix' and 'linear equations'. Text in ink #2B2B2B.",
    labels=["a₁", "b₁", "a₂", "b₂", "square matrix A", "determinant", "one number", "area of a triangle",
            "inverse of a matrix", "linear equations"],
    context=r"The determinant attaches one number to a square matrix; the chapter uses it for areas, inverses and systems of linear equations.",
    alt="A square matrix mapped by the determinant to one number, which is then used for areas, inverses and linear equations.",
    checks=["Exactly one number box receives the arrow from the matrix", "Three uses branch out from the number box",
            "No formula for the number is written"],
    must_not_show=["a formula for the determinant", "portraits or people"],
)

I_SKILLS = concept_image(
    title="Four earlier skills this chapter uses",
    description=r"Four tiles: entries of a matrix by row and column, a scalar multiple of a matrix, the pair of linear equations in matrix form, and the identity $\sin^2\theta + \cos^2\theta = 1$.",
    spec="White background, 16:9, four rounded tiles in a 2 by 2 layout. Top left, heading 'Entries': a 2 by 2 matrix in square brackets with entries 'a₁₁', 'a₁₂', 'a₂₁', 'a₂₂'; the first row has a blue (#0072B2) band tagged 'row 1'. Top right, heading 'Scalar multiple': the text 'k multiplies every entry' under a small 2 by 2 matrix with entries 'ka', 'kb', 'kc', 'kd' in orange #E69F00. Bottom left, heading 'Matrix form': the text 'AX = B' with two lines below it, 'A: coefficients' and 'X: unknowns'. Bottom right, heading 'Identity': the text 'sin²θ + cos²θ = 1' in pink #CC79A7. Headings and text in ink #2B2B2B.",
    labels=["Entries", "a₁₁", "a₁₂", "a₂₁", "a₂₂", "row 1", "Scalar multiple", "ka", "kb", "kc", "kd",
            "k multiplies every entry", "Matrix form", "AX = B", "A: coefficients", "X: unknowns", "Identity",
            "sin²θ + cos²θ = 1"],
    context=r"Entry notation $a_{ij}$, $k[a_{ij}] = [ka_{ij}]$, a linear system as $AX = B$, and $\sin^2\theta + \cos^2\theta = 1$.",
    alt="Four tiles recalling matrix entries, scalar multiples, the matrix form of a system and a trigonometric identity.",
    checks=["In the scalar multiple tile all four entries carry the factor k", "The shaded band covers a row, not a column"],
)

I_LINES = concept_image(
    title="Three pairs of lines: how many solutions?",
    description=r"Three small coordinate graphs side by side, one for each pair of equations, each showing only the shared line $x + 2y = 5$, with the second equation written below and the number of solutions and the value of $a_1b_2 - a_2b_1$ left open.",
    spec="White background, 16:9, three equal square graphs side by side, each with x from −1 to 6 and y from −2 to 5, equal unit lengths, a faint unit grid and thin grey (#6B7280) axes labelled 'x' and 'y' with no tick numbers. The graphs are headed 'Pair P', 'Pair Q' and 'Pair R' from left to right. Each graph shows exactly one line, the line through (5, 0) and (1, 2) in blue #0072B2. Under each graph four lines of text: first 'x + 2y = 5' in blue; second, in orange #E69F00, '3x + y = 5' under Pair P, '2x + 4y = 3' under Pair Q and '2x + 4y = 10' under Pair R; third 'solutions: ?'; fourth 'a₁b₂ − a₂b₁ = ?'. No second line is drawn and no point is marked.",
    labels=["Pair P", "Pair Q", "Pair R", "x", "y", "x + 2y = 5", "3x + y = 5", "2x + 4y = 3", "2x + 4y = 10",
            "solutions: ?", "a₁b₂ − a₂b₁ = ?"],
    context=r"P: $x = 1$, $y = 2$ satisfies both. Q: $2x + 4y = 3$ is $x + 2y = 1.5$, parallel to $x + 2y = 5$. R: the second equation is twice the first, so the lines coincide. The card asks the student to find all of this, so none of it is drawn.",
    alt="Three graphs, each showing the line x plus 2y equals 5, with a different second equation written below and two questions left open.",
    checks=["The only line drawn in each graph is x + 2y = 5, through (5, 0) and (1, 2)", "No second line and no point is marked",
            "Both questions are left as question marks under all three graphs"],
    must_not_show=["the second line of any pair", "the number of solutions", "the value of any determinant"],
)

I_FUNCTION = concept_image(
    title="The determinant is a function on square matrices",
    description=r"A mapping diagram from a set $M$ of square matrices to a set $K$ of numbers, with each matrix joined to exactly one number, and a non-square matrix left outside the domain.",
    spec="White background, 16:9. Two large ovals. The left oval, titled 'M: square matrices', holds three items stacked: the 1 by 1 matrix with entry 4 in square brackets, a 2 by 2 matrix with rows 1, 0 and 0, 1, and a 3 by 3 matrix drawn as a bracketed grid of nine small blank squares. The right oval, titled 'K: numbers', holds three dots tagged 'k₁', 'k₂', 'k₃'. One blue (#0072B2) arrow goes from each matrix to its own dot; above the arrows the tag 'f(A) = |A|'. Below the left oval, outside it, a bracketed grid of 2 rows and 3 columns of small blank squares with a red orange (#D55E00) cross beside it and the caption 'not square: no determinant'.",
    labels=["M: square matrices", "K: numbers", "4", "1", "0", "k₁", "k₂", "k₃", "f(A) = |A|",
            "not square: no determinant"],
    context=r"$f : M \to K$, $f(A) = |A|$. The dots are left unnamed so that no value has to be computed here. A $2 \times 3$ matrix is not in $M$.",
    alt="An arrow diagram sending each square matrix to one number, with a two by three matrix excluded.",
    checks=["Each matrix in the left oval has exactly one arrow", "The two by three grid lies outside both ovals and has no arrow"],
)

I_CROSS = concept_image(
    title="Order two: two diagonals, one subtraction",
    description=r"The determinant with entries $a_{11}, a_{12}, a_{21}, a_{22}$, the two diagonals marked by crossing arrows, and the formula $a_{11}a_{22} - a_{21}a_{12}$.",
    spec="White background, 16:9. Left: a large 2 by 2 determinant between two vertical bars, entries 'a₁₁' top left, 'a₁₂' top right, 'a₂₁' bottom left, 'a₂₂' bottom right. A solid blue (#0072B2) arrow runs from a₁₁ down to a₂₂, tagged 'first product'. A dashed orange (#E69F00) arrow runs from a₁₂ down to a₂₁, tagged 'subtract'. Right: after an equals sign the expression 'a₁₁a₂₂ − a₂₁a₁₂', with a₁₁a₂₂ in blue and a₂₁a₁₂ in orange.",
    labels=["a₁₁", "a₁₂", "a₂₁", "a₂₂", "first product", "subtract", "=", "a₁₁a₂₂ − a₂₁a₁₂"],
    context=r"$\det A = a_{11}a_{22} - a_{21}a_{12}$.",
    alt="A two by two determinant with crossing diagonal arrows, one product subtracted from the other.",
    checks=["The solid arrow joins the top left and bottom right entries", "The dashed arrow joins the top right and bottom left entries",
            "The product on the dashed diagonal is the one subtracted"],
)

I_ROW1 = concept_image(
    title="Expanding along the first row",
    description=r"Three copies of a $3 \times 3$ array. In each, row one and one column are struck out for $a_{11}$, $a_{12}$ and $a_{13}$ in turn, leaving four entries, with the signs plus, minus, plus underneath.",
    spec="White background, 16:9, three equal 3 by 3 arrays side by side, each between vertical bars, rows 'a₁₁ a₁₂ a₁₃', 'a₂₁ a₂₂ a₂₃', 'a₃₁ a₃₂ a₃₃'. In every array row one is crossed by a grey (#6B7280) horizontal line. In the first array column one is crossed by a vertical line and a₁₁ is circled in pink #CC79A7; in the second, column two and a₁₂; in the third, column three and a₁₃. The four entries not crossed out are shaded light blue (#0072B2). Under the arrays, from left to right, the large tags '+ a₁₁', '− a₁₂' and '+ a₁₃', the middle one in red orange #D55E00.",
    labels=["a₁₁", "a₁₂", "a₁₃", "a₂₁", "a₂₂", "a₂₃", "a₃₁", "a₃₂", "a₃₃", "+ a₁₁", "− a₁₂", "+ a₁₃"],
    context=r"$|A| = a_{11}\begin{vmatrix}a_{22} & a_{23}\\a_{32} & a_{33}\end{vmatrix} - a_{12}\begin{vmatrix}a_{21} & a_{23}\\a_{31} & a_{33}\end{vmatrix} + a_{13}\begin{vmatrix}a_{21} & a_{22}\\a_{31} & a_{32}\end{vmatrix}$.",
    alt="Three struck out arrays showing which four entries remain for each element of the first row, with signs plus, minus, plus.",
    checks=["Row one is struck out in all three arrays", "The struck column matches the circled element",
            "The shaded entries are exactly the four not struck out", "The signs read plus, minus, plus"],
)

I_SIXTERMS = concept_image(
    title="Six terms: one entry from every row and column",
    description=r"Six $3 \times 3$ grids, each with three marked cells that lie in different rows and different columns, with the matching product and its sign under each grid.",
    spec="White background, 16:9, six small 3 by 3 grids of square cells in two rows of three. In each grid three cells are filled solid. Top row of grids, filled cells in blue #0072B2, given as (row, column): grid one (1,1), (2,2), (3,3) with caption '+ a₁₁a₂₂a₃₃'; grid two (1,2), (2,3), (3,1) with caption '+ a₁₂a₂₃a₃₁'; grid three (1,3), (2,1), (3,2) with caption '+ a₁₃a₂₁a₃₂'. Bottom row, filled cells in orange #E69F00: grid four (1,1), (2,3), (3,2) with caption '− a₁₁a₂₃a₃₂'; grid five (1,2), (2,1), (3,3) with caption '− a₁₂a₂₁a₃₃'; grid six (1,3), (2,2), (3,1) with caption '− a₁₃a₂₂a₃₁'.",
    labels=["+ a₁₁a₂₂a₃₃", "+ a₁₂a₂₃a₃₁", "+ a₁₃a₂₁a₃₂", "− a₁₁a₂₃a₃₂", "− a₁₂a₂₁a₃₃", "− a₁₃a₂₂a₃₁"],
    context=r"$|A| = a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33} - a_{13}a_{22}a_{31}$.",
    alt="Six small grids showing the six products of a determinant of order three, three added and three subtracted.",
    checks=["Each grid has exactly one filled cell in every row and every column", "No two grids have the same filled cells",
            "The filled cells of each grid match the suffixes in its caption"],
)

I_SIGNS = concept_image(
    title="Pick the line with the most zeros",
    description=r"A chart of the signs $(-1)^{i+j}$ for a $3 \times 3$ determinant beside the determinant with rows $(4, 1, 6)$, $(0, 3, 0)$, $(2, 5, 7)$ whose second row is highlighted.",
    spec="White background, 16:9. Left: a 3 by 3 chart of square cells with rows '+ − +', '− + −', '+ − +'; plus cells tinted light blue (#0072B2), minus cells tinted light orange (#E69F00); caption below 'sign of position (i, j)'. Right: a 3 by 3 determinant between vertical bars with rows 4, 1, 6; 0, 3, 0; 2, 5, 7. A pink (#CC79A7) band covers the whole second row, tagged 'two zeros'.",
    labels=["+", "−", "sign of position (i, j)", "4", "1", "6", "0", "3", "2", "5", "7", "two zeros"],
    context=r"Expanding along $R_2$ leaves one term, $(-1)^{2+2} \cdot 3 \cdot \begin{vmatrix}4 & 6\\2 & 7\end{vmatrix}$. The sign chart is $(-1)^{i+j}$.",
    alt="A chessboard of plus and minus signs next to a determinant whose second row, with two zeros, is highlighted.",
    checks=["The four corner cells and the centre cell of the chart are plus", "The highlighted row is the second and has zeros in columns one and three",
            "The value of the determinant is not written"],
    must_not_show=["the value of the determinant"],
)

I_SCALE = concept_image(
    title="Scaling a matrix scales every row",
    description=r"The matrix $B$ of order $3$ beside the matrix $kB$, with each row of $kB$ tagged as $k$ times the row of $B$, and the question of how the two determinants are related.",
    spec="White background, 16:9. Left: the text 'B =' followed by a 3 by 3 matrix in square brackets with rows 'a₁ b₁ c₁', 'a₂ b₂ c₂', 'a₃ b₃ c₃' in ink #2B2B2B. Right: the text 'kB =' followed by a 3 by 3 matrix with rows 'ka₁ kb₁ kc₁', 'ka₂ kb₂ kc₂', 'ka₃ kb₃ kc₃' in blue #0072B2. To the right of each row of the second matrix a small pink (#CC79A7) tag 'row × k'. Centred below both matrices a large line '|kB| = ? × |B|'.",
    labels=["B =", "a₁", "b₁", "c₁", "a₂", "b₂", "c₂", "a₃", "b₃", "c₃", "kB =", "ka₁", "kb₁", "kc₁", "ka₂",
            "kb₂", "kc₂", "ka₃", "kb₃", "kc₃", "row × k", "|kB| = ? × |B|"],
    context=r"All three rows of $kB$ carry the factor $k$. The factor linking the determinants is left as a question for the card.",
    alt="A three by three matrix and its multiple by k, with the factor between their determinants left as a question mark.",
    checks=["Every one of the nine entries of the second matrix carries the factor k", "There are exactly three row tags",
            "The factor between the determinants is shown only as a question mark"],
    must_not_show=["any power of k"],
)

I_KEY = concept_image(
    title="Determinants of orders one, two and three",
    description=r"A concept map with the determinant at the centre linked to orders one, two and three, the choice of any row or column, and the rule $|kB| = k^n|B|$, with a warning that the bars do not mean modulus.",
    spec="White background, 16:9. Central rounded box 'det A = |A|'. Five rounded boxes around it, each joined by a grey (#6B7280) line: 'order 1: the entry itself', 'order 2: difference of diagonal products', 'order 3: expand along any row or column', 'signs follow (−1) to the power i + j', 'A = kB gives |A| = kⁿ|B|'. At the bottom a red orange (#D55E00) outlined strip with the text 'bars mean determinant, not modulus'.",
    labels=["det A = |A|", "order 1: the entry itself", "order 2: difference of diagonal products",
            "order 3: expand along any row or column", "signs follow (−1) to the power i + j",
            "A = kB gives |A| = kⁿ|B|", "bars mean determinant, not modulus"],
    context=r"Summary of 4.2: $|[a]| = a$; $a_{11}a_{22} - a_{21}a_{12}$; expansion along any line; signs $(-1)^{i+j}$; $|kB| = k^n|B|$ for $n = 1, 2, 3$.",
    alt="A concept map of determinants of orders one to three with a warning about the bar notation.",
    checks=["Five boxes are joined to the central box", "The scaling rule shows k raised to the order n"],
)

# ------------------------------------------------------------------ card videos
V101 = video(
    vid="C4-V101", title="Why Determinants?", concept="Chapter motivation: one number that belongs to a square matrix",
    pages="76",
    objective="Describe the question that leads to a determinant and name the main uses of determinants.",
    category=INTRO,
    scenes=[
        ("0:00-0:50", "Two equations, two unknowns. Before doing any solving, could a single number tell us whether there is exactly one answer? That question opens this chapter.",
         r"$a_1x + b_1y = c_1$ and $a_2x + b_2y = c_2$, written one below the other with a large question mark."),
        ("0:50-1:40", "You already know how to pack such a system into matrices. A square block holds the coefficients, one column holds the unknowns and another holds the constants.",
         r"$\begin{bmatrix}a_1 & b_1\\a_2 & b_2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix} = \begin{bmatrix}c_1\\c_2\end{bmatrix}$"),
        ("1:40-2:35", "Whether the solution is unique depends on a number built only from the square block: a one b two minus a two b one. That number belongs to the coefficient matrix and is called its determinant.",
         r"The four coefficients light up and combine into $a_1b_2 - a_2b_1$, tagged $\det A$."),
        ("2:35-3:30", "Determinants are used widely, in engineering, science, economics and social science. Here we study them up to order three, with real entries. They will give areas of triangles, inverses of matrices and solutions of linear equations.",
         "A road map with five stations: value of a determinant, area of a triangle, minors and cofactors, adjoint and inverse, systems of equations."),
    ],
    equations=[r"$\begin{bmatrix}a_1 & b_1\\a_2 & b_2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix} = \begin{bmatrix}c_1\\c_2\end{bmatrix}$",
               r"$a_1b_2 - a_2b_1$"],
    examples=NONE,
    pauses=[
        ("0:45", r"For $x + y = 3$ and $x - y = 1$, which square block of numbers would you lift out as the coefficients?",
         r"$\begin{bmatrix}1 & 1\\1 & -1\end{bmatrix}$"),
        ("2:30", "For three equations in three unknowns, what order will the coefficient block have?", r"$3 \times 3$"),
    ],
    takeaway="A square matrix can be given one number, its determinant, which carries important information about the matrix.",
    minutes=3.5,
    post_check=[
        (r"Write the coefficient matrix of $5x + 2y = 1$ and $3x + 4y = 6$.", r"$\begin{bmatrix}5 & 2\\3 & 4\end{bmatrix}$"),
        (r"Find $a_1b_2 - a_2b_1$ for the equations $7x - y = 2$ and $x + 3y = 9$.", r"$22$"),
    ],
    summary="Opens with the question of whether one number can decide that two linear equations have a unique solution, introduces the name determinant and sets out where the chapter goes.",
)

V102 = video(
    vid="C4-V102", title="Warm Up: Entries, Scalars, Quadratics", concept="Revision of earlier skills used by determinants",
    pages="76",
    objective="Recall entry notation, scalar multiples of a matrix, a trigonometric identity and the solving of a simple quadratic.",
    category=RECAP,
    scenes=[
        ("0:00-0:25", "Determinants lean on a few earlier habits. Let us switch them on with quick questions.",
         "Four headings: entries, scalar multiples, identity, quadratic equations."),
        ("0:25-1:05", "In a matrix, the first suffix of an entry is its row and the second is its column. A square matrix has as many rows as columns.",
         r"$\begin{bmatrix}4 & 9\\7 & 2\end{bmatrix}$ with $a_{12} = 9$ and $a_{21} = 7$ circled."),
        ("1:05-1:30", "Multiplying a matrix by a number multiplies every entry, not just one row. Pause and write the result before it appears.",
         r"$5\begin{bmatrix}1 & -2\\0 & 3\end{bmatrix}$"),
        ("1:30-1:50", "Every one of the four entries is multiplied by five.",
         r"$\begin{bmatrix}5 & -10\\0 & 15\end{bmatrix}$"),
        ("1:50-2:15", "The squares of sine and cosine of the same angle always add to one.",
         r"$\sin^2\theta + \cos^2\theta = 1$"),
        ("2:15-2:35", "Now the square of x is twelve. Pause and give every value of x.",
         r"$x^2 = 12$"),
        ("2:35-3:00", "A square equal to a positive number has two roots, one positive and one negative. Do not drop either of them.",
         r"$x = \pm 2\sqrt{3}$"),
    ],
    equations=[r"$kA = [ka_{ij}]$", r"$\sin^2\theta + \cos^2\theta = 1$", r"$x^2 = 12 \Rightarrow x = \pm 2\sqrt{3}$"],
    examples=NONE,
    pauses=[
        ("1:25", r"Find $5\begin{bmatrix}1 & -2\\0 & 3\end{bmatrix}$.", r"$\begin{bmatrix}5 & -10\\0 & 15\end{bmatrix}$"),
        ("2:30", r"Solve $x^2 = 12$.", r"$x = \pm 2\sqrt{3}$"),
    ],
    takeaway="Read entries row first, let a scalar reach every entry, and keep both square roots.",
    minutes=3,
    post_check=[
        (r"In $\begin{bmatrix}1 & 5 & 9\\2 & 6 & 7\end{bmatrix}$, what is $a_{23}$?", r"$7$"),
        (r"Solve $x^2 = 50$.", r"$x = \pm 5\sqrt{2}$"),
        (r"Factorise $x^2 - 5x + 6$.", r"$(x - 2)(x - 3)$"),
    ],
    summary="A short revision of entry notation, scalar multiples, the basic trigonometric identity and the two roots of a simple quadratic.",
)

V103 = video(
    vid="C4-V103", title="The Number That Decides Uniqueness", concept="Why the number a1b2 minus a2b1 decides whether two linear equations have a unique solution",
    pages="76",
    objective=r"Explain by elimination why $a_1b_2 - a_2b_1 \ne 0$ gives a unique solution.",
    category=DERIVE,
    scenes=[
        ("0:00-0:50", "Take two general equations. We want x alone, so we must get rid of y. Pause and decide what to multiply each equation by.",
         r"$a_1x + b_1y = c_1$ and $a_2x + b_2y = c_2$."),
        ("0:50-1:50", "Multiply the first by b two and the second by b one. Both now carry b one b two times y. Subtract and y is gone.",
         r"$(a_1b_2 - a_2b_1)x = c_1b_2 - c_2b_1$"),
        ("1:50-2:40", "Do the same to remove x. The very same number stands in front of y.",
         r"$(a_1b_2 - a_2b_1)y = a_1c_2 - a_2c_1$"),
        ("2:40-3:30", "If that number is not zero we may divide by it, and x and y are each fixed. There is exactly one solution.",
         r"$x = \frac{c_1b_2 - c_2b_1}{a_1b_2 - a_2b_1}$ and $y = \frac{a_1c_2 - a_2c_1}{a_1b_2 - a_2b_1}$ when $a_1b_2 - a_2b_1 \ne 0$."),
        ("3:30-4:30", "If the number is zero we cannot divide. Then either the two statements clash, so nothing satisfies them, or they say the same thing, so endlessly many pairs do. In neither case is the solution unique.",
         "Parallel lines tagged no solution; coinciding lines tagged infinitely many solutions."),
    ],
    equations=[r"$(a_1b_2 - a_2b_1)x = c_1b_2 - c_2b_1$", r"$(a_1b_2 - a_2b_1)y = a_1c_2 - a_2c_1$"],
    examples=NONE,
    pauses=[
        ("0:45", r"By what would you multiply each equation so that the terms in $y$ match?",
         r"The first by $b_2$ and the second by $b_1$."),
        ("3:25", r"What goes wrong with the last step if $a_1b_2 - a_2b_1 = 0$?",
         "Division by zero is not allowed, so the equations do not fix a single pair."),
    ],
    takeaway=r"A pair of linear equations has a unique solution exactly when $a_1b_2 - a_2b_1 \ne 0$.",
    minutes=4.5,
    post_check=[
        (r"For $3x + 6y = 1$ and $x + 2y = 4$, find $a_1b_2 - a_2b_1$. Is there a unique solution?",
         r"$0$, so there is no unique solution."),
        (r"For which value of $k$ do $kx + 2y = 1$ and $3x + y = 5$ fail to have a unique solution?", r"$k = 6$"),
    ],
    summary="Removes one unknown at a time from two general linear equations and shows that the same number, a one b two minus a two b one, decides whether the solution is unique.",
)

V104 = video(
    vid="C4-V104", title="A Function from Matrices to Numbers", concept="The determinant of a square matrix, its notation and domain",
    pages="76 to 77",
    objective="State what the determinant of a square matrix is and use its notation correctly.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:55", "To every square matrix we can attach one number, real or complex, called its determinant. Think of a machine: a square matrix goes in and one number comes out.",
         r"A box labelled $f$; matrices of order $1$, $2$ and $3$ enter, one number leaves each time."),
        ("0:55-1:45", "In function language, the domain is the set of square matrices, the values are numbers, and f of A equals k. A given matrix never receives two different determinants.",
         r"$f : M \to K$, $f(A) = k$, with $A \in M$ and $k \in K$."),
        ("1:45-2:35", "We write det A, or A between two vertical bars, or the capital Greek letter delta. Matrices keep square brackets, determinants take straight bars.",
         r"$A = \begin{bmatrix}a & b\\c & d\end{bmatrix}$ and $|A| = \begin{vmatrix}a & b\\c & d\end{vmatrix} = \det A$."),
        ("2:35-3:30", "Two warnings. The bars around a matrix are read as determinant, never as modulus. And a matrix that is not square has no determinant at all.",
         r"$|A|$ read aloud as determinant of $A$; a $2 \times 3$ matrix is crossed out."),
    ],
    equations=[r"$f : M \to K$, $f(A) = |A|$", r"$|A| = \det A = \Delta$"],
    examples=NONE,
    pauses=[
        ("1:40", "If two different matrices go in, must two different numbers come out?",
         "No. Each matrix gets exactly one number, but different matrices may share it."),
        ("2:33", r"A matrix has order $3 \times 2$. From the definition, can we speak of its determinant?",
         "No, because it is not square."),
    ],
    takeaway="The determinant is a function that gives each square matrix exactly one number.",
    minutes=3.5,
    post_check=[
        (r"A matrix has $9$ elements. For which of the orders $1 \times 9$, $3 \times 3$ and $9 \times 1$ does it have a determinant?",
         r"Only $3 \times 3$."),
        (r"A matrix has $2$ rows and $6$ elements. Does it have a determinant?", r"No, its order is $2 \times 3$."),
    ],
    summary="Presents the determinant as a function from square matrices to numbers, fixes the notation and warns that the bars are not a modulus sign.",
)

V105 = video(
    vid="C4-V105", title="Determinants of Order One and Two", concept="Definitions of the determinant for orders one and two",
    pages="77",
    objective="Evaluate determinants of orders one and two directly from their definitions.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "A matrix of order one holds a single entry, and its determinant is defined to be that entry, sign included. Pause on this one: the entry is minus thirteen.",
         r"$A = [-13]$ with an empty box after $|A| =$."),
        ("0:50-1:40", "So the determinant is minus thirteen. The bars did not remove the sign.",
         r"$|A| = -13$"),
        ("1:40-2:40", "For order two, multiply the entries on the diagonal from top left, then subtract the product on the other diagonal.",
         r"$\begin{vmatrix}a_{11} & a_{12}\\a_{21} & a_{22}\end{vmatrix} = a_{11}a_{22} - a_{21}a_{12}$ with two crossing arrows."),
        ("2:40-2:55", "Your turn. First row six, three, second row five, one. Pause and evaluate it.",
         r"$\begin{vmatrix}6 & 3\\5 & 1\end{vmatrix}$"),
        ("2:55-3:30", "Six times one is six. Five times three is fifteen. Six minus fifteen is minus nine, a negative determinant, and that is perfectly allowed.",
         r"$= 6 - 15 = -9$"),
    ],
    equations=[r"$|[a]| = a$", r"$\begin{vmatrix}a_{11} & a_{12}\\a_{21} & a_{22}\end{vmatrix} = a_{11}a_{22} - a_{21}a_{12}$"],
    examples=NONE,
    pauses=[
        ("0:48", r"For $A = [-13]$, what is $|A|$?", r"$-13$"),
        ("2:50", r"Evaluate $\begin{vmatrix}6 & 3\\5 & 1\end{vmatrix}$.", r"$-9$"),
    ],
    takeaway=r"Order one gives the entry itself; order two gives $a_{11}a_{22} - a_{21}a_{12}$, which may be positive, negative or zero.",
    minutes=3.5,
    post_check=[
        (r"Find the determinant of $\begin{bmatrix}4 & 7\\2 & 3\end{bmatrix}$.", r"$-2$"),
        (r"Evaluate $\begin{vmatrix}0 & -3\\5 & 8\end{vmatrix}$.", r"$15$"),
    ],
    summary="Defines the determinant of order one and order two, shows the two diagonal products and stresses that the value keeps its sign.",
)

V106 = video(
    vid="C4-V106", title="Expansion Along the First Row", concept="Reducing a determinant of order three to determinants of order two",
    pages="77 to 79",
    objective="Carry out the expansion of a determinant of order three along its first row.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "A determinant of order three is found by writing it in terms of determinants of order two. We walk along the first row, one entry at a time.",
         r"$\begin{vmatrix}3 & 2 & 1\\1 & 4 & 2\\2 & 1 & 5\end{vmatrix}$ with the first row highlighted."),
        ("0:50-1:55", "Take the first entry, three. Its position is row one, column one, so the sign is minus one to the power two, which is plus. Cross out its row and its column. Four numbers survive.",
         r"$(-1)^{1+1} \cdot 3 \cdot \begin{vmatrix}4 & 2\\1 & 5\end{vmatrix}$"),
        ("1:55-2:15", "Now the second entry, two, in column two. Pause and decide its sign and its small determinant.",
         r"The entry $2$ in row $1$, column $2$ is circled."),
        ("2:15-2:50", "The sign is minus, because one plus two is odd. Deleting row one and column two leaves one, two, two, five.",
         r"$(-1)^{1+2} \cdot 2 \cdot \begin{vmatrix}1 & 2\\2 & 5\end{vmatrix}$"),
        ("2:50-3:40", "The third entry, one, has a plus sign again.",
         r"$(-1)^{1+3} \cdot 1 \cdot \begin{vmatrix}1 & 4\\2 & 1\end{vmatrix}$"),
        ("3:40-4:10", "The three small determinants are eighteen, one and minus seven. Attach the signed entries and pause to total the three terms.",
         r"$3(18) - 2(1) + 1(-7)$"),
        ("4:10-5:00", "Three times eighteen is fifty four, then subtract two, then subtract seven. The value is forty five.",
         r"$= 54 - 2 - 7 = 45$"),
    ],
    equations=[r"$|A| = a_{11}\begin{vmatrix}a_{22} & a_{23}\\a_{32} & a_{33}\end{vmatrix} - a_{12}\begin{vmatrix}a_{21} & a_{23}\\a_{31} & a_{33}\end{vmatrix} + a_{13}\begin{vmatrix}a_{21} & a_{22}\\a_{31} & a_{32}\end{vmatrix}$"],
    examples=NONE,
    pauses=[
        ("2:10", r"What sign and which determinant of order two go with the entry in row $1$, column $2$?",
         r"A minus sign with $\begin{vmatrix}1 & 2\\2 & 5\end{vmatrix}$."),
        ("4:00", r"Add $3(18) - 2(1) + 1(-7)$.", r"$45$"),
    ],
    takeaway="Each entry of the first row is multiplied by its sign and by the determinant left after deleting its row and column; the three terms are added.",
    minutes=5,
    post_check=[
        (r"Evaluate $\begin{vmatrix}1 & 1 & 2\\0 & 3 & 1\\2 & 0 & 4\end{vmatrix}$ along the first row.", r"$2$"),
        (r"Evaluate $\begin{vmatrix}2 & 0 & 0\\5 & 3 & 0\\1 & 7 & 4\end{vmatrix}$ along the first row.", r"$24$"),
    ],
    summary="Works through the four steps of expanding a determinant of order three along its first row on a numerical determinant.",
)

V107 = video(
    vid="C4-V107", title="Why Every Row and Column Agrees", concept="Equality of the expansions along different rows and columns",
    pages="79 to 80",
    objective="Verify that expansions along different lines produce the same six terms.",
    category=DERIVE,
    scenes=[
        ("0:00-0:45", "Along the first row we get six products of three letters, three added and three subtracted. Call this list one. Does another line give the same list?",
         r"List (1): $a_{11}a_{22}a_{33} - a_{11}a_{32}a_{23} - a_{12}a_{21}a_{33} + a_{12}a_{31}a_{23} + a_{13}a_{21}a_{32} - a_{13}a_{31}a_{22}$."),
        ("0:45-1:25", "Expand along the second row. The signs now run minus, plus, minus. The first term uses a two one. Pause before the second term and find its small determinant.",
         r"$-a_{21}(a_{12}a_{33} - a_{32}a_{13})$"),
        ("1:25-2:05", "Cross out row two and one column each time. The second and third terms complete the expansion.",
         r"$-a_{21}(a_{12}a_{33} - a_{32}a_{13}) + a_{22}(a_{11}a_{33} - a_{31}a_{13}) - a_{23}(a_{11}a_{32} - a_{31}a_{12})$"),
        ("2:05-2:50", "Open the brackets and reorder the letters. Pause and match each product with list one, sign and all.",
         "The six products are ticked one by one against list (1)."),
        ("2:50-4:10", "Now expand down the first column. The signs are plus, minus, plus. Opening the brackets gives the same six products once more.",
         r"$a_{11}(a_{22}a_{33} - a_{23}a_{32}) - a_{21}(a_{12}a_{33} - a_{13}a_{32}) + a_{31}(a_{12}a_{23} - a_{13}a_{22})$"),
        ("4:10-5:00", "The third row and the second and third columns behave the same way, and checking them is your exercise. So a determinant has one value, whichever of the six lines you choose.",
         "Six arrows, one for each row and column, all pointing at a single value."),
    ],
    equations=[r"$|A| = a_{11}a_{22}a_{33} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{13}a_{22}a_{31}$"],
    examples=NONE,
    pauses=[
        ("1:20", r"Along the second row, which determinant of order two multiplies $a_{22}$?",
         r"$\begin{vmatrix}a_{11} & a_{13}\\a_{31} & a_{33}\end{vmatrix}$"),
        ("2:30", r"After opening the brackets, with what sign does $a_{23}a_{31}a_{12}$ appear?",
         "With a plus sign, as in list (1)."),
    ],
    takeaway="Expanding along any of the three rows or three columns gives the same value.",
    minutes=5,
    post_check=[
        ("Expansion along the first row of a determinant of order three gives $17$. What does expansion along the third column give?", r"$17$"),
        (r"Can $a_{11}a_{21}a_{33}$ be a term of a determinant of order three?",
         "No. It takes two entries from the first column."),
    ],
    summary="Expands the general determinant of order three along the second row and the first column and matches both results with the expansion along the first row.",
)

V108 = video(
    vid="C4-V108", title="Choosing the Line and Its Signs", concept="Expanding along the line with most zeros and the rule of signs",
    pages="80",
    objective=r"Choose a convenient row or column and attach the correct sign $(-1)^{i+j}$ to each term.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "All six lines give the same value, so we may be lazy in a clever way. Look at this determinant and pick the line that will cost the least work.",
         r"$\begin{vmatrix}5 & 1 & 0\\2 & 3 & 0\\4 & 6 & 2\end{vmatrix}$"),
        ("0:50-1:50", "The third column has two zeros. Two of its three terms vanish before we calculate anything.",
         "The third column is shaded and two of its terms are struck through."),
        ("1:50-2:45", "Instead of working out powers of minus one, remember the pattern. If i plus j is even, multiply by plus one. If it is odd, by minus one. The signs form a chessboard.",
         r"$\begin{bmatrix}+ & - & +\\- & + & -\\+ & - & +\end{bmatrix}$"),
        ("2:45-3:20", "Only the entry two in row three, column three survives, with a plus sign. Pause and finish the calculation.",
         r"$+2\begin{vmatrix}5 & 1\\2 & 3\end{vmatrix}$"),
        ("3:20-4:00", "Fifteen minus two is thirteen, and two times thirteen is twenty six. The zeros saved two whole terms.",
         r"$= 2(15 - 2) = 26$"),
    ],
    equations=[r"$(-1)^{i+j} = +1$ if $i + j$ is even and $-1$ if $i + j$ is odd"],
    examples=NONE,
    pauses=[
        ("0:48", "Which row or column would you expand along, and why?", "The third column, because it has two zeros."),
        ("3:15", r"Finish: what is $2\begin{vmatrix}5 & 1\\2 & 3\end{vmatrix}$?", r"$26$"),
    ],
    takeaway=r"Expand along the line with the most zeros and take each sign from the parity of $i + j$.",
    minutes=4,
    post_check=[
        (r"Evaluate $\begin{vmatrix}4 & 2 & 9\\0 & 7 & 0\\5 & 1 & 3\end{vmatrix}$ along a convenient line.", r"$-231$"),
        (r"Evaluate $\begin{vmatrix}0 & 1 & 2\\0 & 3 & 4\\5 & 6 & 7\end{vmatrix}$ along a convenient line.", r"$-10$"),
    ],
    summary="Shows how zeros shorten an expansion and how the signs follow a chessboard pattern decided by the row and column numbers.",
)

V109 = video(
    vid="C4-V109", title="What Happens to the Determinant of kB", concept=r"The determinant of a scalar multiple of a matrix of order up to three",
    pages="80",
    objective=r"Explain why $|kB| = k^n|B|$ for a square matrix $B$ of order $n = 1, 2, 3$.",
    category=DERIVE,
    scenes=[
        ("0:00-0:55", "Double every entry of a matrix. Does its determinant double? Look at these two matrices, where A is twice B, and predict before we compute.",
         r"$A = \begin{bmatrix}2 & 2\\4 & 0\end{bmatrix}$ and $B = \begin{bmatrix}1 & 1\\2 & 0\end{bmatrix}$."),
        ("0:55-1:45", "The determinant of A is minus eight and that of B is minus two. The factor is four, that is two squared, not two.",
         r"$|A| = -8$, $|B| = -2$, $|A| = 2^2|B|$."),
        ("1:45-2:45", "Why a square? Every product in a determinant of order two takes one entry from each of the two rows, and each of those entries brought a factor k.",
         r"$(ka)(kd) - (kc)(kb) = k^2(ad - bc)$"),
        ("2:45-4:00", "For order three, each of the six products takes one entry from each of three rows, so every product gains k three times. For order one there is a single factor.",
         r"$(ka_{11})(ka_{22})(ka_{33}) = k^3a_{11}a_{22}a_{33}$ and $|kB| = k^n|B|$."),
    ],
    equations=[r"$A = kB \Rightarrow |A| = k^n|B|$, $n = 1, 2, 3$"],
    examples=NONE,
    pauses=[
        ("0:52", r"Predict: is $|A|$ twice $|B|$ here, or something else?", r"$|A| = 4|B|$"),
        ("2:43", r"How many factors of $k$ will each product of a determinant of order three pick up?", "Three, one from each row."),
    ],
    takeaway=r"Multiplying a square matrix of order $n$ by $k$ multiplies its determinant by $k^n$.",
    minutes=4,
    post_check=[
        (r"$A$ is of order $3$ with $A = 4B$ and $|B| = \frac{1}{2}$. Find $|A|$.", r"$32$"),
        (r"$B$ is of order $2$ with $|B| = 3$. Find $|5B|$.", r"$75$"),
    ],
    summary="Compares the determinants of a matrix and its double, then explains the factor k to the power n by counting one factor from each row.",
)

V110 = video(
    vid="C4-V110", title="Look Back: Three Traps in Expansion", concept="Recap of determinants and correction of common mistakes",
    pages="76 to 82",
    objective="Diagnose mistakes about the bar notation, scalar multiples and expansion signs.",
    category=RECAP,
    scenes=[
        ("0:00-1:00", "Trap one: treating the bars as a modulus. A student writes a positive value for this determinant. Compute it yourself first.",
         r"$\begin{vmatrix}2 & 5\\3 & 1\end{vmatrix}$ with the claim that it equals $13$."),
        ("1:00-1:25", "It is two minus fifteen, which is minus thirteen. The sign is part of the answer.",
         r"$2 - 15 = -13$"),
        ("1:25-2:20", "Trap two: the determinant of five times a matrix is claimed to be five times the determinant. Test it on the identity matrix of order two.",
         r"$|5I|$ beside $5|I|$ for $I$ of order $2$."),
        ("2:20-2:45", "Five I has determinant twenty five, while five times one is only five. Each row carries a factor five.",
         r"$|5I| = 25$ but $5|I| = 5$."),
        ("2:45-3:30", "Trap three: starting every expansion with plus. Along the second row the signs are minus, plus, minus. Check the position before you write the sign.",
         r"The sign chart with the second row circled."),
    ],
    equations=[r"$|kB| = k^n|B|$", r"$(-1)^{i+j}$"],
    examples=NONE,
    pauses=[
        ("0:55", r"What is the true value of $\begin{vmatrix}2 & 5\\3 & 1\end{vmatrix}$?", r"$-13$"),
        ("2:15", r"For $I$ of order $2$, find $|5I|$.", r"$25$"),
    ],
    takeaway="Keep the sign of the value, raise the scalar to the power of the order, and read each expansion sign from its position.",
    minutes=3.5,
    post_check=[
        (r"Find $|A|$ for $A = [-4]$.", r"$-4$"),
        (r"$A$ is of order $3$ and $|A| = 5$. Find $|-A|$.", r"$-5$"),
        (r"For $I$ of order $3$, find $|2I|$.", r"$8$"),
    ],
    summary="Revisits three frequent errors, about the meaning of the bars, the effect of a scalar and the signs in an expansion, each with a counter example.",
)


# ------------------------------------------------------------------ question videos
def solved(vid, title, concept_, pages, objective, scenes, equations, example, pauses, takeaway, minutes,
           post_check, summary):
    return video(vid=vid, title=title, concept=concept_, pages=pages, objective=objective, category=SOLVED,
                 scenes=scenes, equations=equations, examples=[example], pauses=pauses, takeaway=takeaway,
                 minutes=minutes, post_check=post_check, summary=summary)


Q_EG1 = solved(
    "C4-V151", "Solved: A Determinant of Order Two", "Evaluating a numerical determinant of order two", "77",
    "Evaluate a determinant of order two that contains a negative entry.",
    [
        ("0:00-0:30", "Evaluate the determinant with first row two, four and second row minus one, two. Pause and try it before watching.",
         r"$\begin{vmatrix}2 & 4\\-1 & 2\end{vmatrix}$"),
        ("0:30-1:10", "Multiply down the diagonal from the top left, two times two. Then subtract the product on the other diagonal, four times minus one. Pause and finish, watching the double sign.",
         r"$= 2(2) - 4(-1)$"),
        ("1:10-2:00", "Subtracting minus four adds four. Four plus four is eight, so the determinant is eight. Bracketing the negative entry keeps the sign safe.",
         r"$= 4 + 4 = 8$"),
    ],
    [r"$\begin{vmatrix}2 & 4\\-1 & 2\end{vmatrix} = 2(2) - 4(-1)$"], "Example 1",
    [("0:25", "Which two products will you form, and what do you do with the second one?",
      r"$2 \times 2$ and $4 \times (-1)$; the second is subtracted from the first."),
     ("1:05", "Finish the calculation. What is the value?", r"$8$")],
    "Subtract the second diagonal product, with its own sign kept inside brackets.", 2,
    [(r"Evaluate $\begin{vmatrix}3 & 5\\-2 & 1\end{vmatrix}$.", r"$13$"),
     (r"Evaluate $\begin{vmatrix}-3 & 2\\-4 & -1\end{vmatrix}$.", r"$11$")],
    "Evaluates a numerical determinant of order two, taking care with the subtraction of a negative product.",
)

Q_EG2 = solved(
    "C4-V152", "Solved: A Determinant with x", "Evaluating a determinant of order two with algebraic entries", "77",
    "Evaluate a determinant of order two whose entries are linear expressions in x.",
    [
        ("0:00-0:30", "Evaluate the determinant with first row x, x plus one and second row x minus one, x. Pause and try it.",
         r"$\begin{vmatrix}x & x + 1\\x - 1 & x\end{vmatrix}$"),
        ("0:30-1:15", "Apply the same rule as with numbers. The first product is x times x. The second is x plus one times x minus one, and the whole of it is subtracted, so it stays in a bracket.",
         r"$= x(x) - (x + 1)(x - 1)$"),
        ("1:15-1:50", "The second product is a difference of squares. Keep the bracket while you expand it, then pause and simplify.",
         r"$= x^2 - (x^2 - 1)$"),
        ("1:50-2:30", "The squares cancel and plus one remains. The determinant equals one for every value of x.",
         r"$= x^2 - x^2 + 1 = 1$"),
    ],
    [r"$x(x) - (x + 1)(x - 1) = 1$"], "Example 2",
    [("0:25", "Write the two products before they appear on the board.", r"$x \cdot x$ and $(x + 1)(x - 1)$."),
     ("1:45", r"Simplify $x^2 - (x^2 - 1)$.", r"$1$")],
    "Treat expressions exactly like numbers and bracket the whole product that is subtracted.", 2.5,
    [(r"Evaluate $\begin{vmatrix}x & x + 2\\x - 2 & x\end{vmatrix}$.", r"$4$"),
     (r"Evaluate $\begin{vmatrix}a + 1 & a\\a & a - 1\end{vmatrix}$.", r"$-1$")],
    "Evaluates a determinant of order two with entries in x and simplifies the result fully.",
)

Q_EG3 = solved(
    "C4-V153", "Solved: Let the Zeros Work", "Expanding a determinant of order three along a column with two zeros", "80",
    "Choose a column with zeros and evaluate a determinant of order three.",
    [
        ("0:00-0:35", "Evaluate delta, with rows one, two, four; minus one, three, zero; four, one, zero. Pause and decide how you would attack it.",
         r"$\Delta = \begin{vmatrix}1 & 2 & 4\\-1 & 3 & 0\\4 & 1 & 0\end{vmatrix}$"),
        ("0:35-1:20", "The third column holds two zeros, so expand along it. The entry four sits in row one, column three, an even position. The other two terms carry a factor zero.",
         r"$\Delta = 4\begin{vmatrix}-1 & 3\\4 & 1\end{vmatrix} - 0\begin{vmatrix}1 & 2\\4 & 1\end{vmatrix} + 0\begin{vmatrix}1 & 2\\-1 & 3\end{vmatrix}$"),
        ("1:20-2:00", "Only one small determinant is left to work out. Pause and compute it, then multiply by four.",
         r"$4\begin{vmatrix}-1 & 3\\4 & 1\end{vmatrix}$"),
        ("2:00-2:45", "Minus one times one is minus one, and four times three is twelve. Minus one minus twelve is minus thirteen. Four times that is minus fifty two.",
         r"$\Delta = 4(-1 - 12) - 0 + 0 = -52$"),
    ],
    [r"$\Delta = 4(-1 - 12) = -52$"], "Example 3",
    [("0:30", "Which row or column would you expand along?", "The third column, which has two zeros."),
     ("1:55", r"Compute $\Delta$ from the one surviving term.", r"$-52$")],
    "A line with two zeros reduces an expansion of order three to a single determinant of order two.", 2.75,
    [(r"Evaluate $\begin{vmatrix}2 & 5 & 1\\0 & 3 & 0\\4 & 1 & 6\end{vmatrix}$.", r"$24$"),
     (r"Evaluate $\begin{vmatrix}1 & 7 & 2\\4 & 0 & 5\\3 & 0 & 8\end{vmatrix}$.", r"$-119$")],
    "Evaluates a determinant of order three by expanding along the third column, which has two zeros.",
)

Q_EG4 = solved(
    "C4-V154", "Solved: A Trigonometric Determinant", "Expanding a determinant with sines and cosines", "80 to 81",
    "Evaluate a determinant of order three with trigonometric entries by expansion along a row.",
    [
        ("0:00-0:35", "Evaluate delta, with rows zero, sine alpha, minus cos alpha; minus sine alpha, zero, sine beta; cos alpha, minus sine beta, zero. Pause and try it.",
         r"$\Delta = \begin{vmatrix}0 & \sin\alpha & -\cos\alpha\\-\sin\alpha & 0 & \sin\beta\\\cos\alpha & -\sin\beta & 0\end{vmatrix}$"),
        ("0:35-1:35", "Expand along the first row. The signs are plus, minus, plus, and the third entry itself is negative, so its term appears with a minus.",
         r"$\Delta = 0\begin{vmatrix}0 & \sin\beta\\-\sin\beta & 0\end{vmatrix} - \sin\alpha\begin{vmatrix}-\sin\alpha & \sin\beta\\\cos\alpha & 0\end{vmatrix} - \cos\alpha\begin{vmatrix}-\sin\alpha & 0\\\cos\alpha & -\sin\beta\end{vmatrix}$"),
        ("1:35-2:20", "The first term is killed by its zero. Evaluate the other two small determinants with care. Pause before they are filled in.",
         r"$\Delta = 0 - \sin\alpha(\,\ldots) - \cos\alpha(\,\ldots)$"),
        ("2:20-3:00", "We get minus sine alpha times minus sine beta cos alpha, and minus cos alpha times sine alpha sine beta. Pause once more and add them.",
         r"$= -\sin\alpha(0 - \sin\beta\cos\alpha) - \cos\alpha(\sin\alpha\sin\beta - 0)$"),
        ("3:00-3:30", "The two products are equal and opposite, so the determinant is zero whatever alpha and beta are.",
         r"$= \sin\alpha\sin\beta\cos\alpha - \cos\alpha\sin\alpha\sin\beta = 0$"),
    ],
    [r"$\Delta = \sin\alpha\sin\beta\cos\alpha - \cos\alpha\sin\alpha\sin\beta = 0$"], "Example 4",
    [("0:30", "Along which row will you expand, and what are the three signs?", r"The first row, with signs $+, -, +$."),
     ("1:55", r"Evaluate $\begin{vmatrix}-\sin\alpha & \sin\beta\\\cos\alpha & 0\end{vmatrix}$.", r"$-\sin\beta\cos\alpha$"),
     ("2:55", r"Add the two surviving terms. What is $\Delta$?", r"$0$")],
    "Keep the sign of the position and the sign of the entry separate, then look for terms that cancel.", 3.5,
    [(r"Evaluate $\begin{vmatrix}0 & p\\-p & 0\end{vmatrix}$.", r"$p^2$"),
     (r"Evaluate $\begin{vmatrix}0 & 2 & -3\\-2 & 0 & 4\\3 & -4 & 0\end{vmatrix}$.", r"$0$")],
    "Expands a determinant with sines and cosines along the first row and simplifies the surviving terms.",
)

Q_EG5 = solved(
    "C4-V155", "Solved: Find x from Two Determinants", "Solving an equation between two determinants of order two", "81",
    "Form and solve an equation obtained from two equal determinants.",
    [
        ("0:00-0:30", "Find the values of x for which the determinant with rows three, x and x, one equals the determinant with rows three, two and four, one. Pause and try.",
         r"$\begin{vmatrix}3 & x\\x & 1\end{vmatrix} = \begin{vmatrix}3 & 2\\4 & 1\end{vmatrix}$"),
        ("0:30-1:20", "Each side is just a number or an expression. Expand both sides by the rule for order two. Pause and write the equation yourself.",
         r"Two empty boxes under the two sides, joined by an equals sign."),
        ("1:20-1:55", "The left side is three minus x squared and the right side is three minus eight. So x squared equals eight. Pause and give all values of x.",
         r"$3 - x^2 = 3 - 8$, so $x^2 = 8$."),
        ("1:55-2:30", "A positive square has two roots, so x is plus or minus two root two. Both satisfy the original equation.",
         r"$x = \pm 2\sqrt{2}$"),
    ],
    [r"$3 - x^2 = 3 - 8 \Rightarrow x^2 = 8$"], "Example 5",
    [("0:28", "Try the whole question. What must be done to each side first?", "Expand each determinant by the rule for order two."),
     ("1:15", "Expand both sides. What equation do you get?", r"$3 - x^2 = 3 - 8$"),
     ("1:50", "Which values of $x$ satisfy it?", r"$x = \pm 2\sqrt{2}$")],
    "Expand both determinants, solve the resulting equation and keep every root.", 2.5,
    [(r"Find $x$ if $\begin{vmatrix}x & 4\\1 & x\end{vmatrix} = \begin{vmatrix}5 & 1\\9 & 3\end{vmatrix}$.", r"$x = \pm\sqrt{10}$"),
     (r"Find $x$ if $\begin{vmatrix}2 & x\\x & 5\end{vmatrix} = 1$.", r"$x = \pm 3$")],
    "Turns an equality of two determinants into a quadratic equation and keeps both roots.",
)

Q_E1 = solved(
    "C4-V156", "Solved: Two Negative Entries", "Evaluating a determinant of order two with negative entries", "81",
    "Evaluate a determinant of order two in which both diagonal products involve negative entries.",
    [
        ("0:00-0:30", "Evaluate the determinant with first row two, four and second row minus five, minus one. Pause and try it.",
         r"$\begin{vmatrix}2 & 4\\-5 & -1\end{vmatrix}$"),
        ("0:30-1:10", "Write both products with every negative number in a bracket. Pause and give the sign of each product.",
         r"$= (2)(-1) - (-5)(4)$"),
        ("1:10-2:00", "Both products are negative: minus two and minus twenty. Subtracting minus twenty adds twenty, giving eighteen.",
         r"$= -2 + 20 = 18$"),
    ],
    [r"$(2)(-1) - (-5)(4) = 18$"], "Exercise 4.1 Q1",
    [("0:25", "Which product comes first, and which is subtracted?", r"$2 \times (-1)$ comes first and $(-5) \times 4$ is subtracted."),
     ("1:05", "What is the value of the determinant?", r"$18$")],
    "Bracket negative entries so that the subtraction in the rule is not lost.", 2,
    [(r"Evaluate $\begin{vmatrix}-3 & -2\\4 & 5\end{vmatrix}$.", r"$-7$"),
     (r"Evaluate $\begin{vmatrix}6 & -1\\-2 & -4\end{vmatrix}$.", r"$-26$")],
    "Evaluates a determinant of order two with negative entries by bracketing each product.",
)

Q_E2 = solved(
    "C4-V157", "Solved: Rotation and Polynomial Entries", "Determinants of order two with trigonometric and polynomial entries", "81",
    "Evaluate determinants of order two with trigonometric and polynomial entries and simplify fully.",
    [
        ("0:00-0:35", "Two determinants to evaluate. The first has rows cos theta, minus sine theta and sine theta, cos theta. The second has rows x squared minus x plus one, x minus one and x plus one, x plus one. Pause and try both.",
         r"(i) $\begin{vmatrix}\cos\theta & -\sin\theta\\\sin\theta & \cos\theta\end{vmatrix}$ (ii) $\begin{vmatrix}x^2 - x + 1 & x - 1\\x + 1 & x + 1\end{vmatrix}$"),
        ("0:35-1:35", "In the first, the product of the sines carries a minus from the entry and another minus from the rule. Pause and simplify to a single number.",
         r"(i) $= \cos\theta\cos\theta - (\sin\theta)(-\sin\theta) = \cos^2\theta + \sin^2\theta$"),
        ("1:35-2:35", "The identity gives one. In the second, subtract the product of x plus one and x minus one from the product of x squared minus x plus one and x plus one.",
         r"(i) $= 1$. (ii) $= (x^2 - x + 1)(x + 1) - (x + 1)(x - 1)$"),
        ("2:35-3:05", "The first product is the factorised form of x cubed plus one. The second is x squared minus one. Pause and subtract.",
         r"$= (x^3 + 1) - (x^2 - 1)$"),
        ("3:05-3:30", "The result is x cubed minus x squared plus two. Notice the constant: one minus minus one is two.",
         r"$= x^3 - x^2 + 2$"),
    ],
    [r"$\cos^2\theta + \sin^2\theta = 1$", r"$(x^3 + 1) - (x^2 - 1) = x^3 - x^2 + 2$"], "Exercise 4.1 Q2",
    [("0:30", "In part (i), which two products do you form?", r"$\cos\theta \cdot \cos\theta$ and $\sin\theta \cdot (-\sin\theta)$."),
     ("1:30", r"What single number is $\cos^2\theta + \sin^2\theta$ here?", r"$1$"),
     ("3:00", r"Subtract: $(x^3 + 1) - (x^2 - 1)$.", r"$x^3 - x^2 + 2$")],
    "Apply the order two rule first and only then use identities and expand.", 3.5,
    [(r"Evaluate $\begin{vmatrix}\sec\theta & \tan\theta\\\tan\theta & \sec\theta\end{vmatrix}$.", r"$1$"),
     (r"Evaluate $\begin{vmatrix}x + 2 & x\\x & x - 2\end{vmatrix}$.", r"$-4$")],
    "Evaluates one determinant with sines and cosines and one with polynomial entries, simplifying with an identity and by expanding.",
)

Q_E3 = solved(
    "C4-V158", "Solved: Doubling a Matrix of Order Two", r"Verifying that the determinant of 2A is four times that of A", "81",
    r"Verify $|2A| = 4|A|$ for a given matrix of order two by computing both sides.",
    [
        ("0:00-0:30", "A has rows one, two and four, two. Show that the determinant of two A is four times the determinant of A. Pause and plan both sides.",
         r"$A = \begin{bmatrix}1 & 2\\4 & 2\end{bmatrix}$. Show $|2A| = 4|A|$."),
        ("0:30-1:15", "Take the two sides separately. For the left side, first build two A, doubling all four entries. Pause and write it.",
         r"Left side: $|2A|$. Right side: $4|A|$."),
        ("1:15-2:00", "Here is two A. Now evaluate its determinant, and also four times the determinant of A. Pause and compute both.",
         r"$2A = \begin{bmatrix}2 & 4\\8 & 4\end{bmatrix}$"),
        ("2:00-2:45", "The left side is eight minus thirty two, minus twenty four. The determinant of A is two minus eight, minus six, and four times that is also minus twenty four. The sides agree.",
         r"$|2A| = 8 - 32 = -24$ and $4|A| = 4(2 - 8) = -24$."),
    ],
    [r"$|2A| = -24 = 4(-6) = 4|A|$"], "Exercise 4.1 Q3",
    [("0:25", "Try the proof. What is a safe plan for showing that two sides are equal?", "Evaluate each side on its own and compare the results."),
     ("1:05", r"Write the matrix $2A$.", r"$\begin{bmatrix}2 & 4\\8 & 4\end{bmatrix}$"),
     ("1:55", r"Compute $|2A|$ and $4|A|$.", r"Both equal $-24$.")],
    "To show an equality, evaluate each side on its own and compare.", 2.75,
    [(r"For $P = \begin{bmatrix}3 & 1\\5 & 2\end{bmatrix}$, find $|2P|$.", r"$4$"),
     (r"$Q$ is of order $2$ with $|Q| = -5$. Find $|4Q|$.", r"$-80$")],
    "Computes both sides of the identity for the determinant of twice a given two by two matrix.",
)

Q_E4 = solved(
    "C4-V159", "Solved: Tripling a Matrix of Order Three", r"Verifying that the determinant of 3A is twenty seven times that of A", "81",
    r"Verify $|3A| = 27|A|$ for a given matrix of order three.",
    [
        ("0:00-0:35", "A has rows one, zero, one; zero, one, two; zero, zero, four. Show that the determinant of three A is twenty seven times the determinant of A. Pause and try.",
         r"$A = \begin{bmatrix}1 & 0 & 1\\0 & 1 & 2\\0 & 0 & 4\end{bmatrix}$. Show $|3A| = 27|A|$."),
        ("0:35-1:25", "The first column has two zeros, so both determinants are quick along it. First the determinant of A. Pause and find it.",
         r"$|A| = 1\begin{vmatrix}1 & 2\\0 & 4\end{vmatrix} - 0 + 0$"),
        ("1:25-2:15", "The determinant of A is four. Now triple all nine entries and expand along the first column again. Pause and evaluate.",
         r"$|A| = 4$; $3A = \begin{bmatrix}3 & 0 & 3\\0 & 3 & 6\\0 & 0 & 12\end{bmatrix}$ and $|3A| = 3\begin{vmatrix}3 & 6\\0 & 12\end{vmatrix}$."),
        ("2:15-3:00", "The determinant of three A is three times thirty six, one hundred and eight. Twenty seven times four is also one hundred and eight. The factor is three cubed because there are three rows.",
         r"$|3A| = 108 = 27 \times 4 = 27|A|$"),
    ],
    [r"$|A| = 4$, $|3A| = 108$"], "Exercise 4.1 Q4",
    [("0:30", "Try the proof. Which row or column would make both determinants quick to expand?",
      "Any line with two zeros: the first column, the second column or the third row."),
     ("1:15", r"Find $|A|$.", r"$4$"),
     ("2:10", r"Evaluate $|3A|$.", r"$108$")],
    r"For order three the scalar $3$ enters the determinant as $3^3$.", 3,
    [(r"For $P = \begin{bmatrix}1 & 2 & 3\\0 & 2 & 5\\0 & 0 & 3\end{bmatrix}$, find $|2P|$.", r"$48$"),
     (r"$Q$ is of order $3$ with $|Q| = 2$. Find $|3Q|$.", r"$54$")],
    "Evaluates the determinant of a three by three matrix and of its triple and confirms the factor twenty seven.",
)

Q_E5 = solved(
    "C4-V160", "Solved: Four Determinants of Order Three", "Choosing a convenient line in four determinants of order three", "81 to 82",
    "Evaluate determinants of order three, choosing rows or columns with zeros and fixing signs correctly.",
    [
        ("0:00-0:40", "Four determinants of order three to evaluate. Part one: rows three, minus one, minus two; zero, zero, minus one; three, minus five, zero. Part two: three, minus four, five; one, one, minus two; two, three, one. Part three: zero, one, two; minus one, zero, minus three; minus two, three, zero. Part four: two, minus one, minus two; zero, two, minus one; three, minus five, zero. Pause and try part one.",
         r"(i) $\begin{vmatrix}3 & -1 & -2\\0 & 0 & -1\\3 & -5 & 0\end{vmatrix}$ (ii) $\begin{vmatrix}3 & -4 & 5\\1 & 1 & -2\\2 & 3 & 1\end{vmatrix}$ (iii) $\begin{vmatrix}0 & 1 & 2\\-1 & 0 & -3\\-2 & 3 & 0\end{vmatrix}$ (iv) $\begin{vmatrix}2 & -1 & -2\\0 & 2 & -1\\3 & -5 & 0\end{vmatrix}$"),
        ("0:40-1:25", "In part one the second row has two zeros. The surviving entry, minus one, is in row two, column three, an odd position. Pause and finish.",
         r"(i) $= -(-1)\begin{vmatrix}3 & -1\\3 & -5\end{vmatrix}$"),
        ("1:25-2:10", "Part one is minus twelve. Part two has no zeros, so use the first row with signs plus, minus, plus. Pause and finish it.",
         r"(i) $= -12$. (ii) $= 3\begin{vmatrix}1 & -2\\3 & 1\end{vmatrix} + 4\begin{vmatrix}1 & -2\\2 & 1\end{vmatrix} + 5\begin{vmatrix}1 & 1\\2 & 3\end{vmatrix}$"),
        ("2:10-2:55", "Part two is twenty one plus twenty plus five, forty six. In part three the first row starts with zero. Pause and complete the two remaining terms.",
         r"(ii) $= 46$. (iii) $= -1\begin{vmatrix}-1 & -3\\-2 & 0\end{vmatrix} + 2\begin{vmatrix}-1 & 0\\-2 & 3\end{vmatrix}$"),
        ("2:55-3:30", "Part three is six minus six, zero. For part four expand down the first column, which holds a zero. Pause and finish.",
         r"(iii) $= 0$. (iv) $= 2\begin{vmatrix}2 & -1\\-5 & 0\end{vmatrix} + 3\begin{vmatrix}-1 & -2\\2 & -1\end{vmatrix}$"),
        ("3:30-4:00", "Two times minus five plus three times five gives five.",
         r"(iv) $= 2(-5) + 3(5) = 5$"),
    ],
    [r"(i) $-12$ (ii) $46$ (iii) $0$ (iv) $5$"], "Exercise 4.1 Q5",
    [("0:35", "In part (i), which row or column is the quickest?", "The second row, which has two zeros."),
     ("1:20", "Complete part (i). What is its value?", r"$-12$"),
     ("2:05", "Complete part (ii). What is its value?", r"$46$"),
     ("2:50", "Complete part (iii). What is its value?", r"$0$"),
     ("3:25", "Complete part (iv). What is its value?", r"$5$")],
    "Pick the line with zeros, fix each sign from its position and bracket negative entries.", 4,
    [(r"Evaluate $\begin{vmatrix}2 & 0 & 1\\4 & 3 & -2\\0 & 0 & 5\end{vmatrix}$.", r"$30$"),
     (r"Evaluate $\begin{vmatrix}1 & 2 & 0\\0 & -1 & 3\\4 & 0 & 2\end{vmatrix}$.", r"$22$")],
    "Evaluates four determinants of order three, using zeros where they exist and taking care with every sign.",
)

Q_E6 = solved(
    "C4-V161", "Solved: Expansion Without Zeros", "Evaluating the determinant of a given matrix of order three", "82",
    "Evaluate the determinant of a matrix of order three by expansion along a row.",
    [
        ("0:00-0:35", "A has rows one, one, minus two; two, one, minus three; five, four, minus nine. Find its determinant. Pause and try.",
         r"$A = \begin{bmatrix}1 & 1 & -2\\2 & 1 & -3\\5 & 4 & -9\end{bmatrix}$. Find $|A|$."),
        ("0:35-1:25", "There are no zeros, so expand along the first row. The signs are plus, minus, plus, and the third entry is minus two.",
         r"$|A| = 1\begin{vmatrix}1 & -3\\4 & -9\end{vmatrix} - 1\begin{vmatrix}2 & -3\\5 & -9\end{vmatrix} - 2\begin{vmatrix}2 & 1\\5 & 4\end{vmatrix}$"),
        ("1:25-2:10", "Work out the three small determinants one at a time. Pause and write their values.",
         r"Three small determinants, each with an empty box under it."),
        ("2:10-2:45", "They are three, minus three and three. Pause and combine them with their factors.",
         r"$|A| = 1(3) - 1(-3) - 2(3)$"),
        ("2:45-3:00", "Three plus three minus six is zero. A matrix with no zero entry can still have determinant zero.",
         r"$|A| = 0$"),
    ],
    [r"$|A| = 3 + 3 - 6 = 0$"], "Exercise 4.1 Q6",
    [("0:30", "Try the question. Which signs go with the three terms of the first row?", r"$+, -, +$"),
     ("2:00", "What are the values of the three determinants of order two?", r"$3$, $-3$ and $3$."),
     ("2:40", r"Combine them. What is $|A|$?", r"$0$")],
    "Write all three signed terms before doing any arithmetic.", 3,
    [(r"Evaluate $\begin{vmatrix}2 & 1 & 3\\1 & 4 & -1\\3 & -2 & 1\end{vmatrix}$.", r"$-42$"),
     (r"Evaluate $\begin{vmatrix}4 & 0 & 1\\1 & 3 & 0\\0 & 5 & 2\end{vmatrix}$.", r"$29$")],
    "Expands a three by three determinant along its first row, working through the three signed terms.",
)

Q_E7 = solved(
    "C4-V162", "Solved: Finding x in Determinant Equations", "Solving equations between determinants of order two", "82",
    "Solve equations obtained by equating determinants of order two.",
    [
        ("0:00-0:35", "Find the values of x. In part one, the determinant with rows two, four and five, one equals that with rows two x, four and six, x. In part two, rows two, three and four, five equal rows x, three and two x, five. Pause and try.",
         r"(i) $\begin{vmatrix}2 & 4\\5 & 1\end{vmatrix} = \begin{vmatrix}2x & 4\\6 & x\end{vmatrix}$ (ii) $\begin{vmatrix}2 & 3\\4 & 5\end{vmatrix} = \begin{vmatrix}x & 3\\2x & 5\end{vmatrix}$"),
        ("0:35-1:20", "Expand both sides of part one. Pause and write the equation.",
         r"(i) Two empty boxes joined by an equals sign."),
        ("1:20-2:10", "The equation is two minus twenty equals two x squared minus twenty four. Pause and solve it completely.",
         r"(i) $2 - 20 = 2x^2 - 24$"),
        ("2:10-2:55", "Two x squared is six, so x squared is three, and x is plus or minus root three. In part two the right side becomes five x minus six x.",
         r"(i) $x = \pm\sqrt{3}$. (ii) $10 - 12 = 5x - 6x$"),
        ("2:55-3:30", "So minus two equals minus x. Part two is linear, with the single value x equals two.",
         r"(ii) $-2 = -x$, so $x = 2$."),
    ],
    [r"(i) $x^2 = 3$", r"(ii) $-x = -2$"], "Exercise 4.1 Q7",
    [("0:30", "Try both parts. For which part do you expect a quadratic equation, and why?",
      r"Part (i), because its right side multiplies $2x$ by $x$."),
     ("1:10", "Expand both sides of part (i). What equation appears?", r"$-18 = 2x^2 - 24$"),
     ("2:05", "Solve part (i).", r"$x = \pm\sqrt{3}$"),
     ("2:50", "Solve part (ii).", r"$x = 2$")],
    "The type of equation, quadratic or linear, appears only after both sides are expanded.", 3.5,
    [(r"Find $x$ if $\begin{vmatrix}x & 2\\3 & x\end{vmatrix} = \begin{vmatrix}4 & 1\\-2 & 1\end{vmatrix}$.", r"$x = \pm 2\sqrt{3}$"),
     (r"Find $x$ if $\begin{vmatrix}3 & x\\2 & 4\end{vmatrix} = 2$.", r"$x = 5$")],
    "Solves two determinant equations, one leading to a quadratic with two roots and one to a linear equation.",
)

Q_E8 = solved(
    "C4-V163", "Solved: Choosing the Values of x", "A multiple choice equation between determinants", "82",
    "Solve a determinant equation and select the complete set of values.",
    [
        ("0:00-0:35", "If the determinant with rows x, two and eighteen, x equals the determinant with rows six, two and eighteen, six, then x is: A, six; B, plus or minus six; C, minus six; D, zero. Pause and choose.",
         r"$\begin{vmatrix}x & 2\\18 & x\end{vmatrix} = \begin{vmatrix}6 & 2\\18 & 6\end{vmatrix}$. (A) $6$ (B) $\pm 6$ (C) $-6$ (D) $0$"),
        ("0:35-1:15", "Do not test the options one by one. Expand both sides. Pause and write the equation.",
         r"Left side and right side boxed separately."),
        ("1:15-1:45", "It reads x squared minus thirty six equals thirty six minus thirty six. Pause and decide which option lists every solution.",
         r"$x^2 - 36 = 36 - 36$"),
        ("1:45-2:30", "So x squared is thirty six, and x is plus or minus six. The answer is option B. Option A and option C each keep only one of the two roots.",
         r"$x^2 = 36$, $x = \pm 6$: option (B)."),
    ],
    [r"$x^2 - 36 = 0$"], "Exercise 4.1 Q8",
    [("0:30", "Try it. What will you do before looking at the options?", "Expand both determinants and form an equation."),
     ("1:05", "What equation do you get after expanding both sides?", r"$x^2 - 36 = 36 - 36$"),
     ("1:40", "Which option is correct?", r"(B) $\pm 6$")],
    "Solve the equation fully before looking at the options.", 2.5,
    [(r"Find $x$ if $\begin{vmatrix}x & 5\\20 & x\end{vmatrix} = \begin{vmatrix}10 & 5\\20 & 10\end{vmatrix}$.", r"$x = \pm 10$"),
     (r"Find $x$ if $\begin{vmatrix}x & 1\\9 & x\end{vmatrix} = 0$.", r"$x = \pm 3$")],
    "Solves a multiple choice question on equal determinants and shows why both roots are needed.",
)

# ------------------------------------------------------------------ questions
QUESTIONS = [
    q(qid="eg1", kind="example", page=77, level="easy",
      question=r"Evaluate $\begin{vmatrix}2 & 4\\-1 & 2\end{vmatrix}$.",
      steps=[r"For a determinant of order two, $\begin{vmatrix}a_{11} & a_{12}\\a_{21} & a_{22}\end{vmatrix} = a_{11}a_{22} - a_{21}a_{12}$.",
             r"$\begin{vmatrix}2 & 4\\-1 & 2\end{vmatrix} = 2(2) - 4(-1) = 4 + 4 = 8$"],
      answer=r"$8$", video=Q_EG1,
      verify=["M([[2, 4], [-1, 2]]).det() == 8"]),
    q(qid="eg2", kind="example", page=77, level="easy",
      question=r"Evaluate $\begin{vmatrix}x & x + 1\\x - 1 & x\end{vmatrix}$.",
      steps=[r"Apply the rule for order two, keeping the subtracted product in a bracket: $\begin{vmatrix}x & x + 1\\x - 1 & x\end{vmatrix} = x(x) - (x + 1)(x - 1)$.",
             r"$= x^2 - (x^2 - 1) = x^2 - x^2 + 1 = 1$"],
      answer=r"$1$", video=Q_EG2,
      verify=["eq(M([[x, x + 1], [x - 1, x]]).det(), 1)"]),
    q(qid="eg3", kind="example", page=80, level="easy",
      question=r"Evaluate the determinant $\Delta = \begin{vmatrix}1 & 2 & 4\\-1 & 3 & 0\\4 & 1 & 0\end{vmatrix}$.",
      steps=[r"Two entries of the third column are zero, so expand along $C_3$.",
             r"$\Delta = 4\begin{vmatrix}-1 & 3\\4 & 1\end{vmatrix} - 0\begin{vmatrix}1 & 2\\4 & 1\end{vmatrix} + 0\begin{vmatrix}1 & 2\\-1 & 3\end{vmatrix}$",
             r"$= 4(-1 - 12) - 0 + 0 = -52$"],
      answer=r"$\Delta = -52$", video=Q_EG3,
      verify=["M([[1, 2, 4], [-1, 3, 0], [4, 1, 0]]).det() == -52"]),
    q(qid="eg4", kind="example", page=80, level="medium",
      question=r"Evaluate $\Delta = \begin{vmatrix}0 & \sin\alpha & -\cos\alpha\\-\sin\alpha & 0 & \sin\beta\\\cos\alpha & -\sin\beta & 0\end{vmatrix}$.",
      steps=[r"Expand along $R_1$, with signs $+, -, +$: $\Delta = 0\begin{vmatrix}0 & \sin\beta\\-\sin\beta & 0\end{vmatrix} - \sin\alpha\begin{vmatrix}-\sin\alpha & \sin\beta\\\cos\alpha & 0\end{vmatrix} - \cos\alpha\begin{vmatrix}-\sin\alpha & 0\\\cos\alpha & -\sin\beta\end{vmatrix}$",
             r"$= 0 - \sin\alpha(0 - \sin\beta\cos\alpha) - \cos\alpha(\sin\alpha\sin\beta - 0)$",
             r"$= \sin\alpha\sin\beta\cos\alpha - \cos\alpha\sin\alpha\sin\beta = 0$"],
      answer=r"$\Delta = 0$", video=Q_EG4,
      verify=["eq(M([[0, sin(alpha), -cos(alpha)], [-sin(alpha), 0, sin(beta)], [cos(alpha), -sin(beta), 0]]).det(), 0)"]),
    q(qid="eg5", kind="example", page=81, level="easy",
      question=r"Find values of $x$ for which $\begin{vmatrix}3 & x\\x & 1\end{vmatrix} = \begin{vmatrix}3 & 2\\4 & 1\end{vmatrix}$.",
      steps=[r"Expand both sides by the rule for order two.",
             r"$3 - x^2 = 3 - 8$",
             r"So $x^2 = 8$.",
             r"Hence $x = \pm 2\sqrt{2}$."],
      answer=r"$x = \pm 2\sqrt{2}$", video=Q_EG5,
      verify=["set(solve(M([[3, x], [x, 1]]).det() - M([[3, 2], [4, 1]]).det(), x)) == {2*sqrt(2), -2*sqrt(2)}"]),

    # exercise 4.1
    q(qid="ex4.1.q1", kind="exercise", page=81, level="easy", assign="c",
      question=r"Evaluate the determinant $\begin{vmatrix}2 & 4\\-5 & -1\end{vmatrix}$.",
      steps=[r"$\begin{vmatrix}2 & 4\\-5 & -1\end{vmatrix} = (2)(-1) - (-5)(4)$",
             r"$= -2 + 20 = 18$"],
      answer=r"$18$", video=Q_E1,
      verify=["M([[2, 4], [-5, -1]]).det() == 18"]),
    q(qid="ex4.1.q2", kind="exercise", page=81, level="easy", assign="b",
      question="Evaluate the determinants:\n"
               r"(i) $\begin{vmatrix}\cos\theta & -\sin\theta\\\sin\theta & \cos\theta\end{vmatrix}$" "\n"
               r"(ii) $\begin{vmatrix}x^2 - x + 1 & x - 1\\x + 1 & x + 1\end{vmatrix}$",
      hints=[r"Both are of order two: take the product on the diagonal from the top left and subtract the other diagonal product.",
             r"In (i) look for a trigonometric identity after the subtraction.",
             r"In (ii) keep each product in its own bracket. One product has the pattern $(x + 1)(x^2 - x + 1)$."],
      errors=[(r"(i) $\cos^2\theta - \sin^2\theta$", r"The entry $-\sin\theta$ carries its own minus sign, so subtracting that product adds $\sin^2\theta$."),
              (r"(ii) $x^3 - x^2$", r"Check the constants: you are subtracting $x^2 - 1$, so the $-1$ changes sign.")],
      steps=[r"(i) $\cos\theta\cos\theta - (\sin\theta)(-\sin\theta) = \cos^2\theta + \sin^2\theta = 1$",
             r"(ii) $(x^2 - x + 1)(x + 1) - (x + 1)(x - 1)$",
             r"$= (x^3 + 1) - (x^2 - 1)$",
             r"$= x^3 - x^2 + 2$"],
      answer=r"(i) $1$. (ii) $x^3 - x^2 + 2$", video=Q_E2,
      verify=["eq(M([[cos(theta), -sin(theta)], [sin(theta), cos(theta)]]).det(), 1)",
              "eq(M([[x**2 - x + 1, x - 1], [x + 1, x + 1]]).det(), x**3 - x**2 + 2)"]),
    q(qid="ex4.1.q3", kind="exercise", page=81, level="easy", assign="c",
      question=r"If $A = \begin{bmatrix}1 & 2\\4 & 2\end{bmatrix}$, then show that $|2A| = 4|A|$.",
      steps=[r"Multiply every entry by $2$: $2A = \begin{bmatrix}2 & 4\\8 & 4\end{bmatrix}$.",
             r"Left side: $|2A| = (2)(4) - (8)(4) = 8 - 32 = -24$.",
             r"$|A| = (1)(2) - (4)(2) = 2 - 8 = -6$.",
             r"Right side: $4|A| = 4(-6) = -24$.",
             r"Both sides are equal, so $|2A| = 4|A|$."],
      answer=r"$|2A| = -24 = 4|A|$, hence proved.", video=Q_E3,
      verify=["M([[1, 2], [4, 2]]).det() == -6", "(2*M([[1, 2], [4, 2]])).det() == -24",
              "(2*M([[1, 2], [4, 2]])).det() == 4*M([[1, 2], [4, 2]]).det()"]),
    q(qid="ex4.1.q4", kind="exercise", page=81, level="medium", assign="b",
      question=r"If $A = \begin{bmatrix}1 & 0 & 1\\0 & 1 & 2\\0 & 0 & 4\end{bmatrix}$, then show that $|3A| = 27|A|$.",
      hints=[r"Work out the two sides separately.",
             r"The matrix $3A$ is obtained by multiplying all nine entries by $3$.",
             r"Look for a row or a column with two zeros, and expand both determinants along it."],
      errors=[(r"$|3A| = 3|A|$", r"Every one of the three rows of $3A$ carries a factor $3$. Write out $3A$ in full and expand it."),
              (r"Only the first row of $A$ is multiplied by $3$", r"A scalar multiplies every entry of a matrix, not a single row.")],
      steps=[r"Expand $|A|$ along $C_1$: $|A| = 1\begin{vmatrix}1 & 2\\0 & 4\end{vmatrix} - 0 + 0 = 1(4 - 0) = 4$.",
             r"$3A = \begin{bmatrix}3 & 0 & 3\\0 & 3 & 6\\0 & 0 & 12\end{bmatrix}$",
             r"Expand along $C_1$: $|3A| = 3\begin{vmatrix}3 & 6\\0 & 12\end{vmatrix} = 3(36 - 0) = 108$.",
             r"$27|A| = 27 \times 4 = 108$.",
             r"Hence $|3A| = 27|A|$."],
      answer=r"$|3A| = 108 = 27|A|$, hence proved.", video=Q_E4,
      verify=["M([[1, 0, 1], [0, 1, 2], [0, 0, 4]]).det() == 4", "(3*M([[1, 0, 1], [0, 1, 2], [0, 0, 4]])).det() == 108",
              "(3*M([[1, 0, 1], [0, 1, 2], [0, 0, 4]])).det() == 27*M([[1, 0, 1], [0, 1, 2], [0, 0, 4]]).det()"]),
    q(qid="ex4.1.q5", kind="exercise", page=81, level="medium", assign="a",
      question="Evaluate the determinants:\n"
               r"(i) $\begin{vmatrix}3 & -1 & -2\\0 & 0 & -1\\3 & -5 & 0\end{vmatrix}$" "\n"
               r"(ii) $\begin{vmatrix}3 & -4 & 5\\1 & 1 & -2\\2 & 3 & 1\end{vmatrix}$" "\n"
               r"(iii) $\begin{vmatrix}0 & 1 & 2\\-1 & 0 & -3\\-2 & 3 & 0\end{vmatrix}$" "\n"
               r"(iv) $\begin{vmatrix}2 & -1 & -2\\0 & 2 & -1\\3 & -5 & 0\end{vmatrix}$",
      steps=[r"(i) Expand along $R_2$, which has two zeros: $-(-1)\begin{vmatrix}3 & -1\\3 & -5\end{vmatrix} = 1(-15 + 3) = -12$.",
             r"(ii) Expand along $R_1$: $3\begin{vmatrix}1 & -2\\3 & 1\end{vmatrix} - (-4)\begin{vmatrix}1 & -2\\2 & 1\end{vmatrix} + 5\begin{vmatrix}1 & 1\\2 & 3\end{vmatrix} = 3(7) + 4(5) + 5(1) = 46$.",
             r"(iii) Expand along $R_1$: $0 - 1\begin{vmatrix}-1 & -3\\-2 & 0\end{vmatrix} + 2\begin{vmatrix}-1 & 0\\-2 & 3\end{vmatrix} = -1(0 - 6) + 2(-3 - 0) = 6 - 6 = 0$.",
             r"(iv) Expand along $C_1$: $2\begin{vmatrix}2 & -1\\-5 & 0\end{vmatrix} - 0 + 3\begin{vmatrix}-1 & -2\\2 & -1\end{vmatrix} = 2(0 - 5) + 3(1 + 4) = 5$."],
      answer=r"(i) $-12$. (ii) $46$. (iii) $0$. (iv) $5$", video=Q_E5,
      verify=["M([[3, -1, -2], [0, 0, -1], [3, -5, 0]]).det() == -12",
              "M([[3, -4, 5], [1, 1, -2], [2, 3, 1]]).det() == 46",
              "M([[0, 1, 2], [-1, 0, -3], [-2, 3, 0]]).det() == 0",
              "M([[2, -1, -2], [0, 2, -1], [3, -5, 0]]).det() == 5"]),
    q(qid="ex4.1.q6", kind="exercise", page=82, level="medium", assign="b",
      question=r"If $A = \begin{bmatrix}1 & 1 & -2\\2 & 1 & -3\\5 & 4 & -9\end{bmatrix}$, find $|A|$.",
      hints=[r"No row or column has a zero, so any line will do. Try the first row.",
             r"Attach the signs $+, -, +$ and delete the row and column of each element.",
             r"The third element of the first row is $-2$. Keep it in a bracket when you multiply."],
      errors=[(r"$12$", r"Check the third term: the sign of the position is $+$ and the element is $-2$, so the term is subtracted."),
              (r"$-6$", r"Check the middle term. Its position needs a minus sign, and the small determinant itself is negative.")],
      steps=[r"Expand along $R_1$: $|A| = 1\begin{vmatrix}1 & -3\\4 & -9\end{vmatrix} - 1\begin{vmatrix}2 & -3\\5 & -9\end{vmatrix} + (-2)\begin{vmatrix}2 & 1\\5 & 4\end{vmatrix}$",
             r"$= 1(-9 + 12) - 1(-18 + 15) - 2(8 - 5)$",
             r"$= 3 + 3 - 6 = 0$"],
      answer=r"$|A| = 0$", video=Q_E6,
      verify=["M([[1, 1, -2], [2, 1, -3], [5, 4, -9]]).det() == 0"]),
    q(qid="ex4.1.q7", kind="exercise", page=82, level="medium", assign="a",
      question="Find values of $x$, if\n"
               r"(i) $\begin{vmatrix}2 & 4\\5 & 1\end{vmatrix} = \begin{vmatrix}2x & 4\\6 & x\end{vmatrix}$" "\n"
               r"(ii) $\begin{vmatrix}2 & 3\\4 & 5\end{vmatrix} = \begin{vmatrix}x & 3\\2x & 5\end{vmatrix}$",
      steps=[r"(i) Expand both sides: $2 - 20 = 2x^2 - 24$.",
             r"So $2x^2 = 6$, that is $x^2 = 3$, and $x = \pm\sqrt{3}$.",
             r"(ii) Expand both sides: $10 - 12 = 5x - 6x$.",
             r"So $-2 = -x$, and $x = 2$."],
      answer=r"(i) $x = \pm\sqrt{3}$. (ii) $x = 2$", video=Q_E7,
      verify=["set(solve(M([[2, 4], [5, 1]]).det() - M([[2*x, 4], [6, x]]).det(), x)) == {sqrt(3), -sqrt(3)}",
              "solve(M([[2, 3], [4, 5]]).det() - M([[x, 3], [2*x, 5]]).det(), x) == [2]"]),
    q(qid="ex4.1.q8", kind="exercise", page=82, level="easy", assign="b",
      question=r"If $\begin{vmatrix}x & 2\\18 & x\end{vmatrix} = \begin{vmatrix}6 & 2\\18 & 6\end{vmatrix}$, then $x$ is equal to" "\n"
               r"(A) $6$" "\n"
               r"(B) $\pm 6$" "\n"
               r"(C) $-6$" "\n"
               r"(D) $0$",
      hints=[r"Expand each determinant separately.",
             r"Compare the two expressions and isolate $x^2$.",
             r"How many real numbers have that square?"],
      errors=[(r"(A) $6$", r"This keeps only the positive root. Test $x = -6$ in the equation as well."),
              (r"(D) $0$", r"The right side is $0$, but that is the value of a determinant, not of $x$. Put $x = 0$ into the left side to see.")],
      steps=[r"Left side: $x^2 - 36$. Right side: $36 - 36 = 0$.",
             r"So $x^2 = 36$, and $x = \pm 6$.",
             r"Hence the correct option is (B)."],
      answer=r"(B) $\pm 6$", video=Q_E8,
      verify=["set(solve(M([[x, 2], [18, x]]).det() - M([[6, 2], [18, 6]]).det(), x)) == {6, -6}"]),
]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name="Determinants: One Number for a Square Matrix", sections=["4.1"], kind="framing",
        summary="Why a single number attached to a square matrix is worth studying, and what this chapter does with it.",
        concepts=[
            concept(
                name="Why Determinants?", role="hook", pages="76", videos=[V101], diagrams=[I_WHY],
                refs=["Introduction"], key_terms=["determinant", "unique solution", "coefficient matrix"],
                blocks=[
                    ("hook", "Two straight roads drawn on a map may cross once, never meet, or lie on top of each other.\n"
                             "Can one number, worked out before any solving, tell you whether two linear equations have exactly one solution?"),
                    ("text", "You have studied matrices and their algebra, and you know that a system of linear equations can be written with matrices. The system\n"
                             r"$a_1x + b_1y = c_1$" "\n"
                             r"$a_2x + b_2y = c_2$" "\n"
                             r"can be written as $\begin{bmatrix}a_1 & b_1\\a_2 & b_2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix} = \begin{bmatrix}c_1\\c_2\end{bmatrix}$."),
                    ("text", r"Whether this system has a unique solution is decided by the number $a_1b_2 - a_2b_1$. Recall that if $\frac{a_1}{a_2} \ne \frac{b_1}{b_2}$, that is $a_1b_2 - a_2b_1 \ne 0$, the system has a unique solution." "\n"
                             r"This number is associated with the matrix $A = \begin{bmatrix}a_1 & b_1\\a_2 & b_2\end{bmatrix}$ and is called the determinant of $A$, written $\det A$."),
                    ("text", "Determinants have wide applications in engineering, science, economics and social science.\n"
                             "This chapter studies determinants up to order three, with real entries. It covers their evaluation, the area of a triangle, minors and cofactors, the adjoint and inverse of a square matrix, consistency and inconsistency of systems of linear equations, and the solution of such systems in two or three variables using the inverse of a matrix."),
                    ("history", "A line by C. P. Steinmetz opens this chapter: all mathematical truths are relative and conditional. Watch for the conditions in the results ahead, above all whether a certain number is zero."),
                ],
            ),
        ],
    ),
    topic(
        name="What You Already Know", sections=["4.1"],
        objective="Recall the facts about matrices, linear equations, coordinates and algebra that this chapter uses.",
        summary="A short revision of the earlier ideas that determinants build on.",
        concepts=[
            concept(
                name="Skills This Chapter Uses", role="recall", pages="76", videos=[V102], diagrams=[I_SKILLS],
                key_terms=["order of a matrix", "scalar multiple", "identity matrix", "inverse of a matrix"],
                blocks=[
                    ("recall", "Several earlier ideas return again and again in this chapter. Read them and test yourself."),
                    ("text", "Matrices:\n"
                             r"The entry $a_{ij}$ of a matrix lies in row $i$ and column $j$." "\n"
                             r"A square matrix of order $n$ has $n$ rows and $n$ columns." "\n"
                             r"For a number $k$, the matrix $kA$ is obtained by multiplying every entry of $A$ by $k$." "\n"
                             r"You will also need matrix multiplication, the identity matrix $I$, the transpose, and the inverse: a square matrix $B$ with $AB = BA = I$."),
                    ("text", r"Linear equations: a pair $a_1x + b_1y = c_1$, $a_2x + b_2y = c_2$ has exactly one solution when the two lines it represents cross at one point."),
                    ("text", "Coordinates: the area of a triangle can be found from the coordinates of its vertices. Three points are collinear when they lie on one straight line."),
                    ("text", "Algebra and trigonometry:\n"
                             r"$(x + a)(x - a) = x^2 - a^2$" "\n"
                             r"If $x^2 = p$ with $p > 0$, then $x = \pm\sqrt{p}$." "\n"
                             r"$\sin^2\theta + \cos^2\theta = 1$ and $-1 \le \sin\theta \le 1$."),
                ],
            ),
        ],
    ),
    topic(
        name="What a Determinant Is", sections=["4.1", "4.2"],
        objective="Explain what number a determinant is and which matrices have one.",
        summary="An investigation of when two linear equations have a unique solution, followed by the determinant of a square matrix, its notation and two remarks.",
        concepts=[
            concept(
                name="The Number That Decides", role="explore", pages="76", videos=[V103], diagrams=[I_LINES],
                objective=r"Investigate how the number $a_1b_2 - a_2b_1$ is linked to the number of solutions of two linear equations.",
                bloom="Analyse", key_terms=["unique solution", "parallel lines", "elimination"],
                blocks=[
                    ("explore", "Study three pairs of equations.\n"
                                r"Pair P: $x + 2y = 5$ and $3x + y = 5$." "\n"
                                r"Pair Q: $x + 2y = 5$ and $2x + 4y = 3$." "\n"
                                r"Pair R: $x + 2y = 5$ and $2x + 4y = 10$." "\n"
                                r"For each pair, record how many solutions it has. Then compute $a_1b_2 - a_2b_1$ from the coefficients and compare."),
                    ("predict", r"Without solving, decide whether $4x - 6y = 1$ and $-2x + 3y = 7$ have exactly one solution. Check: $a_1b_2 - a_2b_1 = (4)(3) - (-2)(-6) = 12 - 12 = 0$, so they do not."),
                    ("derivation", r"Why this number? Take $a_1x + b_1y = c_1$ and $a_2x + b_2y = c_2$." "\n"
                                   r"Multiply the first by $b_2$ and the second by $b_1$, then subtract: $(a_1b_2 - a_2b_1)x = c_1b_2 - c_2b_1$." "\n"
                                   r"Multiply the second by $a_1$ and the first by $a_2$, then subtract: $(a_1b_2 - a_2b_1)y = a_1c_2 - a_2c_1$." "\n"
                                   r"If $a_1b_2 - a_2b_1 \ne 0$ we can divide by it, so $x$ and $y$ each have exactly one value, and these values satisfy both equations."),
                    ("text", r"If $a_1b_2 - a_2b_1 = 0$, we cannot divide. The system then has either no solution or infinitely many, so it never has a unique one." "\n"
                             r"What you recorded: pair P gives $-5$ and one solution. Pairs Q and R both give $0$; Q has no solution and R has infinitely many."),
                    ("remark", r"The number uses only $a_1, b_1, a_2, b_2$. The constants $c_1$ and $c_2$ do not enter. So it is a property of the coefficient matrix alone."),
                ],
            ),
            concept(
                name="The Determinant of a Square Matrix", role="formalise", pages="76 to 77", videos=[V104],
                diagrams=[I_FUNCTION],
                objective="State the meaning of the determinant of a square matrix and read its notation correctly.",
                bloom="Understand", misconceptions=["MC1"],
                refs=["D: determinant of a square matrix", "Remarks: notation and square matrices"],
                key_terms=["determinant", "square matrix", "function"],
                blocks=[
                    ("definition", r"Definition. To every square matrix $A = [a_{ij}]$ of order $n$ we can associate a number, real or complex, called the determinant of the square matrix $A$. Here $a_{ij}$ is the $(i, j)$th element of $A$."),
                    ("text", r"This may be thought of as a function. Let $M$ be the set of square matrices and $K$ the set of numbers, real or complex. If $f : M \to K$ is defined by $f(A) = k$, where $A \in M$ and $k \in K$, then $f(A)$ is called the determinant of $A$." "\n"
                             "In plain words: each square matrix receives exactly one number. Different matrices may receive the same number."),
                    ("formula", r"The determinant of $A$ is also denoted by $|A|$ or $\det A$ or $\Delta$." "\n"
                                r"If $A = \begin{bmatrix}a & b\\c & d\end{bmatrix}$, then the determinant of $A$ is written as $|A| = \begin{vmatrix}a & b\\c & d\end{vmatrix} = \det(A)$."),
                    ("remark", "Remarks.\n"
                               r"(i) For a matrix $A$, $|A|$ is read as the determinant of $A$, not the modulus of $A$." "\n"
                               "(ii) Only square matrices have determinants."),
                    ("watch_for", r"A matrix and its determinant are different objects. $\begin{bmatrix}a & b\\c & d\end{bmatrix}$ is an arrangement of four numbers. $\begin{vmatrix}a & b\\c & d\end{vmatrix}$ is a single number."),
                    ("note", "The definition allows a real or complex value. From here on, this chapter works with real entries only, and with orders one, two and three."),
                ],
            ),
        ],
    ),
    topic(
        name="Determinants of Order One and Two", sections=["4.2.1", "4.2.2"],
        objective="Evaluate determinants of orders one and two.",
        summary="The definitions of the determinant for matrices of order one and order two.",
        concepts=[
            concept(
                name="Orders One and Two", role="formalise", pages="77", videos=[V105], diagrams=[I_CROSS],
                objective="Evaluate a determinant of order one or two from its definition.", bloom="Apply",
                refs=["D: determinant of order one", "D: determinant of order two"], misconceptions=["MC1"],
                key_terms=["order one", "order two", "diagonal products"],
                blocks=[
                    ("definition", r"Determinant of a matrix of order one. Let $A = [a]$ be a matrix of order $1$. Then the determinant of $A$ is defined to be equal to $a$."),
                    ("definition", r"Determinant of a matrix of order two. Let $A = \begin{bmatrix}a_{11} & a_{12}\\a_{21} & a_{22}\end{bmatrix}$ be a matrix of order $2 \times 2$. Its determinant is defined as" "\n"
                                   r"$\det(A) = |A| = \Delta = \begin{vmatrix}a_{11} & a_{12}\\a_{21} & a_{22}\end{vmatrix} = a_{11}a_{22} - a_{21}a_{12}$"),
                    ("text", "In plain words: multiply along the diagonal that starts at the top left, multiply along the other diagonal, and subtract the second product from the first. The two crossing arrows in the picture mark these diagonals."),
                    ("text", r"This matches the hook of the chapter: for $A = \begin{bmatrix}a_1 & b_1\\a_2 & b_2\end{bmatrix}$ the definition gives $|A| = a_1b_2 - a_2b_1$."),
                    ("teaching_example", r"Partly worked. Evaluate $\begin{vmatrix}3 & -5\\2 & 4\end{vmatrix}$." "\n"
                                         r"Step 1: the first diagonal product is $(3)(4) =$ ____." "\n"
                                         r"Step 2: the other diagonal product is $(2)(-5) =$ ____." "\n"
                                         r"Step 3: subtract: ____ $-$ (____) $=$ ____." "\n"
                                         r"Check: $12 - (-10) = 22$."),
                    ("watch_for", r"The value can be negative. For $A = [-7]$, $|A| = -7$, not $7$. Also $\begin{vmatrix}1 & 4\\3 & 2\end{vmatrix} = 2 - 12 = -10$. The bars do not mean modulus."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg1", "eg2"],
           summary="Evaluating determinants of order two with numbers and with expressions in x."),
    qtopic(group="Exercise 4.1", qids=["ex4.1.q1", "ex4.1.q2"],
           summary="Practice in evaluating determinants of order two."),
    topic(
        name="Determinants of Order Three", sections=["4.2.3"],
        objective="Evaluate a determinant of order three by expanding along any row or column.",
        summary="Expansion along the first row, the agreement of all six expansions, and the choice of the most convenient line.",
        concepts=[
            concept(
                name="Expanding Along the First Row", role="formalise", pages="77 to 79", videos=[V106],
                diagrams=[I_ROW1],
                objective="Expand a determinant of order three along its first row in four steps.", bloom="Apply",
                refs=["D: determinant of order three", "Note: four steps together"],
                key_terms=["expansion", "second order determinant"],
                blocks=[
                    ("definition", r"The determinant of a matrix of order three is found by expressing it in terms of determinants of order two. This is called expansion of a determinant along a row or a column." "\n"
                                   r"There are six ways: along each of the three rows $R_1, R_2, R_3$ and each of the three columns $C_1, C_2, C_3$. All give the same value."),
                    ("text", r"Take $|A| = \begin{vmatrix}a_{11} & a_{12} & a_{13}\\a_{21} & a_{22} & a_{23}\\a_{31} & a_{32} & a_{33}\end{vmatrix}$ and expand along $R_1$." "\n"
                             r"Step 1. Multiply $a_{11}$ by $(-1)^{1+1}$ (that is, $-1$ raised to the sum of its suffixes) and by the determinant of order two left after deleting $R_1$ and $C_1$, since $a_{11}$ lies in them: $(-1)^{1+1}a_{11}\begin{vmatrix}a_{22} & a_{23}\\a_{32} & a_{33}\end{vmatrix}$." "\n"
                             r"Step 2. Do the same for $a_{12}$, deleting $R_1$ and $C_2$: $(-1)^{1+2}a_{12}\begin{vmatrix}a_{21} & a_{23}\\a_{31} & a_{33}\end{vmatrix}$." "\n"
                             r"Step 3. Do the same for $a_{13}$, deleting $R_1$ and $C_3$: $(-1)^{1+3}a_{13}\begin{vmatrix}a_{21} & a_{22}\\a_{31} & a_{32}\end{vmatrix}$." "\n"
                             r"Step 4. $|A|$ is the sum of the three terms."),
                    ("formula", r"$|A| = a_{11}(a_{22}a_{33} - a_{32}a_{23}) - a_{12}(a_{21}a_{33} - a_{31}a_{23}) + a_{13}(a_{21}a_{32} - a_{31}a_{22})$" "\n"
                                r"Opening the brackets gives equation (1):" "\n"
                                r"$|A| = a_{11}a_{22}a_{33} - a_{11}a_{32}a_{23} - a_{12}a_{21}a_{33} + a_{12}a_{31}a_{23} + a_{13}a_{21}a_{32} - a_{13}a_{31}a_{22}$"),
                    ("note", "From now on we apply all four steps together."),
                    ("teaching_example", r"Partly worked. Evaluate $\begin{vmatrix}2 & 1 & 3\\4 & 0 & -1\\5 & 2 & 6\end{vmatrix}$ along $R_1$." "\n"
                                         r"First term: $2\begin{vmatrix}0 & -1\\2 & 6\end{vmatrix} = 2 \times$ (____)." "\n"
                                         r"Second term: $-1\begin{vmatrix}4 & -1\\5 & 6\end{vmatrix} = (-1) \times$ (____)." "\n"
                                         r"Third term: $+3\begin{vmatrix}4 & 0\\5 & 2\end{vmatrix} = 3 \times$ (____)." "\n"
                                         "Sum: ____.\n"
                                         r"Check: $2(2) - 1(29) + 3(8) = -1$."),
                ],
            ),
            concept(
                name="Every Row and Column Agrees", role="derive", pages="79 to 80", videos=[V107],
                diagrams=[I_SIXTERMS],
                objective="Verify that expansions of a determinant of order three along different lines give the same value.",
                bloom="Analyse", refs=["Proof: expansions agree"],
                key_terms=["expansion along a row", "expansion along a column"],
                blocks=[
                    ("explore", "Equation (1) came from the first row. Would a different line give a different number? Expand the general determinant along other lines and compare the products one by one."),
                    ("explore", "First test the idea on numbers with the tool Six Lines, One Determinant Value: choose a line, set its three signs and compare your total with the totals of other lines."),
                    ("proof", r"Expansion along $R_2$." "\n"
                              r"$|A| = (-1)^{2+1}a_{21}\begin{vmatrix}a_{12} & a_{13}\\a_{32} & a_{33}\end{vmatrix} + (-1)^{2+2}a_{22}\begin{vmatrix}a_{11} & a_{13}\\a_{31} & a_{33}\end{vmatrix} + (-1)^{2+3}a_{23}\begin{vmatrix}a_{11} & a_{12}\\a_{31} & a_{32}\end{vmatrix}$" "\n"
                              r"$= -a_{21}(a_{12}a_{33} - a_{32}a_{13}) + a_{22}(a_{11}a_{33} - a_{31}a_{13}) - a_{23}(a_{11}a_{32} - a_{31}a_{12})$" "\n"
                              r"Open the brackets and rearrange the factors in each product:" "\n"
                              r"$|A| = a_{11}a_{22}a_{33} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{13}a_{31}a_{22}$ ... equation (2)."),
                    ("proof", r"Expansion along $C_1$." "\n"
                              r"$|A| = a_{11}(-1)^{1+1}\begin{vmatrix}a_{22} & a_{23}\\a_{32} & a_{33}\end{vmatrix} + a_{21}(-1)^{2+1}\begin{vmatrix}a_{12} & a_{13}\\a_{32} & a_{33}\end{vmatrix} + a_{31}(-1)^{3+1}\begin{vmatrix}a_{12} & a_{13}\\a_{22} & a_{23}\end{vmatrix}$" "\n"
                              r"$= a_{11}(a_{22}a_{33} - a_{23}a_{32}) - a_{21}(a_{12}a_{33} - a_{13}a_{32}) + a_{31}(a_{12}a_{23} - a_{13}a_{22})$" "\n"
                              r"$= a_{11}a_{22}a_{33} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{13}a_{31}a_{22}$ ... equation (3)."),
                    ("theorem", r"The values of $|A|$ in (1), (2) and (3) are equal. The expansions along $R_3$, $C_2$ and $C_3$ give the same value too; verifying them is left to you." "\n"
                                "Hence, expanding a determinant along any row or column gives the same value."),
                    ("text", "Look at the six products. Each one takes exactly one entry from every row and exactly one from every column. Three are added and three are subtracted."),
                    ("predict", r"Now verify one of the remaining lines. Write the expansion along $R_3$ and open the brackets. Check: $a_{31}(a_{12}a_{23} - a_{22}a_{13}) - a_{32}(a_{11}a_{23} - a_{21}a_{13}) + a_{33}(a_{11}a_{22} - a_{21}a_{12})$, whose six products are those of equation (1)."),
                ],
            ),
            concept(
                name="Choosing the Line and the Signs", role="apply", pages="80", videos=[V108], diagrams=[I_SIGNS],
                objective="Select the most convenient row or column and attach the correct sign to each term.",
                bloom="Apply", refs=["Remarks: line and signs"], misconceptions=["MC3"],
                key_terms=["zeros", "parity", "sign pattern"],
                blocks=[
                    ("remark", "Remarks.\n"
                               "(i) For easier calculation, expand a determinant along the row or column which contains the maximum number of zeros.\n"
                               r"(ii) While expanding, instead of multiplying by $(-1)^{i+j}$, we may multiply by $+1$ or $-1$ according as $i + j$ is even or odd."),
                    ("formula", r"The signs by position for order three are $\begin{bmatrix}+ & - & +\\- & + & -\\+ & - & +\end{bmatrix}$. This is only a chart of signs, not a matrix to be evaluated."),
                    ("teaching_example", r"Partly worked. Evaluate $\begin{vmatrix}2 & 0 & 1\\3 & 0 & 5\\4 & 7 & -1\end{vmatrix}$." "\n"
                                         "Step 1: the line with the most zeros is ____.\n"
                                         r"Step 2: the only non zero entry in it is $7$, in row ____ and column ____, so its sign is ____." "\n"
                                         r"Step 3: deleting that row and column leaves $\begin{vmatrix}2 & 1\\3 & 5\end{vmatrix} =$ ____." "\n"
                                         "Step 4: the value is ____.\n"
                                         r"Check: column $2$; row $3$, column $2$; sign $-$; the small determinant is $7$; the value is $-7 \times 7 = -49$."),
                    ("watch_for", r"The signs are not always $+, -, +$. Along $R_2$ they are $-, +, -$. Expanding $I = \begin{bmatrix}1 & 0 & 0\\0 & 1 & 0\\0 & 0 & 1\end{bmatrix}$ along $R_2$ with $+, -, +$ gives $-1$, while along $R_2$ with the correct signs, or along any other line, it gives $1$."),
                    ("text", "Keep two signs apart: the sign of the position and the sign of the entry itself. Write both, then multiply them."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg3", "eg4", "eg5"],
           summary="Evaluating determinants of order three and solving an equation between two determinants."),
    topic(
        name="Scalar Multiples and Determinants", sections=["4.2.3"],
        objective="Relate the determinant of a scalar multiple of a matrix to the determinant of the matrix.",
        summary="What happens to the determinant when every entry of a square matrix is multiplied by the same number.",
        concepts=[
            concept(
                name="The Determinant of kB", role="derive", pages="80", videos=[V109], diagrams=[I_SCALE],
                objective=r"Prove for orders one to three that $A = kB$ gives $|A| = k^n|B|$.", bloom="Evaluate",
                refs=["P: determinant of kB"], misconceptions=["MC2"], key_terms=["scalar multiple", "order"],
                blocks=[
                    ("explore", r"Let $A = \begin{bmatrix}2 & 2\\4 & 0\end{bmatrix}$ and $B = \begin{bmatrix}1 & 1\\2 & 0\end{bmatrix}$. It is easy to verify that $A = 2B$. Evaluate $|A|$ and $|B|$. By what factor do they differ?"),
                    ("explore", "Then open the tool Scale Every Entry: Which Power? Commit to your two values first, then test other numbers and other orders before you read on."),
                    ("text", r"$|A| = 0 - 8 = -8$ and $|B| = 0 - 2 = -2$. So $|A| = 4(-2) = 2^2|B|$, that is $|A| = 2^n|B|$ where $n = 2$ is the order of the square matrices $A$ and $B$."),
                    ("property", r"In general, if $A = kB$, where $A$ and $B$ are square matrices of order $n$, then $|A| = k^n|B|$, where $n = 1, 2, 3$."),
                    ("proof", r"Order one: $B = [b]$ and $A = [kb]$, so $|A| = kb = k|B|$." "\n"
                              r"Order two: $\begin{vmatrix}ka & kb\\kc & kd\end{vmatrix} = (ka)(kd) - (kc)(kb) = k^2(ad - cb) = k^2|B|$." "\n"
                              r"Order three: by equation (1), each of the six products of $|A|$ takes exactly one entry from each of the three rows. Each of those entries is $k$ times the entry of $B$. So every product carries $k^3$, and $|A| = k^3|B|$."),
                    ("teaching_example", r"Partly worked. $B$ is a square matrix of order $3$ with $|B| = -2$. Find $|5B|$." "\n"
                                         "Step 1: the order is $n =$ ____.\n"
                                         r"Step 2: $|5B| = 5^{n}|B| =$ ____ $\times (-2)$." "\n"
                                         r"Step 3: $|5B| =$ ____." "\n"
                                         r"Check: $n = 3$, $125 \times (-2) = -250$."),
                    ("watch_for", r"$|kA| = k|A|$ is false in general. For $I$ of order $2$, $|3I| = 9$ but $3|I| = 3$. Every row carries the factor $3$."),
                ],
            ),
        ],
    ),
    qtopic(group="Exercise 4.1", qids=["ex4.1.q3", "ex4.1.q4", "ex4.1.q5", "ex4.1.q6", "ex4.1.q7", "ex4.1.q8"],
           summary="Scalar multiples, determinants of order three and equations between determinants."),
    topic(
        name="Look Back: Determinants", sections=["4.1", "4.2"],
        objective="Summarise how determinants are defined and evaluated and test yourself against common mistakes.",
        summary="Key ideas, three common mistakes with counter examples, and a self check.",
        concepts=[
            concept(
                name="Key Ideas on Expansion", role="reflect", pages="76 to 82", videos=[V110], diagrams=[I_KEY],
                misconceptions=["MC1", "MC2", "MC3"], key_terms=["determinant", "expansion", "scalar multiple"],
                blocks=[
                    ("summary", "Only a square matrix has a determinant, and it is a single number.\n"
                                r"Order one: $|[a]| = a$." "\n"
                                r"Order two: $\begin{vmatrix}a_{11} & a_{12}\\a_{21} & a_{22}\end{vmatrix} = a_{11}a_{22} - a_{21}a_{12}$." "\n"
                                "Order three: expand along any row or column; all six choices give the same value.\n"
                                r"The sign of position $(i, j)$ is $(-1)^{i+j}$." "\n"
                                r"If $A = kB$ and the order is $n = 1, 2$ or $3$, then $|A| = k^n|B|$."),
                    ("watch_for", r"Mistake: $|A|$ is a modulus, so it cannot be negative." "\n"
                                  r"Counter example: $\begin{vmatrix}1 & 4\\3 & 2\end{vmatrix} = -10$."),
                    ("watch_for", r"Mistake: $|kA| = k|A|$ for every square matrix." "\n"
                                  r"Counter example: for $I$ of order $2$, $|3I| = 9$ but $3|I| = 3$."),
                    ("watch_for", r"Mistake: the signs in an expansion are always $+, -, +$." "\n"
                                  r"Counter example: along $R_2$ of the identity matrix of order $3$, the signs $+, -, +$ give $-1$ instead of $1$."),
                    ("checklist", "I can say which matrices have determinants and what the bars mean.\n"
                                  "I can evaluate determinants of order one and two.\n"
                                  "I can expand a determinant of order three along a well chosen line.\n"
                                  "I can explain why the line chosen does not change the value.\n"
                                  r"I can find $|kB|$ from $|B|$."),
                ],
            ),
        ],
    ),
]

# ------------------------------------------------------------------ diagram decisions
ARITH = "LATEX_ARITHMETIC: determinants and algebra are typeset as text; no figure is referred to or asked for"
DECISIONS = {qid: ("none", "none", ARITH) for qid in
             ["eg1", "eg2", "eg3", "eg4", "eg5", "ex4.1.q1", "ex4.1.q2", "ex4.1.q3", "ex4.1.q4", "ex4.1.q5",
              "ex4.1.q6", "ex4.1.q7", "ex4.1.q8"]}

MODULE = module(
    mid="M1", title="Determinants and Their Expansion", short="Determinants", sections="4.1, 4.2, 4.2.1, 4.2.2, 4.2.3",
    pages="76 to 82",
    summary="What a determinant is, how it is defined for orders one, two and three, why every row and column gives the same value, and how a scalar multiple changes it.",
    objectives=[
        "State what the determinant of a square matrix is and which matrices have one.",
        "Evaluate determinants of orders one and two.",
        "Expand a determinant of order three along any row or column with correct signs.",
        r"Use $|kB| = k^n|B|$ for square matrices of order up to three.",
        "Solve equations that involve determinants.",
    ],
    success=[
        "I can tell a determinant from a matrix and read the bar notation.",
        "I can evaluate any determinant of order two or three.",
        "I can choose the quickest line of expansion and get every sign right.",
        r"I can explain why $|kB| = k^n|B|$.",
    ],
    minutes=240,
    recall=[
        (r"Write the system $2x + 5y = 1$, $3x - y = 4$ in the form $AX = B$.",
         r"$\begin{bmatrix}2 & 5\\3 & -1\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix} = \begin{bmatrix}1\\4\end{bmatrix}$", "Class 12, Matrices"),
        (r"For $B = \begin{bmatrix}1 & -3\\0 & 2\end{bmatrix}$, find $4B$.",
         r"$\begin{bmatrix}4 & -12\\0 & 8\end{bmatrix}$", "Class 12, Matrices"),
        (r"Expand $(x - 2)(x + 3)$.", r"$x^2 + x - 6$", "Class 9"),
    ],
    progression={
        "Hook": ("Can one number decide whether two linear equations have a unique solution?", "Video C4-V101"),
        "Recall": ("The prerequisites card and quick retrieval of the matrix form of a system, scalar multiples and algebra.", "Recall card, video C4-V102"),
        "Explore": ("Students compare three pairs of lines with the number built from their coefficients.", "Card: The Number That Decides"),
        "Understand": ("The determinant as a function on square matrices; the two diagonals for order two.", "Videos C4-V103 to C4-V105"),
        "Formalise": ("Definitions for orders one, two and three, notation, remarks and the note on applying the four steps together.", "Teaching cards"),
        "Derive and Prove": (r"Elimination leading to $a_1b_2 - a_2b_1$; agreement of expansions; the rule $|kB| = k^n|B|$.", "Videos C4-V107 and C4-V109"),
        "Apply": ("Solved examples on evaluation and on a determinant equation.", "Examples 1 to 5, videos C4-V151 to C4-V155, partly worked examples"),
        "Practise": ("Evaluating determinants, verifying scalar multiple identities and solving for x.", "Exercise 4.1 questions 1 to 8"),
        "Challenge": ("The trigonometric and polynomial determinants and the vanishing determinant.", "Example 4 and Exercise 4.1 questions 2, 5 and 6"),
        "Reflect": ("Summary and three mistakes with counter examples.", "Look Back card, video C4-V110"),
    },
    misconceptions=["MC1", "MC2", "MC3"],
    topics=TOPICS,
    questions=QUESTIONS,
    diagram_decisions=DECISIONS,
)
