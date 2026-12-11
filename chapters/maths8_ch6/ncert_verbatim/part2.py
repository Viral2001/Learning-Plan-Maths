# Module 3 (section 6.2, pages 10 to 14 of the chapter)
import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout"); from engine import L, Q, W

CONTENT = {}

# ------------------------------------------------------------------------------------------------ square of a sum
SIXTY_FACTS = r"The area of a square of sidelength $60$ units is $3600$ sq. units ($60^2$) and that of a square of sidelength $5$ units is $25$ sq. units ($5^2$)."
SPLIT = r"A square of sidelength $65$ can be split into $4$ regions as shown in the figure - a square of sidelength $60$, a square of sidelength $5$, and two rectangles of sidelengths $60$ and $5$. The area of the square of sidelength $65$ is the sum of the areas of all its constituent parts. Can you find the areas of the four parts in the figure above?"
WE_GET_65 = [
    r"We get",
    r"$65^2 = (60 + 5)^2 = 60^2 + 5^2 + 2 \times (60 \times 5)$.",
    r"$= 3600 + 25 + 600 = 4225$ sq. units.",
    r"Let us multiply $(60 + 5) \times (60 + 5)$ using the distributive property.",
    r"$(60 + 5) \times (60 + 5) = 60 \times 60 + 5 \times 60 + 60 \times 5 + 5 \times 5$",
    r"$= 60^2 + 2 \times (60 \times 5) + 5^2$.",
]
SIX_X = [
    r"Using the Distributive Property",
    r"$(6x + 5)^2 = (6x + 5)(6x + 5)$",
    r"$= (6x \times 6x) + (5 \times 6x) + (6x \times 5) + 5 \times 5$",
    r"$= (6x)^2 + 2(6x \times 5) + 5^2$",
    r"$= 36x^2 + 60x + 25$.",
    r"Using the Identity",
    r"$(6x + 5)^2 = (6x)^2 + 5^2 + 2 \times (6x \times 5)$",
    r"$= 36x^2 + 25 + 60x$.",
]
OWL_RULE = r"If you have difficulty remembering or using the general rule, you can just apply the distributive property to multiply and get the desired result."

CONTENT["M3.S10.T10"] = [
    L("C43", [
        r"6.2 Special Cases of the Distributive Property",
        r"Square of the Sum/Difference of Two Numbers",
        SIXTY_FACTS,
        SPLIT,
    ] + WE_GET_65),
    L("C44", [
        r"Let us look at the general expression for the square of sum of two numbers, $(a + b)^2$.",
        r"Using the distributive property, $(a + b)^2$ can be expanded as",
        r"$(a + b) \times (a + b) = a \times a + a \times b + b \times a + b \times b$",
        r"$= a^2 + 2ab + b^2$,",
        r"as we had already seen in Example $2$.",
        r"Identity $1\text{A}$: $(a + b)^2 = a^2 + 2ab + b^2$",
    ]),
    L("C45", SIX_X + [OWL_RULE]),
    L("C46", [
        r"We saw some special cases of this identity.",
        r"$(a + b)^2 = a^2 + 2ab + b^2$",
    ]),
]

CONTENT["M3.S11.T11"] = [
    Q(old=("C47", "C48"), label="Square of a Sum: the area of a square of side 65",
      q=[SIXTY_FACTS + r" Can we use this to find the area of a square of sidelength $65$ units?"],
      a=[r"A square of sidelength $65$ can be split into $4$ regions as shown in the figure - a square of sidelength $60$, a square of sidelength $5$, and two rectangles of sidelengths $60$ and $5$. The area of the square of sidelength $65$ is the sum of the areas of all its constituent parts.",
         r"We get",
         r"$65^2 = (60 + 5)^2 = 60^2 + 5^2 + 2 \times (60 \times 5)$.",
         r"$= 3600 + 25 + 600 = 4225$ sq. units."]),
    W(label="Square of a Sum: 65 split as 30 + 35 and 52 + 13",
      q=[r"What if we write $65^2$ as $(30 + 35)^2$ or $(52 + 13)^2$? Draw the figures and check the area that you get."],
      steps=[r"For $30 + 35$, the square of side $65$ splits into a square of side $30$, a square of side $35$ and two rectangles of sides $30$ and $35$.",
             r"$(30 + 35)^2 = 30^2 + 35^2 + 2 \times (30 \times 35) = 900 + 1225 + 2100 = 4225$ sq. units.",
             r"For $52 + 13$, it splits into a square of side $52$, a square of side $13$ and two rectangles of sides $52$ and $13$.",
             r"$(52 + 13)^2 = 52^2 + 13^2 + 2 \times (52 \times 13) = 2704 + 169 + 1352 = 4225$ sq. units."],
      answer=r"We get the same area, $4225$ sq. units, both ways.",
      afig="split_65_two_ways"),
    W(label="Square of a Sum: is (a + b) squared always greater",
      q=[r"If $a$ and $b$ are any two integers, is $(a + b)^2$ always greater than $a^2 + b^2$? If not, when is it greater?"],
      steps=[r"By Identity $1\text{A}$, $(a + b)^2 = a^2 + b^2 + 2ab$.",
             r"So $(a + b)^2$ is more than $a^2 + b^2$ by $2ab$.",
             r"If $a$ and $b$ have the same sign and neither is $0$, then $2ab > 0$. For example, $a = 2$, $b = 3$: $(a + b)^2 = 25$ and $a^2 + b^2 = 13$.",
             r"If $a = 0$ or $b = 0$, then $2ab = 0$ and the two are equal.",
             r"If $a$ and $b$ have opposite signs, then $2ab < 0$. For example, $a = 5$, $b = -2$: $(a + b)^2 = 9$ and $a^2 + b^2 = 29$."],
      answer=r"No. $(a + b)^2$ is greater than $a^2 + b^2$ only when $ab > 0$, that is, when $a$ and $b$ are both positive or both negative."),
    W(old=("C49", "C50"), label="Square of a Sum: 104 squared and 37 squared",
      q=[r"Use Identity $1\text{A}$ to find the values of $104^2$, $37^2$. (Hint: Decompose $104$ and $37$ into sums or differences of numbers whose squares are easy to compute.)"],
      steps=[r"Write $104 = 100 + 4$.",
             r"$104^2 = 100^2 + 2 \times 100 \times 4 + 4^2 = 10000 + 800 + 16 = 10816$.",
             r"Write $37 = 30 + 7$.",
             r"$37^2 = 30^2 + 2 \times 30 \times 7 + 7^2 = 900 + 420 + 49 = 1369$."],
      answer=r"$104^2 = 10816$ and $37^2 = 1369$"),
    W(label="Square of a Sum: (m + 3) squared and (6 + p) squared",
      q=[r"Use Identity $1\text{A}$ to write the expressions for the following.",
         r"(i) $(m + 3)^2$",
         r"(ii) $(6 + p)^2$"],
      steps=[r"Identity $1\text{A}$ is $(a + b)^2 = a^2 + 2ab + b^2$.",
             r"(i) Take $a = m$ and $b = 3$: $(m + 3)^2 = m^2 + 2 \times m \times 3 + 3^2 = m^2 + 6m + 9$.",
             r"(ii) Take $a = 6$ and $b = p$: $(6 + p)^2 = 6^2 + 2 \times 6 \times p + p^2 = 36 + 12p + p^2$."],
      answer=r"(i) $m^2 + 6m + 9$ (ii) $36 + 12p + p^2$"),
    Q(old=("C51", "C52"), label="Square of a Sum: expand (6x + 5) squared",
      q=[r"Expand $(6x + 5)^2$."],
      a=SIX_X),
    W(old=("C53", "C54"), label="Square of a Sum: expand (3j + 2k) squared two ways",
      q=[r"Expand $(3j + 2k)^2$ using both the identity and by applying the distributive property."],
      steps=[r"Using the identity: $(3j + 2k)^2 = (3j)^2 + 2 \times (3j \times 2k) + (2k)^2 = 9j^2 + 12jk + 4k^2$.",
             r"Using the distributive property: $(3j + 2k)(3j + 2k) = 9j^2 + 6jk + 6jk + 4k^2$.",
             r"Add the like terms: $6jk + 6jk = 12jk$."],
      answer=r"$(3j + 2k)^2 = 9j^2 + 12jk + 4k^2$"),
]

# ------------------------------------------------------------------------------------------------ square of a difference
APPROACH_55 = [
    r"Let us approach this through geometry by drawing a square of side length $55$ sitting inside a square of sidelength $60$.",
    r"Area of a square of sidelength $55$ is $(60 - 5)^2 = 55^2$.",
    r"We can get the area of the square of sidelength $55$ by taking the area of the square of sidelength $60$ and removing the areas of the two rectangles of sidelengths $60$ and $5$, i.e., $60^2 - (60 \times 5) - (5 \times 60)$. By doing this, we remove the area of the small square of sidelength $5$ twice. What can we do with this expression to get the actual area?",
    r"We can add back the area of the square of sidelength $5$ to this expression. That way, we are only subtracting this area once.",
    r"So,",
    r"$(60 - 5)^2 = 60^2 - (60 \times 5) - (5 \times 60) + 5^2$",
    r"$= 3600 - 300 - 300 + 25$",
    r"$= 3025$.",
    r"The area of the square of sidelength $55$ is $3025$ sq. units.",
]
FROM_SUM = [
    r"Hint: $(a - b)^2 = (a + (-b))^2$.",
    r"We can now directly use the expansion of $(a + b)^2$.",
    r"$(a + (-b))^2 = (a)^2 + (-b)^2 + 2 \times (a) \times (-b)$",
    r"Identity $1\text{B}$: $(a - b)^2 = a^2 + b^2 - 2ab$",
]

CONTENT["M3.S12.T12"] = [
    L("C55", APPROACH_55),
    L("C56", [
        r"We have seen what $(a + b)^2$ gives when expanded. What is the expansion of $(a - b)^2$?",
        r"Using the distributive property,",
        r"$(a - b)^2 = (a - b) \times (a - b)$",
        r"$= (a)^2 - ba - ab + (b)^2$",
        r"$= a^2 - 2ab + b^2$.",
    ] + FROM_SUM),
    L("C57", [
        r"We saw some special cases of this identity.",
        r"$(a - b)^2 = a^2 - 2ab + b^2$",
    ]),
]

CONTENT["M3.S13.T13"] = [
    Q(old=("C58", "C59"), label="Square of a Difference: 55 squared from a square of 60",
      q=[r"Can we use $60^2$ ($= 3600$) and $5^2$ ($= 25$) to find the value of $(60 - 5)^2$ or $55^2$?"],
      a=APPROACH_55),
    Q(label="Square of a Difference: using the expansion of (a + b) squared",
      q=[r"We can also use the expansion of $(a + b)^2$ to find the expansion of $(a - b)^2$. Think how."],
      a=FROM_SUM),
    W(label="Square of a Difference: the expansion using geometry",
      q=[r"Find the general expansion of $(a - b)^2$ using geometry, as we did for $55^2$."],
      steps=[r"Draw a square of sidelength $a - b$ sitting inside a square of sidelength $a$.",
             r"From the area $a^2$, remove the rectangle of sidelengths $a$ and $b$ on the right, and the rectangle of sidelengths $a$ and $b$ at the bottom.",
             r"The two rectangles overlap in a small square of sidelength $b$, so its area $b^2$ has been removed twice.",
             r"Add $b^2$ back once: $(a - b)^2 = a^2 - ab - ab + b^2$."],
      answer=r"$(a - b)^2 = a^2 - 2ab + b^2$",
      afig="difference_square_geometry"),
    W(old=("C60", "C61"), label="Square of a Difference: 99 squared and 58 squared",
      q=[r"Use the identity $(a - b)^2$ to find the values of (a) $99^2$ and (b) $58^2$."],
      steps=[r"(a) Write $99 = 100 - 1$.",
             r"$99^2 = 100^2 - 2 \times 100 \times 1 + 1^2 = 10000 - 200 + 1 = 9801$.",
             r"(b) Write $58 = 60 - 2$.",
             r"$58^2 = 60^2 - 2 \times 60 \times 2 + 2^2 = 3600 - 240 + 4 = 3364$."],
      answer=r"(a) $99^2 = 9801$ (b) $58^2 = 3364$"),
    Q(old=("C62", "C63"), label="Square of a Difference: expand (b - 6) squared and two more",
      q=[r"Expand the following using both Identity $1\text{B}$ and by applying the distributive property",
         r"(i) $(b - 6)^2$",
         r"(ii) $(-2a + 3)^2$",
         r"(iii) $\left(7y - \frac{3}{4z}\right)^2$"],
      a=[r"(i) $b^2 - 12b + 36$",
         r"(ii) $4a^2 - 12a + 9$",
         r"(iii) $49y^2 - \frac{21y}{2z} + \frac{9}{16z^2}$"]),
]

# ------------------------------------------------------------------------------------------------ patterns
PATTERN1 = [
    r"$2(2^2 + 1^2) = 3^2 + 1^2$",
    r"$2(3^2 + 1^2) = 4^2 + 2^2$",
    r"$2(6^2 + 5^2) = 11^2 + 1^2$",
    r"$2(5^2 + 3^2) = 8^2 + 2^2$.",
]
NOTICE = r"Notice that $2(5^2 + 6^2) = (6 + 5)^2 + (6 - 5)^2$."
TWO_IDENTITIES = [
    r"$(a + b)^2 = a^2 + 2ab + b^2$",
    r"$(a - b)^2 = a^2 - 2ab + b^2$",
]
ADDING = [
    r"$(a + b)^2 + (a - b)^2 = (a^2 + 2ab + b^2) + (a^2 - 2ab + b^2)$",
    r"Adding the like terms $a^2 + a^2 = 2a^2$, $b^2 + b^2 = 2b^2$ and $2ab - 2ab = 0$, we get",
    r"$2(a^2 + b^2) = (a + b)^2 + (a - b)^2$.",
]
PATTERN2 = [
    r"$9 \times 9 - 1 \times 1 = 10 \times 8$",
    r"$8 \times 8 - 6 \times 6 = 14 \times 2$",
    r"$7 \times 7 - 2 \times 2 = 9 \times 5$",
    r"$10 \times 10 - 4 \times 4 = 14 \times 6$",
]
APPEARS = [
    r"The pattern here appears to be $a^2 - b^2 = (a + b) \times (a - b)$.",
    r"Is this a true identity? Using the distributive property, we get",
    r"$(a + b) \times (a - b) = a^2 - ab + ba - b^2$.",
    r"Adding the like terms, $ab + (-ab) = 0$, we see that indeed",
    r"Identity $1\text{C}$: $(a + b) \times (a - b) = a^2 - b^2$.",
]
SRIDHARA = r"Sridharacharya ($750$ CE) gave an interesting method to quickly compute the squares of numbers using Identity $1\text{C}$! Consider the following modified form of this identity -"

CONTENT["M3.S14.T14"] = [
    L("C64", [r"Investigating Patterns", r"Pattern $1$", r"Look at the following pattern."] + PATTERN1 + [NOTICE]
      + TWO_IDENTITIES + ADDING),
    L("C65", [r"Pattern $2$"] + PATTERN2 + APPEARS + [r"You had seen this identity earlier in Figure it Out $5$ (i)."]),
    L("C66", [
        SRIDHARA,
        r"$a^2 = (a + b)(a - b) + b^2$",
        r"Now, for example, $31^2$ can be found by taking $a = 31$ and $b = 1$.",
        r"$31^2 = (31 + 1)(31 - 1) + 1^2$",
        r"$= 32 \times 30 + 1$",
        r"$= 961$.",
        r"$197^2$ can be found by taking $a = 197$, and $b = 3$.",
        r"$197^2 = (197 + 3)(197 - 3) + 3^2$",
        r"$= 200 \times 194 + 9$",
        r"$= 38809$.",
    ]),
    L("C67", [
        r"We considered different patterns, and explored how to understand them using algebra.",
        r"$2(a^2 + b^2) = (a + b)^2 + (a - b)^2$.",
        r"$(a + b) \times (a - b) = a^2 - b^2$.",
    ]),
]

CONTENT["M3.S15.T15"] = [
    Q(label="Pattern 1: twice a sum of two squares",
      q=PATTERN1 + [
          r"Take a pair of natural numbers. Calculate the sum of their squares. Can you write twice this sum as a sum of two squares?",
          r"Try this with other pairs of numbers. Have you figured out a pattern?"],
      a=[NOTICE]),
    Q(label="Pattern 1: explaining it with identities",
      q=[NOTICE, r"Do the identities below help in explaining the observed pattern?"] + TWO_IDENTITIES,
      a=ADDING),
    Q(label="Pattern 2: describing it using algebra",
      q=[r"Here is a related pattern. Try to describe the pattern using algebra to determine if the pattern always holds."] + PATTERN2,
      a=APPEARS),
    Q(old=("C68", "C69"), label="Identity 1C: 98 × 102 and 45 × 55",
      q=[r"Use Identity $1\text{C}$ to calculate $98 \times 102$, and $45 \times 55$."],
      a=[r"$45 \times 55$",
         r"$= (50 - 5)(50 + 5)$",
         r"$= 50^2 - 5^2$",
         r"$= 2475$",
         r"Try the other part for yourself."]),
    W(label="Try This: the difference of squares geometrically",
      q=[r"Show that $(a + b) \times (a - b) = a^2 - b^2$ geometrically.",
         r"Hint: What do we get when this piece is moved?"],
      steps=[r"The shaded rectangle in the hint figure has length $a + b$ and breadth $a - b$, so its area is $(a + b) \times (a - b)$.",
             r"It is made of a piece of sides $a$ and $a - b$, and a strip of sides $b$ and $a - b$.",
             r"Cut off the strip, turn it, and place it below the other piece.",
             r"The two pieces now fill a square of side $a$ except for a small square of side $b$ in one corner.",
             r"So their area is $a^2 - b^2$. Moving a piece does not change the area."],
      answer=r"$(a + b) \times (a - b) = a^2 - b^2$",
      qfig="difference_of_squares_hint", afig="difference_of_squares_moved"),
    W(label="Sridharacharya's identity: why it is true",
      q=[SRIDHARA, r"$a^2 = (a + b)(a - b) + b^2$", r"Why is this identity true?"],
      steps=[r"By Identity $1\text{C}$, $(a + b)(a - b) = a^2 - b^2$.",
             r"Add $b^2$ to both sides: $(a + b)(a - b) + b^2 = a^2 - b^2 + b^2$.",
             r"The right side is $a^2$."],
      answer=r"It is true because $(a + b)(a - b) = a^2 - b^2$, and adding $b^2$ gives back $a^2$."),
]

CONTENT["M3.S16.T16"] = [
    Q(old=("C70", "C71"), label="Figure it Out, Q1", cov="FiO2.q1", figure_it_out=True,
      q=[r"Which is greater: $(a - b)^2$ or $(b - a)^2$? Justify your answer."],
      a=[r"Both are equal."]),
    Q(old=("C72", "C73"), label="Figure it Out, Q2", cov="FiO2.q2", figure_it_out=True,
      q=[r"Express $100$ as the difference of two squares."],
      a=[r"Try to find square numbers with a difference of $100$.",
         r"$a$ | $b$ | Difference",
         r"$25$ | $125$ | Not a square",
         r"$36$ | $136$ | Not a square",
         r"$49$ | $149$ | Not a square",
         r"$\vdots$",
         r"$676$ | $576$ | Square",
         r"$676 - 576 = 100$ or",
         r"$26^2 - 24^2 = 100$",
         r"Check for more such numbers."]),
    Q(old=("C74", "C75"), label="Figure it Out, Q3", cov="FiO2.q3", figure_it_out=True,
      q=[r"Find $406^2$, $72^2$, $145^2$, $1097^2$, and $124^2$ using the identities you have learnt so far."],
      a=[r"(i) $164836$",
         r"(ii) $5184$",
         r"(iii) $21025$",
         r"(iv) $1203409$",
         r"(v) $15376$"]),
    Q(old=("C76", "C77"), label="Figure it Out, Q4", cov="FiO2.q4", figure_it_out=True,
      q=[r"Do Patterns $1$ and $2$ hold only for counting numbers? Do they hold for negative integers as well? What about fractions? Justify your answer."],
      a=[r"Pattern $1$ and Pattern $2$ hold for all numbers. Verify it by taking different values for $a$ and $b$."]),
]
