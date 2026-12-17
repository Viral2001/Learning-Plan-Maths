# Class 8 Chapter 1, A Square and A Cube
S = {}

S["M1.S3.T3.C15"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: there are $100$ lockers, all closed at the start, and $100$ persons. Person $1$ toggles (opens or closes) every locker, person $2$ every $2$nd locker, person $3$ every $3$rd locker, and so on. We have to find the lockers that are open at the end.",
        r"A locker is toggled once for every factor of its number. For example, locker $6$ is toggled by persons $1$, $2$, $3$ and $6$.",
        r"Each toggle changes closed to open or open to closed. So a locker stays open only if it is toggled an odd number of times.",
        r"Factors come in pairs whose product is the number. For $6$ the pairs are $1 \times 6$ and $2 \times 3$, so there are $4$ factors and locker $6$ ends closed.",
        r"For $9$ the pairs are $1 \times 9$ and $3 \times 3$. The $3$ is counted only once, so there are $3$ factors and locker $9$ stays open.",
        r"So a number has an odd number of factors only when one pair is a number multiplied by itself, which means the number is a square.",
        r"The squares up to $100$ are: $1 \times 1 = 1$, $2 \times 2 = 4$, $3 \times 3 = 9$, $4 \times 4 = 16$, $5 \times 5 = 25$.",
        r"Continue: $6 \times 6 = 36$, $7 \times 7 = 49$, $8 \times 8 = 64$, $9 \times 9 = 81$, $10 \times 10 = 100$.",
        r"The next square is $11 \times 11 = 121$, which is more than $100$, so we stop.",
    ],
    answer=r"The lockers that remain open are $1$, $4$, $9$, $16$, $25$, $36$, $49$, $64$, $81$ and $100$, which are the square numbers up to $100$.",
)

S["M2.S5.T5.C34"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find which of the six squares end in the digit $6$.",
        r"The idea: when a number is multiplied by itself, the units digit of the result comes only from the units digit of the number. So we only need to square the last digit.",
        r"(i) $38^2$: the last digit is $8$, and $8 \times 8 = 64$. It ends in $4$, not $6$.",
        r"(ii) $34^2$: the last digit is $4$, and $4 \times 4 = 16$. It ends in $6$.",
        r"(iii) $46^2$: the last digit is $6$, and $6 \times 6 = 36$. It ends in $6$.",
        r"(iv) $56^2$: the last digit is $6$, and $6 \times 6 = 36$. It ends in $6$.",
        r"(v) $74^2$: the last digit is $4$, and $4 \times 4 = 16$. It ends in $6$.",
        r"(vi) $82^2$: the last digit is $2$, and $2 \times 2 = 4$. It ends in $4$, not $6$.",
        r"Notice the pattern: a square ends in $6$ when the number itself ends in $4$ or $6$.",
    ],
    answer=r"The squares with $6$ in the units place are (ii) $34^2$, (iii) $46^2$, (iv) $56^2$ and (v) $74^2$.",
)

S["M2.S5.T5.C38"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a number ends in exactly $3$ zeros. We have to find how many zeros are at the end of its square.",
        r"The idea: such a number can be written as another number, which does not end in $0$, multiplied by $1000$. For example, $13{,}000 = 13 \times 1000$.",
        r"To square it, we multiply it by itself: $13{,}000 \times 13{,}000 = 13 \times 13 \times 1000 \times 1000$.",
        r"The two thousands give $1000 \times 1000 = 10{,}00{,}000$, which has $6$ zeros.",
        r"The other part is $13 \times 13 = 169$, which does not end in $0$. So it adds no more zeros.",
        r"Therefore $13{,}000^2 = 169 \times 10{,}00{,}000 = 16{,}90{,}00{,}000$, which ends in $6$ zeros.",
        r"The same happens for every such number, because the squares of the digits $1$ to $9$ never end in $0$. So the number of zeros doubles: $2 \times 3 = 6$.",
    ],
    answer=r"The square of a number with $3$ zeros at the end has $6$ zeros at the end.",
)

S["M2.S16.T16.C93"] = dict(
    status="updated",
    note="The question says 'which one' but two of the four squares end in 4; both are given.",
    steps=[
        r"Understand the question: we have to find which of $64^2$, $108^2$, $292^2$ and $36^2$ end in the digit $4$.",
        r"The idea: the last digit of a square depends only on the last digit of the number. So we square only the last digit.",
        r"$64^2$: the last digit of $64$ is $4$, and $4 \times 4 = 16$. So $64^2$ ends in $6$.",
        r"$108^2$: the last digit of $108$ is $8$, and $8 \times 8 = 64$. So $108^2$ ends in $4$.",
        r"$292^2$: the last digit of $292$ is $2$, and $2 \times 2 = 4$. So $292^2$ ends in $4$.",
        r"$36^2$: the last digit of $36$ is $6$, and $6 \times 6 = 36$. So $36^2$ ends in $6$.",
        r"So not just one but two of these squares end in $4$.",
    ],
    answer=r"Both $108^2$ and $292^2$ have the last digit $4$.",
)

S["M2.S16.T16.C95"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we know that $125^2 = 15{,}625$. We have to choose the expression that gives $126^2$.",
        r"The idea: $n^2$ is the sum of the first $n$ odd numbers. So $125^2$ is the sum of the first $125$ odd numbers.",
        r"Therefore $126^2$ is $125^2$ plus one more odd number, the $126$th odd number.",
        r"The $n$th odd number is $2n - 1$. First multiply: $2 \times 126 = 252$.",
        r"Then subtract $1$: $252 - 1 = 251$.",
        r"So $126^2 = 15{,}625 + 251$, which is option (iv). Adding gives $15{,}625 + 251 = 15{,}876$.",
        r"Check by multiplying: $126 \times 100 = 12{,}600$ and $126 \times 26 = 3276$, and $12{,}600 + 3276 = 15{,}876$.",
        r"Option (i) is wrong: $15{,}625 + 126 = 15{,}751$. It adds $126$ instead of $251$.",
        r"Option (ii) is wrong: $26^2 = 676$ and $15{,}625 + 676 = 16{,}301$.",
        r"Option (iii) is wrong: $15{,}625 + 253 = 15{,}878$. The number $253$ is the $127$th odd number, not the $126$th.",
        r"Option (v) is wrong: $51^2 = 2601$ and $15{,}625 + 2601 = 18{,}226$.",
    ],
    answer=r"The correct option is (iv), so $126^2 = 15{,}625 + 251 = 15{,}876$.",
)

S["M2.S16.T16.C97"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the area of a square is $441 \text{ m}^2$. We have to find the length of one side.",
        r"The idea: area of a square is side multiplied by side. So the side is the square root of $441$.",
        r"Find the prime factors. Divide by $3$: $441 \div 3 = 147$.",
        r"Divide by $3$ again: $147 \div 3 = 49$.",
        r"Now $49 = 7 \times 7$. So $441 = 3 \times 3 \times 7 \times 7$.",
        r"Split the factors into two equal groups: $441 = (3 \times 7) \times (3 \times 7)$.",
        r"Each group is $3 \times 7 = 21$, so $441 = 21 \times 21$ and $\sqrt{441} = 21$.",
    ],
    answer=r"The length of each side of the square is $21 \text{ m}$.",
)

S["M2.S16.T16.C99"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need the smallest square number that can be divided exactly by $4$, by $9$ and by $10$.",
        r"The idea: the number must be a common multiple of $4$, $9$ and $10$, and in a square every prime factor must come in pairs.",
        r"Write the prime factors: $4 = 2 \times 2$, $9 = 3 \times 3$ and $10 = 2 \times 5$.",
        r"The lowest common multiple needs two $2$s, two $3$s and one $5$: $2 \times 2 \times 3 \times 3 \times 5 = 180$.",
        r"In $180$, the $2$s and the $3$s are paired, but the $5$ is alone. So $180$ is not a square.",
        r"Multiply by $5$ to give it a partner: $180 \times 5 = 900$.",
        r"Now $900 = (2 \times 3 \times 5) \times (2 \times 3 \times 5) = 30 \times 30$, so it is a square. Nothing smaller works, because such a square is a multiple of $180$ and needs the factor $5$ twice, so it is at least $900$.",
        r"Check: $900 \div 4 = 225$, $900 \div 9 = 100$ and $900 \div 10 = 90$, with no remainder.",
    ],
    answer=r"The smallest square number divisible by $4$, $9$ and $10$ is $900$.",
)

S["M2.S16.T16.C101"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find the smallest multiplier that turns $9408$ into a perfect square, and then the square root of the new number.",
        r"The idea: in a perfect square, every prime factor can be paired. So we look for a prime factor without a partner.",
        r"Divide by $2$ again and again: $9408 \div 2 = 4704$, $4704 \div 2 = 2352$, $2352 \div 2 = 1176$.",
        r"Continue: $1176 \div 2 = 588$, $588 \div 2 = 294$, $294 \div 2 = 147$.",
        r"Now $147 \div 3 = 49$ and $49 = 7 \times 7$.",
        r"So $9408 = 2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 3 \times 7 \times 7$.",
        r"Pair the factors: the six $2$s make three pairs and the two $7$s make one pair. Only the $3$ is left alone.",
        r"So we must multiply by $3$: $9408 \times 3 = 28{,}224$.",
        r"Take one factor from each pair: $2 \times 2 \times 2 \times 3 \times 7 = 168$.",
        r"Check: $168 \times 168 = 28{,}224$.",
    ],
    answer=r"The smallest number to multiply by is $3$, and the square root of the product $28{,}224$ is $168$.",
)

S["M2.S16.T16.C91"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to pick out the numbers that are not perfect squares.",
        r"The idea: a perfect square can end only in $0$, $1$, $4$, $5$, $6$ or $9$. A number ending in $2$, $3$, $7$ or $8$ is never a square.",
        r"(i) $2032$ ends in $2$, so it is not a perfect square.",
        r"(ii) $2048$ ends in $8$, so it is not a perfect square.",
        r"(iii) $1027$ ends in $7$, so it is not a perfect square.",
        r"(iv) $1089$ ends in $9$, so the last digit does not decide. We check its prime factors.",
        r"Divide: $1089 \div 3 = 363$, $363 \div 3 = 121$ and $121 = 11 \times 11$.",
        r"So $1089 = 3 \times 3 \times 11 \times 11 = 33 \times 33$. It is a perfect square.",
    ],
    answer=r"The numbers that are not perfect squares are (i) $2032$, (ii) $2048$ and (iii) $1027$.",
)

S["M3.S20.T20.C133"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find $91 + 93 + 95 + 97 + 99 + 101 + 103 + 105 + 107 + 109$ without adding the numbers one by one.",
        r"Look at the pattern: $1 = 1^3$, $3 + 5 = 8 = 2^3$, $7 + 9 + 11 = 27 = 3^3$, $13 + 15 + 17 + 19 = 64 = 4^3$.",
        r"The rule: the group with $n$ consecutive odd numbers in this pattern adds up to $n^3$.",
        r"Count the numbers in our sum: there are $10$ of them.",
        r"Make sure it is the $10$th group. The first $9$ groups use $1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = 45$ odd numbers.",
        r"So the $10$th group starts with the $46$th odd number, which is $2 \times 46 - 1 = 91$. This matches our sum.",
        r"Therefore the sum is $10^3 = 10 \times 10 \times 10 = 1000$.",
    ],
    answer=r"The sum is $10^3 = 1000$, because it is the $10$th group of consecutive odd numbers in the pattern.",
)

S["M3.S26.T26.C157"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find which of the four differences is the greatest and give the reason.",
        r"The idea: find the value of each difference and then compare the values.",
        r"(i) First $67 \times 67 = 4489$, and then $67^3 = 4489 \times 67 = 3{,}00{,}763$.",
        r"Next $66 \times 66 = 4356$, and then $66^3 = 4356 \times 66 = 2{,}87{,}496$.",
        r"So $67^3 - 66^3 = 3{,}00{,}763 - 2{,}87{,}496 = 13{,}267$.",
        r"(ii) First $43 \times 43 = 1849$, and then $43^3 = 1849 \times 43 = 79{,}507$.",
        r"Next $42 \times 42 = 1764$, and then $42^3 = 1764 \times 42 = 74{,}088$.",
        r"So $43^3 - 42^3 = 79{,}507 - 74{,}088 = 5419$.",
        r"(iii) $67^2 - 66^2 = 4489 - 4356 = 133$.",
        r"(iv) $43^2 - 42^2 = 1849 - 1764 = 85$.",
        r"Compare the four values: $13{,}267 > 5419 > 133 > 85$.",
        r"This makes sense: cubes grow much faster than squares, so the gap between two neighbouring cubes is much bigger, and it is bigger still for larger numbers.",
    ],
    answer=r"The greatest is (i) $67^3 - 66^3$, whose value is $13{,}267$.",
)

S["M3.S22.T22.C142"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need the cube roots of $64$, $512$ and $729$, that is, the number which multiplied three times gives each of them.",
        r"The idea: write each number as a product of primes and split the factors into three identical groups. One group is the cube root.",
        r"(i) $64 = 2 \times 2 \times 2 \times 2 \times 2 \times 2$, which has six $2$s.",
        r"Three equal groups get two $2$s each: $64 = (2 \times 2) \times (2 \times 2) \times (2 \times 2) = 4 \times 4 \times 4$. So $\sqrt[3]{64} = 4$.",
        r"(ii) $512 = 2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2$, which has nine $2$s.",
        r"Three equal groups get three $2$s each, and $2 \times 2 \times 2 = 8$. So $512 = 8 \times 8 \times 8$ and $\sqrt[3]{512} = 8$.",
        r"(iii) $729 = 3 \times 3 \times 3 \times 3 \times 3 \times 3$, which has six $3$s.",
        r"Three equal groups get two $3$s each, and $3 \times 3 = 9$. So $729 = 9 \times 9 \times 9$ and $\sqrt[3]{729} = 9$.",
    ],
    answer=r"The cube roots are (i) $\sqrt[3]{64} = 4$, (ii) $\sqrt[3]{512} = 8$ and (iii) $\sqrt[3]{729} = 9$.",
)

S["M3.S26.T26.C151"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find the smallest number which, multiplied by $1323$, gives a cube number.",
        r"The idea: in a cube number, every prime factor can be grouped in threes.",
        r"Divide by $3$: $1323 \div 3 = 441$, then $441 \div 3 = 147$, then $147 \div 3 = 49$.",
        r"Now $49 = 7 \times 7$. So $1323 = 3 \times 3 \times 3 \times 7 \times 7$.",
        r"The three $3$s make a full group. There are only two $7$s, so one more $7$ is needed.",
        r"Multiply by $7$: $1323 \times 7 = 9261$.",
        r"Check: $9261 = (3 \times 7) \times (3 \times 7) \times (3 \times 7) = 21 \times 21 \times 21$.",
    ],
    answer=r"We should multiply $1323$ by $7$, which gives the cube number $9261 = 21^3$.",
)

S["M1.S3.T3.C9"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to decide whether the number of factors of a number is always even.",
        r"The idea: factors come in pairs whose product is the number. For example, $6 = 1 \times 6 = 2 \times 3$, so $6$ has the $4$ factors $1$, $2$, $3$ and $6$.",
        r"When the two numbers in every pair are different, the factors are counted two at a time, so the count is even.",
        r"But sometimes a pair is the same number twice. For $4$ the pairs are $1 \times 4$ and $2 \times 2$.",
        r"The $2$ is counted only once, so the factors of $4$ are $1$, $2$ and $4$. That is $3$ factors, an odd number.",
        r"Similarly, $9$ has the $3$ factors $1$, $3$ and $9$, and $1$ has only $1$ factor.",
    ],
    answer=r"No, not every number has an even number of factors; for example, $4$ has $3$ factors and $1$ has only $1$ factor.",
)

S["M1.S3.T3.C11"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we know that $1$, $4$ and $9$ have an odd number of factors. We have to find more such numbers.",
        r"The idea: factors come in pairs. The count is odd only when one pair is a number multiplied by itself, so we try numbers of that kind.",
        r"$16$ has the pairs $1 \times 16$, $2 \times 8$ and $4 \times 4$. Its factors are $1$, $2$, $4$, $8$ and $16$, which are $5$ factors.",
        r"$25$ has the pairs $1 \times 25$ and $5 \times 5$. Its factors are $1$, $5$ and $25$, which are $3$ factors.",
        r"$36$ has the pairs $1 \times 36$, $2 \times 18$, $3 \times 12$, $4 \times 9$ and $6 \times 6$.",
        r"So the factors of $36$ are $1$, $2$, $3$, $4$, $6$, $9$, $12$, $18$ and $36$, which are $9$ factors.",
        r"A number that is not a square has no pair of the same number twice, so its count of factors is even.",
    ],
    answer=r"Yes, every square number, such as $16$, $25$, $36$, $49$ or $64$, has an odd number of factors.",
)

S["M2.S5.T5.C42"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: parity means whether a number is even or odd. We have to compare the parity of a number with the parity of its square.",
        r"Try even numbers: $4^2 = 16$ and $10^2 = 100$. Both squares are even.",
        r"Try odd numbers: $3^2 = 9$ and $7^2 = 49$. Both squares are odd.",
        r"The reason: parity is decided by the last digit, and the last digit of a square comes only from the last digit of the number.",
        r"Even numbers end in $0$, $2$, $4$, $6$ or $8$. Their squares end in $0$, $4$, $6$, $6$ or $4$, which are all even.",
        r"Odd numbers end in $1$, $3$, $5$, $7$ or $9$. Their squares end in $1$, $9$, $5$, $9$ or $1$, which are all odd.",
    ],
    answer=r"A number and its square always have the same parity: the square of an even number is even, and the square of an odd number is odd.",
)

S["M2.S7.T7.C50"] = dict(
    status="updated",
    note="The old answer listed the first odd numbers but never said how to get the 36th one (71).",
    steps=[
        r"Understand the question: we need a way to find the $36$th odd number without writing all the odd numbers before it.",
        r"List a few with their positions: the $1$st is $1$, the $2$nd is $3$, the $3$rd is $5$ and the $6$th is $11$.",
        r"Look for the pattern: $1 = 2 \times 1 - 1$, $3 = 2 \times 2 - 1$, $5 = 2 \times 3 - 1$ and $11 = 2 \times 6 - 1$.",
        r"So each odd number is twice its position minus $1$. In general, the $n$th odd number is $2n - 1$.",
        r"For the $36$th odd number, first multiply: $2 \times 36 = 72$.",
        r"Then subtract $1$: $72 - 1 = 71$.",
        r"Check: from the $1$st odd number to the $36$th there are $35$ jumps of $2$, and $1 + 35 \times 2 = 71$.",
    ],
    answer=r"Double the position and subtract $1$, so the $36$th odd number is $2 \times 36 - 1 = 71$.",
)

S["M3.S18.T18.C127"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to decide whether a cube number can end with exactly two zeroes.",
        r"The idea: a cube can end in $0$ only if the number being cubed ends in $0$, because the cubes of the digits $1$ to $9$ never end in $0$.",
        r"If a number ends in one zero, such as $10$, its cube is $10 \times 10 \times 10 = 1000$, which has $3$ zeros.",
        r"If a number ends in two zeros, such as $100$, its cube is $100 \times 100 \times 100 = 10{,}00{,}000$, which has $6$ zeros.",
        r"In general, each zero at the end of a number appears three times in its cube.",
        r"So the number of zeros at the end of a cube is $3$, $6$, $9$ and so on, always a multiple of $3$. The number $2$ is not a multiple of $3$.",
    ],
    answer=r"No, a cube cannot end with exactly two zeroes, because the number of zeros at the end of a cube is always a multiple of $3$.",
)
