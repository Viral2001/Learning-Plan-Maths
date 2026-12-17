# Class 8 Chapter 12, Tales by Dots and Lines
S = {}

S["M1.S10.T10.C78"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the marks are in a spreadsheet, which is made of rows and columns of small boxes called cells. We have to name the cell that holds Farooq's Mathematics marks.",
        r"The rule: columns are labelled with letters A, B, C and so on, and rows are labelled with numbers $1$, $2$, $3$ and so on. A cell is named by its column letter followed by its row number.",
        r"Find the column: the heading Maths is in row $1$ of column E.",
        r"Find the row: the name Farooq is in column A of row $5$.",
        r"The cell where column E and row $5$ meet is $\text{E}5$.",
        r"Check: cell $\text{E}5$ shows $42$, which is Farooq's mark in Mathematics.",
    ],
    answer=r"Farooq's marks in Mathematics are in cell $\text{E}5$, and the value there is $42$.",
)

S["M1.S4.T4.C41"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find the mean of the data $8$, $3$, $10$, $13$, $4$, $6$, $7$, $7$, $8$, $8$, $5$.",
        r"The rule: the mean is the sum of all the values divided by the number of values.",
        r"Count the values: there are $11$ of them.",
        r"Add the first six values: $8 + 3 + 10 + 13 + 4 + 6 = 44$.",
        r"Add the remaining five values: $7 + 7 + 8 + 8 + 5 = 35$.",
        r"The total is $44 + 35 = 79$.",
        r"Divide by the number of values: $79 \div 11 \approx 7.18$, rounded to two decimal places.",
    ],
    answer=r"The mean of the data is $\frac{79}{11}$, which is about $7.18$.",
)

S["M1.S4.T4.C21"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the mean is a centre where the total distance to the values below it equals the total distance to the values above it. We have to check whether any other value can do the same.",
        r"Take the data $10$, $10$, $11$, $17$. Its mean is $48 \div 4 = 12$.",
        r"At $12$, the distances below add up to $2 + 2 + 1 = 5$, and the distance above is $17 - 12 = 5$. They are equal.",
        r"Try a larger value, $13$. The distances below are $3 + 3 + 2 = 8$ and the distance above is $4$. They are not equal.",
        r"Try a smaller value, $11.5$. The distances below are $1.5 + 1.5 + 0.5 = 3.5$ and the distance above is $5.5$. They are not equal.",
        r"The reason: moving the centre to the right makes every distance on the left longer and every distance on the right shorter. So the left total becomes bigger than the right total.",
        r"Moving the centre to the left does the opposite. So the two totals can be equal at only one point, and this is true for any data.",
    ],
    answer=r"No, there is only one such centre, and it is the mean.",
)

S["M1.S4.T4.C35"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the dot plot has $17$ values, $2.5$, $5$, $6.5$, $7$, $7.5$, four $8$s, $9$, $10$, $10.5$, $11$, two $12$s, $13$ and $15$, with mean $9$. We want to add $2$ values below $9$ and $1$ value above $9$ and keep the mean at $9$.",
        r"The idea: the mean stays the same when the new values are balanced about it. The total distance of the new values below $9$ must equal the distance of the new value above $9$.",
        r"Choose the two smaller values as $7$ and $7$.",
        r"Each is $9 - 7 = 2$ below the mean, so the total distance below is $2 + 2 = 4$.",
        r"The larger value must be $4$ above the mean: $9 + 4 = 13$.",
        r"Check: the old total is $17 \times 9 = 153$. The new total is $153 + 7 + 7 + 13 = 180$, and there are $17 + 3 = 20$ values.",
        r"The new mean is $180 \div 20 = 9$, so it has not changed.",
        r"Other choices also work. For example, $8$, $8$ and $11$ are balanced, because $1 + 1 = 2$ and $11 - 9 = 2$.",
    ],
    answer=r"Yes, it is possible: for example, adding $7$, $7$ and $13$ keeps the mean at $9$.",
)

S["M1.S8.T8.C66"] = dict(
    status="updated",
    note="Activity question about the student's own class; the worked example uses the family-size table of one class from the chapter.",
    steps=[
        r"Understand the question: we have to find the average number of people in the families of the students of a class, and say how to find it.",
        r"Method: ask every student how many members there are in their family and write down the answers.",
        r"Make a frequency table, showing how many students have each family size.",
        r"Example for one class: sizes $3$, $4$, $5$, $6$, $7$, $8$, $9$ and $10$ are reported by $3$, $11$, $9$, $7$, $3$, $1$, $1$ and $1$ students.",
        r"Number of students: $3 + 11 + 9 + 7 + 3 + 1 + 1 + 1 = 36$.",
        r"Multiply each family size by its number of students: $9$, $44$, $45$, $42$, $21$, $8$, $9$ and $10$.",
        r"Add these: $9 + 44 + 45 + 42 + 21 + 8 + 9 + 10 = 188$.",
        r"Average $= 188 \div 36 \approx 5.22$. The numbers for your own class may be different, but the method is the same.",
    ],
    answer=r"Collect each student's family size, add all the sizes and divide by the number of students; for the example class of $36$ students the average is about $5.22$ members.",
)
