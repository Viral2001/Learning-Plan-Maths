# -*- coding: utf-8 -*-
"""Media slots added to M3 (Addition, Subtraction and Scalar Multiplication): concept images, videos, diagram decisions."""
from dsl import video, concept_image

SOLVED = "Solved examples and problem-solving methods"
RECAP = "Concept recap and misconception correction"
CONCEPT = "Concept explanation"
NONE = ["none: concept only"]

# ------------------------------------------------------------------ concept images
I_FACTORY = concept_image(
    title="Two factory tables and one total still to fill",
    description=r"The production matrices of the factories at A and B, rows being categories $1, 2, 3$ and columns boys and girls, with an empty $3 \times 2$ total of question marks.",
    spec="White background, 16:9, three blocks side by side, each a matrix with large square brackets, 3 rows and 2 columns, with column headings 'Boys' and 'Girls' above and row headings '1', '2', '3' to the left. First block heading 'Factory at A', rows 80 and 60, 75 and 65, 90 and 85, blue #0072B2 headings. Second block heading 'Factory at B', rows 90 and 50, 70 and 55, 75 and 75, orange #E69F00 headings. Third block heading 'Total', all six places hold a grey (#6B7280) '?'. No arrows, lines or shading linking any entries.",
    labels=["Factory at A", "Factory at B", "Total", "Boys", "Girls", "1", "2", "3", "80", "60", "75", "65", "90",
            "85", "50", "70", "55", "?"],
    context=r"Factory A: $\begin{bmatrix}80 & 60\\75 & 65\\90 & 85\end{bmatrix}$; factory B: $\begin{bmatrix}90 & 50\\70 & 55\\75 & 75\end{bmatrix}$. The totals and the pairing of entries are the student's task, so neither is shown.",
    alt="Two three by two production tables beside an empty total table.",
    checks=["Factory B row three holds 75 and 75", "The total block holds only six question marks",
            "No entry of one table is linked to an entry of the other"],
    must_not_show=["any sum or total value", "highlighting of matching positions"],
)

I_SUM = concept_image(
    title="A sum adds partners from the same position",
    description=r"Two general $2 \times 3$ matrices and their sum with the position in row $2$, column $3$ highlighted in all three, and below them a $2 \times 2$ matrix and a $2 \times 3$ matrix that have no sum.",
    spec="White background, 16:9. Upper part: three matrices in square brackets with 2 rows and 3 columns, written as first + second = third. First: a₁₁, a₁₂, a₁₃ over a₂₁, a₂₂, a₂₃. Second: b₁₁, b₁₂, b₁₃ over b₂₁, b₂₂, b₂₃. Third, each place holding the sum of the letters with the same suffixes: 'a₁₁ + b₁₁', 'a₁₂ + b₁₂', 'a₁₃ + b₁₃' over 'a₂₁ + b₂₁', 'a₂₂ + b₂₂', 'a₂₃ + b₂₃'. Put a pink (#CC79A7) box round row two column three in all three and join the two boxes of the first and second matrices to the third with thin pink curved arrows. Lower part, separated by a thin grey line: a 2 by 2 matrix with rows 2, 3 and 1, 0, a plus sign, a 2 by 3 matrix with rows 1, 2, 3 and 1, 0, 1. Outline the third column of the second one with a dashed red orange (#D55E00) box tagged 'no partner', and write 'sum not defined' to the right.",
    labels=["a₁₁", "a₁₂", "a₁₃", "a₂₁", "a₂₂", "a₂₃", "b₁₁", "b₁₂", "b₁₃", "b₂₁", "b₂₂", "b₂₃", "a₁₁ + b₁₁",
            "a₁₂ + b₁₂", "a₁₃ + b₁₃", "a₂₁ + b₂₁", "a₂₂ + b₂₂", "a₂₃ + b₂₃", "+", "=", "2", "3", "1", "0",
            "no partner", "sum not defined"],
    context=r"$c_{ij} = a_{ij} + b_{ij}$ for matrices of the same order. A $2 \times 2$ and a $2 \times 3$ matrix cannot be added.",
    alt="Entry by entry addition of two matrices, with a pair of different orders that cannot be added.",
    checks=["Every place of the result adds letters with identical suffixes",
            "Only the third column of the 2 by 3 matrix is marked as having no partner"],
)

I_SCALAR = concept_image(
    title="A scalar multiplies every single entry",
    description=r"The matrix $A$ with rows $(3, 1, 1.5)$, $(\sqrt{5}, 7, -3)$, $(2, 0, 5)$ and $3A$ with rows $(9, 3, 4.5)$, $(3\sqrt{5}, 21, -9)$, $(6, 0, 15)$.",
    spec="White background, 16:9. Left: 'A =' and a 3 by 3 matrix in square brackets with rows 3, 1, 1.5 then √5, 7, −3 then 2, 0, 5. A thick pink (#CC79A7) arrow to the right tagged '× 3'. Right: '3A =' and a 3 by 3 matrix with rows 9, 3, 4.5 then 3√5, 21, −9 then 6, 0, 15, entries in green #009E73. Give matching places the same light cell shade in both matrices for the entries 1.5 and 4.5, √5 and 3√5, −3 and −9. Under the arrow: 'same order, 3 × 3'.",
    labels=["A =", "3A =", "× 3", "3", "1", "1.5", "√5", "7", "−3", "2", "0", "5", "9", "4.5", "3√5", "21", "−9",
            "6", "15", "same order, 3 × 3"],
    context=r"$3 \times 3 = 9$, $3 \times 1 = 3$, $3 \times 1.5 = 4.5$, $3 \times \sqrt{5} = 3\sqrt{5}$, $3 \times 7 = 21$, $3 \times (-3) = -9$, $3 \times 2 = 6$, $3 \times 0 = 0$, $3 \times 5 = 15$.",
    alt="A three by three matrix and three times that matrix, entry by entry.",
    checks=["Every entry on the right is three times the entry in the same place on the left",
            "Both matrices are 3 by 3"],
)

I_DIFF = concept_image(
    title="Subtracting means adding the negative",
    description=r"The matrices $A$, $B$, $-B$ and $A - B = A + (-1)B$ for rows $(7, -2)$, $(0, 4)$ and $(3, 5)$, $(-6, 4)$.",
    spec="White background, 16:9, two lines of matrices in square brackets. Top line: 'B =' a matrix with rows 3, 5 and −6, 4; a pink (#CC79A7) arrow tagged '× (−1)'; '−B =' a matrix with rows −3, −5 and 6, −4. Bottom line: 'A =' a matrix with rows 7, −2 and 0, 4; then 'A + (−B) =' a matrix with rows 4, −7 and 6, 0 in green #009E73. A thin grey (#6B7280) arrow leads from the −B matrix down to the result. To the right of the result: 'A − B'.",
    labels=["A =", "B =", "−B =", "A + (−B) =", "A − B", "× (−1)", "7", "−2", "0", "4", "3", "5", "−6", "−3",
            "−5", "6", "−4", "−7"],
    context=r"$-B = \begin{bmatrix}-3 & -5\\6 & -4\end{bmatrix}$ and $A + (-B) = \begin{bmatrix}7 - 3 & -2 - 5\\0 + 6 & 4 - 4\end{bmatrix} = \begin{bmatrix}4 & -7\\6 & 0\end{bmatrix}$.",
    alt="A matrix changed to its negative and then added to another matrix to give the difference.",
    checks=["Every entry of the negative has the opposite sign of the entry of B",
            "The result rows are 4, −7 and 6, 0"],
)

I_LAWS = concept_image(
    title="Matrix laws are number laws in every position",
    description=r"Two proof chains that follow the $(i, j)$th entry: one for $A + B = B + A$ and one for $(A + B) + C = A + (B + C)$.",
    spec="White background, 16:9, two horizontal chains one above the other. Top chain, left heading 'commutative': box 'entry of A + B' with 'aᵢⱼ + bᵢⱼ' under it, an arrow marked '=' and tagged 'numbers commute', box 'entry of B + A' with 'bᵢⱼ + aᵢⱼ' under it. Bottom chain, left heading 'associative': box 'entry of (A + B) + C' with '(aᵢⱼ + bᵢⱼ) + cᵢⱼ' under it, an arrow marked '=' and tagged 'numbers associate', box 'entry of A + (B + C)' with 'aᵢⱼ + (bᵢⱼ + cᵢⱼ)' under it. Left boxes outlined blue #0072B2, right boxes orange #E69F00, arrow tags pink #CC79A7. The suffixes i and j are small subscripts.",
    labels=["commutative", "associative", "entry of A + B", "entry of B + A", "entry of (A + B) + C",
            "entry of A + (B + C)", "aᵢⱼ + bᵢⱼ", "bᵢⱼ + aᵢⱼ", "(aᵢⱼ + bᵢⱼ) + cᵢⱼ", "aᵢⱼ + (bᵢⱼ + cᵢⱼ)",
            "numbers commute", "numbers associate", "="],
    context=r"The matrices have the same order, so it is enough that the $(i, j)$th entries agree: $a_{ij} + b_{ij} = b_{ij} + a_{ij}$ and $(a_{ij} + b_{ij}) + c_{ij} = a_{ij} + (b_{ij} + c_{ij})$.",
    alt="Two chains showing that the commutative and associative laws of matrices rest on the same laws for numbers.",
    checks=["The order of the letters changes only in the top chain", "Only the brackets move in the bottom chain"],
)

I_IDINV = concept_image(
    title="A matrix and its negative cancel to the zero matrix",
    description=r"The $2 \times 3$ matrix $A$ with rows $(4, -1, 0)$ and $(\sqrt{2}, 3, -5)$ added to its negative, giving the $2 \times 3$ zero matrix.",
    spec="White background, 16:9. One line of three matrices in square brackets, each with 2 rows and 3 columns, written as first + second = third. First, caption 'A' below: rows 4, −1, 0 and √2, 3, −5 in blue #0072B2. Second, caption '−A': rows −4, 1, 0 and −√2, −3, 5 in orange #E69F00. Third, caption 'O, order 2 × 3': six zeros in green #009E73. Under the whole line a second short line of text: 'A + O = A'.",
    labels=["A", "−A", "O, order 2 × 3", "+", "=", "4", "−1", "0", "√2", "3", "−5", "−4", "1", "−√2", "−3", "5",
            "A + O = A"],
    context=r"Each place adds a number to its negative: $4 + (-4) = 0$, $-1 + 1 = 0$, $0 + 0 = 0$, $\sqrt{2} + (-\sqrt{2}) = 0$, $3 + (-3) = 0$, $-5 + 5 = 0$.",
    alt="A matrix added to its negative gives the zero matrix of the same order.",
    checks=["Every entry of the second matrix is the negative of the entry in the same place of the first",
            "The zero matrix has two rows and three columns"],
)

I_SCALAWS = concept_image(
    title="Add then scale, or scale then add",
    description=r"Two routes from $A$ and $B$ to the same matrix: $3(A + B)$ and $3A + 3B$ both equal $\begin{bmatrix}12 & 9\\21 & 6\end{bmatrix}$.",
    spec="White background, 16:9. Far left: 'A =' rows 1, 4 and 2, 0, and below it 'B =' rows 3, −1 and 5, 2, all in square brackets. Upper route, blue #0072B2: arrow tagged 'add' to 'A + B =' rows 4, 3 and 7, 2, then arrow tagged '× 3' to the result. Lower route, orange #E69F00: arrow tagged '× 3' to two matrices '3A =' rows 3, 12 and 6, 0 and '3B =' rows 9, −3 and 15, 6, then arrow tagged 'add' to the result. Both routes end at one single matrix on the far right in green #009E73 with rows 12, 9 and 21, 6.",
    labels=["A =", "B =", "A + B =", "3A =", "3B =", "add", "× 3", "1", "4", "2", "0", "3", "−1", "5", "7", "12",
            "6", "9", "−3", "15", "21"],
    context=r"$A + B = \begin{bmatrix}4 & 3\\7 & 2\end{bmatrix}$, $3(A + B) = \begin{bmatrix}12 & 9\\21 & 6\end{bmatrix}$; $3A + 3B = \begin{bmatrix}3 + 9 & 12 - 3\\6 + 15 & 0 + 6\end{bmatrix}$ gives the same matrix.",
    alt="Two routes, adding first or scaling first, arriving at the same matrix.",
    checks=["Both routes end at the same single matrix", "The result rows are 12, 9 and 21, 6",
            "Row one of 3B is 9 and −3"],
)

I_SOLVE = concept_image(
    title="Isolating X with one law at each step",
    description=r"The chain of equations from $P + 2X = Q$ to $X = \frac{1}{2}(Q - P)$ with the reason beside each step.",
    spec="White background, 16:9. Five equation boxes stacked top to bottom in the left centre, each joined to the next by a downward grey (#6B7280) arrow: 'P + 2X = Q', '(P − P) + 2X = Q − P', 'O + 2X = Q − P', '2X = Q − P', 'X = ½(Q − P)'. Beside each arrow, to the right, in pink #CC79A7, the reason from top to bottom: 'add −P, then regroup', 'additive inverse', 'additive identity', 'multiply by ½'. The last box is outlined in green #009E73.",
    labels=["P + 2X = Q", "(P − P) + 2X = Q − P", "O + 2X = Q − P", "2X = Q − P", "X = ½(Q − P)",
            "add −P, then regroup", "additive inverse", "additive identity", "multiply by ½"],
    context=r"All matrices have the same order. Adding $-P$ and using the commutative and associative laws gives $(P - P) + 2X = Q - P$; then $O + 2X = Q - P$, $2X = Q - P$, $X = \frac{1}{2}(Q - P)$.",
    alt="A flow of four steps solving a matrix equation for X with the reason for each step.",
    checks=["There are five equations and four reasons", "The reasons are in the order of the steps"],
)

I_KEY = concept_image(
    title="Operations and laws of addition and scalars",
    description=r"A summary sheet of the three operations, the condition of equal order, the four addition laws and the two scalar laws.",
    spec="White background, 16:9, three columns of boxes. Column one, heading 'Operations' (blue #0072B2): 'A + B: add partners', 'kA: scale every entry', 'A − B = A + (−1)B', and below them a pink (#CC79A7) note 'sum needs the same order'. Column two, heading 'Addition laws' (orange #E69F00): 'A + B = B + A', '(A + B) + C = A + (B + C)', 'A + O = A', 'A + (−A) = O'. Column three, heading 'Scalar laws' (green #009E73): 'k(A + B) = kA + kB', '(k + l)A = kA + lA'.",
    labels=["Operations", "A + B: add partners", "kA: scale every entry", "A − B = A + (−1)B", "sum needs the same order",
            "Addition laws", "A + B = B + A", "(A + B) + C = A + (B + C)", "A + O = A", "A + (−A) = O",
            "Scalar laws", "k(A + B) = kA + kB", "(k + l)A = kA + lA"],
    context=r"Matrices of the same order: commutative, associative, identity and inverse laws of addition, and the two distributive laws for scalars.",
    alt="A three column summary of operations, addition laws and scalar laws for matrices.",
    checks=["Four addition laws and two scalar laws are listed", "No law of multiplication of two matrices appears"],
)

# ------------------------------------------------------------------ card videos
V_FACTORY = video(
    vid="C3-V321", title="Which Numbers Belong Together?",
    concept="Matching entries that describe the same item before adding data", pages="43",
    objective="Identify the pairs of entries in two data matrices that may be added.",
    category="Applications and mathematical modelling",
    scenes=[
        ("0:00-0:45", "Fatima has two shoe factories, at A and at B. In each table the price categories run down the side and boys and girls run across the top.",
         r"Factory A: $\begin{bmatrix}80 & 60\\75 & 65\\90 & 85\end{bmatrix}$; factory B: $\begin{bmatrix}90 & 50\\70 & 55\\75 & 75\end{bmatrix}$, with headings."),
        ("0:45-1:20", "She wants totals. Take the eighty at factory A. It counts boys' shoes in category one. Its partner at B must count exactly the same kind of shoe, which is the ninety.",
         r"$80$ ringed in A and $90$ ringed in B, in the same place."),
        ("1:20-2:15", "Adding eighty to fifty would mix boys' shoes with girls' shoes, and the answer would describe nothing Fatima asked about. Now you choose. Pause and find the partner at B of the sixty five at A.",
         r"$65$ ringed in A; after the pause $55$ is ringed in B."),
        ("2:15-3:00", "The rule you are using is: same row and same column. Finish the six totals yourself and write them in a rectangle of the same shape.",
         r"An empty $3 \times 2$ grid of question marks; one place shows $80 + 90$."),
    ],
    equations=[r"Partners share the same row and the same column"],
    examples=NONE,
    pauses=[
        ("1:45", r"Which number at factory B should be added to the $65$ of factory A?",
         r"$55$, because both count girls' shoes in category $2$."),
        ("2:40", "What shape should the table of totals have?", r"$3 \times 2$, the same as each factory table."),
    ],
    takeaway="Add only numbers that describe the same item, those in the same row and the same column.",
    minutes=3,
    post_check=[
        (r"Factory A is $\begin{bmatrix}80 & 60\\75 & 65\\90 & 85\end{bmatrix}$ and factory B is $\begin{bmatrix}90 & 50\\70 & 55\\75 & 75\end{bmatrix}$. Which number of B pairs with the $90$ in row $3$ of A?", r"$75$"),
        ("How many pairs of numbers must be added to total these two factory tables?", r"$6$"),
    ],
    summary="Looks at the two factory tables, shows why only entries describing the same item may be added and leaves the totals for the student to complete.",
)

V_SCALAR = video(
    vid="C3-V322", title="What Scaling Keeps and What It Changes",
    concept="Scalar multiples with fractions, negative numbers and zero, and common factors",
    pages="44 to 45",
    objective=r"Compute $kA$ for different real scalars and recognise a factor common to all entries.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:35", "You have seen a table of shoes doubled. A scalar is a single number, and it may be a fraction, negative or zero. Let us watch what each does to one matrix.",
         r"$A = \begin{bmatrix}6 & -4\\0 & 10\end{bmatrix}$"),
        ("0:35-1:20", "Half of A halves every entry. Minus three times A multiplies every entry by minus three, so each nonzero sign flips. Pause and compute it.",
         r"$\frac{1}{2}A = \begin{bmatrix}3 & -2\\0 & 5\end{bmatrix}$, $-3A = \begin{bmatrix}-18 & 12\\0 & -30\end{bmatrix}$"),
        ("1:20-2:10", "What about zero times A and one times A? Decide before the board does. Notice that the order never changes under scaling.",
         r"$0A = O$, $1A = A$"),
        ("2:10-3:00", "Now run it backwards. If every entry shares a factor, you may take it outside as a scalar. A factor shared by only one row cannot be taken out of the whole matrix.",
         r"$\begin{bmatrix}6 & -4\\0 & 10\end{bmatrix} = 2\begin{bmatrix}3 & -2\\0 & 5\end{bmatrix}$; $\begin{bmatrix}2 & 4\\3 & 5\end{bmatrix} \neq 2\begin{bmatrix}1 & 2\\3 & 5\end{bmatrix}$"),
    ],
    equations=[r"$kA = [k a_{ij}]_{m \times n}$", r"$0A = O$, $1A = A$"],
    examples=NONE,
    pauses=[
        ("0:55", r"Compute $-3A$ for $A = \begin{bmatrix}6 & -4\\0 & 10\end{bmatrix}$.",
         r"$\begin{bmatrix}-18 & 12\\0 & -30\end{bmatrix}$"),
        ("1:30", r"What are $0A$ and $1A$?", r"$0A$ is the zero matrix of the same order and $1A = A$."),
    ],
    takeaway="A scalar acts on every entry and leaves the order unchanged.",
    minutes=3,
    post_check=[
        (r"Compute $\frac{1}{3}\begin{bmatrix}9 & -6 & 12\end{bmatrix}$.", r"$\begin{bmatrix}3 & -2 & 4\end{bmatrix}$"),
        (r"Write $\begin{bmatrix}5 & 15\\-10 & 0\end{bmatrix}$ as $5$ times a matrix.",
         r"$5\begin{bmatrix}1 & 3\\-2 & 0\end{bmatrix}$"),
    ],
    summary="Applies fractional, negative, zero and unit scalars to one matrix and then takes a common factor of all entries outside as a scalar.",
)

V_DIFF = video(
    vid="C3-V323", title="Subtracting in Either Order",
    concept="Signs in a difference and the link between the two orders of subtraction", pages="45 to 46",
    objective=r"Compute $A - B$ with negative entries and relate it to $B - A$.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:35", "You know that A minus B means A plus the negative of B. The danger lies in the signs, so let us watch them closely.",
         r"$A = \begin{bmatrix}7 & -2\\0 & 4\end{bmatrix}$, $B = \begin{bmatrix}3 & 5\\-6 & 4\end{bmatrix}$"),
        ("0:35-1:30", "Change the sign of every entry of B, then add. Look at the lower left place and pause. Subtracting minus six is the same as adding six.",
         r"$-B = \begin{bmatrix}-3 & -5\\6 & -4\end{bmatrix}$, $A - B = \begin{bmatrix}4 & -7\\6 & 0\end{bmatrix}$"),
        ("1:30-2:20", "Now subtract the other way round. Pause first. Every entry comes out with the opposite sign.",
         r"$B - A = \begin{bmatrix}-4 & 7\\-6 & 0\end{bmatrix} = -(A - B)$"),
        ("2:20-3:00", "This always happens, because in each place b minus a is the negative of a minus b. So the order of subtraction matters. A difference, like a sum, needs matrices of the same order.",
         r"$b_{ij} - a_{ij} = -(a_{ij} - b_{ij})$"),
    ],
    equations=[r"$A - B = A + (-1)B$", r"$B - A = -(A - B)$"],
    examples=NONE,
    pauses=[
        ("0:55", r"In $\begin{bmatrix}7 & -2\\0 & 4\end{bmatrix} - \begin{bmatrix}3 & 5\\-6 & 4\end{bmatrix}$, what is the lower left entry?",
         r"$0 - (-6) = 6$"),
        ("1:40", r"Write $\begin{bmatrix}3 & 5\\-6 & 4\end{bmatrix} - \begin{bmatrix}7 & -2\\0 & 4\end{bmatrix}$ before it appears.",
         r"$\begin{bmatrix}-4 & 7\\-6 & 0\end{bmatrix}$"),
    ],
    takeaway=r"$B - A = -(A - B)$, so the order of subtraction matters.",
    minutes=3,
    post_check=[
        (r"If $A - B = \begin{bmatrix}2 & -9\end{bmatrix}$, what is $B - A$?", r"$\begin{bmatrix}-2 & 9\end{bmatrix}$"),
        (r"Compute $\begin{bmatrix}1 & 8\end{bmatrix} - \begin{bmatrix}-4 & 3\end{bmatrix}$.", r"$\begin{bmatrix}5 & 5\end{bmatrix}$"),
    ],
    summary="Computes a difference with negative entries in both orders and shows that the two results are negatives of each other.",
)

V_IDINV = video(
    vid="C3-V324", title="Which Zero, and Which Negative?",
    concept="Choosing the zero matrix of the right order and building the additive inverse", pages="47",
    objective="Choose the correct zero matrix for a given matrix and write and check its additive inverse.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:30", "Adding O changes nothing, and adding the negative cancels everything. Here are the details that matter when you use these two facts.",
         r"$A + O = A$ and $A + (-A) = O$"),
        ("0:30-1:05", "There is not just one zero matrix. There is one for every order. Pause and say which one fits this matrix.",
         r"$A = \begin{bmatrix}4 & -1 & 0\\\sqrt{2} & 3 & -5\end{bmatrix}$; a $2 \times 3$ zero matrix accepted, a $3 \times 2$ zero matrix crossed out."),
        ("1:05-1:50", "Now build the negative by changing the sign of every entry. Pause and write it. The zero entry stays zero.",
         r"$-A = \begin{bmatrix}-4 & 1 & 0\\-\sqrt{2} & -3 & 5\end{bmatrix}$"),
        ("1:50-2:30", "Check by adding. Every place holds a number plus its negative, so all six give zero. This negative is exactly minus one times A.",
         r"$A + (-A) = O$ and $-A = (-1)A$"),
    ],
    equations=[r"$A + O = O + A = A$", r"$A + (-A) = (-A) + A = O$", r"$-A = [-a_{ij}] = (-1)A$"],
    examples=NONE,
    pauses=[
        ("0:42", r"What is the order of the zero matrix that can be added to a $2 \times 3$ matrix?", r"$2 \times 3$"),
        ("1:18", r"Write $-A$ for $A = \begin{bmatrix}4 & -1 & 0\\\sqrt{2} & 3 & -5\end{bmatrix}$.",
         r"$\begin{bmatrix}-4 & 1 & 0\\-\sqrt{2} & -3 & 5\end{bmatrix}$"),
    ],
    takeaway=r"The zero matrix must match the order of $A$, and $-A$ changes the sign of every entry.",
    minutes=2.5,
    post_check=[
        (r"What is the additive inverse of $\begin{bmatrix}-7 & 2\end{bmatrix}$?", r"$\begin{bmatrix}7 & -2\end{bmatrix}$"),
        (r"What is the additive identity for matrices of order $4 \times 1$?", r"The $4 \times 1$ zero matrix."),
    ],
    summary="Chooses the zero matrix that fits a given order, builds the negative of a matrix and checks that the two add to the zero matrix.",
)

V_SCALAWS = video(
    vid="C3-V325", title="Two Plus Signs, Two Short Cuts",
    concept="Using the two scalar laws to shorten computations", pages="47",
    objective=r"Use $k(A + B) = kA + kB$ and $(k + l)A = kA + lA$ in both directions to simplify computations.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:35", "Both scalar laws have been proved. Notice that the two plus signs in the second law do different jobs, and then put the laws to work.",
         r"$(k + l)A = kA + lA$, with the words adds numbers under the left plus sign and adds matrices under the right plus sign."),
        ("0:35-1:35", "Suppose you need six A plus six B. You could scale twice and then add. Or add first and scale once. Pause and find A plus B.",
         r"$A = \begin{bmatrix}19 & -4\\7 & 0\end{bmatrix}$, $B = \begin{bmatrix}-9 & 14\\3 & 5\end{bmatrix}$; $6A + 6B = 6(A + B) = 6\begin{bmatrix}10 & 10\\10 & 5\end{bmatrix} = \begin{bmatrix}60 & 60\\60 & 30\end{bmatrix}$"),
        ("1:35-2:20", "Next, thirteen A minus three A. Collect the numbers first and scale once.",
         r"$13A - 3A = (13 + (-3))A = 10A = \begin{bmatrix}190 & -40\\70 & 0\end{bmatrix}$"),
        ("2:20-3:00", "Collecting needs something in common: the same scalar in the first law, the same matrix in the second. Two A plus three B has neither, so it stays as it is.",
         r"$2A + 3B = \begin{bmatrix}11 & 34\\23 & 15\end{bmatrix}$ but $5(A + B) = \begin{bmatrix}50 & 50\\50 & 25\end{bmatrix}$"),
    ],
    equations=[r"$k(A + B) = kA + kB$", r"$(k + l)A = kA + lA$"],
    examples=NONE,
    pauses=[
        ("1:00", r"Find $A + B$ for $A = \begin{bmatrix}19 & -4\\7 & 0\end{bmatrix}$ and $B = \begin{bmatrix}-9 & 14\\3 & 5\end{bmatrix}$.",
         r"$\begin{bmatrix}10 & 10\\10 & 5\end{bmatrix}$"),
        ("1:45", r"Write $13A - 3A$ as a single scalar multiple of $A$.", r"$10A$"),
    ],
    takeaway="A common scalar or a common matrix can be collected, and collecting first often saves work.",
    minutes=3,
    post_check=[
        (r"Simplify $4A + 9A$.", r"$13A$"),
        (r"If $P + Q = \begin{bmatrix}2 & -1\end{bmatrix}$, what is $7P + 7Q$?", r"$\begin{bmatrix}14 & -7\end{bmatrix}$"),
    ],
    summary="Reads the two kinds of plus sign in the scalar laws and uses the laws to collect terms before computing.",
)

V_SOLVE = video(
    vid="C3-V326", title="Solving for a Matrix, One Law at a Time",
    concept="Isolating an unknown matrix and why we never divide by a matrix", pages="47 to 50",
    objective=r"Solve an equation of the form $P + 2X = Q$ and give the law that allows each step.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:35", "We want the matrix X in this equation, where all the matrices have the same order. The aim is to leave X alone on one side. Pause: what would you add first?",
         r"$P = \begin{bmatrix}2 & 5\\-1 & 3\end{bmatrix}$, $Q = \begin{bmatrix}8 & -1\\7 & 3\end{bmatrix}$, $P + 2X = Q$"),
        ("0:35-1:45", "Add minus P to both sides. Reorder and regroup, then P and minus P give O, and O adds nothing. Each move has a law behind it.",
         r"$(P + (-P)) + 2X = Q - P$ (commutative, associative); $O + 2X = Q - P$ (inverse); $2X = Q - P$ (identity)."),
        ("1:45-2:40", "Now subtract position by position and take half of every entry. Pause and do both before they appear.",
         r"$Q - P = \begin{bmatrix}6 & -6\\8 & 0\end{bmatrix}$, $X = \frac{1}{2}(Q - P) = \begin{bmatrix}3 & -3\\4 & 0\end{bmatrix}$"),
        ("2:40-3:30", "Check in the original equation. And a warning: we multiplied by one half, which is a number. We never divide by a matrix.",
         r"$P + 2X = \begin{bmatrix}8 & -1\\7 & 3\end{bmatrix} = Q$"),
    ],
    equations=[r"$P + 2X = Q$", r"$X = \frac{1}{2}(Q - P)$"],
    examples=NONE,
    pauses=[
        ("0:28", r"In $P + 2X = Q$, what should be added to both sides first?", r"$-P$"),
        ("1:55", r"Find $Q - P$ and then $X$.",
         r"$Q - P = \begin{bmatrix}6 & -6\\8 & 0\end{bmatrix}$ and $X = \begin{bmatrix}3 & -3\\4 & 0\end{bmatrix}$"),
    ],
    takeaway="Isolate the unknown matrix with the laws of addition, then multiply by the reciprocal of its scalar.",
    minutes=3.5,
    post_check=[
        (r"All matrices have the same order. Solve $X + P = Q$ for $X$.", r"$X = Q - P$"),
        (r"Solve $5X = \begin{bmatrix}10 & -15\end{bmatrix}$.", r"$X = \begin{bmatrix}2 & -3\end{bmatrix}$"),
    ],
    summary="Solves a matrix equation step by step, naming the law used at each move, checks the answer and warns against dividing by a matrix.",
)

V_KEY = video(
    vid="C3-V327", title="Addition and Scalars: Two Traps",
    concept="Recap of the operations and laws with two common mistakes", pages="43 to 50",
    objective="Decide when a sum is defined and avoid swapping the order in a difference.",
    category=RECAP,
    scenes=[
        ("0:00-0:45", "Three operations so far: add partners, scale every entry, and subtract by adding the negative.",
         r"$A + B = [a_{ij} + b_{ij}]$, $kA = [k a_{ij}]$, $A - B = A + (-1)B$"),
        ("0:45-1:45", "Trap one. Both of these hold the same two numbers, so surely they can be added? Pause and decide. One is a column and one is a row, so the orders differ and there is no sum.",
         r"$\begin{bmatrix}3\\4\end{bmatrix}$ and $\begin{bmatrix}3 & 4\end{bmatrix}$ with orders $2 \times 1$ and $1 \times 2$."),
        ("1:45-2:40", "Trap two. Addition lets you swap, so does subtraction? Test with a one by one matrix and pause. The two answers have opposite signs.",
         r"$[9] - [4] = [5]$ but $[4] - [9] = [-5]$"),
        ("2:40-3:30", "What does survive? Addition is commutative and associative, O is its identity, every matrix has a negative, and scalars distribute both ways. These are the tools for solving equations.",
         r"$A + B = B + A$, $(A + B) + C = A + (B + C)$, $A + O = A$, $A + (-A) = O$, $k(A + B) = kA + kB$, $(k + l)A = kA + lA$"),
    ],
    equations=[r"$A + B = B + A$ but in general $A - B \neq B - A$"],
    examples=NONE,
    pauses=[
        ("1:05", r"Can $\begin{bmatrix}3\\4\end{bmatrix}$ be added to $\begin{bmatrix}3 & 4\end{bmatrix}$?",
         r"No. Their orders are $2 \times 1$ and $1 \times 2$."),
        ("2:05", r"Compare $[9] - [4]$ with $[4] - [9]$.", r"They are $[5]$ and $[-5]$."),
    ],
    takeaway="A sum needs equal orders, and the order of subtraction matters.",
    minutes=3.5,
    post_check=[
        (r"Is $A + B$ defined when $A$ and $B$ both have order $4 \times 2$? State the order of the sum.", r"Yes, $4 \times 2$."),
        (r"Compute $2\begin{bmatrix}3 & 0\end{bmatrix} - \begin{bmatrix}1 & 5\end{bmatrix}$.", r"$\begin{bmatrix}5 & -5\end{bmatrix}$"),
    ],
    summary="Recaps the operations, disproves two common mistakes with small matrices and lists the laws that do hold.",
)

# ------------------------------------------------------------------ question videos
Q_EG6 = video(
    vid="C3-V351", title="Solved: Adding Matrices with Surds",
    concept="Sum of two 2 by 3 matrices with surd and fraction entries", pages="44",
    objective="Check that a sum is defined and add corresponding entries, keeping surds exact.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find A plus B for these two matrices. Pause and try it first.",
         r"$A = \begin{bmatrix}\sqrt{3} & 1 & -1\\2 & 3 & 0\end{bmatrix}$, $B = \begin{bmatrix}2 & \sqrt{5} & 1\\-2 & 3 & \frac{1}{2}\end{bmatrix}$"),
        ("0:35-1:00", "Before adding, compare the orders. Both are two by three, so every entry has a partner.",
         r"Orders $2 \times 3$ and $2 \times 3$."),
        ("1:00-1:40", "Add the first rows place by place. Unlike terms, such as a surd and a whole number, stay as a sum.",
         r"Row $1$: $2 + \sqrt{3}$, $1 + \sqrt{5}$, $1 - 1 = 0$."),
        ("1:40-2:10", "Now the second row. Pause and add it yourself.",
         r"Row $2$: $2 - 2 = 0$, $3 + 3 = 6$, $0 + \frac{1}{2} = \frac{1}{2}$."),
        ("2:10-2:30", "Place both rows in a two by three matrix.",
         r"$A + B = \begin{bmatrix}2 + \sqrt{3} & 1 + \sqrt{5} & 0\\0 & 6 & \frac{1}{2}\end{bmatrix}$"),
    ],
    equations=[r"$A + B = [a_{ij} + b_{ij}]$"],
    examples=["Example 6"],
    pauses=[
        ("0:25", r"Try it first. Is $A + B$ defined? Why?", r"Yes. Both matrices have order $2 \times 3$."),
        ("1:45", "Find the second row of the sum.", r"$0$, $6$, $\frac{1}{2}$"),
    ],
    takeaway="Check the orders, add partners, and leave surds in exact form.",
    minutes=2.5,
    post_check=[
        (r"Compute $\begin{bmatrix}\sqrt{2} & 4\end{bmatrix} + \begin{bmatrix}1 & -4\end{bmatrix}$.",
         r"$\begin{bmatrix}1 + \sqrt{2} & 0\end{bmatrix}$"),
        (r"Compute $\begin{bmatrix}\frac{1}{3}\\-5\end{bmatrix} + \begin{bmatrix}\frac{2}{3}\\\sqrt{7}\end{bmatrix}$.",
         r"$\begin{bmatrix}1\\-5 + \sqrt{7}\end{bmatrix}$"),
    ],
    summary="Checks that two matrices have the same order and adds them entry by entry, keeping surds and fractions exact.",
)

Q_EG7 = video(
    vid="C3-V352", title="Solved: Computing 2A Minus B",
    concept="A scalar multiple combined with a difference", pages="46",
    objective=r"Compute $2A - B$ by writing it as $2A + (-1)B$.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find two A minus B. Pause and try it first.",
         r"$A = \begin{bmatrix}1 & 2 & 3\\2 & 3 & 1\end{bmatrix}$, $B = \begin{bmatrix}3 & -1 & 3\\-1 & 0 & 2\end{bmatrix}$"),
        ("0:35-1:05", "A difference is a sum in disguise. Write two A minus B as two A plus minus one times B. This way every sign is handled before we add.",
         r"$2A - B = 2A + (-1)B$"),
        ("1:05-1:40", "Double every entry of A.",
         r"$2A = \begin{bmatrix}2 & 4 & 6\\4 & 6 & 2\end{bmatrix}$"),
        ("1:40-2:10", "Next change the sign of every entry of B. Pause and write it. Negative entries become positive.",
         r"$(-1)B = \begin{bmatrix}-3 & 1 & -3\\1 & 0 & -2\end{bmatrix}$"),
        ("2:10-3:00", "Finally add the two matrices position by position. Pause before the result appears.",
         r"$\begin{bmatrix}2 - 3 & 4 + 1 & 6 - 3\\4 + 1 & 6 + 0 & 2 - 2\end{bmatrix} = \begin{bmatrix}-1 & 5 & 3\\5 & 6 & 0\end{bmatrix}$"),
    ],
    equations=[r"$2A - B = 2A + (-1)B$"],
    examples=["Example 7"],
    pauses=[
        ("0:25", r"Try it first. Rewrite $2A - B$ as a sum.", r"$2A + (-1)B$"),
        ("1:48", r"Write $(-1)B$ for $B = \begin{bmatrix}3 & -1 & 3\\-1 & 0 & 2\end{bmatrix}$.",
         r"$\begin{bmatrix}-3 & 1 & -3\\1 & 0 & -2\end{bmatrix}$"),
        ("2:18", r"Add $2A$ and $(-1)B$.", r"$\begin{bmatrix}-1 & 5 & 3\\5 & 6 & 0\end{bmatrix}$"),
    ],
    takeaway="Turn the difference into a sum, scale first, then add.",
    minutes=3,
    post_check=[
        (r"With $A = \begin{bmatrix}1 & 2 & 3\\2 & 3 & 1\end{bmatrix}$ and $B = \begin{bmatrix}3 & -1 & 3\\-1 & 0 & 2\end{bmatrix}$, what is the entry in row $1$, column $1$ of $A - 2B$?",
         r"$-5$"),
        (r"Compute $2\begin{bmatrix}4 & 0\end{bmatrix} - \begin{bmatrix}-1 & 7\end{bmatrix}$.", r"$\begin{bmatrix}9 & -7\end{bmatrix}$"),
    ],
    summary="Rewrites two A minus B as a sum, scales each matrix and adds the results entry by entry.",
)

Q_EG8 = video(
    vid="C3-V353", title="Solved: Finding X when 2A + 3X = 5B",
    concept="Solving for an unknown matrix with the laws of addition", pages="47 to 48",
    objective="Solve a linear matrix equation for the unknown matrix and compute it.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the matrix X such that two A plus three X equals five B. Pause and try it first.",
         r"$A = \begin{bmatrix}8 & 0\\4 & -2\\3 & 6\end{bmatrix}$, $B = \begin{bmatrix}2 & -2\\4 & 2\\-5 & 1\end{bmatrix}$, $2A + 3X = 5B$"),
        ("0:30-1:20", "Add minus two A to both sides. The commutative law lets us bring two A next to minus two A.",
         r"$2A + 3X - 2A = 5B - 2A$; $2A - 2A + 3X = 5B - 2A$"),
        ("1:20-1:55", "Minus two A is the additive inverse of two A, so we get O. And O is the additive identity, so three X stands alone. Pause and write X.",
         r"$O + 3X = 5B - 2A$; $3X = 5B - 2A$; $X = \frac{1}{3}(5B - 2A)$"),
        ("1:55-2:55", "Now compute inside the bracket. Scale B by five and A by minus two, then add. Pause before the sum appears.",
         r"$\begin{bmatrix}10 & -10\\20 & 10\\-25 & 5\end{bmatrix} + \begin{bmatrix}-16 & 0\\-8 & 4\\-6 & -12\end{bmatrix} = \begin{bmatrix}-6 & -10\\12 & 14\\-31 & -7\end{bmatrix}$"),
        ("2:55-4:00", "Last, multiply every entry by one third. Entries that do not divide exactly stay as fractions. X has three rows and two columns, like A and B.",
         r"$X = \begin{bmatrix}-2 & -\frac{10}{3}\\4 & \frac{14}{3}\\-\frac{31}{3} & -\frac{7}{3}\end{bmatrix}$"),
    ],
    equations=[r"$3X = 5B - 2A$", r"$X = \frac{1}{3}(5B - 2A)$"],
    examples=["Example 8"],
    pauses=[
        ("0:20", r"Try it first. What must be the order of $X$?", r"$3 \times 2$"),
        ("1:40", r"From $3X = 5B - 2A$, write $X$.", r"$X = \frac{1}{3}(5B - 2A)$"),
        ("2:20", r"Find $5B - 2A$.", r"$\begin{bmatrix}-6 & -10\\12 & 14\\-31 & -7\end{bmatrix}$"),
    ],
    takeaway="Isolate the unknown matrix with the laws first, then substitute and compute.",
    minutes=4,
    post_check=[
        (r"Solve $2X = \begin{bmatrix}4 & -6\end{bmatrix} - \begin{bmatrix}2 & 4\end{bmatrix}$.", r"$X = \begin{bmatrix}1 & -5\end{bmatrix}$"),
        (r"If $4X = 3A$, write $X$ in terms of $A$.", r"$X = \frac{3}{4}A$"),
    ],
    summary="Isolates the unknown matrix using the laws of matrix addition, computes five B minus two A and divides every entry by three.",
)

Q_EG9 = video(
    vid="C3-V354", title="Solved: X and Y from Their Sum and Difference",
    concept="Two unknown matrices from two equations", pages="48",
    objective="Find two unknown matrices from their sum and their difference.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "We know X plus Y and X minus Y. Find X and Y. Pause and try it first.",
         r"$X + Y = \begin{bmatrix}5 & 2\\0 & 9\end{bmatrix}$, $X - Y = \begin{bmatrix}3 & 6\\0 & -1\end{bmatrix}$"),
        ("0:35-1:10", "Add the two equations. Y and minus Y cancel, leaving two X.",
         r"$(X + X) + (Y - Y) = \begin{bmatrix}8 & 8\\0 & 8\end{bmatrix}$, so $2X = \begin{bmatrix}8 & 8\\0 & 8\end{bmatrix}$"),
        ("1:10-1:40", "Halve every entry to get X.",
         r"$X = \begin{bmatrix}4 & 4\\0 & 4\end{bmatrix}$"),
        ("1:40-2:40", "To remove X, subtract the second equation from the first. Pause and find two Y. Watch the lower right entry: nine minus minus one.",
         r"$(X - X) + (Y + Y) = \begin{bmatrix}2 & -4\\0 & 10\end{bmatrix}$, so $2Y = \begin{bmatrix}2 & -4\\0 & 10\end{bmatrix}$"),
        ("2:40-3:30", "Halve again, then check that X plus Y gives the first matrix we were told.",
         r"$Y = \begin{bmatrix}1 & -2\\0 & 5\end{bmatrix}$; $X + Y = \begin{bmatrix}5 & 2\\0 & 9\end{bmatrix}$"),
    ],
    equations=[r"$2X = (X + Y) + (X - Y)$", r"$2Y = (X + Y) - (X - Y)$"],
    examples=["Example 9"],
    pauses=[
        ("0:25", r"Try it first. What happens to $Y$ if the two equations are added?", r"It cancels, leaving $2X$."),
        ("1:55", "Subtract the second equation from the first. What is $2Y$?",
         r"$\begin{bmatrix}2 & -4\\0 & 10\end{bmatrix}$"),
    ],
    takeaway="Add to remove one unknown matrix, subtract to remove the other, then halve.",
    minutes=3.5,
    post_check=[
        (r"If $X + Y = [10]$ and $X - Y = [4]$, find $X$ and $Y$.", r"$X = [7]$, $Y = [3]$"),
        (r"If $X + Y = \begin{bmatrix}1 & 6\end{bmatrix}$ and $X - Y = \begin{bmatrix}3 & -2\end{bmatrix}$, find $X$.",
         r"$X = \begin{bmatrix}2 & 2\end{bmatrix}$"),
    ],
    summary="Adds and subtracts two matrix equations to find both unknown matrices and checks the result.",
)

Q_EG10 = video(
    vid="C3-V355", title="Solved: Unknowns after Scaling and Adding",
    concept="Unknown entries from a matrix equation with a scalar multiple", pages="48 to 49",
    objective="Reduce the left side to one matrix and use equality to find unknown entries.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find x and y from this equation. Pause and try it first.",
         r"$2\begin{bmatrix}x & 5\\7 & y-3\end{bmatrix} + \begin{bmatrix}3 & -4\\1 & 2\end{bmatrix} = \begin{bmatrix}7 & 6\\15 & 14\end{bmatrix}$"),
        ("0:35-1:10", "We cannot compare yet, because the left side is not a single matrix. First let the scalar reach every entry, including both parts of y minus three.",
         r"$\begin{bmatrix}2x & 10\\14 & 2y - 6\end{bmatrix} + \begin{bmatrix}3 & -4\\1 & 2\end{bmatrix} = \begin{bmatrix}7 & 6\\15 & 14\end{bmatrix}$"),
        ("1:10-1:45", "Now add on the left.",
         r"$\begin{bmatrix}2x + 3 & 6\\15 & 2y - 4\end{bmatrix} = \begin{bmatrix}7 & 6\\15 & 14\end{bmatrix}$"),
        ("1:45-2:30", "Equal matrices have equal corresponding entries. Pause and pick the two equations that hold the unknowns. The other two places already agree.",
         r"$2x + 3 = 7$, $2y - 4 = 14$"),
        ("2:30-3:00", "Solve each one.",
         r"$2x = 4$, $2y = 18$; $x = 2$, $y = 9$."),
    ],
    equations=[r"$2x + 3 = 7$", r"$2y - 4 = 14$"],
    examples=["Example 10"],
    pauses=[
        ("0:25", "Try it first. What must be done to the first matrix before anything can be added?",
         r"Every entry is multiplied by $2$."),
        ("1:55", r"Which two equations contain $x$ and $y$?", r"$2x + 3 = 7$ and $2y - 4 = 14$"),
    ],
    takeaway="Scale, add, and only then compare position by position.",
    minutes=3,
    post_check=[
        (r"If $3[x] + [2] = [14]$, find $x$.", r"$x = 4$"),
        (r"If $2\begin{bmatrix}1 & y\end{bmatrix} + \begin{bmatrix}0 & 3\end{bmatrix} = \begin{bmatrix}2 & 11\end{bmatrix}$, find $y$.", r"$y = 4$"),
    ],
    summary="Multiplies by the scalar, adds the matrices and compares entries to find two unknowns.",
)

Q_EG11 = video(
    vid="C3-V356", title="Solved: Rice Sales of Two Farmers",
    concept="Sum, difference and scalar multiple of sales data", pages="49 to 50",
    objective="Use matrix operations to combine, compare and take a percentage of sales data.",
    category=SOLVED,
    scenes=[
        ("0:00-0:40", "Two farmers sell three kinds of rice. We have their sales in September and October. We want the combined sales, the decrease, and a two per cent profit on October. Pause and try it first.",
         r"Rows Ramkishan, Gurcharan Singh; columns Basmati, Permal, Naura. September $A = \begin{bmatrix}10{,}000 & 20{,}000 & 30{,}000\\50{,}000 & 30{,}000 & 10{,}000\end{bmatrix}$, October $B = \begin{bmatrix}5000 & 10{,}000 & 6000\\20{,}000 & 10{,}000 & 10{,}000\end{bmatrix}$."),
        ("0:40-1:35", "Both tables list the same farmers and varieties in the same places, so adding partners gives the combined sales.",
         r"$A + B = \begin{bmatrix}15{,}000 & 30{,}000 & 36{,}000\\70{,}000 & 40{,}000 & 20{,}000\end{bmatrix}$"),
        ("1:35-2:35", "Now the decrease from September to October. Pause and choose the order of subtraction. A decrease is the earlier amount minus the later one.",
         r"$A - B = \begin{bmatrix}5000 & 10{,}000 & 24{,}000\\30{,}000 & 20{,}000 & 0\end{bmatrix}$"),
        ("2:35-3:20", "Two per cent of every October sale is one scalar multiplying the whole matrix. Pause and write it.",
         r"$\frac{2}{100} \times B = 0.02B$"),
        ("3:20-4:00", "Multiply every entry. Each row now gives one farmer's profit on the three varieties, in rupees.",
         r"$0.02B = \begin{bmatrix}100 & 200 & 120\\400 & 200 & 200\end{bmatrix}$"),
    ],
    equations=[r"$A + B$", r"$A - B$", r"$0.02B$"],
    examples=["Example 11"],
    pauses=[
        ("0:30", "Try it first. Which operation gives the combined sales of the two months?", r"The sum $A + B$."),
        ("1:50", "Which difference gives the decrease from September to October?", r"$A - B$, September minus October."),
        ("2:55", r"Write $2\%$ of $B$ as a scalar multiple of $B$.", r"$0.02B$"),
    ],
    takeaway="When tables share the same layout, sums, differences and percentages are single matrix operations.",
    minutes=4,
    post_check=[
        (r"Find the profit at $2\%$ on gross sales of ₹$45{,}000$.", r"₹$900$"),
        (r"In $\begin{bmatrix}15{,}000 & 30{,}000 & 36{,}000\\70{,}000 & 40{,}000 & 20{,}000\end{bmatrix}$ the third column is Naura. What are the two farmers' total Naura sales together?",
         r"₹$56{,}000$"),
    ],
    summary="Adds, subtracts and scales two sales matrices to find combined sales, the fall in sales and the profit of each farmer on each variety.",
)

Q_E2 = video(
    vid="C3-V357", title="Solved: Four Sums with Letters and Identities",
    concept="Adding matrices with algebraic, numerical and trigonometric entries", pages="58",
    objective="Add matrices of the same order and simplify each entry with identities.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Four sums to compute. Pause and try them first.",
         r"(i) $\begin{bmatrix}a & b\\-b & a\end{bmatrix} + \begin{bmatrix}a & b\\b & a\end{bmatrix}$ (ii) $\begin{bmatrix}a^2+b^2 & b^2+c^2\\a^2+c^2 & a^2+b^2\end{bmatrix} + \begin{bmatrix}2ab & 2bc\\-2ac & -2ab\end{bmatrix}$ (iii) $\begin{bmatrix}-1 & 4 & -6\\8 & 5 & 16\\2 & 8 & 5\end{bmatrix} + \begin{bmatrix}12 & 7 & 6\\8 & 0 & 5\\3 & 2 & 4\end{bmatrix}$ (iv) $\begin{bmatrix}\cos^2 x & \sin^2 x\\\sin^2 x & \cos^2 x\end{bmatrix} + \begin{bmatrix}\sin^2 x & \cos^2 x\\\cos^2 x & \sin^2 x\end{bmatrix}$"),
        ("0:30-1:10", "In every part the orders match, so we add partners. In part one the lower left place holds minus b and b, which cancel.",
         r"(i) $\begin{bmatrix}2a & 2b\\0 & 2a\end{bmatrix}$"),
        ("1:10-2:10", "In part two, do not stop at the sums. Each one has the shape of a square of a sum or of a difference. Pause and name the first.",
         r"(ii) $\begin{bmatrix}(a+b)^2 & (b+c)^2\\(a-c)^2 & (a-b)^2\end{bmatrix}$"),
        ("2:10-3:00", "Part three is plain arithmetic on nine places. Go row by row and watch the signs in the first row.",
         r"(iii) $\begin{bmatrix}11 & 11 & 0\\16 & 5 & 21\\5 & 10 & 9\end{bmatrix}$"),
        ("3:00-4:00", "In part four, each place adds a sine squared and a cosine squared of the same angle. Pause before the matrix appears.",
         r"(iv) $\begin{bmatrix}1 & 1\\1 & 1\end{bmatrix}$"),
    ],
    equations=[r"$a^2 + b^2 \pm 2ab = (a \pm b)^2$", r"$\sin^2 x + \cos^2 x = 1$"],
    examples=["Exercise 3.2 Q2"],
    pauses=[
        ("0:20", "Try all four. What do you check before adding any pair?", "That the two matrices have the same order."),
        ("1:30", r"Which square is $a^2 + b^2 + 2ab$?", r"$(a + b)^2$"),
        ("3:15", "What is each entry of the sum in part (iv)?", r"$\sin^2 x + \cos^2 x = 1$"),
    ],
    takeaway="Add partners first, then simplify every entry; every place may need its own identity.",
    minutes=4,
    post_check=[
        (r"Compute $\begin{bmatrix}p & q\end{bmatrix} + \begin{bmatrix}p & -q\end{bmatrix}$.", r"$\begin{bmatrix}2p & 0\end{bmatrix}$"),
        (r"Compute $\begin{bmatrix}-3 & 8\end{bmatrix} + \begin{bmatrix}5 & -8\end{bmatrix}$.", r"$\begin{bmatrix}2 & 0\end{bmatrix}$"),
    ],
    summary="Adds four pairs of matrices, using algebraic and trigonometric identities to simplify the entries.",
)

Q_E4 = video(
    vid="C3-V358", title="Solved: Verifying a Regrouping",
    concept="Computing a sum and a difference and verifying an identity for three matrices", pages="59",
    objective="Verify a matrix statement by computing its two sides separately.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Compute A plus B and B minus C, and then verify that A plus the second equals the first minus C. Pause and try it first.",
         r"$A = \begin{bmatrix}1 & 2 & -3\\5 & 0 & 2\\1 & -1 & 1\end{bmatrix}$, $B = \begin{bmatrix}3 & -1 & 2\\4 & 2 & 5\\2 & 0 & 3\end{bmatrix}$, $C = \begin{bmatrix}4 & 1 & 2\\0 & 3 & 2\\1 & -2 & 3\end{bmatrix}$; verify $A + (B - C) = (A + B) - C$."),
        ("0:30-1:10", "All three are three by three. Add A and B place by place and keep the result for later.",
         r"$A + B = \begin{bmatrix}4 & 1 & -1\\9 & 2 & 7\\3 & -1 & 4\end{bmatrix}$"),
        ("1:10-1:55", "Now B minus C. Where C has a negative entry, subtracting it adds. Pause and check the middle place of the last row.",
         r"$B - C = \begin{bmatrix}-1 & -2 & 0\\4 & -1 & 3\\1 & 2 & 0\end{bmatrix}$"),
        ("1:55-2:40", "Left side: add A to B minus C. Pause and find its first row before it appears.",
         r"$A + (B - C) = \begin{bmatrix}0 & 0 & -3\\9 & -1 & 5\\2 & 1 & 1\end{bmatrix}$"),
        ("2:40-3:30", "Right side: compute it on its own, taking C away from A plus B. Do not copy the left side.",
         r"$(A + B) - C = \begin{bmatrix}0 & 0 & -3\\9 & -1 & 5\\2 & 1 & 1\end{bmatrix}$"),
        ("3:30-4:00", "The two sides have the same order and the same entry in every place, so the statement is verified.",
         r"$A + (B - C) = (A + B) - C$"),
    ],
    equations=[r"$A + (B - C) = (A + B) - C$"],
    examples=["Exercise 3.2 Q4"],
    pauses=[
        ("0:22", "Try it first. Which two expressions must you compare at the end, each worked out separately?",
         r"$A + (B - C)$ and $(A + B) - C$"),
        ("1:25", r"What is the entry in row $3$, column $2$ of $B - C$?", r"$0 - (-2) = 2$"),
        ("2:05", r"Find the first row of $A + (B - C)$.", r"$0$, $0$, $-3$"),
    ],
    takeaway="To verify a statement, compute each side on its own and then compare entry by entry.",
    minutes=4,
    post_check=[
        (r"With $A = \begin{bmatrix}1 & 2 & -3\\5 & 0 & 2\\1 & -1 & 1\end{bmatrix}$ and $C = \begin{bmatrix}4 & 1 & 2\\0 & 3 & 2\\1 & -2 & 3\end{bmatrix}$, what is the entry in row $1$, column $1$ of $A - C$?",
         r"$-3$"),
        (r"If $P = [5]$, $Q = [2]$ and $R = [-4]$, find $P + (Q - R)$.", r"$[11]$"),
    ],
    summary="Computes a sum and a difference of three by three matrices and verifies a regrouping by working out both sides.",
)

Q_E5 = video(
    vid="C3-V359", title="Solved: A Combination that Vanishes",
    concept="Scalar multiples of matrices with fractional entries", pages="59",
    objective=r"Compute $3A - 5B$ for matrices with fractional entries.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "Compute three A minus five B. Every entry is a fraction or a whole number. Pause and try it first.",
         r"$A = \begin{bmatrix}\frac{2}{3} & 1 & \frac{5}{3}\\\frac{1}{3} & \frac{2}{3} & \frac{4}{3}\\\frac{7}{3} & 2 & \frac{2}{3}\end{bmatrix}$, $B = \begin{bmatrix}\frac{2}{5} & \frac{3}{5} & 1\\\frac{1}{5} & \frac{2}{5} & \frac{4}{5}\\\frac{7}{5} & \frac{6}{5} & \frac{2}{5}\end{bmatrix}$"),
        ("0:35-1:20", "Do not subtract yet. Scale each matrix first. Three times A cancels every denominator of three, and whole entries are tripled.",
         r"$3A = \begin{bmatrix}2 & 3 & 5\\1 & 2 & 4\\7 & 6 & 2\end{bmatrix}$"),
        ("1:20-1:55", "Now five times B. Pause and compute it, and compare with what you just found.",
         r"$5B = \begin{bmatrix}2 & 3 & 5\\1 & 2 & 4\\7 & 6 & 2\end{bmatrix}$"),
        ("1:55-2:30", "The two scaled matrices are equal, so every difference is zero. The answer is the three by three zero matrix, not the single number zero.",
         r"$3A - 5B = \begin{bmatrix}0 & 0 & 0\\0 & 0 & 0\\0 & 0 & 0\end{bmatrix} = O$"),
    ],
    equations=[r"$3A - 5B = O$"],
    examples=["Exercise 3.2 Q5"],
    pauses=[
        ("0:25", r"Try it first. What happens to the denominators in $A$ when you form $3A$?", "They cancel."),
        ("1:30", r"Compute $5B$.", r"$\begin{bmatrix}2 & 3 & 5\\1 & 2 & 4\\7 & 6 & 2\end{bmatrix}$"),
    ],
    takeaway="Scale before subtracting, and give a zero result as a zero matrix.",
    minutes=2.5,
    post_check=[
        (r"Compute $4\begin{bmatrix}\frac{3}{4} & \frac{1}{2}\end{bmatrix}$.", r"$\begin{bmatrix}3 & 2\end{bmatrix}$"),
        (r"Compute $6\begin{bmatrix}\frac{1}{2} & \frac{1}{3}\end{bmatrix} - \begin{bmatrix}3 & 2\end{bmatrix}$.", r"$\begin{bmatrix}0 & 0\end{bmatrix}$"),
    ],
    summary="Scales two matrices with fractional entries, finds that the results agree and concludes that the combination is the zero matrix.",
)

Q_E6 = video(
    vid="C3-V360", title="Solved: Trigonometric Scalars",
    concept="Simplifying a combination of matrices with cosine and sine as scalars", pages="59",
    objective="Multiply matrices by trigonometric scalars, add them and simplify.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "Simplify this expression with cosine theta and sine theta. Pause and try it first.",
         r"$\cos\theta \begin{bmatrix}\cos\theta & \sin\theta\\-\sin\theta & \cos\theta\end{bmatrix} + \sin\theta \begin{bmatrix}\sin\theta & -\cos\theta\\\cos\theta & \sin\theta\end{bmatrix}$"),
        ("0:35-1:20", "For a given angle, cosine theta and sine theta are just numbers, so each is a scalar and reaches every entry of its matrix. Start with the first term.",
         r"$\begin{bmatrix}\cos^2\theta & \cos\theta\sin\theta\\-\cos\theta\sin\theta & \cos^2\theta\end{bmatrix}$"),
        ("1:20-2:00", "Now the second term. Pause and write it, keeping the minus sign in its place.",
         r"$\begin{bmatrix}\sin^2\theta & -\sin\theta\cos\theta\\\sin\theta\cos\theta & \sin^2\theta\end{bmatrix}$"),
        ("2:00-2:35", "Add position by position. Look at the places off the diagonal and on it. Pause before simplifying.",
         r"Diagonal: $\cos^2\theta + \sin^2\theta$. Off diagonal: two terms of opposite sign."),
        ("2:35-3:00", "The off diagonal terms cancel and each diagonal entry is one. The expression is the identity matrix.",
         r"$\begin{bmatrix}1 & 0\\0 & 1\end{bmatrix} = I$"),
    ],
    equations=[r"$\cos^2\theta + \sin^2\theta = 1$"],
    examples=["Exercise 3.2 Q6"],
    pauses=[
        ("0:25", r"Try it first. In this expression, are $\cos\theta$ and $\sin\theta$ scalars or matrices?", "Scalars."),
        ("1:28", "Write the second term as a single matrix.",
         r"$\begin{bmatrix}\sin^2\theta & -\sin\theta\cos\theta\\\sin\theta\cos\theta & \sin^2\theta\end{bmatrix}$"),
        ("2:15", "What does each diagonal entry equal, and each off diagonal entry?",
         r"Diagonal entries $1$, off diagonal entries $0$."),
    ],
    takeaway="A trigonometric value can act as a scalar; scale first, add, then use identities.",
    minutes=3,
    post_check=[
        (r"Simplify $\cos^2\theta\,[1] + \sin^2\theta\,[1]$.", r"$[1]$"),
        (r"Simplify $\sin\theta\begin{bmatrix}\sin\theta & -\cos\theta\end{bmatrix} + \cos\theta\begin{bmatrix}\cos\theta & \sin\theta\end{bmatrix}$.",
         r"$\begin{bmatrix}1 & 0\end{bmatrix}$"),
    ],
    summary="Multiplies two matrices by cosine and sine, adds them and simplifies the result to the identity matrix.",
)

Q_E8 = video(
    vid="C3-V361", title="Solved: Finding X when 2X + Y Is Given",
    concept="Solving for one unknown matrix", pages="59",
    objective="Isolate an unknown matrix and compute it.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "We know Y, and we know two X plus Y. Find X. Pause and try it first.",
         r"$Y = \begin{bmatrix}3 & 2\\1 & 4\end{bmatrix}$, $2X + Y = \begin{bmatrix}1 & 0\\-3 & 2\end{bmatrix}$"),
        ("0:35-1:15", "To free two X, remove Y from the left. That means subtracting Y from both sides.",
         r"$2X = \begin{bmatrix}1 & 0\\-3 & 2\end{bmatrix} - Y$"),
        ("1:15-1:55", "Subtract place by place. Pause and find two X. The lower left entry is minus three minus one.",
         r"$2X = \begin{bmatrix}-2 & -2\\-4 & -2\end{bmatrix}$"),
        ("1:55-2:30", "Multiply every entry by one half to finish.",
         r"$X = \begin{bmatrix}-1 & -1\\-2 & -1\end{bmatrix}$"),
    ],
    equations=[r"$2X = (2X + Y) - Y$"],
    examples=["Exercise 3.2 Q8"],
    pauses=[
        ("0:25", r"Try it first. What should be subtracted from both sides to leave $2X$?", r"$Y$"),
        ("1:30", r"Find $2X$.", r"$\begin{bmatrix}-2 & -2\\-4 & -2\end{bmatrix}$"),
    ],
    takeaway="Subtract the known matrix, then multiply by the reciprocal of the scalar.",
    minutes=2.5,
    post_check=[
        (r"Find $X$ if $3X + [2] = [11]$.", r"$X = [3]$"),
        (r"Find $X$ if $2X - \begin{bmatrix}4 & 2\end{bmatrix} = \begin{bmatrix}0 & 6\end{bmatrix}$.", r"$X = \begin{bmatrix}2 & 4\end{bmatrix}$"),
    ],
    summary="Subtracts a known matrix from both sides and halves the result to find the unknown matrix.",
)

Q_E9 = video(
    vid="C3-V362", title="Solved: Two Unknown Entries",
    concept="Finding x and y after a scalar multiple and a sum", pages="59",
    objective="Reduce a matrix equation to ordinary equations in two unknowns.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find x and y from this equation. Pause and try it first.",
         r"$2\begin{bmatrix}1 & 3\\0 & x\end{bmatrix} + \begin{bmatrix}y & 0\\1 & 2\end{bmatrix} = \begin{bmatrix}5 & 6\\1 & 8\end{bmatrix}$"),
        ("0:35-1:25", "Scale the first matrix, then add the second, so that the left side becomes one matrix.",
         r"$\begin{bmatrix}2 + y & 6\\1 & 2x + 2\end{bmatrix} = \begin{bmatrix}5 & 6\\1 & 8\end{bmatrix}$"),
        ("1:25-2:00", "Now compare matching places. Two places hold unknowns. Pause and solve them.",
         r"$2 + y = 5$ and $2x + 2 = 8$"),
        ("2:00-2:30", "So y is three and x is three. The other two places, six and one, agree on both sides.",
         r"$x = 3$, $y = 3$"),
    ],
    equations=[r"$2 + y = 5$", r"$2x + 2 = 8$"],
    examples=["Exercise 3.2 Q9"],
    pauses=[
        ("0:25", r"Try it first. What is $2\begin{bmatrix}1 & 3\\0 & x\end{bmatrix}$?", r"$\begin{bmatrix}2 & 6\\0 & 2x\end{bmatrix}$"),
        ("1:40", r"Solve $2 + y = 5$ and $2x + 2 = 8$.", r"$y = 3$, $x = 3$"),
    ],
    takeaway="Make each side one matrix, compare positions and check the places with no unknowns.",
    minutes=2.5,
    post_check=[
        (r"If $2\begin{bmatrix}x & 1\end{bmatrix} + \begin{bmatrix}1 & y\end{bmatrix} = \begin{bmatrix}9 & 5\end{bmatrix}$, find $x$ and $y$.", r"$x = 4$, $y = 3$"),
        (r"If $3\begin{bmatrix}x\\2\end{bmatrix} = \begin{bmatrix}12\\y\end{bmatrix}$, find $x$ and $y$.", r"$x = 4$, $y = 6$"),
    ],
    summary="Scales and adds on the left and compares entries to find two unknowns.",
)

Q_E10 = video(
    vid="C3-V363", title="Solved: Four Unknowns with Scalars",
    concept="Solving a matrix equation for four unknown entries", pages="59",
    objective="Apply scalars on both sides and match each unknown to its own position.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "Solve this equation for x, y, z and t. Pause and try it first.",
         r"$2\begin{bmatrix}x & z\\y & t\end{bmatrix} + 3\begin{bmatrix}1 & -1\\0 & 2\end{bmatrix} = 3\begin{bmatrix}3 & 5\\4 & 6\end{bmatrix}$"),
        ("0:35-1:15", "Let every scalar reach every entry of its matrix and add on the left. Notice where z and y sit: z is in the top row and y is below.",
         r"Left side: $\begin{bmatrix}2x + 3 & 2z - 3\\2y & 2t + 6\end{bmatrix}$"),
        ("1:15-1:55", "The right side also has a scalar. Pause and multiply it out.",
         r"Right side: $\begin{bmatrix}9 & 15\\12 & 18\end{bmatrix}$"),
        ("1:55-2:30", "Compare matching places to get four equations, one for each unknown. Pause and write them.",
         r"$2x + 3 = 9$, $2z - 3 = 15$, $2y = 12$, $2t + 6 = 18$"),
        ("2:30-3:00", "Each solves on its own.",
         r"$x = 3$, $z = 9$, $y = 6$, $t = 6$"),
    ],
    equations=[r"$2x + 3 = 9$, $2z - 3 = 15$, $2y = 12$, $2t + 6 = 18$"],
    examples=["Exercise 3.2 Q10"],
    pauses=[
        ("0:25", r"Try it first. In which row and column of the first matrix does $z$ sit?", r"Row $1$, column $2$."),
        ("1:28", "Find the matrix on the right side.", r"$\begin{bmatrix}9 & 15\\12 & 18\end{bmatrix}$"),
        ("2:08", "Write the four equations.", r"$2x + 3 = 9$, $2z - 3 = 15$, $2y = 12$, $2t + 6 = 18$"),
    ],
    takeaway="Scale both sides, then read each unknown from its own position.",
    minutes=3,
    post_check=[
        (r"If $2\begin{bmatrix}x\\y\end{bmatrix} + 3\begin{bmatrix}1\\2\end{bmatrix} = \begin{bmatrix}11\\16\end{bmatrix}$, find $x$ and $y$.", r"$x = 4$, $y = 5$"),
        (r"Compute $3\begin{bmatrix}2 & -4\end{bmatrix}$.", r"$\begin{bmatrix}6 & -12\end{bmatrix}$"),
    ],
    summary="Applies the scalars on both sides, adds, and solves four ordinary equations for four unknown entries.",
)

Q_E11 = video(
    vid="C3-V364", title="Solved: Scalars Hidden in Column Matrices",
    concept="Two unknown scalars multiplying column matrices", pages="59",
    objective="Turn a combination of column matrices into a pair of linear equations and solve it.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find x and y if x times one column plus y times another gives a third column. Pause and try it first.",
         r"$x\begin{bmatrix}2\\3\end{bmatrix} + y\begin{bmatrix}-1\\1\end{bmatrix} = \begin{bmatrix}10\\5\end{bmatrix}$"),
        ("0:35-1:20", "Here x and y are scalars. Each multiplies its whole column, and then the two columns are added.",
         r"$\begin{bmatrix}2x - y\\3x + y\end{bmatrix} = \begin{bmatrix}10\\5\end{bmatrix}$"),
        ("1:20-2:00", "Equal column matrices agree place by place. Pause and write the two equations.",
         r"$2x - y = 10$, $3x + y = 5$"),
        ("2:00-2:30", "The y terms have opposite signs, so adding removes y. Pause and solve.",
         r"$5x = 15$"),
        ("2:30-3:00", "That gives x equal to three, and then y equal to minus four.",
         r"$x = 3$, $y = -4$"),
    ],
    equations=[r"$2x - y = 10$", r"$3x + y = 5$"],
    examples=["Exercise 3.2 Q11"],
    pauses=[
        ("0:25", r"Try it first. In this equation, what do $x$ and $y$ multiply?", "Each multiplies a whole column matrix, as a scalar."),
        ("1:30", "Write the two equations given by the two rows.", r"$2x - y = 10$, $3x + y = 5$"),
        ("2:10", r"Solve $2x - y = 10$ and $3x + y = 5$.", r"$x = 3$, $y = -4$"),
    ],
    takeaway="A combination of column matrices is a system of linear equations written compactly.",
    minutes=3,
    post_check=[
        (r"If $x\begin{bmatrix}1\\1\end{bmatrix} + y\begin{bmatrix}1\\-1\end{bmatrix} = \begin{bmatrix}8\\2\end{bmatrix}$, find $x$ and $y$.", r"$x = 5$, $y = 3$"),
        (r"Find $x$ if $x\begin{bmatrix}4\\-2\end{bmatrix} = \begin{bmatrix}12\\-6\end{bmatrix}$.", r"$x = 3$"),
    ],
    summary="Scales and adds two column matrices, compares entries and solves the pair of linear equations that results.",
)

# ------------------------------------------------------------------ older solution videos, restated in full
R_V303 = video(
    vid="C3-V303", title="Solved: Finding Two Unknown Matrices", concept="Simultaneous matrix equations", pages="59",
    objective=r"Solve a pair of linear matrix equations in $X$ and $Y$ by elimination.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Two pairs of equations, and in each pair we want the matrices X and Y. Pause and try them first.",
         r"(i) $X + Y = \begin{bmatrix}7 & 0\\2 & 5\end{bmatrix}$, $X - Y = \begin{bmatrix}3 & 0\\0 & 3\end{bmatrix}$ (ii) $2X + 3Y = \begin{bmatrix}2 & 3\\4 & 0\end{bmatrix}$, $3X + 2Y = \begin{bmatrix}2 & -2\\-1 & 5\end{bmatrix}$"),
        ("0:30-1:20", "Treat X and Y like unknowns in a pair of linear equations. In part one, adding removes Y, and halving gives X. Subtracting removes X, and halving gives Y.",
         r"$2X = \begin{bmatrix}10 & 0\\2 & 8\end{bmatrix}$, $X = \begin{bmatrix}5 & 0\\1 & 4\end{bmatrix}$; $2Y = \begin{bmatrix}4 & 0\\2 & 2\end{bmatrix}$, $Y = \begin{bmatrix}2 & 0\\1 & 1\end{bmatrix}$"),
        ("1:20-2:05", "In part two, call the right sides P and Q. Adding or subtracting once removes nothing, because the coefficients differ. Pause and choose multiples that remove Y. Three Q minus two P leaves five X, and three P minus two Q leaves five Y.",
         r"$P = 2X + 3Y$, $Q = 3X + 2Y$; $5X = 3Q - 2P$, $5Y = 3P - 2Q$."),
        ("2:05-2:55", "Work out three Q minus two P, then divide every entry by five. Pause before the matrix appears.",
         r"$3Q - 2P = \begin{bmatrix}2 & -12\\-11 & 15\end{bmatrix}$, $X = \begin{bmatrix}\frac{2}{5} & -\frac{12}{5}\\-\frac{11}{5} & 3\end{bmatrix}$"),
        ("2:55-3:35", "Do the same with three P minus two Q.",
         r"$3P - 2Q = \begin{bmatrix}2 & 13\\14 & -10\end{bmatrix}$, $Y = \begin{bmatrix}\frac{2}{5} & \frac{13}{5}\\\frac{14}{5} & -2\end{bmatrix}$"),
        ("3:35-4:00", "Always put the answers back into a given equation. In row two, column one, two X plus three Y gives four, as it should.",
         r"$2 \times \left(-\frac{11}{5}\right) + 3 \times \frac{14}{5} = 4$"),
    ],
    equations=[r"$X + Y$ and $X - Y$ given", r"$5X = 3Q - 2P$, $5Y = 3P - 2Q$"],
    examples=["Exercise 3.2 Q7"],
    pauses=[
        ("0:22", "Try both parts. In part (i), which unknown disappears when the two equations are added?", r"$Y$"),
        ("1:35", r"With $P = 2X + 3Y$ and $Q = 3X + 2Y$, which combination of $P$ and $Q$ removes $Y$?", r"$3Q - 2P = 5X$"),
        ("2:20", r"Find $3Q - 2P$ for $P = \begin{bmatrix}2 & 3\\4 & 0\end{bmatrix}$ and $Q = \begin{bmatrix}2 & -2\\-1 & 5\end{bmatrix}$.",
         r"$\begin{bmatrix}2 & -12\\-11 & 15\end{bmatrix}$"),
    ],
    takeaway="Eliminate one unknown matrix with scalar multiples, exactly as with numbers, then check.",
    minutes=4,
    post_check=[
        (r"If $X + Y = \begin{bmatrix}8 & 3\end{bmatrix}$ and $X - Y = \begin{bmatrix}2 & -1\end{bmatrix}$, find $Y$.", r"$Y = \begin{bmatrix}3 & 2\end{bmatrix}$"),
        (r"If $2X + 3Y = P$ and $3X + 2Y = Q$, write $X + Y$ in terms of $P$ and $Q$.", r"$X + Y = \frac{1}{5}(P + Q)$"),
    ],
    summary="Solves two pairs of simultaneous matrix equations, first by adding and subtracting and then by elimination with scalar multiples, and checks one entry.",
)

R_V304 = video(
    vid="C3-V304", title="Solved: Unknown Entries on Both Sides", concept="Unknown entries from a matrix equation",
    pages="59", objective="Find unknown entries that appear on both sides of a matrix equation.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find x, y, z and w from this equation, where the unknowns sit on both sides. Pause and try it first.",
         r"$3\begin{bmatrix}x & y\\z & w\end{bmatrix} = \begin{bmatrix}x & 6\\-1 & 2w\end{bmatrix} + \begin{bmatrix}4 & x + y\\z + w & 3\end{bmatrix}$"),
        ("0:30-1:10", "Do not compare yet. First make each side a single matrix: multiply by three on the left and add on the right.",
         r"$\begin{bmatrix}3x & 3y\\3z & 3w\end{bmatrix} = \begin{bmatrix}x + 4 & 6 + x + y\\-1 + z + w & 2w + 3\end{bmatrix}$"),
        ("1:10-2:00", "Compare position by position to get four equations. Pause. Two of them hold a single unknown each, so solve those first.",
         r"$3x = x + 4$ gives $x = 2$; $3w = 2w + 3$ gives $w = 3$."),
        ("2:00-3:00", "Now use these two values in the other two equations. Pause and find y and z.",
         r"$3y = 6 + x + y$, so $2y = 8$, $y = 4$; $3z = -1 + z + w$, so $2z = 2$, $z = 1$."),
        ("3:00-3:30", "Check in the original equation. Both sides give the same matrix.",
         r"$\begin{bmatrix}6 & 12\\3 & 9\end{bmatrix} = \begin{bmatrix}6 & 12\\3 & 9\end{bmatrix}$; $x = 2$, $y = 4$, $z = 1$, $w = 3$."),
    ],
    equations=[r"$3\begin{bmatrix}x & y\\z & w\end{bmatrix} = \begin{bmatrix}x & 6\\-1 & 2w\end{bmatrix} + \begin{bmatrix}4 & x + y\\z + w & 3\end{bmatrix}$"],
    examples=["Exercise 3.2 Q12"],
    pauses=[
        ("0:22", "Try it first. What must be done to each side before the entries can be compared?",
         "Write each side as a single matrix."),
        ("1:25", "Which two of the four equations contain only one unknown?", r"$3x = x + 4$ and $3w = 2w + 3$."),
        ("2:15", r"With $x = 2$ and $w = 3$, find $y$ and $z$.", r"$y = 4$, $z = 1$"),
    ],
    takeaway="Reduce each side to one matrix, then use equality and solve the simplest equations first.",
    minutes=3.5,
    post_check=[
        (r"If $2[x] = [x] + [7]$, find $x$.", r"$x = 7$"),
        (r"If $3\begin{bmatrix}p & q\end{bmatrix} = \begin{bmatrix}p & 5\end{bmatrix} + \begin{bmatrix}6 & p + q\end{bmatrix}$, find $p$ and $q$.",
         r"$p = 3$, $q = 4$"),
    ],
    summary="Finds four unknown entries that appear on both sides of a matrix equation by first reducing each side to a single matrix.",
)

TEXT = "TEXT_SUFFICIENT: all the information is in the words"
ARRAY = "LATEX_TABLE: matrices are typeset as text"
ALGEBRA = "LATEX_ARITHMETIC: matrix arithmetic and algebra only"
DATA = "LATEX_TABLE: the data are plain tables typeset as matrices"

MEDIA = dict(
    cards={
        "Two Factories, One Total": dict(image=I_FACTORY, video=V_FACTORY),
        "The Sum of Two Matrices": dict(image=I_SUM),
        "Multiplying a Matrix by a Scalar": dict(image=I_SCALAR, video=V_SCALAR),
        "Negative and Difference": dict(image=I_DIFF, video=V_DIFF),
        "Commutative and Associative Laws": dict(image=I_LAWS),
        "Additive Identity and Additive Inverse": dict(image=I_IDINV, video=V_IDINV),
        "Scaling a Sum and Adding Scalars": dict(image=I_SCALAWS, video=V_SCALAWS),
        "Using the Laws to Solve": dict(image=I_SOLVE, video=V_SOLVE),
        "Key Ideas on Addition and Scalars": dict(image=I_KEY, video=V_KEY),
    },
    questions={
        "eg6": dict(video=Q_EG6),
        "eg7": dict(video=Q_EG7),
        "eg8": dict(video=Q_EG8),
        "eg9": dict(video=Q_EG9),
        "eg10": dict(video=Q_EG10),
        "eg11": dict(video=Q_EG11),
        "ex3.2.q2": dict(video=Q_E2),
        "ex3.2.q4": dict(video=Q_E4),
        "ex3.2.q5": dict(video=Q_E5),
        "ex3.2.q6": dict(video=Q_E6),
        "ex3.2.q8": dict(video=Q_E8),
        "ex3.2.q9": dict(video=Q_E9),
        "ex3.2.q10": dict(video=Q_E10),
        "ex3.2.q11": dict(video=Q_E11),
    },
    replace_videos={"C3-V303": R_V303, "C3-V304": R_V304},
    diagrams={
        "eg6": ("none", "none", ARRAY),
        "eg7": ("none", "none", ARRAY),
        "eg8": ("none", "none", ALGEBRA),
        "eg9": ("none", "none", ALGEBRA),
        "eg10": ("none", "none", ALGEBRA),
        "eg11": ("none", "none", DATA),
        "ex3.2.q2": ("none", "none", ALGEBRA),
        "ex3.2.q4": ("none", "none", ALGEBRA),
        "ex3.2.q5": ("none", "none", ALGEBRA),
        "ex3.2.q6": ("none", "none", ALGEBRA),
        "ex3.2.q7": ("none", "none", ALGEBRA),
        "ex3.2.q8": ("none", "none", ALGEBRA),
        "ex3.2.q9": ("none", "none", ALGEBRA),
        "ex3.2.q10": ("none", "none", ALGEBRA),
        "ex3.2.q11": ("none", "none", ALGEBRA),
        "ex3.2.q12": ("none", "none", ALGEBRA),
        "m3.mcq1": ("none", "none", TEXT),
        "m3.mcq2": ("none", "none", ALGEBRA),
        "m3.mcq3": ("none", "none", ALGEBRA),
        "m3.ar": ("none", "none", TEXT),
        "m3.case": ("none", "none", DATA),
        "m3.hots": ("none", "none", ALGEBRA),
        "m3.hots2": ("none", "none", ALGEBRA),
        "m3.exit1": ("none", "none", ALGEBRA),
        "m3.exit2": ("none", "none", TEXT),
        "m3.exit3": ("none", "none", ALGEBRA),
    },
)
