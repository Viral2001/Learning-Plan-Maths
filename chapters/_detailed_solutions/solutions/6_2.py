S = {}

# Figure it Out 2.5, Q4: name the marked angles
S["M1.S8.T8.C42"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: in the figure, three rays TR, TQ and TP start at the same point T. Two curves are marked at T, and we have to name those angles.",
        r"The idea: an angle is named by a point on one arm, then the vertex, then a point on the other arm. So the vertex is always the middle letter.",
        r"All three rays start at T, so T is the vertex. We cannot write just $\angle T$, because there is more than one angle at T.",
        r"The smaller, inner curve goes from ray TR to ray TQ. So the first marked angle is $\angle RTQ$.",
        r"The larger, outer curve goes from ray TR to ray TP. So the second marked angle is $\angle RTP$.",
        r"Check: no curve starts at ray TQ and ends at ray TP, so $\angle QTP$ is not marked. The two names can also be written as $\angle QTR$ and $\angle PTR$.",
    ],
    answer=r"The two marked angles are $\angle RTQ$ and $\angle RTP$, both with their vertex at T.",
)

# Figure it Out 2.6, Q3: which angle is greater
S["M2.S11.T11.C67"] = dict(
    status="corrected",
    note="MEDIA: the answer video says the figure alone cannot decide. In the figure angle XOY is plainly much wider (about twice angle AOB): after the common angle AOY, angle XOA is far bigger than angle YOB. The old answer ('cannot say') was wrong.",
    steps=[
        r"Understand the question: four rays start at O. Going from the flat ray OB upwards we meet OY, then OA, then OX. We have to compare $\angle XOY$ and $\angle AOB$.",
        r"The idea: the size of an angle is the amount of turn from one arm to the other. These two angles overlap, so we compare the parts that are not common.",
        r"$\angle XOY$ is made of two parts: $\angle XOA$ and $\angle AOY$.",
        r"$\angle AOB$ is also made of two parts: $\angle AOY$ and $\angle YOB$.",
        r"$\angle AOY$ is inside both angles. So the greater angle is the one whose other part is greater.",
        r"In the figure, $\angle XOA$ is a wide opening, while $\angle YOB$ is only a thin one. So $\angle XOA$ is greater than $\angle YOB$.",
        r"Check by superimposition: trace $\angle AOB$ on thin paper. Put its vertex on O and its arm OB along the ray OY, turned towards OX.",
        r"The other arm of the traced angle falls inside $\angle XOY$, before reaching OX. So $\angle AOB$ is the smaller angle.",
    ],
    answer=r"$\angle XOY$ is greater than $\angle AOB$, because besides the common part $\angle AOY$, the part $\angle XOA$ is much wider than the part $\angle YOB$.",
)

# Straight angle: two equal angles
S["M2.S17.T17.C88"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $\angle AOB$ is a straight angle and the ray OC splits it into $\angle AOC$ and $\angle COB$. We have to see whether these two can be made equal.",
        r"The idea: two angles are equal if they lie exactly on top of each other. Folding paper can put one part exactly on the other.",
        r"Take a rectangular sheet of paper. On one of its edges mark a point O, with A on one side and B on the other, so that $\angle AOB$ is a straight angle.",
        r"Fold the sheet through O so that the arm OB falls exactly on the arm OA. Press the fold flat.",
        r"Open the sheet. The crease is a straight line starting at O. Mark a point C on it. This gives the ray OC.",
        r"While the sheet was folded, $\angle COB$ lay exactly on $\angle AOC$: O stayed in place, OB was on OA and OC was on the fold. So $\angle AOC = \angle COB$.",
        r"So the ray OC stands upright on AB, not slanting as in the figure. Each of the two equal angles is called a right angle.",
    ],
    answer=r"Yes, it is possible: fold the paper so that OB lies on OA, and the crease OC divides the straight angle $\angle AOB$ into two equal angles, each a right angle.",
)

# Right angle as part of a full turn
S["M2.S17.T17.C96"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: a straight angle is half of a full turn. We have to find what part of a full turn makes a right angle.",
        r"The idea: a straight angle is made of two equal right angles. So a right angle is half of a straight angle.",
        r"Split a full turn into $2$ equal parts. Each part is a straight angle, which is $\frac{1}{2}$ of a full turn.",
        r"Split each straight angle into $2$ equal parts. Each new part is a right angle.",
        r"Now the full turn has $2 \times 2 = 4$ equal parts, and one right angle is $1$ of these $4$ parts, which is $\frac{1}{4}$.",
        r"Check: four right angles give $\frac{1}{4} + \frac{1}{4} + \frac{1}{4} + \frac{1}{4} = 1$, that is, one full turn.",
    ],
    answer=r"A right angle is formed by $\frac{1}{4}$ of a full turn.",
)

# Figure it Out 2.8, Q3: why acute and obtuse
S["M2.S20.T20.C112"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: acute means sharp and obtuse means blunt. We have to explain why these words are used for angles.",
        r"Recall the two kinds: an acute angle is smaller than a right angle. An obtuse angle is bigger than a right angle but smaller than a straight angle.",
        r"In an acute angle, the two arms are close together. The corner between them is thin and pointed, like the tip of a sharpened pencil. A pointed tip is sharp.",
        r"In an obtuse angle, the two arms are spread wide apart. The corner between them is broad and does not form a point. Such a corner is blunt.",
        r"You can feel this: cut one thin corner and one wide corner from cardboard and touch each lightly. The thin one pricks your finger, but the wide one does not.",
        r"So each word describes how the corner of that angle looks and feels.",
    ],
    answer=r"Angles smaller than a right angle are called acute because their corners are narrow and sharp, and angles between a right angle and a straight angle are called obtuse because their corners are wide and blunt.",
)

# Figure it Out 2.9, Q6: angles on a protractor
S["M3.S28.T28.C178"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the centre of the protractor is at X. The ray XA points left, XE points right, and XB and XC go upwards. We have to find four angles.",
        r"The idea: use the scale that shows $0$ on one arm of the angle. The inner scale starts at $0$ on the ray XE, and the outer scale starts at $0$ on the ray XA.",
        r"For $\angle BXE$, start at $0$ on XE and go along the inner scale up to the ray XB. XB is halfway between $110$ and $120$, so $\angle BXE = 115^\circ$.",
        r"For $\angle CXE$, go along the inner scale up to the ray XC. XC is halfway between $80$ and $90$, so $\angle CXE = 85^\circ$.",
        r"For $\angle AXB$, start at $0$ on XA and go along the outer scale up to the ray XB. XB is halfway between $60$ and $70$, so $\angle AXB = 65^\circ$.",
        r"No arm of $\angle BXC$ is at $0$, so we subtract: $\angle BXC = \angle BXE - \angle CXE = 115^\circ - 85^\circ = 30^\circ$.",
        r"Check: AXE is a straight angle, and $\angle AXB + \angle BXE = 65^\circ + 115^\circ = 180^\circ$.",
    ],
    answer=r"$\angle BXE = 115^\circ$, $\angle CXE = 85^\circ$, $\angle AXB = 65^\circ$ and $\angle BXC = 30^\circ$.",
)

# Figure it Out 2.9, Q7: three angles with a common arm
S["M3.S28.T28.C180"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the rays QP, QR, QS and QT start at Q. We have to measure three angles, and all of them have the arm QP.",
        r"The idea: because the arm QP is common, we can read all three angles with the protractor placed just once.",
        r"Put the centre of the protractor on Q. Turn it until the $0$ mark of one scale lies along the ray QP. Always read this same scale, and extend the rays if they are too short.",
        r"The ray QR crosses the scale at $45$, so $\angle PQR = 45^\circ$.",
        r"The ray QS crosses the scale at $100$, so $\angle PQS = 100^\circ$.",
        r"The ray QT crosses the scale at $150$, so $\angle PQT = 150^\circ$.",
        r"Check: $\angle PQR$ is smaller than a right angle, while $\angle PQS$ and $\angle PQT$ are bigger than a right angle, just as the figure shows.",
    ],
    answer=r"$\angle PQR = 45^\circ$, $\angle PQS = 100^\circ$ and $\angle PQT = 150^\circ$.",
)

# Figure it Out 2.10, Q1: list and measure all the angles
S["M4.S36.T36.C209"] = dict(
    status="corrected",
    note="The old list of ten counted angle CLP, which is the same angle as angle DLP, and left out the angles that need new points on their arms: there are 20 angles (9 named with the printed letters, 11 more). MEDIA: the answer video also names CLP as a separate tenth angle.",
    steps=[
        r"Understand the question: the figure has a top line through A, P, R and B, a bottom line through C, D, L and S, the segment AC, a line through P and L, and a line through R and S.",
        r"The idea: an angle is formed where lines meet, so we check the points A, C, P, R, L and S one by one. We count the angles smaller than a straight angle. The straight lines also form straight angles, such as $\angle APR$, which are not counted here.",
        r"Some arms have no letter, so mark new points: X left of A on the top line, Y left of C and Z right of S on the bottom line, M above P and J below L on line PL, and N above R and K below S on line RS.",
        r"At A there are $2$ angles: $\angle XAC$ and $\angle CAP$. At C there are $2$ angles: $\angle YCA$ and $\angle ACD$.",
        r"At P, two lines cross and make $4$ angles: $\angle APL$, $\angle LPR$, $\angle APM$ and $\angle MPR$.",
        r"At R there are $4$ angles: $\angle PRS$, $\angle SRB$, $\angle PRN$ and $\angle NRB$.",
        r"At L there are $4$ angles: $\angle DLP$, $\angle PLS$, $\angle DLJ$ and $\angle JLS$.",
        r"At S there are $4$ angles: $\angle LSR$, $\angle RSZ$, $\angle ZSK$ and $\angle KSL$.",
        r"Count them: $2 + 2 + 4 + 4 + 4 + 4 = 20$ angles. One angle can have several names, for example $\angle DLP$ and $\angle CLP$ are the same angle, so it is counted once.",
        r"Guess before measuring. For example, $\angle ACD$ looks a little less than a right angle, so a guess could be $70^\circ$. The protractor shows about $73^\circ$, a difference of $3^\circ$.",
        r"Record the measures of the angles at A, C and P: $\angle CAP$ is about $107^\circ$, $\angle ACD$ about $73^\circ$, $\angle APL$ about $82^\circ$ and $\angle LPR$ about $98^\circ$.",
        r"Record the angles at R, L and S: $\angle PRS$ about $101^\circ$, $\angle SRB$ about $79^\circ$, $\angle DLP$ about $98^\circ$, $\angle PLS$ about $82^\circ$ and $\angle LSR$ about $79^\circ$.",
        r"For the other $11$ angles, two neighbouring angles on a straight line add to $180^\circ$. For example, $\angle XAC$ is about $180^\circ - 107^\circ = 73^\circ$, and $\angle YCA$ about $180^\circ - 73^\circ = 107^\circ$.",
        r"In the same way, at P: $\angle APM$ is about $98^\circ$ and $\angle MPR$ about $82^\circ$. At R: $\angle PRN$ is about $79^\circ$ and $\angle NRB$ about $101^\circ$.",
        r"At L: $\angle DLJ$ is about $82^\circ$ and $\angle JLS$ about $98^\circ$. At S: $\angle RSZ$ and $\angle KSL$ are about $101^\circ$, and $\angle ZSK$ is about $79^\circ$. Your readings may differ by a degree or two.",
    ],
    answer=r"There are $20$ angles smaller than a straight angle: $\angle CAP$, $\angle ACD$, $\angle APL$, $\angle LPR$, $\angle PRS$, $\angle SRB$, $\angle DLP$, $\angle PLS$ and $\angle LSR$ can be named with the given letters, and $11$ more can be named only after marking new points (one of them, $\angle ZSK$, needs a new point on each arm).",
)

# Figure it Out 2.11, Q7: the acute angle puzzle
S["M4.S40.T40.C236"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: two, three and four times my measure must be acute, that is, less than $90^\circ$. Five times my measure must be obtuse, that is, more than $90^\circ$ and less than $180^\circ$.",
        r"The idea: four times is the biggest of the first three. If four times my measure is less than $90^\circ$, then double and triple are also less than $90^\circ$.",
        r"Since $90 \div 4 = 22\frac{1}{2}$, four times my measure is less than $90^\circ$ only when my measure is less than $22\frac{1}{2}^\circ$.",
        r"Since $90 \div 5 = 18$, five times my measure is more than $90^\circ$ only when my measure is more than $18^\circ$. At $18^\circ$ itself we get exactly $90^\circ$, which is not obtuse.",
        r"So my measure lies between $18^\circ$ and $22\frac{1}{2}^\circ$. The whole numbers of degrees in this range are $19$, $20$, $21$ and $22$.",
        r"Check $19^\circ$: $2 \times 19 = 38$, $3 \times 19 = 57$ and $4 \times 19 = 76$ are acute, and $5 \times 19 = 95$ is obtuse.",
        r"Check $20^\circ$ and $21^\circ$: $4 \times 20 = 80$ and $4 \times 21 = 84$ are acute, while $5 \times 20 = 100$ and $5 \times 21 = 105$ are obtuse.",
        r"Check $22^\circ$: $4 \times 22 = 88$ is acute and $5 \times 22 = 110$ is obtuse. But $23^\circ$ fails, because $4 \times 23 = 92$ is more than $90$.",
        r"Measures that are not whole numbers, such as $18\frac{1}{2}^\circ$, also work, since they lie in the same range.",
    ],
    answer=r"In whole degrees my measure can be $19^\circ$, $20^\circ$, $21^\circ$ or $22^\circ$, and in fact any measure more than $18^\circ$ and less than $22\frac{1}{2}^\circ$ works.",
)

# Types of angles: angle BET and angle SET
S["M4.S39.T39.C222"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: B, E and R lie on a straight line, and the rays ES and ET start at E. The figure shows $\angle TER = 80^\circ$ and $\angle SER = 90^\circ$. We have to find $\angle BET$ and $\angle SET$.",
        r"The idea: a larger angle split by a ray equals the sum of its two parts. So a missing part is found by subtraction.",
        r"$\angle REB$ is a straight angle, so it measures $180^\circ$. The ray ET splits it into $\angle TER$ and $\angle BET$.",
        r"So $\angle BET = 180^\circ - 80^\circ = 100^\circ$.",
        r"$\angle SER$ is $90^\circ$. The ray ET splits it into $\angle TER$ and $\angle SET$.",
        r"So $\angle SET = 90^\circ - 80^\circ = 10^\circ$.",
        r"Check: $\angle BES = 180^\circ - 90^\circ = 90^\circ$, and $\angle BES + \angle SET = 90^\circ + 10^\circ = 100^\circ$, which is the same as $\angle BET$.",
    ],
    answer=r"$\angle BET = 100^\circ$ and $\angle SET = 10^\circ$.",
)

# Comparing angles: other uses of superimposition
S["M2.S10.T10.C61"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: superimposition means putting one figure over another to compare them. We have to name other things that can be compared this way.",
        r"The idea: it works whenever we can lay one object, or a traced copy of it, on the other after matching one part first.",
        r"Line segments: hold two pencils with one end of each together, side by side. The one that reaches farther is longer. A $12$ cm pencil sticks out $12 - 9 = 3$ cm beyond a $9$ cm pencil.",
        r"Squares: place two paper squares with one corner on one corner and the sides along each other. If they cover each other exactly, they are equal. Otherwise the one that sticks out is bigger.",
        r"Circles: place two circular paper cut-outs with centre on centre. If the edges coincide, they are equal. Otherwise the one with its edge outside is bigger.",
        r"Daily life: we lay a lid on a pot to check its size, or put a new shoe sole on an old one to compare them. Many other examples are possible.",
    ],
    answer=r"We also use superimposition to compare line segments, squares, circles and everyday objects such as lids and shoe soles, by placing one exactly over the other.",
)
