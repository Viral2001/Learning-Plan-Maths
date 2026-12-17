S = {}

# Rectangle: is the diagonal a line of symmetry
S["M1.S6.T6.C34"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have a rectangle that is not a square, about twice as long as it is wide in the figure. We have to check whether its diagonal is a line of symmetry.",
        r"The idea: a line is a line of symmetry only if the two parts overlap exactly when the figure is folded along it.",
        r"Name the corners A (top left), B (top right), C (bottom right) and D (bottom left). Fold along the diagonal AC.",
        r"A and C are on the fold, so they stay in place. For the two halves to overlap, the corner B would have to fall exactly on the corner D.",
        r"Folding does not change lengths. So after folding, B is still as far from A as the long side AB.",
        r"But D is only as far from A as the short side AD. Since AB is longer than AD, B cannot fall on D.",
        r"On paper you observe the same thing: after folding along the diagonal, corners stick out. The two triangles have the same size and shape, but the fold does not put one on the other.",
        r"Compare: the dotted middle line in the figure is a line of symmetry. In a square AB and AD are equal, which is why the diagonal of a square works.",
    ],
    answer=r"No, the diagonal of a rectangle that is not a square is not a line of symmetry, because the two parts do not overlap when it is folded along the diagonal.",
)

# Figure it Out, triangles with 1, 3, 0 lines of symmetry
S["M1.S11.T11.C81"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to draw triangles with exactly $1$, exactly $3$ and no lines of symmetry, and decide whether exactly $2$ is possible.",
        r"The idea: folding along a line of symmetry puts corners on corners. With $3$ corners, two can change places but one is left over, so it lies on the line. The two sides from that corner are then equal.",
        r"(a) Exactly one line: draw $BC = 6$ cm. With the compass open to $5$ cm, draw arcs from B and from C that meet at A. Join AB and AC.",
        r"Only two sides are equal, so there is exactly one line of symmetry. It goes from A to the middle of BC, which is $3$ cm from B.",
        r"(b) Exactly three lines: draw $PQ = 5$ cm. Draw arcs of radius $5$ cm from P and from Q that meet at R. Join PR and QR.",
        r"All three sides are equal. So the line from each corner to the middle of the opposite side is a line of symmetry, which gives $3$ lines.",
        r"(c) No line: draw $XY = 6$ cm. Draw an arc of radius $5$ cm from X and an arc of radius $4$ cm from Y that meet at Z. Join XZ and YZ.",
        r"The sides are $6$ cm, $5$ cm and $4$ cm, all different. So no fold can make the two halves match.",
        r"Exactly two lines: only one line of symmetry can pass through a corner, because it must fold the other two corners onto each other. So two lines would pass through two corners, say A and B of a triangle ABC.",
        r"The line through A gives $AB = AC$, and the line through B gives $BA = BC$. So all three sides are equal, and then there are $3$ lines, not $2$.",
    ],
    answer=r"Triangles with sides $6, 5, 5$ cm, with sides $5, 5, 5$ cm and with sides $6, 5, 4$ cm have exactly one, exactly three and no lines of symmetry respectively, and no triangle can have exactly two lines of symmetry.",
)

# Figure it Out, punching game
S["M1.S11.T11.C65"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: each square sheet shows holes after it was unfolded. We have to find the fold line in (a), (b), (c) and the way of folding in (d).",
        r"The idea: the fold is a line of symmetry. So two matching holes are mirror images, and the fold lies exactly halfway between them, at right angles to the line joining them.",
        r"(a) One hole is near the left edge and one is near the right edge, at the same height. So the sheet was folded along the vertical middle line.",
        r"(b) Two holes are close together near the top right corner, and the line joining them slants downwards to the right.",
        r"The line at right angles to it, halfway between the holes, is the diagonal from the bottom left corner to the top right corner. That is the fold in (b).",
        r"(c) One hole is above the other near the right edge. So the sheet was folded along the horizontal middle line.",
        r"(d) One punch made $4$ holes, so there were $4$ layers of paper. This needs two folds.",
        r"First fold the square along its vertical middle line, then fold it again along its horizontal middle line. You get a small square with $4$ layers.",
        r"Punch one hole near the corner where the four corners of the sheet lie together. On unfolding, there is one hole near each of the $4$ corners. Folding horizontally first also works.",
    ],
    answer=r"The fold was along the vertical middle line in (a), the diagonal from bottom left to top right in (b) and the horizontal middle line in (c), while in (d) the sheet was folded vertically and then horizontally (or the other way round).",
)

# Figure it Out 9.2, Q4: smallest angle 60 degrees
S["M2.S22.T22.C162"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the smallest turn that brings the figure back onto itself is $60^\circ$. We have to find all the other angles of symmetry.",
        r"The idea: if a turn of $60^\circ$ leaves the figure looking the same, turning it by $60^\circ$ again also does. So every multiple of $60^\circ$ is an angle of symmetry.",
        r"Turning twice and three times gives $2 \times 60^\circ = 120^\circ$ and $3 \times 60^\circ = 180^\circ$.",
        r"Turning four and five times gives $4 \times 60^\circ = 240^\circ$ and $5 \times 60^\circ = 300^\circ$.",
        r"Turning six times gives $6 \times 60^\circ = 360^\circ$, a full turn. After this the list only repeats.",
        r"There is no other angle in between. If $90^\circ$ worked, turning $90^\circ$ and then back by $60^\circ$ would give a turn of $30^\circ$, smaller than the smallest one. The same happens for any angle between two of these.",
        r"Check: $360 \div 60 = 6$, so there are $6$ angles of symmetry in all.",
    ],
    answer=r"The other angles of symmetry are $120^\circ$, $180^\circ$, $240^\circ$, $300^\circ$ and $360^\circ$.",
)

# Figure it Out 9.2, Q5: two angles less than 60 degrees
S["M2.S22.T22.C164"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $60^\circ$ is an angle of symmetry, and exactly two angles of symmetry are smaller than it. We have to find the smallest one.",
        r"The idea: the angles of symmetry are the smallest angle, then $2$ times it, $3$ times it and so on, at equal jumps.",
        r"The two angles below $60^\circ$ must be the smallest angle and $2$ times the smallest angle.",
        r"So $60^\circ$ is the next one in the list, which is $3$ times the smallest angle.",
        r"The smallest angle is $60^\circ \div 3 = 20^\circ$.",
        r"Check: the list is $20^\circ$, $40^\circ$, $60^\circ$, with exactly two angles below $60^\circ$. Also $360 \div 20 = 18$ is a whole number, so these turns make exactly a full turn.",
    ],
    answer=r"The smallest angle of symmetry of the figure is $20^\circ$.",
)

# Rangoli: what repeats
S["M1.S2.T2.C5"] = dict(
    status="updated",
    note="MEDIA: the answer picture shows a different, simpler rangoli (four blue petals), not the rangoli in the question (red petals, green petals and pairs of drops).",
    steps=[
        r"Understand the question: the rangoli has a ring in the centre, small green petals, large red petals and pairs of small blue-green drops. We have to find what repeats.",
        r"The idea: look for a part that appears again and again, equally spaced around the centre.",
        r"There are $4$ equal large red petals, pointing towards the four corners.",
        r"There are $4$ equal pairs of drops: at the top, bottom, left and right.",
        r"There are $8$ equal small green petals around the ring.",
        r"So one quarter of the design, with $1$ red petal, $2$ green petals and $1$ pair of drops, is repeated $4$ times around the centre.",
        r"A quarter of a full turn is $360^\circ \div 4 = 90^\circ$. Turned by $90^\circ$, every part moves onto a matching part, so the rangoli looks the same.",
    ],
    answer=r"The large red petals, the small green petals and the pairs of drops repeat around the centre, so the rangoli looks the same when it is turned by $90^\circ$.",
)

# Windmill: a turn of less than 90 degrees
S["M2.S13.T13.C95"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the windmill has $4$ equal blades around the red point and looks the same after a turn of $90^\circ$. We have to check smaller turns.",
        r"The idea: it looks exactly the same only if every blade lands exactly where a blade was before.",
        r"The $4$ equal blades share a full turn equally, so one blade is $360^\circ \div 4 = 90^\circ$ away from the next.",
        r"A turn of less than $90^\circ$ moves each blade only part of the way towards the next blade's place.",
        r"For example, after a turn of $45^\circ$ each blade stops halfway between two places. After $30^\circ$ or $60^\circ$ the blades also stop in between.",
        r"So the windmill looks different after every such turn. The first turn that works is $90^\circ$.",
    ],
    answer=r"No, the windmill does not look exactly the same after any turn of less than $90^\circ$, so $90^\circ$ is its smallest angle of symmetry.",
)

# Radial arms: only two angles of symmetry
S["M2.S16.T16.C118"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the figure has four equal arms with $90^\circ$ between them. So its angles of symmetry are $90^\circ$, $180^\circ$, $270^\circ$ and $360^\circ$. We have to keep only two.",
        r"The idea: the two angles left must be $180^\circ$ and $360^\circ$. So opposite arms must stay alike, but neighbouring arms must become different.",
        r"Keep the left and right arms as they are.",
        r"At the end of the top arm, add a piece turned towards the right at a right angle, reaching as far as the end of the right arm.",
        r"At the end of the bottom arm, add an equal piece turned towards the left, reaching as far as the end of the left arm.",
        r"Half turn: the top arm lands on the bottom arm with its bent piece matching, and the left and right arms change places. So $180^\circ$ works.",
        r"Quarter turn: a straight side arm moves to the top or the bottom, where the arm is bent. So $90^\circ$ and $270^\circ$ do not work.",
        r"Other answers are possible. For example, make the left and right arms longer than the top and bottom arms.",
    ],
    answer=r"Bend the end of the top arm to the right and the end of the bottom arm to the left by equal pieces; the new figure has only two angles of symmetry, $180^\circ$ and $360^\circ$.",
)

# Radial arms: exactly three angles of symmetry
S["M2.S16.T16.C120"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need a figure with exactly $3$ angles of symmetry and have to see whether radial arms can make it.",
        r"The idea: the angles of symmetry are equal jumps ending at $360^\circ$. With $3$ of them, each jump is $360^\circ \div 3 = 120^\circ$.",
        r"So take $3$ equal radial arms with $120^\circ$ between neighbouring arms.",
        r"To draw it, mark a centre O and draw a dotted line OP, $5$ cm long. With a protractor, draw OQ, also $5$ cm long, so that $\angle POQ = 120^\circ$.",
        r"Turning the same way again, draw OR, $5$ cm long, so that $\angle QOR = 120^\circ$. Then $\angle ROP = 360^\circ - 120^\circ - 120^\circ = 120^\circ$. Draw a narrow arm of the same width around each line.",
        r"A turn of $120^\circ$ moves each arm onto the next one, so the figure looks the same. Turns of $240^\circ$ and $360^\circ$ also work.",
        r"A smaller turn such as $60^\circ$ leaves the arms between their places. So there are exactly $3$ angles of symmetry.",
    ],
    answer=r"Yes, a figure with $3$ equal radial arms placed $120^\circ$ apart has exactly three angles of symmetry, namely $120^\circ$, $240^\circ$ and $360^\circ$.",
)

# Radial arms: what can be changed
S["M2.S16.T16.C124"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the figure has three equal arms, but the angles between its dotted lines are unequal. So only a full turn brings it back. We want $3$ angles of symmetry.",
        r"The idea: with $3$ angles of symmetry, the smallest turn is $360^\circ \div 3 = 120^\circ$. This turn must carry each arm exactly onto the next arm.",
        r"Then the first gap between the arms moves onto the second gap, the second onto the third and the third onto the first.",
        r"So all three angles between the dotted lines must be equal.",
        r"Together they make a full turn, so each angle is $360^\circ \div 3 = 120^\circ$.",
        r"Change the figure by redrawing the dotted lines so that each gap is $120^\circ$, keeping the arms equal in length and width.",
        r"Check: now turns of $120^\circ$, $240^\circ$ and $360^\circ$ each bring the figure back onto itself.",
    ],
    answer=r"Yes, change the angles between the dotted lines so that each is $120^\circ$; the figure then has three angles of symmetry, $120^\circ$, $240^\circ$ and $360^\circ$.",
)
