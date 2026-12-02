# -*- coding: utf-8 -*-
"""M1: Matrices and Their Order (3.1, 3.2, 3.2.1, pages 34 to 38)."""
from dsl import module, topic, qtopic, concept, q, video, tool15, diagram

# ------------------------------------------------------------------ videos
V101 = video(
    vid="C3-V101", title="Why Matrices?", concept="Chapter motivation: one object that holds a whole table",
    pages="34 to 35",
    objective="Describe situations in which many numbers must be stored and changed together.",
    category="Chapter introduction and mathematical motivation",
    scenes=[
        ("0:00-1:00", "A photo is brightened with one tap. Behind that tap, a very large table of numbers changes. How can one line of mathematics change a whole table?",
         r"A picture zooms into a $2 \times 2$ patch of brightness values $40, 90, 120, 200$; each value goes up by $20$ to $60, 110, 140, 220$."),
        ("1:00-2:00", "Radha, Fauzia and Simran own notebooks and pens. Three sentences carry six facts. Watch the facts settle into a rectangle where position tells us who and what.",
         r"The three sentences slide into the block $\begin{bmatrix}15 & 6\\10 & 2\\13 & 5\end{bmatrix}$ with names beside the rows and items above the columns."),
        ("2:00-3:00", "The idea grew from the wish to solve systems of linear equations compactly. Lift the coefficients out of two equations and keep them together.",
         r"$2x + y = 7$ and $x - y = 2$; the coefficients move into $\begin{bmatrix}2 & 1\\1 & -1\end{bmatrix}$."),
        ("3:00-4:10", "The same tool runs spreadsheets used for budgets, sales projections, cost estimates and experiment results. It can magnify, rotate and reflect a figure. It is used in cryptography, genetics, economics, sociology, psychology and industrial management.",
         "A spreadsheet grid; a triangle that is magnified, then rotated, then reflected; a lock and key sketch for secret codes."),
        ("4:10-5:00", "In this chapter we name the shape of a table, sort tables into types, add them, scale them, multiply them and, for some of them, undo a multiplication. One surprise waits: the order of two factors will matter.",
         "A road map of six stations: order, types and equality, addition and scalars, multiplication, transpose and symmetry, inverse."),
    ],
    equations=[r"$\begin{bmatrix}15 & 6\\10 & 2\\13 & 5\end{bmatrix}$",
               r"$2x + y = 7$, $x - y = 2$ and the coefficient block $\begin{bmatrix}2 & 1\\1 & -1\end{bmatrix}$",
               "A triangle shown before and after magnification, rotation and reflection"],
    examples=["none: concept only"],
    pauses=[
        ("1:40", "A fourth friend joins and erasers are counted as a third item. How many numbers must the rectangle hold?",
         r"$4 \times 3 = 12$ numbers."),
        ("3:30", r"A grey photo is $4$ pixels wide and $3$ pixels tall, with one brightness number per pixel. How many numbers describe it?",
         r"$12$"),
    ],
    takeaway="A rectangular arrangement lets us store, read and change many numbers as one object.",
    minutes=5,
    post_check=[
        ("Matrices can represent three changes to a figure. Two of them are magnification and reflection. Name the third.", "Rotation."),
        (r"The coefficients of $2x + y = 7$ and $x - y = 2$ are kept in a block. How many numbers are in the block?", r"$4$"),
    ],
    summary="Starts from a photo and a small table of notebooks and pens, shows that coefficients of linear equations can be kept as a block, surveys where such blocks are used, and sets out the road map of the chapter.",
)

V102 = video(
    vid="C3-V102", title="Order and the Address of an Entry", concept="Order of a matrix and the notation of entries",
    pages="36 to 38",
    objective="State the order of a matrix, locate an entry by its row and column, and list the possible orders for a given number of entries.",
    category="Concept explanation",
    scenes=[
        ("0:00-1:00", "A horizontal line of entries is a row. A vertical line of entries is a column. Count rows first, then columns.",
         r"$\begin{bmatrix}15 & 6\\10 & 2\\13 & 5\end{bmatrix}$ with each row, then each column, highlighted by a pen stroke."),
        ("1:00-2:20", "Three rows and two columns give order three by two. Write the same six facts the other way and the order becomes two by three. Same count, different shape.",
         r"The $3 \times 2$ and $2 \times 3$ arrangements side by side, each labelled with its order and $6$ entries."),
        ("2:20-3:40", "To find an entry, go down to row i and then across to column j. We call it a sub i j. The first suffix is always the row.",
         r"General array $[a_{ij}]_{m \times n}$; a pen moves down to row $i$, across to column $j$, and circles $a_{ij}$."),
        ("3:40-4:50", "Three factories report men and women workers. Put factories in rows and the two kinds of worker in columns. Row three, column two is twenty six: the women workers in factory three.",
         r"$A = \begin{bmatrix}30 & 25\\25 & 31\\27 & 26\end{bmatrix}$ with $a_{32} = 26$ circled."),
        ("4:50-6:00", "Eight entries: which shapes are possible? Look for ordered pairs of natural numbers with product eight. There are four.",
         r"Eight tiles rearranged as $1 \times 8$, $2 \times 4$, $4 \times 2$, $8 \times 1$."),
    ],
    equations=[r"$A = [a_{ij}]_{m \times n}$, $1 \le i \le m$, $1 \le j \le n$",
               r"Number of elements $= mn$"],
    examples=["Example 1", "Example 2"],
    pauses=[
        ("2:00", r"A matrix has $4$ rows and $7$ columns. Write its order and the number of its elements.",
         r"Order $4 \times 7$ with $28$ elements."),
        ("4:30", "In the factory matrix, which entry gives the number of men workers in factory II, and what is its value?",
         r"$a_{21} = 25$"),
    ],
    takeaway=r"Order is rows by columns; $a_{ij}$ sits in row $i$ and column $j$; an $m \times n$ matrix has $mn$ entries.",
    minutes=6,
    post_check=[
        (r"How many elements does a matrix of order $5 \times 3$ have?", r"$15$"),
        (r"In $\begin{bmatrix}1 & 4 & 6\\2 & 8 & 9\end{bmatrix}$, what is $a_{13}$?", r"$6$"),
        (r"How many orders are possible for a matrix with $10$ elements?",
         r"$4$: $1 \times 10$, $2 \times 5$, $5 \times 2$ and $10 \times 1$."),
    ],
    summary="Explains rows, columns, order and the notation of a general entry, then reads an entry of a factory data matrix and lists all shapes possible for eight entries.",
)

V103 = video(
    vid="C3-V103", title="Building a Matrix of Order 3 by 4 from a Rule",
    concept="Constructing a matrix from a formula for its general element", pages="42",
    objective=r"Construct a $3 \times 4$ matrix from a formula for $a_{ij}$, including a formula with a modulus.",
    category="Solved exercise",
    scenes=[
        ("0:00-0:40", "Draw the empty grid first. Three rows, so i runs from one to three. Four columns, so j runs from one to four.",
         r"An empty $3 \times 4$ grid with rows labelled $i = 1, 2, 3$ and columns $j = 1, 2, 3, 4$."),
        ("0:40-2:00", "For the first rule, work row by row. Inside the modulus find minus three i plus j, take its size, then halve it. Row one gives one, a half, zero, a half.",
         r"$a_{11} = \frac{1}{2}|-3 + 1| = 1$, $a_{12} = \frac{1}{2}$, $a_{13} = 0$, $a_{14} = \frac{1}{2}$; rows two and three follow."),
        ("2:00-3:00", "For two i minus j, notice the pattern. One step right takes away one. One step down adds two.",
         r"$\begin{bmatrix}1 & 0 & -1 & -2\\3 & 2 & 1 & 0\\5 & 4 & 3 & 2\end{bmatrix}$ with arrows marked $-1$ across and $+2$ down."),
        ("3:00-3:30", "Check one corner entry of each matrix by substituting again. Then write both answers.",
         r"$a_{34} = \frac{5}{2}$ in part (i) and $a_{34} = 2$ in part (ii)."),
    ],
    equations=[r"$a_{ij} = \frac{1}{2}|-3i + j|$", r"$a_{ij} = 2i - j$"],
    examples=["none: concept only"],
    pauses=[
        ("1:20", r"Fill the second row of part (i) before it appears.",
         r"$\frac{5}{2}, 2, \frac{3}{2}, 1$"),
    ],
    takeaway="Fix the grid first, then substitute the row number for i and the column number for j in every position.",
    minutes=3.5,
    post_check=[
        (r"In part (i), what is $a_{34}$?", r"$\frac{5}{2}$"),
        (r"In part (ii), what is $a_{23}$?", r"$1$"),
    ],
    summary="Solves the construction of two matrices of order three by four from rules for their entries, row by row, with a pattern check at the end.",
)

# ------------------------------------------------------------------ tool and diagram
T101 = tool15(
    tid="C3-T101", title="Matrix Builder", concept="Order, position and the general element of a matrix",
    pages="36 to 38",
    objective=r"Construct a matrix of a chosen order from a rule for $a_{ij}$ and locate entries by row and column.",
    purpose=r"This tool makes the link between the pair $(i, j)$, its position in the array and the value stored there visible.",
    tool_type="Algebraic operation explorer (matrix builder)", stage="Apply",
    interface=[
        r"Two steppers for the order: rows $m$ from $1$ to $4$ and columns $n$ from $1$ to $5$.",
        r"A rule menu: $i + j$, $i - j$, $3i - j$, $(i - j)^2$, $\frac{i}{i + j}$, $|2i - 3j|$, and a custom rule box that accepts $i$, $j$, numbers, the four operations, powers and a modulus.",
        r"A grid of $mn$ input cells with row numbers on the left and column numbers on top. Tapping a cell shows its name $a_{ij}$ and the rule with $i$ and $j$ substituted.",
        r"A live line that reads the order $m \times n$ and the number of elements $mn$.",
        r"Buttons: Check, Show one row, Swap to $n \times m$, Reverse mode (a finished matrix is shown and the student picks a rule from the menu or types one in the custom rule box).",
        r"An Orders panel: choose a number of entries $N$ from $1$ to $36$ and drag a rectangle on a dot grid to record every shape that holds exactly $N$ entries.",
    ],
    actions=[
        r"Choose an order and predict how many cells will appear.",
        r"Pick a rule, compute each entry by hand and type it into its cell.",
        r"Press Check and repair any wrong cell using the feedback.",
        r"Press Swap to $n \times m$ and find which positions have disappeared and which are new.",
        r"Open the Orders panel and record all the shapes for $N = 12$ and for $N = 7$.",
    ],
    predict=[
        r"A $2 \times 3$ grid is swapped to $3 \times 2$. Will the position $a_{23}$ still exist?",
        r"For the rule $a_{ij} = i - j$ on a $3 \times 3$ grid, how are $a_{12}$ and $a_{21}$ related?",
        r"How many different shapes can hold exactly $12$ entries?",
    ],
    notice=r"Order is rows by columns, a rule uses $i$ for the row and $j$ for the column, an $m \times n$ matrix has $mn$ entries, and the possible orders for $N$ entries are all ordered pairs of natural numbers with product $N$.",
    feedback=[
        ("All cells correct", "Every position is filled by the rule. Now swap the order and compare."),
        (r"A cell holds the value obtained with $i$ and $j$ exchanged",
         "The first suffix is the row number. Substitute the row for $i$ and the column for $j$."),
        ("A modulus rule gives a negative entry", "A modulus is never negative. Take the size of the expression first."),
        (r"A fraction is typed as a rounded decimal", r"Keep exact values, for example $\frac{5}{2}$ or $\frac{2}{3}$."),
        ("The list of orders misses a reversed shape",
         r"$2 \times 6$ and $6 \times 2$ are different orders. Add the turned rectangle."),
    ],
    challenge=r"In Reverse mode, find a rule that produces $\begin{bmatrix}3 & 5 & 7\\4 & 6 & 8\end{bmatrix}$ and test it in every position.",
    rules=[
        r"Row numbers run from $1$ to $m$ and column numbers from $1$ to $n$; counting never starts at $0$.",
        r"Arithmetic is exact: fractions stay fractions and equivalent forms such as $2.5$ and $\frac{5}{2}$ are both accepted.",
        r"A custom rule that is undefined at some position, such as $\frac{1}{i - j}$ when $i = j$, shows that cell as undefined and states that the rule does not give a matrix of this order.",
        r"A rule that gives a non real value, such as the square root of a negative number, is rejected.",
        r"$N = 1$ gives only the order $1 \times 1$; a prime $N$ gives exactly two orders.",
        r"Swap to $n \times m$ must work for every grid, so it may show $5$ rows even though the row stepper stops at $4$.",
    ],
    accessibility="Cells are large touch targets and can be reached with the keyboard; each cell is announced as row and column; right and wrong are shown by a symbol and text, not colour alone; the grid scrolls sideways on a narrow phone.",
    minutes=10,
)

D_QUAD = diagram(
    title="Quadrilateral ABCD in the plane",
    description=r"Coordinate axes with the quadrilateral $ABCD$ whose vertices are $A(1, 0)$, $B(3, 2)$, $C(1, 3)$ and $D(-1, 2)$, each vertex marked with a dot and labelled with its name and coordinates.",
    spec=r"Draw $x$ and $y$ axes with equal unit length, $x$ from $-2$ to $4$ and $y$ from $-1$ to $4$, with integer tick labels and the origin marked O. Plot $A(1, 0)$, $B(3, 2)$, $C(1, 3)$, $D(-1, 2)$ as solid dots. Join $A$ to $B$, $B$ to $C$, $C$ to $D$ and $D$ to $A$ with straight segments of one colour. Put each label with coordinates just outside the figure.",
    alt="A four sided figure with vertices at (1, 0), (3, 2), (1, 3) and (-1, 2) on coordinate axes.",
    checks=["A is at (1, 0) on the x axis", "B is at (3, 2)", "C is at (1, 3)", "D is at (-1, 2) to the left of the y axis",
            "The sides are AB, BC, CD and DA in that order and no two sides cross"],
    must_not_show=["a matrix written on the figure", "diagonals of the quadrilateral"],
)

# ------------------------------------------------------------------ questions
QUESTIONS = [
    # starting check
    q(qid="diag.q1", kind="diag", level="easy",
      question="Name the law of real numbers used in each statement.\n"
               r"(i) $5 + 8 = 8 + 5$" "\n"
               r"(ii) $(2 + 3) + 7 = 2 + (3 + 7)$" "\n"
               r"(iii) $4(x + 9) = 4x + 36$",
      steps=[r"(i) The order of the two numbers being added changes: commutative law of addition.",
             r"(ii) The grouping changes but the order does not: associative law of addition.",
             r"(iii) A factor is multiplied into each term of a sum: distributive law."],
      answer="(i) Commutative law of addition. (ii) Associative law of addition. (iii) Distributive law.",
      verify=["eq(4*(x + 9), 4*x + 36)"]),
    q(qid="diag.q2", kind="diag", level="easy",
      question=r"Solve the pair of equations $2x + y = 7$ and $x - y = 2$.",
      steps=[r"Adding the two equations removes $y$: $3x = 9$, so $x = 3$.",
             r"Put $x = 3$ in $x - y = 2$: $y = 1$."],
      answer=r"$x = 3$, $y = 1$",
      verify=["eq(2*3 + 1, 7)", "eq(3 - 1, 2)"]),
    q(qid="diag.q3", kind="diag", level="easy",
      question=r"A point lies $4$ units to the left of the $y$-axis and $5$ units above the $x$-axis. Write its coordinates and name its quadrant.",
      steps=[r"Left of the $y$-axis means the $x$ coordinate is negative: $x = -4$.",
             r"Above the $x$-axis means the $y$ coordinate is positive: $y = 5$."],
      answer=r"$(-4, 5)$, in the second quadrant",
      verify=["-4 < 0 and 5 > 0"]),
    q(qid="diag.q4", kind="diag", level="easy",
      question=r"(i) Find the value of $\sin^2 35^\circ + \cos^2 35^\circ$." "\n"
               r"(ii) Write $\cos 2\theta \cos \theta - \sin 2\theta \sin \theta$ as a single trigonometric ratio.",
      steps=[r"(i) $\sin^2 \theta + \cos^2 \theta = 1$ holds for every angle $\theta$.",
             r"(ii) This is the addition formula $\cos(A + B) = \cos A \cos B - \sin A \sin B$ with $A = 2\theta$ and $B = \theta$."],
      answer=r"(i) $1$. (ii) $\cos 3\theta$",
      verify=["eq(sin(pi*35/180)**2 + cos(pi*35/180)**2, 1)", "eq(cos(2*theta)*cos(theta) - sin(2*theta)*sin(theta), cos(3*theta))"]),
    q(qid="diag.q5", kind="diag", level="easy",
      question=r"A statement $P(n)$ about natural numbers is true for $n = 1$. Also, whenever it is true for $n = k$, it is true for $n = k + 1$. What follows?",
      steps=[r"$P(1)$ is true, so the second fact with $k = 1$ makes $P(2)$ true.",
             r"The same step then gives $P(3)$, $P(4)$ and so on without end. This is the principle of mathematical induction."],
      answer=r"$P(n)$ is true for every natural number $n$.",
      verify=["all(sum(range(1, j + 1)) == j*(j + 1)//2 for j in range(1, 30))"]),

    # solved examples
    q(qid="eg1", kind="example", page=37, level="easy",
      question="Consider the following information regarding the number of men and women workers in three factories I, II and III.\n"
               r"Factory I: men workers $30$, women workers $25$" "\n"
               r"Factory II: men workers $25$, women workers $31$" "\n"
               r"Factory III: men workers $27$, women workers $26$" "\n"
               r"Represent the above information in the form of a $3 \times 2$ matrix. What does the entry in the third row and second column represent?",
      steps=[r"A $3 \times 2$ matrix has $3$ rows and $2$ columns, so the three factories become the rows and the two kinds of worker become the columns.",
             r"$A = \begin{bmatrix}30 & 25\\25 & 31\\27 & 26\end{bmatrix}$",
             r"The third row belongs to factory III and the second column to women workers. The entry there is $26$."],
      answer=r"$A = \begin{bmatrix}30 & 25\\25 & 31\\27 & 26\end{bmatrix}$; the entry $26$ in the third row and second column is the number of women workers in factory III.",
      verify=["M([[30, 25], [25, 31], [27, 26]]).shape == (3, 2)", "M([[30, 25], [25, 31], [27, 26]])[2, 1] == 26"]),
    q(qid="eg2", kind="example", page=38, level="easy",
      question=r"If a matrix has $8$ elements, what are the possible orders it can have?",
      steps=[r"A matrix of order $m \times n$ has $mn$ elements, so we need all ordered pairs $(m, n)$ of natural numbers with $mn = 8$.",
             r"These pairs are $(1, 8)$, $(8, 1)$, $(4, 2)$ and $(2, 4)$."],
      answer=r"$1 \times 8$, $8 \times 1$, $4 \times 2$, $2 \times 4$",
      verify=["sorted((j, 8//j) for j in range(1, 9) if 8 % j == 0) == [(1, 8), (2, 4), (4, 2), (8, 1)]"]),
    q(qid="eg3", kind="example", page=38, level="medium",
      question=r"Construct a $3 \times 2$ matrix whose elements are given by $a_{ij} = \frac{1}{2}|i - 3j|$.",
      steps=[r"A general $3 \times 2$ matrix is $A = \begin{bmatrix}a_{11} & a_{12}\\a_{21} & a_{22}\\a_{31} & a_{32}\end{bmatrix}$, with $i = 1, 2, 3$ and $j = 1, 2$.",
             r"$a_{11} = \frac{1}{2}|1 - 3 \times 1| = 1$ and $a_{12} = \frac{1}{2}|1 - 3 \times 2| = \frac{5}{2}$.",
             r"$a_{21} = \frac{1}{2}|2 - 3 \times 1| = \frac{1}{2}$ and $a_{22} = \frac{1}{2}|2 - 3 \times 2| = 2$.",
             r"$a_{31} = \frac{1}{2}|3 - 3 \times 1| = 0$ and $a_{32} = \frac{1}{2}|3 - 3 \times 2| = \frac{3}{2}$."],
      answer=r"$A = \begin{bmatrix}1 & \frac{5}{2}\\\frac{1}{2} & 2\\0 & \frac{3}{2}\end{bmatrix}$",
      verify=["eq(M(3, 2, lambda r, s: R(1, 2)*abs((r + 1) - 3*(s + 1))), M([[1, R(5, 2)], [R(1, 2), 2], [0, R(3, 2)]]))"]),

    # exercise 3.1
    q(qid="ex3.1.q1", kind="exercise", page=42, level="easy", assign="c",
      question=r"In the matrix $A = \begin{bmatrix}2 & 5 & 19 & -7\\35 & -2 & \frac{5}{2} & 12\\\sqrt{3} & 1 & -5 & 17\end{bmatrix}$, write:" "\n"
               "(i) The order of the matrix,\n"
               "(ii) The number of elements,\n"
               r"(iii) Write the elements $a_{13}$, $a_{21}$, $a_{33}$, $a_{24}$, $a_{23}$.",
      steps=[r"(i) There are $3$ rows and $4$ columns, so the order is $3 \times 4$.",
             r"(ii) The number of elements is $3 \times 4 = 12$.",
             r"(iii) Read each entry by row first and column second: $a_{13} = 19$, $a_{21} = 35$, $a_{33} = -5$, $a_{24} = 12$, $a_{23} = \frac{5}{2}$."],
      answer=r"(i) $3 \times 4$. (ii) $12$. (iii) $a_{13} = 19$, $a_{21} = 35$, $a_{33} = -5$, $a_{24} = 12$, $a_{23} = \frac{5}{2}$",
      verify=["M([[2, 5, 19, -7], [35, -2, R(5, 2), 12], [sqrt(3), 1, -5, 17]]).shape == (3, 4)",
              "[M([[2, 5, 19, -7], [35, -2, R(5, 2), 12], [sqrt(3), 1, -5, 17]])[r - 1, s - 1] for r, s in [(1, 3), (2, 1), (3, 3), (2, 4), (2, 3)]] == [19, 35, -5, 12, R(5, 2)]"]),
    q(qid="ex3.1.q2", kind="exercise", page=42, level="easy", assign="b",
      question=r"If a matrix has $24$ elements, what are the possible orders it can have? What, if it has $13$ elements?",
      hints=[r"What equation links the order $m \times n$ with the number of elements?",
             r"List the factors of $24$ in increasing order and give each one its partner.",
             r"Is $13$ prime or composite? What does that say about its factor pairs?"],
      steps=[r"A matrix of order $m \times n$ has $mn$ elements, so list all ordered pairs of natural numbers with the required product.",
             r"For $mn = 24$ the pairs are $(1, 24)$, $(2, 12)$, $(3, 8)$, $(4, 6)$, $(6, 4)$, $(8, 3)$, $(12, 2)$, $(24, 1)$.",
             r"For $mn = 13$, since $13$ is prime, the pairs are only $(1, 13)$ and $(13, 1)$."],
      answer=r"For $24$ elements: $1 \times 24$, $2 \times 12$, $3 \times 8$, $4 \times 6$, $6 \times 4$, $8 \times 3$, $12 \times 2$, $24 \times 1$. For $13$ elements: $1 \times 13$, $13 \times 1$.",
      errors=[(r"Only $4$ orders for $24$ elements", r"$4 \times 6$ and $6 \times 4$ are different orders. Count each pair both ways round."),
              (r"Only the order $1 \times 13$ for $13$ elements", r"A single column of $13$ entries is also possible: $13 \times 1$.")],
      verify=["[(j, 24//j) for j in range(1, 25) if 24 % j == 0] == [(1, 24), (2, 12), (3, 8), (4, 6), (6, 4), (8, 3), (12, 2), (24, 1)]",
              "divisors(13) == [1, 13]"]),
    q(qid="ex3.1.q3", kind="exercise", page=42, level="easy", assign="c",
      question=r"If a matrix has $18$ elements, what are the possible orders it can have? What, if it has $5$ elements?",
      steps=[r"We need all ordered pairs $(m, n)$ of natural numbers with $mn$ equal to the number of elements.",
             r"For $18$: $(1, 18)$, $(2, 9)$, $(3, 6)$, $(6, 3)$, $(9, 2)$, $(18, 1)$.",
             r"For $5$, a prime number: $(1, 5)$ and $(5, 1)$."],
      answer=r"For $18$ elements: $1 \times 18$, $2 \times 9$, $3 \times 6$, $6 \times 3$, $9 \times 2$, $18 \times 1$. For $5$ elements: $1 \times 5$, $5 \times 1$.",
      verify=["[(j, 18//j) for j in range(1, 19) if 18 % j == 0] == [(1, 18), (2, 9), (3, 6), (6, 3), (9, 2), (18, 1)]",
              "divisors(5) == [1, 5]"]),
    q(qid="ex3.1.q4", kind="exercise", page=42, level="medium", assign="b",
      question=r"Construct a $2 \times 2$ matrix, $A = [a_{ij}]$, whose elements are given by:" "\n"
               r"(i) $a_{ij} = \frac{(i + j)^2}{2}$" "\n"
               r"(ii) $a_{ij} = \frac{i}{j}$" "\n"
               r"(iii) $a_{ij} = \frac{(i + 2j)^2}{2}$",
      hints=[r"Write the empty shape first, with the four positions $(1, 1)$, $(1, 2)$, $(2, 1)$, $(2, 2)$.",
             r"In each position, replace $i$ by the row number and $j$ by the column number.",
             r"Work out the bracket before squaring, and square before dividing."],
      steps=[r"A $2 \times 2$ matrix is $\begin{bmatrix}a_{11} & a_{12}\\a_{21} & a_{22}\end{bmatrix}$.",
             r"(i) $a_{11} = \frac{2^2}{2} = 2$, $a_{12} = a_{21} = \frac{3^2}{2} = \frac{9}{2}$, $a_{22} = \frac{4^2}{2} = 8$.",
             r"(ii) $a_{11} = 1$, $a_{12} = \frac{1}{2}$, $a_{21} = 2$, $a_{22} = 1$.",
             r"(iii) $a_{11} = \frac{3^2}{2} = \frac{9}{2}$, $a_{12} = \frac{5^2}{2} = \frac{25}{2}$, $a_{21} = \frac{4^2}{2} = 8$, $a_{22} = \frac{6^2}{2} = 18$."],
      answer=r"(i) $\begin{bmatrix}2 & \frac{9}{2}\\\frac{9}{2} & 8\end{bmatrix}$ (ii) $\begin{bmatrix}1 & \frac{1}{2}\\2 & 1\end{bmatrix}$ (iii) $\begin{bmatrix}\frac{9}{2} & \frac{25}{2}\\8 & 18\end{bmatrix}$",
      errors=[(r"In (ii), $a_{12} = 2$ and $a_{21} = \frac{1}{2}$", r"You exchanged the row and column numbers. In $a_{12}$ we have $i = 1$ and $j = 2$."),
              (r"In (iii), $a_{12} = 8$", r"$i + 2j$ doubles only the column number: for $a_{12}$ it is $1 + 4 = 5$.")],
      verify=["eq(M(2, 2, lambda r, s: R((r + s + 2)**2, 2)), M([[2, R(9, 2)], [R(9, 2), 8]]))",
              "eq(M(2, 2, lambda r, s: R(r + 1, s + 1)), M([[1, R(1, 2)], [2, 1]]))",
              "eq(M(2, 2, lambda r, s: R(((r + 1) + 2*(s + 1))**2, 2)), M([[R(9, 2), R(25, 2)], [8, 18]]))"]),
    q(qid="ex3.1.q5", kind="exercise", page=42, level="medium", assign="a", video=V103,
      question=r"Construct a $3 \times 4$ matrix, whose elements are given by:" "\n"
               r"(i) $a_{ij} = \frac{1}{2}|-3i + j|$" "\n"
               r"(ii) $a_{ij} = 2i - j$",
      steps=[r"Here $i = 1, 2, 3$ gives the rows and $j = 1, 2, 3, 4$ gives the columns.",
             r"(i) Row $1$: $\frac{1}{2}|-3 + j|$ gives $1, \frac{1}{2}, 0, \frac{1}{2}$.",
             r"Row $2$: $\frac{1}{2}|-6 + j|$ gives $\frac{5}{2}, 2, \frac{3}{2}, 1$.",
             r"Row $3$: $\frac{1}{2}|-9 + j|$ gives $4, \frac{7}{2}, 3, \frac{5}{2}$.",
             r"(ii) Row $1$: $2 - j$ gives $1, 0, -1, -2$. Row $2$: $4 - j$ gives $3, 2, 1, 0$. Row $3$: $6 - j$ gives $5, 4, 3, 2$."],
      answer=r"(i) $\begin{bmatrix}1 & \frac{1}{2} & 0 & \frac{1}{2}\\\frac{5}{2} & 2 & \frac{3}{2} & 1\\4 & \frac{7}{2} & 3 & \frac{5}{2}\end{bmatrix}$ (ii) $\begin{bmatrix}1 & 0 & -1 & -2\\3 & 2 & 1 & 0\\5 & 4 & 3 & 2\end{bmatrix}$",
      verify=["eq(M(3, 4, lambda r, s: R(1, 2)*abs(-3*(r + 1) + (s + 1))), M([[1, R(1, 2), 0, R(1, 2)], [R(5, 2), 2, R(3, 2), 1], [4, R(7, 2), 3, R(5, 2)]]))",
              "eq(M(3, 4, lambda r, s: 2*(r + 1) - (s + 1)), M([[1, 0, -1, -2], [3, 2, 1, 0], [5, 4, 3, 2]]))"]),
    q(qid="ex3.1.q10", kind="exercise", page=43, level="medium", assign="b",
      question=r"The number of all possible matrices of order $3 \times 3$ with each entry $0$ or $1$ is:" "\n"
               r"(A) $27$" "\n" r"(B) $18$" "\n" r"(C) $81$" "\n" r"(D) $512$",
      hints=[r"How many separate positions does a $3 \times 3$ matrix have?",
             r"How many choices does each position have, and does one choice restrict another?",
             r"Try a $1 \times 2$ matrix first: list all of them and find the pattern."],
      steps=[r"A $3 \times 3$ matrix has $3 \times 3 = 9$ positions.",
             r"Each position can be filled independently in $2$ ways, with $0$ or with $1$.",
             r"So the number of matrices is $2^9 = 512$."],
      answer=r"(D) $512$",
      errors=[(r"(B) $18$, from $9 \times 2$", r"The choices for different positions multiply; they do not add."),
              (r"(C) $81$, from $9^2$", r"The number of choices is the base and the number of positions is the power: $2^9$.")],
      verify=["2**(3*3) == 512"]),

    # challenge
    q(qid="m1.mcq1", kind="mcq", level="medium",
      question=r"The number of possible orders of a matrix having $36$ elements is" "\n"
               r"(A) $5$" "\n" r"(B) $8$" "\n" r"(C) $9$" "\n" r"(D) $18$",
      steps=[r"Each divisor $d$ of $36$ gives exactly one order $d \times \frac{36}{d}$.",
             r"The divisors are $1, 2, 3, 4, 6, 9, 12, 18, 36$: nine of them."],
      answer=r"(C) $9$",
      verify=["len(divisors(36)) == 9"]),
    q(qid="m1.mcq2", kind="mcq", level="easy",
      question=r"$A = [a_{ij}]$ is a $3 \times 3$ matrix with $a_{ij} = i^2 - j$. The entry $a_{32}$ is" "\n"
               r"(A) $1$" "\n" r"(B) $7$" "\n" r"(C) $11$" "\n" r"(D) $-1$",
      steps=[r"$a_{32}$ is in row $3$ and column $2$, so $i = 3$ and $j = 2$.",
             r"$a_{32} = 3^2 - 2 = 7$."],
      answer=r"(B) $7$",
      verify=["3**2 - 2 == 7"]),
    q(qid="m1.mcq3", kind="mcq", level="easy",
      question=r"The matrix $P$ has order $4 \times 3$. Which statement is true?" "\n"
               r"(A) $P$ has $3$ rows and $4$ columns." "\n"
               r"(B) The entry $a_{34}$ of $P$ exists." "\n"
               r"(C) The entry $a_{43}$ of $P$ exists." "\n"
               r"(D) $P$ has $7$ elements.",
      steps=[r"Order $4 \times 3$ means $4$ rows and $3$ columns, so $P$ has $12$ elements.",
             r"$a_{43}$ is in row $4$, column $3$, which exists. $a_{34}$ would need a fourth column."],
      answer=r"(C) The entry $a_{43}$ of $P$ exists.",
      verify=["M.zeros(4, 3).shape == (4, 3) and len(M.zeros(4, 3)) == 12"]),
    q(qid="m1.ar", kind="ar", level="medium", competency=True,
      question=r"Assertion (A): A matrix of order $2 \times 6$ and a matrix of order $3 \times 4$ have the same order." "\n"
               r"Reason (R): A matrix of order $m \times n$ has $mn$ elements." "\n"
               "Choose the correct option.\n"
               "(A) Both A and R are true and R is the correct explanation of A.\n"
               "(B) Both A and R are true but R is not the correct explanation of A.\n"
               "(C) A is true but R is false.\n"
               "(D) A is false but R is true.",
      steps=[r"R is true: there are $m$ rows with $n$ entries in each.",
             r"Both matrices have $12$ elements, but order records rows and columns separately. $2 \times 6$ and $3 \times 4$ are different orders, so A is false."],
      answer="(D) A is false but R is true.",
      verify=["2*6 == 3*4 and (2, 6) != (3, 4)"]),
    q(qid="m1.case", kind="case", level="medium", competency=True,
      question="A school library records the books issued from three subject shelves on four days of a week.\n"
               r"$A = \begin{bmatrix}12 & 9 & 15 & 7\\8 & 11 & 6 & 10\\14 & 13 & 16 & 18\end{bmatrix}$" "\n"
               "The rows are Physics, Chemistry and Mathematics in that order. The columns are Monday, Tuesday, Wednesday and Thursday.\n"
               "(i) What is the order of $A$?\n"
               "(ii) How many entries does $A$ have, and what does one entry stand for?\n"
               r"(iii) Write $a_{23}$ and say what it means." "\n"
               r"(iv) Which entry $a_{ij}$ records the Mathematics books issued on Monday? Give its value." "\n"
               r"(v) The librarian rewrites the data with the days as rows and the subjects as columns. What is the new order, and in which position does the number of part (iii) now appear?",
      steps=[r"(i) There are $3$ rows and $4$ columns: order $3 \times 4$.",
             r"(ii) $3 \times 4 = 12$ entries; each is the number of books of one subject issued on one day.",
             r"(iii) $a_{23} = 6$: six Chemistry books were issued on Wednesday.",
             r"(iv) Mathematics is row $3$ and Monday is column $1$: $a_{31} = 14$.",
             r"(v) Now there are $4$ rows (days) and $3$ columns (subjects): order $4 \times 3$. Wednesday is row $3$ and Chemistry is column $2$, so the number $6$ is in row $3$, column $2$."],
      answer=r"(i) $3 \times 4$. (ii) $12$ entries, each a count for one subject on one day. (iii) $a_{23} = 6$, Chemistry on Wednesday. (iv) $a_{31} = 14$. (v) Order $4 \times 3$; the $6$ is in row $3$, column $2$.",
      verify=["M([[12, 9, 15, 7], [8, 11, 6, 10], [14, 13, 16, 18]]).shape == (3, 4)",
              "M([[12, 9, 15, 7], [8, 11, 6, 10], [14, 13, 16, 18]])[1, 2] == 6",
              "M([[12, 9, 15, 7], [8, 11, 6, 10], [14, 13, 16, 18]])[2, 0] == 14",
              "M([[12, 9, 15, 7], [8, 11, 6, 10], [14, 13, 16, 18]]).T.shape == (4, 3)",
              "M([[12, 9, 15, 7], [8, 11, 6, 10], [14, 13, 16, 18]]).T[2, 1] == 6"]),
    q(qid="m1.hots", kind="hots", level="hard",
      question=r"Find every natural number $N$ less than $50$ for which exactly three different orders are possible for a matrix with $N$ elements. Explain why no other number below $50$ works.",
      steps=[r"Each divisor $d$ of $N$ gives one order $d \times \frac{N}{d}$, so we need numbers with exactly three divisors.",
             r"Two of the divisors are $1$ and $N$. Let the third be $d$. Its partner $\frac{N}{d}$ is also a divisor and is neither $1$ nor $N$, so $\frac{N}{d} = d$. Hence $N = d^2$.",
             r"Any divisor of $d$ is a divisor of $N$, so $d$ can have no divisors except $1$ and $d$. Thus $d$ is prime.",
             r"Conversely, if $p$ is prime then $p^2$ has exactly the divisors $1$, $p$, $p^2$. The squares of primes below $50$ are $4, 9, 25, 49$."],
      answer=r"$N = 4, 9, 25, 49$, the squares of primes.",
      verify=["[j for j in range(1, 50) if len(divisors(j)) == 3] == [4, 9, 25, 49]"]),

    # exit check
    q(qid="m1.exit1", kind="exit", level="easy",
      question=r"For $B = \begin{bmatrix}1 & -2 & 0 & 5\\3 & 4 & -1 & 2\end{bmatrix}$, state the order of $B$ and write $b_{23}$ and $b_{14}$.",
      steps=[r"$B$ has $2$ rows and $4$ columns.",
             r"$b_{23}$ is in row $2$, column $3$; $b_{14}$ is in row $1$, column $4$."],
      answer=r"Order $2 \times 4$; $b_{23} = -1$ and $b_{14} = 5$.",
      verify=["M([[1, -2, 0, 5], [3, 4, -1, 2]]).shape == (2, 4)",
              "M([[1, -2, 0, 5], [3, 4, -1, 2]])[1, 2] == -1 and M([[1, -2, 0, 5], [3, 4, -1, 2]])[0, 3] == 5"]),
    q(qid="m1.exit2", kind="exit", level="medium",
      question=r"Construct the $2 \times 3$ matrix $A = [a_{ij}]$ with $a_{ij} = |i - 2j|$.",
      steps=[r"Row $1$: $|1 - 2|, |1 - 4|, |1 - 6|$, that is $1, 3, 5$.",
             r"Row $2$: $|2 - 2|, |2 - 4|, |2 - 6|$, that is $0, 2, 4$."],
      answer=r"$A = \begin{bmatrix}1 & 3 & 5\\0 & 2 & 4\end{bmatrix}$",
      verify=["eq(M(2, 3, lambda r, s: abs((r + 1) - 2*(s + 1))), M([[1, 3, 5], [0, 2, 4]]))"]),
    q(qid="m1.exit3", kind="exit", level="easy",
      question=r"A matrix has $15$ elements. Write all its possible orders.",
      steps=[r"The ordered pairs of natural numbers with product $15$ are $(1, 15)$, $(3, 5)$, $(5, 3)$, $(15, 1)$."],
      answer=r"$1 \times 15$, $3 \times 5$, $5 \times 3$, $15 \times 1$",
      verify=["[(j, 15//j) for j in range(1, 16) if 15 % j == 0] == [(1, 15), (3, 5), (5, 3), (15, 1)]"]),
]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name="Matrices: One Object, Many Numbers", sections=["3.1"], kind="framing",
        summary="Why mathematics needs a way to hold a whole table of numbers as a single object, and where that idea is used.",
        concepts=[
            concept(
                name="Why Matrices?", role="hook", pages="34", videos=[V101], refs=["Introduction"],
                key_terms=["matrix", "system of linear equations", "spreadsheet", "transformation"],
                blocks=[
                    ("hook", r"A phone photo that is $1000$ pixels wide and $750$ pixels tall stores three colour numbers at every pixel. That is more than two million numbers. When you make the photo brighter, they all change at once." "\n"
                             "How can mathematics describe a change to a whole table of numbers in a single line?"),
                    ("text", "The answer is a mathematical tool called a matrix. It grew out of the search for compact and simple methods of solving systems of linear equations." "\n"
                             r"For $2x + y = 7$ and $x - y = 2$, the coefficients can be lifted out and kept together as one block." "\n"
                             "The use of matrices now goes far beyond holding coefficients."),
                    ("text", "Where matrices are used:\n"
                             "Electronic spreadsheet programs, used for budgeting, sales projection, cost estimation and analysing the results of an experiment.\n"
                             "Magnification, rotation and reflection through a plane.\n"
                             "Cryptography, the study of secret codes.\n"
                             "Genetics, economics, sociology, modern psychology and industrial management."),
                    ("history", "A line from the mathematician Cantor opens this chapter: the essence of mathematics lies in its freedom. Here you will meet a new kind of object, and we are free to decide what its operations mean, as long as we decide carefully."),
                    ("text", "The road ahead: what a matrix is and its order, types of matrices and equality, addition and scalar multiples, multiplication of matrices, transpose, symmetric and skew symmetric matrices, and the inverse of a matrix."),
                ],
            ),
        ],
    ),
    topic(
        name="What You Already Know", sections=["3.2"],
        objective="Recall the facts about numbers, equations, coordinates and trigonometry that this chapter uses.",
        summary="A short revision of the earlier ideas that matrices build on, followed by a five question check.",
        concepts=[
            concept(
                name="Skills This Chapter Uses", role="recall", pages="34",
                key_terms=["commutative law", "associative law", "distributive law", "coordinates"],
                blocks=[
                    ("recall", "Several ideas from earlier classes come back again and again. Read them, then try the Starting Check."),
                    ("text", "Laws of real numbers:\n"
                             r"Commutative: $a + b = b + a$ and $ab = ba$." "\n"
                             r"Associative: $(a + b) + c = a + (b + c)$." "\n"
                             r"Distributive: $a(b + c) = ab + ac$." "\n"
                             "Later you will test which of these laws still hold for matrices."),
                    ("text", "Linear equations: a pair of equations in two unknowns can be solved by substitution or by elimination. To fix a single value for each of three unknowns, three independent equations are needed."),
                    ("text", r"Coordinates: the point $(x, y)$ is $x$ units along the horizontal axis and $y$ units along the vertical axis, with signs showing direction."),
                    ("text", "Trigonometry:\n"
                             r"$\sin^2 \theta + \cos^2 \theta = 1$" "\n"
                             r"$\cos(A + B) = \cos A \cos B - \sin A \sin B$" "\n"
                             r"$\sin(A + B) = \sin A \cos B + \cos A \sin B$"),
                    ("note", "Mathematical induction is also used once later in the chapter. It is revised at the place where it is needed."),
                ],
            ),
        ],
    ),
    qtopic(group="Starting Check", qids=["diag.q1", "diag.q2", "diag.q3", "diag.q4", "diag.q5"],
           summary="Five quick questions on the earlier ideas this chapter depends on."),
    topic(
        name="From Tables to Matrices", sections=["3.2"],
        objective="Explain how a table of information becomes a matrix and state what a matrix is.",
        summary="Information about notebooks and pens is arranged in rows and columns, leading to the definition of a matrix.",
        concepts=[
            concept(
                name="One Table, Two Arrangements", role="explore", pages="34 to 36",
                objective="Arrange given information as a rectangular array and read what each row and column stands for.",
                bloom="Apply", key_terms=["array", "row", "column"],
                blocks=[
                    ("explore", r"To record that Radha has $15$ notebooks, we may write $[15]$, agreeing that the number inside the brackets counts her notebooks." "\n"
                                r"To record that she has $15$ notebooks and $6$ pens, we may write $\begin{bmatrix}15 & 6\end{bmatrix}$, agreeing that the first number counts notebooks and the second counts pens." "\n"
                                "Now take three friends:\n"
                                r"Radha has $15$ notebooks and $6$ pens." "\n"
                                r"Fauzia has $10$ notebooks and $2$ pens." "\n"
                                r"Simran has $13$ notebooks and $5$ pens." "\n"
                                "Arrange the six numbers in a rectangle. Write down what each row and each column means."),
                    ("predict", "Before reading on: can you arrange the same six numbers in a second way, so that every row and every column still has one clear meaning?"),
                    ("text", "First arrangement. Each row is a person (Radha, Fauzia, Simran) and each column is an item (notebooks, pens):\n"
                             r"$\begin{bmatrix}15 & 6\\10 & 2\\13 & 5\end{bmatrix}$"),
                    ("text", "Second arrangement. Each row is an item (notebooks, pens) and each column is a person (Radha, Fauzia, Simran):\n"
                             r"$\begin{bmatrix}15 & 10 & 13\\6 & 2 & 5\end{bmatrix}$"),
                    ("text", "Both rectangles hold the same facts. In each one, the position of a number tells you whose it is and what it counts. Move a number and you change its meaning."),
                ],
            ),
            concept(
                name="What a Matrix Is", role="formalise", pages="36",
                objective="State the definition of a matrix and identify its rows, columns and entries.",
                bloom="Remember", refs=["Definition 1"],
                key_terms=["matrix", "element", "entry", "row", "column"],
                blocks=[
                    ("definition", "Definition. A matrix is an ordered rectangular array of numbers or functions. The numbers or functions are called the elements or the entries of the matrix."),
                    ("text", "In plain words: a matrix is a filled rectangle in which the place of every item matters. We name matrices with capital letters."),
                    ("text", "Some examples:\n"
                             r"$A = \begin{bmatrix}-2 & 5\\0 & \sqrt{5}\\3 & 6\end{bmatrix}$" "\n"
                             r"$B = \begin{bmatrix}2 + i & 3 & -\frac{1}{2}\\3.5 & -1 & 2\\\sqrt{3} & 5 & \frac{5}{7}\end{bmatrix}$" "\n"
                             r"$C = \begin{bmatrix}1 + x & x^3 & 3\\\cos x & \sin x + 2 & \tan x\end{bmatrix}$"),
                    ("text", "The horizontal lines of entries are the rows of the matrix. The vertical lines of entries are its columns.\n"
                             r"$A$ has $3$ rows and $2$ columns, $B$ has $3$ rows and $3$ columns, and $C$ has $2$ rows and $3$ columns."),
                    ("remark", r"The entries of $C$ are functions of $x$. The matrix $B$ shows that an entry such as $2 + i$ is possible in general. From the next topic on, this chapter works only with real numbers and real valued functions as entries."),
                    ("watch_for", r"Order of listing matters. $\begin{bmatrix}1 & 2\\3 & 4\end{bmatrix}$ and $\begin{bmatrix}1 & 3\\2 & 4\end{bmatrix}$ use the same four numbers but are different arrangements. A set such as $\{1, 2, 3, 4\}$ has no rows or columns, so it is not a matrix."),
                ],
            ),
        ],
    ),
    topic(
        name="Order of a Matrix", sections=["3.2.1"],
        objective="Describe a matrix by its order and locate any entry by its row and column numbers.",
        summary="The order of a matrix, the number of its entries, and the notation that gives every entry an address.",
        concepts=[
            concept(
                name="Order: Rows by Columns", role="formalise", pages="36",
                objective="State the order of a matrix and find the number of its elements.", bloom="Understand",
                videos=[V102], refs=["D: order of a matrix"], misconceptions=["MC1"],
                key_terms=["order", "number of elements"],
                blocks=[
                    ("definition", r"A matrix having $m$ rows and $n$ columns is called a matrix of order $m \times n$, or simply an $m \times n$ matrix, read as an $m$ by $n$ matrix."),
                    ("text", r"Rows are counted first and columns second. Think of the three example matrices met earlier: $A$ had $3$ rows and $2$ columns, $B$ had $3$ rows and $3$ columns, and $C$ had $2$ rows and $3$ columns. So $A$ is a $3 \times 2$ matrix, $B$ is a $3 \times 3$ matrix and $C$ is a $2 \times 3$ matrix."),
                    ("property", r"An $m \times n$ matrix has $mn$ elements. The reason is that there are $m$ rows and each row holds $n$ entries." "\n"
                                 r"So $A$ has $3 \times 2 = 6$ elements, $B$ has $9$ and $C$ has $6$."),
                    ("watch_for", r"A $3 \times 2$ matrix and a $2 \times 3$ matrix both hold six entries, but they are not the same shape. The first has three rows of two; the second has two rows of three. The two arrangements of notebooks and pens have these two orders."),
                    ("explore", r"Work backwards. If you know only the number of elements, list every ordered pair $(m, n)$ of natural numbers with that product." "\n"
                                r"For $6$ elements the pairs are $(1, 6)$, $(2, 3)$, $(3, 2)$, $(6, 1)$, so four orders are possible."),
                ],
            ),
            concept(
                name="The Address of an Entry", role="understand", pages="36 to 37",
                objective="Locate and name the entry in a chosen row and column using subscript notation.",
                bloom="Apply", refs=["Note: notation (p37)"],
                key_terms=["subscript notation", "general element", "$(i, j)$th element"],
                blocks=[
                    ("formula", r"In general, an $m \times n$ matrix is the rectangular array" "\n"
                                r"$A = \begin{bmatrix}a_{11} & a_{12} & \cdots & a_{1j} & \cdots & a_{1n}\\a_{21} & a_{22} & \cdots & a_{2j} & \cdots & a_{2n}\\\vdots & \vdots & & \vdots & & \vdots\\a_{i1} & a_{i2} & \cdots & a_{ij} & \cdots & a_{in}\\\vdots & \vdots & & \vdots & & \vdots\\a_{m1} & a_{m2} & \cdots & a_{mj} & \cdots & a_{mn}\end{bmatrix}_{m \times n}$" "\n"
                                r"written briefly as $A = [a_{ij}]_{m \times n}$, where $1 \le i \le m$, $1 \le j \le n$ and $i, j \in \mathbb{N}$."),
                    ("text", r"The $i$th row consists of the elements $a_{i1}, a_{i2}, a_{i3}, \ldots, a_{in}$." "\n"
                             r"The $j$th column consists of the elements $a_{1j}, a_{2j}, a_{3j}, \ldots, a_{mj}$." "\n"
                             r"The element $a_{ij}$ lies in the $i$th row and the $j$th column. It is also called the $(i, j)$th element of $A$."),
                    ("note", "Two agreements for this chapter:\n"
                             r"1. We write $A = [a_{ij}]_{m \times n}$ to mean that $A$ is a matrix of order $m \times n$." "\n"
                             "2. We consider only those matrices whose elements are real numbers or functions taking real values."),
                    ("watch_for", r"$a_{23}$ and $a_{32}$ are different addresses. The first suffix is the row, the second is the column."),
                    ("teaching_example", r"Partly worked. Take $P = \begin{bmatrix}4 & -1 & 7\\0 & 9 & 2\end{bmatrix}$ and fill the gaps." "\n"
                                         "Step 1: $P$ has ____ rows and ____ columns, so its order is ____.\n"
                                         r"Step 2: $a_{12}$ is in row $1$, column $2$, so $a_{12} = -1$." "\n"
                                         r"Step 3: the entry $2$ sits in row ____ and column ____, so its name is ____." "\n"
                                         "Step 4: the number of elements is ____.\n"
                                         r"Check: $2$ rows, $3$ columns, order $2 \times 3$; the entry $2$ is $a_{23}$; there are $6$ elements."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg1", "eg2"],
           summary="Writing data as a matrix and finding all orders possible for a given number of entries."),
    qtopic(group="Exercise 3.1", qids=["ex3.1.q1", "ex3.1.q2", "ex3.1.q3"],
           summary="Reading the order and entries of a matrix and listing possible orders."),
    topic(
        name="Building and Representing Matrices", sections=["3.2.1"],
        objective="Construct a matrix from a rule for its entries and represent points and figures as matrices.",
        summary="Filling a matrix from a formula for its general element and storing the vertices of a figure as a matrix.",
        concepts=[
            concept(
                name="A Rule for Every Position", role="apply", pages="36 to 38",
                objective="Construct a matrix of a given order from a formula for its general element.", bloom="Apply",
                tool=T101, key_terms=["general element", "construction"],
                blocks=[
                    ("text", r"A formula for $a_{ij}$ is a rule that fills every position. Draw the empty shape of order $m \times n$ first. Then, in each position, put the row number for $i$ and the column number for $j$."),
                    ("teaching_example", r"Partly worked. Build the $2 \times 3$ matrix with $a_{ij} = i^2 + j$." "\n"
                                         r"Row $1$ ($i = 1$): $a_{11} = 2$, $a_{12} = 3$, $a_{13} = 4$." "\n"
                                         r"Row $2$ ($i = 2$): $a_{21} =$ ____, $a_{22} =$ ____, $a_{23} =$ ____." "\n"
                                         "So the matrix is ____.\n"
                                         r"Check: the second row is $5, 6, 7$, and the matrix is $\begin{bmatrix}2 & 3 & 4\\5 & 6 & 7\end{bmatrix}$."),
                    ("watch_for", r"Swapping the roles of $i$ and $j$ in a rule usually gives a different matrix: with $a_{ij} = i^2 + j$ the entry $a_{12}$ is $3$, but exchanging the two numbers gives $5$." "\n"
                                  r"Reading an address the wrong way round can even take you outside the matrix: a $2 \times 3$ matrix has an entry $a_{13}$ but no entry $a_{31}$, because there is no third row."),
                    ("explore", r"Counting matrices. Suppose each entry of a $2 \times 2$ matrix must be $0$ or $1$. There are $4$ positions and $2$ independent choices for each, so there are $2 \times 2 \times 2 \times 2 = 16$ different matrices." "\n"
                                "Position matters: two matrices with the same number of ones in different places are counted separately."),
                ],
            ),
            concept(
                name="Points and Figures as Matrices", role="understand", pages="37",
                objective="Represent a point and the vertices of a closed figure in a plane as matrices.", bloom="Apply",
                refs=["Points and figures as matrices"], diagrams=[D_QUAD],
                key_terms=["vertex matrix"],
                blocks=[
                    ("text", r"A point $(x, y)$ in a plane can be written as a matrix with one column, $\begin{bmatrix}x\\y\end{bmatrix}$, or with one row, $\begin{bmatrix}x & y\end{bmatrix}$." "\n"
                             r"For example, the point $P(0, 1)$ may be written as $\begin{bmatrix}0\\1\end{bmatrix}$ or as $\begin{bmatrix}0 & 1\end{bmatrix}$."),
                    ("text", r"The vertices of a closed figure with straight sides can be stored together. Take the quadrilateral $ABCD$ with $A(1, 0)$, $B(3, 2)$, $C(1, 3)$ and $D(-1, 2)$."),
                    ("text", r"One column for each vertex, in the order $A, B, C, D$:" "\n"
                             r"$X = \begin{bmatrix}1 & 3 & 1 & -1\\0 & 2 & 3 & 2\end{bmatrix}_{2 \times 4}$" "\n"
                             r"Here the first row holds the $x$ coordinates and the second row the $y$ coordinates."),
                    ("text", r"Or one row for each vertex, in the order $A, B, C, D$:" "\n"
                             r"$Y = \begin{bmatrix}1 & 0\\3 & 2\\1 & 3\\-1 & 2\end{bmatrix}_{4 \times 2}$" "\n"
                             "So matrices can represent the vertices of geometrical figures in a plane."),
                    ("predict", r"A fifth vertex $E$ is added. What are the new orders of $X$ and $Y$? Decide before you read on."),
                    ("text", r"Check: $X$ becomes $2 \times 5$ and $Y$ becomes $5 \times 2$."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg3"], summary="Constructing a matrix from a rule that uses a modulus."),
    qtopic(group="Exercise 3.1", qids=["ex3.1.q4", "ex3.1.q5", "ex3.1.q10"],
           summary="Constructing matrices from rules and counting matrices with restricted entries."),
    qtopic(group="Challenge on Order", qids=["m1.mcq1", "m1.mcq2", "m1.mcq3", "m1.ar", "m1.case", "m1.hots"],
           summary="Multiple choice, reasoning, case study and a deeper question on order and entries."),
    topic(
        name="Look Back: Order", sections=["3.2", "3.2.1"],
        objective="Summarise the ideas of order and position and test yourself against common mistakes.",
        summary="Key ideas, a common mistake with a counter example, and a self check.",
        concepts=[
            concept(
                name="Key Ideas on Order", role="reflect", pages="34 to 38", misconceptions=["MC1"],
                key_terms=["matrix", "order", "element"],
                blocks=[
                    ("summary", "A matrix is an ordered rectangular array of numbers or functions.\n"
                                r"With $m$ rows and $n$ columns its order is $m \times n$ and it has $mn$ elements." "\n"
                                r"$a_{ij}$ is the entry in row $i$ and column $j$." "\n"
                                r"All possible orders for $N$ elements come from the ordered pairs of natural numbers with product $N$." "\n"
                                "Points and the vertices of figures can be stored as matrices."),
                    ("watch_for", r"Mistake: an $m \times n$ matrix and an $n \times m$ matrix are the same thing." "\n"
                                  r"Counter example: a $2 \times 3$ matrix has $2$ rows and $3$ columns, while a $3 \times 2$ matrix has $3$ rows and $2$ columns. When $m \neq n$ they are different shapes."),
                    ("checklist", "I can state what a matrix is and name its rows, columns and entries.\n"
                                  "I can give the order of a matrix and the number of its elements.\n"
                                  r"I can find $a_{ij}$ in a given matrix." "\n"
                                  "I can build a matrix from a rule.\n"
                                  "I can write the vertices of a figure as a matrix."),
                ],
            ),
        ],
    ),
    qtopic(group="Exit Check on Order", qids=["m1.exit1", "m1.exit2", "m1.exit3"],
           summary="Three short questions to confirm order, entries and construction."),
]

MODULE = module(
    mid="M1", title="Matrices and Their Order", short="Order", sections="3.1, 3.2, 3.2.1", pages="34 to 38",
    summary="Why matrices are needed, what a matrix is, how its order and entries are named, how to build one from a rule, and how points and figures are stored as matrices.",
    objectives=[
        "State the definition of a matrix and identify its rows, columns and entries.",
        r"State the order of a matrix and locate the entry $a_{ij}$.",
        "Find all possible orders of a matrix with a given number of elements.",
        "Construct a matrix from a formula for its general element.",
        "Represent data, points and the vertices of figures as matrices.",
    ],
    success=[
        "I can write information from a table as a matrix and say what each entry means.",
        "I can give the order of any matrix and read any entry by its address.",
        "I can list every order possible for a given number of elements.",
        "I can construct a matrix from a rule.",
    ],
    minutes=150,
    recall=[
        (r"List all ordered pairs $(p, q)$ of natural numbers with $pq = 6$.", r"$(1, 6)$, $(2, 3)$, $(3, 2)$, $(6, 1)$.", "Class 6"),
        (r"Find the value of $|2 - 3 \times 4|$.", r"$10$", "Class 11"),
        (r"How many different strings of length $3$ can be made using only the digits $0$ and $1$?", r"$2^3 = 8$", "Class 11"),
    ],
    progression={
        "Hook": ("A photo of more than two million numbers that all change at once.", "Video C3-V101"),
        "Recall": ("Retrieval of factor pairs, modulus and counting; five question diagnostic on the prerequisites.", "Recall card and Starting Check"),
        "Explore": ("Students arrange notebook and pen data in two ways.", "Card: One Table, Two Arrangements"),
        "Understand": ("Order and the address of an entry through pictures of rows and columns.", "Video C3-V102"),
        "Formalise": ("Definition of a matrix, order, general array and notation.", "Teaching cards"),
        "Derive and Prove": (r"These pages have no theorem; students justify why there are $mn$ entries and why orders match factor pairs.", "Cards on order; question m1.hots"),
        "Apply": ("Solved examples, then building matrices from rules.", "Examples 1 to 3, tool C3-T101, partly worked examples"),
        "Practise": ("Reading entries, listing orders, constructing and counting matrices.", "Exercise 3.1 questions 1 to 5 and 10; video C3-V103"),
        "Challenge": ("MCQs, assertion and reason, library case study, a question on numbers with exactly three orders.", "Challenge on Order"),
        "Reflect": ("Summary, the shape mistake with a counter example, exit check.", "Look Back and Exit Check"),
    },
    misconceptions=["MC1"],
    topics=TOPICS,
    questions=QUESTIONS,
    exit_reveals=[
        ("m1.exit1", "Rows and columns are being exchanged when giving the order or reading an address."),
        ("m1.exit2", "The row number and column number are not substituted correctly, or the modulus is ignored."),
        ("m1.exit3", "Order is being treated as unordered, so reversed shapes are missed."),
    ],
)
