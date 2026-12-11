# -*- coding: utf-8 -*-
# Module M3: multiplying powers, the same exponent, and how many combinations (2.2, second part).
import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout")
from engine import L, Q, W

CONTENT = {}

POEM = [
    r"Three daughters with curious eyes,",
    r"Each got three baskets - a kingly prize.",
    r"Each basket had three silver keys,",
    r"Each opens three big rooms with ease.",
    r"Each room had tables - one, two, three,",
    r"With three bright necklaces on each, you see.",
    r"Each necklace had three diamonds so fine…",
]

SAFE = (r"Estu and Roxie came across a safe containing old stamps and coins that their great-grandfather had "
        r"collected. It was secured with a $5$-digit password. Since nobody knew the password, they had no option "
        r"except to try every password until it opened. They were unlucky and the lock only opened with the last "
        r"password, after they had tried all possible combinations.")

FIVE_DIGITS = [
    r"Each digit has $10$ choices, so a $5$-digit lock will have:",
    r"$10 \times 10 \times 10 \times 10 \times 10 = 10^5 = 1{,}00{,}000$ passwords. This is the same as writing numbers till $99{,}999$ with all $5$ digits, i.e., $00000$, $00001$, $00002$, …$00010$, $00011$, …, $00100$, $00101$, …, $00999$, …, $30456$, …, $99998$, $99999$.",
]

ESTU_LOCK = r"Estu says, “Next time, I will buy a lock that has $6$ slots with the letters A to Z. I feel it is safer.”"

CONTEXTS = [
    r"(i) Pincodes of places in India - The Pincode of Vidisha in Madhya Pradesh is $464001$. The Pincode of Zemabawk in Mizoram is $796017$.",
    r"(ii) Mobile numbers.",
    r"(iii) Vehicle registration numbers.",
]

ESTU_OUTFITS = r"For each cap, he can choose any of the $4$ dresses, so for $3$ caps, $4 + 4 + 4 = 4 \times 3 = 12$ combinations are possible. We can also look at it as - for each dress, Estu can choose any of the $3$ caps, so for $4$ outfits, $3 + 3 + 3 + 3 = 3 \times 4 = 12$ combinations are possible."

CONTENT["M3.S7.T7"] = [
    L("C27", [r"The Stones that Shine …"] + POEM + [
        r"The information given can be visualised as shown below.",
        r"[[fig:stones_tree]]",
        r"From the diagram, the number of rooms is $3^4$. This can be computed by repeatedly multiplying $3$ by itself,",
        r"$3 \times 3 = 9$.",
        r"$9 \times 3 = 27$.",
        r"$27 \times 3 = 81$.",
        r"$81 \times 3 = 243$.",
        r"The number of diamonds is $3 \times 3 \times 3 \times 3 \times 3 \times 3 \times 3 = 3^7$.",
    ]),
    L("C28", [
        r"We can write",
        r"$3^7 = (3 \times 3 \times 3 \times 3) \times (3 \times 3 \times 3)$",
        r"We had computed till $3^4$. To find $3^7$, we can just multiply $3^4$ $(= 81)$ with $3^3$ $(= 27)$.",
        r"$= 3^4 \times 3^3$",
        r"$= 81 \times 27 = 2187$",
        r"$\underbrace{3 \times 3 \times 3 \times 3}_{3^4} \times \underbrace{3 \times 3 \times 3}_{3^3}$",
        r"This can be easily extended to products where exponents are the same letter-numbers.",
        r"$p^4 \times p^6 = (p \times p \times p \times p) \times (p \times p \times p \times p \times p \times p) = p^{10}$.",
        r"We can generalise this to -",
        r"$n^a \times n^b = n^{a+b}$, where $a$ and $b$ are counting numbers.",
    ]),
    L("C29", [
        r"$4^6$ can be evaluated in these two ways,",
        r"$(4 \times 4 \times 4) \times (4 \times 4 \times 4) = 4^3 \times 4^3 = 64 \times 64 = 4096$.",
        r"$4^3 \times 4^3$ is the square of $4^3$, i.e., $4^3 \times 4^3$ can also be written as $(4^3)^2$.",
        r"$(4 \times 4) \times (4 \times 4) \times (4 \times 4) = 4^2 \times 4^2 \times 4^2 = 16 \times 16 \times 16 = 4096$.",
        r"$4^2 \times 4^2 \times 4^2$ is the cube of $4^2$, i.e., $4^2 \times 4^2 \times 4^2$ can also be written as $(4^2)^3$.",
        r"Similarly, $7^4 = (7 \times 7) \times (7 \times 7) = 7^2 \times 7^2 = (7^2)^2$, and",
        r"$2^{10} = (2 \times 2) \times (2 \times 2) \times (2 \times 2) \times (2 \times 2) \times (2 \times 2)$",
        r"$= (2^2) \times (2^2) \times (2^2) \times (2^2) \times (2^2)$",
        r"$= (2^2)^5$.",
    ]),
    L("C30", [
        r"$2^{10} = (2 \times 2 \times 2 \times 2 \times 2) \times (2 \times 2 \times 2 \times 2 \times 2)$",
        r"$= (2^5) \times (2^5)$",
        r"$= (2^5)^2$.",
        r"In general,",
        r"$(n^a)^b = (n^b)^a = n^{a \times b} = n^{ab}$, where $a$ and $b$ are counting numbers.",
    ]),
    L("C31", [
        r"Operations with exponents satisfy",
        r"$n^a \times n^b = n^{a+b}$",
        r"$(n^a)^b = (n^b)^a = n^{a \times b}$",
    ]),
]

CONTENT["M3.S8.T8"] = [
    Q(label="The Stones that Shine: count the stones", cov="2.2.stones_count",
      q=POEM + [r"Can you count these stones that shine?",
                r"Hint: Find out the number of baskets and rooms."],
      a=[r"The number of diamonds is $3 \times 3 \times 3 \times 3 \times 3 \times 3 \times 3 = 3^7$.",
         r"$= 3^4 \times 3^3$",
         r"$= 81 \times 27 = 2187$"]),
    Q(old=("C32", "C33"), label="The Stones that Shine: how many rooms", cov="2.2.stones_rooms",
      q=[r"How many rooms were there altogether?",
         r"The information given can be visualised as shown below."],
      a=[r"From the diagram, the number of rooms is $3^4$. This can be computed by repeatedly multiplying $3$ by itself,",
         r"$3 \times 3 = 9$.",
         r"$9 \times 3 = 27$.",
         r"$27 \times 3 = 81$.",
         r"$81 \times 3 = 243$."]),
    Q(label="The Stones that Shine: how many diamonds", cov="2.2.stones_diamonds",
      q=[r"How many diamonds were there in total? Can we find out by just one multiplication using the products above?"],
      a=[r"The number of diamonds is $3 \times 3 \times 3 \times 3 \times 3 \times 3 \times 3 = 3^7$.",
         r"We can write",
         r"$3^7 = (3 \times 3 \times 3 \times 3) \times (3 \times 3 \times 3)$",
         r"We had computed till $3^4$. To find $3^7$, we can just multiply $3^4$ $(= 81)$ with $3^3$ $(= 27)$.",
         r"$= 3^4 \times 3^3$",
         r"$= 81 \times 27 = 2187$"]),
    Q(label="Multiplying powers: 3 to the 7 as another product", cov="2.2.three7_reason",
      q=[r"$3^7$ can also be written as $3^2 \times 3^5$. Can you reason out why?"],
      a=[r"$3^7 = 3 \times 3 \times 3 \times 3 \times 3 \times 3 \times 3$",
         r"$= (3 \times 3) \times (3 \times 3 \times 3 \times 3 \times 3)$",
         r"$= 3^2 \times 3^5$"]),
    Q(old=("C34", "C35"), label="Multiplying powers: p to the 4 times p to the 6", cov="2.2.p4p6",
      q=[r"Write the product $p^4 \times p^6$ in exponential form."],
      a=[r"$p^4 \times p^6 = (p \times p \times p \times p) \times (p \times p \times p \times p \times p \times p) = p^{10}$."]),
    Q(label="Multiplying powers: compute using the observation", cov="2.2.use_observation",
      q=[r"We can generalise this to - $n^a \times n^b = n^{a+b}$, where $a$ and $b$ are counting numbers.",
         r"Use this observation to compute the following.",
         r"(i) $2^9$ (ii) $5^7$ (iii) $4^6$"],
      a=[r"(i) One of the ways is",
         r"$2^9 = 2^4 \times 2^5 = 16 \times 32 = 512$",
         r"(ii) One of the ways is",
         r"$5^7 = 5^3 \times 5^4 = 125 \times 625 = 78125$",
         r"(iii) $4^6$ can be evaluated in these two ways,",
         r"$(4 \times 4 \times 4) \times (4 \times 4 \times 4) = 4^3 \times 4^3 = 64 \times 64 = 4096$.",
         r"$(4 \times 4) \times (4 \times 4) \times (4 \times 4) = 4^2 \times 4^2 \times 4^2 = 16 \times 16 \times 16 = 4096$."]),
    Q(old=("C36", "C37"), label="Power of a power: is 2 to the 10 also a square", cov="2.2.two10_square",
      q=[r"Is $2^{10}$ also equal to $(2^5)^2$? Write it as a product."],
      a=[r"$2^{10} = (2 \times 2 \times 2 \times 2 \times 2) \times (2 \times 2 \times 2 \times 2 \times 2)$",
         r"$= (2^5) \times (2^5)$",
         r"$= (2^5)^2$."]),
    Q(old=("C38", "C39"), label="Power of a power: two different ways", cov="2.2.mt_two_ways",
      q=[r"Write the following expressions as a power of a power in at least two different ways:",
         r"(i) $8^6$ (ii) $7^{15}$ (iii) $9^{14}$ (iv) $5^8$"],
      a=[r"(i) $8^6 = (8^2)^3$",
         r"$8^6 = (2^3)^6 = 2^{18}$",
         r"(ii) $7^{15} = (7^3)^5$ ; $7^{15} = (7^5)^3$",
         r"(iii) $9^{14} = (9^2)^7$",
         r"$9^{14} = (3^2)^{14} = 3^{28}$",
         r"(iv) $5^8 = (5^2)^4$",
         r"$5^8 = (5^4)^2$"]),
]

CONTENT["M3.S10.T10"] = [
    L("C44", [
        r"Magical Pond",
        r"In the middle of a beautiful, magical pond lies a bright pink lotus. The number of lotuses doubles every day in this pond. After $30$ days, the pond is completely covered with lotuses.",
        r"If the pond is completely covered by lotuses on the $30\text{th}$ day, how much of it is covered by lotuses on the $29\text{th}$ day?",
        r"Since the number of lotuses doubles every day, the pond should be half covered on the $29\text{th}$ day.",
    ]),
    L("C45", [
        r"There is another pond in which the number of lotuses triples every day. When both the ponds had no flowers, Damayanti placed a lotus in the doubling pond. After $4$ days, she took all the lotuses from there and put them in the tripling pond.",
        r"After the first $4$ days, the number of lotuses is $1 \times 2 \times 2 \times 2 \times 2 = 2^4$.",
        r"After the next $4$ days, the number of lotuses is $2^4 \times 3 \times 3 \times 3 \times 3 = 2^4 \times 3^4$.",
        r"$1 \times 3^4 \times 2^4 = (3 \times 3 \times 3 \times 3) \times (2 \times 2 \times 2 \times 2)$.",
        r"By regrouping the numbers,",
        r"$= (3 \times 2) \times (3 \times 2) \times (3 \times 2) \times (3 \times 2)$",
        r"$= (3 \times 2)^4 = 6^4$.",
        r"In general form,",
        r"$m^a \times n^a = (mn)^a$, where $a$ is a counting number.",
    ]),
    L("C46", [
        r"In general, we can show that $\frac{m^a}{n^a} = \left(\frac{m}{n}\right)^a$.",
        r"$n^a \div m^a = (n \div m)^a$ $(m \neq 0)$",
    ]),
    L("C47", [
        r"Operations with exponents satisfy",
        r"$n^a \times m^a = (n \times m)^a$",
        r"$n^a \div m^a = (n \div m)^a$ $(m \neq 0)$",
    ]),
]

CONTENT["M3.S11.T11"] = [
    Q(old=("C48", "C49"), label="Magical Pond: the day the pond was half full", cov="2.2.pond_half",
      q=[r"In the middle of a beautiful, magical pond lies a bright pink lotus. The number of lotuses doubles every day in this pond. After $30$ days, the pond is completely covered with lotuses. On which day was the pond half full?"],
      a=[r"If the pond is completely covered by lotuses on the $30\text{th}$ day, how much of it is covered by lotuses on the $29\text{th}$ day?",
         r"Since the number of lotuses doubles every day, the pond should be half covered on the $29\text{th}$ day."]),
    Q(label="Magical Pond: the number of lotuses", cov="2.2.pond_count",
      q=[r"Write the number of lotuses (in exponential form) when the pond was -",
         r"(i) fully covered (ii) half covered"],
      a=[r"(i) $2^{30}$ (ii) $2^{29}$"]),
    Q(old=("C50", "C51"), label="Magical Pond: the tripling pond", cov="2.2.damayanti",
      q=[r"There is another pond in which the number of lotuses triples every day. When both the ponds had no flowers, Damayanti placed a lotus in the doubling pond. After $4$ days, she took all the lotuses from there and put them in the tripling pond. How many lotuses will be in the tripling pond after $4$ more days?"],
      a=[r"After the first $4$ days, the number of lotuses is $1 \times 2 \times 2 \times 2 \times 2 = 2^4$.",
         r"After the next $4$ days, the number of lotuses is $2^4 \times 3 \times 3 \times 3 \times 3 = 2^4 \times 3^4$."]),
    Q(label="Magical Pond: changing the order of the ponds", cov="2.2.damayanti_order",
      q=[r"What if Damayanti had changed the order in which she placed the flowers in the lakes? How many lotuses would be there?"],
      a=[r"$1 \times 3^4 \times 2^4 = (3 \times 3 \times 3 \times 3) \times (2 \times 2 \times 2 \times 2)$."]),
    Q(label="Magical Pond: the product as one power", cov="2.2.one_power",
      q=[r"$1 \times 3^4 \times 2^4 = (3 \times 3 \times 3 \times 3) \times (2 \times 2 \times 2 \times 2)$.",
         r"Can this product be expressed as an exponent $m^n$, where $m$ and $n$ are some counting numbers?"],
      a=[r"By regrouping the numbers,",
         r"$= (3 \times 2) \times (3 \times 2) \times (3 \times 2) \times (3 \times 2)$",
         r"$= (3 \times 2)^4 = 6^4$."]),
    W(label="Same exponent: compute 2 to the 5 times 5 to the 5", cov="2.2.two5_five5",
      q=[r"In general form, $m^a \times n^a = (mn)^a$, where $a$ is a counting number.",
         r"Use this observation to compute the value of $2^5 \times 5^5$."],
      steps=[r"Both powers have the same exponent $5$, so $2^5 \times 5^5 = (2 \times 5)^5$.",
             r"$(2 \times 5)^5 = 10^5$.",
             r"$10^5 = 1{,}00{,}000$. Check: $32 \times 3125 = 1{,}00{,}000$."],
      answer=r"$2^5 \times 5^5 = 10^5 = 1{,}00{,}000$"),
    Q(old=("C52", "C53"), label="Same exponent: simplify a division", cov="2.2.simplify_10p4_5p4",
      q=[r"Simplify $\frac{10^4}{5^4}$ and write it in exponential form."],
      a=[r"$2^4 = 16$"]),
]

CONTENT["M3.S12.T12"] = [
    L("C56", [
        r"How Many Combinations",
        r"Estu has $4$ dresses and $3$ caps.",
        ESTU_OUTFITS,
    ]),
    L("C57", [
        SAFE,
        r"If you can’t solve a problem, try to find a simpler version of the problem that you can solve. This technique can come in handy many times.",
        r"Instead of a $5$-digit lock, let us assume we have a $2$-digit lock and try to find out how many passwords are possible.",
        r"There are $10$ options for the first digit ($0$ to $9$). For each of these, there are $10$ options for the second digit (If $0$ is the first digit then $00$, $01$, $02$, $03$, …, $09$ are possible). Therefore the total number of combinations for a $2$-digit lock is $10 \times 10 = 100$.",
        r"Now, suppose we have a $3$-digit lock. For each of the earlier $100$ ($2$-digit) passwords there are $10$ choices for the third digit. So, there are $100 \times 10 = 1000$ combinations for a $3$-digit lock. You can list them all: $000$, $001$, $002$, ….., $997$, $998$, $999$.",
        r"How many $5$-digit passwords are possible?",
    ] + FIVE_DIGITS + [
        r"“Oh no! Maybe my entire vacation will be gone trying to unlock this…”",
    ]),
    L("C58", [ESTU_LOCK, r"Some examples are -"] + CONTEXTS),
    L("C59", [
        r"If you can’t solve a problem, try to find a simpler version of the problem that you can solve. This technique can come in handy many times.",
    ] + FIVE_DIGITS),
]

CONTENT["M3.S13.T13"] = [
    Q(old=("C60", "C61"), label="How Many Combinations: Estu's dresses and caps", cov="2.2.dresses_caps",
      q=[r"Estu has $4$ dresses and $3$ caps. How many different ways can Estu combine the dresses and caps?"],
      a=[ESTU_OUTFITS], afig="caps_dresses"),
    Q(label="How Many Combinations: Roxie's outfits", cov="2.2.roxie_outfits",
      q=[r"Roxie has $7$ dresses, $2$ hats, and $3$ pairs of shoes. How many different ways can Roxie dress up?",
         r"Hint: Try drawing a diagram like the one above."], qfig="caps_dresses",
      a=[r"$7 \times 2 \times 3$ ways"]),
    Q(old=("C62", "C63"), label="How Many Combinations: the 5-digit lock", cov="2.2.lock_5digit",
      q=[SAFE, r"How many passwords did they end up checking?"],
      a=FIVE_DIGITS),
    Q(old=("C64", "C65"), label="How Many Combinations: a lock with 6 letter slots", cov="2.2.letter_lock",
      q=[ESTU_LOCK, r"How many passwords are possible with such a lock?"],
      a=[r"$26 \times 26 \times 26 \times 26 \times 26 \times 26 = (26)^6$"]),
    W(label="How Many Combinations: codes around us", cov="2.2.codes_around_us",
      q=[r"Think about how many combinations are possible in different contexts. Some examples are -"] + CONTEXTS +
        [r"Try to find out how these numbers or codes are allotted/generated."],
      steps=[r"Pincode: it has $6$ digits. The first digit shows the postal region, the next two show the sorting district and the last three show the post office. The first digit is never $0$, so at most $9 \times 10^5 = 9{,}00{,}000$ pincodes are possible.",
             r"Mobile number: in India it has $10$ digits and begins with $6$, $7$, $8$ or $9$, so at most $4 \times 10^9$ numbers are possible. Blocks of numbers are given to the phone companies, which give them to their users.",
             r"Vehicle registration number: it has the state code, the number of the transport office, some letters and a $4$-digit number. The office gives them out in order. With $2$ letters and $4$ digits, one office can make at most $26^2 \times 10^4 = 67{,}60{,}000$ numbers."],
      answer=r"Sample answer: The number of possible codes is found by multiplying the number of choices for every place: at most $9 \times 10^5$ pincodes, $4 \times 10^9$ mobile numbers, and $67{,}60{,}000$ vehicle numbers for one office with $2$ letters."),
]
