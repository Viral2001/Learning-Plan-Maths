S = {}

# Figure it Out 1.3, Q3: 36 as a triangle and as a square
S["M2.S6.T6.C23"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to show that $36$ dots can make a triangle and also a square, and then show another number in different ways.",
        r"The idea: a triangle of dots has rows of $1$, $2$, $3$ and so on, each row one dot longer than the row above it. A square of dots has as many rows as there are dots in each row.",
        r"Triangle: add the rows one at a time and keep a running total. The first two rows give $1 + 2 = 3$ dots.",
        r"Add the rows of $3$, $4$ and $5$ dots: $3 + 3 = 6$, then $6 + 4 = 10$, then $10 + 5 = 15$.",
        r"Add the rows of $6$, $7$ and $8$ dots: $15 + 6 = 21$, then $21 + 7 = 28$, then $28 + 8 = 36$.",
        r"So draw $8$ rows, one below the other, with $1$ dot in the top row and $8$ dots in the bottom row. These $36$ dots make a triangle.",
        r"Square: we know that $6 \times 6 = 36$. So draw $6$ rows with $6$ dots in each row. The same number of dots now makes a square.",
        r"Another example is $10$. It makes a triangle with rows of $1$, $2$, $3$ and $4$ dots, because $1 + 2 + 3 + 4 = 10$.",
        r"The same $10$ dots also make a rectangle with $2$ rows of $5$ dots, because $2 \times 5 = 10$. Many other numbers and pictures are possible.",
    ],
    answer=r"$36$ dots make a triangle with $8$ rows holding $1$ to $8$ dots, and also a square with $6$ rows of $6$ dots, so $36$ is both a triangular number and a square number.",
)

# Figure it Out 1.3, Q4: hexagonal numbers (approved sample)
S["M2.S6.T6.C25"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the dot pictures have $1$, $7$, $19$ and $37$ dots. We have to name this sequence and find the next number.",
        r"The idea: each picture is the one before it with a new ring of dots around it. So the next number is $37$ plus the dots in the next ring.",
        r"Dots in the first ring: $7 - 1 = 6$.",
        r"Dots in the second ring: $19 - 7 = 12$.",
        r"Dots in the third ring: $37 - 19 = 18$.",
        r"Find the rule: $6 = 6 \times 1$, $12 = 6 \times 2$ and $18 = 6 \times 3$. A hexagon has $6$ sides, and each new ring has one more dot on every side. So the fourth ring has $6 \times 4 = 24$ dots.",
        r"Add the new ring: $37 + 24 = 61$.",
        r"Check: the centre dot and four rings give $1 + 6 + 12 + 18 + 24 = 61$.",
    ],
    answer=r"These are called hexagonal numbers, because the dots form hexagons, and the next number in the sequence is $61$.",
)

# Adding Odd Numbers: first 10 odd numbers
S["M2.S10.T10.C41"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to add the first $10$ odd numbers, which are $1$, $3$, $5$, $7$, $9$, $11$, $13$, $15$, $17$ and $19$.",
        r"The idea: a square of dots can be split into L-shaped layers. We start with $1$ dot in the bottom left corner and wrap one layer after another around it.",
        r"Each new layer adds a row on the top and a column on the right, so it has $2$ more dots than the layer before it. So the layers hold $1$, $3$, $5$, $7$ dots and so on.",
        r"Ten odd numbers mean $10$ layers. They fill a square with $10$ rows and $10$ dots in each row.",
        r"Count the dots in this square: $10 \times 10 = 100$.",
        r"Check by pairing the first number with the last: $1 + 19 = 20$, $3 + 17 = 20$, $5 + 15 = 20$, $7 + 13 = 20$ and $9 + 11 = 20$.",
        r"There are $5$ such pairs, so the total is $5 \times 20 = 100$.",
    ],
    answer=r"The sum of the first $10$ odd numbers is $100$, which is the number of dots in a square with $10$ rows and $10$ columns.",
)

# Adding Odd Numbers: first 100 odd numbers
S["M2.S10.T10.C43"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to add the first $100$ odd numbers. There are too many to add one by one, so we imagine the picture.",
        r"The idea: in a square of dots, each odd number is one L-shaped layer. Small cases show the size of the square.",
        r"One odd number: $1 = 1 \times 1$. Two odd numbers: $1 + 3 = 2 \times 2$. Three odd numbers: $1 + 3 + 5 = 3 \times 3$.",
        r"So the number of odd numbers added is the number of dots along one side. The first $100$ odd numbers fill a square with $100$ rows and $100$ dots in each row.",
        r"Count the dots in this square: $100 \times 100 = 10{,}000$.",
        r"Check by pairing. The $100$th odd number is one less than the $100$th even number: $2 \times 100 = 200$ and $200 - 1 = 199$.",
        r"Pair the first with the last: $1 + 199 = 200$, $3 + 197 = 200$ and so on. The $100$ numbers make $100 \div 2 = 50$ pairs.",
        r"The total of the pairs is $50 \times 200 = 10{,}000$, which matches the square.",
    ],
    answer=r"The sum of the first $100$ odd numbers is $10{,}000$.",
)

# Figure it Out 1.4, Q2: up and down to 100
S["M2.S14.T14.C55"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to add the numbers going up from $1$ to $100$ and then coming down from $99$ to $1$.",
        r"The idea: take a square of dots and count it along its slanting lines, starting from one corner. The lines grow by one dot up to the longest line and then shrink again.",
        r"For a square with $3$ dots on each side, the slanting lines hold $1$, $2$, $3$, $2$ and $1$ dots: $1 + 2 + 3 + 2 + 1 = 9 = 3 \times 3$.",
        r"For a square with $4$ dots on each side: $1 + 2 + 3 + 4 + 3 + 2 + 1 = 16 = 4 \times 4$.",
        r"So the largest number, in the middle of the sum, is the number of dots along one side of the square.",
        r"Here the largest number is $100$, so the picture is a square with $100$ rows and $100$ dots in each row.",
        r"Count the dots: $100 \times 100 = 10{,}000$.",
        r"Check the going up part by pairing: $1 + 100 = 101$, $2 + 99 = 101$ and so on gives $50$ pairs, so it is $50 \times 101 = 5{,}050$.",
        r"The coming down part has no $100$, so it is $5{,}050 - 100 = 4{,}950$. The whole sum is $5{,}050 + 4{,}950 = 10{,}000$.",
    ],
    answer=r"The value of $1 + 2 + 3 + \cdots + 99 + 100 + 99 + \cdots + 3 + 2 + 1$ is $10{,}000$, which is $100 \times 100$.",
)

# Figure it Out 1.6, Q2: complete graphs (approved sample)
S["M3.S18.T18.C83"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the complete graphs have $2$, $3$, $4$, $5$ and $6$ dots, and every dot is joined to every other dot. We have to count the lines, name the sequence and explain it.",
        r"Start with $2$ dots: there is only $1$ line joining them.",
        r"Add a third dot: it must be joined to both old dots, which gives $2$ new lines. So there are $1 + 2 = 3$ lines.",
        r"Add a fourth dot: it is joined to the $3$ old dots. So there are $3 + 3 = 6$ lines.",
        r"Add a fifth dot: it is joined to the $4$ old dots. So there are $6 + 4 = 10$ lines.",
        r"Add a sixth dot: it is joined to the $5$ old dots. So there are $10 + 5 = 15$ lines.",
        r"Name the sequence: $1, 3, 6, 10, 15$ are the triangular numbers, because they are $1$, $1 + 2$, $1 + 2 + 3$, $1 + 2 + 3 + 4$ and $1 + 2 + 3 + 4 + 5$.",
        r"Check the last graph: each of the $6$ dots has $5$ lines, giving $6 \times 5 = 30$ line ends. Each line has $2$ ends, so there are $30 \div 2 = 15$ lines.",
    ],
    answer=r"The complete graphs have $1, 3, 6, 10$ and $15$ lines, which are the triangular numbers, because each new dot is joined to all the earlier dots and adds one more line than the dot before it did.",
)

# Figure it Out 1.1, Q2: how mathematics helped humanity
S["M1.S2.T2.C6"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to explain, with examples, how mathematics has helped people move forward.",
        r"The idea: mathematics helps us to count, measure and find patterns. Once we understand a pattern, we can use it to plan, predict and build.",
        r"Science and space: patterns in the motion of stars and planets led to the theory of gravitation. With it we launch satellites and send rockets to the Moon and to Mars.",
        r"Health: understanding patterns in genomes, which carry the information in living things, has helped doctors to find and cure diseases.",
        r"Democracy: votes are counted with numbers. If three students in a class election get $18$, $15$ and $9$ votes, then $18 + 15 + 9 = 42$ votes were cast.",
        r"The one with $18$ votes wins, with $18 - 15 = 3$ votes more than the next one. Elections in a whole country and its money plans also use such calculations.",
        r"Buildings and bridges: builders measure and calculate before building. A wall with $20$ rows of $50$ bricks needs $20 \times 50 = 1000$ bricks.",
        r"Calendars: a year is about $365$ days and $\frac{1}{4}$ of a day. In $4$ years the extra quarters make $4 \times \frac{1}{4} = 1$ day, so a leap year gets one extra day.",
        r"Machines: clocks, mobile phones, computers and televisions work with numbers. Other examples are also possible.",
    ],
    answer=r"Mathematics has helped humanity move forward by letting us understand patterns and use them in science and space travel, health, elections and money, building, calendars and machines.",
)

# Figure it Out 1.3, Q2: why triangular, square and cube numbers
S["M2.S6.T6.C21"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we are given three number sequences and have to say why each one has its name.",
        r"The idea: a number is named after the shape that exactly that many dots, or small blocks, can make.",
        r"Triangular numbers: put dots in rows of $1$, $2$, $3$ and so on. The totals are $1$, $1 + 2 = 3$, $1 + 2 + 3 = 6$, $1 + 2 + 3 + 4 = 10$ and $1 + 2 + 3 + 4 + 5 = 15$.",
        r"Every such set of rows forms a triangle. For example, $10$ dots make a triangle with rows of $1$, $2$, $3$ and $4$ dots. So these are triangular numbers.",
        r"Square numbers: $1 \times 1 = 1$, $2 \times 2 = 4$, $3 \times 3 = 9$, $4 \times 4 = 16$ and $5 \times 5 = 25$.",
        r"Each has as many rows as there are dots in a row, so the dots form a square. For example, $16$ dots make $4$ rows of $4$ dots.",
        r"Cube numbers: $1 \times 1 \times 1 = 1$, $2 \times 2 \times 2 = 8$, $3 \times 3 \times 3 = 27$, $4 \times 4 \times 4 = 64$ and $5 \times 5 \times 5 = 125$.",
        r"That many small blocks build a cube with equal length, breadth and height. For $64$ blocks, one layer has $4 \times 4 = 16$ blocks and $4$ layers have $16 \times 4 = 64$ blocks.",
    ],
    answer=r"$1, 3, 6, 10, 15$ are called triangular numbers because their dots make triangles, $1, 4, 9, 16, 25$ are squares because their dots make squares, and $1, 8, 27, 64, 125$ are cubes because that many small blocks make cubes.",
)
