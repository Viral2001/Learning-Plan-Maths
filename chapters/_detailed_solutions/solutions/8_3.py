# Class 8 Chapter 3, A Story of Numbers
S = {}

S["M2.S14.T14.C81"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: our base-$5$ system has the landmark numbers $1$, $5$, $25$, $125$, $625$ and $3125$, shown by a triangle, a square, a hexagon, a circle, a wavy line and an arrow. We have to find whether some number cannot be written with such shapes.",
        r"The idea: to write a number, we take the biggest landmark number that fits, draw its shape and subtract it. We repeat this with what is left until nothing remains.",
        r"For example, $143 = 125 + 5 + 5 + 5 + 1 + 1 + 1$, so it is written as one circle, three squares and three triangles.",
        r"This works for every counting number. For a very big number, we can repeat a shape or create a new shape for the next landmark number, such as $3125 \times 5 = 15{,}625$.",
        r"Now think of zero, the number of objects in an empty collection. There is no landmark number to take, so there is no shape to draw.",
        r"Our system has no symbol that stands for nothing, so $0$ cannot be written in it.",
        r"In the same way, this system was made only for counting whole objects, so it also has no way to write fractions such as $\frac{1}{2}$ or negative numbers such as $-3$.",
    ],
    answer=r"Yes, zero ($0$) cannot be represented in this base-$5$ system because it has no symbol for nothing, although every counting number $1, 2, 3, \ldots$ can be written.",
)

S["M2.S19.T19.C119"] = dict(
    status="updated",
    note="The plan's answer 'No' holds as long as a next symbol exists. The listed symbols stop at 10^7, so from 10^8 upwards the sun symbol would repeat unless a new symbol is made; one step says this.",
    steps=[
        r"Understand the question: in the Egyptian system the landmark numbers are $1$, $10$, $100$, $1000$ and so on, each with its own symbol. We have to find whether one symbol can ever appear $10$ or more times in a numeral.",
        r"The rule for writing a number: we take as many of the biggest landmark number as possible, then as many of the next smaller one, and so on down to $1$.",
        r"Each landmark number is $10$ times the one before it. So $10 \times 1 = 10$, $10 \times 10 = 100$, $10 \times 100 = 1000$.",
        r"Suppose a symbol appeared $10$ times. Those $10$ symbols together are exactly equal to one symbol of the next landmark number.",
        r"For example, ten coils of rope (ten hundreds) are replaced by one lotus flower, which stands for $1000$.",
        r"So after replacing every group of $10$, each symbol is left at most $9$ times. For example, $324$ uses $3$ coils, $2$ heel bones and $4$ strokes.",
        r"The only limit: the biggest symbol given is the one for $10^7$. To write $10^8 = 10 \times 10^7$ or more, the Egyptians would need a new symbol, or else that biggest symbol would have to be repeated $10$ or more times.",
    ],
    answer=r"No, as long as there is a symbol for the next landmark number, because $10$ copies of any symbol are always replaced by one symbol of the next landmark number, which is $10$ times as big.",
)

S["M2.S18.T18.C115"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the counting board has lines for $1$, $10$, $100$ and $1000$. The number $2907$ is on the left side and $43$ is on the right side. We have to use the counters to find $2907 + 43$.",
        r"The rule of the board: a counter on a line is worth the value of that line, and a counter in the space just above a line is worth $5$ times that value.",
        r"Left side: $2 \times 1000 + 500 + 4 \times 100 + 5 + 2 = 2907$. Right side: $4 \times 10 + 3 = 43$.",
        r"The idea: to add, we bring together the counters of the same line from both sides, because they have the same value.",
        r"Ones: the counter above the ones line is worth $5$, and there are $2 + 3$ counters on the line. So we have $5 + 2 + 3 = 10$ ones.",
        r"Ten ones make one ten. So we remove all the ones and put $1$ counter on the tens line.",
        r"Tens: now there are $4 + 1 = 5$ tens. Five counters on a line can be replaced by $1$ counter in the space just above it, which is worth $5 \times 10 = 50$.",
        r"Hundreds: the counter above the hundreds line and the $4$ counters on it give $500 + 400 = 900$. Nothing is added to them.",
        r"Thousands: the $2$ counters stay, giving $2000$.",
        r"Read the board: $2000 + 900 + 50 = 2950$.",
        r"Check: $2907 + 43 = 2950$, which matches.",
    ],
    answer=r"Bring together the counters on each line and exchange $10$ ones for one ten and $5$ tens for one counter above the tens line; the board then shows $2907 + 43 = 2950$.",
)

S["M1.S6.T6.C32"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the Gumulgal words are urapon for $1$, ukasar for $2$, then ukasar-urapon, ukasar-ukasar, ukasar-ukasar-urapon and ukasar-ukasar-ukasar for $3$ to $6$. We have to see how the names are built.",
        r"The idea: only two basic words are used, urapon for $1$ and ukasar for $2$. All the other names are made by joining these words and adding their values.",
        r"For $3$: ukasar-urapon means $2 + 1 = 3$.",
        r"For $4$: ukasar-ukasar means $2 + 2 = 4$.",
        r"For $5$: ukasar-ukasar-urapon means $2 + 2 + 1 = 5$.",
        r"For $6$: ukasar-ukasar-ukasar means $2 + 2 + 2 = 6$.",
        r"The pattern: the number is counted in groups of $2$. We say ukasar once for every group of $2$, and add urapon at the end if $1$ is left over. So odd numbers end in urapon and even numbers do not.",
    ],
    answer=r"The names are formed by counting in $2$s: ukasar (two) is repeated once for every pair, and urapon (one) is added at the end when one object is left over.",
)

S["M1.S6.T6.C36"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: this is an activity. We look at a group of objects very quickly and find the largest size whose number we know at once, without counting one by one.",
        r"Test with small groups: $1$ dog, $2$ hens, $3$ pyramids or $4$ dolls can usually be recognised at a single glance.",
        r"Test with bigger groups: for example, with $9$ pencils lying together, one glance is usually not enough. We either count them one by one or break them into smaller groups.",
        r"For example, $7$ objects may be seen as a group of $4$ and a group of $3$, and then added: $4 + 3 = 7$.",
        r"So for most people the limit of seeing at a glance is about $4$ objects. A group of $5$ or more is hard to know without counting.",
        r"This limit is one reason why tally marks are bundled in groups of $5$: the bundles are much easier to read than a long row of single marks.",
        r"Your own limit may be a little different, especially if the objects are arranged in a familiar pattern like the dots on a die.",
    ],
    answer=r"Usually we can see the number at once for groups of up to $4$ objects, while groups of $5$ or more need to be counted or split into smaller groups.",
)

S["M1.S6.T6.C38"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: some systems count only in groups of one fixed size, such as $2$s or $5$s. We have to find what becomes difficult in such a system.",
        r"Such a system is better than tally marks, because one word or symbol stands for a whole group instead of a single object.",
        r"But there is no bigger symbol for a group of groups. So for a large number, the symbol for the group has to be repeated again and again.",
        r"For example, take $1345$ in a system that counts only by $5$s: $1345 \div 5 = 269$.",
        r"So we would have to write the symbol for $5$ a total of $269$ times. This takes a long time and a lot of space.",
        r"It is also hard to read: we would have to count the $269$ symbols to know the number, and it is easy to miss one.",
        r"Comparing, adding or multiplying two such long numerals would also be slow and full of mistakes.",
        r"The way out is to use several group sizes, each with its own symbol, such as the Roman symbols for $1$, $5$, $10$, $50$ and $100$.",
    ],
    answer=r"With only one group size, large numbers need the same symbol repeated very many times (for example $269$ times for $1345$ when counting by $5$s), so they are long to write, hard to read and hard to calculate with.",
)

S["M2.S17.T17.C95"] = dict(
    status="updated",
    note="The plan's answer is right; the Excel reference answer leaves out the three squares.",
    steps=[
        r"Understand the question: in our base-$5$ system a triangle is $1$, a square is $5$, a hexagon is $25$ and a circle is $125$. We have to add two numerals written with these shapes.",
        r"The first numeral has $1$ circle, $2$ hexagons, $1$ square and $2$ triangles. The second has $3$ circles, $1$ hexagon, $2$ squares and $2$ triangles.",
        r"The idea: we collect the same shapes together. Whenever there are $5$ of one shape, we exchange them for $1$ of the next shape, because each landmark number is $5$ times the one before.",
        r"Triangles: $2 + 2 = 4$. This is less than $5$, so nothing is exchanged.",
        r"Squares: $1 + 2 = 3$. This is less than $5$.",
        r"Hexagons: $2 + 1 = 3$. This is less than $5$.",
        r"Circles: $1 + 3 = 4$. This is also less than $5$.",
        r"Check by value: the first numeral is $125 + 50 + 5 + 2 = 182$ and the second is $375 + 25 + 10 + 2 = 412$, so the total is $182 + 412 = 594$.",
        r"The value of our sum is $4 \times 125 + 3 \times 25 + 3 \times 5 + 4 \times 1 = 594$, which matches.",
    ],
    answer=r"The sum is $4$ circles, $3$ hexagons, $3$ squares and $4$ triangles, which stands for the number $594$.",
)

S["M2.S18.T18.C101"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to multiply four Egyptian landmark numbers by the coil of rope, which stands for $100 = 10^2$.",
        r"The values of the symbols are: heel bone $10$, coil of rope $10^2$, lotus flower $10^3$, bent finger $10^4$, tadpole $10^5$ and kneeling man $10^6$.",
        r"The idea: every landmark number is a power of $10$. Multiplying by $100 = 10 \times 10$ multiplies by $10$ two times, so the answer is two landmark numbers higher.",
        r"(i) Heel bone times coil: $10 \times 100 = 1000 = 10^3$, which is the lotus flower.",
        r"(ii) Coil times coil: $100 \times 100 = 10{,}000 = 10^4$, which is the bent finger.",
        r"(iii) Lotus flower times coil: $10^3 \times 10^2 = 10^5$, which is the tadpole.",
        r"(iv) Bent finger times coil: $10^4 \times 10^2 = 10^6$, which is the kneeling man.",
    ],
    answer=r"Multiplying a landmark number by $100$ gives the landmark number two places higher, so the products are (i) $10^3$, (ii) $10^4$, (iii) $10^5$ and (iv) $10^6$.",
)

S["M2.S18.T18.C103"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to multiply four pairs of Egyptian landmark numbers.",
        r"The values of the symbols are: heel bone $10$, coil of rope $10^2$, lotus flower $10^3$, bent finger $10^4$, tadpole $10^5$, kneeling man $10^6$ and sun $10^7$.",
        r"The idea: all of these are powers of $10$. When we multiply powers of $10$, we add the powers, because we are counting how many $10$s are multiplied in all.",
        r"(i) Heel bone times tadpole: $10^1 \times 10^5 = 10^6$, since $1 + 5 = 6$. This is the kneeling man.",
        r"(ii) Coil times lotus flower: $10^2 \times 10^3 = 10^5$, since $2 + 3 = 5$. This is the tadpole.",
        r"(iii) Lotus flower times lotus flower: $10^3 \times 10^3 = 10^6$, since $3 + 3 = 6$. This is the kneeling man.",
        r"(iv) Bent finger times kneeling man: $10^4 \times 10^6 = 10^{10}$, since $4 + 6 = 10$.",
        r"The biggest symbol in the list stands for $10^7$, so there is no Egyptian symbol for $10^{10}$. We write this answer as a power of $10$.",
    ],
    answer=r"The products are (i) $10^6$, (ii) $10^5$, (iii) $10^6$ and (iv) $10^{10}$, and the last one has no symbol in the Egyptian system.",
)

S["M2.S18.T18.C105"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: in the Egyptian system, a landmark number times a landmark number is again a landmark number. We have to check whether this is also true in our base-$5$ system.",
        r"The landmark numbers of the base-$5$ system are the powers of $5$: $1$, $5$, $5^2 = 25$, $5^3 = 125$, $5^4 = 625$ and so on.",
        r"Try an example: square times hexagon is $5 \times 25 = 125$, which is the circle, a landmark number.",
        r"Try another: hexagon times hexagon is $25 \times 25 = 625$, which is the wavy line, also a landmark number.",
        r"The reason: a power of $5$ is only $5$s multiplied together. So $5^2 \times 5^3$ has $2 + 3 = 5$ fives, which gives $5^5 = 3125$.",
        r"In general $5^a \times 5^b = 5^{a+b}$, and this is again a power of $5$.",
    ],
    answer=r"Yes, the property holds in the base-$5$ system, because the product of two powers of $5$ is again a power of $5$, for example $5 \times 25 = 125$.",
)

S["M2.S18.T18.C107"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to decide whether the product of two landmark numbers is a landmark number in every number system that has a base.",
        r"In a base-$n$ system, the landmark numbers are the powers of $n$: $1$, $n$, $n^2$, $n^3$ and so on.",
        r"Take any two of them, $n^a$ and $n^b$. The first is $n$ multiplied $a$ times and the second is $n$ multiplied $b$ times.",
        r"Their product is $n$ multiplied $a + b$ times, so $n^a \times n^b = n^{a+b}$. This is again a power of $n$, so it is a landmark number.",
        r"Example in base $7$: $7 \times 49 = 343$, and $343 = 7^3$ is a landmark number.",
        r"This need not happen in a system without a base. In the Roman system $5 \times 50 = 250$, and $250$ has no single symbol.",
    ],
    answer=r"Yes, it holds for every number system with a base $n$, because $n^a \times n^b = n^{a+b}$, which is again a landmark number.",
)

S["M2.S18.T18.C109"] = dict(
    status="corrected",
    note="Old answer 'We get the next landmark number' is true only when the number is itself a landmark number; for a general number every symbol moves to the next landmark symbol.",
    steps=[
        r"Understand the question: we have to say what happens to any Egyptian numeral when the number is multiplied by the heel bone, which is $10$.",
        r"First take one landmark number. For example, $10 \times 10 = 100$ and $100 \times 10 = 1000$. A single symbol changes into the symbol of the next landmark number.",
        r"Now take a number with several symbols, such as $121$: one coil of rope, two heel bones and one stroke.",
        r"Use the distributive property: $(100 + 20 + 1) \times 10 = 100 \times 10 + 20 \times 10 + 1 \times 10$.",
        r"This is $1000 + 200 + 10 = 1210$.",
        r"So the answer is one lotus flower, two coils of rope and one heel bone. Each symbol of $121$ has been replaced by the next bigger symbol, and the number of symbols stays the same.",
        r"The only exception is the biggest symbol in the list, the one for $10^7$, which has no next symbol.",
    ],
    answer=r"To multiply a number by $10$ in the Egyptian system, replace every symbol in it by the symbol of the next landmark number; a single landmark number therefore becomes the next landmark number.",
)

S["M2.S18.T18.C117"] = dict(
    status="updated",
    note="The old answer was only a hint. The question says 'exceeded 10'; the rule is given for a total of 10 or more.",
    steps=[
        r"Understand the question: after the counters of each line are brought together, the total on a line may be $10$ or more. A counter on the line counts as $1$, and a counter in the space just above it counts as $5$.",
        r"The idea: each line is worth $10$ times the line below it. So a total of $10$ on one line has the same value as $1$ counter on the next line above.",
        r"Rule: remove counters that together count $10$ from the crowded line, put $1$ counter on the next line, and keep what is left on the same line.",
        r"In $2907 + 43$, the ones add up to $7 + 3 = 10$. So the ones are cleared and $1$ counter is added to the tens line.",
        r"An example with more than $10$: if the ones add up to $8 + 6 = 14$, then $14 = 10 + 4$. We put $1$ counter on the tens line and keep $4$ ones.",
        r"The same exchange is repeated on the tens line, then the hundreds line, and so on, moving upwards.",
        r"Also, $5$ counters on a line may be replaced by $1$ counter in the space just above that line, because that counter is worth $5$.",
    ],
    answer=r"Whenever the total on a line is $10$ or more, exchange $10$ of it for $1$ counter on the next higher line and keep the rest on the same line.",
)

S["M3.S25.T25.C154"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to check whether the Hindu number system, which uses the ten digits $0$ to $9$, is a place value system.",
        r"A place value system is one with a base, in which the position of a symbol tells which landmark number it counts.",
        r"The Hindu system has base $10$: its landmark numbers are $1$, $10$, $10^2 = 100$, $10^3 = 1000$ and so on.",
        r"Take the numeral $375$. From the right, the positions stand for $1$, $10$ and $100$.",
        r"So $375 = 3 \times 100 + 7 \times 10 + 5 \times 1$.",
        r"Change the places of the digits: in $753$ the digit $7$ means $700$, but in $375$ it means $70$. The same digit has a different value in a different position.",
        r"The digit $0$ keeps a place empty. For example, $305$ has no tens, and without the $0$ it would be read as $35$.",
    ],
    answer=r"Yes, the Hindu number system is a base-$10$ place value system, because the value of each digit depends on its position, with $0$ used to mark an empty place.",
)
