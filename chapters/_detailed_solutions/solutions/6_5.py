S = {}

# Figure it Out 5.1, Q1
S["M1.S4.T4.C8"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: players say 'idli' for multiples of $3$, 'vada' for multiples of $5$, and 'idli-vada' for numbers that are multiples of both. We have to find the number at which 'idli-vada' is said for the $10$th time.",
        r"List the multiples of $3$: $3, 6, 9, 12, 15, 18, 21, 24, 27, 30$ and so on.",
        r"List the multiples of $5$: $5, 10, 15, 20, 25, 30$ and so on.",
        r"The numbers in both lists are the common multiples. They begin $15, 30, 45$, so 'idli-vada' comes after every $15$ numbers.",
        r"So the first 'idli-vada' is at $15 \times 1 = 15$, the second at $15 \times 2 = 30$ and the third at $15 \times 3 = 45$.",
        r"By the same pattern, the $10$th 'idli-vada' is at $15 \times 10 = 150$.",
        r"Check: $150 = 3 \times 50$ and $150 = 5 \times 30$, so $150$ is a multiple of both $3$ and $5$.",
    ],
    answer=r"'Idli-vada' is said for the $10$th time at the number $150$.",
)

# Figure it Out 5.1, Q4
S["M1.S4.T4.C14"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the figure: there are two overlapping circles. The left circle is for multiples of $3$ and the right circle is for multiples of $5$. The overlapping part has $15$ and $30$.",
        r"Numbers only in the left circle, like $3, 6, 9$, are multiples of $3$ but not of $5$. These are the numbers where a player says 'idli'.",
        r"Numbers only in the right circle, like $5, 10, 20$, are multiples of $5$ but not of $3$. These are the numbers where a player says 'vada'.",
        r"Numbers in the overlapping part are multiples of both $3$ and $5$. These are the numbers where a player says 'idli-vada'. So the figure shows the game played up to $30$.",
        r"Now play up to $60$. There are $60 \div 3 = 20$ multiples of $3$ and $60 \div 5 = 12$ multiples of $5$.",
        r"The common multiples of $3$ and $5$ up to $60$ are $15, 30, 45$ and $60$. Write these $4$ numbers in the overlapping part.",
        r"Write the other multiples of $3$ in the left part: $3, 6, 9, 12, 18, 21, 24, 27, 33, 36, 39, 42, 48, 51, 54, 57$.",
        r"Write the other multiples of $5$ in the right part: $5, 10, 20, 25, 35, 40, 50, 55$.",
        r"Check: the left circle has $16 + 4 = 20$ numbers and the right circle has $8 + 4 = 12$ numbers, which matches the counts above.",
    ],
    answer=r"Yes, the figure shows the 'idli-vada' game: the left part is where 'idli' is said, the right part is where 'vada' is said and the overlapping part is where 'idli-vada' is said, which for a game up to $60$ means at $15, 30, 45$ and $60$.",
)

# Figure it Out 5.1, Q5
S["M1.S8.T8.C35"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need three numbers that are multiples of $25$ but are not multiples of $50$.",
        r"List the multiples of $25$: $25, 50, 75, 100, 125, 150, 175$ and so on.",
        r"List the multiples of $50$: $50, 100, 150$ and so on.",
        r"Remove the multiples of $50$ from the first list. The numbers left are $25, 75, 125, 175$ and so on.",
        r"Choose three of them: $25 = 25 \times 1$, $75 = 25 \times 3$ and $125 = 25 \times 5$.",
        r"Check: $25$ is smaller than $50$, $75 = 50 \times 1 + 25$ and $125 = 50 \times 2 + 25$. None of them is an exact multiple of $50$.",
    ],
    answer=r"Three such numbers are $25$, $75$ and $125$; other answers are possible, because every odd number of $25$s works, such as $175$.",
)

# Figure it Out 5.1, Q9
S["M1.S8.T8.C43"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need the smallest number that is a multiple of $1, 2, 3, 4, 5, 6, 8, 9$ and $10$.",
        r"Start with the big numbers, because they bring smaller ones with them. A multiple of $8$ is also a multiple of $1, 2$ and $4$. A multiple of $9$ is also a multiple of $3$.",
        r"List the multiples of $9$: $9, 18, 27, 36, 45, 54, 63, 72$. The first one that is also a multiple of $8$ is $72 = 8 \times 9$.",
        r"So the numbers that are multiples of both $8$ and $9$ are $72, 144, 216, 288, 360$ and so on.",
        r"The number must also be a multiple of $5$, so its last digit must be $0$ or $5$. In the list, $72, 144, 216$ and $288$ do not work, but $360$ does.",
        r"Since $360$ ends in $0$, it is a multiple of $10$ as well. It is also a multiple of $6$, because $360 = 6 \times 60$.",
        r"Check the others: $360 = 2 \times 180 = 3 \times 120 = 4 \times 90 = 5 \times 72$.",
        r"Also $360 = 8 \times 45 = 9 \times 40 = 10 \times 36$. So every number on our list divides $360$.",
    ],
    answer=r"The smallest number that is a multiple of all the numbers from $1$ to $10$ except $7$ is $360$.",
)

# Figure it Out 5.1, Q10
S["M1.S8.T8.C45"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need the smallest number that is a multiple of every number from $1$ to $10$, including $7$.",
        r"First leave out $7$. A multiple of $8$, $9$ and $5$ is also a multiple of $1, 2, 3, 4, 6$ and $10$.",
        r"The first common multiple of $8$ and $9$ is $72$. The first multiple of $72$ that ends in $0$ or $5$, so that $5$ also divides it, is $72 \times 5 = 360$.",
        r"So the numbers that work for everything except $7$ are $360, 720, 1080, 1440, 1800, 2160, 2520$ and so on.",
        r"Now divide these by $7$ one by one: $360 = 7 \times 51 + 3$, $720 = 7 \times 102 + 6$ and $1080 = 7 \times 154 + 2$. Each leaves a remainder.",
        r"Next, $1440 = 7 \times 205 + 5$, $1800 = 7 \times 257 + 1$ and $2160 = 7 \times 308 + 4$. Each of these also leaves a remainder.",
        r"Then $2520 = 7 \times 360$ with no remainder. So $2520$ is the first number in the list that $7$ divides.",
        r"Check: $2520 = 2 \times 1260 = 3 \times 840 = 4 \times 630 = 5 \times 504 = 6 \times 420$.",
        r"Also $2520 = 7 \times 360 = 8 \times 315 = 9 \times 280 = 10 \times 252$.",
    ],
    answer=r"The smallest number that is a multiple of all the numbers from $1$ to $10$ is $2520$.",
)

# Idli-Vada game: the other number with 4
S["M1.S5.T5.C18"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: 'idli' is said for multiples of the smaller number, 'vada' for multiples of the larger number and 'idli-vada' for common multiples. One number is $4$, and nobody ever said only 'vada'.",
        r"This means that every multiple of the larger number was also a multiple of the smaller number. That happens when the smaller number is a factor of the larger number.",
        r"Test $2$: the larger number is $4 = 2 \times 2$. Every multiple of $4$, such as $4, 8, 12$, is also a multiple of $2$. So $2$ works.",
        r"Test $3$: the larger number is $4$, and $4$ is not a multiple of $3$. So a player says only 'vada' at $4$. So $3$ does not work.",
        r"Test $5$: the larger number is $5$, and $5$ is not a multiple of $4$. So 'vada' alone is said at $5$. So $5$ does not work.",
        r"Test $8$: the larger number is $8 = 4 \times 2$. Every multiple of $8$, such as $8, 16, 24$, is also a multiple of $4$. So $8$ works.",
        r"Test $10$: the larger number is $10 = 4 \times 2 + 2$, which is not a multiple of $4$. So 'vada' alone is said at $10$. So $10$ does not work.",
    ],
    answer=r"The other number could be $2$ or $8$, because then every 'vada' number is also an 'idli' number.",
)

# Figure it Out 5.1, Q3 (perfect number)
S["M1.S8.T8.C31"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a perfect number is one whose factors add up to twice the number. We have to find such a number between $1$ and $10$.",
        r"So we list all the factors of each number from $2$ to $9$, add them, and compare the sum with twice the number.",
        r"For $2$: $1 + 2 = 3$, but we need $4$. For $3$: $1 + 3 = 4$, but we need $6$.",
        r"For $4$: $1 + 2 + 4 = 7$, but we need $8$. For $5$: $1 + 5 = 6$, but we need $10$.",
        r"For $6$: the factors are $1, 2, 3$ and $6$, and $1 + 2 + 3 + 6 = 12$. Twice $6$ is $2 \times 6 = 12$. They match.",
        r"For $7$: $1 + 7 = 8$, but we need $14$. For $8$: $1 + 2 + 4 + 8 = 15$, but we need $16$. For $9$: $1 + 3 + 9 = 13$, but we need $18$.",
    ],
    answer=r"The perfect number between $1$ and $10$ is $6$, because $1 + 2 + 3 + 6 = 12$, which is twice $6$.",
)

# Figure it Out 5.1, Q7
S["M1.S8.T8.C39"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the treasures are on $28$ and $70$. A jump size lands on a number only if it is a factor of that number, so we need the common factors of $28$ and $70$.",
        r"Write $28$ as products: $1 \times 28$, $2 \times 14$ and $4 \times 7$. So its factors are $1, 2, 4, 7, 14, 28$.",
        r"Write $70$ as products: $1 \times 70$, $2 \times 35$, $5 \times 14$ and $7 \times 10$. So its factors are $1, 2, 5, 7, 10, 14, 35, 70$.",
        r"The factors that are in both lists are $1, 2, 7$ and $14$.",
        r"Check with jumps of $14$: $14 \times 2 = 28$ and $14 \times 5 = 70$. With jumps of $7$: $7 \times 4 = 28$ and $7 \times 10 = 70$.",
        r"Check with jumps of $2$: $2 \times 14 = 28$ and $2 \times 35 = 70$. Jumps of $1$ land on every number.",
    ],
    answer=r"The jump sizes that land on both $28$ and $70$ are $1, 2, 7$ and $14$.",
)

# Figure it Out 5.2, Q1
S["M2.S13.T13.C58"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a prime number has exactly two factors, $1$ and the number itself. We have to see if any even number other than $2$ is prime.",
        r"Every even number is a multiple of $2$, so $2$ is one of its factors.",
        r"An even number bigger than $2$, such as $4, 6, 8$ or $10$, therefore has at least three factors: $1$, $2$ and the number itself.",
        r"For example, the factors of $10$ are $1, 2, 5$ and $10$, which is more than two factors.",
        r"A number with more than two factors is composite. So no even number bigger than $2$ can be prime.",
    ],
    answer=r"No, there is no other even prime: $2$ is the only one, because every other even number also has $2$ as a factor besides $1$ and itself.",
)

# Figure it Out 5.2, Q4
S["M2.S13.T13.C64"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to check which of $23, 51, 37$ and $26$ have exactly two factors, $1$ and the number itself.",
        r"$26$ is even: $26 = 2 \times 13$. It has the extra factors $2$ and $13$, so it is composite.",
        r"$51$ is odd, but $51 = 3 \times 17$. It has the extra factors $3$ and $17$, so it is composite.",
        r"For $23$: $23 = 2 \times 11 + 1$, $23 = 3 \times 7 + 2$ and $23 = 4 \times 5 + 3$. So $2, 3$ and $4$ do not divide it.",
        r"We can stop there: if $23$ were a product of two numbers bigger than $1$, one of them would be $4$ or less, because $5 \times 5 = 25$ is already more than $23$. So $23$ is prime.",
        r"For $37$: dividing by $2, 3, 4, 5$ and $6$ leaves the remainders $1, 1, 1, 2$ and $1$. So none of them divides it.",
        r"We can stop at $6$, because $7 \times 7 = 49$ is already more than $37$. So $37$ is prime.",
    ],
    answer=r"The prime numbers are $23$ and $37$, while $51$ and $26$ are composite.",
)

# Figure it Out 5.2, Q2
S["M2.S13.T13.C60"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: successive primes are primes that come next to each other in the list. We have to find the smallest and the largest difference between such neighbours up to $100$.",
        r"In the table, the circled numbers are the primes: $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97$.",
        r"Subtract each prime from the next one. The differences are $1, 2, 2, 4, 2, 4, 2, 4, 6, 2, 6, 4, 2, 4, 6, 6, 2, 6, 4, 2, 6, 4, 6, 8$.",
        r"The smallest difference is $3 - 2 = 1$. It happens only once, because all primes after $2$ are odd, and two odd numbers differ by at least $2$.",
        r"The largest difference is $97 - 89 = 8$.",
        r"Check: the numbers $90$ to $96$, which lie between $89$ and $97$, are all crossed out in the table, so no prime has been missed there.",
    ],
    answer=r"The smallest difference between two successive primes is $1$ (between $2$ and $3$) and the largest is $8$ (between $89$ and $97$).",
)

# Figure it Out 5.2, Q3
S["M2.S13.T13.C62"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the table has the numbers $1$ to $100$ in ten rows, and each row is one decade. The primes are circled. We count the circles in each row and compare.",
        r"Row $1$ to $10$ has $2, 3, 5, 7$, which is $4$ primes. Row $11$ to $20$ has $11, 13, 17, 19$, which is $4$ primes.",
        r"Row $21$ to $30$ has $23, 29$, which is $2$ primes. Row $31$ to $40$ has $31, 37$, which is $2$ primes.",
        r"Row $41$ to $50$ has $41, 43, 47$, which is $3$ primes. Row $51$ to $60$ has $53, 59$, which is $2$ primes.",
        r"Row $61$ to $70$ has $61, 67$, which is $2$ primes. Row $71$ to $80$ has $71, 73, 79$, which is $3$ primes.",
        r"Row $81$ to $90$ has $83, 89$, which is $2$ primes. Row $91$ to $100$ has only $97$, which is $1$ prime.",
        r"Check the total: $4 + 4 + 2 + 2 + 3 + 2 + 2 + 3 + 2 + 1 = 25$, which is the number of primes up to $100$.",
        r"The counts are not all the same. The smallest count is $1$ and the largest count is $4$.",
    ],
    answer=r"No, the rows do not have an equal number of primes: the decade $91$ to $100$ has the least ($1$ prime) and the decades $1$ to $10$ and $11$ to $20$ have the most ($4$ primes each).",
)

# Figure it Out 5.2, Q6
S["M2.S13.T13.C68"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $13$ and $31$ are both prime, and one is made by swapping the digits of the other. We have to find the other such pairs up to $100$.",
        r"Take the two-digit primes: $11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97$.",
        r"Swap the digits of each one and check whether the new number is also in this list.",
        r"$17$ becomes $71$, $37$ becomes $73$ and $79$ becomes $97$. All the new numbers are prime.",
        r"$19$ becomes $91 = 7 \times 13$, which is not prime. $53$ becomes $35$ and $59$ becomes $95$, which are multiples of $5$.",
        r"$23, 29, 41, 43, 47, 61, 67, 83$ and $89$ become $32, 92, 14, 34, 74, 16, 76, 38$ and $98$. These are all even, so they are not prime.",
        r"$11$ stays $11$ when its digits are swapped, so it does not make a pair.",
    ],
    answer=r"Besides $13$ and $31$, the pairs are $17$ and $71$, $37$ and $73$, and $79$ and $97$.",
)

# Figure it Out 5.2, Q7
S["M2.S13.T13.C70"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need seven numbers in a row, between $1$ and $100$, none of which is prime.",
        r"All the numbers between two neighbouring primes are composite. So we look for two neighbouring primes with at least seven numbers between them.",
        r"In the list of primes up to $100$, the primes $89$ and $97$ are neighbours, and $97 - 89 = 8$.",
        r"The numbers between them are $90, 91, 92, 93, 94, 95, 96$, which is exactly seven numbers.",
        r"Check the even ones: $90 = 2 \times 45$, $92 = 2 \times 46$, $94 = 2 \times 47$ and $96 = 2 \times 48$.",
        r"Check the odd ones: $91 = 7 \times 13$, $93 = 3 \times 31$ and $95 = 5 \times 19$. So all seven are composite.",
    ],
    answer=r"Seven consecutive composite numbers are $90, 91, 92, 93, 94, 95$ and $96$.",
)

# Figure it Out 5.2, Q8
S["M2.S13.T13.C72"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: twin primes are two primes with a difference of $2$. The pairs $3, 5$ and $17, 19$ are given, and we have to find the others up to $100$.",
        r"The primes up to $100$ are $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97$.",
        r"Subtract neighbouring primes and keep the pairs with difference $2$. First, $7 - 5 = 2$ and $13 - 11 = 2$.",
        r"Next, $31 - 29 = 2$ and $43 - 41 = 2$.",
        r"Then $61 - 59 = 2$ and $73 - 71 = 2$.",
        r"Apart from these six pairs and the two given pairs, neighbouring primes differ by $1$ or by $4$ or more. For example, $11 - 7 = 4$, $29 - 23 = 6$ and $97 - 89 = 8$.",
        r"So there are $6$ other pairs, and together with the $2$ given pairs there are $6 + 2 = 8$ pairs of twin primes up to $100$.",
    ],
    answer=r"The other twin primes are $5$ and $7$, $11$ and $13$, $29$ and $31$, $41$ and $43$, $59$ and $61$, and $71$ and $73$; with $3, 5$ and $17, 19$ this makes $8$ pairs.",
)

# Figure it Out 5.2, Q10
S["M2.S13.T13.C76"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the number must be a product of three prime numbers that are all different, with no prime used twice and no extra prime.",
        r"$45 = 3 \times 3 \times 5$. The prime $3$ is used twice and there are only two different primes, so $45$ does not fit.",
        r"$60 = 2 \times 2 \times 3 \times 5$. The prime $2$ is used twice, so there are four prime factors and $60$ does not fit.",
        r"$91 = 7 \times 13$. There are only two primes, so $91$ does not fit.",
        r"$105 = 3 \times 5 \times 7$. There are exactly three primes and all are different, so $105$ fits.",
        r"$330 = 2 \times 3 \times 5 \times 11$. There are four different primes, so $330$ does not fit.",
    ],
    answer=r"Only $105$ is the product of exactly three distinct prime numbers, since $105 = 3 \times 5 \times 7$.",
)

# Figure it Out 5.2, Q11
S["M2.S13.T13.C78"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we make $3$-digit numbers using the digits $2, 4$ and $5$ once each, and then count how many of them are prime.",
        r"All the possible numbers are $245, 254, 425, 452, 524$ and $542$, which is $6$ numbers.",
        r"$254, 452, 524$ and $542$ end in $4$ or $2$, so they are even: $254 = 2 \times 127$ and $452 = 2 \times 226$.",
        r"Also $524 = 2 \times 262$ and $542 = 2 \times 271$. So none of these four numbers is prime.",
        r"$245$ and $425$ end in $5$, so $5$ divides them: $245 = 5 \times 49$ and $425 = 5 \times 85$. They are not prime either.",
        r"So every one of the $6$ numbers has a factor other than $1$ and itself.",
    ],
    answer=r"No three-digit prime number can be made using $2, 4$ and $5$ once each, so the count is $0$.",
)

# Safe pairs: check four pairs
S["M2.S15.T15.C87"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a jump size of $1$ is not allowed. A pair is safe if no other jump size reaches both numbers, which means the two numbers have no common factor other than $1$.",
        r"Part a, $15$ and $39$: the factors of $15$ are $1, 3, 5, 15$ and the factors of $39$ are $1, 3, 13, 39$.",
        r"They share the factor $3$: $3 \times 5 = 15$ and $3 \times 13 = 39$. A jump size of $3$ reaches both, so this pair is not safe.",
        r"Part b, $4$ and $15$: the factors of $4$ are $1, 2, 4$ and the factors of $15$ are $1, 3, 5, 15$. Only $1$ is common, so this pair is safe.",
        r"Part c, $18$ and $29$: the factors of $18$ are $1, 2, 3, 6, 9, 18$ and the factors of $29$ are $1, 29$. Only $1$ is common, so this pair is safe.",
        r"Part d, $20$ and $55$: the factors of $20$ are $1, 2, 4, 5, 10, 20$ and the factors of $55$ are $1, 5, 11, 55$.",
        r"They share the factor $5$: $5 \times 4 = 20$ and $5 \times 11 = 55$. A jump size of $5$ reaches both, so this pair is not safe.",
    ],
    answer=r"The safe pairs are $4$ and $15$, and $18$ and $29$, while $15$ and $39$ and $20$ and $55$ are not safe.",
)

# Figure it Out 5.4, Q2
S["M3.S18.T18.C113"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the prime factorisation of a number is the number written as a product of primes. We are told which primes are used and how many times.",
        r"One $2$, two $3$s and one $11$ means the number is $2 \times 3 \times 3 \times 11$.",
        r"Multiply the first two primes: $2 \times 3 = 6$.",
        r"Multiply by the second $3$: $6 \times 3 = 18$.",
        r"Multiply by $11$: $18 \times 11 = 198$.",
        r"Check by breaking it again: $198 = 2 \times 99$ and $99 = 3 \times 3 \times 11$. These are exactly the given primes.",
    ],
    answer=r"The number is $198$, because $198 = 2 \times 3 \times 3 \times 11$.",
)

# Figure it Out 5.4, Q3
S["M3.S18.T18.C115"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need three primes, each less than $30$, that multiply to give $1955$.",
        r"The primes less than $30$ are $2, 3, 5, 7, 11, 13, 17, 19, 23$ and $29$.",
        r"$1955$ ends in $5$, so $5$ is one of its prime factors: $1955 \div 5 = 391$.",
        r"Now $391$ must be the product of the other two primes. It is odd, so $2$ does not divide it.",
        r"Try the next primes: $391 = 3 \times 130 + 1$, $391 = 7 \times 55 + 6$, $391 = 11 \times 35 + 6$ and $391 = 13 \times 30 + 1$. None of these divides $391$ exactly.",
        r"Try $17$: $391 \div 17 = 23$, and $23$ is also a prime less than $30$.",
        r"Check by multiplying back: $5 \times 17 = 85$ and $85 \times 23 = 1955$.",
    ],
    answer=r"The three prime numbers are $5$, $17$ and $23$, since $5 \times 17 \times 23 = 1955$.",
)

# Figure it Out 5.4, Q4 (Guna)
S["M3.S21.T21.C140"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: two numbers are co-prime if their only common factor is $1$. We have to check Guna's statement for two prime numbers.",
        r"A prime number has only two factors, $1$ and the number itself.",
        r"Take two different primes. Each has $1$ and itself as factors, and since the two primes are different, only $1$ is in both lists.",
        r"Example: the factors of $2$ are $1, 2$ and the factors of $3$ are $1, 3$. Only $1$ is common, so $2$ and $3$ are co-prime.",
        r"Another example: the factors of $3$ are $1, 3$ and the factors of $11$ are $1, 11$. Again only $1$ is common.",
        r"One special case: if the same prime is taken twice, such as $3$ and $3$, then $3$ is a common factor. So the statement is about two different primes.",
    ],
    answer=r"Yes, Guna is right for any two different prime numbers: they are co-prime, because their only common factor is $1$.",
)

# Divisibility by 4: is 8536 divisible by 4
S["M4.S25.T25.C181"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $8536$ is divisible by $4$ if dividing it by $4$ leaves no remainder.",
        r"The idea: $100 = 4 \times 25$, so every whole number of hundreds is divisible by $4$. Only the last two digits need to be checked.",
        r"Split the number: $8536 = 8500 + 36$.",
        r"The hundreds part: $8500 = 85 \times 100$, and since each hundred has $25$ fours, $8500 = 4 \times 2125$.",
        r"The last two digits: $36 = 4 \times 9$, so $36$ is also divisible by $4$.",
        r"Both parts are made of whole fours: $2125 + 9 = 2134$ fours in all.",
        r"Check: $4 \times 2134 = 8536$.",
    ],
    answer=r"Yes, $8536$ is divisible by $4$, because its last two digits form $36$, which is divisible by $4$, and $8536 \div 4 = 2134$.",
)

# Figure it Out 5.5, Q1 (leap years)
S["M4.S28.T28.C195"] = dict(
    status="updated",
    note="Old answer gave part b only. Part a depends on the student's birth year, so a model answer (born 2014, now 2026) is added.",
    steps=[
        r"Understand the rule: a year is a leap year if it is a multiple of $4$. A year that is divisible by $100$ is a leap year only if it is also divisible by $400$.",
        r"Part a depends on the year of birth, so here is a model answer for a student born in $2014$, taking the present year as $2026$.",
        r"A year is a multiple of $4$ if its last two digits are divisible by $4$. From $2014$ to $2026$, this is true for $2016$, $2020$ and $2024$.",
        r"None of these is divisible by $100$, so all three are leap years. A different birth year gives a different list.",
        r"Part b: from $2024$ to $2099$ there is no year divisible by $100$, because the next one is $2100$. So we only count the multiples of $4$.",
        r"The first is $2024 = 4 \times 506$. The last one up to $2099$ is $2096 = 4 \times 524$.",
        r"Count them from the $506$th four to the $524$th four: $524 - 506 + 1 = 19$.",
        r"Check by listing: $2024, 2028, 2032, 2036, 2040, 2044, 2048, 2052, 2056, 2060, 2064, 2068, 2072, 2076, 2080, 2084, 2088, 2092, 2096$. These are $19$ years.",
    ],
    answer=r"For part a, a student born in $2014$ would list $2016$, $2020$ and $2024$ as the leap years up to $2026$, and for part b there are $19$ leap years from $2024$ till $2099$.",
)

# Divisibility by 8: change the last two digits of 8560
S["M4.S27.T27.C191"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we keep the first two digits, $85$, and change the last two digits, $60$, so that the new number is a multiple of $8$.",
        r"The idea: $8560$ is itself a multiple of $8$, since $8560 = 8 \times 1070$. So stepping back or forward by $8$ gives another multiple of $8$.",
        r"Step back once by $8$: $8560 - 8 = 8552$.",
        r"The first two digits are still $85$, and the last two digits have changed from $60$ to $52$.",
        r"Check with the last three digits: $552 = 8 \times 69$, and $8000 = 8 \times 1000$. So $8552$ is made of whole eights.",
        r"Check again: $8 \times 1069 = 8552$.",
        r"Other answers are possible, for example $8504$, $8512$, $8520$, $8528$, $8536$, $8544$, $8568$, $8576$, $8584$ and $8592$.",
    ],
    answer=r"One answer is $8552$, which is a multiple of $8$ because $8552 = 8 \times 1069$.",
)

# Figure it Out 5.5, Q5 (Guna checks only two numbers)
S["M4.S28.T28.C203"] = dict(
    status="updated",
    note="Old answer 5 and 8 is right; the second possible pair, 8 and 10, is now also stated (as the video does).",
    steps=[
        r"Understand the question: we need two of the numbers $2, 4, 5, 8, 10$ such that passing only those two checks proves that $14{,}560$ is divisible by all five.",
        r"Since $8 = 2 \times 4$, a number divisible by $8$ is also divisible by $2$ and by $4$. So checking $8$ covers three numbers.",
        r"A number divisible by $5$ ends in $0$ or $5$. If it is also divisible by $8$, it is even, so it cannot end in $5$. It ends in $0$, so $10$ divides it too.",
        r"So checking $5$ and $8$ is enough.",
        r"Check $8$: the last three digits are $560 = 8 \times 70$, so $14{,}560$ is divisible by $8$.",
        r"Check $5$: the number ends in $0$, so it is divisible by $5$.",
        r"Verify the rest: $14{,}560 = 2 \times 7280 = 4 \times 3640 = 10 \times 1456$.",
        r"The pair $8$ and $10$ also works, because a number divisible by $10$ is divisible by $5$. One of the two must be $8$: for example, $20$ is divisible by $2, 4, 5$ and $10$ but not by $8$.",
    ],
    answer=r"The two numbers could be $5$ and $8$; the pair $8$ and $10$ would work as well.",
)

# Figure it Out 5.5, Q7 (product 10000)
S["M4.S28.T28.C207"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need two numbers that multiply to $10{,}000$, and neither of them may end in $0$.",
        r"The idea: a number that has both $2$ and $5$ as prime factors is a multiple of $10$, so it ends in $0$. So the $2$s and the $5$s must be kept apart.",
        r"Write $10{,}000$ using tens: $10{,}000 = 10 \times 10 \times 10 \times 10$.",
        r"Each $10 = 2 \times 5$, so $10{,}000$ has four $2$s and four $5$s as its prime factors.",
        r"Put all the $2$s in one number: $2 \times 2 \times 2 \times 2 = 16$.",
        r"Put all the $5$s in the other number: $5 \times 5 \times 5 \times 5 = 625$.",
        r"Check: $16 \times 625 = 10{,}000$. The units digits are $6$ and $5$, so neither number ends in $0$.",
    ],
    answer=r"The two numbers are $16$ and $625$, since $16 \times 625 = 10{,}000$.",
)
