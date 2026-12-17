S = {}

# Which is not a name for this square
S["M2.S13.T13.C51"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the figure: the square has $S$ at the top left, $P$ at the top right, $Q$ at the bottom right and $R$ at the bottom left.",
        r"The rule: a name of a square lists its corners in the order we meet them while travelling around it, starting at any corner. So two letters next to each other in a name must be joined by a side.",
        r"The four sides of this square are $SP$, $PQ$, $QR$ and $RS$.",
        r"Option $2$, $SPQR$: we go $S$ to $P$ to $Q$ to $R$ along the sides, so it is a correct name.",
        r"Option $3$, $RSPQ$: we go $R$ to $S$ to $P$ to $Q$ along the sides, so it is a correct name.",
        r"Option $4$, $QRSP$: we go $Q$ to $R$ to $S$ to $P$ along the sides, so it is a correct name.",
        r"Option $1$, $PQSR$: $P$ to $Q$ is a side, but $Q$ to $S$ goes straight across the square between opposite corners. It is a diagonal, not a side.",
    ],
    answer=r"$PQSR$ (option $1$) is not a name for this square, because it does not list the corners in order around the square.",
)

# 4-sided figure with all angles 90 degrees but unequal opposite sides
S["M2.S19.T19.C76"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we want a $4$-sided figure with all four angles equal to $90^\circ$, but with opposite sides of different lengths. We try to construct one.",
        r"Draw a base $AB = 8 \text{ cm}$. At $A$ and at $B$, draw perpendiculars to $AB$, both going upwards. This makes $\angle A = 90^\circ$ and $\angle B = 90^\circ$.",
        r"Both upright lines make $90^\circ$ with the same base, so they do not lean towards or away from each other. The gap between them stays $8 \text{ cm}$ at every height.",
        r"On the upright line at $A$, mark $D$ so that $AD = 5 \text{ cm}$.",
        r"For $\angle D = 90^\circ$, draw from $D$ a line perpendicular to $AD$. Let it meet the other upright line at $C$.",
        r"The line $DC$ goes straight across the gap between the upright lines, so $DC = 8 \text{ cm}$. This is the same as $AB$.",
        r"Since $DC$ goes straight across, $C$ is at the same height above the base as $D$. So $BC = 5 \text{ cm}$, the same as $AD$, and $\angle C = 90^\circ$.",
        r"If we made $BC$ longer or shorter than $AD$, the line $DC$ would slant, and the angles at $C$ and $D$ would no longer be $90^\circ$.",
    ],
    answer=r"No, it is not possible: a $4$-sided figure with all angles equal to $90^\circ$ always has equal opposite sides, so it is a rectangle.",
)

# Breaking Rectangles: three identical squares
S["M2.S23.T23.C102"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the figure: a rectangle is cut by two lines into three identical squares placed side by side. The top drawing in the picture shows this shape.",
        r"Plan with a rough diagram: the side of each square equals the breadth of the rectangle. Three such sides make the length, so length $= 3 \times$ breadth.",
        r"Choose the breadth as $3 \text{ cm}$. Then the length is $3 \times 3 = 9 \text{ cm}$.",
        r"Draw a line segment $PQ = 9 \text{ cm}$ with a ruler.",
        r"On $PQ$, mark the point $K$ at $3 \text{ cm}$ from $P$ and the point $L$ at $6 \text{ cm}$ from $P$.",
        r"At $P$ and at $Q$, draw perpendiculars to $PQ$. Mark $S$ on the perpendicular at $P$ with $PS = 3 \text{ cm}$, and $R$ on the perpendicular at $Q$ with $QR = 3 \text{ cm}$.",
        r"Join $SR$. Check that it measures $9 \text{ cm}$.",
        r"On $SR$, mark $M$ at $3 \text{ cm}$ from $S$ and $N$ at $6 \text{ cm}$ from $S$. Join $KM$ and $LN$.",
        r"Why it works: the three bases are $PK = 3 \text{ cm}$, $KL = 6 - 3 = 3 \text{ cm}$ and $LQ = 9 - 6 = 3 \text{ cm}$. Each part is also $3 \text{ cm}$ tall with all angles $90^\circ$, so each part is a square.",
    ],
    answer=r"Construct a rectangle $9 \text{ cm}$ long and $3 \text{ cm}$ broad and divide it at every $3 \text{ cm}$; this gives three identical squares, and any rectangle whose length is three times its breadth will work.",
)

# Square with a Hole
S["M2.S25.T25.C124"] = dict(
    status="updated",
    note="The question line 'the circular hole is the same as the centre of the square' is garbled in the book itself; solved as: the centre of the hole is the centre of the square.",
    steps=[
        r"Understand the figure: there is a square with a round hole in the middle. The centre of the circle is the same point as the centre of the square.",
        r"The idea: the centre of a square is the point where its two diagonals cross. So we draw the diagonals to find the centre of the circle.",
        r"Draw a line segment $AB = 8 \text{ cm}$. Draw perpendiculars at $A$ and $B$.",
        r"Mark $D$ on the perpendicular at $A$ and $C$ on the perpendicular at $B$ so that $AD = BC = 8 \text{ cm}$. Join $DC$ to complete the square.",
        r"Join $AC$ and $BD$. Name the point where they cross $O$.",
        r"Open the compass to $2 \text{ cm}$, put its tip at $O$ and draw the circle.",
        r"Why it works: $O$ is at the same distance from all four sides, namely $8 \div 2 = 4 \text{ cm}$. So the circle leaves an equal gap of $4 - 2 = 2 \text{ cm}$ from every side.",
        r"The diagonals were only helping lines, so they can now be rubbed out.",
    ],
    answer=r"The centre of the circle must be the point where the two diagonals of the square cross, and a circle of radius $2 \text{ cm}$ drawn there in a square of side $8 \text{ cm}$ gives the figure.",
)

# Explore: diagonal dividing the angles equally
S["M3.S29.T29.C144"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a diagonal of a rectangle splits each of two opposite $90^\circ$ angles into two parts. We want the two parts to be equal.",
        r"Equal parts means each part must be $90 \div 2 = 45^\circ$.",
        r"Try a rectangle $PQRS$ with $PQ = 6 \text{ cm}$ and $QR = 4 \text{ cm}$ and draw the diagonal $PR$. On measuring, the two parts of $\angle P$ are about $34^\circ$ and $56^\circ$, which are not equal.",
        r"Now try a square: draw $PQ = 5 \text{ cm}$, draw perpendiculars at $P$ and $Q$, mark $S$ and $R$ on them at $5 \text{ cm}$, and join $SR$.",
        r"Draw the diagonal $PR$ and measure with a protractor. Both parts of $\angle P$ are $45^\circ$, and both parts of $\angle R$ are $45^\circ$.",
        r"Why it happens: fold the square along $PR$. The side $PS$ falls exactly on the side $PQ$, because the sides are equal and both angles $\angle Q$ and $\angle S$ are $90^\circ$. So the two parts of the angle match.",
        r"Why other rectangles fail: suppose $PQ$ is longer than $PS$. Inside the rectangle, draw a square of side $PS$ with one corner at $P$. The diagonal of this square makes $45^\circ$ with $PQ$.",
        r"The corner $R$ of the rectangle is farther along than the corner of this square. So $PR$ leans more towards $PQ$, and the part of the angle next to $PQ$ is less than $45^\circ$.",
    ],
    answer=r"The adjacent sides must be equal, that is, the rectangle must be a square; then the diagonal divides each of the opposite angles into two equal parts of $45^\circ$.",
)

# Think: all points 4 cm from P
S["M1.S4.T4.C11"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we imagine marking every point that is exactly $4 \text{ cm}$ away from the point $P$, and we ask what shape these points make.",
        r"Mark $P$. Then mark points $4 \text{ cm}$ to its right, to its left, above it and below it.",
        r"Now mark more points, each $4 \text{ cm}$ from $P$, in the directions between these. As the points increase, the gaps between them get smaller.",
        r"All the points together make a round curve with $P$ in the middle. This curve is a circle.",
        r"We can draw it with a compass: open it to $4 \text{ cm}$ against a ruler, keep the tip fixed at $P$ and turn the pencil one full round.",
        r"Check: take any point on the curve and measure its distance from $P$. It is $4 \text{ cm}$. Points inside the curve are nearer than $4 \text{ cm}$ and points outside are farther.",
    ],
    answer=r"All the points that are $4 \text{ cm}$ from $P$ form a circle with centre $P$ and radius $4 \text{ cm}$.",
)

# Figure it Out 8.1, Q1
S["M1.S9.T9.C37"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the figure: the central line is $AB = 8 \text{ cm}$. The picture shows the first half circle of the wave, from $A$ to $X$. The full wave has a second, identical half circle below the line, from $X$ to $B$.",
        r"Since the two half circles are identical, they cover equal lengths of the line. So $AX = XB$.",
        r"Find $AX$: $8 \div 2 = 4 \text{ cm}$.",
        r"The flat side $AX$ of the first half circle is a diameter of its circle. The radius is half of the diameter.",
        r"Find the radius: $4 \div 2 = 2 \text{ cm}$.",
        r"So the compass tip goes at the middle point of $AX$, which is $2 \text{ cm}$ from $A$. With radius $2 \text{ cm}$, the half circle runs from $A$ to $X$.",
        r"Check: the second half circle is also $4 \text{ cm}$ wide, and $4 + 4 = 8 \text{ cm}$, which is the length of $AB$.",
    ],
    answer=r"The compass should be opened to a radius of $2 \text{ cm}$, and the length of $AX$ should be $4 \text{ cm}$.",
)

# Figure it Out 8.2, Q1
S["M2.S15.T15.C55"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the figure: there is a rectangle in the middle and four identical small squares, one outside each corner. The squares do not touch the rectangle.",
        r"On dot paper we count the spaces between dots. We choose a rectangle $8$ spaces long and $4$ spaces tall.",
        r"Draw the rectangle: from a dot, go $8$ spaces right, $4$ spaces down, $8$ spaces left and $4$ spaces up.",
        r"From the top left corner of the rectangle, move $1$ space left and $1$ space up, and mark that dot. From this dot, draw a $2$ by $2$ square going left and up.",
        r"At the top right corner, move $1$ space right and $1$ space up, and draw a $2$ by $2$ square going right and up.",
        r"At the bottom left corner, move $1$ space left and $1$ space down, and draw a $2$ by $2$ square going left and down.",
        r"At the bottom right corner, move $1$ space right and $1$ space down, and draw a $2$ by $2$ square going right and down.",
        r"Why it is symmetrical: all four squares are the same size and each is the same diagonal step from its corner. So the left side matches the right side, and the top matches the bottom.",
    ],
    answer=r"Draw the rectangle first, then from each corner move one dot diagonally outwards and draw an equal square there; using the same counts at all four corners places the squares symmetrically (other sizes also work).",
)

# Figure it Out 8.2, Q2
S["M2.S15.T15.C57"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: there are four figures $A$, $B$, $C$ and $D$ on a dot grid. A square needs all four sides equal and all four angles equal to $90^\circ$.",
        r"Figure $A$: every side goes $4$ dot spaces across and $4$ spaces up or down. So all four sides are equal.",
        r"In $A$, each side is exactly halfway between flat and upright, so it makes $45^\circ$ with the upright line through a top or bottom corner. That corner is $45^\circ + 45^\circ = 90^\circ$.",
        r"A protractor shows that all the other angles of $A$ are also $90^\circ$. So $A$ is a square.",
        r"Figure $B$: every side goes $3$ spaces across and $4$ spaces up or down, so the sides are equal. But each side at the top is closer to upright, so the top angle is less than $90^\circ$. So $B$ is not a square.",
        r"Figure $C$: every side goes $5$ spaces across and $4$ spaces up or down, so the sides are equal. But each side at the top is closer to flat, so the top angle is more than $90^\circ$. So $C$ is not a square.",
        r"Figure $D$: the short sides go $2$ spaces one way and $1$ the other, while the long sides go $4$ spaces one way and $2$ the other. The sides are not all equal, so $D$ is a rectangle but not a square.",
    ],
    answer=r"Only figure $A$ is a square, because it is the only one with four equal sides and four angles of $90^\circ$.",
)

# Exploration: farthest distance and the diagonals
S["M2.S21.T21.C97"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $ABCD$ is a rectangle with $AB = 7 \text{ cm}$ and $BC = 4 \text{ cm}$. $X$ can be anywhere on the side $AD$ and $Y$ anywhere on the side $BC$.",
        r"Start with $X$ at $A$ and $Y$ at $B$. Then $XY = AB = 7 \text{ cm}$.",
        r"Keep $X$ at $A$ and move $Y$ towards $C$. The line $XY$ becomes more slanted and longer: with $Y$ at $2 \text{ cm}$ from $B$, it measures about $7 \text{ cm } 3 \text{ mm}$.",
        r"$XY$ is longest when the two points are at opposite ends of their sides. This happens when $X$ is at $A$ and $Y$ is at $C$, or when $X$ is at $D$ and $Y$ is at $B$.",
        r"In the first case $XY$ is the diagonal $AC$. In the second case $XY$ is the diagonal $BD$.",
        r"Measure both diagonals in the construction. Each is about $8 \text{ cm } 1 \text{ mm}$, so $AC = BD$.",
    ],
    answer=r"The farthest distance between $X$ and $Y$ is equal to the length of the diagonal $AC$ and also to the diagonal $BD$, about $8 \text{ cm } 1 \text{ mm}$.",
)

# Solved example 2: which line can be drawn first
S["M3.S33.T33.C166"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to construct a rectangle $ABCD$ with side $CD = 5 \text{ cm}$ and diagonal $BD = 7 \text{ cm}$. The rough diagram shows where these lie.",
        r"The first line must be one whose length we know and which needs no other line to place it.",
        r"The sides $BC$ and $AD$ cannot be drawn first, because their lengths are not given.",
        r"The diagonal $BD$ has a known length, but after drawing it we would not know in which direction to draw the side from $D$. So the point $C$ could not be placed easily.",
        r"The side $CD = 5 \text{ cm}$ can be drawn at once with a ruler.",
        r"After it, the other lines follow: a perpendicular at $C$, because $\angle BCD = 90^\circ$, and then the point $B$ on it, $7 \text{ cm}$ from $D$.",
    ],
    answer=r"The base $CD$ of length $5 \text{ cm}$ can be drawn first.",
)

# Solved example 2: how to spot the point B
S["M3.S33.T33.C168"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the figure: the base $CD = 5 \text{ cm}$ is drawn, and the line $l$ is perpendicular to $CD$ at $C$.",
        r"$B$ lies on $l$ because $\angle BCD$ is a corner of the rectangle and must be $90^\circ$.",
        r"The other fact we know: $BD$ is the diagonal of the rectangle, so $BD = 7 \text{ cm}$. Therefore $B$ is the point on $l$ that is $7 \text{ cm}$ from $D$.",
        r"One way is to keep the zero mark of a ruler at $D$ and turn the ruler until the $7 \text{ cm}$ mark falls on $l$. This needs trial and error.",
        r"A better way uses a compass: all the points that are $7 \text{ cm}$ from $D$ form a circle with centre $D$ and radius $7 \text{ cm}$.",
        r"So draw this circle, or only the part of it near $l$. The point where it cuts $l$ is $B$.",
    ],
    answer=r"We know that $B$ is $7 \text{ cm}$ from $D$, so we spot it where a circle of radius $7 \text{ cm}$ with centre $D$ cuts the line $l$.",
)

# Solved example 2: spot B on the circle
S["M3.S33.T33.C170"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the figure: a circle of radius $7 \text{ cm}$ is drawn with centre $D$, and the line $l$ rises from $C$ at $90^\circ$ to $DC$.",
        r"Every point on the circle is exactly $7 \text{ cm}$ from $D$.",
        r"$B$ must be $7 \text{ cm}$ from $D$, so it lies on the circle. $B$ must also lie on $l$.",
        r"The only point of the drawn line $l$ that is also on the circle is where they cross, above $C$. That point is $B$.",
        r"Check: join $D$ to $B$ and measure. $DB = 7 \text{ cm}$, and $\angle BCD = 90^\circ$.",
        r"To finish the rectangle, draw a perpendicular to $DC$ at $D$ and a perpendicular to $CB$ at $B$. They meet at the fourth corner $A$.",
    ],
    answer=r"The point $B$ is where the circle cuts the line $l$ above $C$, because that point is on $l$ and is also $7 \text{ cm}$ from $D$.",
)
