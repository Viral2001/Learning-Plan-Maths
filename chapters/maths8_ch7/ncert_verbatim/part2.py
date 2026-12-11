import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout"); from engine import L, Q, W

C = {}

BLANK = r"\underline{\hspace{2em}}"

# ------------------------------------------------------------------ Trairasika, the Rule of Three
RICE_SOLVE = [
    r"We can find that by dividing the terms $\frac{80}{120} = \frac{2}{3}$.",
    r"The number of students is reduced by a factor of $\frac{2}{3}$.",
]
RICE_END = [
    r"On multiplying the weight of rice by the same factor, we get,",
    r"$15 \times \frac{2}{3} = 10$.",
    r"So, the cook should make $10$ kg of rice on that day.",
]
CAR = r"A car travels $90$ km in $150$ minutes. If it continues at the same speed, what distance will it cover in $4$ hours?"
CAR_MODEL = [
    r"If it continues at the same speed, the ratio of the time taken should be proportional to the ratio of the distance covered.",
    r"$150 : 90 :: 4 : ?$",
]
CAR_UNITS = [
    r"No, because $150$ is in minutes, but $4$ is in hours. The second ratio should use the same units for time as the first ratio. Since $4$ hours is $240$ minutes, the right form is",
    r"$150 : 90 :: 240 : ?$",
]
CAR_SOLVE = [
    r"We can model this proportion as",
    r"$150 : 90 :: 240 : x$.",
    r"By cross multiplication, we get",
    r"$150 \times x = 240 \times 90$",
    r"Therefore, $x = \frac{240 \times 90}{150}$.",
    r"$= \frac{48 \times 3}{1} = 144$.",
    r"The distance covered by the car in $4$ hours is $144$ km.",
]

C["M3.S13.T13"] = [
    L("C48", [
        r"Note to the Teacher: In all these activities, encourage students to reason why their drawings are proportional.",
        r"Trairasika - The Rule of Three",
        r"For the mid-day meal in a school with $120$ students, the cook usually makes $15$ kg of rice. On a rainy day, only $80$ students came to school.",
        r"The ratio of the number of students to the amount of rice needs to be proportional.",
        r"So, $120 : 15 :: 80 : ?$",
    ] + RICE_SOLVE + RICE_END + [
        r"The situation above is a typical example of a problem where we need to use proportional reasoning to find a solution. Four quantities are linked proportionally, out of which three are known and we must find the fourth, unknown, quantity.",
    ]),
    L("C49", [
        r"To solve such problems, we can model two proportional ratios using algebraic notation as -",
        r"$a : b :: c : d$.",
        r"For these two ratios to be proportional, we know that term $c$ should be a multiple of term $a$ by a factor, say $f$, and term $d$ should be a multiple of term $b$ by the same factor $f$. So,",
        r"$c = fa \quad \ldots (1)$",
        r"$d = fb \quad \ldots (2)$",
        r"From $(1)$ and $(2)$, we can say that,",
        r"$f = \frac{c}{a}$ and $f = \frac{d}{b}$.",
        r"Therefore, $\frac{c}{a} = \frac{d}{b}$.",
        r"Multiplying both sides by $ab$, we get,",
        r"$ab \times \frac{c}{a} = ab \times \frac{d}{b}$",
        r"$\cancel{a}b \times \frac{c}{\cancel{a}} = a\cancel{b} \times \frac{d}{\cancel{b}}$",
        r"$bc = ad$ or $ad = bc$",
        r"Thus, when $a : b :: c : d$, then $ad = bc$. This is known as cross multiplication of terms.",
        r"Since $ad = bc$, we can show that",
        r"$d = \frac{bc}{a}$.",
        r"Two ratios are proportional if their terms are equal when cross multiplied. The fourth unknown quantity can be found through such cross multiplication.",
        r"In ancient India, Āryabhaṭa ($199$ CE) and others called such problems of proportionality Rule of Three problems. There were $3$ numbers given - the pramāṇa (measure - '$a$' in our case), the phala (fruit - '$b$' in our case), and the ichchhā (requisition - '$c$' in our case). To find the ichchhāphala (yield - '$d$' in our case), Āryabhaṭa says,",
        r"“Multiply the phala by the ichchhā and divide the resulting product by the pramāṇa.”",
        r"In other words, Āryabhaṭa says,",
        r"“pramāṇa : phala $::$ ichchhā : ichchhāphala,” therefore,",
        r"pramāṇa $\times$ ichchhāphala $=$ phala $\times$ ichchhā.",
        r"Thus,",
        r"$\text{ichchhāphala} = \frac{\text{phala} \times \text{ichchhā}}{\text{pramāṇa}}$.",
        r"Using the cross multiplication method proposed by Āryabhaṭa, ancient Indians solved complex problems that involved proportionality.",
    ]),
    L("C50", [
        r"A car travels $90$ km in $150$ minutes.",
    ] + CAR_MODEL + CAR_UNITS + [
        r"Discuss with your classmates and find the answer using different strategies.",
        r"Note to the Teacher: Instead of giving one 'method' to solve the problem of the distance, encourage students to reason out the answer through different strategies. They can use their understanding of equivalent fractions and equivalent ratios to find the answer.",
    ] + CAR_SOLVE),
    L("C51", [
        r"Two ratios are proportional if their terms are equal when cross multiplied. The fourth unknown quantity can be found through such cross multiplication.",
        r"“Multiply the phala by the ichchhā and divide the resulting product by the pramāṇa.”",
    ]),
]

C["M3.S14.T14"] = [
    Q(old=("C52", "C53"), label="Example 8", cov="7.4.ex8",
      q=[r"Example $8$: For the mid-day meal in a school with $120$ students, the cook usually makes $15$ kg of rice. On a rainy day, only $80$ students came to school. How many kilograms of rice should the cook make so that the food is not wasted?"],
      a=[r"The ratio of the number of students to the amount of rice needs to be proportional.",
         r"So, $120 : 15 :: 80 : ?$"] + RICE_SOLVE + RICE_END),
    Q(label="Example 8: the factor of change", cov="7.4.ex8_factor",
      q=[r"The ratio of the number of students to the amount of rice needs to be proportional.",
         r"So, $120 : 15 :: 80 : ?$",
         r"What is the factor of change in the first term?"],
      a=list(RICE_SOLVE)),
    Q(old=("C54", "C55"), label="Example 9", cov="7.4.ex9",
      q=[r"Example $9$: " + CAR],
      a=CAR_MODEL + [r"Since $4$ hours is $240$ minutes, the right form is", r"$150 : 90 :: 240 : ?$"] + CAR_SOLVE),
    Q(label="Example 9: is this the right way", cov="7.4.ex9_units",
      q=[CAR] + CAR_MODEL + [r"Is this the right way to formulate the question?"],
      a=list(CAR_UNITS)),
    Q(label="Example 9: the distance in 240 minutes", cov="7.4.ex9_distance",
      q=[r"A car travels $90$ km in $150$ minutes.",
         r"$150 : 90 :: 240 : ?$",
         r"How can you find the distance covered in $240$ minutes?"],
      a=[r"Discuss with your classmates and find the answer using different strategies."] + CAR_SOLVE),
]

# ------------------------------------------------------------------ Example 10: tea
TEA = r"A small farmer in Himachal Pradesh sells each $200$ g packet of tea for ₹$200$. A large estate in Meghalaya sells each $1$ kg packet of tea for ₹$800$."
TEA_RATIOS = [
    r"The ratio of weight to price of the Himachal tea is $200 : 200$.",
    r"What is the weight to price ratio of the Meghalaya tea? Is it $1 : 800$? This would not be appropriate, because we considered the weight in grams in the case of Himachal. So, the weight to price ratio is $1000 : 800$ in Meghalaya after we convert the weight to grams.",
    r"To check if the ratios are proportional, we need to see if both ratios are the same in their simplest forms.",
    r"The Himachal tea ratio in its simplest form is $1 : 1$.",
    r"The Meghalaya tea ratio in its simplest form is $5 : 4$.",
    r"So, the ratios are not proportional.",
]
TEA_PRICE = [
    r"To answer the question as to which tea is more expensive, we should compare the price of tea for the same weight in both places.",
    r"What is the price of $1$ kg of tea from Meghalaya? It is ₹$800$.",
    r"In Himachal, if $200$ g of tea costs rupees $200$, what is the cost of $1$ kg of tea?",
    r"Let us say that the price of $1$ kg of tea is $x$ rupees. $200$ g is $\frac{1}{5}$ of $1$ kg.",
    r"So, $\frac{1}{5} \times x = 200$.",
    r"Multiplying both sides by $5$, we get",
    r"$\frac{1}{5} \times x \times 5 = 200 \times 5$",
    r"$\frac{1}{\cancel{5}} \times x \times \cancel{5} = 1000$",
    r"$x = 1000$.",
    r"So, the cost of $1$ kg of tea is ₹$800$ in Meghalaya and ₹$1{,}000$ in Himachal Pradesh.",
    r"Therefore, the tea from Himachal Pradesh is more expensive.",
]

C["M3.S21.T21"] = [
    L("C81", [TEA] + TEA_RATIOS + [
        r"Note to the Teacher: Encourage a discussion on the more expensive tea, how they came to their conclusions and what the reasons for that tea being more expensive could be.",
    ] + TEA_PRICE),
    L("C83", [
        r"To check if the ratios are proportional, we need to see if both ratios are the same in their simplest forms.",
        r"To answer the question as to which tea is more expensive, we should compare the price of tea for the same weight in both places.",
    ]),
]

C["M3.S22.T22"] = [
    Q(old=("C84", "C85"), label="Example 10", cov="7.4.ex10",
      q=[r"Example $10$: " + TEA + r" Are the weight-to-price ratios in both places proportional? Which tea is more expensive?"],
      a=TEA_RATIOS + TEA_PRICE),
    Q(label="Example 10: which tea is more expensive", cov="7.4.ex10_which",
      q=[TEA,
         r"The Himachal tea ratio in its simplest form is $1 : 1$. The Meghalaya tea ratio in its simplest form is $5 : 4$. So, the ratios are not proportional.",
         r"Which tea is more expensive? Why?"],
      a=list(TEA_PRICE)),
]

C["M3.S15.T15"] = [
    W(old=("C56", "C57"), label="Activity 1", cov="7.4.act1",
      q=[r"Activity $1$: Take your favourite dish. Find out all the ingredients and their respective quantities needed to make the dish for your family. Suppose you are celebrating a festival and you want to invite $15$ guests. Find out the quantities of the ingredients required to cook the same dish for them."],
      steps=[r"List the ingredients your family needs. Suppose a family of $5$ uses $2$ cups of rice and $1$ cup of dal.",
             r"Find the factor of change from $5$ people to $15$ guests: $15 \div 5 = 3$.",
             r"Multiply every ingredient by the same factor: rice $2 \times 3 = 6$ cups, dal $1 \times 3 = 3$ cups.",
             r"Check: $2 : 1 :: 6 : 3$, so the dish keeps the same taste."],
      answer=r"Sample answer: For $15$ guests we need $6$ cups of rice and $3$ cups of dal, when a family of $5$ uses $2$ cups of rice and $1$ cup of dal."),
]

# ------------------------------------------------------------------ Figure it Out (page 170)
C["M3.S16.T16"] = [
    Q(old=("C58", "C59"), label="Figure it Out, page 170, Q1", cov="FiO2.q1", figure_it_out=True,
      q=[r"The Earth travels approximately $940$ million kilometres around the Sun in a year. How many kilometres will it travel in a week?"],
      a=[r"We have $52$ weeks in a year.",
         r"We know that $1$ million $= 10$ lakh",
         r"So $940$ million km $= 940{,}000{,}000$ km",
         r"So, $940000000 : 52$",
         r"Let $x$ be the number of kilometers it travels in a week then",
         r"$\frac{940000000}{52} = \frac{x}{1}$",
         r"or $x = 18076923$",
         r"Hence the Earth travels $18076923$ km in a week."]),
    Q(old=("C60", "C61"), label="Figure it Out, page 170, Q2", cov="FiO2.q2", figure_it_out=True,
      q=[r"A mason is building a house in the shape shown in the diagram. He needs to construct both the outer walls and the inner wall that separates two rooms. To build a wall of $10$-feet, he requires approximately $1450$ bricks. How many bricks would he need to build the house? Assume all walls are of the same height and thickness."],
      a=[r"Bricks required for $10$ ft wall $= 1450$",
         r"Than ratio is $10 : 1450$",
         r"Now total length of walls $= 12 + 12 + 12 + 15 + 9 + 15 + 9 + 9 + 9 + 6 = 108$ ft.",
         r"Let no. of bricks required be $x$,",
         r"Now $10 : 1450 :: 108 : x$",
         r"Or, $x = \frac{1450 \times 108}{10} = 15660$",
         r"Number of bricks required are $15660$."]),
]

# ------------------------------------------------------------------ speed and time
PUNEETH = r"Puneeth's father went from Lucknow to Kanpur in $2$ hours by riding his motorcycle at a speed of $50$ km/h."
PUNEETH_WHY = [
    r"Even though this problem looks similar to the previous problems, it cannot be solved using the Rule of Three!",
    "The time of travel would actually decrease when the speed increases. So this problem cannot be modelled as $50 : 2 :: 75 : " + BLANK + "$.",
]

C["M3.S17.T17"] = [
    L("C71", [PUNEETH] + PUNEETH_WHY),
    L("C72", [
        r"When we add (or subtract) the same number from the terms of a ratio, the ratio changes and is not necessarily proportional to the original ratio.",
        r"Even though this problem looks similar to the previous problems, it cannot be solved using the Rule of Three!",
    ]),
]

C["M3.S19.T19"] = [
    Q(old=("C75", "C76"), label="Puneeth's father: speed and time", cov="7.4.puneeth",
      q=[PUNEETH + r" If he drives at $75$ km/h, how long will it take him to reach Kanpur? Can we form this problem as a proportion -",
         "$50 : 2 :: 75 : " + BLANK + "$",
         r"Would it take Puneeth's father more time or less time to reach Kanpur? Think about it."],
      a=list(PUNEETH_WHY)),
]

# ------------------------------------------------------------------ Activity 2: shampoo
SHAMPOO_RATIOS = r"The ratio of the volume of a sachet to a small bottle is $6 : 180$. The ratio of their prices is $2 : 154$."

C["N4"] = [
    L("C82", [
        r"[[fig:shampoo_table]]",
        r"Let us compare the ratios for the sample table above.",
        SHAMPOO_RATIOS,
        r"Note to the Teacher: Give a project to students. Start by dividing the class into groups. Each group should go to one shop and collect prices for different measures of the same product. For example, they should note down the prices of $500$ g of rice, $1$ kg of rice, and $10$ kg of rice. They should make tables with measure sizes and prices, and present them to the rest of the class. They should discuss if the prices are proportional or not, and why.",
    ]),
]

C["M3.S23.T23"] = [
    W(label="Activity 2", cov="7.4.act2",
      q=[r"Activity $2$: Go to the market and collect the prices of different sizes of shampoo containers of the same shampoo and create a table like the one given below. See if the volume of shampoo is proportional to the price."],
      steps=[r"Use the sample table. Find the price of $1$ mL in each container.",
             r"Sachet: $2 \div 6 \approx 0.33$ rupees. Small bottle: $154 \div 180 \approx 0.86$ rupees.",
             r"Medium bottle: $276 \div 340 \approx 0.81$ rupees. Large bottle: $540 \div 1000 = 0.54$ rupees.",
             r"If the volume were proportional to the price, $1$ mL would cost the same in every container."],
      answer=r"Sample answer: In the sample table, the volume of shampoo is not proportional to the price, because $1$ mL costs a different amount in each container.",
      qfig="shampoo_table"),
    W(label="Activity 2: are the two ratios proportional", cov="7.4.act2_ratios",
      q=[SHAMPOO_RATIOS + r" Are these ratios proportional?"],
      steps=[r"Ratio of the volumes: $6 : 180 = 1 : 30$ (divide both terms by $6$).",
             r"Ratio of the prices: $2 : 154 = 1 : 77$ (divide both terms by $2$).",
             r"The two simplest forms are not the same."],
      answer=r"No, the ratios are not proportional."),
    W(label="Activity 2: why the prices are not proportional", cov="7.4.act2_why",
      q=[SHAMPOO_RATIOS,
         r"Why do you think that the ratio of the prices is not proportional to the ratio of the volumes?"],
      steps=[r"A small bottle holds $180 \div 6 = 30$ times as much shampoo as a sachet.",
             r"At the price of the sachet, it would cost $30 \times 2 = 60$ rupees, but it costs ₹$154$.",
             r"So the company does not fix the price by the volume alone."],
      answer=r"Sample answer: Sachets are priced low so that more people can afford to buy a little shampoo at a time, so the prices are not set in proportion to the volumes."),
    W(label="Activity 2: pros and cons of bottle sizes", cov="7.4.act2_discuss",
      q=[r"Discuss the pros and cons of different size bottles for the company and for customers. For reducing ecological footprint, what would you recommend to the company and to the customer?"],
      steps=[r"For the company: small packs reach more buyers, but they need more packing material for the same amount of shampoo. Large bottles need less packing, but fewer people can pay for one at once.",
             r"For customers: a sachet costs little at a time and is easy to carry, but it makes more waste. A large bottle makes less waste and, in the sample table, costs less for each mL than the small and medium bottles.",
             r"Less packing for each mL of shampoo means a smaller ecological footprint."],
      answer=r"Sample answer: The company should offer large bottles and refill packs at a fair price. Customers should buy a large bottle, or refill one, instead of buying many sachets."),
    W(label="Activity 2: other products", cov="7.4.act2_other",
      q=[r"Does the same occur for other products?",
         r"Make similar tables for other products in the market, capturing different prices for different measures of the same product, e.g., rice or atta (flour).",
         r"Observe the products for which the prices are proportional to the different measures.",
         r"Discuss in class the proportionality of prices to measures of the same product."],
      steps=[r"Note the prices of one product in different sizes. Suppose $1$ kg of rice costs ₹$60$ and $5$ kg of the same rice costs ₹$280$.",
             r"Find the price of $1$ kg in the bigger pack: $280 \div 5 = 56$ rupees.",
             r"$1$ kg costs $60$ rupees in one pack and $56$ rupees in the other, so these prices are not proportional to the measures.",
             r"If the $5$ kg pack cost $5 \times 60 = 300$ rupees, the prices would be proportional."],
      answer=r"Sample answer: Often yes. A bigger pack usually costs less for each kilogram, so its price is not proportional to its measure. Where the rate for each kilogram is the same for every quantity, the price is proportional."),
]
