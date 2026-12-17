S = {}

S["M1.S3.T3.C17"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: an eraser, a pencil and a chalk each start at the $0$ mark of a ruler. We have to write the length of each one in centimetres.",
        r"The idea: each centimetre on the ruler is cut into $10$ equal parts, so one small part is $\frac{1}{10}$ cm. We count the whole centimetres first and then the extra small parts.",
        r"Eraser: its right end is past the $2$ mark. After $2$ we count $4$ small parts.",
        r"So the length of the eraser is $2$ cm and $\frac{4}{10}$ cm, which is $2\frac{4}{10}$ cm.",
        r"Pencil: its tip is past the $4$ mark. After $4$ we count $5$ small parts.",
        r"So the length of the pencil is $4\frac{5}{10}$ cm. Since $5$ parts out of $10$ make half, this is the same as $4\frac{1}{2}$ cm.",
        r"Chalk: its right end is past the $1$ mark. After $1$ we count $4$ small parts.",
        r"So the length of the chalk is $1\frac{4}{10}$ cm.",
    ],
    answer=r"The eraser is $2\frac{4}{10}$ cm long, the pencil is $4\frac{5}{10}$ cm (that is, $4\frac{1}{2}$ cm) long and the chalk is $1\frac{4}{10}$ cm long.",
)

S["M1.S3.T3.C21"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have eight lengths written in different ways, and we have to arrange them from the smallest to the largest.",
        r"The idea: lengths are easy to compare when all of them count the same part. So we write every length in tenths, using $1 \text{ unit} = 10 \text{ one-tenths}$.",
        r"(a) $\frac{9}{10}$ is already $9$ tenths.",
        r"(b) $1\frac{7}{10}$ is $10$ tenths and $7$ tenths, so $1\frac{7}{10} = \frac{17}{10}$.",
        r"(c) $\frac{130}{10}$ is already $130$ tenths.",
        r"(d) $13\frac{1}{10}$ is $130$ tenths and $1$ tenth, so $13\frac{1}{10} = \frac{131}{10}$.",
        r"(e) $10\frac{5}{10}$ is $100$ tenths and $5$ tenths, so $10\frac{5}{10} = \frac{105}{10}$.",
        r"(f) $7\frac{6}{10}$ is $70$ tenths and $6$ tenths, so $7\frac{6}{10} = \frac{76}{10}$.",
        r"(g) $6\frac{7}{10}$ is $60$ tenths and $7$ tenths, so $6\frac{7}{10} = \frac{67}{10}$.",
        r"(h) $\frac{4}{10}$ is already $4$ tenths.",
        r"Now we only compare the number of tenths: $4 < 9 < 17 < 67 < 76 < 105 < 130 < 131$.",
        r"Finally, we write each length again in the way it was given in the question, keeping the same order.",
    ],
    answer=r"In increasing order the lengths are $\frac{4}{10}$, $\frac{9}{10}$, $1\frac{7}{10}$, $6\frac{7}{10}$, $7\frac{6}{10}$, $10\frac{5}{10}$, $\frac{130}{10}$ and $13\frac{1}{10}$.",
)

S["M1.S3.T3.C23"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to arrange the four lengths $4\frac{1}{10}$, $\frac{4}{10}$, $\frac{41}{10}$ and $41\frac{1}{10}$ from the smallest to the largest.",
        r"The idea: we write every length in tenths, using $1 \text{ unit} = 10 \text{ one-tenths}$. Then we only have to compare the number of tenths.",
        r"$4\frac{1}{10}$ is $4$ units and $1$ tenth. The $4$ units are $40$ tenths, so $4\frac{1}{10} = \frac{41}{10}$.",
        r"$\frac{4}{10}$ is $4$ tenths.",
        r"$\frac{41}{10}$ is $41$ tenths.",
        r"$41\frac{1}{10}$ is $41$ units and $1$ tenth. The $41$ units are $410$ tenths, so $41\frac{1}{10} = \frac{411}{10}$.",
        r"Compare the numbers of tenths: $4 < 41 < 411$, and $41$ appears two times.",
        r"So $4\frac{1}{10}$ and $\frac{41}{10}$ are the same length written in two ways. They come together in the middle of the order.",
    ],
    answer=r"In increasing order the lengths are $\frac{4}{10}$, then $4\frac{1}{10}$ and $\frac{41}{10}$ (these two are equal), and then $41\frac{1}{10}$.",
)

S["M1.S5.T5.C30"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the head of a honeybee is $2\frac{3}{10}$ units, the thorax is $5\frac{4}{10}$ units and the abdomen is $7\frac{5}{10}$ units long. We have to find the total length.",
        r"The idea: the three parts together make the whole body, so we add the three lengths. We add the whole units separately and the tenths separately.",
        r"Add the whole units: $2 + 5 + 7 = 14$ units.",
        r"Add the tenths: $\frac{3}{10} + \frac{4}{10} + \frac{5}{10} = \frac{12}{10}$.",
        r"Ten tenths make one unit, so $\frac{12}{10} = 1\frac{2}{10}$.",
        r"Put the two parts together: $14 + 1\frac{2}{10} = 15\frac{2}{10}$ units.",
        r"Check by using only tenths: $23 + 54 + 75 = 152$ tenths, and $152$ tenths are $15$ units and $2$ tenths.",
    ],
    answer=r"The total length of the honeybee is $15\frac{2}{10}$ units.",
)

S["M1.S5.T5.C38"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a Celestial Pearl Danio is $2\frac{4}{10}$ cm long and a Philippine Goby is $\frac{9}{10}$ cm long. We have to find how much longer one fish is than the other.",
        r"The idea: the difference is found by subtracting the shorter length from the longer length. $2\frac{4}{10}$ cm is more than $2$ cm and $\frac{9}{10}$ cm is less than $1$ cm, so the Danio is longer.",
        r"We cannot take $9$ tenths directly from $4$ tenths, so we write the longer length fully in tenths.",
        r"$2$ units are $20$ tenths, so $2\frac{4}{10} = \frac{24}{10}$.",
        r"Subtract: $\frac{24}{10} - \frac{9}{10} = \frac{15}{10}$.",
        r"Ten tenths make one unit, so $\frac{15}{10} = 1\frac{5}{10}$.",
        r"Check by adding the difference to the shorter length: $\frac{9}{10} + \frac{15}{10} = \frac{24}{10}$, which is the length of the Danio.",
    ],
    answer=r"The difference in the lengths of the two fish is $1\frac{5}{10}$ cm.",
)

S["M1.S7.T7.C53"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the figure shows a scale that starts at $0$. Five marks on it have empty boxes, and we have to write the length at each of these marks.",
        r"Read the scale: the long marks are tenths of a unit, and each tenth is cut into $10$ small parts. So one unit has $100$ small parts, and one small part is $\frac{1}{100}$ of a unit.",
        r"We also know that $1$ tenth is $10$ hundredths, so $1$ unit is $100$ hundredths.",
        r"First box: its mark is $5$ small parts after the $\frac{5}{10}$ mark. That is $50 + 5 = 55$ small parts from $0$, so the length is $\frac{55}{100}$.",
        r"Second box: its mark is $5$ small parts after the $1\frac{5}{10}$ mark. That is $150 + 5 = 155$ small parts, so the length is $\frac{155}{100}$.",
        r"Third box: its mark is $4$ small parts after the $1\frac{7}{10}$ mark. That is $170 + 4 = 174$ small parts, so the length is $\frac{174}{100}$.",
        r"Fourth box: its mark is $2$ small parts after the mark for $2$. That is $200 + 2 = 202$ small parts, so the length is $\frac{202}{100}$.",
        r"Fifth box: its mark is $4$ tenths after the mark for $2$. That is $200 + 40 = 240$ small parts, so the length is $\frac{240}{100}$.",
    ],
    answer=r"The lengths in the five empty boxes, from left to right, are $\frac{55}{100}$, $\frac{155}{100}$, $\frac{174}{100}$, $\frac{202}{100}$ and $\frac{240}{100}$ units.",
)

S["M2.S11.T11.C85"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the picture shows the place values $10{,}000$, $1000$, $100$, $10$, $1$, $\frac{1}{10}$ and $\frac{1}{100}$. We have to say whether this row can be continued further.",
        r"The rule in the row: moving one step to the left makes the place value $10$ times bigger. Moving one step to the right makes it $10$ times smaller.",
        r"Extend to the left: the place before $10{,}000$ is $10{,}000 \times 10 = 1{,}00{,}000$.",
        r"Extend to the right: we split $\frac{1}{100}$ into $10$ equal parts. A unit then has $100 \times 10 = 1000$ such parts, so the next place is $\frac{1}{1000}$.",
        r"Do it once more: we split $\frac{1}{1000}$ into $10$ equal parts. A unit then has $1000 \times 10 = 10{,}000$ such parts, so the next place is $\frac{1}{10{,}000}$.",
        r"We can repeat the same step again and again on both sides, so the row has no last place on either side.",
    ],
    answer=r"Yes, we can extend the row further on both sides: to the left we get bigger place values such as $1{,}00{,}000$, and to the right we get smaller place values such as $\frac{1}{1000}$ and $\frac{1}{10{,}000}$.",
)

S["M2.S11.T11.C87"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we take one part of size $\frac{1}{100}$ and cut it into $10$ equal parts. We have to find what fraction of a unit each new part is.",
        r"The idea: to name a part as a fraction of a unit, we find how many such equal parts make one whole unit.",
        r"One unit has $100$ parts of size $\frac{1}{100}$.",
        r"Each of these $100$ parts is cut into $10$ equal parts.",
        r"So the number of new parts in one unit is $100 \times 10 = 1000$.",
        r"One of $1000$ equal parts of a unit is $\frac{1}{1000}$, which we call one-thousandth.",
        r"Check: $10$ one-thousandths put together give $\frac{10}{1000} = \frac{1}{100}$, the part we started with.",
    ],
    answer=r"Each new part is $\frac{1}{1000}$ (one-thousandth) of a unit, so $1000$ such parts make $1$ unit.",
)

S["M2.S15.T15.C111"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to write a length of $1$ mm in centimetres.",
        r"The fact we use: $1 \text{ cm} = 10 \text{ mm}$. This means that one centimetre is made of $10$ equal parts, and each part is $1$ mm.",
        r"So $1$ mm is one of the $10$ equal parts of a centimetre, which is $\frac{1}{10}$ cm.",
        r"In decimal form, one-tenth is written as $0.1$, so $1 \text{ mm} = 0.1 \text{ cm}$.",
        r"Check: $10$ lengths of $0.1$ cm make $1$ cm, just as $10$ lengths of $1$ mm do.",
    ],
    answer=r"$1$ mm is $\frac{1}{10}$ cm, that is, $0.1$ cm.",
)

S["M2.S15.T15.C123"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find how many millimetres fit into a length of $1$ m.",
        r"We do not need a new rule. We go from metres to centimetres and then from centimetres to millimetres.",
        r"We know that $1 \text{ m} = 100 \text{ cm}$.",
        r"We also know that $1 \text{ cm} = 10 \text{ mm}$.",
        r"So each of the $100$ centimetres in a metre holds $10$ mm. The number of millimetres is $100 \times 10 = 1000$.",
    ],
    answer=r"$1$ metre has $1000$ mm.",
)

S["M2.S15.T15.C125"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to check whether $1$ mm is the same as $\frac{1}{1000}$ of a metre, and give the reason.",
        r"First find how many millimetres make a metre. We have $1 \text{ m} = 100 \text{ cm}$ and $1 \text{ cm} = 10 \text{ mm}$.",
        r"So the number of millimetres in one metre is $100 \times 10 = 1000$.",
        r"This means that a metre is made of $1000$ equal parts, and each part is $1$ mm long.",
        r"One of $1000$ equal parts is one-thousandth, so $1 \text{ mm} = \frac{1}{1000} \text{ m}$.",
        r"In decimal form this is $1 \text{ mm} = 0.001 \text{ m}$.",
    ],
    answer=r"Yes, we can write $1$ mm $= \frac{1}{1000}$ m, because $1000$ mm make $1$ metre.",
)

S["M2.S15.T15.C127"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to write a weight of $5$ g in kilograms.",
        r"The fact we use: $1 \text{ kg} = 1000 \text{ g}$.",
        r"So $1$ g is one of $1000$ equal parts of a kilogram, which is $\frac{1}{1000}$ kg.",
        r"Then $5$ g is $5$ such parts, so $5 \text{ g} = \frac{5}{1000} \text{ kg}$.",
        r"In decimal form, $5$ thousandths has $0$ tenths, $0$ hundredths and $5$ thousandths, so $\frac{5}{1000} = 0.005$.",
    ],
    answer=r"$5$ g is $\frac{5}{1000}$ kg, that is, $0.005$ kg.",
)

S["M2.S15.T15.C129"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to write a weight of $10$ g in kilograms.",
        r"The fact we use: $1 \text{ kg} = 1000 \text{ g}$, so $1 \text{ g} = \frac{1}{1000} \text{ kg}$.",
        r"Then $10$ g is $10$ such parts, so $10 \text{ g} = \frac{10}{1000} \text{ kg}$.",
        r"Ten thousandths make one hundredth, so $\frac{10}{1000} = \frac{1}{100}$.",
        r"In decimal form, $\frac{1}{100} = 0.01$. We may also write it as $0.010$, because a zero at the end after the decimal point does not change the value.",
    ],
    answer=r"$10$ g is $\frac{1}{100}$ kg, that is, $0.01$ kg (or $0.010$ kg).",
)

S["M3.S17.T17.C138"] = dict(
    status="updated",
    note="MEDIA: the answer picture also adds a circled mark 1.4 on the upper line, which this question does not ask about.",
    steps=[
        r"Understand the question: on the number line, the part from $1$ to $1.1$ is cut by small marks. We have to name the number at each of these marks.",
        r"Find the length of this part: $1.1 - 1 = 0.1$, which is one-tenth.",
        r"Count the parts: there are $9$ small marks between $1$ and $1.1$, so this length is cut into $10$ equal parts.",
        r"Find one part: one-tenth is $10$ hundredths. Sharing these among $10$ equal parts gives $1$ hundredth each, so one part is $0.01$.",
        r"Start at $1$ and keep adding $0.01$: the first four marks are $1.01$, $1.02$, $1.03$ and $1.04$.",
        r"Keep adding $0.01$: the next five marks are $1.05$, $1.06$, $1.07$, $1.08$ and $1.09$.",
        r"Check: the fourth mark is $1.04$, which matches the arrow in the figure, and one more step after $1.09$ gives $1.10$, that is, $1.1$.",
    ],
    answer=r"The divisions between $1$ and $1.1$ are $1.01$, $1.02$, $1.03$, $1.04$, $1.05$, $1.06$, $1.07$, $1.08$ and $1.09$.",
)

S["M3.S17.T17.C140"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the letters A, B, C and D point to four marks on a number line. We have to write the decimal number at each mark.",
        r"Read the line: the long marks go up in steps of $0.1$, as $5$, $5.1$, $5.2$, $5.3$ and $5.4$. The middle long mark is not labelled, but it must be $5.2$.",
        r"Each step of $0.1$ is cut into $10$ equal parts, so one small part is $0.01$.",
        r"A: it is $9$ small parts after $5$. So A $= 5 + 0.09 = 5.09$.",
        r"B: it is $3$ small parts after $5.1$. So B $= 5.1 + 0.03 = 5.13$.",
        r"C: it is exactly on the unlabelled long mark between $5.1$ and $5.3$. So C $= 5.2$.",
        r"D: it is $1$ small part after $5.3$. So D $= 5.3 + 0.01 = 5.31$.",
    ],
    answer=r"The decimal numbers are A $= 5.09$, B $= 5.13$, C $= 5.2$ and D $= 5.31$.",
)

S["M3.S21.T21.C152"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: Figure (b) has four number lines, each cut into $10$ equal parts. Each line is a magnified view of the marked part of the line above it. We have to find the number marked '?' on the last line.",
        r"First line: it goes from $0$ to $10$, so each part is $1$. The arrow lies between the third and fourth marks after $0$, that is, between $3$ and $4$.",
        r"Second line: it shows the part from $3$ to $4$ magnified. Each part is now $0.1$. The arrow lies between the start and the first mark, that is, between $3.0$ and $3.1$.",
        r"Third line: it shows the part from $3.0$ to $3.1$ magnified. Each part is now $0.01$. The arrow lies between the fifth and sixth marks after the start, that is, between $3.05$ and $3.06$.",
        r"Fourth line: it shows the part from $3.05$ to $3.06$ magnified. Each part is now $0.001$.",
        r"The '?' is at the ninth mark after $3.05$. So the number is $3.05 + 9 \times 0.001 = 3.05 + 0.009 = 3.059$.",
        r"Check: $3.059$ is one small part before $3.06$, since $3.059 + 0.001 = 3.06$.",
    ],
    answer=r"The decimal number denoted by '?' is $3.059$.",
)

S["M3.S21.T21.C156"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a number line from $5$ to $10$ has boxes a, b and c joined to three of its marks. We have to find the number in each box.",
        r"Count the parts: there are $10$ equal parts between $5$ and $10$.",
        r"The length of the whole part is $10 - 5 = 5$ units. Since $10$ parts make $5$ units, every $2$ parts make $1$ unit.",
        r"So each part is half a unit, that is, $\frac{5}{10} = 0.5$.",
        r"Box a: its mark is $2$ parts after $5$. Two halves make $1$, so a $= 5 + 1 = 6$.",
        r"Box b: its mark is $5$ parts after $5$. Five halves make $2.5$, so b $= 5 + 2.5 = 7.5$.",
        r"Box c: its mark is $9$ parts after $5$. Nine halves make $4.5$, so c $= 5 + 4.5 = 9.5$.",
        r"Check: c is one part before $10$, and $10 - 0.5 = 9.5$.",
    ],
    answer=r"The boxes denote a $= 6$, b $= 7.5$ and c $= 9.5$.",
)

S["M3.S23.T23.C169"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: out of $0.9$, $1.1$, $1.01$ and $1.11$, we have to find the number that is nearest to $1.09$.",
        r"The idea: the nearest number is the one with the smallest difference from $1.09$. To find each difference, we subtract the smaller number from the bigger one.",
        r"For $0.9$: $1.09 - 0.90 = 0.19$.",
        r"For $1.1$: $1.10 - 1.09 = 0.01$.",
        r"For $1.01$: $1.09 - 1.01 = 0.08$.",
        r"For $1.11$: $1.11 - 1.09 = 0.02$.",
        r"Compare the differences: $0.01 < 0.02 < 0.08 < 0.19$. The smallest difference, $0.01$, belongs to $1.1$.",
    ],
    answer=r"Among the given numbers, $1.1$ is closest to $1.09$, because it is only $0.01$ away.",
)

S["M3.S23.T23.C171"] = dict(
    status="updated",
    note="MEDIA: the video on this answer also solves the next question (which of 0.8, 0.69, 1.08 is closest to 1), which has its own answer card.",
    steps=[
        r"Understand the question: out of $3.56$, $3.65$ and $3.099$, we have to find the number that is nearest to $4$.",
        r"The idea: the nearest number has the smallest difference from $4$. All three numbers are less than $4$, so we subtract each one from $4$.",
        r"We write the numbers with three decimal places so that the digits line up: $3.560$, $3.650$ and $3.099$.",
        r"For $3.56$: $4.000 - 3.560 = 0.440$.",
        r"For $3.65$: $4.000 - 3.650 = 0.350$.",
        r"For $3.099$: $4.000 - 3.099 = 0.901$.",
        r"Compare the differences: $0.350 < 0.440 < 0.901$. The smallest difference belongs to $3.65$.",
    ],
    answer=r"$3.65$ is closest to $4$, because it is only $0.35$ away.",
)

S["M3.S23.T23.C173"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: out of $0.8$, $0.69$ and $1.08$, we have to find the number that is nearest to $1$.",
        r"The idea: the nearest number has the smallest difference from $1$. It may be a little less than $1$ or a little more than $1$.",
        r"For $0.8$, which is less than $1$: $1.00 - 0.80 = 0.20$.",
        r"For $0.69$, which is less than $1$: $1.00 - 0.69 = 0.31$.",
        r"For $1.08$, which is more than $1$: $1.08 - 1.00 = 0.08$.",
        r"Compare the differences: $0.08 < 0.20 < 0.31$. The smallest difference belongs to $1.08$.",
    ],
    answer=r"$1.08$ is closest to $1$, because it is only $0.08$ away.",
)

S["M3.S30.T30.C196"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the sequence is $4.4$, $4.8$, $5.2$, $5.6$, $6.0$ and so on. We have to write the next $3$ terms.",
        r"Find the change from one term to the next: $4.8 - 4.4 = 0.4$ and $5.2 - 4.8 = 0.4$.",
        r"Check the other terms: $5.6 - 5.2 = 0.4$ and $6.0 - 5.6 = 0.4$. So the rule is to add $0.4$ each time.",
        r"First new term: $6.0 + 0.4 = 6.4$.",
        r"Second new term: $6.4 + 0.4 = 6.8$.",
        r"Third new term: $6.8 + 0.4 = 7.2$.",
    ],
    answer=r"The next $3$ terms are $6.4$, $6.8$ and $7.2$.",
)

S["M4.S36.T36.C223"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the number line shows $6.4$, $6.5$ and $6.6$, and the boxes a, c and b are joined to three of its marks. We have to find the number for each letter.",
        r"Count the parts: from $6.4$ to $6.5$ there are $4$ equal parts, and from $6.5$ to $6.6$ there are also $4$ equal parts.",
        r"Find one part: $6.5 - 6.4 = 0.1$. We can write $0.1$ as $0.100$, which is $100$ thousandths.",
        r"Sharing $100$ thousandths among $4$ equal parts gives $100 \div 4 = 25$ thousandths. So one part is $0.025$.",
        r"a: its mark is $2$ parts after $6.4$. Two parts make $0.025 + 0.025 = 0.05$, so a $= 6.4 + 0.05 = 6.45$.",
        r"c: its mark is $1$ part after $6.5$. So c $= 6.5 + 0.025 = 6.525$.",
        r"b: its mark is $2$ parts after $6.5$. So b $= 6.5 + 0.05 = 6.55$.",
        r"Check: $4$ parts after $6.5$ make $4 \times 0.025 = 0.1$, which takes us to $6.6$, the labelled mark.",
    ],
    answer=r"The letters represent a $= 6.45$, c $= 6.525$ and b $= 6.55$.",
)

S["M4.S36.T36.C231"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: Mahi buys $0.25$ kg of beans, $0.3$ kg of carrots, $0.5$ kg of potatoes, $0.2$ kg of capsicums and $0.05$ kg of ginger. We have to find the total weight.",
        r"The idea: we add all five weights. To line up the digits by place value, we write each weight with two decimal places: $0.25$, $0.30$, $0.50$, $0.20$ and $0.05$.",
        r"Add the beans and the carrots: $0.25 + 0.30 = 0.55$ kg.",
        r"Add the potatoes: $0.55 + 0.50 = 1.05$ kg.",
        r"Add the capsicums: $1.05 + 0.20 = 1.25$ kg.",
        r"Add the ginger: $1.25 + 0.05 = 1.30$ kg.",
        r"Check in grams: $250 + 300 + 500 + 200 + 50 = 1300$ g, and $1300$ g is $1.3$ kg.",
    ],
    answer=r"The total weight of the items Mahi bought is $1.3$ kg.",
)

S["M4.S36.T36.C233"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: Pinto supplies $3.79$ L, $4.2$ L and $4.25$ L of milk in the first three days, and $25$ L in all over $6$ days. We have to find the milk supplied in the last three days.",
        r"The idea: milk of the last three days is the total for $6$ days minus the milk of the first three days.",
        r"Add the first two days, writing $4.2$ as $4.20$: $3.79 + 4.20 = 7.99$ L.",
        r"Add the third day: $7.99 + 4.25 = 12.24$ L.",
        r"Subtract from the total, writing $25$ as $25.00$: $25.00 - 12.24 = 12.76$ L.",
        r"Check: $12.24 + 12.76 = 25.00$, which is the total supply of $6$ days.",
    ],
    answer=r"Pinto supplies $12.76$ L of milk to the dairy in the last three days.",
)

S["M4.S36.T36.C235"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: Tinku weighed $35.75$ kg in January and $34.50$ kg in February. We have to say whether he gained or lost weight, and by how much.",
        r"Compare the two weights: both have $3$ tens. In the units place, $35.75$ has $5$ and $34.50$ has $4$. So $34.50 < 35.75$.",
        r"The later weight, in February, is smaller. So Tinku has lost weight.",
        r"The change is the earlier weight minus the later weight: $35.75 - 34.50 = 1.25$ kg.",
        r"Check: $34.50 + 1.25 = 35.75$, which is his weight in January.",
    ],
    answer=r"Tinku has lost weight, and the change in his weight is $1.25$ kg.",
)

S["M4.S36.T36.C237"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find the next two numbers in the pattern $5.5$, $6.4$, $6.39$, $7.29$, $7.28$, $8.18$, $8.17$.",
        r"Find the first change: $6.4 - 5.5 = 0.9$, so $0.9$ is added.",
        r"Find the second change: $6.40 - 6.39 = 0.01$, so $0.01$ is taken away.",
        r"Check the later changes: $7.29 - 6.39 = 0.90$, $7.29 - 7.28 = 0.01$, $8.18 - 7.28 = 0.90$ and $8.18 - 8.17 = 0.01$.",
        r"So the rule is to add $0.9$ and then subtract $0.01$, taking turns.",
        r"The last step from $8.18$ to $8.17$ was a subtraction, so the next step is to add: $8.17 + 0.90 = 9.07$.",
        r"Then we subtract: $9.07 - 0.01 = 9.06$.",
    ],
    answer=r"The next two numbers in the pattern are $9.07$ and $9.06$.",
)

S["M4.S36.T36.C239"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find the number of millimetres in $1$ kilometre.",
        r"The idea: we change kilometres to metres first, and then metres to millimetres.",
        r"We know that $1 \text{ km} = 1000 \text{ m}$.",
        r"We know that $1 \text{ m} = 100 \text{ cm}$ and $1 \text{ cm} = 10 \text{ mm}$. So the number of millimetres in one metre is $100 \times 10 = 1000$.",
        r"Each of the $1000$ metres in a kilometre has $1000$ mm. So the number of millimetres is $1000 \times 1000 = 10{,}00{,}000$.",
    ],
    answer=r"$1$ kilometre is made of $10{,}00{,}000$ mm, that is, ten lakh millimetres.",
)

S["M4.S36.T36.C241"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: travel insurance costs $45$ paise for each passenger, and $1$ lakh passengers take it in a day. We have to find the total fee.",
        r"The idea: total fee is the fee of one passenger multiplied by the number of passengers. Then we change paise into rupees.",
        r"$1$ lakh is $1{,}00{,}000$.",
        r"Total fee in paise: $45 \times 1{,}00{,}000 = 45{,}00{,}000$ paise.",
        r"We know that $100$ paise make $1$ rupee. So we divide the number of paise by $100$.",
        r"Total fee in rupees: $45{,}00{,}000 \div 100 = 45{,}000$.",
        r"Check: one paisa from each of $1{,}00{,}000$ passengers makes $1{,}00{,}000$ paise, which is ₹$1000$. So $45$ paise from each makes $45 \times 1000 = 45{,}000$ rupees.",
    ],
    answer=r"The total insurance fee paid by $1$ lakh passengers in a day is ₹$45{,}000$.",
)

S["M4.S36.T36.C247"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to make two numbers, each with one digit before the decimal point and three digits after it. No digit from $0$ to $9$ may be used twice, and the sum should be as close to $10.5$ as possible.",
        r"Aim: the best possible sum is exactly $10.500$. So we try to choose the digits place by place, starting from the thousandths.",
        r"Thousandths place: choose $3$ and $7$. Since $3 + 7 = 10$, we write $0$ and carry $1$ to the hundredths.",
        r"Hundredths place: choose $4$ and $5$. With the carry, $4 + 5 + 1 = 10$, so we write $0$ and carry $1$ to the tenths.",
        r"Tenths place: choose $6$ and $8$. With the carry, $6 + 8 + 1 = 15$, so we write $5$ and carry $1$ to the units.",
        r"Units place: choose $0$ and $9$. With the carry, $0 + 9 + 1 = 10$.",
        r"The two numbers are $0.643$ and $9.857$. The digits $0$, $6$, $4$, $3$, $9$, $8$, $5$ and $7$ are all different.",
        r"Check: $0.643 + 9.857 = 10.500$. The sum is exactly $10.5$, so no other choice can be closer.",
        r"Other answers are also possible, for example $0.647 + 9.853 = 10.500$.",
    ],
    answer=r"One correct way to fill the boxes is $0.643 + 9.857 = 10.500$, which gives a sum of exactly $10.5$.",
)
