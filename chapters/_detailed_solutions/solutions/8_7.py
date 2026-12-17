S = {}

# 1. Which statements of proportion are true
S["M2.S13.T13.C62"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: each statement says that two ratios are in proportion. We have to find the statements where this is really so.",
        r"The idea: two ratios are in proportion when they have the same simplest form. To get the simplest form, divide both terms by their HCF.",
        r"(i) $4 : 7$ is already in simplest form. In $12 : 21$ the HCF is $3$, and dividing gives $4 : 7$. The two are the same, so (i) is true.",
        r"(ii) $8 : 3$ is in simplest form. In $24 : 6$ the HCF is $6$, and dividing gives $4 : 1$. Since $8 : 3$ is not $4 : 1$, (ii) is false.",
        r"(iii) $7 : 12$ and $12 : 7$ are both in simplest form. The order of the terms matters and here it is reversed, so (iii) is false.",
        r"(iv) $21 : 6$ divided by $3$ is $7 : 2$. $35 : 10$ divided by $5$ is also $7 : 2$. So (iv) is true.",
        r"(v) $12 : 18$ divided by $6$ is $2 : 3$. $28 : 12$ divided by $4$ is $7 : 3$. These are different, so (v) is false.",
        r"(vi) $24 : 8$ divided by $8$ is $3 : 1$. $9 : 3$ divided by $3$ is also $3 : 1$. So (vi) is true.",
    ],
    answer=r"The true statements of proportion are (i), (iv) and (vi), so circle these three.",
)

# 2. Divide Rs 4500 in the ratio 2 : 3
S["M4.S27.T27.C139"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: ₹$4{,}500$ has to be split into two parts so that the first part and the second part are in the ratio $2 : 3$.",
        r"The idea: a ratio of $2 : 3$ means the money is made into equal groups, of which the first part gets $2$ and the second part gets $3$.",
        r"Total number of equal groups: $2 + 3 = 5$.",
        r"Money in one group: $4{,}500 \div 5 = 900$, so each group is ₹$900$.",
        r"First part: $2 \times 900 = 1{,}800$, which is ₹$1{,}800$.",
        r"Second part: $3 \times 900 = 2{,}700$, which is ₹$2{,}700$.",
        r"Check: $1{,}800 + 2{,}700 = 4{,}500$. Dividing both parts by $900$ gives $2 : 3$.",
    ],
    answer=r"The two parts are ₹$1{,}800$ and ₹$2{,}700$.",
)

# 3. Acid and water
S["M4.S27.T27.C141"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the bottle holds $240 \text{ mL}$ of solution, made of acid and water in the ratio $1 : 5$. We have to find the amount of each.",
        r"The idea: the ratio $1 : 5$ means that for every $1$ part of acid there are $5$ parts of water, and all the parts are equal.",
        r"Total number of parts: $1 + 5 = 6$.",
        r"Volume of one part: $240 \div 6 = 40 \text{ mL}$.",
        r"Acid is $1$ part: $1 \times 40 = 40 \text{ mL}$.",
        r"Water is $5$ parts: $5 \times 40 = 200 \text{ mL}$.",
        r"Check: $40 + 200 = 240 \text{ mL}$, and dividing both $40$ and $200$ by $40$ gives $1 : 5$.",
    ],
    answer=r"The solution contains $40 \text{ mL}$ of acid and $200 \text{ mL}$ of water.",
)

# 4. Which tiger images look similar
S["M1.S2.T2.C3"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: there are five pictures of the same tiger, A to E, in different sizes. We have to find which ones keep the same look and which ones do not.",
        r"Look at the shape of the tiger: in A, C and D its body has the same natural shape. In B it looks stretched and long, and in E it looks squeezed and fatter.",
        r"The idea: a picture looks similar to another when its width and its height have both been multiplied by the same number.",
        r"The widths and heights of these pictures are in this proportion: A is $60 \text{ mm}$ by $40 \text{ mm}$, B is $40$ by $20$, C is $30$ by $20$, D is $90$ by $60$ and E is $60$ by $60$.",
        r"From A to C: $60 \times \frac{1}{2} = 30$ and $40 \times \frac{1}{2} = 20$. The factor is the same, so C looks like A.",
        r"From A to D: $60 \times \frac{3}{2} = 90$ and $40 \times \frac{3}{2} = 60$. The factor is the same, so D looks like A.",
        r"From A to B: $60 \times \frac{2}{3} = 40$ but $40 \times \frac{1}{2} = 20$. The factors are different, so B looks different.",
        r"From A to E: $60 \times 1 = 60$ but $40 \times \frac{3}{2} = 60$. The factors are different, so E looks different.",
    ],
    answer=r"Images A, C and D look similar although their sizes are different, while images B and E look different because they are distorted.",
)

# 5. HCF of 72 and 96
S["M2.S7.T7.C25"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find the HCF of $72$ and $96$, the biggest number that divides both of them exactly.",
        r"Write $72$ as a product of primes: $72 = 2 \times 2 \times 2 \times 3 \times 3$.",
        r"Write $96$ as a product of primes: $96 = 2 \times 2 \times 2 \times 2 \times 2 \times 3$.",
        r"Take the prime factors common to both: three $2$s and one $3$.",
        r"Multiply them: $2 \times 2 \times 2 \times 3 = 24$, so the HCF is $24$.",
        r"Now divide both terms of $72 : 96$ by the HCF: $72 \div 24 = 3$ and $96 \div 24 = 4$.",
        r"So the simplest form is $3 : 4$. The numbers $3$ and $4$ have no common factor other than $1$, so it cannot be reduced further.",
    ],
    answer=r"The HCF of $72$ and $96$ is $24$, and dividing both terms by $24$ gives the simplest form $3 : 4$.",
)

# 6. Human figures (model answer for an activity)
S["M2.S13.T13.C74"] = dict(
    status="updated",
    note="Activity question: the old answer was 'Try yourself'. Model answer uses the same lengths as the answer picture and video (20, 60, 60, 80 cm drawn as 2, 6, 6, 8 cm).",
    steps=[
        r"Understand the question: we measure a friend's head, torso, arms and legs, write three ratios, and then draw a figure that keeps the same ratios.",
        r"Here is one worked example. Suppose the friend's head is $20 \text{ cm}$, torso $60 \text{ cm}$, arms $60 \text{ cm}$ and legs $80 \text{ cm}$ long.",
        r"Head : torso is $20 : 60$. Dividing both terms by $20$ gives $1 : 3$.",
        r"Torso : arms is $60 : 60$. Dividing both terms by $60$ gives $1 : 1$.",
        r"Torso : legs is $60 : 80$. Dividing both terms by $20$ gives $3 : 4$.",
        r"The idea for drawing: equivalent ratios are kept if every length is multiplied by the same factor. We choose the factor $\frac{1}{10}$.",
        r"Drawing lengths: head $20 \times \frac{1}{10} = 2 \text{ cm}$, torso $60 \times \frac{1}{10} = 6 \text{ cm}$, arms $60 \times \frac{1}{10} = 6 \text{ cm}$ and legs $80 \times \frac{1}{10} = 8 \text{ cm}$.",
        r"Draw a circle $2 \text{ cm}$ across for the head, and below it a torso $6 \text{ cm}$ long. Draw two arms $6 \text{ cm}$ long beside the torso and two legs $8 \text{ cm}$ long below it.",
        r"Check: $2 : 6 = 1 : 3$, $6 : 6 = 1 : 1$ and $6 : 8 = 3 : 4$, the same as the friend's ratios.",
        r"The drawing looks realistic because all lengths were changed by the same factor. If the legs alone were drawn $4 \text{ cm}$ long, they would look much too short.",
    ],
    answer=r"For this example head : torso is $1 : 3$, torso : arms is $1 : 1$ and torso : legs is $3 : 4$, and a figure with head $2 \text{ cm}$, torso $6 \text{ cm}$, arms $6 \text{ cm}$ and legs $8 \text{ cm}$ keeps these ratios; other measurements give other correct answers.",
)

# 7. Partner gets 5 counters
S["M4.S25.T25.C127"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: there are $12$ counters shared between you and your partner, and your partner gets $5$ of them. We have to find your number and the ratio.",
        r"All the counters are shared, so your counters and your partner's counters together make $12$.",
        r"Your counters: $12 - 5 = 7$.",
        r"Ratio of your partner's counters to yours: $5 : 7$.",
        r"The only common factor of $5$ and $7$ is $1$, so this ratio is already in simplest form.",
        r"The order matters: the ratio of your counters to your partner's counters would be $7 : 5$.",
        r"Check: $5 + 7 = 12$, which is the total number of counters.",
    ],
    answer=r"You get $7$ counters, and the ratio of your partner's counters to yours is $5 : 7$.",
)
