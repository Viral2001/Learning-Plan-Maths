S = {}

S["M1.S6.T6.C34"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: Munirathna has a pipe that is $20$ m long. He joins a second pipe to it, and the length of the second pipe is not given. We have to write an expression for the total length.",
        r"The idea: a length that we do not know can be written with a letter-number. So let the length of the other pipe be $k$ metres.",
        r"When two pipes are joined end to end, their lengths add up. So the combined length is the length of the first pipe plus the length of the other pipe.",
        r"Put in the two lengths: the combined length is $(20 + k)$ m.",
        r"We cannot join $20$ and $k$ into one number, because the value of $k$ is not known. So the expression stays as $20 + k$.",
        r"Check with an example: if the other pipe is $5$ m long, then $k = 5$ and the total length is $20 + 5 = 25$ m.",
    ],
    answer=r"The combined length of the pipe is $(20 + k)$ metres.",
)

S["M1.S6.T6.C38"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the mill is off at first. It takes $10$ seconds to start, and then each kg of grain takes $8$ seconds. We have to choose the expression for the total time to grind $y$ kg.",
        r"The machine starts only once, however much grain there is. So the starting time is $10$ seconds.",
        r"Grinding $1$ kg takes $8$ seconds and grinding $2$ kg takes $8 \times 2$ seconds. So grinding $y$ kg takes $8 \times y$ seconds.",
        r"Total time is the starting time plus the grinding time, which is $10 + 8 \times y$ seconds. This is option (d).",
        r"Test with $y = 3$: the machine needs $10$ seconds to start and then $8 + 8 + 8 = 24$ seconds to grind, so $10 + 24 = 34$ seconds. Option (d) gives $10 + 8 \times 3 = 34$.",
        r"Option (a) is wrong: it gives $10 + 8 + 3 = 21$. It counts the grinding time of only $1$ kg and then adds the number of kilograms as if it were seconds.",
        r"Option (b) is wrong: it gives $(10 + 8) \times 3 = 54$, as if the machine had to be started again for every kilogram.",
        r"Option (c) is wrong: it gives $10 \times 8 \times 3 = 240$. The starting time should be added once, not multiplied.",
        r"Option (e) is wrong: it gives $10 \times 3 + 8 = 38$. It takes $10$ seconds for every kilogram and $8$ seconds only once, so the two times are swapped.",
    ],
    answer=r"The correct option is (d): the time taken is $10 + 8 \times y$ seconds, which is $10$ seconds to start and $8$ seconds for each of the $y$ kg.",
)

S["M1.S10.T10.C55"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find the number that the expression $7k$ stands for when the letter-number $k$ is $4$.",
        r"The idea: $7k$ is the short way of writing $7 \times k$. The multiplication sign is left out between a number and a letter.",
        r"Put $4$ in place of $k$, and write the multiplication sign again: $7k = 7 \times 4$.",
        r"Multiply: $7 \times 4 = 28$.",
        r"Be careful: $7k$ does not become $74$ or $7 + 4$. It means $7$ times $k$, that is, $7$ groups of $4$.",
    ],
    answer=r"The value of the expression $7k$ when $k = 4$ is $28$.",
)

S["M3.S27.T27.C216"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a plate of Jowar roti costs ₹$30$ and a plate of pulao costs ₹$20$. In one day $x$ plates of roti and $y$ plates of pulao were ordered. We have to choose the expression for the money earned.",
        r"The idea: the money from one dish is the price of one plate multiplied by the number of plates. Then we add the money from the two dishes.",
        r"Money from Jowar roti is $30 \times x$, that is, ₹$30x$.",
        r"Money from pulao is $20 \times y$, that is, ₹$20y$.",
        r"Total money earned in rupees is $30x + 20y$. This is option (a).",
        r"Test with $2$ plates of roti and $1$ plate of pulao: the money is $30 + 30 + 20 = 80$. Option (a) gives $30 \times 2 + 20 \times 1 = 80$.",
        r"Option (b) is wrong: it gives $(30 + 20) \times (2 + 1) = 150$, because it charges the price of both dishes together for every plate.",
        r"Option (c) is wrong: it gives $20 \times 2 + 30 \times 1 = 70$, because the two prices are swapped.",
        r"Option (d) is wrong: it gives $(30 + 20) \times 2 + 1 = 101$. It charges ₹$50$ for each plate of roti and then adds only the number of pulao plates, not their price.",
        r"Option (e) is wrong: it gives $30 \times 2 - 20 \times 1 = 40$, because the money from pulao is taken away instead of added.",
    ],
    answer=r"Only option (a), $30x + 20y$, describes the total amount in rupees earned that day.",
)

S["M3.S27.T27.C218"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $p$ customers bought only champak, $q$ bought only marigold and $r$ bought both. Every customer got one flag. We have to find the number of flags and choose the matching option.",
        r"The idea: one flag for each customer means that the number of flags is the number of customers.",
        r"Each customer is in exactly one of the three groups. A customer who bought both flowers is still one person, so the $r$ customers are counted only once.",
        r"Add the three groups: the number of flags is $p + q + r$. This is option (a).",
        r"Test with $p = 3$, $q = 4$ and $r = 2$: there are $3 + 4 + 2 = 9$ customers, so $9$ flags were given.",
        r"Option (b) is wrong: it gives $3 + 4 + 2 \times 2 = 11$, because it counts the customers who bought both flowers twice.",
        r"Option (c) is wrong: it gives $2 \times (3 + 4 + 2) = 18$, which means two flags for every customer.",
        r"Options (d) and (e) are wrong: they give $3 + 4 + 2 + 2 = 11$ and $3 + 4 + 2 + 1 = 10$, which adds extra flags that no customer received.",
        r"Option (f) is wrong: it gives $2 \times (3 + 4) = 14$. It gives two flags to each customer who bought one kind and no flag to those who bought both.",
    ],
    answer=r"She gave away $p + q + r$ flags that day, so option (a) is correct.",
)

S["M3.S27.T27.C222"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: in the first week Radha cycles $5$ km every day, and every week the daily distance goes up by $z$ km. We have to find the total distance she cycles in $3$ weeks.",
        r"The idea: a week has $7$ days, so the distance for one week is $7$ times the daily distance of that week.",
        r"The daily distance is $5$ km in week $1$, $5 + z$ km in week $2$ and $5 + z + z = 5 + 2z$ km in week $3$.",
        r"Distance in week $1$: $7 \times 5 = 35$ km.",
        r"Distance in week $2$: $7 \times (5 + z) = 35 + 7z$ km, because $7$ multiplies both terms inside the bracket.",
        r"Distance in week $3$: $7 \times (5 + 2z) = 35 + 14z$ km.",
        r"Add the three weeks: $35 + (35 + 7z) + (35 + 14z)$.",
        r"Add the numbers: $35 + 35 + 35 = 105$.",
        r"Add the like terms with $z$: $7z + 14z = 21z$. So the total is $105 + 21z$ km.",
        r"Check with $z = 1$: the daily distances are $5$, $6$ and $7$ km, so the total is $35 + 42 + 49 = 126$ km. The expression gives $105 + 21 \times 1 = 126$.",
    ],
    answer=r"Radha would have cycled $(105 + 21z)$ km after $3$ weeks.",
)

S["M1.S3.T3.C7"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: Shabnam is $3$ years older than Aftab. We are told Aftab's age and have to say how to get Shabnam's age from it.",
        r"The idea: being $3$ years older means that Shabnam's age is always $3$ more than Aftab's age.",
        r"For example, when Aftab is $10$ years old, Shabnam is $10 + 3 = 13$ years old.",
        r"When Aftab is $18$ years old, Shabnam is $18 + 3 = 21$ years old.",
        r"So the rule is: Shabnam's age is Aftab's age plus $3$.",
        r"Using letter-numbers, let $a$ be Aftab's age and $s$ be Shabnam's age. Then $s = a + 3$.",
    ],
    answer=r"We add $3$ to Aftab's age to get Shabnam's age, that is, $s = a + 3$.",
)

S["M1.S5.T5.C22"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: one coconut costs ₹$35$ and $1$ kg of jaggery costs ₹$60$. We have to find the bill for $8$ coconuts and $9$ kg of jaggery.",
        r"The idea: for each item, multiply the quantity by the price of one. Then add the two costs.",
        r"Cost of $8$ coconuts: $8 \times 35 = 280$, that is, ₹$280$.",
        r"Cost of $9$ kg of jaggery: $9 \times 60 = 540$, that is, ₹$540$.",
        r"Total cost: $280 + 540 = 820$, that is, ₹$820$.",
        r"This is the expression $c \times 35 + j \times 60$, where $c$ is the number of coconuts and $j$ is the number of kg of jaggery, with $c = 8$ and $j = 9$.",
    ],
    answer=r"Ketaki should pay ₹$820$ for $8$ coconuts and $9$ kg of jaggery.",
)

S["M2.S12.T12.C85"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $c$ is the price of one pencil, and the pencils sold on the three days bring in $5c + 3c + 10c$. We have to find this amount when $c$ is ₹$50$.",
        r"The idea: $5c$, $3c$ and $10c$ are like terms, because all of them have the same letter-number $c$. So we can add the numbers in front of $c$.",
        r"Write them together: $5c + 3c + 10c = (5 + 3 + 10)c$.",
        r"Add: $5 + 3 + 10 = 18$, so the expression becomes $18c$.",
        r"Put $50$ in place of $c$: $18 \times 50 = 900$.",
        r"Check day by day: $5 \times 50 = 250$, $3 \times 50 = 150$ and $10 \times 50 = 500$. Their sum is $250 + 150 + 500 = 900$.",
    ],
    answer=r"The total amount earned by the sale of pencils is ₹$900$.",
)

S["M2.S18.T18.C142"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: it is claimed that the simplest form of $3a + 2b$ is $5$. We have to check this claim and correct it if needed.",
        r"The rule: only like terms, which have the same letter-numbers, can be added into one term.",
        r"Here $3a$ has the letter $a$ and $2b$ has the letter $b$, so they are unlike terms.",
        r"What went wrong: the numbers $3$ and $2$ were added and the letter-numbers were simply dropped.",
        r"Test with $a = 1$ and $b = 2$: the expression is $3 \times 1 + 2 \times 2 = 7$, not $5$. So the claim is wrong.",
        r"Correct working: there are no brackets to open and no like terms to add, so $3a + 2b$ is already in its simplest form.",
    ],
    answer=r"The claim is wrong: $3a$ and $2b$ are unlike terms, so the correct simplest form is $3a + 2b$ itself.",
)

S["M2.S18.T18.C144"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: it is claimed that the simplest form of $3b - 2b - b$ is $0$. We have to check whether there is a mistake.",
        r"The idea: all three terms have the letter-number $b$, so they are like terms. Also, $b$ means $1b$.",
        r"Combine the numbers in front of $b$: $3b - 2b - b = (3 - 2 - 1)b$.",
        r"Work out the bracket: $3 - 2 - 1 = 0$.",
        r"So the expression is $0 \times b$, and any number multiplied by $0$ is $0$.",
        r"Check with $b = 5$: $3 \times 5 - 2 \times 5 - 5 = 15 - 10 - 5 = 0$.",
    ],
    answer=r"There is no mistake here: the simplest form of $3b - 2b - b$ is $0$.",
)

S["M2.S18.T18.C146"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: it is claimed that the simplest form of $6(p + 2)$ is $6p + 8$. We have to check this and correct it.",
        r"The rule (distributive property): the number outside a bracket multiplies every term inside the bracket.",
        r"What went wrong: $6$ was multiplied with $p$, but $6$ and $2$ were added to get $8$ instead of being multiplied.",
        r"Open the bracket correctly: $6(p + 2) = 6 \times p + 6 \times 2$.",
        r"Multiply: this gives $6p + 12$. These are unlike terms, so we stop here.",
        r"Check with $p = 1$: $6 \times (1 + 2) = 18$ and $6 \times 1 + 12 = 18$, but the claimed form gives $6 \times 1 + 8 = 14$.",
    ],
    answer=r"The claim is wrong; the correct simplest form of $6(p + 2)$ is $6p + 12$.",
)

S["M2.S18.T18.C148"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: it is claimed that the simplest form of $(4x + 3y) - (3x + 4y)$ is $x + y$. We have to check this and correct it.",
        r"The rule: a minus sign before a bracket changes the sign of every term inside that bracket.",
        r"What went wrong: for the $y$ terms, $3y$ seems to have been taken away from $4y$, but we must take $4y$ away from $3y$.",
        r"Open the brackets correctly: $(4x + 3y) - (3x + 4y) = 4x + 3y - 3x - 4y$.",
        r"Put like terms together: $4x - 3x + 3y - 4y$.",
        r"The $x$ terms give $4x - 3x = x$.",
        r"The $y$ terms give $3y - 4y = -y$. So the simplest form is $x - y$.",
        r"Check with $x = 5$ and $y = 2$: $(20 + 6) - (15 + 8) = 26 - 23 = 3$, and $x - y = 5 - 2 = 3$. The claimed form would give $5 + 2 = 7$.",
    ],
    answer=r"The claim is wrong; the correct simplest form of $(4x + 3y) - (3x + 4y)$ is $x - y$.",
)

S["M2.S18.T18.C150"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: it is claimed that the simplest form of $5 - (2 - 6z)$ is $3 - 6z$. We have to check this and correct it.",
        r"The rule: a minus sign before a bracket changes the sign of every term inside the bracket.",
        r"What went wrong: the sign of $2$ was changed, but the sign of $-6z$ was not changed.",
        r"Open the bracket correctly: $5 - (2 - 6z) = 5 - 2 + 6z$.",
        r"Subtract the numbers: $5 - 2 = 3$. So we get $3 + 6z$.",
        r"Check with $z = 1$: $5 - (2 - 6) = 5 - (-4) = 9$ and $3 + 6 = 9$, but the claimed form gives $3 - 6 = -3$.",
    ],
    answer=r"The claim is wrong; the correct simplest form of $5 - (2 - 6z)$ is $3 + 6z$.",
)

S["M2.S18.T18.C152"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: it is claimed that the simplest form of $2 + (x + 3)$ is $2x - 6$. We have to check this and correct it.",
        r"The rule: when there is a plus sign before a bracket, we remove the bracket and every sign inside stays the same.",
        r"What went wrong: $2$ seems to have been multiplied with the bracket, as if it were $2(x + 3) = 2x + 6$, and then the plus sign was also changed to a minus sign.",
        r"Remove the bracket correctly: $2 + (x + 3) = 2 + x + 3$.",
        r"Add the plain numbers: $2 + 3 = 5$. So the expression is $x + 5$.",
        r"Check with $x = 4$: $2 + (4 + 3) = 9$ and $4 + 5 = 9$, but the claimed form gives $2 \times 4 - 6 = 2$.",
    ],
    answer=r"The claim is wrong; the correct simplest form of $2 + (x + 3)$ is $x + 5$.",
)

S["M2.S18.T18.C154"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: it is claimed that the simplest form of $2y + (3y - 6)$ is $-y + 6$. We have to check this and correct it.",
        r"The rule: a plus sign before a bracket does not change any sign inside the bracket.",
        r"What went wrong: the bracket was opened as if there were a minus sign before it, because $2y - (3y - 6)$ is what gives $-y + 6$.",
        r"Remove the bracket correctly: $2y + (3y - 6) = 2y + 3y - 6$.",
        r"Add the like terms: $2y + 3y = 5y$. So the expression is $5y - 6$.",
        r"Check with $y = 1$: $2 + (3 - 6) = -1$ and $5 - 6 = -1$, but the claimed form gives $-1 + 6 = 5$.",
    ],
    answer=r"The claim is wrong; the correct simplest form of $2y + (3y - 6)$ is $5y - 6$.",
)

S["M2.S18.T18.C156"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: it is claimed that the simplest form of $7p - p + 5q - 2q$ is $7p + 3q$. We have to check this and correct it.",
        r"The idea: add or subtract like terms. Remember that $p$ means $1p$.",
        r"What went wrong: the $q$ terms were combined correctly, but $-p$ was left out, so $7p$ stayed as it was.",
        r"Group the like terms: $(7p - p) + (5q - 2q)$.",
        r"The $p$ terms give $7p - 1p = 6p$.",
        r"The $q$ terms give $5q - 2q = 3q$. So the simplest form is $6p + 3q$.",
        r"Check with $p = 1$ and $q = 1$: $7 - 1 + 5 - 2 = 9$ and $6 + 3 = 9$, but the claimed form gives $7 + 3 = 10$.",
    ],
    answer=r"The claim is wrong; the correct simplest form of $7p - p + 5q - 2q$ is $6p + 3q$.",
)

S["M2.S18.T18.C158"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: it is claimed that the simplest form of $5(2w + 3x + 4w)$ is $10w + 15x + 20w$. We have to check this.",
        r"The rule: in the simplest form, the bracket is opened and all like terms are added.",
        r"Open the bracket by multiplying every term by $5$: $5(2w + 3x + 4w) = 10w + 15x + 20w$.",
        r"What went wrong: the bracket was opened correctly, but the work was stopped too early. $10w$ and $20w$ are like terms and are still not added.",
        r"Add the like terms: $10w + 20w = 30w$. So the simplest form is $30w + 15x$.",
        r"Check in another order: inside the bracket $2w + 4w = 6w$, and then $5(6w + 3x) = 30w + 15x$.",
    ],
    answer=r"The form $10w + 15x + 20w$ is not the simplest one; the correct simplest form is $30w + 15x$.",
)

S["M2.S18.T18.C160"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: it is claimed that the simplest form of $3j + 6k + 9h + 12$ is $3(j + 2k + 3h + 4)$. We have to check this.",
        r"The rule: an expression is in its simplest form when it has no brackets and no like terms that are still to be added.",
        r"In $3j + 6k + 9h + 12$, the terms have the letters $j$, $k$, $h$ and no letter. They are all unlike terms and there is no bracket.",
        r"So the given expression is already in its simplest form.",
        r"What the claim did: it took $3$ outside a bracket. This does not change the value, because $3(j + 2k + 3h + 4) = 3j + 6k + 9h + 12$.",
        r"But the new form has a bracket, so it is not the simplest form. Opening it brings us back to the expression we started with.",
        r"Check with $j = 1$, $k = 1$ and $h = 1$: $3 + 6 + 9 + 12 = 30$ and $3 \times (1 + 2 + 3 + 4) = 30$.",
    ],
    answer=r"The expression $3(j + 2k + 3h + 4)$ has the same value but is not the simplest form; the simplest form is $3j + 6k + 9h + 12$ itself.",
)

S["M2.S18.T18.C162"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: it is claimed that the simplest form of $4(2r + 3s + 5)$ is $-20 - 8r - 12s$. We have to check this and correct it.",
        r"The rule: the number outside the bracket multiplies every term inside. Here it is $+4$, so no sign changes.",
        r"What went wrong: every term was made negative, as if the number outside the bracket were $-4$.",
        r"Multiply each term by $4$: $4 \times 2r = 8r$, $4 \times 3s = 12s$ and $4 \times 5 = 20$.",
        r"Put the terms together: $8r + 12s + 20$. These are unlike terms, so we stop here.",
        r"Check with $r = 1$ and $s = 1$: $4 \times (2 + 3 + 5) = 40$ and $8 + 12 + 20 = 40$, but the claimed form gives $-20 - 8 - 12 = -40$.",
    ],
    answer=r"The claim is wrong; the correct simplest form of $4(2r + 3s + 5)$ is $8r + 12s + 20$.",
)

S["M3.S24.T24.C199"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: five calendar numbers form a plus shape, with $15$ in the centre, $8$ above it, $22$ below it, $14$ on its left and $16$ on its right. We have to add them, compare the sum with $15$ and try another such set.",
        r"Add the five numbers: $8 + 14 + 15 + 16 + 22 = 75$.",
        r"Compare with the centre number: $75 = 5 \times 15$.",
        r"Take another set with $19$ in the centre, in a calendar with endless rows. It has $12$ above, $26$ below, $18$ on the left and $20$ on the right.",
        r"Its sum is $12 + 18 + 19 + 20 + 26 = 95$, and $95 = 5 \times 19$.",
        r"To see why, call the centre number $a$. A week has $7$ days, so the number above is $a - 7$ and the number below is $a + 7$. The neighbours are $a - 1$ and $a + 1$.",
        r"The sum is $(a - 7) + (a - 1) + a + (a + 1) + (a + 7)$.",
        r"The $-7$ cancels the $+7$ and the $-1$ cancels the $+1$. We are left with five times $a$, which is $5a$.",
    ],
    answer=r"The sum is $75$, which is $5$ times the centre number $15$, and in every such plus shape the sum of the five numbers is $5$ times the number in the centre.",
)
