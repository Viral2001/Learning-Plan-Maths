# -*- coding: utf-8 -*-
"""M3: Addition, Subtraction and Scalar Multiplication (3.4.1 to 3.4.4, pages 43 to 50)."""
from dsl import module, topic, qtopic, concept, q, video, tool15

# ------------------------------------------------------------------ videos
V301 = video(
    vid="C3-V301", title="Adding, Scaling and Subtracting Matrices",
    concept="Sum, scalar multiple, negative and difference of matrices", pages="43 to 46",
    objective="Compute sums, scalar multiples and differences of matrices and say when a sum is not defined.",
    category="Concept explanation",
    scenes=[
        ("0:00-1:20", "Fatima has two shoe factories. To total them we add boys in category one to boys in category one, and so on. Every number has exactly one partner.",
         r"$\begin{bmatrix}80 & 60\\75 & 65\\90 & 85\end{bmatrix}$ and $\begin{bmatrix}90 & 50\\70 & 55\\75 & 75\end{bmatrix}$; partners highlighted, then $\begin{bmatrix}170 & 110\\145 & 120\\165 & 160\end{bmatrix}$."),
        ("1:20-2:30", "So the sum is defined entry by entry, and only for matrices of the same order. Try a two by two with a two by three: one whole column is left without partners.",
         r"$c_{ij} = a_{ij} + b_{ij}$; then $\begin{bmatrix}2 & 3\\1 & 0\end{bmatrix}$ over $\begin{bmatrix}1 & 2 & 3\\1 & 0 & 1\end{bmatrix}$ with the unmatched column crossed."),
        ("2:30-3:30", "Surds are added like any other numbers. Unlike terms simply stay as a sum.",
         r"Example 6 worked entry by entry: $\sqrt{3} + 2$, $1 + \sqrt{5}$, $-1 + 1 = 0$ and so on."),
        ("3:30-4:50", "Fatima doubles production at factory A. Every entry is multiplied by two. In general k times A multiplies each entry by the number k.",
         r"$2\begin{bmatrix}80 & 60\\75 & 65\\90 & 85\end{bmatrix} = \begin{bmatrix}160 & 120\\150 & 130\\180 & 170\end{bmatrix}$, then $kA = [k a_{ij}]$."),
        ("4:50-5:50", "Taking k equal to minus one gives the negative of a matrix. A minus B means A plus the negative of B.",
         r"$-A = (-1)A$ and $A - B = A + (-1)B$."),
        ("5:50-7:00", "Now combine them. Double A, then add the negative of B, one position at a time.",
         r"Example 7: $2A - B = \begin{bmatrix}-1 & 5 & 3\\5 & 6 & 0\end{bmatrix}$ built entry by entry."),
    ],
    equations=[r"$A + B = [a_{ij} + b_{ij}]_{m \times n}$", r"$kA = [k a_{ij}]_{m \times n}$",
               r"$-A = (-1)A$, $A - B = A + (-1)B$"],
    examples=["Example 6", "Example 7"],
    pauses=[
        ("2:00", r"Can $\begin{bmatrix}2 & 3\\1 & 0\end{bmatrix}$ be added to $\begin{bmatrix}1 & 2 & 3\\1 & 0 & 1\end{bmatrix}$?",
         r"No. The orders $2 \times 2$ and $2 \times 3$ are different."),
        ("4:30", r"Compute $3\begin{bmatrix}1 & -2\\0 & 4\end{bmatrix}$.", r"$\begin{bmatrix}3 & -6\\0 & 12\end{bmatrix}$"),
        ("6:10", r"Before it appears, compute the first row of $2A - B$ for $A = \begin{bmatrix}1 & 2 & 3\\2 & 3 & 1\end{bmatrix}$ and $B = \begin{bmatrix}3 & -1 & 3\\-1 & 0 & 2\end{bmatrix}$.",
         r"$-1, 5, 3$"),
    ],
    takeaway="Sums and scalar multiples act position by position, and a sum needs equal orders.",
    minutes=7,
    post_check=[
        (r"If $A = \begin{bmatrix}1 & -2\end{bmatrix}$, what is $-3A$?", r"$\begin{bmatrix}-3 & 6\end{bmatrix}$"),
        (r"Is the sum of a $3 \times 2$ and a $2 \times 3$ matrix defined?", "No."),
        (r"If $A = \begin{bmatrix}4 & 1\end{bmatrix}$ and $B = \begin{bmatrix}1 & 5\end{bmatrix}$, what is $A - B$?",
         r"$\begin{bmatrix}3 & -4\end{bmatrix}$"),
    ],
    summary="Uses two shoe factories to define the sum and the scalar multiple of matrices, then the negative and the difference, with two worked examples and a case where no sum exists.",
)

V302 = video(
    vid="C3-V302", title="Why the Laws of Matrix Algebra Hold",
    concept="Proofs of the addition laws and the scalar multiplication laws", pages="46 to 47",
    objective="Prove the laws of matrix addition and scalar multiplication by following one general entry.",
    category="Mathematical derivation and proof",
    scenes=[
        ("0:00-1:00", "Two matrices are equal when they have the same order and the same entry in every position. So to prove a matrix law we follow one general entry.",
         r"Two grids with the position $(i, j)$ lit in both; $A = [a_{ij}]$, $B = [b_{ij}]$."),
        ("1:00-2:20", "For A plus B the entry is a plus b. Numbers can be swapped, so this equals b plus a, which is the entry of B plus A.",
         r"$[a_{ij} + b_{ij}] = [b_{ij} + a_{ij}]$ with the reason written beside the step."),
        ("2:20-3:40", "With three matrices only the grouping changes. One step needs a law of numbers: pause and name it. It is the associative law of addition.",
         r"$[(a_{ij} + b_{ij}) + c_{ij}] = [a_{ij} + (b_{ij} + c_{ij})]$."),
        ("3:40-4:40", "Adding the zero matrix adds nothing to any entry. Adding the negative cancels every entry.",
         r"$A + O = O + A = A$ and $A + (-A) = (-A) + A = O$."),
        ("4:40-5:50", "A scalar passes into every entry. There the ordinary distributive law shares it between a and b.",
         r"$k(A + B) = [k(a_{ij} + b_{ij})] = [k a_{ij} + k b_{ij}] = kA + kB$."),
        ("5:50-7:00", "Two scalars on one matrix work the same way. These six laws are what let us solve matrix equations.",
         r"$(k + l)A = [(k + l)a_{ij}] = [k a_{ij} + l a_{ij}] = kA + lA$."),
    ],
    equations=[r"$A + B = B + A$, $(A + B) + C = A + (B + C)$",
               r"$A + O = O + A = A$, $A + (-A) = (-A) + A = O$",
               r"$k(A + B) = kA + kB$, $(k + l)A = kA + lA$"],
    examples=["none: concept only"],
    pauses=[
        ("1:30", r"Which property of numbers lets us write $a_{ij} + b_{ij} = b_{ij} + a_{ij}$?", "Commutativity of addition."),
        ("3:00", r"Which law of numbers justifies the step $(a_{ij} + b_{ij}) + c_{ij} = a_{ij} + (b_{ij} + c_{ij})$?",
         "The associative law of addition."),
        ("5:10", r"Write the $(i, j)$th entry of $k(A + B)$ in two ways.", r"$k(a_{ij} + b_{ij}) = k a_{ij} + k b_{ij}$"),
    ],
    takeaway="Every law of matrix addition and scalar multiplication is a law of numbers applied in each position.",
    minutes=7,
    post_check=[
        (r"What is $A + (-A)$ for a $2 \times 3$ matrix $A$?", r"The $2 \times 3$ zero matrix."),
        (r"Which law of numbers proves $(k + l)A = kA + lA$?", "The distributive law."),
    ],
    summary="Proves the commutative, associative, identity and inverse laws of matrix addition and both laws of scalar multiplication by following a general entry.",
)

V303 = video(
    vid="C3-V303", title="Finding Two Unknown Matrices", concept="Simultaneous matrix equations", pages="59",
    objective=r"Solve a pair of linear matrix equations in $X$ and $Y$ by elimination.",
    category="Solved exercise",
    scenes=[
        ("0:00-0:30", "Two unknown matrices and two equations. Treat X and Y like unknowns in a pair of linear equations.",
         r"Both parts written, with the right hand sides boxed."),
        ("0:30-1:40", "In part one, add the equations to remove Y, then halve. Subtract them to remove X, then halve.",
         r"$X = \begin{bmatrix}5 & 0\\1 & 4\end{bmatrix}$, $Y = \begin{bmatrix}2 & 0\\1 & 1\end{bmatrix}$."),
        ("1:40-3:20", "In part two, call the right sides P and Q. Pause and choose the multiples that remove X. Three P minus two Q removes X and leaves five Y. Three Q minus two P removes Y and leaves five X.",
         r"$2X + 3Y = P$, $3X + 2Y = Q$; $5Y = 3P - 2Q$, $5X = 3Q - 2P$; then the entries."),
        ("3:20-4:00", "Always put the answers back into one of the given equations.",
         r"One position of $2X + 3Y$ checked: $2 \times \frac{2}{5} + 3 \times \frac{2}{5} = 2$."),
    ],
    equations=[r"$X + Y$ and $X - Y$ given", r"$2X + 3Y = P$, $3X + 2Y = Q$"],
    examples=["none: concept only"],
    pauses=[
        ("1:50", r"Which multiples of $2X + 3Y = P$ and $3X + 2Y = Q$ should be subtracted to remove $X$?",
         r"$3$ times the first minus $2$ times the second, giving $5Y = 3P - 2Q$."),
    ],
    takeaway="Eliminate one unknown matrix with scalar multiples, exactly as with numbers, then check.",
    minutes=4,
    post_check=[
        (r"In part (i), what is the entry in row $2$, column $1$ of $X$?", r"$1$"),
        (r"In part (ii), what is the entry in row $2$, column $2$ of $Y$?", r"$-2$"),
    ],
    summary="Solves two pairs of simultaneous matrix equations, first by adding and subtracting and then by elimination with scalar multiples, and checks one entry.",
)

V304 = video(
    vid="C3-V304", title="Unknown Entries on Both Sides", concept="Unknown entries from a matrix equation", pages="59",
    objective="Find unknown entries that appear on both sides of a matrix equation.",
    category="Solved exercise",
    scenes=[
        ("0:00-0:50", "Do not compare yet. First make each side a single matrix: multiply by three on the left and add on the right.",
         r"$\begin{bmatrix}3x & 3y\\3z & 3w\end{bmatrix} = \begin{bmatrix}x + 4 & 6 + x + y\\-1 + z + w & 2w + 3\end{bmatrix}$"),
        ("0:50-2:20", "Compare position by position and look at the four equations. Pause. Two of them hold a single unknown each, so solve those first.",
         r"$3x = x + 4$ gives $x = 2$; $3w = 2w + 3$ gives $w = 3$."),
        ("2:20-3:30", "Now substitute into the other two equations, and verify in the original matrices.",
         r"$3y = 6 + x + y$ gives $y = 4$; $3z = -1 + z + w$ gives $z = 1$."),
    ],
    equations=[r"$3\begin{bmatrix}x & y\\z & w\end{bmatrix} = \begin{bmatrix}x & 6\\-1 & 2w\end{bmatrix} + \begin{bmatrix}4 & x + y\\z + w & 3\end{bmatrix}$"],
    examples=["none: concept only"],
    pauses=[
        ("1:00", "Which two of the four equations contain only one unknown?", r"$3x = x + 4$ and $3w = 2w + 3$."),
    ],
    takeaway="Reduce each side to one matrix, then use equality and solve the simplest equations first.",
    minutes=3.5,
    post_check=[
        (r"What is the value of $y$?", r"$4$"),
        (r"What is the value of $z$?", r"$1$"),
    ],
    summary="Finds four unknown entries that appear on both sides of a matrix equation by first reducing each side to a single matrix.",
)

# ------------------------------------------------------------------ tool
T301 = tool15(
    tid="C3-T301", title="Matrix Mixer", concept="Addition, scalar multiplication, their laws and matrix equations",
    pages="43 to 49",
    objective=r"Predict and compute $kA + lB$ entry by entry and use the laws to solve for an unknown matrix.",
    purpose="This tool makes the position by position action of addition and scalar multiplication visible.",
    tool_type="Algebraic operation explorer with a step by step solver", stage="Apply",
    interface=[
        r"Editable matrices $A$, $B$ and $C$ with order selectors from $1$ to $3$ rows and columns.",
        r"Steppers for the scalars $k$ and $l$ from $-5$ to $5$ in steps of $0.5$.",
        r"A result panel that shows $kA$, $lB$ and $kA + lB$. Tapping a result cell lights its source cells and writes the arithmetic.",
        r"Mix mode: build $kA + lB$ and predict cells before they are revealed.",
        r"Laws mode: both sides of $A + B = B + A$, $(A + B) + C = A + (B + C)$, $k(A + B) = kA + kB$ and $(k + l)A = kA + lA$ shown side by side.",
        r"Target mode: a target matrix $T$ is given and the student chooses $k$ and $l$ so that $kA + lB = T$.",
        r"Solve mode: an equation such as $2A + 3X = 5B$ with buttons for moves (add a matrix to both sides, multiply both sides by a scalar typed as an integer or a fraction). Each accepted move is labelled with the law that allows it.",
    ],
    actions=[
        r"In Mix mode, set $k$ and $l$, predict one entry of $kA + lB$ and then reveal it.",
        r"Change the order of $B$ and read what the result panel says.",
        "In Laws mode, edit entries and compare the two sides cell by cell.",
        "In Target mode, find the scalars, or use the equations from two or more cells to show that no scalars work.",
        r"In Solve mode, choose moves one at a time until $X$ stands alone, then compute $X$.",
    ],
    predict=[
        r"What will the tool show for $A + B$ when $A$ is $2 \times 3$ and $B$ is $3 \times 2$?",
        r"With $k = 1$ and $l = -1$, which operation does the result show?",
        r"If $B = 2A$, which choices of $k$ and $l$ make $kA + lB$ the zero matrix?",
    ],
    notice="Sums and scalar multiples work position by position, a sum exists only for equal orders, the laws hold for every choice of entries, and each move in solving a linear matrix equation rests on a law.",
    feedback=[
        ("A predicted entry is correct", "Right. Check which two source entries produced it."),
        (r"The prediction uses one scalar for both matrices", r"Each matrix has its own scalar. Find $k a_{ij}$ and $l b_{ij}$ separately, then add."),
        ("The student tries to add matrices of different orders", "There is no sum here: some entries have no partner. Make the orders equal."),
        (r"A sign error when $l$ is negative", r"A negative scalar changes the sign of every entry of $B$, including entries that were already negative."),
        (r"In Solve mode, only $3X$ is multiplied by $\frac{1}{3}$", r"A scalar must multiply every term on both sides. Either do that, or move $2A$ first."),
    ],
    challenge=r"Take $A = \begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$, $B = \begin{bmatrix}1 & 1\\1 & 1\end{bmatrix}$. Explain why no $k$ and $l$ give $kA + lB = \begin{bmatrix}3 & 1\\2 & 3\end{bmatrix}$.",
    rules=[
        r"$A + B$ is defined only when $A$ and $B$ have the same order; the tool shows not defined and never pads with zeros.",
        r"$kA$ is defined for every matrix and every real number $k$; $0A = O$ of the same order and $(-1)A = -A$.",
        r"$A - B = A + (-1)B$, so in general $A - B \neq B - A$.",
        "Arithmetic is exact, with fractions kept as fractions.",
        r"Target mode must report whether there is one pair $(k, l)$, no pair, or infinitely many pairs (for instance when $B$ is a multiple of $A$ and $T$ is reachable).",
        r"Solve mode accepts any valid sequence of moves that isolates $X$, and refuses division by a matrix.",
    ],
    accessibility="Large steppers and cells for touch use; highlighted source cells also get a thick outline and a text label, so colour is not the only cue; keyboard control for every button; panels stack vertically on a phone.",
    minutes=12,
)

# ------------------------------------------------------------------ questions
QUESTIONS = [
    q(qid="eg6", kind="example", page=44, level="easy",
      question=r"Given $A = \begin{bmatrix}\sqrt{3} & 1 & -1\\2 & 3 & 0\end{bmatrix}$ and $B = \begin{bmatrix}2 & \sqrt{5} & 1\\-2 & 3 & \frac{1}{2}\end{bmatrix}$, find $A + B$.",
      steps=[r"$A$ and $B$ are both of order $2 \times 3$, so $A + B$ is defined.",
             r"Add corresponding elements: $A + B = \begin{bmatrix}2 + \sqrt{3} & 1 + \sqrt{5} & 1 - 1\\2 - 2 & 3 + 3 & 0 + \frac{1}{2}\end{bmatrix}$."],
      answer=r"$A + B = \begin{bmatrix}2 + \sqrt{3} & 1 + \sqrt{5} & 0\\0 & 6 & \frac{1}{2}\end{bmatrix}$",
      verify=["eq(M([[sqrt(3), 1, -1], [2, 3, 0]]) + M([[2, sqrt(5), 1], [-2, 3, R(1, 2)]]), M([[2 + sqrt(3), 1 + sqrt(5), 0], [0, 6, R(1, 2)]]))"]),
    q(qid="eg7", kind="example", page=46, level="easy",
      question=r"If $A = \begin{bmatrix}1 & 2 & 3\\2 & 3 & 1\end{bmatrix}$ and $B = \begin{bmatrix}3 & -1 & 3\\-1 & 0 & 2\end{bmatrix}$, then find $2A - B$.",
      steps=[r"$2A - B = 2A + (-1)B$.",
             r"$2A = \begin{bmatrix}2 & 4 & 6\\4 & 6 & 2\end{bmatrix}$ and $(-1)B = \begin{bmatrix}-3 & 1 & -3\\1 & 0 & -2\end{bmatrix}$.",
             r"Adding, $2A - B = \begin{bmatrix}2 - 3 & 4 + 1 & 6 - 3\\4 + 1 & 6 + 0 & 2 - 2\end{bmatrix}$."],
      answer=r"$2A - B = \begin{bmatrix}-1 & 5 & 3\\5 & 6 & 0\end{bmatrix}$",
      verify=["eq(2*M([[1, 2, 3], [2, 3, 1]]) - M([[3, -1, 3], [-1, 0, 2]]), M([[-1, 5, 3], [5, 6, 0]]))"]),
    q(qid="eg8", kind="example", page=47, level="medium",
      question=r"If $A = \begin{bmatrix}8 & 0\\4 & -2\\3 & 6\end{bmatrix}$ and $B = \begin{bmatrix}2 & -2\\4 & 2\\-5 & 1\end{bmatrix}$, then find the matrix $X$, such that $2A + 3X = 5B$.",
      steps=[r"Add $-2A$ to both sides: $2A + 3X - 2A = 5B - 2A$.",
             r"By the commutative law, $2A - 2A + 3X = 5B - 2A$.",
             r"Since $-2A$ is the additive inverse of $2A$: $O + 3X = 5B - 2A$.",
             r"Since $O$ is the additive identity: $3X = 5B - 2A$, so $X = \frac{1}{3}(5B - 2A)$.",
             r"$5B - 2A = \begin{bmatrix}10 & -10\\20 & 10\\-25 & 5\end{bmatrix} + \begin{bmatrix}-16 & 0\\-8 & 4\\-6 & -12\end{bmatrix} = \begin{bmatrix}-6 & -10\\12 & 14\\-31 & -7\end{bmatrix}$",
             r"Multiply every entry by $\frac{1}{3}$."],
      answer=r"$X = \begin{bmatrix}-2 & -\frac{10}{3}\\4 & \frac{14}{3}\\-\frac{31}{3} & -\frac{7}{3}\end{bmatrix}$",
      verify=["eq(2*M([[8, 0], [4, -2], [3, 6]]) + 3*M([[-2, R(-10, 3)], [4, R(14, 3)], [R(-31, 3), R(-7, 3)]]), 5*M([[2, -2], [4, 2], [-5, 1]]))"]),
    q(qid="eg9", kind="example", page=48, level="medium",
      question=r"Find $X$ and $Y$, if $X + Y = \begin{bmatrix}5 & 2\\0 & 9\end{bmatrix}$ and $X - Y = \begin{bmatrix}3 & 6\\0 & -1\end{bmatrix}$.",
      steps=[r"Adding the two equations: $(X + X) + (Y - Y) = \begin{bmatrix}8 & 8\\0 & 8\end{bmatrix}$, so $2X = \begin{bmatrix}8 & 8\\0 & 8\end{bmatrix}$.",
             r"$X = \frac{1}{2}\begin{bmatrix}8 & 8\\0 & 8\end{bmatrix} = \begin{bmatrix}4 & 4\\0 & 4\end{bmatrix}$",
             r"Subtracting the second from the first: $(X - X) + (Y + Y) = \begin{bmatrix}2 & -4\\0 & 10\end{bmatrix}$, so $2Y = \begin{bmatrix}2 & -4\\0 & 10\end{bmatrix}$.",
             r"$Y = \frac{1}{2}\begin{bmatrix}2 & -4\\0 & 10\end{bmatrix} = \begin{bmatrix}1 & -2\\0 & 5\end{bmatrix}$"],
      answer=r"$X = \begin{bmatrix}4 & 4\\0 & 4\end{bmatrix}$, $Y = \begin{bmatrix}1 & -2\\0 & 5\end{bmatrix}$",
      verify=["eq(M([[4, 4], [0, 4]]) + M([[1, -2], [0, 5]]), M([[5, 2], [0, 9]]))",
              "eq(M([[4, 4], [0, 4]]) - M([[1, -2], [0, 5]]), M([[3, 6], [0, -1]]))"]),
    q(qid="eg10", kind="example", page=48, level="medium",
      question="Find the values of $x$ and $y$ from the following equation:\n"
               r"$2\begin{bmatrix}x & 5\\7 & y-3\end{bmatrix} + \begin{bmatrix}3 & -4\\1 & 2\end{bmatrix} = \begin{bmatrix}7 & 6\\15 & 14\end{bmatrix}$",
      steps=[r"Multiply by the scalar: $\begin{bmatrix}2x & 10\\14 & 2y - 6\end{bmatrix} + \begin{bmatrix}3 & -4\\1 & 2\end{bmatrix} = \begin{bmatrix}7 & 6\\15 & 14\end{bmatrix}$",
             r"Add on the left: $\begin{bmatrix}2x + 3 & 6\\15 & 2y - 4\end{bmatrix} = \begin{bmatrix}7 & 6\\15 & 14\end{bmatrix}$",
             r"Equal matrices have equal corresponding elements, so $2x + 3 = 7$ and $2y - 4 = 14$.",
             r"$2x = 4$ and $2y = 18$."],
      answer=r"$x = 2$, $y = 9$",
      verify=["eq(2*M([[2, 5], [7, 9 - 3]]) + M([[3, -4], [1, 2]]), M([[7, 6], [15, 14]]))"]),
    q(qid="eg11", kind="example", page=49, level="medium", competency=True,
      question="Two farmers Ramkishan and Gurcharan Singh cultivate only three varieties of rice namely Basmati, Permal and Naura. The sale (in Rupees) of these varieties of rice by both the farmers in the month of September and October are given by the following matrices $A$ and $B$. In each matrix the columns are Basmati, Permal, Naura, the first row is Ramkishan and the second row is Gurcharan Singh.\n"
               r"September sales (in Rupees): $A = \begin{bmatrix}10{,}000 & 20{,}000 & 30{,}000\\50{,}000 & 30{,}000 & 10{,}000\end{bmatrix}$" "\n"
               r"October sales (in Rupees): $B = \begin{bmatrix}5000 & 10{,}000 & 6000\\20{,}000 & 10{,}000 & 10{,}000\end{bmatrix}$" "\n"
               "(i) Find the combined sales in September and October for each farmer in each variety.\n"
               "(ii) Find the decrease in sales from September to October.\n"
               r"(iii) If both farmers receive $2\%$ profit on gross sales, compute the profit for each farmer and for each variety sold in October.",
      steps=[r"(i) Combined sales are $A + B = \begin{bmatrix}15{,}000 & 30{,}000 & 36{,}000\\70{,}000 & 40{,}000 & 20{,}000\end{bmatrix}$",
             r"(ii) The decrease from September to October is $A - B = \begin{bmatrix}5000 & 10{,}000 & 24{,}000\\30{,}000 & 20{,}000 & 0\end{bmatrix}$",
             r"(iii) $2\%$ of $B$ is $\frac{2}{100} \times B = 0.02B$.",
             r"$0.02B = \begin{bmatrix}100 & 200 & 120\\400 & 200 & 200\end{bmatrix}$"],
      answer=r"(i) $A + B = \begin{bmatrix}15{,}000 & 30{,}000 & 36{,}000\\70{,}000 & 40{,}000 & 20{,}000\end{bmatrix}$ (ii) $A - B = \begin{bmatrix}5000 & 10{,}000 & 24{,}000\\30{,}000 & 20{,}000 & 0\end{bmatrix}$ (iii) In October Ramkishan earns profits of ₹$100$, ₹$200$ and ₹$120$, and Gurcharan Singh ₹$400$, ₹$200$ and ₹$200$, on Basmati, Permal and Naura.",
      verify=["eq(M([[10000, 20000, 30000], [50000, 30000, 10000]]) + M([[5000, 10000, 6000], [20000, 10000, 10000]]), M([[15000, 30000, 36000], [70000, 40000, 20000]]))",
              "eq(M([[10000, 20000, 30000], [50000, 30000, 10000]]) - M([[5000, 10000, 6000], [20000, 10000, 10000]]), M([[5000, 10000, 24000], [30000, 20000, 0]]))",
              "eq(R(2, 100)*M([[5000, 10000, 6000], [20000, 10000, 10000]]), M([[100, 200, 120], [400, 200, 200]]))"]),

    q(qid="ex3.2.q2", kind="exercise", page=58, level="medium", assign="b",
      question="Compute the following:\n"
               r"(i) $\begin{bmatrix}a & b\\-b & a\end{bmatrix} + \begin{bmatrix}a & b\\b & a\end{bmatrix}$" "\n"
               r"(ii) $\begin{bmatrix}a^2+b^2 & b^2+c^2\\a^2+c^2 & a^2+b^2\end{bmatrix} + \begin{bmatrix}2ab & 2bc\\-2ac & -2ab\end{bmatrix}$" "\n"
               r"(iii) $\begin{bmatrix}-1 & 4 & -6\\8 & 5 & 16\\2 & 8 & 5\end{bmatrix} + \begin{bmatrix}12 & 7 & 6\\8 & 0 & 5\\3 & 2 & 4\end{bmatrix}$" "\n"
               r"(iv) $\begin{bmatrix}\cos^2 x & \sin^2 x\\\sin^2 x & \cos^2 x\end{bmatrix} + \begin{bmatrix}\sin^2 x & \cos^2 x\\\cos^2 x & \sin^2 x\end{bmatrix}$",
      hints=["Check the orders first, then add the entries that sit in the same position.",
             "In part (ii), look at each sum before leaving it: do you recognise an algebraic identity?",
             "In part (iv), which trigonometric identity applies to each position?"],
      steps=[r"In each part the two matrices have the same order, so add corresponding elements.",
             r"(i) $\begin{bmatrix}a + a & b + b\\-b + b & a + a\end{bmatrix} = \begin{bmatrix}2a & 2b\\0 & 2a\end{bmatrix}$",
             r"(ii) $\begin{bmatrix}a^2 + b^2 + 2ab & b^2 + c^2 + 2bc\\a^2 + c^2 - 2ac & a^2 + b^2 - 2ab\end{bmatrix} = \begin{bmatrix}(a+b)^2 & (b+c)^2\\(a-c)^2 & (a-b)^2\end{bmatrix}$",
             r"(iii) $\begin{bmatrix}-1 + 12 & 4 + 7 & -6 + 6\\8 + 8 & 5 + 0 & 16 + 5\\2 + 3 & 8 + 2 & 5 + 4\end{bmatrix} = \begin{bmatrix}11 & 11 & 0\\16 & 5 & 21\\5 & 10 & 9\end{bmatrix}$",
             r"(iv) Every position is $\sin^2 x + \cos^2 x = 1$."],
      answer=r"(i) $\begin{bmatrix}2a & 2b\\0 & 2a\end{bmatrix}$ (ii) $\begin{bmatrix}(a+b)^2 & (b+c)^2\\(a-c)^2 & (a-b)^2\end{bmatrix}$ (iii) $\begin{bmatrix}11 & 11 & 0\\16 & 5 & 21\\5 & 10 & 9\end{bmatrix}$ (iv) $\begin{bmatrix}1 & 1\\1 & 1\end{bmatrix}$",
      errors=[(r"In (i), the lower left entry written as $2b$ or $-2b$", r"That position holds $-b$ in the first matrix and $b$ in the second, so the sum is $0$."),
              (r"In (iv), the answer written as the identity matrix", r"The off diagonal positions are also $\sin^2 x + \cos^2 x$, so they equal $1$, not $0$.")],
      verify=["eq(M([[a, b], [-b, a]]) + M([[a, b], [b, a]]), M([[2*a, 2*b], [0, 2*a]]))",
              "eq(M([[a**2+b**2, b**2+c**2], [a**2+c**2, a**2+b**2]]) + M([[2*a*b, 2*b*c], [-2*a*c, -2*a*b]]), M([[(a+b)**2, (b+c)**2], [(a-c)**2, (a-b)**2]]))",
              "eq(M([[-1, 4, -6], [8, 5, 16], [2, 8, 5]]) + M([[12, 7, 6], [8, 0, 5], [3, 2, 4]]), M([[11, 11, 0], [16, 5, 21], [5, 10, 9]]))",
              "eq(M([[cos(x)**2, sin(x)**2], [sin(x)**2, cos(x)**2]]) + M([[sin(x)**2, cos(x)**2], [cos(x)**2, sin(x)**2]]), M([[1, 1], [1, 1]]))"]),
    q(qid="ex3.2.q4", kind="exercise", page=59, level="medium", assign="b",
      question=r"If $A = \begin{bmatrix}1 & 2 & -3\\5 & 0 & 2\\1 & -1 & 1\end{bmatrix}$, $B = \begin{bmatrix}3 & -1 & 2\\4 & 2 & 5\\2 & 0 & 3\end{bmatrix}$ and $C = \begin{bmatrix}4 & 1 & 2\\0 & 3 & 2\\1 & -2 & 3\end{bmatrix}$, then compute $(A + B)$ and $(B - C)$. Also, verify that $A + (B - C) = (A + B) - C$.",
      hints=[r"Find $A + B$ and $B - C$ first and keep them for the second part.",
             "To verify a statement, work out the two sides separately and then compare.",
             r"Take care where $C$ has a negative entry: subtracting it adds."],
      steps=[r"$A + B = \begin{bmatrix}4 & 1 & -1\\9 & 2 & 7\\3 & -1 & 4\end{bmatrix}$",
             r"$B - C = \begin{bmatrix}-1 & -2 & 0\\4 & -1 & 3\\1 & 2 & 0\end{bmatrix}$",
             r"Left side: $A + (B - C) = \begin{bmatrix}0 & 0 & -3\\9 & -1 & 5\\2 & 1 & 1\end{bmatrix}$",
             r"Right side: $(A + B) - C = \begin{bmatrix}0 & 0 & -3\\9 & -1 & 5\\2 & 1 & 1\end{bmatrix}$",
             r"The two sides have the same order and equal corresponding elements, so $A + (B - C) = (A + B) - C$."],
      answer=r"$A + B = \begin{bmatrix}4 & 1 & -1\\9 & 2 & 7\\3 & -1 & 4\end{bmatrix}$, $B - C = \begin{bmatrix}-1 & -2 & 0\\4 & -1 & 3\\1 & 2 & 0\end{bmatrix}$, and both sides equal $\begin{bmatrix}0 & 0 & -3\\9 & -1 & 5\\2 & 1 & 1\end{bmatrix}$.",
      errors=[(r"The entry in row $3$, column $2$ of $B - C$ given as $-2$", r"$0 - (-2) = +2$."),
              ("Writing only one side and stating that the other is the same", "A verification needs both sides computed independently.")],
      verify=["eq(M([[1, 2, -3], [5, 0, 2], [1, -1, 1]]) + M([[3, -1, 2], [4, 2, 5], [2, 0, 3]]), M([[4, 1, -1], [9, 2, 7], [3, -1, 4]]))",
              "eq(M([[3, -1, 2], [4, 2, 5], [2, 0, 3]]) - M([[4, 1, 2], [0, 3, 2], [1, -2, 3]]), M([[-1, -2, 0], [4, -1, 3], [1, 2, 0]]))",
              "eq(M([[1, 2, -3], [5, 0, 2], [1, -1, 1]]) + M([[-1, -2, 0], [4, -1, 3], [1, 2, 0]]), M([[0, 0, -3], [9, -1, 5], [2, 1, 1]]))",
              "eq(M([[4, 1, -1], [9, 2, 7], [3, -1, 4]]) - M([[4, 1, 2], [0, 3, 2], [1, -2, 3]]), M([[0, 0, -3], [9, -1, 5], [2, 1, 1]]))"]),
    q(qid="ex3.2.q5", kind="exercise", page=59, level="easy", assign="c",
      question=r"If $A = \begin{bmatrix}\frac{2}{3} & 1 & \frac{5}{3}\\\frac{1}{3} & \frac{2}{3} & \frac{4}{3}\\\frac{7}{3} & 2 & \frac{2}{3}\end{bmatrix}$ and $B = \begin{bmatrix}\frac{2}{5} & \frac{3}{5} & 1\\\frac{1}{5} & \frac{2}{5} & \frac{4}{5}\\\frac{7}{5} & \frac{6}{5} & \frac{2}{5}\end{bmatrix}$, then compute $3A - 5B$.",
      steps=[r"$3A = \begin{bmatrix}2 & 3 & 5\\1 & 2 & 4\\7 & 6 & 2\end{bmatrix}$",
             r"$5B = \begin{bmatrix}2 & 3 & 5\\1 & 2 & 4\\7 & 6 & 2\end{bmatrix}$",
             r"The two matrices are equal, so their difference is the zero matrix."],
      answer=r"$3A - 5B = \begin{bmatrix}0 & 0 & 0\\0 & 0 & 0\\0 & 0 & 0\end{bmatrix} = O$",
      verify=["eq(3*M([[R(2, 3), 1, R(5, 3)], [R(1, 3), R(2, 3), R(4, 3)], [R(7, 3), 2, R(2, 3)]]) - 5*M([[R(2, 5), R(3, 5), 1], [R(1, 5), R(2, 5), R(4, 5)], [R(7, 5), R(6, 5), R(2, 5)]]), M.zeros(3, 3))"]),
    q(qid="ex3.2.q6", kind="exercise", page=59, level="medium", assign="b",
      question=r"Simplify $\cos\theta \begin{bmatrix}\cos\theta & \sin\theta\\-\sin\theta & \cos\theta\end{bmatrix} + \sin\theta \begin{bmatrix}\sin\theta & -\cos\theta\\\cos\theta & \sin\theta\end{bmatrix}$",
      hints=[r"Here $\cos\theta$ and $\sin\theta$ are scalars. What does a scalar do to a matrix?",
             "Multiply into both matrices first, then add position by position.",
             "Watch for terms that cancel, and for a familiar identity on the diagonal."],
      steps=[r"First term: $\begin{bmatrix}\cos^2\theta & \cos\theta\sin\theta\\-\cos\theta\sin\theta & \cos^2\theta\end{bmatrix}$",
             r"Second term: $\begin{bmatrix}\sin^2\theta & -\sin\theta\cos\theta\\\sin\theta\cos\theta & \sin^2\theta\end{bmatrix}$",
             r"Add: the off diagonal terms cancel and each diagonal entry is $\cos^2\theta + \sin^2\theta = 1$."],
      answer=r"$\begin{bmatrix}1 & 0\\0 & 1\end{bmatrix} = I$",
      errors=[("Only the first row is multiplied by the scalar", "A scalar multiplies every entry of its matrix."),
              (r"Off diagonal entries left as $2\sin\theta\cos\theta$", "The two terms there have opposite signs, so they cancel.")],
      verify=["eq(cos(theta)*M([[cos(theta), sin(theta)], [-sin(theta), cos(theta)]]) + sin(theta)*M([[sin(theta), -cos(theta)], [cos(theta), sin(theta)]]), eye(2))"]),
    q(qid="ex3.2.q7", kind="exercise", page=59, level="hard", assign="a", video=V303,
      question="Find $X$ and $Y$, if\n"
               r"(i) $X + Y = \begin{bmatrix}7 & 0\\2 & 5\end{bmatrix}$ and $X - Y = \begin{bmatrix}3 & 0\\0 & 3\end{bmatrix}$" "\n"
               r"(ii) $2X + 3Y = \begin{bmatrix}2 & 3\\4 & 0\end{bmatrix}$ and $3X + 2Y = \begin{bmatrix}2 & -2\\-1 & 5\end{bmatrix}$",
      steps=[r"(i) Adding: $2X = \begin{bmatrix}10 & 0\\2 & 8\end{bmatrix}$, so $X = \begin{bmatrix}5 & 0\\1 & 4\end{bmatrix}$.",
             r"Subtracting: $2Y = \begin{bmatrix}4 & 0\\2 & 2\end{bmatrix}$, so $Y = \begin{bmatrix}2 & 0\\1 & 1\end{bmatrix}$.",
             r"(ii) Let $P = 2X + 3Y$ and $Q = 3X + 2Y$. Then $3Q - 2P = 5X$ and $3P - 2Q = 5Y$.",
             r"$3Q - 2P = \begin{bmatrix}2 & -12\\-11 & 15\end{bmatrix}$, so $X = \begin{bmatrix}\frac{2}{5} & -\frac{12}{5}\\-\frac{11}{5} & 3\end{bmatrix}$.",
             r"$3P - 2Q = \begin{bmatrix}2 & 13\\14 & -10\end{bmatrix}$, so $Y = \begin{bmatrix}\frac{2}{5} & \frac{13}{5}\\\frac{14}{5} & -2\end{bmatrix}$."],
      answer=r"(i) $X = \begin{bmatrix}5 & 0\\1 & 4\end{bmatrix}$, $Y = \begin{bmatrix}2 & 0\\1 & 1\end{bmatrix}$ (ii) $X = \begin{bmatrix}\frac{2}{5} & -\frac{12}{5}\\-\frac{11}{5} & 3\end{bmatrix}$, $Y = \begin{bmatrix}\frac{2}{5} & \frac{13}{5}\\\frac{14}{5} & -2\end{bmatrix}$",
      verify=["eq(M([[5, 0], [1, 4]]) + M([[2, 0], [1, 1]]), M([[7, 0], [2, 5]])) and eq(M([[5, 0], [1, 4]]) - M([[2, 0], [1, 1]]), M([[3, 0], [0, 3]]))",
              "eq(2*M([[R(2, 5), R(-12, 5)], [R(-11, 5), 3]]) + 3*M([[R(2, 5), R(13, 5)], [R(14, 5), -2]]), M([[2, 3], [4, 0]]))",
              "eq(3*M([[R(2, 5), R(-12, 5)], [R(-11, 5), 3]]) + 2*M([[R(2, 5), R(13, 5)], [R(14, 5), -2]]), M([[2, -2], [-1, 5]]))"]),
    q(qid="ex3.2.q8", kind="exercise", page=59, level="easy", assign="c",
      question=r"Find $X$, if $Y = \begin{bmatrix}3 & 2\\1 & 4\end{bmatrix}$ and $2X + Y = \begin{bmatrix}1 & 0\\-3 & 2\end{bmatrix}$",
      steps=[r"$2X = \begin{bmatrix}1 & 0\\-3 & 2\end{bmatrix} - Y = \begin{bmatrix}-2 & -2\\-4 & -2\end{bmatrix}$",
             r"Multiply by $\frac{1}{2}$."],
      answer=r"$X = \begin{bmatrix}-1 & -1\\-2 & -1\end{bmatrix}$",
      verify=["eq(2*M([[-1, -1], [-2, -1]]) + M([[3, 2], [1, 4]]), M([[1, 0], [-3, 2]]))"]),
    q(qid="ex3.2.q9", kind="exercise", page=59, level="easy", assign="c",
      question=r"Find $x$ and $y$, if $2\begin{bmatrix}1 & 3\\0 & x\end{bmatrix} + \begin{bmatrix}y & 0\\1 & 2\end{bmatrix} = \begin{bmatrix}5 & 6\\1 & 8\end{bmatrix}$",
      steps=[r"The left side is $\begin{bmatrix}2 + y & 6\\1 & 2x + 2\end{bmatrix}$.",
             r"Equating corresponding elements: $2 + y = 5$ and $2x + 2 = 8$."],
      answer=r"$x = 3$, $y = 3$",
      verify=["eq(2*M([[1, 3], [0, 3]]) + M([[3, 0], [1, 2]]), M([[5, 6], [1, 8]]))"]),
    q(qid="ex3.2.q10", kind="exercise", page=59, level="medium", assign="b",
      question=r"Solve the equation for $x$, $y$, $z$ and $t$, if $2\begin{bmatrix}x & z\\y & t\end{bmatrix} + 3\begin{bmatrix}1 & -1\\0 & 2\end{bmatrix} = 3\begin{bmatrix}3 & 5\\4 & 6\end{bmatrix}$",
      hints=["Apply each scalar to every entry of its matrix.",
             "Add on the left to get a single matrix.",
             r"Compare positions carefully: note where $y$ and $z$ sit in the first matrix."],
      steps=[r"Left side: $\begin{bmatrix}2x + 3 & 2z - 3\\2y & 2t + 6\end{bmatrix}$. Right side: $\begin{bmatrix}9 & 15\\12 & 18\end{bmatrix}$.",
             r"Equate corresponding elements: $2x + 3 = 9$, $2z - 3 = 15$, $2y = 12$, $2t + 6 = 18$.",
             r"So $x = 3$, $z = 9$, $y = 6$, $t = 6$."],
      answer=r"$x = 3$, $y = 6$, $z = 9$, $t = 6$",
      errors=[(r"$y = 9$ and $z = 6$", r"In this matrix $z$ is in row $1$, column $2$ and $y$ is in row $2$, column $1$."),
              (r"$x = 0$, from $2x + 3 = 3$", r"The right side is also multiplied by $3$, so the entry there is $9$.")],
      verify=["eq(2*M([[3, 9], [6, 6]]) + 3*M([[1, -1], [0, 2]]), 3*M([[3, 5], [4, 6]]))"]),
    q(qid="ex3.2.q11", kind="exercise", page=59, level="easy", assign="c",
      question=r"If $x\begin{bmatrix}2\\3\end{bmatrix} + y\begin{bmatrix}-1\\1\end{bmatrix} = \begin{bmatrix}10\\5\end{bmatrix}$, find the values of $x$ and $y$.",
      steps=[r"The left side is $\begin{bmatrix}2x - y\\3x + y\end{bmatrix}$.",
             r"So $2x - y = 10$ and $3x + y = 5$.",
             r"Adding: $5x = 15$, so $x = 3$ and then $y = -4$."],
      answer=r"$x = 3$, $y = -4$",
      verify=["eq(3*M([2, 3]) + (-4)*M([-1, 1]), M([10, 5]))"]),
    q(qid="ex3.2.q12", kind="exercise", page=59, level="medium", assign="a", video=V304,
      question=r"Given $3\begin{bmatrix}x & y\\z & w\end{bmatrix} = \begin{bmatrix}x & 6\\-1 & 2w\end{bmatrix} + \begin{bmatrix}4 & x+y\\z+w & 3\end{bmatrix}$, find the values of $x$, $y$, $z$ and $w$.",
      steps=[r"$\begin{bmatrix}3x & 3y\\3z & 3w\end{bmatrix} = \begin{bmatrix}x + 4 & 6 + x + y\\-1 + z + w & 2w + 3\end{bmatrix}$",
             r"Equate corresponding elements: $3x = x + 4$, $3y = 6 + x + y$, $3z = -1 + z + w$, $3w = 2w + 3$.",
             r"From the first, $x = 2$. From the last, $w = 3$.",
             r"Then $2y = 6 + x = 8$ gives $y = 4$, and $2z = w - 1 = 2$ gives $z = 1$."],
      answer=r"$x = 2$, $y = 4$, $z = 1$, $w = 3$",
      verify=["eq(3*M([[2, 4], [1, 3]]), M([[2, 6], [-1, 6]]) + M([[4, 6], [4, 3]]))"]),

    # challenge
    q(qid="m3.mcq1", kind="mcq", level="easy",
      question=r"$A$ has order $2 \times 3$ and $B$ has order $3 \times 2$. Which statement is true?" "\n"
               r"(A) $A + B$ has order $2 \times 2$." "\n"
               r"(B) $A + B$ has order $3 \times 3$." "\n"
               r"(C) $A + B$ is not defined." "\n"
               r"(D) $A + B$ has order $2 \times 3$.",
      steps=["A sum is defined only for matrices of the same order.",
             r"$2 \times 3$ and $3 \times 2$ are different orders."],
      answer=r"(C) $A + B$ is not defined.",
      verify=["M.zeros(2, 3).shape != M.zeros(3, 2).shape"]),
    q(qid="m3.mcq2", kind="mcq", level="medium",
      question=r"If $A = \begin{bmatrix}2 & -1\\0 & 3\end{bmatrix}$ and $I$ is the identity matrix of order $2$, then $3A - 2I$ equals" "\n"
               r"(A) $\begin{bmatrix}4 & -3\\0 & 7\end{bmatrix}$" "\n"
               r"(B) $\begin{bmatrix}4 & -5\\-2 & 7\end{bmatrix}$" "\n"
               r"(C) $\begin{bmatrix}4 & -3\\0 & 9\end{bmatrix}$" "\n"
               r"(D) $\begin{bmatrix}0 & -3\\0 & 3\end{bmatrix}$",
      steps=[r"$3A = \begin{bmatrix}6 & -3\\0 & 9\end{bmatrix}$ and $2I = \begin{bmatrix}2 & 0\\0 & 2\end{bmatrix}$.",
             r"Subtract: only the diagonal entries change."],
      answer=r"(A) $\begin{bmatrix}4 & -3\\0 & 7\end{bmatrix}$",
      verify=["eq(3*M([[2, -1], [0, 3]]) - 2*eye(2), M([[4, -3], [0, 7]]))"]),
    q(qid="m3.mcq3", kind="mcq", level="medium",
      question=r"If $k\begin{bmatrix}1 & 2\\3 & 4\end{bmatrix} = \begin{bmatrix}-3 & x\\y & -12\end{bmatrix}$, then $x + y$ equals" "\n"
               r"(A) $-9$" "\n" r"(B) $-15$" "\n" r"(C) $15$" "\n" r"(D) $-5$",
      steps=[r"Position $(1, 1)$ gives $k = -3$, and position $(2, 2)$ agrees: $4k = -12$.",
             r"$x = 2k = -6$ and $y = 3k = -9$."],
      answer=r"(B) $-15$",
      verify=["eq((-3)*M([[1, 2], [3, 4]]), M([[-3, -6], [-9, -12]])) and -6 + (-9) == -15"]),
    q(qid="m3.ar", kind="ar", level="medium", competency=True,
      question=r"Assertion (A): For matrices $A$ and $B$ of the same order, $A - B = B - A$ holds only when $A = B$." "\n"
               "Reason (R): Subtraction of matrices is commutative.\n"
               "Choose the correct option.\n"
               "(A) Both A and R are true and R is the correct explanation of A.\n"
               "(B) Both A and R are true but R is not the correct explanation of A.\n"
               "(C) A is true but R is false.\n"
               "(D) A is false but R is true.",
      steps=[r"If $A - B = B - A$, add $A + B$ to both sides to get $2A = 2B$, so $A = B$. Also $A = B$ makes both sides $O$. So A is true.",
             r"R is false: for $A = [1]$ and $B = [0]$, $A - B = [1]$ but $B - A = [-1]$."],
      answer="(C) A is true but R is false.",
      verify=["M([[1]]) - M([[0]]) != M([[0]]) - M([[1]])", "solve(a - b - (b - a), a) == [b]"]),
    q(qid="m3.case", kind="case", level="medium", competency=True,
      question=r"Two milk collection centres, $P$ and $Q$, record the litres collected on one day. In each matrix the rows are cow milk and buffalo milk, and the columns are morning and evening." "\n"
               r"$P = \begin{bmatrix}120 & 90\\80 & 70\end{bmatrix}$, $Q = \begin{bmatrix}100 & 110\\60 & 50\end{bmatrix}$" "\n"
               "(i) Write the matrix of the total collection of the two centres.\n"
               r"(ii) Find $P - Q$ and explain the entry in row $1$, column $2$." "\n"
               r"(iii) On the next day every quantity at centre $P$ is $10\%$ more. Write the new matrix as a scalar multiple of $P$ and compute it." "\n"
               "(iv) A bonus of ₹$2$ per litre is paid on the total collection of part (i). Find the bonus matrix.\n"
               r"(v) The combined target is $T = \begin{bmatrix}250 & 200\\150 & 150\end{bmatrix}$. Find $X$ such that $P + Q + X = T$.",
      steps=[r"(i) $P + Q = \begin{bmatrix}220 & 200\\140 & 120\end{bmatrix}$",
             r"(ii) $P - Q = \begin{bmatrix}20 & -20\\20 & 20\end{bmatrix}$. The entry $-20$ means that in the evening centre $P$ collected $20$ litres less cow milk than centre $Q$.",
             r"(iii) $1.1P = \begin{bmatrix}132 & 99\\88 & 77\end{bmatrix}$",
             r"(iv) $2(P + Q) = \begin{bmatrix}440 & 400\\280 & 240\end{bmatrix}$, in rupees.",
             r"(v) $X = T - (P + Q) = \begin{bmatrix}30 & 0\\10 & 30\end{bmatrix}$, in litres still needed."],
      answer=r"(i) $\begin{bmatrix}220 & 200\\140 & 120\end{bmatrix}$ (ii) $\begin{bmatrix}20 & -20\\20 & 20\end{bmatrix}$; in the evening centre $P$ had $20$ litres less cow milk than centre $Q$. (iii) $1.1P = \begin{bmatrix}132 & 99\\88 & 77\end{bmatrix}$ (iv) $\begin{bmatrix}440 & 400\\280 & 240\end{bmatrix}$ rupees (v) $\begin{bmatrix}30 & 0\\10 & 30\end{bmatrix}$",
      verify=["eq(M([[120, 90], [80, 70]]) + M([[100, 110], [60, 50]]), M([[220, 200], [140, 120]]))",
              "eq(M([[120, 90], [80, 70]]) - M([[100, 110], [60, 50]]), M([[20, -20], [20, 20]]))",
              "eq(R(11, 10)*M([[120, 90], [80, 70]]), M([[132, 99], [88, 77]]))",
              "eq(2*M([[220, 200], [140, 120]]), M([[440, 400], [280, 240]]))",
              "eq(M([[250, 200], [150, 150]]) - M([[220, 200], [140, 120]]), M([[30, 0], [10, 30]]))"]),
    q(qid="m3.hots", kind="hots", level="hard",
      question=r"$A$, $B$ and $C$ are matrices of the same order with $A + C = B + C$. Using only the laws of matrix addition, prove that $A = B$, naming the law used at each step.",
      steps=[r"Add $-C$ to both sides (it exists by the additive inverse law): $(A + C) + (-C) = (B + C) + (-C)$.",
             r"By the associative law: $A + (C + (-C)) = B + (C + (-C))$.",
             r"By the additive inverse law: $A + O = B + O$.",
             r"By the additive identity law: $A = B$."],
      answer=r"$A = B$: matrix addition obeys a cancellation law.",
      verify=["eq((M([[1, 2], [3, 4]]) + M([[5, -1], [0, 2]])) - M([[5, -1], [0, 2]]), M([[1, 2], [3, 4]]))"]),
    q(qid="m3.hots2", kind="hots", level="hard",
      question=r"Find all real values of $x$ for which $x^2\begin{bmatrix}1\\1\end{bmatrix} + x\begin{bmatrix}-5\\-2\end{bmatrix} = \begin{bmatrix}-6\\3\end{bmatrix}$.",
      steps=[r"The left side is $\begin{bmatrix}x^2 - 5x\\x^2 - 2x\end{bmatrix}$.",
             r"Position $1$: $x^2 - 5x + 6 = 0$ gives $x = 2$ or $x = 3$.",
             r"Position $2$: $x^2 - 2x - 3 = 0$ gives $x = 3$ or $x = -1$.",
             r"Both positions must hold for the same $x$, so only $x = 3$ works."],
      answer=r"$x = 3$",
      verify=["solve(x**2 - 5*x + 6, x) == [2, 3] and solve(x**2 - 2*x - 3, x) == [-1, 3]",
              "eq(9*M([1, 1]) + 3*M([-5, -2]), M([-6, 3]))"]),

    # exit check
    q(qid="m3.exit1", kind="exit", level="easy",
      question=r"If $A = \begin{bmatrix}2 & -1\\3 & 0\end{bmatrix}$ and $B = \begin{bmatrix}1 & 4\\-2 & 5\end{bmatrix}$, find $3A - 2B$.",
      steps=[r"$3A = \begin{bmatrix}6 & -3\\9 & 0\end{bmatrix}$ and $2B = \begin{bmatrix}2 & 8\\-4 & 10\end{bmatrix}$.",
             "Subtract position by position."],
      answer=r"$\begin{bmatrix}4 & -11\\13 & -10\end{bmatrix}$",
      verify=["eq(3*M([[2, -1], [3, 0]]) - 2*M([[1, 4], [-2, 5]]), M([[4, -11], [13, -10]]))"]),
    q(qid="m3.exit2", kind="exit", level="easy",
      question=r"$A$ is a $2 \times 3$ matrix and $B$ is a $3 \times 2$ matrix. Is $A + B$ defined? Is $2A + 3A$ defined? Give reasons.",
      steps=[r"$A$ and $B$ have different orders, so $A + B$ is not defined.",
             r"$2A$ and $3A$ both have order $2 \times 3$, so their sum is defined, and $2A + 3A = (2 + 3)A = 5A$."],
      answer=r"$A + B$ is not defined. $2A + 3A$ is defined and equals $5A$.",
      verify=["eq(2*M([[1, 2, 3], [4, 5, 6]]) + 3*M([[1, 2, 3], [4, 5, 6]]), 5*M([[1, 2, 3], [4, 5, 6]]))"]),
    q(qid="m3.exit3", kind="exit", level="medium",
      question=r"Find $X$ if $2X + \begin{bmatrix}1 & -3\\5 & 0\end{bmatrix} = \begin{bmatrix}7 & 1\\-1 & 4\end{bmatrix}$.",
      steps=[r"$2X = \begin{bmatrix}7 & 1\\-1 & 4\end{bmatrix} - \begin{bmatrix}1 & -3\\5 & 0\end{bmatrix} = \begin{bmatrix}6 & 4\\-6 & 4\end{bmatrix}$",
             r"Multiply by $\frac{1}{2}$."],
      answer=r"$X = \begin{bmatrix}3 & 2\\-3 & 2\end{bmatrix}$",
      verify=["eq(2*M([[3, 2], [-3, 2]]) + M([[1, -3], [5, 0]]), M([[7, 1], [-1, 4]]))"]),
]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name="Adding Matrices", sections=["3.4", "3.4.1"],
        objective="Add matrices of the same order and explain why the orders must match.",
        summary="Production data from two factories leads to the sum of two matrices and the condition for it to exist.",
        concepts=[
            concept(
                name="Two Factories, One Total", role="explore", pages="43",
                objective="Combine two data matrices by adding the entries that describe the same item.", bloom="Apply",
                key_terms=["corresponding elements"],
                blocks=[
                    ("text", "This chapter introduces these operations on matrices: addition, multiplication of a matrix by a scalar, difference, and multiplication of matrices. This module studies the first three."),
                    ("explore", "Fatima has two factories, at places A and B. Each factory produces sport shoes for boys and girls in three price categories, labelled $1$, $2$ and $3$. In each matrix the rows are the categories and the columns are boys and girls.\n"
                                r"Factory at A: $\begin{bmatrix}80 & 60\\75 & 65\\90 & 85\end{bmatrix}$" "\n"
                                r"Factory at B: $\begin{bmatrix}90 & 50\\70 & 55\\75 & 75\end{bmatrix}$" "\n"
                                "Find the total production for boys and for girls in each category, and record it as a matrix."),
                    ("predict", r"Which number from factory B should be added to the $65$ of factory A, and why no other? Decide before you read on."),
                    ("text", r"Check: it is $55$, because both numbers count girls' shoes in category $2$."),
                    ("text", r"The total production is" "\n"
                             r"$\begin{bmatrix}80 + 90 & 60 + 50\\75 + 70 & 65 + 55\\90 + 75 & 85 + 75\end{bmatrix} = \begin{bmatrix}170 & 110\\145 & 120\\165 & 160\end{bmatrix}$" "\n"
                             "This new matrix is the sum of the two matrices. It comes from adding corresponding elements, and the two matrices must be of the same order."),
                ],
            ),
            concept(
                name="The Sum of Two Matrices", role="formalise", pages="43 to 44",
                objective="Define the sum of two matrices and decide whether a given sum exists.", bloom="Understand",
                videos=[V301], misconceptions=["MC3"],
                refs=["D: sum of matrices", "Note: addition needs the same order"],
                key_terms=["sum of matrices", "binary operation"],
                blocks=[
                    ("text", r"Take two $2 \times 3$ matrices $A = \begin{bmatrix}a_{11} & a_{12} & a_{13}\\a_{21} & a_{22} & a_{23}\end{bmatrix}$ and $B = \begin{bmatrix}b_{11} & b_{12} & b_{13}\\b_{21} & b_{22} & b_{23}\end{bmatrix}$. We define" "\n"
                             r"$A + B = \begin{bmatrix}a_{11} + b_{11} & a_{12} + b_{12} & a_{13} + b_{13}\\a_{21} + b_{21} & a_{22} + b_{22} & a_{23} + b_{23}\end{bmatrix}$"),
                    ("definition", r"In general, let $A = [a_{ij}]$ and $B = [b_{ij}]$ be two matrices of the same order, say $m \times n$. The sum $A + B$ is defined as a matrix $C = [c_{ij}]_{m \times n}$, where $c_{ij} = a_{ij} + b_{ij}$ for all possible values of $i$ and $j$." "\n"
                                   "In plain words: each entry is added to its partner in the same position."),
                    ("note", r"1. If $A$ and $B$ are not of the same order, then $A + B$ is not defined. For example, if $A = \begin{bmatrix}2 & 3\\1 & 0\end{bmatrix}$ and $B = \begin{bmatrix}1 & 2 & 3\\1 & 0 & 1\end{bmatrix}$, then $A + B$ is not defined." "\n"
                             r"2. Addition of matrices is an example of a binary operation on the set of matrices of the same order: two matrices of order $m \times n$ go in, and one matrix of order $m \times n$ comes out."),
                    ("watch_for", r"Do not fill the missing positions of the smaller matrix with zeros. A matrix with an extra column of zeros is a different matrix, of a different order, from the one you were given."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg6"], summary="Adding two matrices whose entries include surds."),
    qtopic(group="Exercise 3.2", qids=["ex3.2.q2"], summary="Adding matrices with algebraic and trigonometric entries."),
    topic(
        name="Scalar Multiples and Differences", sections=["3.4.2"],
        objective="Compute scalar multiples, negatives and differences of matrices.",
        summary="Multiplying a matrix by a number, and using it to define the negative of a matrix and the difference of two matrices.",
        concepts=[
            concept(
                name="Multiplying a Matrix by a Scalar", role="formalise", pages="44 to 45",
                objective=r"Define the scalar multiple $kA$ and compute it for a given matrix.", bloom="Apply",
                refs=["D: scalar multiple"], key_terms=["scalar", "scalar multiple"],
                blocks=[
                    ("explore", r"Suppose Fatima doubles the production at factory A in all categories. The quantities were $\begin{bmatrix}80 & 60\\75 & 65\\90 & 85\end{bmatrix}$. The revised quantities are" "\n"
                                r"$\begin{bmatrix}2 \times 80 & 2 \times 60\\2 \times 75 & 2 \times 65\\2 \times 90 & 2 \times 85\end{bmatrix} = \begin{bmatrix}160 & 120\\150 & 130\\180 & 170\end{bmatrix}$" "\n"
                                r"Each element of the old matrix has been multiplied by $2$."),
                    ("definition", r"If $A = [a_{ij}]_{m \times n}$ is a matrix and $k$ is a scalar, then $kA$ is another matrix which is obtained by multiplying each element of $A$ by the scalar $k$."),
                    ("formula", r"$kA = k[a_{ij}]_{m \times n} = [k a_{ij}]_{m \times n}$" "\n"
                                r"The $(i, j)$th element of $kA$ is $k a_{ij}$ for all possible values of $i$ and $j$."),
                    ("text", r"A scalar is a single number, not a matrix. The matrix $kA$ has the same order as $A$." "\n"
                             r"For example, if $A = \begin{bmatrix}3 & 1 & 1.5\\\sqrt{5} & 7 & -3\\2 & 0 & 5\end{bmatrix}$, then" "\n"
                             r"$3A = \begin{bmatrix}9 & 3 & 4.5\\3\sqrt{5} & 21 & -9\\6 & 0 & 15\end{bmatrix}$"),
                    ("predict", r"What are $0A$ and $1A$? Decide before you read on."),
                    ("text", r"Check: $0A$ is the zero matrix of the same order as $A$, and $1A = A$."),
                    ("watch_for", r"A scalar multiplies every entry, not just one row. $2\begin{bmatrix}1 & 2\\3 & 4\end{bmatrix} = \begin{bmatrix}2 & 4\\6 & 8\end{bmatrix}$."),
                ],
            ),
            concept(
                name="Negative and Difference", role="formalise", pages="45 to 46",
                objective="Express the negative of a matrix and the difference of two matrices through scalar multiples and sums.",
                bloom="Understand", refs=["D: negative and difference"], tool=T301,
                key_terms=["negative of a matrix", "difference of matrices"],
                blocks=[
                    ("definition", r"Negative of a matrix. The negative of a matrix $A$ is denoted by $-A$. We define $-A = (-1)A$."),
                    ("text", r"For example, if $A = \begin{bmatrix}3 & 1\\-5 & x\end{bmatrix}$, then $-A = (-1)\begin{bmatrix}3 & 1\\-5 & x\end{bmatrix} = \begin{bmatrix}-3 & -1\\5 & -x\end{bmatrix}$."),
                    ("definition", r"Difference of matrices. If $A = [a_{ij}]$ and $B = [b_{ij}]$ are two matrices of the same order, say $m \times n$, then the difference $A - B$ is defined as a matrix $D = [d_{ij}]$, where $d_{ij} = a_{ij} - b_{ij}$ for all values of $i$ and $j$." "\n"
                                   r"In other words, $D = A - B = A + (-1)B$, the sum of the matrix $A$ and the matrix $-B$."),
                    ("watch_for", r"$A - B$ and $B - A$ are usually different. In fact $B - A = -(A - B)$."),
                    ("teaching_example", r"Partly worked. Find $3P - 2Q$ for $P = \begin{bmatrix}1 & 4\\-2 & 0\end{bmatrix}$ and $Q = \begin{bmatrix}2 & -1\\3 & 5\end{bmatrix}$." "\n"
                                         r"Step 1: $3P = \begin{bmatrix}3 & 12\\-6 & 0\end{bmatrix}$" "\n"
                                         "Step 2: $(-2)Q = $ ____\n"
                                         "Step 3: $3P + (-2)Q = $ ____\n"
                                         r"Check: $(-2)Q = \begin{bmatrix}-4 & 2\\-6 & -10\end{bmatrix}$ and $3P - 2Q = \begin{bmatrix}-1 & 14\\-12 & -10\end{bmatrix}$."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg7"], summary="Combining a scalar multiple with a difference."),
    qtopic(group="Exercise 3.2", qids=["ex3.2.q5", "ex3.2.q6"],
           summary="Linear combinations with fractional and trigonometric scalars and entries."),
    topic(
        name="Laws of Matrix Addition", sections=["3.4.3"],
        objective="Prove the four laws of matrix addition.",
        summary="The commutative and associative laws, the additive identity and the additive inverse, each with proof.",
        concepts=[
            concept(
                name="Commutative and Associative Laws", role="derive", pages="46",
                objective="Prove that matrix addition is commutative and associative.", bloom="Analyse", videos=[V302],
                refs=["P: addition laws", "Proof: commutative law of addition", "Proof: associative law of addition"],
                key_terms=["commutative law", "associative law"],
                blocks=[
                    ("explore", "To prove that two matrices are equal, show that they have the same order and the same $(i, j)$th element. So follow one general element through each side."),
                    ("property", r"(i) Commutative law. If $A = [a_{ij}]$ and $B = [b_{ij}]$ are matrices of the same order, say $m \times n$, then $A + B = B + A$."),
                    ("proof", "Both sides have order $m \\times n$. Now\n"
                              r"$A + B = [a_{ij}] + [b_{ij}]$" "\n"
                              r"$= [a_{ij} + b_{ij}]$ (definition of addition)" "\n"
                              r"$= [b_{ij} + a_{ij}]$ (addition of numbers is commutative)" "\n"
                              r"$= [b_{ij}] + [a_{ij}]$ (definition of addition)" "\n"
                              r"$= B + A$."),
                    ("property", r"(ii) Associative law. For any three matrices $A = [a_{ij}]$, $B = [b_{ij}]$, $C = [c_{ij}]$ of the same order, say $m \times n$, $(A + B) + C = A + (B + C)$."),
                    ("proof", r"$(A + B) + C = ([a_{ij}] + [b_{ij}]) + [c_{ij}]$" "\n"
                              r"$= [a_{ij} + b_{ij}] + [c_{ij}]$ (definition of addition)" "\n"
                              r"$= [(a_{ij} + b_{ij}) + c_{ij}]$ (definition of addition)" "\n"
                              r"$= [a_{ij} + (b_{ij} + c_{ij})]$ (addition of numbers is associative)" "\n"
                              r"$= [a_{ij}] + [b_{ij} + c_{ij}]$ (definition of addition)" "\n"
                              r"$= [a_{ij}] + ([b_{ij}] + [c_{ij}])$ (definition of addition)" "\n"
                              r"$= A + (B + C)$."),
                    ("remark", r"Because of these two laws, a sum such as $A + B + C$ needs no brackets and may be added in any order."),
                ],
            ),
            concept(
                name="Additive Identity and Additive Inverse", role="derive", pages="47",
                objective="Prove that the zero matrix is the additive identity and that every matrix has an additive inverse.",
                bloom="Analyse", refs=["P: addition laws"],
                key_terms=["additive identity", "additive inverse"],
                blocks=[
                    ("property", r"(iii) Existence of additive identity. Let $A = [a_{ij}]$ be an $m \times n$ matrix and $O$ be the $m \times n$ zero matrix. Then $A + O = O + A = A$." "\n"
                                 r"In other words, $O$ is the additive identity for matrix addition."),
                    ("proof", r"$A + O = [a_{ij} + 0] = [a_{ij}] = A$, because $0$ is the additive identity for numbers." "\n"
                              r"By the commutative law, $O + A = A + O = A$."),
                    ("property", r"(iv) Existence of additive inverse. Let $A = [a_{ij}]_{m \times n}$ be any matrix. We have another matrix $-A = [-a_{ij}]_{m \times n}$ such that $A + (-A) = (-A) + A = O$." "\n"
                                 r"So $-A$ is the additive inverse of $A$, or the negative of $A$."),
                    ("proof", r"$A + (-A) = [a_{ij}] + [-a_{ij}] = [a_{ij} + (-a_{ij})] = [0] = O$, because a number and its negative add to $0$." "\n"
                              r"By the commutative law, $(-A) + A = O$."),
                    ("remark", r"The matrix $[-a_{ij}]$ is the same as $(-1)A$, so this agrees with the definition of the negative. The zero matrix used here must have the same order as $A$."),
                ],
            ),
        ],
    ),
    qtopic(group="Exercise 3.2", qids=["ex3.2.q4"], summary="Computing and verifying a regrouping of three matrices."),
    topic(
        name="Laws of Scalar Multiplication", sections=["3.4.4"],
        objective="Prove the two laws of scalar multiplication.",
        summary="A scalar distributes over a sum of matrices, and a sum of scalars distributes over a matrix.",
        concepts=[
            concept(
                name="Scaling a Sum and Adding Scalars", role="derive", pages="47",
                objective="Prove the two distributive laws that connect scalar multiplication with addition.",
                bloom="Analyse",
                refs=["P: scalar multiplication laws", "Proof: scalar multiple of a sum", "Proof: sum of scalars"],
                key_terms=["distributive laws"],
                blocks=[
                    ("property", r"Let $A = [a_{ij}]$ and $B = [b_{ij}]$ be two matrices of the same order, say $m \times n$, and let $k$ and $l$ be scalars. Then" "\n"
                                 r"(i) $k(A + B) = kA + kB$" "\n"
                                 r"(ii) $(k + l)A = kA + lA$"),
                    ("proof", "Proof of (i).\n"
                              r"$k(A + B) = k([a_{ij}] + [b_{ij}])$" "\n"
                              r"$= k[a_{ij} + b_{ij}]$ (definition of addition)" "\n"
                              r"$= [k(a_{ij} + b_{ij})]$ (definition of scalar multiple)" "\n"
                              r"$= [k a_{ij} + k b_{ij}]$ (distributive law for numbers)" "\n"
                              r"$= [k a_{ij}] + [k b_{ij}]$ (definition of addition)" "\n"
                              r"$= k[a_{ij}] + k[b_{ij}]$ (definition of scalar multiple)" "\n"
                              r"$= kA + kB$."),
                    ("proof", "Proof of (ii).\n"
                              r"$(k + l)A = (k + l)[a_{ij}]$" "\n"
                              r"$= [(k + l)a_{ij}]$ (definition of scalar multiple)" "\n"
                              r"$= [k a_{ij} + l a_{ij}]$ (distributive law for numbers)" "\n"
                              r"$= [k a_{ij}] + [l a_{ij}]$ (definition of addition)" "\n"
                              r"$= k[a_{ij}] + l[a_{ij}]$ (definition of scalar multiple)" "\n"
                              r"$= kA + lA$."),
                    ("remark", r"In (ii) the plus sign on the left adds two numbers, while the plus sign on the right adds two matrices."),
                    ("teaching_example", r"Partly worked. Give the reason for each line in this proof of $k(A - B) = kA - kB$." "\n"
                                         r"$k(A - B) = k[a_{ij} - b_{ij}]$ (reason: ____)" "\n"
                                         r"$= [k(a_{ij} - b_{ij})]$ (reason: ____)" "\n"
                                         r"$= [k a_{ij} - k b_{ij}]$ (reason: ____)" "\n"
                                         r"$= kA - kB$ (reason: ____)" "\n"
                                         "Check: difference of matrices; scalar multiple; distributive law for numbers; scalar multiple and difference again."),
                ],
            ),
        ],
    ),
    topic(
        name="Solving Matrix Equations", sections=["3.4.4"],
        objective="Solve linear matrix equations and find unknown entries.",
        summary="The addition and scalar laws are used to solve for unknown matrices and unknown entries.",
        concepts=[
            concept(
                name="Using the Laws to Solve", role="apply", pages="47 to 50",
                objective="Solve a matrix equation for an unknown matrix and justify each step with a law.", bloom="Apply",
                key_terms=["matrix equation"],
                blocks=[
                    ("text", r"With all matrices of the same order, solve $P + 2X = Q$ for $X$ as follows." "\n"
                             r"$P + 2X - P = Q - P$ (add $-P$ to both sides)" "\n"
                             r"$(P - P) + 2X = Q - P$ (commutative and associative laws)" "\n"
                             r"$O + 2X = Q - P$ ($-P$ is the additive inverse of $P$)" "\n"
                             r"$2X = Q - P$ ($O$ is the additive identity)" "\n"
                             r"$X = \frac{1}{2}(Q - P)$ (multiply both sides by the scalar $\frac{1}{2}$, since $\frac{1}{2}(2x_{ij}) = x_{ij}$ in each position)"),
                    ("teaching_example", r"Partly worked. Find $X$ if $3X - P = Q$, where $P = \begin{bmatrix}1 & 2\\0 & -3\end{bmatrix}$ and $Q = \begin{bmatrix}5 & -2\\9 & 6\end{bmatrix}$." "\n"
                                         "Step 1: $3X = Q + $ ____\n"
                                         r"Step 2: $3X = \begin{bmatrix}6 & 0\\9 & 3\end{bmatrix}$" "\n"
                                         "Step 3: $X = $ ____\n"
                                         r"Check: $3X = Q + P$ and $X = \begin{bmatrix}2 & 0\\3 & 1\end{bmatrix}$."),
                    ("text", "Two unknown matrices: treat the two equations like a pair of simultaneous equations. Add or subtract them, after multiplying by scalars if needed, until one unknown disappears."),
                    ("text", "Unknown entries: first reduce each side to a single matrix using scalar multiples and sums. Then use the equality of matrices, position by position."),
                    ("watch_for", "Never divide by a matrix. You may only divide by a non zero number, which means multiplying by its reciprocal."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg8", "eg9", "eg10", "eg11"],
           summary="Solving for unknown matrices and unknown entries, then a problem on rice sales."),
    qtopic(group="Exercise 3.2",
           qids=["ex3.2.q7", "ex3.2.q8", "ex3.2.q9", "ex3.2.q10", "ex3.2.q11", "ex3.2.q12"],
           summary="Matrix equations in one or two unknown matrices and equations for unknown entries."),
    qtopic(group="Challenge on Addition and Scalars",
           qids=["m3.mcq1", "m3.mcq2", "m3.mcq3", "m3.ar", "m3.case", "m3.hots", "m3.hots2"],
           summary="Multiple choice, reasoning, case study and deeper questions on sums and scalar multiples."),
    topic(
        name="Look Back: Addition and Scalars", sections=["3.4.1", "3.4.2", "3.4.3", "3.4.4"],
        objective="Summarise the operations and their laws and correct common mistakes.",
        summary="Key formulas and laws, common mistakes with counter examples, and a self check.",
        concepts=[
            concept(
                name="Key Ideas on Addition and Scalars", role="reflect", pages="43 to 50", misconceptions=["MC3"],
                key_terms=["sum", "scalar multiple", "difference", "laws"],
                blocks=[
                    ("summary", r"$A + B = [a_{ij} + b_{ij}]$, defined only for the same order." "\n"
                                r"$kA = [k a_{ij}]$, $-A = (-1)A$, $A - B = A + (-1)B$." "\n"
                                r"$A + B = B + A$ and $(A + B) + C = A + (B + C)$." "\n"
                                r"$A + O = O + A = A$ and $A + (-A) = (-A) + A = O$." "\n"
                                r"$k(A + B) = kA + kB$ and $(k + l)A = kA + lA$."),
                    ("watch_for", "Mistake: any two matrices can be added.\n"
                                  r"Counter example: a $2 \times 2$ matrix and a $2 \times 3$ matrix have no sum, because some entries have no partner."),
                    ("watch_for", "Mistake: the order does not matter in a difference.\n"
                                  r"Counter example: $[5] - [2] = [3]$ but $[2] - [5] = [-3]$."),
                    ("checklist", "I can decide whether a sum or difference is defined and compute it.\n"
                                  "I can compute a scalar multiple and a combination of matrices.\n"
                                  "I can prove the four addition laws and the two scalar laws.\n"
                                  "I can solve for unknown matrices and unknown entries."),
                ],
            ),
        ],
    ),
    qtopic(group="Exit Check on Addition and Scalars", qids=["m3.exit1", "m3.exit2", "m3.exit3"],
           summary="Three short questions to confirm combinations, existence of sums and solving."),
]

MODULE = module(
    mid="M3", title="Addition, Subtraction and Scalar Multiplication", short="Addition and Scalars",
    sections="3.4.1 to 3.4.4", pages="43 to 50",
    summary="The sum of matrices, scalar multiples, negative and difference, the laws they obey with proofs, and the solution of matrix equations.",
    objectives=[
        "Add and subtract matrices and state when these operations are defined.",
        "Multiply a matrix by a scalar and form combinations of matrices.",
        "Prove the four laws of matrix addition.",
        "Prove the two laws of scalar multiplication.",
        "Solve matrix equations for unknown matrices and unknown entries.",
    ],
    success=[
        "I can tell at once whether a sum of two matrices exists.",
        r"I can compute expressions such as $3A - 5B$ without sign errors.",
        "I can prove each law by following a general entry and giving the reason for each step.",
        "I can solve equations in one or two unknown matrices.",
    ],
    minutes=220,
    recall=[
        ("When are two matrices said to be equal?",
         "When they have the same order and each pair of corresponding elements is equal.", "previous module"),
        ("What is a zero matrix, and which letter denotes it?",
         r"A matrix whose elements are all $0$, denoted by $O$.", "previous module"),
        (r"Which law of real numbers says $p(q + r) = pq + pr$?", "The distributive law.", "Class 8"),
        (r"State the value of $\sin^2\theta + \cos^2\theta$.", r"$1$", "Class 10"),
    ],
    progression={
        "Hook": ("Two shoe factories whose output must be totalled.", "Card: Two Factories, One Total; video C3-V301"),
        "Recall": ("Equality and the zero matrix, the distributive law and a trigonometric identity.", "Recall block"),
        "Explore": ("Students add factory data, then mix matrices with scalars and change orders.", "Factory card; tool C3-T301"),
        "Understand": ("Position by position action of sums and scalar multiples.", "Video C3-V301"),
        "Formalise": ("Definitions of sum, scalar multiple, negative and difference with the order condition.", "Teaching cards"),
        "Derive and Prove": ("Four addition laws and two scalar laws proved through a general entry.", "Cards on laws; video C3-V302"),
        "Apply": ("Combinations, a sales problem and matrix equations.", "Examples 6 to 11; tool C3-T301; partly worked examples"),
        "Practise": ("Computation, verification and solving for unknowns.", "Exercise 3.2 questions 2 and 4 to 12; videos C3-V303 and C3-V304"),
        "Challenge": ("MCQs, assertion and reason, milk collection case study, a cancellation law and a two condition equation.", "Challenge on Addition and Scalars"),
        "Reflect": ("Formula summary, two mistakes with counter examples, exit check.", "Look Back and Exit Check"),
    },
    misconceptions=["MC3"],
    topics=TOPICS,
    questions=QUESTIONS,
    exit_reveals=[
        ("m3.exit1", "A scalar is not applied to every entry, or signs are lost while subtracting."),
        ("m3.exit2", "The condition of equal order for a sum is not understood, or the scalar law is not used."),
        ("m3.exit3", "The steps for isolating an unknown matrix are not applied in the right order."),
    ],
)
