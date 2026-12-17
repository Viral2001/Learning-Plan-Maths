S = {}

S["M1.S10.T10.C45"] = dict(
    status="updated",
    note="The old answer only listed two sample sets and did not say yes or no or give the reason.",
    steps=[
        r"Understand the question: three lengths give three comparisons, one for each length against the sum of the other two. We have to find whether at least two of them always come out as 'less than'.",
        r"The idea: arrange the three lengths from smallest to largest and call them the shortest, the middle and the longest length.",
        r"Compare the shortest length: the longest length alone is at least as big as the shortest one. Adding the middle length makes the sum bigger still. So shortest $<$ middle $+$ longest, always.",
        r"Compare the middle length: the longest length alone is at least as big as the middle one. Adding the shortest length makes the sum bigger still. So middle $<$ shortest $+$ longest, always.",
        r"Compare the longest length: it is measured against the two smaller lengths, so this comparison can come out either way.",
        r"Explore $10$, $15$, $30$: $10 < 15 + 30$ and $15 < 10 + 30$ are true, but $30 > 10 + 15$. So two comparisons come out as 'less than'.",
        r"Explore $7$, $10$, $15$: $7 < 10 + 15$, $10 < 7 + 15$ and $15 < 7 + 10$. All three come out as 'less than'.",
        r"Explore $12$, $14$, $18$: $12 < 14 + 18$, $14 < 12 + 18$ and $18 < 12 + 14$. Again all three come out as 'less than'.",
    ],
    answer=r"Yes, this always happens: the two shorter lengths are each less than the sum of the other two without any calculation, so only the longest length needs to be checked.",
)

S["M2.S26.T26.C111"] = dict(
    status="updated",
    note="The old rule 0 < A + B < 180 degrees did not say that each angle must also be more than 0 degrees; the new answer does.",
    steps=[
        r"Understand the question: two angles $\angle A$ and $\angle B$ are drawn at the two ends of a side $AB$. A triangle is formed only if the two new arms meet. We want a rule that tells when they meet.",
        r"The idea: look first at the case where the two arms are parallel. Two lines are parallel exactly when the interior angles on the same side of the transversal add up to $180^\circ$. Here $AB$ is the transversal.",
        r"If $\angle A + \angle B = 180^\circ$, the two arms are parallel, so they never meet. For example, $40^\circ + 140^\circ = 180^\circ$ gives no triangle.",
        r"If $\angle A + \angle B > 180^\circ$, one arm is turned further outwards than in the parallel position, so the arms move apart and do not meet. For example, $100^\circ + 120^\circ = 220^\circ$ gives no triangle.",
        r"If $\angle A + \angle B < 180^\circ$, the arms lean towards each other and meet at a third point. For example, $60^\circ + 70^\circ = 130^\circ$ gives a triangle.",
        r"Each angle must also be more than $0^\circ$, because an angle of $0^\circ$ would put the arm flat along the side $AB$.",
        r"So the sum of the two angles can be used to frame the rule.",
        r"Check with a pair that works: $90^\circ + 85^\circ = 175^\circ$, which is less than $180^\circ$, so a triangle is possible.",
        r"Check with a pair that fails: $35^\circ + 150^\circ = 185^\circ$, which is more than $180^\circ$, so no triangle is possible.",
    ],
    answer=r"Two angles can be the angles of a triangle when each of them is more than $0^\circ$ and their sum is less than $180^\circ$; if the sum is $180^\circ$ or more, no triangle is possible.",
)

S["M2.S29.T29.C132"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: in $\triangle ABC$ the top angle is $\angle A = 50^\circ$ and the two angles at the base are equal, $\angle B = \angle C$. We have to find $\angle B$ and $\angle C$.",
        r"The idea: the angle sum property says that the three angles of any triangle add up to $180^\circ$. So $\angle A + \angle B + \angle C = 180^\circ$.",
        r"Put in the known angle: $50^\circ + \angle B + \angle C = 180^\circ$.",
        r"Take away $50^\circ$ from $180^\circ$: $\angle B + \angle C = 180^\circ - 50^\circ = 130^\circ$.",
        r"The two angles are equal, so each one is half of $130^\circ$: $\angle B = 130^\circ \div 2 = 65^\circ$.",
        r"Since $\angle C$ is equal to $\angle B$, we also get $\angle C = 65^\circ$.",
        r"Check: $50^\circ + 65^\circ + 65^\circ = 180^\circ$.",
    ],
    answer=r"Both base angles are equal to $65^\circ$, that is, $\angle B = 65^\circ$ and $\angle C = 65^\circ$.",
)

S["M3.S33.T33.C150"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the altitude from $A$ to $BC$ is the line segment from $A$ that meets the line $BC$ at $90^\circ$. In this triangle the angle at $B$ is obtuse, which means it is more than $90^\circ$.",
        r"Why the altitude cannot meet the side between $B$ and $C$: suppose it met at a point $D$ there. Then $\triangle ABD$ would have an obtuse angle at $B$ and a $90^\circ$ angle at $D$. These two alone add to more than $180^\circ$, which is impossible.",
        r"It cannot meet at $B$ either, because $\angle ABC$ is not $90^\circ$.",
        r"So extend the side $CB$ beyond $B$ with a dotted line.",
        r"Keep a ruler along this extended line and place a set square on the ruler. Slide the set square until its upright edge touches $A$.",
        r"Draw a line from $A$ along the upright edge down to the extended line, and name the meeting point $D$.",
        r"Then $\angle ADC = 90^\circ$, so $AD$ is the altitude from $A$. Its length is the height of $A$ above $BC$.",
        r"Look at the solution picture: $D$ lies to the left of $B$, so this altitude is outside the triangle.",
    ],
    answer=r"Extend $BC$ beyond $B$ and draw the perpendicular $AD$ from $A$ to this extended line; $AD$ is the altitude from $A$ to $BC$, and it lies outside the triangle.",
)

S["M1.S16.T16.C63"] = dict(
    status="updated",
    note="The old answer only said what has to be shown; the new one gives the yes answer and shows why the circles always cross.",
    steps=[
        r"Understand the question: if each length is less than the sum of the other two, we have to decide whether a triangle can always be drawn with those lengths.",
        r"The idea: draw the longest length as the base $AB$. Then draw a circle around $A$ and a circle around $B$ with the other two lengths as radii. A point where the circles cross is the third corner of the triangle.",
        r"Take the lengths $4$ cm, $5$ cm and $8$ cm. They satisfy the triangle inequality, because $8 < 4 + 5$.",
        r"Draw $AB = 8$ cm, a circle of radius $4$ cm around $A$ and a circle of radius $5$ cm around $B$. The first circle cuts $AB$ at a point $X$ with $AX = 4$ cm.",
        r"Find how far $X$ is from $B$: $BX = 8 - 4 = 4$ cm. This is less than the radius $5$ cm, so $X$ is inside the circle around $B$.",
        r"Now extend the line $BA$ beyond $A$ until it meets the first circle at $Y$. Then $BY = 8 + 4 = 12$ cm, which is more than $5$ cm, so $Y$ is outside the circle around $B$.",
        r"So the circle around $A$ has one point inside the other circle and one point outside it. It must therefore cross the other circle, once above $AB$ and once below $AB$.",
        r"The same happens for every such set. $X$ is inside the circle around $B$ because the longest length minus one radius is less than the other radius, which is exactly what the triangle inequality says. $Y$ is outside it because $BY$ is even longer than the longest length.",
        r"Join either crossing point to $A$ and to $B$. The three sides then have the three given lengths.",
    ],
    answer=r"Yes, a triangle always exists when the lengths satisfy the triangle inequality, because the two circles drawn from the ends of the longest side must then cross at two points.",
)

S["M2.S25.T25.C101"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we draw the included side $AB$, make the two given angles at $A$ and at $B$, and see whether the two new arms meet. Their meeting point would be the third corner.",
        r"A case that works: take $AB = 5$ cm, $\angle A = 45^\circ$ and $\angle B = 80^\circ$. The arms lean towards each other and meet, so we get a triangle.",
        r"A case that fails: take $\angle A = 90^\circ$ and $\angle B = 90^\circ$. Both arms stand straight up on $AB$. They are parallel, so they never meet.",
        r"Another case that fails: take $\angle A = 40^\circ$ and $\angle B = 140^\circ$. Here $40^\circ + 140^\circ = 180^\circ$. Interior angles on the same side of $AB$ that add to $180^\circ$ make the two arms parallel.",
        r"One more case that fails: take $\angle A = 100^\circ$ and $\angle B = 110^\circ$. Now the sum is $210^\circ$, and the two arms move away from each other.",
        r"Does the side length help? No. A longer or shorter $AB$ only changes how far apart the two arms start. It does not change their directions.",
        r"So parallel arms stay parallel and arms that move apart keep moving apart, for every length of $AB$. The arms meet only when the two angles add to less than $180^\circ$.",
    ],
    answer=r"No, a triangle does not exist for every such combination: when the two angles add up to $180^\circ$ or more the arms never meet, whatever the length of the included side.",
)

S["M2.S28.T28.C118"] = dict(
    status="corrected",
    note="Old answer said the side length may have 'a very small effect' on the third angle. It has no effect at all; small differences come only from drawing and measuring.",
    steps=[
        r"Understand the question: we keep two angles of a triangle the same, change the length of the side between them, and check whether the third angle changes.",
        r"Try $\angle B = 60^\circ$ and $\angle C = 70^\circ$ with $BC = 5$ cm. On measuring, the third angle $\angle A$ is $50^\circ$.",
        r"Now make $BC = 7$ cm with the same two angles. The triangle is bigger, but $\angle A$ is still $50^\circ$.",
        r"Try another pair, $\angle B = 40^\circ$ and $\angle C = 60^\circ$. With $BC = 4$ cm and with $BC = 6$ cm, the third angle is $80^\circ$ both times.",
        r"The reason: draw a line $XY$ through $A$ parallel to $BC$. The alternate angles give $\angle XAB = \angle B$ and $\angle YAC = \angle C$.",
        r"The three angles at $A$ make a straight angle, so $\angle A = 180^\circ - \angle B - \angle C$. The length of $BC$ does not appear anywhere in this.",
        r"Check: $180^\circ - 60^\circ - 70^\circ = 50^\circ$ and $180^\circ - 40^\circ - 60^\circ = 80^\circ$, the same as the values found by drawing.",
        r"If your own measurements differ by a degree or so, that comes from small errors in drawing and measuring.",
    ],
    answer=r"No, once two angles are fixed, the third angle does not depend on the included side at all; changing the side only makes the triangle bigger or smaller.",
)

S["M3.S35.T35.C167"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: an acute angle is less than $90^\circ$. We have to say what an acute-angled triangle is, and whether having one acute angle is enough.",
        r"A right-angled triangle has one right angle, and an obtuse-angled triangle has one obtuse angle.",
        r"Test the idea 'one acute angle' on a triangle with angles $90^\circ$, $60^\circ$ and $30^\circ$. It has acute angles, but it is a right-angled triangle.",
        r"Test it on a triangle with angles $120^\circ$, $35^\circ$ and $25^\circ$. It also has acute angles, but it is an obtuse-angled triangle.",
        r"In fact every triangle has at least two acute angles. If two angles were $90^\circ$ or more, those two alone would add to at least $180^\circ$, leaving nothing for the third angle.",
        r"So 'one acute angle' is true for all triangles and cannot pick out a special kind.",
        r"An acute-angled triangle must therefore have all three angles acute, for example $50^\circ$, $60^\circ$ and $70^\circ$.",
    ],
    answer=r"An acute-angled triangle is a triangle in which all three angles are acute; one acute angle is not enough, because right-angled and obtuse-angled triangles also have acute angles.",
)
