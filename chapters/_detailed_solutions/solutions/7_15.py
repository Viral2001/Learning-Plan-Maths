S = {}

S["M2.S8.T8.C49"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we are given $23 \times 41 \times 11 \times 8 \times 7 = 5{,}80{,}888$. We have to find $23 \times 41 \times 11 \times 8$, which is the same product without the factor $7$.",
        r"The idea: multiplication and division are inverse operations. Dividing by $7$ removes the factor $7$.",
        r"An equality stays true when both sides are divided by the same number. So divide both sides by $7$.",
        r"This gives $(23 \times 41 \times 11 \times 8 \times 7) \div 7 = 5{,}80{,}888 \div 7$.",
        r"On the left side, multiplying by $7$ and dividing by $7$ cancel each other. So $23 \times 41 \times 11 \times 8 = 5{,}80{,}888 \div 7$.",
        r"Divide: $5{,}80{,}888 \div 7 = 82{,}984$.",
        r"Check: $82{,}984 \times 7 = 5{,}80{,}888$, which matches the given value.",
    ],
    answer=r"The value of $23 \times 41 \times 11 \times 8$ is $82{,}984$.",
)

S["M3.S20.T20.C119"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: this time the solution $y = 5$ is given, and we have to write equations which have this solution.",
        r"The idea: start with $y = 5$ and do the same operation on both sides. The equation stays balanced, so $5$ is still its solution.",
        r"First equation: add $1$ to both sides. We get $y + 1 = 5 + 1$, that is $y + 1 = 6$.",
        r"Second equation: multiply both sides of $y = 5$ by $3$. We get $3y = 15$.",
        r"Third equation: in $3y = 15$, add $6$ to both sides. We get $3y + 6 = 21$.",
        r"Fourth equation, with $y$ on both sides: start from $y + 1 = 6$ and add $y$ to both sides. We get $2y + 1 = y + 6$.",
        r"Check by putting $y = 5$: $5 + 1 = 6$ and $3 \times 5 = 15$.",
        r"Also $3 \times 5 + 6 = 21$. In the last equation the left side is $2 \times 5 + 1 = 11$ and the right side is $5 + 6 = 11$.",
        r"Many other equations can be made in the same way by using other numbers and operations.",
    ],
    answer=r"Some equations whose solution is $y = 5$ are $y + 1 = 6$, $3y = 15$, $3y + 6 = 21$ and $2y + 1 = y + 6$.",
)
