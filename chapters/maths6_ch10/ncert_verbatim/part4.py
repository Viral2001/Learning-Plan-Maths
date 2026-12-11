# Class 6 Chapter 10. Part 4: 10.4 Explorations, 10.5 A Pinch of History, Summary and the game (textbook pages 22-30). Module M4.
import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout"); from engine import L, Q, W
from common import *

BORDER = r"In each grid, the numbers in each of the two rows (the top row and the bottom row) and the numbers in each of the two columns (the leftmost column and the rightmost column) add up to give the same number. We shall call this sum as the 'border sum'. The border sum of the first grid is '$0$'."
STEPS_OF_GAME = [
    r"Circle any number",
    r"Strike out the row and column of the chosen number",
    r"Circle any unstruck number",
    r"When there are no more unstruck numbers, STOP. Add the circled numbers.",
]
EXAMPLE_GAME = r"In the example below, the circled numbers are $-1$, $9$, $-7$, $-2$. If you add them, you get $-1$."
MOVE_RULE = r"After each roll of the two dice, the player can add or subtract them in any order and then move the steps that indicate the result. A positive result means moving towards $+50$ and a negative result means moving towards $-50$."
ONCE = r"Once you understand Brahmagupta's rules, you can do addition and subtraction with any numbers whatsoever—positive, negative, and zero!"

CONTENT = {
    # ================================================================ 10.4 hollow grids
    "M4.S36.T36": [
        L("C173", [
            r"$10.4$ Explorations with Integers",
            r"A hollow integer grid",
            r"[[fig:first_hollow_grid]]",
            r"[[keep:C173.IMG2]]",
            r"There is something special about the numbers in these two grids. Let us explore what that is.",
            r"Top row: $4 + (-1) + (-3) = 0$ and $5 + (-3) + (-5) =$ " + BL,
            r"Bottom row: $(-1) + (-1) + 2 = 0$ and $(-8) + (-2) + 7 =$ " + BL,
            r"Left column: $4 + (-3) + (-1) = 0$ and $5 + 0 + (-8) =$ " + BL,
            r"Right column: $(-3) + 1 + 2 = 0$ and $(-5) + (-5) + 7 =$ " + BL,
        ]),
        L("C174", [
            BORDER,
        ]),
        L("C175", [
            BORDER,
        ]),
    ],
    "M4.S37.T37": [
        Q(old=("C176", "C177"), label="Figure it Out (hollow grids), Q1", cov="10.4.FiO1.Q1", figure_it_out=True,
          q=[r"Do the calculations for the second grid above and find the border sum."],
          a=[r"$-3$, $-3$, $-3$, $-3$"]),
        Q(old=("C178", "C179"), label="Figure it Out (hollow grids), Q2", cov="10.4.FiO1.Q2", figure_it_out=True,
          q=[r"Complete the grids to make the required border sum:",
             r"Border sum is $+4$",
             r"Border sum is $-2$",
             r"Border sum is $-4$"],
          a=[r"One of the ways:",
             r"Border sum $+4$: top row $-10$, $10$, $4$; middle row $5$, $-5$; bottom row $9$, $-10$, $5$",
             r"Border sum $-2$: top row $6$, $8$, $-16$; middle row $11$, $-5$; bottom row $-19$, $-2$, $19$",
             r"Border sum $-4$: top row $7$, $-2$, $-9$; middle row $-3$, $-5$; bottom row $-8$, $-6$, $10$",
             r"Think of other ways."]),
        W(old=("C180", "C181"), label="Figure it Out (hollow grids), Q3", cov="10.4.FiO1.Q3", figure_it_out=True,
          q=[r"For the last grid above, find more than one way of filling the numbers to get border sum $-4$."],
          steps=[
              r"The grid has $7$ in the top left cell and $-5$ in the middle right cell. The top row, bottom row, left column and right column must each add to $-4$.",
              r"First way: choose $-2$ for the top middle cell. Then the top right cell is $-9$, because $7 + (-2) + (-9) = -4$.",
              r"The right column gives the bottom right cell $10$, because $(-9) + (-5) + 10 = -4$.",
              r"Choose $-3$ for the middle left cell. Then the bottom left cell is $-8$, because $7 + (-3) + (-8) = -4$.",
              r"The bottom row gives the bottom middle cell $-6$, because $(-8) + (-6) + 10 = -4$.",
              r"Second way: keep $-3$ in the middle left cell and $-8$ in the bottom left cell, but choose $-8$ for the top right cell.",
              r"Then the top middle cell is $-3$, because $7 + (-3) + (-8) = -4$.",
              r"The right column gives the bottom right cell $9$, because $(-8) + (-5) + 9 = -4$.",
              r"The bottom row gives the bottom middle cell $-5$, because $(-8) + (-5) + 9 = -4$.",
          ],
          answer=r"First way: top row $7$, $-2$, $-9$; middle row $-3$, $-5$; bottom row $-8$, $-6$, $10$. Second way: top row $7$, $-3$, $-8$; middle row $-3$, $-5$; bottom row $-8$, $-5$, $9$."),
        W(old=("C182", "C183"), label="Figure it Out (hollow grids), Q4", cov="10.4.FiO1.Q4", figure_it_out=True,
          q=[r"Which other grids can be filled in multiple ways? What could be the reason?"],
          steps=[
              r"In the grid with border sum $+4$, only $3$ numbers are given. The left column fixes the middle left cell: $(-10) + 5 + 9 = 4$.",
              r"The top right cell can then be chosen freely. If it is $6$, the other cells are $8$, $3$ and $-8$. If it is $4$, they are $10$, $5$ and $-10$.",
              r"In the grid with border sum $-2$, $4$ numbers are given. Each missing number is fixed one after another: $-16$, then $19$, then $-19$, then $11$.",
              r"So that grid can be filled in only one way.",
          ],
          answer=r"The grid with border sum $+4$ can also be filled in multiple ways, but the grid with border sum $-2$ cannot. The reason is that when fewer numbers are given, some cells can be chosen freely."),
        W(old=("C184", "C185"), label="Figure it Out (hollow grids), Q5", cov="10.4.FiO1.Q5", figure_it_out=True,
          q=[r"Make a border integer square puzzle and challenge your classmates."],
          steps=[
              r"Choose a border sum, say $0$.",
              r"Fill the eight outer cells so that every side adds to $0$: top row $3$, $-5$, $2$; middle row $-7$, $1$; bottom row $4$, $-1$, $-3$.",
              r"Check: $3 + (-5) + 2 = 0$, $4 + (-1) + (-3) = 0$, $3 + (-7) + 4 = 0$ and $2 + 1 + (-3) = 0$.",
              r"Hide four numbers. Give only the border sum $0$, with $3$ in the top left, $-5$ in the top middle, $1$ in the middle right and $4$ in the bottom left cell.",
          ],
          answer=r"Sample answer: Border sum $0$, with the clues $3$, $-5$, $1$ and $4$. The hidden numbers are $2$ (top right), $-7$ (middle left), $-1$ (bottom middle) and $-3$ (bottom right)."),
    ],

    # ================================================================ the amazing grid
    "M4.S38.T38": [
        L("C186", [
            r"An amazing grid of numbers!",
            r"Below is a grid having some numbers. Follow the steps as shown until no number is left.",
        ] + STEPS_OF_GAME + [EXAMPLE_GAME]),
        L("C187", [
            EXAMPLE_GAME,
        ]),
        L("C188", [
            r"Follow the steps as shown until no number is left.",
        ] + STEPS_OF_GAME),
    ],
    "M4.S39.T39": [
        W(old=("C189", "C190"), label="Figure it Out (amazing grid), Q1", cov="10.4.FiO2.Q1", figure_it_out=True,
          q=[r"Try afresh, choose different numbers this time. What sum did you get? Was it different from the first time? Try a few more times!"],
          steps=[
              r"Circle one number, strike out its row and column, and repeat. This gives one number from every row and every column.",
              r"First try: circle $4$, $-2$, $7$ and $-10$. Their sum is $4 + (-2) + 7 + (-10) = -1$.",
              r"Second try: circle $0$, $-2$, $2$ and $-1$. Their sum is $0 + (-2) + 2 + (-1) = -1$.",
              r"Third try: circle $9$, $-2$, $2$ and $-10$. Their sum is $9 + (-2) + 2 + (-10) = -1$.",
          ],
          answer=r"Sample answer: The sum is $-1$ every time. It is the same as the first time."),
        Q(old=("C191", "C192"), label="Figure it Out (amazing grid), Q2", cov="10.4.FiO2.Q2", figure_it_out=True,
          q=[r"Play the same game with the grids below. What answer did you get?"],
          a=[r"$-8$, $-14$"]),
        W(old=("C193", "C194"), label="Figure it Out (amazing grid), Q3", cov="10.4.FiO2.Q3", figure_it_out=True,
          q=[r"What could be so special about these grids? Is the magic in the numbers or the way they are arranged or both? Can you make more such grids?"],
          steps=[
              r"Look at the second grid. Every row is the row above it with $4$ added to each number. In the first grid, every row is the row above it with $9$ taken away.",
              r"So each number is made of a part that comes from its row and a part that comes from its column.",
              r"The circled numbers use every row once and every column once. So the same parts are added every time, and the sum cannot change.",
              r"If two numbers in the grid are swapped, this pattern breaks. So the magic is in the way the numbers are arranged.",
              r"To make a new grid, write the row $1$, $2$, $3$. Add $5$ to each number to get the next row, and again for the third row: $6$, $7$, $8$ and $11$, $12$, $13$.",
          ],
          answer=r"Sample answer: The magic is in the way the numbers are arranged: the rows differ from each other by the same amount in every column. The grid with rows $1$, $2$, $3$; $6$, $7$, $8$; $11$, $12$, $13$ always gives $21$."),
    ],

    # ================================================================ integer puzzles
    "M4.S40.T40": [
        L("C195", [
            S_INT,
        ]),
        L("C196", [
            r"Recall that there was no year $0$.",
            S_COMPARE,
        ]),
        L("C197", [
            S_ADD,
            S_COMB,
            S_SUB,
        ]),
    ],
    "M4.S41.T41": [
        Q(old=("C198", "C199"), label="Figure it Out (explorations), Q1", cov="10.4.FiO3.Q1", figure_it_out=True,
          q=[r"Write all the integers between the given pairs, in increasing order.",
             r"a. $0$ and $-7$",
             r"b. $-4$ and $4$",
             r"c. $-8$ and $-15$",
             r"d. $-30$ and $-23$"],
          a=[r"a. $-6$, $-5$, $-4$, $-3$, $-2$, $-1$",
             r"b. $-3$, $-2$, $-1$, $0$, $1$, $2$, $3$",
             r"c. $-14$, $-13$, $-12$, $-11$, $-10$, $-9$",
             r"d. $-29$, $-28$, $-27$, $-26$, $-25$, $-24$"]),
        Q(old=("C200", "C201"), label="Figure it Out (explorations), Q2", cov="10.4.FiO3.Q2", figure_it_out=True,
          q=[r"Give three numbers such that their sum is $-8$."],
          a=[r"One of the combinations is $-5$, $7$, $-10$.",
             r"Think of other combinations."]),
        Q(old=("C202", "C203"), label="Figure it Out (explorations), Q3", cov="10.4.FiO3.Q3", figure_it_out=True,
          q=[r"There are two dice whose faces have these numbers: $-1$, $2$, $-3$, $4$, $-5$, $6$. The smallest possible sum upon rolling these dice is $-10 = (-5) + (-5)$ and the largest possible sum is $12 = (6) + (6)$. Some numbers between $(-10)$ and $(+12)$ are not possible to get by adding numbers on these two dice. Find those numbers."],
          a=[r"$-9$, $-7$, $-5$, $0$, $2$, $7$, $9$, $11$"]),
        Q(old=("C204", "C205"), label="Figure it Out (explorations), Q4", cov="10.4.FiO3.Q4", figure_it_out=True,
          q=[r"Solve these:",
             r"$8 - 13$, $(-8) - (13)$, $(-13) - (-8)$, $(-13) + (-8)$",
             r"$8 + (-13)$, $(-8) - (-13)$, $(13) - 8$, $13 - (-8)$"],
          a=[r"$-5$, $-21$, $-5$, $-21$",
             r"$-5$, $5$, $5$, $21$"]),
        W(old=("C206", "C207"), label="Figure it Out (explorations), Q5", cov="10.4.FiO3.Q5", figure_it_out=True,
          q=[r"Find the years below.",
             r"a. From the present year, which year was it $150$ years ago? " + BL,
             r"b. From the present year, which year was it $2200$ years ago? " + BL,
             r"Hint: Recall that there was no year $0$.",
             r"c. What will be the year $320$ years after $680$ BCE? " + BL],
          steps=[
              r"Take the present year to be $2026$ CE.",
              r"(a) $2026 - 150 = 1876$. So it was the year $1876$ CE.",
              r"(b) Going back $2025$ years from $2026$ CE reaches $1$ CE. There was no year $0$, so $1$ more year back is $1$ BCE. This is $2026$ years in all.",
              r"There are $2200 - 2026 = 174$ more years to go back from $1$ BCE, which reaches $175$ BCE.",
              r"(c) After $680$ BCE the BCE years count down, so $320$ years later is $680 - 320 = 360$ BCE.",
          ],
          answer=r"Sample answer, if the present year is $2026$: a. $1876$ CE b. $175$ BCE c. $360$ BCE"),
        Q(old=("C208", "C209"), label="Figure it Out (explorations), Q6", cov="10.4.FiO3.Q6", figure_it_out=True,
          q=[r"Complete the following sequences:",
             r"a. $(-40)$, $(-34)$, $(-28)$, $(-22)$, " + BL + ", " + BL + ", " + BL,
             r"b. $3$, $4$, $2$, $5$, $1$, $6$, $0$, $7$, " + BL + ", " + BL + ", " + BL,
             r"c. " + BL + ", " + BL + r", $12$, $6$, $1$, $(-3)$, $(-6)$, " + BL + ", " + BL + ", " + BL],
          a=[r"a. $-16$, $-10$, $-4$",
             r"b. $-1$, $8$, $-2$",
             r"c. $27$, $19$, $\ldots$ $-8$, $-9$, $-9$"]),
        Q(old=("C210", "C211"), label="Figure it Out (explorations), Q7", cov="10.4.FiO3.Q7", figure_it_out=True,
          q=[r"Here are six integer cards: $(+1)$, $(+7)$, $(+18)$, $(-5)$, $(-2)$, $(-9)$.",
             r"You can pick any of these and make an expression using addition(s) and subtraction(s).",
             r"Here is an expression: $(+18) + (+1) - (+7) - (-2)$ which gives a value $(+14)$. Now, pick cards and make an expression such that its value is closer to $(-30)$."],
          a=[r"One of the ways is $(-2) + (-9) - (+18) - (+1) = -30$"]),
        Q(old=("C212", "C213"), label="Figure it Out (explorations), Q8", cov="10.4.FiO3.Q8", figure_it_out=True,
          q=[r"The sum of two positive integers is always positive but a (positive integer) $-$ (positive integer) can be positive or negative. What about",
             r"a. (positive) $-$ (negative)",
             r"b. (positive) $+$ (negative)",
             r"c. (negative) $+$ (negative)",
             r"d. (negative) $-$ (negative)",
             r"e. (negative) $-$ (positive)",
             r"f. (negative) $+$ (positive)"],
          a=[r"a. positive",
             r"b. can be positive or negative",
             r"c. negative",
             r"d. can be positive or negative",
             r"e. negative",
             r"f. can be positive or negative"]),
        Q(old=("C214", "C215"), label="Figure it Out (explorations), Q9", cov="10.4.FiO3.Q9", figure_it_out=True,
          q=[r"This string has a total of $100$ tokens arranged in a particular pattern. What is the value of the string?"],
          a=[r"$20$"]),
    ],

    # ================================================================ 10.5 history
    "M4.S42.T42": [
        L("C216", [
            r"$10.5$ A Pinch of History",
            r"Like general fractions, general integers (including zero and the negative numbers) were first conceived of and used in Asia, thousands of years ago, before they eventually spread across the world in more modern times.",
            r"The first known instances of the use of negative numbers occurred in the context of accounting. In one of China's most important mathematical works, The Nine Chapters on Mathematical Art (Jiuzhang Suanshu)—which was completed by the first or second century CE—positive and negative numbers were represented using red and black rods, much like the way we represented them using green and red tokens!",
            r"There was a strong culture of accountancy also in India in ancient times. The concept of credit and debit was written about extensively by Kautilya in his Arthaśhāstra (c. $300$ BCE), including the recognition that an account balance could be negative. The explicit use of negative numbers in the context of accounting is seen in a number of ancient Indian works, including in the Bakśhālī manuscript from around the year $300$ CE, where a negative number was written using a special symbol placed after the number (rather than before the number as we do today).",
            r"The first general treatment of positive numbers, negative numbers, and zero—all on an equal footing as equally-valid numbers on which one can perform the basic operations of addition, subtraction, multiplication, and even division—was given by Brahmagupta in his Brāhma-sphuṭa-siddhānta in the year $628$ CE. Brahmagupta gave clear and explicit rules for operations on all numbers—positive, negative, and zero—that essentially formed the modern way of understanding these numbers that we still use today!",
        ]),
        L("C217", [
            r"Some of Brahmagupta's key rules for addition and subtraction of positive numbers, negative numbers and zero are given below:",
            r"Brahmagupta's Rules for Addition (Brāhma-sphuṭa-siddhānta $18.30$, $628$ CE)",
            r"1. The sum of two positives is positive (e.g., $2 + 3 = 5$).",
            r"2. The sum of two negatives is negative. To add two negatives, add the numbers (without the signs), and then place a minus sign to obtain the result (e.g., $(-2) + (-3) = -5$).",
            r"3. To add a positive number and a negative number, subtract the smaller number (without the sign) from the greater number (without the sign), and place the sign of the greater number to obtain the result (e.g., $-5 + 3 = -2$, $2 + (-3) = -1$ and $-3 + 5 = 2$).",
            r"4. The sum of a number and its inverse is zero (e.g., $2 + (-2) = 0$).",
            r"5. The sum of any number and zero is the same number (e.g., $-2 + 0 = -2$ and $0 + 0 = 0$).",
        ]),
        L("C218", [
            r"Brahmagupta's Rules for Subtraction (Brāhma-sphuṭa-siddhānta $18.31$-$18.32$)",
            r"1. If a smaller positive is subtracted from a larger positive, the result is positive (e.g., $3 - 2 = 1$).",
            r"2. If a larger positive is subtracted from a smaller positive, the result is negative (e.g., $2 - 3 = -1$).",
            r"3. Subtracting a negative number is the same as adding the corresponding positive number (e.g., $2 - (-3) = 2 + 3$).",
            r"4. Subtracting a number from itself gives zero (e.g., $2 - 2 = 0$ and $-2 - (-2) = 0$).",
            r"5. Subtracting zero from a number gives the same number (e.g., $-2 - 0 = -2$ and $0 - 0 = 0$). Subtracting a number from zero gives the number's inverse (e.g., $0 - (-2) = 2$).",
        ]),
        L("C219", [
            ONCE,
        ]),
    ],
    "M4.S43.T43": [
        W(old=("C220", "C221"), label="Figure it Out (Brahmagupta's rules), Q1", cov="10.5.FiO.Q1", figure_it_out=True,
          q=[r"Can you explain each of Brahmagupta's rules in terms of Bela's Building of Fun, or in terms of a number line?"],
          steps=[
              r"In Bela's Building of Fun, a number can be a floor, and a button press is a movement.",
              r"Addition rules $1$ and $2$: two presses in the same direction join up. $2 + 3 = 5$ is $2$ floors up and then $3$ floors up. $(-2) + (-3) = -5$ is $2$ floors down and then $3$ floors down.",
              r"Addition rule $3$: an up press and a down press partly cancel, and the longer one decides the sign. $2 + (-3) = -1$ is $2$ floors up and $3$ floors down, which is $1$ floor down.",
              r"Addition rules $4$ and $5$: a press and its inverse bring you back, $2 + (-2) = 0$. Pressing $0$ means no movement, $-2 + 0 = -2$.",
              r"Subtraction rules $1$ and $2$: Target Floor $-$ Starting Floor $=$ Movement needed. From Floor $2$ to Floor $3$ is $1$ floor up, $3 - 2 = 1$. From Floor $3$ to Floor $2$ is $1$ floor down, $2 - 3 = -1$.",
              r"Subtraction rule $3$: from Floor $-3$ to Floor $2$ is $5$ floors up, so $2 - (-3) = 5$, the same as $2 + 3$.",
              r"Subtraction rule $4$: from a floor to the same floor there is no movement, $2 - 2 = 0$ and $-2 - (-2) = 0$.",
              r"Subtraction rule $5$: from the ground floor to Floor $-2$ the movement is $-2 - 0 = -2$. From Floor $-2$ to the ground floor it is $0 - (-2) = 2$, the inverse of $-2$.",
          ],
          answer=r"Yes. Every rule can be seen as lift movements: adding joins movements, and subtracting finds the movement needed from the starting floor to the target floor."),
        W(old=("C222", "C223"), label="Figure it Out (Brahmagupta's rules), Q2", cov="10.5.FiO.Q2", figure_it_out=True,
          q=[r"Give your own examples of each rule."],
          steps=[
              r"Addition rule $1$: $4 + 5 = 9$.",
              r"Addition rule $2$: $(-4) + (-5) = -9$.",
              r"Addition rule $3$: $7 + (-3) = 4$ and $(-7) + 3 = -4$.",
              r"Addition rule $4$: $6 + (-6) = 0$.",
              r"Addition rule $5$: $(-6) + 0 = -6$.",
              r"Subtraction rule $1$: $9 - 4 = 5$.",
              r"Subtraction rule $2$: $4 - 9 = -5$.",
              r"Subtraction rule $3$: $4 - (-6) = 4 + 6 = 10$.",
              r"Subtraction rule $4$: $(-8) - (-8) = 0$.",
              r"Subtraction rule $5$: $(-8) - 0 = -8$ and $0 - (-8) = 8$.",
          ],
          answer=r"Sample answer: the examples above, one for each of the $5$ addition rules and the $5$ subtraction rules."),
    ],
    "N_history": [
        L(None, [
            r"Brahmagupta was the first to describe zero as a number on an equal footing with positive numbers as well as with negative numbers, and the first to give explicit rules for performing arithmetic operations on all such numbers, positive, negative, and zero—forming what is now called a ring. It would change the way the world does mathematics.",
            r"However, it took many centuries for the rest of the world to adopt zero and negative numbers as numbers. These numbers were transmitted to, accepted by, and further studied by the Arab world by the $9\text{th}$ century, before making their way to Europe by the $13\text{th}$ century.",
            r"Surprisingly, negative numbers were still not accepted by many European mathematicians even in the $18\text{th}$ century. Lazare Carnot, a French mathematician in the $18\text{th}$ century, called negative numbers 'absurd'. But over time, zero as well as negative numbers proved to be indispensable in global mathematics and science, and are now considered to be critical numbers on an equal footing with and as important as positive numbers—just as Brahmagupta had recommended and explicitly described way back in the year $628$ CE!",
            r"This abstraction of arithmetic rules on all numbers paved the way for the modern development of algebra, which we will learn about in future classes.",
        ], name="How zero and negative numbers spread"),
    ],

    # ================================================================ the game
    "M4.S44.T44": [
        L("C224", [
            r"Integers: Snakes and Ladders",
            r"Rules",
            r"• This is a two player game. Each player has $1$ pawn. Both players start at $0$. Players can reach either $-50$ or $+50$ to win but need not decide or fix this before or during play.",
            r"• Each player rolls two dice at a time. One dice has numbers from $+1$ to $+6$ and the other dice has numbers from $-1$ to $-6$.",
            r"• " + MOVE_RULE,
        ]),
        L("C225", [
            MOVE_RULE,
        ]),
    ],

    # ================================================================ Summary
    "M4.S45.T45": [
        L("C226", SUMMARY),
    ],
}
