# -*- coding: utf-8 -*-
# Class 8 Chapter 9 (Part II, Chapter 2), The Baudhāyana-Pythagoras Theorem: word for word with the NCERT chapter.

BOOK_PAGES = (1, 22)          # the PDF has no answer pages

PLAN = {
    # 2.1 Doubling a Square, 2.2 Halving a Square
    "M1": ["M1.S1.T1", "M1.S2.T2", "N1"],
    # 2.3 Hypotenuse of an Isosceles Right Triangle, then General Solution (book order)
    "M2": ["M2.S4.T4", "M2.S5.T5", "M2.S3.T3", "N2"],
    # 2.4 Combining Two Different Squares, Using the theorem, 2.5 triples
    "M3": ["M3.S6.T6", "M3.S7.T7", "M3.S8.T8", "M3.S9.T9", "M3.S10.T10", "M3.S11.T11"],
    # 2.6 Fermat, 2.7 applications, end-of-chapter Figure it Out, Summary, puzzle
    "M4": ["M4.S12.T12", "M4.S13.T13", "M4.S14.T14", "M4.S15.T15", "M4.S16.T16", "NPZ"],
}

NEW_TOPICS = {
    "N1": {"name": "Questions: Doubling and Halving a Square", "like": "M2.S5.T5", "kind": "questions"},
    "N2": {"name": "Questions: The Rule c² = 2a²", "like": "M2.S5.T5", "kind": "questions"},
    "NPZ": {"name": "Questions: Puzzle Time - Find the Colours!", "like": "M4.S15.T15", "kind": "questions"},
}

# ------------------------------------------------------------------ passages used both in a lesson and as an answer
VERSE_19 = r"The diagonal of a square produces a square of double the area of the original square."
FOUR_TRIANGLES = (r"So, the new square has double the area of the original square, because the original square is made up "
                  r"of two small triangles, while the new square is made up of four small triangles.")
FOLD = (r"Fold the square paper inward, as shown, such that the crease lines pass through the midpoints of the sides. "
        r"PQRS is the required square with half the area.")

ROOT2_SOL = [
    r"We know that a square of side $1$ unit is made of two such isosceles right triangles. We also know that the square constructed on the diagonal of this square has twice the area of the original square.",
    r"We do not yet know the length of the hypotenuse, but we know the area of the square REST on it!",
    r"Area of REST $= 2 \times$ Area of PEAR",
    r"$= 2 \times 1 = 2$ sq. units.",
    r"We know the relation between the side and the area of a square. If $c$ is the hypotenuse ER, then",
    r"Area of REST $= c \times c = c^2$.",
    r"So, $c^2 = 2$.",
    r"Therefore, $c = \sqrt{2}$.",
    r"Thus, the hypotenuse is of length $\sqrt{2}$ units.",
]
GT_ONE = [
    r"A square of sidelength $1$ unit has an area of $1$ sq. unit. A square of sidelength $\sqrt{2}$ has an area of $2$ sq. units. So, $1$ is less than $\sqrt{2}$.",
    r"In other words, $1^2 = 1$, and $\sqrt{2}^2 = 2$.",
    r"Therefore, $1 < \sqrt{2}$.",
]
LT_TWO = [
    r"A square of sidelength $2$ units has an area of $4$ sq. units. A square of sidelength $\sqrt{2}$ has an area of $2$ sq. units. So, $2$ is greater than $\sqrt{2}$.",
    r"In other words, $\sqrt{2}^2 = 2$, and $2^2 = 4$.",
    r"Therefore, $\sqrt{2} < 2$.",
]
BOUNDS = [
    r"$1.1^2 = 1.21$, $1.2^2 = 1.44$, $1.3^2 = 1.69$, $1.4^2 = 1.96$, $1.5^2 = 2.25$",
    r"So, $1.4 < \sqrt{2} < 1.5$",
    r"$1.41^2 = 1.9881$, $1.42^2 = 2.0164$",
    r"So, $1.41 < \sqrt{2} < 1.42$",
    r"$1.411^2 = 1.990921$, $1.412^2 = 1.993744$, $1.413^2 = 1.996569$, $1.414^2 = 1.999396$, $1.415^2 = 2.002225$",
    r"So, $1.414 < \sqrt{2} < 1.415$",
]
TERMINATING = [
    r"If there is such a terminating decimal starting with $1.414\ldots$ whose square is $2$, then it must have a non-zero last digit. If this is the case, then the decimal representation of its square will also have a non-zero last digit after the decimal point. For example, if $\sqrt{2}$ is of the form $1.414\ldots4$, then its square will be of the form -",
    r"$\square . \square \square \cdots \square 6$",
    r"So a terminating decimal cannot have $2$ or $2.000\ldots$ as its square.",
    r"Thus, the decimal expansion of $\sqrt{2}$ must go on forever, i.e., it has a non-terminating decimal representation.",
]
FRACTION = [
    r"If $\sqrt{2}$ could be expressed as $\frac{m}{n}$, then we would have",
    r"$\sqrt{2} = \frac{m}{n}$",
    r"$2 = \frac{m^2}{n^2}$",
    r"$2n^2 = m^2$.",
    r"Recall that in the prime factorization of a square number, each prime occurs an even number of times. So in the equation $2n^2 = m^2$, the prime $2$ would occur an odd number of times on the left side and an even number of times on the right side. This is impossible. Thus $\sqrt{2}$ cannot be expressed as a fraction $\frac{m}{n}$.",
    r"This beautiful proof that $\sqrt{2}$ cannot be expressed as $\frac{m}{n}$ where $m$, $n$ are counting numbers was given by Euclid in his book Elements (c. $300$ BCE). We will discuss it in more detail in a later class.",
]
ROOT2_VALUE = (r"Thus the number $\sqrt{2}$ cannot be expressed as a terminating decimal or a fraction. But we can think "
               r"of it as a certain non-terminating decimal: $\sqrt{2} = 1.41421356\ldots$")

EX1_Q = r"Example $1$: Find the hypotenuse of an isosceles right triangle whose equal sides have length $12$."
EX1_SOL = [
    r"We have $a = 12$. Using the formula, we get",
    r"$c = \sqrt{2 \times 12^2} = \sqrt{288}$.",
    r"We have $16^2 = 256$, and $17^2 = 289$.",
    r"So, $\sqrt{288}$ lies between $16$ and $17$.",
    r"The length of the hypotenuse of an isosceles right triangle, whose length of the equal sides is $12$ units, is between $16$ and $17$ units.",
]
EX2_Q = r"Example $2$: If the hypotenuse of an isosceles right triangle is $\sqrt{72}$, find its other two sides."
EX2_SOL = [
    r"We have $c = \sqrt{72}$. Using the formula, we get",
    r"$c^2 = 2a^2$",
    r"So, $(\sqrt{72})^2 = 2a^2$",
    r"$72 = 2a^2$.",
    r"Thus, $a^2 = \frac{72}{2} = 36$.",
    r"So, $a = \sqrt{36} = 6$.",
    r"Therefore, each of the other two sides has length $6$.",
]

VERSE_112 = r"The area of the square produced by the diagonal is the sum of the areas of the squares produced by the two sides."
GENERAL_METHOD = [
    r"In his Śulba-Sūtra (Verse $1.12$), Baudhāyana also gives a truly remarkable solution to this more general problem of combining two different sized squares. He writes:",
    VERSE_112,
    r"That is, to combine two different squares, make a right-angled triangle whose perpendicular sides are the sidelengths of the two squares. The square whose sidelength is the hypotenuse of this right-angled triangle has an area that is the sum of the areas of the original two squares.",
]
VERSE_21 = [
    r"Subsequently in his Śulba-Sūtra (Verse $2.1$), Baudhāyana provides another verse that helps in explaining why the method works in general:",
    r"To combine different squares, mark a rectangular portion of the larger square using a side of the smaller square. The diagonal of this rectangle is the side of a square that has area equal to the sum of the areas of the smaller squares.",
]
FOUR_SIDED = r"The $4$-sided figure obtained ($\text{T} + \text{U} + \text{V}$) is in fact a square with an area equal to the sum of the areas of the two smaller squares!"
SAME_SIDES = r"As T, U, X and W are all congruent, the sides of this new $4$-sided figure all have the same length. Notice the angles."
ASSERTION = [
    r"Baudhāyana's assertion is now clear:",
    r"The area of the square on the hypotenuse $=$ the sum of the areas of T, U, and V $=$ the sum of the areas of V, W, and X $=$ the sum of the areas of the two given squares.",
]
SHOWS = [
    r"This shows that if a right triangle has shorter sides of length $a$ and $b$, and hypotenuse of length $c$, then the areas of the two smaller squares, $a^2$ and $b^2$, add up to the area of the larger square, $c^2$:",
    r"$a^2 + b^2 = c^2$.",
]
THEOREM_BOX = r"Baudhāyana's Theorem on Right-angled triangles: If a right-angled triangle has sidelengths $a$, $b$, and $c$, where $c$ is the length of the hypotenuse, then $a^2 + b^2 = c^2$."
THREE_FOUR = [
    r"It should read about $5$ cm.",
    r"In fact, we could have used Baudhāyana's Theorem to predict that the hypotenuse is exactly $5$ cm! Let $a = 3$ and $b = 4$, the lengths in cm of the two shorter sides. Then, by Baudhāyana's Theorem, the length $c$ of the hypotenuse satisfies the equation,",
    r"$a^2 + b^2 = c^2$",
    r"$3^2 + 4^2 = c^2$",
    r"$9 + 16 = c^2$",
    r"$25 = c^2$",
    r"So, $c = 5$ cm.",
]

SUM_BASIC = r"The Baudhāyana-Pythagoras Theorem is one of the most fundamental theorems in geometry. It expresses the relationship among the three sides of a right-angled triangle."
SUM_RULE = r"If $a$, $b$, $c$, are the sidelengths of a right-angled triangle, where $c$ is the length of hypotenuse, then $a^2 + b^2 = c^2$."
SUM_ISO = r"In an isosceles right triangle with sidelengths $a$, $a$, $c$, we have the relation $a^2 + a^2 = 2a^2 = c^2$, i.e., $c = a\sqrt{2}$."
SUM_ROOT2 = r"The number $\sqrt{2}$ lies between $1.414$ and $1.415$. However, it cannot be expressed as a terminating decimal. It also cannot be expressed as a fraction $\frac{m}{n}$ with $m$, $n$ positive integers."
SUM_TRIPLE = r"A triple $(a, b, c)$ of positive integers satisfying $a^2 + b^2 = c^2$ is called a Baudhāyana-Pythagoras triple. Examples include $(3, 4, 5)$, $(6, 8, 10)$, and $(5, 12, 13)$. Infinitely many such triples can be constructed."
SUM_FERMAT = r"The equation $a^n + b^n = c^n$ has no solution in positive integers when $n > 2$. This is known as 'Fermat's Last Theorem'. It was proven by Andrew Wiles in $1994$."

LIST_20 = [
    r"The list of Baudhāyana triples having numbers less than or equal to $20$ contains the following triples -",
    r"$(3, 4, 5)$, $(6, 8, 10)$, $(9, 12, 15)$, $(12, 16, 20)$.",
]
ALL_MULTIPLES = r"All these triples can be obtained by multiplying each term of $(3, 4, 5)$ by a certain positive integer."
CONJECTURE = r"Conjecture: $(3k, 4k, 5k)$ is a Baudhāyana triple, where $k$ is any positive integer."
CONJECTURE_PROOF = [
    r"We have to check if $(3k)^2 + (4k)^2 = (5k)^2$.",
    r"We have $(3k)^2 + (4k)^2 = 9k^2 + 16k^2 = 25k^2$, which is equal to $(5k)^2$.",
    r"So, $(3k, 4k, 5k)$ is indeed a Baudhāyana triple.",
    r"This shows that there are infinitely many Baudhāyana triples.",
]
SCALED_PROOF = [
    r"This statement can be shown to be true in the same way. Since $(a, b, c)$ is a Baudhāyana triple, we have $a^2 + b^2 = c^2$. We need to check whether $(ka)^2 + (kb)^2 = (kc)^2$.",
    r"$(ka)^2 = ka \times ka = k^2 a^2$, and $(kb)^2 = kb \times kb = k^2 b^2$.",
    r"So, $(ka)^2 + (kb)^2 = k^2 a^2 + k^2 b^2$.",
    r"Taking out the common factor, we have",
    r"$(ka)^2 + (kb)^2 = k^2 (a^2 + b^2)$.",
    r"Since $a^2 + b^2 = c^2$, we have",
    r"$(ka)^2 + (kb)^2 = k^2 c^2 = (kc)^2$.",
    r"Thus, $(ka, kb, kc)$ is a Baudhāyana triple if $(a, b, c)$ is a Baudhāyana triple. We call $(ka, kb, kc)$ a scaled version of $(a, b, c)$.",
]
ODD_METHOD = [
    r"We know the relation between the sum of consecutive odd numbers and square numbers.",
    r"$1 = 1^2$",
    r"$1 + 3 = 2^2$",
    r"$1 + 3 + 5 = 3^2$",
    r"The sum of the first $n$ odd numbers is $n^2$. Let us express this algebraically.",
    r"The $n\text{th}$ odd number is $2n - 1$. So,",
    r"$1 + 3 + 5 + \cdots + (2n - 3) + (2n - 1) = n^2$",
    r"Sum of first $(n - 1)$ odd numbers: $1 + 3 + 5 + \cdots + (2n - 3)$",
    r"Thus,",
    r"$(n - 1)^2 + (2n - 1) = n^2$.",
    r"Note that this equation could also have been directly obtained by expanding $(n - 1)^2$ and adding $2n - 1$ to it.",
    r"If the $n\text{th}$ odd number, $2n - 1$, is also a square number, then we have a sum of two square numbers equal to another square number. We will use this idea to generate Baudhāyana triples.",
]
NINE = [
    r"$9$ is an odd square. It is the $5\text{th}$ odd number ($9 = 2 \times 5 - 1$). So, we have",
    r"$1 + 3 + 5 + 7 + 9 = 5^2$",
    r"$4^2 + 3^2 = 5^2$",
]
NINE_SUB = [
    r"Since we took the $5\text{th}$ odd number, the value of $n$ is $5$. Substituting $n = 5$ into the equation, we get",
    r"$(5 - 1)^2 + 9 = 5^2$",
    r"$4^2 + 3^2 = 5^2$.",
]

LOTUS_Q = r'"In a lake surrounded by chakra and krauñcha birds, there is a lotus flower peeping out of the water, with the tip of its stem $1$ unit above the water. On being swayed by a gentle breeze, the tip touches the water $3$ units away from its original position. Quickly tell the depth of the lake."'
LOTUS_SOL = [
    r"At first glance, it seems like there is insufficient data to find the solution. But the solution exists!",
    r"Let $x$ be the length of the stem inside the water. This is the required depth of the lake. Since the stem of the lotus is sticking $1$ unit above the water, the total length of the stem is $x + 1$.",
    r"We can make a (very reasonable) assumption that the lotus stem is perpendicular to the surface of the water in the first position. With this assumption, we get a right triangle of sides $3$, $x$ and $x + 1$. As this satisfies the Baudhāyana-Pythagoras theorem, we have",
    r"$3^2 + x^2 = (x + 1)^2$",
    r"$9 + x^2 = x^2 + 2x + 1$.",
    r"Subtracting $x^2$ from both sides, we get",
    r"$9 = 2x + 1$.",
    r"$x = 4$.",
    r"Thus, the depth of the lake is $4$ units.",
]

CONTENT = {

# ================================================================== M1
"M1.S1.T1": [
    L("C1", [
        r"2.1 Doubling a Square",
        r"In Baudhāyana's Śulba-Sūtra (c. $800$ BCE), Baudhāyana considers the following question:",
        r"How can one construct a square having double the area of a given square?",
    ]),
    L("C2", [
        r"A first guess might be to simply double the length of each side of the square. Will this new square have double the area of the original square?",
    ]),
],

"M1.S2.T2": [
    L("C3", [
        r"It's not hard to see that the new square will have area $2 \times 2 = 4$ times the area of the original square:",
        r"So how can one make a square that has double the area? Baudhāyana in his Śulba-Sūtra (Verse $1.9$) gave an elegant answer to this question:",
        VERSE_19,
        r"As Baudhāyana says, the key is to construct a square on the diagonal of the original square:",
    ]),
    L("C5", [
        r"In many of the constructions in the Śulba-Sūtra, it is desirable to construct, where needed, what Baudhāyana calls 'east-west' and 'north-south' lines, i.e., horizontal and vertical lines that are perpendicular to each other. Can you draw some horizontal and vertical lines to see why the new square has double the area of the original square?",
        r"You could draw some horizontal and vertical lines as shown on the right.",
        FOUR_TRIANGLES,
        r"Moreover, all these small triangles are congruent to each other.",
        r"Adding some more horizontal and vertical lines can make the situation even clearer:",
    ]),
    L("C7", [
        r"So we can make the following sequence of squares:",
        r"[[keep:C7.IMG1]]",
        r"Each square has double the area of the previous one, as they are made up of $2$, $4$, and $8$ small triangles, respectively.",
    ]),
    L("C10", [
        r"2.2 Halving a Square",
        r"Now suppose we are given a square, and we want to construct a square whose area is half that of the original square.",
        r"One way to do it is to reverse the construction of the previous section. We draw a tilted smaller square inside the larger one:",
        r"Again, adding some east-west and north-south lines can explain it:",
        r"Halving a Square Using Paper",
        FOLD,
    ]),
    L("C13", [
        VERSE_19,
        FOUR_TRIANGLES,
    ]),
],

"N1": [
    Q(old="C4", label="Doubling a square: how to construct it",
      q=[r"How can one construct a square having double the area of a given square?"],
      a=[r"Baudhāyana in his Śulba-Sūtra (Verse $1.9$) gave an elegant answer to this question:",
         VERSE_19,
         r"As Baudhāyana says, the key is to construct a square on the diagonal of the original square:"],
      take_a=["C4.IMG1"]),
    Q(old=None, label="Why the dotted square has double the area",
      q=[r"Why does the new dotted square have double the area of the original square?"],
      a=[r"You could draw some horizontal and vertical lines as shown on the right.", FOUR_TRIANGLES],
      qfig="dotted_square", take_a=["C5.IMG3"]),
    W(old="C9", label="Why the extended sides pass through the vertices",
      q=[r"Why should the extension of the vertical and horizontal sides of the original square pass through the vertices of the dotted square?",
         r"[Hint: From the diagonal property of a square, the line that bisects an angle passes through the opposite vertex. Argue why the vertical and horizontal sides of the original square bisect the two angles of the dotted square.]"],
      steps=[
          r"The diagonal of the original square makes an angle of $45^\circ$ with each side of the original square.",
          r"This diagonal is a side of the dotted square. So at each end of the diagonal, the dotted square has an angle of $90^\circ$.",
          r"The side of the original square at that end makes $45^\circ$ with the diagonal. It splits the $90^\circ$ angle into $45^\circ$ and $45^\circ$, so it bisects the angle of the dotted square.",
          r"The line that bisects an angle of a square passes through the opposite vertex.",
      ],
      answer=r"The vertical and horizontal sides of the original square bisect two angles of the dotted square. So, when extended, they pass through the opposite vertices of the dotted square."),
    W(old="C8", label="Why all the small triangles are congruent",
      q=[r"Moreover, all these small triangles are congruent to each other. Can you explain why?"],
      steps=[
          r"Let each side of the original square be $a$.",
          r"The horizontal and vertical lines through the dotted square are its diagonals. The diagonals of a square are equal, bisect each other and cross at an angle of $90^\circ$.",
          r"They cross at a corner of the original square, so each half of a diagonal is as long as a side of the original square, that is, $a$.",
          r"So each small triangle has two sides of length $a$ with an angle of $90^\circ$ between them.",
      ],
      answer=r"All the small triangles are congruent by the SAS condition."),
    W(old="C6", label="Doubling a square using paper",
      q=[r"Doubling a Square Using Paper",
         r"Cut out two identical squares of paper. Draw, label, and cut as follows:",
         r"Now place the pieces $5$, $6$, $7$, and $8$ around Square $1$ to get a square with double the area."],
      qfig="paper_squares", take_a=["C6.IMG1"],
      steps=[
          r"The two diagonals divide Square $1$ into the four congruent triangles $1$, $2$, $3$ and $4$.",
          r"The pieces $5$, $6$, $7$ and $8$ cut from Square $2$ are congruent to these triangles.",
          r"Place the longest side of each of the pieces $5$, $6$, $7$ and $8$ along one side of Square $1$.",
          r"At each corner of Square $1$ the angles add up to $45^\circ + 90^\circ + 45^\circ = 180^\circ$, so the outer edges form straight lines.",
          r"The new square is made up of $8$ such triangles, while Square $1$ is made up of $4$.",
      ],
      answer=r"Sample answer: The four pieces placed around Square $1$ make a bigger square with double the area of Square $1$."),
    Q(old=None, label="Halving a square: how to construct it",
      q=[r"Now suppose we are given a square, and we want to construct a square whose area is half that of the original square. How would you do it?"],
      a=[r"One way to do it is to reverse the construction of the previous section. We draw a tilted smaller square inside the larger one:"],
      afig="inner_square"),
    Q(old=None, label="Why the inside square has half the area",
      q=[r"Why is the smaller inside square half the area of the larger square?"],
      a=[r"Again, adding some east-west and north-south lines can explain it:"],
      qfig="inner_square", take_a=["C10.IMG3"]),
    Q(old=None, label="Halving a square using paper",
      q=[r"Halving a Square Using Paper",
         r"Cut out a square from a piece of paper. Now make a square whose area is half the area of the first square."],
      a=[FOLD], afig="fold_pqrs"),
    W(old="C12", label="Does half the sidelength give half the area",
      q=[r"Will the square having half the sidelength have half the area? Why not? How many such squares will fill the original square?"],
      steps=[
          r"Let the sidelength of the original square be $s$. Its area is $s^2$.",
          r"A square having half the sidelength has area $\frac{s}{2} \times \frac{s}{2} = \frac{s^2}{4}$.",
          r"Halving the sidelength halves both lengths that are multiplied, so the area becomes one-fourth, not half.",
      ],
      answer=r"No. It has only one-fourth of the area of the original square, and $4$ such squares will fill the original square."),
    W(old="C11", label="Why PQRS is a square with half the area",
      q=[FOLD,
         r"Why is PQRS a square? Why is its area half that of the original paper?",
         r"Explain by connecting QS and PR, finding the different angles formed, and then using tringle congruence."],
      steps=[
          r"Connect QS and PR, and let them meet at O, the centre of the paper. They are parallel to the sides of the paper, so the four angles at O are each $90^\circ$.",
          r"OP, OQ, OR and OS are each half the sidelength of the paper.",
          r"So $\triangle POQ \cong \triangle QOR \cong \triangle ROS \cong \triangle SOP$ by SAS. Therefore, $PQ = QR = RS = SP$.",
          r"Each of these triangles has two equal sides and a $90^\circ$ angle at O, so its other two angles are $45^\circ$ each.",
          r"So each angle of PQRS is $45^\circ + 45^\circ = 90^\circ$.",
          r"Each folded corner of the paper is congruent to the triangle that it covers. So the paper is made up of $8$ congruent triangles, and PQRS is made up of $4$ of them.",
      ],
      answer=r"PQRS is a square because its four sides are equal and its four angles are $90^\circ$. Its area is $4$ out of $8$ congruent triangles, which is half the area of the original paper."),
],

# ================================================================== M2
"M2.S4.T4": [
    L("C20", [
        r"2.3 Hypotenuse of an Isosceles Right Triangle",
        r"Recall that in a right triangle, the side opposite to the right angle is called the hypotenuse.",
    ] + ROOT2_SOL + [
        r"In the rest of this chapter, we will assume that all the lengths are of a fixed unit unless specified otherwise.",
    ]),
    L("C21", [
        r"Decimal Representation of $\sqrt{2}$",
        r"The decimal representation of $\sqrt{2}$ can be found using the following argument.",
    ] + GT_ONE + LT_TWO + [
        r"Thus, $1 < \sqrt{2} < 2$.",
        r"We call $1$ a lower bound on $\sqrt{2}$ and $2$ an upper bound.",
    ]),
    L("C26", BOUNDS),
    L("C23", TERMINATING),
    L("C24", FRACTION + [ROOT2_VALUE]),
],

"M2.S5.T5": [
    Q(old=("C27", "C28"), label="The hypotenuse of this isosceles right triangle",
      q=[r"Find the hypotenuse of this isosceles right triangle."],
      a=ROOT2_SOL),
    Q(old=None, label="The value of root 2",
      q=[r"What is the value of $\sqrt{2}$?"],
      a=[ROOT2_VALUE]),
    Q(old=("C29", "C30"), label="Root 2 compared with 1",
      q=[r"Is $\sqrt{2}$ less than or greater than $1$?"],
      a=GT_ONE),
    Q(old=None, label="Root 2 compared with 2",
      q=[r"Is $\sqrt{2}$ less than or greater than $2$?"],
      a=LT_TWO + [r"Thus, $1 < \sqrt{2} < 2$."]),
    Q(old="C22", label="Closer bounds for root 2",
      q=[r"Can we find closer bounds for $\sqrt{2}$?"],
      a=BOUNDS),
    Q(old=("C31", "C32"), label="Can a terminating decimal have square 2",
      q=[r"Will we ever get a number with a terminating decimal representation whose square is $2$?"],
      a=TERMINATING),
    Q(old="C25", label="Can root 2 be a fraction",
      q=[r"Can $\sqrt{2}$ be expressed as a fraction $\frac{m}{n}$, where $m$ and $n$ are counting numbers?"],
      a=FRACTION),
    W(old=("C33", "C34"), figure_it_out=True, label="Figure it Out (page 39), Q1",
      q=[r"Earlier, we saw a method to create a square with double the area of a given square paper. There is another method to do this in which two identical square papers are cut in the following way.",
         r"Can you arrange these pieces to create a square with double the area of either square?"],
      steps=[
          r"The cuts give $4$ congruent isosceles right triangles.",
          r"Place the four triangles so that their right-angled corners meet at one point. Since $4 \times 90^\circ = 360^\circ$, they fit around the point with no gap.",
          r"The four longest sides, which are all equal, now form the boundary. At each outer corner two angles of $45^\circ$ make $90^\circ$, so the shape is a square.",
          r"It is made up of $4$ triangles, while each of the given squares is made up of $2$.",
      ],
      answer=r"Yes. Putting the four right-angled corners together at the centre gives a square with double the area of either square."),
    W(old=("C35", "C36"), figure_it_out=True, label="Figure it Out (page 39), Q2",
      q=[r"The length of the two equal sides of an isosceles right triangle is given. Find the length of the hypotenuse. Find bounds on the length of the hypotenuse such that they have at least one digit after the decimal point.",
         r"(i) $3$ (ii) $4$ (iii) $6$ (iv) $8$ (v) $9$"],
      steps=[
          r"The square on the hypotenuse has twice the area of the square on an equal side.",
          r"(i) The square on the hypotenuse has area $2 \times 3^2 = 18$, so the hypotenuse is $\sqrt{18}$. As $4.2^2 = 17.64$ and $4.3^2 = 18.49$, we get $4.2 < \sqrt{18} < 4.3$.",
          r"(ii) The area is $2 \times 4^2 = 32$, so the hypotenuse is $\sqrt{32}$. As $5.6^2 = 31.36$ and $5.7^2 = 32.49$, we get $5.6 < \sqrt{32} < 5.7$.",
          r"(iii) The area is $2 \times 6^2 = 72$, so the hypotenuse is $\sqrt{72}$. As $8.4^2 = 70.56$ and $8.5^2 = 72.25$, we get $8.4 < \sqrt{72} < 8.5$.",
          r"(iv) The area is $2 \times 8^2 = 128$, so the hypotenuse is $\sqrt{128}$. As $11.3^2 = 127.69$ and $11.4^2 = 129.96$, we get $11.3 < \sqrt{128} < 11.4$.",
          r"(v) The area is $2 \times 9^2 = 162$, so the hypotenuse is $\sqrt{162}$. As $12.7^2 = 161.29$ and $12.8^2 = 163.84$, we get $12.7 < \sqrt{162} < 12.8$.",
      ],
      answer=r"(i) $\sqrt{18}$ (ii) $\sqrt{32}$ (iii) $\sqrt{72}$ (iv) $\sqrt{128}$ (v) $\sqrt{162}$"),
    W(old=("C37", "C38"), figure_it_out=True, label="Figure it Out (page 39), Q3",
      q=[r"The hypotenuse of an isosceles right triangle is $10$. What are its other two sidelengths?",
         r"[Hint: Find the area of the square composed of two such right triangles.]"],
      steps=[
          r"Two such triangles make a square whose side is one of the equal sides and whose diagonal is the hypotenuse, $10$.",
          r"The square on the diagonal has area $10^2 = 100$. It is double the area of the square made of the two triangles.",
          r"So the square made of the two triangles has area $\frac{100}{2} = 50$, and its side is $\sqrt{50}$.",
          r"As $7.07^2 = 49.9849$ and $7.08^2 = 50.1264$, we get $7.07 < \sqrt{50} < 7.08$.",
      ],
      answer=r"Each of the other two sides has length $\sqrt{50}$, which is between $7.07$ and $7.08$."),
],

"M2.S3.T3": [
    L("C14", [
        r"General Solution",
        r"The relation between the areas of a square and the square on its diagonal can be used to find a general relation between the hypotenuse and the other two sides of an isosceles right triangle.",
        r"[[keep:C14.IMG2]]",
        r"Let $a$ be the length of the equal sides and $c$ the length of the hypotenuse.",
    ]),
    L("C15", [
        r"Area of SQVU $= 2 \times$ Area of PQRS",
        r"So, $c^2 = 2a^2$.",
        r"This formula can be used to find $c$ when $a$ is known, or to find $a$ when $c$ is known.",
    ]),
    L("C16", [EX1_Q] + EX1_SOL),
    L("C18", [EX2_Q] + EX2_SOL),
    L("C19", [SUM_ISO]),
],

"N2": [
    Q(old=None, label="Example 1", q=[EX1_Q], a=EX1_SOL),
    Q(old=None, label="Example 2", q=[EX2_Q], a=EX2_SOL),
    W(old="C17", label="Check the Figure it Out answers with the formula",
      q=[r"This formula can be used to find $c$ when $a$ is known, or to find $a$ when $c$ is known.",
         r"Use this formula to check your answers in the Figure it Out on page $39$."],
      steps=[
          r"The formula is $c^2 = 2a^2$.",
          r"In question $2$ there, for $a = 3$, $4$, $6$, $8$ and $9$, we get $c^2 = 2 \times 9 = 18$, $2 \times 16 = 32$, $2 \times 36 = 72$, $2 \times 64 = 128$ and $2 \times 81 = 162$.",
          r"So the hypotenuses are $\sqrt{18}$, $\sqrt{32}$, $\sqrt{72}$, $\sqrt{128}$ and $\sqrt{162}$.",
          r"In question $3$, $c = 10$. So $100 = 2a^2$, which gives $a^2 = 50$ and $a = \sqrt{50}$.",
      ],
      answer=r"The formula gives the same answers: $\sqrt{18}$, $\sqrt{32}$, $\sqrt{72}$, $\sqrt{128}$ and $\sqrt{162}$ for question $2$, and $\sqrt{50}$ for each of the equal sides in question $3$."),
],

# ================================================================== M3
"M3.S6.T6": [
    L("C39", [
        r"2.4 Combining Two Different Squares",
        r"We have seen in the previous sections how to combine two copies of the same square to make a larger square whose area is the sum of the areas of the two smaller squares.",
        r"The sidelength of the larger square is the length of the diagonal of either of the smaller squares.",
    ] + GENERAL_METHOD),
    L("C40", VERSE_21 + [
        r"Let us follow Baudhayan's instructions.",
        r"Join the two squares.",
        r"Mark a rectangular portion of the larger square using a side of the smaller one, and draw its diagonal. By doing this, we get a right triangle with perpendicular sides $a$ and $b$.",
        r"Make a $4$-sided figure over the hypotenuse by drawing three more of such right triangles:",
        r"[[fig:baudhayana_steps]]",
        FOUR_SIDED,
        SAME_SIDES,
        r"Notice that this new square has as its sidelength, the hypotenuse of the right triangle of sides $a$ and $b$.",
    ] + ASSERTION),
    L("C43", [
        r"Combining Two Squares Using Paper",
        r"Cut out and join two different sized squares as follows:",
        r"Now make two cuts to make three pieces:",
        r"Rearrange the three pieces into a larger square:",
        r"You have now combined two smaller squares into a larger square!",
        r"Now make a right triangle using the two smaller squares. Draw a square on the hypotenuse.",
        r"Cover the square on the hypotenuse using your pieces.",
    ] + SHOWS),
    L("C44", [
        r"This is the famous and fundamental theorem of Baudhāyana on right-angled triangles:",
        THEOREM_BOX,
    ]),
    L("C45", [
        r"Baudhāyana was the first person in history to state this theorem in this generality and essentially modern form. The theorem is also known as the Pythagorean Theorem, after the Greek philosopher-mathematician Pythagoras (c. $500$ BCE) who also admired and studied this theorem, and lived a couple hundred years after Baudhāyana. It is also often called the transitional name 'Baudhāyana-Pythagoras Theorem' so that everyone knows what theorem is being referred to.",
    ]),
    L("C46", [SUM_BASIC, SUM_RULE]),
],

"M3.S7.T7": [
    Q(old=None, label="Combining two squares of different sizes",
      q=[r"What if we wish to combine two squares of 'different' sizes to make a large square whose area is the sum of the two smaller squares?"],
      a=GENERAL_METHOD, afig="area_a_plus_b"),
    Q(old="C41", label="Why Baudhāyana's method works",
      q=[r"Why does Baudhāyana's method work?"],
      a=VERSE_21 + ASSERTION),
    W(old=("C47", "C48"), label="The method on two squares of the same size",
      q=[r"Can you see why the method works in the case where the two squares are the same size? Does it agree with the method we used earlier to combine two same sized squares into a bigger square?"],
      steps=[
          r"Let both squares have sidelength $a$.",
          r"The right triangle with perpendicular sides $a$ and $a$ is half of one of these squares, cut along its diagonal. So its hypotenuse is the diagonal of the square.",
          r"The square on the hypotenuse has area $a^2 + a^2 = 2a^2$.",
          r"Earlier, we saw that the square on the diagonal of a square has double its area, which is also $2a^2$.",
      ],
      answer=r"Yes. For two squares of the same size, the hypotenuse is the diagonal of either square, so the method agrees with the earlier method of doubling a square."),
    Q(old=None, label="Why the 4-sided figure is a square with the combined area",
      q=[FOUR_SIDED, r"Why?"],
      a=[SAME_SIDES],
      take_q=["C40.IMG3"]),
    W(old="C42", label="Why all the angles are right angles",
      q=[r"Explain why all the angles of this new $4$-sided figure are right angles and so it is a square."],
      steps=[
          r"T, U, W and X are congruent right triangles. Call one acute angle $x$. Then the other acute angle is $90^\circ - x$.",
          r"At the bottom corner, the angle $x$, the angle of the figure and the angle $90^\circ - x$ make a straight angle. So the angle of the figure is $180^\circ - x - (90^\circ - x) = 90^\circ$.",
          r"At the top corner, the angle of the figure is made up of $x$ and $90^\circ - x$, so it is $x + (90^\circ - x) = 90^\circ$.",
          r"At the left corner and at the right corner too, the angle of the figure is made up of an angle $x$ and an angle $90^\circ - x$, so it is $90^\circ$.",
      ],
      answer=r"All four angles are right angles and all four sides are equal, so the $4$-sided figure is a square."),
    Q(old=None, label="Combining two squares using paper",
      q=[r"Combining Two Squares Using Paper",
         r"Cut out and join two different sized squares as follows:",
         r"Now make two cuts to make three pieces:",
         r"Rearrange the three pieces into a larger square:"],
      a=[r"You have now combined two smaller squares into a larger square!"],
      qfig="paper_join_cut", take_a=["C43.IMG2"]),
    Q(old=None, label="Covering the square on the hypotenuse",
      q=[r"Now make a right triangle using the two smaller squares. Draw a square on the hypotenuse.",
         r"Cover the square on the hypotenuse using your pieces."],
      a=SHOWS, qfig="squares_on_triangle", afig="hypotenuse_covered"),
],

"M3.S8.T8": [
    L("C53", [
        r"Using Baudhāyana's Theorem",
        r"Make a right-angled triangle in your notebook whose shorter sidelengths are $3$ cm and $4$ cm. Now, measure the length of the hypotenuse.",
    ] + THREE_FOUR),
    L("C54", [SUM_BASIC, SUM_RULE]),
    L("C55", [THEOREM_BOX]),
],

"M3.S9.T9": [
    Q(old=None, label="Measure the hypotenuse for sides 3 cm and 4 cm",
      q=[r"Make a right-angled triangle in your notebook whose shorter sidelengths are $3$ cm and $4$ cm. Now, measure the length of the hypotenuse."],
      a=THREE_FOUR),
    W(old=None, figure_it_out=True, label="Figure it Out (page 47), Q1",
      q=[r"If a right-angled triangle has shorter sides of lengths $5$ cm and $12$ cm, then what is the length of its hypotenuse? First draw the right-angled triangle with these sidelengths and measure the hypotenuse, then check your answer using Baudhāyana's Theorem."],
      afig="triangle_5_12",
      steps=[
          r"Draw sides of $5$ cm and $12$ cm at a right angle and join their ends. The hypotenuse measures about $13$ cm.",
          r"By Baudhāyana's Theorem, $c^2 = 5^2 + 12^2 = 25 + 144 = 169$.",
          r"So $c = 13$ cm.",
      ],
      answer=r"The length of the hypotenuse is $13$ cm."),
    W(old=("C56", "C57"), figure_it_out=True, label="Figure it Out (page 47), Q2",
      q=[r"If a right-angled triangle has a short side of length $8$ cm and hypotenuse of length $17$ cm, what is the length of the third side? Again, try drawing the triangle and measuring, and then check your answer using Baudhāyana's Theorem."],
      steps=[
          r"Draw a side of $8$ cm with a right angle at one end. From the other end, mark a length of $17$ cm to the perpendicular line. The third side measures about $15$ cm.",
          r"By Baudhāyana's Theorem, $8^2 + b^2 = 17^2$.",
          r"So $b^2 = 289 - 64 = 225$, and $b = 15$ cm.",
      ],
      answer=r"The length of the third side is $15$ cm."),
    W(old=("C49", "C50"), figure_it_out=True, label="Figure it Out (page 47), Q3",
      q=[r"Using the constructions you have now seen, how would you construct a square whose area is triple the area of a given square? Five times the area of a given square? (Baudhāyana's Śulba-Sūtra, Verse $1.10$)"],
      steps=[
          r"Let the given square have sidelength $a$ and area $a^2$.",
          r"Its diagonal $d$ is the side of the square with double the area, so $d^2 = 2a^2$.",
          r"Make a right triangle with perpendicular sides $a$ and $d$. The square on its hypotenuse has area $a^2 + 2a^2 = 3a^2$.",
          r"Now make a right triangle with perpendicular sides $a$ and $2a$. The square on its hypotenuse has area $a^2 + 4a^2 = 5a^2$.",
      ],
      answer=r"For triple the area, take the square on the hypotenuse of the right triangle whose perpendicular sides are the side and the diagonal of the given square. For five times the area, take the square on the hypotenuse of the right triangle whose perpendicular sides are $a$ and $2a$."),
    W(old=("C58", "C59"), figure_it_out=True, label="Figure it Out (page 47), Q4",
      q=[r"Let $a$, $b$ and $c$ denote the length of the sides of a right triangle, with $c$ being the length of the hypotenuse. Find the missing sidelength in each of the following cases:",
         r"(i) $a = 5$, $b = 7$ (ii) $a = 8$, $b = 12$ (iii) $a = 9$, $c = 15$",
         r"(iv) $a = 7$, $b = 12$ (v) $a = 1.5$, $b = 3.5$"],
      steps=[
          r"Use $a^2 + b^2 = c^2$.",
          r"(i) $c^2 = 25 + 49 = 74$, so $c = \sqrt{74}$, which is between $8.6$ and $8.7$.",
          r"(ii) $c^2 = 64 + 144 = 208$, so $c = \sqrt{208}$, which is between $14.4$ and $14.5$.",
          r"(iii) $b^2 = 15^2 - 9^2 = 225 - 81 = 144$, so $b = 12$.",
          r"(iv) $c^2 = 49 + 144 = 193$, so $c = \sqrt{193}$, which is between $13.8$ and $13.9$.",
          r"(v) $c^2 = 2.25 + 12.25 = 14.5$, so $c = \sqrt{14.5}$, which is between $3.8$ and $3.9$.",
      ],
      answer=r"(i) $c = \sqrt{74}$ (ii) $c = \sqrt{208}$ (iii) $b = 12$ (iv) $c = \sqrt{193}$ (v) $c = \sqrt{14.5}$"),
],

"M3.S10.T10": [
    L("C64", [
        r"2.5 Right-Triangles Having Integer Sidelengths",
        r"In his Śulba-Sūtra (Verse $1.13$) Baudhāyana lists a number of integer triples $(a, b, c)$ that form the sidelengths of a right-triangle and therefore satisfy $a^2 + b^2 = c^2$. These include $(3, 4, 5)$, $(5, 12, 13)$ $(8, 15, 17)$, $(7, 24, 25)$, $(12, 35, 37)$, and $(15, 36, 39)$.",
        r"For this reason, such triples $(a, b, c)$ that form the sidelengths of a right triangle (equivalently, satisfy $a^2 + b^2 = c^2$) are called Baudhāyana triples. They are also called Baudhāyana-Pythagoras triples, Pythagorean triples, and right-angled triangle triples.",
        r"Is there an unending sequence of Baudhāyana triples?",
        r"Mathematicians have answered this question and have found a method to generate all such triples! Let us take a few steps in this direction.",
        r"We have seen that $(3, 4, 5)$ is a Baudhāyana triple.",
    ] + LIST_20 + [ALL_MULTIPLES]),
    L("C68", [CONJECTURE] + CONJECTURE_PROOF + [
        r"Can we further generalise the conjecture?",
        r"If $(a, b, c)$ is a Baudhāyana triple, then $(ka, kb, kc)$ is also a Baudhāyana triple where $k$ is any positive integer.",
    ] + SCALED_PROOF + [
        r"A Baudhāyana triple that does not have any common factor greater than $1$ is called a primitive Baudhāyana triple. So, $(3, 4, 5)$ is primitive, whereas $(9, 12, 15)$ is not.",
        r"If we can find all the primitive triples, we can find all the Baudhāyana triples.",
    ]),
    L("C73", ODD_METHOD),
    L("C75", [r"1. " + NINE[0]] + NINE[1:] + NINE_SUB),
    L("C74", [
        r"2. $25$ is an odd square. It is the $13\text{th}$ odd number ($25 = 2 \times 13 - 1$). So,",
        r"$1 + 3 + 5 + \cdots + 23 + 25 = 13^2$",
        r"$12^2 + 5^2 = 13^2$",
        r"We have $n = 13$. Substituting this value in the equation, we get",
        r"$(13 - 1)^2 + 25 = 13^2$",
        r"$12^2 + 5^2 = 13^2$",
    ]),
    L("C76", [SUM_TRIPLE]),
],

"M3.S11.T11": [
    W(old="C67", label="All Baudhāyana triples with numbers up to 20",
      q=[r"List down all the Baudhāyana triples with numbers less than or equal to $20$."],
      steps=[
          r"Write the squares of the numbers from $1$ to $20$.",
          r"Find every pair of these squares whose sum is also one of these squares.",
          r"$9 + 16 = 25$, $25 + 144 = 169$, $36 + 64 = 100$, $64 + 225 = 289$, $81 + 144 = 225$ and $144 + 256 = 400$.",
      ],
      answer=r"$(3, 4, 5)$, $(5, 12, 13)$, $(6, 8, 10)$, $(8, 15, 17)$, $(9, 12, 15)$ and $(12, 16, 20)$."),
    Q(old=None, label="Is there an unending sequence of triples",
      q=[r"Is there an unending sequence of Baudhāyana triples?"],
      a=[r"Mathematicians have answered this question and have found a method to generate all such triples! Let us take a few steps in this direction.",
         r"This shows that there are infinitely many Baudhāyana triples."]),
    W(old="C66", label="Is (30, 40, 50) a triple",
      q=[r"We have seen that $(3, 4, 5)$ is a Baudhāyana triple.",
         r"Is $(30, 40, 50)$ a Baudhāyana triple?"],
      steps=[
          r"$30^2 + 40^2 = 900 + 1600 = 2500$.",
          r"$50^2 = 2500$.",
      ],
      answer=r"Yes, $(30, 40, 50)$ is a Baudhāyana triple."),
    W(old=None, label="Is (300, 400, 500) a triple",
      q=[r"Is $(300, 400, 500)$ a Baudhāyana triple?"],
      steps=[
          r"$300^2 + 400^2 = 90000 + 160000 = 250000$.",
          r"$500^2 = 250000$.",
      ],
      answer=r"Yes, $(300, 400, 500)$ is a Baudhāyana triple."),
    Q(old="C65", label="The pattern among the triples",
      q=LIST_20 + [r"Do you see any pattern among them?"],
      a=[ALL_MULTIPLES]),
    Q(old=None, label="A conjecture on Baudhāyana triples",
      q=[ALL_MULTIPLES,
         r"Can we form a conjecture on Baudhāyana triples based on this observation?"],
      a=[CONJECTURE]),
    Q(old=("C77", "C78"), label="Is the conjecture true",
      q=[CONJECTURE, r"Is this true?"],
      a=CONJECTURE_PROOF),
    Q(old="C72", label="Is (ka, kb, kc) also a triple",
      q=[r"If $(a, b, c)$ is a Baudhāyana triple, then $(ka, kb, kc)$ is also a Baudhāyana triple where $k$ is any positive integer. Is this statement true?"],
      a=SCALED_PROOF),
    W(old="C71", label="Primitive triples with numbers up to 20",
      q=[r"Is $(5, 12, 13)$ a primitive Baudhāyana triple? What are the other primitive Baudhāyana triples with numbers less than or equal to $20$?"],
      steps=[
          r"$5$, $12$ and $13$ have no common factor greater than $1$.",
          r"The other triples with numbers up to $20$ are $(3, 4, 5)$, $(6, 8, 10)$, $(8, 15, 17)$, $(9, 12, 15)$ and $(12, 16, 20)$.",
          r"$(6, 8, 10)$, $(9, 12, 15)$ and $(12, 16, 20)$ have the common factors $2$, $3$ and $4$, so they are not primitive.",
      ],
      answer=r"Yes, $(5, 12, 13)$ is primitive. The other primitive triples are $(3, 4, 5)$ and $(8, 15, 17)$."),
    W(old="C70", label="Scaled versions of the primitive triples",
      q=[r"Generate $5$ scaled versions of each of these primitive triples. Are these scaled versions primitive?"],
      steps=[
          r"Multiply each primitive triple by $k = 2$, $3$, $4$, $5$ and $6$.",
          r"From $(3, 4, 5)$: $(6, 8, 10)$, $(9, 12, 15)$, $(12, 16, 20)$, $(15, 20, 25)$, $(18, 24, 30)$.",
          r"From $(5, 12, 13)$: $(10, 24, 26)$, $(15, 36, 39)$, $(20, 48, 52)$, $(25, 60, 65)$, $(30, 72, 78)$.",
          r"From $(8, 15, 17)$: $(16, 30, 34)$, $(24, 45, 51)$, $(32, 60, 68)$, $(40, 75, 85)$, $(48, 90, 102)$.",
          r"Each scaled version has the common factor $k$, which is greater than $1$.",
      ],
      answer=r"No, none of these scaled versions is primitive."),
    W(old="C69", label="Dividing a triple by a common factor",
      q=[r"If $(a, b, c)$ is non-primitive, and the integers have $f$ - greater than $1$ - as a common factor, then is $\left(\frac{a}{f}, \frac{b}{f}, \frac{c}{f}\right)$ a Baudhāyana triple? Check this statement for $(9, 12, 15)$. Justify this statement."],
      steps=[
          r"For $(9, 12, 15)$, the common factor is $f = 3$, and dividing by $3$ gives $(3, 4, 5)$.",
          r"$3^2 + 4^2 = 9 + 16 = 25 = 5^2$, so $(3, 4, 5)$ is a Baudhāyana triple.",
          r"In general, let $a = fp$, $b = fq$ and $c = fr$, where $p$, $q$ and $r$ are positive integers.",
          r"Since $a^2 + b^2 = c^2$, we have $f^2 p^2 + f^2 q^2 = f^2 r^2$.",
          r"Dividing both sides by $f^2$ gives $p^2 + q^2 = r^2$.",
      ],
      answer=r"Yes, $\left(\frac{a}{f}, \frac{b}{f}, \frac{c}{f}\right)$ is a Baudhāyana triple. For $(9, 12, 15)$ it is $(3, 4, 5)$."),
    Q(old=None, label="How to generate more primitive triples",
      q=[r"How do we generate more primitive triples?"],
      a=ODD_METHOD),
    Q(old=None, label="The nth odd number",
      q=[r"The sum of the first $n$ odd numbers is $n^2$. Let us express this algebraically.",
         r"For this, we need to know the $n\text{th}$ odd number. What is it?"],
      a=[r"The $n\text{th}$ odd number is $2n - 1$."]),
    W(old=None, label="The sum of the first (n - 1) odd numbers",
      q=[r"What is the sum of the first $(n - 1)$ odd numbers?"],
      steps=[
          r"The sum of the first $n$ odd numbers is $n^2$.",
          r"Putting $n - 1$ in place of $n$, the sum of the first $(n - 1)$ odd numbers is $(n - 1)^2$.",
      ],
      answer=r"The sum of the first $(n - 1)$ odd numbers is $(n - 1)^2$."),
    Q(old=None, label="The same triple from the equation",
      q=NINE + [r"Could we have obtained this triple using the equation $(n - 1)^2 + (2n - 1) = n^2$?"],
      a=NINE_SUB),
    W(old=("C79", "C80"), figure_it_out=True, label="Figure it Out (page 50), Q1",
      q=[r"Find $5$ more Baudhāyana triples using this idea."],
      steps=[
          r"Take the next five odd squares: $49$, $81$, $121$, $169$ and $225$.",
          r"$49 = 2 \times 25 - 1$, so $n = 25$ and $24^2 + 7^2 = 25^2$.",
          r"$81 = 2 \times 41 - 1$, so $n = 41$ and $40^2 + 9^2 = 41^2$.",
          r"$121 = 2 \times 61 - 1$, so $n = 61$ and $60^2 + 11^2 = 61^2$.",
          r"$169 = 2 \times 85 - 1$, so $n = 85$ and $84^2 + 13^2 = 85^2$.",
          r"$225 = 2 \times 113 - 1$, so $n = 113$ and $112^2 + 15^2 = 113^2$.",
      ],
      answer=r"$(7, 24, 25)$, $(9, 40, 41)$, $(11, 60, 61)$, $(13, 84, 85)$ and $(15, 112, 113)$."),
    W(old=("C81", "C82"), figure_it_out=True, label="Figure it Out (page 50), Q2",
      q=[r"Does this method yield non-primitive Baudhāyana triples?",
         r"[Hint: Observe that among the triples generated, one of the smaller sidelengths is one less than the hypotenuse.]"],
      steps=[
          r"In every triple from this method, one of the smaller sidelengths is $n - 1$ and the hypotenuse is $n$.",
          r"A common factor of $n - 1$ and $n$ must also divide their difference, which is $1$.",
          r"So the three numbers cannot have a common factor greater than $1$.",
      ],
      answer=r"No. Every triple obtained by this method is primitive."),
    W(old=("C83", "C84"), figure_it_out=True, label="Figure it Out (page 50), Q3",
      q=[r"Are there primitive triples that cannot be obtained through this method? If yes, give examples."],
      steps=[
          r"In every triple from this method, the hypotenuse is $1$ more than one of the other sides.",
          r"$(8, 15, 17)$ is primitive, as $8^2 + 15^2 = 289 = 17^2$, but $17$ is not $1$ more than $8$ or $15$.",
          r"$(20, 21, 29)$ is primitive, as $20^2 + 21^2 = 841 = 29^2$, but $29$ is not $1$ more than $20$ or $21$.",
          r"$(12, 35, 37)$ is primitive, as $12^2 + 35^2 = 1369 = 37^2$, but $37$ is not $1$ more than $12$ or $35$.",
      ],
      answer=r"Yes. For example, $(8, 15, 17)$, $(20, 21, 29)$ and $(12, 35, 37)$."),
],

# ================================================================== M4
"M4.S12.T12": [
    L("C89", [
        r"2.6 A Long-Standing Open Problem",
        r"The study of Baudhāyana triples inspired the great French mathematician Fermat - who lived during the $17\text{th}$ century - to make a general statement about the sum of powers of positive integers.",
        r"We have seen that there are an infinite number of square numbers that can be written as a sum of two square numbers. This made Fermat wonder if there is a perfect cube that can be written as a sum of two perfect cubes, a fourth power that can be written as a sum of two fourth powers, and so on. In other words, he wondered if there is a solution to the equation",
        r"$x^n + y^n = z^n$,",
        r"where $x$, $y$, and $z$ are natural numbers, and $n > 2$.",
        r"In the margin of a book that dealt with properties and patterns of positive integers (like that of Baudhāyana triples), Fermat wrote that amongst the unending sequence of numbers, one cannot find a single perfect cube that is a sum of two perfect cubes, a fourth power that is a sum of two fourth powers, and so on. So, the equation has no solution for powers greater than $2$. In addition to stating this, Fermat wrote,",
        r'"I have found a truly marvellous proof of this statement, but the margin is too small to contain it".',
        r"No one could ever find Fermat's proof of this statement, which is called Fermat's Last Theorem.",
        r"After his death, many great mathematicians tried their hand at proving this theorem. There followed more than $300$ years of failed attempts in proving it.",
        r"In $1963$, a $10$-year-old boy named Andrew Wiles read a book (The Last Problem by Eric Bell) about Fermat's Last Theorem and its history. Despite reading about the failures of so many great mathematicians, this young boy resolved to prove this theorem.",
        r"He eventually did prove this theorem in $1994$!",
    ]),
    L("C90", [SUM_FERMAT]),
],

"M4.S13.T13": [
    L("C91", [
        r"2.7 Further Applications of the Baudhāyana-Pythagoras Theorem",
        r"The Baudhāyana-Pythagoras theorem is one of the fundamental theorems of geometry. Let us see some of its applications.",
        r"A Problem from Bhāskarāchārya's Līlāvatī",
        r"The following is a translation of a problem from Bhāskarāchārya's (Bhāskara II) Līlāvatī. Try to visualise what you read.",
        LOTUS_Q,
    ] + LOTUS_SOL),
    L("C92", [SUM_BASIC]),
],

"M4.S14.T14": [
    Q(old=("C93", "C94"), label="A Problem from Bhāskarāchārya's Līlāvatī: the depth of the lake",
      q=[LOTUS_Q],
      a=LOTUS_SOL),
],

"M4.S15.T15": [
    W(old=None, figure_it_out=True, label="Figure it Out (page 52), Q1",
      q=[r"Find the diagonal of a square with sidelength $5$ cm."],
      steps=[
          r"The diagonal divides the square into two isosceles right triangles with equal sides $5$ cm, and the diagonal is their hypotenuse.",
          r"So $c^2 = 2 \times 5^2 = 50$.",
          r"$c = \sqrt{50}$ cm. As $7.07^2 = 49.9849$ and $7.08^2 = 50.1264$, it is between $7.07$ cm and $7.08$ cm.",
      ],
      answer=r"The diagonal is $\sqrt{50}$ cm, about $7.07$ cm."),
    W(old=("C60", "C61"), figure_it_out=True, label="Figure it Out (page 52), Q2",
      q=[r"Find the missing sidelengths in the following right triangles:"],
      take_q=["C55.IMG1", "C55.IMG2", "C55.IMG3", "C55.IMG4", "C55.IMG5"],
      steps=[
          r"In each triangle, the side opposite the right angle is the hypotenuse $c$, and $a^2 + b^2 = c^2$.",
          r"Sides $7$ and $9$ at the right angle: $c^2 = 49 + 81 = 130$, so $c = \sqrt{130}$.",
          r"Sides $4$ and $10$ at the right angle: $c^2 = 16 + 100 = 116$, so $c = \sqrt{116}$.",
          r"One side $40$ and hypotenuse $41$: the missing side squared is $1681 - 1600 = 81$, so it is $9$.",
          r"One side $10$ and hypotenuse $\sqrt{200}$: the missing side squared is $200 - 100 = 100$, so it is $10$.",
          r"Sides $10$ and $\sqrt{150}$ at the right angle: $c^2 = 100 + 150 = 250$, so $c = \sqrt{250}$.",
          r"One side $27$ and hypotenuse $45$: the missing side squared is $2025 - 729 = 1296$, so it is $36$.",
      ],
      answer=r"The missing sides are $\sqrt{130}$ (with $7$ and $9$), $\sqrt{116}$ (with $4$ and $10$), $9$ (with $40$ and $41$), $10$ (with $10$ and $\sqrt{200}$), $\sqrt{250}$ (with $10$ and $\sqrt{150}$) and $36$ (with $27$ and $45$)."),
    W(old=("C95", "C96"), figure_it_out=True, label="Figure it Out (page 52), Q3",
      q=[r"Find the sidelength of a rhombus whose diagonals are of length $24$ units and $70$ units."],
      steps=[
          r"The diagonals of a rhombus bisect each other at right angles.",
          r"So they divide the rhombus into $4$ congruent right triangles with perpendicular sides $12$ units and $35$ units.",
          r"The side of the rhombus is the hypotenuse: $c^2 = 12^2 + 35^2 = 144 + 1225 = 1369$.",
          r"So $c = 37$.",
      ],
      answer=r"The sidelength of the rhombus is $37$ units."),
    W(old=("C62", "C63"), figure_it_out=True, label="Figure it Out (page 52), Q4",
      q=[r"Is the hypotenuse the longest side of a right triangle? Justify your answer."],
      steps=[
          r"Let the perpendicular sides be $a$ and $b$, and let the hypotenuse be $c$. Then $c^2 = a^2 + b^2$.",
          r"Since $b^2 > 0$, we have $c^2 > a^2$, so $c > a$.",
          r"Since $a^2 > 0$, we have $c^2 > b^2$, so $c > b$.",
      ],
      answer=r"Yes, the hypotenuse is the longest side of a right triangle."),
    W(old=("C85", "C86"), figure_it_out=True, label="Figure it Out (page 52), Q5",
      q=[r"True or False - Every Baudhāyana triple is either a primitive triple or a scaled version of a primitive triple."],
      steps=[
          r"Take any Baudhāyana triple $(a, b, c)$, and let $f$ be the greatest common factor of $a$, $b$ and $c$.",
          r"If $f = 1$, the triple is primitive.",
          r"If $f > 1$, then $\left(\frac{a}{f}, \frac{b}{f}, \frac{c}{f}\right)$ is a Baudhāyana triple with no common factor greater than $1$, so it is primitive.",
          r"Then $(a, b, c)$ is a scaled version of this primitive triple.",
      ],
      answer=r"True."),
    W(old=("C87", "C88"), figure_it_out=True, label="Figure it Out (page 52), Q6",
      q=[r"Give $5$ examples of rectangles whose sidelengths and diagonals are all integers."],
      steps=[
          r"The diagonal of a rectangle is the hypotenuse of a right triangle whose perpendicular sides are the sides of the rectangle.",
          r"So the two sidelengths and the diagonal must form a Baudhāyana triple.",
          r"$3^2 + 4^2 = 5^2$, $6^2 + 8^2 = 10^2$, $5^2 + 12^2 = 13^2$, $8^2 + 15^2 = 17^2$ and $7^2 + 24^2 = 25^2$.",
      ],
      answer=r"Sample answer: $3 \times 4$ (diagonal $5$), $6 \times 8$ (diagonal $10$), $5 \times 12$ (diagonal $13$), $8 \times 15$ (diagonal $17$) and $7 \times 24$ (diagonal $25$)."),
    W(old=("C51", "C52"), figure_it_out=True, label="Figure it Out (page 52), Q7",
      q=[r"Construct a square whose area is equal to the difference of the areas of squares of sidelengths $5$ units and $7$ units."],
      steps=[
          r"The difference of the areas is $7^2 - 5^2 = 49 - 25 = 24$ square units.",
          r"Draw a side of $5$ units and a perpendicular line at one end of it.",
          r"With the other end as centre and radius $7$ units, draw an arc to cut the perpendicular line. This gives a right triangle with hypotenuse $7$ and one side $5$.",
          r"The third side $b$ satisfies $b^2 = 7^2 - 5^2 = 24$.",
          r"Construct a square on this third side.",
      ],
      answer=r"The square on the third side of the right triangle with hypotenuse $7$ units and one side $5$ units has area $24$ square units."),
    W(old=("C97", "C98"), figure_it_out=True, label="Figure it Out (page 52), Q8",
      q=[r"(i) Using the dots of a grid as the vertices, can you create a square that has an area of (a) $2$ sq. units, (b) $3$ sq. units, (c) $4$ sq. units, and (d) $5$ sq. unit?",
         r"(ii) Suppose the grid extends indefinitely. What are the possible integer-valued areas of squares you can create in this manner?"],
      steps=[
          r"If a side of the square goes $p$ units across and $q$ units up, then by Baudhāyana's Theorem the area of the square is $p^2 + q^2$.",
          r"(a) $2 = 1^2 + 1^2$, so a tilted square of area $2$ sq. units can be drawn.",
          r"(b) $3$ is not a sum of two square numbers, so a square of area $3$ sq. units cannot be drawn.",
          r"(c) $4 = 2^2 + 0^2$, so an upright square of side $2$ units has area $4$ sq. units.",
          r"(d) $5 = 1^2 + 2^2$, so a tilted square of area $5$ sq. units can be drawn.",
          r"(ii) On an endless grid, $p$ and $q$ can be any whole numbers, not both $0$.",
      ],
      answer=r"(i) Yes for (a), (c) and (d). No for (b). (ii) The possible areas are the numbers that are a sum of two square numbers, $p^2 + q^2$, such as $1$, $2$, $4$, $5$, $8$, $9$, $10$, $13$, $16$, $17$, $18$, $20$ and $25$."),
    W(old=("C99", "C100"), figure_it_out=True, label="Figure it Out (page 52), Q9",
      q=[r"Find the area of an equilateral triangle with sidelength $6$ units.",
         r"[Hint: Show that an altitude bisects the opposite side. Use this to find the height.]"],
      steps=[
          r"Draw an altitude. It divides the triangle into two right triangles, each with hypotenuse $6$ and with the altitude as a common side.",
          r"So the two triangles are congruent, and the altitude bisects the opposite side into two parts of $3$ units each.",
          r"If the height is $h$, then $h^2 = 6^2 - 3^2 = 36 - 9 = 27$, so $h = \sqrt{27}$.",
          r"Area $= \frac{1}{2} \times 6 \times \sqrt{27} = 3\sqrt{27}$ square units.",
      ],
      answer=r"The area is $3\sqrt{27} = 9\sqrt{3}$ square units, about $15.59$ square units."),
],

"M4.S16.T16": [
    L("C101", [r"SUMMARY", SUM_BASIC, SUM_RULE, SUM_ISO], name="What we found"),
    L("C102", [SUM_ROOT2, SUM_TRIPLE, SUM_FERMAT]),
],

"NPZ": [
    W(old="C103", label="Puzzle Time: Find the Colours!",
      q=[r"Find the Colours!",
         r"There are $3$ closed boxes - one containing only red balls, the second containing only blue balls and the third containing only green balls. The boxes are labelled RED, BLUE and GREEN such that 'no' box has the correct label. We need to find which label goes with which box. How can this be done if we are allowed to open only one box?"],
      steps=[
          r"No box has the correct label.",
          r"Open the box labelled RED. It cannot contain red balls, so it contains blue balls or green balls.",
          r"If it contains blue balls: the box labelled GREEN cannot contain green or blue balls, so it contains red balls. Then the box labelled BLUE contains green balls.",
          r"If it contains green balls: the box labelled BLUE cannot contain blue or green balls, so it contains red balls. Then the box labelled GREEN contains blue balls.",
      ],
      answer=r"Open any one box, for example the one labelled RED. The colour inside it, together with the fact that every label is wrong, tells us what is in all three boxes."),
],
}

FIGURES = {
    "dotted_square": {
        "title": "A dotted square built on the diagonal of a square", "page": 2,
        "alt": "A square with a larger dashed square built on one of its diagonals.",
        "text": [],
        "draw": "A square drawn with solid lines, its sides horizontal and vertical, with corners at (0,0), (1,0), (1,1) "
                "and (0,1). A larger square drawn with dashed lines has the diagonal from (0,1) to (1,0) as one of its "
                "sides, with corners at (0,1), (1,0), (2,1) and (1,2). No other lines and no labels.",
        "checks": ["The side of the dashed square is the diagonal of the solid square", "The dashed square has twice the area"],
        "avoid": ["lines extended from the sides of the solid square", "any letters or numbers"],
    },
    "paper_squares": {
        "title": "Two identical paper squares, one marked and one cut", "page": 3,
        "alt": "Square 1 with both diagonals and pieces 1 to 4, and an identical Square 2 cut into pieces 5 to 8.",
        "text": ["Square 1", "Identical Square 2", "1", "2", "3", "4", "5", "6", "7", "8"],
        "draw": "Two identical squares of tan paper side by side. Left, captioned Square 1: the whole square with both "
                "diagonals drawn, the four triangles numbered 1 (left), 2 (top), 3 (right) and 4 (bottom). Right, "
                "captioned Identical Square 2: the square cut along both diagonals into four triangles pulled a little "
                "apart, numbered 5 (left), 6 (top), 7 (right) and 8 (bottom).",
        "checks": ["Both squares are the same size", "All eight triangles are congruent"],
        "avoid": ["the pieces arranged around Square 1"],
    },
    "inner_square": {
        "title": "A tilted smaller square inside a larger square", "page": 4,
        "alt": "A square with a dotted tilted square inside it joining the midpoints of its sides.",
        "text": [],
        "draw": "A square drawn with solid lines, its sides horizontal and vertical. Inside it, a smaller square drawn "
                "with dotted lines whose four corners are exactly the midpoints of the four sides of the outer square. "
                "No other lines and no labels.",
        "checks": ["The four corners of the inner square are the midpoints of the outer sides"],
        "avoid": ["horizontal or vertical lines across the squares", "shading", "any letters or numbers"],
    },
    "fold_pqrs": {
        "title": "Folding a square paper into the square PQRS", "page": 4,
        "alt": "A square sheet of paper, and the same sheet with its four corners folded to the centre to make square PQRS.",
        "text": ["P", "Q", "R", "S"],
        "draw": "Two pictures side by side. Left: a plain square sheet of yellow paper. Right: the same sheet with its "
                "four corners folded inward to the centre, giving a square standing on a corner with vertices R at the "
                "top, Q on the right, P at the bottom and S on the left. A dashed outline shows the full sheet before "
                "folding, so P, Q, R and S are the midpoints of its sides. Four short curved arrows show the corners "
                "moving inward. The edges of the folded flaps lie along the lines SQ and PR through the centre.",
        "checks": ["P, Q, R and S are the midpoints of the sides of the dashed outline"],
        "avoid": ["any areas or numbers"],
    },
    "baudhayana_steps": {
        "title": "Joining two squares and drawing four right triangles, step by step", "page": 11,
        "alt": "Two squares of sides a and b joined, then four right triangles with sides a and b drawn one at a time to make a tilted 4-sided figure.",
        "text": ["a", "b", "b - a", "1", "2", "3", "4"],
        "draw": "Five panels in reading order, using a = 2 and b = 3 as proportions and coordinates in these units. "
                "Panel 0 (no number): a square with corners (0,0), (2,0), (2,2), (0,2) joined to a square with corners "
                "(2,0), (5,0), (5,3), (2,3); sides labelled a and b. Panel 1: the same, with a line from (3,0) to (3,3) "
                "and the diagonal from (3,0) to (5,3); the right triangle (3,0), (5,0), (5,3) is shaded blue; bottom "
                "parts labelled a, b - a, a. Panel 2: also the right triangle (0,0), (3,0), (0,2), shaded blue. "
                "Panel 3: also the right triangle (0,2), (2,2), (2,5), shaded blue, with its sides labelled a and a "
                "vertical part labelled b - a. Panel 4: also the right triangle (2,5), (2,3), (5,3), shaded blue, with "
                "sides labelled a and b. In panel 4 the tilted figure has corners (0,2), (2,5), (5,3), (3,0). Number "
                "panels 1 to 4.",
        "checks": ["All four shaded triangles have perpendicular sides a and b",
                   "The tilted figure with corners (0,2), (2,5), (5,3), (3,0) is a square"],
        "avoid": ["the letters T, U, V, W, X", "angle markings"],
    },
    "area_a_plus_b": {
        "title": "Two squares combined using a right triangle", "page": 10,
        "alt": "Two squares, an arrow, and a right triangle with a square on each side; the square on the hypotenuse has area A plus area B.",
        "text": ["+", "Area A", "Area B", "Area A + Area B"],
        "draw": "On the left, a small square, a plus sign and a larger square, then an arrow pointing right. On the "
                "right, a right-angled triangle whose right angle is at the bottom left, with a vertical shorter side "
                "and a horizontal longer side. A square is drawn outward on each side: on the vertical side a square "
                "labelled Area A, on the horizontal side (below it) a square labelled Area B, and on the hypotenuse a "
                "square labelled Area A + Area B. Each label points to its square with an arrow. The two perpendicular "
                "sides equal the sides of the two squares on the left.",
        "checks": ["The squares on the right match the two squares on the left in size", "Each square sits on a whole side of the triangle"],
        "avoid": ["side lengths or numbers"],
    },
    "paper_join_cut": {
        "title": "Two joined paper squares and the two cuts", "page": 13,
        "alt": "A square of side a joined to a square of side b, then the same shape with two cut lines of length c.",
        "text": ["a", "b", "c", "b - a"],
        "draw": "Two drawings one below the other, using a = 2 and b = 3 as proportions. Top: a red square of side a "
                "with corners (0,0), (2,0), (2,2), (0,2) joined to a yellow square of side b with corners (2,0), (5,0), "
                "(5,3), (2,3); sides labelled a, a, b, b. Bottom: the same shape with two straight cut lines from the "
                "point (3,0): one to (0,2) and one to (5,3), each labelled c; the bottom edge labelled a, b - a, a and "
                "the right side labelled b.",
        "checks": ["The cut point is a distance a from the right end of the bottom edge", "Both cuts have the same length"],
        "avoid": ["the pieces rearranged into the larger square"],
    },
    "squares_on_triangle": {
        "title": "The two paper squares on the sides of a right triangle", "page": 14,
        "alt": "A right triangle with a red square of side a, a yellow square of side b and an empty square on the hypotenuse c.",
        "text": ["a", "b", "c"],
        "draw": "A right-angled triangle with its right angle at the bottom left, vertical side a and horizontal side b "
                "with a : b = 2 : 3, and hypotenuse c. On side a, outward to the left, a red square of side a. On side "
                "b, below, a yellow square of side b. On the hypotenuse, outward, an empty white square of side c. "
                "Label a, b and c.",
        "checks": ["Each square sits on a whole side of the triangle", "The square on the hypotenuse is empty"],
        "avoid": ["any paper pieces inside the square on the hypotenuse", "the equation a² + b² = c²"],
    },
    "hypotenuse_covered": {
        "title": "The square on the hypotenuse covered by the three paper pieces", "page": 14,
        "alt": "The same right triangle, with the square on the hypotenuse fully covered by the three red and yellow pieces.",
        "text": ["a", "b", "c"],
        "draw": "The same right-angled triangle with sides a : b = 2 : 3. The squares on sides a and b are now empty "
                "outlines. The square on the hypotenuse c is covered exactly by the three paper pieces cut from the two "
                "joined squares: two right triangles with perpendicular sides a and b turned into place, and the middle "
                "piece, coloured red where it came from the square of side a and yellow where it came from the square of "
                "side b. Label a, b and c.",
        "checks": ["The three pieces fill the square on the hypotenuse with no gap and no overlap"],
        "avoid": ["any numbers"],
    },
    "triangle_5_12": {
        "title": "A right triangle with sides 5 cm, 12 cm and 13 cm", "page": 15,
        "alt": "A right triangle with perpendicular sides 5 cm and 12 cm and hypotenuse 13 cm.",
        "text": ["5 cm", "12 cm", "13 cm"],
        "draw": "A right-angled triangle drawn to scale, with the right angle at the bottom left marked by a small "
                "square. The vertical side is labelled 5 cm, the horizontal side 12 cm and the hypotenuse 13 cm.",
        "checks": ["The sides are in the ratio 5 : 12 : 13", "The right angle is between the 5 cm and 12 cm sides"],
        "avoid": ["squares on the sides"],
    },
}

DROP = {}

NOTES = [
    r"Page 48 lists only (3, 4, 5), (6, 8, 10), (9, 12, 15) and (12, 16, 20) as the triples up to 20; (5, 12, 13) and (8, 15, 17) are missing. The lesson keeps the printed sentence; the answer to 'List down all' gives all six.",
    r"Summary, third point: the book prints 'In an isosceles triangle'; written as 'In an isosceles right triangle', because the relation holds only with a right angle.",
    r"Page 37 prints 'tringle congruence' for triangle congruence; left as printed.",
    r"Page 42 prints 'Baudhayan's instructions' for Baudhāyana's; left as printed.",
    r"Page 48 prints no comma between (5, 12, 13) and (8, 15, 17); page 53 prints '5 sq. unit'; left as printed.",
    r"Picture order on the end Figure it Out Q2: the triangle with sides 7 and 9, first in the book, is shown last; the answer names each triangle by its sides.",
    r"The paper-doubling video places pieces 5 to 8 on different sides of Square 1 from the answer picture; both arrangements give the same square.",
    r"Several old videos open with 'This is a question from your book' over material the book does not ask as a question (for example the Fermat and Summary videos).",
]
