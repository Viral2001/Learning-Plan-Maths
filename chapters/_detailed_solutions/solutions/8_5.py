# Class 8 Chapter 5, Number Play
S = {}

S["M1.S12.T12.C89"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: four consecutive numbers (numbers in a row) add up to $34$. We have to find them.",
        r"The idea: consecutive numbers go up by $1$ each time. So if the first number is $n$, the others are $n + 1$, $n + 2$ and $n + 3$.",
        r"Write the sum as an equation: $n + (n + 1) + (n + 2) + (n + 3) = 34$.",
        r"Collect the terms: there are four $n$s and $1 + 2 + 3 = 6$, so $4n + 6 = 34$.",
        r"Subtract $6$ from both sides: $4n = 34 - 6 = 28$.",
        r"Divide both sides by $4$: $n = 28 \div 4 = 7$.",
        r"The other numbers are $7 + 1 = 8$, $7 + 2 = 9$ and $7 + 3 = 10$.",
        r"Check: $7 + 8 + 9 + 10 = 34$.",
    ],
    answer=r"The four consecutive numbers are $7$, $8$, $9$ and $10$.",
)

S["M1.S12.T12.C91"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: there are five consecutive numbers and the greatest one is $p$. We have to write the other four using $p$.",
        r"The idea: consecutive numbers differ by $1$. So going downwards from the greatest number, we subtract $1$ at each step.",
        r"The number just before $p$ is $p - 1$.",
        r"The number before $p - 1$ is $p - 1 - 1 = p - 2$.",
        r"The number before $p - 2$ is $p - 3$.",
        r"The number before $p - 3$ is $p - 4$. This is the smallest of the five.",
        r"Check with $p = 10$: the numbers are $6$, $7$, $8$, $9$, $10$, which are five numbers in a row.",
    ],
    answer=r"The other four numbers are $p - 4$, $p - 3$, $p - 2$ and $p - 1$.",
)

S["M2.S17.T17.C128"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find, without dividing the numbers themselves, which of the five numbers are divisible by $9$.",
        r"The rule: a number is divisible by $9$ exactly when the sum of its digits is divisible by $9$.",
        r"Why it works: $10 = 9 + 1$, $100 = 99 + 1$, $1000 = 999 + 1$ and so on. So a number is a multiple of $9$ plus the sum of its digits.",
        r"(i) $123$: the digit sum is $1 + 2 + 3 = 6$. Since $6$ is not a multiple of $9$, $123$ is not divisible by $9$.",
        r"(ii) $405$: the digit sum is $4 + 0 + 5 = 9$. So $405$ is divisible by $9$.",
        r"(iii) $8888$: the digit sum is $8 + 8 + 8 + 8 = 32$. Since $32$ is not a multiple of $9$, $8888$ is not divisible by $9$.",
        r"(iv) $93{,}547$: the digit sum is $9 + 3 + 5 + 4 + 7 = 28$. Since $28$ is not a multiple of $9$, $93{,}547$ is not divisible by $9$.",
        r"(v) $3{,}58{,}095$: the digit sum is $3 + 5 + 8 + 0 + 9 + 5 = 30$. Since $30$ is not a multiple of $9$, $3{,}58{,}095$ is not divisible by $9$.",
    ],
    answer=r"Only $405$, the number in (ii), is divisible by $9$; the numbers $123$, $8888$, $93{,}547$ and $3{,}58{,}095$ are not.",
)

S["M2.S17.T17.C132"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need the multiple of $9$ that is nearest to $6000$.",
        r"The idea: the digit sum of a number tells us its remainder on division by $9$. The remainder shows how far the number is above a multiple of $9$.",
        r"The digit sum of $6000$ is $6 + 0 + 0 + 0 = 6$. So the remainder is $6$.",
        r"The multiple of $9$ just below $6000$ is $6000 - 6 = 5994$.",
        r"The multiple of $9$ just above $6000$ is $5994 + 9 = 6003$.",
        r"Compare the distances: $6000 - 5994 = 6$ and $6003 - 6000 = 3$. Since $3$ is less than $6$, the number $6003$ is closer.",
        r"Check: the digit sum of $6003$ is $9$, and $9 \times 667 = 6003$.",
    ],
    answer=r"The multiple of $9$ that is closest to $6000$ is $6003$.",
)

S["M2.S17.T17.C134"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to count the multiples of $9$ that lie between $4300$ and $4400$.",
        r"The idea: find the first and the last multiple of $9$ in this range, and then count in steps of $9$.",
        r"The digit sum of $4300$ is $4 + 3 = 7$, so it leaves remainder $7$. We need $9 - 7 = 2$ more. The first multiple is $4300 + 2 = 4302$.",
        r"The digit sum of $4400$ is $4 + 4 = 8$, so it leaves remainder $8$. The last multiple below it is $4400 - 8 = 4392$.",
        r"The difference between the last and the first multiple is $4392 - 4302 = 90$.",
        r"The number of steps of $9$ in this difference is $90 \div 9 = 10$.",
        r"Ten steps join $10 + 1 = 11$ multiples, because we count both ends.",
        r"Check: $4302 = 9 \times 478$ and $4392 = 9 \times 488$, and $488 - 478 + 1 = 11$.",
    ],
    answer=r"There are $11$ multiples of $9$ between $4300$ and $4400$, from $4302$ to $4392$.",
)

S["M2.S21.T21.C149"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to test six numbers for divisibility by $11$ and give the remainder for those that are not divisible.",
        r"The shortcut: add the digits in the units, hundreds and ten-thousands places (the excess). Add the digits in the tens, thousands and lakhs places (the short). Then find excess minus short.",
        r"If the result is $0$ or a multiple of $11$, the number is divisible by $11$. A result from $1$ to $10$ is the remainder. If the result is negative, we add $11$ to get the remainder.",
        r"(i) $158$: the excess is $8 + 1 = 9$ and the short is $5$. Since $9 - 5 = 4$, the remainder is $4$.",
        r"(ii) $841$: the excess is $1 + 8 = 9$ and the short is $4$. Since $9 - 4 = 5$, the remainder is $5$.",
        r"(iii) $481$: the excess is $1 + 4 = 5$ and the short is $8$. Here $5 - 8 = -3$, so the remainder is $-3 + 11 = 8$.",
        r"(iv) $5529$: the excess is $9 + 5 = 14$ and the short is $2 + 5 = 7$. Since $14 - 7 = 7$, the remainder is $7$.",
        r"(v) $90{,}904$: the excess is $4 + 9 + 9 = 22$ and the short is $0 + 0 = 0$. Since $22 - 0 = 22$ is a multiple of $11$, the number is divisible by $11$.",
        r"(vi) $8{,}57{,}076$: the excess is $6 + 0 + 5 = 11$ and the short is $7 + 7 + 8 = 22$. Since $11 - 22 = -11$ is a multiple of $11$, the number is divisible by $11$.",
    ],
    answer=r"(i) Not divisible, remainder $4$. (ii) Not divisible, remainder $5$. (iii) Not divisible, remainder $8$. (iv) Not divisible, remainder $7$. (v) Divisible by $11$. (vi) Divisible by $11$.",
)

S["M2.S16.T16.C114"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to decide, without dividing, which of $999$, $909$, $900$, $90$ and $990$ are divisible by $9$.",
        r"The idea: every one of these numbers is made only of the digits $9$ and $0$. So every part in its expanded form is $9$ times a place value, or $0$.",
        r"$999 = 9 \times 100 + 9 \times 10 + 9 \times 1$, a sum of multiples of $9$.",
        r"$909 = 9 \times 100 + 9 \times 1$, again a sum of multiples of $9$.",
        r"$900 = 9 \times 100$ and $90 = 9 \times 10$, so both are multiples of $9$.",
        r"$990 = 9 \times 100 + 9 \times 10$, a sum of multiples of $9$.",
        r"A sum of multiples of $9$ is also a multiple of $9$, so every number in the list is divisible by $9$.",
    ],
    answer=r"All five numbers, $999$, $909$, $900$, $90$ and $990$, are divisible by $9$, because each part of each number is a multiple of $9$.",
)

S["M2.S16.T16.C118"] = dict(
    status="corrected",
    note="Old answer said the remainder of any multiple of 10 equals the number of tens. That fails from 90 on (90 leaves 0, not 9; 100 leaves 1, not 10).",
    steps=[
        r"Understand the question: we have to check whether $10$ is divisible by $9$, and then study the remainders of $10$, $20$, $30$ and so on.",
        r"$10 = 9 \times 1 + 1$. So $10$ is not divisible by $9$, and the remainder is $1$.",
        r"Next: $20 = 9 \times 2 + 2$ and $30 = 9 \times 3 + 3$, so the remainders are $2$ and $3$.",
        r"The reason: each ten is one $9$ and $1$ extra. So the tens leave one extra $1$ each.",
        r"This goes on up to $80 = 9 \times 8 + 8$, where the remainder is $8$, the same as the number of tens.",
        r"At $90$ there are $9$ extra ones, and these make one more group of $9$. So $90 = 9 \times 10 + 0$ and the remainder is $0$, not $9$.",
        r"For more tens we keep removing groups of $9$. For example, $150$ has $15$ tens, and $15 - 9 = 6$, so $150$ leaves remainder $6$.",
    ],
    answer=r"No, $10$ leaves remainder $1$; a multiple of $10$ leaves the same remainder as its number of tens does when divided by $9$, so from $10$ to $80$ the remainder is the number of tens, and $90$ leaves $0$.",
)

S["M2.S16.T16.C120"] = dict(
    status="corrected",
    note="Old answer said the remainder equals the number of hundreds for any multiple of 100. That fails from 900 on (900 leaves 0; 1200 leaves 3, not 12).",
    steps=[
        r"Understand the question: we have to divide $100$, $200$, $300$ and so on by $9$ and see what happens to the remainders.",
        r"$100 = 99 + 1 = 9 \times 11 + 1$, so $100$ leaves remainder $1$.",
        r"$200 = 9 \times 22 + 2$ and $300 = 9 \times 33 + 3$, so they leave remainders $2$ and $3$.",
        r"The reason: each hundred is a multiple of $9$ (that is, $99$) and $1$ extra. So the hundreds leave one extra $1$ each.",
        r"This goes on up to $800 = 9 \times 88 + 8$, where the remainder is $8$, the same as the number of hundreds.",
        r"At $900$ the $9$ extra ones make one more group of $9$. So $900 = 9 \times 100 + 0$ and the remainder is $0$.",
        r"For more hundreds we keep removing groups of $9$. For example, $1200$ has $12$ hundreds, and $12 - 9 = 3$, so it leaves remainder $3$.",
    ],
    answer=r"A multiple of $100$ leaves the same remainder as its number of hundreds does when divided by $9$, so from $100$ to $800$ the remainder is the number of hundreds, and $900$ leaves $0$.",
)

S["M2.S21.T21.C147"] = dict(
    status="updated",
    note="The question says 'when the number is divisible by 11'; it is read as 'when the number is divided by 11'.",
    steps=[
        r"Understand the question: in the shortcut for $11$, we subtract the short (sum of the tens, thousands and lakhs digits and so on) from the excess (sum of the units, hundreds and ten-thousands digits and so on). We have to say what it means if this difference is $11$ or a multiple of $11$.",
        r"The idea: the places $1$, $100$, $10{,}000$ are each $1$ more than a multiple of $11$, and the places $10$, $1000$ are each $1$ less than a multiple of $11$.",
        r"So the number is equal to a multiple of $11$ plus this difference.",
        r"If the difference is itself a multiple of $11$, then the number is a multiple of $11$ plus another multiple of $11$. This is again a multiple of $11$.",
        r"So nothing is left over when we divide the number by $11$.",
        r"Example: for $90{,}904$ the difference is $4 + 9 + 9 = 22$, and $90{,}904 = 11 \times 8264$ exactly.",
    ],
    answer=r"The remainder is $0$, so the number is exactly divisible by $11$.",
)

S["M3.S29.T29.C238"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to choose the Venn diagram that shows how the multiples of $4$, $8$ and $32$ are related.",
        r"The idea: in a Venn diagram, one region lies inside another when every member of the first group also belongs to the second group.",
        r"Every multiple of $32$ is a multiple of $8$, because $32k = 8 \times 4k$.",
        r"Every multiple of $8$ is a multiple of $4$, because $8k = 4 \times 2k$.",
        r"The reverse is not true: $24$ is a multiple of $8$ but not of $32$, and $12$ is a multiple of $4$ but not of $8$.",
        r"So the multiples of $32$ lie inside the multiples of $8$, and these lie inside the multiples of $4$. Diagram (iv) shows exactly this.",
        r"(i) is wrong because it shows some multiples of $8$ and of $32$ outside the multiples of $4$.",
        r"(ii) is wrong because it shows some multiples of $32$ outside the multiples of $4$, but $32k = 4 \times 8k$.",
        r"(iii) is wrong because it puts the multiples of $4$ inside the multiples of $32$, but $12$ is not a multiple of $32$.",
    ],
    answer=r"Diagram (iv) is correct: the multiples of $32$ are inside the multiples of $8$, which are inside the multiples of $4$.",
)
