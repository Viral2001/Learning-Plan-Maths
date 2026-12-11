# Module 4: 8.6 Points Equidistant from Two Given Points, Hints and Summary
import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout")
from engine import L, Q, W
from part1 import EYE_HINT_1, EYE_HINT_2, EYE_TRY

HOUSE = [r"House", r"Recreate this figure.", r"Note that all the lines forming the border of the house are of length $5$ cm."]
TASK = [r"The first task is to identify in what sequence the lines and curve will have to be drawn.", r"STEP $1$"]
LOCATE = [
    r"Can you complete the figure? Try!",
    r"We need to locate the point $A$ that is of distance $5$ cm from the points $B$ and $C$. You might have realised that this can be done using a ruler. However, this leads to a lot of trial and error. This construction can be further simplified. How?",
    r"If you have guessed that this can be done by the use of compass, you are right! Go ahead and explore how the point $A$ can be located without trial and error.",
    r"There is a similarity between the problem of finding point $A$ in this problem and point $B$ at step $3$ of the second solved example of the previous section (see page $209$).",
    r"STEP $2$",
]
CIRCLE_B = [
    r"Draw a curve that has all its points of $5$ cm from the point $B$; the circle centred at $B$ should be with $5$ cm radius.",
    r"Does this help in spotting the point $A$? Construct and explore in the figure.",
    r"The point $A$ can be located by finding the correct point on the circle that is of distance $5$ cm from the point $C$. Again, this can be done using a ruler. But can we use a compass for this?",
    r"STEP $3$",
    r"Method $1$",
    r"Take a radius of $5$ cm in the compass and with $C$ as the centre, draw a circle.",
]
SPOT = [
    r"Are you able to spot the point $A$? Check the figure in your notebook. What do you observe?",
    r"See the point at which both the circles intersect. How far is it from the point $B$?",
    r"How far is it from $C$?",
    r"Thus, this is the point $A$!",
]
PART = r"We only needed part of both the circles."
ARCS = r"So the point $A$ could have been obtained just by drawing arcs of radius $5$ cm from points $B$ and $C$."
JOIN = [
    r"Join $A$ to $B$ and $A$ to $C$ by straight lines.",
    r"Having obtained point $A$, what remains is the construction of the remaining arc. How do we do it?",
    r"Can we use the fact that $A$ is of distance $5$ cm from both $B$ and $C$?",
    r"STEP $4$",
    r"Take $5$ cm radius in the compass and from $A$, draw the arc touching $B$ and $C$ as shown in the figure.",
]
READY = r"The house is ready!"
HINT_B = [
    r"For the purpose of construction, let us take the side lengths to be of $5$ cm. Consider this figure.",
]
POINT_D = r"We need to identify only one more point to make this a $4$-sided figure. That point, let us call it $D$, should be $5$ cm from both $B$ and $C$."

CONTENT = {
    "M4.S35.T35": [
        L("C126", [r"8.6 Points Equidistant from Two Given Points", r"Construct"] + HOUSE
                  + [r"[[fig:house]]", r"Solution"] + TASK + [r"[[fig:house_step1]]"] + LOCATE
                  + [r"[[fig:house_step2]]"] + CIRCLE_B + [r"[[fig:house_step3]]"] + SPOT),
        L("C128", [PART, r"Method $2$", ARCS, r"[[fig:house_arcs]]"] + JOIN + [r"[[fig:house_step4]]", READY]),
        L("C129", [
            r"All the points of a circle are at the same distance from its centre. This distance is called the radius of the circle.",
            r"A compass can be used to construct circles and their parts.",
        ]),
    ],
    "M4.S36.T36": [
        Q(old=("C130", "C131"), label="Solved example: the House",
          q=HOUSE,
          a=TASK + LOCATE + CIRCLE_B + SPOT + [PART, r"Method $2$", ARCS] + JOIN + [READY]),
        W(label="House: distance of the meeting point from B and C",
          q=[r"See the point at which both the circles intersect. How far is it from the point $B$?", r"How far is it from $C$?"],
          steps=[r"The point is on the circle with centre $B$ and radius $5$ cm, so it is $5$ cm from $B$.",
                 r"It is also on the circle with centre $C$ and radius $5$ cm, so it is $5$ cm from $C$."],
          answer=r"It is $5$ cm from $B$ and $5$ cm from $C$.",
          qfig="house_step3"),
        Q(old="C127", label="Think: were two full circles needed",
          q=[r"Think", r"Was it necessary to draw two full circles to get the point $A$?"],
          a=[PART, ARCS]),
    ],
    "M4.S37.T37": [
        W(old=("C132", "C133"), label="Construct 8.6, Q1",
          q=[r"1. Construct a bigger house in which all the sides are of length $7$ cm."],
          steps=[r"Draw $DE = 7$ cm. At $D$ and $E$, draw perpendiculars and mark $B$ and $C$ such that $DB = EC = 7$ cm.",
                 r"Draw a door on $DE$, say $2$ cm wide and $3$ cm tall.",
                 r"With radius $7$ cm, draw an arc from $B$ and an arc from $C$. They meet at $A$. Join $AB$ and $AC$.",
                 r"With $A$ as the centre and radius $7$ cm, draw the arc from $B$ to $C$."],
          answer=r"The bigger house has $DE = DB = EC = AB = AC = 7$ cm and a curve from $B$ to $C$."),
        W(old=("C136", "C137"), label="Construct 8.6, Q2",
          q=[r"2. Try to recreate ‘A Person’, ‘Wavy Wave’, and ‘Eyes’ from the section ‘Artwork’, using ideas involved in the ‘House’ construction."],
          steps=[r"‘A Person’: draw the head, the neck, and the sides and bottom of the body. Find a point above the body at the same distance from both top corners, using two arcs. With this point as the centre, draw the curve from one corner to the other.",
                 r"‘Wavy Wave’: draw the central line and mark its middle point. With the tip at the middle of each half, draw one half circle above the line and one below it.",
                 r"‘Eyes’: draw a light horizontal line and mark the two corners of an eye. Using two arcs, find a point below the line and a point above it, each at the same distance from both corners.",
                 r"With these two points as centres, draw the upper and the lower curve of the eye. Draw the second eye in the same way and fill in the pupils."],
          answer=r"Sample answer: As in the ‘House’, the centre of each curve is found as a point at the same distance from two given points, so all three figures can be drawn neatly."),
        W(old=("C138", "C139"), label="Construct 8.6, Q3",
          q=[r"3. Is there a $4$-sided figure in which all the sides are equal in length but is not a square? If such a figure exists, can you construct it?"],
          steps=[r"Draw $AC = 5$ cm. At $A$, draw a line making $60^\circ$ with $AC$, and mark $B$ on it such that $AB = 5$ cm.",
                 r"With radius $5$ cm, draw an arc from $B$ and an arc from $C$. They cross at $D$.",
                 r"Join $BD$ and $CD$.",
                 r"All four sides are $5$ cm, but $\angle A = 60^\circ$, not $90^\circ$."],
          answer=r"Yes. A $4$-sided figure with all sides $5$ cm and $\angle A = 60^\circ$ has equal sides but is not a square. It can be constructed with a ruler, a protractor and a compass."),
    ],
    "M4.S38.T38": [
        L("C135", [
            r"Hints",
            r"A) Eyes (from $8.1$ Artwork and Construct above (page no. $215$).",
            EYE_HINT_1,
            r"[[fig:eyes_hint]]",
            EYE_HINT_2,
            EYE_TRY,
        ]),
        L("C134", [r"B) (From Construct above (page no. $211$)."] + HINT_B + [r"[[fig:rhombus_start]]", POINT_D]),
    ],
    "N6": [
        W(label="Hint A: where to place the points A and B",
          q=[r"Note that the upper curve and the lower curve should together form a symmetrical figure. For this to happen, where should these points $A$ and $B$ be placed? Make a good estimate."],
          steps=[r"The upper curve and the lower curve must match, so $A$ and $B$ must be placed in the same way on the two sides of the horizontal line.",
                 r"Each curve passes through both corners of the eye, so each point must be at the same distance from the two corners."],
          answer=r"Sample answer: Place $A$ straight above and $B$ straight below the middle of the eye, at equal distances from the horizontal line."),
        W(label="Hint A: symmetrical and identical eyes",
          q=[EYE_TRY],
          steps=[r"Draw a light horizontal line and mark two eyes of the same width on it.",
                 r"Use the same radius for all four curves, and keep the tip of the compass at the same distance from the line each time.",
                 r"If the eyes do not match, change the position of the tip and try again."],
          answer=r"Sample answer: With the same width, the same radius and the same distance of the tip from the line, the two eyes come out symmetrical and identical."),
        W(label="Hint B: how to find the point D",
          q=[r"That point, let us call it $D$, should be $5$ cm from both $B$ and $C$. How can such a point be found?"],
          steps=[r"All the points that are $5$ cm from $B$ lie on the circle of radius $5$ cm with centre $B$.",
                 r"All the points that are $5$ cm from $C$ lie on the circle of radius $5$ cm with centre $C$.",
                 r"Draw an arc of radius $5$ cm from $B$ and another from $C$."],
          answer=r"$D$ is the point, other than $A$, where the two arcs cross.",
          qfig="rhombus_start"),
        W(label="Hint B: using the ideas of the House problem",
          q=[r"Can any of the ideas used in the ‘House’ problem be used here?"],
          steps=[r"In the ‘House’, the point $A$ had to be $5$ cm from both $B$ and $C$. It was found where two arcs of radius $5$ cm cross.",
                 r"Here the point $D$ has to be $5$ cm from both $B$ and $C$."],
          answer=r"Yes. Draw arcs of radius $5$ cm from $B$ and from $C$. They cross at the point $D$.",
          qfig="rhombus_start"),
    ],
    "M4.S40.T40": [
        L("C140", [
            r"Summary",
            r"• All the points of a circle are at the same distance from its centre. This distance is called the radius of the circle.",
            r"• A compass can be used to construct circles and their parts.",
            r"• A rough diagram can be useful in planning how to construct a given figure.",
            r"• A rectangle can be constructed given the lengths of its sides or that of one of its sides and a diagonal.",
        ]),
    ],
}
