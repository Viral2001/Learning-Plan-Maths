# -*- coding: utf-8 -*-
# Class 8 Chapter 10 (Part II, Chapter 3), Proportional Reasoning-2: word for word with the NCERT chapter.
# This PDF has no NCERT answer pages: answers are the chapter's own text (Q) or written step by step (W).

BOOK_PAGES = (1, 15)

PLAN = {
    # 3.1 A Quick Recap, 3.2 Ratios in Maps, 3.3 Ratios with More than 2 Terms
    "M1": ["M1.S1.T1", "M1.S2.T2", "N1", "M1.S3.T3", "M1.S4.T4"],
    # 3.4 Dividing a Whole in a Given Ratio, 3.5 A Slice of the Pie
    "M2": ["M2.S6.T6", "M2.S7.T7", "M2.S8.T8", "M2.S9.T9", "N2", "M2.S10.T10"],
    # 3.6 Inverse Proportions, chapter-end Figure it Out, Summary
    "M3": ["M3.S12.T12", "M3.S13.T13", "M3.S14.T14", "M3.S15.T15", "M3.S16.T16", "M3.S17.T17", "M3.S18.T18",
           "M3.S19.T19"],
}

NEW_TOPICS = {
    "N1": {"name": "Questions: Proportionality and Ratios in Maps", "like": "M1.S4.T4", "kind": "questions"},
    "N2": {"name": "Questions: A Slice of the Pie", "like": "M2.S7.T7", "kind": "questions"},
}

# ------------------------------------------------------------------ text used both in a lesson and in an answer
IDLI_SETUP = (r"Viswanath made idlis by mixing $6$ cups of rice with $3$ cups of urad dal, while Puneet made idlis by "
              r"mixing $4$ cups of rice with $2$ cups of urad dal.")
IDLI_ANS = [
    r"Viswanath's mixture can be represented as $6 : 3$ and Puneet's mixture as $4 : 2$.",
    r"Recall that, to verify that these two ratios are proportional, we can use the cross-multiplication method:",
]
IDLI_ANS_2 = (r"The two products are the same ($12$). So, the two ratios are proportional. It is likely that the idlis "
              r"would taste the same, if all the other ingredients are proportional too!")

RF_ANS = [
    r"A Representative Fraction (RF) is an expression that shows the ratio between a distance on the map and the corresponding actual distance on the ground.",
    r"For example, if the ratio on a map is $1 : 60{,}00{,}000$, that means a distance of $1$ cm on the map is equivalent to a geographical distance of $60{,}00{,}000$ cm. Remember, this is geographical distance and not road distance!",
]

SPICE_INTRO = (r"Viswanath is experimenting with a spice mix powder. He makes the powder by grinding $8$ spoons of "
               r"coriander seeds, $4$ red chillies, $2$ spoons of toor dal, and $1$ spoon of fenugreek (methi) seeds. "
               r"For his spice mix powder, the ratio of coriander seeds to red chillies to toor dal to fenugreek seeds is")
SPICE_ANS = [
    r"For Puneet's spice mix powder to be similar to Viswanath's, the ratio of all the ingredients should be the same as Viswanath's spice mix powder. Puneet has only $2$ red chillies. He has half the number of chillies that Viswanath used in his mixture. So, the quantity of the other ingredients should also be reduced to half.",
    r"Thus, Puneet should add $4$ spoons of coriander seeds, $2$ red chillies, $1$ spoon of toor dal, and half a spoon of fenugreek seeds. The ratio is",
    r"$4 : 2 : 1 : 0.5$.",
]

EX1_Q = (r"To make a special shade of purple, paint must be mixed in the ratio, Red : Blue : White $:: 2 : 3 : 5$. If "
         r"Yasmin has $10$ litres of white paint, how many litres of red and blue paint should she add to get the same "
         r"shade of purple?")
EX1_SO = (r"So, the purple paint will have $4$ litres of red, $6$ litres of blue, and $10$ litres of white paint.")
EX1_ANS = [
    r"In the ratio $2 : 3 : 5$, the white paint corresponds to $5$ parts.",
    r"If $5$ parts is $10$ litres, $1$ part is $10 \div 5 = 2$ litres.",
    r"Red $= 2$ parts $= 2 \times 2 = 4$ litres.",
    r"Blue $= 3$ parts $= 3 \times 2 = 6$ litres.",
    EX1_SO,
]
TOTAL_ANS = r"The total volume of purple paint is $4 + 6 + 10 = 20$ litres."

EX2_Q = (r"Cement concrete is a mixture of cement, sand, and gravel, and is widely used in construction. The ratio of "
         r"the components in the mixture varies depending on how strong the structure needs to be. For structures that "
         r"need greater strength like pillars, beams, and roofs, the ratio is $1 : 1.5 : 3$, and the construction is "
         r"also reinforced with steel rods. Using this ratio, if we have $3$ bags of cement, how many bags of concrete "
         r"mixture can we make?")
EX2_ANS = [
    r"The concrete mixture is in the ratio",
    r"Bags of cement : bags of sand : bags of gravel $:: 1 : 1.5 : 3$.",
    r"If we have $3$ bags of cement, we have to multiply the other terms by $3$. So, the ratio is",
    r"cement : sand : gravel $:: 3 : 4.5 : 9$.",
    r"In total, we have $3 + 4.5 + 9 = 16.5$ bags of concrete.",
]

EX3_Q = (r"For some construction, $110$ units of concrete are needed. How many units of cement, sand, and gravel are "
         r"needed if these are to be mixed in the ratio $1 : 1.5 : 3$?")
EX3_ANS = [
    r"For $1$ unit of cement, we need to add $1.5$ units of sand and $3$ units of gravel. Together, they add up to $5.5$ units of concrete. We need to do this $20$ times ($110 \div 5.5 = 20$) to get $110$ units of concrete. So each term has to be multiplied by $20$.",
    r"$1 \times 20 = 20$ units of cement,",
    r"$1.5 \times 20 = 30$ units of sand, and",
    r"$3 \times 20 = 60$ units of gravel.",
    r"So, we need $20$ units of cement, $30$ units of sand, and $60$ units of gravel to make the concrete.",
]

EX4_Q = (r"You get a particular shade of purple paint by mixing red, blue, and white paint in the ratio $2 : 3 : 5$. "
         r"If you need $50$ ml of purple paint, how many ml of red, blue, and white paint will you mix together?")
EX4_ANS = [
    r"Red paint $= 50 \times \frac{2}{(2 + 3 + 5)} = 50 \times \frac{2}{10} = 10$ ml.",
    r"Blue paint $= 50 \times \frac{3}{(2 + 3 + 5)} = 50 \times \frac{3}{10} = 15$ ml.",
    r"White paint $= 50 \times \frac{5}{(2 + 3 + 5)} = 50 \times \frac{5}{10} = 25$ ml.",
]

EX5_Q = r"Construct a triangle with angles in the ratio $1 : 3 : 5$."
EX5_ANS = [
    r"We know that the sum of the angles in a triangle is $180^\circ$. So the angles are",
    r"$\angle A = 180^\circ \times \frac{1}{(1 + 3 + 5)} = 180^\circ \times \frac{1}{9} = 20^\circ$.",
    r"$\angle B = 180^\circ \times \frac{3}{(1 + 3 + 5)} = 180^\circ \times \frac{3}{9} = 60^\circ$.",
    r"$\angle C = 180^\circ \times \frac{5}{(1 + 3 + 5)} = 180^\circ \times \frac{5}{9} = 100^\circ$.",
]

GRADE_INTRO = r"Let us try to create this pie chart. Here is a table showing the grades scored by students:"
GRADE_TABLE = [r"Grade: A, B, C, D, E", r"Students: $12$, $10$, $8$, $6$, $4$"]
MARK_ANS = (r"To mark a slice in the pie chart, the angle corresponding to a grade should be proportional to the number "
            r"of students who have scored that grade. The total angle in a circle is $360^\circ$. So, we need to divide "
            r"$360$ in the ratio of $12 : 10 : 8 : 6 : 4$.")
SIMPLEST_ANS = [
    r"We can use the same procedure we used to reduce a ratio with two terms to its simplest form. We divide all the terms by their HCF to get the simplest form.",
    r"In this example, $2$ is the HCF of the terms. We get the simplest form by dividing all the terms by $2$. The ratio becomes $6 : 5 : 4 : 3 : 2$.",
]

WORKERS_Q = r"If $5$ workers can move $4500$ bricks in a day, how many workers are needed to move $18000$ bricks in a day?"
WORKERS_ANS = [
    r"This can be represented as a statement of proportionality — $4500 : 18000 :: 5 : x$. We can find the value of $x$ by",
    r"$x = \frac{18000 \times 5}{4500} = 20$",
    r"Thus, the number of workers needed are $20$.",
]

TRIP_Q = (r"Puneeth's father went from Lucknow to Kanpur in $3$ hours by riding his motorcycle at a speed of $30$ km/h. "
          r"If he takes a car instead and drives at $60$ km/h, how long will it take him to reach Kanpur?")
TRIP_TABLE_INTRO = r"The following table shows the time taken to travel from Lucknow to Kanpur using different modes of transport:"
TRIP_TABLE = [
    r"Walk, Bicycle, Motorcycle, Car",
    r"Speed (km/h): $5$, $15$, $30$, $60$",
    r"Time (in hours): $18$, $6$, $3$, $1.5$",
]
TRIP_NOTICE = r"From this table, we notice that when the speed increases, the time taken to travel the same distance decreases."
RATE_ANS = (r"Going by bicycle is $3$ times faster than walking ($15 \div 5$). The speed has increased $3$ times. The "
            r"travel time has decreased $3$ times too ($18 \div 6$). The speed has increased by the same factor by which "
            r"the travel time has decreased.")

EX3R_Q = (r"$20$ workers take $4$ days to complete laying a road. How many days will $10$ workers take to complete "
          r"laying the same length of road?")
EX3R_ANS = [
    r"If we decrease the number of workers, then the number of days to complete the work will increase by the same factor. So these quantities are inversely proportional. So, $x_1y_1 = x_2y_2$.",
    r"Thus, $20 \times 4 = 10 \times y_2$",
    r"$y_2 = \frac{20 \times 4}{10} = 8$.",
    r"It will take $8$ days for $10$ workers to complete the work.",
]

PUMPS_Q = r"$2$ pumps can fill a tank in $18$ hours. How much time will it take to fill the tank if we add $2$ more pumps of the same kind?"
PUMPS_ANS = [
    r"If we add $2$ more pumps, we will have $4$ pumps. Let us denote the time taken to fill the tank with $4$ pumps by $x$. If we increase the number of pumps by $n$, then the time taken to fill the tank will decrease by the same factor $n$, so the quantities are inversely proportional. Since the quantities are inversely proportional, the product remains constant. So,",
    r"$2 \times 18 = 4 \times x$.",
    r"$x = \frac{2 \times 18}{4} = 9$.",
    r"It will take $9$ hours to fill the tank.",
]

FOOD_Q = (r"A school has food provisions to feed $80$ students for $15$ days. If $20$ more students join the school, "
          r"for how many days will the provisions last?")
FOOD_ANS = [
    r"More students $\rightarrow$ fewer days the provisions will last. The quantities are inversely proportional. If $x$ is the number of days,",
    r"$80 \times 15 = 100 \times x$.",
    r"$x = \frac{80 \times 15}{100} = 12$.",
    r"The provisions will last for only $12$ days.",
]

VEG_Q = (r"If Ram takes $1$ hour to cut a given quantity of vegetables and Shyam takes $1.5$ hours to cut the same "
         r"quantity of vegetables, how much time will they take to cut the vegetables if they do it together?")
VEG_THEREFORE = r"Therefore, to complete $\frac{5}{3}$ units of work, it takes them $1$ hour if they work together."
VEG_HOW = r"How much time will it take them to complete $1$ unit of work?"
VEG_WHICH = r"Is the quantity of work and time taken to complete it directly or inversely proportional?"
VEG_DIRECT = [
    r"It is directly proportional. So, this can be represented as",
    r"$\frac{5}{3} : 1 :: 1 : x$ where $x$ is the time taken.",
]
VEG_SOLVE = [
    r"Since it is a direct proportion, we know that",
    r"$\frac{5}{3} \times x = 1 \times 1$",
    r"$x = \frac{1 \times 1}{\frac{5}{3}} = \frac{1}{\frac{5}{3}} = \frac{3}{5}$.",
    r"If they cut the vegetables together, they will finish in $\frac{3}{5}$ hours.",
]
VEG_ANS = [
    r"Consider the work done to cut the given quantity of vegetables as $1$ unit of work. Let us figure out the work done by each person in $1$ hour.",
    r"• Ram finishes the work in $1$ hour, so in $1$ hour he does $1$ unit of work.",
    r"• Shyam finishes the work in $1.5$ hours, so in $1$ hour he does $\frac{1}{1.5} = \frac{2}{3}$ units of work.",
    r"So, the work done by both in $1$ hour is $1 + \frac{2}{3} = \frac{5}{3}$ units of work.",
    VEG_THEREFORE + " " + VEG_HOW,
    VEG_WHICH,
] + VEG_DIRECT + VEG_SOLVE

SUMMARY_1 = r"Ratios in the form $a : b : c : d : \cdots$ indicate that for every $a$ units of the first quantity, there are $b$ units of the second quantity, $c$ units of the third quantity, and so on."
SUMMARY_2 = r"If $x$ is divided into many parts in the ratio $p : q : r : s : \cdots$, then the quantity of the first part is $x \times \frac{p}{(p + q + r + s + \cdots)}$, the quantity of the second part is $x \times \frac{q}{(p + q + r + s + \cdots)}$, and so on."
SUMMARY_3 = r"Two quantities are directly proportional when they both change by the same factor, and their quotient remains the same. For example, if $x$ and $y$ are two quantities that are directly proportional, and $(x_1, x_2, x_3, \ldots)$ and $(y_1, y_2, y_3, \ldots)$ are the corresponding values of $x$ and $y$, then $\frac{x_1}{y_1} = \frac{x_2}{y_2} = \frac{x_3}{y_3} = \cdots = k$, where $k$ is a constant."
SUMMARY_4 = r"Quantities are inversely proportional if, when one quantity changes by a factor $n$, the other quantity changes by the inverse $\frac{1}{n}$. For example, if $x$ and $y$ are two quantities that are inversely proportional, and $(x_1, x_2, x_3, \ldots)$ and $(y_1, y_2, y_3, \ldots)$ are the corresponding values of $x$ and $y$, then $x_1y_1 = x_2y_2 = x_3y_3 = \cdots = n$, where $n$ is a constant."

CONTENT = {
    # ================================================================ 3.1
    "M1.S1.T1": [
        L("C1", [
            r"3.1 Proportionality — A Quick Recap",
            r"In an earlier chapter, we explored proportional relationships between quantities and we used the ratio notation to represent such relationships. When two or more related quantities change by the same factor, we call that relationship a proportional relationship. For example, idli batter is made by mixing rice and urad dal. The proportion of these two can have regional variations. One of the proportions used is: for $2$ cups of rice, we add $1$ cup of urad dal. We represent this relationship using the ratio notation $2 : 1$.",
        ]),
    ],
    # ================================================================ 3.1 idli, 3.2 maps
    "M1.S2.T2": [
        L("C2", [IDLI_SETUP] + IDLI_ANS + [
            r"[[fig:cross_mult]]",
            IDLI_ANS_2,
            r"In general, we can say that two ratios $a : b$ and $c : d$ are proportional if",
            r"$a \times d = b \times c$, or",
            r"$\frac{a}{c} = \frac{b}{d}$.",
        ]),
        L("C3", [r"3.2 Ratios in Maps"] + RF_ANS + [
            r"Convert $60{,}00{,}000$ cm to kilometres.",
            r"It is $60$ km. Verify this.",
        ]),
        L("C8", [
            r"Note to the Teacher: Bring maps and atlases to the classroom and encourage students to observe the scale given as a ratio (usually in the lower right corner) on the map. Use the maps and atlases in the library and ask students to find the geographical distances between two locations on the map that are of local interest. Ask them to verify with each other if they get similar distances and to find the reasons if the distances are very different.",
        ]),
    ],
    "N1": [
        Q(old=None, label="Idli batter: would their idlis taste the same?", cov="3.1.Q_idli",
          q=[IDLI_SETUP + r" If cooked in the same way, would their idlis taste the same?"],
          a=IDLI_ANS + [IDLI_ANS_2], afig="cross_mult"),
        Q(old=None, label="Maps: what does RF 1 : 60,00,000 mean?", cov="3.2.Q_RF",
          q=[r"Have you noticed that in many maps there is a ratio given, usually in the lower right corner of the map? It usually contains $1$ and a very large number, such as $1 : 60{,}00{,}000$. What does RF $1 : 60{,}00{,}000$ mean? What does it indicate? Can you guess?"],
          a=RF_ANS),
        Q(old="C7", label="Maps: convert 60,00,000 cm to kilometres", cov="3.2.Q_convert",
          q=[r"Convert $60{,}00{,}000$ cm to kilometres."],
          a=[r"It is $60$ km. Verify this."]),
        W(old="C6", label="Maps: distances between the cities", cov="3.2.Q_distances",
          q=[r"Using the map above, can you find the geographical distance between Bengaluru and Chennai? Also, find the geographical distance between Mangaluru and Chennai.",
             r"[Hint: Use a ruler to find the distance between the cities on the map. Then, use the ratio given on the map to find the actual geographical distance.]"],
          steps=[
              r"The ratio on the map is $1 : 60{,}00{,}000$, so $1$ cm on the map stands for $60{,}00{,}000$ cm, which is $60$ km.",
              r"Measured with a ruler on the map as printed in the book, Bengaluru to Chennai is about $2.4$ cm and Mangaluru to Chennai is about $4.9$ cm.",
              r"Using the ratio: $2.4 \times 60 = 144$ km and $4.9 \times 60 = 294$ km.",
              r"The map says 'Map not to scale', so these values come out too small. The real geographical distances are about $290$ km and $590$ km. On a map drawn exactly to $1 : 60{,}00{,}000$, the lengths would be about $4.8$ cm and $9.8$ cm.",
          ],
          answer=r"Sample answer: Multiply each length in cm on the map by $60$ km. The geographical distance is about $290$ km from Bengaluru to Chennai and about $590$ km from Mangaluru to Chennai. Lengths measured on a map that is not to scale give different values."),
        W(old="C5", label="Maps: the same cities on maps with different scales", cov="3.2.Q_other_maps",
          q=[r"Try to find the distances between the same two pairs of cities with different maps that have different scales (ratios). Do they all give the same geographical distance, approximately?"],
          steps=[
              r"Take a map with ratio $1 : 1{,}00{,}00{,}000$. Here $1$ cm stands for $100$ km. Bengaluru to Chennai measures about $2.9$ cm, giving $2.9 \times 100 = 290$ km. Mangaluru to Chennai measures about $5.9$ cm, giving $5.9 \times 100 = 590$ km.",
              r"Take another map with ratio $1 : 30{,}00{,}000$. Here $1$ cm stands for $30$ km. Bengaluru to Chennai measures about $9.7$ cm, giving $9.7 \times 30 = 291$ km. Mangaluru to Chennai measures about $19.6$ cm, giving $19.6 \times 30 = 588$ km.",
              r"The lengths on the two maps are different, but each length is multiplied by the scale of its own map.",
          ],
          answer=r"Sample answer: Yes, maps with different scales give approximately the same geographical distance, if each map is drawn to its scale. If two results are very different, one map is not to scale or a length was measured wrongly."),
        W(old="C4", label="Map Making Activity: a sketch of the classroom", cov="3.2.map_activity",
          q=[r"Map Making Activity: Guide students to make a sketch of their classroom with an accurate scale (ratio of $1 : 50$). They should mark the location of various objects in the classroom like the teacher's desk, blackboard, fans and lights, according to scale. Students can use appropriate symbols to represent different objects like fans, lights, tables, chairs, and so on."],
          steps=[
              r"A ratio of $1 : 50$ means that $1$ cm on the sketch stands for $50$ cm in the classroom. So divide every real length in cm by $50$.",
              r"Suppose the classroom is $8$ m long and $6$ m wide. The length on the sketch is $800 \div 50 = 16$ cm and the width is $600 \div 50 = 12$ cm.",
              r"A teacher's desk $150$ cm long is drawn $150 \div 50 = 3$ cm long. A blackboard $300$ cm long is drawn $300 \div 50 = 6$ cm long.",
              r"Measure how far each object is from two walls, divide these distances by $50$ as well, and mark the object there. Use a symbol for each fan, light, table and chair.",
          ],
          answer=r"Sample answer: For a classroom $8$ m by $6$ m, the sketch is a $16$ cm by $12$ cm rectangle, with every object drawn and placed at $\frac{1}{50}$ of its real size and distance.",
          afig="classroom_sketch"),
    ],
    # ================================================================ 3.3
    "M1.S3.T3": [
        L("C9", [
            r"3.3 Ratios with More than $2$ Terms",
            SPICE_INTRO,
            r"$8 : 4 : 2 : 1$.",
            r"Notice that the ratio has $4$ terms.",
            r"Ratios can have many terms if each of the quantities change by the same factor to maintain the proportional relationship.",
        ] + SPICE_ANS + [
            r"Both the ratios are proportional to each other. We denote this by",
            r"$8 : 4 : 2 : 1 :: 4 : 2 : 1 : 0.5$.",
            r"In general, when two ratios with multiple terms are proportional",
            r"$a : b : c : d :: p : q : r : s$",
            r"then,",
            r"$\frac{a}{p} = \frac{b}{q} = \frac{c}{r} = \frac{d}{s}$.",
        ]),
        L("C10", [r"Example $1$: " + EX1_Q] + EX1_ANS + [TOTAL_ANS, r"Example $2$: " + EX2_Q] + EX2_ANS),
        L("C13", [SUMMARY_1,
                  r"Ratios can have many terms if each of the quantities change by the same factor to maintain the proportional relationship."]),
    ],
    "M1.S4.T4": [
        Q(old=("C14", "C15"), label="Puneet's spice mix powder", cov="3.3.Q_puneet",
          q=[SPICE_INTRO + r" $8 : 4 : 2 : 1$.",
             r"Puneet has only $2$ red chillies in his kitchen. But he wants to make spice mix powder that tastes the same as Viswanath's spice mix powder. How much of the other ingredients should Puneet use to make his spice mix powder?"],
          a=SPICE_ANS),
        Q(old=None, label="Example 1: red and blue paint for Yasmin's purple", cov="3.3.Ex1",
          q=[EX1_Q], a=EX1_ANS),
        Q(old="C12", label="Total volume of the purple paint", cov="3.3.Q_total",
          q=[EX1_SO, r"What is the total volume of this purple paint?"],
          a=[TOTAL_ANS]),
        Q(old="C11", label="Example 2: bags of concrete from 3 bags of cement", cov="3.3.Ex2",
          q=[EX2_Q], a=EX2_ANS),
    ],
    # ================================================================ 3.4
    "M2.S6.T6": [
        L("C20", [
            r"3.4 Dividing a Whole in a Given Ratio",
            r"In an earlier chapter, we learnt how to divide a whole in a ratio, e.g., $12$ in the ratio $2 : 1$. To do this, we add the terms ($2 + 1 = 3$), and divide the whole by this sum ($12 \div 3 = 4$). We multiply each term by this quotient: $2 \times 4 = 8$ and $1 \times 4 = 4$. So, $12$ divided in the ratio $2 : 1$ is $8 : 4$.",
            r"We can extend this to ratios with multiple terms.",
            r"Let us look at the earlier example of making a concrete mixture. We need to mix cement, sand, and gravel in the ratio of $1 : 1.5 : 3$ to get the concrete.",
            r"Example $3$: " + EX3_Q,
        ] + EX3_ANS + [
            r"When we divide a quantity $x$ in the ratio $a : b : c : \cdots$, the terms in the ratio are —",
            r"$x \times \frac{a}{(a + b + c + \cdots)}$, $x \times \frac{b}{(a + b + c + \cdots)}$, $x \times \frac{c}{(a + b + c + \cdots)}$, and so on.",
        ]),
        L("C22", [r"Example $4$: " + EX4_Q] + EX4_ANS + [r"Example $5$: " + EX5_Q] + EX5_ANS),
        L("C24", [SUMMARY_2]),
    ],
    "M2.S7.T7": [
        Q(old="C21", label="Example 3: cement, sand and gravel for 110 units of concrete", cov="3.4.Ex3",
          q=[EX3_Q], a=EX3_ANS),
        Q(old=("C25", "C26"), label="Example 4: 50 ml of purple paint", cov="3.4.Ex4",
          q=[EX4_Q], a=EX4_ANS),
        Q(old="C23", label="Example 5: a triangle with angles in the ratio 1 : 3 : 5", cov="3.4.Ex5",
          q=[EX5_Q], a=EX5_ANS, take_a=["C23.IMG1"]),
    ],
    "M2.S8.T8": [
        W(old=("C27", "C28"), label="Figure it Out, Q1: cricket practice", cov="3.4.FiO1", figure_it_out=True,
          q=[r"A cricket coach schedules practice sessions that include different activities in a specific ratio — time for warm-up/cool-down : time for batting : time for bowling : time for fielding $:: 3 : 4 : 3 : 5$. If each session is $150$ minutes long, how much time is spent on each activity?"],
          steps=[
              r"Add the terms: $3 + 4 + 3 + 5 = 15$ parts.",
              r"One part is $150 \div 15 = 10$ minutes.",
              r"Warm-up/cool-down: $3 \times 10 = 30$ minutes. Batting: $4 \times 10 = 40$ minutes.",
              r"Bowling: $3 \times 10 = 30$ minutes. Fielding: $5 \times 10 = 50$ minutes.",
              r"Check: $30 + 40 + 30 + 50 = 150$.",
          ],
          answer=r"Warm-up/cool-down $30$ minutes, batting $40$ minutes, bowling $30$ minutes and fielding $50$ minutes."),
        W(old=("C16", "C17"), label="Figure it Out, Q2: books in a school library", cov="3.4.FiO2", figure_it_out=True,
          q=[r"A school library has books in different languages in the following ratio — no. of Odiya books : no. of Hindi books : no. of English books $:: 3 : 2 : 1$. If the library has $288$ Odiya books, how many Hindi and English books does it have?"],
          steps=[
              r"The $288$ Odiya books are $3$ parts.",
              r"One part is $288 \div 3 = 96$ books.",
              r"Hindi books: $2 \times 96 = 192$. English books: $1 \times 96 = 96$.",
          ],
          answer=r"The library has $192$ Hindi books and $96$ English books."),
        W(old=("C29", "C30"), label="Figure it Out, Q3: money in 100 coins", cov="3.4.FiO3", figure_it_out=True,
          q=[r"I have $100$ coins in the ratio — no. of ₹$10$ coins : no. of ₹$5$ coins : no. of ₹$2$ coins : no. of ₹$1$ coins $:: 4 : 3 : 2 : 1$. How much money do I have in coins?"],
          steps=[
              r"Add the terms: $4 + 3 + 2 + 1 = 10$ parts. One part is $100 \div 10 = 10$ coins.",
              r"So there are $40$ coins of ₹$10$, $30$ coins of ₹$5$, $20$ coins of ₹$2$ and $10$ coins of ₹$1$.",
              r"Their values are $40 \times 10 = 400$, $30 \times 5 = 150$, $20 \times 2 = 40$ and $10 \times 1 = 10$ rupees.",
              r"Total: $400 + 150 + 40 + 10 = 600$ rupees.",
          ],
          answer=r"I have ₹$600$ in coins."),
        W(old=("C18", "C19"), label="Figure it Out, Q4: triangles with sides in the ratio 3 : 4 : 5", cov="3.4.FiO4",
          figure_it_out=True,
          q=[r"Construct a triangle with sidelengths in the ratio $3 : 4 : 5$. Will all the triangles drawn with this ratio of sidelengths be congruent to each other? Why or why not?"],
          steps=[
              r"Take one part as $1$ cm. Draw a side of $4$ cm. With its ends as centres, draw arcs of radius $3$ cm and $5$ cm, and join the point where they meet to both ends.",
              r"Now take one part as $2$ cm. The sides are $6$ cm, $8$ cm and $10$ cm, and they are also in the ratio $3 : 4 : 5$.",
              r"The second triangle has the same shape, but each of its sides is $2$ times as long.",
              r"Congruent triangles must have equal sides, so these two triangles are not congruent.",
          ],
          answer=r"No. All such triangles have the same shape, but their sizes can be different, so they need not be congruent."),
        W(old=("C31", "C32"), label="Figure it Out, Q5: a triangle with sides in the ratio 1 : 3 : 5", cov="3.4.FiO5",
          figure_it_out=True,
          q=[r"Can you construct a triangle with sidelengths in the ratio $1 : 3 : 5$? Why or why not?"],
          steps=[
              r"Take one part as $1$ cm. The sides would be $1$ cm, $3$ cm and $5$ cm.",
              r"In a triangle, any two sides together must be longer than the third side.",
              r"Here $1 + 3 = 4$, which is less than $5$.",
              r"Whatever the size of one part, $1$ part and $3$ parts make $4$ parts, which is less than $5$ parts.",
          ],
          answer=r"No. The two shorter sides together are shorter than the longest side, so they cannot meet to form a triangle."),
    ],
    # ================================================================ 3.5
    "M2.S9.T9": [
        L("C33", [
            r"3.5 A Slice of the Pie",
            r"Have you seen pie charts like the one shown in the figure? Pie charts show different proportions of a whole. This one shows the proportions of students that have scored each grade in an assessment. These kinds of visualisations help us quickly interpret data.",
            r"[[keep:C33.IMG2]]",
            r"Grade Distribution ($40$ students)",
            GRADE_INTRO,
        ] + GRADE_TABLE + [
            MARK_ANS,
        ] + SIMPLEST_ANS),
        L("C35", [
            r"So, the angles are:",
            r"Grade A $= \frac{6}{(6 + 5 + 4 + 3 + 2)} \times 360^\circ = \frac{6}{20} \times 360^\circ = 6 \times 18 = 108^\circ$.",
            r"Grade B $= \frac{5}{(6 + 5 + 4 + 3 + 2)} \times 360^\circ = 5 \times 18 = 90^\circ$.",
            r"Grade C $= 4 \times 18 = 72^\circ$.",
            r"Grade D $= 3 \times 18 = 54^\circ$.",
            r"Grade E $= 2 \times 18 = 36^\circ$.",
        ]),
        L("C36", [
            r"Now let us construct a pie chart using these angles.",
            r"Step $1$: Draw a circle and mark the radius AB as shown below:",
            r"Step $2$: To draw the slice to represent the proportion of students who got an A grade, measure $108^\circ$ from the segment AB on A (anti-clockwise), and mark the new radius AC.",
            r"Step $3$: Measure $90^\circ$ from AC and draw AD.",
            r"Step $4$: Measure $72^\circ$ from AD and draw AE.",
            r"Steps $5, 6$: Similarly, we can complete the rest of the pie chart.",
            r"[[fig:pie_steps]]",
            r"Step $7$: You can colour and label the different slices of the pie chart appropriately.",
            r"[[keep:C36.IMG1]]",
        ]),
        L("C37", [
            r"Pie charts show different proportions of a whole.",
            r"To mark a slice in the pie chart, the angle corresponding to a grade should be proportional to the number of students who have scored that grade. The total angle in a circle is $360^\circ$.",
        ]),
    ],
    "N2": [
        Q(old=None, label="Pie chart: how do we mark the different slices?", cov="3.5.Q_mark",
          q=[GRADE_INTRO] + GRADE_TABLE + [r"How do we mark the different slices of the pie chart?"],
          a=[MARK_ANS], qfig="grade_table"),
        Q(old="C34", label="Pie chart: the ratio in its simplest form", cov="3.5.Q_simplest",
          q=[r"So, we need to divide $360$ in the ratio of $12 : 10 : 8 : 6 : 4$.",
             r"Can we reduce this ratio to its simplest form?"],
          a=SIMPLEST_ANS),
    ],
    "M2.S10.T10": [
        W(old=("C38", "C39"), label="Figure it Out, Q1: favourite season", cov="3.5.FiO1", figure_it_out=True,
          q=[r"A group of $360$ people were asked to vote for their favourite season from the three seasons — rainy, winter and summer. $90$ liked the summer season, $120$ liked the rainy season, and the rest liked the winter. Draw a pie chart to show this information."],
          steps=[
              r"Winter: $360 - 90 - 120 = 150$ people.",
              r"All $360$ people share the $360^\circ$ of the circle, so each person gets $1^\circ$.",
              r"The angles are: summer $90^\circ$, rainy $120^\circ$ and winter $150^\circ$.",
              r"Draw a circle and a radius. Measure $90^\circ$ for summer, then $120^\circ$ for rainy. The remaining $150^\circ$ is winter.",
          ],
          answer=r"A pie chart with summer $90^\circ$, rainy $120^\circ$ and winter $150^\circ$."),
        W(old=("C40", "C41"), label="Figure it Out, Q2: favourite type of TV channel", cov="3.5.FiO2", figure_it_out=True,
          q=[r"Draw a pie chart based on the following information about viewers' favourite type of TV channel: Entertainment — $50\%$, Sports — $25\%$, News — $15\%$, Information — $10\%$."],
          steps=[
              r"The whole, $100\%$, is $360^\circ$, so $1\%$ is $3.6^\circ$.",
              r"Entertainment: $50 \times 3.6^\circ = 180^\circ$. Sports: $25 \times 3.6^\circ = 90^\circ$.",
              r"News: $15 \times 3.6^\circ = 54^\circ$. Information: $10 \times 3.6^\circ = 36^\circ$.",
              r"Check: $180 + 90 + 54 + 36 = 360$. Draw the slices one after another with a protractor.",
          ],
          answer=r"A pie chart with Entertainment $180^\circ$, Sports $90^\circ$, News $54^\circ$ and Information $36^\circ$."),
        W(old=("C42", "C43"), label="Figure it Out, Q3: favourite subjects of your class", cov="3.5.FiO3",
          figure_it_out=True,
          q=[r"Prepare a pie chart that shows the favourite subjects of the students in your class. You can collect the data of the number of students for each subject shown in the table (each student should choose only one subject). Then write these numbers in the table and construct a pie chart:",
             r"Subject: Language, Arts Education, Vocational Education, Social Science, Physical Education, Maths, Science",
             r"Number of Students:"],
          steps=[
              r"Ask every student to choose one subject. Take a class of $40$ students as an example.",
              r"Suppose the numbers are: Language $6$, Arts Education $4$, Vocational Education $2$, Social Science $6$, Physical Education $8$, Maths $8$, Science $6$.",
              r"The whole class is $360^\circ$, so one student is $360^\circ \div 40 = 9^\circ$.",
              r"The angles are: Language $54^\circ$, Arts Education $36^\circ$, Vocational Education $18^\circ$, Social Science $54^\circ$, Physical Education $72^\circ$, Maths $72^\circ$, Science $54^\circ$.",
              r"Check: $54 + 36 + 18 + 54 + 72 + 72 + 54 = 360$. Draw the slices one after another with a protractor.",
          ],
          answer=r"Sample answer: For this class of $40$, the slices are $54^\circ$, $36^\circ$, $18^\circ$, $54^\circ$, $72^\circ$, $72^\circ$ and $54^\circ$ in the order of the table. Your own class will give its own angles.",
          qfig="subject_table"),
    ],
    # ================================================================ 3.6
    "M3.S12.T12": [
        L("C48", [
            r"3.6 Inverse Proportions",
            r"Do you recall the rule of three? When two ratios are proportional, i.e., when",
            r"$a : b :: c : d$, then $d = \frac{bc}{a}$. We call such proportions direct proportions.",
            r"We use this understanding to find the value of the fourth quantity ($d$), when the value of three quantities ($a$, $b$, and $c$) are given.",
            r"Example $1$: " + WORKERS_Q,
        ] + WORKERS_ANS),
        L("C49", [r"Example $2$: " + TRIP_Q, TRIP_TABLE_INTRO] + TRIP_TABLE + [
            TRIP_NOTICE,
            RATE_ANS,
            r"Since both quantities, speed and time, change by the same factor, they are proportional. But they change in opposite directions, or inversely. Such proportions are called inverse proportions.",
            r"From the table, we can see that the product of speed and time are the same for all modes of transport, namely $90$ km.",
            r"Two quantities $x$ and $y$ vary in inverse proportion if there exists a relation of the type $xy = k$, where $k$ is a constant.",
            r"In the previous example, if $x$ represents the speed and $y$ represents the time taken, then $k$ is the distance between Lucknow and Kanpur, which remains constant.",
        ]),
        L("C50", [
            r"Thus, if quantities $x$ and $y$ are inversely proportional, and $x_1$ and $x_2$ are values of $x$ that have corresponding $y$ values $y_1$ and $y_2$, then",
            r"$x_1y_1 = x_2y_2 = k$ (some constant).",
            r"From these we can see that $\frac{x_1}{x_2} = \frac{y_2}{y_1}$.",
            r"Let us check if this is true for other modes of transport, such as walking and by car. Let us use $x$ to represent speed and $y$ to represent time.",
            r"$x_1 = 5$, $x_2 = 60$, $y_1 = 18$, $y_2 = 1.5$.",
            r"$\frac{x_1}{x_2} = \frac{5}{60} = 0.083333...$",
            r"What is the value of $\frac{1.5}{18} \left(\frac{y_2}{y_1}\right)$? It is $0.083333...$ too!",
        ]),
        L("C52", [SUMMARY_3, SUMMARY_4]),
    ],
    "M3.S13.T13": [
        Q(old=("C53", "C54"), label="Example 1: workers and bricks", cov="3.6.Ex1",
          q=[WORKERS_Q], a=WORKERS_ANS),
    ],
    "M3.S14.T14": [
        W(old=None, label="Example 2: Lucknow to Kanpur by car", cov="3.6.Ex2",
          q=[TRIP_Q],
          steps=[
              r"On the motorcycle he travels $30$ km in each hour for $3$ hours, so the distance is $30 \times 3 = 90$ km.",
              r"The car covers the same $90$ km at $60$ km in each hour.",
              r"Time taken $= 90 \div 60 = 1.5$ hours.",
          ],
          answer=r"It will take him $1.5$ hours to reach Kanpur by car."),
        W(old=("C55", "C56"), label="Is 30 : 60 :: 3 : x the right statement?", cov="3.6.Q_30_60",
          q=[TRIP_Q,
             r"Can we represent this problem with the following statement of proportionality — $30 : 60 :: 3 : x$? Will the travel time increase or decrease as the speed of the motorcycle increases?"],
          steps=[
              r"The statement $30 : 60 :: 3 : x$ gives $x = \frac{60 \times 3}{30} = 6$ hours.",
              r"This says that the faster vehicle takes more time, which cannot be true.",
              r"For the same distance, a higher speed needs less time. So the two quantities do not change in the same direction.",
          ],
          answer=r"No, we cannot represent it as $30 : 60 :: 3 : x$. The travel time will decrease as the speed increases."),
        Q(old=None, label="Does the time decrease by the same factor?", cov="3.6.Q_rate",
          q=[TRIP_TABLE_INTRO] + TRIP_TABLE + [TRIP_NOTICE, r"Does it decrease by the same rate (or factor)?"],
          a=[RATE_ANS], qfig="travel_table"),
        W(old="C51", label="Check the other modes of transport", cov="3.6.Q_check_others",
          q=[TRIP_TABLE_INTRO] + TRIP_TABLE + [RATE_ANS, r"Check if this is the case for the other modes of transport."],
          steps=[
              r"Bicycle to motorcycle: the speed becomes $30 \div 15 = 2$ times, and the time is divided by $6 \div 3 = 2$.",
              r"Motorcycle to car: the speed becomes $60 \div 30 = 2$ times, and the time is divided by $3 \div 1.5 = 2$.",
              r"Walking to car: the speed becomes $60 \div 5 = 12$ times, and the time is divided by $18 \div 1.5 = 12$.",
          ],
          answer=r"Yes. For every mode of transport, the speed increases by the same factor by which the travel time decreases.",
          qfig="travel_table"),
    ],
    "M3.S15.T15": [
        W(old=("C57", "C58"), label="Figure it Out, Q1: which tables are in inverse proportion?", cov="3.6.FiOa1i",
          figure_it_out=True,
          q=[r"Which of these are in inverse proportion?",
             r"(i) $x$: $40$, $80$, $25$, $16$ and $y$: $20$, $10$, $32$, $50$",
             r"(ii) $x$: $40$, $80$, $25$, $16$ and $y$: $20$, $10$, $12.5$, $8$",
             r"(iii) $x$: $30$, $90$, $150$, $10$ and $y$: $15$, $5$, $3$, $45$"],
          steps=[
              r"In inverse proportion, the product $xy$ is the same for every pair.",
              r"(i) $40 \times 20 = 800$, $80 \times 10 = 800$, $25 \times 32 = 800$, $16 \times 50 = 800$. All the products are equal.",
              r"(ii) $40 \times 20 = 800$, $80 \times 10 = 800$, $25 \times 12.5 = 312.5$, $16 \times 8 = 128$. The products are not equal.",
              r"(iii) $30 \times 15 = 450$, $90 \times 5 = 450$, $150 \times 3 = 450$, $10 \times 45 = 450$. All the products are equal.",
          ],
          answer=r"(i) and (iii) are in inverse proportion. (ii) is not.",
          qfig="inv_tables"),
        W(old=("C59", "C60"), label="Figure it Out, Q2: fill in the empty cells", cov="3.6.FiOa2", figure_it_out=True,
          q=[r"Fill in the empty cells if $x$ and $y$ are in inverse proportion.",
             r"$x$: $16$, $12$, ___, $36$",
             r"$y$: $9$, ___, $48$, ___"],
          steps=[
              r"The first column gives the constant: $xy = 16 \times 9 = 144$.",
              r"When $x = 12$: $y = 144 \div 12 = 12$.",
              r"When $y = 48$: $x = 144 \div 48 = 3$.",
              r"When $x = 36$: $y = 144 \div 36 = 4$.",
          ],
          answer=r"The empty cells are $y = 12$ (for $x = 12$), $x = 3$ (for $y = 48$) and $y = 4$ (for $x = 36$).",
          qfig="inv_fill"),
    ],
    "M3.S16.T16": [
        L("C63", [r"Example $3$: " + EX3R_Q] + EX3R_ANS + [
            r"We notice that when the number of workers halved, the number of days to complete the work doubled. Quantities are inversely proportional if, when one quantity changes by a factor $n$, the other quantity changes by the inverse $\frac{1}{n}$.",
            r"Example $4$: " + PUMPS_Q,
        ] + PUMPS_ANS),
        L("C65", [r"Example $5$: " + FOOD_Q] + FOOD_ANS + [r"Example $6$: " + VEG_Q] + VEG_ANS),
        L("C67", [
            r"Quantities are inversely proportional if, when one quantity changes by a factor $n$, the other quantity changes by the inverse $\frac{1}{n}$.",
            r"Two quantities $x$ and $y$ vary in inverse proportion if there exists a relation of the type $xy = k$, where $k$ is a constant.",
        ]),
    ],
    "M3.S17.T17": [
        Q(old=("C68", "C69"), label="Example 3: workers laying a road", cov="3.6.Ex3", q=[EX3R_Q], a=EX3R_ANS),
        Q(old="C64", label="Example 4: pumps filling a tank", cov="3.6.Ex4", q=[PUMPS_Q], a=PUMPS_ANS),
        Q(old=("C70", "C71"), label="Example 5: food provisions for more students", cov="3.6.Ex5", q=[FOOD_Q], a=FOOD_ANS),
        Q(old="C66", label="Example 6: Ram and Shyam cutting vegetables", cov="3.6.Ex6", q=[VEG_Q], a=VEG_ANS),
        Q(old=None, label="Example 6: time to complete 1 unit of work", cov="3.6.Q_unit_work",
          q=[VEG_THEREFORE, VEG_HOW], a=VEG_SOLVE),
        Q(old=None, label="Example 6: direct or inverse?", cov="3.6.Q_work_time",
          q=[VEG_THEREFORE, VEG_WHICH], a=VEG_DIRECT),
    ],
    # ================================================================ chapter-end Figure it Out
    "M3.S18.T18": [
        W(old=("C61", "C62"), label="Figure it Out, Q1: which pairs are in inverse proportion?", cov="3.6.FiOb1i",
          figure_it_out=True,
          q=[r"Which of the following pairs of quantities are in inverse proportion?",
             r"(i) The number of taps filling a water tank and the time taken to fill it.",
             r"(ii) The number of painters hired and the days needed to paint a wall of fixed size.",
             r"(iii) The distance a car can travel and the amount of petrol in the tank.",
             r"(iv) The speed of a cyclist and the time taken to cover a fixed route.",
             r"(v) The length of cloth bought and the price paid at a fixed rate per metre.",
             r"(vi) The number of pages in a book and the time required to read it at a fixed reading speed."],
          steps=[
              r"(i) Twice as many taps fill the tank in half the time. This is inverse proportion.",
              r"(ii) Twice as many painters need half as many days, if all paint at the same speed. This is inverse proportion.",
              r"(iii) Twice as much petrol takes the car twice as far. Both increase together, so this is direct proportion.",
              r"(iv) At twice the speed the route takes half the time. This is inverse proportion.",
              r"(v) Twice the length of cloth costs twice as much. This is direct proportion.",
              r"(vi) A book with twice as many pages takes twice as long to read. This is direct proportion.",
          ],
          answer=r"(i), (ii) and (iv) are in inverse proportion. (iii), (v) and (vi) are not; they are in direct proportion."),
        W(old=("C72", "C73"), label="Figure it Out, Q2: cost of 20 pencils", cov="3.6.FiOb2", figure_it_out=True,
          q=[r"If $24$ pencils cost ₹$120$, how much will $20$ such pencils cost?"],
          steps=[
              r"Fewer pencils cost less, so this is a direct proportion.",
              r"One pencil costs $120 \div 24 = 5$ rupees.",
              r"$20$ pencils cost $20 \times 5 = 100$ rupees.",
          ],
          answer=r"$20$ pencils will cost ₹$100$."),
        W(old=("C74", "C75"), label="Figure it Out, Q3: how long will the water last?", cov="3.6.FiOb3",
          figure_it_out=True,
          q=[r"A tank on a building has enough water to supply $20$ families living there for $6$ days. If $10$ more families move in there, how long will the water last? What assumptions do you need to make to work out this problem?"],
          steps=[
              r"More families use up the water sooner, so this is an inverse proportion.",
              r"Now there are $20 + 10 = 30$ families. Let the water last $x$ days.",
              r"$20 \times 6 = 30 \times x$, so $x = \frac{20 \times 6}{30} = 4$.",
              r"We assume that every family uses the same amount of water each day, no more water is added to the tank and no water is wasted by a leak.",
          ],
          answer=r"The water will last $4$ days, assuming every family uses the same amount each day and the tank is not refilled and does not leak."),
        W(old=("C44", "C45"), label="Figure it Out, Q4: hours of sleep", cov="3.6.FiOb4", figure_it_out=True,
          q=[r"Fill in the average number of hours each living being sleeps in a day by looking at the charts. Select the appropriate hours from this list: $15$, $2.5$, $20$, $8$, $3.5$, $13$, $10.5$, $18$."],
          steps=[
              r"Each ring stands for a whole day of $24$ hours. The blue part shows the time spent sleeping.",
              r"From the smallest blue part to the largest, the charts are: giraffe, elephant, human, dog, cat, squirrel, python, bat.",
              r"From the smallest to the largest, the hours are: $2.5$, $3.5$, $8$, $10.5$, $13$, $15$, $18$, $20$.",
              r"Match them in order. Check: the human's blue part is one third of the ring, and $\frac{1}{3} \times 24 = 8$.",
          ],
          answer=r"Giraffe $2.5$, elephant $3.5$, human $8$, dog $10.5$, cat $13$, squirrel $15$, python $18$ and bat $20$ hours."),
        W(old=("C46", "C47"), label="Figure it Out, Q5: modes of transport to school", cov="3.6.FiOb5i",
          figure_it_out=True,
          q=[r"The pie chart on the right shows the result of a survey carried out to find the modes of transport used by children to go to school. Study the pie chart and answer the following questions.",
             r"(i) What is the most common mode of transport?",
             r"(ii) What fraction of children travel by car?",
             r"(iii) If $18$ children travel by car, how many children took part in the survey? How many children use taxis to travel to school?",
             r"(iv) By which two modes of transport are equal numbers of children travelling?"],
          steps=[
              r"(i) The largest slice is Bus, with $120^\circ$.",
              r"(ii) The car slice is $360^\circ - 90^\circ - 120^\circ - 60^\circ - 60^\circ = 30^\circ$. The fraction is $\frac{30}{360} = \frac{1}{12}$.",
              r"(iii) $\frac{1}{12}$ of the children are $18$, so the survey had $18 \times 12 = 216$ children. The chart has no slice for taxis, so no child in this survey is shown using a taxi.",
              r"(iv) Cycle and two-wheeler both have a slice of $60^\circ$.",
          ],
          answer=r"(i) Bus. (ii) $\frac{1}{12}$. (iii) $216$ children took part; none of them is shown as using a taxi. (iv) Cycle and two-wheeler."),
        W(old=("C76", "C77"), label="Figure it Out, Q6: painting a fence", cov="3.6.FiOb6", figure_it_out=True,
          q=[r"Three workers can paint a fence in $4$ days. If one more worker joins the team, how many days will it take them to finish the work? What are the assumptions you need to make?"],
          steps=[
              r"More workers need fewer days, so this is an inverse proportion.",
              r"Now there are $3 + 1 = 4$ workers. Let them take $x$ days.",
              r"$3 \times 4 = 4 \times x$, so $x = \frac{3 \times 4}{4} = 3$.",
              r"We assume that all the workers paint at the same speed and work the same hours each day.",
          ],
          answer=r"They will finish in $3$ days, assuming every worker paints at the same speed and for the same hours each day."),
        W(old=("C78", "C79"), label="Figure it Out, Q7: filling 5 tanks", cov="3.6.FiOb7", figure_it_out=True,
          q=[r"It takes $6$ hours to fill $2$ tanks of the same size with a pump. How long will it take to fill $5$ such tanks with the same pump?"],
          steps=[
              r"More tanks take more time with the same pump, so this is a direct proportion.",
              r"One tank takes $6 \div 2 = 3$ hours.",
              r"$5$ tanks take $5 \times 3 = 15$ hours.",
          ],
          answer=r"It will take $15$ hours."),
        W(old=("C80", "C81"), label="Figure it Out, Q8: rearranging chairs", cov="3.6.FiOb8", figure_it_out=True,
          q=[r"A given set of chairs are arranged in $25$ rows, with $12$ chairs in each row. If the chairs are rearranged with $20$ chairs in each row, how many rows does this new arrangement have?"],
          steps=[
              r"The number of chairs stays the same. More chairs in a row means fewer rows, so this is an inverse proportion.",
              r"Total chairs: $25 \times 12 = 300$.",
              r"Number of rows: $300 \div 20 = 15$.",
          ],
          answer=r"The new arrangement has $15$ rows."),
        W(old=("C82", "C83"), label="Figure it Out, Q9: length of each period", cov="3.6.FiOb9", figure_it_out=True,
          q=[r"A school has $8$ periods a day, each of $45$ minutes duration. How long is each period, if the school has $9$ periods a day, assuming that the number of school hours per day stays the same?"],
          steps=[
              r"More periods in the same time means shorter periods, so this is an inverse proportion.",
              r"Total time: $8 \times 45 = 360$ minutes.",
              r"Each of the $9$ periods is $360 \div 9 = 40$ minutes.",
          ],
          answer=r"Each period is $40$ minutes long."),
        W(old=("C84", "C85"), label="Figure it Out, Q10: two pumps together", cov="3.6.FiOb10", figure_it_out=True,
          q=[r"A small pump can fill a tank in $3$ hours, while a large pump can fill the same tank in $2$ hours. If both pumps are used together, how long will the tank take to fill?"],
          steps=[
              r"In $1$ hour the small pump fills $\frac{1}{3}$ of the tank and the large pump fills $\frac{1}{2}$ of the tank.",
              r"Together in $1$ hour they fill $\frac{1}{3} + \frac{1}{2} = \frac{5}{6}$ of the tank.",
              r"The time to fill the whole tank is $1 \div \frac{5}{6} = \frac{6}{5}$ hours.",
              r"$\frac{6}{5}$ hours is $1$ hour $12$ minutes.",
          ],
          answer=r"The tank will take $\frac{6}{5}$ hours, that is, $1$ hour $12$ minutes."),
        W(old=("C86", "C87"), label="Figure it Out, Q11: machines in a toy factory", cov="3.6.FiOb11", figure_it_out=True,
          q=[r"A factory requires $42$ machines to produce a given number of toys in $63$ days. How many machines are required to produce the same number of toys in $54$ days?"],
          steps=[
              r"Fewer days need more machines, so this is an inverse proportion.",
              r"Let $x$ machines be needed. Then $42 \times 63 = x \times 54$.",
              r"$x = \frac{42 \times 63}{54} = \frac{2646}{54} = 49$.",
          ],
          answer=r"$49$ machines are required."),
        W(old=("C88", "C89"), label="Figure it Out, Q12: a car at a higher speed", cov="3.6.FiOb12", figure_it_out=True,
          q=[r"A car takes $2$ hours to reach a destination, travelling at a speed of $60$ km/h. How long will the car take if it travels at a speed of $80$ km/h?"],
          steps=[
              r"A higher speed needs less time, so this is an inverse proportion.",
              r"The distance is $60 \times 2 = 120$ km.",
              r"Time at $80$ km/h: $120 \div 80 = 1.5$ hours.",
          ],
          answer=r"The car will take $1.5$ hours."),
    ],
    # ================================================================ Summary
    "M3.S19.T19": [
        L("C90", [r"SUMMARY", SUMMARY_1, SUMMARY_2, SUMMARY_3, SUMMARY_4]),
        L("C91", [
            r"When two or more related quantities change by the same factor, we call that relationship a proportional relationship.",
            r"A Representative Fraction (RF) is an expression that shows the ratio between a distance on the map and the corresponding actual distance on the ground.",
            r"Ratios can have many terms if each of the quantities change by the same factor to maintain the proportional relationship.",
            r"Pie charts show different proportions of a whole.",
            r"Since both quantities, speed and time, change by the same factor, they are proportional. But they change in opposite directions, or inversely. Such proportions are called inverse proportions.",
        ]),
    ],
}

FIGURES = {
    "cross_mult": {
        "title": "Cross-multiplying 6 : 3 and 4 : 2", "page": 1,
        "alt": "The ratios 6 : 3 and 4 : 2 side by side, with one arc joining the outer terms and one arc joining the inner terms.",
        "text": ["6 : 3", "4 : 2", "×", "×"],
        "draw": "Write the two ratios 6 : 3 on the left and 4 : 2 on the right on one line, with a wide gap between them. "
                "A large arc above the line joins the 6 (first term of the left ratio) to the 2 (second term of the right "
                "ratio), with a small × sign above the arc. A small arc below the line joins the 3 (second term of the left "
                "ratio) to the 4 (first term of the right ratio), with a small × sign below the arc.",
        "checks": ["The upper arc joins 6 and 2", "The lower arc joins 3 and 4"],
        "avoid": ["writing the value of either product"],
    },
    "classroom_sketch": {
        "title": "A classroom sketched at 1 : 50", "page": 3,
        "alt": "A top view plan of a classroom, 16 cm by 12 cm for a room 8 m by 6 m, with the desk, blackboard, fans, lights, tables and chairs.",
        "text": ["Scale 1 : 50", "16 cm (8 m)", "12 cm (6 m)", "Blackboard 6 cm", "Teacher's desk 3 cm", "Fan", "Light",
                 "Table and chair"],
        "draw": "A top view floor plan: a rectangle in the ratio 16 wide to 12 tall. Label the bottom edge '16 cm (8 m)' "
                "and the left edge '12 cm (6 m)'. Along the middle of the top wall draw the blackboard as a thick bar "
                "exactly 6/16 of the room's width, labelled 'Blackboard 6 cm'. Just below it draw the teacher's desk as a "
                "small rectangle 3/16 of the room's width, labelled 'Teacher's desk 3 cm'. Below the desk, three rows of "
                "three small table-and-chair symbols. Four fan symbols and four light symbols spread over the ceiling "
                "positions. A small key shows the symbols Fan, Light, Table and chair. Write 'Scale 1 : 50' in a corner.",
        "checks": ["Room drawn in the ratio 16 : 12", "Blackboard is twice as long as the desk"],
        "avoid": ["any perspective view", "any length that disagrees with the scale 1 : 50"],
    },
    "grade_table": {
        "title": "Grades scored by 40 students", "page": 6,
        "alt": "A two-row table of grades A to E and the number of students with each grade: 12, 10, 8, 6 and 4.",
        "text": ["Grade", "A", "B", "C", "D", "E", "Students", "12", "10", "8", "6", "4"],
        "draw": "A table with two rows and six columns. First row: Grade, A, B, C, D, E. Second row: Students, 12, 10, 8, "
                "6, 4. The first column is shaded as a heading.",
        "checks": ["Two rows", "The counts add to 40"],
        "avoid": ["any angle or percentage"],
    },
    "pie_steps": {
        "title": "Drawing the grade pie chart, steps 1 to 6", "page": 8,
        "alt": "Five circles showing the radius AB and then the radii AC, AD, AE and AF added with angles 108, 90, 72, 54 and 36 degrees.",
        "text": ["Step 1", "Step 2", "Step 3", "Step 4", "Steps 5, 6", "A", "B", "C", "D", "E", "F", "108°", "90°", "72°",
                 "54°", "36°"],
        "draw": "Five equal circles in a grid, each with centre A and a radius AB pointing to the right (angles measured "
                "anti-clockwise from AB). Panel 'Step 1': only radius AB. Panel 'Step 2': add radius AC at 108° from AB, "
                "with the angle BAC marked 108°. Panel 'Step 3': add radius AD at 90° further from AC (198° from AB), with "
                "angle CAD marked 90° by a right-angle square. Panel 'Step 4': add radius AE at 72° further from AD (270° "
                "from AB, pointing straight down), with angle DAE marked 72°. Panel 'Steps 5, 6': add radius AF at 54° "
                "further from AE (324° from AB), with angle EAF marked 54° and angle FAB marked 36°. Rim points B, C, D, "
                "E, F are marked with dots and letters.",
        "checks": ["The five angles are 108, 90, 72, 54 and 36 degrees and add to 360", "All angles run anti-clockwise from AB"],
        "avoid": ["colouring the slices", "grade names"],
    },
    "subject_table": {
        "title": "Favourite subjects: table to fill", "page": 9,
        "alt": "A table with seven subjects across the top and an empty row for the number of students.",
        "text": ["Subject", "Language", "Arts Education", "Vocational Education", "Social Science", "Physical Education",
                 "Maths", "Science", "Number of Students"],
        "draw": "A table with two rows and eight columns. First row: Subject, Language, Arts Education, Vocational "
                "Education, Social Science, Physical Education, Maths, Science. Second row: Number of Students followed by "
                "seven empty cells.",
        "checks": ["Seven subjects", "All seven number cells are empty"],
        "avoid": ["any number"],
    },
    "travel_table": {
        "title": "Lucknow to Kanpur: speed and time", "page": 9,
        "alt": "A table of speed and time for walking, bicycle, motorcycle and car.",
        "text": ["Walk", "Bicycle", "Motorcycle", "Car", "Speed (km/h)", "5", "15", "30", "60", "Time (in hours)", "18",
                 "6", "3", "1.5"],
        "draw": "A table with a heading row: empty cell, Walk, Bicycle, Motorcycle, Car. Second row: Speed (km/h), 5, 15, "
                "30, 60. Third row: Time (in hours), 18, 6, 3, 1.5.",
        "checks": ["Three rows and five columns"],
        "avoid": ["any arrow, factor or product"],
    },
    "inv_tables": {
        "title": "Three tables of x and y", "page": 11,
        "alt": "Three tables, marked (i), (ii) and (iii), each with four pairs of values of x and y.",
        "text": ["(i)", "(ii)", "(iii)", "x", "y", "40", "80", "25", "16", "20", "10", "32", "50", "12.5", "8", "30", "90",
                 "150", "15", "5", "3", "45"],
        "draw": "Three tables one below the other, each with two rows headed x and y and four value columns. Table (i): "
                "x = 40, 80, 25, 16; y = 20, 10, 32, 50. Table (ii): x = 40, 80, 25, 16; y = 20, 10, 12.5, 8. Table (iii): "
                "x = 30, 90, 150, 10; y = 15, 5, 3, 45.",
        "checks": ["Three tables with four columns of values each"],
        "avoid": ["any product", "marking which table is in inverse proportion"],
    },
    "inv_fill": {
        "title": "Inverse proportion: table with empty cells", "page": 11,
        "alt": "A table of x and y with three empty cells.",
        "text": ["x", "16", "12", "36", "y", "9", "48"],
        "draw": "A table with two rows headed x and y and four value columns. Row x: 16, 12, empty, 36. Row y: 9, empty, "
                "48, empty.",
        "checks": ["Exactly three empty cells: x in column 3, y in column 2 and y in column 4"],
        "avoid": ["filling any empty cell"],
    },
}

DROP = {}

NOTES = [
    r"Page 2: the printed map says 'Map not to scale' and is drawn at about half of its RF, so ruler measurements on it give about 144 km and 294 km instead of about 290 km and 590 km. The written answer says both; the old distance video gives only 144 km and 294 km as rough answers.",
    r"Page 9 spells the name 'Puneeth' (elsewhere 'Puneet'); left as printed.",
    r"Page 14, Figure it Out Q5 (iii) asks how many children use taxis, but the pie chart has no taxi slice; the written answer says none is shown.",
    r"Page 15, Summary point 4 calls the constant product n, although n is the factor of change in the same point (elsewhere the constant is k); left as printed.",
    r"Small language slips left as printed: 'each of the quantities change' (p3), 'the number of workers needed are 20' (p9), 'the product of speed and time are the same' (p10).",
    r"Example 5's old question figure shows the three angles, so it was moved to the answer.",
    r"The two old topics 'Figure it Out 3.4' were joined into one set in book order; the sleep-rings and transport pie chart questions moved to the chapter-end Figure it Out (Q4, Q5), and the six-pairs question became its Q1.",
    r"The Map Making Activity and the 'different maps' question are open activities; their answers are sample answers.",
]
