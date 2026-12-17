S = {}

# 1. Thickness after 10 folds
S["M2.S6.T6.C24"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: one sheet has thickness $v$. We fold it $10$ times and have to pick the expression for its new thickness.",
        r"The idea: each fold lays the paper on top of itself, so every fold doubles the thickness. We multiply by $2$ each time, we do not add.",
        r"After $1$ fold the thickness is $v \times 2$, which is $2^1 v$.",
        r"After $2$ folds it is doubled again: $v \times 2 \times 2$, which is $2^2 v$.",
        r"After $3$ folds it is $v \times 2 \times 2 \times 2$, which is $2^3 v$.",
        r"So the exponent of $2$ is always the number of folds. After $10$ folds the thickness is $2^{10} v$, which is option (v).",
        r"Why (i), (ii) and (iii) are wrong: $10v$ adds $v$ ten times instead of doubling, $10 + v$ adds $10$ to the thickness, and $2 \times 10 \times v$ is only $20v$.",
        r"Why (iv) and (vi) are wrong: $2^{10}$ has no $v$, so it only tells how many times the thickness grows, and $10^2 v$ is $100v$, which swaps the base and the exponent.",
        r"Check with a sheet of thickness $v = 0.001 \text{ cm}$: since $2^{10} = 1024$, the folded thickness is $1024 \times 0.001 = 1.024 \text{ cm}$.",
    ],
    answer=r"The correct expression is (v) $2^{10}v$, because the thickness $v$ is doubled at each of the $10$ folds.",
)

# 2. p^4 x p^6
S["M3.S9.T9.C53"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to write $p^4 \times p^6$ as a single power of $p$.",
        r"Meaning of the first power: $p^4 = p \times p \times p \times p$, so $p$ is used $4$ times as a factor.",
        r"Meaning of the second power: $p^6 = p \times p \times p \times p \times p \times p$, so $p$ is used $6$ times as a factor.",
        r"Multiply the two: $p^4 \times p^6 = (p \times p \times p \times p) \times (p \times p \times p \times p \times p \times p)$.",
        r"Count the factors: there are $4 + 6 = 10$ factors, all equal to $p$. So the product is $p^{10}$.",
        r"This is the rule $n^a \times n^b = n^{a+b}$: when the bases are the same, we add the exponents and do not multiply them.",
        r"Check with $p = 2$: $2^4 \times 2^6 = 16 \times 64 = 1024$, and $2^{10} = 1024$.",
    ],
    answer=r"In exponential form, $p^4 \times p^6 = p^{10}$.",
)

# 3. 10^4 / 5^4
S["M3.S11.T11.C77"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to simplify $\frac{10^4}{5^4}$ and write the result as a power.",
        r"The idea: both powers have the same exponent $4$, so each factor $10$ on top can be paired with a factor $5$ below.",
        r"Write out the powers: $\frac{10^4}{5^4} = \frac{10 \times 10 \times 10 \times 10}{5 \times 5 \times 5 \times 5}$.",
        r"Pair the factors: this equals $\frac{10}{5} \times \frac{10}{5} \times \frac{10}{5} \times \frac{10}{5}$.",
        r"Each pair is $10 \div 5 = 2$, so we get $2 \times 2 \times 2 \times 2$.",
        r"In exponential form this is $2^4$, and its value is $2^4 = 16$.",
        r"This matches the rule $\frac{m^a}{n^a} = \left(\frac{m}{n}\right)^a$.",
        r"Check: $10^4 = 10{,}000$ and $5^4 = 625$, and $10{,}000 \div 625 = 16$.",
    ],
    answer=r"In exponential form $\frac{10^4}{5^4} = 2^4$, which is equal to $16$.",
)

# 4. Which numbers are the same
S["M6.S28.T28.C222"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have five numbers, $2^4 \times 3^6$, $6^4 \times 3^2$, $6^{10}$, $18^2 \times 6^2$ and $6^{24}$, and we have to find which of them are equal.",
        r"The idea: write every number using only the prime bases $2$ and $3$. Then equal numbers will have the same exponents.",
        r"The first number, $2^4 \times 3^6$, is already in this form.",
        r"Second number: since $6 = 2 \times 3$, we get $6^4 \times 3^2 = 2^4 \times 3^4 \times 3^2$.",
        r"Add the exponents of $3$: $4 + 2 = 6$. So $6^4 \times 3^2 = 2^4 \times 3^6$.",
        r"Third number: $6^{10} = 2^{10} \times 3^{10}$, which has different exponents.",
        r"Fourth number: $18 = 2 \times 3^2$, so $18^2 = 2^2 \times 3^4$, and $6^2 = 2^2 \times 3^2$.",
        r"Multiply them and add the exponents of equal bases: $18^2 \times 6^2 = 2^4 \times 3^6$.",
        r"Fifth number: $6^{24} = 2^{24} \times 3^{24}$, which again has different exponents.",
        r"Check by value: $2^4 \times 3^6 = 16 \times 729 = 11{,}664$, $6^4 \times 3^2 = 1{,}296 \times 9 = 11{,}664$ and $18^2 \times 6^2 = 324 \times 36 = 11{,}664$.",
    ],
    answer=r"Circle $2^4 \times 3^6$, $6^4 \times 3^2$ and $18^2 \times 6^2$, because all three are the same number, $11{,}664$.",
)

# 5. Lock with 6 letter slots
S["M3.S13.T13.C89"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the lock has $6$ slots and each slot can show any letter from A to Z. We have to count all the possible passwords.",
        r"There are $26$ letters from A to Z, so each slot has $26$ choices.",
        r"The idea: for every choice in one slot, the next slot again has all $26$ choices. So we multiply the number of choices, slot by slot.",
        r"With $2$ slots there are $26 \times 26 = 676$ passwords.",
        r"With $3$ slots there are $676 \times 26 = 17{,}576$ passwords.",
        r"With $4$ slots there are $17{,}576 \times 26 = 4{,}56{,}976$ passwords.",
        r"With $5$ slots there are $4{,}56{,}976 \times 26 = 1{,}18{,}81{,}376$ passwords.",
        r"With $6$ slots there are $1{,}18{,}81{,}376 \times 26 = 30{,}89{,}15{,}776$ passwords.",
        r"In short, $26$ is multiplied by itself $6$ times, so the number is $26^6$.",
        r"Compare: a lock with $5$ slots of digits has only $10^5 = 1{,}00{,}000$ passwords, so Estu is right that the letter lock is safer.",
    ],
    answer=r"Such a lock has $26^6 = 30{,}89{,}15{,}776$ possible passwords.",
)

# 6. 2^100 divided by 2^25
S["M4.S15.T15.C96"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to write $2^{100} \div 2^{25}$ as a single power of $2$.",
        r"The idea: $2^{100}$ is a product of $100$ factors of $2$, and $2^{25}$ is a product of $25$ factors of $2$.",
        r"Write the division as a fraction: $\frac{2^{100}}{2^{25}}$. Each $2$ in the bottom cancels one $2$ in the top.",
        r"All $25$ factors in the bottom get cancelled, so the factors of $2$ left in the top are $100 - 25 = 75$.",
        r"So the quotient is $2^{75}$. This is the rule $n^a \div n^b = n^{a-b}$: we subtract the exponents, we do not divide them.",
        r"Check by multiplying back: $2^{75} \times 2^{25} = 2^{100}$, because $75 + 25 = 100$.",
    ],
    answer=r"In powers of $2$, $2^{100} \div 2^{25} = 2^{75}$.",
)

# 7. Units digit
S["M6.S28.T28.C210"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need only the last digit (units digit) of $2^{224} \div 4^{32}$, not the whole number.",
        r"The idea: write both numbers as powers of the same base. We know that $4 = 2^2$.",
        r"So $4^{32} = (2^2)^{32}$, and the exponents multiply: $2 \times 32 = 64$. This gives $4^{32} = 2^{64}$.",
        r"Now divide and subtract the exponents: $224 - 64 = 160$. So $2^{224} \div 4^{32} = 2^{160}$.",
        r"Look at the first few powers of $2$: $2^1 = 2$, $2^2 = 4$, $2^3 = 8$, $2^4 = 16$, $2^5 = 32$, $2^6 = 64$, $2^7 = 128$, $2^8 = 256$.",
        r"Their units digits are $2, 4, 8, 6$, then $2, 4, 8, 6$ again. The pattern repeats after every $4$ powers, because each new units digit comes from doubling the one before it.",
        r"Divide the exponent by $4$: $160 \div 4 = 40$, with remainder $0$.",
        r"So $2^{160}$ is the last power of the $40$th group of four, and its units digit is the $4$th digit of the pattern, which is $6$.",
    ],
    answer=r"The units digit in the value of $2^{224} \div 4^{32}$ is $6$.",
)

# 8. Is 16384 sixteen times 1024
S["M4.S19.T19.C119"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to check whether $16{,}384$ is $16$ times $1{,}024$.",
        r"The idea: to find how many times one number is of another, we divide them. Subtracting would only tell how much more it is.",
        r"Write the numbers as powers of $4$: $16{,}384 = 4^7$, $1{,}024 = 4^5$ and $16 = 4^2$.",
        r"Divide, keeping the base and subtracting the exponents: $4^7 \div 4^5 = 4^{7-5}$.",
        r"Since $7 - 5 = 2$, the quotient is $4^2 = 16$.",
        r"On the power line this means going from $4^5$ to $4^7$ is $2$ steps, and each step multiplies by $4$.",
        r"Check: $1{,}024 \times 16 = 16{,}384$.",
    ],
    answer=r"Yes, $16{,}384$ is $16$ times $1{,}024$, because $4^7 \div 4^5 = 4^2 = 16$.",
)

# 9. Mark the Earth on the number line
S["M5.S21.T21.C139"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the line shows the distance from the Sun to Saturn, $1.4335 \times 10^{12} \text{ m}$. We have to mark the Earth, which is $1.496 \times 10^{11} \text{ m}$ from the Sun.",
        r"The idea: find what part of the whole line the Earth's distance is. For this, write both distances with the same power of $10$.",
        r"Sun to Saturn: $1.4335 \times 10^{12} = 14.335 \times 10^{11} \text{ m}$.",
        r"Cut the line from the Sun to Saturn into $10$ equal parts by drawing $9$ small marks.",
        r"One part stands for $14.335 \times 10^{11} \div 10 = 1.4335 \times 10^{11} \text{ m}$.",
        r"The Earth's distance, $1.496 \times 10^{11} \text{ m}$, is just a little more than one such part.",
        r"The extra length is $1.496 \times 10^{11} - 1.4335 \times 10^{11} = 0.0625 \times 10^{11} \text{ m}$, which is very small compared with one part.",
        r"So mark the Earth at the first small mark after the Sun, only very slightly towards Saturn.",
        r"Check: $14.335 \div 1.496 \approx 9.6$, so Saturn is nearly $10$ times as far from the Sun as the Earth is.",
    ],
    answer=r"Mark the Earth about one-tenth of the way from the Sun to Saturn, very close to the Sun, so the order on the line is Sun, Earth, Saturn.",
)

# 10. Bottles after 40 days
S["M6.S28.T28.C212"] = dict(
    status="updated",
    note="Interpretation: the 40 containers brought in over the 40 days are counted (200 bottles, matching the old answer and the book key). Counting an extra container present before day 1 would give 205.",
    steps=[
        r"Understand the question: one container holds $5$ bottles, and one new container is brought in every day. We have to count the bottles brought in over $40$ days.",
        r"The idea: the same number of bottles, $5$, is added each day. Adding the same number again and again is multiplication.",
        r"After $1$ day there are $1 \times 5 = 5$ bottles.",
        r"After $2$ days there are $2 \times 5 = 10$ bottles.",
        r"After $3$ days there are $3 \times 5 = 15$ bottles.",
        r"So in $40$ days, $40$ containers are brought in, with $40 \times 5 = 200$ bottles. (If the container already there is counted too, the total is $205$.)",
        r"Using a power of $10$: $200 = 2 \times 100 = 2 \times 10^2$.",
        r"Note that this is not $5^{40}$: the bottles are added day by day, they are not multiplied by $5$ each day.",
    ],
    answer=r"After $40$ days there would be $200 = 2 \times 10^2$ bottles.",
)

# 11. Date 1 billion seconds ago
S["M6.S28.T28.C236"] = dict(
    status="updated",
    note="The date depends on the day the question is asked, so the solution works one example (noon, 1 January 2026).",
    steps=[
        r"Understand the question: $1$ arab is the same as $1$ billion, which is $10^9$. We have to go back $10^9$ seconds from the present moment.",
        r"The date depends on the day we start from. So we work it out from one starting moment: $12$ noon on $1$ January $2026$.",
        r"Seconds in one day: $24 \times 60 \times 60 = 86{,}400$.",
        r"Number of full days in $10^9$ seconds: divide $10^9$ by $86{,}400$. The quotient is $11{,}574$.",
        r"Seconds left over: $10^9 - 11{,}574 \times 86{,}400 = 6{,}400$, which is $1$ hour, $46$ minutes and $40$ seconds.",
        r"In years this is about $11{,}574 \div 365 \approx 31.7$ years.",
        r"Go back $31$ whole years from $1$ January $2026$ to $1$ January $1995$. These years have $8$ leap days, so they contain $31 \times 365 + 8 = 11{,}323$ days.",
        r"Days still to go back: $11{,}574 - 11{,}323 = 251$.",
        r"Going back through $1994$, the months from December to May have $31 + 30 + 31 + 30 + 31 + 31 + 30 + 31 = 245$ days, which takes us to $1$ May $1994$.",
        r"There are $251 - 245 = 6$ days left. Going back $6$ days from $1$ May gives $25$ April $1994$.",
        r"Finally go back the extra $1$ hour, $46$ minutes and $40$ seconds from $12$ noon. This gives $10$:$13$:$20$ in the morning.",
    ],
    answer=r"A billion seconds is about $11{,}574$ days, or $31.7$ years; for example, counting back from noon on $1$ January $2026$ we reach $25$ April $1994$, and the same method works from any other day.",
)

# 12. First part of the number names
S["M6.S27.T27.C208"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find what the beginnings mi, bi, tri, quad and so on tell us about the size of each number.",
        r"The idea: each name is $1000$ times the one before it, so compare every number with a thousand, $1000 = 10^3$.",
        r"A million is $10^6 = 1000 \times 1000$: one more thousand is multiplied to $1000$, so mi stands for $1$.",
        r"A billion is $10^9 = 1000 \times 1000^2$: two thousands are multiplied to $1000$, and bi means $2$.",
        r"A trillion is $10^{12} = 1000 \times 1000^3$, and tri means $3$.",
        r"In the same way quadrillion, quintillion, sextillion and septillion go with $4$, $5$, $6$ and $7$.",
        r"Octillion, nonillion and decillion go with $8$, $9$ and $10$.",
        r"So if the first part of the name stands for the number $n$, the value is $1000 \times 1000^n = 10^{3 + 3 \times n}$.",
        r"Check with decillion: $n = 10$, and $3 + 3 \times 10 = 33$, so a decillion is $10^{33}$.",
    ],
    answer=r"The first part of each name stands for a counting number ($1$ for million, $2$ for billion, $3$ for trillion and so on), which tells how many times $1000$ is multiplied to $1000$.",
)

# 13. Thickness after 30 folds
S["M1.S2.T2.C5"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we imagine folding a sheet $30$ times and estimate how thick it becomes. We take a thin sheet of thickness $0.001 \text{ cm}$.",
        r"A quick guess might be a few centimetres or a few metres. Let us check it by calculating.",
        r"The idea: every fold doubles the thickness. So $10$ folds make it $2^{10} = 1{,}024$ times as thick.",
        r"After $10$ folds: $0.001 \times 1{,}024 = 1.024 \text{ cm}$.",
        r"After $20$ folds, multiply by $1{,}024$ again: $1.024 \times 1{,}024 = 1{,}048.576 \text{ cm}$, which is about $10.49 \text{ m}$.",
        r"After $30$ folds, multiply by $1{,}024$ once more: $1{,}048.576 \times 1{,}024 = 10{,}73{,}741.824 \text{ cm}$.",
        r"Change to metres by dividing by $100$: $10{,}73{,}741.824 \div 100 = 10{,}737.41824 \text{ m}$.",
        r"Change to kilometres by dividing by $1{,}000$: $10{,}737.41824 \div 1{,}000 \approx 10.7 \text{ km}$.",
        r"This is about the height at which aeroplanes fly, so doubling grows much faster than we expect.",
    ],
    answer=r"After $30$ folds the paper would be about $10.7 \text{ km}$ thick.",
)

# 14. (-2)^4
S["M2.S6.T6.C30"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to check by calculation whether $(-2)^4$ equals $16$.",
        r"The brackets show that the base is $-2$, so $(-2)^4 = (-2) \times (-2) \times (-2) \times (-2)$.",
        r"Multiply the first two factors. Negative times negative is positive: $(-2) \times (-2) = 4$.",
        r"Multiply by the third factor. Positive times negative is negative: $4 \times (-2) = -8$.",
        r"Multiply by the fourth factor. Negative times negative is positive: $(-8) \times (-2) = 16$.",
        r"The $4$ negative factors make two pairs, and each pair gives a positive product, so the result is positive.",
        r"Do not confuse it with $-2^4$, which has no brackets: it means $-(2 \times 2 \times 2 \times 2)$ and equals $-16$.",
    ],
    answer=r"Yes, $(-2)^4 = 16$ is true, because a negative number raised to an even power is positive.",
)

# 15. Lotuses: full and half pond
S["M3.S11.T11.C67"] = dict(
    status="updated",
    note="Interpretation: the pond starts with 1 lotus, which gives the usual 2^30 and 2^29. The pond story is on the Q1 card, not repeated on this one, so the solution states it.",
    steps=[
        r"Understand the question: the number of lotuses in the pond doubles every day, and the pond is completely covered after $30$ days. We start with $1$ lotus.",
        r"After $1$ day there are $2 = 2^1$ lotuses.",
        r"After $2$ days there are $2 \times 2 = 2^2$ lotuses.",
        r"After $3$ days there are $2 \times 2 \times 2 = 2^3$ lotuses. So the exponent is the same as the number of days.",
        r"(i) The pond is fully covered after $30$ days, so the number of lotuses then is $2^{30}$.",
        r"(ii) A half covered pond has half as many lotuses: $2^{30} \div 2 = 2^{30-1} = 2^{29}$.",
        r"This happens on the $29$th day, just one day before the pond is full, because one more doubling fills the other half.",
    ],
    answer=r"(i) The fully covered pond had $2^{30}$ lotuses, and (ii) the half covered pond had $2^{29}$ lotuses.",
)

# 16. Lotuses: order of the ponds changed
S["M3.S11.T11.C71"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: there is a doubling pond and a tripling pond. Damayanti first kept $1$ lotus in the doubling pond for $4$ days and then moved all the lotuses to the tripling pond for $4$ days.",
        r"Now she changes the order: the tripling pond comes first for $4$ days, and the doubling pond comes next for $4$ days.",
        r"In the tripling pond, $1$ lotus becomes $1 \times 3 \times 3 \times 3 \times 3 = 3^4 = 81$ lotuses in $4$ days.",
        r"She moves these $81$ lotuses to the doubling pond. In $4$ days they double $4$ times: $81 \times 2 \times 2 \times 2 \times 2 = 3^4 \times 2^4$.",
        r"Calculate: $3^4 \times 2^4 = 81 \times 16 = 1296$.",
        r"In the first order the number was $2^4 \times 3^4 = 16 \times 81 = 1296$. It is the same, because changing the order of multiplication does not change the product.",
        r"Pairing each $3$ with a $2$ gives $(3 \times 2) \times (3 \times 2) \times (3 \times 2) \times (3 \times 2) = 6^4$.",
    ],
    answer=r"There would still be $3^4 \times 2^4 = 6^4 = 1296$ lotuses, the same number as before.",
)

# 17. Roxie's outfits
S["M3.S13.T13.C85"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: Roxie has $7$ dresses, $2$ hats and $3$ pairs of shoes. One way of dressing up uses $1$ dress, $1$ hat and $1$ pair of shoes.",
        r"Draw a diagram for one dress: draw $2$ lines from the dress to the $2$ hats, and from each hat draw $3$ lines to the $3$ pairs of shoes.",
        r"With one dress and the first hat there are $3$ choices of shoes, and with the second hat there are $3$ more.",
        r"So one dress can be worn in $2 \times 3 = 6$ ways.",
        r"Each of the $7$ dresses gives the same $6$ ways, so the total is $7 \times 6 = 42$.",
        r"In one line this is $7 \times 2 \times 3 = 42$. We multiply and do not add, because every dress can go with every hat and every pair of shoes.",
    ],
    answer=r"Roxie can dress up in $7 \times 2 \times 3 = 42$ different ways.",
)

# 18. Why n cannot be 0
S["M4.S15.T15.C98"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the rule is $n^a \div n^b = n^{a-b}$, where $a$ and $b$ are counting numbers with $a > b$. We have to explain why $n = 0$ is not allowed.",
        r"If $n = 0$, then $0^a$ is a product of zeros, so it is $0$. In the same way $0^b$ is also $0$.",
        r"So the left side of the rule would become $0 \div 0$.",
        r"Dividing means asking which number, multiplied by the divisor, gives the number being divided. Here we need a number which gives $0$ when multiplied by $0$.",
        r"Every number does this, for example $1 \times 0 = 0$ and $5 \times 0 = 0$. So there is no single answer, and we say $0 \div 0$ is not defined.",
        r"For example, with $a = 5$ and $b = 3$ the left side $0^5 \div 0^3$ has no value, so the rule cannot be used.",
    ],
    answer=r"$n$ cannot be $0$, because the left side of the rule would then be $0 \div 0$, which is not defined.",
)

# 19. Integer exponents
S["M4.S17.T17.C110"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to check whether the three rules still work when $a$ and $b$ are any integers, that is positive numbers, zero or negative numbers.",
        r"Recall the meanings, for $n \neq 0$: $n^0 = 1$ and $n^{-a} = \frac{1}{n^a}$.",
        r"Test the product rule with $a = 3$ and $b = -5$: $2^3 \times 2^{-5} = 8 \times \frac{1}{32} = \frac{1}{4}$.",
        r"The rule gives $2^{3+(-5)} = 2^{-2} = \frac{1}{4}$, which is the same.",
        r"Test the power of a power rule with $a = -2$ and $b = 3$: $(2^{-2})^3 = \left(\frac{1}{4}\right)^3 = \frac{1}{64}$.",
        r"Change the order: $(2^3)^{-2} = 8^{-2} = \frac{1}{64}$. The rule gives $2^{-6} = \frac{1}{64}$, so all three agree.",
        r"Test the division rule with $a = -3$ and $b = -5$: $2^{-3} \div 2^{-5} = \frac{1}{8} \div \frac{1}{32} = 4$.",
        r"The rule gives $2^{-3-(-5)} = 2^2 = 4$, which is the same.",
        r"The reason is that a negative exponent only means dividing by the base that many times, so we can still count and cancel equal factors.",
    ],
    answer=r"Yes, $a$ and $b$ can be any integers and all three general forms still hold true, as long as $n$ is not $0$.",
)

# 20. How many times larger
S["M4.S19.T19.C121"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find how many times $4^{-2}$ goes into $4^2$.",
        r"The idea: how many times larger is found by dividing the larger number by the smaller one.",
        r"Divide, keeping the base and subtracting the exponents: $4^2 \div 4^{-2} = 4^{2-(-2)}$.",
        r"Subtracting a negative number means adding: $2 - (-2) = 4$. So the quotient is $4^4$.",
        r"Calculate: $4^4 = 4 \times 4 \times 4 \times 4 = 256$.",
        r"Check with values: $4^2 = 16$ and $4^{-2} = \frac{1}{16}$, and $16 \div \frac{1}{16} = 16 \times 16 = 256$.",
    ],
    answer=r"$4^2$ is $4^4 = 256$ times larger than $4^{-2}$.",
)

# 21. Smallest of three distances
S["M5.S21.T21.C137"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the distances are Sun to Saturn $1.4335 \times 10^{12} \text{ m}$, Saturn to Uranus $1.439 \times 10^{12} \text{ m}$ and Sun to Earth $1.496 \times 10^{11} \text{ m}$. We have to find the smallest.",
        r"The idea: in standard form, first compare the powers of $10$. Only when the powers are equal do we compare the numbers in front.",
        r"The exponents are $12$, $12$ and $11$. The distance with $10^{11}$ has the smallest power of $10$.",
        r"To see this with one common power, write Sun to Earth as $1.496 \times 10^{11} = 0.1496 \times 10^{12} \text{ m}$.",
        r"Now compare the numbers in front: $0.1496 < 1.4335 < 1.439$.",
        r"So the Sun to Earth distance is the smallest, although its front number $1.496$ looks the biggest.",
    ],
    answer=r"The smallest of the three is the distance between the Sun and the Earth, $1.496 \times 10^{11} \text{ m}$.",
)

# 22. Ladder to the Moon
S["M6.S23.T23.C170"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to estimate how many steps a ladder from the Earth to the Moon would have, and in which size of number the count falls.",
        r"The distance from the Earth to the Moon is about $3{,}84{,}400 \text{ km}$. We assume a gap of $20 \text{ cm}$ between one step and the next.",
        r"The idea: the number of steps is the total length divided by the gap, with both lengths in the same unit.",
        r"Since $1 \text{ km} = 1000 \text{ m}$ and $1 \text{ m} = 100 \text{ cm}$, we have $1 \text{ km} = 1{,}00{,}000 \text{ cm}$.",
        r"Distance in centimetres: $3{,}84{,}400 \times 1{,}00{,}000 = 38{,}44{,}00{,}00{,}000 \text{ cm}$.",
        r"Number of steps: $38{,}44{,}00{,}00{,}000 \div 20 = 1{,}92{,}20{,}00{,}000$.",
        r"We read this as $192$ crore $20$ lakh, which is also $1$ billion $922$ million. So the count is in crores, more than $100$ crore.",
        r"Each step adds the same $20 \text{ cm}$ to the height, so this is called linear growth.",
    ],
    answer=r"The number of steps would be in crores: about $1{,}92{,}20{,}00{,}000$ steps ($192$ crore $20$ lakh) with a gap of $20 \text{ cm}$.",
)

# 23. A million seconds
S["M6.S25.T25.C195"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to change $1$ million seconds, which is $10^6 = 10{,}00{,}000$ seconds, into an age.",
        r"A million seconds is much less than a year, so we find it in days.",
        r"Seconds in one day: $24 \times 60 \times 60 = 86{,}400$.",
        r"Number of days: $10{,}00{,}000 \div 86{,}400 \approx 11.57$.",
        r"In full detail: $11$ days are $11 \times 86{,}400 = 9{,}50{,}400$ seconds, and $10{,}00{,}000 - 9{,}50{,}400 = 49{,}600$ seconds remain.",
        r"These $49{,}600$ seconds are $13$ hours, $46$ minutes and $40$ seconds, which is a little more than half a day.",
        r"So the age is about $11$ and a half days, which we round to about $12$ days.",
    ],
    answer=r"If you have lived for a million seconds, you are only about $12$ days old (about $11.6$ days).",
)

# 24. Sheep and goats
S["M6.S28.T28.C232"] = dict(
    status="updated",
    note="MEDIA: the answer video says 10^10 is ten times too large; it is 5 times the total (10 times one population). The book key lists only (vi); (v) is equally correct.",
    steps=[
        r"Understand the question: there are about $10^9$ sheep and about $10^9$ goats. The total is found by adding the two numbers.",
        r"So the total is $10^9 + 10^9$, which is option (vi).",
        r"Two equal numbers added together make twice that number: $10^9 + 10^9 = 2 \times 10^9$, which is option (v). So (v) and (vi) are the same number.",
        r"Why (i) is wrong: $20^9 = 2^9 \times 10^9 = 512 \times 10^9$, which is far more than twice $10^9$.",
        r"Why (ii) and (iii) are wrong: $10^{11}$ is $100$ times $10^9$, and $10^{10}$ is $10$ times $10^9$. We need only $2$ times.",
        r"Why (iv) is wrong: $10^{18} = 10^9 \times 10^9$, which multiplies the two populations instead of adding them.",
        r"In words, $2 \times 10^9 = 2{,}00{,}00{,}00{,}000$, that is $200$ crore or $2$ billion.",
    ],
    answer=r"Options (v) $2 \times 10^9$ and (vi) $10^9 + 10^9$ are both correct, so there are about $2$ billion sheep and goats in all.",
)

# 25. Tremendous in Ten, Round 1
S["M6.S30.T30.C239"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: Roxie wrote $1{,}00{,}00{,}00{,}00{,}00{,}000$ and Estu wrote $9{,}99{,}999 \times 9{,}99{,}999$. We have to explain why Roxie's number is greater, without doing the long multiplication.",
        r"Count the zeros in Roxie's number: it is $1$ followed by $13$ zeros, so it is $10^{13}$.",
        r"Estu's factor $9{,}99{,}999$ is $1$ less than $10{,}00{,}000 = 10^6$. So $9{,}99{,}999 < 10^6$.",
        r"Both of Estu's factors are less than $10^6$, so $9{,}99{,}999 \times 9{,}99{,}999 < 10^6 \times 10^6$.",
        r"Adding the exponents, $10^6 \times 10^6 = 10^{12}$. So Estu's number is less than $10^{12}$.",
        r"Also $10^{13} = 10 \times 10^{12}$, so $10^{12} < 10^{13}$. This shows that Roxie's number is even more than $10$ times Estu's number.",
        r"Check: $9{,}99{,}999 \times 9{,}99{,}999 = 9{,}99{,}99{,}80{,}00{,}001$, which has only $12$ digits, while Roxie's number has $14$ digits.",
    ],
    answer=r"Roxie's number is greater, because it is $10^{13}$, while Estu's number is less than $(10^6)^2 = 10^{12}$.",
)
