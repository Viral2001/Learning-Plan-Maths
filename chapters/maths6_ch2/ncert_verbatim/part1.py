# Module M1: Points, Lines, Rays and Angles (chapter opening to Figure it Out 2.5).
import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout"); from engine import L, Q, W

CONTENT = {
    # ================================================================ opening
    "M1.S1.T1": [
        L("C1", [
            r"In this chapter, we will explore some of the most basic ideas of geometry including points, lines, rays, line segments and angles. These ideas form the building blocks of 'plane geometry', and will help us in understanding more advanced topics in geometry such as the construction and analysis of different shapes.",
        ]),
    ],

    # ================================================================ 2.1, 2.2
    "M1.S2.T2": [
        L("C2", [
            r"2.1 Point",
            r"Mark a dot on the paper with a sharp tip of a pencil. The sharper the tip, the thinner will be the dot. This tiny dot will give you an idea of a point. A point determines a precise location, but it has no length, breadth or height. Some models for a point are given below.",
            r"[[fig:point_models]]",
            r"If you mark three points on a piece of paper, you may be required to distinguish these three points. For this purpose, each of the three points may be denoted by a single capital letter such as $Z$, $P$ and $T$. These points are read as 'Point $Z$', 'Point $P$' and 'Point $T$'. Of course, the dots represent precise locations and must be imagined to be invisibly thin.",
            r"2.2 Line Segment",
            r"Fold a piece of paper and unfold it. Do you see a crease? This gives the idea of a line segment. It has two end points, $A$ and $B$.",
        ]),
        L("C3", [
            r"Mark any two points $A$ and $B$ on a sheet of paper. Try to connect $A$ to $B$ by various routes (Fig. 2.1).",
            r"What is the shortest route from $A$ to $B$? This shortest path from Point $A$ to Point $B$ (including $A$ and $B$) as shown here is called the line segment from $A$ to $B$. It is denoted by either $\overline{AB}$ or $\overline{BA}$. The points $A$ and $B$ are called the end points of the line segment $\overline{AB}$.",
        ]),
        L("C4", [
            r"A point determines a location. It is denoted by a capital letter.",
            r"A line segment corresponds to the shortest distance between two points. The line segment joining points $S$ and $T$ is denoted by $\overline{ST}$.",
        ]),
    ],

    # ================================================================ 2.3, 2.4
    "M1.S3.T3": [
        L("C5", [
            r"2.3 Line",
            r"Imagine that the line segment from $A$ to $B$ (i.e., $\overline{AB}$) is extended beyond $A$ in one direction and beyond $B$ in the other direction without any end (see Fig. 2.2). This is a model for a line. Do you think you can draw a complete picture of a line? No.",
            r"[[keep:C5.IMG2]]",
            r"A line through two points $A$ and $B$ is written as $\overleftrightarrow{AB}$. It extends forever in both directions. Sometimes a line is denoted by a letter like $l$ or $m$.",
            r"Observe that any two points determine a unique line that passes through both of them.",
        ]),
        L("C6", [
            r"2.4 Ray",
            r"A ray is a portion of a line that starts at one point (called the starting point or initial point of the ray) and goes on endlessly in a direction. The following are some models for a ray:",
            r"[[fig:ray_models]]",
            r"Look at the diagram (Fig. 2.3) of a ray. Two points are marked on it. One is the starting point $A$ and the other is a point $P$ on the path of the ray. We then denote the ray by $\overrightarrow{AP}$.",
            r"[[fig:ray_ap]]",
        ]),
        L("C7", [
            r"A line is obtained when a line segment like $\overline{ST}$ is extended on both sides indefinitely; it is denoted by $\overleftrightarrow{ST}$ or sometimes by a single small letter like $m$.",
            r"A ray is a portion of a line starting at a point $D$ and going in one direction indefinitely. It is denoted by $\overrightarrow{DP}$ where $P$ is another point on the ray.",
        ]),
    ],

    "N1": [
        W(label="Line: why a complete picture cannot be drawn", cov="2.3.why",
          q=[r"Do you think you can draw a complete picture of a line? No. Why?"],
          steps=[
              r"A line is a line segment extended beyond both of its end points without any end.",
              r"So a line goes on forever in both directions.",
              r"A sheet of paper has edges, so only a part of the line fits on it. We show that it goes on by putting an arrowhead at each end.",
          ],
          answer=r"A complete picture of a line cannot be drawn because it extends forever in both directions."),
    ],

    # ================================================================ Figure it Out (2.4)
    "M1.S4.T4": [
        Q(old=("C8", "C9"), label="Figure it Out 2.4, Q1", cov="2.4.FiO.Q1", figure_it_out=True,
          q=[r"Rihan marked a point on a piece of paper. How many lines can he draw that pass through the point?",
             r"Sheetal marked two points on a piece of paper. How many different lines can she draw that pass through both of the points?",
             r"Can you help Rihan and Sheetal find their answers?"],
          a=[r"Rihan can draw many/uncountable number of lines through the given point.",
             r"Sheetal can draw only one line through the two given points."]),
        Q(old=("C10", "C11"), label="Figure it Out 2.4, Q2", cov="2.4.FiO.Q2", figure_it_out=True,
          q=[r"Name the line segments in Fig. 2.4. Which of the five marked points are on exactly one of the line segments? Which are on two of the line segments?"],
          a=[r"$\overline{LM}$, $\overline{MP}$, $\overline{PQ}$, $\overline{QR}$",
             r"Points $L$ and $R$ are exactly on one line segment. Points $M$, $P$ and $Q$ are on two line segments."]),
        Q(old=("C12", "C13"), label="Figure it Out 2.4, Q3", cov="2.4.FiO.Q3", figure_it_out=True,
          q=[r"Name the rays shown in Fig. 2.5. Is $T$ the starting point of each of these rays?"],
          a=[r"$\overrightarrow{TA}$, $\overrightarrow{TB}$, $\overrightarrow{TN}$ and $\overrightarrow{NB}$",
             r"No, $T$ is the starting point of $\overrightarrow{TB}$, $\overrightarrow{TN}$ and $\overrightarrow{TA}$ but not of $\overrightarrow{NB}$."]),
        W(old=("C14", "C15"), label="Figure it Out 2.4, Q4", cov="2.4.FiO.Q4", figure_it_out=True,
          q=[r"Draw a rough figure and write labels appropriately to illustrate each of the following:",
             r"a. $\overleftrightarrow{OP}$ and $\overleftrightarrow{OQ}$ meet at $O$.",
             r"b. $\overrightarrow{XY}$ and $\overleftrightarrow{PQ}$ intersect at point $M$.",
             r"c. Line $l$ contains points $E$ and $F$ but not point $D$.",
             r"d. Point $P$ lies on $AB$."],
          steps=[
              r"For (a), draw two lines, with arrowheads at both ends, that cross at one point. Name that point $O$, mark $P$ on one line and $Q$ on the other.",
              r"For (b), draw the ray that starts at $X$ and goes through $Y$, with one arrowhead beyond $Y$. Draw the line through $P$ and $Q$ so that it crosses the ray, and name the crossing point $M$.",
              r"For (c), draw a line, call it $l$, mark $E$ and $F$ on it, and mark $D$ away from the line.",
              r"For (d), draw $AB$ and mark the point $P$ on it, between $A$ and $B$.",
          ],
          answer=r"The four rough figures, (a) to (d), are as shown in the picture."),
        Q(old=("C16", "C17"), label="Figure it Out 2.4, Q5", cov="2.4.FiO.Q5", figure_it_out=True,
          q=[r"In Fig. 2.6, name:",
             r"a. Five points",
             r"b. A line",
             r"c. Four rays",
             r"d. Five line segments"],
          a=[r"a) $D$, $E$, $O$, $B$ and $C$",
             r"b) $\overleftrightarrow{DE}$ or $\overleftrightarrow{DO}$ or $\overleftrightarrow{DB}$ or $\overleftrightarrow{EO}$ or $\overleftrightarrow{EB}$ or $\overleftrightarrow{OB}$",
             r"c) $\overrightarrow{OC}$, $\overrightarrow{OB}$, $\overrightarrow{OE}$, $\overrightarrow{OD}$ (Try for other rays)",
             r"d) $\overline{DE}$, $\overline{DO}$, $\overline{DB}$, $\overline{EO}$, $\overline{EB}$ ($\overline{OB}$; $\overline{OC}$ are also possible)"]),
        Q(old=("C18", "C19"), label="Figure it Out 2.4, Q6", cov="2.4.FiO.Q6", figure_it_out=True,
          q=[r"Here is a ray $\overrightarrow{OA}$ (Fig. 2.7). It starts at $O$ and passes through the point $A$. It also passes through the point $B$.",
             r"a. Can you also name it as $\overrightarrow{OB}$? Why?",
             r"b. Can we write $\overrightarrow{OA}$ as $\overrightarrow{AO}$? Why or why not?"],
          a=[r"a) Yes, $O$ is the starting point and point $B$ lies on the rays that goes endlessly in the direction of $A$. $\overrightarrow{OA}$ is the extension of $\overrightarrow{OB}$.",
             r"b) No, $\overrightarrow{OA}$ is a ray with starting point $O$ whereas $\overrightarrow{AO}$ is a ray with starting point $A$."]),
    ],

    # ================================================================ 2.5
    "M1.S5.T5": [
        L("C20", [
            r"2.5 Angle",
            r"An angle is formed by two rays having a common starting point. Here is an angle formed by rays $\overrightarrow{BD}$ and $\overrightarrow{BE}$ where $B$ is the common starting point (Fig. 2.8).",
            r"[[fig:angle_dbe]]",
            r"The point $B$ is called the vertex of the angle, and the rays $\overrightarrow{BD}$ and $\overrightarrow{BE}$ are called the arms of the angle. How can we name this angle? We can simply use the vertex and say that it is the Angle $B$. To be clearer, we use a point on each of the arms together with the vertex to name the angle. In this case, we name the angle as Angle $DBE$ or Angle $EBD$. The word angle can be replaced by the symbol '$\angle$', i.e., $\angle DBE$ or $\angle EBD$. Note that in specifying the angle, the vertex is always written as the middle letter.",
            r"To indicate an angle, we use a small curve at the vertex (refer to Fig. 2.9).",
            r"Vidya has just opened her book. Let us observe her opening the cover of the book in different scenarios.",
            r"[[fig:vidya_cases]]",
        ]),
        L("C24", [
            r"Which angle is greater - the angle in Case $1$ or the angle in Case $2$?",
            r"[[keep:C24.IMG2]]",
            r"Just as we talk about the size of a line based on its length, we also talk about the size of an angle based on its amount of rotation.",
            r"So, the angle in Case $2$ is greater as in this case she needs to rotate the cover more. Similarly, the angle in Case $3$ is even larger than that of Case $2$, because there is even more rotation, and Cases $4$, $5$, and $6$ are successively larger angles with more and more rotation.",
            r"The size of an angle is the amount of rotation or turn that is needed about the vertex to move the first ray to the second ray.",
            r"[[fig:turn_of_ray]]",
            r"Let's look at some other examples where angles arise in real life by rotation or turn:",
            r"In a compass or divider, we turn the arms to form an angle. The vertex is the point where the two arms are joined.",
            r"A pair of scissors has two blades. When we open them (or 'turn them') to cut something, the blades form an angle.",
            r"Teacher's Note: Teacher needs to organise various activities with the students to recognise the size of an angle as a measure of rotation.",
        ]),
        L("C26", [
            r"An angle can be visualised as two rays starting from a common starting point. Two rays $\overrightarrow{OP}$ and $\overrightarrow{OM}$ form the angle $\angle POM$ (also called $\angle MOP$); here, $O$ is called the vertex of the angle, and the rays $\overrightarrow{OP}$ and $\overrightarrow{OM}$ are called the arms of the angle.",
        ]),
    ],

    "M1.S6.T6": [
        W(old=("C27", "C28"), label="Angles in the six cases of opening a book", cov="2.5.q1",
          q=[r"Vidya has just opened her book. Let us observe her opening the cover of the book in different scenarios.",
             r"Do you see angles being made in each of these cases? Can you mark their arms and vertex?"],
          steps=[
              r"In every case the cover has turned away from the rest of the book.",
              r"The cover is one arm of the angle and the page below it is the other arm.",
              r"The two arms meet where the cover is joined to the book. This point is the vertex.",
          ],
          answer=r"Yes, an angle is made in each of the six cases. The arms are the cover and the page below it, and the vertex is the point where they are joined."),
        W(old="C21", label="Angles in a compass or divider", cov="2.5.compass", qfig="compass",
          q=[r"In a compass or divider, we turn the arms to form an angle. The vertex is the point where the two arms are joined. Identify the arms and vertex of the angle."],
          steps=[
              r"The two legs of the compass turn apart to make the angle, so they are the arms.",
              r"The two legs are joined at the top, so that joint is the vertex.",
          ],
          answer=r"The arms are the two legs of the compass, and the vertex is the joint where they meet."),
        W(old="C22", label="Angles in a pair of scissors", cov="2.5.scissors", qfig="scissors",
          q=[r"A pair of scissors has two blades. When we open them (or 'turn them') to cut something, the blades form an angle. Identify the arms and the vertex of the angle."],
          steps=[
              r"The two blades turn apart to make the angle, so they are the arms.",
              r"The blades are joined at the screw, so the screw is the vertex.",
          ],
          answer=r"The arms are the two blades, and the vertex is the screw where they are joined."),
        W(old="C23", label="Angles in spectacles, a wallet and other objects", cov="2.5.objects", qfig="everyday_objects",
          q=[r"Look at the pictures of spectacles, wallet and other common objects. Identify the angles in them by marking out their arms and vertices."],
          steps=[
              r"In each object, find two straight parts that turn about one place. These are the arms, and the place where they are joined is the vertex.",
              r"Spectacles: the arms are a side arm and the front of the frame, and the vertex is the hinge between them.",
              r"Wallet: the arms are its two halves, and the vertex is on the fold.",
              r"Stapler: the arms are the top part and the base, and the vertex is the hinge at the back.",
              r"Geometry box: the arms are the lid and the box, and the vertex is on the hinge.",
              r"Cardboard box: the arms are the open flap and the top of the box, and the vertex is on the fold of the flap.",
          ],
          answer=r"Sample answer: Each object has an angle whose arms are its two turning parts and whose vertex is the point where those parts are joined."),
        W(old="C25", label="Angles formed by turning one arm", cov="2.5.turning", qfig="everyday_objects",
          q=[r"Do you see how these angles are formed by turning one arm with respect to the other?"],
          steps=[
              r"Keep one arm still, for example the base of the stapler.",
              r"Turn the other arm about the vertex. At first the two arms lie close together and the angle is small.",
              r"The more the arm turns, the larger the angle becomes.",
          ],
          answer=r"Yes. Each angle is formed when one arm turns about the vertex with respect to the other, and more turn gives a larger angle."),
    ],

    # ================================================================ Figure it Out (2.5)
    "M1.S7.T7": [
        Q(old=("C29", "C30"), label="Figure it Out 2.5, Q1", cov="2.5.FiO.Q1", figure_it_out=True,
          q=[r"Can you find the angles in the given pictures? Draw the rays forming any one of the angles and name the vertex of the angle."],
          a=[r"Yes, one of the angles is $\angle BDC$. It's vertex is $D$. One ray is $\overrightarrow{DC}$ and the other rays $\overrightarrow{DB}$.",
             r"Try for other pictures."]),
        W(old=("C31", "C32"), label="Figure it Out 2.5, Q2", cov="2.5.FiO.Q2", figure_it_out=True,
          q=[r"Draw and label an angle with arms $ST$ and $SR$."],
          steps=[
              r"Both arms have the letter $S$, so $S$ is the vertex. Mark the point $S$.",
              r"From $S$, draw one ray and mark the point $T$ on it.",
              r"From $S$, draw a second ray and mark the point $R$ on it.",
              r"Draw a small curve at $S$ between the two rays.",
          ],
          answer=r"The angle with arms $ST$ and $SR$ is $\angle RST$ (also called $\angle TSR$), and its vertex is $S$."),
        W(old=("C33", "C34"), label="Figure it Out 2.5, Q3", cov="2.5.FiO.Q3", figure_it_out=True,
          q=[r"Explain why $\angle APB$ cannot be labelled as $\angle P$."],
          steps=[
              r"Three rays start at $P$: $\overrightarrow{PA}$, $\overrightarrow{PB}$ and $\overrightarrow{PC}$.",
              r"So there are three angles with the vertex $P$: $\angle APB$, $\angle BPC$ and $\angle APC$.",
              r"The name $\angle P$ does not tell which of these three angles we mean.",
          ],
          answer=r"More than one angle has its vertex at $P$, so $\angle APB$ must be named with a point on each arm, with $P$ as the middle letter."),
        Q(old=("C35", "C36"), label="Figure it Out 2.5, Q4", cov="2.5.FiO.Q4", figure_it_out=True,
          q=[r"Name the angles marked in the given figure."],
          a=[r"$\angle RTQ$, $\angle RTP$"]),
        Q(old=("C37", "C38"), label="Figure it Out 2.5, Q5", cov="2.5.FiO.Q5", figure_it_out=True,
          q=[r"Mark any three points on your paper that are not on one line. Label them $A$, $B$, $C$. Draw all possible lines going through pairs of these points. How many lines do you get? Name them. How many angles can you name using $A$, $B$, $C$? Write them down, and mark each of them with a curve as in Fig. 2.9."],
          a=[r"We get three lines $\overleftrightarrow{AB}$, $\overleftrightarrow{BC}$, $\overleftrightarrow{CA}$.",
             r"Using $A$, $B$ & $C$ we can name three angles: $\angle ABC$ or $\angle CBA$, $\angle BCA$ or $\angle ACB$ & $\angle CAB$ or $\angle BAC$."]),
        Q(old=("C39", "C40"), label="Figure it Out 2.5, Q6", cov="2.5.FiO.Q6", figure_it_out=True,
          q=[r"Now mark any four points on your paper so that no three of them are on one line. Label them $A$, $B$, $C$, $D$. Draw all possible lines going through pairs of these points. How many lines do you get? Name them. How many angles can you name using $A$, $B$, $C$, $D$? Write them all down, and mark each of them with a curve as in Fig. 2.9."],
          a=[r"We get six lines $\overleftrightarrow{AB}$, $\overleftrightarrow{BC}$, $\overleftrightarrow{CD}$, $\overleftrightarrow{DA}$, $\overleftrightarrow{AC}$ & $\overleftrightarrow{BD}$.",
             r"Using $A$, $B$, $C$ & $D$ we can name the following angles $\angle BAC$, $\angle CAD$, $\angle BAD$, $\angle ADB$, $\angle BDC$, $\angle ADC$, $\angle DCA$, $\angle ACB$, $\angle DCB$, $\angle CBD$, $\angle DBA$ & $\angle CBA$"]),
    ],
}
