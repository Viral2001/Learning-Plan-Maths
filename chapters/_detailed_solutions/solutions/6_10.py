S = {}

# ---------------------------------------------------------------------------------------------- Building of Fun
S["M1.S9.T9.C35"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: Basant is on the ground floor, Floor $0$, and presses $+3$ by mistake. We have to find a press that cancels it.",
        r"The idea: the $+$ button moves the lift up and the $-$ button moves it down. To cancel a movement, we move the same number of floors the opposite way.",
        r"Pressing $+3$ takes the lift $3$ floors up from Floor $0$, towards Floor $+3$.",
        r"To undo this, the lift must come $3$ floors down, so Basant should press $-3$.",
        r"Writing both presses as one expression: $(+3) + (-3) = 0$. So he stays on the ground floor.",
        r"Because $+3$ and $-3$ together make no change, $-3$ is called the inverse of $+3$.",
    ],
    answer=r"He can press $-3$, which cancels $+3$ and keeps him on the ground floor, because $(+3) + (-3) = 0$.",
)

S["M1.S7.T7.C25"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we start on Floor $+2$, which is the Art Centre, and press $-3$. We have to find the floor we reach and write the expression.",
        r"The rule: Starting Floor $+$ Movement $=$ Target Floor.",
        r"The starting floor is $+2$ and the movement is $-3$, so the expression is $(+2) + (-3)$.",
        r"The press $-3$ means going $3$ floors down. The first floor down from $+2$ is $+1$.",
        r"The second floor down is $0$, the ground floor.",
        r"The third floor down is $-1$. So $(+2) + (-3) = -1$.",
        r"Floor $-1$ is the Toy Store. Check: going $3$ floors back up gives $(-1) + (+3) = +2$, where we started.",
    ],
    answer=r"You will reach Floor $-1$, the Toy Store, and the expression is $(+2) + (-3) = -1$.",
)

S["M1.S11.T11.C48"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to decide which statement is true, $-3$ is less than $-4$ or $-4$ is less than $-3$.",
        r"The idea: in the Building of Fun, the lower floor has the smaller number.",
        r"Floor $-3$ is $3$ floors below the ground floor.",
        r"Floor $-4$ is $4$ floors below the ground floor, so it is one floor further down than Floor $-3$.",
        r"Check with the lift: from Floor $-4$ you must press $+1$, which means go up, to reach Floor $-3$.",
        r"So $-4$ is the smaller number and we write $-4 < -3$. The other choice, which makes $-3$ the smaller one, is wrong.",
        r"The same fact can also be written the other way round as $-3 > -4$.",
    ],
    answer=r"We should write $-4 < -3$, because Floor $-4$ is lower than Floor $-3$.",
)

# ---------------------------------------------------------------------------------------------- Number line
S["M2.S22.T22.C91"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we stand at $5$ on the number line and want to reach $9$. We have to find how far to travel.",
        r"The idea: Starting Number $+$ Movement $=$ Target Number. Moving right is positive and moving left is negative.",
        r"The number $9$ is to the right of $5$, so we move forward, to the right.",
        r"Count the hops of one unit: $5$ to $6$, $6$ to $7$, $7$ to $8$ and $8$ to $9$. That is $4$ steps.",
        r"As a subtraction, Target Number $-$ Starting Number gives the movement: $9 - 5 = 4$.",
        r"Check: $5 + 4 = 9$, which is the number we wanted.",
    ],
    answer=r"From $5$ you must travel $4$ steps forward, to the right, to reach $9$.",
)

S["M2.S22.T22.C93"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we stand at $9$ on the number line and want to reach $3$. We have to find the movement needed.",
        r"The idea: the number $3$ is to the left of $9$, so we move backward. A backward movement is negative.",
        r"Count the hops of one unit to the left: $9$ to $8$, $8$ to $7$, $7$ to $6$, $6$ to $5$, $5$ to $4$ and $4$ to $3$.",
        r"That is $6$ hops to the left, so the movement is $-6$.",
        r"As a subtraction, Target Number $-$ Starting Number gives the movement: $3 - 9 = -6$.",
        r"Check: $9 + (-6) = 3$, which is the number we wanted.",
    ],
    answer=r"You must travel $6$ steps backward, to the left, which is a movement of $-6$.",
)

S["M2.S22.T22.C95"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we stand at $3$ on the number line and want to reach $-2$. We have to find how far to travel and in which direction.",
        r"The idea: $-2$ is to the left of $3$, so we move backward. We can cut the journey into two parts at $0$.",
        r"First part, from $3$ to $0$: this is $3$ steps to the left.",
        r"Second part, from $0$ to $-2$: this is $2$ more steps to the left.",
        r"Add the two parts: $3 + 2 = 5$ steps to the left.",
        r"Backward movement is negative, so the movement is $-5$.",
        r"As a subtraction, Target Number $-$ Starting Number gives $(-2) - 3 = -5$.",
        r"Check: $3 + (-5) = -2$, which is the number we wanted.",
    ],
    answer=r"You must travel $5$ steps backward, which is a movement of $-5$, to go from $3$ to $-2$.",
)

S["M2.S23.T23.C99"] = dict(
    status="updated",
    note="This question depends on the numbers marked in the question before it; the solution uses -7, -3 and -1, as the old answer and the video do, and says other marks are possible.",
    steps=[
        r"Understand the question: on a number line from $-10$ to $10$ we have marked three positive and three negative numbers. Now we write the three negative ones in the boxes.",
        r"The idea: negative numbers are on the left side of $0$, and each one is written with a minus sign.",
        r"Suppose the three marks on the left of $0$ are $7$ steps, $3$ steps and $1$ step away from $0$.",
        r"The mark $7$ steps to the left of $0$ is $-7$.",
        r"The mark $3$ steps to the left of $0$ is $-3$.",
        r"The mark $1$ step to the left of $0$ is $-1$.",
        r"Written from smallest to greatest they are in order: $-7 < -3 < -1$.",
        r"Any three negative numbers could have been marked, for example $-9$, $-5$ and $-2$, so other correct answers are possible.",
    ],
    answer=r"For the numbers marked here, the three boxes contain $-7$, $-3$ and $-1$.",
)

# ---------------------------------------------------------------------------------------------- Unmarked number line
S["M2.S25.T25.C109"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the unmarked number line shows $0$ and $+85$, with a jump of $-60$ starting at $+85$. We have to find where the jump ends.",
        r"The idea: start at $+85$. Adding $-60$ means moving $60$ units to the left. We do not need to mark every number on the line.",
        r"Take the jump in two parts. First move $50$ to the left: $85 - 50 = 35$.",
        r"Then move the remaining $10$ to the left: $35 - 10 = 25$.",
        r"We have moved $60$ in all and are still on the right of $0$, so the landing point is $+25$.",
        r"So $85 + (-60) = 25$.",
        r"Check: going back $60$ units to the right gives $25 + 60 = 85$, the starting point.",
    ],
    answer=r"The jump ends at $+25$ on the number line, so $85 + (-60) = 25$.",
)

S["M2.S25.T25.C111"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find $(-100) - (+250)$. This is the same as finding the missing number in $250 + ? = -100$.",
        r"The idea: the missing number is the movement needed to go from the starting number $+250$ to the target number $-100$. The target is on the left, so the movement is negative.",
        r"On the unmarked number line, first jump from $+250$ back to $0$. This is a movement of $-250$.",
        r"Then jump from $0$ to $-100$. This is a movement of $-100$.",
        r"Add the two movements: $(-250) + (-100) = -350$.",
        r"So $(-100) - (+250) = -350$.",
        r"Check: $250 + (-350) = -100$, which is the target number.",
    ],
    answer=r"The missing number is $-350$, so $(-100) - (+250) = -350$.",
)

# ---------------------------------------------------------------------------------------------- Tokens
S["M3.S33.T33.C136"] = dict(
    status="updated",
    note="MEDIA: the video calls the negative tokens red, but the answer picture draws them orange with a minus sign. The mathematics in both is right.",
    steps=[
        r"Understand the question: we have to find $(-7) - (-5)$ using tokens.",
        r"The idea: each token with a minus sign stands for $-1$, and subtracting means taking tokens away.",
        r"Put down $7$ negative tokens to show $-7$.",
        r"We have to take away $-5$, which is $5$ negative tokens. There are enough of them, so no zero pairs are needed.",
        r"Cross out $5$ of the negative tokens.",
        r"Count the negative tokens left: $7 - 5 = 2$. They show $-2$.",
        r"So $(-7) - (-5) = -2$.",
        r"Check by adding the inverse: taking away $-5$ is the same as adding $+5$, and $(-7) + (+5) = -2$.",
    ],
    answer=r"$(-7) - (-5) = -2$, because $2$ negative tokens are left in the pile.",
)

# ---------------------------------------------------------------------------------------------- Credits and debits
S["M3.S38.T38.C155"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the bank account starts with ₹$100$, and then ₹$60$ is deposited. We have to find the new balance.",
        r"The idea: a credit is money coming into the account. We count it as a positive number and add it to the balance.",
        r"The starting balance is $100$ rupees and the credit is $+60$ rupees.",
        r"Add them: $100 + 60 = 160$.",
        r"Check: the balance has gone up by $160 - 100 = 60$ rupees, which is exactly the money deposited.",
    ],
    answer=r"Your new bank balance is ₹$160$.",
)

S["M3.S38.T38.C157"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the account started with ₹$100$ and got a credit of ₹$60$. Now an electric bill of ₹$30$ is paid from it. We have to find the balance.",
        r"Balance before paying the bill: $100 + 60 = 160$ rupees.",
        r"The idea: a debit is money going out of the account. We count it as a negative number, here $-30$.",
        r"Add the debit to the balance: $160 + (-30) = 130$.",
        r"This is the same as taking the bill away from the balance: $160 - 30 = 130$.",
        r"Check: $130 + 30 = 160$, the balance before the bill.",
    ],
    answer=r"Your bank balance is now ₹$130$.",
)

S["M3.S38.T38.C161"] = dict(
    status="updated",
    note="The question only makes sense with the earlier entries (including the ₹150 purchase); the solution restates the whole story.",
    steps=[
        r"Understand the question: the account started with ₹$100$, got a credit of ₹$60$, then had debits of ₹$30$ and ₹$150$. Now ₹$200$ is credited. We have to find the balance.",
        r"The idea: credits are positive and debits are negative. We work through the entries in order.",
        r"After the credit of $60$ rupees: $100 + 60 = 160$.",
        r"After the electric bill of $30$ rupees: $160 - 30 = 130$.",
        r"After the major purchase of $150$ rupees: $130 - 150 = -20$. A balance of $-20$ means $20$ rupees are owed to the bank.",
        r"Now add the new credit of $200$ rupees: $(-20) + 200 = 180$.",
        r"This means the first $20$ rupees clear what was owed, and $180$ rupees remain in the account.",
        r"Check: all credits are $100 + 60 + 200 = 360$, all debits are $30 + 150 = 180$, and $360 - 180 = 180$.",
    ],
    answer=r"Your bank balance is now ₹$180$.",
)

# ---------------------------------------------------------------------------------------------- Geographical cross section
S["M3.S41.T41.C175"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the cross section shows seven points, A to G. We have to find which is the highest and which is the lowest.",
        r"The idea: heights are measured from sea level, which is $0$ m. Points above it are positive and points below it are negative. The small dotted lines are $100$ m apart.",
        r"Points above sea level: A is at $+1500$ m, C is at $+300$ m, E is at $+1200$ m and G is at $+100$ m.",
        r"Points below sea level: B is at $-500$ m, D is at $-1200$ m and F is at $-200$ m.",
        r"The highest point has the greatest number: $1500 > 1200 > 300 > 100$, and every positive number is greater than every negative number. So A is the highest.",
        r"The lowest point has the smallest number: $-1200 < -500 < -200$. So D is the lowest, the farthest below sea level.",
        r"Check with the picture: A is the topmost dot and D is the bottommost dot.",
    ],
    answer=r"The highest point is A, at $1500$ m above sea level, and the lowest point is D, at $1200$ m below sea level, written as $-1200$ m.",
)

S["M3.S41.T41.C179"] = dict(
    status="updated",
    note="Height kept as 8848 m, as in the video; the solution also mentions the 2020 survey figure of 8848.86 m (about 8849 m).",
    steps=[
        r"Understand the question: we have to name the highest point above sea level on the whole Earth and give its height.",
        r"The idea: this height is measured from sea level, which is $0$ m, and not from the foot of the mountain. A point above sea level has a positive height.",
        r"The highest mountains on land are in the Himalayas. The tallest peak there, and on Earth, is Mount Everest, on the border of Nepal and China.",
        r"Its summit is about $8848$ m above sea level, which is written as $+8848$ m.",
        r"A survey in $2020$ measured it as $8848.86$ m, so you may also see the height written as about $8849$ m.",
    ],
    answer=r"The highest point above sea level on Earth is the top of Mount Everest, about $8848$ m above sea level.",
)

# ---------------------------------------------------------------------------------------------- Explorations
S["M4.S45.T45.C194"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the second grid has eight numbers around an empty centre. We have to add each side and find the border sum.",
        r"The idea: the two rows on the edge (top and bottom) and the two columns on the edge (left and right) should all give the same total, called the border sum.",
        r"The top row is $5$, $-3$, $-5$; the bottom row is $-8$, $-2$, $7$; the middle row has $0$ on the left and $-5$ on the right.",
        r"Top row: $5 + (-3) = 2$, and then $2 + (-5) = -3$.",
        r"Bottom row: $(-8) + (-2) = -10$, and then $(-10) + 7 = -3$.",
        r"Left column has $5$, $0$, $-8$: $5 + 0 = 5$, and then $5 + (-8) = -3$.",
        r"Right column has $-5$, $-5$, $7$: $(-5) + (-5) = -10$, and then $(-10) + 7 = -3$.",
        r"All four totals are the same, $-3$.",
    ],
    answer=r"The top row, bottom row, left column and right column each add up to $-3$, so the border sum is $-3$.",
)

S["M4.S47.T47.C209"] = dict(
    status="updated",
    note="",
    steps=[
        r"The game: circle any number and strike out its row and its column. Circle another number that is not struck out, and go on till none is left. Then add the circled numbers.",
        r"Orange grid, row by row: $7, 10, 13, 16$; then $-2, 1, 4, 7$; then $-11, -8, -5, -2$; then $-20, -17, -14, -11$.",
        r"Blue grid, row by row: $-11, -10, -9, -8$; then $-7, -6, -5, -4$; then $-3, -2, -1, 0$; then $1, 2, 3, 4$.",
        r"Orange grid: circle $7$, $1$, $-5$ and $-11$ one by one along the diagonal from top left, striking out the row and column each time.",
        r"Add them: $7 + 1 = 8$, then $8 + (-5) = 3$, then $3 + (-11) = -8$.",
        r"Blue grid: in the same way circle $-11$, $-6$, $-1$ and $4$.",
        r"Add them: $(-11) + (-6) = -17$, then $(-17) + (-1) = -18$, then $(-18) + 4 = -14$.",
        r"Check with other circles: in the orange grid $16 + (-2) + (-8) + (-14) = -8$, and in the blue grid $(-8) + (-7) + (-2) + 3 = -14$.",
        r"Why the orange total never changes: the numbers in each row are the first number of that row plus $0$, $3$, $6$ and $9$, column by column.",
        r"The circles use every row once and every column once, so the orange total is always $7 + (-2) + (-11) + (-20) + 0 + 3 + 6 + 9 = -8$.",
        r"In the blue grid the column additions are $0$, $1$, $2$ and $3$, so its total is always $(-11) + (-7) + (-3) + 1 + 0 + 1 + 2 + 3 = -14$.",
    ],
    answer=r"The orange grid gives $-8$ and the blue grid gives $-14$, whichever numbers you circle by the rules.",
)

S["M4.S49.T49.C220"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: two dice each have the faces $-1$, $2$, $-3$, $4$, $-5$, $6$. We have to find the numbers from $-10$ to $12$ that can never be their sum.",
        r"The idea: list every possible sum in three cases: both faces negative, both positive, and one of each. Then see which numbers are missing.",
        r"Both negative, using $-1$, $-3$ and $-5$: the sums are $-2$, $-4$, $-6$, $-8$ and $-10$.",
        r"Both positive, using $2$, $4$ and $6$: the sums are $4$, $6$, $8$, $10$ and $12$.",
        r"One of each, with the positive face $2$: $2 + (-1) = 1$, $2 + (-3) = -1$ and $2 + (-5) = -3$.",
        r"With the positive face $4$: $4 + (-1) = 3$, $4 + (-3) = 1$ and $4 + (-5) = -1$.",
        r"With the positive face $6$: $6 + (-1) = 5$, $6 + (-3) = 3$ and $6 + (-5) = 1$.",
        r"All the possible sums in order are $-10, -8, -6, -4, -3, -2, -1, 1, 3, 4, 5, 6, 8, 10, 12$.",
        r"Going through every integer from $-10$ to $12$, the ones not in this list are $-9, -7, -5, 0, 2, 7, 9, 11$.",
        r"Check by counting: from $-10$ to $12$ there are $10 + 1 + 12 = 23$ integers, and $23 - 15 = 8$ of them are missing.",
    ],
    answer=r"The sums that are not possible are $-9$, $-7$, $-5$, $0$, $2$, $7$, $9$ and $11$.",
)

S["M4.S49.T49.C228"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: with the cards $+1$, $+7$, $+18$, $-5$, $-2$ and $-9$ we have to make an expression whose value is as close to $-30$ as possible.",
        r"The idea: to reach a negative value we move left on the number line. Adding a negative card moves left, and so does subtracting a positive card.",
        r"Start with the big moves: subtracting $+18$ moves $18$ left and adding $-9$ moves $9$ left, which is $18 + 9 = 27$ steps.",
        r"We still need $30 - 27 = 3$ steps to the left.",
        r"Adding $-2$ moves $2$ left and subtracting $+1$ moves $1$ left. So the expression is $(-2) + (-9) - (+18) - (+1)$.",
        r"First add: $(-2) + (-9) = -11$.",
        r"Then subtract $18$: $(-11) - (+18) = -29$.",
        r"Then subtract $1$: $(-29) - (+1) = -30$.",
        r"The value is exactly $-30$, so nothing can be closer. Other expressions also work, for example $(-5) - (+18) - (+7) = -30$.",
    ],
    answer=r"One such expression is $(-2) + (-9) - (+18) - (+1)$, and its value is exactly $-30$.",
)

S["M4.S49.T49.C232"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a string of $100$ tokens repeats the pattern shown. We have to find the total value of all the tokens.",
        r"The idea: a $+$ token is worth $+1$ and a $-$ token is worth $-1$. One of each makes a zero pair, which adds nothing.",
        r"Look at the pattern: $3$ positive tokens and then $2$ negative tokens, again and again. So one block has $5$ tokens.",
        r"Number of blocks in the string: $100 \div 5 = 20$.",
        r"In one block, $2$ zero pairs cancel and $1$ positive token is left, so $(+3) + (-2) = +1$.",
        r"There are $20$ blocks, each worth $+1$, so the value is $20 \times 1 = 20$.",
        r"Check: there are $20 \times 3 = 60$ positive and $20 \times 2 = 40$ negative tokens. After $40$ zero pairs cancel, $60 - 40 = 20$ positive tokens remain.",
    ],
    answer=r"The value of the whole string of $100$ tokens is $+20$.",
)

# ---------------------------------------------------------------------------------------------- Mine and endless lift
S["M2.S20.T20.C84"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to see whether subtracting a negative number gave the same result as adding the matching positive number.",
        r"In the mine, going from level $-50$ up to level $+40$ means climbing $50$ to the ground and $40$ more. So $(+40) - (-50) = +90$, and $(+40) + (+50) = +90$ too.",
        r"Going from level $-55$ to level $+105$ means climbing $55$ and then $105$. So $(+105) - (-55) = +160$, and $(+105) + (+55) = +160$ too.",
        r"Going from level $-200$ to level $+2000$ means climbing $200$ and then $2000$. So $(+2000) - (-200) = +2200$, and $(+2000) + (+200) = +2200$ too.",
        r"It also works when the target is below the ground: from $-50$ to $-90$ the lift goes down $40$. So $(-90) - (-50) = -40$, and $(-90) + (+50) = -40$ too.",
        r"Why it happens: starting at $-50$ instead of at $0$ adds $50$ to the movement needed. That is exactly what adding $+50$ does.",
        r"So in every case, taking away a negative number gives the same result as adding the corresponding positive number.",
    ],
    answer=r"Yes, subtracting a negative number gives the same result as adding the matching positive number, for example $(+40) - (-50) = (+40) + (+50) = +90$.",
)

S["M2.S20.T20.C86"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the infinite lift in the picture is an upright line marked from $-1000$ to $+1000$. We have to say how it is like a number line.",
        r"Zero: the lift has level $0$, the ground, in the middle. A number line also has $0$ in the middle.",
        r"Two sides: positive levels are above $0$ and negative levels are below it. On a number line, positive numbers are to the right of $0$ and negative numbers are to the left.",
        r"Equal gaps: the marks on the lift are equally spaced, $100$ apart, just as the marks on a number line are equally spaced.",
        r"No end: the arrows show that both the lift and the number line go on forever in both directions.",
        r"Movement: going up in the lift is adding a positive number and going down is adding a negative number, just like moving right and left. For example, $(-100) + (+300) = +200$.",
        r"Order: a higher level is a bigger number, just as a number farther to the right is bigger.",
        r"Turn the lift by $90^\circ$ clockwise: the top goes to the right and the bottom to the left, so it becomes a number line.",
    ],
    answer=r"Yes, the infinite lift is an upright number line: it has $0$ in the middle, positive numbers on one side, negative numbers on the other, equal gaps and no end.",
)
