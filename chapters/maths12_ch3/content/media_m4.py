# -*- coding: utf-8 -*-
"""Pipeline media of M4 (Multiplication of Matrices): concept images, card videos, question videos, diagrams."""
from dsl import video, concept_image

WORKED = "Solved examples and problem-solving methods"
EXPLAIN = "Concept explanation"


# ====================================================================================== concept images
I_SHOP = concept_image(
    title="Needs and prices fit together through the items",
    description=r"A table of what two people need, a table of two shops' prices and an empty table of bills, with the items shared by the first two tables marked.",
    spec=(r"16:9, white background, ink #2B2B2B. Three square bracketed $2 \times 2$ grids in one row, with an equals sign "
          r"between the second and the third. First grid: rows ($2$, $5$) and ($8$, $10$); row labels 'Meera' and 'Nadeem' on "
          r"its left in #0072B2; column labels 'pens' and 'books' above it in #CC79A7; caption 'needs' below. Second grid: rows "
          r"($5$, $4$) and ($50$, $40$); row labels 'pens' and 'books' on its left in #CC79A7; column labels 'shop 1' and "
          r"'shop 2' above it in #E69F00; caption 'prices in rupees' below. Third grid: all four cells hold a question mark; "
          r"row labels 'Meera' and 'Nadeem' in #0072B2; column labels 'shop 1' and 'shop 2' in #E69F00; caption 'bills in "
          r"rupees' below. A curved construction arrow #6B7280 joins the column labels of the first grid to the row labels of "
          r"the second grid, tagged 'same items, same order'. No row or column of numbers is highlighted."),
    labels=["Meera", "Nadeem", "pens", "books", "shop 1", "shop 2", "2", "5", "8", "10", "4", "50", "40", "?", "=",
            "same items, same order", "needs", "prices in rupees", "bills in rupees"],
    context=r"Shop 1: Meera $2(5) + 5(50) = 260$, Nadeem $8(5) + 10(50) = 540$. Shop 2: $208$ and $432$. The bills are left blank on purpose.",
    alt="Needs of Meera and Nadeem and the prices at two shops are set out as two tables with the same items, beside an empty table of bills.",
    checks=["Needs grid has rows 2, 5 and 8, 10", "Price grid has columns 5, 50 and 4, 40",
            "All four bill cells are question marks", "Items appear in the same order in both tables"],
    must_not_show=["any bill total", "any highlighted row and column pair"])

I_ORDERS = concept_image(
    title="Inner numbers must match, outer numbers give the order",
    description="The order rule for a product shown with letters, with one defined and one undefined example.",
    spec=(r"16:9, white background. Every text is written exactly as in the label list. Upper half: the large rule label for "
          r"$(m \times n)(n \times p)$; a ring in #CC79A7 round each of the two letters n, joined by a short link tagged 'inner "
          r"numbers match'; two arrows in #0072B2 from m and from p down to the label for $m \times p$, tagged 'outer numbers "
          r"give the order'. Lower half, two cards side by side. Left card: the label for $(2 \times 3)(3 \times 4)$, the two "
          r"inner threes ringed in #009E73, an arrow to the label for $2 \times 4$, a drawn tick and the word 'defined'. Right "
          r"card: the label for $(3 \times 4)(2 \times 3)$, the inner $4$ and $2$ ringed in #D55E00, the label stating "
          r"$4 \ne 2$, a drawn cross and the words 'not defined'."),
    labels=["(m × n)(n × p)", "m × p", "inner numbers match", "outer numbers give the order", "(2 × 3)(3 × 4)", "2 × 4",
            "defined", "(3 × 4)(2 × 3)", "4 ≠ 2", "not defined"],
    context=r"An $m \times n$ matrix times an $n \times p$ matrix is $m \times p$. For $(3 \times 4)(2 \times 3)$ the inner numbers $4$ and $2$ differ.",
    alt="The inner numbers of two orders must be equal and the outer numbers give the order of the product.",
    checks=[r"$(2 \times 3)(3 \times 4)$ gives $2 \times 4$", r"$(3 \times 4)(2 \times 3)$ is marked not defined",
            "The rings are on the inner numbers only"])

I_DEFINITION = concept_image(
    title="One row meets one column",
    description=(r"The product of a $2 \times 3$ and a $3 \times 2$ matrix with row $1$ of the first and column $1$ of the "
                 r"second highlighted and their paired products added into the top left entry of the result."),
    spec=(r"16:9, white background. Three bracketed grids in one line: the first $2 \times 3$ with rows ($1$, $-1$, $2$) and "
          r"($0$, $3$, $4$); the second $3 \times 2$ with rows ($2$, $7$), ($-1$, $1$), ($5$, $-4$); then an equals sign and a "
          r"$2 \times 2$ result grid whose top left cell shows 13 and whose other three cells show a question mark. Outline row "
          r"1 of the first grid with a horizontal box in #CC79A7 and put a right pointing arrow above it. Outline column 1 of "
          r"the second grid with a vertical box in #CC79A7 and put a down pointing arrow beside it. Number the three paired "
          r"entries 1, 2, 3 in small circles in both grids so the pairing does not depend on colour. Under the grids write the "
          r"sum line given in the labels, with the result 13 in #009E73. Under each grid write its order."),
    labels=["1", "−1", "2", "0", "3", "4", "7", "5", "−4", "13", "?", "=", "2 × 3", "3 × 2", "2 × 2",
            "entry (1, 1): 1(2) + (−1)(−1) + 2(5) = 13"],
    context=r"$1(2) + (-1)(-1) + 2(5) = 2 + 1 + 10 = 13$. The full product is $\begin{bmatrix}13 & -2\\17 & -13\end{bmatrix}$.",
    alt="Row one of a two by three matrix is paired entry by entry with column one of a three by two matrix, and the sum, thirteen, fills the top left entry of the product.",
    checks=[r"Entry shown is $1(2) + (-1)(-1) + 2(5) = 13$", r"Orders shown are $2 \times 3$, $3 \times 2$ and $2 \times 2$",
            "The row belongs to the first matrix and the column to the second",
            "The other three result cells are question marks"],
    must_not_show=["arrows joining entries in the same position of the two matrices",
                   "a highlighted column in the first matrix or row in the second"])

I_NOT_ENTRYWISE = concept_image(
    title="Matching positions do not give the product",
    description="The same two matrices combined position by position, crossed out, and combined row by column, accepted.",
    spec=(r"16:9, white background. At the top, matrix A with rows ($1$, $2$), ($3$, $4$) and matrix B with rows ($5$, $6$), "
          r"($7$, $8$), each named. Below, two panels. Left panel headed 'matching positions': the grid with rows ($5$, $12$), "
          r"($21$, $32$), a large drawn cross in #D55E00 over its heading and the words 'not AB'. Right panel headed 'row times "
          r"column': row 1 of A and column 1 of B repeated small with a box in #CC79A7 round each, an arrow to the top left "
          r"cell of the grid named 'AB' with rows ($19$, $22$), ($43$, $50$) in #009E73, and the sum line for that cell."),
    labels=["A", "B", "1", "2", "3", "4", "5", "6", "7", "8", "matching positions", "not AB", "12", "21", "32",
            "row times column", "AB", "19", "22", "43", "50", "1(5) + 2(7) = 19"],
    context=r"$AB = \begin{bmatrix}1(5) + 2(7) & 1(6) + 2(8)\\3(5) + 4(7) & 3(6) + 4(8)\end{bmatrix} = \begin{bmatrix}19 & 22\\43 & 50\end{bmatrix}$; the position by position grid is $\begin{bmatrix}5 & 12\\21 & 32\end{bmatrix}$.",
    alt="Multiplying matching entries gives a grid that is crossed out, while row by column gives the true product.",
    checks=["The product grid has rows 19, 22 and 43, 50", "The crossed out grid has rows 5, 12 and 21, 32",
            "The highlighted row is from A and the highlighted column from B"])

I_BOTH = concept_image(
    title="One order of multiplying can work while the other fails",
    description=r"A $2 \times 2$ shape and a $2 \times 3$ shape placed in both orders: one product exists and the other does not.",
    spec=(r"16:9, white background. Every text is written exactly as in the label list. Matrices are drawn as grids of empty "
          r"equal squares. Upper line: grid 'A' with $2$ rows and $2$ columns (tagged with its order $2 \times 2$) in #0072B2, "
          r"then grid 'B' with $2$ rows and $3$ columns (tagged $2 \times 3$) in #E69F00; a link in #009E73 from the columns of "
          r"A to the rows of B tagged $2 = 2$; an arrow to an empty $2 \times 3$ grid tagged with the label for the order of "
          r"AB. Lower line: grid B first, then grid A; a broken link in #D55E00 from the columns of B to the rows of A tagged "
          r"with the label stating $3 \ne 2$; an arrow stopped by a drawn cross with the text 'BA not defined'."),
    labels=["A", "B", "2 × 2", "2 × 3", "2 = 2", "3 ≠ 2", "AB: 2 × 3", "BA not defined"],
    context=r"$A$ is $2 \times 2$, $B$ is $2 \times 3$: $AB$ has inner numbers $2$ and $2$; $BA$ has inner numbers $3$ and $2$.",
    alt="With A two by two and B two by three, the product AB exists but BA does not.",
    checks=[r"A is drawn $2 \times 2$ and B is drawn $2 \times 3$", r"The result of $AB$ is $2 \times 3$",
            r"No result grid is drawn for $BA$"])

I_NONCOMMUTE = concept_image(
    title="Swapping the order changes which rows meet which columns",
    description=r"The two products of the same pair set out with the row and column that feed each top left entry highlighted and the results left unknown.",
    spec=(r"16:9, white background. Matrix A has rows ($1$, $1$), ($0$, $1$) in #0072B2; matrix B has rows ($1$, $0$), ($1$, $1$) "
          r"in #E69F00. Upper line headed 'AB': A, then B, an equals sign and a $2 \times 2$ grid with four question marks. Box "
          r"row 1 of A and column 1 of B in #CC79A7, and join them by an arrow to the top left question mark; tag 'row 1 of A, "
          r"column 1 of B'. Lower line headed 'BA': B, then A, equals, a $2 \times 2$ grid of question marks. Box row 1 of B "
          r"and column 1 of A, arrow to the top left question mark; tag 'row 1 of B, column 1 of A'. At the bottom centre the "
          r"text 'AB = BA ?'."),
    labels=["A", "B", "1", "0", "?", "AB", "BA", "row 1 of A, column 1 of B", "row 1 of B, column 1 of A", "AB = BA ?"],
    context=r"$AB = \begin{bmatrix}2 & 1\\1 & 1\end{bmatrix}$ and $BA = \begin{bmatrix}1 & 1\\1 & 2\end{bmatrix}$. Both are left blank: the card asks the student to compute them.",
    alt="For the same two matrices, AB and BA take their top left entries from different rows and columns.",
    checks=["A has rows 1, 1 and 0, 1", "B has rows 1, 0 and 1, 1", "All eight result cells are question marks"],
    must_not_show=["any computed entry of either product", "a statement that the two products are equal or unequal"])

I_ZERO = concept_image(
    title="Two non-zero terms can cancel in one entry",
    description=r"One row and one column whose two products, $6$ and $-6$, cancel on a number line.",
    spec=(r"16:9, white background. Left: a row with the entries $3$, $2$ in #0072B2 and beside it a column with the entries "
          r"$2$, $-3$ in #E69F00, both bracketed. Under them the two term lines from the labels. Right: a horizontal number "
          r"line with seven equally spaced ticks, the first tick labelled 0 and the last labelled 6. An arrow in #0072B2 above "
          r"the line from $0$ to $6$; an arrow in #D55E00 below the line from $6$ back to $0$. A filled dot in #009E73 at $0$. "
          r"Under the line the sum line from the labels."),
    labels=["3", "2", "−3", "3(2) = 6", "2(−3) = −6", "0", "6", "one entry: 6 + (−6) = 0"],
    context=r"$\begin{bmatrix}3 & 2\end{bmatrix}\begin{bmatrix}2\\-3\end{bmatrix} = \begin{bmatrix}6 - 6\end{bmatrix} = \begin{bmatrix}0\end{bmatrix}$. A different pair from the one the card asks the student to multiply.",
    alt="A row and a column give the terms six and minus six, which add to zero although no number used is zero.",
    checks=[r"$3(2) = 6$ and $2(-3) = -6$", "The two arrows have equal length and opposite directions", "No entry of the row or column is zero"],
    must_not_show=["the two matrices that the card asks the student to multiply"])

I_ASSOC = concept_image(
    title="Both bracketings reach a result of the same order",
    description=r"Matrices of orders $2 \times 3$, $3 \times 4$ and $4 \times 1$ grouped in the two possible ways, both ending in a $2 \times 1$ result.",
    spec=(r"16:9, white background. Every text is written exactly as in the label list. Matrices are grids of empty equal "
          r"squares. Left: grids of size $2 \times 3$, $3 \times 4$ and $4 \times 1$ in a row, each tagged with its letter and "
          r"order (A, B, C). Upper path in #0072B2: a bracket round A and B leads to an empty $2 \times 4$ grid tagged with the "
          r"label for AB, which with C leads to the final grid, path tagged '(AB)C'. Lower path in #E69F00: a bracket round B "
          r"and C leads to an empty $3 \times 1$ grid tagged with the label for BC, which with A on its left leads to the final "
          r"grid, path tagged 'A(BC)'. Both paths end at one empty $2 \times 1$ grid in #009E73 tagged with its order and "
          r"'same matrix'. The letters keep the order A, B, C everywhere."),
    labels=["A: 2 × 3", "B: 3 × 4", "C: 4 × 1", "AB: 2 × 4", "BC: 3 × 1", "(AB)C", "A(BC)", "2 × 1", "same matrix"],
    context=r"$(2 \times 4)(4 \times 1) = 2 \times 1$ and $(2 \times 3)(3 \times 1) = 2 \times 1$; by the associative law the entries agree too.",
    alt="Grouping A with B first, or B with C first, leads to the same two by one matrix.",
    checks=[r"Intermediate orders are $2 \times 4$ and $3 \times 1$", r"The single final grid is $2 \times 1$",
            "A is never drawn to the right of B or C in a product"])

I_DISTRIB = concept_image(
    title="The common factor keeps its side",
    description="The two distributive laws with arrows showing that the common factor stays on the left in one and on the right in the other.",
    spec=(r"16:9, white background, two lines of large text. First line: 'A(B + C)', an equals sign, 'AB + AC'. The letter A is "
          r"#CC79A7 everywhere in this line; two curved arrows go from the A on the left side of the bracket to B and to C; tag "
          r"under the line 'A stays on the left'. Second line: '(A + B)C', equals, 'AC + BC'. The letter C is #CC79A7 "
          r"everywhere in this line; two curved arrows go from the C on the right of the bracket to A and to B; tag 'C stays on "
          r"the right'."),
    labels=["A(B + C)", "AB + AC", "(A + B)C", "AC + BC", "=", "A stays on the left", "C stays on the right"],
    context=r"$A(B + C) = AB + AC$ and $(A + B)C = AC + BC$ whenever both sides are defined.",
    alt="In each distributive law the shared factor stays on the side where it started.",
    checks=["No term on a right hand side moves the common factor to the other side", "Both laws are shown"])

I_IDENTITY = concept_image(
    title="Multiplying by I keeps one term in each entry",
    description=r"A general $2 \times 2$ matrix times the identity, with one entry traced to show that only one term survives.",
    spec=(r"16:9, white background. Three bracketed $2 \times 2$ grids: matrix 'A' with rows (a, b), (c, d); matrix 'I' with "
          r"rows ($1$, $0$), ($0$, $1$); an equals sign; a grid with rows (a, b), (c, d). Box row 1 of A and column 2 of I in "
          r"#CC79A7, and circle the top right entry b of the result in #009E73. Under the grids the sum line from the labels, "
          r"with the term a(0) struck through in #6B7280."),
    labels=["A", "I", "a", "b", "c", "d", "1", "0", "=", "a(0) + b(1) = b"],
    context=r"Row $1$ of $A$ with column $2$ of $I$: $a(0) + b(1) = b$. The same happens in every place, so $AI = A$.",
    alt="The identity matrix picks out exactly one term in each entry, so the product is the matrix itself.",
    checks=["The result grid equals A", r"The identity has $1$ on the diagonal and $0$ elsewhere", "The highlighted column is column 2 of I"])

I_MODEL = concept_image(
    title="The items are the shared label that is added over",
    description="A stall's sales by day, the item prices and the daily totals as a matrix product, with Tuesday's total left to find.",
    spec=(r"16:9, white background. Three bracketed grids. First, $2 \times 2$: rows ($30$, $20$), ($45$, $15$); row labels "
          r"'Monday', 'Tuesday'; column labels 'samosas', 'tea'. Second, a column with entries $12$, $10$: row labels 'samosas', "
          r"'tea'; column label 'price'. An equals sign. Third, a column with entries 560 and a question mark: row labels "
          r"'Monday', 'Tuesday'; column label 'total'. Item labels are #CC79A7 in both places and joined by a curved arrow. Box "
          r"the Monday row and the price column in #0072B2 and write the Monday sum line under the grids. At the bottom, under "
          r"the three grids: 'days by items', 'items by price', 'days by price'."),
    labels=["Monday", "Tuesday", "samosas", "tea", "price", "total", "30", "20", "45", "15", "12", "10", "560", "?", "=",
            "30(12) + 20(10) = 560", "days by items", "items by price", "days by price"],
    context=r"Monday $30(12) + 20(10) = 360 + 200 = 560$ rupees. Tuesday ($690$) is left for the student.",
    alt="Sales of samosas and tea on two days times their prices gives the money collected each day.",
    checks=[r"$30(12) + 20(10) = 560$", "Tuesday's total is a question mark", "Items are listed in the same order in both factors"],
    must_not_show=["Tuesday's total"])

I_LOOK_BACK = concept_image(
    title="The map of matrix multiplication",
    description="A concept map linking the product to when it exists, its entries, the laws that hold and the number rules that fail.",
    spec=(r"16:9, white background. Every box text is written exactly as in the label list. A central rounded box 'product AB' "
          r"in #0072B2. Boxes round it joined to it by lines. Top left: the label saying when the product is defined (columns "
          r"of A equal rows of B). Top centre: the label giving the order $m \times p$. Top right: 'row i with column k'. Bottom "
          r"left, in #009E73 with a drawn tick: 'associative and distributive laws'. Bottom centre, in #009E73 with a tick: "
          r"the identity law label. Bottom right: two stacked boxes in #D55E00, each with a drawn warning mark: the label that "
          r"$AB \ne BA$ in general, and the label that $AB = O$ is possible with non-zero factors."),
    labels=["product AB", "columns of A = rows of B", "order m × p", "row i with column k", "associative and distributive laws",
            "IA = AI = A", "AB ≠ BA in general", "AB = O with non-zero factors is possible"],
    context=r"$A$ is $m \times n$, $B$ is $n \times p$. Identity law is for a square matrix $A$ and $I$ of the same order.",
    alt="A concept map of the rules of matrix multiplication and the two ways it differs from multiplying numbers.",
    checks=["The two failing number rules are marked by a symbol as well as colour", "Commutativity is not listed among the laws that hold"])


# ====================================================================================== re-scoped card videos
# V401, V402 and V403 each covered several cards and the solved examples; every card and example now has its own
# video, so each is narrowed to the one card it sits on.
V401R = video(
    vid="C3-V401",
    title="Every entry has an address: row i with column k",
    concept="Definition of the product and the formula for its general entry",
    pages="51 to 52",
    objective="State the definition of the product of two matrices and write the formula for its general entry.",
    category=EXPLAIN,
    scenes=[
        ("0:00-0:50",
         r"You already know when $AB$ exists and what order it has. Now we say exactly what goes in each place. Let $A$ be $m \times n$ and $B$ be $n \times p$. The answer, call it $C$, is $m \times p$.",
         r"$A = [a_{ij}]_{m \times n}$, $B = [b_{jk}]_{n \times p}$, $C = AB = [c_{ik}]_{m \times p}$"),
        ("0:50-1:50",
         r"To fill row $i$, column $k$, take row $i$ of $A$ and column $k$ of $B$. Multiply first with first, second with second, and so on, then add. The letter $j$ only counts the steps, so it is summed away.",
         r"$c_{ik} = a_{i1}b_{1k} + a_{i2}b_{2k} + \cdots + a_{in}b_{nk} = \sum_{j=1}^{n} a_{ij}b_{jk}$, with row $i$ and column $k$ boxed"),
        ("1:50-3:00",
         r"Let us use it on this two by three and three by two pair. Here $C$ is just the name of the first factor. The answer is two by two. Row one with column one comes first, then row one with column two.",
         r"$C = \begin{bmatrix}1 & -1 & 2\\0 & 3 & 4\end{bmatrix}$, $D = \begin{bmatrix}2 & 7\\-1 & 1\\5 & -4\end{bmatrix}$; after the pause $(1)(2) + (-1)(-1) + (2)(5) = 13$, then $(1)(7) + (-1)(1) + (2)(-4) = -2$"),
        ("3:00-4:00",
         r"Now the second row of the first factor meets the same two columns. The row of the answer tells you which row of the first to hold, and the column tells you which column of the second.",
         r"After the pause: $(0)(2) + (3)(-1) + (4)(5) = 17$, $(0)(7) + (3)(1) + (4)(-4) = -13$, $CD = \begin{bmatrix}13 & -2\\17 & -13\end{bmatrix}$"),
    ],
    equations=[r"$c_{ik} = \sum_{j=1}^{n} a_{ij}b_{jk}$",
               r"$\begin{bmatrix}1 & -1 & 2\\0 & 3 & 4\end{bmatrix}\begin{bmatrix}2 & 7\\-1 & 1\\5 & -4\end{bmatrix} = \begin{bmatrix}13 & -2\\17 & -13\end{bmatrix}$"],
    examples=["none: concept only"],
    pauses=[
        ("1:55", r"Before it is filled, find the entry in row $1$, column $1$ of $CD$.", r"$(1)(2) + (-1)(-1) + (2)(5) = 13$"),
        ("3:05", r"Find the two entries in row $2$ of $CD$ on your own.", r"$17$ and $-13$"),
    ],
    takeaway=r"$c_{ik}$ uses only row $i$ of $A$ and column $k$ of $B$: multiply the pairs and add.",
    minutes=4,
    post_check=[
        (r"In $c_{ik} = \sum_{j=1}^{n} a_{ij}b_{jk}$, which index is summed over?", r"$j$"),
        (r"Find the entry in row $1$, column $1$ of $\begin{bmatrix}3 & 2\\1 & 0\end{bmatrix}\begin{bmatrix}-1 & 4\\5 & 2\end{bmatrix}$.", r"$7$"),
        (r"Find the entry in row $2$, column $2$ of $\begin{bmatrix}1 & 4\\2 & -3\end{bmatrix}\begin{bmatrix}0 & 5\\1 & 2\end{bmatrix}$.", r"$4$"),
    ],
    summary="Builds the formula for the general entry of a product from one row and one column, then uses it to fill all "
            "four entries of the product of a two by three and a three by two matrix.")

V402R = video(
    vid="C3-V402",
    title="Does the order of the factors matter?",
    concept="Non-commutativity of matrix multiplication and the special case of diagonal matrices",
    pages="53 to 54",
    objective="Show by calculation that AB and BA need not be equal, and explain why diagonal matrices commute.",
    category=EXPLAIN,
    scenes=[
        ("0:00-0:45",
         r"For numbers, $ab = ba$. Before we trust this for matrices, let us test it on two small square matrices. Work out both products first.",
         r"$A = \begin{bmatrix}1 & 1\\0 & 1\end{bmatrix}$, $B = \begin{bmatrix}1 & 0\\1 & 1\end{bmatrix}$, $AB \stackrel{?}{=} BA$"),
        ("0:45-1:45",
         r"In $AB$ the rows come from $A$. In $BA$ they come from $B$. So different numbers meet, and here the results differ. One unequal pair of entries is already enough to say the matrices are not equal.",
         r"$AB = \begin{bmatrix}2 & 1\\1 & 1\end{bmatrix}$, $BA = \begin{bmatrix}1 & 1\\1 & 2\end{bmatrix}$, top left entries ringed"),
        ("1:45-2:20",
         r"So there are two ways to differ. The orders themselves can differ, as for a two by three and a three by two pair. Or the orders agree, as here, and the entries differ.",
         r"$(2 \times 3)(3 \times 2) = 2 \times 2$ but $(3 \times 2)(2 \times 3) = 3 \times 3$; below it, same order with different entries"),
        ("2:20-3:00",
         r"Not every pair fails. Take two diagonal matrices and multiply both ways.",
         r"Two diagonal matrices side by side; after the pause $\begin{bmatrix}1 & 0\\0 & 2\end{bmatrix}\begin{bmatrix}3 & 0\\0 & 4\end{bmatrix} = \begin{bmatrix}3 & 0\\0 & 8\end{bmatrix}$ in both orders"),
        ("3:00-4:00",
         r"Why does this work for every pair of diagonal matrices? A term survives only when both factors in it sit on a diagonal. So off the diagonal we get zero, and on it we multiply two numbers, which commute.",
         r"$c_{ik} = \sum_{j=1}^{n} a_{ij}b_{jk}$ needs $j = i$ and $j = k$; so $c_{ik} = 0$ for $i \neq k$, and $c_{ii} = a_{ii}b_{ii} = b_{ii}a_{ii}$"),
    ],
    equations=[r"$AB \neq BA$ in general", r"$c_{ii} = a_{ii}b_{ii} = b_{ii}a_{ii}$ for diagonal matrices"],
    examples=["none: concept only"],
    pauses=[
        ("0:40", r"Compute $AB$ and $BA$ for the pair on the board.",
         r"$AB = \begin{bmatrix}2 & 1\\1 & 1\end{bmatrix}$ and $BA = \begin{bmatrix}1 & 1\\1 & 2\end{bmatrix}$"),
        ("2:30", r"Multiply the two diagonal matrices in both orders.", r"Both give $\begin{bmatrix}3 & 0\\0 & 8\end{bmatrix}$"),
    ],
    takeaway="Keep factors in their order: matrix multiplication is not commutative, although some special pairs do commute.",
    minutes=4,
    post_check=[
        (r"For $A = \begin{bmatrix}0 & 1\\0 & 0\end{bmatrix}$ and $B = \begin{bmatrix}0 & 0\\1 & 0\end{bmatrix}$, is $AB = BA$?", "No"),
        (r"Find $\begin{bmatrix}2 & 0\\0 & 3\end{bmatrix}\begin{bmatrix}5 & 0\\0 & -1\end{bmatrix}$. Does the reversed order give the same matrix?",
         r"$\begin{bmatrix}10 & 0\\0 & -3\end{bmatrix}$; yes"),
    ],
    summary="Tests whether the order of factors matters on a pair of two by two matrices, names the two ways two products "
            "can differ, and explains why diagonal matrices of the same order do commute.")

V403R = video(
    vid="C3-V403",
    title="Moving the brackets: the associative law",
    concept="Associative law of matrix multiplication",
    pages="54 to 55",
    objective="Regroup a product of three matrices using the associative law and check the orders on both sides.",
    category=EXPLAIN,
    scenes=[
        ("0:00-0:45",
         r"We have lost the commutative law. Can we still move brackets? First look only at the orders in this example.",
         r"$A: 3 \times 3$, $B: 3 \times 2$, $C: 2 \times 4$; $(AB)C$ and $A(BC)$"),
        ("0:45-1:40",
         r"Both sides come out three by four. The same happens in general: the shared inner numbers are used up, whichever pair we multiply first.",
         r"$(m \times p)(p \times q) = m \times q$ for $(AB)C$ and $(m \times n)(n \times q) = m \times q$ for $A(BC)$"),
        ("1:40-2:35",
         r"Equal orders are not yet equal entries. But each side adds up exactly the same terms, one for every choice of the two letters that are summed over. Only the order of adding differs, and a finite sum of numbers can be added in any order.",
         r"$\sum_{k=1}^{p} \left( \sum_{j=1}^{n} a_{ij}b_{jk} \right) c_{kl} = \sum_{j=1}^{n} a_{ij} \left( \sum_{k=1}^{p} b_{jk}c_{kl} \right)$"),
        ("2:35-3:00",
         r"So brackets may move and we may write $ABC$. The letters may not move. A number factor, though, can pass through a product.",
         r"$(AB)C = A(BC) = ABC$; $(kA)B = A(kB) = k(AB)$"),
    ],
    equations=[r"$(AB)C = A(BC)$", r"$(kA)B = A(kB) = k(AB)$"],
    examples=["none: concept only"],
    pauses=[
        ("0:40", r"Find the orders of $(AB)C$ and $A(BC)$ before they appear.", r"Both are $3 \times 4$"),
        ("1:50", r"A typical term is $a_{ij}b_{jk}c_{kl}$. Which two indices are added over?", r"$j$ and $k$"),
    ],
    takeaway="In a product of matrices the brackets may be moved but the order of the letters may not.",
    minutes=3,
    post_check=[
        (r"$A$ is $2 \times 5$, $B$ is $5 \times 3$ and $C$ is $3 \times 6$. What is the order of $(AB)C$?", r"$2 \times 6$"),
        (r"For $A = \begin{bmatrix}1 & 2\end{bmatrix}$, $B = \begin{bmatrix}3\\1\end{bmatrix}$ and $C = \begin{bmatrix}2 & 0\end{bmatrix}$, find $(AB)C$.",
         r"$\begin{bmatrix}10 & 0\end{bmatrix}$"),
    ],
    summary="Checks that both bracketings of a product of three matrices have the same order, explains why their entries "
            "agree, and stresses that the order of the factors must not change.")


# ====================================================================================== new card videos
V421 = video(
    vid="C3-V421",
    title="Two shopping bills become one product",
    concept="Arranging bills as a product of a table of quantities and a table of prices",
    pages="50 to 51",
    objective="Explain how a table of bills arises from rows of quantities and columns of prices.",
    category="Chapter introduction and mathematical motivation",
    scenes=[
        ("0:00-0:40",
         r"Meera wants $2$ pens and $5$ story books. Nadeem needs $8$ pens and $10$ story books. At one shop a pen costs ₹$5$ and a book ₹$50$. How much does each one pay?",
         r"Meera: $2$ pens, $5$ books; Nadeem: $8$ pens, $10$ books; prices $5$ and $50$ rupees"),
        ("0:40-1:50",
         r"Each bill is quantity times price, added over the items. Now keep only the numbers: people in rows, items in columns, and the prices listed in the same order of items.",
         r"$2(5) + 5(50) = 260$, $8(5) + 10(50) = 540$; then $\begin{bmatrix}2 & 5\\8 & 10\end{bmatrix}\begin{bmatrix}5\\50\end{bmatrix} = \begin{bmatrix}260\\540\end{bmatrix}$"),
        ("1:50-2:25",
         r"A second shop charges ₹$4$ and ₹$40$. The needs do not change, so we keep the first table and change only the price column.",
         r"$\begin{bmatrix}2 & 5\\8 & 10\end{bmatrix}\begin{bmatrix}4\\40\end{bmatrix} = \begin{bmatrix}208\\432\end{bmatrix}$"),
        ("2:25-3:00",
         r"Set the two price columns side by side and one statement gives all four bills. This operation on two tables is called multiplication of matrices.",
         r"$\begin{bmatrix}2 & 5\\8 & 10\end{bmatrix}\begin{bmatrix}5 & 4\\50 & 40\end{bmatrix} = \begin{bmatrix}260 & 208\\540 & 432\end{bmatrix}$, rows tagged by person and columns by shop"),
    ],
    equations=[r"$\begin{bmatrix}2 & 5\\8 & 10\end{bmatrix}\begin{bmatrix}5 & 4\\50 & 40\end{bmatrix} = \begin{bmatrix}260 & 208\\540 & 432\end{bmatrix}$"],
    examples=["none: concept only"],
    pauses=[
        ("0:35", "Work out both bills at the first shop before they appear.", r"₹$260$ for Meera and ₹$540$ for Nadeem"),
        ("2:40", r"Which row and which column give $432$, and what does $432$ mean?",
         r"Row $2$ and column $2$: Nadeem's bill at the second shop, in rupees"),
    ],
    takeaway="Quantities in rows and prices in columns, paired item by item and added, give a whole table of bills at once.",
    minutes=3,
    post_check=[
        (r"A buyer needs $3$ pens at ₹$5$ each and $4$ story books at ₹$50$ each. What is the bill?", r"₹$215$"),
        (r"In $\begin{bmatrix}2 & 5\\8 & 10\end{bmatrix}\begin{bmatrix}5 & 4\\50 & 40\end{bmatrix} = \begin{bmatrix}260 & 208\\540 & 432\end{bmatrix}$, which row and column give $208$?",
         r"Row $1$ and column $2$"),
    ],
    summary="Works out two shopping bills, rewrites them as a table of needs times a column of prices, then adds a second "
            "shop so that one product of two tables gives all four bills.")

V422 = video(
    vid="C3-V422",
    title="Does this product exist?",
    concept="Compatibility of orders and the order of a product",
    pages="51",
    objective="Decide whether a product of two matrices is defined and state its order.",
    category=EXPLAIN,
    scenes=[
        ("0:00-0:40",
         r"In the shopping bills every quantity found its price. That needs a row of the first matrix to be as long as a column of the second. Otherwise some entry has no partner.",
         r"A row of $2$ entries paired with a column of $2$; then a row of $3$ beside a column of $2$, one entry left over"),
        ("0:40-1:20",
         r"So write the two orders side by side. The inner numbers must be equal. The outer numbers give the order of the answer.",
         r"$(m \times n)(n \times p) \to m \times p$, inner numbers ringed, outer numbers arrowed"),
        ("1:20-1:55",
         r"Test two cases. In the first the inner numbers are three and three. In the second they are four and two, so we stop there and calculate nothing.",
         r"$(2 \times 3)(3 \times 4) \to 2 \times 4$; $(3 \times 4)(2 \times 3)$ not defined since $4 \neq 2$"),
        ("1:55-2:30",
         r"Now a column times a row, and a row times a column. The same two matrices give a large square in one order and a single entry in the other.",
         r"$(3 \times 1)(1 \times 3) \to 3 \times 3$; $(1 \times 3)(3 \times 1) \to 1 \times 1$"),
    ],
    equations=[r"$(m \times n)(n \times p) \to m \times p$"],
    examples=["none: concept only"],
    pauses=[
        ("1:20", r"Decide whether $(2 \times 3)(3 \times 4)$ and $(3 \times 4)(2 \times 3)$ are defined.",
         r"The first is, with order $2 \times 4$; the second is not, since $4 \neq 2$"),
        ("1:55", r"What are the orders of $(3 \times 1)(1 \times 3)$ and $(1 \times 3)(3 \times 1)$?", r"$3 \times 3$ and $1 \times 1$"),
    ],
    takeaway="Check the inner numbers first; if they match, the outer numbers give the order of the product.",
    minutes=2.5,
    post_check=[
        (r"$A$ is $5 \times 2$ and $B$ is $2 \times 3$. What is the order of $AB$?", r"$5 \times 3$"),
        (r"$A$ is $2 \times 4$ and $B$ is $2 \times 4$. Is $AB$ defined?", "No"),
        (r"How many entries does $AB$ have when $A$ is $3 \times 6$ and $B$ is $6 \times 2$?", r"$6$"),
    ],
    summary="Explains why a row of the first factor must be as long as a column of the second, gives the rule for the "
            "order of a product and applies it to four pairs of orders.")

V423 = video(
    vid="C3-V423",
    title="Row times column, not entry by entry",
    concept="Computing every entry of a product from a row and a column",
    pages="51 to 52",
    objective="Compute every entry of a product from a row of the first factor and a column of the second.",
    category="Concept recap and misconception correction",
    scenes=[
        ("0:00-0:50",
         r"We add matrices position by position, so it is tempting to multiply that way too. For this pair that gives a grid, but it is not $AB$, because no entry of it has used a whole row and a whole column.",
         r"$A = \begin{bmatrix}1 & 2\\3 & 4\end{bmatrix}$, $B = \begin{bmatrix}5 & 6\\7 & 8\end{bmatrix}$; the grid $\begin{bmatrix}5 & 12\\21 & 32\end{bmatrix}$ crossed out"),
        ("0:50-1:50",
         r"A good habit: write the order of the answer, draw that many empty places, and fill one place at a time.",
         r"Four empty places filled in turn: $\begin{bmatrix}1(5) + 2(7) & 1(6) + 2(8)\\3(5) + 4(7) & 3(6) + 4(8)\end{bmatrix} = \begin{bmatrix}19 & 22\\43 & 50\end{bmatrix}$"),
        ("1:50-2:30",
         r"Here is another reason the position rule cannot be the definition. A two by three and a three by two matrix have a product, although their shapes differ, so their entries cannot be matched one to one.",
         r"Shapes $2 \times 3$ and $3 \times 2$ laid over each other, corners sticking out; $(2 \times 3)(3 \times 2) \to 2 \times 2$"),
        ("2:30-3:30",
         r"Now your turn with a new pair. Row one is done together. Then you take row two, watching the signs.",
         r"$P = \begin{bmatrix}3 & -1\\2 & 0\end{bmatrix}$, $Q = \begin{bmatrix}1 & 4\\-2 & 5\end{bmatrix}$; $3(1) + (-1)(-2) = 5$, $3(4) + (-1)(5) = 7$; after the pause $PQ = \begin{bmatrix}5 & 7\\2 & 8\end{bmatrix}$"),
    ],
    equations=[r"$\begin{bmatrix}1 & 2\\3 & 4\end{bmatrix}\begin{bmatrix}5 & 6\\7 & 8\end{bmatrix} = \begin{bmatrix}19 & 22\\43 & 50\end{bmatrix}$"],
    examples=["none: concept only"],
    pauses=[
        ("0:55", r"Find the entry in row $2$, column $1$ of $AB$, row into column.", r"$3(5) + 4(7) = 43$"),
        ("2:55", r"Row $1$ of $PQ$ is $5$ and $7$. Find row $2$ of $PQ$.", r"$2$ and $8$"),
    ],
    takeaway="Every entry of a product is a whole row against a whole column, never one entry against the entry in the same place.",
    minutes=3.5,
    post_check=[
        (r"Find the entry in row $1$, column $2$ of $\begin{bmatrix}2 & 3\\1 & 1\end{bmatrix}\begin{bmatrix}4 & 1\\2 & 5\end{bmatrix}$.", r"$17$"),
        (r"Find $\begin{bmatrix}1 & 1\\0 & 2\end{bmatrix}\begin{bmatrix}3 & 0\\1 & 4\end{bmatrix}$.", r"$\begin{bmatrix}4 & 4\\2 & 8\end{bmatrix}$"),
    ],
    summary="Contrasts multiplying matching entries with the true row by column product, gives a habit for filling the "
            "answer and lets the student finish a product with negative entries.")

V424 = video(
    vid="C3-V424",
    title="When do both products exist?",
    concept="Conditions for both AB and BA to be defined",
    pages="53",
    objective="State the condition for both AB and BA to exist and find their orders.",
    category=EXPLAIN,
    scenes=[
        ("0:00-0:40",
         r"If $AB$ exists, must $BA$ exist too? Take $A$ two by two and $B$ two by three.",
         r"$(2 \times 2)(2 \times 3)$ and $(2 \times 3)(2 \times 2)$; after the pause the first is ticked and $3$, $2$ are ringed in the second"),
        ("0:40-1:25",
         r"Now with letters. Let $A$ be $m \times n$ and $B$ be $k \times l$. The first product needs $n = k$. The reversed one needs $l = m$. Both conditions together fix the order of $B$.",
         r"$n = k$ for $AB$ and $l = m$ for $BA$, so $B$ is $n \times m$"),
        ("1:25-2:00",
         r"Then each product keeps its own outer numbers. Both are square, but they need not be the same size.",
         r"After the pause: $AB: m \times m$ and $BA: n \times n$; equal sizes only when $m = n$"),
        ("2:00-2:30",
         r"One important case: two square matrices of the same order always have both products. Whether the two products are equal is a separate question.",
         r"$m = n$: both $AB$ and $BA$ are $n \times n$"),
    ],
    equations=[r"$AB$ and $BA$ both defined exactly when $B$ is $n \times m$ for an $m \times n$ matrix $A$"],
    examples=["none: concept only"],
    pauses=[
        ("0:20", r"$A$ is $2 \times 2$ and $B$ is $2 \times 3$. Is $BA$ defined?", r"No: $B$ has $3$ columns but $A$ has $2$ rows"),
        ("1:30", r"$A$ is $m \times n$ and $B$ is $n \times m$. State the orders of $AB$ and $BA$.", r"$m \times m$ and $n \times n$"),
    ],
    takeaway="Both products exist exactly when the order of the second matrix is the order of the first reversed.",
    minutes=2.5,
    post_check=[
        (r"$A$ is $5 \times 2$ and both $AB$ and $BA$ are defined. What is the order of $B$?", r"$2 \times 5$"),
        (r"$A$ is $4 \times 7$ and $B$ is $7 \times 4$. What is the order of $BA$?", r"$7 \times 7$"),
    ],
    summary="Shows a pair where only one product exists, then derives the condition on the orders for both products and "
            "the orders they have.")

V425 = video(
    vid="C3-V425",
    title="A zero product, and why we cannot cancel",
    concept="Zero product of non-zero matrices and the failure of cancellation",
    pages="54",
    objective="Explain why a zero product of two matrices does not force one of them to be zero.",
    category="Concept recap and misconception correction",
    scenes=[
        ("0:00-0:45",
         r"For numbers, if $ab = 0$ then one of them is zero. Here are two matrices with no zero entry at all. Multiply them.",
         r"$ab = 0 \Rightarrow a = 0$ or $b = 0$; $A = \begin{bmatrix}1 & 1\\2 & 2\end{bmatrix}$, $B = \begin{bmatrix}1 & -1\\-1 & 1\end{bmatrix}$"),
        ("0:45-1:35",
         r"Every entry is a sum of two non-zero products that cancel. A matrix entry is a sum, and a sum can be zero without any term being zero.",
         r"$AB = \begin{bmatrix}1(1) + 1(-1) & 1(-1) + 1(1)\\2(1) + 2(-1) & 2(-1) + 2(1)\end{bmatrix} = \begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$"),
        ("1:35-2:05",
         r"Now reverse the order. The rows and columns that meet are different, and this time the terms do not cancel.",
         r"$BA = \begin{bmatrix}-1 & -1\\1 & 1\end{bmatrix} \neq O$"),
        ("2:05-3:00",
         r"Keep the same $A$ and multiply it by $C$, then by $I$. Both give back $A$. Pause and decide what that says about $C$. The answer is a warning: we cannot cancel a matrix factor.",
         r"$\begin{bmatrix}1 & 1\\2 & 2\end{bmatrix}\begin{bmatrix}2 & -1\\-1 & 2\end{bmatrix} = \begin{bmatrix}1 & 1\\2 & 2\end{bmatrix}$, so $AC = A = AI$; after the pause $C \neq I$"),
    ],
    equations=[r"$AB = O$ does not imply $A = O$ or $B = O$", r"$AC = AI$ does not imply $C = I$"],
    examples=["none: concept only"],
    pauses=[
        ("0:45", r"Compute $AB$ before it appears.", r"$\begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$"),
        ("2:30", r"$AC = A$ and $AI = A$. May we conclude that $C = I$? Look at the entries of $C$.",
         r"No: $C = \begin{bmatrix}2 & -1\\-1 & 2\end{bmatrix}$ is not $I$"),
    ],
    takeaway="Entries of a product are sums that can cancel, so never conclude that a factor is zero and never cancel a factor.",
    minutes=3,
    post_check=[
        (r"Find $\begin{bmatrix}1 & 2\\2 & 4\end{bmatrix}\begin{bmatrix}2 & -4\\-1 & 2\end{bmatrix}$.", r"$\begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$"),
        (r"True or false: if $AB = AC$ and $A \neq O$, then $B = C$.", "False"),
    ],
    summary="Multiplies two matrices with no zero entry to get the zero matrix, explains the cancelling terms, and shows "
            "that a common matrix factor cannot be cancelled.")

V426 = video(
    vid="C3-V426",
    title="Sharing a factor from the correct side",
    concept="The two distributive laws and the square of a sum",
    pages="54, 56",
    objective="Expand products of sums with the distributive laws while keeping each factor on its own side.",
    category=EXPLAIN,
    scenes=[
        ("0:00-0:40",
         r"There are two distributive laws, not one, because a common factor on the left and a common factor on the right are different things.",
         r"$A(B + C) = AB + AC$ and $(A + B)C = AC + BC$, common factor circled"),
        ("0:40-1:50",
         r"Let us test the first law on three matrices. On the left side we add first and then multiply.",
         r"$A = \begin{bmatrix}1 & 2\\0 & 1\end{bmatrix}$, $B = \begin{bmatrix}1 & 0\\3 & 1\end{bmatrix}$, $C = \begin{bmatrix}0 & 1\\1 & 0\end{bmatrix}$; $B + C = \begin{bmatrix}1 & 1\\4 & 1\end{bmatrix}$, $A(B + C) = \begin{bmatrix}9 & 3\\4 & 1\end{bmatrix}$"),
        ("1:50-2:40",
         r"On the right side we multiply first and then add. Finish it, and compare with the left side.",
         r"$AB = \begin{bmatrix}7 & 2\\3 & 1\end{bmatrix}$; after the pause $AC = \begin{bmatrix}2 & 1\\1 & 0\end{bmatrix}$ and $AB + AC = \begin{bmatrix}9 & 3\\4 & 1\end{bmatrix}$"),
        ("2:40-3:35",
         r"Now square a sum of two square matrices. Use one law, then the other, and never swap two letters. The two middle terms stay separate.",
         r"$(A + B)^2 = (A + B)(A + B)$; after the pause $= A(A + B) + B(A + B) = A^2 + AB + BA + B^2$"),
        ("3:35-4:00",
         r"They combine into $2AB$ only when the two matrices commute. In the same way, keep the sides when you take a factor out.",
         r"$A^2 + 2AB + B^2$ only if $AB = BA$; $AB + CA$ is not $A(B + C)$"),
    ],
    equations=[r"$A(B + C) = AB + AC$", r"$(A + B)C = AC + BC$", r"$(A + B)^2 = A^2 + AB + BA + B^2$"],
    examples=["none: concept only"],
    pauses=[
        ("1:55", r"You have $A(B + C)$ and $AB$. Find $AC$ and then $AB + AC$.",
         r"$AC = \begin{bmatrix}2 & 1\\1 & 0\end{bmatrix}$ and $AB + AC = \begin{bmatrix}9 & 3\\4 & 1\end{bmatrix}$"),
        ("2:50", r"Expand $(A + B)(A + B)$ without changing the order of any factors.", r"$A^2 + AB + BA + B^2$"),
    ],
    takeaway="Distribute freely, but a left factor stays on the left and a right factor stays on the right.",
    minutes=4,
    post_check=[
        (r"Write $(A - B)C$ using a distributive law.", r"$AC - BC$"),
        (r"Expand $(A - B)(A - B)$ for square matrices of the same order.", r"$A^2 - AB - BA + B^2$"),
    ],
    summary="States both distributive laws, verifies one on three matrices and expands the square of a sum without "
            "changing the order of any factors.")

V427 = video(
    vid="C3-V427",
    title="The identity matrix and powers",
    concept="Identity property, powers of a square matrix and expressions with the identity",
    pages="54, 56 to 57",
    objective="Evaluate powers of a square matrix and expressions that involve the identity matrix.",
    category=EXPLAIN,
    scenes=[
        ("0:00-0:55",
         r"Why does $I$ behave like the number one? In row $i$ of $A$ times column $k$ of $I$, only one term has a one in it. All others are multiplied by zero.",
         r"$(AI)_{ik} = \sum_{j=1}^{n} a_{ij}(I)_{jk} = a_{ik}$; the same idea gives $IA = A$"),
        ("0:55-1:55",
         r"A power is a repeated product, so $A^2$ means $A$ times $A$. Squaring each entry is a different, wrong operation. Only square matrices have powers.",
         r"$A = \begin{bmatrix}2 & 1\\0 & 3\end{bmatrix}$; after the pause $A^2 = \begin{bmatrix}4 & 5\\0 & 9\end{bmatrix}$, and the grid $\begin{bmatrix}4 & 1\\0 & 9\end{bmatrix}$ crossed out"),
        ("1:55-3:05",
         r"Now evaluate $A^2 - 5A + 6I$. Every term must be a matrix of the same order, so the constant term is six times $I$ and not the bare number six.",
         r"$5A = \begin{bmatrix}10 & 5\\0 & 15\end{bmatrix}$, $6I = \begin{bmatrix}6 & 0\\0 & 6\end{bmatrix}$; after the pause $A^2 - 5A + 6I = \begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$"),
        ("3:05-4:00",
         r"Because $I$ commutes with $A$, this expression factorises. Check the two factors: neither is the zero matrix, yet their product is.",
         r"$(A - 2I)(A - 3I) = \begin{bmatrix}0 & 1\\0 & 1\end{bmatrix}\begin{bmatrix}-1 & 1\\0 & 0\end{bmatrix} = \begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$"),
    ],
    equations=[r"$IA = AI = A$", r"$A^2 = AA$", r"$A^2 - 5A + 6I = (A - 2I)(A - 3I)$"],
    examples=["none: concept only"],
    pauses=[
        ("1:00", r"For $A = \begin{bmatrix}2 & 1\\0 & 3\end{bmatrix}$, find $A^2$ by multiplying $A$ with itself.",
         r"$\begin{bmatrix}4 & 5\\0 & 9\end{bmatrix}$"),
        ("2:20", r"Find the four entries of $A^2 - 5A + 6I$.", r"All four are $0$"),
    ],
    takeaway="Powers are repeated products, and a constant term in a matrix expression always carries the identity matrix.",
    minutes=4,
    post_check=[
        (r"For $A = \begin{bmatrix}1 & 2\\0 & 1\end{bmatrix}$ find $A^2$.", r"$\begin{bmatrix}1 & 4\\0 & 1\end{bmatrix}$"),
        (r"$A$ is a square matrix of order $2$. What must replace $7$ so that $A^2 + 7$ makes sense as a matrix expression with a constant term?", r"$7I$"),
        (r"Is $A^2$ defined for a $2 \times 3$ matrix $A$?", "No"),
    ],
    summary="Explains why multiplying by the identity changes nothing, computes powers as repeated products and evaluates "
            "a quadratic expression in a matrix, then factorises it.")

V428 = video(
    vid="C3-V428",
    title="From a data sheet to a matrix product",
    concept="Modelling totals of quantity times rate with a matrix product",
    pages="50 to 51, 57",
    objective="Model a real situation with a matrix product and interpret each entry with its unit.",
    category="Applications and mathematical modelling",
    scenes=[
        ("0:00-0:50",
         r"A product helps when each total is quantity times rate, added over some items. Decide what the answer's rows stand for, list the items you add over, and use the same item order in both factors.",
         r"(rows of answer by items)(items by rate lists) gives (rows of answer by rate lists)"),
        ("0:50-2:10",
         r"A stall sells $30$ samosas and $20$ cups of tea on Monday, and $45$ samosas and $15$ cups on Tuesday. A samosa costs ₹$12$ and a cup of tea ₹$10$. Set up days by items, then items by price.",
         r"$Q = \begin{bmatrix}30 & 20\\45 & 15\end{bmatrix}$, $p = \begin{bmatrix}12\\10\end{bmatrix}$; $30(12) + 20(10) = 560$; after the pause $Qp = \begin{bmatrix}560\\690\end{bmatrix}$"),
        ("2:10-2:55",
         r"An unknown can sit inside a matrix as well. If a total $T$ is split into two parts, write both parts in one row and multiply by the column of rates.",
         r"Total $T$, first part $x$; after the pause $\begin{bmatrix}x & T - x\end{bmatrix}\begin{bmatrix}r_1\\r_2\end{bmatrix} = \begin{bmatrix}x r_1 + (T - x) r_2\end{bmatrix}$"),
        ("2:55-3:30",
         r"Finish with units and meaning. Rates in paise give totals in paise. And even if a product is defined, ask whether it pairs matching items.",
         r"$100$ paise $= 1$ rupee; check: rows of the first, shared items, columns of the second"),
    ],
    equations=[r"$\begin{bmatrix}30 & 20\\45 & 15\end{bmatrix}\begin{bmatrix}12\\10\end{bmatrix} = \begin{bmatrix}560\\690\end{bmatrix}$"],
    examples=["none: concept only"],
    pauses=[
        ("1:40", r"Monday's total is $560$ rupees. Find Tuesday's total.", r"$45(12) + 15(10) = 690$ rupees"),
        ("2:30", r"A total $T$ is split into two parts and the first part is $x$. Write the row of the two parts.",
         r"$\begin{bmatrix}x & T - x\end{bmatrix}$"),
    ],
    takeaway="Make the shared items the columns of the first factor and the rows of the second, in the same order, and state the unit of the result.",
    minutes=3.5,
    post_check=[
        (r"A shop sells $4$ pencils at ₹$3$ each and $2$ erasers at ₹$5$ each. Find $\begin{bmatrix}4 & 2\end{bmatrix}\begin{bmatrix}3\\5\end{bmatrix}$.",
         r"$\begin{bmatrix}22\end{bmatrix}$"),
        (r"Quantities form a $6 \times 4$ matrix (days by items) and rates a $4 \times 1$ matrix. What is the order of the product?", r"$6 \times 1$"),
    ],
    summary="Gives three steps for turning data into a matrix product, applies them to two days of sales at a stall, shows "
            "how an unknown split is written and warns about units and meaning.")

V429 = video(
    vid="C3-V429",
    title="Multiplication: three ideas to correct before you move on",
    concept="Recap of matrix multiplication and its common misconceptions",
    pages="50 to 61",
    objective="Review the rules of matrix multiplication and correct the common wrong ideas about it.",
    category="Concept recap and misconception correction",
    scenes=[
        ("0:00-0:50",
         r"A quick recap. Match the inner numbers, take the outer numbers, and fill each place with a row times a column. Brackets move, common factors distribute from their own side, and $I$ changes nothing.",
         r"$(m \times n)(n \times p) \to m \times p$; $c_{ik} = \sum_{j=1}^{n} a_{ij}b_{jk}$; $(AB)C = A(BC)$; $IA = AI = A$"),
        ("0:50-1:50",
         r"First wrong idea: $AB = BA$, as for numbers. You have met this pair before. The two products are not just different, one is the negative of the other.",
         r"$A = \begin{bmatrix}1 & 0\\0 & -1\end{bmatrix}$, $B = \begin{bmatrix}0 & 1\\1 & 0\end{bmatrix}$; after the pause $AB = \begin{bmatrix}0 & 1\\-1 & 0\end{bmatrix}$, $BA = \begin{bmatrix}0 & -1\\1 & 0\end{bmatrix}$"),
        ("1:50-2:35",
         r"Second wrong idea: a zero product needs a zero factor. Here neither factor is zero, and the product is.",
         r"$\begin{bmatrix}0 & -1\\0 & 2\end{bmatrix}\begin{bmatrix}3 & 5\\0 & 0\end{bmatrix} = \begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$"),
        ("2:35-3:30",
         r"Third wrong idea: multiply entry by entry. A matrix made of four ones is enough to test it. Pause, multiply it by itself, and compare.",
         r"The matrix of four ones written twice; after the pause $\begin{bmatrix}1 & 1\\1 & 1\end{bmatrix}\begin{bmatrix}1 & 1\\1 & 1\end{bmatrix} = \begin{bmatrix}2 & 2\\2 & 2\end{bmatrix}$"),
        ("3:30-4:00",
         r"Before the exit check, ask yourself: orders first, order of factors kept, constants carried by $I$, and units stated.",
         "Four item checklist: orders, order of factors, identity, units"),
    ],
    equations=[r"$AB \neq BA$ in general", r"$AB = O$ does not imply $A = O$ or $B = O$"],
    examples=["none: concept only"],
    pauses=[
        ("1:00", r"Compute $AB$ and $BA$ for this pair. How are the two related?", r"$AB = -BA$"),
        ("2:45", r"Multiply the matrix of four ones by itself.", r"$\begin{bmatrix}2 & 2\\2 & 2\end{bmatrix}$"),
    ],
    takeaway="Matrix multiplication keeps the associative and distributive laws but not commutativity or the zero product rule.",
    minutes=4,
    post_check=[
        (r"For $A = \begin{bmatrix}1 & 0\\0 & 0\end{bmatrix}$ and $B = \begin{bmatrix}0 & 0\\0 & 1\end{bmatrix}$, find $AB$.", r"$\begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$"),
        (r"$A$ is $3 \times 4$ and $B$ is $4 \times 2$. Is $BA$ defined?", "No"),
        (r"Simplify $A(B + I) - AB$ for square matrices of the same order.", r"$A$"),
    ],
    summary="Recaps the rules for matrix products and then tests three wrong ideas, about order, zero products and entry "
            "by entry multiplication, with a counter-example for each.")


# ====================================================================================== question videos
Q_EG12 = video(
    vid="C3-V451",
    title="Example 12: building a two by three product",
    concept="Product of a two by two and a two by three matrix",
    pages="52",
    objective="Compute a product of two matrices after checking that it is defined.",
    category=WORKED,
    scenes=[
        ("0:00-0:30",
         r"Here are $A$ and $B$. Find $AB$. Pause and try it in your notebook first.",
         r"Find $AB$: $A = \begin{bmatrix}6 & 9\\2 & 3\end{bmatrix}$, $B = \begin{bmatrix}2 & 6 & 0\\7 & 9 & 8\end{bmatrix}$"),
        ("0:30-0:55",
         r"First check the orders. $A$ has two columns and $B$ has two rows, so every entry has a partner. The answer is two by three.",
         r"$(2 \times 2)(2 \times 3) \to 2 \times 3$, six empty places"),
        ("0:55-1:45",
         r"Hold row one of $A$ and walk it across the three columns of $B$.",
         r"$6(2) + 9(7) = 75$; $6(6) + 9(9) = 117$; $6(0) + 9(8) = 72$"),
        ("1:45-2:30",
         r"Now row two of $A$ meets the same three columns. That fills the second row of the answer.",
         r"$2(2) + 3(7) = 25$; $2(6) + 3(9) = 39$; $2(0) + 3(8) = 24$; $AB = \begin{bmatrix}75 & 117 & 72\\25 & 39 & 24\end{bmatrix}$"),
    ],
    equations=[r"$AB = \begin{bmatrix}75 & 117 & 72\\25 & 39 & 24\end{bmatrix}$"],
    examples=["Example 12"],
    pauses=[("0:25", r"Decide whether $AB$ is defined, give its order and find it.",
             r"Order $2 \times 3$: $\begin{bmatrix}75 & 117 & 72\\25 & 39 & 24\end{bmatrix}$")],
    takeaway="Check the orders, then fill one row of the answer at a time by holding one row of the first matrix.",
    minutes=2.5,
    post_check=[
        (r"Find $\begin{bmatrix}2 & 1\\0 & 3\end{bmatrix}\begin{bmatrix}1 & 4 & 0\\5 & 2 & 6\end{bmatrix}$.", r"$\begin{bmatrix}7 & 10 & 6\\15 & 6 & 18\end{bmatrix}$"),
        (r"For $A$ of order $2 \times 2$ and $B$ of order $2 \times 3$, is $BA$ defined?", "No"),
    ],
    summary="Checks that the product exists and finds its order, then computes the six entries row by row.")

Q_EG13 = video(
    vid="C3-V452",
    title="Example 13: two products, two different orders",
    concept="Computing both products of a two by three and a three by two matrix",
    pages="53",
    objective="Compute AB and BA and show that they are not equal.",
    category=WORKED,
    scenes=[
        ("0:00-0:30",
         r"Find $AB$ and $BA$ for these two matrices, and show that they are not equal. Pause and try first.",
         r"$A = \begin{bmatrix}1 & -2 & 3\\-4 & 2 & 5\end{bmatrix}$, $B = \begin{bmatrix}2 & 3\\4 & 5\\2 & 1\end{bmatrix}$"),
        ("0:30-0:55",
         r"$A$ is two by three and $B$ is three by two. The inner numbers match in both orders, so both products exist. The outer numbers give two different orders.",
         r"$AB: 2 \times 2$; $BA: 3 \times 3$"),
        ("0:55-1:45",
         r"For $AB$, take each row of $A$ against each column of $B$. Each place has three products, and the signs need care.",
         r"$AB = \begin{bmatrix}2 - 8 + 6 & 3 - 10 + 3\\-8 + 8 + 10 & -12 + 10 + 5\end{bmatrix} = \begin{bmatrix}0 & -4\\10 & 3\end{bmatrix}$"),
        ("1:45-3:00",
         r"For $BA$ the rows now come from $B$. Each row has two entries, and so does each column of $A$, so each place has two products.",
         r"After the pause: $BA = \begin{bmatrix}2 - 12 & -4 + 6 & 6 + 15\\4 - 20 & -8 + 10 & 12 + 25\\2 - 4 & -4 + 2 & 6 + 5\end{bmatrix} = \begin{bmatrix}-10 & 2 & 21\\-16 & 2 & 37\\-2 & -2 & 11\end{bmatrix}$"),
        ("3:00-3:30",
         r"Equal matrices must have the same order. These two do not, so they cannot be equal.",
         r"$AB$ is $2 \times 2$, $BA$ is $3 \times 3$, so $AB \neq BA$"),
    ],
    equations=[r"$AB = \begin{bmatrix}0 & -4\\10 & 3\end{bmatrix}$", r"$BA = \begin{bmatrix}-10 & 2 & 21\\-16 & 2 & 37\\-2 & -2 & 11\end{bmatrix}$"],
    examples=["Example 13"],
    pauses=[
        ("0:25", r"Write the orders of $AB$ and $BA$, then try to compute both.",
         r"$AB = \begin{bmatrix}0 & -4\\10 & 3\end{bmatrix}$, $BA = \begin{bmatrix}-10 & 2 & 21\\-16 & 2 & 37\\-2 & -2 & 11\end{bmatrix}$"),
        ("1:50", r"$AB$ is done. Find the first row of $BA$ before it appears.", r"$-10$, $2$, $21$"),
    ],
    takeaway="Products in opposite orders can even have different orders, and then they cannot be equal.",
    minutes=3.5,
    post_check=[
        (r"$P$ is $2 \times 4$ and $Q$ is $4 \times 2$. State the orders of $PQ$ and $QP$.", r"$2 \times 2$ and $4 \times 4$"),
        (r"For $A = \begin{bmatrix}1 & 2\end{bmatrix}$ and $B = \begin{bmatrix}3\\4\end{bmatrix}$ find $BA$.", r"$\begin{bmatrix}3 & 6\\4 & 8\end{bmatrix}$"),
    ],
    summary="Finds both products of a two by three and a three by two matrix and concludes from their orders that they "
            "are unequal.")

Q_EG14 = video(
    vid="C3-V453",
    title="Example 14: same order, still unequal",
    concept="Non-commutativity for two square matrices of order two",
    pages="53",
    objective="Compute AB and BA for square matrices and decide whether they are equal.",
    category=WORKED,
    scenes=[
        ("0:00-0:30",
         r"Find $AB$ and $BA$ for these two square matrices. Is $AB = BA$? Pause and decide for yourself.",
         r"$A = \begin{bmatrix}1 & 0\\0 & -1\end{bmatrix}$, $B = \begin{bmatrix}0 & 1\\1 & 0\end{bmatrix}$"),
        ("0:30-1:20",
         r"Both are square of order two, so both products exist and have order two. For $AB$, rows come from $A$.",
         r"$AB = \begin{bmatrix}1(0) + 0(1) & 1(1) + 0(0)\\0(0) + (-1)(1) & 0(1) + (-1)(0)\end{bmatrix} = \begin{bmatrix}0 & 1\\-1 & 0\end{bmatrix}$"),
        ("1:20-2:05",
         r"For $BA$, rows come from $B$ and columns from $A$.",
         r"$BA = \begin{bmatrix}0(1) + 1(0) & 0(0) + 1(-1)\\1(1) + 0(0) & 1(0) + 0(-1)\end{bmatrix} = \begin{bmatrix}0 & -1\\1 & 0\end{bmatrix}$"),
        ("2:05-2:30",
         r"The orders agree, but the two entries off the diagonal have opposite signs. So $AB$ is not $BA$.",
         r"$AB \neq BA$"),
    ],
    equations=[r"$AB = \begin{bmatrix}0 & 1\\-1 & 0\end{bmatrix}$", r"$BA = \begin{bmatrix}0 & -1\\1 & 0\end{bmatrix}$"],
    examples=["Example 14"],
    pauses=[("0:25", r"Compute $AB$ and $BA$ and say whether they are equal.",
             r"$AB = \begin{bmatrix}0 & 1\\-1 & 0\end{bmatrix}$, $BA = \begin{bmatrix}0 & -1\\1 & 0\end{bmatrix}$, so they are unequal")],
    takeaway="Even square matrices of the same order need not commute.",
    minutes=2.5,
    post_check=[
        (r"For $A = \begin{bmatrix}2 & 0\\0 & 1\end{bmatrix}$ and $B = \begin{bmatrix}0 & 1\\1 & 0\end{bmatrix}$ find $AB$.", r"$\begin{bmatrix}0 & 2\\1 & 0\end{bmatrix}$"),
        (r"For the same two matrices find $BA$.", r"$\begin{bmatrix}0 & 1\\2 & 0\end{bmatrix}$"),
    ],
    summary="Computes both products of two square matrices of order two and compares them entry by entry.")

Q_EG15 = video(
    vid="C3-V454",
    title="Example 15: a product that vanishes",
    concept="A zero product of two non-zero matrices",
    pages="54",
    objective="Compute a product that turns out to be the zero matrix and interpret it.",
    category=WORKED,
    scenes=[
        ("0:00-0:25",
         r"Find $AB$ for these two matrices. Pause and work it out.",
         r"$A = \begin{bmatrix}0 & -1\\0 & 2\end{bmatrix}$, $B = \begin{bmatrix}3 & 5\\0 & 0\end{bmatrix}$"),
        ("0:25-1:25",
         r"Row into column, four times. In every pair one factor is zero: the first column of $A$ is zero, and the second row of $B$ is zero.",
         r"$AB = \begin{bmatrix}0(3) + (-1)(0) & 0(5) + (-1)(0)\\0(3) + 2(0) & 0(5) + 2(0)\end{bmatrix} = \begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$"),
        ("1:25-2:00",
         r"Look back at the factors. Neither one is a zero matrix. So a zero product does not tell us that a factor is zero.",
         r"$A \neq O$, $B \neq O$, $AB = O$"),
    ],
    equations=[r"$AB = \begin{bmatrix}0 & 0\\0 & 0\end{bmatrix} = O$"],
    examples=["Example 15"],
    pauses=[("0:20", r"Compute all four entries of $AB$.", r"All four are $0$, so $AB = O$")],
    takeaway="Two non-zero matrices can have the zero matrix as their product.",
    minutes=2,
    post_check=[
        (r"Find $\begin{bmatrix}0 & 4\\0 & 7\end{bmatrix}\begin{bmatrix}2 & 9\\0 & 0\end{bmatrix}$.", r"$\begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$"),
        (r"Find the entry in row $1$, column $2$ of $\begin{bmatrix}2 & 9\\0 & 0\end{bmatrix}\begin{bmatrix}0 & 4\\0 & 7\end{bmatrix}$.", r"$71$"),
    ],
    summary="Computes a product of two non-zero matrices, finds that every entry is zero and states what this shows.")

Q_Q1 = video(
    vid="C3-V455",
    title="Exercise 3.2 Question 1: sum, difference and both products",
    concept="Sum, difference, scalar multiple and products of two by two matrices",
    pages="58",
    objective="Carry out the basic operations on given matrices and keep the rules for each apart.",
    category=WORKED,
    scenes=[
        ("0:00-0:30",
         r"With these three matrices, find $A + B$, $A - B$, $3A - C$, $AB$ and $BA$. Pause and try all five.",
         r"$A = \begin{bmatrix}2 & 4\\3 & 2\end{bmatrix}$, $B = \begin{bmatrix}1 & 3\\-2 & 5\end{bmatrix}$, $C = \begin{bmatrix}-2 & 5\\3 & 4\end{bmatrix}$"),
        ("0:30-1:15",
         r"Sum and difference work place by place, because the orders agree. Watch the double minus in the lower left.",
         r"$A + B = \begin{bmatrix}3 & 7\\1 & 7\end{bmatrix}$; $A - B = \begin{bmatrix}2 - 1 & 4 - 3\\3 - (-2) & 2 - 5\end{bmatrix} = \begin{bmatrix}1 & 1\\5 & -3\end{bmatrix}$"),
        ("1:15-1:55",
         r"For $3A - C$, multiply every entry of $A$ by three, then subtract $C$ place by place.",
         r"$3A - C = \begin{bmatrix}6 - (-2) & 12 - 5\\9 - 3 & 6 - 4\end{bmatrix} = \begin{bmatrix}8 & 7\\6 & 2\end{bmatrix}$"),
        ("1:55-2:50",
         r"A product is different: now each place takes a row of $A$ and a column of $B$.",
         r"$AB = \begin{bmatrix}2(1) + 4(-2) & 2(3) + 4(5)\\3(1) + 2(-2) & 3(3) + 2(5)\end{bmatrix} = \begin{bmatrix}-6 & 26\\-1 & 19\end{bmatrix}$"),
        ("2:50-3:40",
         r"For $BA$ the rows come from $B$.",
         r"After the pause: $BA = \begin{bmatrix}1(2) + 3(3) & 1(4) + 3(2)\\-2(2) + 5(3) & -2(4) + 5(2)\end{bmatrix} = \begin{bmatrix}11 & 10\\11 & 2\end{bmatrix}$"),
        ("3:40-4:00",
         r"Notice that $AB$ and $BA$ are not the same, while $A + B$ would equal $B + A$.",
         r"$AB \neq BA$, $A + B = B + A$"),
    ],
    equations=[r"$AB = \begin{bmatrix}-6 & 26\\-1 & 19\end{bmatrix}$", r"$BA = \begin{bmatrix}11 & 10\\11 & 2\end{bmatrix}$"],
    examples=["Exercise 3.2 Q1"],
    pauses=[
        ("0:25", r"Find all five results in your notebook.",
         r"$\begin{bmatrix}3 & 7\\1 & 7\end{bmatrix}$, $\begin{bmatrix}1 & 1\\5 & -3\end{bmatrix}$, $\begin{bmatrix}8 & 7\\6 & 2\end{bmatrix}$, $\begin{bmatrix}-6 & 26\\-1 & 19\end{bmatrix}$, $\begin{bmatrix}11 & 10\\11 & 2\end{bmatrix}$"),
        ("2:55", r"Four parts are done. Find $BA$ before it appears.", r"$\begin{bmatrix}11 & 10\\11 & 2\end{bmatrix}$"),
    ],
    takeaway="Add, subtract and scale place by place, but multiply row by column.",
    minutes=4,
    post_check=[
        (r"For $P = \begin{bmatrix}1 & 2\\0 & 3\end{bmatrix}$ and $R = \begin{bmatrix}1 & 1\\1 & 1\end{bmatrix}$, find $2P - R$.", r"$\begin{bmatrix}1 & 3\\-1 & 5\end{bmatrix}$"),
        (r"For $P = \begin{bmatrix}1 & 2\\0 & 3\end{bmatrix}$ and $R = \begin{bmatrix}1 & 1\\1 & 1\end{bmatrix}$, find $PR$.", r"$\begin{bmatrix}3 & 3\\3 & 3\end{bmatrix}$"),
    ],
    summary="Works through a sum, a difference, a combination with a scalar and both products of given two by two matrices.")

Q_Q3 = video(
    vid="C3-V456",
    title="Exercise 3.2 Question 3: six products",
    concept="Products of matrices of several orders",
    pages="58",
    objective="Predict the order of each product and compute it row by column.",
    category=WORKED,
    scenes=[
        ("0:00-0:30",
         r"Compute these six products. First write the order of each answer, then try them.",
         r"(i) $\begin{bmatrix}a & b\\-b & a\end{bmatrix}\begin{bmatrix}a & -b\\b & a\end{bmatrix}$ (ii) $\begin{bmatrix}1\\2\\3\end{bmatrix}\begin{bmatrix}2 & 3 & 4\end{bmatrix}$ (iii) $\begin{bmatrix}1 & -2\\2 & 3\end{bmatrix}\begin{bmatrix}1 & 2 & 3\\2 & 3 & 1\end{bmatrix}$ (iv) $\begin{bmatrix}2 & 3 & 4\\3 & 4 & 5\\4 & 5 & 6\end{bmatrix}\begin{bmatrix}1 & -3 & 5\\0 & 2 & 4\\3 & 0 & 5\end{bmatrix}$ (v) $\begin{bmatrix}2 & 1\\3 & 2\\-1 & 1\end{bmatrix}\begin{bmatrix}1 & 0 & 1\\-1 & 2 & 1\end{bmatrix}$ (vi) $\begin{bmatrix}3 & -1 & 3\\-1 & 0 & 2\end{bmatrix}\begin{bmatrix}2 & -3\\1 & 0\\3 & 1\end{bmatrix}$"),
        ("0:30-0:55",
         r"The outer numbers give each order before any arithmetic. This tells us how many places to fill.",
         r"Orders: $2 \times 2$, $3 \times 3$, $2 \times 3$, $3 \times 3$, $3 \times 3$, $2 \times 2$"),
        ("0:55-1:40",
         r"In part one the off diagonal places give $-ab + ab$, which cancels. In part two each row has just one entry, so each place is a single product.",
         r"(i) $\begin{bmatrix}a^2 + b^2 & 0\\0 & a^2 + b^2\end{bmatrix}$ (ii) $\begin{bmatrix}2 & 3 & 4\\4 & 6 & 8\\6 & 9 & 12\end{bmatrix}$"),
        ("1:40-2:55",
         r"Parts three and four: hold one row and move across the columns. Keep the signs with their numbers.",
         r"(iii) $\begin{bmatrix}1 - 4 & 2 - 6 & 3 - 2\\2 + 6 & 4 + 9 & 6 + 3\end{bmatrix} = \begin{bmatrix}-3 & -4 & 1\\8 & 13 & 9\end{bmatrix}$ (iv) $\begin{bmatrix}2 + 0 + 12 & -6 + 6 + 0 & 10 + 12 + 20\\3 + 0 + 15 & -9 + 8 + 0 & 15 + 16 + 25\\4 + 0 + 18 & -12 + 10 + 0 & 20 + 20 + 30\end{bmatrix} = \begin{bmatrix}14 & 0 & 42\\18 & -1 & 56\\22 & -2 & 70\end{bmatrix}$"),
        ("2:55-4:00",
         r"Part five grows into a three by three, because three rows meet three columns. Part six shrinks to a two by two, though each place now has three terms.",
         r"(v) $\begin{bmatrix}2 - 1 & 0 + 2 & 2 + 1\\3 - 2 & 0 + 4 & 3 + 2\\-1 - 1 & 0 + 2 & -1 + 1\end{bmatrix} = \begin{bmatrix}1 & 2 & 3\\1 & 4 & 5\\-2 & 2 & 0\end{bmatrix}$ (vi) $\begin{bmatrix}6 - 1 + 9 & -9 + 0 + 3\\-2 + 0 + 6 & 3 + 0 + 2\end{bmatrix} = \begin{bmatrix}14 & -6\\4 & 5\end{bmatrix}$"),
    ],
    equations=[r"$(m \times n)(n \times p) \to m \times p$"],
    examples=["Exercise 3.2 Q3"],
    pauses=[
        ("0:25", r"Write the order of each of the six answers, then try the products.",
         r"$2 \times 2$, $3 \times 3$, $2 \times 3$, $3 \times 3$, $3 \times 3$, $2 \times 2$"),
        ("2:55", r"Do parts (v) and (vi) yourself before they appear.",
         r"(v) $\begin{bmatrix}1 & 2 & 3\\1 & 4 & 5\\-2 & 2 & 0\end{bmatrix}$ (vi) $\begin{bmatrix}14 & -6\\4 & 5\end{bmatrix}$"),
    ],
    takeaway="Decide the order first; it tells you how many entries to fill and which rows and columns to use.",
    minutes=4,
    post_check=[
        (r"Find $\begin{bmatrix}2\\1\end{bmatrix}\begin{bmatrix}3 & 5\end{bmatrix}$.", r"$\begin{bmatrix}6 & 10\\3 & 5\end{bmatrix}$"),
        (r"Find the entry in row $2$, column $2$ of $\begin{bmatrix}1 & 0 & 2\\3 & 1 & -1\end{bmatrix}\begin{bmatrix}4 & 1\\0 & 2\\5 & 3\end{bmatrix}$.", r"$2$"),
    ],
    summary="Writes the orders of six products first and then computes them, including a general product with letters.")

Q_Q22 = video(
    vid="C3-V457",
    title="Exercise 3.2 Question 22: the order of a combination",
    concept="Order of a difference of scalar multiples",
    pages="61",
    objective="Find the order of a matrix expression from the orders of its parts.",
    category=WORKED,
    scenes=[
        ("0:00-0:30",
         r"$X$, $Y$, $Z$, $W$ and $P$ have orders $2 \times n$, $3 \times k$, $2 \times p$, $n \times 3$ and $p \times k$. If $n = p$, what is the order of $7X - 5Z$? Choose an option and pause.",
         r"If $n = p$, order of $7X - 5Z$: (A) $p \times 2$ (B) $2 \times n$ (C) $n \times 3$ (D) $p \times n$"),
        ("0:30-1:05",
         r"Only $X$ and $Z$ appear, so ignore the other three. $X$ is two by $n$ and $Z$ is two by $p$. Since $n = p$, they have the same order.",
         r"$X: 2 \times n$; $Z: 2 \times p = 2 \times n$"),
        ("1:05-1:40",
         r"Multiplying by a number changes the entries, not the shape. And a difference of two matrices of one order keeps that order.",
         r"$7X: 2 \times n$; $5Z: 2 \times n$; $7X - 5Z: 2 \times n$"),
        ("1:40-2:00",
         r"So the correct choice is option B.",
         r"(B) $2 \times n$ ticked"),
    ],
    equations=[r"$7X - 5Z$ has order $2 \times n$ when $n = p$"],
    examples=["Exercise 3.2 Q22"],
    pauses=[("0:25", r"Which option gives the order of $7X - 5Z$?", r"(B) $2 \times n$")],
    takeaway="Scalar multiples and differences keep the order, so first make sure the two matrices have the same one.",
    minutes=2,
    post_check=[
        (r"$X$ is $2 \times n$. What is the order of $4X$?", r"$2 \times n$"),
        (r"$W$ is $n \times 3$ and $P$ is $p \times k$. When is $WP$ defined?", r"When $p = 3$"),
    ],
    summary="Picks out the two matrices that matter, matches their orders and finds the order of the combination.")

Q_Q14 = video(
    vid="C3-V458",
    title="Exercise 3.2 Question 14: showing two products are unequal",
    concept="Non-commutativity shown by direct calculation",
    pages="60",
    objective="Show that two products taken in opposite orders are different.",
    category=WORKED,
    scenes=[
        ("0:00-0:30",
         r"Show that in each part the two products in opposite orders are not equal. Pause and compute both sides yourself.",
         r"(i) $\begin{bmatrix}5 & -1\\6 & 7\end{bmatrix}\begin{bmatrix}2 & 1\\3 & 4\end{bmatrix} \neq \begin{bmatrix}2 & 1\\3 & 4\end{bmatrix}\begin{bmatrix}5 & -1\\6 & 7\end{bmatrix}$ (ii) $\begin{bmatrix}1 & 2 & 3\\0 & 1 & 0\\1 & 1 & 0\end{bmatrix}\begin{bmatrix}-1 & 1 & 0\\0 & -1 & 1\\2 & 3 & 4\end{bmatrix} \neq \begin{bmatrix}-1 & 1 & 0\\0 & -1 & 1\\2 & 3 & 4\end{bmatrix}\begin{bmatrix}1 & 2 & 3\\0 & 1 & 0\\1 & 1 & 0\end{bmatrix}$"),
        ("0:30-1:35",
         r"The orders on the two sides agree, so only the entries can settle it. We compute each side and compare. Part one first.",
         r"Left: $\begin{bmatrix}10 - 3 & 5 - 4\\12 + 21 & 6 + 28\end{bmatrix} = \begin{bmatrix}7 & 1\\33 & 34\end{bmatrix}$; right: $\begin{bmatrix}10 + 6 & -2 + 7\\15 + 24 & -3 + 28\end{bmatrix} = \begin{bmatrix}16 & 5\\39 & 25\end{bmatrix}$"),
        ("1:35-2:40",
         r"The top left entries already differ, and one unequal pair is enough. In part two compute the left side, row by column.",
         r"$7 \neq 16$; (ii) left side $= \begin{bmatrix}5 & 8 & 14\\0 & -1 & 1\\-1 & 0 & 1\end{bmatrix}$"),
        ("2:40-3:35",
         r"Now the right side, with the rows taken from the other matrix.",
         r"(ii) right side $= \begin{bmatrix}-1 & -1 & -3\\1 & 0 & 0\\6 & 11 & 6\end{bmatrix}$"),
        ("3:35-4:00",
         r"The two sides differ in part two as well. So in both parts changing the order changed the product.",
         r"(i) and (ii): the two sides are unequal"),
    ],
    equations=[r"$\begin{bmatrix}7 & 1\\33 & 34\end{bmatrix} \neq \begin{bmatrix}16 & 5\\39 & 25\end{bmatrix}$",
               r"$\begin{bmatrix}5 & 8 & 14\\0 & -1 & 1\\-1 & 0 & 1\end{bmatrix} \neq \begin{bmatrix}-1 & -1 & -3\\1 & 0 & 0\\6 & 11 & 6\end{bmatrix}$"],
    examples=["Exercise 3.2 Q14"],
    pauses=[
        ("0:25", r"Compute both sides of part (i) and of part (ii).",
         r"(i) $\begin{bmatrix}7 & 1\\33 & 34\end{bmatrix}$ and $\begin{bmatrix}16 & 5\\39 & 25\end{bmatrix}$ (ii) $\begin{bmatrix}5 & 8 & 14\\0 & -1 & 1\\-1 & 0 & 1\end{bmatrix}$ and $\begin{bmatrix}-1 & -1 & -3\\1 & 0 & 0\\6 & 11 & 6\end{bmatrix}$"),
        ("2:40", r"Before the right side of part (ii) appears, find its first entry.", r"$-1$"),
    ],
    takeaway="To show that two products differ, compute both and point to one pair of unequal entries.",
    minutes=4,
    post_check=[
        (r"For $A = \begin{bmatrix}1 & 2\\3 & 4\end{bmatrix}$ and $B = \begin{bmatrix}0 & 1\\1 & 0\end{bmatrix}$, find the entry in row $1$, column $1$ of $AB$ and of $BA$.",
         r"$2$ and $3$"),
        (r"How many unequal pairs of corresponding entries are enough to show that two matrices are unequal?", r"$1$"),
    ],
    summary="Computes both sides of two inequalities, one with two by two and one with three by three matrices, and "
            "compares them.")

Q_EG16 = video(
    vid="C3-V459",
    title="Example 16: two bracketings, one answer",
    concept="Verifying the associative law on three matrices",
    pages="54",
    objective="Compute both bracketings of a product of three matrices and compare them.",
    category=WORKED,
    scenes=[
        ("0:00-0:30",
         r"Find $A(BC)$ and $(AB)C$ for these three matrices and show that they are equal. Pause, write the orders and try.",
         r"$A = \begin{bmatrix}1 & 1 & -1\\2 & 0 & 3\\3 & -1 & 2\end{bmatrix}$, $B = \begin{bmatrix}1 & 3\\0 & 2\\-1 & 4\end{bmatrix}$, $C = \begin{bmatrix}1 & 2 & 3 & -4\\2 & 0 & -2 & 1\end{bmatrix}$"),
        ("0:30-1:20",
         r"Plan with orders first. $AB$ is three by two, and both final answers must be three by four. Now $AB$, row into column.",
         r"$AB = \begin{bmatrix}1 + 0 + 1 & 3 + 2 - 4\\2 + 0 - 3 & 6 + 0 + 12\\3 + 0 - 2 & 9 - 2 + 8\end{bmatrix} = \begin{bmatrix}2 & 1\\-1 & 18\\1 & 15\end{bmatrix}$"),
        ("1:20-2:20",
         r"Next multiply that result by $C$. Each place has two terms.",
         r"$(AB)C = \begin{bmatrix}2 + 2 & 4 + 0 & 6 - 2 & -8 + 1\\-1 + 36 & -2 + 0 & -3 - 36 & 4 + 18\\1 + 30 & 2 + 0 & 3 - 30 & -4 + 15\end{bmatrix} = \begin{bmatrix}4 & 4 & 4 & -7\\35 & -2 & -39 & 22\\31 & 2 & -27 & 11\end{bmatrix}$"),
        ("2:20-3:05",
         r"Now the other bracketing. This time $BC$ comes first, a three by four matrix.",
         r"$BC = \begin{bmatrix}1 + 6 & 2 + 0 & 3 - 6 & -4 + 3\\0 + 4 & 0 + 0 & 0 - 4 & 0 + 2\\-1 + 8 & -2 + 0 & -3 - 8 & 4 + 4\end{bmatrix} = \begin{bmatrix}7 & 2 & -3 & -1\\4 & 0 & -4 & 2\\7 & -2 & -11 & 8\end{bmatrix}$"),
        ("3:05-4:00",
         r"Multiply $A$ on the left of $BC$. We get the same twelve entries, so the two bracketings agree, as the associative law says.",
         r"$A(BC) = \begin{bmatrix}7 + 4 - 7 & 2 + 0 + 2 & -3 - 4 + 11 & -1 + 2 - 8\\14 + 0 + 21 & 4 + 0 - 6 & -6 + 0 - 33 & -2 + 0 + 24\\21 - 4 + 14 & 6 + 0 - 4 & -9 + 4 - 22 & -3 - 2 + 16\end{bmatrix} = \begin{bmatrix}4 & 4 & 4 & -7\\35 & -2 & -39 & 22\\31 & 2 & -27 & 11\end{bmatrix}$"),
    ],
    equations=[r"$(AB)C = A(BC) = \begin{bmatrix}4 & 4 & 4 & -7\\35 & -2 & -39 & 22\\31 & 2 & -27 & 11\end{bmatrix}$"],
    examples=["Example 16"],
    pauses=[
        ("0:25", r"Write the orders of $AB$, $BC$ and of the two final products, then compute.",
         r"$3 \times 2$, $3 \times 4$, and both final products $3 \times 4$"),
        ("2:20", r"$(AB)C$ is done. Find the first row of $BC$ before it appears.", r"$7$, $2$, $-3$, $-1$"),
    ],
    takeaway="Both bracketings give the same matrix, so we may choose the grouping that makes the arithmetic easier.",
    minutes=4,
    post_check=[
        (r"$P$ is $2 \times 2$, $Q$ is $2 \times 3$ and $R$ is $3 \times 1$. What is the order of $(PQ)R$?", r"$2 \times 1$"),
        (r"For $P = \begin{bmatrix}1 & 1\end{bmatrix}$, $Q = \begin{bmatrix}2 & 0\\1 & 3\end{bmatrix}$ and $R = \begin{bmatrix}1\\2\end{bmatrix}$, find $P(QR)$.", r"$\begin{bmatrix}9\end{bmatrix}$"),
    ],
    summary="Computes a product of three matrices in both bracketings and shows that the two results are the same.")

Q_EG17 = video(
    vid="C3-V460",
    title="Example 17: checking a distributive law",
    concept="Verifying that multiplication on the right distributes over a sum",
    pages="56",
    objective="Compute both sides of a distributive law and compare them.",
    category=WORKED,
    scenes=[
        ("0:00-0:30",
         r"Calculate $AC$, $BC$ and $(A + B)C$, and verify that the third is the sum of the first two. Pause and try.",
         r"$A = \begin{bmatrix}0 & 6 & 7\\-6 & 0 & 8\\7 & -8 & 0\end{bmatrix}$, $B = \begin{bmatrix}0 & 1 & 1\\1 & 0 & 2\\1 & 2 & 0\end{bmatrix}$, $C = \begin{bmatrix}2\\-2\\3\end{bmatrix}$"),
        ("0:30-1:40",
         r"For the left side add first, then multiply by $C$. Each answer is a column with three entries.",
         r"$A + B = \begin{bmatrix}0 & 7 & 8\\-5 & 0 & 10\\8 & -6 & 0\end{bmatrix}$; $(A + B)C = \begin{bmatrix}0 - 14 + 24\\-10 + 0 + 30\\16 + 12 + 0\end{bmatrix} = \begin{bmatrix}10\\20\\28\end{bmatrix}$"),
        ("1:40-2:30",
         r"Now the separate products. First $AC$.",
         r"$AC = \begin{bmatrix}0 - 12 + 21\\-12 + 0 + 24\\14 + 16 + 0\end{bmatrix} = \begin{bmatrix}9\\12\\30\end{bmatrix}$"),
        ("2:30-3:00",
         r"Then $BC$, with the same column $C$ kept on the right.",
         r"$BC = \begin{bmatrix}0 - 2 + 3\\2 + 0 + 6\\2 - 4 + 0\end{bmatrix} = \begin{bmatrix}1\\8\\-2\end{bmatrix}$"),
        ("3:00-3:30",
         r"Add the two columns. They give exactly the left side, which verifies the law for these matrices.",
         r"$\begin{bmatrix}9\\12\\30\end{bmatrix} + \begin{bmatrix}1\\8\\-2\end{bmatrix} = \begin{bmatrix}10\\20\\28\end{bmatrix} = (A + B)C$"),
    ],
    equations=[r"$(A + B)C = AC + BC = \begin{bmatrix}10\\20\\28\end{bmatrix}$"],
    examples=["Example 17"],
    pauses=[
        ("0:25", r"Find $(A + B)C$, $AC$ and $BC$.",
         r"$\begin{bmatrix}10\\20\\28\end{bmatrix}$, $\begin{bmatrix}9\\12\\30\end{bmatrix}$, $\begin{bmatrix}1\\8\\-2\end{bmatrix}$"),
        ("2:30", r"Find $BC$ yourself, then add it to $AC$.",
         r"$BC = \begin{bmatrix}1\\8\\-2\end{bmatrix}$ and $AC + BC = \begin{bmatrix}10\\20\\28\end{bmatrix}$"),
    ],
    takeaway="A common right factor can be shared over a sum, and computing both sides checks the arithmetic.",
    minutes=3.5,
    post_check=[
        (r"Find $\begin{bmatrix}1 & 0 & 2\\0 & 3 & 1\end{bmatrix}\begin{bmatrix}1\\1\\2\end{bmatrix}$.", r"$\begin{bmatrix}5\\5\end{bmatrix}$"),
        (r"If $PR = \begin{bmatrix}4\\1\end{bmatrix}$ and $QR = \begin{bmatrix}-1\\6\end{bmatrix}$, find $(P + Q)R$.", r"$\begin{bmatrix}3\\7\end{bmatrix}$"),
    ],
    summary="Computes both sides of a distributive law for two three by three matrices and a column, and shows that they agree.")

Q_EG18 = video(
    vid="C3-V461",
    title="Example 18: a matrix that satisfies a cubic equation",
    concept="Powers of a matrix and a matrix polynomial",
    pages="56",
    objective="Compute the powers of a matrix and show that a cubic expression in it is the zero matrix.",
    category=WORKED,
    scenes=[
        ("0:00-0:30",
         r"Show that $A^3 - 23A - 40I$ is the zero matrix for this $A$. Pause and plan your steps.",
         r"$A = \begin{bmatrix}1 & 2 & 3\\3 & -2 & 1\\4 & 2 & 1\end{bmatrix}$; show $A^3 - 23A - 40I = O$"),
        ("0:30-1:20",
         r"Start with the lowest power we need to build, $A^2$, which is $A$ times $A$.",
         r"$A^2 = \begin{bmatrix}19 & 4 & 8\\1 & 12 & 8\\14 & 6 & 15\end{bmatrix}$, first entry $1(1) + 2(3) + 3(4) = 19$"),
        ("1:20-2:20",
         r"Then $A^3$ is $A$ times $A^2$. We reuse the square instead of starting again.",
         r"$A^3 = A A^2 = \begin{bmatrix}63 & 46 & 69\\69 & -6 & 23\\92 & 46 & 63\end{bmatrix}$"),
        ("2:20-3:05",
         r"The other two terms are quick: scale $A$ by $-23$, and put $-40$ along the diagonal.",
         r"$-23A = \begin{bmatrix}-23 & -46 & -69\\-69 & 46 & -23\\-92 & -46 & -23\end{bmatrix}$, $-40I = \begin{bmatrix}-40 & 0 & 0\\0 & -40 & 0\\0 & 0 & -40\end{bmatrix}$"),
        ("3:05-4:00",
         r"Add the three matrices place by place. Every place gives zero, which is what we had to show.",
         r"$A^3 - 23A - 40I = \begin{bmatrix}63 - 23 - 40 & 46 - 46 + 0 & 69 - 69 + 0\\69 - 69 + 0 & -6 + 46 - 40 & 23 - 23 + 0\\92 - 92 + 0 & 46 - 46 + 0 & 63 - 23 - 40\end{bmatrix} = \begin{bmatrix}0 & 0 & 0\\0 & 0 & 0\\0 & 0 & 0\end{bmatrix}$"),
    ],
    equations=[r"$A^2 = \begin{bmatrix}19 & 4 & 8\\1 & 12 & 8\\14 & 6 & 15\end{bmatrix}$", r"$A^3 - 23A - 40I = O$"],
    examples=["Example 18"],
    pauses=[
        ("0:25", "Which matrices do you need, and in what order will you find them?",
         r"$A^2$, then $A^3 = A A^2$, then $-23A$ and $-40I$, then their sum"),
        ("2:20", r"$A^3$ is ready. Write $-23A$ and $-40I$ and add all three.", r"Every entry of the sum is $0$"),
    ],
    takeaway="Build powers one at a time, give the constant term the identity matrix, and combine place by place.",
    minutes=4,
    post_check=[
        (r"For $A = \begin{bmatrix}1 & 1\\1 & 0\end{bmatrix}$ find $A^2 - A - I$.", r"$\begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$"),
        (r"For $A = \begin{bmatrix}0 & 1\\1 & 0\end{bmatrix}$ find $A^3$.", r"$\begin{bmatrix}0 & 1\\1 & 0\end{bmatrix}$"),
    ],
    summary="Finds the square and cube of a three by three matrix and shows that the required cubic expression is the zero matrix.")

Q_Q13 = video(
    vid="C3-V462",
    title="Exercise 3.2 Question 13: multiplying rotation type matrices",
    concept="A product identity proved with compound angle formulae",
    pages="60",
    objective="Prove a matrix identity by computing the product and simplifying each entry.",
    category=WORKED,
    scenes=[
        ("0:00-0:30",
         r"Here is $F(x)$. Show that $F(x)$ times $F(y)$ equals $F(x + y)$. Pause and try.",
         r"$F(x) = \begin{bmatrix}\cos x & -\sin x & 0\\\sin x & \cos x & 0\\0 & 0 & 1\end{bmatrix}$; show $F(x)F(y) = F(x + y)$"),
        ("0:30-1:00",
         r"Write $F(y)$ by putting $y$ in place of $x$, and keep $F(x)$ on the left.",
         r"$\begin{bmatrix}\cos x & -\sin x & 0\\\sin x & \cos x & 0\\0 & 0 & 1\end{bmatrix}\begin{bmatrix}\cos y & -\sin y & 0\\\sin y & \cos y & 0\\0 & 0 & 1\end{bmatrix}$"),
        ("1:00-2:30",
         r"Multiply row by column. The four upper left places each have two surviving terms. The third row and third column contribute only zeros, except for a one in the corner.",
         r"$= \begin{bmatrix}\cos x\cos y - \sin x\sin y & -\cos x\sin y - \sin x\cos y & 0\\\sin x\cos y + \cos x\sin y & -\sin x\sin y + \cos x\cos y & 0\\0 & 0 & 1\end{bmatrix}$"),
        ("2:30-3:10",
         r"These are exactly the compound angle formulae. In the upper middle place a common minus sign comes out first.",
         r"$\cos(x + y) = \cos x\cos y - \sin x\sin y$, $\sin(x + y) = \sin x\cos y + \cos x\sin y$"),
        ("3:10-3:30",
         r"The product has the same form as $F$, with the angle $x + y$. That proves the identity.",
         r"$F(x)F(y) = \begin{bmatrix}\cos(x + y) & -\sin(x + y) & 0\\\sin(x + y) & \cos(x + y) & 0\\0 & 0 & 1\end{bmatrix} = F(x + y)$"),
    ],
    equations=[r"$F(x)F(y) = F(x + y)$"],
    examples=["Exercise 3.2 Q13"],
    pauses=[
        ("0:25", r"Write $F(y)$ and try to compute $F(x)F(y)$.", r"A matrix of the same form as $F$, with angle $x + y$"),
        ("2:30", "Which two formulae turn these entries into a single angle?",
         r"The formulae for $\cos(x + y)$ and $\sin(x + y)$"),
    ],
    takeaway="Compute the product fully first, then recognise the compound angle formulae in its entries.",
    minutes=3.5,
    post_check=[
        (r"Using $F(x)F(y) = F(x + y)$, write $F(x)F(x)$ as a single value of $F$.", r"$F(2x)$"),
        (r"Which matrix is $F(0)$?", r"The identity matrix of order $3$"),
    ],
    summary="Multiplies two rotation type matrices and uses the compound angle formulae to recognise the product.")

Q_Q15 = video(
    vid="C3-V463",
    title="Exercise 3.2 Question 15: evaluating a matrix quadratic",
    concept="Evaluating a matrix polynomial",
    pages="60",
    objective="Evaluate a quadratic expression in a three by three matrix.",
    category=WORKED,
    scenes=[
        ("0:00-0:30",
         r"Find $A^2 - 5A + 6I$ for this matrix. Pause and work it out.",
         r"$A = \begin{bmatrix}2 & 0 & 1\\2 & 1 & 3\\1 & -1 & 0\end{bmatrix}$; find $A^2 - 5A + 6I$"),
        ("0:30-1:40",
         r"The square is a product, so each place takes a row of $A$ and a column of $A$.",
         r"$A^2 = \begin{bmatrix}4 + 0 + 1 & 0 + 0 - 1 & 2 + 0 + 0\\4 + 2 + 3 & 0 + 1 - 3 & 2 + 3 + 0\\2 - 2 + 0 & 0 - 1 + 0 & 1 - 3 + 0\end{bmatrix} = \begin{bmatrix}5 & -1 & 2\\9 & -2 & 5\\0 & -1 & -2\end{bmatrix}$"),
        ("1:40-2:15",
         r"Next the other two terms. The six goes with the identity, so it appears only on the diagonal.",
         r"$5A = \begin{bmatrix}10 & 0 & 5\\10 & 5 & 15\\5 & -5 & 0\end{bmatrix}$, $6I = \begin{bmatrix}6 & 0 & 0\\0 & 6 & 0\\0 & 0 & 6\end{bmatrix}$"),
        ("2:15-3:30",
         r"Now combine place by place: from $A^2$ subtract $5A$, then add $6I$.",
         r"$\begin{bmatrix}5 - 10 + 6 & -1 - 0 + 0 & 2 - 5 + 0\\9 - 10 + 0 & -2 - 5 + 6 & 5 - 15 + 0\\0 - 5 + 0 & -1 + 5 + 0 & -2 - 0 + 6\end{bmatrix} = \begin{bmatrix}1 & -1 & -3\\-1 & -1 & -10\\-5 & 4 & 4\end{bmatrix}$"),
    ],
    equations=[r"$A^2 - 5A + 6I = \begin{bmatrix}1 & -1 & -3\\-1 & -1 & -10\\-5 & 4 & 4\end{bmatrix}$"],
    examples=["Exercise 3.2 Q15"],
    pauses=[
        ("0:25", r"Find $A^2$, $5A$ and $6I$, then combine them.", r"$\begin{bmatrix}1 & -1 & -3\\-1 & -1 & -10\\-5 & 4 & 4\end{bmatrix}$"),
        ("2:15", r"You have $A^2$, $5A$ and $6I$. Combine them yourself.", r"$\begin{bmatrix}1 & -1 & -3\\-1 & -1 & -10\\-5 & 4 & 4\end{bmatrix}$"),
    ],
    takeaway="Find the square as a true product, put the constant on the diagonal and watch the signs while combining.",
    minutes=3.5,
    post_check=[
        (r"For $A = \begin{bmatrix}1 & 0\\0 & 2\end{bmatrix}$ find $A^2 - 3A + 2I$.", r"$\begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$"),
        (r"For $A = \begin{bmatrix}1 & 1\\0 & 1\end{bmatrix}$ find $A^2 - 2A$.", r"$\begin{bmatrix}-1 & 0\\0 & -1\end{bmatrix}$"),
    ],
    summary="Finds the square of a three by three matrix and combines it with multiples of the matrix and the identity.")

Q_Q16 = video(
    vid="C3-V464",
    title="Exercise 3.2 Question 16: proving a cubic matrix equation",
    concept="Proving that a matrix polynomial is the zero matrix",
    pages="60",
    objective="Prove a cubic matrix equation by computing powers and combining the terms.",
    category=WORKED,
    scenes=[
        ("0:00-0:30",
         r"Prove that $A^3 - 6A^2 + 7A + 2I = 0$. The zero here means the zero matrix of order three. Pause and try.",
         r"$A = \begin{bmatrix}1 & 0 & 2\\0 & 2 & 1\\2 & 0 & 3\end{bmatrix}$; prove $A^3 - 6A^2 + 7A + 2I = O$"),
        ("0:30-1:15",
         r"First the square. The zeros in $A$ save some work.",
         r"$A^2 = \begin{bmatrix}5 & 0 & 8\\2 & 4 & 5\\8 & 0 & 13\end{bmatrix}$"),
        ("1:15-2:05",
         r"Then the cube, as $A^2$ times $A$.",
         r"$A^3 = A^2 A = \begin{bmatrix}21 & 0 & 34\\12 & 8 & 23\\34 & 0 & 55\end{bmatrix}$"),
        ("2:05-2:45",
         r"Group the four terms in two pairs. This keeps the arithmetic small. First the pair with the two powers.",
         r"$6A^2 = \begin{bmatrix}30 & 0 & 48\\12 & 24 & 30\\48 & 0 & 78\end{bmatrix}$, $A^3 - 6A^2 = \begin{bmatrix}-9 & 0 & -14\\0 & -16 & -7\\-14 & 0 & -23\end{bmatrix}$"),
        ("2:45-3:25",
         r"Now the second pair.",
         r"$7A + 2I = \begin{bmatrix}9 & 0 & 14\\0 & 16 & 7\\14 & 0 & 23\end{bmatrix}$"),
        ("3:25-4:00",
         r"The two pairs are negatives of each other, entry for entry. So their sum is the zero matrix, and the equation is proved.",
         r"$\begin{bmatrix}-9 & 0 & -14\\0 & -16 & -7\\-14 & 0 & -23\end{bmatrix} + \begin{bmatrix}9 & 0 & 14\\0 & 16 & 7\\14 & 0 & 23\end{bmatrix} = \begin{bmatrix}0 & 0 & 0\\0 & 0 & 0\\0 & 0 & 0\end{bmatrix}$"),
    ],
    equations=[r"$A^3 - 6A^2 + 7A + 2I = O$"],
    examples=["Exercise 3.2 Q16"],
    pauses=[
        ("0:25", r"Find $A^2$ and $A^3$, then combine the four terms.", r"The result is the zero matrix"),
        ("2:45", r"You have $A^3 - 6A^2$. Find $7A + 2I$ and compare the two.",
         r"$7A + 2I = \begin{bmatrix}9 & 0 & 14\\0 & 16 & 7\\14 & 0 & 23\end{bmatrix}$, the negative of $A^3 - 6A^2$"),
    ],
    takeaway="Compute the powers once, then group the terms so that the cancellation is easy to see.",
    minutes=4,
    post_check=[
        (r"For $A = \begin{bmatrix}2 & 0\\0 & 1\end{bmatrix}$ find $A^3$.", r"$\begin{bmatrix}8 & 0\\0 & 1\end{bmatrix}$"),
        (r"What does the $0$ on the right of $A^3 - 6A^2 + 7A + 2I = 0$ stand for, when $A$ has order $3$?", r"The zero matrix of order $3$"),
    ],
    summary="Computes the square and cube of a matrix and shows that two groups of terms cancel to give the zero matrix.")

Q_Q17 = video(
    vid="C3-V465",
    title="Exercise 3.2 Question 17: finding the number k",
    concept="Using equality of matrices to find an unknown scalar",
    pages="60",
    objective="Find an unknown scalar in a matrix equation by comparing corresponding entries.",
    category=WORKED,
    scenes=[
        ("0:00-0:30",
         r"For this $A$ and the identity $I$, find $k$ so that $A^2 = kA - 2I$. Pause and try.",
         r"$A = \begin{bmatrix}3 & -2\\4 & -2\end{bmatrix}$, $I = \begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$; $A^2 = kA - 2I$"),
        ("0:30-1:15",
         r"Work out the two sides separately. The left side is a product.",
         r"$A^2 = \begin{bmatrix}9 - 8 & -6 + 4\\12 - 8 & -8 + 4\end{bmatrix} = \begin{bmatrix}1 & -2\\4 & -4\end{bmatrix}$"),
        ("1:15-1:55",
         r"The right side scales every entry of $A$ by $k$, but $2I$ changes only the diagonal.",
         r"$kA - 2I = \begin{bmatrix}3k - 2 & -2k\\4k & -2k - 2\end{bmatrix}$"),
        ("1:55-2:35",
         r"Equal matrices have equal corresponding entries. That gives four equations, and the same $k$ must satisfy all of them.",
         r"$3k - 2 = 1$, $-2k = -2$, $4k = 4$, $-2k - 2 = -4$"),
        ("2:35-3:00",
         r"Each equation gives $k = 1$. Checking all four matters, because one disagreement would mean that no such number exists.",
         r"$k = 1$"),
    ],
    equations=[r"$A^2 = \begin{bmatrix}1 & -2\\4 & -4\end{bmatrix}$", r"$k = 1$"],
    examples=["Exercise 3.2 Q17"],
    pauses=[
        ("0:25", r"Find $k$ in your notebook.", r"$k = 1$"),
        ("1:55", "Write the four equations from equal entries and solve them.", r"Each gives $k = 1$"),
    ],
    takeaway="Compute both sides as single matrices, then compare every pair of entries.",
    minutes=3,
    post_check=[
        (r"For $A = \begin{bmatrix}1 & 1\\0 & 1\end{bmatrix}$ find $k$ with $A^2 = kA - I$.", r"$k = 2$"),
        (r"Find $k$ if $\begin{bmatrix}2k & 4\\0 & k + 3\end{bmatrix} = \begin{bmatrix}10 & 4\\0 & 8\end{bmatrix}$.", r"$k = 5$"),
    ],
    summary="Computes the square of a matrix, writes the other side with an unknown number and solves by comparing entries.")

Q_EG19 = video(
    vid="C3-V466",
    title="Example 19: campaign costs in two cities",
    concept="Modelling total cost as a product of contacts and cost per contact",
    pages="57",
    objective="Model total costs with a matrix product and convert the result to rupees.",
    category=WORKED,
    scenes=[
        ("0:00-0:35",
         r"A political group pays for telephone calls, house calls and letters. The costs in paise are in $A$, and the contacts in cities $X$ and $Y$ are in $B$. Find the total spent in each city. Pause and try.",
         r"$A = \begin{bmatrix}40\\100\\50\end{bmatrix}$ (Telephone, Housecall, Letter), $B = \begin{bmatrix}1000 & 500 & 5000\\3000 & 1000 & 10000\end{bmatrix}$ (rows $X$, $Y$)"),
        ("0:35-1:15",
         r"Which order of factors? $B$ is cities by type of contact, and $A$ is type of contact by cost. The shared label is the type, so we form $BA$.",
         r"$(2 \times 3)(3 \times 1) \to 2 \times 1$: cities by total cost"),
        ("1:15-2:15",
         r"Each row of $B$ meets the cost column: number of contacts times cost, added over the three types.",
         r"$BA = \begin{bmatrix}40000 + 50000 + 250000\\120000 + 100000 + 500000\end{bmatrix} = \begin{bmatrix}340000\\720000\end{bmatrix}$"),
        ("2:15-3:00",
         r"Look at the unit. These totals are in paise, and a hundred paise make a rupee. So city $X$ costs ₹$3400$ and city $Y$ costs ₹$7200$.",
         r"$340000 \div 100 = 3400$, $720000 \div 100 = 7200$ rupees"),
    ],
    equations=[r"$BA = \begin{bmatrix}340000\\720000\end{bmatrix}$ paise"],
    examples=["Example 19"],
    pauses=[("0:30", "Decide the order of the factors, compute, and give the answer in rupees.",
             r"₹$3400$ in city $X$ and ₹$7200$ in city $Y$")],
    takeaway="Put the shared label next to itself in the two factors, and convert the units before you answer.",
    minutes=3,
    post_check=[
        (r"A telephone call costs $60$ paise. How many rupees do $2000$ calls cost?", r"₹$1200$"),
        (r"Contacts form a $4 \times 3$ matrix (cities by type) and costs a $3 \times 1$ matrix. What is the order of the matrix of total costs?", r"$4 \times 1$"),
    ],
    summary="Chooses the correct order of two data matrices, multiplies them to get the cost in each city and converts "
            "paise to rupees.")

Q_Q20 = video(
    vid="C3-V467",
    title="Exercise 3.2 Question 20: the school bookshop",
    concept="A total value as a row matrix times a column matrix",
    pages="61",
    objective="Find a total value using a product of a row of quantities and a column of prices.",
    category=WORKED,
    scenes=[
        ("0:00-0:30",
         r"A school bookshop has $10$ dozen chemistry books, $8$ dozen physics books and $10$ dozen economics books, selling at ₹$80$, ₹$60$ and ₹$40$ each. Find the total amount using matrices. Pause and try.",
         "Chemistry, physics, economics: dozens and price per book"),
        ("0:30-1:05",
         r"The prices are for one book, so change dozens into numbers of books first.",
         r"$10 \times 12 = 120$, $8 \times 12 = 96$, $10 \times 12 = 120$"),
        ("1:05-1:40",
         r"Put the quantities in a row and the prices in a column, with the subjects in the same order, so that each quantity meets its own price.",
         r"$Q = \begin{bmatrix}120 & 96 & 120\end{bmatrix}$, $S = \begin{bmatrix}80\\60\\40\end{bmatrix}$"),
        ("1:40-2:30",
         r"A one by three matrix times a three by one matrix is a single entry, the total. The bookshop receives ₹$20160$.",
         r"$QS = \begin{bmatrix}9600 + 5760 + 4800\end{bmatrix} = \begin{bmatrix}20160\end{bmatrix}$"),
    ],
    equations=[r"$QS = \begin{bmatrix}20160\end{bmatrix}$"],
    examples=["Exercise 3.2 Q20"],
    pauses=[("0:25", "Set up a row and a column and find the total amount.", r"₹$20160$")],
    takeaway="Match units first, then multiply a row of quantities by a column of prices in the same order.",
    minutes=2.5,
    post_check=[
        (r"Find the total for $2$ dozen notebooks at ₹$30$ each and $5$ dozen pens at ₹$10$ each.", r"₹$1320$"),
        (r"Quantities are written as a $3 \times 1$ column and prices as a $1 \times 3$ row. What is the order of quantities times prices?", r"$3 \times 3$"),
    ],
    summary="Converts dozens to numbers of books and finds the total value as a row of quantities times a column of prices.")


# ====================================================================================== re-scoped question videos
# The older videos of Exercise 3.2 questions 18, 19 and 21 did not open by posing the question for the student to
# try, and some showed results before the last pause.
_ROT = r"\begin{bmatrix}\cos \alpha & -\sin \alpha\\\sin \alpha & \cos \alpha\end{bmatrix}"
_HALF = r"\begin{bmatrix}0 & -\tan\left(\frac{\alpha}{2}\right)\\\tan\left(\frac{\alpha}{2}\right) & 0\end{bmatrix}"

V404R = video(
    vid="C3-V404",
    title="The half angle matrix identity",
    concept="Proving a matrix identity with half angle formulae",
    pages="60",
    objective="Prove a matrix identity by simplifying one side entry by entry with trigonometric formulae.",
    category=WORKED,
    scenes=[
        ("0:00-0:35",
         r"Here is a matrix $A$ built from $\tan\left(\frac{\alpha}{2}\right)$, and $I$ is the identity of order two. Show that $I + A$ equals $I - A$ times the matrix of $\cos \alpha$ and $\sin \alpha$. Pause and try it first.",
         r"$A = " + _HALF + r"$; show $I + A = (I - A)" + _ROT + r"$"),
        ("0:35-1:25",
         r"Call $\tan\left(\frac{\alpha}{2}\right)$ simply $t$, so that the entries are easy to handle. Then write $I + A$ and $I - A$. The half angle formulae express $\cos \alpha$ and $\sin \alpha$ through the same $t$.",
         r"$t = \tan\left(\frac{\alpha}{2}\right)$, $I + A = \begin{bmatrix}1 & -t\\t & 1\end{bmatrix}$; after the pause $I - A = \begin{bmatrix}1 & t\\-t & 1\end{bmatrix}$, $\cos \alpha = \frac{1 - t^2}{1 + t^2}$, $\sin \alpha = \frac{2t}{1 + t^2}$"),
        ("1:25-2:10",
         r"The right side is the longer one, so we simplify it. Multiply row by column, keeping $\cos \alpha$ and $\sin \alpha$ for the moment.",
         r"$(I - A)" + _ROT + r" = \begin{bmatrix}\cos \alpha + t \sin \alpha & -\sin \alpha + t \cos \alpha\\\sin \alpha - t \cos \alpha & t \sin \alpha + \cos \alpha\end{bmatrix}$"),
        ("2:10-3:30",
         r"Now substitute, one entry at a time, over the common denominator $1 + t^2$. In the two entries off the diagonal, a factor $1 + t^2$ appears on top and cancels.",
         r"After the pause: $(1,1)$: $\frac{1 - t^2 + 2t^2}{1 + t^2} = 1$, and $(2,2)$ is the same; $(1,2)$: $\frac{-2t + t - t^3}{1 + t^2} = -t$; $(2,1)$: $\frac{2t - t + t^3}{1 + t^2} = t$"),
        ("3:30-4:00",
         r"The product we started with on the right is exactly $I + A$. So the identity is proved wherever $\tan\left(\frac{\alpha}{2}\right)$ is defined.",
         r"$(I - A)" + _ROT + r" = \begin{bmatrix}1 & -t\\t & 1\end{bmatrix} = I + A$"),
    ],
    equations=[r"$\cos \alpha = \frac{1 - t^2}{1 + t^2}$ with $t = \tan\left(\frac{\alpha}{2}\right)$",
               r"$\sin \alpha = \frac{2t}{1 + t^2}$ with $t = \tan\left(\frac{\alpha}{2}\right)$"],
    examples=["Exercise 3.2 Q18"],
    pauses=[
        ("0:30", r"Write $I + A$ and $I - A$ and plan which side you will simplify.",
         r"With $t = \tan\left(\frac{\alpha}{2}\right)$: $I + A = \begin{bmatrix}1 & -t\\t & 1\end{bmatrix}$, $I - A = \begin{bmatrix}1 & t\\-t & 1\end{bmatrix}$; simplify the right side"),
        ("2:15", r"Substitute for $\cos \alpha$ and $\sin \alpha$ and simplify the entry $\cos \alpha + t \sin \alpha$.",
         r"$\frac{1 - t^2 + 2t^2}{1 + t^2} = 1$"),
    ],
    takeaway=r"Write $\tan\left(\frac{\alpha}{2}\right)$ as one letter, then simplify the product one entry at a time.",
    minutes=4,
    post_check=[
        (r"Express $\cos \alpha$ using $t = \tan\left(\frac{\alpha}{2}\right)$.", r"$\frac{1 - t^2}{1 + t^2}$"),
        (r"If $t = \frac{1}{2}$ in these two formulae, what are $\cos \alpha$ and $\sin \alpha$?", r"$\frac{3}{5}$ and $\frac{4}{5}$"),
    ],
    summary="Poses the identity, writes the half angle tangent as a single letter, multiplies the two matrices on the "
            "right side and simplifies each of the four entries.")

V405R = video(
    vid="C3-V405",
    title="Splitting an investment with a matrix product",
    concept="Modelling a two bond investment as a row matrix times a column matrix",
    pages="60",
    objective="Set up a matrix equation for a divided investment and solve it.",
    category=WORKED,
    scenes=[
        ("0:00-0:35",
         r"A trust fund has ₹$30000$ to invest in two bonds. The first pays $5$ per cent interest a year and the second $7$ per cent. Using matrices, how should the money be divided to earn (a) ₹$1800$, (b) ₹$2000$ in a year? Pause and set it up first.",
         r"Total ₹$30000$; rates $5$% and $7$%; targets (a) ₹$1800$ (b) ₹$2000$"),
        ("0:35-1:15",
         r"Only one amount is really unknown. Call the money in the first bond $x$. The rest must go into the second. Write the two amounts as a row.",
         r"After the pause: $\begin{bmatrix}x & 30000 - x\end{bmatrix}$"),
        ("1:15-2:00",
         r"The rates go in a column, in the same order as the amounts, so that each amount meets its own rate. A one by two times two by one product is a single entry: the interest for the year.",
         r"$\begin{bmatrix}x & 30000 - x\end{bmatrix}\begin{bmatrix}\frac{5}{100}\\\frac{7}{100}\end{bmatrix} = \begin{bmatrix}2100 - \frac{2x}{100}\end{bmatrix}$"),
        ("2:00-2:40",
         r"For part (a) this one entry must equal the target. Solve the linear equation. The money in the second bond is what remains.",
         r"After the pause: $2100 - \frac{2x}{100} = 1800$, so $x = 15000$: ₹$15000$ in each bond"),
        ("2:40-3:30",
         r"Part (b) changes only the right hand side. Solve it, then check in the original rates. A higher target needs more money in the bond that pays more.",
         r"After the pause: $2100 - \frac{2x}{100} = 2000$, so $x = 5000$: ₹$5000$ in the first bond, ₹$25000$ in the second; check $250 + 1750 = 2000$"),
    ],
    equations=[r"$\begin{bmatrix}x & 30000 - x\end{bmatrix}\begin{bmatrix}\frac{5}{100}\\\frac{7}{100}\end{bmatrix} = \begin{bmatrix}2100 - \frac{2x}{100}\end{bmatrix}$"],
    examples=["Exercise 3.2 Q19"],
    pauses=[
        ("0:30", r"If ₹$x$ goes into the first bond, write the amounts as a row matrix and the rates as a column matrix.",
         r"$\begin{bmatrix}x & 30000 - x\end{bmatrix}$ and $\begin{bmatrix}\frac{5}{100}\\\frac{7}{100}\end{bmatrix}$"),
        ("2:05", r"Set the interest equal to ₹$1800$ and find $x$.", r"$x = 15000$, so ₹$15000$ in each bond"),
        ("2:45", r"Now solve part (b), where the interest must be ₹$2000$.",
         r"₹$5000$ in the first bond and ₹$25000$ in the second"),
    ],
    takeaway="Amounts in a row times rates in a column give the total interest, which makes one linear equation.",
    minutes=3.5,
    post_check=[
        (r"₹$10000$ is split as $\begin{bmatrix}4000 & 6000\end{bmatrix}$ between rates of $5$% and $7$%. What is the interest for a year?", r"₹$620$"),
        (r"All of ₹$30000$ is put in the $7$% bond. What is the interest for a year?", r"₹$2100$"),
    ],
    summary="Poses the investment problem, models it as a row of amounts times a column of rates, and solves it for the "
            "two interest targets one after the other.")

V406R = video(
    vid="C3-V406",
    title="Reading orders: when is PY + WY defined",
    concept="Conditions on the orders of matrices in an expression with products and a sum",
    pages="61",
    objective="Find the conditions on unknown orders that make a matrix expression defined.",
    category=WORKED,
    scenes=[
        ("0:00-0:35",
         r"$X$, $Y$, $Z$, $W$ and $P$ have orders $2 \times n$, $3 \times k$, $2 \times p$, $n \times 3$ and $p \times k$. Which restriction on $n$, $k$ and $p$ makes $PY + WY$ defined? Pause and choose an option.",
         r"$PY + WY$ defined: (A) $k = 3$, $p = n$ (B) $k$ is arbitrary, $p = 2$ (C) $p$ is arbitrary, $k = 3$ (D) $k = 2$, $p = 3$"),
        ("0:35-1:10",
         r"Only three of the five matrices appear. Write each of them with its order underneath before deciding anything.",
         r"$P: p \times k$, $Y: 3 \times k$, $W: n \times 3$"),
        ("1:10-1:55",
         r"Take one product at a time. For $PY$, the columns of $P$ must equal the rows of $Y$. This also fixes the order of $PY$.",
         r"$(p \times k)(3 \times k)$; after the pause $k = 3$, so $PY$ is $p \times 3$"),
        ("1:55-2:20",
         r"In $WY$ the inner numbers are three and three, so it always exists. Its outer numbers give its order, and we already know $k$.",
         r"$(n \times 3)(3 \times k) \to n \times k = n \times 3$"),
        ("2:20-3:00",
         r"A sum needs identical orders. Compare the two orders place by place, then match your result with the options.",
         r"$p \times 3$ beside $n \times 3$; after the pause $p = n$, with $k = 3$: option (A)"),
    ],
    equations=[r"$(p \times k)(3 \times k)$ is defined only if $k = 3$", r"A sum needs both terms of the same order"],
    examples=["Exercise 3.2 Q21"],
    pauses=[
        ("0:30", r"Write the orders of $P$, $Y$ and $W$ and choose an option.", r"(A) $k = 3$, $p = n$"),
        ("1:15", r"What must be true for $PY$ to exist, and what is its order then?", r"$k = 3$, and $PY$ is $p \times 3$"),
        ("2:25", r"$PY$ is $p \times 3$ and $WY$ is $n \times 3$. What must be true for their sum to exist?", r"$p = n$"),
    ],
    takeaway="Handle each product by its inner numbers first, then match the full orders for the sum.",
    minutes=3,
    post_check=[
        (r"$M$ is $2 \times a$ and $N$ is $5 \times 3$. For which $a$ is $MN$ defined?", r"$a = 5$"),
        (r"$R$ is $4 \times b$ and $S$ is $c \times 2$. When can $R + S$ be formed?", r"When $c = 4$ and $b = 2$"),
    ],
    summary="Poses the question, then works through the orders of two products and their sum, one condition at a time, "
            "to choose the correct restriction on the unknown letters.")


# ====================================================================================== overlay
_NONE = ("none", "none", "LATEX_ARITHMETIC: matrices and their working are typeset as text")
_ORDERS = ("none", "none", "TEXT_SUFFICIENT: only the orders of matrices are needed")
_ALGEBRA = ("none", "none", "LATEX_ARITHMETIC: matrix algebra typeset as text")
_DATA = ("none", "none", "LATEX_TABLE: the data are plain tables typeset as matrices")

MEDIA = dict(
    cards={
        "A Shopping Bill Becomes a Product": dict(image=I_SHOP, video=V421),
        "Which Products Exist: Matching the Orders": dict(image=I_ORDERS, video=V422),
        "The Definition of the Product AB": dict(image=I_DEFINITION),
        "Row Times Column, Not Entry by Entry": dict(image=I_NOT_ENTRYWISE, video=V423),
        "When Are Both AB and BA Defined?": dict(image=I_BOTH, video=V424),
        "Matrix Multiplication Is Not Commutative": dict(image=I_NONCOMMUTE),
        "A Zero Product Without a Zero Factor": dict(image=I_ZERO, video=V425),
        "The Associative Law": dict(image=I_ASSOC),
        "The Two Distributive Laws": dict(image=I_DISTRIB, video=V426),
        "The Identity Matrix and Powers of a Square Matrix": dict(image=I_IDENTITY, video=V427),
        "Setting Up a Product from Real Data": dict(image=I_MODEL, video=V428),
        "What to Carry Forward from Multiplication": dict(image=I_LOOK_BACK, video=V429),
    },
    questions={
        "eg12": dict(video=Q_EG12),
        "eg13": dict(video=Q_EG13),
        "eg14": dict(video=Q_EG14),
        "eg15": dict(video=Q_EG15),
        "eg16": dict(video=Q_EG16),
        "eg17": dict(video=Q_EG17),
        "eg18": dict(video=Q_EG18),
        "eg19": dict(video=Q_EG19),
        "ex3.2.q1": dict(video=Q_Q1),
        "ex3.2.q3": dict(video=Q_Q3),
        "ex3.2.q13": dict(video=Q_Q13),
        "ex3.2.q14": dict(video=Q_Q14),
        "ex3.2.q15": dict(video=Q_Q15),
        "ex3.2.q16": dict(video=Q_Q16),
        "ex3.2.q17": dict(video=Q_Q17),
        "ex3.2.q20": dict(video=Q_Q20),
        "ex3.2.q22": dict(video=Q_Q22),
    },
    diagrams={
        "eg12": _NONE, "eg13": _NONE, "eg14": _NONE, "eg15": _NONE, "eg16": _NONE, "eg17": _NONE,
        "eg18": _ALGEBRA, "eg19": _DATA,
        "ex3.2.q1": _NONE, "ex3.2.q3": _NONE, "ex3.2.q13": _ALGEBRA, "ex3.2.q14": _NONE, "ex3.2.q15": _NONE,
        "ex3.2.q16": _ALGEBRA, "ex3.2.q17": _ALGEBRA, "ex3.2.q18": _ALGEBRA,
        "ex3.2.q19": ("none", "none", "TEXT_SUFFICIENT: amounts and rates are stated in words"),
        "ex3.2.q20": ("none", "none", "TEXT_SUFFICIENT: quantities and prices are stated in words"),
        "ex3.2.q21": _ORDERS, "ex3.2.q22": _ORDERS,
        "m4.mcq1": _ORDERS, "m4.mcq2": _NONE, "m4.mcq3": _ALGEBRA, "m4.ar": _ALGEBRA, "m4.case": _DATA,
        "m4.hots": _ALGEBRA, "m4.hots2": _ALGEBRA,
        "m4.exit1": _NONE, "m4.exit2": _ORDERS, "m4.exit3": _NONE,
    },
    replace_videos={"C3-V401": V401R, "C3-V402": V402R, "C3-V403": V403R,
                    "C3-V404": V404R, "C3-V405": V405R, "C3-V406": V406R},
)
