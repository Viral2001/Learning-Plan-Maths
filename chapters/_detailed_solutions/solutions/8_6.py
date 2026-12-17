# Class 8 Chapter 6, We Distribute, Yet Things Multiply
S = {}

S["M3.S15.T15.C115"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we take two natural numbers, add their squares, double the result, and try to write it as a sum of two squares. Then we look for the pattern.",
        r"Look at the four given examples. For the pairs $(2, 1)$, $(3, 1)$, $(6, 5)$ and $(5, 3)$, the numbers squared on the right are $(3, 1)$, $(4, 2)$, $(11, 1)$ and $(8, 2)$.",
        r"In each case these are the sum and the difference of the pair. For example, $6 + 5 = 11$ and $6 - 5 = 1$.",
        r"Try a new pair, $5$ and $6$. Their squares are $5^2 = 25$ and $6^2 = 36$.",
        r"Add them and double: $25 + 36 = 61$ and $2 \times 61 = 122$.",
        r"Now use the sum and the difference: $6 + 5 = 11$, $6 - 5 = 1$, and $11^2 + 1^2 = 121 + 1 = 122$. It matches.",
        r"Try another pair, $7$ and $4$: $2 \times (49 + 16) = 130$, and $11^2 + 3^2 = 121 + 9 = 130$. It matches again.",
        r"So the pattern is $2(a^2 + b^2) = (a + b)^2 + (a - b)^2$.",
        r"It always works: $(a + b)^2 = a^2 + 2ab + b^2$ and $(a - b)^2 = a^2 - 2ab + b^2$.",
        r"On adding these two, $2ab$ and $-2ab$ cancel, which leaves $2a^2 + 2b^2 = 2(a^2 + b^2)$.",
    ],
    answer=r"Yes, twice the sum of the squares of two numbers is the square of their sum plus the square of their difference, $2(a^2 + b^2) = (a + b)^2 + (a - b)^2$; for example, $2(5^2 + 6^2) = 11^2 + 1^2$.",
)
