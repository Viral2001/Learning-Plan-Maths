# -*- coding: utf-8 -*-
"""M4: Implicit and Inverse Trigonometric Derivatives (5.3.2, 5.3.3, pages 122 to 125)."""
from dsl import module, topic, qtopic, concept, q, video, diagram, concept_image

SOLVED = "Solved examples and problem-solving methods"
RECAP = "Concept recap and misconception correction"
CONCEPT = "Concept explanation"
GRAPH = "Graphical or geometrical visualisation"
DERIVE = "Mathematical derivations and proofs"
NONE = ["none: concept only"]

FIND = r"Find $\frac{dy}{dx}$ in the following:" "\n"

# ------------------------------------------------------------------ concept images
I_HOOK = concept_image(
    title="One relation opens up, the other stays closed",
    description=r"Two graphs side by side. The first is the straight line $x - y - \pi = 0$, rewritten as $y = x - \pi$. The second is the curve $x + \sin xy - y = 0$ near the origin, with the slope at the origin marked as unknown.",
    spec="White background, 16:9, two panels side by side separated by a thin grey (#6B7280) line. Left panel: heading 'x − y − π = 0' at the top. Axes with x from −1 to 5 and y from −4 to 2, equal units, axis names 'x' and 'y', origin 'O', one tick labelled 'π' on the x axis at 3.14 and one tick labelled '−π' on the y axis at −3.14. A straight blue (#0072B2) line through (0, −3.14) and (3.14, 0), extended to the edges of the axes. Under the panel the text 'y = x − π' in green #009E73. Right panel: heading 'x + sin xy − y = 0'. Axes with x from −1 to 1 and y from −1 to 2, axis names 'x' and 'y', origin 'O', ticks labelled '−1' and '1' on the x axis and '−1', '1' and '2' on the y axis. A smooth orange (#E69F00) curve through (−1, −0.51), (−0.8, −0.45), (−0.6, −0.38), (−0.4, −0.29), (−0.2, −0.17), (0, 0), (0.2, 0.25), (0.4, 0.66), (0.6, 1.31), (0.8, 1.79), (1, 1.93). A pink (#CC79A7) dot at the origin with a leader line to the tag 'slope = ?'. Under the panel the text 'y = ?'.",
    labels=["x − y − π = 0", "y = x − π", "x + sin xy − y = 0", "y = ?", "slope = ?", "x", "y", "O", "π", "−π",
            "−1", "1", "2"],
    context=r"$x - y - \pi = 0$ gives $y = x - \pi$. For $|x| < 1$ the relation $x + \sin xy - y = 0$ has exactly one $y$ for each $x$, because $1 - x\cos xy > 0$; the listed points were found numerically.",
    alt="A straight line with its explicit formula beside a curve through the origin that has no simple formula.",
    checks=["The line passes through (π, 0) and (0, −π)", "The curve passes through the origin and rises from left to right",
            "No tangent line is drawn on the curve"],
    must_not_show=["a tangent line at the origin", "a numerical value of the slope at the origin"],
)

I_EXPLICIT = concept_image(
    title="One equation, two explicit functions",
    description=r"The circle $x^2 + y^2 = 25$ with its upper half drawn in one colour and labelled $y = \sqrt{25 - x^2}$, and its lower half in another colour labelled $y = -\sqrt{25 - x^2}$.",
    spec="White background, 16:9. Centred axes with equal units, x and y from −6 to 6, axis names 'x' and 'y', origin 'O', ticks labelled '−5' and '5' on both axes. Draw a circle of radius 5 centred at the origin. The upper half, from (−5, 0) over (0, 5) to (5, 0), is blue (#0072B2) with the tag 'y = √(25 − x²)' beside it at the upper right. The lower half, from (−5, 0) under (0, −5) to (5, 0), is orange (#E69F00) with the tag 'y = −√(25 − x²)' at the lower right. At the top left, in ink #2B2B2B, the equation 'x² + y² = 25'.",
    labels=["x² + y² = 25", "y = √(25 − x²)", "y = −√(25 − x²)", "x", "y", "O", "−5", "5"],
    context=r"Solving $x^2 + y^2 = 25$ for $y$ gives $y = \pm\sqrt{25 - x^2}$ for $-5 \le x \le 5$.",
    alt="A circle of radius five split into an upper function and a lower function.",
    checks=["The circle has radius 5 and centre at the origin", "The blue half lies above the x axis",
            "The orange half lies below the x axis"],
)

I_YTERM = concept_image(
    title="How fast does y squared change with x?",
    description=r"A two stage chain: $x$ feeds $y = 3x$, and $y$ is then squared. The rate of each stage and the overall rate are left as question marks.",
    spec="White background, 16:9. Three rounded boxes in a horizontal row containing 'x', 'y' and 'y²', outlined blue #0072B2, orange #E69F00 and pink #CC79A7. An arrow from the first box to the second with the tag 'y = 3x' above it and 'rate ?' below it. An arrow from the second box to the third with the tag 'square' above it and 'rate ?' below it. A long curved grey (#6B7280) arrow from the first box to the third, passing underneath, tagged 'overall rate ?'. Text in ink #2B2B2B.",
    labels=["x", "y", "y²", "y = 3x", "square", "rate ?", "overall rate ?"],
    context=r"With $y = 3x$: the first rate is $3$, the second is $2y$, and the overall rate is $18x = 2y \cdot 3$. The card asks the student to find this, so no rate is written.",
    alt="A chain from x to y to y squared with the three rates of change left unknown.",
    checks=["No numerical rate or formula for a rate appears", "The long arrow starts at x and ends at y squared"],
    must_not_show=["the product of the two rates", "any derivative formula"],
)

I_METHOD = concept_image(
    title="Four steps from a relation to its slope",
    description=r"A flow of four steps for implicit differentiation, with a short list showing what typical terms become when differentiated with respect to $x$.",
    spec="White background, 16:9. Upper half: four rounded boxes in a row joined by grey (#6B7280) arrows, with the texts 'differentiate both sides', 'chain rule on y terms', 'collect dy/dx' and 'divide: divisor ≠ 0', outlined blue #0072B2, orange #E69F00, pink #CC79A7 and green #009E73. Lower half: a two column list, left column the term, right column its derivative with respect to x, joined by short arrows, with the rows 'y²' and '2y dy/dx'; 'sin y' and 'cos y dy/dx'; 'xy' and 'y + x dy/dx'; 'constant' and '0'. The factor 'dy/dx' is written in pink #CC79A7. All other text in ink #2B2B2B.",
    labels=["differentiate both sides", "chain rule on y terms", "collect dy/dx", "divide: divisor ≠ 0", "y²",
            "2y dy/dx", "sin y", "cos y dy/dx", "xy", "y + x dy/dx", "constant", "0"],
    context=r"$\frac{d}{dx}y^2 = 2y\frac{dy}{dx}$, $\frac{d}{dx}\sin y = \cos y\frac{dy}{dx}$, $\frac{d}{dx}(xy) = y + x\frac{dy}{dx}$, and constants differentiate to $0$.",
    alt="A four step flow for implicit differentiation above a short list of terms and their derivatives.",
    checks=["The four steps read from left to right in the order differentiate, chain rule, collect, divide",
            "The derivative of xy shows two terms"],
)

I_MIRROR = concept_image(
    title="Reflection turns a slope upside down",
    description=r"The graph of $y = \sin x$ between $-\frac{\pi}{2}$ and $\frac{\pi}{2}$, the line $y = x$ and the mirror graph $y = \sin^{-1} x$, with a short tangent at a pair of mirrored points. One slope is given and the other is a question mark.",
    spec="White background, 16:9. Axes with equal units, x and y from −1.8 to 1.8, axis names 'x' and 'y', origin 'O'. Tick marks at −1.57, −1, 1 and 1.57 on both axes, labelled '−π/2', '−1', '1', 'π/2'. The curve y = sin x for x from −1.57 to 1.57 in blue #0072B2, tagged 'y = sin x'. The line y = x dashed in grey #6B7280, tagged 'y = x'. The mirror curve of the blue one in the dashed line, running from (−1, −1.57) to (1, 1.57), in orange #E69F00, tagged 'y = sin⁻¹ x'. A pink (#CC79A7) dot at (0.52, 0.5) on the blue curve, labelled '(π/6, 1/2)', with a short straight tangent segment of slope 0.87 and the tag 'slope √3/2'. A pink dot at (0.5, 0.52) on the orange curve, labelled '(1/2, π/6)', with a short tangent segment of slope 1.15 and the tag 'slope ?'. Offset the two labels to opposite sides of the dashed line so that they do not overlap.",
    labels=["y = sin x", "y = sin⁻¹ x", "y = x", "(π/6, 1/2)", "(1/2, π/6)", "slope √3/2", "slope ?", "x", "y",
            "O", "−π/2", "−1", "1", "π/2"],
    context=r"$\sin\frac{\pi}{6} = \frac{1}{2}$ and the slope of sine there is $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2} \approx 0.87$. The mirrored tangent has the reciprocal slope, which the card asks the student to find, so it is not written.",
    alt="The sine curve and its mirror image in the line y equals x, with tangents at a pair of mirrored points.",
    checks=["The two curves are reflections of each other in the dashed line",
            "The orange curve ends at x = −1 and x = 1", "Both curves pass through the origin"],
    must_not_show=["the value of the slope on the orange curve"],
)

I_COSTAN = concept_image(
    title="Two triangles behind two derivatives",
    description=r"A right triangle with $\cos y = x$ and a right triangle with $\tan y = x$, drawn for an acute angle $y$, each with its third side and the matching derivative.",
    spec="White background, 16:9, two right triangles side by side, drawn for an acute angle. Left triangle: heading 'x = cos y'. Angle marked 'y' at the lower left, adjacent side along the bottom labelled 'x', hypotenuse labelled '1', vertical side labelled '√(1 − x²)' in pink #CC79A7, right angle marked at the lower right. Under it the line 'derivative of cos⁻¹ x: −1/√(1 − x²)' in green #009E73. Right triangle: heading 'x = tan y'. Angle marked 'y' at the lower left, adjacent side labelled '1', vertical side labelled 'x', hypotenuse labelled '√(1 + x²)' in pink #CC79A7, right angle marked at the lower right. Under it the line 'derivative of tan⁻¹ x: 1/(1 + x²)' in green #009E73. At the bottom centre, small grey (#6B7280) text 'drawn for an acute angle y'. Sides in blue #0072B2.",
    labels=["x = cos y", "x = tan y", "y", "x", "1", "√(1 − x²)", "√(1 + x²)",
            "derivative of cos⁻¹ x: −1/√(1 − x²)", "derivative of tan⁻¹ x: 1/(1 + x²)", "drawn for an acute angle y"],
    context=r"Left: $\sin y = \sqrt{1 - x^2}$, and $\frac{dy}{dx} = -\frac{1}{\sin y}$. Right: $\sec^2 y = 1 + x^2$, and $\frac{dy}{dx} = \frac{1}{\sec^2 y}$.",
    alt="Two right triangles that give the third side needed for the derivatives of inverse cosine and inverse tangent.",
    checks=["In the left triangle the hypotenuse is 1", "In the right triangle the adjacent side is 1",
            "The derivative of inverse cosine carries a minus sign"],
)

I_BRANCH = concept_image(
    title="Inverse sine of sine is a zigzag",
    description=r"The graph of $y = \sin^{-1}(\sin t)$ for $t$ from $-\pi$ to $2\pi$. Only the middle piece coincides with $y = t$. The point at $t = \frac{5\pi}{6}$ has height $\frac{\pi}{6}$.",
    spec="White background, 16:9. Horizontal axis 't' from −π to 2π with ticks labelled '−π', '−π/2', 'π/2', 'π', '3π/2', '2π' and origin 'O'. Vertical axis 'y' from −2 to 2 with ticks labelled 'π/2' at 1.57 and '−π/2' at −1.57. Draw straight segments joining, in order, (−π, 0), (−π/2, −π/2), (0, 0), (π/2, π/2), (π, 0), (3π/2, −π/2), (2π, 0), in blue #0072B2, with the segment from (−π/2, −π/2) to (π/2, π/2) thicker and green #009E73 and tagged 'principal branch'. A pink (#CC79A7) dot at (5π/6, π/6) with a dashed grey (#6B7280) vertical line to the t axis, tagged '5π/6', and a dashed horizontal line to the y axis, tagged 'π/6'. Title 'y = sin⁻¹(sin t)' at the top left.",
    labels=["y = sin⁻¹(sin t)", "principal branch", "t", "y", "O", "−π", "−π/2", "π/2", "π", "3π/2", "2π", "5π/6",
            "π/6"],
    context=r"$\sin^{-1}(\sin t) = t$ on $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ and $\pi - t$ on $\left[\frac{\pi}{2}, \frac{3\pi}{2}\right]$; at $t = \frac{5\pi}{6}$ this is $\frac{\pi}{6}$.",
    alt="A zigzag graph that rises and falls between minus half pi and half pi, with one point marked.",
    checks=["The graph never goes above π/2 or below −π/2", "The marked point has height π/6, one third of the peak height",
            "The segment between π/2 and 3π/2 slopes downwards"],
)

I_SUBST = concept_image(
    title="Match the form, then choose the substitution",
    description=r"A three column chart pairing algebraic forms inside an inverse trigonometric function with a substitution and the multiple angle it produces.",
    spec="White background, 16:9. A table of three columns with headings 'inside the inverse', 'put' and 'it becomes', headings in ink #2B2B2B with a grey (#6B7280) rule below. Five rows: '2x / (1 + x²)', 'x = tan θ', 'sin 2θ'; '(1 − x²) / (1 + x²)', 'x = tan θ', 'cos 2θ'; '(3x − x³) / (1 − 3x²)', 'x = tan θ', 'tan 3θ'; '3x − 4x³', 'x = sin θ', 'sin 3θ'; '2x² − 1', 'x = cos θ', 'cos 2θ'. First column blue #0072B2, second column orange #E69F00, third column green #009E73. Under the table, in pink #CC79A7, 'then check the interval of the new angle'.",
    labels=["inside the inverse", "put", "it becomes", "2x / (1 + x²)", "x = tan θ", "sin 2θ", "(1 − x²) / (1 + x²)",
            "cos 2θ", "(3x − x³) / (1 − 3x²)", "tan 3θ", "3x − 4x³", "x = sin θ", "sin 3θ", "2x² − 1", "x = cos θ",
            "then check the interval of the new angle"],
    context=r"$\sin 2\theta = \frac{2\tan\theta}{1 + \tan^2\theta}$, $\cos 2\theta = \frac{1 - \tan^2\theta}{1 + \tan^2\theta}$, $\tan 3\theta = \frac{3\tan\theta - \tan^3\theta}{1 - 3\tan^2\theta}$, $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$, $\cos 2\theta = 2\cos^2\theta - 1$.",
    alt="A chart of five algebraic forms, the substitution for each and the resulting multiple angle.",
    checks=["Each row pairs a form with the identity that holds for that substitution",
            "The reminder about the interval is the last line"],
)

I_LOOK = concept_image(
    title="Implicit and inverse derivatives on one sheet",
    description=r"A concept map with the chain rule at the centre, linked to implicit differentiation, the three inverse trigonometric derivatives and simplification by substitution with an interval.",
    spec="White background, 16:9. Central rounded box 'chain rule' in pink #CC79A7. Four boxes around it, each joined by a grey (#6B7280) line. Top left (blue #0072B2): 'relation in x and y: terms in y carry dy/dx'. Top right (orange #E69F00): 'inverse function: write x = f(y), then differentiate'. Bottom left (green #009E73): three short lines 'sin⁻¹ x: 1/√(1 − x²)', 'cos⁻¹ x: −1/√(1 − x²)', 'tan⁻¹ x: 1/(1 + x²)'. Bottom right (blue #0072B2): 'substitution: always check the interval'.",
    labels=["chain rule", "relation in x and y: terms in y carry dy/dx",
            "inverse function: write x = f(y), then differentiate", "sin⁻¹ x: 1/√(1 − x²)",
            "cos⁻¹ x: −1/√(1 − x²)", "tan⁻¹ x: 1/(1 + x²)", "substitution: always check the interval"],
    context=r"$(\sin^{-1} x)' = \frac{1}{\sqrt{1 - x^2}}$ and $(\cos^{-1} x)' = -\frac{1}{\sqrt{1 - x^2}}$ on $(-1, 1)$, $(\tan^{-1} x)' = \frac{1}{1 + x^2}$ on all reals.",
    alt="A concept map linking the chain rule to implicit differentiation, inverse functions and substitution.",
    checks=["Only the inverse cosine derivative has a minus sign", "All four outer boxes join the central box"],
)

# ------------------------------------------------------------------ card videos
V401 = video(
    vid="C5-V401", title="A Slope Without a Formula for y",
    concept="Why we need to differentiate relations that are not solved for y", pages="122",
    objective="Describe a relation in which y depends on x although no easy formula for y is available.",
    category=GRAPH,
    scenes=[
        ("0:00-0:40", "Here is a straight line written in a slightly hidden way. One step and y stands alone.",
         r"$x - y - \pi = 0$, then $y = x - \pi$ and the line on axes."),
        ("0:40-1:30", "Now change one thing: put the sine of x y in the middle. Does the origin still fit? Pause and check.",
         r"$x + \sin xy - y = 0$ with $x = 0$, $y = 0$ to be tested."),
        ("1:30-2:20", "It fits, and so do points nearby. Join them and a smooth curve appears. Near zero, each x has exactly one height y.",
         r"The points $(-0.4, -0.286)$, $(0, 0)$, $(0.2, 0.250)$, $(0.4, 0.662)$, marked as rounded values, joined by a curve."),
        ("2:20-3:10", "So y depends on x. Now try to free y. Pause and attempt it.",
         r"$y = x + \sin xy$"),
        ("3:10-4:00", "The y sits both outside the sine and inside it, so no easy step frees it. Yet if we zoom in at the origin, the curve looks straight, so it should have a slope there. Our task is to get that slope from the relation itself, without ever solving for y.",
         r"Both appearances of $y$ in $y = x + \sin xy$ circled; then a zoom window at the origin, the curve looking nearly straight, and a question mark for the slope."),
    ],
    equations=[r"$x - y - \pi = 0$", r"$x + \sin xy - y = 0$", "A curve through the origin with a zoom window"],
    examples=NONE,
    pauses=[
        ("1:15", r"Check whether $(0, 0)$ satisfies $x + \sin xy - y = 0$.", r"$0 + \sin 0 - 0 = 0$, so it does."),
        ("2:45", r"Try to write $y$ alone from $x + \sin xy - y = 0$. What stops you?",
         r"$y$ appears both outside the sine and inside it, so no easy step isolates it."),
    ],
    takeaway=r"A relation can make $y$ depend on $x$ without handing us a formula for $y$.",
    minutes=4,
    post_check=[
        (r"Solve $3x + 2y - 8 = 0$ for $y$.", r"$y = 4 - \frac{3}{2}x$"),
        (r"Does the point $(0, 0)$ satisfy $x^2 + \sin y = y\cos x$?", r"Yes: both sides are $0$."),
    ],
    summary="Compares a line that solves for y in one step with a relation involving the sine of x y, plots some of its points, and poses the question of its slope at the origin.",
)

V402 = video(
    vid="C5-V402", title="Solved for y, or Not", concept="Explicit and implicit descriptions of a function",
    pages="122 to 123",
    objective="Tell an explicit description of a function from an implicit one and read two functions off a circle.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:45", "An explicit function hands you y. Put in x, read out y. Nothing has to be untangled.",
         r"$y = x - \pi$ tagged explicit."),
        ("0:45-1:30", "Sometimes x and y arrive tied in one equation. If untying them is easy, we are back to an explicit function. Pause and try this one.",
         r"$xy = 12$ with $x \ne 0$."),
        ("1:30-2:00", "One division does it. When no such easy step exists, we say the equation gives the function implicitly.",
         r"$y = \frac{12}{x}$; then $x + \sin xy - y = 0$ tagged implicit."),
        ("2:00-2:50", "A circle shows something new. Solving it for y gives a positive root and a negative root: two functions living inside one equation.",
         r"$x^2 + y^2 = 25$; upper half $y = \sqrt{25 - x^2}$, lower half $y = -\sqrt{25 - x^2}$."),
        ("2:50-3:30", "Take the point three, minus four on the circle. Which of the two functions passes through it? Pause.",
         r"The point $(3, -4)$ marked on the circle."),
        ("3:30-4:00", "The negative root, because the height is below the axis. The equation of the circle covers both branches at once, so differentiating the equation itself will serve both.",
         r"$-\sqrt{25 - 9} = -4$."),
    ],
    equations=[r"$y = f(x)$", r"$x + \sin xy - y = 0$", r"$x^2 + y^2 = 25$"],
    examples=NONE,
    pauses=[
        ("1:15", r"Solve $xy = 12$, $x \ne 0$, for $y$. Is that easy?", r"Yes: $y = \frac{12}{x}$."),
        ("3:05", r"Which function from $x^2 + y^2 = 25$ passes through $(3, -4)$?", r"$y = -\sqrt{25 - x^2}$"),
    ],
    takeaway=r"Explicit means $y = f(x)$ is easy to write; implicit means $y$ depends on $x$ through an equation that is not solved for $y$.",
    minutes=4,
    post_check=[
        (r"Write $4x - 2y = 10$ in the form $y = f(x)$.", r"$y = 2x - 5$"),
        (r"Which function given by $x^2 + y^2 = 169$ passes through $(5, -12)$?", r"$y = -\sqrt{169 - x^2}$"),
    ],
    summary="Contrasts explicit formulas with implicit equations and shows that the equation of a circle holds an upper and a lower function.",
)

V403 = video(
    vid="C5-V403", title="What Is the Derivative of y Squared?",
    concept="The factor dy/dx that appears when a function of y is differentiated with respect to x", pages="122 to 123",
    objective=r"Explain why differentiating a function of $y$ with respect to $x$ produces the factor $\frac{dy}{dx}$.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:40", "Differentiate y squared with respect to x. Many students answer two y at once. Let us put that answer on trial.",
         r"$\frac{d}{dx}(y^2) = 2y$ with a question mark over the equals sign."),
        ("0:40-1:50", "Choose y equals four x, so we can check. Then y squared is sixteen x squared and its derivative is thirty two x. The claimed answer two y is only eight x. Pause: how many times too small is it?",
         r"$y = 4x$, $y^2 = 16x^2$, $\frac{d}{dx}(16x^2) = 32x$, $2y = 8x$."),
        ("1:50-2:40", "Four times, and four is exactly dy by dx. The square gives two y, and the inner function y gives its own rate. That is the chain rule.",
         r"A chain $x \to y \to y^2$ with factors $\frac{dy}{dx}$ and $2y$, giving $2y\frac{dy}{dx}$."),
        ("2:40-3:30", "Now an inner function that is not a straight line. Take y equals x squared plus one and cube it. Pause and write the derivative with the chain rule.",
         r"$y = x^2 + 1$, find $\frac{d}{dx}(y^3)$."),
        ("3:30-4:00", "Three y squared times two x. The same pattern holds for the sine of y or any other differentiable function of y.",
         r"$\frac{d}{dx}(y^3) = 3y^2\frac{dy}{dx} = 6x(x^2 + 1)^2$"),
    ],
    equations=[r"$\frac{d}{dx}(g(y)) = g'(y)\frac{dy}{dx}$"],
    examples=NONE,
    pauses=[
        ("1:35", r"With $y = 4x$, what is $32x$ divided by $2y = 8x$?", r"$4$, which is $\frac{dy}{dx}$."),
        ("3:05", r"If $y = x^2 + 1$, write $\frac{d}{dx}(y^3)$ using the chain rule.", r"$6x(x^2 + 1)^2$"),
    ],
    takeaway=r"Differentiating with respect to $x$ a term in $y$ always brings the factor $\frac{dy}{dx}$.",
    minutes=4,
    post_check=[
        (r"If $y = 7x$, what is $\frac{d}{dx}(y^2)$ in terms of $x$?", r"$98x$"),
        (r"$y$ is a differentiable function of $x$. Write $\frac{d}{dx}(\cos y)$.", r"$-\sin y \cdot \frac{dy}{dx}$"),
    ],
    summary="Tests the claim that the derivative of y squared is 2y on a concrete function, finds the missing factor dy/dx and links it to the chain rule.",
)

V404 = video(
    vid="C5-V404", title="Term by Term to the Slope at the Origin",
    concept="Implicit differentiation of a relation that cannot easily be solved for y", pages="122 to 123",
    objective=r"Differentiate $x + \sin xy - y = 0$ term by term and find the slope at the origin.",
    category=DERIVE,
    scenes=[
        ("0:00-0:40", "We return to x plus sine x y minus y equals zero. We will not solve for y. Both sides are equal for every x on the curve, so their derivatives are equal too.",
         r"$x + \sin xy - y = 0$ with $\frac{d}{dx}$ written before each term."),
        ("0:40-1:30", "The first term gives one and the last gives dy by dx. The middle term is the sine of a product. Pause and differentiate it.",
         r"$1 + \frac{d}{dx}(\sin xy) - \frac{dy}{dx} = 0$"),
        ("1:30-2:20", "Cosine of x y, multiplied by the derivative of x y, and that inner product needs the product rule.",
         r"$\frac{d}{dx}(\sin xy) = \cos xy\left(y + x\frac{dy}{dx}\right)$"),
        ("2:20-3:30", "The rest is algebra. Move every term with dy by dx to one side, take it out as a factor, and divide, noting where the divisor could vanish.",
         r"$1 + y\cos xy = (1 - x\cos xy)\frac{dy}{dx}$, so $\frac{dy}{dx} = \frac{1 + y\cos xy}{1 - x\cos xy}$, $x\cos xy \ne 1$."),
        ("3:30-4:30", "Now the opening question. Pause and put the origin into this formula.",
         r"The formula with $x = 0$, $y = 0$ to be substituted."),
        ("4:30-5:00", "The slope is one. The curve leaves the origin at forty five degrees, and we never needed a formula for y.",
         r"$\frac{dy}{dx} = 1$ at $(0, 0)$; the tangent $y = x$ drawn on the curve."),
    ],
    equations=[r"$1 + \cos xy\left(y + x\frac{dy}{dx}\right) - \frac{dy}{dx} = 0$",
               r"$\frac{dy}{dx} = \frac{1 + y\cos xy}{1 - x\cos xy}$"],
    examples=NONE,
    pauses=[
        ("1:15", r"Differentiate $\sin xy$ with respect to $x$.", r"$\cos xy\left(y + x\frac{dy}{dx}\right)$"),
        ("4:00", r"Evaluate $\frac{1 + y\cos xy}{1 - x\cos xy}$ at $(0, 0)$.", r"$1$"),
    ],
    takeaway=r"Differentiate every term, use the chain and product rules, then solve the resulting linear equation for $\frac{dy}{dx}$.",
    minutes=5,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $xy = 7$.", r"$-\frac{y}{x}$"),
        (r"Find $\frac{dy}{dx}$ at the point $(3, 2)$ of $x^2 - y^2 = 5$.", r"$\frac{3}{2}$"),
    ],
    summary="Differentiates the relation with a sine of x y term by term, solves for dy/dx and finds the slope of the curve at the origin.",
)

V405 = video(
    vid="C5-V405", title="Mirror Graphs, Reciprocal Slopes",
    concept="The slope of an inverse trigonometric graph from the slope of the original graph", pages="124",
    objective="Relate the slopes of a function and its inverse at a pair of mirrored points.",
    category=GRAPH,
    scenes=[
        ("0:00-0:45", "Inverse trigonometric functions are continuous. We accept that without proof and ask a sharper question: how steep are their graphs?",
         r"The graph of $y = \sin^{-1} x$ on $[-1, 1]$ drawn by a pen."),
        ("0:45-1:35", "Reflect the part of the sine curve from minus half pi to half pi in the line y equals x. The result is the inverse sine curve. Every point swaps its two coordinates.",
         r"$y = \sin x$, the line $y = x$, and $y = \sin^{-1} x$."),
        ("1:35-2:30", "Stand at x equals pi by three on the sine curve. Pause and find the slope there.",
         r"The point $\left(\frac{\pi}{3}, \frac{\sqrt{3}}{2}\right)$ with a tangent."),
        ("2:30-3:30", "One half: two steps across for one step up. Reflect that little triangle. Pause: what is the slope of the reflected tangent?",
         r"Slope $\frac{1}{2}$; the slope triangle with legs $2$ and $1$ reflected in $y = x$."),
        ("3:30-4:30", "Two, the reciprocal. In symbols: x equals f of y, differentiate with respect to x, and one equals f dash of y times dy by dx.",
         r"Slope $2$; then $x = f(y)$, $1 = f'(y)\frac{dy}{dx}$, so $\frac{dy}{dx} = \frac{1}{f'(y)}$ when $f'(y) \ne 0$."),
    ],
    equations=[r"$x = f(y) \Rightarrow \frac{dy}{dx} = \frac{1}{f'(y)}$, $f'(y) \ne 0$",
               "Mirror graphs with a pair of slope triangles"],
    examples=NONE,
    pauses=[
        ("1:55", r"What is the slope of $y = \sin x$ at $x = \frac{\pi}{3}$?", r"$\cos\frac{\pi}{3} = \frac{1}{2}$"),
        ("3:00", r"What is the slope of $y = \sin^{-1} x$ at $\left(\frac{\sqrt{3}}{2}, \frac{\pi}{3}\right)$?", r"$2$"),
    ],
    takeaway=r"Where both slopes exist, the slope of an inverse function is the reciprocal of the slope at the mirrored point.",
    minutes=4.5,
    post_check=[
        (r"A differentiable function has slope $5$ at the point $(1, 4)$. What is the slope of its differentiable inverse at $(4, 1)$?",
         r"$\frac{1}{5}$"),
        (r"The graph of $y = \tan x$ has slope $2$ at $\left(\frac{\pi}{4}, 1\right)$. What is the slope of $y = \tan^{-1} x$ at $\left(1, \frac{\pi}{4}\right)$?",
         r"$\frac{1}{2}$"),
    ],
    summary="Reflects the sine curve to obtain the inverse sine curve and shows that slopes at mirrored points are reciprocals, first in a picture and then in symbols.",
)

V406 = video(
    vid="C5-V406", title="Differentiating Inverse Cosine and Inverse Tangent",
    concept="Derivations of the derivatives of inverse cosine and inverse tangent", pages="124",
    objective="Derive both derivatives with the chain rule and state where each holds.", category=DERIVE,
    scenes=[
        ("0:00-0:50", "Turn the inverse around. y equals inverse cosine of x says that x equals cos y, with y between zero and pi.",
         r"$y = \cos^{-1} x \Leftrightarrow x = \cos y$, $0 \le y \le \pi$."),
        ("0:50-1:55", "Assume the derivative exists and differentiate both sides. One equals minus sine y times dy by dx. To answer in x we need sine y. Pause: what is its sign, and its value in x?",
         r"$1 = -\sin y\frac{dy}{dx}$, $\frac{dy}{dx} = -\frac{1}{\sin y}$."),
        ("1:55-2:45", "Between zero and pi the sine is positive, so we take the positive root. At the ends sine y is zero, so plus and minus one are left out.",
         r"$\sin y = \sqrt{1 - x^2}$ and $\frac{d}{dx}(\cos^{-1} x) = -\frac{1}{\sqrt{1 - x^2}}$ on $(-1, 1)$."),
        ("2:45-3:40", "Now the inverse tangent. Write x equals tan y and differentiate: one equals sec squared y times dy by dx.",
         r"$x = \tan y$, $-\frac{\pi}{2} < y < \frac{\pi}{2}$, $1 = \sec^2 y\frac{dy}{dx}$."),
        ("3:40-4:20", "Sec squared never vanishes, so we can always divide. Pause and write sec squared y using x only.",
         r"$\frac{dy}{dx} = \frac{1}{\sec^2 y}$"),
        ("4:20-5:00", "One plus x squared. No square root, no sign to choose, and the rule holds for every real x.",
         r"$\frac{d}{dx}(\tan^{-1} x) = \frac{1}{1 + x^2}$ for all real $x$."),
    ],
    equations=[r"$\frac{d}{dx}(\cos^{-1} x) = -\frac{1}{\sqrt{1 - x^2}}$",
               r"$\frac{d}{dx}(\tan^{-1} x) = \frac{1}{1 + x^2}$"],
    examples=NONE,
    pauses=[
        ("1:35", r"For $0 < y < \pi$ and $x = \cos y$, what is the sign of $\sin y$ and what is $\sin y$ in terms of $x$?",
         r"Positive, and $\sin y = \sqrt{1 - x^2}$."),
        ("4:00", r"If $x = \tan y$, express $\sec^2 y$ in terms of $x$.", r"$1 + x^2$"),
    ],
    takeaway="Write the inverse as an implicit relation, differentiate, and use the principal range to fix signs.",
    minutes=5,
    post_check=[
        (r"Differentiate $\tan^{-1}(2x)$.", r"$\frac{2}{1 + 4x^2}$"),
        (r"Differentiate $\cos^{-1}(x^2)$ for $-1 < x < 1$.", r"$-\frac{2x}{\sqrt{1 - x^4}}$"),
    ],
    summary="Derives the derivatives of inverse cosine and inverse tangent from the relations x equals cos y and x equals tan y, with attention to signs and domains.",
)

V407 = video(
    vid="C5-V407", title="When Does Inverse Sine Undo Sine?",
    concept="Principal value branches and the cancellation of an inverse trigonometric function", pages="124 to 125",
    objective="Evaluate an inverse trigonometric function of a trigonometric function for angles outside the principal branch.",
    category=GRAPH,
    scenes=[
        ("0:00-0:50", "Apply sine, then inverse sine. Do you always get your number back? With pi by six you do.",
         r"$\frac{\pi}{6} \to \frac{1}{2} \to \frac{\pi}{6}$"),
        ("0:50-1:40", "Now start with two pi by three. Sine gives root three by two. Pause: what does inverse sine return?",
         r"$\frac{2\pi}{3} \to \frac{\sqrt{3}}{2} \to ?$"),
        ("1:40-2:40", "It returns pi by three, because inverse sine only answers with angles from minus half pi to half pi. It picks the angle in that range with the same sine.",
         r"$\sin^{-1}\left(\sin\frac{2\pi}{3}\right) = \frac{\pi}{3}$ on a unit circle."),
        ("2:40-3:30", "Plot inverse sine of sine t. It climbs with slope one on the principal branch, then falls with slope minus one, then climbs again. So even the derivative changes sign.",
         "The zigzag graph of the composite with slopes marked on each piece."),
        ("3:30-4:00", "Inverse tangent behaves in the same careful way. Pause: what is inverse tan of tan three pi by four?",
         r"$\tan^{-1}\left(\tan\frac{3\pi}{4}\right) = ?$"),
        ("4:00-4:30", "The tangent there is minus one, and the angle in the open interval from minus half pi to half pi with that tangent is minus pi by four.",
         r"$\tan^{-1}(-1) = -\frac{\pi}{4}$"),
    ],
    equations=[r"$\sin^{-1}(\sin t) = t$ only for $t \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$"],
    examples=NONE,
    pauses=[
        ("1:20", r"What is $\sin^{-1}\left(\sin\frac{2\pi}{3}\right)$?", r"$\frac{\pi}{3}$"),
        ("3:45", r"What is $\tan^{-1}\left(\tan\frac{3\pi}{4}\right)$?", r"$-\frac{\pi}{4}$"),
    ],
    takeaway="An inverse trigonometric function cancels only on its principal branch.",
    minutes=4.5,
    post_check=[
        (r"What is $\sin^{-1}\left(\sin\frac{7\pi}{6}\right)$?", r"$-\frac{\pi}{6}$"),
        (r"What is $\cos^{-1}\left(\cos\left(-\frac{\pi}{4}\right)\right)$?", r"$\frac{\pi}{4}$"),
    ],
    summary="Shows with numbers and a zigzag graph that inverse sine undoes sine only on the principal branch, and repeats the warning for inverse tangent.",
)

V408 = video(
    vid="C5-V408", title="A Substitution That Unfolds a Triple Angle",
    concept="Simplifying an inverse trigonometric function by substitution before differentiating", pages="124 to 125",
    objective=r"Differentiate $\cos^{-1}(4x^3 - 3x)$ on a given interval by a substitution.", category=CONCEPT,
    scenes=[
        ("0:00-0:40", "Differentiate inverse cosine of four x cubed minus three x, for x between a half and one. The chain rule alone gives a clumsy square root. Let us look for an identity instead.",
         r"$y = \cos^{-1}(4x^3 - 3x)$, $\frac{1}{2} < x < 1$."),
        ("0:40-1:30", "Four cos cubed minus three cos is the cosine of the triple angle. So put x equals cos theta. Pause: where does theta live?",
         r"$x = \cos\theta$, $4x^3 - 3x = \cos 3\theta$."),
        ("1:30-2:30", "From zero to pi by three. So three theta runs from zero to pi, exactly the principal branch of inverse cosine. The inverse may cancel.",
         r"$0 < \theta < \frac{\pi}{3}$, $0 < 3\theta < \pi$."),
        ("2:30-3:20", "So y equals three theta, which is three times inverse cos x. Pause and differentiate.",
         r"$y = 3\theta = 3\cos^{-1} x$"),
        ("3:20-4:00", "Minus three over the square root of one minus x squared. On a different interval the cancellation could fail, so the interval is part of the solution.",
         r"$\frac{dy}{dx} = -\frac{3}{\sqrt{1 - x^2}}$"),
    ],
    equations=[r"$\cos 3\theta = 4\cos^3\theta - 3\cos\theta$"],
    examples=NONE,
    pauses=[
        ("1:10", r"With $x = \cos\theta$ and $\frac{1}{2} < x < 1$, which interval contains $\theta$?", r"$0 < \theta < \frac{\pi}{3}$"),
        ("3:00", r"Differentiate $y = 3\cos^{-1} x$.", r"$-\frac{3}{\sqrt{1 - x^2}}$"),
    ],
    takeaway="Substitute, locate the new angle, cancel the inverse only on its principal branch, then differentiate.",
    minutes=4,
    post_check=[
        (r"For $-1 < x < 1$, differentiate $\tan^{-1}\left(\frac{2x}{1 - x^2}\right)$.", r"$\frac{2}{1 + x^2}$"),
        (r"For $0 < x < 1$, differentiate $\cos^{-1}(1 - 2x^2)$.", r"$\frac{2}{\sqrt{1 - x^2}}$"),
    ],
    summary="Uses the substitution x equals cos theta and the triple angle identity to simplify an inverse cosine on a stated interval before differentiating.",
)

V409 = video(
    vid="C5-V409", title="Recap: Implicit and Inverse Derivatives",
    concept="Summary and two common mistakes of implicit and inverse trigonometric differentiation", pages="122 to 125",
    objective=r"Recall the method of implicit differentiation and correct the two mistakes about $y^2$ and about cancelling inverse sine.",
    category=RECAP,
    scenes=[
        ("0:00-0:50", "Three ideas to carry forward. Differentiate relations as they stand. Treat an inverse function as a relation in disguise. Simplify only after checking the interval.",
         r"Three headings: implicit relations, inverse functions, substitution."),
        ("0:50-1:40", "Here is a tempting line: the derivative of y squared with respect to x is two y. Take y equals six x. Pause and judge it.",
         r"$y = 6x$ and the claim $\frac{d}{dx}(y^2) = 2y$."),
        ("1:40-2:20", "It is false. The true derivative is seventy two x, which is two y times six.",
         r"$\frac{d}{dx}(36x^2) = 72x = 2y \cdot 6$"),
        ("2:20-3:10", "A second tempting line: inverse sine of sine of t is always t. Try four pi by five. Pause.",
         r"$\sin^{-1}\left(\sin\frac{4\pi}{5}\right) = ?$"),
        ("3:10-4:00", "The answer is pi by five, the angle on the principal branch with the same sine. Always ask where your angle lives.",
         r"$\sin\frac{4\pi}{5} = \sin\frac{\pi}{5}$, so the value is $\frac{\pi}{5}$."),
    ],
    equations=[r"$\frac{d}{dx}(g(y)) = g'(y)\frac{dy}{dx}$", r"$\sin^{-1}(\sin t) = t$ for $t \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$"],
    examples=NONE,
    pauses=[
        ("1:20", r"If $y = 6x$, is $\frac{d}{dx}(y^2)$ equal to $2y$?", r"No. It is $72x = 2y \cdot 6$."),
        ("2:50", r"Find $\sin^{-1}\left(\sin\frac{4\pi}{5}\right)$.", r"$\frac{\pi}{5}$"),
    ],
    takeaway=r"Keep the factor $\frac{dy}{dx}$, and keep track of the interval.",
    minutes=4,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $x^2 y = 3$, $x \ne 0$.", r"$-\frac{2y}{x}$"),
        (r"What is $\sec^{-1}\left(\sec\frac{4\pi}{3}\right)$?", r"$\frac{2\pi}{3}$"),
    ],
    summary="Recaps implicit differentiation and the inverse trigonometric derivatives, then corrects two common mistakes with fresh counter examples.",
)

# ------------------------------------------------------------------ question videos
Q451 = video(
    vid="C5-V451", title="Solved: Two Routes to One Derivative", concept="Differentiating a linear relation in two ways",
    pages="123", objective=r"Find $\frac{dy}{dx}$ for $x - y = \pi$ explicitly and implicitly.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find dy by dx if x minus y equals pi. Pause and try it first.", r"$x - y = \pi$, find $\frac{dy}{dx}$."),
        ("0:35-0:55", "Route one is to solve for y and keep that line ready. Route two leaves the relation alone and differentiates both sides.",
         r"$y = x - \pi$ on the left; $\frac{d}{dx}(x - y) = \frac{d\pi}{dx}$ on the right."),
        ("0:55-1:30", "The right side asks for the derivative of pi. Pause and decide what it is.",
         r"$\frac{d}{dx}(x) - \frac{d}{dx}(y) = \frac{d\pi}{dx}$"),
        ("1:30-2:00", "Pi is a constant function, so the derivative is zero. Then one minus dy by dx is zero. Route one agrees: x minus a constant has slope one.",
         r"$1 - \frac{dy}{dx} = 0$, so $\frac{dy}{dx} = 1$ by both routes."),
    ],
    equations=[r"$x - y = \pi$"], examples=["Example 22"],
    pauses=[
        ("0:25", r"Try it first. Name two ways of getting $\frac{dy}{dx}$ from $x - y = \pi$.",
         r"Solve for $y$ and differentiate, or differentiate the relation directly."),
        ("1:10", r"What is $\frac{d\pi}{dx}$?", r"$0$"),
    ],
    takeaway="A relation may be solved first or differentiated as it stands; both give the same derivative.",
    minutes=2,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $x + y = \sqrt{2}$.", r"$-1$"),
        (r"Find $\frac{dy}{dx}$ if $5x - y = \pi^2$.", r"$5$"),
    ],
    summary="Solves for the derivative of a linear relation both by writing y explicitly and by differentiating the relation, and notes that a constant differentiates to zero.",
)

Q452 = video(
    vid="C5-V452", title="Solved: y Plus Sine y Equals Cosine x", concept="Implicit differentiation with a sine of y",
    pages="123", objective=r"Differentiate $y + \sin y = \cos x$ and state where the result holds.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find dy by dx if y plus sine y equals cos x. Pause and try it first.", r"$y + \sin y = \cos x$"),
        ("0:35-1:10", "We cannot free y easily, so we differentiate the relation with respect to x. Pause: what happens to sine y?",
         r"$\frac{dy}{dx} + \frac{d}{dx}(\sin y) = \frac{d}{dx}(\cos x)$"),
        ("1:10-1:50", "The chain rule gives cos y times dy by dx. The right side is minus sine x.",
         r"$\frac{dy}{dx} + \cos y\frac{dy}{dx} = -\sin x$"),
        ("1:50-2:20", "Take dy by dx out as a factor. Before dividing, pause: for which y would the factor be zero?",
         r"$(1 + \cos y)\frac{dy}{dx} = -\sin x$"),
        ("2:20-3:00", "Cos y is minus one exactly at odd multiples of pi. Away from them we divide.",
         r"$\frac{dy}{dx} = -\frac{\sin x}{1 + \cos y}$, $y \ne (2n + 1)\pi$."),
    ],
    equations=[r"$\frac{d}{dx}(\sin y) = \cos y\frac{dy}{dx}$"], examples=["Example 23"],
    pauses=[
        ("0:25", r"Try it first. Can you write $y$ alone from this relation, and if not, what will you do instead?",
         "No easy way; differentiate the relation as it stands."),
        ("0:55", r"What is $\frac{d}{dx}(\sin y)$?", r"$\cos y\frac{dy}{dx}$"),
        ("2:05", r"For which $y$ is $1 + \cos y = 0$?", r"$y = (2n + 1)\pi$ for an integer $n$"),
    ],
    takeaway="State the values for which the divisor vanishes.", minutes=3,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $2y + \cos y = x^2$.", r"$\frac{2x}{2 - \sin y}$"),
        (r"Find $\frac{dy}{dx}$ if $y - \cos y = x$, where $\sin y \ne -1$.", r"$\frac{1}{1 + \sin y}$"),
    ],
    summary="Differentiates the relation between y plus sine y and cosine x with the chain rule, solves for dy/dx and states the excluded values of y.",
)

Q453 = video(
    vid="C5-V453", title="Solved: 2x Plus 3y Equals Sine x", concept="Implicit differentiation of a relation linear in y",
    pages="125", objective=r"Find $\frac{dy}{dx}$ from $2x + 3y = \sin x$.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find dy by dx for two x plus three y equals sine x. Pause and try it first.", r"$2x + 3y = \sin x$"),
        ("0:30-1:10", "Differentiate each term with respect to x. The term three y is three times a function of x.",
         r"$\frac{d}{dx}(2x) + \frac{d}{dx}(3y) = \frac{d}{dx}(\sin x)$, then $2 + 3\frac{dy}{dx} = \cos x$."),
        ("1:10-1:30", "This is now a linear equation for dy by dx. Pause and solve it.", r"$2 + 3\frac{dy}{dx} = \cos x$"),
        ("1:30-2:00", "Subtract two and divide by three. Notice that the answer contains only x here.",
         r"$\frac{dy}{dx} = \frac{\cos x - 2}{3}$"),
    ],
    equations=[r"$2 + 3\frac{dy}{dx} = \cos x$"], examples=["Exercise 5.3 Q1"],
    pauses=[
        ("0:20", r"Try it first. What is $\frac{d}{dx}(3y)$?", r"$3\frac{dy}{dx}$"),
        ("1:15", r"Solve $2 + 3\frac{dy}{dx} = \cos x$ for $\frac{dy}{dx}$.", r"$\frac{\cos x - 2}{3}$"),
    ],
    takeaway=r"Differentiate term by term and solve for $\frac{dy}{dx}$.", minutes=2,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $4x + 5y = \cos x$.", r"$-\frac{4 + \sin x}{5}$"),
        (r"Find $\frac{dy}{dx}$ if $x - 7y = x^3$.", r"$\frac{1 - 3x^2}{7}$"),
    ],
    summary="Differentiates a relation that is linear in y term by term and solves for the derivative.",
)

Q454 = video(
    vid="C5-V454", title="Solved: 2x Plus 3y Equals Sine y", concept="Implicit differentiation with y on both sides",
    pages="125", objective=r"Find $\frac{dy}{dx}$ from $2x + 3y = \sin y$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find dy by dx for two x plus three y equals sine y. Pause and try it first.", r"$2x + 3y = \sin y$"),
        ("0:35-1:15", "This looks like the previous kind, but the right side now depends on y. The chain rule gives cos y times dy by dx.",
         r"$2 + 3\frac{dy}{dx} = \cos y\frac{dy}{dx}$"),
        ("1:15-1:45", "Both sides carry dy by dx. Pause, gather them together and solve.",
         r"$2 + 3\frac{dy}{dx} = \cos y\frac{dy}{dx}$"),
        ("1:45-2:30", "We get two equals cos y minus three, all times dy by dx. Since cos y is never as large as three, we may always divide.",
         r"$2 = (\cos y - 3)\frac{dy}{dx}$, so $\frac{dy}{dx} = \frac{2}{\cos y - 3}$."),
    ],
    equations=[r"$2 = (\cos y - 3)\frac{dy}{dx}$"], examples=["Exercise 5.3 Q2"],
    pauses=[
        ("0:25", r"Try it first. How does $\sin y$ differentiate with respect to $x$?", r"$\cos y\frac{dy}{dx}$"),
        ("1:30", r"Solve $2 + 3\frac{dy}{dx} = \cos y\frac{dy}{dx}$ for $\frac{dy}{dx}$.", r"$\frac{2}{\cos y - 3}$"),
    ],
    takeaway=r"When $y$ appears on both sides, collect every term with $\frac{dy}{dx}$ before dividing.", minutes=2.5,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $x + 4y = \cos y$.", r"$-\frac{1}{4 + \sin y}$"),
        (r"Find $\frac{dy}{dx}$ if $3x + y = \tan y$, where $\sec^2 y \ne 1$.", r"$\frac{3}{\sec^2 y - 1}$"),
    ],
    summary="Differentiates a relation with the sine of y on the right, collects the derivative terms and divides by an expression that never vanishes.",
)

Q455 = video(
    vid="C5-V455", title="Solved: ax Plus by Squared", concept="Implicit differentiation with constants",
    pages="125", objective=r"Find $\frac{dy}{dx}$ from $ax + by^2 = \cos y$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find dy by dx for a x plus b y squared equals cos y. Here a and b are constants. Pause and try it first.",
         r"$ax + by^2 = \cos y$"),
        ("0:35-1:25", "Term by term. a x gives a. b y squared gives two b y times dy by dx. Cos y gives minus sine y times dy by dx.",
         r"$a + 2by\frac{dy}{dx} = -\sin y\frac{dy}{dx}$"),
        ("1:25-2:00", "Bring the derivative terms to one side. Pause and finish.",
         r"$a + 2by\frac{dy}{dx} = -\sin y\frac{dy}{dx}$"),
        ("2:00-2:30", "Factor, then divide by two b y plus sine y, provided it is not zero.",
         r"$(2by + \sin y)\frac{dy}{dx} = -a$, so $\frac{dy}{dx} = -\frac{a}{2by + \sin y}$."),
    ],
    equations=[r"$(2by + \sin y)\frac{dy}{dx} = -a$"], examples=["Exercise 5.3 Q3"],
    pauses=[
        ("0:25", r"Try it first. Differentiate $by^2$ with respect to $x$.", r"$2by\frac{dy}{dx}$"),
        ("1:40", r"Collect the terms in $\frac{dy}{dx}$ and solve.", r"$-\frac{a}{2by + \sin y}$"),
    ],
    takeaway="Constants stay as multipliers; only the variables change with respect to the independent variable.", minutes=2.5,
    post_check=[
        (r"Here $a$ and $b$ are constants. Find $\frac{dy}{dx}$ if $ax^2 + by = \sin y$, where $\cos y \ne b$.", r"$\frac{2ax}{\cos y - b}$"),
        (r"Find $\frac{dy}{dx}$ if $px + qy^3 = 1$, where $p$ and $q$ are constants and $qy \ne 0$.", r"$-\frac{p}{3qy^2}$"),
    ],
    summary="Differentiates a relation with two constant coefficients, a squared term in y and a cosine of y.",
)

Q456 = video(
    vid="C5-V456", title="Solved: A Product Term in an Implicit Relation",
    concept="Implicit differentiation using the product rule", pages="125",
    objective=r"Find $\frac{dy}{dx}$ from $xy + y^2 = \tan x + y$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find dy by dx for x y plus y squared equals tan x plus y. Pause and try it first.", r"$xy + y^2 = \tan x + y$"),
        ("0:35-1:15", "The first term is a product of x and a function of x, so the product rule applies. The second is a square of y, so the chain rule applies.",
         r"$\frac{d}{dx}(xy) = y + x\frac{dy}{dx}$ and $\frac{d}{dx}(y^2) = 2y\frac{dy}{dx}$."),
        ("1:15-1:55", "Now the right side. Pause and differentiate both of its terms.", r"$\frac{d}{dx}(\tan x + y)$"),
        ("1:55-2:30", "Sec squared x plus dy by dx. The y on the right must not be forgotten. Pause and solve for the derivative.",
         r"$y + x\frac{dy}{dx} + 2y\frac{dy}{dx} = \sec^2 x + \frac{dy}{dx}$"),
        ("2:30-3:00", "Gather the derivative terms on the left and everything else on the right, then divide.",
         r"$(x + 2y - 1)\frac{dy}{dx} = \sec^2 x - y$, so $\frac{dy}{dx} = \frac{\sec^2 x - y}{x + 2y - 1}$, $x + 2y \ne 1$."),
    ],
    equations=[r"$y + x\frac{dy}{dx} + 2y\frac{dy}{dx} = \sec^2 x + \frac{dy}{dx}$"], examples=["Exercise 5.3 Q4"],
    pauses=[
        ("0:25", r"Try it first. Differentiate the product $xy$ with respect to $x$.", r"$y + x\frac{dy}{dx}$"),
        ("1:30", r"Differentiate $\tan x + y$ with respect to $x$.", r"$\sec^2 x + \frac{dy}{dx}$"),
        ("2:15", r"Now solve for $\frac{dy}{dx}$.", r"$\frac{\sec^2 x - y}{x + 2y - 1}$"),
    ],
    takeaway="Use the product rule on mixed terms and look for the unknown derivative on both sides.", minutes=3,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $xy + x = \sin y$, where $\cos y \ne x$.", r"$\frac{y + 1}{\cos y - x}$"),
        (r"Find $\frac{dy}{dx}$ if $x^2 + 3xy = 4$, $x \ne 0$.", r"$-\frac{2x + 3y}{3x}$"),
    ],
    summary="Solves an implicit relation that needs the product rule on x y and has y on both sides.",
)

Q457 = video(
    vid="C5-V457", title="Solved: A Tilted Quadratic Relation", concept="Implicit differentiation of a quadratic relation",
    pages="125", objective=r"Find $\frac{dy}{dx}$ from $x^2 + xy + y^2 = 100$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find dy by dx for x squared plus x y plus y squared equals one hundred. Pause and try it first.", r"$x^2 + xy + y^2 = 100$"),
        ("0:35-1:15", "Three terms on the left and a constant on the right. The constant will vanish on differentiating.",
         r"$2x + \left(y + x\frac{dy}{dx}\right) + 2y\frac{dy}{dx} = 0$"),
        ("1:15-1:45", "Pause and solve this for dy by dx.", r"$2x + y + (x + 2y)\frac{dy}{dx} = 0$"),
        ("1:45-2:30", "Move two x plus y across and divide by x plus two y, where that is not zero.",
         r"$\frac{dy}{dx} = -\frac{2x + y}{x + 2y}$, $x + 2y \ne 0$."),
    ],
    equations=[r"$2x + y + (x + 2y)\frac{dy}{dx} = 0$"], examples=["Exercise 5.3 Q5"],
    pauses=[
        ("0:25", r"Try it first. What is the derivative of $xy$ with respect to $x$?", r"$y + x\frac{dy}{dx}$"),
        ("1:30", r"Solve $2x + y + (x + 2y)\frac{dy}{dx} = 0$.", r"$\frac{dy}{dx} = -\frac{2x + y}{x + 2y}$"),
    ],
    takeaway="The derivative of a constant right side is zero.", minutes=2.5,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $x^2 - xy + y^2 = 7$, where $x \ne 2y$.", r"$\frac{y - 2x}{2y - x}$"),
        (r"Find the slope of $x^2 + xy = 6$ at the point $(2, 1)$.", r"$-\frac{5}{2}$"),
    ],
    summary="Differentiates a quadratic relation with a mixed term and solves for the derivative.",
)

Q458 = video(
    vid="C5-V458", title="Solved: A Cubic Relation", concept="Implicit differentiation with two product terms",
    pages="125", objective=r"Find $\frac{dy}{dx}$ from $x^3 + x^2 y + x y^2 + y^3 = 81$.", category=SOLVED,
    scenes=[
        ("0:00-0:40", "Find dy by dx for x cubed plus x squared y plus x y squared plus y cubed equals eighty one. Pause and try it first.",
         r"$x^3 + x^2 y + xy^2 + y^3 = 81$"),
        ("0:40-1:30", "x cubed gives three x squared. x squared y is a product: two x y plus x squared times dy by dx. x y squared is a product too: y squared plus two x y times dy by dx. y cubed gives three y squared times dy by dx.",
         r"$3x^2 + 2xy + x^2\frac{dy}{dx} + y^2 + 2xy\frac{dy}{dx} + 3y^2\frac{dy}{dx} = 0$"),
        ("1:30-2:15", "Three terms carry the derivative. Pause, group them and solve.",
         r"The line above with the three derivative terms underlined."),
        ("2:15-3:00", "The divisor is x plus y, squared, plus two y squared. It is zero only at the origin, which is not on this curve, so it never vanishes here.",
         r"$\frac{dy}{dx} = -\frac{3x^2 + 2xy + y^2}{x^2 + 2xy + 3y^2}$"),
    ],
    equations=[r"$(x^2 + 2xy + 3y^2)\frac{dy}{dx} = -(3x^2 + 2xy + y^2)$"], examples=["Exercise 5.3 Q6"],
    pauses=[
        ("0:30", r"Try it first. Which of the four terms on the left need the product rule?", r"$x^2 y$ and $xy^2$"),
        ("1:50", r"Group the terms in $\frac{dy}{dx}$ and solve.", r"$-\frac{3x^2 + 2xy + y^2}{x^2 + 2xy + 3y^2}$"),
    ],
    takeaway="Apply the product rule to every mixed term before grouping.", minutes=3,
    post_check=[
        (r"Differentiate $x^3 y^2$ with respect to $x$, where $y$ depends on $x$.", r"$3x^2 y^2 + 2x^3 y\frac{dy}{dx}$"),
        (r"Find $\frac{dy}{dx}$ if $x^2 y + y^3 = 2$.", r"$-\frac{2xy}{x^2 + 3y^2}$"),
    ],
    summary="Differentiates a cubic relation with two product terms, groups the derivative terms and checks that the divisor never vanishes on the curve.",
)

Q459 = video(
    vid="C5-V459", title="Solved: Sine Squared y Plus Cosine xy", concept="Implicit differentiation with trigonometric terms",
    pages="125", objective=r"Find $\frac{dy}{dx}$ from $\sin^2 y + \cos xy = \kappa$.", category=SOLVED,
    scenes=[
        ("0:00-0:40", "Find dy by dx for sine squared y plus cosine of x y equals kappa, a constant. Pause and try it first.",
         r"$\sin^2 y + \cos xy = \kappa$"),
        ("0:40-1:15", "Sine squared y has three layers: a square, a sine and y itself.",
         r"$\frac{d}{dx}(\sin^2 y) = 2\sin y\cos y\frac{dy}{dx} = \sin 2y\frac{dy}{dx}$"),
        ("1:15-2:05", "Now the cosine of the product. Pause and differentiate it.", r"$\frac{d}{dx}(\cos xy)$"),
        ("2:05-2:55", "Minus sine x y, times y plus x dy by dx. Kappa is constant, so the right side is zero. Pause and solve.",
         r"$\sin 2y\frac{dy}{dx} - \sin xy\left(y + x\frac{dy}{dx}\right) = 0$"),
        ("2:55-3:30", "Put the derivative terms together and divide, where the divisor is not zero.",
         r"$(\sin 2y - x\sin xy)\frac{dy}{dx} = y\sin xy$, so $\frac{dy}{dx} = \frac{y\sin xy}{\sin 2y - x\sin xy}$."),
    ],
    equations=[r"$\sin 2y\frac{dy}{dx} - \sin xy\left(y + x\frac{dy}{dx}\right) = 0$"], examples=["Exercise 5.3 Q7"],
    pauses=[
        ("0:30", r"Try it first. Differentiate $\sin^2 y$ with respect to $x$.", r"$2\sin y\cos y\frac{dy}{dx}$"),
        ("1:35", r"Differentiate $\cos xy$ with respect to $x$.", r"$-\sin xy\left(y + x\frac{dy}{dx}\right)$"),
        ("2:30", r"Solve for $\frac{dy}{dx}$.", r"$\frac{y\sin xy}{\sin 2y - x\sin xy}$"),
    ],
    takeaway="Peel the layers one at a time and keep the bracket from the product rule.", minutes=3.5,
    post_check=[
        (r"Differentiate $\cos^2 y$ with respect to $x$, where $y$ depends on $x$.", r"$-\sin 2y\frac{dy}{dx}$"),
        (r"Find $\frac{dy}{dx}$ if $y + \cos xy = 1$, where $x\sin xy \ne 1$.", r"$\frac{y\sin xy}{1 - x\sin xy}$"),
    ],
    summary="Differentiates a relation with a squared sine of y and a cosine of x y, simplifies with a double angle and solves for the derivative.",
)

Q460 = video(
    vid="C5-V460", title="Solved: Sine Squared x Plus Cosine Squared y", concept="Implicit differentiation of squared trigonometric terms",
    pages="125", objective=r"Find $\frac{dy}{dx}$ from $\sin^2 x + \cos^2 y = 1$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find dy by dx for sine squared x plus cos squared y equals one. Pause and try it first.", r"$\sin^2 x + \cos^2 y = 1$"),
        ("0:35-1:10", "Do not be tempted to use the identity: the two angles are different. Differentiate both squares by the chain rule.",
         r"$2\sin x\cos x + 2\cos y(-\sin y)\frac{dy}{dx} = 0$"),
        ("1:10-1:50", "Each product is a double angle sine. Pause and solve for dy by dx.", r"$\sin 2x - \sin 2y\frac{dy}{dx} = 0$"),
        ("1:50-2:30", "Move one term across and divide, where sine two y is not zero.",
         r"$\frac{dy}{dx} = \frac{\sin 2x}{\sin 2y}$, $\sin 2y \ne 0$."),
    ],
    equations=[r"$\sin 2x - \sin 2y\frac{dy}{dx} = 0$"], examples=["Exercise 5.3 Q8"],
    pauses=[
        ("0:25", r"Try it first. Differentiate $\sin^2 x$ with respect to $x$.", r"$2\sin x\cos x = \sin 2x$"),
        ("1:30", r"Solve $\sin 2x - \sin 2y\frac{dy}{dx} = 0$.", r"$\frac{dy}{dx} = \frac{\sin 2x}{\sin 2y}$"),
    ],
    takeaway=r"The square of a trigonometric function of $y$ needs both the power rule and the factor $\frac{dy}{dx}$.", minutes=2.5,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $\sin^2 x + \sin^2 y = 1$, where $\sin 2y \ne 0$.", r"$-\frac{\sin 2x}{\sin 2y}$"),
        (r"Find $\frac{dy}{dx}$ if $\tan x + \tan y = 1$.", r"$-\frac{\sec^2 x}{\sec^2 y}$"),
    ],
    summary="Differentiates a relation between squared sine and squared cosine and writes the result with double angles.",
)

Q461 = video(
    vid="C5-V461", title="Solved: The Derivative of Inverse Sine", concept="Derivation of the derivative of inverse sine",
    pages="124", objective=r"Derive $\frac{d}{dx}(\sin^{-1} x)$ and find where it holds.", category=SOLVED,
    scenes=[
        ("0:00-0:40", "Find the derivative of f of x equals inverse sine x, assuming it exists. Pause and try it first.",
         r"$f(x) = \sin^{-1} x$"),
        ("0:40-1:20", "Let y be inverse sine x. Then x equals sine y, with y between minus half pi and half pi. Now differentiate both sides with respect to x.",
         r"$y = \sin^{-1} x$, $x = \sin y$, $1 = \cos y\frac{dy}{dx}$."),
        ("1:20-2:05", "To divide by cos y we need it to be non zero. Pause: which values of x must we leave out?",
         r"$\frac{dy}{dx} = \frac{1}{\cos y}$"),
        ("2:05-2:55", "Cos y vanishes at y equal to plus or minus half pi, that is at x equal to plus or minus one. For x strictly between them, pause and express cos y through x.",
         r"$x \in (-1, 1)$ and $\cos^2 y = 1 - \sin^2 y$."),
        ("2:55-3:30", "Here y lies strictly between minus half pi and half pi, where cosine is positive. So we take the positive root.",
         r"$\cos y = \sqrt{1 - x^2}$, so $\frac{dy}{dx} = \frac{1}{\sqrt{1 - x^2}}$ for $x \in (-1, 1)$."),
    ],
    equations=[r"$1 = \cos y\frac{dy}{dx}$", r"$\cos^2 y = 1 - x^2$"], examples=["Example 24"],
    pauses=[
        ("0:30", r"Try it first. Rewrite $y = \sin^{-1} x$ without the inverse function.", r"$x = \sin y$"),
        ("1:40", r"In $1 = \cos y\frac{dy}{dx}$, for which $x$ is $\cos y \ne 0$?", r"$x \ne \pm 1$, that is $x \in (-1, 1)$"),
        ("2:30", r"For $-\frac{\pi}{2} < y < \frac{\pi}{2}$ and $\sin y = x$, express $\cos y$ through $x$.", r"$\cos y = \sqrt{1 - x^2}$"),
    ],
    takeaway=r"$\frac{d}{dx}(\sin^{-1} x) = \frac{1}{\sqrt{1 - x^2}}$ on $(-1, 1)$.", minutes=3.5,
    post_check=[
        (r"Differentiate $\sin^{-1}(4x)$ for $-\frac{1}{4} < x < \frac{1}{4}$.", r"$\frac{4}{\sqrt{1 - 16x^2}}$"),
        (r"What is the slope of $y = \sin^{-1} x$ at $x = \frac{3}{5}$?", r"$\frac{5}{4}$"),
    ],
    summary="Rewrites inverse sine as an implicit relation, differentiates, finds the interval where division is allowed and uses the sign of cosine to finish.",
)

Q462 = video(
    vid="C5-V462", title="Solved: Inverse Sine of a Double Angle Form",
    concept="A substitution whose result depends on the interval", pages="125",
    objective=r"Differentiate $\sin^{-1}\left(\frac{2x}{1 + x^2}\right)$ on every interval where it is differentiable.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find dy by dx for y equals inverse sine of two x over one plus x squared. Notice that no interval is given. Pause and try it first.",
         r"$y = \sin^{-1}\left(\frac{2x}{1 + x^2}\right)$"),
        ("0:30-1:10", "Let x be tan theta, with theta between minus half pi and half pi. Pause: what does the fraction become?",
         r"$x = \tan\theta$, $-\frac{\pi}{2} < \theta < \frac{\pi}{2}$."),
        ("1:10-1:55", "It is sine of two theta. But two theta runs from minus pi to pi, which is wider than the principal branch. Pause: for which x is two theta on that branch?",
         r"$y = \sin^{-1}(\sin 2\theta)$, $-\pi < 2\theta < \pi$."),
        ("1:55-2:40", "Exactly for x from minus one to one. There y equals two theta. Now take x greater than one. Pause: what is inverse sine of sine two theta then?",
         r"For $|x| \le 1$: $y = 2\tan^{-1} x$. For $x > 1$: $\frac{\pi}{2} < 2\theta < \pi$."),
        ("2:40-3:20", "It is pi minus two theta. In the same way, for x less than minus one it is minus pi minus two theta.",
         r"$x > 1$: $y = \pi - 2\tan^{-1} x$; $x < -1$: $y = -\pi - 2\tan^{-1} x$."),
        ("3:20-4:00", "Differentiate each piece. Inside the interval the slope is two over one plus x squared; outside it is the negative of that. At plus and minus one the two sides disagree, so there is no derivative there.",
         r"$\frac{dy}{dx} = \frac{2}{1 + x^2}$ for $|x| < 1$ and $-\frac{2}{1 + x^2}$ for $|x| > 1$; a sketch of the graph with corners at $x = \pm 1$."),
    ],
    equations=[r"$\sin 2\theta = \frac{2\tan\theta}{1 + \tan^2\theta}$",
               r"Graph of $y = \sin^{-1}\left(\frac{2x}{1 + x^2}\right)$ with corners at $x = \pm 1$"],
    examples=["Exercise 5.3 Q9"],
    pauses=[
        ("0:20", r"Try it first. Which substitution suits $\frac{2x}{1 + x^2}$?", r"$x = \tan\theta$"),
        ("0:50", r"With $x = \tan\theta$, simplify $\frac{2x}{1 + x^2}$.", r"$\sin 2\theta$"),
        ("1:35", r"For which $x$ does $2\theta$ lie in $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$?", r"$-1 \le x \le 1$"),
        ("2:25", r"If $\frac{\pi}{2} < 2\theta < \pi$, what is $\sin^{-1}(\sin 2\theta)$?", r"$\pi - 2\theta$"),
    ],
    takeaway="When no interval is given, split the real line where the new angle leaves the principal branch.",
    minutes=4,
    post_check=[
        (r"Differentiate $\sin^{-1}\left(\frac{4x}{1 + 4x^2}\right)$ for $-\frac{1}{2} < x < \frac{1}{2}$.", r"$\frac{4}{1 + 4x^2}$"),
        (r"Differentiate $\sin^{-1}\left(\frac{4x}{1 + 4x^2}\right)$ for $x > \frac{1}{2}$.", r"$-\frac{4}{1 + 4x^2}$"),
    ],
    summary="Substitutes tan theta, finds that the simplification changes outside the interval from minus one to one, and gives the derivative on each interval.",
)

Q463 = video(
    vid="C5-V463", title="Solved: Inverse Tangent of a Triple Angle Form",
    concept="Simplifying with a triple angle tangent identity", pages="125",
    objective=r"Differentiate $\tan^{-1}\left(\frac{3x - x^3}{1 - 3x^2}\right)$ on the given interval.", category=SOLVED,
    scenes=[
        ("0:00-0:40", "Find dy by dx for y equals inverse tan of three x minus x cubed over one minus three x squared, with x between minus and plus one over root three. Pause and try it first.",
         r"$y = \tan^{-1}\left(\frac{3x - x^3}{1 - 3x^2}\right)$, $-\frac{1}{\sqrt{3}} < x < \frac{1}{\sqrt{3}}$."),
        ("0:40-1:15", "The shape is the triple angle formula for tangent. Put x equals tan theta.",
         r"$x = \tan\theta$, $\frac{3x - x^3}{1 - 3x^2} = \tan 3\theta$."),
        ("1:15-2:00", "Now translate the interval. Theta lies between minus and plus pi by six. Pause: where does three theta lie?",
         r"$-\frac{\pi}{6} < \theta < \frac{\pi}{6}$"),
        ("2:00-2:30", "Between minus and plus half pi, the principal branch of inverse tangent. So the inverse cancels.",
         r"$y = \tan^{-1}(\tan 3\theta) = 3\theta = 3\tan^{-1} x$"),
        ("2:30-3:00", "Differentiate: three times one over one plus x squared.", r"$\frac{dy}{dx} = \frac{3}{1 + x^2}$"),
    ],
    equations=[r"$\tan 3\theta = \frac{3\tan\theta - \tan^3\theta}{1 - 3\tan^2\theta}$"], examples=["Exercise 5.3 Q10"],
    pauses=[
        ("0:30", r"Try it first. Which substitution turns the fraction into a single tangent?", r"$x = \tan\theta$"),
        ("1:35", r"If $-\frac{\pi}{6} < \theta < \frac{\pi}{6}$, which interval contains $3\theta$?", r"$\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$"),
    ],
    takeaway="The given interval is exactly what lets the inverse tangent cancel.", minutes=3,
    post_check=[
        (r"For $-\frac{1}{2} < x < \frac{1}{2}$, differentiate $\tan^{-1}\left(\frac{4x}{1 - 4x^2}\right)$.", r"$\frac{4}{1 + 4x^2}$"),
        (r"If $x = \tan\theta$ with $\frac{1}{\sqrt{3}} < x < 1$, in which interval does $3\theta$ lie?", r"$\left(\frac{\pi}{2}, \frac{3\pi}{4}\right)$"),
    ],
    summary="Uses the tangent triple angle identity and the given interval to reduce the function to three times inverse tangent before differentiating.",
)

Q464 = video(
    vid="C5-V464", title="Solved: Inverse Cosine of a Double Angle Form",
    concept="Simplifying an inverse cosine with a double angle", pages="125",
    objective=r"Differentiate $\cos^{-1}\left(\frac{1 - x^2}{1 + x^2}\right)$ for $0 < x < 1$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find dy by dx for y equals inverse cos of one minus x squared over one plus x squared, with x between zero and one. Pause and try it first.",
         r"$y = \cos^{-1}\left(\frac{1 - x^2}{1 + x^2}\right)$, $0 < x < 1$."),
        ("0:35-1:15", "Put x equals tan theta. The fraction is one of the forms of cosine of two theta.",
         r"$x = \tan\theta$, $\frac{1 - \tan^2\theta}{1 + \tan^2\theta} = \cos 2\theta$."),
        ("1:15-2:05", "For x from zero to one, theta runs from zero to pi by four. Pause: where is two theta, and may inverse cosine cancel?",
         r"$0 < \theta < \frac{\pi}{4}$"),
        ("2:05-2:30", "Two theta lies between zero and half pi, inside the range of inverse cosine.",
         r"$y = 2\theta = 2\tan^{-1} x$"),
        ("2:30-3:00", "Differentiate.", r"$\frac{dy}{dx} = \frac{2}{1 + x^2}$"),
    ],
    equations=[r"$\cos 2\theta = \frac{1 - \tan^2\theta}{1 + \tan^2\theta}$"], examples=["Exercise 5.3 Q11"],
    pauses=[
        ("0:25", r"Try it first. Which substitution turns the fraction into a single cosine?", r"$x = \tan\theta$"),
        ("1:40", r"For $0 < \theta < \frac{\pi}{4}$, where does $2\theta$ lie, and is $\cos^{-1}(\cos 2\theta) = 2\theta$?",
         r"In $\left(0, \frac{\pi}{2}\right)$; yes, since this is inside $[0, \pi]$."),
    ],
    takeaway=r"Inverse cosine cancels for angles in $[0, \pi]$.", minutes=3,
    post_check=[
        (r"For $-1 < x < 0$, write $\cos^{-1}\left(\frac{1 - x^2}{1 + x^2}\right)$ in terms of $\tan^{-1} x$.", r"$-2\tan^{-1} x$"),
        (r"For $x > 0$, differentiate $\cos^{-1}\left(\frac{1 - 9x^2}{1 + 9x^2}\right)$.", r"$\frac{6}{1 + 9x^2}$"),
    ],
    summary="Substitutes tan theta, checks that the double angle lies in the range of inverse cosine and differentiates the simplified function.",
)

Q465 = video(
    vid="C5-V465", title="Solved: Inverse Sine of a Cosine Form", concept="Changing a cosine into a sine before cancelling",
    pages="125", objective=r"Differentiate $\sin^{-1}\left(\frac{1 - x^2}{1 + x^2}\right)$ for $0 < x < 1$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find dy by dx for y equals inverse sine of one minus x squared over one plus x squared, with x between zero and one. Pause and try it first.",
         r"$y = \sin^{-1}\left(\frac{1 - x^2}{1 + x^2}\right)$, $0 < x < 1$."),
        ("0:35-1:00", "With x equals tan theta and theta between zero and pi by four, the fraction is cosine of two theta.",
         r"$y = \sin^{-1}(\cos 2\theta)$"),
        ("1:00-1:45", "Inverse sine can only undo a sine. Pause and rewrite the cosine as a sine.", r"$\cos 2\theta = \sin(?)$"),
        ("1:45-2:25", "It is the sine of half pi minus two theta. That angle lies between zero and half pi, so the inverse cancels.",
         r"$y = \sin^{-1}\left(\sin\left(\frac{\pi}{2} - 2\theta\right)\right) = \frac{\pi}{2} - 2\tan^{-1} x$"),
        ("2:25-3:00", "Half pi is a constant. The derivative is minus two over one plus x squared.",
         r"$\frac{dy}{dx} = -\frac{2}{1 + x^2}$"),
    ],
    equations=[r"$\cos 2\theta = \sin\left(\frac{\pi}{2} - 2\theta\right)$"], examples=["Exercise 5.3 Q12"],
    pauses=[
        ("0:25", r"Try it first. Which substitution turns the fraction into a single cosine?", r"$x = \tan\theta$"),
        ("1:20", r"Write $\cos 2\theta$ as the sine of another angle on the principal branch, for $0 < \theta < \frac{\pi}{4}$.",
         r"$\sin\left(\frac{\pi}{2} - 2\theta\right)$"),
    ],
    takeaway="Match the inner function to the outer inverse before cancelling.", minutes=3,
    post_check=[
        (r"Write $\sin^{-1}(\cos\alpha)$ for $0 \le \alpha \le \pi$.", r"$\frac{\pi}{2} - \alpha$"),
        (r"Differentiate $\sin^{-1}(\cos(\tan^{-1} x))$ for $x > 0$.", r"$-\frac{1}{1 + x^2}$"),
    ],
    summary="Turns the cosine of a double angle into a sine of its complement, cancels the inverse sine and differentiates.",
)

Q466 = video(
    vid="C5-V466", title="Solved: Inverse Cosine of a Sine Form", concept="Changing a sine into a cosine before cancelling",
    pages="125", objective=r"Differentiate $\cos^{-1}\left(\frac{2x}{1 + x^2}\right)$ for $-1 < x < 1$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find dy by dx for y equals inverse cos of two x over one plus x squared, with x between minus one and one. Pause and try it first.",
         r"$y = \cos^{-1}\left(\frac{2x}{1 + x^2}\right)$, $-1 < x < 1$."),
        ("0:35-1:10", "Put x equals tan theta, so theta lies between minus and plus pi by four. The fraction is sine of two theta, and sine of two theta is the cosine of half pi minus two theta.",
         r"$y = \cos^{-1}(\sin 2\theta) = \cos^{-1}\left(\cos\left(\frac{\pi}{2} - 2\theta\right)\right)$"),
        ("1:10-1:55", "Before cancelling, pause: in which interval does half pi minus two theta lie?",
         r"$-\frac{\pi}{4} < \theta < \frac{\pi}{4}$"),
        ("1:55-2:30", "From zero to pi, the range of inverse cosine. So we may cancel.",
         r"$y = \frac{\pi}{2} - 2\theta = \frac{\pi}{2} - 2\tan^{-1} x$"),
        ("2:30-3:00", "Differentiate.", r"$\frac{dy}{dx} = -\frac{2}{1 + x^2}$"),
    ],
    equations=[r"$\sin 2\theta = \cos\left(\frac{\pi}{2} - 2\theta\right)$"], examples=["Exercise 5.3 Q13"],
    pauses=[
        ("0:25", r"Try it first. What does $\frac{2x}{1 + x^2}$ become when $x = \tan\theta$?", r"$\sin 2\theta$"),
        ("1:30", r"For $-\frac{\pi}{4} < \theta < \frac{\pi}{4}$, in which interval does $\frac{\pi}{2} - 2\theta$ lie?", r"$(0, \pi)$"),
    ],
    takeaway="Check that the complementary angle lies in the range of the inverse function.", minutes=3,
    post_check=[
        (r"For $-1 < x < 1$, find $\cos^{-1}\left(\frac{2x}{1 + x^2}\right) + \sin^{-1}\left(\frac{2x}{1 + x^2}\right)$.", r"$\frac{\pi}{2}$"),
        (r"For $-\frac{1}{3} < x < \frac{1}{3}$, differentiate $\cos^{-1}\left(\frac{6x}{1 + 9x^2}\right)$.", r"$-\frac{6}{1 + 9x^2}$"),
    ],
    summary="Writes the double angle sine as a cosine, checks the interval and differentiates the simplified inverse cosine.",
)

Q467 = video(
    vid="C5-V467", title="Solved: Inverse Sine with a Square Root", concept="The substitution x equals sine theta",
    pages="125", objective=r"Differentiate $\sin^{-1}(2x\sqrt{1 - x^2})$ on the given interval.", category=SOLVED,
    scenes=[
        ("0:00-0:40", "Find dy by dx for y equals inverse sine of two x times the root of one minus x squared, with x between minus and plus one over root two. Pause and try it first.",
         r"$y = \sin^{-1}(2x\sqrt{1 - x^2})$, $-\frac{1}{\sqrt{2}} < x < \frac{1}{\sqrt{2}}$."),
        ("0:40-1:15", "The root of one minus x squared asks for x equals sine theta. The interval for x gives theta between minus and plus pi by four.",
         r"$x = \sin\theta$, $-\frac{\pi}{4} < \theta < \frac{\pi}{4}$."),
        ("1:15-2:15", "Pause: simplify the expression inside, and say where two theta lies.",
         r"$2x\sqrt{1 - x^2}$ with $x = \sin\theta$."),
        ("2:15-2:55", "Cosine is positive here, so the root is cos theta, and the inside is sine of two theta. Two theta is on the principal branch.",
         r"$y = \sin^{-1}(\sin 2\theta) = 2\theta = 2\sin^{-1} x$"),
        ("2:55-3:30", "Differentiate: two over the root of one minus x squared.",
         r"$\frac{dy}{dx} = \frac{2}{\sqrt{1 - x^2}}$"),
    ],
    equations=[r"$2\sin\theta\cos\theta = \sin 2\theta$"], examples=["Exercise 5.3 Q14"],
    pauses=[
        ("0:30", r"Try it first. Which substitution removes the root in $\sqrt{1 - x^2}$?", r"$x = \sin\theta$"),
        ("1:45", r"With $x = \sin\theta$ and $-\frac{\pi}{4} < \theta < \frac{\pi}{4}$, simplify $2x\sqrt{1 - x^2}$ and locate $2\theta$.",
         r"$\sin 2\theta$, with $2\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$"),
    ],
    takeaway="Use the interval twice: to remove the square root and to cancel the inverse.", minutes=3.5,
    post_check=[
        (r"For $\frac{1}{\sqrt{2}} < x < 1$, write $\sin^{-1}(2x\sqrt{1 - x^2})$ using $\sin^{-1} x$.", r"$\pi - 2\sin^{-1} x$"),
        (r"For $-\frac{1}{2\sqrt{2}} < x < \frac{1}{2\sqrt{2}}$, differentiate $\sin^{-1}(4x\sqrt{1 - 4x^2})$.", r"$\frac{4}{\sqrt{1 - 4x^2}}$"),
    ],
    summary="Substitutes sine theta to remove a square root, uses the interval to cancel the inverse sine and differentiates.",
)

Q468 = video(
    vid="C5-V468", title="Solved: Inverse Secant on a Narrow Interval", concept="The substitution x equals cos theta for an inverse secant",
    pages="125", objective=r"Differentiate $\sec^{-1}\left(\frac{1}{2x^2 - 1}\right)$ on the given interval.", category=SOLVED,
    scenes=[
        ("0:00-0:40", "Find dy by dx for y equals inverse secant of one over two x squared minus one, with x between zero and one over root two. Pause and try it first.",
         r"$y = \sec^{-1}\left(\frac{1}{2x^2 - 1}\right)$, $0 < x < \frac{1}{\sqrt{2}}$."),
        ("0:40-1:20", "Two x squared minus one is the cosine of a double angle if x is cos theta. The reciprocal of cosine is secant.",
         r"$x = \cos\theta$, $\frac{1}{2x^2 - 1} = \sec 2\theta$."),
        ("1:20-2:15", "Now the interval. Pause: as x runs from zero to one over root two, where does two theta lie?",
         r"$\theta = \cos^{-1} x$"),
        ("2:15-2:55", "Theta lies between pi by four and half pi, so two theta lies between half pi and pi. That is inside the principal range of inverse secant.",
         r"$y = \sec^{-1}(\sec 2\theta) = 2\theta = 2\cos^{-1} x$"),
        ("2:55-3:30", "Differentiate. The inverse cosine brings a minus sign.",
         r"$\frac{dy}{dx} = -\frac{2}{\sqrt{1 - x^2}}$"),
    ],
    equations=[r"$\cos 2\theta = 2\cos^2\theta - 1$"], examples=["Exercise 5.3 Q15"],
    pauses=[
        ("0:30", r"Try it first. Which substitution turns $2x^2 - 1$ into the cosine of a double angle?", r"$x = \cos\theta$"),
        ("1:50", r"With $x = \cos\theta$ and $0 < x < \frac{1}{\sqrt{2}}$, in which interval does $2\theta$ lie?", r"$\left(\frac{\pi}{2}, \pi\right)$"),
    ],
    takeaway=r"$\sec^{-1}(\sec t) = t$ for $t \in [0, \pi]$, $t \ne \frac{\pi}{2}$.", minutes=3.5,
    post_check=[
        (r"For $-\frac{1}{\sqrt{2}} < x < 0$, differentiate $\sec^{-1}\left(\frac{1}{2x^2 - 1}\right)$.", r"$\frac{2}{\sqrt{1 - x^2}}$"),
        (r"For $0 < x < 1$, differentiate $\sec^{-1}\left(\frac{1}{x}\right)$.", r"$-\frac{1}{\sqrt{1 - x^2}}$"),
    ],
    summary="Substitutes cos theta, rewrites the argument as a secant, checks the interval and differentiates twice the inverse cosine.",
)

# ------------------------------------------------------------------ diagrams
D_Q9 = diagram(
    title="Graph with two corners",
    description=r"The graph of $y = \sin^{-1}\left(\frac{2x}{1 + x^2}\right)$ for $x$ from $-4$ to $4$, rising between $x = -1$ and $x = 1$ and falling outside, with corners at $\left(-1, -\frac{\pi}{2}\right)$ and $\left(1, \frac{\pi}{2}\right)$.",
    spec="White background, 16:9. Horizontal axis 'x' from −4 to 4 with ticks labelled '−4', '−1', '1', '4' and origin 'O'. Vertical axis 'y' from −2 to 2 with ticks labelled 'π/2' at 1.57 and '−π/2' at −1.57. Middle piece in blue #0072B2, smooth through (−1, −1.57), (−0.5, −0.93), (0, 0), (0.5, 0.93), (1, 1.57). Right piece in orange #E69F00, smooth through (1, 1.57), (1.5, 1.18), (2, 0.93), (3, 0.64), (4, 0.49). Left piece in orange, smooth through (−4, −0.49), (−3, −0.64), (−2, −0.93), (−1.5, −1.18), (−1, −1.57). Pink (#CC79A7) dots at (1, 1.57) labelled '(1, π/2)' and at (−1, −1.57) labelled '(−1, −π/2)'. The pieces must meet in visible sharp corners at the two dots.",
    labels=["x", "y", "O", "−4", "−1", "1", "4", "π/2", "−π/2", "(1, π/2)", "(−1, −π/2)"],
    alt="A curve that rises through the origin to a sharp peak at x equals 1 and has a matching sharp low point at x equals minus 1.",
    checks=["The function is odd: the graph is symmetric about the origin", "The corners are at x = 1 and x = −1",
            "The graph approaches the x axis for large positive and large negative x without touching it there"],
    reason="The sketch shows why the derivative changes sign and fails to exist at plus and minus one.",
    reason_codes=["GRAPH_CHART"], diagram_type="graph",
)

# ------------------------------------------------------------------ questions
QUESTIONS = [
    q(qid="eg22", kind="example", page=123, level="easy", video=Q451,
      question=r"Find $\frac{dy}{dx}$ if $x - y = \pi$.",
      steps=[r"One way is to solve for $y$: $y = x - \pi$. Then $\frac{dy}{dx} = 1$.",
             r"Alternatively, differentiate the relationship directly with respect to $x$: $\frac{d}{dx}(x - y) = \frac{d\pi}{dx}$.",
             r"$\frac{d\pi}{dx}$ is the derivative of the constant function with value $\pi$, so it is $0$.",
             r"Hence $\frac{d}{dx}(x) - \frac{d}{dx}(y) = 0$, which gives $\frac{dy}{dx} = \frac{dx}{dx} = 1$."],
      answer=r"$\frac{dy}{dx} = 1$",
      verify=["eq(-diff(x - y - pi, x)/diff(x - y - pi, y), 1)"]),

    q(qid="eg23", kind="example", page=123, level="medium", video=Q452,
      question=r"Find $\frac{dy}{dx}$, if $y + \sin y = \cos x$.",
      steps=[r"Differentiate the relationship directly with respect to $x$: $\frac{dy}{dx} + \frac{d}{dx}(\sin y) = \frac{d}{dx}(\cos x)$.",
             r"By the chain rule, $\frac{dy}{dx} + \cos y \cdot \frac{dy}{dx} = -\sin x$.",
             r"So $(1 + \cos y)\frac{dy}{dx} = -\sin x$.",
             r"Divide by $1 + \cos y$. This needs $\cos y \ne -1$, that is $y \ne (2n + 1)\pi$ for any integer $n$."],
      answer=r"$\frac{dy}{dx} = -\frac{\sin x}{1 + \cos y}$, where $y \ne (2n + 1)\pi$",
      verify=["eq(-diff(y + sin(y) - cos(x), x)/diff(y + sin(y) - cos(x), y), -sin(x)/(1 + cos(y)))"]),

    q(qid="ex5.3.q1", kind="exercise", page=125, level="easy", assign="c", video=Q453,
      question=FIND + r"$2x + 3y = \sin x$",
      steps=[r"Differentiate both sides with respect to $x$: $2 + 3\frac{dy}{dx} = \cos x$.",
             r"So $\frac{dy}{dx} = \frac{\cos x - 2}{3}$."],
      answer=r"$\frac{dy}{dx} = \frac{\cos x - 2}{3}$",
      verify=["eq(-diff(2*x + 3*y - sin(x), x)/diff(2*x + 3*y - sin(x), y), (cos(x) - 2)/3)"]),

    q(qid="ex5.3.q2", kind="exercise", page=125, level="easy", assign="b", video=Q454,
      question=FIND + r"$2x + 3y = \sin y$",
      hints=[r"Which terms of this relation will produce the factor $\frac{dy}{dx}$ when differentiated with respect to $x$?",
             r"The right side is a function of $y$, and $y$ is a function of $x$. Which rule applies?",
             r"Bring every term containing $\frac{dy}{dx}$ to one side and take it out as a common factor."],
      steps=[r"Differentiate both sides with respect to $x$: $2 + 3\frac{dy}{dx} = \cos y \cdot \frac{dy}{dx}$.",
             r"Collect the derivative terms: $(\cos y - 3)\frac{dy}{dx} = 2$.",
             r"Since $\cos y \le 1$, the factor $\cos y - 3$ is never zero.",
             r"So $\frac{dy}{dx} = \frac{2}{\cos y - 3}$."],
      answer=r"$\frac{dy}{dx} = \frac{2}{\cos y - 3}$",
      errors=[(r"$\frac{dy}{dx} = \frac{\cos y - 2}{3}$", r"The derivative of $\sin y$ with respect to $x$ is $\cos y \cdot \frac{dy}{dx}$, not just $\cos y$."),
              (r"$\frac{dy}{dx} = \frac{2}{3 - \cos y}$", r"Check the sign while collecting terms: from $2 + 3\frac{dy}{dx} = \cos y\frac{dy}{dx}$ we get $2 = (\cos y - 3)\frac{dy}{dx}$.")],
      verify=["eq(-diff(2*x + 3*y - sin(y), x)/diff(2*x + 3*y - sin(y), y), 2/(cos(y) - 3))"]),

    q(qid="ex5.3.q3", kind="exercise", page=125, level="medium", assign="c", video=Q455,
      question=FIND + r"$ax + by^2 = \cos y$",
      steps=[r"Here $a$ and $b$ are constants. Differentiate with respect to $x$: $a + 2by\frac{dy}{dx} = -\sin y\frac{dy}{dx}$.",
             r"Collect the derivative terms: $(2by + \sin y)\frac{dy}{dx} = -a$.",
             r"So $\frac{dy}{dx} = -\frac{a}{2by + \sin y}$, where $2by + \sin y \ne 0$."],
      answer=r"$\frac{dy}{dx} = -\frac{a}{2by + \sin y}$, where $2by + \sin y \ne 0$",
      verify=["eq(-diff(a*x + b*y**2 - cos(y), x)/diff(a*x + b*y**2 - cos(y), y), -a/(2*b*y + sin(y)))"]),

    q(qid="ex5.3.q4", kind="exercise", page=125, level="medium", assign="b", video=Q456,
      question=FIND + r"$xy + y^2 = \tan x + y$",
      hints=[r"Which term on the left is a product of two functions of $x$?",
             r"Differentiate $xy$ by the product rule and $y^2$ by the chain rule. Look carefully at the right side as well.",
             r"Move all terms containing $\frac{dy}{dx}$ to the left and all other terms to the right."],
      steps=[r"Differentiate with respect to $x$: $\left(y + x\frac{dy}{dx}\right) + 2y\frac{dy}{dx} = \sec^2 x + \frac{dy}{dx}$.",
             r"Collect the derivative terms: $(x + 2y - 1)\frac{dy}{dx} = \sec^2 x - y$.",
             r"So $\frac{dy}{dx} = \frac{\sec^2 x - y}{x + 2y - 1}$, where $x + 2y - 1 \ne 0$."],
      answer=r"$\frac{dy}{dx} = \frac{\sec^2 x - y}{x + 2y - 1}$, where $x + 2y \ne 1$",
      errors=[(r"$\frac{dy}{dx} = \frac{\sec^2 x - y}{x + 2y}$", r"The $y$ on the right side also depends on $x$. Its derivative $\frac{dy}{dx}$ moves to the left and gives the $-1$."),
              (r"$\frac{dy}{dx} = \frac{\sec^2 x}{x + 2y - 1}$", r"The product rule on $xy$ gives two terms, $y + x\frac{dy}{dx}$. The term $y$ has been lost.")],
      verify=["eq(-diff(x*y + y**2 - tan(x) - y, x)/diff(x*y + y**2 - tan(x) - y, y), (1/cos(x)**2 - y)/(x + 2*y - 1))"]),

    q(qid="ex5.3.q5", kind="exercise", page=125, level="easy", assign="c", video=Q457,
      question=FIND + r"$x^2 + xy + y^2 = 100$",
      steps=[r"Differentiate with respect to $x$: $2x + \left(y + x\frac{dy}{dx}\right) + 2y\frac{dy}{dx} = 0$.",
             r"So $(x + 2y)\frac{dy}{dx} = -(2x + y)$.",
             r"Hence $\frac{dy}{dx} = -\frac{2x + y}{x + 2y}$, where $x + 2y \ne 0$."],
      answer=r"$\frac{dy}{dx} = -\frac{2x + y}{x + 2y}$, where $x + 2y \ne 0$",
      verify=["eq(-diff(x**2 + x*y + y**2 - 100, x)/diff(x**2 + x*y + y**2 - 100, y), -(2*x + y)/(x + 2*y))"]),

    q(qid="ex5.3.q6", kind="exercise", page=125, level="medium", assign="b", video=Q458,
      question=FIND + r"$x^3 + x^2 y + x y^2 + y^3 = 81$",
      hints=[r"How many of the four terms on the left are products of a power of $x$ and a power of $y$?",
             r"Differentiate each such term by the product rule. Every power of $y$ that is differentiated brings the factor $\frac{dy}{dx}$.",
             r"Keep the terms with $\frac{dy}{dx}$ together on one side and move the rest across."],
      steps=[r"Differentiate with respect to $x$: $3x^2 + \left(2xy + x^2\frac{dy}{dx}\right) + \left(y^2 + 2xy\frac{dy}{dx}\right) + 3y^2\frac{dy}{dx} = 0$.",
             r"Collect the derivative terms: $(x^2 + 2xy + 3y^2)\frac{dy}{dx} = -(3x^2 + 2xy + y^2)$.",
             r"Now $x^2 + 2xy + 3y^2 = (x + y)^2 + 2y^2$, which is zero only when $x = y = 0$. That point is not on the curve, since $0 \ne 81$.",
             r"So $\frac{dy}{dx} = -\frac{3x^2 + 2xy + y^2}{x^2 + 2xy + 3y^2}$."],
      answer=r"$\frac{dy}{dx} = -\frac{3x^2 + 2xy + y^2}{x^2 + 2xy + 3y^2}$",
      errors=[(r"The right side stays $81$ after differentiating", r"$81$ is a constant, so its derivative is $0$."),
              (r"$\frac{d}{dx}(x^2 y)$ written as $2x\frac{dy}{dx}$", r"Use the product rule: the two factors are differentiated one at a time, giving $2xy + x^2\frac{dy}{dx}$.")],
      verify=["eq(-diff(x**3 + x**2*y + x*y**2 + y**3 - 81, x)/diff(x**3 + x**2*y + x*y**2 + y**3 - 81, y), -(3*x**2 + 2*x*y + y**2)/(x**2 + 2*x*y + 3*y**2))"]),

    q(qid="ex5.3.q7", kind="exercise", page=125, level="hard", assign="a", video=Q459,
      question=FIND + r"$\sin^2 y + \cos xy = \kappa$",
      steps=[r"Here $\kappa$ is a constant, so its derivative is $0$.",
             r"By the chain rule, $\frac{d}{dx}(\sin^2 y) = 2\sin y\cos y\frac{dy}{dx} = \sin 2y\frac{dy}{dx}$.",
             r"By the chain and product rules, $\frac{d}{dx}(\cos xy) = -\sin xy\left(y + x\frac{dy}{dx}\right)$.",
             r"So $\sin 2y\frac{dy}{dx} - y\sin xy - x\sin xy\frac{dy}{dx} = 0$.",
             r"Hence $(\sin 2y - x\sin xy)\frac{dy}{dx} = y\sin xy$, and $\frac{dy}{dx} = \frac{y\sin xy}{\sin 2y - x\sin xy}$ where the denominator is not zero."],
      answer=r"$\frac{dy}{dx} = \frac{y\sin xy}{\sin 2y - x\sin xy}$, where $\sin 2y \ne x\sin xy$",
      verify=["eq(-diff(sin(y)**2 + cos(x*y) - k, x)/diff(sin(y)**2 + cos(x*y) - k, y), y*sin(x*y)/(sin(2*y) - x*sin(x*y)))"]),

    q(qid="ex5.3.q8", kind="exercise", page=125, level="medium", assign="c", video=Q460,
      question=FIND + r"$\sin^2 x + \cos^2 y = 1$",
      steps=[r"Differentiate with respect to $x$: $2\sin x\cos x + 2\cos y(-\sin y)\frac{dy}{dx} = 0$.",
             r"Using $2\sin A\cos A = \sin 2A$: $\sin 2x - \sin 2y\frac{dy}{dx} = 0$.",
             r"So $\frac{dy}{dx} = \frac{\sin 2x}{\sin 2y}$, where $\sin 2y \ne 0$."],
      answer=r"$\frac{dy}{dx} = \frac{\sin 2x}{\sin 2y}$, where $\sin 2y \ne 0$",
      verify=["eq(-diff(sin(x)**2 + cos(y)**2 - 1, x)/diff(sin(x)**2 + cos(y)**2 - 1, y), sin(2*x)/sin(2*y))"]),

    q(qid="eg24", kind="example", page=124, level="medium", video=Q461,
      question=r"Find the derivative of $f$ given by $f(x) = \sin^{-1} x$ assuming it exists.",
      steps=[r"Let $y = \sin^{-1} x$. Then $x = \sin y$.",
             r"Differentiating both sides with respect to $x$: $1 = \cos y\frac{dy}{dx}$.",
             r"So $\frac{dy}{dx} = \frac{1}{\cos y} = \frac{1}{\cos(\sin^{-1} x)}$.",
             r"This is defined only for $\cos y \ne 0$, that is $\sin^{-1} x \ne -\frac{\pi}{2}, \frac{\pi}{2}$, that is $x \ne -1, 1$. So $x \in (-1, 1)$.",
             r"For $x \in (-1, 1)$ we have $\sin(\sin^{-1} x) = x$, so $\cos^2 y = 1 - \sin^2 y = 1 - x^2$.",
             r"Since $y \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, $\cos y$ is positive, so $\cos y = \sqrt{1 - x^2}$.",
             r"Therefore $\frac{dy}{dx} = \frac{1}{\cos y} = \frac{1}{\sqrt{1 - x^2}}$."],
      answer=r"$f'(x) = \frac{1}{\sqrt{1 - x^2}}$ for $x \in (-1, 1)$",
      verify=["eq(diff(asin(x), x), 1/sqrt(1 - x**2))",
              "abs(N(diff(asin(x), x).subs(x, R(3, 10)) - 1/sqrt(1 - R(9, 100)))) < 1e-12"]),

    q(qid="ex5.3.q9", kind="exercise", page=125, level="hard", assign="a", video=Q462, s_diagram=D_Q9,
      question=FIND + r"$y = \sin^{-1}\left(\frac{2x}{1 + x^2}\right)$",
      steps=[r"The question gives no interval. Since $|2x| \le 1 + x^2$, the function is defined for all real $x$. The form of the derivative depends on where $x$ lies.",
             r"Put $x = \tan\theta$ with $-\frac{\pi}{2} < \theta < \frac{\pi}{2}$. Then $\frac{2x}{1 + x^2} = \sin 2\theta$, so $y = \sin^{-1}(\sin 2\theta)$ with $-\pi < 2\theta < \pi$.",
             r"If $|x| < 1$, then $-\frac{\pi}{2} < 2\theta < \frac{\pi}{2}$, so $y = 2\theta = 2\tan^{-1} x$ and $\frac{dy}{dx} = \frac{2}{1 + x^2}$.",
             r"If $x > 1$, then $\frac{\pi}{2} < 2\theta < \pi$, so $y = \pi - 2\theta = \pi - 2\tan^{-1} x$ and $\frac{dy}{dx} = -\frac{2}{1 + x^2}$.",
             r"If $x < -1$, then $-\pi < 2\theta < -\frac{\pi}{2}$, so $y = -\pi - 2\theta = -\pi - 2\tan^{-1} x$ and $\frac{dy}{dx} = -\frac{2}{1 + x^2}$.",
             r"At $x = 1$ the left hand derivative is $1$ and the right hand derivative is $-1$; at $x = -1$ they are $-1$ and $1$. So $y$ is not differentiable at $x = \pm 1$."],
      answer=r"$\frac{dy}{dx} = \frac{2}{1 + x^2}$ for $|x| < 1$ and $\frac{dy}{dx} = -\frac{2}{1 + x^2}$ for $|x| > 1$; the derivative does not exist at $x = \pm 1$",
      verify=["abs(N(diff(asin(2*x/(1 + x**2)), x).subs(x, R(1, 2)) - 2/(1 + R(1, 4)))) < 1e-12",
              "abs(N(diff(asin(2*x/(1 + x**2)), x).subs(x, 2) + R(2, 5))) < 1e-12",
              "abs(N(diff(asin(2*x/(1 + x**2)), x).subs(x, -3) + R(1, 5))) < 1e-12",
              "abs(N(asin(R(4, 5)) - (pi - 2*atan(2)))) < 1e-12",
              "abs(N(asin(R(-3, 5)) - (-pi - 2*atan(-3)))) < 1e-12"]),

    q(qid="ex5.3.q10", kind="exercise", page=125, level="medium", assign="b", video=Q463,
      question=FIND + r"$y = \tan^{-1}\left(\frac{3x - x^3}{1 - 3x^2}\right)$, $-\frac{1}{\sqrt{3}} < x < \frac{1}{\sqrt{3}}$",
      hints=[r"Which trigonometric identity has the shape $\frac{3t - t^3}{1 - 3t^2}$?",
             r"Put $x = \tan\theta$ and rewrite the interval of $x$ as an interval for $\theta$.",
             r"Check whether the new angle lies where inverse tangent undoes tangent. Then return to $x$ before differentiating."],
      steps=[r"Put $x = \tan\theta$. Since $-\frac{1}{\sqrt{3}} < x < \frac{1}{\sqrt{3}}$, we have $-\frac{\pi}{6} < \theta < \frac{\pi}{6}$.",
             r"$\frac{3x - x^3}{1 - 3x^2} = \frac{3\tan\theta - \tan^3\theta}{1 - 3\tan^2\theta} = \tan 3\theta$.",
             r"Here $-\frac{\pi}{2} < 3\theta < \frac{\pi}{2}$, so $y = \tan^{-1}(\tan 3\theta) = 3\theta = 3\tan^{-1} x$.",
             r"Therefore $\frac{dy}{dx} = \frac{3}{1 + x^2}$."],
      answer=r"$\frac{dy}{dx} = \frac{3}{1 + x^2}$",
      errors=[(r"$\frac{dy}{dx} = \frac{1}{1 + x^2}$", r"The simplified function is three times the inverse tangent. Keep the factor $3$."),
              (r"$\frac{dy}{dx} = \frac{1}{1 + \left(\frac{3x - x^3}{1 - 3x^2}\right)^2}$", r"This is only the derivative of the outer function. Either multiply by the derivative of the fraction or simplify first.")],
      verify=["eq(diff(atan((3*x - x**3)/(1 - 3*x**2)), x), 3/(1 + x**2))"]),

    q(qid="ex5.3.q11", kind="exercise", page=125, level="medium", assign="b", video=Q464,
      question=FIND + r"$y = \cos^{-1}\left(\frac{1 - x^2}{1 + x^2}\right)$, $0 < x < 1$",
      hints=[r"Which double angle formula can be written using only $\tan\theta$ and has this shape?",
             r"With your substitution, find the interval for $\theta$ and then for $2\theta$.",
             r"Compare the interval of $2\theta$ with the principal range of inverse cosine."],
      steps=[r"Put $x = \tan\theta$. Since $0 < x < 1$, we have $0 < \theta < \frac{\pi}{4}$.",
             r"$\frac{1 - x^2}{1 + x^2} = \frac{1 - \tan^2\theta}{1 + \tan^2\theta} = \cos 2\theta$.",
             r"Here $0 < 2\theta < \frac{\pi}{2}$, which lies in $[0, \pi]$, so $y = \cos^{-1}(\cos 2\theta) = 2\theta = 2\tan^{-1} x$.",
             r"Therefore $\frac{dy}{dx} = \frac{2}{1 + x^2}$."],
      answer=r"$\frac{dy}{dx} = \frac{2}{1 + x^2}$",
      errors=[(r"$\frac{dy}{dx} = -\frac{2}{1 + x^2}$", r"On $0 < x < 1$ the angle $2\theta$ lies in $\left(0, \frac{\pi}{2}\right)$, so $\cos^{-1}(\cos 2\theta) = +2\theta$. If you differentiate without simplifying, the minus sign of the inverse cosine rule cancels the minus sign in the derivative of the fraction."),
              (r"$\frac{dy}{dx} = 2$", r"$2\theta$ is not $2x$. Return to $x$ through $\theta = \tan^{-1} x$ and differentiate that.")],
      verify=["abs(N(diff(acos((1 - x**2)/(1 + x**2)), x).subs(x, R(1, 2)) - R(8, 5))) < 1e-12",
              "abs(N(diff(acos((1 - x**2)/(1 + x**2)), x).subs(x, R(9, 10)) - 2/(1 + R(81, 100)))) < 1e-12"]),

    q(qid="ex5.3.q12", kind="exercise", page=125, level="medium", assign="b", video=Q465,
      question=FIND + r"$y = \sin^{-1}\left(\frac{1 - x^2}{1 + x^2}\right)$, $0 < x < 1$",
      hints=[r"The fraction is a cosine of a double angle for a suitable substitution. Which one?",
             r"Inverse sine can only cancel a sine. Which identity changes a cosine into a sine?",
             r"Check that your new angle lies between $-\frac{\pi}{2}$ and $\frac{\pi}{2}$ when $0 < x < 1$."],
      steps=[r"Put $x = \tan\theta$ with $0 < \theta < \frac{\pi}{4}$. Then $\frac{1 - x^2}{1 + x^2} = \cos 2\theta = \sin\left(\frac{\pi}{2} - 2\theta\right)$.",
             r"Here $0 < \frac{\pi}{2} - 2\theta < \frac{\pi}{2}$, which is on the principal branch.",
             r"So $y = \frac{\pi}{2} - 2\theta = \frac{\pi}{2} - 2\tan^{-1} x$.",
             r"Therefore $\frac{dy}{dx} = -\frac{2}{1 + x^2}$."],
      answer=r"$\frac{dy}{dx} = -\frac{2}{1 + x^2}$",
      errors=[(r"$\frac{dy}{dx} = \frac{2}{1 + x^2}$", r"After simplifying, the function is $\frac{\pi}{2} - 2\theta$. The angle enters with a minus sign."),
              (r"$\frac{dy}{dx} = \frac{\pi}{2} - \frac{2}{1 + x^2}$", r"$\frac{\pi}{2}$ is a constant, so its derivative is $0$.")],
      verify=["abs(N(diff(asin((1 - x**2)/(1 + x**2)), x).subs(x, R(1, 2)) + R(8, 5))) < 1e-12",
              "abs(N(diff(asin((1 - x**2)/(1 + x**2)), x).subs(x, R(1, 5)) + 2/(1 + R(1, 25)))) < 1e-12"]),

    q(qid="ex5.3.q13", kind="exercise", page=125, level="medium", assign="c", video=Q466,
      question=FIND + r"$y = \cos^{-1}\left(\frac{2x}{1 + x^2}\right)$, $-1 < x < 1$",
      steps=[r"Put $x = \tan\theta$ with $-\frac{\pi}{4} < \theta < \frac{\pi}{4}$. Then $\frac{2x}{1 + x^2} = \sin 2\theta = \cos\left(\frac{\pi}{2} - 2\theta\right)$.",
             r"Here $0 < \frac{\pi}{2} - 2\theta < \pi$, which is in the principal range of inverse cosine.",
             r"So $y = \frac{\pi}{2} - 2\tan^{-1} x$.",
             r"Therefore $\frac{dy}{dx} = -\frac{2}{1 + x^2}$."],
      answer=r"$\frac{dy}{dx} = -\frac{2}{1 + x^2}$",
      verify=["abs(N(diff(acos(2*x/(1 + x**2)), x).subs(x, R(1, 2)) + R(8, 5))) < 1e-12",
              "abs(N(diff(acos(2*x/(1 + x**2)), x).subs(x, R(-3, 5)) + 2/(1 + R(9, 25)))) < 1e-12"]),

    q(qid="ex5.3.q14", kind="exercise", page=125, level="hard", assign="a", video=Q467,
      question=FIND + r"$y = \sin^{-1}\left(2x\sqrt{1 - x^2}\right)$, $-\frac{1}{\sqrt{2}} < x < \frac{1}{\sqrt{2}}$",
      steps=[r"Put $x = \sin\theta$. Since $-\frac{1}{\sqrt{2}} < x < \frac{1}{\sqrt{2}}$, we have $-\frac{\pi}{4} < \theta < \frac{\pi}{4}$.",
             r"Here $\cos\theta > 0$, so $\sqrt{1 - x^2} = \cos\theta$ and $2x\sqrt{1 - x^2} = 2\sin\theta\cos\theta = \sin 2\theta$.",
             r"Also $-\frac{\pi}{2} < 2\theta < \frac{\pi}{2}$, so $y = \sin^{-1}(\sin 2\theta) = 2\theta = 2\sin^{-1} x$.",
             r"Therefore $\frac{dy}{dx} = \frac{2}{\sqrt{1 - x^2}}$."],
      answer=r"$\frac{dy}{dx} = \frac{2}{\sqrt{1 - x^2}}$",
      verify=["abs(N(diff(asin(2*x*sqrt(1 - x**2)), x).subs(x, R(1, 2)) - 2/sqrt(R(3, 4)))) < 1e-12",
              "abs(N(diff(asin(2*x*sqrt(1 - x**2)), x).subs(x, R(-3, 10)) - 2/sqrt(1 - R(9, 100)))) < 1e-12"]),

    q(qid="ex5.3.q15", kind="exercise", page=125, level="hard", assign="b", video=Q468,
      question=FIND + r"$y = \sec^{-1}\left(\frac{1}{2x^2 - 1}\right)$, $0 < x < \frac{1}{\sqrt{2}}$",
      hints=[r"Which substitution turns $2x^2 - 1$ into the cosine of a double angle?",
             r"Find the interval of your angle from the interval of $x$. Remember that cosine decreases from $0$ to $\pi$.",
             r"Write the argument as a secant and check that the double angle lies in the principal range of inverse secant."],
      steps=[r"Put $x = \cos\theta$. Since $0 < x < \frac{1}{\sqrt{2}}$, we have $\frac{\pi}{4} < \theta < \frac{\pi}{2}$.",
             r"$2x^2 - 1 = 2\cos^2\theta - 1 = \cos 2\theta$, so $\frac{1}{2x^2 - 1} = \sec 2\theta$.",
             r"Here $\frac{\pi}{2} < 2\theta < \pi$, which lies in $[0, \pi]$ and avoids $\frac{\pi}{2}$. So $y = \sec^{-1}(\sec 2\theta) = 2\theta = 2\cos^{-1} x$.",
             r"Therefore $\frac{dy}{dx} = -\frac{2}{\sqrt{1 - x^2}}$."],
      answer=r"$\frac{dy}{dx} = -\frac{2}{\sqrt{1 - x^2}}$",
      errors=[(r"$\frac{dy}{dx} = \frac{2}{\sqrt{1 - x^2}}$", r"Here $\theta = \cos^{-1} x$, and its derivative carries a minus sign."),
              (r"Taking $0 < \theta < \frac{\pi}{4}$ for $0 < x < \frac{1}{\sqrt{2}}$", r"Cosine decreases: $x$ near $0$ means $\theta$ near $\frac{\pi}{2}$.")],
      verify=["abs(N(diff(asec(1/(2*x**2 - 1)), x).subs(x, R(3, 10)) + 2/sqrt(1 - R(9, 100)))) < 1e-12",
              "abs(N(asec(1/(2*R(1, 4) - 1)) - 2*acos(R(1, 2)))) < 1e-12"]),
]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name="Functions Given Implicitly", sections=["5.3.2"],
        objective="Differentiate a relation between two variables without first solving it for the dependent variable.",
        summary="Explicit and implicit descriptions of a function, the factor that every term in y brings, and the term by term method.",
        concepts=[
            concept(
                name="A Curve You Cannot Solve for y", role="hook", pages="122", videos=[V401], diagrams=[I_HOOK],
                key_terms=["relation", "dependence of $y$ on $x$"],
                blocks=[
                    ("hook", r"Here is a relation between $x$ and $y$:" "\n"
                             r"$x + \sin xy - y = 0$" "\n"
                             r"The point $(0, 0)$ satisfies it, and the nearby points that satisfy it lie on a smooth curve. How steep is that curve at the origin?"),
                    ("text", r"The usual plan is to write $y = f(x)$ and then differentiate. Here $y$ appears outside the sine and also inside it. There is no easy step that leaves $y$ alone."),
                    ("text", r"Compare it with $x - y - \pi = 0$. One line gives $y = x - \pi$, and the slope is $1$ everywhere."),
                    ("explore", r"Check that $x = 0$, $y = 0$ satisfies $x + \sin xy - y = 0$. Then try to rearrange the relation for $y$, and write down exactly where you get stuck."),
                    ("text", r"In both relations there is no doubt that $y$ depends on $x$. So $\frac{dy}{dx}$ should make sense in both. Next you will learn how to find it without solving for $y$ first."),
                ],
            ),
            concept(
                name="Explicit and Implicit Functions", role="formalise", pages="122 to 123", videos=[V402],
                diagrams=[I_EXPLICIT], refs=["D: explicit and implicit functions"],
                objective="Distinguish between an explicit and an implicit description of a function.", bloom="Understand",
                key_terms=["explicit function", "implicit function"],
                blocks=[
                    ("text", r"So far the functions you differentiated were written in the form $y = f(x)$. A function need not arrive in that form. Look at two relationships:" "\n"
                             r"$x - y - \pi = 0$" "\n"
                             r"$x + \sin xy - y = 0$"),
                    ("definition", r"Explicit function. When a relationship between $x$ and $y$ is expressed in a way that makes it easy to solve for $y$ and write $y = f(x)$, we say that $y$ is given as an explicit function of $x$."),
                    ("definition", r"Implicit function. When it is not easy to solve for $y$, but it is still understood that $y$ is a function of $x$, we say that the relationship gives the function implicitly."),
                    ("text", r"The first relationship can be solved: $y = x - \pi$. In the second there seems to be no easy way to solve for $y$. Still, $y$ depends on $x$ in both."),
                    ("text", r"One equation can hold more than one function. From $x^2 + y^2 = 25$ you get two choices for $-5 \le x \le 5$, namely $y = \sqrt{25 - x^2}$ and $y = -\sqrt{25 - x^2}$. Each is a function. The equation of the circle describes both at once."),
                    ("predict", r"Is $y$ given explicitly or implicitly as a function of $x$ in $y^5 + y = x$? Decide and give a reason. Check: implicitly. There is no easy way to solve this fifth degree expression for $y$."),
                ],
            ),
            concept(
                name="A Term in y Hides a Factor", role="explore", pages="122 to 123", videos=[V403], diagrams=[I_YTERM],
                misconceptions=["MC7"],
                objective="Test whether the derivative of a power of $y$ with respect to $x$ can ignore how $y$ depends on $x$.",
                bloom="Analyse", key_terms=["chain rule", "differentiation with respect to $x$"],
                blocks=[
                    ("explore", r"Take $y = 3x$, so that $y^2 = 9x^2$." "\n"
                                r"(i) Differentiate $9x^2$ with respect to $x$." "\n"
                                r"(ii) Write $2y$ in terms of $x$." "\n"
                                r"(iii) Divide the result of (i) by the result of (ii). Where have you met that number?" "\n"
                                r"Repeat the three steps with $y = x^3$."),
                    ("predict", r"If $y = 5x + 1$, what is $\frac{d}{dx}(y^2)$? Commit to an answer before you expand anything. Check: expanding, $y^2 = 25x^2 + 10x + 1$ has derivative $50x + 10$, which is $2y \cdot 5$."),
                    ("text", r"In every case the quotient is $\frac{dy}{dx}$. For $y = 3x$ we get $\frac{d}{dx}(y^2) = 18x = 2y \cdot 3$. For $y = x^3$ we get $\frac{d}{dx}(y^2) = 6x^5 = 2y \cdot 3x^2$."),
                    ("explore", "Open the tool Implicit Differentiation, Move by Move. Differentiate a relation term by term, choose the rate of every factor and check the line your answer gives against the curve."),
                    ("formula", r"If $y$ is a differentiable function of $x$ and $g$ is differentiable, the chain rule gives" "\n"
                                r"$\frac{d}{dx}\left(g(y)\right) = g'(y) \cdot \frac{dy}{dx}$"),
                    ("watch_for", r"A common slip is $\frac{d}{dx}(y^2) = 2y$. That is the derivative with respect to $y$. With respect to $x$ it is $2y\frac{dy}{dx}$."),
                ],
            ),
            concept(
                name="Differentiating a Relation Term by Term", role="derive", pages="122 to 123", videos=[V404],
                diagrams=[I_METHOD],
                objective=r"Compute $\frac{dy}{dx}$ from an implicit relation by differentiating both sides and solving.",
                bloom="Apply", key_terms=["implicit differentiation", "product rule", "chain rule"],
                blocks=[
                    ("text", r"Suppose a relation defines $y$ as a differentiable function of $x$. Then its two sides are equal as functions of $x$, so their derivatives with respect to $x$ are equal. We differentiate the relation as it stands."),
                    ("derivation", "The method.\n"
                                   r"Step 1: differentiate both sides with respect to $x$." "\n"
                                   r"Step 2: for a term in $y$ alone, use the chain rule, so the factor $\frac{dy}{dx}$ appears." "\n"
                                   r"Step 3: for a mixed term such as $xy$, use the product rule." "\n"
                                   r"Step 4: collect all terms containing $\frac{dy}{dx}$ on one side and take it out as a factor." "\n"
                                   r"Step 5: divide, and state when the divisor is zero."),
                    ("formula", "Terms you will meet often:\n"
                                r"$\frac{d}{dx}(y^n) = ny^{n - 1}\frac{dy}{dx}$ for a positive integer $n$" "\n"
                                r"$\frac{d}{dx}(\sin y) = \cos y\frac{dy}{dx}$ and $\frac{d}{dx}(\cos y) = -\sin y\frac{dy}{dx}$" "\n"
                                r"$\frac{d}{dx}(xy) = y + x\frac{dy}{dx}$" "\n"
                                r"A constant, such as $\pi$ or $100$, has derivative $0$."),
                    ("text", r"Back to the opening question, $x + \sin xy - y = 0$." "\n"
                             r"$1 + \cos xy\left(y + x\frac{dy}{dx}\right) - \frac{dy}{dx} = 0$" "\n"
                             r"$1 + y\cos xy = (1 - x\cos xy)\frac{dy}{dx}$" "\n"
                             r"$\frac{dy}{dx} = \frac{1 + y\cos xy}{1 - x\cos xy}$, where $x\cos xy \ne 1$." "\n"
                             r"At the origin the slope is $1$."),
                    ("teaching_example", r"Partly worked. Find the slope of $y^3 + xy = 10$ at the point $(1, 2)$." "\n"
                                         r"Step 1: differentiate: $3y^2\frac{dy}{dx} + $ ____ $ + x\frac{dy}{dx} = 0$." "\n"
                                         r"Step 2: take out the derivative: ( ____ ) $\frac{dy}{dx} = -y$." "\n"
                                         r"Step 3: so $\frac{dy}{dx} =$ ____." "\n"
                                         r"Step 4: at $(1, 2)$ the slope is ____." "\n"
                                         r"Check: $y$; then $3y^2 + x$; then $-\frac{y}{3y^2 + x}$; then $-\frac{2}{13}$."),
                    ("note", r"The answer usually contains both $x$ and $y$. That is expected. To get a number, put in a point that satisfies the relation."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg22", "eg23"], summary="Differentiating a linear relation in two ways and a relation involving the sine of y."),
    qtopic(group="Exercise 5.3", qids=["ex5.3.q1", "ex5.3.q2", "ex5.3.q3", "ex5.3.q4", "ex5.3.q5", "ex5.3.q6", "ex5.3.q7", "ex5.3.q8"],
           summary="Finding the derivative from relations with polynomial and trigonometric terms."),
    topic(
        name="Derivatives of Inverse Trigonometric Functions", sections=["5.3.3"],
        objective="Derive and use the derivatives of the inverse sine, inverse cosine and inverse tangent functions.",
        summary="Continuity of inverse trigonometric functions, the reciprocal slope idea and the derivatives with their domains.",
        concepts=[
            concept(
                name="Mirror Graphs and Reciprocal Slopes", role="explore", pages="124", videos=[V405], diagrams=[I_MIRROR],
                refs=["Remark: inverse trig continuity"],
                objective="Predict the slope of an inverse function from the slope of the original function at the mirrored point.",
                bloom="Understand", key_terms=["inverse function", "mirror image", "reciprocal slope"],
                blocks=[
                    ("remark", r"Inverse trigonometric functions are continuous functions. This chapter states the fact and does not prove it. The next task is to differentiate them, and the tool is the chain rule."),
                    ("explore", r"The graph of $y = \sin^{-1} x$ is the mirror image, in the line $y = x$, of the graph of $y = \sin x$ for $-\frac{\pi}{2} \le x \le \frac{\pi}{2}$." "\n"
                                r"The point $\left(\frac{\pi}{6}, \frac{1}{2}\right)$ lies on the sine graph, and the slope there is $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$." "\n"
                                r"Sketch both graphs. Mark the mirrored point. What happens to a small step across and a small step up when they are reflected?"),
                    ("predict", r"What is the slope of $y = \sin^{-1} x$ at $\left(\frac{1}{2}, \frac{\pi}{6}\right)$? Decide before you read on. Check: reflection swaps the step across with the step up, so the slope is the reciprocal, $\frac{2}{\sqrt{3}}$."),
                    ("text", r"Going a step beyond this chapter, here is the same idea in symbols, for any inverse function. Let $y = f^{-1}(x)$. This says $x = f(y)$, an implicit relation between $x$ and $y$. Assume that $\frac{dy}{dx}$ exists and differentiate both sides with respect to $x$:" "\n"
                             r"$1 = f'(y)\frac{dy}{dx}$" "\n"
                             r"So $\frac{dy}{dx} = \frac{1}{f'(y)}$ whenever $f'(y) \ne 0$."),
                    ("watch_for", r"The sine graph is flat at $x = \pm\frac{\pi}{2}$. After reflection these flat places stand upright at $x = \pm 1$. So $\sin^{-1} x$ has no finite derivative there."),
                    ("note", r"$\sin^{-1} x$ means the inverse function. It is not $\frac{1}{\sin x}$."),
                ],
            ),
            concept(
                name="Inverse Cosine and Inverse Tangent", role="derive", pages="124", videos=[V406], diagrams=[I_COSTAN],
                refs=["P: inverse trig derivatives"],
                objective="Derive the derivatives of the inverse cosine and inverse tangent functions together with their domains.",
                bloom="Analyse", key_terms=["principal value branch", "domain of the derivative"],
                blocks=[
                    ("formula", "Derivatives of three inverse trigonometric functions:\n"
                                r"$\frac{d}{dx}(\sin^{-1} x) = \frac{1}{\sqrt{1 - x^2}}$, with domain of $f'$ equal to $(-1, 1)$" "\n"
                                r"$\frac{d}{dx}(\cos^{-1} x) = -\frac{1}{\sqrt{1 - x^2}}$, with domain of $f'$ equal to $(-1, 1)$" "\n"
                                r"$\frac{d}{dx}(\tan^{-1} x) = \frac{1}{1 + x^2}$, with domain of $f'$ equal to $\mathbb{R}$" "\n"
                                "The inverse sine result is derived in the worked question that follows these cards. The chapter only lists the other two results; their derivations are added here."),
                    ("derivation", r"Inverse cosine. Let $y = \cos^{-1} x$, so $x = \cos y$ with $0 \le y \le \pi$." "\n"
                                   r"Assume the derivative exists and differentiate with respect to $x$: $1 = -\sin y\frac{dy}{dx}$." "\n"
                                   r"So $\frac{dy}{dx} = -\frac{1}{\sin y}$. This needs $\sin y \ne 0$, that is $y \ne 0, \pi$, that is $x \ne \pm 1$." "\n"
                                   r"For $x \in (-1, 1)$ we have $0 < y < \pi$, so $\sin y > 0$ and $\sin y = \sqrt{1 - \cos^2 y} = \sqrt{1 - x^2}$." "\n"
                                   r"Hence $\frac{d}{dx}(\cos^{-1} x) = -\frac{1}{\sqrt{1 - x^2}}$."),
                    ("derivation", r"Inverse tangent. Let $y = \tan^{-1} x$, so $x = \tan y$ with $-\frac{\pi}{2} < y < \frac{\pi}{2}$." "\n"
                                   r"Differentiate with respect to $x$: $1 = \sec^2 y\frac{dy}{dx}$." "\n"
                                   r"Since $\sec^2 y$ is never zero, $\frac{dy}{dx} = \frac{1}{\sec^2 y} = \frac{1}{1 + \tan^2 y} = \frac{1}{1 + x^2}$." "\n"
                                   r"This holds for every real $x$."),
                    ("remark", r"A quick consistency test: $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$ on $[-1, 1]$. The right side is constant, so the two derivatives must add to $0$ on $(-1, 1)$. They do."),
                    ("teaching_example", r"Partly worked. Differentiate $y = \tan^{-1}(5x)$." "\n"
                                         r"Step 1: the outer function gives $\frac{1}{1 + (5x)^2}$." "\n"
                                         r"Step 2: the inner function $5x$ has derivative ____." "\n"
                                         r"Step 3: so $\frac{dy}{dx} =$ ____." "\n"
                                         r"Check: $5$; then $\frac{5}{1 + 25x^2}$."),
                    ("watch_for", r"The domain of a derivative can be smaller than the domain of the function: $\sin^{-1} x$ is defined on $[-1, 1]$, but its derivative only on $(-1, 1)$."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg24"], summary="Deriving the derivative of the inverse sine function."),
    topic(
        name="Simplifying by Substitution", sections=["5.3.3"],
        objective="Reduce an inverse trigonometric function by a trigonometric substitution on a stated interval and then differentiate.",
        summary="When an inverse trigonometric function cancels the function inside it, and which substitution unfolds a given algebraic form.",
        concepts=[
            concept(
                name="When an Inverse Undoes Its Function", role="understand", pages="124 to 125", videos=[V407],
                diagrams=[I_BRANCH], misconceptions=["MC8"],
                objective="Decide whether an inverse trigonometric function cancels the function inside it, and find the value when it does not.",
                bloom="Evaluate", key_terms=["principal value branch"],
                blocks=[
                    ("text", r"Many functions of the form $\sin^{-1}(\ldots)$ become simple if we can cancel, as in $\sin^{-1}(\sin t) = t$. This is true only on the principal value branch."),
                    ("property", r"$\sin^{-1}(\sin t) = t$ exactly when $-\frac{\pi}{2} \le t \le \frac{\pi}{2}$." "\n"
                                 r"$\cos^{-1}(\cos t) = t$ exactly when $0 \le t \le \pi$." "\n"
                                 r"$\tan^{-1}(\tan t) = t$ exactly when $-\frac{\pi}{2} < t < \frac{\pi}{2}$." "\n"
                                 r"$\sec^{-1}(\sec t) = t$ exactly when $0 \le t \le \pi$ and $t \ne \frac{\pi}{2}$."),
                    ("text", r"Outside the branch, look for the angle on the branch that gives the same value. Since $\sin t = \sin(\pi - t)$, we get $\sin^{-1}(\sin t) = \pi - t$ for $\frac{\pi}{2} \le t \le \frac{3\pi}{2}$."),
                    ("watch_for", r"$\sin^{-1}\left(\sin\frac{5\pi}{6}\right) = \frac{\pi}{6}$, not $\frac{5\pi}{6}$. The number $\frac{5\pi}{6}$ is not on the principal branch."),
                    ("predict", r"What is $\cos^{-1}\left(\cos\frac{5\pi}{3}\right)$? Decide first. Check: $\frac{5\pi}{3}$ is outside $[0, \pi]$. Since $\cos\frac{5\pi}{3} = \cos\frac{\pi}{3}$, the value is $\frac{\pi}{3}$."),
                    ("explore", r"Open the tool Principal Branch and Derivative Sign. Turn the angle through its whole range for the sine, cosine and tangent pairs, and watch what each inverse function hands back and with what slope."),
                    ("note", r"This affects derivatives too. For $\frac{\pi}{2} < t < \frac{3\pi}{2}$ the function $\sin^{-1}(\sin t)$ equals $\pi - t$, so its derivative is $-1$, not $1$."),
                ],
            ),
            concept(
                name="Choosing a Substitution", role="apply", pages="124 to 125", videos=[V408], diagrams=[I_SUBST],
                misconceptions=["MC8"],
                objective="Simplify an inverse trigonometric expression by a substitution, check the interval and differentiate.",
                bloom="Apply", key_terms=["trigonometric substitution", "multiple angle"],
                blocks=[
                    ("text", r"Differentiating something like $\sin^{-1}\left(3x - 4x^3\right)$ directly gives a long square root. A substitution that turns the inside into the sine of a multiple angle is far quicker."),
                    ("formula", "Forms and the substitutions that unfold them:\n"
                                r"$\sqrt{1 - x^2}$: put $x = \sin\theta$ or $x = \cos\theta$." "\n"
                                r"$\frac{2x}{1 + x^2}$: put $x = \tan\theta$; it becomes $\sin 2\theta$." "\n"
                                r"$\frac{1 - x^2}{1 + x^2}$: put $x = \tan\theta$; it becomes $\cos 2\theta$." "\n"
                                r"$\frac{2x}{1 - x^2}$: put $x = \tan\theta$; it becomes $\tan 2\theta$." "\n"
                                r"$\frac{3x - x^3}{1 - 3x^2}$: put $x = \tan\theta$; it becomes $\tan 3\theta$." "\n"
                                r"$3x - 4x^3$: put $x = \sin\theta$; it becomes $\sin 3\theta$." "\n"
                                r"$2x^2 - 1$: put $x = \cos\theta$; it becomes $\cos 2\theta$."),
                    ("text", "The routine.\n"
                             "Step 1: substitute.\n"
                             r"Step 2: turn the given interval for $x$ into an interval for $\theta$." "\n"
                             "Step 3: find the interval of the multiple angle.\n"
                             "Step 4: cancel the inverse only if that angle is on the principal branch. Otherwise move to the branch first.\n"
                             r"Step 5: write the result in terms of $x$ and differentiate."),
                    ("teaching_example", r"Partly worked. Differentiate $y = \sin^{-1}(3x - 4x^3)$ for $-\frac{1}{2} < x < \frac{1}{2}$." "\n"
                                         r"Step 1: put $x = \sin\theta$. The interval for $\theta$ is ____." "\n"
                                         r"Step 2: $3x - 4x^3 = \sin 3\theta$, and $3\theta$ lies in ____." "\n"
                                         r"Step 3: so $y =$ ____ $= 3\sin^{-1} x$." "\n"
                                         r"Step 4: $\frac{dy}{dx} =$ ____." "\n"
                                         r"Check: $\left(-\frac{\pi}{6}, \frac{\pi}{6}\right)$; then $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$; then $3\theta$; then $\frac{3}{\sqrt{1 - x^2}}$."),
                    ("watch_for", "A substitution without an interval is not finished. The same formula can have different derivatives on different intervals."),
                ],
            ),
        ],
    ),
    qtopic(group="Exercise 5.3", qids=["ex5.3.q9", "ex5.3.q10", "ex5.3.q11", "ex5.3.q12", "ex5.3.q13", "ex5.3.q14", "ex5.3.q15"],
           summary="Differentiating inverse trigonometric functions after a substitution on the correct interval."),
    topic(
        name="Look Back: Implicit Derivatives", sections=["5.3.2", "5.3.3"],
        objective="Summarise implicit and inverse trigonometric differentiation and test yourself against common mistakes.",
        summary="Key ideas, two common mistakes with counter examples, and a self check.",
        concepts=[
            concept(
                name="Key Ideas on Implicit Derivatives", role="reflect", pages="122 to 125", videos=[V409],
                diagrams=[I_LOOK], misconceptions=["MC7", "MC8"], key_terms=["implicit function", "inverse trigonometric derivative"],
                blocks=[
                    ("summary", r"A function may be given explicitly, as $y = f(x)$, or implicitly through a relation in $x$ and $y$." "\n"
                                r"To differentiate implicitly, differentiate both sides, use the chain rule on every term in $y$ and solve for $\frac{dy}{dx}$." "\n"
                                r"Inverse trigonometric functions are continuous." "\n"
                                r"$\frac{d}{dx}(\sin^{-1} x) = \frac{1}{\sqrt{1 - x^2}}$ and $\frac{d}{dx}(\cos^{-1} x) = -\frac{1}{\sqrt{1 - x^2}}$ on $(-1, 1)$; $\frac{d}{dx}(\tan^{-1} x) = \frac{1}{1 + x^2}$ for all real $x$." "\n"
                                "A trigonometric substitution can shorten the work, provided the interval is checked."),
                    ("watch_for", r"Mistake: the derivative of $y^2$ with respect to $x$ is $2y$." "\n"
                                  r"Counter example: if $y = 3x$ then $y^2 = 9x^2$ has derivative $18x = 2y \cdot 3$, not $2y = 6x$."),
                    ("watch_for", r"Mistake: $\sin^{-1}(\sin t) = t$ for every real $t$." "\n"
                                  r"Counter example: $\sin^{-1}\left(\sin\frac{5\pi}{6}\right) = \frac{\pi}{6}$, not $\frac{5\pi}{6}$."),
                    ("checklist", "I can tell an explicit description of a function from an implicit one.\n"
                                  r"I can find $\frac{dy}{dx}$ from an implicit relation and say where my answer holds." "\n"
                                  "I can derive and use the derivatives of inverse sine, inverse cosine and inverse tangent.\n"
                                  "I can simplify with a substitution and check the interval before cancelling an inverse."),
                ],
            ),
        ],
    ),
]

# ------------------------------------------------------------------ diagram decisions
ALG = "LATEX_ARITHMETIC: differentiating the relation is typeset as algebra; no figure is needed"
SUB = "LATEX_ARITHMETIC: substitution, interval and derivative are complete in text"
DECISIONS = {
    "eg22": ("none", "none", ALG),
    "eg23": ("none", "none", ALG),
    "ex5.3.q1": ("none", "none", ALG),
    "ex5.3.q2": ("none", "none", ALG),
    "ex5.3.q3": ("none", "none", ALG),
    "ex5.3.q4": ("none", "none", ALG),
    "ex5.3.q5": ("none", "none", ALG),
    "ex5.3.q6": ("none", "none", ALG),
    "ex5.3.q7": ("none", "none", ALG),
    "ex5.3.q8": ("none", "none", ALG),
    "eg24": ("none", "none", "TEXT_SUFFICIENT: the derivation is algebraic and uses only the principal value range"),
    "ex5.3.q9": ("none", "optional", "GRAPH_CHART: a sketch shows the sharp corners at plus and minus one; the algebra is complete without it"),
    "ex5.3.q10": ("none", "none", SUB),
    "ex5.3.q11": ("none", "none", SUB),
    "ex5.3.q12": ("none", "none", SUB),
    "ex5.3.q13": ("none", "none", SUB),
    "ex5.3.q14": ("none", "none", SUB),
    "ex5.3.q15": ("none", "none", SUB),
}

MODULE = module(
    mid="M4", title="Implicit and Inverse Trigonometric Derivatives", short="Implicit Derivatives",
    sections="5.3.2, 5.3.3", pages="122 to 125",
    summary="Functions given implicitly, how to differentiate a relation without solving it, the derivatives of inverse trigonometric functions and simplification by substitution.",
    objectives=[
        "Distinguish between explicit and implicit descriptions of a function.",
        r"Find $\frac{dy}{dx}$ from an implicit relation using the chain and product rules.",
        "Derive the derivatives of the inverse sine, inverse cosine and inverse tangent functions with their domains.",
        "Simplify inverse trigonometric functions by substitution on a stated interval and differentiate them.",
    ],
    success=[
        "I can differentiate a relation in two variables without solving it first.",
        "I can state and derive the derivatives of the inverse sine, cosine and tangent functions.",
        "I can choose a substitution and use the interval to cancel an inverse function correctly.",
        "I can say where my derivative does not exist.",
    ],
    minutes=240,
    recall=[
        (r"Differentiate $\sin(x^3)$ with respect to $x$.", r"$3x^2\cos(x^3)$, by the chain rule.", "previous module"),
        (r"State the product rule for $\frac{d}{dx}(uv)$.", r"$u'v + uv'$", "previous module"),
        (r"What is the principal value of $\sin^{-1}\left(-\frac{1}{2}\right)$?", r"$-\frac{\pi}{6}$", "Class 12 Chapter 2"),
    ],
    progression={
        "Hook": ("A curve through the origin whose relation cannot easily be solved for y.", "Card: A Curve You Cannot Solve for y; video C5-V401"),
        "Recall": ("Retrieval of the chain rule, the product rule and a principal value.", "Recall questions on the first card"),
        "Explore": ("Students find the missing factor in the derivative of a square of y and the slope of a mirrored graph.", "Cards: A Term in y Hides a Factor; Mirror Graphs and Reciprocal Slopes"),
        "Understand": ("Principal value branches decide when an inverse cancels.", "Video C5-V407"),
        "Formalise": ("Explicit and implicit functions; continuity of inverse trigonometric functions.", "Card: Explicit and Implicit Functions; video C5-V402"),
        "Derive and Prove": ("The method of implicit differentiation and the derivatives of inverse cosine and inverse tangent; inverse sine in a worked question.", "Videos C5-V404, C5-V406, C5-V461"),
        "Apply": ("Solved examples and substitution before differentiating.", "Examples 22 to 24; card: Choosing a Substitution"),
        "Practise": ("Implicit relations and inverse trigonometric functions of increasing difficulty.", "Exercise 5.3 questions 1 to 15"),
        "Challenge": ("The question with no stated interval and the inverse secant on a narrow interval.", "Exercise 5.3 questions 9 and 15"),
        "Reflect": ("Summary and two misconceptions with counter examples.", "Card: Key Ideas on Implicit Derivatives; video C5-V409"),
    },
    misconceptions=["MC7", "MC8"],
    topics=TOPICS,
    questions=QUESTIONS,
    diagram_decisions=DECISIONS,
)
