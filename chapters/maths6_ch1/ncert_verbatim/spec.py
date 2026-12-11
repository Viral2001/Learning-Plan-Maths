# Class 6 Chapter 1, Patterns in Mathematics: word for word with the NCERT chapter.

BOOK_PAGES = (1, 12)          # pages 13-17 of the PDF are the answer pages

PLAN = {
    "M1": ["M1.S1.T1", "M1.S2.T2", "M1.S3.T3", "M1.S4.T4"],
    # Figure it Out 1.3 is one set (Q1-Q5) in M2.S6.T6; Figure it Out 1.4 is one set (Q1-Q9) in M2.S15.T15.
    "M2": ["M2.S5.T5", "M2.S6.T6", "M2.S7.T7", "M2.S9.T9", "M2.S10.T10", "M2.S11.T11",
           "M2.S12.T12", "N1", "M2.S14.T14", "M2.S15.T15"],
    "M3": ["M3.S16.T16", "M3.S17.T17", "M3.S18.T18", "M3.S19.T19", "M3.S20.T20"],
}

NEW_TOPICS = {
    "N1": {"name": "Questions: Adding Up and Down Gives Squares", "like": "M2.S11.T11", "kind": "questions"},
}

ODD_SUMS = [
    r"$1 = 1$",
    r"$1 + 3 = 4$",
    r"$1 + 3 + 5 = 9$",
    r"$1 + 3 + 5 + 7 = 16$",
    r"$1 + 3 + 5 + 7 + 9 = 25$",
    r"$1 + 3 + 5 + 7 + 9 + 11 = 36$",
    r"$\vdots$",
]

UP_DOWN_SUMS = [
    r"$1 = 1$",
    r"$1 + 2 + 1 = 4$",
    r"$1 + 2 + 3 + 2 + 1 = 9$",
    r"$1 + 2 + 3 + 4 + 3 + 2 + 1 = 16$",
    r"$1 + 2 + 3 + 4 + 5 + 4 + 3 + 2 + 1 = 25$",
    r"$1 + 2 + 3 + 4 + 5 + 6 + 5 + 4 + 3 + 2 + 1 = 36$",
    r"$\vdots$",
]

CONTENT = {
    # ================================================================ 1.1
    "M1.S1.T1": [
        L("C1", [
            r"1.1 What is Mathematics?",
            r"Mathematics is, in large part, the search for patterns, and for the explanations as to why those patterns exist.",
            r"Such patterns indeed exist all around us - in nature, in our homes and schools, and in the motion of the sun, moon, and stars. They occur in everything that we do and see, from shopping and cooking, to throwing a ball and playing games, to understanding weather patterns and using technology.",
            r"The search for patterns and their explanations can be a fun and creative endeavour. It is for this reason that mathematicians think of mathematics both as an art and as a science. This year, we hope that you will get a chance to see the creativity and artistry involved in discovering and understanding mathematical patterns.",
            r"It is important to keep in mind that mathematics aims to not just find out what patterns exist, but also the explanations for why they exist. Such explanations can often then be used in applications well beyond the context in which they were discovered, which can then help to propel humanity forward.",
            r"For example, the understanding of patterns in the motion of stars, planets, and their satellites led humankind to develop the theory of gravitation, allowing us to launch our own satellites and send rockets to the Moon and to Mars; similarly, understanding patterns in genomes has helped in diagnosing and curing diseases - among thousands of other such examples.",
        ]),
        L("C2", [
            r"Mathematics may be viewed as the search for patterns and for the explanations as to why those patterns exist.",
        ]),
    ],
    "M1.S2.T2": [
        Q(old=("C3", "C4"), label="Figure it Out 1.1, Q1", cov="1.1.FiO.Q1", figure_it_out=True,
          q=[r"Can you think of other examples where mathematics helps us in our everyday lives?"],
          a=[r"Some examples are paying for fruits, vegetables, groceries etc. calculation of speed of vehicles, designs or patterns in different buildings, finding area of any plot or out own home. There could be many more such contexts in our everyday lives. Discuss for other examples also."]),
        Q(old=("C5", "C6"), label="Figure it Out 1.1, Q2", cov="1.1.FiO.Q2", figure_it_out=True,
          q=[r"How has mathematics helped propel humanity forward? (You might think of examples involving: carrying out scientific experiments; running our economy and democracy; building bridges, houses or other complex structures; making TVs, mobile phones, computers, bicycles, trains, cars, planes, calendars, clocks, etc.)"],
          a=[r"Teacher student discussion is required."]),
    ],

    # ================================================================ 1.2
    "M1.S3.T3": [
        L("C7", [
            r"1.2 Patterns in Numbers",
            r"Among the most basic patterns that occur in mathematics are patterns of numbers, particularly patterns of whole numbers:",
            r"$0, 1, 2, 3, 4, …$",
            r"The branch of Mathematics that studies patterns in whole numbers is called number theory.",
            r"Number sequences are the most basic and among the most fascinating types of patterns that mathematicians study.",
            r"Table $1$ shows some key number sequences that are studied in Mathematics.",
            r"Table $1$: Examples of number sequences",
            r"$1, 1, 1, 1, 1, 1, 1, …$ (All $1$'s)",
            r"$1, 2, 3, 4, 5, 6, 7, …$ (Counting numbers)",
            r"$1, 3, 5, 7, 9, 11, 13, …$ (Odd numbers)",
            r"$2, 4, 6, 8, 10, 12, 14, …$ (Even numbers)",
        ]),
        L("C8", [
            r"$1, 3, 6, 10, 15, 21, 28, …$ (Triangular numbers)",
            r"$1, 4, 9, 16, 25, 36, 49, …$ (Squares)",
            r"$1, 8, 27, 64, 125, 216, …$ (Cubes)",
        ]),
        L("C9", [
            r"$1, 2, 3, 5, 8, 13, 21, …$ (Virahānka numbers)",
            r"$1, 2, 4, 8, 16, 32, 64, …$ (Powers of $2$)",
            r"$1, 3, 9, 27, 81, 243, 729, …$ (Powers of $3$)",
        ]),
        L("C10", [
            r"Among the most basic patterns that occur in mathematics are number sequences.",
            r"Some important examples of number sequences include the counting numbers, odd numbers, even numbers, square numbers, triangular numbers, cube numbers, Virahānka numbers, and powers of $2$.",
        ]),
    ],
    "M1.S4.T4": [
        Q(old=("C11", "C12"), label="Figure it Out 1.2, Q1", cov="1.2.FiO.Q1", figure_it_out=True,
          q=[r"Can you recognise the pattern in each of the sequences in Table $1$?"],
          a=[r"Yes, There is a pattern in each case.",
             r"Powers of $2$ - $1, 2, 4 = 2 \times 2$, $8 = 2 \times 2 \times 2$, $16 = 2 \times 2 \times 2 \times 2$ …",
             r"Powers of $3$ - $1, 3, 9 = 3 \times 3$, $27 = 3 \times 3 \times 3$, …",
             r"Virahanka numbers - $1, 2, 3, 5 = 2 + 3$, $8 = 3 + 5$, $13 = 5 + 8$, ….",
             r"Rest of the patterns have been shown on page $4$, Table $2$"],
          qfig="table1", afig="table2"),
        W(old=("C13", "C14"), label="Figure it Out 1.2, Q2", cov="1.2.FiO.Q2", figure_it_out=True,
          q=[r"Rewrite each sequence of Table $1$ in your notebook, along with the next three numbers in each sequence! After each sequence, write in your own words what is the rule for forming the numbers in the sequence."],
          steps=[
              r"All $1$'s: $1, 1, 1, 1, 1, 1, 1, 1, 1, 1$. Rule: every number is $1$.",
              r"Counting numbers: $1, 2, 3, 4, 5, 6, 7, 8, 9, 10$. Rule: add $1$ to the number before.",
              r"Odd numbers: $1, 3, 5, 7, 9, 11, 13, 15, 17, 19$. Rule: start with $1$ and add $2$ each time.",
              r"Even numbers: $2, 4, 6, 8, 10, 12, 14, 16, 18, 20$. Rule: start with $2$ and add $2$ each time.",
              r"Triangular numbers: $1, 3, 6, 10, 15, 21, 28, 36, 45, 55$. Rule: add $2$, then $3$, then $4$, and so on, so $28 + 8 = 36$, $36 + 9 = 45$ and $45 + 10 = 55$.",
              r"Squares: $1, 4, 9, 16, 25, 36, 49, 64, 81, 100$. Rule: multiply each counting number by itself, so $8 \times 8 = 64$, $9 \times 9 = 81$ and $10 \times 10 = 100$.",
              r"Cubes: $1, 8, 27, 64, 125, 216, 343, 512, 729$. Rule: multiply each counting number by itself three times, so $7 \times 7 \times 7 = 343$, $8 \times 8 \times 8 = 512$ and $9 \times 9 \times 9 = 729$.",
              r"Virahānka numbers: $1, 2, 3, 5, 8, 13, 21, 34, 55, 89$. Rule: add the two numbers before, so $13 + 21 = 34$, $21 + 34 = 55$ and $34 + 55 = 89$.",
              r"Powers of $2$: $1, 2, 4, 8, 16, 32, 64, 128, 256, 512$. Rule: multiply the number before by $2$.",
              r"Powers of $3$: $1, 3, 9, 27, 81, 243, 729, 2187, 6561, 19683$. Rule: multiply the number before by $3$.",
          ],
          answer=r"Sample answer: The next three numbers are $1, 1, 1$ (All $1$'s); $8, 9, 10$ (Counting numbers); $15, 17, 19$ (Odd numbers); $16, 18, 20$ (Even numbers); $36, 45, 55$ (Triangular numbers); $64, 81, 100$ (Squares); $343, 512, 729$ (Cubes); $34, 55, 89$ (Virahānka numbers); $128, 256, 512$ (Powers of $2$); $2187, 6561, 19683$ (Powers of $3$). The rule for each sequence is given in the steps above.",
          qfig="table1"),
    ],

    # ================================================================ 1.3
    "M2.S5.T5": [
        L("C15", [
            r"1.3 Visualising Number Sequences",
            r"Many number sequences can be visualised using pictures. Visualising mathematical objects through pictures or diagrams can be a very fruitful way to understand mathematical patterns and concepts.",
            r"Let us represent the first seven sequences in Table $1$ using the following pictures.",
            r"Table $2$: Pictorial representation of some number sequences",
            r"[[fig:table2]]",
            r"All $1$'s: $1, 1, 1, 1, 1$",
            r"Counting numbers: $1, 2, 3, 4, 5$",
            r"Odd numbers: $1, 3, 5, 7, 9$",
            r"Even numbers: $2, 4, 6, 8, 10$",
        ]),
        L("C16", [
            r"Triangular numbers: $1, 3, 6, 10, 15$",
            r"Squares: $1, 4, 9, 16, 25$",
            r"Cubes: $1, 8, 27, 64, 125$",
        ]),
        L("C17", [
            r"Visualising number sequences using pictures can help to understand sequences and the relationships between them.",
        ]),
    ],
    "M2.S6.T6": [
        W(old=("C18", "C19"), label="Figure it Out 1.3, Q1", cov="1.3.FiO.Q1", figure_it_out=True,
          q=[r"Copy the pictorial representations of the number sequences in Table $2$ in your notebook, and draw the next picture for each sequence!"],
          steps=[
              r"All $1$'s: every picture is a single dot, so the next picture is again $1$ dot.",
              r"Counting numbers: one more dot is added each time, so the next picture is a row of $5 + 1 = 6$ dots.",
              r"Odd numbers: $2$ more dots are added each time, so the next picture has $9 + 2 = 11$ dots.",
              r"Even numbers: one more dot is added to each of the $2$ rows, so the next picture has $2$ rows of $6$ dots, which is $12$ dots.",
              r"Triangular numbers: a new bottom row of $6$ dots is added, so the next picture has $15 + 6 = 21$ dots.",
              r"Squares: the next picture is a square with $6$ rows of $6$ dots, which is $6 \times 6 = 36$ dots.",
              r"Cubes: the next picture is a cube with $6$ small cubes along each edge, which is $6 \times 6 \times 6 = 216$ small cubes.",
          ],
          answer=r"The next pictures show $1$ (All $1$'s), $6$ (Counting numbers), $11$ (Odd numbers), $12$ (Even numbers), $21$ (Triangular numbers), $36$ (Squares) and $216$ (Cubes)."),
        Q(old=("C20", "C21"), label="Figure it Out 1.3, Q2", cov="1.3.FiO.Q2", figure_it_out=True,
          q=[r"Why are $1, 3, 6, 10, 15, …$ called triangular numbers? Why are $1, 4, 9, 16, 25, …$ called square numbers or squares? Why are $1, 8, 27, 64, 125, …$ called cubes?"],
          a=[r"Refer Table $2$, page $4$, and check for yourself."]),
        Q(old=("C25", "C26"), label="Figure it Out 1.3, Q3", cov="1.3.FiO.Q3", figure_it_out=True,
          q=[r"You will have noticed that $36$ is both a triangular number and a square number! That is, $36$ dots can be arranged perfectly both in a triangle and in a square. Make pictures in your notebook illustrating this!",
             r"This shows that the same number can be represented differently, and play different roles, depending on the context. Try representing some other numbers pictorially in different ways!"],
          a=[r"Refer Table $2$, page $4$, and draw."]),
        Q(old=("C27", "C28"), label="Figure it Out 1.3, Q4", cov="1.3.FiO.Q4", figure_it_out=True,
          q=[r"What would you call the following sequence of numbers?",
             r"$1, 7, 19, 37$",
             r"That's right, they are called hexagonal numbers! Draw these in your notebook. What is the next number in the sequence?"],
          a=[r"$61$."]),
        Q(old=("C29", "C30"), label="Figure it Out 1.3, Q5", cov="1.3.FiO.Q5", figure_it_out=True,
          q=[r"Can you think of pictorial ways to visualise the sequence of Powers of $2$? Powers of $3$?"],
          a=[r"Sequence of powers of $2$ - given on page $6$",
             r"Sequence of powers of $3$ - One of the ways could be -"]),
    ],
    "M2.S7.T7": [
        L("C22", [
            r"You will have noticed that $36$ is both a triangular number and a square number! That is, $36$ dots can be arranged perfectly both in a triangle and in a square.",
            r"This shows that the same number can be represented differently, and play different roles, depending on the context.",
        ]),
        L("C23", [
            r"$1, 7, 19, 37$",
            r"That's right, they are called hexagonal numbers!",
        ]),
        L("C24", [
            r"Here is one possible way of thinking about Powers of $2$:",
            r"[[fig:powers2]]",
            r"$1, 2, 4, 8, 16$",
        ]),
    ],

    # ================================================================ 1.4
    "M2.S9.T9": [
        L("C31", [
            r"1.4 Relations among Number Sequences",
            r"Sometimes, number sequences can be related to each other in surprising ways.",
            r"Example: What happens when we start adding up odd numbers?",
        ] + ODD_SUMS + [
            r"This is a really beautiful pattern!",
        ]),
        L("C32", [
            r"The answer is that the pattern does happen forever. But why? As mentioned earlier, the reason why the pattern happens is just as important and exciting as the pattern itself.",
            r"A picture can explain it",
            r"Visualising with a picture can help explain the phenomenon. Recall that square numbers are made by counting the number of dots in a square grid.",
            r"Here is how it can be done:",
            r"[[fig:lshape6]]",
            r"This picture now makes it evident that",
            r"$1 + 3 + 5 + 7 + 9 + 11 = 36$.",
            r"Because such a picture can be made for a square of any size, this explains why adding up odd numbers gives square numbers.",
        ]),
        L("C33", [
            r"Sometimes number sequences can be related to each other in beautiful and remarkable ways. For example, adding up the sequence of odd numbers starting with $1$ gives square numbers.",
        ]),
    ],
    "M2.S10.T10": [
        Q(old=("C34", "C35"), label="Example 1: Adding up odd numbers", cov="1.4.ex1",
          q=[r"Example: What happens when we start adding up odd numbers?"],
          a=ODD_SUMS + [r"This is a really beautiful pattern!"]),
    ],
    "M2.S11.T11": [
        Q(old=("C36", "C37"), cov="1.4.q1",
          q=[r"Why does this happen? Do you think it will happen forever?"],
          a=[r"The answer is that the pattern does happen forever. But why? As mentioned earlier, the reason why the pattern happens is just as important and exciting as the pattern itself.",
             r"Visualising with a picture can help explain the phenomenon. Recall that square numbers are made by counting the number of dots in a square grid.",
             r"This picture now makes it evident that $1 + 3 + 5 + 7 + 9 + 11 = 36$.",
             r"Because such a picture can be made for a square of any size, this explains why adding up odd numbers gives square numbers."]),
        Q(old=("C38", "C39"), cov="1.4.q2",
          q=[r"How can we partition the dots in a square grid into odd numbers of dots: $1, 3, 5, 7, …$ ?",
             r"Think about it for a moment before reading further!"],
          a=[r"Here is how it can be done:",
             r"This picture now makes it evident that $1 + 3 + 5 + 7 + 9 + 11 = 36$."]),
        Q(old=("C40", "C41"), cov="1.4.q3",
          q=[r"By drawing a similar picture, can you say what is the sum of the first $10$ odd numbers?"],
          a=[r"$100$"]),
        Q(old=("C42", "C43"), cov="1.4.q4",
          q=[r"Now by imagining a similar picture, or by drawing it partially, as needed, can you say what is the sum of the first $100$ odd numbers?"],
          a=[r"$10000$"]),
    ],
    "M2.S12.T12": [
        L("C44", [
            r"Another example of such a relation between sequences:",
            r"Adding up and down",
            r"Let us look at the following pattern:",
        ] + UP_DOWN_SUMS),
        L("C45", [
            r"This seems to be giving yet another way of getting the square numbers - by adding the counting numbers up and then down!",
        ]),
        L("C46", [
            r"Visualising number sequences using pictures can help to understand sequences and the relationships between them.",
        ]),
    ],
    "N1": [
        W(old=None, label="Adding up and down: a pictorial explanation", cov="1.4.q5",
          q=[r"Let us look at the following pattern:"] + UP_DOWN_SUMS + [
              r"This seems to be giving yet another way of getting the square numbers - by adding the counting numbers up and then down!",
              r"Can you find a similar pictorial explanation?"],
          steps=[
              r"Take a square grid with $6$ rows of $6$ dots. It has $6 \times 6 = 36$ dots.",
              r"Split the grid along its slanting lines, starting at one corner and ending at the opposite corner.",
              r"The slanting lines have $1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1$ dots.",
              r"Every dot is counted once, so $1 + 2 + 3 + 4 + 5 + 6 + 5 + 4 + 3 + 2 + 1 = 36$.",
              r"A square grid of any size can be split in the same way.",
          ],
          answer=r"Yes. Counting the dots of a square grid along its slanting lines adds the counting numbers up and then down, so the total is always a square number.",
          qfig="grid6", take_a=["C45.IMG2"]),
    ],
    "M2.S14.T14": [
        L("C51", [
            r"Sometimes, number sequences can be related to each other in surprising ways.",
            r"For example, adding up the sequence of odd numbers starting with $1$ gives square numbers.",
        ]),
        L("C52", [
            r"Sometimes number sequences can be related to each other in beautiful and remarkable ways.",
        ]),
        L("C53", [
            r"Visualising number sequences using pictures can help to understand sequences and the relationships between them.",
        ]),
    ],
    "M2.S15.T15": [
        Q(old=("C47", "C48"), label="Figure it Out 1.4, Q1", cov="1.4.FiO.Q1", figure_it_out=True,
          q=[r"Can you find a similar pictorial explanation for why adding counting numbers up and down, i.e., $1$, $1 + 2 + 1$, $1 + 2 + 3 + 2 + 1$, …, gives square numbers?"],
          a=[r"One of the ways is -",
             r"$1$, $1 + 2 + 1$, $1 + 2 + 3 + 2 + 1$, …,"]),
        Q(old=("C49", "C50"), label="Figure it Out 1.4, Q2", cov="1.4.FiO.Q2", figure_it_out=True,
          q=[r"By imagining a large version of your picture, or drawing it partially, as needed, can you see what will be the value of $1 + 2 + 3 + ⋯ + 99 + 100 + 99 + ⋯ + 3 + 2 + 1$?"],
          a=[r"$10{,}000$"]),
        Q(old=("C54", "C55"), label="Figure it Out 1.4, Q3", cov="1.4.FiO.Q3", figure_it_out=True,
          q=[r"Which sequence do you get when you start to add the All $1$'s sequence up? What sequence do you get when you add the All $1$'s sequence up and down?"],
          a=[r"• $1$, $1 + 1$, $1 + 1 + 1$, $1 + 1 + 1 + 1$, … $= 1, 2, 3, 4, …$ (Counting numbers)",
             r"• $1$, $1 + 1 + 1$, $1 + 1 + 1 + 1 + 1$, … $= 1, 3, 5, …$ (Odd numbers)"]),
        Q(old=("C56", "C57"), label="Figure it Out 1.4, Q4", cov="1.4.FiO.Q4", figure_it_out=True,
          q=[r"Which sequence do you get when you start to add the counting numbers up? Can you give a smaller pictorial explanation?"],
          a=[r"$1$, $1 + 2$, $1 + 2 + 3$, $1 + 2 + 3 + 4$, ………",
             r"Which is triangular number sequence. For pictorial representation refer Table $2$ on page $4$",
             r"(Try it for isosceles right triangle also.)"]),
        Q(old=("C58", "C59"), label="Figure it Out 1.4, Q5", cov="1.4.FiO.Q5", figure_it_out=True,
          q=[r"What happens when you add up pairs of consecutive triangular numbers? That is, take $1 + 3$, $3 + 6$, $6 + 10$, $10 + 15$, … Which sequence do you get? Why? Can you explain it with a picture?"],
          a=[r"We get: $4, 9, 16, 25$, ……… (Square numbers).",
             r"For the pictorial representation refer Table $2$ on page $4$"]),
        Q(old=("C60", "C61"), label="Figure it Out 1.4, Q6", cov="1.4.FiO.Q6", figure_it_out=True,
          q=[r"What happens when you start to add up powers of $2$ starting with $1$, i.e., take $1$, $1 + 2$, $1 + 2 + 4$, $1 + 2 + 4 + 8$, … ? Now add $1$ to each of these numbers - what numbers do you get? Why does this happen?"],
          a=[r"• We get, $1, 3, 7, 15, 31$, …………",
             r"• After adding $1$ to each number, we get: $2, 4, 8, 16, 32$, ……",
             r"Refer the picture on page $6$."]),
        Q(old=("C62", "C63"), label="Figure it Out 1.4, Q7", cov="1.4.FiO.Q7", figure_it_out=True,
          q=[r"What happens when you multiply the triangular numbers by $6$ and add $1$? Which sequence do you get? Can you explain it with a picture?"],
          a=[r"$(1 \times 6) + 1$, $(3 \times 6) + 1$, $(6 \times 6) + 1$, $(10 \times 6) + 1$, $(15 \times 6) + 1$, …",
             r"$= 7, 19, 37, 61, 91$, ….",
             r"For picture refer picture in Q.$4$ page $5$."]),
        Q(old=("C64", "C65"), label="Figure it Out 1.4, Q8", cov="1.4.FiO.Q8", figure_it_out=True,
          q=[r"What happens when you start to add up hexagonal numbers, i.e., take $1$, $1 + 7$, $1 + 7 + 19$, $1 + 7 + 19 + 37$, … ? Which sequence do you get? Can you explain it using a picture of a cube?"],
          a=[r"$1, 8, 27, 64$, ……… We get cube numbers.",
             r"For picture, refer Table $2$, page $4$"]),
        W(old=("C66", "C67"), label="Figure it Out 1.4, Q9", cov="1.4.FiO.Q9", figure_it_out=True,
          q=[r"Find your own patterns or relations in and among the sequences in Table $1$. Can you explain why they happen with a picture or otherwise?"],
          steps=[
              r"Take the squares from Table $1$: $1, 4, 9, 16, 25, …$",
              r"Subtract each square from the next one: $4 - 1 = 3$, $9 - 4 = 5$, $16 - 9 = 7$, $25 - 16 = 9$.",
              r"The differences $3, 5, 7, 9, …$ are odd numbers.",
              r"In a picture, a $4 \times 4$ square of dots grows into a $5 \times 5$ square when we add $4$ dots along one side, $4$ dots along another side and $1$ dot in the corner: $4 + 4 + 1 = 9$.",
          ],
          answer=r"Sample answer: The differences between neighbouring square numbers are the odd numbers $3, 5, 7, 9, …$, because each bigger square is the smaller square with an L-shaped layer of an odd number of dots added to it.",
          qfig="table1", afig="square_gaps"),
    ],

    # ================================================================ 1.5
    "M3.S16.T16": [
        L("C68", [
            r"1.5 Patterns in Shapes",
            r"Other important and basic patterns that occur in Mathematics are patterns of shapes. These shapes may be in one, two, or three dimensions ($1$D, $2$D, or $3$D) - or in even more dimensions. The branch of Mathematics that studies patterns in shapes is called geometry.",
            r"Shape sequences are one important type of shape pattern that mathematicians study. Table $3$ shows a few key shape sequences that are studied in Mathematics.",
            r"Table $3$: Examples of shape sequences",
            r"[[fig:table3]]",
            r"Regular Polygons: Triangle, Quadrilateral, Pentagon, Hexagon, Heptagon, Octagon, Nonagon, Decagon",
            r"Complete Graphs: $K_2$, $K_3$, $K_4$, $K_5$, $K_6$",
        ]),
        L("C69", [
            r"Stacked Squares",
            r"Stacked Triangles",
            r"Koch Snowflake",
            r"Some important examples of shape sequences include regular polygons, complete graphs, stacked triangles and squares, and Koch snowflake iterations.",
        ]),
        L("C70", [
            r"Shape sequences are another basic type of pattern in mathematics.",
        ]),
    ],
    "M3.S17.T17": [
        Q(old=("C71", "C72"), label="Figure it Out 1.5, Q1", cov="1.5.FiO.Q1", figure_it_out=True,
          q=[r"Can you recognise the pattern in each of the sequences in Table $3$?"],
          a=[r"Yes.",
             r"• $3, 4, 5, 6, 7, 8, 9, 10$",
             r"One of the ways to interpret this is that we get a sequence of number of sides of the pictures of the shapes",
             r"• $1, 3, 6, 10, 15$",
             r"• $1, 4, 9, 16, 25$",
             r"• $1, 4, 9, 16, 25$",
             r"• $3$, $3 \times 4$, $3 \times 4 \times 4$, $3 \times 4 \times 4 \times 4$, $3 \times 4 \times 4 \times 4 \times 4$"]),
        W(old=("C73", "C74"), label="Figure it Out 1.5, Q2", cov="1.5.FiO.Q2", figure_it_out=True,
          q=[r"Try and redraw each sequence in Table $3$ in your notebook. Can you draw the next shape in each sequence? Why or why not? After each sequence, describe in your own words what is the rule or pattern for forming the shapes in the sequence."],
          steps=[
              r"Regular Polygons: each shape has one more side than the one before, and all its sides are equal. After the decagon with $10$ sides comes a regular polygon with $11$ sides.",
              r"Complete Graphs: add one new point and join it to every point already there. The next shape, $K_7$, has $7$ points and $15 + 6 = 21$ lines.",
              r"Stacked Squares: add one more row and one more column of little squares. The next shape has $6 \times 6 = 36$ little squares.",
              r"Stacked Triangles: add one more row of little triangles at the bottom. The next shape has $6$ rows and $25 + 11 = 36$ little triangles.",
              r"Koch Snowflake: replace every line segment by a 'speed bump'. The fifth shape has $768$ line segments, so the next one has $768 \times 4 = 3072$ line segments.",
          ],
          answer=r"Sample answer: The next shape can be drawn in the first four sequences, because each rule only adds a little to the shape before. The next Koch Snowflake follows a clear rule too, but its $3072$ line segments are so small that it is very hard to draw by hand."),
    ],

    # ================================================================ 1.6
    "M3.S18.T18": [
        L("C75", [
            r"1.6 Relation to Number Sequences",
            r"Often, shape sequences are related to number sequences in surprising ways. Such relationships can be helpful in studying and understanding both the shape sequence and the related number sequence.",
            r"Example: The number of sides in the shape sequence of Regular Polygons is given by the counting numbers starting at $3$, i.e., $3, 4, 5, 6, 7, 8, 9, 10, …$. That is why these shapes are called, respectively, regular triangle, quadrilateral (i.e., square), pentagon, hexagon, heptagon, octagon, nonagon, decagon, etc., respectively.",
            r"The word 'regular' refers to the fact that these shapes have equal-length sides and also equal 'angles' (i.e., the sides look the same and the corners also look the same). We will discuss angles in more depth in the next chapter.",
        ]),
        L("C76", [
            r"The other shape sequences in Table $3$ also have beautiful relationships with number sequences.",
        ]),
        L("C77", [
            r"Shape sequences also exhibit many interesting relationships with number sequences.",
        ]),
    ],
    "M3.S19.T19": [
        Q(old=("C78", "C79"), label="Figure it Out 1.6, Q1", cov="1.6.FiO.Q1", figure_it_out=True,
          q=[r"Count the number of sides in each shape in the sequence of Regular Polygons. Which number sequence do you get? What about the number of corners in each shape in the sequence of Regular Polygons? Do you get the same number sequence? Can you explain why this happens?"],
          a=[r"• Number of sides $= 3, 4, 5, 6, 7, 8, 9, 10$… We get counting number sequence, starting with $3$.",
             r"• Number of Corners $= 3, 4, 5, 6, 7, 8, 9, 10$… Yes, we get the same number sequence",
             r"• in any closed figure, number of sides $=$ number of corners (vertices)."]),
        Q(old=("C80", "C81"), label="Figure it Out 1.6, Q2", cov="1.6.FiO.Q2", figure_it_out=True,
          q=[r"Count the number of lines in each shape in the sequence of Complete Graphs. Which number sequence do you get? Can you explain why?"],
          a=[r"• $1, 3, 6, 10, 15$. This is a Triangle number sequence"]),
        Q(old=("C82", "C83"), label="Figure it Out 1.6, Q3", cov="1.6.FiO.Q3", figure_it_out=True,
          q=[r"How many little squares are there in each shape of the sequence of Stacked Squares? Which number sequence does this give? Can you explain why?"],
          a=[r"• $1, 4, 9, 16, 25$. This is a Square number sequence.",
             r"• Squares can be drawn using these number of dots."]),
        Q(old=("C84", "C85"), label="Figure it Out 1.6, Q4", cov="1.6.FiO.Q4", figure_it_out=True,
          q=[r"How many little triangles are there in each shape of the sequence of Stacked Triangles? Which number sequence does this give? Can you explain why? (Hint: In each shape in the sequence, how many triangles are there in each row?)"],
          a=[r"$1, 4, 9, 16, 25$",
             r"$= 1$, $1 + 2 + 1$, $1 + 2 + 3 + 2 + 1$, ……….",
             r"Square number sequence (As adding up and down) gives us square number sequence."]),
        Q(old=("C86", "C87"), label="Figure it Out 1.6, Q5", cov="1.6.FiO.Q5", figure_it_out=True,
          q=[r"To get from one shape to the next shape in the Koch Snowflake sequence, one replaces each line segment '-' by a 'speed bump'. As one does this more and more times, the changes become tinier and tinier with very very small line segments. How many total line segments are there in each shape of the Koch Snowflake? What is the corresponding number sequence? (The answer is $3, 12, 48, …$, i.e., $3$ times Powers of $4$; this sequence is not shown in Table $1$.)"],
          a=[r"• Total line segments in each shape: $3, 12, 48, 192, 768$",
             r"• Corresponding sequence: $3$, $3 \times 4$, $3 \times 4 \times 4$, $3 \times 4 \times 4 \times 4$, $3 \times 4 \times 4 \times 4 \times 4$,…"]),
    ],

    # ================================================================ Summary
    "M3.S20.T20": [
        L("C88", [
            r"Summary",
            r"• Mathematics may be viewed as the search for patterns and for the explanations as to why those patterns exist.",
            r"• Among the most basic patterns that occur in mathematics are number sequences.",
            r"• Some important examples of number sequences include the counting numbers, odd numbers, even numbers, square numbers, triangular numbers, cube numbers, Virahānka numbers, and powers of $2$.",
            r"• Sometimes number sequences can be related to each other in beautiful and remarkable ways. For example, adding up the sequence of odd numbers starting with $1$ gives square numbers.",
            r"• Visualising number sequences using pictures can help to understand sequences and the relationships between them.",
            r"• Shape sequences are another basic type of pattern in mathematics. Some important examples of shape sequences include regular polygons, complete graphs, stacked triangles and squares, and Koch snowflake iterations. Shape sequences also exhibit many interesting relationships with number sequences.",
        ]),
    ],
}

FIGURES = {
    "table1": {
        "title": "Table 1: Examples of number sequences", "page": 3,
        "alt": "A two-column table of ten number sequences, each with its name in brackets.",
        "text": ["Table 1: Examples of number sequences",
                 "1, 1, 1, 1, 1, 1, 1, ...", "(All 1's)",
                 "1, 2, 3, 4, 5, 6, 7, ...", "(Counting numbers)",
                 "1, 3, 5, 7, 9, 11, 13, ...", "(Odd numbers)",
                 "2, 4, 6, 8, 10, 12, 14, ...", "(Even numbers)",
                 "1, 3, 6, 10, 15, 21, 28, ...", "(Triangular numbers)",
                 "1, 4, 9, 16, 25, 36, 49, ...", "(Squares)",
                 "1, 8, 27, 64, 125, 216, ...", "(Cubes)",
                 "1, 2, 3, 5, 8, 13, 21, ...", "(Virahānka numbers)",
                 "1, 2, 4, 8, 16, 32, 64, ...", "(Powers of 2)",
                 "1, 3, 9, 27, 81, 243, 729, ...", "(Powers of 3)"],
        "draw": "A heading 'Table 1: Examples of number sequences' above a rounded box with a pale cream fill. Inside, ten rows in two left-aligned columns. Left column the numbers, right column the name in brackets, in this order: '1, 1, 1, 1, 1, 1, 1, ...' (All 1's); '1, 2, 3, 4, 5, 6, 7, ...' (Counting numbers); '1, 3, 5, 7, 9, 11, 13, ...' (Odd numbers); '2, 4, 6, 8, 10, 12, 14, ...' (Even numbers); '1, 3, 6, 10, 15, 21, 28, ...' (Triangular numbers); '1, 4, 9, 16, 25, 36, 49, ...' (Squares); '1, 8, 27, 64, 125, 216, ...' (Cubes); '1, 2, 3, 5, 8, 13, 21, ...' (Virahānka numbers); '1, 2, 4, 8, 16, 32, 64, ...' (Powers of 2); '1, 3, 9, 27, 81, 243, 729, ...' (Powers of 3).",
        "checks": ["Exactly ten rows in the order given", "The Cubes row stops at 216 before the dots"],
        "avoid": ["any next term beyond those listed", "any rule written beside a row"],
    },
    "table2": {
        "title": "Table 2: Pictures of number sequences", "page": 4,
        "alt": "Seven number sequences drawn as pictures, five pictures in each row: single dots, rows of dots, two-row dot patterns, dot triangles, dot squares and cubes.",
        "text": ["Table 2: Pictorial representation of some number sequences",
                 "All 1's", "1", "1", "1", "1", "1",
                 "Counting numbers", "1", "2", "3", "4", "5",
                 "Odd numbers", "1", "3", "5", "7", "9",
                 "Even numbers", "2", "4", "6", "8", "10",
                 "Triangular numbers", "1", "3", "6", "10", "15",
                 "Squares", "1", "4", "9", "16", "25",
                 "Cubes", "1", "8", "27", "64", "125"],
        "draw": "A heading 'Table 2: Pictorial representation of some number sequences' above seven rows. Each row has five pictures from left to right with its number printed under each picture, and the row name at the right end. Row 1 'All 1's': one green dot, five times; numbers 1, 1, 1, 1, 1. Row 2 'Counting numbers': a single horizontal line of 1, 2, 3, 4, 5 red dots; numbers 1, 2, 3, 4, 5. Row 3 'Odd numbers': blue dots; first picture 1 dot; then two rows, left aligned, with (top, bottom) = (1, 2), (2, 3), (3, 4), (4, 5) dots; numbers 1, 3, 5, 7, 9. Row 4 'Even numbers': green dots in two equal rows of 1, 2, 3, 4, 5 dots; numbers 2, 4, 6, 8, 10. Row 5 'Triangular numbers': red dots stacked as triangles with 1, 2, 3, 4, 5 rows, each row one dot longer than the row above; numbers 1, 3, 6, 10, 15. Row 6 'Squares': blue dots in square grids 1 by 1, 2 by 2, 3 by 3, 4 by 4, 5 by 5; numbers 1, 4, 9, 16, 25. Row 7 'Cubes': 3D cubes built of unit cubes with 1, 2, 3, 4, 5 unit cubes along each edge, coloured orange, yellow, green, blue, red; numbers 1, 8, 27, 64, 125.",
        "checks": ["Dot counts in every picture equal the number under it", "The five cubes have exactly 1, 2, 3, 4 and 5 unit cubes along each edge"],
        "avoid": ["a sixth picture in any row"],
    },
    "powers2": {
        "title": "Powers of 2 as joined shapes", "page": 6,
        "alt": "A dot, two joined dots, a square, a cube and two joined cubes, labelled 1, 2, 4, 8 and 16.",
        "text": ["1", "2", "4", "8", "16"],
        "draw": "Five figures in a row, each made of dots joined by lines, with its number printed under it. In every figure after the first, one copy of the previous figure is black and a second copy is blue, and thin light-grey lines join matching dots of the two copies. Figure 1: one black dot. Figure 2: a black dot and a blue dot joined by a grey line. Figure 3: a square, the top two dots black joined by a black line, the bottom two blue joined by a blue line, grey vertical sides. Figure 4: a cube in oblique view, one black square face and one blue square face shifted down and right, joined by four grey lines. Figure 5: a black cube and a blue cube shifted well down and right, with eight grey lines joining matching corners. Under the figures: 1, 2, 4, 8, 16.",
        "checks": ["The figures have exactly 1, 2, 4, 8 and 16 dots"],
        "avoid": ["any picture for powers of 3"],
    },
    "lshape6": {
        "title": "Square grid cut into odd numbers of dots", "page": 7,
        "alt": "A 6 by 6 grid of dots divided by six L-shaped lines into layers of 1, 3, 5, 7, 9 and 11 dots.",
        "text": [],
        "draw": "A square grid of 36 black dots, 6 rows and 6 columns, evenly spaced. Six red lines, each made of one horizontal and one vertical piece meeting at a right angle at the top right, enclose from the bottom-left corner the squares of side 1, 2, 3, 4, 5 and 6 dots. Each line starts just left of the first column, runs right above its square, then turns and runs down to just below the bottom row. The layers between neighbouring lines hold 1, 3, 5, 7, 9 and 11 dots.",
        "checks": ["36 dots", "The layers hold 1, 3, 5, 7, 9 and 11 dots from the bottom-left corner outwards"],
        "avoid": ["any numbers or letters"],
    },
    "grid6": {
        "title": "A square grid of 36 dots", "page": 8,
        "alt": "A plain 6 by 6 square grid of dots.",
        "text": [],
        "draw": "A square grid of 36 black dots, 6 rows and 6 columns, evenly spaced, with nothing else drawn.",
        "checks": ["Exactly 6 rows of 6 dots"],
        "avoid": ["any line, diagonal, colour grouping or number that splits the dots"],
    },
    "square_gaps": {
        "title": "A square grows by an odd number of dots", "page": 9,
        "alt": "A 4 by 4 square of dots with an L-shaped layer of 9 dots added to make a 5 by 5 square.",
        "text": ["16 + 9 = 25"],
        "draw": "A square grid of 25 dots, 5 rows and 5 columns. The 16 dots of the 4 by 4 block at the bottom left are blue. The other 9 dots, the whole top row and the whole right column, are orange and are enclosed together by one L-shaped outline. Under the grid print '16 + 9 = 25'.",
        "checks": ["16 blue dots and 9 orange dots"],
        "avoid": ["any other numbers"],
    },
    "table3": {
        "title": "Table 3: Examples of shape sequences", "page": 10,
        "alt": "Five shape sequences: regular polygons, complete graphs, stacked squares, stacked triangles and the Koch snowflake.",
        "text": ["Table 3: Examples of shape sequences", "Regular Polygons", "Triangle", "Quadrilateral", "Pentagon",
                 "Hexagon", "Heptagon", "Octagon", "Nonagon", "Decagon", "Complete Graphs", "K2", "K3", "K4", "K5", "K6",
                 "Stacked Squares", "Stacked Triangles", "Koch Snowflake"],
        "draw": "A heading 'Table 3: Examples of shape sequences' above five rows, each with a boxed row name. Row 'Regular Polygons': eight filled regular polygons with their names under them: Triangle (red), Quadrilateral, a square (orange), Pentagon (yellow), Hexagon (green), Heptagon (teal), Octagon (dark blue), Nonagon (purple), Decagon (pink). Row 'Complete Graphs': five graphs labelled K2, K3, K4, K5, K6, with 2, 3, 4, 5 and 6 red dots placed as the corners of a regular shape and every pair of dots joined by a black line. Row 'Stacked Squares': five square grids of little squares, 1 by 1 up to 5 by 5. Row 'Stacked Triangles': five large equilateral triangles divided into little equilateral triangles, with 1, 2, 3, 4 and 5 rows. Row 'Koch Snowflake': five stages, starting with an equilateral triangle pointing left; each next stage replaces the middle third of every segment by two sides of a small outward triangle, giving 3, 12, 48, 192 and 768 segments.",
        "checks": ["Polygons have 3 to 10 sides in order", "K2 to K6 have 1, 3, 6, 10 and 15 lines", "Stacked triangles have 1, 4, 9, 16 and 25 little triangles"],
        "avoid": ["a sixth picture in any row", "any counts printed beside the shapes"],
    },
}

DROP = {}

NOTES = [
    r"Answer pages, Figure it Out 1.2 Q1: they print 16 = 2 x 2 x 2 x 2 x 2 (that is 32) and 9 = 3 x 3 = 27; written correctly as 16 = 2 x 2 x 2 x 2, 9 = 3 x 3 and 27 = 3 x 3 x 3.",
    r"Answer pages, Figure it Out 1.4 Q3: the printed sums are wrong (for example 1 + (1 + 1) + 1 is 4, not an odd number); written correctly as the counting numbers and the odd numbers.",
    r"Answer pages, Figure it Out 1.6 Q5: a stray multiplication sign in 3 x 4 x 4 x 4 x was removed.",
    r"Left as printed: 'out own home' (answer to 1.1 Q1); 'respectively' twice in the 1.6 example; 'in any closed figure' where polygons are meant (1.6 Q1).",
    r"Several of the printed answers only point elsewhere ('Teacher student discussion is required', 'Refer Table 2, page 4, and check for yourself', 'Refer Table 2, page 4, and draw'); they are copied as printed.",
    r"No printed answer, so written by us: Figure it Out 1.2 Q2, 1.3 Q1, 1.4 Q9, 1.5 Q2 and the in-text question 'Can you find a similar pictorial explanation?' (new question pair).",
    r"The 6 by 6 diagonal diagram that sat on the 'diamond of dots' lesson shows the answer to that in-text question, so it moved to the new answer concept.",
    r"The stored video scripts of the concepts C8, C9, C15, C51 and C76 (old numbers) use other examples than their titles and pictures; C76 is titled matchsticks but its script counts stacked triangles. The videos were not watched.",
]
