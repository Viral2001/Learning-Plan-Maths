S = {}

# ---------------------------------------------------------------------------------------------- Perimeter Puzzles
S["M1.S5.T5.C18"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a rectangle has a perimeter of $12$ m and a length of $3$ m. We have to find its breadth.",
        r"The idea: the perimeter is $2 \times (\text{length} + \text{breadth})$. So the length and the breadth together make half of the perimeter.",
        r"Find half of the perimeter: $12 \div 2 = 6$. So length and breadth add up to $6$ m.",
        r"Take away the length to get the breadth: $6 - 3 = 3$. So the breadth is $3$ m.",
        r"Check: $2 \times (3 + 3) = 2 \times 6 = 12$ m, which is the given perimeter. The length and breadth are equal, so this rectangle is a square.",
    ],
    answer=r"The breadth of the rectangle is $3$ m.",
)

S["M1.S5.T5.C22"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a triangle has a perimeter of $55$ cm. Two of its sides are $20$ cm and $14$ cm. We have to find the third side.",
        r"The idea: the perimeter of a triangle is the sum of its three sides. So the third side is what is left after taking the two known sides away from the perimeter.",
        r"Add the two known sides: $20 + 14 = 34$ cm.",
        r"Subtract this from the perimeter: $55 - 34 = 21$ cm.",
        r"Check: $20 + 14 + 21 = 55$ cm, which is the given perimeter.",
    ],
    answer=r"The third side of the triangle is $21$ cm long.",
)

S["M1.S5.T5.C20"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a wire is shaped into a rectangle with sides $5$ cm and $3$ cm. The same wire is then bent into a square. We have to find the side of the square.",
        r"The idea: the wire is not cut or stretched, so its length stays the same. So the perimeter of the square is equal to the perimeter of the rectangle.",
        r"Add the length and breadth of the rectangle: $5 + 3 = 8$ cm.",
        r"Find the perimeter of the rectangle, which is the length of the wire: $2 \times 8 = 16$ cm.",
        r"A square has $4$ equal sides, so share the wire into $4$ equal parts: $16 \div 4 = 4$ cm.",
        r"Check: a square of side $4$ cm has perimeter $4 \times 4 = 16$ cm, the same as the wire.",
    ],
    answer=r"Each side of the square will be $4$ cm long.",
)

S["M1.S5.T5.C24"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a rectangular park is $150$ m long and $120$ m broad. The fence costs ₹$40$ for each metre. We have to find the total cost.",
        r"The idea: the fence goes once around the edge of the park, so its length is the perimeter of the park. The cost is that length multiplied by the cost of one metre.",
        r"Add the length and the breadth: $150 + 120 = 270$ m.",
        r"Find the perimeter: $2 \times 270 = 540$ m. So $540$ m of fence is needed.",
        r"Multiply by the cost of one metre: $540 \times 40 = 21{,}600$.",
        r"Check: $500$ m costs $500 \times 40 = 20{,}000$ and $40$ m costs $40 \times 40 = 1{,}600$, and $20{,}000 + 1{,}600 = 21{,}600$.",
    ],
    answer=r"The cost of fencing the park is ₹$21{,}600$.",
)

# ---------------------------------------------------------------------------------------------- Straight and slanted units
S["M1.S9.T9.C50"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a triangle is drawn on a dot grid. We have to decide whether its perimeter is $9$ units, as Akshi says, or more than $9$ units, as Toshi says.",
        r"Take $1$ straight unit as the distance between two neighbouring dots, going straight across or straight down.",
        r"The top side of the triangle goes straight across, and it is $3$ straight units long.",
        r"The left side goes straight down, and it is also $3$ straight units long.",
        r"The third side is slanted. It is made of $3$ equal slanting steps, and each step goes $1$ dot across and $1$ dot down. Call each step a diagonal unit.",
        r"Akshi's total is $3 + 3 + 3 = 9$. This is right only if a diagonal unit is as long as a straight unit.",
        r"Compare the two lengths: put the compass point on a dot and draw a circle of radius $1$ straight unit. It passes through the dot just beside it, but the slanting neighbour stays outside the circle. So a diagonal unit is longer than a straight unit.",
        r"So the perimeter is $3 + 3 = 6$ straight units together with $3$ diagonal units, written as $6s + 3d$. This is more than $9$ straight units.",
        r"Check by measuring: if the dots are $1$ cm apart, a diagonal unit is about $1$ cm $4$ mm, which is $14$ mm. The three slanting steps make $3 \times 14 = 42$ mm, and the straight sides make $6$ cm, so the total is about $10$ cm $2$ mm, which is more than $9$ cm.",
    ],
    answer=r"Toshi is right: the perimeter is $6$ straight units and $3$ diagonal units ($6s + 3d$), which is more than $9$ units because each diagonal unit is longer than a straight unit.",
)

S["M1.S9.T9.C52"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: there are four closed figures on a dot grid. We have to write the perimeter of each one using straight units ($s$) and diagonal units ($d$).",
        r"The idea: a step between two neighbouring dots going across or up and down is $s$, and a slanting step is $d$. The two lengths are different, so we go once round each figure and count them separately.",
        r"Figure $1$ (first from the left), starting at its top left corner: $3s$ to the right, $1d$ slanting down, $1s$ to the left, $1s$ down, $1d$ slanting down, then $3s$ up to the start.",
        r"Figure $1$ total: straight units $3 + 1 + 1 + 3 = 8$ and diagonal units $1 + 1 = 2$, so its perimeter is $8s + 2d$.",
        r"Figure $2$ (the one with two peaks), starting at the left peak: $1d$ down to the dip, $1d$ up to the right peak, $1d$ down, $1s$ down, $1d$ down, $2s$ along the bottom, $1d$ up, $1s$ up, then $1d$ up to the start.",
        r"Figure $2$ total: straight units $1 + 2 + 1 = 4$ and diagonal units $1 + 1 + 1 + 1 + 1 + 1 = 6$, so its perimeter is $4s + 6d$.",
        r"Figure $3$ (the third one), starting at its top left corner: $1s$ right, $1d$ down, $1d$ down, $3s$ right, $1d$ up, $1d$ up, $1s$ right, $2s$ down, $1d$ down, $3s$ left, $1d$ up, then $2s$ up to the start.",
        r"Figure $3$ total: straight units $1 + 3 + 1 + 2 + 3 + 2 = 12$ and diagonal units $1 + 1 + 1 + 1 + 1 + 1 = 6$, so its perimeter is $12s + 6d$.",
        r"Figure $4$ (shaped like the letter N), starting at its top left corner: $1s$ right, $3d$ down, $3s$ up, $1s$ right, $4s$ down, $1s$ left, $3d$ up, $3s$ down, $1s$ left, then $4s$ up to the start.",
        r"Figure $4$ total: straight units $1 + 3 + 1 + 4 + 1 + 3 + 1 + 4 = 18$ and diagonal units $3 + 3 = 6$, so its perimeter is $18s + 6d$.",
    ],
    answer=r"From left to right, the perimeters of the four figures are $8s + 2d$, $4s + 6d$, $12s + 6d$ and $18s + 6d$ units.",
)

S["M1.S9.T9.C56"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find the perimeters of some objects with regular shapes, and then make one rule that works for every regular polygon.",
        r"The idea: a regular polygon has all its sides equal and all its angles equal. So we measure just one side and add that length once for each side.",
        r"Square: suppose a floor tile has each side $30$ cm long. Its perimeter is $30 + 30 + 30 + 30 = 120$ cm, which is $4 \times 30 = 120$ cm.",
        r"Equilateral triangle: suppose a triangular sign board has each side $60$ cm long. Its perimeter is $3 \times 60 = 180$ cm.",
        r"Regular hexagon: suppose a six sided floor tile has each side $10$ cm long. Its perimeter is $6 \times 10 = 60$ cm.",
        r"Look at the pattern: the side length was multiplied by $4$ for the square, by $3$ for the triangle and by $6$ for the hexagon. Each time this is the number of sides.",
        r"So for any regular polygon, perimeter $=$ number of sides $\times$ length of one side.",
        r"Use the rule on another shape: a regular pentagon of side $5$ cm has perimeter $5 \times 5 = 25$ cm, and a regular octagon of side $8$ cm has perimeter $8 \times 8 = 64$ cm.",
        r"Other objects and other measurements can be chosen. The perimeters will change, but the rule stays the same.",
    ],
    answer=r"For example, a square tile of side $30$ cm has a perimeter of $120$ cm, and in general the perimeter of any regular polygon is its number of sides multiplied by the length of one side.",
)

# ---------------------------------------------------------------------------------------------- Covering a Region
S["M2.S14.T14.C73"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a rectangular garden is $25$ m long and its area is $300$ sq m. We have to find its width.",
        r"The idea: area of a rectangle $=$ length $\times$ width. So $25 \times \text{width} = 300$.",
        r"To find the missing number in a multiplication, divide: width $= 300 \div 25$.",
        r"Count the groups of $25$: $10$ groups make $25 \times 10 = 250$, and $300 - 250 = 50$ is left.",
        r"The $50$ left over makes $2$ more groups of $25$, so $300 \div 25 = 10 + 2 = 12$.",
        r"Check: $25 \times 12 = 300$ sq m, which is the given area.",
    ],
    answer=r"The width of the garden is $12$ m.",
)

S["M2.S14.T14.C77"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a coconut grove is $100$ m long and $50$ m wide. Each tree needs $25$ sq m. We have to find the greatest number of trees that can be planted.",
        r"The idea: find the area of the whole grove, then find how many pieces of $25$ sq m it contains.",
        r"Area of the grove $=$ length $\times$ width, so it is $100 \times 50 = 5{,}000$ sq m.",
        r"Divide by the area needed for one tree: $5{,}000 \div 25 = 200$.",
        r"Check that the pieces really fit: give each tree a square of side $5$ m, since $5 \times 5 = 25$ sq m.",
        r"Along the length there are $100 \div 5 = 20$ squares, and along the width there are $50 \div 5 = 10$ squares.",
        r"That gives $20 \times 10 = 200$ squares with no land left over.",
    ],
    answer=r"At most $200$ coconut trees can be planted in the grove.",
)

S["M2.S14.T14.C75"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a plot is $500$ m long and $200$ m wide. Tiling costs ₹$8$ for every $100$ sq m. We have to find the total cost.",
        r"The idea: find the area of the plot, count how many lots of $100$ sq m it has, and charge ₹$8$ for each lot.",
        r"Area of the plot: $500 \times 200 = 1{,}00{,}000$ sq m.",
        r"Number of lots of $100$ sq m: $1{,}00{,}000 \div 100 = 1{,}000$.",
        r"Cost of $1{,}000$ lots: $1{,}000 \times 8 = 8{,}000$.",
        r"Check going backwards: ₹$8{,}000$ pays for $8{,}000 \div 8 = 1{,}000$ lots, which cover $1{,}000 \times 100 = 1{,}00{,}000$ sq m, the whole plot.",
    ],
    answer=r"The cost of tiling the plot is ₹$8{,}000$.",
)

# ---------------------------------------------------------------------------------------------- More or Less
S["M2.S21.T21.C148"] = dict(
    status="corrected",
    note="The old answer gave the smallest perimeter as '12 sq. units'. Perimeter is a length, so it is 12 units. The yes/no conclusion is unchanged.",
    steps=[
        r"Understand the question: with $9$ unit squares, the smallest perimeter is $12$ units, the largest is $20$ units and we also made $18$ units. We have to find whether other shapes have these same perimeters.",
        r"The idea: $9$ separate squares have $9 \times 4 = 36$ sides. Each time two squares share a side, $2$ sides move inside the figure. So perimeter $= 36 - 2 \times (\text{number of shared sides})$.",
        r"Perimeter $12$: draw the smallest rectangle around the figure. Every column shows a top side and a bottom side, and every row shows a left side and a right side, so the perimeter of the figure is at least the perimeter of this rectangle.",
        r"So for a perimeter of $12$ units, the length and breadth of that rectangle add up to at most $6$. To hold $9$ squares, the only choice is $3$ by $3$, and it must be completely filled. So the $3$ by $3$ square is the only shape.",
        r"Perimeter $20$: we need $(36 - 20) \div 2 = 8$ shared sides. A straight row of $9$ squares has exactly $8$.",
        r"Another shape for $20$: put $5$ squares in an upright column and $4$ more in a row going right from the bottom square. It has $4 + 4 = 8$ shared sides, so its perimeter is also $20$ units.",
        r"Perimeter $18$: we need $(36 - 18) \div 2 = 9$ shared sides. A row of $7$ squares with $2$ squares on top of its left end has $6 + 1 + 2 = 9$.",
        r"Another shape for $18$: make a $2$ by $2$ block and join a straight tail of $5$ squares to one side of it. It has $4 + 5 = 9$ shared sides, so its perimeter is also $18$ units.",
        r"So the reasoning is: many arrangements have $8$ or $9$ shared sides, but only the tightly packed square has as many as $12$.",
    ],
    answer=r"Yes, many different shapes have a perimeter of $18$ units or $20$ units, but only one shape, the $3$ by $3$ square, has the smallest perimeter of $12$ units.",
)

# ---------------------------------------------------------------------------------------------- Area maze
S["M2.S23.T23.C165"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a big rectangle is cut into four smaller rectangles. The top ones have areas $13$ sq cm and $26$ sq cm, the bottom left one is $15$ sq cm, and we have to find the bottom right one.",
        r"The idea: area of a rectangle $=$ width $\times$ height. Two rectangles in the same row have the same height, so their areas change only with their widths.",
        r"Compare the top two areas: $26 = 2 \times 13$. So the right column is twice as wide as the left column.",
        r"The bottom two rectangles also have the same height as each other, and they use the same two column widths.",
        r"So the bottom right area is twice the bottom left area: $2 \times 15 = 30$ sq cm.",
        r"Check: the left column has area $13 + 15 = 28$ sq cm and the right column has area $26 + 30 = 56$ sq cm, which is $2 \times 28$.",
    ],
    answer=r"The missing area is $30$ sq cm.",
)

# ---------------------------------------------------------------------------------------------- Tangram
S["M2.S15.T15.C83"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: in the tangram, D is the green square, C is the small triangle below the centre and E is the small triangle at the top right. We have to compare their areas.",
        r"The idea: if some pieces cover another piece exactly, with no gap and no overlap, then their areas add up to the area of that piece.",
        r"Look at piece C: it has a right angle at the centre, and each of the two sides making that angle is as long as a side of the square D. One of these sides is the edge that C shares with D.",
        r"Now draw one diagonal of the square D. It cuts D into two equal triangles, and each has a right angle between two sides of D.",
        r"So piece C is exactly the same size and shape as one half of D.",
        r"Piece E also has a right angle between two sides as long as a side of D, one of them being the edge it shares with D. So E is the same size and shape as the other half of D.",
        r"So C and E together cover D exactly: area of D $=$ area of C $+$ area of E.",
        r"Since C and E have equal areas, the area of D is $2$ times the area of C.",
        r"Check with cut out pieces: place C and E on top of D. They fill it completely without overlapping.",
    ],
    answer=r"Shape D is $2$ times as big as Shape C, and Shapes C and E have equal areas and together cover Shape D exactly.",
)

# ---------------------------------------------------------------------------------------------- Counting Squares
S["M2.S17.T17.C102"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: there are four figures on a dot grid. We have to find the area of each, where one small square with a dot at each corner is $1$ square unit.",
        r"The idea: count the full squares inside each figure. A slanting side cuts a square along its diagonal into two equal halves, so each half square is $\frac{1}{2}$ square unit.",
        r"Figure $1$ (first from the left) has $3$ full squares (two along the top and one under the left one) and $2$ half squares (one at the end of the top part and one at the bottom of the left part).",
        r"Area of Figure $1$: $3 + \frac{1}{2} + \frac{1}{2} = 4$ square units.",
        r"Figure $2$ has $6$ full squares ($4$ across the middle and $2$ below them) and $6$ half squares ($4$ in the two peaks and $2$ at the bottom corners).",
        r"Six halves make $3$ whole units, so the area of Figure $2$ is $6 + 3 = 9$ square units.",
        r"Figure $3$ has $7$ full squares ($2$ on the left, $2$ on the right and $3$ along the bottom) and $6$ half squares ($2$ beside the left squares, $2$ beside the right squares and $2$ at the bottom corners).",
        r"Area of Figure $3$: $7 + 3 = 10$ square units.",
        r"Figure $4$ (the letter N) has $8$ full squares ($4$ in each upright bar) and $6$ half squares in the slanting bar.",
        r"Area of Figure $4$: $8 + 3 = 11$ square units.",
    ],
    answer=r"From left to right, the areas of the four figures are $4$, $9$, $10$ and $11$ square units.",
)

# ---------------------------------------------------------------------------------------------- 9 unit squares
S["M2.S21.T21.C142"] = dict(
    status="corrected",
    note="Unit fixed: the old answer gave the perimeter in cm, but the figure is made of unit squares, so it is 12 units. The value is unchanged.",
    steps=[
        r"Understand the question: we join $9$ unit squares side to side into one figure with no holes. We have to find the smallest perimeter it can have.",
        r"The idea: each time two squares share a side, that side moves inside the figure and leaves the boundary. So the squares should be packed as tightly as possible.",
        r"Arrange the $9$ squares in $3$ rows of $3$. This makes a square of side $3$ units.",
        r"Its perimeter is $4 \times 3 = 12$ units.",
        r"Why nothing smaller works: draw the smallest rectangle around any such figure. Every column shows a top side and a bottom side, and every row shows a left side and a right side, so the figure's perimeter is at least the rectangle's perimeter.",
        r"The rectangle must have room for $9$ squares. If its length and breadth added up to $5$ or less, it would hold at most $2 \times 3 = 6$ squares, which is too few.",
        r"So its length and breadth add up to at least $6$, and the perimeter is at least $2 \times 6 = 12$ units.",
    ],
    answer=r"The smallest possible perimeter is $12$ units, and it comes from a square of side $3$ units.",
)

S["M2.S21.T21.C144"] = dict(
    status="corrected",
    note="Unit fixed: the old answer gave the perimeter in cm, but the figure is made of unit squares, so it is 20 units. The value is unchanged.",
    steps=[
        r"Understand the question: we join $9$ unit squares side to side into one figure with no holes. We have to find the largest perimeter it can have.",
        r"The idea: $9$ separate squares have $9 \times 4 = 36$ sides, and each shared side removes $2$ of them from the boundary. So we want as few shared sides as possible.",
        r"Start with one square. Each of the other $8$ squares must share at least one side with the figure already made, otherwise it is not joined.",
        r"So there are at least $8$ shared sides.",
        r"The largest perimeter is therefore $36 - 2 \times 8 = 20$ units.",
        r"A straight row of $9$ squares has exactly $8$ shared sides. It is a rectangle of length $9$ units and breadth $1$ unit.",
        r"Check: its perimeter is $2 \times (9 + 1) = 20$ units.",
    ],
    answer=r"The largest possible perimeter is $20$ units, which a straight row of $9$ unit squares gives.",
)

S["M2.S21.T21.C146"] = dict(
    status="corrected",
    note="The old answer was only the two arrow labels of the picture ('1 Unit, 3 Units'). The new text builds the figure shown in the picture.",
    steps=[
        r"Understand the question: we have to join $9$ unit squares into one figure whose perimeter is $18$ units.",
        r"The idea: $9$ separate squares have $36$ sides and each shared side removes $2$ from the boundary. So we need $(36 - 18) \div 2 = 9$ shared sides.",
        r"First place $3$ squares in a row. This is the bottom row, and it is $3$ units long.",
        r"Next place a row of $4$ squares above it, so that its first square sits on the third square of the bottom row.",
        r"Then place $2$ squares on top of the first two squares of the middle row. This uses $3 + 4 + 2 = 9$ squares.",
        r"Shared sides inside the rows: $2 + 3 + 1 = 6$.",
        r"Shared sides between the rows: $1$ between the bottom and middle rows and $2$ between the middle and top rows, so the total is $6 + 1 + 2 = 9$.",
        r"So the perimeter is $36 - 2 \times 9 = 18$ units.",
        r"Check by counting the boundary: $6$ sides face up, $6$ face down, $3$ face left and $3$ face right, and $6 + 6 + 3 + 3 = 18$.",
        r"This is one model figure. Other arrangements with $9$ shared sides also have a perimeter of $18$ units.",
    ],
    answer=r"Rows of $3$, $4$ and $2$ unit squares, stepped as described above, make a figure with a perimeter of $18$ units.",
)

# ---------------------------------------------------------------------------------------------- Pulling It Together
S["M3.S25.T25.C171"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have rectangles of $5$ m by $10$ m and $2$ m by $7$ m. We have to give the sides of one rectangle whose area equals both areas added together.",
        r"The idea: area of a rectangle $=$ length $\times$ breadth. Find the total area, then find two numbers that multiply to give it.",
        r"Area of the first rectangle: $5 \times 10 = 50$ sq m.",
        r"Area of the second rectangle: $2 \times 7 = 14$ sq m.",
        r"Total area: $50 + 14 = 64$ sq m.",
        r"Pairs of whole numbers with product $64$: $64 = 64 \times 1 = 32 \times 2 = 16 \times 4 = 8 \times 8$.",
        r"Take length $16$ m and breadth $4$ m. Check: $16 \times 4 = 64$ sq m. The other pairs also work, and $8$ by $8$ is a square, which is a special rectangle.",
    ],
    answer=r"The new rectangle can be $16$ m long and $4$ m wide, and $8$ m by $8$ m, $32$ m by $2$ m or $64$ m by $1$ m also work.",
)

S["M3.S25.T25.C173"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a rectangular garden is $50$ m long and has an area of $1{,}000$ sq m. We have to find its width.",
        r"The idea: area $=$ length $\times$ width, so $50 \times \text{width} = 1{,}000$.",
        r"To find the missing number, divide the area by the length: width $= 1{,}000 \div 50$.",
        r"There are $2$ groups of $50$ in every $100$, and $1{,}000$ has $10$ hundreds, so $1{,}000 \div 50 = 10 \times 2 = 20$.",
        r"Check: $50 \times 20 = 1{,}000$ sq m, which is the given area.",
    ],
    answer=r"The width of the garden is $20$ m.",
)

S["M3.S25.T25.C175"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a floor is $5$ m long and $4$ m wide. A square carpet of side $3$ m is laid on it. We have to find the area of floor that stays uncovered.",
        r"The idea: the carpet fits inside the floor, so the uncovered area $=$ area of the floor $-$ area of the carpet.",
        r"Area of the floor: $5 \times 4 = 20$ sq m.",
        r"Area of the carpet: $3 \times 3 = 9$ sq m.",
        r"Subtract: $20 - 9 = 11$ sq m.",
        r"Check: the carpeted part and the uncovered part together give $9 + 11 = 20$ sq m, the whole floor.",
    ],
    answer=r"The area of the floor that is not carpeted is $11$ sq m.",
)

S["M3.S25.T25.C177"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a garden is $15$ m long and $12$ m wide. A flower bed $2$ m long and $1$ m wide is dug at each of its four corners. We have to find the area left for the lawn.",
        r"The idea: the four beds are in different corners and do not overlap, so lawn area $=$ garden area $-$ area of the four beds.",
        r"Area of the garden: $15 \times 12 = 180$ sq m.",
        r"Area of one flower bed: $2 \times 1 = 2$ sq m.",
        r"Area of four flower beds: $4 \times 2 = 8$ sq m.",
        r"Area left for the lawn: $180 - 8 = 172$ sq m.",
        r"Check: lawn and beds together give $172 + 8 = 180$ sq m, the whole garden.",
    ],
    answer=r"The area available for the lawn is $172$ sq m.",
)

S["M3.S25.T25.C185"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a square paper is folded in half and cut along the fold into two rectangles. We have to find which of the four statements is true for every such square.",
        r"Take a square of side $10$ cm as an example. Its area is $10 \times 10 = 100$ sq cm and its perimeter is $4 \times 10 = 40$ cm.",
        r"Each rectangle is $10$ cm long and $5$ cm wide. Its area is $10 \times 5 = 50$ sq cm and its perimeter is $2 \times (10 + 5) = 30$ cm.",
        r"Statement a is false: each rectangle has area $50$ sq cm, which is less than $100$ sq cm, because it is only half of the square.",
        r"Statement b is false: the two rectangle perimeters add up to $30 + 30 = 60$ cm, and the square's perimeter $40$ cm is not greater than $60$ cm.",
        r"Statement c is true for this square: $1\frac{1}{2} \times 40 = 60$ cm.",
        r"Why c is true for every square: each rectangle has two sides as long as the square's side and two sides half as long, so its perimeter equals $3$ sides of the square.",
        r"The two rectangles together have $3 + 3 = 6$ sides of the square, while the square has $4$. Since $1\frac{1}{2} \times 4 = 6$, statement c always holds.",
        r"Statement d is false: the two rectangles together make exactly the square, $50 + 50 = 100$ sq cm, so the square's area is equal to their total, not three times it.",
    ],
    answer=r"Only statement c is true: the perimeters of the two rectangles added together are always $1\frac{1}{2}$ times the perimeter of the square.",
)
