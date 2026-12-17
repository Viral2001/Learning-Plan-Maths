S = {}

S["M1.S12.T12.C45"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to check whether $2 \times 2 \times 7 = 28$ divides $840$ exactly, and find the number which multiplies $28$ to give $840$.",
        r"The idea: if the prime factors $2$, $2$ and $7$ all occur inside the prime factorisation of $840$, then $28$ is a factor of $840$.",
        r"Divide $840$ by primes one step at a time: $840 \div 2 = 420$.",
        r"Next, $420 \div 2 = 210$.",
        r"Next, $210 \div 2 = 105$.",
        r"Then $105 \div 3 = 35$.",
        r"Then $35 \div 5 = 7$, and $7$ is a prime. So $840 = 2 \times 2 \times 2 \times 3 \times 5 \times 7$.",
        r"This has at least two $2$s and one $7$. Changing the order of factors does not change the product, so $840 = (2 \times 2 \times 7) \times (2 \times 3 \times 5)$.",
        r"The remaining factors give $2 \times 3 \times 5 = 30$. So $840 = 28 \times 30$.",
        r"Check: $28 \times 30 = 840$.",
    ],
    answer=r"Yes, $28$ is a factor of $840$, and it should be multiplied by $30 = 2 \times 3 \times 5$ to get $840$.",
)

S["M2.S25.T25.C110"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need the smallest number that is a multiple of both $14$ and $35$. This is their lowest common multiple (LCM).",
        r"The idea: a multiple of a number contains all the prime factors of that number. So a common multiple must contain the prime factors of both numbers.",
        r"Write the prime factorisations: $14 = 2 \times 7$ and $35 = 5 \times 7$.",
        r"To contain $14$, the number needs one $2$ and one $7$.",
        r"To contain $35$, it needs one $5$ and one $7$. The $7$ already taken can be used for this too.",
        r"So the smallest such number is $2 \times 5 \times 7 = 70$.",
        r"Nothing can be removed. Without the $2$ we get $5 \times 7 = 35$, which is not a multiple of $14$. Without the $5$ we get $2 \times 7 = 14$, which is not a multiple of $35$.",
        r"Without the $7$ we get $2 \times 5 = 10$, which is a multiple of neither number.",
        r"Check: $70 \div 14 = 5$ and $70 \div 35 = 2$, so $70$ is a multiple of both.",
    ],
    answer=r"The lowest of all the common multiples of $14$ and $35$ is $2 \times 5 \times 7 = 70$.",
)
