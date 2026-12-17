S = {}

# ------------------------------------------------------------------ 3.1 Numbers can tell us things

S["M1.S4.T4.C8"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: eight children stand in a line and, from left to right, they say $0, 2, 1, 1, 0, 2, 1, 0$. We have to find out what these numbers tell us.",
        r"Only $0$, $1$ and $2$ are said. A child has at most $2$ neighbours, one on the left and one on the right, so each number may be counting something about the neighbours.",
        r"Now look at the heights. The second and sixth children are short, both their neighbours are taller, and both of them say $2$.",
        r"The fifth child is the tallest of all. Neither neighbour is taller, and this child says $0$.",
        r"So we test this rule: each child says the number of taller children standing right next to them.",
        r"First child: the only neighbour is shorter, so the rule gives $0$.",
        r"Second child: both neighbours are taller, so the rule gives $2$.",
        r"Third child: only the neighbour on the right is taller, so the rule gives $1$.",
        r"Fourth child: only the neighbour on the right is taller, so the rule gives $1$.",
        r"Fifth child: both neighbours are shorter, so the rule gives $0$.",
        r"Sixth child: both neighbours are taller, so the rule gives $2$.",
        r"Seventh child: only the neighbour on the right is taller, so the rule gives $1$.",
        r"Eighth child: the only neighbour is shorter, so the rule gives $0$.",
        r"Check: the rule gives $0, 2, 1, 1, 0, 2, 1, 0$, which matches every number the children say.",
    ],
    answer=r"Each number tells how many of the children standing right next to that child are taller: $0$ means no taller neighbour, $1$ means one taller neighbour and $2$ means both neighbours are taller.",
)

S["M1.S4.T4.C10"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: each child says how many taller children stand right next to them. We have to check whether the two children at the two ends of the line can both say $2$.",
        r"The idea: to say $2$, a child must have $2$ neighbours, one on each side, and both of them must be taller.",
        r"Look at the child at the left end. There is a child only on the right side, so this child has just $1$ neighbour.",
        r"If that one neighbour is taller, the left end child says $1$. If that neighbour is not taller, the child says $0$.",
        r"The child at the right end also has just $1$ neighbour, on the left side. So this child can also say only $0$ or $1$.",
        r"Rearranging the children changes who stands at the ends, but an end place still has only $1$ neighbour. So no child, not even the shortest one, can say $2$ from an end.",
        r"Check with the park line $0, 2, 1, 1, 0, 2, 1, 0$: both children who say $2$ are inside the line, and neither of them is at an end.",
    ],
    answer=r"No, the children standing at the ends can never say $2$, because an end child has only $1$ neighbour and so can say at most $1$.",
)

S["M1.S4.T4.C12"] = dict(
    status="updated",
    note="Interpretation made explicit: all 0s needs equal heights; the park children have different heights, so for them it cannot be done (matches the video). Old text said only 'Yes, same height'.",
    steps=[
        r"Understand the question: we want every child in the line to say $0$. A child says $0$ only when no child standing right next to them is taller.",
        r"Take any two children standing side by side. If their heights are different, the shorter one has a taller neighbour and must say at least $1$.",
        r"So for everyone to say $0$, every two children standing side by side must be of the same height.",
        r"Then the first child is as tall as the second, the second is as tall as the third, and so on. This means all the children in the line are of the same height.",
        r"Example: if $5$ children are each $130 \text{ cm}$ tall, nobody is taller than a neighbour, so the line says $0, 0, 0, 0, 0$.",
        r"The children in the park are of different heights. However they are rearranged, somewhere a shorter child stands next to a taller child, and that shorter child cannot say $0$.",
    ],
    answer=r"Yes, but only when all the children are of exactly the same height; children of different heights, like those in the park, can never all say $0$.",
)

S["M1.S4.T4.C14"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find out whether two children who stand side by side can say the same number. One line in which this happens is enough to show that it is possible.",
        r"The rule: each child says the number of taller children standing right next to them.",
        r"Take the park line in which the children say $0, 2, 1, 1, 0, 2, 1, 0$ from left to right. Look at the third and fourth children: they stand side by side and both say $1$.",
        r"Third child: the neighbour on the left is shorter, and the neighbour on the right, which is the fourth child, is taller. So there is $1$ taller neighbour, and the third child says $1$.",
        r"Fourth child: the neighbour on the left, which is the third child, is shorter, and the neighbour on the right, which is the fifth and tallest child, is taller. So there is $1$ taller neighbour, and the fourth child also says $1$.",
        r"The two numbers are the same even though the two children are of different heights, because each of them has exactly one taller neighbour.",
    ],
    answer=r"Yes, two children standing next to each other can say the same number; in this line the third and fourth children both say $1$.",
)

S["M1.S4.T4.C16"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $5$ children of different heights must stand so that the first four say $1$ and the last one says $0$.",
        r"The idea: each of the first four children needs exactly one taller neighbour. This happens if the heights keep increasing from left to right.",
        r"So arrange them from shortest to tallest, for example $120 \text{ cm}$, $125 \text{ cm}$, $140 \text{ cm}$, $145 \text{ cm}$ and $150 \text{ cm}$.",
        r"First child, $120 \text{ cm}$: the only neighbour, $125 \text{ cm}$, is taller, so this child says $1$.",
        r"Second child, $125 \text{ cm}$: the left neighbour, $120 \text{ cm}$, is shorter and the right neighbour, $140 \text{ cm}$, is taller, so this child says $1$.",
        r"Third child, $140 \text{ cm}$: only the right neighbour, $145 \text{ cm}$, is taller, so this child says $1$.",
        r"Fourth child, $145 \text{ cm}$: only the right neighbour, $150 \text{ cm}$, is taller, so this child says $1$.",
        r"Fifth child, $150 \text{ cm}$: the only neighbour, $145 \text{ cm}$, is shorter, so this child says $0$.",
        r"Why it works: in a line of increasing heights, every child except the last has a taller child on the right and a shorter child, or nobody, on the left.",
    ],
    answer=r"Yes, they can: standing in order from the shortest to the tallest, the five children say $1, 1, 1, 1, 0$.",
)

S["M1.S4.T4.C18"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: can the line of $5$ children, who are all of different heights, say $1, 1, 1, 1, 1$?",
        r"To say $1$, a child must have exactly one neighbour who is taller.",
        r"Now think about the tallest child in the group. Since all the heights are different, no other child is as tall.",
        r"Wherever the tallest child stands, at an end or in the middle, every neighbour is shorter.",
        r"So the tallest child has no taller neighbour and says $0$, not $1$.",
        r"Every arrangement of the group includes this tallest child, so every line has at least one $0$ in it.",
        r"Example: in the line from shortest to tallest, the children say $1, 1, 1, 1, 0$. The $0$ is said by the tallest child.",
    ],
    answer=r"No, the sequence $1, 1, 1, 1, 1$ is not possible, because the tallest child has no taller neighbour and always says $0$.",
)

S["M1.S4.T4.C20"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: five children in a line should say $0$, $1$, $2$, $1$ and $0$, in this order.",
        r"The idea: the middle child says $2$, so must be shorter than both neighbours. The end children say $0$, so each of them must not be shorter than the child beside them.",
        r"So let the heights go down towards the middle and then go up again. Take $150 \text{ cm}$, $140 \text{ cm}$, $120 \text{ cm}$, $135 \text{ cm}$ and $145 \text{ cm}$ from left to right.",
        r"First child, $150 \text{ cm}$: the only neighbour, $140 \text{ cm}$, is shorter, so this child says $0$.",
        r"Second child, $140 \text{ cm}$: one neighbour, $150 \text{ cm}$, is taller and the other, $120 \text{ cm}$, is shorter, so this child says $1$.",
        r"Third child, $120 \text{ cm}$: both neighbours, $140 \text{ cm}$ and $135 \text{ cm}$, are taller, so this child says $2$.",
        r"Fourth child, $135 \text{ cm}$: one neighbour, $145 \text{ cm}$, is taller and the other, $120 \text{ cm}$, is shorter, so this child says $1$.",
        r"Fifth child, $145 \text{ cm}$: the only neighbour, $135 \text{ cm}$, is shorter, so this child says $0$.",
    ],
    answer=r"Yes, it is possible: children of heights $150 \text{ cm}$, $140 \text{ cm}$, $120 \text{ cm}$, $135 \text{ cm}$ and $145 \text{ cm}$ standing in this order say $0, 1, 2, 1, 0$.",
)

S["M1.S4.T4.C22"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to arrange the $5$ children, all of different heights, so that as many of them as possible say $2$, that is, have a taller child on both sides.",
        r"A child at either end has only $1$ neighbour and can never say $2$. So only the second, third and fourth places are left.",
        r"Can two children standing side by side both say $2$? One of them is taller than the other. That taller child has a shorter neighbour, so the taller child cannot say $2$.",
        r"So the third place cannot say $2$ together with the second place, or together with the fourth place.",
        r"The most we can have is the second and fourth places, which are not next to each other. So at most $2$ children can say $2$.",
        r"To get $2$, put shorter children in the second and fourth places and taller children around them: $150 \text{ cm}$, $120 \text{ cm}$, $145 \text{ cm}$, $125 \text{ cm}$ and $140 \text{ cm}$.",
        r"Second child, $120 \text{ cm}$: both neighbours, $150 \text{ cm}$ and $145 \text{ cm}$, are taller, so this child says $2$.",
        r"Fourth child, $125 \text{ cm}$: both neighbours, $145 \text{ cm}$ and $140 \text{ cm}$, are taller, so this child says $2$.",
        r"The other three children have no taller neighbour, so the whole line says $0, 2, 0, 2, 0$.",
    ],
    answer=r"At most $2$ children can say $2$; for example, standing in the order $150 \text{ cm}$, $120 \text{ cm}$, $145 \text{ cm}$, $125 \text{ cm}$ and $140 \text{ cm}$, they say $0, 2, 0, 2, 0$.",
)

# ------------------------------------------------------------------ 3.2 Supercells

S["M1.S6.T6.C26"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the row has the numbers $6828$, $670$, $9435$, $3780$, $3708$, $7308$, $8000$, $5583$ and $52$. We have to mark the supercells.",
        r"The rule: a cell is a supercell if its number is greater than the number in every cell next to it. An end cell has only one cell next to it.",
        r"First cell: $6828 > 670$, its only neighbour, so $6828$ is a supercell.",
        r"Second cell: $670 < 6828$, so $670$ is not a supercell.",
        r"Third cell: $9435 > 670$ and $9435 > 3780$, so $9435$ is a supercell.",
        r"Fourth cell: $3780 < 9435$, so $3780$ is not a supercell.",
        r"Fifth cell: $3708 < 3780$, so $3708$ is not a supercell.",
        r"Sixth cell: $7308 < 8000$, so $7308$ is not a supercell, even though it is greater than $3708$.",
        r"Seventh cell: $8000 > 7308$ and $8000 > 5583$, so $8000$ is a supercell.",
        r"Eighth cell: $5583 < 8000$, so $5583$ is not a supercell.",
        r"Ninth cell: $52 < 5583$, so $52$ is not a supercell.",
    ],
    answer=r"The supercells are $6828$, $9435$ and $8000$, so these three cells are to be coloured.",
)

S["M1.S6.T6.C30"] = dict(
    status="updated",
    note="The plan picture (kept) uses 100, which is on the edge of 'between 100 and 1000'; the video uses a different but also correct filling.",
    steps=[
        r"Understand the question: fill $9$ cells with different numbers from $100$ to $1000$ so that the number of supercells is as large as possible.",
        r"Two cells side by side cannot both be supercells, because one of their two numbers is smaller than the other.",
        r"Split the row into five groups: cells one and two, cells three and four, cells five and six, cells seven and eight, and cell nine alone.",
        r"Each group can hold at most $1$ supercell, so a row of $9$ cells can have at most $5$ supercells.",
        r"To get $5$, make the numbers in cells one, three, five, seven and nine bigger than the numbers beside them.",
        r"One such filling is $110, 100, 150, 130, 280, 200, 230, 210, 270$.",
        r"Check cell one: $110 > 100$, so it is a supercell.",
        r"Check cell three: $150 > 100$ and $150 > 130$, so it is a supercell.",
        r"Check cell five: $280 > 130$ and $280 > 200$, so it is a supercell.",
        r"Check cell seven: $230 > 200$ and $230 > 210$, so it is a supercell.",
        r"Check cell nine: $270 > 210$, so it is a supercell.",
        r"All $9$ numbers are different. Other fillings in which big and small numbers take turns in the same way also work.",
        r"Here the end number $100$ is counted as allowed. If $100$ itself is not allowed, write $101$ in its place; the same five cells are still supercells.",
    ],
    answer=r"The most supercells possible is $5$; one filling is $110, 100, 150, 130, 280, 200, 230, 210, 270$, in which $110$, $150$, $280$, $230$ and $270$ are the supercells.",
)

S["M1.S6.T6.C32"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the table holds the numbers $110, 100, 150, 130, 280, 200, 230, 210, 270$ in one row. We have to count its supercells.",
        r"A supercell has a number greater than every number next to it.",
        r"Cell one: $110 > 100$, so it is a supercell.",
        r"Cell two: $100 < 110$, so it is not a supercell.",
        r"Cell three: $150 > 100$ and $150 > 130$, so it is a supercell.",
        r"Cell four: $130 < 150$, so it is not a supercell.",
        r"Cell five: $280 > 130$ and $280 > 200$, so it is a supercell.",
        r"Cell six: $200 < 280$, so it is not a supercell.",
        r"Cell seven: $230 > 200$ and $230 > 210$, so it is a supercell.",
        r"Cell eight: $210 < 230$, so it is not a supercell.",
        r"Cell nine: $270 > 210$, its only neighbour, so it is a supercell.",
        r"The supercells are $110$, $150$, $280$, $230$ and $270$, which makes $5$ in all.",
    ],
    answer=r"Out of the $9$ numbers, there are $5$ supercells.",
)

S["M1.S6.T6.C36"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: can we fill a table with numbers that are all different, so that not even one cell is a supercell?",
        r"The idea: think about the largest number in the table. Since no number is repeated, exactly one cell holds it.",
        r"Every other number in the table is smaller than this one, so the numbers in the cells next to it are smaller too.",
        r"So the cell with the largest number is greater than all its neighbours. That makes it a supercell.",
        r"This is true at an end, where it has $1$ neighbour, and also in the middle, where it has $2$ neighbours.",
        r"Example: in the row $45, 72, 98, 31, 60$ the largest number is $98$. Since $98 > 72$ and $98 > 31$, it is a supercell.",
        r"The condition of no repeats matters: in the row $5, 5, 5$ no cell is greater than its neighbour, but this row repeats a number, so it is not allowed.",
    ],
    answer=r"No, it is not possible, because the cell holding the largest number is always greater than its neighbours and so is always a supercell.",
)

# ------------------------------------------------------------------ Table 2

S["M1.S8.T8.C50"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: every number in Table 2 is a $5$-digit number made with the digits $1$, $0$, $6$, $3$ and $9$, and only the coloured cells may be greater than all their neighbours. We have to find the biggest number in the completed table.",
        r"One correct completed table has, in row one: $96{,}310$, $96{,}301$, $36{,}109$, $39{,}160$; and in row two: $96{,}103$, $13{,}609$, $60{,}319$, $19{,}306$.",
        r"Row three is $13{,}906$, $10{,}396$, $60{,}193$, $60{,}931$; and row four is $10{,}369$, $10{,}963$, $10{,}936$, $69{,}031$.",
        r"The coloured cells hold $96{,}310$ and $39{,}160$ in row one, $60{,}319$ in row two, and $10{,}963$ and $69{,}031$ in row four.",
        r"Now $96{,}301$, which is already given in row one, is not in a coloured cell. So at least one of its neighbours must be bigger than it.",
        r"Its neighbours are the top left corner cell, $36{,}109$ and $13{,}609$. Only the corner cell can hold a bigger number.",
        r"The greatest number these digits can make is found by writing them from largest to smallest: $96{,}310$. It is the only one bigger than $96{,}301$.",
        r"So the corner must hold $96{,}310$, and this is the biggest number in the table, however the other empty cells are filled.",
    ],
    answer=r"The biggest number in the table is $96{,}310$.",
)

S["M1.S8.T8.C52"] = dict(
    status="updated",
    note="This answer depends on how Table 2 is filled; it is stated for the plan's completed table.",
    steps=[
        r"Understand the question: we have to find the smallest even number in the completed Table 2. An even number ends in $0$, $2$, $4$, $6$ or $8$, so with the digits $1$, $0$, $6$, $3$ and $9$ it ends in $0$ or $6$.",
        r"One correct completed table has, in row one: $96{,}310$, $96{,}301$, $36{,}109$, $39{,}160$; and in row two: $96{,}103$, $13{,}609$, $60{,}319$, $19{,}306$.",
        r"Row three is $13{,}906$, $10{,}396$, $60{,}193$, $60{,}931$; and row four is $10{,}369$, $10{,}963$, $10{,}936$, $69{,}031$.",
        r"The even numbers in this table are $96{,}310$, $39{,}160$, $19{,}306$, $13{,}906$, $10{,}396$ and $10{,}936$.",
        r"The two smallest of these begin with $10$: they are $10{,}396$ and $10{,}936$.",
        r"Compare their hundreds digits: $3$ is less than $9$, so $10{,}396 < 10{,}936$.",
        r"Another correct way of filling the empty cells may leave out $10{,}396$, and then the answer for that table would be different.",
    ],
    answer=r"In this completed table, the smallest even number is $10{,}396$.",
)

S["M1.S8.T8.C54"] = dict(
    status="updated",
    note="This answer depends on how Table 2 is filled; it is stated for the plan's completed table.",
    steps=[
        r"Understand the question: we have to find the smallest number that is greater than $50{,}000$ in the completed Table 2.",
        r"One correct completed table has, in row one: $96{,}310$, $96{,}301$, $36{,}109$, $39{,}160$; and in row two: $96{,}103$, $13{,}609$, $60{,}319$, $19{,}306$.",
        r"Row three is $13{,}906$, $10{,}396$, $60{,}193$, $60{,}931$; and row four is $10{,}369$, $10{,}963$, $10{,}936$, $69{,}031$.",
        r"The numbers greater than $50{,}000$ are those beginning with $6$ or $9$: $96{,}310$, $96{,}301$, $96{,}103$, $60{,}319$, $60{,}193$, $60{,}931$ and $69{,}031$.",
        r"Numbers beginning with $6$ are smaller than numbers beginning with $9$. So we compare $60{,}319$, $60{,}193$, $60{,}931$ and $69{,}031$.",
        r"In order, $60{,}193 < 60{,}319 < 60{,}931 < 69{,}031$, so the smallest of them is $60{,}193$.",
        r"Another correct way of filling the empty cells may use a different number, such as $60{,}139$, and then the answer for that table would be different.",
    ],
    answer=r"In this completed table, the smallest number greater than $50{,}000$ is $60{,}193$.",
)

# ------------------------------------------------------------------ 3.3 Number lines

S["M1.S10.T10.C61"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the number line has a long mark at every thousand from $1000$ to $10{,}000$. The numbers $2180$ and $2754$ are already placed, and we have to place the other $9$ numbers.",
        r"The idea: first find the two thousand marks between which a number lies, then see how far it is past the smaller mark. The gap between two long marks is $1000$, so halfway along a gap is $500$.",
        r"$1050$ is between $1000$ and $2000$. Since $1050 - 1000 = 50$, mark it very close to $1000$.",
        r"$1500$ is between $1000$ and $2000$. Since $1500 - 1000 = 500$, it is exactly halfway, on the short mark.",
        r"$3050$ is between $3000$ and $4000$. Since $3050 - 3000 = 50$, mark it just after $3000$.",
        r"$3600$ is between $3000$ and $4000$. Since $3600 - 3000 = 600$, mark it a little past halfway.",
        r"$5030$ is between $5000$ and $6000$. Since $5030 - 5000 = 30$, mark it just after $5000$.",
        r"$5300$ is between $5000$ and $6000$. Since $5300 - 5000 = 300$, mark it before halfway, nearer to $5000$.",
        r"$8400$ is between $8000$ and $9000$. Since $8400 - 8000 = 400$, mark it a little before halfway.",
        r"$9590$ is between $9000$ and $10{,}000$. Since $9590 - 9000 = 590$, mark it a little past halfway.",
        r"$9950$ is between $9000$ and $10{,}000$. Since $10{,}000 - 9950 = 50$, mark it just before $10{,}000$.",
        r"Check: numbers must increase from left to right, and they do: $1050 < 1500 < 2180 < 2754 < 3050 < 3600 < 5030 < 5300 < 8400 < 9590 < 9950$.",
    ],
    answer=r"From left to right, the numbers placed on the line are $1050$, $1500$, $2180$, $2754$, $3050$, $3600$, $5030$, $5300$, $8400$, $9590$ and $9950$.",
)

S["M1.S11.T11.C63"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the line has $10$ equally spaced marks. Only the fifth mark, $2010$, and the seventh mark, $2020$, are labelled. We have to label the other $8$ marks.",
        r"The idea: equal gaps on a number line stand for equal jumps. So we first find the jump from one mark to the next.",
        r"From the fifth mark to the seventh mark there are $2$ gaps, and the number grows by $2020 - 2010 = 10$.",
        r"So each gap stands for $10 \div 2 = 5$.",
        r"Sixth mark: $2010 + 5 = 2015$.",
        r"Fourth mark: $2010 - 5 = 2005$.",
        r"Third mark: $2005 - 5 = 2000$.",
        r"Second mark: $2000 - 5 = 1995$.",
        r"First mark: $1995 - 5 = 1990$.",
        r"Eighth mark: $2020 + 5 = 2025$.",
        r"Ninth mark: $2025 + 5 = 2030$.",
        r"Tenth mark: $2030 + 5 = 2035$.",
    ],
    answer=r"From left to right, the ten marks are $1990$, $1995$, $2000$, $2005$, $2010$, $2015$, $2020$, $2025$, $2030$ and $2035$.",
)

S["M1.S11.T11.C65"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the line has $10$ equally spaced marks. The fourth mark is $9996$ and the fifth mark is $9997$. We have to label the other $8$ marks.",
        r"The two labelled marks are next to each other, so one gap stands for $9997 - 9996 = 1$.",
        r"Going left we subtract $1$. Third mark: $9996 - 1 = 9995$.",
        r"Second mark: $9995 - 1 = 9994$.",
        r"First mark: $9994 - 1 = 9993$.",
        r"Going right we add $1$. Sixth mark: $9997 + 1 = 9998$.",
        r"Seventh mark: $9998 + 1 = 9999$.",
        r"Eighth mark: $9999 + 1 = 10{,}000$, which is the first $5$-digit number.",
        r"Ninth mark: $10{,}000 + 1 = 10{,}001$.",
        r"Tenth mark: $10{,}001 + 1 = 10{,}002$.",
    ],
    answer=r"From left to right, the ten marks are $9993$, $9994$, $9995$, $9996$, $9997$, $9998$, $9999$, $10{,}000$, $10{,}001$ and $10{,}002$.",
)

S["M1.S11.T11.C67"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the line has $10$ equally spaced marks. The first is $15{,}077$, the second is $15{,}078$ and the seventh is $15{,}083$. We have to label the other $7$ marks.",
        r"The first two marks are next to each other, so one gap stands for $15{,}078 - 15{,}077 = 1$.",
        r"Third mark: $15{,}078 + 1 = 15{,}079$.",
        r"Fourth mark: $15{,}079 + 1 = 15{,}080$.",
        r"Fifth mark: $15{,}080 + 1 = 15{,}081$.",
        r"Sixth mark: $15{,}081 + 1 = 15{,}082$.",
        r"Check with the seventh mark: $15{,}082 + 1 = 15{,}083$, which matches the given label.",
        r"Eighth mark: $15{,}083 + 1 = 15{,}084$.",
        r"Ninth mark: $15{,}084 + 1 = 15{,}085$.",
        r"Tenth mark: $15{,}085 + 1 = 15{,}086$.",
    ],
    answer=r"From left to right, the ten marks are $15{,}077$, $15{,}078$, $15{,}079$, $15{,}080$, $15{,}081$, $15{,}082$, $15{,}083$, $15{,}084$, $15{,}085$ and $15{,}086$.",
)

S["M1.S11.T11.C69"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the line has $10$ equally spaced marks. The fourth mark is $86{,}705$ and the fifth mark is $87{,}705$. We have to label the other $8$ marks.",
        r"The two labelled marks are next to each other, so one gap stands for $87{,}705 - 86{,}705 = 1{,}000$.",
        r"Going left we subtract $1{,}000$. Third mark: $86{,}705 - 1{,}000 = 85{,}705$.",
        r"Second mark: $85{,}705 - 1{,}000 = 84{,}705$.",
        r"First mark: $84{,}705 - 1{,}000 = 83{,}705$.",
        r"Going right we add $1{,}000$. Sixth mark: $87{,}705 + 1{,}000 = 88{,}705$.",
        r"Seventh mark: $88{,}705 + 1{,}000 = 89{,}705$.",
        r"Eighth mark: $89{,}705 + 1{,}000 = 90{,}705$.",
        r"Ninth mark: $90{,}705 + 1{,}000 = 91{,}705$.",
        r"Tenth mark: $91{,}705 + 1{,}000 = 92{,}705$.",
    ],
    answer=r"From left to right, the ten marks are $83{,}705$, $84{,}705$, $85{,}705$, $86{,}705$, $87{,}705$, $88{,}705$, $89{,}705$, $90{,}705$, $91{,}705$ and $92{,}705$.",
)

# ------------------------------------------------------------------ Digit sums

S["M2.S15.T15.C78"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the digit sum of a number is the total of its digits. We have to write numbers whose digit sum is $14$, such as $68$, since $6 + 8 = 14$.",
        r"The idea: choose digits, each from $0$ to $9$, that add up to $14$, and then write them together as a number.",
        r"Choose $2$, $4$ and $8$: $2 + 4 + 8 = 14$, so $248$ works.",
        r"Choose $6$, $5$ and $3$: $6 + 5 + 3 = 14$, so $653$ works.",
        r"Changing the order of the digits does not change their sum, so $356$ also works.",
        r"For $815$ we get $8 + 1 + 5 = 14$.",
        r"For $833$ we get $8 + 3 + 3 = 14$.",
        r"Longer numbers also work. For $12{,}335$ we get $1 + 2 + 3 + 3 + 5 = 14$.",
        r"For $23{,}351$ we get $2 + 3 + 3 + 5 + 1 = 14$.",
        r"These are only some examples, and many other answers are possible.",
    ],
    answer=r"Some numbers whose digit sum is $14$ are $248$, $356$, $653$, $815$, $833$, $12{,}335$ and $23{,}351$.",
)

S["M2.S15.T15.C80"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find the smallest number whose digits add up to $14$.",
        r"A $1$-digit number has a digit sum of at most $9$, which is less than $14$. So we need at least $2$ digits.",
        r"A number with fewer digits is smaller, so we look for a $2$-digit number.",
        r"To make it small, the tens digit should be as small as possible. So the ones digit should be as large as possible, which is $9$.",
        r"Then the tens digit is $14 - 9 = 5$.",
        r"The number is $59$. Check: $5 + 9 = 14$.",
        r"A smaller tens digit does not work. With tens digit $4$, the ones digit would have to be $14 - 4 = 10$, which is not a single digit.",
    ],
    answer=r"The smallest number whose digit sum is $14$ is $59$.",
)

S["M2.S15.T15.C82"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find the largest $5$-digit number whose digits add up to $14$.",
        r"The idea: a digit is worth the most in the leftmost place, so we give the largest possible digit to the leftmost place first.",
        r"The largest digit is $9$, so the ten thousands digit is $9$.",
        r"The digit sum still needed is $14 - 9 = 5$.",
        r"Give all of this to the next place, so the thousands digit is $5$.",
        r"The digit sum still needed is $5 - 5 = 0$, so the hundreds, tens and ones digits are all $0$.",
        r"The number is $95{,}000$.",
        r"Check: $9 + 5 + 0 + 0 + 0 = 14$, and the number has $5$ digits.",
    ],
    answer=r"The largest $5$-digit number whose digit sum is $14$ is $95{,}000$.",
)

S["M2.S15.T15.C84"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to see how big a number with digit sum $14$ can be, and whether we can always make a bigger one.",
        r"Start with $95$, whose digit sum is $9 + 5 = 14$.",
        r"Zeros add nothing to the digit sum. Put two zeros between the digits to get $9005$: its digit sum is $9 + 0 + 0 + 5 = 14$, and it is much bigger than $95$.",
        r"Put in more zeros to get $9{,}00{,}005$ and then $9{,}00{,}00{,}005$. Each of these still has digit sum $14$.",
        r"Zeros at the end also work: $950$, $9500$ and $95{,}000$ all have digit sum $14$, and each is $10$ times the one before it.",
        r"Now take any number with digit sum $14$, however big it is, and write one more $0$ at its end.",
        r"The digit sum stays $14$, but the new number is $10$ times as big. So we can always make an even bigger number.",
    ],
    answer=r"There is no biggest number with digit sum $14$: we can always make a bigger one by putting in more zeros, as in $95$, $9005$, $9{,}00{,}005$, $9{,}00{,}00{,}005$ and so on.",
)

# ------------------------------------------------------------------ Calendar numbers

S["M2.S25.T25.C118"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: in $20/12/2012$, the day and month give the digits $2012$, and the year gives the same digits $2012$ again. We have to find other past dates like this.",
        r"The idea: in such a date, the day is made of the first two digits of the year and the month is made of the last two digits of the year.",
        r"A month can only be from $01$ to $12$, so the last two digits of the year must be from $01$ to $12$.",
        r"For years that begin with $20$, the day is $20$. The year $2001$ has month $01$, which gives $20/01/2001$.",
        r"In the same way, the years $2002$ to $2006$ give $20/02/2002$, $20/03/2003$, $20/04/2004$, $20/05/2005$ and $20/06/2006$.",
        r"The years $2007$ to $2011$ give $20/07/2007$, $20/08/2008$, $20/09/2009$, $20/10/2010$ and $20/11/2011$.",
        r"For years that begin with $19$, the day is $19$. So we get $19/01/1901$, $19/02/1902$ and so on up to $19/12/1912$.",
        r"Check one date: $20/04/2004$ has the digits $2004$ in the day and month, followed by $2004$ again in the year.",
        r"Earlier centuries give more dates of this form, such as $18/01/1801$, in the same way.",
    ],
    answer=r"Some past dates of this form are $20/01/2001$, $20/02/2002$, $20/04/2004$, $20/06/2006$, $20/11/2011$ and $19/12/1912$.",
)

S["M2.S25.T25.C120"] = dict(
    status="corrected",
    note="The question asks for all past dates; the old answer gave only 2 of them and ended 'Think of some more!'. Now all 8 since 2000 (including 11/02/2011), none in 1200-1999, and a remark that years 1000-1199 hold more.",
    steps=[
        r"Understand the question: $11/02/2011$ has the digits $1, 1, 0, 2, 2, 0, 1, 1$, which read the same from both ends. We have to find the past dates of this form.",
        r"The idea: in such a row of $8$ digits, the last four digits are the first four written backwards. So the year is the day and month written backwards.",
        r"Take years from $2000$ onwards. Such a year begins with $20$, and $20$ written backwards is $02$, so the month is always February.",
        r"The day is the last two digits of the year written backwards. A year works only if this is a real day of February, from $01$ to $29$.",
        r"The years $2001$ and $2002$ give the days $10$ and $20$, so we get $10/02/2001$ and $20/02/2002$.",
        r"The years $2010$, $2011$ and $2012$ give the days $01$, $11$ and $21$, so we get $01/02/2010$, $11/02/2011$ and $21/02/2012$.",
        r"The years $2020$, $2021$ and $2022$ give the days $02$, $12$ and $22$, so we get $02/02/2020$, $12/02/2021$ and $22/02/2022$.",
        r"Every other year from $2000$ up to now gives a day that February does not have, such as $00$, $30$ or $32$.",
        r"Years from $1200$ to $1999$ give no date at all. For example, a year beginning with $19$ would need month $91$, which does not exist.",
        r"Much older dates of this form do exist in the years $1000$ to $1199$, for example $29/11/1192$, whose digits are $2, 9, 1, 1, 1, 1, 9, 2$.",
    ],
    answer=r"From the year $2000$ up to now the dates are $10/02/2001$, $20/02/2002$, $01/02/2010$, $11/02/2011$, $21/02/2012$, $02/02/2020$, $12/02/2021$ and $22/02/2022$; there are none from $1200$ to $1999$, though some much older ones exist.",
)

# ------------------------------------------------------------------ Mental math

S["M3.S28.T28.C151"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we may add the middle numbers $25{,}000$, $400$, $13{,}000$, $1{,}500$ and $60{,}000$, using any of them as many times as we like. We have to see if the total can be exactly $1{,}000$.",
        r"When we only add, the total is never smaller than any of the numbers used in it.",
        r"The numbers $25{,}000$, $13{,}000$, $1{,}500$ and $60{,}000$ are all bigger than $1{,}000$, so none of them can be used.",
        r"That leaves only $400$.",
        r"Adding two of them gives $400 + 400 = 800$, which is less than $1{,}000$.",
        r"Adding one more gives $800 + 400 = 1{,}200$, which is more than $1{,}000$.",
        r"So the totals jump from $800$ straight to $1{,}200$ and never land on $1{,}000$.",
    ],
    answer=r"No, we cannot make $1{,}000$, because only $400$ is small enough to use, and adding $400$s gives $400$, $800$, $1{,}200$ and so on, which skips $1{,}000$.",
)

S["M3.S28.T28.C159"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find which of the thousands $1{,}000$, $2{,}000$, $3{,}000$ and so on cannot be made by adding the middle numbers.",
        r"$1{,}000$ cannot be made, because only $400$ is smaller than $1{,}000$, and adding $400$s skips it.",
        r"$2{,}000$ can be made: $400 \times 5 = 2{,}000$.",
        r"$3{,}000$ can be made: $1{,}500 \times 2 = 3{,}000$.",
        r"Every even number of thousands is made by repeating the $2{,}000$ block. For example, $2{,}000 + 2{,}000 = 4{,}000$.",
        r"Every odd number of thousands from $3{,}000$ onwards is one $3{,}000$ block with some $2{,}000$ blocks. For example, $3{,}000 + 2{,}000 = 5{,}000$ and $3{,}000 + 2{,}000 + 2{,}000 = 7{,}000$.",
        r"So every thousand from $2{,}000$ onwards can be made.",
    ],
    answer=r"The only thousand that cannot be made is $1{,}000$; every thousand from $2{,}000$ onwards can be made.",
)

# ------------------------------------------------------------------ Estimation

S["M4.S39.T39.C243"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need a rough distance between Gandhinagar in Gujarat, in the west of India, and Kohima in Nagaland, in the east. An exact figure is not needed.",
        r"The idea: compare the gap between the two cities on a map of India with a length we know. India is about $3000 \text{ km}$ wide from west to east.",
        r"On the map, Gandhinagar is near the western side and Kohima is near the eastern side. The gap between them is about three quarters of the width of India.",
        r"One quarter of the width is $3000 \div 4 = 750 \text{ km}$.",
        r"Three quarters is $750 \times 3 = 2250 \text{ km}$. This is roughly the straight-line distance.",
        r"Roads and railway lines bend, so a real journey is longer than the straight line.",
        r"So $2500 \text{ km}$ is a sensible estimate, and any estimate from about $2000 \text{ km}$ to $3000 \text{ km}$ is reasonable.",
    ],
    answer=r"The distance between Gandhinagar and Kohima is about $2500 \text{ km}$.",
)

# ------------------------------------------------------------------ Figure it Out (end of chapter)

S["M4.S42.T42.C270"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need one $5$-digit number and two $3$-digit numbers which add up to $18{,}670$.",
        r"A $3$-digit number is from $100$ to $999$, so the two of them together are small. The $5$-digit number must therefore be fairly close to $18{,}670$.",
        r"Choose $18{,}000$ as the $5$-digit number.",
        r"What is left is $18{,}670 - 18{,}000 = 670$.",
        r"Split $670$ into two $3$-digit numbers. Take $300$ as one, and then the other is $670 - 300 = 370$.",
        r"Check: $18{,}000 + 300 + 370 = 18{,}670$.",
        r"Many other answers are possible, for example $18{,}170 + 250 + 250 = 18{,}670$.",
    ],
    answer=r"One correct answer is $18{,}000 + 300 + 370 = 18{,}670$.",
)

S["M4.S42.T42.C274"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the powers of $2$ are $1$, $2$, $4$, $8$, $16$, $32$, $64$ and so on, each double the one before. We have to explain why the Collatz rule takes each of them to $1$.",
        r"The rule: if a number is even, take half of it; if it is odd, multiply it by $3$ and add $1$.",
        r"Every power of $2$ after $1$ is even, because it is double the one before it. So the rule always takes half.",
        r"Taking half undoes the doubling, so the result is the power of $2$ just before it.",
        r"For example, start with $64$: $64 \div 2 = 32$.",
        r"Next, $32 \div 2 = 16$.",
        r"Next, $16 \div 2 = 8$.",
        r"Next, $8 \div 2 = 4$.",
        r"Next, $4 \div 2 = 2$.",
        r"Finally, $2 \div 2 = 1$.",
        r"A bigger power of $2$ only takes more halvings. It never meets an odd number before $1$, so the multiply-by-$3$ part of the rule is never needed.",
    ],
    answer=r"The conjecture is correct for every power of $2$ because each one after $1$ is even and halving it gives the power of $2$ before it, so the sequence goes straight down to $1$.",
)

S["M4.S42.T42.C276"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: start with $100$ and apply the rule again and again. If the number is even, take half; if it is odd, multiply by $3$ and add $1$. We check whether we reach $1$.",
        r"$100$ is even: $100 \div 2 = 50$.",
        r"$50$ is even: $50 \div 2 = 25$.",
        r"$25$ is odd: $25 \times 3 + 1 = 76$.",
        r"$76$ is even: $76 \div 2 = 38$.",
        r"$38$ is even: $38 \div 2 = 19$.",
        r"$19$ is odd: $19 \times 3 + 1 = 58$.",
        r"$58$ is even: $58 \div 2 = 29$.",
        r"$29$ is odd: $29 \times 3 + 1 = 88$.",
        r"$88$ is even: $88 \div 2 = 44$.",
        r"$44$ is even: $44 \div 2 = 22$.",
        r"$22$ is even: $22 \div 2 = 11$.",
        r"$11$ is odd: $11 \times 3 + 1 = 34$.",
        r"$34$ is even: $34 \div 2 = 17$.",
        r"$17$ is odd: $17 \times 3 + 1 = 52$.",
        r"$52$ is even: $52 \div 2 = 26$.",
        r"$26$ is even: $26 \div 2 = 13$.",
        r"$13$ is odd: $13 \times 3 + 1 = 40$.",
        r"$40$ is even: $40 \div 2 = 20$.",
        r"$20$ is even: $20 \div 2 = 10$.",
        r"$10$ is even: $10 \div 2 = 5$.",
        r"$5$ is odd: $5 \times 3 + 1 = 16$.",
        r"$16$ is even: $16 \div 2 = 8$.",
        r"$8$ is even: $8 \div 2 = 4$.",
        r"$4$ is even: $4 \div 2 = 2$.",
        r"$2$ is even: $2 \div 2 = 1$.",
        r"We have reached $1$ after $25$ steps.",
    ],
    answer=r"Yes, the conjecture holds for $100$: the sequence $100, 50, 25, 76, 38, 19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1$ reaches $1$.",
)

S["M4.S42.T42.C278"] = dict(
    status="updated",
    note="The old answer 'be the first player' was right but did not say which numbers to say.",
    steps=[
        r"Understand the question: two players start at $0$ and take turns adding $1$, $2$ or $3$. The one who reaches $22$ wins. We want a plan that always wins.",
        r"The idea: work backwards from $22$ and find the numbers which, once you have said them, let you reach $22$ whatever the other player does.",
        r"$18$ is such a number. From $18$ the other player can only reach $19$, $20$ or $21$, and from each of these you can reach $22$ in one turn.",
        r"This works because you can always make the two turns add up to $4$: if the other player adds $1$, $2$ or $3$, you add $3$, $2$ or $1$.",
        r"So the winning numbers are $4$ apart. Before $18$ comes $18 - 4 = 14$.",
        r"Before $14$ comes $14 - 4 = 10$.",
        r"Before $10$ comes $10 - 4 = 6$.",
        r"Before $6$ comes $6 - 4 = 2$.",
        r"The number $2$ can be said on the very first turn. So play first and say $2$.",
        r"After that, whatever the other player adds, add the number that makes $4$ with it. You will say $6$, $10$, $14$, $18$ and then $22$.",
        r"Example: you say $2$, the other says $5$, you say $6$, the other says $7$, you say $10$, the other says $13$, you say $14$.",
        r"Then the other says $15$, you say $18$, the other says $20$, and you say $22$ and win.",
    ],
    answer=r"The first player can always win by saying $2$ first and then always adding what makes $4$ with the other player's number, so as to say $6$, $10$, $14$, $18$ and $22$.",
)
