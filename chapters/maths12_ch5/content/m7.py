# -*- coding: utf-8 -*-
"""M7: Parametric Forms and Second Order Derivatives (5.6, 5.7, pages 134 to 140)."""
from dsl import module, topic, qtopic, concept, q, video, diagram, concept_image

SOLVED = "Solved examples and problem-solving methods"
RECAP = "Concept recap and misconception correction"
CONCEPT = "Concept explanation"
GRAPH = "Graphical or geometrical visualisation"
DERIVE = "Mathematical derivations and proofs"
NONE = ["none: concept only"]

PAR = (r"If $x$ and $y$ are connected parametrically by the equations given below, without eliminating the parameter, "
       r"find $\frac{dy}{dx}$." "\n")
SEC = "Find the second order derivative of the function given below." "\n"


def L(*lines):
    return "\n".join(lines)


# ------------------------------------------------------------------ concept images
I_PATH = concept_image(
    title="A third variable places each point",
    description=r"The rules $x = 2t$ and $y = t^2 - 4$ with a table of five values of $t$ in which only the row $t = 0$ is filled, beside axes holding the one point that row gives. The other points, the path and its slope are left to find.",
    spec="White background, 16:9, two parts side by side. Left third: a table with three columns headed 't', 'x = 2t' and 'y = t² − 4' and five rows with t equal to −2, −1, 0, 1, 2. Only the row t = 0 is filled, reading 0, 0, −4. In the other four rows the x cell and the y cell each hold a pink (#CC79A7) '?'. Headings in ink #2B2B2B with a grey (#6B7280) rule below. Right two thirds: axes with equal units, x from −5 to 5, y from −5 to 2, axis names 'x' and 'y', origin 'O', ticks labelled '−4' and '4' on the x axis and '−4' on the y axis. One filled blue (#0072B2) dot at (0, −4) with a small orange (#E69F00) tag 't = 0'. In the upper right of the axes the pink tag 'path and slope = ?'. No other dot and no curve.",
    labels=["t", "x = 2t", "y = t² − 4", "−2", "−1", "0", "1", "2", "−4", "4", "?", "t = 0", "path and slope = ?",
            "x", "y", "O"],
    context=r"At $t = 0$: $(x, y) = (0, -4)$. The card asks the student to find the points for $t = -2, -1, 1, 2$, namely $(-4, 0)$, $(-2, -3)$, $(2, -3)$, $(4, 0)$, to plot them and to estimate a slope, so none of these is drawn.",
    alt="A table of parameter values with one row filled, beside axes holding the single point that row gives.",
    checks=["Only the row t = 0 of the table is filled", "Exactly one dot is drawn, at (0, −4)",
            "No curve and no numerical slope appear"],
    must_not_show=["the other four points", "a curve through the points", "a numerical slope", "a formula for dy/dx"],
)

I_FORM = concept_image(
    title="One parameter drives both variables",
    description=r"The parameter $t$ feeding two separate rules, $x = f(t)$ and $y = g(t)$, with a dashed link showing that $x$ and $y$ are related only through $t$. Below, two different parametric descriptions of the same curve $y = x^2$.",
    spec="White background, 16:9. Upper half: a rounded box 't' (pink #CC79A7) at the top centre, with two arrows going down, to the left to a box 'x = f(t)' (blue #0072B2) and to the right to a box 'y = g(t)' (orange #E69F00). A dashed grey (#6B7280) double headed arrow joins the two lower boxes, tagged 'linked through t'. At the top right, small text 't : parameter'. Lower half: a heading 'one curve, two descriptions' and under it two lines side by side, 'x = t, y = t²' on the left and 'x = t³, y = t⁶' on the right, each with a short grey arrow pointing to a single centred text 'y = x²' in green #009E73.",
    labels=["t", "x = f(t)", "y = g(t)", "linked through t", "t : parameter", "one curve, two descriptions",
            "x = t, y = t²", "x = t³, y = t⁶", "y = x²"],
    context=r"With $x = t$, $y = t^2 = x^2$; with $x = t^3$, $y = t^6 = (t^3)^2 = x^2$. Both $t$ and $t^3$ take every real value, so both describe the whole parabola.",
    alt="A parameter feeding x and y, and two parametric descriptions that give the same parabola.",
    checks=["Both lower descriptions point to the same equation y = x²", "There is no direct solid arrow from x to y"],
)

I_CHAIN = concept_image(
    title="Divide the two rates",
    description=r"A triangle of rates: $t$ changes $x$ at the rate $\frac{dx}{dt}$, $x$ changes $y$ at the rate $\frac{dy}{dx}$, and the direct rate from $t$ to $y$ is $\frac{dy}{dt}$. Underneath is the resulting quotient with its condition.",
    spec="White background, 16:9. Upper two thirds: three rounded boxes at the corners of a wide triangle, 't' at the bottom left (pink #CC79A7), 'x' at the top centre (blue #0072B2), 'y' at the bottom right (orange #E69F00). An arrow from t to x tagged 'dx/dt', an arrow from x to y tagged 'dy/dx', and a long arrow along the bottom from t to y tagged 'dy/dt'. Lower third, centred: the line 'dy/dt = (dy/dx) × (dx/dt)' in ink #2B2B2B, below it the line 'dy/dx = (dy/dt) ÷ (dx/dt)' in green #009E73 and beside it the condition 'when dx/dt ≠ 0' in grey #6B7280.",
    labels=["t", "x", "y", "dx/dt", "dy/dx", "dy/dt", "dy/dt = (dy/dx) × (dx/dt)", "dy/dx = (dy/dt) ÷ (dx/dt)",
            "when dx/dt ≠ 0"],
    context=r"Chain rule: $\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}$, hence $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$ when $\frac{dx}{dt} \ne 0$.",
    alt="A triangle linking t, x and y with their rates, above the quotient rule for the parametric derivative.",
    checks=["The path through x multiplies the two rates", "The condition dx/dt ≠ 0 appears beside the quotient"],
)

I_SAMEX = concept_image(
    title="Same x, two different points",
    description=r"The curve $x = t^2 + 1$, $y = t^3 - 3t$, which crosses itself, with the two points that share $x = 5$ marked by their parameter values.",
    spec="White background, 16:9. Axes with equal units, x from 0 to 7, y from −5 to 5, axis names 'x' and 'y', origin 'O', ticks labelled '1', '4' and '5' on the x axis and '−2' and '2' on the y axis. A smooth blue (#0072B2) curve through, in order, (5.84, −4.05), (5, −2), (4, 0), (3.25, 1.13), (2, 2), (1.25, 1.38), (1, 0), (1.25, −1.38), (2, −2), (3.25, −1.13), (4, 0), (5, 2), (5.84, 4.05). A dashed grey (#6B7280) vertical line x = 5 tagged 'x = 5'. A pink (#CC79A7) dot at (5, 2) tagged 't = 2' and an orange (#E69F00) dot at (5, −2) tagged 't = −2'. At the top left, in ink #2B2B2B, the two lines 'x = t² + 1' and 'y = t³ − 3t'.",
    labels=["x = t² + 1", "y = t³ − 3t", "x = 5", "t = 2", "t = −2", "1", "4", "5", "−2", "2", "x", "y", "O"],
    context=r"At $t = \pm 2$: $x = 5$, $y = \pm 2$. The curve crosses itself at $(4, 0)$, reached at $t = \pm\sqrt{3}$.",
    alt="A looped curve on which a vertical line picks out two different points with different parameter values.",
    checks=["The curve passes through (1, 0) and crosses itself at (4, 0)",
            "The two marked points lie on the same vertical line", "No tangent lines are drawn"],
    must_not_show=["tangent lines at the marked points", "any slope value"],
)

I_ELLIPSE = concept_image(
    title="An identity turns a curve into a parameter",
    description=r"The ellipse $\frac{x^2}{9} + \frac{y^2}{4} = 1$ with a point written as $(3\cos\theta, 2\sin\theta)$, and the identity that makes this choice work.",
    spec="White background, 16:9. Left two thirds: centred axes with equal units, x from −4 to 4, y from −3 to 3, axis names 'x' and 'y', origin 'O', ticks labelled '−3' and '3' on the x axis and '−2' and '2' on the y axis. A blue (#0072B2) ellipse with semi axes 3 along x and 2 along y. A pink (#CC79A7) dot at (1.5, 1.73) with a leader line to the tag '(3 cos θ, 2 sin θ)'. Right third: three stacked lines, 'x²/9 + y²/4 = 1' in ink #2B2B2B, then 'put x = 3 cos θ, y = 2 sin θ' in orange #E69F00, then 'cos²θ + sin²θ = 1' in green #009E73.",
    labels=["x²/9 + y²/4 = 1", "put x = 3 cos θ, y = 2 sin θ", "cos²θ + sin²θ = 1", "(3 cos θ, 2 sin θ)", "−3", "3",
            "−2", "2", "x", "y", "O"],
    context=r"$\frac{9\cos^2\theta}{9} + \frac{4\sin^2\theta}{4} = 1$. The marked point is at $\theta = \frac{\pi}{3}$: $(1.5, \sqrt{3})$. $\theta$ is the parameter, not the polar angle of the point, so no angle arc is drawn.",
    alt="An ellipse with a general point written in terms of a parameter, beside the identity that confirms it.",
    checks=["The ellipse crosses the x axis at ±3 and the y axis at ±2", "No angle arc is drawn at the origin"],
    must_not_show=["an angle marked at the origin", "a slope formula"],
)

I_SLOPE = concept_image(
    title="The slope is itself a function",
    description=r"The graph of $y = x^3 - 3x^2$ above the graph of its slope $3x^2 - 6x$, with a third empty panel asking for the slope of the slope.",
    spec="White background, 16:9, three panels in a row separated by thin grey (#6B7280) lines. Panel one, heading 'y = x³ − 3x²': axes x from −1 to 4, y from −5 to 17, axis names 'x' and 'y', ticks labelled '1', '2' and '3' on the x axis and '−4' on the y axis; a smooth blue (#0072B2) curve through (−1, −4), (0, 0), (1, −2), (2, −4), (3, 0), (4, 16). Panel two, heading 'slope: 3x² − 6x': axes x from −1 to 4, y from −5 to 25, ticks labelled '1', '2' and '3' on the x axis and '−3' and '9' on the y axis; a smooth orange (#E69F00) curve through (−1, 9), (0, 0), (1, −3), (2, 0), (3, 9), (4, 24). Panel three, heading 'slope of the slope': empty axes with the same x range and a large pink (#CC79A7) '?' in the middle. A grey arrow from panel one to panel two and from panel two to panel three, each tagged 'differentiate'.",
    labels=["y = x³ − 3x²", "slope: 3x² − 6x", "slope of the slope", "differentiate", "?", "x", "y", "1", "2", "3",
            "−4", "−3", "9"],
    context=r"$y(x) = x^3 - 3x^2$ has $y' = 3x^2 - 6x$ and $y'' = 6x - 6$. The third panel is left blank because the card asks the student to find it.",
    alt="A cubic curve, the graph of its slope, and an empty panel waiting for the slope of that slope.",
    checks=["The orange graph is zero exactly where the blue curve is flat, at x = 0 and x = 2",
            "The third panel contains no curve or formula"],
    must_not_show=["the expression 6x − 6", "a straight line graph in the third panel"],
)

I_NOTATION = concept_image(
    title="Many names for the second derivative",
    description=r"A ladder from $y = f(x)$ to its first and second order derivatives, with the different notations for the second order derivative gathered beside the top step.",
    spec="White background, 16:9. Left half: three rounded boxes stacked vertically, bottom 'y = f(x)' (blue #0072B2), middle 'dy/dx = f′(x)' (orange #E69F00), top 'd/dx (dy/dx)' (green #009E73), joined by upward arrows each tagged 'differentiate w.r.t. x'. Beside the arrow between middle and top, in grey #6B7280, 'if f′ is differentiable'. Right half: a bracket from the top box to a vertical list in ink #2B2B2B: 'd²y/dx²', 'f″(x)', 'D²y', 'y″', 'y₂', with the heading 'second order derivative'. At the very top a faint dashed grey arrow above the top box tagged 'higher orders, similarly'.",
    labels=["y = f(x)", "dy/dx = f′(x)", "d/dx (dy/dx)", "differentiate w.r.t. x", "if f′ is differentiable",
            "second order derivative", "d²y/dx²", "f″(x)", "D²y", "y″", "y₂", "higher orders, similarly"],
    context=r"$\frac{d^2y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right) = f''(x)$, also written $D^2 y$, $y''$, $y_2$.",
    alt="A three step ladder from a function to its second order derivative with five notations listed.",
    checks=["The notations listed are five", "The condition on f′ is placed at the second differentiation"],
)

I_TWICE = concept_image(
    title="Differentiating a product twice",
    description=r"A tree showing how the product $uv$ splits into two terms at the first differentiation and into four at the second, two of which combine.",
    spec="White background, 16:9. A tree from top to bottom. Top node 'uv' in ink #2B2B2B. Two branches to nodes 'u′v' (blue #0072B2) and 'uv′' (orange #E69F00). Each of these branches again into two nodes: from 'u′v' to 'u″v' and 'u′v′'; from 'uv′' to 'u′v′' and 'uv″'. The two 'u′v′' nodes are circled together by one pink (#CC79A7) loop. Level tags at the left edge: 'y', 'y′', 'y″'. At the bottom, in green #009E73, 'y″ = u″v + 2u′v′ + uv″'.",
    labels=["uv", "u′v", "uv′", "u″v", "u′v′", "uv″", "y", "y′", "y″", "y″ = u″v + 2u′v′ + uv″"],
    context=r"$(uv)' = u'v + uv'$ and $(uv)'' = u''v + u'v' + u'v' + uv'' = u''v + 2u'v' + uv''$.",
    alt="A branching tree of the terms that appear when a product is differentiated twice.",
    checks=["There are four nodes on the lowest level", "The two equal middle terms are grouped by one loop"],
)

I_PARAM2 = concept_image(
    title="The second derivative divides by dx/dt again",
    description=r"A two stage pipeline for parametric equations: first the quotient that gives the slope, then the same quotient applied to that slope.",
    spec="White background, 16:9. Two horizontal rows. Row one, heading 'first order': a stacked quotient with numerator 'dy/dt' and denominator 'dx/dt' separated by a horizontal fraction bar, then an arrow to a box 'dy/dx' (orange #E69F00). Row two, heading 'second order': a stacked quotient with numerator 'd/dt (dy/dx)' and denominator 'dx/dt', then an arrow to a box 'd²y/dx²' (green #009E73). A curved grey (#6B7280) arrow carries the box 'dy/dx' of row one down into the numerator of row two. The two denominators 'dx/dt' are written in pink #CC79A7. At the bottom, small grey text 'valid when dx/dt ≠ 0'.",
    labels=["first order", "second order", "dy/dt", "dx/dt", "dy/dx", "d/dt (dy/dx)", "d²y/dx²", "valid when dx/dt ≠ 0"],
    context=r"$\frac{d^2y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right) = \frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{\frac{dx}{dt}}$ for $\frac{dx}{dt} \ne 0$.",
    alt="Two rows of quotients showing that the slope is differentiated in the parameter and divided by dx by dt again.",
    checks=["dx/dt appears in both denominators", "The numerator of the second row is the t derivative of dy/dx"],
    must_not_show=["a quotient of second derivatives with respect to t"],
)

I_PROVE = concept_image(
    title="How to prove a relation between y and its derivatives",
    description=r"A flow of four steps for proving an identity that contains $y$, $y_1$ and $y_2$.",
    spec="White background, 16:9. Four rounded boxes in a row joined by grey (#6B7280) arrows: 'find y₁' (blue #0072B2), 'find y₂' (blue #0072B2), 'substitute in one side' (orange #E69F00), 'group like terms and compare' (green #009E73). Under the first two boxes a bracket tagged 'differentiate'. Under the last box a short curved arrow going back to the first box region with the tag 'or spot y inside y₂' in pink #CC79A7.",
    labels=["find y₁", "find y₂", "substitute in one side", "group like terms and compare", "differentiate",
            "or spot y inside y₂"],
    context=r"Two routes are used: substitute $y$, $y_1$, $y_2$ into the left side and simplify, or recognise a multiple of $y$ or $y_1$ inside $y_2$.",
    alt="A four step flow for proving relations that involve a function and its first two derivatives.",
    checks=["The four boxes read from left to right in order", "No particular function is shown"],
)

I_CLEAR = concept_image(
    title="Clear the root first, then differentiate",
    description=r"Three lines for $y = \log\left(x + \sqrt{x^2 + 1}\right)$: the first derivative, the same equation with the root moved across, and a question mark for the relation obtained by differentiating once more.",
    spec="White background, 16:9. Three stacked rows joined by downward grey (#6B7280) arrows. Row one: 'y = log(x + √(x² + 1))' in ink #2B2B2B. Row two: 'y₁ = 1/√(1 + x²)' in blue #0072B2 with a side tag on the arrow above it 'differentiate'. Row three: '√(1 + x²) · y₁ = 1' in orange #E69F00 with the arrow tag 'multiply across'. Below row three a further arrow tagged 'differentiate again' leading to a large pink (#CC79A7) '?'.",
    labels=["y = log(x + √(x² + 1))", "y₁ = 1/√(1 + x²)", "√(1 + x²) · y₁ = 1", "differentiate", "multiply across",
            "differentiate again", "?"],
    context=r"$y_1 = \frac{1 + \frac{x}{\sqrt{x^2 + 1}}}{x + \sqrt{x^2 + 1}} = \frac{1}{\sqrt{x^2 + 1}}$. Differentiating $\sqrt{1 + x^2}\,y_1 = 1$ gives $(1 + x^2)y_2 + x y_1 = 0$, which the card asks the student to reach.",
    alt="A logarithmic function, its first derivative, the cleared equation and an unknown next relation.",
    checks=["The final relation is not written", "The cleared equation has 1 on the right"],
    must_not_show=["the relation containing y₂"],
)

I_SIDEWAYS = concept_image(
    title="The relation can be used a second time",
    description=r"The curve $y^2 = 4x + 1$ with the point $(2, 3)$, a tangent there, the first derivative in terms of $y$, and the second derivative left unknown.",
    spec="White background, 16:9. Axes with equal units, x from −1 to 5, y from −5 to 5, axis names 'x' and 'y', origin 'O', ticks labelled '2' on the x axis and '−3' and '3' on the y axis. A blue (#0072B2) sideways parabola with vertex (−0.25, 0), through (0, 1), (0.75, 2), (2, 3), (3.75, 4) and the mirror points below the axis. A pink (#CC79A7) dot at (2, 3) tagged '(2, 3)'. A short orange (#E69F00) tangent segment at the dot with slope 2/3. At the top left, three lines in ink #2B2B2B: 'y² = 4x + 1', 'y₁ = 2/y', 'y₂ = ?'.",
    labels=["y² = 4x + 1", "y₁ = 2/y", "y₂ = ?", "(2, 3)", "2", "3", "−3", "x", "y", "O"],
    context=r"$2y y_1 = 4$ gives $y_1 = \frac{2}{y}$, equal to $\frac{2}{3}$ at $(2, 3)$. The second derivative is the task of the card, so it is not written.",
    alt="A sideways parabola with a tangent at one point, the first derivative given and the second derivative unknown.",
    checks=["The curve passes through (2, 3) and (−0.25, 0)", "The tangent rises from left to right"],
    must_not_show=["any formula for the second derivative"],
)

I_LOOK = concept_image(
    title="Parameters and second derivatives on one sheet",
    description=r"A concept map with two central ideas, the parametric derivative and the second order derivative, and the links and warnings around them.",
    spec="White background, 16:9. Two large rounded boxes side by side in the middle: 'dy/dx = g′(t)/f′(t), f′(t) ≠ 0' (blue #0072B2) and 'd²y/dx² = d/dx (dy/dx)' (orange #E69F00). A grey (#6B7280) arrow from each to a box below the middle: 'parametric: d²y/dx² = d/dt (dy/dx) ÷ dx/dt' (green #009E73). Above the left box: 'x = f(t), y = g(t)'. Above the right box: 'y″, y₂, f″(x), D²y'. Bottom left warning in red orange #D55E00: 'not the ratio of second t derivatives'. Bottom right warning in red orange: 'not the square of dy/dx'.",
    labels=["x = f(t), y = g(t)", "dy/dx = g′(t)/f′(t), f′(t) ≠ 0", "d²y/dx² = d/dx (dy/dx)", "y″, y₂, f″(x), D²y",
            "parametric: d²y/dx² = d/dt (dy/dx) ÷ dx/dt", "not the ratio of second t derivatives",
            "not the square of dy/dx"],
    context=r"Summary of 5.6 and 5.7 and of the two misconceptions of the module.",
    alt="A concept map joining the parametric derivative and the second order derivative, with two warnings.",
    checks=["Both central boxes point to the parametric second derivative box", "Each warning is under its own side"],
)

# ------------------------------------------------------------------ card videos
V701 = video(
    vid="C5-V701", title="A Third Variable Draws a Curve",
    concept="Two variables that are linked only through a third one", pages="134",
    objective=r"Plot a curve from rules that give $x$ and $y$ separately in terms of $t$ and estimate its slope.",
    category=GRAPH,
    scenes=[
        ("0:00-0:35", "Here are two rules. One tells us x from a number t, the other tells us y from the same t. Neither rule mentions the other variable.",
         r"$x = 2t$ and $y = t^2 - 4$ side by side."),
        ("0:35-1:25", "Feed in minus two, minus one, zero, one and two. Each value of t gives one point. Pause and find the point for t equals three.",
         r"A table for $t = -2$ to $2$ and the five points plotted one by one."),
        ("1:25-2:10", "At t equals three the point is six, five. Joining the points shows a smooth curve. The number t itself is not drawn on either axis.",
         r"$(6, 5)$ added; the smooth curve."),
        ("2:10-3:10", "How steep is the curve at the point where t is one? Move t a little, to one point zero one. Pause and compute the change in y divided by the change in x.",
         r"$x(1) = 2$, $y(1) = -3$, $x(1.01) = 2.02$, $y(1.01) = -2.9799$."),
        ("3:10-4:00", "The ratio is one point zero zero five. Smaller steps in t bring it closer to a single number. We want a rule that finds that number straight from the two t rules.",
         r"$\frac{0.0201}{0.02} = 1.005$; then steps $0.001$ giving $1.0005$."),
    ],
    equations=[r"$x = 2t$, $y = t^2 - 4$", r"$\frac{\Delta y}{\Delta x}$"], examples=NONE,
    pauses=[
        ("1:15", r"Find the point $(x, y)$ for $t = 3$.", r"$(6, 5)$"),
        ("2:55", r"Compute $\frac{y(1.01) - y(1)}{x(1.01) - x(1)}$.", r"$1.005$"),
    ],
    takeaway=r"Rules for $x$ and $y$ in a third variable draw a curve, and its slope can be probed by small changes of that variable.",
    minutes=4,
    post_check=[
        (r"For $x = 3t$, $y = t + 2$, which point corresponds to $t = 4$?", r"$(12, 6)$"),
        (r"For $x = t - 1$, $y = t^2$, find $y$ at the point where $x = 2$.", r"$9$"),
    ],
    summary="Builds a curve from separate rules for x and y in a third variable and estimates its slope at one point from small changes of that variable.",
)

V702 = video(
    vid="C5-V702", title="What Parametric Form Means",
    concept="Parametric form and the parameter", pages="134 to 135",
    objective="State what a parametric description is and recognise that one curve can have several of them.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:45", "So far y was either given by a formula in x, or tied to x by one equation. Sometimes neither happens: a third variable fixes x, and the same variable fixes y.",
         r"$y = f(x)$, then $F(x, y) = 0$, then $x = f(t)$ and $y = g(t)$."),
        ("0:45-1:20", "That third variable is called the parameter. A relation written as x equals f of t and y equals g of t is in parametric form.",
         r"The letter $t$ boxed and tagged parameter."),
        ("1:20-2:15", "Look at two pairs. In the first, x is t and y is t squared. In the second, x is t cubed and y is t to the sixth. Pause and find the equation linking x and y in each.",
         r"$x = t$, $y = t^2$ and $x = t^3$, $y = t^6$."),
        ("2:15-2:50", "Both give y equals x squared, and both x rules take every real value. So one curve can carry different parameters. Now try x equals cos t and y equals cos squared t. Pause: is it the whole parabola?",
         r"$x = \cos t$, $y = \cos^2 t$."),
        ("2:50-3:30", "Only the part with x between minus one and one, because cosine never leaves that interval. Always ask which values the parameter allows.",
         r"The parabola with the arc $-1 \le x \le 1$ highlighted."),
    ],
    equations=[r"$x = f(t)$, $y = g(t)$"], examples=NONE,
    pauses=[
        ("2:05", r"Which equation links $x$ and $y$ in each of the two pairs?", r"$y = x^2$ in both"),
        ("2:45", r"Do $x = \cos t$, $y = \cos^2 t$ give the whole of $y = x^2$?", r"No, only the part with $-1 \le x \le 1$."),
    ],
    takeaway="In parametric form both variables are given by the parameter, and the allowed parameter values decide which part of a curve is described.",
    minutes=3.5,
    post_check=[
        (r"If $x = 5t$ and $y = 75t^2$, write $y$ in terms of $x$.", r"$y = 3x^2$"),
        (r"In $x = kt^3$, $y = kt$, where $k$ is a constant, which letter is the parameter?", r"$t$"),
    ],
    summary="Defines parametric form, compares two parametric descriptions of the same parabola and shows that the range of the parameter can cut out only part of a curve.",
)

V703 = video(
    vid="C5-V703", title="Deriving the Slope in Parametric Form",
    concept="The derivative of functions given in parametric form", pages="135",
    objective=r"Derive $\frac{dy}{dx} = \frac{g'(t)}{f'(t)}$ from the chain rule and state its condition.",
    category=DERIVE,
    scenes=[
        ("0:00-0:45", "We have x equals f of t and y equals g of t. We want dy by dx, the rate of y against x. Suppose y can be treated as a differentiable function of x near the point.",
         r"$x = f(t)$, $y = g(t)$, target $\frac{dy}{dx}$."),
        ("0:45-1:35", "Then y depends on x, and x depends on t. That is exactly a chain. The chain rule says dy by dt equals dy by dx times dx by dt.",
         r"The chain $t \to x \to y$ and $\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}$."),
        ("1:35-2:30", "We want the middle factor. Pause: make dy by dx the subject, and say what has to be assumed.",
         r"The chain rule line with $\frac{dy}{dx}$ circled."),
        ("2:30-3:20", "Divide by dx by dt, which is allowed only when it is not zero. Since dy by dt is g dash and dx by dt is f dash, the slope is g dash over f dash.",
         r"$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{g'(t)}{f'(t)}$, $f'(t) \ne 0$."),
        ("3:20-4:00", "Test it on x equals two t, y equals t squared minus four. Pause and find the slope at t equals one.",
         r"$x = 2t$, $y = t^2 - 4$."),
        ("4:00-4:30", "The two derivatives are two t and two, so the slope is t, which is one at our point. This is the number our small steps were closing in on.",
         r"$\frac{dy}{dx} = \frac{2t}{2} = t = 1$."),
    ],
    equations=[r"$\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}$", r"$\frac{dy}{dx} = \frac{g'(t)}{f'(t)}$, $f'(t) \ne 0$"],
    examples=NONE,
    pauses=[
        ("2:15", r"From $\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}$, write $\frac{dy}{dx}$ and state the condition.",
         r"$\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$ when $\frac{dx}{dt} \ne 0$"),
        ("3:50", r"For $x = 2t$, $y = t^2 - 4$, find $\frac{dy}{dx}$ at $t = 1$.", r"$1$"),
    ],
    takeaway=r"$\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{g'(t)}{f'(t)}$ whenever $f'(t) \ne 0$.",
    minutes=4.5,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $x = t^5$, $y = t^2$, $t \ne 0$.", r"$\frac{2}{5t^3}$"),
        (r"Find $\frac{dy}{dx}$ if $x = 3t$, $y = \sin t$.", r"$\frac{\cos t}{3}$"),
    ],
    summary="Derives the parametric derivative from the chain rule, states the condition that dx by dt is not zero and checks the rule against a numerical estimate.",
)

V704 = video(
    vid="C5-V704", title="Reading an Answer Given in the Parameter",
    concept="A derivative expressed in the parameter and what it tells us", pages="136",
    objective=r"Use $\frac{dy}{dx}$ written in the parameter to find slopes at particular points of a curve.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:40", "Take x equals t squared plus one and y equals t cubed minus three t. This curve crosses itself, so one formula for y in x cannot serve it everywhere.",
         "The looped curve drawn slowly as the parameter increases."),
        ("0:40-1:25", "Differentiate each rule in t. Pause and write dy by dx, with its condition.",
         r"$x = t^2 + 1$, $y = t^3 - 3t$."),
        ("1:25-2:10", "Dy by dt over dx by dt gives three t squared minus three, over two t, for t not zero. Notice that neither x nor y appears. That is normal for parametric work.",
         r"$\frac{dy}{dx} = \frac{3t^2 - 3}{2t}$, $t \ne 0$."),
        ("2:10-3:05", "At x equals five there are two points, because t can be two or minus two. Pause and find the slope at each.",
         r"The line $x = 5$ meeting the curve at $t = 2$ and $t = -2$."),
        ("3:05-4:00", "The slopes are nine quarters and minus nine quarters. The value of x alone could not separate them; the parameter does. To get a slope, first find the parameter value of the point you mean.",
         r"$\frac{9}{4}$ at $(5, 2)$ and $-\frac{9}{4}$ at $(5, -2)$, with short tangents."),
    ],
    equations=[r"$\frac{dy}{dx} = \frac{3t^2 - 3}{2t}$"], examples=NONE,
    pauses=[
        ("1:15", r"Find $\frac{dy}{dx}$ for $x = t^2 + 1$, $y = t^3 - 3t$.", r"$\frac{3t^2 - 3}{2t}$ for $t \ne 0$"),
        ("2:50", r"Find the slope at $t = 2$ and at $t = -2$.", r"$\frac{9}{4}$ and $-\frac{9}{4}$"),
    ],
    takeaway=r"A parametric $\frac{dy}{dx}$ is normally left in the parameter, which also tells us which point of the curve we are on.",
    minutes=4,
    post_check=[
        (r"For $x = t^2$, $y = t^3$, find the slope at $t = 4$.", r"$6$"),
        (r"For $x = t^2 + 2t$, $y = t^3$, at which value of $t$ is $\frac{dx}{dt} = 0$?", r"$t = -1$"),
    ],
    summary="Finds the derivative of a looped parametric curve and uses two parameter values with the same x to show why the answer is left in the parameter.",
)

V705 = video(
    vid="C5-V705", title="Choosing a Parameter for a Curve",
    concept="Writing a relation in parametric form with a trigonometric identity", pages="136",
    objective="Choose a parametric form for a relation with an identity and use it to differentiate.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:40", "Sometimes nobody hands us a parameter. We may create one. Here is the ellipse x squared over nine plus y squared over four equals one.",
         r"$\frac{x^2}{9} + \frac{y^2}{4} = 1$ with its graph."),
        ("0:40-1:15", "The left side is a sum of two squares equal to one. Pause: which identity has the same shape, and what should x and y be?",
         r"$\left(\frac{x}{3}\right)^2 + \left(\frac{y}{2}\right)^2 = 1$"),
        ("1:15-2:05", "Cos squared plus sine squared is one. So put x over three equal to cos theta and y over two equal to sine theta. Substituting back gives exactly one, for every theta.",
         r"$x = 3\cos\theta$, $y = 2\sin\theta$."),
        ("2:05-2:40", "Now differentiate in theta. Pause and find dy by dx.", r"$x = 3\cos\theta$, $y = 2\sin\theta$"),
        ("2:40-3:20", "We get two cos theta over minus three sine theta, that is minus two thirds cot theta, when sine theta is not zero.",
         r"$\frac{dy}{dx} = -\frac{2}{3}\cot\theta$"),
        ("3:20-4:00", "Translate back: cot theta equals two x over three y. So the slope is minus four x over nine y, the same as implicit differentiation gives.",
         r"$-\frac{4x}{9y}$ beside $\frac{2x}{9} + \frac{2y}{4}\frac{dy}{dx} = 0$."),
    ],
    equations=[r"$x = 3\cos\theta$, $y = 2\sin\theta$", r"$\cos^2\theta + \sin^2\theta = 1$"], examples=NONE,
    pauses=[
        ("1:05", r"Suggest $x$ and $y$ in terms of $\theta$ for $\frac{x^2}{9} + \frac{y^2}{4} = 1$.", r"$x = 3\cos\theta$, $y = 2\sin\theta$"),
        ("2:30", r"Find $\frac{dy}{dx}$ for $x = 3\cos\theta$, $y = 2\sin\theta$.", r"$-\frac{2}{3}\cot\theta$"),
    ],
    takeaway="Match the shape of the relation with an identity, check the substitution, then use the parametric derivative.",
    minutes=4,
    post_check=[
        (r"Which pair satisfies $x^2 + y^2 = 49$ for every $\theta$: $(7\cos\theta, 7\sin\theta)$ or $(49\cos\theta, 49\sin\theta)$?",
         r"$(7\cos\theta, 7\sin\theta)$"),
        (r"Find $\frac{dy}{dx}$ if $x = 5\cos\theta$, $y = 4\sin\theta$, $\sin\theta \ne 0$.", r"$-\frac{4}{5}\cot\theta$"),
    ],
    summary="Parametrises an ellipse with sine and cosine, differentiates in the parameter and checks the slope against implicit differentiation.",
)

V706 = video(
    vid="C5-V706", title="Differentiating the Slope",
    concept="The derivative of the derivative, seen on a graph", pages="137",
    objective="Interpret the derivative of a slope function as the rate at which the slope changes.",
    category=GRAPH,
    scenes=[
        ("0:00-0:45", "Take y equals x cubed minus three x squared. Its derivative, three x squared minus six x, gives the slope at every x. So the slope is a function too.",
         r"The cubic and below it the graph of $3x^2 - 6x$, with a tangent sliding along the cubic."),
        ("0:45-1:30", "A function can be differentiated. Pause and differentiate the slope function.",
         r"$\frac{dy}{dx} = 3x^2 - 6x$"),
        ("1:30-2:20", "We get six x minus six. It does not measure the height of the curve, or its slope. It measures how fast the slope is changing.",
         r"$\frac{d}{dx}\left(\frac{dy}{dx}\right) = 6x - 6$"),
        ("2:20-3:00", "At x equals zero, pause: what is this value, and is the slope rising or falling there?",
         r"A tangent at $x = 0$ moving slightly to the right."),
        ("3:00-3:30", "It is minus six, so the slope is falling: the tangent turns clockwise as we move right. At x equals two the value is plus six and the tangent turns the other way.",
         r"Values $-6$ at $x = 0$ and $6$ at $x = 2$."),
    ],
    equations=[r"$y = x^3 - 3x^2$", r"$\frac{dy}{dx} = 3x^2 - 6x$"], examples=NONE,
    pauses=[
        ("1:20", r"Differentiate $3x^2 - 6x$ with respect to $x$.", r"$6x - 6$"),
        ("2:50", r"Find $6x - 6$ at $x = 0$. Is the slope rising or falling there?", r"$-6$, so the slope is falling."),
    ],
    takeaway="Differentiating the slope function tells how fast the slope changes.",
    minutes=3.5,
    post_check=[
        (r"If $y = x^4$, differentiate $\frac{dy}{dx}$ once more.", r"$12x^2$"),
        (r"If $y = 5x^2 - x$, what is the derivative of the slope function?", r"$10$"),
    ],
    summary="Follows the slope of a cubic as a new function and differentiates it to find how fast the slope itself is changing.",
)

V707 = video(
    vid="C5-V707", title="The Second Order Derivative and Its Symbols",
    concept="Definition and notation of the second order derivative", pages="137",
    objective="Define the second order derivative, read its notations and state when it exists.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:45", "Let y equal f of x, so dy by dx equals f dash of x. Call this line one. If f dash is itself differentiable, we differentiate line one again.",
         r"$\frac{dy}{dx} = f'(x)$ labelled $(1)$."),
        ("0:45-1:30", "The left side becomes d by dx of dy by dx. This is the second order derivative of y with respect to x, written d two y by dx squared.",
         r"$\frac{d}{dx}\left(\frac{dy}{dx}\right) = \frac{d^2y}{dx^2}$"),
        ("1:30-2:00", "You will also meet f double dash of x, D squared y, y double dash and y subscript two. Third and higher order derivatives are defined in the same way.",
         r"$f''(x)$, $D^2 y$, $y''$, $y_2$; then $\frac{d^3y}{dx^3} = \frac{d}{dx}\left(\frac{d^2y}{dx^2}\right)$."),
        ("2:00-2:40", "The word if matters. Take f of x equals x to the four thirds. Pause and find f dash.",
         r"$f(x) = x^{4/3}$"),
        ("2:40-3:05", "It is four thirds times the cube root of x, and it exists everywhere. Now test it at zero. Pause: what happens to the difference quotient of f dash?",
         r"$f'(x) = \frac{4}{3}x^{1/3}$ and $\frac{f'(h) - f'(0)}{h} = \frac{4}{3h^{2/3}}$."),
        ("3:05-3:30", "It grows without bound as h shrinks, so there is no second derivative at zero, although the first one exists there.",
         r"$f''(0)$ does not exist."),
    ],
    equations=[r"$\frac{d^2y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right)$"], examples=NONE,
    pauses=[
        ("2:30", r"Find $f'(x)$ for $f(x) = x^{4/3}$.", r"$\frac{4}{3}x^{1/3}$"),
        ("2:55", r"What happens to $\frac{4}{3h^{2/3}}$ as $h \to 0$?", "It grows without bound, so the limit does not exist."),
    ],
    takeaway="The second order derivative is the derivative of the first derivative, and it exists only where that first derivative is differentiable.",
    minutes=3.5,
    post_check=[
        (r"If $y = 4x^3$, what is $y_2$?", r"$24x$"),
        (r"If $f(x) = \sin x$, what is $f''(x)$?", r"$-\sin x$"),
    ],
    summary="Defines the second order derivative, lists its notations, mentions higher orders and shows a function whose first derivative exists at a point where the second does not.",
)

V708 = video(
    vid="C5-V708", title="Using the Rules a Second Time",
    concept="Second order derivatives of products and composite functions", pages="137 to 138",
    objective="Apply the product and chain rules twice and keep the terms organised.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:40", "Finding a second derivative needs no new rule. We differentiate, tidy, and differentiate again. Our function is x squared times e to the three x.",
         r"$y = x^2 e^{3x}$"),
        ("0:40-1:10", "It is a product, and the exponential is composite. Pause and find the first derivative.",
         r"$y = x^2 \cdot e^{3x}$"),
        ("1:10-2:05", "We get e to the three x times three x squared plus two x. Taking the exponential out as a common factor makes the next step shorter.",
         r"$y_1 = e^{3x}(3x^2 + 2x)$"),
        ("2:05-2:40", "Differentiate this product again. Pause and write the second derivative.", r"$y_1 = e^{3x}(3x^2 + 2x)$"),
        ("2:40-3:25", "The exponential contributes three times the bracket, and the bracket contributes six x plus two. Adding gives nine x squared plus twelve x plus two.",
         r"$y_2 = e^{3x}(9x^2 + 12x + 2)$"),
        ("3:25-4:00", "Do not confuse this with the square of the first derivative. At x equals zero the second derivative is two, while the first derivative squared is zero.",
         r"$y_2(0) = 2$ against $(y_1(0))^2 = 0$."),
    ],
    equations=[r"$y_1 = e^{3x}(3x^2 + 2x)$", r"$y_2 = e^{3x}(9x^2 + 12x + 2)$"], examples=NONE,
    pauses=[
        ("1:00", r"Find $\frac{dy}{dx}$ for $y = x^2 e^{3x}$.", r"$e^{3x}(3x^2 + 2x)$"),
        ("2:30", r"Differentiate $e^{3x}(3x^2 + 2x)$.", r"$e^{3x}(9x^2 + 12x + 2)$"),
    ],
    takeaway="Simplify the first derivative before differentiating again.",
    minutes=4,
    post_check=[
        (r"Find $\frac{d^2y}{dx^2}$ if $y = xe^{x}$.", r"$(x + 2)e^{x}$"),
        (r"Find $\frac{d^2y}{dx^2}$ if $y = \cos 4x$.", r"$-16\cos 4x$"),
    ],
    summary="Differentiates a product of a power and an exponential twice and contrasts the second derivative with the square of the first.",
)

V709 = video(
    vid="C5-V709", title="Second Derivative with a Parameter",
    concept="The second order derivative of functions in parametric form", pages="135 and 137",
    objective=r"Find $\frac{d^2y}{dx^2}$ in parametric form and expose the false quotient of second derivatives.",
    category=DERIVE,
    scenes=[
        ("0:00-0:45", "For the first derivative we divided dy by dt by dx by dt. A tempting guess for the second derivative is to divide the two second derivatives in t. Let us test it where the truth is known.",
         r"Guess: $\frac{d^2y}{dx^2} = \frac{d^2y/dt^2}{d^2x/dt^2}$ with a question mark."),
        ("0:45-1:25", "Take x equals t cubed and y equals t to the sixth, with t not zero. Pause and compute the guessed quotient.",
         r"$x = t^3$, $y = t^6$"),
        ("1:25-2:10", "The guess gives thirty t to the fourth over six t, which is five t cubed. But here y is simply x squared. Pause: what must the true second derivative be?",
         r"$\frac{30t^4}{6t} = 5t^3$ and $y = x^2$."),
        ("2:10-2:55", "It is two, a constant. The guess is wrong. The correct idea is that dy by dx is a new function of t, and we want its rate against x.",
         r"$\frac{d^2y}{dx^2} = 2$; the guess crossed out."),
        ("2:55-3:40", "So use the parametric rule again, on the pair x and dy by dx: differentiate dy by dx in t, then divide by dx by dt. Pause and do it for our pair.",
         r"$\frac{d^2y}{dx^2} = \frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{\frac{dx}{dt}}$, with $\frac{dy}{dx} = \frac{6t^5}{3t^2} = 2t^3$."),
        ("3:40-4:30", "Six t squared divided by three t squared is two, exactly as it should be. Remember the second division by dx by dt; it is the step most often lost.",
         r"$\frac{6t^2}{3t^2} = 2$."),
    ],
    equations=[r"$\frac{d^2y}{dx^2} = \frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{\frac{dx}{dt}}$"], examples=NONE,
    pauses=[
        ("1:15", r"Compute $\frac{d^2y/dt^2}{d^2x/dt^2}$ for $x = t^3$, $y = t^6$.", r"$5t^3$"),
        ("2:00", r"Since $y = x^2$, what is $\frac{d^2y}{dx^2}$?", r"$2$"),
        ("3:25", r"With $\frac{dy}{dx} = 2t^3$, divide its $t$ derivative by $\frac{dx}{dt}$.", r"$\frac{6t^2}{3t^2} = 2$"),
    ],
    takeaway=r"$\frac{d^2y}{dx^2}$ is the $t$ derivative of $\frac{dy}{dx}$ divided by $\frac{dx}{dt}$.",
    minutes=4.5,
    post_check=[
        (r"Find $\frac{d^2y}{dx^2}$ if $x = 2t$, $y = t^3$.", r"$\frac{3t}{2}$"),
        (r"Find $\frac{d^2y}{dx^2}$ in terms of $t$ if $x = e^{t}$, $y = e^{3t}$.", r"$6e^{t}$"),
    ],
    summary="Disproves the quotient of second t derivatives on a parabola and builds the correct second derivative by applying the parametric rule to the slope.",
)

V710 = video(
    vid="C5-V710", title="Proving a Relation with Second Derivatives",
    concept="Verifying a relation between a function and its second derivative", pages="138",
    objective="Prove a relation between y and its derivatives by differentiating twice and comparing.",
    category=DERIVE,
    scenes=[
        ("0:00-0:40", "Some questions give y and ask us to prove an equation that contains y, y one and y two. Our function is two sine three x plus seven cos three x.",
         r"$y = 2\sin 3x + 7\cos 3x$"),
        ("0:40-1:15", "The plan is always the same: differentiate twice, then look for y again. Pause and find y one and y two.",
         r"$y = 2\sin 3x + 7\cos 3x$"),
        ("1:15-2:15", "The first derivative is six cos three x minus twenty one sine three x. The second is minus eighteen sine three x minus sixty three cos three x.",
         r"$y_1 = 6\cos 3x - 21\sin 3x$, $y_2 = -18\sin 3x - 63\cos 3x$."),
        ("2:15-2:45", "Compare the second derivative with the function we started from. Pause: which multiple of y is it?",
         r"$y$ and $y_2$ written one under the other."),
        ("2:45-3:30", "It is minus nine y, so y two plus nine y is zero. The constants two and seven never mattered: any such combination satisfies the same relation.",
         r"$y_2 = -9y$, hence $y_2 + 9y = 0$."),
    ],
    equations=[r"$y_2 + 9y = 0$"], examples=NONE,
    pauses=[
        ("1:05", r"Find $y_1$ and $y_2$ for $y = 2\sin 3x + 7\cos 3x$.",
         r"$y_1 = 6\cos 3x - 21\sin 3x$, $y_2 = -18\sin 3x - 63\cos 3x$"),
        ("2:35", r"Express $y_2$ as a multiple of $y$.", r"$y_2 = -9y$"),
    ],
    takeaway="Differentiate twice and look for the original function or its derivative inside the result.",
    minutes=3.5,
    post_check=[
        (r"For $y = 4\cos 5x$, find the constant $k$ with $y_2 + ky = 0$.", r"$k = 25$"),
        (r"For $y = e^{4x}$, find the constant $k$ with $y_2 = ky$.", r"$k = 16$"),
    ],
    summary="Differentiates a combination of sine and cosine twice and recognises a multiple of the original function in the second derivative.",
)

V711 = video(
    vid="C5-V711", title="Clear the Root Before the Second Step",
    concept="Rearranging the first derivative before differentiating again", pages="139",
    objective="Rewrite a first derivative without roots or quotients so that the second differentiation is short.",
    category=DERIVE,
    scenes=[
        ("0:00-0:40", "Let y be the logarithm of x plus the square root of x squared plus one. We shall find a relation between y one and y two.",
         r"$y = \log\left(x + \sqrt{x^2 + 1}\right)$"),
        ("0:40-1:10", "Pause and find y one, and simplify it fully.", r"$y = \log\left(x + \sqrt{x^2 + 1}\right)$"),
        ("1:10-2:00", "The chain rule gives one plus x over the root, all divided by x plus the root. The top is the same sum over the root, so everything cancels to one over the root.",
         r"$y_1 = \frac{1 + \frac{x}{\sqrt{x^2 + 1}}}{x + \sqrt{x^2 + 1}} = \frac{1}{\sqrt{1 + x^2}}$"),
        ("2:00-2:40", "We could use the quotient rule now. It is easier to multiply across first: root of one plus x squared, times y one, equals one. Pause and differentiate this line.",
         r"$\sqrt{1 + x^2}\,y_1 = 1$"),
        ("2:40-3:30", "The product rule gives root times y two, plus x over the root times y one, equals zero. Multiply through by the root.",
         r"$\sqrt{1 + x^2}\,y_2 + \frac{x}{\sqrt{1 + x^2}}y_1 = 0$, then $(1 + x^2)y_2 + xy_1 = 0$."),
        ("3:30-4:00", "A second way is to square first and differentiate, then cancel two y one, which is never zero here. Both routes avoid a quotient of roots.",
         r"$(1 + x^2)y_1^2 = 1$ giving $2(1 + x^2)y_1 y_2 + 2x y_1^2 = 0$."),
    ],
    equations=[r"$\sqrt{1 + x^2}\,y_1 = 1$", r"$(1 + x^2)y_2 + xy_1 = 0$"], examples=NONE,
    pauses=[
        ("1:00", r"Find and simplify $y_1$.", r"$\frac{1}{\sqrt{1 + x^2}}$"),
        ("2:30", r"Differentiate $\sqrt{1 + x^2}\,y_1 = 1$ with respect to $x$.",
         r"$(1 + x^2)y_2 + xy_1 = 0$ after multiplying by $\sqrt{1 + x^2}$"),
    ],
    takeaway="Move roots and denominators across before differentiating a second time.",
    minutes=4,
    post_check=[
        (r"If $xy_1 = 1$ for $x \ne 0$, which relation between $y_1$ and $y_2$ follows by differentiating?", r"$xy_2 + y_1 = 0$"),
        (r"If $(4 + x)y_1 = 3$, differentiate both sides.", r"$(4 + x)y_2 + y_1 = 0$"),
    ],
    summary="Simplifies the derivative of a logarithm of a sum with a root, clears the root and differentiates again to get a relation between the first two derivatives.",
)

V712 = video(
    vid="C5-V712", title="Second Derivative from a Relation",
    concept="Second order derivatives of implicitly given functions", pages="137 and 140",
    objective="Differentiate an implicit relation twice and express the second derivative in terms of y.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:35", "Take y squared equals four x plus one, with y not zero. We want the second derivative without solving for y.",
         r"$y^2 = 4x + 1$"),
        ("0:35-1:05", "Differentiate once. Pause and find y one.", r"$y^2 = 4x + 1$"),
        ("1:05-1:50", "Two y times y one equals four, so y y one equals two and y one is two over y. Keep the version without a fraction.",
         r"$2yy_1 = 4$, $yy_1 = 2$, $y_1 = \frac{2}{y}$."),
        ("1:50-2:30", "Differentiate y y one equals two. The left side is a product, and y one is itself a function. Pause and find y two in terms of y alone.",
         r"$yy_1 = 2$"),
        ("2:30-3:30", "We get y one squared plus y y two equals zero. So y two is minus y one squared over y. Put in two over y and the result is minus four over y cubed.",
         r"$y_1^2 + yy_2 = 0$, $y_2 = -\frac{y_1^2}{y} = -\frac{4}{y^3}$."),
    ],
    equations=[r"$y_1^2 + yy_2 = 0$"], examples=NONE,
    pauses=[
        ("0:55", r"Find $\frac{dy}{dx}$ from $y^2 = 4x + 1$.", r"$\frac{2}{y}$"),
        ("2:20", r"Differentiate $yy_1 = 2$ and write $y_2$ in terms of $y$.", r"$y_2 = -\frac{4}{y^3}$"),
    ],
    takeaway=r"Differentiate the relation twice, treating $y_1$ as a function of $x$, then substitute for $y_1$.",
    minutes=3.5,
    post_check=[
        (r"If $y^2 = 6x$ and $y \ne 0$, find $y_2$ in terms of $y$.", r"$-\frac{9}{y^3}$"),
        (r"If $xy = 8$, find $\frac{d^2y}{dx^2}$ in terms of $x$.", r"$\frac{16}{x^3}$"),
    ],
    summary="Differentiates a relation twice, uses the first result inside the second and writes the second derivative in terms of y.",
)

V713 = video(
    vid="C5-V713", title="Look Back: Parameters and Second Derivatives",
    concept="Recap of parametric and second order derivatives and two common errors", pages="134 to 140",
    objective="Recall the two main rules and correct two common errors about second derivatives.",
    category=RECAP,
    scenes=[
        ("0:00-0:45", "Two ideas carried this module. In parametric form the slope is dy by dt over dx by dt. The second order derivative is the derivative of the slope.",
         r"$\frac{dy}{dx} = \frac{g'(t)}{f'(t)}$ and $\frac{d^2y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right)$."),
        ("0:45-1:35", "First error: reading d two y by dx squared as the square of dy by dx. Test y equals x to the fifth. Pause and work out both.",
         r"$y = x^5$"),
        ("1:35-2:20", "The second derivative is twenty x cubed. The square of the first is twenty five x to the eighth. They are different functions.",
         r"$20x^3 \ne 25x^8$"),
        ("2:20-3:00", "Second error: dividing second derivatives in the parameter. Pause: say in words the correct recipe.",
         r"$\frac{d^2y/d\theta^2}{d^2x/d\theta^2}$ crossed out."),
        ("3:00-4:00", "Differentiate the slope in the parameter, then divide by dx by d theta. Check your conditions: no division where dx by d theta vanishes. Finally, in proofs, clear roots first and look for y inside y two.",
         r"$\frac{d^2y}{dx^2} = \frac{d}{d\theta}\left(\frac{dy}{dx}\right) \div \frac{dx}{d\theta}$"),
    ],
    equations=[r"$\frac{dy}{dx} = \frac{g'(t)}{f'(t)}$", r"$\frac{d^2y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right)$"],
    examples=NONE,
    pauses=[
        ("1:25", r"For $y = x^5$, find $\frac{d^2y}{dx^2}$ and $\left(\frac{dy}{dx}\right)^2$.", r"$20x^3$ and $25x^8$"),
        ("2:45", r"How is $\frac{d^2y}{dx^2}$ found when $x$ and $y$ depend on $\theta$?",
         r"Differentiate $\frac{dy}{dx}$ with respect to $\theta$ and divide by $\frac{dx}{d\theta}$."),
    ],
    takeaway=r"The second derivative differentiates the slope with respect to $x$; with a parameter, that means one more division by $\frac{dx}{d\theta}$.",
    minutes=4,
    post_check=[
        (r"For $y = 2x^3$, give the values of $\left(\frac{dy}{dx}\right)^2$ and $\frac{d^2y}{dx^2}$ at $x = 1$.", r"$36$ and $12$"),
        (r"Find $\frac{d^2y}{dx^2}$ if $x = 4t$, $y = 2t^2$.", r"$\frac{1}{4}$"),
    ],
    summary="Recaps the parametric and second order rules and corrects the two errors of squaring the first derivative and of dividing second derivatives in the parameter.",
)

# ------------------------------------------------------------------ question videos: solved examples
Q751 = video(
    vid="C5-V751", title="Solved: x as a Cosine and y as a Sine", concept="Parametric derivative on a circle",
    pages="135", objective=r"Find $\frac{dy}{dx}$ for $x = a\cos\theta$, $y = a\sin\theta$.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find dy by dx if x equals a cos theta and y equals a sine theta. Pause and try it first.",
         r"$x = a\cos\theta$, $y = a\sin\theta$"),
        ("0:30-1:10", "Both variables depend on theta. Differentiate each rule with respect to theta: x gives minus a sine theta, y gives a cos theta.",
         r"$\frac{dx}{d\theta} = -a\sin\theta$, $\frac{dy}{d\theta} = a\cos\theta$"),
        ("1:10-1:35", "We want y against x, not against theta. Pause and form the quotient.",
         r"$\frac{dy}{dx} = \frac{dy/d\theta}{dx/d\theta}$"),
        ("1:35-2:30", "The constant a cancels, since it is not zero, and cos over sine is cot. With the minus sign the slope is minus cot theta, as long as sine theta is not zero.",
         r"$\frac{dy}{dx} = \frac{a\cos\theta}{-a\sin\theta} = -\cot\theta$"),
    ],
    equations=[r"$\frac{dy}{dx} = \frac{dy/d\theta}{dx/d\theta}$"], examples=["Example 31"],
    pauses=[
        ("0:20", r"Try it first. What are $\frac{dx}{d\theta}$ and $\frac{dy}{d\theta}$?",
         r"$-a\sin\theta$ and $a\cos\theta$"),
        ("1:25", r"Form $\frac{dy}{dx}$ from the two derivatives and simplify.", r"$-\cot\theta$"),
    ],
    takeaway="Differentiate both rules in the parameter, then divide.", minutes=2.5,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $x = 2\cos\theta$, $y = 7\sin\theta$, $\sin\theta \ne 0$.", r"$-\frac{7}{2}\cot\theta$"),
        (r"Find $\frac{dy}{dx}$ if $x = 3\sin\theta$, $y = 3\cos\theta$, $\cos\theta \ne 0$.", r"$-\tan\theta$"),
    ],
    summary="Differentiates the cosine and sine rules in the parameter and divides to get the slope of a circle in terms of theta.",
)

Q752 = video(
    vid="C5-V752", title="Solved: a t Squared and 2at", concept="Parametric derivative with a constant",
    pages="135", objective=r"Find $\frac{dy}{dx}$ for $x = at^2$, $y = 2at$.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find dy by dx if x equals a t squared and y equals two a t. Pause and try it first.", r"$x = at^2$, $y = 2at$"),
        ("0:30-1:00", "Here a is a constant and t is the parameter. Differentiating in t gives two a t for x and two a for y.",
         r"$\frac{dx}{dt} = 2at$, $\frac{dy}{dt} = 2a$"),
        ("1:00-1:20", "Pause and form the slope, and say where it is valid.", r"$\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$"),
        ("1:20-2:00", "Two a cancels and we are left with one over t. We need a and t different from zero, because dx by dt is two a t.",
         r"$\frac{dy}{dx} = \frac{2a}{2at} = \frac{1}{t}$"),
    ],
    equations=[r"$\frac{dx}{dt} = 2at$, $\frac{dy}{dt} = 2a$"], examples=["Example 32"],
    pauses=[
        ("0:20", r"Try it first. Find $\frac{dx}{dt}$ and $\frac{dy}{dt}$.", r"$2at$ and $2a$"),
        ("1:10", r"Find $\frac{dy}{dx}$ and the values of $t$ for which it holds.", r"$\frac{1}{t}$ for $t \ne 0$"),
    ],
    takeaway="A constant factor is differentiated along and often cancels in the quotient.", minutes=2,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $x = at^3$, $y = 3at$, with $a \ne 0$ and $t \ne 0$.", r"$\frac{1}{t^2}$"),
        (r"For $x = t^2$, $y = 4t$, find the slope at $t = -2$.", r"$-1$"),
    ],
    summary="Differentiates both rules with respect to t and divides, noting where the divisor vanishes.",
)

Q753 = video(
    vid="C5-V753", title="Solved: A Slope That Becomes a Half Angle", concept="Parametric derivative and half angle formulae",
    pages="136", objective=r"Find $\frac{dy}{dx}$ for $x = a(\theta + \sin\theta)$, $y = a(1 - \cos\theta)$ and simplify it.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find dy by dx if x equals a times theta plus sine theta, and y equals a times one minus cos theta. Pause and try it first.",
         r"$x = a(\theta + \sin\theta)$, $y = a(1 - \cos\theta)$"),
        ("0:30-1:10", "Differentiate with respect to theta. Inside the first bracket we get one plus cos theta. Inside the second the constant drops out and minus cos gives plus sine.",
         r"$\frac{dx}{d\theta} = a(1 + \cos\theta)$, $\frac{dy}{d\theta} = a\sin\theta$"),
        ("1:10-1:40", "So the slope is sine theta over one plus cos theta. This can be shortened. Pause and use half angles.",
         r"$\frac{dy}{dx} = \frac{a\sin\theta}{a(1 + \cos\theta)}$"),
        ("1:40-2:30", "Sine theta is two sine half theta cos half theta. One plus cos theta is two cos squared half theta. Cancelling leaves tan of half theta.",
         r"$\frac{2\sin\frac{\theta}{2}\cos\frac{\theta}{2}}{2\cos^2\frac{\theta}{2}} = \tan\frac{\theta}{2}$"),
        ("2:30-3:00", "This holds when cos theta is not minus one. Notice that the answer speaks only of theta.",
         r"$\frac{dy}{dx} = \tan\frac{\theta}{2}$, $\cos\theta \ne -1$"),
    ],
    equations=[r"$\sin\theta = 2\sin\frac{\theta}{2}\cos\frac{\theta}{2}$", r"$1 + \cos\theta = 2\cos^2\frac{\theta}{2}$"],
    examples=["Example 33"],
    pauses=[
        ("0:20", r"Try it first. Find $\frac{dx}{d\theta}$ and $\frac{dy}{d\theta}$.",
         r"$a(1 + \cos\theta)$ and $a\sin\theta$"),
        ("1:30", r"Write $\frac{\sin\theta}{1 + \cos\theta}$ using the half angle.", r"$\tan\frac{\theta}{2}$"),
    ],
    takeaway="Look for half angle formulae after forming the quotient.", minutes=3,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $x = 2\theta + \sin 2\theta$, $y = 1 - \cos 2\theta$, $\cos 2\theta \ne -1$.", r"$\tan\theta$"),
        (r"Find $\frac{dy}{dx}$ if $x = \theta + \sin\theta$, $y = \cos\theta$, $\cos\theta \ne -1$.", r"$-\tan\frac{\theta}{2}$"),
    ],
    summary="Differentiates both rules in theta and uses half angle formulae to reduce the slope to a single tangent.",
)

Q754 = video(
    vid="C5-V754", title="Solved: Creating a Parameter for a Curve", concept="Parametrising a relation with fractional powers",
    pages="136", objective=r"Find $\frac{dy}{dx}$ for $x^{2/3} + y^{2/3} = a^{2/3}$ through a parametric form.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find dy by dx if x to the two thirds plus y to the two thirds equals a to the two thirds. Pause and think of a parameter that would help.",
         r"$x^{2/3} + y^{2/3} = a^{2/3}$"),
        ("0:35-1:30", "We want the two powers to turn into cos squared and sine squared. So take x equals a cos cubed theta and y equals a sine cubed theta. Substituting, a to the two thirds comes out and the bracket equals one.",
         r"$a^{2/3}(\cos^2\theta + \sin^2\theta) = a^{2/3}$"),
        ("1:30-2:00", "So this is a parametric form of our curve. Pause and differentiate both rules in theta.",
         r"$x = a\cos^3\theta$, $y = a\sin^3\theta$"),
        ("2:00-2:50", "Use the chain rule on each cube. x gives minus three a cos squared theta sine theta, and y gives three a sine squared theta cos theta.",
         r"$\frac{dx}{d\theta} = -3a\cos^2\theta\sin\theta$, $\frac{dy}{d\theta} = 3a\sin^2\theta\cos\theta$"),
        ("2:50-3:10", "Pause: divide, simplify, and then write the result with x and y.",
         r"$\frac{dy}{dx} = \frac{3a\sin^2\theta\cos\theta}{-3a\cos^2\theta\sin\theta}$"),
        ("3:10-4:00", "We get minus tan theta. And y over x is tan cubed theta, so tan theta is the cube root of y over x. The parameter rule needs sine theta and cos theta both non zero, that is x and y non zero.",
         r"$\frac{dy}{dx} = -\tan\theta = -\sqrt[3]{\frac{y}{x}}$"),
    ],
    equations=[r"$x = a\cos^3\theta$, $y = a\sin^3\theta$"], examples=["Example 34"],
    pauses=[
        ("0:25", r"Try it first. Which $x$ and $y$ in terms of $\theta$ turn the left side into a multiple of $\cos^2\theta + \sin^2\theta$?",
         r"$x = a\cos^3\theta$, $y = a\sin^3\theta$"),
        ("1:45", r"Find $\frac{dx}{d\theta}$ and $\frac{dy}{d\theta}$.",
         r"$-3a\cos^2\theta\sin\theta$ and $3a\sin^2\theta\cos\theta$"),
        ("3:00", r"Simplify the quotient and express it with $x$ and $y$.", r"$-\tan\theta = -\sqrt[3]{\frac{y}{x}}$"),
    ],
    takeaway="A well chosen parameter turns an awkward relation into two simple chain rules.", minutes=4,
    post_check=[
        (r"Which pair satisfies $x^{2/5} + y^{2/5} = a^{2/5}$: $(a\cos^5\theta, a\sin^5\theta)$ or $(a\cos^2\theta, a\sin^2\theta)$?",
         r"$(a\cos^5\theta, a\sin^5\theta)$"),
        (r"Find $\frac{dy}{dx}$ if $x = a\cos^7\theta$, $y = a\sin^7\theta$, with $a \ne 0$ and $\sin\theta\cos\theta \ne 0$.", r"$-\tan^5\theta$"),
    ],
    summary="Chooses cubes of cosine and sine as a parametric form, checks it, differentiates and writes the slope both in theta and in x and y.",
)

Q766 = video(
    vid="C5-V766", title="Solved: A Cube Plus a Tangent", concept="Second order derivative of a sum",
    pages="138", objective=r"Find $\frac{d^2y}{dx^2}$ for $y = x^3 + \tan x$.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find d two y by dx squared if y equals x cubed plus tan x. Pause and try it first.", r"$y = x^3 + \tan x$"),
        ("0:30-1:00", "The first derivative is three x squared plus sec squared x.", r"$\frac{dy}{dx} = 3x^2 + \sec^2 x$"),
        ("1:00-1:25", "Differentiate once more. Sec squared x is the square of a function. Pause and finish.",
         r"$\frac{d^2y}{dx^2} = \frac{d}{dx}\left(3x^2 + \sec^2 x\right)$"),
        ("1:25-2:30", "Three x squared gives six x. The square gives two sec x times the derivative of sec x, which is sec x tan x. Altogether six x plus two sec squared x tan x, wherever tan x is defined.",
         r"$6x + 2\sec x \cdot \sec x\tan x = 6x + 2\sec^2 x\tan x$"),
    ],
    equations=[r"$\frac{d}{dx}(\sec^2 x) = 2\sec^2 x\tan x$"], examples=["Example 35"],
    pauses=[
        ("0:20", r"Try it first. What is $\frac{dy}{dx}$?", r"$3x^2 + \sec^2 x$"),
        ("1:15", r"Differentiate $3x^2 + \sec^2 x$.", r"$6x + 2\sec^2 x\tan x$"),
    ],
    takeaway="The second differentiation may need the chain rule even when the first one did not.", minutes=2.5,
    post_check=[
        (r"Find $\frac{d^2y}{dx^2}$ if $y = x^4 + \cot x$.", r"$12x^2 + 2\operatorname{cosec}^2 x\cot x$"),
        (r"Find $\frac{d^2y}{dx^2}$ if $y = x^2 + \sec x$.", r"$2 + \sec x\tan^2 x + \sec^3 x$"),
    ],
    summary="Differentiates a sum of a cube and a tangent twice, using the chain rule on the squared secant.",
)

Q777 = video(
    vid="C5-V777", title="Solved: A Sine and Cosine Combination", concept="Proving a relation with the second derivative",
    pages="138", objective=r"Prove that $y = A\sin x + B\cos x$ satisfies $\frac{d^2y}{dx^2} + y = 0$.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "If y equals A sine x plus B cos x, prove that d two y by dx squared plus y is zero. Here A and B are constants. Pause and try it first.",
         r"$y = A\sin x + B\cos x$"),
        ("0:30-1:05", "Differentiate once. Sine becomes cosine and cosine becomes minus sine.",
         r"$\frac{dy}{dx} = A\cos x - B\sin x$"),
        ("1:05-1:25", "Pause: differentiate again and compare with y.", r"$\frac{dy}{dx} = A\cos x - B\sin x$"),
        ("1:25-2:30", "We get minus A sine x minus B cos x. Every term of y has changed sign, so this is minus y. Adding y to both sides gives zero, which is what we had to prove.",
         r"$\frac{d^2y}{dx^2} = -A\sin x - B\cos x = -y$, hence $\frac{d^2y}{dx^2} + y = 0$."),
    ],
    equations=[r"$\frac{d^2y}{dx^2} = -y$"], examples=["Example 36"],
    pauses=[
        ("0:20", r"Try it first. What is $\frac{dy}{dx}$?", r"$A\cos x - B\sin x$"),
        ("1:15", r"Find $\frac{d^2y}{dx^2}$ and write it using $y$.", r"$-A\sin x - B\cos x = -y$"),
    ],
    takeaway="Look for the original function inside the second derivative.", minutes=2.5,
    post_check=[
        (r"For $y = A\sin 2x + B\cos 2x$, find the constant $k$ with $y_2 + ky = 0$.", r"$k = 4$"),
        (r"For $y = Ae^{x} + Be^{-x}$, what is $y_2 - y$?", r"$0$"),
    ],
    summary="Differentiates a combination of sine and cosine twice and shows that the second derivative is the negative of the function.",
)

Q778 = video(
    vid="C5-V778", title="Solved: Two Exponentials", concept="Proving a relation among y and two derivatives",
    pages="138", objective=r"Prove $\frac{d^2y}{dx^2} - 5\frac{dy}{dx} + 6y = 0$ for $y = 3e^{2x} + 2e^{3x}$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "If y equals three e to the two x plus two e to the three x, prove that y two minus five y one plus six y is zero. Pause and try it first.",
         r"$y = 3e^{2x} + 2e^{3x}$; prove $\frac{d^2y}{dx^2} - 5\frac{dy}{dx} + 6y = 0$."),
        ("0:35-1:05", "Each exponential brings down the coefficient of x. The first derivative is six e to the two x plus six e to the three x.",
         r"$\frac{dy}{dx} = 6e^{2x} + 6e^{3x} = 6(e^{2x} + e^{3x})$"),
        ("1:05-1:30", "Pause and find the second derivative.", r"$\frac{dy}{dx} = 6(e^{2x} + e^{3x})$"),
        ("1:30-2:05", "It is twelve e to the two x plus eighteen e to the three x.",
         r"$\frac{d^2y}{dx^2} = 12e^{2x} + 18e^{3x} = 6(2e^{2x} + 3e^{3x})$"),
        ("2:05-2:25", "Now build the left side. Pause: what is the total coefficient of each exponential?",
         r"$\frac{d^2y}{dx^2} - 5\frac{dy}{dx} + 6y$"),
        ("2:25-3:00", "For e to the two x we have twelve minus thirty plus eighteen. For e to the three x, eighteen minus thirty plus twelve. Both are zero, so the whole expression vanishes.",
         r"$(12 - 30 + 18)e^{2x} + (18 - 30 + 12)e^{3x} = 0$"),
    ],
    equations=[r"$\frac{d^2y}{dx^2} - 5\frac{dy}{dx} + 6y = 0$"], examples=["Example 37"],
    pauses=[
        ("0:25", r"Try it first. What is $\frac{dy}{dx}$?", r"$6e^{2x} + 6e^{3x}$"),
        ("1:20", r"Find $\frac{d^2y}{dx^2}$.", r"$12e^{2x} + 18e^{3x}$"),
        ("2:15", r"What are the coefficients of $e^{2x}$ and $e^{3x}$ in $\frac{d^2y}{dx^2} - 5\frac{dy}{dx} + 6y$?", r"$0$ and $0$"),
    ],
    takeaway="Collect the coefficient of each exponential separately.", minutes=3,
    post_check=[
        (r"For $y = e^{x} + 5e^{4x}$, find constants $p$, $q$ with $y_2 + py_1 + qy = 0$.", r"$p = -5$, $q = 4$"),
        (r"For $y = 7e^{-2x}$, what is $y_2 - 4y$?", r"$0$"),
    ],
    summary="Differentiates a sum of two exponentials twice and shows that a combination of the function and its derivatives cancels term by term.",
)

Q779 = video(
    vid="C5-V779", title="Solved: A Relation for Inverse Sine", concept="Clearing a root before the second differentiation",
    pages="139", objective=r"Show that $y = \sin^{-1} x$ satisfies $(1 - x^2)\frac{d^2y}{dx^2} - x\frac{dy}{dx} = 0$.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "If y is inverse sine x, show that one minus x squared times y two, minus x times y one, equals zero. Pause and try it first.",
         r"$y = \sin^{-1} x$; show $(1 - x^2)\frac{d^2y}{dx^2} - x\frac{dy}{dx} = 0$."),
        ("0:35-1:10", "For x strictly between minus one and one, the first derivative is one over the root of one minus x squared. Multiply across before going further.",
         r"$\frac{dy}{dx} = \frac{1}{\sqrt{1 - x^2}}$, so $\sqrt{1 - x^2}\,\frac{dy}{dx} = 1$."),
        ("1:10-1:35", "Pause and differentiate both sides of this line.", r"$\sqrt{1 - x^2}\,\frac{dy}{dx} = 1$"),
        ("1:35-2:30", "The product rule gives the root times y two, plus y one times the derivative of the root, which is minus x over the root. Multiply every term by the root.",
         r"$\sqrt{1 - x^2}\,y_2 - \frac{x}{\sqrt{1 - x^2}}\,y_1 = 0$, so $(1 - x^2)y_2 - xy_1 = 0$."),
        ("2:30-3:00", "There is a second route. Square the first derivative to get one minus x squared times y one squared equals one. Pause and differentiate that.",
         r"$(1 - x^2)y_1^2 = 1$"),
        ("3:00-4:00", "We get one minus x squared times two y one y two, minus two x y one squared, equals zero. Since y one is never zero, divide by two y one and the same relation appears.",
         r"$(1 - x^2)\,2y_1y_2 - 2xy_1^2 = 0$, so $(1 - x^2)y_2 - xy_1 = 0$."),
    ],
    equations=[r"$\sqrt{1 - x^2}\,y_1 = 1$", r"$(1 - x^2)y_1^2 = 1$"], examples=["Example 38"],
    pauses=[
        ("0:25", r"Try it first. What is $\frac{dy}{dx}$?", r"$\frac{1}{\sqrt{1 - x^2}}$"),
        ("1:20", r"Differentiate both sides of $\sqrt{1 - x^2}\,y_1 = 1$.",
         r"$\sqrt{1 - x^2}\,y_2 - \frac{x}{\sqrt{1 - x^2}}y_1 = 0$"),
        ("2:45", r"Differentiate $(1 - x^2)y_1^2 = 1$.", r"$(1 - x^2)\,2y_1y_2 - 2xy_1^2 = 0$"),
    ],
    takeaway="Multiply or square the first derivative to remove the awkward form, then differentiate once.", minutes=4,
    post_check=[
        (r"For $y = \sin^{-1} 2x$, $|x| < \frac{1}{2}$, find the constant $k$ with $(1 - 4x^2)y_2 = kxy_1$.", r"$k = 4$"),
        (r"For $y = \sin^{-1} x$, what is the value of $y_2$ at $x = 0$?", r"$0$"),
    ],
    summary="Proves a relation for inverse sine in two ways, by multiplying the first derivative across and by squaring it, before differentiating again.",
)

# ------------------------------------------------------------------ question videos: Exercise 5.6
Q755 = video(
    vid="C5-V755", title="Solved: Powers of t", concept="Parametric derivative of power rules", pages="137",
    objective=r"Find $\frac{dy}{dx}$ for $x = 2at^2$, $y = at^4$.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "Without eliminating the parameter, find dy by dx for x equals two a t squared and y equals a t to the fourth. Pause and try it first.",
         r"$x = 2at^2$, $y = at^4$"),
        ("0:30-1:00", "Differentiate each in t: x gives four a t, y gives four a t cubed.",
         r"$\frac{dx}{dt} = 4at$, $\frac{dy}{dt} = 4at^3$"),
        ("1:00-1:20", "Pause and divide in the right order.", r"$\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$"),
        ("1:20-2:00", "The y derivative goes on top. Four a t cancels and t squared remains, for a and t not zero.",
         r"$\frac{dy}{dx} = \frac{4at^3}{4at} = t^2$"),
    ],
    equations=[r"$\frac{dy}{dx} = \frac{4at^3}{4at}$"], examples=["Exercise 5.6 Q1"],
    pauses=[
        ("0:20", r"Try it first. Find $\frac{dx}{dt}$ and $\frac{dy}{dt}$.", r"$4at$ and $4at^3$"),
        ("1:10", r"Form $\frac{dy}{dx}$ and simplify.", r"$t^2$"),
    ],
    takeaway=r"The derivative of $y$ goes on top.", minutes=2,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $x = 3t^2$, $y = t^6$, $t \ne 0$.", r"$t^4$"),
        (r"Find $\frac{dy}{dx}$ if $x = at^3$, $y = at^6$, with $a \ne 0$ and $t \ne 0$.", r"$2t^3$"),
    ],
    summary="Differentiates two powers of the parameter and divides without eliminating t.",
)

Q756 = video(
    vid="C5-V756", title="Solved: Two Multiples of a Cosine", concept="Parametric derivative that is a constant", pages="137",
    objective=r"Find $\frac{dy}{dx}$ for $x = a\cos\theta$, $y = b\cos\theta$.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find dy by dx for x equals a cos theta and y equals b cos theta, without eliminating theta. Pause and try it first.",
         r"$x = a\cos\theta$, $y = b\cos\theta$"),
        ("0:30-1:00", "Both rules are multiples of cos theta, so both derivatives carry minus sine theta.",
         r"$\frac{dx}{d\theta} = -a\sin\theta$, $\frac{dy}{d\theta} = -b\sin\theta$"),
        ("1:00-1:20", "Pause. What is the quotient, and when may we form it?", r"$\frac{dy}{dx} = \frac{dy/d\theta}{dx/d\theta}$"),
        ("1:20-2:00", "The sines cancel when sine theta is not zero, and the slope is the constant b over a. That fits: y is always b over a times x, a straight path.",
         r"$\frac{dy}{dx} = \frac{-b\sin\theta}{-a\sin\theta} = \frac{b}{a}$"),
    ],
    equations=[r"$\frac{dy}{dx} = \frac{b}{a}$"], examples=["Exercise 5.6 Q2"],
    pauses=[
        ("0:20", r"Try it first. What are $\frac{dx}{d\theta}$ and $\frac{dy}{d\theta}$?",
         r"$-a\sin\theta$ and $-b\sin\theta$"),
        ("1:10", r"Find $\frac{dy}{dx}$ and the condition on $\theta$.", r"$\frac{b}{a}$ when $\sin\theta \ne 0$"),
    ],
    takeaway="A constant slope means the parametric rules trace part of a straight line.", minutes=2,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $x = 5\sin\theta$, $y = 2\sin\theta$, $\cos\theta \ne 0$.", r"$\frac{2}{5}$"),
        (r"Find $\frac{dy}{dx}$ if $x = pt^2$, $y = qt^2$, with $p \ne 0$ and $t \ne 0$.", r"$\frac{q}{p}$"),
    ],
    summary="Divides the derivatives of two cosine rules and finds a constant slope.",
)

Q757 = video(
    vid="C5-V757", title="Solved: Sine and Cosine of Twice the Angle", concept="Parametric derivative with a double angle", pages="137",
    objective=r"Find $\frac{dy}{dx}$ for $x = \sin t$, $y = \cos 2t$.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find dy by dx for x equals sine t and y equals cos two t. Pause and try it first.", r"$x = \sin t$, $y = \cos 2t$"),
        ("0:30-1:10", "The x rule gives cos t. The y rule is composite: minus sine two t, times two.",
         r"$\frac{dx}{dt} = \cos t$, $\frac{dy}{dt} = -2\sin 2t$"),
        ("1:10-1:35", "Pause: form the quotient and then simplify using the double angle.",
         r"$\frac{dy}{dx} = \frac{-2\sin 2t}{\cos t}$"),
        ("1:35-2:30", "Sine two t is two sine t cos t. The cos t cancels when it is not zero, leaving minus four sine t.",
         r"$\frac{-4\sin t\cos t}{\cos t} = -4\sin t$"),
    ],
    equations=[r"$\sin 2t = 2\sin t\cos t$"], examples=["Exercise 5.6 Q3"],
    pauses=[
        ("0:20", r"Try it first. What is $\frac{dy}{dt}$ for $y = \cos 2t$?", r"$-2\sin 2t$"),
        ("1:25", r"Simplify $\frac{-2\sin 2t}{\cos t}$.", r"$-4\sin t$"),
    ],
    takeaway="Simplify with an identity after forming the quotient.", minutes=2.5,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $x = \cos t$, $y = \cos 2t$, $\sin t \ne 0$.", r"$4\cos t$"),
        (r"Find $\frac{dy}{dx}$ if $x = \sin t$, $y = \sin 2t$, $\cos t \ne 0$.", r"$\frac{2\cos 2t}{\cos t}$"),
    ],
    summary="Differentiates a sine and a cosine of the double angle in the parameter and cancels a common factor.",
)

Q758 = video(
    vid="C5-V758", title="Solved: 4t and 4 over t", concept="Parametric derivative with a reciprocal", pages="137",
    objective=r"Find $\frac{dy}{dx}$ for $x = 4t$, $y = \frac{4}{t}$.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find dy by dx for x equals four t and y equals four over t, without eliminating t. Pause and try it first.",
         r"$x = 4t$, $y = \frac{4}{t}$"),
        ("0:30-1:00", "The first derivative is simply four. For the second, write y as four t to the minus one.",
         r"$\frac{dx}{dt} = 4$, $y = 4t^{-1}$"),
        ("1:00-1:20", "Pause and find dy by dt, then the slope.", r"$y = 4t^{-1}$"),
        ("1:20-2:00", "Dy by dt is minus four over t squared. Dividing by four gives minus one over t squared, for t not zero. The slope is negative everywhere on this curve.",
         r"$\frac{dy}{dx} = \frac{-4/t^2}{4} = -\frac{1}{t^2}$"),
    ],
    equations=[r"$\frac{dy}{dx} = -\frac{1}{t^2}$"], examples=["Exercise 5.6 Q4"],
    pauses=[
        ("0:20", r"Try it first. What is $\frac{dx}{dt}$, and how would you rewrite $\frac{4}{t}$?", r"$4$ and $4t^{-1}$"),
        ("1:10", r"Find $\frac{dy}{dt}$ and then $\frac{dy}{dx}$.", r"$-\frac{4}{t^2}$ and $-\frac{1}{t^2}$"),
    ],
    takeaway="Rewrite reciprocals as negative powers before differentiating.", minutes=2,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $x = 2t$, $y = \frac{6}{t}$, $t \ne 0$.", r"$-\frac{3}{t^2}$"),
        (r"For $x = 5t$, $y = \frac{5}{t}$, find the slope at $t = 5$.", r"$-\frac{1}{25}$"),
    ],
    summary="Differentiates a linear rule and a reciprocal rule in t and divides to get a negative slope.",
)

Q759 = video(
    vid="C5-V759", title="Solved: Differences of Single and Double Angles", concept="Parametric derivative with two terms in each rule", pages="137",
    objective=r"Find $\frac{dy}{dx}$ for $x = \cos\theta - \cos 2\theta$, $y = \sin\theta - \sin 2\theta$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find dy by dx for x equals cos theta minus cos two theta and y equals sine theta minus sine two theta. Pause and try it first.",
         r"$x = \cos\theta - \cos 2\theta$, $y = \sin\theta - \sin 2\theta$"),
        ("0:35-1:15", "Take x first. Cos theta gives minus sine theta. Minus cos two theta gives plus two sine two theta.",
         r"$\frac{dx}{d\theta} = -\sin\theta + 2\sin 2\theta$"),
        ("1:15-1:40", "Pause and do the same for y, watching the factor two.", r"$y = \sin\theta - \sin 2\theta$"),
        ("1:40-2:15", "We get cos theta minus two cos two theta.", r"$\frac{dy}{d\theta} = \cos\theta - 2\cos 2\theta$"),
        ("2:15-2:35", "Pause: write the slope and its condition.", r"$\frac{dy}{dx} = \frac{dy/d\theta}{dx/d\theta}$"),
        ("2:35-3:00", "It is cos theta minus two cos two theta, over two sine two theta minus sine theta, wherever the denominator is not zero. Nothing simplifies it much, so we leave it in this form.",
         r"$\frac{dy}{dx} = \frac{\cos\theta - 2\cos 2\theta}{2\sin 2\theta - \sin\theta}$"),
    ],
    equations=[r"$\frac{dy}{dx} = \frac{\cos\theta - 2\cos 2\theta}{2\sin 2\theta - \sin\theta}$"], examples=["Exercise 5.6 Q5"],
    pauses=[
        ("0:25", r"Try it first. What is $\frac{dx}{d\theta}$?", r"$-\sin\theta + 2\sin 2\theta$"),
        ("1:25", r"Find $\frac{dy}{d\theta}$.", r"$\cos\theta - 2\cos 2\theta$"),
        ("2:25", r"Write $\frac{dy}{dx}$.", r"$\frac{\cos\theta - 2\cos 2\theta}{2\sin 2\theta - \sin\theta}$"),
    ],
    takeaway="Differentiate term by term and keep the factor from the inner angle.", minutes=3,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $x = \sin\theta + \sin 2\theta$, $y = \cos\theta + \cos 2\theta$, where the divisor is not zero.",
         r"$-\frac{\sin\theta + 2\sin 2\theta}{\cos\theta + 2\cos 2\theta}$"),
        (r"Find $\frac{dx}{d\theta}$ if $x = \cos\theta + \cos 3\theta$.", r"$-\sin\theta - 3\sin 3\theta$"),
    ],
    summary="Differentiates two rules that mix single and double angles and writes the slope as a quotient.",
)

Q760 = video(
    vid="C5-V760", title="Solved: A Rolling Point Curve", concept="Parametric derivative simplified by half angles", pages="137",
    objective=r"Find $\frac{dy}{dx}$ for $x = a(\theta - \sin\theta)$, $y = a(1 + \cos\theta)$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find dy by dx for x equals a times theta minus sine theta and y equals a times one plus cos theta. Pause and try it first.",
         r"$x = a(\theta - \sin\theta)$, $y = a(1 + \cos\theta)$"),
        ("0:35-1:10", "Differentiate in theta. We get a times one minus cos theta for x, and minus a sine theta for y.",
         r"$\frac{dx}{d\theta} = a(1 - \cos\theta)$, $\frac{dy}{d\theta} = -a\sin\theta$"),
        ("1:10-1:35", "Pause and form the quotient.", r"$\frac{dy}{dx} = \frac{dy/d\theta}{dx/d\theta}$"),
        ("1:35-2:05", "The a cancels and we have minus sine theta over one minus cos theta. Pause: which half angle formulae fit?",
         r"$\frac{dy}{dx} = -\frac{\sin\theta}{1 - \cos\theta}$"),
        ("2:05-3:00", "Sine theta is two sine half cos half, and one minus cos theta is two sine squared half. One sine of half theta cancels, leaving minus cot of half theta, when cos theta is not one.",
         r"$-\frac{2\sin\frac{\theta}{2}\cos\frac{\theta}{2}}{2\sin^2\frac{\theta}{2}} = -\cot\frac{\theta}{2}$"),
    ],
    equations=[r"$1 - \cos\theta = 2\sin^2\frac{\theta}{2}$"], examples=["Exercise 5.6 Q6"],
    pauses=[
        ("0:25", r"Try it first. Find $\frac{dx}{d\theta}$ and $\frac{dy}{d\theta}$.",
         r"$a(1 - \cos\theta)$ and $-a\sin\theta$"),
        ("1:25", r"Form $\frac{dy}{dx}$.", r"$-\frac{\sin\theta}{1 - \cos\theta}$"),
        ("1:55", r"Simplify using the half angle.", r"$-\cot\frac{\theta}{2}$"),
    ],
    takeaway=r"$1 - \cos\theta$ calls for the sine of the half angle.", minutes=3,
    post_check=[
        (r"For $x = 2(\theta - \sin\theta)$, $y = 2(1 - \cos\theta)$, find the slope at $\theta = \frac{\pi}{2}$.", r"$1$"),
        (r"Find $\frac{dy}{dx}$ if $x = \theta - \cos\theta$, $y = \sin\theta$, $\sin\theta \ne -1$.",
         r"$\frac{\cos\theta}{1 + \sin\theta}$"),
    ],
    summary="Differentiates both rules in theta and reduces the quotient to a cotangent of the half angle.",
)

Q761 = video(
    vid="C5-V761", title="Solved: Cubes over a Square Root", concept="Parametric derivative with quotient rule and triple angles", pages="137",
    objective=r"Find $\frac{dy}{dx}$ for $x = \frac{\sin^3 t}{\sqrt{\cos 2t}}$, $y = \frac{\cos^3 t}{\sqrt{\cos 2t}}$.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find dy by dx for x equals sine cubed t over root cos two t, and y equals cos cubed t over root cos two t. Pause and plan your first step.",
         r"$x = \frac{\sin^3 t}{\sqrt{\cos 2t}}$, $y = \frac{\cos^3 t}{\sqrt{\cos 2t}}$"),
        ("0:35-1:35", "We work where cos two t is positive. By the quotient rule, dx by dt has three sine squared t cos t times the root, minus sine cubed t times the derivative of the root, all over cos two t. The derivative of the root is minus sine two t over the root.",
         r"$\frac{dx}{dt} = \frac{3\sin^2 t\cos t\cos 2t + \sin^3 t\sin 2t}{(\cos 2t)^{3/2}}$"),
        ("1:35-2:05", "Take out sine squared t cos t. Pause and simplify the bracket that remains.",
         r"$\frac{dx}{dt} = \frac{\sin^2 t\cos t\,(3\cos 2t + 2\sin^2 t)}{(\cos 2t)^{3/2}}$"),
        ("2:05-2:35", "The bracket is three minus four sine squared t. Together with one sine t it forms sine three t.",
         r"$\frac{dx}{dt} = \frac{\sin t\cos t\,\sin 3t}{(\cos 2t)^{3/2}}$"),
        ("2:35-3:05", "Pause: repeat the same steps for y.", r"$y = \frac{\cos^3 t}{\sqrt{\cos 2t}}$"),
        ("3:05-3:25", "For y the bracket becomes three minus four cos squared t, which with cos t gives minus cos three t.",
         r"$\frac{dy}{dt} = -\frac{\sin t\cos t\,\cos 3t}{(\cos 2t)^{3/2}}$"),
        ("3:25-4:00", "Dividing, nearly everything cancels and the slope is minus cot three t, where sine t is not zero.",
         r"$\frac{dy}{dx} = -\frac{\cos 3t}{\sin 3t} = -\cot 3t$"),
    ],
    equations=[r"$\sin 3t = 3\sin t - 4\sin^3 t$", r"$\cos 3t = 4\cos^3 t - 3\cos t$"], examples=["Exercise 5.6 Q7"],
    pauses=[
        ("0:25", r"Try it first. Which rule differentiates $x$, and what is $\frac{d}{dt}\sqrt{\cos 2t}$?",
         r"The quotient rule; $-\frac{\sin 2t}{\sqrt{\cos 2t}}$"),
        ("1:55", r"Simplify $3\cos 2t + 2\sin^2 t$ in terms of $\sin t$.", r"$3 - 4\sin^2 t$"),
        ("2:55", r"Find $\frac{dy}{dt}$ in the same way, and then $\frac{dy}{dx}$.", r"$\frac{dy}{dx} = -\cot 3t$"),
    ],
    takeaway="Factor before dividing; the triple angle formulae then finish the work.", minutes=4,
    post_check=[
        (r"Differentiate $\sqrt{\cos 3t}$ with respect to $t$, where $\cos 3t > 0$.", r"$-\frac{3\sin 3t}{2\sqrt{\cos 3t}}$"),
        (r"Find $\frac{dy}{dx}$ if $x = \sin^3 t$, $y = \cos^3 t$, $\sin t\cos t \ne 0$.", r"$-\cot t$"),
    ],
    summary="Differentiates two quotients with a square root, factors each derivative, uses triple angle formulae and obtains a cotangent.",
)

Q762 = video(
    vid="C5-V762", title="Solved: A Logarithm of a Half Angle Tangent", concept="Parametric derivative with a logarithmic term", pages="137",
    objective=r"Find $\frac{dy}{dx}$ for $x = a\left(\cos t + \log\tan\frac{t}{2}\right)$, $y = a\sin t$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find dy by dx for x equals a times cos t plus log tan half t, and y equals a sine t. Pause and try it first.",
         r"$x = a\left(\cos t + \log\tan\frac{t}{2}\right)$, $y = a\sin t$"),
        ("0:35-1:15", "We take tan of half t positive, so that the logarithm is defined. The logarithm has three layers: log, tan and half t.",
         r"$\frac{d}{dt}\log\tan\frac{t}{2} = \frac{1}{\tan\frac{t}{2}}\cdot\sec^2\frac{t}{2}\cdot\frac{1}{2}$"),
        ("1:15-1:40", "Pause and reduce this product to a single trigonometric ratio of t.",
         r"$\frac{\sec^2\frac{t}{2}}{2\tan\frac{t}{2}}$"),
        ("1:40-2:25", "It equals one over two sine half cos half, which is one over sine t. So dx by dt is a times one over sine t minus sine t. Pause and combine that bracket.",
         r"$\frac{dx}{dt} = a\left(-\sin t + \frac{1}{\sin t}\right)$"),
        ("2:25-2:55", "The numerator is one minus sine squared t, that is cos squared t. Also dy by dt is a cos t.",
         r"$\frac{dx}{dt} = \frac{a\cos^2 t}{\sin t}$, $\frac{dy}{dt} = a\cos t$"),
        ("2:55-3:10", "Pause and divide.", r"$\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$"),
        ("3:10-3:30", "The result is tan t, for cos t not zero and a not zero.",
         r"$\frac{dy}{dx} = a\cos t\cdot\frac{\sin t}{a\cos^2 t} = \tan t$"),
    ],
    equations=[r"$\frac{d}{dt}\log\tan\frac{t}{2} = \frac{1}{\sin t}$"], examples=["Exercise 5.6 Q8"],
    pauses=[
        ("0:25", r"Try it first. Differentiate $\log\tan\frac{t}{2}$ by the chain rule.",
         r"$\frac{\sec^2\frac{t}{2}}{2\tan\frac{t}{2}}$"),
        ("1:30", r"Simplify $\frac{\sec^2\frac{t}{2}}{2\tan\frac{t}{2}}$.", r"$\frac{1}{\sin t}$"),
        ("2:15", r"Combine $-\sin t + \frac{1}{\sin t}$.", r"$\frac{\cos^2 t}{\sin t}$"),
        ("3:00", r"Find $\frac{dy}{dx}$.", r"$\tan t$"),
    ],
    takeaway="Simplify each derivative fully before dividing.", minutes=3.5,
    post_check=[
        (r"Differentiate $\log(\sec t + \tan t)$ with respect to $t$, where $\sec t + \tan t > 0$.", r"$\sec t$"),
        (r"Find $\frac{dy}{dx}$ if $x = \log\cos t$, $y = \sin t$, with $\cos t > 0$ and $\sin t \ne 0$.", r"$-\frac{\cos^2 t}{\sin t}$"),
    ],
    summary="Differentiates a logarithm of the tangent of a half angle, simplifies it, and finds that the slope is a tangent.",
)

Q763 = video(
    vid="C5-V763", title="Solved: Secant and Tangent", concept="Parametric derivative of a hyperbola form", pages="137",
    objective=r"Find $\frac{dy}{dx}$ for $x = a\sec\theta$, $y = b\tan\theta$.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find dy by dx for x equals a sec theta and y equals b tan theta. Pause and try it first.",
         r"$x = a\sec\theta$, $y = b\tan\theta$"),
        ("0:30-1:05", "Sec differentiates to sec tan, and tan to sec squared.",
         r"$\frac{dx}{d\theta} = a\sec\theta\tan\theta$, $\frac{dy}{d\theta} = b\sec^2\theta$"),
        ("1:05-1:30", "Pause: form the quotient and cancel one secant.", r"$\frac{dy}{dx} = \frac{b\sec^2\theta}{a\sec\theta\tan\theta}$"),
        ("1:30-2:30", "We are left with b sec theta over a tan theta. In sines and cosines, sec over tan is one over sine, that is cosec theta. So the slope is b over a times cosec theta, when tan theta is not zero.",
         r"$\frac{dy}{dx} = \frac{b\sec\theta}{a\tan\theta} = \frac{b}{a}\operatorname{cosec}\theta$"),
    ],
    equations=[r"$\frac{\sec\theta}{\tan\theta} = \operatorname{cosec}\theta$"], examples=["Exercise 5.6 Q9"],
    pauses=[
        ("0:20", r"Try it first. What are the derivatives of $a\sec\theta$ and $b\tan\theta$?",
         r"$a\sec\theta\tan\theta$ and $b\sec^2\theta$"),
        ("1:15", r"Simplify $\frac{b\sec^2\theta}{a\sec\theta\tan\theta}$.", r"$\frac{b}{a}\operatorname{cosec}\theta$"),
    ],
    takeaway="Turn secants and tangents into sines and cosines to simplify a quotient.", minutes=2.5,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $x = 3\tan\theta$, $y = 2\sec\theta$.", r"$\frac{2}{3}\sin\theta$"),
        (r"Find $\frac{dy}{dx}$ if $x = a\operatorname{cosec}\theta$, $y = b\cot\theta$, with $a \ne 0$ and $\cos\theta \ne 0$.",
         r"$\frac{b}{a}\sec\theta$"),
    ],
    summary="Differentiates a secant rule and a tangent rule and simplifies the quotient to a multiple of cosecant.",
)

Q764 = video(
    vid="C5-V764", title="Solved: Products with the Parameter", concept="Parametric derivative using the product rule", pages="137",
    objective=r"Find $\frac{dy}{dx}$ for $x = a(\cos\theta + \theta\sin\theta)$, $y = a(\sin\theta - \theta\cos\theta)$.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find dy by dx for x equals a times cos theta plus theta sine theta, and y equals a times sine theta minus theta cos theta. Pause and try it first.",
         r"$x = a(\cos\theta + \theta\sin\theta)$, $y = a(\sin\theta - \theta\cos\theta)$"),
        ("0:35-1:25", "In x, cos theta gives minus sine theta, and theta sine theta needs the product rule: sine theta plus theta cos theta. The sines cancel.",
         r"$\frac{dx}{d\theta} = a(-\sin\theta + \sin\theta + \theta\cos\theta) = a\theta\cos\theta$"),
        ("1:25-1:50", "Pause and find dy by d theta, being careful with the minus sign.", r"$y = a(\sin\theta - \theta\cos\theta)$"),
        ("1:50-2:30", "It is a times cos theta minus the whole bracket cos theta minus theta sine theta, which leaves a theta sine theta.",
         r"$\frac{dy}{d\theta} = a(\cos\theta - \cos\theta + \theta\sin\theta) = a\theta\sin\theta$"),
        ("2:30-2:45", "Pause: what is the slope?", r"$\frac{dy}{dx} = \frac{dy/d\theta}{dx/d\theta}$"),
        ("2:45-3:00", "It is tan theta, provided a, theta and cos theta are all non zero.",
         r"$\frac{dy}{dx} = \frac{a\theta\sin\theta}{a\theta\cos\theta} = \tan\theta$"),
    ],
    equations=[r"$\frac{dx}{d\theta} = a\theta\cos\theta$", r"$\frac{dy}{d\theta} = a\theta\sin\theta$"], examples=["Exercise 5.6 Q10"],
    pauses=[
        ("0:25", r"Try it first. Differentiate $\theta\sin\theta$ with respect to $\theta$.", r"$\sin\theta + \theta\cos\theta$"),
        ("1:35", r"Find $\frac{dy}{d\theta}$.", r"$a\theta\sin\theta$"),
        ("2:35", r"Find $\frac{dy}{dx}$.", r"$\tan\theta$"),
    ],
    takeaway="Bracket the result of a product rule that is being subtracted.", minutes=3,
    post_check=[
        (r"Find $\frac{dy}{dx}$ if $x = \cos\theta + \theta\sin\theta$, $y = \theta^2$, with $\theta \ne 0$ and $\cos\theta \ne 0$.", r"$2\sec\theta$"),
        (r"Find $\frac{dy}{dx}$ if $x = \sin\theta - \theta\cos\theta$, $y = \frac{\theta^3}{3}$, with $\theta\sin\theta \ne 0$.",
         r"$\frac{\theta}{\sin\theta}$"),
    ],
    summary="Uses the product rule in both parametric rules, sees terms cancel and finds that the slope is a tangent.",
)

Q765 = video(
    vid="C5-V765", title="Solved: Powers with Inverse Sine and Cosine", concept="Parametric derivative with exponential rules", pages="137",
    objective=r"Show that $\frac{dy}{dx} = -\frac{y}{x}$ when $x = \sqrt{a^{\sin^{-1} t}}$ and $y = \sqrt{a^{\cos^{-1} t}}$.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "If x is the root of a to the inverse sine t, and y is the root of a to the inverse cos t, show that dy by dx is minus y over x. Pause and plan it.",
         r"$x = \sqrt{a^{\sin^{-1} t}}$, $y = \sqrt{a^{\cos^{-1} t}}$"),
        ("0:35-1:15", "We take a positive and not equal to one, and t between minus one and one. Write the root as a half power inside the exponent.",
         r"$x = a^{\frac{1}{2}\sin^{-1} t}$, $y = a^{\frac{1}{2}\cos^{-1} t}$"),
        ("1:15-1:40", "Pause and differentiate x with respect to t. Try to write the result with x itself.", r"$x = a^{\frac{1}{2}\sin^{-1} t}$"),
        ("1:40-2:25", "The derivative of a power of a is the power times log a, times the derivative of the exponent. So dx by dt is x log a over two root one minus t squared.",
         r"$\frac{dx}{dt} = \frac{x\log a}{2\sqrt{1 - t^2}}$"),
        ("2:25-2:45", "Pause: what changes for y?", r"$y = a^{\frac{1}{2}\cos^{-1} t}$"),
        ("2:45-3:30", "Only the sign, since inverse cos has the opposite derivative. Dividing, log a and the root cancel and we get minus y over x. As a check, x y equals a to the pi by four, a constant.",
         r"$\frac{dy}{dt} = -\frac{y\log a}{2\sqrt{1 - t^2}}$, so $\frac{dy}{dx} = -\frac{y}{x}$; $xy = a^{\pi/4}$."),
    ],
    equations=[r"$\frac{d}{dt}\left(a^{u}\right) = a^{u}\log a\,\frac{du}{dt}$"], examples=["Exercise 5.6 Q11"],
    pauses=[
        ("0:25", r"Try it first. Rewrite $\sqrt{a^{\sin^{-1} t}}$ as a single power of $a$.", r"$a^{\frac{1}{2}\sin^{-1} t}$"),
        ("1:30", r"Find $\frac{dx}{dt}$ and write it using $x$.", r"$\frac{x\log a}{2\sqrt{1 - t^2}}$"),
        ("2:35", r"Find $\frac{dy}{dt}$ using $y$.", r"$-\frac{y\log a}{2\sqrt{1 - t^2}}$"),
    ],
    takeaway="Writing a derivative in terms of the original variable makes the final quotient immediate.", minutes=3.5,
    post_check=[
        (r"Find $\frac{dy}{dx}$ in terms of $x$ and $y$ if $x = a^{t}$, $y = a^{3t}$, with $a > 0$, $a \ne 1$.", r"$\frac{3y}{x}$"),
        (r"Differentiate $5^{\sin t}$ with respect to $t$.", r"$5^{\sin t}\cos t\log 5$"),
    ],
    summary="Rewrites square roots of powers, differentiates each in the parameter, writes the derivatives with x and y and divides to reach the required relation.",
)

# ------------------------------------------------------------------ question videos: Exercise 5.7, Q1 to Q10
def simple_video(num, title, concept_text, objective, qno, poser, shown, first_said, first_shown, prompt2, said3,
                 shown3, first_pause, second_pause, takeaway, post, summary, minutes=2):
    """A two pause solution video: pose, first derivative, pause, second derivative."""
    stamps = {2: ("0:00-0:30", "0:30-1:00", "1:00-1:20", "1:20-2:00", "0:20", "1:10"),
              2.5: ("0:00-0:30", "0:30-1:10", "1:10-1:35", "1:35-2:30", "0:20", "1:25")}[minutes]
    return video(
        vid="C5-V%d" % num, title=title, concept=concept_text, pages="139", objective=objective, category=SOLVED,
        scenes=[(stamps[0], poser, shown), (stamps[1], first_said, first_shown), (stamps[2], prompt2, first_shown),
                (stamps[3], said3, shown3)],
        equations=[shown3], examples=["Exercise 5.7 Q%d" % qno],
        pauses=[(stamps[4],) + first_pause, (stamps[5],) + second_pause],
        takeaway=takeaway, minutes=minutes, post_check=post, summary=summary)


Q767 = simple_video(
    767, "Solved: A Quadratic Twice", "Second order derivative of a polynomial",
    r"Find the second order derivative of $x^2 + 3x + 2$.", 1,
    "Find the second order derivative of x squared plus three x plus two. Pause and try it first.", r"$y = x^2 + 3x + 2$",
    "First derivative: two x plus three. The constant two has gone.", r"$\frac{dy}{dx} = 2x + 3$",
    "Pause and differentiate once more.",
    "The derivative of two x plus three is two. A quadratic has a constant second derivative.",
    r"$\frac{d^2y}{dx^2} = 2$",
    (r"Try it first. What is $\frac{dy}{dx}$?", r"$2x + 3$"), (r"Find $\frac{d^2y}{dx^2}$.", r"$2$"),
    "The second derivative of a quadratic is a constant.",
    [(r"Find $\frac{d^2y}{dx^2}$ if $y = 4x^2 - 7x + 1$.", r"$8$"),
     (r"Find $\frac{d^2y}{dx^2}$ if $y = x^3 + 2x^2$.", r"$6x + 4$")],
    "Differentiates a quadratic twice and obtains a constant.")

Q768 = simple_video(
    768, "Solved: The Twentieth Power", "Second order derivative of a power",
    r"Find the second order derivative of $x^{20}$.", 2,
    "Find the second order derivative of x to the twentieth power. Pause and try it first.", r"$y = x^{20}$",
    "The power rule brings down twenty and lowers the exponent by one.", r"$\frac{dy}{dx} = 20x^{19}$",
    "Pause and use the power rule again.",
    "Now nineteen comes down and multiplies the twenty already there: three hundred and eighty x to the eighteenth.",
    r"$\frac{d^2y}{dx^2} = 20 \cdot 19\,x^{18} = 380x^{18}$",
    (r"Try it first. What is $\frac{dy}{dx}$?", r"$20x^{19}$"), (r"Find $\frac{d^2y}{dx^2}$.", r"$380x^{18}$"),
    "Each differentiation multiplies by the current exponent.",
    [(r"Find $\frac{d^2y}{dx^2}$ if $y = x^{15}$.", r"$210x^{13}$"),
     (r"Find $\frac{d^2y}{dx^2}$ if $y = x^{-3}$, $x \ne 0$.", r"$12x^{-5}$")],
    "Applies the power rule twice to a high power.")

Q769 = simple_video(
    769, "Solved: x Times Cosine x", "Second order derivative of a product",
    r"Find the second order derivative of $x\cos x$.", 3,
    "Find the second order derivative of x cos x. Pause and try it first.", r"$y = x\cos x$",
    "By the product rule the first derivative is cos x minus x sine x.", r"$\frac{dy}{dx} = \cos x - x\sin x$",
    "Pause. Differentiate this, and remember that x sine x is again a product.",
    "Cos x gives minus sine x. The product gives minus the quantity sine x plus x cos x. Together, minus x cos x minus two sine x.",
    r"$\frac{d^2y}{dx^2} = -\sin x - (\sin x + x\cos x) = -x\cos x - 2\sin x$",
    (r"Try it first. What is $\frac{dy}{dx}$?", r"$\cos x - x\sin x$"),
    (r"Find $\frac{d^2y}{dx^2}$.", r"$-x\cos x - 2\sin x$"),
    "A product usually has to be differentiated by the product rule both times.",
    [(r"Find $\frac{d^2y}{dx^2}$ if $y = x\sin x$.", r"$2\cos x - x\sin x$"),
     (r"Find $\frac{d^2y}{dx^2}$ if $y = 3x\cos x$.", r"$-3x\cos x - 6\sin x$")],
    "Uses the product rule twice on x cos x.", minutes=2.5)

Q770 = simple_video(
    770, "Solved: The Natural Logarithm Twice", "Second order derivative of the logarithm",
    r"Find the second order derivative of $\log x$.", 4,
    "Find the second order derivative of log x, for positive x. Pause and try it first.", r"$y = \log x$, $x > 0$",
    "The first derivative is one over x, which is x to the minus one.", r"$\frac{dy}{dx} = \frac{1}{x} = x^{-1}$",
    "Pause and differentiate x to the minus one.",
    "The power rule gives minus x to the minus two, that is minus one over x squared.",
    r"$\frac{d^2y}{dx^2} = -\frac{1}{x^2}$",
    (r"Try it first. What is $\frac{dy}{dx}$?", r"$\frac{1}{x}$"), (r"Find $\frac{d^2y}{dx^2}$.", r"$-\frac{1}{x^2}$"),
    "Write a reciprocal as a negative power before differentiating again.",
    [(r"Find $\frac{d^2y}{dx^2}$ if $y = \log(3x + 1)$, $x > -\frac{1}{3}$.", r"$-\frac{9}{(3x + 1)^2}$"),
     (r"Find $\frac{d^2y}{dx^2}$ if $y = x + 2\log x$, $x > 0$.", r"$-\frac{2}{x^2}$")],
    "Differentiates the natural logarithm twice by way of a negative power.")

Q771 = simple_video(
    771, "Solved: x Cubed Times Log x", "Second order derivative of a product with a logarithm",
    r"Find the second order derivative of $x^3\log x$.", 5,
    "Find the second order derivative of x cubed log x, for positive x. Pause and try it first.", r"$y = x^3\log x$, $x > 0$",
    "Product rule: three x squared log x, plus x cubed times one over x, which is x squared.",
    r"$\frac{dy}{dx} = 3x^2\log x + x^2$",
    "Pause and differentiate both terms.",
    "The first term is again a product and gives six x log x plus three x. The second gives two x. The total is six x log x plus five x.",
    r"$\frac{d^2y}{dx^2} = 6x\log x + 3x + 2x = x(5 + 6\log x)$",
    (r"Try it first. What is $\frac{dy}{dx}$?", r"$3x^2\log x + x^2$"),
    (r"Find $\frac{d^2y}{dx^2}$.", r"$6x\log x + 5x$"),
    "Simplify the first derivative before the second differentiation.",
    [(r"Find $\frac{d^2y}{dx^2}$ if $y = x^2\log x$, $x > 0$.", r"$2\log x + 3$"),
     (r"Find $\frac{d^2y}{dx^2}$ if $y = x\log x$, $x > 0$.", r"$\frac{1}{x}$")],
    "Applies the product rule twice to a power times a logarithm.", minutes=2.5)

Q772 = video(
    vid="C5-V772", title="Solved: Exponential Times Sine", concept="Second order derivative of an exponential and sine product",
    pages="139", objective=r"Find the second order derivative of $e^{x}\sin 5x$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find the second order derivative of e to the x times sine five x. Pause and try it first.", r"$y = e^{x}\sin 5x$"),
        ("0:35-1:10", "Product rule. The exponential stays itself and sine five x gives five cos five x.",
         r"$\frac{dy}{dx} = e^{x}(\sin 5x + 5\cos 5x)$"),
        ("1:10-1:35", "Pause and differentiate this product.", r"$\frac{dy}{dx} = e^{x}(\sin 5x + 5\cos 5x)$"),
        ("1:35-2:25", "We keep the bracket once for the exponential, and add the derivative of the bracket, five cos five x minus twenty five sine five x.",
         r"$e^{x}(\sin 5x + 5\cos 5x + 5\cos 5x - 25\sin 5x)$"),
        ("2:25-2:40", "Pause and collect like terms.", r"$e^{x}(\sin 5x + 5\cos 5x + 5\cos 5x - 25\sin 5x)$"),
        ("2:40-3:00", "Ten cos five x minus twenty four sine five x, times e to the x.",
         r"$\frac{d^2y}{dx^2} = 2e^{x}(5\cos 5x - 12\sin 5x)$"),
    ],
    equations=[r"$\frac{d^2y}{dx^2} = 2e^{x}(5\cos 5x - 12\sin 5x)$"], examples=["Exercise 5.7 Q6"],
    pauses=[
        ("0:25", r"Try it first. What is $\frac{dy}{dx}$?", r"$e^{x}(\sin 5x + 5\cos 5x)$"),
        ("1:20", r"What is the derivative of $\sin 5x + 5\cos 5x$?", r"$5\cos 5x - 25\sin 5x$"),
        ("2:30", r"Collect like terms in $e^{x}(\sin 5x + 5\cos 5x + 5\cos 5x - 25\sin 5x)$.", r"$e^{x}(10\cos 5x - 24\sin 5x)$"),
    ],
    takeaway="Keep the exponential outside the bracket and differentiate the bracket.", minutes=3,
    post_check=[
        (r"Find $\frac{d^2y}{dx^2}$ if $y = e^{x}\cos x$.", r"$-2e^{x}\sin x$"),
        (r"Find $\frac{d^2y}{dx^2}$ if $y = e^{x}\sin 2x$.", r"$e^{x}(4\cos 2x - 3\sin 2x)$"),
    ],
    summary="Differentiates a product of an exponential and a sine twice, keeping the exponential as a common factor.",
)

Q773 = video(
    vid="C5-V773", title="Solved: Exponential Times Cosine", concept="Second order derivative with two inner coefficients",
    pages="139", objective=r"Find the second order derivative of $e^{6x}\cos 3x$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find the second order derivative of e to the six x times cos three x. Pause and try it first.", r"$y = e^{6x}\cos 3x$"),
        ("0:35-1:10", "The exponential brings down six and the cosine brings down three with a minus sign.",
         r"$\frac{dy}{dx} = e^{6x}(6\cos 3x - 3\sin 3x)$"),
        ("1:10-1:35", "Pause and differentiate again.", r"$\frac{dy}{dx} = e^{6x}(6\cos 3x - 3\sin 3x)$"),
        ("1:35-2:30", "Six times the old bracket, plus the derivative of the bracket, which is minus eighteen sine three x minus nine cos three x.",
         r"$e^{6x}(36\cos 3x - 18\sin 3x - 18\sin 3x - 9\cos 3x)$"),
        ("2:30-3:00", "Collecting gives twenty seven cos three x minus thirty six sine three x. A common factor nine comes out.",
         r"$\frac{d^2y}{dx^2} = 9e^{6x}(3\cos 3x - 4\sin 3x)$"),
    ],
    equations=[r"$\frac{d^2y}{dx^2} = 9e^{6x}(3\cos 3x - 4\sin 3x)$"], examples=["Exercise 5.7 Q7"],
    pauses=[
        ("0:25", r"Try it first. What is $\frac{dy}{dx}$?", r"$e^{6x}(6\cos 3x - 3\sin 3x)$"),
        ("1:20", r"Differentiate $e^{6x}(6\cos 3x - 3\sin 3x)$.", r"$9e^{6x}(3\cos 3x - 4\sin 3x)$"),
    ],
    takeaway="Both inner coefficients appear again at the second differentiation.", minutes=3,
    post_check=[
        (r"Find $\frac{d^2y}{dx^2}$ if $y = e^{2x}\sin x$.", r"$e^{2x}(3\sin x + 4\cos x)$"),
        (r"Find $\frac{d^2y}{dx^2}$ if $y = e^{3x}\cos x$.", r"$e^{3x}(8\cos x - 6\sin x)$"),
    ],
    summary="Differentiates a product of an exponential and a cosine twice and takes out a common numerical factor.",
)

Q774 = simple_video(
    774, "Solved: Inverse Tangent Twice", "Second order derivative of inverse tangent",
    r"Find the second order derivative of $\tan^{-1} x$.", 8,
    "Find the second order derivative of inverse tan x. Pause and try it first.", r"$y = \tan^{-1} x$",
    "The first derivative is one over one plus x squared. Write it as a power with exponent minus one.",
    r"$\frac{dy}{dx} = (1 + x^2)^{-1}$",
    "Pause and apply the chain rule to this power.",
    "The exponent comes down as minus one, the power drops to minus two, and the inner derivative is two x.",
    r"$\frac{d^2y}{dx^2} = -\frac{2x}{(1 + x^2)^2}$",
    (r"Try it first. What is $\frac{dy}{dx}$?", r"$\frac{1}{1 + x^2}$"),
    (r"Find $\frac{d^2y}{dx^2}$.", r"$-\frac{2x}{(1 + x^2)^2}$"),
    "A reciprocal is differentiated as a power with the chain rule.",
    [(r"Find $\frac{d^2y}{dx^2}$ if $y = \tan^{-1} 2x$.", r"$-\frac{16x}{(1 + 4x^2)^2}$"),
     (r"Find $\frac{d^2y}{dx^2}$ if $y = \cot^{-1} x$.", r"$\frac{2x}{(1 + x^2)^2}$")],
    "Differentiates inverse tangent twice using the chain rule on a reciprocal.", minutes=2.5)

Q775 = video(
    vid="C5-V775", title="Solved: A Logarithm of a Logarithm", concept="Second order derivative of a repeated logarithm",
    pages="139", objective=r"Find the second order derivative of $\log(\log x)$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find the second order derivative of log of log x. Pause and say first where it is defined, then differentiate once.",
         r"$y = \log(\log x)$"),
        ("0:35-1:10", "We need log x positive, so x greater than one. By the chain rule the first derivative is one over x log x.",
         r"$x > 1$, $\frac{dy}{dx} = \frac{1}{x\log x}$"),
        ("1:10-1:35", "Write it as x log x to the power minus one. Pause and differentiate.", r"$\frac{dy}{dx} = (x\log x)^{-1}$"),
        ("1:35-2:30", "The chain rule gives minus x log x to the minus two, times the derivative of x log x, which is log x plus one.",
         r"$\frac{d^2y}{dx^2} = -(x\log x)^{-2}(\log x + 1)$"),
        ("2:30-3:00", "So the answer carries a minus sign in front of a fraction: one plus log x on top, and the square of x log x below. It is negative for every x greater than one.",
         r"$\frac{d^2y}{dx^2} = -\frac{1 + \log x}{(x\log x)^2}$"),
    ],
    equations=[r"$\frac{d}{dx}(x\log x) = 1 + \log x$"], examples=["Exercise 5.7 Q9"],
    pauses=[
        ("0:25", r"Try it first. For which $x$ is $\log(\log x)$ defined, and what is $\frac{dy}{dx}$?",
         r"$x > 1$ and $\frac{1}{x\log x}$"),
        ("1:25", r"Differentiate $(x\log x)^{-1}$.", r"$-\frac{1 + \log x}{(x\log x)^2}$"),
    ],
    takeaway="Differentiate a reciprocal of a product as a negative power.", minutes=3,
    post_check=[
        (r"Find $\frac{d^2y}{dx^2}$ if $y = \log(x^2 + 1)$.", r"$\frac{2 - 2x^2}{(x^2 + 1)^2}$"),
        (r"Find $\frac{d^2y}{dx^2}$ if $y = (\log x)^2$, $x > 0$.", r"$\frac{2(1 - \log x)}{x^2}$"),
    ],
    summary="States the domain of a repeated logarithm, differentiates it, and differentiates the reciprocal that results.",
)

Q776 = video(
    vid="C5-V776", title="Solved: Sine of a Logarithm", concept="Second order derivative with the quotient rule",
    pages="139", objective=r"Find the second order derivative of $\sin(\log x)$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find the second order derivative of sine of log x, for positive x. Pause and try it first.", r"$y = \sin(\log x)$, $x > 0$"),
        ("0:35-1:05", "The chain rule gives cos of log x, divided by x.", r"$\frac{dy}{dx} = \frac{\cos(\log x)}{x}$"),
        ("1:05-1:30", "Pause and apply the quotient rule.", r"$\frac{dy}{dx} = \frac{\cos(\log x)}{x}$"),
        ("1:30-2:25", "Denominator times derivative of the numerator is x times minus sine of log x over x, which is just minus sine of log x. Then subtract the numerator times one.",
         r"$\frac{d^2y}{dx^2} = \frac{x \cdot \left(-\frac{\sin(\log x)}{x}\right) - \cos(\log x)}{x^2}$"),
        ("2:25-3:00", "The result is minus the sum of sine and cosine of log x, over x squared.",
         r"$\frac{d^2y}{dx^2} = -\frac{\sin(\log x) + \cos(\log x)}{x^2}$"),
    ],
    equations=[r"$\frac{d}{dx}\cos(\log x) = -\frac{\sin(\log x)}{x}$"], examples=["Exercise 5.7 Q10"],
    pauses=[
        ("0:25", r"Try it first. What is $\frac{dy}{dx}$?", r"$\frac{\cos(\log x)}{x}$"),
        ("1:20", r"Differentiate $\frac{\cos(\log x)}{x}$.", r"$-\frac{\sin(\log x) + \cos(\log x)}{x^2}$"),
    ],
    takeaway="The inner factor of the chain rule cancels with the denominator in the quotient rule.", minutes=3,
    post_check=[
        (r"Find $\frac{d^2y}{dx^2}$ if $y = \cos(\log x)$, $x > 0$.", r"$\frac{\sin(\log x) - \cos(\log x)}{x^2}$"),
        (r"Find $\frac{d^2y}{dx^2}$ if $y = \log(\sin x)$, $\sin x > 0$.", r"$-\operatorname{cosec}^2 x$"),
    ],
    summary="Differentiates a sine of a logarithm with the chain rule and then the quotient rule.",
)

# ------------------------------------------------------------------ question videos: Exercise 5.7, Q11 to Q17
Q780 = video(
    vid="C5-V780", title="Solved: Five Cosine Minus Three Sine", concept="Proving a relation with the second derivative",
    pages="139", objective=r"Prove $\frac{d^2y}{dx^2} + y = 0$ for $y = 5\cos x - 3\sin x$.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "If y equals five cos x minus three sine x, prove that y two plus y is zero. Pause and try it first.",
         r"$y = 5\cos x - 3\sin x$"),
        ("0:30-1:05", "Differentiate once: minus five sine x minus three cos x.", r"$\frac{dy}{dx} = -5\sin x - 3\cos x$"),
        ("1:05-1:25", "Pause and differentiate again.", r"$\frac{dy}{dx} = -5\sin x - 3\cos x$"),
        ("1:25-2:30", "Minus five cos x plus three sine x. That is the negative of y, term by term. So y two plus y equals zero.",
         r"$\frac{d^2y}{dx^2} = -5\cos x + 3\sin x = -y$"),
    ],
    equations=[r"$\frac{d^2y}{dx^2} = -y$"], examples=["Exercise 5.7 Q11"],
    pauses=[
        ("0:20", r"Try it first. What is $\frac{dy}{dx}$?", r"$-5\sin x - 3\cos x$"),
        ("1:15", r"Find $\frac{d^2y}{dx^2}$ and compare it with $y$.", r"$-5\cos x + 3\sin x = -y$"),
    ],
    takeaway="Sine and cosine come back with a changed sign after two differentiations.", minutes=2.5,
    post_check=[
        (r"For $y = \cos 7x - \sin 7x$, find $k$ with $y_2 + ky = 0$.", r"$k = 49$"),
        (r"For $y = 5\cos x - 3\sin x + 2$, what is $y_2 + y$?", r"$2$"),
    ],
    summary="Differentiates a cosine and sine combination twice and recognises the negative of the function.",
)

Q781 = video(
    vid="C5-V781", title="Solved: Second Derivative in Terms of y", concept="Writing a second derivative of inverse cosine in y",
    pages="140", objective=r"Find $\frac{d^2y}{dx^2}$ for $y = \cos^{-1} x$ in terms of $y$ alone.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "If y is inverse cos x, find y two in terms of y alone. Pause and think how x can be removed.",
         r"$y = \cos^{-1} x$"),
        ("0:35-1:20", "For x strictly between minus one and one, y lies between zero and pi, and x equals cos y. The first derivative is minus one over root of one minus x squared.",
         r"$x = \cos y$, $0 < y < \pi$, $\frac{dy}{dx} = -\frac{1}{\sqrt{1 - x^2}}$"),
        ("1:20-1:50", "Put x equals cos y in it. Pause: reduce the result to a single trigonometric ratio of y.", r"$\frac{dy}{dx} = -\frac{1}{\sqrt{1 - \cos^2 y}}$"),
        ("1:50-2:20", "Sine y is positive here, so the root is sine y and the slope is minus cosec y.",
         r"$\frac{dy}{dx} = -\operatorname{cosec} y$"),
        ("2:20-2:45", "Pause and differentiate with respect to x. Remember that y depends on x.", r"$\frac{dy}{dx} = -\operatorname{cosec} y$"),
        ("2:45-3:30", "The derivative of minus cosec y is cosec y cot y, times dy by dx. Putting minus cosec y in again gives minus cot y cosec squared y.",
         r"$\frac{d^2y}{dx^2} = \operatorname{cosec} y\cot y\,\frac{dy}{dx} = -\cot y\operatorname{cosec}^2 y$"),
    ],
    equations=[r"$\frac{d}{dy}(\operatorname{cosec} y) = -\operatorname{cosec} y\cot y$"], examples=["Exercise 5.7 Q12"],
    pauses=[
        ("0:25", r"Try it first. How are $x$ and $y$ related without the inverse function, and what is the range of $y$?",
         r"$x = \cos y$ with $0 \le y \le \pi$"),
        ("1:35", r"Write $-\frac{1}{\sqrt{1 - \cos^2 y}}$ as one ratio of $y$, for $0 < y < \pi$.", r"$-\operatorname{cosec} y$"),
        ("2:30", r"Differentiate $-\operatorname{cosec} y$ with respect to $x$.", r"$\operatorname{cosec} y\cot y\,\frac{dy}{dx}$"),
    ],
    takeaway="Express the first derivative in y, then differentiate with the chain rule.", minutes=3.5,
    post_check=[
        (r"For $y = \tan^{-1} x$, write $\frac{d^2y}{dx^2}$ in terms of $y$.", r"$-2\sin y\cos^3 y$"),
        (r"For $y = \sin^{-1} x$, $|x| < 1$, write $\frac{d^2y}{dx^2}$ in terms of $y$.", r"$\sec^2 y\tan y$"),
    ],
    summary="Rewrites the derivative of inverse cosine with y only, differentiates again by the chain rule and expresses the second derivative in y.",
)

Q782 = video(
    vid="C5-V782", title="Solved: Cosine and Sine of Log x", concept="Proving a relation with y one and y two",
    pages="140", objective=r"Show that $y = 3\cos(\log x) + 4\sin(\log x)$ satisfies $x^2y_2 + xy_1 + y = 0$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "If y is three cos of log x plus four sine of log x, show that x squared y two plus x y one plus y is zero. Pause and try it first.",
         r"$y = 3\cos(\log x) + 4\sin(\log x)$, $x > 0$"),
        ("0:35-1:10", "Each term needs the chain rule, and each brings a factor one over x.",
         r"$y_1 = -\frac{3\sin(\log x)}{x} + \frac{4\cos(\log x)}{x}$"),
        ("1:10-1:35", "Before differentiating again, pause: how can we remove the fractions?",
         r"$y_1 = \frac{-3\sin(\log x) + 4\cos(\log x)}{x}$"),
        ("1:35-1:55", "Multiply by x.", r"$xy_1 = -3\sin(\log x) + 4\cos(\log x)$"),
        ("1:55-2:20", "Pause and differentiate both sides of this line.", r"$xy_1 = -3\sin(\log x) + 4\cos(\log x)$"),
        ("2:20-3:00", "On the left, the product rule gives x y two plus y one. On the right we get minus three cos minus four sine of log x, over x, which is minus y over x.",
         r"$xy_2 + y_1 = -\frac{3\cos(\log x) + 4\sin(\log x)}{x} = -\frac{y}{x}$"),
        ("3:00-3:30", "Multiply by x and take everything to one side.", r"$x^2y_2 + xy_1 + y = 0$"),
    ],
    equations=[r"$xy_2 + y_1 = -\frac{y}{x}$"], examples=["Exercise 5.7 Q13"],
    pauses=[
        ("0:25", r"Try it first. Find $y_1$.", r"$\frac{-3\sin(\log x) + 4\cos(\log x)}{x}$"),
        ("1:25", r"What can be done to $y_1$ to avoid the quotient rule?", r"Multiply both sides by $x$."),
        ("2:05", r"Differentiate $xy_1 = -3\sin(\log x) + 4\cos(\log x)$.", r"$xy_2 + y_1 = -\frac{y}{x}$"),
    ],
    takeaway="Multiply the denominator across before differentiating a second time.", minutes=3.5,
    post_check=[
        (r"For $y = \sin(\log x) + 2$, $x > 0$, what is $x^2y_2 + xy_1 + y$?", r"$2$"),
        (r"For $y = \cos(2\log x)$, $x > 0$, find the constant $k$ with $x^2y_2 + xy_1 = ky$.", r"$k = -4$"),
    ],
    summary="Differentiates a combination of cosine and sine of a logarithm, multiplies by x and differentiates again to reach the relation.",
)

Q783 = video(
    vid="C5-V783", title="Solved: Two General Exponentials", concept="Proving a relation with two constants in the exponents",
    pages="140", objective=r"Show that $y = Ae^{mx} + Be^{nx}$ satisfies $y_2 - (m + n)y_1 + mny = 0$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "If y is A e to the m x plus B e to the n x, show that y two, minus m plus n times y one, plus m n y, equals zero. Pause and try it first.",
         r"$y = Ae^{mx} + Be^{nx}$"),
        ("0:35-1:00", "A and B, m and n are constants. The first derivative brings down m from one exponent and n from the other.",
         r"$y_1 = Ame^{mx} + Bne^{nx}$"),
        ("1:00-1:25", "Pause and find y two.", r"$y_1 = Ame^{mx} + Bne^{nx}$"),
        ("1:25-1:50", "The same factors come down once more.", r"$y_2 = Am^2e^{mx} + Bn^2e^{nx}$"),
        ("1:50-2:15", "Now form the left side. Pause: what multiplies A e to the m x?", r"$y_2 - (m + n)y_1 + mny$"),
        ("2:15-3:00", "We get m squared minus m squared minus m n plus m n, which is zero. By the same working the coefficient of B e to the n x is zero.",
         r"$(m^2 - (m + n)m + mn)Ae^{mx} + (n^2 - (m + n)n + mn)Be^{nx} = 0$"),
        ("3:00-3:30", "So the relation holds for every choice of the four constants.", r"$y_2 - (m + n)y_1 + mny = 0$"),
    ],
    equations=[r"$y_2 - (m + n)y_1 + mny = 0$"], examples=["Exercise 5.7 Q14"],
    pauses=[
        ("0:25", r"Try it first. Find $y_1$.", r"$Ame^{mx} + Bne^{nx}$"),
        ("1:10", r"Find $y_2$.", r"$Am^2e^{mx} + Bn^2e^{nx}$"),
        ("2:00", r"What is the total coefficient of $Ae^{mx}$ in $y_2 - (m + n)y_1 + mny$?", r"$0$"),
    ],
    takeaway="Group the terms by exponential and show that each coefficient vanishes.", minutes=3.5,
    post_check=[
        (r"For $y = Ae^{2x} + Be^{5x}$, find constants $p$, $q$ with $y_2 + py_1 + qy = 0$.", r"$p = -7$, $q = 10$"),
        (r"For $y = Ae^{mx} + Be^{-mx}$, find $k$ in $y_2 = ky$.", r"$k = m^2$"),
    ],
    summary="Differentiates a general sum of two exponentials twice and shows that the coefficient of each exponential in the combination is zero.",
)

Q784 = video(
    vid="C5-V784", title="Solved: Exponentials with Opposite Powers", concept="Proving a second derivative is a multiple of y",
    pages="140", objective=r"Show that $y = 500e^{7x} + 600e^{-7x}$ satisfies $y_2 = 49y$.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "If y is five hundred e to the seven x plus six hundred e to the minus seven x, show that y two is forty nine y. Pause and try it first.",
         r"$y = 500e^{7x} + 600e^{-7x}$"),
        ("0:30-1:05", "The first exponential brings down seven, the second minus seven.", r"$y_1 = 3500e^{7x} - 4200e^{-7x}$"),
        ("1:05-1:25", "Pause and differentiate once more, then look for a common factor.", r"$y_1 = 3500e^{7x} - 4200e^{-7x}$"),
        ("1:25-2:30", "Both signs become positive, and each term carries seven squared. Taking out forty nine leaves exactly y.",
         r"$y_2 = 24500e^{7x} + 29400e^{-7x} = 49(500e^{7x} + 600e^{-7x}) = 49y$"),
    ],
    equations=[r"$y_2 = 49y$"], examples=["Exercise 5.7 Q15"],
    pauses=[
        ("0:20", r"Try it first. Find $y_1$.", r"$3500e^{7x} - 4200e^{-7x}$"),
        ("1:15", r"Find $y_2$ and compare it with $y$.", r"$y_2 = 49y$"),
    ],
    takeaway="Squaring the coefficient in the exponent removes the minus sign.", minutes=2.5,
    post_check=[
        (r"For $y = 20e^{3x} + 8e^{-3x}$, find $k$ with $y_2 = ky$.", r"$k = 9$"),
        (r"For $y = 12e^{5x}$, what is $\frac{y_2}{y}$?", r"$25$"),
    ],
    summary="Differentiates two exponentials with opposite exponents twice and takes out a common factor to recover the function.",
)

Q785 = video(
    vid="C5-V785", title="Solved: A Hidden Logarithm", concept="A relation between the two derivatives of an implicit function",
    pages="140", objective=r"Show that $e^{y}(x + 1) = 1$ gives $y_2 = (y_1)^2$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "If e to the y times x plus one equals one, show that y two is the square of y one. Pause and try it first.",
         r"$e^{y}(x + 1) = 1$"),
        ("0:35-1:10", "Since e to the y is positive, x plus one is positive. Differentiate the product as it stands.",
         r"$e^{y}\,y_1(x + 1) + e^{y} = 0$"),
        ("1:10-1:35", "Pause and solve for y one.", r"$e^{y}\,y_1(x + 1) + e^{y} = 0$"),
        ("1:35-2:00", "Divide by e to the y, which is never zero. We get y one equals minus one over x plus one.",
         r"$y_1 = -\frac{1}{x + 1}$"),
        ("2:00-2:20", "Pause: differentiate again, and square y one for comparison.", r"$y_1 = -(x + 1)^{-1}$"),
        ("2:20-3:00", "The second derivative is one over x plus one squared. The square of the first is the very same. So y two equals y one squared, for this particular function.",
         r"$y_2 = \frac{1}{(x + 1)^2} = (y_1)^2$"),
    ],
    equations=[r"$y_2 = (y_1)^2$"], examples=["Exercise 5.7 Q16"],
    pauses=[
        ("0:25", r"Try it first. Differentiate both sides of $e^{y}(x + 1) = 1$.", r"$e^{y}y_1(x + 1) + e^{y} = 0$"),
        ("1:20", r"Find $y_1$ in terms of $x$.", r"$-\frac{1}{x + 1}$"),
        ("2:10", r"Find $y_2$ and $(y_1)^2$.", r"Both are $\frac{1}{(x + 1)^2}$."),
    ],
    takeaway="The equality of the second derivative and the squared first derivative is special to this function.", minutes=3,
    post_check=[
        (r"For $e^{2y}(x + 3) = 1$, $x > -3$, find $k$ with $y_2 = k(y_1)^2$.", r"$k = 2$"),
        (r"For $y = \log(x + 5)$, $x > -5$, find $k$ with $y_2 = k(y_1)^2$.", r"$k = -1$"),
    ],
    summary="Differentiates an implicit exponential relation, finds the first derivative, differentiates again and shows it equals the square of the first.",
)

Q786 = video(
    vid="C5-V786", title="Solved: The Square of Inverse Tangent", concept="Proving a relation with y one and y two",
    pages="140", objective=r"Show that $y = (\tan^{-1} x)^2$ satisfies $(x^2 + 1)^2y_2 + 2x(x^2 + 1)y_1 = 2$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "If y is the square of inverse tan x, show that x squared plus one squared times y two, plus two x times x squared plus one times y one, equals two. Pause and try it first.",
         r"$y = (\tan^{-1} x)^2$"),
        ("0:35-1:05", "By the chain rule y one is two inverse tan x over one plus x squared.", r"$y_1 = \frac{2\tan^{-1} x}{1 + x^2}$"),
        ("1:05-1:30", "Pause: what should we do before differentiating again?", r"$y_1 = \frac{2\tan^{-1} x}{1 + x^2}$"),
        ("1:30-1:55", "Multiply across, so that the left side is a simple product.", r"$(1 + x^2)y_1 = 2\tan^{-1} x$"),
        ("1:55-2:15", "Pause and differentiate both sides.", r"$(1 + x^2)y_1 = 2\tan^{-1} x$"),
        ("2:15-2:55", "The left side gives one plus x squared times y two, plus two x y one. The right side gives two over one plus x squared.",
         r"$(1 + x^2)y_2 + 2xy_1 = \frac{2}{1 + x^2}$"),
        ("2:55-3:30", "Multiply through by one plus x squared and we have exactly the required relation.",
         r"$(x^2 + 1)^2y_2 + 2x(x^2 + 1)y_1 = 2$"),
    ],
    equations=[r"$(1 + x^2)y_1 = 2\tan^{-1} x$"], examples=["Exercise 5.7 Q17"],
    pauses=[
        ("0:25", r"Try it first. Find $y_1$.", r"$\frac{2\tan^{-1} x}{1 + x^2}$"),
        ("1:15", r"How can $y_1$ be rearranged to avoid the quotient rule?", r"$(1 + x^2)y_1 = 2\tan^{-1} x$"),
        ("2:05", r"Differentiate $(1 + x^2)y_1 = 2\tan^{-1} x$.", r"$(1 + x^2)y_2 + 2xy_1 = \frac{2}{1 + x^2}$"),
    ],
    takeaway="Clear the denominator, differentiate once, then multiply to match the required form.", minutes=3.5,
    post_check=[
        (r"For $y = (\sin^{-1} x)^2$, $|x| < 1$, what is $(1 - x^2)y_2 - xy_1$?", r"$2$"),
        (r"For $y = \tan^{-1} 3x$, express $(1 + 9x^2)y_2$ using $x$ and $y_1$.", r"$-18xy_1$"),
    ],
    summary="Differentiates the square of inverse tangent, clears the denominator and differentiates again to prove the required relation.",
)

# ------------------------------------------------------------------ diagrams
D_EG34 = diagram(
    title="The curve and its parameter",
    description=r"The curve $x^{2/3} + y^{2/3} = a^{2/3}$ drawn as a four cornered star shape, with the point $(a\cos^3\theta, a\sin^3\theta)$ for one value of $\theta$ and the tangent there.",
    spec="White background, 16:9. Centred axes with equal units, drawn for a = 8: x and y from −10 to 10, axis names 'x' and 'y', origin 'O', ticks labelled 'a' at 8 and '−a' at −8 on both axes. A blue (#0072B2) closed curve with four cusps at (8, 0), (0, 8), (−8, 0), (0, −8), concave sides, through (1, 5.2), (2.83, 2.83), (5.2, 1) in the first quadrant and the mirror points in the other quadrants. A pink (#CC79A7) dot at (1, 5.2) tagged '(a cos³θ, a sin³θ)'. A green (#009E73) tangent segment through that point with slope −1.73, tagged 'slope −tan θ'.",
    alt="A star shaped curve with four cusps, a marked parametric point and its tangent line.",
    checks=["The four cusps lie on the axes at distance a from the origin", "The tangent at the marked point falls from left to right",
            "The marked point is on the curve in the first quadrant"],
    labels=["x", "y", "O", "a", "−a", "(a cos³θ, a sin³θ)", "slope −tan θ"],
    reason="Shows what the parameter traces and how the slope formula looks on the curve.",
)

# ------------------------------------------------------------------ questions
QUESTIONS = [
    q(qid="eg31", kind="example", page=135, level="easy",
      question=r"Find $\frac{dy}{dx}$, if $x = a\cos\theta$, $y = a\sin\theta$.",
      steps=[
          r"Here $\theta$ is the parameter and $a$ is a constant, taken to be non zero.",
          r"Differentiating with respect to $\theta$: $\frac{dx}{d\theta} = -a\sin\theta$ and $\frac{dy}{d\theta} = a\cos\theta$.",
          r"By the parametric rule, whenever $\frac{dx}{d\theta} \ne 0$, $\frac{dy}{dx} = \frac{dy/d\theta}{dx/d\theta} = \frac{a\cos\theta}{-a\sin\theta}$.",
          r"So $\frac{dy}{dx} = -\cot\theta$, for $\sin\theta \ne 0$.",
      ],
      answer=r"$\frac{dy}{dx} = -\cot\theta$",
      verify=["eq(diff(a*sin(theta), theta)/diff(a*cos(theta), theta), -cot(theta))"],
      video=Q751),
    q(qid="eg32", kind="example", page=135, level="easy",
      question=r"Find $\frac{dy}{dx}$, if $x = at^2$, $y = 2at$.",
      steps=[
          r"Here $t$ is the parameter and $a$ is a non zero constant.",
          r"$\frac{dx}{dt} = 2at$ and $\frac{dy}{dt} = 2a$.",
          r"Whenever $\frac{dx}{dt} \ne 0$, that is $t \ne 0$: $\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{2a}{2at} = \frac{1}{t}$.",
      ],
      answer=r"$\frac{dy}{dx} = \frac{1}{t}$",
      verify=["eq(diff(2*a*t, t)/diff(a*t**2, t), 1/t)"],
      video=Q752),
    q(qid="eg33", kind="example", page=136, level="medium",
      question=r"Find $\frac{dy}{dx}$, if $x = a(\theta + \sin\theta)$, $y = a(1 - \cos\theta)$.",
      steps=[
          r"$\frac{dx}{d\theta} = a(1 + \cos\theta)$ and $\frac{dy}{d\theta} = a\sin\theta$, with $a \ne 0$.",
          r"Whenever $\frac{dx}{d\theta} \ne 0$, that is $\cos\theta \ne -1$: $\frac{dy}{dx} = \frac{dy/d\theta}{dx/d\theta} = \frac{a\sin\theta}{a(1 + \cos\theta)}$.",
          r"Using $\sin\theta = 2\sin\frac{\theta}{2}\cos\frac{\theta}{2}$ and $1 + \cos\theta = 2\cos^2\frac{\theta}{2}$: $\frac{dy}{dx} = \tan\frac{\theta}{2}$.",
          r"The result is written in terms of the parameter $\theta$ only.",
      ],
      answer=r"$\frac{dy}{dx} = \tan\frac{\theta}{2}$",
      verify=["eq(diff(a*(1 - cos(theta)), theta)/diff(a*(theta + sin(theta)), theta), sin(theta)/(1 + cos(theta)))",
              "abs(float((sin(theta)/(1 + cos(theta)) - tan(theta/2)).subs(theta, R(7, 10)))) < 1e-12"],
      video=Q753),
    q(qid="eg34", kind="example", page=136, level="hard",
      question=r"Find $\frac{dy}{dx}$, if $x^{2/3} + y^{2/3} = a^{2/3}$.",
      steps=[
          r"Let $x = a\cos^3\theta$ and $y = a\sin^3\theta$, with $a > 0$.",
          r"Then $x^{2/3} + y^{2/3} = (a\cos^3\theta)^{2/3} + (a\sin^3\theta)^{2/3} = a^{2/3}(\cos^2\theta + \sin^2\theta) = a^{2/3}$.",
          r"Hence $x = a\cos^3\theta$, $y = a\sin^3\theta$ is a parametric form of the given curve.",
          r"$\frac{dx}{d\theta} = -3a\cos^2\theta\sin\theta$ and $\frac{dy}{d\theta} = 3a\sin^2\theta\cos\theta$.",
          r"Whenever $\frac{dx}{d\theta} \ne 0$: $\frac{dy}{dx} = \frac{3a\sin^2\theta\cos\theta}{-3a\cos^2\theta\sin\theta} = -\tan\theta$.",
          r"Since $\frac{y}{x} = \tan^3\theta$, we have $\tan\theta = \sqrt[3]{\frac{y}{x}}$. So $\frac{dy}{dx} = -\sqrt[3]{\frac{y}{x}}$.",
          r"The parametric rule applies where $\sin\theta\cos\theta \ne 0$, that is where $x \ne 0$ and $y \ne 0$.",
      ],
      answer=r"$\frac{dy}{dx} = -\tan\theta = -\sqrt[3]{\frac{y}{x}}$",
      verify=["eq(diff(a*sin(theta)**3, theta)/diff(a*cos(theta)**3, theta), -tan(theta))",
              "eq(1**R(2, 3) + (3*sqrt(3))**R(2, 3), 8**R(2, 3))",
              "abs(float(-(3*sqrt(3))**R(1, 3) + tan(pi/3))) < 1e-12"],
      video=Q754, s_diagram=D_EG34),

    q(qid="ex5.6.q1", kind="exercise", page=137, level="easy", assign="c",
      question=PAR + r"$x = 2at^2$, $y = at^4$",
      steps=[
          r"$\frac{dx}{dt} = 4at$ and $\frac{dy}{dt} = 4at^3$, with $a \ne 0$.",
          r"For $t \ne 0$: $\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{4at^3}{4at} = t^2$.",
      ],
      answer=r"$\frac{dy}{dx} = t^2$",
      verify=["eq(diff(a*t**4, t)/diff(2*a*t**2, t), t**2)"],
      video=Q755),
    q(qid="ex5.6.q2", kind="exercise", page=137, level="easy", assign="c",
      question=PAR + r"$x = a\cos\theta$, $y = b\cos\theta$",
      steps=[
          r"$\frac{dx}{d\theta} = -a\sin\theta$ and $\frac{dy}{d\theta} = -b\sin\theta$, with $a \ne 0$.",
          r"For $\sin\theta \ne 0$: $\frac{dy}{dx} = \frac{-b\sin\theta}{-a\sin\theta} = \frac{b}{a}$.",
      ],
      answer=r"$\frac{dy}{dx} = \frac{b}{a}$",
      verify=["eq(diff(b*cos(theta), theta)/diff(a*cos(theta), theta), b/a)"],
      video=Q756),
    q(qid="ex5.6.q3", kind="exercise", page=137, level="easy", assign="b",
      question=PAR + r"$x = \sin t$, $y = \cos 2t$",
      hints=[r"Differentiate each rule with respect to $t$. The second one is a composite function.",
             r"Divide $\frac{dy}{dt}$ by $\frac{dx}{dt}$.",
             r"Write $\sin 2t$ in terms of $\sin t$ and $\cos t$ and look for a common factor."],
      errors=[(r"Writing $\frac{dy}{dt} = -\sin 2t$", r"The inner function $2t$ contributes its own derivative $2$."),
              (r"Dividing $\frac{dx}{dt}$ by $\frac{dy}{dt}$", r"The slope is the rate of $y$ over the rate of $x$: $\frac{dy}{dt}$ goes on top.")],
      steps=[
          r"$\frac{dx}{dt} = \cos t$ and $\frac{dy}{dt} = -\sin 2t \cdot 2 = -2\sin 2t$.",
          r"For $\cos t \ne 0$: $\frac{dy}{dx} = \frac{-2\sin 2t}{\cos t} = \frac{-4\sin t\cos t}{\cos t}$.",
          r"So $\frac{dy}{dx} = -4\sin t$.",
      ],
      answer=r"$\frac{dy}{dx} = -4\sin t$",
      verify=["eq(diff(cos(2*t), t)/diff(sin(t), t), -4*sin(t))"],
      video=Q757),
    q(qid="ex5.6.q4", kind="exercise", page=137, level="easy", assign="c",
      question=PAR + r"$x = 4t$, $y = \frac{4}{t}$",
      steps=[
          r"$\frac{dx}{dt} = 4$ and $\frac{dy}{dt} = -\frac{4}{t^2}$, for $t \ne 0$.",
          r"$\frac{dy}{dx} = \frac{-4/t^2}{4} = -\frac{1}{t^2}$.",
      ],
      answer=r"$\frac{dy}{dx} = -\frac{1}{t^2}$",
      verify=["eq(diff(4/t, t)/diff(4*t, t), -1/t**2)"],
      video=Q758),
    q(qid="ex5.6.q5", kind="exercise", page=137, level="medium", assign="b",
      question=PAR + r"$x = \cos\theta - \cos 2\theta$, $y = \sin\theta - \sin 2\theta$",
      hints=[r"Differentiate the two terms of each rule separately.",
             r"$\cos 2\theta$ and $\sin 2\theta$ each bring a factor $2$ from the inner angle.",
             r"Watch the sign of the derivative of $-\cos 2\theta$, then divide $\frac{dy}{d\theta}$ by $\frac{dx}{d\theta}$."],
      errors=[(r"$\frac{dx}{d\theta} = -\sin\theta - 2\sin 2\theta$", r"The derivative of $-\cos 2\theta$ is $+2\sin 2\theta$: two minus signs meet."),
              (r"$\frac{dy}{d\theta} = \cos\theta - \cos 2\theta$", r"The factor $2$ from differentiating $2\theta$ is missing.")],
      steps=[
          r"$\frac{dx}{d\theta} = -\sin\theta + 2\sin 2\theta$.",
          r"$\frac{dy}{d\theta} = \cos\theta - 2\cos 2\theta$.",
          r"Wherever $2\sin 2\theta - \sin\theta \ne 0$: $\frac{dy}{dx} = \frac{dy/d\theta}{dx/d\theta} = \frac{\cos\theta - 2\cos 2\theta}{2\sin 2\theta - \sin\theta}$.",
      ],
      answer=r"$\frac{dy}{dx} = \frac{\cos\theta - 2\cos 2\theta}{2\sin 2\theta - \sin\theta}$",
      verify=["eq(diff(sin(theta) - sin(2*theta), theta)/diff(cos(theta) - cos(2*theta), theta), (cos(theta) - 2*cos(2*theta))/(2*sin(2*theta) - sin(theta)))"],
      video=Q759),
    q(qid="ex5.6.q6", kind="exercise", page=137, level="medium", assign="b",
      question=PAR + r"$x = a(\theta - \sin\theta)$, $y = a(1 + \cos\theta)$",
      hints=[r"Differentiate both rules with respect to $\theta$; the constant inside the second bracket drops out.",
             r"Form the quotient and cancel the constant $a$.",
             r"Half angle formulae for $\sin\theta$ and for $1 - \cos\theta$ shorten the result."],
      errors=[(r"$\frac{dy}{dx} = \frac{\sin\theta}{1 - \cos\theta}$", r"The derivative of $\cos\theta$ is $-\sin\theta$, so a minus sign is missing."),
              (r"Writing $1 - \cos\theta = 2\cos^2\frac{\theta}{2}$", r"That is the formula for $1 + \cos\theta$. Here $1 - \cos\theta = 2\sin^2\frac{\theta}{2}$.")],
      steps=[
          r"$\frac{dx}{d\theta} = a(1 - \cos\theta)$ and $\frac{dy}{d\theta} = -a\sin\theta$, with $a \ne 0$.",
          r"For $\cos\theta \ne 1$: $\frac{dy}{dx} = \frac{-a\sin\theta}{a(1 - \cos\theta)} = -\frac{\sin\theta}{1 - \cos\theta}$.",
          r"Using $\sin\theta = 2\sin\frac{\theta}{2}\cos\frac{\theta}{2}$ and $1 - \cos\theta = 2\sin^2\frac{\theta}{2}$:",
          r"$\frac{dy}{dx} = -\frac{\cos\frac{\theta}{2}}{\sin\frac{\theta}{2}} = -\cot\frac{\theta}{2}$.",
      ],
      answer=r"$\frac{dy}{dx} = -\cot\frac{\theta}{2}$",
      verify=["eq(diff(a*(1 + cos(theta)), theta)/diff(a*(theta - sin(theta)), theta), -sin(theta)/(1 - cos(theta)))",
              "abs(float((-sin(theta)/(1 - cos(theta)) + cot(theta/2)).subs(theta, R(11, 10)))) < 1e-12"],
      video=Q760),
    q(qid="ex5.6.q7", kind="exercise", page=137, level="hard", assign="a",
      question=PAR + r"$x = \frac{\sin^3 t}{\sqrt{\cos 2t}}$, $y = \frac{\cos^3 t}{\sqrt{\cos 2t}}$",
      steps=[
          r"We work where $\cos 2t > 0$. Note that $\frac{d}{dt}\sqrt{\cos 2t} = -\frac{\sin 2t}{\sqrt{\cos 2t}}$.",
          r"By the quotient rule, $\frac{dx}{dt} = \frac{3\sin^2 t\cos t\cos 2t + \sin^3 t\sin 2t}{(\cos 2t)^{3/2}}$.",
          r"With $\sin 2t = 2\sin t\cos t$: $\frac{dx}{dt} = \frac{\sin^2 t\cos t\,(3\cos 2t + 2\sin^2 t)}{(\cos 2t)^{3/2}}$.",
          r"Since $\cos 2t = 1 - 2\sin^2 t$, the bracket is $3 - 4\sin^2 t$. As $\sin t\,(3 - 4\sin^2 t) = \sin 3t$, $\frac{dx}{dt} = \frac{\sin t\cos t\sin 3t}{(\cos 2t)^{3/2}}$.",
          r"Similarly, $\frac{dy}{dt} = \frac{-3\cos^2 t\sin t\cos 2t + \cos^3 t\sin 2t}{(\cos 2t)^{3/2}} = \frac{\sin t\cos^2 t\,(2\cos^2 t - 3\cos 2t)}{(\cos 2t)^{3/2}}$.",
          r"Since $\cos 2t = 2\cos^2 t - 1$, the bracket is $3 - 4\cos^2 t$. As $\cos t\,(3 - 4\cos^2 t) = -\cos 3t$, $\frac{dy}{dt} = -\frac{\sin t\cos t\cos 3t}{(\cos 2t)^{3/2}}$.",
          r"Here $\cos t \ne 0$ because $\cos 2t > 0$. For $\sin t \ne 0$ we also have $\sin 3t \ne 0$ on this domain, so $\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = -\frac{\cos 3t}{\sin 3t}$.",
      ],
      answer=r"$\frac{dy}{dx} = -\cot 3t$, for $\cos 2t > 0$ and $\sin t \ne 0$.",
      verify=["abs(float((diff(cos(t)**3/sqrt(cos(2*t)), t)/diff(sin(t)**3/sqrt(cos(2*t)), t) + cot(3*t)).subs(t, R(3, 10)))) < 1e-9",
              "abs(float((diff(cos(t)**3/sqrt(cos(2*t)), t)/diff(sin(t)**3/sqrt(cos(2*t)), t) + cot(3*t)).subs(t, -R(6, 10)))) < 1e-9",
              "abs(float((diff(sin(t)**3/sqrt(cos(2*t)), t) - sin(t)*cos(t)*sin(3*t)/cos(2*t)**R(3, 2)).subs(t, R(1, 5)))) < 1e-9",
              "abs(float((diff(cos(t)**3/sqrt(cos(2*t)), t) + sin(t)*cos(t)*cos(3*t)/cos(2*t)**R(3, 2)).subs(t, R(1, 5)))) < 1e-9"],
      video=Q761),
    q(qid="ex5.6.q8", kind="exercise", page=137, level="hard", assign="a",
      question=PAR + r"$x = a\left(\cos t + \log\tan\frac{t}{2}\right)$, $y = a\sin t$",
      steps=[
          r"We take $a \ne 0$ and $t$ with $\tan\frac{t}{2} > 0$, so that the logarithm is defined.",
          r"By the chain rule, $\frac{d}{dt}\log\tan\frac{t}{2} = \frac{1}{\tan\frac{t}{2}} \cdot \sec^2\frac{t}{2} \cdot \frac{1}{2} = \frac{1}{2\sin\frac{t}{2}\cos\frac{t}{2}} = \frac{1}{\sin t}$.",
          r"$\frac{dx}{dt} = a\left(-\sin t + \frac{1}{\sin t}\right) = \frac{a(1 - \sin^2 t)}{\sin t} = \frac{a\cos^2 t}{\sin t}$.",
          r"$\frac{dy}{dt} = a\cos t$.",
          r"For $\cos t \ne 0$: $\frac{dy}{dx} = \frac{a\cos t}{a\cos^2 t/\sin t} = \frac{\sin t}{\cos t} = \tan t$.",
      ],
      answer=r"$\frac{dy}{dx} = \tan t$",
      verify=["abs(float((diff(a*sin(t), t)/diff(a*(cos(t) + log(tan(t/2))), t) - tan(t)).subs(t, R(7, 10)))) < 1e-12",
              "abs(float((diff(a*(cos(t) + log(tan(t/2))), t) - a*cos(t)**2/sin(t)).subs([(t, R(23, 10)), (a, 3)]))) < 1e-12"],
      video=Q762),
    q(qid="ex5.6.q9", kind="exercise", page=137, level="medium", assign="c",
      question=PAR + r"$x = a\sec\theta$, $y = b\tan\theta$",
      steps=[
          r"$\frac{dx}{d\theta} = a\sec\theta\tan\theta$ and $\frac{dy}{d\theta} = b\sec^2\theta$, with $a \ne 0$.",
          r"For $\tan\theta \ne 0$ (and $\cos\theta \ne 0$): $\frac{dy}{dx} = \frac{b\sec^2\theta}{a\sec\theta\tan\theta} = \frac{b\sec\theta}{a\tan\theta}$.",
          r"Since $\frac{\sec\theta}{\tan\theta} = \frac{1}{\sin\theta}$: $\frac{dy}{dx} = \frac{b}{a}\operatorname{cosec}\theta$.",
      ],
      answer=r"$\frac{dy}{dx} = \frac{b}{a}\operatorname{cosec}\theta$",
      verify=["eq(diff(b*tan(theta), theta)/diff(a*sec(theta), theta), b*csc(theta)/a)"],
      video=Q763),
    q(qid="ex5.6.q10", kind="exercise", page=137, level="medium", assign="b",
      question=PAR + r"$x = a(\cos\theta + \theta\sin\theta)$, $y = a(\sin\theta - \theta\cos\theta)$",
      hints=[r"Each rule contains a product with $\theta$ as one factor.",
             r"Use the product rule on $\theta\sin\theta$ and on $\theta\cos\theta$, keeping the bracket when you subtract.",
             r"Two terms cancel in each derivative before you divide."],
      errors=[(r"$\frac{d}{d\theta}(\theta\sin\theta) = \cos\theta$", r"This differentiates both factors at once. The product rule gives $\sin\theta + \theta\cos\theta$."),
              (r"$\frac{dy}{d\theta} = a(\cos\theta - \cos\theta - \theta\sin\theta)$", r"The whole derivative of $\theta\cos\theta$ is subtracted: $-(\cos\theta - \theta\sin\theta)$.")],
      steps=[
          r"$\frac{dx}{d\theta} = a(-\sin\theta + \sin\theta + \theta\cos\theta) = a\theta\cos\theta$.",
          r"$\frac{dy}{d\theta} = a[\cos\theta - (\cos\theta - \theta\sin\theta)] = a\theta\sin\theta$.",
          r"For $a \ne 0$, $\theta \ne 0$ and $\cos\theta \ne 0$: $\frac{dy}{dx} = \frac{a\theta\sin\theta}{a\theta\cos\theta} = \tan\theta$.",
      ],
      answer=r"$\frac{dy}{dx} = \tan\theta$",
      verify=["eq(diff(a*(sin(theta) - theta*cos(theta)), theta)/diff(a*(cos(theta) + theta*sin(theta)), theta), tan(theta))"],
      video=Q764),
    q(qid="ex5.6.q11", kind="exercise", page=137, level="hard", assign="a",
      question=r"If $x = \sqrt{a^{\sin^{-1} t}}$, $y = \sqrt{a^{\cos^{-1} t}}$, show that $\frac{dy}{dx} = -\frac{y}{x}$.",
      steps=[
          r"We assume $a > 0$, $a \ne 1$, and $-1 < t < 1$.",
          r"$x = a^{\frac{1}{2}\sin^{-1} t}$ and $y = a^{\frac{1}{2}\cos^{-1} t}$.",
          r"$\frac{dx}{dt} = a^{\frac{1}{2}\sin^{-1} t}\log a \cdot \frac{1}{2} \cdot \frac{1}{\sqrt{1 - t^2}} = \frac{x\log a}{2\sqrt{1 - t^2}}$.",
          r"$\frac{dy}{dt} = a^{\frac{1}{2}\cos^{-1} t}\log a \cdot \frac{1}{2} \cdot \left(-\frac{1}{\sqrt{1 - t^2}}\right) = -\frac{y\log a}{2\sqrt{1 - t^2}}$.",
          r"Since $\log a \ne 0$ and $x > 0$, $\frac{dx}{dt} \ne 0$. Hence $\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = -\frac{y}{x}$.",
          r"Check: $xy = a^{\frac{1}{2}(\sin^{-1} t + \cos^{-1} t)} = a^{\pi/4}$ is constant, so $x\frac{dy}{dx} + y = 0$.",
      ],
      answer=r"$\frac{dy}{dx} = -\frac{y}{x}$ (shown).",
      verify=["eq(diff(sqrt(a**acos(t)), t)/diff(sqrt(a**asin(t)), t), -sqrt(a**acos(t))/sqrt(a**asin(t)))",
              "abs(float((sqrt(3**asin(t))*sqrt(3**acos(t)) - 3**(pi/4)).subs(t, R(3, 10)))) < 1e-12"],
      video=Q765),
]

QUESTIONS += [
    q(qid="eg35", kind="example", page=138, level="easy",
      question=r"Find $\frac{d^2y}{dx^2}$, if $y = x^3 + \tan x$.",
      steps=[
          r"$\frac{dy}{dx} = 3x^2 + \sec^2 x$.",
          r"$\frac{d^2y}{dx^2} = \frac{d}{dx}\left(3x^2 + \sec^2 x\right)$.",
          r"$= 6x + 2\sec x \cdot \sec x\tan x = 6x + 2\sec^2 x\tan x$.",
      ],
      answer=r"$\frac{d^2y}{dx^2} = 6x + 2\sec^2 x\tan x$",
      verify=["eq(diff(x**3 + tan(x), x, 2), 6*x + 2*sec(x)**2*tan(x))"],
      video=Q766),

    q(qid="ex5.7.q1", kind="exercise", page=139, level="easy", assign="c",
      question=SEC + r"$x^2 + 3x + 2$",
      steps=[r"Let $y = x^2 + 3x + 2$. Then $\frac{dy}{dx} = 2x + 3$.",
             r"$\frac{d^2y}{dx^2} = 2$."],
      answer=r"$\frac{d^2y}{dx^2} = 2$",
      verify=["eq(diff(x**2 + 3*x + 2, x, 2), 2)"],
      video=Q767),
    q(qid="ex5.7.q2", kind="exercise", page=139, level="easy", assign="c",
      question=SEC + r"$x^{20}$",
      steps=[r"Let $y = x^{20}$. Then $\frac{dy}{dx} = 20x^{19}$.",
             r"$\frac{d^2y}{dx^2} = 20 \cdot 19\,x^{18} = 380x^{18}$."],
      answer=r"$\frac{d^2y}{dx^2} = 380x^{18}$",
      verify=["eq(diff(x**20, x, 2), 380*x**18)"],
      video=Q768),
    q(qid="ex5.7.q3", kind="exercise", page=139, level="easy", assign="b",
      question=SEC + r"$x \cdot \cos x$",
      hints=[r"The function is a product, so the first derivative needs the product rule.",
             r"One term of the first derivative is again a product.",
             r"Differentiate your first derivative term by term, putting a bracket around the product rule result."],
      errors=[(r"$\frac{dy}{dx} = -\sin x$", r"Differentiating each factor separately is not the product rule: $(uv)' = u'v + uv'$."),
              (r"$\frac{d^2y}{dx^2} = -\sin x - x\cos x$", r"The term $-x\sin x$ needs the product rule, which gives one more $-\sin x$.")],
      steps=[r"Let $y = x\cos x$. Then $\frac{dy}{dx} = \cos x - x\sin x$.",
             r"$\frac{d^2y}{dx^2} = -\sin x - (\sin x + x\cos x)$.",
             r"$= -x\cos x - 2\sin x$."],
      answer=r"$\frac{d^2y}{dx^2} = -x\cos x - 2\sin x$",
      verify=["eq(diff(x*cos(x), x, 2), -x*cos(x) - 2*sin(x))"],
      video=Q769),
    q(qid="ex5.7.q4", kind="exercise", page=139, level="easy", assign="c",
      question=SEC + r"$\log x$",
      steps=[r"Let $y = \log x$, $x > 0$. Then $\frac{dy}{dx} = \frac{1}{x}$.",
             r"$\frac{d^2y}{dx^2} = -\frac{1}{x^2}$."],
      answer=r"$\frac{d^2y}{dx^2} = -\frac{1}{x^2}$",
      verify=["eq(diff(log(x), x, 2), -1/x**2)"],
      video=Q770),
    q(qid="ex5.7.q5", kind="exercise", page=139, level="medium", assign="b",
      question=SEC + r"$x^3 \log x$",
      hints=[r"Use the product rule with $u = x^3$ and $v = \log x$.",
             r"Simplify $x^3 \cdot \frac{1}{x}$ before going on.",
             r"One term of your first derivative is again a product, so apply the rule once more."],
      errors=[(r"$\frac{dy}{dx} = 3x^2 \cdot \frac{1}{x} = 3x$", r"The derivative of a product is not the product of the derivatives."),
              (r"$\frac{d^2y}{dx^2} = 6x\log x + 2x$", r"Differentiating $3x^2\log x$ gives two terms: $6x\log x$ and $3x$.")],
      steps=[r"Let $y = x^3\log x$, $x > 0$. Then $\frac{dy}{dx} = 3x^2\log x + x^3 \cdot \frac{1}{x} = 3x^2\log x + x^2$.",
             r"$\frac{d^2y}{dx^2} = 6x\log x + 3x^2 \cdot \frac{1}{x} + 2x$.",
             r"$= 6x\log x + 5x = x(5 + 6\log x)$."],
      answer=r"$\frac{d^2y}{dx^2} = x(5 + 6\log x)$",
      verify=["eq(diff(x**3*log(x), x, 2), x*(5 + 6*log(x)))"],
      video=Q771),
    q(qid="ex5.7.q6", kind="exercise", page=139, level="medium", assign="b",
      question=SEC + r"$e^{x} \sin 5x$",
      hints=[r"Use the product rule; the sine of $5x$ brings a factor $5$.",
             r"Keep $e^{x}$ outside a bracket in the first derivative.",
             r"Differentiate that product: the bracket once as it is, plus the derivative of the bracket."],
      errors=[(r"$\frac{dy}{dx} = e^{x} \cdot 5\cos 5x$", r"This is the product of the derivatives. Both terms of the product rule are needed."),
              (r"The derivative of $5\cos 5x$ taken as $-5\sin 5x$", r"The inner factor $5$ appears again: it is $-25\sin 5x$.")],
      steps=[r"Let $y = e^{x}\sin 5x$. Then $\frac{dy}{dx} = e^{x}\sin 5x + 5e^{x}\cos 5x = e^{x}(\sin 5x + 5\cos 5x)$.",
             r"$\frac{d^2y}{dx^2} = e^{x}(\sin 5x + 5\cos 5x) + e^{x}(5\cos 5x - 25\sin 5x)$.",
             r"$= e^{x}(10\cos 5x - 24\sin 5x) = 2e^{x}(5\cos 5x - 12\sin 5x)$."],
      answer=r"$\frac{d^2y}{dx^2} = 2e^{x}(5\cos 5x - 12\sin 5x)$",
      verify=["eq(diff(exp(x)*sin(5*x), x, 2), 2*exp(x)*(5*cos(5*x) - 12*sin(5*x)))"],
      video=Q772),
    q(qid="ex5.7.q7", kind="exercise", page=139, level="medium", assign="c",
      question=SEC + r"$e^{6x} \cos 3x$",
      steps=[r"Let $y = e^{6x}\cos 3x$. Then $\frac{dy}{dx} = e^{6x}(6\cos 3x - 3\sin 3x)$.",
             r"$\frac{d^2y}{dx^2} = 6e^{6x}(6\cos 3x - 3\sin 3x) + e^{6x}(-18\sin 3x - 9\cos 3x)$.",
             r"$= e^{6x}(27\cos 3x - 36\sin 3x) = 9e^{6x}(3\cos 3x - 4\sin 3x)$."],
      answer=r"$\frac{d^2y}{dx^2} = 9e^{6x}(3\cos 3x - 4\sin 3x)$",
      verify=["eq(diff(exp(6*x)*cos(3*x), x, 2), 9*exp(6*x)*(3*cos(3*x) - 4*sin(3*x)))"],
      video=Q773),
    q(qid="ex5.7.q8", kind="exercise", page=139, level="medium", assign="b",
      question=SEC + r"$\tan^{-1} x$",
      hints=[r"Start from the standard derivative of $\tan^{-1} x$.",
             r"Write the first derivative as a power of $1 + x^2$.",
             r"Apply the chain rule to that power; the inner function is $1 + x^2$."],
      errors=[(r"$\frac{d^2y}{dx^2} = \frac{1}{2x}$", r"You cannot differentiate a denominator on its own. Write the fraction as $(1 + x^2)^{-1}$."),
              (r"$\frac{d^2y}{dx^2} = -\frac{1}{(1 + x^2)^2}$", r"The inner derivative $2x$ is missing.")],
      steps=[r"Let $y = \tan^{-1} x$. Then $\frac{dy}{dx} = \frac{1}{1 + x^2} = (1 + x^2)^{-1}$.",
             r"$\frac{d^2y}{dx^2} = -(1 + x^2)^{-2} \cdot 2x$.",
             r"$= -\frac{2x}{(1 + x^2)^2}$."],
      answer=r"$\frac{d^2y}{dx^2} = -\frac{2x}{(1 + x^2)^2}$",
      verify=["eq(diff(atan(x), x, 2), -2*x/(1 + x**2)**2)"],
      video=Q774),
    q(qid="ex5.7.q9", kind="exercise", page=139, level="hard", assign="a",
      question=SEC + r"$\log(\log x)$",
      steps=[r"Let $y = \log(\log x)$. It is defined when $\log x > 0$, that is $x > 1$.",
             r"$\frac{dy}{dx} = \frac{1}{\log x} \cdot \frac{1}{x} = (x\log x)^{-1}$.",
             r"$\frac{d^2y}{dx^2} = -(x\log x)^{-2} \cdot \frac{d}{dx}(x\log x) = -(x\log x)^{-2}(\log x + 1)$.",
             r"$= -\frac{1 + \log x}{(x\log x)^2}$."],
      answer=r"$\frac{d^2y}{dx^2} = -\frac{1 + \log x}{(x\log x)^2}$, for $x > 1$.",
      verify=["eq(diff(log(log(x)), x, 2), -(1 + log(x))/(x*log(x))**2)"],
      video=Q775),
    q(qid="ex5.7.q10", kind="exercise", page=139, level="medium", assign="b",
      question=SEC + r"$\sin(\log x)$",
      hints=[r"The first derivative comes from the chain rule.",
             r"The result is a quotient with $x$ in the denominator.",
             r"In the quotient rule, differentiating the numerator again produces a factor $\frac{1}{x}$ that cancels."],
      errors=[(r"$\frac{d^2y}{dx^2} = -\frac{\sin(\log x)}{x^2}$", r"This differentiates only the numerator and keeps the $x$ below as a constant. The denominator also depends on $x$, so the quotient rule is needed."),
              (r"$\frac{d^2y}{dx^2} = \frac{\cos(\log x) - \sin(\log x)}{x^2}$", r"Check the signs in the quotient rule: both terms of the numerator come out negative.")],
      steps=[r"Let $y = \sin(\log x)$, $x > 0$. Then $\frac{dy}{dx} = \frac{\cos(\log x)}{x}$.",
             r"By the quotient rule, $\frac{d^2y}{dx^2} = \frac{x \cdot \left(-\sin(\log x) \cdot \frac{1}{x}\right) - \cos(\log x) \cdot 1}{x^2}$.",
             r"$= -\frac{\sin(\log x) + \cos(\log x)}{x^2}$."],
      answer=r"$\frac{d^2y}{dx^2} = -\frac{\sin(\log x) + \cos(\log x)}{x^2}$",
      verify=["eq(diff(sin(log(x)), x, 2), -(sin(log(x)) + cos(log(x)))/x**2)"],
      video=Q776),

    q(qid="eg36", kind="example", page=138, level="medium",
      question=r"If $y = A\sin x + B\cos x$, then prove that $\frac{d^2y}{dx^2} + y = 0$.",
      steps=[
          r"Here $A$ and $B$ are constants.",
          r"$\frac{dy}{dx} = A\cos x - B\sin x$.",
          r"$\frac{d^2y}{dx^2} = \frac{d}{dx}(A\cos x - B\sin x) = -A\sin x - B\cos x = -y$.",
          r"Hence $\frac{d^2y}{dx^2} + y = 0$.",
      ],
      answer=r"$\frac{d^2y}{dx^2} + y = 0$ (proved).",
      verify=["eq(diff(a*sin(x) + b*cos(x), x, 2) + a*sin(x) + b*cos(x), 0)"],
      video=Q777),
    q(qid="eg37", kind="example", page=138, level="medium",
      question=r"If $y = 3e^{2x} + 2e^{3x}$, prove that $\frac{d^2y}{dx^2} - 5\frac{dy}{dx} + 6y = 0$.",
      steps=[
          r"$\frac{dy}{dx} = 6e^{2x} + 6e^{3x} = 6(e^{2x} + e^{3x})$.",
          r"$\frac{d^2y}{dx^2} = 12e^{2x} + 18e^{3x} = 6(2e^{2x} + 3e^{3x})$.",
          r"$\frac{d^2y}{dx^2} - 5\frac{dy}{dx} + 6y = 6(2e^{2x} + 3e^{3x}) - 30(e^{2x} + e^{3x}) + 6(3e^{2x} + 2e^{3x})$.",
          r"The coefficient of $e^{2x}$ is $12 - 30 + 18 = 0$ and that of $e^{3x}$ is $18 - 30 + 12 = 0$.",
          r"Hence $\frac{d^2y}{dx^2} - 5\frac{dy}{dx} + 6y = 0$.",
      ],
      answer=r"$\frac{d^2y}{dx^2} - 5\frac{dy}{dx} + 6y = 0$ (proved).",
      verify=["eq(diff(3*exp(2*x) + 2*exp(3*x), x, 2) - 5*diff(3*exp(2*x) + 2*exp(3*x), x) + 6*(3*exp(2*x) + 2*exp(3*x)), 0)"],
      video=Q778),
    q(qid="eg38", kind="example", page=139, level="hard",
      question=r"If $y = \sin^{-1} x$, show that $(1 - x^2)\frac{d^2y}{dx^2} - x\frac{dy}{dx} = 0$.",
      steps=[
          r"For $-1 < x < 1$: $\frac{dy}{dx} = \frac{1}{\sqrt{1 - x^2}}$, so $\sqrt{1 - x^2}\,\frac{dy}{dx} = 1$.",
          r"Differentiating again: $\frac{d}{dx}\left(\sqrt{1 - x^2} \cdot \frac{dy}{dx}\right) = 0$.",
          r"$\sqrt{1 - x^2} \cdot \frac{d^2y}{dx^2} + \frac{dy}{dx} \cdot \frac{d}{dx}\left(\sqrt{1 - x^2}\right) = 0$.",
          r"$\sqrt{1 - x^2} \cdot \frac{d^2y}{dx^2} - \frac{dy}{dx} \cdot \frac{2x}{2\sqrt{1 - x^2}} = 0$.",
          r"Multiplying by $\sqrt{1 - x^2}$: $(1 - x^2)\frac{d^2y}{dx^2} - x\frac{dy}{dx} = 0$.",
          r"Alternatively, with $y_1 = \frac{1}{\sqrt{1 - x^2}}$ we have $(1 - x^2)y_1^2 = 1$.",
          r"Differentiating: $(1 - x^2) \cdot 2y_1y_2 + y_1^2(0 - 2x) = 0$. Since $y_1 \ne 0$, dividing by $2y_1$ gives $(1 - x^2)y_2 - xy_1 = 0$.",
      ],
      answer=r"$(1 - x^2)\frac{d^2y}{dx^2} - x\frac{dy}{dx} = 0$ (shown).",
      verify=["eq((1 - x**2)*diff(asin(x), x, 2) - x*diff(asin(x), x), 0)"],
      video=Q779),

    q(qid="ex5.7.q11", kind="exercise", page=139, level="easy", assign="c",
      question=r"If $y = 5\cos x - 3\sin x$, prove that $\frac{d^2y}{dx^2} + y = 0$.",
      steps=[r"$\frac{dy}{dx} = -5\sin x - 3\cos x$.",
             r"$\frac{d^2y}{dx^2} = -5\cos x + 3\sin x = -(5\cos x - 3\sin x) = -y$.",
             r"Hence $\frac{d^2y}{dx^2} + y = 0$."],
      answer=r"$\frac{d^2y}{dx^2} + y = 0$ (proved).",
      verify=["eq(diff(5*cos(x) - 3*sin(x), x, 2) + 5*cos(x) - 3*sin(x), 0)"],
      video=Q780),
    q(qid="ex5.7.q12", kind="exercise", page=140, level="hard", assign="a",
      question=r"If $y = \cos^{-1} x$, find $\frac{d^2y}{dx^2}$ in terms of $y$ alone.",
      steps=[r"For $-1 < x < 1$ we have $0 < y < \pi$, $x = \cos y$ and $\sin y > 0$.",
             r"$\frac{dy}{dx} = -\frac{1}{\sqrt{1 - x^2}} = -\frac{1}{\sqrt{1 - \cos^2 y}} = -\frac{1}{\sin y} = -\operatorname{cosec} y$.",
             r"Differentiating with respect to $x$ by the chain rule: $\frac{d^2y}{dx^2} = \operatorname{cosec} y\cot y \cdot \frac{dy}{dx}$.",
             r"$= \operatorname{cosec} y\cot y \cdot (-\operatorname{cosec} y) = -\cot y\operatorname{cosec}^2 y$."],
      answer=r"$\frac{d^2y}{dx^2} = -\cot y\operatorname{cosec}^2 y$",
      verify=["eq(diff(acos(x), x, 2), -cot(acos(x))*csc(acos(x))**2)",
              "abs(float((diff(acos(x), x, 2) + cot(acos(x))*csc(acos(x))**2).subs(x, -R(3, 5)))) < 1e-12"],
      video=Q781),
    q(qid="ex5.7.q13", kind="exercise", page=140, level="hard", assign="a",
      question=r"If $y = 3\cos(\log x) + 4\sin(\log x)$, show that $x^2 y_2 + x y_1 + y = 0$.",
      steps=[r"Here $x > 0$. $y_1 = -\frac{3\sin(\log x)}{x} + \frac{4\cos(\log x)}{x}$.",
             r"So $xy_1 = -3\sin(\log x) + 4\cos(\log x)$.",
             r"Differentiating again: $xy_2 + y_1 = -\frac{3\cos(\log x)}{x} - \frac{4\sin(\log x)}{x} = -\frac{y}{x}$.",
             r"Multiplying by $x$: $x^2 y_2 + x y_1 = -y$, that is $x^2 y_2 + x y_1 + y = 0$."],
      answer=r"$x^2 y_2 + x y_1 + y = 0$ (shown).",
      verify=["eq(x**2*diff(3*cos(log(x)) + 4*sin(log(x)), x, 2) + x*diff(3*cos(log(x)) + 4*sin(log(x)), x) + 3*cos(log(x)) + 4*sin(log(x)), 0)"],
      video=Q782),
    q(qid="ex5.7.q14", kind="exercise", page=140, level="medium", assign="b",
      question=r"If $y = Ae^{mx} + Be^{nx}$, show that $\frac{d^2y}{dx^2} - (m + n)\frac{dy}{dx} + mny = 0$.",
      hints=[r"$A$, $B$, $m$ and $n$ are constants; each exponential brings down its own coefficient of $x$.",
             r"Find the first and second derivatives and substitute them into the left side.",
             r"Collect all terms with $e^{mx}$ together, and all terms with $e^{nx}$ together."],
      errors=[(r"$\frac{d}{dx}\left(e^{mx}\right) = e^{mx}$", r"The chain rule gives an extra factor $m$."),
              (r"Expanding $(m + n)\frac{dy}{dx}$ with only $Am^2e^{mx}$ and $Bn^2e^{nx}$", r"The product has four terms, including $Amn\,e^{mx}$ and $Bmn\,e^{nx}$.")],
      steps=[r"$\frac{dy}{dx} = Ame^{mx} + Bne^{nx}$.",
             r"$\frac{d^2y}{dx^2} = Am^2e^{mx} + Bn^2e^{nx}$.",
             r"Left side $= Ae^{mx}\left(m^2 - (m + n)m + mn\right) + Be^{nx}\left(n^2 - (m + n)n + mn\right)$.",
             r"Both brackets are $0$. Hence $\frac{d^2y}{dx^2} - (m + n)\frac{dy}{dx} + mny = 0$."],
      answer=r"$\frac{d^2y}{dx^2} - (m + n)\frac{dy}{dx} + mny = 0$ (shown).",
      verify=["eq(diff(a*exp(m*x) + b*exp(n*x), x, 2) - (m + n)*diff(a*exp(m*x) + b*exp(n*x), x) + m*n*(a*exp(m*x) + b*exp(n*x)), 0)"],
      video=Q783),
    q(qid="ex5.7.q15", kind="exercise", page=140, level="easy", assign="c",
      question=r"If $y = 500e^{7x} + 600e^{-7x}$, show that $\frac{d^2y}{dx^2} = 49y$.",
      steps=[r"$\frac{dy}{dx} = 3500e^{7x} - 4200e^{-7x}$.",
             r"$\frac{d^2y}{dx^2} = 24500e^{7x} + 29400e^{-7x}$.",
             r"$= 49\left(500e^{7x} + 600e^{-7x}\right) = 49y$."],
      answer=r"$\frac{d^2y}{dx^2} = 49y$ (shown).",
      verify=["eq(diff(500*exp(7*x) + 600*exp(-7*x), x, 2), 49*(500*exp(7*x) + 600*exp(-7*x)))"],
      video=Q784),
    q(qid="ex5.7.q16", kind="exercise", page=140, level="medium", assign="b",
      question=r"If $e^{y}(x + 1) = 1$, show that $\frac{d^2y}{dx^2} = \left(\frac{dy}{dx}\right)^2$.",
      hints=[r"Differentiate both sides, using the product rule and the chain rule on $e^{y}$.",
             r"$e^{y}$ is never zero, so you may divide by it.",
             r"Find $\frac{dy}{dx}$ in terms of $x$, differentiate it, and compare with its square."],
      errors=[(r"$\frac{d}{dx}\left(e^{y}\right) = e^{y}$", r"$y$ depends on $x$, so $\frac{d}{dx}\left(e^{y}\right) = e^{y}\frac{dy}{dx}$."),
              (r"Assuming $\frac{d^2y}{dx^2} = \left(\frac{dy}{dx}\right)^2$ holds for every function", r"It does not: for $y = x^3$ the two sides are $6x$ and $9x^4$. It must be shown for this $y$.")],
      steps=[r"Since $e^{y} > 0$, we have $x + 1 > 0$. Differentiating $e^{y}(x + 1) = 1$: $e^{y}\frac{dy}{dx}(x + 1) + e^{y} = 0$.",
             r"Dividing by $e^{y} \ne 0$: $\frac{dy}{dx} = -\frac{1}{x + 1}$.",
             r"$\frac{d^2y}{dx^2} = \frac{1}{(x + 1)^2}$.",
             r"Also $\left(\frac{dy}{dx}\right)^2 = \frac{1}{(x + 1)^2}$. Hence $\frac{d^2y}{dx^2} = \left(\frac{dy}{dx}\right)^2$."],
      answer=r"$\frac{d^2y}{dx^2} = \left(\frac{dy}{dx}\right)^2$ (shown).",
      verify=["eq(exp(-log(x + 1))*(x + 1), 1)", "eq(diff(-log(x + 1), x, 2), diff(-log(x + 1), x)**2)"],
      video=Q785),
    q(qid="ex5.7.q17", kind="exercise", page=140, level="hard", assign="b",
      question=r"If $y = (\tan^{-1} x)^2$, show that $(x^2 + 1)^2 y_2 + 2x(x^2 + 1) y_1 = 2$.",
      hints=[r"Find $y_1$ with the chain rule.",
             r"Before differentiating again, move $1 + x^2$ to the left side.",
             r"Differentiate that equation with the product rule, then multiply by a suitable factor to match the required form."],
      errors=[(r"$y_1 = 2\tan^{-1} x$", r"The derivative of the inner function $\tan^{-1} x$ is missing."),
              (r"Differentiating $(1 + x^2)y_1$ as $(1 + x^2)y_2$ only", r"It is a product: the term $2xy_1$ is also needed.")],
      steps=[r"$y_1 = 2\tan^{-1} x \cdot \frac{1}{1 + x^2}$, so $(1 + x^2)y_1 = 2\tan^{-1} x$.",
             r"Differentiating again: $(1 + x^2)y_2 + 2xy_1 = \frac{2}{1 + x^2}$.",
             r"Multiplying by $1 + x^2$: $(x^2 + 1)^2 y_2 + 2x(x^2 + 1)y_1 = 2$."],
      answer=r"$(x^2 + 1)^2 y_2 + 2x(x^2 + 1) y_1 = 2$ (shown).",
      verify=["eq((x**2 + 1)**2*diff(atan(x)**2, x, 2) + 2*x*(x**2 + 1)*diff(atan(x)**2, x), 2)"],
      video=Q786),
]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name="Parametric Form and Its Derivative", sections=["5.6"],
        objective="Recognise a relation in parametric form and derive and use the rule for its derivative.",
        summary="A third variable that fixes both x and y, the meaning of parametric form and the derivative obtained from the chain rule.",
        concepts=[
            concept(
                name="A Third Variable Draws the Curve", role="hook", pages="134", videos=[V701], diagrams=[I_PATH],
                key_terms=["third variable", "path of a point"],
                blocks=[
                    ("hook", r"A point moves on a screen. At time $t$ it is at $x = 2t$ across and $y = t^2 - 4$ up. No rule says directly how $y$ depends on $x$. Yet the point traces a definite path, and the path has a definite steepness at each moment. How can we find that steepness?"),
                    ("explore", r"(i) Make a table of $x$ and $y$ for $t = -2, -1, 0, 1, 2$ and plot the points." "\n"
                                r"(ii) Work out $x$ and $y$ at $t = 1.01$." "\n"
                                r"(iii) Find $\frac{y(1.01) - y(1)}{x(1.01) - x(1)}$. Then repeat with $t = 1.001$ in place of $1.01$." "\n"
                                r"Record what the ratio seems to approach."),
                    ("predict", r"Is the path steeper where $t = 1$ or where $t = 2$? Predict first, then repeat step (iii) near $t = 2$. Check: the ratios approach $1$ near $t = 1$ and $2$ near $t = 2$, so the path is steeper at $t = 2$."),
                    ("text", r"Each ratio compared a change in $y$ with a change in $x$, but both changes were produced by a change in $t$. That is the idea to turn into a rule."),
                    ("explore", r"Open the tool Parametric Point and Its Two Rates. Drag the parameter, watch how fast $x$ and $y$ each change, and find where the path is level or upright."),
                ],
            ),
            concept(
                name="Parametric Form", role="formalise", pages="134 to 135", videos=[V702], diagrams=[I_FORM],
                refs=["D: parametric form"],
                objective="State what a parametric form is and identify the parameter and its allowed values.",
                bloom="Understand", key_terms=["parametric form", "parameter"],
                blocks=[
                    ("text", r"Sometimes the relation between two variables is neither explicit nor implicit. Instead, a third variable is linked with each of the two variables separately, and this sets up a relation between the first two. We then say that the relation between them is expressed through a third variable."),
                    ("definition", r"Parameter and parametric form. The third variable is called the parameter. A relation between two variables $x$ and $y$ expressed in the form $x = f(t)$, $y = g(t)$ is said to be in parametric form, with $t$ as the parameter."),
                    ("text", r"In plain words: choose an allowed value of $t$ and both $x$ and $y$ are fixed. Each value of $t$ gives one point $(f(t), g(t))$. The parameter may be called $t$, $\theta$ or any other letter."),
                    ("note", "Three ways of linking two variables:\n"
                             r"Explicit: $y = x^2$." "\n"
                             r"Implicit: $x^2 + y^2 = 4$." "\n"
                             r"Parametric: $x = 2\cos\theta$, $y = 2\sin\theta$, which describes the same circle as the implicit relation."),
                    ("remark", r"One curve can have many parametric forms. Both $x = t$, $y = t^2$ and $x = t^3$, $y = t^6$ describe the whole of $y = x^2$."),
                    ("predict", r"Which part of the curve $y = x^2$ is described by $x = \cos t$, $y = \cos^2 t$? Check: only the part with $-1 \le x \le 1$, because $\cos t$ never leaves that interval."),
                    ("watch_for", r"The parameter is not a third axis. It does not appear in the graph; it only tells you which point you are at."),
                ],
            ),
            concept(
                name="The Derivative in Parametric Form", role="derive", pages="135", videos=[V703], diagrams=[I_CHAIN],
                refs=["Derivation: parametric derivative"],
                objective=r"Derive $\frac{dy}{dx} = \frac{g'(t)}{f'(t)}$ and apply it with its condition.", bloom="Apply",
                key_terms=["parametric derivative", "chain rule"],
                blocks=[
                    ("derivation", r"Let $x = f(t)$ and $y = g(t)$ with $f$ and $g$ differentiable, and suppose that near the point $y$ is a differentiable function of $x$." "\n"
                                   r"Step 1: $y$ depends on $x$ and $x$ depends on $t$, so by the chain rule $\frac{dy}{dt} = \frac{dy}{dx} \cdot \frac{dx}{dt}$." "\n"
                                   r"Step 2: wherever $\frac{dx}{dt} \ne 0$ we may divide by it: $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$." "\n"
                                   r"Step 3: here $\frac{dy}{dt} = g'(t)$ and $\frac{dx}{dt} = f'(t)$."),
                    ("formula", r"$\frac{dy}{dx} = \frac{g'(t)}{f'(t)}$, provided $f'(t) \ne 0$."),
                    ("text", r"In words: measure both rates against the parameter, then divide the rate of $y$ by the rate of $x$. The parameter never has to be eliminated."),
                    ("text", r"For the moving point, $x = 2t$ and $y = t^2 - 4$ give $\frac{dy}{dx} = \frac{2t}{2} = t$. At $t = 1$ the slope is $1$ and at $t = 2$ it is $2$, as your small steps suggested."),
                    ("teaching_example", r"Partly worked. Let $x = t^3 + 1$ and $y = t^2 + 2t$. First, $\frac{dx}{dt} = 3t^2$. Now you complete: (a) $\frac{dy}{dt}$; (b) $\frac{dy}{dx}$ and the value of $t$ that must be left out; (c) the slope at $t = 1$."),
                    ("predict", r"At which value of $t$ is the slope of this curve zero? Check: (a) $2t + 2$; (b) $\frac{2t + 2}{3t^2}$ with $t \ne 0$; (c) $\frac{4}{3}$. The slope is zero at $t = -1$."),
                    ("watch_for", r"Do not turn the quotient upside down: $\frac{dy}{dt}$ is on top. Where $\frac{dx}{dt} = 0$ the formula says nothing, and that value of $t$ needs a separate look."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg31", "eg32", "eg33"],
           summary="Solved examples on the derivative of functions given in parametric form."),
    topic(
        name="Answers in the Parameter and Parametrising a Curve", sections=["5.6"],
        objective="Interpret a derivative given in the parameter and put a relation into parametric form in order to differentiate it.",
        summary="Why the slope is left in terms of the parameter, how to find it at a given point, and how an identity supplies a parameter for a curve.",
        concepts=[
            concept(
                name="Answers Stay in the Parameter", role="understand", pages="136", videos=[V704], diagrams=[I_SAMEX],
                refs=["Note: answer in the parameter"],
                objective="Find slopes at chosen points from a derivative expressed in the parameter.", bloom="Apply",
                key_terms=["answer in terms of the parameter"],
                blocks=[
                    ("note", r"In parametric work $\frac{dy}{dx}$ is normally expressed in terms of the parameter only, without directly involving the main variables $x$ and $y$. Such an answer is complete."),
                    ("text", r"To find the slope at a particular point, first find the value of the parameter at that point, and then substitute it."),
                    ("teaching_example", r"Take $x = t^2 + 1$ and $y = t^3 - 3t$. Then $\frac{dx}{dt} = 2t$ and $\frac{dy}{dt} = 3t^2 - 3$, so $\frac{dy}{dx} = \frac{3t^2 - 3}{2t}$ for $t \ne 0$. The point with $t = 3$ is $(10, 18)$, and the slope there is $\frac{24}{6} = 4$."),
                    ("predict", r"The values $t = 2$ and $t = -2$ both give $x = 5$. Will the slopes at these two values be equal? Predict, then compute. Check: they are $\frac{9}{4}$ and $-\frac{9}{4}$, equal in size and opposite in sign."),
                    ("remark", r"One value of $x$ can belong to two points of a parametric curve. The value of the parameter says which point is meant."),
                    ("watch_for", r"At $t = 0$ here $\frac{dx}{dt} = 0$, so the parametric rule gives no value. Always say which values of the parameter are excluded."),
                ],
            ),
            concept(
                name="Choosing a Parameter for a Curve", role="apply", pages="136", videos=[V705], diagrams=[I_ELLIPSE],
                objective="Choose a parametric form with a suitable identity and use it to differentiate a relation.",
                bloom="Apply", key_terms=["parametrising a curve", "trigonometric identity"],
                blocks=[
                    ("text", r"A curve given by one equation can often be put into parametric form. We choose $x$ and $y$ so that an identity makes the equation true for every value of the parameter."),
                    ("property", "Identities that often help:\n"
                                 r"$\cos^2\theta + \sin^2\theta = 1$ suits a sum of two like powers." "\n"
                                 r"$\sec^2\theta - \tan^2\theta = 1$ suits a difference of two squares."),
                    ("text", r"For $\frac{x^2}{9} + \frac{y^2}{4} = 1$ put $x = 3\cos\theta$ and $y = 2\sin\theta$. Substituting gives $\cos^2\theta + \sin^2\theta = 1$. Then $\frac{dy}{dx} = \frac{2\cos\theta}{-3\sin\theta} = -\frac{2}{3}\cot\theta$ for $\sin\theta \ne 0$. In terms of $x$ and $y$ this is $-\frac{4x}{9y}$, which implicit differentiation also gives."),
                    ("teaching_example", r"Partly worked. For $\sqrt{x} + \sqrt{y} = 1$ put $x = \cos^4\theta$ and $y = \sin^4\theta$ with $0 < \theta < \frac{\pi}{2}$. Then $\sqrt{x} + \sqrt{y} = \cos^2\theta + \sin^2\theta = 1$. Now you complete: find $\frac{dx}{d\theta}$ and $\frac{dy}{d\theta}$, and then $\frac{dy}{dx}$ in terms of $\theta$ and in terms of $x$ and $y$."),
                    ("predict", r"Before you simplify, predict the sign of this slope. Check: $\frac{dx}{d\theta} = -4\cos^3\theta\sin\theta$ and $\frac{dy}{d\theta} = 4\sin^3\theta\cos\theta$, so $\frac{dy}{dx} = -\tan^2\theta = -\sqrt{\frac{y}{x}}$, which is negative."),
                    ("watch_for", r"Here $\theta$ is only a parameter. It need not be an angle that you can see at the origin in the graph. Also check that your choice covers the part of the curve you need."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg34"], summary="A solved example that creates a parameter for a given curve."),
    qtopic(group="Exercise 5.6", qids=["ex5.6.q%d" % i for i in range(1, 12)],
           summary="Practice on finding derivatives of functions given in parametric form."),
    topic(
        name="Second Order Derivative", sections=["5.7", "5.6"],
        objective="Define the second order derivative and find it for sums, products, composites and parametric pairs.",
        summary="Differentiating a derivative, the notations of the second order derivative, higher orders, and the correct rule in parametric form.",
        concepts=[
            concept(
                name="Differentiating the Slope", role="explore", pages="137", videos=[V706], diagrams=[I_SLOPE],
                objective="Determine how the slope of a graph changes by differentiating the slope function.",
                bloom="Analyse", key_terms=["slope function", "rate of change of the slope"],
                blocks=[
                    ("explore", r"Take $y = x^3 - 3x^2$. Its derivative $\frac{dy}{dx} = 3x^2 - 6x$ gives the slope at each $x$." "\n"
                                r"(i) Make a table of the slope at $x = 0, 1, 2, 3$." "\n"
                                r"(ii) Differentiate the slope function itself." "\n"
                                r"(iii) Add a row with the values of this new function at the same points and compare the two rows."),
                    ("predict", r"Using only your slope row, is the slope rising or falling between $x = 2$ and $x = 3$? What sign should the new function have there? Check: the slope rises from $0$ to $9$, and the new function $6x - 6$ is positive there."),
                    ("text", r"The new function does not give the height of the graph, nor its slope. It gives the rate at which the slope changes. It is a derivative of a derivative."),
                ],
            ),
            concept(
                name="The Second Order Derivative", role="formalise", pages="137", videos=[V707], diagrams=[I_NOTATION],
                refs=["D: second order derivative", "Remark: higher order derivatives"], misconceptions=["MC12"],
                objective="State the definition and notations of the second order derivative and when it exists.",
                bloom="Understand", key_terms=["second order derivative", "higher order derivatives"],
                blocks=[
                    ("definition", r"Second order derivative. Let $y = f(x)$. Then $\frac{dy}{dx} = f'(x)$. If $f'(x)$ is differentiable, we may differentiate this equation again with respect to $x$. The left side becomes $\frac{d}{dx}\left(\frac{dy}{dx}\right)$, which is called the second order derivative of $y$ with respect to $x$ and is denoted by $\frac{d^2y}{dx^2}$."),
                    ("formula", r"$\frac{d^2y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right)$"),
                    ("text", r"Other notations. The second order derivative of $f(x)$ is denoted by $f''(x)$. If $y = f(x)$ it is also denoted by $D^2y$, $y''$ or $y_2$. In the same style $y_1$ means $\frac{dy}{dx}$."),
                    ("remark", r"Higher order derivatives are defined similarly. For example $\frac{d^3y}{dx^3} = \frac{d}{dx}\left(\frac{d^2y}{dx^2}\right)$, provided the second order derivative is differentiable."),
                    ("teaching_example", r"Let $y = 2x^5 - 3x^2 + 7$. Then $y_1 = 10x^4 - 6x$ and $y_2 = 40x^3 - 6$. Differentiating once more gives the third order derivative $120x^2$."),
                    ("text", r"A second order derivative need not exist. For $f(x) = x^{4/3}$ the first derivative $\frac{4}{3}x^{1/3}$ exists for every $x$, but it is not differentiable at $0$."),
                    ("watch_for", r"$\frac{d^2y}{dx^2}$ is not $\left(\frac{dy}{dx}\right)^2$. For $y = x^3$ the second order derivative is $6x$, while the square of the first derivative is $9x^4$."),
                ],
            ),
            concept(
                name="Using the Rules Twice", role="apply", pages="137 to 138", videos=[V708], diagrams=[I_TWICE],
                objective="Apply the product and chain rules twice to find second order derivatives.", bloom="Apply",
                key_terms=["product rule", "chain rule"],
                blocks=[
                    ("text", r"No new rule is needed. Find $\frac{dy}{dx}$, simplify it, and differentiate the result."),
                    ("derivation", r"For a product $y = uv$ of functions that can be differentiated twice: $y_1 = u'v + uv'$. Applying the product rule to each term again gives $y_2 = u''v + 2u'v' + uv''$."),
                    ("teaching_example", r"Let $y = x^2e^{3x}$. First, $y_1 = 2xe^{3x} + 3x^2e^{3x} = e^{3x}(3x^2 + 2x)$. Then $y_2 = 3e^{3x}(3x^2 + 2x) + e^{3x}(6x + 2) = e^{3x}(9x^2 + 12x + 2)$."),
                    ("teaching_example", r"Partly worked. For $y = \sin(x^2)$ we have $y_1 = 2x\cos(x^2)$. Now you find $y_2$."),
                    ("predict", r"Which two rules will the second step of $y = \sin(x^2)$ need? Check: the product rule and the chain rule, giving $y_2 = 2\cos(x^2) - 4x^2\sin(x^2)$."),
                    ("watch_for", r"A first derivative that came from the chain rule is often a product. Differentiating only one of its factors is the usual slip."),
                    ("explore", "Open the tool Same Path, Different Clock. Run one curve with several parameters and find out which recipe always gives the rate at which its slope changes."),
                ],
            ),
            concept(
                name="Second Derivative in Parametric Form", role="derive", pages="135 to 137", videos=[V709],
                diagrams=[I_PARAM2], misconceptions=["MC11"],
                objective="Derive and apply the rule for the second order derivative of a function given in parametric form.",
                bloom="Apply", key_terms=["parametric second derivative"],
                blocks=[
                    ("text", r"Let $x = f(t)$ and $y = g(t)$. We know $\frac{dy}{dx}$ as a function of $t$. The second order derivative is the derivative of this function with respect to $x$, not with respect to $t$. We combine the definition above with the parametric rule."),
                    ("derivation", r"Put $z = \frac{dy}{dx} = \frac{g'(t)}{f'(t)}$, and suppose that $z$ is differentiable in $t$. Now $x = f(t)$ and $z$ form a parametric pair. The parametric rule applied to this pair gives $\frac{dz}{dx} = \frac{dz/dt}{dx/dt}$."),
                    ("formula", r"$\frac{d^2y}{dx^2} = \frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{\frac{dx}{dt}}$, where $\frac{dx}{dt} \ne 0$."),
                    ("teaching_example", r"Partly worked. Let $x = t^2$ and $y = t^3$ with $t \ne 0$. Here $\frac{dy}{dx} = \frac{3t^2}{2t} = \frac{3t}{2}$. Now you differentiate this with respect to $t$ and divide by $\frac{dx}{dt}$."),
                    ("predict", r"Will the second order derivative of this pair be a constant? Check: no. $\frac{d^2y}{dx^2} = \frac{3/2}{2t} = \frac{3}{4t}$."),
                    ("watch_for", r"$\frac{d^2y}{dx^2}$ is not $\frac{d^2y/dt^2}{d^2x/dt^2}$. For $x = t^3$, $y = t^6$ with $t \ne 0$ we have $y = x^2$, so $\frac{d^2y}{dx^2} = 2$, but that quotient gives $\frac{30t^4}{6t} = 5t^3$."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg35"], summary="A solved example on a second order derivative."),
    qtopic(group="Exercise 5.7", qids=["ex5.7.q%d" % i for i in range(1, 11)],
           summary="Practice on second order derivatives of powers, products, logarithms and composite functions."),
    topic(
        name="Relations Between y and Its Derivatives", sections=["5.7"],
        objective="Prove relations involving first and second order derivatives and express a second order derivative from a given relation.",
        summary="Strategies for proving equations in y and its first two derivatives, rearranging before the second differentiation and using the given relation again.",
        concepts=[
            concept(
                name="Proving Relations with Derivatives", role="derive", pages="138", videos=[V710], diagrams=[I_PROVE],
                objective="Justify a relation between a function and its first two derivatives by differentiating twice.",
                bloom="Analyse", key_terms=["relation between $y$ and its derivatives"],
                blocks=[
                    ("text", r"Many results state that a function satisfies an equation containing $y$, $\frac{dy}{dx}$ and $\frac{d^2y}{dx^2}$. To prove one, differentiate twice and show that one side reduces to the other."),
                    ("property", "Two useful routes:\n"
                                 r"(i) substitute $y$, $y_1$ and $y_2$ into the more complicated side and group like terms;" "\n"
                                 r"(ii) recognise $y$ or $y_1$ inside the expression for $y_2$."),
                    ("teaching_example", r"Let $y = 2\sin 3x + 7\cos 3x$. Then $y_1 = 6\cos 3x - 21\sin 3x$ and $y_2 = -18\sin 3x - 63\cos 3x = -9y$. Hence $y_2 + 9y = 0$."),
                    ("teaching_example", r"Partly worked. Let $y = e^{2x} + 4e^{-x}$, so that $y_1 = 2e^{2x} - 4e^{-x}$. Now you find $y_2$, and then constants $p$ and $q$ with $y_2 + py_1 + qy = 0$."),
                    ("predict", r"How many separate coefficients must vanish in $y_2 + py_1 + qy$? Check: two, one for $e^{2x}$ and one for $e^{-x}$. With $y_2 = 4e^{2x} + 4e^{-x}$ they vanish for $p = -1$ and $q = -2$."),
                    ("watch_for", r"Testing one value of $x$ does not prove a relation. It must hold at every $x$ of the domain."),
                ],
            ),
            concept(
                name="Rearrange Before Differentiating Again", role="derive", pages="139", videos=[V711], diagrams=[I_CLEAR],
                objective="Transform a first derivative into a root free or fraction free equation before differentiating again.",
                bloom="Apply", key_terms=["multiplying across", "squaring the first derivative"],
                blocks=[
                    ("text", r"When $y_1$ contains a root or a fraction, differentiating it directly can be long. First multiply across, or square, so that the equation has a simple product on one side. Then differentiate that equation."),
                    ("derivation", r"Let $y = \log\left(x + \sqrt{x^2 + 1}\right)$. By the chain rule $y_1 = \frac{1}{\sqrt{1 + x^2}}$, so $\sqrt{1 + x^2}\,y_1 = 1$." "\n"
                                   r"Differentiating: $\sqrt{1 + x^2}\,y_2 + \frac{x}{\sqrt{1 + x^2}}\,y_1 = 0$." "\n"
                                   r"Multiplying by $\sqrt{1 + x^2}$: $(1 + x^2)y_2 + xy_1 = 0$."),
                    ("text", r"Squaring works too. From $(1 + x^2)y_1^2 = 1$ we get $2(1 + x^2)y_1y_2 + 2xy_1^2 = 0$. Dividing by $2y_1$, which is never zero here, gives the same relation."),
                    ("teaching_example", r"Partly worked. If $y = \sqrt{x^2 + 3}$, then $yy_1 = x$. Now you differentiate once more and write the relation connecting $y$, $y_1$ and $y_2$."),
                    ("predict", r"What will stand on the right side of that relation? Check: $1$, since $yy_2 + y_1^2 = 1$."),
                    ("watch_for", r"Before you divide by $y_1$, make sure that it is not zero. Remember that $\frac{d}{dx}(y_1^2) = 2y_1y_2$."),
                ],
            ),
            concept(
                name="Using the Given Relation Again", role="apply", pages="137 to 140", videos=[V712], diagrams=[I_SIDEWAYS],
                objective="Derive a second order derivative from an implicit relation and express it in a required variable.",
                bloom="Apply", key_terms=["implicit second derivative"],
                blocks=[
                    ("text", r"For an implicit relation, differentiate once and then again, treating $y_1$ as a function of $x$. At the end replace $y_1$ by its expression, so that only the required variable remains."),
                    ("teaching_example", r"Let $y^2 = 4x + 1$ with $y \ne 0$. Differentiating, $2yy_1 = 4$, so $yy_1 = 2$. Differentiating again, $y_1^2 + yy_2 = 0$. Hence $y_2 = -\frac{y_1^2}{y} = -\frac{4}{y^3}$."),
                    ("teaching_example", r"Partly worked. For $y^3 = x$ with $y \ne 0$ we have $y_1 = \frac{1}{3y^2}$. Now you find $y_2$ in terms of $y$ alone."),
                    ("predict", r"Will a factor $y_1$ appear when you differentiate $\frac{1}{3y^2}$ with respect to $x$? Check: yes. $y_2 = -\frac{2}{3y^3}\,y_1 = -\frac{2}{9y^5}$."),
                    ("watch_for", r"$\frac{d}{dx}(yy_1) = y_1^2 + yy_2$. The first term is easy to forget."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg36", "eg37", "eg38"],
           summary="Solved examples that prove relations involving second order derivatives."),
    qtopic(group="Exercise 5.7", qids=["ex5.7.q%d" % i for i in range(11, 18)],
           summary="Practice on proving relations and writing second order derivatives in a required form."),
    topic(
        name="Look Back: Parametric and Second Order", sections=["5.6", "5.7"],
        objective="Explain the two main rules of the module and diagnose the two common errors about second derivatives.",
        summary="Key ideas of parametric and second order derivatives, two misconceptions with counter examples and a checklist.",
        concepts=[
            concept(
                name="Key Ideas on Parametric and Second Derivatives", role="reflect", pages="134 to 140",
                videos=[V713], diagrams=[I_LOOK], misconceptions=["MC11", "MC12"],
                key_terms=["parameter", "second order derivative"],
                blocks=[
                    ("summary", "Key ideas:\n"
                                r"$x = f(t)$, $y = g(t)$ is a parametric form with parameter $t$." "\n"
                                r"$\frac{dy}{dx} = \frac{g'(t)}{f'(t)}$ when $f'(t) \ne 0$. The answer may stay in $t$." "\n"
                                r"$\frac{d^2y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right)$, also written $f''(x)$, $D^2y$, $y''$ or $y_2$." "\n"
                                r"In parametric form, $\frac{d^2y}{dx^2}$ is the $t$ derivative of $\frac{dy}{dx}$ divided by $\frac{dx}{dt}$." "\n"
                                r"In proofs, differentiate twice, clear roots and denominators early, and look for $y$ inside $y_2$."),
                    ("watch_for", r"Misconception: $\frac{d^2y}{dx^2}$ equals $\frac{d^2y/dt^2}{d^2x/dt^2}$. Counter example: $x = t^3$, $y = t^6$ with $t \ne 0$ gives $y = x^2$ and $\frac{d^2y}{dx^2} = 2$, while that quotient is $5t^3$."),
                    ("watch_for", r"Misconception: $\frac{d^2y}{dx^2}$ is the same as $\left(\frac{dy}{dx}\right)^2$. Counter example: for $y = x^3$ they are $6x$ and $9x^4$."),
                    ("checklist", "I can state what a parametric form is and name the parameter.\n"
                                  r"I can derive and use $\frac{dy}{dx} = \frac{g'(t)}{f'(t)}$ with its condition." "\n"
                                  "I can put a relation into parametric form with a suitable identity.\n"
                                  "I can find second order derivatives, also in parametric form.\n"
                                  r"I can prove a relation between $y$ and its first two derivatives."),
                ],
            ),
        ],
    ),
]

# ------------------------------------------------------------------ diagram decisions
PD = "LATEX_ARITHMETIC: the two parametric rules, their derivatives and the quotient are complete in typeset algebra"
SD = "LATEX_ARITHMETIC: differentiating twice is typeset algebra; no figure is needed"
PR = "TEXT_SUFFICIENT: the relation is proved by symbolic differentiation; a figure would add nothing"
DECISIONS = {}
for _qid in ["eg31", "eg32", "eg33"] + ["ex5.6.q%d" % i for i in range(1, 12)]:
    DECISIONS[_qid] = ("none", "none", PD)
for _qid in ["eg35"] + ["ex5.7.q%d" % i for i in (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12)]:
    DECISIONS[_qid] = ("none", "none", SD)
for _qid in ["eg36", "eg37", "eg38"] + ["ex5.7.q%d" % i for i in (11, 13, 14, 15, 16, 17)]:
    DECISIONS[_qid] = ("none", "none", PR)
DECISIONS["eg34"] = ("none", "optional",
                     "SPATIAL_GEOMETRY: a sketch of the curve with one parametric point and its tangent helps; the algebraic solution is complete without it")

MODULE = module(
    mid="M7", title="Parametric Forms and Second Order Derivatives", short="Parametric and Second Order",
    sections="5.6, 5.7", pages="134 to 140",
    summary="Derivatives of functions given through a parameter, the second order derivative with its notations, and relations between a function and its derivatives.",
    objectives=[
        "Recognise a relation in parametric form and identify the parameter.",
        r"Derive and apply $\frac{dy}{dx} = \frac{g'(t)}{f'(t)}$, stating where it holds.",
        "Parametrise a suitable relation and differentiate it through the parameter.",
        "Find second order derivatives of explicit, implicit and parametric functions.",
        "Prove relations that involve a function and its first and second order derivatives.",
    ],
    success=[
        "I can differentiate without eliminating the parameter.",
        "I can say for which values of the parameter my answer holds.",
        "I can find a second order derivative using the product, quotient and chain rules.",
        "I can find a second order derivative in parametric form without dividing second derivatives.",
        r"I can prove a relation between $y$, $y_1$ and $y_2$ with few lines of working.",
    ],
    minutes=330,
    recall=[
        (r"Find $\frac{dy}{dx}$ if $y = x^{x}$ and $x > 0$.", r"$x^{x}(1 + \log x)$", "previous module"),
        (r"Differentiate $\sin^3 t$ with respect to $t$.", r"$3\sin^2 t\cos t$, by the chain rule.", "earlier in this chapter"),
        (r"Express $1 + \cos\theta$ and $1 - \cos\theta$ using the half angle.", r"$2\cos^2\frac{\theta}{2}$ and $2\sin^2\frac{\theta}{2}$", "Class 11"),
    ],
    progression={
        "Hook": ("A moving point whose position is given through time, and the question of how steep its path is.", "Card: A Third Variable Draws the Curve; video C5-V701"),
        "Recall": ("Retrieval of logarithmic differentiation, the chain rule and half angle formulae.", "Recall questions on the first card"),
        "Explore": ("Students estimate a parametric slope from small steps and differentiate a slope function.", "Cards: A Third Variable Draws the Curve; Differentiating the Slope"),
        "Understand": ("Why the answer stays in the parameter and which point a parameter value means.", "Card: Answers Stay in the Parameter; video C5-V704"),
        "Formalise": ("Parametric form, the second order derivative, its notations and higher orders.", "Cards: Parametric Form; The Second Order Derivative"),
        "Derive and Prove": ("The parametric derivative from the chain rule, the parametric second derivative, and proofs of relations.", "Videos C5-V703, C5-V709, C5-V710, C5-V711"),
        "Apply": ("Solved examples on both sections and parametrising curves.", "Examples 31 to 38; card: Choosing a Parameter for a Curve"),
        "Practise": ("Parametric derivatives and second order derivatives of increasing difficulty.", "Exercise 5.6 questions 1 to 11; Exercise 5.7 questions 1 to 17"),
        "Challenge": ("A quotient with a square root, a logarithm of a half angle tangent and a second derivative written in y alone.", "Exercise 5.6 questions 7 and 8; Exercise 5.7 questions 12 and 17"),
        "Reflect": ("Summary of the rules and two misconceptions with counter examples.", "Card: Key Ideas on Parametric and Second Derivatives; video C5-V713"),
    },
    misconceptions=["MC11", "MC12"],
    topics=TOPICS,
    questions=QUESTIONS,
    diagram_decisions=DECISIONS,
)
