S = {}

# ---------------------------------------------------------------- Figure it Out 2.1
S["M1.S4.T4.C12"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: in each part, both sides of the $=$ sign must have the same value. So we first find the side with no blank, and then the missing number.",
        r"(a) The left side is $13 + 4 = 17$, so the blank and $6$ must also make $17$.",
        r"The missing number is $17 - 6 = 11$.",
        r"(b) The right side is $6 \times 5 = 30$, so $22$ and the blank must make $30$.",
        r"The missing number is $30 - 22 = 8$.",
        r"(c) The right side is $64 \div 2 = 32$, so $8$ times the blank must be $32$.",
        r"The missing number is $32 \div 8 = 4$.",
        r"(d) We take a number away from $34$ and get $25$, so the number taken away is $34 - 25 = 9$.",
        r"Check: $11 + 6 = 17$, $22 + 8 = 30$, $8 \times 4 = 32$ and $34 - 9 = 25$.",
    ],
    answer=r"The missing numbers are (a) $11$, (b) $8$, (c) $4$ and (d) $9$.",
)

S["M1.S4.T4.C14"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: ascending order means from the smallest value to the greatest value. So we first find the value of each expression.",
        r"(a) $67 - 19 = 48$.",
        r"(b) $67 - 20 = 47$.",
        r"(c) $35 + 25 = 60$.",
        r"(d) $5 \times 11 = 55$.",
        r"(e) $120 \div 3 = 40$.",
        r"Arrange the values from smallest to greatest: $40 < 47 < 48 < 55 < 60$.",
        r"Now write each expression in place of its value: $120 \div 3$, then $67 - 20$, then $67 - 19$, then $5 \times 11$, then $35 + 25$.",
    ],
    answer=r"In ascending order, the expressions are $120 \div 3 < 67 - 20 < 67 - 19 < 5 \times 11 < 35 + 25$.",
)

# ---------------------------------------------------------------- Comparing without working out
S["M1.S7.T7.C23"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we compare the two sides by seeing how the numbers change from the left side to the right side, instead of doing long calculations.",
        r"(a) In $246 + 285$, the first number is $1$ more than $245$, but the second number is $4$ less than $289$.",
        r"Gaining $1$ and losing $4$ makes the right side $3$ less, so $245 + 289 > 246 + 285$.",
        r"(b) In $272 - 144$, we start with $1$ less than $273$ and also take away $1$ less than $145$.",
        r"These two changes cancel each other, so $273 - 145 = 272 - 144$.",
        r"(c) In $363 + 589$, the first number is $1$ less than $364$, but the second number is $2$ more than $587$.",
        r"Losing $1$ and gaining $2$ makes the right side $1$ more, so $364 + 587 < 363 + 589$.",
        r"(d) Both sides add $245$, and $129$ is $5$ more than $124$. So $124 + 245 < 129 + 245$.",
        r"(e) In $214 - 76$, we start with $1$ more than $213$ and take away $1$ less than $77$.",
        r"Both changes make the right side bigger, by $2$ in all, so $213 - 77 < 214 - 76$.",
    ],
    answer=r"The signs are (a) $>$, (b) $=$, (c) $<$, (d) $<$ and (e) $<$.",
)

# ---------------------------------------------------------------- Terms: token model
S["M2.S10.T10.C35"] = dict(
    status="updated",
    note="The old answer only pointed to the Class 6 book; a full token model explanation is now written.",
    steps=[
        r"Recall the Token Model: a positive token stands for $1$ and a negative token stands for $-1$. One of each makes a zero pair, whose value is $0$.",
        r"Subtracting means taking tokens out, and adding means putting tokens in. The inverse of $3$ is $-3$, and the inverse of $-3$ is $3$.",
        r"Take $5 - 3$: start with $5$ positive tokens and take out $3$ of them. There are $2$ positive tokens left, so $5 - 3 = 2$.",
        r"Now add the inverse instead, $5 + (-3)$: put $3$ negative tokens with the $5$ positive tokens. $3$ zero pairs are formed, and $2$ positive tokens are left, so $5 + (-3) = 2$.",
        r"Now take $5 - (-3)$: we must take out $3$ negative tokens, but there are none. So we first put in $3$ zero pairs, which does not change the value $5$.",
        r"Take out the $3$ negative tokens. We are left with $5 + 3 = 8$ positive tokens, so $5 - (-3) = 8$, which is the same as $5 + 3 = 8$.",
        r"Why it always works: we can first put in as many zero pairs as the number of tokens we want to take out, without changing the value. When we then take those tokens out, the same number of opposite tokens stay behind, and these are the inverse.",
    ],
    answer=r"Subtracting a number is the same as adding its inverse, because taking the number out of zero pairs leaves exactly its inverse behind; for example, $5 - (-3) = 5 + 3 = 8$.",
)

S["M2.S13.T13.C51"] = dict(
    status="updated",
    note="",
    steps=[
        r"Recall the Token Model: a positive token stands for $1$ and a negative token stands for $-1$. One of each makes a zero pair, whose value is $0$.",
        r"Adding two numbers means putting the tokens of both numbers together in one group.",
        r"For $(-4) + (-2)$: put down $4$ negative tokens and then $2$ more. There are $6$ negative tokens, so the sum is $-6$.",
        r"For $(-2) + (-4)$: put down $2$ negative tokens and then $4$ more. Again there are $6$ negative tokens, so the sum is $-6$.",
        r"Look at the picture: both sides have the same tokens, and only the group put down first has changed.",
        r"It also works with different signs. In $6 + (-4)$ and in $(-4) + 6$, we have $6$ positive and $4$ negative tokens. $4$ zero pairs cancel and leave $2$ positive tokens both times.",
        r"So swapping the two terms never adds or removes a token, and the value stays the same.",
    ],
    answer=r"Swapping two terms does not change the sum, because the same tokens are put together in both orders; for example, $(-4) + (-2) = (-2) + (-4) = -6$.",
)

# ---------------------------------------------------------------- Removing brackets
S["M3.S20.T20.C110"] = dict(
    status="corrected",
    note="Old answer was only '(a) and (f)', which does not answer the question (those two merely have the same value, 36). The six expressions without brackets are now given.",
    steps=[
        r"Understand the question: we have to write each expression without brackets so that its value does not change.",
        r"Rule: after a $+$ sign, the terms inside the bracket keep their signs. After a $-$ sign, every term inside changes its sign, because we are subtracting each of them.",
        r"(a) There is a $+$ before the bracket: $14 + (12 + 10) = 14 + 12 + 10$. Both sides are equal to $36$.",
        r"(b) There is a $-$ before the bracket: $14 - (12 + 10) = 14 - 12 - 10$. Both sides are equal to $-8$.",
        r"(c) There is a $+$ before the bracket: $14 + (12 - 10) = 14 + 12 - 10$. Both sides are equal to $16$.",
        r"(d) There is a $-$ before the bracket: $14 - (12 - 10) = 14 - 12 + 10$. Both sides are equal to $12$.",
        r"(e) There is a $+$ before the bracket: $-14 + (12 - 10) = -14 + 12 - 10$. Both sides are equal to $-12$.",
        r"(f) There is a $-$ before the bracket, so $-12$ becomes $+12$ and $-10$ becomes $+10$: $14 - (-12 - 10) = 14 + 12 + 10$. Both sides are equal to $36$.",
    ],
    answer=r"The expressions are (a) $14 + 12 + 10$, (b) $14 - 12 - 10$, (c) $14 + 12 - 10$, (d) $14 - 12 + 10$, (e) $-14 + 12 - 10$ and (f) $14 + 12 + 10$.",
)

S["M3.S20.T20.C124"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: there are two given expressions, $73 - 14 + 1$ and $73 - 14 - 1$. We remove the brackets in options (a) to (d) and see which given expression each one becomes.",
        r"(a) A $-$ sign is before the bracket, so both signs inside change: $73 - (14 + 1) = 73 - 14 - 1$. This is the second expression.",
        r"(b) A $-$ sign is before the bracket, so both signs inside change: $73 - (14 - 1) = 73 - 14 + 1$. This is the first expression.",
        r"(c) A $+$ sign is before the bracket, so the signs inside stay: $73 + (-14 + 1) = 73 - 14 + 1$. This is the first expression.",
        r"(d) A $+$ sign is before the bracket, so the signs inside stay: $73 + (-14 - 1) = 73 - 14 - 1$. This is the second expression.",
        r"Check the values of the given expressions: $73 - 14 + 1 = 60$ and $73 - 14 - 1 = 58$.",
        r"Check two of the options: $73 - (14 - 1) = 73 - 13 = 60$ and $73 - (14 + 1) = 73 - 15 = 58$.",
    ],
    answer=r"$73 - 14 + 1$ is equal to options (b) and (c), and $73 - 14 - 1$ is equal to options (a) and (d).",
)

# ---------------------------------------------------------------- Multiplying a sum
S["M3.S22.T22.C131"] = dict(
    status="updated",
    note="The question says 'the amount they will have to pay', while the old answer gave only one friend's share. The share and the total for both are now given (the next question asks about the total).",
    steps=[
        r"Understand the question: Lhamo and Norbu each order one vegetable cutlet of ₹$43$ and one rasgulla of ₹$24$. We have to write what they pay as an expression.",
        r"Each friend has the same two items, so the share of one friend is the cost of a cutlet plus the cost of a rasgulla: $43 + 24$.",
        r"The value of this share is $43 + 24 = 67$, that is, ₹$67$.",
        r"There are two friends with equal shares, so the total is $2$ times the whole share. We put the share in a bracket: $2 \times (43 + 24)$.",
        r"Find the value, working out the bracket first: $2 \times (43 + 24) = 2 \times 67 = 134$.",
        r"Check by adding the two shares: $67 + 67 = 134$.",
    ],
    answer=r"Each friend's share is $43 + 24$, that is, ₹$67$, and together they have to pay $2 \times (43 + 24)$, that is, ₹$134$.",
)

S["M3.S22.T22.C135"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: Lhamo, Norbu and Sangmu each order one cutlet of ₹$43$ and one rasgulla of ₹$24$. We need an expression for the total.",
        r"The share of one friend is $43 + 24$.",
        r"There are now $3$ equal shares, so we multiply the whole share by $3$. The bracket shows that both items are multiplied: $3 \times (43 + 24)$.",
        r"Find the value, working out the bracket first: $3 \times (43 + 24) = 3 \times 67 = 201$.",
        r"Check another way, as $3$ cutlets and $3$ rasgullas: $3 \times 43 + 3 \times 24 = 129 + 72 = 201$.",
    ],
    answer=r"The expression for the total amount is $3 \times (43 + 24)$, and its value is ₹$201$.",
)

S["M3.S22.T22.C141"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to check whether the three expressions have the same value.",
        r"Compare the first two: $4 + 3$ and $3 + 4$ are equal, because swapping the terms does not change a sum. So $5$ is multiplied by the same number in both.",
        r"Compare the last two: $5 \times (3 + 4)$ and $(3 + 4) \times 5$ have the same two numbers multiplied in the opposite order, and this does not change a product.",
        r"First expression: $5 \times (4 + 3) = 5 \times 7 = 35$.",
        r"Second expression: $5 \times (3 + 4) = 5 \times 7 = 35$.",
        r"Third expression: $(3 + 4) \times 5 = 7 \times 5 = 35$.",
    ],
    answer=r"Yes, $5 \times (4 + 3) = 5 \times (3 + 4) = (3 + 4) \times 5$, because each of them is equal to $35$.",
)

# ---------------------------------------------------------------- Figure it Out 2.5
S["M4.S25.T25.C167"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: Melvin reads one story on each reading day. He does not read on $2$ days of every week, Tuesday and Saturday, and this goes on for $8$ weeks.",
        r"Reading days in one week: $7 - 2 = 5$.",
        r"Stories in $8$ weeks: $5 \times 8 = 40$. So the correct expressions must count stories in this way and give $40$.",
        r"(b) $(7 - 2) \times 8 = 5 \times 8 = 40$ is correct: it is the reading days in a week, taken for $8$ weeks.",
        r"(g) $7 \times 8 - 2 \times 8 = 56 - 16 = 40$ is correct: it is all the days in $8$ weeks minus the days he does not read.",
        r"(a) $5 \times 2 \times 8 = 80$ counts the pages, not the stories, because each story has $2$ pages.",
        r"(c) $8 \times 7 = 56$ counts every day, and (d) $7 \times 2 \times 8 = 112$ counts the pages for every day.",
        r"(e) $7 \times 5 - 2 = 33$ does not use the $8$ weeks, and (f) $(7 + 2) \times 8 = 72$ adds the $2$ days instead of taking them away.",
        r"(h) $(7 - 5) \times 8 = 16$ counts only the days on which he does not read.",
    ],
    answer=r"Melvin completes $40$ stories in $8$ weeks, and the expressions that describe this are (b) and (g).",
)
