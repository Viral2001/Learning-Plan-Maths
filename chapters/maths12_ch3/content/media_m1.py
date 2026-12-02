# -*- coding: utf-8 -*-
"""Media slots added to M1 (Matrices and Their Order): concept images, videos and diagram decisions."""
from dsl import video, concept_image, diagram

SOLVED = "Solved examples and problem-solving methods"
RECAP = "Concept recap and misconception correction"
CONCEPT = "Concept explanation"
NONE = ["none: concept only"]

# ------------------------------------------------------------------ concept images
I_WHY = concept_image(
    title="One instruction can change a whole table",
    description=r"Two panels. The first shows a $2 \times 2$ patch of brightness values $40, 90, 120, 200$ turned by the single instruction of adding $20$ into $60, 110, 140, 220$. The second shows the coefficients of $2x + y = 7$ and $x - y = 2$ lifted into one $2 \times 2$ block.",
    spec="White background, 16:9, two panels side by side separated by a thin grey (#6B7280) line. Left panel, heading 'A photo patch' at the top. Draw a 2 by 2 grid of square cells with values, top row 40 and 90, bottom row 120 and 200, in ink #2B2B2B. To its right a thick arrow in #CC79A7 carrying the tag '+20 to every entry'. After the arrow a second 2 by 2 grid with top row 60 and 110, bottom row 140 and 220, numbers in green #009E73. Right panel, heading 'Coefficients of two equations'. Write '2x + y = 7' above 'x − y = 2'. Below them a downward arrow in #6B7280 and then a matrix in large square brackets with top row 2 and 1, bottom row 1 and −1. Colour the top equation and the top row blue #0072B2, the bottom equation and the bottom row orange #E69F00.",
    labels=["A photo patch", "40", "90", "120", "200", "+20 to every entry", "60", "110", "140", "220",
            "Coefficients of two equations", "2x + y = 7", "x − y = 2", "2", "1", "−1"],
    context=r"$40 + 20 = 60$, $90 + 20 = 110$, $120 + 20 = 140$, $200 + 20 = 220$. The coefficients of $x$ and $y$ are $2, 1$ in $2x + y = 7$ and $1, -1$ in $x - y = 2$.",
    alt="A small table of brightness values all raised by 20, and the coefficients of two linear equations kept as one block.",
    checks=["Every value in the second grid is 20 more than the value in the same place of the first grid",
            "The top row of the coefficient block is 2, 1 and the bottom row is 1, −1",
            "The constants 7 and 2 are not placed inside the coefficient block"],
)

I_SKILLS = concept_image(
    title="Four earlier ideas feed this chapter",
    description=r"Four tiles around a central tag: the three laws of numbers, solving a pair of linear equations by elimination, a general point $(x, y)$ on axes, and the identity $\sin^2 \theta + \cos^2 \theta = 1$ with the formula for $\cos(A + B)$.",
    spec="White background, 16:9. A rounded box in the centre with the text 'Used in this chapter'. Four rounded tiles at the four corners, each joined to the centre by a straight grey (#6B7280) line. Top left tile, heading 'Laws of numbers', three lines: 'a + b = b + a', '(a + b) + c = a + (b + c)', 'a(b + c) = ab + ac'. Top right tile, heading 'Linear equations', two lines: 'two unknowns, two equations' and 'remove one unknown first'. Bottom left tile, heading 'Coordinates': small first quadrant axes labelled 'x' and 'y' with one dot, a dashed horizontal and a dashed vertical guide to the axes, and the dot labelled '(x, y)'. Bottom right tile, heading 'Trigonometry', two lines: 'sin²θ + cos²θ = 1' and 'cos(A + B) = cos A cos B − sin A sin B'. Tile outlines: blue #0072B2, orange #E69F00, pink #CC79A7, grey #6B7280. All text in ink #2B2B2B.",
    labels=["Used in this chapter", "Laws of numbers", "a + b = b + a", "(a + b) + c = a + (b + c)",
            "a(b + c) = ab + ac", "Linear equations", "two unknowns, two equations", "remove one unknown first",
            "Coordinates", "x", "y", "(x, y)", "Trigonometry", "sin²θ + cos²θ = 1",
            "cos(A + B) = cos A cos B − sin A sin B"],
    context=r"Commutative, associative and distributive laws of real numbers; elimination; the coordinates of a general point; $\sin^2\theta + \cos^2\theta = 1$ and $\cos(A + B) = \cos A \cos B - \sin A \sin B$. No item of the starting check is worked in the picture.",
    alt="Four tiles showing the laws of numbers, linear equations, coordinates and two trigonometric formulas.",
    checks=["The formula for cos(A + B) has a minus sign between the two products",
            "The plotted point is a general point with no numbers attached",
            "No equation pair with numbers is shown or solved"],
)

I_TABLE = concept_image(
    title="Six facts waiting to be arranged",
    description=r"Radha's information grows from $[15]$ to $[15 \; 6]$, and then the facts about three friends are listed beside an empty bracket with a question mark, to be arranged by the student.",
    spec="White background, 16:9, three stages from left to right joined by grey (#6B7280) arrows. Stage one: the number 15 inside large square brackets, the word 'notebooks' above it and the name 'Radha' below. Stage two: 15 and 6 side by side inside one pair of square brackets, 'notebooks' above 15, 'pens' above 6, 'Radha' below. Stage three: three stacked fact cards with the texts 'Radha: 15 notebooks, 6 pens', 'Fauzia: 10 notebooks, 2 pens', 'Simran: 13 notebooks, 5 pens', and beneath them one large pair of empty square brackets in pink #CC79A7 holding a single '?'. No grid, rows or columns drawn inside the empty brackets. Numbers in ink #2B2B2B, headings in blue #0072B2.",
    labels=["15", "6", "notebooks", "pens", "Radha", "Radha: 15 notebooks, 6 pens",
            "Fauzia: 10 notebooks, 2 pens", "Simran: 13 notebooks, 5 pens", "?"],
    context=r"Data: Radha $15$ notebooks and $6$ pens, Fauzia $10$ and $2$, Simran $13$ and $5$. The card asks the student to find the arrangements, so neither of them is drawn.",
    alt="One number in brackets, then two numbers with headings, then three fact cards beside an empty bracket with a question mark.",
    checks=["The empty bracket shows no cells, rows or columns",
            "Neither the three by two nor the two by three arrangement appears",
            "The three fact cards carry 15 and 6, 10 and 2, 13 and 5"],
    must_not_show=["a filled arrangement of the six numbers", "an empty grid of six cells"],
)

I_MATRIX = concept_image(
    title="A matrix is a filled, ordered rectangle",
    description=r"The matrix $A$ with rows $(-2, 5)$, $(0, \sqrt{5})$, $(3, 6)$ with one row, one column and one entry marked, beside the set $\{1, 2, 3, 4\}$ which has no rows or columns.",
    spec="White background, 16:9. Left two thirds: the text 'A =' followed by a large matrix in square brackets with three rows and two columns: top row −2 and 5, middle row 0 and √5, bottom row 3 and 6. Draw a blue (#0072B2) band across the whole middle row with the tag 'row' to its left of the bracket, an orange (#E69F00) band down the whole second column with the tag 'column' above it, and a pink (#CC79A7) circle round the entry 6 with a leader line to the tag 'entry'. Right third, separated by a thin grey line: the text '{1, 2, 3, 4}' and under it two short lines 'a set: no rows, no columns' and 'not a matrix', the second line in red orange #D55E00.",
    labels=["A =", "−2", "5", "0", "√5", "3", "6", "row", "column", "entry", "{1, 2, 3, 4}",
            "a set: no rows, no columns", "not a matrix"],
    context=r"$A = \begin{bmatrix}-2 & 5\\0 & \sqrt{5}\\3 & 6\end{bmatrix}$ has $3$ rows and $2$ columns. A set carries no positions, so it is not a matrix.",
    alt="A three by two matrix with a row, a column and an entry marked, beside a set that is not a matrix.",
    checks=["The matrix has exactly three rows and two columns",
            "The row band is horizontal and the column band is vertical",
            "The set is written with braces, not square brackets"],
)

I_ORDER = concept_image(
    title="Same six numbers, two different orders",
    description=r"The arrangement with rows $(15, 6)$, $(10, 2)$, $(13, 5)$ marked as order $3 \times 2$, beside the arrangement with rows $(15, 10, 13)$, $(6, 2, 5)$ marked as order $2 \times 3$.",
    spec="White background, 16:9, two matrices in square brackets side by side. Left matrix: three rows and two columns, rows 15 and 6, 10 and 2, 13 and 5. A blue (#0072B2) vertical double arrow on its left tagged '3 rows', an orange (#E69F00) horizontal double arrow above it tagged '2 columns', and below it the text 'order 3 × 2'. Right matrix: two rows and three columns, rows 15, 10, 13 and 6, 2, 5. A blue vertical double arrow tagged '2 rows', an orange horizontal double arrow tagged '3 columns', and below it 'order 2 × 3'. Centred at the bottom of the picture: '6 entries each'.",
    labels=["15", "6", "10", "2", "13", "5", "3 rows", "2 columns", "order 3 × 2", "2 rows", "3 columns",
            "order 2 × 3", "6 entries each"],
    context=r"$3 \times 2 = 2 \times 3 = 6$ entries, but the shapes differ. These are the two arrangements of the notebook and pen data.",
    alt="Two arrangements of the same six numbers, one of order 3 by 2 and one of order 2 by 3.",
    checks=["The left matrix has three rows and two columns", "The right matrix has two rows and three columns",
            "Rows are counted first in both order labels"],
)

I_ADDRESS = concept_image(
    title="Row i and column j meet at one entry",
    description=r"The general $m \times n$ array with row $i$ and column $j$ highlighted, meeting at the entry $a_{ij}$.",
    spec="White background, 16:9. One large matrix in square brackets drawn as a 5 by 5 layout of positions. Row one: 'a₁₁', '⋯', 'a₁ⱼ', '⋯', 'a₁ₙ'. Row two: '⋮', blank, '⋮', blank, '⋮'. Row three: 'aᵢ₁', '⋯', 'aᵢⱼ', '⋯', 'aᵢₙ'. Row four: '⋮', blank, '⋮', blank, '⋮'. Row five: 'aₘ₁', '⋯', 'aₘⱼ', '⋯', 'aₘₙ'. The suffix letters and digits are small subscripts. A blue (#0072B2) band covers the whole third row with the tag 'row i' to the left. An orange (#E69F00) band covers the whole third column with the tag 'column j' above. A pink (#CC79A7) box surrounds the crossing entry. To the bottom right of the bracket, small: 'm × n'.",
    labels=["a₁₁", "a₁ⱼ", "a₁ₙ", "aᵢ₁", "aᵢⱼ", "aᵢₙ", "aₘ₁", "aₘⱼ", "aₘₙ", "⋯", "⋮", "row i",
            "column j", "m × n"],
    context=r"In $A = [a_{ij}]_{m \times n}$ the first suffix is the row and the second the column, with $1 \le i \le m$ and $1 \le j \le n$.",
    alt="A general matrix with one row and one column shaded and their common entry boxed.",
    checks=["Every entry in the shaded row has first suffix i", "Every entry in the shaded column has second suffix j",
            "The boxed entry is the one with suffixes i and j"],
)

I_RULE = concept_image(
    title="A rule turns each address into a value",
    description=r"A $2 \times 2$ grid filled from $a_{ij} = 2i + j^2$, each cell showing the substitution and the value $3, 6, 5, 8$.",
    spec="White background, 16:9. At the top the rule 'aᵢⱼ = 2i + j²' with small subscripts. Below it a 2 by 2 grid of large cells. Column headings above the grid 'j = 1' and 'j = 2' in orange #E69F00; row headings to the left 'i = 1' and 'i = 2' in blue #0072B2. Top left cell: '2×1 + 1² = 3'. Top right cell: '2×1 + 2² = 6'. Bottom left cell: '2×2 + 1² = 5'. Bottom right cell: '2×2 + 2² = 8'. The final value in each cell is green #009E73 and larger than the working.",
    labels=["aᵢⱼ = 2i + j²", "j = 1", "j = 2", "i = 1", "i = 2", "2×1 + 1² = 3", "2×1 + 2² = 6",
            "2×2 + 1² = 5", "2×2 + 2² = 8"],
    context=r"$2(1) + 1 = 3$, $2(1) + 4 = 6$, $2(2) + 1 = 5$, $2(2) + 4 = 8$, so the matrix is $\begin{bmatrix}3 & 6\\5 & 8\end{bmatrix}$.",
    alt="A two by two grid in which each cell substitutes its row and column numbers into the rule.",
    checks=["The row number replaces i and the column number replaces j in every cell",
            "The four values are 3, 6, 5 and 8 reading row by row"],
)

I_QUAD = concept_image(
    title="Quadrilateral ABCD in the plane",
    description=r"Coordinate axes with the quadrilateral $ABCD$ whose vertices are $A(1, 0)$, $B(3, 2)$, $C(1, 3)$ and $D(-1, 2)$, each vertex marked with a dot and labelled with its name and coordinates.",
    spec="White background, 16:9. Draw x and y axes with equal unit length, x from −2 to 4 and y from −1 to 4, with integer tick labels, the origin marked 'O', and the axis names 'x' and 'y'. Plot solid dots at (1, 0), (3, 2), (1, 3) and (−1, 2). Join the first to the second, the second to the third, the third to the fourth and the fourth back to the first with straight blue (#0072B2) segments. Label the dots 'A(1, 0)', 'B(3, 2)', 'C(1, 3)' and 'D(−1, 2)', each just outside the figure. Axes in ink #2B2B2B.",
    labels=["x", "y", "O", "−2", "−1", "1", "2", "3", "4", "A(1, 0)", "B(3, 2)", "C(1, 3)", "D(−1, 2)"],
    context=r"The sides are $AB$, $BC$, $CD$, $DA$ in order. This is the figure whose vertices are stored as a $2 \times 4$ or a $4 \times 2$ matrix on the card.",
    alt="A four sided figure with vertices at (1, 0), (3, 2), (1, 3) and (−1, 2) on coordinate axes.",
    checks=["A is on the x axis one unit right of the origin", "D is to the left of the y axis",
            "The sides are AB, BC, CD and DA in that order and no two sides cross"],
    must_not_show=["a matrix written on the figure", "diagonals of the quadrilateral"],
)

I_KEY = concept_image(
    title="The ideas of order and address on one sheet",
    description=r"A concept map with a matrix at the centre, linked to its order $m \times n$, its $mn$ entries, the address $a_{ij}$, the possible orders for a given number of entries and the storing of figures, with a $2 \times 3$ and a $3 \times 2$ shape shown to be different.",
    spec="White background, 16:9. Central rounded box 'Matrix: ordered rectangular array'. Five rounded boxes around it, each joined by a grey (#6B7280) line: 'order m × n', 'mn entries', 'aᵢⱼ: row i, column j', 'N entries: pairs with product N', 'points and figures'. Along the bottom, two small empty grids drawn as square cells: one with 2 rows and 3 columns tagged '2 × 3' (blue #0072B2) and one with 3 rows and 2 columns tagged '3 × 2' (orange #E69F00), with a large '≠' between them in red orange #D55E00.",
    labels=["Matrix: ordered rectangular array", "order m × n", "mn entries", "aᵢⱼ: row i, column j",
            "N entries: pairs with product N", "points and figures", "2 × 3", "3 × 2", "≠"],
    context=r"Order is rows by columns; there are $mn$ entries; orders for $N$ entries come from ordered pairs with product $N$; $2 \times 3$ and $3 \times 2$ are different orders.",
    alt="A concept map of order, entries and addresses with two different grid shapes at the bottom.",
    checks=["The first small grid has 2 rows and 3 columns", "The second small grid has 3 rows and 2 columns"],
)

# ------------------------------------------------------------------ card videos
V_SKILLS = video(
    vid="C3-V121", title="Warm Up: Four Tools You Will Reuse",
    concept="Revision of laws of numbers, linear equations, coordinates and trigonometric formulas",
    pages="34",
    objective="Recall the laws of real numbers, elimination, ordered pairs and two trigonometric formulas.",
    category=RECAP,
    scenes=[
        ("0:00-0:20", "This chapter leans on four things you already know. Let us switch each one on with fresh numbers.",
         "Four headings: laws of numbers, linear equations, coordinates, trigonometry."),
        ("0:20-1:00", "Swapping two numbers in a sum or a product changes nothing: the commutative law. Moving the brackets in a sum changes nothing: the associative law. A factor outside a bracket reaches every term inside: the distributive law. But take care, subtraction does not allow a swap.",
         r"$6 \times 7 = 7 \times 6$; $(1 + 9) + 4 = 1 + (9 + 4)$; $3(10 + 2) = 30 + 6$; $9 - 4 \neq 4 - 9$."),
        ("1:00-1:50", "Here are two equations in two unknowns. Pause and decide how to remove one letter. Adding removes y. Solve for x, substitute back, and check both equations.",
         r"$3x + y = 11$, $x - y = 1$; then $4x = 12$, $x = 3$, $y = 2$."),
        ("1:50-2:25", "A point is an ordered pair. The first number moves you across, the second moves you up or down, and the signs give the directions.",
         r"Axes with the point $(3, -2)$: $3$ units right, then $2$ units down."),
        ("2:25-3:00", "Last, trigonometry. One formula links the squares of sine and cosine for any angle. The other opens the cosine of a sum. Watch it with thirty and sixty degrees.",
         r"$\sin^2 \theta + \cos^2 \theta = 1$; $\cos 30^\circ \cos 60^\circ - \sin 30^\circ \sin 60^\circ = \cos 90^\circ = 0$."),
    ],
    equations=[r"$a + b = b + a$, $(a + b) + c = a + (b + c)$, $a(b + c) = ab + ac$",
               r"$\sin^2 \theta + \cos^2 \theta = 1$", r"$\cos(A + B) = \cos A \cos B - \sin A \sin B$"],
    examples=NONE,
    pauses=[
        ("1:12", r"In $3x + y = 11$ and $x - y = 1$, which letter disappears when you add, and what equation is left?",
         r"$y$ disappears, leaving $4x = 12$."),
        ("2:05", r"Starting at the origin, how do you reach $(3, -2)$?", r"$3$ units to the right, then $2$ units down."),
    ],
    takeaway="Laws of numbers, elimination, ordered pairs and trigonometric formulas will all be reused with matrices.",
    minutes=3,
    post_check=[
        (r"Solve $x + y = 10$ and $x - y = 4$.", r"$x = 7$, $y = 3$"),
        (r"From the origin you move $2$ units right and $6$ units down. Write the coordinates.", r"$(2, -6)$"),
    ],
    summary="A short warm up on the laws of real numbers, solving a pair of linear equations, plotting an ordered pair and two trigonometric formulas, all with fresh numbers.",
)

V_TABLE = video(
    vid="C3-V122", title="Position Carries the Meaning",
    concept="Reading rectangular arrangements of the same data", pages="34 to 36",
    objective="Read a fact from a rectangular arrangement by using its row and its column.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:40", "Start small. A number in square brackets can stand for Radha's notebooks, only because we agree what it counts. With two numbers side by side, the place of each number says what it counts.",
         r"$[15]$ tagged notebooks; then $\begin{bmatrix}15 & 6\end{bmatrix}$ tagged notebooks and pens."),
        ("0:40-1:20", "Now three friends and six numbers. Draw your own rectangle before you see ours, and decide what a row means and what a column means.",
         "Three fact lines: Radha 15 and 6, Fauzia 10 and 2, Simran 13 and 5; a blank space for the student."),
        ("1:20-2:10", "Here is one choice, with a person in each row. Can you find a second way? Pause. Another choice gives each item a row. Find Simran's notebooks in both: row three, column one in the first, and row one, column three in the second.",
         r"$\begin{bmatrix}15 & 6\\10 & 2\\13 & 5\end{bmatrix}$ and $\begin{bmatrix}15 & 10 & 13\\6 & 2 & 5\end{bmatrix}$ with headings and $13$ circled in both."),
        ("2:10-3:00", "Why does position matter so much? Swap fifteen and six in the first row. No number is lost, yet the table now says something different about Radha. A different arrangement carries different information.",
         r"$\begin{bmatrix}6 & 15\\10 & 2\\13 & 5\end{bmatrix}$ with the swapped pair marked."),
    ],
    equations=[r"$\begin{bmatrix}15 & 6\\10 & 2\\13 & 5\end{bmatrix}$",
               r"$\begin{bmatrix}15 & 10 & 13\\6 & 2 & 5\end{bmatrix}$"],
    examples=NONE,
    pauses=[
        ("0:55", "Arrange the six numbers in a rectangle. What does each row and each column mean in yours?",
         "Sample answer: three rows for the three friends and two columns for notebooks and pens."),
        ("1:32", "Can you arrange the same six numbers in a second way, with every row and column still having one clear meaning?",
         "Sample answer: notebooks and pens as the rows, the three friends as the columns."),
        ("2:20", r"If $15$ and $6$ change places in the first row, what does the table now say about Radha?",
         r"That she has $6$ notebooks and $15$ pens."),
    ],
    takeaway="In a rectangular arrangement every number has a place, and the place says what it means.",
    minutes=3,
    post_check=[
        (r"In $\begin{bmatrix}15 & 10 & 13\\6 & 2 & 5\end{bmatrix}$ the rows are notebooks and pens and the columns are Radha, Fauzia and Simran. What does the entry in row $2$, column $3$ tell you?",
         r"Simran has $5$ pens."),
        (r"With friends as rows and items as columns, in which row and column are Fauzia's notebooks?",
         r"Row $2$, column $1$."),
    ],
    summary="Builds from one number in brackets to the data of three friends, compares two arrangements and shows that moving a number changes what the table says.",
)

V_MATRIX = video(
    vid="C3-V123", title="What Makes an Arrangement a Matrix",
    concept="Definition of a matrix, its entries, rows and columns", pages="36",
    objective="Decide whether an arrangement is a matrix and name its rows, columns and entries.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:45", "A matrix is an ordered rectangular array of numbers or functions. Take the two key words one at a time. Rectangular: every row has the same number of places and each place is filled. Ordered: where an item sits is part of the information.",
         r"The words ordered and rectangular underlined; $\begin{bmatrix}-2 & 5\\0 & \sqrt{5}\\3 & 6\end{bmatrix}$"),
        ("0:45-1:30", "Each item inside is an element, or entry. A horizontal line of entries is a row and a vertical line is a column. This one has three rows and two columns.",
         "The rows highlighted one by one, then the columns; one entry tagged."),
        ("1:30-2:05", "Entries need not be plain numbers. They may be functions. Here cosine, sine and tangent of x sit inside the brackets.",
         r"$\begin{bmatrix}1 + x & x^3 & 3\\\cos x & \sin x + 2 & \tan x\end{bmatrix}$ with the function entries circled."),
        ("2:05-3:00", "Now some near misses. Is a list in braces a matrix? Pause and decide. It is a set, with no rows or columns. A shape with a missing corner is not a rectangle. And the same four numbers in different places make two different matrices.",
         r"$\{1, 2, 3, 4\}$ crossed; rows of $3$ and $2$ entries crossed; $\begin{bmatrix}1 & 2\\3 & 4\end{bmatrix}$ beside $\begin{bmatrix}1 & 3\\2 & 4\end{bmatrix}$."),
    ],
    equations=[r"$\begin{bmatrix}-2 & 5\\0 & \sqrt{5}\\3 & 6\end{bmatrix}$",
               r"$\begin{bmatrix}1 & 2\\3 & 4\end{bmatrix}$ and $\begin{bmatrix}1 & 3\\2 & 4\end{bmatrix}$"],
    examples=NONE,
    pauses=[
        ("1:15", r"In $\begin{bmatrix}-2 & 5\\0 & \sqrt{5}\\3 & 6\end{bmatrix}$, which entries make up the second row?",
         r"$0$ and $\sqrt{5}$"),
        ("2:12", r"Is $\{1, 2, 3, 4\}$ a matrix? Why?",
         "No. It is a set: it has no rows or columns, and the order of listing carries no meaning."),
    ],
    takeaway="A matrix is rectangular and ordered: every place is filled, and the place of an entry matters.",
    minutes=3,
    post_check=[
        (r"In $\begin{bmatrix}4 & 9 & -1\\7 & 0 & 2\end{bmatrix}$, which entries make up the third column?",
         r"$-1$ and $2$"),
        (r"Can the entries of a matrix be functions of $x$?", "Yes."),
        (r"Are $\begin{bmatrix}5 & 8\end{bmatrix}$ and $\begin{bmatrix}8 & 5\end{bmatrix}$ the same matrix?",
         "No. The entries sit in different places."),
    ],
    summary="Unpacks the definition of a matrix through an example with numbers, one with functions and some arrangements that fail or differ.",
)

V_ADDRESS = video(
    vid="C3-V124", title="Whole Rows and Columns in the General Array",
    concept="The general m by n array with its ith row and jth column", pages="36 to 37",
    objective=r"Write the $i$th row and the $j$th column of a general matrix and read the notation $A = [a_{ij}]_{m \times n}$.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:40", "You have seen that the first suffix is the row and the second is the column. Now hold one suffix still and let the other run.",
         r"The general array with $a_{ij}$ circled; $A = [a_{ij}]_{m \times n}$ written below."),
        ("0:40-1:30", "Hold the first suffix at i and let the second run from one to n. Pause and picture the path. We walk along one row, so that row has n entries.",
         r"$a_{i1}, a_{i2}, a_{i3}, \ldots, a_{in}$ lit up across the array."),
        ("1:30-2:10", "Now hold the second suffix at j and let the first run from one to m. We walk down one column, which has m entries.",
         r"$a_{1j}, a_{2j}, a_{3j}, \ldots, a_{mj}$ lit up down the array."),
        ("2:10-3:00", "Try it on numbers: row two and column three of this matrix cross at one entry. Finally, two agreements. The small order beside the bracket records the size, and our entries are real numbers or real valued functions.",
         r"$\begin{bmatrix}5 & 0 & -2 & 8\\1 & 7 & 3 & -4\\9 & -6 & 2 & 10\end{bmatrix}$ with row $2$ and column $3$ shaded, crossing at $a_{23} = 3$."),
    ],
    equations=[r"$A = [a_{ij}]_{m \times n}$, $1 \le i \le m$, $1 \le j \le n$, $i, j \in \mathbb{N}$",
               r"Row $i$: $a_{i1}, a_{i2}, \ldots, a_{in}$; column $j$: $a_{1j}, a_{2j}, \ldots, a_{mj}$"],
    examples=NONE,
    pauses=[
        ("0:55", r"The first suffix stays at $3$ and the second runs from $1$ to $n$. What are you walking along?",
         "The third row."),
        ("2:20", r"In $\begin{bmatrix}5 & 0 & -2 & 8\\1 & 7 & 3 & -4\\9 & -6 & 2 & 10\end{bmatrix}$, list the entries of column $3$.",
         r"$-2$, $3$, $2$"),
    ],
    takeaway="Holding the first suffix fixed traces a row; holding the second fixed traces a column.",
    minutes=3,
    post_check=[
        (r"In $A = [a_{ij}]_{4 \times 6}$, how many entries have first suffix $2$?", r"$6$"),
        (r"In $A = [a_{ij}]_{4 \times 6}$, how many entries have second suffix $5$?", r"$4$"),
        (r"In $\begin{bmatrix}5 & 0 & -2 & 8\\1 & 7 & 3 & -4\\9 & -6 & 2 & 10\end{bmatrix}$, what is $a_{32}$?", r"$-6$"),
    ],
    summary="Reads the general array by holding one suffix fixed at a time, then tries it on a matrix with numbers and states the two agreements used in the chapter.",
)

V_RULE = video(
    vid="C3-V125", title="Two Suffixes, Two Jobs, and Counting Matrices",
    concept="What changes if the suffixes swap roles, and counting matrices with two choices in each place",
    pages="36 to 38",
    objective=r"Explain why the roles of $i$ and $j$ in a rule cannot be exchanged, and count matrices whose entries are $0$ or $1$.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "A rule looks at an address and hands back a value. The row number goes in for i and the column number for j. Try this rule on a two by two shape before the grid is filled.",
         r"$a_{ij} = 2i + j^2$ on an empty $2 \times 2$ shape, then $\begin{bmatrix}3 & 6\\5 & 8\end{bmatrix}$."),
        ("0:50-1:40", "Suppose someone puts the column number in for i by mistake. Two entries change. The other two survive, because there the row number equals the column number.",
         r"Correct $\begin{bmatrix}3 & 6\\5 & 8\end{bmatrix}$ beside wrong $\begin{bmatrix}3 & 5\\6 & 8\end{bmatrix}$ with the changed places marked."),
        ("1:40-2:15", "An address can also fall outside the matrix. A two by three matrix has a place in row one, column three, but it has no third row.",
         r"A $2 \times 3$ grid with $a_{13}$ ringed; an arrow pointing below the grid for the missing $a_{31}$."),
        ("2:15-3:30", "A new question: how many matrices can we build if each place holds zero or one? Start with one row of two places and list them. In a two by two, each of four places chooses on its own, so the choices multiply.",
         r"$\begin{bmatrix}0 & 0\end{bmatrix}$, $\begin{bmatrix}0 & 1\end{bmatrix}$, $\begin{bmatrix}1 & 0\end{bmatrix}$, $\begin{bmatrix}1 & 1\end{bmatrix}$; then $2 \times 2 \times 2 \times 2 = 16$."),
    ],
    equations=[r"$a_{ij} = 2i + j^2$", r"$2 \times 2 \times 2 \times 2 = 16$"],
    examples=NONE,
    pauses=[
        ("0:30", r"For $a_{ij} = 2i + j^2$, find $a_{12}$ and $a_{21}$.", r"$a_{12} = 6$ and $a_{21} = 5$"),
        ("2:50", r"How many $2 \times 2$ matrices have every entry equal to $0$ or $1$?", r"$2^4 = 16$"),
    ],
    takeaway=r"The row number goes in for $i$ and the column number for $j$; independent choices in different places multiply.",
    minutes=3.5,
    post_check=[
        (r"For $a_{ij} = 3i - 2j$, what is $a_{23}$?", r"$0$"),
        (r"How many matrices of order $1 \times 3$ have every entry $0$ or $1$?", r"$8$"),
    ],
    summary="Shows what goes wrong when the two suffixes exchange roles in a rule, when an address does not exist, and counts the matrices that can be made with entries zero or one.",
)

V_POINTS = video(
    vid="C3-V126", title="Storing a Figure in a Matrix",
    concept="Points and vertices of figures written as matrices", pages="37",
    objective="Write a point and the vertices of a closed figure as matrices, with vertices as columns or as rows.",
    category="Graphical or geometrical visualisation",
    scenes=[
        ("0:00-0:35", "A point has two numbers and their order matters. So it sits naturally in a matrix, as one column or as one row.",
         r"The point $P(0, 1)$ plotted; $\begin{bmatrix}0\\1\end{bmatrix}$ and $\begin{bmatrix}0 & 1\end{bmatrix}$."),
        ("0:35-1:15", "Now a whole figure. Plot A, B, C and D and join them in that order.",
         r"$A(1, 0)$, $B(3, 2)$, $C(1, 3)$, $D(-1, 2)$ plotted and joined in order."),
        ("1:15-2:10", "Give each vertex its own column, with x on top and y underneath. Pause and decide where C goes. Reading across the top row now lists all the x coordinates.",
         r"The points slide into $X = \begin{bmatrix}1 & 3 & 1 & -1\\0 & 2 & 3 & 2\end{bmatrix}$, one column at a time."),
        ("2:10-3:00", "Or give each vertex its own row. The same eight numbers, a different shape. Either way, keep the vertices in order, because the order tells which points are joined.",
         r"$Y = \begin{bmatrix}1 & 0\\3 & 2\\1 & 3\\-1 & 2\end{bmatrix}$ beside $X$, with orders $4 \times 2$ and $2 \times 4$."),
    ],
    equations=[r"$X = \begin{bmatrix}1 & 3 & 1 & -1\\0 & 2 & 3 & 2\end{bmatrix}_{2 \times 4}$",
               r"$Y = \begin{bmatrix}1 & 0\\3 & 2\\1 & 3\\-1 & 2\end{bmatrix}_{4 \times 2}$",
               "Quadrilateral ABCD on coordinate axes"],
    examples=NONE,
    pauses=[
        ("1:30", r"In the column form, where do the coordinates of $C(1, 3)$ go?",
         r"In the third column, with $1$ on top and $3$ underneath."),
        ("2:35", "A triangle is stored with one column for each vertex. What is the order of its matrix?", r"$2 \times 3$"),
    ],
    takeaway="A figure can be stored vertex by vertex, as columns or as rows, in a fixed order.",
    minutes=3,
    post_check=[
        ("A hexagon is stored with one row for each vertex. What is the order of the matrix?", r"$6 \times 2$"),
        (r"Each column of $\begin{bmatrix}2 & 5 & 4\\1 & 1 & 6\end{bmatrix}$ is a vertex. Write the coordinates of the second vertex.",
         r"$(5, 1)$"),
    ],
    summary="Writes a point as a column or row matrix and then stores the four vertices of a quadrilateral in both the column form and the row form.",
)

V_KEY = video(
    vid="C3-V127", title="Order and Address: The Mix Up to Avoid",
    concept="Recap of order and position, and why m by n differs from n by m", pages="34 to 38",
    objective=r"Distinguish the orders $m \times n$ and $n \times m$ and recap how entries are counted and located.",
    category=RECAP,
    scenes=[
        ("0:00-0:45", "Three ideas carry this part: a matrix is an ordered rectangle, its order is rows by columns, and every entry has an address.",
         r"Three headings with $m \times n$, $mn$ and $a_{ij}$."),
        ("0:45-1:45", "A friend says that two by five and five by two are the same, since each holds ten entries. Test the claim with one address. Pause and check it yourself.",
         r"A $2 \times 5$ grid with $a_{15}$ marked beside a $5 \times 2$ grid that has no column $5$."),
        ("1:45-2:15", "That entry exists in the first and not in the second. Different shapes, different addresses, so different orders.",
         r"$2 \times 5$ and $5 \times 2$ with a not equal sign between them."),
        ("2:15-3:00", "To find all orders for a given number of entries, list every ordered pair with that product. Try nine.",
         r"$9 = 1 \times 9 = 3 \times 3 = 9 \times 1$"),
    ],
    equations=[r"Number of elements $= mn$", r"$9 = 1 \times 9 = 3 \times 3 = 9 \times 1$"],
    examples=NONE,
    pauses=[
        ("1:20", r"Does a $5 \times 2$ matrix have an entry $a_{15}$?", r"No. It has only $2$ columns."),
        ("2:25", r"List all possible orders of a matrix with $9$ elements.", r"$1 \times 9$, $3 \times 3$, $9 \times 1$"),
    ],
    takeaway="Equal numbers of entries do not mean equal shapes: order is read as rows first, then columns.",
    minutes=3,
    post_check=[
        (r"Does a $3 \times 7$ matrix have an entry $a_{73}$?", r"No. It has only $3$ rows."),
        (r"How many orders are possible for a matrix with $4$ elements?", r"$3$: $1 \times 4$, $2 \times 2$, $4 \times 1$."),
    ],
    summary="Recaps order and addresses, then disproves the idea that two orders with the same number of entries are the same.",
)

# ------------------------------------------------------------------ question videos
Q_EG1 = video(
    vid="C3-V151", title="Solved: Factory Workers as a Matrix",
    concept="Writing a table of data as a 3 by 2 matrix and reading one entry", pages="37 to 38",
    objective=r"Represent the data of three factories as a $3 \times 2$ matrix and interpret one entry.",
    category=SOLVED,
    scenes=[
        ("0:00-0:40", "Three factories and two kinds of worker. We want a three by two matrix, and the meaning of the entry in the third row and second column. Pause and try it first.",
         r"Table of men and women: factory I $30$, $25$; factory II $25$, $31$; factory III $27$, $26$."),
        ("0:40-1:15", "The order decides the layout. Three rows and two columns, so the factories must be the rows and the kinds of worker the columns.",
         r"An empty $3 \times 2$ grid with rows I, II, III and columns men, women."),
        ("1:15-2:00", "Copy each number into its own place, one factory at a time. Then pause and say what the entry in row three, column two counts.",
         r"$A = \begin{bmatrix}30 & 25\\25 & 31\\27 & 26\end{bmatrix}$ filled row by row."),
        ("2:00-2:30", "The third row belongs to factory three and the second column to women workers. So twenty six is the number of women workers in factory three.",
         r"$a_{32} = 26$ circled: women workers in factory III."),
    ],
    equations=[r"$A = \begin{bmatrix}30 & 25\\25 & 31\\27 & 26\end{bmatrix}$"],
    examples=["Example 1"],
    pauses=[
        ("0:28", r"Try the question. For a $3 \times 2$ matrix of this data, what must the rows stand for?",
         "The three factories."),
        ("1:50", "What does the entry in the third row and second column count?",
         "The number of women workers in factory III."),
    ],
    takeaway="Let the required order decide what rows and columns stand for, then read an entry row first.",
    minutes=2.5,
    post_check=[
        (r"In $\begin{bmatrix}30 & 25\\25 & 31\\27 & 26\end{bmatrix}$ the rows are factories I, II, III and the columns are men and women. What does the entry in row $2$, column $1$ count?",
         r"The men workers in factory II, which is $25$."),
        ("If the two kinds of worker were the rows and the three factories the columns, what would the order be?",
         r"$2 \times 3$"),
    ],
    summary="Chooses rows and columns to suit the order asked for, writes the factory data as a matrix and interprets the entry in the third row and second column.",
)

Q_EG2 = video(
    vid="C3-V152", title="Solved: All Orders for Eight Elements",
    concept="Possible orders of a matrix from its number of elements", pages="38",
    objective="Find every possible order of a matrix with a given number of elements.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "A matrix has eight elements. What orders can it have? Pause and try before watching.",
         "Eight loose tiles waiting to be arranged."),
        ("0:30-1:00", "A matrix of order m by n has m rows with n entries each, so it has m n entries. We need natural numbers whose product is eight.",
         r"$mn = 8$ with $m, n \in \mathbb{N}$."),
        ("1:00-1:30", "Take the possible numbers of rows in turn. Only a divisor of eight will leave a whole number of columns. Pause and write every ordered pair.",
         r"$n = \frac{8}{m}$"),
        ("1:30-2:00", "The pairs are one and eight, eight and one, four and two, two and four. Each gives one order. A turned rectangle counts again, because its shape differs.",
         r"$1 \times 8$, $8 \times 1$, $4 \times 2$, $2 \times 4$"),
    ],
    equations=[r"$mn = 8$", r"$(1, 8)$, $(8, 1)$, $(4, 2)$, $(2, 4)$"],
    examples=["Example 2"],
    pauses=[
        ("0:22", r"Try it. For order $m \times n$, how is the number of elements related to $m$ and $n$?",
         r"The number of elements is $mn$."),
        ("1:20", r"Write every ordered pair $(m, n)$ of natural numbers with $mn = 8$.",
         r"$(1, 8)$, $(8, 1)$, $(4, 2)$, $(2, 4)$"),
    ],
    takeaway=r"Possible orders come from all ordered pairs $(m, n)$ with $mn$ equal to the number of elements.",
    minutes=2,
    post_check=[
        (r"How many orders are possible for a matrix with $7$ elements?", r"$2$: $1 \times 7$ and $7 \times 1$."),
        (r"How many orders are possible for a matrix with $16$ elements?",
         r"$5$: $1 \times 16$, $2 \times 8$, $4 \times 4$, $8 \times 2$, $16 \times 1$."),
    ],
    summary="Uses the number of entries of an m by n matrix to list every possible order for eight elements.",
)

Q_EG3 = video(
    vid="C3-V153", title="Solved: A 3 by 2 Matrix from a Modulus Rule",
    concept="Constructing a matrix whose general element involves a modulus", pages="38",
    objective=r"Construct the $3 \times 2$ matrix with $a_{ij} = \frac{1}{2}|i - 3j|$.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "Construct a three by two matrix whose general element is half the modulus of i minus three j. Pause and have a go.",
         r"$a_{ij} = \frac{1}{2}|i - 3j|$, order $3 \times 2$."),
        ("0:35-1:10", "Write the empty shape first. Three rows, so i takes the values one, two, three. Two columns, so j takes one and two.",
         r"$\begin{bmatrix}a_{11} & a_{12}\\a_{21} & a_{22}\\a_{31} & a_{32}\end{bmatrix}$"),
        ("1:10-2:00", "Row one: put i equal to one. Work inside the modulus, take its size, then halve. The modulus turns a negative result into a positive one.",
         r"$a_{11} = \frac{1}{2}|1 - 3 \times 1| = 1$, $a_{12} = \frac{1}{2}|1 - 3 \times 2| = \frac{5}{2}$"),
        ("2:00-2:45", "Row two, with i equal to two. Pause and find both entries.",
         r"$a_{21} = \frac{1}{2}|2 - 3 \times 1| = \frac{1}{2}$, $a_{22} = \frac{1}{2}|2 - 3 \times 2| = 2$"),
        ("2:45-3:30", "Row three. Pause and find both entries before they appear. Then place the six values.",
         r"$a_{31} = 0$, $a_{32} = \frac{3}{2}$; $A = \begin{bmatrix}1 & \frac{5}{2}\\\frac{1}{2} & 2\\0 & \frac{3}{2}\end{bmatrix}$"),
    ],
    equations=[r"$a_{ij} = \frac{1}{2}|i - 3j|$",
               r"$A = \begin{bmatrix}1 & \frac{5}{2}\\\frac{1}{2} & 2\\0 & \frac{3}{2}\end{bmatrix}$"],
    examples=["Example 3"],
    pauses=[
        ("0:25", "Try the construction. How many entries must you calculate?", r"$6$"),
        ("2:08", r"Find $a_{21}$ and $a_{22}$.", r"$a_{21} = \frac{1}{2}$ and $a_{22} = 2$"),
        ("2:50", r"Find $a_{31}$ and $a_{32}$.", r"$a_{31} = 0$ and $a_{32} = \frac{3}{2}$"),
    ],
    takeaway="Draw the shape, substitute the row and column numbers, and deal with the modulus before halving.",
    minutes=3.5,
    post_check=[
        (r"With $a_{ij} = \frac{1}{2}|i - 3j|$, what would $a_{13}$ be in a matrix with three columns?", r"$4$"),
        (r"For $a_{ij} = |2i - j|$, what is $a_{13}$?", r"$1$"),
    ],
    summary="Constructs a three by two matrix from a modulus rule, one row at a time.",
)

Q_E1 = video(
    vid="C3-V154", title="Solved: Reading Order and Entries",
    concept="Order, number of elements and entries of a given matrix", pages="42",
    objective="State the order and number of elements of a matrix and read named entries.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "Here is a matrix A. We want its order, its number of elements, and five named entries. Pause and try all three parts first.",
         r"$A = \begin{bmatrix}2 & 5 & 19 & -7\\35 & -2 & \frac{5}{2} & 12\\\sqrt{3} & 1 & -5 & 17\end{bmatrix}$; ask $a_{13}, a_{21}, a_{33}, a_{24}, a_{23}$."),
        ("0:35-1:05", "Count the lines across: three rows. Count the lines down: four columns. Rows are always said first.",
         r"Order $3 \times 4$."),
        ("1:05-1:25", "Each of the three rows holds four entries, so we multiply.",
         r"$3 \times 4 = 12$"),
        ("1:25-2:00", "For each address, go down to the row first, then across to the column. For row one, column three, we land on nineteen. Pause and read the other four.",
         r"$a_{13} = 19$ circled."),
        ("2:00-2:30", "Row two, column one is thirty five. Row three, column three is minus five. Row two, column four is twelve. Row two, column three is five halves.",
         r"$a_{21} = 35$, $a_{33} = -5$, $a_{24} = 12$, $a_{23} = \frac{5}{2}$"),
    ],
    equations=[r"Order $3 \times 4$, number of elements $12$"],
    examples=["Exercise 3.1 Q1"],
    pauses=[
        ("0:28", "Try the three parts. How many rows does the matrix have?", r"$3$"),
        ("1:45", r"Read $a_{21}$, $a_{33}$, $a_{24}$ and $a_{23}$.", r"$35$, $-5$, $12$, $\frac{5}{2}$"),
    ],
    takeaway="The first suffix picks the row and the second picks the column.",
    minutes=2.5,
    post_check=[
        (r"In $\begin{bmatrix}2 & 5 & 19 & -7\\35 & -2 & \frac{5}{2} & 12\\\sqrt{3} & 1 & -5 & 17\end{bmatrix}$, what is $a_{34}$?", r"$17$"),
        (r"In the same matrix, what is $a_{14}$?", r"$-7$"),
    ],
    summary="Finds the order and the number of elements of a three by four matrix and reads five entries by their addresses.",
)

Q_E2 = video(
    vid="C3-V155", title="Solved: Orders for 24 and for 13 Elements",
    concept="Possible orders for a composite and a prime number of elements", pages="42",
    objective="List all possible orders for a given number of elements without missing any.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "A matrix has twenty four elements. Which orders are possible? And if it has thirteen? Pause and try both.",
         r"Two questions: $24$ elements, $13$ elements."),
        ("0:35-1:05", "An order m by n holds m n entries. So we hunt for all ordered pairs of natural numbers with the required product.",
         r"$mn = 24$"),
        ("1:05-1:50", "Take m from small to large and keep only divisors of twenty four. The list opens with one and twenty four, then two and twelve. Pause and complete it.",
         r"$(1, 24)$, $(2, 12)$, then $(3, 8)$, $(4, 6)$, $(6, 4)$, $(8, 3)$, $(12, 2)$, $(24, 1)$."),
        ("1:50-2:25", "Now thirteen. It is a prime number, so think about what can divide it. Pause before the pairs appear.",
         r"$mn = 13$"),
        ("2:25-3:00", "Only one and thirteen divide it, in either order. Write every pair as an order and remember that reversed pairs are different shapes.",
         r"For $24$: $1 \times 24$, $2 \times 12$, $3 \times 8$, $4 \times 6$, $6 \times 4$, $8 \times 3$, $12 \times 2$, $24 \times 1$. For $13$: $1 \times 13$, $13 \times 1$."),
    ],
    equations=[r"$mn = 24$", r"$mn = 13$"],
    examples=["Exercise 3.1 Q2"],
    pauses=[
        ("0:28", "Try it. In the first part, what must the product of the numbers of rows and columns be?", r"$24$"),
        ("1:25", r"Complete the list of ordered pairs with product $24$.",
         r"$(3, 8)$, $(4, 6)$, $(6, 4)$, $(8, 3)$, $(12, 2)$, $(24, 1)$"),
        ("2:12", r"Which ordered pairs of natural numbers have product $13$?", r"$(1, 13)$ and $(13, 1)$"),
    ],
    takeaway="List the divisors in order, pair each with its partner, and count both ways round.",
    minutes=3,
    post_check=[
        (r"How many orders are possible for a matrix with $20$ elements?", r"$6$"),
        (r"How many orders are possible for a matrix with $11$ elements?", r"$2$"),
    ],
    summary="Lists the eight possible orders for twenty four elements and the two possible orders for thirteen elements.",
)

Q_E3 = video(
    vid="C3-V156", title="Solved: Orders for 18 and for 5 Elements",
    concept="Possible orders from pairs of divisors", pages="42",
    objective="Find all possible orders for 18 elements and for 5 elements.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "What orders can a matrix with eighteen elements have? What about five elements? Pause and write your lists.",
         r"$18$ elements, $5$ elements."),
        ("0:35-1:20", "We need m n equal to eighteen. A neat way is to take each small divisor with its partner, and then turn each pair round.",
         r"$1$ with $18$, $2$ with $9$, $3$ with $6$, each pair then reversed."),
        ("1:20-1:50", "That gives six ordered pairs. Now five. Pause and decide which orders it allows.",
         r"$(1, 18)$, $(2, 9)$, $(3, 6)$, $(6, 3)$, $(9, 2)$, $(18, 1)$"),
        ("1:50-2:30", "Five is prime, so only a single row or a single column is possible. Write the pairs as orders.",
         r"For $18$: $1 \times 18$, $2 \times 9$, $3 \times 6$, $6 \times 3$, $9 \times 2$, $18 \times 1$. For $5$: $1 \times 5$, $5 \times 1$."),
    ],
    equations=[r"$mn = 18$", r"$mn = 5$"],
    examples=["Exercise 3.1 Q3"],
    pauses=[
        ("0:28", r"Try it. For $18$ elements, what equation must $m$ and $n$ satisfy?", r"$mn = 18$"),
        ("1:35", r"Which orders are possible for $5$ elements?", r"$1 \times 5$ and $5 \times 1$"),
    ],
    takeaway="Divisors come in pairs, and each unequal pair gives two different orders.",
    minutes=2.5,
    post_check=[
        (r"How many orders are possible for a matrix with $28$ elements?", r"$6$"),
        (r"A matrix has $23$ elements. Write its possible orders.", r"$1 \times 23$ and $23 \times 1$"),
    ],
    summary="Pairs the divisors of eighteen to list six orders, and treats five elements as a prime case with two orders.",
)

Q_E4 = video(
    vid="C3-V157", title="Solved: Three Rules, Three 2 by 2 Matrices",
    concept="Constructing 2 by 2 matrices from rules with squares and quotients", pages="42",
    objective=r"Construct $2 \times 2$ matrices from three different formulas for $a_{ij}$.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Construct a two by two matrix for each of three rules. Pause and try all three.",
         r"(i) $a_{ij} = \frac{(i + j)^2}{2}$ (ii) $a_{ij} = \frac{i}{j}$ (iii) $a_{ij} = \frac{(i + 2j)^2}{2}$"),
        ("0:30-0:50", "Draw the shape once. Four places and four addresses serve all three rules.",
         r"$\begin{bmatrix}a_{11} & a_{12}\\a_{21} & a_{22}\end{bmatrix}$"),
        ("0:50-1:45", "Rule one: add the suffixes, square, then halve. Swapping the suffixes does not change their sum, so two of the entries agree.",
         r"$a_{11} = \frac{2^2}{2} = 2$, $a_{12} = a_{21} = \frac{3^2}{2} = \frac{9}{2}$, $a_{22} = \frac{4^2}{2} = 8$"),
        ("1:45-2:35", "Rule two: row number divided by column number. Pause first. Swapping the suffixes turns the fraction upside down.",
         r"$a_{11} = 1$, $a_{12} = \frac{1}{2}$, $a_{21} = 2$, $a_{22} = 1$"),
        ("2:35-3:30", "Rule three doubles only the column number. Pause and work out the four brackets before squaring.",
         r"$a_{11} = \frac{3^2}{2} = \frac{9}{2}$, $a_{12} = \frac{5^2}{2} = \frac{25}{2}$, $a_{21} = \frac{4^2}{2} = 8$, $a_{22} = \frac{6^2}{2} = 18$"),
        ("3:30-4:00", "Place each set of four values into the shape.",
         r"(i) $\begin{bmatrix}2 & \frac{9}{2}\\\frac{9}{2} & 8\end{bmatrix}$ (ii) $\begin{bmatrix}1 & \frac{1}{2}\\2 & 1\end{bmatrix}$ (iii) $\begin{bmatrix}\frac{9}{2} & \frac{25}{2}\\8 & 18\end{bmatrix}$"),
    ],
    equations=[r"$a_{ij} = \frac{(i + j)^2}{2}$", r"$a_{ij} = \frac{i}{j}$", r"$a_{ij} = \frac{(i + 2j)^2}{2}$"],
    examples=["Exercise 3.1 Q4"],
    pauses=[
        ("0:20", r"Try all three. In rule (i), what is the value of the bracket $(i + j)$ for $a_{12}$?", r"$3$"),
        ("1:55", r"For rule (ii), find $a_{12}$ and $a_{21}$.", r"$a_{12} = \frac{1}{2}$ and $a_{21} = 2$"),
        ("2:48", r"For rule (iii), find $i + 2j$ for $a_{11}$, $a_{12}$, $a_{21}$ and $a_{22}$.", r"$3$, $5$, $4$, $6$"),
    ],
    takeaway="Work inside the bracket first, keep the row and column numbers in their own places, then square and divide.",
    minutes=4,
    post_check=[
        (r"For $a_{ij} = \frac{(i + j)^2}{2}$, what is $a_{23}$ in a larger matrix?", r"$\frac{25}{2}$"),
        (r"For $a_{ij} = \frac{i}{j}$, what is $a_{32}$?", r"$\frac{3}{2}$"),
        (r"For $a_{ij} = \frac{(i + 2j)^2}{2}$, what is $a_{13}$?", r"$\frac{49}{2}$"),
    ],
    summary="Builds three two by two matrices from rules involving a squared sum, a quotient and a squared sum with a doubled column number.",
)

Q_E10 = video(
    vid="C3-V158", title="Solved: Counting Matrices of Zeros and Ones",
    concept="Number of 3 by 3 matrices with each entry 0 or 1", pages="43",
    objective="Count matrices of a given order when each entry has two choices.",
    category=SOLVED,
    scenes=[
        ("0:00-0:40", "How many three by three matrices have every entry zero or one? The choices are twenty seven, eighteen, eighty one and five hundred and twelve. Pause and decide.",
         r"(A) $27$ (B) $18$ (C) $81$ (D) $512$"),
        ("0:40-1:10", "First count the places that need filling: three rows of three.",
         r"An empty $3 \times 3$ grid with places numbered $1$ to $9$."),
        ("1:10-2:00", "Try a smaller case, one row with two places. Every choice for the first place can go with every choice for the second, so there are two times two matrices.",
         r"A choice tree for a $1 \times 2$ matrix with four ends."),
        ("2:00-2:35", "With nine places, each place again chooses on its own. Do the choices add or multiply? Pause and write the count as a power.",
         r"The nine places of the $3 \times 3$ grid, each marked $0$ or $1$."),
        ("2:35-3:00", "The choices multiply, they do not add. So the count is two to the power nine, which is five hundred and twelve. The answer is option D.",
         r"$2 \times 2 \times \cdots \times 2$ with nine factors; $2^9 = 512$, option (D)."),
    ],
    equations=[r"$2^{3 \times 3} = 2^9 = 512$"],
    examples=["Exercise 3.1 Q10"],
    pauses=[
        ("0:30", r"Try it. How many separate places does a $3 \times 3$ matrix have?", r"$9$"),
        ("2:15", "Nine places, two independent choices in each. Write the number of matrices as a power.", r"$2^9$"),
    ],
    takeaway="The number of choices is the base and the number of places is the power.",
    minutes=3,
    post_check=[
        (r"How many matrices of order $2 \times 3$ have every entry $0$ or $1$?", r"$64$"),
        (r"How many matrices of order $2 \times 2$ have every entry equal to $1$, $2$ or $3$?", r"$81$"),
    ],
    summary="Counts the places of a three by three matrix, tests a smaller case and multiplies the independent choices to get the number of matrices.",
)

# ------------------------------------------------------------------ older solution video, restated in full
R_V103 = video(
    vid="C3-V103", title="Solved: Two 3 by 4 Matrices from Rules",
    concept="Constructing a matrix from a formula for its general element", pages="42",
    objective=r"Construct a $3 \times 4$ matrix from a formula for $a_{ij}$, including a formula with a modulus.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Construct a three by four matrix for each of two rules. Pause and try both first.",
         r"(i) $a_{ij} = \frac{1}{2}|-3i + j|$ (ii) $a_{ij} = 2i - j$, each of order $3 \times 4$."),
        ("0:30-0:50", "Draw the empty grid first. Three rows, so i runs from one to three. Four columns, so j runs from one to four.",
         r"An empty $3 \times 4$ grid with rows labelled $i = 1, 2, 3$ and columns $j = 1, 2, 3, 4$."),
        ("0:50-1:40", "For the first rule, work row by row. In row one the inside is minus three plus j. Take its size, then halve it. Row one gives one, a half, zero, a half. Now pause and fill row two.",
         r"Row $1$: $\frac{1}{2}|-3 + j|$ gives $1, \frac{1}{2}, 0, \frac{1}{2}$. Row $2$: $\frac{1}{2}|-6 + j|$ gives $\frac{5}{2}, 2, \frac{3}{2}, 1$."),
        ("1:40-2:10", "In row three the inside is minus nine plus j. Its size, halved, gives four, seven halves, three and five halves.",
         r"Row $3$: $\frac{1}{2}|-9 + j|$; (i) $\begin{bmatrix}1 & \frac{1}{2} & 0 & \frac{1}{2}\\\frac{5}{2} & 2 & \frac{3}{2} & 1\\4 & \frac{7}{2} & 3 & \frac{5}{2}\end{bmatrix}$"),
        ("2:10-3:10", "For the second rule, each row has its own short form: two minus j, then four minus j, then six minus j. Pause and write all three rows. Notice that one step right takes away one, and one step down adds two.",
         r"Rows $2 - j$, $4 - j$, $6 - j$; (ii) $\begin{bmatrix}1 & 0 & -1 & -2\\3 & 2 & 1 & 0\\5 & 4 & 3 & 2\end{bmatrix}$"),
        ("3:10-3:30", "Here are the two answers side by side. The first rule can never give a negative entry, because of the modulus.",
         r"(i) $\begin{bmatrix}1 & \frac{1}{2} & 0 & \frac{1}{2}\\\frac{5}{2} & 2 & \frac{3}{2} & 1\\4 & \frac{7}{2} & 3 & \frac{5}{2}\end{bmatrix}$ (ii) $\begin{bmatrix}1 & 0 & -1 & -2\\3 & 2 & 1 & 0\\5 & 4 & 3 & 2\end{bmatrix}$"),
    ],
    equations=[r"$a_{ij} = \frac{1}{2}|-3i + j|$", r"$a_{ij} = 2i - j$"],
    examples=["Exercise 3.1 Q5"],
    pauses=[
        ("0:22", "Try both constructions. How many entries does each matrix have?", r"$12$"),
        ("1:20", "Fill the second row of part (i) before it appears.", r"$\frac{5}{2}, 2, \frac{3}{2}, 1$"),
        ("2:25", "Write the three rows of part (ii).", r"$1, 0, -1, -2$; $3, 2, 1, 0$; $5, 4, 3, 2$"),
    ],
    takeaway="Fix the grid first, then substitute the row number for i and the column number for j in every position.",
    minutes=3.5,
    post_check=[
        (r"With $a_{ij} = \frac{1}{2}|-3i + j|$, what would $a_{15}$ be in a matrix with five columns?", r"$1$"),
        (r"With $a_{ij} = 2i - j$, what would $a_{42}$ be in a matrix with four rows?", r"$6$"),
    ],
    summary="Constructs two matrices of order three by four from rules for their entries, row by row, and gives both matrices in full.",
)

# ------------------------------------------------------------------ diagrams on questions
D_POINT = diagram(
    title="Plot of the point in its quadrant",
    description=r"Coordinate axes with the point $(-4, 5)$ in the second quadrant, dashed guides showing $4$ units to the left of the $y$-axis and $5$ units above the $x$-axis.",
    spec="White background, 16:9. Draw x and y axes with equal unit length, x from −6 to 3 and y from −2 to 7, with light unit tick marks, the origin marked 'O' and the axis names 'x' and 'y'. Plot a green (#009E73) solid dot at (−4, 5) labelled '(−4, 5)'. Draw a dashed grey (#6B7280) vertical segment from the dot down to the x axis, with the tick below labelled '−4', and a dashed grey horizontal segment from the dot across to the y axis, with the tick beside it labelled '5'. Write 'II' faintly in the upper left region, away from the dot and the guides.",
    labels=["x", "y", "O", "(−4, 5)", "−4", "5", "II"],
    alt=r"The point $(-4, 5)$ plotted to the left of the $y$-axis and above the $x$-axis, in the second quadrant.",
    checks=["The dot is 4 units left of the y axis and 5 units above the x axis",
            "The region marked II is above the x axis and left of the y axis"],
    must_not_show=["other plotted points"],
    reason="The solution places a point and names its quadrant; a plot makes both signs visible.",
    reason_codes=["SPATIAL_GEOMETRY"],
    diagram_type="geometry_figure",
)

TEXT = "TEXT_SUFFICIENT: all the information is in the words"
ARRAY = "LATEX_TABLE: matrices and data tables are typeset as text"
ALGEBRA = "LATEX_ARITHMETIC: algebra and counting only"

MEDIA = dict(
    cards={
        "Why Matrices?": dict(image=I_WHY),
        "Skills This Chapter Uses": dict(image=I_SKILLS, video=V_SKILLS),
        "One Table, Two Arrangements": dict(image=I_TABLE, video=V_TABLE),
        "What a Matrix Is": dict(image=I_MATRIX, video=V_MATRIX),
        "Order: Rows by Columns": dict(image=I_ORDER),
        "The Address of an Entry": dict(image=I_ADDRESS, video=V_ADDRESS),
        "A Rule for Every Position": dict(image=I_RULE, video=V_RULE),
        "Points and Figures as Matrices": dict(image=I_QUAD, video=V_POINTS),
        "Key Ideas on Order": dict(image=I_KEY, video=V_KEY),
    },
    questions={
        "diag.q3": dict(s_diagram=D_POINT),
        "eg1": dict(video=Q_EG1),
        "eg2": dict(video=Q_EG2),
        "eg3": dict(video=Q_EG3),
        "ex3.1.q1": dict(video=Q_E1),
        "ex3.1.q2": dict(video=Q_E2),
        "ex3.1.q3": dict(video=Q_E3),
        "ex3.1.q4": dict(video=Q_E4),
        "ex3.1.q10": dict(video=Q_E10),
    },
    replace_videos={"C3-V103": R_V103},
    diagrams={
        "diag.q1": ("none", "none", TEXT),
        "diag.q2": ("none", "none", ALGEBRA),
        "diag.q3": ("none", "optional", "SPATIAL_GEOMETRY: a plot of the point helps the solution; the words are enough to attempt it"),
        "diag.q4": ("none", "none", ALGEBRA),
        "diag.q5": ("none", "none", TEXT),
        "eg1": ("none", "none", ARRAY),
        "eg2": ("none", "none", ALGEBRA),
        "eg3": ("none", "none", ARRAY),
        "ex3.1.q1": ("none", "none", ARRAY),
        "ex3.1.q2": ("none", "none", ALGEBRA),
        "ex3.1.q3": ("none", "none", ALGEBRA),
        "ex3.1.q4": ("none", "none", ARRAY),
        "ex3.1.q5": ("none", "none", ARRAY),
        "ex3.1.q10": ("none", "none", ALGEBRA),
        "m1.mcq1": ("none", "none", ALGEBRA),
        "m1.mcq2": ("none", "none", ALGEBRA),
        "m1.mcq3": ("none", "none", TEXT),
        "m1.ar": ("none", "none", TEXT),
        "m1.case": ("none", "none", ARRAY),
        "m1.hots": ("none", "none", ALGEBRA),
        "m1.exit1": ("none", "none", ARRAY),
        "m1.exit2": ("none", "none", ARRAY),
        "m1.exit3": ("none", "none", ALGEBRA),
    },
)
