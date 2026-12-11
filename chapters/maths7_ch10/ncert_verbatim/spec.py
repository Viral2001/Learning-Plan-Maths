# Class 7 Chapter 10 (Part II, chapter 2), Operations with Integers: word for word with the NCERT chapter.
# The PDF has no answer pages, so every answer is either the chapter's own explanation (Q) or written (W).

BOOK_PAGES = (1, 23)

PLAN = {
    "M1": ["M1.S1.T1", "M1.S2.T2", "M1.S3.T3", "M1.S4.T4", "M1.S5.T5", "M1.S7.T7", "M1.S8.T8", "N1"],
    # The first "Figure it Out" of 2.2 is printed before the token sets, so the token bag lesson is split there.
    "M2": ["M2.S10.T10", "M2.S11.T11", "M2.S12.T12", "N2", "N3",
           "M2.S13.T13", "N4", "M2.S14.T14", "N5", "N6"],
    "M3": ["M3.S16.T16", "M3.S17.T17", "M3.S20.T20", "M3.S21.T21"],
    "M4": ["M4.S22.T22", "N7", "M4.S23.T23"],
    # The end-of-chapter "Figure it Out" (Q1 to Q16) is one set in M5.S33.T33. The pibs lesson (part of its Q10)
    # follows it, then the Summary and Puzzle Time in the book's order.
    "M5": ["M5.S25.T25", "M5.S26.T26", "M5.S28.T28", "M5.S29.T29", "M5.S31.T31", "M5.S32.T32", "M5.S33.T33",
           "M5.S34.T34", "M5.S38.T38", "M5.S37.T37"],
}

NEW_TOPICS = {
    "N1": {"name": "Questions: Tokens and Zero Pairs", "like": "M1.S9.T9", "kind": "questions"},
    "N2": {"name": "The Token Bag: Same Number, Different Tokens", "like": "M2.S10.T10", "kind": "lesson",
           "summary": "Different token sets that represent the same number give the same product."},
    "N3": {"name": "Questions: Same Number, Different Tokens", "like": "M2.S12.T12", "kind": "questions"},
    "N4": {"name": "Questions: Patterns in Integer Multiplication", "like": "M2.S14.T14", "kind": "questions"},
    "N5": {"name": "Multiplying by 1 and -1, and Swapping the Numbers", "like": "M2.S13.T13", "kind": "lesson",
           "summary": "Multiplying by 1 and by -1, and why multiplication is commutative for integers."},
    "N6": {"name": "Questions: Multiplying by 1 and Swapping", "like": "M2.S14.T14", "kind": "questions"},
    "N7": {"name": "Questions: Division of Integers", "like": "M4.S23.T23", "kind": "questions"},
}

# ------------------------------------------------------------------ passages used both in a lesson and in a question
TABLE_HEAD = r"First Number | Second Number | Sum | Difference"
TABLE_ROWS = [
    r"$10$ | $15$ | $25$ | $-5$",
    r"$20$ | $5$ | $25$ | $15$",
    r"$19$ | $6$ | $25$ | $13$",
]
TABLE_LAST = r"$18$ | $7$ | $25$ | $11$"

GUESS_METHOD = [
    r"You don't need to use any formulas. Just try different pairs of numbers and then check:",
    r"1. Do the two numbers add up to $25$?",
    r"2. Is the difference between them $11$?",
    r"(Remember: the difference means first number $-$ second number.)",
    r"Write your guesses like this:",
]

SWAP_PUZZLE = r"You will notice that if you swap the numbers from the first puzzle, you get the answer to Rakesh's second puzzle. That is, the first number is $7$ and the second is $18$!"

CARROM_INTRO = r"A carrom coin is struck to move it to the right. Each strike moves the coin a certain number of units of distance rightwards based on the force of the strike."

FORMULA_RIGHT = r"If the first strike moves the coin '$a$' units to the right and if the second strike moves the coin '$b$' units to the right, then the final position is $P = a + b$, where $P$ is the distance of the coin from the starting point $0$."

CASES = [
    r"One way to do this is to consider different cases of the directions of the strikes",
    r"• both are rightward,",
    r"• both are leftward,",
    r"• the first one is rightward and the second one is leftward, and",
    r"• the first one is leftward and the second one is rightward.",
    r"An efficient way to model this situation is to use positive and negative integers. First, let us model the line on which the coin moves as a number line.",
    r"Let us consider the rightward movement positive and the leftward movement negative.",
]

FIVE_SEVEN = [
    r"Suppose the first strike moves the coin rightward by $5$ units from $0$, and the second strike leftward by $7$ units, then we take the",
    r"First Movement $= 5$ units.",
    r"Second Movement $= -7$ units.",
]

FIVE_SEVEN_ANS = [
    r"This can be found by simply adding the two movements: $5 + (-7) = -2$.",
    r"So the coin is at $-2$, or it is $2$ units to the left of $0$.",
]

IN_GENERAL = r"In general, if the first strike moves the coin '$a$' units (which is positive if the strike is to the right and negative if the strike is to the left), and the second strike '$b$' units (which is positive if the strike is to the right and negative if the strike is to the left), then the final position '$P$', after the two strikes, is again $P = a + b$."

TOKENS_MEAN = r"We used green token to represent positive $1$ and red token to represent negative $1$, that is $-1$. Together they make zero, as they cancel each other out."

NEED_REMOVE = [
    r"To subtract $18$ from $7$, i.e., $(+7) - (+18)$, we need to remove $18$ positives from $7$ positives.",
    r"But there are not enough tokens to remove $18$ positives! We put in enough zero pairs so that we can remove $18$ positives.",
]

REMOVE_REST = [
    r"We have $7$ positives and we need $11$ more. So we need to put in $11$ zero pairs:",
    r"We can now remove $18$ positives.",
    r"What is left? There are $11$ negatives, meaning $-11$.",
    r"So, $7 - 18 = -11$.",
]

INVERSE_SAME = r"We had also seen that subtracting a number is the same as adding its additive inverse."

BAG_POSITIVE = r"There are $8$ positives in the bag. We can see this as adding $2$ positives to the bag $4$ times. Thus, the operation is, $4 \times 2 = 8$."

MULTIPLIER_SIGN = r"When the multiplier is positive, we place tokens into the bag. When the multiplier is negative, we remove tokens from the bag."

REMOVE_GREEN = r"So, for $(-4) \times 2$, we need to remove two positives or two green tokens from the bag $4$ times."

BOTH_NEG = [
    r"For $(-4) \times (-2)$, we need to remove $2$ negatives from the bag $4$ times. Since there are no red tokens in the bag, we need to place $2$ zero pairs and remove $2$ negatives, and we need to do this $4$ times.",
]

BOTH_NEG_END = [
    r"$8$ positives are left in the bag. This is $+8$.",
    r"So,",
    r"$-4 \times -2 = +8$.",
]

SETS_INTRO = r"Consider the numbers represented by the following tokens:"
SETS_SAME = r"We can see that all of them represent the number $(-2)$. Now, take $4$ times each of these token sets. That is, place each set into the empty bag $4$ times."

REMOVAL_SEEN = [
    r"We have seen that $-4 \times 2$ is the number obtained by removing $2$ positive tokens from the empty bag $4$ times.",
    r"We know that removing or subtracting a number is the same as adding its inverse.",
]
ADDING_INSTEAD = r"Since removing $2$ positive tokens is the same as adding $2$ negative tokens, $-4 \times 2$ can also be obtained by adding $2$ negative tokens to the empty bag $4$ times."

PAT_POS = [
    r"$4 \times 3 = 12$",
    r"$3 \times 3 = 9$",
    r"$2 \times 3 = 6$",
    r"$1 \times 3 = 3$",
    r"$0 \times 3 = 0$",
]
PAT_POS_BELOW = [
    r"$-1 \times 3 = -3$",
    r"$-2 \times 3 = -6$",
    r"$-3 \times 3 = -9$",
]
PAT_NEG = [
    r"$4 \times (-3) = -12$",
    r"$3 \times (-3) = -9$",
    r"$2 \times (-3) = -6$",
    r"$1 \times (-3) = -3$",
    r"$0 \times (-3) = 0$",
]
PAT_NEG_BELOW = [
    r"$(-1) \times (-3) = 3$",
    r"$(-2) \times (-3) = 6$",
    r"$(-3) \times (-3) = 9$",
]
POS_NOTICE = r"We can see that, when the multiplicand is positive, for every unit decrease in the multiplier the product decreases by the multiplicand."
POS_YES = r"Yes indeed! The same pattern continues when the multiplier becomes a negative number."
NEG_NOTICE = r"This is the inverse of the previous pattern. When the multiplicand is negative, for every unit decrease of the multiplier, the product increases by the multiplicand."
NEG_EVEN = r"Even when the multiplier is negative, the same pattern is observed. When the multiplicand is negative, for every unit decrease in the multiplier, the product increases by the multiplicand."

TIMES_THREE = [
    r"$%d \times 3 = %d$ | $-%d \times 3 = -%d$ | $%d \times -3 = -%d$ | $-%d \times -3 = %d$" % (n, 3 * n, n, 3 * n, n, 3 * n, n, 3 * n)
    for n in range(1, 11)
]

ONE_TIMES = [
    r"Consider the expression $1 \times a$. We know that the value of this expression is '$a$' for all positive integers.",
]
ONE_TIMES_ANS = [
    r"Using the token model, we put '$a$' negatives into the bag just once. After this, the bag contains '$a$' negatives. For example, if '$a$' is $-5$ ($5$ negatives), then the bag contains $5$ negatives, i.e., $-5$. So,",
    r"$1 \times a = a$ (for all integers $a$, both positive and negative).",
]

SWAP_TABLE = [
    r"Observe the following pairs of multiplications (fill in the blanks where needed):",
    r"$3 \times -4 = -12$ | $-4 \times 3 = -12$",
    r"$-30 \times 12 = \underline{\hspace{1.2em}}$ | $12 \times -30 = \underline{\hspace{1.2em}}$",
    r"$-15 \times -8 = 120$ | $-8 \times -15 = 120$",
    r"$14 \times -5 = -70$ | $-5 \times \underline{\hspace{1.2em}} = -70$",
]
SWAP_SAME = r"The product is the same when we 'swap' the multiplier and multiplicand. Earlier, we have seen a similar property with addition."
SWAP_MAGNITUDE = r"The magnitude of the product does not change when the multiplier and the multiplicand are swapped. This is because the magnitude of the product depends only on the magnitudes of the multiplier and the multiplicand, and we know that the product of two positive integers does not change when the numbers being multiplied are swapped."
SWAP_SIGN = [
    r"If both are positive or both are negative, the product is positive before and after swapping. So the sign does not change in this case.",
    r"If one is positive and the other negative, the product is negative before and after swapping. So the sign does not change in this case either.",
    r"Hence, the product does not change when the multiplier and multiplicand are swapped, whatever their signs may be.",
    r"Thus, multiplication is commutative for integers.",
    r"In general, for any two integers, $a$ and $b$, we can say that",
    r"$a \times b = b \times a$.",
]

EXAM_Q = r"Example $1$: An exam has $50$ multiple choice questions. $5$ marks are given for every correct answer and $2$ negative marks for every wrong answer. What are Mala's total marks if she had $30$ correct answers and $20$ wrong answers?"
EXAM_SOL = [
    r"Solution: We use positive and negative integers. The mark for each correct answer is a positive integer $5$ and for each wrong answer is a negative integer $-2$.",
    r"Marks for $30$ correct answers $= 30 \times 5$.",
    r"Marks for $20$ wrong answers $= 20 \times (-2)$.",
    r"Thus the arithmetic expression for $30$ correct answers and $20$ wrong answers is:",
    r"$30 \times 5 + 20 \times (-2)$",
    r"$= 150 + (-40)$",
    r"$= 110$.",
    r"Mala got $110$ marks in the exam.",
]

LIFT_Q = [
    r"Example $2$: There is an elevator in a mining shaft that moves above and below the ground. The elevator's positions above the ground are represented as positive integers and positions below the ground are represented as negative integers.",
    r"(a) The elevator moves $3$ metres per minute. If it descends into the shaft from the ground level ($0$), what will be its position after one hour?",
    r"(b) If it begins to descend from $15$ m above the ground, what will be its position after $45$ minutes?",
]
LIFT_SOL = [
    r"Solution:",
    r"Solution to part (a) of the question:",
    r"Method $1$:",
    r"We can model this using subtraction.",
    r"The elevator moves at $3$ metres per minute. So in one hour it moves $180$ metres ($60 \times 3$). If it started at ground level ($0$ metres) and descended, we should subtract $180$ from $0$.",
    r"$0 - 180 = (-180)$.",
    r"So, it will reach the $(-180)$ metre position, which is $180$ metres below the ground.",
    r"Method $2$:",
    r"Let us say that the speed and direction of the elevator are represented by an integer (metres per minute). It is $+3$ when it is moving up and it is $(-3)$ when moving down.",
    r"Since the elevator is moving down, the speed is $(-3)$ metres per minute. It moves for $60$ minutes. So it goes",
    r"$60 \times (-3) = (-180)$.",
    r"The position of the elevator after $60$ minutes is $180$ metres below the ground level.",
    r"Solution to part (b) using Method $2$:",
    r"Starting Position $= 15$.",
    r"Distance Travelled $=$ The elevator moves down at the speed of $3$ metres per minute for $45$ minutes, that is, $(45 \times (-3))$. So,",
    r"Ending Position $= 15 + (45 \times (-3))$",
    r"$= 15 + (-(45 \times 3))$",
    r"$= 15 + (-135)$",
    r"$= (-120)$.",
    r"The elevator will be $120$ metres below the ground.",
]

GRID_INTRO = r"A grid containing some numbers is given below. Follow the steps as shown until no number is left."
GRID_STEPS = [
    r"Circle any number",
    r"Strike out the row and the coloumn containing that number",
    r"Circle any unstruck number",
    r"When there are no more unstruck numbers, stop. Multiply the circled numbers.",
]

DIV_RULES = [
    r"In general, for any two positive integers $a$ and $b$, where $b \neq 0$, we can say that",
    r"$a \div -b = -(a \div b)$,",
    r"$-a \div b = -(a \div b)$, and",
    r"$-a \div -b = a \div b$.",
]

GROUP_WORK = [
    r"$(5 \times -3) \times 4$",
    r"$= -15 \times 4$",
    r"$= -60$.",
    r"$5 \times (-3 \times 4)$",
    r"$= 5 \times -12$",
    r"$= -60$.",
]
ASSOC = r"We can see that the product is the same when we 'group' the multiplications in these two ways. So, integer multiplication is associative, just like integer addition."
ANY_ORDER = r"The product remains the same when $3$ or more numbers are multiplied in any order."
ASSOC_SUMMARY = [
    r"Integer multiplication is associative, i.e., for any three integers, $a$, $b$, and $c$,",
    r"$a \times (b \times c) = (a \times b) \times c$.",
]

NEG_ONE_SERIES = [
    r"Look at the following series of multiplications:",
    r"$-1 \times -1 = 1$",
    r"$-1 \times -1 \times -1 = -1$",
    r"$-1 \times -1 \times -1 \times -1 = 1$",
    r"$-1 \times -1 \times -1 \times -1 \times -1 = -1$",
]
NEG_ONE_SAYS = r"When $-1$ is multiplied $2$ or $4$ times the product is positive. When it is multiplied $3$ or $5$ times the product is negative."

DIST_SUMMARY = [
    r"Integer multiplication is distributive over addition, i.e., for any three integers, $a$, $b$, and $c$,",
    r"$a \times (b + c) = (a \times b) + (a \times c)$.",
]

MACHINES_INTRO = r"Two pattern machines are given below. Each machine takes $3$ numbers, does some operations and gives out the result."
MACHINE_ONE = [
    r"The operation done by Machine $1$ is",
    r"(first number) $+$ (second number) $-$ (third number).",
    r"Written as an expression, this will be $a + b - c$, where $a$ is the first number, $b$ is the second number, and $c$ is the third number.",
    r"For example, $5 + 8 - 3 = 10$, and $(-4) + (-1) - (-6) = 1$.",
]
LAST_GROUP = r"So, the result of the last group will be, $(-10) + (-12) - (-9) = \underline{\hspace{1.2em}}$."

PIBS = r"An alien society uses a peculiar currency called 'pibs' with just two denominations of coins - a $+13$ pibs coin and a $-9$ pibs coin. You have several of these coins."
PIBS_YES = r"Yes, we can use $10$ coins of $+13$ pibs and $5$ coins of $-9$ pibs to make a total of $+85$."
PIBS_HINT = r"[Hint: Writing down a few multiples of $13$ and $9$ can help.]"


CONTENT = {
    # ================================================================ 2.1
    "M1.S1.T1": [
        L("C1", [
            r"Operations with Integers",
            TOKENS_MEAN,
            r"We used the token model to represent addition and subtraction of integers. We now explore how to model multiplication of integers using tokens.",
        ]),
    ],
    "M1.S2.T2": [
        L("C2", [
            r"2.1 A Quick Recap of Integers",
            r"Rakesh's Puzzle: A Number Game",
            r"Rakesh gives you a challenge.",
            r"“I have thought of two numbers”, he says.",
            r"“Their sum is $25$, and their difference is $11$.”",
        ] + GUESS_METHOD + [TABLE_HEAD] + TABLE_ROWS + [TABLE_LAST]),
        L("C3", [
            r"Now that you've found the correct pair, Rakesh gives you a second challenge:",
            r"“Think of two numbers whose sum is $25$, but their difference is $-11$.”",
            r"Use the same method. Try different pairs of numbers and fill in the table again. " + SWAP_PUZZLE,
        ]),
    ],
    "M1.S3.T3": [
        Q(old=None, label="Rakesh's Puzzle: sum 25, difference 11",
          q=[r"Rakesh gives you a challenge.",
             r"“I have thought of two numbers”, he says.",
             r"“Their sum is $25$, and their difference is $11$.”",
             r"Can you tell me the two numbers?"] + GUESS_METHOD + [TABLE_HEAD] + TABLE_ROWS +
            [r"Did you find the right pair?"],
          a=[TABLE_HEAD, TABLE_LAST]),
        Q(old=("C4", "C5"), label="Rakesh's Puzzle: sum 25, difference -11",
          q=[r"Now that you've found the correct pair, Rakesh gives you a second challenge:",
             r"“Think of two numbers whose sum is $25$, but their difference is $-11$.”",
             r"Use the same method. Try different pairs of numbers and fill in the table again."],
          a=[SWAP_PUZZLE]),
    ],
    "M1.S4.T4": [
        W(old=("C6", "C7"), label="Figure it Out: pairs from their sums and differences", figure_it_out=True,
          q=[r"Let us try to find a few more pairs of numbers from their sums and differences:",
             r"(a) Sum $= 27$, Difference $= 9$",
             r"(b) Sum $= 4$, Difference $= 12$",
             r"(c) Sum $= 0$, Difference $= 10$",
             r"(d) Sum $= 0$, Difference $= -10$",
             r"(e) Sum $= -7$, Difference $= -1$",
             r"(f) Sum $= -7$, Difference $= -13$"],
          steps=[
              r"Try pairs with the given sum and check the difference. Moving $1$ from the second number to the first keeps the sum and raises the difference by $2$.",
              r"(a): $18 + 9 = 27$ and $18 - 9 = 9$.",
              r"(b): $8 + (-4) = 4$ and $8 - (-4) = 12$.",
              r"(c): $5 + (-5) = 0$ and $5 - (-5) = 10$.",
              r"(d): Swap the pair in (c): $(-5) + 5 = 0$ and $(-5) - 5 = -10$.",
              r"(e): $(-4) + (-3) = -7$ and $(-4) - (-3) = -1$.",
              r"(f): $(-10) + 3 = -7$ and $(-10) - 3 = -13$.",
          ],
          answer=r"(a) $18$ and $9$; (b) $8$ and $-4$; (c) $5$ and $-5$; (d) $-5$ and $5$; (e) $-4$ and $-3$; (f) $-10$ and $3$."),
        W(old=None, label="Play the sum and difference game with a partner",
          q=[r"Choose a partner and take turns to play this game. In each turn, one of you can think of two integers, and give their sum and difference; the other person must then figure out the integers. After some practice, you can perform this magic trick for your family members and surprise them!"],
          steps=[
              r"Your partner thinks of two integers, say $-3$ and $8$, and tells you: the sum is $5$ and the difference is $-11$.",
              r"Add the sum and the difference: $5 + (-11) = -6$. This is twice the first number.",
              r"Half of $-6$ is $-3$, so the first number is $-3$.",
              r"The second number is $5 - (-3) = 8$.",
          ],
          answer=r"Sample answer: The two integers are $-3$ and $8$, since $(-3) + 8 = 5$ and $(-3) - 8 = -11$."),
    ],

    # ---------------------------------------------------------------- Carrom coin
    "M1.S5.T5": [
        L("C8", [
            r"Carrom Coin Integers",
            CARROM_INTRO,
            r"To begin with, the coin is at point $0$.",
            r"It is clear that the coin will be $4 + 3 = 7$ units from $0$.",
        ]),
        L("C9", [FORMULA_RIGHT]),
        L("C10", [r"Now, suppose the coin can be struck to move it in either direction - left or right."]
          + CASES + FIVE_SEVEN + FIVE_SEVEN_ANS + [IN_GENERAL]),
        L("C11", [
            r"By modeling the movements as numbers, both positive and negative, we are able to capture two pieces of information - the distance (magnitude) and the direction (rightwards or leftwards). For example, when we say the movement is $-4$, the magnitude is $4$ and the direction is leftward.",
        ]),
        L("C12", [
            r"Let us consider the rightward movement positive and the leftward movement negative.",
            IN_GENERAL,
        ]),
    ],
    "M1.S7.T7": [
        Q(old=None, label="Carrom coin: strikes of 4 units and 3 units",
          q=[CARROM_INTRO,
             r"To begin with, the coin is at point $0$. If the coin is struck twice, with the first strike moving it by $4$ units and the second strike moving it by $3$ units, what will be the final position of the coin?"],
          a=[r"It is clear that the coin will be $4 + 3 = 7$ units from $0$."]),
        Q(old=None, label="Carrom coin: a formula for the final position",
          q=[r"If the coin is struck twice, and if the two movements are known, can you give a formula for the final position of the coin?"],
          a=[FORMULA_RIGHT]),
        Q(old=None, label="Carrom coin: strikes in either direction",
          q=[r"Now, suppose the coin can be struck to move it in either direction - left or right.",
             r"The coin is at $0$. If it is struck twice (the direction of the two strikes may be the same or different) can you give a formula for the final position of the coin?"],
          a=CASES + [IN_GENERAL]),
        Q(old=None, label="Carrom coin: 5 units right, then 7 units left",
          q=FIVE_SEVEN + [r"What is the final position of the coin?"],
          a=FIVE_SEVEN_ANS),
        W(old=("C13", "C14"), label="Carrom coin, Q1: the second movement",
          q=[r"Based on this new model, answer the following questions:",
             r"1. If the first movement is $-4$ and the final position is $5$, what is the second movement?"],
          steps=[
              r"The final position is $P = a + b$, with $a = -4$ and $P = 5$.",
              r"So $5 = (-4) + b$.",
              r"Then $b = 5 - (-4) = 5 + 4 = 9$.",
              r"Check: $(-4) + 9 = 5$.",
          ],
          answer=r"The second movement is $9$, that is, $9$ units to the right."),
        W(old=("C15", "C16"), label="Carrom coin, Q2: many strikes",
          q=[r"Based on this new model, answer the following questions:",
             r"2. If there are multiple strikes causing movements in the order $1$, $-2$, $3$, $-4$, …, $-10$, what is the final position of the coin?"],
          steps=[
              r"Pair the movements in order. The first pair gives $1 + (-2) = -1$.",
              r"In the same way, $3 + (-4) = -1$, $5 + (-6) = -1$, $7 + (-8) = -1$ and $9 + (-10) = -1$.",
              r"There are $5$ pairs, so the final position is $(-1) + (-1) + (-1) + (-1) + (-1) = -5$.",
          ],
          answer=r"The coin is at $-5$, that is, $5$ units to the left of $0$."),
        W(old=("C17", "C18"), label="Try This: magnitudes and directions of a and b", take_a=["C12.VID1"],
          q=[r"From the figures below, what can you conclude about the magnitudes of $a$ and $b$ compared to each other, and what are their directions? Remember to start from $0$."],
          steps=[
              r"Figure $1$: from $0$, jump $a$ goes right and then jump $b$ comes back left. $P$ is to the left of $0$, so jump $b$ is longer than jump $a$.",
              r"Figure $2$: jump $a$ goes right and jump $b$ comes back left. $P$ is to the right of $0$, so jump $a$ is longer than jump $b$.",
              r"Figure $3$: jump $a$ goes left and jump $b$ comes back right. $P$ is at $0$, so the two jumps are equally long.",
          ],
          answer=r"In figure $1$, $a$ is rightward, $b$ is leftward and $b$ has the greater magnitude. In figure $2$, $a$ is rightward, $b$ is leftward and $a$ has the greater magnitude. In figure $3$, $a$ is leftward, $b$ is rightward and their magnitudes are equal."),
    ],

    # ---------------------------------------------------------------- Tokens
    "M1.S8.T8": [
        L("C19", [
            r"In addition to the number line, we used the token model to understand integers. We used this model to perform addition and subtraction in Grade $6$. Let us do a quick recall. " + TOKENS_MEAN,
        ] + NEED_REMOVE + REMOVE_REST),
        L("C20", [
            INVERSE_SAME,
            r"$7 - 18 = 7 + (-18)$ (additive inverse of $18$ is $-18$)",
        ]),
        L("C21", [
            r"$4 - (-12) = 4 + 12$ (additive inverse of $-12$ is $12$)",
            r"Note to the Teacher: Tokens of different shapes may be used for positive and negative numbers for visually challanged students.",
        ]),
        L("C22", [
            r"Additive inverse of an integer $a$ is represented as $-a$. So the additive inverse of $18$ is represented as $-(18) = -18$, and the additive inverse of $-18$ is represented as $-(-18) = 18$.",
        ]),
        L("C23", [
            TOKENS_MEAN,
            INVERSE_SAME,
        ]),
    ],
    "N1": [
        Q(old=None, label="Tokens: find (+7) - (+18)", afig="tokens_7_minus_18",
          q=[r"Find $(+7) - (+18)$."],
          a=NEED_REMOVE + REMOVE_REST),
        Q(old=None, label="Tokens: how many zero pairs",
          q=NEED_REMOVE + [r"How many?"],
          a=[r"We have $7$ positives and we need $11$ more. So we need to put in $11$ zero pairs."]),
        W(old=None, label="Math Talk: argue out the statements using tokens", afig="tokens_argue",
          q=[r"Using tokens, argue out the following statements.",
             r"(a) $7 - 18 = 7 + (-18)$ (additive inverse of $18$ is $-18$)",
             r"(b) $4 - (-12) = 4 + 12$ (additive inverse of $-12$ is $12$)"],
          steps=[
              r"(a), left side $7 - 18$: start with $7$ positives, put in $11$ zero pairs, and remove $18$ positives. $11$ negatives are left, which is $-11$.",
              r"(a), right side $7 + (-18)$: put $7$ positives and $18$ negatives together. $7$ zero pairs cancel and $11$ negatives are left, which is $-11$.",
              r"(b), left side $4 - (-12)$: start with $4$ positives, put in $12$ zero pairs, and remove $12$ negatives. $16$ positives are left, which is $16$.",
              r"(b), right side $4 + 12$: put $4$ positives and $12$ positives together. There are $16$ positives.",
          ],
          answer=r"Sample answer: Both sides of (a) are $-11$ and both sides of (b) are $16$. So subtracting a number is the same as adding its additive inverse."),
    ],

    # ================================================================ 2.2 the token bag
    "M2.S10.T10": [
        L("C26", [
            r"2.2 Multiplication of Integers",
            r"We used the token model to represent addition and subtraction of integers. We now explore how to model multiplication of integers using tokens.",
            r"Suppose we put some positive tokens into an empty bag as shown in the figure.",
            BAG_POSITIVE,
            r"Two green tokens $4$ times $= 8$",
        ]),
        L("C27", [
            r"We have seen this kind of multiplication of positive integers before. Can we use tokens to give meaning to multiplications like $4 \times (-2)$?",
            r"Let us see how.",
            r"For every new operation, we start with an empty bag.",
            r"$4 \times (-2)$ can be interpreted as placing $2$ negatives into an empty bag $4$ times. We use red tokens for negatives, so we place $2$ negatives into an empty bag $4$ times.",
            r"There are now $8$ red tokens or $8$ negatives in the bag, meaning $-8$.",
            r"$4 \times (-2) = (-8)$.",
            r"Two red tokens $4$ times $= -8$",
            r"$4 \times (-2) = -8$",
            r"Multiplier: $4$, Multiplicand: $-2$, Product: $-8$",
        ]),
        L("C28", [
            MULTIPLIER_SIGN,
            REMOVE_GREEN,
            r"But there are no tokens in the bag, because we start with an empty bag. Just as in the case of subtraction, to remove $2$ positives from an empty bag, we need to first place $2$ zero pairs inside and then remove the $2$ positives. We need to do this $4$ times.",
            r"Remove $2$ green tokens from the zero pairs, $4$ times",
            r"$(-4) \times 2 = -8$",
            r"After removing the positives, $8$ negatives are left in the bag. This is $-8$. This shows that $(-4) \times 2 = -8$.",
        ]),
        L("C29", BOTH_NEG + [
            r"Remove $2$ red tokens from the zero pairs, $4$ times",
            r"$(-4) \times (-2) = 8$",
        ] + BOTH_NEG_END),
        L("C33", [
            r"So far, we have established the following results by using tokens:",
            r"$4 \times 2 = 8$,",
            r"$4 \times (-2) = -8$,",
            r"$(-4) \times 2 = -8$, and",
            r"$(-4) \times (-2) = 8$.",
        ]),
    ],
    "M2.S11.T11": [
        Q(old=None, label="The bag: how many positives", qfig="bag_8_greens",
          q=[r"Suppose we put some positive tokens into an empty bag as shown in the figure.",
             r"How many positives are in the bag now?"],
          a=[BAG_POSITIVE]),
        W(old=("C34", "C35"), label="The bag: values of 4 x (-6) and 9 x (-7)",
          q=[r"Similarly find the values of $4 \times (-6)$ and $9 \times (-7)$?"],
          steps=[
              r"$4 \times (-6)$ means placing $6$ negatives into an empty bag $4$ times.",
              r"The bag then has $24$ negatives, so $4 \times (-6) = -24$.",
              r"$9 \times (-7)$ means placing $7$ negatives into an empty bag $9$ times.",
              r"The bag then has $63$ negatives, so $9 \times (-7) = -63$.",
          ],
          answer=r"$4 \times (-6) = -24$ and $9 \times (-7) = -63$."),
        Q(old=None, label="The bag: how to interpret (-4) x 2",
          q=[r"How can we interpret $(-4) \times 2$?"],
          a=[MULTIPLIER_SIGN, REMOVE_GREEN]),
        W(old=None, label="Math Talk: why green tokens are removed",
          q=[REMOVE_GREEN,
             r"Why are we trying to remove green tokens and not red tokens?"],
          steps=[
              r"In $(-4) \times 2$, the multiplier is $-4$ and the multiplicand is $2$.",
              r"The negative multiplier says that tokens are removed from the bag, $4$ times.",
              r"The multiplicand says which tokens are removed each time. It is $+2$, that is, two positives, and positives are green tokens.",
          ],
          answer=r"Sample answer: We remove green tokens because the multiplicand $2$ is positive. Red tokens would be removed if the multiplicand were $-2$."),
        Q(old=None, label="The bag: both integers negative", afig="tokens_neg4_neg2",
          q=[r"What happens when both the integers in the multiplication are negative? How do we model $(-4) \times (-2)$ with tokens?"],
          a=BOTH_NEG + BOTH_NEG_END),
    ],
    "M2.S12.T12": [
        W(old=("C36", "C37"), label="Figure it Out, Q1: the token interpretation", figure_it_out=True,
          q=[r"1. Using the token interpretation, find the values of:",
             r"(a) $3 \times (-2)$",
             r"(b) $(-5) \times (-2)$",
             r"(c) $(-4) \times (-1)$",
             r"(d) $(-7) \times 3$"],
          steps=[
              r"(a): Place $2$ negatives into an empty bag $3$ times. There are $6$ negatives, so $3 \times (-2) = -6$.",
              r"(b): Remove $2$ negatives $5$ times. First place $10$ zero pairs. After removing $10$ negatives, $10$ positives are left, so $(-5) \times (-2) = 10$.",
              r"(c): Remove $1$ negative $4$ times. First place $4$ zero pairs. After removing $4$ negatives, $4$ positives are left, so $(-4) \times (-1) = 4$.",
              r"(d): Remove $3$ positives $7$ times. First place $21$ zero pairs. After removing $21$ positives, $21$ negatives are left, so $(-7) \times 3 = -21$.",
          ],
          answer=r"(a) $-6$; (b) $10$; (c) $4$; (d) $-21$."),
        W(old=("C38", "C39"), label="Figure it Out, Q2: using a known product", figure_it_out=True,
          q=[r"2. If $123 \times 456 = 56088$, without calculating, find the value of:",
             r"(a) $(-123) \times 456$",
             r"(b) $(-123) \times (-456)$",
             r"(c) $(123) \times (-456)$"],
          steps=[
              r"Only the signs change, so every product has the magnitude $56088$.",
              r"(a): One integer is negative and the other positive, so the product is negative: $(-123) \times 456 = -56088$.",
              r"(b): Both integers are negative, so the product is positive: $(-123) \times (-456) = 56088$.",
              r"(c): One integer is positive and the other negative, so the product is negative: $123 \times (-456) = -56088$.",
          ],
          answer=r"(a) $-56088$; (b) $56088$; (c) $-56088$."),
        W(old=("C40", "C41"), label="Figure it Out, Q3: a rule to multiply two integers", figure_it_out=True,
          q=[r"3. Try to frame a simple rule to multiply two integers."],
          steps=[
              r"Multiply the two numbers without their signs, that is, multiply their magnitudes.",
              r"If both integers have the same sign, the product is positive.",
              r"If the two integers have different signs, the product is negative.",
          ],
          answer=r"Sample answer: Multiply the magnitudes. The same signs give a positive product and different signs give a negative product."),
    ],
    "N2": [
        L("C30", [SETS_INTRO, SETS_SAME]),
        L("C32", REMOVAL_SEEN + [ADDING_INSTEAD]),
    ],
    "N3": [
        W(old=None, label="Math Talk: three token sets taken 4 times", take_q=["C30.IMG2"],
          q=[SETS_INTRO, SETS_SAME,
             r"What integer do we get as the final answer in each case? Do we get different answers because the sets look different, or the same answer because they all represent $-2$?"],
          steps=[
              r"Set (a) has $2$ negatives. Placing it $4$ times gives $8$ negatives, which is $-8$.",
              r"Set (b) has $4$ negatives and $2$ positives. Placing it $4$ times gives $16$ negatives and $8$ positives. $8$ zero pairs cancel and $8$ negatives are left, which is $-8$.",
              r"Set (c) has $6$ negatives and $4$ positives. Placing it $4$ times gives $24$ negatives and $16$ positives. $16$ zero pairs cancel and $8$ negatives are left, which is $-8$.",
          ],
          answer=r"Sample answer: We get $-8$ in every case. The sets look different, but they all represent $-2$, and the extra tokens form zero pairs."),
        W(old="C31", label="Check with different token sets for 4",
          q=[r"Check this for $5 \times 4$, by taking different token sets corresponding to $4$."],
          steps=[
              r"One set for $4$ is $4$ positives. Placing it $5$ times gives $20$ positives, which is $20$.",
              r"Another set for $4$ is $5$ positives and $1$ negative. Placing it $5$ times gives $25$ positives and $5$ negatives.",
              r"$5$ zero pairs cancel and $20$ positives are left, which is $20$.",
          ],
          answer=r"Sample answer: Both token sets give $5 \times 4 = 20$."),
        Q(old=None, label="Math Talk: multiplying by adding tokens",
          q=REMOVAL_SEEN + [r"Using this, can $-4 \times 2$ be defined through a process of addition of tokens instead of removal of tokens?"],
          a=[ADDING_INSTEAD]),
    ],

    # ---------------------------------------------------------------- Patterns
    "M2.S13.T13": [
        L("C42", [
            r"Patterns in Integer Multiplication",
            r"We have explored the multiplication of integers in cases where the multiplier is positive, when it is negative, when the multiplicand is positive and when it is negative. Using this understanding, let us construct a sequence of multiplications and observe the patterns.",
        ] + PAT_POS + [POS_NOTICE, POS_YES] + PAT_POS_BELOW),
        L("C43", PAT_NEG + [NEG_NOTICE, NEG_EVEN] + PAT_NEG_BELOW),
        L("C44", [
            r"We can see from these patterns that, what is true for multiplication when the integers are positive, is also true when the integers are negative.",
        ]),
        L("C45", [
            r"With this understanding of multiplication of integers, let us look at the times $3$ tables when the multipliers and multiplicands are positive, and when they are negative.",
        ] + TIMES_THREE + [
            r"We observe the following:",
            r"• The magnitude of the product does not change with the change in the signs of the multiplier and the multiplicand.",
            r"• When both the multiplier and the multiplicand are positive, the product is positive.",
            r"• When both the multiplier and the multiplicand are negative, the product is positive.",
            r"• When one of the multiplier or the multiplicand is positive and the other is negative, their product is negative.",
        ]),
        L("C48", [
            r"When two integers are multiplied, the product is positive when both the multiplier and multiplicand are positive, or when both are negative. The product is negative if one of them is positive and the other is negative.",
        ]),
    ],
    "N4": [
        Q(old=None, label="Pattern with the multiplicand 3",
          q=[r"Using this understanding, let us construct a sequence of multiplications and observe the patterns."] + PAT_POS +
            [r"What do you notice in this pattern? Can you describe it?"],
          a=[POS_NOTICE]),
        Q(old=None, label="Does the pattern continue below zero",
          q=PAT_POS + [r"Will this pattern continue when the multiplier goes below zero and becomes a negative number?"],
          a=[POS_YES] + PAT_POS_BELOW),
        Q(old=None, label="Pattern with a negative multiplicand",
          q=[r"What is the pattern when the multiplicand is a negative integer?"] + PAT_NEG,
          a=[NEG_NOTICE]),
        Q(old=None, label="Does this pattern continue below zero",
          q=PAT_NEG + [r"Will this pattern continue when the multiplier goes below zero and becomes a negative integer?"],
          a=[r"Yes!", NEG_EVEN] + PAT_NEG_BELOW),
    ],
    "M2.S14.T14": [
        W(old=("C49", "C50"), label="Figure it Out: find the products", figure_it_out=True,
          q=[r"Find the following products.",
             r"(a) $4 \times (-3)$",
             r"(b) $(-6) \times (-3)$",
             r"(c) $(-5) \times (-1)$",
             r"(d) $(-8) \times 4$",
             r"(e) $(-9) \times 10$",
             r"(f) $10 \times (-17)$"],
          steps=[
              r"(a): The signs are different, so $4 \times (-3) = -12$.",
              r"(b): The signs are the same, so $(-6) \times (-3) = 18$.",
              r"(c): The signs are the same, so $(-5) \times (-1) = 5$.",
              r"(d): The signs are different, so $(-8) \times 4 = -32$.",
              r"(e): The signs are different, so $(-9) \times 10 = -90$.",
              r"(f): The signs are different, so $10 \times (-17) = -170$.",
          ],
          answer=r"(a) $-12$; (b) $18$; (c) $5$; (d) $-32$; (e) $-90$; (f) $-170$."),
    ],
    "N5": [
        L("C46", ONE_TIMES + ONE_TIMES_ANS + [
            r"What is the value of the expression $-1 \times a$?",
            r"When '$a$' is positive, then from our observations on integer multiplication, the product has the same magnitude as '$a$' but is negative.",
            r"When '$a$' is negative, then the product has the same magnitude as '$a$' but is positive.",
            r"In each case, we notice that the product is the additive inverse of the multiplicand '$a$'. Thus,",
            r"$-1 \times a = -a$ (for all integers $a$).",
        ]),
        L("C47", SWAP_TABLE + [SWAP_SAME, SWAP_MAGNITUDE] + SWAP_SIGN + [
            r"Brahmagupta's Rules for Multiplication and Division of Positive and Negative Numbers",
            r"Just like for addition and subtraction of integers, Brahmagupta in his Brāhmasphuṭasiddhānta ($628$ CE) also articulated explicit rules for integer multiplication and division. He used the notions of fortune (dhana) for positive values and debt (ṛṇa) for negative values. In his Brāhmasphuṭasiddhānta ($18.30$-$32$), Brahmagupta wrote:",
            r"“The product or quotient of two fortunes is a fortune.",
            r"The product or quotient of two debts is a fortune.",
            r"The product or quotient of a debt and a fortune is a debt.",
            r"The product or quotient of a fortune and a debt is a debt.”",
            r"This represented the first time that rules for multiplication and division of positive and negative numbers were articulated, and was an important step in the development of arithmetic and algebra!",
        ]),
    ],
    "N6": [
        Q(old=None, label="1 x a for negative integers",
          q=ONE_TIMES + [r"Is this true for all negative integers too?"],
          a=ONE_TIMES_ANS),
        W(old=None, label="Swapping the numbers: fill in the blanks",
          q=[r"In the case of integers, is the product the same when we swap the multiplier and the multiplicand? Try this for some numbers."] + SWAP_TABLE,
          steps=[
              r"$30 \times 12 = 360$ and the signs are different, so $-30 \times 12 = -360$.",
              r"In the same way, $12 \times -30 = -360$.",
              r"In the last pair, $14 \times -5 = -70$, and $-5 \times 14 = -70$, so the blank is $14$.",
          ],
          answer=r"The blanks are $-360$, $-360$ and $14$. Yes, the product is the same when we swap the multiplier and the multiplicand."),
        Q(old=None, label="Swapping the numbers: what do you notice",
          q=SWAP_TABLE + [r"What do you notice in these pairs of multiplication statements?"],
          a=[SWAP_SAME]),
        Q(old=None, label="Swapping the numbers: will this always happen",
          q=[r"The product is the same when we 'swap' the multiplier and multiplicand.",
             r"Will this always happen?"],
          a=[SWAP_MAGNITUDE]),
        Q(old=None, label="Swapping the numbers: does the sign change",
          q=[r"Does the sign of the product change if we swap the multiplier and multiplicand?"],
          a=SWAP_SIGN),
    ],

    # ================================================================ Examples
    "M3.S16.T16": [
        L("C55", [EXAM_Q] + EXAM_SOL),
        L("C56", LIFT_Q + LIFT_SOL),
        L("C57", [
            r"The elevator's positions above the ground are represented as positive integers and positions below the ground are represented as negative integers.",
            r"Let us say that the speed and direction of the elevator are represented by an integer (metres per minute). It is $+3$ when it is moving up and it is $(-3)$ when moving down.",
        ]),
    ],
    "M3.S17.T17": [
        Q(old=None, label="Example 1: Mala's total marks", q=[EXAM_Q], a=EXAM_SOL),
        W(old=("C58", "C59"), label="Maximum and minimum possible marks",
          q=[r"An exam has $50$ multiple choice questions. $5$ marks are given for every correct answer and $2$ negative marks for every wrong answer.",
             r"What are the maximum possible marks in the exam? What are the minimum possible marks?"],
          steps=[
              r"The marks are the most when all $50$ answers are correct: $50 \times 5 = 250$.",
              r"The marks are the least when all $50$ answers are wrong: $50 \times (-2) = -100$.",
          ],
          answer=r"The maximum possible marks are $250$ and the minimum possible marks are $-100$."),
        Q(old=("C60", "C61"), label="Example 2: the elevator in a mining shaft", q=LIFT_Q, a=LIFT_SOL),
        W(old=None, label="Example 2 (b) using Method 1",
          q=[r"The elevator moves $3$ metres per minute.",
             r"(b) If it begins to descend from $15$ m above the ground, what will be its position after $45$ minutes?",
             r"Find the solution to part (b) using Method $1$ described above."],
          steps=[
              r"The elevator moves at $3$ metres per minute. So in $45$ minutes it moves $45 \times 3 = 135$ metres.",
              r"It starts at the position $15$ and descends, so we subtract $135$ from $15$.",
              r"$15 - 135 = (-120)$.",
          ],
          answer=r"It will reach the $(-120)$ metre position, which is $120$ metres below the ground."),
    ],

    # ---------------------------------------------------------------- Magic grid
    "M3.S20.T20": [
        L("C70", [
            r"A Magic Grid of Integers",
            GRID_INTRO,
        ] + GRID_STEPS + [
            r"An example is shown below.",
            r"[[keep:C70.IMG2]]",
        ]),
        L("C72", [r"A Magic Grid of Integers"] + GRID_STEPS),
    ],
    "M3.S21.T21": [
        W(old=None, label="Magic grid: follow the steps", qfig="magic_grid_steps",
          q=[GRID_INTRO] + GRID_STEPS,
          steps=[
              r"Circle $-6$ and strike out row $1$ and column $4$.",
              r"Circle $14$ and strike out row $2$ and column $2$.",
              r"Circle $20$ and strike out row $4$ and column $1$.",
              r"Only $18$ is left unstruck, so circle it.",
              r"Multiply the circled numbers: $(-6) \times 14 \times 20 \times 18 = -30240$.",
          ],
          answer=r"Sample answer: The circled numbers are $-6$, $14$, $20$ and $18$, and their product is $-30240$."),
        W(old=("C73", "C74"), label="Magic grid: try again with different numbers",
          q=[r"Try again, and choose different numbers this time. What product did you get? Was it different from the first time? Try a few more times with different numbers!"],
          steps=[
              r"Circle $8$, then $14$, then $18$, then $-15$. Each one is in a new row and a new column.",
              r"The product is $8 \times 14 \times 18 \times (-15) = -30240$.",
              r"Another choice is $12$, $-28$, $-10$ and $-9$. The product is $12 \times (-28) \times (-10) \times (-9) = -30240$.",
          ],
          answer=r"Sample answer: The product is $-30240$. It is not different from the first time."),
        W(old=None, label="Magic grid: play the same game with the grid below", qfig="magic_grid_second",
          q=[r"Play the same game with the grid below. What answer do you get?"],
          steps=[
              r"Choose one number from each row and each column, for example $-6$ from row $1$, $-42$ from row $2$, $-6$ from row $3$ and $20$ from row $4$.",
              r"Multiply them: $(-6) \times (-42) \times (-6) \times 20 = -30240$.",
          ],
          answer=r"The product is $-30240$."),
        W(old="C71", label="Try This: what is so special about these grids", qfig="magic_grid_special",
          take_a=["C71.IMG1", "C71.IMG2"],
          q=[r"What is so special about these grids? Is the magic in the numbers or the way they are arranged or both?"],
          steps=[
              r"Every number in the grid is a row number times a column number. The row numbers are $2$, $-7$, $3$, $5$ and the column numbers are $4$, $-2$, $6$, $-3$.",
              r"For example, $(-7) \times 6 = -42$ and $5 \times 6 = 30$.",
              r"The game picks exactly one number from every row and every column, so each row number and each column number is used exactly once.",
              r"So the product is always $2 \times (-7) \times 3 \times 5 \times 4 \times (-2) \times 6 \times (-3) = -30240$.",
          ],
          answer=r"Sample answer: The magic is in both. The numbers are products of row numbers and column numbers, and they are arranged like a multiplication table, so every choice gives $-30240$."),
        W(old=None, label="Try This: make more such grids", take_a=["C72.VID1", "C72.IMG1"],
          q=[r"Can you make more such grids?"],
          steps=[
              r"Choose four row numbers, say $1$, $-2$, $3$, $-1$, and four column numbers, say $2$, $5$, $-1$, $4$.",
              r"Fill each box with its row number times its column number. The first row is $2$, $5$, $-1$, $4$ and the second row is $-4$, $-10$, $2$, $-8$.",
              r"The third row is $6$, $15$, $-3$, $12$ and the fourth row is $-2$, $-5$, $1$, $-4$.",
              r"Every game on this grid uses each of these eight numbers once: $1 \times (-2) \times 3 \times (-1) \times 2 \times 5 \times (-1) \times 4 = -240$.",
          ],
          answer=r"Sample answer: Yes. Fill a grid with row numbers times column numbers. The grid made here always gives $-240$."),
    ],

    # ================================================================ Division
    "M4.S22.T22": [
        L("C75", [
            r"Division of Integers",
            r"We have earlier seen how division can be converted into multiplication. For example, $(-100) \div 25$ can be reframed as, 'what should be multiplied to $25$ to get $(-100)$?'. That is,",
            r"$25 \times ? = (-100)$.",
            r"We know that",
            r"$25 \times (-4) = (-100)$.",
            r"Therefore,",
            r"$(-100) \div 25 = (-4)$.",
        ]),
        L("C76", [
            r"Similarly, $(-100) \div (-4)$ can be reframed as, 'What should be multiplied to $(-4)$ to get $(-100)$?'",
            r"$(-4) \times ? = (-100)$.",
            r"We know that",
            r"$(-4) \times 25 = (-100)$.",
            r"Therefore,",
            r"$(-100) \div (-4) = 25$.",
        ]),
        L("C77", [
            r"Similarly, we know that",
            r"$(-25) \times (-2) = 50$.",
            r"Therefore,",
            r"$50 \div (-25) = (-2)$.",
        ]),
        L("C78", DIV_RULES),
        L("C79", [
            r"When two integers are divided, the quotient is positive when both the dividend and divisor are positive, or both are negative. The quotient is negative when one of them is positive and the other is negative.",
        ]),
    ],
    "N7": [
        Q(old=None, label="The rules for integer division",
          q=[r"$(-100) \div 25 = (-4)$.",
             r"$(-100) \div (-4) = 25$.",
             r"$50 \div (-25) = (-2)$.",
             r"Can you summarise the rules for integer division looking at the above pattern?"],
          a=DIV_RULES),
    ],
    "M4.S23.T23": [
        W(old=("C80", "C81"), label="Figure it Out, Q1: find the values", figure_it_out=True,
          q=[r"1. Find the values of:",
             r"(a) $14 \times (-15)$",
             r"(b) $-16 \times (-5)$",
             r"(c) $36 \div (-18)$",
             r"(d) $(-46) \div (-23)$"],
          steps=[
              r"(a): The signs are different, so $14 \times (-15) = -210$.",
              r"(b): The signs are the same, so $-16 \times (-5) = 80$.",
              r"(c): The signs are different, so $36 \div (-18) = -2$.",
              r"(d): The signs are the same, so $(-46) \div (-23) = 2$.",
          ],
          answer=r"(a) $-210$; (b) $80$; (c) $-2$; (d) $2$."),
        W(old=("C62", "C63"), label="Figure it Out, Q2: the freezing process", figure_it_out=True,
          q=[r"2. A freezing process requires that the room temperature be lowered from $32^\circ$C at the rate of $5^\circ$C every hour. What will be the room temperature $10$ hours after the process begins?"],
          steps=[
              r"Lowering by $5^\circ$C every hour is a change of $-5^\circ$C every hour.",
              r"The change in $10$ hours is $10 \times (-5) = -50$.",
              r"The temperature is $32 + (-50) = -18$.",
          ],
          answer=r"The room temperature will be $-18^\circ$C."),
        W(old=("C64", "C65"), label="Figure it Out, Q3: the cement company", figure_it_out=True,
          q=[r"3. A cement company earns a profit of ₹$8$ per bag of white cement sold and a loss of ₹$5$ per bag of grey cement sold. [Represent the profit/loss as integers.]",
             r"(a) The company sells $3{,}000$ bags of white cement and $5{,}000$ bags of grey cement in a month. What is its profit or loss?",
             r"(b) If the number of bags of grey cement sold is $6{,}400$ bags, what is the number of bags of white cement the company must sell to have neither profit nor loss."],
          steps=[
              r"A profit of ₹$8$ is $+8$ and a loss of ₹$5$ is $-5$.",
              r"(a): White cement gives $3000 \times 8 = 24000$ and grey cement gives $5000 \times (-5) = -25000$.",
              r"The total is $24000 + (-25000) = -1000$, which is a loss of ₹$1000$.",
              r"(b): Grey cement gives $6400 \times (-5) = -32000$.",
              r"White cement must give $+32000$, so the number of bags is $32000 \div 8 = 4000$.",
          ],
          answer=r"(a) A loss of ₹$1000$; (b) $4000$ bags of white cement."),
        W(old=("C82", "C83"), label="Figure it Out, Q4: replace the blank", figure_it_out=True,
          q=[r"4. Replace the blank with an integer to make a true statement.",
             r"(a) $(-3) \times \underline{\hspace{1.2em}} = 27$",
             r"(b) $5 \times \underline{\hspace{1.2em}} = (-35)$",
             r"(c) $\underline{\hspace{1.2em}} \times (-8) = (-56)$",
             r"(d) $\underline{\hspace{1.2em}} \times (-12) = 132$",
             r"(e) $\underline{\hspace{1.2em}} \div (-8) = 7$",
             r"(f) $\underline{\hspace{1.2em}} \div 12 = -11$"],
          steps=[
              r"(a): $27 \div (-3) = -9$.",
              r"(b): $(-35) \div 5 = -7$.",
              r"(c): $(-56) \div (-8) = 7$.",
              r"(d): $132 \div (-12) = -11$.",
              r"(e): The blank is $7 \times (-8) = -56$.",
              r"(f): The blank is $(-11) \times 12 = -132$.",
          ],
          answer=r"(a) $-9$; (b) $-7$; (c) $7$; (d) $-11$; (e) $-56$; (f) $-132$."),
    ],

    # ================================================================ Expressions
    "M5.S25.T25": [
        L("C88", [r"Expressions Using Integers"] + GROUP_WORK + [
            ASSOC,
            r"In general, for any three integers $a$, $b$, and $c$,",
            r"$a \times (b \times c) = (a \times b) \times c$.",
            r"In the expression $5 \times -3 \times 4$, try to multiply $5$ and $4$ first and then multiply the product with $-3$: $(5 \times 4) \times -3$.",
            r"$5 \times 4 = 20$, and $20 \times -3 = -60$.",
            r"This also gives the same product.",
            ANY_ORDER,
        ]),
        L("C90", NEG_ONE_SERIES + [NEG_ONE_SAYS]),
        L("C92", ASSOC_SUMMARY + [ANY_ORDER]),
    ],
    "M5.S26.T26": [
        Q(old=None, label="Does the grouping matter",
          q=[r"What is the value of the expression $5 \times -3 \times 4$? Does it matter whether we multiply $5 \times -3$ and then multiply the product with $4$, or if we multiply $-3 \times 4$ first and then multiply the product with $5$?"],
          a=GROUP_WORK),
        Q(old="C89", label="More products of 3 integers",
          q=[r"Take a few more examples of multiplication of $3$ integers and check this property. What do you observe?"],
          a=[ASSOC]),
        W(old=None, label="Different orders of evaluating",
          q=[r"Are there orders in which $5 \times -3 \times 4$ can be evaluated? Will the product be the same in all these cases?"],
          steps=[
              r"First $5$ and $-3$: $(5 \times -3) \times 4 = -15 \times 4 = -60$.",
              r"First $-3$ and $4$: $5 \times (-3 \times 4) = 5 \times -12 = -60$.",
              r"First $5$ and $4$: $(5 \times 4) \times -3 = 20 \times -3 = -60$.",
          ],
          answer=r"Yes, any two of the three numbers can be multiplied first. The product is $-60$ in all these cases."),
        W(old=("C93", "C94"), label="25 x -6 x 12 in all the different orders",
          q=[r"Multiply the expression $25 \times -6 \times 12$ in all the different orders and check if the product is the same in all cases."],
          steps=[
              r"$(25 \times -6) \times 12 = -150 \times 12 = -1800$.",
              r"$25 \times (-6 \times 12) = 25 \times -72 = -1800$.",
              r"$(25 \times 12) \times -6 = 300 \times -6 = -1800$.",
          ],
          answer=r"The product is the same in all cases: $-1800$."),
        W(old=None, label="Generalise the products of -1",
          q=NEG_ONE_SERIES + [NEG_ONE_SAYS + r" Can you generalise these statements further?"],
          steps=[
              r"Two factors of $-1$ make $1$.",
              r"When $-1$ is multiplied an even number of times, all the factors form such pairs, so the product is $1$.",
              r"When $-1$ is multiplied an odd number of times, one $-1$ is left over after pairing, so the product is $-1$.",
          ],
          answer=r"When $-1$ is multiplied an even number of times the product is positive. When it is multiplied an odd number of times the product is negative."),
        W(old="C91", label="Math Talk: the sign of a product of many integers",
          q=[r"Using this understanding of multiplication of many integers, can you give a simple rule to find the sign of the product of many integers?"],
          steps=[
              r"Count the negative integers in the product. Each pair of negative integers gives a positive product.",
              r"If the count is even, the product is positive. If the count is odd, one negative integer is left over and the product is negative.",
              r"For example, $(-2) \times 3 \times (-1) \times (-4)$ has $3$ negative integers, so it is negative: $(-2) \times 3 \times (-1) \times (-4) = -24$.",
          ],
          answer=r"Sample answer: When none of the integers is $0$, the product is positive if the number of negative integers is even, and negative if it is odd."),
    ],

    # ---------------------------------------------------------------- Distributive property
    "M5.S28.T28": [
        L("C99", [
            r"Now, consider the expression $5 \times (4 + (-2))$. As in the case of positive integers, is this expression equal to $5 \times 4 + 5 \times (-2)$?",
            r"We see that it does. Recall that we call this property the distributive property.",
            r"What do you observe? We see that the distributive property seems to hold for integers, as well. Will this always happen?",
        ]),
        L("C100", [
            r"In the case of positive integers, we used a rectangular arrangement of objects to visually understand why the distributive property holds. We can use the same setup even in the case of integers by using green tokens for positive numbers and red tokens for negative numbers. For example, consider the following rectangular arrangement of tokens -",
            r"[[keep:C100.IMG2]]",
            r"We see that the overall arrangement represents $4 \times (2 + (-3))$, and it is clear that this also equals the sum of $4 \times 2$ and $4 \times (-3)$.",
            r"Thus, for any integers $a$, $b$, and $c$, we have",
            r"$a \times (b + c) = (a \times b) + (a \times c)$.",
        ]),
        L("C101", DIST_SUMMARY),
    ],
    "M5.S29.T29": [
        Q(old=None, label="Is multiplication distributive here",
          q=[r"Now, consider the expression $5 \times (4 + (-2))$. As in the case of positive integers, is this expression equal to $5 \times 4 + 5 \times (-2)$?"],
          a=[r"We see that it does. Recall that we call this property the distributive property."]),
        Q(old=("C102", "C103"), label="Check the distributive property",
          q=[r"Check if the distributive property holds for $(-2) \times (4 + (-3))$ (that is, if this expression equals $(-2) \times 4 + (-2) \times (-3)$), and for a few other such expressions of your choice.",
             r"What do you observe?"],
          a=[r"We see that the distributive property seems to hold for integers, as well."]),
        W(old=("C104", "C105"), label="Try This: show the distributive property with tokens",
          q=[r"Can you visually show the distributive property for an expression like $-4 \times (2 + (-3))$? [Hint: Use the fact that multiplying a number by $-4$ is adding the inverse of the number $4$ times.]"],
          steps=[
              r"One row for $2 + (-3)$ has $2$ positives and $3$ negatives. Its inverse has $2$ negatives and $3$ positives.",
              r"Multiplying by $-4$ is adding this inverse row $4$ times.",
              r"The first block then has $8$ negatives, which is $(-4) \times 2 = -8$.",
              r"The second block has $12$ positives, which is $(-4) \times (-3) = 12$.",
              r"In the whole arrangement, $8$ zero pairs cancel and $4$ positives are left.",
          ],
          answer=r"Yes: $-4 \times (2 + (-3)) = (-4) \times 2 + (-4) \times (-3) = -8 + 12 = 4$."),
    ],

    # ---------------------------------------------------------------- Pick the pattern
    "M5.S31.T31": [
        L("C112", [r"Pick the Pattern", MACHINES_INTRO] + MACHINE_ONE + [LAST_GROUP]),
        L("C114", [MACHINES_INTRO, MACHINE_ONE[2]]),
    ],
    "M5.S32.T32": [
        Q(old=None, label="Pick the Pattern: Machine 1", take_q=["C112.IMG2"],
          q=[MACHINES_INTRO, r"Find the operations being done by Machine $1$."],
          a=MACHINE_ONE),
        W(old=("C115", "C116"), label="Pick the Pattern: the last group of Machine 1",
          q=[LAST_GROUP],
          steps=[
              r"$(-10) + (-12) = -22$.",
              r"Subtracting $-9$ is the same as adding $9$: $(-22) - (-9) = (-22) + 9 = -13$.",
          ],
          answer=r"$(-10) + (-12) - (-9) = -13$."),
        W(old=("C117", "C118"), label="Pick the Pattern: Machine 2", absorb=["C113"],
          q=[r"Find the operations being done by Machine $2$ and fill in the blank."],
          steps=[
              r"Look at the row $5$, $3$, $7$ with the result $-22$: $-(5 \times 3) - 7 = -22$.",
              r"Check the row $4$, $8$, $-3$: $-(4 \times 8) - (-3) = -29$. Check the row $6$, $-11$, $12$: $-(6 \times (-11)) - 12 = 54$.",
              r"Check the row $-3$, $9$, $-8$: $-((-3) \times 9) - (-8) = 35$. Check the row $-7$, $4$, $6$: $-((-7) \times 4) - 6 = 22$.",
              r"For the last row: $-((-10) \times (-12)) - (-9) = -120 + 9 = -111$.",
          ],
          answer=r"Machine $2$ does $-(a \times b) - c$, where $a$, $b$ and $c$ are the first, second and third numbers. The blank is $-111$."),
        W(old=None, label="Math Talk: make your own machine",
          q=[r"Make your own machine and challenge your peers in finding its operations."],
          steps=[
              r"Choose a rule, say $a \times b + c$, where $a$, $b$ and $c$ are the three numbers.",
              r"Make some rows with it: $2 \times (-3) + 4 = -2$, $(-5) \times (-2) + 1 = 11$ and $4 \times 6 + (-10) = 14$.",
              r"Show your friends only the numbers and the results. Then give a new row, $-3$, $7$, $5$, and ask for the rule and the result: $(-3) \times 7 + 5 = -16$.",
          ],
          answer=r"Sample answer: A machine with the rule $a \times b + c$. For the numbers $-3$, $7$, $5$ it gives $-16$."),
    ],

    # ---------------------------------------------------------------- end-of-chapter Figure it Out
    "M5.S33.T33": [
        W(old=("C106", "C107"), label="Figure it Out, Q1 (a)", figure_it_out=True,
          q=[r"1. Find the values of the following expressions:",
             r"(a) $(-5) \times (18 + (-3))$"],
          steps=[
              r"$18 + (-3) = 15$.",
              r"$(-5) \times 15 = -75$.",
          ],
          answer=r"(a) $-75$."),
        W(old=("C95", "C96"), label="Figure it Out, Q1 (b) and (c)", figure_it_out=True,
          q=[r"1. Find the values of the following expressions:",
             r"(b) $(-7) \times 4 \times (-1)$",
             r"(c) $(-2) \times (-1) \times (-5) \times (-3)$"],
          steps=[
              r"(b): $(-7) \times 4 = -28$, and $(-28) \times (-1) = 28$.",
              r"(c): There are four negative integers, so the product is positive: $(-2) \times (-1) \times (-5) \times (-3) = 30$.",
          ],
          answer=r"(b) $28$; (c) $30$."),
        W(old=("C84", "C85"), label="Figure it Out, Q2", figure_it_out=True,
          q=[r"2. Find the values of the following expressions:",
             r"(a) $(-27) \div 9$",
             r"(b) $84 \div (-4)$",
             r"(c) $(-56) \div (-2)$"],
          steps=[
              r"(a): The signs are different, so $(-27) \div 9 = -3$.",
              r"(b): The signs are different, so $84 \div (-4) = -21$.",
              r"(c): The signs are the same, so $(-56) \div (-2) = 28$.",
          ],
          answer=r"(a) $-3$; (b) $-21$; (c) $28$."),
        W(old=("C51", "C52"), label="Figure it Out, Q3", figure_it_out=True,
          q=[r"3. Find the integer whose product with $(-1)$ is:",
             r"(a) $27$",
             r"(b) $-31$",
             r"(c) $-1$",
             r"(d) $1$",
             r"(e) $0$"],
          steps=[
              r"$-1 \times a = -a$, so the integer we need is the additive inverse of the given product.",
              r"(a): $(-27) \times (-1) = 27$.",
              r"(b): $31 \times (-1) = -31$.",
              r"(c): $1 \times (-1) = -1$.",
              r"(d): $(-1) \times (-1) = 1$.",
              r"(e): $0 \times (-1) = 0$.",
          ],
          answer=r"(a) $-27$; (b) $31$; (c) $1$; (d) $-1$; (e) $0$."),
        W(old=("C24", "C25"), label="Figure it Out, Q4", figure_it_out=True,
          q=[r"4. If $47 - 56 + 14 - 8 + 2 - 8 + 5 = -4$, then find the value of $-47 + 56 - 14 + 8 - 2 + 8 - 5$ without calculating the full expression."],
          steps=[
              r"Every number in the second expression is the additive inverse of the matching number in the first.",
              r"So the value of the second expression is the additive inverse of the value of the first.",
              r"The additive inverse of $-4$ is $-(-4) = 4$.",
          ],
          answer=r"$-47 + 56 - 14 + 8 - 2 + 8 - 5 = 4$."),
        W(old=("C121", "C122"), label="Figure it Out, Q5: the modified Collatz rule", figure_it_out=True,
          qfig="collatz_example",
          q=[r"5. Do you remember the Collatz Conjecture from last year? Try a modified version with integers. The rule is - start with any number; if the number is even, take half of it; if the number is odd, multiply it by $-3$ and add $1$; repeat. An example sequence is shown below.",
             r"$-7 \rightarrow 22 \rightarrow 11 \rightarrow -32 \rightarrow -16 \rightarrow -8 \rightarrow -4 \rightarrow -2 \rightarrow -1 \rightarrow 4 \rightarrow 2 \rightarrow 1 \rightarrow -2$",
             r"Try this with different starting numbers: $(-21)$, $(-6)$, and so on. Describe the patterns you observe."],
          steps=[
              r"Start with $-21$: $-21 \rightarrow 64 \rightarrow 32 \rightarrow 16 \rightarrow 8 \rightarrow 4 \rightarrow 2 \rightarrow 1 \rightarrow -2 \rightarrow -1 \rightarrow 4$.",
              r"Start with $-6$: $-6 \rightarrow -3 \rightarrow 10 \rightarrow 5 \rightarrow -14 \rightarrow -7$, and from $-7$ it follows the example.",
              r"Once a sequence reaches $4$, the numbers $4, 2, 1, -2, -1$ repeat again and again.",
              r"Not every start ends this way. Starting with $13$ gives $13 \rightarrow -38 \rightarrow -19 \rightarrow 58 \rightarrow 29 \rightarrow -86$, and after more steps it comes back to $13$.",
          ],
          answer=r"Sample answer: Starting with $-7$, $-21$ or $-6$, the sequence ends in the repeating loop $4, 2, 1, -2, -1$. Some other starting numbers, such as $13$, go round a different loop."),
        W(old=("C66", "C67"), label="Figure it Out, Q6", figure_it_out=True,
          q=[r"6. In a test, $(+4)$ marks are given for every correct answer and $(-2)$ marks are given for every incorrect answer.",
             r"(a) Anita answered all the questions in the test. She scored $40$ marks even though $15$ of her answers were correct. How many of her answers were incorrect? How many questions are in the test?",
             r"(b) Anil scored $(-10)$ marks even though he had $5$ correct answers. How many of his answers were incorrect? Did he leave any questions unanswered?"],
          steps=[
              r"(a): Anita got $15 \times 4 = 60$ marks for her correct answers.",
              r"Her incorrect answers gave $40 - 60 = -20$ marks, so their number is $(-20) \div (-2) = 10$.",
              r"She answered all the questions, so the test has $15 + 10 = 25$ questions.",
              r"(b): Anil got $5 \times 4 = 20$ marks for his correct answers.",
              r"His incorrect answers gave $(-10) - 20 = -30$ marks, so their number is $(-30) \div (-2) = 15$.",
              r"He answered $5 + 15 = 20$ of the $25$ questions, so $25 - 20 = 5$ were left unanswered.",
          ],
          answer=r"(a) $10$ answers were incorrect and the test has $25$ questions. (b) $15$ answers were incorrect. Yes, he left $5$ questions unanswered."),
        W(old=("C119", "C120"), label="Figure it Out, Q7: pick the pattern", figure_it_out=True,
          q=[r"7. Pick the pattern - find the operations done by the machine shown below."],
          steps=[
              r"Let the three numbers be $a$, $b$ and $c$. Try the rule $a - b \times c$.",
              r"$4 - 8 \times (-3) = 28$ and $6 - 9 \times 6 = -48$.",
              r"$2 - 3 \times (-2) = 8$ and $(-9) - 5 \times (-8) = 31$.",
              r"$7 - (-4) \times (-6) = -17$. Every row fits the rule.",
              r"For the last row: $(-16) - (-6) \times (-9) = -70$.",
          ],
          answer=r"The machine does $a - b \times c$, where $a$, $b$ and $c$ are the first, second and third numbers. The last result is $-70$."),
        W(old=("C68", "C69"), label="Figure it Out, Q8", figure_it_out=True,
          q=[r"8. Imagine you're in a place where the temperature drops by $5^\circ$C each hour. If the temperature is currently at $8^\circ$C, write an expression which denotes the temperature after $4$ hours."],
          steps=[
              r"A drop of $5^\circ$C each hour is a change of $-5^\circ$C each hour.",
              r"In $4$ hours the change is $4 \times (-5)$.",
              r"The temperature is $8 + 4 \times (-5) = 8 + (-20) = -12$.",
          ],
          answer=r"The expression is $8 + 4 \times (-5)$. It gives $-12^\circ$C."),
        W(old=("C97", "C98"), label="Figure it Out, Q9", figure_it_out=True,
          q=[r"9. Find $3$ consecutive numbers with a product of (a) $-6$, (b) $120$."],
          steps=[
              r"(a): The product is negative, so try three negative numbers in a row: $(-3) \times (-2) \times (-1) = -6$.",
              r"(b): The product is positive, so try three positive numbers in a row: $4 \times 5 \times 6 = 120$.",
          ],
          answer=r"(a) $-3$, $-2$, $-1$; (b) $4$, $5$, $6$."),
        Q(old=("C129", "C130"), label="Figure it Out, Q10: paying 85 pibs", figure_it_out=True,
          q=[r"10. " + PIBS + r" Is it possible to purchase an item that costs $+85$ pibs?"],
          a=[PIBS_YES]),
        W(old=("C131", "C132"), label="Figure it Out, Q10: more totals in pibs", figure_it_out=True,
          q=[r"10. " + PIBS,
             r"Using the two denominations, try to get the following totals:",
             r"(a) $+20$",
             r"(b) $+40$",
             r"(c) $-50$",
             r"(d) $+8$",
             r"(e) $+10$",
             r"(f) $-2$",
             r"(g) $+1$",
             PIBS_HINT,
             r"(h) Is it possible to purchase an item that costs $1568$ pibs?"],
          steps=[
              r"Look for a multiple of $13$ and a multiple of $9$ that differ by the total you need. For example, $13 - 9 = 4$.",
              r"(a): $5 \times 13 + 5 \times (-9) = 20$.",
              r"(b): $10 \times 13 + 10 \times (-9) = 40$.",
              r"(c): $1 \times 13 + 7 \times (-9) = -50$.",
              r"(d): $2 \times 13 + 2 \times (-9) = 8$.",
              r"(e): $7 \times 13 + 9 \times (-9) = 10$.",
              r"(f): $4 \times 13 + 6 \times (-9) = -2$.",
              r"(g): $7 \times 13 + 10 \times (-9) = 1$.",
              r"(h): $122 \times 13 + 2 \times (-9) = 1568$.",
          ],
          answer=r"Using coins of $+13$ pibs and of $-9$ pibs: (a) $5$ and $5$; (b) $10$ and $10$; (c) $1$ and $7$; (d) $2$ and $2$; (e) $7$ and $9$; (f) $4$ and $6$; (g) $7$ and $10$; (h) yes, with $122$ and $2$."),
        W(old=("C86", "C87"), label="Figure it Out, Q11", figure_it_out=True,
          q=[r"11. Find the values of:",
             r"(a) $(32 \times (-18)) \div ((-36))$",
             r"(b) $(32) \div ((-36) \times (-18))$",
             r"(c) $(25 \times (-12)) \div ((45) \times (-27))$",
             r"(d) $(280 \times (-7)) \div ((-8) \times (-35))$"],
          steps=[
              r"(a): $32 \times (-18) = -576$, and $(-576) \div (-36) = 16$.",
              r"(b): $(-36) \times (-18) = 648$, and $32 \div 648 = \frac{4}{81}$.",
              r"(c): $25 \times (-12) = -300$ and $45 \times (-27) = -1215$. Then $(-300) \div (-1215) = \frac{20}{81}$.",
              r"(d): $280 \times (-7) = -1960$ and $(-8) \times (-35) = 280$. Then $(-1960) \div 280 = -7$.",
          ],
          answer=r"(a) $16$; (b) $\frac{4}{81}$; (c) $\frac{20}{81}$; (d) $-7$. The values of (b) and (c) are not integers."),
        W(old=("C53", "C54"), label="Figure it Out, Q12", figure_it_out=True,
          q=[r"12. Arrange the expressions given below in increasing order.",
             r"(a) $(-348) + (-1064)$",
             r"(b) $(-348) - (-1064)$",
             r"(c) $348 - (-1064)$",
             r"(d) $(-348) \times (-1064)$",
             r"(e) $348 \times (-1064)$",
             r"(f) $348 \times 964$"],
          steps=[
              r"(a): $(-348) + (-1064) = -1412$.",
              r"(b): $(-348) - (-1064) = 716$.",
              r"(c): $348 - (-1064) = 1412$.",
              r"(d): $(-348) \times (-1064) = 370272$.",
              r"(e): $348 \times (-1064) = -370272$.",
              r"(f): $348 \times 964 = 335472$.",
          ],
          answer=r"In increasing order: (e), (a), (b), (c), (f), (d), that is, $-370272 < -1412 < 716 < 1412 < 335472 < 370272$."),
        W(old=("C108", "C109"), label="Figure it Out, Q13", figure_it_out=True,
          q=[r"13. Given that $(-548) \times 972 = -532656$, write the values of:",
             r"(a) $(-547) \times 972$",
             r"(b) $(-548) \times 971$",
             r"(c) $(-547) \times 971$"],
          steps=[
              r"(a): Write $-547$ as $(-548) + 1$. Then $(-547) \times 972 = (-548) \times 972 + 1 \times 972 = -532656 + 972 = -531684$.",
              r"(b): Write $971$ as $972 - 1$. Then $(-548) \times 971 = (-548) \times 972 - (-548) = -532656 + 548 = -532108$.",
              r"(c): Use (a): $(-547) \times 971 = (-547) \times 972 - (-547) = -531684 + 547 = -531137$.",
          ],
          answer=r"(a) $-531684$; (b) $-532108$; (c) $-531137$."),
        W(old=("C110", "C111"), label="Figure it Out, Q14", figure_it_out=True,
          q=[r"14. Given that $207 \times (-33 + 7) = -5382$, write the value of $-207 \times (33 - 7) = \underline{\hspace{1.2em}}$."],
          steps=[
              r"$-207$ is the additive inverse of $207$, and $33 - 7$ is the additive inverse of $-33 + 7$.",
              r"Changing the signs of both numbers in a product does not change the product.",
              r"So the value is the same as that of $207 \times (-33 + 7)$.",
          ],
          answer=r"$-207 \times (33 - 7) = -5382$."),
        W(old=("C123", "C124"), label="Figure it Out, Q15", figure_it_out=True,
          q=[r"15. Use the numbers $3$, $-2$, $5$, $-6$ exactly once and the operations '$+$', '$-$', and '$\times$' exactly once and brackets as necessary to write an expression such that -",
             r"(a) the result is the maximum possible",
             r"(b) the result is the minimum possible"],
          steps=[
              r"To get a large result, multiply $-6$ by a bracket that is as far below zero as possible: $(-2) - (5 + 3) = -10$.",
              r"Then $(-6) \times ((-2) - (5 + 3)) = 60$.",
              r"To get a small result, multiply $-6$ by a bracket that is as far above zero as possible: $(5 + 3) - (-2) = 10$.",
              r"Then $(-6) \times ((5 + 3) - (-2)) = -60$.",
          ],
          answer=r"(a) $(-6) \times ((-2) - (5 + 3)) = 60$; (b) $(-6) \times ((5 + 3) - (-2)) = -60$."),
        W(old=("C125", "C126"), label="Figure it Out, Q16", figure_it_out=True,
          q=[r"16. Fill in the blanks in at least $5$ different ways with integers:",
             r"(a) $\square + \square \times \square = -36$",
             r"(b) $(\square - \square) \times \square = 12$",
             r"(c) $(\square - (\square - \square)) = -1$"],
          steps=[
              r"(a): $0 + (-6) \times 6 = -36$, $(-4) + (-8) \times 4 = -36$, $4 + (-5) \times 8 = -36$, $(-6) + (-5) \times 6 = -36$, $12 + (-6) \times 8 = -36$.",
              r"(b): $(7 - 4) \times 4 = 12$, $((-1) - 5) \times (-2) = 12$, $(10 - 7) \times 4 = 12$, $((-3) - (-9)) \times 2 = 12$, $(0 - 4) \times (-3) = 12$.",
              r"(c): $(1 - (4 - 2)) = -1$, $(0 - (3 - 2)) = -1$, $((-5) - ((-7) - (-3))) = -1$, $(6 - (10 - 3)) = -1$, $((-2) - ((-4) - (-3))) = -1$.",
          ],
          answer=r"Sample answer: (a) $0 + (-6) \times 6 = -36$; (b) $(7 - 4) \times 4 = 12$; (c) $(1 - (4 - 2)) = -1$. The steps give five ways for each."),
    ],

    # ---------------------------------------------------------------- pibs, summary, puzzle
    "M5.S34.T34": [
        L("C127", [PIBS, PIBS_YES]),
        L("C128", [PIBS, PIBS_HINT]),
    ],
    "M5.S38.T38": [
        L("C135", [
            r"Summary",
            r"• When two integers are multiplied, the product is positive when both the multiplier and multiplicand are positive, or when both are negative. The product is negative if one of them is positive and the other is negative.",
            r"• When two integers are divided, the quotient is positive when both the dividend and divisor are positive, or both are negative. The quotient is negative when one of them is positive and the other is negative.",
            r"• Integer multiplication is commutative, i.e., for any two integers $a$ and $b$,",
            r"$a \times b = b \times a$.",
            r"• Integer multiplication is associative, i.e., for any three integers, $a$, $b$, and $c$,",
            r"$a \times (b \times c) = (a \times b) \times c$.",
            r"• Integer multiplication is distributive over addition, i.e., for any three integers, $a$, $b$, and $c$,",
            r"$a \times (b + c) = (a \times b) + (a \times c)$.",
        ]),
    ],
    "M5.S37.T37": [
        L("C133", [
            r"It's Puzzle Time!",
            r"Terhüchü",
            r"Terhüchü is a game played in Assam and Nagaland. The board has $16$ squares and diagonals are marked as shown in the following figure. This is usually roughly scratched on a large piece of stone or just drawn on mud. There are $2$ players, and each player has a set of $9$ coins placed as shown. The coins in one set look different from those in the other set.",
            r"Objective",
            r"The goal is to capture all the opponent's coins. The first player to do so is the winner. A player may also win by blocking any legal move by their opponent. If a draw seems unavoidable, the player with more coins wins.",
            r"Gameplay",
            r"• The starting position of the game is as shown above.",
            r"• Players take turns. In each turn, they can move a single coin along a line, in any direction, to a neighbouring vacant intersection. Or, if an opponent's coin is at a neighbouring intersection, and there is a vacant intersection just beyond it, they can jump over the opponent's coin and land in the vacant intersection.",
            r"• If a player jumps over an opponent's coin, it is considered captured and is removed from the board. Multiple captures in one move are allowed, and the direction can change after each jump.",
            r"• Inside the triangular corners, which are outside the main square, a coin may skip an intersection and move straight to the next one. That is, it can jump over an empty intersection and go to the one beyond it.",
        ]),
        L("C134", [
            r"The goal is to capture all the opponent's coins. The first player to do so is the winner.",
            r"Players take turns. In each turn, they can move a single coin along a line, in any direction, to a neighbouring vacant intersection. Or, if an opponent's coin is at a neighbouring intersection, and there is a vacant intersection just beyond it, they can jump over the opponent's coin and land in the vacant intersection.",
        ]),
    ],
}

GRID_ROWS_TEXT = ["8", "−4", "12", "−6", "−28", "14", "−42", "21", "12", "−6", "18", "−9", "20", "−10", "30", "−15"]
GRID_DRAW = ("A square grid of 4 rows and 4 columns with black lines and equal cells, one integer centred in each cell. "
             "Row 1: 8, −4, 12, −6. Row 2: −28, 14, −42, 21. Row 3: 12, −6, 18, −9. Row 4: 20, −10, 30, −15. "
             "No cell is circled and nothing is struck out.")

FIGURES = {
    "bag_8_greens": {
        "title": "Positive tokens put into an empty bag", "page": 6,
        "alt": "Four small rounded boxes side by side, each holding two green plus tokens, one above the other.",
        "text": ["+", "+", "+", "+", "+", "+", "+", "+"],
        "draw": "Four equal rounded rectangles with grey outlines in one row. Inside each, two round green tokens "
                "with a black plus sign, one above the other. Nothing else is written: no total, no equation, no brace label.",
        "checks": ["Exactly four groups", "Exactly two green plus tokens in each group"],
        "avoid": ["the total 8", "any equation", "any red token"],
    },
    "tokens_7_minus_18": {
        "title": "Subtracting 18 from 7 with zero pairs", "page": 5,
        "alt": "Three rows of tokens: seven green tokens; then eighteen green tokens with eleven red tokens below the "
               "last eleven; then the eighteen green tokens struck out, leaving the eleven red tokens.",
        "text": ["+", "−", "7 positives", "11 zero pairs put in", "18 positives removed", "11 negatives = −11"],
        "draw": "Three drawings one below the other. First: 7 round green tokens with plus signs in a row, labelled "
                "7 positives. Second: 18 green plus tokens in a row, and under the last 11 of them 11 round red tokens "
                "with minus signs, labelled 11 zero pairs put in. Third: the same arrangement with one straight line "
                "striking through all 18 green tokens, labelled 18 positives removed, and under it the label "
                "11 negatives = −11.",
        "checks": ["First row has 7 green tokens", "Second drawing has 18 green and 11 red tokens",
                   "In the third drawing all 18 green tokens are struck and all 11 red tokens remain"],
        "avoid": ["a struck red token", "any other count of tokens"],
    },
    "tokens_argue": {
        "title": "Both sides of the two statements with tokens", "page": 5,
        "alt": "Token drawings showing that 7 minus 18 and 7 plus negative 18 both leave eleven red tokens, and that "
               "4 minus negative 12 and 4 plus 12 both leave sixteen green tokens.",
        "text": ["(a)", "7 − 18", "7 + (−18)", "= −11", "(b)", "4 − (−12)", "4 + 12", "= 16", "+", "−"],
        "draw": "Two panels, one above the other, each split into a left and a right half. Panel (a), left, titled "
                "7 − 18: 18 green plus tokens all struck out and 11 red minus tokens below them left unstruck, "
                "captioned = −11. Panel (a), right, titled 7 + (−18): 7 green tokens above 18 red tokens, the first "
                "7 red tokens each ringed together with the green token above it, 11 red tokens left over, captioned "
                "= −11. Panel (b), left, titled 4 − (−12): 16 green tokens with 12 red tokens below 12 of them, all "
                "12 red tokens struck out, captioned = 16. Panel (b), right, titled 4 + 12: a group of 4 green tokens "
                "and a group of 12 green tokens, captioned = 16.",
        "checks": ["(a) left keeps exactly 11 red tokens", "(a) right keeps exactly 11 unpaired red tokens",
                   "(b) both halves keep exactly 16 green tokens"],
        "avoid": ["any wrong token count"],
    },
    "tokens_neg4_neg2": {
        "title": "Removing 2 red tokens from zero pairs, 4 times", "page": 7,
        "alt": "Four boxes, each with two zero pairs. The two red tokens in each box are struck out, so eight green "
               "tokens remain.",
        "text": ["+", "−", "Remove 2 red tokens from the zero pairs, 4 times", "(−4) × (−2) = 8"],
        "draw": "Four equal rounded boxes in one row. In each box two rows, each row a green plus token on the left "
                "and a red minus token on the right. A slanting line strikes through every red token and no green "
                "token. A brace under all four boxes with the text Remove 2 red tokens from the zero pairs, 4 times, "
                "and below it (−4) × (−2) = 8.",
        "checks": ["Four boxes", "Eight green tokens not struck", "Eight red tokens struck"],
        "avoid": ["a struck green token"],
    },
    "magic_grid_steps": {
        "title": "The magic grid and its steps", "page": 14,
        "alt": "A four by four grid of integers beside a three-step flow chart: circle any number, strike out its row "
               "and column, circle any unstruck number, and repeat.",
        "text": GRID_ROWS_TEXT + ["Circle any number", "Strike out the row and the column containing that number",
                                  "Circle any unstruck number"],
        "draw": "On the left: " + GRID_DRAW + " On the right a flow chart of three boxes from top to bottom, joined by "
                "down arrows: Circle any number; Strike out the row and the column containing that number; Circle any "
                "unstruck number. A curved arrow goes from the third box back up to the second box.",
        "checks": ["Sixteen numbers in the right places", "The loop arrow returns from box 3 to box 2"],
        "avoid": ["any circled or struck number", "the product"],
    },
    "magic_grid_second": {
        "title": "The grid to play the same game on", "page": 15,
        "alt": "A four by four grid of integers with nothing circled.",
        "text": GRID_ROWS_TEXT,
        "draw": GRID_DRAW,
        "checks": ["Sixteen numbers in the right places"],
        "avoid": ["any circled or struck number", "the product"],
    },
    "magic_grid_special": {
        "title": "The magic grid", "page": 15,
        "alt": "A four by four grid of integers with nothing circled.",
        "text": GRID_ROWS_TEXT,
        "draw": GRID_DRAW,
        "checks": ["Sixteen numbers in the right places"],
        "avoid": ["row or column multipliers outside the grid", "the product"],
    },
    "collatz_example": {
        "title": "An example sequence of the modified rule", "page": 19,
        "alt": "A chain of integers joined by arrows from -7 to 1, with an arrow from 1 going back to -2.",
        "text": ["−7", "22", "11", "−32", "−16", "−8", "−4", "−2", "−1", "4", "2", "1"],
        "draw": "Two rows of numbers joined by arrows. Top row, left to right: −7, 22, 11, −32, −16, −8, −4. A bent "
                "arrow leads from −4 down to the start of the second row: −2, −1, 4, 2, 1. From 1 a bent arrow goes "
                "under the row and back up to −2, showing that the sequence repeats.",
        "checks": ["The fourth number is −32 with a minus sign", "The return arrow goes from 1 to −2"],
        "avoid": ["32 without a minus sign in the fourth place"],
    },
}

DROP = {}

NOTES = [
    r"Page 17 prints that five factors of -1 give 1; the correct value -1 is written.",
    r"Page 19, Q5: the example sequence prints 32 after 11; 11 x (-3) + 1 = -32, so -32 is written (the old video already says this).",
    r"Page 22, Summary grid: the lower half of the middle column is printed 1, 2, 3 but must be -1, -2, -3. The grid is not retyped as text; the existing picture shows the correct signs.",
    r"Page 21, Q11 (b) and (c) as printed give 4/81 and 20/81, which are not integers. Left as printed; the fractions are given.",
    r"Page 15 'Play the same game with the grid below' prints the same grid as page 14. Left as printed.",
    r"Printed spelling slips left as they are: 'coloumn' (page 14) and 'challanged' (page 5).",
    r"Page 9 says that with a negative multiplicand the product 'increases by the multiplicand'; it increases by the size of the multiplicand. Left as printed.",
    r"Page 17 asks 'Are there orders in which 5 x -3 x 4 can be evaluated?' (probably 'other orders'). Left as printed.",
    r"Page 20, Q6 (b): the book does not say Anil took the same test; the answer assumes the 25-question test of part (a), as the old video does.",
    r"No NCERT answer pages in this Part II PDF: answers not printed in the chapter text are written.",
]
