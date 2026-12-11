# Module 3: 8.5 Exploring Diagonals of Rectangles and Squares
import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout")
from engine import L, Q, W

DIAGONALS = r"Consider a rectangle $PQRS$. Join $PR$ and $QS$. These two lines are called the diagonals of the rectangle."
DIVIDES = r"Observe that a diagonal divides each of the pair of opposite angles into two smaller angles."
SQUARE_ANSWER = r"The rectangle should be constructed in such a manner that the two adjacent sides are equal i.e. the rectangle becomes a square."

EX1 = r"1. Construct a rectangle in which one of the diagonals divides the opposite angles into $60^\circ$ and $30^\circ$."
EX1_PLAN = [
    r"Let us start with a rough diagram.",
]
EX1_ORDER = [
    r"In what order should its parts be drawn?",
    r"We will briefly sketch a possible order of construction.",
    r"STEP $1$",
    r"$AB$ is drawn with an arbitrary length. What is the next point that can be located?",
    r"STEP $2$",
    r"STEP $3$",
    r"We know the line on which $D$ lies. Draw a line through $A$ perpendicular to $AB$.",
]
EX1_ANGLE = [
    r"Now $\angle A$ is divided into two angles. One measures $60^\circ$. Check what the other angle is.",
    r"There are at least two ways of finding the point $D$—",
    r"• One uses the fact that all the angles of a rectangle are right angles.",
    r"• The other uses the fact that opposite sides are equal.",
]
EX1_STEP4 = [
    r"STEP $4$",
    r"Method $1$",
    r"Draw a line perpendicular to $BC$ at $C$ to get the point $D$.",
    r"Method $2$",
    r"Using a compass, mark the point $D$ such that $AD = BC$.",
    r"Join $CD$ to get the required rectangle.",
]

EX2 = r"2. Construct a rectangle where one of its sides is $5$ cm and the length of a diagonal is $7$ cm."
EX2_ROUGH = [r"Let us draw a rough diagram."]
EX2_FIRST = [
    r"Let us decide the steps of construction.",
    r"Which line can be drawn first?",
    r"STEP $1$",
    r"The base $CD$ measuring length $5$ cm can be easily constructed.",
    r"Next?",
    r"STEP $2$",
    r"Draw a perpendicular to line $DC$ at the point $C$. Let us call this line $l$.",
]
EX2_SPOT = [
    r"This is easy as we know that this line is perpendicular to the base. The point $B$ should be somewhere on this line $l$.",
    r"How do we spot it? What else do we know about the position of $B$?",
    r"We know that it is at a distance of $7$ cm from the point $D$.",
]
EX2_CIRCLE = [
    r"One of the ways of marking $B$ is by taking a ruler and trying to move it around to get a point on line $l$ that is $7$ cm from point $D$. However, this requires trial and error. There is another efficient method which doesn’t involve trial and error.",
    r"For this, instead of trying to get that one required point of distance $7$ cm from $D$, let us explore a way of getting all the points of distance $7$ cm from $D$.",
    r"We know what this shape is!",
    r"STEP $3$",
    r"Method $1$",
    r"Construct a circle of radius $7$ cm with point $D$ as the centre.",
]
EX2_FOUND = [
    r"Can you spot the point $B$ here? Remember that it is $7$ cm away from point $D$ and on the line $l$.",
    r"Consider the point at which the circle and the line intersect. What is its distance from point $D$? If needed, check your figure. What do you observe?",
    r"The point where the circle intersects the line $l$ is the required point $B$.",
    r"Method $2$",
    r"To locate the point $B$, was it necessary to draw the entire circle? We can see that only the arc near the line $l$ is needed. So, the third step can also be done as shown in the figure below.",
]
EX2_COMPLETE = [
    r"Having marked the three points of the rectangle, we only need to complete it. Recall that we were in a similar situation in the previous problem also. We saw two methods of completing the rectangle from here. We could follow any one of those methods.",
    r"STEP $4$",
    r"Construct perpendiculars to $DC$ and $BC$ passing through $D$ and $B$, respectively. The point where these lines intersect is the fourth point $A$.",
]
EX2_CHECK = r"Check if $ABCD$ is indeed a rectangle satisfying properties $\text{R1}$ and $\text{R2}$."

CONTENT = {
    "M3.S26.T26": [
        L("C92", [r"8.5 Exploring Diagonals of Rectangles and Squares", DIAGONALS]),
        L("C93", [
            r"In rectangle $PQRS$, the right angles at $P$ and $R$ are referred to as opposite angles. The other pair of opposite angles are the right angles at $Q$ and $S$.",
            DIVIDES + r" In the figure, the diagonal $PR$ divides angle $R$ into two smaller angles which we simply call $g$ and $h$. The diagonal also divides angle $P$ into $c$ and $d$.",
            r"[[fig:pqrs_angles]]",
        ]),
        L("C95", [DIAGONALS, DIVIDES]),
    ],
    "N5": [
        W(label="Diagonals: compare their lengths",
          q=[r"Compare the lengths of the diagonals. First predict the answer. Then construct a rectangle marking the points as shown and measure the diagonals."],
          steps=[r"Predict: the two diagonals look equal.",
                 r"Construct a rectangle $PQRS$ with, say, $PQ = 7$ cm and $QR = 4$ cm.",
                 r"Join $PR$ and $QS$ and measure them. Each is about $8.1$ cm."],
          answer=r"Sample answer: The two diagonals are equal in length, $PR = QS$.",
          qfig="pqrs_angles"),
        W(label="Diagonals: are g and h equal",
          q=[r"Are $g$ and $h$ equal?"],
          steps=[r"Construct a rectangle that is not a square, say $7$ cm by $4$ cm, and draw the diagonal $PR$.",
                 r"Measure $g$ and $h$ with a protractor. $g$ is about $60^\circ$ and $h$ is about $30^\circ$."],
          answer=r"No, $g$ and $h$ are not equal, unless the rectangle is a square. Together they make $90^\circ$.",
          qfig="pqrs_angles"),
        W(label="Diagonals: are c and d equal",
          q=[r"Are $c$ and $d$ equal?"],
          steps=[r"Construct a rectangle that is not a square, say $7$ cm by $4$ cm, and draw the diagonal $PR$.",
                 r"Measure $c$ and $d$ with a protractor. $c$ is about $60^\circ$ and $d$ is about $30^\circ$."],
          answer=r"No, $c$ and $d$ are not equal, unless the rectangle is a square. Together they make $90^\circ$.",
          qfig="pqrs_angles"),
        W(old="C94", label="Diagonals: which angles are equal",
          q=[r"First predict the answers, and then measure the angles. What do you observe? Identify pairs of angles that are equal."],
          steps=[r"Construct a rectangle $PQRS$ that is not a square, say $7$ cm by $4$ cm, and draw both diagonals.",
                 r"Measure all eight angles with a protractor.",
                 r"$a$, $d$, $e$ and $h$, the angles next to the longer sides, are each about $30^\circ$.",
                 r"$b$, $c$, $f$ and $g$, the angles next to the shorter sides, are each about $60^\circ$."],
          answer=r"$a = d = e = h$ and $b = c = f = g$. At each corner the two angles add up to $90^\circ$."),
    ],
    "M3.S27.T27": [
        L("C96", [SQUARE_ANSWER]),
        L("C97", [
            r"How will you record your observations? First, identify the parameters that need to be tracked. They are the sides of the rectangle and the $8$ angles formed by the two diagonals.",
            r"Sides | $A$ | $B$ | $C$ | $D$ | $E$ | $F$ | $G$ | $H$",
            r"In your experimentation, did you consider the case when all four sides of the rectangle are equal? That is, did you consider the case of a square? See what happens in this special case!",
        ]),
        L("C98", [
            r"Recall that, in a rectangle:",
            r"$\text{R1}$) The opposite sides are equal in length, and",
            r"$\text{R2}$) All the angles are $90^\circ$.",
        ]),
    ],
    "M3.S28.T28": [
        Q(old=("C99", "C100"), label="Explore: diagonal dividing the angles equally",
          q=[r"Explore", r"How should the rectangle be constructed so that the diagonal divides the opposite angles into equal parts?"],
          a=[SQUARE_ANSWER]),
        W(label="Diagonals: other measurements to keep track of",
          q=[r"Are there any other measurements that you would want to keep track of?"],
          steps=[r"Besides the sides and the eight angles, there are other things in the figure that can be measured."],
          answer=r"Sample answer: The lengths of the two diagonals, and the angles formed where the two diagonals cross."),
        W(label="Diagonals: the special case of a square",
          q=[r"In your experimentation, did you consider the case when all four sides of the rectangle are equal? That is, did you consider the case of a square? See what happens in this special case!"],
          steps=[r"Construct a square, say of side $6$ cm, and draw both diagonals.",
                 r"Measure the eight angles with a protractor. Each is $45^\circ$.",
                 r"Measure the diagonals. Each is about $8.5$ cm."],
          answer=r"Sample answer: In a square all eight angles are $45^\circ$, and the two diagonals are equal."),
        W(old=("C101", "C102"), label="Math Talk: general laws",
          q=[r"What general laws did you observe with respect to the angles and sides? Try to frame and discuss them with your classmates."],
          steps=[r"Look at the sides and the eight angles recorded for several rectangles.",
                 r"Notice what is the same in every rectangle.",
                 r"Look at the square separately."],
          answer=r"Sample answer: In every rectangle the two diagonals are equal; the two angles that a diagonal makes at a corner add up to $90^\circ$; and the eight angles form two groups of four equal angles. When all the sides are equal, all eight angles are $45^\circ$."),
        W(old=("C103", "C104"), label="Math Talk: will the laws always be true",
          q=[r"How can one be sure if the laws that you have observed will always be true?"],
          steps=[r"Check the laws on many different rectangles.",
                 r"Measurements are only approximate, and we cannot try every rectangle.",
                 r"So look for a reason that uses only what is true of every rectangle: opposite sides are equal and all angles are $90^\circ$."],
          answer=r"Sample answer: Measuring a few rectangles cannot make us sure. We can be sure only when we can explain, using the properties of a rectangle, why the law must hold for every rectangle."),
    ],
    "M3.S29.T29": [
        L("C105", [r"Construct", EX1, r"Solution"] + EX1_PLAN + [r"[[fig:rough_60_30]]"] + EX1_ORDER
                  + [r"[[fig:steps_60_30]]"] + EX1_ANGLE),
        L("C107", EX1_STEP4 + [
            r"[[fig:step4_60_30]]",
            r"We have seen how to construct rectangles when their sides are given. But what do we do if a side and a diagonal is given?",
        ]),
    ],
    "M3.S30.T30": [
        Q(old=("C108", "C109"), label="Solved example 1: diagonal making 60 and 30 degrees",
          q=[EX1],
          a=EX1_PLAN + EX1_ORDER + EX1_ANGLE + EX1_STEP4,
          afig="steps_60_30"),
        W(old="C106", label="Solved example 1: the other angle at A",
          q=[r"Now $\angle A$ is divided into two angles. One measures $60^\circ$. Check what the other angle is."],
          steps=[r"$\angle A$ of a rectangle is $90^\circ$.",
                 r"The two angles together make up $\angle A$.",
                 r"So the other angle is $90^\circ - 60^\circ = 30^\circ$."],
          answer=r"The other angle is $30^\circ$.",
          qfig="angle_a_60"),
    ],
    "M3.S32.T32": [
        L("C114", [EX2, r"Solution"] + EX2_ROUGH + [r"[[fig:rough_5_7]]"] + EX2_FIRST + [r"[[fig:line_l]]"] + EX2_SPOT),
        L("C116", EX2_CIRCLE + [r"[[fig:circle_7]]"] + EX2_FOUND + [r"[[fig:arc_7]]"]),
        L("C118", EX2_COMPLETE + [r"[[fig:step4_5_7]]", EX2_CHECK]),
        L("C119", [r"A rectangle can be constructed given the lengths of its sides or that of one of its sides and a diagonal."]),
    ],
    "M3.S33.T33": [
        Q(old=("C120", "C121"), label="Solved example 2: side 5 cm and diagonal 7 cm",
          q=[EX2],
          a=EX2_ROUGH + EX2_FIRST + EX2_SPOT + EX2_CIRCLE + EX2_FOUND + EX2_COMPLETE + [EX2_CHECK]),
        Q(old="C115", label="Solved example 2: which line can be drawn first",
          q=[r"Which line can be drawn first?"],
          a=[r"The base $CD$ measuring length $5$ cm can be easily constructed."],
          qfig="rough_5_7"),
        Q(label="Solved example 2: how to spot the point B",
          q=[r"The point $B$ should be somewhere on this line $l$.",
             r"How do we spot it? What else do we know about the position of $B$?"],
          a=[r"We know that it is at a distance of $7$ cm from the point $D$."],
          qfig="line_l"),
        Q(label="Solved example 2: spot B on the circle",
          q=[r"Can you spot the point $B$ here? Remember that it is $7$ cm away from point $D$ and on the line $l$."],
          a=[r"The point where the circle intersects the line $l$ is the required point $B$."],
          qfig="circle_7"),
        W(old="C117", label="Solved example 2: distance of the meeting point from D",
          q=[r"Consider the point at which the circle and the line intersect. What is its distance from point $D$? If needed, check your figure. What do you observe?"],
          steps=[r"The point is on the circle of radius $7$ cm with centre $D$.",
                 r"Every point of this circle is $7$ cm from $D$."],
          answer=r"Its distance from $D$ is $7$ cm. It is on the line $l$ and $7$ cm from $D$, so it is the point $B$.",
          qfig="circle_7"),
        W(label="Solved example 2: check that ABCD is a rectangle",
          q=[EX2_CHECK],
          steps=[r"Measure the sides: $AB = DC = 5$ cm, and $AD = BC$, which is about $4.9$ cm. So the opposite sides are equal ($\text{R1}$).",
                 r"Measure the angles at $A$, $B$, $C$ and $D$. Each is $90^\circ$ ($\text{R2}$)."],
          answer=r"Yes, $ABCD$ satisfies both $\text{R1}$ and $\text{R2}$, so it is a rectangle.",
          qfig="step4_5_7"),
    ],
    "M3.S34.T34": [
        W(old=("C110", "C111"), label="Construct 8.5, Q1",
          q=[r"1. Construct a rectangle in which one of the diagonals divides the opposite angles into $50^\circ$ and $40^\circ$."],
          steps=[r"Draw $AB$ of any length. At $B$, draw a line perpendicular to $AB$.",
                 r"At $A$, draw a line making $50^\circ$ with $AB$. It meets the perpendicular at $C$.",
                 r"At $A$, draw a line perpendicular to $AB$. The other angle at $A$ is $90^\circ - 50^\circ = 40^\circ$.",
                 r"On this line, mark $D$ such that $AD = BC$.",
                 r"Join $CD$."],
          answer=r"$ABCD$ is the required rectangle. The diagonal $AC$ divides $\angle A$ and $\angle C$ into $50^\circ$ and $40^\circ$."),
        W(old=("C112", "C113"), label="Construct 8.5, Q2",
          q=[r"2. Construct a rectangle in which one of the diagonals divides the opposite angles into $45^\circ$ and $45^\circ$. What do you observe about the sides?"],
          steps=[r"Draw $AB$ of any length. At $B$, draw a line perpendicular to $AB$.",
                 r"At $A$, draw a line making $45^\circ$ with $AB$. It meets the perpendicular at $C$.",
                 r"At $A$, draw a line perpendicular to $AB$, and mark $D$ on it such that $AD = BC$.",
                 r"Join $CD$ and measure the four sides."],
          answer=r"All four sides are equal, $AB = BC = CD = DA$. So the rectangle is a square."),
        W(old=("C122", "C123"), label="Construct 8.5, Q3",
          q=[r"3. Construct a rectangle one of whose sides is $4$ cm and the diagonal is of length $8$ cm."],
          steps=[r"Draw $PQ = 4$ cm.",
                 r"At $P$, draw a line perpendicular to $PQ$.",
                 r"With $Q$ as the centre and radius $8$ cm, draw an arc cutting this line at $S$.",
                 r"Draw a perpendicular to $PQ$ at $Q$ and a perpendicular to $PS$ at $S$. They meet at $R$."],
          answer=r"$PQRS$ is the required rectangle, with $PQ = 4$ cm and diagonal $QS = 8$ cm. The other side is about $6.9$ cm."),
        W(old=("C124", "C125"), label="Construct 8.5, Q4",
          q=[r"4. Construct a rectangle one of whose sides is $3$ cm and the diagonal is of length $7$ cm."],
          steps=[r"Draw $AB = 3$ cm.",
                 r"At $A$, draw a line perpendicular to $AB$.",
                 r"With $B$ as the centre and radius $7$ cm, draw an arc cutting this line at $D$.",
                 r"Draw a perpendicular to $AB$ at $B$ and a perpendicular to $AD$ at $D$. They meet at $C$."],
          answer=r"$ABCD$ is the required rectangle, with $AB = 3$ cm and diagonal $BD = 7$ cm. The other side is about $6.3$ cm."),
    ],
}
