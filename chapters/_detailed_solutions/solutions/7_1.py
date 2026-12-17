S = {}

# ---------------------------------------------------------------- Figure it Out 1.1
S["M1.S4.T4.C15"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: Chintamani had about $75{,}000$ people, and we have to find how far this is below one lakh.",
        r"Write one lakh in figures: it is $1{,}00{,}000$, which is $1$ followed by $5$ zeros.",
        r"The idea: 'how much less' asks for the gap between two numbers, so we subtract the smaller number from the larger one.",
        r"Subtract: $1{,}00{,}000 - 75{,}000 = 25{,}000$.",
        r"Check by counting up: from $75{,}000$ to $80{,}000$ is $5{,}000$, and from $80{,}000$ to $1{,}00{,}000$ is $20{,}000$.",
        r"The two jumps together give $5{,}000 + 20{,}000 = 25{,}000$, which matches the subtraction.",
    ],
    answer=r"$75{,}000$ is $25{,}000$ less than one lakh.",
)

S["M1.S4.T4.C17"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the estimated population in $2024$ is $1{,}06{,}000$, and we have to find how far this is above one lakh.",
        r"Write one lakh in figures: it is $1{,}00{,}000$.",
        r"The idea: 'how much more' asks for the gap between two numbers, so we subtract the smaller number from the larger one.",
        r"Subtract: $1{,}06{,}000 - 1{,}00{,}000 = 6{,}000$.",
        r"Check by adding the gap back to one lakh: $1{,}00{,}000 + 6{,}000 = 1{,}06{,}000$.",
    ],
    answer=r"$1{,}06{,}000$ is $6{,}000$ more than one lakh.",
)

S["M1.S4.T4.C19"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the population was about $75{,}000$ in $2011$ and is estimated to be $1{,}06{,}000$ in $2024$. We have to find how much it grew.",
        r"The idea: an increase is the later number minus the earlier number.",
        r"Subtract: $1{,}06{,}000 - 75{,}000 = 31{,}000$.",
        r"Check in two jumps through one lakh: from $75{,}000$ to $1{,}00{,}000$ is $25{,}000$, and from $1{,}00{,}000$ to $1{,}06{,}000$ is $6{,}000$.",
        r"The two jumps together give $25{,}000 + 6{,}000 = 31{,}000$, which matches the subtraction.",
    ],
    answer=r"The population of Chintamani increased by $31{,}000$ from $2011$ to $2024$.",
)

# ---------------------------------------------------------------- Getting a feel for large numbers
S["M1.S6.T6.C24"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: Somu is $1$ metre tall and each floor is about $4$ times as high as he is. We have to find the height of the whole building.",
        r"Look at the picture of the building: it has $10$ equal floors.",
        r"Height of one floor: $4 \times 1 = 4$ m.",
        r"The idea: all the floors are equal, so the height of the building is the number of floors multiplied by the height of one floor.",
        r"Height of the building: $10 \times 4 = 40$ m.",
    ],
    answer=r"The approximate height of Somu's building is $40$ m.",
)

S["M1.S6.T6.C26"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to compare the Statue of Unity with Somu's building and find the difference in their heights.",
        r"Somu's building has $10$ floors of $4$ m each, so its height is $10 \times 4 = 40$ m.",
        r"The height of the Statue of Unity is about $180$ m.",
        r"Compare: $180 > 40$, so the statue is taller.",
        r"To find how much taller, subtract the smaller height from the larger one: $180 - 40 = 140$ m.",
        r"Check: $40 + 140 = 180$ m, which is the height of the statue.",
    ],
    answer=r"The Statue of Unity is taller than Somu's building, by about $140$ m.",
)

S["M1.S6.T6.C28"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find how much higher the Kunchikal waterfall is than Somu's building.",
        r"Somu's building has $10$ floors of $4$ m each, so its height is $10 \times 4 = 40$ m.",
        r"The waterfall drops from a height of about $450$ m.",
        r"The idea: 'how much taller' is the difference between the two heights, so we subtract.",
        r"Subtract: $450 - 40 = 410$ m.",
        r"Check: $40 + 410 = 450$ m, which is the height of the waterfall.",
    ],
    answer=r"The Kunchikal waterfall is about $410$ m taller than Somu's building.",
)

S["M1.S6.T6.C30"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find how many floors Somu's building needs so that it reaches the height of the waterfall, which is about $450$ m.",
        r"Each floor is about $4 \times 1 = 4$ m high, because it is about $4$ times Somu's height.",
        r"The idea: the number of floors is the number of times $4$ m fits into $450$ m, so we divide.",
        r"$4$ m fits into $450$ m $112$ whole times, because $112 \times 4 = 448$.",
        r"This leaves $450 - 448 = 2$ m still to be covered.",
        r"So $112$ floors are a little too short, and one more floor is needed: $112 + 1 = 113$ floors.",
        r"Check: $113 \times 4 = 452$ m, which is just a little more than $450$ m.",
    ],
    answer=r"Somu's building should have about $113$ floors to be as high as the waterfall.",
)

# ---------------------------------------------------------------- Figure it Out 1.2
S["M2.S17.T17.C73"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to compare each number with the smallest number of button clicks needed to make it, and look for a pattern.",
        r"For $8300$: $8300 = 8 \times 1000 + 3 \times 100$, so the clicks are $8 + 3 = 11$.",
        r"For $40{,}629$: $40{,}629 = 4 \times 10{,}000 + 6 \times 100 + 2 \times 10 + 9 \times 1$, so the clicks are $4 + 6 + 2 + 9 = 21$.",
        r"For $56{,}354$: $56{,}354 = 5 \times 10{,}000 + 6 \times 1000 + 3 \times 100 + 5 \times 10 + 4 \times 1$, so the clicks are $5 + 6 + 3 + 5 + 4 = 23$.",
        r"For $66{,}666$: $66{,}666 = 6 \times 10{,}000 + 6 \times 1000 + 6 \times 100 + 6 \times 10 + 6 \times 1$, so the clicks are $6 + 6 + 6 + 6 + 6 = 30$.",
        r"For $3{,}67{,}813$: $3{,}67{,}813 = 3 \times 1{,}00{,}000 + 6 \times 10{,}000 + 7 \times 1000 + 8 \times 100 + 1 \times 10 + 3 \times 1$, so the clicks are $3 + 6 + 7 + 8 + 1 + 3 = 28$.",
        r"See the pattern: in every case, the number of clicks of each button is the digit in that place, so the total number of clicks is the sum of the digits.",
        r"Why this happens: $10$ clicks of a smaller button can be replaced by $1$ click of the next bigger button, which saves clicks. So for these numbers the shortest way never clicks a button more than $9$ times.",
    ],
    answer=r"For each of these numbers, the smallest number of button clicks is equal to the sum of its digits.",
)

# ---------------------------------------------------------------- Indian and International systems
S["M3.S19.T19.C81"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to write a thousand lakh in figures and count its zeros.",
        r"One lakh is $1{,}00{,}000$, which has $5$ zeros.",
        r"A thousand lakh means $1000$ groups of one lakh: $1000 \times 1{,}00{,}000 = 10{,}00{,}00{,}000$.",
        r"Count the zeros: $3$ zeros come from $1000$ and $5$ zeros come from one lakh, so there are $3 + 5 = 8$ zeros.",
        r"Check: $100$ lakh make $1$ crore, so $1000$ lakh make $10$ crore, and $10$ crore is $10{,}00{,}00{,}000$.",
    ],
    answer=r"A thousand lakh has $8$ zeros.",
)

S["M3.S19.T19.C83"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to write a hundred thousand in figures and count its zeros.",
        r"One thousand is $1{,}000$, which has $3$ zeros.",
        r"A hundred thousand means $100$ groups of one thousand: $100 \times 1{,}000 = 1{,}00{,}000$.",
        r"Count the zeros: $2$ zeros come from $100$ and $3$ zeros come from $1{,}000$, so there are $2 + 3 = 5$ zeros.",
        r"Notice that $1{,}00{,}000$ is the number we call one lakh.",
    ],
    answer=r"A hundred thousand has $5$ zeros.",
)

# ---------------------------------------------------------------- Populations of cities
S["M4.S26.T26.C114"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a title should tell in a few words what the table is about.",
        r"Look at the column headings: they are Rank, City, Population in $2011$ and Population in $2001$.",
        r"Look at the rows: they list $20$ cities of India, such as Mumbai, New Delhi, Bengaluru and Patna.",
        r"So the table tells us what the populations of these Indian cities were in two different years, $2001$ and $2011$.",
        r"A good title must therefore mention three things: population, Indian cities and the two years.",
    ],
    answer=r"An appropriate title is 'Population of some Indian cities in $2001$ and $2011$'; other titles that say the same thing are also correct.",
)

S["M4.S26.T26.C118"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: for each city, the increase is its population in $2011$ minus its population in $2001$. We have to find the largest increase.",
        r"Look first at the cities where the two populations are far apart.",
        r"Bengaluru: $84{,}25{,}970 - 43{,}01{,}326 = 41{,}24{,}644$.",
        r"Hyderabad: $68{,}09{,}970 - 36{,}37{,}483 = 31{,}72{,}487$.",
        r"Ahmedabad: $55{,}70{,}585 - 35{,}20{,}085 = 20{,}50{,}500$.",
        r"Surat: $44{,}67{,}797 - 24{,}33{,}835 = 20{,}33{,}962$.",
        r"Vadodara: $35{,}52{,}371 - 16{,}90{,}000 = 18{,}62{,}371$.",
        r"New Delhi: $1{,}10{,}07{,}835 - 98{,}79{,}172 = 11{,}28{,}663$.",
        r"In all the other cities the increase is less than $8$ lakh, and in Kolkata the population went down.",
        r"Compare the increases: $41{,}24{,}644$ is the largest of them, and it belongs to Bengaluru.",
    ],
    answer=r"Bengaluru's population increased the most between $2001$ and $2011$, by $41{,}24{,}644$, which is about $41$ lakh.",
)

S["M4.S26.T26.C120"] = dict(
    status="updated",
    note="'Almost doubled' is a judgement: the four listed cities are about 1.84 to 2.1 times; Pimpri-Chinchwad (about 1.7 times) is named in the steps as the next closest, not counted.",
    steps=[
        r"Understand the question: a population has almost doubled if the figure for $2011$ is close to $2$ times the figure for $2001$, or more than that.",
        r"We work with figures rounded to the nearest lakh, since the question asks for approximate answers.",
        r"Bengaluru: double of $43$ lakh is $2 \times 43 = 86$ lakh, and in $2011$ it had about $84$ lakh, which is very close.",
        r"Hyderabad: double of $36$ lakh is $2 \times 36 = 72$ lakh, and in $2011$ it had about $68$ lakh, which is close.",
        r"Surat: double of $24$ lakh is $2 \times 24 = 48$ lakh, and in $2011$ it had about $45$ lakh, which is close.",
        r"Vadodara: double of $17$ lakh is $2 \times 17 = 34$ lakh, and in $2011$ it had about $36$ lakh, so it has even slightly more than doubled.",
        r"Pimpri-Chinchwad comes next: double of $10$ lakh is $20$ lakh, but it reached only about $17$ lakh. That is about $1$ and $\frac{7}{10}$ times, so we do not count it as almost doubled.",
        r"Ahmedabad is further still: double of $35$ lakh is $70$ lakh, but it reached only about $56$ lakh. All the remaining cities grew to less than one and a half times their population of $2001$.",
    ],
    answer=r"Yes, the populations of Bengaluru, Hyderabad, Surat and Vadodara have almost doubled, and Vadodara's has even more than doubled.",
)

S["M4.S26.T26.C122"] = dict(
    status="updated",
    note="The steps now approximate first (about 7 times), then give the closer value 7.39 of the old answer.",
    steps=[
        r"Understand the question: we use the latest figures, for $2011$. Mumbai had $1{,}24{,}42{,}373$ people and Patna had $16{,}84{,}222$. We have to find a number that makes Patna's population close to Mumbai's when we multiply by it.",
        r"The question asks for an approximation, so we round to the nearest lakh. Mumbai had about $124$ lakh people and Patna about $17$ lakh.",
        r"Try $7$ times: $17 \times 7 = 119$, so we get about $119$ lakh.",
        r"Try $8$ times: $17 \times 8 = 136$, so we get about $136$ lakh.",
        r"Compare: $124 - 119 = 5$ and $136 - 124 = 12$. So $7$ times is much nearer to Mumbai's $124$ lakh.",
        r"For a closer value, use the actual figures: $16{,}84{,}222 \times 7 = 1{,}17{,}89{,}554$. This is short by $1{,}24{,}42{,}373 - 1{,}17{,}89{,}554 = 6{,}52{,}819$.",
        r"One hundredth of Patna's population is about $16{,}842$, and $39$ such hundredths make $39 \times 16{,}842 = 6{,}56{,}838$. This is very close to what was short.",
        r"So a closer multiplier is $7$ and $\frac{39}{100}$, that is, $7\frac{39}{100}$, also written as $7.39$.",
    ],
    answer=r"We should multiply Patna's population by about $7$ to get close to Mumbai's population; a closer value is about $7.39$.",
)

# ---------------------------------------------------------------- A multiplication shortcut
S["M5.S28.T28.C127"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to explain, using what multiplying and dividing mean, why $\times 5$ gives the same result as $\div 2$ followed by $\times 10$.",
        r"The key fact: $5$ is half of $10$, that is, $10 \div 2 = 5$.",
        r"Take an example: $116 \times 5$ can be read as $116$ groups of $5$.",
        r"Put these groups together in pairs. Two groups of $5$ make one group of $10$, because $2 \times 5 = 10$.",
        r"Making pairs means dividing the number of groups by $2$: $116 \div 2 = 58$ pairs.",
        r"Each pair is worth $10$, so the total is $58 \times 10 = 580$.",
        r"Check by multiplying directly: $116 \times 5 = 580$.",
        r"The same idea works for an odd number of groups such as $7$: each group of $5$ is half of a group of $10$, so $7$ groups of $5$ are half of $7$ groups of $10$.",
        r"So $7$ groups of $5$ make $(7 \times 10) \div 2 = 35$, which is the same as $7 \times 5 = 35$.",
    ],
    answer=r"Multiplying by $5$ is the same as dividing by $2$ and multiplying by $10$, because two groups of $5$ make one group of $10$.",
)

# ---------------------------------------------------------------- How long is the product
S["M5.S31.T31.C141"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $2$-digit numbers go from $10$ to $99$. We have to check how many digits the product of two of them can have.",
        r"The idea: smaller numbers give a smaller product and bigger numbers give a bigger product. So we only need to look at the two extreme cases.",
        r"Smallest product: $10 \times 10 = 100$, which has $3$ digits.",
        r"Largest product: $99 \times 99 = 9801$, which has $4$ digits.",
        r"Every other such product lies from $100$ to $9801$, so it has $3$ digits or $4$ digits.",
        r"Both cases really happen: $20 \times 30 = 600$ has $3$ digits, and $50 \times 40 = 2000$ has $4$ digits.",
    ],
    answer=r"Yes, Roxie is correct: the product of two $2$-digit numbers always has $3$ or $4$ digits.",
)

S["M5.S31.T31.C143"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: there are $90$ numbers with $2$ digits, from $10$ to $99$. Multiplying every pair of them would mean thousands of multiplications.",
        r"A better idea: a bigger product never has fewer digits than a smaller one. So only the smallest and the largest possible products matter.",
        r"Smallest product: $10 \times 10 = 100$, so no product has fewer than $3$ digits.",
        r"For the largest side, use an easy number just above $99$: every $2$-digit number is less than $100$, so every product is less than $100 \times 100 = 10{,}000$.",
        r"A number less than $10{,}000$ has at most $4$ digits.",
        r"So two easy multiplications prove the claim for all the pairs at once: every product has $3$ or $4$ digits.",
    ],
    answer=r"We do not need to try all the multiplications; a better way is to check only the smallest and the largest possible products.",
)

S["M5.S31.T31.C145"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $3$-digit numbers go from $100$ to $999$. We have to see whether the product of two of them can be as small as a $4$-digit number.",
        r"The idea: the smallest product comes from the two smallest numbers.",
        r"Smallest product: $100 \times 100 = 10{,}000$.",
        r"$10{,}000$ already has $5$ digits, and every other such product is bigger than this.",
        r"The largest $4$-digit number is $9999$, and $9999 < 10{,}000$. So no product can have $4$ digits.",
        r"For the other end, $999 \times 999 = 9{,}98{,}001$ has $6$ digits, so these products have $5$ or $6$ digits.",
    ],
    answer=r"No, the product of two $3$-digit numbers can never be a $4$-digit number, because even the smallest product, $10{,}000$, has $5$ digits.",
)

S["M5.S31.T31.C147"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to see whether a $4$-digit number times a $2$-digit number can have $5$ digits.",
        r"The idea: to get the fewest digits, take the smallest possible numbers.",
        r"The smallest $4$-digit number is $1000$ and the smallest $2$-digit number is $10$.",
        r"Multiply them: $1000 \times 10 = 10{,}000$, which has $5$ digits. One such example is enough to show that it can happen.",
        r"It does not happen every time: $9999 \times 99 = 9{,}89{,}901$ has $6$ digits.",
        r"So the product of a $4$-digit number and a $2$-digit number has $5$ or $6$ digits.",
    ],
    answer=r"Yes, it can give a $5$-digit number; for example, $1000 \times 10 = 10{,}000$.",
)

# ---------------------------------------------------------------- Did you ever wonder
S["M6.S35.T35.C186"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we travel $1000$ km every day. We have to find how long the journey to the Sun takes and compare it with a lifetime.",
        r"The distance between the Earth and the Sun is about $2100 \times 70{,}000 = 14{,}70{,}00{,}000$ km.",
        r"Days needed: divide the whole distance by the distance covered in one day, $14{,}70{,}00{,}000 \div 1000 = 1{,}47{,}000$ days.",
        r"Change days into years, taking $1$ year as $365$ days. First, $400$ years are $400 \times 365 = 1{,}46{,}000$ days.",
        r"Days left after $400$ years: $1{,}47{,}000 - 1{,}46{,}000 = 1{,}000$ days.",
        r"In these days there are $2$ more full years, which use $2 \times 365 = 730$ days.",
        r"Days still left: $1{,}000 - 730 = 270$ days. So the journey takes $402$ years and $270$ days, which is about $403$ years.",
        r"Even a long lifetime of $100$ years has only $100 \times 365 = 36{,}500$ days, and $36{,}500 < 1{,}47{,}000$.",
    ],
    answer=r"No, we cannot reach the Sun in a lifetime, because at $1000$ km every day the journey takes about $403$ years.",
)

# ---------------------------------------------------------------- Figure it Out 1.6
S["M6.S36.T36.C194"] = dict(
    status="updated",
    note="61 letters is right when the name is written with 'lakhs', as in the question's own example and as the old answer says (with 'lakh' it would be 60). More than one number gives 61.",
    steps=[
        r"Understand the question: we need a $7$-digit number whose name in words has the most letters. As in the example, we count only letters and write 'lakhs'.",
        r"Split the name into four parts: the lakhs part, the thousands part, the hundreds part and the last two digits. We make each part as long as possible.",
        r"Longest name for a number below $100$: 'seventy' has $7$ letters, and 'three', 'seven' and 'eight' have $5$ letters each. So 'seventy seven' has $7 + 5 = 12$ letters, and no other such name is longer.",
        r"Lakhs part: 'seventy seven lakhs' has $12 + 5 = 17$ letters.",
        r"Thousands part: 'seventy seven thousand' has $12 + 8 = 20$ letters.",
        r"Hundreds part: 'seven hundred' has $5 + 7 = 12$ letters.",
        r"Last two digits: 'seventy seven' has $12$ letters.",
        r"Add the four parts: $17 + 20 + 12 + 12 = 61$ letters.",
        r"Put the parts together. The number name is: Seventy seven lakhs seventy seven thousand seven hundred seventy seven.",
        r"In digits this number is $77{,}77{,}777$. Some other numbers, such as $73{,}73{,}373$, also have $61$ letters.",
    ],
    answer=r"One such number name is Seventy seven lakhs seventy seven thousand seven hundred seventy seven, for $77{,}77{,}777$, with $61$ letters, the greatest possible number.",
)

S["M6.S36.T36.C198"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the number $12345123451234512345$ has $20$ digits. We strike out $10$, so $10$ digits remain in their old order.",
        r"The idea: all the answers have $10$ digits, so the best one has the biggest possible digit on the left, then the biggest possible next digit, and so on.",
        r"First digit: the biggest digit is $5$. Strike out the $1, 2, 3, 4$ in front of the first $5$. We have now struck out $4$ digits.",
        r"Second digit: we can make it $5$ as well. Strike out the next $1, 2, 3, 4$ in front of the second $5$. We have now struck out $4 + 4 = 8$ digits.",
        r"We can strike out only $10 - 8 = 2$ more digits. The digits left to work on are $1234512345$.",
        r"Third digit: a $5$ or a $4$ would need more than $2$ strikes here. The best we can reach is $3$, so strike out $1$ and $2$.",
        r"All $10$ strikes are now used, so keep the remaining digits $34512345$ as they are.",
        r"Write the kept digits in order: $55$ followed by $34512345$, which is $5534512345$.",
    ],
    answer=r"The largest number that can remain after striking out $10$ digits is $5534512345$.",
)

S["M6.S36.T36.C206"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find how many groups of one lakh make one billion.",
        r"One billion is $1$ followed by $9$ zeros. In the Indian system it is written $1{,}00{,}00{,}00{,}000$, which is $100$ crore.",
        r"We know that $1$ crore is equal to $100$ lakh.",
        r"So $100$ crore is equal to $100 \times 100 = 10{,}000$ lakh.",
        r"Check: $10{,}000 \times 1{,}00{,}000 = 1{,}00{,}00{,}00{,}000$, which is one billion.",
    ],
    answer=r"$10{,}000$ lakhs make one billion.",
)
