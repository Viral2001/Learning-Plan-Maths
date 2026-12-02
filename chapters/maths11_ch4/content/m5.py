# -*- coding: utf-8 -*-
from dsl import module, topic, qtopic, concept, q, video, tool15, diagram

# ------------------------------------------------------------------ diagrams
D_POINTS = diagram(
    title=r"Six complex numbers as points",
    description=r"The Argand plane with six labelled points: A for $2 + 4i$, B for $-2 + 3i$, C for $0 + 1i$, D for $2 + 0i$, E for $-5 - 2i$ and F for $1 - 2i$.",
    spec=r"Draw axes with arrowheads at both ends. Label the horizontal axis ends X' (left) and X (right) and the vertical axis ends Y' (bottom) and Y (top). Use equal unit lengths on both axes, with ticks at every integer, x from $-6$ to $4$ and y from $-4$ to $5$. Mark the origin O. Plot filled dots at A$(2, 4)$, B$(-2, 3)$, C$(0, 1)$, D$(2, 0)$, E$(-5, -2)$, F$(1, -2)$. Beside each dot write its letter, its ordered pair and its complex number. Axes and ticks in the axis colour, dots in the highlight colour.",
    alt=r"Argand plane showing six points for the numbers $2 + 4i$, $-2 + 3i$, $i$, $2$, $-5 - 2i$ and $1 - 2i$.",
    checks=[r"A is at $(2, 4)$ and B at $(-2, 3)$.", r"C lies on the vertical axis at height $1$.",
            r"D lies on the horizontal axis at $x = 2$.", r"E is at $(-5, -2)$ and F at $(1, -2)$.",
            r"One unit has the same length on both axes."],
    must_not_show=["any extra points", "grid lines darker than the axes"],
)

D_MODULUS = diagram(
    title=r"Modulus as distance from the origin",
    description=r"A point P$(x, y)$ in the first quadrant joined to the origin O$(0, 0)$. The segment OP is labelled $\sqrt{x^2 + y^2}$. A dashed perpendicular from P to the horizontal axis completes a right triangle with legs of lengths $x$ and $y$.",
    spec=r"Draw axes X'X and Y'Y with arrowheads and no numbers. Mark O and write $(0, 0)$ below it. Place P in the first quadrant, about four units right and three units up in drawing units, and label it P$(x, y)$. Draw the solid segment OP and write $\sqrt{x^2 + y^2}$ along it. Drop a dashed perpendicular from P to the horizontal axis, mark the right angle there, and label the horizontal leg $x$ and the vertical leg $y$.",
    alt=r"Right triangle showing that the distance of P$(x, y)$ from the origin is the square root of $x$ squared plus $y$ squared.",
    checks=[r"P is in the first quadrant.", r"The dashed segment is perpendicular to the horizontal axis.",
            r"The label $\sqrt{x^2 + y^2}$ sits on OP only."],
    must_not_show=["numeric coordinates for P", "any angle label"],
)

D_CONJUGATE = diagram(
    title=r"A number and its mirror image",
    description=r"Points P$(x, y)$ for $x + iy$ and Q$(x, -y)$ for $x - iy$, with segments OP, OQ and PQ. PQ crosses the real axis at right angles and the real axis cuts it in half.",
    spec=r"Draw axes X'X and Y'Y with arrowheads and mark O. Place P at drawing position $(3, 3)$ and Q at $(3, -3)$. Label them P$(x, y)$: $x + iy$ and Q$(x, -y)$: $x - iy$. Draw OP, OQ and PQ. Where PQ meets the horizontal axis, mark a right angle and put one equal-length tick on each half of PQ. Put one matching double tick on OP and OQ.",
    alt=r"The points for a complex number and its conjugate are mirror images in the horizontal axis.",
    checks=[r"P and Q have the same horizontal position.", r"Their heights are equal in size and opposite in sign.",
            r"OP and OQ have equal length."],
    must_not_show=["mirror line on the vertical axis", "numeric coordinates"],
)

# ------------------------------------------------------------------ videos
V501 = video(
    vid="C4-V501",
    title=r"The Argand plane: every complex number is a point",
    concept=r"Representing complex numbers as points; real and imaginary axes",
    pages="83 to 84",
    objective=r"Plot complex numbers and read them from points.",
    category="Graphical or geometrical visualisation",
    scenes=[
        ("0:00-0:50",
         r"A real number lives on a line. A complex number carries two real numbers. So where should it live?",
         r"A number line, then a second line rising at right angles through zero."),
        ("0:50-2:00",
         r"Give the number $x + iy$ the point with coordinates $x$ and $y$. Each number gets one point and each point one number.",
         r"$x + iy \leftrightarrow P(x, y)$ with a dot moving as $x$ and $y$ change."),
        ("2:00-3:20",
         r"Let us place six numbers. Two plus four $i$ goes two right and four up. Minus five minus two $i$ goes five left and two down.",
         r"Points $2 + 4i$, $-2 + 3i$, $i$, $2$, $-5 - 2i$, $1 - 2i$ appear one by one with their ordered pairs."),
        ("3:20-4:20",
         r"Numbers with imaginary part zero sit on the horizontal axis, the real axis. Numbers with real part zero sit on the vertical axis, the imaginary axis.",
         r"Horizontal axis labelled real axis, vertical axis labelled imaginary axis; dots slide along each."),
        ("4:20-5:00",
         r"The plane with a complex number at each of its points is called the complex plane or the Argand plane.",
         r"Title Argand plane over the finished picture."),
    ],
    equations=[r"$x + iy \leftrightarrow (x, y)$", r"Plot of six numbers", r"Real and imaginary axes"],
    examples=["none: concept only"],
    pauses=[
        ("1:50", r"Which point stands for $-3 + 2i$?", r"$(-3, 2)$"),
        ("3:20", r"Where do $4$ and $-4i$ lie?", r"On the real axis and on the imaginary axis."),
    ],
    takeaway=r"The number $x + iy$ is the point $(x, y)$.",
    minutes=5,
    post_check=[
        (r"Which complex number is the point $(0, -2)$?", r"$-2i$"),
        (r"On which axis does $-7 + 0i$ lie?", r"The real axis."),
    ],
    summary=r"Complex numbers are matched with points of a plane, six numbers are plotted and the real axis and imaginary axis are named.",
)

V502 = video(
    vid="C4-V502",
    title=r"Modulus as distance, conjugate as mirror image",
    concept=r"Geometrical meaning of modulus and conjugate",
    pages="84",
    objective=r"Interpret $|z|$ and $\overline{z}$ geometrically.",
    category="Graphical or geometrical visualisation",
    scenes=[
        ("0:00-1:20",
         r"Join the point $x + iy$ to the origin. Drop a perpendicular. The legs are as long as the sizes of $x$ and $y$, so by Pythagoras the distance is root $x$ squared plus $y$ squared. That is the modulus.",
         r"Right triangle with legs, then $OP = \sqrt{x^2 + y^2} = |x + iy|$."),
        ("1:20-2:30",
         r"So all numbers with modulus five are points at distance five from the origin. They form a circle.",
         r"A point moving round a circle of radius $5$; the number $3 + 4i$, then $-4 + 3i$, shown as it passes."),
        ("2:30-3:50",
         r"Now the conjugate $x - iy$. It has the same $x$ and the opposite $y$. So it is the mirror image of the point in the real axis.",
         r"$P(x, y)$ and $Q(x, -y)$ with a fold along the real axis."),
        ("3:50-4:40",
         r"The two distances from the origin are equal, which matches the fact that $z$ and its conjugate have the same modulus.",
         r"$OP = OQ$, then $|\overline{z}| = |z|$."),
        ("4:40-5:30",
         r"One caution. Two plus three $i$ and three plus two $i$ are equally far from the origin but are different numbers. We do not say that one complex number is greater than another.",
         r"Two points on one circle, with a crossed out $2 + 3i < 3 + 2i$."),
    ],
    equations=[r"$|x + iy| = \sqrt{x^2 + y^2}$", r"$\overline{x + iy} = x - iy$",
               r"Diagrams of distance and reflection"],
    examples=["none: concept only"],
    pauses=[
        ("1:20", r"Name two numbers with modulus $5$ that are not real.", r"For example $3 + 4i$ and $5i$."),
        ("3:00", r"Where is the conjugate of $-1 + 4i$?", r"At $(-1, -4)$."),
    ],
    takeaway=r"Modulus is distance from the origin and conjugation is reflection in the real axis.",
    minutes=5.5,
    post_check=[
        (r"What is the distance of the point $-8 + 6i$ from the origin?", r"$10$"),
        (r"In which axis is $\overline{z}$ the mirror image of $z$?", r"The real axis."),
    ],
    summary=r"The modulus is shown to be the distance from the origin, the conjugate to be the reflection in the real axis, and equal distances are separated from equal numbers.",
)

# ------------------------------------------------------------------ tool
T501 = tool15(
    tid="C4-T501",
    title=r"Argand Plane Explorer",
    concept=r"Complex numbers as points; modulus as distance; conjugate as reflection",
    pages="83 to 84",
    objective=r"Move between a complex number, its point, its modulus and its conjugate.",
    purpose=r"This tool makes a complex number, its position, its distance from the origin and its mirror image visible together.",
    tool_type="Dynamic coordinate plane with linked algebraic and numerical panels and four task modes",
    stage="Explore",
    interface=[
        r"A square plane with equal unit axes from $-10$ to $10$, labelled real axis and imaginary axis, with a snap to grid switch (steps of $1$ or $0.5$).",
        r"A draggable point P. A linked panel shows $z = x + iy$, the ordered pair $(x, y)$, $\text{Re}\,z$ and $\text{Im}\,z$.",
        r"Two number boxes for $x$ and $y$ that move P when typed.",
        r"Mode 1, Plot and read: the tool gives a number to place, or a point to name.",
        r"Mode 2, Distance: segment OP with dashed legs, the working $|z| = \sqrt{x^2 + y^2}$ as an exact surd, and a switch Keep this distance that lets P move only on the circle of that radius.",
        r"Mode 3, Mirror: toggles for $\overline{z}$, $-z$ and $-\overline{z}$, each drawn with its own marker shape and label; segment from P to $\overline{z}$ with its midpoint marked.",
        r"Mode 4, Compare: a second point R for a number $w$, with both distances shown and a question Which statement can we make? Choices: $|z| > |w|$; $|z| = |w|$; $|z| < |w|$; $z = w$; one of the numbers $z, w$ is greater than the other (offered in words as a wrong choice). Only true choices are marked correct.",
        r"A pin button that keeps a copy of the current point with its label; Clear button.",
    ],
    actions=[
        r"Plot $2 + 4i$, $-2 + 3i$, $i$, $2$, $-5 - 2i$ and $1 - 2i$ by dragging, predicting the quadrant or axis first.",
        r"Read five points chosen by the tool and type each as $a + ib$.",
        r"Drag P along each axis and describe what happens to $\text{Re}\,z$ and $\text{Im}\,z$.",
        r"In Distance mode set $z = 3 + 4i$, predict $|z|$, then lock the distance and find all points with integer coordinates on the circle.",
        r"In Mirror mode drag P into each quadrant and watch $\overline{z}$. Then put P on the real axis.",
        r"In Compare mode make two different numbers with the same modulus.",
    ],
    predict=[
        r"In which quadrant will $-5 - 2i$ appear?",
        r"Is $|3 + 4i|$ equal to $7$ or to $5$?",
        r"If P moves up, which way does the point $\overline{z}$ move?",
        r"When will $z$ and $\overline{z}$ be the same point?",
    ],
    notice=r"The number $x + iy$ is the point $(x, y)$. The modulus is the distance from the origin, so many different numbers share one modulus. The conjugate is the mirror image in the real axis, and it equals $z$ exactly when $z$ is real.",
    feedback=[
        (r"Plots $a + ib$ at $(b, a)$", r"The real part is read along the horizontal axis. The imaginary part is read along the vertical axis."),
        (r"Names the point $(0, 3)$ as $3$", r"That point is on the imaginary axis, so it stands for $0 + 3i$."),
        (r"Gives $|3 + 4i| = 7$", r"The modulus is the length of the slant segment, not the sum of the legs. Use $\sqrt{x^2 + y^2}$."),
        (r"Reflects in the imaginary axis for the conjugate", r"The conjugate keeps the real part. Which axis must be the mirror?"),
        (r"Says one number is greater because its point is higher or further right", r"No order is defined for complex numbers here. You may compare their moduli, which are real numbers."),
        (r"Correct placement", r"Correct. State the real part and the imaginary part of the number you placed."),
    ],
    challenge=r"Place all numbers $x + iy$ with integer $x, y$ and $|x + iy| = 5$. How many are there, and which symmetries do they show?",
    rules=[
        r"The point for $x + iy$ is $(x, y)$; $|z| = \sqrt{x^2 + y^2}$; $\overline{z}$ is $(x, -y)$; $-z$ is $(-x, -y)$; $-\overline{z}$ is $(-x, y)$.",
        r"Show moduli as exact surds in simplest form, with a decimal only as a second line.",
        r"At $z = 0$ the segment and the circle collapse: show $|z| = 0$ and hide the circle.",
        r"When $y = 0$, P and $\overline{z}$ coincide: draw one combined label. When $x = 0$ the point is on the imaginary axis.",
        r"Axis points belong to no quadrant.",
        r"Never display an inequality between two non-real complex numbers.",
    ],
    accessibility=r"Pinch to zoom and large touch handles. Arrow keys move P by one grid step. Each marker differs by shape and has a text label, so colour is not needed. The current number and position are read aloud.",
    minutes=15,
)

# ------------------------------------------------------------------ questions
QUESTIONS = [

]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name=r"Numbers as Points",
        sections=["4.5"],
        objective=r"Represent complex numbers as points of the Argand plane.",
        key_terms=["Argand plane", "complex plane", "real axis", "imaginary axis"],
        summary=r"The number $x + iy$ is shown as the point $(x, y)$. The horizontal axis is the real axis and the vertical axis is the imaginary axis.",
        concepts=[
            concept(
                name=r"Where Does a Complex Number Live?",
                role="explore",
                pages="83",
                objective=r"Investigate how the position of a point changes with the two parts of a complex number.",
                bloom="Analyse",
                key_terms=["ordered pair"],
                tool=T501,
                blocks=[
                    ("hook", r"""A real number has its place on a line. Where could $2 + 4i$ live?"""),
                    ("recall", r"""Corresponding to each ordered pair of real numbers $(x, y)$ we get a unique point in the XY plane, and vice versa, with reference to two mutually perpendicular lines, the $x$-axis and the $y$-axis."""),
                    ("explore", r"""Mark the ordered pairs $(2, 4)$, $(-2, 3)$ and $(1, -2)$. Which complex number would you attach to each point? What would you attach to a point on the $x$-axis?"""),
                ],
            ),
            concept(
                name=r"The Argand Plane",
                role="formalise",
                pages="83",
                objective=r"Represent complex numbers as points and read numbers from points of the Argand plane.",
                bloom="Apply",
                refs=["D: Argand plane", "Fig 4.1"],
                key_terms=["Argand plane", "complex plane"],
                videos=[V501],
                diagrams=[D_POINTS],
                blocks=[
                    ("text", r"""The complex number $x + iy$, which corresponds to the ordered pair $(x, y)$, can be represented geometrically as the unique point $P(x, y)$ in the XY plane, and vice versa."""),
                    ("definition", r"""The plane having a complex number assigned to each of its points is called the complex plane or the Argand plane."""),
                    ("text", r"""The numbers $2 + 4i$, $-2 + 3i$, $0 + 1i$, $2 + 0i$, $-5 - 2i$ and $1 - 2i$ correspond to the ordered pairs $(2, 4)$, $(-2, 3)$, $(0, 1)$, $(2, 0)$, $(-5, -2)$ and $(1, -2)$. In the picture they are the points A, B, C, D, E and F."""),
                    ("note", r"""Different complex numbers give different points. If two numbers gave the same point, their real parts and their imaginary parts would agree, so the numbers would be equal."""),
                    ("teaching_example", r"""Give the ordered pair for each number: $3 - 4i$, $-1 + i$, $-3i$, $-2$. Complete: $(3, -4)$, $\boxed{?}$, $\boxed{?}$, $\boxed{?}$.
Check: $(-1, 1)$, $(0, -3)$, $(-2, 0)$."""),
                    ("explore", r"""Open the Argand Plane Lab, Tab 1: drag the point and name it as a complex number."""),
                ],
            ),
            concept(
                name=r"Real Axis and Imaginary Axis",
                role="formalise",
                pages="84",
                objective=r"Identify which complex numbers lie on the real axis and on the imaginary axis.",
                bloom="Understand",
                refs=["D: real axis and imaginary axis"],
                key_terms=["real axis", "imaginary axis"],
                blocks=[
                    ("predict", r"""Where will the numbers $5$, $-2$, $3i$ and $-i$ appear?"""),
                    ("definition", r"""The points on the $x$-axis correspond to the complex numbers of the form $a + i0$, and the points on the $y$-axis correspond to the complex numbers of the form $0 + ib$.
The $x$-axis and $y$-axis in the Argand plane are called, respectively, the real axis and the imaginary axis."""),
                    ("note", r"""A point at height $3$ on the imaginary axis stands for $3i$, not for $3$. The origin $(0, 0)$ stands for $0 + i0$ and lies on both axes."""),
                ],
            ),
        ],
    ),
    topic(
        name=r"Distance and Mirror Image",
        sections=["4.5"],
        objective=r"Interpret modulus and conjugate geometrically.",
        key_terms=["distance", "mirror image"],
        summary=r"The modulus of a complex number is the distance of its point from the origin. The conjugate is the mirror image in the real axis.",
        concepts=[
            concept(
                name=r"Modulus as Distance",
                role="understand",
                pages="84",
                objective=r"Interpret the modulus of a complex number as its distance from the origin.",
                bloom="Understand",
                refs=["Fig 4.2"],
                key_terms=["distance from the origin"],
                videos=[V502],
                diagrams=[D_MODULUS],
                blocks=[
                    ("derivation", r"""The distance between $P(x, y)$ and the origin $(0, 0)$ is
$\sqrt{(x - 0)^2 + (y - 0)^2} = \sqrt{x^2 + y^2}$ (distance formula)
$= |x + iy|$ (definition of modulus)."""),
                    ("text", r"""So in the Argand plane, the modulus of the complex number $x + iy$ is the distance between the point $P(x, y)$ and the origin."""),
                    ("explore", r"""Find as many numbers as you can with integer parts and $|z| = 5$. Where do their points lie?"""),
                    ("remark", r"""All points at distance $5$ from the origin form a circle of radius $5$ centred at the origin. So very many different complex numbers share the same modulus."""),
                    ("note", r"""Check your points in the Argand Plane Lab, Tab 1, with Distance and Circle switched on."""),
                ],
            ),
            concept(
                name=r"Conjugate as Mirror Image",
                role="understand",
                pages="84",
                objective=r"Describe the conjugate as a reflection in the real axis and justify the description.",
                bloom="Analyse",
                refs=["Fig 4.3"],
                key_terms=["reflection"],
                diagrams=[D_CONJUGATE],
                blocks=[
                    ("text", r"""The complex number $z = x + iy$ and its conjugate $\overline{z} = x - iy$ are represented in the Argand plane by the points $P(x, y)$ and $Q(x, -y)$.
Geometrically, the point $(x, -y)$ is the mirror image of the point $(x, y)$ in the real axis."""),
                    ("derivation", r"""Why: if $y \neq 0$, the segment PQ is vertical, so it is at right angles to the real axis. Its midpoint is $(x, 0)$, which is on the real axis. So the real axis is the perpendicular bisector of PQ."""),
                    ("note", r"""$OP = OQ = \sqrt{x^2 + y^2}$, in agreement with $|\overline{z}| = |z|$. Also $\overline{z} = z$ exactly when $y = 0$, that is, when the point is on the real axis."""),
                    ("predict", r"""Where is the point for $-z = -x - iy$? Check: at $(-x, -y)$, as far from the origin as P, on the opposite side."""),
                    ("teaching_example", r"""Let P represent $4 - 3i$. Complete the steps.
Step 1: Q, the conjugate point, represents $\boxed{?}$.
Step 2: $OP = \boxed{?}$.
Step 3: $PQ = \boxed{?}$.
Check: $4 + 3i$; $5$; $6$."""),
                    ("note", r"""Build this mirror image yourself in the Argand Plane Lab, Tab 2, and test it."""),
                ],
            ),
            concept(
                name=r"No Greater or Smaller",
                role="understand",
                pages="84",
                objective=r"Explain why complex numbers are not compared by greater than and less than.",
                bloom="Evaluate",
                key_terms=["order"],
                misconceptions=["MC6"],
                blocks=[
                    ("predict", r"""Is $2 + 3i$ smaller than $3 + 2i$? Find both moduli before you answer."""),
                    ("watch_for", r"""$2 + 3i$ and $3 + 2i$ are two different points at the same distance $\sqrt{13}$ from the origin. Neither is greater. The signs $>$ and $<$ are not used between complex numbers, though moduli, being real numbers, can be compared."""),
                    ("remark", r"""An extra argument, beyond this chapter: why no sensible order exists. Suppose an order could compare any two complex numbers, agreed with the usual order of real numbers, made a product of positive numbers positive, and made $-w$ positive whenever $w < 0$.
$i$ is not $0$. If $i > 0$, then $i \times i > 0$, which says $-1 > 0$. If $i < 0$, then $-i > 0$, so $(-i)(-i) > 0$, which again says $-1 > 0$.
Since $-1 > 0$ is false, no such order exists."""),
                    ("note", r"""In the Argand Plane Lab, Tab 1, place a second point at the same distance as the first and see what the lab says about order."""),
                ],
            ),
        ],
    ),
    topic(
        name=r"Look Back: Argand Plane",
        sections=["4.5"],
        objective=r"Review the geometrical picture of complex numbers.",
        summary=r"Key ideas, one common mistake and a checklist.",
        concepts=[
            concept(
                name=r"The Picture in Brief",
                role="reflect",
                pages="83 to 84",
                misconceptions=["MC6"],
                blocks=[
                    ("summary", r"""1. $x + iy$ is the point $(x, y)$ of the Argand plane.
2. Points on the real axis are $a + i0$; points on the imaginary axis are $0 + ib$.
3. $|x + iy|$ is the distance of the point from the origin.
4. $\overline{z}$ is the mirror image of $z$ in the real axis."""),
                    ("watch_for", r"""Mistake: complex numbers can be compared with $>$ and $<$. Counter example: $2 + 3i$ and $3 + 2i$ are different points at equal distance from the origin; neither is greater."""),
                    ("checklist", r"""I can plot a complex number and read one from a point.
I can say which numbers lie on each axis.
I can explain modulus as a distance.
I can explain conjugate as a reflection."""),
                ],
            ),
        ],
    ),
]

MODULE = module(
    mid="M5",
    title=r"The Argand Plane",
    short="Argand Plane",
    sections="4.5",
    pages="83 to 84",
    summary=r"Complex numbers as points of a plane, the real and imaginary axes, modulus as distance and conjugate as mirror image.",
    objectives=[
        r"Represent complex numbers as points of the Argand plane.",
        r"Interpret the modulus as a distance from the origin.",
        r"Interpret the conjugate as a reflection in the real axis.",
    ],
    success=[
        r"I can plot $a + ib$ and read a number from its point.",
        r"I can find a distance from the origin with the modulus.",
        r"I can draw the conjugate by reflecting.",
    ],
    minutes=100,
    recall=[
        (r"What is the conjugate of $2 - 5i$?", r"$2 + 5i$.", "previous module"),
        (r"What is $|8 - 15i|$?", r"$17$.", "previous module"),
        (r"In which quadrant does the point $(-2, -7)$ lie?", r"The third quadrant.", "Class 9"),
        (r"What is the distance of the point $(x, y)$ from the origin?", r"$\sqrt{x^2 + y^2}$.", "Class 10"),
    ],
    progression={
        "Hook": (r"A real number has a place on a line; where could $2 + 4i$ live?", "Card: Where Does a Complex Number Live?"),
        "Recall": (r"Conjugate, modulus, quadrants and the distance formula.", "Recall questions on the first card"),
        "Explore": (r"Students plot, drag and mirror points.", "C4-T501; lab M11-CH04-T03 on The Argand Plane"),
        "Understand": (r"Modulus as distance and conjugate as reflection.", "C4-V502, teaching cards"),
        "Formalise": (r"Argand plane, real axis and imaginary axis.", "Teaching cards, C4-V501, C4-V522"),
        "Derive and Prove": (r"Distance formula gives the modulus; the real axis bisects PQ at right angles.", "Cards: Modulus as Distance, Conjugate as Mirror Image"),
        "Apply": (r"Partly worked examples on ordered pairs and reflected points.", "Teaching cards"),
        "Practise": (r"Plotting and reading tasks in the explorer.", "C4-T501, M11-CH04-T03, MCQs"),
        "Challenge": (r"This section has no textbook exercise; practice comes in the miscellaneous exercise of the last module.", "Miscellaneous Exercise in the last module"),
        "Reflect": (r"No order on complex numbers, key ideas.", "Look Back card"),
    },
    misconceptions=["MC6"],
    topics=TOPICS,
    questions=QUESTIONS,
)
