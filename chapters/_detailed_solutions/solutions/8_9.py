# Class 8 Chapter 9, The Baudhayana-Pythagoras Theorem
S = {}

S["M1.S3.T3.C21"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a tilted square is drawn inside a larger square, with its corners at the midpoints of the sides. We have to explain why its area is half that of the larger square.",
        r"Draw one north-south line and one east-west line joining the midpoints of opposite sides of the larger square. These lines cross at the centre.",
        r"The two lines cut the larger square into $4$ equal small squares.",
        r"One side of the tilted square runs across each small square, from one corner to the opposite corner. So it is a diagonal of that small square.",
        r"A diagonal cuts a square into two congruent triangles. So the larger square is made of $4 \times 2 = 8$ congruent triangles.",
        r"Of these, $4$ triangles lie inside the tilted square and the other $4$ lie outside it, at the corners.",
        r"So the inside square has $\frac{4}{8} = \frac{1}{2}$ of the area of the larger square.",
    ],
    answer=r"The smaller square has half the area because it is made of $4$ of the $8$ congruent triangles that make up the larger square.",
)

S["M3.S9.T9.C81"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: two paper squares of sides $a$ and $b$, with $a$ smaller than $b$, are joined side by side. We have to cut them into three pieces and make one larger square.",
        r"Place them so that their bottom sides form one straight line of length $a + b$. On this line, mark a point $P$ at a distance $b$ from the left end. The part to the right of $P$ is then $a$ long.",
        r"First cut: cut from $P$ to the top left corner of the small square. This removes a right triangle with perpendicular sides $b$ and $a$.",
        r"Second cut: cut from $P$ to the top right corner of the big square. This removes a right triangle with perpendicular sides $a$ and $b$. We now have three pieces.",
        r"The two triangles are congruent by SAS, so the two cuts have the same length. Call it $c$.",
        r"The two triangles are congruent, so the angle of the right triangle at $P$ equals the angle of the left triangle at the top left corner of the small square. The two acute angles of a right triangle add up to $90^\circ$. So the two angles at $P$ add up to $90^\circ$, and the angle between the two cuts is $180^\circ - 90^\circ = 90^\circ$.",
        r"Keep the middle piece fixed. Turn the left triangle through $90^\circ$ about the top left corner of the small square, so that it comes to lie on top of the small square.",
        r"Turn the right triangle through $90^\circ$ about the top right corner of the big square, so that it lies on top of the big square. The two fit exactly: the upright side $b$ of the first is made up of the step $b - a$ and the upright side $a$ of the second.",
        r"The new shape has all four sides equal to $c$. Its angles at $P$ and at the two turning corners are $90^\circ$, so the fourth is $360^\circ - 270^\circ = 90^\circ$. It is a square.",
        r"No paper has been added or thrown away, so the area of the new square is $c^2 = a^2 + b^2$.",
    ],
    answer=r"The three pieces make one larger square of side $c$, whose area $c^2$ equals the total area $a^2 + b^2$ of the two smaller squares.",
)

S["M3.S13.T13.C112"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to compare the triples $(3, 4, 5)$, $(6, 8, 10)$, $(9, 12, 15)$ and $(12, 16, 20)$ and find what connects them.",
        r"Take $(3, 4, 5)$ as the first triple. It is $(3 \times 1, 4 \times 1, 5 \times 1)$.",
        r"The second is $6 = 3 \times 2$, $8 = 4 \times 2$ and $10 = 5 \times 2$.",
        r"The third is $9 = 3 \times 3$, $12 = 4 \times 3$ and $15 = 5 \times 3$.",
        r"The fourth is $12 = 3 \times 4$, $16 = 4 \times 4$ and $20 = 5 \times 4$.",
        r"So in each triple all three numbers of $(3, 4, 5)$ are multiplied by the same number: $1$, $2$, $3$ or $4$.",
    ],
    answer=r"All these triples are got by multiplying each term of $(3, 4, 5)$ by the same positive integer.",
)

S["M3.S13.T13.C114"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a conjecture is a general statement that we believe to be true from examples, before proving it. We have to make one from the pattern.",
        r"We saw that $(6, 8, 10)$, $(9, 12, 15)$ and $(12, 16, 20)$ are $(3, 4, 5)$ multiplied by $2$, $3$ and $4$.",
        r"Let the multiplying number be $k$. Then the triple is $(3k, 4k, 5k)$.",
        r"Test a new value, $k = 5$: the triple is $(15, 20, 25)$. Here $15^2 + 20^2 = 225 + 400 = 625$ and $25^2 = 625$, so it works.",
        r"So the conjecture is that $(3k, 4k, 5k)$ is a Baudhāyana triple for every positive integer $k$.",
        r"Algebra shows that it is true: $(3k)^2 + (4k)^2 = 9k^2 + 16k^2 = 25k^2 = (5k)^2$.",
    ],
    answer=r"The conjecture is that $(3k, 4k, 5k)$ is a Baudhāyana triple, where $k$ is any positive integer.",
)

S["M3.S13.T13.C128"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need a formula that gives the odd number in position $n$.",
        r"The odd numbers in order are $1, 3, 5, 7, 9$ and so on.",
        r"The even numbers in order are $2, 4, 6, 8, 10$. The $n$th even number is $2n$.",
        r"Each odd number is $1$ less than the even number in the same position. For example, $1 = 2 - 1$, $3 = 4 - 1$ and $5 = 6 - 1$.",
        r"So the $n$th odd number is $2n - 1$.",
        r"Check: for $n = 5$ we get $2 \times 5 - 1 = 9$, which is the fifth number in the list.",
    ],
    answer=r"The $n$th odd number is $2n - 1$.",
)
