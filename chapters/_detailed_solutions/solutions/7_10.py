S = {}

S["M1.S6.T6.C18"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the coin starts at point $0$ and is struck twice, both times towards the right. The first strike moves it $4$ units and the second moves it $3$ units.",
        r"The idea: both moves are in the same direction, so the second move starts where the first one ends, and the distances add up.",
        r"After the first strike the coin is at $0 + 4 = 4$.",
        r"The second strike moves it $3$ more units to the right: $4 + 3 = 7$.",
        r"Check on the number line: from $4$, count three steps to the right, which are $5$, $6$ and $7$.",
    ],
    answer=r"The coin will finally be at point $7$, that is, $7$ units to the right of $0$.",
)

S["M1.S6.T6.C20"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the coin starts at $0$ and is struck twice towards the right. We know both movements and want one rule that gives the final position.",
        r"Give names to what we know: let the first strike move the coin $a$ units and the second strike move it $b$ units. Let $P$ be the final position.",
        r"After the first strike the coin is at $0 + a = a$.",
        r"The second strike moves it $b$ units further from there, so it reaches $a + b$.",
        r"So the formula is $P = a + b$.",
        r"Check with $a = 4$ and $b = 3$: $P = 4 + 3 = 7$, which matches the position found by moving the coin step by step.",
    ],
    answer=r"The final position of the coin is given by $P = a + b$, where $a$ and $b$ are the distances moved in the first and second strikes.",
)

S["M1.S8.T8.C39"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: to work out $(+7) - (+18)$ with tokens, we must remove $18$ positive tokens, but there are only $7$. We have to find how many zero pairs to put in.",
        r"The idea: a zero pair is one positive token and one negative token. Its value is $0$, so putting it in does not change the value of the collection.",
        r"Each zero pair gives one more positive token that can be removed.",
        r"Find how many positive tokens are missing: $18 - 7 = 11$.",
        r"So put in $11$ zero pairs. Now there are $7 + 11 = 18$ positive tokens and $11$ negative tokens.",
        r"Check: remove all $18$ positive tokens. The $11$ negative tokens are left, so $(+7) - (+18) = -11$.",
    ],
    answer=r"We need to put in $11$ zero pairs.",
)

S["M2.S13.T13.C70"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $-4 \times 2$ was found by removing $2$ positive tokens from an empty bag $4$ times. We have to see whether it can be found by adding tokens instead.",
        r"The idea: subtracting a number is the same as adding its inverse. The inverse of $+2$ is $-2$.",
        r"So removing $2$ positive tokens can be replaced by adding $2$ negative tokens.",
        r"Start with an empty bag and add $2$ negative tokens $4$ times.",
        r"The bag then holds $(-2) + (-2) + (-2) + (-2) = -8$, which is $8$ negative tokens.",
        r"Check with the removal method: it also leaves $8$ negative tokens in the bag, so $-4 \times 2 = -8$ both ways.",
    ],
    answer=r"Yes, $-4 \times 2$ can be defined as adding $2$ negative tokens to the empty bag $4$ times, which gives $-8$.",
)

S["M2.S15.T15.C77"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have the products $12$, $9$, $6$, $3$ and $0$, and we have to describe how they change.",
        r"Look at the numbers being multiplied: the second number is always $3$, which is the multiplicand. The first number, the multiplier, goes $4$, $3$, $2$, $1$, $0$.",
        r"So the multiplier goes down by $1$ each time.",
        r"Find how the product changes: $12 - 9 = 3$ and $9 - 6 = 3$.",
        r"Also $6 - 3 = 3$ and $3 - 0 = 3$. So the product goes down by $3$ each time.",
        r"The reason: one less in the multiplier means one group of $3$ less.",
    ],
    answer=r"Each time the multiplier decreases by $1$, the product decreases by $3$, which is the multiplicand.",
)

S["M5.S29.T29.C155"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to check whether $5 \times (4 + (-2))$ and $5 \times 4 + 5 \times (-2)$ have the same value.",
        r"The idea: work out each side separately. On the first side do the bracket first. On the second side do the two multiplications first.",
        r"First side, the bracket: $4 + (-2) = 2$.",
        r"First side, the product: $5 \times 2 = 10$.",
        r"Second side, the two products: $5 \times 4 = 20$ and $5 \times (-2) = -10$.",
        r"Second side, the sum: $20 + (-10) = 10$.",
        r"Both sides are equal to $10$. So $5$ can be multiplied with each number inside the bracket separately, which is called the distributive property.",
    ],
    answer=r"Yes, the two expressions are equal, since both have the value $10$; this shows the distributive property.",
)

S["M5.S29.T29.C157"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to check whether $(-2) \times (4 + (-3))$ equals $(-2) \times 4 + (-2) \times (-3)$, and then try more such expressions.",
        r"First side: $4 + (-3) = 1$, so $(-2) \times 1 = -2$.",
        r"Second side, the two products: $(-2) \times 4 = -8$ and $(-2) \times (-3) = 6$.",
        r"Second side, the sum: $(-8) + 6 = -2$. Both sides are equal.",
        r"Another example, first side: $(-3) \times (5 + (-2)) = (-3) \times 3 = -9$.",
        r"Another example, second side: $(-3) \times 5 + (-3) \times (-2) = (-15) + 6 = -9$. Both sides are equal again.",
        r"One more, first side: $6 \times ((-7) + 2) = 6 \times (-5) = -30$.",
        r"One more, second side: $6 \times (-7) + 6 \times 2 = (-42) + 12 = -30$. Both sides are equal.",
        r"Observation: in every case the number outside the bracket can be multiplied with each number inside, keeping the signs, and the answer stays the same.",
    ],
    answer=r"Yes, the property holds here since both sides equal $-2$, and the other examples show that the distributive property $a \times (b + c) = a \times b + a \times c$ works for integers too.",
)

S["M5.S32.T32.C191"] = dict(
    status="updated",
    note="The question text starts with a stray '10.' from the book numbering.",
    steps=[
        r"Understand the question: we have to make exactly $+85$ pibs using several coins of $+13$ pibs and of $-9$ pibs.",
        r"The idea: the $+13$ coins must give more than $85$, and the $-9$ coins must take away exactly the extra. So the extra has to be a multiple of $9$.",
        r"Six coins of $+13$ give only $6 \times 13 = 78$, which is less than $85$. So start with $7$ coins.",
        r"With $7$ coins the extra is $91 - 85 = 6$, with $8$ coins it is $104 - 85 = 19$, and with $9$ coins it is $117 - 85 = 32$. None of these is a multiple of $9$.",
        r"With $10$ coins: $10 \times 13 = 130$ and the extra is $130 - 85 = 45$.",
        r"$45$ is a multiple of $9$, because $45 = 5 \times 9$. So we use $5$ coins of $-9$ pibs.",
        r"Check: $10 \times 13 + 5 \times (-9) = 130 + (-45) = 85$.",
        r"Other answers are possible, for example $19$ coins of $+13$ and $18$ coins of $-9$: $19 \times 13 + 18 \times (-9) = 247 + (-162) = 85$.",
    ],
    answer=r"Yes, the item can be bought: for example, $10$ coins of $+13$ pibs and $5$ coins of $-9$ pibs make exactly $+85$ pibs.",
)
