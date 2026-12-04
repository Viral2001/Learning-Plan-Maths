# -*- coding: utf-8 -*-
"""M1: Inverting Sine and Cosine (2.1, 2.2, pages 18 to 21, Note on 26, questions on 26 and 27, page 33)."""
from dsl import module, topic, qtopic, concept, q, video, concept_image, diagram

CONCEPT = "Concept explanation"
VISUAL = "Graphical or geometrical visualisation"
PROOF = "Mathematical derivations and proofs"
RECAP = "Concept recap and misconception correction"
SOLVED = "Solved examples and problem-solving methods"
NONE = ["none: concept only"]

# ------------------------------------------------------------------ concept images
I101 = concept_image(
    title="One sine value, many angles",
    description=r"Two panels. A ladder of length $10$ m reaches $7$ m up a wall, so $\sin\theta = 0.7$. The graph of $y = \sin x$ from $0$ to $3\pi$ meets the line $y = 0.7$ at four marked points.",
    spec="White background, 16:9, two panels side by side separated by a thin grey (#6B7280) line. Left panel: a vertical wall and a horizontal floor in ink #2B2B2B meeting at a right angle, wall on the right. A straight blue (#0072B2) ladder from a point on the floor to a point on the wall, drawn so that floor length, wall height and ladder length are in the ratio 7.14 : 7 : 10. Write '10 m' beside the ladder and '7 m' beside the wall between floor and ladder top. Mark the angle between floor and ladder with a small arc labelled 'θ'. Under the panel write 'sin θ = 0.7'. The floor length carries no label. Right panel: axes labelled 'x' and 'y' with origin 'O', x from 0 to 3π with ticks 'π', '2π', '3π', y ticks '1' and '−1'. Draw y = sin x in blue, tagged 'y = sin x'. Draw the horizontal line y = 0.7 in orange (#E69F00), tagged 'y = 0.7'. Circle the four crossing points in pink (#CC79A7), at x about 0.78, 2.37, 7.06 and 8.65. Above the circles write 'Which angle?'.",
    labels=["10 m", "7 m", "θ", "sin θ = 0.7", "x", "y", "O", "π", "2π", "3π", "1", "−1", "y = sin x",
            "y = 0.7", "Which angle?"],
    context=r"$\frac{7}{10} = 0.7$. In $[0, 3\pi]$ the solutions of $\sin x = 0.7$ are approximately $0.78$, $2.37$, $7.06$ and $8.65$.",
    alt="A ladder against a wall beside a sine curve that meets a horizontal line at four points.",
    checks=["The line y = 0.7 meets the sine curve exactly four times between 0 and 3π",
            "The ladder is the longest side of the right triangle", "No value of the angle in degrees or radians is written"],
    must_not_show=["a numerical value of θ", "any one crossing singled out as the answer"],
)

I102 = concept_image(
    title="An inverse reads the arrows backwards",
    description=r"Left: an arrow diagram of $f(x) = 2x + 3$ from $\{1, 2, 3\}$ to $\{5, 7, 9\}$ with the reversed arrows of $f^{-1}$. Right: the six trigonometric functions with their domains and ranges.",
    spec="White background, 16:9, two panels. Left panel: two tall ovals tagged 'X' and 'Y'. In X write 1, 2, 3 and in Y write 5, 7, 9. Three blue (#0072B2) arrows from 1 to 5, from 2 to 7 and from 3 to 9, tagged once 'f(x) = 2x + 3'. Three orange (#E69F00) curved arrows underneath from 5 to 1, from 7 to 2 and from 9 to 3, tagged once 'f⁻¹'. Right panel: a plain list of six lines in ink #2B2B2B, in this order: 'sin: R → [−1, 1]', 'cos: R → [−1, 1]', 'tan: R − {(2n+1)π/2} → R', 'cot: R − {nπ} → R', 'sec: R − {(2n+1)π/2} → R − (−1, 1)', 'cosec: R − {nπ} → R − (−1, 1)'. Under the list in grey (#6B7280): 'n is any integer'.",
    labels=["X", "Y", "1", "2", "3", "5", "7", "9", "f(x) = 2x + 3", "f⁻¹", "sin: R → [−1, 1]", "cos: R → [−1, 1]",
            "tan: R − {(2n+1)π/2} → R", "cot: R − {nπ} → R", "sec: R − {(2n+1)π/2} → R − (−1, 1)",
            "cosec: R − {nπ} → R − (−1, 1)", "n is any integer"],
    context=r"$f(1) = 5$, $f(2) = 7$, $f(3) = 9$, so $f^{-1}(5) = 1$, $f^{-1}(7) = 2$, $f^{-1}(9) = 3$. Domains and ranges of the six trigonometric functions on their natural domains.",
    alt="An arrow diagram of a function and its inverse beside a list of the six trigonometric functions.",
    checks=["Each element of X sends exactly one arrow and each element of Y receives exactly one",
            "Tangent and secant exclude odd multiples of π/2; cotangent and cosecant exclude multiples of π",
            "Secant and cosecant have range R − (−1, 1)"],
)

I103 = concept_image(
    title="Four intervals to test on the sine curve",
    description=r"The graph of $y = \sin x$ from $-\pi$ to $2\pi$ with four intervals marked as bars under the axis, ready to be tested.",
    spec="White background, 16:9. Upper two thirds: axes labelled 'x' and 'y' with origin 'O', x from −π to 2π with ticks '−π', '−π/2', 'π/2', 'π', '3π/2', '2π', y ticks '1' and '−1'. Draw y = sin x in blue (#0072B2), tagged 'y = sin x'. Lower third: four horizontal bars aligned with the same x scale, one under another, all in the same grey (#6B7280) with solid end dots. Bar tagged 'A: 0 to π' spans 0 to π. Bar tagged 'B: −π/2 to π/2' spans −π/2 to π/2. Bar tagged 'C: 0 to π/2' spans 0 to π/2. Bar tagged 'D: π/2 to 3π/2' spans π/2 to 3π/2. No bar is coloured differently and none carries a tick or cross.",
    labels=["x", "y", "O", "−π", "−π/2", "π/2", "π", "3π/2", "2π", "1", "−1", "y = sin x", "A: 0 to π",
            "B: −π/2 to π/2", "C: 0 to π/2", "D: π/2 to 3π/2"],
    context=r"On $[0, \pi]$ and $[0, \frac{\pi}{2}]$ sine is not both one-one and onto $[-1, 1]$; on $[-\frac{\pi}{2}, \frac{\pi}{2}]$ and $[\frac{\pi}{2}, \frac{3\pi}{2}]$ it is. The picture gives no verdict.",
    alt="A sine curve with four candidate intervals drawn as equal grey bars below it.",
    checks=["Each bar lines up exactly with its end points on the x axis", "All four bars look alike"],
    must_not_show=["a tick, cross or highlight on any bar", "the words one-one or onto"],
)

I104 = concept_image(
    title="Three intervals give three branches",
    description=r"The graph of $y = \sin x$ from $-\frac{3\pi}{2}$ to $\frac{3\pi}{2}$ with the pieces on three intervals in different colours; the middle piece is the one that gives the principal value branch of $\sin^{-1}$.",
    spec="White background, 16:9. Axes labelled 'x' and 'y' with origin 'O', x from −3π/2 to 3π/2 with ticks '−3π/2', '−π', '−π/2', 'π/2', 'π', '3π/2', y ticks '1' and '−1'. Draw y = sin x in three pieces. From −3π/2 to −π/2 in orange (#E69F00), tagged below 'gives another branch'. From −π/2 to π/2 thicker, in green (#009E73), tagged 'gives the principal value branch'. From π/2 to 3π/2 in pink (#CC79A7), tagged 'gives another branch'. Put thin dashed grey (#6B7280) vertical lines at x = −π/2 and x = π/2.",
    labels=["x", "y", "O", "−3π/2", "−π", "−π/2", "π/2", "π", "3π/2", "1", "−1", "gives another branch",
            "gives the principal value branch"],
    context=r"Sine falls from $1$ to $-1$ on $[-\frac{3\pi}{2}, -\frac{\pi}{2}]$, rises from $-1$ to $1$ on $[-\frac{\pi}{2}, \frac{\pi}{2}]$ and falls from $1$ to $-1$ on $[\frac{\pi}{2}, \frac{3\pi}{2}]$. Each interval gives one branch of $\sin^{-1}$; the middle one is the principal value branch.",
    alt="Three pieces of the sine curve in three colours, the middle one marked as giving the principal value branch.",
    checks=["The curve has height 1 at −3π/2 and height −1 at −π/2", "The middle piece rises from −1 to 1",
            "The right piece falls from 1 to −1"],
)

I105 = concept_image(
    title="An angle inside the range, and not a reciprocal",
    description=r"A unit circle on which two angles have sine $0.9$; only the one near $1.12$ lies in the principal range. Beside it, $\sin^{-1}1 \approx 1.57$ is contrasted with $\frac{1}{\sin 1} \approx 1.19$.",
    spec="White background, 16:9, two panels. Left panel: axes labelled 'x' and 'y' with origin 'O', equal units, and a unit circle in grey (#6B7280). Draw the right half of the circle, from the bottom point to the top point, as a thick blue (#0072B2) arc with solid end dots, tagged 'principal range'. Draw a horizontal dashed orange (#E69F00) line at height 0.9, tagged 'y = 0.9'. Draw a solid green (#009E73) radius to the point at angle 1.12 radians and tag it 'about 1.12: inside'. Draw a dashed red orange (#D55E00) radius to the point at angle 2.02 radians and tag it 'about 2.02: outside'. Right panel, two boxed lines: 'sin⁻¹ 1 = π/2 ≈ 1.57' in blue and '1/sin 1 ≈ 1.19' in orange, with a large '≠' between them.",
    labels=["x", "y", "O", "principal range", "y = 0.9", "about 1.12: inside", "about 2.02: outside",
            "sin⁻¹ 1 = π/2 ≈ 1.57", "1/sin 1 ≈ 1.19", "≠"],
    context=r"$\sin^{-1}0.9 \approx 1.120$ and $\pi - 1.120 \approx 2.022$. $\frac{\pi}{2} \approx 1.571$ and $\frac{1}{\sin 1} \approx 1.188$ with $1$ in radians.",
    alt="A unit circle with the principal range of inverse sine highlighted, beside a comparison with the reciprocal of sine.",
    checks=["Both marked points are at height 0.9", "Only the radius at 1.12 ends on the highlighted right half",
            "The two numbers in the right panel are 1.57 and 1.19"],
    must_not_show=["any negative angle marked on the circle"],
)

I106 = concept_image(
    title="Swapping coordinates reflects a point in y = x",
    description=r"The points $P(1, 3)$ and $Q(3, 1)$ joined by a segment that the line $y = x$ cuts at right angles at its midpoint $M(2, 2)$.",
    spec="White background, 16:9. Axes labelled 'x' and 'y' with origin 'O', equal units, x and y from 0 to 4.5 with ticks '1', '2', '3', '4'. Draw the line y = x as a dashed grey (#6B7280) line tagged 'y = x'. Plot P at (1, 3) as a blue (#0072B2) dot tagged 'P(1, 3)' and Q at (3, 1) as an orange (#E69F00) dot tagged 'Q(3, 1)'. Join P and Q with a thin ink segment. Plot M at (2, 2) as a pink (#CC79A7) dot tagged 'M(2, 2)' with a small right angle mark between the segment and the line y = x. Put a single equal length tick on PM and on MQ.",
    labels=["x", "y", "O", "1", "2", "3", "4", "y = x", "P(1, 3)", "Q(3, 1)", "M(2, 2)"],
    context=r"The midpoint of $(1, 3)$ and $(3, 1)$ is $(2, 2)$; the slope of $PQ$ is $\frac{1 - 3}{3 - 1} = -1$, perpendicular to $y = x$.",
    alt="Two points with swapped coordinates, mirror images of each other in the line y equals x.",
    checks=["M lies on the line y = x and halfway between P and Q", "PQ is at right angles to y = x",
            "The units on both axes are equal"],
)

I107 = concept_image(
    title="The graph of inverse sine and its mirror",
    description=r"On equal axes, the curve $y = \sin x$, the curve $x = \sin y$ obtained by interchanging coordinates, the line $y = x$, and the thick principal value branch of $y = \sin^{-1}x$ from $(-1, -\frac{\pi}{2})$ to $(1, \frac{\pi}{2})$.",
    spec="White background, 16:9. Axes labelled 'x' and 'y' with origin 'O', the same unit length on both, x and y from −5 to 5. Tick labels '1' and '−1' on the x axis and 'π' and '−π' on both axes. Draw y = sin x for x from −5 to 5 as a thin blue (#0072B2) curve tagged 'y = sin x'. Draw x = sin y for y from −5 to 5 as a thin orange (#E69F00) curve. Over the part of it with y from −π/2 to π/2 draw a thick green (#009E73) curve tagged 'principal value branch'. Mark its end points with solid dots tagged '(1, π/2)' and '(−1, −π/2)'. Draw the line y = x as a dashed grey (#6B7280) line tagged 'y = x'.",
    labels=["x", "y", "O", "1", "−1", "π", "−π", "y = sin x", "y = x", "principal value branch", "(1, π/2)",
            "(−1, −π/2)"],
    context=r"The graph of $y = \sin^{-1}x$ is the reflection in $y = x$ of the graph of $y = \sin x$ restricted to $[-\frac{\pi}{2}, \frac{\pi}{2}]$.",
    alt="A sine wave along the x axis and its mirror image winding up the y axis, with the principal value branch thick.",
    checks=["The two wavy curves are mirror images in y = x", "The thick part runs from (−1, −π/2) through the origin to (1, π/2) and rises",
            "The orange curve never goes left of x = −1 or right of x = 1"],
)

I108 = concept_image(
    title="Cosine split into intervals that can be inverted",
    description=r"The graph of $y = \cos x$ from $-\pi$ to $2\pi$ with the pieces on $[-\pi, 0]$, $[0, \pi]$ and $[\pi, 2\pi]$ in different colours; the middle one gives the principal value branch of $\cos^{-1}$.",
    spec="White background, 16:9. Axes labelled 'x' and 'y' with origin 'O', x from −π to 2π with ticks '−π', '−π/2', 'π/2', 'π', '3π/2', '2π', y ticks '1' and '−1'. Draw y = cos x in three pieces. From −π to 0 in orange (#E69F00), tagged 'gives another branch'. From 0 to π thicker, in green (#009E73), tagged 'gives the principal value branch'. From π to 2π in pink (#CC79A7), tagged 'gives another branch'. Thin dashed grey (#6B7280) vertical lines at x = 0 and x = π.",
    labels=["x", "y", "O", "−π", "−π/2", "π/2", "π", "3π/2", "2π", "1", "−1", "gives another branch",
            "gives the principal value branch"],
    context=r"Cosine rises on $[-\pi, 0]$, falls on $[0, \pi]$ and rises on $[\pi, 2\pi]$, taking every value of $[-1, 1]$ once on each.",
    alt="Three pieces of the cosine curve, the one from zero to pi marked as giving the principal value branch.",
    checks=["The curve has height 1 at 0 and height −1 at π", "The middle piece falls steadily",
            "The two other pieces rise steadily"],
)

I109 = concept_image(
    title="The graph of inverse cosine",
    description=r"The curve $x = \cos y$ winding up the $y$ axis, with the thick principal value branch of $y = \cos^{-1}x$ falling from $(-1, \pi)$ through $(0, \frac{\pi}{2})$ to $(1, 0)$.",
    spec="White background, 16:9. Axes labelled 'x' and 'y' with origin 'O', x from −2.5 to 2.5, y from −3.5 to 6.5, same unit length on both. Tick labels '1' and '−1' on the x axis; '−π', 'π/2', 'π', '2π' on the y axis. Draw x = cos y for y from −π to 2π as a thin blue (#0072B2) curve. Over y from 0 to π draw a thick green (#009E73) curve tagged 'principal value branch'. Solid dots at (1, 0), (0, π/2) and (−1, π) tagged '(1, 0)', '(0, π/2)' and '(−1, π)'. Title text at the top right: 'y = cos⁻¹ x'.",
    labels=["x", "y", "O", "1", "−1", "−π", "π/2", "π", "2π", "principal value branch", "(1, 0)", "(0, π/2)",
            "(−1, π)", "y = cos⁻¹ x"],
    context=r"$(0, 1)$, $(\frac{\pi}{2}, 0)$ and $(\pi, -1)$ on $y = \cos x$ become $(1, 0)$, $(0, \frac{\pi}{2})$ and $(-1, \pi)$.",
    alt="The inverse cosine graph with its principal value branch falling from left to right between height pi and height zero.",
    checks=["The thick branch never goes below the x axis", "It falls from left to right",
            "The whole curve stays between x = −1 and x = 1"],
)

I110 = concept_image(
    title="Two principal ranges on the unit circle",
    description=r"Two unit circles: the right half highlighted as the principal range of $\sin^{-1}$ and the upper half highlighted as the principal range of $\cos^{-1}$.",
    spec="White background, 16:9, two unit circles side by side, each on axes labelled 'x' and 'y' with origin 'O' and drawn in grey (#6B7280). Left circle: thick blue (#0072B2) arc on the right half from the bottom point to the top point with solid dots at both ends, labelled '−π/2' at the bottom and 'π/2' at the top; under it the text 'sin⁻¹: −π/2 to π/2'. Right circle: thick orange (#E69F00) arc on the upper half from the right point to the left point with solid dots, labelled '0' at the right and 'π' at the left; under it 'cos⁻¹: 0 to π'. Centred at the bottom: 'inputs from −1 to 1'.",
    labels=["x", "y", "O", "−π/2", "π/2", "0", "π", "sin⁻¹: −π/2 to π/2", "cos⁻¹: 0 to π", "inputs from −1 to 1"],
    context=r"Principal value branches: $\sin^{-1} : [-1, 1] \to [-\frac{\pi}{2}, \frac{\pi}{2}]$ and $\cos^{-1} : [-1, 1] \to [0, \pi]$.",
    alt="The right half of one unit circle and the upper half of another, showing the two principal ranges.",
    checks=["Heights on the right half take every value from −1 to 1 once",
            "Horizontal positions on the upper half take every value from −1 to 1 once",
            "All end dots are solid"],
)

# ------------------------------------------------------------------ card videos
V101 = video(
    vid="C2-V101", title="Which Angle Has This Sine?", concept="Chapter motivation: asking for the angle when the ratio is known",
    pages="18",
    objective="Explain why a known sine value does not by itself fix one angle, and why a restriction is needed.",
    category="Chapter introduction and mathematical motivation",
    scenes=[
        ("0:00-0:50", "A ten metre ladder reaches seven metres up a wall. The sine of the angle with the ground is nought point seven. We know the ratio. We want the angle.",
         r"Right triangle with ladder $10$, height $7$ and angle $\theta$; $\sin\theta = 0.7$."),
        ("0:50-1:40", "Forget the ladder and ask the pure question: for which real numbers x is sine of x equal to nought point seven? Pause and picture the graph. How many are there?",
         r"$\sin x = 0.7$ written above an empty pair of axes."),
        ("1:40-2:30", "The wave returns to this height again and again, twice in every period. So there are infinitely many angles. A function must give just one output.",
         r"Graph of $y = \sin x$ with the line $y = 0.7$ and the crossing points lighting up one after another."),
        ("2:30-3:20", "So sine on all real numbers cannot be undone. The way out is to keep only a stretch of the wave on which no height repeats. Pause: roughly which stretch around the origin would you keep?",
         "The wave with a blank movable window over it."),
        ("3:20-4:00", "From minus pi by two to pi by two the wave climbs from minus one to one without turning back. That choice, and the choices for the other five ratios, are the subject of this chapter. These inverses return in calculus, where they help to define many integrals, and in science and engineering.",
         r"The window settles on $[-\frac{\pi}{2}, \frac{\pi}{2}]$; the names $\sin^{-1}, \cos^{-1}, \tan^{-1}$ appear."),
    ],
    equations=[r"$\sin\theta = 0.7$", r"$\sin x = 0.7$ has infinitely many solutions"],
    examples=NONE,
    pauses=[
        ("1:35", r"How many real numbers $x$ satisfy $\sin x = 0.7$?", "Infinitely many: two in every period."),
        ("3:15", "Which stretch of the sine wave around the origin climbs through every height from the lowest to the highest just once?",
         r"The stretch from $-\frac{\pi}{2}$ to $\frac{\pi}{2}$."),
    ],
    takeaway="A trigonometric ratio is shared by many angles, so an inverse needs an agreed interval of angles.",
    minutes=4,
    post_check=[
        (r"A $5$ m plank runs from the ground to a platform $2$ m high. Write the sine of the angle it makes with the ground.", r"$\frac{2}{5}$"),
        (r"How many values of $x$ in $[0, 2\pi]$ satisfy $\sin x = 0.2$?", r"$2$"),
    ],
    summary="Starts with a ladder whose angle has a known sine, shows that infinitely many real numbers share that sine, and motivates keeping only a suitable stretch of the graph.",
)

V102 = video(
    vid="C2-V102", title="Warm Up: Inverses and Six Functions", concept="Revision of inverse functions and of the six trigonometric functions",
    pages="18 to 19",
    objective="Recall when a function has an inverse and state the domains and ranges of the six trigonometric functions.",
    category=RECAP,
    scenes=[
        ("0:00-1:00", "Take f of x equal to two x plus three on one, two, three. Each output comes from exactly one input, and every element of the target is reached. Pause and say where the inverse sends seven.",
         r"Arrow diagram $1 \to 5$, $2 \to 7$, $3 \to 9$."),
        ("1:00-1:50", "Seven goes back to two. The inverse reverses every arrow. Doing f and then its inverse returns you to the start, in either order.",
         r"Reversed arrows; $f^{-1}(f(2)) = 2$ and $f(f^{-1}(7)) = 7$."),
        ("1:50-2:30", "Now the six trigonometric functions. Sine and cosine accept every real number and stay between minus one and one. Tangent and secant have cosine underneath. Pause: where must they fail?",
         r"$\sin, \cos : \mathbf{R} \to [-1, 1]$; $\tan x = \frac{\sin x}{\cos x}$, $\sec x = \frac{1}{\cos x}$."),
        ("2:30-3:00", "They fail at odd multiples of pi by two. Cotangent and cosecant have sine underneath, so they fail at multiples of pi. Secant and cosecant never take values strictly between minus one and one.",
         "A six row table of domains and ranges."),
    ],
    equations=[r"$(f^{-1} \circ f)(x) = x$, $(f \circ f^{-1})(y) = y$", r"$\sec, \operatorname{cosec}$ have range $\mathbf{R} - (-1, 1)$"],
    examples=NONE,
    pauses=[
        ("0:55", r"For $f(x) = 2x + 3$ on $\{1, 2, 3\}$, what is $f^{-1}(7)$?", r"$2$"),
        ("2:25", r"At which real numbers are $\tan x$ and $\sec x$ not defined?", r"$x = (2n + 1)\frac{\pi}{2}$, $n \in \mathbf{Z}$"),
    ],
    takeaway="An inverse exists only for a one-one onto function; each trigonometric function has its own domain and range.",
    minutes=3,
    post_check=[
        (r"Let $f(x) = 4x + 1$ on $\mathbf{R}$. Find $f^{-1}(9)$.", r"$2$"),
        (r"A one-one onto function $g$ sends $2$ to $11$. Find $g^{-1}(g(2))$.", r"$2$"),
        (r"Which of the six trigonometric functions are not defined at $x = \frac{3\pi}{2}$?", r"$\tan$ and $\sec$"),
    ],
    summary="A warm up on reversing the arrows of a one-one onto function, followed by the domains and ranges of the six trigonometric functions.",
)

V103 = video(
    vid="C2-V103", title="Cutting Sine Down to One-One", concept="Testing intervals on which sine can be inverted",
    pages="19",
    objective="Decide from the graph whether sine on a given interval is one-one and onto.",
    category=VISUAL,
    scenes=[
        ("0:00-0:45", "Sine is zero at zero, at pi and at two pi. Three inputs, one output. So on the whole real line it is not one-one.",
         r"$\sin 0 = \sin\pi = \sin 2\pi = 0$ on the wave."),
        ("0:45-1:30", "We test a window. It passes only if each height from minus one to one is met exactly once. Try the window from zero to pi. Pause and judge it.",
         r"Window $[0, \pi]$ over the wave with a sliding horizontal line."),
        ("1:30-2:15", "It fails twice over: every height strictly between zero and one is met twice, and negative heights never. Slide the window to run from minus pi by two to pi by two.",
         r"$[0, \pi]$ marked as failing; the window moves to $[-\frac{\pi}{2}, \frac{\pi}{2}]$."),
        ("2:15-3:00", "Here the wave climbs steadily, so it passes. Now find another window that passes, to the right of this one. Pause.",
         r"Rising piece from $-1$ to $1$."),
        ("3:00-3:30", "From pi by two to three pi by two the wave falls steadily from one to minus one. Falling is as good as rising: each height still appears once.",
         r"Window $[\frac{\pi}{2}, \frac{3\pi}{2}]$ with the falling piece."),
    ],
    equations=[r"$\sin : [-\frac{\pi}{2}, \frac{\pi}{2}] \to [-1, 1]$ is one-one and onto"],
    examples=NONE,
    pauses=[
        ("1:25", r"Is sine on $[0, \pi]$ one-one? Which values of $[-1, 1]$ does it miss?", r"It is not one-one, and it misses all negative values."),
        ("2:55", "Name another interval, to the right, on which sine passes the test.", r"$[\frac{\pi}{2}, \frac{3\pi}{2}]$"),
    ],
    takeaway="Sine becomes invertible on any interval on which it runs steadily from one extreme value to the other.",
    minutes=3.5,
    post_check=[
        (r"Is sine one-one on $[\pi, 2\pi]$? Answer yes or no.", "No."),
        (r"Which set of values does sine take on $[\frac{3\pi}{2}, \frac{5\pi}{2}]$?", r"$[-1, 1]$"),
    ],
    summary="Shows why sine is not one-one on the real line, then tests windows on its graph and finds two on which it is one-one and onto.",
)

V104 = video(
    vid="C2-V104", title="Branches of Inverse Sine", concept="Definition of inverse sine, its branches and the principal value branch",
    pages="19",
    objective="Define inverse sine and find the value of a chosen branch at a simple input.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:55", "Sine is one-one and onto minus one to one on each of these windows. Each window therefore carries an inverse, written sine inverse and also called arc sine.",
         r"Three windows $[-\frac{3\pi}{2}, -\frac{\pi}{2}]$, $[-\frac{\pi}{2}, \frac{\pi}{2}]$, $[\frac{\pi}{2}, \frac{3\pi}{2}]$."),
        ("0:55-1:45", "The input is a number from minus one to one. The output is an angle in the chosen window. Each window gives one branch. Feed in zero: the three branches return minus pi, zero and pi.",
         r"$\sin^{-1}0 = -\pi$, $0$, $\pi$ on the three branches."),
        ("1:45-2:35", "Now your turn. On the branch whose range runs from pi by two to three pi by two, what is sine inverse of minus one? Pause.",
         r"$\sin^{-1}(-1) = \ ?$ on the range $[\frac{\pi}{2}, \frac{3\pi}{2}]$."),
        ("2:35-3:20", "Sine is minus one at three pi by two, which lies in that window. On the middle window the answer would be minus pi by two. Same input, different branch, different angle.",
         r"$\frac{3\pi}{2}$ and $-\frac{\pi}{2}$ marked on the wave."),
        ("3:20-4:00", "So we agree on one branch. The range from minus pi by two to pi by two is the principal value branch. Unless told otherwise, sine inverse means this one. On it, sine and sine inverse undo each other.",
         r"$\sin^{-1} : [-1, 1] \to [-\frac{\pi}{2}, \frac{\pi}{2}]$; $\sin(\sin^{-1}x) = x$."),
    ],
    equations=[r"$\sin^{-1} : [-1, 1] \to [-\frac{\pi}{2}, \frac{\pi}{2}]$", r"$\sin(\sin^{-1}x) = x$ for $-1 \le x \le 1$"],
    examples=NONE,
    pauses=[
        ("2:30", r"On the branch with range $[\frac{\pi}{2}, \frac{3\pi}{2}]$, what is $\sin^{-1}(-1)$?", r"$\frac{3\pi}{2}$"),
    ],
    takeaway="Inverse sine has many branches with the same domain; the principal value branch has range from minus pi by two to pi by two.",
    minutes=4,
    post_check=[
        (r"On the branch with range $[-\frac{5\pi}{2}, -\frac{3\pi}{2}]$, find $\sin^{-1}0$.", r"$-2\pi$"),
        (r"On the branch with range $[\frac{5\pi}{2}, \frac{7\pi}{2}]$, find $\sin^{-1}1$.", r"$\frac{5\pi}{2}$"),
    ],
    summary="Defines inverse sine on each window where sine is invertible, compares the values of three branches, and fixes the principal value branch.",
)

V105 = video(
    vid="C2-V105", title="Principal Values Without Confusion", concept="Principal value of inverse sine and the meaning of the symbol",
    pages="19, 26",
    objective="Find a principal value of inverse sine and tell it apart from a reciprocal of sine.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:45", "The value that lies in the range of the principal value branch is called the principal value. Let us find it for sine inverse of root three by two. Pause and try.",
         r"$\sin^{-1}(\frac{\sqrt{3}}{2}) = y$"),
        ("0:45-1:30", "Turn the statement round: sine y is root three by two. Two angles between zero and pi do this, pi by three and two pi by three. Only one of them lies in the principal range.",
         r"Unit circle with the line at height $\frac{\sqrt{3}}{2}$; the right half shaded."),
        ("1:30-2:05", "Pi by three is inside, so it is the principal value. Now a warning about the symbol. The minus one in sine inverse is not a power. Pause: work out sine inverse of one.",
         r"$\sin^{-1}(\frac{\sqrt{3}}{2}) = \frac{\pi}{3}$; then $\sin^{-1}1 = \ ?$"),
        ("2:05-3:00", "Sine inverse of one is the angle pi by two, about one point five seven. One divided by sine of one, with one in radians, is about one point one nine. Different objects, different numbers.",
         r"$\sin^{-1}1 = \frac{\pi}{2} \approx 1.57$ and $(\sin 1)^{-1} = \frac{1}{\sin 1} \approx 1.19$."),
    ],
    equations=[r"$y = \sin^{-1}x \Rightarrow \sin y = x$ with $y \in [-\frac{\pi}{2}, \frac{\pi}{2}]$", r"$(\sin x)^{-1} = \frac{1}{\sin x}$"],
    examples=NONE,
    pauses=[
        ("0:40", r"Which angle in $[-\frac{\pi}{2}, \frac{\pi}{2}]$ has sine $\frac{\sqrt{3}}{2}$?", r"$\frac{\pi}{3}$"),
        ("2:00", r"What is the principal value of $\sin^{-1}1$?", r"$\frac{\pi}{2}$"),
    ],
    takeaway="A principal value is the one angle in the principal range; inverse sine is not the reciprocal of sine.",
    minutes=3,
    post_check=[
        (r"Find the principal value of $\sin^{-1}\left(-\frac{1}{\sqrt{2}}\right)$.", r"$-\frac{\pi}{4}$"),
        (r"Evaluate $\left(\sin\frac{\pi}{2}\right)^{-1}$.", r"$1$"),
    ],
    summary="Finds a principal value of inverse sine on the unit circle and then contrasts inverse sine of one with the reciprocal of sine of one.",
)

V106 = video(
    vid="C2-V106", title="Why the Inverse Graph Is a Mirror Image", concept="Graph of an inverse function by interchanging coordinates",
    pages="19 to 20",
    objective="Prove that interchanging the coordinates of a point reflects it in the line y = x.",
    category=PROOF,
    scenes=[
        ("0:00-0:50", "If y equals f of x and f is invertible, then x equals f inverse of y. So when the point a, b is on the graph of f, the point b, a is on the graph of the inverse.",
         r"$b = f(a) \Leftrightarrow a = f^{-1}(b)$."),
        ("0:50-1:40", "Take the points two, eight and eight, two. Join them. Pause and find the midpoint of this segment.",
         r"Points $(2, 8)$ and $(8, 2)$ on equal axes."),
        ("1:40-2:30", "The midpoint is five, five, which sits on the line y equals x. The slope of the segment is minus one, so it crosses that line at right angles. That is exactly a reflection.",
         r"Midpoint $(5, 5)$; slope $\frac{2 - 8}{8 - 2} = -1$."),
        ("2:30-3:10", "The same argument works for a general pair a, b and b, a. Now apply it to sine. The point pi by two, one lies on the sine graph. Pause: which point does it give on the inverse?",
         r"Midpoint $(\frac{a+b}{2}, \frac{a+b}{2})$, slope $\frac{a - b}{b - a} = -1$; then $(\frac{\pi}{2}, 1)$."),
        ("3:10-3:30", "It gives one, pi by two. Reflect the whole restricted sine curve in the line y equals x and you have the graph of sine inverse.",
         r"$(1, \frac{\pi}{2})$; the rising piece of sine folds across $y = x$."),
    ],
    equations=[r"$(a, b)$ on $y = f(x)$ gives $(b, a)$ on $y = f^{-1}(x)$", r"Midpoint $(\frac{a+b}{2}, \frac{a+b}{2})$, slope $-1$"],
    examples=NONE,
    pauses=[
        ("1:35", r"What is the midpoint of the segment joining $(2, 8)$ and $(8, 2)$?", r"$(5, 5)$"),
        ("3:05", r"Which point of the inverse graph comes from $(\frac{\pi}{2}, 1)$?", r"$(1, \frac{\pi}{2})$"),
    ],
    takeaway="The graph of an inverse is the reflection of the original graph in the line y = x.",
    minutes=3.5,
    post_check=[
        (r"The point $(3, -4)$ lies on the graph of an invertible function $f$. Name a point on the graph of $f^{-1}$.", r"$(-4, 3)$"),
        (r"Which point of $y = \sin^{-1}x$ comes from the point $\left(\frac{\pi}{5}, \sin\frac{\pi}{5}\right)$ of $y = \sin x$?", r"$\left(\sin\frac{\pi}{5}, \frac{\pi}{5}\right)$"),
    ],
    summary="Derives that swapped points lie on the inverse graph, proves with midpoint and slope that the swap is a reflection in y = x, and applies it to sine.",
)

V107 = video(
    vid="C2-V107", title="Drawing the Inverse Sine Graph", concept="Graph, domain and range of inverse sine",
    pages="19 to 20",
    objective="Draw the principal value branch of inverse sine and read its domain and range.",
    category=VISUAL,
    scenes=[
        ("0:00-0:45", "Start with the sine wave and interchange the axes. The wave now climbs the vertical axis, never leaving the strip from x equals minus one to one.",
         r"$y = \sin x$ turning into $x = \sin y$."),
        ("0:45-1:30", "Is this whole curve the graph of a function? Draw a vertical line at x equals nought point seven and pause to count the meetings.",
         r"Vertical line $x = 0.7$ across the winding curve."),
        ("1:30-2:10", "It meets again and again. So we keep one piece. The thick piece with height from minus pi by two to pi by two is the principal value branch.",
         r"The thick portion lights up."),
        ("2:10-2:50", "Locate its ends and its middle. The points minus pi by two, minus one, then zero, zero, then pi by two, one on sine have to be swapped. Pause and write the three new points.",
         r"$(-\frac{\pi}{2}, -1)$, $(0, 0)$, $(\frac{\pi}{2}, 1)$ on $y = \sin x$."),
        ("2:50-3:30", "We get minus one, minus pi by two, the origin, and one, pi by two. The branch rises, because sine rose there, and it is steepest near the ends, where sine was flat.",
         r"$(-1, -\frac{\pi}{2})$, $(0, 0)$, $(1, \frac{\pi}{2})$ joined by the rising curve."),
    ],
    equations=[r"$y = \sin^{-1}x$, $-1 \le x \le 1$, $-\frac{\pi}{2} \le y \le \frac{\pi}{2}$"],
    examples=NONE,
    pauses=[
        ("1:25", r"How many times does the line $x = 0.7$ meet the whole curve $x = \sin y$?", "Infinitely many times."),
        ("2:45", r"Swap the coordinates of $(-\frac{\pi}{2}, -1)$, $(0, 0)$ and $(\frac{\pi}{2}, 1)$.", r"$(-1, -\frac{\pi}{2})$, $(0, 0)$, $(1, \frac{\pi}{2})$"),
    ],
    takeaway="The principal value branch of inverse sine rises from the point at the left end to the point at the right end, over inputs from minus one to one.",
    minutes=3.5,
    post_check=[
        (r"On the branch with range $[-\frac{3\pi}{2}, -\frac{\pi}{2}]$, find $\sin^{-1}1$.", r"$-\frac{3\pi}{2}$"),
        (r"How many points does the principal value branch of $y = \sin^{-1}x$ share with the line $y = 2$?", r"$0$, because $2 > \frac{\pi}{2}$."),
    ],
    summary="Interchanges the axes of the sine graph, picks out the principal value branch and fixes its end points, direction and steepness.",
)

V108 = video(
    vid="C2-V108", title="Inverting Cosine", concept="Definition, branches and principal values of inverse cosine",
    pages="20 to 21",
    objective="Define inverse cosine and find principal values at simple inputs.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "The window that served sine runs from minus pi by two to pi by two. Try it on cosine. Pause and say what goes wrong.",
         r"$y = \cos x$ over $[-\frac{\pi}{2}, \frac{\pi}{2}]$."),
        ("0:50-1:45", "Cosine repeats heights there, at an angle and its negative, and it never goes below zero. The window from zero to pi works: cosine falls steadily from one to minus one.",
         r"$\cos(-t) = \cos t$; window $[0, \pi]$."),
        ("1:45-2:30", "So do the windows from minus pi to zero and from pi to two pi. Each gives a branch of cos inverse, or arc cosine. The one with range zero to pi is the principal value branch.",
         r"$\cos^{-1} : [-1, 1] \to [0, \pi]$."),
        ("2:30-3:10", "Read values from it. Cos inverse of zero is the angle with cosine zero, pi by two. Now cos inverse of minus one. A friend says minus pi. Pause and test the claim.",
         r"$\cos^{-1}0 = \frac{\pi}{2}$; $\cos^{-1}(-1) = \ ?$"),
        ("3:10-4:00", "Cosine of minus pi is indeed minus one, but minus pi is not between zero and pi. The principal value is pi. A negative input does not mean a negative angle.",
         r"$\cos^{-1}(-1) = \pi$; $-\pi$ marked as outside $[0, \pi]$."),
    ],
    equations=[r"$\cos^{-1} : [-1, 1] \to [0, \pi]$", r"$\cos^{-1}(-1) = \pi$"],
    examples=NONE,
    pauses=[
        ("0:45", r"Why is cosine not one-one on $[-\frac{\pi}{2}, \frac{\pi}{2}]$?", r"An angle and its negative have the same cosine."),
        ("3:05", r"What is the principal value of $\cos^{-1}(-1)$?", r"$\pi$"),
    ],
    takeaway="Inverse cosine takes inputs from minus one to one and returns, on its principal value branch, an angle from zero to pi.",
    minutes=4,
    post_check=[
        (r"Find the principal value of $\cos^{-1}1$.", r"$0$"),
        (r"On the branch with range $[\pi, 2\pi]$, find $\cos^{-1}0$.", r"$\frac{3\pi}{2}$"),
    ],
    summary="Shows why cosine needs a different window from sine, defines inverse cosine and its branches, and reads two principal values.",
)

V109 = video(
    vid="C2-V109", title="Drawing the Inverse Cosine Graph", concept="Graph of inverse cosine compared with inverse sine",
    pages="21",
    objective="Draw the principal value branch of inverse cosine from three swapped points.",
    category=VISUAL,
    scenes=[
        ("0:00-0:50", "Take the falling piece of cosine from zero to pi. Three points pin it down: zero, one; pi by two, zero; and pi, minus one. Pause and swap their coordinates.",
         r"$(0, 1)$, $(\frac{\pi}{2}, 0)$, $(\pi, -1)$ on $y = \cos x$."),
        ("0:50-1:40", "The new points are one, zero; zero, pi by two; and minus one, pi. Join them with the mirror image of the cosine piece.",
         r"$(1, 0)$, $(0, \frac{\pi}{2})$, $(-1, \pi)$ with the reflected curve."),
        ("1:40-2:20", "Extend the mirror image and the curve winds along the vertical axis. The thick principal value branch is only the part with height from zero to pi.",
         r"$x = \cos y$ with the thick part."),
        ("2:20-3:00", "Compare with sine inverse. Pause: as x moves from minus one to one, which of the two graphs goes up and which goes down?",
         r"Both principal branches side by side, unlabelled by direction."),
        ("3:00-3:30", "Sine inverse goes up and cos inverse comes down, each copying the behaviour of its parent on the chosen window.",
         r"Arrows: $\sin^{-1}$ rising, $\cos^{-1}$ falling."),
    ],
    equations=[r"$y = \cos^{-1}x$, $-1 \le x \le 1$, $0 \le y \le \pi$"],
    examples=NONE,
    pauses=[
        ("0:45", r"Swap the coordinates of $(0, 1)$, $(\frac{\pi}{2}, 0)$ and $(\pi, -1)$.", r"$(1, 0)$, $(0, \frac{\pi}{2})$, $(-1, \pi)$"),
        ("2:55", r"As $x$ increases, which of $\sin^{-1}x$ and $\cos^{-1}x$ increases and which decreases?", r"$\sin^{-1}x$ increases and $\cos^{-1}x$ decreases."),
    ],
    takeaway="The principal value branch of inverse cosine falls from height pi to height zero and is never negative.",
    minutes=3.5,
    post_check=[
        (r"Which point of $y = \cos^{-1}x$ comes from the point $\left(\frac{\pi}{5}, \cos\frac{\pi}{5}\right)$ of $y = \cos x$?", r"$\left(\cos\frac{\pi}{5}, \frac{\pi}{5}\right)$"),
        (r"How many points does the principal value branch of $y = \cos^{-1}x$ share with the line $y = 4$?", r"$0$, because $4 > \pi$."),
    ],
    summary="Draws the inverse cosine graph from three swapped points and compares its direction and range with those of inverse sine.",
)

V110 = video(
    vid="C2-V110", title="Three Traps With Inverse Sine and Cosine", concept="Recap of principal ranges and three common errors",
    pages="19 to 21, 26",
    objective="Expose three common errors about inverse sine and cosine with counter examples.",
    category=RECAP,
    scenes=[
        ("0:00-0:40", "Two functions, one domain, two ranges. Sine inverse lives from minus pi by two to pi by two. Cos inverse lives from zero to pi.",
         "The two highlighted half circles."),
        ("0:40-1:25", "Trap one: sine inverse x means one over sine x. Pause and test it at x equal to one.",
         r"Claim: $\sin^{-1}x = \frac{1}{\sin x}$ with $x = 1$."),
        ("1:25-2:10", "The left side is about one point five seven and the right side about one point one nine. Trap two: sine of pi is zero, so sine inverse of zero is pi. Pause and judge.",
         r"$1.57 \neq 1.19$; claim $\sin^{-1}0 = \pi$."),
        ("2:10-3:00", "Pi lies outside the principal range, so the principal value is zero. Trap three: a negative input must give a negative angle. For cos inverse of minus one the answer is pi, not minus pi.",
         r"$\sin^{-1}0 = 0$; $\cos^{-1}(-1) = \pi$."),
    ],
    equations=[r"$\sin^{-1}x \neq (\sin x)^{-1}$", r"$\sin^{-1}0 = 0$, $\cos^{-1}(-1) = \pi$"],
    examples=NONE,
    pauses=[
        ("1:20", r"At $x = 1$, are $\sin^{-1}x$ and $\frac{1}{\sin x}$ equal?", r"No: $\frac{\pi}{2} \approx 1.57$ but $\frac{1}{\sin 1} \approx 1.19$."),
        ("2:05", r"What is the principal value of $\sin^{-1}0$?", r"$0$"),
    ],
    takeaway="Check the principal range every time, and never read the inverse symbol as a reciprocal.",
    minutes=3,
    post_check=[
        (r"True or false: on the principal value branch, $\sin^{-1}x = 2$ for some $x$.", r"False, since $2 > \frac{\pi}{2}$."),
        (r"Evaluate $\cos\left(\cos^{-1}0.3\right)$.", r"$0.3$"),
        (r"Find $\cos^{-1}1 + \sin^{-1}1$.", r"$\frac{\pi}{2}$"),
    ],
    summary="Recaps the two principal ranges and defeats three common errors with counter examples.",
)

# ------------------------------------------------------------------ question videos
Q151 = video(
    vid="C2-V151", title="Solved: Principal Value of an Inverse Sine",
    concept="Principal value of inverse sine at a positive input", pages="26",
    objective="Find the principal value of an inverse sine by naming the angle and using the principal range.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the principal value of sine inverse of one over root two. Pause and try it before watching.",
         r"$\sin^{-1}\left(\frac{1}{\sqrt{2}}\right)$"),
        ("0:30-1:10", "Give the angle a name, y. The statement turns round into an equation in sine. Next fix where y is allowed to live: the principal range, with both ends included.",
         r"$y = \sin^{-1}\left(\frac{1}{\sqrt{2}}\right)$, $\sin y = \frac{1}{\sqrt{2}}$, $y \in [-\frac{\pi}{2}, \frac{\pi}{2}]$"),
        ("1:10-1:45", "Look at the right half of the unit circle. Pause and find the angle there with this sine.",
         r"Right half circle with the horizontal line at height $\frac{1}{\sqrt{2}}$, angle not labelled."),
        ("1:45-2:30", "Sine of pi by four is one over root two, and pi by four lies inside the interval. So the principal value is pi by four. Three pi by four has the same sine but lies outside.",
         r"$\sin\frac{\pi}{4} = \frac{1}{\sqrt{2}}$; principal value $\frac{\pi}{4}$; $\frac{3\pi}{4}$ crossed out."),
    ],
    equations=[r"$\sin y = \frac{1}{\sqrt{2}}$, $y \in [-\frac{\pi}{2}, \frac{\pi}{2}]$"],
    examples=["Example 1"],
    pauses=[
        ("0:25", r"Try the question. If $y = \sin^{-1}\left(\frac{1}{\sqrt{2}}\right)$, what equation does $y$ satisfy?", r"$\sin y = \frac{1}{\sqrt{2}}$"),
        ("1:40", r"Which angle in $[-\frac{\pi}{2}, \frac{\pi}{2}]$ has sine $\frac{1}{\sqrt{2}}$?", r"$\frac{\pi}{4}$"),
    ],
    takeaway="Name the angle, write the trigonometric equation, state the principal range, then choose the one angle inside it.",
    minutes=2.5,
    post_check=[
        (r"On the branch with range $[\frac{3\pi}{2}, \frac{5\pi}{2}]$, find $\sin^{-1}\left(\frac{\sqrt{3}}{2}\right)$.", r"$\frac{7\pi}{3}$"),
        (r"On the principal value branch, $\sin^{-1}x = -\frac{\pi}{2}$. Find $x$.", r"$-1$"),
    ],
    summary="Solves for the principal value of inverse sine of one over root two by turning it into a sine equation on the principal range.",
)

Q152 = video(
    vid="C2-V152", title="Solved: Inverse Sine of a Negative Number",
    concept="Principal value of inverse sine at a negative input", pages="26",
    objective="Find the principal value of an inverse sine whose input is negative.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the principal value of sine inverse of minus one half. Pause and try it.",
         r"$\sin^{-1}\left(-\frac{1}{2}\right)$"),
        ("0:30-1:10", "Call it y. Then sine y is minus one half, and y must lie in the principal range of sine inverse.",
         r"$\sin y = -\frac{1}{2}$, $y \in [-\frac{\pi}{2}, \frac{\pi}{2}]$"),
        ("1:10-1:45", "Sine of pi by six is plus one half. We need the same size with a negative sign, on the right half of the circle. Pause and name the angle.",
         r"$\sin\frac{\pi}{6} = \frac{1}{2}$; unit circle with the line at height $-\frac{1}{2}$."),
        ("1:45-2:30", "Sine of minus pi by six is minus one half, and minus pi by six is inside the range. That is the principal value. Seven pi by six also has this sine, yet it lies outside.",
         r"$\sin\left(-\frac{\pi}{6}\right) = -\frac{1}{2}$; principal value $-\frac{\pi}{6}$."),
    ],
    equations=[r"$\sin(-t) = -\sin t$", r"$\sin y = -\frac{1}{2}$"],
    examples=["Exercise 2.1 Q1"],
    pauses=[
        ("0:25", r"Try the question. In which interval must the principal value of $\sin^{-1}$ lie?", r"$[-\frac{\pi}{2}, \frac{\pi}{2}]$"),
        ("1:40", r"Which angle in $[-\frac{\pi}{2}, \frac{\pi}{2}]$ has sine $-\frac{1}{2}$?", r"$-\frac{\pi}{6}$"),
    ],
    takeaway="For a negative input, inverse sine returns a negative angle in the right half of the circle.",
    minutes=2.5,
    post_check=[
        (r"On the principal value branch, $\sin^{-1}x = -\frac{\pi}{3}$. Find $x$.", r"$-\frac{\sqrt{3}}{2}$"),
        (r"Which of $\frac{11\pi}{6}$ and $-\frac{\pi}{4}$ can be a principal value of $\sin^{-1}$?", r"$-\frac{\pi}{4}$"),
    ],
    summary="Finds the principal value of inverse sine of minus one half and rejects an angle outside the principal range.",
)

Q153 = video(
    vid="C2-V153", title="Solved: Where Can the Inverse Sine Lie?",
    concept="Range of the principal value branch of inverse sine, including its end points", pages="27",
    objective="Choose the correct range of inverse sine and justify why the end points belong to it.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "If sine inverse x equals y, then which holds: A, zero to pi inclusive; B, minus pi by two to pi by two inclusive; C, zero to pi, ends excluded; D, minus pi by two to pi by two, ends excluded. Pause and try.",
         r"(A) $0 \le y \le \pi$ (B) $-\frac{\pi}{2} \le y \le \frac{\pi}{2}$ (C) $0 < y < \pi$ (D) $-\frac{\pi}{2} < y < \frac{\pi}{2}$"),
        ("0:35-1:20", "No branch is named, so the principal value branch is meant. Negative inputs are allowed, and they must give negative angles, since the range has to reach every sine from minus one to one on the right half circle. Options A and C allow no negative y.",
         "(A) and (C) struck out."),
        ("1:20-1:50", "B and D differ only at the two ends. Pause: is there an input whose angle is exactly pi by two?",
         "(B) and (D) side by side with their end points circled."),
        ("1:50-2:30", "Sine inverse of one is pi by two and sine inverse of minus one is minus pi by two. Both inputs are in the domain, so both ends belong. The answer is B.",
         r"$\sin^{-1}1 = \frac{\pi}{2}$, $\sin^{-1}(-1) = -\frac{\pi}{2}$; (B) boxed."),
    ],
    equations=[r"$\sin^{-1} : [-1, 1] \to [-\frac{\pi}{2}, \frac{\pi}{2}]$"],
    examples=["Exercise 2.1 Q13"],
    pauses=[
        ("0:30", "Try the question. Which two options can be rejected because they allow no negative value of y?", "(A) and (C)."),
        ("1:45", r"For which input $x$ is $\sin^{-1}x = \frac{\pi}{2}$?", r"$x = 1$"),
    ],
    takeaway="The principal range of inverse sine is a closed interval: both end angles are actually taken.",
    minutes=2.5,
    post_check=[
        (r"True or false: $\frac{5\pi}{6}$ is a possible value of $\sin^{-1}x$ on the principal value branch.", "False."),
        (r"As $x$ runs over $[0, 1]$, which interval does $\sin^{-1}x$ run over?", r"$[0, \frac{\pi}{2}]$"),
    ],
    summary="Decides a multiple choice question on the range of inverse sine by rejecting two options and then testing the end points.",
)

Q154 = video(
    vid="C2-V154", title="Solved: Principal Value of an Inverse Cosine",
    concept="Principal value of inverse cosine at a positive input", pages="26",
    objective="Find the principal value of an inverse cosine with a positive input.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the principal value of cos inverse of root three by two. Pause and try it.",
         r"$\cos^{-1}\left(\frac{\sqrt{3}}{2}\right)$"),
        ("0:30-1:10", "Let it be y. Then cos y is root three by two, and now y belongs to the principal range of cos inverse, which is not the range used for sine inverse.",
         r"$\cos y = \frac{\sqrt{3}}{2}$"),
        ("1:10-1:45", "On the upper half of the circle, find the vertical line at root three by two. Pause and name the angle.",
         r"Upper half circle with the line $x = \frac{\sqrt{3}}{2}$, angle not labelled."),
        ("1:45-2:30", "Cos of pi by six is root three by two, and pi by six lies between zero and pi. So the principal value is pi by six.",
         r"$\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$, $\frac{\pi}{6} \in [0, \pi]$."),
    ],
    equations=[r"$\cos y = \frac{\sqrt{3}}{2}$, $y \in [0, \pi]$"],
    examples=["Exercise 2.1 Q2"],
    pauses=[
        ("0:25", r"Try the question. Which interval holds the principal value of $\cos^{-1}$?", r"$[0, \pi]$"),
        ("1:40", r"Which angle in $[0, \pi]$ has cosine $\frac{\sqrt{3}}{2}$?", r"$\frac{\pi}{6}$"),
    ],
    takeaway="For inverse cosine, always search for the angle between zero and pi.",
    minutes=2.5,
    post_check=[
        (r"On the principal value branch, $\cos^{-1}x = \frac{2\pi}{5}$. Is $x$ positive or negative?", "Positive."),
        (r"On the branch with range $[-\pi, 0]$, find $\cos^{-1}\left(\frac{1}{\sqrt{2}}\right)$.", r"$-\frac{\pi}{4}$"),
    ],
    summary="Finds the principal value of inverse cosine of root three by two on the range from zero to pi.",
)

Q155 = video(
    vid="C2-V155", title="Solved: Inverse Cosine of a Negative Number",
    concept="Principal value of inverse cosine at a negative input", pages="26",
    objective="Find an obtuse principal value of inverse cosine using the related angle result for pi minus an angle.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the principal value of cos inverse of minus one half. Pause and try it.",
         r"$\cos^{-1}\left(-\frac{1}{2}\right)$"),
        ("0:30-1:05", "Set it equal to y. Then cos y is minus one half, with y from zero to pi.",
         r"$\cos y = -\frac{1}{2}$, $y \in [0, \pi]$"),
        ("1:05-1:40", "Cosine is negative here only in the second quadrant. First find the acute angle with cosine plus one half. Pause.",
         "Upper half circle with the second quadrant shaded."),
        ("1:40-2:20", "It is pi by three. We know that cos of pi minus t equals minus cos t. Pause and build y from this.",
         r"$\cos\frac{\pi}{3} = \frac{1}{2}$; $\cos(\pi - t) = -\cos t$."),
        ("2:20-3:00", "y is pi minus pi by three, that is two pi by three. It lies in the range. A negative angle or four pi by three would fall outside.",
         r"$\cos\left(\pi - \frac{\pi}{3}\right) = -\frac{1}{2}$; principal value $\frac{2\pi}{3}$."),
    ],
    equations=[r"$\cos(\pi - t) = -\cos t$", r"$\cos y = -\frac{1}{2}$"],
    examples=["Exercise 2.1 Q5"],
    pauses=[
        ("0:25", r"Try the question. Which equation and which interval must $y$ satisfy?", r"$\cos y = -\frac{1}{2}$ with $y \in [0, \pi]$."),
        ("1:35", r"Which acute angle has cosine $\frac{1}{2}$?", r"$\frac{\pi}{3}$"),
        ("2:15", r"Using $\cos(\pi - t) = -\cos t$, which $y \in [0, \pi]$ has $\cos y = -\frac{1}{2}$?", r"$\frac{2\pi}{3}$"),
    ],
    takeaway="A negative input to inverse cosine gives an angle between pi by two and pi, found by subtracting the acute angle from pi.",
    minutes=3,
    post_check=[
        (r"Is the principal value of $\cos^{-1}(-0.9)$ acute or obtuse?", "Obtuse."),
        (r"On the branch with range $[-\pi, 0]$, find $\cos^{-1}(-1)$.", r"$-\pi$"),
    ],
    summary="Finds the principal value of inverse cosine of minus one half by locating the second quadrant angle related to the acute one.",
)

Q156 = video(
    vid="C2-V156", title="Solved: An Obtuse Inverse Cosine",
    concept="Principal value of inverse cosine of a negative surd", pages="27",
    objective="Find the principal value of inverse cosine of a negative surd.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the principal value of cos inverse of minus one over root two. Pause and try it.",
         r"$\cos^{-1}\left(-\frac{1}{\sqrt{2}}\right)$"),
        ("0:30-1:15", "Let y be this value. Cos y is negative, and y runs from zero to pi, so y sits in the second quadrant. The acute angle with cosine one over root two is pi by four.",
         r"$\cos y = -\frac{1}{\sqrt{2}}$, $y \in [0, \pi]$, $\cos\frac{\pi}{4} = \frac{1}{\sqrt{2}}$"),
        ("1:15-1:45", "Move that acute angle into the second quadrant. Pause and write y.",
         r"$\cos(\pi - t) = -\cos t$"),
        ("1:45-2:30", "y is pi minus pi by four, three pi by four. It lies between zero and pi, so it is the principal value. Five pi by four has the same cosine but lies outside.",
         r"$\cos\frac{3\pi}{4} = -\frac{1}{\sqrt{2}}$; principal value $\frac{3\pi}{4}$; $\frac{5\pi}{4}$ crossed out."),
    ],
    equations=[r"$\cos\left(\pi - \frac{\pi}{4}\right) = -\cos\frac{\pi}{4}$"],
    examples=["Exercise 2.1 Q9"],
    pauses=[
        ("0:25", r"Try the question. In which quadrant must the answer lie?", "The second quadrant."),
        ("1:40", r"Which angle in $[0, \pi]$ has cosine $-\frac{1}{\sqrt{2}}$?", r"$\frac{3\pi}{4}$"),
    ],
    takeaway="Decide the quadrant from the sign, then adjust the acute angle.",
    minutes=2.5,
    post_check=[
        (r"On the branch with range $[\pi, 2\pi]$, find $\cos^{-1}\left(-\frac{\sqrt{3}}{2}\right)$.", r"$\frac{7\pi}{6}$"),
        (r"On the branch with range $[-\pi, 0]$, find $\cos^{-1}0$.", r"$-\frac{\pi}{2}$"),
    ],
    summary="Places the angle in the second quadrant and finds the principal value of inverse cosine of minus one over root two.",
)

Q157 = video(
    vid="C2-V157", title="Solved: Adding Two Principal Values",
    concept="Evaluating a sum of an inverse cosine and twice an inverse sine", pages="27",
    objective="Evaluate an expression by finding each principal value in its own range.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the value of cos inverse of one half plus two times sine inverse of one half. Pause and try it.",
         r"$\cos^{-1}\frac{1}{2} + 2\sin^{-1}\frac{1}{2}$"),
        ("0:30-1:05", "Treat the two terms separately. First, which angle from zero to pi has cosine one half? Pause.",
         r"$\cos y = \frac{1}{2}$, $y \in [0, \pi]$"),
        ("1:05-1:45", "It is pi by three. Second, which angle from minus pi by two to pi by two has sine one half? Pause.",
         r"$\cos^{-1}\frac{1}{2} = \frac{\pi}{3}$; $\sin z = \frac{1}{2}$, $z \in [-\frac{\pi}{2}, \frac{\pi}{2}]$"),
        ("1:45-2:20", "It is pi by six. Remember the factor two multiplies this angle. Pause and finish.",
         r"$\sin^{-1}\frac{1}{2} = \frac{\pi}{6}$; $\frac{\pi}{3} + 2 \times \frac{\pi}{6}$"),
        ("2:20-3:00", "Twice pi by six is pi by three, and the total is two pi by three.",
         r"$\frac{\pi}{3} + \frac{\pi}{3} = \frac{2\pi}{3}$"),
    ],
    equations=[r"$\cos^{-1}\frac{1}{2} + 2\sin^{-1}\frac{1}{2}$"],
    examples=["Exercise 2.1 Q12"],
    pauses=[
        ("0:25", r"Try the question. Which two principal ranges are needed?", r"$[0, \pi]$ for $\cos^{-1}$ and $[-\frac{\pi}{2}, \frac{\pi}{2}]$ for $\sin^{-1}$."),
        ("1:00", r"Which angle in $[0, \pi]$ has cosine $\frac{1}{2}$?", r"$\frac{\pi}{3}$"),
        ("1:40", r"Which angle in $[-\frac{\pi}{2}, \frac{\pi}{2}]$ has sine $\frac{1}{2}$?", r"$\frac{\pi}{6}$"),
        ("2:15", r"What is $\frac{\pi}{3} + 2 \times \frac{\pi}{6}$?", r"$\frac{2\pi}{3}$"),
    ],
    takeaway="Evaluate every inverse term in its own principal range before doing any arithmetic.",
    minutes=3,
    post_check=[
        (r"Find the value of $\cos^{-1}0 + 2\sin^{-1}\left(\frac{\sqrt{3}}{2}\right)$.", r"$\frac{7\pi}{6}$"),
        (r"Find the value of $\cos^{-1}(-1) - \sin^{-1}1$.", r"$\frac{\pi}{2}$"),
    ],
    summary="Evaluates the sum of an inverse cosine and twice an inverse sine term by term.",
)


# ------------------------------------------------------------------ solution diagrams
def unit_circle(title, value, line, line_spec, arc, ends, good, good_at, bad, bad_at):
    """Optional solution figure: the accepted angle on the principal range arc, the rejected one off it."""
    return diagram(
        title=title,
        description=r"A unit circle with the principal range of the inverse function highlighted. Two angles, $%s$ and $%s$, give %s; only $%s$ lies on the highlighted arc." % (good_at[1], bad_at[1], value, good_at[1]),
        spec="White background, 16:9. Axes labelled 'x' and 'y' with origin 'O', equal units, both from −1.4 to 1.4, tick labels '1' and '−1' on both axes. A unit circle in grey (#6B7280). %s as a thick blue (#0072B2) arc, %s. %s as a dashed orange (#E69F00) line tagged '%s'. A solid green (#009E73) radius to the point at angle %s, tagged '%s', with a small arc from the positive x axis showing the direction of the angle. A dashed red orange (#D55E00) radius to the point at angle %s, tagged '%s'." % (arc, ends, line_spec, line, good_at[0], good, bad_at[0], bad),
        labels=["x", "y", "O", "1", "−1", line, good, bad],
        alt="A unit circle showing that only one of two possible angles lies on the principal range arc.",
        checks=["Both radii end on the line described and on the unit circle",
                "The green radius ends on the highlighted arc and the dashed red orange radius does not"],
        must_not_show=["degree measures", "a written sentence of the answer"],
        reason="The position of the angle against the principal range is the point of the question.",
        reason_codes=["HIGHLIGHT_MEANING"], diagram_type="unit_circle",
    )


D_Q1 = unit_circle(
    "Which angle with this sine is principal", r"sine $-\frac{1}{2}$", "y = −1/2", "The horizontal line at height −1/2",
    "The right half of the circle, from the bottom point to the top point,", "with solid dots at both ends",
    "−π/6", ("−π/6 (below the positive x axis, in the fourth quadrant)", r"-\frac{\pi}{6}"),
    "7π/6", ("7π/6 (in the third quadrant)", r"\frac{7\pi}{6}"))

D_Q5 = unit_circle(
    "Which angle with this cosine is principal", r"cosine $-\frac{1}{2}$", "x = −1/2", "The vertical line at x = −1/2",
    "The upper half of the circle, from the right point to the left point,", "with solid dots at both ends",
    "2π/3", ("2π/3 (in the second quadrant)", r"\frac{2\pi}{3}"),
    "4π/3", ("4π/3 (in the third quadrant)", r"\frac{4\pi}{3}"))

D_Q9 = unit_circle(
    "The obtuse angle with a negative cosine", r"cosine $-\frac{1}{\sqrt{2}}$", "x = −1/√2", "The vertical line at x = −1/√2",
    "The upper half of the circle, from the right point to the left point,", "with solid dots at both ends",
    "3π/4", ("3π/4 (in the second quadrant)", r"\frac{3\pi}{4}"),
    "5π/4", ("5π/4 (in the third quadrant)", r"\frac{5\pi}{4}"))

D_Q13 = diagram(
    title="End points of the inverse sine branch",
    description=r"The graph of the principal value branch $y = \sin^{-1}x$ with solid end points $(-1, -\frac{\pi}{2})$ and $(1, \frac{\pi}{2})$, showing that both end values of $y$ are taken.",
    spec="White background, 16:9. Axes labelled 'x' and 'y' with origin 'O', x from −2 to 2 and y from −2.2 to 2.2, same unit length. Tick labels '1' and '−1' on the x axis, 'π/2' and '−π/2' on the y axis. Draw y = sin⁻¹ x for x from −1 to 1 as a thick blue (#0072B2) curve with solid green (#009E73) dots at both ends tagged '(1, π/2)' and '(−1, −π/2)'. Dashed grey (#6B7280) horizontal lines at y = π/2 and y = −π/2.",
    labels=["x", "y", "O", "1", "−1", "π/2", "−π/2", "(1, π/2)", "(−1, −π/2)"],
    alt="The inverse sine graph with filled end points at heights pi by two and minus pi by two.",
    checks=["The curve rises from (−1, −π/2) through the origin to (1, π/2)", "Both end dots are solid",
            "No part of the curve lies above π/2 or below −π/2"],
    reason="The solid end points show why the interval is closed.", reason_codes=["GRAPH_CHART"],
    diagram_type="graph",
)

# ------------------------------------------------------------------ questions
PRINCIPAL = "Find the principal values of the following:\n"

QUESTIONS = [
    q(qid="eg1", kind="example", page=26, level="easy", video=Q151,
      question=r"Find the principal value of $\sin^{-1}\left(\frac{1}{\sqrt{2}}\right)$.",
      steps=[r"Let $\sin^{-1}\left(\frac{1}{\sqrt{2}}\right) = y$. Then $\sin y = \frac{1}{\sqrt{2}}$.",
             r"The range of the principal value branch of $\sin^{-1}$ is $[-\frac{\pi}{2}, \frac{\pi}{2}]$.",
             r"We know that $\sin\left(\frac{\pi}{4}\right) = \frac{1}{\sqrt{2}}$, and $\frac{\pi}{4}$ lies in this interval.",
             r"Therefore the principal value of $\sin^{-1}\left(\frac{1}{\sqrt{2}}\right)$ is $\frac{\pi}{4}$."],
      answer=r"$\frac{\pi}{4}$",
      verify=["eq(asin(1/sqrt(2)), pi/4)", "eq(sin(pi/4), 1/sqrt(2))", "bool(-pi/2 <= pi/4 <= pi/2)"]),

    q(qid="ex2.1.q1", kind="exercise", page=26, level="easy", assign="b", video=Q152, s_diagram=D_Q1,
      question=PRINCIPAL + r"$\sin^{-1}\left(-\frac{1}{2}\right)$",
      hints=[r"Give the value a name $y$ and rewrite the statement using $\sin y$.",
             r"Which interval must $y$ belong to on the principal value branch of $\sin^{-1}$?",
             r"Recall the acute angle whose sine has the size $\frac{1}{2}$. In which half of the interval is sine negative?"],
      steps=[r"Let $\sin^{-1}\left(-\frac{1}{2}\right) = y$. Then $\sin y = -\frac{1}{2}$.",
             r"For the principal value, $y \in [-\frac{\pi}{2}, \frac{\pi}{2}]$.",
             r"Since $\sin\frac{\pi}{6} = \frac{1}{2}$, we have $\sin\left(-\frac{\pi}{6}\right) = -\sin\frac{\pi}{6} = -\frac{1}{2}$.",
             r"$-\frac{\pi}{6}$ lies in $[-\frac{\pi}{2}, \frac{\pi}{2}]$, so it is the principal value. The angle $\frac{7\pi}{6}$ has the same sine but lies outside this interval."],
      answer=r"$-\frac{\pi}{6}$",
      errors=[(r"$\frac{7\pi}{6}$", r"Its sine is $-\frac{1}{2}$, but it lies outside $[-\frac{\pi}{2}, \frac{\pi}{2}]$, so it is not the principal value."),
              (r"$\frac{\pi}{6}$", r"Check the sign: $\sin\frac{\pi}{6} = +\frac{1}{2}$.")],
      verify=["eq(asin(-R(1, 2)), -pi/6)", "eq(sin(-pi/6), -R(1, 2))"]),

    q(qid="ex2.1.q13", kind="exercise", page=27, level="easy", assign="b", video=Q153, s_diagram=D_Q13,
      question=r"If $\sin^{-1}x = y$, then" "\n" r"(A) $0 \le y \le \pi$" "\n" r"(B) $-\frac{\pi}{2} \le y \le \frac{\pi}{2}$" "\n"
               r"(C) $0 < y < \pi$" "\n" r"(D) $-\frac{\pi}{2} < y < \frac{\pi}{2}$",
      hints=[r"No branch is mentioned. Which branch is then meant?",
             r"Can $x$ be negative? What must that mean for the sign of $y$?",
             r"Test the extreme inputs $x = 1$ and $x = -1$ and see whether each option allows their angles."],
      steps=[r"No branch is mentioned, so $y = \sin^{-1}x$ is taken on the principal value branch.",
             r"The range of this branch is $[-\frac{\pi}{2}, \frac{\pi}{2}]$.",
             r"Both end values are taken: $\sin^{-1}1 = \frac{\pi}{2}$ and $\sin^{-1}(-1) = -\frac{\pi}{2}$.",
             r"Hence $-\frac{\pi}{2} \le y \le \frac{\pi}{2}$. Options (A) and (C) shut out negative values of $y$, and (D) shuts out the two end values."],
      answer=r"(B) $-\frac{\pi}{2} \le y \le \frac{\pi}{2}$",
      errors=[(r"(D) $-\frac{\pi}{2} < y < \frac{\pi}{2}$", r"The inputs $x = 1$ and $x = -1$ are in the domain and give exactly $\frac{\pi}{2}$ and $-\frac{\pi}{2}$."),
              (r"(A) $0 \le y \le \pi$", r"$[0, \pi]$ is the principal range of $\cos^{-1}$, not of $\sin^{-1}$.")],
      verify=["eq(asin(1), pi/2)", "eq(asin(-1), -pi/2)"]),

    q(qid="ex2.1.q2", kind="exercise", page=26, level="easy", assign="c", video=Q154,
      question=PRINCIPAL + r"$\cos^{-1}\left(\frac{\sqrt{3}}{2}\right)$",
      steps=[r"Let $\cos^{-1}\left(\frac{\sqrt{3}}{2}\right) = y$. Then $\cos y = \frac{\sqrt{3}}{2}$.",
             r"The range of the principal value branch of $\cos^{-1}$ is $[0, \pi]$.",
             r"$\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$ and $\frac{\pi}{6} \in [0, \pi]$."],
      answer=r"$\frac{\pi}{6}$",
      verify=["eq(acos(sqrt(3)/2), pi/6)", "eq(cos(pi/6), sqrt(3)/2)"]),

    q(qid="ex2.1.q5", kind="exercise", page=26, level="medium", assign="a", video=Q155, s_diagram=D_Q5,
      question=PRINCIPAL + r"$\cos^{-1}\left(-\frac{1}{2}\right)$",
      steps=[r"Let $\cos^{-1}\left(-\frac{1}{2}\right) = y$. Then $\cos y = -\frac{1}{2}$ with $y \in [0, \pi]$.",
             r"$\cos\frac{\pi}{3} = \frac{1}{2}$, so $\cos y = -\cos\frac{\pi}{3} = \cos\left(\pi - \frac{\pi}{3}\right) = \cos\frac{2\pi}{3}$.",
             r"$\frac{2\pi}{3}$ lies in $[0, \pi]$, so it is the principal value. The angle $\frac{4\pi}{3}$ has the same cosine but lies outside this interval."],
      answer=r"$\frac{2\pi}{3}$",
      verify=["eq(acos(-R(1, 2)), 2*pi/3)", "eq(cos(2*pi/3), -R(1, 2))"]),

    q(qid="ex2.1.q9", kind="exercise", page=27, level="medium", assign="c", video=Q156, s_diagram=D_Q9,
      question=PRINCIPAL + r"$\cos^{-1}\left(-\frac{1}{\sqrt{2}}\right)$",
      steps=[r"Let $\cos^{-1}\left(-\frac{1}{\sqrt{2}}\right) = y$. Then $\cos y = -\frac{1}{\sqrt{2}}$ with $y \in [0, \pi]$.",
             r"$\cos y = -\cos\frac{\pi}{4} = \cos\left(\pi - \frac{\pi}{4}\right) = \cos\frac{3\pi}{4}$.",
             r"$\frac{3\pi}{4}$ lies in $[0, \pi]$, so it is the principal value. The angle $\frac{5\pi}{4}$ has the same cosine but lies outside this interval."],
      answer=r"$\frac{3\pi}{4}$",
      verify=["eq(acos(-1/sqrt(2)), 3*pi/4)", "eq(cos(3*pi/4), -1/sqrt(2))"]),

    q(qid="ex2.1.q12", kind="exercise", page=27, level="medium", assign="b", video=Q157,
      question="Find the values of the following:\n" r"$\cos^{-1}\left(\frac{1}{2}\right) + 2\sin^{-1}\left(\frac{1}{2}\right)$",
      hints=[r"Work out the two inverse values separately before you add anything.",
             r"Each function has its own principal range. Write both ranges first.",
             r"The factor $2$ multiplies the angle given by $\sin^{-1}$, not the number inside it."],
      steps=[r"$\cos^{-1}\left(\frac{1}{2}\right) = \frac{\pi}{3}$, because $\cos\frac{\pi}{3} = \frac{1}{2}$ and $\frac{\pi}{3} \in [0, \pi]$.",
             r"$\sin^{-1}\left(\frac{1}{2}\right) = \frac{\pi}{6}$, because $\sin\frac{\pi}{6} = \frac{1}{2}$ and $\frac{\pi}{6} \in [-\frac{\pi}{2}, \frac{\pi}{2}]$.",
             r"So $\cos^{-1}\left(\frac{1}{2}\right) + 2\sin^{-1}\left(\frac{1}{2}\right) = \frac{\pi}{3} + 2 \times \frac{\pi}{6} = \frac{2\pi}{3}$."],
      answer=r"$\frac{2\pi}{3}$",
      errors=[(r"$\frac{\pi}{2}$, from $\frac{\pi}{3} + \frac{\pi}{6}$", r"The inverse sine term is multiplied by $2$."),
              (r"$\frac{5\pi}{6}$, from $\cos^{-1}\left(\frac{1}{2}\right) + \sin^{-1}1$", r"$2\sin^{-1}\left(\frac{1}{2}\right)$ is twice an angle. It is not $\sin^{-1}\left(2 \times \frac{1}{2}\right)$.")],
      verify=["eq(acos(R(1, 2)) + 2*asin(R(1, 2)), 2*pi/3)"]),
]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name="Inverse Trigonometric Functions: The Question", sections=["2.1"], kind="framing",
        summary="Why a known trigonometric ratio does not fix one angle, what this chapter does about it, and where the idea came from.",
        concepts=[
            concept(
                name="Which Angle Has This Sine?", role="hook", pages="18, 33", videos=[V101], diagrams=[I101],
                refs=["Introduction", "Historical Note"],
                key_terms=["inverse function", "inverse trigonometric function", "arc sine"],
                blocks=[
                    ("hook", r"A ladder $10$ m long rests against a wall and its top is $7$ m above the ground. If $\theta$ is the angle between the ladder and the ground, then $\sin\theta = 0.7$." "\n"
                             r"Ask a calculator for the angle with sine $0.7$ and it gives you one number. Yet the equation $\sin x = 0.7$ has infinitely many solutions." "\n"
                             "Which angle should be chosen, and why that one?"),
                    ("text", r"A function $f$ has an inverse $f^{-1}$ only when $f$ is one-one and onto. Many functions are not one-one, not onto, or neither, so we cannot speak of their inverses." "\n"
                             "The trigonometric functions are of this kind. Over their natural domains and ranges they are not one-one and onto, so their inverses do not exist."),
                    ("text", "In this chapter you restrict the domains and ranges of the trigonometric functions so that inverses do exist. You study these inverses through their graphs, and then some of their elementary properties.\n"
                             "Inverse trigonometric functions matter beyond this chapter. In calculus they help to define many integrals. They are also used in science and engineering."),
                    ("history", r"The study of trigonometry was first started in India. Aryabhata ($476$ to $550$ A.D.), Brahmagupta ($598$ A.D.), Bhaskara I ($600$ A.D.) and Bhaskara II ($1114$ A.D.) obtained important results. This knowledge went from India to Arabia and from there to Europe. The Greeks had also begun the study, but their approach was clumsy, and when the Indian approach became known it was adopted throughout the world."),
                    ("history", r"The sine of an angle, the forerunner of the modern trigonometric functions, is one of the main contributions of the siddhantas, the Sanskrit astronomical works. Bhaskara I gave formulae for the sines of angles greater than $90^\circ$. A sixteenth century Malayalam work, Yuktibhasa, contains a proof of the expansion of $\sin(A + B)$. Bhaskara II gave exact expressions for sines or cosines of $18^\circ$, $36^\circ$, $54^\circ$ and $72^\circ$."),
                    ("history", r"The symbols $\sin^{-1}x$ and $\cos^{-1}x$, for arc $\sin x$ and arc $\cos x$, were suggested by the astronomer Sir John F. W. Herschel in $1813$." "\n"
                                r"Thales, about $600$ B.C., is linked with problems on heights and distances. He is credited with finding the height of a great pyramid in Egypt by measuring its shadow and the shadow of a staff of known height, and comparing the ratios:" "\n"
                                r"$\frac{H}{S} = \frac{h}{s} = \tan(\text{altitude of the sun})$" "\n"
                                "Here $H$ and $S$ belong to the pyramid, and $h$ and $s$ to the staff. He is also said to have found the distance of a ship at sea using similar triangles. Problems of this kind are found in ancient Indian works too."),
                ],
            ),
        ],
    ),
    topic(
        name="What You Already Know", sections=["2.1", "2.2"],
        objective="Recall the six trigonometric functions and the meaning of an inverse function.",
        summary="The domains and ranges of the six trigonometric functions and the facts about inverse functions that this chapter uses.",
        concepts=[
            concept(
                name="Functions and Their Inverses", role="recall", pages="18 to 19", videos=[V102], diagrams=[I102],
                refs=["Recall: six trigonometric functions", "Recall: inverse of a function"],
                key_terms=["domain", "range", "one-one", "onto", "inverse function"],
                blocks=[
                    ("recall", "Two ideas from earlier work carry this whole chapter: the six trigonometric functions, and the meaning of an inverse function."),
                    ("text", "The six trigonometric functions:\n"
                             r"$\sin : \mathbf{R} \to [-1, 1]$" "\n"
                             r"$\cos : \mathbf{R} \to [-1, 1]$" "\n"
                             r"$\tan : \mathbf{R} - \{x : x = (2n + 1)\frac{\pi}{2}, n \in \mathbf{Z}\} \to \mathbf{R}$" "\n"
                             r"$\cot : \mathbf{R} - \{x : x = n\pi, n \in \mathbf{Z}\} \to \mathbf{R}$" "\n"
                             r"$\sec : \mathbf{R} - \{x : x = (2n + 1)\frac{\pi}{2}, n \in \mathbf{Z}\} \to \mathbf{R} - (-1, 1)$" "\n"
                             r"$\operatorname{cosec} : \mathbf{R} - \{x : x = n\pi, n \in \mathbf{Z}\} \to \mathbf{R} - (-1, 1)$"),
                    ("note", r"The gaps in the domains have a reason. Tangent and secant have $\cos x$ in the denominator, so they fail where $\cos x = 0$. Cotangent and cosecant have $\sin x$ in the denominator, so they fail where $\sin x = 0$."),
                    ("definition", r"Inverse of a function. Let $f : X \to Y$ with $f(x) = y$ be one-one and onto. Then there is a unique function $g : Y \to X$ such that $g(y) = x$, where $x \in X$, $y = f(x)$ and $y \in Y$. The function $g$ is called the inverse of $f$ and is written $f^{-1}$."),
                    ("property", r"The domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$." "\n"
                                 r"$f^{-1}$ is itself one-one and onto, and its inverse is $f$, that is, $(f^{-1})^{-1} = f$." "\n"
                                 r"$(f^{-1} \circ f)(x) = f^{-1}(f(x)) = f^{-1}(y) = x$" "\n"
                                 r"$(f \circ f^{-1})(y) = f(f^{-1}(y)) = f(x) = y$"),
                    ("text", r"In plain words, $f^{-1}$ reads the arrows of $f$ backwards. This is possible only when every element of $Y$ receives exactly one arrow."),
                ],
            ),
        ],
    ),
    topic(
        name="Inverting the Sine Function", sections=["2.2"],
        objective="Restrict sine so that it can be inverted and use the principal value branch of its inverse.",
        summary="Choosing intervals on which sine is one-one and onto, the branches of inverse sine, principal values and the meaning of the symbol.",
        concepts=[
            concept(
                name="Where Can Sine Be Inverted?", role="explore", pages="19", videos=[V103], diagrams=[I103],
                objective=r"Test whether sine restricted to a given interval is one-one and onto $[-1, 1]$.", bloom="Analyse",
                key_terms=["restriction of a domain", "one-one", "onto"],
                blocks=[
                    ("explore", r"Sine has domain $\mathbf{R}$ and range $[-1, 1]$. It is onto $[-1, 1]$, but $\sin 0 = \sin\pi = \sin 2\pi = 0$, so it is far from one-one." "\n"
                                r"To get an inverse we keep only a part of the domain. For each interval below, sketch $y = \sin x$ and record two things: is any value taken twice, and is every value from $-1$ to $1$ taken?" "\n"
                                r"A. $[0, \pi]$" "\n" r"B. $[-\frac{\pi}{2}, \frac{\pi}{2}]$" "\n" r"C. $[0, \frac{\pi}{2}]$" "\n" r"D. $[\frac{\pi}{2}, \frac{3\pi}{2}]$"),
                    ("predict", r"Suppose you have found the intervals in this list that pass both tests. Can you name one more such interval, lying entirely to the left of the origin? Check: $[-\frac{3\pi}{2}, -\frac{\pi}{2}]$ passes, since sine falls steadily from $1$ to $-1$ on it."),
                    ("text", r"What the tests show. On $[0, \pi]$ every value strictly between $0$ and $1$ is taken twice, and negative values are never taken. On $[0, \frac{\pi}{2}]$ no value repeats, but negative values are missing." "\n"
                             r"On $[-\frac{\pi}{2}, \frac{\pi}{2}]$ sine rises steadily from $-1$ to $1$. On $[\frac{\pi}{2}, \frac{3\pi}{2}]$ it falls steadily from $1$ to $-1$. On each of these two, sine is one-one and onto $[-1, 1]$."),
                    ("explore", r"Now open the tool Invertible Windows on the Wave. Check your four verdicts, then drag the two ends of the window and look for other intervals that pass, for sine and for cosine."),
                ],
            ),
            concept(
                name="Inverse Sine and Its Branches", role="formalise", pages="19", videos=[V104], diagrams=[I104],
                objective="Define inverse sine and distinguish its principal value branch from its other branches.", bloom="Understand",
                refs=["D: inverse sine", "D: branch and principal value branch"], misconceptions=["MC2"],
                key_terms=["inverse sine", "arc sine", "branch", "principal value branch"],
                blocks=[
                    ("text", r"The domain of sine is the set of all real numbers and its range is the closed interval $[-1, 1]$. If we restrict the domain to $[-\frac{\pi}{2}, \frac{\pi}{2}]$, sine becomes one-one and onto with range $[-1, 1]$." "\n"
                             r"In fact sine restricted to any of the intervals $[-\frac{3\pi}{2}, -\frac{\pi}{2}]$, $[-\frac{\pi}{2}, \frac{\pi}{2}]$, $[\frac{\pi}{2}, \frac{3\pi}{2}]$ and so on is one-one with range $[-1, 1]$. So an inverse of sine can be defined on each of them."),
                    ("definition", r"The inverse of the sine function is denoted by $\sin^{-1}$ (the arc sine function). So $\sin^{-1}$ is a function whose domain is $[-1, 1]$ and whose range can be any of the intervals $[-\frac{3\pi}{2}, -\frac{\pi}{2}]$, $[-\frac{\pi}{2}, \frac{\pi}{2}]$, $[\frac{\pi}{2}, \frac{3\pi}{2}]$ and so on."),
                    ("definition", r"Corresponding to each such interval we get a branch of $\sin^{-1}$. The branch with range $[-\frac{\pi}{2}, \frac{\pi}{2}]$ is called the principal value branch; the other intervals, taken as range, give other branches." "\n"
                                   r"When we refer to the function $\sin^{-1}$, we take it to be" "\n"
                                   r"$\sin^{-1} : [-1, 1] \to [-\frac{\pi}{2}, \frac{\pi}{2}]$"),
                    ("property", r"From the definition of an inverse function:" "\n"
                                 r"$\sin(\sin^{-1}x) = x$ if $-1 \le x \le 1$" "\n"
                                 r"$\sin^{-1}(\sin x) = x$ if $-\frac{\pi}{2} \le x \le \frac{\pi}{2}$" "\n"
                                 r"In other words, if $y = \sin^{-1}x$, then $\sin y = x$."),
                    ("text", r"In plain words, $\sin^{-1}x$ is the one angle in the chosen interval whose sine is $x$. Change the interval and the angle may change. Take $x = 0$:" "\n"
                             r"on the branch with range $[-\frac{3\pi}{2}, -\frac{\pi}{2}]$, $\sin^{-1}0 = -\pi$;" "\n"
                             r"on the principal value branch, $\sin^{-1}0 = 0$;" "\n"
                             r"on the branch with range $[\frac{\pi}{2}, \frac{3\pi}{2}]$, $\sin^{-1}0 = \pi$."),
                    ("watch_for", r"$\sin\pi = 0$ does not make $\pi$ the value of $\sin^{-1}0$ on the principal value branch. The angle $\pi$ lies outside $[-\frac{\pi}{2}, \frac{\pi}{2}]$, so there $\sin^{-1}0 = 0$."),
                ],
            ),
            concept(
                name="Principal Value and the Symbol", role="understand", pages="19, 26", videos=[V105], diagrams=[I105],
                objective=r"Find the principal value of an inverse sine and distinguish $\sin^{-1}x$ from $(\sin x)^{-1}$.", bloom="Apply",
                refs=["D: principal value", "Note: inverse is not reciprocal", "Note: principal branch by default"],
                misconceptions=["MC1", "MC2"],
                key_terms=["principal value", "reciprocal"],
                blocks=[
                    ("definition", "The value of an inverse trigonometric function that lies in the range of its principal value branch is called the principal value of that inverse trigonometric function."),
                    ("note", "Whenever no branch of an inverse trigonometric function is mentioned, we mean its principal value branch."),
                    ("note", r"$\sin^{-1}x$ should not be confused with $(\sin x)^{-1}$. In fact $(\sin x)^{-1} = \frac{1}{\sin x}$, a ratio, while $\sin^{-1}x$ is an angle. The same holds for the other trigonometric functions."),
                    ("text", r"A method for the principal value of $\sin^{-1}k$, where $-1 \le k \le 1$:" "\n"
                             r"Put $y = \sin^{-1}k$ and rewrite this as $\sin y = k$." "\n"
                             r"Write the range: $y \in [-\frac{\pi}{2}, \frac{\pi}{2}]$." "\n"
                             "Find the angle in that range with the required sine. There is only one, because sine is one-one there."),
                    ("teaching_example", r"Partly worked. Find the principal value of $\sin^{-1}\left(-\frac{\sqrt{3}}{2}\right)$." "\n"
                                         r"Step 1: let $y = \sin^{-1}\left(-\frac{\sqrt{3}}{2}\right)$, so $\sin y =$ ____." "\n"
                                         "Step 2: $y$ must lie in the interval ____.\n"
                                         r"Step 3: the acute angle with sine $\frac{\sqrt{3}}{2}$ is ____." "\n"
                                         r"Step 4: since $\sin(-t) = -\sin t$, we get $y =$ ____." "\n"
                                         r"Check: $\sin y = -\frac{\sqrt{3}}{2}$; the interval is $[-\frac{\pi}{2}, \frac{\pi}{2}]$; the acute angle is $\frac{\pi}{3}$; so $y = -\frac{\pi}{3}$."),
                    ("watch_for", r"$\sin^{-1}1 = \frac{\pi}{2} \approx 1.57$, but $(\sin 1)^{-1} = \frac{1}{\sin 1} \approx 1.19$, where $\sin 1$ is the sine of $1$ radian. The two symbols mean different things."),
                    ("explore", r"Now open the tool The Angle Behind a Reading. Move the reading of the swinging arm, note which angle each mount reports for positive and negative readings, then step the reading evenly and compare the turns. The second mount reads inverse cosine, which the later cosine cards take up in full."),
                ],
            ),
        ],
    ),
    topic(
        name="The Graph of Inverse Sine", sections=["2.2"],
        objective="Obtain the graph of inverse sine from the graph of sine and read its features.",
        summary="Interchanging coordinates gives the graph of an inverse, which is the mirror image of the original graph in the line y = x.",
        concepts=[
            concept(
                name="Swapping Coordinates Draws the Inverse", role="derive", pages="19 to 20", videos=[V106], diagrams=[I106],
                objective=r"Prove that the graph of an inverse function is the mirror image of the original graph in the line $y = x$.", bloom="Analyse",
                refs=["Derivation: inverse graph by swapping axes", "Remark: mirror image in y = x"],
                key_terms=["reflection", "line y = x", "interchanging axes"],
                blocks=[
                    ("text", r"Sine sends $\frac{\pi}{2}$ to $1$, and inverse sine sends $1$ back to $\frac{\pi}{2}$. So each point of one graph has a partner on the other. This simple fact draws the whole inverse graph."),
                    ("derivation", r"If $y = f(x)$ is an invertible function, then $x = f^{-1}(y)$." "\n"
                                   r"Suppose $(a, b)$ lies on the graph of $f$. This says $b = f(a)$." "\n"
                                   r"Then $a = f^{-1}(b)$, so $(b, a)$ lies on the graph of $f^{-1}$." "\n"
                                   r"The steps also run backwards, so the graph of $f^{-1}$ consists exactly of the swapped points." "\n"
                                   r"Hence, with sine restricted to $[-\frac{\pi}{2}, \frac{\pi}{2}]$, the graph of $y = \sin^{-1}x$ is obtained from the graph of $y = \sin x$ by interchanging the $x$ and $y$ axes."),
                    ("remark", r"The graph of an inverse function is the mirror image, that is the reflection, of the graph of the original function in the line $y = x$."),
                    ("proof", r"Why the mirror is $y = x$. Take $P(a, b)$ and $Q(b, a)$ with $a \neq b$." "\n"
                              r"The midpoint of $PQ$ is $\left(\frac{a + b}{2}, \frac{a + b}{2}\right)$, which lies on $y = x$." "\n"
                              r"The slope of $PQ$ is $\frac{a - b}{b - a} = -1$. The line $y = x$ has slope $1$, and $1 \times (-1) = -1$, so $PQ$ is perpendicular to it." "\n"
                              r"So $y = x$ is the perpendicular bisector of $PQ$, which means that $Q$ is the image of $P$. If $a = b$, the point lies on the line and stays where it is."),
                    ("teaching_example", r"The point $\left(\frac{\pi}{3}, \frac{\sqrt{3}}{2}\right)$ lies on $y = \sin x$, and $\frac{\pi}{3}$ is in $[-\frac{\pi}{2}, \frac{\pi}{2}]$. So $\left(\frac{\sqrt{3}}{2}, \frac{\pi}{3}\right)$ lies on the principal value branch of $y = \sin^{-1}x$."),
                    ("predict", r"An invertible function $f$ has $f(0) = 4$ and $f(4) = 0$. Can the graphs of $f$ and $f^{-1}$ meet at a point that is not on the line $y = x$? Check: yes. Swapping gives $f^{-1}(4) = 0$ and $f^{-1}(0) = 4$, so both graphs pass through $(0, 4)$, which is not on $y = x$."),
                ],
            ),
            concept(
                name="Reading the Inverse Sine Graph", role="understand", pages="19 to 20", videos=[V107], diagrams=[I107],
                objective="Sketch the graph of inverse sine and read its domain, range and principal value branch from it.", bloom="Apply",
                refs=["Graph: inverse sine"],
                key_terms=["graph", "principal value branch", "domain", "range"],
                blocks=[
                    ("text", r"Interchange the axes of $y = \sin x$. The wave that ran along the $x$ axis now runs up and down the $y$ axis. This curve is the set of all points with $x = \sin y$."),
                    ("text", r"The whole curve is not the graph of a function: one value of $x$ in $[-1, 1]$ meets it at infinitely many heights. A branch is one piece of it, cut out by choosing a range. The thick, or dark, portion with $-\frac{\pi}{2} \le y \le \frac{\pi}{2}$ is the principal value branch. It is the graph of $y = \sin^{-1}x$."),
                    ("property", r"Reading the principal value branch:" "\n"
                                 r"the domain is $[-1, 1]$ and the range is $[-\frac{\pi}{2}, \frac{\pi}{2}]$;" "\n"
                                 r"it passes through $(-1, -\frac{\pi}{2})$, $(0, 0)$ and $(1, \frac{\pi}{2})$;" "\n"
                                 r"it rises from left to right, because sine rises on $[-\frac{\pi}{2}, \frac{\pi}{2}]$;" "\n"
                                 r"it is steepest near $x = -1$ and $x = 1$, because the sine curve is flat near $-\frac{\pi}{2}$ and $\frac{\pi}{2}$."),
                    ("note", r"Drawn on the same axes with equal units, $y = \sin x$ and $y = \sin^{-1}x$ are mirror images in the line $y = x$."),
                    ("predict", r"Think of the branch whose range is $[\frac{3\pi}{2}, \frac{5\pi}{2}]$. Does it rise or fall from left to right, and what are its end points? Check: it rises, from $(-1, \frac{3\pi}{2})$ to $(1, \frac{5\pi}{2})$, because sine rises on $[\frac{3\pi}{2}, \frac{5\pi}{2}]$."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg1"], summary="Finding a principal value of inverse sine."),
    qtopic(group="Exercise 2.1", qids=["ex2.1.q1", "ex2.1.q13"],
           summary="A principal value with a negative input and the range of the principal value branch of inverse sine."),
    topic(
        name="Inverting the Cosine Function", sections=["2.2"],
        objective="Restrict cosine so that it can be inverted and use the principal value branch of its inverse.",
        summary="The branches of inverse cosine, its principal value branch and principal values, and its graph.",
        concepts=[
            concept(
                name="Inverse Cosine and Its Branches", role="formalise", pages="20 to 21", videos=[V108], diagrams=[I108],
                objective="Define inverse cosine and find its principal values for positive and negative inputs.", bloom="Apply",
                refs=["D: inverse cosine"], misconceptions=["MC3"],
                key_terms=["inverse cosine", "arc cosine", "principal value branch"],
                blocks=[
                    ("explore", r"Cosine also has domain $\mathbf{R}$ and range $[-1, 1]$. The interval $[-\frac{\pi}{2}, \frac{\pi}{2}]$ served sine. Explain why it cannot serve cosine: give two different angles in it with the same cosine, and a value in $[-1, 1]$ that cosine never takes there."),
                    ("text", r"If we restrict the domain of cosine to $[0, \pi]$, it becomes one-one and onto with range $[-1, 1]$. In fact cosine restricted to any of the intervals $[-\pi, 0]$, $[0, \pi]$, $[\pi, 2\pi]$ and so on is bijective with range $[-1, 1]$. So its inverse can be defined on each of them."),
                    ("definition", r"The inverse of the cosine function is denoted by $\cos^{-1}$ (the arc cosine function). It is a function whose domain is $[-1, 1]$ and whose range can be any of the intervals $[-\pi, 0]$, $[0, \pi]$, $[\pi, 2\pi]$ and so on. Each such interval gives a branch of $\cos^{-1}$. The branch with range $[0, \pi]$ is the principal value branch:" "\n"
                                   r"$\cos^{-1} : [-1, 1] \to [0, \pi]$"),
                    ("text", r"On this branch, $y = \cos^{-1}x$ means that $\cos y = x$ and $0 \le y \le \pi$. A positive $x$ gives $y$ in $[0, \frac{\pi}{2})$. A negative $x$ gives $y$ in $(\frac{\pi}{2}, \pi]$, because in $[0, \pi]$ cosine is negative only there."),
                    ("teaching_example", r"Partly worked. Find the principal value of $\cos^{-1}\left(-\frac{\sqrt{3}}{2}\right)$." "\n"
                                         r"Step 1: let $y = \cos^{-1}\left(-\frac{\sqrt{3}}{2}\right)$, so $\cos y =$ ____ with $y$ in ____." "\n"
                                         r"Step 2: $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$." "\n"
                                         r"Step 3: use $\cos(\pi - t) = -\cos t$ to get $y =$ ____." "\n"
                                         r"Check: $\cos y = -\frac{\sqrt{3}}{2}$ with $y$ in $[0, \pi]$, and $y = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$."),
                    ("watch_for", r"A negative input does not give a negative angle here. $\cos^{-1}(-1) = \pi$. It is not $-\pi$, which lies outside the range $[0, \pi]$."),
                ],
            ),
            concept(
                name="Reading the Inverse Cosine Graph", role="understand", pages="21", videos=[V109], diagrams=[I109],
                objective="Sketch the graph of inverse cosine and compare it with the graph of inverse sine.", bloom="Analyse",
                refs=["Graph: inverse cosine"],
                key_terms=["graph", "decreasing", "principal value branch"],
                blocks=[
                    ("text", r"The graph of $y = \cos^{-1}x$ is drawn in the same way as that of $y = \sin^{-1}x$: interchange the coordinates on $y = \cos x$." "\n"
                             r"$(0, 1)$ becomes $(1, 0)$." "\n"
                             r"$(\frac{\pi}{2}, 0)$ becomes $(0, \frac{\pi}{2})$." "\n"
                             r"$(\pi, -1)$ becomes $(-1, \pi)$."),
                    ("text", r"The full curve $x = \cos y$ winds up and down the $y$ axis. The thick portion with $0 \le y \le \pi$ is the principal value branch."),
                    ("property", r"On the principal value branch the domain is $[-1, 1]$ and the range is $[0, \pi]$. The graph falls from $(-1, \pi)$ to $(1, 0)$, crosses the $y$ axis at $(0, \frac{\pi}{2})$, and never goes below the $x$ axis."),
                    ("text", r"Compare the two graphs. The graph of $\sin^{-1}$ rises and takes negative values for negative $x$. The graph of $\cos^{-1}$ falls and is never negative. Both exist only for $-1 \le x \le 1$."),
                    ("predict", r"On the branch of $\cos^{-1}$ with range $[2\pi, 3\pi]$, does the value rise or fall as $x$ increases, and what are the end points? Check: it falls, from $(-1, 3\pi)$ to $(1, 2\pi)$, because cosine falls on $[2\pi, 3\pi]$."),
                ],
            ),
        ],
    ),
    qtopic(group="Exercise 2.1", qids=["ex2.1.q2", "ex2.1.q5", "ex2.1.q9", "ex2.1.q12"],
           summary="Principal values of inverse cosine and a sum that uses both inverse cosine and inverse sine."),
    topic(
        name="Look Back: Inverse Sine and Cosine", sections=["2.1", "2.2"],
        objective="Summarise inverse sine and inverse cosine and test yourself against common errors.",
        summary="The key facts, three common errors with counter examples, and a self check.",
        concepts=[
            concept(
                name="Key Ideas on Two Inverses", role="reflect", pages="18 to 21, 26", videos=[V110], diagrams=[I110],
                misconceptions=["MC1", "MC2", "MC3"],
                key_terms=["principal value branch", "principal value"],
                blocks=[
                    ("summary", r"A trigonometric function is inverted only after its domain is restricted so that it is one-one and onto." "\n"
                                r"$\sin^{-1} : [-1, 1] \to [-\frac{\pi}{2}, \frac{\pi}{2}]$ and $\cos^{-1} : [-1, 1] \to [0, \pi]$ are the principal value branches." "\n"
                                "Other suitable intervals, taken as range, give other branches.\n"
                                "The principal value is the value that lies in the principal range.\n"
                                r"The graph of an inverse is the mirror image of the restricted graph in the line $y = x$."),
                    ("watch_for", r"Error: $\sin^{-1}x$ means $\frac{1}{\sin x}$." "\n"
                                  r"Counter example: $\sin^{-1}1 = \frac{\pi}{2} \approx 1.57$, but $\frac{1}{\sin 1} \approx 1.19$."),
                    ("watch_for", r"Error: every angle whose sine is $x$ is a value of $\sin^{-1}x$ on the principal value branch." "\n"
                                  r"Counter example: $\sin\pi = 0$, but $\sin^{-1}0 = 0$ and not $\pi$, because $\pi$ lies outside $[-\frac{\pi}{2}, \frac{\pi}{2}]$."),
                    ("watch_for", r"Error: a negative input always gives a negative angle, so $\cos^{-1}(-x) = -\cos^{-1}x$." "\n"
                                  r"Counter example: $\cos^{-1}(-1) = \pi$. It is not $-\pi$, which lies outside $[0, \pi]$."),
                    ("checklist", "I can explain why sine and cosine must be restricted before they are inverted.\n"
                                  r"I can state the domain and the principal range of $\sin^{-1}$ and of $\cos^{-1}$." "\n"
                                  "I can find a principal value and justify it with the range.\n"
                                  "I can sketch both inverse graphs and mark their end points.\n"
                                  r"I can say why $\sin^{-1}x$ is not a reciprocal."),
                ],
            ),
        ],
    ),
]

MODULE = module(
    mid="M1", title="Inverting Sine and Cosine", short="Inverse Sine and Cosine", sections="2.1, 2.2",
    pages="18 to 21, 26, 27, 33",
    summary="Why trigonometric functions need restricted domains before they can be inverted, the branches and principal value branches of inverse sine and inverse cosine, principal values, the meaning of the symbol, and the graphs obtained by interchanging coordinates.",
    objectives=[
        "Explain why sine and cosine must be restricted before they can be inverted.",
        r"Define $\sin^{-1}$ and $\cos^{-1}$ with their domains, branches and principal value branches.",
        "Find principal values of inverse sine and inverse cosine and evaluate expressions built from them.",
        r"Distinguish $\sin^{-1}x$ from $(\sin x)^{-1}$.",
        "Sketch the graphs of inverse sine and inverse cosine as mirror images of restricted graphs.",
    ],
    success=[
        r"I can say why $[-\frac{\pi}{2}, \frac{\pi}{2}]$ suits sine and $[0, \pi]$ suits cosine.",
        "I can find the principal value of an inverse sine or an inverse cosine and justify it.",
        "I can say which branch a given value belongs to.",
        "I can sketch both inverse graphs and mark their end points.",
    ],
    minutes=150,
    recall=[
        ("What two properties must a function have for its inverse to exist?", "It must be one-one and onto.", "Class 12, Chapter 1"),
        (r"For $f(x) = 3x - 2$ on $\mathbf{R}$, find $f^{-1}(x)$.", r"$f^{-1}(x) = \frac{x + 2}{3}$", "Class 12, Chapter 1"),
        (r"Write $\sin(\pi - t)$ and $\cos(\pi - t)$ in terms of $t$.", r"$\sin t$ and $-\cos t$", "Class 11"),
    ],
    progression={
        "Hook": ("A ladder gives a known sine, but infinitely many angles share it.", "Video C2-V101"),
        "Recall": ("Inverse functions and the six trigonometric functions; three retrieval questions.", "Recall card and video C2-V102"),
        "Explore": ("Students test four intervals to see where sine can be inverted.", "Card: Where Can Sine Be Inverted?, video C2-V103"),
        "Understand": ("Branches, principal values and the meaning of the symbol on the unit circle and the graph.", "Videos C2-V104 and C2-V105"),
        "Formalise": ("Definitions of inverse sine, branch, principal value branch, principal value and inverse cosine.", "Teaching cards on inverse sine and inverse cosine"),
        "Derive and Prove": (r"Swapped points lie on the inverse graph; midpoint and slope prove the reflection in $y = x$.", "Card: Swapping Coordinates Draws the Inverse, video C2-V106"),
        "Apply": ("Graphs of both inverses and the solved example on a principal value.", "Videos C2-V107, C2-V108, C2-V109 and C2-V151"),
        "Practise": ("Principal values, a range question and a combined value.", "Exercise 2.1 questions 1, 2, 5, 9, 12 and 13"),
        "Challenge": ("Choosing the correct range with its end points, and a sum that needs two different ranges.", "Exercise 2.1 questions 12 and 13"),
        "Reflect": ("Key facts and three errors with counter examples.", "Look Back card, video C2-V110"),
    },
    misconceptions=["MC1", "MC2", "MC3"],
    topics=TOPICS,
    questions=QUESTIONS,
    diagram_decisions={
        "eg1": ("none", "none", "TEXT_SUFFICIENT: one positive value read from known sine values."),
        "ex2.1.q1": ("none", "optional", "HIGHLIGHT_MEANING: for a negative input the unit circle shows which of two angles lies in the principal range."),
        "ex2.1.q13": ("none", "optional", "GRAPH_CHART: solid end points of the branch show why the interval is closed."),
        "ex2.1.q2": ("none", "none", "TEXT_SUFFICIENT: one positive value read from known cosine values."),
        "ex2.1.q5": ("none", "optional", "HIGHLIGHT_MEANING: for a negative input the unit circle shows which of two angles lies in the principal range."),
        "ex2.1.q9": ("none", "optional", "HIGHLIGHT_MEANING: for a negative input the unit circle shows which of two angles lies in the principal range."),
        "ex2.1.q12": ("none", "none", "TEXT_SUFFICIENT: two standard values are added; the algebra is complete."),
    },
)
