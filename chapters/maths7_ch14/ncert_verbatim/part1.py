import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout"); from engine import L, Q, W

# Modules M1 and M2: textbook pages 1 to 15 (geometric constructions up to the arches).

# ---------------------------------------------------------------- sentences used in both a lesson and an answer
FIND_AB = [
    r"From $X$ and $Y$, draw arcs above and below $XY$, with the same radii.",
    r"The two points at which the arcs meet, above and below $XY$, give us $A$ and $B$, respectively.",
]
OBSERVE = r"We observe that $AB$ passes through the midpoint of $XY$, and is also perpendicular to it."
CONGRUENCE = r"This can be answered through congruence. Let us consider a line segment $XY$. Find points $A$ and $B$ such that $AX = AY = BX = BY$. Draw the lines $AB$, $AX$, $AY$, $BX$ and $BY$. Let $O$ be the point of intersection between $AB$ and $XY$."
TWO_TRIANGLES = r"If we show that $\triangle AOX \cong \triangle AOY$, then $OX = OY$, and $\angle AOX = \angle AOY$ because they are corresponding parts of congruent triangles. Since $\angle AOX$ and $\angle AOY$ together form a straight angle, we have $\angle AOX + \angle AOY = 180^\circ$. Thus, $\angle AOX = \angle AOY = 90^\circ$. This establishes that $O$ is the midpoint of $XY$ and $AB$ is perpendicular to $XY$."
PROOF = [
    r"In $\triangle AOX$ and $\triangle AOY$, we already know that $AX = AY$, and $AO$ is common to both triangles.",
    r"If we can show that $\angle XAO = \angle YAO$ then, by the SAS congruence condition, we can conclude that the triangles are congruent.",
    r"To show this, we observe that $\triangle ABX \cong \triangle ABY$. This is so because $AX = AY$, $BX = BY$, and $AB$ is common to both the triangles.",
    r"Thus, we have $\angle XAB = \angle YAB$, or $\angle XAO = \angle YAO$ because they are corresponding parts of congruent triangles.",
    r"Hence, $AB$ is the perpendicular bisector of $XY$.",
]
CHOOSE_CD = r"One way is to choose two other points $C$ and $D$ such that $CX = CY = DX = DY$. An eye of a different shape can be drawn using these points."
CD_ON_AB = r"The points $C$ and $D$ are at the same distance from both $X$ and $Y$. We have just seen that joining any two such points gives the perpendicular bisector of $XY$. Since $XY$ has only one perpendicular bisector, which is the line $AB$, the points $C$ and $D$ must lie on the line $AB$."
PB_METHOD = [
    r"We have seen that joining any two points - one above $XY$ and one below - that are at equal distances from $X$ and $Y$, gives the perpendicular bisector of $XY$. This gives a method to construct the perpendicular bisector.",
    r"$1$. Taking some fixed radius, from $X$ and then $Y$, construct two sufficiently long arcs above $XY$. Name the point where the arcs meet as $A$.",
    r"$2$. Using the same radius, from $X$ and then $Y$, construct two sufficiently long arcs below $XY$. Name the point where the arcs meet as $B$.",
    r"$3$. $AB$ is the required perpendicular bisector.",
]
EXTEND = [
    r"Extend the line on either side of $O$.",
    r"Using a compass, mark two points $X$ and $Y$ at equal distance from $O$, so that $O$ is the midpoint of $XY$.",
]
RIGHT_ANGLE = [
    r"The perpendicular bisector of $XY$ will pass through $O$ and is perpendicular to the given line.",
    r"In this case, do we need to draw two pairs of intersecting arcs to get the perpendicular bisector of $XY$?",
    r"No, we don't. We already have one point, $O$, lying on the perpendicular bisector.",
    r"Figures $6.2$ and $6.3$ describe the steps to construct a $90^\circ$ angle at a given point on a line.",
]
SUPPORT_8 = r"The supporting lines for this figure will look like this."
ANGLE_45 = r"We need the angle between every pair of adjacent lines to be equal. Since $360^\circ$ is equally divided into $8$ parts, every angle is $45^\circ$."
HOW_45 = r"We know how to construct a $90^\circ$ angle. If we can divide it into two equal parts, or bisect it, then we get a $45^\circ$ angle."
BISECT_TRI = r"We can bisect it if we can draw two congruent triangles $\triangle OBC$ and $\triangle OAC$ as shown in the figure. Then $\angle BOC = \angle AOC$."
BISECT_STEPS = [
    r"If $A$ and $B$ are marked such that $OA = OB$, and if $C$ is chosen such that $BC = AC$, then by the SSS congruence condition, $\triangle OBC \cong \triangle OAC$. So we can bisect an angle as follows.",
    r"Steps for Angle Bisection",
    r"$1$. Mark points $A$ and $B$ such that $OA = OB$.",
    r"$2$. Choosing any sufficiently long radius, cut arcs from $A$ and $B$, keeping the radius same. Mark the point of intersection as $C$.",
    r"$3$. $OC$ bisects $\angle AOB$.",
]
COPY_INTRO = r"You might have developed your own method. Here is one simple approach."
COPY_HEAD = r"Steps of Construction to Copy an Angle"
COPY_STEPS = [
    r"$2$. Draw an arc from $A$.",
    r"This gives us three points that form the isosceles triangle $\triangle ABC$.",
    r"$3$. Draw an arc of the same radius from $X$.",
    r"$4$. Measure $BC$ using a compass. Transfer this length on the arc from $Z$ to get $YZ = BC$.",
]
COPY_END = r"By the SSS congruence condition, $\triangle ABC \cong XYZ$. So, $\angle A = \angle X$."
RECALL_PARALLEL = r"Recall that in the construction using a ruler and a set square, we constructed equal corresponding angles to get parallel lines."
PARALLEL_A = [
    r"Suppose there is a line $m$ to which we need to draw a parallel line. We construct a line $l$ that intersects $m$. Line $l$ will serve as a transversal to line $m$ and to the line parallel to $m$ that we are going to construct.",
    r"Let us choose a point $B$ on $l$ through which we are going to draw the parallel line. This parallel line must make the same corresponding angle, as shown in the figure. This can be done by copying the angle between $m$ and $l$.",
]
PARALLEL_B = [
    r"Here is a step-by-step procedure for carrying this out.",
    r"Construct arcs of equal radius from $A$ and $B$",
    r"Transfer the length $CD$ to the arc from $F$",
    r"$m \parallel n$",
    r"Figures $6.7$-$6.10$ describe a method to construct a line parallel to the given line.",
]
PROCEDURE_USE = r"This procedure to copy an angle finds an important application in constructing parallel lines using only a ruler and compass."
ARCH_FIRST = r"The first step is to be able to draw them on a plane surface such as paper or stone."
ARCH_SUPPORT = [
    r"Let us think about the support lines this figure will need.",
    r"For symmetry, we should have $AB = CD$, and $\angle BAD = \angle CDA$.",
    r"How would you construct these support lines?",
    r"Construct equal angles at $A$ and $D$. Mark $B$ and $C$ such that $AB = CD$.",
]
POINTED = [
    r"What supporting lines will you use to draw this arch?",
    r"Remember ‘Wavy Wave’ from the Grade $6$ Textbook?",
    r"The supporting lines are just two line segments of equal length.",
]

# summary lines, used by the practice concepts
S_BISECTION = r"A division of a line segment, or any geometrical quantity, into two identical parts is called bisection."
S_EQUAL = r"Any point that is of equal distance from the two endpoints of a given line segment lies on its perpendicular bisector. This property can be used to construct the perpendicular bisector using a ruler and compass."
S_RIGHT = r"The method of constructing the perpendicular bisector can be modified to draw a $90^\circ$ angle at any point on a line using only a ruler and compass."
S_ANGLE = r"An angle can be bisected and copied using the congruence properties of triangles."
S_60 = r"A $60^\circ$ angle can be constructed using a ruler and compass by constructing an equilateral triangle."
S_TILING = r"Covering a region using a set of shapes, without gaps or overlaps, is called tiling."

CONTENT = {
    # ================================================================ 6.1 Eyes
    "M1.S1.T1": [
        L("C1", [
            r"Constructions and Tilings",
            r"6.1 Geometric Constructions",
            r"Eyes",
            r"Do you recall the ‘Eyes’ construction we did in Grade $6$?",
            r"Of course, eyes can be drawn freehand, but we wanted to construct them so that the lower arc and upper arc of each eye look symmetrical.",
            r"We relied on our spatial estimation to determine the two centres, $A$ and $B$ (see the figure), from which we drew the lower arc and upper arc respectively.",
            r"[[fig:eye_centres]]",
            r"The arcs define a line $XY$ that ‘supports’ the drawing though it is not part of the final figure. We can start with this supporting line and systematically find the centres $A$ and $B$.",
        ]),
    ],
    "M1.S2.T2": [
        L("C2", [
            r"For the eye to be symmetrical, or for the supporting line to be the line of symmetry, the upper and lower arcs should have the same radius. In other words, we must have $AX = BX$. Since $AX = AY$ and $BX = BY$, this means",
            r"$AX = AY = BX = BY$",
        ] + FIND_AB + [
            OBSERVE,
            r"A division of a line, or any geometrical object, into two identical parts is called bisection. A line that bisects a given line and is perpendicular to it, is called the perpendicular bisector.",
        ]),
        L("C3", [CONGRUENCE, TWO_TRIANGLES] + PROOF),
        L("C4", [
            r"We can have eyes of different shapes.",
            r"[[fig:eye_shapes]]",
            CHOOSE_CD,
            CD_ON_AB,
            r"Any point that has the same distance from $X$ and $Y$ lies on the perpendicular bisector of $XY$.",
            r"Thus, eyes of different shapes can be drawn by suitably choosing different pairs of points on the perpendicular bisector as centres to construct the upper and lower arcs of the eyes.",
        ]),
        L("C5", [S_EQUAL]),
    ],
    "M1.S3.T3": [
        Q(label="Eyes: how to find A and B", cov="6.1.find_ab",
          q=[r"For the eye to be symmetrical, or for the supporting line to be the line of symmetry, the upper and lower arcs should have the same radius. In other words, we must have $AX = BX$. Since $AX = AY$ and $BX = BY$, this means $AX = AY = BX = BY$.",
             r"How do we find such $A$ and $B$?"],
          a=FIND_AB, afig="arcs_a_b"),
        W(old=("C6", "C7"), label="Eyes: use this to construct an eye", cov="6.1.eye_centres",
          q=FIND_AB + [r"Use this to construct an eye."],
          steps=[
              r"Draw the supporting line segment $XY$. Open the compass to a radius more than half of $XY$.",
              r"With centre $X$, draw an arc above $XY$ and an arc below $XY$.",
              r"With centre $Y$ and the same radius, draw arcs that cut the first two arcs.",
              r"Name the meeting point above $XY$ as $A$ and the one below $XY$ as $B$. Then $AX = AY = BX = BY$.",
              r"With centre $A$ and radius $AX$, draw the lower arc from $X$ to $Y$.",
              r"With centre $B$ and the same radius, draw the upper arc from $X$ to $Y$. The two arcs make the eye.",
          ],
          answer=r"The arc with centre $A$ is the lower arc and the arc with centre $B$ is the upper arc. Together they make an eye that is symmetrical about $XY$."),
        Q(label="Eyes: join A and B in Fig. 6.1", cov="6.1.join_ab",
          q=[r"In Fig. 6.1, join $A$ and $B$ with a line. Where does $AB$ intersect $XY$, and what is the angle formed between them?"],
          a=[OBSERVE], qfig="arcs_a_b"),
        Q(label="Perpendicular bisector: is it always so", cov="6.1.always_bisector",
          q=[r"Will the line joining the two points at which the arcs meet, above and below $XY$, always be the perpendicular bisector of $XY$, i.e., when $XY$ is of any length, and the arcs are drawn using a radius of any length?"],
          a=[CONGRUENCE] + PROOF, afig="kite_sss"),
        Q(label="Perpendicular bisector: which two triangles", cov="6.1.which_triangles",
          q=[r"Let $O$ be the point of intersection between $AB$ and $XY$.",
             r"Which two triangles should be congruent for $AB$ to be the perpendicular bisector of $XY$ (that is, $O$ is the midpoint of $XY$ and $AB$ is perpendicular to $XY$)?"],
          a=[TWO_TRIANGLES], qfig="kite_plain", afig="kite_halves"),
        Q(label="Eyes: how to get different shapes", cov="6.1.eye_shapes",
          q=[r"We can have eyes of different shapes.", r"How do we get these different shapes? Try!"],
          a=[CHOOSE_CD], qfig="eye_shapes", afig="points_c_d"),
        Q(label="Eyes: will C and D lie on AB", cov="6.1.c_d_on_ab",
          q=[r"One way is to choose two other points $C$ and $D$ such that $CX = CY = DX = DY$.",
             r"Will $C$ and $D$ lie on the perpendicular bisector $AB$?"],
          a=[CD_ON_AB]),
        W(old=("C8", "C9"), label="Perpendicular bisector: justify the statement", cov="6.1.equidistant",
          q=[r"Justify the following statement using the facts that we have established.",
             r"Any point that has the same distance from $X$ and $Y$ lies on the perpendicular bisector of $XY$."],
          steps=[
              r"Take any point $P$ with $PX = PY$. (If $P$ is on $XY$, it is the midpoint of $XY$, which is on $AB$.)",
              r"If $P$ is on the same side of $XY$ as $A$, pair $P$ with $B$; otherwise pair $P$ with $A$. Say we pair $P$ with $B$. Then $PX = PY$ and $BX = BY$.",
              r"In $\triangle PBX$ and $\triangle PBY$: $PX = PY$, $BX = BY$, and $PB$ is common. So $\triangle PBX \cong \triangle PBY$ by SSS, and $\angle XPB = \angle YPB$.",
              r"Let $PB$ meet $XY$ at $O$. In $\triangle POX$ and $\triangle POY$: $PX = PY$, $\angle XPO = \angle YPO$, and $PO$ is common. So $\triangle POX \cong \triangle POY$ by SAS.",
              r"So $OX = OY$ and $\angle POX = \angle POY = 90^\circ$. The line $PB$ is the perpendicular bisector of $XY$.",
              r"$XY$ has only one perpendicular bisector, the line $AB$. So $P$ lies on $AB$.",
          ],
          answer=r"The line through $P$ and $B$ is the perpendicular bisector of $XY$, and $XY$ has only one perpendicular bisector. So every point that has the same distance from $X$ and $Y$ lies on the perpendicular bisector of $XY$."),
    ],

    # ================================================================ Construction of Perpendicular Bisector
    "M1.S4.T4": [
        L("C10", [r"Construction of Perpendicular Bisector"] + PB_METHOD + [
            r"[[keep:C10.IMG2]]",
            r"Thus, the perpendicular bisector can be constructed using the simplest geometric tools - an unmarked ruler and a compass. We will use only these two tools for all the other geometric constructions in this chapter, unless there is a need for drawing lines of specific lengths in standard units.",
        ]),
        L("C11", [
            r"This method of constructing the perpendicular bisector is not only geometrically exact but also a practical way to construct it accurately.",
            r"This method to find the midpoint of a line segment is more accurate than measuring the length using a marked scale.",
        ]),
    ],
    "N1": [
        Q(label="Constructing the perpendicular bisector", cov="6.1.pb_method",
          q=[r"Given a line segment $XY$, how do we draw its perpendicular bisector using only an unmarked ruler and a compass?"],
          a=PB_METHOD, afig="pb_steps"),
    ],
    "M1.S5.T5": [
        W(old=("C12", "C13"), label="Figure it Out (Perpendicular Bisector), Q1", cov="6.1.FiO_pb1", figure_it_out=True,
          q=[r"When constructing the perpendicular bisector, is it necessary to have the same radius for the arcs above and below $XY$? Explore this through construction, and then justify your answer.",
             r"[Hint $1$: Any point that is of the same distance from $X$ and $Y$ lies on the perpendicular bisector.",
             r"Hint $2$: We can draw the whole line if any two of its points are known.]"],
          steps=[
              r"Construct: arcs of radius $r$ from $X$ and $Y$ above $XY$ meet at $A$, so $AX = AY$.",
              r"Arcs of a different radius $s$ from $X$ and $Y$ below $XY$ meet at $B$, so $BX = BY$.",
              r"$A$ is equally far from $X$ and $Y$, so $A$ lies on the perpendicular bisector. $B$ is equally far from $X$ and $Y$, so $B$ lies on it too.",
              r"Why: $\triangle ABX \cong \triangle ABY$ by SSS, with $AX = AY$, $BX = BY$ and $AB$ common, so $\angle XAO = \angle YAO$. Then $\triangle AOX \cong \triangle AOY$ by SAS, so $OX = OY$ and $\angle AOX = \angle AOY = 90^\circ$.",
              r"Two points fix a whole line, so $AB$ is the perpendicular bisector.",
          ],
          answer=r"No. The radius used above $XY$ may differ from the radius used below it. $A$ and $B$ are each equally far from $X$ and $Y$, so both lie on the perpendicular bisector, and two points fix the line."),
        W(old=("C14", "C15"), label="Figure it Out (Perpendicular Bisector), Q2", cov="6.1.FiO_pb2", figure_it_out=True,
          q=[r"Is it necessary to construct the pairs of arcs above and below $XY$? Instead, can we construct both the pairs of arcs on the same side of $XY$? Explore this through construction, and then justify your answer."],
          steps=[
              r"Construct: arcs of radius $r$ from $X$ and $Y$ above $XY$ meet at $A$.",
              r"Arcs of a larger radius $s$ from $X$ and $Y$, also above $XY$, meet at a second point $P$. The radii must be different, or the arcs meet again at $A$.",
              r"$AX = AY$ and $PX = PY$, so $A$ and $P$ are each equally far from $X$ and $Y$.",
              r"Why: $\triangle APX \cong \triangle APY$ by SSS, with $AX = AY$, $PX = PY$ and $AP$ common. So the line $AP$ makes equal angles with $AX$ and $AY$. If this line meets $XY$ at $O$, SAS gives $\triangle AOX \cong \triangle AOY$, so $OX = OY$ and the angles at $O$ are $90^\circ$.",
              r"So the line $AP$, extended to cross $XY$, is the perpendicular bisector.",
          ],
          answer=r"No, it is not necessary. Both pairs of arcs can be on the same side of $XY$ if the two radii are different. The line through the two meeting points, extended, is the perpendicular bisector."),
        W(old=("C16", "C17"), label="Figure it Out (Perpendicular Bisector), Q3", cov="6.1.FiO_pb3", figure_it_out=True,
          q=[r"While constructing one pair of intersecting arcs, is it necessary that we use the same radii for both of them? Explore this through construction, and then justify your answer."],
          steps=[
              r"Construct: an arc of radius $r$ from $X$ and an arc of a different radius $s$ from $Y$ meet at a point $P$.",
              r"Then $PX = r$ and $PY = s$, so $PX \neq PY$.",
              r"Every point on the perpendicular bisector is equally far from $X$ and $Y$: if $Q$ is on it and it meets $XY$ at $O$, then $\triangle QOX \cong \triangle QOY$ by SAS, with $OX = OY$, $\angle QOX = \angle QOY = 90^\circ$ and $QO$ common. So $QX = QY$.",
              r"$P$ is not equally far from $X$ and $Y$, so $P$ is not on the perpendicular bisector.",
              r"So a line through $P$ is not the perpendicular bisector.",
          ],
          answer=r"Yes. The two arcs of one pair must have the same radius. Otherwise their meeting point is not equally far from $X$ and $Y$, so it does not lie on the perpendicular bisector."),
        W(label="Figure it Out (Perpendicular Bisector), Q4", cov="6.1.FiO_pb4", figure_it_out=True,
          q=[r"Recreate this design using only a ruler and compass -",
             r"After completing the above design, you can use a colour pencil with a ruler or compass to trace its boundary. This will make the design stand out from the supporting lines and arcs."],
          qfig="four_petals",
          steps=[
              r"Draw a line and mark a point $O$ on it. Construct a second line through $O$ at $90^\circ$ to the first. These two are the supporting lines.",
              r"With centre $O$ and one radius, cut the four arms of these lines at $P$, $Q$, $R$ and $S$. These are the tips of the four petals.",
              r"For the petal on $OP$: with one radius, draw arcs from $O$ and from $P$ on both sides of $OP$. They meet at two points, one on each side.",
              r"With each of these two points as centre, and the same radius, draw an arc from $O$ to $P$. The two arcs make one petal, just like the eye.",
              r"Using the same radius, draw the petals on $OQ$, $OR$ and $OS$ in the same way.",
              r"Trace the boundary of the four petals with a colour pencil.",
          ],
          answer=r"Sample answer: Each petal is an ‘eye’ drawn on one of four equal segments that start at the same point $O$ and are at $90^\circ$ to one another.",
          afig="four_petals_support"),
    ],

    # ================================================================ Construction of a 90 degree angle
    "M1.S6.T6": [
        L("C18", [r"Construction of a $90^\circ$ Angle at a Given Point"] + EXTEND + RIGHT_ANGLE),
        L("C19", [S_RIGHT]),
    ],
    "M1.S7.T7": [
        Q(old=("C20", "C21"), label="Right angle at a point on a line", cov="6.1.right_angle",
          q=[r"Can we extend the method of constructing the perpendicular bisector to construct a $90^\circ$ angle at any point on a line? Draw a line and mark a point $O$ on it. Construct a $90^\circ$ angle at point $O$."],
          a=EXTEND + RIGHT_ANGLE),
        Q(label="Right angle: a segment with midpoint O", cov="6.1.segment_midpoint",
          q=[r"Draw a line and mark a point $O$ on it.", r"Find a segment of this line for which $O$ is the midpoint."],
          a=EXTEND),
    ],

    # ================================================================ Sulba-Sutras
    "N2": [
        L(None, [
            r"Construction Methods in Śulba-Sūtras",
            r"Ancient mathematicians from different civilizations, including India, knew exact procedures to construct perpendiculars and perpendicular bisectors.",
            r"In India, the earliest known texts containing these methods are the Śulba-Sūtras. These are geometric texts of Vedic period dealing with the construction of fire altars for rituals. The Śulba-Sūtras are part of one of the six Vedāṅgas (a term that literally means ‘limbs of the Vedas’). The Śulbas contain the methods that we developed earlier to construct a perpendicular and the perpendicular bisector. All the construction methods in the Śulba-Sūtras make use of a different kind of compass from what you would have used - a rope. A rope can be used to draw circles or arcs. It can also be stretched to form a straight line.",
        ], name="Construction methods in the Śulba-Sūtras"),
        L(None, [
            r"In addition, the Śulba-Sūtras also contain other methods to construct perpendicular lines. Here is an interesting construction of the perpendicular bisector using a rope (Kātyāyana-Śulbasūtra $1.2$).",
            r"Let $XY$ be the given line segment, drawn on the ground, for which we need to construct a perpendicular bisector. Fix a small pole or peg vertically into the ground at each point $X$ and $Y$.",
            r"Take a sufficiently long rope. Make two loops at its ends. Without taking into account the parts of the rope that has gone into the loops, fold the rope into half to find and mark its midpoint.",
            r"Fasten the two loops at the ends of the rope to the poles at $X$ and $Y$.",
            r"Pull the midpoint of the rope above $XY$, as shown in the figure, such that the two parts of the rope on either side are fully stretched. Mark this position of the midpoint as $A$.",
            r"Now similarly pull the midpoint of the rope below $XY$, as shown in the figure, such that the two parts of the rope on either side are fully stretched. Mark this position of the midpoint as $B$.",
            r"[[fig:rope_bisector]]",
            r"$AB$ is the required perpendicular bisector.",
        ], name="The perpendicular bisector with a rope"),
    ],
    "N3": [
        W(label="Figure it Out (Rope Constructions), Q1", cov="6.1.FiO_rope1", figure_it_out=True,
          q=[r"Justify why $AB$ in Fig. 6.4 is the perpendicular bisector."],
          qfig="rope_bisector",
          steps=[
              r"The mark is at the midpoint of the rope, so the two halves of the rope are equal in length.",
              r"When the midpoint is pulled above $XY$ with both halves fully stretched, one half joins $A$ to $X$ and the other joins $A$ to $Y$. So $AX = AY$, each equal to half the rope.",
              r"In the same way, when it is pulled below $XY$, $BX = BY$, each equal to half the rope. So $AX = AY = BX = BY$.",
              r"In $\triangle ABX$ and $\triangle ABY$: $AX = AY$, $BX = BY$, and $AB$ is common. So $\triangle ABX \cong \triangle ABY$ by SSS, and $\angle XAB = \angle YAB$.",
              r"Let $AB$ meet $XY$ at $O$. In $\triangle AOX$ and $\triangle AOY$: $AX = AY$, $\angle XAO = \angle YAO$, and $AO$ is common. So $\triangle AOX \cong \triangle AOY$ by SAS.",
              r"So $OX = OY$ and $\angle AOX = \angle AOY = 90^\circ$.",
          ],
          answer=r"$A$ and $B$ are each at the same distance from $X$ and $Y$, so $AB$ cuts $XY$ into two equal parts at $90^\circ$. $AB$ is the perpendicular bisector of $XY$."),
        W(label="Figure it Out (Rope Constructions), Q2", cov="6.1.FiO_rope2", figure_it_out=True,
          q=[r"Can you think of different methods to construct a $90^\circ$ angle at a given point on a line using a rope?"],
          steps=[
              r"Method $1$: Let $O$ be the given point on the line. Using a length of rope from $O$, fix pegs at $X$ and $Y$ on the line, on both sides of $O$, so that $OX = OY$.",
              r"Take a longer rope with loops at its ends, mark its midpoint, and fasten the loops to the pegs at $X$ and $Y$.",
              r"Pull the midpoint to one side until both halves are stretched, and mark it as $A$. Since $AX = AY$ and $OX = OY$, the line $OA$ is at $90^\circ$ to the given line.",
              r"Method $2$: Mark a rope into $12$ equal parts and make it into a closed loop. Stretch it into a triangle with sides of $3$, $4$ and $5$ parts.",
              r"Place the corner between the sides of $3$ parts and $4$ parts at $O$, with one of these two sides along the line. The other side is at $90^\circ$ to the line, because $3^2 + 4^2 = 5^2$.",
          ],
          answer=r"Sample answer: Mark $X$ and $Y$ at equal distances from $O$ and pull the midpoint of a rope tied at $X$ and $Y$; or stretch a rope into a triangle with sides of $3$, $4$ and $5$ equal parts."),
    ],

    # ================================================================ Angle Bisection
    "M2.S8.T8": [
        L("C23", [
            r"Angle Bisection for a Design",
            SUPPORT_8,
            r"[[keep:C23.IMG2]]",
            ANGLE_45,
            HOW_45,
        ]),
        L("C22", [
            r"We will now develop a general method to bisect any angle. Consider an angle $\angle XOY$.",
            BISECT_TRI,
            r"[[keep:C22.IMG2]]",
        ] + BISECT_STEPS + [
            r"So, a $45^\circ$ angle can be constructed by first constructing a $90^\circ$ angle and then bisecting it.",
        ]),
        L("C24", [S_BISECTION, S_ANGLE]),
    ],
    "N4": [
        Q(label="Angle bisection: construct the eight-petal figure", cov="6.1.design_how",
          q=[r"How do we construct this figure?"],
          a=[SUPPORT_8], qfig="eight_petals", afig="eight_petals_support"),
        Q(label="Angle bisection: angle between adjacent lines", cov="6.1.design_angle",
          q=[r"The supporting lines for this figure will look like this.",
             r"What is the angle between two adjacent lines?"],
          a=[ANGLE_45], qfig="eight_petals_support"),
        Q(label="Angle bisection: how to construct 45 degrees", cov="6.1.angle_45",
          q=[r"How do we construct a $45^\circ$ angle using only a ruler and a compass?"],
          a=[HOW_45]),
        Q(label="Angle bisection: constructing the congruent triangles", cov="6.1.bisect_triangles",
          q=[BISECT_TRI, r"How do we construct these congruent triangles, given the angle?"],
          a=BISECT_STEPS, qfig="bisect_triangles"),
    ],
    "M2.S9.T9": [
        W(old=("C25", "C26"), label="Figure it Out (Angle Bisection), Q1", cov="6.1.FiO_ab1", figure_it_out=True,
          q=[r"Construct at least $4$ different angles. Draw their bisectors."],
          steps=[
              r"Draw four angles of clearly different sizes, for example a small acute angle, a right angle, a large acute angle and an obtuse angle.",
              r"For each angle with vertex $O$: with centre $O$, draw an arc that cuts the arms at $A$ and $B$, so $OA = OB$.",
              r"With one radius, draw arcs from $A$ and from $B$ that meet at $C$ inside the angle.",
              r"Join $OC$. It is the bisector, because $\triangle OAC \cong \triangle OBC$ by SSS.",
              r"Check: fold the paper along $OC$. The two arms land on each other.",
          ],
          answer=r"Sample answer: For each of the four angles the bisector is $OC$, where $OA = OB$ and $AC = BC$, so the two halves are equal."),
        W(label="Figure it Out (Angle Bisection), Q2", cov="6.1.FiO_ab2", figure_it_out=True,
          q=[r"Construct the $8$-petalled figure shown in Fig. 6.5."],
          qfig="eight_petals",
          steps=[
              r"Draw a line, mark a point $O$ on it, and construct a second line through $O$ at $90^\circ$ to it.",
              r"Bisect two neighbouring right angles at $O$ and extend both bisectors through $O$. Now eight arms leave $O$, with $45^\circ$ between neighbours.",
              r"With centre $O$ and one radius, cut all eight arms. These eight points are the tips of the petals.",
              r"For one arm, with tip $P$, find two points on the two sides of $OP$ that are each at the same distance $r$ from $O$ and from $P$. Take $r$ about one and a half times $OP$, so that neighbouring petals do not overlap.",
              r"With these two points as centres and radius $r$, draw two arcs from $O$ to $P$. They make one petal.",
              r"Use the same radius $r$ to draw the other seven petals.",
          ],
          answer=r"Sample answer: Draw eight supporting lines from $O$ at $45^\circ$ to one another, mark equal lengths on them, and draw an ‘eye’ shaped petal on each."),
        W(old=("C27", "C28"), label="Figure it Out (Angle Bisection), Q3", cov="6.1.FiO_ab3", figure_it_out=True,
          q=[r"In Step $2$ of angle bisection, if arcs of equal radius are drawn on the other side, as shown in the figure, will the line $OC$ still be an angle bisector? Explore this through construction, and then justify your answer."],
          steps=[
              r"Mark $A$ and $B$ on the arms with $OA = OB$.",
              r"With a radius larger than $OA$, draw equal arcs from $A$ and $B$ on the far side of $O$. They meet at $C$, with $AC = BC$.",
              r"In $\triangle OAC$ and $\triangle OBC$: $OA = OB$, $AC = BC$, and $OC$ is common.",
              r"So $\triangle OAC \cong \triangle OBC$ by SSS, and $\angle AOC = \angle BOC$.",
              r"Extend $CO$ beyond $O$ to a point $D$ inside $\angle AOB$. $\angle AOD$ and $\angle AOC$ make a straight angle, and so do $\angle BOD$ and $\angle BOC$.",
              r"So $\angle AOD = 180^\circ - \angle AOC$ and $\angle BOD = 180^\circ - \angle BOC$. These are equal.",
          ],
          answer=r"Yes. The line $OC$, extended beyond $O$, still bisects $\angle AOB$."),
        W(old=("C29", "C30"), label="Figure it Out (Angle Bisection), Q4", cov="6.1.FiO_ab4", figure_it_out=True,
          q=[r"What are the other angles that can be constructed using angle bisection? Can you construct $65.5^\circ$ angle?"],
          steps=[
              r"From $180^\circ$ by halving we get $90^\circ$. From $90^\circ$ by halving we get $45^\circ$, $22.5^\circ$, $11.25^\circ$ and so on.",
              r"Sums of these also work, for example $90^\circ + 45^\circ = 135^\circ$ and $45^\circ + 22.5^\circ = 67.5^\circ$.",
              r"Every angle made this way, doubled enough times, becomes a whole multiple of $45^\circ$.",
              r"$65.5^\circ$ doubled is $131^\circ$, and further doubling gives $262^\circ$, $524^\circ$ and so on. These are $131$ times a power of $2$, which is never a multiple of $45$.",
              r"So $65.5^\circ$ cannot be constructed by bisection.",
              r"Later we construct a $60^\circ$ angle, and halving it gives $30^\circ$ and $15^\circ$. Even with these, $65.5^\circ$ cannot be made, because $131$ times a power of $2$ is never a multiple of $15$ either.",
          ],
          answer=r"Angles such as $90^\circ$, $45^\circ$, $22.5^\circ$, $135^\circ$ and $67.5^\circ$ can be constructed. No, a $65.5^\circ$ angle cannot be constructed using angle bisection."),
        W(label="Figure it Out (Angle Bisection), Q5", cov="6.1.FiO_ab5", figure_it_out=True,
          q=[r"Come up with a method to construct the angle bisector using a rope."],
          steps=[
              r"Let the angle have its vertex at $O$. Fix a peg at $O$ and, with the same length of rope from $O$, mark a point $A$ on one arm and a point $B$ on the other. So $OA = OB$. Fix pegs at $A$ and $B$.",
              r"Take a rope that is longer than $AB$, with loops at its ends, and fold it in half to mark its midpoint.",
              r"Fasten the loops to the pegs at $A$ and $B$. Pull the midpoint away from $O$, inside the angle, until both halves are stretched. Mark this point $C$. So $AC = BC$.",
              r"Stretch the rope from $O$ through $C$ to draw the line $OC$.",
              r"$OA = OB$, $AC = BC$ and $OC$ is common, so $\triangle OAC \cong \triangle OBC$ by SSS.",
          ],
          answer=r"Sample answer: Mark $OA = OB$ with the rope, then pull the midpoint of a rope tied at $A$ and $B$ to get $C$. The line $OC$ bisects the angle."),
        W(old=("C31", "C32"), label="Figure it Out (Angle Bisection), Q6", cov="6.1.FiO_ab6", figure_it_out=True,
          q=[r"Construct the following figure.",
             r"How do we construct the petals so that they are of the maximum possible size within a given square?"],
          steps=[
              r"Construct a square: draw a side, construct right angles at both its ends, cut off equal sides with the compass, and join the fourth side.",
              r"Find the midpoint of each side by constructing its perpendicular bisector.",
              r"The two bisectors through opposite midpoints cross at the centre of the square.",
              r"With the midpoint of one side as centre and half the side as radius, draw a semicircle inside the square. It passes through the two corners at the ends of that side and through the centre.",
              r"Do the same from the other three midpoints. Each petal is where two semicircles overlap, from the centre to a corner.",
              r"Here each arc just touches a side of the square at the corner. A fatter petal would go outside the square, so these petals are as large as they can be.",
          ],
          answer=r"From the midpoint of each side draw a semicircle of radius half the side inside the square. The four petals run from the centre to the corners and are the largest possible."),
    ],

    # ================================================================ Repeating units, copying an angle
    "M2.S10.T10": [
        L("C33", [
            r"Repeating Units and Repeating Angles",
            r"[[fig:five_sectors]]",
            r"In this figure, there is a single unit repeating itself. To construct this figure, we need to make exact copies of this unit in two different orientations.",
            r"[[fig:two_units]]",
            r"In order to make exact copies, all the units must have the same arm lengths and the same angle between the arms. We can ensure equal arm lengths using a compass, but how do we ensure equal angles?",
            r"Let us develop a method to create an exact copy of a given angle.",
            COPY_INTRO,
            COPY_HEAD,
            r"[[fig:copy_steps]]",
        ] + COPY_STEPS + [COPY_END]),
        L("C34", [S_ANGLE]),
    ],
    "M2.S11.T11": [
        W(label="Repeating units: construct Fig. 6.6", cov="6.1.repeating_unit",
          q=[r"Construct the following figure."],
          qfig="five_sectors",
          steps=[
              r"Choose an arm length $r$ and draw one unit: two arms of length $r$ from a point $P$, and the arc with centre $P$ and radius $r$ joining their ends $Q$ and $R$.",
              r"The next unit is turned the other way. It has its centre at $R$ and shares the arm $RP$.",
              r"Copy the angle $\angle QPR$ at $R$, with $RP$ as one arm. Mark $S$ on the new arm with $RS = r$, and draw the arc with centre $R$ from $P$ to $S$.",
              r"The third unit has its centre at $S$ and shares the arm $SR$. Copy the same angle at $S$, mark the end of the new arm at distance $r$, and draw the arc.",
              r"Draw the fourth and fifth units in the same way, then shade the first, third and fifth units.",
          ],
          answer=r"Sample answer: Draw one unit, then keep copying its angle with the same arm length, turning the unit upside down each time."),
        Q(old=("C35", "C36"), label="Copy an angle with a ruler and compass", cov="6.1.copy_steps",
          q=[r"Draw an angle. Create a copy of this angle using only a ruler and compass."],
          a=[COPY_INTRO, COPY_HEAD] + COPY_STEPS + [COPY_END], afig="copy_steps"),
    ],
    "M2.S12.T12": [
        W(old=("C37", "C38"), label="Figure it Out (Copying an Angle), Q1", cov="6.1.FiO_ca1", figure_it_out=True,
          q=[r"Construct at least $4$ different angles in different orientations without taking any measurement. Make a copy of all these angles."],
          qfig="four_angles",
          steps=[
              r"Draw four angles with the ruler only, each facing a different direction on the page.",
              r"For each angle with vertex $A$: draw an arc from $A$, cutting the arms at $B$ and $C$.",
              r"Draw a new ray from a point $X$, and with the same radius draw an arc from $X$ cutting it at $Z$.",
              r"Open the compass to the length $BC$, and from $Z$ cut the arc at $Y$. Join $XY$.",
              r"Each copy is equal because $\triangle ABC \cong \triangle XYZ$ by SSS. Check by laying tracing paper over both.",
          ],
          answer=r"Sample answer: For each angle, equal arcs from $A$ and $X$ and the length $BC$ moved to $ZY$ give $\triangle ABC \cong \triangle XYZ$, so every copy equals its angle."),
        W(label="Figure it Out (Copying an Angle), Q2", cov="6.1.FiO_ca2", figure_it_out=True,
          q=[r"Construct the Fig. 6.6."],
          qfig="five_sectors",
          steps=[
              r"Draw an angle with vertex $P$. With centre $P$ and a radius $r$, draw an arc that cuts its arms at $Q$ and $R$. This is the first unit.",
              r"At $R$, copy this angle with $RP$ as one arm, on the side away from $Q$. With centre $R$ and radius $r$, draw the arc from $P$ to the point $S$ on the new arm.",
              r"At $S$, copy the angle again with $SR$ as one arm, and draw the arc of radius $r$ from $R$ to the point $T$ on the new arm.",
              r"Repeat at $T$ and then once more, to get five units that point down and up in turn.",
              r"Shade the three units whose arcs are on top.",
          ],
          answer=r"Sample answer: The figure is five copies of one unit with the same arm length and the same angle, placed side by side and turned upside down alternately."),
    ],

    # ================================================================ Parallel lines
    "M2.S13.T13": [
        L("C39", [
            PROCEDURE_USE,
            r"Construction of a Line Parallel to the Given Line",
            RECALL_PARALLEL,
        ] + PARALLEL_A + PARALLEL_B[:3] + [r"[[keep:C39.IMG2]]"] + PARALLEL_B[3:]),
        L("C40", [PROCEDURE_USE]),
    ],
    "N5": [
        Q(label="Parallel line with a ruler and compass", cov="6.1.parallel_method",
          q=[RECALL_PARALLEL, r"How do we implement this idea using a ruler and a compass?"],
          a=PARALLEL_A + PARALLEL_B, afig=["parallel_idea", "parallel_steps"]),
    ],
    "M2.S14.T14": [
        W(old=("C41", "C42"), label="Figure it Out (Parallel Lines), Q1", cov="6.1.FiO_pl1", figure_it_out=True,
          q=[r"Construct $4$ pairs of parallel lines in different orientations."],
          steps=[
              r"Draw four lines $m$ in different directions: across, up and down, and two slanting ways.",
              r"For each, mark a point $B$ off the line and draw a line $l$ through $B$ cutting $m$ at $A$.",
              r"Draw arcs of equal radius from $A$ and from $B$. The arc from $A$ cuts $m$ at $C$ and $l$ at $D$. The arc from $B$ cuts $l$ at $F$, on the side of $B$ away from $A$.",
              r"With centre $F$ and radius $CD$, cut the arc from $B$ at $E$, on the same side of $l$ as $C$.",
              r"Draw the line $n$ through $B$ and $E$. $\triangle ACD \cong \triangle BEF$ by SSS, so the corresponding angles are equal and $n \parallel m$.",
          ],
          answer=r"Sample answer: Four pairs $m$ and $n$, each made by copying the corresponding angle at $A$ to $B$, so that $n \parallel m$ every time."),
        W(label="Figure it Out (Parallel Lines), Q2", cov="6.1.FiO_pl2", figure_it_out=True,
          q=[r"Construct the following figure."],
          qfig="eight_star",
          steps=[
              r"Draw two lines at $90^\circ$ to each other through a point $O$, and bisect the right angles. Eight arms leave $O$, with $45^\circ$ between neighbours.",
              r"With centre $O$ and one radius, cut the eight arms. Going round clockwise from the top, name the points $A$, $B$, $C$, $D$, $E$, $F$, $G$ and $H$.",
              r"Through $A$ draw a line parallel to $OB$, and through $B$ draw a line parallel to $OA$. Name the point where they meet $T$. All four sides of $OATB$ are equal.",
              r"Do the same with each next pair: $B$ and $C$ give $U$, $C$ and $D$ give $V$, $D$ and $E$ give $W$, $E$ and $F$ give $X$, $F$ and $G$ give $Y$, $G$ and $H$ give $Z$, and $H$ and $A$ give $S$.",
              r"Join $O$ to $S$, $T$, $U$, $V$, $W$, $X$, $Y$ and $Z$.",
              r"Shade $\triangle OAT$, $\triangle OBU$, $\triangle OCV$, $\triangle ODW$, $\triangle OEX$, $\triangle OFY$, $\triangle OGZ$ and $\triangle OHS$.",
          ],
          answer=r"Sample answer: The star is made of eight identical rhombuses round $O$, each with a $45^\circ$ angle at $O$, drawn using parallel lines and then half shaded.",
          afig="eight_star_support"),
    ],

    # ================================================================ Arch designs
    "N6": [
        L(None, [
            r"Arch Designs",
            r"Trefoil Arch",
            r"Have you seen this kind of beautiful arch?",
            r"[[fig:trefoil_buildings]]",
            ARCH_FIRST,
        ], name="The trefoil arch"),
        L(None, [
            ARCH_SUPPORT[0],
            r"[[fig:trefoil_labelled]]",
            ARCH_SUPPORT[1],
            ARCH_SUPPORT[2],
            ARCH_SUPPORT[3],
            r"[[fig:trefoil_support]]",
        ], name="Support lines for the trefoil arch"),
    ],
    "N7": [
        Q(label="Trefoil arch: how they were made", cov="6.1.arch_made",
          q=[r"Have you seen this kind of beautiful arch?", r"How did they make these arches?"],
          a=[ARCH_FIRST], qfig="trefoil_buildings"),
        Q(label="Trefoil arch: construct the shape", cov="6.1.arch_shape",
          q=[r"Construct this arch shape on a piece of paper."],
          a=ARCH_SUPPORT, qfig="trefoil_labelled", afig="trefoil_support"),
        W(label="Trefoil arch: draw it on the support lines", cov="6.1.arch_use_support",
          q=[r"Use these support lines to construct an arch. If required, adjust the radii of the arcs to make the arch look more aesthetically pleasing."],
          qfig="trefoil_support",
          steps=[
              r"Draw $AD$, construct equal angles at $A$ and $D$, mark $B$ and $C$ with $AB = DC$, and join $BC$.",
              r"Construct the perpendicular bisector of $BC$ to find its midpoint $M$. With centre $M$ and radius $MB$, draw a semicircle above $BC$.",
              r"Construct the perpendicular bisector of $AB$. Take a point on it, on the inner side of $AB$, as centre and draw the arc from $A$ to $B$ so that it bulges outwards.",
              r"With the same radius, draw the matching arc from $C$ to $D$.",
              r"To change the look, move the two centres along the perpendicular bisectors. A centre farther from the segment gives a flatter arc, and a nearer one gives a rounder arc.",
          ],
          answer=r"Sample answer: A semicircle on $BC$ with two equal smaller arcs on $AB$ and $CD$ gives a symmetrical trefoil arch.",
          afig="trefoil_finished"),
    ],
    "N8": [
        L(None, [
            r"A Pointed Arch",
            r"Some arches look like this.",
            r"[[fig:pointed_buildings]]",
        ] + POINTED + [r"[[fig:pointed_support_lines]]"], name="A pointed arch"),
    ],
    "N9": [
        Q(label="Pointed arch: how to construct the shape", cov="6.1.pointed_shape",
          q=[r"Some arches look like this.", r"How do we construct this shape?"],
          a=POINTED, qfig="pointed_shape", afig="pointed_support_lines"),
        W(label="Pointed arch: using the midpoints", cov="6.1.pointed_midpoints",
          q=[r"The supporting lines are just two line segments of equal length.",
             r"If their midpoints are marked, will you be able to construct a pointed arch?"],
          qfig="pointed_support_lines",
          steps=[
              r"Let the two supporting segments meet at the top point $P$ and end at $L$ on the left and $R$ on the right. Let $M$ and $N$ be their midpoints.",
              r"On $LM$, construct the perpendicular bisector. Take a centre on it below the segment, inside the arch, and draw the arc from $L$ to $M$ so that it bulges outwards.",
              r"On $MP$, construct the perpendicular bisector. With the same radius, take a centre on it above the segment, outside the arch, and draw the arc from $M$ to $P$ so that it bends inwards.",
              r"The two arcs join smoothly at $M$ and look like a wave.",
              r"Draw the mirror image on $PN$ and $NR$ with the same radius.",
          ],
          answer=r"Yes. On each half of each supporting line draw an arc of the same radius, bulging outwards on the lower half and inwards on the upper half.",
          afig="pointed_finished"),
    ],
    "N10": [
        W(label="Figure it Out (Arch Designs), Q1", cov="6.1.FiO_arch1", figure_it_out=True,
          q=[r"Use support lines in Fig. 6.11 to construct a pointed arch. Make different arches, by changing the radius of the arcs."],
          qfig="pointed_support_lines",
          steps=[
              r"Draw two segments of equal length that meet at the top point $P$, with lower ends $L$ and $R$.",
              r"Bisect each segment to find its midpoint, $M$ on $PL$ and $N$ on $PR$.",
              r"Choose a radius $r$ that is more than half of $LM$. On each of $LM$, $MP$, $PN$ and $NR$, find the centre of an arc of radius $r$ through both ends.",
              r"Take the centres inside the arch for $LM$ and $NR$, and outside it for $MP$ and $PN$. Draw the four arcs.",
              r"Repeat with another radius. A radius only a little more than half of $LM$ gives very curved arcs. A large radius gives flat arcs that stay close to the supporting lines.",
          ],
          answer=r"Sample answer: A small radius gives a deeply curved, wavy pointed arch, and a large radius gives a gentle one that is almost straight-sided."),
        W(label="Figure it Out (Arch Designs), Q2", cov="6.1.FiO_arch2", figure_it_out=True,
          q=[r"Make your own arch designs."],
          steps=[
              r"Draw a segment $AB$. This is the width of the arch.",
              r"With centre $A$ and radius $AB$, draw an arc above the segment, starting at $B$.",
              r"With centre $B$ and the same radius, draw an arc starting at $A$. Let the two arcs meet at $C$ and stop them there.",
              r"At $A$ and $B$ construct right angles below $AB$ and draw two equal upright sides.",
              r"Rub out $AB$. What is left is a pointed arch standing on two upright sides.",
          ],
          answer=r"Sample answer: A pointed arch made of two arcs of radius $AB$ with centres $A$ and $B$, standing on two upright sides."),
    ],
}
