S = {}

S["M1.S4.T4.C13"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the symbol is made of two arms, $AB = 4$ cm and $BC = 8$ cm, joined at $B$. We have to decide whether one more measurement is needed to copy it exactly.",
        r"Look at the picture: all four symbols have the same arm lengths, but the opening between the arms at $B$ is different in each one.",
        r"So the two lengths alone do not fix the figure. The arms can turn about $B$ and give many different shapes.",
        r"The missing measurement is the opening between the arms, which is $\angle ABC$.",
        r"Once $AB$ is drawn, $\angle ABC$ fixes the direction of the other arm, and $BC = 8$ cm fixes the position of $C$. So the whole figure is fixed.",
        r"For example, to copy a symbol with $\angle ABC = 80^\circ$: draw $AB = 4$ cm, make an angle of $80^\circ$ at $B$ with a protractor, and mark $C$ on the new arm so that $BC = 8$ cm.",
        r"Another measurement that also works is the distance $AC$, because three fixed lengths $AB$, $BC$ and $AC$ fix the positions of the three points.",
    ],
    answer=r"Yes, one more measurement helps: the size of $\angle ABC$, together with the arm lengths $AB = 4$ cm and $BC = 8$ cm, fixes the shape and size of the symbol, so we can make an exact copy.",
)

S["M2.S8.T8.C35"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the sides of the triangular frame are $40$ cm, $60$ cm and $80$ cm. Meera says these three lengths are enough to make a congruent triangle, without measuring any angle.",
        r"The idea: she is right if all triangles drawn with these three side lengths have the same shape and size.",
        r"Construct the triangle: first draw a line segment $AB = 60$ cm.",
        r"With $A$ as centre and radius $40$ cm, draw a circle. Every point on it is $40$ cm from $A$.",
        r"With $B$ as centre and radius $80$ cm, draw a circle. Every point on it is $80$ cm from $B$.",
        r"The longest side, $80$ cm, is less than $40 + 60 = 100$ cm, so the two circles cross. They meet at two points, $E$ above $AB$ and $F$ below $AB$. Join $E$ and $F$ to both $A$ and $B$.",
        r"Any triangle with these three sides, such as the frame, can be placed with its $60$ cm side on $AB$ and its $40$ cm side at $A$. Its third corner must lie on both circles, so it is at $E$ or at $F$.",
        r"The construction is the same above and below $AB$, so $AB$ is a line of symmetry. If we fold along $AB$, $E$ falls on $F$. So $\triangle ABE \cong \triangle ABF$.",
        r"So only one shape and size of triangle is possible with these sides. This is called the SSS (Side Side Side) condition for congruence.",
    ],
    answer=r"Yes, I agree with Meera: the three side lengths $40$ cm, $60$ cm and $80$ cm are enough to make a triangle congruent to the frame, so the angles need not be measured.",
)

S["M2.S10.T10.C45"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $\triangle ABC$ and $\triangle XYZ$ are congruent. We have to find which corner of one triangle must be placed on which corner of the other.",
        r"Read the tick marks, as sides with the same number of ticks are equal: $AC = XZ$ (one tick), $AB = XY$ (two ticks) and $BC = YZ$ (three ticks).",
        r"The idea: equal sides must lie on each other. So each vertex goes to the vertex where the same two kinds of sides meet.",
        r"At $A$, the sides with one tick and two ticks meet. In $\triangle XYZ$ these two meet at $X$. So $A$ matches $X$.",
        r"At $B$, the sides with two ticks and three ticks meet. In $\triangle XYZ$ these two meet at $Y$. So $B$ matches $Y$.",
        r"At $C$, the sides with one tick and three ticks meet. In $\triangle XYZ$ these two meet at $Z$. So $C$ matches $Z$.",
        r"How to superimpose: make a cut-out of $\triangle XYZ$, place $X$ on $A$ and turn the cut-out until $Y$ falls on $B$. Then $Z$ falls on $C$. The cut-out does not need to be flipped over.",
        r"Check: now $XY$ lies on $AB$, $YZ$ lies on $BC$ and $XZ$ lies on $AC$, so sides with the same number of ticks overlap.",
        r"We write this matching as $\triangle ABC \cong \triangle XYZ$, keeping the matching vertices in the same order.",
    ],
    answer=r"We should place vertex $X$ on $A$, vertex $Y$ on $B$ and vertex $Z$ on $C$, so that the equal sides overlap and $\triangle ABC \cong \triangle XYZ$.",
)
