# Class 8 Chapter 4, Quadrilaterals
S = {}

S["M2.S9.T9.C83"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to decide whether every quadrilateral with opposite sides parallel and equal is a rectangle. A definition works only if every shape that fits it is a rectangle.",
        r"A rectangle also needs all four angles to be $90^\circ$. So we try to make a shape with parallel and equal opposite sides whose angles are not $90^\circ$.",
        r"Draw $AB = 8 \text{ cm}$. At $A$, draw $AD = 4 \text{ cm}$ so that $\angle DAB = 60^\circ$.",
        r"Through $D$ draw a line parallel to $AB$, and through $B$ draw a line parallel to $AD$. Name the point where they meet $C$. Now $AB \parallel DC$ and $AD \parallel BC$.",
        r"Join $BD$. The alternate angles give $\angle ABD = \angle CDB$ and $\angle ADB = \angle CBD$, and $BD$ is common. So $\triangle ABD \cong \triangle CDB$ by ASA.",
        r"Therefore $DC = AB = 8 \text{ cm}$ and $BC = AD = 4 \text{ cm}$, so the opposite sides are equal too.",
        r"Since $AD \parallel BC$, the angles $\angle A$ and $\angle B$ on the same side of $AB$ add to $180^\circ$. So $\angle B = 180^\circ - 60^\circ = 120^\circ$.",
        r"In the same way, $\angle C = 180^\circ - 120^\circ = 60^\circ$ and $\angle D = 180^\circ - 60^\circ = 120^\circ$.",
        r"So $ABCD$ has opposite sides parallel and equal, but none of its angles is $90^\circ$. It is a slanted parallelogram, not a rectangle.",
    ],
    answer=r"No, this cannot be the definition of a rectangle, because a slanted parallelogram with angles $60^\circ$ and $120^\circ$ also has opposite sides parallel and equal, but it is not a rectangle.",
)

S["M2.S9.T9.C79"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $PL$ and $AM$ are diameters of a circle with centre $O$, and they are perpendicular. We join $A$, $P$, $M$ and $L$ and have to name the shape.",
        r"$OA$, $OP$, $OM$ and $OL$ are all radii of the same circle, so $OA = OP = OM = OL$.",
        r"So the diagonals $AM$ and $PL$ of $APML$ are equal in length and bisect each other at $O$.",
        r"Look at $\triangle AOP$, $\triangle POM$, $\triangle MOL$ and $\triangle LOA$. Each has two sides equal to the radius with a $90^\circ$ angle between them.",
        r"So the four triangles are congruent by SAS, and their third sides are equal: $AP = PM = ML = LA$.",
        r"Each triangle has two equal sides, so its other two angles are equal. Each of them is $(180^\circ - 90^\circ) \div 2 = 45^\circ$.",
        r"Every corner of $APML$ is made of two such angles, so it is $45^\circ + 45^\circ = 90^\circ$.",
        r"A quadrilateral with all sides equal and all angles $90^\circ$ is a square.",
    ],
    answer=r"$APML$ is a square.",
)

S["M2.S4.T4.C24"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the equal diagonals $AC$ and $BD$ bisect each other at $O$, and $\angle AOB = 60^\circ$. We have to find the other angles between the diagonals.",
        r"The idea: vertically opposite angles are equal, and the two angles of a linear pair add up to $180^\circ$.",
        r"$\angle COD$ is vertically opposite to $\angle AOB$, so $\angle COD = 60^\circ$.",
        r"$AOC$ is a straight line, so $\angle AOB$ and $\angle BOC$ form a linear pair.",
        r"Therefore $\angle BOC = 180^\circ - 60^\circ = 120^\circ$.",
        r"$\angle AOD$ is vertically opposite to $\angle BOC$, so $\angle AOD = 120^\circ$.",
        r"Check: the four angles around $O$ give $60^\circ + 120^\circ + 60^\circ + 120^\circ = 360^\circ$.",
    ],
    answer=r"The remaining angles between the diagonals are $\angle COD = 60^\circ$, $\angle BOC = 120^\circ$ and $\angle AOD = 120^\circ$.",
)

S["M4.S15.T15.C118"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to check whether the two diagonals of a parallelogram always have the same length.",
        r"Take the parallelogram $ABCD$ that we constructed, with $AB = 4 \text{ cm}$, $AD = 5 \text{ cm}$ and $\angle A = 30^\circ$. Its other sides are $CD = 4 \text{ cm}$ and $BC = 5 \text{ cm}$.",
        r"Join $AC$ and $BD$ and measure them with a ruler. $AC$ is about $8.7 \text{ cm}$, but $BD$ is only about $2.5 \text{ cm}$.",
        r"So in this parallelogram the diagonals are not equal. One such example is enough to show that they are not always equal.",
        r"When can they be equal? Suppose $AC = BD$. Then $\triangle ABD$ and $\triangle BAC$ have $AB$ common, $AD = BC$ and $BD = AC$.",
        r"So they are congruent by SSS, and $\angle A = \angle B$.",
        r"In a parallelogram $\angle A + \angle B = 180^\circ$. So each of them is $180^\circ \div 2 = 90^\circ$, which makes $ABCD$ a rectangle.",
    ],
    answer=r"No, the diagonals of a parallelogram need not be equal; they are equal only when the parallelogram is a rectangle.",
)

S["M4.S17.T17.C138"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to show rhombuses, rectangles and parallelograms together in a Venn diagram. In a Venn diagram, each kind of shape is drawn as a closed oval.",
        r"Every rectangle has parallel opposite sides, so every rectangle is a parallelogram. So the Rectangle oval goes inside the Parallelogram oval.",
        r"Every rhombus is also a parallelogram, so the Rhombus oval also goes inside the Parallelogram oval.",
        r"A square has all angles $90^\circ$ and all sides equal. So a square is both a rectangle and a rhombus, and the two inner ovals must overlap.",
        r"A rectangle with sides $6 \text{ cm}$ and $4 \text{ cm}$ is not a rhombus. A rhombus with an angle of $50^\circ$ is not a rectangle. So neither oval lies completely inside the other.",
        r"A parallelogram with sides $4 \text{ cm}$ and $5 \text{ cm}$ and an angle of $30^\circ$ is neither. So there is room in the Parallelogram oval outside both inner ovals.",
        r"So we draw one large oval named Parallelogram, and inside it two overlapping ovals named Rectangle and Rhombus. The overlapping part holds the squares.",
    ],
    answer=r"The Venn diagram has the Rectangle and Rhombus ovals overlapping each other inside the Parallelogram oval, and their common part is the set of squares.",
)

S["M5.S25.T25.C203"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $PAIR$ and $RODS$ are rectangles, $O$ lies on the side $AI$, and $\angle ORI = 30^\circ$. We have to find $\angle IOD$.",
        r"The idea: every angle of a rectangle is $90^\circ$, and the angles of a triangle add up to $180^\circ$.",
        r"$PAIR$ is a rectangle, so $\angle RIO = 90^\circ$.",
        r"In $\triangle ROI$, $\angle ROI + \angle ORI + \angle RIO = 180^\circ$.",
        r"So $\angle ROI = 180^\circ - 30^\circ - 90^\circ = 60^\circ$.",
        r"$RODS$ is a rectangle, so its angle at $O$ is $\angle ROD = 90^\circ$.",
        r"The side $OI$ lies inside this right angle, so $\angle ROD = \angle ROI + \angle IOD$.",
        r"Therefore $\angle IOD = 90^\circ - 60^\circ = 30^\circ$. The lengths of $5 \text{ cm}$ are not needed for this.",
    ],
    answer=r"$\angle IOD$ is $30^\circ$.",
)
