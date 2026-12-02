# -*- coding: utf-8 -*-
"""Media specifications of module M5 (The Argand Plane). Slots only, nothing is drawn."""
from dsl import video, concept_image, diagram

# ------------------------------------------------------------------ concept images
I_WHERE = concept_image(
    title=r"One line for real numbers, but where do complex numbers go?",
    description=r"A number line holding the real number $2$ beside an unnumbered coordinate plane with one general point $P(x, y)$, and the number $2 + 4i$ waiting to be placed.",
    spec=r"""16:9, white background. Left half: a horizontal number line with arrowheads at both ends, seven equally spaced ticks labelled "−3", "−2", "−1", "0", "1", "2", "3" from left to right, and a blue (#0072B2) filled dot on the tick labelled "2". Right half: a coordinate plane with a horizontal axis ending in "x" and a vertical axis ending in "y", origin marked "O", no ticks and no numbers. One orange (#E69F00) dot in the upper right region, placed clearly farther across than up, labelled "P(x, y)", with grey (#6B7280) dashed perpendiculars to both axes. Between the two halves, near the top, a pink (#CC79A7) box reading "2 + 4i" and under it a large pink "?".""",
    labels=["−3", "−2", "−1", "0", "1", "2", "3", "x", "y", "O", "P(x, y)", "2 + 4i", "?"],
    context=r"The number line shows the real number $2$. The plane recalls that an ordered pair of real numbers names one point. Where $2 + 4i$ goes is left to the student.",
    alt=r"A number line and a blank coordinate plane, with the number $2 + 4i$ not yet placed.",
    checks=[r"The dot on the line is at $2$.", r"The plane has no ticks and no numbers.",
            r"No point of the plane is labelled with a complex number.", r"The point $P$ is not drawn twice as far up as across."],
    must_not_show=["the number 2 + 4i marked at any point of the plane", "the axis names real axis or imaginary axis"],
)

I_POINTS = concept_image(
    title=r"Every complex number is a point of the plane",
    description=r"The Argand plane with six labelled points: A for $2 + 4i$, B for $-2 + 3i$, C for $0 + 1i$, D for $2 + 0i$, E for $-5 - 2i$ and F for $1 - 2i$.",
    spec=r"""16:9, white background, plane centred. Draw ink axes with arrowheads at both ends. Label the horizontal axis ends "X′" (left) and "X" (right) and the vertical axis ends "Y′" (bottom) and "Y" (top). Use equal unit lengths on both axes, with unnumbered ticks at every integer, horizontally from $-6$ to $4$ and vertically from $-4$ to $5$. Mark the origin "O". Plot blue (#0072B2) filled dots at $(2, 4)$, $(-2, 3)$, $(0, 1)$, $(2, 0)$, $(-5, -2)$ and $(1, -2)$. Beside each dot write two lines, the point name with its ordered pair and under it the complex number: "A(2, 4)" and "2 + 4i"; "B(−2, 3)" and "−2 + 3i"; "C(0, 1)" and "0 + 1i"; "D(2, 0)" and "2 + 0i"; "E(−5, −2)" and "−5 − 2i"; "F(1, −2)" and "1 − 2i". Keep every label clear of the axes and of the other dots.""",
    labels=["X", "X′", "Y", "Y′", "O", "A(2, 4)", "2 + 4i", "B(−2, 3)", "−2 + 3i", "C(0, 1)", "0 + 1i", "D(2, 0)",
            "2 + 0i", "E(−5, −2)", "−5 − 2i", "F(1, −2)", "1 − 2i"],
    context=r"The six numbers correspond to the ordered pairs $(2, 4)$, $(-2, 3)$, $(0, 1)$, $(2, 0)$, $(-5, -2)$ and $(1, -2)$.",
    alt=r"Argand plane showing six points for the numbers $2 + 4i$, $-2 + 3i$, $i$, $2$, $-5 - 2i$ and $1 - 2i$.",
    checks=[r"A is at $(2, 4)$ and B at $(-2, 3)$.", r"C lies on the vertical axis at height $1$.",
            r"D lies on the horizontal axis at $2$.", r"E is at $(-5, -2)$ and F at $(1, -2)$.",
            r"One unit has the same length on both axes."],
    must_not_show=["any extra points", "grid lines darker than the axes"],
)

I_AXES = concept_image(
    title=r"The two axes of the Argand plane have names",
    description=r"The Argand plane with its horizontal axis named the real axis and its vertical axis the imaginary axis, with general points on each and the origin.",
    spec=r"""16:9, white background, plane centred, no ticks and no numbers on the axes. The horizontal axis is thick blue (#0072B2) with arrowheads at both ends and the name "real axis" under its right end. The vertical axis is thick orange (#E69F00) with arrowheads at both ends and the name "imaginary axis" beside its top. Put two blue dots on the horizontal axis, one well to the left and one well to the right of the origin, each labelled "a + i0". Put two orange dots on the vertical axis, one above and one below the origin, each labelled "0 + ib". At the crossing draw a pink (#CC79A7) dot labelled "0 + i0".""",
    labels=["real axis", "imaginary axis", "a + i0", "0 + ib", "0 + i0"],
    context=r"Points of the horizontal axis are $a + i0$ and points of the vertical axis are $0 + ib$. The origin is on both.",
    alt=r"Argand plane with the real axis and the imaginary axis named and general points marked on each.",
    checks=[r"All points labelled $a + i0$ lie on the horizontal axis.", r"All points labelled $0 + ib$ lie on the vertical axis.",
            r"The origin is on both axes."],
    must_not_show=["numbered points", "points away from the axes"],
)

I_MODULUS = concept_image(
    title=r"The modulus is the distance from the origin",
    description=r"A point $P(x, y)$ in the first quadrant joined to the origin, with the segment $OP$ labelled $\sqrt{x^2 + y^2}$ and a right triangle with legs $x$ and $y$.",
    spec=r"""16:9, white background. Draw ink axes with arrowheads and no numbers, ends labelled "X′", "X", "Y′", "Y". Mark the origin "O" and write "(0, 0)" below it. Place P in the first quadrant, about four drawing units right and three up, and label it "P(x, y)". Draw the solid blue (#0072B2) segment OP and write "√(x² + y²)" along it, above the segment. Drop a grey (#6B7280) dashed perpendicular from P to the horizontal axis, mark the right angle at its foot, label the horizontal leg "x" and the vertical leg "y".""",
    labels=["X", "X′", "Y", "Y′", "O", "(0, 0)", "P(x, y)", "√(x² + y²)", "x", "y"],
    context=r"By the distance formula, $OP = \sqrt{(x - 0)^2 + (y - 0)^2} = \sqrt{x^2 + y^2} = |x + iy|$.",
    alt=r"Right triangle showing that the distance of $P(x, y)$ from the origin is the square root of $x$ squared plus $y$ squared.",
    checks=[r"P is in the first quadrant.", r"The dashed segment is perpendicular to the horizontal axis.",
            r"The square root label sits on OP only."],
    must_not_show=["numeric coordinates for P", "any angle label", "a circle"],
)

I_MIRROR = concept_image(
    title=r"A number and its conjugate are mirror images",
    description=r"Points $P(x, y)$ for $x + iy$ and $Q(x, -y)$ for $x - iy$, with segments $OP$, $OQ$ and $PQ$. The real axis cuts $PQ$ in half at right angles.",
    spec=r"""16:9, white background. Draw ink axes with arrowheads, ends labelled "X′", "X", "Y′", "Y", and mark the origin "O". Place P at drawing position $(3, 3)$ and Q at $(3, -3)$ with equal units on both axes. Label P "P(x, y): x + iy" in blue (#0072B2) and Q "Q(x, −y): x − iy" in orange (#E69F00). Draw OP, OQ and PQ. Where PQ meets the horizontal axis mark a right angle in pink (#CC79A7) and put one equal-length tick on each half of PQ. Put one matching double tick on OP and on OQ.""",
    labels=["X", "X′", "Y", "Y′", "O", "P(x, y): x + iy", "Q(x, −y): x − iy"],
    context=r"The midpoint of PQ is $(x, 0)$ and PQ is vertical, so the real axis is its perpendicular bisector. $OP = OQ = \sqrt{x^2 + y^2}$.",
    alt=r"The points for a complex number and its conjugate are mirror images in the horizontal axis.",
    checks=[r"P and Q have the same horizontal position.", r"Their heights are equal in size and opposite in sign.",
            r"OP and OQ have equal length."],
    must_not_show=["mirror line on the vertical axis", "numeric coordinates", "the point for the negative of z"],
)

I_ORDER = concept_image(
    title=r"A line has one order; what about a plane?",
    description=r"On the left two real numbers in order on a line. On the right the points for $1 + 4i$ and $3 + i$, one higher and one further right, with the question of which is greater left open.",
    spec=r"""16:9, white background, two panels separated by a grey (#6B7280) vertical line. Left panel: a horizontal number line with a blue (#0072B2) dot labelled "−2" and, to its right, a blue dot labelled "3"; above the line write "−2 < 3". Right panel: a coordinate plane without ticks or numbers, equal units. Plot an orange (#E69F00) dot at drawing position $(1, 4)$ labelled "1 + 4i" and a blue dot at drawing position $(3, 1)$ labelled "3 + i". Beside the first write "higher up" and beside the second "further right", both in grey. At the top of the right panel, in pink (#CC79A7): "which is greater?".""",
    labels=["−2", "3", "−2 < 3", "1 + 4i", "3 + i", "higher up", "further right", "which is greater?"],
    context=r"$1 + 4i$ is the point $(1, 4)$ and $3 + i$ is $(3, 1)$. The picture leaves the question open: no order is defined between them.",
    alt=r"A number line with an order beside two points of the plane for which the question of order is posed.",
    checks=[r"On the line, $-2$ is to the left of $3$.", r"The point for $1 + 4i$ is higher than and to the left of the point for $3 + i$."],
    must_not_show=["any inequality sign between the two complex numbers", "any modulus value", "a circle"],
)

I_BRIEF = concept_image(
    title=r"The Argand plane in one picture",
    description=r"The real and imaginary axes, a general number $z = x + iy$ with its distance from the origin, its conjugate as a mirror image, and general points on the axes.",
    spec=r"""16:9, white background, plane centred, no ticks and no numbers. Name the horizontal axis "real axis" at its right end and the vertical axis "imaginary axis" at its top; mark the origin "O". Plot a blue (#0072B2) dot at drawing position $(3, 2)$ labelled "z = x + iy" and an orange (#E69F00) dot at $(3, -2)$ labelled "z̄ = x − iy". Draw a solid blue segment from O to the first dot labelled "|z|". Join the two dots with a grey (#6B7280) dashed vertical segment and mark a right angle where it meets the horizontal axis. On the horizontal axis left of O put a dot labelled "a + i0"; on the vertical axis above the level of the first dot put a dot labelled "0 + ib".""",
    labels=["real axis", "imaginary axis", "O", "z = x + iy", "z̄ = x − iy", "|z|", "a + i0", "0 + ib"],
    context=r"$x + iy$ is the point $(x, y)$, $|z|$ its distance from O and $\overline{z}$ its reflection in the real axis.",
    alt=r"Summary picture of the Argand plane showing a number, its modulus, its conjugate and points on both axes.",
    checks=[r"The two dots have the same horizontal position and opposite heights.", r"The segment labelled with the modulus starts at O.",
            r"The two axis points lie on their axes."],
    must_not_show=["any inequality sign"],
)

# ------------------------------------------------------------------ card videos
V521 = video(
    vid="C4-V521",
    title=r"From a number line to a plane: a warm up",
    concept=r"Why a complex number needs more room than a line",
    pages="83",
    objective=r"Investigate how the position of a point changes with the two parts of a complex number.",
    category="Graphical or geometrical visualisation",
    scenes=[
        ("0:00-0:35",
         r"Every real number has its place on a line. Move right and the number grows, move left and it falls. One number, one position.",
         r"A number line with a dot sliding between $-3$ and $3$."),
        ("0:35-1:25",
         r"You also know the coordinate plane. An ordered pair of real numbers $(x, y)$ names one point: go across by $x$, then up or down by $y$. Take $(3, 1)$ and then $(-4, -2)$.",
         r"Points $(3, 1)$ and $(-4, -2)$ marked one after the other with dashed guides."),
        ("1:25-1:50",
         r"The order inside the pair matters. $(3, 1)$ and $(1, 3)$ are different points.",
         r"$(3, 1)$ and $(1, 3)$ shown as two separate dots."),
        ("1:50-2:30",
         r"Now a complex number $a + ib$. How many real numbers does it carry? Decide how you could use what you have just seen to give $2 + 4i$ a home, and what would happen if one of its parts changed. Test your idea in the activity.",
         r"$a + ib$ with $a$ and $b$ circled; $2 + 4i$ beside a blank plane with a question mark."),
    ],
    equations=[r"Number line", r"Ordered pair $(x, y)$ as a point"],
    examples=["none: concept only"],
    pauses=[
        ("0:55", r"Before it is marked, say how you reach the point $(-4, -2)$ from the origin.", r"$4$ units left, then $2$ units down."),
        ("1:55", r"How many real numbers do you need to know to fix the complex number $a + ib$?", r"Two: $a$ and $b$."),
    ],
    takeaway=r"A complex number carries two real numbers, so ask what kind of picture can show both at once.",
    minutes=2.5,
    post_check=[
        (r"How many real numbers are needed to fix one point of a coordinate plane?", r"Two"),
        (r"In which quadrant does the point $(-3, 5)$ lie?", r"The second quadrant."),
    ],
    summary=r"The number line and the ordered pairs of the coordinate plane are recalled, and the student is left to propose where a complex number should be placed.",
)

V501 = video(
    vid="C4-V501",
    title=r"The Argand plane: every complex number is a point",
    concept=r"Representing complex numbers as points of a plane",
    pages="83",
    objective=r"Represent complex numbers as points and read numbers from points of the Argand plane.",
    category="Graphical or geometrical visualisation",
    scenes=[
        ("0:00-0:50",
         r"Here is the rule. Give the number $x + iy$ the point $P(x, y)$. The real part is measured across, the imaginary part up or down.",
         r"$x + iy \leftrightarrow P(x, y)$ with a dot moving as $x$ and $y$ change."),
        ("0:50-1:40",
         r"Why does this never mix up two numbers? If two numbers landed on one point, their real parts would agree and their imaginary parts would agree, so they would be equal. And every point gives back one number.",
         r"$(a, b) = (c, d)$ means $a = c$ and $b = d$, so $a + ib = c + id$."),
        ("1:40-2:20",
         r"Let us place six numbers. $2 + 4i$ goes $2$ right and $4$ up. $-2 + 3i$ goes left then up. $0 + 1i$ does not move across at all. $2 + 0i$ does not move up.",
         r"Points A to D for $2 + 4i$, $-2 + 3i$, $0 + 1i$, $2 + 0i$ appear one by one with their ordered pairs."),
        ("2:20-3:10",
         r"$-5 - 2i$ goes left and down, into the third quadrant, and $1 - 2i$ goes right and down.",
         r"Points E and F for $-5 - 2i$ and $1 - 2i$ appear with their ordered pairs."),
        ("3:10-4:00",
         r"A plane with a complex number assigned to each of its points is called the complex plane, or the Argand plane. We can now move both ways: from a number to its point, and from a point to its number.",
         r"The words Argand plane over the finished picture."),
    ],
    equations=[r"$x + iy \leftrightarrow (x, y)$", r"Plot of six numbers"],
    examples=["none: concept only"],
    pauses=[
        ("0:50", r"Which point stands for $-3 + 2i$?", r"$(-3, 2)$"),
        ("2:20", r"Before it is plotted, name the quadrant in which $-5 - 2i$ will appear.", r"The third quadrant."),
    ],
    takeaway=r"The number $x + iy$ is the point $(x, y)$.",
    minutes=4,
    post_check=[
        (r"Which complex number is represented by the point $(4, -3)$?", r"$4 - 3i$"),
        (r"Which point represents $-6 + i$?", r"$(-6, 1)$"),
    ],
    summary=r"Complex numbers are matched one for one with points of a plane, six numbers are plotted and the plane is given its name.",
)

V522 = video(
    vid="C4-V522",
    title=r"The real axis and the imaginary axis",
    concept=r"Complex numbers on the two axes",
    pages="84",
    objective=r"Identify which complex numbers lie on the real axis and on the imaginary axis.",
    category="Graphical or geometrical visualisation",
    scenes=[
        ("0:00-0:10",
         r"Take numbers whose imaginary part is zero, such as $4 + 0i$ and $-6 + 0i$. Where will they appear?",
         r"$4 + 0i$ and $-6 + 0i$ beside an empty plane."),
        ("0:10-0:50",
         r"Their second coordinate is $0$, so they do not leave the horizontal axis.",
         r"Points $(4, 0)$ and $(-6, 0)$ on the horizontal axis."),
        ("0:50-1:40",
         r"Now take numbers whose real part is zero, such as $0 + 2i$ and $0 - 5i$. Their first coordinate is $0$, so they sit on the vertical axis.",
         r"Points $(0, 2)$ and $(0, -5)$ on the vertical axis."),
        ("1:40-2:20",
         r"So the axes earn names. The horizontal axis holds the numbers $a + i0$ and is called the real axis. The vertical axis holds the numbers $0 + ib$ and is called the imaginary axis.",
         r"Labels real axis and imaginary axis; dots slide along each."),
        ("2:20-3:00",
         r"Take care with the vertical axis. The point $(0, 3)$, at height $3$, stands for $3i$ and not for $3$. And the origin stands for $0 + i0$, which lies on both axes.",
         r"$(0, 3) \leftrightarrow 3i$, then $(0, 0) \leftrightarrow 0 + i0$."),
    ],
    equations=[r"$a + i0 \leftrightarrow (a, 0)$", r"$0 + ib \leftrightarrow (0, b)$"],
    examples=["none: concept only"],
    pauses=[
        ("0:10", r"Where will $4 + 0i$ and $-6 + 0i$ appear?", r"On the horizontal axis, at $(4, 0)$ and $(-6, 0)$."),
        ("2:20", r"Which complex number does the point $(0, 3)$ stand for?", r"$3i$"),
    ],
    takeaway=r"Numbers $a + i0$ lie on the real axis and numbers $0 + ib$ on the imaginary axis.",
    minutes=3,
    post_check=[
        (r"On which axis does $-7 + 0i$ lie?", r"The real axis."),
        (r"Which complex number is represented by the point $(0, -2)$?", r"$-2i$"),
        (r"Which complex number lies on both axes?", r"$0$"),
    ],
    summary=r"Numbers with one part equal to zero are plotted, the two axes are named from them, and the reading of points on the vertical axis is made clear.",
)

V502 = video(
    vid="C4-V502",
    title=r"Modulus as distance from the origin",
    concept=r"Geometrical meaning of the modulus",
    pages="84",
    objective=r"Interpret the modulus of a complex number as its distance from the origin.",
    category="Graphical or geometrical visualisation",
    scenes=[
        ("0:00-0:30",
         r"Join the point $x + iy$ to the origin and drop a perpendicular to the real axis. How long are the two legs of this triangle?",
         r"Right triangle with $O$, $P$ and the foot of the perpendicular, the legs not yet labelled."),
        ("0:30-1:20",
         r"The legs have lengths $|x|$ and $|y|$. By Pythagoras the distance is $\sqrt{x^2 + y^2}$. The squares take care of negative signs, and this is exactly the modulus.",
         r"Legs labelled $|x|$ and $|y|$, then $OP = \sqrt{x^2 + y^2} = |x + iy|$."),
        ("1:20-2:00",
         r"For $-3 + 4i$ the legs are $3$ and $4$, so the point is $5$ units from the origin.",
         r"Triangle in the second quadrant with legs $3$, $4$ and slant side $5$."),
        ("2:00-3:10",
         r"Which other numbers are $5$ units away? $3 + 4i$ is one, $5i$ is another, $-4 - 3i$ is a third. As the point moves while keeping this distance, it traces a circle of radius $5$ about the origin.",
         r"A point moving round a circle of radius $5$, passing $3 + 4i$, $5i$ and $-4 - 3i$."),
        ("3:10-4:00",
         r"So very many different complex numbers share one modulus. The modulus tells how far a number is from zero, not which number it is.",
         r"Several points on one circle, each with its own label and the common value $|z| = 5$."),
    ],
    equations=[r"$|x + iy| = \sqrt{x^2 + y^2}$", r"Distance and circle diagrams"],
    examples=["none: concept only"],
    pauses=[
        ("0:30", r"In the right triangle, what are the lengths of the two legs?", r"$|x|$ and $|y|$."),
        ("2:00", r"Name two numbers with modulus $5$ that are not real.", r"For example $3 + 4i$ and $5i$."),
    ],
    takeaway=r"The modulus of a complex number is the distance of its point from the origin.",
    minutes=4,
    post_check=[
        (r"What is the distance of the point representing $-8 + 6i$ from the origin?", r"$10$"),
        (r"True or false: the points for $5 - 12i$ and $-12 + 5i$ are equally far from the origin.", r"True"),
    ],
    summary=r"The modulus is shown by Pythagoras to be the distance from the origin, and numbers sharing one modulus are seen to lie on a circle.",
)

V523 = video(
    vid="C4-V523",
    title=r"The conjugate as a mirror image",
    concept=r"Geometrical meaning of the conjugate",
    pages="84",
    objective=r"Describe the conjugate as a reflection in the real axis and justify the description.",
    category="Graphical or geometrical visualisation",
    scenes=[
        ("0:00-0:45",
         r"Mark $P(x, y)$ for $z = x + iy$. The conjugate $x - iy$ is the point $Q(x, -y)$: the same first coordinate and the opposite second coordinate.",
         r"$P(x, y)$ and $Q(x, -y)$ with dashed guides."),
        ("0:45-1:50",
         r"Why is this a mirror image and not just something that looks like one? Take $y \neq 0$. $P$ and $Q$ have the same $x$, so $PQ$ is vertical and meets the real axis at right angles. Its midpoint is $(x, 0)$, which is on the real axis. So the real axis is the perpendicular bisector of $PQ$.",
         r"Right angle and equal halves marked at $(x, 0)$."),
        ("1:50-2:30",
         r"A reflection keeps distances from points of the mirror, and the origin is on it. Indeed $OP$ and $OQ$ are both $\sqrt{x^2 + y^2}$, so $z$ and its conjugate have equal moduli.",
         r"$OP = OQ = \sqrt{x^2 + y^2}$, so $|\overline{z}| = |z|$."),
        ("2:30-3:00",
         r"When $y = 0$ the point is on the mirror itself, so $P$ and $Q$ coincide. That is the only case in which a number equals its conjugate.",
         r"$\overline{z} = z$ exactly when $y = 0$."),
        ("3:00-3:30",
         r"A number to finish: $-2 + 3i$ is at $(-2, 3)$ and its conjugate at $(-2, -3)$. The segment joining them has length $6$.",
         r"Points $(-2, 3)$ and $(-2, -3)$ with $PQ = 6$."),
    ],
    equations=[r"$\overline{x + iy} = x - iy$", r"$|\overline{z}| = |z|$", r"Reflection diagram"],
    examples=["none: concept only"],
    pauses=[
        ("0:40", r"Where is the point for the conjugate of $-1 + 4i$?", r"At $(-1, -4)$."),
        ("2:30", r"When do a point and its mirror image in the real axis coincide?", r"When the point is on the real axis."),
    ],
    takeaway=r"Conjugation is reflection in the real axis.",
    minutes=3.5,
    post_check=[
        (r"The number $z$ is represented by $(5, -7)$. Which point represents $\overline{z}$?", r"$(5, 7)$"),
        (r"$P$ represents $3 + 8i$ and $Q$ represents its conjugate. What is the length $PQ$?", r"$16$"),
    ],
    summary=r"The point of the conjugate is located, the real axis is shown to be the perpendicular bisector of the joining segment, and the consequences for modulus and real numbers are drawn.",
)

V524 = video(
    vid="C4-V524",
    title=r"Why there is no greater complex number",
    concept=r"Complex numbers are not compared by greater than and less than",
    pages="84",
    objective=r"Explain why complex numbers are not compared by greater than and less than.",
    category="Concept recap and misconception correction",
    scenes=[
        ("0:00-0:45",
         r"Is $2 + 3i$ smaller than $3 + 2i$? One has the bigger real part, the other the bigger imaginary part. Find both moduli before going on.",
         r"$2 + 3i$ and $3 + 2i$ as two points."),
        ("0:45-1:30",
         r"Both moduli are $\sqrt{13}$. These are two different points at the same distance from the origin. We do not call either one greater. Moduli are real numbers, so moduli can be compared; the complex numbers themselves are not.",
         r"$|2 + 3i| = |3 + 2i| = \sqrt{13}$ and a crossed out $2 + 3i < 3 + 2i$."),
        ("1:30-2:20",
         r"Now an extra argument, beyond this chapter. Suppose some order could compare any two complex numbers, agreed with the usual order of real numbers, made a product of positive numbers positive, and made $-w$ positive whenever $w < 0$. Since $i \neq 0$, either $i > 0$ or $i < 0$.",
         r"Assumptions listed; two branches $i > 0$ and $i < 0$."),
        ("2:20-3:10",
         r"If $i > 0$, then $i \times i > 0$, which says $-1 > 0$. If $i < 0$, then $-i > 0$, so $(-i)(-i) > 0$, and this again says $-1 > 0$.",
         r"Both branches end at $-1 > 0$."),
        ("3:10-3:45",
         r"But $-1 > 0$ is false for real numbers. Both branches fail, so no such order exists. That is why the signs $>$ and $<$ are not written between non-real complex numbers.",
         r"$-1 > 0$ struck out."),
    ],
    equations=[r"$|2 + 3i| = |3 + 2i| = \sqrt{13}$", r"$i^2 = -1$"],
    examples=["none: concept only"],
    pauses=[
        ("0:40", r"Find $|2 + 3i|$ and $|3 + 2i|$.", r"Both are $\sqrt{13}$."),
        ("2:20", r"If $i > 0$ and a product of positive numbers is positive, what would $i \times i > 0$ say?", r"$-1 > 0$, which is false."),
    ],
    takeaway=r"Compare moduli if you like, but never write one non-real complex number as greater than another.",
    minutes=3.75,
    post_check=[
        (r"Which statement is meaningful: (A) $4i > 3i$ or (B) $|4i| > |3i|$?", r"(B)"),
        (r"True or false: if $|z| = |w|$ then $z = w$.", r"False"),
    ],
    summary=r"Two numbers with equal moduli are compared, and an argument beyond the chapter shows that no order with the usual properties can exist on the complex numbers.",
)

V525 = video(
    vid="C4-V525",
    title=r"Look back: reading the Argand plane",
    concept=r"Review of points, axes, distance and mirror image",
    pages="83 to 84",
    objective=r"Review the geometrical picture of complex numbers.",
    category="Concept recap and misconception correction",
    scenes=[
        ("0:00-0:45",
         r"One number, one point. Take $z = -4 + 3i$. Before it appears, say where its point is and how far it is from the origin.",
         r"An empty Argand plane with $z = -4 + 3i$ written beside it."),
        ("0:45-1:30",
         r"The point is $(-4, 3)$, in the second quadrant, and its distance from the origin is $|z| = 5$.",
         r"Point $(-4, 3)$ with the segment from the origin marked $5$."),
        ("1:30-2:10",
         r"Reflect it in the real axis to get $(-4, -3)$, the conjugate $-4 - 3i$. Reflection is in the real axis, not the imaginary axis.",
         r"Mirror point $(-4, -3)$; the real axis highlighted."),
        ("2:10-2:40",
         r"The axes: numbers $a + i0$ on the real axis, numbers $0 + ib$ on the imaginary axis.",
         r"The two axes highlighted in turn."),
        ("2:40-3:15",
         r"Last, a mistake to avoid. $4 + i$ and $1 + 4i$ are two points at distance $\sqrt{17}$. Neither is greater than the other.",
         r"$4 + i$ and $1 + 4i$ on one circle; no inequality sign between them."),
    ],
    equations=[r"$x + iy \leftrightarrow (x, y)$", r"$|z| = \sqrt{x^2 + y^2}$", r"$\overline{z} = x - iy$"],
    examples=["none: concept only"],
    pauses=[
        ("0:45", r"Which point stands for $-4 + 3i$, and what is $|z|$?", r"$(-4, 3)$ and $5$."),
        ("2:40", r"Is $4 + i$ greater than $1 + 4i$?", r"Neither is greater; both have modulus $\sqrt{17}$."),
    ],
    takeaway=r"Point, distance and mirror image are the picture of number, modulus and conjugate.",
    minutes=3.25,
    post_check=[
        (r"Which number is represented by the mirror image, in the real axis, of the point for $7i$?", r"$-7i$"),
        (r"A point lies on the real axis, $6$ units to the left of the origin. Which number does it represent?", r"$-6$"),
    ],
    summary=r"One number is plotted, measured and reflected, the two axes are recalled and the mistake of ordering complex numbers is corrected.",
)

# ------------------------------------------------------------------ question diagrams (solution side)
MEDIA = dict(
    cards={
        "Where Does a Complex Number Live?": dict(image=I_WHERE, video=V521),
        "The Argand Plane": dict(image=I_POINTS),
        "Real Axis and Imaginary Axis": dict(image=I_AXES, video=V522),
        "Modulus as Distance": dict(image=I_MODULUS),
        "Conjugate as Mirror Image": dict(image=I_MIRROR, video=V523),
        "No Greater or Smaller": dict(image=I_ORDER, video=V524),
        "The Picture in Brief": dict(image=I_BRIEF, video=V525),
    },
    questions={
    },
    diagrams={
    },
    # V501 and V502 also covered the axis names, the conjugate as a reflection and the question of order, which
    # now have their own card videos, so each is narrowed to the content of the card it sits on.
    replace_videos={"C4-V501": V501, "C4-V502": V502},
)
