# -*- coding: utf-8 -*-
# Class 8 Chapter 13 (Part II, Chapter 6), Algebra Play: word for word with the NCERT chapter.
# This PDF has no NCERT answer pages: answers are the chapter's own text (Q) or written step by step (W).

BOOK_PAGES = (1, 13)

PLAN = {
    # 6.1 Algebra Play, 6.2 'Think of a Number' Tricks
    "M1": ["M1.S1.T1", "M1.S2.T2", "M1.S3.T3"],
    # 6.3 Number Pyramids (questions, then its Figure it Out), 6.4 Fun with Grids
    "M2": ["M2.S4.T4", "M2.S5.T5", "M2.S6.T6", "M2.S7.T7", "M2.S8.T8"],
    # 6.5 The Largest Product, 6.6 Decoding Divisibility Tricks, chapter-end Figure it Out (all 11), Summary
    "M3": ["M3.S9.T9", "M3.S10.T10", "M3.S11.T11", "M3.S12.T12", "M3.S13.T13", "M3.S15.T15", "M3.S17.T17",
           "M3.S18.T18"],
}

# ------------------------------------------------------------------ text used both in a lesson and in a question/answer
GAME = [
    r"1. Think of a number.",
    r"2. Double it.",
    r"3. Add four.",
    r"4. Divide by two.",
    r"5. Subtract the original number you thought of.",
]
GAME_ALGEBRA = [
    r"We saw that we can understand such tricks through algebra.",
    r"1. Think of a number: $x$",
    r"2. Double it: $2x$",
    r"3. Add four: $2x + 4$",
    r"4. Divide by $2$: $x + 2$",
    r"5. Subtract the original number you thought of: $x + 2 - x = 2$",
    r"Therefore, no matter what the starting number is, the end result will always be $2$!",
]

DATE_TALK = [
    r"Shubham: Think of a date. ($26/01$)",
    r"Shubham: Multiply the month by $5$. ($1 \times 5 = 5$)",
    r"Shubham: Add $6$. ($5 + 6 = 11$)",
    r"Shubham: Multiply by $4$. ($11 \times 4 = 44$)",
    r"Shubham: Add $9$. ($44 + 9 = 53$)",
    r"Shubham: Multiply by $5$. ($53 \times 5 = 265$)",
    r"Shubham: Add the day.",
    r"Shubham: Tell me your answer.",
    r"Mukta: $265 + 26 = 291$.",
    r"Shubham: You thought of our Republic Day, $26/01$.",
]
DATE_DIGITS = (r"Since $D$ is a day within a month, it is atmost $31$ and requires only $2$ digits. So the last $2$ "
               r"digits are $D$ and what comes before that is $M$.")
DATE_WHY = [
    r"• Let the month be $M$ and the day be $D$.",
    r"• Multiply $M$ by $5$: $5M$",
    r"• Add $6$: $5M + 6$",
    r"• Multiply by $4$: $20M + 24$",
    r"• Add $9$: $20M + 33$",
    r"• Multiply by $5$: $100M + 165$",
    r"• Add the day: $100M + 165 + D$",
    r"Mukta’s answer was $291$.",
    r"• $291 = 100M + 165 + D$",
    r"• $291 - 165 = 100M + D$",
    r"• $126 = 100M + D$",
    DATE_DIGITS + r" In this case, $M$ is $1$ and $D$ is $26$, i.e., the $26\text{th}$ of January.",
]
DATE_1390 = [
    r"• Subtracting $165$ from $1390$, we get $1225$.",
    r"• This means that the date she thought of was $25\text{th}$ December.",
]

RULE = r"In a number pyramid, each number is the sum of the two numbers directly below it (see the figure)."
DOWN = [r"$10 - 4 = 6$", r"$4 - 1 = 3$", r"$6 - 3 = 3$"]
DOWN_LESSON = [r"What will go here? And here?", DOWN[0], DOWN[1], r"What will go here?", DOWN[2]]
LETTERS_INTRO = r"Let us fill the empty boxes with letter-numbers."
LETTERS_WORK = [
    r"From the rules for filling up pyramids, we get the following equations.",
    r"• $a + b = 60$",
    r"• $12 + c = a$",
    r"• $c + 8 = b$",
    r"From this, we see that,",
    r"• $(12 + c) + (c + 8) = a + b = 60$",
    r"Hence,",
    r"• $20 + 2c = 60$",
    r"• $2c = 60 - 20 = 40$",
    r"• $c = 20$.",
    r"Once we know $c$, we can find $a$ and $b$, and complete the pyramid.",
]
SIMPLEST = r"Let us start with the simplest pyramid."
THREE_ROWS = r"Using letter numbers for the bottom row, we can write an expression for the top row."
FIB = (r"Recall the Virahāṅka-Fibonacci number sequence $1$, $2$, $3$, $5$, … where each number is the sum of the two "
       r"numbers before it.")

FRIEND = r"Your friend picks a $2 \times 2$ grid from this calendar, adds the $4$ numbers in this grid and tells you the sum."
CAL_INTRO = r"A page from a calendar is given below. " + FRIEND
CAL_ALGEBRA = [
    r"Let us use algebra. Consider a $2 \times 2$ grid. Let $a$ represent the top left number. What are the other numbers in terms of $a$?",
    r"$a$, $a + 1$",
    r"$a + 7$, $a + 8$",
    r"Adding all four numbers, the sum is $a + (a + 1) + (a + 7) + (a + 8) = 4a + 16$.",
]
CAL_36 = [
    r"• $4a + 16 = 36$",
    r"• $4a = 20$ (subtracting $16$ from both sides)",
    r"• $a = 5$ (dividing both sides by $4$)",
    r"Now that we have found $a$, we know that the other three numbers are $a + 1$, $a + 7$ and $a + 8$. Therefore, the grid must be the following:",
    r"$5$, $6$",
    r"$12$, $13$",
]
LAST_COLUMN = r"In each row, the last column is the sum of the values to its left."
SHAPES_INTRO = r"In the following grid, shapes represent numbers. " + LAST_COLUMN
SHAPES_HOW = r"How do we find the values of the shapes?"
SHAPES_WORK = [
    r"$\square + \square + \square = 27$",
    r"So, $\square = 9$",
    r"Now, $\bullet + \bullet + \square = 19$",
    r"$\bullet + \bullet + 9 = 19$",
    r"$2 \times \bullet + 9 = 19$",
    r"$\bullet = 5$",
]

SIX_WAYS = [
    r"Let us approach this problem systematically. There are six ways to place three digits:",
    r"• We can fill the first box with $2$, $3$ or $5$.",
    r"• For each of these choices, we have $2$ ways of filling the remaining $2$ digits.",
    r"• The six options are $23 \times 5$, $25 \times 3$, $32 \times 5$, $35 \times 2$, $52 \times 3$, $53 \times 2$.",
]
PAIRS = [
    r"We can group them in pairs where the multiplier is the same.",
    r"• $35 \times 2$ and $53 \times 2$",
    r"• $25 \times 3$ and $52 \times 3$",
    r"• $23 \times 5$ and $32 \times 5$",
    r"In each pair, the one with the larger multiplicand generates the larger product, so we can reduce the comparison to these three expressions.",
    r"• $53 \times 2$",
    r"• $52 \times 3$",
    r"• $32 \times 5$",
    r"It is clear that $52 \times 3$ is bigger than $53 \times 2$, so we only need to compare $52 \times 3$ and $32 \times 5$. Let us expand these.",
    r"• $32 \times 5 = (3 \times 10 \times 5) + (2 \times 5)$",
    r"• $52 \times 3 = (5 \times 10 \times 3) + (2 \times 3)$",
    r"The first terms in both expressions are the same. The second term shows that $32 \times 5$ is larger, and hence the largest of the six possible products we can form with $2$, $3$ and $5$.",
]
THIS_CASE = (r"In this case, we used the largest digit as the multiplier. The other two digits were arranged in "
             r"decreasing order to form the multiplicand.")
OBSERVATION = (r"This matches our earlier observation that the largest digit should be the multiplier and the other two "
               r"digits should be arranged in decreasing order to form the multiplicand.")
TENS_PAIR = r"In each pair, the multiplicand with the larger tens digit forms the larger product."
GENERAL = [
    r"Suppose $p$, $q$, and $r$ are the three digits such that $p < q < r$.",
    r"As before, we have six possible products, which we group by the multiplier:",
    r"• $qr \times p$, $rq \times p$",
    r"• $pr \times q$, $rp \times q$",
    r"• $pq \times r$, $qp \times r$",
    TENS_PAIR + r" So we have three products to compare:",
    r"• $rq \times p$",
    r"• $rp \times q$",
    r"• $qp \times r$",
    r"Since $q > p$, we can see that $rp \times q$ is bigger than $rq \times p$. This leaves us with a comparison between $qp \times r$ and $rp \times q$. If we expand these, we get",
    r"• $qp \times r = (10 \times q \times r) + (p \times r)$",
    r"• $rp \times q = (10 \times r \times q) + (p \times q)$",
    r"Once again, the first term is the same in both expressions. Since $r > q$ the second term of the first expression is larger, so the largest product is $qp \times r$. " + OBSERVATION,
]

NINE_TALK = [
    r"Mukta: Choose a $2$-digit number of different digits and don’t reveal it! ($47$)",
    r"Mukta: Reverse the digits to get another number. ($74$)",
    r"Mukta: Find their difference. ($74 - 47 = 27$)",
    r"Mukta: Divide the result by $9$. ($\frac{27}{9} = 3$)",
    r"Mukta: There won’t be any remainder.",
    r"Shubham: Yes, you are right. But how did you know?",
]
HOW_WORKS = r"Let’s try to understand how Mukta’s trick works."
AB = r"Suppose the two-digit number is $ab$. When it is reversed, the new number is $ba$."
B_BIGGER = [
    r"• If $b > a$, then $ba > ab$. So, the difference is",
    r"$(10b + a) - (10a + b)$",
    r"$= 10b - b - 10a + a$",
    r"$= 9b - 9a = 9(b - a)$.",
]
BY_NINE = r"The difference is divisible by $9$."

SUMMARY_1 = (r"Algebra is very useful in modeling and understanding numerical scenarios. Because of this, it occurs in "
             r"almost all areas of mathematics, science and beyond.")
SUMMARY_2 = r"Algebra is an indispensable tool in justifying mathematical statements."
SUMMARY_3 = (r"We applied algebra to analyse ‘Think of a Number’ tricks, number pyramids, grids, ways of forming numbers "
             r"using given digits to maximise certain products, divisibility tricks, and various other problems.")
LEARNED = r"We have learned how to solve algebraic equations and find the values of unknown letter-numbers."
INVESTIGATE = r"We shall investigate tricks and puzzles, and explain why they work using algebra."
INVENT = r"We will also see how to invent new tricks and puzzles to entertain others."

CONTENT = {
    # ================================================================ 6.1
    "M1.S1.T1": [
        L("C1", [
            r"6.1 Algebra Play",
            r"Over the last two years, we have used algebra to model different situations. " + LEARNED +
            r" Let’s now have some fun with algebra. " + INVESTIGATE + " " + INVENT,
        ]),
    ],
    # ================================================================ 6.2
    "M1.S2.T2": [
        L("C2", [
            r"6.2 Thinking about ‘Think of a Number’ Tricks",
            r"In Grade $7$, we learned about ‘Think of a Number’ tricks, like this one.",
        ] + GAME + GAME_ALGEBRA),
        L("C3", [
            r"We saw that we can understand such tricks through algebra.",
            INVENT,
        ]),
        L("C4", [r"Let us now look at a different trick of this type."] + DATE_TALK + DATE_WHY),
        L("C5", [r"Mukta thinks of another date, follows the same steps, and reports her answer as $1390$."] + DATE_1390),
        L("C6", [
            r"You can try this trick with your friends. Ask them to choose the starting date as their birthday.",
        ]),
        L("C7", [
            r"• Add the day: $100M + 165 + D$",
            DATE_DIGITS,
        ]),
    ],
    "M1.S3.T3": [
        Q(old=("C8", "C9"), cov="6.2.trick2", label="Think of a Number: do you always get 2?",
          q=GAME + [r"I predict you get $2$. Am I right? Try it out with different starting numbers. Do you always end up with the same value, $2$? Why?"],
          a=GAME_ALGEBRA),
        W(old=("C10", "C11"), cov="6.2.make3_5", label="Think of a Number: make the final answer 3 or 5",
          q=GAME + [r"How would you change this game to make the final answer $3$? What about $5$?"],
          steps=[
              r"Call the number $x$. Double it and add some number $k$ in place of four: $2x + k$.",
              r"Divide by two: $x + \frac{k}{2}$. Subtract the original number: $\frac{k}{2}$. So the final answer is half of the number added.",
              r"For a final answer of $3$, add $6$: $\frac{2x + 6}{2} - x = x + 3 - x = 3$.",
              r"For a final answer of $5$, add $10$: $\frac{2x + 10}{2} - x = x + 5 - x = 5$.",
          ],
          answer=r"To get $3$, add $6$ instead of four. To get $5$, add $10$ instead of four."),
        W(old=None, cov="6.2.complicated", label="Think of a Number: more complicated steps",
          q=[r"Can you come up with more complicated steps that always lead to the same final value?"],
          steps=[
              r"Think of a number: $x$.",
              r"Multiply it by $3$: $3x$.",
              r"Add $12$: $3x + 12$.",
              r"Divide by $3$: $x + 4$.",
              r"Subtract the number you thought of: $x + 4 - x = 4$.",
              r"Check with $7$: $7 \times 3 = 21$, $21 + 12 = 33$, $33 \div 3 = 11$ and $11 - 7 = 4$.",
          ],
          answer=r"Sample answer: Yes. Multiply the number by $3$, add $12$, divide by $3$ and subtract the number you thought of. The final value is always $4$."),
        Q(old=("C12", "C13"), cov="6.2.date_trick", label="Date trick: how did Shubham figure out the date?",
          q=DATE_TALK + [r"How did Shubham figure out the date chosen by Mukta?"],
          a=DATE_WHY),
        Q(old=("C14", "C15"), cov="6.2.date_1390", label="Date trick: the answer 1390",
          q=[r"Mukta thinks of another date, follows the same steps, and reports her answer as $1390$. What date did Mukta start with this time?"],
          a=DATE_1390),
        W(old=("C16", "C17"), cov="6.2.find_dates", label="Date trick: find the three dates",
          q=[r"Find the dates if the final answers are the following:", r"(i) $1269$", r"(ii) $394$", r"(iii) $296$"],
          steps=[
              r"The final answer is $100M + 165 + D$. So subtract $165$ to get $100M + D$: the last two digits are the day and the digits before them are the month.",
              r"(i) $1269 - 165 = 1104$. So $D$ is $4$ and $M$ is $11$.",
              r"(ii) $394 - 165 = 229$. So $D$ is $29$ and $M$ is $2$.",
              r"(iii) $296 - 165 = 131$. So $D$ is $31$ and $M$ is $1$.",
          ],
          answer=r"(i) $4\text{th}$ November, (ii) $29\text{th}$ February (a date that comes only in a leap year), (iii) $31\text{st}$ January."),
        W(old=None, cov="6.2.change_steps", label="Date trick, Math Talk: change the steps",
          q=[r"Can you change the steps in this trick and still find the original date? Instead of subtracting $165$ from the final answer, you might have to subtract some other number."],
          steps=[
              r"Choose new steps: multiply the month by $10$, add $7$, multiply by $10$ and then add the day.",
              r"With month $M$ and day $D$ this gives $10M$, then $10M + 7$, then $100M + 70$, then $100M + 70 + D$.",
              r"So subtracting $70$ from the final answer leaves $100M + D$.",
              r"Check with $25\text{th}$ December: $(12 \times 10 + 7) \times 10 + 25 = 1295$, and $1295 - 70 = 1225$.",
          ],
          answer=r"Sample answer: Yes. Multiply the month by $10$, add $7$, multiply by $10$ and add the day. Subtract $70$ from the final answer: the last two digits are the day and the digits before them are the month."),
        W(old=None, cov="6.2.own_trick", label="Math Talk: devise your own trick",
          q=[r"Try to devise your own ‘Think of a Number’ trick."],
          steps=[
              r"Think of a number: $x$.",
              r"Add $7$: $x + 7$.",
              r"Multiply by $2$: $2x + 14$.",
              r"Subtract $4$: $2x + 10$.",
              r"Divide by $2$: $x + 5$.",
              r"Subtract the number you thought of: $x + 5 - x = 5$.",
          ],
          answer=r"Sample answer: Think of a number, add $7$, multiply by $2$, subtract $4$, divide by $2$ and subtract the number you thought of. You always get $5$."),
    ],
    # ================================================================ 6.3
    "M2.S4.T4": [
        L("C18", [r"6.3 Number Pyramids", RULE]),
        L("C19", [r"In a number pyramid, each number is the sum of the two numbers directly below it."] + DOWN_LESSON),
        L("C20", [LETTERS_INTRO] + LETTERS_WORK),
        L("C21", [
            r"In a number pyramid, each number is the sum of the two numbers directly below it.",
            LETTERS_INTRO,
        ]),
        L("C22", [LETTERS_INTRO, SUMMARY_3]),
        L("C23", [SIMPLEST, r"[[fig:simplest_pyramid]]", THREE_ROWS]),
        L("C24", [THREE_ROWS, FIB]),
    ],
    "M2.S5.T5": [
        W(old=("C25", "C26"), cov="6.3.fill_up", label="Number Pyramids: use the same rule",
          q=[r"In a number pyramid, each number is the sum of the two numbers directly below it.",
             r"Use the same rule to fill these pyramids:"],
          steps=[
              r"First pyramid: the top is $6 + 2 = 8$.",
              r"Second pyramid: the middle row is $3 + 4 = 7$ and $4 + 3 = 7$. The top is $7 + 7 = 14$.",
              r"Third pyramid: the row above the bottom is $5 + 4 = 9$, $4 + 5 = 9$ and $5 + 0 = 5$.",
              r"The next row is $9 + 9 = 18$ and $9 + 5 = 14$. The top is $18 + 14 = 32$.",
          ],
          answer=r"The numbers at the top are $8$, $14$ and $32$."),
        Q(old=("C27", "C28"), cov="6.3.fill_down", label="Number Pyramids: how do we fill this pyramid?",
          q=[r"How do we fill this pyramid?"],
          a=DOWN),
        Q(old=("C29", "C30"), cov="6.3.fill60", label="Number Pyramids: where do we start?",
          q=[r"What about filling in the numbers in this pyramid? Where do we start?"],
          a=[LETTERS_INTRO] + LETTERS_WORK,
          afig="pyramid_60_letters"),
        W(old=("C31", "C32"), cov="6.3.fill_three_a", label="Number Pyramids: fill the following pyramids",
          q=[r"Fill the following pyramids:"],
          steps=[
              r"First pyramid: the empty box in the second row is $50 - 22 = 28$.",
              r"Call the second box of the bottom row $p$. The two boxes above it give $(4 + p) + (p + 6) = 28$, so $2p = 18$ and $p = 9$.",
              r"So the third row begins $13$, $15$. Its last box is $22 - 15 = 7$, and the last box of the bottom row is $7 - 6 = 1$.",
              r"Second pyramid: the last box of the bottom row is $9 - 7 = 2$. Call the second box $p$. Then $(5 + p) + (p + 7) = 40$, so $2p = 28$ and $p = 14$.",
              r"The third row is $19$, $21$, $9$. The other box of the second row is $21 + 9 = 30$, and the top is $40 + 30 = 70$.",
              r"Third pyramid: call the third box of the bottom row $q$. The third row is $8$, $5 + q$, $7$, and the second row is $13 + q$, $12 + q$.",
              r"The top is $(13 + q) + (12 + q) = 35$, so $2q = 10$ and $q = 5$. The last box of the bottom row is $7 - 5 = 2$.",
          ],
          answer=("Row by row from the top:\n"
                  r"First pyramid: $50$; $28$, $22$; $13$, $15$, $7$; $4$, $9$, $6$, $1$." "\n"
                  r"Second pyramid: $70$; $40$, $30$; $19$, $21$, $9$; $5$, $14$, $7$, $2$." "\n"
                  r"Third pyramid: $35$; $18$, $17$; $8$, $10$, $7$; $3$, $5$, $5$, $2$.")),
        Q(old=None, cov="6.3.relation_simplest", label="Number Pyramids: bottom row and top",
          q=[r"What is the relationship between the numbers in the bottom row and the number at the top?"],
          a=[SIMPLEST, r"$a + b$"],
          afig="simplest_pyramid"),
        Q(old=("C33", "C34"), cov="6.3.relation", label="Number Pyramids: a pyramid with three rows",
          q=[r"What about a pyramid with three rows?"],
          a=[THREE_ROWS, r"$a + 2b + c$"]),
    ],
    "M2.S6.T6": [
        W(old=("C35", "C36"), cov="FiOA.q1", figure_it_out=True, label="Number Pyramids, Figure it Out Q1",
          q=[r"Without building the entire pyramid, find the number in the topmost row given the bottom row in each of these cases.",
             r"$4$, $13$, $8$", r"$7$, $11$, $3$", r"$10$, $14$, $25$"],
          qfig="rows_of_three",
          steps=[
              r"In a pyramid with three rows and bottom row $a$, $b$, $c$, the top is $a + 2b + c$.",
              r"$4$, $13$, $8$: $4 + 2 \times 13 + 8 = 38$.",
              r"$7$, $11$, $3$: $7 + 2 \times 11 + 3 = 32$.",
              r"$10$, $14$, $25$: $10 + 2 \times 14 + 25 = 63$.",
          ],
          answer=r"The numbers in the topmost row are $38$, $32$ and $63$."),
        W(old=("C37", "C38"), cov="FiOA.q2", figure_it_out=True, label="Number Pyramids, Figure it Out Q2",
          q=[r"Write an expression for the topmost row of a pyramid with $4$ rows in terms of the values in the bottom row."],
          steps=[
              r"Let the bottom row be $a$, $b$, $c$, $d$.",
              r"The row above it is $a + b$, $b + c$, $c + d$.",
              r"The next row is $a + 2b + c$ and $b + 2c + d$.",
              r"The top is $(a + 2b + c) + (b + 2c + d) = a + 3b + 3c + d$.",
          ],
          answer=r"$a + 3b + 3c + d$"),
        W(old=("C39", "C40"), cov="FiOA.q3", figure_it_out=True, label="Number Pyramids, Figure it Out Q3",
          q=[r"Without building the entire pyramid, find the number in the topmost row given the bottom row in each of these cases.",
             r"$8$, $19$, $21$, $13$", r"$7$, $18$, $19$, $6$", r"$9$, $7$, $5$, $11$"],
          steps=[
              r"In a pyramid with four rows and bottom row $a$, $b$, $c$, $d$, the top is $a + 3b + 3c + d$.",
              r"$8$, $19$, $21$, $13$: $8 + 57 + 63 + 13 = 141$.",
              r"$7$, $18$, $19$, $6$: $7 + 54 + 57 + 6 = 124$.",
              r"$9$, $7$, $5$, $11$: $9 + 21 + 15 + 11 = 56$.",
          ],
          answer=r"The numbers in the topmost row are $141$, $124$ and $56$."),
        W(old=("C41", "C42"), cov="FiOA.q4", figure_it_out=True, label="Number Pyramids, Figure it Out Q4",
          q=[FIB,
             r"If the first three Virahāṅka-Fibonacci numbers are written in the bottom row of a number pyramid with three rows, fill in the rest of the pyramid. What numbers appear in the grid? What is the number at the top? Are they all Virahāṅka-Fibonacci numbers?"],
          steps=[
              r"The first three numbers of the sequence are $1$, $2$, $3$. Write them in the bottom row.",
              r"The middle row is $1 + 2 = 3$ and $2 + 3 = 5$.",
              r"The top is $3 + 5 = 8$.",
              r"The sequence goes $1$, $2$, $3$, $5$, $8$, …, so each of these numbers is in it.",
          ],
          answer=r"The numbers in the grid are $1$, $2$, $3$, $3$, $5$ and $8$. The number at the top is $8$. Yes, they are all Virahāṅka-Fibonacci numbers."),
        W(old=("C43", "C44"), cov="FiOA.q5", figure_it_out=True, label="Number Pyramids, Figure it Out Q5",
          q=[r"What can you say about the numbers in the pyramid and the number at the top in the following cases?",
             r"(i) The first four Virahāṅka-Fibonacci numbers are written in the bottom row of a four row pyramid.",
             r"(ii) The first $29$ Virahāṅka-Fibonacci numbers are written in the bottom row of a $29$ row pyramid."],
          steps=[
              r"(i) The bottom row is $1$, $2$, $3$, $5$. The rows above are $3$, $5$, $8$, then $8$, $13$, and the top is $21$.",
              r"All of these are in the sequence $1$, $2$, $3$, $5$, $8$, $13$, $21$, …, and $21$ is its $7\text{th}$ number.",
              r"Two neighbouring numbers of the sequence add up to the number that comes next. So each row is again a part of the sequence, starting two places further on than the row below.",
              r"(ii) A $29$ row pyramid has $28$ rows above its bottom row. So the top is $28 \times 2 = 56$ places after the $1\text{st}$ number.",
          ],
          answer=r"In both cases every number in the pyramid is a Virahāṅka-Fibonacci number. (i) The top is $21$, the $7\text{th}$ number of the sequence. (ii) The top is the $57\text{th}$ number of the sequence."),
        W(old=("C45", "C46"), cov="FiOA.q6", figure_it_out=True, label="Number Pyramids, Figure it Out Q6",
          q=[r"If the bottom row of an $n$ row pyramid contains the first $n$ Virahāṅka-Fibonacci numbers, what can we say about the numbers in the pyramid? What can we say about the number at the top?"],
          steps=[
              r"Each number of the sequence is the sum of the two before it. So the numbers in places $k$ and $k + 1$ add up to the number in place $k + 2$.",
              r"The bottom row holds places $1$ to $n$. The row above holds places $3$ to $n + 1$, the next row holds places $5$ to $n + 2$, and so on.",
              r"The top is $n - 1$ rows above the bottom row, so it holds place $1 + 2(n - 1) = 2n - 1$.",
              r"Check: for $n = 3$ this is place $5$, which is $8$. For $n = 4$ it is place $7$, which is $21$.",
          ],
          answer=r"All the numbers in the pyramid are Virahāṅka-Fibonacci numbers, and the number at the top is the $(2n - 1)\text{th}$ number of the sequence."),
    ],
    # ================================================================ 6.4
    "M2.S7.T7": [
        L("C47", [r"6.4 Fun with Grids", r"Calendar Magic", CAL_INTRO, r"[[fig:calendar_page]]",
                  r"$6 + 7 + 13 + 14 = 40$"] + CAL_ALGEBRA + [r"Suppose you are told that the sum is $36$."] + CAL_36),
        L("C48", [INVENT, SUMMARY_1]),
        L("C49", [r"Algebra Grids", SHAPES_INTRO + " " + SHAPES_HOW] + SHAPES_WORK),
        L("C50", [LAST_COLUMN, CAL_ALGEBRA[-1]]),
    ],
    "M2.S8.T8": [
        Q(old=None, cov="6.4.calendar_find", label="Calendar Magic: can we find the 4 numbers?",
          q=[CAL_INTRO, r"$6 + 7 + 13 + 14 = 40$", r"Can we find the $4$ numbers in the grid from just knowing this sum?"],
          qfig="calendar_page",
          a=CAL_ALGEBRA),
        Q(old=("C51", "C52"), cov="6.4.calendar_sum", label="Calendar Magic: the sum is 36",
          q=[FRIEND, r"Suppose you are told that the sum is $36$. Can you find the $4$ numbers in the grid?"],
          a=CAL_36),
        W(old=None, cov="6.4.own_trick", label="Calendar Magic, Math Talk: create your own trick",
          q=[r"Create your own calendar trick. For instance, choose a grid of a different size and shape."],
          qfig="calendar_shapes",
          steps=[
              r"Choose a new shape: three dates one below the other.",
              r"If the top date is $a$, the dates below it are $a + 7$ and $a + 14$.",
              r"Their sum is $a + (a + 7) + (a + 14) = 3a + 21$.",
              r"So from the sum, subtract $21$ and then divide by $3$ to get the top date.",
              r"For example, if the sum is $51$, then $3a = 30$ and $a = 10$.",
          ],
          answer=r"Sample answer: Ask a friend to pick three dates one below the other and tell you the sum. Subtract $21$ and divide by $3$ to get the top date. For a sum of $51$, the dates are $10$, $17$ and $24$."),
        Q(old=("C53", "C54"), cov="6.4.grid_example", label="Algebra Grids: how do we find the values of the shapes?",
          q=[SHAPES_INTRO + " " + SHAPES_HOW],
          a=SHAPES_WORK),
        W(old=("C55", "C56"), cov="6.4.grids_fill", label="Algebra Grids: fill in the empty squares",
          q=[r"In the following grids, find the values of the shapes and fill in the empty squares:"],
          steps=[
              r"First grid: let a square be $s$ and a circle be $c$. The rows give $2s + c = 27$ and $s + 2c = 21$.",
              r"Adding them, $3s + 3c = 48$, so $s + c = 16$.",
              r"Then $s = 27 - 16 = 11$ and $c = 16 - 11 = 5$. The third row is $5 + 11 + 5 = 21$.",
              r"Second grid: let a circle be $c$ and a diamond be $d$. The rows give $c + 2d = 18$ and $2c + d = 15$.",
              r"Adding them, $3c + 3d = 33$, so $c + d = 11$.",
              r"Then $d = 18 - 11 = 7$ and $c = 11 - 7 = 4$. The third row is $7 + 4 + 4 = 15$.",
              r"The empty last row holds the column totals: $4 + 7 + 7 = 18$, $7 + 4 + 4 = 15$, $7 + 4 + 4 = 15$, and the corner is $18 + 15 + 15 = 48$.",
          ],
          answer=("First grid: square $= 11$, circle $= 5$, and the empty square is $21$.\n"
                  r"Second grid: circle $= 4$, diamond $= 7$, the third row total is $15$, and the last row is $18$, $15$, $15$, $48$.")),
    ],
    # ================================================================ 6.5
    "M3.S9.T9": [
        L("C57", [r"6.5 The Largest Product"] + SIX_WAYS + PAIRS),
        L("C58", [THIS_CASE + r" Let us find out using algebra."] + GENERAL),
        L("C59", [TENS_PAIR, OBSERVATION]),
    ],
    "M3.S10.T10": [
        Q(old=("C60", "C61"), cov="6.5.digits235", label="The Largest Product: digits 2, 3 and 5",
          q=[r"Fill the digits $2$, $3$, and $5$ in $\square \square \times \square$, using each digit once. What is the largest product possible?"],
          a=SIX_WAYS + PAIRS),
        Q(old=None, cov="6.5.compare_six", label="The Largest Product: comparing the six options",
          q=[r"The six options are $23 \times 5$, $25 \times 3$, $32 \times 5$, $35 \times 2$, $52 \times 3$, $53 \times 2$.",
             r"How do we find the largest product among these six options?"],
          a=PAIRS),
        Q(old=("C62", "C63"), cov="6.5.general", label="The Largest Product: will this always be the case?",
          q=[THIS_CASE + r" Will this always be the case? Let us find out using algebra."],
          a=GENERAL),
    ],
    "M3.S11.T11": [
        W(old=("C64", "C65"), cov="FiOB.q1", figure_it_out=True, label="The Largest Product, Figure it Out Q1",
          q=[r"Fill the digits $1$, $3$, and $7$ in $\square \square \times \square$ to make the largest product possible."],
          steps=[
              r"The largest digit, $7$, should be the multiplier.",
              r"The other two digits, in decreasing order, form the multiplicand: $31$.",
              r"$31 \times 7 = 217$.",
              r"Check with the next best choice: $71 \times 3 = 213$, which is smaller.",
          ],
          answer=r"$31 \times 7 = 217$ is the largest product."),
        W(old=("C66", "C67"), cov="FiOB.q2", figure_it_out=True, label="The Largest Product, Figure it Out Q2",
          q=[r"Fill the digits $3$, $5$, and $9$ in $\square \square \times \square$ to make the largest product possible."],
          steps=[
              r"The largest digit, $9$, should be the multiplier.",
              r"The other two digits, in decreasing order, form the multiplicand: $53$.",
              r"$53 \times 9 = 477$.",
              r"Check with the next best choice: $93 \times 5 = 465$, which is smaller.",
          ],
          answer=r"$53 \times 9 = 477$ is the largest product."),
    ],
    # ================================================================ 6.6
    "M3.S12.T12": [
        L("C68", [r"6.6 Decoding Divisibility Tricks",
                  r"It is now Mukta’s turn to show a mathematics trick to Shubham."] + NINE_TALK +
          [HOW_WORKS, AB] + B_BIGGER + [BY_NINE]),
        L("C69", [AB, BY_NINE]),
        L("C70", [SUMMARY_2, SUMMARY_3]),
        L("C71", [HOW_WORKS] + B_BIGGER + [BY_NINE]),
    ],
    "M3.S13.T13": [
        Q(old=("C72", "C73"), cov="6.6.always", label="Divisibility trick: will there always be no remainder?",
          q=NINE_TALK + [r"If we choose other $2$-digit numbers, and follow the steps, will there always be no remainder?"],
          a=[HOW_WORKS, AB] + B_BIGGER + [BY_NINE]),
        W(old=("C74", "C75"), cov="6.6.a_gt_b", label="Divisibility trick: what happens if a > b?",
          q=[AB, r"Can you work out what happens if $a > b$?"],
          steps=[
              r"The two-digit number $ab$ is $10a + b$. The reversed number $ba$ is $10b + a$.",
              r"If $a > b$, then $ab > ba$. So we subtract $ba$ from $ab$.",
              r"The difference is $(10a + b) - (10b + a) = 9a - 9b = 9(a - b)$.",
              r"For example, $74 - 47 = 27 = 9 \times (7 - 4)$.",
          ],
          answer=r"The difference is $9(a - b)$, so it is still divisible by $9$. There is no remainder."),
    ],
    # ================================================================ letter-number puzzles (practice before the chapter-end set)
    "M3.S15.T15": [
        L("C84", [LEARNED, SUMMARY_1]),
        L("C85", [INVESTIGATE]),
        L("C86", [SUMMARY_1]),
        L("C87", [INVESTIGATE, SUMMARY_3]),
    ],
    "M3.S17.T17": [
        W(old=("C76", "C77"), cov="FiOC.q1", figure_it_out=True, label="Divisibility Tricks, Figure it Out Q1",
          q=[r"In the trick given above, what is the quotient when you divide by $9$? Is there a relationship between the two numbers and the quotient?"],
          steps=[
              r"The difference between the two numbers is $9(b - a)$ when $b > a$, and $9(a - b)$ when $a > b$.",
              r"So when we divide by $9$, what is left is the difference of the two digits.",
              r"For $47$ and $74$: $27 \div 9 = 3$, and $7 - 4 = 3$.",
          ],
          answer=r"The quotient is the difference between the two digits of the number. So the difference between the two numbers is always $9$ times the difference between the digits."),
        W(old=("C78", "C79"), cov="FiOC.q2", figure_it_out=True, label="Divisibility Tricks, Figure it Out Q2",
          q=[r"In the trick given above, instead of finding the difference of the two $2$-digit numbers, find their sum. What will happen? For example:",
             r"• We start with $31$. After reversing we get $13$. Adding $31$ and $13$, we get $44$.",
             r"• We start with $28$. After reversing we get $82$. Adding $28$ and $82$, we get $110$.",
             r"• We start with $12$. After reversing we get $21$. Adding $12$ and $21$, we get $33$.",
             r"Observe that all these numbers are divisible by $11$. Is this always true? Can we justify this claim using algebra?"],
          steps=[
              r"Let the number be $ab$, which is $10a + b$. The reversed number is $10b + a$.",
              r"Their sum is $(10a + b) + (10b + a) = 11a + 11b = 11(a + b)$.",
              r"$11(a + b)$ is always a multiple of $11$.",
              r"For example, $31 + 13 = 11 \times (3 + 1) = 44$.",
          ],
          answer=r"Yes, it is always true. The sum is $11(a + b)$, so it is always divisible by $11$."),
        W(old=("C80", "C81"), cov="FiOC.q3", figure_it_out=True, label="Divisibility Tricks, Figure it Out Q3",
          q=[r"Consider any $3$-digit number, say $abc$ $(100a + 10b + c)$. Make two other $3$-digit numbers from these digits by cycling these digits around, yielding $bca$ and $cab$. Now add the three numbers. Using algebra, justify that the sum is always divisible by $37$. Will it also always be divisible by $3$?",
             r"[Hint: Look at some multiples of $37$.]"],
          steps=[
              r"$abc = 100a + 10b + c$, $bca = 100b + 10c + a$ and $cab = 100c + 10a + b$.",
              r"In the sum, each digit appears once as hundreds, once as tens and once as ones: $111a + 111b + 111c = 111(a + b + c)$.",
              r"$111 = 3 \times 37$, so the sum is $3 \times 37 \times (a + b + c)$.",
              r"For example, $123 + 231 + 312 = 666$, with $666 \div 37 = 18$ and $666 \div 3 = 222$.",
          ],
          answer=r"The sum is $111(a + b + c)$, so it is always divisible by $37$. Yes, it is also always divisible by $3$."),
        W(old=("C82", "C83"), cov="FiOC.q4", figure_it_out=True, label="Divisibility Tricks, Figure it Out Q4",
          q=[r"Consider any $3$-digit number, say $abc$. Make it a $6$-digit number by repeating the digits, that is $abcabc$. Divide this number by $7$, then by $11$, and finally by $13$. What do you get? Try this with other numbers. Figure out why it works.",
             r"[Hint: Multiply $7$, $11$ and $13$.]"],
          steps=[
              r"Try $254$: $254254 \div 7 = 36322$, then $36322 \div 11 = 3302$, then $3302 \div 13 = 254$.",
              r"Try $123$: $123123 \div 7 = 17589$, then $17589 \div 11 = 1599$, then $1599 \div 13 = 123$.",
              r"Repeating the digits gives $abcabc = abc \times 1000 + abc = abc \times 1001$.",
              r"Since $7 \times 11 \times 13 = 1001$, dividing by $7$, $11$ and $13$ one after another is dividing by $1001$.",
          ],
          answer=r"You get back the $3$-digit number you started with, because $abcabc = abc \times 1001$ and $1001 = 7 \times 11 \times 13$."),
        W(old=("C88", "C89"), cov="FiOC.q5", figure_it_out=True, label="Figure it Out Q5: the three shrines",
          q=[r"There are $3$ shrines, each with a magical pond in the front. If anyone dips flowers into these magical ponds, the number of flowers doubles. A person has some flowers. He dips them all in the first pond and then places some flowers in shrine $1$. Next, he dips the remaining flowers in the second pond and places some flowers in shrine $2$. Finally, he dips the remaining flowers in the third pond and then places them all in shrine $3$. If he placed an equal number of flowers in each shrine, how many flowers did he start with? How many flowers did he place in each shrine?"],
          steps=[
              r"Let him start with $x$ flowers and place $k$ flowers in each shrine.",
              r"After the first pond he has $2x$ flowers. After shrine $1$ he has $2x - k$.",
              r"After the second pond he has $4x - 2k$. After shrine $2$ he has $4x - 3k$.",
              r"After the third pond he has $8x - 6k$, and all of these go into shrine $3$. So $8x - 6k = k$, which gives $8x = 7k$.",
              r"The smallest whole numbers that fit are $x = 7$ and $k = 8$.",
              r"Check: $14 - 8 = 6$, then $12 - 8 = 4$, and $4$ doubles to $8$.",
          ],
          answer=r"He started with $7$ flowers and placed $8$ flowers in each shrine. (Multiples of these also work, such as $14$ flowers with $16$ in each shrine.)"),
        W(old=("C90", "C91"), cov="FiOC.q6", figure_it_out=True, label="Figure it Out Q6: horses and hens",
          q=[r"A farm has some horses and hens. The total number of heads of these animals is $55$ and the total number of legs is $150$. How many horses and how many hens are on the farm?",
             r"Can you solve this without letter-numbers?",
             r"[Hint: If all the $55$ animals were hens, then how many legs would there be? Using the difference between this number and $150$, can you find the number of horses?]"],
          steps=[
              r"Let there be $h$ horses. Then there are $55 - h$ hens.",
              r"A horse has $4$ legs and a hen has $2$ legs, so $4h + 2(55 - h) = 150$.",
              r"This gives $2h + 110 = 150$, so $2h = 40$ and $h = 20$.",
              r"Without letter-numbers: if all $55$ animals were hens, there would be $55 \times 2 = 110$ legs.",
              r"There are $150 - 110 = 40$ more legs. Each horse in place of a hen adds $2$ legs, so there are $40 \div 2 = 20$ horses.",
          ],
          answer=r"There are $20$ horses and $35$ hens on the farm."),
        W(old=("C92", "C93"), cov="FiOC.q7", figure_it_out=True, label="Figure it Out Q7: mother and daughter",
          q=[r"A mother is $5$ times her daughter’s age. In $6$ years’ time, the mother will be $3$ times her daughter’s age. How old is the daughter now?"],
          steps=[
              r"Let the daughter be $d$ years old now. Then the mother is $5d$ years old.",
              r"In $6$ years, the daughter will be $d + 6$ and the mother will be $5d + 6$.",
              r"So $5d + 6 = 3(d + 6)$, that is $5d + 6 = 3d + 18$.",
              r"Then $2d = 12$ and $d = 6$.",
              r"Check: the mother is $30$ now. In $6$ years she is $36 = 3 \times 12$.",
          ],
          answer=r"The daughter is $6$ years old now."),
        W(old=("C94", "C95"), cov="FiOC.q8", figure_it_out=True, label="Figure it Out Q8: the cowherds",
          q=[r"Two friends, Gauri and Naina, are cowherds. One day, they pass each other on the road with their cows. Gauri says to Naina, “You have twice as many cows as I do”. Naina says, “That’s true, but if I gave you three of my cows, we would each have the same number of cows”. How many cows do Gauri and Naina have?"],
          steps=[
              r"Let Gauri have $g$ cows. Then Naina has $2g$ cows.",
              r"If Naina gives $3$ cows to Gauri, Naina has $2g - 3$ and Gauri has $g + 3$.",
              r"So $2g - 3 = g + 3$, which gives $g = 6$.",
              r"Check: $12 - 3 = 9$ and $6 + 3 = 9$.",
          ],
          answer=r"Gauri has $6$ cows and Naina has $12$ cows."),
        W(old=("C96", "C97"), cov="FiOC.q9", figure_it_out=True, label="Figure it Out Q9: the dosa cart",
          q=[r"I run a small dosa cart and my expenses are as follows:",
             r"• Rent for the dosa cart is ₹$5000$ per day.",
             r"• The cost of making one dosa (including all the ingredients and fuel) is ₹$10$.",
             r"(i) If I can sell $100$ dosas a day, what should be the selling price of my dosa to make a profit of ₹$2000$?",
             r"(ii) If my customers are willing to pay only ₹$50$ for a dosa, how many dosas should I aim to sell in a day to make a profit of ₹$2000$?"],
          steps=[
              r"(i) Let the selling price of a dosa be ₹$p$. Selling $100$ dosas brings in ₹$100p$.",
              r"The expenses are the rent, ₹$5000$, and the cost of $100$ dosas, $100 \times 10 = 1000$ rupees. That is ₹$6000$ in all.",
              r"So $100p - 6000 = 2000$, which gives $100p = 8000$ and $p = 80$.",
              r"(ii) Let $n$ dosas be sold at ₹$50$ each. Each dosa brings $50 - 10 = 40$ rupees more than it costs to make.",
              r"After paying the rent, $40n - 5000 = 2000$, which gives $40n = 7000$ and $n = 175$.",
          ],
          answer=r"(i) The selling price should be ₹$80$ for a dosa. (ii) $175$ dosas should be sold in a day."),
        W(old=("C98", "C99"), cov="FiOC.q10", figure_it_out=True, label="Figure it Out Q10: the sequence of fractions",
          q=[r"Evaluate the following sequence of fractions:",
             r"$\frac{1}{3}$, $\frac{(1 + 3)}{(5 + 7)}$, $\frac{(1 + 3 + 5)}{(7 + 9 + 11)}$",
             r"What do you observe? Can you explain why this happens?",
             r"[Hint: Recall what you know about the sum of the first $n$ odd numbers.]"],
          steps=[
              r"$\frac{(1 + 3)}{(5 + 7)} = \frac{4}{12} = \frac{1}{3}$.",
              r"$\frac{(1 + 3 + 5)}{(7 + 9 + 11)} = \frac{9}{27} = \frac{1}{3}$.",
              r"The sum of the first $n$ odd numbers is $n^2$. This is the top of the $n\text{th}$ fraction.",
              r"The bottom is the sum of the next $n$ odd numbers. It is the sum of the first $2n$ odd numbers minus the sum of the first $n$: $(2n)^2 - n^2 = 3n^2$.",
              r"So each fraction is $\frac{n^2}{3n^2} = \frac{1}{3}$.",
          ],
          answer=r"Every fraction is equal to $\frac{1}{3}$, because the bottom sum is always $3$ times the top sum."),
        W(old=("C100", "C101"), cov="FiOC.q11", figure_it_out=True, label="Figure it Out Q11: Karim and the Genie",
          q=[r"Karim and the Genie",
             r"Karim was taking a nap under a tree. He had a dream about a magical lamp and a genie. He heard a voice saying, “I have come to serve you, Oh master”. He woke up and to his surprise, it was a genie!",
             r"“Do you want to make money?”, asked the genie. Karim nodded dumbly in bewilderment. The genie continued, “Do you see the banyan tree over there? All you have to do is go around it once. The money in your pocket will double”.",
             r"Karim immediately started towards the tree, only to be stopped by the genie. “One moment!”, said the genie. “Since I am bringing you great riches, you should share some of your gains with me. You must give me $8$ coins each time you go around the tree.”",
             r"Thinking that was a trifling amount, Karim readily agreed.",
             r"He went around the tree once. Just as the genie had said, the number of coins in his pocket doubled! He gave $8$ coins to the genie. He made another round. Again the number of coins doubled. He gave $8$ more coins to the genie. He went around the tree for the third time. The number of coins doubled again, but to his horror, he was left with only $8$ coins, exactly the number of coins he owed the genie!",
             r"As Karim began to wonder how the genie tricked him, the genie let out a loud laugh and disappeared.",
             r"(i) How many coins did Karim initially have?",
             r"(ii) For what cost per round should Karim agree to the deal, if he wants to increase the number of coins he has?",
             r"(iii) Through its magical powers, the genie knows the number of coins that Karim has. How should the genie set the cost per round so that it gets all of Karim’s coins?"],
          steps=[
              r"(i) Let Karim have $x$ coins at the start. After round $1$ he has $2x - 8$, and after round $2$ he has $2(2x - 8) - 8 = 4x - 24$.",
              r"In round $3$ the coins double to $8x - 48$, and this is $8$. So $8x - 48 = 8$, which gives $x = 7$.",
              r"(ii) Let the cost per round be $c$ coins. One round changes $x$ coins into $2x - c$ coins.",
              r"$2x - c$ is more than $x$ only when $c < x$. So the cost must be less than the number of coins he has.",
              r"(iii) With cost $c$, he has $2x - c$ after one round, $4x - 3c$ after two rounds and $8x - 7c$ after three rounds.",
              r"The genie gets all the coins if $8x - 7c = 0$, that is $c = \frac{8x}{7}$. For $x = 7$ this is $8$.",
          ],
          answer=("(i) Karim initially had $7$ coins.\n"
                  r"(ii) He should agree only if the cost per round is less than the number of coins he has (less than $7$ here)." "\n"
                  r"(iii) For three rounds, the genie should set the cost per round to $\frac{8}{7}$ of the number of coins Karim has, which is $8$ coins when Karim has $7$.")),
    ],
    # ================================================================ Summary
    "M3.S18.T18": [
        L("C102", [r"SUMMARY", r"• " + SUMMARY_1, r"• " + SUMMARY_2, r"• " + SUMMARY_3]),
    ],
}

_AUG = [str(d) for d in range(1, 32)]
_WEEK = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"]
_CAL = ("A calendar table with the title AUGUST 2025 and seven columns headed SUN, MON, TUE, WED, THU, FRI, SAT. "
        "Row 1: the first five cells empty, then 1 (FRI), 2 (SAT). Row 2: 3, 4, 5, 6, 7, 8, 9. Row 3: 10, 11, 12, 13, "
        "14, 15, 16. Row 4: 17, 18, 19, 20, 21, 22, 23. Row 5: 24, 25, 26, 27, 28, 29, 30. Row 6: 31 under SUN, the "
        "other six cells empty.")

FIGURES = {
    "simplest_pyramid": {
        "title": "Number pyramid with two rows", "page": 5,
        "alt": "A number pyramid with two rows: a and b in the two bottom boxes and a + b in the box on top.",
        "text": ["a + b", "a", "b"],
        "draw": "A number pyramid of two rows made of black-outlined boxes. Bottom row: two equal boxes side by side "
                "holding the italic letter a (left) and the italic letter b (right). Top row: one box of the same height, "
                "centred over the join of the two bottom boxes, holding a + b.",
        "checks": ["Two boxes in the bottom row and one on top", "The top box reads a + b"],
        "avoid": ["any numbers", "a third row"],
    },
    "pyramid_60_letters": {
        "title": "Pyramid with top 60 and letter-numbers", "page": 5,
        "alt": "A three row number pyramid with 60 on top, a and b in the middle row, and 12, c and 8 in the bottom row.",
        "text": ["60", "a", "b", "12", "c", "8"],
        "draw": "A number pyramid of three rows made of black-outlined boxes, each upper box centred over the join of "
                "the two boxes below it. Top row: 60. Middle row: italic a, italic b. Bottom row: 12, italic c, 8.",
        "checks": ["Six boxes in rows of 1, 2 and 3", "Letters a, b, c exactly where stated"],
        "avoid": ["the values 32, 28 or 20"],
    },
    "rows_of_three": {
        "title": "Three bottom rows", "page": 6,
        "alt": "Three separate strips of three boxes each: 4, 13, 8; then 7, 11, 3; then 10, 14, 25.",
        "text": ["4", "13", "8", "7", "11", "3", "10", "14", "25"],
        "draw": "Three separate horizontal strips side by side, each made of three equal black-outlined boxes. First "
                "strip: 4, 13, 8. Second strip: 7, 11, 3. Third strip: 10, 14, 25.",
        "checks": ["Three strips of three boxes", "Numbers in the stated order"],
        "avoid": ["any upper pyramid row", "any totals"],
    },
    "calendar_page": {
        "title": "Calendar page and a 2 by 2 grid", "page": 7,
        "alt": "The calendar page for August 2025, with a separate 2 by 2 grid holding 6, 7, 13 and 14 and their sum 40.",
        "text": ["AUGUST 2025"] + _WEEK + _AUG + ["6 + 7 + 13 + 14 = 40"],
        "draw": _CAL + " To the right of the calendar, a separate 2 by 2 grid with 6 and 7 in the top row and 13 and 14 "
                "in the bottom row, and beside it the equation 6 + 7 + 13 + 14 = 40.",
        "checks": ["1 August falls under FRI", "31 falls under SUN", "The small grid reads 6, 7 / 13, 14"],
        "avoid": ["any date after 31", "any other highlighted block"],
    },
    "calendar_shapes": {
        "title": "Grids of different sizes and shapes", "page": 8,
        "alt": "The August 2025 calendar with three differently shaped groups of dates outlined in red, and a number "
               "grid from 2 to 50 with three more shapes outlined in red.",
        "text": ["AUGUST 2025"] + _WEEK + _AUG +
                [str(n) for n in range(2, 51) if n % 10 != 1],
        "draw": "Left: " + _CAL + " Draw three thick red outlines on it: (1) a plus shape around 1, 7, 8, 9 and 15; "
                "(2) a 3 by 3 square around 10, 11, 12, 17, 18, 19, 24, 25, 26; (3) a row of three around 28, 29, 30. "
                "Right: a grid of five rows and nine columns with rows 2 to 10, 12 to 20, 22 to 30, 32 to 40 and 42 to "
                "50. Draw thick red outlines on it: (1) a large plus shape centred on 23, made of 3, 13, 23, 33, 43 "
                "vertically and 22, 23, 24, 25 horizontally, its left arm running off the left edge of the grid; (2) a "
                "shape around 18, 19, 29, 30; (3) an upside-down T shape around 27, 37, 46, 47, 48.",
        "checks": ["Each red outline encloses exactly the listed numbers", "1 August falls under FRI"],
        "avoid": ["any sums or algebra", "people or cartoon characters"],
    },
}

DROP = {}

NOTES = [
    r"This textbook PDF (Part II) has no answer pages: answers are the chapter's own explanation where it gives one, otherwise written step by step and verified by computation.",
    r"Page 3 prints 'atmost 31' (should be 'at most'); kept as printed.",
    r"The second grid in 'fill in the empty squares' (page 8) has a whole empty last row and the book does not say what it holds; the written answer takes it as the column totals (18, 15, 15, 48). Please confirm.",
    r"Karim and the Genie, part (iii): the written answer is for the three rounds of the story (cost = 8/7 of his coins).",
    r"The speech bubbles of the two comic strips (pages 2 and 10) are written as lines headed 'Shubham:' or 'Mukta:', with the thought bubbles in brackets.",
    r"The eleven questions of the last Figure it Out are now one set, placed after the letter-number puzzles topic. That topic has no section of its own in the book, so it carries lines from 6.1 and the Summary.",
    r"The first picture of the chapter's opening concept ('Back where you started') shows a different trick (add 3, double, take away 6, halve), not the book's trick that its video uses.",
    r"Several carried videos and pictures use examples that are not in the book: new date-trick steps with 1295, three dates in a column adding to 51, a three-digit reverse-and-subtract trick with 99, bicycles and tricycles, stickers, and a lemonade stall.",
    r"The three flow-chart pictures of the divisibility trick say 'Take their difference'; the book says 'Find their difference'.",
]
