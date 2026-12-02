# -*- coding: utf-8 -*-
"""Pipeline media of M6 (Invertible Matrices): concept images, card videos, question video, diagrams."""
from dsl import video, concept_image

# ====================================================================================== concept images
I_HOOK = concept_image(
    title="Is there an undo step for a matrix?",
    description="Undoing a multiplication by a number beside the same question for a matrix, with the undoing matrix unknown.",
    spec=(r"16:9, white background, two horizontal flows. Upper flow: a box 'x', an arrow tagged 'multiply by 5', a box '5x', "
          r"an arrow tagged 'multiply by 1/5' in #009E73, a box 'x'. Lower flow: a bracketed column with entries x, y; an arrow "
          r"tagged 'multiply on the left by' with a small bracketed $2 \times 2$ grid with rows ($2$, $3$), ($1$, $2$) above the "
          r"arrow in #0072B2; a bracketed column with entries $13$, $8$; an arrow with a dashed empty $2 \times 2$ grid above it "
          r"holding one large question mark in #CC79A7; a bracketed column with entries x, y."),
    labels=["x", "y", "5x", "multiply by 5", "multiply by 1/5", "multiply on the left by", "2", "3", "1", "13", "8", "?"],
    context=r"The hidden pair satisfies $2x + 3y = 13$ and $x + 2y = 8$, so $x = 2$, $y = 3$. Neither the pair nor the undoing matrix is shown.",
    alt="Multiplying by one fifth undoes multiplying by five; the matching undo step for a matrix is a question mark.",
    checks=["The matrix has rows 2, 3 and 1, 2", "The column after it has entries 13 and 8", "The undoing grid is empty"],
    must_not_show=["any entry of the undoing matrix", "the values of x and y"])

I_EXPLORE = concept_image(
    title="Each column of B controls one column of AB",
    description="A general product of two by two matrices with the two columns of B and the matching columns of AB marked, beside the target.",
    spec=(r"16:9, white background. Bracketed grid 'A' with rows (a, b), (c, d); bracketed grid 'B' with rows (p, q), (r, s); "
          r"an equals sign; bracketed grid 'AB' with rows (ap + br, aq + bs) and (cp + dr, cq + ds). Column 1 of B (p, r) and "
          r"column 1 of AB share a solid box in #0072B2. Column 2 of B (q, s) and column 2 of AB share a dashed box in #E69F00. "
          r"To the right, a grid tagged 'target I' with rows ($1$, $0$), ($0$, $1$) in #009E73. Under it the text 'then check "
          r"BA'."),
    labels=["A", "B", "AB", "a", "b", "c", "d", "p", "q", "r", "s", "ap + br", "aq + bs", "cp + dr", "cq + ds",
            "target I", "1", "0", "then check BA"],
    context=r"$\begin{bmatrix}a & b\\c & d\end{bmatrix}\begin{bmatrix}p & q\\r & s\end{bmatrix} = \begin{bmatrix}ap + br & aq + bs\\cp + dr & cq + ds\end{bmatrix}$.",
    alt="Changing the first column of B changes only the first column of AB, and similarly for the second.",
    checks=["p and r appear only in the first column of AB", "q and s appear only in the second column of AB",
            "The target is the identity"],
    must_not_show=["any matrix used in the exploration cards", "any statement about which matrices have no partner"])

I_DEF = concept_image(
    title="An inverse must work from both sides",
    description=r"A pair of $2 \times 2$ matrices multiplied in both orders, each giving the identity.",
    spec=(r"16:9, white background, two lines. First line: grid 'A' with rows ($2$, $3$), ($1$, $2$) in #0072B2, grid 'B' with "
          r"rows ($2$, $-3$), ($-1$, $2$) in #E69F00, an equals sign, grid 'I' with rows ($1$, $0$), ($0$, $1$) in #009E73; tag "
          r"'AB = I'. Second line: B, then A, equals, I; tag 'BA = I'. A bracket joining both lines carries the text 'B is the "
          r"inverse of A'."),
    labels=["A", "B", "I", "2", "3", "1", "−3", "−1", "0", "=", "AB = I", "BA = I", "B is the inverse of A"],
    context=r"$AB = \begin{bmatrix}4 - 3 & -6 + 6\\2 - 2 & -3 + 4\end{bmatrix} = I$ and $BA = \begin{bmatrix}4 - 3 & 6 - 6\\-2 + 2 & -3 + 4\end{bmatrix} = I$.",
    alt="The two matrices multiply to the identity in either order, so each is the inverse of the other.",
    checks=["A has rows 2, 3 and 1, 2", r"B has rows $2$, $-3$ and $-1$, $2$", "Both products are shown equal to the identity"])

I_WHICH = concept_image(
    title="Square is necessary but not enough",
    description="Shapes showing that the two products of rectangular matrices have different sizes, and a square matrix whose products keep a zero row.",
    spec=(r"16:9, white background, two panels. Every text is written exactly as in the label list. Left panel: a wide "
          r"rectangle in #0072B2 (2 units high, 3 wide) tagged as A of order $m \times n$, and a tall rectangle in #E69F00 (3 "
          r"high, 2 wide) tagged as B of order $n \times m$; under them a small square tagged as AB of order $m \times m$ and a "
          r"larger square tagged as BA of order $n \times n$; below, the text 'equal only if m = n'. Right panel: bracketed "
          r"grid with rows ($1$, $0$), ($0$, $0$), then a grid with rows (a, b), (c, d), an equals sign and a grid with rows "
          r"(a, b), ($0$, $0$) whose second row is boxed in #D55E00 with a drawn cross; below it the text 'zero row, never I'."),
    labels=["A: m × n", "B: n × m", "AB: m × m", "BA: n × n", "equal only if m = n", "1", "0", "a", "b", "c", "d", "=",
            "zero row, never I"],
    context=r"$\begin{bmatrix}1 & 0\\0 & 0\end{bmatrix}\begin{bmatrix}a & b\\c & d\end{bmatrix} = \begin{bmatrix}a & b\\0 & 0\end{bmatrix}$, which is never the identity.",
    alt="A rectangular matrix cannot have an inverse, and one square matrix with a zero row cannot either.",
    checks=["The two small squares differ in size", "The second row of the product is zero", "A is wider than it is high and B is higher than it is wide"])

I_THM3 = concept_image(
    title="One product, two ways to group it",
    description="The product of three matrices B, A, C split into its two bracketings, with both results left unknown.",
    spec=(r"16:9, white background. At the top left the fact box 'AB = BA = I' in #0072B2 and at the top right the fact box "
          r"'AC = CA = I' in #E69F00. In the middle the large text 'BAC'. Two arrows go down from it: the left arrow to '(BA)C' "
          r"and the right arrow to 'B(AC)'. Under each of these a further arrow to a dashed box holding a question mark in "
          r"#CC79A7. A construction line #6B7280 joins the two dashed boxes."),
    labels=["AB = BA = I", "AC = CA = I", "BAC", "(BA)C", "B(AC)", "?"],
    context=r"$(BA)C = IC = C$ and $B(AC) = BI = B$, so $B = C$. The results are left blank because the card asks the student to find them.",
    alt="The product B A C can be grouped in two ways, using the two facts that B and C are inverses of A.",
    checks=["Both results are question marks", "The letters stay in the order B, A, C"],
    must_not_show=["B = C", "the simplified result of either bracketing"])

I_THM4 = concept_image(
    title="Undo in the reverse order",
    description="A flow applying two matrices one after the other and a return flow undoing them in the opposite order.",
    spec=(r"16:9, white background. Every text is written exactly as in the label list. Top flow from left to right: box 'x', "
          r"arrow 'multiply by B' in #0072B2, box 'Bx', arrow 'multiply by A' in #E69F00, box 'ABx'. Bottom flow from right to "
          r"left, under the same boxes: box 'ABx', an arrow in #E69F00 labelled as multiplying by $A^{-1}$, box 'Bx', an arrow "
          r"in #0072B2 labelled as multiplying by $B^{-1}$, box 'x'. Number the four arrows 1, 2, 3, 4 in the order travelled. "
          r"A line under the flows states the reversal law $(AB)^{-1} = B^{-1}A^{-1}$ in #009E73. A small note reads 'all "
          r"multiplications on the left'."),
    labels=["x", "Bx", "ABx", "multiply by B", "multiply by A", "multiply by A⁻¹", "multiply by B⁻¹", "1", "2", "3", "4",
            "(AB)⁻¹ = B⁻¹A⁻¹", "all multiplications on the left"],
    context=r"$B^{-1}(A^{-1}(ABx)) = x$. The matrix multiplied last, $A$, is undone first.",
    alt="The two multiplications are undone in the opposite order to the one in which they were done.",
    checks=["The first arrow of the return path undoes A", "The last arrow undoes B", "The formula has B inverse first"])

I_USE = concept_image(
    title="Multiply by the inverse on the side where A stands",
    description="Two matrix equations solved side by side, one by multiplying on the left and one on the right.",
    spec=(r"16:9, white background, two columns. Every text is written exactly as in the label list. Left column: equation "
          r"'AX = C' with the letter A in #CC79A7; an arrow down tagged as multiplying by $A^{-1}$ on the left; the result "
          r"$X = A^{-1}C$ in #009E73; a small pointer to the left side. Right column: equation 'XA = C' with A in #CC79A7; arrow "
          r"tagged as multiplying by $A^{-1}$ on the right; result $X = CA^{-1}$ in #009E73; pointer to the right side. A line "
          r"across the bottom reads 'A must be invertible'."),
    labels=["AX = C", "multiply by A⁻¹ on the left", "X = A⁻¹C", "XA = C", "multiply by A⁻¹ on the right", "X = CA⁻¹",
            "A must be invertible"],
    context=r"$A^{-1}(AX) = (A^{-1}A)X = X$ and $(XA)A^{-1} = X(AA^{-1}) = X$.",
    alt="The inverse is multiplied on the same side as the matrix it removes.",
    checks=["In the left result the inverse stands before C", "In the right result the inverse stands after C"])

I_REFLECT = concept_image(
    title="The map of the inverse",
    description="A concept map of the definition, conditions and results about the inverse of a matrix.",
    spec=(r"16:9, white background. Every box text is written exactly as in the label list. Central rounded box 'inverse of A' "
          r"in #0072B2 joined to six boxes: 'AB = BA = I'; 'only square matrices'; 'unique if it exists'; the box stating "
          r"$(A^{-1})^{-1} = A$; the box stating $(AB)^{-1} = B^{-1}A^{-1}$ in #009E73; and a box in #D55E00 with a drawn warning "
          r"mark 'not every square matrix has one'."),
    labels=["inverse of A", "AB = BA = I", "only square matrices", "unique if it exists", "(A⁻¹)⁻¹ = A", "(AB)⁻¹ = B⁻¹A⁻¹",
            "not every square matrix has one"],
    context=r"For the reversal law $A$ and $B$ are invertible matrices of the same order.",
    alt="A concept map of what an inverse is, which matrices can have one and how inverses of products behave.",
    checks=["The reversal law has B inverse first", "The warning box is marked by a symbol as well as colour"])


# ====================================================================================== re-scoped card videos
# V601 also covered which matrices can have an inverse and V602 also proved uniqueness; those cards now have their
# own videos, so each of the two is narrowed to the card it sits on.
V601R = video(
    vid="C3-V601",
    title="The inverse of a matrix: definition and check",
    concept="Definition of the inverse of a square matrix and verification of a given inverse",
    pages="68",
    objective="State the definition of the inverse of a square matrix and verify whether one given matrix is the inverse of another.",
    category="Concept explanation",
    scenes=[
        ("0:00-0:50",
         r"We asked for a matrix that gives $I$ with $A$. Here is the precise version. $A$ is square of order $m$, $B$ is square of the same order, and both products must equal $I$. Then $B$ is the inverse of $A$, and $A$ is called invertible.",
         r"$AB = BA = I$, so $B = A^{-1}$"),
        ("0:50-1:50",
         r"Test this pair. First $AB$, row into column.",
         r"$A = \begin{bmatrix}2 & 3\\1 & 2\end{bmatrix}$, $B = \begin{bmatrix}2 & -3\\-1 & 2\end{bmatrix}$; after the pause $AB = \begin{bmatrix}4 - 3 & -6 + 6\\2 - 2 & -3 + 4\end{bmatrix} = \begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$"),
        ("1:50-2:35",
         r"One product is not the whole definition, so we also check $BA$.",
         r"After the pause: $BA = \begin{bmatrix}4 - 3 & 6 - 6\\-2 + 2 & -3 + 4\end{bmatrix} = \begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$"),
        ("2:35-3:00",
         r"The condition reads the same with the two names exchanged. So $B$ undoes $A$, and $A$ undoes $B$.",
         r"$B = A^{-1}$ and $A = B^{-1}$"),
        ("3:00-3:30",
         r"A warning about the symbol. $A^{-1}$ names a matrix. It is not one divided by $A$, and taking reciprocals of the entries fails at the very first place.",
         r"$\begin{bmatrix}2 & 3\\1 & 2\end{bmatrix}\begin{bmatrix}\frac{1}{2} & \frac{1}{3}\\1 & \frac{1}{2}\end{bmatrix}$ has first entry $2\left(\frac{1}{2}\right) + 3(1) = 4 \neq 1$"),
    ],
    equations=[r"$AB = BA = I$", r"$B = A^{-1}$ and $A = B^{-1}$"],
    examples=["none: concept only"],
    pauses=[
        ("0:55", r"Compute $AB$ for the pair on the board before it appears.", r"$\begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$"),
        ("1:55", r"$AB = I$. Now compute $BA$.", r"$\begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$"),
    ],
    takeaway=r"To verify an inverse, show that both $AB$ and $BA$ equal $I$.",
    minutes=3.5,
    post_check=[
        (r"Is $\begin{bmatrix}2 & -1\\-3 & 2\end{bmatrix}$ the inverse of $\begin{bmatrix}2 & 1\\3 & 2\end{bmatrix}$?", "Yes"),
        (r"Is $\begin{bmatrix}1 & 0\\0 & 2\end{bmatrix}$ its own inverse?", "No"),
    ],
    summary="States the definition of the inverse, verifies a pair of two by two matrices from both sides and warns that "
            "the inverse is not found by taking reciprocals of entries.")

V602R = video(
    vid="C3-V602",
    title="The inverse of a product reverses the order",
    concept="Theorem 4: the inverse of a product of invertible matrices",
    pages="69",
    objective="Prove and use the result that the inverse of a product is the product of the inverses in reverse order.",
    category="Mathematical derivations and proofs",
    scenes=[
        ("0:00-0:35",
         r"You put on socks and then shoes. To undo this you take off the shoes first. We expect a product of matrices to be undone in the reverse order.",
         r"Arrows: do $B$ then $A$; undo $A$ then $B$"),
        ("0:35-2:00",
         r"Here is the proof, assuming for now that $AB$ has an inverse. Start from $AB$ times that inverse. Multiply on the left by $A^{-1}$, regroup, then multiply on the left by $B^{-1}$.",
         r"Lines written one at a time, the later ones after the pause: $(AB)(AB)^{-1} = I$; $(A^{-1}A)B(AB)^{-1} = A^{-1}$; $B(AB)^{-1} = A^{-1}$; $(AB)^{-1} = B^{-1}A^{-1}$"),
        ("2:00-2:55",
         r"We assumed that $AB$ has an inverse. A direct check closes the gap: multiply by $B^{-1}A^{-1}$ in both orders and watch the middle pairs become $I$.",
         r"$(AB)(B^{-1}A^{-1})$; after the pause $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = I$ and $(B^{-1}A^{-1})(AB) = B^{-1}(A^{-1}A)B = I$"),
        ("2:55-4:00",
         r"Now numbers. For this pair, the reversed order gives $I$ with $AB$. The original order does not.",
         r"$A = \begin{bmatrix}1 & 1\\0 & 1\end{bmatrix}$, $B = \begin{bmatrix}1 & 0\\1 & 1\end{bmatrix}$, $AB = \begin{bmatrix}2 & 1\\1 & 1\end{bmatrix}$, $B^{-1}A^{-1} = \begin{bmatrix}1 & -1\\-1 & 2\end{bmatrix}$, $A^{-1}B^{-1} = \begin{bmatrix}2 & -1\\-1 & 1\end{bmatrix}$; $\begin{bmatrix}2 & 1\\1 & 1\end{bmatrix}\begin{bmatrix}1 & -1\\-1 & 2\end{bmatrix} = \begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$ and $\begin{bmatrix}2 & 1\\1 & 1\end{bmatrix}\begin{bmatrix}2 & -1\\-1 & 1\end{bmatrix} = \begin{bmatrix}3 & -1\\1 & 0\end{bmatrix}$"),
    ],
    equations=[r"$(AB)^{-1} = B^{-1}A^{-1}$"],
    examples=["none: concept only"],
    pauses=[
        ("1:10", r"After multiplying on the left by $A^{-1}$ and regrouping, what is left on the left side?", r"$B(AB)^{-1}$"),
        ("2:15", r"Simplify $(AB)(B^{-1}A^{-1})$ by regrouping.", r"$A(BB^{-1})A^{-1} = I$"),
    ],
    takeaway=r"$(AB)^{-1} = B^{-1}A^{-1}$: the factor multiplied last is undone first.",
    minutes=4,
    post_check=[
        (r"$P$ and $Q$ are invertible of the same order. Which product equals $(PQ)^{-1}$?", r"$Q^{-1}P^{-1}$"),
        (r"$A$, $B$ and $C$ are invertible of the same order. Write $(ABC)^{-1}$.", r"$C^{-1}B^{-1}A^{-1}$"),
    ],
    summary="Proves that the inverse of a product reverses the order, checks that the product really is invertible and "
            "tests both orders on a numerical pair.")


# ====================================================================================== new card videos
V621 = video(
    vid="C3-V621",
    title="Can a matrix multiplication be undone?",
    concept="Motivating the inverse of a matrix",
    pages="68",
    objective="Say what an undoing matrix would have to do.",
    category="Chapter introduction and mathematical motivation",
    scenes=[
        ("0:00-0:40",
         r"A pair of numbers $x$, $y$ has been hidden. We only see the result after a matrix multiplied them. Can we get the pair back by a single matrix step?",
         r"$\begin{bmatrix}2 & 3\\1 & 2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix} = \begin{bmatrix}13\\8\end{bmatrix}$"),
        ("0:40-1:20",
         r"Think about numbers first. Which single multiplication solves $5x = 35$? Pause. Multiply by one fifth. It works because one fifth times five is one, and one times $x$ is just $x$.",
         r"$5x = 35$; after the pause $\frac{1}{5}(5x) = \left(\frac{1}{5} \times 5\right)x = x$, so $x = 7$"),
        ("1:20-2:00",
         r"For matrices, which one leaves a column unchanged? The identity does. Check it on our unknown column.",
         r"$\begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix} = \begin{bmatrix}x\\y\end{bmatrix}$"),
        ("2:00-2:30",
         r"So we know what to ask of the unknown matrix. Whether such a matrix exists, and how to be sure, is what we explore next.",
         r"$?\,\begin{bmatrix}2 & 3\\1 & 2\end{bmatrix} = I$"),
    ],
    equations=[r"$\begin{bmatrix}2 & 3\\1 & 2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix} = \begin{bmatrix}13\\8\end{bmatrix}$"],
    examples=["none: concept only"],
    pauses=[
        ("0:45", r"By which number do you multiply both sides of $5x = 35$, and why does it work?", r"By $\frac{1}{5}$, since $\frac{1}{5} \times 5 = 1$; then $x = 7$"),
        ("1:55", r"What should the undoing matrix give when it multiplies $\begin{bmatrix}2 & 3\\1 & 2\end{bmatrix}$?", r"The identity matrix $I$"),
    ],
    takeaway="Undoing a matrix would mean finding another matrix whose product with it is the identity.",
    minutes=2.5,
    post_check=[
        (r"Find $\begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}\begin{bmatrix}7\\-2\end{bmatrix}$.", r"$\begin{bmatrix}7\\-2\end{bmatrix}$"),
        (r"Which number undoes multiplication by $7$?", r"$\frac{1}{7}$"),
    ],
    summary="Poses the problem of recovering a pair of numbers hidden by a matrix and compares it with undoing a "
            "multiplication by a number.")

V622 = video(
    vid="C3-V622",
    title="How to hunt for a partner matrix",
    concept="Searching for B with AB = I one column at a time",
    pages="68",
    objective="Search systematically for a matrix whose product with a given matrix is the identity.",
    category="Concept explanation",
    scenes=[
        ("0:00-0:35",
         r"Your task is to find $B$ with $AB = I$. Guessing four numbers at once is slow. Let us practise on a matrix that is not on your cards.",
         r"$A = \begin{bmatrix}3 & 2\\7 & 5\end{bmatrix}$, $B = \begin{bmatrix}p & q\\r & s\end{bmatrix}$"),
        ("0:35-1:25",
         r"The first column of $B$ affects only the first column of $AB$. So that column gives two equations in two unknowns, which you can solve.",
         r"$3p + 2r = 1$ and $7p + 5r = 0$, so $p = 5$, $r = -7$"),
        ("1:25-2:15",
         r"The second column of $B$ works the same way, with the second column of $I$ on the right.",
         r"$3q + 2s = 0$ and $7q + 5s = 1$; after the pause $q = -2$, $s = 3$"),
        ("2:15-2:35",
         r"Now do not stop. Look at the product the other way round and see what it gives for this pair.",
         r"$\begin{bmatrix}5 & -2\\-7 & 3\end{bmatrix}\begin{bmatrix}3 & 2\\7 & 5\end{bmatrix} = \begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$"),
        ("2:35-3:00",
         r"Record the matrix you found and what $BA$ gives. If you ever meet equations that cannot both be true, write them down, because that is your reason. Now go to the tool.",
         "Record: matrix found, result of the other product, or the equations that clash"),
    ],
    equations=[r"$\begin{bmatrix}3 & 2\\7 & 5\end{bmatrix}\begin{bmatrix}5 & -2\\-7 & 3\end{bmatrix} = \begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$"],
    examples=["none: concept only"],
    pauses=[("1:35", r"Solve $3q + 2s = 0$ and $7q + 5s = 1$ for the second column.", r"$q = -2$, $s = 3$")],
    takeaway=r"Solve for one column of $B$ at a time, then check the other product as well.",
    minutes=3,
    post_check=[
        (r"Changing only the second column of $B$ can change which column of $AB$?", "The second column"),
        (r"Solve $2p + r = 1$ and $5p + 3r = 0$.", r"$p = 3$, $r = -5$"),
    ],
    summary="Shows how to look for a partner matrix column by column on a practice example and what to record in the "
            "exploration.")

V623 = video(
    vid="C3-V623",
    title="Which matrices can have an inverse?",
    concept="Only square matrices can be invertible and not every square matrix is",
    pages="69",
    objective="Explain why only a square matrix can have an inverse and give a square matrix that has none.",
    category="Concept explanation",
    scenes=[
        ("0:00-0:55",
         r"The definition needs $AB$ and $BA$, both defined and equal. If $A$ is $m \times n$, what must the order of $B$ be? Pause. It must be $n \times m$. The two products then have sizes $m$ and $n$, so they can agree only if $m = n$.",
         r"$A: m \times n$; after the pause $B: n \times m$, $AB: m \times m$, $BA: n \times n$, so $m = n$"),
        ("0:55-1:45",
         r"Can one product alone be the identity for a rectangular pair? Yes, and that is why the definition asks for both.",
         r"$\begin{bmatrix}1 & 0 & 0\\0 & 1 & 0\end{bmatrix}\begin{bmatrix}1 & 0\\0 & 1\\0 & 0\end{bmatrix} = \begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$ but $\begin{bmatrix}1 & 0\\0 & 1\\0 & 0\end{bmatrix}\begin{bmatrix}1 & 0 & 0\\0 & 1 & 0\end{bmatrix} = \begin{bmatrix}1 & 0 & 0\\0 & 1 & 0\\0 & 0 & 0\end{bmatrix}$"),
        ("1:45-2:15",
         r"The condition is the same when the two names are exchanged. So the inverse of the inverse is the matrix we started with.",
         r"$(A^{-1})^{-1} = A$"),
        ("2:15-3:05",
         r"Is every square matrix invertible? Take one with a row of zeros and pause to look for a partner. Whatever $B$ is, that row of the product stays zero, but $I$ has no zero row.",
         r"$\begin{bmatrix}1 & 0\\0 & 0\end{bmatrix}B$ with $B = \begin{bmatrix}a & b\\c & d\end{bmatrix}$; after the pause $\begin{bmatrix}1 & 0\\0 & 0\end{bmatrix}\begin{bmatrix}a & b\\c & d\end{bmatrix} = \begin{bmatrix}a & b\\0 & 0\end{bmatrix} \neq I$"),
        ("3:05-4:00",
         r"A zero row is not needed for failure. Here the first column of the product must give $1$ and then $0$. But the second expression is twice the first, so it would have to be $2$.",
         r"$\begin{bmatrix}1 & 2\\2 & 4\end{bmatrix}$: $a + 2c = 1$ and $2a + 4c = 0$ cannot both hold"),
    ],
    equations=[r"$AB = BA = I$ needs $A$ square", r"$(A^{-1})^{-1} = A$"],
    examples=["none: concept only"],
    pauses=[
        ("0:20", r"$A$ is $m \times n$ and both $AB$ and $BA$ exist. What is the order of $B$?", r"$n \times m$"),
        ("2:30", r"Can any $B$ make $\begin{bmatrix}1 & 0\\0 & 0\end{bmatrix}B$ equal to $I$?", "No: the second row of the product is always zero"),
    ],
    takeaway="Being square is necessary for an inverse but it is not enough.",
    minutes=4,
    post_check=[
        (r"Can a $4 \times 2$ matrix have an inverse?", "No"),
        (r"Does $\begin{bmatrix}0 & 0\\3 & 5\end{bmatrix}$ have an inverse?", "No"),
        (r"If $A$ is invertible, what is $(A^{-1})^{-1}$?", r"$A$"),
    ],
    summary="Shows from the orders why only square matrices can be invertible, why both products are needed and why some "
            "square matrices still have no inverse.")

V624 = video(
    vid="C3-V624",
    title="Why there is only one inverse",
    concept="Theorem 3: uniqueness of the inverse",
    pages="69",
    objective="Prove that the inverse of a square matrix, when it exists, is unique.",
    category="Mathematical derivations and proofs",
    scenes=[
        ("0:00-0:40",
         r"Two students claim two inverses, $B$ and $C$, of the same matrix $A$. Could they both be right and still differ? Group the product $BAC$ in two ways.",
         r"$AB = BA = I$ and $AC = CA = I$; the product $BAC$"),
        ("0:40-1:20",
         r"Group $BA$ first and the identity appears, leaving $C$. Group $AC$ first and the identity appears again, leaving $B$. It is one product, so the two answers are the same matrix.",
         r"$(BA)C = IC = C$ and $B(AC) = BI = B$"),
        ("1:20-2:30",
         r"Now write it as one chain, with a reason on every equals sign. We start from $B$, bring in $I$, replace it by $AC$, move the brackets and finish at $C$.",
         r"$B = BI = B(AC) = (BA)C = IC = C$; reasons written after the pause: identity, $AC = I$, associative law, $BA = I$, identity"),
        ("2:30-3:00",
         r"So an invertible matrix has exactly one inverse. That is why we may say the inverse and give it one name.",
         r"$B = C = A^{-1}$"),
    ],
    equations=[r"$B = B(AC) = (BA)C = C$"],
    examples=["none: concept only"],
    pauses=[
        ("0:40", r"Simplify $BAC$ in two ways: group $BA$ first, then group $AC$ first.", r"$(BA)C = C$ and $B(AC) = B$, so $B = C$"),
        ("1:55", r"Which law lets $B(AC)$ become $(BA)C$?", "The associative law"),
    ],
    takeaway="Any two inverses of a matrix are equal, so the inverse is unique.",
    minutes=3,
    post_check=[
        (r"$B$ and $C$ are both inverses of $A$. What is $B - C$?", r"The zero matrix $O$"),
        (r"In $B = BI = B(AC)$, which fact lets $I$ be replaced by $AC$?", r"$C$ is an inverse of $A$"),
    ],
    summary="Takes two supposed inverses of one matrix and shows, by grouping one product in two ways, that they are equal.")

V625 = video(
    vid="C3-V625",
    title="Putting the inverse to work",
    concept="Solving matrix equations with a known inverse and cancelling an invertible factor",
    pages="68 to 69",
    objective="Use the definition of the inverse to solve a matrix equation when the inverse is known.",
    category="Applications and mathematical modelling",
    scenes=[
        ("0:00-0:50",
         r"Suppose $A$ is invertible and $AX = C$. We want $X$ alone, and the side we multiply on matters. Pause and choose. Multiply both sides by $A^{-1}$ on the left. The brackets move, $A^{-1}A$ becomes $I$, and $X$ stands alone.",
         r"$AX = C$; after the pause $A^{-1}(AX) = (A^{-1}A)X = IX = X$, so $X = A^{-1}C$"),
        ("0:50-1:25",
         r"If $A$ stands on the right of $X$, multiply on the right instead. The side matters, because matrices need not commute.",
         r"$XA = C$ gives $X = CA^{-1}$"),
        ("1:25-2:30",
         r"Now recover the hidden pair. We have already verified the inverse of this matrix, so one multiplication does it. Then we check by hiding the pair again.",
         r"After the pause: $\begin{bmatrix}x\\y\end{bmatrix} = \begin{bmatrix}2 & -3\\-1 & 2\end{bmatrix}\begin{bmatrix}13\\8\end{bmatrix} = \begin{bmatrix}2\\3\end{bmatrix}$; check $\begin{bmatrix}2 & 3\\1 & 2\end{bmatrix}\begin{bmatrix}2\\3\end{bmatrix} = \begin{bmatrix}13\\8\end{bmatrix}$"),
        ("2:30-3:30",
         r"An inverse also lets us cancel: from $AB = AC$ we get $B = C$. Without an inverse this can fail, as here, where two different matrices give the same product.",
         r"$\begin{bmatrix}1 & 0\\0 & 0\end{bmatrix}\begin{bmatrix}1 & 0\\0 & 1\end{bmatrix} = \begin{bmatrix}1 & 0\\0 & 0\end{bmatrix} = \begin{bmatrix}1 & 0\\0 & 0\end{bmatrix}\begin{bmatrix}1 & 0\\0 & 5\end{bmatrix}$"),
    ],
    equations=[r"$AX = C$ gives $X = A^{-1}C$", r"$XA = C$ gives $X = CA^{-1}$"],
    examples=["none: concept only"],
    pauses=[
        ("0:15", r"In $AX = C$, on which side should $A^{-1}$ be multiplied to free $X$?", "On the left"),
        ("1:40", r"Use the inverse to find $x$ and $y$.", r"$x = 2$, $y = 3$"),
    ],
    takeaway="Remove an invertible factor by multiplying with its inverse on the same side.",
    minutes=3.5,
    post_check=[
        (r"$A$ is invertible and $XA = C$. Write $X$.", r"$CA^{-1}$"),
        (r"$A^{-1} = \begin{bmatrix}1 & -2\\0 & 1\end{bmatrix}$ and $AX = \begin{bmatrix}5\\2\end{bmatrix}$. Find $X$.", r"$\begin{bmatrix}1\\2\end{bmatrix}$"),
    ],
    summary="Solves matrix equations by multiplying with a known inverse on the correct side, recovers the hidden pair and "
            "shows when a common factor may be cancelled.")

V626 = video(
    vid="C3-V626",
    title="Inverses: recap and three wrong turns",
    concept="Recap of invertible matrices and common misconceptions",
    pages="68 to 69",
    objective="Review the results on invertible matrices before the exit check.",
    category="Concept recap and misconception correction",
    scenes=[
        ("0:00-0:50",
         r"The recap. Both products must give $I$. The matrix must be square. When an inverse exists there is only one, the inverse of the inverse is the original matrix, and a product is undone in reverse order.",
         r"$AB = BA = I$; $(A^{-1})^{-1} = A$; $(AB)^{-1} = B^{-1}A^{-1}$"),
        ("0:50-1:45",
         r"First wrong turn: every square matrix has an inverse. Pause and find a matrix that refutes it. One with a zero row is enough.",
         r"Claim written and struck through; after the pause $\begin{bmatrix}1 & 0\\0 & 0\end{bmatrix}B$ always has a zero row"),
        ("1:45-2:40",
         r"Second wrong turn: keeping the original order in the inverse of a product. When you test a claimed inverse, multiply it with the product and look for $I$.",
         r"$(AB)(A^{-1}B^{-1}) \neq I$ in general, but $(AB)(B^{-1}A^{-1}) = I$"),
        ("2:40-3:30",
         r"Third wrong turn: inverting entry by entry. For this matrix the true inverse has negative entries, which no list of reciprocals would produce.",
         r"The matrix $\begin{bmatrix}2 & 3\\1 & 2\end{bmatrix}$; after the pause $\begin{bmatrix}2 & 3\\1 & 2\end{bmatrix}^{-1} = \begin{bmatrix}2 & -3\\-1 & 2\end{bmatrix}$"),
    ],
    equations=[r"$(AB)^{-1} = B^{-1}A^{-1}$"],
    examples=["none: concept only"],
    pauses=[
        ("1:00", "Name a square matrix with no inverse and say why.",
         r"For example $\begin{bmatrix}1 & 0\\0 & 0\end{bmatrix}$: every product with it on the left has a zero row"),
        ("2:45", r"State the inverse of $\begin{bmatrix}2 & 3\\1 & 2\end{bmatrix}$.", r"$\begin{bmatrix}2 & -3\\-1 & 2\end{bmatrix}$"),
    ],
    takeaway="Test any claim about an inverse by multiplying and looking for the identity from both sides.",
    minutes=3.5,
    post_check=[
        (r"True or false: a square matrix with no zero entry always has an inverse.", "False"),
        (r"Is $\begin{bmatrix}1 & 0\\-3 & 1\end{bmatrix}$ the inverse of $\begin{bmatrix}1 & 0\\3 & 1\end{bmatrix}$?", "Yes"),
        (r"$P = A^{-1}$ and $Q = B^{-1}$. Which product is $(BA)^{-1}$?", r"$PQ$"),
    ],
    summary="Recaps the definition and results about inverses and corrects three wrong ideas with counter-examples.")


# ====================================================================================== question videos
Q_Q1 = video(
    vid="C3-V651",
    title="Exercise 3.4 Question 1: when are two matrices inverses?",
    concept="The condition for two matrices to be inverses of each other",
    pages="69",
    objective="Choose the correct condition for two matrices to be inverses of each other.",
    category="Solved examples and problem-solving methods",
    scenes=[
        ("0:00-0:30",
         r"Matrices $A$ and $B$ will be inverses of each other only if which of these holds? Pause and choose.",
         r"(A) $AB = BA$ (B) $AB = BA = 0$ (C) $AB = 0$, $BA = I$ (D) $AB = BA = I$"),
        ("0:30-1:00",
         r"Go back to the definition. For numbers an inverse gives $1$, and for matrices the part of $1$ is played by $I$, from both sides.",
         r"$B = A^{-1}$ when $AB = BA = I$"),
        ("1:00-1:35",
         r"Test the first two. Commuting is not enough: twice the identity commutes with itself but its square is four times the identity. And the zero matrix is not the identity.",
         r"(A): $(2I)(2I) = 4I \neq I$; (B): $O \neq I$"),
        ("1:35-2:05",
         r"The third option cannot even happen. If $BA = I$ and $AB$ were zero, then $B$ would equal $B$ times $AB$, which is zero, and then $BA$ could not be $I$.",
         r"(C): $B = (BA)B = B(AB) = O$, so $BA = O \neq I$"),
        ("2:05-2:30",
         r"Only the last option asks for both products to be the identity. So the answer is D, and then each matrix is the inverse of the other.",
         r"(D) $AB = BA = I$ ticked"),
    ],
    equations=[r"$AB = BA = I$"],
    examples=["Exercise 3.4 Q1"],
    pauses=[("0:25", "Which option is correct, and why?", r"(D): both $AB$ and $BA$ must equal $I$")],
    takeaway="Two matrices are inverses of each other only when both products equal the identity.",
    minutes=2.5,
    post_check=[
        (r"For $A = B = 3I$, find $AB$. Are $A$ and $B$ inverses of each other?", r"$9I$; no"),
        (r"Are $4I$ and $\frac{1}{4}I$ inverses of each other?", "Yes"),
    ],
    summary="Recalls the definition of the inverse and tests each of the four options against it.")


# ====================================================================================== overlay
_ALGEBRA = ("none", "none", "LATEX_ARITHMETIC: matrices and matrix algebra are typeset as text")
_WORDS = ("none", "none", "TEXT_SUFFICIENT: all information is in the words and typeset matrices")

MEDIA = dict(
    cards={
        "Can a Matrix Be Undone?": dict(image=I_HOOK, video=V621),
        "Explore: Hunting for a Partner Matrix": dict(image=I_EXPLORE, video=V622),
        "Invertible Matrices and the Inverse": dict(image=I_DEF),
        "Which Matrices Can Have an Inverse?": dict(image=I_WHICH, video=V623),
        "Theorem 3: The Inverse Is Unique": dict(image=I_THM3, video=V624),
        "Theorem 4: The Inverse of a Product": dict(image=I_THM4),
        "Putting the Inverse to Work": dict(image=I_USE, video=V625),
        "Look Back: Inverse": dict(image=I_REFLECT, video=V626),
    },
    questions={"ex3.4.q1": dict(video=Q_Q1)},
    diagrams={
        "ex3.4.q1": _WORDS,
        "m6.mcq1": _ALGEBRA, "m6.mcq2": _ALGEBRA, "m6.mcq3": _ALGEBRA, "m6.ar": _WORDS, "m6.case": _ALGEBRA,
        "m6.hots": _ALGEBRA, "m6.hots2": _ALGEBRA,
        "m6.exit1": _ALGEBRA, "m6.exit2": _ALGEBRA, "m6.exit3": _ALGEBRA,
    },
    replace_videos={"C3-V601": V601R, "C3-V602": V602R},
)
