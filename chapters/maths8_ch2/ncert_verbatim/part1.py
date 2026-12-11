# -*- coding: utf-8 -*-
# Modules M1 and M2: the paper folding (2.1) and exponential notation (2.2, first part).
import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout")
from engine import L, Q, W

CONTENT = {}

CONTENT["M1.S1.T1"] = [
    L("C1", [
        r"2.1 Experiencing the Power Play …",
        r"An Impossible Venture!",
        r"Take a sheet of paper, as large a sheet as you can find. Fold it once. Fold it again, and again.",
        r"Estu says “I heard that a sheet of paper can’t be folded more than $7$ times”.",
        r"Roxie replies “What if we use a thinner paper, like a newspaper or a tissue paper?”",
        r"“If you can fold a paper $46$ times, it will be so thick that it can reach the Moon!”",
        r"“What! That’s crazy! Just $46$ times!? You must have ignored several zeros after $46$.”",
        r"“Well, why don’t you find out yourselves.”",
    ]),
]

CONTENT["N1"] = [
    W(label="Folding paper: how many times can you fold it", cov="2.1.how_many_folds",
      q=[r"Take a sheet of paper, as large a sheet as you can find. Fold it once. Fold it again, and again.",
         r"How many times can you fold it over and over?",
         r"Try it with different types of paper and see what happens."],
      steps=[r"Fold a large sheet in half again and again, and count the folds.",
             r"Every fold doubles the number of layers. After $7$ folds there are $2^7 = 128$ layers, which is too thick to bend by hand.",
             r"A newspaper or a tissue paper is thinner, but its layers also double with every fold."],
      answer=r"Sample answer: Only about $6$ or $7$ times, even with thin paper such as a newspaper or a tissue paper."),
    Q(label="Folding paper: guess the thickness after 30 folds", cov="2.1.guess_30",
      q=[r"Say you can fold a sheet of paper as many times as you wish. What would its thickness be after $30$ folds? Make a guess."],
      a=[r"After $30$ folds, the thickness of the paper is about $10.7$ km, the typical height at which planes fly."]),
]

CONTENT["M1.S2.T2"] = [
    L("C2", [
        r"Let us find out how thick a sheet of paper will be after $46$ folds. Assume that the thickness of the sheet is $0.001$ cm.",
        r"The following table lists the thickness after each fold. Observe that the thickness doubles after each fold.",
        r"[[fig:fold_table]]",
        r"(We use the sign ‘$\approx$’ to indicate ‘approximately equal to’.)",
        r"After $10$ folds, the thickness is just above $1$ cm ($1.024$ cm).",
        r"After $17$ folds, the thickness is about $131$ cm (a little more than $4$ feet).",
    ]),
    L("C3", [
        r"Fold $18$: Thickness $\approx 262$ cm",
        r"Fold $19$: Thickness $\approx 524$ cm",
        r"Fold $20$: Thickness $\approx 10.4$ m",
        r"After $26$ folds, the thickness is approximately $670$ m. Burj Khalifa in Dubai, the tallest building in the world, is $830$ m tall.",
        r"Fold $27$: Thickness $\approx 1.3$ km",
        r"After $30$ folds, the thickness of the paper is about $10.7$ km, the typical height at which planes fly. The deepest point discovered in the oceans is the Mariana Trench, with a depth of $11$ km.",
    ]),
    L("C4", [
        r"It might be hard to digest the fact that after just $46$ folds, the thickness is more than $7{,}00{,}000$ km. This is the power of multiplicative growth, also called exponential growth. Let us analyse the growth.",
        r"We have seen that the thickness doubles after every fold.",
        r"Fold $4$: $0.016$ cm, Fold $5$: $0.032$ cm",
        r"Fold $9$: $0.512$ cm, Fold $10$: $1.024$ cm",
        r"Fold $4$: $0.016$ cm, Fold $6$: $0.064$ cm",
        r"After any $3$ folds, the thickness increases $8$ times $(= 2 \times 2 \times 2)$. Similarly, from any point, the thickness after $10$ folds increases by $1024$ times ($= 2$ multiplied by itself $10$ times), as shown in the table below.",
        r"[[fig:growth_table]]",
    ]),
    L("C5", [
        r"We have seen that the thickness doubles after every fold.",
        r"We experienced how rapid exponential growth, also called multiplicative growth, can be compared to additive growth.",
    ]),
]

CONTENT["M1.S3.T3"] = [
    W(label="Folding paper: guess after 30 and 45 folds", cov="2.1.guess_30_45",
      q=[r"Now, what do you think the thickness would be after $30$ folds? $45$ folds? Make a guess."],
      steps=[r"The sheet is $0.001$ cm thick and the thickness doubles with every fold, so after $30$ folds it is $0.001 \times 2^{30}$ cm, which is about $10.7$ km.",
             r"$15$ more folds multiply this by $2^{15} = 32768$.",
             r"$10.7 \text{ km} \times 32768$ is about $3{,}50{,}000$ km, that is, about $3.5$ lakh km."],
      answer=r"Sample answer: About $10.7$ km after $30$ folds, and about $3.5$ lakh km after $45$ folds."),
    W(old=("C6", "C7"), label="Folding paper: fill the thickness table", cov="2.1.fill_table",
      q=[r"Fill the table below."], qfig="blank_tables",
      steps=[r"Each fold doubles the thickness. Fold $20$ is $0.001 \times 2^{20}$ cm, which is about $10.49$ m. Keep doubling.",
             r"Folds $21$ to $26$: $\approx 21$ m, $42$ m, $84$ m, $168$ m, $336$ m and $671$ m.",
             r"Folds $27$ to $30$: $\approx 1.3$ km, $2.7$ km, $5.4$ km and $10.7$ km.",
             r"Folds $31$ to $35$: $\approx 21.5$ km, $43$ km, $86$ km, $172$ km and $344$ km.",
             r"Folds $36$ to $40$: $\approx 687$ km, $1374$ km, $2749$ km, $5498$ km and $10995$ km.",
             r"Folds $41$ to $45$: $\approx 21990$ km, $43980$ km, $87961$ km, $175922$ km and $351844$ km."],
      answer=r"Folds $21$ to $26$: $21$ m, $42$ m, $84$ m, $168$ m, $336$ m, $671$ m. Folds $28$ to $30$: $2.7$ km, $5.4$ km, $10.7$ km. Folds $31$ to $45$: $21.5$ km, $43$ km, $86$ km, $172$ km, $344$ km, $687$ km, $1374$ km, $2749$ km, $5498$ km, $10995$ km, $21990$ km, $43980$ km, $87961$ km, $175922$ km, $351844$ km (all values are approximate)."),
    W(old=("C8", "C9"), label="Folding paper: the change after two folds", cov="2.1.two_folds",
      q=[r"Notice the change in thickness after two folds. By how much does it increase?",
         r"Fold $4$: $0.016$ cm, Fold $6$: $0.064$ cm"],
      steps=[r"After $4$ folds the thickness is $0.016$ cm. After $6$ folds it is $0.064$ cm.",
             r"$0.064 \div 0.016 = 4$.",
             r"Two folds double the thickness twice: $2 \times 2 = 4$."],
      answer=r"The thickness increases $4$ times."),
    W(label="Folding paper: check the change after three folds", cov="2.1.three_folds",
      q=[r"After any $3$ folds, the thickness increases $8$ times $(= 2 \times 2 \times 2)$. Check if that is true."],
      steps=[r"Take fold $4$ and fold $7$: $0.016$ cm and $0.128$ cm. $0.128 \div 0.016 = 8$.",
             r"Take fold $10$ and fold $13$: $1.024$ cm and $8.192$ cm. $8.192 \div 1.024 = 8$.",
             r"Three folds double the thickness three times: $2 \times 2 \times 2 = 8$."],
      answer=r"Yes, it is true. After any $3$ folds the thickness increases $8$ times."),
]

CONTENT["M2.S4.T4"] = [
    L("C10", [
        r"2.2 Exponential Notation and Operations",
        r"The initial thickness of the paper was $0.001$ cm.",
        r"Upon folding once, its thickness became $0.001 \text{ cm} \times 2 = 0.002$ cm.",
        r"Folding it twice, its thickness became - $0.001 \text{ cm} \times 2 \times 2 = 0.004$ cm, or $0.001 \text{ cm} \times 2^2 = 0.004$ cm (in shorthand).",
        r"Upon folding it thrice, its thickness became - $0.001 \text{ cm} \times 2 \times 2 \times 2$, or $0.001 \text{ cm} \times 2^3 = 0.008$ cm.",
        r"When folded four times, its thickness became - $0.001 \text{ cm} \times 2 \times 2 \times 2 \times 2$, or $0.001 \text{ cm} \times 2^4 = 0.016$ cm.",
        r"Similarly, the expression for the thickness of the paper when folded $7$ times will be $0.001 \text{ cm} \times 2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2$, or $0.001 \text{ cm} \times 2^7 = 0.128$ cm.",
        r"We have seen that square numbers can be expressed as $n^2$ and cube numbers as $n^3$.",
        r"$n \times n = n^2$ (read as ‘$n$ squared’ or ‘$n$ raised to the power $2$’)",
        r"$n \times n \times n = n^3$ (read as ‘$n$ cubed’ or ‘$n$ raised to the power $3$’)",
        r"$n \times n \times n \times n = n^4$ (read as ‘$n$ raised to the power $4$’ or ‘the $4\text{th}$ power of $n$’)",
        r"$n \times n \times n \times n \times n \times n \times n = n^7$ (read as ‘$n$ raised to the power $7$’ or ‘the $7\text{th}$ power of $n$’) and so on.",
        r"In general, we write $n^a$ to denote $n$ multiplied by itself $a$ times.",
        r"$5^4 = 5 \times 5 \times 5 \times 5 = 625$.",
        r"$5^4$ is the exponential form of $625$. Here, $4$ is the exponent/power, and $5$ is the base. Exponents of the form $5^n$ are called powers of $5$: $5^1$, $5^2$, $5^3$, $5^4$, etc.",
        r"$5^4$ is read as ‘$5$ raised to the power $4$’ or ‘$5$ to the power $4$’ or ‘$5$ power $4$’ or ‘$4\text{th}$ power of $5$’",
        r"$2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2 \times 2 = 2^{10} = 1024$. Remember the $1024$ from earlier? There, it meant that after every $10$ folds, the thickness increased $1024$ times.",
    ]),
    L("C11", [
        r"Remember that $4 + 4 + 4 = 3 \times 4 = 12$, whereas $4 \times 4 \times 4 = 4^3 = 64$.",
    ]),
    L("C12", [
        r"Some more examples of exponential notation:",
        r"$4 \times 4 \times 4 = 4^3 = 64$.",
        r"$(-4) \times (-4) \times (-4) = (-4)^3 = -64$.",
    ]),
    L("C13", [
        r"Similarly,",
        r"$a \times a \times a \times b \times b$ can be expressed as $a^3b^2$ (read as $a$ cubed $b$ squared).",
        r"$a \times a \times b \times b \times b \times b$ can be expressed as $a^2b^4$ (read as $a$ squared $b$ raised to the power $4$).",
        r"$32400 = 2 \times 2 \times 2 \times 2 \times 5 \times 5 \times 3 \times 3 \times 3 \times 3$.",
        r"In exponential form, this would be",
        r"$32400 = 2^4 \times 5^2 \times 3^4$.",
    ]),
    L("C14", [
        r"In general, we write $n^a$ to denote $n$ multiplied by itself $a$ times.",
        r"$n^a$ is $n \times n \times n \times n \times \ldots \times n$ ($n$ multiplied by itself $a$ times).",
    ]),
]

CONTENT["M2.S5.T5"] = [
    Q(old=("C15", "C16"), label="Exponential notation: thickness after 10 folds", cov="2.2.ten_folds_v",
      q=[r"Which expression describes the thickness of a sheet of paper after it is folded $10$ times? The initial thickness is represented by the letter-number $v$.",
         r"(i) $10v$ (ii) $10 + v$ (iii) $2 \times 10 \times v$",
         r"(iv) $2^{10}$ (v) $2^{10}v$ (vi) $10^2v$"],
      a=[r"(v) $2^{10}v$"]),
    Q(old=("C17", "C18"), label="Exponential notation: prime factors of 32400", cov="2.2.prime_32400",
      q=[r"Express the number $32400$ as a product of its prime factors and represent the prime factors in their exponential form."],
      a=[r"$32400 = 2 \times 2 \times 2 \times 2 \times 5 \times 5 \times 3 \times 3 \times 3 \times 3$.",
         r"In exponential form, this would be",
         r"$32400 = 2^4 \times 5^2 \times 3^4$."], afig="prime_ladder"),
    Q(old=("C19", "C20"), label="Exponential notation: powers of -1", cov="2.2.neg1_powers",
      q=[r"What is $(-1)^5$? Is it positive or negative? What about $(-1)^{56}$?"],
      a=[r"$(-1)^5$ is negative", r"$(-1)^{56}$ is positive"]),
    Q(label="Exponential notation: verify (-2) to the power 4", cov="2.2.neg2_power4",
      q=[r"Is $(-2)^4 = 16$? Verify."],
      a=[r"Yes."]),
    W(label="Exponential notation: powers of 0", cov="2.2.zero_powers",
      q=[r"What is $0^2$, $0^5$? What is $0^n$?"],
      steps=[r"$0^2 = 0 \times 0 = 0$.",
             r"$0^5 = 0 \times 0 \times 0 \times 0 \times 0 = 0$.",
             r"$0^n$ is $0$ multiplied by itself $n$ times, and any product with $0$ in it is $0$."],
      answer=r"$0^2 = 0$, $0^5 = 0$, and $0^n = 0$ for every counting number $n$."),
]

CONTENT["M2.S6.T6"] = [
    Q(old=("C21", "C22"), label="Figure it Out, Q1", cov="FiO1.q1", figure_it_out=True,
      q=[r"Express the following in exponential form:",
         r"(i) $6 \times 6 \times 6 \times 6$",
         r"(ii) $y \times y$",
         r"(iii) $b \times b \times b \times b$",
         r"(iv) $5 \times 5 \times 7 \times 7 \times 7$",
         r"(v) $2 \times 2 \times a \times a$",
         r"(vi) $a \times a \times a \times c \times c \times c \times c \times d$"],
      a=[r"(i) $6^4$", r"(ii) $y^2$", r"(iii) $b^4$", r"(iv) $5^2 \times 7^3$", r"(v) $2^2 \times a^2$",
         r"(vi) $a^3 \times c^4 \times d$"]),
    Q(old=("C23", "C24"), label="Figure it Out, Q2", cov="FiO1.q2", figure_it_out=True,
      q=[r"Express each of the following as a product of powers of their prime factors in exponential form.",
         r"(i) $648$ (ii) $405$ (iii) $540$ (iv) $3600$"],
      a=[r"(i) $2^3 \times 3^4$", r"(ii) $3^4 \times 5$", r"(iii) $2^2 \times 3^3 \times 5$", r"(iv) $2^4 \times 3^2 \times 5^2$"]),
    Q(old=("C25", "C26"), label="Figure it Out, Q3", cov="FiO1.q3", figure_it_out=True,
      q=[r"Write the numerical value of each of the following:",
         r"(i) $2 \times 10^3$ (ii) $7^2 \times 2^3$ (iii) $3 \times 4^4$",
         r"(iv) $(-3)^2 \times (-5)^2$ (v) $3^2 \times 10^4$ (vi) $(-2)^5 \times (-10)^6$"],
      a=[r"(i) $2000$", r"(ii) $392$", r"(iii) $768$", r"(iv) $225$", r"(v) $90000$", r"(vi) $-32000000$"]),
]
