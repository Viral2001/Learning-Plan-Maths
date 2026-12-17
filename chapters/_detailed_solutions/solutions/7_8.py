S = {}

S["M1.S12.T12.C60"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a rectangle has sides $3\frac{3}{4}$ ft and $9\frac{3}{5}$ ft. We have to find its area.",
        r"The idea: the area of a rectangle is length $\times$ breadth. It is easier to multiply after writing the mixed numbers as fractions.",
        r"Write the first side as a fraction: $3\frac{3}{4} = \frac{3 \times 4 + 3}{4} = \frac{15}{4}$.",
        r"Write the second side as a fraction: $9\frac{3}{5} = \frac{9 \times 5 + 3}{5} = \frac{48}{5}$.",
        r"Area $= \frac{15}{4} \times \frac{48}{5} = \frac{15 \times 48}{4 \times 5}$.",
        r"Cancel the common factor $5$ from $15$ and $5$, and the common factor $4$ from $48$ and $4$: $\frac{15 \times 48}{4 \times 5} = \frac{3 \times 12}{1 \times 1}$.",
        r"Multiply: $3 \times 12 = 36$.",
        r"Check: the sides are a little less than $4$ ft and $10$ ft, so the area should be a little less than $40$ square feet. Our result fits.",
    ],
    answer=r"The area of the rectangle is $36$ square feet.",
)

S["M1.S12.T12.C62"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: four saplings stand in a row, and two neighbouring saplings are $\frac{3}{4}$ m apart. We need the distance from the first sapling to the last one.",
        r"The idea: the total distance is made of the gaps between the saplings, so we must count the gaps and not the saplings.",
        r"Count the gaps: the gaps are between saplings $1$ and $2$, $2$ and $3$, and $3$ and $4$. So there are $4 - 1 = 3$ gaps.",
        r"Total distance $= 3 \times \frac{3}{4}$ m.",
        r"Multiply the whole number with the numerator: $3 \times \frac{3}{4} = \frac{3 \times 3}{4} = \frac{9}{4}$ m.",
        r"Write it as a mixed number: $\frac{9}{4} = 2\frac{1}{4}$ m.",
        r"Check by adding gap by gap: $\frac{3}{4} + \frac{3}{4} + \frac{3}{4} = \frac{9}{4}$ m.",
    ],
    answer=r"The distance between the first and the last sapling is $2\frac{1}{4}$ m, which is the same as $\frac{9}{4}$ m.",
)

S["M1.S12.T12.C64"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to compare $\frac{12}{15}$ of $500$ grams with $\frac{3}{20}$ of $4$ kg and say which is heavier.",
        r"The idea: find both weights in the same unit, grams. The word 'of' means we multiply.",
        r"Simplify the first fraction by dividing the top and the bottom by $3$: $\frac{12}{15} = \frac{4}{5}$.",
        r"First weight: $\frac{4}{5} \times 500 = \frac{4 \times 500}{5} = 4 \times 100 = 400$ grams.",
        r"Change the second quantity to grams: $1 \text{ kg} = 1{,}000 \text{ g}$, so $4 \text{ kg} = 4{,}000 \text{ g}$.",
        r"Second weight: $\frac{3}{20} \times 4{,}000 = 3 \times 200 = 600$ grams, because $4{,}000 \div 20 = 200$.",
        r"Compare the two weights: $600 > 400$.",
        r"Find the difference: $600 - 400 = 200$ grams.",
    ],
    answer=r"$\frac{3}{20}$ of $4$ kg, which is $600$ grams, is heavier than $\frac{12}{15}$ of $500$ grams, which is $400$ grams.",
)

S["M3.S25.T25.C136"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to say which of the statements (a) to (f) are true for the product $\frac{565}{465} \times \frac{707}{676}$, without needing its exact value.",
        r"The idea: when a positive number is multiplied by a number greater than $1$, the product is greater than that number.",
        r"Look at the first fraction: $565 > 465$, so $\frac{565}{465} > 1$.",
        r"Look at the second fraction: $707 > 676$, so $\frac{707}{676} > 1$.",
        r"$\frac{565}{465}$ is multiplied by a number greater than $1$, so the product is greater than $\frac{565}{465}$. Option (a) is correct and option (b) is wrong.",
        r"$\frac{707}{676}$ is also multiplied by a number greater than $1$, so the product is greater than $\frac{707}{676}$. Option (c) is correct and option (d) is wrong.",
        r"The product is greater than $\frac{565}{465}$, and $\frac{565}{465}$ is greater than $1$. So the product is greater than $1$. Option (e) is correct and option (f) is wrong.",
    ],
    answer=r"Options (a), (c) and (e) are correct, because both fractions are greater than $1$, so their product is greater than each of them and greater than $1$.",
)

S["M3.S25.T25.C124"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $\frac{1}{4}$ kg of flour makes $12$ rotis. We have to find the flour needed for $6$ rotis.",
        r"The idea: every roti takes the same amount of flour. So first find the flour for one roti, then multiply by $6$.",
        r"Flour for one roti $= \frac{1}{4} \div 12$ kg.",
        r"To divide by $12$, multiply by its reciprocal $\frac{1}{12}$: $\frac{1}{4} \times \frac{1}{12} = \frac{1}{48}$ kg.",
        r"Flour for $6$ rotis $= 6 \times \frac{1}{48} = \frac{6}{48}$ kg.",
        r"Divide the top and the bottom by $6$: $\frac{6}{48} = \frac{1}{8}$ kg.",
        r"Check: $6$ rotis are half of $12$ rotis, and half of $\frac{1}{4}$ kg is $\frac{1}{2} \times \frac{1}{4} = \frac{1}{8}$ kg.",
    ],
    answer=r"$\frac{1}{8}$ kg of flour is used to make $6$ rotis.",
)

S["M3.S25.T25.C126"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to work out five divisions, $1 \div \frac{1}{6}$, $1 \div \frac{1}{10}$, $1 \div \frac{1}{13}$, $1 \div \frac{1}{9}$ and $1 \div \frac{1}{2}$, and then add the results.",
        r"The idea: to divide by a fraction, we multiply by its reciprocal. The reciprocal of $\frac{1}{6}$ is $6$, because $\frac{1}{6} \times 6 = 1$.",
        r"First term: $1 \div \frac{1}{6} = 1 \times 6 = 6$.",
        r"Second term: $1 \div \frac{1}{10} = 1 \times 10 = 10$.",
        r"Third term: $1 \div \frac{1}{13} = 1 \times 13 = 13$.",
        r"Fourth term: $1 \div \frac{1}{9} = 1 \times 9 = 9$.",
        r"Fifth term: $1 \div \frac{1}{2} = 1 \times 2 = 2$.",
        r"Add the five results: $6 + 10 + 13 + 9 + 2 = 40$.",
    ],
    answer=r"The friend should say that the sum is $40$.",
)

S["M3.S25.T25.C128"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the novel has $400$ pages. Mira read $\frac{1}{5}$ of them yesterday and $\frac{3}{10}$ of them today. We have to find how many pages are still left.",
        r"The idea: add the two parts she has read, take that away from the whole novel, which is $1$, and then find that part of $400$.",
        r"Make the denominators equal: $\frac{1}{5} = \frac{2}{10}$.",
        r"Part read in two days: $\frac{2}{10} + \frac{3}{10} = \frac{5}{10} = \frac{1}{2}$.",
        r"Part still left: $1 - \frac{1}{2} = \frac{1}{2}$.",
        r"Pages left: $\frac{1}{2} \times 400 = 200$.",
        r"Check: she read $\frac{1}{5} \times 400 = 80$ pages yesterday and $\frac{3}{10} \times 400 = 120$ pages today, and $80 + 120 + 200 = 400$.",
    ],
    answer=r"Mira needs to read $200$ more pages to finish the novel.",
)

S["M3.S25.T25.C130"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the car runs $16$ km on $1$ litre of petrol. We have to find how far it runs on $2\frac{3}{4}$ litres.",
        r"The idea: each litre takes the car $16$ km, so distance $= 16 \times$ number of litres.",
        r"Write the number of litres as a fraction: $2\frac{3}{4} = \frac{2 \times 4 + 3}{4} = \frac{11}{4}$.",
        r"Distance $= 16 \times \frac{11}{4}$ km.",
        r"Cancel the common factor $4$ from $16$ and $4$: $16 \times \frac{11}{4} = 4 \times 11$.",
        r"Multiply: $4 \times 11 = 44$ km.",
        r"Check: $2$ litres take the car $32$ km and $3$ litres take it $48$ km, and our distance lies between these.",
    ],
    answer=r"The car will go $44$ km using $2\frac{3}{4}$ litres of petrol.",
)

S["M3.S25.T25.C132"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the train takes $5\frac{1}{6}$ hours and the plane takes $\frac{1}{2}$ hour. We have to find how much time the plane saves.",
        r"The idea: the time saved is the difference between the two times, so we subtract.",
        r"Write the train time as a fraction: $5\frac{1}{6} = \frac{5 \times 6 + 1}{6} = \frac{31}{6}$ hours.",
        r"Make the denominators equal: $\frac{1}{2} = \frac{3}{6}$.",
        r"Subtract: $\frac{31}{6} - \frac{3}{6} = \frac{28}{6}$ hours.",
        r"Divide the top and the bottom by $2$: $\frac{28}{6} = \frac{14}{3}$.",
        r"Write it as a mixed number: $\frac{14}{3} = 4\frac{2}{3}$ hours.",
        r"Check: $4\frac{2}{3} + \frac{1}{2} = 5\frac{1}{6}$, which is the time taken by the train.",
    ],
    answer=r"The plane saves $4\frac{2}{3}$ hours, which is $4$ hours and $40$ minutes.",
)

S["M3.S25.T25.C134"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: Mariam and her cousins ate $\frac{4}{5}$ of the cake. Three friends shared the rest equally. We have to find each friend's share of the whole cake.",
        r"The idea: first find the part that is left, then divide that part by $3$.",
        r"Part left: $1 - \frac{4}{5} = \frac{5}{5} - \frac{4}{5} = \frac{1}{5}$.",
        r"Each friend's share $= \frac{1}{5} \div 3$.",
        r"To divide by $3$, multiply by its reciprocal $\frac{1}{3}$: $\frac{1}{5} \times \frac{1}{3} = \frac{1}{15}$.",
        r"Check: three such shares make $3 \times \frac{1}{15} = \frac{3}{15} = \frac{1}{5}$, which is the cake that was left.",
    ],
    answer=r"Each friend got $\frac{1}{15}$ of the whole cake.",
)

S["M3.S25.T25.C138"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the big square is cut into four equal squares, and only a part of the bottom right square is shaded. We need the shaded part as a fraction of the whole big square.",
        r"Look at the lines in the bottom right square: two slanting lines go from its top corners to its centre, and a vertical line goes from the centre to the bottom edge. The shaded part is on the left of the vertical line and below the left slanting line.",
        r"The idea: cut the bottom right square into four smaller equal squares, by drawing lines through its centre from side to side and from top to bottom.",
        r"The bottom right square is $\frac{1}{4}$ of the big square. So each smaller square is $\frac{1}{4} \times \frac{1}{4} = \frac{1}{16}$ of the big square.",
        r"The lower left smaller square is fully shaded. This gives $\frac{1}{16}$.",
        r"In the upper left smaller square, the slanting line is a diagonal. It cuts that square into two equal triangles, and the lower triangle is shaded. This gives $\frac{1}{2} \times \frac{1}{16} = \frac{1}{32}$.",
        r"Add the two shaded pieces: $\frac{1}{16} + \frac{1}{32} = \frac{2}{32} + \frac{1}{32} = \frac{3}{32}$.",
    ],
    answer=r"The shaded region is $\frac{3}{32}$ of the whole square.",
)

S["M3.S25.T25.C140"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the ants split equally at each of the four meeting points in the picture. We have to find what fraction of the whole group reaches the mango tree and what fraction reaches the sugarcane field.",
        r"First point, $2$ paths: each path gets $\frac{1}{2}$ of the group. One half goes to the mango tree and one half goes on.",
        r"Second point, $2$ paths: each gets $\frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$. One quarter goes to the mango tree and one quarter goes on.",
        r"Third point, $4$ paths: each gets $\frac{1}{4} \times \frac{1}{4} = \frac{1}{16}$. Two paths go to the mango tree, one goes to the sugarcane field and one goes on.",
        r"Fourth point, $2$ paths: each gets $\frac{1}{2} \times \frac{1}{16} = \frac{1}{32}$. One path goes to the mango tree and the other goes to the sugarcane field.",
        r"Add all the parts that reach the mango tree: $\frac{1}{2} + \frac{1}{4} + \frac{1}{16} + \frac{1}{16} + \frac{1}{32}$.",
        r"Write them with denominator $32$: $\frac{16}{32} + \frac{8}{32} + \frac{2}{32} + \frac{2}{32} + \frac{1}{32} = \frac{29}{32}$.",
        r"Add the parts that reach the sugarcane field: $\frac{1}{16} + \frac{1}{32} = \frac{2}{32} + \frac{1}{32} = \frac{3}{32}$.",
        r"Check: $\frac{29}{32} + \frac{3}{32} = \frac{32}{32} = 1$, which is the whole group.",
    ],
    answer=r"$\frac{29}{32}$ of the ants reach the food near the mango tree and $\frac{3}{32}$ of the ants reach the food near the sugarcane field.",
)

S["M1.S4.T4.C14"] = dict(
    status="updated",
    note="The old answer gave 10/3 without the unit (acres).",
    steps=[
        r"Understand the question: a farmer gave $\frac{2}{3}$ acre of land to each of her $5$ grandchildren. We have to find the total land she gave.",
        r"The idea: the same amount is given $5$ times, so we multiply: total land $= 5 \times \frac{2}{3}$ acres.",
        r"Multiplication by $5$ means adding $5$ times: $5 \times \frac{2}{3} = \frac{2}{3} + \frac{2}{3} + \frac{2}{3} + \frac{2}{3} + \frac{2}{3}$.",
        r"The denominators are the same, so add the numerators: $\frac{2 + 2 + 2 + 2 + 2}{3} = \frac{10}{3}$.",
        r"Or in one step, multiply the whole number with the numerator: $\frac{5 \times 2}{3} = \frac{10}{3}$.",
        r"Write it as a mixed number: $\frac{10}{3} = 3\frac{1}{3}$ acres.",
    ],
    answer=r"The farmer gave $\frac{10}{3}$ acres, that is $3\frac{1}{3}$ acres, of land in all to her grandchildren.",
)

S["M1.S7.T7.C39"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a square of side $1$ unit is cut into $2$ equal columns and $4$ equal rows. We look at the striped rectangle at the top left and compare its area with length $\times$ breadth.",
        r"Its length is one of the $2$ equal parts of the side, which is $\frac{1}{2}$ unit.",
        r"Its breadth is one of the $4$ equal parts of the side, which is $\frac{1}{4}$ unit.",
        r"Area by counting: $2 \times 4 = 8$ such rectangles fill the square of area $1$ square unit. So one rectangle has area $\frac{1}{8}$ square unit.",
        r"Product of the sides: $\frac{1}{2} \times \frac{1}{4} = \frac{1}{8}$.",
        r"The two results are the same, so area $=$ length $\times$ breadth, even when the sides are fractions.",
        r"Check with the whole shaded top row: it is $1$ unit long and $\frac{1}{4}$ unit broad. It holds $2$ small rectangles, so its area is $\frac{2}{8} = \frac{1}{4}$ square unit, which is again $1 \times \frac{1}{4}$.",
    ],
    answer=r"Yes, the area of the rectangle is equal to the product of its length and breadth: $\frac{1}{2} \times \frac{1}{4} = \frac{1}{8}$ square unit.",
)
