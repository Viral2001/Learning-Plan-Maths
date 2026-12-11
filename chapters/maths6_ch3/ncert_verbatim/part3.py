# Class 6 Chapter 3, Number Play. Part 3: 3.8, 3.9 and 3.10 (textbook pages 65-69).
import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout"); from engine import L, Q, W

SUM1 = r"Numbers can be used for many different purposes including, to convey information, make and discover patterns, estimate magnitudes, pose and solve puzzles, and play and win games."
SUM2 = r"Thinking about and formulating set procedures to use numbers for these purposes is a useful skill and capacity (called 'computational thinking')."
SUM3 = r"Many problems about numbers can be very easy to pose, but very difficult to solve. Indeed, numerous such problems are still unsolved (for example, Collatz's Conjecture)."

# 3.8, the middle column
MID_STEM = r"Numbers in the middle column are added in different ways to get the numbers on the sides ($1500 + 1500 + 400 = 3400$). The numbers in the middle can be used as many times as needed to get the desired sum. Draw arrows from the middle to the numbers on the sides to obtain the desired sums."
MID = r"$25,000$, $400$, $13,000$, $1,500$, $60,000$"

# 3.8, adding and subtracting
BOX_STEM = r"Here, using the numbers in the boxes, we are allowed to use both addition and subtraction to get the required number. An example is shown."
BOXES = r"$40,000$, $7,000$, $300$, $1,500$, $12,000$, $800$"
BOX_EXAMPLE = r"$39,800 = 40,000 - 800 + 300 + 300$"

# 3.8, Figure it Out
CARD_STEM = r"Write an example for each of the below scenarios whenever possible."
ASN = r"Always, Sometimes, Never?"
ASN_STEM = r"Below are some statements. Think, explore and find out if each of the statement is 'Always true', 'Only sometimes true' or 'Never true'. Why do you think so? Write your reasoning and discuss this with the class."

# 3.9
PAT_STEM = r"Here are some numbers arranged in some patterns. Find out the sum of the numbers in each of the below figures. Should we add them one by one or can we use a quicker way?"


def side(old, target, steps, answer, label, cov, **kw):
    return W(old=old, label=label, cov=cov, q=[MID_STEM, MID, r"$%s =$" % target], steps=steps, answer=answer, **kw)


def box(old, target, steps, answer, cov):
    return W(old=old, label="Section 3.8, Adding and Subtracting: make %s" % target, cov=cov,
             q=[BOX_STEM, BOXES, BOX_EXAMPLE, r"$%s =$" % target], steps=steps, answer=answer)


def card(old, text, ans, n):
    return Q(old=old, label="Figure it Out 3.8, Q1, card %d" % n, cov="3.8.FiO.Q1.card%d" % n, figure_it_out=True,
             q=[CARD_STEM, text], a=ans)


def always(old, part, text, ans):
    return Q(old=old, label="Figure it Out 3.8, Q2 (%s)" % part, cov="3.8.FiO.Q2%s" % part, figure_it_out=True,
             q=[ASN, ASN_STEM, text], a=ans)


def pattern(old, part, steps, answer, **kw):
    return W(old=old, label="Section 3.9, figure %s" % part, cov="3.9.fig_%s" % part,
             q=[PAT_STEM, r"%s." % part], steps=steps, answer=answer, **kw)


CONTENT = {
    # ================================================================ 3.8 mental math
    "M3.S22.T22": [
        L("C115", [
            r"3.8 Mental Math",
            r"Observe the figure below. What can you say about the numbers and the lines drawn?",
            r"Numbers in the middle column are added in different ways to get the numbers on the sides ($1500 + 1500 + 400 = 3400$). The numbers in the middle can be used as many times as needed to get the desired sum.",
            r"Two examples are given. It is simpler to do it mentally!",
            r"$38,800 = 25,000 + 400 \times 2 + 13,000$",
            r"$3400 = 1500 + 1500 + 400$",
        ]),
    ],
    "M3.S23.T23": [
        side(("C129", "C130"), "28,000",
             [r"Start with the biggest middle number that fits: $25,000$. Then $28,000 - 25,000 = 3000$ is left.",
              r"$1500 + 1500 = 3000$."],
             r"$28,000 = 25,000 + 1500 + 1500$", "Section 3.8, make 28,000", "3.8.side.28000", qfig="mental_math_figure"),
        side("C123", "61,600",
             [r"Start with $60,000$. Then $61,600 - 60,000 = 1600$ is left.",
              r"$400 \times 4 = 1600$."],
             r"$61,600 = 60,000 + 400 \times 4$", "Section 3.8, make 61,600", "3.8.side.61600"),
        side("C122", "31,000",
             [r"Start with $25,000$. Then $31,000 - 25,000 = 6000$ is left.",
              r"$1500 \times 4 = 6000$."],
             r"$31,000 = 25,000 + 1500 \times 4$", "Section 3.8, make 31,000", "3.8.side.31000"),
        side("C121", "63,000",
             [r"Start with $60,000$. Then $63,000 - 60,000 = 3000$ is left.",
              r"$1500 + 1500 = 3000$."],
             r"$63,000 = 60,000 + 1500 + 1500$", "Section 3.8, make 63,000", "3.8.side.63000"),
        side("C120", "19,500",
             [r"Start with $13,000$. Then $19,500 - 13,000 = 6500$ is left.",
              r"$1500 \times 3 = 4500$, and $6500 - 4500 = 2000$ is left.",
              r"$400 \times 5 = 2000$."],
             r"$19,500 = 13,000 + 1500 \times 3 + 400 \times 5$", "Section 3.8, make 19,500", "3.8.side.19500"),
        side("C119", "20,900",
             [r"Start with $13,000$. Then $20,900 - 13,000 = 7900$ is left.",
              r"$1500 \times 5 = 7500$, and $7900 - 7500 = 400$ is left.",
              r"Add one $400$."],
             r"$20,900 = 13,000 + 1500 \times 5 + 400$", "Section 3.8, make 20,900", "3.8.side.20900"),
        Q(label="Section 3.8, can we make 1,000", cov="3.8.make_1000",
          q=[r"Can we make $1,000$ using the numbers in the middle? Why not?", MID],
          a=[r"No; the only number which is smaller than $1000$ is $400$ and $1000$ is not a multiple of $400$."]),
        Q(old="C118", label="Section 3.8, make 14,000", cov="3.8.make_14000",
          q=[r"What about $14,000$? Yes, it is possible. Explore how.", MID],
          a=[r"$14000 = 1500 \times 8 + 400 \times 5$",
             r"$= 12000 + 2000$",
             r"$= 14000$"]),
        Q(old="C117", label="Section 3.8, make 15,000", cov="3.8.make_15000",
          q=[r"What about $15,000$? Yes, it is possible. Explore how.", MID],
          a=[r"$15000 = 13000 + 400 \times 5$",
             r"$= 13000 + 2000$",
             r"$= 15000$"]),
        Q(old="C116", label="Section 3.8, make 16,000", cov="3.8.make_16000",
          q=[r"What about $16,000$? Yes, it is possible. Explore how.", MID],
          a=[r"$16000 = 1500 \times 8 + 400 \times 10$",
             r"$= 12000 + 4000$",
             r"$= 16000$"]),
        Q(label="Section 3.8, which thousands cannot be made", cov="3.8.thousands",
          q=[r"What thousands cannot be made?", MID],
          a=[r"Only one thousand ($1000$) cannot be made."]),
    ],

    # ================================================================ 3.8 adding and subtracting
    "NAS": [
        L("C124", [
            r"Adding and Subtracting",
            BOX_STEM,
            BOXES,
            BOX_EXAMPLE,
        ]),
        L("C128", [
            r"The numbers in the middle can be used as many times as needed to get the desired sum.",
            r"Here, using the numbers in the boxes, we are allowed to use both addition and subtraction to get the required number.",
        ]),
    ],
    "NQAS": [
        box(("C131", "C132"), "45,000",
            [r"$40,000 + 7000 = 47,000$.",
             r"$47,000 - 1500 = 45,500$.",
             r"$45,500 - 800 = 44,700$.",
             r"$44,700 + 300 = 45,000$."],
            r"$45,000 = 40,000 + 7000 - 1500 - 800 + 300$", "3.8.add_subtract"),
        box("C127", "5,900",
            [r"$7000 - 800 = 6200$.",
             r"$6200 - 300 = 5900$."],
            r"$5900 = 7000 - 800 - 300$", "3.8.add_subtract.5900"),
        box("C126", "17,500",
            [r"$12,000 + 7000 = 19,000$.",
             r"$19,000 - 1500 = 17,500$."],
            r"$17,500 = 12,000 + 7000 - 1500$", "3.8.add_subtract.17500"),
        box("C125", "21,400",
            [r"$12,000 + 7000 = 19,000$.",
             r"$19,000 + 1500 + 1500 = 22,000$.",
             r"$22,000 - 300 - 300 = 21,400$."],
            r"$21,400 = 12,000 + 7000 + 1500 + 1500 - 300 - 300$", "3.8.add_subtract.21400"),
    ],

    # ================================================================ 3.8 digits and operations
    "M3.S24.T24": [
        L("C133", [
            r"Digits and Operations",
            r"An example of adding two $5$-digit numbers to get another $5$-digit number is $12,350 + 24,545 = 36,895$.",
        ]),
        L("C139", [
            r"An example of subtracting two $5$-digit numbers to get another $5$-digit number is $48,952 - 24,547 = 24,405$.",
        ]),
        L("C140", [
            r"An example of adding two $5$-digit numbers to get another $5$-digit number is $12,350 + 24,545 = 36,895$.",
            r"An example of subtracting two $5$-digit numbers to get another $5$-digit number is $48,952 - 24,547 = 24,405$.",
        ]),
    ],
    "M3.S26.T26": [
        card(("C141", "C142"), r"$5$-digit $+$ $5$-digit to give a $5$-digit sum more than $90,250$",
             [r"$5$ digit $+$ $5$ digit $> 90,250$",
              r"$45,000 + 45,400 = 90,400 > 90,250$"], 1),
        card("C138", r"$5$-digit $+$ $3$-digit to give a $6$-digit sum",
             [r"$5$ digit $+$ $3$ digit $=$ $6$ digit sum",
              r"$99,999 + 999 = 100,998$"], 2),
        card(("C143", "C144"), r"$4$-digit $+$ $4$-digit to give a $6$-digit sum",
             [r"$4$ digit $+$ $4$ digit $=$ $6$ digit sum",
              r"Not possible as even the sum of the greatest $4$ digit numbers will not give a six digit sum. ($9999 + 9999 = 19,998$)"], 3),
        card(("C145", "C146"), r"$5$-digit $+$ $5$-digit to give a $6$-digit sum",
             [r"$5$ digit $+$ $5$ digit $=$ $6$ digit sum",
              r"$60,000 + 40,000 = 1,00,000$"], 4),
        card(("C147", "C148"), r"$5$-digit $+$ $5$-digit to give $18,500$",
             [r"$5$ digit $+$ $5$ digit $= 18,500$",
              r"Not possible as smallest $5$-digit number is $10,000$.",
              r"If both the numbers are $10,000$ then the sum is $20,000$, which is more than $18,500$."], 5),
        card("C137", r"$5$-digit $-$ $5$-digit to give a difference less than $56,503$",
             [r"$5$ digit $-$ $5$ digit $< 56,503$",
              r"$80,000 - 50,000 < 56,503$",
              r"$< 56,503$"], 6),
        card("C136", r"$5$-digit $-$ $3$-digit to give a $4$-digit difference",
             [r"$5$ digit $-$ $3$ digit $=$ $4$ digit difference",
              r"$10,000 - 999 = 9001$"], 7),
        card("C135", r"$5$-digit $-$ $4$-digit to give a $4$-digit difference",
             [r"$5$ digit $-$ $4$ digit $=$ $4$ digit difference",
              r"$12,000 - 2,500 = 9,500$"], 8),
        card("C134", r"$5$-digit $-$ $5$-digit to give a $3$-digit difference",
             [r"$5$ digit $-$ $5$ digit $=$ $3$ digit difference",
              r"$50,999 - 50,000 = 999$"], 9),
        card(("C149", "C150"), r"$5$-digit $-$ $5$-digit to give $91,500$",
             [r"$5$ digit $-$ $5$ digit $= 91,500$",
              r"Not possible as the difference of the greatest and the smallest $5$ digit numbers, the maximum difference, can be $99,999 - 10,000 = 89,999$"], 10),
        Q(old=("C151", "C152"), label="Figure it Out 3.8, Q1, other such questions", cov="3.8.FiO.Q1.own", figure_it_out=True,
          q=[CARD_STEM,
             r"Could you find examples for all the cases? If not, think and discuss what could be the reason. Make other such questions and challenge your classmates."],
          a=[r"Some examples of other such questions are-",
             r"$1$. $5$ digit $+$ $5$ digit $=$ $7$ digit sum",
             r"$2$. $4$ digit $+$ $4$ digit $= 2900$",
             r"More such examples can be made."]),
        always(("C153", "C154"), "a", r"a. $5$-digit number $+$ $5$-digit number gives a $5$-digit number",
               [r"Only sometimes true.",
                r"$20,000 + 80,000 = 1,00,000$ not a $5$ digit number"]),
        always(("C155", "C156"), "b", r"b. $4$-digit number $+$ $2$-digit number gives a $4$-digit number",
               [r"Only sometimes true",
                r"$9,999 + 99 = 10,098$ not a $4$ digit number"]),
        always(("C157", "C158"), "c", r"c. $4$-digit number $+$ $2$-digit number gives a $6$-digit number",
               [r"Never true",
                r"$9,999 + 99 = 10,098$",
                r"On adding the greatest $4$ digit and the greatest $2$ digit numbers, we can reach only $5$ digit number $10,098$. So there is no possibility of getting a $6$ digit number."]),
        always(("C159", "C160"), "d", r"d. $5$-digit number $-$ $5$-digit number gives a $5$-digit number",
               [r"Only sometimes true",
                r"Ex. $12,000 - 10,000 = 2,000$",
                r"$5$ digit $-$ $5$ digit $=$ $4$ digit"]),
        always(("C161", "C162"), "e", r"e. $5$-digit number $-$ $2$-digit number gives a $3$-digit number",
               [r"Never true",
                r"Ex. $10,000 - 99 = 9901$",
                r"Even if the greatest $2$ digit numbers is subtracted from the smallest $5$ digit number, $4$ digit number will be obtained."]),
    ],

    # ================================================================ 3.9 number patterns
    "M3.S27.T27": [
        L("C165", [
            r"3.9 Playing with Number Patterns",
            r"Here are some numbers arranged in some patterns.",
            r"Should we add them one by one or can we use a quicker way?",
        ]),
        L("C168", [
            r"Here are some numbers arranged in some patterns.",
            SUM1,
        ]),
        L("C171", [
            r"Here are some numbers arranged in some patterns. Should we add them one by one or can we use a quicker way?",
            SUM2,
        ]),
    ],
    "M3.S28.T28": [
        pattern(("C172", "C173"), "a",
                [r"There are $3$ rows with four $40$s each, so $3 \times 4 = 12$ forties: $12 \times 40 = 480$.",
                 r"There are $2$ rows with five $50$s each, so $2 \times 5 = 10$ fifties: $10 \times 50 = 500$.",
                 r"Add the two parts: $480 + 500 = 980$."],
                r"The sum is $980$."),
        pattern("C167", "b",
                [r"The figure has $8 \times 8 = 64$ small squares.",
                 r"There are $5$ blocks of $4$ squares with five dots each, so $5 \times 4 = 20$ squares show $5$: $20 \times 5 = 100$.",
                 r"The other $64 - 20 = 44$ squares show one dot each: $44 \times 1 = 44$.",
                 r"Add the two parts: $100 + 44 = 144$."],
                r"The sum is $144$."),
        pattern("C166", "c",
                [r"The top part has $4$ rows of eight $32$s, so $4 \times 8 = 32$ cells: $32 \times 32 = 1024$.",
                 r"The bottom part has $4$ rows of four $64$s, so $4 \times 4 = 16$ cells: $16 \times 64 = 1024$.",
                 r"Add the two parts: $1024 + 1024 = 2048$."],
                r"The sum is $2048$."),
        pattern(("C174", "C175"), "d",
                [r"Six of the rows show $3, 4, 4, 4, 3$ dots, so each of these rows adds to $3 + 4 + 4 + 4 + 3 = 18$.",
                 r"Six such rows give $6 \times 18 = 108$.",
                 r"The remaining row shows $3$ dots in all five squares: $5 \times 3 = 15$.",
                 r"Add the two parts: $108 + 15 = 123$."],
                r"The sum is $123$."),
        pattern("C170", "e",
                [r"In the $7$ yellow hexagons, each of $15$, $25$ and $35$ is written $14$ times.",
                 r"In the $6$ blue shapes, each of $15$, $25$ and $35$ is written $8$ times.",
                 r"So each number appears $14 + 8 = 22$ times.",
                 r"One of each adds to $15 + 25 + 35 = 75$, so the sum is $22 \times 75 = 1650$."],
                r"The sum is $1650$."),
        pattern("C169", "f",
                [r"The centre has one $1000$.",
                 r"The inner ring has four $500$s: $4 \times 500 = 2000$.",
                 r"The middle ring has eight $250$s: $8 \times 250 = 2000$.",
                 r"The outer ring has eighteen $125$s: $18 \times 125 = 2250$.",
                 r"Add them: $1000 + 2000 + 2000 + 2250 = 7250$."],
                r"The sum is $7250$."),
        W(label="Section 3.9, share the methods", cov="3.9.share",
          q=[r"Share and discuss in class the different methods each one of you used to solve these questions."],
          steps=[
              r"One method is to add the numbers one by one. This works, but it is slow and it is easy to miss a number.",
              r"A quicker method is to count how many times each number appears and multiply. In figure a, this gives $12 \times 40 + 10 \times 50 = 980$.",
              r"Another method is to find parts that repeat, add one part and then multiply. In figure d, six rows are the same, so $6 \times 18 + 15 = 123$.",
              r"In figure e, one $15$, one $25$ and one $35$ make a group of $75$, and there are $22$ such groups: $22 \times 75 = 1650$.",
          ],
          answer=r"Sample answer: Grouping equal numbers and multiplying, or adding one repeating part and multiplying, is quicker than adding one by one."),
    ],

    # ================================================================ 3.10 Collatz
    "M3.S30.T30": [
        L("C178", [
            "3.10 An Unsolved Mystery - the Collatz Conjecture!",
            r"Look at the sequences below - the same rule is applied in all the sequences:",
            r"a. $12, 6, 3, 10, 5, 16, 8, 4, 2, 1$",
            r"b. $17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1$",
            r"c. $21, 64, 32, 16, 8, 4, 2, 1$",
            r"d. $22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1$",
            r"Do you see how these sequences were formed?",
            r"The rule is: one starts with any number; if the number is even, take half of it; if the number is odd, multiply it by $3$ and add $1$; repeat.",
        ]),
        L("C179", [
            r"Notice that all four sequences above eventually reached the number $1$. In $1937$, the German mathematician, Lothar Collatz conjectured that the sequence will always reach $1$, regardless of the whole number you start with. Even today - despite many mathematicians working on it - it remains an unsolved problem as to whether Collatz's conjecture is true! Collatz's conjecture is one of the most famous unsolved problems in mathematics.",
        ]),
        L("C180", [
            r"The rule is: one starts with any number; if the number is even, take half of it; if the number is odd, multiply it by $3$ and add $1$; repeat.",
            SUM3,
        ]),
    ],
    "NQCOL": [
        Q(label="Section 3.10, more Collatz sequences", cov="3.10.more_sequences",
          q=[r"Make some more Collatz sequences like those above, starting with your favourite whole numbers. Do you always reach $1$?",
             r"Do you believe the conjecture of Collatz that all such sequences will eventually reach $1$? Why or why not?"],
          a=[r"a) $28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1$",
             r"b) $19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1$",
             r"Yes we always reach $1$.",
             r"The even numbers are halved and when we have an odd number we convert it into an even number by multiplying by $3$ and adding $1$ so that eventually it can be halved again.",
             r"Even today - despite many mathematicians working on it - it remains an unsolved problem as to whether Collatz's conjecture is true!"]),
    ],
}

FIGURES = {
    "mental_math_figure": {
        "title": "Middle numbers and side numbers", "page": 11,
        "alt": "Five numbers in a middle column with four numbers on each side. Arrows from the middle numbers lead to 38,800 on the left and 3,400 on the right.",
        "text": ["25,000", "400", "13,000", "1,500", "60,000", "38,800", "28,000", "61,600", "31,000", "3,400", "63,000", "19,500", "20,900"],
        "draw": "Three columns of boxes. Middle column (five orange boxes, top to bottom): 25,000, 400, 13,000, 1,500, 60,000. Left column (four green boxes): 38,800, 28,000, 61,600, 31,000. Right column (four green boxes): 3,400, 63,000, 19,500, 20,900. Arrows pointing to 38,800: one from 25,000, two separate arrows from 400, one from 13,000. Arrows pointing to 3,400: one from 400 and two separate arrows from 1,500. No other arrows.",
        "checks": ["Thirteen boxes with the exact numbers", "Four arrows into 38,800 and three into 3,400", "No arrows into any other side number"],
        "avoid": ["arrows or sums for 28,000, 61,600, 31,000, 63,000, 19,500 or 20,900"],
    },
}
