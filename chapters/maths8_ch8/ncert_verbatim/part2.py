# -*- coding: utf-8 -*-
# Class 8 Chapter 8 (Fractions in Disguise): section 1.3 up to the Figure it Out on pages 19-20 (module M3).
import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout"); from engine import L, Q, W

EESHA_Q = r"Example $1$: Eesha scored $42$ marks out of $50$ on an English test and $70$ marks out of $80$ in a Science test. Since she lost only $8$ marks in English but $10$ marks in Science, she thinks she has done better at English. Reema does not agree! She argues that since Eesha has scored more marks in Science, she has done better at Science. Vishu thinks we cannot compare the scores because the maximum marks are different. Who do you think is correct?"
EESHA_A = [
    r"If the maximum marks are the same, the comparison becomes easier, isn’t it? For these kinds of comparisons, we need to convert both values to percentages.",
    r"English score as a percentage $= \frac{42}{50} \times 100 = 84\%$",
    r"Science score as a percentage $= \frac{70}{80} \times 100 = 87.5\%$.",
    r"The Science score (as a percentage) is higher than the English score (as a percentage). So, we can conclude that Eesha has scored better on the Science test.",
]

KYC_Q = r"Example $2$: Madhu and Madhav recently learnt about the importance of reading labels on processed food before purchase. They are at a shop to buy badam drink mix. They are looking at two products and wondering which has a larger share of badam. Can you figure it out? Which product uses a smaller proportion of food chemicals?"
KYC_HELP = [
    r"It is easier to compare the proportions of the ingredients if we convert them into percentages. For example,",
    r"DEF’s sugar content as a percentage of total weight $= \frac{99}{150} \times 100 = 66\%$.",
]

SAME_Q = [
    r"Example $3$: Do the following two statements mean the same thing?",
    r"(i) The population of this state in $1991$ is $165\%$ of that in $1961$.",
    r"(ii) The population of this state has increased by $65\%$ from $1961$ to $1991$.",
]
SAME_A = [
    r"Yes, both mean the same. Suppose $p$ is the population of the state in $1961$ and $q$ is the population of the state in $1991$.",
    r"Statement A implies,",
    r"$q = 165\%$ of $p$",
    r"$q = \frac{165}{100} \times p = 1.65p$",
    r"Statement B implies,",
    r"$q = p + 65\%$ of $p$",
    r"$q = p + 0.65 \times p = 1.65p$",
    r"In other words, the population of the state in $1991$ is $1.65$ times that in $1961$.",
]

PROFIT_Q = r"Example $4$: Find out the percentage profit Kishanlal made on this sweater."
KISHAN = r"Kishanlal (retailer) buys sweaters from a wholesaler at a price of ₹$300$ per sweater. The marked price he quotes his customers is ₹$480$. After bargaining, he sells this sweater at ₹$430$. Notice that the selling price is greater than the cost price, resulting in a profit of ₹$430$ $-$ ₹$300$ $=$ ₹$130$. If the selling price is less than the cost price, it will result in a loss."
PROFIT_INTRO = r"We shall consider the cost price to be $100\%$ to find out the percentage profit made with reference to the cost price. The following rough diagram describes this situation."
PROFIT_WORK = [
    r"The profit amount is ₹$130$.",
    r"The percentage profit is $\frac{130}{300} \times 100 = 43.3\%$.",
]

RICE_Q = r"Example $5$: The rice stock in Raghu’s provision store is getting old. He had purchased the rice at ₹$35$ per kg. To clear his stock, he sells $10$ kg rice for ₹$300$. Find out the percentage loss."
RICE_A = [
    r"The amount Raghu had paid towards buying the $10$ kg rice is ₹$350$. He sold it for ₹$300$.",
    r"The loss is ₹$350$ $-$ ₹$300$ $=$ ₹$50$.",
    r"The percentage loss is $\frac{50}{350} \times 100 = 14.29\%$.",
]

VASE_Q = r"Example $6$: Shyamala had procured decorative vases at ₹$2650$ per piece. One of the pieces was slightly damaged. She decides to sell it at a loss of $18\%$. How much will she get by selling this piece?"
VASE_A = [
    r"Two methods of solving this are shown.",
    r"With respect to the buying price being $100\%$, the selling price is $18\%$ less than the buying price. That is, the selling price would be $82\%$.",
    r"$82\%$ of $2650 = 0.82 \times 2650 = 2173$.",
    r"The loss amount is $18\%$ of $2650$.",
    r"That is, $\frac{18}{100} \times 2650 = 477$.",
    r"Reducing this from the buying price, $2650 - 477 = 2173$.",
    r"The sale amount of the damaged vase would be ₹$2173$.",
]

FIO = "Figure it Out (page 19), Q%s"
FIOB = "Figure it Out (page 20), Q%s"


CONTENT = {
    "M3.S8.T8": [
        L("C80", [r"1.3 Using Percentages", r"To Compare Proportions", EESHA_Q] + EESHA_A + [
            r"Know Your Contents (KYC)",
            KYC_Q,
            r"[[fig:badam_labels]]",
        ] + KYC_HELP + [
            r"“Maybe they should call it ‘Sugar drink mix’”",
            r"“Ya! It is very important to Know Your Contents.”",
            r"Do KYC!",
        ]),
        L("C81", [
            r"Percentage Increase or Decrease",
            r"Percentages are often used to describe the rate of change of quantities. For example,",
            r"1. Suppose the price of $1$ kg tomatoes $3$ years ago was ₹$30$, and the price now is ₹$42$. The increase in the price is ₹$12$.",
            r"Percentage increase $= \frac{\text{amount of increase}}{\text{original amount or base}} \times 100$",
            r"$= \frac{12}{30} \times 100 = 40\%$.",
            r"We say the price of tomatoes increased by $40\%$ over the last $3$ years.",
            r"2. The average footfall in this theater before COVID was $160$. Now it is just $100$. The decrease in the footfall is $60$.",
            r"Percentage decrease $= \frac{\text{amount of decrease}}{\text{original amount or base}} \times 100$",
            r"$= \frac{60}{160} \times 100 = 37.5\%$.",
            r"We say the footfall in this theater post-COVID has decreased by $37.5\%$.",
        ] + SAME_Q + SAME_A),
    ],
    "M3.S9.T9": [
        Q(old=("C82", "C83"), label="Example 1: Eesha's two scores", q=[EESHA_Q], a=EESHA_A),
        W(old=("C84", "C85"), label="Example 2: Know Your Contents", qfig="badam_labels",
          q=[KYC_Q],
          steps=KYC_HELP[:1] + [
              r"Badam in DEF: $\frac{12}{150} \times 100 = 8\%$. Badam in Zacni: $\frac{40}{400} \times 100 = 10\%$.",
              r"Food chemicals in DEF: $\frac{9}{150} \times 100 = 6\%$. Food chemicals in Zacni: $\frac{24}{400} \times 100 = 6\%$.",
          ],
          answer=r"Zacni has the larger share of badam ($10\%$ against $8\%$). Neither product uses a smaller proportion of food chemicals: it is $6\%$ in both."),
        W(old=None, label="Know Your Contents: complete the table", qfig=["badam_labels", "kyc_table"],
          q=[r"Complete this table by calculating the percentages to answer the questions:"],
          steps=[
              r"Divide the weight of each ingredient by the total weight of the product and multiply by $100$.",
              r"DEF (total $150$ g): sugar $\frac{99}{150} \times 100 = 66\%$, milk solids $\frac{30}{150} \times 100 = 20\%$, badam powder $\frac{12}{150} \times 100 = 8\%$, food chemicals $\frac{9}{150} \times 100 = 6\%$.",
              r"Zacni (total $400$ g): sugar $\frac{272}{400} \times 100 = 68\%$, milk solids $\frac{64}{400} \times 100 = 16\%$, badam powder $\frac{40}{400} \times 100 = 10\%$, food chemicals $\frac{24}{400} \times 100 = 6\%$.",
          ],
          answer=r"DEF: sugar $66\%$, milk solids $20\%$, badam powder $8\%$, food chemicals $6\%$." + "\n" + r"Zacni: sugar $68\%$, milk solids $16\%$, badam powder $10\%$, food chemicals $6\%$."),
        W(old=None, label="Know Your Contents: do the percentages add up to 100",
          q=[r"Check if the percentages of each product add up to $100$."],
          steps=[
              r"DEF: $66 + 20 + 8 + 6 = 100$.",
              r"Zacni: $68 + 16 + 10 + 6 = 100$.",
          ],
          answer=r"Yes, the percentages of each product add up to $100$."),
        Q(old=("C86", "C87"), label="Example 3: do the two statements mean the same", q=SAME_Q, a=SAME_A),
    ],
    "M3.S11.T11": [
        L("C96", [
            r"Profit and Loss",
            r"You may have the experience of buying something - snacks, groceries, clothes, toys, etc. Very often, the shopkeeper quotes a price and after some bargaining the customer pays the negotiated amount and buys the item(s). We call the price quoted by the shopkeeper the marked price (sometimes this can be the MRP of an item). The price the customer pays after a discount is called the selling price. Also, the price the shopkeeper paid to purchase that item is called the cost price. Let us see how these labels are relative to the context through an example.",
            r"The picture below shows the journey of a sweater from the manufacturer to the customer and what the cost price (CP), the marked price (MP), and the selling price (SP) mean in each step.",
            r"Manufacturing Unit $\rightarrow$ Wholesale Store: CP: ₹$230$, MP: ₹$255$, SP: ₹$253$",
            r"Wholesale Store $\rightarrow$ Retail Store: CP: ₹$253$, MP: ₹$310$, SP: ₹$300$",
            r"Retail Store $\rightarrow$ Customer: CP: ₹$300$, MP: ₹$480$, SP: ₹$430$",
            KISHAN,
        ]),
        L("C97", [PROFIT_Q, PROFIT_INTRO, r"[[fig:kishanlal_bar]]"] + PROFIT_WORK),
        L("C98", [RICE_Q] + RICE_A),
        L("C99", [VASE_Q] + VASE_A + [
            r"You have probably seen percentages mentioned when shops offer discounts! Do you know what $30\%$ off (or $30\%$ discount) means? It means that the shop is willing to reduce the price of the item by $30\%$.",
        ]),
        L("C100", [
            r"Suppose Kishanlal achieved a sales of ₹$80{,}000$ last month. Out of this, the amount he spent on buying these goods he sold last month was ₹$48{,}000$. The difference amount, ₹$80{,}000$ $-$ ₹$48{,}000$ $=$ ₹$32{,}000$, is called gross profit.",
            r"After deducting the other expenses he incurred (such as transport cost, employee’s salary, electricity bill, etc.) amounting to ₹$8{,}000$, the amount remaining is called net profit, which is ₹$32{,}000$ $-$ ₹$8{,}000$ $=$ ₹$24{,}000$.",
            r"Note: In this chapter, the term profit refers to gross profit.",
            r"Manisha sells fertiliser. She buys $50$ kg bags at ₹$500$ per bag. She sells it at ₹$750$ per bag making a profit of $\frac{250}{500} \times 100 = 50\%$.",
            r"Although, with respect to the ₹$750$ amount she has earned by selling a bag, the profit percentage is $\frac{250}{750} \times 100 = 33.33\%$.",
        ]),
        L("C101", [
            r"Profit percentage is calculated based on the price the goods bought when we want to know “How much profit did I make compared to what I invested in buying the goods?”.",
            r"Profit percentage is calculated based on the revenue (sales amount) when we want to know “How much (net) profit did I make on my overall revenue?”.",
            r"Suppose, in a month she made sales of ₹$1{,}50{,}000$. The cost of buying the goods was ₹$1{,}00{,}000$. So, the gross profit is ₹$50{,}000$. The monthly expenses amounted to ₹$5{,}000$. The net profit is ₹$45{,}000$. Out of monthly revenue (₹$1{,}50{,}000$), the net profit percentage is $\frac{45000}{150000} \times 100 = \frac{3}{10} \times 100 = 30\%$.",
        ]),
        L("C102", [
            r"Taxes",
            r"Tax rates, like the GST (Goods and Services Tax) rate or the Income Tax rates, are also specified as percentages. You may have noticed GST mentioned as part of bills. This means that the tax is part of the amount we pay and this amount goes to the government.",
        ]),
    ],
    "M3.S12.T12": [
        Q(old=("C104", "C105"), label="Example 4: Kishanlal's percentage profit",
          q=[KISHAN, PROFIT_Q], a=[PROFIT_INTRO] + PROFIT_WORK),
        W(old=("C106", "C107"), label="Profit of the wholesaler and the manufacturer",
          q=[r"Find the profit percentage of the wholesaler and the manufacturer."],
          steps=[
              r"Wholesaler: CP $=$ ₹$253$ and SP $=$ ₹$300$, so the profit is ₹$47$.",
              r"Profit percentage of the wholesaler $= \frac{47}{253} \times 100 \approx 18.58\%$.",
              r"Manufacturer: CP $=$ ₹$230$ and SP $=$ ₹$253$, so the profit is ₹$23$.",
              r"Profit percentage of the manufacturer $= \frac{23}{230} \times 100 = 10\%$.",
          ],
          answer=r"The wholesaler made a profit of about $18.58\%$ and the manufacturer made a profit of $10\%$."),
        W(old=("C108", "C109"), label="Shambhavi's notebooks: the selling price",
          q=[r"Shambhavi owns a stationery shop. She procures $200$ page notebooks at ₹$36$ per book. She sells them with a profit margin of $20\%$. Find the selling price."],
          steps=[
              r"The cost price ₹$36$ is $100\%$. With a profit of $20\%$, the selling price is $120\%$ of the cost price.",
              r"Selling price $= \frac{120}{100} \times 36 = 43.20$.",
          ],
          answer=r"The selling price is ₹$43.20$ per notebook."),
        W(old=("C110", "C111"), label="Shambhavi's crayon boxes: the cost price",
          q=[r"Shambhavi owns a stationery shop.",
             r"She sells crayon boxes at ₹$50$ per box with a profit margin of $25\%$. How much did Shambhavi buy them from the wholesaler?"],
          steps=[
              r"The selling price ₹$50$ is $125\%$ of the cost price.",
              r"Cost price $= 50 \times \frac{100}{125} = 40$.",
          ],
          answer=r"Shambhavi bought them at ₹$40$ per box."),
        Q(old=("C112", "C113"), label="Example 5: Raghu's old rice", q=[RICE_Q], a=RICE_A),
        W(old=None, label="Raghu's rice: the loss percentage per kg",
          q=[r"The rice stock in Raghu’s provision store is getting old. He had purchased the rice at ₹$35$ per kg. To clear his stock, he sells $10$ kg rice for ₹$300$.",
             r"Could we have just calculated the loss percentage per kg instead? Would it be the same?"],
          steps=[
              r"He sells $10$ kg for ₹$300$, so the selling price of $1$ kg is ₹$30$.",
              r"The loss on $1$ kg is ₹$35$ $-$ ₹$30$ $=$ ₹$5$.",
              r"The percentage loss is $\frac{5}{35} \times 100 \approx 14.29\%$.",
          ],
          answer=r"Yes. Calculated per kg, the loss percentage is the same, about $14.29\%$."),
        Q(old=("C114", "C115"), label="Example 6: Shyamala's damaged vase", q=[VASE_Q], a=VASE_A),
        W(old=None, label="Shyamala's vase: estimate and draw a rough diagram", afig="vase_estimate",
          q=[VASE_Q,
             r"Try making an estimate. Draw a rough diagram depicting the given situation."],
          steps=[
              r"$18\%$ is a little less than $20\%$, which is one-fifth.",
              r"One-fifth of ₹$2650$ is ₹$530$, so she loses a little less than ₹$530$ and gets a little more than ₹$2650$ $-$ ₹$530$ $=$ ₹$2120$.",
              r"In the rough diagram, the whole bar is the buying price ₹$2650$ ($100\%$). The selling price is the shorter part, $82\%$ of the bar, and the loss is the remaining $18\%$.",
          ],
          answer=r"Sample answer: She will get about ₹$2150$."),
        W(old=("C116", "C117"), label="Snehal's strawberries: the cost price",
          q=[r"Due to heavy rains, Snehal could not transport strawberries to Hyderabad from his farm in Panchgani. He sells some of his stock at ₹$80$ per kg with a $12\%$ loss. What is the cost price?"],
          steps=[
              r"With a loss of $12\%$, the selling price is $88\%$ of the cost price.",
              r"So $88\%$ of the cost price is ₹$80$.",
              r"Cost price $= 80 \times \frac{100}{88} \approx 90.91$.",
          ],
          answer=r"The cost price is about ₹$90.91$ per kg."),
        W(old=("C118", "C119"), label="The cooker at 35% discount",
          q=[r"A utensil store is offering a $35\%$ discount on the cooker with an MRP ₹$1800$. What is the selling price? If the cost price was ₹$900$, what is the percentage profit made after the sale?"],
          steps=[
              r"After a discount of $35\%$, the selling price is $65\%$ of the MRP.",
              r"Selling price $= \frac{65}{100} \times 1800 = 1170$.",
              r"Profit $=$ ₹$1170$ $-$ ₹$900$ $=$ ₹$270$.",
              r"Percentage profit $= \frac{270}{900} \times 100 = 30\%$.",
          ],
          answer=r"The selling price is ₹$1170$ and the profit is $30\%$."),
        W(old=("C120", "C121"), label="Taxes: check the bill",
          q=[r"Check if the calculations are correct in the bill shown."],
          steps=[
              r"Amount for $3$ CFL bulbs $= 3 \times 150 = 450$, which is the Sub Total.",
              r"CGST $= 9\%$ of $450 = 40.50$. SGST $= 9\%$ of $450 = 40.50$.",
              r"Total $= 450 + 40.50 + 40.50 = 531$.",
          ],
          answer=r"Yes, all the calculations in the bill are correct. The total is ₹$531.00$."),
        W(old="C103", label="Try This: bills from home",
          q=[r"You may share any bills you have at home with the class. Observe the different elements present in the bills. Are there any similarities or differences in these bills?"],
          steps=[
              r"Look for the name of the shop, the date, the items, their quantity and price, the sub total, the taxes and the total.",
              r"Compare two bills, for example a grocery bill and a restaurant bill.",
              r"Check one tax line: find that per cent of the amount on which it is charged.",
          ],
          answer=r"Sample answer: The bills are alike because each shows the shop’s name, the date, the items bought, their prices and the total amount. They differ in the items and in the tax rates, and some bills also show a discount."),
    ],
    "M3.S13.T13": [
        W(old=("C122", "C123"), figure_it_out=True, label=FIO % "1",
          q=[r"If a shopkeeper buys a geometry box for ₹$75$ and sells it for ₹$110$, what is his profit margin with respect to the cost?"],
          steps=[
              r"Profit $=$ ₹$110$ $-$ ₹$75$ $=$ ₹$35$.",
              r"Profit margin with respect to the cost $= \frac{35}{75} \times 100 \approx 46.67\%$.",
          ],
          answer=r"His profit margin is about $46.67\%$."),
        W(old=("C124", "C125"), figure_it_out=True, label=FIO % "2",
          q=[r"I am a carpenter and I make chairs. The cost of materials for a chair is ₹$475$ and I want to have a profit margin of $50\%$. At what price should I sell a chair?"],
          steps=[
              r"The profit is $50\%$ of ₹$475$, which is ₹$237.50$.",
              r"Selling price $= 475 + 237.50 = 712.50$.",
          ],
          answer=r"The chair should be sold for ₹$712.50$."),
        W(old=("C126", "C127"), figure_it_out=True, label=FIO % "3",
          q=[r"The total sales of a company (also called revenue) was ₹$2.5$ crore last year. They had a healthy profit margin of $25\%$. What was the total expenditure (costs) of the company last year?"],
          steps=[
              r"Here the profit margin is taken on the revenue (sales).",
              r"Profit $= 25\%$ of ₹$2.5$ crore $=$ ₹$0.625$ crore.",
              r"Expenditure $=$ Revenue $-$ Profit $= 2.5 - 0.625 = 1.875$ crore.",
              r"If the margin of $25\%$ is taken on the costs instead, then $125\%$ of the costs is ₹$2.5$ crore, and the costs are ₹$2$ crore.",
          ],
          answer=r"The total expenditure was ₹$1.875$ crore, taking the profit margin on the revenue. (Taken on the costs, it is ₹$2$ crore.)"),
        W(old=("C128", "C129"), figure_it_out=True, label=FIO % "4",
          q=[r"A clothing shop offers a $25\%$ discount on all shirts. If the original price of a shirt is ₹$300$, how much will Anwar have to pay to buy this shirt?"],
          steps=[
              r"After a $25\%$ discount, Anwar pays $75\%$ of the original price.",
              r"$\frac{75}{100} \times 300 = 225$.",
          ],
          answer=r"Anwar will have to pay ₹$225$."),
        W(old=("C88", "C89"), figure_it_out=True, label=FIO % "5",
          q=[r"The petrol price in $2015$ was ₹$60$ and ₹$100$ in $2025$. What is the percentage increase in the price of petrol?",
             r"(i) $50\%$ (ii) $40\%$ (iii) $60\%$ (iv) $66.66\%$ (v) $140\%$ (vi) $160.66\%$"],
          steps=[
              r"Increase in price $=$ ₹$100$ $-$ ₹$60$ $=$ ₹$40$.",
              r"Percentage increase $= \frac{40}{60} \times 100 \approx 66.67\%$, which is the option written as $66.66\%$.",
          ],
          answer=r"(iv) $66.66\%$"),
        W(old=("C130", "C131"), figure_it_out=True, label=FIOB % "3",
          q=[r"Samson bought a car for ₹$4{,}40{,}000$ after getting a $15\%$ discount from the car dealer. What was the original price of the car?"],
          steps=[
              r"After a $15\%$ discount, Samson paid $85\%$ of the original price.",
              r"So $85\%$ of the original price is ₹$4{,}40{,}000$.",
              r"Original price $= 440000 \times \frac{100}{85} \approx 517647$.",
          ],
          answer=r"The original price of the car was about ₹$5{,}17{,}647$."),
        W(old=("C132", "C133"), figure_it_out=True, label=FIOB % "4",
          q=[r"$1600$ people voted in an election and the winner got $500$ votes. What percent of the total votes did the winner get? Can you guess the minimum number of candidates who stood for the election?"],
          steps=[
              r"The winner’s share is $\frac{500}{1600} \times 100 = 31.25\%$.",
              r"The other candidates together got $1600 - 500 = 1100$ votes, and each of them got fewer than $500$.",
              r"Two others could get at most $499 + 499 = 998$ votes, which is less than $1100$. So there must be at least three others, for example with $499$, $499$ and $102$ votes.",
          ],
          answer=r"The winner got $31.25\%$ of the votes. At least $4$ candidates stood for the election."),
        W(old=("C90", "C91"), figure_it_out=True, label=FIOB % "5",
          q=[r"The price of $1$ kg of rice was ₹$38$ in $2024$. It is ₹$42$ in $2025$. What is the rate of inflation? (Inflation is the percentage increase in prices.)"],
          steps=[
              r"Increase in price $=$ ₹$42$ $-$ ₹$38$ $=$ ₹$4$.",
              r"Percentage increase $= \frac{4}{38} \times 100 \approx 10.53\%$.",
          ],
          answer=r"The rate of inflation is about $10.53\%$."),
        W(old=("C134", "C135"), figure_it_out=True, label=FIOB % "6",
          q=[r"A number increased by $20\%$ becomes $90$. What is the number?"],
          steps=[
              r"After an increase of $20\%$, the number becomes $120\%$ of itself.",
              r"So $120\%$ of the number is $90$.",
              r"The number $= 90 \times \frac{100}{120} = 75$.",
          ],
          answer=r"The number is $75$."),
        W(old=("C136", "C137"), figure_it_out=True, label=FIOB % "7",
          q=[r"A milkman sold two buffaloes for ₹$80{,}000$ each. On one of them, he made a profit of $5\%$ and on the other a loss of $10\%$. Find his overall profit or loss."],
          steps=[
              r"First buffalo: $105\%$ of its cost price is ₹$80{,}000$, so the cost price is $80000 \times \frac{100}{105} \approx 76190.48$.",
              r"Second buffalo: $90\%$ of its cost price is ₹$80{,}000$, so the cost price is $80000 \times \frac{100}{90} \approx 88888.89$.",
              r"Total cost price is about ₹$1{,}65{,}079.37$ and total selling price is ₹$1{,}60{,}000$.",
              r"Loss $\approx 165079.37 - 160000 = 5079.37$.",
              r"Loss percentage $\approx \frac{5079.37}{165079.37} \times 100 \approx 3.08\%$.",
          ],
          answer=r"He made an overall loss of about ₹$5079$ (about $3.08\%$)."),
        W(old=("C92", "C93"), figure_it_out=True, label=FIOB % "8",
          q=[r"The population of elephants in a national park increased by $5\%$ in the last decade. If the population of the elephants last decade is $p$, the population now is",
             r"(i) $p \times 0.5$ (ii) $p \times 0.05$ (iii) $p \times 1.5$",
             r"(iv) $p \times 1.05$ (v) $p + 1.50$"],
          steps=[
              r"The population now is $p$ and $5\%$ of $p$ more.",
              r"$p + 0.05p = 1.05p$.",
          ],
          answer=r"(iv) $p \times 1.05$"),
        W(old=("C94", "C95"), figure_it_out=True, label=FIOB % "9",
          q=[r"Which of the following statement(s) mean the same as - “The demand for cameras has fallen by $85\%$ in the last decade”?",
             r"(i) The demand now is $85\%$ of the demand a decade ago.",
             r"(ii) The demand a decade ago was $85\%$ of the demand now.",
             r"(iii) The demand now is $15\%$ of the demand a decade ago.",
             r"(iv) The demand a decade ago was $15\%$ of the demand now.",
             r"(v) The demand a decade ago was $185\%$ of the demand now.",
             r"(vi) The demand now is $185\%$ of the demand a decade ago."],
          steps=[
              r"Falling by $85\%$ means that $100\% - 85\% = 15\%$ of the earlier demand is left.",
              r"So the demand now is $15\%$ of the demand a decade ago. That is statement (iii).",
              r"Check with $100$ cameras a decade ago and $15$ now: the demand a decade ago is about $667\%$ of the demand now, so (v) is not the same. The other statements do not fit these numbers either.",
          ],
          answer=r"Only statement (iii) means the same."),
    ],
}
