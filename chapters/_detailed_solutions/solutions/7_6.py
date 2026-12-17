S = {}

S["M5.S25.T25.C172"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the same one-digit number $T$ is added three times and the total is the $2$-digit number $UT$. The total has $U$ in the tens place and $T$ in the units place. We have to find $U$ and $T$.",
        r"The idea: each letter stands for one digit, so we can try the digits for $T$ and keep the ones where $T + T + T$ is a $2$-digit number that ends in $T$.",
        r"Can $T$ be $2$? Here $2 + 2 + 2 = 6$. This is only a $1$-digit number, so $T$ cannot be $2$.",
        r"Can $T$ be $3$? Here $3 + 3 + 3 = 9$. This is also a $1$-digit number, so $T$ cannot be $3$.",
        r"The digits $0$ and $1$ also give $1$-digit totals, because $0 + 0 + 0 = 0$ and $1 + 1 + 1 = 3$. So $T$ must be at least $4$.",
        r"Try $T = 4$ and $T = 5$: $4 + 4 + 4 = 12$ ends in $2$, not in $4$. But $5 + 5 + 5 = 15$ ends in $5$, so $T = 5$ works.",
        r"Try the remaining digits: $6 + 6 + 6 = 18$, $7 + 7 + 7 = 21$, $8 + 8 + 8 = 24$ and $9 + 9 + 9 = 27$. None of these totals ends in the digit that was added.",
        r"So only $T = 5$ works, and the total is $15$. This gives $U = 1$.",
    ],
    answer=r"$T$ cannot be $2$ or $3$; the only solution is $T = 5$ and $U = 1$, so $5 + 5 + 5 = 15$.",
)

S["M1.S3.T3.C7"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: seven children of different heights stand in a line. From the left, they say $0, 1, 0, 2, 2, 2, 1$. We have to find what these numbers tell us.",
        r"To compare heights, give each child a height number, from $1$ for the shortest to $7$ for the tallest. From the left, the heights are $5, 1, 7, 2, 3, 4, 6$.",
        r"The idea: a number is not the child's own height, because the tallest child says $0$. So try counting the taller children standing in front of each child. The front of the line is the left end.",
        r"First child (height $5$): nobody is in front, so the count is $0$.",
        r"Second child (height $1$): the one child in front is taller, so the count is $1$.",
        r"Third child (height $7$): nobody in front is taller, so the count is $0$.",
        r"Fourth, fifth and sixth children (heights $2$, $3$ and $4$): for each of them, only the children of heights $5$ and $7$ in front are taller, so each count is $2$.",
        r"Seventh child (height $6$): only the child of height $7$ in front is taller, so the count is $1$.",
        r"Check: these counts are $0, 1, 0, 2, 2, 2, 1$, which are exactly the numbers the children say.",
    ],
    answer=r"Each number tells how many children standing in front of that child are taller than that child.",
)

S["M1.S3.T3.C9"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the children now use a new rule and say $0, 1, 0, 2, 2, 2, 1$ from the left. We have to find what the new rule is.",
        r"In Class $6$, a child said how many of the children standing right next to him or her were taller.",
        r"Test the Class $6$ rule on the second child, who is the shortest. Both neighbours are taller, so the Class $6$ rule would give $2$. But this child says $1$, so the rule has changed.",
        r"The second child has only one child in front, and that child is taller. So try this idea: each child counts all the taller children in front, not just the neighbour. The front of the line is the left end.",
        r"Test it on the fourth child. Three children stand in front, and two of them are taller (the first and the third). The fourth child says $2$, which matches.",
        r"Test it on the last child. Six children stand in front, and only one of them is taller (the third, who is the tallest). The last child says $1$, which matches.",
        r"Test it on the first and third children. Neither has a taller child in front, and both say $0$. The fifth and sixth children each have two taller children in front, and both say $2$.",
    ],
    answer=r"The numbers mean that each child is calling out the number of children in front of him or her who are taller.",
)

S["M1.S3.T3.C11"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the same seven children have changed places. From the left, they now say $0, 0, 1, 2, 2, 5, 6$. We have to find what these numbers convey.",
        r"Give each child a height number, from $1$ for the shortest to $7$ for the tallest. From the left, the heights are now $3, 7, 6, 4, 5, 2, 1$.",
        r"The idea: check the rule that each child counts the taller children standing in front, where the front is the left end.",
        r"First child (height $3$): nobody is in front, so the count is $0$. Second child (height $7$): the tallest, so the count is $0$.",
        r"Third child (height $6$): only the child of height $7$ is taller, so the count is $1$.",
        r"Fourth child (height $4$): the children of heights $7$ and $6$ are taller, so the count is $2$.",
        r"Fifth child (height $5$): again only the children of heights $7$ and $6$ are taller, so the count is $2$.",
        r"Sixth child (height $2$): all five children in front are taller, so the count is $5$.",
        r"Seventh child (height $1$): all six children in front are taller, so the count is $6$.",
        r"Check: the counts $0, 0, 1, 2, 2, 5, 6$ match what the children say. The numbers changed because the children in front of each one changed.",
    ],
    answer=r"Each number again shows how many children in front of that child are taller than that child.",
)

S["M1.S4.T4.C19"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to arrange seven children of different heights so that every child says $0$. Each child counts the taller children standing in front, and the front is the left end.",
        r"Give the heights numbers from $1$ (shortest) to $7$ (tallest).",
        r"The idea: a child says $0$ only when no child in front is taller. So every child must be taller than all the children in front of him or her.",
        r"So the heights must increase from front to back: $1, 2, 3, 4, 5, 6, 7$. The shortest child stands first and the tallest stands last.",
        r"Check: for every child, all the children in front are shorter. So the seven counts are $0, 0, 0, 0, 0, 0, 0$.",
    ],
    answer=r"Arrange the children from shortest to tallest, with heights $1, 2, 3, 4, 5, 6, 7$ from the front, and every child says $0$.",
)

S["M1.S4.T4.C21"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need the numbers $0, 1, 2, 3, 4, 5, 6$ from the front. Each child counts the taller children standing in front.",
        r"Give the heights numbers from $1$ (shortest) to $7$ (tallest).",
        r"The idea: count the children in front of each place. There are $0, 1, 2, 3, 4, 5, 6$ children in front of the seven places.",
        r"These are exactly the numbers we need. So every child in front must be taller than the child behind.",
        r"So the heights must decrease from front to back: $7, 6, 5, 4, 3, 2, 1$. The tallest child stands first and the shortest stands last.",
        r"Check: the first child has nobody in front and says $0$. The second has one taller child in front and says $1$. In the same way the last child has $6$ taller children in front and says $6$.",
    ],
    answer=r"Arrange the children from tallest to shortest, with heights $7, 6, 5, 4, 3, 2, 1$ from the front, and they say $0, 1, 2, 3, 4, 5, 6$.",
)

S["M1.S4.T4.C23"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need the numbers $0, 1, 0, 1, 0, 1, 0$ from the front. Each child counts the taller children standing in front.",
        r"Give the heights numbers from $1$ (shortest) to $7$ (tallest).",
        r"The idea: a child who says $0$ is taller than everyone in front. A child who says $1$ has exactly one taller child in front.",
        r"So make pairs in which the second child is a little shorter than the first, and make each new pair taller than all the pairs before it.",
        r"First pair: heights $2, 1$. Second pair: heights $4, 3$. Third pair: heights $6, 5$. The child of height $7$ stands last.",
        r"The arrangement from the front is $2, 1, 4, 3, 6, 5, 7$.",
        r"Check the children of heights $2, 4, 6$ and $7$: each is taller than everyone in front, so each says $0$.",
        r"Check the children of heights $1, 3$ and $5$: the only taller child in front of each is the partner just before, so each says $1$.",
    ],
    answer=r"Arrange the children with heights $2, 1, 4, 3, 6, 5, 7$ from the front, and they say $0, 1, 0, 1, 0, 1, 0$.",
)

S["M1.S4.T4.C25"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need the numbers $0, 1, 1, 1, 1, 1, 1$ from the front. Each child counts the taller children standing in front.",
        r"Give the heights numbers from $1$ (shortest) to $7$ (tallest).",
        r"The idea: every child after the first must have exactly one taller child in front. One very tall child at the front can be that one child for everybody.",
        r"So put the tallest child (height $7$) first. This child has nobody in front and says $0$.",
        r"Each of the other six already has this one taller child in front, so no one else in front of them may be taller. So place them from shortest to tallest behind the first child: $1, 2, 3, 4, 5, 6$.",
        r"The arrangement from the front is $7, 1, 2, 3, 4, 5, 6$.",
        r"Check: each child after the first is taller than all the children in front except the child of height $7$. So each of the six says $1$.",
    ],
    answer=r"Arrange the children with heights $7, 1, 2, 3, 4, 5, 6$ from the front, and they say $0, 1, 1, 1, 1, 1, 1$.",
)

S["M1.S4.T4.C27"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need the numbers $0, 0, 0, 3, 3, 3, 3$ from the front. Each child counts the taller children standing in front.",
        r"Give the heights numbers from $1$ (shortest) to $7$ (tallest).",
        r"The idea: the last four children each need exactly $3$ taller children in front. So let the first three children be the three tallest.",
        r"The first three must each say $0$, so each must be taller than those in front. Place them as $5, 6, 7$.",
        r"Each of the last four already has these $3$ taller children in front, so none of them may count another of the last four. So place them from shortest to tallest: $1, 2, 3, 4$.",
        r"The arrangement from the front is $5, 6, 7, 1, 2, 3, 4$.",
        r"Check the first three: none of them has a taller child in front, so they say $0, 0, 0$.",
        r"Check the last four: each one has exactly the three children of heights $5, 6$ and $7$ taller in front, so they say $3, 3, 3, 3$.",
    ],
    answer=r"Arrange the children with heights $5, 6, 7, 1, 2, 3, 4$ from the front, and they say $0, 0, 0, 3, 3, 3, 3$.",
)

S["M1.S4.T4.C29"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a child says $0$ when no child in front is taller. We have to decide whether such a child must be the tallest of the whole group.",
        r"The idea: the number only looks at the children in front, not at the children behind. So we test some lines. Let height $5$ mean the tallest of five children and height $1$ the shortest.",
        r"A line where it is true: heights $5, 2, 4, 1, 3$ from the front give the numbers $0, 1, 1, 3, 2$. Only the first child says $0$, and that child is the tallest.",
        r"A line where it is false: heights $2, 5, 1, 4, 3$ from the front give the numbers $0, 0, 2, 1, 2$.",
        r"In this line the first child says $0$ only because nobody is in front. This child has height $2$ and is not the tallest.",
        r"The statement holds in one case and fails in another, so it is not always true and not never true.",
    ],
    answer=r"The statement is Only Sometimes True, because a child who says $0$ is taller than everyone in front, but there may be a taller child behind.",
)

S["M1.S4.T4.C31"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to decide whether the tallest child always says $0$.",
        r"The idea: a child's number is the count of taller children standing in front of him or her.",
        r"The tallest child has no one taller anywhere in the group. So there can be no taller child in front either.",
        r"This is so wherever the tallest child stands. At the front, nobody is before this child. In the middle or at the back, all the children before are shorter.",
        r"Example: in a line of six with heights $2, 4, 6, 1, 5, 3$, the tallest child (height $6$) stands third. The two children in front are shorter, so this child says $0$.",
    ],
    answer=r"The statement is Always True, because no child can be taller than the tallest child, so the count is always $0$.",
)

S["M1.S4.T4.C33"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to decide whether the child at the front of the line always says $0$.",
        r"The idea: a child's number is the count of taller children standing in front of him or her.",
        r"The first child has no children in front at all.",
        r"With nobody in front, the number of taller children in front must be $0$. It does not matter whether the first child is short or tall.",
        r"Example: even if the shortest child stands first, that child has nobody to count and says $0$.",
    ],
    answer=r"The statement is Always True, because there is nobody in front of the first person to be counted.",
)

S["M1.S4.T4.C35"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the statement says that a child who is neither first nor last can never say $0$.",
        r"The idea: a child in the middle says $0$ if he or she is taller than everyone in front. So we test two lines of five children, with height $1$ the shortest and $5$ the tallest.",
        r"A line where it is true: heights $5, 4, 3, 2, 1$ from the front give the numbers $0, 1, 2, 3, 4$. The three middle children say $1, 2, 3$, so none of them says $0$.",
        r"A line where it is false: heights $1, 2, 3, 4, 5$ from the front give the numbers $0, 0, 0, 0, 0$. The three middle children all say $0$.",
        r"So the statement holds in some lines and fails in others.",
    ],
    answer=r"The statement is Only Sometimes True, because in some lines no middle child says $0$, but a middle child who is taller than everyone in front does say $0$.",
)

S["M1.S4.T4.C37"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to decide whether the child who says the largest number must be the shortest child.",
        r"The idea: the number depends on the child's height and also on the child's place, because only the children in front are counted. Let height $1$ be the shortest and $5$ the tallest.",
        r"A line where it is true: heights $5, 4, 3, 2, 1$ give the numbers $0, 1, 2, 3, 4$. The largest number, $4$, is said by the shortest child.",
        r"A line where it is false: heights $1, 5, 4, 3, 2$ give the numbers $0, 0, 1, 2, 3$.",
        r"In this line the shortest child stands first and says $0$. The largest number, $3$, is said by the child of height $2$, who is not the shortest.",
        r"So the statement holds in some lines and fails in others.",
    ],
    answer=r"The statement is Only Sometimes True, because the number depends on where a child stands as well as on height, so the largest number is not always said by the shortest child.",
)

S["M1.S4.T4.C39"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $8$ people stand in a line, and each counts the taller people in front. We have to find the biggest number anyone can say.",
        r"The idea: a person can count only the people standing in front. So the number is largest when there are the most people in front and all of them are taller.",
        r"The most people in front of anyone is at the last place: $8 - 1 = 7$.",
        r"All $7$ of them are taller if the shortest person stands last.",
        r"Example: with heights $8, 7, 6, 5, 4, 3, 2, 1$ from the front, the last person says $7$.",
    ],
    answer=r"The largest number possible in a group of $8$ people is $7$, said by the shortest person standing at the end of the line.",
)

S["M2.S6.T6.C50"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we add $3$ odd numbers and check whether the total can be arranged in pairs with nothing left over.",
        r"The idea: an odd number is some pairs and $1$ single left over.",
        r"So $3$ odd numbers give us their pairs and $3$ single ones.",
        r"Two of the singles can be put together to make one more pair.",
        r"Now $3 - 2 = 1$ single is still left without a partner.",
        r"Example: $3 + 5 + 7 = 15$, and $15 = 7 \times 2 + 1$. This is $7$ pairs and $1$ left over.",
    ],
    answer=r"No, the sum of $3$ odd numbers cannot be arranged in pairs, because one is always left over, so the sum is odd.",
)

S["M2.S9.T9.C70"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need an expression with a letter-number whose value is even for every value of the letter.",
        r"The idea: a number is even if it is $2$ times a whole number. So the expression must always be a multiple of $2$. Here the letter stands for $1, 2, 3, \ldots$",
        r"Take $100p$. We can write $100p = 2 \times 50p$, so it is always even.",
        r"Check: for $p = 1, 2, 3$ the values are $100, 200, 300$, which are all even.",
        r"Another one is $48w - 2$. We can write $48w - 2 = 2 \times (24w - 1)$, so it is also always even.",
        r"Check: for $w = 1, 2, 3$ the values are $46, 94, 142$, which are all even. Many other answers are possible.",
    ],
    answer=r"Two expressions that always have even parity are $100p$ and $48w - 2$, because each is $2$ times a whole number.",
)

S["M2.S9.T9.C72"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need expressions whose value is odd for every value of the letter-number, where the letter stands for $1, 2, 3, \ldots$",
        r"The idea: even $+$ odd is always odd. So take a term that is always even and add an odd number to it.",
        r"$2m + 1$: here $2m$ is even and $1$ is odd. For $m = 1, 2, 3$ the values are $3, 5, 7$.",
        r"$8a + 3$: here $8a = 2 \times 4a$ is even and $3$ is odd. For $a = 1, 2, 3$ the values are $11, 19, 27$.",
        r"$4n + 3$: here $4n = 2 \times 2n$ is even and $3$ is odd. For $n = 1, 2, 3$ the values are $7, 11, 15$.",
        r"$6n + 5$: here $6n = 2 \times 3n$ is even and $5$ is odd. For $n = 1, 2, 3$ the values are $11, 17, 23$.",
        r"All the values are odd. Many other such expressions can be made in the same way.",
    ],
    answer=r"Expressions such as $2m + 1$, $8a + 3$, $4n + 3$ and $6n + 5$ always have odd parity, because each is an even number plus an odd number.",
)

S["M2.S9.T9.C78"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we want one expression which gives every odd number $1, 3, 5, 7, \ldots$ in turn, with none missing.",
        r"Compare the two lists position by position. The even numbers are $2, 4, 6, 8, \ldots$ and the odd numbers are $1, 3, 5, 7, \ldots$",
        r"The even number at position $n$ is $2n$.",
        r"At every position the odd number is $1$ less than the even number: $2 - 1 = 1$, $4 - 1 = 3$, $6 - 1 = 5$.",
        r"So the odd number at position $n$ is $2n - 1$.",
        r"Check: putting $n = 1, 2, 3, 4$ in $2n - 1$ gives $1, 3, 5, 7$. Every odd number appears once.",
    ],
    answer=r"Yes, the expression $2n - 1$, with $n = 1, 2, 3, \ldots$, lists all the odd numbers.",
)

S["M2.S9.T9.C80"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the multiples of $2$ are $2, 4, 6, 8, \ldots$ and we want a rule for the number at position $n$.",
        r"Write each term using its position. The $1$st term is $2 = 2 \times 1$.",
        r"The $2$nd term is $4 = 2 \times 2$.",
        r"The $3$rd term is $6 = 2 \times 3$, and the $4$th term is $8 = 2 \times 4$.",
        r"Each term is $2$ times its position number. So the term at position $n$ is $2 \times n = 2n$.",
    ],
    answer=r"The $n$th term of the multiples of $2$, which is the $n$th even number, is $2n$.",
)

S["M2.S9.T9.C84"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: in the list of even numbers $2, 4, 6, 8, \ldots$ we have to find the number at position $100$.",
        r"The idea: the even number at position $n$ is $2n$, because each term is $2$ times its position.",
        r"Here the position is $n = 100$.",
        r"So the required number is $2 \times 100 = 200$.",
    ],
    answer=r"The $100$th even number is $200$.",
)

S["M3.S11.T11.C91"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the grid has the rows $4, 7, 5$ then $6, 1, 2$ then $3, 9, 8$. The circles show $16, 9, 20$ beside the rows and $13, 17, 15$ below the columns. We have to find what they stand for.",
        r"The idea: each circle is in line with one row or one column, so compare it with the numbers in that line. Try adding them.",
        r"Top row: $4 + 7 + 5 = 16$.",
        r"Middle row: $6 + 1 + 2 = 9$.",
        r"Bottom row: $3 + 9 + 8 = 20$.",
        r"Left column: $4 + 6 + 3 = 13$.",
        r"Middle column: $7 + 1 + 9 = 17$.",
        r"Right column: $5 + 2 + 8 = 15$.",
        r"All six sums match the circled numbers.",
    ],
    answer=r"Each circled number is the sum of the three numbers in the row or column next to it.",
)

S["M3.S13.T13.C113"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we are making a $3 \times 3$ magic square with the numbers $1$ to $9$, and we have to check whether $9$ can sit in a corner.",
        r"The magic sum is $15$, because the total $1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = 45$ is shared equally by the $3$ rows, and $45 \div 3 = 15$.",
        r"The idea: a corner box lies on $3$ lines, namely one row, one column and one diagonal. So a corner number needs $3$ different pairs of numbers to make $15$ with it.",
        r"If $9$ is in a corner, the other two numbers in each of its lines must add to $15 - 9 = 6$.",
        r"The pairs of different numbers from $1$ to $9$ with sum $6$ are $1 + 5 = 6$ and $2 + 4 = 6$.",
        r"The pair $3 + 3 = 6$ is not allowed, because a number cannot be used twice.",
        r"So there are only $2$ pairs, but a corner needs $3$. Therefore $9$ cannot be in a corner.",
        r"The centre box lies on $4$ lines, and only $5$ has $4$ pairs which make $15$ with it. So $5$ takes the centre, and $9$ has to go in the middle box of one of the sides.",
    ],
    answer=r"No, $9$ cannot be placed in a corner, because only $2$ pairs of numbers make $15$ with it while a corner lies on $3$ lines.",
)

S["M3.S14.T14.C125"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we want changes that turn a magic square into another magic square. Take the square with rows $8, 1, 6$ then $3, 5, 7$ then $4, 9, 2$. Every row, column and diagonal adds to $15$.",
        r"The idea: each line has $3$ numbers. The new square stays magic if every line total changes in the same way.",
        r"Subtract the same number from every box. Subtracting $1$ gives rows $7, 0, 5$ then $2, 4, 6$ then $3, 8, 1$. Each line loses $3$, so each adds to $15 - 3 = 12$.",
        r"Multiply every box by the same number. Multiplying by $10$ gives rows $80, 10, 60$ then $30, 50, 70$ then $40, 90, 20$. Each line adds to $15 \times 10 = 150$.",
        r"Divide every box by the same number, but not by $0$. Dividing this new square by $5$ gives rows $16, 2, 12$ then $6, 10, 14$ then $8, 18, 4$. Each line adds to $150 \div 5 = 30$.",
        r"Adding the same number to every box also works, since every line gains the same amount.",
        r"Turning the square by a quarter turn, or flipping it in a mirror, also works. The same groups of three numbers stay in lines, so the totals do not change.",
        r"Not every operation works. If we square each number, the top row gives $64 + 1 + 36 = 101$ but the middle row gives $9 + 25 + 49 = 83$, so the result is not magic.",
    ],
    answer=r"A magic square stays magic when the same number is added to or subtracted from every entry, when every entry is multiplied or divided by the same number (not $0$), or when the square is turned or flipped.",
)

S["M5.S26.T26.C186"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the bulb starts ON and the switch is toggled $77$ times. Each toggle changes ON to OFF or OFF to ON.",
        r"The idea: two toggles bring the bulb back to the state it had before, so we can group the toggles in pairs.",
        r"Make pairs: $77 = 38 \times 2 + 1$. So there are $38$ pairs and $1$ extra toggle.",
        r"After the $38$ pairs, that is after $76$ toggles, the bulb is ON again.",
        r"The one extra toggle changes the bulb from ON to OFF.",
        r"Check with small numbers: after $1$ toggle it is OFF, after $2$ it is ON, after $3$ it is OFF. An odd number of toggles leaves it OFF, and $77$ is odd.",
    ],
    answer=r"The bulb will be OFF, because $77$ is an odd number.",
)

S["M5.S26.T26.C196"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need to know whether $1 + 2 + 3 + \ldots + 100$ is even or odd. We do not need the exact sum for this.",
        r"The idea: even numbers always add to an even number, so the parity depends on how many odd numbers there are.",
        r"From $1$ to $100$ the odd and even numbers come one after the other. So there are $100 \div 2 = 50$ odd numbers and $50$ even numbers.",
        r"The $50$ odd numbers can be grouped into $25$ pairs, and odd $+$ odd is even. So their sum is even.",
        r"The sum of the $50$ even numbers is also even.",
        r"Even $+$ even is even, so the whole sum is even.",
        r"Check: pair the numbers as $1 + 100 = 101$, $2 + 99 = 101$ and so on. There are $50$ pairs, and $50 \times 101 = 5050$, which is even.",
    ],
    answer=r"The parity of the sum of the numbers from $1$ to $100$ is even.",
)

S["M5.S26.T26.C206"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: in $UT + TA = TAT$ each letter is a digit, and different letters are different digits. We add two $2$-digit numbers and get a $3$-digit number.",
        r"The largest sum of two $2$-digit numbers is $99 + 99 = 198$. So the hundreds digit of the answer can only be $1$. This means $T = 1$.",
        r"Look at the units column: $T + A$ must end in $T$, so $1 + A$ must end in $1$.",
        r"The only digit that does this is $A = 0$, since $1 + 0 = 1$. There is no carry.",
        r"Look at the tens column: $U + T$ must give $A = 0$ with a carry of $1$ into the hundreds place. So $U + 1 = 10$.",
        r"So $U = 10 - 1 = 9$.",
        r"Check: $91 + 10 = 101$, which has the form $TAT$ with $T = 1$ and $A = 0$.",
    ],
    answer=r"$U = 9$, $T = 1$ and $A = 0$, so the sum is $91 + 10 = 101$.",
)
