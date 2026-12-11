# -*- coding: utf-8 -*-
# Modules M4 and M5: the other side of powers (2.3) and powers of 10 (2.4).
import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout")
from engine import L, Q, W

CONTENT = {}

DIVIDE_FORM = r"In a generalised form, $n^a \div n^b = n^{a-b}$, where $n \neq 0$ and $a$ and $b$ are counting numbers and $a > b$."

ZERO_POWER = [
    r"Let us define $2^0$ in a way that the generalised form above holds true.",
    r"$2^0 = 2^{4-4} = 2^4 \div 2^4 = \frac{2 \times 2 \times 2 \times 2}{2 \times 2 \times 2 \times 2} = 1$.",
    r"In fact for any letter number $a$",
    r"$2^0 = 2^{a-a} = 2^a \div 2^a = 1$.",
    r"In general,",
    r"$x^a \div x^a = x^{a-a} = x^0$, and so",
    r"$1 = x^0$,",
    r"where $x \neq 0$ and $a$ is a counting number.",
]

TEN_CUBE = [
    r"We can write,",
    r"$\frac{1}{10^{-3}} = \frac{1}{1/10^3} = 1 \div \frac{1}{10^3} = 1 \times 10^3 = 10^3$.",
]

FORMS = [
    r"Consider the following general forms we have identified.",
    r"$n^a \times n^b = n^{a+b}$",
    r"$(n^a)^b = (n^b)^a = n^{a \times b}$",
    r"$n^a \div n^b = n^{a-b}$",
]

EXPANDED = [
    r"We have used numbers like $10$, $100$, $1000$, and so on when writing Indian numerals in an expanded form. For example,",
    r"$47561 = (4 \times 10000) + (7 \times 1000) + (5 \times 100) + (6 \times 10) + 1$.",
    r"This can be written using powers of $10$ as",
    r"$(4 \times 10^4) + (7 \times 10^3) + (5 \times 10^2) + (6 \times 10^1) + (1 \times 10^0)$.",
]

DECIMAL = [
    r"$561.903 = (5 \times 100) + (6 \times 10) + 1 + (9 \times \frac{1}{10}) + (0 \times \frac{1}{100}) + (3 \times \frac{1}{1000})$.",
    r"Writing it using powers of $10$, we have",
    r"$561.903 = (5 \times 10^2) + (6 \times 10^1) + (1 \times 10^0) + (9 \times 10^{-1}) + (0 \times 10^{-2}) + (3 \times 10^{-3})$.",
]

FACTS = [
    r"(i) The Sun is located $30{,}00{,}00{,}00{,}00{,}00{,}00{,}00{,}00{,}000$ m from the centre of our Milky Way galaxy.",
    r"(ii) The number of stars in our galaxy is $1{,}00{,}00{,}00{,}00{,}000$.",
    r"(iii) The mass of the Earth is $59{,}76{,}00{,}00{,}00{,}00{,}00{,}00{,}00{,}00{,}00{,}000$ kg.",
]

DISTANCES = [
    r"The distance between the Sun and Saturn is $14{,}33{,}50{,}00{,}00{,}000$ m $= 1.4335 \times 10^{12}$ m.",
    r"The distance between Saturn and Uranus is $14{,}39{,}00{,}00{,}00{,}000$ m $= 1.439 \times 10^{12}$ m. The distance between the Sun and Earth is $1{,}49{,}60{,}00{,}00{,}000$ m $= 1.496 \times 10^{11}$ m.",
]

STANDARD_FORM = r"The scientific notation for the number $308100000$ is $3.081 \times 10^8$. The standard form of the scientific notation of any number is $x \times 10^y$, where $x \geq 1$ and $x < 10$, and $y$ is an integer."

CONTENT["M4.S15.T15"] = [
    L("C70", [
        r"2.3 The Other Side of Powers",
        r"Imagine a line of length $16$ units. Erasing half of it would result in",
        r"$2^4 \div 2 = \frac{2 \times 2 \times 2 \times 2}{2} = 2 \times 2 \times 2 = 2^3 = 8$ units.",
        r"Erasing half one more time would result in,",
        r"$(2^4 \div 2) \div 2 = 2^4 \div 2^2 = \frac{2 \times 2 \times 2 \times 2}{2 \times 2} = 2 \times 2 = 2^2 = 4$ units.",
        r"Halving $16$ cm three times may be written as,",
        r"$2^4 \div 2^3 = \frac{2 \times 2 \times 2 \times 2}{2 \times 2 \times 2} = 2 = 2^1 = 2$ units.",
    ]),
    L("C71", [
        r"From this we can see that",
        r"$2^4 \div 2^3 = 2^{4-3} = 2^1$.",
        r"In a generalised form,",
        r"$n^a \div n^b = n^{a-b}$,",
        r"where $n \neq 0$ and $a$ and $b$ are counting numbers and $a > b$.",
    ]),
    L("C72", [
        r"Operations with exponents satisfy",
        r"$n^a \div n^b = n^{a-b}$ $(n \neq 0)$",
    ]),
]

CONTENT["M4.S16.T16"] = [
    Q(old=("C73", "C74"), label="Dividing powers: 2 to the 100 divided by 2 to the 25", cov="2.3.two100_two25",
      q=[r"What is $2^{100} \div 2^{25}$ in powers of $2$?"],
      a=[r"$2^{75}$"]),
    Q(label="Dividing powers: why n cannot be 0", cov="2.3.n_not_zero",
      q=[DIVIDE_FORM, r"Why can’t $n$ be $0$?"],
      a=[r"If $n = 0$, then we get $\frac{0}{0}$ which is not defined."]),
]

CONTENT["M4.S17.T17"] = [
    L("C77", ZERO_POWER),
    L("C78", [
        r"When Zero is in Power!",
        r"When a line of length $2^4$ units is halved $5$ times,",
        r"$2^4 \div 2^5 = \frac{2 \times 2 \times 2 \times 2}{2 \times 2 \times 2 \times 2 \times 2} = \frac{1}{2}$ units.",
        r"Using the generalised form, we get $2^4 \div 2^5 = 2^{(4-5)} = 2^{-1}$.",
        r"So, $2^{-1} = \frac{1}{2}$.",
        r"When a line of length $2^4$ units is halved $10$ times, we get $2^4 \div 2^{10} = 2^{(4-10)} = 2^{-6}$ units.",
        r"When expanded, $2^4 \div 2^{10} = \frac{2 \times 2 \times 2 \times 2}{2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2} = \frac{1}{2^6} = \frac{1}{64}$, which is also written as $2^{-6}$.",
    ]),
    L("C79", [r"Similarly, $10^{-3} = \frac{1}{10^3}$, $7^{-2} = \frac{1}{7^2}$, etc."] + TEN_CUBE + [
        r"Similarly, $7^2 = \frac{1}{7^{-2}}$ and $4^a = \frac{1}{4^{-a}}$.",
        r"In a generalised form,",
        r"$n^{-a} = \frac{1}{n^a}$ and $n^a = \frac{1}{n^{-a}}$, where $n \neq 0$.",
    ]),
    L("C80", [
        r"$n^a$ is $n \times n \times n \times n \times \ldots \times n$ ($n$ multiplied by itself $a$ times) and $n^{-a} = \frac{1}{n^a}$.",
    ]),
    L("C81", FORMS),
    L("C82", [
        r"Operations with exponents satisfy",
        r"$n^0 = 1$ $(n \neq 0)$",
        r"$n^{-a} = \frac{1}{n^a}$ and $n^a = \frac{1}{n^{-a}}$, where $n \neq 0$.",
    ]),
]

CONTENT["M4.S18.T18"] = [
    Q(label="Zero exponent: what is 2 to the power 0", cov="2.3.zero_exponent",
      q=[r"We have not covered the case when the exponent is $0$; for example, what is $2^0$?"],
      a=ZERO_POWER),
    Q(label="Negative exponents: 10 cubed as a reciprocal", cov="2.3.ten_cube_reciprocal",
      q=[r"Can we write $10^3 = \frac{1}{10^{-3}}$ ?"],
      a=TEN_CUBE),
    Q(label="Integer exponents: do the general forms still hold", cov="2.3.integer_exponents",
      q=FORMS + [r"We had required $a$ and $b$ to be counting numbers. Can $a$ and $b$ be any integers? Will the generalised forms still hold true?"],
      a=[r"Yes."]),
    Q(old=("C83", "C84"), label="Negative exponents: equivalent forms", cov="2.3.equiv_forms",
      q=[r"Write equivalent forms of the following.",
         r"(i) $2^{-4}$ (ii) $10^{-5}$ (iii) $(-7)^{-2}$",
         r"(iv) $(-5)^{-3}$ (v) $10^{-100}$"],
      a=[r"(i) $\frac{1}{2^4}$", r"(ii) $\frac{1}{10^5}$", r"(iii) $\frac{1}{(-7)^2}$", r"(iv) $\frac{1}{(-5)^3}$",
         r"(v) $\frac{1}{(10)^{100}}$"]),
    Q(old=("C85", "C86"), label="Negative exponents: simplify", cov="2.3.simplify",
      q=[r"Simplify and write the answers in exponential form.",
         r"(i) $2^{-4} \times 2^7$ (ii) $3^2 \times 3^{-5} \times 3^6$ (iii) $p^3 \times p^{-10}$",
         r"(iv) $2^4 \times (-4)^{-2}$ (v) $8^p \times 8^q$"],
      a=[r"(i) $2^3$", r"(ii) $3^3$", r"(iii) $p^{-7}$", r"(iv) $1$", r"(v) $8^{p+q}$"]),
]

CONTENT["M4.S20.T20"] = [
    L("C91", [
        r"Power Lines",
        r"Let us arrange the powers of $4$ along a line.",
        r"[[fig:power_line_four]]",
        r"[[keep:C91.IMG2]]",
    ]),
    L("C92", [
        r"Yes, since $4^7 \div 4^5 = 4^2$.",
        r"$n^a \div n^b = n^{a-b}$ $(n \neq 0)$",
    ]),
    L("C93", [
        r"Operations with exponents satisfy",
        r"$n^a \times n^b = n^{a+b}$",
        r"$(n^a)^b = (n^b)^a = n^{a \times b}$",
        r"$n^a \div n^b = n^{a-b}$ $(n \neq 0)$",
    ]),
]

CONTENT["M4.S21.T21"] = [
    Q(old=("C94", "C95"), label="Power Lines: is 16384 sixteen times 1024", cov="2.3.times_larger",
      q=[r"Can we say that $16384$ $(4^7)$ is $16$ $(4^2)$ times larger than $1{,}024$ $(4^5)$?"],
      a=[r"Yes, since $4^7 \div 4^5 = 4^2$."]),
    Q(label="Power Lines: how many times larger", cov="2.3.times_larger_negative",
      q=[r"How many times larger than $4^{-2}$ is $4^2$?"],
      a=[r"$4^4$ times"]),
    Q(old=("C96", "C97"), label="Power Lines: the power line of 7", cov="2.3.power_line7",
      q=[r"Use the power line for $7$ to answer the following questions.",
         r"$2{,}401 \times 49 =$",
         r"$49^3 =$",
         r"$343 \times 2{,}401 =$",
         r"$\frac{16{,}807}{49} =$",
         r"$\frac{7}{343} =$",
         r"$\frac{16{,}807}{8{,}23{,}543} =$",
         r"$1{,}17{,}649 \times \frac{1}{343} =$",
         r"$\frac{1}{343} \times \frac{1}{343} =$"],
      a=[r"$2{,}401 \times 49 = 7^6$",
         r"$49^3 = 7^6$",
         r"$343 \times 2{,}401 = 7^7$",
         r"$\frac{16{,}807}{49} = 7^3$",
         r"$\frac{7}{343} = 7^{-2}$",
         r"$\frac{16{,}807}{8{,}23{,}543} = 7^{-2}$",
         r"$1{,}17{,}649 \times \frac{1}{343} = 7^3$",
         r"$\frac{1}{343} \times \frac{1}{343} = 7^{-6}$"]),
]

CONTENT["M5.S22.T22"] = [
    L("C98", [r"2.4 Powers of $10$"] + EXPANDED + DECIMAL),
    L("C99", [r"Scientific Notation", r"Let’s look at some facts involving large numbers -"] + FACTS + [
        r"As the number of digits increases, it becomes difficult to read the numbers correctly. We may miscount the number of zeroes or place commas incorrectly. We will then read the wrong value. It is like getting ₹$5{,}000$ when you were supposed to get ₹$50{,}000$. The number of zeroes is more important than the initial digits in several cases.",
        r"Can we use the exponential notation to simplify and read these very large numbers correctly?",
        r"For example, the number $5900$ can be expressed as -",
        r"$5900 = 590 \times 10 = 590 \times 10^1$",
        r"$= 59 \times 100 = 59 \times 10^2$",
        r"$= 5.9 \times 1000 = 5.9 \times 10^3$",
        r"$= 0.59 \times 10000 = 0.59 \times 10^4$.",
        r"Any number can be written as the product of a number between $1$ and $10$ and a power of $10$. For example,",
        r"$5900 = 5.9 \times 10^3$, $20800 = 2.08 \times 10^4$, $80{,}00{,}000 = 8 \times 10^6$",
    ]),
    L("C100", [
        r"In scientific notation or scientific form (also called standard form), we write numbers as $x \times 10^y$, where $x \geq 1$ and $x < 10$ is the coefficient and $y$, the exponent, is any integer. Often, the exponent $y$ is more important than the coefficient $x$. When we write the $2$ crore population of Mumbai as $2 \times 10^7$, the $7$ is more important than the $2$. Indeed, if the $2$ is changed to $3$, the population increases by one-half, i.e., $2$ crore to $3$ crore, whereas if the $7$ is changed to $8$, the change in population is $10$ times, i.e., $2$ crores to $20$ crores. Therefore, the standard form explicitly mentions the exponent, which indicates the number of digits.",
        r"If we say that the population of Kohima is $1{,}42{,}395$, then it gives the impression that we are quite sure about this number up to the units place. When we use large numbers, in most cases, we are more concerned about how big a quantity or measure is, rather than the exact value. If we are only sure that the population is around $1$ lakh $42$ thousand, we can write it as $1.42 \times 10^5$. If we can only be certain that it is around $1$ lakh $40$ thousand, we write it as $1.4 \times 10^5$. The number of digits in the coefficient reflects how well we know the number. The most important part of any number written in scientific form is the exponent, and then the first digit of the coefficient. The digits following the coefficient are small corrections to the first digit.",
        r"“How old is this dinosaur’s skeleton?”",
        r"“It is $70$ million and $15$ years old…”",
        r"“…when I started working here, it was $70$ million years old.”",
        r"These values are rounded-off estimates, averages, or approximations; most of the time, they serve the purpose at hand.",
    ]),
    L("C101", DISTANCES),
    L("C102", [STANDARD_FORM]),
    L("C103", [
        r"Therefore, the standard form explicitly mentions the exponent, which indicates the number of digits.",
        r"The most important part of any number written in scientific form is the exponent, and then the first digit of the coefficient. The digits following the coefficient are small corrections to the first digit.",
    ]),
]

CONTENT["M5.S23.T23"] = [
    Q(old=("C104", "C105"), label="Powers of 10: expanded form", cov="2.4.write_three",
      q=EXPANDED + [r"Write these numbers in the same way: (i) $172$, (ii) $5642$, (iii) $6374$."],
      a=[r"(i) $172 = 1 \times 10^2 + 7 \times 10^1 + 2 \times 10^0$",
         r"(ii) $5642 = 5 \times 10^3 + 6 \times 10^2 + 4 \times 10^1 + 2 \times 10^0$",
         r"(iii) $6374 = 6 \times 10^3 + 3 \times 10^2 + 7 \times 10^1 + 4 \times 10^0$"]),
    Q(label="Powers of 10: a number with a decimal point", cov="2.4.decimal_expanded",
      q=[r"How can we write $561.903$?"],
      a=DECIMAL),
    W(old=("C106", "C107"), label="Scientific notation: the large-number facts", cov="2.4.write_facts",
      q=[r"Let’s look at some facts involving large numbers -"] + FACTS +
        [r"Write the large-number facts we read just before in this form."],
      steps=[r"The distance of the Sun is $3$ followed by $20$ zeroes, so it is $3 \times 10^{20}$ m.",
             r"The number of stars is $1$ followed by $11$ zeroes, so it is $1 \times 10^{11}$.",
             r"The mass of the Earth has $25$ digits. Moving the decimal point $24$ places gives $5.976$, so it is $5.976 \times 10^{24}$ kg."],
      answer=r"(i) $3 \times 10^{20}$ m (ii) $1 \times 10^{11}$ (iii) $5.976 \times 10^{24}$ kg"),
    Q(label="Standard form: the smallest of three distances", cov="2.4.smallest_distance",
      q=DISTANCES + [r"Can you say which of the three distances is the smallest?"],
      a=[r"Distance between Sun and Earth is the smallest."]),
    Q(old=("C108", "C109"), label="Standard form: mark the Earth on the number line", cov="2.4.distances",
      q=[r"The number line below shows the distance between the Sun and Saturn $(1.4335 \times 10^{12} \text{ m})$. On the number line below, mark the relative position of the Earth. The distance between the Sun and the Earth is $1.496 \times 10^{11}$ m."],
      a=[r"Sun, Earth, Saturn"]),
    Q(old=("C110", "C111"), label="Standard form: write four numbers", cov="2.4.standard_form",
      q=[r"Express the following numbers in standard form.",
         r"(i) $59{,}853$ (ii) $65{,}950$",
         r"(iii) $34{,}30{,}000$ (iv) $70{,}04{,}00{,}00{,}000$"],
      a=[r"(i) $5.9853 \times 10^4$", r"(ii) $6.595 \times 10^4$", r"(iii) $3.43 \times 10^6$", r"(iv) $7.004 \times 10^{10}$"]),
]
