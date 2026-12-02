# -*- coding: utf-8 -*-
"""Media slots added to M2 (Types of Matrices and Equality): concept images, videos and diagram decisions."""
from dsl import video, concept_image

SOLVED = "Solved examples and problem-solving methods"
RECAP = "Concept recap and misconception correction"
CONCEPT = "Concept explanation"
NONE = ["none: concept only"]

# ------------------------------------------------------------------ concept images
I_SORT = concept_image(
    title="Six matrices and three empty trays",
    description=r"The six matrices $P$ to $U$ of the card shown unsorted above three empty trays named only one column, only one row, and as many rows as columns.",
    spec="White background, 16:9. Top half: six matrices in square brackets, three in each of two lines, each with its name. 'P =' a single column with entries 3, −1, 0. 'Q =' a single row with entries 2, 0, 5, 7. 'R =' two rows 1, 2 and 3, 4. 'S =' the single entry 7. 'T =' two rows, each 0, 0, 0. 'U =' two rows 5, 0 and 0, 5. Bottom half: three equal open trays drawn as rounded boxes side by side, outlined blue #0072B2, orange #E69F00 and pink #CC79A7, headed 'Only one column', 'Only one row', 'As many rows as columns'. Each tray holds only a large grey (#6B7280) '?'. No arrows from any matrix to any tray.",
    labels=["P =", "Q =", "R =", "S =", "T =", "U =", "3", "−1", "0", "2", "5", "7", "1", "4",
            "Only one column", "Only one row", "As many rows as columns", "?"],
    context=r"$P$ is $3 \times 1$, $Q$ is $1 \times 4$, $R$ is $2 \times 2$, $S$ is $1 \times 1$, $T$ is $2 \times 3$, $U$ is $2 \times 2$. The sorting is the student's task, so the trays are empty.",
    alt="Six small matrices above three empty trays for sorting by shape.",
    checks=["Every tray is empty", "T has two rows and three columns of zeros", "S has exactly one entry"],
    must_not_show=["any matrix placed in a tray", "orders written beside the matrices"],
)

I_SHAPES = concept_image(
    title="Column, row and square matrices",
    description=r"A $4 \times 1$ column matrix, a $1 \times 4$ row matrix and a square matrix of order $3$ whose diagonal entries $1, 4, 6$ are highlighted.",
    spec="White background, 16:9, three panels side by side. Left panel: a column matrix in square brackets with entries from top 0, √3, −1, 1/2 (the last drawn as a stacked fraction), caption 'column matrix, 4 × 1'. Middle panel: a row matrix with entries −1/2, √5, 2, 3 (the first drawn as a stacked fraction with a leading minus), caption 'row matrix, 1 × 4'. Right panel: a square matrix with rows 1, −3, 1 then 2, 4, −1 then 3, 5, 6, caption 'square matrix of order 3'. In the right panel draw a pink (#CC79A7) slanted band from the top left entry to the bottom right entry covering 1, 4 and 6, with the tag 'diagonal'. Brackets and entries in ink #2B2B2B.",
    labels=["column matrix, 4 × 1", "row matrix, 1 × 4", "square matrix of order 3", "diagonal", "0", "√3", "−1",
            "1/2", "−1/2", "√5", "2", "3", "1", "−3", "4", "5", "6"],
    context=r"The three examples of the card. The diagonal of the square matrix is $a_{11} = 1$, $a_{22} = 4$, $a_{33} = 6$.",
    alt="A column matrix, a row matrix and a square matrix with its diagonal marked.",
    checks=["The diagonal band runs from the top left to the bottom right", "The band covers 1, 4 and 6 only",
            "The column matrix has one column and the row matrix has one row"],
)

I_DIAG = concept_image(
    title="From diagonal to scalar: one more condition",
    description=r"A diagonal matrix with entries $-1.1, 2, 3$ and a scalar matrix with every diagonal entry $\sqrt{3}$, with the off diagonal zeros shaded in both.",
    spec="White background, 16:9. Two 3 by 3 matrices in square brackets side by side joined by a thick grey (#6B7280) arrow. Left matrix, heading 'diagonal matrix': rows −1.1, 0, 0 then 0, 2, 0 then 0, 0, 3. Under it: 'off diagonal entries are 0'. Right matrix, heading 'scalar matrix': rows √3, 0, 0 then 0, √3, 0 then 0, 0, √3. Under it: 'and diagonal entries are equal'. In both matrices shade the six off diagonal cells light grey and circle the three diagonal entries, blue #0072B2 on the left and green #009E73 on the right.",
    labels=["diagonal matrix", "scalar matrix", "−1.1", "0", "2", "3", "√3", "off diagonal entries are 0",
            "and diagonal entries are equal"],
    context=r"A square matrix is diagonal when $b_{ij} = 0$ for $i \neq j$; it is scalar when also $b_{ij} = k$ for $i = j$. Here $k = \sqrt{3}$.",
    alt="A diagonal matrix with unequal diagonal entries beside a scalar matrix with equal ones.",
    checks=["Both matrices are 3 by 3 with six zeros off the diagonal",
            "The left diagonal entries are −1.1, 2 and 3", "All three right diagonal entries are the same"],
)

I_FAMILY = concept_image(
    title="How the square types are nested",
    description=r"Four boxes one inside another, from outside to inside: square, diagonal, scalar, identity, with one example in each ring.",
    spec="White background, 16:9. Draw four rounded rectangles strictly nested. Label them at the top edge, outermost first: 'Square matrices', 'Diagonal matrices', 'Scalar matrices', 'Identity matrices'. Place one 2 by 2 matrix in square brackets in each ring: outer ring rows 1, 2 and 3, 4; second ring rows 2, 0 and 0, 3; third ring rows 5, 0 and 0, 5; innermost box rows 1, 0 and 0, 1. Each matrix sits in its own ring, outside the next box in. Outline colours from outside to inside: grey #6B7280, blue #0072B2, orange #E69F00, pink #CC79A7. All labels in ink #2B2B2B.",
    labels=["Square matrices", "Diagonal matrices", "Scalar matrices", "Identity matrices", "1", "2", "3", "4",
            "0", "5"],
    context=r"$\begin{bmatrix}1 & 2\\3 & 4\end{bmatrix}$ is square but not diagonal, $\begin{bmatrix}2 & 0\\0 & 3\end{bmatrix}$ diagonal but not scalar, $\begin{bmatrix}5 & 0\\0 & 5\end{bmatrix}$ scalar but not identity, $\begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$ identity.",
    alt="Nested boxes showing that identity matrices lie inside scalar, scalar inside diagonal and diagonal inside square matrices.",
    checks=["Identity is inside Scalar, Scalar inside Diagonal, Diagonal inside Square",
            "The example in the diagonal ring has unequal diagonal entries 2 and 3",
            "The example in the scalar ring has equal diagonal entries 5 and 5",
            "The example in the square ring has non zero off diagonal entries"],
    must_not_show=["overlapping circles", "arrows pointing from an outer type to an inner type"],
)

I_EQUAL = concept_image(
    title="Two tests, in order, for equal matrices",
    description=r"A flow chart that tests the orders first and the corresponding entries second, beside a pair of $2 \times 2$ matrices that fail the second test.",
    spec="White background, 16:9. Left side, a top to bottom flow chart in ink #2B2B2B: a decision box 'Same order?'; its 'yes' arrow goes down to a second decision box 'Every partner entry equal?'; the 'yes' arrow of that box goes down to a green (#009E73) result box 'A = B'. Each decision box has a 'no' arrow to the right, both ending in one red orange (#D55E00) result box 'A ≠ B'. Right side: two matrices in square brackets, first with rows 3, 2 and 0, 1, second with rows 2, 3 and 0, 1. Draw pink (#CC79A7) boxes around the two top row positions in both matrices and the caption 'same order, entries differ' underneath.",
    labels=["Same order?", "Every partner entry equal?", "yes", "no", "A = B", "A ≠ B", "3", "2", "0", "1",
            "same order, entries differ"],
    context=r"$\begin{bmatrix}3 & 2\\0 & 1\end{bmatrix}$ and $\begin{bmatrix}2 & 3\\0 & 1\end{bmatrix}$ have order $2 \times 2$ but differ at positions $(1, 1)$ and $(1, 2)$.",
    alt="A two step flow chart for equality of matrices with an example of two matrices that are not equal.",
    checks=["The order is tested before the entries", "Only the two top row positions are marked",
            "Both no arrows lead to the result that the matrices are not equal"],
)

I_MANY = concept_image(
    title="One matrix equation holds several equations",
    description=r"A $2 \times 2$ matrix equation with each position leading to its own ordinary equation: $p + 2 = 5$, $3q = 12$, $r - 1 = 0$, $s = -3$.",
    spec="White background, 16:9. Top: a matrix equation. Left matrix rows 'p + 2', '3q' then 'r − 1', 's'. An equals sign. Right matrix rows '5', '12' then '0', '−3'. Colour the four positions in both matrices alike: top left blue #0072B2, top right orange #E69F00, bottom left pink #CC79A7, bottom right green #009E73. Below, four boxes in a line, each outlined in the colour of its position and joined to it by a thin arrow: 'p + 2 = 5', '3q = 12', 'r − 1 = 0', 's = −3'. At the very top the caption 'one 2 × 2 equation' and at the bottom 'four ordinary equations'.",
    labels=["one 2 × 2 equation", "p + 2", "3q", "r − 1", "s", "=", "5", "12", "0", "−3", "p + 2 = 5", "3q = 12",
            "r − 1 = 0", "s = −3", "four ordinary equations"],
    context=r"Equal matrices of order $m \times n$ give $mn$ equations. Here $p = 3$, $q = 4$ and $r = 1$ are not written in the picture; the fourth equation, $s = -3$, is already solved as it stands.",
    alt="Four colour coded positions of a matrix equation, each turned into one ordinary equation.",
    checks=["Each equation pairs the entries from the same position on both sides", "There are exactly four equations",
            "No solved values of p, q or r are written"],
)

I_KEY = concept_image(
    title="Types of matrices and the equality test on one sheet",
    description=r"A map with shape types (column, row, square), the chain square, diagonal, scalar, identity, the zero matrix of any order, and the two conditions for equality.",
    spec="White background, 16:9, three horizontal bands. Top band, heading 'By shape': three boxes 'column: m × 1', 'row: 1 × n', 'square: m = n'. Middle band, heading 'Inside square': four boxes in a line 'square', 'diagonal', 'scalar', 'identity', with grey (#6B7280) arrows between neighbours; above the arrows the added conditions 'off diagonal 0', 'diagonal equal', 'diagonal 1'. A separate box at the right end of the middle band: 'zero: every entry 0, any order'. Bottom band, heading 'Equality': two boxes 'same order' and 'equal partner entries' joined by a '+', then an arrow to a green (#009E73) box 'A = B'.",
    labels=["By shape", "column: m × 1", "row: 1 × n", "square: m = n", "Inside square", "square", "diagonal",
            "scalar", "identity", "off diagonal 0", "diagonal equal", "diagonal 1", "zero: every entry 0, any order",
            "Equality", "same order", "equal partner entries", "+", "A = B"],
    context=r"Diagonal adds $a_{ij} = 0$ for $i \neq j$; scalar adds equal diagonal entries; identity makes them $1$. $A = B$ needs the same order and $a_{ij} = b_{ij}$.",
    alt="A summary map of the types of matrices and the two conditions for equality.",
    checks=["The three added conditions appear in the order off diagonal zero, diagonal equal, diagonal one",
            "The zero matrix is not placed inside the chain"],
)

# ------------------------------------------------------------------ card videos
V_SORT = video(
    vid="C3-V221", title="Sorting Matrices by Their Shape",
    concept="Grouping matrices by their orders", pages="39",
    objective="Compare matrices by order and group those with one column, one row, or as many rows as columns.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:35", "Before any names, just look at shapes. Whatever the numbers are, count the rows and the columns.",
         r"Five matrices: $\begin{bmatrix}4\\-9\end{bmatrix}$, $\begin{bmatrix}1 & 1 & 6\end{bmatrix}$, $\begin{bmatrix}2 & 0\\1 & 6\end{bmatrix}$, $\begin{bmatrix}8\end{bmatrix}$, $\begin{bmatrix}3 & 1\\0 & 5\\2 & 2\end{bmatrix}$"),
        ("0:35-1:20", "Pause and write each order, rows first. Then compare yours.",
         r"Orders $2 \times 1$, $1 \times 3$, $2 \times 2$, $1 \times 1$, $3 \times 2$ appear under the matrices."),
        ("1:20-2:05", "Now three trays: only one column, only one row, and as many rows as columns. The order alone decides the tray. The values inside never matter.",
         "Three trays; the first three matrices move into their trays one at a time."),
        ("2:05-3:00", "Two are left, and they are curious. Think before you watch. The one by one matrix passes every test, so it goes in all three trays. The three by two matrix passes none.",
         r"$\begin{bmatrix}8\end{bmatrix}$ copied into all three trays; the $3 \times 2$ matrix left outside."),
    ],
    equations=[r"Order $m \times n$: rows first, then columns"],
    examples=NONE,
    pauses=[
        ("0:45", "Write the order of each of the five matrices.",
         r"$2 \times 1$, $1 \times 3$, $2 \times 2$, $1 \times 1$, $3 \times 2$"),
        ("2:15", r"Which trays accept $\begin{bmatrix}8\end{bmatrix}$, and which accept the $3 \times 2$ matrix?",
         r"$\begin{bmatrix}8\end{bmatrix}$ fits all three; the $3 \times 2$ matrix fits none."),
    ],
    takeaway="Shape is decided by the order alone, and one matrix may fit several groups or none.",
    minutes=3,
    post_check=[
        (r"Which of the three groups takes a matrix of order $5 \times 1$?", "Only one column."),
        (r"Which of the three groups takes a matrix of order $4 \times 4$?", "As many rows as columns."),
        (r"Does a matrix of order $4 \times 2$ belong to any of the three groups?", "No."),
    ],
    summary="Writes the orders of five matrices and sorts them into three shape groups, including one that fits all groups and one that fits none.",
)

V_SHAPES = video(
    vid="C3-V222", title="What the Suffixes Say about Shape",
    concept="General forms of column, row and square matrices and the diagonal", pages="39",
    objective="Write the general forms of column, row and square matrices and pick out diagonal elements.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:45", "A column matrix has just one column. Look at its addresses and ask what stays the same. Every one ends in one: the second suffix never changes.",
         r"$\begin{bmatrix}a_{11}\\a_{21}\\\vdots\\a_{m1}\end{bmatrix} = [a_{ij}]_{m \times 1}$"),
        ("0:45-1:20", "Turn it round. A row matrix has one row, so now the first suffix is always one.",
         r"$\begin{bmatrix}b_{11} & b_{12} & \cdots & b_{1n}\end{bmatrix} = [b_{ij}]_{1 \times n}$"),
        ("1:20-2:05", "A square matrix has as many rows as columns, and we call that number its order. Its diagonal is made of the entries whose two suffixes match.",
         r"A $3 \times 3$ array of $a_{ij}$ with $a_{11}$, $a_{22}$, $a_{33}$ circled."),
        ("2:05-3:00", "Test it on numbers. Pause and name the diagonal. It runs from top left to bottom right. The other slant looks tempting but it is not the diagonal. A two by three matrix is not square, so we do not speak of its diagonal.",
         r"$\begin{bmatrix}7 & 2 & 9\\0 & -3 & 4\\5 & 1 & 8\end{bmatrix}$ with $7, -3, 8$ circled and the other slant crossed; a $2 \times 3$ matrix tagged not square."),
    ],
    equations=[r"$[a_{ij}]_{m \times 1}$, $[b_{ij}]_{1 \times n}$, $[a_{ij}]_{m \times m}$",
               r"Diagonal elements $a_{11}, a_{22}, \ldots, a_{nn}$"],
    examples=NONE,
    pauses=[
        ("0:22", "In a column matrix, which suffix never changes, and what is its value?",
         r"The second suffix, which is always $1$."),
        ("2:12", r"Name the diagonal elements of $\begin{bmatrix}7 & 2 & 9\\0 & -3 & 4\\5 & 1 & 8\end{bmatrix}$.",
         r"$7$, $-3$, $8$"),
    ],
    takeaway=r"A column matrix keeps the second suffix at $1$, a row matrix keeps the first at $1$, and diagonal entries have equal suffixes.",
    minutes=3,
    post_check=[
        (r"How many diagonal elements does a square matrix of order $5$ have?", r"$5$"),
        (r"Is $a_{23}$ a diagonal element of a square matrix?", "No. Its suffixes differ."),
        (r"What is the order of a row matrix with $6$ entries?", r"$1 \times 6$"),
    ],
    summary="Uses suffixes to describe column, row and square matrices and picks out the diagonal of a three by three matrix.",
)

V_IDZERO = video(
    vid="C3-V223", title="Testing for Identity and Zero Matrices",
    concept="The rule for the identity matrix, counting its entries, and zero matrices of any order",
    pages="40 to 41",
    objective="Test matrices against the definitions of identity and zero matrices.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:45", "You have met the identity and zero matrices. Now test borderline cases with the exact rule: one wherever the two suffixes match, zero wherever they differ.",
         r"$a_{ij} = 1$ if $i = j$ and $a_{ij} = 0$ if $i \neq j$; the matrix $I_3$."),
        ("0:45-1:35", "Here are two near misses. Pause and judge the second one. All ones fails, because places off the diagonal must hold zero. Ones on the other slant also fail, because the ones sit in the wrong places.",
         r"$\begin{bmatrix}1 & 1\\1 & 1\end{bmatrix}$ crossed; $\begin{bmatrix}0 & 1\\1 & 0\end{bmatrix}$ crossed."),
        ("1:35-2:20", "How many ones and how many zeros are in an identity matrix of order n? There are n squared places and n of them lie on the diagonal. Try order four.",
         r"$I_4$ with $4$ ones and $12$ zeros; $n$ ones and $n^2 - n$ zeros."),
        ("2:20-3:00", "A zero matrix asks only that every entry be zero, so any shape will do. A square zero matrix also satisfies the definitions of diagonal and scalar, with k equal to zero, but it is not an identity.",
         r"Zero matrices of orders $1 \times 2$, $2 \times 3$ and $2 \times 2$, each called $O$."),
    ],
    equations=[r"$a_{ij} = \begin{cases}1 & \text{if } i = j\\0 & \text{if } i \neq j\end{cases}$",
               r"$I_n$ has $n$ ones and $n^2 - n$ zeros"],
    examples=NONE,
    pauses=[
        ("0:55", r"Is $\begin{bmatrix}0 & 1\\1 & 0\end{bmatrix}$ an identity matrix? Give a reason.",
         r"No. $a_{11} = 0$, but an identity matrix has $1$ wherever $i = j$."),
        ("1:55", r"How many zeros does $I_4$ contain?", r"$12$"),
    ],
    takeaway=r"An identity matrix has $1$ exactly where $i = j$ and $0$ elsewhere; a zero matrix may have any order.",
    minutes=3,
    post_check=[
        (r"How many zeros does $I_5$ contain?", r"$20$"),
        (r"Is $\begin{bmatrix}1 & 0 & 0\\0 & 1 & 0\end{bmatrix}$ an identity matrix?", "No. It is not square."),
    ],
    summary="Tests near misses against the rule for the identity matrix, counts its ones and zeros and looks at zero matrices of different shapes.",
)

V_EQUAL = video(
    vid="C3-V224", title="Equal or Not? Testing Tricky Pairs",
    concept="Applying the two conditions to decide whether two matrices are equal", pages="41",
    objective="Apply both conditions of equality to decide whether two matrices are equal.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:35", "Two matrices are equal when two things both hold: the same order, and equal entries in every corresponding place. Let us push these two tests to their limits.",
         r"Test 1: same order. Test 2: $a_{ij} = b_{ij}$ for all $i$ and $j$."),
        ("0:35-1:25", "The first pair looks different on paper. But equality compares values, not the way they are written. Pause, then check the order and each place.",
         r"$\begin{bmatrix}\frac{1}{2} & \sqrt{16}\end{bmatrix}$ and $\begin{bmatrix}0.5 & 4\end{bmatrix}$"),
        ("1:25-2:10", "The second pair holds the same six numbers in the same reading order. But one is two by three and the other three by two. The first test fails, so we stop there.",
         r"$\begin{bmatrix}1 & 2 & 3\\4 & 5 & 6\end{bmatrix}$ and $\begin{bmatrix}1 & 2\\3 & 4\\5 & 6\end{bmatrix}$"),
        ("2:10-3:00", "The third pair has the same order and three places agree. Hunt for the fourth. One mismatch is enough to say the matrices are not equal.",
         r"$\begin{bmatrix}9 & -3\\0 & 7\end{bmatrix}$ and $\begin{bmatrix}9 & 3\\0 & 7\end{bmatrix}$ with position $(1, 2)$ marked."),
    ],
    equations=[r"$A = B$: same order and $a_{ij} = b_{ij}$ for all $i, j$"],
    examples=NONE,
    pauses=[
        ("0:50", r"Are $\begin{bmatrix}\frac{1}{2} & \sqrt{16}\end{bmatrix}$ and $\begin{bmatrix}0.5 & 4\end{bmatrix}$ equal?",
         r"Yes. Both have order $1 \times 2$ and corresponding values are equal."),
        ("2:18", r"Which position stops $\begin{bmatrix}9 & -3\\0 & 7\end{bmatrix}$ and $\begin{bmatrix}9 & 3\\0 & 7\end{bmatrix}$ from being equal?",
         r"Position $(1, 2)$, because $-3 \neq 3$."),
    ],
    takeaway="Test the order first; then every corresponding value must agree, and one mismatch settles it.",
    minutes=3,
    post_check=[
        (r"Are the zero matrices of orders $2 \times 2$ and $2 \times 3$ equal?", "No. Their orders differ."),
        (r"Are $\begin{bmatrix}2^3\\-1\end{bmatrix}$ and $\begin{bmatrix}8\\-1\end{bmatrix}$ equal?", "Yes."),
        (r"If $A = B$ and $A$ has order $3 \times 2$, what is the order of $B$?", r"$3 \times 2$"),
    ],
    summary="Tests three pairs of matrices: equal values written differently, equal numbers in different shapes, and a single mismatched position.",
)

V_KEY = video(
    vid="C3-V225", title="Types and Equality: Clearing the Mix Ups",
    concept="Recap of the types of matrices and equality with common mistakes", pages="39 to 43",
    objective="Correct common mistakes about diagonal, scalar and identity matrices and about equality.",
    category=RECAP,
    scenes=[
        ("0:00-0:45", "Sort by shape first: column, row or square. Inside the square family each new name adds one condition.",
         "Column, row, square; then square, diagonal, scalar, identity as a chain."),
        ("0:45-1:40", "Claim one: if all the entries are equal, the matrix is scalar. Test it on a two by two full of sevens. Pause and decide.",
         r"$\begin{bmatrix}7 & 7\\7 & 7\end{bmatrix}$ with the off diagonal entries ringed."),
        ("1:40-2:30", "It is not even diagonal. Claim two: every diagonal matrix is scalar. Here the off diagonal entries are zero, but six and one are not equal, so the claim fails.",
         r"$\begin{bmatrix}6 & 0\\0 & 1\end{bmatrix}$ with $6$ and $1$ ringed."),
        ("2:30-3:30", "Finally, equality. A matrix equation is several ordinary equations at once and every one must hold. Look at this one and pause. One letter cannot be two numbers, so no value works.",
         r"$\begin{bmatrix}t & t\end{bmatrix} = \begin{bmatrix}2 & 3\end{bmatrix}$"),
    ],
    equations=[r"Diagonal: $a_{ij} = 0$ for $i \neq j$", r"$\begin{bmatrix}t & t\end{bmatrix} = \begin{bmatrix}2 & 3\end{bmatrix}$"],
    examples=NONE,
    pauses=[
        ("1:05", r"Is $\begin{bmatrix}7 & 7\\7 & 7\end{bmatrix}$ a scalar matrix?",
         r"No. Its off diagonal entries are not $0$."),
        ("2:50", r"Is there a value of $t$ with $\begin{bmatrix}t & t\end{bmatrix} = \begin{bmatrix}2 & 3\end{bmatrix}$?",
         r"No. $t$ cannot be both $2$ and $3$."),
    ],
    takeaway="Check the order, then zeros off the diagonal, then equal diagonal entries; for equality check every position.",
    minutes=3.5,
    post_check=[
        (r"To which of these types does $\begin{bmatrix}-2 & 0\\0 & -2\end{bmatrix}$ not belong: square, scalar, identity?", "Identity."),
        (r"Find $t$ if $\begin{bmatrix}t & 4\end{bmatrix} = \begin{bmatrix}9 & 4\end{bmatrix}$.", r"$t = 9$"),
    ],
    summary="Recaps the types of matrices, disproves two common claims with counter examples and shows a matrix equation with no solution.",
)

# ------------------------------------------------------------------ question videos
Q_EG4 = video(
    vid="C3-V251", title="Solved: Six Unknowns from Equal Matrices",
    concept="Finding unknowns by comparing the nine positions of two equal matrices", pages="41",
    objective="Find the unknowns in a pair of equal matrices by equating corresponding elements.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "Two three by three matrices are equal. Find a, b, c, x, y and z. Pause and try it first.",
         r"$\begin{bmatrix}x+3 & z+4 & 2y-7\\-6 & a-1 & 0\\b-3 & -21 & 0\end{bmatrix} = \begin{bmatrix}0 & 6 & 3y-2\\-6 & -3 & 2c+2\\2b+4 & -21 & 0\end{bmatrix}$"),
        ("0:35-1:10", "Equal matrices agree position by position. So each of the nine places gives a statement.",
         "Position (1, 1) lit in both matrices, then the others in turn."),
        ("1:10-2:15", "Take the top row. Pause and write its three equations. Then solve them one at a time, keeping y terms together in the third.",
         r"$x + 3 = 0$, so $x = -3$; $z + 4 = 6$, so $z = 2$; $2y - 7 = 3y - 2$, so $y = -5$."),
        ("2:15-3:20", "The rest of the unknowns come from three more positions. Be careful with b, which appears on both sides. Pause and solve its equation.",
         r"$a - 1 = -3$, so $a = -2$; $0 = 2c + 2$, so $c = -1$; $b - 3 = 2b + 4$, so $b = -7$."),
        ("3:20-4:00", "The three places not used hold minus six, minus twenty one and zero on both sides, so they are already true. Here are all six values.",
         r"$-6 = -6$, $-21 = -21$, $0 = 0$; $a = -2$, $b = -7$, $c = -1$, $x = -3$, $y = -5$, $z = 2$."),
    ],
    equations=[r"$x + 3 = 0$, $z + 4 = 6$, $2y - 7 = 3y - 2$", r"$a - 1 = -3$, $0 = 2c + 2$, $b - 3 = 2b + 4$"],
    examples=["Example 4"],
    pauses=[
        ("0:28", "Try it first. How many positions can be compared?", r"$9$"),
        ("1:18", "Write the three equations given by the top row.",
         r"$x + 3 = 0$, $z + 4 = 6$, $2y - 7 = 3y - 2$"),
        ("2:35", r"Solve $b - 3 = 2b + 4$.", r"$b = -7$"),
    ],
    takeaway="Equate corresponding elements, solve the equations one by one, and check the places with no unknowns.",
    minutes=4,
    post_check=[
        (r"Find $x$ if $\begin{bmatrix}x - 4\\7\end{bmatrix} = \begin{bmatrix}1\\7\end{bmatrix}$.", r"$x = 5$"),
        (r"Find $y$ and $z$ if $\begin{bmatrix}3y\\z + 1\end{bmatrix} = \begin{bmatrix}y + 8\\0\end{bmatrix}$.",
         r"$y = 4$, $z = -1$"),
    ],
    summary="Turns an equality of two three by three matrices into six ordinary equations and solves them for six unknowns.",
)

Q_EG5 = video(
    vid="C3-V252", title="Solved: Two Pairs of Simultaneous Equations",
    concept="Unknowns that share positions in a matrix equation", pages="41 to 42",
    objective="Solve a matrix equation whose positions give two pairs of simultaneous equations.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find a, b, c and d from this matrix equation. Pause and try it first.",
         r"$\begin{bmatrix}2a+b & a-2b\\5c-d & 4c+3d\end{bmatrix} = \begin{bmatrix}4 & -3\\11 & 24\end{bmatrix}$"),
        ("0:30-1:10", "Equate corresponding elements. The four equations fall into two pairs: one pair holds a and b, the other holds c and d.",
         r"$2a + b = 4$, $a - 2b = -3$; $5c - d = 11$, $4c + 3d = 24$."),
        ("1:10-2:20", "Solve the first pair by substitution. Pause and make b the subject. Putting it into the second equation leaves only a.",
         r"$b = 4 - 2a$; $a - 2(4 - 2a) = -3$; $5a = 5$; $a = 1$, $b = 2$."),
        ("2:20-3:30", "The same idea works for the second pair, this time by making d the subject. Pause and finish it yourself.",
         r"$d = 5c - 11$; $4c + 3(5c - 11) = 24$; $19c = 57$; $c = 3$, $d = 4$."),
        ("3:30-4:00", "Check by putting all four values back. Every position matches the right hand side.",
         r"$\begin{bmatrix}4 & -3\\11 & 24\end{bmatrix}$; $a = 1$, $b = 2$, $c = 3$, $d = 4$."),
    ],
    equations=[r"$2a + b = 4$, $a - 2b = -3$", r"$5c - d = 11$, $4c + 3d = 24$"],
    examples=["Example 5"],
    pauses=[
        ("0:22", "Try it first. How many ordinary equations does this matrix equation give?", r"$4$"),
        ("1:22", r"Make $b$ the subject of $2a + b = 4$.", r"$b = 4 - 2a$"),
        ("2:30", r"Solve $5c - d = 11$ together with $4c + 3d = 24$.", r"$c = 3$, $d = 4$"),
    ],
    takeaway="Group the equations by the unknowns they share, solve each pair, and check every position.",
    minutes=4,
    post_check=[
        (r"Solve $\begin{bmatrix}a + b & a - b\end{bmatrix} = \begin{bmatrix}9 & 1\end{bmatrix}$.", r"$a = 5$, $b = 4$"),
        (r"Solve $\begin{bmatrix}2c + d & c - d\end{bmatrix} = \begin{bmatrix}8 & 1\end{bmatrix}$.", r"$c = 3$, $d = 2$"),
    ],
    summary="Writes four equations from a two by two matrix equation and solves them as two pairs by substitution.",
)

Q_E7 = video(
    vid="C3-V253", title="Solved: Choosing Which Equation to Use First",
    concept="Four unknowns from four positions of equal matrices", pages="42",
    objective="Solve for four unknowns from a matrix equation in a sensible order.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find a, b, c and d from this equation. Pause and try it first.",
         r"$\begin{bmatrix}a-b & 2a+c\\2a-b & 3c+d\end{bmatrix} = \begin{bmatrix}-1 & 5\\0 & 13\end{bmatrix}$"),
        ("0:30-1:00", "One equation for each position. Notice which letters each one contains.",
         r"$a - b = -1$, $2a + c = 5$, $2a - b = 0$, $3c + d = 13$."),
        ("1:00-1:55", "Two equations contain only a and b, and both have minus b. So subtracting one from the other removes b. Pause and subtract. Then b follows from a minus b.",
         r"$(2a - b) - (a - b) = 0 - (-1)$, so $a = 1$; then $b = 2$."),
        ("1:55-2:25", "With a known, the equation two a plus c now has a single unknown.",
         r"$2(1) + c = 5$, so $c = 3$."),
        ("2:25-3:00", "And with c known, the last equation gives d. Pause and find it.",
         r"$3(3) + d = 13$, so $d = 4$."),
        ("3:00-3:30", "Put the four values back into the left hand matrix to check every position.",
         r"$\begin{bmatrix}-1 & 5\\0 & 13\end{bmatrix}$; $a = 1$, $b = 2$, $c = 3$, $d = 4$."),
    ],
    equations=[r"$a - b = -1$, $2a + c = 5$, $2a - b = 0$, $3c + d = 13$"],
    examples=["Exercise 3.1 Q7"],
    pauses=[
        ("0:22", r"Try it first. Which two positions involve only $a$ and $b$?",
         r"The top left and bottom left positions: $a - b = -1$ and $2a - b = 0$."),
        ("1:20", r"Subtract $a - b = -1$ from $2a - b = 0$. What do you get?", r"$a = 1$"),
        ("2:35", r"With $c = 3$, find $d$ from $3c + d = 13$.", r"$d = 4$"),
    ],
    takeaway="Start with the equations that share the fewest unknowns and carry each value forward.",
    minutes=3.5,
    post_check=[
        (r"Solve $\begin{bmatrix}p - q & 2p - q\end{bmatrix} = \begin{bmatrix}2 & 7\end{bmatrix}$.", r"$p = 5$, $q = 3$"),
        (r"If $3c + d = 10$ and $c = 4$, what is $d$?", r"$-2$"),
    ],
    summary="Solves four unknowns from a two by two matrix equation by first using the two positions that share two unknowns.",
)

Q_E8 = video(
    vid="C3-V254", title="Solved: When Is a Matrix Square?",
    concept="The condition for a matrix of order m by n to be square", pages="43",
    objective="Identify the condition on the order for a matrix to be square.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "A matrix of order m by n is square under which condition? Pause and choose an option first.",
         r"$A = [a_{ij}]_{m \times n}$. (A) $m < n$ (B) $m > n$ (C) $m = n$ (D) None of these"),
        ("0:30-1:05", "Read the small order beside the bracket. The first letter counts the rows and the second counts the columns. Before reading on, recall what the word square asks of these two counts.",
         r"$m$ rows, $n$ columns."),
        ("1:05-1:35", "Test the first two options with shapes. Two rows and five columns gives a long, low rectangle. Five rows and two columns gives a tall one. Neither is square.",
         r"A $2 \times 5$ shape and a $5 \times 2$ shape, both crossed."),
        ("1:35-2:00", "A square matrix has as many rows as columns, so m must equal n. The answer is option C.",
         r"(C) $m = n$"),
    ],
    equations=[r"Square matrix: number of rows $=$ number of columns"],
    examples=["Exercise 3.1 Q8"],
    pauses=[
        ("0:22", r"Try it first. In $[a_{ij}]_{m \times n}$, what do $m$ and $n$ count?",
         r"$m$ counts the rows and $n$ counts the columns."),
        ("1:28", "Which option describes a square matrix?", r"(C) $m = n$"),
    ],
    takeaway=r"A matrix of order $m \times n$ is square exactly when $m = n$.",
    minutes=2,
    post_check=[
        (r"A square matrix has $49$ elements. What is its order?", r"$7 \times 7$"),
        (r"For which value of $n$ is a $6 \times n$ matrix square?", r"$n = 6$"),
    ],
    summary="Reads the meaning of the order of a matrix, rules out unequal shapes and picks the condition for a square matrix.",
)

Q_E9 = video(
    vid="C3-V255", title="Solved: When No Value Works",
    concept="Deciding whether two matrices can be made equal", pages="43",
    objective="Check that one value of each unknown satisfies every position of a matrix equation.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "Which values of x and y make these two matrices equal? One option says it is not possible. Pause and try it first.",
         r"$\begin{bmatrix}3x+7 & 5\\y+1 & 2-3x\end{bmatrix}$ and $\begin{bmatrix}0 & y-2\\8 & 4\end{bmatrix}$. (A) $x = \frac{-1}{3}$, $y = 7$ (B) Not possible to find (C) $y = 7$, $x = \frac{-2}{3}$ (D) $x = \frac{-1}{3}$, $y = \frac{-2}{3}$"),
        ("0:35-1:10", "Equal matrices must agree in all four places. Write all four equations before choosing anything.",
         r"$3x + 7 = 0$, $5 = y - 2$, $y + 1 = 8$, $2 - 3x = 4$."),
        ("1:10-1:45", "Take the two equations with y. Pause and solve. Both give the same value, so y causes no trouble.",
         r"$y = 7$ from both."),
        ("1:45-2:50", "Now the two equations with x. Solve each one on its own. Pause before the values appear.",
         r"$3x + 7 = 0$ gives $x = -\frac{7}{3}$; $2 - 3x = 4$ gives $x = -\frac{2}{3}$."),
        ("2:50-3:30", "One letter cannot take two values, so no choice of x works. Option C satisfies the fourth position but not the first. The answer is B, not possible to find.",
         r"With $x = -\frac{2}{3}$: $3x + 7 = 5 \neq 0$. Answer (B)."),
    ],
    equations=[r"$3x + 7 = 0$, $5 = y - 2$, $y + 1 = 8$, $2 - 3x = 4$"],
    examples=["Exercise 3.1 Q9"],
    pauses=[
        ("0:28", "Try it first. How many equations must hold for the two matrices to be equal?", r"$4$"),
        ("1:15", r"Solve $5 = y - 2$ and $y + 1 = 8$. Do they agree?", r"Yes, both give $y = 7$."),
        ("2:00", r"Solve $3x + 7 = 0$ and $2 - 3x = 4$ separately.",
         r"$x = -\frac{7}{3}$ and $x = -\frac{2}{3}$"),
    ],
    takeaway="A value must satisfy every position that contains it; if two positions disagree, the matrices cannot be equal.",
    minutes=3.5,
    post_check=[
        (r"Is there a value of $x$ with $\begin{bmatrix}2x & x + 1\end{bmatrix} = \begin{bmatrix}6 & 4\end{bmatrix}$?", r"Yes, $x = 3$."),
        (r"Is there a value of $x$ with $\begin{bmatrix}x + 5 & 2x\end{bmatrix} = \begin{bmatrix}7 & 6\end{bmatrix}$?",
         r"No. One position needs $x = 2$ and the other needs $x = 3$."),
    ],
    summary="Writes the four equations of a matrix equality and finds that two of them demand different values of x, so the matrices cannot be equal.",
)

# ------------------------------------------------------------------ older solution video, restated in full
R_V203 = video(
    vid="C3-V203", title="Solved: Unknowns from Equal Matrices",
    concept="Solving three kinds of equality problems", pages="42",
    objective="Find unknown entries when matching positions give direct, product and simultaneous equations.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "Three matrix equations, and in each we want x, y and z. Pause and try them first.",
         r"(i) $\begin{bmatrix}4 & 3\\x & 5\end{bmatrix} = \begin{bmatrix}y & z\\1 & 5\end{bmatrix}$ (ii) $\begin{bmatrix}x+y & 2\\5+z & xy\end{bmatrix} = \begin{bmatrix}6 & 2\\5 & 8\end{bmatrix}$ (iii) $\begin{bmatrix}x+y+z\\x+z\\y+z\end{bmatrix} = \begin{bmatrix}9\\5\\7\end{bmatrix}$"),
        ("0:35-1:10", "Both sides of each equation have the same order, so match position with position. In part one every unknown faces a number, so read the values directly.",
         r"(i) $y = 4$, $z = 3$, $x = 1$."),
        ("1:10-2:20", "In part two the sum of x and y is six, their product is eight, and five plus z is five. Pause and find every ordered pair x, y. The two numbers are the roots of a quadratic, and either one can be x.",
         r"$x + y = 6$, $xy = 8$, $5 + z = 5$; $t^2 - 6t + 8 = 0$; $(x, y) = (4, 2)$ or $(2, 4)$, with $z = 0$."),
        ("2:20-3:30", "Part three is a column matrix, so it gives three equations. Subtracting one equation from another removes two unknowns at a time. Pause and find y.",
         r"$x + y + z = 9$, $x + z = 5$, $y + z = 7$; $y = 9 - 5 = 4$; $x = 9 - 7 = 2$; $z = 5 - 2 = 3$."),
        ("3:30-4:00", "Here are all the answers. In part two, keep both solutions.",
         r"(i) $x = 1$, $y = 4$, $z = 3$ (ii) $x = 4$, $y = 2$, $z = 0$ or $x = 2$, $y = 4$, $z = 0$ (iii) $x = 2$, $y = 4$, $z = 3$"),
    ],
    equations=[r"$x + y = 6$, $xy = 8$", r"$x + y + z = 9$, $x + z = 5$, $y + z = 7$"],
    examples=["Exercise 3.1 Q6"],
    pauses=[
        ("0:25", "Try all three. In part (i), which position holds $x$?", "Row $2$, column $1$."),
        ("1:30", r"Two numbers add to $6$ and multiply to $8$. Write every ordered pair $(x, y)$.", r"$(4, 2)$ and $(2, 4)$."),
        ("2:40", r"Use $x + y + z = 9$ and $x + z = 5$ to find $y$.", r"$y = 4$"),
    ],
    takeaway="Write one equation for each position, and keep every solution the equations allow.",
    minutes=4,
    post_check=[
        (r"A matrix equality gives $x + y = 5$ and $xy = 6$. Write every ordered pair $(x, y)$.", r"$(2, 3)$ and $(3, 2)$"),
        (r"Find $p$, $q$ and $r$ if $\begin{bmatrix}p+q+r\\p+r\\q+r\end{bmatrix} = \begin{bmatrix}6\\4\\5\end{bmatrix}$.", r"$p = 1$, $q = 2$, $r = 3$"),
    ],
    summary="Solves three matrix equations for unknown entries, including one with two possible solutions and one that needs three simultaneous equations.",
)

TEXT = "TEXT_SUFFICIENT: all the information is in the words"
ARRAY = "LATEX_TABLE: matrices are typeset as text"
ALGEBRA = "LATEX_ARITHMETIC: equations solved by algebra"

MEDIA = dict(
    cards={
        "Sorting Matrices by Shape": dict(image=I_SORT, video=V_SORT),
        "Row, Column and Square Matrices": dict(image=I_SHAPES, video=V_SHAPES),
        "Diagonal and Scalar Matrices": dict(image=I_DIAG),
        "Identity and Zero Matrices": dict(image=I_FAMILY, video=V_IDZERO),
        "Two Conditions for Equality": dict(image=I_EQUAL, video=V_EQUAL),
        "One Matrix Equation, Many Equations": dict(image=I_MANY),
        "Key Ideas on Types and Equality": dict(image=I_KEY, video=V_KEY),
    },
    questions={
        "eg4": dict(video=Q_EG4),
        "eg5": dict(video=Q_EG5),
        "ex3.1.q7": dict(video=Q_E7),
        "ex3.1.q8": dict(video=Q_E8),
        "ex3.1.q9": dict(video=Q_E9),
    },
    replace_videos={"C3-V203": R_V203},
    diagrams={
        "eg4": ("none", "none", ALGEBRA),
        "eg5": ("none", "none", ALGEBRA),
        "ex3.1.q6": ("none", "none", ALGEBRA),
        "ex3.1.q7": ("none", "none", ALGEBRA),
        "ex3.1.q8": ("none", "none", TEXT),
        "ex3.1.q9": ("none", "none", ALGEBRA),
        "m2.mcq1": ("none", "none", ARRAY),
        "m2.mcq2": ("none", "none", ALGEBRA),
        "m2.mcq3": ("none", "none", ARRAY),
        "m2.ar": ("none", "none", TEXT),
        "m2.case": ("none", "none", "TEXT_SUFFICIENT: the lamp pattern is described in words and answered as a matrix"),
        "m2.hots": ("none", "none", ALGEBRA),
        "m2.exit1": ("none", "none", ARRAY),
        "m2.exit2": ("none", "none", ALGEBRA),
        "m2.exit3": ("none", "none", ARRAY),
    },
)
