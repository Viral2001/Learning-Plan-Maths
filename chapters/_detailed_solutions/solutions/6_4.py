S = {}

# Figure it Out 4.1, shoe sizes, Q2: how ascending order helped
S["M1.S8.T8.C28"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the shoe sizes of $27$ students are arranged in ascending order: $3, 3, 3$, then nine $4$s, ten $5$s, $6, 6, 6, 6$ and one $7$. We have to say how this helped.",
        r"The idea: in ascending order the smallest size comes first, the largest comes last, and equal sizes stand together.",
        r"Largest size: we just read the last entry, which is $7$.",
        r"Smallest size: we just read the first entry, which is $3$.",
        r"Students with size $5$: all the $5$s are side by side, so we count one block. There are $10$ of them.",
        r"Students with a size larger than $4$: they all come after the last $4$. These are ten $5$s, four $6$s and one $7$, so $10 + 4 + 1 = 15$ students.",
        r"In the jumbled list we would have to search all $27$ entries for every question, and we could easily miss one or count it twice.",
    ],
    answer=r"Arranging the data in ascending order put the smallest size first, the largest size last and equal sizes together, so each question could be answered quickly and correctly.",
)

# Figure it Out 4.1, shoe sizes, Q3: other ways to arrange
S["M1.S8.T8.C30"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have the shoe sizes of $27$ students and have to find another way to arrange them.",
        r"The idea: only five different sizes occur, so we can write each size once and note how many students wear it. This is a frequency table.",
        r"Count each size. Size $3$: $3$ students. Size $4$: $9$ students. Size $5$: $10$ students. Size $6$: $4$ students. Size $7$: $1$ student.",
        r"Check the total: $3 + 9 + 10 + 4 + 1 = 27$, so no student is left out.",
        r"The counts in the table can be marked with tally marks, or shown as a pictograph or a bar graph. For example, the bar for size $5$ would be $10$ units tall.",
        r"The list can also be written in descending order, starting with $7$ and ending with $3, 3, 3$.",
    ],
    answer=r"Yes, for example as a frequency table showing $3, 9, 10, 4$ and $1$ students for the shoe sizes $3, 4, 5, 6$ and $7$.",
)

# Bar graph of absent students, Q1
S["M3.S16.T16.C64"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the bar graph shows how many students were absent in Classes $1$ to $8$. We need the number for Class $2$.",
        r"The idea: the height of a bar gives the number. Here $1$ unit length stands for $1$ student.",
        r"Find Class $2$ on the horizontal line and look at the bar above it.",
        r"Follow the top of this bar across to the side scale. It is level with $5$.",
        r"The bar is $5$ units high, so the number of students is $5 \times 1 = 5$.",
    ],
    answer=r"In Class $2$, $5$ students were absent that day.",
)

# Bar graph of absent students, Q2
S["M3.S16.T16.C66"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find the class in which the most students were absent.",
        r"The idea: each unit of height is one student, so the tallest bar belongs to the class with the most absent students.",
        r"Read the bars for Classes $1$ to $4$: they show $3$, $5$, $4$ and $2$ students.",
        r"Read the bars for Classes $5$ to $8$: they show $0$, $1$, $5$ and $7$ students.",
        r"The largest of these numbers is $7$. All the others are $5$ or less.",
        r"The bar of height $7$ stands above Class $8$.",
    ],
    answer=r"The most students were absent in Class $8$, where $7$ students were absent.",
)

# Bar graph of absent students, Q3
S["M3.S16.T16.C68"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: full attendance means that no student of the class was absent that day.",
        r"The idea: the graph shows absent students, so we look for the class with $0$ absent. A value of $0$ has no bar.",
        r"There are bars above Classes $1, 2, 3$ and $4$, showing $3, 5, 4$ and $2$ absent students.",
        r"There are also bars above Classes $6, 7$ and $8$, showing $1, 5$ and $7$ absent students.",
        r"Above Class $5$ there is no bar at all. So $0$ students of Class $5$ were absent.",
    ],
    answer=r"Class $5$ had full attendance that day.",
)

# Figure it Out 4.3, Q1: total vehicles
S["M3.S17.T17.C70"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the bar graph shows the vehicles that passed the crossing in each hour from $6$ a.m. to noon. We have to find the total.",
        r"The idea: read the length of each bar on the scale, where $1$ unit length stands for $100$ vehicles, and then add the six numbers.",
        r"From $6$ to $7$ a.m. the bar ends halfway between $100$ and $200$, so it shows about $150$.",
        r"The bars for $7$ to $8$, $8$ to $9$ and $9$ to $10$ show $1200$, $1000$ and $800$ vehicles.",
        r"The bars for $10$ to $11$ and $11$ to $12$ show $700$ and $600$ vehicles.",
        r"Add the first two hours: $150 + 1200 = 1350$.",
        r"Add the third hour: $1350 + 1000 = 2350$. Add the fourth hour: $2350 + 800 = 3150$.",
        r"Add the fifth hour: $3150 + 700 = 3850$. Add the sixth hour: $3850 + 600 = 4450$.",
        r"Check in another order: $1200 + 1000 + 800 = 3000$ and $700 + 600 + 150 = 1450$. Then $3000 + 1450 = 4450$.",
    ],
    answer=r"About $4450$ cars (vehicles) in all passed through the crossing between $6$ a.m. and noon.",
)

# Imran's bar graph, Q1
S["M3.S21.T21.C90"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the bar graph shows the monthly spending of Imran's family on six items. We need the items with the highest and the second highest spending.",
        r"The idea: a taller bar means more money. Here $1$ unit length stands for ₹$200$.",
        r"Read the first three bars: house rent ₹$3000$, food ₹$3400$ and education ₹$800$.",
        r"Read the other three bars: electricity ₹$400$, transport ₹$600$ and miscellaneous ₹$1200$.",
        r"The tallest bar is food, at ₹$3400$.",
        r"The next tallest bar is house rent, at ₹$3000$. The one after it is much shorter, at ₹$1200$.",
    ],
    answer=r"Imran's family spends the most on food (₹$3400$) and the second most on house rent (₹$3000$).",
)

# Imran's bar graph, Q2
S["M3.S21.T21.C92"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to check whether the money spent on electricity is one-half of the money spent on education.",
        r"Read the two bars: education is ₹$800$ and electricity is ₹$400$.",
        r"One-half of a number means the number divided into $2$ equal parts: $800 \div 2 = 400$.",
        r"This is the same as the ₹$400$ spent on electricity.",
        r"Check with the bar heights, where $1$ unit is ₹$200$: education is $800 \div 200 = 4$ units and electricity is $400 \div 200 = 2$ units. Two units are half of four units.",
    ],
    answer=r"Yes, the cost of electricity, ₹$400$, is exactly one-half of the cost of education, ₹$800$.",
)

# Figure it Out 4.4, Q9: free time activities
S["M3.S22.T22.C112"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $120$ students chose: playing $45$, reading story books $30$, watching TV $20$, listening to music $10$ and painting $15$. We have to draw a bar graph and compare.",
        r"Draw a horizontal line for the preferred activity and a vertical line for the number of students.",
        r"Take $1$ unit length $= 5$ students. Mark $0, 5, 10, 15$ and so on up to $50$ at equal gaps on the vertical line.",
        r"Height of the bar for playing: $45 \div 5 = 9$ units.",
        r"Heights for reading story books and watching TV: $30 \div 5 = 6$ units and $20 \div 5 = 4$ units.",
        r"Heights for listening to music and painting: $10 \div 5 = 2$ units and $15 \div 5 = 3$ units.",
        r"Draw five bars of the same width with equal gaps between them, using these heights, and write the name of the activity below each bar.",
        r"Leave out playing and compare the other bars: $6$ units is the greatest among $6, 4, 2$ and $3$. This is the bar for reading story books, with $30$ students.",
        r"Check: $45 + 30 + 20 + 10 + 15 = 120$, which is the number of students surveyed.",
    ],
    answer=r"In the bar graph the bars are $9, 6, 4, 2$ and $3$ units high, and other than playing, reading story books is preferred by the most students ($30$).",
)

# Figure it Out 4.4, Q11: mistakes in the tiger graph
S["M3.S22.T22.C116"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the table gives the number of tigers as $1400$ in $2006$, $1700$ in $2010$, $2200$ in $2014$, $3000$ in $2018$ and $3700$ in $2022$. Some bars do not match.",
        r"The idea: each bar must end at its number on the bottom scale. The scale has lines at $0, 1000, 2000, 3000$ and $4000$.",
        r"The bar for $2006$ ends at about $800$ but should show $1400$. It is too short by $1400 - 800 = 600$.",
        r"The bar for $2010$ ends at about $1500$ but should show $1700$. It is too short by $1700 - 1500 = 200$.",
        r"The bar for $2014$ ends at about $2900$ but should show $2200$. It is too long by $2900 - 2200 = 700$.",
        r"The bar for $2018$ ends at about $2200$ but should show $3000$. It is too short by $3000 - 2200 = 800$.",
        r"The bar for $2022$ ends at about $3700$, which matches the table. So it is correct.",
        r"To fix the graph, divide each gap of $1000$ into $10$ equal parts of $100$ tigers.",
        r"End the $2006$ bar $4$ parts after $1000$, the $2010$ bar $7$ parts after $1000$, the $2014$ bar $2$ parts after $2000$ and the $2018$ bar exactly at $3000$.",
        r"Check: the corrected bars grow longer every time, just like the numbers $1400, 1700, 2200, 3000$ and $3700$ in the table.",
    ],
    answer=r"The bars for $2006$, $2010$, $2014$ and $2018$ are wrong; they should be redrawn to show $1400$, $1700$, $2200$ and $3000$ tigers, while the bar for $2022$ is correct at $3700$.",
)

# Figure it Out 4.1, Q2: most popular game
S["M1.S4.T4.C10"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the list gives the favourite game of each of $31$ children. We have to find the game chosen by the most children.",
        r"The idea: count how many names go with each game and put the counts in a table.",
        r"Hockey: Jubimon, Imon, Rehana, Leela, Afshan, Gurpreet, Navjot and Ananya. That is $8$ children.",
        r"Kabaddi: Mehnoor, Simran, Ankita, Arsh, Sarah and Anaya, which is $6$. Cricket: Yuvraj, Tahira, Keerat, Bhavya, Soumya and Hardik, which is $6$.",
        r"Satoliya (Pittu): Nand, Pushkal, Jivika, Jivisha and Hemal, which is $5$. Football: Kompal, Rajesh, Thara and Debabrata, which is $4$. Badminton: Aarna and Densy, which is $2$.",
        r"Check the total: $8 + 6 + 6 + 5 + 4 + 2 = 31$, so every child is counted once.",
        r"The largest count is $8$, and it belongs to hockey.",
    ],
    answer=r"Hockey is the most popular game in their class, chosen by $8$ children.",
)
