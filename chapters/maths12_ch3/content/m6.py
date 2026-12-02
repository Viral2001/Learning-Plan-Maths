# -*- coding: utf-8 -*-
"""Class 12, Chapter 3, Module 6: Invertible matrices (3.7)."""
from dsl import module, topic, qtopic, concept, q, video, tool15, diagram


def L(*lines):
    return "\n".join(lines)


# ------------------------------------------------------------------------------------------ videos
V601 = video(
    vid="C3-V601", title="Undoing a matrix: what an inverse is",
    concept="Definition of the inverse of a square matrix and which matrices can have one", pages="68 to 69",
    objective="Explain what the inverse of a matrix is, verify one, and say why only square matrices can have an inverse.",
    category="Concept explanation",
    scenes=[
        ("0:00-0:50", "To undo multiplication by 5 we multiply by one fifth, because the two give 1. A pair of numbers has been hidden by multiplying with a matrix. What would undo that?",
         r"$5 \times \frac{1}{5} = 1$, then $\begin{bmatrix}2 & 3\\1 & 2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix} = \begin{bmatrix}13\\8\end{bmatrix}$."),
        ("0:50-1:40", "The identity matrix plays the part of 1. So we look for a matrix B that gives the identity with A, whichever side it stands on. Such a B is the inverse of A.",
         r"$AB = BA = I$, then the name $B = A^{-1}$ and the word invertible."),
        ("1:40-2:50", "Take this A and this B. Multiply AB row by column. Then multiply BA. Both give the identity, so each is the inverse of the other.",
         r"$\begin{bmatrix}2 & 3\\1 & 2\end{bmatrix}\begin{bmatrix}2 & -3\\-1 & 2\end{bmatrix} = \begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$ with each entry's row times column shown, then the other order."),
        ("2:50-3:50", "Why must A be square? AB and BA must both exist and must be equal. If A has m rows and n columns, B must be n by m, and then AB is m by m while BA is n by n.",
         r"Order diagram: $(m \times n)(n \times m) = m \times m$ and $(n \times m)(m \times n) = n \times n$, so $m = n$."),
        ("3:50-5:00", "Being square is not enough. This matrix has a row of zeros, so every product A times B has a row of zeros. It can never be the identity.",
         r"$\begin{bmatrix}1 & 0\\0 & 0\end{bmatrix}\begin{bmatrix}a & b\\c & d\end{bmatrix} = \begin{bmatrix}a & b\\0 & 0\end{bmatrix} \ne I$."),
    ],
    equations=[r"$AB = BA = I$", r"$B = A^{-1}$ and $A = B^{-1}$"],
    examples=["none: concept only"],
    pauses=[
        ("1:45", r"Before the video does it, compute the entry in row 2, column 2 of $AB$.", r"$(1)(-3) + (2)(2) = 1$"),
        ("3:55", r"Can any $2 \times 2$ matrix $B$ make $\begin{bmatrix}1 & 0\\0 & 0\end{bmatrix}B = I$? Give a reason.",
         "No. The second row of the product is always zero."),
    ],
    takeaway=r"$B$ is the inverse of $A$ when $AB = BA = I$; only square matrices can have one, and not all of them do.", minutes=5,
    post_check=[
        (r"If $AB = BA = I$, what is $B^{-1}$?", r"$A$"),
        (r"Can a $3 \times 2$ matrix have an inverse?", "No"),
        (r"Does every square matrix have an inverse?", "No"),
    ],
    summary=r"The idea of undoing a multiplication leads to the definition of $A^{-1}$, checked on a $2 \times 2$ pair, followed by why the matrix must be square and why some square matrices still have no inverse.")

V602 = video(
    vid="C3-V602", title="Only one inverse, and the order reverses",
    concept="Theorem 3 (uniqueness) and Theorem 4 (inverse of a product)", pages="69",
    objective="Prove that an inverse is unique and that the inverse of a product is the product of the inverses in reverse order.",
    category="Mathematical derivations and proofs",
    scenes=[
        ("0:00-0:40", "Could one matrix have two different inverses? Suppose B and C both work and see what happens.",
         r"Two boxes: $AB = BA = I$ and $AC = CA = I$."),
        ("0:40-2:10", "Start from B. Multiply by the identity, replace the identity by A C, move the brackets, and the identity appears again. B turns into C.",
         r"$B = BI = B(AC) = (BA)C = IC = C$, each equals sign labelled with its reason."),
        ("2:10-3:10", "You put on socks and then shoes. To undo this you take off the shoes first. A product of matrices is undone in the same reversed order.",
         r"Arrows: apply $B$ then $A$; undo with $A^{-1}$ then $B^{-1}$."),
        ("3:10-4:40", "Here is the proof line by line. Start from AB times its inverse. Pre-multiply by A inverse, simplify, then pre-multiply by B inverse.",
         r"$(AB)(AB)^{-1} = I$ down to $(AB)^{-1} = B^{-1}A^{-1}$, with 'pre-multiply' marked on the left side each time."),
        ("4:40-6:00", "That proof assumed AB has an inverse. A direct check shows it does: multiply AB by B inverse A inverse in both orders and watch the middle pairs collapse to the identity.",
         r"$(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = I$ and $(B^{-1}A^{-1})(AB) = B^{-1}(A^{-1}A)B = I$."),
    ],
    equations=[r"$B = B(AC) = (BA)C = C$", r"$(AB)^{-1} = B^{-1}A^{-1}$"],
    examples=["none: concept only"],
    pauses=[
        ("0:50", r"Which fact about $I$ lets us write $B = BI$, and what can replace $I$ here?", r"$BI = B$, and $I = AC$."),
        ("3:50", r"After pre-multiplying by $A^{-1}$, what is left on the left side?", r"$B(AB)^{-1}$"),
    ],
    takeaway=r"An invertible matrix has exactly one inverse, and $(AB)^{-1} = B^{-1}A^{-1}$.", minutes=6,
    post_check=[
        (r"Which law of multiplication turns $B(AC)$ into $(BA)C$?", "The associative law"),
        (r"$(AB)^{-1}$ equals which product?", r"$B^{-1}A^{-1}$"),
    ],
    summary=r"Uniqueness of the inverse is proved in one chain of equalities, and the reversal law for the inverse of a product is proved and then checked in both orders.")

# ------------------------------------------------------------------------------------------ tools
T601 = tool15(
    tid="C3-T601", title="Inverse Hunter", concept="Searching for a matrix B with AB = BA = I", pages="68 to 69",
    objective="Search for the inverse of a 2 by 2 matrix, decide when none exists and test the order of inverses of a product.",
    purpose="This tool makes the two conditions AB = I and BA = I, and the existence of matrices with no inverse, visible.",
    tool_type="Algebraic operation explorer", stage="Explore",
    interface=[
        r"A card for matrix $A$ chosen from five cards: $\begin{bmatrix}2 & 3\\1 & 2\end{bmatrix}$, $\begin{bmatrix}4 & 3\\3 & 2\end{bmatrix}$, $\begin{bmatrix}1 & 1\\0 & 1\end{bmatrix}$, $\begin{bmatrix}1 & 0\\0 & 0\end{bmatrix}$ and $\begin{bmatrix}1 & 2\\2 & 4\end{bmatrix}$.",
        r"A $2 \times 2$ matrix $B$ with four inputs and plus and minus steppers, accepting integers and fractions.",
        r"Two live panels $AB$ and $BA$; tapping an entry shows the row and the column that made it.",
        r"The target $I$ beside each panel, with every entry labelled 'on target' or 'off'.",
        r"Button 'No inverse exists', which asks the student to pick the reason from a list.",
        r"Product mode, unlocked after two inverses are found: choose two solved cards $A_1$ and $A_2$ and compare $(A_1A_2)(A_1^{-1}A_2^{-1})$ with $(A_1A_2)(A_2^{-1}A_1^{-1})$.",
    ],
    actions=[
        r"Choose a card and predict whether an inverse exists.",
        r"Adjust one column of $B$ at a time until the matching column of $AB$ is on target.",
        r"When $AB = I$, check $BA$.",
        r"For a card where the search fails, press 'No inverse exists' and choose a reason.",
        r"In Product mode, predict which order of inverses gives $I$ and test it.",
    ],
    predict=[
        r"If you change only the first column of $B$, which entries of $AB$ can change?",
        r"Can a matrix with a row of zeros have an inverse?",
        r"For two solved cards, which of $A_1^{-1}A_2^{-1}$ and $A_2^{-1}A_1^{-1}$ will undo $A_1A_2$?",
    ],
    notice=r"$B$ is the inverse of $A$ only when $AB$ and $BA$ are both $I$; some square matrices have no inverse at all; and the inverse of a product uses the two inverses in reverse order.",
    feedback=[
        ("AB and BA both on target", r"Correct: this $B$ is $A^{-1}$, and $A$ is $B^{-1}$. Could a different $B$ also work?"),
        ("Only some entries of AB on target", r"Work one column at a time. Which two equations involve the two entries of column $1$ of $B$?"),
        ("B built from the reciprocals of the entries of A", r"Look at one entry of $AB$: it is a row times a column, so reciprocals do not undo it."),
        ("'No inverse exists' pressed for an invertible card", r"Try again. Write the two equations for the first column of $B$; do they have a solution?"),
        ("'No inverse exists' for the last two cards with a correct reason", r"Correct. Look at the rows of $AB$: they cannot match the rows of $I$, whatever $B$ you choose."),
        ("Order A1 inverse then A2 inverse chosen in Product mode", r"The inner matrices do not meet their partners. Which factor should stand next to $A_2$?"),
    ],
    challenge=r"Find the inverse of $\begin{bmatrix}1 & t\\0 & 1\end{bmatrix}$ for several values of $t$, then state and check the inverse for a general $t$.",
    rules=[
        r"$B = A^{-1}$ exactly when $AB = I$ and $BA = I$; exact fraction arithmetic.",
        r"Inverses of the first three cards: $\begin{bmatrix}2 & -3\\-1 & 2\end{bmatrix}$, $\begin{bmatrix}-2 & 3\\3 & -4\end{bmatrix}$, $\begin{bmatrix}1 & -1\\0 & 1\end{bmatrix}$.",
        r"For $\begin{bmatrix}1 & 0\\0 & 0\end{bmatrix}$ the second row of $AB$ is always zero.",
        r"For $\begin{bmatrix}1 & 2\\2 & 4\end{bmatrix}$ the second row of $AB$ is always twice the first, which no pair of rows of $I$ satisfies.",
        r"$(A_1A_2)^{-1} = A_2^{-1}A_1^{-1}$; if the two chosen matrices commute, both orders give $I$ and the tool must say so.",
        r"Only square matrices are offered, with a note that a rectangular matrix has no inverse. No determinant or row operation method appears anywhere.",
    ],
    accessibility="Large steppers and a numeric keypad; 'on target' and 'off' written as words with a tick or cross, not colour alone; the two panels stack on a narrow screen.",
    minutes=8)

# ------------------------------------------------------------------------------------------ questions
EX = [
    q(qid="ex3.4.q1", kind="exercise", page=69, level="easy", assign="b",
      question=L(r"Matrices $A$ and $B$ will be inverse of each other only if",
                 r"(A) $AB = BA$",
                 r"(B) $AB = BA = 0$",
                 r"(C) $AB = 0$, $BA = I$",
                 r"(D) $AB = BA = I$"),
      hints=[r"Recall the definition. Which matrix plays the part that $1$ plays for numbers?",
             r"Check each option against both products, $AB$ and $BA$."],
      errors=[(r"Choosing $AB = BA$", r"Commuting is not enough: $A = B = 2I$ gives $AB = BA = 4I$, which is not $I$."),
              (r"Choosing $AB = 0$, $BA = I$", r"Both products must be $I$. These two conditions cannot even hold together: $BA = I$ gives $B = (BA)B = B(AB)$, which would be $O$ if $AB = O$.")],
      steps=[r"By Definition 6, $B$ is the inverse of the square matrix $A$ when $AB = BA = I$.",
             r"The definition is symmetric in the two matrices, so then $A$ is also the inverse of $B$.",
             r"Options (A), (B) and (C) do not require both products to equal $I$."],
      answer=r"(D) $AB = BA = I$",
      verify=["eq(M([[2,3],[1,2]])*M([[2,-3],[-1,2]]), eye(2)) and eq(M([[2,-3],[-1,2]])*M([[2,3],[1,2]]), eye(2))",
              "not eq((2*eye(2))*(2*eye(2)), eye(2))"]),
]

OWN = [
]

# ------------------------------------------------------------------------------------------ teaching cards
C_HOOK = concept(
    name="Can a Matrix Be Undone?", role="hook", pages="68",
    key_terms=["undoing a multiplication"],
    blocks=[
        ("hook", L(r"A pair of numbers $x$, $y$ has been hidden by a matrix multiplication:",
                   r"$\begin{bmatrix}2 & 3\\1 & 2\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix} = \begin{bmatrix}13\\8\end{bmatrix}$",
                   r"With numbers, you undo 'multiply by $5$' by multiplying by $\frac{1}{5}$. Is there a matrix that undoes multiplication by $\begin{bmatrix}2 & 3\\1 & 2\end{bmatrix}$?")),
        ("predict", r"The identity matrix $I$ behaves like the number $1$. What would you want your 'undoing' matrix to give when it multiplies $\begin{bmatrix}2 & 3\\1 & 2\end{bmatrix}$?"),
    ])

C_EXPLORE = concept(
    name="Explore: Hunting for a Partner Matrix", role="explore", pages="68", tool=T601,
    key_terms=["identity matrix"],
    objective=r"Search for a matrix whose product with a given $2 \times 2$ matrix is $I$ and record when the search fails.",
    bloom="Analyse",
    blocks=[
        ("explore", L(r"Use the tool. For each card, try to build $B$ so that $AB = I$, and then look at $BA$.",
                      r"Record for each card: the matrix $B$ you found, whether $BA$ is also $I$, or why the search cannot succeed.")),
        ("predict", r"Do you expect every square matrix other than $O$ to have such a partner?"),
    ])

C_DEF = concept(
    name="Invertible Matrices and the Inverse", role="formalise", pages="68", videos=[V601],
    key_terms=["inverse", "invertible matrix"],
    objective=r"State the definition of the inverse of a square matrix and verify whether one given matrix is the inverse of another.",
    bloom="Apply",
    refs=["Definition 6"],
    blocks=[
        ("definition", r"Definition 6. If $A$ is a square matrix of order $m$, and if there exists another square matrix $B$ of the same order $m$, such that $AB = BA = I$, then $B$ is called the inverse matrix of $A$ and it is denoted by $A^{-1}$. In that case $A$ is said to be invertible."),
        ("text", r"In plain words: the inverse undoes $A$ from either side. Multiplying by $A$ and then by $A^{-1}$ leaves things as they were."),
        ("text", L(r"Example: let $A = \begin{bmatrix}2 & 3\\1 & 2\end{bmatrix}$ and $B = \begin{bmatrix}2 & -3\\-1 & 2\end{bmatrix}$.",
                   r"$AB = \begin{bmatrix}4-3 & -6+6\\2-2 & -3+4\end{bmatrix} = \begin{bmatrix}1 & 0\\0 & 1\end{bmatrix} = I$",
                   r"Also $BA = \begin{bmatrix}1 & 0\\0 & 1\end{bmatrix} = I$. Thus $B$ is the inverse of $A$, that is $B = A^{-1}$, and $A$ is the inverse of $B$, that is $A = B^{-1}$.")),
        ("watch_for", r"The symbol $A^{-1}$ names a matrix. It is not $\frac{1}{A}$, and its entries are not the reciprocals of the entries of $A$, as the example shows."),
        ("explore", r"""Now open the Invertible Matrices on the Unit Square lab. Bend the unit square with a matrix of your own, then build a matrix that brings the square back."""),
    ])

C_WHICH = concept(
    name="Which Matrices Can Have an Inverse?", role="understand", pages="69",
    key_terms=["square matrix", "non-invertible matrix"], misconceptions=["MC8"],
    objective=r"Explain why only a square matrix can have an inverse and give a square matrix that has none.", bloom="Understand",
    refs=["Note: only square matrices have inverses"],
    blocks=[
        ("note", r"Note 1. A rectangular matrix does not possess an inverse matrix, since for the products $BA$ and $AB$ to be defined and to be equal, it is necessary that the matrices $A$ and $B$ should be square matrices of the same order."),
        ("derivation", L(r"Let $A$ be $m \times n$ and $B$ be $p \times q$. For $AB$ to be defined, $p = n$. For $BA$ to be defined, $q = m$. So $B$ is $n \times m$.",
                         r"Then $AB$ is $m \times m$ and $BA$ is $n \times n$. They can be equal only if $m = n$.")),
        ("note", r"Note 2. If $B$ is the inverse of $A$, then $A$ is also the inverse of $B$. The condition $AB = BA = I$ stays the same when the two names are exchanged. In symbols, $(A^{-1})^{-1} = A$."),
        ("text", L(r"The definition asks for both products. With rectangular matrices one product can be $I$ while the other is not. For $A = \begin{bmatrix}1 & 0 & 0\\0 & 1 & 0\end{bmatrix}$ and $B = \begin{bmatrix}1 & 0\\0 & 1\\0 & 0\end{bmatrix}$ we get $AB = \begin{bmatrix}1 & 0\\0 & 1\end{bmatrix}$,",
                   r"but $BA = \begin{bmatrix}1 & 0 & 0\\0 & 1 & 0\\0 & 0 & 0\end{bmatrix}$ is not an identity matrix. So $B$ is not an inverse of $A$.")),
        ("watch_for", r"Not every square matrix is invertible. Let $A = \begin{bmatrix}1 & 0\\0 & 0\end{bmatrix}$. For any $B = \begin{bmatrix}a & b\\c & d\end{bmatrix}$, $AB = \begin{bmatrix}a & b\\0 & 0\end{bmatrix}$ has a zero row, so it is never $I$."),
        ("text", r"A less obvious case is $\begin{bmatrix}1 & 2\\2 & 4\end{bmatrix}$. Setting its product with $B$ equal to $I$ needs $a + 2c = 1$ and $2a + 4c = 0$ together, which is impossible."),
    ])

C_THM3 = concept(
    name="Theorem 3: The Inverse Is Unique", role="derive", pages="69",
    key_terms=["uniqueness of inverse"],
    objective=r"Prove that the inverse of a square matrix, when it exists, is unique.", bloom="Analyse",
    refs=["Theorem 3", "Proof: Theorem 3"],
    blocks=[
        ("explore", r"Suppose two students claim two different inverses $B$ and $C$ of the same matrix $A$. Simplify the product $BAC$ in two ways. What do you find?"),
        ("theorem", r"Theorem 3 (Uniqueness of inverse). The inverse of a square matrix, if it exists, is unique."),
        ("proof", L(r"Let $A = [a_{ij}]$ be a square matrix of order $m$. If possible, let $B$ and $C$ be two inverses of $A$. We show that $B = C$.",
                    r"Since $B$ is an inverse of $A$: $AB = BA = I$ ... (1)",
                    r"Since $C$ is also an inverse of $A$: $AC = CA = I$ ... (2)",
                    r"Now $B = BI$, because $I$ is the identity",
                    r"$= B(AC)$, by (2)",
                    r"$= (BA)C$, by the associative law of multiplication",
                    r"$= IC$, by (1)",
                    r"$= C$. Hence the inverse is unique.")),
        ("remark", r"This is why we may speak of the inverse of $A$ and give it the single name $A^{-1}$."),
    ])

C_THM4 = concept(
    name="Theorem 4: The Inverse of a Product", role="derive", pages="69", videos=[V602],
    key_terms=["inverse of a product"],
    objective=r"Prove and use the result $(AB)^{-1} = B^{-1}A^{-1}$.", bloom="Apply",
    refs=["Theorem 4", "Proof: Theorem 4"],
    blocks=[
        ("theorem", r"Theorem 4. If $A$ and $B$ are invertible matrices of the same order, then $(AB)^{-1} = B^{-1}A^{-1}$."),
        ("proof", L(r"From the definition of the inverse of a matrix, $(AB)(AB)^{-1} = I$.",
                    r"Pre-multiplying both sides by $A^{-1}$: $A^{-1}(AB)(AB)^{-1} = A^{-1}I$.",
                    r"By the associative law, and since $A^{-1}I = A^{-1}$: $(A^{-1}A)B(AB)^{-1} = A^{-1}$.",
                    r"So $IB(AB)^{-1} = A^{-1}$, that is $B(AB)^{-1} = A^{-1}$.",
                    r"Pre-multiplying both sides by $B^{-1}$: $B^{-1}B(AB)^{-1} = B^{-1}A^{-1}$.",
                    r"So $I(AB)^{-1} = B^{-1}A^{-1}$.",
                    r"Hence $(AB)^{-1} = B^{-1}A^{-1}$.")),
        ("note", L(r"The proof above begins by writing $(AB)^{-1}$, so it takes for granted that $AB$ has an inverse. A direct check shows that it does:",
                   r"$(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AIA^{-1} = AA^{-1} = I$",
                   r"$(B^{-1}A^{-1})(AB) = B^{-1}(A^{-1}A)B = B^{-1}IB = B^{-1}B = I$",
                   r"So $AB$ is invertible and its inverse is $B^{-1}A^{-1}$.")),
        ("watch_for", L(r"The order reverses. For $A = \begin{bmatrix}1 & 1\\0 & 1\end{bmatrix}$ and $B = \begin{bmatrix}1 & 0\\1 & 1\end{bmatrix}$ we have $AB = \begin{bmatrix}2 & 1\\1 & 1\end{bmatrix}$ and $B^{-1}A^{-1} = \begin{bmatrix}1 & -1\\-1 & 2\end{bmatrix}$, which is its inverse.",
                        r"The other order gives $A^{-1}B^{-1} = \begin{bmatrix}2 & -1\\-1 & 1\end{bmatrix}$, which is not the inverse of $AB$.")),
    ])

C_USE = concept(
    name="Putting the Inverse to Work", role="apply", pages="68 to 69",
    key_terms=["pre-multiplication", "post-multiplication"],
    objective=r"Use the definition of the inverse to find unknown entries and to solve a matrix equation when the inverse is known.",
    bloom="Apply",
    blocks=[
        ("text", L(r"The two rules here are not stated as results in this chapter. They follow directly from the definition of the inverse.",
                   r"If $A$ is invertible and $AX = C$, pre-multiply both sides by $A^{-1}$: $X = A^{-1}C$.",
                   r"If $XA = C$, post-multiply instead: $X = CA^{-1}$. The side matters because matrices need not commute.")),
        ("text", r"The hidden pair from the start of this module: $\begin{bmatrix}x\\y\end{bmatrix} = \begin{bmatrix}2 & -3\\-1 & 2\end{bmatrix}\begin{bmatrix}13\\8\end{bmatrix} = \begin{bmatrix}2\\3\end{bmatrix}$, so $x = 2$ and $y = 3$."),
        ("remark", L(r"If $A$ is invertible, then $AB = AC$ forces $B = C$: pre-multiply by $A^{-1}$.",
                     r"Without an inverse this can fail: $\begin{bmatrix}1 & 0\\0 & 0\end{bmatrix}$ gives the same product with $I$ and with $\begin{bmatrix}1 & 0\\0 & 5\end{bmatrix}$.")),
        ("teaching_example", L(r"Find $a$ and $b$ if $B = \begin{bmatrix}3 & a\\b & 2\end{bmatrix}$ is the inverse of $A = \begin{bmatrix}2 & 5\\1 & 3\end{bmatrix}$. Complete the blanks.",
                               r"Step 1: $AB = \begin{bmatrix}6+5b & 2a+10\\3+3b & a+6\end{bmatrix}$.",
                               r"Step 2: set $AB = I$. From the diagonal, $6 + 5b = $ ____ and $a + 6 = $ ____ .",
                               r"Step 3: solve, then check that the two off-diagonal entries become $0$ and that $BA = I$.",
                               r"Check yourself: $a = -5$ and $b = -1$.")),
    ])

C_REFLECT = concept(
    name="Look Back: Inverse", role="reflect", pages="68 to 69",
    key_terms=["inverse", "uniqueness", "reversal law"], misconceptions=["MC8"],
    blocks=[
        ("summary", L(r"$B = A^{-1}$ when $A$ and $B$ are square of the same order and $AB = BA = I$.",
                      r"Only square matrices can be invertible, and the inverse is unique when it exists.",
                      r"$(A^{-1})^{-1} = A$ and $(AB)^{-1} = B^{-1}A^{-1}$.")),
        ("watch_for", L(r"Wrong idea: every square matrix has an inverse. Counter-example: any product $\begin{bmatrix}1 & 0\\0 & 0\end{bmatrix}B$ has a zero row.",
                        r"Wrong idea: $(AB)^{-1} = A^{-1}B^{-1}$. Counter-example: for $A = \begin{bmatrix}1 & 1\\0 & 1\end{bmatrix}$ and $B = \begin{bmatrix}1 & 0\\1 & 1\end{bmatrix}$ only the reversed order gives the inverse.",
                        r"Wrong idea: invert entry by entry. Counter-example: the inverse of $\begin{bmatrix}2 & 3\\1 & 2\end{bmatrix}$ is $\begin{bmatrix}2 & -3\\-1 & 2\end{bmatrix}$.")),
        ("checklist", L(r"I can state the definition of an inverse and verify a given inverse.",
                        r"I can explain why only square matrices can be invertible, and give one that is not.",
                        r"I can prove that the inverse is unique.",
                        r"I can prove and use $(AB)^{-1} = B^{-1}A^{-1}$.")),
    ])

# ------------------------------------------------------------------------------------------ module
MODULE = module(
    mid="M6", title="Invertible Matrices", short="Inverse", sections="3.7", pages="68 to 69",
    summary=r"The inverse of a square matrix is defined, shown to be unique when it exists, and the inverse of a product is found.",
    objectives=[
        r"Define the inverse of a square matrix and verify it for given matrices.",
        r"Explain why only square matrices can be invertible and that some are not.",
        r"Prove the uniqueness of the inverse.",
        r"Prove and apply $(AB)^{-1} = B^{-1}A^{-1}$.",
    ],
    success=[
        r"I can check whether $AB = BA = I$ and name the inverse.",
        r"I can give a square matrix with no inverse and say why.",
        r"I can prove Theorems 3 and 4.",
        r"I can use the inverses of two matrices in the right order for their product.",
    ],
    minutes=90,
    recall=[
        (r"Write $(AB)'$ in terms of $A'$ and $B'$.", r"$B'A'$", "previous module"),
        (r"For a square matrix $A$ and the identity $I$ of the same order, what are $AI$ and $IA$?", r"Both equal $A$.", "earlier in this chapter"),
        (r"Which real number has no multiplicative inverse?", r"$0$", "Class 8"),
    ],
    progression={
        "Hook": ("A pair of numbers hidden by a matrix must be recovered.", "Card 'Can a Matrix Be Undone?'"),
        "Recall": ("Reversal law for the transpose, the identity matrix and the reciprocal of a number.", "Recall questions at the start of the first card"),
        "Explore": ("Students hunt for a matrix that gives the identity and meet matrices where none exists.", "Tool C3-T601; lab M12-CH03-T03 on the card Invertible Matrices and the Inverse"),
        "Understand": ("Why both products are needed and why the matrix must be square.", "Card 'Which Matrices Can Have an Inverse?', videos C3-V601 and C3-V623"),
        "Formalise": ("Definition 6, the notation for the inverse and the two notes.", "Definition cards"),
        "Derive and Prove": ("Theorem 3 on uniqueness and Theorem 4 on the inverse of a product.", "Theorem cards, videos C3-V624 and C3-V602"),
        "Apply": ("Recovering the hidden pair, finding unknown entries and solving a matrix equation.", "Card 'Putting the Inverse to Work'"),
        "Practise": ("The question of Exercise 3.4 with hints.", "Exercise 3.4 question topic"),
        "Challenge": (r"The harder textbook examples and exercises of this module.", "Questions topics of this module"),
        "Reflect": ("Key results, wrong ideas with counter-examples, a checklist.", "Look Back card"),
    },
    misconceptions=["MC8"],
    topics=[
        topic(name="The Inverse of a Matrix", sections=["3.7"],
              summary=r"A square matrix is invertible when another matrix gives the identity with it from both sides.",
              objective=r"Understand what it means for a matrix to be invertible.",
              concepts=[C_HOOK, C_EXPLORE, C_DEF, C_WHICH]),
        qtopic(group="Exercise 3.4", qids=["ex3.4.q1"], summary=r"The condition for two matrices to be inverses of each other."),
        topic(name="Two Theorems on Inverses", sections=["3.7"],
              summary=r"The inverse is unique, and the inverse of a product reverses the order.",
              objective=r"Prove and use the basic theorems on invertible matrices.",
              concepts=[C_THM3, C_THM4, C_USE]),
        topic(name="Look Back: Inverse", sections=["3.7"],
              summary=r"Key results, common wrong ideas and a self-check.",
              objective=r"Review the results on invertible matrices.",
              concepts=[C_REFLECT]),
    ],
    questions=EX + OWN,
)
