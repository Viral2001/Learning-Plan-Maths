# -*- coding: utf-8 -*-
"""Class 8, Chapter 5, Number Play: section 5.2 (Checking Divisibility Quickly)."""
import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout"); from engine import L, Q, W

# ------------------------------------------------------------------ lines used in more than one place
REVISIT = r"Earlier, you have learnt shortcuts to check whether a given number, written in the Indian number system is divisible by $2$, $4$, $5$, $8$, and $10$."
NINE_ZERO = [
    r"Yes, if each digit is either $0$ or $9$, then each term in its expanded form will be $9 \times \square$ or $0 \times \square$ (the ‘$\square$’ denotes a place value). This means each term will be a multiple of $9$, for example,",
    r"$99009 = 9 \times 10000 + 9 \times 1000 + 0 \times 100 + 0 \times 10 + 9 \times 1$.",
]
TENS = r"You will notice that for any multiple of $10$, the remainder is the same as the number of tens."
HUNDREDS = r"The remainder is the same as the number of hundreds for any multiple of $100$."
R427 = r"We see that $427$ has $4$ hundreds; thus, its corresponding remainder (upon division by $9$) would be $4$. $427$ has $2$ tens, and its corresponding remainder would be $2$. We have $7$ units also remaining. Adding all the remainders, we get $4 + 2 + 7 = 13$. We can make one more group of $9$ with $13$, leaving a remainder of $4$. Therefore, $427 \div 9$ gives a remainder of $4$."
BIGGER = [
    r"You can see that this is true for any place value:",
    r"$1 = 0 + 1$",
    r"$10 = 9 + 1$",
    r"$100 = 99 + 1$",
    r"$1000 = 999 + 1$",
    r"$10000 = 9999 + 1$, and so on. Each digit thus denotes the remainder when the corresponding place value is divided by $9$.",
]
DIGIT_RULE = r"A number is divisible by $9$ if and only if the sum of its digits is divisible by $9$."
REPEAT_RULE = r"Also, we can add the digits of a number repeatedly till a single digit is obtained. This single digit is the remainder when the number is divided by $9$."
LEARNT = r"We learnt shortcuts to check divisibility by $3$, $9$ and $11$, and why they work."
THREE_RULE = r"The shortcut to find the divisibility by $3$ is similar to the method for $9$. A number is divisible by $3$ if the sum of its digits is divisible by $3$."

ALTERNATES = r"This alternating pattern of one more than $11$ and one less than $11$ continues for higher place values."
SINCE_400 = r"Since $400$ contains $4$ hundreds, $400$ is $4$ more than a multiple of $11$ $(396 + 4)$. Since $60$ contains $6$ tens, $60$ is $6$ less than a multiple of $11$ $(66 - 6)$. Since $2$ contains $2$ units, $2$ is $2$ more than a multiple of $11$, i.e., $2 = (0 + 2)$."
STEPS_11 = [
    r"We saw that the place values alternate as $1$ more and $1$ less than a multiple of $11$. Using this observation,",
    r"Steps | Purpose | Example for the Number $320185$",
    r"$1$. Add the digits of place values which are $1$ more (than a multiple of $11$), i.e., place values corresponding to $1$, $100$, $10000$, and so on.",
    r"Purpose: To know how much in excess we are with respect to a multiple of $11$ for these place values.",
    r"Example: $2 \times 10{,}000$, $1 \times 100$, $5 \times 1$. Total excess, $2 + 1 + 5 = 8$.",
    r"$2$. Add the digits of place values which are $1$ less (than a multiple of $11$), i.e., place values corresponding to $10$, $1000$, $100000$, and so on.",
    r"Purpose: To know how short we are with respect to a multiple of $11$ for these place values.",
    r"Example: $3 \times 1{,}00{,}000$, $0 \times 1000$, $8 \times 10$. Total short, $3 + 0 + 8 = 11$.",
    r"$3$. Compute the difference between these two sums, i.e., (number in excess) $-$ (number short).",
    r"Purpose: To know the remainder obtained when divided by $11$.",
    r"Example: $8 - 11 = -3$. ($3$ short of a multiple of $11$)",
]
DIFFERENCE = r"The difference between these two sums $8 - 11 = -3$, indicating that the number $3{,}28{,}105$ is $3$ short of or $8$ more than a multiple of $11$."
PROCEDURE = [
    r"Look at the following procedure -",
    r"Steps to follow | Example for the number $328105$",
    r"$1$. Place alternating ‘$+$’ and ‘$-$’ signs before every digit starting from the unit’s digit. | $-3 + 2 - 8 + 1 - 0 + 5$",
    r"$2$. Evaluate the expression. | $-3 + 2 - 8 + 1 - 0 + 5 = -3$",
    r"$3$. The result denotes the remainder obtained when the number is divided by $11$. | $328105$ is $3$ less than or $8$ more than a multiple of $11$",
]

NOT_BY_4_AND_6 = [
    r"Determining divisibility by $24$ by checking divisibility by $4$ and by $6$ does not work. For example, the number $12$ is divisible by both $4$ and $6$, but not by $24$.",
    r"To check for the divisibility by $24$, we can instead check for the divisibility by $3$ and divisibility by $8$.",
]
OTHER_SHORTCUTS = r"There are such shortcuts to check divisibility by every number until $100$, and for some numbers beyond $100$. You may try to understand how these work after learning certain concepts in higher grades."

ROOT_DEF = r"Take a number. Add its digits repeatedly till you get a single-digit number. This single-digit number is called the digital root of the number."
ROOT_NINES = r"We saw that the digital root of multiples of $9$ is always $9$."

# the table of the divisibility question, as NCERT's answer pages print it
TABLE = (r"$\begin{array}{|l|c|c|c|c|c|c|c|c|c|} \hline \text{Number} & 2 & 3 & 4 & 5 & 6 & 8 & 9 & 10 & 11 \\ \hline "
         + r" \\ \hline ".join(
             str(n) + " & " + " & ".join(r"\text{%s}" % ("Yes" if n % d == 0 else "No") for d in (2, 3, 4, 5, 6, 8, 9, 10, 11))
             for n in (128, 990, 1586, 275, 6686, 639210, 429714, 2856, 3060, 406839))
         + r" \\ \hline \end{array}$")

CONTENT = {
    # ====================================================================================== 10, 5, 2, 4, 8
    "M2.S16.T16": [
        L("C68", [
            r"5.2 Checking Divisibility Quickly",
            REVISIT + r" Let us revisit them.",
            r"Divisibility by $10$, $5$, and $2$: If the units digit of a number is ‘$0$’, then it is divisible by $10$. Let us understand why this works through algebra.",
            r"We can write the general form of a number in the Indian system using a set of letter-numbers. For example, a $5$-digit number can be expressed as, $edcba$ denoting $e \times 10000 + d \times 1000 + c \times 100 + b \times 10 + a$. The letter-numbers $e$, $d$, $c$, $b$, and $a$ denote each digit of a $5$-digit number.",
            r"Any number can be written in general as $\ldots dcba$, where the letter-numbers $a$, $b$, $c$ and $d$ represent the units, tens, hundreds and thousands digit, respectively, and so on. As a sum of place values, this number is -",
            r"$\ldots + 1000d + 100c + 10b + a$.",
            r"(For example, in the number $4075$, $d = 4$, $c = 0$, $b = 7$, and $a = 5$.)",
        ]),
        L("C69", [
            r"We know that each place value, with the exception of the units place, is a multiple of $10$. So, $10b$, $100c$, … all will be multiples of $10$. Hence, the number will be divisible by $10$ if and only if the units digit $a$ is $0$.",
        ]),
        L("C70", [
            REVISIT,
            r"Let us now examine shortcuts to check divisibility by some other numbers and explain why they work!",
        ]),
    ],

    "M2.S17.T17": [
        W(old=("C71", "C72"), label="Divisibility shortcuts for 5, 2, 4 and 8", cov="5.2.explain_4_8", take_a=["C70.VID1"],
          q=[r"Similarly, explain using algebra why the divisibility shortcuts for $5$, $2$, $4$, and $8$ work."],
          steps=[
              r"Write the number as a sum of place values: $\ldots + 1000d + 100c + 10b + a$.",
              r"$10b$, $100c$, $1000d$, … are multiples of $10$, so they are multiples of both $5$ and $2$. So the number is divisible by $5$ when $a$ is $0$ or $5$, and by $2$ when $a$ is $0$, $2$, $4$, $6$ or $8$.",
              r"$100 = 4 \times 25$, so $100c$, $1000d$, … are multiples of $4$. So the number is divisible by $4$ when $10b + a$, the number formed by its last two digits, is divisible by $4$.",
              r"$1000 = 8 \times 125$, so $1000d$ and all higher place values are multiples of $8$. So the number is divisible by $8$ when $100c + 10b + a$, the number formed by its last three digits, is divisible by $8$.",
          ],
          answer=r"All the higher place values are multiples of the divisor, so only the units digit decides for $5$ and $2$, the last two digits decide for $4$, and the last three digits decide for $8$."),
    ],

    # ====================================================================================== 9
    "M2.S18.T18": [
        L("C73", [
            r"A Shortcut for Divisibility by $9$",
        ] + NINE_ZERO + [
            r"But this shortcut alone cannot identify all the multiples of $9$. Unlike the numbers $2$, $5$, and $10$, we cannot identify the multiples of $9$ by just looking at the unit’s digit. $99$ and $109$ are two numbers with $9$ as the units digit; but $99$ is divisible by $9$, while $109$ is not.",
        ]),
        L("C74", [TENS, HUNDREDS, R427] + BIGGER + [
            r"For example, to find the remainder of $7309$ when divided by $9$, we can just add all the digits - $7 + 3 + 0 + 9$ - to get $19$. This can be seen as follows:",
            r"[[fig:blocks_7309]]",
            r"$7 \times 1000 + 3 \times 100 + 0 \times 10 + 9 \times 1$",
            r"$= 7 \times (999 + 1) + 3 \times (99 + 1) + 0 \times (9 + 1) + 9 \times (0+1)$",
            r"$= (7 \times 999 + 3 \times 99 + 0 \times 9 + 9 \times 0) + (7 \times 1 + 3 \times 1 + 0 \times 1 + 9 \times 1)$",
            r"$= (7 \times 999 + 3 \times 99 + 0 \times 9 + 9 \times 0) + (7 + 3 + 0 + 9)$.",
            r"$(7 \times 999 + 3 \times 99 + 0 \times 9 + 9 \times 0)$: This is a multiple of $9$",
            r"$(7 + 3 + 0 + 9)$: So, we need to just consider this part",
            r"This means that the number $7309$ is $19$ more than some multiple of $9$. The digits $1$ and $9$ can further be added to get $1 + 9 = 10$. Now, we can say that $7309$ is $10$ more than a multiple of $9$. And repeating this step for the number $10$, we get the remainder to be $1 + 0 = 1$, meaning $7309$ is $1$ more than a multiple of $9$. Therefore, $7309 \div 9$ gives a remainder of $1$.",
        ]),
        L("C75", [
            DIGIT_RULE + " " + REPEAT_RULE,
            r"Learning maths is not just about knowing some shortcuts and following procedures but about understanding ‘why’ something works.",
        ]),
        L("C77", [
            DIGIT_RULE,
            LEARNT,
        ]),
    ],

    "M2.S19.T19": [
        Q(old=None, label="Divisibility by 9: 999, 909, 900, 90, 990", cov="5.2.nine_which",
          q=[r"Can you say, without actually calculating, which of these numbers are divisible by $9$: $999$, $909$, $900$, $90$, $990$?"],
          a=[r"All of them."]),
        Q(old=None, label="Divisibility by 9: numbers made of 0s and 9s", cov="5.2.nine_zero_nine",
          q=[r"Can we say that any number made up of only the digits ‘$0$’ and ‘$9$’, in any order, will always be divisible by $9$?"],
          a=NINE_ZERO),
        Q(old=None, label="Divisibility by 9: remainders of multiples of 10", cov="5.2.nine_tens",
          q=[r"Is $10$ divisible by $9$? If not, what is the remainder?",
             r"Check the divisibility of other multiples of $10$ ($10$, $20$, $30$, …) by $9$."],
          a=[TENS]),
        Q(old=None, label="Divisibility by 9: remainders of multiples of 100", cov="5.2.nine_hundreds",
          q=[r"Similarly, look at the remainder when the multiples of $100$ ($100$, $200$, $300$, … ) are divided by $9$. What do you notice?"],
          a=[HUNDREDS]),
        Q(old=("C78", "C79"), label="Divisibility by 9: the remainder of 427", cov="5.2.nine_427",
          q=[r"Using this observation, find the remainder when $427$ is divided by $9$."],
          a=[R427], afig="blocks_427"),
        Q(old=None, label="Divisibility by 9: bigger numbers", cov="5.2.nine_bigger",
          q=[r"Will this work with bigger numbers?"],
          a=BIGGER),
        W(old=("C80", "C81"), label="Divisibility by 9: which statements are correct", cov="5.2.nine_statements",
          q=[r"Look at each of the following statements. Which are correct and why?",
             r"(i) If a number is divisible by $9$, then the sum of its digits is divisible by $9$.",
             r"(ii) If the sum of the digits of a number is divisible by $9$, then the number is divisible by $9$.",
             r"(iii) If a number is not divisible by $9$, then the sum of its digits is not divisible by $9$.",
             r"(iv) If the sum of the digits of a number is not divisible by $9$, then the number is not divisible by $9$."],
          steps=[
              r"A number and the sum of its digits leave the same remainder when divided by $9$.",
              r"So if one of them is divisible by $9$, the other is too. This makes (i) and (ii) correct. For example, $4581 = 9 \times 509$ and its digit sum is $18$.",
              r"And if one of them is not divisible by $9$, neither is the other. This makes (iii) and (iv) correct. For example, $7309$ and its digit sum $19$ both leave a remainder of $1$.",
          ],
          answer=r"All four statements are correct."),
    ],

    "M2.S20.T20": [
        Q(old=("C82", "C83"), figure_it_out=True, label="Figure it Out (page 126), Q1", cov="FiO2.q1", take_a=["C77.VID1"],
          q=[r"Find, without dividing, whether the following numbers are divisible by $9$.",
             r"(i) $123$  (ii) $405$  (iii) $8888$  (iv) $93547$  (v) $358095$"],
          a=[r"Only the number in (ii) is divisible by $9$."]),
        Q(old=("C84", "C85"), figure_it_out=True, label="Figure it Out (page 126), Q2", cov="FiO2.q2",
          q=[r"Find the smallest multiple of $9$ with no odd digits."],
          a=[r"Even digits are $2$, $4$, $6$, $8$.",
             r"Since sum is $9$ which is odd and cannot be formed by adding even numbers. We have smallest possible sum of digits is $18$.",
             r"Try forming numbers with digits $2$, $4$, $6$, $8$ to get the sum $18$.",
             r"The combination of even digits that sum is $18$ is $(2, 8, 8)$.",
             r"Arranging these digits $288$ is the smallest number that is divisible by $9$, with no odd digits."]),
        Q(old=("C86", "C87"), figure_it_out=True, label="Figure it Out (page 126), Q3", cov="FiO2.q3",
          q=[r"Find the multiple of $9$ that is closest to the number $6000$."],
          a=[r"$6003$."]),
        Q(old=("C88", "C89"), figure_it_out=True, label="Figure it Out (page 126), Q4", cov="FiO2.q4",
          q=[r"How many multiples of $9$ are there between the numbers $4300$ and $4400$?"],
          a=[r"$11$"]),
    ],

    # ====================================================================================== 3
    "N1": [
        L("C76", [
            r"A Shortcut for Divisibility by $3$",
            r"We know that all the multiples of $9$ are also multiples of $3$. That is, if a number is divisible by $9$, it will also be divisible by $3$. However, there are other multiples of $3$ that are not multiples of $9$ for example - $15$, $33$, and $87$.",
            THREE_RULE,
        ]),
    ],

    "N2": [
        W(old=None, label="Divisibility by 3: why the method works", cov="5.2.three_explain",
          q=[THREE_RULE + r" Explore the remainders when powers of $10$ are divided by $3$. Explain why this method works."],
          steps=[
              r"$10 = 9 + 1$, $100 = 99 + 1$, $1000 = 999 + 1$, and $9$, $99$, $999$ are multiples of $3$. So every power of $10$ leaves a remainder of $1$ when divided by $3$.",
              r"So $\ldots + 100c + 10b + a = (\ldots + 99c + 9b) + (\ldots + c + b + a)$.",
              r"The first bracket is a multiple of $3$. So the number and the sum of its digits leave the same remainder when divided by $3$.",
          ],
          answer=r"Every power of $10$ leaves a remainder of $1$ when divided by $3$, so a number is divisible by $3$ exactly when the sum of its digits is divisible by $3$."),
    ],

    # ====================================================================================== 11
    "M2.S21.T21": [
        L("C94", [
            r"A Shortcut for Divisibility by $11$",
            r"Interestingly, the shortcut for $11$ is also based on checking the remainders with place value. Let us see how.",
            r"Units place $(1)$: $11 \times 0 = 0$, $1 = 11 \times 0 + 1$. $1$ is one more than a multiple of $11$.",
            r"Tens place $(10)$: $11 \times 1 = 11$, $10 = 11 \times 1 - 1$. $10$ is one less than a multiple of $11$.",
            r"Hundreds place $(100)$: $11 \times 9 = 99$, $100 = 11 \times 9 + 1$. $100$ is one more than a multiple of $11$.",
            r"Thousands place $(1000)$: $11 \times 91 = 1001$, $1000 = 11 \times 91 - 1$. $1000$ is one less than a multiple of $11$.",
            ALTERNATES,
            SINCE_400,
        ]),
        L("C95", STEPS_11 + [DIFFERENCE]),
        L("C96", PROCEDURE),
        L("C97", [
            ALTERNATES,
            LEARNT,
        ]),
    ],

    "M2.S22.T22": [
        W(old=("C98", "C99"), label="Divisibility by 11: is 462 divisible by 11", cov="5.2.eleven_462",
          q=[SINCE_400,
             r"Using these observations, can you tell whether the number $462$ is divisible by $11$?"],
          steps=[
              r"$400$ is $4$ more than a multiple of $11$, $60$ is $6$ less than a multiple of $11$, and $2$ is $2$ more than a multiple of $11$.",
              r"In all, $462$ is $4 - 6 + 2 = 0$ more than a multiple of $11$.",
              r"Check: $462 = 11 \times 42$.",
          ],
          answer=r"Yes, $462$ is divisible by $11$."),
        Q(old=None, label="Divisibility by 11: a general method", cov="5.2.eleven_method",
          q=[r"What could be a general method or shortcut to check divisibility by $11$?"],
          a=STEPS_11),
        Q(old=None, label="Divisibility by 11: when the difference is a multiple of 11", cov="5.2.eleven_zero",
          q=[r"If this difference is $11$ or a multiple of $11$, what does that say about the remainder obtained when the number is divisible by $11$?"],
          a=[r"Zero"]),
        Q(old=("C100", "C101"), label="Divisibility by 11: test six numbers", cov="5.2.eleven_test", take_a=["C97.VID1"],
          q=[r"Using this shortcut, find out whether the following numbers are divisible by $11$. Further, find the remainder if the number is not divisible by $11$.",
             r"(i) $158$  (ii) $841$  (iii) $481$  (iv) $5529$  (v) $90904$  (vi) $857076$"],
          a=[r"(i) $4$  (ii) $5$  (iii) $8$  (iv) $7$  (v) Divisible by $11$  (vi) Divisible by $11$"]),
        W(old=None, label="Divisibility by 11: compare the two methods", cov="5.2.eleven_compare",
          q=PROCEDURE + [r"Is this method similar to or different from the method we saw just before?"],
          steps=[
              r"Before, we added the digits in the places that are $1$ more than a multiple of $11$, added the digits in the places that are $1$ less, and took the second sum away from the first.",
              r"Alternating signs from the units digit put ‘$+$’ before exactly the digits of the first sum and ‘$-$’ before exactly the digits of the second sum.",
              r"For $328105$: $-3 + 2 - 8 + 1 - 0 + 5 = (5 + 1 + 2) - (0 + 8 + 3) = 8 - 11 = -3$.",
          ],
          answer=r"It is similar: it is the same method, written as a single expression."),
        Q(old=None, label="Divisibility table", cov="5.2.table", take_a=["C106.VID1", "C106.IMG2"], qfig="table_blank",
          q=[r"Fill in the following table. Find a quick way to do this?"],
          a=[r"Divisible by", TABLE]),
    ],

    # ====================================================================================== 6, 24
    "M2.S24.T24": [
        L("C104", [
            r"More on Divisibility Shortcuts",
            r"Divisibility Shortcuts for Other Numbers",
            r"In general, if $A$ is divisible by $k$ and $A$ is also divisible by $m$, then $A$ is divisible by the LCM of $k$ and $m$.",
        ]),
        L("C105", NOT_BY_4_AND_6),
        L("C106", [
            r"If $a$ is divisible by $b$ and is also divisible by $c$, then $a$ is divisible by the LCM of $b$ and $c$.",
            OTHER_SHORTCUTS,
        ]),
    ],

    "M2.S25.T25": [
        W(old=None, label="Divisibility by 6: how to find out", cov="5.2.six_how",
          q=[r"How can we find out if a number is divisible by $6$?"],
          steps=[
              r"$6 = 2 \times 3$, and $2$ and $3$ have no common factor other than $1$.",
              r"So a number is divisible by $6$ when it is divisible by both $2$ and $3$.",
          ],
          answer=r"Check that its units digit is even and that the sum of its digits is divisible by $3$."),
        W(old=("C107", "C108"), label="Divisibility by 6: check using 2 and 3", cov="5.2.six",
          q=[r"Will checking its divisibility by its factors $2$ and $3$ work? Use the shortcuts for $2$ and $3$ on these numbers and divide each number by $6$ to verify - $38$, $225$, $186$, $64$."],
          steps=[
              r"$38$ is divisible by $2$, but $3 + 8 = 11$ is not divisible by $3$. Dividing, $38 = 6 \times 6 + 2$.",
              r"$225$ has digit sum $9$, so it is divisible by $3$, but it is not divisible by $2$. Dividing, $225 = 6 \times 37 + 3$.",
              r"$186$ is divisible by $2$, and $1 + 8 + 6 = 15$ is divisible by $3$. Dividing, $186 = 6 \times 31$.",
              r"$64$ is divisible by $2$, but $6 + 4 = 10$ is not divisible by $3$. Dividing, $64 = 6 \times 10 + 4$.",
          ],
          answer=r"Yes, checking divisibility by $2$ and $3$ works. Of these numbers, only $186$ is divisible by $6$."),
        Q(old=None, label="Divisibility by 24: do 4 and 6 work", cov="5.2.twentyfour_check",
          q=[r"How about checking divisibility by $24$? Will checking the divisibility by its factors, $4$ and $6$, work? Why or why not?"],
          a=NOT_BY_4_AND_6),
        W(old=("C109", "C110"), label="Divisibility by 24: explain with prime factorisation", cov="5.2.twentyfour",
          q=[r"Explain using prime factorisation why checking divisibility by $3$ and $8$ works for checking divisibility by $24$, but checking divisibility by $4$ and $6$ is not sufficient for checking divisibility by $24$."],
          steps=[
              r"$24 = 2 \times 2 \times 2 \times 3$.",
              r"$8 = 2 \times 2 \times 2$ and $3$ have no common prime factor. So a number divisible by both has $2 \times 2 \times 2 \times 3$ in its prime factorisation.",
              r"$4 = 2 \times 2$ and $6 = 2 \times 3$ share the prime factor $2$. So being divisible by both only makes sure of $2 \times 2 \times 3 = 12$.",
              r"For example, $12 = 2 \times 2 \times 3$ is divisible by $4$ and by $6$, but not by $24$.",
          ],
          answer=r"The LCM of $3$ and $8$ is $24$, but the LCM of $4$ and $6$ is only $12$."),
    ],

    # ====================================================================================== digital roots
    "M2.S27.T27": [
        L("C117", [
            r"Digital Roots",
            ROOT_DEF + r" For example, the digital root of the number $489710$ will be",
            r"$2 \; (4 + 8 + 9 + 7 + 1 + 0 = 29, \; 2 + 9 = 11, \; 1 + 1 = 2)$.",
        ]),
        L("C118", [REPEAT_RULE]),
        L("C119", [ROOT_NINES]),
        L("C120", [
            r"Aryabhata II’s (c. $950$ CE) work Mahāsiddhānta, mentions the method of computing the digital root of a number by repeatedly adding the digits till a single-digit number is obtained. This method is known to have been used to perform checks on calculations of arithmetic operations.",
        ]),
        L("C121", [
            ROOT_DEF,
            ROOT_NINES,
        ]),
    ],

    "M2.S28.T28": [
        Q(old=None, label="Digital Roots: the property of a digital root", cov="5.2.dr_property",
          q=[r"What property do you think this digital root will have? Recall that we did this while finding the divisibility shortcut for $9$."],
          a=[r"If a number is divided by $9$ then the digital root of the dividend is the remainder. If the number is exactly divisible by $9$ then its digital root will be $9$."]),
        Q(old=("C122", "C123"), label="Digital Roots: numbers between 600 and 700", cov="5.2.dr_range",
          q=[r"Between the numbers $600$ and $700$, which numbers have the digital root: (i) $5$, (ii) $7$, (iii) $3$?"],
          a=[r"(i) Digital root $5$, from $600$ to $700$ are (Sum of digits are $5(1 + 4$ or $2 + 3)$) $608$, $617$, $626$, $635$, $644$, $653$, $662$, $671$, $680$, $689$, $698$.",
             r"(ii) Digital root $7$, Sum of digits are $7$, $16$ $(0 + 7, 1 + 6)$ $601$, $610$, $619$, $628$, $637$, $646$, $655$, $664$, $673$, $682$, $691$",
             r"(iii) Digital root $3$, sum of digits ($3$ means $12$, $21$) $606$, $615$, $624$, $633$, $642$, $651$, $660$, $669$, $678$, $687$, $696$"]),
        W(old=None, label="Digital Roots: 12 consecutive numbers", cov="5.2.dr_twelve",
          q=[r"Write the digital roots of any $12$ consecutive numbers. What do you observe?"],
          steps=[
              r"Take the numbers from $25$ to $36$.",
              r"Their digital roots are $7$, $8$, $9$, $1$, $2$, $3$, $4$, $5$, $6$, $7$, $8$, $9$.",
          ],
          answer=r"Sample answer: The digital roots go up by $1$ each time, and after $9$ they start again from $1$. So they repeat after every $9$ numbers."),
        Q(old=None, label="Digital Roots: consecutive multiples of 3, 4 and 6", cov="5.2.dr_multiples",
          q=[ROOT_NINES,
             r"Now, find the digital roots of some consecutive multiples of (i) $3$, (ii) $4$, and (iii) $6$."],
          a=[r"(i) Digital roots $\rightarrow$ $3$, $6$, $9$; $3$, $6$, $9$; ……",
             r"(ii) Digital roots $\rightarrow$ $4$, $8$, $3$, $7$, $2$, $6$, $1$, $5$, $9$; $4$, $8$, $3$; ……",
             r"(iii) Digital roots $\rightarrow$ $6$, $3$, $9$; $6$, $3$, $9$; ……"]),
        W(old=None, label="Digital Roots: 1 more than a multiple of 6", cov="5.2.dr_one_more_than_6",
          q=[r"What are the digital roots of numbers that are $1$ more than a multiple of $6$? What do you notice?",
             r"Try to explain the patterns noticed."],
          steps=[
              r"Numbers that are $1$ more than a multiple of $6$ are $1$, $7$, $13$, $19$, $25$, $31$, $37$, …",
              r"Their digital roots are $1$, $7$, $4$, $1$, $7$, $4$, $1$, …",
              r"Each time we add $6$. Adding $6$ is adding $9$ and taking away $3$, and adding $9$ does not change the digital root. So the root goes $1$, $7$, $4$ and back to $1$.",
          ],
          answer=r"The digital roots are $1$, $7$ and $4$, repeating again and again."),
        Q(old=("C124", "C125"), label="Digital Roots: the riddle", cov="5.2.dr_riddle",
          q=[r"I’m made of digits, each tiniest and odd,",
             r"No shared ground with root #$1$ - how odd!",
             r"My digits count, their sum, my root -",
             r"All point to one bold number’s pursuit -",
             r"The largest odd single-digit I proudly claim.",
             r"What’s my number? What’s my name?"],
          a=[r"$11{,}11{,}11{,}111$",
             r"Eleven crore eleven lakh eleven thousand one hudred eleven."]),
    ],

    "M2.S29.T29": [
        Q(old=("C126", "C127"), figure_it_out=True, label="Figure it Out (page 131), Q1", cov="FiO3.q1", take_a=["C121.VID1"],
          q=[r"The digital root of an $8$-digit number is $5$. What will be the digital root of $10$ more than that number?"],
          a=[r"Digital root is $5 + 1 = 6$",
             r"One such number is $40000001$",
             r"Try for more numbers."]),
        Q(old=("C128", "C129"), figure_it_out=True, label="Figure it Out (page 131), Q2", cov="FiO3.q2",
          q=[r"Write any number. Generate a sequence of numbers by repeatedly adding $11$. What would be the digital roots of this sequence of numbers? Share your observations."],
          a=[r"Let the number be $10$.",
             r"The sequence of numbers obtained by repeatedly adding $11$ are $10$, $21$, $32$, $43$, $54$, … .",
             r"The digital roots of this sequence are",
             r"$10 \rightarrow 1 + 0 = 1$",
             r"$21 \rightarrow 2 + 1 = 3$",
             r"$32 \rightarrow 3 + 2 = 5$",
             r"$43 \rightarrow 4 + 3 = 7$",
             r"$54 \rightarrow 5 + 4 = 9$",
             r"$65 \rightarrow 2$",
             r"$76 \rightarrow 4$",
             r"$87 \rightarrow 6$",
             r"$98 \rightarrow 8$",
             r"$109 \rightarrow 1$",
             r"$120 \rightarrow 3$",
             r"$\vdots$"]),
        Q(old=("C130", "C131"), figure_it_out=True, label="Figure it Out (page 131), Q3", cov="FiO3.q3",
          q=[r"What will be the digital root of the number $9a + 36b + 13$?"],
          a=[r"$9a + 36b + 13 = 9a + 36b + 9 + 4$",
             r"$= 9(a + 4b + 1) + 4$",
             r"$9(a + 4b + 1)$ is a multiple of $9$.",
             r"The digital root of any multiple of $9$ is always $9$.",
             r"So, Digital root of $9(a + 4b + 1) + 4$ will be $9 + 4 = 13 \rightarrow 4$"]),
        Q(old=("C132", "C133"), figure_it_out=True, label="Figure it Out (page 131), Q4", cov="FiO3.q4",
          q=[r"Make conjectures by examining if there are any patterns or relations between",
             r"(i) the parity of a number and its digital root.",
             r"(ii) the digital root of a number and the remainder obtained when the number is divided by $3$ or $9$."],
          a=[r"(i) There is no consistent pattern between the parity of a number and its digital root.",
             r"(ii) (a) If the digital root of a number is $1$, $4$, $7$, then the remainder obtained after dividing the number by $3$ will be $1$.",
             r"If the digital root of a number is $2$, $5$, $8$, then the remainder obtained after dividing the number by $3$ will be $2$.",
             r"If the digital root of a number is $3$, $6$, $9$, then the remainder obtained after dividing the number by $3$ will be $0$.",
             r"(b) When the digital root of a number is $9$, then the remainder obtained after division by $9$ is $0$ and if the digital root is less than $9$, then the remainder obtained after division by $9$ is same as the digital root of that number."]),
    ],
}
