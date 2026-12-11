# -*- coding: utf-8 -*-
"""Class 8, Chapter 5, Number Play: section 5.1 (Is This a Multiple Of?)."""
import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout"); from engine import L, Q, W

# ------------------------------------------------------------------ lines used in more than one place
WHAT_IF = r"‘What if …?’, ‘Will it always happen?’ - Wondering and posing questions and conjectures is as much a part of mathematics as problem solving."
ANSHU_INTRO = r"Anshu is exploring sums of consecutive numbers. He has written the following -"
ANSHU_SUMS = [
    r"$7 = 3 + 4$",
    r"$10 = 1 + 2 + 3 + 4$",
    r"$12 = 3 + 4 + 5$",
    r"$15 = 7 + 8$",
    r"$= 4 + 5 + 6$",
    r"$= 1 + 2 + 3 + 4 + 5$",
]
ANSHU_WONDERS = [
    r"Now, he is wondering -",
    r"• “Can I write every natural number as a sum of consecutive numbers?”",
    r"• “Which numbers can I write as the sum of consecutive numbers in more than one way?”",
    r"• “Ohh, I know all odd numbers can be written as a sum of two consecutive numbers. Can we write all even numbers as a sum of consecutive numbers?”",
    r"• “Can I write $0$ as a sum of consecutive numbers? Maybe I should use negative numbers.”",
]
ALWAYS_EVEN = r"When $4$ consecutive numbers are chosen, no matter how the ‘$+$’ and ‘$-$’ signs are placed between them, the resulting expressions always have even parity."
EVEN_NOTICED = r"You might have noticed that the results of all expressions are even numbers. Even numbers have a factor of $2$. Negative numbers having a factor $2$ are also even numbers, for example, $-2$, $-4$, $-6$, and so on. Check if anyone in your class got an odd number."
PARITY_RULES = [
    r"$\text{odd} \pm \text{odd} = \text{even}$",
    r"$\text{even} \pm \text{even} = \text{even}$",
    r"$\text{odd} \pm \text{even} = \text{odd}$.",
]
SAME_PARITY = r"We have seen that the parity of $a + b$ and $a - b$ is the same, regardless of the parities of $a$ and $b$."
IN_SHORT = r"In short, $a \pm b$ have the same parity. By the same argument, $a \pm b + c$ and $a \pm b - c$ have the same parity. Extending this further, we can say that all the expressions $a \pm b \pm c \pm d$ have the same parity."
ALL_COMBINATIONS = r"Mathematical reasoning allows us to prove that all the combinations $a \pm b \pm c \pm d$ always have the same parity, without having to go through them one by one."
POWER = r"Through all this we were exposed to the power of mathematical thinking and reasoning, using algebra, visualisation, examples and counterexamples."

EXPL1 = [
    r"Explanation $1$: Let us consider any of the $8$ expressions formed by four numbers $a$, $b$, $c$, and $d$. When one of its signs is switched, its value always increases or decreases by an even number! Let us see why.",
    r"Consider one of the expressions: $a + b - c - d$.",
    r"Replacing $+b$ by $-b$, we get",
    r"$a - b - c - d$.",
    r"By how much has the number changed? It has changed by",
    r"$(a + b - c - d) - (a - b - c - d)$",
    r"$= a + b - c - d - a + b + c + d$ (notice how the signs changed when we opened the second set of brackets)",
    r"$= 2b$ (this is an even number).",
    r"If the difference between two numbers is even, can they have different parities? No! So either both are even or both are odd.",
]
SEVEN = r"Starting from any expression, we can get $7$ expressions by switching one or more ‘$+$’ and ‘$-$’ signs. Thus, all the expressions have the same parity!"

EVEN_EXPRESSIONS = r"$2a + 2b$, $3g + 5h$, $4m + 2n$, $2u - 4v$, $13k - 5k$, $6m - 3n$, $x^2 + 2$, $b^2 + 1$, $4k \times 3j$"
FOUR_M = [
    r"The expression $4m + 2q$ will always evaluate to an even number for any integer values of $m$ and $q$. We can justify this in two different ways -",
    r"• We know $4m$ is even and $2q$ is even for any integers $m$ and $q$. Therefore, their sum will also be even.",
    r"• The expression $4m + 2q$ is equal to the expression $2(2m + q)$. Here, the expression $2(2m + q)$ means $2$ times $2m + q$. In other words, $2$ is a factor of this expression. Therefore, this expression will always give an even number for any integers $m$ and $q$.",
    r"For example, if $m = 4$ and $q = -9$, the expression $4m + 2q$ becomes $4 \times 4 + 2 \times (-9) = -2$, which is an even number.",
    r"In the expression $x^2 + 2$, $x^2$ is even if $x$ is even, and $x^2$ is odd if $x$ is odd. Therefore, the expression $x^2 + 2$ will not always give an even number.",
    r"An example and a non-example for when the expression evaluates to an even number - (i) if $x = 6$, then $x^2 + 2 = 38$, and (ii) if $x = 3$, then $x^2 + 2 = 11$.",
]

TWO_TYPES = r"Even numbers can be of two types based on the remainders they leave when divided by $4$."
CASE_1 = [
    r"Adding two (even) numbers that are multiples of $4$ will always give a multiple of $4$.",
    r"$4p$ and $4q$.",
    r"$4p + 4q = 4(p + q)$.",
    r"Examples: $4$, $12$, $16$, $24$, $36$.",
    r"$12 + 16 = 4(3 + 4) = 28$.",
    r"$16 + 28 = 4(4 + 7) = 44$.",
]
CASE_2 = [
    r"Adding two even numbers that are not multiples of $4$ will always give a multiple of $4$ because their remainders of $2$ add up to $4$.",
    r"$(4p + 2)$ and $(4q + 2)$.",
    r"$(4p + 2) + (4q + 2) = 4p + 4q + 4 = 4(p + q + 1)$.",
    r"Examples: $2$, $6$, $10$, $18$, $22$, $42$.",
    r"$2 + 6 = 8$. $6 + 10 = 16$. $22 + 6 = 28$.",
]
NOTICE = r"Notice how we are able to generalise and prove properties of arithmetic using algebra and also using visualisation."

EXAMINE_FIRST = r"We examine different statements about factors and multiples and determine whether a statement is ‘Always True’, ‘Sometimes True’, or ‘Never True’."
EXAMINE_EACH = r"Examine each of the following statements, and determine whether it is ‘Always true’, ‘Sometimes true’, ‘Never true’."
ST1 = r"$1$. If $8$ exactly divides two numbers separately, it must exactly divide their sum."
ST1_BODY = [
    r"The two numbers have $8$ as a factor; in other words, the two numbers are multiples of $8$: $8a$ and $8b$.",
    r"Examples: $8$ and $16$. $16$ and $56$. $80$ and $120$.",
    r"As multiples of $8$ are obtained by repeatedly adding $8$, the sum of two multiples of $8$ will also be a multiple of $8$: $8a + 8b = 8(a + b)$.",
    r"$8 + 16 = 8(1 + 2) = 24$. $16 + 56 = 72$. $80 + 120 = 200$.",
    r"Statement $1$ is always true.",
]
IN_GENERAL_SUM = r"In general, if $a$ divides $M$ and $a$ divides $N$, then $a$ divides $M + N$ and $a$ divides $M - N$. In other words, if $M$ and $N$ are multiples of $a$, then $M + N$ and $M - N$ will also be multiples of $a$."
ST2 = r"$2$. If a number is divisible by $8$, then $8$ also divides any two numbers (separately) that add up to the number."
ST2_BODY = [
    r"A number divisible by $8$ is a multiple of $8$: $8m$.",
    r"Examples: $8$, $16$, $56$, $72$.",
    r"A number divisible by $8$ can be expressed as a sum of two multiples of $8$ or sum of two non-multiples of $8$.",
    r"$8m = 8a + 8b$",
    r"$8m = p + q$ ($p$, $q$ not multiples of $8$)",
    r"$72 = 48 + 24$ $(8 \times 9 = 8 \times 6 + 8 \times 3)$.",
    r"$72 = 50 + 22$",
    r"So, statement $2$ is sometimes true.",
]
ST3 = r"$3$. If a number is divisible by $7$, then all multiples of that number will be divisible by $7$."
ST3_A = [
    r"Numbers divisible by $7$ will have $7$ as a factor: $7j$.",
    r"$14 = 7 \times 2$ $(j = 2)$. $42 = 7 \times 6$ $(j = 6)$. $98 = 7 \times 14$ $(j = 14)$.",
]
ST3_B = [
    r"$(7j) \times m$",
    r"This contains a total of $mj$ rows. So this is also a multiple of $7$.",
    r"Some multiples of $14$: $28 = (7 \times 2) \times 2$. $70 = (7 \times 2) \times 5$. $154 = (7 \times 2) \times 11$",
    r"The number $7jm$ or $(7 \times j \times m)$ has a factor of $7$. We can see that Statement $3$ is always true.",
]
ST4 = r"$4$. If a number is divisible by $12$, then the number is also divisible by all the factors of $12$."
ST4_A = [
    r"A number divisible by $12$ is a multiple of $12$: $12m$.",
    r"Examples: $12$, $24$, $36$, $48$, $108$, $132$.",
    r"Factors of multiples of $12$ will include factors of $12$: $12m = 2 \times 6 \times m = 3 \times 4 \times m$.",
]
ST4_B = [
    r"A factor of $12$ covers a row fully. Hence, it covers all multiples of $12$ fully.",
    r"Factors of $24$: $1$, $2$, $3$, $4$, $6$, $8$, $12$, $24$.",
    r"In general, if $A$ is divisible by $k$, then $A$ is divisible by all the factors of $k$. Hence, Statement $4$ is always true.",
]
ST5 = r"$5$. If a number is divisible by $7$, then it is also divisible by any multiple of $7$."
ST5_BODY = [
    r"Numbers divisible by $7$ are multiples of $7$: $7k$.",
    r"Multiples of $7$: $7m$.",
    r"$7k$ will be divisible by $7m$ if and only if $m$ is a factor of $k$.",
    r"If $k = ym$ then $7k \div 7m = 7ym \div 7m = y$",
    r"$42$ $(7 \times 6)$ is divisible by $7$ but it is not divisible by $28$ $(7 \times 4)$.",
    r"$42$ $(7 \times 6)$ is divisible by $7$ and it is divisible by $14$ $(7 \times 2)$.",
    r"We can see that this statement is only sometimes true.",
]
LCM_RULE = r"In general, if $A$ is divisible by $k$ and $A$ is also divisible by $m$, then $A$ is divisible by the LCM of $k$ and $m$. This is because $A$ is a multiple of $k$ and also a multiple of $m$, so $A$’s prime factorisation should contain the prime factorisation of LCM $(k, m)$."
ST8 = r"$8$. When you add an odd number to an even number we get a multiple of $6$."
ST8_BODY = [
    r"We know that multiples of $6$ are all even numbers. The sum of an odd number and an even number will be an odd number. Therefore, this statement is never true. We can also explain this algebraically. Suppose,",
    r"$(2n) + (2m + 1) = 6j$,",
    r"where $2n$ is an even number, $2m + 1$ is an odd number, and $6j$ is a multiple of $6$. Then",
    r"$2n + 2m = 6j - 1$",
    r"$2(n + m) = 6j - 1$",
    r"which means $2(n + m)$, which is an even number, should be equal to $6j - 1$, which is an odd number. This is never true.",
]

REMAINS = r"The numbers that leave a remainder of $0$ when divided by $5$ are the multiples of $5$. But we want numbers that leave a remainder of $3$ when divided by $5$. These numbers are $3$ more than multiples of $5$. Multiples of $5$ are of the form $5k$. So, numbers that leave a remainder of $3$ when divided by $5$ are those of the form $5k + 3$"
TABLE_PLUS = r"$\begin{array}{c|ccccc} k = & 0 & 1 & 2 & 3 & 4 \\ \hline 5k + 3 = & 3 & 8 & 13 & 18 & 23 \end{array}$"
TWO_LESS = r"Numbers that leave a remainder of $3$ when divided by $5$ can also be seen as $2$ less than multiples of $5$; $5k - 2$, where $k \geq 1$."
TABLE_MINUS = r"$\begin{array}{c|ccccc} k = & 1 & 2 & 3 & 4 & 5 \\ \hline 5k - 2 = & 3 & 8 & 13 & 18 & 23 \end{array}$"

# ------------------------------------------------------------------ content
CONTENT = {
    "M1.S1.T1": [
        L("C1", [
            r"Number Play",
            WHAT_IF,
        ]),
    ],

    # ====================================================================================== consecutive numbers
    "M1.S2.T2": [
        L("C2", [
            r"5.1 Is This a Multiple Of?",
            r"Sum of Consecutive Numbers",
            ANSHU_INTRO,
        ] + ANSHU_SUMS + ANSHU_WONDERS),
        L("C3", [
            r"Eight such expressions are possible. You can use the diagram below to systematically list all the possibilities.",
            r"$3 + 4 - 5 + 6 = 8$",
            r"$3 - 4 - 5 - 6 = -12$",
            r"$5 + 6 - 7 + 8 = 12$",
            r"$5 - 6 - 7 - 8 = -16$",
            r"Some sums appear always no matter which $4$ consecutive numbers are chosen. Isn’t that interesting?",
            EVEN_NOTICED,
            ALWAYS_EVEN,
        ]),
        L("C4", EXPL1 + [
            r"Now, let us see what happens when a negative sign is switched to a positive sign.",
            SEVEN,
        ]),
        L("C5", [
            r"Explanation $2$: We know that",
        ] + PARITY_RULES + [
            SAME_PARITY,
            IN_SHORT,
            r"Explanation $3$: This can also be explained using the positive and negative token model you studied in the chapter on Integers.",
            r"The number of ways to choose $4$ numbers $a$, $b$, $c$, $d$ and combine them using ‘$+$’ and ‘$-$’ signs is infinite. " + ALL_COMBINATIONS,
            r"Several problems in mathematics can be thought about and solved in different ways. While the method you came up with may be dear to you, it can be amusing and enriching to know how others thought about it. Two tidbits: ‘share’ and ‘listen’.",
            WHAT_IF,
        ]),
        L("C6", [
            ALWAYS_EVEN,
            ALL_COMBINATIONS,
            POWER,
        ]),
    ],

    "M1.S3.T3": [
        W(old=None, label="Sum of Consecutive Numbers: explore Anshu's questions", cov="5.1.consecutive_explore",
          q=[ANSHU_INTRO.replace(" He has written the following -", "")] + ANSHU_WONDERS + [
              r"Explore these questions and any others that may occur to you. Discuss them with the class."],
          steps=[
              r"Every odd number from $3$ onwards is a sum of two consecutive numbers, for example $7 = 3 + 4$ and $15 = 7 + 8$.",
              r"The numbers $1$, $2$, $4$, $8$, $16$, … cannot be written as a sum of two or more consecutive natural numbers.",
              r"Some numbers can be written in more than one way: $9 = 4 + 5 = 2 + 3 + 4$, and $15 = 7 + 8 = 4 + 5 + 6 = 1 + 2 + 3 + 4 + 5$. These are the numbers with more than one odd factor greater than $1$.",
              r"Some even numbers can be written this way, such as $6 = 1 + 2 + 3$ and $10 = 1 + 2 + 3 + 4$, but $2$, $4$, $8$ and $16$ cannot.",
              r"With negative numbers, $0$ can be written as a sum of consecutive numbers: $0 = (-1) + 0 + 1 = (-2) + (-1) + 0 + 1 + 2$.",
          ],
          answer=r"Sample answer: Not every natural number is a sum of consecutive natural numbers ($1$, $2$, $4$, $8$, $16$, … are not), so not all even numbers can be written this way. Numbers such as $9$ and $15$ can be written in more than one way. With negative numbers, $0 = (-1) + 0 + 1$."),
        Q(old=None, label="Signs between consecutive numbers: all the possibilities", cov="5.1.signs_possibilities",
          q=[r"Take any $4$ consecutive numbers. For example, $3$, $4$, $5$, and $6$. Place ‘$+$’ and ‘$-$’ signs in between the numbers. How many different possibilities exist? Write all of them.",
             r"$3 + 4 - 5 + 6$",
             r"$3 - 4 - 5 - 6$"],
          a=[r"Eight such expressions are possible. You can use the diagram below to systematically list all the possibilities."],
          afig="tree_3456"),
        W(old=("C7", "C8"), label="Signs between consecutive numbers: evaluate the expressions", cov="5.1.signs_list",
          q=[r"Evaluate each expression and write the result next to it. Do you notice anything interesting?"],
          qfig="tree_3456",
          steps=[
              r"With $+4$: $3 + 4 + 5 + 6 = 18$, $3 + 4 + 5 - 6 = 6$, $3 + 4 - 5 + 6 = 8$, $3 + 4 - 5 - 6 = -4$.",
              r"With $-4$: $3 - 4 + 5 + 6 = 10$, $3 - 4 + 5 - 6 = -2$, $3 - 4 - 5 + 6 = 0$, $3 - 4 - 5 - 6 = -12$.",
              r"The eight results are $18$, $6$, $8$, $-4$, $10$, $-2$, $0$ and $-12$.",
          ],
          answer=r"All eight results are even numbers."),
        W(old=None, label="Signs between consecutive numbers: four other numbers", cov="5.1.signs_other_set",
          q=[r"Now, take four other consecutive numbers. Place the ‘$+$’ and ‘$-$’ signs as you have done before. Find out the results of each expression. What do you observe?"],
          steps=[
              r"Take $5$, $6$, $7$ and $8$.",
              r"$5 + 6 + 7 + 8 = 26$, $5 + 6 + 7 - 8 = 10$, $5 + 6 - 7 + 8 = 12$, $5 + 6 - 7 - 8 = -4$.",
              r"$5 - 6 + 7 + 8 = 14$, $5 - 6 + 7 - 8 = -2$, $5 - 6 - 7 + 8 = 0$, $5 - 6 - 7 - 8 = -16$.",
          ],
          answer=r"Sample answer: All eight results are again even, and the results $-4$, $-2$ and $0$ appear again."),
        W(old=None, label="Signs between consecutive numbers: one more set", cov="5.1.signs_one_more_set",
          q=[r"Repeat this for one more set of $4$ consecutive numbers. Share your findings."],
          steps=[
              r"Take $10$, $11$, $12$ and $13$.",
              r"$10 + 11 + 12 + 13 = 46$, $10 + 11 + 12 - 13 = 20$, $10 + 11 - 12 + 13 = 22$, $10 + 11 - 12 - 13 = -4$.",
              r"$10 - 11 + 12 + 13 = 24$, $10 - 11 + 12 - 13 = -2$, $10 - 11 - 12 + 13 = 0$, $10 - 11 - 12 - 13 = -26$.",
          ],
          answer=r"Sample answer: Every result is even, and $-4$, $-2$ and $0$ appear once more."),
        Q(old=None, label="Signs between consecutive numbers: reason with algebra", cov="5.1.signs_reasoning",
          q=[r"Do these patterns occur no matter which $4$ consecutive numbers are chosen? Is there a way to find out through reasoning?",
             r"Hint: Use algebra and describe the $8$ expressions in a general form."],
          a=[EVEN_NOTICED, ALWAYS_EVEN]),
        W(old=None, label="Signs between any four numbers: parities", cov="5.1.parity_any_four",
          q=[r"Now take any $4$ numbers, place ‘$+$’ and ‘$-$’ signs in the eight different ways, and evaluate the resulting expression. What do you observe about their parities?",
             r"Repeat this with other sets of $4$ numbers."],
          steps=[
              r"Take $2$, $7$, $4$ and $9$. The eight results are $22$, $4$, $14$, $-4$, $8$, $-10$, $0$ and $-18$. All are even.",
              r"Take $1$, $2$, $4$ and $6$. The eight results are $13$, $1$, $5$, $-7$, $9$, $-3$, $1$ and $-11$. All are odd.",
          ],
          answer=r"Sample answer: For any set of $4$ numbers, all eight expressions have the same parity: either all are even or all are odd."),
        Q(old=None, label="Signs between any four numbers: why this happens", cov="5.1.parity_why",
          q=[r"Is there a way to explain why this happens?",
             r"Hint: Think of the rules for parity of the sum or difference of two numbers."],
          a=EXPL1 + [r"Explanation $2$: We know that"] + PARITY_RULES + [SAME_PARITY, IN_SHORT]),
        W(old=None, label="Switching a negative sign to a positive sign", cov="5.1.parity_switch_negative",
          q=[r"Replace any negative sign in the expression $a + b - c - d$ with a positive sign and find the difference between the two numbers."],
          steps=[
              r"Replace $-c$ by $+c$ to get $a + b + c - d$.",
              r"The difference is $(a + b + c - d) - (a + b - c - d)$.",
              r"This is $a + b + c - d - a - b + c + d = 2c$.",
          ],
          answer=r"The difference is $2c$, which is an even number."),
        Q(old=None, label="Switching a negative sign: the conclusion", cov="5.1.parity_conclude",
          q=[r"Now, let us see what happens when a negative sign is switched to a positive sign.",
             r"What do you conclude from this observation?"],
          a=[SEVEN]),
        W(old=None, label="Explanation 3: the token model", cov="5.1.parity_tokens",
          q=[r"This can also be explained using the positive and negative token model you studied in the chapter on Integers. Try to think how."],
          steps=[
              r"Show $+b$ in an expression with $b$ positive tokens, each worth $+1$, and $-b$ with $b$ negative tokens, each worth $-1$.",
              r"Switching the sign before $b$ turns each of these $b$ tokens into the opposite kind.",
              r"Turning one token from $+1$ to $-1$, or back, changes the total by $2$. So the total changes by $2b$, which is even.",
          ],
          answer=r"Switching a sign always changes the value by an even number, so all the expressions have the same parity."),
        W(old=None, label="Same parity with more than four numbers", cov="5.1.parity_more_numbers",
          q=[r"Is the phenomenon of all the expressions having the same parity limited to taking $4$ numbers? What do you think?"],
          steps=[
              r"Switching the sign before any number $b$ changes the value by $2b$, which is even, however many numbers there are.",
              r"For example, with $2$, $7$, $4$, $9$ and $6$: $2 + 7 + 4 + 9 + 6 = 28$, $2 - 7 + 4 - 9 + 6 = -4$ and $2 - 7 - 4 - 9 - 6 = -24$. All are even.",
          ],
          answer=r"No. All the expressions have the same parity, however many numbers we take."),
    ],

    # ====================================================================================== breaking even
    "M1.S5.T5": [
        L("C15", [
            r"Breaking Even",
            r"We know how to identify even numbers.",
            r"We know that",
        ] + PARITY_RULES),
        L("C16", FOUR_M),
        L("C17", [
            r"Even numbers have a factor of $2$. Negative numbers having a factor $2$ are also even numbers, for example, $-2$, $-4$, $-6$, and so on.",
            r"The expression $4m + 2q$ is equal to the expression $2(2m + q)$. In other words, $2$ is a factor of this expression. Therefore, this expression will always give an even number for any integers $m$ and $q$.",
        ]),
    ],

    "M1.S6.T6": [
        W(old=("C18", "C19"), label="Breaking Even: which arithmetic expressions are even", cov="5.1.breaking_numeric",
          q=[r"We know how to identify even numbers. Without computing them, find out which of the following arithmetic expressions are even.",
             r"$43 + 37$, $672 - 348$, $4 \times 347 \times 3$, $708 - 477$",
             r"$809 + 214$, $119 \times 303$, $543 - 479$, $513^3$"],
          steps=[
              r"$43 + 37$ is odd $+$ odd, so it is even. $672 - 348$ is even $-$ even, so it is even.",
              r"$4 \times 347 \times 3$ has the even factor $4$, so it is even.",
              r"$708 - 477$ is even $-$ odd and $809 + 214$ is odd $+$ even, so both are odd.",
              r"$119 \times 303$ and $513^3$ are products of odd numbers only, so both are odd.",
              r"$543 - 479$ is odd $-$ odd, so it is even.",
          ],
          answer=r"$43 + 37$, $672 - 348$, $4 \times 347 \times 3$ and $543 - 479$ are even."),
        Q(old=None, label="Breaking Even: which algebraic expressions give an even number", cov="5.1.breaking_identify",
          q=[r"Using our understanding of how parity behaves under different operations, identify which of the following algebraic expressions give an even number for any integer values for the letter-numbers.",
             EVEN_EXPRESSIONS],
          a=FOUR_M),
        W(old=("C20", "C21"), label="Breaking Even: the other expressions", cov="5.1.breaking_task", take_a=["C17.VID1"],
          q=[r"Similarly, determine and explain which of the other expressions always give even numbers. Write a couple of examples and non-examples, as appropriate, for each expression.",
             EVEN_EXPRESSIONS],
          steps=[
              r"$2a + 2b = 2(a + b)$ is always even. Examples: $a = 1$, $b = 2$ gives $6$; $a = 3$, $b = 4$ gives $14$.",
              r"$4m + 2n = 2(2m + n)$ is always even. Examples: $m = 1$, $n = 1$ gives $6$; $m = 2$, $n = 3$ gives $14$.",
              r"$2u - 4v = 2(u - 2v)$ is always even. Examples: $u = 5$, $v = 1$ gives $6$; $u = 3$, $v = 2$ gives $-2$.",
              r"$13k - 5k = 8k = 2(4k)$ is always even. Examples: $k = 1$ gives $8$; $k = 3$ gives $24$.",
              r"$4k \times 3j = 12kj = 2(6kj)$ is always even. Examples: $k = 1$, $j = 1$ gives $12$; $k = 2$, $j = 3$ gives $72$.",
              r"$3g + 5h$ is not always even. Example: $g = 1$, $h = 1$ gives $8$. Non-example: $g = 1$, $h = 2$ gives $13$.",
              r"$6m - 3n$ is not always even. Example: $m = 1$, $n = 2$ gives $0$. Non-example: $m = 1$, $n = 1$ gives $3$.",
              r"$b^2 + 1$ is not always even. Example: $b = 3$ gives $10$. Non-example: $b = 2$ gives $5$.",
          ],
          answer=r"$2a + 2b$, $4m + 2n$, $2u - 4v$, $13k - 5k$ and $4k \times 3j$ always give even numbers. $3g + 5h$, $6m - 3n$ and $b^2 + 1$ (like $x^2 + 2$) do not."),
        W(old=None, label="Breaking Even: write expressions that are always even", cov="5.1.breaking_write",
          q=[r"Write a few algebraic expressions which always give an even number."],
          steps=[
              r"An expression with $2$ as a factor always gives an even number for any integer values of its letters.",
              r"For example, $2x + 6 = 2(x + 3)$, $10y - 4z = 2(5y - 2z)$ and $6pq = 2(3pq)$.",
          ],
          answer=r"Sample answer: $2x + 6$, $10y - 4z$ and $6pq$."),
    ],

    # ====================================================================================== pairs to make fours
    "M1.S7.T7": [
        L("C22", [
            r"Pairs to Make Fours",
            TWO_TYPES,
            r"Even numbers that are multiples of $4$ leave a remainder of $0$ when divided by $4$.",
            r"Even numbers that are not multiples of $4$ leave a remainder $2$ when divided by $4$.",
        ]),
        L("C23", [
            r"This problem is similar to the question of identifying when adding two numbers will result in an even number. Can you see this?",
            r"There are three cases to examine:",
            r"Explanation with Algebra and Visualisation",
        ] + CASE_1 + CASE_2),
        L("C24", [
            r"$4p$ and $(4q + 2)$",
            r"$= 4p + (4q + 2)$",
            r"$= 4p + 4q + 2$",
            r"$= 4(p + q) + 2$.",
            NOTICE,
        ]),
    ],

    "M1.S8.T8": [
        W(old=None, label="Pairs to Make Fours: add a pair of even numbers", cov="5.1.pairs_try",
          q=[r"Take a pair of even numbers. Add them. Is the sum divisible by $4$?",
             r"Try this with different pairs of even numbers.",
             r"When is the sum a multiple of $4$, and when is it not?",
             r"Is there a general rule or a pattern?"],
          steps=[
              r"$4 + 8 = 12$ and $2 + 6 = 8$ are divisible by $4$.",
              r"$4 + 6 = 10$ and $8 + 10 = 18$ are not divisible by $4$.",
              r"In the first two pairs, both numbers are multiples of $4$ or both are not. In the other two pairs, only one number is a multiple of $4$.",
          ],
          answer=r"Sample answer: The sum is a multiple of $4$ when both even numbers are multiples of $4$, or when neither is. It is not a multiple of $4$ when exactly one of them is a multiple of $4$."),
        Q(old=None, label="Pairs to Make Fours: when two even numbers give a multiple of 4", cov="5.1.pairs_when",
          q=[r"When will two even numbers add up to give a multiple of $4$?"],
          a=CASE_1 + CASE_2, afig="even_pairs"),
        W(old=None, label="Pairs to Make Fours: a multiple of 4 plus another even number", cov="5.1.pairs_mixed",
          take_a=["C24.VID1"],
          q=[r"What happens when we add a multiple of $4$ to an even number that is not a multiple of $4$? Is it similar to the case of the parity of the sum of an even and an odd number?"],
          steps=[
              r"Let the multiple of $4$ be $4p$ and the other even number be $4q + 2$.",
              r"$4p + (4q + 2) = 4(p + q) + 2$, so the sum always leaves a remainder of $2$ when divided by $4$.",
              r"In the same way, an even number plus an odd number always has $1$ left over, so it is always odd.",
          ],
          answer=r"The sum is never a multiple of $4$; it always leaves a remainder of $2$. Yes, this is similar to the sum of an even and an odd number, which is never even."),
        W(old=("C25", "C26"), label="Pairs to Make Fours: explain the third case", cov="5.1.pairs_task",
          q=[r"Look at the following expressions and the visualisation. Write the corresponding explanation and examples.",
             r"$4p$ and $(4q + 2)$",
             r"$= 4p + (4q + 2)$",
             r"$= 4p + 4q + 2$",
             r"$= 4(p + q) + 2$."],
          steps=[
              r"Explanation: $4p$ is a multiple of $4$ and $4q + 2$ is an even number that is not a multiple of $4$.",
              r"The $p$ rows and the $q$ rows of four join to make $(p + q)$ full rows, and $2$ are still left over.",
              r"Examples: $4 + 6 = 10 = 4 \times 2 + 2$.",
              r"$12 + 18 = 30 = 4 \times 7 + 2$.",
              r"$16 + 22 = 38 = 4 \times 9 + 2$.",
          ],
          answer=r"Adding a multiple of $4$ to an even number that is not a multiple of $4$ never gives a multiple of $4$: the sum is $4(p + q) + 2$, which leaves a remainder of $2$ when divided by $4$."),
    ],

    # ====================================================================================== always, sometimes, never
    "M1.S10.T10": [
        L("C29", [
            r"Always, Sometimes, or Never",
            EXAMINE_FIRST,
            r"We know that the sum of any two multiples of $2$ is also a multiple of $2$.",
            ST1,
            r"Explanation with Algebra and Visualisation",
        ] + ST1_BODY + [IN_GENERAL_SUM, ST2] + ST2_BODY),
        L("C30", [ST3] + ST3_A + [r"[[fig:rows_mj]]"] + ST3_B + [
            r"In general, if $A$ is divisible by $k$, then all multiples of $A$ are divisible by $k$.",
            ST4,
        ] + ST4_A + [r"[[fig:rows_12]]"] + ST4_B + [ST5] + ST5_BODY),
        L("C31", [LCM_RULE]),
        L("C32", [ST8] + ST8_BODY + [r"“Can I write an even and an odd number as $2n$ and $2n+1$ instead?”"]),
        L("C33", [
            EXAMINE_FIRST,
            POWER,
        ]),
    ],

    "M1.S11.T11": [
        Q(old=None, label="Always, Sometimes, or Never: statement 1", cov="5.1.asn_1",
          q=[EXAMINE_FIRST, ST1],
          a=ST1_BODY),
        Q(old=None, label="Always, Sometimes, or Never: statement 1 with subtraction", cov="5.1.asn_1_subtraction",
          q=[ST1, r"Determine if it is true with subtraction."],
          a=[IN_GENERAL_SUM]),
        Q(old=None, label="Always, Sometimes, or Never: statement 2", cov="5.1.asn_2",
          q=[EXAMINE_FIRST, ST2],
          a=ST2_BODY),
        Q(old=None, label="Always, Sometimes, or Never: statement 3", cov="5.1.asn_3",
          q=[EXAMINE_FIRST, ST3],
          a=ST3_A + ST3_B, afig="rows_mj"),
        Q(old=None, label="Always, Sometimes, or Never: statement 4", cov="5.1.asn_4",
          q=[EXAMINE_FIRST, ST4],
          a=ST4_A + ST4_B, afig="rows_12"),
        Q(old=None, label="Always, Sometimes, or Never: statement 5", cov="5.1.asn_5",
          q=[EXAMINE_FIRST, ST5],
          a=ST5_BODY),
        W(old=("C34", "C35"), label="Always, Sometimes, or Never: statement 6", cov="5.1.asn_mt67",
          q=[EXAMINE_EACH, r"$6$. If a number is divisible by both $9$ and $4$, it must be divisible by $36$."],
          steps=[
              r"If $A$ is divisible by $k$ and also by $m$, then $A$ is divisible by the LCM of $k$ and $m$.",
              r"$9$ and $4$ have no common factor other than $1$, so their LCM is $9 \times 4 = 36$.",
              r"Examples: $36 = 36 \times 1$, $72 = 36 \times 2$ and $108 = 36 \times 3$.",
          ],
          answer=r"Always true."),
        W(old=None, label="Always, Sometimes, or Never: statement 7", cov="5.1.asn_7",
          q=[EXAMINE_EACH, r"$7$. If a number is divisible by both $6$ and $4$, it must be divisible by $24$."],
          steps=[
              r"A number divisible by both $6$ and $4$ is divisible by the LCM of $6$ and $4$, which is $12$.",
              r"$12$ is divisible by $6$ and by $4$, but not by $24$.",
              r"$48$ is divisible by $6$, by $4$ and by $24$.",
          ],
          answer=r"Sometimes true."),
        Q(old=None, label="Always, Sometimes, or Never: statement 8", cov="5.1.asn_8",
          q=[EXAMINE_EACH, ST8],
          a=ST8_BODY),
    ],

    # ====================================================================================== what remains
    "M1.S13.T13": [
        L("C46", [
            r"What Remains?",
            REMAINS,
            TABLE_PLUS,
            TWO_LESS,
            TABLE_MINUS,
        ]),
        L("C47", [
            r"These numbers are $3$ more than multiples of $5$. Multiples of $5$ are of the form $5k$.",
            r"If $a$ divides $m$ and $a$ divides $n$, then $a$ divides $m + n$ and $m - n$.",
        ]),
        L("C48", [
            r"If $a$ is divisible by $b$ and is also divisible by $c$, then $a$ is divisible by the LCM of $b$ and $c$.",
        ]),
        L("C49", [
            r"So, numbers that leave a remainder of $3$ when divided by $5$ are those of the form $5k + 3$",
            TWO_LESS,
        ]),
    ],

    "M1.S14.T14": [
        W(old=None, label="What Remains?: numbers with remainder 3", cov="5.1.remains_numbers",
          q=[r"Find a number that has a remainder of $3$ when divided by $5$. Write more such numbers."],
          steps=[
              r"$8 = 5 \times 1 + 3$, so $8$ has a remainder of $3$ when divided by $5$.",
              r"Adding or taking away $5$ does not change the remainder: $3$, $13$, $18$, $23$, $28$, …",
          ],
          answer=r"Sample answer: $8$. More such numbers are $3$, $13$, $18$, $23$ and $28$."),
        Q(old=("C50", "C51"), label="What Remains?: which expressions capture all such numbers", cov="5.1.remains_find",
          q=[r"Which algebraic expression(s) capture all such numbers?",
             r"(i) $3k + 5$  (ii) $3k - 5$  (iii) $\frac{3k}{5}$  (iv) $5k + 3$  (v) $5k - 2$  (vi) $5k - 3$"],
          a=[REMAINS, TABLE_PLUS]),
        Q(old=None, label="What Remains?: the expression 5k - 2", cov="5.1.remains_5k_minus_2",
          q=[r"Let us consider another expression, $5k - 2$, and see the values it takes for different values of $k$."],
          a=[TWO_LESS, TABLE_MINUS]),
        W(old=None, label="What Remains?: other expressions", cov="5.1.remains_other",
          q=[r"Are there other expressions that generate numbers that are $3$ more than a multiple of $5$?"],
          steps=[
              r"Any expression that is a multiple of $5$ plus $3$, written in another way, will do.",
              r"$5k - 7 = 5(k - 2) + 3$. For $k = 2$, $3$, $4$, … it gives $3$, $8$, $13$, …",
              r"$5k - 12 = 5(k - 3) + 3$. For $k = 3$, $4$, $5$, … it gives $3$, $8$, $13$, …",
          ],
          answer=r"Sample answer: Yes, for example $5k - 7$ (where $k \geq 2$) and $5k - 12$ (where $k \geq 3$)."),
    ],

    # ====================================================================================== Figure it Out, pages 122-123
    "M1.S15.T15": [
        Q(old=("C9", "C10"), figure_it_out=True, label="Figure it Out (page 122), Q1", cov="FiO1.q1", take_a=["C6.VID1"],
          q=[r"The sum of four consecutive numbers is $34$. What are these numbers?"],
          a=[r"The required consecutive numbers are $7$, $8$, $9$ and $10$."]),
        Q(old=("C11", "C12"), figure_it_out=True, label="Figure it Out (page 122), Q2", cov="FiO1.q2",
          q=[r"Suppose $p$ is the greatest of five consecutive numbers. Describe the other four numbers in terms of $p$."],
          a=[r"Given $p$ is the greatest of five consecutive number, so other four are $(p - 1)$, $(p - 2)$, $(p - 3)$ and $(p - 4)$."]),
        Q(old=("C36", "C37"), figure_it_out=True, label="Figure it Out (page 122), Q3", cov="FiO1.q3", take_a=["C33.VID1"],
          q=[r"For each statement below, determine whether it is always true, sometimes true, or never true. Explain your answer. Mention examples and non-examples as appropriate. Justify your claim using algebra.",
             r"(i) The sum of two even numbers is a multiple of $3$.",
             r"(ii) If a number is not divisible by $18$, then it is also not divisible by $9$.",
             r"(iii) If two numbers are not divisible by $6$, then their sum is not divisible by $6$.",
             r"(iv) The sum of a multiple of $6$ and a multiple of $9$ is a multiple of $3$.",
             r"(v) The sum of a multiple of $6$ and a multiple of $3$ is a multiple of $9$."],
          a=[r"(i) Sometimes true.",
             r"$2 + 4 = 6$, $4 + 8 = 12$ are multiples of $3$",
             r"but $2 + 6 = 8$, $6 + 8 = 14$ are not multiples of $3$.",
             r"(ii) Sometimes true.",
             r"$30$ is not divisible by both $18$ and $9$.",
             r"$27$ is not divisible by $18$, but divisible by $9$.",
             r"(iii) Sometimes true.",
             r"$9$ and $11$ are not divisible by $6$, $20$ is also not divisible by $6$.",
             r"$8$ and $10$ are not divisible by $6$ but $18$ is divisible by $6$.",
             r"(iv) Always true.",
             r"Multiple of $6 = 6x$",
             r"Multiple of $9 = 9y$",
             r"Sum $= 6x + 9y = 3(2x + 3y)$. Hence multiple of $3$.",
             r"(v) Sometimes true.",
             r"Multiple of $6$ is $18$ and multiple of $3$ is $9$",
             r"Sum is $18 + 9 = 27$ is a multiple of $9$.",
             r"But multiple of $6$ is $12$ and multiple of $3$ is $9$",
             r"Sum $12 + 9 = 21$ is not multiple of $9$",
             r"Try for more such examples and non-examples in each of the above cases."]),
        Q(old=("C52", "C53"), figure_it_out=True, label="Figure it Out (page 122), Q4", cov="FiO1.q4", take_a=["C49.VID1"],
          q=[r"Find a few numbers that leave a remainder of $2$ when divided by $3$ and a remainder of $2$ when divided by $4$. Write an algebraic expression to describe all such numbers."],
          a=[r"Let $3a + 2 = x$ and $4b + 2 = x$",
             r"So, $3a = x - 2$ and $4b = x - 2$",
             r"$x - 2$ is multiple of $3$ and $4$.",
             r"Take LCM of $3$ and $4$, which is $12$",
             r"The, first number is $x - 2 = 12$ or $x = 14 = 12 \times 1 + 2$",
             r"Other such numbers are $12 \times 2 + 2 = 26$, $12 \times 3 + 2 = 38$, … or in general $12n + 2$."]),
        Q(old=("C54", "C55"), figure_it_out=True, label="Figure it Out (page 122), Q5", cov="FiO1.q5",
          q=[r"“I hold some pebbles, not too many,",
             r"When I group them in $3$’s, one stays with me.",
             r"Try pairing them up - it simply won’t do,",
             r"A stubborn odd pebble remains in my view.",
             r"Group them by $5$, yet one’s still around,",
             r"But grouping by seven, perfection is found.",
             r"More than one hundred would be far too bold,",
             r"Can you tell me the number of pebbles I hold?”"],
          a=[r"When group pebbles in $3$’s, remainder $= 1$.",
             r"Group them by $5$, again remainder $1$",
             r"But grouping by $7$, remainder ‘$0$’",
             r"Pebbles are less than $100$.",
             r"LCM of $3$, $2$, $5 = 30$",
             r"Remainder is $1$ so $p = 30k + 1$",
             r"Possible values are $31$, $61$, $91$",
             r"$91$ is divisible by $7$.",
             r"The number of pebbles is $91$."]),
        Q(old=("C56", "C57"), figure_it_out=True, label="Figure it Out (page 122), Q6", cov="FiO1.q6",
          q=[r"Tathagat has written several numbers that leave a remainder of $2$ when divided by $6$. He claims, “If you add any three such numbers, the sum will always be a multiple of $6$.” Is Tathagat’s claim true?"],
          a=[r"Let three numbers be $6a + 2$, $6b + 2$, $6c + 2$.",
             r"Add them and check for yourself.",
             r"Yes Tathagat’s claim is true."]),
        Q(old=("C58", "C59"), figure_it_out=True, label="Figure it Out (page 123), Q7", cov="FiO1.q7",
          q=[r"When divided by $7$, the number $661$ leaves a remainder of $3$, and $4779$ leaves a remainder of $5$. Without calculating, can you say what remainders the following expressions will leave when divided by $7$? Show the solution both algebraically and visually.",
             r"(i) $4779 + 661$  (ii) $4779 - 661$"],
          a=[r"Algebraically",
             r"(i) $4779 = 7p + 5$",
             r"$661 = 7q + 3$",
             r"$4779 + 661 = 7p + 7q + 8$",
             r"$= 7(p + q + 1) + 1$",
             r"So remainder is $1$",
             r"(ii) $4779 - 661 = 7p + 5 - 7q - 3$",
             r"$= 7(p - q) + 2$",
             r"So remainder is $2$.",
             r"For visual method refer P. $120$ of the textbook."]),
        Q(old=("C60", "C61"), figure_it_out=True, label="Figure it Out (page 123), Q8", cov="FiO1.q8",
          q=[r"Find a number that leaves a remainder of $2$ when divided by $3$, a remainder of $3$ when divided by $4$, and a remainder of $4$ when divided by $5$. What is the smallest such number? Can you give a simple explanation of why it is the smallest?"],
          a=[r"Given each remainder is $1$ less than its divisor.",
             r"So the number must be one less from LCM of $3$, $4$, $5$.",
             r"LCM of $3$, $4$, $5 = 3 \times 4 \times 5 = 60$",
             r"So smallest number is $60 - 1 = 59$, since $60$ is the smallest value of multiples of $3$, $4$ and $5$."]),
    ],
}
