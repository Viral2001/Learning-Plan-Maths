# -*- coding: utf-8 -*-
"""M2: Types of Matrices and Equality (3.3, 3.3.1, pages 39 to 43)."""
from dsl import module, topic, qtopic, concept, q, video, tool15, diagram

# ------------------------------------------------------------------ videos
V201 = video(
    vid="C3-V201", title="The Family of Special Matrices", concept="Row, column, square, diagonal, scalar, identity and zero matrices",
    pages="39 to 41",
    objective="Classify a matrix by testing its order first and then its entries against each definition.",
    category="Concept explanation",
    scenes=[
        ("0:00-1:00", "First look only at the shape. One column makes a column matrix. One row makes a row matrix. Equal numbers of rows and columns make a square matrix.",
         r"A $4 \times 1$, a $1 \times 4$ and a $3 \times 3$ matrix drawn with their orders."),
        ("1:00-2:00", "In a square matrix the entries with equal row and column numbers form the diagonal, from top left to bottom right.",
         r"$\begin{bmatrix}1 & -3 & 1\\2 & 4 & -1\\3 & 5 & 6\end{bmatrix}$ with $1, 4, 6$ circled."),
        ("2:00-3:20", "Now demand that every entry off the diagonal is zero. That gives a diagonal matrix. The diagonal itself may hold any numbers, even zero.",
         r"$\begin{bmatrix}-1.1 & 0 & 0\\0 & 2 & 0\\0 & 0 & 3\end{bmatrix}$ with the off diagonal zeros shaded."),
        ("3:20-4:30", "Demand more: all diagonal entries equal to one constant k. That is a scalar matrix. Choose k equal to one and you have the identity matrix.",
         r"$\begin{bmatrix}\sqrt{3} & 0 & 0\\0 & \sqrt{3} & 0\\0 & 0 & \sqrt{3}\end{bmatrix}$, then $I_3$."),
        ("4:30-5:20", "A matrix whose entries are all zero is a zero matrix. It can have any order, square or not.",
         r"$[0]$, a $2 \times 2$ zero matrix and a $2 \times 3$ zero matrix, each labelled $O$."),
        ("5:20-6:00", "Put the square types together. Identity sits inside scalar, scalar inside diagonal, diagonal inside square. No arrow goes back.",
         "Four nested boxes with one example in each ring."),
    ],
    equations=[r"Diagonal: $b_{ij} = 0$ when $i \neq j$",
               r"Scalar: $b_{ij} = 0$ when $i \neq j$ and $b_{ij} = k$ when $i = j$",
               r"Identity: $a_{ij} = 1$ when $i = j$ and $0$ when $i \neq j$"],
    examples=["none: concept only"],
    pauses=[
        ("2:50", r"Is $\begin{bmatrix}0 & 0\\0 & 5\end{bmatrix}$ a diagonal matrix?",
         r"Yes. Both off diagonal entries are $0$, and a diagonal entry may be $0$."),
        ("4:25", r"Is $\begin{bmatrix}2 & 0\\0 & 3\end{bmatrix}$ a scalar matrix?",
         r"No. It is diagonal, but its diagonal entries $2$ and $3$ are not equal."),
    ],
    takeaway="Check the shape first, then the off diagonal zeros, then whether the diagonal entries are equal, then whether they equal one.",
    minutes=6,
    post_check=[
        (r"Which one is diagonal but not scalar: $\begin{bmatrix}4 & 0\\0 & 4\end{bmatrix}$ or $\begin{bmatrix}4 & 0\\0 & -4\end{bmatrix}$?",
         r"$\begin{bmatrix}4 & 0\\0 & -4\end{bmatrix}$"),
        ("Is every identity matrix a scalar matrix?", r"Yes, with $k = 1$."),
        (r"Is $\begin{bmatrix}0 & 0 & 0\end{bmatrix}$ a square matrix?", r"No. It is a $1 \times 3$ zero matrix."),
    ],
    summary="Builds the special matrices by adding one condition at a time, from shape to diagonal, scalar, identity and zero matrices, and shows how the types are nested.",
)

V202 = video(
    vid="C3-V202", title="When Are Two Matrices Equal?", concept="Equality of matrices and solving for unknown entries",
    pages="41 to 42",
    objective="Apply the two conditions of equality to turn one matrix equation into ordinary equations.",
    category="Concept explanation",
    scenes=[
        ("0:00-1:00", "Two matrices are equal when they have the same order and every entry matches its partner in the same position.",
         r"$\begin{bmatrix}2 & 3\\0 & 1\end{bmatrix}$ twice, then $\begin{bmatrix}3 & 2\\0 & 1\end{bmatrix}$ beside $\begin{bmatrix}2 & 3\\0 & 1\end{bmatrix}$ with the mismatched positions marked."),
        ("1:00-2:00", "Order is tested first. A row of three numbers is never equal to a column of the same three numbers.",
         r"$\begin{bmatrix}1 & 2 & 3\end{bmatrix}$ and $\begin{bmatrix}1\\2\\3\end{bmatrix}$ with orders $1 \times 3$ and $3 \times 1$."),
        ("2:00-3:30", "Here is a pair of three by three matrices. Nine positions give nine statements. Three are already true. The other six find the six unknowns.",
         r"The matrices of Example 4; positions are highlighted one at a time and $x + 3 = 0$, $z + 4 = 6$, $2y - 7 = 3y - 2$, $a - 1 = -3$, $0 = 2c + 2$, $b - 3 = 2b + 4$ are written beside them."),
        ("3:30-5:00", "Sometimes two positions share two unknowns. Pair those equations and solve them together, then check every position.",
         r"$2a + b = 4$, $a - 2b = -3$ give $a = 1$, $b = 2$; $5c - d = 11$, $4c + 3d = 24$ give $c = 3$, $d = 4$."),
    ],
    equations=[r"$A = B \Rightarrow a_{ij} = b_{ij}$ for all $i, j$, with $A$ and $B$ of the same order",
               r"$\begin{bmatrix}2a+b & a-2b\\5c-d & 4c+3d\end{bmatrix} = \begin{bmatrix}4 & -3\\11 & 24\end{bmatrix}$"],
    examples=["Example 4", "Example 5"],
    pauses=[
        ("1:30", r"Can a $2 \times 3$ matrix be equal to a $3 \times 2$ matrix?", "No. Their orders are different."),
        ("3:00", r"Solve $2y - 7 = 3y - 2$ before it is done on the board.", r"$y = -5$"),
    ],
    takeaway="Same order first, then one equation for every position.",
    minutes=5,
    post_check=[
        (r"If $\begin{bmatrix}x & 2\end{bmatrix} = \begin{bmatrix}5 & 2\end{bmatrix}$, what is $x$?", r"$5$"),
        (r"If two matrices of order $2 \times 3$ are equal, how many pairs of entries must agree?", r"$6$"),
    ],
    summary="States the two conditions of equality with examples and counter examples, then solves two matrix equations by comparing corresponding entries.",
)

V203 = video(
    vid="C3-V203", title="Unknowns from Equal Matrices", concept="Solving three kinds of equality problems",
    pages="42",
    objective="Find unknown entries when matching positions give direct, product and simultaneous equations.",
    category="Solved exercise",
    scenes=[
        ("0:00-0:40", "Both sides have the same order in each part, so match position with position.",
         "The three matrix equations written one below the other."),
        ("0:40-1:20", "In part one every unknown faces a number. Read the values directly.",
         r"$y = 4$, $z = 3$, $x = 1$."),
        ("1:20-2:50", "In part two the sum of x and y is six and their product is eight. These are the roots of a quadratic, and either one can be x.",
         r"$x + y = 6$, $xy = 8$, so $t^2 - 6t + 8 = 0$ and $(x, y) = (4, 2)$ or $(2, 4)$; also $5 + z = 5$ gives $z = 0$."),
        ("2:50-4:00", "In part three subtract equations to remove two unknowns at a time.",
         r"From $x + y + z = 9$: subtract $x + z = 5$ to get $y = 4$; subtract $y + z = 7$ to get $x = 2$; then $z = 3$."),
    ],
    equations=[r"$x + y = 6$, $xy = 8$", r"$x + y + z = 9$, $x + z = 5$, $y + z = 7$"],
    examples=["none: concept only"],
    pauses=[
        ("1:30", r"Two numbers add to $6$ and multiply to $8$. Write every ordered pair $(x, y)$.", r"$(4, 2)$ and $(2, 4)$."),
    ],
    takeaway="Write one equation for each position, and keep every solution the equations allow.",
    minutes=4,
    post_check=[
        (r"In part (ii), what is $z$?", r"$0$"),
        (r"In part (iii), what is $y$?", r"$4$"),
    ],
    summary="Solves three matrix equations for unknown entries, including one with two possible solutions and one that needs three simultaneous equations.",
)

# ------------------------------------------------------------------ tool and diagram
T201 = tool15(
    tid="C3-T201", title="Type Detective", concept="Types of matrices", pages="39 to 41",
    objective="Classify a matrix and change its entries so that it moves into or out of a chosen type.",
    purpose="This tool makes the nesting of square, diagonal, scalar and identity matrices visible.",
    tool_type="Algebraic operation explorer (classifier)", stage="Understand",
    interface=[
        r"Order selectors for rows and columns from $1$ to $4$.",
        "A matrix of editable cells that accept integers and fractions.",
        "A checklist with seven boxes: row, column, square, diagonal, scalar, identity, zero.",
        "A nested boxes picture (square, then diagonal, then scalar, then identity) with a marker that moves to the innermost box the matrix belongs to after checking.",
        "Buttons: Check, New matrix, Mission, Reset.",
        "A Mission panel with tasks such as: change exactly one entry so that this diagonal matrix becomes scalar.",
    ],
    actions=[
        "Study the given matrix, tick every type that applies and press Check.",
        "In Mission mode, change exactly one entry so that the matrix reaches the box named in the mission, and read which boxes it joined or left.",
        "Build four matrices: square but not diagonal, diagonal but not scalar, scalar but not identity, zero but not square.",
        "Change the order and find which boxes can no longer be ticked.",
    ],
    predict=[
        r"One off diagonal entry of $I_3$ is changed from $0$ to $5$. Which types will it lose?",
        r"Can a $1 \times 1$ matrix be a row matrix, a column matrix and a diagonal matrix at once?",
        r"Will a $3 \times 3$ zero matrix count as a scalar matrix?",
    ],
    notice="Every identity matrix is scalar, every scalar matrix is diagonal and every diagonal matrix is square, but none of these statements can be reversed.",
    feedback=[
        (r"Ticks scalar for $\begin{bmatrix}2 & 0\\0 & 3\end{bmatrix}$", r"Scalar needs equal diagonal entries. Compare $a_{11}$ and $a_{22}$."),
        (r"Ticks scalar for $\begin{bmatrix}2 & 2\\2 & 2\end{bmatrix}$", r"Equal entries everywhere is not enough. Every off diagonal entry must be $0$."),
        (r"Leaves diagonal unticked for $\begin{bmatrix}0 & 0\\0 & 5\end{bmatrix}$", "A zero on the diagonal is allowed. Only the off diagonal entries are required to be zero."),
        (r"Ticks diagonal for a $2 \times 3$ matrix", "Diagonal matrices are square. Check the order first."),
        ("All ticks correct", "Correct. Now change one entry, predict which boxes the matrix will leave or join, and check."),
    ],
    challenge=r"How many entries of a $3 \times 3$ diagonal matrix are forced to be $0$? Find the number for an $n \times n$ diagonal matrix.",
    rules=[
        r"Diagonal, scalar and identity apply only to square matrices; diagonal means $b_{ij} = 0$ whenever $i \neq j$.",
        r"A square zero matrix satisfies the definitions of diagonal and scalar (with $k = 0$) and must be marked so.",
        "A zero matrix may have any order, square or not.",
        r"A $1 \times 1$ matrix $[a]$ is row, column, square, diagonal and scalar; it is the identity when $a = 1$ and the zero matrix when $a = 0$.",
        "Entries are compared exactly, so equivalent fractions count as equal.",
        "A matrix that is not square lies outside all four boxes of the nested picture, and the marker is shown outside the Square box.",
        r"A mission is set only when changing one entry is enough. For order $n \ge 2$, no single change turns $I_n$ into a scalar matrix that is not the identity, or such a scalar matrix into $I_n$.",
    ],
    accessibility="Checklist items are large tap targets; each box of the nested picture carries its name in text; results use a symbol and words, not colour alone; cells are reachable by keyboard and announced by row and column.",
    minutes=8,
)

D_FAMILY = diagram(
    title="How the square types are nested",
    description=r"Four boxes one inside another, from outside to inside: Square, Diagonal, Scalar, Identity. Each ring shows one matrix that belongs to it but not to the box inside it: $\begin{bmatrix}1 & 2\\3 & 4\end{bmatrix}$ in the square ring, $\begin{bmatrix}2 & 0\\0 & 3\end{bmatrix}$ in the diagonal ring, $\begin{bmatrix}5 & 0\\0 & 5\end{bmatrix}$ in the scalar ring and $\begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$ in the identity box.",
    spec=r"Draw four rounded rectangles strictly nested. Label them at the top edge, outermost first: Square matrices, Diagonal matrices, Scalar matrices, Identity matrices. Place one $2 \times 2$ matrix in square brackets in each ring: outer ring rows (1, 2) and (3, 4); second ring rows (2, 0) and (0, 3); third ring rows (5, 0) and (0, 5); innermost box rows (1, 0) and (0, 1). Give each box a different outline colour and keep all labels in dark text.",
    alt="Nested boxes showing that identity matrices lie inside scalar, scalar inside diagonal and diagonal inside square matrices.",
    checks=["Identity is inside Scalar, Scalar inside Diagonal, Diagonal inside Square",
            "The example in the diagonal ring has unequal diagonal entries 2 and 3",
            "The example in the scalar ring has equal diagonal entries 5 and 5",
            "The example in the square ring has non zero off diagonal entries"],
    must_not_show=["overlapping circles", "arrows pointing from an outer type to an inner type"],
)

# ------------------------------------------------------------------ questions
QUESTIONS = [
    q(qid="eg4", kind="example", page=41, level="easy",
      question=r"If $\begin{bmatrix}x+3 & z+4 & 2y-7\\-6 & a-1 & 0\\b-3 & -21 & 0\end{bmatrix} = \begin{bmatrix}0 & 6 & 3y-2\\-6 & -3 & 2c+2\\2b+4 & -21 & 0\end{bmatrix}$" "\n"
               r"Find the values of $a$, $b$, $c$, $x$, $y$ and $z$.",
      steps=[r"The matrices are equal, so their corresponding elements are equal.",
             r"$x + 3 = 0$, $z + 4 = 6$, $2y - 7 = 3y - 2$.",
             r"$a - 1 = -3$, $0 = 2c + 2$, $b - 3 = 2b + 4$.",
             r"Solving these gives $x = -3$, $z = 2$, $y = -5$, $a = -2$, $c = -1$, $b = -7$.",
             r"The remaining positions, $-6 = -6$, $-21 = -21$ and $0 = 0$, are already true."],
      answer=r"$a = -2$, $b = -7$, $c = -1$, $x = -3$, $y = -5$, $z = 2$",
      verify=["eq(M([[x+3, z+4, 2*y-7], [-6, a-1, 0], [b-3, -21, 0]]).subs({a: -2, b: -7, c: -1, x: -3, y: -5, z: 2}), M([[0, 6, 3*y-2], [-6, -3, 2*c+2], [2*b+4, -21, 0]]).subs({a: -2, b: -7, c: -1, x: -3, y: -5, z: 2}))"]),
    q(qid="eg5", kind="example", page=41, level="medium",
      question=r"Find the values of $a$, $b$, $c$, and $d$ from the following equation:" "\n"
               r"$\begin{bmatrix}2a+b & a-2b\\5c-d & 4c+3d\end{bmatrix} = \begin{bmatrix}4 & -3\\11 & 24\end{bmatrix}$",
      steps=[r"By equality of matrices, equate corresponding elements: $2a + b = 4$, $a - 2b = -3$, $5c - d = 11$, $4c + 3d = 24$.",
             r"From the first, $b = 4 - 2a$. Then $a - 2(4 - 2a) = -3$ gives $5a = 5$, so $a = 1$ and $b = 2$.",
             r"From the third, $d = 5c - 11$. Then $4c + 3(5c - 11) = 24$ gives $19c = 57$, so $c = 3$ and $d = 4$."],
      answer=r"$a = 1$, $b = 2$, $c = 3$, $d = 4$",
      verify=["eq(M([[2*1+2, 1-2*2], [5*3-4, 4*3+3*4]]), M([[4, -3], [11, 24]]))"]),

    q(qid="ex3.1.q6", kind="exercise", page=42, level="medium", assign="a", video=V203,
      question="Find the values of $x$, $y$ and $z$ from the following equations:\n"
               r"(i) $\begin{bmatrix}4 & 3\\x & 5\end{bmatrix} = \begin{bmatrix}y & z\\1 & 5\end{bmatrix}$" "\n"
               r"(ii) $\begin{bmatrix}x+y & 2\\5+z & xy\end{bmatrix} = \begin{bmatrix}6 & 2\\5 & 8\end{bmatrix}$" "\n"
               r"(iii) $\begin{bmatrix}x+y+z\\x+z\\y+z\end{bmatrix} = \begin{bmatrix}9\\5\\7\end{bmatrix}$",
      steps=[r"(i) Matching positions: $y = 4$, $z = 3$, $x = 1$.",
             r"(ii) Matching positions: $x + y = 6$, $5 + z = 5$, $xy = 8$. So $z = 0$.",
             r"$x$ and $y$ are the roots of $t^2 - 6t + 8 = 0$, that is $(t - 2)(t - 4) = 0$. So $x = 4$, $y = 2$ or $x = 2$, $y = 4$. Both pairs satisfy all positions.",
             r"(iii) $x + y + z = 9$, $x + z = 5$, $y + z = 7$. Subtracting the second from the first gives $y = 4$; subtracting the third from the first gives $x = 2$.",
             r"Then $z = 5 - x = 3$."],
      answer=r"(i) $x = 1$, $y = 4$, $z = 3$. (ii) $x = 4$, $y = 2$, $z = 0$ or $x = 2$, $y = 4$, $z = 0$. (iii) $x = 2$, $y = 4$, $z = 3$.",
      verify=["eq(M([[4, 3], [x, 5]]).subs(x, 1), M([[y, z], [1, 5]]).subs({y: 4, z: 3}))",
              "eq(M([[4+2, 2], [5+0, 4*2]]), M([[6, 2], [5, 8]])) and eq(M([[2+4, 2], [5+0, 2*4]]), M([[6, 2], [5, 8]]))",
              "len(solve([x+y-6, 5+z-5, x*y-8], [x, y, z], dict=True)) == 2",
              "solve([x+y+z-9, x+z-5, y+z-7], [x, y, z]) == {x: 2, y: 4, z: 3}"]),
    q(qid="ex3.1.q7", kind="exercise", page=42, level="medium", assign="b",
      question="Find the value of $a$, $b$, $c$ and $d$ from the equation:\n"
               r"$\begin{bmatrix}a-b & 2a+c\\2a-b & 3c+d\end{bmatrix} = \begin{bmatrix}-1 & 5\\0 & 13\end{bmatrix}$",
      hints=["Write one equation for each of the four positions.",
             r"Which two of your equations contain only $a$ and $b$? Solve those first.",
             r"Once $a$ is known, one equation gives $c$, and then another gives $d$."],
      steps=[r"Equating corresponding elements: $a - b = -1$, $2a + c = 5$, $2a - b = 0$, $3c + d = 13$.",
             r"Subtract $a - b = -1$ from $2a - b = 0$: $a = 1$. Then $b = 2$.",
             r"From $2a + c = 5$: $c = 3$.",
             r"From $3c + d = 13$: $d = 4$."],
      answer=r"$a = 1$, $b = 2$, $c = 3$, $d = 4$",
      errors=[(r"$b = -2$", r"From $2a - b = 0$ we get $b = 2a$, which is positive when $a = 1$."),
              (r"$d = 22$", r"In $3c + d = 13$, move $3c$ across with a change of sign: $d = 13 - 9$.")],
      verify=["solve([a-b+1, 2*a+c-5, 2*a-b, 3*c+d-13], [a, b, c, d]) == {a: 1, b: 2, c: 3, d: 4}"]),
    q(qid="ex3.1.q8", kind="exercise", page=43, level="easy", assign="c",
      question=r"$A = [a_{ij}]_{m \times n}$ is a square matrix, if" "\n"
               r"(A) $m < n$" "\n" r"(B) $m > n$" "\n" r"(C) $m = n$" "\n" "(D) None of these",
      steps=["A square matrix has as many rows as columns.",
             r"Here there are $m$ rows and $n$ columns, so the condition is $m = n$."],
      answer=r"(C) $m = n$",
      verify=["M.zeros(3, 3).shape[0] == M.zeros(3, 3).shape[1]"]),
    q(qid="ex3.1.q9", kind="exercise", page=43, level="medium", assign="b",
      question="Which of the given values of $x$ and $y$ make the following pair of matrices equal\n"
               r"$\begin{bmatrix}3x+7 & 5\\y+1 & 2-3x\end{bmatrix}$, $\begin{bmatrix}0 & y-2\\8 & 4\end{bmatrix}$" "\n"
               r"(A) $x = \frac{-1}{3}$, $y = 7$" "\n" "(B) Not possible to find" "\n"
               r"(C) $y = 7$, $x = \frac{-2}{3}$" "\n" r"(D) $x = \frac{-1}{3}$, $y = \frac{-2}{3}$",
      hints=["Write all four equations, one for each position.",
             r"Two of them involve only $x$. Solve each one separately.",
             r"A single value of $x$ must satisfy every equation that contains it."],
      steps=[r"Equal matrices need $3x + 7 = 0$, $5 = y - 2$, $y + 1 = 8$, $2 - 3x = 4$.",
             r"The two equations in $y$ agree: $y = 7$.",
             r"But $3x + 7 = 0$ gives $x = -\frac{7}{3}$, while $2 - 3x = 4$ gives $x = -\frac{2}{3}$.",
             r"No single value of $x$ satisfies both, so the matrices cannot be made equal."],
      answer="(B) Not possible to find",
      errors=[(r"(C), taking $x = \frac{-2}{3}$ from one position only", r"Check it in the top left position: $3x + 7$ becomes $5$, not $0$."),
              (r"(A) or (D), with $x = \frac{-1}{3}$", r"Substitute back: neither $3x + 7 = 0$ nor $2 - 3x = 4$ holds for this value.")],
      verify=["solve(3*x + 7, x) == [R(-7, 3)] and solve(2 - 3*x - 4, x) == [R(-2, 3)]",
              "solve(y - 2 - 5, y) == [7] and solve(y + 1 - 8, y) == [7]"]),

    # challenge
    q(qid="m2.mcq1", kind="mcq", level="easy",
      question="Which of the following is a scalar matrix but not an identity matrix?\n"
               r"(A) $\begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$" "\n"
               r"(B) $\begin{bmatrix}5 & 0\\0 & 5\end{bmatrix}$" "\n"
               r"(C) $\begin{bmatrix}5 & 0\\0 & -5\end{bmatrix}$" "\n"
               r"(D) $\begin{bmatrix}5 & 5\\5 & 5\end{bmatrix}$",
      steps=["A scalar matrix has zeros off the diagonal and equal entries on it.",
             r"(B) does, with $k = 5 \neq 1$. (A) is the identity, (C) has unequal diagonal entries and (D) is not diagonal."],
      answer=r"(B) $\begin{bmatrix}5 & 0\\0 & 5\end{bmatrix}$",
      verify=["eq(M([[5, 0], [0, 5]]), 5*eye(2)) and M([[5, 0], [0, 5]]) != eye(2)"]),
    q(qid="m2.mcq2", kind="mcq", level="easy",
      question=r"If $\begin{bmatrix}x+y & 3\\4 & x-y\end{bmatrix} = \begin{bmatrix}7 & 3\\4 & 1\end{bmatrix}$, then $(x, y)$ equals" "\n"
               r"(A) $(3, 4)$" "\n" r"(B) $(7, 1)$" "\n" r"(C) $(5, 2)$" "\n" r"(D) $(4, 3)$",
      steps=[r"$x + y = 7$ and $x - y = 1$.",
             r"Adding gives $2x = 8$, so $x = 4$ and $y = 3$."],
      answer=r"(D) $(4, 3)$",
      verify=["solve([x+y-7, x-y-1], [x, y]) == {x: 4, y: 3}"]),
    q(qid="m2.mcq3", kind="mcq", level="medium",
      question=r"The matrix $\begin{bmatrix}0 & 0 & 0\\0 & 0 & 0\end{bmatrix}$ is" "\n"
               "(A) a zero matrix that is not square\n"
               "(B) a scalar matrix\n"
               "(C) a diagonal matrix\n"
               "(D) a row matrix",
      steps=[r"All entries are zero, so it is a zero matrix. Its order is $2 \times 3$, so it is not square.",
             "Diagonal and scalar matrices must be square, and a row matrix has only one row."],
      answer="(A) a zero matrix that is not square",
      verify=["M.zeros(2, 3).is_zero_matrix and M.zeros(2, 3).shape[0] != M.zeros(2, 3).shape[1]"]),
    q(qid="m2.ar", kind="ar", level="medium", competency=True,
      question="Assertion (A): Every scalar matrix is a diagonal matrix.\n"
               "Reason (R): Every identity matrix is a scalar matrix.\n"
               "Choose the correct option.\n"
               "(A) Both A and R are true and R is the correct explanation of A.\n"
               "(B) Both A and R are true but R is not the correct explanation of A.\n"
               "(C) A is true but R is false.\n"
               "(D) A is false but R is true.",
      steps=["A is true: a scalar matrix is by definition a diagonal matrix with equal diagonal entries.",
             r"R is true: an identity matrix is a scalar matrix with $k = 1$.",
             "R speaks about identity matrices. It gives no reason why scalar matrices are diagonal."],
      answer="(B) Both A and R are true but R is not the correct explanation of A.",
      verify=["(3*eye(3)).is_diagonal() and eye(3).is_diagonal()"]),
    q(qid="m2.case", kind="case", level="medium", competency=True,
      question=r"A display panel has $9$ lamps arranged in $3$ rows and $3$ columns. Its pattern is recorded as a $3 \times 3$ matrix in which $1$ means a lamp is on and $0$ means it is off." "\n"
               "(i) Only the three lamps on the diagonal from top left to bottom right are on. Write the matrix and name every special type it belongs to.\n"
               "(ii) All lamps are off. Name this matrix.\n"
               r"(iii) The pattern $\begin{bmatrix}x & 0 & 0\\0 & y & 0\\0 & 0 & 1\end{bmatrix}$ is the same as the pattern of part (i). Find $x$ and $y$." "\n"
               "(iv) How many different patterns have every lamp off the diagonal switched off?\n"
               "(v) How many of the patterns in part (iv) are scalar matrices?",
      steps=[r"(i) The matrix is $\begin{bmatrix}1 & 0 & 0\\0 & 1 & 0\\0 & 0 & 1\end{bmatrix} = I_3$: square, diagonal, scalar and identity.",
             r"(ii) It is the zero matrix $O$ of order $3 \times 3$. By the definitions it is also square, diagonal and scalar with $k = 0$.",
             r"(iii) Equal matrices have equal corresponding entries, so $x = 1$ and $y = 1$.",
             r"(iv) Each of the $3$ diagonal lamps is on or off independently: $2^3 = 8$ patterns.",
             r"(v) A scalar matrix needs the three diagonal entries equal: all $0$ or all $1$, so $2$ patterns."],
      answer=r"(i) $I_3$: square, diagonal, scalar, identity. (ii) The zero matrix $O$. (iii) $x = 1$, $y = 1$. (iv) $8$. (v) $2$.",
      verify=["len([1 for p in (0, 1) for s in (0, 1) for t in (0, 1)]) == 8",
              "len([1 for p in (0, 1) for s in (0, 1) for t in (0, 1) if p == s == t]) == 2"]),
    q(qid="m2.hots", kind="hots", level="hard",
      question=r"Find all values of $x$ and $y$ for which $\begin{bmatrix}x^2-1 & y^2-3y+2\\x+y-3 & 3\end{bmatrix}$ is a scalar matrix.",
      steps=[r"Both off diagonal entries must be $0$ and the two diagonal entries must be equal.",
             r"$y^2 - 3y + 2 = 0$ gives $y = 1$ or $y = 2$.",
             r"$x + y - 3 = 0$ gives $x = 3 - y$, so the candidates are $(x, y) = (2, 1)$ and $(1, 2)$.",
             r"$x^2 - 1 = 3$ needs $x^2 = 4$. Only $(2, 1)$ satisfies this."],
      answer=r"$x = 2$, $y = 1$, which gives $\begin{bmatrix}3 & 0\\0 & 3\end{bmatrix}$.",
      verify=["solve([y**2 - 3*y + 2, x + y - 3, x**2 - 4], [x, y], dict=True) == [{x: 2, y: 1}]"]),

    # exit check
    q(qid="m2.exit1", kind="exit", level="medium",
      question="Name every type among row, column, square, diagonal, scalar, identity and zero that applies to each matrix.\n"
               r"(i) $\begin{bmatrix}4 & 0\\0 & 4\end{bmatrix}$" "\n"
               r"(ii) $\begin{bmatrix}0 & 0 & 0\end{bmatrix}$",
      steps=[r"(i) It is $2 \times 2$, so square. Off diagonal entries are $0$, so diagonal. Diagonal entries are both $4$, so scalar. $4 \neq 1$, so not identity.",
             r"(ii) It has one row and all its entries are $0$. It is not square, since its order is $1 \times 3$."],
      answer="(i) Square, diagonal, scalar. (ii) Row, zero.",
      verify=["(4*eye(2)).is_diagonal() and 4*eye(2) != eye(2)", "M([[0, 0, 0]]).is_zero_matrix and M([[0, 0, 0]]).shape == (1, 3)"]),
    q(qid="m2.exit2", kind="exit", level="easy",
      question=r"Find $x$ and $y$ if $\begin{bmatrix}2x-1 & 4\\0 & y+3\end{bmatrix} = \begin{bmatrix}5 & 4\\0 & -2\end{bmatrix}$.",
      steps=[r"$2x - 1 = 5$ gives $x = 3$.",
             r"$y + 3 = -2$ gives $y = -5$."],
      answer=r"$x = 3$, $y = -5$",
      verify=["eq(M([[2*3-1, 4], [0, -5+3]]), M([[5, 4], [0, -2]]))"]),
    q(qid="m2.exit3", kind="exit", level="easy",
      question=r"Are $\begin{bmatrix}1 & 2 & 3\end{bmatrix}$ and $\begin{bmatrix}1\\2\\3\end{bmatrix}$ equal matrices? Give a reason.",
      steps=[r"The first has order $1 \times 3$ and the second has order $3 \times 1$.",
             "Equal matrices must first have the same order."],
      answer="No. Their orders are different, even though they hold the same numbers.",
      verify=["M([[1, 2, 3]]).shape != M([1, 2, 3]).shape"]),
]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name="Rows, Columns and Squares", sections=["3.3"],
        objective="Classify a matrix by its shape and identify the diagonal of a square matrix.",
        summary="Matrices are sorted by shape into column, row and square matrices, and the diagonal is introduced.",
        concepts=[
            concept(
                name="Sorting Matrices by Shape", role="explore", pages="39",
                objective="Compare matrices by their orders and group those that share a shape.", bloom="Analyse",
                key_terms=["order", "shape"],
                blocks=[
                    ("explore", "Here are six matrices.\n"
                                r"$P = \begin{bmatrix}3\\-1\\0\end{bmatrix}$, $Q = \begin{bmatrix}2 & 0 & 5 & 7\end{bmatrix}$, $R = \begin{bmatrix}1 & 2\\3 & 4\end{bmatrix}$" "\n"
                                r"$S = \begin{bmatrix}7\end{bmatrix}$, $T = \begin{bmatrix}0 & 0 & 0\\0 & 0 & 0\end{bmatrix}$, $U = \begin{bmatrix}5 & 0\\0 & 5\end{bmatrix}$" "\n"
                                "Write the order of each. Then make three groups: only one column, only one row, as many rows as columns."),
                    ("predict", "Can one matrix belong to more than one group? Can a matrix belong to none?"),
                    ("text", r"Check: one column: $P$ and $S$. One row: $Q$ and $S$. As many rows as columns: $R$, $S$ and $U$." "\n"
                             r"So $S$ belongs to all three groups and $T$, of order $2 \times 3$, belongs to none."),
                ],
            ),
            concept(
                name="Row, Column and Square Matrices", role="formalise", pages="39",
                objective="Define column, row and square matrices and name the diagonal elements of a square matrix.",
                bloom="Remember", refs=["D: column, row and square matrix", "Note: diagonal elements"],
                key_terms=["column matrix", "row matrix", "square matrix", "diagonal"],
                blocks=[
                    ("definition", "Column matrix. A matrix is said to be a column matrix if it has only one column.\n"
                                   r"For example, $A = \begin{bmatrix}0\\\sqrt{3}\\-1\\\frac{1}{2}\end{bmatrix}$ is a column matrix of order $4 \times 1$." "\n"
                                   r"In general, $A = [a_{ij}]_{m \times 1}$ is a column matrix of order $m \times 1$."),
                    ("definition", "Row matrix. A matrix is said to be a row matrix if it has only one row.\n"
                                   r"For example, $B = \begin{bmatrix}-\frac{1}{2} & \sqrt{5} & 2 & 3\end{bmatrix}_{1 \times 4}$ is a row matrix." "\n"
                                   r"In general, $B = [b_{ij}]_{1 \times n}$ is a row matrix of order $1 \times n$."),
                    ("definition", "Square matrix. A matrix in which the number of rows is equal to the number of columns is said to be a square matrix.\n"
                                   r"So an $m \times n$ matrix is square if $m = n$, and it is then known as a square matrix of order $n$." "\n"
                                   r"For example, $A = \begin{bmatrix}3 & -1 & 0\\\frac{3}{2} & 3\sqrt{2} & 1\\4 & 3 & -1\end{bmatrix}$ is a square matrix of order $3$." "\n"
                                   r"In general, $A = [a_{ij}]_{m \times m}$ is a square matrix of order $m$."),
                    ("note", r"If $A = [a_{ij}]$ is a square matrix of order $n$, the elements $a_{11}, a_{22}, \ldots, a_{nn}$ are said to constitute the diagonal of $A$." "\n"
                             r"Thus, if $A = \begin{bmatrix}1 & -3 & 1\\2 & 4 & -1\\3 & 5 & 6\end{bmatrix}$, the diagonal elements of $A$ are $1, 4, 6$."),
                    ("watch_for", r"The diagonal runs from the top left to the bottom right. In the matrix above, the entries $1, 4, 3$ along the other slant are not called the diagonal. A $2 \times 3$ matrix is not square, so we do not speak of its diagonal."),
                ],
            ),
        ],
    ),
    qtopic(group="Exercise 3.1", qids=["ex3.1.q8"], summary="The condition for a matrix to be square."),
    topic(
        name="Special Square Matrices", sections=["3.3"],
        objective="Distinguish diagonal, scalar, identity and zero matrices.",
        summary="Diagonal, scalar and identity matrices are built by adding one condition at a time, and the zero matrix is defined.",
        concepts=[
            concept(
                name="Diagonal and Scalar Matrices", role="formalise", pages="40",
                objective="Define diagonal and scalar matrices and test a given matrix against each definition.",
                bloom="Understand", videos=[V201], misconceptions=["MC2"],
                refs=["D: diagonal, scalar, identity and zero matrix"],
                key_terms=["diagonal matrix", "scalar matrix"],
                blocks=[
                    ("definition", r"Diagonal matrix. A square matrix $B = [b_{ij}]_{m \times m}$ is said to be a diagonal matrix if all its non diagonal elements are zero, that is, $b_{ij} = 0$ when $i \neq j$." "\n"
                                   r"For example, $A = [4]$, $B = \begin{bmatrix}-1 & 0\\0 & 2\end{bmatrix}$ and $C = \begin{bmatrix}-1.1 & 0 & 0\\0 & 2 & 0\\0 & 0 & 3\end{bmatrix}$ are diagonal matrices of order $1$, $2$ and $3$."),
                    ("definition", r"Scalar matrix. A diagonal matrix is said to be a scalar matrix if its diagonal elements are equal. That is, a square matrix $B = [b_{ij}]_{n \times n}$ is a scalar matrix if" "\n"
                                   r"$b_{ij} = 0$ when $i \neq j$," "\n"
                                   r"$b_{ij} = k$ when $i = j$, for some constant $k$." "\n"
                                   r"For example, $A = [3]$, $B = \begin{bmatrix}-1 & 0\\0 & -1\end{bmatrix}$ and $C = \begin{bmatrix}\sqrt{3} & 0 & 0\\0 & \sqrt{3} & 0\\0 & 0 & \sqrt{3}\end{bmatrix}$ are scalar matrices of order $1$, $2$ and $3$."),
                    ("watch_for", "Two tests that are often skipped.\n"
                                  r"$\begin{bmatrix}2 & 0\\0 & 3\end{bmatrix}$ is diagonal but not scalar, because the diagonal entries differ." "\n"
                                  r"$\begin{bmatrix}2 & 2\\2 & 2\end{bmatrix}$ has all entries equal but is not scalar, because it is not even diagonal." "\n"
                                  r"Also, a diagonal entry may itself be $0$: $\begin{bmatrix}0 & 0\\0 & 5\end{bmatrix}$ is a diagonal matrix."),
                ],
            ),
            concept(
                name="Identity and Zero Matrices", role="formalise", pages="40 to 41",
                objective="Define identity and zero matrices and relate the identity matrix to scalar matrices.",
                bloom="Understand", tool=T201, diagrams=[D_FAMILY], misconceptions=["MC2"],
                refs=["D: diagonal, scalar, identity and zero matrix"],
                key_terms=["identity matrix", "zero matrix", "null matrix"],
                blocks=[
                    ("definition", r"Identity matrix. A square matrix in which the elements in the diagonal are all $1$ and the rest are all zero is called an identity matrix. In other words, $A = [a_{ij}]_{n \times n}$ is an identity matrix if" "\n"
                                   r"$a_{ij} = \begin{cases}1 & \text{if } i = j\\0 & \text{if } i \neq j\end{cases}$" "\n"
                                   r"We denote the identity matrix of order $n$ by $I_n$. When the order is clear from the context, we write $I$." "\n"
                                   r"For example, $[1]$, $\begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$ and $\begin{bmatrix}1 & 0 & 0\\0 & 1 & 0\\0 & 0 & 1\end{bmatrix}$ are identity matrices of order $1$, $2$ and $3$."),
                    ("remark", r"A scalar matrix is an identity matrix when $k = 1$. Every identity matrix is a scalar matrix, but a scalar matrix with $k \neq 1$ is not an identity matrix."),
                    ("definition", "Zero matrix. A matrix is said to be a zero matrix, or null matrix, if all its elements are zero.\n"
                                   r"For example, $[0]$, $\begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$, $\begin{bmatrix}0 & 0 & 0\\0 & 0 & 0\end{bmatrix}$ and $\begin{bmatrix}0 & 0\end{bmatrix}$ are all zero matrices." "\n"
                                   r"We denote a zero matrix by $O$. Its order is clear from the context."),
                    ("watch_for", r"A zero matrix need not be square. When it is square, all its off diagonal entries are $0$ and its diagonal entries are equal, so by the definitions it is also diagonal and scalar, with $k = 0$."),
                    ("teaching_example", r"Partly worked. Which types does $A = \begin{bmatrix}-4 & 0\\0 & -4\end{bmatrix}$ belong to?" "\n"
                                         "Step 1: $A$ has ____ rows and ____ columns, so it is square.\n"
                                         r"Step 2: $a_{12} = $ ____ and $a_{21} = $ ____, so $A$ is ____." "\n"
                                         r"Step 3: $a_{11} = a_{22} = $ ____, so $A$ is ____." "\n"
                                         "Step 4: is it an identity matrix? ____, because ____.\n"
                                         r"Check: $2$ and $2$; $0$ and $0$, diagonal; $-4$, scalar; no, because $k = -4$ and not $1$."),
                ],
            ),
        ],
    ),
    topic(
        name="Equality of Matrices", sections=["3.3.1"],
        objective="Use the equality of matrices to find unknown entries.",
        summary="The two conditions for equal matrices, and how one matrix equation becomes several ordinary equations.",
        concepts=[
            concept(
                name="Two Conditions for Equality", role="formalise", pages="41",
                objective="State the two conditions under which two matrices are equal.", bloom="Understand",
                refs=["Definition 2"],
                key_terms=["equal matrices", "corresponding elements"],
                blocks=[
                    ("definition", "Definition. Two matrices $A = [a_{ij}]$ and $B = [b_{ij}]$ are said to be equal if\n"
                                   "(i) they are of the same order, and\n"
                                   r"(ii) each element of $A$ is equal to the corresponding element of $B$, that is, $a_{ij} = b_{ij}$ for all $i$ and $j$." "\n"
                                   r"Symbolically, if two matrices $A$ and $B$ are equal, we write $A = B$."),
                    ("text", r"For example, $\begin{bmatrix}2 & 3\\0 & 1\end{bmatrix}$ and $\begin{bmatrix}2 & 3\\0 & 1\end{bmatrix}$ are equal matrices." "\n"
                             r"But $\begin{bmatrix}3 & 2\\0 & 1\end{bmatrix}$ and $\begin{bmatrix}2 & 3\\0 & 1\end{bmatrix}$ are not equal: the first row holds the same numbers in different positions."),
                    ("text", r"If $\begin{bmatrix}x & y\\z & a\\b & c\end{bmatrix} = \begin{bmatrix}-1.5 & 0\\2 & \sqrt{6}\\3 & 2\end{bmatrix}$, then $x = -1.5$, $y = 0$, $z = 2$, $a = \sqrt{6}$, $b = 3$ and $c = 2$."),
                    ("watch_for", r"$\begin{bmatrix}1 & 2 & 3\end{bmatrix}$ and $\begin{bmatrix}1\\2\\3\end{bmatrix}$ are not equal. Their orders, $1 \times 3$ and $3 \times 1$, are different, so the entries are never compared."),
                ],
            ),
            concept(
                name="One Matrix Equation, Many Equations", role="apply", pages="41 to 43",
                objective="Solve for unknowns by writing one equation for each position of two equal matrices.",
                bloom="Apply", videos=[V202],
                key_terms=["simultaneous equations", "consistency"],
                blocks=[
                    ("text", r"An equation between two matrices of order $m \times n$ is really $mn$ ordinary equations, one for each position. Solve them together."),
                    ("teaching_example", r"Partly worked. Find $x$ and $y$ if $\begin{bmatrix}x+1 & 2y\\x-y & 5\end{bmatrix} = \begin{bmatrix}4 & 8\\-1 & 5\end{bmatrix}$." "\n"
                                         r"Step 1: position $(1, 1)$ gives $x + 1 = 4$, so $x = $ ____." "\n"
                                         r"Step 2: position $(1, 2)$ gives ____, so $y = $ ____." "\n"
                                         r"Step 3: check position $(2, 1)$: $x - y = $ ____, which must equal $-1$." "\n"
                                         r"Check: $x = 3$; $2y = 8$, $y = 4$; $3 - 4 = -1$."),
                    ("watch_for", "Check every position, not only the ones you used.\n"
                                  r"$\begin{bmatrix}x & 1\\x & 2\end{bmatrix} = \begin{bmatrix}3 & 1\\4 & 2\end{bmatrix}$ asks for $x = 3$ and $x = 4$ together, so no value of $x$ makes these matrices equal."),
                    ("remark", "A matrix equation may also have more than one solution, for instance when two unknowns are multiplied in one of the entries. Report all of them."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg4", "eg5"], summary="Finding unknowns from equal matrices."),
    qtopic(group="Exercise 3.1", qids=["ex3.1.q6", "ex3.1.q7", "ex3.1.q9"],
           summary="Solving matrix equations by comparing corresponding entries."),
    qtopic(group="Challenge on Types and Equality", qids=["m2.mcq1", "m2.mcq2", "m2.mcq3", "m2.ar", "m2.case", "m2.hots"],
           summary="Multiple choice, reasoning, case study and a deeper question on types and equality."),
    topic(
        name="Look Back: Types and Equality", sections=["3.3", "3.3.1"],
        objective="Summarise the types of matrices and the test for equality, and correct common mistakes.",
        summary="Key ideas on types and equality, common mistakes with counter examples, and a self check.",
        concepts=[
            concept(
                name="Key Ideas on Types and Equality", role="reflect", pages="39 to 43", misconceptions=["MC2"],
                key_terms=["diagonal", "scalar", "identity", "zero", "equality"],
                blocks=[
                    ("summary", r"Column matrix $[a_{ij}]_{m \times 1}$; row matrix $[a_{ij}]_{1 \times n}$; square matrix when $m = n$." "\n"
                                r"Diagonal: $a_{ij} = 0$ for $i \neq j$. Scalar: diagonal with every diagonal entry equal to $k$. Identity: scalar with $k = 1$. Zero: every entry $0$." "\n"
                                r"$A = B$ when they have the same order and $a_{ij} = b_{ij}$ for all $i$ and $j$."),
                    ("watch_for", "Mistake: diagonal, scalar and identity matrices are all the same thing.\n"
                                  r"Counter example: $\begin{bmatrix}2 & 0\\0 & 3\end{bmatrix}$ is diagonal but not scalar, so not an identity matrix."),
                    ("watch_for", "Mistake: a matrix with all entries equal is scalar, or a scalar matrix need not be diagonal.\n"
                                  r"Counter example: $\begin{bmatrix}2 & 2\\2 & 2\end{bmatrix}$ is not diagonal, so it is not scalar. Every scalar matrix is diagonal."),
                    ("checklist", "I can recognise column, row and square matrices and name the diagonal.\n"
                                  "I can tell diagonal, scalar, identity and zero matrices apart.\n"
                                  "I can state the two conditions for equality.\n"
                                  "I can solve for unknowns in a matrix equation and check every position."),
                ],
            ),
        ],
    ),
    qtopic(group="Exit Check on Types and Equality", qids=["m2.exit1", "m2.exit2", "m2.exit3"],
           summary="Three short questions to confirm types and equality."),
]

MODULE = module(
    mid="M2", title="Types of Matrices and Equality", short="Types and Equality", sections="3.3, 3.3.1",
    pages="39 to 43",
    summary="Column, row, square, diagonal, scalar, identity and zero matrices, and the equality of matrices used to find unknown entries.",
    objectives=[
        "Classify a matrix as column, row or square and identify its diagonal elements.",
        "Define and distinguish diagonal, scalar, identity and zero matrices.",
        "State when two matrices are equal.",
        "Find unknown entries using the equality of matrices.",
    ],
    success=[
        "I can name every type a given matrix belongs to.",
        "I can give an example that is diagonal but not scalar, and scalar but not identity.",
        "I can decide whether two matrices are equal.",
        "I can solve for unknowns from a matrix equation and notice when no solution exists.",
    ],
    minutes=130,
    recall=[
        (r"A matrix has $3$ rows and $5$ columns. State its order and the number of its elements.",
         r"Order $3 \times 5$, with $15$ elements.", "previous module"),
        (r"In $A = \begin{bmatrix}2 & 7 & -1\\4 & 0 & 6\end{bmatrix}$, what are $a_{12}$ and $a_{21}$?",
         r"$a_{12} = 7$ and $a_{21} = 4$.", "previous module"),
        (r"Solve $t^2 - 5t + 6 = 0$.", r"$t = 2$ or $t = 3$.", "Class 10"),
        (r"What is the principal value of $\sin^{-1}\left(\frac{1}{2}\right)$?", r"$\frac{\pi}{6}$", "Chapter 2"),
    ],
    progression={
        "Hook": ("Six small matrices to be sorted by shape; one of them fits every group.", "Card: Sorting Matrices by Shape"),
        "Recall": ("Order and address of an entry from the previous module, a quadratic and a principal value.", "Recall block"),
        "Explore": ("Students sort matrices, then move a matrix between types by changing entries.", "Sorting card; tool C3-T201"),
        "Understand": ("Types built by adding one condition at a time.", "Video C3-V201; nesting diagram"),
        "Formalise": ("Definitions of the seven types and Definition 2 of equality.", "Teaching cards"),
        "Derive and Prove": ("No theorem in these pages; students argue from the definitions why identity lies inside scalar and scalar inside diagonal.", "Remark card; assertion and reason item"),
        "Apply": ("Solving unknowns from equal matrices.", "Video C3-V202; Examples 4 and 5; partly worked examples"),
        "Practise": ("Square matrix condition and equations from equal matrices.", "Exercise 3.1 questions 6 to 9; video C3-V203"),
        "Challenge": ("MCQs, assertion and reason, lamp panel case study, a scalar matrix with conditions.", "Challenge on Types and Equality"),
        "Reflect": ("Summary, two mistakes with counter examples, exit check.", "Look Back and Exit Check"),
    },
    misconceptions=["MC2"],
    topics=TOPICS,
    questions=QUESTIONS,
    exit_reveals=[
        ("m2.exit1", "The types are being treated as exclusive or as the same, or the square condition is being skipped."),
        ("m2.exit2", "Corresponding positions are not being matched, or a linear equation is being solved with a sign error."),
        ("m2.exit3", "Matrices are being compared by the numbers they contain and not by order and position."),
    ],
)
