# -*- coding: utf-8 -*-
"""M3: Minors and Cofactors (4.4, pages 84 to 87)."""
from dsl import module, topic, qtopic, concept, q, video, concept_image

CONCEPT = "Concept explanation"
DERIVE = "Mathematical derivations and proofs"
SOLVED = "Solved examples and problem-solving methods"
RECAP = "Concept recap and misconception correction"
NONE = ["none: concept only"]

# ------------------------------------------------------------------ concept images
I_MINOR = concept_image(
    title="Delete one row and one column",
    description=r"The general determinant of order three with row two and column one struck out, and the four remaining entries collected into the minor $M_{21}$.",
    spec="White background, 16:9. Left: a 3 by 3 determinant between vertical bars with rows 'a₁₁ a₁₂ a₁₃', 'a₂₁ a₂₂ a₂₃', 'a₃₁ a₃₂ a₃₃'. A grey (#6B7280) line strikes through the whole second row and another through the whole first column; the entry a₂₁ at their crossing is circled in pink #CC79A7. The four entries a₁₂, a₁₃, a₃₂, a₃₃ are shaded light blue (#0072B2). A grey arrow leads right to the text 'M₂₁ =' followed by a 2 by 2 determinant with rows 'a₁₂ a₁₃' and 'a₃₂ a₃₃' in blue.",
    labels=["a₁₁", "a₁₂", "a₁₃", "a₂₁", "a₂₂", "a₂₃", "a₃₁", "a₃₂", "a₃₃", "M₂₁ ="],
    context=r"$M_{21} = \begin{vmatrix}a_{12} & a_{13}\\a_{32} & a_{33}\end{vmatrix}$ is obtained by deleting row 2 and column 1.",
    alt="A three by three determinant with one row and one column struck out, leaving a two by two determinant called the minor.",
    checks=["The struck row is the second and the struck column is the first", "The minor keeps the remaining entries in their original arrangement"],
)

I_COFACTOR = concept_image(
    title="What turns a minor into a cofactor?",
    description=r"A flow from an element $a_{ij}$ to its minor $M_{ij}$ and on to its cofactor $A_{ij}$, with the factor between minor and cofactor left as a question mark at each of the four positions of order two.",
    spec="White background, 16:9. Top: three rounded boxes joined left to right by grey (#6B7280) arrows: 'element aᵢⱼ', 'minor Mᵢⱼ' in blue #0072B2 and 'cofactor Aᵢⱼ' in green #009E73. The first arrow is tagged 'delete row i and column j', the second 'multiply by ?' in pink #CC79A7. Middle: a 2 by 2 chart of square cells with the texts '(1, 1): ?' and '(1, 2): ?' in the top row and '(2, 1): ?' and '(2, 2): ?' in the bottom row, caption 'factor at each position'. Bottom: the large line 'Aᵢⱼ = ? × Mᵢⱼ'.",
    labels=["element aᵢⱼ", "minor Mᵢⱼ", "cofactor Aᵢⱼ", "delete row i and column j", "multiply by ?",
            "(1, 1): ?", "(1, 2): ?", "(2, 1): ?", "(2, 2): ?", "factor at each position", "Aᵢⱼ = ? × Mᵢⱼ"],
    context=r"$A_{ij} = (-1)^{i+j}M_{ij}$. The factor is left open because the card asks the student to find how each multiplier is related to the minor.",
    alt="An element leading to its minor and then to its cofactor, with the factor between the last two left as a question mark.",
    checks=["Every factor is shown only as a question mark", "The arrows run from element to minor to cofactor"],
    must_not_show=["a plus or minus sign for any position", "a power of minus one"],
)

I_PAIRS = concept_image(
    title="Each element has a cofactor at its address",
    description=r"The second row of a determinant of order three, each element joined to the cofactor of the same position, with the sum of the three products left as a question.",
    spec="White background, 16:9. Top: a row of three boxes 'a₂₁', 'a₂₂', 'a₂₃' in blue #0072B2, tagged 'row 2' at the left. Below, a row of three boxes 'A₂₁', 'A₂₂', 'A₂₃' in orange #E69F00, tagged 'their cofactors'. A straight vertical grey (#6B7280) line joins each element to the cofactor below it. Under the pairs the line 'a₂₁A₂₁ + a₂₂A₂₂ + a₂₃A₂₃ = ?'.",
    labels=["row 2", "a₂₁", "a₂₂", "a₂₃", "their cofactors", "A₂₁", "A₂₂", "A₂₃", "a₂₁A₂₁ + a₂₂A₂₂ + a₂₃A₂₃ = ?"],
    context=r"Each element of row 2 is paired with the cofactor of the same element. The value of the sum is left as a question on the card.",
    alt="Three elements of the second row joined to their own cofactors, with the value of the sum of products as a question mark.",
    checks=["Each element is joined to the cofactor with the same two suffixes", "The sum ends in a question mark"],
    must_not_show=["a value or symbol for the sum"],
)

I_CROSSROW = concept_image(
    title="Row one paired with cofactors of row two",
    description=r"The elements of row one joined to the cofactors of row two, and beside them the determinant of order three whose second row is a copy of its first row, with its value left as a question.",
    spec="White background, 16:9. Left: boxes 'a₁₁', 'a₁₂', 'a₁₃' in blue #0072B2 on top and boxes 'A₂₁', 'A₂₂', 'A₂₃' in orange #E69F00 below, joined vertically by grey (#6B7280) lines. A grey arrow tagged 'builds' leads right to a 3 by 3 determinant between vertical bars with rows 'a₁₁ a₁₂ a₁₃', 'a₁₁ a₁₂ a₁₃', 'a₃₁ a₃₂ a₃₃', the first two rows shaded pink (#CC79A7). After the determinant the text '= ?'.",
    labels=["a₁₁", "a₁₂", "a₁₃", "A₂₁", "A₂₂", "A₂₃", "builds", "a₃₁", "a₃₂", "a₃₃", "= ?"],
    context=r"$a_{11}A_{21} + a_{12}A_{22} + a_{13}A_{23}$ is the expansion along $R_2$ of the determinant whose rows 1 and 2 are both $a_{11}, a_{12}, a_{13}$.",
    alt="Mismatched pairs of elements and cofactors turned into a determinant with two equal rows, value left open.",
    checks=["The first and second rows of the determinant are identical", "The third row is a31, a32, a33"],
    must_not_show=["the value zero"],
)

I_KEY = concept_image(
    title="Minors, cofactors and two sums",
    description=r"A flow from element to minor to cofactor, followed by two boxes: a row with its own cofactors gives the determinant, a row with the cofactors of another row gives zero.",
    spec="White background, 16:9. Top row: three rounded boxes joined left to right by grey (#6B7280) arrows: 'element aᵢⱼ', 'minor Mᵢⱼ', 'cofactor Aᵢⱼ'. Bottom row: two wide rounded boxes. Left box, outlined green #009E73: 'own cofactors: the sum is the determinant'. Right box, outlined red orange #D55E00: 'cofactors of another line: the sum is 0'. A grey line leads from the cofactor box to each of the two bottom boxes.",
    labels=["element aᵢⱼ", "minor Mᵢⱼ", "cofactor Aᵢⱼ", "own cofactors: the sum is the determinant",
            "cofactors of another line: the sum is 0"],
    context=r"$\sum_j a_{ij}A_{ij} = |A|$ and $\sum_j a_{ij}A_{kj} = 0$ for $k \ne i$, and the same for columns.",
    alt="A flow from element to cofactor and the two results about sums of products.",
    checks=["The sum with own cofactors is the determinant", "The sum with cofactors of another line is zero"],
)

# ------------------------------------------------------------------ card videos
V301 = video(
    vid="C4-V301", title="The Minor of an Element", concept="Definition of a minor and its order",
    pages="84",
    objective="Find the minor of a chosen element by deleting its row and column.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:45", "Every expansion keeps producing small determinants, one for each entry. They deserve a name and an address, so that a long expansion can be written compactly.",
         r"$\begin{vmatrix}4 & 1 & 2\\3 & 5 & 0\\7 & 6 & 8\end{vmatrix}$"),
        ("0:45-1:35", "The minor of an element is the determinant left when we delete the row and the column in which it lies. We write M with the same two suffixes as the element.",
         r"The entry $0$ in row $2$, column $3$ is circled; its row and column are crossed out."),
        ("1:35-2:20", "Four entries survive, in their original places. Pause and evaluate the minor of this entry.",
         r"$M_{23} = \begin{vmatrix}4 & 1\\7 & 6\end{vmatrix}$"),
        ("2:20-2:55", "Four times six minus seven times one is seventeen. Notice that the value of the entry we circled played no part at all.",
         r"$M_{23} = 24 - 7 = 17$"),
        ("2:55-3:30", "Deleting one row and one column lowers the order by one. So in a determinant of order n, at least two, every minor has order n minus one.",
         r"Order $3$ shrinking to order $2$, and order $2$ shrinking to order $1$."),
    ],
    equations=[r"$M_{23} = \begin{vmatrix}4 & 1\\7 & 6\end{vmatrix} = 17$"],
    examples=NONE,
    pauses=[
        ("2:15", r"Evaluate $M_{23} = \begin{vmatrix}4 & 1\\7 & 6\end{vmatrix}$.", r"$17$"),
        ("2:53", r"In a determinant of order $2$, what order will each minor have?", r"Order $1$."),
    ],
    takeaway="The minor of an element is what remains after deleting its own row and column, a determinant of order one less.",
    minutes=3.5,
    post_check=[
        (r"In $\begin{vmatrix}3 & 8\\6 & 1\end{vmatrix}$, what is the minor of the element $8$?", r"$6$"),
        (r"In $\begin{vmatrix}1 & 0 & 2\\4 & 3 & 5\\7 & 6 & 8\end{vmatrix}$, find $M_{11}$.", r"$-6$"),
        (r"What is the order of a minor of a determinant of order $4$?", r"$3$"),
    ],
    summary="Introduces the minor of an element through one worked deletion and notes that its order is one less than that of the determinant.",
)

V302 = video(
    vid="C4-V302", title="From Minor to Cofactor", concept="Definition of a cofactor and the sign it carries",
    pages="84",
    objective="Obtain the cofactor of an element from its minor and position.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "When we expanded a determinant, each small determinant came with a sign. A cofactor packs the sign and the minor together.",
         r"$A_{ij} = (-1)^{i+j}M_{ij}$"),
        ("0:50-1:40", "If i plus j is even, the cofactor equals the minor. If it is odd, the cofactor is the negative of the minor. The sign depends only on the position, never on the entry.",
         r"Sign chart $\begin{bmatrix}+ & - & +\\- & + & -\\+ & - & +\end{bmatrix}$"),
        ("1:40-2:30", "Try the entry minus five here, in row one, column two. Pause and give its minor and then its cofactor.",
         r"$\begin{vmatrix}6 & -5\\2 & 3\end{vmatrix}$"),
        ("2:30-3:00", "Its minor is two. Position one, two is odd, so the cofactor is minus two. Now the entry two in row two, column one. Pause again.",
         r"$M_{12} = 2$, $A_{12} = -2$."),
        ("3:00-3:30", "Its minor is minus five, and the odd position reverses the sign, giving plus five. A cofactor can well be positive when the minor is negative.",
         r"$M_{21} = -5$, $A_{21} = 5$."),
    ],
    equations=[r"$A_{ij} = (-1)^{i+j}M_{ij}$"],
    examples=NONE,
    pauses=[
        ("2:25", r"In $\begin{vmatrix}6 & -5\\2 & 3\end{vmatrix}$, find $M_{12}$ and $A_{12}$.", r"$M_{12} = 2$ and $A_{12} = -2$."),
        ("2:55", r"Now find $M_{21}$ and $A_{21}$.", r"$M_{21} = -5$ and $A_{21} = 5$."),
    ],
    takeaway=r"A cofactor is the minor multiplied by $(-1)^{i+j}$.",
    minutes=3.5,
    post_check=[
        (r"If $M_{32} = 5$, what is $A_{32}$?", r"$-5$"),
        (r"In $\begin{vmatrix}2 & 9\\4 & 7\end{vmatrix}$, what is the cofactor of the element $9$?", r"$-4$"),
    ],
    summary="Defines the cofactor, links its sign to the position of the element and contrasts it with the minor on a determinant of order two.",
)

V303 = video(
    vid="C4-V303", title="Expansion in Cofactor Form", concept="A determinant as the sum of products of a row or column with its cofactors",
    pages="85",
    objective="Justify and use the expansion of a determinant as a sum of products of elements with their cofactors.",
    category=DERIVE,
    scenes=[
        ("0:00-1:00", "Expanding along the first row gives three terms, each a sign, an element and a small determinant. The sign and the small determinant together are exactly a cofactor.",
         r"$\Delta = (-1)^{1+1}a_{11}M_{11} + (-1)^{1+2}a_{12}M_{12} + (-1)^{1+3}a_{13}M_{13}$"),
        ("1:00-1:45", "So delta is a one one times capital A one one, plus a one two times capital A one two, plus a one three times capital A one three. Every other row and column works the same way.",
         r"$\Delta = a_{11}A_{11} + a_{12}A_{12} + a_{13}A_{13}$, and six arrows for the six lines."),
        ("1:45-2:45", "Try it here. The first row has a zero in the middle, so only two cofactors are needed. Pause and find the cofactors of three and of two.",
         r"$\Delta = \begin{vmatrix}3 & 0 & 2\\1 & 4 & 5\\2 & 1 & 6\end{vmatrix}$"),
        ("2:45-3:20", "The cofactor of three is nineteen and the cofactor of two is minus seven. Pause and complete delta.",
         r"$A_{11} = 19$, $A_{13} = -7$."),
        ("3:20-4:00", "Three times nineteen plus two times minus seven is forty three. Down the second column you would meet other cofactors but the same total.",
         r"$\Delta = 3(19) + 0 + 2(-7) = 43$"),
    ],
    equations=[r"$\Delta = a_{11}A_{11} + a_{12}A_{12} + a_{13}A_{13}$"],
    examples=NONE,
    pauses=[
        ("2:40", r"Find $A_{11}$ and $A_{13}$ for this determinant.", r"$A_{11} = 19$ and $A_{13} = -7$."),
        ("3:15", r"Complete $\Delta = a_{11}A_{11} + a_{12}A_{12} + a_{13}A_{13}$.", r"$43$"),
    ],
    takeaway="A determinant equals the sum of the products of the elements of any one row or column with their own cofactors.",
    minutes=4,
    post_check=[
        (r"A determinant of order three has third row $1, 0, 2$ and $A_{31} = 4$, $A_{32} = 9$, $A_{33} = -3$. Find its value.", r"$-2$"),
        (r"A determinant of order three has second column $2, -1, 3$ and $A_{12} = 4$, $A_{22} = 5$, $A_{32} = 1$. Find its value.", r"$6$"),
    ],
    summary="Rewrites the expansion of a determinant of order three with cofactors and evaluates a numerical determinant in that form.",
)

V304 = video(
    vid="C4-V304", title="Pairing a Row with Other Cofactors", concept="Why elements of one row with cofactors of another add up to zero",
    pages="85",
    objective="Prove that the sum of products of elements of one row with cofactors of another row is zero.",
    category=DERIVE,
    scenes=[
        ("0:00-0:55", "What if we pair a row with the wrong cofactors? Take row one with the cofactors of row three in this determinant. Pause and compute the sum.",
         r"$\begin{vmatrix}3 & 0 & 2\\1 & 4 & 5\\2 & 1 & 6\end{vmatrix}$, form $a_{11}A_{31} + a_{12}A_{32} + a_{13}A_{33}$."),
        ("0:55-1:40", "The three cofactors are minus eight, minus thirteen and twelve. Minus twenty four plus zero plus twenty four is zero. This is no accident.",
         r"$3(-8) + 0(-13) + 2(12) = 0$"),
        ("1:40-2:45", "In general, take row one with the cofactors of row two. Those cofactors never look at row two itself. So we may write anything there, in particular a copy of row one, and read the sum as an expansion along row two.",
         r"$a_{11}A_{21} + a_{12}A_{22} + a_{13}A_{23} = \begin{vmatrix}a_{11} & a_{12} & a_{13}\\a_{11} & a_{12} & a_{13}\\a_{31} & a_{32} & a_{33}\end{vmatrix}$"),
        ("2:45-3:40", "Why is a determinant with two equal rows zero? Expand it along the remaining third row. Pause and look at the small determinants that appear.",
         r"$a_{31}\begin{vmatrix}a_{12} & a_{13}\\a_{12} & a_{13}\end{vmatrix} - a_{32}\begin{vmatrix}a_{11} & a_{13}\\a_{11} & a_{13}\end{vmatrix} + a_{33}\begin{vmatrix}a_{11} & a_{12}\\a_{11} & a_{12}\end{vmatrix}$"),
        ("3:40-4:30", "Each has two identical rows, so it is a product minus the same product, which is zero. The whole sum vanishes. The same argument works for any two different rows, and for columns.",
         r"$a_{31}(0) - a_{32}(0) + a_{33}(0) = 0$"),
    ],
    equations=[r"$a_{11}A_{21} + a_{12}A_{22} + a_{13}A_{23} = 0$"],
    examples=NONE,
    pauses=[
        ("0:50", "Compute the sum of the first row with the cofactors of the third row.", r"$0$"),
        ("3:35", r"Write $\begin{vmatrix}a_{12} & a_{13}\\a_{12} & a_{13}\end{vmatrix}$ as a difference of two products. What do you notice?",
         r"It is $a_{12}a_{13} - a_{13}a_{12}$, a product minus the same product."),
    ],
    takeaway="Elements of one row or column paired with the cofactors of a different row or column always add up to zero.",
    minutes=4.5,
    post_check=[
        (r"A determinant of order three equals $11$. Find $a_{21}A_{21} + a_{22}A_{22} + a_{23}A_{23}$.", r"$11$"),
        (r"For the same determinant, find $a_{31}A_{11} + a_{32}A_{12} + a_{33}A_{13}$.", r"$0$"),
        (r"Find $a_{12}A_{13} + a_{22}A_{23} + a_{32}A_{33}$.", r"$0$"),
    ],
    summary="Pairs a row with the cofactors of a different row, first on numbers and then in general, and settles the value of such a sum by expanding a determinant with two identical rows.",
)

V305 = video(
    vid="C4-V305", title="Look Back: Minor or Cofactor?", concept="Recap of minors, cofactors and the two sums",
    pages="84 to 87",
    objective="Diagnose confusion between minors and cofactors and between matched and mismatched sums.",
    category=RECAP,
    scenes=[
        ("0:00-0:45", "Mistake one: calling the minor a cofactor. A student says the cofactor of three here is three. Pause and test the claim.",
         r"$\begin{vmatrix}8 & 3\\2 & 5\end{vmatrix}$, cofactor of $3$ in row $1$, column $2$."),
        ("0:45-1:20", "Three sits in row one, column two. Its minor is two, and the odd position makes its cofactor minus two.",
         r"$M_{12} = 2$, $A_{12} = -2$."),
        ("1:20-2:10", "Mistake two: believing any row with any cofactors rebuilds the determinant. Take row one with the cofactors of row two. Pause and compute.",
         r"$a_{11}A_{21} + a_{12}A_{22}$ with $A_{21} = -3$ and $A_{22} = 8$."),
        ("2:10-3:00", "Eight times minus three plus three times eight is zero, while the determinant itself is thirty four. Only matched cofactors give the determinant.",
         r"$8(-3) + 3(8) = 0$, but $\Delta = 40 - 6 = 34$."),
    ],
    equations=[r"$a_{11}A_{11} + a_{12}A_{12} = \Delta$", r"$a_{11}A_{21} + a_{12}A_{22} = 0$"],
    examples=NONE,
    pauses=[
        ("0:42", "What is the correct cofactor of the element $3$?", r"$-2$"),
        ("2:05", r"Compute $a_{11}A_{21} + a_{12}A_{22}$.", r"$0$"),
    ],
    takeaway="Attach the position sign to turn a minor into a cofactor, and pair each element with its own cofactor to get the determinant.",
    minutes=3,
    post_check=[
        (r"In $\begin{vmatrix}1 & 6\\2 & 5\end{vmatrix}$, what is the cofactor of $6$?", r"$-2$"),
        (r"For $\begin{vmatrix}1 & 6\\2 & 5\end{vmatrix}$, find $a_{21}A_{11} + a_{22}A_{12}$.", r"$0$"),
    ],
    summary="Corrects two common mistakes, mixing up minors with cofactors and expecting mismatched cofactors to give the determinant.",
)


# ------------------------------------------------------------------ question videos
def solved(vid, title, concept_, pages, objective, scenes, equations, example, pauses, takeaway, minutes,
           post_check, summary):
    return video(vid=vid, title=title, concept=concept_, pages=pages, objective=objective, category=SOLVED,
                 scenes=scenes, equations=equations, examples=[example], pauses=pauses, takeaway=takeaway,
                 minutes=minutes, post_check=post_check, summary=summary)


Q_EG8 = solved(
    "C4-V351", "Solved: One Minor", "Finding the minor of a given element", "84",
    "Locate an element and evaluate its minor.",
    [
        ("0:00-0:30", "Find the minor of the element six in the determinant with rows one, two, three; four, five, six; seven, eight, nine. Pause and try.",
         r"$\Delta = \begin{vmatrix}1 & 2 & 3\\4 & 5 & 6\\7 & 8 & 9\end{vmatrix}$. Minor of $6$."),
        ("0:30-1:05", "First give the element its address. Pause and name the row and column of six.",
         "The element $6$ is circled."),
        ("1:05-1:35", "Row two, column three, so we want M two three. Delete that row and that column. Pause and evaluate what is left.",
         r"$M_{23} = \begin{vmatrix}1 & 2\\7 & 8\end{vmatrix}$"),
        ("1:35-2:00", "Eight minus fourteen is minus six. That is the minor of six.",
         r"$M_{23} = 8 - 14 = -6$"),
    ],
    [r"$M_{23} = \begin{vmatrix}1 & 2\\7 & 8\end{vmatrix} = -6$"], "Example 8",
    [("0:25", "Try it. Which parts of the determinant will you delete?", "The row and the column that contain $6$."),
     ("1:00", "In which row and column does $6$ lie?", r"Row $2$, column $3$."),
     ("1:30", r"Evaluate $M_{23}$.", r"$-6$")],
    "Name the position first, then delete that row and column.", 2,
    [(r"In $\begin{vmatrix}2 & 1 & 3\\5 & 4 & 7\\6 & 9 & 8\end{vmatrix}$, find the minor of the element $7$.", r"$12$"),
     (r"In $\begin{vmatrix}0 & 2 & 4\\1 & 3 & 5\\6 & 7 & 8\end{vmatrix}$, find $M_{31}$.", r"$-2$")],
    "Finds the minor of one element of a determinant of order three.",
)

Q_EG9 = solved(
    "C4-V352", "Solved: All Minors and Cofactors, Order Two", "Minors and cofactors of a determinant of order two", "84",
    "Write all minors and cofactors of a determinant of order two.",
    [
        ("0:00-0:30", "Find the minors and cofactors of all the elements of the determinant with rows one, minus two and four, three. Pause and try.",
         r"$\begin{vmatrix}1 & -2\\4 & 3\end{vmatrix}$"),
        ("0:30-1:10", "In order two, deleting a row and a column leaves a single entry. So each minor is simply the entry diagonally opposite. Pause and list all four.",
         r"Four empty boxes $M_{11}$, $M_{12}$, $M_{21}$, $M_{22}$."),
        ("1:10-1:55", "The minors are three, four, minus two and one. Now attach the position signs. Pause and write the four cofactors.",
         r"$M_{11} = 3$, $M_{12} = 4$, $M_{21} = -2$, $M_{22} = 1$."),
        ("1:55-2:45", "Positions one, one and two, two are even, so their cofactors equal the minors. The other two change sign. The cofactors are three, minus four, two and one.",
         r"$A_{11} = 3$, $A_{12} = -4$, $A_{21} = 2$, $A_{22} = 1$."),
    ],
    [r"$A_{ij} = (-1)^{i+j}M_{ij}$"], "Example 9",
    [("0:25", "Try it. After deleting one row and one column, how many entries remain?", "One."),
     ("1:05", "List the four minors.", r"$3$, $4$, $-2$, $1$"),
     ("1:50", "List the four cofactors.", r"$3$, $-4$, $2$, $1$")],
    "For order two each minor is the opposite entry; only the off diagonal cofactors change sign.", 2.75,
    [(r"In $\begin{vmatrix}3 & -1\\5 & 2\end{vmatrix}$, what is the cofactor of $-1$?", r"$-5$"),
     (r"In $\begin{vmatrix}0 & 6\\-7 & 4\end{vmatrix}$, find $A_{21}$.", r"$-6$")],
    "Writes the four minors and four cofactors of a determinant of order two.",
)

Q_EG10 = solved(
    "C4-V353", "Solved: Minors with Letters", "Minors and cofactors of two elements of a general determinant", "85",
    "Express minors and cofactors of elements of a general determinant of order three.",
    [
        ("0:00-0:30", "Find the minors and cofactors of the elements a one one and a two one in the general determinant of order three. Pause and try.",
         r"$\Delta = \begin{vmatrix}a_{11} & a_{12} & a_{13}\\a_{21} & a_{22} & a_{23}\\a_{31} & a_{32} & a_{33}\end{vmatrix}$"),
        ("0:30-1:10", "For a one one, cross out the first row and first column. Pause, write the minor and expand it.",
         "Row $1$ and column $1$ struck out."),
        ("1:10-1:45", "Here it is. Position one, one is even, so the cofactor equals the minor.",
         r"$M_{11} = a_{22}a_{33} - a_{23}a_{32} = A_{11}$"),
        ("1:45-2:15", "Now a two one: cross out the second row and the first column. Pause and give both the minor and the cofactor.",
         "Row $2$ and column $1$ struck out."),
        ("2:15-2:45", "The minor is a one two a three three minus a one three a three two. Position two, one is odd, so the cofactor reverses both signs.",
         r"$M_{21} = a_{12}a_{33} - a_{13}a_{32}$, $A_{21} = -a_{12}a_{33} + a_{13}a_{32}$."),
    ],
    [r"$A_{21} = (-1)^{2+1}M_{21}$"], "Example 10",
    [("0:25", r"Try it. Which row and column do you delete for $a_{21}$?", r"Row $2$ and column $1$."),
     ("1:05", r"Write $M_{11}$ in expanded form.", r"$a_{22}a_{33} - a_{23}a_{32}$"),
     ("2:10", r"Give $M_{21}$ and $A_{21}$.", r"$M_{21} = a_{12}a_{33} - a_{13}a_{32}$ and $A_{21} = a_{13}a_{32} - a_{12}a_{33}$.")],
    "The same two steps, delete and sign, work with letters as with numbers.", 2.75,
    [(r"For the general determinant of order three, write $A_{12}$.", r"$a_{23}a_{31} - a_{21}a_{33}$"),
     (r"For the general determinant of order three, write $A_{33}$.", r"$a_{11}a_{22} - a_{12}a_{21}$")],
    "Writes the minors and cofactors of two elements of the general determinant of order three.",
)

Q_EG11 = solved(
    "C4-V354", "Solved: Nine Cofactors and a Zero", "All minors and cofactors of a determinant and a mismatched sum", "86",
    "Compute all minors and cofactors of a determinant of order three and verify a mismatched sum is zero.",
    [
        ("0:00-0:35", "Find the minors and cofactors of all elements of the determinant with rows two, minus three, five; six, zero, four; one, five, minus seven. Then verify that a one one A three one plus a one two A three two plus a one three A three three equals zero. Pause and try.",
         r"$\begin{vmatrix}2 & -3 & 5\\6 & 0 & 4\\1 & 5 & -7\end{vmatrix}$"),
        ("0:35-1:30", "Work row by row. For the first row the minors are minus twenty, minus forty six and thirty. Signs plus, minus, plus give the cofactors minus twenty, forty six, thirty.",
         r"$M_{11} = -20$, $M_{12} = -46$, $M_{13} = 30$; $A_{11} = -20$, $A_{12} = 46$, $A_{13} = 30$."),
        ("1:30-2:20", "Pause and do the second row yourself. Its signs are minus, plus, minus.",
         r"$M_{21} = \begin{vmatrix}-3 & 5\\5 & -7\end{vmatrix}$, $M_{22} = \begin{vmatrix}2 & 5\\1 & -7\end{vmatrix}$, $M_{23} = \begin{vmatrix}2 & -3\\1 & 5\end{vmatrix}$"),
        ("2:20-3:05", "The minors are minus four, minus nineteen and thirteen, so the cofactors are four, minus nineteen, minus thirteen. Now pause and find the three cofactors of the third row.",
         r"$A_{21} = 4$, $A_{22} = -19$, $A_{23} = -13$."),
        ("3:05-3:35", "The third row minors are minus twelve, minus twenty two and eighteen, with cofactors minus twelve, twenty two, eighteen. Pause and form the required sum.",
         r"$A_{31} = -12$, $A_{32} = 22$, $A_{33} = 18$."),
        ("3:35-4:00", "Two times minus twelve, minus three times twenty two, five times eighteen: minus twenty four minus sixty six plus ninety, which is zero.",
         r"$2(-12) + (-3)(22) + 5(18) = 0$"),
    ],
    [r"$a_{11}A_{31} + a_{12}A_{32} + a_{13}A_{33} = 0$"], "Example 11",
    [("0:30", "Try it. How many minors have to be found?", "Nine."),
     ("1:40", "Find the three cofactors of the second row.", r"$4$, $-19$, $-13$"),
     ("3:00", "Find the three cofactors of the third row.", r"$-12$, $22$, $18$"),
     ("3:32", r"Evaluate $a_{11}A_{31} + a_{12}A_{32} + a_{13}A_{33}$.", r"$0$")],
    "Organise the nine minors row by row; a row paired with the cofactors of another row adds to zero.", 4,
    [(r"In $\begin{vmatrix}1 & 2 & 0\\3 & 1 & 4\\0 & 5 & 2\end{vmatrix}$, find $A_{31}$.", r"$8$"),
     (r"For the same determinant $\begin{vmatrix}1 & 2 & 0\\3 & 1 & 4\\0 & 5 & 2\end{vmatrix}$, find $a_{21}A_{31} + a_{22}A_{32} + a_{23}A_{33}$.", r"$0$")],
    "Finds every minor and cofactor of a numerical determinant of order three and checks a mismatched sum.",
)

Q_E1 = solved(
    "C4-V355", "Solved: Minors and Cofactors, Two Cases", "Minors and cofactors of determinants of order two", "87",
    "Write minors and cofactors for a numerical and a literal determinant of order two.",
    [
        ("0:00-0:35", "Write the minors and cofactors of the elements of two determinants: rows two, minus four and zero, three; and rows a, c and b, d. Pause and try.",
         r"(i) $\begin{vmatrix}2 & -4\\0 & 3\end{vmatrix}$ (ii) $\begin{vmatrix}a & c\\b & d\end{vmatrix}$"),
        ("0:35-1:30", "For the first, each minor is the entry left after deleting a row and a column. Pause and list the minors and then the cofactors.",
         r"(i) Boxes for $M_{11}$, $M_{12}$, $M_{21}$, $M_{22}$."),
        ("1:30-2:15", "Minors three, zero, minus four, two. Cofactors three, zero, four, two. Now the second one: look carefully at which letter sits where. Pause and try.",
         r"(i) $M$: $3, 0, -4, 2$; $A$: $3, 0, 4, 2$."),
        ("2:15-3:00", "In the second, a one two is c and a two one is b. So the minors are d, b, c, a and the cofactors d, minus b, minus c, a.",
         r"(ii) $M_{11} = d$, $M_{12} = b$, $M_{21} = c$, $M_{22} = a$; $A_{11} = d$, $A_{12} = -b$, $A_{21} = -c$, $A_{22} = a$."),
    ],
    [r"$A_{ij} = (-1)^{i+j}M_{ij}$"], "Exercise 4.3 Q1",
    [("0:30", r"Try it. In part (ii), which letter is the element $a_{12}$?", r"$c$"),
     ("1:25", "List the minors and cofactors in part (i).", r"Minors $3, 0, -4, 2$; cofactors $3, 0, 4, 2$."),
     ("2:10", "List the cofactors in part (ii).", r"$d$, $-b$, $-c$, $a$")],
    "Read each element by position, not by alphabetical order.", 3,
    [(r"In $\begin{vmatrix}5 & -2\\1 & 6\end{vmatrix}$, find $A_{12}$.", r"$-1$"),
     (r"In $\begin{vmatrix}p & q\\r & s\end{vmatrix}$, find $A_{21}$.", r"$-q$")],
    "Lists minors and cofactors for one numerical and one literal determinant of order two.",
)

Q_E2 = solved(
    "C4-V356", "Solved: Minors and Cofactors, Order Three", "All minors and cofactors of two determinants of order three", "87",
    "Write all nine minors and cofactors of determinants of order three.",
    [
        ("0:00-0:35", "Write the minors and cofactors of the elements of the identity determinant of order three, and of the determinant with rows one, zero, four; three, five, minus one; zero, one, two. Pause and try.",
         r"(i) $\begin{vmatrix}1 & 0 & 0\\0 & 1 & 0\\0 & 0 & 1\end{vmatrix}$ (ii) $\begin{vmatrix}1 & 0 & 4\\3 & 5 & -1\\0 & 1 & 2\end{vmatrix}$"),
        ("0:35-1:25", "In the identity, deleting the row and column of a diagonal one leaves a two by two identity. Deleting at an off diagonal place leaves a row or column of zeros. Pause and state all the values.",
         r"(i) $M_{11} = \begin{vmatrix}1 & 0\\0 & 1\end{vmatrix}$, $M_{12} = \begin{vmatrix}0 & 0\\0 & 1\end{vmatrix}$"),
        ("1:25-2:20", "Diagonal minors and cofactors are one, all the others zero. Now the second determinant. Pause and find the three minors of its first row.",
         r"(i) $M_{11} = M_{22} = M_{33} = 1$, the rest $0$; cofactors the same."),
        ("2:20-3:05", "They are eleven, six and three. For the second row they are minus four, two and one. Pause and find the third row.",
         r"(ii) $M_{11} = 11$, $M_{12} = 6$, $M_{13} = 3$; $M_{21} = -4$, $M_{22} = 2$, $M_{23} = 1$."),
        ("3:05-3:35", "The third row gives minus twenty, minus thirteen and five. Pause and apply the sign chart to all nine.",
         r"(ii) $M_{31} = -20$, $M_{32} = -13$, $M_{33} = 5$."),
        ("3:35-4:00", "The cofactors change sign exactly in the four odd positions.",
         r"$A_{11} = 11$, $A_{12} = -6$, $A_{13} = 3$, $A_{21} = 4$, $A_{22} = 2$, $A_{23} = -1$, $A_{31} = -20$, $A_{32} = 13$, $A_{33} = 5$."),
    ],
    [r"$A_{ij} = (-1)^{i+j}M_{ij}$"], "Exercise 4.3 Q2",
    [("0:30", "Try it. In which positions will a cofactor differ in sign from its minor?", r"Where $i + j$ is odd."),
     ("1:20", "What are the minors of the identity determinant?", r"$1$ for diagonal positions and $0$ elsewhere."),
     ("2:15", r"For part (ii), find $M_{11}$, $M_{12}$, $M_{13}$.", r"$11$, $6$, $3$"),
     ("3:02", "Find the minors of the third row.", r"$-20$, $-13$, $5$"),
     ("3:32", r"What is the cofactor $A_{32}$?", r"$13$")],
    "Find all minors first, then apply the chessboard of signs in one pass.", 4,
    [(r"In $\begin{vmatrix}2 & 0 & 0\\0 & 3 & 0\\0 & 0 & 4\end{vmatrix}$, find $A_{22}$.", r"$8$"),
     (r"In $\begin{vmatrix}1 & 2 & 0\\0 & 1 & 3\\4 & 0 & 1\end{vmatrix}$, find $A_{31}$.", r"$6$")],
    "Works out all minors and cofactors of the identity determinant of order three and of a second numerical determinant.",
)

Q_E3 = solved(
    "C4-V357", "Solved: Expand with the Second Row", "Evaluating a determinant using cofactors of its second row", "87",
    "Evaluate a determinant of order three using the cofactors of a stated row.",
    [
        ("0:00-0:30", "Using cofactors of the elements of the second row, evaluate delta with rows five, three, eight; two, zero, one; one, two, three. Pause and try.",
         r"$\Delta = \begin{vmatrix}5 & 3 & 8\\2 & 0 & 1\\1 & 2 & 3\end{vmatrix}$"),
        ("0:30-1:10", "The formula is a two one A two one plus a two two A two two plus a two three A two three. The middle element is zero, but its cofactor is easy too. Pause and find A two one.",
         r"$\Delta = a_{21}A_{21} + a_{22}A_{22} + a_{23}A_{23}$"),
        ("1:10-1:55", "It is seven. Remember that position two, one is odd. Pause and find the other two cofactors.",
         r"$A_{21} = -\begin{vmatrix}3 & 8\\2 & 3\end{vmatrix} = 7$"),
        ("1:55-2:20", "A two two is seven and A two three is minus seven. Pause and form delta.",
         r"$A_{22} = \begin{vmatrix}5 & 8\\1 & 3\end{vmatrix} = 7$, $A_{23} = -\begin{vmatrix}5 & 3\\1 & 2\end{vmatrix} = -7$."),
        ("2:20-3:00", "Two times seven plus zero plus one times minus seven gives seven.",
         r"$\Delta = 2(7) + 0(7) + 1(-7) = 7$"),
    ],
    [r"$\Delta = a_{21}A_{21} + a_{22}A_{22} + a_{23}A_{23}$"], "Exercise 4.3 Q3",
    [("0:25", "Try it. Which three products will be added?", r"Each element of row $2$ times its own cofactor."),
     ("1:05", r"Find $A_{21}$.", r"$7$"),
     ("1:50", r"Find $A_{22}$ and $A_{23}$.", r"$7$ and $-7$"),
     ("2:15", r"What is $\Delta$?", r"$7$")],
    "With cofactors the signs are already inside, so the three products are simply added.", 3,
    [(r"Using cofactors of the second row, evaluate $\begin{vmatrix}1 & 2 & 3\\4 & 0 & 5\\6 & 0 & 7\end{vmatrix}$.", r"$4$"),
     (r"Using cofactors of the third row, evaluate $\begin{vmatrix}2 & 1 & 1\\3 & 4 & 2\\1 & 0 & 5\end{vmatrix}$.", r"$23$")],
    "Evaluates a determinant of order three as the sum of the second row elements times their cofactors.",
)

Q_E4 = solved(
    "C4-V358", "Solved: Third Column, Then Factorise", "Evaluating a literal determinant with cofactors of its third column and factorising", "87",
    "Evaluate a determinant with letters using cofactors of the third column and factorise the result.",
    [
        ("0:00-0:30", "Using cofactors of the elements of the third column, evaluate delta with rows one, x, y z; one, y, z x; one, z, x y. Pause and try.",
         r"$\Delta = \begin{vmatrix}1 & x & yz\\1 & y & zx\\1 & z & xy\end{vmatrix}$"),
        ("0:30-1:10", "We need A one three, A two three and A three three. Pause and find all three, minding the middle sign.",
         r"$\Delta = a_{13}A_{13} + a_{23}A_{23} + a_{33}A_{33}$"),
        ("1:10-1:50", "They are z minus y, x minus z and y minus x. Now multiply each by its element.",
         r"$A_{13} = z - y$, $A_{23} = x - z$, $A_{33} = y - x$."),
        ("1:50-2:40", "Open the brackets and collect by powers of x. Every term of the group has z minus y hiding in it. Pause and take it out.",
         r"$\Delta = yz(z - y) + zx(x - z) + xy(y - x) = x^2(z - y) - x(z^2 - y^2) + yz(z - y)$"),
        ("2:40-3:15", "Taking z minus y outside leaves a quadratic in x. Pause and factorise it.",
         r"$\Delta = (z - y)[x^2 - x(y + z) + yz]$"),
        ("3:15-3:45", "The quadratic is x minus y times x minus z. Rearranging the signs gives the neat form x minus y, y minus z, z minus x.",
         r"$\Delta = (z - y)(x - y)(x - z) = (x - y)(y - z)(z - x)$"),
    ],
    [r"$\Delta = yz(z - y) + zx(x - z) + xy(y - x)$", r"$\Delta = (x - y)(y - z)(z - x)$"], "Exercise 4.3 Q4",
    [("0:25", "Try it. Which elements will you multiply by cofactors?", r"$yz$, $zx$ and $xy$."),
     ("1:05", r"Find $A_{13}$, $A_{23}$, $A_{33}$.", r"$z - y$, $x - z$, $y - x$"),
     ("2:35", r"Take $z - y$ out as a factor. What remains?", r"$x^2 - x(y + z) + yz$"),
     ("3:10", "Factorise completely.", r"$(x - y)(y - z)(z - x)$")],
    "After the cofactor expansion, group by one letter to bring out a common factor.", 3.75,
    [(r"Using cofactors of the third column, evaluate $\begin{vmatrix}1 & 1 & x\\1 & 2 & y\\1 & 3 & z\end{vmatrix}$.", r"$x - 2y + z$"),
     (r"Using cofactors of the third column, evaluate $\begin{vmatrix}1 & 0 & p\\0 & 1 & q\\1 & 1 & r\end{vmatrix}$.", r"$r - p - q$")],
    "Expands a determinant with letters along its third column using cofactors and factorises the result completely.",
)

Q_E5 = solved(
    "C4-V359", "Solved: Which Sum Is the Determinant?", "Recognising the correct cofactor expansion", "87",
    "Identify the sum of products that equals a determinant of order three.",
    [
        ("0:00-0:35", "For the general determinant of order three, with capital A i j the cofactor of a i j, which expression gives delta? Four sums are offered. Pause and choose.",
         r"(A) $a_{11}A_{31} + a_{12}A_{32} + a_{13}A_{33}$ (B) $a_{11}A_{11} + a_{12}A_{21} + a_{13}A_{31}$ (C) $a_{21}A_{11} + a_{22}A_{12} + a_{23}A_{13}$ (D) $a_{11}A_{11} + a_{21}A_{21} + a_{31}A_{31}$"),
        ("0:35-1:25", "The test is simple: in a correct expansion every element is multiplied by its own cofactor, and the elements come from one line. Pause and check options A and C.",
         "A tick box beside each of the six suffix pairs of options (A) and (C)."),
        ("1:25-2:10", "Option A pairs row one with the cofactors of row three, and option C pairs row two with the cofactors of row one. Both sums are zero. Pause and examine B and D.",
         r"(A) $= 0$, (C) $= 0$."),
        ("2:10-3:00", "In B the suffixes of element and cofactor disagree in the last two terms. In D each element of the first column carries its own cofactor, so D equals delta.",
         r"(D) $a_{11}A_{11} + a_{21}A_{21} + a_{31}A_{31} = \Delta$"),
    ],
    [r"$\Delta = a_{11}A_{11} + a_{21}A_{21} + a_{31}A_{31}$"], "Exercise 4.3 Q5",
    [("0:30", "Try it. What must be true of the suffixes in a correct expansion?",
      "Each element and the cofactor beside it have the same suffixes, and the elements fill one row or column."),
     ("1:20", "What are the values of options (A) and (C)?", r"Both are $0$."),
     ("2:05", "Which option equals the determinant?", "Option (D).")],
    "Match the suffixes term by term and check that the elements fill one line.", 3,
    [(r"Find the value of $a_{11}A_{12} + a_{21}A_{22} + a_{31}A_{32}$.", r"$0$"),
     (r"A determinant of order three equals $-8$. Find $a_{13}A_{13} + a_{23}A_{23} + a_{33}A_{33}$.", r"$-8$")],
    "Tests four sums of products and identifies the one that is a true cofactor expansion.",
)

# ------------------------------------------------------------------ questions
EG11 = r"M([[2, -3, 5], [6, 0, 4], [1, 5, -7]])"
E2 = r"M([[1, 0, 4], [3, 5, -1], [0, 1, 2]])"
GEN = r"M([[a, b, c], [d, f, g], [h, k, l]])"

QUESTIONS = [
    q(qid="eg8", kind="example", page=84, level="easy",
      question=r"Find the minor of element $6$ in the determinant $\Delta = \begin{vmatrix}1 & 2 & 3\\4 & 5 & 6\\7 & 8 & 9\end{vmatrix}$.",
      steps=[r"Since $6$ lies in the second row and third column, its minor is $M_{23}$.",
             r"Delete $R_2$ and $C_3$ in $\Delta$: $M_{23} = \begin{vmatrix}1 & 2\\7 & 8\end{vmatrix}$.",
             r"$M_{23} = 8 - 14 = -6$"],
      answer=r"$M_{23} = -6$", video=Q_EG8,
      verify=["M([[1, 2, 3], [4, 5, 6], [7, 8, 9]]).minor(1, 2) == -6"]),
    q(qid="eg9", kind="example", page=84, level="easy",
      question=r"Find minors and cofactors of all the elements of the determinant $\begin{vmatrix}1 & -2\\4 & 3\end{vmatrix}$.",
      steps=[r"The minor of the element $a_{ij}$ is $M_{ij}$.",
             r"$M_{11} = 3$, $M_{12} = 4$, $M_{21} = -2$, $M_{22} = 1$.",
             r"The cofactor is $A_{ij} = (-1)^{i+j}M_{ij}$.",
             r"$A_{11} = (-1)^{1+1}(3) = 3$ and $A_{12} = (-1)^{1+2}(4) = -4$.",
             r"$A_{21} = (-1)^{2+1}(-2) = 2$ and $A_{22} = (-1)^{2+2}(1) = 1$."],
      answer=r"Minors: $M_{11} = 3$, $M_{12} = 4$, $M_{21} = -2$, $M_{22} = 1$. Cofactors: $A_{11} = 3$, $A_{12} = -4$, $A_{21} = 2$, $A_{22} = 1$",
      video=Q_EG9,
      verify=["[M([[1, -2], [4, 3]]).minor(r, s) for r in range(2) for s in range(2)] == [3, 4, -2, 1]",
              "[M([[1, -2], [4, 3]]).cofactor(r, s) for r in range(2) for s in range(2)] == [3, -4, 2, 1]"]),
    q(qid="eg10", kind="example", page=85, level="easy",
      question=r"Find minors and cofactors of the elements $a_{11}$, $a_{21}$ in the determinant $\Delta = \begin{vmatrix}a_{11} & a_{12} & a_{13}\\a_{21} & a_{22} & a_{23}\\a_{31} & a_{32} & a_{33}\end{vmatrix}$.",
      steps=[r"By the definition of a minor, delete $R_1$ and $C_1$: $M_{11} = \begin{vmatrix}a_{22} & a_{23}\\a_{32} & a_{33}\end{vmatrix} = a_{22}a_{33} - a_{23}a_{32}$.",
             r"$A_{11} = (-1)^{1+1}M_{11} = a_{22}a_{33} - a_{23}a_{32}$",
             r"Delete $R_2$ and $C_1$: $M_{21} = \begin{vmatrix}a_{12} & a_{13}\\a_{32} & a_{33}\end{vmatrix} = a_{12}a_{33} - a_{13}a_{32}$.",
             r"$A_{21} = (-1)^{2+1}M_{21} = (-1)(a_{12}a_{33} - a_{13}a_{32}) = -a_{12}a_{33} + a_{13}a_{32}$"],
      answer=r"$M_{11} = A_{11} = a_{22}a_{33} - a_{23}a_{32}$; $M_{21} = a_{12}a_{33} - a_{13}a_{32}$ and $A_{21} = -a_{12}a_{33} + a_{13}a_{32}$",
      video=Q_EG10,
      verify=["eq(%s.minor(0, 0), f*l - g*k)" % GEN, "eq(%s.cofactor(0, 0), f*l - g*k)" % GEN,
              "eq(%s.minor(1, 0), b*l - c*k)" % GEN, "eq(%s.cofactor(1, 0), -b*l + c*k)" % GEN]),
    q(qid="eg11", kind="example", page=86, level="medium",
      question=r"Find minors and cofactors of the elements of the determinant $\begin{vmatrix}2 & -3 & 5\\6 & 0 & 4\\1 & 5 & -7\end{vmatrix}$ and verify that $a_{11}A_{31} + a_{12}A_{32} + a_{13}A_{33} = 0$.",
      steps=[r"$M_{11} = \begin{vmatrix}0 & 4\\5 & -7\end{vmatrix} = 0 - 20 = -20$, so $A_{11} = (-1)^{1+1}(-20) = -20$.",
             r"$M_{12} = \begin{vmatrix}6 & 4\\1 & -7\end{vmatrix} = -42 - 4 = -46$, so $A_{12} = (-1)^{1+2}(-46) = 46$.",
             r"$M_{13} = \begin{vmatrix}6 & 0\\1 & 5\end{vmatrix} = 30 - 0 = 30$, so $A_{13} = (-1)^{1+3}(30) = 30$.",
             r"$M_{21} = \begin{vmatrix}-3 & 5\\5 & -7\end{vmatrix} = 21 - 25 = -4$, so $A_{21} = (-1)^{2+1}(-4) = 4$.",
             r"$M_{22} = \begin{vmatrix}2 & 5\\1 & -7\end{vmatrix} = -14 - 5 = -19$, so $A_{22} = (-1)^{2+2}(-19) = -19$.",
             r"$M_{23} = \begin{vmatrix}2 & -3\\1 & 5\end{vmatrix} = 10 + 3 = 13$, so $A_{23} = (-1)^{2+3}(13) = -13$.",
             r"$M_{31} = \begin{vmatrix}-3 & 5\\0 & 4\end{vmatrix} = -12 - 0 = -12$, so $A_{31} = (-1)^{3+1}(-12) = -12$.",
             r"$M_{32} = \begin{vmatrix}2 & 5\\6 & 4\end{vmatrix} = 8 - 30 = -22$, so $A_{32} = (-1)^{3+2}(-22) = 22$.",
             r"$M_{33} = \begin{vmatrix}2 & -3\\6 & 0\end{vmatrix} = 0 + 18 = 18$, so $A_{33} = (-1)^{3+3}(18) = 18$.",
             r"Now $a_{11} = 2$, $a_{12} = -3$, $a_{13} = 5$, so $a_{11}A_{31} + a_{12}A_{32} + a_{13}A_{33} = 2(-12) + (-3)(22) + 5(18) = -24 - 66 + 90 = 0$."],
      answer=r"Minors: $M_{11} = -20$, $M_{12} = -46$, $M_{13} = 30$, $M_{21} = -4$, $M_{22} = -19$, $M_{23} = 13$, $M_{31} = -12$, $M_{32} = -22$, $M_{33} = 18$. Cofactors: $A_{11} = -20$, $A_{12} = 46$, $A_{13} = 30$, $A_{21} = 4$, $A_{22} = -19$, $A_{23} = -13$, $A_{31} = -12$, $A_{32} = 22$, $A_{33} = 18$. The required sum is $0$.",
      video=Q_EG11,
      verify=["[%s.minor(r, s) for r in range(3) for s in range(3)] == [-20, -46, 30, -4, -19, 13, -12, -22, 18]" % EG11,
              "[%s.cofactor(r, s) for r in range(3) for s in range(3)] == [-20, 46, 30, 4, -19, -13, -12, 22, 18]" % EG11,
              "2*(-12) + (-3)*22 + 5*18 == 0"]),

    # exercise 4.3
    q(qid="ex4.3.q1", kind="exercise", page=87, level="easy", assign="c",
      question="Write Minors and Cofactors of the elements of following determinants:\n"
               r"(i) $\begin{vmatrix}2 & -4\\0 & 3\end{vmatrix}$" "\n"
               r"(ii) $\begin{vmatrix}a & c\\b & d\end{vmatrix}$",
      steps=[r"For order two, deleting the row and column of an element leaves one entry, which is the minor. Then $A_{ij} = (-1)^{i+j}M_{ij}$.",
             r"(i) $M_{11} = 3$, $M_{12} = 0$, $M_{21} = -4$, $M_{22} = 2$.",
             r"So $A_{11} = 3$, $A_{12} = 0$, $A_{21} = 4$, $A_{22} = 2$.",
             r"(ii) Here $a_{12} = c$ and $a_{21} = b$. $M_{11} = d$, $M_{12} = b$, $M_{21} = c$, $M_{22} = a$.",
             r"So $A_{11} = d$, $A_{12} = -b$, $A_{21} = -c$, $A_{22} = a$."],
      answer=r"(i) Minors $M_{11} = 3$, $M_{12} = 0$, $M_{21} = -4$, $M_{22} = 2$; cofactors $A_{11} = 3$, $A_{12} = 0$, $A_{21} = 4$, $A_{22} = 2$. (ii) Minors $M_{11} = d$, $M_{12} = b$, $M_{21} = c$, $M_{22} = a$; cofactors $A_{11} = d$, $A_{12} = -b$, $A_{21} = -c$, $A_{22} = a$",
      video=Q_E1,
      verify=["[M([[2, -4], [0, 3]]).minor(r, s) for r in range(2) for s in range(2)] == [3, 0, -4, 2]",
              "[M([[2, -4], [0, 3]]).cofactor(r, s) for r in range(2) for s in range(2)] == [3, 0, 4, 2]",
              "[M([[a, c], [b, d]]).minor(r, s) for r in range(2) for s in range(2)] == [d, b, c, a]",
              "[M([[a, c], [b, d]]).cofactor(r, s) for r in range(2) for s in range(2)] == [d, -b, -c, a]"]),
    q(qid="ex4.3.q2", kind="exercise", page=87, level="medium", assign="c",
      question="Write Minors and Cofactors of the elements of following determinants:\n"
               r"(i) $\begin{vmatrix}1 & 0 & 0\\0 & 1 & 0\\0 & 0 & 1\end{vmatrix}$" "\n"
               r"(ii) $\begin{vmatrix}1 & 0 & 4\\3 & 5 & -1\\0 & 1 & 2\end{vmatrix}$",
      steps=[r"(i) Deleting the row and column of a diagonal element leaves the identity determinant of order two, of value $1$. Deleting for any other element leaves a determinant with a row or a column of zeros, of value $0$.",
             r"So $M_{11} = M_{22} = M_{33} = 1$ and all other minors are $0$.",
             r"The diagonal positions have even $i + j$, so $A_{11} = A_{22} = A_{33} = 1$ and all other cofactors are $0$.",
             r"(ii) $M_{11} = \begin{vmatrix}5 & -1\\1 & 2\end{vmatrix} = 11$, $M_{12} = \begin{vmatrix}3 & -1\\0 & 2\end{vmatrix} = 6$, $M_{13} = \begin{vmatrix}3 & 5\\0 & 1\end{vmatrix} = 3$.",
             r"$M_{21} = \begin{vmatrix}0 & 4\\1 & 2\end{vmatrix} = -4$, $M_{22} = \begin{vmatrix}1 & 4\\0 & 2\end{vmatrix} = 2$, $M_{23} = \begin{vmatrix}1 & 0\\0 & 1\end{vmatrix} = 1$.",
             r"$M_{31} = \begin{vmatrix}0 & 4\\5 & -1\end{vmatrix} = -20$, $M_{32} = \begin{vmatrix}1 & 4\\3 & -1\end{vmatrix} = -13$, $M_{33} = \begin{vmatrix}1 & 0\\3 & 5\end{vmatrix} = 5$.",
             r"Using $A_{ij} = (-1)^{i+j}M_{ij}$: $A_{11} = 11$, $A_{12} = -6$, $A_{13} = 3$, $A_{21} = 4$, $A_{22} = 2$, $A_{23} = -1$, $A_{31} = -20$, $A_{32} = 13$, $A_{33} = 5$."],
      answer=r"(i) $M_{11} = M_{22} = M_{33} = 1$, other minors $0$; the cofactors are the same. (ii) Minors: $M_{11} = 11$, $M_{12} = 6$, $M_{13} = 3$, $M_{21} = -4$, $M_{22} = 2$, $M_{23} = 1$, $M_{31} = -20$, $M_{32} = -13$, $M_{33} = 5$. Cofactors: $A_{11} = 11$, $A_{12} = -6$, $A_{13} = 3$, $A_{21} = 4$, $A_{22} = 2$, $A_{23} = -1$, $A_{31} = -20$, $A_{32} = 13$, $A_{33} = 5$",
      video=Q_E2,
      verify=["[M([[1, 0, 0], [0, 1, 0], [0, 0, 1]]).minor(r, s) for r in range(3) for s in range(3)] == [1, 0, 0, 0, 1, 0, 0, 0, 1]",
              "[M([[1, 0, 0], [0, 1, 0], [0, 0, 1]]).cofactor(r, s) for r in range(3) for s in range(3)] == [1, 0, 0, 0, 1, 0, 0, 0, 1]",
              "[%s.minor(r, s) for r in range(3) for s in range(3)] == [11, 6, 3, -4, 2, 1, -20, -13, 5]" % E2,
              "[%s.cofactor(r, s) for r in range(3) for s in range(3)] == [11, -6, 3, 4, 2, -1, -20, 13, 5]" % E2]),
    q(qid="ex4.3.q3", kind="exercise", page=87, level="medium", assign="b",
      question=r"Using Cofactors of elements of second row, evaluate $\Delta = \begin{vmatrix}5 & 3 & 8\\2 & 0 & 1\\1 & 2 & 3\end{vmatrix}$.",
      hints=[r"Which three products make up the expansion along $R_2$ in cofactor form?",
             r"Find each cofactor: delete row $2$ and the column of the element, then attach the sign of the position.",
             r"The signs along row $2$ are $-, +, -$. Add the three products after the cofactors are ready."],
      errors=[(r"$\Delta = -7$", r"The signs of the second row have been taken as $+, -, +$. Position $(2, 1)$ has an odd sum, so it is negative."),
              (r"Adding $a_{21}M_{21} + a_{22}M_{22} + a_{23}M_{23}$", r"The expansion uses cofactors, not minors. Multiply each minor by $(-1)^{i+j}$ first.")],
      steps=[r"$A_{21} = (-1)^{2+1}\begin{vmatrix}3 & 8\\2 & 3\end{vmatrix} = -(9 - 16) = 7$",
             r"$A_{22} = (-1)^{2+2}\begin{vmatrix}5 & 8\\1 & 3\end{vmatrix} = 15 - 8 = 7$",
             r"$A_{23} = (-1)^{2+3}\begin{vmatrix}5 & 3\\1 & 2\end{vmatrix} = -(10 - 3) = -7$",
             r"$\Delta = a_{21}A_{21} + a_{22}A_{22} + a_{23}A_{23} = 2(7) + 0(7) + 1(-7) = 7$"],
      answer=r"$\Delta = 7$", video=Q_E3,
      verify=["[M([[5, 3, 8], [2, 0, 1], [1, 2, 3]]).cofactor(1, s) for s in range(3)] == [7, 7, -7]",
              "M([[5, 3, 8], [2, 0, 1], [1, 2, 3]]).det() == 7"]),
    q(qid="ex4.3.q4", kind="exercise", page=87, level="hard", assign="a",
      question=r"Using Cofactors of elements of third column, evaluate $\Delta = \begin{vmatrix}1 & x & yz\\1 & y & zx\\1 & z & xy\end{vmatrix}$.",
      steps=[r"$A_{13} = (-1)^{1+3}\begin{vmatrix}1 & y\\1 & z\end{vmatrix} = z - y$",
             r"$A_{23} = (-1)^{2+3}\begin{vmatrix}1 & x\\1 & z\end{vmatrix} = -(z - x) = x - z$",
             r"$A_{33} = (-1)^{3+3}\begin{vmatrix}1 & x\\1 & y\end{vmatrix} = y - x$",
             r"$\Delta = a_{13}A_{13} + a_{23}A_{23} + a_{33}A_{33} = yz(z - y) + zx(x - z) + xy(y - x)$",
             r"Group by powers of $x$: $\Delta = x^2(z - y) - x(z^2 - y^2) + yz(z - y)$.",
             r"$= (z - y)[x^2 - x(y + z) + yz] = (z - y)(x - y)(x - z)$",
             r"Rearranging the signs, $\Delta = (x - y)(y - z)(z - x)$."],
      answer=r"$\Delta = (x - y)(y - z)(z - x)$", video=Q_E4,
      verify=["[M([[1, x, y*z], [1, y, z*x], [1, z, x*y]]).cofactor(r, 2) for r in range(3)] == [z - y, x - z, y - x]",
              "eq(M([[1, x, y*z], [1, y, z*x], [1, z, x*y]]).det(), (x - y)*(y - z)*(z - x))"]),
    q(qid="ex4.3.q5", kind="exercise", page=87, level="medium", assign="b",
      question=r"If $\Delta = \begin{vmatrix}a_{11} & a_{12} & a_{13}\\a_{21} & a_{22} & a_{23}\\a_{31} & a_{32} & a_{33}\end{vmatrix}$ and $A_{ij}$ is Cofactors of $a_{ij}$, then value of $\Delta$ is given by" "\n"
               r"(A) $a_{11}A_{31} + a_{12}A_{32} + a_{13}A_{33}$" "\n"
               r"(B) $a_{11}A_{11} + a_{12}A_{21} + a_{13}A_{31}$" "\n"
               r"(C) $a_{21}A_{11} + a_{22}A_{12} + a_{23}A_{13}$" "\n"
               r"(D) $a_{11}A_{11} + a_{21}A_{21} + a_{31}A_{31}$",
      hints=[r"In a correct expansion, how are the suffixes of each element and its cofactor related?",
             r"The elements used must all come from one row or from one column.",
             r"What is the value of a sum in which one row is paired with the cofactors of a different row?"],
      errors=[(r"(A)", r"These are the elements of row $1$ with the cofactors of row $3$. Such a sum is $0$."),
              (r"(B)", r"Compare suffixes term by term: $a_{12}$ is paired with $A_{21}$ and $a_{13}$ with $A_{31}$. Each element needs its own cofactor.")],
      steps=[r"$\Delta$ is the sum of the products of the elements of any one row or column with their own cofactors.",
             r"(A) and (C) pair the elements of a row with the cofactors of another row, so each equals $0$.",
             r"(B) pairs the elements of $R_1$ with the cofactors of $C_1$, so the suffixes do not match. It is not $\Delta$ in general.",
             r"(D) is the expansion along $C_1$: each element of the first column is multiplied by its own cofactor.",
             r"Hence the correct option is (D)."],
      answer=r"(D) $a_{11}A_{11} + a_{21}A_{21} + a_{31}A_{31}$", video=Q_E5,
      verify=["eq(sum(%s[r, 0]*%s.cofactor(r, 0) for r in range(3)), %s.det())" % (GEN, GEN, GEN),
              "eq(sum(%s[0, s]*%s.cofactor(2, s) for s in range(3)), 0)" % (GEN, GEN),
              "eq(sum(%s[1, s]*%s.cofactor(0, s) for s in range(3)), 0)" % (GEN, GEN),
              "M([[1, 1, 0], [0, 1, 0], [0, 0, 1]])[0, 0]*M([[1, 1, 0], [0, 1, 0], [0, 0, 1]]).cofactor(0, 0) + M([[1, 1, 0], [0, 1, 0], [0, 0, 1]])[0, 1]*M([[1, 1, 0], [0, 1, 0], [0, 0, 1]]).cofactor(1, 0) + M([[1, 1, 0], [0, 1, 0], [0, 0, 1]])[0, 2]*M([[1, 1, 0], [0, 1, 0], [0, 0, 1]]).cofactor(2, 0) != M([[1, 1, 0], [0, 1, 0], [0, 0, 1]]).det()"]),
]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name="Minors", sections=["4.4"],
        objective="Find the minor of any element of a determinant.",
        summary="The minor of an element, obtained by deleting its row and column, and the order of a minor.",
        concepts=[
            concept(
                name="The Minor of an Element", role="formalise", pages="84", videos=[V301], diagrams=[I_MINOR],
                objective="Define the minor of an element and compute it for a chosen position.", bloom="Apply",
                refs=["Definition 1", "Remark: order of a minor"], key_terms=["minor", "order of a minor"],
                blocks=[
                    ("hook", "Expanding a determinant of order three produces small determinants again and again. Can each of them be given a name and an address, so that the whole expansion fits on one short line?"),
                    ("explore", r"Take $\begin{vmatrix}7 & 2 & 5\\1 & 4 & 3\\6 & 8 & 9\end{vmatrix}$." "\n"
                                "Cross out the row and the column that contain the entry in row 1, column 2, and evaluate what is left. Do the same for the central entry. How many such small determinants does this determinant have?"),
                    ("text", "In this section we learn to write the expansion of a determinant in a compact form, using minors and cofactors."),
                    ("definition", r"Definition. The minor of an element $a_{ij}$ of a determinant is the determinant obtained by deleting its $i$th row and $j$th column, in which the element $a_{ij}$ lies. The minor of $a_{ij}$ is denoted by $M_{ij}$."),
                    ("text", "In plain words: stand on an element, wipe out its row and its column, and keep what survives, in the same arrangement. There is one minor for every element, so a determinant of order three has nine." "\n"
                             r"In the determinant you explored, $M_{12} = \begin{vmatrix}1 & 3\\6 & 9\end{vmatrix} = -9$ and $M_{22} = \begin{vmatrix}7 & 5\\6 & 9\end{vmatrix} = 33$."),
                    ("remark", r"Remark. The minor of an element of a determinant of order $n$ $(n \ge 2)$ is a determinant of order $n - 1$." "\n"
                               "The reason is that exactly one row and one column are removed. For order two, each minor is a determinant of order one, that is, the remaining entry itself, sign included."),
                    ("teaching_example", r"Partly worked. In the determinant above, find the minor of the element $8$." "\n"
                                         r"Step 1: $8$ lies in row ____ and column ____, so we want $M$ with these suffixes." "\n"
                                         r"Step 2: deleting that row and column leaves $\begin{vmatrix}7 & 5\\1 & 3\end{vmatrix}$." "\n"
                                         "Step 3: its value is ____.\n"
                                         r"Check: row $3$, column $2$, and $M_{32} = 21 - 5 = 16$."),
                    ("note", r"The value of the element itself never enters its own minor. Changing $a_{ij}$ leaves $M_{ij}$ unchanged."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg8"], summary="Finding the minor of one element."),
    topic(
        name="Cofactors", sections=["4.4"],
        objective="Obtain cofactors from minors with the correct signs.",
        summary="The cofactor of an element is its minor with a sign decided by its position.",
        concepts=[
            concept(
                name="The Cofactor of an Element", role="formalise", pages="84 to 85", videos=[V302], diagrams=[I_COFACTOR],
                objective="Define the cofactor of an element and distinguish it from the minor.", bloom="Understand",
                refs=["Definition 2"], misconceptions=["MC5"], key_terms=["cofactor", "position sign"],
                blocks=[
                    ("explore", r"Expanding $\begin{vmatrix}6 & 1\\5 & 3\end{vmatrix}$ along $R_1$ reads $6(3) - 1(5)$. For each of $6$ and $1$, write the number that multiplies it, including its sign. Now expand along $R_2$ and do the same for $5$ and $3$. How is each multiplier related to the minor of that element?"),
                    ("definition", r"Definition. The cofactor of an element $a_{ij}$, denoted by $A_{ij}$, is defined by $A_{ij} = (-1)^{i+j}M_{ij}$, where $M_{ij}$ is the minor of $a_{ij}$."),
                    ("text", r"So $A_{ij} = M_{ij}$ when $i + j$ is even, and $A_{ij} = -M_{ij}$ when $i + j$ is odd." "\n"
                             "Do not confuse the capital letters: $A$ alone names a matrix, while $A_{ij}$ with two suffixes is a number, the cofactor."),
                    ("teaching_example", r"Partly worked. Take $\begin{vmatrix}4 & 7\\-3 & 2\end{vmatrix}$." "\n"
                                         r"Minors: $M_{11} = 2$, $M_{12} = -3$, $M_{21} =$ ____, $M_{22} =$ ____." "\n"
                                         r"Cofactors: $A_{11} = 2$, $A_{12} =$ ____, $A_{21} =$ ____, $A_{22} =$ ____." "\n"
                                         r"Check: $M_{21} = 7$, $M_{22} = 4$; $A_{12} = 3$, $A_{21} = -7$, $A_{22} = 4$."),
                    ("watch_for", r"The minor and the cofactor of an element are not the same thing. In $\begin{vmatrix}5 & 2\\3 & 4\end{vmatrix}$ the minor of $a_{12}$ is $M_{12} = 3$, but its cofactor is $A_{12} = -3$."),
                    ("note", "The sign in a cofactor comes from the position alone. A cofactor can be positive although its minor is negative."),
                    ("explore", "Now open the tool What a Cofactor Measures. Move one entry of a determinant of order three, watch its value, and look for what the minor and the cofactor of that entry have to do with the change."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg9", "eg10"], summary="Writing minors and cofactors for determinants of orders two and three."),
    topic(
        name="Expanding with Cofactors", sections=["4.4"],
        objective="Use cofactors to expand a determinant and know what mismatched cofactors give.",
        summary="A determinant is the sum of the elements of a line times their own cofactors, while the cofactors of another line give zero.",
        concepts=[
            concept(
                name="A Determinant Through Cofactors", role="derive", pages="85", videos=[V303], diagrams=[I_PAIRS],
                objective="Prove that a determinant equals the sum of the products of the elements of any row or column with their cofactors.",
                bloom="Evaluate", refs=["P: expansion by cofactors", "Proof: expansion by cofactors"],
                key_terms=["cofactor expansion"],
                blocks=[
                    ("explore", r"For $\Delta = \begin{vmatrix}2 & 1 & 0\\3 & -1 & 4\\5 & 2 & 6\end{vmatrix}$, evaluate $\Delta$ along $R_1$. Then find the cofactors of the second row and compute $a_{21}A_{21} + a_{22}A_{22} + a_{23}A_{23}$. Compare."),
                    ("proof", r"Expanding the general determinant of order three along $R_1$, we have" "\n"
                              r"$\Delta = (-1)^{1+1}a_{11}\begin{vmatrix}a_{22} & a_{23}\\a_{32} & a_{33}\end{vmatrix} + (-1)^{1+2}a_{12}\begin{vmatrix}a_{21} & a_{23}\\a_{31} & a_{33}\end{vmatrix} + (-1)^{1+3}a_{13}\begin{vmatrix}a_{21} & a_{22}\\a_{31} & a_{32}\end{vmatrix}$" "\n"
                              r"Each small determinant is the minor of the element in front of it, and the power of $-1$ beside it turns that minor into the cofactor. So" "\n"
                              r"$\Delta = a_{11}A_{11} + a_{12}A_{12} + a_{13}A_{13}$," "\n"
                              r"where $A_{ij}$ is the cofactor of $a_{ij}$. This is the sum of the products of the elements of $R_1$ with their corresponding cofactors."),
                    ("text", r"In the same way $\Delta$ can be calculated by the other five expansions, along $R_2$, $R_3$, $C_1$, $C_2$ and $C_3$, since all six give the same value:" "\n"
                             r"$\Delta = a_{21}A_{21} + a_{22}A_{22} + a_{23}A_{23} = a_{31}A_{31} + a_{32}A_{32} + a_{33}A_{33}$" "\n"
                             r"$\Delta = a_{11}A_{11} + a_{21}A_{21} + a_{31}A_{31} = a_{12}A_{12} + a_{22}A_{22} + a_{32}A_{32} = a_{13}A_{13} + a_{23}A_{23} + a_{33}A_{33}$"),
                    ("theorem", r"Hence $\Delta$ equals the sum of the products of the elements of any row (or column) with their corresponding cofactors."),
                    ("teaching_example", r"Partly worked. Expand $\begin{vmatrix}4 & 1 & 2\\3 & 5 & 0\\1 & 2 & 6\end{vmatrix}$ down $C_3$." "\n"
                                         r"Step 1: $\Delta = a_{13}A_{13} + a_{23}A_{23} + a_{33}A_{33}$, and the middle term vanishes because ____." "\n"
                                         r"Step 2: $A_{13} = \begin{vmatrix}3 & 5\\1 & 2\end{vmatrix} =$ ____ and $A_{33} = \begin{vmatrix}4 & 1\\3 & 5\end{vmatrix} =$ ____." "\n"
                                         r"Step 3: $\Delta = 2 \times$ (____) $+ 6 \times$ (____) $=$ ____." "\n"
                                         r"Check: $a_{23} = 0$; $A_{13} = 1$, $A_{33} = 17$; $\Delta = 2 + 102 = 104$."),
                ],
            ),
            concept(
                name="Cofactors of Another Row", role="derive", pages="85", videos=[V304], diagrams=[I_CROSSROW],
                objective="Prove that the elements of one row or column with the cofactors of another add up to zero.",
                bloom="Analyse", refs=["P: other cofactors give zero", "Proof: other cofactors give zero"],
                misconceptions=["MC6"], key_terms=["identical rows", "zero sum"],
                blocks=[
                    ("explore", r"Again take $\begin{vmatrix}2 & 1 & 0\\3 & -1 & 4\\5 & 2 & 6\end{vmatrix}$. Find $A_{21}$, $A_{22}$, $A_{23}$. Now pair them with the wrong row: compute $a_{11}A_{21} + a_{12}A_{22} + a_{13}A_{23}$."),
                    ("predict", r"What do you expect for $a_{31}A_{21} + a_{32}A_{22} + a_{33}A_{23}$? Decide first. Check: with $A_{21} = -6$, $A_{22} = 12$, $A_{23} = 1$ the sum is $5(-6) + 2(12) + 6(1) = 0$."),
                    ("explore", "Then open the tool Any Row Against Fixed Cofactors. Predict first, then feed other numbers to the same cofactors and ask what each sum really is."),
                    ("theorem", "If the elements of a row (or column) are multiplied with the cofactors of any other row (or column), then their sum is zero."),
                    ("proof", r"Take the sum $a_{11}A_{21} + a_{12}A_{22} + a_{13}A_{23}$ for the general determinant." "\n"
                              r"Writing each cofactor in full, it is" "\n"
                              r"$a_{11}(-1)^{2+1}\begin{vmatrix}a_{12} & a_{13}\\a_{32} & a_{33}\end{vmatrix} + a_{12}(-1)^{2+2}\begin{vmatrix}a_{11} & a_{13}\\a_{31} & a_{33}\end{vmatrix} + a_{13}(-1)^{2+3}\begin{vmatrix}a_{11} & a_{12}\\a_{31} & a_{32}\end{vmatrix}$" "\n"
                              r"The cofactors $A_{21}$, $A_{22}$, $A_{23}$ do not involve the second row at all. So this is exactly the expansion along $R_2$ of the determinant whose second row has been replaced by the first:" "\n"
                              r"$\begin{vmatrix}a_{11} & a_{12} & a_{13}\\a_{11} & a_{12} & a_{13}\\a_{31} & a_{32} & a_{33}\end{vmatrix}$"),
                    ("derivation", r"This determinant has two identical rows. To see that its value is $0$, expand it along $R_3$:" "\n"
                                   r"$a_{31}\begin{vmatrix}a_{12} & a_{13}\\a_{12} & a_{13}\end{vmatrix} - a_{32}\begin{vmatrix}a_{11} & a_{13}\\a_{11} & a_{13}\end{vmatrix} + a_{33}\begin{vmatrix}a_{11} & a_{12}\\a_{11} & a_{12}\end{vmatrix}$" "\n"
                                   r"Each determinant of order two has equal rows, so it has the form $pq - pq = 0$. Therefore the whole sum is $0$:" "\n"
                                   r"$a_{11}A_{21} + a_{12}A_{22} + a_{13}A_{23} = 0$"),
                    ("text", r"The same argument works for any two different rows: copy one row into the other and expand along the third row. For two different columns, copy one column into the other and expand along the third column."),
                    ("watch_for", r"It is false that any row with any cofactors adds up to $\Delta$. In $\begin{vmatrix}5 & 2\\3 & 4\end{vmatrix} = 14$, using the cofactors of the second row with the first row gives $a_{11}A_{21} + a_{12}A_{22} = 5(-2) + 2(5) = 0$."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg11"], summary="All minors and cofactors of a determinant of order three and a mismatched sum."),
    qtopic(group="Exercise 4.3", qids=["ex4.3.q1", "ex4.3.q2", "ex4.3.q3", "ex4.3.q4", "ex4.3.q5"],
           summary="Writing minors and cofactors and evaluating determinants through them."),
    topic(
        name="Look Back: Cofactors", sections=["4.4"],
        objective="Summarise minors, cofactors and the two sums and test yourself against common mistakes.",
        summary="Key ideas on minors and cofactors, two common mistakes with counter examples, and a self check.",
        concepts=[
            concept(
                name="Key Ideas on Cofactors", role="reflect", pages="84 to 87", videos=[V305], diagrams=[I_KEY],
                misconceptions=["MC5", "MC6"], key_terms=["minor", "cofactor", "expansion"],
                blocks=[
                    ("summary", r"The minor $M_{ij}$ is the determinant left after deleting row $i$ and column $j$; for order $n \ge 2$ it has order $n - 1$." "\n"
                                r"The cofactor is $A_{ij} = (-1)^{i+j}M_{ij}$." "\n"
                                "The elements of any row or column, times their own cofactors, add up to the determinant.\n"
                                "The elements of a row or column, times the cofactors of a different row or column, add up to zero."),
                    ("watch_for", r"Mistake: the minor and the cofactor are the same." "\n"
                                  r"Counter example: in $\begin{vmatrix}5 & 2\\3 & 4\end{vmatrix}$, $M_{12} = 3$ but $A_{12} = -3$."),
                    ("watch_for", r"Mistake: any row times any row of cofactors gives $\Delta$." "\n"
                                  r"Counter example: in $\begin{vmatrix}5 & 2\\3 & 4\end{vmatrix} = 14$, $a_{11}A_{21} + a_{12}A_{22} = 0$."),
                    ("checklist", "I can find the minor of any element.\n"
                                  "I can turn a minor into a cofactor with the right sign.\n"
                                  "I can expand a determinant through the cofactors of a chosen line.\n"
                                  "I can explain why mismatched cofactors give zero."),
                ],
            ),
        ],
    ),
]

# ------------------------------------------------------------------ diagram decisions
ARITH = "LATEX_ARITHMETIC: determinants, minors and cofactors are typeset as text; no figure is referred to or asked for"
DECISIONS = {qid: ("none", "none", ARITH) for qid in
             ["eg8", "eg9", "eg10", "eg11", "ex4.3.q1", "ex4.3.q2", "ex4.3.q3", "ex4.3.q4", "ex4.3.q5"]}

MODULE = module(
    mid="M3", title="Minors and Cofactors", short="Minors and Cofactors", sections="4.4", pages="84 to 87",
    summary="The minor and cofactor of an element, the expansion of a determinant through cofactors, and why the cofactors of another row or column give zero.",
    objectives=[
        "Define and compute the minor of an element.",
        "Define and compute the cofactor of an element.",
        "Expand a determinant using the cofactors of any row or column.",
        "Explain why elements of one line with cofactors of another add up to zero.",
    ],
    success=[
        "I can write all minors and cofactors of a determinant of order two or three.",
        "I can evaluate a determinant using the cofactors of a stated row or column.",
        "I can tell at a glance whether a sum of products equals the determinant or zero.",
    ],
    minutes=150,
    recall=[
        (r"With what sign does the position in row $2$, column $3$ enter an expansion?",
         r"$(-1)^{2+3} = -1$, a minus sign.", "previous modules"),
        (r"Evaluate $\begin{vmatrix}4 & 1\\2 & 3\end{vmatrix}$.", r"$10$", "previous modules"),
        (r"Write the transpose of $\begin{bmatrix}1 & 2\\3 & 4\end{bmatrix}$.",
         r"$\begin{bmatrix}1 & 3\\2 & 4\end{bmatrix}$", "Class 12, Matrices"),
    ],
    progression={
        "Hook": ("Can every small determinant of an expansion be given a name and an address?", "Card: The Minor of an Element"),
        "Recall": ("Position signs, a determinant of order two and the transpose.", "Recall block of the first card"),
        "Explore": ("Students delete rows and columns, split a term into sign and minor, and test matched and mismatched cofactors.", "Explore and predict blocks"),
        "Understand": ("Minor and cofactor seen on numerical determinants.", "Videos C4-V301 and C4-V302"),
        "Formalise": ("Definitions of minor and cofactor and the remark on the order of a minor.", "Teaching cards"),
        "Derive and Prove": ("Cofactor form of the expansion and the zero sum with cofactors of another row.", "Videos C4-V303 and C4-V304"),
        "Apply": ("Solved examples on minors, cofactors and a mismatched sum.", "Examples 8 to 11, videos C4-V351 to C4-V354, partly worked examples"),
        "Practise": ("Writing minors and cofactors and evaluating through a stated line.", "Exercise 4.3 questions 1 to 5"),
        "Challenge": ("The determinant with letters that factorises and the choice among four sums.", "Exercise 4.3 questions 4 and 5"),
        "Reflect": ("Summary and two mistakes with counter examples.", "Look Back card, video C4-V305"),
    },
    misconceptions=["MC5", "MC6"],
    topics=TOPICS,
    questions=QUESTIONS,
    diagram_decisions=DECISIONS,
)
