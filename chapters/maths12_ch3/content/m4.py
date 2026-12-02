# -*- coding: utf-8 -*-
"""M4: Multiplication of Matrices (3.4.5, 3.4.6; printed pages 50 to 61)."""
from dsl import module, topic, qtopic, concept, q, video, tool15, diagram


def L(*parts):
    """Join separate lines of one text field."""
    return "\n".join(parts)


# ---------------------------------------------------------------------------------------- diagram
D_ROW_COLUMN = diagram(
    title="One row meets one column",
    description=(r"The product $\begin{bmatrix}1 & -1 & 2\\0 & 3 & 4\end{bmatrix}"
                 r"\begin{bmatrix}2 & 7\\-1 & 1\\5 & -4\end{bmatrix}$ with row $1$ of the first matrix and column $1$ "
                 r"of the second highlighted, the numbers $1$, $2$, $3$ in small circles pairing $1$ with $2$, $-1$ with $-1$ and $2$ with $5$, and "
                 r"the sum $1(2) + (-1)(-1) + 2(5) = 13$ leading into the top left entry of a $2 \times 2$ result."),
    spec=(r"Draw three bracketed grids in one line: the first $2 \times 3$ with rows (1, -1, 2) and (0, 3, 4); the "
          r"second $3 \times 2$ with rows (2, 7), (-1, 1), (5, -4); then an equals sign and a $2 \times 2$ result grid "
          r"whose top left cell shows 13 and whose other three cells show a question mark. Outline row 1 of the first "
          r"grid with a horizontal box in the highlight colour and put a right-pointing arrow above it. Outline column "
          r"1 of the second grid with a vertical box in the same colour and put a down-pointing arrow beside it. Number "
          r"the three paired entries 1, 2, 3 in small circles in both grids so the pairing does not depend on colour. "
          r"Under the grids write $c_{11} = 1(2) + (-1)(-1) + 2(5) = 13$. Label the orders under the grids: "
          r"$2 \times 3$, $3 \times 2$, $2 \times 2$."),
    alt="Row one of a two by three matrix is paired entry by entry with column one of a three by two matrix, "
        "and the sum of the three products, thirteen, fills the top left entry of the product.",
    checks=[r"Entry shown is $1(2) + (-1)(-1) + 2(5) = 13$",
            r"Orders shown are $2 \times 3$, $3 \times 2$ and $2 \times 2$",
            "The row belongs to the first matrix and the column to the second",
            "The other three result cells are left as question marks"],
    must_not_show=["arrows joining entries in the same position of the two matrices",
                   "a highlighted column in the first matrix or row in the second"])


# ---------------------------------------------------------------------------------------- videos
V401 = video(
    vid="C3-V401",
    title="Rows meet columns: how a matrix product is built",
    concept="Multiplication of matrices: when the product exists and how each entry is found",
    pages="50 to 52",
    objective="Compute a product of two matrices and explain why rows of the first meet columns of the second.",
    category="Concept explanation",
    scenes=[
        ("0:00-1:20",
         "Two friends go shopping. Meera wants two pens and five story books, Nadeem eight pens and ten books. "
         "A pen is five rupees and a book fifty. Let us find both bills.",
         r"Requirement table with rows Meera, Nadeem and columns pens, books; price column $\begin{bmatrix}5\\50\end{bmatrix}$"),
        ("1:20-2:30",
         "A second shop charges four and forty. Keep the same requirement matrix and add a second price column. "
         "One calculation now gives four bills.",
         r"$\begin{bmatrix}2 & 5\\8 & 10\end{bmatrix}\begin{bmatrix}5 & 4\\50 & 40\end{bmatrix} = \begin{bmatrix}260 & 208\\540 & 432\end{bmatrix}$, each entry traced back to its row and column"),
        ("2:30-3:40",
         "Look at what made this possible. Each row of the first table has one number for each item, and each column "
         "of the second has one price for each item. So columns of the first must match rows of the second.",
         r"$(m \times n)(n \times p) \to m \times p$, with the two inner numbers ringed"),
        ("3:40-5:20",
         "Here is the formal rule. For the entry in row i, column k, walk along row i of the first and down column k "
         "of the second, multiply the pairs and add. Watch it on a two by three times three by two product.",
         r"$c_{ik} = \sum_{j=1}^{n} a_{ij}b_{jk}$, then the four entries of $CD = \begin{bmatrix}13 & -2\\17 & -13\end{bmatrix}$ filled one at a time"),
        ("5:20-6:30",
         "Now Example 12. The first matrix is two by two and the second two by three, so the answer is two by three. "
         "Six entries, one row and one column each.",
         r"$AB = \begin{bmatrix}75 & 117 & 72\\25 & 39 & 24\end{bmatrix}$ built entry by entry with the active row and column boxed"),
        ("6:30-7:00",
         "Three checks every time: do the inner numbers match, what is the order of the answer, and is each entry "
         "a row times a column.",
         "Three line checklist beside the finished product"),
    ],
    equations=[r"$(m \times n)(n \times p) \to m \times p$",
               r"$c_{ik} = \sum_{j=1}^{n} a_{ij}b_{jk}$",
               r"$\begin{bmatrix}1 & -1 & 2\\0 & 3 & 4\end{bmatrix}\begin{bmatrix}2 & 7\\-1 & 1\\5 & -4\end{bmatrix} = \begin{bmatrix}13 & -2\\17 & -13\end{bmatrix}$"],
    examples=["Example 12"],
    pauses=[
        ("1:00", "Find Nadeem's bill at the first shop before it appears.", r"$8(5) + 10(50) = 540$ rupees"),
        ("3:20", r"$A$ is $2 \times 3$ and $B$ is $3 \times 4$. Is $AB$ defined, and what is its order?",
         r"Yes, order $2 \times 4$"),
        ("5:50", "In Example 12, find the entry in row 2, column 3 on your own.", r"$2(0) + 3(8) = 24$"),
    ],
    takeaway="The entry in row i and column k of AB is row i of A times column k of B, added up.",
    minutes=7,
    post_check=[
        (r"$A$ is $4 \times 3$ and $B$ is $3 \times 5$. Order of $AB$?", r"$4 \times 5$"),
        (r"Find $\begin{bmatrix}2 & -1\end{bmatrix}\begin{bmatrix}3\\4\end{bmatrix}$.", r"$\begin{bmatrix}2\end{bmatrix}$"),
        (r"Which row and which column give the entry $c_{23}$ of $AB$?", r"Row $2$ of $A$ and column $3$ of $B$"),
    ],
    summary="Starts from two shopping bills, turns them into a product of two tables, states when a product exists and "
            "its order, then builds products entry by entry, including a two by two times two by three product.")

V402 = video(
    vid="C3-V402",
    title="Order matters: AB, BA and the zero product",
    concept="Non-commutativity of matrix multiplication and zero products of non-zero matrices",
    pages="53 to 54",
    objective="Show with examples that AB and BA can differ and that AB can be zero when neither factor is zero.",
    category="Misconception correction",
    scenes=[
        ("0:00-0:50",
         "For numbers, three times five equals five times three. Before we trust that for matrices, let us test it.",
         r"The question $AB \stackrel{?}{=} BA$"),
        ("0:50-2:30",
         "Example 13: a two by three and a three by two matrix. Both products exist, but one is two by two and the "
         "other three by three. They cannot be equal.",
         r"$AB = \begin{bmatrix}0 & -4\\10 & 3\end{bmatrix}$ and $BA = \begin{bmatrix}-10 & 2 & 21\\-16 & 2 & 37\\-2 & -2 & 11\end{bmatrix}$"),
        ("2:30-4:00",
         "Perhaps equal orders would save us. Example 14 uses two square matrices of order two, and the products "
         "still differ: one is the negative of the other.",
         r"$AB = \begin{bmatrix}0 & 1\\-1 & 0\end{bmatrix}$, $BA = \begin{bmatrix}0 & -1\\1 & 0\end{bmatrix}$"),
        ("4:00-4:50",
         "Not every pair fails. Two diagonal matrices of the same order always commute, because each diagonal entry "
         "is just a product of two numbers.",
         r"$\begin{bmatrix}1 & 0\\0 & 2\end{bmatrix}\begin{bmatrix}3 & 0\\0 & 4\end{bmatrix} = \begin{bmatrix}3 & 0\\0 & 8\end{bmatrix}$ in both orders"),
        ("4:50-6:20",
         "A second surprise, in Example 15. Neither matrix is zero, yet every row of the first meets every column of "
         "the second to give zero.",
         r"$\begin{bmatrix}0 & -1\\0 & 2\end{bmatrix}\begin{bmatrix}3 & 5\\0 & 0\end{bmatrix} = \begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$"),
        ("6:20-7:00",
         "So keep the order of factors, and never conclude that a factor is zero just because the product is zero.",
         "Two warnings written side by side, each with its counter-example"),
    ],
    equations=[r"$AB \neq BA$ in general",
               r"$\begin{bmatrix}1 & 0\\0 & -1\end{bmatrix}\begin{bmatrix}0 & 1\\1 & 0\end{bmatrix} = \begin{bmatrix}0 & 1\\-1 & 0\end{bmatrix}$",
               r"$AB = O$ does not imply $A = O$ or $B = O$"],
    examples=["Example 13", "Example 14", "Example 15"],
    pauses=[
        ("1:10", r"State the orders of $AB$ and $BA$ for a $2 \times 3$ matrix $A$ and a $3 \times 2$ matrix $B$.",
         r"$2 \times 2$ and $3 \times 3$"),
        ("3:00", r"You have $AB$ in Example 14. Compute $BA$ before it appears.",
         r"$\begin{bmatrix}0 & -1\\1 & 0\end{bmatrix}$"),
        ("5:30", "In Example 15, swap the order of the factors. Do you still get the zero matrix?",
         r"No: $BA = \begin{bmatrix}0 & 7\\0 & 0\end{bmatrix}$"),
    ],
    takeaway="Matrix multiplication is not commutative, and a zero product can come from two non-zero matrices.",
    minutes=7,
    post_check=[
        (r"True or false: $AB = BA$ for all square matrices of the same order.", "False"),
        (r"True or false: two diagonal matrices of the same order commute.", "True"),
        (r"True or false: if $AB = O$ then $A = O$ or $B = O$.", "False"),
    ],
    summary="Tests whether the order of factors matters, first with products of different orders and then of the same "
            "order, notes that diagonal matrices commute, and shows a zero product of two non-zero matrices.")

V403 = video(
    vid="C3-V403",
    title="Laws of matrix multiplication and powers of a matrix",
    concept="Associative law, distributive laws, identity matrix and powers of a square matrix",
    pages="54 to 57",
    objective="Use the associative, distributive and identity properties to evaluate a matrix polynomial.",
    category="Concept explanation",
    scenes=[
        ("0:00-1:00",
         "We lost the commutative law. Which laws of arithmetic survive for matrices?",
         "List of number laws, with the commutative law struck out"),
        ("1:00-2:20",
         "Brackets can move. Check the orders first: both sides come out with the same number of rows and columns. "
         "The letters themselves stay in the same order.",
         r"$(AB)C = A(BC)$ with orders $(m \times p)(p \times q)$ and $(m \times n)(n \times q)$ under each side"),
        ("2:20-3:20",
         "A common factor can be shared out, but it stays on the side where it started.",
         r"$A(B + C) = AB + AC$ and $(A + B)C = AC + BC$, with arrows showing the side of the common factor"),
        ("3:20-4:00",
         "The identity matrix plays the role of the number one.",
         r"$IA = AI = A$ shown on a $2 \times 2$ matrix"),
        ("4:00-5:50",
         "Powers are repeated products. In Example 18 we build A squared, then A cubed, and combine them with A "
         "and the identity. Every term is a three by three matrix.",
         r"$A^2 = \begin{bmatrix}19 & 4 & 8\\1 & 12 & 8\\14 & 6 & 15\end{bmatrix}$, $A^3 = \begin{bmatrix}63 & 46 & 69\\69 & -6 & 23\\92 & 46 & 63\end{bmatrix}$, then $A^3 - 23A - 40I = O$"),
        ("5:50-6:30",
         "Move brackets freely, share factors from the correct side, and write the identity matrix wherever a "
         "constant term appears.",
         "Three rules with a tick, and one crossed line showing a bare number added to a matrix"),
    ],
    equations=[r"$(AB)C = A(BC)$", r"$A(B + C) = AB + AC$", r"$(A + B)C = AC + BC$", r"$IA = AI = A$",
               r"$A^3 - 23A - 40I = O$"],
    examples=["Example 18"],
    pauses=[
        ("1:40", r"$A$ is $2 \times 3$, $B$ is $3 \times 4$, $C$ is $4 \times 1$. What is the order of $(AB)C$ and of $A(BC)$?",
         r"Both $2 \times 1$"),
        ("3:00", r"Expand $(A + B)(A + B)$ without changing the order of any factors.",
         r"$A^2 + AB + BA + B^2$"),
        ("4:30", r"Compute the first row of $A^2$ in Example 18.", r"$19, 4, 8$"),
    ],
    takeaway="Matrix multiplication is associative and distributive and has an identity, but the order of factors stays fixed.",
    minutes=6.5,
    post_check=[
        (r"Complete: $(A + B)C = $ ?", r"$AC + BC$"),
        (r"Complete for a square matrix $A$: $AI = $ ?", r"$A$"),
        (r"In $A^2 - 4A + 3I$, why is the last term $3I$ and not $3$?",
         "A number cannot be added to a matrix; each term must be a matrix of the same order"),
    ],
    summary="States which laws of arithmetic still hold for matrix multiplication, with order checks, and then shows "
            "that a given matrix satisfies a cubic matrix equation.")

V404 = video(
    vid="C3-V404",
    title="The half angle matrix identity",
    concept="Proving a matrix identity with half angle formulae",
    pages="60",
    objective="Prove a matrix identity by simplifying one side entry by entry with trigonometric formulae.",
    category="Solved examples and problem-solving methods",
    scenes=[
        ("0:00-0:40",
         "We must show that I plus A equals I minus A times a rotation type matrix. Start with the longer side, "
         "the right hand side.",
         r"The identity $I + A = (I - A)\begin{bmatrix}\cos \alpha & -\sin \alpha\\\sin \alpha & \cos \alpha\end{bmatrix}$"),
        ("0:40-1:20",
         "Call the tangent of half alpha t. Write I plus A and I minus A, and express cosine and sine of alpha "
         "through t.",
         r"$t = \tan\left(\frac{\alpha}{2}\right)$, $I + A = \begin{bmatrix}1 & -t\\t & 1\end{bmatrix}$, then $I - A = \begin{bmatrix}1 & t\\-t & 1\end{bmatrix}$ (after the pause), $\cos \alpha = \frac{1 - t^2}{1 + t^2}$, $\sin \alpha = \frac{2t}{1 + t^2}$"),
        ("1:20-2:10",
         "Multiply the two matrices, row into column, keeping cosine and sine for the moment.",
         r"$\begin{bmatrix}\cos \alpha + t \sin \alpha & -\sin \alpha + t \cos \alpha\\\sin \alpha - t \cos \alpha & t \sin \alpha + \cos \alpha\end{bmatrix}$"),
        ("2:10-3:30",
         "Now substitute. Each entry over the common denominator one plus t squared collapses to one, minus t, t "
         "and one.",
         "Four short simplifications, one per entry, each written next to its position"),
        ("3:30-4:00",
         "The product is exactly I plus A. The identity is proved wherever tangent of half alpha is defined.",
         r"$\begin{bmatrix}1 & -t\\t & 1\end{bmatrix} = I + A$"),
    ],
    equations=[r"$\cos \alpha = \frac{1 - \tan^2\frac{\alpha}{2}}{1 + \tan^2\frac{\alpha}{2}}$",
               r"$\sin \alpha = \frac{2\tan\left(\frac{\alpha}{2}\right)}{1 + \tan^2\frac{\alpha}{2}}$"],
    examples=["Exercise 3.2 Question 18"],
    pauses=[
        ("0:55", r"You have seen $I + A$. Write $I - A$ in terms of $t$ before it appears.", r"$\begin{bmatrix}1 & t\\-t & 1\end{bmatrix}$"),
        ("2:50", r"Simplify the entry $\cos \alpha + t \sin \alpha$.",
         r"$\frac{1 - t^2 + 2t^2}{1 + t^2} = 1$"),
    ],
    takeaway="Replace the half angle tangent by one letter, then simplify the product one entry at a time.",
    minutes=4,
    post_check=[
        (r"Express $\cos \alpha$ using $t = \tan\left(\frac{\alpha}{2}\right)$.", r"$\frac{1 - t^2}{1 + t^2}$"),
        (r"What is the $(2, 1)$ entry of $I + A$?", r"$\tan\left(\frac{\alpha}{2}\right)$"),
    ],
    summary="Solves the identity by writing the half angle tangent as a single letter, multiplying the two matrices "
            "and simplifying each of the four entries.")

V405 = video(
    vid="C3-V405",
    title="Splitting an investment with a matrix product",
    concept="Modelling a two bond investment as a row matrix times a column matrix",
    pages="60",
    objective="Set up a matrix equation for a divided investment and solve it.",
    category="Application and modelling",
    scenes=[
        ("0:00-0:45",
         "Thirty thousand rupees is split between two bonds. Call the first part x. Then the second part is thirty "
         "thousand minus x.",
         r"Row matrix $\begin{bmatrix}x & 30000 - x\end{bmatrix}$"),
        ("0:45-1:30",
         "The rates go in a column, in the same order as the amounts. A one by two times two by one product is a "
         "single number: the year's interest.",
         r"$\begin{bmatrix}x & 30000 - x\end{bmatrix}\begin{bmatrix}\frac{5}{100}\\\frac{7}{100}\end{bmatrix}$"),
        ("1:30-2:30",
         "Set this equal to eighteen hundred and solve. Then repeat for two thousand. Only the right hand side changes.",
         r"$2100 - \frac{2x}{100} = 1800$, so $x = 15000$; $2100 - \frac{2x}{100} = 2000$, so $x = 5000$"),
        ("2:30-3:30",
         "Check both answers in the original product, and notice that more interest needs more money in the bond "
         "with the higher rate.",
         "Two check lines, with the share of the second bond shown growing from half to five sixths"),
    ],
    equations=[r"$\begin{bmatrix}x & 30000 - x\end{bmatrix}\begin{bmatrix}0.05\\0.07\end{bmatrix} = \begin{bmatrix}\text{interest}\end{bmatrix}$"],
    examples=["Exercise 3.2 Question 19"],
    pauses=[
        ("0:40", "If x rupees go into the first bond, how much goes into the second?", r"$30000 - x$ rupees"),
        ("2:00", "Solve for the second target of 2000 rupees yourself.",
         "5000 rupees in the first bond and 25000 rupees in the second"),
    ],
    takeaway="Amounts in a row times rates in a column give the total interest, which makes one linear equation.",
    minutes=3.5,
    post_check=[
        (r"What is the order of the product of a $1 \times 2$ and a $2 \times 1$ matrix?", r"$1 \times 1$"),
        ("Interest on 30000 rupees if all of it is in the 5% bond?", "1500 rupees"),
    ],
    summary="Models the division of a fund between two bonds as a product of a row of amounts and a column of rates, "
            "and solves it for two different interest targets.")

V406 = video(
    vid="C3-V406",
    title="Reading orders: when is PY + WY defined",
    concept="Conditions on the orders of matrices in an expression with products and a sum",
    pages="61",
    objective="Find the conditions on unknown orders that make a matrix expression defined.",
    category="Solved examples and problem-solving methods",
    scenes=[
        ("0:00-0:40",
         "Unknown letters in the orders can look confusing. Write each matrix with its order underneath first.",
         r"$P: p \times k$, $Y: 3 \times k$, $W: n \times 3$"),
        ("0:40-1:30",
         "Take one product at a time. For P Y the columns of P must equal the rows of Y.",
         r"$(p \times k)(3 \times k)$ with $k$ and $3$ ringed, giving $k = 3$"),
        ("1:30-2:10",
         "In W Y the inner numbers are three and three, so it always exists. Its order is n by k.",
         r"$(n \times 3)(3 \times k) \to n \times k$"),
        ("2:10-3:00",
         "A sum needs identical orders. Compare p by three with n by three, and pick the option.",
         r"$p \times 3$ beside $n \times 3$, giving $p = n$; option (A) ticked"),
    ],
    equations=[r"$(p \times k)(3 \times k)$ needs $k = 3$", r"Sum needs $p \times k = n \times k$"],
    examples=["Exercise 3.2 Question 21"],
    pauses=[
        ("1:10", r"What must be true for $PY$ to exist?", r"$k = 3$"),
        ("2:20", r"Given $k = 3$, compare the orders of $PY$ and $WY$. What must be true?", r"$p = n$"),
    ],
    takeaway="Handle each product by its inner numbers first, then match the full orders for the sum.",
    minutes=3,
    post_check=[
        (r"Order of $PY$ when $k = 3$?", r"$p \times 3$"),
        (r"Order of $WY$ when $k = 3$?", r"$n \times 3$"),
    ],
    summary="Works through the orders of two products and their sum, one condition at a time, to choose the correct "
            "restriction on the unknown letters.")


# ---------------------------------------------------------------------------------------- tools
T401 = tool15(
    tid="C3-T401",
    title="Row meets column: build the product",
    concept="Definition of the product of two matrices",
    pages="50 to 52",
    objective="Compute each entry of a product by choosing the correct row and column and adding the pairwise products.",
    purpose="This tool makes the pairing of one row with one column behind every entry of a product visible.",
    tool_type="Algebraic operation explorer (matrix product builder)",
    stage="Understand",
    interface=[
        r"Four steppers for the orders $m \times n$ of $A$ and $p \times q$ of $B$, each from $1$ to $4$",
        r"Editable grids for $A$ and $B$ with integer entries from $-9$ to $9$, plus a button that fills random entries",
        r"Preset button that loads $A = \begin{bmatrix}1 & -1 & 2\\0 & 3 & 4\end{bmatrix}$, $B = \begin{bmatrix}2 & 7\\-1 & 1\\5 & -4\end{bmatrix}$",
        r"Prediction panel: 'Is $AB$ defined?' (yes or no) and two boxes for its order",
        r"Empty product grid $C$ of order $m \times q$, shown only after a correct prediction",
        r"Tappable row handles beside $A$ and column handles above $B$",
        r"Working strip with $n$ input boxes of the form (entry of $A$) times (entry of $B$), and one box for the sum",
        r"Live line showing $c_{ik} = \sum_{j=1}^{n} a_{ij}b_{jk}$ with the chosen $i$ and $k$ filled in",
        r"Toggle 'Swap order' that rebuilds the same screen for $BA$",
    ],
    actions=[
        r"Set the orders of $A$ and $B$ and type or randomise the entries.",
        r"Predict whether $AB$ is defined and give its order, then check.",
        "Tap one empty cell of the product grid.",
        r"Tap the row of $A$ and the column of $B$ that produce that cell.",
        "Enter each pairwise product and then the sum.",
        r"Fill all cells, then use 'Swap order', predict again for $BA$ and compare.",
    ],
    predict=[
        r"For $A$ of order $2 \times 3$ and $B$ of order $3 \times 2$: what are the orders of $AB$ and of $BA$?",
        r"For $A$ of order $3 \times 1$ and $B$ of order $1 \times 3$: how many entries will $AB$ have?",
        r"If one whole row of $A$ is zero, what happens in $AB$?",
    ],
    notice=r"The inner numbers of the orders must agree, the outer numbers give the order of the answer, and the entry "
           r"in row $i$, column $k$ uses only row $i$ of $A$ and column $k$ of $B$.",
    feedback=[
        (r"Prediction 'defined' when the columns of $A$ differ from the rows of $B$",
         r"Count the entries in one row of $A$ and in one column of $B$. Some entry has no partner."),
        ("Order of the answer typed with the inner numbers",
         r"The inner numbers are used up in the adding. The answer keeps the rows of $A$ and the columns of $B$."),
        (r"A column of $A$ or a row of $B$ is selected",
         "The first factor gives a row and the second factor gives a column."),
        ("Wrong row or wrong column for the chosen cell",
         r"For the cell in row $i$, column $k$, use row $i$ of $A$ and column $k$ of $B$."),
        ("Entries multiplied position by position (same row and column in both matrices)",
         r"That is not matrix multiplication. Walk along the row of $A$ while walking down the column of $B$."),
        ("One of the pairwise products has the wrong sign",
         "Check the product with two negative factors or one negative factor, term by term."),
        ("All cells correct", "The product is complete. Now swap the order and see whether the answer survives."),
    ],
    challenge=r"Choose orders and entries so that $AB$ is a $1 \times 1$ matrix equal to $\begin{bmatrix}0\end{bmatrix}$ while $BA$ is a $3 \times 3$ matrix that is not zero.",
    rules=[
        r"$AB$ is defined only if the number of columns of $A$ equals the number of rows of $B$; otherwise show 'not defined' with the two unequal numbers, and no grid",
        r"If $A$ is $m \times n$ and $B$ is $n \times p$ then $AB$ is $m \times p$ and $c_{ik} = \sum_{j=1}^{n} a_{ij}b_{jk}$",
        r"A $1 \times 1$ result is shown with brackets as a matrix",
        "All arithmetic uses exact integers",
        "Swapping the order must recheck definedness and may produce an undefined product",
        "Changing any entry or order clears the cells that depend on it",
    ],
    accessibility="Works in portrait on a phone with the three grids stacked; rows and columns are marked by outlines "
                  "and position numbers as well as colour; all selections are by tap, with large targets and a number "
                  "pad for entry; each selection is announced as text.",
    minutes=12)

T402 = tool15(
    tid="C3-T402",
    title="AB or BA: commute and zero product lab",
    concept="Non-commutativity of matrix multiplication and zero products",
    pages="53 to 54",
    objective="Construct pairs of matrices that do or do not commute, and non-zero pairs whose product is zero.",
    purpose="This tool makes the effect of changing the order of two factors visible.",
    tool_type="Algebraic operation explorer (side by side products)",
    stage="Explore",
    interface=[
        r"Two editable $2 \times 2$ grids $A$ and $B$ with integer entries from $-5$ to $5$",
        r"Two product panels $AB$ and $BA$, hidden until the student has made a prediction",
        r"Difference panel $AB - BA$ with the word 'commute' or 'do not commute'",
        r"Tap on any entry of either product to see its row by column sum",
        r"Prediction switch with the choices '$AB = BA$' and '$AB \neq BA$'",
        r"Preset buttons: identity $B = I$, two diagonal matrices, $A = \begin{bmatrix}1 & 0\\0 & -1\end{bmatrix}$ with $B = \begin{bmatrix}0 & 1\\1 & 0\end{bmatrix}$, and clear",
        r"Goal cards: (1) $AB \neq BA$; (2) $AB = BA$ with neither matrix diagonal and $B \neq A$; (3) $AB = O$ with $A \neq O$ and $B \neq O$; (4) $AB = O$ but $BA \neq O$",
        "Log of the pairs that met each goal",
    ],
    actions=[
        "Enter a pair of matrices and predict whether the two products will be equal.",
        r"Reveal $AB$, $BA$ and their difference, and check one entry of each by hand.",
        "Try the diagonal preset, change the diagonal entries and predict again.",
        "Work through the four goal cards by editing entries.",
        "Write one sentence about what the pairs in goal 2 have in common.",
    ],
    predict=[
        "Will two diagonal matrices always commute? Predict, then try three pairs.",
        r"If $B$ equals $A$, can $AB$ and $BA$ differ?",
        r"Can $AB$ be the zero matrix if neither $A$ nor $B$ has a zero row or a zero column?",
    ],
    notice="The two products usually differ; some special pairs commute (for example two diagonal matrices, or any "
           "matrix with the identity); and a product can be zero although neither factor is zero.",
    feedback=[
        ("Goal 2 attempted with two diagonal matrices",
         r"These commute, but the goal asks for a non-diagonal pair. Try $B$ built from $A$ and $I$."),
        ("Goal 2 met", r"Correct. Compare $B$ with $A$: is $B$ a combination such as a multiple of $A$ plus a multiple of $I$?"),
        ("Goal 3 attempted with a zero matrix", r"One factor is zero. Both $A$ and $B$ must have a non-zero entry."),
        (r"Some entries of $AB$ are still not zero in goal 3",
         r"Tap a non-zero entry. Change the column of $B$ so that the row sum cancels."),
        ("Goal 3 or goal 4 met", "Correct. Now imagine the two matrices swapped and predict the other product."),
        ("Prediction wrong", r"Tap the first entry where $AB$ and $BA$ differ and read both row by column sums."),
    ],
    challenge=r"Keep $A = \begin{bmatrix}0 & 1\\-1 & 0\end{bmatrix}$ fixed and find several matrices $B$ with $AB = BA$. Describe all of them with two letters.",
    rules=[
        r"$AB$ and $BA$ are computed exactly as row by column sums",
        r"The pair commutes only if all four entries of $AB - BA$ are zero",
        r"$O$ means every entry is zero; a matrix with some zero entries is not the zero matrix",
        r"$B = O$, $B = I$ and $B = A$ always commute with $A$ and must be reported as commuting, but none of them meets goal 2",
        "Goals are checked on exact integer values",
    ],
    accessibility="Phone friendly with the two inputs above the two products; the result is stated in words as well as "
                  "by highlighting; differing entries carry a symbol, not only a colour; entry by number pad.",
    minutes=12)


# ---------------------------------------------------------------------------------------- teaching cards
C_SHOP = concept(
    name="A Shopping Bill Becomes a Product",
    role="hook", pages="50 to 51",
    objective="Explain how a table of bills arises from rows of quantities and columns of prices.",
    bloom="Understand",
    key_terms=["requirement matrix", "price matrix", "product of matrices"],
    blocks=[
        ("hook", r"Meera wants to buy $2$ pens and $5$ story books. Nadeem needs $8$ pens and $10$ story books. At one shop a pen costs ₹$5$ and a story book costs ₹$50$. How much does each need? Can one operation on two tables give all the bills at once?"),
        ("explore", L(
            r"Work out the two bills first.",
            r"Meera: $2(5) + 5(50) = 260$, so ₹$260$.",
            r"Nadeem: $8(5) + 10(50) = 540$, so ₹$540$.")),
        ("text", L(
            r"Now write the same working with matrices. Rows of the first matrix are Meera and Nadeem. Its columns are pens and story books. The second matrix lists the price of each item.",
            r"$\begin{bmatrix}2 & 5\\8 & 10\end{bmatrix}\begin{bmatrix}5\\50\end{bmatrix} = \begin{bmatrix}2(5) + 5(50)\\8(5) + 10(50)\end{bmatrix} = \begin{bmatrix}260\\540\end{bmatrix}$")),
        ("explore", L(
            r"A second shop quotes ₹$4$ for a pen and ₹$40$ for a story book.",
            r"$\begin{bmatrix}2 & 5\\8 & 10\end{bmatrix}\begin{bmatrix}4\\40\end{bmatrix} = \begin{bmatrix}2(4) + 5(40)\\8(4) + 10(40)\end{bmatrix} = \begin{bmatrix}208\\432\end{bmatrix}$")),
        ("text", L(
            r"Both shops fit into one statement. Put the two price lists side by side as two columns.",
            r"$\begin{bmatrix}2 & 5\\8 & 10\end{bmatrix}\begin{bmatrix}5 & 4\\50 & 40\end{bmatrix} = \begin{bmatrix}260 & 208\\540 & 432\end{bmatrix}$")),
        ("predict", r"Which row and which column combine to give $432$? Say in words what $432$ means. Then check: row $2$ (Nadeem) with column $2$ (second shop), so it is Nadeem's bill at the second shop."),
        ("text", L(
            r"This is an example of multiplication of matrices. Notice two things.",
            r"The number of columns of the first matrix equals the number of rows of the second.",
            r"Each entry of the answer takes one row of the first matrix and one column of the second, multiplies them element by element and adds.")),
    ])

C_ORDERS = concept(
    name="Which Products Exist: Matching the Orders",
    role="understand", pages="51",
    objective="Decide whether a product of two matrices is defined and state its order.",
    bloom="Apply",
    key_terms=["order of a product", "columns of the first", "rows of the second"],
    blocks=[
        ("text", r"The product $AB$ is defined only when the number of columns of $A$ equals the number of rows of $B$. Then a row of $A$ and a column of $B$ have the same number of entries, so every entry has a partner."),
        ("formula", L(
            r"If $A$ is $m \times n$ and $B$ is $n \times p$, then $AB$ is $m \times p$.",
            r"Write the orders side by side: $(m \times n)(n \times p)$.",
            r"The two inner numbers must be equal. The two outer numbers give the order of $AB$.")),
        ("text", L(
            r"$(2 \times 3)(3 \times 4)$: defined, order $2 \times 4$.",
            r"$(3 \times 4)(2 \times 3)$: not defined, because $4 \neq 2$.",
            r"$(3 \times 1)(1 \times 3)$: defined, order $3 \times 3$.",
            r"$(1 \times 3)(3 \times 1)$: defined, order $1 \times 1$.")),
        ("predict", r"$A$ is $4 \times 2$ and $B$ is $2 \times 5$. How many entries does $AB$ have, and how many multiplications does each entry need? Check: $4 \times 5 = 20$ entries, and each one needs $2$ multiplications."),
        ("watch_for", r"Check the inner numbers before you start calculating. If they differ, the correct answer is 'the product is not defined'. Do not invent missing entries."),
    ])

C_DEFINITION = concept(
    name="The Definition of the Product AB",
    role="formalise", pages="51 to 52",
    objective="State the definition of the product of two matrices and write the formula for its general entry.",
    bloom="Remember",
    key_terms=["product of matrices", "general entry", "summation"],
    refs=["D: product of matrices"],
    videos=[V401],
    diagrams=[D_ROW_COLUMN],
    blocks=[
        ("definition", r"The product of two matrices $A$ and $B$ is defined if the number of columns of $A$ is equal to the number of rows of $B$. Let $A = [a_{ij}]$ be an $m \times n$ matrix and $B = [b_{jk}]$ be an $n \times p$ matrix. Then the product of $A$ and $B$ is the matrix $C$ of order $m \times p$. To get the $(i, k)$th element $c_{ik}$ of $C$, take the $i$th row of $A$ and the $k$th column of $B$, multiply them elementwise and take the sum of all these products."),
        ("formula", L(
            r"The $i$th row of $A$ is $\begin{bmatrix}a_{i1} & a_{i2} & \cdots & a_{in}\end{bmatrix}$.",
            r"The $k$th column of $B$ is $\begin{bmatrix}b_{1k}\\b_{2k}\\\vdots\\b_{nk}\end{bmatrix}$.",
            r"Then $c_{ik} = a_{i1}b_{1k} + a_{i2}b_{2k} + a_{i3}b_{3k} + \cdots + a_{in}b_{nk} = \sum_{j=1}^{n} a_{ij}b_{jk}$.",
            r"The matrix $C = [c_{ik}]_{m \times p}$ is the product $AB$.")),
        ("text", r"In plain words: to fill the place in row $i$, column $k$, walk along row $i$ of $A$ and down column $k$ of $B$ together. Multiply each pair you meet and add. The letter $j$ counts the steps of that walk, so it is summed away and does not appear in $c_{ik}$."),
        ("text", L(
            r"See it with $C = \begin{bmatrix}1 & -1 & 2\\0 & 3 & 4\end{bmatrix}$ and $D = \begin{bmatrix}2 & 7\\-1 & 1\\5 & -4\end{bmatrix}$. Here $C$ is just the name of the first factor.",
            r"$C$ is $2 \times 3$ and $D$ is $3 \times 2$, so $CD$ is defined and has order $2 \times 2$.")),
        ("text", L(
            r"Row $1$, column $1$: $(1)(2) + (-1)(-1) + (2)(5) = 13$",
            r"Row $1$, column $2$: $(1)(7) + (-1)(1) + (2)(-4) = -2$",
            r"Row $2$, column $1$: $(0)(2) + (3)(-1) + (4)(5) = 17$",
            r"Row $2$, column $2$: $(0)(7) + (3)(1) + (4)(-4) = -13$")),
        ("formula", r"$CD = \begin{bmatrix}13 & -2\\17 & -13\end{bmatrix}$"),
    ])

C_NOT_ENTRYWISE = concept(
    name="Row Times Column, Not Entry by Entry",
    role="apply", pages="51 to 52",
    objective="Compute every entry of a product from a row of the first factor and a column of the second.",
    bloom="Apply",
    key_terms=["row by column rule"],
    misconceptions=["MC6"],
    tool=T401,
    blocks=[
        ("watch_for", L(
            r"Matrices of the same order are added entry by entry. They are not multiplied that way.",
            r"Let $A = \begin{bmatrix}1 & 2\\3 & 4\end{bmatrix}$ and $B = \begin{bmatrix}5 & 6\\7 & 8\end{bmatrix}$. Multiplying matching entries would give $\begin{bmatrix}5 & 12\\21 & 32\end{bmatrix}$. This is not $AB$.",
            r"The product is $AB = \begin{bmatrix}19 & 22\\43 & 50\end{bmatrix}$. For instance, its first entry is $1(5) + 2(7) = 19$.")),
        ("teaching_example", L(
            r"Complete the product $PQ$ for $P = \begin{bmatrix}3 & -1\\2 & 0\end{bmatrix}$ and $Q = \begin{bmatrix}1 & 4\\-2 & 5\end{bmatrix}$.",
            r"Row $1$, column $1$: $3(1) + (-1)(-2) = 5$.",
            r"Row $1$, column $2$: $3(4) + (-1)(5) = 7$.",
            r"Row $2$, column $1$: your turn. $2(\ldots) + 0(\ldots) = \ldots$",
            r"Row $2$, column $2$: your turn. Write both products, then add.",
            r"Check only after you finish: $PQ = \begin{bmatrix}5 & 7\\2 & 8\end{bmatrix}$.")),
        ("note", r"A useful habit: before computing, write the order of the answer and draw that many empty places. Then fill one place at a time."),
    ])

C_BOTH_DEFINED = concept(
    name="When Are Both AB and BA Defined?",
    role="understand", pages="53",
    objective="State the condition for both AB and BA to exist and find their orders.",
    bloom="Understand",
    key_terms=["defined product", "square matrices of the same order"],
    refs=["Remark: when AB and BA are defined"],
    blocks=[
        ("remark", r"If $AB$ is defined, then $BA$ need not be defined. Take $A$ of order $2 \times 2$ and $B$ of order $2 \times 3$. Then $AB$ is defined. But $BA$ is not defined, because $B$ has $3$ columns while $A$ has only $2$ rows (and not $3$)."),
        ("property", r"If $A$ and $B$ are, respectively, $m \times n$ and $k \times l$ matrices, then both $AB$ and $BA$ are defined if and only if $n = k$ and $l = m$. In particular, if $A$ and $B$ are square matrices of the same order, then both $AB$ and $BA$ are defined."),
        ("proof", L(
            r"$AB$ is defined exactly when the columns of $A$ match the rows of $B$, that is $n = k$.",
            r"$BA$ is defined exactly when the columns of $B$ match the rows of $A$, that is $l = m$.",
            r"So both exist exactly when both conditions hold.",
            r"Then $B$ has order $n \times m$. Hence $AB$ is $m \times m$ and $BA$ is $n \times n$. Both are square, but their sizes differ unless $m = n$.")),
        ("predict", r"$A$ is $3 \times 2$. Which order must $B$ have so that both products exist? Check: only $2 \times 3$."),
        ("explore", r"""Now open the Matrix Multiplication Comparison Lab. Lock a prediction for the pair it shows, then change entries and orders of your own and hover a product entry to see which row and column made it."""),
    ])

C_NONCOMMUTE = concept(
    name="Matrix Multiplication Is Not Commutative",
    role="explore", pages="53 to 54",
    objective="Show by calculation that AB and BA need not be equal.",
    bloom="Analyse",
    key_terms=["non-commutativity", "diagonal matrices commute"],
    misconceptions=["MC4"],
    refs=["Non-commutativity"],
    videos=[V402],
    tool=T402,
    blocks=[
        ("explore", r"For numbers, $ab = ba$. Predict whether this holds for matrices. Then compute both products for $A = \begin{bmatrix}1 & 1\\0 & 1\end{bmatrix}$ and $B = \begin{bmatrix}1 & 0\\1 & 1\end{bmatrix}$."),
        ("text", r"You should get $AB = \begin{bmatrix}2 & 1\\1 & 1\end{bmatrix}$ but $BA = \begin{bmatrix}1 & 1\\1 & 2\end{bmatrix}$."),
        ("property", r"Matrix multiplication is not commutative: even if $AB$ and $BA$ are both defined, it is not necessary that $AB = BA$."),
        ("text", L(
            r"The two products can differ in two ways.",
            r"Their orders can differ. A $2 \times 3$ matrix $A$ and a $3 \times 2$ matrix $B$ give $AB$ of order $2 \times 2$ and $BA$ of order $3 \times 3$.",
            r"The orders can agree while the entries differ, as in the pair above.")),
        ("note", r"This does not mean that $AB \neq BA$ for every pair. For $A = \begin{bmatrix}1 & 0\\0 & 2\end{bmatrix}$ and $B = \begin{bmatrix}3 & 0\\0 & 4\end{bmatrix}$ we get $AB = BA = \begin{bmatrix}3 & 0\\0 & 8\end{bmatrix}$. Multiplication of diagonal matrices of the same order is commutative."),
        ("derivation", L(
            r"Why diagonal matrices commute. Let $A$ and $B$ be diagonal matrices of order $n$ and let $C = AB$.",
            r"In $c_{ik} = \sum_{j=1}^{n} a_{ij}b_{jk}$ a term can be non-zero only if $j = i$ (otherwise $a_{ij} = 0$) and $j = k$ (otherwise $b_{jk} = 0$).",
            r"So $c_{ik} = 0$ when $i \neq k$, and $c_{ii} = a_{ii}b_{ii}$.",
            r"In the same way the diagonal entries of $BA$ are $b_{ii}a_{ii}$. Numbers commute, so $AB = BA$.")),
        ("watch_for", r"Keep factors in their order. If $X = AB$, you may not write $X = BA$. To show that two matrices do not commute, one pair of unequal corresponding entries is enough. To show that they commute, every entry must agree."),
    ])

C_ZERO = concept(
    name="A Zero Product Without a Zero Factor",
    role="understand", pages="54",
    objective="Explain why a zero product of two matrices does not force one of them to be zero.",
    bloom="Understand",
    key_terms=["zero matrix", "zero product", "no cancellation"],
    misconceptions=["MC5"],
    refs=["Zero product of non-zero matrices"],
    blocks=[
        ("recall", r"For real numbers $a$ and $b$: if $ab = 0$, then $a = 0$ or $b = 0$. Much of equation solving rests on this fact."),
        ("explore", r"Take $A = \begin{bmatrix}1 & 1\\2 & 2\end{bmatrix}$ and $B = \begin{bmatrix}1 & -1\\-1 & 1\end{bmatrix}$. Neither is the zero matrix. Compute $AB$ before reading on."),
        ("text", r"$AB = \begin{bmatrix}1(1) + 1(-1) & 1(-1) + 1(1)\\2(1) + 2(-1) & 2(-1) + 2(1)\end{bmatrix} = \begin{bmatrix}0 & 0\\0 & 0\end{bmatrix} = O$"),
        ("property", r"If the product of two matrices is a zero matrix, it is not necessary that one of the matrices is a zero matrix."),
        ("text", r"Why can this happen? An entry of $AB$ is a sum of several products, and non-zero products can cancel each other. Now reverse the order: $BA = \begin{bmatrix}-1 & -1\\1 & 1\end{bmatrix}$, which is not zero."),
        ("watch_for", r"So you cannot cancel a matrix factor. Keep the same $A$ and take $C = \begin{bmatrix}2 & -1\\-1 & 2\end{bmatrix}$. Then $AC = A$ and also $AI = A$, yet $C \neq I$."),
        ("explore", r"""Now use the Matrix Multiplication Comparison Lab again: open its Explain tab and build zero products of your own in tiers 1 and 3."""),
    ])

C_ASSOC = concept(
    name="The Associative Law",
    role="formalise", pages="54 to 55",
    objective="Regroup a product of three matrices using the associative law and check the orders on both sides.",
    bloom="Apply",
    key_terms=["associative law"],
    refs=["P: multiplication laws"],
    videos=[V403],
    blocks=[
        ("explore", r"$A$ is $3 \times 3$, $B$ is $3 \times 2$ and $C$ is $2 \times 4$. Find the orders of $(AB)C$ and $A(BC)$ before reading on."),
        ("property", r"The associative law. For any three matrices $A$, $B$ and $C$, we have $(AB)C = A(BC)$, whenever both sides of the equality are defined. This chapter states the property without proof and verifies it by an example."),
        ("text", L(
            r"Check the orders. Let $A$ be $m \times n$, $B$ be $n \times p$ and $C$ be $p \times q$.",
            r"$(AB)C$ is $(m \times p)(p \times q)$, which gives $m \times q$.",
            r"$A(BC)$ is $(m \times n)(n \times q)$, which also gives $m \times q$.",
            r"In the question above both sides are $3 \times 4$.")),
        ("derivation", L(
            r"Extension, for the curious: why the entries agree.",
            r"The $(i, l)$ entry of $(AB)C$ is $\sum_{k=1}^{p} \left( \sum_{j=1}^{n} a_{ij}b_{jk} \right) c_{kl}$.",
            r"The $(i, l)$ entry of $A(BC)$ is $\sum_{j=1}^{n} a_{ij} \left( \sum_{k=1}^{p} b_{jk}c_{kl} \right)$.",
            r"Both are the sum of all the terms $a_{ij}b_{jk}c_{kl}$. Only the order of adding differs, and a finite sum of numbers can be added in any order.")),
        ("note", r"Brackets may move, letters may not. We can write $ABC$ without brackets. We cannot swap $A$ and $B$ inside it."),
        ("note", r"One more useful fact, not in this chapter's list of properties but easy to check: a number factor can move through a product, $(kA)B = A(kB) = k(AB)$, because $k$ multiplies every term of every entry."),
    ])

C_DISTRIB = concept(
    name="The Two Distributive Laws",
    role="derive", pages="54, 56",
    objective="Expand products of sums with the distributive laws while keeping each factor on its own side.",
    bloom="Apply",
    key_terms=["distributive law"],
    refs=["P: multiplication laws"],
    blocks=[
        ("property", L(
            r"The distributive law. For three matrices $A$, $B$ and $C$, whenever both sides of the equality are defined:",
            r"(i) $A(B + C) = AB + AC$",
            r"(ii) $(A + B)C = AC + BC$")),
        ("text", r"We need both statements because order matters. In (i) the common factor stays on the left. In (ii) it stays on the right."),
        ("teaching_example", L(
            r"Verify (i) for $A = \begin{bmatrix}1 & 2\\0 & 1\end{bmatrix}$, $B = \begin{bmatrix}1 & 0\\3 & 1\end{bmatrix}$, $C = \begin{bmatrix}0 & 1\\1 & 0\end{bmatrix}$.",
            r"Left side: $B + C = \begin{bmatrix}1 & 1\\4 & 1\end{bmatrix}$, so $A(B + C) = \begin{bmatrix}9 & 3\\4 & 1\end{bmatrix}$.",
            r"Right side: $AB = \begin{bmatrix}7 & 2\\3 & 1\end{bmatrix}$. Now find $AC$ yourself and add it to $AB$.",
            r"Check: $AC = \begin{bmatrix}2 & 1\\1 & 0\end{bmatrix}$ and $AB + AC$ matches the left side.")),
        ("derivation", L(
            r"A consequence for square matrices of the same order.",
            r"$(A + B)^2 = (A + B)(A + B)$",
            r"$= A(A + B) + B(A + B)$, by law (ii)",
            r"$= A^2 + AB + BA + B^2$, by law (i)",
            r"This equals $A^2 + 2AB + B^2$ exactly when $AB = BA$.",
            r"In the same way $(A + B)(A - B) = A^2 - AB + BA - B^2$.")),
        ("watch_for", r"$AB + CA$ cannot be written as $A(B + C)$, because $A$ stands on different sides. Also $(A + B)C$ is $AC + BC$, not $CA + CB$."),
    ])

C_IDENTITY = concept(
    name="The Identity Matrix and Powers of a Square Matrix",
    role="apply", pages="54, 56 to 57",
    objective="Evaluate powers of a square matrix and expressions that involve the identity matrix.",
    bloom="Apply",
    key_terms=["multiplicative identity", "powers of a matrix", "matrix polynomial"],
    refs=["P: multiplication laws"],
    blocks=[
        ("property", r"The existence of multiplicative identity. For every square matrix $A$, there exists an identity matrix of the same order such that $IA = AI = A$."),
        ("derivation", L(
            r"Why. In $I$, the entry in row $j$, column $k$ is $1$ when $j = k$ and $0$ otherwise.",
            r"The $(i, k)$ entry of $AI$ is the sum of $a_{ij}$ times the $(j, k)$ entry of $I$, over all $j$.",
            r"Only the term with $j = k$ survives, and it equals $a_{ik}$. So $AI = A$.",
            r"The same argument for $IA$ keeps only one term of column $k$ of $A$, so $IA = A$.")),
        ("text", r"Powers. For a square matrix $A$ we write $A^2 = AA$ and $A^3 = A A^2$. By the associative law, $A A^2 = A^2 A$. Only square matrices have powers, because $AA$ needs as many columns as rows."),
        ("note", r"In an expression such as $A^2 - 5A + 6I$ every term must be a matrix of the same order. The constant term is $6I$, never the bare number $6$."),
        ("watch_for", r"$A^2$ is not found by squaring each entry. For $A = \begin{bmatrix}2 & 1\\0 & 3\end{bmatrix}$ squaring entries gives $\begin{bmatrix}4 & 1\\0 & 9\end{bmatrix}$, but $A^2 = AA = \begin{bmatrix}4 & 5\\0 & 9\end{bmatrix}$."),
        ("teaching_example", L(
            r"Show that $A^2 - 5A + 6I = O$ for $A = \begin{bmatrix}2 & 1\\0 & 3\end{bmatrix}$.",
            r"$A^2 = \begin{bmatrix}4 & 5\\0 & 9\end{bmatrix}$, $5A = \begin{bmatrix}10 & 5\\0 & 15\end{bmatrix}$, $6I = \begin{bmatrix}6 & 0\\0 & 6\end{bmatrix}$.",
            r"Now complete the four entries of $A^2 - 5A + 6I$ yourself. Each should be $0$.",
            r"Since $I$ commutes with $A$, you may also factorise: $A^2 - 5A + 6I = (A - 2I)(A - 3I)$. Neither factor is $O$, yet the product is $O$.")),
    ])

C_MODEL = concept(
    name="Setting Up a Product from Real Data",
    role="apply", pages="50 to 51, 57",
    objective="Model a real situation with a matrix product and interpret each entry with its unit.",
    bloom="Create",
    key_terms=["modelling", "rate matrix", "units"],
    blocks=[
        ("text", L(
            r"A matrix product helps when each total is a sum of terms of the form quantity times rate. Set it up in three steps.",
            r"First decide what the rows of the answer stand for (people, cities, days).",
            r"Next list the items you are adding over.",
            r"Make these items the columns of the first matrix and the rows of the second, in the same order.")),
        ("formula", r"(people by items) times (items by rate lists) gives (people by rate lists). The shared label, items, is used up in the adding."),
        ("teaching_example", L(
            r"A stall sells $30$ samosas and $20$ cups of tea on Monday, and $45$ samosas and $15$ cups on Tuesday. A samosa costs ₹$12$ and a cup of tea ₹$10$.",
            r"Quantities (days by items): $Q = \begin{bmatrix}30 & 20\\45 & 15\end{bmatrix}$. Prices: $p = \begin{bmatrix}12\\10\end{bmatrix}$.",
            r"Monday: $30(12) + 20(10) = 560$.",
            r"Tuesday: complete it yourself.",
            r"Check: $Qp = \begin{bmatrix}560\\690\end{bmatrix}$, the money collected in rupees on each day.")),
        ("note", r"Unknown amounts can sit in a matrix too. If a total $T$ is split into two parts, write the parts as the row $\begin{bmatrix}x & T - x\end{bmatrix}$. Multiply by the column of rates and set the result equal to what is required. This gives one linear equation in $x$."),
        ("watch_for", r"Check units before the last line: rates in paise give totals in paise, so divide by $100$ to get rupees. Also check meaning: sometimes both $AB$ and $BA$ exist, but only one of them adds matching items."),
    ])

C_LOOK_BACK = concept(
    name="What to Carry Forward from Multiplication",
    role="reflect", pages="50 to 61",
    key_terms=["row by column rule", "non-commutativity", "identity matrix"],
    misconceptions=["MC4", "MC5", "MC6"],
    blocks=[
        ("summary", L(
            r"$AB$ is defined when the columns of $A$ equal the rows of $B$. If $A$ is $m \times n$ and $B$ is $n \times p$, then $AB$ is $m \times p$.",
            r"$c_{ik} = \sum_{j=1}^{n} a_{ij}b_{jk}$: row $i$ of $A$ with column $k$ of $B$.",
            r"$(AB)C = A(BC)$, $A(B + C) = AB + AC$, $(A + B)C = AC + BC$, whenever defined.",
            r"For a square matrix $A$ and the identity of the same order, $IA = AI = A$.",
            r"In general $AB \neq BA$, and $AB = O$ can happen with $A \neq O$ and $B \neq O$.")),
        ("watch_for", L(
            r"Wrong idea: $AB = BA$, as for numbers. Counter-example: $A = \begin{bmatrix}1 & 0\\0 & -1\end{bmatrix}$ and $B = \begin{bmatrix}0 & 1\\1 & 0\end{bmatrix}$ give $AB = -BA$, and $AB$ is not zero.",
            r"Wrong idea: if $AB = O$ then $A = O$ or $B = O$. Counter-example: $\begin{bmatrix}0 & -1\\0 & 2\end{bmatrix}\begin{bmatrix}3 & 5\\0 & 0\end{bmatrix} = \begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$.",
            r"Wrong idea: matrices are multiplied entry by entry. Counter-example: $\begin{bmatrix}1 & 1\\1 & 1\end{bmatrix}\begin{bmatrix}1 & 1\\1 & 1\end{bmatrix} = \begin{bmatrix}2 & 2\\2 & 2\end{bmatrix}$, not $\begin{bmatrix}1 & 1\\1 & 1\end{bmatrix}$.")),
        ("checklist", L(
            r"I can tell whether $AB$ and $BA$ are defined and give their orders.",
            r"I can compute a product row by column without slips of sign.",
            r"I can give an example where $AB \neq BA$ and one where $AB = O$ with non-zero factors.",
            r"I can use the associative, distributive and identity properties, including in matrix polynomials.",
            r"I can write a real situation as a matrix product and read the result with units.")),
    ])


# ---------------------------------------------------------------------------------------- solved examples
EG12 = q(
    qid="eg12", kind="example", page=52, level="easy",
    question=r"Find $AB$, if $A = \begin{bmatrix}6 & 9\\2 & 3\end{bmatrix}$ and $B = \begin{bmatrix}2 & 6 & 0\\7 & 9 & 8\end{bmatrix}$.",
    steps=[
        r"$A$ has $2$ columns, which equals the number of rows of $B$. Hence $AB$ is defined, of order $2 \times 3$.",
        r"$AB = \begin{bmatrix}6(2) + 9(7) & 6(6) + 9(9) & 6(0) + 9(8)\\2(2) + 3(7) & 2(6) + 3(9) & 2(0) + 3(8)\end{bmatrix}$",
        r"$= \begin{bmatrix}12 + 63 & 36 + 81 & 0 + 72\\4 + 21 & 12 + 27 & 0 + 24\end{bmatrix}$",
        r"$= \begin{bmatrix}75 & 117 & 72\\25 & 39 & 24\end{bmatrix}$",
    ],
    answer=r"$AB = \begin{bmatrix}75 & 117 & 72\\25 & 39 & 24\end{bmatrix}$",
    verify=["eq(M([[6,9],[2,3]])*M([[2,6,0],[7,9,8]]), M([[75,117,72],[25,39,24]]))"])

EG13 = q(
    qid="eg13", kind="example", page=53, level="medium",
    question=r"If $A = \begin{bmatrix}1 & -2 & 3\\-4 & 2 & 5\end{bmatrix}$ and $B = \begin{bmatrix}2 & 3\\4 & 5\\2 & 1\end{bmatrix}$, then find $AB$, $BA$. Show that $AB \neq BA$.",
    steps=[
        r"$A$ is a $2 \times 3$ matrix and $B$ is a $3 \times 2$ matrix. Hence $AB$ and $BA$ are both defined, of orders $2 \times 2$ and $3 \times 3$.",
        r"$AB = \begin{bmatrix}2 - 8 + 6 & 3 - 10 + 3\\-8 + 8 + 10 & -12 + 10 + 5\end{bmatrix} = \begin{bmatrix}0 & -4\\10 & 3\end{bmatrix}$",
        r"$BA = \begin{bmatrix}2 - 12 & -4 + 6 & 6 + 15\\4 - 20 & -8 + 10 & 12 + 25\\2 - 4 & -4 + 2 & 6 + 5\end{bmatrix} = \begin{bmatrix}-10 & 2 & 21\\-16 & 2 & 37\\-2 & -2 & 11\end{bmatrix}$",
        r"$AB$ and $BA$ have different orders, so they cannot be equal.",
    ],
    answer=r"$AB = \begin{bmatrix}0 & -4\\10 & 3\end{bmatrix}$, $BA = \begin{bmatrix}-10 & 2 & 21\\-16 & 2 & 37\\-2 & -2 & 11\end{bmatrix}$, so $AB \neq BA$",
    verify=["eq(M([[1,-2,3],[-4,2,5]])*M([[2,3],[4,5],[2,1]]), M([[0,-4],[10,3]]))",
            "eq(M([[2,3],[4,5],[2,1]])*M([[1,-2,3],[-4,2,5]]), M([[-10,2,21],[-16,2,37],[-2,-2,11]]))"])

EG14 = q(
    qid="eg14", kind="example", page=53, level="easy",
    question=r"If $A = \begin{bmatrix}1 & 0\\0 & -1\end{bmatrix}$ and $B = \begin{bmatrix}0 & 1\\1 & 0\end{bmatrix}$, then find $AB$ and $BA$. Is $AB = BA$?",
    steps=[
        r"Both matrices are square of order $2$, so $AB$ and $BA$ are both defined and are of order $2$.",
        r"$AB = \begin{bmatrix}1(0) + 0(1) & 1(1) + 0(0)\\0(0) + (-1)(1) & 0(1) + (-1)(0)\end{bmatrix} = \begin{bmatrix}0 & 1\\-1 & 0\end{bmatrix}$",
        r"$BA = \begin{bmatrix}0(1) + 1(0) & 0(0) + 1(-1)\\1(1) + 0(0) & 1(0) + 0(-1)\end{bmatrix} = \begin{bmatrix}0 & -1\\1 & 0\end{bmatrix}$",
        r"The orders agree but the entries do not. So even products of the same order may differ: matrix multiplication is not commutative.",
    ],
    answer=r"$AB = \begin{bmatrix}0 & 1\\-1 & 0\end{bmatrix}$ and $BA = \begin{bmatrix}0 & -1\\1 & 0\end{bmatrix}$, so $AB \neq BA$",
    verify=["eq(M([[1,0],[0,-1]])*M([[0,1],[1,0]]), M([[0,1],[-1,0]]))",
            "eq(M([[0,1],[1,0]])*M([[1,0],[0,-1]]), M([[0,-1],[1,0]]))",
            "M([[1,0],[0,-1]])*M([[0,1],[1,0]]) != M([[0,1],[1,0]])*M([[1,0],[0,-1]])"])

EG15 = q(
    qid="eg15", kind="example", page=54, level="easy",
    question=r"Find $AB$, if $A = \begin{bmatrix}0 & -1\\0 & 2\end{bmatrix}$ and $B = \begin{bmatrix}3 & 5\\0 & 0\end{bmatrix}$.",
    steps=[
        r"$AB = \begin{bmatrix}0(3) + (-1)(0) & 0(5) + (-1)(0)\\0(3) + 2(0) & 0(5) + 2(0)\end{bmatrix}$",
        r"$= \begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$",
        r"Neither $A$ nor $B$ is a zero matrix. So when a product of two matrices is a zero matrix, it is not necessary that one of them is a zero matrix.",
    ],
    answer=r"$AB = \begin{bmatrix}0 & 0\\0 & 0\end{bmatrix} = O$",
    verify=["eq(M([[0,-1],[0,2]])*M([[3,5],[0,0]]), zeros(2,2))"])

EG16 = q(
    qid="eg16", kind="example", page=54, level="medium",
    question=r"If $A = \begin{bmatrix}1 & 1 & -1\\2 & 0 & 3\\3 & -1 & 2\end{bmatrix}$, $B = \begin{bmatrix}1 & 3\\0 & 2\\-1 & 4\end{bmatrix}$ and $C = \begin{bmatrix}1 & 2 & 3 & -4\\2 & 0 & -2 & 1\end{bmatrix}$, find $A(BC)$, $(AB)C$ and show that $(AB)C = A(BC)$.",
    steps=[
        r"$AB = \begin{bmatrix}1 + 0 + 1 & 3 + 2 - 4\\2 + 0 - 3 & 6 + 0 + 12\\3 + 0 - 2 & 9 - 2 + 8\end{bmatrix} = \begin{bmatrix}2 & 1\\-1 & 18\\1 & 15\end{bmatrix}$",
        r"$(AB)C = \begin{bmatrix}2 + 2 & 4 + 0 & 6 - 2 & -8 + 1\\-1 + 36 & -2 + 0 & -3 - 36 & 4 + 18\\1 + 30 & 2 + 0 & 3 - 30 & -4 + 15\end{bmatrix} = \begin{bmatrix}4 & 4 & 4 & -7\\35 & -2 & -39 & 22\\31 & 2 & -27 & 11\end{bmatrix}$",
        r"$BC = \begin{bmatrix}1 + 6 & 2 + 0 & 3 - 6 & -4 + 3\\0 + 4 & 0 + 0 & 0 - 4 & 0 + 2\\-1 + 8 & -2 + 0 & -3 - 8 & 4 + 4\end{bmatrix} = \begin{bmatrix}7 & 2 & -3 & -1\\4 & 0 & -4 & 2\\7 & -2 & -11 & 8\end{bmatrix}$",
        r"$A(BC) = \begin{bmatrix}7 + 4 - 7 & 2 + 0 + 2 & -3 - 4 + 11 & -1 + 2 - 8\\14 + 0 + 21 & 4 + 0 - 6 & -6 + 0 - 33 & -2 + 0 + 24\\21 - 4 + 14 & 6 + 0 - 4 & -9 + 4 - 22 & -3 - 2 + 16\end{bmatrix}$",
        r"$A(BC) = \begin{bmatrix}4 & 4 & 4 & -7\\35 & -2 & -39 & 22\\31 & 2 & -27 & 11\end{bmatrix}$, the same matrix as $(AB)C$.",
    ],
    answer=r"$(AB)C = A(BC) = \begin{bmatrix}4 & 4 & 4 & -7\\35 & -2 & -39 & 22\\31 & 2 & -27 & 11\end{bmatrix}$",
    verify=["eq(M([[1,1,-1],[2,0,3],[3,-1,2]])*M([[1,3],[0,2],[-1,4]]), M([[2,1],[-1,18],[1,15]]))",
            "eq(M([[1,3],[0,2],[-1,4]])*M([[1,2,3,-4],[2,0,-2,1]]), M([[7,2,-3,-1],[4,0,-4,2],[7,-2,-11,8]]))",
            "eq((M([[1,1,-1],[2,0,3],[3,-1,2]])*M([[1,3],[0,2],[-1,4]]))*M([[1,2,3,-4],[2,0,-2,1]]), M([[4,4,4,-7],[35,-2,-39,22],[31,2,-27,11]]))",
            "eq(M([[1,1,-1],[2,0,3],[3,-1,2]])*(M([[1,3],[0,2],[-1,4]])*M([[1,2,3,-4],[2,0,-2,1]])), M([[4,4,4,-7],[35,-2,-39,22],[31,2,-27,11]]))"])

EG17 = q(
    qid="eg17", kind="example", page=56, level="medium",
    question=r"If $A = \begin{bmatrix}0 & 6 & 7\\-6 & 0 & 8\\7 & -8 & 0\end{bmatrix}$, $B = \begin{bmatrix}0 & 1 & 1\\1 & 0 & 2\\1 & 2 & 0\end{bmatrix}$, $C = \begin{bmatrix}2\\-2\\3\end{bmatrix}$. Calculate $AC$, $BC$ and $(A + B)C$. Also, verify that $(A + B)C = AC + BC$.",
    steps=[
        r"$A + B = \begin{bmatrix}0 & 7 & 8\\-5 & 0 & 10\\8 & -6 & 0\end{bmatrix}$",
        r"$(A + B)C = \begin{bmatrix}0 - 14 + 24\\-10 + 0 + 30\\16 + 12 + 0\end{bmatrix} = \begin{bmatrix}10\\20\\28\end{bmatrix}$",
        r"$AC = \begin{bmatrix}0 - 12 + 21\\-12 + 0 + 24\\14 + 16 + 0\end{bmatrix} = \begin{bmatrix}9\\12\\30\end{bmatrix}$",
        r"$BC = \begin{bmatrix}0 - 2 + 3\\2 + 0 + 6\\2 - 4 + 0\end{bmatrix} = \begin{bmatrix}1\\8\\-2\end{bmatrix}$",
        r"$AC + BC = \begin{bmatrix}9\\12\\30\end{bmatrix} + \begin{bmatrix}1\\8\\-2\end{bmatrix} = \begin{bmatrix}10\\20\\28\end{bmatrix}$, which equals $(A + B)C$.",
    ],
    answer=r"$AC = \begin{bmatrix}9\\12\\30\end{bmatrix}$, $BC = \begin{bmatrix}1\\8\\-2\end{bmatrix}$, $(A + B)C = \begin{bmatrix}10\\20\\28\end{bmatrix} = AC + BC$",
    verify=["eq(M([[0,6,7],[-6,0,8],[7,-8,0]])*M([2,-2,3]), M([9,12,30]))",
            "eq(M([[0,1,1],[1,0,2],[1,2,0]])*M([2,-2,3]), M([1,8,-2]))",
            "eq((M([[0,6,7],[-6,0,8],[7,-8,0]]) + M([[0,1,1],[1,0,2],[1,2,0]]))*M([2,-2,3]), M([10,20,28]))",
            "eq(M([9,12,30]) + M([1,8,-2]), M([10,20,28]))"])

EG18 = q(
    qid="eg18", kind="example", page=56, level="medium",
    question=r"If $A = \begin{bmatrix}1 & 2 & 3\\3 & -2 & 1\\4 & 2 & 1\end{bmatrix}$, then show that $A^3 - 23A - 40I = O$.",
    steps=[
        r"$A^2 = A A = \begin{bmatrix}19 & 4 & 8\\1 & 12 & 8\\14 & 6 & 15\end{bmatrix}$",
        r"$A^3 = A A^2 = \begin{bmatrix}1 & 2 & 3\\3 & -2 & 1\\4 & 2 & 1\end{bmatrix}\begin{bmatrix}19 & 4 & 8\\1 & 12 & 8\\14 & 6 & 15\end{bmatrix} = \begin{bmatrix}63 & 46 & 69\\69 & -6 & 23\\92 & 46 & 63\end{bmatrix}$",
        r"$-23A = \begin{bmatrix}-23 & -46 & -69\\-69 & 46 & -23\\-92 & -46 & -23\end{bmatrix}$ and $-40I = \begin{bmatrix}-40 & 0 & 0\\0 & -40 & 0\\0 & 0 & -40\end{bmatrix}$",
        r"$A^3 - 23A - 40I = \begin{bmatrix}63 - 23 - 40 & 46 - 46 + 0 & 69 - 69 + 0\\69 - 69 + 0 & -6 + 46 - 40 & 23 - 23 + 0\\92 - 92 + 0 & 46 - 46 + 0 & 63 - 23 - 40\end{bmatrix}$",
        r"Every entry is $0$, so $A^3 - 23A - 40I = O$.",
    ],
    answer=r"$A^3 - 23A - 40I = O$",
    verify=["eq(M([[1,2,3],[3,-2,1],[4,2,1]])**2, M([[19,4,8],[1,12,8],[14,6,15]]))",
            "eq(M([[1,2,3],[3,-2,1],[4,2,1]])**3, M([[63,46,69],[69,-6,23],[92,46,63]]))",
            "eq(M([[1,2,3],[3,-2,1],[4,2,1]])**3 - 23*M([[1,2,3],[3,-2,1],[4,2,1]]) - 40*eye(3), zeros(3,3))"])

EG19 = q(
    qid="eg19", kind="example", page=57, level="medium", competency=True,
    question=L(
        r"In a legislative assembly election, a political group hired a public relations firm to promote its candidate in three ways: telephone, house calls, and letters. The cost per contact (in paise) is given in matrix $A$ as",
        r"$A = \begin{bmatrix}40\\100\\50\end{bmatrix}$ (rows in order: Telephone, Housecall, Letter).",
        r"The number of contacts of each type made in two cities $X$ and $Y$ is given by",
        r"$B = \begin{bmatrix}1000 & 500 & 5000\\3000 & 1000 & 10000\end{bmatrix}$ (columns in order: Telephone, Housecall, Letter; rows in order: $X$, $Y$).",
        r"Find the total amount spent by the group in the two cities $X$ and $Y$."),
    steps=[
        r"$B$ is $2 \times 3$ (cities by type of contact) and $A$ is $3 \times 1$ (type of contact by cost), so $BA$ is defined and is $2 \times 1$ (cities by total cost).",
        r"$BA = \begin{bmatrix}40000 + 50000 + 250000\\120000 + 100000 + 500000\end{bmatrix}$, first row for $X$, second for $Y$.",
        r"$BA = \begin{bmatrix}340000\\720000\end{bmatrix}$ (in paise).",
        r"Since $100$ paise make one rupee, the amounts are ₹$3400$ for $X$ and ₹$7200$ for $Y$.",
    ],
    answer=r"₹$3400$ in city $X$ and ₹$7200$ in city $Y$",
    verify=["eq(M([[1000,500,5000],[3000,1000,10000]])*M([40,100,50]), M([340000,720000]))",
            "eq(R(340000,100), 3400)", "eq(R(720000,100), 7200)"])


# ---------------------------------------------------------------------------------------- Exercise 3.2
Q1 = q(
    qid="ex3.2.q1", kind="exercise", page=58, level="easy", assign="c",
    question=L(
        r"Let $A = \begin{bmatrix}2 & 4\\3 & 2\end{bmatrix}$, $B = \begin{bmatrix}1 & 3\\-2 & 5\end{bmatrix}$, $C = \begin{bmatrix}-2 & 5\\3 & 4\end{bmatrix}$.",
        r"Find each of the following:",
        r"(i) $A + B$",
        r"(ii) $A - B$",
        r"(iii) $3A - C$",
        r"(iv) $AB$",
        r"(v) $BA$"),
    steps=[
        r"(i) $A + B = \begin{bmatrix}2 + 1 & 4 + 3\\3 - 2 & 2 + 5\end{bmatrix} = \begin{bmatrix}3 & 7\\1 & 7\end{bmatrix}$",
        r"(ii) $A - B = \begin{bmatrix}2 - 1 & 4 - 3\\3 - (-2) & 2 - 5\end{bmatrix} = \begin{bmatrix}1 & 1\\5 & -3\end{bmatrix}$",
        r"(iii) $3A - C = \begin{bmatrix}6 - (-2) & 12 - 5\\9 - 3 & 6 - 4\end{bmatrix} = \begin{bmatrix}8 & 7\\6 & 2\end{bmatrix}$",
        r"(iv) $AB = \begin{bmatrix}2(1) + 4(-2) & 2(3) + 4(5)\\3(1) + 2(-2) & 3(3) + 2(5)\end{bmatrix} = \begin{bmatrix}-6 & 26\\-1 & 19\end{bmatrix}$",
        r"(v) $BA = \begin{bmatrix}1(2) + 3(3) & 1(4) + 3(2)\\-2(2) + 5(3) & -2(4) + 5(2)\end{bmatrix} = \begin{bmatrix}11 & 10\\11 & 2\end{bmatrix}$",
    ],
    answer=r"(i) $\begin{bmatrix}3 & 7\\1 & 7\end{bmatrix}$ (ii) $\begin{bmatrix}1 & 1\\5 & -3\end{bmatrix}$ (iii) $\begin{bmatrix}8 & 7\\6 & 2\end{bmatrix}$ (iv) $\begin{bmatrix}-6 & 26\\-1 & 19\end{bmatrix}$ (v) $\begin{bmatrix}11 & 10\\11 & 2\end{bmatrix}$",
    verify=["eq(M([[2,4],[3,2]]) + M([[1,3],[-2,5]]), M([[3,7],[1,7]]))",
            "eq(M([[2,4],[3,2]]) - M([[1,3],[-2,5]]), M([[1,1],[5,-3]]))",
            "eq(3*M([[2,4],[3,2]]) - M([[-2,5],[3,4]]), M([[8,7],[6,2]]))",
            "eq(M([[2,4],[3,2]])*M([[1,3],[-2,5]]), M([[-6,26],[-1,19]]))",
            "eq(M([[1,3],[-2,5]])*M([[2,4],[3,2]]), M([[11,10],[11,2]]))"])

Q3 = q(
    qid="ex3.2.q3", kind="exercise", page=58, level="medium", assign="b",
    question=L(
        r"Compute the indicated products.",
        r"(i) $\begin{bmatrix}a & b\\-b & a\end{bmatrix}\begin{bmatrix}a & -b\\b & a\end{bmatrix}$",
        r"(ii) $\begin{bmatrix}1\\2\\3\end{bmatrix}\begin{bmatrix}2 & 3 & 4\end{bmatrix}$",
        r"(iii) $\begin{bmatrix}1 & -2\\2 & 3\end{bmatrix}\begin{bmatrix}1 & 2 & 3\\2 & 3 & 1\end{bmatrix}$",
        r"(iv) $\begin{bmatrix}2 & 3 & 4\\3 & 4 & 5\\4 & 5 & 6\end{bmatrix}\begin{bmatrix}1 & -3 & 5\\0 & 2 & 4\\3 & 0 & 5\end{bmatrix}$",
        r"(v) $\begin{bmatrix}2 & 1\\3 & 2\\-1 & 1\end{bmatrix}\begin{bmatrix}1 & 0 & 1\\-1 & 2 & 1\end{bmatrix}$",
        r"(vi) $\begin{bmatrix}3 & -1 & 3\\-1 & 0 & 2\end{bmatrix}\begin{bmatrix}2 & -3\\1 & 0\\3 & 1\end{bmatrix}$"),
    hints=[
        "Write the two orders side by side for each part and decide the order of the answer before computing.",
        "For the entry in row i, column k, use only row i of the first matrix and column k of the second.",
        "In part (ii) the first matrix has three rows of one entry each, and the second has three columns of one entry each.",
    ],
    steps=[
        r"(i) Order $2 \times 2$: $\begin{bmatrix}a^2 + b^2 & -ab + ab\\-ab + ab & b^2 + a^2\end{bmatrix} = \begin{bmatrix}a^2 + b^2 & 0\\0 & a^2 + b^2\end{bmatrix}$",
        r"(ii) Order $3 \times 3$: $\begin{bmatrix}2 & 3 & 4\\4 & 6 & 8\\6 & 9 & 12\end{bmatrix}$",
        r"(iii) Order $2 \times 3$: $\begin{bmatrix}1 - 4 & 2 - 6 & 3 - 2\\2 + 6 & 4 + 9 & 6 + 3\end{bmatrix} = \begin{bmatrix}-3 & -4 & 1\\8 & 13 & 9\end{bmatrix}$",
        r"(iv) Order $3 \times 3$: $\begin{bmatrix}2 + 0 + 12 & -6 + 6 + 0 & 10 + 12 + 20\\3 + 0 + 15 & -9 + 8 + 0 & 15 + 16 + 25\\4 + 0 + 18 & -12 + 10 + 0 & 20 + 20 + 30\end{bmatrix} = \begin{bmatrix}14 & 0 & 42\\18 & -1 & 56\\22 & -2 & 70\end{bmatrix}$",
        r"(v) Order $3 \times 3$: $\begin{bmatrix}2 - 1 & 0 + 2 & 2 + 1\\3 - 2 & 0 + 4 & 3 + 2\\-1 - 1 & 0 + 2 & -1 + 1\end{bmatrix} = \begin{bmatrix}1 & 2 & 3\\1 & 4 & 5\\-2 & 2 & 0\end{bmatrix}$",
        r"(vi) Order $2 \times 2$: $\begin{bmatrix}6 - 1 + 9 & -9 + 0 + 3\\-2 + 0 + 6 & 3 + 0 + 2\end{bmatrix} = \begin{bmatrix}14 & -6\\4 & 5\end{bmatrix}$",
    ],
    answer=r"(i) $\begin{bmatrix}a^2 + b^2 & 0\\0 & a^2 + b^2\end{bmatrix}$ (ii) $\begin{bmatrix}2 & 3 & 4\\4 & 6 & 8\\6 & 9 & 12\end{bmatrix}$ (iii) $\begin{bmatrix}-3 & -4 & 1\\8 & 13 & 9\end{bmatrix}$ (iv) $\begin{bmatrix}14 & 0 & 42\\18 & -1 & 56\\22 & -2 & 70\end{bmatrix}$ (v) $\begin{bmatrix}1 & 2 & 3\\1 & 4 & 5\\-2 & 2 & 0\end{bmatrix}$ (vi) $\begin{bmatrix}14 & -6\\4 & 5\end{bmatrix}$",
    errors=[
        (r"Part (ii) answered as the single number $20$",
         r"That is the product in the other order. A $3 \times 1$ matrix times a $1 \times 3$ matrix is $3 \times 3$."),
        (r"Part (i) answered as $\begin{bmatrix}a^2 & -b^2\\-b^2 & a^2\end{bmatrix}$",
         "Entries were multiplied position by position. Each entry needs a whole row and a whole column."),
        (r"Part (iii) given as a $2 \times 2$ matrix",
         r"The order is rows of the first by columns of the second, here $2 \times 3$."),
    ],
    verify=["eq(M([[a,b],[-b,a]])*M([[a,-b],[b,a]]), M([[a**2+b**2,0],[0,a**2+b**2]]))",
            "eq(M([1,2,3])*M([[2,3,4]]), M([[2,3,4],[4,6,8],[6,9,12]]))",
            "eq(M([[1,-2],[2,3]])*M([[1,2,3],[2,3,1]]), M([[-3,-4,1],[8,13,9]]))",
            "eq(M([[2,3,4],[3,4,5],[4,5,6]])*M([[1,-3,5],[0,2,4],[3,0,5]]), M([[14,0,42],[18,-1,56],[22,-2,70]]))",
            "eq(M([[2,1],[3,2],[-1,1]])*M([[1,0,1],[-1,2,1]]), M([[1,2,3],[1,4,5],[-2,2,0]]))",
            "eq(M([[3,-1,3],[-1,0,2]])*M([[2,-3],[1,0],[3,1]]), M([[14,-6],[4,5]]))"])

Q13 = q(
    qid="ex3.2.q13", kind="exercise", page=60, level="medium", assign="b",
    question=r"If $F(x) = \begin{bmatrix}\cos x & -\sin x & 0\\\sin x & \cos x & 0\\0 & 0 & 1\end{bmatrix}$, show that $F(x)F(y) = F(x + y)$.",
    hints=[
        r"Write $F(y)$ by replacing $x$ with $y$, then write the product with $F(x)$ on the left.",
        "Compute all nine entries. Many of them are zero because of the third row and third column.",
        "Look for the compound angle formulae of cosine and sine in the entries that remain.",
    ],
    steps=[
        r"$F(x)F(y) = \begin{bmatrix}\cos x & -\sin x & 0\\\sin x & \cos x & 0\\0 & 0 & 1\end{bmatrix}\begin{bmatrix}\cos y & -\sin y & 0\\\sin y & \cos y & 0\\0 & 0 & 1\end{bmatrix}$",
        r"$= \begin{bmatrix}\cos x\cos y - \sin x\sin y & -\cos x\sin y - \sin x\cos y & 0\\\sin x\cos y + \cos x\sin y & -\sin x\sin y + \cos x\cos y & 0\\0 & 0 & 1\end{bmatrix}$",
        r"Use $\cos(x + y) = \cos x\cos y - \sin x\sin y$ and $\sin(x + y) = \sin x\cos y + \cos x\sin y$.",
        r"$F(x)F(y) = \begin{bmatrix}\cos(x + y) & -\sin(x + y) & 0\\\sin(x + y) & \cos(x + y) & 0\\0 & 0 & 1\end{bmatrix} = F(x + y)$",
    ],
    answer=r"$F(x)F(y) = F(x + y)$",
    errors=[
        (r"Writing $\cos x\cos y$ as the whole $(1, 1)$ entry",
         "The product is not entry by entry. The first row and first column give three terms, one of which is the product of the two sines with a minus sign."),
        (r"Replacing $\cos x\cos y - \sin x\sin y$ by $\cos(x - y)$",
         r"With a minus sign between the two terms it is $\cos(x + y)$."),
    ],
    verify=["(lambda F: eq(F(x)*F(y), F(x + y)))(lambda w_: M([[cos(w_), -sin(w_), 0], [sin(w_), cos(w_), 0], [0, 0, 1]]))"])

Q14 = q(
    qid="ex3.2.q14", kind="exercise", page=60, level="medium", assign="c",
    question=L(
        r"Show that",
        r"(i) $\begin{bmatrix}5 & -1\\6 & 7\end{bmatrix}\begin{bmatrix}2 & 1\\3 & 4\end{bmatrix} \neq \begin{bmatrix}2 & 1\\3 & 4\end{bmatrix}\begin{bmatrix}5 & -1\\6 & 7\end{bmatrix}$",
        r"(ii) $\begin{bmatrix}1 & 2 & 3\\0 & 1 & 0\\1 & 1 & 0\end{bmatrix}\begin{bmatrix}-1 & 1 & 0\\0 & -1 & 1\\2 & 3 & 4\end{bmatrix} \neq \begin{bmatrix}-1 & 1 & 0\\0 & -1 & 1\\2 & 3 & 4\end{bmatrix}\begin{bmatrix}1 & 2 & 3\\0 & 1 & 0\\1 & 1 & 0\end{bmatrix}$"),
    steps=[
        r"(i) Left side: $\begin{bmatrix}10 - 3 & 5 - 4\\12 + 21 & 6 + 28\end{bmatrix} = \begin{bmatrix}7 & 1\\33 & 34\end{bmatrix}$",
        r"(i) Right side: $\begin{bmatrix}10 + 6 & -2 + 7\\15 + 24 & -3 + 28\end{bmatrix} = \begin{bmatrix}16 & 5\\39 & 25\end{bmatrix}$. The two matrices differ, so the sides are unequal.",
        r"(ii) Left side: $\begin{bmatrix}5 & 8 & 14\\0 & -1 & 1\\-1 & 0 & 1\end{bmatrix}$",
        r"(ii) Right side: $\begin{bmatrix}-1 & -1 & -3\\1 & 0 & 0\\6 & 11 & 6\end{bmatrix}$. The two matrices differ, so the sides are unequal.",
    ],
    answer=r"In both parts the two products are different matrices: (i) $\begin{bmatrix}7 & 1\\33 & 34\end{bmatrix} \neq \begin{bmatrix}16 & 5\\39 & 25\end{bmatrix}$ (ii) $\begin{bmatrix}5 & 8 & 14\\0 & -1 & 1\\-1 & 0 & 1\end{bmatrix} \neq \begin{bmatrix}-1 & -1 & -3\\1 & 0 & 0\\6 & 11 & 6\end{bmatrix}$",
    verify=["eq(M([[5,-1],[6,7]])*M([[2,1],[3,4]]), M([[7,1],[33,34]]))",
            "eq(M([[2,1],[3,4]])*M([[5,-1],[6,7]]), M([[16,5],[39,25]]))",
            "eq(M([[1,2,3],[0,1,0],[1,1,0]])*M([[-1,1,0],[0,-1,1],[2,3,4]]), M([[5,8,14],[0,-1,1],[-1,0,1]]))",
            "eq(M([[-1,1,0],[0,-1,1],[2,3,4]])*M([[1,2,3],[0,1,0],[1,1,0]]), M([[-1,-1,-3],[1,0,0],[6,11,6]]))",
            "M([[7,1],[33,34]]) != M([[16,5],[39,25]])",
            "M([[5,8,14],[0,-1,1],[-1,0,1]]) != M([[-1,-1,-3],[1,0,0],[6,11,6]])"])

Q15 = q(
    qid="ex3.2.q15", kind="exercise", page=60, level="medium", assign="b",
    question=r"Find $A^2 - 5A + 6I$, if $A = \begin{bmatrix}2 & 0 & 1\\2 & 1 & 3\\1 & -1 & 0\end{bmatrix}$.",
    hints=[
        r"First compute $A^2 = AA$ using rows and columns.",
        r"Here $I$ is the identity matrix of order $3$, so $6I$ changes only the diagonal entries.",
        "Combine the three matrices entry by entry, taking care with the minus sign before the second one.",
    ],
    steps=[
        r"$A^2 = \begin{bmatrix}4 + 0 + 1 & 0 + 0 - 1 & 2 + 0 + 0\\4 + 2 + 3 & 0 + 1 - 3 & 2 + 3 + 0\\2 - 2 + 0 & 0 - 1 + 0 & 1 - 3 + 0\end{bmatrix} = \begin{bmatrix}5 & -1 & 2\\9 & -2 & 5\\0 & -1 & -2\end{bmatrix}$",
        r"$5A = \begin{bmatrix}10 & 0 & 5\\10 & 5 & 15\\5 & -5 & 0\end{bmatrix}$ and $6I = \begin{bmatrix}6 & 0 & 0\\0 & 6 & 0\\0 & 0 & 6\end{bmatrix}$",
        r"$A^2 - 5A + 6I = \begin{bmatrix}5 - 10 + 6 & -1 - 0 + 0 & 2 - 5 + 0\\9 - 10 + 0 & -2 - 5 + 6 & 5 - 15 + 0\\0 - 5 + 0 & -1 + 5 + 0 & -2 - 0 + 6\end{bmatrix}$",
        r"$= \begin{bmatrix}1 & -1 & -3\\-1 & -1 & -10\\-5 & 4 & 4\end{bmatrix}$",
    ],
    answer=r"$A^2 - 5A + 6I = \begin{bmatrix}1 & -1 & -3\\-1 & -1 & -10\\-5 & 4 & 4\end{bmatrix}$",
    errors=[
        (r"Adding $6$ to every entry",
         r"$6I$ has $6$ only on the diagonal and $0$ elsewhere."),
        (r"Using $\begin{bmatrix}4 & 0 & 1\\4 & 1 & 9\\1 & 1 & 0\end{bmatrix}$ as $A^2$",
         r"That squares each entry. $A^2$ is the matrix product $AA$."),
    ],
    verify=["eq(M([[2,0,1],[2,1,3],[1,-1,0]])**2, M([[5,-1,2],[9,-2,5],[0,-1,-2]]))",
            "eq(M([[2,0,1],[2,1,3],[1,-1,0]])**2 - 5*M([[2,0,1],[2,1,3],[1,-1,0]]) + 6*eye(3), M([[1,-1,-3],[-1,-1,-10],[-5,4,4]]))"])

Q16 = q(
    qid="ex3.2.q16", kind="exercise", page=60, level="hard", assign="c",
    question=r"If $A = \begin{bmatrix}1 & 0 & 2\\0 & 2 & 1\\2 & 0 & 3\end{bmatrix}$, prove that $A^3 - 6A^2 + 7A + 2I = 0$.",
    steps=[
        r"Here $0$ on the right stands for the zero matrix $O$ of order $3$.",
        r"$A^2 = \begin{bmatrix}5 & 0 & 8\\2 & 4 & 5\\8 & 0 & 13\end{bmatrix}$",
        r"$A^3 = A^2 A = \begin{bmatrix}21 & 0 & 34\\12 & 8 & 23\\34 & 0 & 55\end{bmatrix}$",
        r"$6A^2 = \begin{bmatrix}30 & 0 & 48\\12 & 24 & 30\\48 & 0 & 78\end{bmatrix}$, so $A^3 - 6A^2 = \begin{bmatrix}-9 & 0 & -14\\0 & -16 & -7\\-14 & 0 & -23\end{bmatrix}$",
        r"$7A + 2I = \begin{bmatrix}9 & 0 & 14\\0 & 16 & 7\\14 & 0 & 23\end{bmatrix}$",
        r"Adding the last two results gives the zero matrix, so $A^3 - 6A^2 + 7A + 2I = O$.",
    ],
    answer=r"$A^3 - 6A^2 + 7A + 2I = O$",
    verify=["eq(M([[1,0,2],[0,2,1],[2,0,3]])**2, M([[5,0,8],[2,4,5],[8,0,13]]))",
            "eq(M([[1,0,2],[0,2,1],[2,0,3]])**3, M([[21,0,34],[12,8,23],[34,0,55]]))",
            "eq(M([[1,0,2],[0,2,1],[2,0,3]])**3 - 6*M([[1,0,2],[0,2,1],[2,0,3]])**2 + 7*M([[1,0,2],[0,2,1],[2,0,3]]) + 2*eye(3), zeros(3,3))"])

Q17 = q(
    qid="ex3.2.q17", kind="exercise", page=60, level="medium", assign="b",
    question=r"If $A = \begin{bmatrix}3 & -2\\4 & -2\end{bmatrix}$ and $I = \begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$, find $k$ so that $A^2 = kA - 2I$.",
    hints=[
        r"Work out $A^2$ and $kA - 2I$ separately.",
        "Two matrices are equal when their corresponding entries are equal.",
        r"Pick one entry to find $k$, then check that the same $k$ works in all four.",
    ],
    steps=[
        r"$A^2 = \begin{bmatrix}9 - 8 & -6 + 4\\12 - 8 & -8 + 4\end{bmatrix} = \begin{bmatrix}1 & -2\\4 & -4\end{bmatrix}$",
        r"$kA - 2I = \begin{bmatrix}3k - 2 & -2k\\4k & -2k - 2\end{bmatrix}$",
        r"Equating corresponding entries: $3k - 2 = 1$, $-2k = -2$, $4k = 4$, $-2k - 2 = -4$.",
        r"Each of the four equations gives $k = 1$.",
    ],
    answer=r"$k = 1$",
    errors=[
        (r"Writing $kA - 2I$ with $-2$ subtracted from every entry",
         r"$2I$ has zeros off the diagonal, so only the diagonal entries change."),
        (r"Finding $A^2 = \begin{bmatrix}9 & 4\\16 & 4\end{bmatrix}$",
         r"These are the squares of the entries. Compute the product $AA$ row by column."),
    ],
    verify=["eq(M([[3,-2],[4,-2]])**2, M([[1,-2],[4,-4]]))",
            "eq(M([[3,-2],[4,-2]])**2, 1*M([[3,-2],[4,-2]]) - 2*eye(2))",
            "solve(list(M([[3,-2],[4,-2]])**2 - k*M([[3,-2],[4,-2]]) + 2*eye(2)), k) == {k: 1}"])

Q18 = q(
    qid="ex3.2.q18", kind="exercise", page=60, level="hard", assign="a", video=V404,
    question=L(
        r"If $A = \begin{bmatrix}0 & -\tan\left(\frac{\alpha}{2}\right)\\\tan\left(\frac{\alpha}{2}\right) & 0\end{bmatrix}$ and $I$ is the identity matrix of order $2$, show that",
        r"$I + A = (I - A)\begin{bmatrix}\cos \alpha & -\sin \alpha\\\sin \alpha & \cos \alpha\end{bmatrix}$"),
    steps=[
        r"Put $t = \tan\left(\frac{\alpha}{2}\right)$ (defined when $\alpha$ is not an odd multiple of $\pi$). Then $I + A = \begin{bmatrix}1 & -t\\t & 1\end{bmatrix}$ and $I - A = \begin{bmatrix}1 & t\\-t & 1\end{bmatrix}$.",
        r"Also $\cos \alpha = \frac{1 - t^2}{1 + t^2}$ and $\sin \alpha = \frac{2t}{1 + t^2}$.",
        r"Right side $= \begin{bmatrix}\cos \alpha + t \sin \alpha & -\sin \alpha + t \cos \alpha\\-t \cos \alpha + \sin \alpha & t \sin \alpha + \cos \alpha\end{bmatrix}$",
        r"Entry $(1, 1)$: $\frac{1 - t^2 + 2t^2}{1 + t^2} = 1$. Entry $(2, 2)$ is the same expression, so it is also $1$.",
        r"Entry $(1, 2)$: $\frac{-2t + t - t^3}{1 + t^2} = \frac{-t(1 + t^2)}{1 + t^2} = -t$.",
        r"Entry $(2, 1)$: $\frac{-t + t^3 + 2t}{1 + t^2} = \frac{t(1 + t^2)}{1 + t^2} = t$.",
        r"So the right side is $\begin{bmatrix}1 & -t\\t & 1\end{bmatrix} = I + A$, the left side.",
    ],
    answer=r"$I + A = (I - A)\begin{bmatrix}\cos \alpha & -\sin \alpha\\\sin \alpha & \cos \alpha\end{bmatrix}$ is proved.",
    verify=["(lambda w_: eq(M([[1,w_],[-w_,1]])*M([[(1-w_**2)/(1+w_**2), -2*w_/(1+w_**2)],[2*w_/(1+w_**2), (1-w_**2)/(1+w_**2)]]), M([[1,-w_],[w_,1]])))(t)",
            "all(trigsimp(v_.rewrite(tan)) == 0 for v_ in M([[1,tan(alpha/2)],[-tan(alpha/2),1]])*M([[cos(alpha),-sin(alpha)],[sin(alpha),cos(alpha)]]) - M([[1,-tan(alpha/2)],[tan(alpha/2),1]]))"])

Q19 = q(
    qid="ex3.2.q19", kind="exercise", page=60, level="medium", assign="a", video=V405, competency=True,
    question=L(
        r"A trust fund has ₹$30{,}000$ that must be invested in two different types of bonds. The first bond pays $5$% interest per year, and the second bond pays $7$% interest per year. Using matrix multiplication, determine how to divide ₹$30{,}000$ among the two types of bonds. If the trust fund must obtain an annual total interest of:",
        r"(a) ₹$1800$",
        r"(b) ₹$2000$"),
    steps=[
        r"Let ₹$x$ be invested in the first bond. Then ₹$(30000 - x)$ is invested in the second bond.",
        r"Annual interest $= \begin{bmatrix}x & 30000 - x\end{bmatrix}\begin{bmatrix}\frac{5}{100}\\\frac{7}{100}\end{bmatrix}$, a $1 \times 1$ matrix.",
        r"$= \begin{bmatrix}\frac{5x + 7(30000 - x)}{100}\end{bmatrix} = \begin{bmatrix}2100 - \frac{2x}{100}\end{bmatrix}$",
        r"(a) $2100 - \frac{2x}{100} = 1800$ gives $x = 15000$. So ₹$15{,}000$ goes into each bond.",
        r"(b) $2100 - \frac{2x}{100} = 2000$ gives $x = 5000$. So ₹$5000$ goes into the first bond and ₹$25{,}000$ into the second.",
    ],
    answer=r"(a) ₹$15{,}000$ in each bond (b) ₹$5000$ in the first bond and ₹$25{,}000$ in the second",
    verify=["eq(M([[15000,15000]])*M([R(5,100), R(7,100)]), M([[1800]]))",
            "eq(M([[5000,25000]])*M([R(5,100), R(7,100)]), M([[2000]]))",
            "solve((M([[x, 30000 - x]])*M([R(5,100), R(7,100)]))[0] - 1800, x) == [15000]",
            "solve((M([[x, 30000 - x]])*M([R(5,100), R(7,100)]))[0] - 2000, x) == [5000]"])

Q20 = q(
    qid="ex3.2.q20", kind="exercise", page=61, level="easy", assign="b", competency=True,
    question=r"The bookshop of a particular school has $10$ dozen chemistry books, $8$ dozen physics books, $10$ dozen economics books. Their selling prices are ₹$80$, ₹$60$ and ₹$40$ each respectively. Find the total amount the bookshop will receive from selling all the books using matrix algebra.",
    hints=[
        "Convert dozens into numbers of books first.",
        "Write the numbers of books as a row and the prices as a column, in the same order of subjects.",
        r"A $1 \times 3$ matrix times a $3 \times 1$ matrix gives a single entry.",
    ],
    steps=[
        r"Numbers of books: $10 \times 12 = 120$, $8 \times 12 = 96$, $10 \times 12 = 120$.",
        r"$Q = \begin{bmatrix}120 & 96 & 120\end{bmatrix}$ and $S = \begin{bmatrix}80\\60\\40\end{bmatrix}$ (chemistry, physics, economics).",
        r"$QS = \begin{bmatrix}120(80) + 96(60) + 120(40)\end{bmatrix} = \begin{bmatrix}9600 + 5760 + 4800\end{bmatrix} = \begin{bmatrix}20160\end{bmatrix}$",
        r"The bookshop will receive ₹$20{,}160$.",
    ],
    answer=r"₹$20{,}160$",
    errors=[
        (r"₹$1680$", r"The dozens were not converted. $10$ dozen books means $120$ books."),
        (r"A $3 \times 3$ matrix as the total",
         r"The factors were taken as column times row. Put the quantities in a row and the prices in a column."),
    ],
    verify=["eq(M([[120,96,120]])*M([80,60,40]), M([[20160]]))", "eq(12*(10*80 + 8*60 + 10*40), 20160)"])

ASSUME = r"Assume $X$, $Y$, $Z$, $W$ and $P$ are matrices of order $2 \times n$, $3 \times k$, $2 \times p$, $n \times 3$ and $p \times k$, respectively. Choose the correct answer."

Q21 = q(
    qid="ex3.2.q21", kind="exercise", page=61, level="medium", assign="a", video=V406,
    question=L(
        ASSUME,
        r"The restriction on $n$, $k$ and $p$ so that $PY + WY$ will be defined are:",
        r"(A) $k = 3$, $p = n$",
        r"(B) $k$ is arbitrary, $p = 2$",
        r"(C) $p$ is arbitrary, $k = 3$",
        r"(D) $k = 2$, $p = 3$"),
    steps=[
        r"$PY$ is $(p \times k)(3 \times k)$. It is defined only if $k = 3$, and then it has order $p \times k = p \times 3$.",
        r"$WY$ is $(n \times 3)(3 \times k)$. It is always defined, with order $n \times k$, which is $n \times 3$ when $k = 3$.",
        r"The sum $PY + WY$ needs equal orders: $p \times 3$ and $n \times 3$. So $p = n$.",
    ],
    answer=r"(A) $k = 3$, $p = n$",
    verify=["(zeros(4,3)*zeros(3,3) + zeros(4,3)*zeros(3,3)).shape == (4,3)",
            "zeros(4,3).shape[1] == zeros(3,3).shape[0]",
            "(zeros(5,3)*zeros(3,3)).shape != (zeros(4,3)*zeros(3,3)).shape"])

Q22 = q(
    qid="ex3.2.q22", kind="exercise", page=61, level="easy", assign="c",
    question=L(
        ASSUME,
        r"If $n = p$, then the order of the matrix $7X - 5Z$ is:",
        r"(A) $p \times 2$",
        r"(B) $2 \times n$",
        r"(C) $n \times 3$",
        r"(D) $p \times n$"),
    steps=[
        r"$X$ is $2 \times n$ and $Z$ is $2 \times p$. Since $n = p$, both are of order $2 \times n$.",
        r"Multiplying by a number does not change the order, and the difference of two $2 \times n$ matrices is $2 \times n$.",
    ],
    answer=r"(B) $2 \times n$",
    verify=["(7*zeros(2,4) - 5*zeros(2,4)).shape == (2,4)"])


# ---------------------------------------------------------------------------------------- challenge items
MCQ1 = q(
    qid="m4.mcq1", kind="mcq", level="easy",
    question=L(
        r"$A$ is a $2 \times 3$ matrix. $B$ is a matrix such that both $AB$ and $BA$ are defined. The order of $B$ is:",
        r"(A) $2 \times 3$",
        r"(B) $3 \times 2$",
        r"(C) $2 \times 2$",
        r"(D) $3 \times 3$"),
    steps=[
        r"$AB$ is defined, so $B$ has $3$ rows.",
        r"$BA$ is defined, so $B$ has as many columns as $A$ has rows, which is $2$.",
        r"Hence $B$ is $3 \times 2$.",
    ],
    answer=r"(B) $3 \times 2$",
    verify=["(zeros(2,3)*zeros(3,2)).shape == (2,2)", "(zeros(3,2)*zeros(2,3)).shape == (3,3)"])

MCQ2 = q(
    qid="m4.mcq2", kind="mcq", level="easy",
    question=L(
        r"If $A = \begin{bmatrix}0 & 1\\0 & 0\end{bmatrix}$, then $A^2$ is equal to:",
        r"(A) $\begin{bmatrix}0 & 1\\0 & 0\end{bmatrix}$",
        r"(B) $\begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$",
        r"(C) $\begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$",
        r"(D) $\begin{bmatrix}1 & 0\\0 & 0\end{bmatrix}$"),
    steps=[
        r"$A^2 = \begin{bmatrix}0(0) + 1(0) & 0(1) + 1(0)\\0(0) + 0(0) & 0(1) + 0(0)\end{bmatrix} = \begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$",
        r"Option (A) is what squaring each entry would give. Note that $A \neq O$ although $A^2 = O$.",
    ],
    answer=r"(B) $\begin{bmatrix}0 & 0\\0 & 0\end{bmatrix}$",
    verify=["eq(M([[0,1],[0,0]])**2, zeros(2,2))"])

MCQ3 = q(
    qid="m4.mcq3", kind="mcq", level="medium",
    question=L(
        r"If $A$ is a square matrix such that $A^2 = A$, then $(I + A)^2 - 3A$ is equal to:",
        r"(A) $I$",
        r"(B) $A$",
        r"(C) $3A$",
        r"(D) $I - A$"),
    steps=[
        r"$(I + A)^2 = (I + A)(I + A) = I + IA + AI + A^2$. Since $IA = AI = A$, this is $I + 2A + A^2$.",
        r"With $A^2 = A$ this becomes $I + 3A$.",
        r"So $(I + A)^2 - 3A = I$.",
    ],
    answer=r"(A) $I$",
    verify=["(lambda W: eq((eye(2) + W)**2 - 3*W, eye(2)))(M([[1,0],[0,0]]))",
            "(lambda W: eq(W**2, W) and eq((eye(2) + W)**2 - 3*W, eye(2)))(M([[2,-2],[1,-1]]))"])

AR = q(
    qid="m4.ar", kind="ar", level="medium", competency=True,
    question=L(
        r"Assertion (A): For square matrices $A$ and $B$ of the same order, $(A + B)(A - B) = A^2 - B^2$ need not be true.",
        r"Reason (R): For square matrices $A$ and $B$ of the same order, $AB$ need not be equal to $BA$.",
        r"Choose the correct option.",
        r"(A) Both A and R are true and R is the correct explanation of A.",
        r"(B) Both A and R are true but R is not the correct explanation of A.",
        r"(C) A is true but R is false.",
        r"(D) A is false but R is true."),
    steps=[
        r"By the distributive laws, $(A + B)(A - B) = A^2 - AB + BA - B^2$.",
        r"This equals $A^2 - B^2$ exactly when $-AB + BA = O$, that is, when $AB = BA$.",
        r"Matrix multiplication is not commutative, so R is true, and it is exactly why A holds.",
    ],
    answer=r"(A) Both A and R are true and R is the correct explanation of A.",
    verify=["(lambda W, V: (W + V)*(W - V) != W**2 - V**2 and W*V != V*W)(M([[1,1],[0,1]]), M([[1,0],[1,1]]))",
            "(lambda W, V: eq((W + V)*(W - V), W**2 - W*V + V*W - V**2))(M([[a,b],[c,d]]), M([[p,q],[r,s]]))"])

CASE = q(
    qid="m4.case", kind="case", level="medium", competency=True,
    question=L(
        r"A school buys sports kit for two houses. Red house needs $6$ bats, $4$ footballs and $10$ boxes of shuttlecocks. Blue house needs $5$ bats, $8$ footballs and $6$ boxes of shuttlecocks. Shop P charges ₹$400$ for a bat, ₹$300$ for a football and ₹$100$ for a box. Shop Q charges ₹$450$, ₹$250$ and ₹$110$ for the same items.",
        r"(i) Write the requirement matrix $R$ with houses as rows, and the price matrix $S$ with items as rows and shops as columns. State their orders.",
        r"(ii) Compute $RS$.",
        r"(iii) What does the entry in row $2$, column $1$ of $RS$ stand for?",
        r"(iv) Each house buys all its items from one shop. Which shop should each house choose, and how much does the school then spend in all?",
        r"(v) Is $SR$ defined? Does it have a useful meaning here?"),
    steps=[
        r"(i) $R = \begin{bmatrix}6 & 4 & 10\\5 & 8 & 6\end{bmatrix}$ of order $2 \times 3$, $S = \begin{bmatrix}400 & 450\\300 & 250\\100 & 110\end{bmatrix}$ of order $3 \times 2$.",
        r"(ii) $RS = \begin{bmatrix}2400 + 1200 + 1000 & 2700 + 1000 + 1100\\2000 + 2400 + 600 & 2250 + 2000 + 660\end{bmatrix} = \begin{bmatrix}4600 & 4800\\5000 & 4910\end{bmatrix}$",
        r"(iii) It is the bill of Blue house at shop P: ₹$5000$.",
        r"(iv) Red house: shop P (₹$4600$ is less than ₹$4800$). Blue house: shop Q (₹$4910$ is less than ₹$5000$). Total ₹$9510$.",
        r"(v) $SR$ is defined, since $S$ has $2$ columns and $R$ has $2$ rows, and it is $3 \times 3$. But each of its entries adds a shop P price times a Red house quantity to a shop Q price times a Blue house quantity. This pairing matches shops with houses and has no useful meaning.",
    ],
    answer=r"(i) $R$ is $2 \times 3$, $S$ is $3 \times 2$ (ii) $\begin{bmatrix}4600 & 4800\\5000 & 4910\end{bmatrix}$ (iii) Blue house's bill at shop P (iv) Red from P, Blue from Q, total ₹$9510$ (v) Defined, of order $3 \times 3$, but not meaningful here",
    verify=["eq(M([[6,4,10],[5,8,6]])*M([[400,450],[300,250],[100,110]]), M([[4600,4800],[5000,4910]]))",
            "eq(4600 + 4910, 9510)",
            "(M([[400,450],[300,250],[100,110]])*M([[6,4,10],[5,8,6]])).shape == (3,3)"])

HOTS1 = q(
    qid="m4.hots", kind="hots", level="hard",
    question=r"Find all matrices $X$ of order $2$ which commute with $A = \begin{bmatrix}1 & 1\\0 & 1\end{bmatrix}$, that is, for which $AX = XA$.",
    steps=[
        r"Let $X = \begin{bmatrix}p & q\\r & s\end{bmatrix}$.",
        r"$AX = \begin{bmatrix}p + r & q + s\\r & s\end{bmatrix}$ and $XA = \begin{bmatrix}p & p + q\\r & r + s\end{bmatrix}$.",
        r"Entry $(1, 1)$: $p + r = p$, so $r = 0$.",
        r"Entry $(1, 2)$: $q + s = p + q$, so $s = p$.",
        r"With $r = 0$ and $s = p$ the other two entries also agree.",
    ],
    answer=r"$X = \begin{bmatrix}p & q\\0 & p\end{bmatrix}$ for any numbers $p$ and $q$",
    verify=["(lambda W, V: eq(W*V, V*W))(M([[1,1],[0,1]]), M([[p,q],[0,p]]))",
            "solve(list(M([[1,1],[0,1]])*M([[p,q],[r,s]]) - M([[p,q],[r,s]])*M([[1,1],[0,1]])), [r, s], dict=True) == [{r: 0, s: p}]"])

HOTS2 = q(
    qid="m4.hots2", kind="hots", level="hard",
    question=r"Extension: $A$ is a square matrix with $A^2 = I$. Simplify $(A - I)^3 + (A + I)^3 - 7A$.",
    steps=[
        r"$A$ and $I$ commute, so the usual cube expansions are valid here.",
        r"$(A - I)^3 = A^3 - 3A^2 + 3A - I$ and $(A + I)^3 = A^3 + 3A^2 + 3A + I$.",
        r"Their sum is $2A^3 + 6A$.",
        r"Since $A^2 = I$, we have $A^3 = A^2 A = IA = A$. So the sum is $2A + 6A = 8A$.",
        r"Therefore the expression is $8A - 7A = A$.",
    ],
    answer=r"$A$",
    verify=["(lambda W: eq(W**2, eye(2)) and eq((W - eye(2))**3 + (W + eye(2))**3 - 7*W, W))(M([[0,1],[1,0]]))",
            "(lambda W: eq(W**2, eye(2)) and eq((W - eye(2))**3 + (W + eye(2))**3 - 7*W, W))(M([[3,-4],[2,-3]]))"])


# ---------------------------------------------------------------------------------------- exit check
EXIT1 = q(
    qid="m4.exit1", kind="exit", level="easy",
    question=r"Let $A = \begin{bmatrix}1 & 0 & -2\\3 & 1 & 4\end{bmatrix}$ and $B = \begin{bmatrix}2 & 1\\-1 & 3\\0 & 2\end{bmatrix}$. Find $AB$, and state the order of $BA$.",
    steps=[
        r"$A$ is $2 \times 3$ and $B$ is $3 \times 2$, so $AB$ is $2 \times 2$.",
        r"$AB = \begin{bmatrix}2 + 0 + 0 & 1 + 0 - 4\\6 - 1 + 0 & 3 + 3 + 8\end{bmatrix} = \begin{bmatrix}2 & -3\\5 & 14\end{bmatrix}$",
        r"$BA$ is $(3 \times 2)(2 \times 3)$, of order $3 \times 3$.",
    ],
    answer=r"$AB = \begin{bmatrix}2 & -3\\5 & 14\end{bmatrix}$; $BA$ is of order $3 \times 3$",
    verify=["eq(M([[1,0,-2],[3,1,4]])*M([[2,1],[-1,3],[0,2]]), M([[2,-3],[5,14]]))",
            "(M([[2,1],[-1,3],[0,2]])*M([[1,0,-2],[3,1,4]])).shape == (3,3)"])

EXIT2 = q(
    qid="m4.exit2", kind="exit", level="medium",
    question=r"Matrices $P$, $Q$ and $R$ have orders $3 \times 2$, $2 \times 4$ and $3 \times 4$. Which of $PQ$, $QP$, $PQ + R$ and $P(Q + R)$ are defined? Give the order of each one that is defined.",
    steps=[
        r"$PQ$: inner numbers $2$ and $2$, defined, order $3 \times 4$.",
        r"$QP$: inner numbers $4$ and $3$, not defined.",
        r"$PQ + R$: both are $3 \times 4$, defined, order $3 \times 4$.",
        r"$P(Q + R)$: $Q$ is $2 \times 4$ and $R$ is $3 \times 4$, so $Q + R$ is not defined, and neither is $P(Q + R)$.",
    ],
    answer=r"$PQ$ and $PQ + R$ are defined, each of order $3 \times 4$; $QP$ and $P(Q + R)$ are not defined",
    verify=["(zeros(3,2)*zeros(2,4) + zeros(3,4)).shape == (3,4)",
            "zeros(2,4).shape[1] != zeros(3,2).shape[0]",
            "zeros(2,4).shape != zeros(3,4).shape"])

EXIT3 = q(
    qid="m4.exit3", kind="exit", level="medium",
    question=r"Let $A = \begin{bmatrix}2 & 0\\0 & 0\end{bmatrix}$. Write a non-zero $2 \times 2$ matrix $B$ with $AB = O$. Then find $BA$ for your $B$. What do your two results show?",
    steps=[
        r"The first row of $A$ picks twice the first row of $B$, and the second row of $A$ is zero. So $AB = O$ exactly when the first row of $B$ is zero.",
        r"Sample choice: $B = \begin{bmatrix}0 & 0\\1 & 1\end{bmatrix}$. Then $AB = O$.",
        r"$BA = \begin{bmatrix}0 & 0\\1 & 1\end{bmatrix}\begin{bmatrix}2 & 0\\0 & 0\end{bmatrix} = \begin{bmatrix}0 & 0\\2 & 0\end{bmatrix}$",
        r"So a product of non-zero matrices can be zero, and here $AB \neq BA$.",
        r"Any $B$ with a zero first row and a non-zero second row is correct. If its first entry in row $2$ is $0$, then $BA = O$ as well, which still shows a zero product of non-zero matrices.",
    ],
    answer=r"Sample answer: $B = \begin{bmatrix}0 & 0\\1 & 1\end{bmatrix}$ gives $AB = O$ and $BA = \begin{bmatrix}0 & 0\\2 & 0\end{bmatrix} \neq O$",
    verify=["eq(M([[2,0],[0,0]])*M([[0,0],[1,1]]), zeros(2,2))",
            "eq(M([[0,0],[1,1]])*M([[2,0],[0,0]]), M([[0,0],[2,0]]))",
            "eq(M([[2,0],[0,0]])*M([[0,0],[p,q]]), zeros(2,2))",
            "eq(M([[0,0],[p,q]])*M([[2,0],[0,0]]), M([[0,0],[2*p,0]]))"])


# ---------------------------------------------------------------------------------------- module
MODULE = module(
    mid="M4",
    title="Multiplication of Matrices",
    short="Multiplication",
    sections="3.4.5, 3.4.6",
    pages="50 to 61",
    summary="When two matrices can be multiplied, how each entry of the product comes from a row and a column, why "
            "the order of the factors matters, why a zero product does not force a zero factor, the associative, "
            "distributive and identity properties, and modelling with products.",
    objectives=[
        "Decide whether AB and BA are defined and state their orders.",
        "Compute a product of matrices by multiplying rows into columns.",
        "Show by examples that multiplication is not commutative and that a zero product can have non-zero factors.",
        "Verify and use the associative law, the distributive laws and the identity matrix, including in matrix polynomials.",
        "Model a real situation with a matrix product and interpret the entries of the result.",
    ],
    success=[
        "I can tell whether a product is defined and what order it has.",
        "I can compute a product row by column.",
        "I can give counter-examples to AB = BA and to the zero product rule of numbers.",
        "I can use the laws of multiplication and the identity matrix to simplify and prove matrix statements.",
        "I can set up and read a matrix product for a real problem.",
    ],
    minutes=240,
    recall=[
        (r"When can two matrices be added, and how?",
         "Only when they have the same order; corresponding entries are added.",
         "previous module"),
        (r"If $A = \begin{bmatrix}2 & -1\\0 & 3\end{bmatrix}$ and $I$ is the identity matrix of order $2$, find $3A - 2I$.",
         r"$\begin{bmatrix}4 & -3\\0 & 7\end{bmatrix}$",
         "previous module"),
        (r"Write the formulae for $\cos(x + y)$ and $\sin(x + y)$.",
         r"$\cos x\cos y - \sin x\sin y$ and $\sin x\cos y + \cos x\sin y$",
         "Class 11: Trigonometric Functions"),
    ],
    progression={
        "Hook": ("Two shopping bills, then two shops, lead to a product of tables", "Card 'A Shopping Bill Becomes a Product', C3-V421"),
        "Recall": ("Addition, scalar multiples and compound angle formulae", "Quick recall on the first card"),
        "Explore": ("Students build entries row by column and test whether the order matters", "C3-T401, C3-T402; lab M12-CH03-T01 on the card When Are Both AB and BA Defined?"),
        "Understand": ("Matching of orders, when both products exist, zero products", "Teaching cards, C3-V422, C3-V423, C3-V424, C3-V425"),
        "Formalise": ("Definition of the product and the properties of multiplication", "Definition and property cards, C3-V401, C3-V402, C3-V403, C3-V426, C3-V427"),
        "Derive and Prove": ("Condition for AB and BA, commuting diagonal matrices, identity property, expansion of a squared sum", "Proof and derivation blocks"),
        "Apply": ("Solved examples 12 to 19, with a partly worked example before practice", "Questions: Example and Exercise topics, one solution video per book question"),
        "Practise": ("Exercise 3.2 questions 1, 3 and 13 to 22, guided and independent", "Questions: Exercise 3.2 topics"),
        "Challenge": ("MCQ, assertion and reason, a shopping case study and two higher order problems", "Questions: Challenge on Multiplication"),
        "Reflect": ("Key rules, three wrong ideas with counter-examples, checklist and exit check", "Look Back card, Exit Check"),
    },
    misconceptions=["MC4", "MC5", "MC6"],
    topics=[
        topic(name="Rows into Columns: the Product of Matrices", sections=["3.4.5"],
              objective="Compute the product of two matrices whose orders are compatible.",
              summary="A shopping problem leads to the product of matrices: when it exists, its order, and the row by column rule for each entry.",
              key_terms=["product of matrices", "row by column rule"],
              concepts=[C_SHOP, C_ORDERS, C_DEFINITION, C_NOT_ENTRYWISE]),
        qtopic(group="Example", qids=["eg12"],
               summary="A solved product of a two by two and a two by three matrix."),
        qtopic(group="Exercise 3.2", qids=["ex3.2.q1", "ex3.2.q3", "ex3.2.q21", "ex3.2.q22"],
               summary="Practice on computing products and reading the orders of matrix expressions."),
        topic(name="Order Matters: AB, BA and Zero Products", sections=["3.4.5"],
              objective="Explain how the order of two factors affects whether a product exists and what it equals.",
              summary="When both products exist, why they need not be equal, and how two non-zero matrices can have a zero product.",
              key_terms=["non-commutativity", "zero product"],
              concepts=[C_BOTH_DEFINED, C_NONCOMMUTE, C_ZERO]),
        qtopic(group="Example", qids=["eg13", "eg14", "eg15"],
               summary="Solved examples showing that products can differ with the order and can be zero."),
        qtopic(group="Exercise 3.2", qids=["ex3.2.q14"],
               summary="Practice on showing that two products in opposite orders are unequal."),
        topic(name="Laws of Matrix Multiplication", sections=["3.4.6"],
              objective="Use the associative, distributive and identity properties of matrix multiplication.",
              summary="The associative law, the two distributive laws, the identity matrix, and powers of a square matrix.",
              key_terms=["associative law", "distributive law", "multiplicative identity"],
              concepts=[C_ASSOC, C_DISTRIB, C_IDENTITY]),
        qtopic(group="Example", qids=["eg16", "eg17", "eg18"],
               summary="Solved examples verifying the laws and a matrix polynomial."),
        qtopic(group="Exercise 3.2", qids=["ex3.2.q13", "ex3.2.q15", "ex3.2.q16", "ex3.2.q17", "ex3.2.q18"],
               summary="Practice on matrix identities and matrix polynomials."),
        topic(name="Modelling with Matrix Products", sections=["3.4.5"],
              objective="Translate a situation with quantities and rates into a matrix product.",
              summary="Choosing rows, columns and units so that a matrix product answers a real question.",
              key_terms=["modelling", "rate matrix"],
              concepts=[C_MODEL]),
        qtopic(group="Example", qids=["eg19"],
               summary="A solved cost problem on campaign contacts in two cities."),
        qtopic(group="Exercise 3.2", qids=["ex3.2.q19", "ex3.2.q20"],
               summary="Practice on investment and sales problems using matrix products."),
        qtopic(group="Challenge on Multiplication",
               qids=["m4.mcq1", "m4.mcq2", "m4.mcq3", "m4.ar", "m4.case", "m4.hots", "m4.hots2"],
               summary="Mixed reasoning questions on matrix multiplication, including a case study."),
        topic(name="Look Back: Multiplication", sections=["3.4.5", "3.4.6"],
              objective="Review the rules of matrix multiplication and correct the common wrong ideas about it.",
              summary="Key rules, common misconceptions with counter-examples, and a self checklist.",
              concepts=[C_LOOK_BACK]),
        qtopic(group="Exit Check on Multiplication", qids=["m4.exit1", "m4.exit2", "m4.exit3"],
               summary="Three short questions to check the main ideas of this module."),
    ],
    questions=[EG12, EG13, EG14, EG15, EG16, EG17, EG18, EG19,
               Q1, Q3, Q13, Q14, Q15, Q16, Q17, Q18, Q19, Q20, Q21, Q22,
               MCQ1, MCQ2, MCQ3, AR, CASE, HOTS1, HOTS2,
               EXIT1, EXIT2, EXIT3],
    exit_reveals=[
        ("m4.exit1", r"Wrong entries show that the row by column rule is not secure, often entry by entry multiplication or a sign slip. A wrong order for $BA$ shows confusion between inner and outer numbers."),
        ("m4.exit2", r"Calling $QP$ defined shows that the matching condition is applied without regard to order. Calling $P(Q + R)$ defined shows that the distributive law is used before checking that the sum exists."),
        ("m4.exit3", r"Saying no such $B$ exists shows the number rule for a zero product being carried over to matrices. Assuming $BA$ equals $AB$ without computing shows the belief that multiplication is commutative."),
    ],
)
