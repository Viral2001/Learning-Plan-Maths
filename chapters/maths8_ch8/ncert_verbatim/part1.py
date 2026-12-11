# -*- coding: utf-8 -*-
# Class 8 Chapter 8 (Fractions in Disguise): section 1.1 and section 1.2 (modules M1, M2).
import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout"); from engine import L, Q, W

BLANK = r"$\underline{\hspace{1.2em}}$"

# ---------------------------------------------------------------- NCERT passages used in a lesson and in an answer
EX1_Q = r"Example $1$: Surya wants to use a deep orange colour to capture the sunset. He mixes some red paint and yellow paint to make this colour. The red paint makes up $\frac{3}{4}$ of this mixture. What percentage of the colour is made with red?"
EX1_A = [
    r"$\frac{3}{4}$ is $3$ out of every $4$.",
    r"That is, $6$ out of every $8$ (equivalent fraction).",
    r"That is, $30$ out of every $40$.",
    r"That is, $75$ out of every $100$.",
    r"This means $75\%$.",
    r"$\frac{3}{4} = \frac{6}{8} = \frac{30}{40} = \frac{75}{100}$",
    r"Explaining this in a different way: To express $\frac{3}{4}$ as a percentage, we need to find its equivalent fraction with $100$ as the denominator. Two ways of going ahead are shown below.",
    r"Method $1$",
    r"$\frac{3}{4} = \frac{3 \times 25}{4 \times 25}$",
    r"$= \frac{75}{100} = 75\%$",
    r"Method $2$",
    r"$\frac{3}{4} = \frac{x}{100}$.",
    r"$\frac{3}{4} \times 100 = \frac{x}{100} \times 100$ [multiply both sides by $100$]",
    r"$x = \frac{3}{4} \times 100$",
    r"$= 75$.",
    r"So, $\frac{3}{4}$ can be expressed as $75\%$.",
]

EX2_Q = r"Example $2$: Surya won some prize money in a contest. He wants to save $\frac{2}{5}$ of the money to purchase a new canvas. Express this quantity as a percentage."
EX2_A = [
    r"Try to understand the different methods for solving this problem, as shown below.",
    r"Method $1$",
    r"$\frac{2}{5} = \frac{20}{50} = \frac{40}{100}$",
    r"$= 40\%$.",
    r"Method $2$",
    r"$\frac{2}{5} = \frac{x}{100}$.",
    r"$x = \frac{2}{5} \times 100 = 40$.",
]

EX3_Q = r"Example $3$: Given a percentage, can you express it as a fraction? For example, express $24\%$ as a fraction."
EX3_A = [
    r"Since a percentage is a fraction, $24\%$ is the same as $\frac{24}{100}$.",
    r"We can find other equivalent forms of $\frac{24}{100} = \frac{12}{50} = \frac{6}{25} = \frac{48}{200}$.",
    r"In general, we can say that a percentage, $z\%$, can be expressed by any of the fractions that are equivalent to $\frac{z}{100}$.",
]

BISCUIT_SETUP = r"A biscuit-making factory is experimenting with $2$ new varieties of biscuits. Sugar makes up $\frac{9}{34}$ of Variety $1$ and $\frac{13}{45}$ of Variety $2$."
BISCUIT_REST = r"It may not be clear at first glance and we may have to do some calculations. But, when the same information is presented as - Sugar makes up $26.47\%$ of Variety $1$ and $28.89\%$ of Variety $2$, it is immediately clear which variety is more sugary."
BISCUIT = [r"Let us consider an example.", BISCUIT_SETUP + r" Which variety is more sugary? " + BISCUIT_REST]

WHY_100_Q = r"If we want to have the same denominator, why choose $100$ in particular? Why not $10$, $50$, $1000$, or $43$? Think."
WHY_100_A = [
    r"In principle, we could choose any number as the denominator. But with $100$, there are some advantages. Since our number system is base $10$, numbers like $10$, $100$, and $1000$ fit easily with decimals. For example, $31\% = \frac{31}{100} = 0.31$.",
    r"Converting between fractions, decimals, and percentages becomes quick and intuitive.",
    r"The number $100$ is round, and easy to understand and work with. We could say “per $1000$” or “per $100{,}000$” (this usage is present in statistics like “per thousand people” or “per lakh”), but $100$ hits the sweet spot - it’s large enough to give detail, yet simple enough to grasp mentally. Per $10$ would be too small for many purposes.",
]

SUGAR_Q1 = r"Example $1$: Madhu and Madhav each ate biscuits of a different variety. Madhu’s biscuits had $25\%$ sugar, while Madhav’s had $35\%$ sugar. Can you tell who ate more sugar?"
SUGAR_A1 = r"As we just saw, percentages represent fractional quantities or proportions. It would be inappropriate to compare just the percentages when they are referring to different quantities or wholes. That is, if they both had $100$ g of biscuits, then clearly Madhav ate more sugar - $35$ g ($35\%$ of $100$ g is $35$ g per $100$ g) vs. Madhu’s $25$ g ($25\%$ of $100$ g is $25$ g per $100$ g)."
SUGAR_A2 = [
    r"We know that the weight of sugar is proportional to the weight of the biscuits consumed. Madhu ate $120$ g of biscuits having $25\%$ sugar. The amount of sugar he ate is the value in the blank -",
    r"$25 : 100 :: \underline{\hspace{1.2em}} : 120$.",
    r"A few ways of going forward are shown.",
    r"$25\%$ sugar means - $25$ g sugar per $100$ g of biscuits, which means $5$ g sugar per $20$ g biscuits, so $30$ g sugar per $120$ g biscuits.",
    r"The proportional relationship can be written as",
    r"$\frac{25}{100} = \frac{s}{120}$.",
    r"$s = \frac{25}{100} \times 120 = 30$.",
    r"Do any of the methods match your thinking? Were you able to understand all the methods?",
    r"Now, let us find out how much sugar Madhav ate. He ate $95$ g of biscuits with $35\%$ sugar. Sometimes the numbers may not be convenient to calculate using different methods as we did just before.",
    r"$100$ g of the biscuits he ate has $35$ g of sugar.",
    r"$\frac{35}{100} = \frac{x}{1} \rightarrow x = \frac{35}{100}$",
    r"This means, $1$ g of the biscuits has $\frac{35}{100}$ g of sugar.",
    r"We can say that $95$ g of the biscuit will have $\frac{35}{100}$ g $\times 95 = 33.25$ g.",
    r"This can also be solved by finding the value of $s$ in the proportional relationship $\frac{35}{100} = \frac{s}{95}$.",
    r"Therefore, Madhav ate more sugar.",
]

DOUBLE_A = r"You may have noticed that $20\%$ of a value is double that of $10\%$ of the same value. This will always happen as $20\%$ ($20$ parts out of $100$) is twice that of $10\%$ ($10$ parts out of $100$)."
RELATION_A = [
    r"It appears that ($20\%$ of $y$) $+$ ($5\%$ of $y$) $= 25\%$ of $y$. We can verify that this property always holds:",
    r"$\left(\frac{20}{100} \times y\right) + \left(\frac{5}{100} \times y\right) = \left(\frac{25}{100} \times y\right)$.",
]

HALF_Q = r"Example $2$: We can find $50\%$ of a value by multiplying $\frac{1}{2}$ with the value. Will multiplying the value by $0.5$ also give the answer for $50\%$ of the value?"
HALF_A = [
    r"Yes, since $\frac{1}{2} = 0.5$.",
    r"$50\% = \frac{50}{100} = \frac{1}{2} = \frac{0.5}{1} = 0.5$.",
    r"$50\%$ of $24 = 12$",
    r"$0.5 \times 24 = 12$",
]

ZUBIN_Q = r"Example $3$: The maximum marks in a test are $75$. If students score $80\%$ or above in the test, they get an A grade. How much should Zubin score at least to get an A grade?"
ZUBIN_A = [
    r"We can find $80\%$ of $75$ in different ways, using our understanding of fraction and decimal multiplication, as well as of proportionality.",
    r"Fraction Multiplication $\rightarrow \frac{80}{100} \times 75$",
    r"$= \frac{4}{5} \times 75 = 60$.",
    r"Decimal Multiplication $\rightarrow 0.8 \times 75 = 60$.",
    r"Proportional Reasoning $\rightarrow$",
    r"Out of $100$, the minimum mark is $80$.",
    r"Out of $75$, it is",
    r"$\frac{75 \times 80}{100} = 60$.",
]

MILLET_Q = r"Example $4$: To prepare a particular millet kanji (porridge), suppose the ratio of millet to water to be mixed for boiling is $2:7$. What percentage does the millet constitute in this mixture? If $500$ ml of the mixture is to be made, how much millet should be used?"
MILLET_MODEL = [
    r"This situation can be modelled as shown in the bar model on the right side.",
    r"The ratio of millet to the volume of the mixture is $2:9$. In other words, in one unit of the mixture, millet occupies $\frac{2}{9}$ units and water occupies $\frac{7}{9}$ units.",
]
MILLET_WORK = [
    r"The percentage (i.e., in $100$ such units) of millet in the mixture is",
    r"$\frac{2}{9} \times 100 = 22.22\%$.",
    r"The percentage of water in the mixture will be $100 - 22.22 = 77.78\%$.",
    r"A mixture with $22.22\%$ millet means $100$ ml mixture will have $22.22$ ml millet.",
    r"Therefore, $500$ ml with $22.22\%$ millet will have $5 \times 22.22 = 111.1$ ml of millet.",
]
ESTIMATE_29 = [
    r"Half of $9$ is $4.5$. So, $\frac{2}{9}$ is clearly less than $50\%$. Half of $4.5$ is $2.25$. So, $\frac{2}{9}$ is less than $25\%$.",
    r"$10\%$ of $9$ is $0.9$. $20\%$ of $9$ is $1.8$. So, $\frac{2}{9}$ could be between $20\% - 25\%$.",
]

CYCLE_Q = r"Example $5$: A cyclist cycles from Delhi to Agra and completes $40\%$ of the journey. If he has covered $92$ km, how many more kilometres does he have to travel to reach Agra?"
CYCLE_A = [
    r"Let us first try to model this situation by a bar model.",
    r"A few ways of solving this problem are shown below. Does your method match any of the given ones? Do you like any of the other methods?",
    r"It is given that $40\%$ of the distance is $92$ km. We have to find out how much the rest of the $60\%$ distance is.",
    r"Method $1$",
    r"$40\%$ is $92$ km, therefore $20\%$ is $46$ km.",
    r"This makes $60\%$ to be $92 + 46 = 138$ km.",
    r"Method $2$",
    r"If $40\%$ is $92$, $60\%$ is ?",
    r"$40 : 92 :: 60 : ?$",
    r"$\frac{40}{92} = \frac{60}{r}$",
    r"($r$ is the remaining distance)",
    r"$r = 60 \times \frac{92}{40} = 138$.",
    r"Method $3$",
    r"$\frac{40}{100} = \frac{92}{d}$",
    r"($d$ is the total distance)",
    r"$d = 92 \times \frac{100}{40} = 230$.",
    r"Remaining distance $= 230$ km $- 92$ km",
    r"$= 138$ km.",
    r"Method $4$",
    r"If $x$ is the remaining distance then the total distance from Delhi to Agra is $x + 92$. Since, we know that $92$ is $40\%$ of this total distance,",
    r"$\frac{40}{100} \times (x + 92) = 92$.",
    r"$(x + 92) = 92 \times \frac{100}{40}$",
    r"$x = 230 - 92 = 138$.",
]

SALES_Q = r"Example $6$: Kishanlal recently opened a garment shop. He aims to achieve a daily sales of at least ₹$5000$. The sales on the first $2$ days were ₹$2000$ and ₹$3500$. What percentage of his target did he achieve?"
DAYS12_A = [
    r"The percentage target achieved is visualised below.",
    r"Day $1$: % of target: $\frac{2000}{5000} \times 100 = 40\%$",
    r"$40\% = \frac{40}{100} = \frac{2}{5} = 0.4$",
    r"Day $2$: % of target: $\frac{3500}{5000} \times 100 = 70\%$",
    r"$70\% = \frac{70}{100} = \frac{7}{10} = 0.7$",
    r"It is $40\%$ on Day $1$ and $70\%$ on Day $2$.",
    r"Another way of saying it is - he was $60\%$ short of his target on Day $1$ and $30\%$ short of his target on Day $2$.",
]
DAY3_A = r"His target is ₹$5000$, and he made ₹$5000$ on Day $3$ - this is $100\%$. On Day $4$, he made ₹$6000$, which is $1000$ more than his target."
DAY34_CALC = [
    r"Day $3$: % of target: $\frac{5000}{5000} \times 100 = 100\%$",
    r"$100\% = \frac{100}{100} = \frac{1}{1} = 1.0$",
    r"Day $4$: % of target: $\frac{6000}{5000} \times 100 = 120\%$",
    r"$120\% = \frac{120}{100} = \frac{6}{5} = 1.2$",
]
DAY4_A = [
    r"$1000$ is $20\%$ of $5000$. Therefore, $6000$, $(5000 + 1000)$ is $100\% + 20\% = 120\%$ of $5000$. It can also be computed as $\frac{6000}{5000} \times 100 = \frac{6}{5} \times 100 = 120\%$.",
    r"This means he achieved $120\%$ of his target, i.e., $20\%$ more than his target.",
]

WHEAT_Q = r"Example $7$: A farmer harvested $260$ kg of wheat last year. This year, they harvested $650$ kg of wheat. What percentage of last year’s harvest is this year’s harvest?"
WHEAT_A = [
    r"This year’s harvest $= \frac{650}{260} \times 100 = 250\%$ of last year’s harvest.",
    r"$250\%$ indicates that it is $2.5$ times the original value.",
]

TABLE_VALUES = r"For $100$, $200$, $50$, $80$, $10$, $35$, $287$ in this order:"
ESTIMATE_INTRO = r"Estimate first before making any computations to solve the following questions. Try different methods including mental computations."


CONTENT = {
    # ============================================================ M1
    "M1.S1.T1": [
        L("C1", [
            r"Percentages are widely used in our daily life.",
            r"A bakery called Cakely is offering a $30\% + 20\%$ discount on all cakes. Another bakery called Cakify is offering a $50\%$ discount on all cakes.",
        ]),
    ],
    "M1.S2.T2": [
        L("C2", [
            r"1.1 Fractions as Percentages",
            r"You might have heard statements like, “Mega Sale - up to $50\%$ off!” or “Hiya scored $83\%$ in her board exams”.",
            r"Do you know what the symbol ‘$\%$’ means?",
            r"This symbol is read as per cent.",
            r"The word ‘per cent’ is derived from the Latin phrase ‘per centum’, meaning ‘by the hundred’ or ‘out of hundred’.",
            r"So, $25$ per cent ($25\%$) means $25$ out of every $100$ - like $25$ people out of $100$, $25$ rupees out of $100$ rupees, or $25$ marks out of $100$ marks.",
            r"If we say $50\%$ of some quantity $s$, it means",
            r"$50\% = 50 \times \frac{1}{100} \times s$ ($50$ times the unit fraction of $s$)",
            r"$= \frac{50}{100} \times s = \frac{1}{2}s$.",
            r"Thus, percentages are simply fractions where the denominator is $100$. Examples:",
            r"$20\% = \frac{20}{100} = \frac{2}{10} = \frac{1}{5}$,",
            r"$33\% = \frac{33}{100}$.",
            r"We saw that percentages are just fractions. Given any fraction, can we express it as a percentage? Yes, let us see how.",
        ]),
        L("C3", [r"Expressing Fractions as Percentages", EX1_Q] + EX1_A + [
            r"Observe the following bar model diagram showing the equivalence between $\frac{3}{4}$ and $75\%$.",
            EX2_Q,
        ] + EX2_A + [
            r"Several problems in mathematics can be approached and solved in different ways. While the method you came up with may be dear to you, it can be amusing and enriching to know how others thought about it.",
            r"A fraction is of a unit, while a percentage is per $100$. Therefore, to express a fraction as a percentage, we can just multiply the fraction by $100$.",
        ]),
        L("C4", [EX3_Q] + EX3_A),
    ],
    "M1.S3.T3": [
        Q(old=None, label="Example 1: the red share of the paint", q=[EX1_Q], a=EX1_A),
        W(old=("C7", "C8"), label="The yellow share of the paint",
          q=[r"Surya wants to use a deep orange colour to capture the sunset. He mixes some red paint and yellow paint to make this colour. The red paint makes up $\frac{3}{4}$ of this mixture.",
             r"Observe the following bar model diagram showing the equivalence between $\frac{3}{4}$ and $75\%$.",
             r"Can you tell what percentage of the colour was made using yellow?"],
          steps=[
              r"The whole mixture is $100\%$.",
              r"The red paint is $\frac{3}{4} = 75\%$ of the mixture.",
              r"The rest of the mixture is yellow paint: $100\% - 75\% = 25\%$.",
          ],
          answer=r"$25\%$ of the colour was made using yellow."),
        Q(old=None, label="Example 2: the savings from the prize money", q=[EX2_Q], a=EX2_A),
        W(old=("C9", "C10"), label="Method 3: fill the boxes",
          q=[r"Surya won some prize money in a contest. He wants to save $\frac{2}{5}$ of the money to purchase a new canvas. Express this quantity as a percentage.",
             r"Try completing Method $3$ by filling the boxes.",
             r"Isn’t it the same as finding $\frac{2}{5}$th of $100$?"],
          steps=[
              r"The whole bar is the total prize money, $100\%$. It is cut into $5$ equal parts.",
              r"Each part is $\frac{1}{5} \times 100 = 20\%$.",
              r"So the boxes under $\frac{1}{5}$, $\frac{2}{5}$, $\frac{3}{5}$ and $\frac{4}{5}$ are $20\%$, $40\%$, $60\%$ and $80\%$.",
          ],
          answer=r"The boxes are $20\%$, $40\%$, $60\%$ and $80\%$. So the savings for the canvas are $40\%$ of the prize money."),
        Q(old=None, label="Example 3: 24% as a fraction", q=[EX3_Q], a=EX3_A),
    ],
    "M1.S4.T4": [
        W(old=("C13", "C14"), figure_it_out=True, label="Figure it Out (page 3), Q1",
          q=[r"Express the following fractions as percentages.",
             r"(i) $\frac{3}{5}$ (ii) $\frac{7}{14}$ (iii) $\frac{9}{20}$ (iv) $\frac{72}{150}$ (v) $\frac{1}{3}$ (vi) $\frac{5}{11}$"],
          steps=[
              r"(i) $\frac{3}{5} = \frac{60}{100} = 60\%$.",
              r"(ii) $\frac{7}{14} = \frac{1}{2} = \frac{50}{100} = 50\%$.",
              r"(iii) $\frac{9}{20} = \frac{45}{100} = 45\%$.",
              r"(iv) $\frac{72}{150} = \frac{24}{50} = \frac{48}{100} = 48\%$.",
              r"(v) $\frac{1}{3} \times 100 = 33\frac{1}{3}$, so it is $33\frac{1}{3}\%$, about $33.33\%$.",
              r"(vi) $\frac{5}{11} \times 100 = \frac{500}{11}$, so it is about $45.45\%$.",
          ],
          answer=r"(i) $60\%$ (ii) $50\%$ (iii) $45\%$ (iv) $48\%$ (v) $33\frac{1}{3}\%$ (about $33.33\%$) (vi) about $45.45\%$."),
        W(old=("C15", "C16"), figure_it_out=True, label="Figure it Out (page 3), Q2",
          q=[r"Nandini has $25$ marbles, of which $15$ are white. What percentage of her marbles are white?",
             r"(i) $10\%$ (ii) $15\%$ (iii) $25\%$ (iv) $60\%$ (v) $40\%$ (vi) None of these"],
          steps=[
              r"The fraction of white marbles is $\frac{15}{25}$.",
              r"$\frac{15}{25} = \frac{15 \times 4}{25 \times 4} = \frac{60}{100} = 60\%$.",
          ],
          answer=r"(iv) $60\%$"),
        W(old=("C17", "C18"), figure_it_out=True, label="Figure it Out (page 4), Q3",
          q=[r"In a school, $15$ of the $80$ students come to school by walking. What percentage of the students come by walking?"],
          steps=[
              r"The fraction of students who walk is $\frac{15}{80}$.",
              r"$\frac{15}{80} \times 100 = 18.75$.",
          ],
          answer=r"$18.75\%$ of the students come by walking."),
        W(old=("C19", "C20"), figure_it_out=True, label="Figure it Out (page 4), Q4",
          q=[r"A group of friends is participating in a long-distance run. The positions of each of them after $15$ minutes are shown in the following picture. Match (among the given options) what percentage of the race each of them has approximately completed.",
             r"$55\%$, $20\%$, $38\%$, $72\%$, $84\%$, $93\%$"],
          steps=[
              r"The middle of the line from Start to Finish is $50\%$ of the race.",
              r"$A$ is well before the middle, about one-third of the way: $38\%$.",
              r"$B$ is just past the middle: $55\%$.",
              r"$C$ is about three-quarters of the way: $72\%$.",
              r"$D$ is almost at the finish: $93\%$.",
          ],
          answer=r"$A$: $38\%$, $B$: $55\%$, $C$: $72\%$, $D$: $93\%$."),
        W(old=("C21", "C22"), figure_it_out=True, label="Figure it Out (page 4), Q5",
          q=[r"Pairs of quantities are shown below. Identify and write appropriate symbols ‘$>$’, ‘$<$’, ‘$=$’ in the blanks. Try to do it without calculations.",
             r"(i) $50\%$ " + BLANK + r" $5\%$ (ii) $\frac{5}{10}$ " + BLANK + r" $50\%$",
             r"(iii) $\frac{3}{11}$ " + BLANK + r" $61\%$ (iv) $30\%$ " + BLANK + r" $\frac{1}{3}$"],
          steps=[
              r"(i) Both are out of $100$, and $50$ is more than $5$.",
              r"(ii) $\frac{5}{10}$ is one half, and $50\%$ is also one half.",
              r"(iii) $\frac{3}{11}$ is less than one half, but $61\%$ is more than one half.",
              r"(iv) $\frac{1}{3}$ is $33\frac{1}{3}\%$, which is more than $30\%$.",
          ],
          answer=r"(i) $50\% > 5\%$ (ii) $\frac{5}{10} = 50\%$ (iii) $\frac{3}{11} < 61\%$ (iv) $30\% < \frac{1}{3}$"),
    ],
    "N_why": [
        L("C5", BISCUIT),
        L("C6", [WHY_100_Q] + WHY_100_A + [
            r"$\frac{9}{34} = 26.47$ percent (per $100$)",
            r"$\frac{9}{34} = 2.647$ per decem (per $10$)",
            r"$\frac{9}{34} = 264.7$ per mille (per $1000$)",
            r"Long before the decimal fraction was introduced, the need for it was felt in computations by tenths, twentieths, and hundredths. The idea of ‘per hundred’ can be found as early as the $4\text{th}$ century BCE in Kautilya’s Arthaśhāstra, “An interest of a pana and a quarter per month per cent is just. Five panas per month per cent is commercial interest. Ten panas per month per cent prevails among forests. Twenty panas per month per cent prevails among sea traders”.",
            r"Around the same time, the Romans used taxes of $\frac{1}{20}$, $\frac{1}{100}$ in transactions related to trade and auctions. In the Italian manuscripts of the $15\text{th}$ century, expressions such as ‘xx p cento’, ‘x p cento’, ‘vii p cento’ can be found (equivalent to our $20\%$, $10\%$, and $7\%$).",
            r"Percentages Around Us",
            r"Percentages are widely used in a variety of contexts. Here are some interesting findings that involve percentages.",
            r"The human body, on average, is about $60\%$ water by weight.",
            r"Ice cream is about $30 - 50\%$ air by volume.",
            r"$45\%$ of the world’s population watched at least part of the $2022$ FIFA World Cup.",
            r"Over $80\%$ of the teenagers globally fail to meet the recommendation of at least one hour of daily physical actvity.",
            r"About $99.86\%$ of the Solar System’s mass is contained in the Sun.",
            r"An estimated $52\%$ of the agricultural land worldwide is degraded.",
        ]),
    ],
    "N_whyq": [
        Q(old=None, label="Why do we need percentages",
          q=[r"Well, if percentages are just a particular type of fraction, why do we need them? Why can’t we just continue using fractions?"],
          a=BISCUIT),
        Q(old=("C11", "C12"), label="Which biscuit variety is more sugary",
          q=[BISCUIT_SETUP + r" Which variety is more sugary?"],
          a=[BISCUIT_REST]),
        Q(old=None, label="Why choose 100 as the denominator", q=[WHY_100_Q], a=WHY_100_A),
    ],

    # ============================================================ M2
    "M2.S5.T5": [
        L("C23", [r"1.2 Percentage of Some Quantity", SUGAR_Q1, SUGAR_A1] + SUGAR_A2 + [
            r"More generally, $y\%$ of some value, say $80$, is given by $\frac{y}{100} \times 80$.",
            r"We can also say that $45\%$ of some value, say $z$, is given by $\frac{45}{100} \times z$.",
        ]),
        L("C24", [
            r"Free-hand Computations",
            r"We just calculated $25\%$ of $120$. Is $25\%$ the same as $\frac{1}{4}$th (a quarter)?",
            r"Suppose we want to find $25\%$ of $40$. Is it the same as $\frac{1}{4}$th of $40$?",
            r"Yes, since $25$ is $\frac{1}{4}$th (a quarter) of $100$ $\left(\frac{25}{100} = \frac{1}{4}\right)$.",
            r"Therefore $25\%$ of $40 = \frac{25}{100} \times 40$ is the same as $\frac{1}{4} \times 40$.",
        ]),
        L("C25", [DOUBLE_A, r"What relationship do you observe among $20\%$, $5\%$ and $25\%$ of a value?"] + RELATION_A),
        L("C27", [r"The FDP Trio - Fractions, Decimals, and Percentages", HALF_Q] + HALF_A),
        L("C29", [ZUBIN_Q] + ZUBIN_A + [MILLET_Q] + MILLET_MODEL + ESTIMATE_29 + MILLET_WORK + [
            r"A given ratio can be converted to a fraction, and then to a percentage.",
            r"The practice of estimating first before calculating can improve number sense and help reduce mistakes. Often, we may not need exact values. The ability to make quick estimates is useful at these times.",
            r"Note to the Teacher: Incorporate the practice of estimating before calculating or solving as part of the problem-solving process. You may remind and encourage students as needed.",
        ]),
        L("C30", [CYCLE_Q] + CYCLE_A + [
            r"Drawing rough diagrams can help understand the given situation better and make it easier to think further about the problem.",
        ]),
        L("C31", [
            r"Percentages Greater than $100$",
            r"Till now, we saw percentages with a value $100$ or less than $100$. Can there be percentages with a value more than $100$? What could it mean when a percentage is greater than $100$? Let us explore.",
            SALES_Q,
            DAYS12_A[0],
            r"[[fig:target_days12]]",
        ] + DAYS12_A[1:] + [DAY3_A, r"[[fig:target_days34]]"] + DAY34_CALC + DAY4_A + [
            r"Suppose on some day, he made ₹$2500$. This can be expressed as “He achieved $\frac{1}{2}$ of his target” or “He achieved $50\%$ of his target” or “He achieved $0.5$ of his target”. On some other day, he made ₹$10{,}000$. We can say “He achieved twice/double/$2$ times his target” or “He achieved $200\%$ of his target”.",
            WHEAT_Q,
        ] + WHEAT_A),
    ],
    "M2.S6.T6": [
        Q(old=None, label="Example 1: can you tell who ate more sugar", q=[SUGAR_Q1], a=[SUGAR_A1]),
        Q(old=("C32", "C33"), label="Who consumed more sugar: 120 g and 95 g of biscuits",
          q=[r"Madhu’s biscuits had $25\%$ sugar, while Madhav’s had $35\%$ sugar.",
             r"Suppose Madhu ate $120$ g of biscuits and Madhav ate $95$ g of biscuits. Who consumed more sugar? Try to find out."],
          a=SUGAR_A2),
        W(old=("C34", "C35"), label="Free-hand computations: fill the table", qfig="mental_table",
          q=[r"Try to calculate (without using pen and paper) the indicated percentages of the values shown in the table below. Write your answers in the table."],
          steps=[
              r"$10\%$ is one-tenth of a value. " + TABLE_VALUES + r" $10$, $20$, $5$, $8$, $1$, $3.5$, $28.7$.",
              r"$20\%$ is double of $10\%$: $20$, $40$, $10$, $16$, $2$, $7$, $57.4$.",
              r"$5\%$ is half of $10\%$: $5$, $10$, $2.5$, $4$, $0.5$, $1.75$, $14.35$.",
              r"$25\%$ is a quarter of a value: $25$, $50$, $12.5$, $20$, $2.5$, $8.75$, $71.75$.",
          ],
          answer=TABLE_VALUES + "\n" + r"$25\%$: $25$, $50$, $12.5$, $20$, $2.5$, $8.75$, $71.75$" + "\n" + r"$10\%$: $10$, $20$, $5$, $8$, $1$, $3.5$, $28.7$" + "\n" + r"$20\%$: $20$, $40$, $10$, $16$, $2$, $7$, $57.4$" + "\n" + r"$5\%$: $5$, $10$, $2.5$, $4$, $0.5$, $1.75$, $14.35$"),
        W(old=None, label="How did you find these values",
          q=[r"How did you find these values? Discuss the methods with the class."],
          steps=[
              r"For $10\%$, divide the value by $10$. For example, $10\%$ of $287$ is $28.7$.",
              r"For $20\%$, double the $10\%$ value, and for $5\%$, halve it.",
              r"For $25\%$, take a quarter of the value, that is, halve it two times.",
          ],
          answer=r"Sample answer: I found $10\%$ first by dividing by $10$, then doubled it for $20\%$ and halved it for $5\%$. For $25\%$, I took one quarter of the value."),
        Q(old=None, label="Anything interesting in the table",
          q=[r"Do you find anything interesting in the table?"], a=[DOUBLE_A]),
        W(old=None, label="40% of the values in the table", qfig="mental_table",
          q=[r"Using this understanding, mentally calculate how much $40\%$ of the values in the table above would be."],
          steps=[
              r"$40\%$ is double of $20\%$.",
              r"The $20\%$ values are $20$, $40$, $10$, $16$, $2$, $7$, $57.4$. Double each of them.",
          ],
          answer=TABLE_VALUES + r" $40\%$ is $40$, $80$, $20$, $32$, $4$, $14$, $114.8$."),
        Q(old=None, label="The relationship among 20%, 5% and 25%",
          q=[r"What relationship do you observe among $20\%$, $5\%$ and $25\%$ of a value?"], a=RELATION_A),
        W(old=None, label="15% of the values in the table", qfig="mental_table",
          q=[r"Using this observation, mentally calculate how much $15\%$ of the values in the table would be."],
          steps=[
              r"In the same way, $15\% = 10\% + 5\%$.",
              r"Add the $10\%$ value and the $5\%$ value in each column.",
          ],
          answer=TABLE_VALUES + r" $15\%$ is $15$, $30$, $7.5$, $12$, $1.5$, $5.25$, $43.05$."),
        W(old="C26", label="Math Talk: 75%, 90%, 70% and 55% in your head",
          q=[r"Suppose you have to mentally calculate the following percentages of some value: $75\%$, $90\%$, $70\%$, $55\%$. How would you do it? Discuss."],
          steps=[
              r"Build each one from easy percentages: $50\%$ is half, $25\%$ is a quarter and $10\%$ is one-tenth.",
              r"$75\% = 50\% + 25\%$.",
              r"$90\% = 100\% - 10\%$.",
              r"$70\% = 50\% + 20\%$.",
              r"$55\% = 50\% + 5\%$.",
              r"For the value $80$: $75\%$ is $40 + 20 = 60$, $90\%$ is $80 - 8 = 72$, $70\%$ is $40 + 16 = 56$ and $55\%$ is $40 + 4 = 44$.",
          ],
          answer=r"Sample answer: $75\%$ is half plus a quarter, $90\%$ is the whole minus one-tenth, $70\%$ is half plus $20\%$, and $55\%$ is half plus $5\%$."),
        Q(old=None, label="Example 2: does multiplying by 0.5 give 50%", q=[HALF_Q], a=HALF_A),
        W(old=("C36", "C37"), label="The decimal multiplier for 10%",
          q=[r"Similarly, to find $10\%$ of a quantity, what decimal value should be multiplied?"],
          steps=[r"$10\% = \frac{10}{100} = \frac{1}{10} = 0.1$."],
          answer=r"The quantity should be multiplied by $0.1$."),
        W(old=("C38", "C39"), label="Complete the table: per cent, fraction, decimal", qfig="fdp_table",
          q=[r"Complete the following table:"],
          steps=[
              r"Write each per cent as a fraction with denominator $100$.",
              r"Then write that fraction as a decimal.",
          ],
          answer=r"$50\% = \frac{50}{100} = 0.5$" + "\n" + r"$100\% = \frac{100}{100} = 1$" + "\n" + r"$25\% = \frac{25}{100} = 0.25$" + "\n" + r"$75\% = \frac{75}{100} = 0.75$" + "\n" + r"$10\% = \frac{10}{100} = 0.1$" + "\n" + r"$1\% = \frac{1}{100} = 0.01$" + "\n" + r"$5\% = \frac{5}{100} = 0.05$" + "\n" + r"$43\% = \frac{43}{100} = 0.43$"),
        W(old="C28", label="Activity: How Close Can You Get?",
          q=[r"Activity: How Close Can You Get?",
             r"Make a pair. Each of you choose a number. Suppose, the numbers chosen are $a$ and $b$. Share your numbers with each other. Both of you should estimate the percentage equivalent to the fraction $\frac{a}{b}$ (where $a < b$) and announce your answers by a fixed time, say, $5$ seconds. The one whose estimate is the closest wins this round. Play this for $10$ rounds."],
          steps=[
              r"Suppose the numbers chosen are $7$ and $23$, so the fraction is $\frac{7}{23}$.",
              r"A nearby easy fraction is $\frac{7}{21} = \frac{1}{3}$, about $33\%$. Since $23$ is more than $21$, $\frac{7}{23}$ is a little less, so estimate about $30\%$.",
              r"The exact value is $\frac{7}{23} \times 100$, about $30.4\%$.",
          ],
          answer=r"Sample answer: For $\frac{7}{23}$, an estimate of $30\%$ is very close to the exact value of about $30.4\%$. The player whose estimate is closer to the exact value wins the round."),
        Q(old=("C40", "C41"), label="Example 3: the marks Zubin needs", q=[ZUBIN_Q], a=ZUBIN_A),
        Q(old=("C42", "C43"), label="Example 4: millet in the kanji", q=[MILLET_Q], a=MILLET_MODEL + MILLET_WORK),
        Q(old=None, label="Estimate the percentage for two-ninths",
          q=[r"The ratio of millet to the volume of the mixture is $2:9$.",
             r"Estimate first what percentage $\frac{2}{9}$ would be."],
          a=ESTIMATE_29),
        Q(old=("C44", "C45"), label="Example 5: the cyclist going to Agra", q=[CYCLE_Q], a=CYCLE_A),
        W(old=None, label="Example 5: estimate first",
          q=[r"A cyclist cycles from Delhi to Agra and completes $40\%$ of the journey. If he has covered $92$ km, how many more kilometres does he have to travel to reach Agra?",
             r"Estimate first before solving further."],
          steps=[
              r"He has covered $40\%$, so $60\%$ is left. That is one and a half times the part already covered.",
              r"$92$ km is about $90$ km, and one and a half times $90$ km is $135$ km.",
          ],
          answer=r"Sample answer: He has about $135$ km more to travel."),
        Q(old=("C46", "C47"), label="Example 6: the target on the first two days", q=[SALES_Q], a=DAYS12_A),
        Q(old=None, label="The target on Days 3 and 4",
          q=[r"He aims to achieve a daily sales of at least ₹$5000$.",
             r"In the next two days, he made ₹$5000$ and ₹$6000$ respectively. What percentage of his target are these values?"],
          a=[DAY3_A] + DAY34_CALC),
        Q(old=None, label="The target on Day 4",
          q=[DAY3_A,
             r"What percentage of the target was achieved on Day $4$?"],
          a=DAY4_A),
        W(old=("C48", "C49"), label="The target on Days 5 and 6",
          q=[r"He aims to achieve a daily sales of at least ₹$5000$.",
             r"On Days $5$ and $6$ his sales were ₹$7800$ and ₹$9550$ respectively. Calculate the percentage of the target achieved on these days."],
          steps=[
              r"Day $5$: $\frac{7800}{5000} \times 100 = 156\%$.",
              r"Day $6$: $\frac{9550}{5000} \times 100 = 191\%$.",
          ],
          answer=r"He achieved $156\%$ of his target on Day $5$ and $191\%$ on Day $6$."),
        W(old=("C50", "C51"), label="The sales on Days 7 and 8",
          q=[r"He aims to achieve a daily sales of at least ₹$5000$.",
             r"On Day $7$, he achieved $150\%$ of his target. On Day $8$, he achieved $210\%$ of his target. Find the sales made on these days."],
          steps=[
              r"Day $7$: $\frac{150}{100} \times 5000 = 7500$.",
              r"Day $8$: $\frac{210}{100} \times 5000 = 10{,}500$.",
          ],
          answer=r"The sales were ₹$7500$ on Day $7$ and ₹$10{,}500$ on Day $8$."),
        W(old=("C52", "C53"), label="Complete the table of percentages beyond 100", qfig="table_beyond_100",
          q=[r"Complete the table below. Mark the approximate locations in the following diagram."],
          steps=[
              r"For the fraction, write each per cent over $100$ and simplify.",
              r"For the decimal, divide the per cent by $100$.",
              r"On the diagram, $100\%$ is at $1$, $200\%$ is at $2$, and so on. Mark each per cent at the place of its decimal.",
          ],
          answer=r"$90\% = \frac{9}{10} = 0.9$" + "\n" + r"$110\% = \frac{11}{10} = 1.1$" + "\n" + r"$200\% = \frac{2}{1} = 2$" + "\n" + r"$250\% = \frac{5}{2} = 2.5$" + "\n" + r"$15\% = \frac{3}{20} = 0.15$" + "\n" + r"$173\% = \frac{173}{100} = 1.73$" + "\n" + r"$358\% = \frac{179}{50} = 3.58$" + "\n" + r"$28.9\% = \frac{289}{1000} = 0.289$" + "\n" + r"$305\% = \frac{61}{20} = 3.05$" + "\n" + r"On the diagram, from left to right: $15\%$, $28.9\%$, $90\%$, $110\%$, $173\%$, $200\%$, $250\%$, $305\%$, $358\%$."),
        Q(old=("C54", "C55"), label="Example 7: the wheat harvest", q=[WHEAT_Q], a=WHEAT_A),
    ],
    "M2.S7.T7": [
        W(old=("C56", "C57"), figure_it_out=True, label="Figure it Out (page 12), Q1",
          q=[ESTIMATE_INTRO,
             r"Find the missing numbers. The first problem has been worked out."],
          steps=[
              r"(i) is worked out: one of $5$ equal parts is $20\%$, and when the whole is $75$, four parts are $60$.",
              r"(ii) The bar has $10$ equal parts, so one part is $100\% \div 10 = 10\%$.",
              r"When the whole is $90$, one part is $90 \div 10 = 9$, so six parts are $6 \times 9 = 54$.",
              r"(iii) The bar has $4$ equal parts, so one part is $100\% \div 4 = 25\%$.",
              r"When the whole is $140$, one part is $140 \div 4 = 35$, so three parts are $3 \times 35 = 105$.",
          ],
          answer=r"(ii) $10\%$ and $54$. (iii) $25\%$ and $105$."),
        W(old=("C58", "C59"), figure_it_out=True, label="Figure it Out (page 13), Q2",
          q=[r"Find the value of the following and also draw their bar models.",
             r"(i) $25\%$ of $160$ (ii) $16\%$ of $250$ (iii) $62\%$ of $360$",
             r"(iv) $140\%$ of $40$ (v) $1\%$ of $1$ hour (vi) $7\%$ of $10$ kg"],
          steps=[
              r"(i) $\frac{25}{100} \times 160 = 40$.",
              r"(ii) $\frac{16}{100} \times 250 = 40$.",
              r"(iii) $\frac{62}{100} \times 360 = 223.2$.",
              r"(iv) $\frac{140}{100} \times 40 = 56$.",
              r"(v) $1$ hour is $60$ minutes, and $\frac{1}{100} \times 60 = 0.6$ minutes, which is $36$ seconds.",
              r"(vi) $\frac{7}{100} \times 10 = 0.7$ kg, which is $700$ g.",
              r"In each bar model, the whole bar is $100\%$ and the part for the given per cent is shaded. For $140\%$, the shaded bar is longer than the whole.",
          ],
          answer=r"(i) $40$ (ii) $40$ (iii) $223.2$ (iv) $56$ (v) $36$ seconds (vi) $700$ g"),
        W(old=("C60", "C61"), figure_it_out=True, label="Figure it Out (page 13), Q3",
          q=[r"Surya made $60$ ml of deep orange paint, how much red paint did he use if red paint made up $\frac{3}{4}$ of the deep orange paint?"],
          steps=[r"Red paint $= \frac{3}{4} \times 60 = 45$ ml."],
          answer=r"He used $45$ ml of red paint."),
        W(old=("C62", "C63"), figure_it_out=True, label="Figure it Out (page 13), Q4",
          q=[r"Pairs of quantities are shown below. Identify and write appropriate symbols ‘$>$’, ‘$<$’, ‘$=$’ in the boxes. Visualising or estimating can help. Compute only if necessary or for verification.",
             r"(i) $50\%$ of $510$ $\square$ $50\%$ of $515$ (ii) $37\%$ of $148$ $\square$ $73\%$ of $148$",
             r"(iii) $29\%$ of $43$ $\square$ $92\%$ of $110$ (iv) $30\%$ of $40$ $\square$ $40\%$ of $50$",
             r"(v) $45\%$ of $200$ $\square$ $10\%$ of $490$ (vi) $30\%$ of $80$ $\square$ $24\%$ of $64$"],
          steps=[
              r"(i) The per cent is the same and $510$ is less than $515$, so $<$.",
              r"(ii) The quantity is the same and $37\%$ is less than $73\%$, so $<$.",
              r"(iii) On the right, both the per cent and the quantity are bigger, so $<$.",
              r"(iv) The left side is $12$ and the right side is $20$, so $<$.",
              r"(v) The left side is $90$ and the right side is $49$, so $>$.",
              r"(vi) On the left, both the per cent and the quantity are bigger, so $>$.",
          ],
          answer=r"(i) $<$ (ii) $<$ (iii) $<$ (iv) $<$ (v) $>$ (vi) $>$"),
        W(old=("C64", "C65"), figure_it_out=True, label="Figure it Out (page 13), Q5",
          q=[r"Fill in the blanks appropriately:",
             r"(i) $30\%$ of $k$ is $70$, $60\%$ of $k$ is " + BLANK + r", $90\%$ of $k$ is " + BLANK + r", $120\%$ of $k$ is " + BLANK + r".",
             r"(ii) $100\%$ of $m$ is $215$, $10\%$ of $m$ is " + BLANK + r", $1\%$ of $m$ is " + BLANK + r", $6\%$ of $m$ is " + BLANK + r".",
             r"(iii) $90\%$ of $n$ is $270$, $9\%$ of $n$ is " + BLANK + r", $18\%$ of $n$ is " + BLANK + r", $100\%$ of $n$ is " + BLANK + r".",
             r"(iv) Make $2$ more such questions and challenge your peers."],
          steps=[
              r"(i) $60\%$, $90\%$ and $120\%$ are $2$, $3$ and $4$ times $30\%$: $140$, $210$, $280$.",
              r"(ii) $10\%$ of $m$ is $215 \div 10 = 21.5$, $1\%$ is $2.15$, and $6\%$ is $6 \times 2.15 = 12.9$.",
              r"(iii) $9\%$ is one-tenth of $90\%$: $27$. $18\%$ is double of $9\%$: $54$. $100\%$ is $270 \div 90 \times 100 = 300$.",
              r"(iv) Two such questions: ‘$40\%$ of $p$ is $60$. What is $80\%$ of $p$?’ (answer $120$) and ‘$50\%$ of $q$ is $45$. What is $100\%$ of $q$?’ (answer $90$).",
          ],
          answer=r"(i) $140$, $210$, $280$ (ii) $21.5$, $2.15$, $12.9$ (iii) $27$, $54$, $300$ (iv) Sample answer: $40\%$ of $p$ is $60$, so $80\%$ of $p$ is $120$; $50\%$ of $q$ is $45$, so $100\%$ of $q$ is $90$."),
        W(old=("C66", "C67"), figure_it_out=True, label="Figure it Out (page 13), Q6",
          q=[r"Fill in the blanks:",
             r"(i) $3$ is " + BLANK + r" $\%$ of $300$.",
             r"(ii) " + BLANK + r" is $40\%$ of $4$.",
             r"(iii) $40$ is $80\%$ of " + BLANK + r"."],
          steps=[
              r"(i) $\frac{3}{300} \times 100 = 1$.",
              r"(ii) $\frac{40}{100} \times 4 = 1.6$.",
              r"(iii) $80\%$ of the number is $40$, so the number is $40 \times \frac{100}{80} = 50$.",
          ],
          answer=r"(i) $1$ (ii) $1.6$ (iii) $50$"),
        W(old=("C68", "C69"), figure_it_out=True, label="Figure it Out (page 13), Q7",
          q=[r"Is $10\%$ of a day longer than $1\%$ of a week? Create such questions and challenge your peers."],
          steps=[
              r"$10\%$ of a day $= \frac{10}{100} \times 24 = 2.4$ hours.",
              r"$1\%$ of a week $= \frac{1}{100} \times 7 \times 24 = 1.68$ hours.",
              r"$2.4$ hours is more than $1.68$ hours.",
              r"A question of the same kind: Is $50\%$ of an hour longer than $1\%$ of a day? $50\%$ of an hour is $30$ minutes and $1\%$ of a day is $14.4$ minutes, so it is longer.",
          ],
          answer=r"Yes, $10\%$ of a day ($2.4$ hours) is longer than $1\%$ of a week ($1.68$ hours)."),
        W(old=("C70", "C71"), figure_it_out=True, label="Figure it Out (page 13), Q8",
          q=[r"Mariam’s farm has a peculiar bull. One day she gave the bull $2$ units of fodder and the bull ate $1$ unit. The next day, she gave the bull $3$ units of fodder and the bull ate $2$ units. The day after, she gave the bull $4$ units and the bull ate $3$ units. This continued, and on the $99\text{th}$ day she gave the bull $100$ units and the bull ate $99$ units. Represent these quantities as percentages. This task can be distributed among the class. What do you observe?"],
          steps=[
              r"Each day, write the fodder eaten as a percentage of the fodder given.",
              r"Day $1$: $\frac{1}{2} = 50\%$. Day $2$: $\frac{2}{3} \approx 66.67\%$. Day $3$: $\frac{3}{4} = 75\%$. Day $4$: $\frac{4}{5} = 80\%$.",
              r"Going on in the same way, on the $99\text{th}$ day it is $\frac{99}{100} = 99\%$.",
              r"Every day exactly $1$ unit is left over, and $1$ unit is a smaller and smaller part of what is given.",
          ],
          answer=r"The percentages are $50\%$, about $66.67\%$, $75\%$, $80\%$, and so on up to $99\%$. The percentage eaten keeps increasing and gets closer to $100\%$, but never reaches it."),
        W(old=("C72", "C73"), figure_it_out=True, label="Figure it Out (page 14), Q9",
          q=[r"Workers in a coffee plantation take $18$ days to pick coffee berries in $20\%$ of the plantation. How many days will they take to complete the picking work for the entire plantation, assuming the rate of work stays the same? Why is this assumption necessary?"],
          steps=[
              r"$20\%$ of the plantation takes $18$ days.",
              r"The entire plantation is $100\%$, which is $5$ times $20\%$.",
              r"So it takes $5 \times 18 = 90$ days.",
          ],
          answer=r"They will take $90$ days. The assumption is necessary because only if the rate of work stays the same does every $20\%$ of the plantation take $18$ days."),
        W(old=("C74", "C75"), figure_it_out=True, label="Figure it Out (page 14), Q10",
          q=[r"The badminton coach has planned the training sessions such that the ratio of warm up : play : cool down is $10\% : 80\% : 10\%$. If he wants to conduct a training of $90$ minutes. How long should each activity be done?"],
          steps=[
              r"Warm up: $10\%$ of $90 = 9$ minutes.",
              r"Play: $80\%$ of $90 = 72$ minutes.",
              r"Cool down: $10\%$ of $90 = 9$ minutes.",
          ],
          answer=r"Warm up $9$ minutes, play $72$ minutes, cool down $9$ minutes."),
        W(old=("C76", "C77"), figure_it_out=True, label="Figure it Out (page 14), Q11",
          q=[r"An estimated $90\%$ of the world’s population lives in the Northern Hemisphere. Find the (approximate) number of people living in the Northern Hemisphere based on this year’s worldwide population."],
          steps=[
              r"Take the world’s population as about $8.2$ billion (the figure for $2025$).",
              r"$90\%$ of $8.2$ billion $= 0.9 \times 8.2 = 7.38$ billion.",
          ],
          answer=r"Sample answer: About $7.4$ billion people live in the Northern Hemisphere, taking the world’s population as about $8.2$ billion."),
        W(old=("C78", "C79"), figure_it_out=True, label="Figure it Out (page 14), Q12",
          q=[r"A recipe for the dish, halwa, for $4$ people has the following ingredients in the given proportions - Rava: $40\%$, Sugar: $40\%$, and Ghee: $20\%$.",
             r"(i) If you want to make halwa for $8$ people, what is the proportion of each of the above ingredients?",
             r"(ii) If the total weight of the ingredients is $2$ kg, how much rava, sugar and ghee are present?"],
          steps=[
              r"(i) For $8$ people every ingredient is doubled, so the share of each in the total stays the same.",
              r"(ii) $2$ kg is $2000$ g. Rava: $40\%$ of $2000 = 800$ g.",
              r"Sugar: $40\%$ of $2000 = 800$ g.",
              r"Ghee: $20\%$ of $2000 = 400$ g.",
          ],
          answer=r"(i) The proportions stay the same: rava $40\%$, sugar $40\%$, ghee $20\%$. (ii) Rava $800$ g, sugar $800$ g, ghee $400$ g."),
    ],
}
