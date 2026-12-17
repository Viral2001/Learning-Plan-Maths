S = {}

S["M3.S14.T14.C75"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: line $t$ crosses lines $l$ and $m$. At $l$ it makes $\angle 1$, $\angle 2$, $\angle 3$ and $\angle 4$, and at $m$ it makes $\angle 5$, $\angle 6$, $\angle 7$ and $\angle 8$, numbered clockwise from the upper left. Can all eight have different measures?",
        r"The idea: when two lines cross, the angles opposite each other (vertically opposite angles) are always equal.",
        r"Where $t$ crosses $l$, this gives $\angle 1 = \angle 3$ and $\angle 2 = \angle 4$.",
        r"Where $t$ crosses $m$, this gives $\angle 5 = \angle 7$ and $\angle 6 = \angle 8$.",
        r"So the eight angles make four pairs of equal angles. There can be at most four different measures.",
        r"For example, suppose $\angle 1 = 100^\circ$. Then $\angle 3 = 100^\circ$, and by linear pairs $\angle 2 = \angle 4 = 180^\circ - 100^\circ = 80^\circ$.",
        r"Suppose also that $\angle 5 = 110^\circ$. Then $\angle 7 = 110^\circ$ and $\angle 6 = \angle 8 = 180^\circ - 110^\circ = 70^\circ$. Only four different measures appear: $100^\circ$, $80^\circ$, $110^\circ$ and $70^\circ$.",
    ],
    answer=r"No, all eight angles cannot have different measures, because the four pairs of vertically opposite angles are equal, so there are at most four different measures.",
)

S["M1.S4.T4.C10"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: two straight lines, $l$ and $m$, cross each other. We have to count the angles formed where they cross.",
        r"The two lines meet at one point. From this point, line $l$ goes out in two opposite directions and line $m$ also goes out in two opposite directions.",
        r"So four arms start from the point. Each pair of neighbouring arms makes one angle, and going once round the point there are four such openings.",
        r"In the figure, name them $\angle a$ (upper left), $\angle b$ (upper right), $\angle c$ (lower right) and $\angle d$ (lower left).",
        r"Check: $\angle a$ and $\angle b$ fill the straight angle above line $l$, and $\angle c$ and $\angle d$ fill the straight angle below it. Together they make $180^\circ + 180^\circ = 360^\circ$, a full turn, so no angle is missed.",
    ],
    answer=r"Two intersecting lines form four angles, which are $\angle a$, $\angle b$, $\angle c$ and $\angle d$ in the figure.",
)

S["M1.S4.T4.C12"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to decide whether two different straight lines can cross each other at two or more points.",
        r"The idea: through two different points, only one straight line can be drawn.",
        r"Suppose two lines met at a point $P$ and met again at another point $Q$.",
        r"Then both lines would pass through $P$ and also through $Q$.",
        r"But only one straight line passes through $P$ and $Q$. So the two lines would be one and the same line, not two different lines.",
        r"So two different straight lines can have at most one common point. Some pairs of lines, such as parallel lines, have no common point at all.",
    ],
    answer=r"No, two different straight lines cannot intersect at more than one point.",
)

S["M1.S4.T4.C18"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: lines $l$ and $m$ cross and make $\angle a$ (upper left), $\angle b$ (upper right), $\angle c$ (lower right) and $\angle d$ (lower left). Is $\angle a = \angle c$ and $\angle b = \angle d$ for every pair of crossing lines?",
        r"The idea: two angles that together make a straight angle form a linear pair, and they add up to $180^\circ$.",
        r"$\angle a$ and $\angle b$ make a straight angle on line $l$, so $\angle a + \angle b = 180^\circ$.",
        r"$\angle a$ and $\angle d$ make a straight angle on line $m$, so $\angle a + \angle d = 180^\circ$.",
        r"So $\angle b$ and $\angle d$ are both what is left of $180^\circ$ after taking away $\angle a$. Therefore $\angle b = \angle d$.",
        r"$\angle b$ and $\angle c$ make a straight angle on line $m$, so $\angle b + \angle c = 180^\circ$. Comparing this with $\angle a + \angle b = 180^\circ$ gives $\angle a = \angle c$.",
        r"We did not use any particular size of angle, so this works for every pair of intersecting lines.",
        r"For example, if $\angle a = 70^\circ$, then $\angle b = 180^\circ - 70^\circ = 110^\circ$, $\angle c = 180^\circ - 110^\circ = 70^\circ$ and $\angle d = 180^\circ - 70^\circ = 110^\circ$.",
    ],
    answer=r"Yes, it is always true: whenever two lines intersect, $\angle a = \angle c$ and $\angle b = \angle d$, so vertically opposite angles are always equal.",
)

S["M2.S9.T9.C40"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the dot paper has nine line segments, named $a$ to $i$. We have to find which of them appear to be parallel.",
        r"The idea: parallel lines run in the same direction and never meet, however far they are extended. On dot paper we can compare the direction by counting how a segment moves from one dot to the next.",
        r"Segments $a$, $i$ and $h$ go straight up and down, each in a different column of dots. So $a$, $i$ and $h$ are parallel to each other.",
        r"Segments $c$ and $g$ go straight across, in two different rows of dots. So $c$ is parallel to $g$.",
        r"Segments $d$ and $f$ both move $1$ dot to the right for every $1$ dot down, and they are not on the same line. So $d$ is parallel to $f$.",
        r"Segments $b$ and $e$ both move $1$ dot to the right for every $1$ dot up, and they are not on the same line. So $e$ is parallel to $b$.",
        r"Segments from different groups run in different directions, so they are not parallel. For example, $a$ meets $c$, and $d$ meets $e$.",
    ],
    answer=r"The segments that appear parallel are $a$, $i$ and $h$; $c$ and $g$; $d$ and $f$; and $e$ and $b$.",
)

S["M2.S11.T11.C46"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a square sheet has $4$ edges. Opposite edges are the ones that face each other, such as the top and bottom edges, or the left and right edges. We have to say how they are related.",
        r"The top and bottom edges do not meet. The distance between them is the same everywhere, because it is equal to the side of the square.",
        r"So even if both edges were extended beyond the paper, they would never meet.",
        r"The same is true for the left and right edges.",
        r"Lines on the same flat surface that never meet, however far they are extended, are called parallel lines.",
    ],
    answer=r"The opposite edges of the square sheet are parallel to each other.",
)

S["M2.S11.T11.C48"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: adjacent edges are two edges of the square sheet that are next to each other, such as the top edge and the left edge. We have to say how they are related.",
        r"Such a pair of edges meets at a point, which is a corner of the sheet.",
        r"Every corner of a square is a right angle. So the two edges make an angle of $90^\circ$ with each other.",
        r"Lines that meet at $90^\circ$ are called perpendicular lines.",
        r"The same is true at all $4$ corners of the sheet.",
    ],
    answer=r"The adjacent edges of the square sheet are perpendicular to each other.",
)

S["M2.S11.T11.C56"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the sheet already has horizontal creases. We now make a vertical fold and have to say how the new crease is related to those horizontal lines.",
        r"Fold the sheet so that the left edge falls exactly on the right edge, press it and open it. A vertical crease is formed.",
        r"While folding, each horizontal crease falls back on itself. So the angle on the left of the new crease fits exactly over the angle on its right, which means the two angles are equal.",
        r"These two angles together make a straight angle of $180^\circ$ along the horizontal line.",
        r"So each of them is $180^\circ \div 2 = 90^\circ$.",
    ],
    answer=r"The new vertical line is perpendicular to the previous horizontal lines, because it meets each of them at $90^\circ$.",
)

S["M2.S11.T11.C58"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: after folding the square sheet along a diagonal, we have to find another fold whose crease is parallel to that diagonal.",
        r"Fold the sheet along the diagonal from the bottom left corner to the top right corner, press it and open it.",
        r"Fold along the other diagonal and open it. The two creases cross at the centre of the square.",
        r"Now fold the bottom right corner so that it lands exactly on the centre. Press the crease and open the sheet. The new crease joins the middle of the bottom edge to the middle of the right edge.",
        r"Why the new crease is at right angles to the second diagonal: in this fold, the part of that diagonal near the corner falls back on itself, so the two angles at the crease are equal. They add up to $180^\circ$, so each is $90^\circ$.",
        r"The two diagonals also cross at $90^\circ$: folding along the first diagonal puts one half of the second diagonal on its other half, so the two angles at the centre are equal and add up to $180^\circ$.",
        r"So the first diagonal and the new crease both make $90^\circ$ with the second diagonal. Two lines that are both at right angles to the same line are parallel to each other.",
    ],
    answer=r"Yes, folding a corner that is not on the diagonal onto the centre of the square makes a crease that is parallel to the diagonal.",
)

S["M2.S12.T12.C66"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to draw several sets of parallel line segments on the dot paper, and every segment must start and end on a dot. Count columns from the left and rows from the top.",
        r"The idea: segments that move in the same way from dot to dot run in the same direction. If they lie on different lines, they are parallel. Their lengths may be different.",
        r"Set $1$ (across): in row $10$, join the dot in column $3$ to the dot in column $8$. Do the same in row $11$.",
        r"Set $2$ (up and down): in column $10$, join the dot in row $1$ to the dot in row $8$. In column $11$, join the dot in row $2$ to the dot in row $7$.",
        r"Set $3$ (slanting down): go $1$ dot right for every $1$ dot down. Join row $2$, column $2$ to row $6$, column $6$. Then join row $3$, column $2$ to row $6$, column $5$.",
        r"Set $4$ (slanting up): go $1$ dot right for every $1$ dot up. Join row $13$, column $8$ to row $9$, column $12$. Then join row $14$, column $8$ to row $9$, column $13$.",
        r"Check: in each set both segments move in the same way but lie on different lines, so they will not meet even if extended.",
        r"Many other sets are possible, for example segments that all go $2$ dots right for every $1$ dot up.",
    ],
    answer=r"One correct drawing has four sets of parallel segments: across, up and down, slanting down and slanting up, all with dots as endpoints.",
)

S["M2.S12.T12.C70"] = dict(
    status="updated",
    note="The drawn line c is about 1 degree off line a and line b about 3 degrees (same in the book figure), so c is the parallel one but the measured angles are not exactly equal.",
    steps=[
        r"Understand the question: lines $a$, $b$ and $c$ all slant downwards to the right, and a steep line joins the lower end of $a$ to the common top end of $b$ and $c$. We have to find whether $b$ or $c$ is parallel to $a$.",
        r"The idea: $b$ and $c$ look alike, so we should not decide only by looking. Parallel lines keep the same distance apart, and they make equal angles, on opposite sides, with a line that crosses them.",
        r"Check the distance: extend line $a$ with a ruler and measure the shortest distance to it from both ends of $c$, and then from both ends of $b$. For $c$ the two distances are almost the same, but for $b$ the distance grows noticeably towards the right.",
        r"Check the angles with a protractor: at its lower end, the steep line makes an angle of about $30^\circ$ with $a$.",
        r"At its top end, it makes about $29^\circ$ with $c$ and about $33^\circ$ with $b$. These angles are on the other side of the steep line from the angle at $a$.",
        r"The angle for $c$ is almost the same as the angle for $a$. A difference of about $1^\circ$ can come from drawing and measuring. The angle for $b$ differs by about $3^\circ$, so $b$ is not parallel to $a$.",
    ],
    answer=r"Line $c$ is parallel to line $a$, because it stays at almost the same distance from $a$ and makes almost the same angle with the crossing line, while line $b$ does not.",
)

S["M3.S14.T14.C77"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: line $t$ crosses lines $l$ and $m$. We have to decide whether $\angle 6$, $\angle 5$, $\angle 4$, $\angle 3$ and $\angle 2$ can all have different measures.",
        r"$\angle 2$ and $\angle 4$ are formed where $t$ crosses $l$, and they are opposite each other. So they are vertically opposite angles.",
        r"Vertically opposite angles are equal, so $\angle 2 = \angle 4$. At least two of the five angles are always equal.",
        r"For example, suppose $\angle 2 = 76^\circ$. Then $\angle 4 = 76^\circ$ and $\angle 3 = 180^\circ - 76^\circ = 104^\circ$.",
        r"Suppose also that $\angle 6 = 68^\circ$ at line $m$. Then $\angle 5 = 180^\circ - 68^\circ = 112^\circ$.",
        r"The five angles $6$, $5$, $4$, $3$ and $2$ then measure $68^\circ$, $112^\circ$, $76^\circ$, $104^\circ$ and $76^\circ$, which are only four different measures.",
        r"The question can also be read as asking for $6$, $5$, $4$, $3$ or $2$ different measures. The eight angles here never have more than four different measures, so $6$ or $5$ different measures are impossible, while $4$, $3$ or $2$ are possible.",
    ],
    answer=r"No, these five angles cannot all be different, because $\angle 2 = \angle 4$ as they are vertically opposite angles.",
)

S["M3.S16.T16.C87"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: lines $l$ and $m$ are not parallel, as they come closer towards the left. We want a transversal $t$ that makes one pair of corresponding angles equal, and we have to see why this is hard.",
        r"The idea: if a transversal makes a pair of equal corresponding angles with two lines, then the two lines are parallel.",
        r"Suppose we could draw such a transversal $t$ here. By this rule, $l$ and $m$ would have to be parallel.",
        r"But $l$ and $m$ are not parallel: if we extend them to the left, they will meet. So no such transversal exists.",
        r"Try it with a protractor: draw any transversal and measure a pair of corresponding angles. The two measures are different.",
        r"If you turn the transversal a little, both angles change by the same amount. So the difference between them remains, and they never become equal.",
    ],
    answer=r"It is not possible to draw such a transversal, because lines that are not parallel never make equal corresponding angles with a transversal.",
)

S["M5.S25.T25.C114"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: lines $l$ and $m$ are parallel and $t$ is a transversal. $\angle 3 = 50^\circ$ is below line $l$ and $\angle 6$ is above line $m$, both on the right of $t$. We have to find how $\angle 3$ and $\angle 6$ are related.",
        r"$\angle 2$ and $\angle 3$ form a linear pair, so $\angle 2 = 180^\circ - 50^\circ = 130^\circ$.",
        r"$\angle 2$ and $\angle 6$ are corresponding angles and $l$ is parallel to $m$, so $\angle 6 = 130^\circ$.",
        r"Add the two angles: $50^\circ + 130^\circ = 180^\circ$.",
        r"Try other values in the same way: if $\angle 3 = 70^\circ$, then $\angle 6 = 110^\circ$; if $\angle 3 = 90^\circ$, then $\angle 6 = 90^\circ$. Each time the sum is $180^\circ$.",
        r"Proof for any value: $\angle 3 + \angle 2 = 180^\circ$ because they are a linear pair.",
        r"Since $\angle 2 = \angle 6$ (corresponding angles), we can write $\angle 6$ in place of $\angle 2$. So $\angle 3 + \angle 6 = 180^\circ$.",
    ],
    answer=r"$\angle 3$ and $\angle 6$ always add up to $180^\circ$, when $l$ is parallel to $m$, because $\angle 3 + \angle 2 = 180^\circ$ (linear pair) and $\angle 2 = \angle 6$ (corresponding angles); here $\angle 6 = 130^\circ$.",
)

S["M5.S26.T26.C124"] = dict(
    status="updated",
    note="MEDIA: the answer video says the rays EH and EF go up from E, but in the figure they go down, below line GD. It also gives 'sides are parallel' as the reason; the written steps use corresponding and vertically opposite angles.",
    steps=[
        r"Understand the question: the line through $I$, $K$, $B$, $A$ is parallel to the line through $G$, $E$, $D$. Lines $JF$ and $CH$ cross at $E$. Given $\angle ABC = 45^\circ$ and $\angle IKJ = 78^\circ$, find $\angle GEH$, $\angle HEF$ and $\angle FED$ below $E$.",
        r"The idea: with parallel lines corresponding angles are equal. Also, vertically opposite angles are equal and the angles on a straight line add up to $180^\circ$.",
        r"Take transversal $CH$: $\angle DEB$ and $\angle ABC$ are corresponding angles, so $\angle DEB = 45^\circ$.",
        r"$\angle GEH$ is vertically opposite to $\angle DEB$, so $\angle GEH = 45^\circ$.",
        r"Take transversal $JF$: $\angle GEK$ and $\angle IKJ$ are corresponding angles, so $\angle GEK = 78^\circ$.",
        r"$\angle FED$ is vertically opposite to $\angle GEK$, so $\angle FED = 78^\circ$.",
        r"Below the straight line $GD$, the three angles at $E$ together make a straight angle: $\angle GEH + \angle HEF + \angle FED = 180^\circ$.",
        r"Add the two known angles: $45^\circ + 78^\circ = 123^\circ$.",
        r"So $\angle HEF = 180^\circ - 123^\circ = 57^\circ$.",
    ],
    answer=r"$\angle GEH = 45^\circ$, $\angle HEF = 57^\circ$ and $\angle FED = 78^\circ$.",
)

S["M5.S26.T26.C126"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $AB$, $CD$ and $EF$ are parallel lines. A slanting line through $E$ crosses $CD$ at $D$ and $AB$ at $B$, and $\angle BEF = 55^\circ$. $x^\circ$ is the angle at $B$ between line $AB$ (going down) and $BE$, and $y^\circ$ is the matching angle at $D$.",
        r"$AB$ and $EF$ are both parallel to $CD$, so $AB$ is also parallel to $EF$. The line $BE$ is a transversal of these lines.",
        r"$\angle x$ and $\angle BEF$ lie between $AB$ and $EF$, on the same side of $BE$. Such interior angles add up to $180^\circ$.",
        r"So $x + 55 = 180$, which gives $x = 180 - 55 = 125$.",
        r"$\angle y$ and $\angle x$ are corresponding angles for the parallel lines $CD$ and $AB$, so $y = x = 125$.",
        r"Check with $CD$ and $EF$: the interior angles $y^\circ$ and $\angle BEF$ give $125^\circ + 55^\circ = 180^\circ$.",
        r"The fact that $EA$ is perpendicular to $AB$ is not needed to find $x$ and $y$.",
    ],
    answer=r"The values are $x = 125$ and $y = 125$, so both angles are $125^\circ$.",
)

S["M5.S26.T26.C128"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $LM$ is parallel to $PQ$, and a zigzag path goes $M$, $N$, $O$, $P$. The angles are $\angle LMN = 40^\circ$, $\angle MNO = 96^\circ$ and $\angle OPQ = 52^\circ$. We have to find $\angle NOP$.",
        r"The idea: draw a line through $N$ and a line through $O$, both parallel to $LM$ and $PQ$. Then we can use alternate angles, which are equal for parallel lines.",
        r"The new line through $N$ splits $\angle MNO$ into two parts, one next to $NM$ and one next to $NO$.",
        r"The part next to $NM$ is alternate to $\angle LMN$ (transversal $MN$), so it is $40^\circ$.",
        r"So the part next to $NO$ is $96^\circ - 40^\circ = 56^\circ$.",
        r"The new line through $O$ splits $\angle NOP$ into two parts. The part next to $ON$ is alternate to the $56^\circ$ angle at $N$ (transversal $NO$), so it is $56^\circ$.",
        r"The part next to $OP$ is alternate to $\angle OPQ$ (transversal $OP$), so it is $52^\circ$.",
        r"Add the two parts: $\angle NOP = 56^\circ + 52^\circ = 108^\circ$.",
    ],
    answer=r"The measure of $\angle NOP$ is $108^\circ$.",
)
