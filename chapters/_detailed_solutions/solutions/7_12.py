S = {}

S["M1.S5.T5.C21"] = dict(
    status="updated",
    note="The question text does not give the data; it is in the question before it (Arshad and the pens). The solution repeats the data.",
    steps=[
        r"Understand the question: Arshad buys $5$ pens and one pen costs ₹$9.5$, that is, $9$ rupees and $50$ paise. We have to choose the operation that gives the total cost.",
        r"The idea: the same price is paid $5$ times. Adding the same number again and again is multiplication. So we must multiply $9.5$ by $5$.",
        r"As repeated addition: $9.5 + 9.5 + 9.5 + 9.5 + 9.5 = 47.5$.",
        r"As a multiplication, first write the decimal as a fraction: $9.5 = \frac{95}{10}$.",
        r"Multiply: $\frac{95}{10} \times 5 = \frac{95 \times 5}{10} = \frac{475}{10} = 47.5$.",
        r"Check: each pen costs a little less than ₹$10$, so $5$ pens should cost a little less than ₹$50$.",
    ],
    answer=r"We must use multiplication: $9.5 \times 5 = 47.5$, so the $5$ pens cost ₹$47.5$.",
)

S["M2.S18.T18.C91"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we want to know whether $\frac{10}{3}$ is equal to some fraction with denominator $1$, $10$, $100$, $1000$ and so on.",
        r"The idea: to get an equivalent fraction we multiply or divide the numerator and the denominator by the same number.",
        r"$10$ and $3$ have no common factor other than $1$, so we cannot divide. We can only multiply, and then the new denominator is a multiple of $3$.",
        r"Test $10$: $10 = 3 \times 3 + 1$, so it leaves remainder $1$ and is not a multiple of $3$.",
        r"Test $100$ and $1000$: $100 = 3 \times 33 + 1$ and $1000 = 3 \times 333 + 1$. The remainder is again $1$. The number $1$ is not a multiple of $3$ either.",
        r"This always happens, because $9$, $99$, $999$ and so on are multiples of $3$, and $10$, $100$, $1000$ are each $1$ more than these. So no such equivalent fraction exists.",
        r"We can still find the decimal by dividing place by place: $10 \div 3$ gives $3$ with remainder $1$, and after that every step gives the digit $3$ with remainder $1$.",
        r"So the decimal is $3.333...$ and it never ends.",
    ],
    answer=r"No, $\frac{10}{3}$ cannot be written with a denominator of $1$, $10$, $100$, $1000$ and so on, because none of these is a multiple of $3$; we need division by place value instead.",
)

S["M2.S25.T25.C137"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to multiply $142857$ by $1$, $2$, $3$, $4$, $5$ and $6$ and look for a pattern in the answers.",
        r"Multiply by $1$ and $2$: $142857 \times 1 = 142857$ and $142857 \times 2 = 285714$.",
        r"Multiply by $3$ and $4$: $142857 \times 3 = 428571$ and $142857 \times 4 = 571428$.",
        r"Multiply by $5$ and $6$: $142857 \times 5 = 714285$ and $142857 \times 6 = 857142$.",
        r"Look at the digits: every answer uses the same six digits $1$, $4$, $2$, $8$, $5$ and $7$, each exactly once.",
        r"Look at their order: write $1$, $4$, $2$, $8$, $5$, $7$ around a circle. Every answer is read by going around this circle in the same direction.",
        r"Only the starting digit changes. The products by $1$, $2$, $3$, $4$, $5$ and $6$ start at $1$, $2$, $4$, $5$, $7$ and $8$.",
    ],
    answer=r"Every product has the same six digits as $142857$ in the same circular order; only the starting digit changes.",
)

S["M3.S31.T31.C180"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: out of $100$ years in a row, we have to count the years whose number is divisible by $4$.",
        r"The idea: every fourth year is divisible by $4$. Counting the years from $1$ to $100$, these are $4$, $8$, $12$ and so on up to $100$.",
        r"These years are $4 \times 1$, $4 \times 2$, $4 \times 3$ and so on. The last one is $4 \times 25 = 100$.",
        r"So the number of such years is $100 \div 4 = 25$.",
        r"Check: $100$ years make $25$ groups of $4$ years, and each group has exactly one year that is divisible by $4$.",
    ],
    answer=r"There are $25$ years divisible by $4$ in $100$ years.",
)
