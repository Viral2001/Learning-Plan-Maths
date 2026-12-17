# -*- coding: utf-8 -*-
"""Detailed solutions, Class 6 Chapter 7 Fractions (29 answers)."""
S = {}

# ------------------------------------------------------------------ Figure it Out 7.1

S["M1.S3.T3.C7"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $3$ guavas of about the same size together weigh $1$ kg. We have to find roughly how much one guava weighs.",
        r"The idea: guavas of the same size have about the same weight. So the $1$ kg is shared equally among the $3$ guavas.",
        r"Take $1$ kg as one whole and divide it into $3$ equal parts, one part for each guava.",
        r"One of these $3$ equal parts is the fractional unit $\frac{1}{3}$. In division form, $1 \div 3 = \frac{1}{3}$, so one guava weighs about $\frac{1}{3}$ kg.",
        r"Check: the $3$ guavas together weigh $\frac{1}{3} + \frac{1}{3} + \frac{1}{3} = \frac{3}{3} = 1$ kg, which is the weight given in the question.",
    ],
    answer=r"Each guava will roughly weigh $\frac{1}{3}$ kg.",
)

S["M1.S3.T3.C9"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $1$ kg of rice is packed into $4$ packets of equal weight. We have to find the weight of one packet.",
        r"The idea: the packets have equal weight, so the $1$ kg of rice is divided into $4$ equal parts, one part for each packet.",
        r"One of the $4$ equal parts of a whole is $\frac{1}{4}$. In division form, $1 \div 4 = \frac{1}{4}$, so each packet weighs $\frac{1}{4}$ kg.",
        r"Check: the $4$ packets together weigh $\frac{1}{4} + \frac{1}{4} + \frac{1}{4} + \frac{1}{4} = \frac{4}{4} = 1$ kg.",
        r"Check in grams: $1$ kg is $1000$ g and $1000 \div 4 = 250$, so each packet holds $250$ g of rice, which is a quarter of a kilogram.",
    ],
    answer=r"The weight of each packet is $\frac{1}{4}$ kg.",
)

S["M1.S3.T3.C11"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $4$ friends share $3$ glasses of sugarcane juice equally. We have to find how much of a glass each friend drinks.",
        r"The idea: share one glass at a time. Since there are $4$ friends, divide each glass into $4$ equal parts.",
        r"From the first glass, each friend gets $1$ of the $4$ equal parts, that is $\frac{1}{4}$ of a glass.",
        r"The second glass gives each friend another $\frac{1}{4}$ of a glass.",
        r"The third glass also gives each friend $\frac{1}{4}$ of a glass.",
        r"So one friend drinks $\frac{1}{4} + \frac{1}{4} + \frac{1}{4} = \frac{3}{4}$ glass, which is $3$ times $\frac{1}{4}$.",
        r"Check: the $3$ glasses have $3 \times 4 = 12$ quarter glasses in all, and $4$ friends drinking $3$ quarters each use $4 \times 3 = 12$ quarter glasses.",
    ],
    answer=r"Each friend drank $\frac{3}{4}$ glass of sugarcane juice.",
)

S["M1.S3.T3.C13"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the big fish weighs $\frac{1}{2}$ kg and the small fish weighs $\frac{1}{4}$ kg. We have to find their weight together.",
        r"The idea: it is easy to put two weights together when both are counted in the same fractional unit. Here we can count both in quarters of a kilogram.",
        r"Divide $1$ kg into $4$ equal parts. Each part is $\frac{1}{4}$ kg.",
        r"Half a kilogram is half of these $4$ parts, that is $4 \div 2 = 2$ parts. So the big fish weighs $\frac{1}{4} + \frac{1}{4}$ kg.",
        r"The small fish weighs $1$ part, that is $\frac{1}{4}$ kg.",
        r"Together there are $2 + 1 = 3$ parts, and each part is $\frac{1}{4}$ kg. So the total weight is $\frac{1}{4} + \frac{1}{4} + \frac{1}{4} = \frac{3}{4}$ kg.",
        r"Check: $3$ quarters is $1$ quarter less than a full kilogram, so the two fish together weigh a little less than $1$ kg.",
    ],
    answer=r"Together the two fish weigh $\frac{3}{4}$ kg.",
)

S["M1.S3.T3.C17"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to arrange these from the smallest to the biggest: one and a half, three quarters, one and a quarter, half, quarter, two and a half.",
        r"Write each one in figures: $1\frac{1}{2}$, $\frac{3}{4}$, $1\frac{1}{4}$, $\frac{1}{2}$, $\frac{1}{4}$ and $2\frac{1}{2}$. Here $1\frac{1}{4}$ means $1$ whole and $1$ quarter more.",
        r"The idea: count every one of them in quarters. The one with more quarters is bigger. One whole has $4$ quarters and one half has $2$ quarters.",
        r"Quarter is $1$ quarter.",
        r"Half is $2$ quarters.",
        r"Three quarters is $3$ quarters.",
        r"One and a quarter is $4 + 1 = 5$ quarters.",
        r"One and a half is $4 + 2 = 6$ quarters.",
        r"Two and a half is $4 + 4 + 2 = 10$ quarters.",
        r"Compare the number of quarters: $1 < 2 < 3 < 5 < 6 < 10$. So the fraction with the fewest quarters is written first and the one with the most quarters last.",
    ],
    answer=r"From the smallest to the biggest the order is quarter $\frac{1}{4}$, half $\frac{1}{2}$, three quarters $\frac{3}{4}$, one and a quarter $1\frac{1}{4}$, one and a half $1\frac{1}{2}$, two and a half $2\frac{1}{2}$.",
)

# ------------------------------------------------------------------ 7.2 chikki

S["M1.S5.T5.C22"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the same whole chikki is cut into $6$ equal parts in two ways. One way gives square pieces and the other gives triangle pieces. We have to find whether a square piece and a triangle piece are of the same size.",
        r"The idea: size here means how much chikki is in a piece. The chikki is marked into equal small squares, so we can measure each piece in small squares.",
        r"There are $6$ small squares in each row and there are $4$ rows. So the whole chikki has $6 \times 4 = 24$ small squares.",
        r"Each of $6$ equal parts must hold $24 \div 6 = 4$ small squares of chikki.",
        r"First way: each piece is $2$ small squares wide and $2$ small squares tall, so it has $2 \times 2 = 4$ small squares.",
        r"Second way: two straight cuts from top to bottom first make $3$ equal strips. Each strip is $2$ squares wide and $4$ squares tall, so it has $2 \times 4 = 8$ small squares.",
        r"A slanting cut from one corner of a strip to the opposite corner divides it into two triangles that fit exactly on each other. So each triangle has $8 \div 2 = 4$ small squares of chikki, counting the cut parts of squares together.",
        r"Compare: a square piece and a triangle piece both hold as much chikki as $4$ small squares. Only their shapes are different.",
    ],
    answer=r"Yes, they are of the same size, because each piece is $\frac{1}{6}$ of the same chikki and holds as much as $4$ small squares, although the shapes are different.",
)

# ------------------------------------------------------------------ 7.4 blue lines

S["M1.S11.T11.C45"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: on the number line each unit is divided into $3$ equal parts and the first mark is $\frac{1}{3}$. The blue line starts at $0$ and ends at the second mark, where the empty box is. We have to find its length.",
        r"The idea: since one unit is divided into $3$ equal parts, each part is $\frac{1}{3}$ unit long. So we count how many such parts the blue line covers.",
        r"From $0$ to the first mark is $1$ part, and from the first mark to the second mark is $1$ more part. So the blue line covers $2$ parts.",
        r"Length of the blue line: $\frac{1}{3} + \frac{1}{3} = \frac{2}{3}$ unit. This is $2$ times $\frac{1}{3}$.",
        r"Check: one more part would give $\frac{2}{3} + \frac{1}{3} = \frac{3}{3} = 1$, and the very next mark on the line is $1$.",
    ],
    answer=r"The blue line is $\frac{2}{3}$ unit long, so $\frac{2}{3}$ is written in the box.",
)

S["M1.S11.T11.C47"] = dict(
    status="updated",
    note="MEDIA: the concept picture 'Two lines in fifths' (M1.S11.T11.C47.IMG1) draws the longer line in amber although the question calls both lines blue; its numbers are right.",
    steps=[
        r"Understand the question: each unit is divided into $5$ equal parts, and the marks $\frac{1}{5}$ and $\frac{3}{5}$ are labelled. Two blue lines start at $0$. The shorter one ends at the second mark and the longer one ends at the fourth mark, where the empty boxes are.",
        r"The idea: each of the $5$ equal parts of a unit is $\frac{1}{5}$ unit long. So we count the parts from $0$ to the end of each line.",
        r"The shorter blue line covers $2$ parts.",
        r"Length of the shorter line: $\frac{1}{5} + \frac{1}{5} = \frac{2}{5}$ unit.",
        r"The longer blue line covers $4$ parts.",
        r"Length of the longer line: $\frac{1}{5} + \frac{1}{5} + \frac{1}{5} + \frac{1}{5} = \frac{4}{5}$ unit.",
        r"Check: the labelled mark $\frac{3}{5}$ lies between the two ends. It is $1$ part after $\frac{2}{5}$ and $1$ part before $\frac{4}{5}$.",
    ],
    answer=r"The shorter blue line is $\frac{2}{5}$ unit long and the longer blue line is $\frac{4}{5}$ unit long.",
)

S["M1.S11.T11.C49"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: one unit, from $0$ to $1$, is divided into $8$ equal parts. We have to write the fraction at each mark.",
        r"The idea: each part is $\frac{1}{8}$ unit long. The fraction at a mark tells how many such parts lie between $0$ and that mark.",
        r"The first mark is $1$ part from $0$, so it is $\frac{1}{8}$.",
        r"The second mark is $2$ parts from $0$: $\frac{1}{8} + \frac{1}{8} = \frac{2}{8}$.",
        r"The third and fourth marks are $3$ parts and $4$ parts from $0$, so they are $\frac{3}{8}$ and $\frac{4}{8}$.",
        r"The fifth, sixth and seventh marks are $\frac{5}{8}$, $\frac{6}{8}$ and $\frac{7}{8}$.",
        r"The eighth mark is $8$ parts from $0$. All $8$ parts make the whole unit, so $\frac{8}{8} = 1$.",
    ],
    answer=r"The marks are $\frac{1}{8}$, $\frac{2}{8}$, $\frac{3}{8}$, $\frac{4}{8}$, $\frac{5}{8}$, $\frac{6}{8}$, $\frac{7}{8}$ and $\frac{8}{8} = 1$.",
)

# ------------------------------------------------------------------ Figure it Out 7.4

S["M1.S12.T12.C51"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to draw lines of lengths $\frac{1}{10}$, $\frac{3}{10}$ and $\frac{4}{5}$ of a unit on a number line.",
        r"The idea: the denominator tells into how many equal parts the unit is divided, and the numerator tells how many of these parts the line covers, starting from $0$.",
        r"Draw a straight line and mark the points $0$ and $1$ exactly $10 \text{ cm}$ apart. So $10 \text{ cm}$ stands for $1$ unit, which is easy to divide.",
        r"Divide the unit into $10$ equal parts by putting a mark after every $10 \div 10 = 1 \text{ cm}$. Each part is $\frac{1}{10}$ of the unit.",
        r"For $\frac{1}{10}$: draw a line from $0$ to the first mark. It covers $1$ part and is $1 \text{ cm}$ long.",
        r"For $\frac{3}{10}$: draw a line from $0$ to the third mark. It covers $3$ parts and is $3 \text{ cm}$ long.",
        r"For $\frac{4}{5}$: the unit has to be seen in $5$ equal parts. Each fifth is $10 \div 5 = 2 \text{ cm}$ long, so it is made of $2$ tenth parts.",
        r"So $\frac{4}{5}$ covers $4 \times 2 = 8$ tenth parts. Draw a line from $0$ to the eighth mark. It is $8 \text{ cm}$ long.",
        r"Check: the three lines get longer in the order $\frac{1}{10} < \frac{3}{10} < \frac{4}{5}$, and all of them end before $1$.",
    ],
    answer=r"Taking $10 \text{ cm}$ as $1$ unit, the three lines start at $0$ and are $1 \text{ cm}$ long for $\frac{1}{10}$, $3 \text{ cm}$ long for $\frac{3}{10}$ and $8 \text{ cm}$ long for $\frac{4}{5}$.",
)

S["M1.S12.T12.C55"] = dict(
    status="updated",
    note="The old answer said 'uncountable'; in higher mathematics that word has a different meaning, so the answer now says 'infinitely many'.",
    steps=[
        r"Understand the question: we have to find how many fractions lie between $0$ and $1$.",
        r"The idea: a fraction between $0$ and $1$ is a length that is more than nothing but less than one unit. We get such lengths by dividing the unit into equal parts.",
        r"With $2$ equal parts we get $\frac{1}{2}$. With $3$ equal parts we get $\frac{1}{3}$ and $\frac{2}{3}$. With $4$ equal parts we get $\frac{1}{4}$, $\frac{2}{4}$ and $\frac{3}{4}$.",
        r"Now look only at the fractional units $\frac{1}{2}$, $\frac{1}{3}$, $\frac{1}{4}$, $\frac{1}{5}$ and so on. Each of them lies between $0$ and $1$.",
        r"All of them are different, because more equal parts make each part smaller: $\frac{1}{2} > \frac{1}{3} > \frac{1}{4} > \frac{1}{5}$.",
        r"We can always divide the unit into one more part. For example, after $\frac{1}{100}$ comes $\frac{1}{101}$, which is smaller but still more than $0$.",
        r"The counting numbers $2, 3, 4, \ldots$ never end, so this list of fractions never ends either.",
    ],
    answer=r"There are infinitely many fractions between $0$ and $1$, so we can never finish counting them.",
)

S["M1.S12.T12.C57"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: each unit on the number line is divided into $2$ equal parts. Both lines start at $0$. The blue line ends at the first mark and the black line ends at the mark halfway between $1$ and $2$. We have to find their lengths.",
        r"The idea: each part is $\frac{1}{2}$ unit long, so we count how many halves each line covers.",
        r"The blue line covers $1$ part, so it is $\frac{1}{2}$ unit long.",
        r"The black line covers the part from $0$ to the first mark, then the part up to $1$, and then $1$ more part after $1$. That is $3$ parts.",
        r"Length of the black line: $\frac{1}{2} + \frac{1}{2} + \frac{1}{2} = \frac{3}{2}$ units.",
        r"Check: $2$ of these halves make $1$ unit and $1$ half is left over. So the black line is one and a half units long, which agrees with its end halfway between $1$ and $2$.",
    ],
    answer=r"The blue line is $\frac{1}{2}$ unit long and the black line is $\frac{3}{2}$ units long, so $\frac{3}{2}$ is written in the box.",
)

S["M1.S12.T12.C59"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: each unit is divided into $5$ equal parts. Four black lines start at $0$ and end at the four marks between $1$ and $2$. We have to write the length of each line.",
        r"The idea: each part is $\frac{1}{5}$ unit long, so we count the parts from $0$ to the end of each line.",
        r"One full unit has $5$ parts, so $1 = \frac{5}{5}$.",
        r"The shortest line ends $1$ part after $1$. It covers $5 + 1 = 6$ parts, so its length is $\frac{6}{5}$.",
        r"The next line covers $5 + 2 = 7$ parts, so its length is $\frac{7}{5}$.",
        r"The third line covers $5 + 3 = 8$ parts, so its length is $\frac{8}{5}$.",
        r"The longest line covers $5 + 4 = 9$ parts, so its length is $\frac{9}{5}$.",
        r"Check: one more part would make $5 + 5 = 10$ parts, and $\frac{10}{5} = 2$, which is the last mark on the line.",
    ],
    answer=r"From the shortest to the longest, the black lines are $\frac{6}{5}$, $\frac{7}{5}$, $\frac{8}{5}$ and $\frac{9}{5}$ units long, and these fractions go in the four boxes.",
)

# ------------------------------------------------------------------ 7.5 fractions greater than one

S["M2.S14.T14.C67"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: some of the fractions marked on the number line were less than $1$ and some were greater than $1$. We have to find what the fractions greater than $1$ have in common.",
        r"Fractions greater than $1$ marked earlier include $\frac{3}{2}$, $\frac{6}{5}$, $\frac{7}{5}$, $\frac{8}{5}$ and $\frac{9}{5}$.",
        r"Compare the two numbers in each: $3 > 2$, $6 > 5$, $7 > 5$, $8 > 5$ and $9 > 5$. In every one the numerator is larger than the denominator.",
        r"Now look at fractions less than $1$, such as $\frac{1}{2}$, $\frac{2}{3}$, $\frac{2}{5}$ and $\frac{4}{5}$. In each of these the numerator is smaller than the denominator.",
        r"Why this happens: the denominator tells how many fractional units make $1$ whole. For example, $5$ fifths make $1$, that is $\frac{5}{5} = 1$.",
        r"If the numerator is larger than the denominator, we have more units than one whole needs. For example, $\frac{7}{5} = \frac{5}{5} + \frac{2}{5} = 1 + \frac{2}{5}$, which is more than $1$.",
    ],
    answer=r"In every fraction greater than $1$ the numerator is larger than the denominator, while in every fraction less than $1$ the numerator is smaller than the denominator.",
)

S["M2.S15.T15.C69"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find how many whole units are contained in $\frac{7}{2}$.",
        r"The idea: $\frac{7}{2}$ is $7$ pieces, each of length $\frac{1}{2}$. Since $2$ halves make $1$ whole unit, we put the halves into groups of $2$.",
        r"Write it out: $\frac{7}{2} = \frac{1}{2} + \frac{1}{2} + \frac{1}{2} + \frac{1}{2} + \frac{1}{2} + \frac{1}{2} + \frac{1}{2}$.",
        r"Each pair $\frac{1}{2} + \frac{1}{2}$ makes $1$. We can form $3$ such pairs, which use $3 \times 2 = 6$ halves.",
        r"Halves left over: $7 - 6 = 1$.",
        r"So $\frac{7}{2} = 1 + 1 + 1 + \frac{1}{2} = 3 + \frac{1}{2}$. The one half left over is not enough for another whole unit.",
    ],
    answer=r"There are $3$ whole units in $\frac{7}{2}$, and $\frac{1}{2}$ is left over.",
)

S["M2.S15.T15.C71"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find the number of whole units in $\frac{4}{3}$ and in $\frac{7}{3}$.",
        r"The idea: $3$ pieces of length $\frac{1}{3}$ make $1$ whole unit, because $\frac{1}{3} + \frac{1}{3} + \frac{1}{3} = 1$. So we put the thirds into groups of $3$.",
        r"First fraction: $\frac{4}{3}$ is $4$ thirds. One group of $3$ thirds makes $1$ whole and $4 - 3 = 1$ third is left.",
        r"So $\frac{4}{3} = 1 + \frac{1}{3}$, which has $1$ whole unit.",
        r"Second fraction: $\frac{7}{3}$ is $7$ thirds. Two groups of $3$ thirds use $2 \times 3 = 6$ thirds and make $2$ wholes. Then $7 - 6 = 1$ third is left.",
        r"So $\frac{7}{3} = 2 + \frac{1}{3}$, which has $2$ whole units.",
    ],
    answer=r"There is $1$ whole unit in $\frac{4}{3}$ and there are $2$ whole units in $\frac{7}{3}$.",
)

# ------------------------------------------------------------------ mixed numbers

S["M2.S17.T17.C77"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a mixed number has a whole part and a fraction part that is less than $1$. We have to decide whether every fraction greater than $1$ can be written in this way.",
        r"The idea: take out all the whole units from the fraction and see whether any part is left over.",
        r"An example where it works: in $\frac{8}{3}$, $6$ thirds make $2$ wholes and $2$ thirds are left. So $\frac{8}{3} = 2 + \frac{2}{3} = 2\frac{2}{3}$, a mixed number.",
        r"Now take $\frac{8}{4}$. Here $4$ quarters make $1$ whole, so $8$ quarters make exactly $2$ wholes: $\frac{8}{4} = 2$.",
        r"$\frac{8}{4}$ is greater than $1$, but no part is left over to be the fraction part. So it is a whole number and not a mixed number.",
        r"The same happens whenever the numerator is a multiple of the denominator, for example $\frac{6}{2} = 3$ and $\frac{15}{5} = 3$.",
        r"Every other fraction greater than $1$ has something left over, so it can be written as a mixed number.",
    ],
    answer=r"No, not all of them: a fraction such as $\frac{8}{4} = 2$ is greater than $1$ but is a whole number, so only fractions that leave a part after taking out the wholes can be written as mixed numbers.",
)

# ------------------------------------------------------------------ fraction wall

S["M2.S21.T21.C91"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: every row of the fraction wall is $1$ unit long. We have to check whether the length $\frac{1}{2}$ is equal to the length $\frac{3}{6}$.",
        r"The idea: both lengths start at the left end of the wall. They are equal if they also end at the same place.",
        r"In the row cut into $2$ equal parts, $\frac{1}{2}$ is the first piece. It ends at the middle of the wall.",
        r"In the row cut into $6$ equal parts, $\frac{3}{6}$ is the first $3$ pieces: $\frac{1}{6} + \frac{1}{6} + \frac{1}{6} = \frac{3}{6}$.",
        r"The third sixth piece also ends at the middle of the wall, exactly below the end of the $\frac{1}{2}$ piece.",
        r"Why: the whole row has $6$ equal sixths, so half of the row has $6 \div 2 = 3$ of them.",
    ],
    answer=r"Yes, the lengths $\frac{1}{2}$ and $\frac{3}{6}$ are equal, so $\frac{1}{2} = \frac{3}{6}$.",
)

S["M2.S21.T21.C93"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to decide whether $\frac{2}{3}$ and $\frac{4}{6}$ are equivalent fractions and give the reason.",
        r"The idea: two fractions are equivalent when they stand for the same length of the same unit.",
        r"In the row of thirds, $\frac{2}{3}$ is the first $2$ pieces from the left.",
        r"In the row of sixths, $\frac{4}{6}$ is the first $4$ pieces from the left. It ends at exactly the same place as $\frac{2}{3}$.",
        r"Why: if each of the $3$ thirds is cut into $2$ equal parts, the unit gets $3 \times 2 = 6$ equal parts, which are sixths. So $\frac{1}{3} = \frac{2}{6}$.",
        r"Therefore $2$ thirds are made of $2 \times 2 = 4$ sixths, which gives $\frac{2}{3} = \frac{4}{6}$.",
    ],
    answer=r"Yes, $\frac{2}{3}$ and $\frac{4}{6}$ are equivalent fractions, because they have the same length on the fraction wall: each $\frac{1}{3}$ piece is as long as two $\frac{1}{6}$ pieces.",
)

S["M2.S21.T21.C95"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find how many pieces, each of length $\frac{1}{6}$, placed end to end make a length of $\frac{1}{2}$.",
        r"The idea: on the fraction wall, start at the left end of the row of sixths and keep adding pieces until they reach the end of the $\frac{1}{2}$ piece.",
        r"With $1$ piece we have $\frac{1}{6}$, and with $2$ pieces we have $\frac{2}{6}$. Both stop before the middle of the wall.",
        r"With $3$ pieces we have $\frac{3}{6}$, which ends exactly at the middle, where the $\frac{1}{2}$ piece ends.",
        r"Check: $6$ sixths fill the whole unit, so half of the unit needs $6 \div 2 = 3$ sixths.",
    ],
    answer=r"$3$ pieces of length $\frac{1}{6}$ make a length of $\frac{1}{2}$.",
)

S["M2.S21.T21.C97"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find how many pieces, each of length $\frac{1}{6}$, placed end to end make a length of $\frac{1}{3}$.",
        r"The idea: on the fraction wall, start at the left end of the row of sixths and keep adding pieces until they reach the end of the first $\frac{1}{3}$ piece.",
        r"With $1$ piece we have $\frac{1}{6}$, which covers only half of the $\frac{1}{3}$ piece.",
        r"With $2$ pieces we have $\frac{2}{6}$, which ends exactly where the $\frac{1}{3}$ piece ends.",
        r"Check: the $6$ sixths of the unit can be shared among the $3$ thirds, so each third has $6 \div 3 = 2$ sixths.",
    ],
    answer=r"$2$ pieces of length $\frac{1}{6}$ make a length of $\frac{1}{3}$.",
)

# ------------------------------------------------------------------ Figure it Out 7.6 (wall)

S["M2.S22.T22.C99"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to decide whether $\frac{3}{6}$, $\frac{4}{8}$ and $\frac{5}{10}$ are equivalent fractions and explain why.",
        r"The idea: fractions are equivalent when they stand for the same length of the same unit. We compare where each length ends on the fraction wall.",
        r"$\frac{3}{6}$: the unit has $6$ equal parts and $6 \div 2 = 3$, so $3$ parts are exactly half of the unit.",
        r"$\frac{4}{8}$: the unit has $8$ equal parts and $8 \div 2 = 4$, so $4$ parts are exactly half of the unit.",
        r"$\frac{5}{10}$: the unit has $10$ equal parts and $10 \div 2 = 5$, so $5$ parts are exactly half of the unit.",
        r"On the fraction wall, the third sixth piece, the fourth eighth piece and the fifth tenth piece all end at the middle, exactly where the $\frac{1}{2}$ piece ends.",
        r"So all three have the same length: $\frac{3}{6} = \frac{4}{8} = \frac{5}{10} = \frac{1}{2}$.",
    ],
    answer=r"Yes, $\frac{3}{6}$, $\frac{4}{8}$ and $\frac{5}{10}$ are equivalent fractions, because each of them has the same length as $\frac{1}{2}$.",
)

S["M2.S22.T22.C103"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to fill the boxes with fractions equivalent to $\frac{4}{6}$, writing as many as we can.",
        r"The idea: an equivalent fraction shows the same length. We can join the pieces into bigger equal pieces, or cut every piece into smaller equal pieces, and the length does not change.",
        r"Join the sixths in pairs: the $6$ sixths make $3$ pairs, so each pair is $\frac{1}{3}$. The $4$ sixths in $\frac{4}{6}$ make $2$ such pairs. So $\frac{4}{6} = \frac{2}{3}$.",
        r"Cut each third into $3$ equal parts: the unit now has $3 \times 3 = 9$ parts, and the $2$ thirds are made of $2 \times 3 = 6$ of these parts. So $\frac{2}{3} = \frac{6}{9}$.",
        r"Cut each third into $4$ equal parts: $\frac{2}{3} = \frac{2 \times 4}{3 \times 4} = \frac{8}{12}$.",
        r"Cut each third into $5$ equal parts: $\frac{2}{3} = \frac{2 \times 5}{3 \times 5} = \frac{10}{15}$.",
        r"Cut each third into $6$ and then into $7$ equal parts: $\frac{2}{3} = \frac{12}{18} = \frac{14}{21}$.",
        r"We can keep cutting each third into more and more equal parts, so this list never ends.",
    ],
    answer=r"$\frac{4}{6} = \frac{2}{3} = \frac{6}{9} = \frac{8}{12} = \frac{10}{15} = \frac{12}{18} = \frac{14}{21}$, and many more fractions can be written in the same way.",
)

# ------------------------------------------------------------------ equal shares

S["M2.S24.T24.C110"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $2$ cakes are divided equally among $5$ children, and Anil is one of these children. We have to find his share.",
        r"The idea: share one cake at a time. Since there are $5$ children, cut each cake into $5$ equal parts.",
        r"From the first cake Anil gets $1$ of the $5$ equal parts, that is $\frac{1}{5}$ of a cake.",
        r"From the second cake he gets another $\frac{1}{5}$ of a cake.",
        r"Anil's share is $\frac{1}{5} + \frac{1}{5} = \frac{2}{5}$ of a cake. In division form, $2 \div 5 = \frac{2}{5}$.",
        r"Check: the $2$ cakes have $2 \times 5 = 10$ fifths, and $5$ children getting $2$ fifths each use $5 \times 2 = 10$ fifths.",
    ],
    answer=r"Anil would get $\frac{2}{5}$ of a cake.",
)

# ------------------------------------------------------------------ 7.8 addition

S["M3.S37.T37.C174"] = dict(
    status="updated",
    note="The Excel answer '15/12 litres' is a badly typed mixed number; the value is 17/12 = 1 5/12 litres, as already in the plan.",
    steps=[
        r"Understand the question: Rahim mixes $\frac{2}{3}$ litres of yellow paint with $\frac{3}{4}$ litres of blue paint. We have to find the volume of green paint.",
        r"The idea: the green paint is the two paints put together, so we add. Thirds and fourths are different fractional units, so we first change both to the same unit, as in Brahmagupta's method.",
        r"A common multiple of the denominators $3$ and $4$ is $3 \times 4 = 12$.",
        r"Yellow paint: $\frac{2}{3} = \frac{2 \times 4}{3 \times 4} = \frac{8}{12}$ litres.",
        r"Blue paint: $\frac{3}{4} = \frac{3 \times 3}{4 \times 3} = \frac{9}{12}$ litres.",
        r"Add the numerators and keep the denominator: $\frac{8}{12} + \frac{9}{12} = \frac{17}{12}$ litres.",
        r"Write it as a mixed number: $\frac{17}{12} = \frac{12}{12} + \frac{5}{12} = 1\frac{5}{12}$ litres.",
        r"Check: each paint is more than half a litre but less than $1$ litre, so the total must be more than $1$ litre and less than $2$ litres. Our value $1\frac{5}{12}$ fits.",
    ],
    answer=r"Rahim has made $\frac{17}{12} = 1\frac{5}{12}$ litres of green paint.",
)

# ------------------------------------------------------------------ 7.8 subtraction

S["M3.S40.T40.C181"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to subtract $\frac{3}{8}$ from $\frac{5}{8}$.",
        r"The idea: both fractions have the same fractional unit $\frac{1}{8}$, so we subtract the number of units and keep the denominator.",
        r"$\frac{5}{8}$ is $5$ parts of size $\frac{1}{8}$, and we take away $3$ of these parts.",
        r"Subtract the numerators: $\frac{5}{8} - \frac{3}{8} = \frac{5 - 3}{8} = \frac{2}{8}$.",
        r"Write in lowest terms: $2$ and $8$ are both divisible by $2$, so $\frac{2}{8} = \frac{2 \div 2}{8 \div 2} = \frac{1}{4}$.",
        r"Check: adding back what was taken away gives $\frac{2}{8} + \frac{3}{8} = \frac{5}{8}$.",
    ],
    answer=r"The difference is $\frac{2}{8}$, which is $\frac{1}{4}$ in lowest terms.",
)

S["M3.S40.T40.C183"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to subtract $\frac{5}{9}$ from $\frac{7}{9}$.",
        r"The idea: both fractions have the same fractional unit $\frac{1}{9}$, so we subtract the number of units and keep the denominator.",
        r"$\frac{7}{9}$ is $7$ parts of size $\frac{1}{9}$, and we take away $5$ of these parts.",
        r"Subtract the numerators: $\frac{7}{9} - \frac{5}{9} = \frac{7 - 5}{9} = \frac{2}{9}$.",
        r"Check the lowest terms: $2$ and $9$ have no common factor other than $1$, so $\frac{2}{9}$ cannot be made simpler.",
        r"Check: adding back what was taken away gives $\frac{2}{9} + \frac{5}{9} = \frac{7}{9}$.",
    ],
    answer=r"The difference of $\frac{7}{9}$ and $\frac{5}{9}$ is $\frac{2}{9}$.",
)

S["M3.S40.T40.C185"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to subtract $\frac{1}{27}$ from $\frac{10}{27}$.",
        r"The idea: both fractions have the same fractional unit $\frac{1}{27}$, so we subtract the number of units and keep the denominator.",
        r"$\frac{10}{27}$ is $10$ parts of size $\frac{1}{27}$, and we take away $1$ of these parts.",
        r"Subtract the numerators: $\frac{10}{27} - \frac{1}{27} = \frac{10 - 1}{27} = \frac{9}{27}$.",
        r"Write in lowest terms: the highest common factor of $9$ and $27$ is $9$, so $\frac{9}{27} = \frac{9 \div 9}{27 \div 9} = \frac{1}{3}$.",
        r"Check: adding back what was taken away gives $\frac{9}{27} + \frac{1}{27} = \frac{10}{27}$.",
    ],
    answer=r"The difference is $\frac{9}{27}$, which is $\frac{1}{3}$ in lowest terms.",
)

# ------------------------------------------------------------------ comparing shares

S["M2.S29.T29.C136"] = dict(
    status="updated",
    note="The question does not name the groups (they are in the question before it), so the solution writes out both pairs.",
    steps=[
        r"Understand the question: two pairs of groups were compared. In the first pair, $3$ glasses of juice are shared by $4$ children and $7$ glasses by $10$ children. In the second pair, $4$ glasses are shared by $7$ children and $5$ glasses by $7$ children. We have to say which pair was easier to compare, and why.",
        r"The idea: each child's share is a fraction, the number of glasses over the number of children. So we compare these fractions.",
        r"First pair: the shares are $\frac{3}{4}$ and $\frac{7}{10}$. The fractional units are different, fourths and tenths, so we cannot compare $3$ and $7$ directly.",
        r"Change both to twentieths: $\frac{3}{4} = \frac{3 \times 5}{4 \times 5} = \frac{15}{20}$ and $\frac{7}{10} = \frac{7 \times 2}{10 \times 2} = \frac{14}{20}$.",
        r"Since $15 > 14$, we get $\frac{3}{4} > \frac{7}{10}$. A child in the first group of this pair gets more.",
        r"Second pair: the shares are $\frac{4}{7}$ and $\frac{5}{7}$. Both are already in sevenths.",
        r"So we only compare the numerators: $5 > 4$, which gives $\frac{5}{7} > \frac{4}{7}$. No change of fractions was needed.",
    ],
    answer=r"The second pair of groups was easier to compare, because both have the same number of children, $7$, so the fractional unit is the same and we only need to compare the number of glasses.",
)
