# -*- coding: utf-8 -*-
"""M1: Rate of Change of Quantities (6.1 and 6.2, pages 147 to 152)."""
from dsl import module, topic, qtopic, concept, q, video, concept_image, diagram

SOLVED = "Solved examples and problem-solving methods"
RECAP = "Concept recap and misconception correction"
CONCEPT = "Concept explanation"
VISUAL = "Graphical or geometrical visualisation"
PROOF = "Mathematical derivations and proofs"
APPLY = "Applications and mathematical modelling"
NONE = ["none: concept only"]


def solved(vid, title, concept_text, pages, objective, scenes, equations, example, pauses, takeaway, minutes,
           post_check, summary):
    """A question video: category and example list are the same shape for every one."""
    return video(vid=vid, title=title, concept=concept_text, pages=pages, objective=objective, category=SOLVED,
                 scenes=scenes, equations=equations, examples=[example], pauses=pauses, takeaway=takeaway,
                 minutes=minutes, post_check=post_check, summary=summary)


# ------------------------------------------------------------------ concept images
I_WHY = concept_image(
    title="Three things a derivative can tell us",
    description="Three panels: a cone shaped funnel filling with water, a curve with rising and falling parts, and the same kind of curve with a highest and a lowest point marked.",
    spec="White background, 16:9, three equal panels separated by thin grey (#6B7280) vertical lines. Panel 1, heading 'How fast?': a cone shaped funnel drawn in ink (#2B2B2B) with its point at the bottom, filled with a flat light blue (#0072B2) water region up to about the middle height. A short blue arrow pours into the top. A vertical double headed arrow in pink (#CC79A7) from the point of the cone up to the water surface, labelled h. Panel 2, heading 'Rising or falling?': a pair of plain axes without ticks and one smooth curve that goes up, then down, then up. Colour the two rising pieces blue (#0072B2) and tag one of them 'rising'; colour the falling piece orange (#E69F00) and tag it 'falling'. Panel 3, heading 'Highest and lowest?': the same shape of curve in ink, with a green (#009E73) dot on the top of the hump tagged 'peak' and a green dot at the bottom of the dip tagged 'valley'.",
    labels=["How fast?", "h", "Rising or falling?", "rising", "falling", "Highest and lowest?", "peak", "valley"],
    context="The three panels stand for the three uses of the derivative developed in the chapter: rates of change, intervals of increase and decrease, and local largest and smallest values.",
    alt="Three panels showing a filling funnel, a curve with rising and falling parts, and a curve with a peak and a valley.",
    checks=["The funnel has its point at the bottom", "The orange piece of the curve goes downward from left to right",
            "The two green dots sit exactly at the top of the hump and the bottom of the dip"],
    must_not_show=["any tangent line or normal line with an equation", "any numbers"],
)

I_TOOLS = concept_image(
    title="Measures that will be differentiated",
    description="Five shapes in a row, a circle, a rectangle, a cube, a sphere and a cone, each with its lengths marked and its measure formulas written below.",
    spec="White background, 16:9, five equal columns. In ink (#2B2B2B) draw, from left to right: a circle with one radius marked r in blue (#0072B2); a rectangle wider than tall with the bottom side marked l and the right side marked b; a cube in oblique line drawing with one front edge marked a; a sphere drawn as a circle with a dashed equator ellipse and a radius marked r; a cone standing on its circular base with a dashed vertical height marked h and a base radius marked r. Under each shape write its formulas in two lines: circle 'A = πr²' and 'C = 2πr'; rectangle 'A = lb' and 'P = 2(l + b)'; cube 'V = a³' and 'S = 6a²'; sphere 'V = (4/3)πr³' and 'S = 4πr²'; cone 'V = (1/3)πr²h'.",
    labels=["r", "l", "b", "a", "h", "A = πr²", "C = 2πr", "A = lb", "P = 2(l + b)", "V = a³", "S = 6a²",
            "V = (4/3)πr³", "S = 4πr²", "V = (1/3)πr²h"],
    context=r"Standard mensuration formulas: circle area $\pi r^2$ and circumference $2\pi r$; rectangle area $lb$ and perimeter $2(l + b)$; cube volume $a^3$ and surface area $6a^2$; sphere volume $\frac{4}{3}\pi r^3$ and surface area $4\pi r^2$; cone volume $\frac{1}{3}\pi r^2 h$.",
    alt="A circle, rectangle, cube, sphere and cone with their measure formulas.",
    checks=["Each formula sits under its own shape", "The cone height is drawn perpendicular to the base",
            "The letter r appears on the circle, the sphere and the cone"],
)

I_AVERAGE = concept_image(
    title="An average rate is a rise divided by a run",
    description=r"The curve $y = x^2$ near $x = 3$ with a point P at $x = 3$, a second point Q at $x = 3 + h$, the straight line through them, the horizontal run h and the vertical rise.",
    spec="White background, 16:9. Draw x and y axes in ink (#2B2B2B), x from 0 to 5 and y from 0 to 26, not necessarily with equal units. Draw the curve y = x² from x = 0 to x = 5 in blue (#0072B2) and tag it 'y = x²'. Mark point P at (3, 9) and point Q at (4.5, 20.25) as solid dots, labelled P and Q. Draw the straight line through P and Q in orange (#E69F00), extended a little beyond both points. From P draw a dashed grey (#6B7280) horizontal segment to the right as far as x = 4.5, labelled 'h', and from its end a dashed grey vertical segment up to Q, labelled 'change in y'. On the x axis put the tick labels '3' below P and '3 + h' below Q.",
    labels=["x", "y", "y = x²", "P", "Q", "h", "change in y", "3", "3 + h"],
    context=r"The average rate of change from $x = 3$ to $x = 3 + h$ is the change in $y$ divided by $h$. The picture uses $h = 1.5$ only to make the shape clear; $Q = (4.5, 20.25)$ since $4.5^2 = 20.25$.",
    alt="A parabola with a straight line through two of its points, showing the run h and the change in y.",
    checks=["P lies on the curve at x = 3", "Q lies on the curve to the right of P",
            "The dashed segments meet at a right angle"],
    must_not_show=["any numerical value of the rate or slope", "a tangent line at P"],
)

I_POINT = concept_image(
    title="The derivative is a rate at one point",
    description=r"A smooth rising curve $y = f(x)$ with a point at $x = x_0$, a short slope segment through that point, and a note on the units of the rate.",
    spec="White background, 16:9. Draw x and y axes in ink (#2B2B2B) with no numbers. Draw one smooth increasing curve that bends upward in blue (#0072B2), tagged 'y = f(x)'. Mark a point on it with a pink (#CC79A7) dot, drop a dashed grey (#6B7280) line to the x axis and label the foot 'x₀'. Through the dot draw a short straight segment in green (#009E73) that touches the curve there, tagged 'slope here = f′(x₀)'. In the upper left write the line 'units of y per unit of x' in ink.",
    labels=["x", "y", "y = f(x)", "x₀", "slope here = f′(x₀)", "units of y per unit of x"],
    context=r"$f'(x_0)$ is the rate of change of $y$ with respect to $x$ at $x = x_0$. Its units are the units of $y$ divided by the units of $x$. The short segment only shows the steepness of the graph at that point.",
    alt="A rising curve with a short slope segment at one marked point.",
    checks=["The green segment touches the curve at the marked point only", "The dashed line ends at the label x₀"],
    must_not_show=["an equation of the tangent line", "a normal line"],
)

I_CLOCK = concept_image(
    title="One clock drives both quantities",
    description="Four squares side by side for the times 0, 1, 2 and 3 seconds with sides 1, 3, 5 and 7 centimetres.",
    spec="White background, 16:9. Draw four squares in a row, bottoms on one grey (#6B7280) base line, drawn to scale with sides 1, 3, 5 and 7 units. Outline each in ink (#2B2B2B) and fill with a flat light blue (#0072B2) tint. Below each square write its time: 't = 0 s', 't = 1 s', 't = 2 s', 't = 3 s'. Above each square write its side: '1 cm', '3 cm', '5 cm', '7 cm'. Across the top write 'side grows by 2 cm every second' in ink.",
    labels=["t = 0 s", "t = 1 s", "t = 2 s", "t = 3 s", "1 cm", "3 cm", "5 cm", "7 cm",
            "side grows by 2 cm every second"],
    context=r"The side is $x = 1 + 2t$: at $t = 0, 1, 2, 3$ it is $1, 3, 5, 7$. The areas are deliberately not written.",
    alt="Four squares of increasing size at four successive seconds.",
    checks=["The sides are in the ratio 1 to 3 to 5 to 7", "Each square carries its own time and side"],
    must_not_show=["any area value", "any gain in area"],
)

I_CHAIN = concept_image(
    title="The chain of rates",
    description="Three boxes t, x and y joined by arrows that carry the rates, with the two forms of the chain rule written below.",
    spec="White background, 16:9. In the upper two thirds draw three rounded boxes in a row labelled 't', 'x', 'y', outlined in ink (#2B2B2B). Draw a blue (#0072B2) arrow from box t to box x labelled 'dx/dt' and an orange (#E69F00) arrow from box x to box y labelled 'dy/dx'. Draw a long curved green (#009E73) arrow passing above, from box t to box y, labelled 'dy/dt'. In the lower third write two lines centred: 'dy/dt = (dy/dx) × (dx/dt)' and 'dy/dx = (dy/dt) ÷ (dx/dt), if dx/dt ≠ 0'.",
    labels=["t", "x", "y", "dx/dt", "dy/dx", "dy/dt", "dy/dt = (dy/dx) × (dx/dt)",
            "dy/dx = (dy/dt) ÷ (dx/dt), if dx/dt ≠ 0"],
    context=r"Chain rule: $\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}$, hence $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$ when $\frac{dx}{dt} \ne 0$.",
    alt="A diagram of how a change in t passes to x and then to y.",
    checks=["The long arrow goes from t to y", "The condition dx/dt ≠ 0 appears beside the quotient form"],
)

I_ROUTINE = concept_image(
    title="Relate, differentiate, then substitute",
    description="A flow of six boxes giving the order of work for a related rates problem, with a warning that substitution comes after differentiation.",
    spec="White background, 16:9. Draw six rounded boxes in two rows of three, read left to right and then on the second row left to right, joined by grey (#6B7280) arrows. Box texts in order: '1. Name the quantities', '2. Write given and asked rates', '3. Relate the quantities', '4. Differentiate with respect to t', '5. Substitute the instant', '6. Answer with units'. Outline boxes 1 to 3 in blue (#0072B2), box 4 in pink (#CC79A7), box 5 in orange (#E69F00), box 6 in green (#009E73). Under the second row write in vermilion (#D55E00) 'Step 5 never comes before step 4'.",
    labels=["1. Name the quantities", "2. Write given and asked rates", "3. Relate the quantities",
            "4. Differentiate with respect to t", "5. Substitute the instant", "6. Answer with units",
            "Step 5 never comes before step 4"],
    context="A quantity fixed at its value of one instant is a constant, so its derivative is zero. The values of the instant are therefore put in only after differentiating.",
    alt="Six steps for solving a related rates problem in order.",
    checks=["The boxes are numbered 1 to 6 in reading order", "The differentiation box comes before the substitution box"],
)

I_SIGN = concept_image(
    title="The sign of the rate tells the direction",
    description="Two graphs side by side: a rising curve marked with a positive derivative and a falling curve marked with a negative derivative.",
    spec="White background, 16:9, two panels. Each panel has plain x and y axes in ink (#2B2B2B). Left panel: a smooth curve rising from left to right in blue (#0072B2), a grey (#6B7280) arrow along the x axis pointing right, a heading 'dy/dx > 0' and under the graph the line 'y increases as x increases'. Right panel: a smooth curve falling from left to right in vermilion (#D55E00), the same arrow along the x axis, a heading 'dy/dx < 0' and under the graph the line 'y decreases as x increases'.",
    labels=["x", "y", "dy/dx > 0", "y increases as x increases", "dy/dx < 0", "y decreases as x increases"],
    context=r"$\frac{dy}{dx}$ is positive if $y$ increases as $x$ increases and negative if $y$ decreases as $x$ increases.",
    alt="A rising graph with positive derivative and a falling graph with negative derivative.",
    checks=["The left curve goes up from left to right", "The right curve goes down from left to right"],
)

I_SEVERAL = concept_image(
    title="Two sides change, perimeter and area respond",
    description="A rectangle with sides x and y, a thin strip being lost from one side as x decreases and a thin strip being gained on the top as y increases.",
    spec="White background, 16:9. In the left two thirds draw a large rectangle in ink (#2B2B2B) with its bottom side labelled 'x' and its left side labelled 'y'. Inside it along the whole right side shade a thin vertical strip in flat light vermilion (#D55E00) and put a left pointing arrow beside it tagged 'x decreasing'. Above the top side draw a thin horizontal strip in flat light blue (#0072B2), as wide as the part of the rectangle left of the vermilion strip, with an upward arrow tagged 'y increasing'. In the right third write two lines: 'dP/dt = 2(dx/dt + dy/dt)' and 'dA/dt = (dx/dt)y + x(dy/dt)'.",
    labels=["x", "y", "x decreasing", "y increasing", "dP/dt = 2(dx/dt + dy/dt)", "dA/dt = (dx/dt)y + x(dy/dt)"],
    context=r"$P = 2(x + y)$ and $A = xy$. Differentiating with respect to $t$ gives the two formulas. A decreasing side enters with a negative rate.",
    alt="A rectangle losing a strip at the side and gaining a strip at the top, with the two rate formulas.",
    checks=["The vermilion strip is inside the original rectangle", "The blue strip is outside it, above the top side"],
)

I_SPHERE = concept_image(
    title="The same gas makes a thinner layer on a bigger sphere",
    description=r"A small sphere of radius $5$ cm and a large sphere of radius $10$ cm, each with a new outer layer; the layer on the large sphere is much thinner.",
    spec="White background, 16:9. Draw two spheres side by side, each as a circle with a dashed equator ellipse and a flat light blue (#0072B2) tint so that it reads as a solid ball. The left circle has radius 5 units and the right circle radius 10 units, drawn to the same scale, with a radius segment labelled 'r = 5 cm' and 'r = 10 cm'. Around the left ball draw an outer ring in flat orange (#E69F00) of thickness 1 unit, tagged 'thicker new layer'. Around the right ball draw an orange ring of thickness 0.25 unit, tagged 'thinner new layer'. Across the bottom write 'same gas added in each short time' and under it 'dV/dt = 4πr² (dr/dt)'.",
    labels=["r = 5 cm", "r = 10 cm", "thicker new layer", "thinner new layer", "same gas added in each short time",
            "dV/dt = 4πr² (dr/dt)"],
    context=r"For equal $\frac{dV}{dt}$, $\frac{dr}{dt} = \frac{dV/dt}{4\pi r^2}$. Doubling $r$ from $5$ to $10$ divides $\frac{dr}{dt}$ by $4$, so the ring thicknesses are in the ratio $4$ to $1$ (exaggerated in scale, correct in ratio).",
    alt="Two balls of radius 5 and 10 with new outer layers of unequal thickness.",
    checks=["The large radius is twice the small radius", "The left ring is four times as thick as the right ring"],
)

I_LINK = concept_image(
    title="The shape supplies the missing equation",
    description="Left, a straight rod leaning on a wall, forming a right triangle. Right, a cone shaped vessel holding water whose radius is one third of its depth.",
    spec="White background, 16:9, two panels separated by a thin grey (#6B7280) line. Left panel, heading 'Fixed length': a vertical wall and a horizontal floor in ink (#2B2B2B) meeting at a right angle square; a straight rod in pink (#CC79A7) from a point on the floor to a point on the wall, labelled 'L'. Label the floor distance 'x' and the wall height 'y'. A blue (#0072B2) arrow at the foot pointing away from the wall tagged 'x increasing', and an orange (#E69F00) arrow at the top pointing down tagged 'y decreasing'. Under the panel write 'x² + y² = L²'. Right panel, heading 'Fixed shape': a cone shaped vessel with its point at the bottom, water filling its lower part in flat light blue; a dashed vertical line from the point to the water surface labelled 'h' and a horizontal radius of the water surface labelled 'r'. The water radius must be one third of the water depth. Under the panel write 'r = h/3'.",
    labels=["Fixed length", "x", "y", "L", "x increasing", "y decreasing", "x² + y² = L²", "Fixed shape", "h", "r",
            "r = h/3"],
    context=r"Pythagoras theorem gives $x^2 + y^2 = L^2$ for the rod. Similar triangles keep $\frac{r}{h}$ constant in a cone; here the ratio is $\frac{1}{3}$.",
    alt="A leaning rod forming a right triangle and a cone of water with radius proportional to depth.",
    checks=["The wall and floor are at right angles", "In the cone the water radius is one third of the water depth"],
)

I_CURVE = concept_image(
    title="A moving point has two linked speeds",
    description=r"A curve $y = f(x)$ with a point P on it, a horizontal arrow for the rate of x and a vertical arrow for the rate of y.",
    spec="White background, 16:9. Draw plain x and y axes in ink (#2B2B2B). Draw a smooth upward bending curve in blue (#0072B2), tagged 'y = f(x)'. Mark a point on its rising part with a pink (#CC79A7) dot labelled 'P(x, y)'. From P draw a horizontal arrow to the right in orange (#E69F00) labelled 'dx/dt', and a longer vertical arrow upward in green (#009E73) labelled 'dy/dt'. Along the bottom write 'dy/dt = f′(x) × dx/dt'.",
    labels=["x", "y", "y = f(x)", "P(x, y)", "dx/dt", "dy/dt", "dy/dt = f′(x) × dx/dt"],
    context=r"Both coordinates of a point on $y = f(x)$ depend on $t$, and the chain rule gives $\frac{dy}{dt} = f'(x)\frac{dx}{dt}$. At a steep part of the curve the vertical arrow is longer than the horizontal one.",
    alt="A point on a curve with separate arrows for the horizontal and vertical rates.",
    checks=["P lies on the curve", "The vertical arrow is longer than the horizontal arrow because the curve is steep there"],
)

I_NEXT = concept_image(
    title="Two ways to look at the next unit",
    description=r"A rising total cost curve with the extra cost between $x$ and $x + 1$ units marked as a vertical gap, and a very short slope segment at $x$.",
    spec="White background, 16:9. Draw axes in ink (#2B2B2B); label the horizontal axis 'units' and the vertical axis 'total cost'. Draw a smooth upward bending curve in blue (#0072B2) tagged 'C(x)'. Mark two points on it above ticks labelled 'x' and 'x + 1', drawn far apart on the page for clarity. From the left point draw a dashed grey (#6B7280) horizontal line to the position above 'x + 1', and there a pink (#CC79A7) vertical bracket from that line up to the curve, tagged 'extra cost: C(x + 1) − C(x)'. At the left point draw a very short green (#009E73) straight segment that touches the curve, no longer than one fifth of the distance between the ticks, tagged 'slope at x: C′(x)'.",
    labels=["units", "total cost", "C(x)", "x", "x + 1", "extra cost: C(x + 1) − C(x)", "slope at x: C′(x)"],
    context=r"The actual extra cost of one more unit is $C(x+1) - C(x)$. The derivative $C'(x)$ is the slope of the curve at $x$. How close the two numbers are is left for the student to find.",
    alt="A cost curve showing the extra cost of the next unit and the slope of the curve at the present level.",
    checks=["The vertical bracket runs from the height of the left point to the curve above x + 1",
            "The green segment is short and does not reach the position above x + 1"],
    must_not_show=["any rupee values", "a slope line extended as far as x + 1"],
)

I_MARGINAL = concept_image(
    title="Marginal quantities are derivatives",
    description="Two parallel rows: total cost differentiated gives marginal cost, and total revenue differentiated gives marginal revenue.",
    spec="White background, 16:9, two horizontal rows. Top row: a rounded box 'Total cost C(x)' in blue (#0072B2), a grey (#6B7280) arrow tagged 'differentiate', then a box 'MC = dC/dx'. Bottom row: a box 'Total revenue R(x)' in orange (#E69F00), the same kind of arrow tagged 'differentiate', then a box 'MR = dR/dx'. Below the rows write 'x = number of units' on the left and 'unit: rupees per unit' on the right.",
    labels=["Total cost C(x)", "Total revenue R(x)", "differentiate", "MC = dC/dx", "MR = dR/dx",
            "x = number of units", "unit: rupees per unit"],
    context=r"Marginal cost is $\frac{dC}{dx}$ and marginal revenue is $\frac{dR}{dx}$; both are measured in rupees per unit when $C$ and $R$ are in rupees.",
    alt="Total cost gives marginal cost and total revenue gives marginal revenue by differentiation.",
    checks=["Cost pairs with MC and revenue pairs with MR", "The word differentiate appears on both arrows"],
)

I_KEY = concept_image(
    title="Rates of change at a glance",
    description="A concept map with the derivative as a rate at the centre and four branches: with respect to a variable, linked time rates, sign, and marginal quantities.",
    spec="White background, 16:9. Centre: a rounded box in ink (#2B2B2B) reading 'derivative = rate of change'. Four boxes around it, each joined to the centre by a grey (#6B7280) line. Top left, blue (#0072B2): 'dy/dx: units of y per unit of x'. Top right, orange (#E69F00): 'dy/dt = (dy/dx)(dx/dt)'. Bottom left, vermilion (#D55E00): 'positive: increasing, negative: decreasing'. Bottom right, green (#009E73): 'MC = dC/dx, MR = dR/dx'.",
    labels=["derivative = rate of change", "dy/dx: units of y per unit of x", "dy/dt = (dy/dx)(dx/dt)",
            "positive: increasing, negative: decreasing", "MC = dC/dx, MR = dR/dx"],
    context=r"The four ideas of the module: the rate $\frac{dy}{dx}$, the chain rule for time rates, the sign of a rate, and marginal cost and revenue.",
    alt="A concept map of the four main ideas about rates of change.",
    checks=["There are exactly four branches", "Every branch joins the centre"],
)

# ------------------------------------------------------------------ card videos
V101 = video(
    vid="C6-V101", title="A Key to the Course of Nature",
    concept="Chapter motivation: the derivative as a measure of how quantities change", pages="147",
    objective="Describe the kinds of question that the derivative will answer in this chapter.",
    category="Chapter introduction and mathematical motivation",
    scenes=[
        ("0:00-0:55", "Water runs into a funnel shaped like a cone, at a perfectly steady rate. Watch the water level. Before you see it, decide whether the level climbs at a steady speed.",
         "A cone shaped funnel with its point at the bottom; a steady stream of water enters; a ruler beside it."),
        ("0:55-1:50", "It does not. The level climbs fast near the narrow bottom and slowly near the wide top. The inflow is steady, yet the height has its own rate. Two quantities are linked, and so are their rates.",
         "Water levels marked at equal time gaps; the marks crowd together towards the top of the funnel."),
        ("1:50-2:55", "You already know one rate. Distance changes with time, and the derivative d s by d t measures how fast. The same idea works whenever one quantity depends on another: an area on a radius, a volume on an edge, a cost on the number of units made.",
         r"$s$ against $t$ with $\frac{ds}{dt}$; three small pairs: radius and area, edge and volume, units and cost."),
        ("2:55-3:50", "The derivative does more. Whether it is positive or negative tells us whether a function rises or falls. And the points where a graph turns help us find where a function is, locally, largest or smallest.",
         "A smooth curve: rising parts and falling parts coloured differently, then one peak and one valley marked."),
        ("3:50-4:30", "Here is the route. First rates of change. Then increasing and decreasing functions. Then maxima and minima. Along the way we solve real problems where something must be as large or as small as possible.",
         "A road map of four stations: rates of change, increasing and decreasing, maxima and minima, applied problems."),
    ],
    equations=[r"$\frac{ds}{dt}$", r"$y = f(x)$ with $\frac{dy}{dx}$"],
    examples=NONE,
    pauses=[
        ("0:45", "Water enters a cone shaped funnel at a steady rate. Will the level rise at a steady speed? Say why.",
         "No. The funnel gets wider, so equal volumes of water raise the level by less and less."),
        ("2:40", r"A quantity $Q$ depends on time $t$. Which expression measures how fast $Q$ is changing at an instant?",
         r"$\frac{dQ}{dt}$"),
    ],
    takeaway="The derivative measures how fast one quantity changes with another, and that single idea opens many kinds of problem.",
    minutes=4.5,
    post_check=[
        (r"A body moves so that $s = 5t^2$ metres after $t$ seconds. Find $\frac{ds}{dt}$ at $t = 2$.", r"$20$ metres per second"),
        (r"$V$ is the volume of water in a tank in litres and $t$ is the time in minutes. In what units is $\frac{dV}{dt}$ measured?",
         "Litres per minute."),
    ],
    summary="Opens with a funnel filling at a steady rate while its level rises unevenly, recalls the rate of change of distance, and previews rates of change, increasing and decreasing functions, and maxima and minima.",
)

V102 = video(
    vid="C6-V102", title="Warm Up: Differentiate and Measure",
    concept="Revision of derivative rules, implicit differentiation and measure formulas", pages="147",
    objective="Recall the chain rule, the product rule, implicit differentiation and the measure formulas of common shapes.",
    category=RECAP,
    scenes=[
        ("0:00-0:25", "Start with the chain rule. Take the bracket two x plus five, cubed. Pause and differentiate it with respect to x.",
         r"$\frac{d}{dx}(2x + 5)^3$ followed by an empty box."),
        ("0:25-0:55", "The outer power gives three times the bracket squared, and the inner bracket gives a factor of two.",
         r"$\frac{d}{dx}(2x + 5)^3 = 6(2x + 5)^2$ written in two coloured steps."),
        ("0:55-1:40", "Now a product. x squared times sine x: differentiate one factor at a time and add.",
         r"$\frac{d}{dx}(x^2 \sin x) = 2x \sin x + x^2 \cos x$"),
        ("1:40-2:10", "When x and y are tied by an equation, differentiate both sides and remember that y depends on x. Take x squared plus y squared equals thirty six. Pause and find d y by d x.",
         r"$x^2 + y^2 = 36$ with an empty box for $\frac{dy}{dx}$."),
        ("2:10-2:40", "Both sides give two x plus two y times d y by d x equals nought, so d y by d x is minus x over y.",
         r"$2x + 2y\frac{dy}{dx} = 0$, then $\frac{dy}{dx} = -\frac{x}{y}$."),
        ("2:40-3:30", "Last, the measures. Circle, rectangle, cube, sphere and cone. Say each formula before it appears, because every one of them is about to be differentiated.",
         "Five shapes appear one at a time, each followed by its area, perimeter, surface area or volume formula."),
    ],
    equations=[r"$\frac{d}{dx}(2x + 5)^3 = 6(2x + 5)^2$", r"$(uv)' = u'v + uv'$",
               r"$2x + 2y\frac{dy}{dx} = 0$"],
    examples=NONE,
    pauses=[
        ("0:25", r"Differentiate $(2x + 5)^3$ with respect to $x$.", r"$6(2x + 5)^2$"),
        ("2:10", r"For $x^2 + y^2 = 36$, find $\frac{dy}{dx}$.", r"$-\frac{x}{y}$, for $y \ne 0$."),
    ],
    takeaway="The chain rule, the product rule, implicit differentiation and the measure formulas are the working tools for rates of change.",
    minutes=3.5,
    post_check=[
        (r"Differentiate $(4x - 1)^2$ with respect to $x$.", r"$8(4x - 1)$"),
        (r"What is the total surface area of a cube of edge $5$ cm?", r"$150$ square cm"),
    ],
    summary="A short warm up on the chain rule, the product rule, implicit differentiation and the measure formulas for a circle, rectangle, cube, sphere and cone.",
)

V103 = video(
    vid="C6-V103", title="Zooming In on a Growing Circle",
    concept="Average rates of change over shrinking intervals", pages="147",
    objective="Estimate a rate of change at one value from average rates over smaller and smaller intervals.",
    category=VISUAL,
    scenes=[
        ("0:00-0:45", "A circle grows. Its area is pi r squared. We want to know how fast the area responds to the radius at the moment the radius is two centimetres.",
         r"A circle of radius $2$ that swells slightly; $A = \pi r^2$."),
        ("0:45-1:30", "Start with an honest average. Divide the change in area by the change in radius. Take the radius from two to three. Pause and compute it.",
         r"$\frac{A(3) - A(2)}{3 - 2}$ with a ring shaded between the two circles."),
        ("1:30-2:30", "Nine pi minus four pi gives five pi. Now shrink the step. From two to two point one, the average is four point one pi. From two to two point zero one, it is four point zero one pi. Pause: where are these heading?",
         r"A table: step $1$ gives $5\pi$; step $0.1$ gives $4.1\pi$; step $0.01$ gives $4.01\pi$; the ring becomes thinner each time."),
        ("2:30-3:30", "Algebra settles it. With a step h, the average rate is pi times four plus h. As h shrinks to zero it becomes four pi. That limit is the derivative two pi r at r equal to two.",
         r"$\frac{\pi(2 + h)^2 - 4\pi}{h} = \pi(4 + h) \to 4\pi$; then $\frac{dA}{dr} = 2\pi r$."),
        ("3:30-4:00", "The units are square centimetres of area per centimetre of radius. Notice that time never appeared.",
         r"$4\pi$ square cm per cm of radius."),
    ],
    equations=[r"Average rate $= \frac{f(x + h) - f(x)}{h}$", r"$\lim_{h \to 0} \frac{\pi(2 + h)^2 - 4\pi}{h} = 4\pi$"],
    examples=NONE,
    pauses=[
        ("1:15", r"Find the average rate of change of $A = \pi r^2$ as $r$ goes from $2$ to $3$.", r"$5\pi$ square cm per cm."),
        ("2:20", r"The average rates for steps $1$, $0.1$ and $0.01$ are $5\pi$, $4.1\pi$ and $4.01\pi$. What number are they approaching?",
         r"$4\pi$"),
    ],
    takeaway="The rate of change at one value is the limit of average rates over shrinking intervals, and that limit is the derivative.",
    minutes=4,
    post_check=[
        (r"Find the average rate of change of $y = x^2$ as $x$ goes from $4$ to $4.5$.", r"$8.5$"),
        (r"For $y = x^2$ the average rate from $7$ to $7 + h$ is $14 + h$. What is the rate of change at $x = 7$?", r"$14$"),
    ],
    summary="Computes average rates of change of the area of a circle over shrinking changes in radius and shows that they close in on the value of the derivative.",
)

V104 = video(
    vid="C6-V104", title="What a Derivative Measures",
    concept="The derivative as a rate of change and its value at a point", pages="147",
    objective="State what a derivative and its value at a point measure, with correct units.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "A body moves with s equal to four t plus t squared metres. The derivative d s by d t is four plus two t: the rate at which distance changes with time. At t equals three it is ten metres per second.",
         r"$s = 4t + t^2$, $\frac{ds}{dt} = 4 + 2t$, value at $t = 3$ is $10$ m/s."),
        ("0:50-1:50", "Nothing here is special to distance and time. If y depends on x by a rule y equals f of x, then d y by d x is the rate of change of y with respect to x. Its value at x nought is the rate at that particular value.",
         r"$y = f(x)$; $\frac{dy}{dx} = f'(x)$; $\left.\frac{dy}{dx}\right]_{x = x_0} = f'(x_0)$."),
        ("1:50-2:15", "Try it on a sphere. Its surface area is four pi r squared. Pause, find the rate of change of S with respect to r, and its value at r equals three.",
         r"$S = 4\pi r^2$ beside a ball of radius $r$; an empty box for the rate at $r = 3$."),
        ("2:15-2:55", "The derivative is eight pi r, which is twenty four pi at r equals three. Read the units from the fraction: square centimetres of surface for each centimetre of radius.",
         r"$\frac{dS}{dr} = 8\pi r$, equal to $24\pi$ at $r = 3$, tagged square cm per cm."),
        ("2:55-3:30", "Now one without a picture. P equals q cubed plus one. Pause and find its rate of change with respect to q at q equals two.",
         "$P = q^3 + 1$ with an empty box for the rate at $q = 2$."),
        ("3:30-4:00", "Three q squared at two is twelve: twelve units of P for each unit of q.",
         r"$\frac{dP}{dq} = 3q^2 = 12$ at $q = 2$."),
    ],
    equations=[r"$\frac{dy}{dx} = f'(x)$", r"$\left.\frac{dy}{dx}\right]_{x = x_0} = f'(x_0)$"],
    examples=NONE,
    pauses=[
        ("2:15", r"For $S = 4\pi r^2$, find the rate of change of $S$ with respect to $r$ at $r = 3$ cm.", r"$24\pi$ square cm per cm."),
        ("3:30", r"For $P = q^3 + 1$, find the rate of change of $P$ with respect to $q$ at $q = 2$.", r"$12$"),
    ],
    takeaway=r"$\frac{dy}{dx}$ is the rate of change of $y$ with respect to $x$, measured in units of $y$ per unit of $x$.",
    minutes=4,
    post_check=[
        (r"For $A = \pi r^2$ with $r$ in cm, find $\frac{dA}{dr}$ at $r = 7$.", r"$14\pi$ square cm per cm"),
        (r"The cost of a pipe is $y$ rupees for a length of $x$ metres. What are the units of $\frac{dy}{dx}$?", "Rupees per metre."),
    ],
    summary="Moves from the rate of change of distance to the general rate of change of y with respect to x, reads its value at a point and fixes its units on a sphere and a polynomial.",
)

V105 = video(
    vid="C6-V105", title="Same Clock, Different Speeds",
    concept="Two linked quantities changing with time at different rates", pages="147 to 148",
    objective="Explain why linked quantities can change at very different rates with respect to time.",
    category=VISUAL,
    scenes=[
        ("0:00-0:40", "A cube swells. Its edge is two plus three t centimetres after t seconds, so the edge gains three centimetres every second. Will the volume also gain the same amount every second? Decide.",
         "A cube that grows in steps; $x = 2 + 3t$."),
        ("0:40-1:45", "Look at the numbers. At t equals nought, one and two the edge is two, five and eight. The volume is eight, one hundred and twenty five, and five hundred and twelve. The edge gains three each time; the volume gains one hundred and seventeen, then three hundred and eighty seven.",
         "A table of $t$, $x$, $V = x^3$: $(0, 2, 8)$, $(1, 5, 125)$, $(2, 8, 512)$ with the gains marked."),
        ("1:45-2:20", "So at one instant what is the rate of the volume? Write V directly in terms of t. Pause, differentiate, and put t equal to one.",
         "$V = (2 + 3t)^3$ with an empty box for the rate at $t = 1$."),
        ("2:20-3:00", "The chain rule gives nine times the bracket squared, which is two hundred and twenty five at t equals one.",
         r"$\frac{dV}{dt} = 9(2 + 3t)^2$, equal to $225$ at $t = 1$."),
        ("3:00-4:00", "Three rates live at that instant. The edge changes at three centimetres per second. The volume changes with the edge at three times five squared, seventy five. And the volume changes with time at two hundred and twenty five. Look for the connection.",
         r"$\frac{dx}{dt} = 3$, $\frac{dV}{dx} = 3x^2 = 75$, $\frac{dV}{dt} = 225$."),
    ],
    equations=[r"$x = 2 + 3t$, $V = x^3$", r"$\frac{dV}{dt} = 9(2 + 3t)^2$"],
    examples=NONE,
    pauses=[
        ("0:40", "The edge of a cube grows by the same amount every second. Does its volume grow by the same amount every second?",
         "No. The volume gains more in each new second."),
        ("2:20", r"With $V = (2 + 3t)^3$, find $\frac{dV}{dt}$ at $t = 1$.", r"$225$ cubic cm per second."),
    ],
    takeaway="Quantities linked by a formula share one clock but usually have different rates, and the rates are connected.",
    minutes=4,
    post_check=[
        (r"The side of a square is $x = 3t$ cm. Find the rate of change of its area with respect to $t$ at $t = 2$.", r"$36$ square cm per second"),
        (r"The radius of a circle grows steadily at $5$ cm per second. Does its circumference also grow at a steady rate? Give the rate.",
         r"Yes, at $10\pi$ cm per second."),
    ],
    summary="Follows a growing cube second by second, finds the rate of its volume at one instant and places the three related rates side by side.",
)

V106 = video(
    vid="C6-V106", title="The Chain Rule for Linked Rates",
    concept="Relating the rate of change of y with respect to x to time rates", pages="147 to 148",
    objective=r"Derive $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$ and state when it holds.",
    category=PROOF,
    scenes=[
        ("0:00-0:50", "Let x and y both depend on a third variable t, and suppose y can also be seen as a function of x. A change in t moves x, and the change in x moves y.",
         r"$x = f(t)$, $y = g(t)$ and a chain of arrows $t \to x \to y$."),
        ("0:50-1:20", "The change reaches y through x. Pause and write d y by d t using the two links of the chain.",
         r"The chain $t \to x \to y$ with an empty equation for $\frac{dy}{dt}$."),
        ("1:20-1:50", "The chain rule says that d y by d t is d y by d x times d x by d t.",
         r"$\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}$"),
        ("1:50-2:30", "If d x by d t is not zero, we may divide by it. The rate of y with respect to x is the rate of y in time divided by the rate of x in time. If d x by d t is zero, the division has no meaning.",
         r"$\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$, boxed with $\frac{dx}{dt} \ne 0$."),
        ("2:30-3:00", "Test it. Take x equal to three t plus one and y equal to t squared. Pause and find d y by d x at t equals two.",
         r"$x = 3t + 1$, $y = t^2$ and an empty box for $\frac{dy}{dx}$ at $t = 2$."),
        ("3:00-3:45", "The time rates are three and four, so d y by d x is four thirds.",
         r"$\frac{dx}{dt} = 3$, $\frac{dy}{dt} = 2t = 4$, $\frac{dy}{dx} = \frac{4}{3}$."),
        ("3:45-4:15", "Read the result both ways: divide two time rates to compare x and y, or multiply to carry a rate from x to y.",
         r"$\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$ and $\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}$ side by side."),
    ],
    equations=[r"$\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}$", r"$\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$, $\frac{dx}{dt} \ne 0$"],
    examples=NONE,
    pauses=[
        ("1:20", r"$y$ depends on $t$ through $x$. Write $\frac{dy}{dt}$ in terms of $\frac{dy}{dx}$ and $\frac{dx}{dt}$.",
         r"$\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}$"),
        ("3:00", r"For $x = 3t + 1$ and $y = t^2$, find $\frac{dy}{dx}$ at $t = 2$.", r"$\frac{4}{3}$"),
    ],
    takeaway=r"By the chain rule $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$, provided $\frac{dx}{dt} \ne 0$.",
    minutes=4.25,
    post_check=[
        (r"At an instant $\frac{dy}{dt} = 15$ and $\frac{dx}{dt} = 5$. Find $\frac{dy}{dx}$ there.", r"$3$"),
        (r"At an instant $\frac{dy}{dx} = 4$ and $\frac{dx}{dt} = -2$. Find $\frac{dy}{dt}$.", r"$-8$"),
    ],
    summary="Derives the relation between rates from the chain rule, states the condition on the rate of x and tests it on a pair of functions of t.",
)

V107 = video(
    vid="C6-V107", title="Relate, Differentiate, Then Substitute",
    concept="A routine for related rates problems, including a hidden first rate", pages="148 to 149",
    objective="Solve a related rates problem in which a needed rate has to be found first.",
    category=APPLY,
    scenes=[
        ("0:00-0:40", "The circumference of a circular ring grows at four pi centimetres per second. How fast is the area inside it growing when the radius is five centimetres?",
         r"A ring that widens; given $\frac{dC}{dt} = 4\pi$, wanted $\frac{dA}{dt}$ at $r = 5$."),
        ("0:40-1:10", "Name the quantities and relate them. Circumference and area both depend on the radius. The radius rate is not given, so we find it first from the circumference. Pause and do that.",
         r"$C = 2\pi r$, $A = \pi r^2$, $\frac{dC}{dt} = 4\pi$ and an empty box for $\frac{dr}{dt}$."),
        ("1:10-1:40", "Differentiating the circumference gives two pi times d r by d t, so the radius grows at two centimetres per second.",
         r"$\frac{dC}{dt} = 2\pi\frac{dr}{dt}$, so $\frac{dr}{dt} = 2$."),
        ("1:40-2:10", "Now differentiate the area with respect to time, keeping r as a variable. Only after that put in the instant, r equals five. Pause and finish.",
         r"$A = \pi r^2$ with an empty box for $\frac{dA}{dt}$ at $r = 5$."),
        ("2:10-3:00", "The rate of the area is two pi r times d r by d t, which gives twenty pi square centimetres per second.",
         r"$\frac{dA}{dt} = 2\pi r\frac{dr}{dt} = 2\pi(5)(2) = 20\pi$"),
        ("3:00-4:00", "Why substitute last? If you put r equals five into the area first, you get twenty five pi, a fixed number. Its derivative is nought, although the area is plainly growing.",
         r"The wrong route $A = 25\pi$, $\frac{dA}{dt} = 0$ crossed out beside the correct line."),
    ],
    equations=[r"$C = 2\pi r$, $A = \pi r^2$", r"$\frac{dA}{dt} = 2\pi r\frac{dr}{dt}$"],
    examples=NONE,
    pauses=[
        ("1:10", r"$\frac{dC}{dt} = 4\pi$ cm per second and $C = 2\pi r$. Find $\frac{dr}{dt}$.", r"$2$ cm per second."),
        ("2:10", r"Differentiate $A = \pi r^2$ with respect to $t$ and find $\frac{dA}{dt}$ when $r = 5$.", r"$20\pi$ square cm per second."),
    ],
    takeaway="Relate the quantities, differentiate with respect to time, and only then put in the values of the instant.",
    minutes=4,
    post_check=[
        (r"The side of a square increases at $3$ cm per second. How fast is its perimeter increasing?", r"$12$ cm per second"),
        (r"The radius of a circle increases at $2$ cm per second. How fast is its area increasing when the radius is $4$ cm?", r"$16\pi$ square cm per second"),
    ],
    summary="Works through a ring whose circumference grows at a known rate, first finding the rate of the radius, then the rate of the area, and shows why substitution must come last.",
)

V108 = video(
    vid="C6-V108", title="Reading the Sign of a Rate",
    concept="Positive and negative rates of change", pages="149",
    objective="Interpret the sign of a derivative and attach the correct sign to a stated rate.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:40", "A tank is draining. After t minutes it holds V equals thirty minus t, squared, litres, for t from nought to thirty. Before any calculus, decide the sign of d V by d t.",
         r"A draining tank; $V = (30 - t)^2$, $0 \le t \le 30$."),
        ("0:40-1:20", "Water is leaving, so V falls as t rises, and the rate is negative. Differentiate to confirm. Pause and find the rate at ten minutes.",
         r"$\frac{dV}{dt} < 0$ and an empty box for its value at $t = 10$."),
        ("1:20-1:55", "The derivative is minus two times thirty minus t. At ten minutes it is minus forty litres per minute.",
         r"$\frac{dV}{dt} = -2(30 - t)$, equal to $-40$ at $t = 10$."),
        ("1:55-2:55", "The general rule: d y by d x is positive if y increases as x increases, and negative if y decreases as x increases.",
         "Two small graphs, one rising marked positive, one falling marked negative."),
        ("2:55-3:30", "So translate words with care. A length decreasing at two centimetres per second means d x by d t equals minus two. When you answer in words, the word decreasing carries the sign.",
         r"Decreasing at $2$ cm per second $\Leftrightarrow \frac{dx}{dt} = -2$."),
    ],
    equations=[r"$\frac{dV}{dt} = -2(30 - t)$", r"Sign of $\frac{dy}{dx}$ and the direction of change"],
    examples=NONE,
    pauses=[
        ("0:40", r"Water is draining from a tank. Is $\frac{dV}{dt}$ positive or negative?", "Negative, because the volume falls as time passes."),
        ("1:20", r"For $V = (30 - t)^2$, find $\frac{dV}{dt}$ at $t = 10$.", r"$-40$ litres per minute."),
    ],
    takeaway=r"A positive derivative means $y$ increases as $x$ increases; a negative derivative means $y$ decreases.",
    minutes=3.5,
    post_check=[
        (r"At a point $\frac{dy}{dx} = -3$. Is $y$ increasing or decreasing there as $x$ increases?", "Decreasing."),
        (r"A radius is decreasing at $6$ cm per second. Write $\frac{dr}{dt}$ with its sign.", r"$\frac{dr}{dt} = -6$ cm per second"),
    ],
    summary="Uses a draining tank to read the sign of a rate, states the sign rule and shows how to turn the words increasing and decreasing into signed derivatives.",
)

V109 = video(
    vid="C6-V109", title="Perimeter and Area at the Same Time",
    concept="Rates of the perimeter and area of a rectangle whose sides both change", pages="149",
    objective="Combine two side rates, with their signs, to find the rates of perimeter and area.",
    category=APPLY,
    scenes=[
        ("0:00-0:30", "A rectangle is nine centimetres by four. The length is shrinking at two centimetres per minute while the width grows at three. Pause and write both rates with their signs.",
         "A $9$ by $4$ rectangle with the notes: length shrinking at $2$, width growing at $3$."),
        ("0:30-1:45", "The length rate is minus two and the width rate is plus three. The perimeter is twice x plus y. Differentiate: the side rates are added, then doubled. Two times minus two plus three is two centimetres per minute.",
         r"$\frac{dx}{dt} = -2$, $\frac{dy}{dt} = 3$; $\frac{dP}{dt} = 2\left(\frac{dx}{dt} + \frac{dy}{dt}\right) = 2$."),
        ("1:45-2:30", "The area is x times y, a product of two changing quantities, so the product rule applies. Each rate is weighted by the other side. Pause and evaluate.",
         r"$\frac{dA}{dt} = \frac{dx}{dt}y + x\frac{dy}{dt}$ with an empty box for the value."),
        ("2:30-3:10", "Minus two times four plus nine times three is nineteen square centimetres per minute.",
         r"$\frac{dA}{dt} = (-2)(4) + 9(3) = 19$"),
        ("3:10-4:00", "Look at the picture. A strip of area is lost at the side, another is gained at the top. The product rule is the balance sheet of those two strips.",
         "The rectangle with the lost side strip and the gained top strip labelled with the two terms."),
    ],
    equations=[r"$\frac{dP}{dt} = 2\left(\frac{dx}{dt} + \frac{dy}{dt}\right)$", r"$\frac{dA}{dt} = \frac{dx}{dt}y + x\frac{dy}{dt}$"],
    examples=NONE,
    pauses=[
        ("0:30", r"The length $x$ shrinks at $2$ cm per minute and the width $y$ grows at $3$ cm per minute. Write $\frac{dx}{dt}$ and $\frac{dy}{dt}$.",
         r"$\frac{dx}{dt} = -2$, $\frac{dy}{dt} = 3$"),
        ("2:30", r"With $x = 9$ and $y = 4$, find $\frac{dA}{dt}$.", r"$19$ square cm per minute."),
    ],
    takeaway="Put every rate in with its sign; sums add the rates and products use the product rule.",
    minutes=4,
    post_check=[
        (r"The sides of a rectangle satisfy $\frac{dx}{dt} = -4$ and $\frac{dy}{dt} = 1$ in cm per second. Find the rate of change of the perimeter.", r"$-6$ cm per second"),
        (r"A rectangle has $x = 5$ cm, $y = 2$ cm, $\frac{dx}{dt} = 1$ and $\frac{dy}{dt} = 2$ in cm per second. Find $\frac{dA}{dt}$.", r"$12$ square cm per second"),
    ],
    summary="Finds the rates of the perimeter and the area of a rectangle with one side shrinking and one growing, and links the product rule to the strips of area lost and gained.",
)

V110 = video(
    vid="C6-V110", title="How Fast Does a Balloon Swell?",
    concept="Linking the rates of the volume and the radius of a sphere", pages="150 to 151",
    objective="Find the rate of the radius of a sphere from the rate of its volume, at different sizes.",
    category=APPLY,
    scenes=[
        ("0:00-0:50", "Gas enters a spherical balloon at one hundred pi cubic centimetres per second. The inflow never changes. How fast does the radius grow when it is five centimetres?",
         r"A balloon with $\frac{dV}{dt} = 100\pi$; $V = \frac{4}{3}\pi r^3$."),
        ("0:50-1:20", "Differentiate the volume with respect to time. The chain rule gives four pi r squared times d r by d t. Notice that four pi r squared is the surface area. Pause and solve at r equals five.",
         r"$\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}$ with $\frac{dV}{dt} = 100\pi$ and $r = 5$."),
        ("1:20-1:50", "At radius five the surface area is one hundred pi, so the radius grows at one centimetre per second.",
         r"$100\pi = 100\pi\frac{dr}{dt}$, so $\frac{dr}{dt} = 1$."),
        ("1:50-2:10", "Now the balloon is twice as wide, with the same inflow. Will the radius grow faster or slower, and at what rate? Pause.",
         r"The balloon at $r = 10$ with an empty box for $\frac{dr}{dt}$."),
        ("2:10-3:00", "Slower. The surface area is now four hundred pi, so the radius grows at a quarter of a centimetre per second.",
         r"$100\pi = 400\pi\frac{dr}{dt}$, so $\frac{dr}{dt} = \frac{1}{4}$."),
        ("3:00-4:00", "The new gas is spread over a larger surface, so the new layer is thinner. And if the radius depends on some other variable, the same chain rule gives d V by d x.",
         r"$\frac{dV}{dx} = 4\pi r^2\frac{dr}{dx}$"),
    ],
    equations=[r"$\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}$", r"$\frac{dV}{dx} = 4\pi r^2\frac{dr}{dx}$"],
    examples=NONE,
    pauses=[
        ("1:20", r"With $\frac{dV}{dt} = 100\pi$ and $r = 5$, find $\frac{dr}{dt}$.", r"$1$ cm per second."),
        ("2:10", r"With the same inflow, find $\frac{dr}{dt}$ when $r = 10$.", r"$\frac{1}{4}$ cm per second."),
    ],
    takeaway="For a sphere, the volume rate is the surface area times the radius rate, so a steady inflow swells a large sphere slowly.",
    minutes=4,
    post_check=[
        (r"The radius of a sphere increases at $1$ cm per second. Find the rate of increase of its volume when $r = 3$ cm.", r"$36\pi$ cubic cm per second"),
        (r"A sphere has diameter $4x$. Find $\frac{dV}{dx}$.", r"$32\pi x^2$"),
    ],
    summary="Compares the rate of growth of the radius of a balloon at two sizes under the same inflow and extends the chain rule to a variable other than time.",
)

V111 = video(
    vid="C6-V111", title="A Hidden Equation inside a Shape",
    concept="Using a fixed proportion in a cone to reduce a problem to one variable", pages="151",
    objective="Reduce a related rates problem in a cone to one variable by using its fixed proportion.",
    category=APPLY,
    scenes=[
        ("0:00-0:50", "Back to the funnel. In this one the water radius is always one third of the water depth. Water enters at two pi cubic centimetres per second. How fast is the level rising when the depth is six centimetres?",
         r"A cone vessel, point down, with $r = \frac{h}{3}$ and $\frac{dV}{dt} = 2\pi$."),
        ("0:50-1:20", "The volume of the water involves two variables, r and h. The shape ties them. Pause and write V using h alone.",
         r"$V = \frac{1}{3}\pi r^2 h$ with $r = \frac{h}{3}$ and an empty box."),
        ("1:20-1:50", "Replacing r gives pi h cubed over twenty seven.",
         r"$V = \frac{\pi h^3}{27}$"),
        ("1:50-2:20", "Differentiate with respect to time, then put in the depth of six. Pause and find the rate of the level.",
         r"$\frac{dV}{dt} = \frac{\pi h^2}{9}\frac{dh}{dt}$ with $\frac{dV}{dt} = 2\pi$ and $h = 6$."),
        ("2:20-3:10", "At depth six the factor is four pi, so the level rises at half a centimetre per second.",
         r"$2\pi = 4\pi\frac{dh}{dt}$, so $\frac{dh}{dt} = \frac{1}{2}$."),
        ("3:10-4:00", "The factor h squared is on the same side as d h by d t. So as the depth grows, the level must rise more slowly. That explains the funnel at the start of the chapter.",
         r"$\frac{dh}{dt} = \frac{18}{h^2}$ with a sketch of the rate falling as $h$ grows."),
    ],
    equations=[r"$V = \frac{\pi h^3}{27}$", r"$\frac{dh}{dt} = \frac{18}{h^2}$"],
    examples=NONE,
    pauses=[
        ("1:20", r"With $r = \frac{h}{3}$, write $V = \frac{1}{3}\pi r^2 h$ using $h$ alone.", r"$V = \frac{\pi h^3}{27}$"),
        ("2:20", r"Water enters at $2\pi$ cubic cm per second. Find $\frac{dh}{dt}$ when $h = 6$.", r"$\frac{1}{2}$ cm per second."),
    ],
    takeaway="Use the geometry to remove a variable before differentiating.",
    minutes=4,
    post_check=[
        (r"The height of a cone is always three times its base radius $r$. Write its volume in terms of $r$.", r"$V = \pi r^3$"),
        (r"A $17$ m rod leans on a wall. When its foot is $8$ m from the wall and moving away at $3$ m per second, the top is $15$ m high. Find $\frac{dy}{dt}$ for the height $y$.", r"$-\frac{8}{5}$ m per second"),
    ],
    summary="Solves the rate at which water rises in a cone with a fixed proportion between radius and depth, after reducing the volume to one variable.",
)

V112 = video(
    vid="C6-V112", title="When Does y Race Ahead of x?",
    concept="Rates of the coordinates of a point moving along a curve", pages="151",
    objective="Find the points of a curve at which the two coordinates change in a given ratio.",
    category=APPLY,
    scenes=[
        ("0:00-0:45", "A point slides along the parabola y equals x squared minus six x. Sometimes y changes quickly compared with x, sometimes slowly, sometimes in the opposite direction.",
         "A dot moving along $y = x^2 - 6x$ with two arrows of changing length."),
        ("0:45-1:00", "Differentiate both sides with respect to time. Pause and write d y by d t.",
         r"$y = x^2 - 6x$ with an empty box for $\frac{dy}{dt}$."),
        ("1:00-1:30", "Each term on the right is differentiated by the chain rule.",
         r"$\frac{dy}{dt} = (2x - 6)\frac{dx}{dt}$"),
        ("1:30-2:10", "Where does y change twice as fast as x? Set d y by d t equal to two d x by d t and cancel the rate of x, which is not zero. Pause and give the whole point.",
         r"$\frac{dy}{dt} = 2\frac{dx}{dt}$ with an empty point."),
        ("2:10-2:50", "Two x minus six equals two, so x is four and y is minus eight.",
         "$2x - 6 = 2$, so $x = 4$ and $y = -8$."),
        ("2:50-3:45", "And where does y fall twice as fast as x rises? Now the factor is minus two, which gives x equals two and again y equals minus eight. The two points mirror each other across the lowest point of the parabola.",
         "$2x - 6 = -2$, point $(2, -8)$; both points marked on the curve."),
    ],
    equations=[r"$\frac{dy}{dt} = f'(x)\frac{dx}{dt}$", r"$\frac{dy}{dt} = k\frac{dx}{dt} \Rightarrow f'(x) = k$"],
    examples=NONE,
    pauses=[
        ("1:00", r"For $y = x^2 - 6x$, write $\frac{dy}{dt}$ in terms of $x$ and $\frac{dx}{dt}$.", r"$\frac{dy}{dt} = (2x - 6)\frac{dx}{dt}$"),
        ("2:10", r"Find the point of the curve where $\frac{dy}{dt} = 2\frac{dx}{dt}$, with $\frac{dx}{dt} \ne 0$.", r"$(4, -8)$"),
    ],
    takeaway=r"On the curve $y = f(x)$, $y$ changes $k$ times as fast as $x$ exactly where $f'(x) = k$, when $x$ is actually changing.",
    minutes=3.75,
    post_check=[
        (r"A point moves on $y = x^3$. Find $\frac{dy}{dt}$ when $x = 2$ and $\frac{dx}{dt} = 5$.", r"$60$"),
        (r"At which point of $y = x^2$ is $\frac{dy}{dt} = 8\frac{dx}{dt}$, with $\frac{dx}{dt} \ne 0$?", r"$(4, 16)$"),
    ],
    summary="Relates the rates of the two coordinates of a point on a parabola and finds the points where one changes a given number of times as fast as the other.",
)

V113 = video(
    vid="C6-V113", title="The Next Unit and the Slope",
    concept="The extra cost of one more unit compared with the derivative of total cost", pages="150",
    objective="Compare the extra cost of the next unit with the derivative of the total cost.",
    category=APPLY,
    scenes=[
        ("0:00-0:45", "A small factory has total cost C equals half x squared plus twenty x plus one hundred rupees for x units. It has made ten. What does one more cost?",
         "$C(x) = 0.5x^2 + 20x + 100$"),
        ("0:45-1:10", "The direct way: subtract the total cost of ten units from that of eleven. Pause and compute it.",
         "$C(11) - C(10)$ with an empty box."),
        ("1:10-1:40", "Eleven units cost three hundred and eighty point five and ten units cost three hundred and fifty, a difference of thirty point five rupees.",
         "$C(11) - C(10) = 380.5 - 350 = 30.5$"),
        ("1:40-2:10", "Now do not count the eleventh unit; differentiate instead. The slope of the cost at ten units estimates the same thing. Pause and find it.",
         "$C'(10)$ with an empty box."),
        ("2:10-2:50", "The derivative is x plus twenty, which is thirty at ten units.",
         "$C'(x) = x + 20$, so $C'(10) = 30$."),
        ("2:50-3:30", "Thirty against thirty point five. The derivative is an instantaneous rate, and it is a very good estimate of the cost of the next unit. Economists give it a name.",
         "The two values side by side with a small gap marked."),
    ],
    equations=[r"$C(x + 1) - C(x)$ compared with $C'(x)$"],
    examples=NONE,
    pauses=[
        ("1:10", r"For $C(x) = 0.5x^2 + 20x + 100$, find $C(11) - C(10)$.", r"$30.5$ rupees."),
        ("2:10", r"Find $C'(10)$.", r"$30$"),
    ],
    takeaway="The derivative of the total cost is close to the cost of producing one more unit.",
    minutes=3.5,
    post_check=[
        (r"For $C(x) = 2x^2 + 10$, find $C(6) - C(5)$.", r"$22$"),
        (r"For $C(x) = 2x^2 + 10$, find $C'(5)$.", r"$20$"),
    ],
    summary="Compares the true extra cost of one more unit with the derivative of a total cost function and shows how close they are.",
)

V114 = video(
    vid="C6-V114", title="Marginal Cost and Marginal Revenue",
    concept="Definitions of marginal cost and marginal revenue", pages="150",
    objective="Compute marginal cost and marginal revenue from total cost and total revenue functions.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:45", "Marginal cost is the instantaneous rate of change of total cost with respect to output. Marginal revenue is the rate of change of total revenue with respect to the number of items sold.",
         r"$MC = \frac{dC}{dx}$, $MR = \frac{dR}{dx}$"),
        ("0:45-1:10", "Take a total cost of nought point nought one x cubed plus five x plus two hundred. Pause and find the marginal cost at ten units.",
         "$C(x) = 0.01x^3 + 5x + 200$ with an empty box for the marginal cost at $x = 10$."),
        ("1:10-1:50", "Differentiating gives nought point nought three x squared plus five, which is eight at ten units.",
         "$MC = 0.03x^2 + 5$, equal to $8$ at $x = 10$."),
        ("1:50-2:15", "Now a total revenue of twenty five x minus nought point two x squared. Pause and find the marginal revenue at ten units.",
         "$R(x) = 25x - 0.2x^2$ with an empty box for the marginal revenue at $x = 10$."),
        ("2:15-2:55", "The marginal revenue is twenty five minus nought point four x, which is twenty one at ten units.",
         "$MR = 25 - 0.4x$, equal to $21$ at $x = 10$."),
        ("2:55-3:30", "At ten units one more item brings in about twenty one rupees and costs about eight. The constant two hundred vanished on differentiating: a fixed cost does not change with output.",
         r"$MR = 21$, $MC = 8$, and the constant $200$ struck through in $\frac{dC}{dx}$."),
    ],
    equations=[r"$MC = \frac{dC}{dx}$", r"$MR = \frac{dR}{dx}$"],
    examples=NONE,
    pauses=[
        ("1:10", r"For $C(x) = 0.01x^3 + 5x + 200$, find the marginal cost at $x = 10$.", r"$8$ rupees per unit."),
        ("2:15", r"For $R(x) = 25x - 0.2x^2$, find the marginal revenue at $x = 10$.", r"$21$ rupees per unit."),
    ],
    takeaway="Marginal cost and marginal revenue are the derivatives of total cost and total revenue with respect to the number of units.",
    minutes=3.5,
    post_check=[
        (r"If $R(x) = 4x^2 + 9x$ rupees, find the marginal revenue at $x = 2$.", r"$25$ rupees per unit"),
        (r"If $C(x) = x^2 + 7x + 30$ rupees, find the marginal cost at $x = 4$.", r"$15$ rupees per unit"),
    ],
    summary="States the two marginal quantities, computes each from a given function and explains why a fixed cost does not appear in the marginal cost.",
)

V115 = video(
    vid="C6-V115", title="Three Traps with Rates",
    concept="Recap of rates of change and correction of three common mistakes", pages="147 to 152",
    objective="Diagnose and correct three common mistakes in rate of change problems.",
    category=RECAP,
    scenes=[
        ("0:00-0:35", "Trap one. A square of side seven centimetres grows at three centimetres per second. A student says that its area changes at fourteen. Pause. Which rate did the student find, and what is the time rate?",
         r"$A = s^2$, $s = 7$, $\frac{ds}{dt} = 3$ and the claim that the area changes at $14$."),
        ("0:35-1:10", "Fourteen is the rate with respect to the side. The time rate multiplies it by three, giving forty two.",
         r"$\frac{dA}{ds} = 14$ and $\frac{dA}{dt} = \frac{dA}{ds}\cdot\frac{ds}{dt} = 42$."),
        ("1:10-1:35", "Trap two. For a cube of edge two, a student writes V equals eight and differentiates to get nought. Pause and repair the order of work.",
         r"The claim $V = 8$, so $\frac{dV}{dt} = 0$, with a question mark."),
        ("1:35-2:10", "Differentiate first and substitute afterwards. At edge two the rate is twelve times d x by d t.",
         r"$V = x^3$, $\frac{dV}{dt} = 3x^2\frac{dx}{dt}$, equal to $12\frac{dx}{dt}$ at $x = 2$."),
        ("2:10-3:15", "Trap three. One side of a rectangle shrinks at seven centimetres per second while the other grows at two. Adding seven and two gives eighteen for the perimeter. The shrinking side needs a minus sign: the perimeter changes at minus ten.",
         r"$\frac{dP}{dt} = 2(-7 + 2) = -10$ cm per second."),
        ("3:15-4:00", "Carry four ideas forward: a derivative is a rate; the chain rule links rates; the sign shows direction; marginal cost and revenue are rates with respect to units.",
         "A four line summary beside a small concept map."),
    ],
    equations=[r"$\frac{dA}{dt} = \frac{dA}{ds}\cdot\frac{ds}{dt}$", r"$\frac{dP}{dt} = 2\left(\frac{dx}{dt} + \frac{dy}{dt}\right)$"],
    examples=NONE,
    pauses=[
        ("0:35", r"For $A = s^2$ with $s = 7$ and $\frac{ds}{dt} = 3$, which rate equals $14$, and what is $\frac{dA}{dt}$?",
         r"$14$ is $\frac{dA}{ds}$; $\frac{dA}{dt} = 42$ square cm per second."),
        ("1:35", r"For $V = x^3$, write $\frac{dV}{dt}$ at $x = 2$ in terms of $\frac{dx}{dt}$.", r"$12\frac{dx}{dt}$"),
    ],
    takeaway="Name the variable you differentiate with respect to, substitute after differentiating, and keep the sign of every rate.",
    minutes=4,
    post_check=[
        (r"The side $s$ of a square grows at $4$ cm per second. Find the rate of change of its area when $s = 5$ cm.", r"$40$ square cm per second"),
        (r"$x$ is decreasing at $3$ units per second and $y$ is increasing at $1$ unit per second. Find $\frac{d}{dt}(x + y)$.", r"$-2$ units per second"),
    ],
    summary="Revisits the main ideas about rates through three common mistakes: confusing two rates, substituting too early and dropping a negative sign.",
)

# ------------------------------------------------------------------ question videos: solved examples
Q_EG1 = solved(
    "C6-V151", "Solved: Area of a Circle against Its Radius", "Rate of change of the area of a circle with respect to its radius",
    "148", "Find the rate of change of the area of a circle with respect to its radius at a given radius.",
    scenes=[
        ("0:00-0:30", "Find the rate of change of the area of a circle per second with respect to its radius r, when r is five centimetres. Pause, write the area as a formula in r and differentiate it.",
         "Question card with $r = 5$ cm and a circle with radius $r$."),
        ("0:30-1:30", "The phrase with respect to its radius tells us that r is the variable. Write the area as a function of r and differentiate.",
         r"$A = \pi r^2$, $\frac{dA}{dr} = 2\pi r$"),
        ("1:30-1:50", "Now put in the radius. Pause and give the value with its units.",
         "The rate at $r = 5$, left as an empty box."),
        ("1:50-2:30", "The value is ten pi. Although the wording says per second, no time enters this calculation. A rate with respect to the radius is measured per centimetre of radius.",
         r"$\frac{dA}{dr} = 10\pi$ square cm per cm of radius."),
    ],
    equations=[r"$A = \pi r^2$", r"$\frac{dA}{dr} = 2\pi r$"],
    example="Example 1",
    pauses=[
        ("0:30", r"Try it. Write the area $A$ of the circle in terms of $r$ and find $\frac{dA}{dr}$.", r"$A = \pi r^2$, $\frac{dA}{dr} = 2\pi r$"),
        ("1:50", r"Evaluate $\frac{dA}{dr}$ at $r = 5$ and give the units.", r"$10\pi$ square cm per cm of radius."),
    ],
    takeaway="The words 'with respect to' name the variable of differentiation and fix the units.",
    minutes=2.5,
    post_check=[
        (r"For a circle of radius $r$ cm, find $\frac{dA}{dr}$ at $r = 9$.", r"$18\pi$ square cm per cm"),
        (r"For the circumference $C = 2\pi r$, what is $\frac{dC}{dr}$?", r"$2\pi$"),
    ],
    summary="Differentiates the area of a circle with respect to its radius, evaluates it at the given radius and explains the correct units.",
)

Q_EG2 = solved(
    "C6-V152", "Solved: Surface of a Swelling Cube", "Related rates for the volume and surface area of a cube", "148",
    "Find the rate of increase of the surface area of a cube from the rate of increase of its volume.",
    scenes=[
        ("0:00-0:35", "The volume of a cube increases at nine cubic centimetres per second. How fast is the surface area increasing when an edge is ten centimetres? Pause and name the variable that links volume and surface.",
         r"Question card: $\frac{dV}{dt} = 9$, edge $10$ cm."),
        ("0:35-1:15", "The edge x links them. Volume is x cubed, surface is six x squared, and x depends on time. Differentiate the volume by the chain rule. Pause and express d x by d t.",
         r"$V = x^3$, $S = 6x^2$ and $9 = 3x^2\frac{dx}{dt}$."),
        ("1:15-1:50", "Dividing, the edge grows at three over x squared.",
         r"$\frac{dx}{dt} = \frac{3}{x^2}$"),
        ("1:50-2:30", "Differentiate the surface area in the same way and use the edge rate just found. Pause and find the rate when the edge is ten.",
         r"$\frac{dS}{dt} = 12x\frac{dx}{dt} = \frac{36}{x}$ with an empty box for $x = 10$."),
        ("2:30-3:00", "The surface area is increasing at three point six square centimetres per second.",
         r"At $x = 10$: $\frac{dS}{dt} = 3.6$ square cm per second."),
    ],
    equations=[r"$\frac{dx}{dt} = \frac{3}{x^2}$", r"$\frac{dS}{dt} = \frac{36}{x}$"],
    example="Example 2",
    pauses=[
        ("0:35", "Try the question. Which single variable determines both the volume and the surface area of a cube?", "The length x of an edge."),
        ("1:15", r"From $9 = 3x^2\frac{dx}{dt}$, express $\frac{dx}{dt}$ in terms of $x$.", r"$\frac{dx}{dt} = \frac{3}{x^2}$"),
        ("2:30", r"Find $\frac{dS}{dt}$ when $x = 10$.", r"$3.6$ square cm per second."),
    ],
    takeaway="When the needed rate is hidden, find it from the given rate first, then use it in the second formula.",
    minutes=3,
    post_check=[
        (r"The volume of a cube increases at $6$ cubic cm per second. Find the rate of increase of its edge when the edge is $2$ cm.", r"$\frac{1}{2}$ cm per second"),
        (r"At that same instant (edge $2$ cm, volume rate $6$), find the rate of increase of the surface area.", r"$12$ square cm per second"),
    ],
    summary="Finds the rate of the edge of a cube from the rate of its volume and then the rate of its surface area at the given edge.",
)

Q_EG3 = solved(
    "C6-V153", "Solved: Ripples on a Quiet Lake", "Rate of change of the area enclosed by a circular wave", "149",
    "Find the rate at which the area inside a circular wave increases at a given radius.",
    scenes=[
        ("0:00-0:30", "A stone is dropped into a quiet lake, and waves move out in circles at four centimetres per second. How fast is the enclosed area increasing when the radius is ten centimetres? Pause and say what the four describes.",
         "A spreading circular wave with the speed 4 cm per second marked outward."),
        ("0:30-1:30", "The four centimetres per second is the rate of the radius. Write the area and differentiate with respect to time, using the chain rule.",
         r"$\frac{dr}{dt} = 4$; $A = \pi r^2$; $\frac{dA}{dt} = 2\pi r\frac{dr}{dt}$."),
        ("1:30-1:45", "Everything on the right is known at the instant. Pause and compute.",
         r"$r = 10$ and $\frac{dr}{dt} = 4$ placed under the formula."),
        ("1:45-2:30", "Two pi times ten times four is eighty pi. The enclosed area is increasing at eighty pi square centimetres per second.",
         r"$\frac{dA}{dt} = 80\pi$ square cm per second."),
    ],
    equations=[r"$\frac{dA}{dt} = 2\pi r\frac{dr}{dt}$"],
    example="Example 3",
    pauses=[
        ("0:30", "Try it. Which quantity is changing at 4 cm per second?", "The radius of the circular wave."),
        ("1:45", r"Find $\frac{dA}{dt}$ when $r = 10$.", r"$80\pi$ square cm per second."),
    ],
    takeaway="The speed of a circular wave is the rate of its radius.",
    minutes=2.5,
    post_check=[
        (r"A circular ripple has its radius growing at $2$ cm per second. How fast is the enclosed area growing when the radius is $7$ cm?", r"$28\pi$ square cm per second"),
        (r"A ripple's radius grows at $4$ cm per second. At what radius is the enclosed area growing at $40\pi$ square cm per second?", r"$5$ cm"),
    ],
    summary="Reads the wave speed as the rate of the radius and finds the rate of the enclosed area at the given instant.",
)

Q_EG4 = solved(
    "C6-V154", "Solved: One Side Shrinks, One Grows", "Rates of the perimeter and area of a changing rectangle", "149",
    "Find the rates of change of the perimeter and area of a rectangle whose sides change in opposite directions.",
    scenes=[
        ("0:00-0:35", "The length x of a rectangle decreases at three centimetres per minute and the width y increases at two. When x is ten and y is six, find the rates of the perimeter and the area. Pause and sign the two rates.",
         "Question card with a rectangle of sides x and y and two arrows."),
        ("0:35-1:10", "The length is decreasing, so its rate is minus three, and the width rate is plus two. The perimeter is twice x plus y. Pause and find its rate.",
         r"$\frac{dx}{dt} = -3$, $\frac{dy}{dt} = 2$ and $P = 2(x + y)$."),
        ("1:10-1:35", "The two side rates add and the sum is doubled, so the perimeter changes at minus two centimetres per minute.",
         r"$\frac{dP}{dt} = 2(-3 + 2) = -2$ cm per minute."),
        ("1:35-2:00", "The area is the product x y, so use the product rule. Pause and evaluate it at this instant.",
         r"$\frac{dA}{dt} = \frac{dx}{dt}y + x\frac{dy}{dt}$ with $x = 10$ and $y = 6$."),
        ("2:00-3:00", "Minus three times six plus ten times two is two. So the perimeter is falling at two centimetres per minute while the area is rising at two square centimetres per minute.",
         r"$\frac{dA}{dt} = -18 + 20 = 2$ square cm per minute."),
    ],
    equations=[r"$P = 2(x + y)$", r"$A = xy$"],
    example="Example 4",
    pauses=[
        ("0:35", r"Try it. Write $\frac{dx}{dt}$ and $\frac{dy}{dt}$ with their signs.",
         r"$\frac{dx}{dt} = -3$, $\frac{dy}{dt} = 2$"),
        ("1:10", "Find the rate of change of the perimeter.",
         "$-2$ cm per minute."),
        ("2:00", r"Find $\frac{dA}{dt}$ when $x = 10$ and $y = 6$.",
         "$2$ square cm per minute."),
    ],
    takeaway="A falling perimeter and a rising area can happen together: each rate must be computed from its own formula.",
    minutes=3,
    post_check=[
        (r"A length decreases at $2$ cm per minute and a width increases at $5$ cm per minute. Find the rate of change of the rectangle's perimeter.", r"$6$ cm per minute"),
        (r"With $x = 7$, $y = 3$, $\frac{dx}{dt} = -2$ and $\frac{dy}{dt} = 5$, find $\frac{d}{dt}(xy)$.", r"$29$"),
    ],
    summary="Signs the two side rates, then finds the rate of the perimeter and, by the product rule, the rate of the area.",
)

Q_EG5 = solved(
    "C6-V155", "Solved: A Marginal Cost", "Marginal cost from a cubic total cost function", "150",
    "Compute the marginal cost at a given output from a total cost function.",
    scenes=[
        ("0:00-0:35", "The total cost in rupees of producing x units is nought point nought nought five x cubed, minus nought point nought two x squared, plus thirty x, plus five thousand. Find the marginal cost when three units are produced. Pause and say what marginal cost is.",
         "$C(x) = 0.005x^3 - 0.02x^2 + 30x + 5000$"),
        ("0:35-1:45", "Marginal cost is the instantaneous rate of change of total cost with respect to output, so we differentiate term by term. The five thousand disappears.",
         r"$MC = \frac{dC}{dx} = 0.015x^2 - 0.04x + 30$"),
        ("1:45-1:55", "Pause and substitute three units.",
         "$x = 3$ written under each term."),
        ("1:55-2:45", "Nought point one three five, minus nought point one two, plus thirty, gives thirty point nought one five. The marginal cost is about thirty rupees and two paise.",
         "$MC = 30.015$, that is about ₹$30.02$."),
    ],
    equations=[r"$MC = 0.015x^2 - 0.04x + 30$"],
    example="Example 5",
    pauses=[
        ("0:35", "Try it. What operation on the total cost gives the marginal cost?", "Differentiation with respect to the number of units x."),
        ("1:55", "Evaluate the marginal cost at 3 units.", r"₹$30.015$, nearly ₹$30.02$."),
    ],
    takeaway="Marginal cost is the derivative of total cost; the fixed cost drops out.",
    minutes=2.75,
    post_check=[
        (r"For $C(x) = 0.001x^3 + 10x + 50$ rupees, find the marginal cost at $x = 10$.", r"₹$10.30$ per unit"),
        (r"For $C(x) = 4x + 900$ rupees, what is the marginal cost at any output?", r"₹$4$ per unit"),
    ],
    summary="Differentiates a cubic total cost function and evaluates the marginal cost at three units.",
)

Q_EG6 = solved(
    "C6-V156", "Solved: A Marginal Revenue", "Marginal revenue from a quadratic total revenue function", "150",
    "Compute the marginal revenue at a given number of units from a total revenue function.",
    scenes=[
        ("0:00-0:30", "The total revenue in rupees from selling x units is three x squared plus thirty six x plus five. Find the marginal revenue when x is five. Pause and try it.",
         "$R(x) = 3x^2 + 36x + 5$"),
        ("0:30-1:15", "Marginal revenue is the rate of change of total revenue with respect to the number of items sold, so we differentiate. The derivative is six x plus thirty six.",
         r"$MR = \frac{dR}{dx} = 6x + 36$"),
        ("1:15-1:35", "Now put in five units. Pause and compute.",
         "$x = 5$ under $6x + 36$."),
        ("1:35-2:15", "Six times five plus thirty six is sixty six. The marginal revenue is sixty six rupees.",
         "$MR = 66$ rupees per unit."),
    ],
    equations=[r"$MR = 6x + 36$"],
    example="Example 6",
    pauses=[
        ("0:30", "Try it. Find the marginal revenue function for $R(x) = 3x^2 + 36x + 5$.",
         "$6x + 36$"),
        ("1:35", "Find the marginal revenue at 5 units.",
         "₹$66$"),
    ],
    takeaway="Marginal revenue is the derivative of total revenue at the number of units sold.",
    minutes=2.25,
    post_check=[
        (r"For $R(x) = 2x^2 + 15x + 8$ rupees, find the marginal revenue at $x = 4$.", r"₹$31$ per unit"),
        (r"For $R(x) = 50x$ rupees, find the marginal revenue.", r"₹$50$ per unit, at every $x$"),
    ],
    summary="Differentiates a quadratic total revenue function and evaluates the marginal revenue at five units.",
)

# ------------------------------------------------------------------ question videos: exercise
Q_E1 = solved(
    "C6-V157", "Solved: One Formula, Two Radii", "Rate of change of the area of a circle with respect to its radius", "150",
    "Evaluate the rate of change of the area of a circle with respect to its radius at two radii.",
    scenes=[
        ("0:00-0:30", "Find the rate of change of the area of a circle with respect to its radius r, when r is three centimetres and when r is four centimetres. Pause and try it.",
         "Question card with the two radii."),
        ("0:30-1:15", "Write the area and differentiate once with respect to r. The derivative is two pi r, and the same formula serves both parts.",
         r"$A = \pi r^2$, $\frac{dA}{dr} = 2\pi r$"),
        ("1:15-1:30", "Substitute each radius. Pause and give both values.",
         "Two empty boxes for $r = 3$ and $r = 4$."),
        ("1:30-2:30", "Six pi and eight pi square centimetres per centimetre. The rate is larger for the larger circle, because a thin ring there has a longer edge.",
         r"$6\pi$ and $8\pi$ square cm per cm."),
    ],
    equations=[r"$\frac{dA}{dr} = 2\pi r$"],
    example="Exercise 6.1 Q1",
    pauses=[
        ("0:30", r"Try it. For $A = \pi r^2$, what is $\frac{dA}{dr}$?",
         r"$2\pi r$"),
        ("1:30", "Find the rate at $r = 3$ and at $r = 4$.",
         r"$6\pi$ and $8\pi$ square cm per cm."),
    ],
    takeaway="Differentiate once as a formula, then substitute as many values as you need.",
    minutes=2.5,
    post_check=[
        (r"At what radius, in cm, is the rate of change of a circle's area with respect to its radius equal to $20\pi$?", r"$10$ cm"),
        (r"Find $\frac{dA}{dr}$ for a circle when $r = 0.5$ cm.", r"$\pi$ square cm per cm"),
    ],
    summary="Differentiates the area of a circle with respect to its radius and evaluates it at two radii.",
)

Q_E2 = solved(
    "C6-V158", "Solved: Cube Volume to Cube Surface", "Related rates for a cube", "150",
    "Find the rate of increase of the surface area of a cube from the rate of increase of its volume.",
    scenes=[
        ("0:00-0:35", "The volume of a cube increases at eight cubic centimetres per second. How fast is the surface area increasing when an edge is twelve centimetres? Pause and plan your two steps.",
         r"$\frac{dV}{dt} = 8$, edge $12$ cm."),
        ("0:35-1:40", "Let the edge be x. Step one: from the volume find the rate of the edge. It is eight over three x squared.",
         r"$8 = 3x^2\frac{dx}{dt}$, so $\frac{dx}{dt} = \frac{8}{3x^2}$."),
        ("1:40-2:25", "Step two: differentiate six x squared and replace the edge rate. Pause and put in the edge of twelve.",
         r"$\frac{dS}{dt} = 12x\frac{dx}{dt} = \frac{32}{x}$ with an empty box for $x = 12$."),
        ("2:25-3:00", "The surface area increases at eight thirds square centimetres per second.",
         r"At $x = 12$: $\frac{dS}{dt} = \frac{32}{12} = \frac{8}{3}$."),
    ],
    equations=[r"$\frac{dx}{dt} = \frac{8}{3x^2}$", r"$\frac{dS}{dt} = \frac{32}{x}$"],
    example="Exercise 6.1 Q2",
    pauses=[
        ("0:35", r"Try it. From $\frac{dV}{dt} = 8$ and $V = x^3$, find $\frac{dx}{dt}$.",
         r"$\frac{8}{3x^2}$"),
        ("2:25", r"Find $\frac{dS}{dt}$ when $x = 12$.",
         r"$\frac{8}{3}$ square cm per second."),
    ],
    takeaway="Go through the edge: volume rate to edge rate to surface rate.",
    minutes=3,
    post_check=[
        (r"A cube's volume increases at $12$ cubic cm per second. Find the rate of increase of its surface area when the edge is $6$ cm.", r"$8$ square cm per second"),
        (r"If the volume of a cube increases at $k$ cubic units per second, express $\frac{dS}{dt}$ in terms of $k$ and the edge $x$.", r"$\frac{4k}{x}$"),
    ],
    summary="Finds the edge rate of a cube from its volume rate and then the rate of its surface area at the given edge.",
)

Q_E3 = solved(
    "C6-V159", "Solved: A Steadily Growing Circle", "Rate of change of the area of a circle with time", "150",
    "Find the rate at which the area of a circle increases when its radius grows uniformly.",
    scenes=[
        ("0:00-0:30", "The radius of a circle increases uniformly at three centimetres per second. Find the rate at which the area is increasing when the radius is ten centimetres. Pause and try it.",
         r"$\frac{dr}{dt} = 3$, $r = 10$."),
        ("0:30-1:15", "Uniformly means that the radius rate stays at three. By the chain rule the area rate is two pi r times d r by d t.",
         r"$\frac{dr}{dt} = 3$, $\frac{dA}{dt} = 2\pi r\frac{dr}{dt}$"),
        ("1:15-1:35", "Substitute the radius and its rate. Pause and compute.",
         r"$2\pi \times 10 \times 3$ with the product left open."),
        ("1:35-2:30", "The area increases at sixty pi square centimetres per second.",
         r"$\frac{dA}{dt} = 60\pi$"),
    ],
    equations=[r"$\frac{dA}{dt} = 2\pi r\frac{dr}{dt}$"],
    example="Exercise 6.1 Q3",
    pauses=[
        ("0:30", r"Try it. Differentiate $A = \pi r^2$ with respect to $t$.",
         r"$\frac{dA}{dt} = 2\pi r\frac{dr}{dt}$"),
        ("1:35", r"Find $\frac{dA}{dt}$ at $r = 10$ when $\frac{dr}{dt} = 3$.",
         r"$60\pi$ square cm per second."),
    ],
    takeaway="A uniform radius rate still gives an area rate that grows with the radius.",
    minutes=2.5,
    post_check=[
        (r"A circle's radius increases at $4$ cm per second. How fast is its area increasing when the radius is $5$ cm?", r"$40\pi$ square cm per second"),
        (r"A circle's radius increases at $3$ cm per second. At what radius is its area increasing at $24\pi$ square cm per second?", r"$4$ cm"),
    ],
    summary="Differentiates the area of a circle with respect to time and substitutes the radius and its uniform rate.",
)

Q_E4 = solved(
    "C6-V160", "Solved: A Variable Cube", "Rate of change of the volume of a cube", "150",
    "Find the rate of increase of the volume of a cube from the rate of increase of its edge.",
    scenes=[
        ("0:00-0:30", "An edge of a variable cube increases at three centimetres per second. How fast is the volume increasing when the edge is ten centimetres? Pause and try it.",
         r"$\frac{dx}{dt} = 3$, $x = 10$."),
        ("0:30-1:15", "Let the edge be x, so the volume is x cubed. The chain rule gives three x squared times d x by d t.",
         r"$V = x^3$, $\frac{dV}{dt} = 3x^2\frac{dx}{dt}$"),
        ("1:15-1:35", "Put in the values at the instant. Pause and compute.",
         r"$3 \times 10^2 \times 3$ with the product left open."),
        ("1:35-2:30", "The volume is increasing at nine hundred cubic centimetres per second.",
         r"$\frac{dV}{dt} = 900$"),
    ],
    equations=[r"$\frac{dV}{dt} = 3x^2\frac{dx}{dt}$"],
    example="Exercise 6.1 Q4",
    pauses=[
        ("0:30", "Try it. Differentiate $V = x^3$ with respect to $t$.",
         r"$\frac{dV}{dt} = 3x^2\frac{dx}{dt}$"),
        ("1:35", r"Find $\frac{dV}{dt}$ when $x = 10$ and $\frac{dx}{dt} = 3$.",
         "$900$ cubic cm per second."),
    ],
    takeaway="Differentiate the volume formula first and substitute afterwards.",
    minutes=2.5,
    post_check=[
        (r"The edge of a cube increases at $2$ cm per second. How fast is its volume increasing when the edge is $5$ cm?", r"$150$ cubic cm per second"),
        (r"The edge of a cube increases at $2$ cm per second. How fast is its surface area increasing when the edge is $5$ cm?", r"$120$ square cm per second"),
    ],
    summary="Differentiates the volume of a cube with respect to time and evaluates it at the given edge and edge rate.",
)

Q_E5 = solved(
    "C6-V161", "Solved: Faster Waves on the Lake", "Rate of change of the area enclosed by a circular wave", "150",
    "Find the rate of increase of the area enclosed by a circular wave moving at a given speed.",
    scenes=[
        ("0:00-0:30", "A stone is dropped into a quiet lake, and circular waves move at five centimetres per second. When the radius is eight centimetres, how fast is the enclosed area increasing? Pause and try it.",
         "A circular wave with radius and outward speed marked."),
        ("0:30-1:15", "The speed of the wave is the rate of its radius. So the rate of the area is two pi r times five, that is ten pi r.",
         r"$\frac{dr}{dt} = 5$; $\frac{dA}{dt} = 2\pi r\frac{dr}{dt} = 10\pi r$."),
        ("1:15-1:35", "Now use the radius at the instant. Pause and compute.",
         r"$10\pi r$ with $r = 8$."),
        ("1:35-2:30", "The enclosed area is increasing at eighty pi square centimetres per second.",
         r"$\frac{dA}{dt} = 80\pi$"),
    ],
    equations=[r"$\frac{dA}{dt} = 2\pi r\frac{dr}{dt}$"],
    example="Exercise 6.1 Q5",
    pauses=[
        ("0:30", r"Try it. With $\frac{dr}{dt} = 5$, write $\frac{dA}{dt}$ in terms of $r$.",
         r"$10\pi r$"),
        ("1:35", r"Find $\frac{dA}{dt}$ when $r = 8$.",
         r"$80\pi$ square cm per second."),
    ],
    takeaway="The wave speed is the radius rate; the area rate also depends on the present radius.",
    minutes=2.5,
    post_check=[
        (r"A circular wave moves at $3$ cm per second. How fast is the enclosed area increasing when the radius is $6$ cm?", r"$36\pi$ square cm per second"),
        (r"A circular wave moves at $3$ cm per second. How fast is its circumference increasing?", r"$6\pi$ cm per second"),
    ],
    summary="Finds the rate of the area inside a circular wave from the speed of the wave and the radius at the instant.",
)

Q_E6 = solved(
    "C6-V162", "Solved: How Fast the Circumference Grows", "Rate of change of the circumference of a circle", "151",
    "Find the rate of increase of the circumference of a circle from the rate of its radius.",
    scenes=[
        ("0:00-0:25", "The radius of a circle increases at nought point seven centimetres per second. What is the rate of increase of its circumference? Pause and ask whether you need the radius.",
         r"$\frac{dr}{dt} = 0.7$, circle with no radius given."),
        ("0:25-1:15", "Write the circumference and differentiate with respect to time.",
         r"$C = 2\pi r$, $\frac{dC}{dt} = 2\pi\frac{dr}{dt}$"),
        ("1:15-1:35", "No r is left on the right, so the rate is the same for every circle. Pause and compute it.",
         r"$\frac{dC}{dt} = 2\pi \times 0.7$ with the product left open."),
        ("1:35-2:30", "The circumference increases at one point four pi centimetres per second.",
         r"$1.4\pi$ cm per second."),
    ],
    equations=[r"$\frac{dC}{dt} = 2\pi\frac{dr}{dt}$"],
    example="Exercise 6.1 Q6",
    pauses=[
        ("0:25", "Try it. Do you expect the answer to depend on the present radius?", "No, because the circumference is a linear function of the radius."),
        ("1:35", r"Find $\frac{dC}{dt}$.", r"$1.4\pi$ cm per second."),
    ],
    takeaway="A linear relation gives a rate that does not depend on the present size.",
    minutes=2.5,
    post_check=[
        (r"The radius of a circle increases at $2.5$ cm per second. Find the rate of increase of its circumference.", r"$5\pi$ cm per second"),
        (r"The circumference of a circle increases at $8\pi$ cm per second. Find the rate of increase of its radius.", r"$4$ cm per second"),
    ],
    summary="Differentiates the circumference of a circle with respect to time and notes that the answer does not need the radius.",
)

Q_E7 = solved(
    "C6-V163", "Solved: A Rectangle Changing Both Ways", "Rates of the perimeter and area of a changing rectangle", "151",
    "Find the rates of change of the perimeter and area of a rectangle with one side decreasing and one increasing.",
    scenes=[
        ("0:00-0:40", "The length x of a rectangle decreases at five centimetres per minute and the width y increases at four. When x is eight and y is six, find the rates of the perimeter and of the area. Pause and try it.",
         "Question card with parts (a) perimeter and (b) area."),
        ("0:40-1:30", "Sign the rates first: minus five for the length and plus four for the width. The perimeter rate is twice their sum, minus two.",
         r"$\frac{dx}{dt} = -5$, $\frac{dy}{dt} = 4$; $\frac{dP}{dt} = 2(-5 + 4) = -2$."),
        ("1:30-2:00", "For the area use the product rule. Pause and evaluate it with x equal to eight and y equal to six.",
         r"$\frac{dA}{dt} = \frac{dx}{dt}y + x\frac{dy}{dt}$"),
        ("2:00-3:00", "Minus thirty plus thirty two is two. The perimeter decreases at two centimetres per minute and the area increases at two square centimetres per minute.",
         r"$\frac{dA}{dt} = -30 + 32 = 2$"),
    ],
    equations=[r"$\frac{dP}{dt} = 2\left(\frac{dx}{dt} + \frac{dy}{dt}\right)$", r"$\frac{dA}{dt} = \frac{dx}{dt}y + x\frac{dy}{dt}$"],
    example="Exercise 6.1 Q7",
    pauses=[
        ("0:40", "Try it. Find the rate of change of the perimeter.",
         "$-2$ cm per minute."),
        ("2:00", "Find the rate of change of the area at this instant.",
         "$2$ square cm per minute."),
    ],
    takeaway="The sign of each side rate decides the sign of the answer.",
    minutes=3,
    post_check=[
        (r"One side of a rectangle decreases at $6$ cm per minute and the other increases at $2$ cm per minute. Find the rate of change of the perimeter.", r"$-8$ cm per minute"),
        (r"With $x = 5$, $y = 4$, $\frac{dx}{dt} = -6$ and $\frac{dy}{dt} = 2$, find $\frac{d}{dt}(xy)$.", r"$-14$"),
    ],
    summary="Finds the rate of the perimeter and, by the product rule, the rate of the area of a rectangle at a given instant.",
)

Q_E8 = solved(
    "C6-V164", "Solved: Inflating a Spherical Balloon", "Rate of change of the radius of a sphere from the rate of its volume", "151",
    "Find the rate at which the radius of a spherical balloon increases from the rate at which gas is pumped in.",
    scenes=[
        ("0:00-0:30", "A balloon that stays spherical is inflated by pumping in nine hundred cubic centimetres of gas per second. Find the rate at which the radius increases when the radius is fifteen centimetres. Pause and say which rate is given.",
         "A balloon with gas entering; $r = 15$."),
        ("0:30-1:35", "The gas rate is the rate of the volume. Relate volume to radius and differentiate with respect to time. Pause and write the result.",
         r"$V = \frac{4}{3}\pi r^3$, $\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}$"),
        ("1:35-2:10", "The volume rate is nine hundred and the radius is fifteen. Fifteen squared is two hundred and twenty five, and four times that is nine hundred. Pause and solve for the radius rate.",
         r"$900 = 4\pi (225)\frac{dr}{dt} = 900\pi\frac{dr}{dt}$"),
        ("2:10-3:00", "The radius increases at one over pi centimetres per second.",
         r"$\frac{dr}{dt} = \frac{1}{\pi}$"),
    ],
    equations=[r"$\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}$"],
    example="Exercise 6.1 Q8",
    pauses=[
        ("0:30", "Try it. Which derivative does the figure of 900 cubic cm per second describe?", r"$\frac{dV}{dt}$"),
        ("2:10", r"Solve $900 = 900\pi\frac{dr}{dt}$.", r"$\frac{dr}{dt} = \frac{1}{\pi}$ cm per second."),
    ],
    takeaway="Differentiate the sphere volume with respect to time, then solve for the radius rate.",
    minutes=3,
    post_check=[
        (r"Gas enters a spherical balloon at $72\pi$ cubic cm per second. Find the rate of increase of the radius when it is $3$ cm.", r"$2$ cm per second"),
        (r"Gas enters a spherical balloon at $36\pi$ cubic cm per second. Find the rate of increase of the radius when it is $6$ cm.", r"$\frac{1}{4}$ cm per second"),
    ],
    summary="Relates the volume and radius of a spherical balloon and finds the rate of the radius from the rate at which gas enters.",
)

Q_E9 = solved(
    "C6-V165", "Solved: Volume against Radius", "Rate of change of the volume of a sphere with respect to its radius", "151",
    "Find the rate of change of the volume of a sphere with respect to its radius at a given radius.",
    scenes=[
        ("0:00-0:30", "A balloon that stays spherical has a variable radius. Find the rate at which its volume increases with the radius when the radius is ten centimetres. Pause and try it.",
         "A sphere with a variable radius r."),
        ("0:30-1:15", "The words with the radius mean that we differentiate with respect to r, not time. The derivative of the volume is four pi r squared.",
         r"$V = \frac{4}{3}\pi r^3$, $\frac{dV}{dr} = 4\pi r^2$"),
        ("1:15-1:35", "Substitute the radius. Pause and give the value with units.",
         r"$4\pi (10)^2$ with the product left open."),
        ("1:35-2:30", "Four hundred pi cubic centimetres of volume for each centimetre of radius.",
         r"$\frac{dV}{dr} = 400\pi$"),
    ],
    equations=[r"$\frac{dV}{dr} = 4\pi r^2$"],
    example="Exercise 6.1 Q9",
    pauses=[
        ("0:30", r"Try it. Find $\frac{dV}{dr}$ for $V = \frac{4}{3}\pi r^3$.",
         r"$4\pi r^2$"),
        ("1:35", "Evaluate it at $r = 10$.",
         r"$400\pi$ cubic cm per cm."),
    ],
    takeaway="A rate with respect to the radius is the derivative with respect to r, measured per unit of radius.",
    minutes=2.5,
    post_check=[
        (r"Find the rate of change of the volume of a sphere with respect to its radius when $r = 3$ cm.", r"$36\pi$ cubic cm per cm"),
        (r"Find the rate of change of the surface area of a sphere with respect to its radius when $r = 10$ cm.", r"$80\pi$ square cm per cm"),
    ],
    summary="Differentiates the volume of a sphere with respect to its radius and evaluates the result at the given radius.",
)

Q_E10 = solved(
    "C6-V166", "Solved: The Sliding Ladder", "Related rates for a ladder sliding down a wall", "151",
    "Find the rate at which the top of a sliding ladder comes down a wall.",
    scenes=[
        ("0:00-0:35", "A five metre ladder leans against a wall. Its foot is pulled away from the wall at two centimetres per second. How fast is the height on the wall decreasing when the foot is four metres from the wall? Pause and draw the triangle.",
         "A wall, the ground and a ladder; the foot moving away."),
        ("0:35-1:25", "Let x be the distance of the foot and y the height, both in metres. The ladder never changes length, so Pythagoras ties them. When x is four, y is three.",
         "$x^2 + y^2 = 25$; at $x = 4$, $y = 3$."),
        ("1:25-2:20", "Differentiate with respect to time before using the numbers. Then solve for the rate of y.",
         r"$2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0$, so $\frac{dy}{dt} = -\frac{x}{y}\frac{dx}{dt}$."),
        ("2:20-2:40", "The ratio x over y compares two lengths, so it has no unit, and the answer comes out in centimetres per second like the pull. Pause and evaluate.",
         r"$\frac{dy}{dt} = -\frac{4}{3}\times 2$ with the product left open."),
        ("2:40-3:30", "The rate is minus eight thirds. The minus sign says that the height is falling: it decreases at eight thirds centimetres per second.",
         r"Height decreasing at $\frac{8}{3}$ cm per second."),
    ],
    equations=[r"$x^2 + y^2 = 25$", r"$\frac{dy}{dt} = -\frac{x}{y}\frac{dx}{dt}$"],
    example="Exercise 6.1 Q10",
    pauses=[
        ("0:35", "Try it. The ladder is $5$ m long and the foot is $4$ m from the wall. How high up the wall is the top?",
         "$3$ m"),
        ("2:40", r"Evaluate $\frac{dy}{dt} = -\frac{x}{y}\frac{dx}{dt}$ and say how fast the height is decreasing.",
         r"The height decreases at $\frac{8}{3}$ cm per second."),
    ],
    takeaway="A fixed length gives an equation that holds at every instant; differentiate it, then substitute.",
    minutes=3.5,
    post_check=[
        (r"A $10$ m ladder leans on a wall. Its foot, $6$ m from the wall, is pulled away at $4$ cm per second. How fast is the top coming down?", r"$3$ cm per second"),
        (r"For a sliding ladder, at an instant the foot distance equals the height and the foot moves away at $3$ cm per second. Find the rate of change of the height.", r"$-3$ cm per second"),
    ],
    summary="Models the ladder with the Pythagoras theorem, differentiates with respect to time and finds how fast the top comes down.",
)

Q_E11 = solved(
    "C6-V167", "Solved: When y Changes Eight Times as Fast", "Points on a curve where the coordinate rates are in a given ratio", "151",
    "Find the points of a cubic curve at which the y coordinate changes eight times as fast as the x coordinate.",
    scenes=[
        ("0:00-0:35", "A particle moves along the curve six y equals x cubed plus two. Find the points on the curve where the y coordinate changes eight times as fast as the x coordinate. Pause, and begin by differentiating the curve with respect to time.",
         "$6y = x^3 + 2$"),
        ("0:35-1:30", "Eight times as fast means d y by d t equals eight d x by d t. Differentiating the curve with respect to time gives six d y by d t equals three x squared d x by d t.",
         r"$\frac{dy}{dt} = 8\frac{dx}{dt}$; $6\frac{dy}{dt} = 3x^2\frac{dx}{dt}$."),
        ("1:30-1:55", "Substitute the condition. The particle is moving, so d x by d t is not zero and may be cancelled. Pause and solve for x.",
         r"$48\frac{dx}{dt} = 3x^2\frac{dx}{dt}$"),
        ("1:55-2:30", "There are two values, four and minus four. Pause and find y for each of them from the curve.",
         "$x^2 = 16$, so $x = 4$ or $x = -4$, with two empty boxes for $y$."),
        ("2:30-3:30", "For x equal to four, y is eleven. For x equal to minus four, y is minus thirty one over three. These two points are the answer.",
         r"$(4, 11)$ and $\left(-4, -\frac{31}{3}\right)$"),
    ],
    equations=[r"$6\frac{dy}{dt} = 3x^2\frac{dx}{dt}$", r"$x^2 = 16$"],
    example="Exercise 6.1 Q11",
    pauses=[
        ("0:35", "Try it. Differentiate $6y = x^3 + 2$ with respect to $t$.",
         r"$6\frac{dy}{dt} = 3x^2\frac{dx}{dt}$"),
        ("1:55", r"Use $\frac{dy}{dt} = 8\frac{dx}{dt}$ and find every possible $x$.",
         "$x = 4$ and $x = -4$."),
        ("2:30", "Find the point of the curve for each value of x.",
         r"$(4, 11)$ and $\left(-4, -\frac{31}{3}\right)$"),
    ],
    takeaway="Translate the speed condition into a relation between the two rates, and keep both roots.",
    minutes=3.5,
    post_check=[
        (r"At which point of $y = x^2 + 3$ does $y$ change $4$ times as fast as $x$?", r"$(2, 7)$"),
        (r"On $3y = x^3$, find the points where $y$ changes $4$ times as fast as $x$.", r"$\left(2, \frac{8}{3}\right)$ and $\left(-2, -\frac{8}{3}\right)$"),
    ],
    summary="Turns the speed condition into an equation of rates, differentiates the cubic curve and finds both required points.",
)

Q_E12 = solved(
    "C6-V168", "Solved: A Rising Air Bubble", "Rate of change of the volume of a spherical bubble", "151",
    "Find the rate of increase of the volume of an air bubble from the rate of its radius.",
    scenes=[
        ("0:00-0:30", "The radius of an air bubble increases at half a centimetre per second. At what rate is its volume increasing when the radius is one centimetre? Pause and try it.",
         r"A bubble with $\frac{dr}{dt} = \frac{1}{2}$ and $r = 1$."),
        ("0:30-1:15", "A bubble is a sphere. Differentiating its volume with respect to time gives four pi r squared times d r by d t.",
         r"$V = \frac{4}{3}\pi r^3$, $\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}$"),
        ("1:15-1:35", "Put in the radius and its rate. Pause and compute.",
         r"$4\pi (1)^2 \times \frac{1}{2}$ with the product left open."),
        ("1:35-2:30", "The volume is increasing at two pi cubic centimetres per second.",
         r"$\frac{dV}{dt} = 2\pi$"),
    ],
    equations=[r"$\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}$"],
    example="Exercise 6.1 Q12",
    pauses=[
        ("0:30", r"Try it. Differentiate $V = \frac{4}{3}\pi r^3$ with respect to $t$.",
         r"$4\pi r^2\frac{dr}{dt}$"),
        ("1:35", r"Find $\frac{dV}{dt}$ when $r = 1$ and $\frac{dr}{dt} = \frac{1}{2}$.",
         r"$2\pi$ cubic cm per second."),
    ],
    takeaway="Volume rate of a sphere equals surface area times radius rate.",
    minutes=2.5,
    post_check=[
        (r"A bubble's radius increases at $\frac{1}{4}$ cm per second. Find the rate of increase of its volume when the radius is $2$ cm.", r"$4\pi$ cubic cm per second"),
        (r"A bubble's radius increases at $\frac{1}{2}$ cm per second. Find the rate of increase of its surface area when the radius is $3$ cm.", r"$12\pi$ square cm per second"),
    ],
    summary="Differentiates the volume of a spherical bubble with respect to time and evaluates it at the given radius.",
)

Q_E13 = solved(
    "C6-V169", "Solved: A Diameter Given in x", "Rate of change of the volume of a sphere with respect to a parameter", "151",
    "Find the rate of change of the volume of a sphere whose diameter is a linear function of x.",
    scenes=[
        ("0:00-0:35", "A balloon that stays spherical has diameter three halves times two x plus one. Find the rate of change of its volume with respect to x. Pause, and begin by writing the radius and the volume in terms of x.",
         r"Diameter $\frac{3}{2}(2x + 1)$ with empty boxes for $r$ and $V$."),
        ("0:35-1:30", "Halve the diameter, cube the radius and simplify the constant.",
         r"$r = \frac{3}{4}(2x + 1)$; $V = \frac{4}{3}\pi r^3 = \frac{9\pi}{16}(2x + 1)^3$."),
        ("1:30-2:00", "Differentiate with respect to x. The chain rule brings down three and also the derivative of the bracket, which is two. Pause and simplify.",
         r"$\frac{dV}{dx} = \frac{9\pi}{16}\cdot 3(2x + 1)^2\cdot 2$"),
        ("2:00-3:00", "The result is twenty seven pi over eight, times two x plus one squared.",
         r"$\frac{dV}{dx} = \frac{27\pi}{8}(2x + 1)^2$"),
    ],
    equations=[r"$V = \frac{9\pi}{16}(2x + 1)^3$", r"$\frac{dV}{dx} = \frac{27\pi}{8}(2x + 1)^2$"],
    example="Exercise 6.1 Q13",
    pauses=[
        ("0:35", r"Try it. The diameter is $\frac{3}{2}(2x + 1)$. Write the radius and then the volume in terms of $x$.",
         r"$r = \frac{3}{4}(2x + 1)$, $V = \frac{9\pi}{16}(2x + 1)^3$"),
        ("2:00", r"Find $\frac{dV}{dx}$ in its simplest form.",
         r"$\frac{27\pi}{8}(2x + 1)^2$"),
    ],
    takeaway="Halve the diameter first and do not forget the derivative of the inside bracket.",
    minutes=3,
    post_check=[
        (r"A sphere has diameter $4x + 2$. Find $\frac{dV}{dx}$.", r"$8\pi(2x + 1)^2$"),
        (r"A sphere has diameter $6x$. Find $\frac{dV}{dx}$.", r"$108\pi x^2$"),
    ],
    summary="Converts the diameter into a radius, writes the volume in terms of x and differentiates by the chain rule.",
)

Q_E14 = solved(
    "C6-V170", "Solved: The Growing Sand Cone", "Rate of change of the height of a cone of sand", "151",
    "Find the rate at which the height of a sand cone increases when its shape stays fixed.",
    scenes=[
        ("0:00-0:35", "Sand pours from a pipe at twelve cubic centimetres per second and forms a cone whose height is always one sixth of the base radius. How fast is the height increasing when it is four centimetres? Pause and relate r and h.",
         "A pipe pouring sand onto a flat cone."),
        ("0:35-1:30", "Height one sixth of radius means that the radius is six times the height. Using the height only, the volume is twelve pi h cubed.",
         r"$r = 6h$; $V = \frac{1}{3}\pi r^2 h = 12\pi h^3$."),
        ("1:30-2:15", "Differentiate with respect to time. The volume rate is the rate at which sand arrives.",
         r"$\frac{dV}{dt} = 36\pi h^2\frac{dh}{dt}$"),
        ("2:15-2:35", "Substitute twelve for the volume rate and four for the height. Pause and solve for the height rate.",
         r"$12 = 36\pi (16)\frac{dh}{dt}$"),
        ("2:35-3:30", "The height increases at one over forty eight pi centimetres per second.",
         r"$\frac{dh}{dt} = \frac{1}{48\pi}$"),
    ],
    equations=[r"$V = 12\pi h^3$", r"$\frac{dV}{dt} = 36\pi h^2\frac{dh}{dt}$"],
    example="Exercise 6.1 Q14",
    pauses=[
        ("0:35", r"Try it. With $h = \frac{r}{6}$, write the volume of the cone using $h$ alone.",
         r"$V = 12\pi h^3$"),
        ("2:35", r"Solve $12 = 36\pi (16)\frac{dh}{dt}$.",
         r"$\frac{dh}{dt} = \frac{1}{48\pi}$ cm per second."),
    ],
    takeaway="Use the fixed proportion to keep only the variable whose rate is asked.",
    minutes=3.5,
    post_check=[
        (r"Sand forms a cone with height always half the base radius and arrives at $16\pi$ cubic cm per second. Find the rate of increase of the height when it is $2$ cm.", r"$1$ cm per second"),
        (r"The height of a cone is always one third of its base radius. Write its volume in terms of the height $h$.", r"$V = 3\pi h^3$"),
    ],
    summary="Expresses the volume of a sand cone through its height alone and finds how fast the height grows.",
)

Q_E15 = solved(
    "C6-V171", "Solved: Marginal Cost at 17 Units", "Marginal cost from a cubic total cost function", "151",
    "Compute the marginal cost of producing a given number of units.",
    scenes=[
        ("0:00-0:35", "The total cost in rupees of x units is nought point nought nought seven x cubed, minus nought point nought nought three x squared, plus fifteen x, plus four thousand. Find the marginal cost when seventeen units are produced. Pause and try it.",
         "$C(x) = 0.007x^3 - 0.003x^2 + 15x + 4000$"),
        ("0:35-1:30", "Differentiate term by term. The marginal cost is nought point nought two one x squared, minus nought point nought nought six x, plus fifteen.",
         "$MC = 0.021x^2 - 0.006x + 15$"),
        ("1:30-1:55", "Seventeen squared is two hundred and eighty nine. Pause and finish the arithmetic.",
         "$MC = 0.021(289) - 0.006(17) + 15$"),
        ("1:55-2:45", "Six point nought six nine, minus nought point one nought two, plus fifteen, gives twenty point nine six seven rupees, nearly twenty rupees ninety seven paise.",
         "$MC = 20.967$, about ₹$20.97$."),
    ],
    equations=[r"$MC = 0.021x^2 - 0.006x + 15$"],
    example="Exercise 6.1 Q15",
    pauses=[
        ("0:35", "Try it. Differentiate the total cost function.",
         "$0.021x^2 - 0.006x + 15$"),
        ("1:55", "Evaluate $0.021(289) - 0.006(17) + 15$.",
         "$20.967$"),
    ],
    takeaway="Differentiate first; only then substitute the number of units.",
    minutes=2.75,
    post_check=[
        (r"For $C(x) = 0.002x^2 + 7x + 100$ rupees, find the marginal cost at $x = 50$.", r"₹$7.20$ per unit"),
        (r"For $C(x) = x^3 + 2x$ rupees, find the marginal cost at $x = 2$.", r"₹$14$ per unit"),
    ],
    summary="Differentiates a cubic total cost function and evaluates the marginal cost at seventeen units.",
)

Q_E16 = solved(
    "C6-V172", "Solved: Marginal Revenue at 7", "Marginal revenue from a quadratic total revenue function", "151",
    "Compute the marginal revenue at a given number of units.",
    scenes=[
        ("0:00-0:30", "The total revenue in rupees from selling x units is thirteen x squared plus twenty six x plus fifteen. Find the marginal revenue when x is seven. Pause and try it.",
         "$R(x) = 13x^2 + 26x + 15$"),
        ("0:30-1:15", "Differentiate the total revenue. The marginal revenue is twenty six x plus twenty six.",
         r"$MR = \frac{dR}{dx} = 26x + 26$"),
        ("1:15-1:30", "Put in seven. Pause and compute.",
         "$26(7) + 26$"),
        ("1:30-2:30", "The marginal revenue is two hundred and eight rupees.",
         "$MR = 208$"),
    ],
    equations=[r"$MR = 26x + 26$"],
    example="Exercise 6.1 Q16",
    pauses=[
        ("0:30", "Try it. Differentiate the total revenue function.",
         "$26x + 26$"),
        ("1:30", "Find the marginal revenue at $x = 7$.",
         "₹$208$"),
    ],
    takeaway="Marginal revenue is the derivative of the total revenue.",
    minutes=2.5,
    post_check=[
        (r"For $R(x) = 6x^2 + 4x + 1$ rupees, find the marginal revenue at $x = 3$.", r"₹$40$ per unit"),
        (r"For $R(x) = 8x^2 + 2x$ rupees, at what $x$ is the marginal revenue $50$ rupees per unit?", r"$x = 3$"),
    ],
    summary="Differentiates a quadratic total revenue function and evaluates the marginal revenue at seven units.",
)

Q_E17 = solved(
    "C6-V173", "Solved: Choosing the Radius Rate", "Rate of change of the area of a circle with respect to its radius", "151",
    "Choose the correct rate of change of the area of a circle with respect to its radius.",
    scenes=[
        ("0:00-0:35", "Choose the correct answer. The rate of change of the area of a circle with respect to its radius r at r equals six centimetres is ten pi, twelve pi, eight pi or eleven pi. Pause and try it.",
         r"Options (A) $10\pi$, (B) $12\pi$, (C) $8\pi$, (D) $11\pi$."),
        ("0:35-1:15", "Write the area and differentiate with respect to r. The derivative is two pi r.",
         r"$A = \pi r^2$, $\frac{dA}{dr} = 2\pi r$"),
        ("1:15-1:30", "Substitute the radius and match the option. Pause and choose.",
         r"$2\pi \times 6$"),
        ("1:30-2:30", "Two pi times six is twelve pi, so the correct choice is B.",
         r"(B) $12\pi$ ticked."),
    ],
    equations=[r"$\frac{dA}{dr} = 2\pi r$"],
    example="Exercise 6.1 Q17",
    pauses=[
        ("0:35", r"Try it. Differentiate $\pi r^2$ with respect to $r$.",
         r"$2\pi r$"),
        ("1:30", "Which option matches the value at $r = 6$?",
         r"(B) $12\pi$"),
    ],
    takeaway="The rate of change of a circle's area with respect to its radius equals its circumference.",
    minutes=2.5,
    post_check=[
        (r"Find the rate of change of the area of a circle with respect to its radius at $r = 11$ cm.", r"$22\pi$ square cm per cm"),
        (r"The area of a circle in terms of its diameter $d$ is $\frac{\pi d^2}{4}$. Find its rate of change with respect to $d$ at $d = 6$.", r"$3\pi$"),
    ],
    summary="Differentiates the area of a circle with respect to the radius and picks the matching option.",
)

Q_E18 = solved(
    "C6-V174", "Solved: Choosing the Marginal Revenue", "Marginal revenue from a quadratic total revenue function", "152",
    "Choose the correct marginal revenue at a given number of units.",
    scenes=[
        ("0:00-0:35", "Choose the correct answer. The total revenue from selling x units is three x squared plus thirty six x plus five rupees. The marginal revenue when x is fifteen is one hundred and sixteen, ninety six, ninety, or one hundred and twenty six. Pause and try it.",
         "$R(x) = 3x^2 + 36x + 5$ with options (A) $116$, (B) $96$, (C) $90$, (D) $126$."),
        ("0:35-1:15", "Differentiate the revenue. The marginal revenue is six x plus thirty six.",
         "$MR = 6x + 36$"),
        ("1:15-1:30", "Substitute fifteen and match the option. Pause and choose.",
         "$6(15) + 36$"),
        ("1:30-2:30", "Ninety plus thirty six is one hundred and twenty six. The correct choice is D.",
         "(D) $126$ ticked."),
    ],
    equations=[r"$MR = 6x + 36$"],
    example="Exercise 6.1 Q18",
    pauses=[
        ("0:35", "Try it. Find the marginal revenue function.",
         "$6x + 36$"),
        ("1:30", "Which option is the marginal revenue at $x = 15$?",
         "(D) $126$"),
    ],
    takeaway="Differentiate the total revenue and substitute; do not forget the constant term of the derivative.",
    minutes=2.5,
    post_check=[
        (r"For $R(x) = 5x^2 + 20x + 7$ rupees, find the marginal revenue at $x = 12$.", r"₹$140$ per unit"),
        (r"For $R(x) = 2x^2 + 11x$ rupees, find the marginal revenue at $x = 15$.", r"₹$71$ per unit"),
    ],
    summary="Differentiates a total revenue function and selects the option matching the marginal revenue at fifteen units.",
)

# ------------------------------------------------------------------ diagrams on questions
D_LADDER_Q = diagram(
    title="Ladder leaning against a wall",
    description="A vertical wall and level ground with a straight ladder of length 5 m leaning on the wall; the foot is 4 m from the wall and an arrow shows it being pulled away at 2 cm/s.",
    spec="White background. Draw a vertical wall on the left and horizontal ground to its right in INK (#2B2B2B), meeting with a small right angle square. Draw the ladder as a straight segment from the point 4 units right of the corner on the ground to the point 3 units above the corner on the wall (to scale). Label the ladder '5 m'. Below the ground mark the distance from the corner to the foot with a double headed arrow labelled '4 m'. Beside the wall mark the height from the ground to the top of the ladder with a double headed arrow labelled '?'. At the foot draw an arrow pointing right, away from the wall, labelled '2 cm/s'.",
    alt="A 5 metre ladder against a wall with its foot 4 metres out and moving away at 2 centimetres per second; the height is unknown.",
    checks=["The foot is farther from the corner than the top is high", "The arrow at the foot points away from the wall",
            "The height is shown only as a question mark"],
    must_not_show=["the height value 3 m", "the rate 8/3 cm/s", "any equation"],
    labels=["5 m", "4 m", "?", "2 cm/s"],
    reason="The relation between the ladder, the wall and the ground is spatial and a picture helps to set up the right triangle.",
    reason_codes=["SPATIAL_GEOMETRY"], diagram_type="geometry_figure",
)

D_LADDER_S = diagram(
    title="Ladder with both rates marked",
    description="The same ladder with the foot distance x = 4 m, the height y = 3 m, the outward rate 2 cm/s at the foot and the downward rate 8/3 cm/s at the top.",
    spec="White background. Same layout and scale as the question figure: wall on the left, ground to the right, ladder from (4, 0) to (0, 3), labelled '5 m'. Mark the ground distance with a double headed arrow labelled 'x = 4 m' and the wall height with a double headed arrow labelled 'y = 3 m' in ANSWER green (#009E73). At the foot draw an arrow pointing right labelled '2 cm/s' in INK. At the top draw an arrow pointing down along the wall in ANSWER green labelled '8/3 cm/s'.",
    alt="A right triangle formed by a 5 metre ladder, ground 4 metres and wall 3 metres, with the foot moving out and the top moving down.",
    checks=["The top arrow points downward", "3 squared plus 4 squared equals 5 squared", "The foot arrow points away from the wall"],
    must_not_show=["an upward arrow at the top"],
    labels=["5 m", "x = 4 m", "y = 3 m", "2 cm/s", "8/3 cm/s"],
    reason="The solution rests on the right triangle and on the two directions of motion.",
    reason_codes=["SPATIAL_GEOMETRY", "ANSWER_IS_FIGURE"], diagram_type="geometry_figure",
)

D_CONE_Q = diagram(
    title="Sand falling into a cone",
    description="A pipe above a cone shaped heap of sand on level ground, with the height h and base radius r marked, h equal to one sixth of r, and the sand arriving at 12 cubic cm per second.",
    spec="White background. Draw level ground in INK (#2B2B2B). On it draw a low cone: base drawn as a flat ellipse of semi width 6 units, apex 1 unit above the centre of the base. Above the apex draw a vertical pipe opening with a short dotted stream of sand falling to the apex. Mark the height from the centre of the base to the apex with a dashed segment labelled 'h' and a base radius with a segment labelled 'r'. Write 'h = r/6' beside the cone and '12 cm³/s' beside the stream.",
    alt="A pipe pouring sand onto a low cone whose height is one sixth of its base radius.",
    checks=["The base radius is six times the height", "The height is drawn from the centre of the base to the apex"],
    must_not_show=["a numerical value of the radius", "the rate of the height", "the relation V = 12πh³"],
    labels=["h", "r", "h = r/6", "12 cm³/s"],
    reason="A picture of the cone helps to keep the height and the radius apart.",
    reason_codes=["SPATIAL_GEOMETRY"], diagram_type="solid_3d",
)

D_CONE_S = diagram(
    title="Sand cone at height 4 cm",
    description="The sand cone at the instant when the height is 4 cm and the base radius 24 cm, with the volume rate 12 cubic cm per second and the height rate marked upward.",
    spec="White background. Same layout as the question figure. Label the dashed height 'h = 4 cm' and the base radius 'r = 6h = 24 cm' in ANSWER green (#009E73). Keep '12 cm³/s' beside the sand stream in INK. At the apex draw a short upward arrow in ANSWER green labelled 'dh/dt = 1/(48π) cm/s'.",
    alt="A cone of sand with height 4 cm and radius 24 cm, and the rate at which the height rises.",
    checks=["Radius 24 is six times height 4", "The rate arrow points upward"],
    must_not_show=["a radius value that is not 24 cm"],
    labels=["h = 4 cm", "r = 6h = 24 cm", "12 cm³/s", "dh/dt = 1/(48π) cm/s"],
    reason="The solution depends on the fixed shape r = 6h, which the figure shows at the instant.",
    reason_codes=["SPATIAL_GEOMETRY"], diagram_type="solid_3d",
)

D_CURVE_S = diagram(
    title="The two points on the curve",
    description="The curve 6y = x³ + 2 with the points (4, 11) and (−4, −31/3) marked, each with a short segment of slope 8 along the curve.",
    spec="White background. Draw axes in INK (#2B2B2B) with x from −5 to 5 and y from −14 to 14 (different unit lengths allowed), ticks at x = −4 and 4 and at y = 11 and y = −31/3. Plot y = (x³ + 2)/6 for x from −4.4 to 4.3 in INK. Mark the points (4, 11) and (−4, −31/3) with ANSWER green (#009E73) dots labelled '(4, 11)' and '(−4, −31/3)'. Through each dot draw a short straight segment of slope 8 in FOCUS pink (#CC79A7), tagged 'slope 8'.",
    alt="A cubic curve with two marked points at which its steepness is 8.",
    checks=["Both marked points satisfy 6y = x³ + 2", "At x = 4 and x = −4 the value of x²/2 is 8",
            "The curve rises everywhere"],
    must_not_show=["a tangent line equation"],
    labels=["x", "y", "−4", "4", "11", "−31/3", "(4, 11)", "(−4, −31/3)", "slope 8"],
    reason="The graph shows that the two answers are the two places where the curve has the required steepness.",
    reason_codes=["GRAPH_CHART"], diagram_type="function_graph",
)

# ------------------------------------------------------------------ questions
CHOOSE = "Choose the correct answer.\n"

QUESTIONS = [
    # solved examples
    q(qid="eg1", kind="example", page=148, level="easy",
      question=r"Find the rate of change of the area of a circle per second with respect to its radius $r$ when $r = 5$ cm.",
      steps=[r"The area $A$ of a circle with radius $r$ is $A = \pi r^2$.",
             r"The rate of change of the area with respect to the radius is $\frac{dA}{dr} = \frac{d}{dr}(\pi r^2) = 2\pi r$.",
             r"When $r = 5$ cm, $\frac{dA}{dr} = 10\pi$.",
             r"On units: $A$ is in square cm and $r$ in cm, so this rate is in square cm per cm of radius. The words 'per second' do not apply here, since no time enters."],
      answer=r"The area is changing at the rate of $10\pi$ square cm per cm of radius when $r = 5$ cm.",
      video=Q_EG1, verify=["eq(diff(pi*r**2, r).subs(r, 5), 10*pi)"]),
    q(qid="eg2", kind="example", page=148, level="medium",
      question=r"The volume of a cube is increasing at a rate of $9$ cubic centimetres per second. How fast is the surface area increasing when the length of an edge is $10$ centimetres?",
      steps=[r"Let $x$ be the length of an edge, $V$ the volume and $S$ the surface area. Then $V = x^3$ and $S = 6x^2$, where $x$ is a function of time $t$.",
             r"Given $\frac{dV}{dt} = 9$. By the chain rule, $9 = \frac{dV}{dt} = \frac{d}{dx}(x^3)\cdot\frac{dx}{dt} = 3x^2\frac{dx}{dt}$.",
             r"So $\frac{dx}{dt} = \frac{3}{x^2}$.",
             r"By the chain rule, $\frac{dS}{dt} = \frac{d}{dx}(6x^2)\cdot\frac{dx}{dt} = 12x\cdot\frac{3}{x^2} = \frac{36}{x}$.",
             r"When $x = 10$ cm, $\frac{dS}{dt} = 3.6$ square cm per second."],
      answer=r"The surface area is increasing at $3.6\ \text{cm}^2/\text{s}$.",
      video=Q_EG2,
      verify=["solve(3*10**2*a - 9, a) == [R(3, 100)]", "diff(6*x**2, x).subs(x, 10)*R(3, 100) == R(18, 5)"]),
    q(qid="eg3", kind="example", page=149, level="easy",
      question=r"A stone is dropped into a quiet lake and waves move in circles at a speed of $4$ cm per second. At the instant, when the radius of the circular wave is $10$ cm, how fast is the enclosed area increasing?",
      steps=[r"The area of a circle with radius $r$ is $A = \pi r^2$.",
             r"By the chain rule, $\frac{dA}{dt} = \frac{d}{dr}(\pi r^2)\cdot\frac{dr}{dt} = 2\pi r\frac{dr}{dt}$.",
             r"The waves move at $4$ cm per second, so $\frac{dr}{dt} = 4$.",
             r"When $r = 10$ cm, $\frac{dA}{dt} = 2\pi(10)(4) = 80\pi$."],
      answer=r"The enclosed area is increasing at $80\pi\ \text{cm}^2/\text{s}$.",
      video=Q_EG3, verify=["eq(diff(pi*(4*t)**2, t).subs(t, R(10, 4)), 80*pi)"]),
    q(qid="eg4", kind="example", page=149, level="medium",
      question=r"The length $x$ of a rectangle is decreasing at the rate of $3$ cm/minute and the width $y$ is increasing at the rate of $2$ cm/minute. When $x = 10$ cm and $y = 6$ cm, find the rates of change of" "\n"
               "(a) the perimeter and" "\n"
               "(b) the area of the rectangle.",
      steps=[r"The length is decreasing and the width is increasing, so $\frac{dx}{dt} = -3$ cm/min and $\frac{dy}{dt} = 2$ cm/min.",
             r"(a) The perimeter is $P = 2(x + y)$, so $\frac{dP}{dt} = 2\left(\frac{dx}{dt} + \frac{dy}{dt}\right) = 2(-3 + 2) = -2$ cm/min.",
             r"(b) The area is $A = xy$, so $\frac{dA}{dt} = \frac{dx}{dt}\cdot y + x\cdot\frac{dy}{dt}$.",
             r"With $x = 10$ and $y = 6$: $\frac{dA}{dt} = -3(6) + 10(2) = 2$ square cm per minute."],
      answer=r"(a) $\frac{dP}{dt} = -2$ cm/min: the perimeter is decreasing at $2$ cm/min. (b) $\frac{dA}{dt} = 2\ \text{cm}^2$ per minute: the area is increasing.",
      video=Q_EG4,
      verify=["diff(2*((10 - 3*t) + (6 + 2*t)), t) == -2", "diff((10 - 3*t)*(6 + 2*t), t).subs(t, 0) == 2"]),
    q(qid="eg5", kind="example", page=150, level="medium",
      question=r"The total cost $C(x)$ in Rupees, associated with the production of $x$ units of an item is given by" "\n"
               r"$C(x) = 0.005x^3 - 0.02x^2 + 30x + 5000$" "\n"
               "Find the marginal cost when $3$ units are produced, where by marginal cost we mean the instantaneous rate of change of total cost at any level of output.",
      steps=[r"Marginal cost is the rate of change of total cost with respect to the output.",
             r"$MC = \frac{dC}{dx} = 0.005(3x^2) - 0.02(2x) + 30 = 0.015x^2 - 0.04x + 30$.",
             r"When $x = 3$: $MC = 0.015(3^2) - 0.04(3) + 30 = 0.135 - 0.12 + 30 = 30.015$."],
      answer=r"The marginal cost is ₹$30.015$, that is ₹$30.02$ (nearly).",
      video=Q_EG5,
      verify=["diff(R(5, 1000)*x**3 - R(2, 100)*x**2 + 30*x + 5000, x).subs(x, 3) == R(30015, 1000)"]),
    q(qid="eg6", kind="example", page=150, level="easy",
      question=r"The total revenue in Rupees received from the sale of $x$ units of a product is given by $R(x) = 3x^2 + 36x + 5$. Find the marginal revenue, when $x = 5$, where by marginal revenue we mean the rate of change of total revenue with respect to the number of items sold at an instant.",
      steps=[r"Marginal revenue is the rate of change of total revenue with respect to the number of units sold.",
             r"$MR = \frac{dR}{dx} = 6x + 36$.",
             r"When $x = 5$: $MR = 6(5) + 36 = 66$."],
      answer=r"The marginal revenue is ₹$66$.",
      video=Q_EG6, verify=["diff(3*x**2 + 36*x + 5, x).subs(x, 5) == 66"]),

    # exercise 6.1
    q(qid="ex6.1.q1", kind="exercise", page=150, level="easy", assign="c",
      question=r"Find the rate of change of the area of a circle with respect to its radius $r$ when" "\n"
               r"(a) $r = 3$ cm" "\n"
               r"(b) $r = 4$ cm",
      steps=[r"The area is $A = \pi r^2$, so $\frac{dA}{dr} = 2\pi r$.",
             r"(a) At $r = 3$: $\frac{dA}{dr} = 6\pi$.",
             r"(b) At $r = 4$: $\frac{dA}{dr} = 8\pi$.",
             r"The units are square cm per cm of radius."],
      answer=r"(a) $6\pi$ square cm per cm. (b) $8\pi$ square cm per cm.",
      video=Q_E1, verify=["[diff(pi*r**2, r).subs(r, v) for v in (3, 4)] == [6*pi, 8*pi]"]),
    q(qid="ex6.1.q2", kind="exercise", page=150, level="medium", assign="b",
      question=r"The volume of a cube is increasing at the rate of $8\ \text{cm}^3/\text{s}$. How fast is the surface area increasing when the length of an edge is $12$ cm?",
      hints=[r"Write the volume and the surface area in terms of the edge $x$.",
             r"Differentiate the volume with respect to $t$. Which unknown rate can you solve for?",
             r"Put that rate into the derivative of the surface area, then use the edge length."],
      steps=[r"Let the edge be $x$ cm. Then $V = x^3$ and $S = 6x^2$.",
             r"$\frac{dV}{dt} = 3x^2\frac{dx}{dt} = 8$, so $\frac{dx}{dt} = \frac{8}{3x^2}$.",
             r"$\frac{dS}{dt} = 12x\frac{dx}{dt} = 12x\cdot\frac{8}{3x^2} = \frac{32}{x}$.",
             r"At $x = 12$: $\frac{dS}{dt} = \frac{32}{12} = \frac{8}{3}$."],
      answer=r"The surface area is increasing at $\frac{8}{3}\ \text{cm}^2/\text{s}$.",
      errors=[(r"$\frac{dS}{dt} = 12 \times 12 \times 8 = 1152$", r"$8$ is the rate of the volume, not of the edge. Find $\frac{dx}{dt}$ from $\frac{dV}{dt} = 3x^2\frac{dx}{dt}$ first."),
              (r"$\frac{dx}{dt} = \frac{8}{x^2}$", r"The derivative of $x^3$ is $3x^2$, so a factor $3$ belongs in the denominator.")],
      video=Q_E2,
      verify=["diff(x**3, x).subs(x, 12)*R(8, 432) == 8", "diff(6*x**2, x).subs(x, 12)*R(8, 432) == R(8, 3)"]),
    q(qid="ex6.1.q3", kind="exercise", page=150, level="easy", assign="b",
      question=r"The radius of a circle is increasing uniformly at the rate of $3$ cm/s. Find the rate at which the area of the circle is increasing when the radius is $10$ cm.",
      hints=[r"Which derivative is given, and which is asked?",
             r"Differentiate $A = \pi r^2$ with respect to $t$ using the chain rule.",
             r"Substitute the radius only after you have differentiated."],
      steps=[r"Let the radius be $r$ cm. Given $\frac{dr}{dt} = 3$.",
             r"$A = \pi r^2$, so $\frac{dA}{dt} = 2\pi r\frac{dr}{dt}$.",
             r"At $r = 10$: $\frac{dA}{dt} = 2\pi(10)(3) = 60\pi$."],
      answer=r"The area is increasing at $60\pi\ \text{cm}^2/\text{s}$.",
      errors=[(r"$20\pi$", r"That is $\frac{dA}{dr}$ at $r = 10$, a rate per cm of radius. Multiply by $\frac{dr}{dt} = 3$ to get a rate per second."),
              (r"$100\pi$", r"That is the area itself, not its rate of change.")],
      video=Q_E3, verify=["eq(diff(pi*(10 + 3*t)**2, t).subs(t, 0), 60*pi)"]),
    q(qid="ex6.1.q4", kind="exercise", page=150, level="easy", assign="c",
      question=r"An edge of a variable cube is increasing at the rate of $3$ cm/s. How fast is the volume of the cube increasing when the edge is $10$ cm long?",
      steps=[r"Let the edge be $x$ cm, with $\frac{dx}{dt} = 3$. The volume is $V = x^3$.",
             r"$\frac{dV}{dt} = 3x^2\frac{dx}{dt}$.",
             r"At $x = 10$: $\frac{dV}{dt} = 3(100)(3) = 900$."],
      answer=r"The volume is increasing at $900\ \text{cm}^3/\text{s}$.",
      video=Q_E4, verify=["eq(diff((10 + 3*t)**3, t).subs(t, 0), 900)"]),
    q(qid="ex6.1.q5", kind="exercise", page=150, level="easy", assign="c",
      question=r"A stone is dropped into a quiet lake and waves move in circles at the speed of $5$ cm/s. At the instant when the radius of the circular wave is $8$ cm, how fast is the enclosed area increasing?",
      steps=[r"Let the radius of the wave be $r$ cm. Given $\frac{dr}{dt} = 5$.",
             r"$A = \pi r^2$, so $\frac{dA}{dt} = 2\pi r\frac{dr}{dt}$.",
             r"At $r = 8$: $\frac{dA}{dt} = 2\pi(8)(5) = 80\pi$."],
      answer=r"The enclosed area is increasing at $80\pi\ \text{cm}^2/\text{s}$.",
      video=Q_E5, verify=["eq(diff(pi*(8 + 5*t)**2, t).subs(t, 0), 80*pi)"]),
    q(qid="ex6.1.q6", kind="exercise", page=151, level="easy", assign="c",
      question=r"The radius of a circle is increasing at the rate of $0.7$ cm/s. What is the rate of increase of its circumference?",
      steps=[r"The circumference is $C = 2\pi r$.",
             r"$\frac{dC}{dt} = 2\pi\frac{dr}{dt} = 2\pi(0.7) = 1.4\pi$.",
             r"The result does not depend on the radius."],
      answer=r"The circumference is increasing at $1.4\pi$ cm/s.",
      video=Q_E6, verify=["eq(diff(2*pi*(R(7, 10)*t), t), R(7, 5)*pi)"]),
    q(qid="ex6.1.q7", kind="exercise", page=151, level="medium", assign="b",
      question=r"The length $x$ of a rectangle is decreasing at the rate of $5$ cm/minute and the width $y$ is increasing at the rate of $4$ cm/minute. When $x = 8$ cm and $y = 6$ cm, find the rates of change of" "\n"
               "(a) the perimeter, and" "\n"
               "(b) the area of the rectangle.",
      hints=[r"Give each side rate its sign before using it.",
             r"Write $P$ and $A$ in terms of $x$ and $y$.",
             r"For the area, $x$ and $y$ both change, so use the product rule."],
      steps=[r"$\frac{dx}{dt} = -5$ cm/min and $\frac{dy}{dt} = 4$ cm/min.",
             r"(a) $P = 2(x + y)$, so $\frac{dP}{dt} = 2\left(\frac{dx}{dt} + \frac{dy}{dt}\right) = 2(-5 + 4) = -2$.",
             r"(b) $A = xy$, so $\frac{dA}{dt} = \frac{dx}{dt}y + x\frac{dy}{dt}$.",
             r"At $x = 8$, $y = 6$: $\frac{dA}{dt} = (-5)(6) + (8)(4) = -30 + 32 = 2$."],
      answer=r"(a) The perimeter is decreasing at $2$ cm/min. (b) The area is increasing at $2\ \text{cm}^2$ per minute.",
      errors=[(r"$\frac{dP}{dt} = 18$ cm/min", r"The length is decreasing, so $\frac{dx}{dt} = -5$, not $+5$."),
              (r"$\frac{dA}{dt} = \frac{dx}{dt}\cdot\frac{dy}{dt} = -20$", r"The derivative of a product is not the product of the derivatives. Use $\frac{dx}{dt}y + x\frac{dy}{dt}$.")],
      video=Q_E7,
      verify=["diff(2*((8 - 5*t) + (6 + 4*t)), t) == -2", "diff((8 - 5*t)*(6 + 4*t), t).subs(t, 0) == 2"]),
    q(qid="ex6.1.q8", kind="exercise", page=151, level="medium", assign="a",
      question=r"A balloon, which always remains spherical on inflation, is being inflated by pumping in $900$ cubic centimetres of gas per second. Find the rate at which the radius of the balloon increases when the radius is $15$ cm.",
      steps=[r"Let the radius be $r$ cm and the volume $V$ cubic cm. Then $V = \frac{4}{3}\pi r^3$.",
             r"Given $\frac{dV}{dt} = 900$. By the chain rule, $\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}$.",
             r"At $r = 15$: $900 = 4\pi(225)\frac{dr}{dt} = 900\pi\frac{dr}{dt}$.",
             r"So $\frac{dr}{dt} = \frac{1}{\pi}$."],
      answer=r"The radius is increasing at $\frac{1}{\pi}$ cm/s.",
      video=Q_E8,
      verify=["eq(diff((3375 + 900*t/(R(4, 3)*pi))**R(1, 3), t).subs(t, 0), 1/pi)",
              "eq(diff(R(4, 3)*pi*r**3, r).subs(r, 15)*(1/pi), 900)"]),
    q(qid="ex6.1.q9", kind="exercise", page=151, level="easy", assign="b",
      question=r"A balloon, which always remains spherical has a variable radius. Find the rate at which its volume is increasing with the radius when the latter is $10$ cm.",
      hints=[r"The words 'with the radius' tell you which variable to differentiate with respect to.",
             r"Write the volume of a sphere in terms of $r$.",
             r"Differentiate, then put in the radius. Think about the units."],
      steps=[r"The volume of a sphere of radius $r$ cm is $V = \frac{4}{3}\pi r^3$.",
             r"The rate of change of the volume with respect to the radius is $\frac{dV}{dr} = 4\pi r^2$.",
             r"At $r = 10$: $\frac{dV}{dr} = 400\pi$.",
             r"This is measured in cubic cm per cm of radius."],
      answer=r"The volume is increasing at $400\pi$ cubic cm per cm of radius.",
      errors=[(r"$\frac{4000\pi}{3}$", r"That is the volume itself at $r = 10$. Differentiate with respect to $r$ first."),
              (r"$400\pi$ cubic cm per second", r"No time is involved. The rate is per cm of radius.")],
      video=Q_E9, verify=["eq(diff(R(4, 3)*pi*r**3, r).subs(r, 10), 400*pi)"]),
    q(qid="ex6.1.q10", kind="exercise", page=151, level="hard", assign="a",
      question=r"A ladder $5$ m long is leaning against a wall. The bottom of the ladder is pulled along the ground, away from the wall, at the rate of $2$ cm/s. How fast is its height on the wall decreasing when the foot of the ladder is $4$ m away from the wall?",
      steps=[r"Let the foot of the ladder be $x$ m from the wall and the top be $y$ m above the ground. Then $x^2 + y^2 = 25$ at every instant.",
             r"When $x = 4$: $y = \sqrt{25 - 16} = 3$.",
             r"Differentiate with respect to $t$: $2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0$, so $\frac{dy}{dt} = -\frac{x}{y}\frac{dx}{dt}$.",
             r"The ratio $\frac{x}{y}$ of two lengths has no unit, so $\frac{dy}{dt}$ comes out in the unit of $\frac{dx}{dt}$, which is $2$ cm/s.",
             r"$\frac{dy}{dt} = -\frac{4}{3}\times 2 = -\frac{8}{3}$ cm/s. The negative sign shows that the height is decreasing."],
      answer=r"The height on the wall is decreasing at $\frac{8}{3}$ cm/s.",
      video=Q_E10, q_diagram=D_LADDER_Q, s_diagram=D_LADDER_S,
      verify=["eq(diff(sqrt(25 - (4 + R(2, 100)*t)**2), t).subs(t, 0)*100, -R(8, 3))"]),
    q(qid="ex6.1.q11", kind="exercise", page=151, level="medium", assign="a",
      question=r"A particle moves along the curve $6y = x^3 + 2$. Find the points on the curve at which the $y$-coordinate is changing $8$ times as fast as the $x$-coordinate.",
      steps=[r"The condition is $\frac{dy}{dt} = 8\frac{dx}{dt}$.",
             r"Differentiate $6y = x^3 + 2$ with respect to $t$: $6\frac{dy}{dt} = 3x^2\frac{dx}{dt}$.",
             r"Substituting the condition: $48\frac{dx}{dt} = 3x^2\frac{dx}{dt}$. The particle is moving, so $\frac{dx}{dt} \ne 0$, and $x^2 = 16$.",
             r"So $x = 4$ or $x = -4$.",
             r"For $x = 4$: $6y = 66$, so $y = 11$. For $x = -4$: $6y = -62$, so $y = -\frac{31}{3}$."],
      answer=r"The points are $(4, 11)$ and $\left(-4, -\frac{31}{3}\right)$.",
      video=Q_E11, s_diagram=D_CURVE_S,
      verify=["sorted(solve(x**2/2 - 8, x)) == [-4, 4]", "[R(v**3 + 2, 6) for v in (4, -4)] == [11, R(-31, 3)]",
              "[diff((x**3 + 2)/6, x).subs(x, v) for v in (4, -4)] == [8, 8]"]),
    q(qid="ex6.1.q12", kind="exercise", page=151, level="easy", assign="b",
      question=r"The radius of an air bubble is increasing at the rate of $\frac{1}{2}$ cm/s. At what rate is the volume of the bubble increasing when the radius is $1$ cm?",
      hints=[r"What solid is a bubble, and what is its volume formula?",
             r"Differentiate the volume with respect to $t$; do not forget $\frac{dr}{dt}$.",
             r"Put in $r$ and $\frac{dr}{dt}$ at the instant."],
      steps=[r"The bubble is a sphere: $V = \frac{4}{3}\pi r^3$.",
             r"$\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}$.",
             r"At $r = 1$ with $\frac{dr}{dt} = \frac{1}{2}$: $\frac{dV}{dt} = 4\pi(1)\left(\frac{1}{2}\right) = 2\pi$."],
      answer=r"The volume is increasing at $2\pi\ \text{cm}^3/\text{s}$.",
      errors=[(r"$4\pi$", r"That is $\frac{dV}{dr}$ at $r = 1$. Multiply by $\frac{dr}{dt} = \frac{1}{2}$."),
              (r"$\frac{\pi}{6}$", r"You put the rate $\frac{1}{2}$ in place of the radius in the volume formula. Differentiate first, then use $r = 1$.")],
      video=Q_E12, verify=["eq(diff(R(4, 3)*pi*(1 + t/2)**3, t).subs(t, 0), 2*pi)"]),
    q(qid="ex6.1.q13", kind="exercise", page=151, level="medium", assign="b",
      question=r"A balloon, which always remains spherical, has a variable diameter $\frac{3}{2}(2x + 1)$. Find the rate of change of its volume with respect to $x$.",
      hints=[r"The volume formula needs the radius, not the diameter.",
             r"Write $V$ as a function of $x$ only.",
             r"Differentiate with the chain rule: the bracket $2x + 1$ has its own derivative."],
      steps=[r"The diameter is $\frac{3}{2}(2x + 1)$, so the radius is $r = \frac{3}{4}(2x + 1)$.",
             r"$V = \frac{4}{3}\pi r^3 = \frac{4}{3}\pi\cdot\frac{27}{64}(2x + 1)^3 = \frac{9\pi}{16}(2x + 1)^3$.",
             r"$\frac{dV}{dx} = \frac{9\pi}{16}\cdot 3(2x + 1)^2\cdot 2$.",
             r"So $\frac{dV}{dx} = \frac{27\pi}{8}(2x + 1)^2$."],
      answer=r"$\frac{dV}{dx} = \frac{27\pi}{8}(2x + 1)^2$",
      errors=[(r"$27\pi(2x + 1)^2$", r"You used the diameter as the radius. Halve it first."),
              (r"$\frac{27\pi}{16}(2x + 1)^2$", r"The derivative of $2x + 1$ is $2$. Include that factor.")],
      video=Q_E13, verify=["eq(diff(R(4, 3)*pi*(R(3, 4)*(2*x + 1))**3, x), R(27, 8)*pi*(2*x + 1)**2)"]),
    q(qid="ex6.1.q14", kind="exercise", page=151, level="hard", assign="a",
      question=r"Sand is pouring from a pipe at the rate of $12\ \text{cm}^3/\text{s}$. The falling sand forms a cone on the ground in such a way that the height of the cone is always one-sixth of the radius of the base. How fast is the height of the sand cone increasing when the height is $4$ cm?",
      steps=[r"Let the radius be $r$ cm and the height $h$ cm. Given $h = \frac{r}{6}$, so $r = 6h$.",
             r"$V = \frac{1}{3}\pi r^2 h = \frac{1}{3}\pi(36h^2)h = 12\pi h^3$.",
             r"$\frac{dV}{dt} = 36\pi h^2\frac{dh}{dt}$, and $\frac{dV}{dt} = 12$.",
             r"At $h = 4$: $12 = 36\pi(16)\frac{dh}{dt} = 576\pi\frac{dh}{dt}$.",
             r"So $\frac{dh}{dt} = \frac{1}{48\pi}$."],
      answer=r"The height of the cone is increasing at $\frac{1}{48\pi}$ cm/s.",
      video=Q_E14, q_diagram=D_CONE_Q, s_diagram=D_CONE_S,
      verify=["eq(diff(R(1, 3)*pi*(6*h)**2*h, h).subs(h, 4)*R(1, 48)/pi, 12)"]),
    q(qid="ex6.1.q15", kind="exercise", page=151, level="medium", assign="b",
      question=r"The total cost $C(x)$ in Rupees associated with the production of $x$ units of an item is given by" "\n"
               r"$C(x) = 0.007x^3 - 0.003x^2 + 15x + 4000$." "\n"
               "Find the marginal cost when $17$ units are produced.",
      hints=[r"What does marginal cost measure?",
             r"Differentiate each term of $C(x)$ separately.",
             r"Substitute $x = 17$ into the derivative, and keep the decimals exact."],
      steps=[r"$MC = \frac{dC}{dx} = 0.021x^2 - 0.006x + 15$.",
             r"At $x = 17$: $MC = 0.021(289) - 0.006(17) + 15$.",
             r"$= 6.069 - 0.102 + 15 = 20.967$."],
      answer=r"The marginal cost is ₹$20.967$, that is about ₹$20.97$.",
      errors=[(r"$C(17) = 4288.524$", r"That is the total cost. Marginal cost is the derivative of the total cost."),
              (r"$21.171$", r"The middle term of the derivative is negative: subtract $0.102$.")],
      video=Q_E15,
      verify=["diff(R(7, 1000)*x**3 - R(3, 1000)*x**2 + 15*x + 4000, x).subs(x, 17) == R(20967, 1000)"]),
    q(qid="ex6.1.q16", kind="exercise", page=151, level="easy", assign="c",
      question=r"The total revenue in Rupees received from the sale of $x$ units of a product is given by" "\n"
               r"$R(x) = 13x^2 + 26x + 15$." "\n"
               "Find the marginal revenue when $x = 7$.",
      steps=[r"$MR = \frac{dR}{dx} = 26x + 26$.",
             r"At $x = 7$: $MR = 26(7) + 26 = 208$."],
      answer=r"The marginal revenue is ₹$208$.",
      video=Q_E16, verify=["diff(13*x**2 + 26*x + 15, x).subs(x, 7) == 208"]),
    q(qid="ex6.1.q17", kind="exercise", page=151, level="easy", assign="b",
      question=CHOOSE +
               r"The rate of change of the area of a circle with respect to its radius $r$ at $r = 6$ cm is" "\n"
               r"(A) $10\pi$" "\n" r"(B) $12\pi$" "\n" r"(C) $8\pi$" "\n" r"(D) $11\pi$",
      hints=[r"Write the area as a function of the radius.",
             r"Differentiate with respect to $r$.",
             r"Evaluate your derivative at the given radius before looking at the options."],
      steps=[r"$A = \pi r^2$, so $\frac{dA}{dr} = 2\pi r$.",
             r"At $r = 6$: $\frac{dA}{dr} = 12\pi$ (square cm per cm of radius).",
             r"So the correct option is (B)."],
      answer=r"(B) $12\pi$",
      errors=[(r"(A) $10\pi$", r"This is the value at $r = 5$. Use $r = 6$ in $2\pi r$."),
              (r"$36\pi$", r"That is the area at $r = 6$, not its rate of change.")],
      video=Q_E17, verify=["eq(diff(pi*r**2, r).subs(r, 6), 12*pi)"]),
    q(qid="ex6.1.q18", kind="exercise", page=152, level="easy", assign="c",
      question=CHOOSE +
               r"The total revenue in Rupees received from the sale of $x$ units of a product is given by" "\n"
               r"$R(x) = 3x^2 + 36x + 5$. The marginal revenue, when $x = 15$ is" "\n"
               r"(A) $116$" "\n" r"(B) $96$" "\n" r"(C) $90$" "\n" r"(D) $126$",
      steps=[r"$MR = \frac{dR}{dx} = 6x + 36$.",
             r"At $x = 15$: $MR = 6(15) + 36 = 126$.",
             r"So the correct option is (D)."],
      answer=r"(D) $126$",
      video=Q_E18, verify=["diff(3*x**2 + 36*x + 5, x).subs(x, 15) == 126"]),
]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name="Calculus as a Key to Change", sections=["6.1"], kind="framing",
        summary="Why the derivative matters beyond calculation, and the kinds of question this chapter answers with it.",
        concepts=[
            concept(
                name="Why Study Rates of Change?", role="hook", pages="147", videos=[V101], diagrams=[I_WHY],
                refs=["Introduction"], key_terms=["derivative", "rate of change", "turning point"],
                blocks=[
                    ("hook", r"Water pours into a funnel shaped like a cone, point downwards, at a perfectly steady rate. Does the water level also rise at a steady speed?" "\n"
                             "If it does not, how could we say how fast it rises at one particular moment?"),
                    ("text", "You have learnt to differentiate composite functions, inverse trigonometric functions, implicit functions, exponential functions and logarithmic functions. This chapter puts the derivative to work in engineering, science, social science and many other fields."),
                    ("text", "In this chapter the derivative will help us to:\n"
                             "find the rate of change of quantities;\n"
                             "find the intervals on which a function is increasing or decreasing;\n"
                             "find turning points on the graph of a function, which lead us to the points where a function takes a largest or smallest value (locally)."),
                    ("history", "This chapter opens with a line from the mathematician Whitehead: \"With the Calculus as a key, Mathematics can be successfully applied to the explanation of the course of Nature.\""),
                    ("text", "The road ahead: rates of change, increasing and decreasing functions, maxima and minima, and then real problems in which something has to be made as large or as small as possible."),
                ],
            ),
        ],
    ),
    topic(
        name="What You Already Know", sections=["6.1"],
        objective="Recall the derivative rules and measure formulas that every rate of change problem uses.",
        summary="A short revision of derivative rules, implicit differentiation and the measure formulas of common shapes.",
        concepts=[
            concept(
                name="Derivatives and Measures to Recall", role="recall", pages="147", videos=[V102], diagrams=[I_TOOLS],
                key_terms=["chain rule", "product rule", "implicit differentiation", "mensuration"],
                blocks=[
                    ("recall", "Rates of change reuse ideas that you already have. Refresh them before you start."),
                    ("text", "Derivative rules:\n"
                             r"Power rule: $\frac{d}{dx}(x^n) = nx^{n-1}$." "\n"
                             r"Product rule: $(uv)' = u'v + uv'$." "\n"
                             r"Chain rule: if $y = f(u)$ and $u = g(x)$, then $\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}$."),
                    ("text", r"Implicit differentiation: when $x$ and $y$ are tied by an equation, differentiate both sides and treat $y$ as a function of $x$. For $x^2 + y^2 = 36$ this gives $2x + 2y\frac{dy}{dx} = 0$."),
                    ("formula", "Measures used in this chapter:\n"
                                r"Circle of radius $r$: area $A = \pi r^2$, circumference $C = 2\pi r$." "\n"
                                r"Rectangle with sides $x$ and $y$: area $xy$, perimeter $2(x + y)$." "\n"
                                r"Cube of edge $a$: volume $a^3$, surface area $6a^2$." "\n"
                                r"Sphere of radius $r$: volume $\frac{4}{3}\pi r^3$, surface area $4\pi r^2$." "\n"
                                r"Right circular cone of radius $r$ and height $h$: volume $\frac{1}{3}\pi r^2 h$."),
                    ("text", "Two facts about shapes: in a right triangle the squares of the two shorter sides add up to the square of the hypotenuse, and similar triangles have proportional sides."),
                    ("note", r"Answers are left in terms of $\pi$ unless a question gives a value to use for it."),
                ],
            ),
        ],
    ),
    topic(
        name="The Derivative as a Rate of Change", sections=["6.2"],
        objective="Explain what the derivative of one quantity with respect to another measures, in general and at a point.",
        summary="Average rates over shrinking intervals lead to the derivative as the rate of change of one quantity with respect to another.",
        concepts=[
            concept(
                name="Zooming In on an Average Rate", role="explore", pages="147",
                objective="Compare average rates of change over shrinking intervals and estimate the rate at one value.",
                bloom="Analyse", videos=[V103], diagrams=[I_AVERAGE],
                key_terms=["average rate of change", "limit"],
                blocks=[
                    ("explore", r"A square metal plate has side $x$ cm, so its area is $y = x^2$ square cm. Let the side change from $3$ cm to $3 + h$ cm." "\n"
                                r"The average rate of change of the area with respect to the side is $\frac{(3 + h)^2 - 9}{h}$ square cm per cm." "\n"
                                r"Compute it for $h = 1$, $h = 0.5$, $h = 0.1$ and $h = 0.01$. Then try $h = -0.1$ and $h = -0.01$. Record the six values in a table."),
                    ("predict", r"Before you finish the table: which single number will the average rates close in on as $h$ gets near $0$? Check: the six values are $7$, $6.5$, $6.1$, $6.01$, $5.9$ and $5.99$. Each equals $6 + h$, so they close in on $6$."),
                    ("text", "Questions to settle in your notebook:\n"
                             "What are the units of each average rate?\n"
                             "Did time appear anywhere in your calculation?\n"
                             "Would you get the same limit if the side were shrinking towards $3$ cm rather than growing from it?"),
                    ("text", r"The number that the average rates approach is $\lim_{h \to 0}\frac{(3 + h)^2 - 3^2}{h}$. You already know this limit: it is the derivative of $x^2$ at $x = 3$."),
                ],
            ),
            concept(
                name="Rate of Change at a Point", role="formalise", pages="147",
                objective="State what a derivative and its value at a point measure, and give the correct units.",
                bloom="Understand", videos=[V104], diagrams=[I_POINT], refs=["D: rate of change"],
                misconceptions=["MC2"],
                key_terms=["rate of change", "derivative at a point", "units"],
                blocks=[
                    ("text", r"By the derivative $\frac{ds}{dt}$ we mean the rate of change of the distance $s$ with respect to the time $t$. The same meaning carries over to any two quantities."),
                    ("definition", r"Whenever one quantity $y$ varies with another quantity $x$, satisfying some rule $y = f(x)$, then $\frac{dy}{dx}$ (or $f'(x)$) represents the rate of change of $y$ with respect to $x$." "\n"
                                   r"Further, $\left.\frac{dy}{dx}\right]_{x = x_0}$ (or $f'(x_0)$) represents the rate of change of $y$ with respect to $x$ at $x = x_0$."),
                    ("text", r"In plain words, $f'(x_0)$ tells you how many units $y$ changes for each unit of change in $x$, right at $x = x_0$. It is the limit of the average rates: $f'(x_0) = \lim_{h \to 0}\frac{f(x_0 + h) - f(x_0)}{h}$."),
                    ("note", r"Units: $\frac{dy}{dx}$ is measured in units of $y$ per unit of $x$. If an area in square cm is differentiated with respect to a radius in cm, the rate is in square cm per cm of radius. A rate is 'per second' only when the variable you differentiate with respect to is time in seconds."),
                    ("teaching_example", r"Partly worked. A cube of edge $a$ cm has volume $V = a^3$ cubic cm. Find the rate of change of $V$ with respect to $a$ at $a = 4$." "\n"
                                         r"Step 1: $\frac{dV}{da} = $ ____." "\n"
                                         r"Step 2: at $a = 4$ this equals ____." "\n"
                                         "Step 3: the units are ____ per ____.\n"
                                         r"Check: $\frac{dV}{da} = 3a^2$, which is $48$ at $a = 4$, measured in cubic cm per cm of edge."),
                    ("watch_for", r"Differentiate first, then substitute. If you put $a = 4$ into $a^3$ first, you get the constant $64$, whose derivative is $0$. A single value of $V$ says nothing about how $V$ is changing."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg1"], summary="The rate of change of the area of a circle with respect to its radius."),
    qtopic(group="Exercise 6.1", qids=["ex6.1.q1"], summary="Rates of change of the area of a circle with respect to its radius."),
    topic(
        name="Related Rates and the Chain Rule", sections=["6.2"],
        objective="Relate the time rates of two linked quantities by the chain rule and use the relation to find an unknown rate.",
        summary="Two quantities that change with time have rates linked by the chain rule, which gives a routine for finding an unknown rate.",
        concepts=[
            concept(
                name="Two Quantities on One Clock", role="explore", pages="147 to 148",
                objective="Observe how the time rates of two linked quantities differ as time passes.",
                bloom="Analyse", videos=[V105], diagrams=[I_CLOCK],
                key_terms=["related quantities", "time rate"],
                blocks=[
                    ("explore", r"A square patch of paint spreads on a wall. After $t$ seconds its side is $x = 1 + 2t$ cm and its area is $y = x^2$ square cm." "\n"
                                r"Make a table of $x$ and $y$ for $t = 0, 1, 2, 3, 4$. Then write the gain in $x$ and the gain in $y$ during each second."),
                    ("predict", r"The side gains the same amount in every second. Will the area also gain the same amount in every second? Check: no. The side gains $2$ cm each second, but the area gains $8$, $16$, $24$ and then $32$ square cm."),
                    ("text", r"Now look at one instant, $t = 2$. Find three numbers: $\frac{dx}{dt}$ from $x = 1 + 2t$, $\frac{dy}{dx}$ from $y = x^2$, and $\frac{dy}{dt}$ from $y = (1 + 2t)^2$." "\n"
                             "How are the three numbers connected? Write your guess as an equation before you read on."),
                    ("explore", r"After writing your guess, open the tool Linked Rates on One Clock. Test the guess on growing shapes at several instants, then find the equation that stays true for a sliding ladder."),
                ],
            ),
            concept(
                name="The Chain Rule Links the Rates", role="derive", pages="147 to 148",
                objective="Derive the relation between the rates of two quantities that depend on a common variable.",
                bloom="Understand", videos=[V106], diagrams=[I_CHAIN], refs=["Derivation: related rates"],
                misconceptions=["MC1"],
                key_terms=["chain rule", "related rates", "parameter"],
                blocks=[
                    ("text", r"Suppose that two variables $x$ and $y$ are both varying with respect to another variable $t$: $x = f(t)$ and $y = g(t)$. Suppose also that $y$ can be regarded as a function of $x$."),
                    ("derivation", r"Step 1. A change in $t$ changes $x$, and the change in $x$ changes $y$. By the chain rule, $\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}$." "\n"
                                   r"Step 2. If $\frac{dx}{dt} \ne 0$, we may divide both sides by $\frac{dx}{dt}$."),
                    ("formula", r"$\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$, provided $\frac{dx}{dt} \ne 0$."),
                    ("text", r"So the rate of change of $y$ with respect to $x$ can be calculated from the rate of change of $y$ and that of $x$, both with respect to $t$." "\n"
                             r"Read the relation both ways. If you know the two time rates, divide to get $\frac{dy}{dx}$. If you know $\frac{dy}{dx}$ and $\frac{dx}{dt}$, multiply to get $\frac{dy}{dt}$."),
                    ("remark", r"The condition $\frac{dx}{dt} \ne 0$ is needed because we divide by this rate. At an instant when $x$ is momentarily not changing, the quotient has no meaning."),
                    ("teaching_example", r"Partly worked. Let $x = t^2 + 1$ and $y = t^3$." "\n"
                                         r"Step 1: $\frac{dx}{dt} = $ ____ and $\frac{dy}{dt} = $ ____." "\n"
                                         r"Step 2: at $t = 2$ these equal ____ and ____." "\n"
                                         r"Step 3: so $\frac{dy}{dx} = $ ____ at $t = 2$." "\n"
                                         r"Check: $\frac{dx}{dt} = 2t = 4$, $\frac{dy}{dt} = 3t^2 = 12$ and $\frac{dy}{dx} = \frac{12}{4} = 3$."),
                    ("watch_for", r"$\frac{dA}{dr}$ and $\frac{dA}{dt}$ are different rates. For a square of side $s = 7$ cm with the side growing at $3$ cm per second: $\frac{dA}{ds} = 14$ square cm per cm, but $\frac{dA}{dt} = 14 \times 3 = 42$ square cm per second."),
                ],
            ),
            concept(
                name="A Routine for Related Rates", role="apply", pages="148 to 149",
                objective="Solve a related rates problem by relating the quantities, differentiating with respect to time and then substituting the instant.",
                bloom="Apply", videos=[V107], diagrams=[I_ROUTINE], misconceptions=["MC2"],
                key_terms=["related rates", "instant", "units"],
                blocks=[
                    ("text", "A routine that works:\n"
                             "1. Name each changing quantity and give it a unit.\n"
                             r"2. Write what is given and what is asked as derivatives with respect to $t$." "\n"
                             "3. Write an equation connecting the quantities that is true at every instant.\n"
                             r"4. Differentiate both sides with respect to $t$, using the chain rule." "\n"
                             "5. Only now put in the values at the instant.\n"
                             "6. State the answer with units, and say whether the quantity is increasing or decreasing."),
                    ("note", "Sometimes the rate you need is not given directly. Find it first from another equation. For example, to get the rate of a surface area you may first have to find the rate of a length from the rate of a volume."),
                    ("teaching_example", r"Partly worked. The side $x$ of an equilateral triangle increases at $2$ cm per second. How fast is its area increasing when the side is $6$ cm?" "\n"
                                         r"Step 1: the area is $A = \frac{\sqrt{3}}{4}x^2$ and $\frac{dx}{dt} = $ ____." "\n"
                                         r"Step 2: $\frac{dA}{dt} = $ ____ $\times \frac{dx}{dt}$." "\n"
                                         r"Step 3: at $x = 6$, $\frac{dA}{dt} = $ ____." "\n"
                                         r"Check: $\frac{dx}{dt} = 2$, $\frac{dA}{dt} = \frac{\sqrt{3}}{2}x\frac{dx}{dt}$, and at $x = 6$ it is $6\sqrt{3}$ square cm per second."),
                    ("watch_for", r"Do not substitute the value of the instant before differentiating. For a cube $V = x^3$, putting $x = 2$ first gives $V = 8$, a constant with derivative $0$, yet the volume of a growing cube is changing at that instant."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg2", "eg3"], summary="Rates for a growing cube and for a circular wave on a lake."),
    qtopic(group="Exercise 6.1", qids=["ex6.1.q2", "ex6.1.q3", "ex6.1.q4", "ex6.1.q5", "ex6.1.q6"],
           summary="Related rates for cubes, circles and circular waves."),
    topic(
        name="Rising and Falling Quantities", sections=["6.2"],
        objective="Interpret the sign of a rate and combine several signed rates correctly.",
        summary="What a positive or negative derivative means, and how rates of opposite sign combine in the perimeter and area of a rectangle.",
        concepts=[
            concept(
                name="What the Sign of a Rate Says", role="understand", pages="149",
                objective="Interpret the sign of a derivative as increase or decrease of a quantity.",
                bloom="Understand", videos=[V108], diagrams=[I_SIGN], refs=["Note: sign of dy/dx"],
                misconceptions=["MC3"],
                key_terms=["increasing", "decreasing", "sign of a rate"],
                blocks=[
                    ("text", r"A candle burns down. Its height is $h = 20 - 0.5t$ cm after $t$ minutes. Here $\frac{dh}{dt} = -0.5$ cm per minute. The minus sign records that the height falls as time passes."),
                    ("note", r"$\frac{dy}{dx}$ is positive if $y$ increases as $x$ increases, and is negative if $y$ decreases as $x$ increases."),
                    ("text", r"So a decreasing quantity has a negative rate. When a question says that a length $x$ is decreasing at $4$ cm per second, write $\frac{dx}{dt} = -4$." "\n"
                             "When you report an answer in words, say 'decreasing at' followed by a positive number, or give the rate of change with its negative sign. Do not use both, or the two negatives will confuse the meaning."),
                    ("watch_for", r"One side of a rectangle shrinks at $7$ cm per second and the other grows at $2$ cm per second. Then $\frac{dP}{dt} = 2(-7 + 2) = -10$ cm per second. Writing $2(7 + 2) = 18$ ignores the sign and gets even the direction wrong."),
                ],
            ),
            concept(
                name="Several Lengths Changing at Once", role="apply", pages="149",
                objective="Combine two or more changing lengths into one rate by using the sum and product rules.",
                bloom="Apply", videos=[V109], diagrams=[I_SEVERAL], misconceptions=["MC3"],
                key_terms=["perimeter", "area", "product rule"],
                blocks=[
                    ("text", r"When a quantity is built from several changing lengths, differentiate the whole formula with respect to $t$. Each length brings its own rate, with its own sign."),
                    ("formula", r"For a rectangle with sides $x$ and $y$:" "\n"
                                r"Perimeter $P = 2(x + y)$ gives $\frac{dP}{dt} = 2\left(\frac{dx}{dt} + \frac{dy}{dt}\right)$." "\n"
                                r"Area $A = xy$ gives $\frac{dA}{dt} = \frac{dx}{dt}\cdot y + x\cdot\frac{dy}{dt}$."),
                    ("text", r"Why the area rate has two terms: in a short time the area changes by a strip along each side. Each strip has area equal to one side times the small change in the other, and there is also a tiny corner piece. Dividing by the time taken and letting it shrink to zero, the corner piece contributes nothing and the two strips give the two terms of the product rule."),
                    ("remark", "The perimeter rate does not involve the present sides at all. The area rate does, because each side rate is multiplied by the other side. So the two answers can differ greatly, even in sign."),
                    ("teaching_example", r"Partly worked. A rectangle has length $x$ increasing at $3$ cm per minute and width $y$ decreasing at $1$ cm per minute. Take the instant $x = 12$, $y = 5$." "\n"
                                         r"Step 1: $\frac{dx}{dt} = $ ____ and $\frac{dy}{dt} = $ ____." "\n"
                                         r"Step 2: $\frac{dP}{dt} = $ ____." "\n"
                                         r"Step 3: $\frac{dA}{dt} = $ ____." "\n"
                                         r"Check: $\frac{dx}{dt} = 3$, $\frac{dy}{dt} = -1$, $\frac{dP}{dt} = 2(3 - 1) = 4$ cm per minute and $\frac{dA}{dt} = 3(5) + 12(-1) = 3$ square cm per minute."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg4"], summary="The perimeter and area of a rectangle with one side shrinking and one growing."),
    qtopic(group="Exercise 6.1", qids=["ex6.1.q7"], summary="Signed rates for the perimeter and area of a rectangle."),
    topic(
        name="Rates in Solids, Shapes and Curves", sections=["6.2"],
        objective="Set up the equation that links the variables of a solid, a right triangle or a curve and find the required rate.",
        summary="Spheres, links supplied by the Pythagoras theorem or a fixed proportion, and points moving along curves.",
        concepts=[
            concept(
                name="Spheres and Variable Diameters", role="apply", pages="150 to 151",
                objective="Relate the rate of change of the volume of a sphere to that of its radius, with respect to time or another variable.",
                bloom="Apply", videos=[V110], diagrams=[I_SPHERE],
                key_terms=["sphere", "radius", "diameter"],
                blocks=[
                    ("formula", r"$V = \frac{4}{3}\pi r^3$ gives $\frac{dV}{dt} = 4\pi r^2\frac{dr}{dt}$."),
                    ("explore", r"Before you read on, open the tool Vessel Shape and Level Speed. Commit to a graph of water level against time for a steady pour, then reshape the walls and find out what sets the speed of the level."),
                    ("text", r"The factor $4\pi r^2$ is the surface area of the sphere. Use the relation in either direction: if $\frac{dr}{dt}$ is known, multiply to get $\frac{dV}{dt}$; if gas is pumped in at a known rate $\frac{dV}{dt}$, then $\frac{dr}{dt} = \frac{1}{4\pi r^2}\cdot\frac{dV}{dt}$." "\n"
                             "So the same inflow makes a small balloon swell quickly and a large one slowly."),
                    ("text", r"The variable need not be time. If the radius depends on another variable $x$, then $\frac{dV}{dx} = \frac{dV}{dr}\cdot\frac{dr}{dx} = 4\pi r^2\frac{dr}{dx}$. If you are given a diameter, halve it before using the formula."),
                    ("teaching_example", r"Partly worked. The radius of a sphere is $r = x^2 + 1$ cm." "\n"
                                         r"Step 1: $\frac{dr}{dx} = $ ____." "\n"
                                         r"Step 2: $\frac{dV}{dx} = 4\pi r^2\frac{dr}{dx} = $ ____." "\n"
                                         r"Step 3: at $x = 1$ this is ____." "\n"
                                         r"Check: $\frac{dr}{dx} = 2x$, $\frac{dV}{dx} = 8\pi x(x^2 + 1)^2$, which is $32\pi$ at $x = 1$."),
                    ("watch_for", "Read carefully whether a length is a radius or a diameter, and whether the rate asked is with respect to time or with respect to another variable."),
                ],
            ),
            concept(
                name="Let the Geometry Link the Variables", role="apply", pages="151",
                objective="Use the Pythagoras theorem or a fixed proportion to connect two changing lengths before differentiating.",
                bloom="Apply", videos=[V111], diagrams=[I_LINK],
                key_terms=["Pythagoras theorem", "similar triangles", "cone"],
                blocks=[
                    ("text", "Many problems give only one rate. The second quantity is tied to the first by the shape itself. Find that tie."),
                    ("text", r"A rod of fixed length $L$ slides against a wall. If its foot is $x$ from the wall and its top is $y$ above the floor, then $x^2 + y^2 = L^2$ at every instant." "\n"
                             r"Differentiating: $2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0$, so $\frac{dy}{dt} = -\frac{x}{y}\cdot\frac{dx}{dt}$. The minus sign says that when $x$ increases, $y$ decreases."),
                    ("text", r"A cone that keeps its shape has a fixed ratio of radius to height. Use it to write the volume $\frac{1}{3}\pi r^2 h$ in one variable before differentiating. For example, if $h = 4r$, then $V = \frac{4}{3}\pi r^3$."),
                    ("note", r"In $\frac{dy}{dt} = -\frac{x}{y}\cdot\frac{dx}{dt}$ the ratio $\frac{x}{y}$ has no unit when $x$ and $y$ are measured in the same unit. So $\frac{dy}{dt}$ comes out in whatever unit $\frac{dx}{dt}$ has."),
                    ("teaching_example", r"Partly worked. A rod $13$ m long leans on a wall. Its foot, $5$ m from the wall, slides away at $0.5$ m per second." "\n"
                                         r"Step 1: $x^2 + y^2 = $ ____." "\n"
                                         r"Step 2: at $x = 5$, $y = $ ____." "\n"
                                         r"Step 3: $\frac{dy}{dt} = $ ____." "\n"
                                         r"Check: $x^2 + y^2 = 169$, $y = 12$, and $\frac{dy}{dt} = -\frac{5}{12}(0.5) = -\frac{5}{24}$, so the top slides down at $\frac{5}{24}$ m per second."),
                    ("watch_for", "The length of the rod is a constant, but the two distances are not. Differentiate the linking equation with the distances still as letters, and put in their values afterwards."),
                ],
            ),
            concept(
                name="A Point Moving along a Curve", role="apply", pages="151",
                objective="Relate the rates of the coordinates of a point moving on a curve and locate the points with a given ratio of rates.",
                bloom="Analyse", videos=[V112], diagrams=[I_CURVE],
                key_terms=["coordinates", "moving point", "ratio of rates"],
                blocks=[
                    ("text", r"A particle moves on the curve $y = f(x)$. Both coordinates depend on time, and the chain rule gives $\frac{dy}{dt} = f'(x)\cdot\frac{dx}{dt}$."),
                    ("property", r"So $f'(x)$ tells how many times as fast $y$ changes compared with $x$. To find where $y$ changes $k$ times as fast as $x$, put $\frac{dy}{dt} = k\frac{dx}{dt}$. When $\frac{dx}{dt} \ne 0$, this means $f'(x) = k$. Then find $y$ from the equation of the curve."),
                    ("teaching_example", r"Partly worked. On $y = x^2 + 1$, where does $y$ change $6$ times as fast as $x$?" "\n"
                                         r"Step 1: $\frac{dy}{dt} = $ ____ $\times \frac{dx}{dt}$." "\n"
                                         r"Step 2: setting this factor equal to $6$ gives $x = $ ____." "\n"
                                         r"Step 3: then $y = $ ____." "\n"
                                         r"Check: the factor is $2x$, so $x = 3$ and $y = 10$: the point $(3, 10)$."),
                    ("watch_for", r"An equation such as $x^2 = 9$ has two roots. Keep every root that fits the question, and give whole points, not only the values of $x$."),
                ],
            ),
        ],
    ),
    qtopic(group="Exercise 6.1",
           qids=["ex6.1.q8", "ex6.1.q9", "ex6.1.q10", "ex6.1.q11", "ex6.1.q12", "ex6.1.q13", "ex6.1.q14"],
           summary="Related rates for balloons and bubbles, a sliding ladder, a particle on a curve and a cone of sand."),
    topic(
        name="Rates in Business: Marginal Quantities", sections=["6.2"],
        objective="Explain marginal cost and marginal revenue as derivatives and compute them.",
        summary="The cost of one more unit leads to the definitions of marginal cost and marginal revenue.",
        concepts=[
            concept(
                name="The Cost of One More Unit", role="explore", pages="150",
                objective="Compare the cost of producing one more unit with the derivative of the total cost.",
                bloom="Analyse", videos=[V113], diagrams=[I_NEXT],
                key_terms=["total cost", "extra cost"],
                blocks=[
                    ("explore", r"The total cost of making $x$ chairs in a workshop is $C(x) = 0.1x^2 + 50x + 400$ rupees." "\n"
                                r"Compute the cost of the next chair, $C(21) - C(20)$, and also $C'(20)$. Repeat at the larger level: $C(101) - C(100)$ and $C'(100)$."),
                    ("predict", r"How close will the derivative be to the cost of the next chair? Check: at $20$ chairs the next one costs ₹$54.10$ and $C'(20) = 54$. At $100$ chairs it costs ₹$70.10$ and $C'(100) = 70$."),
                    ("text", "Questions to think about: why do the two numbers differ by a little? What shape would the graph of the total cost need for them to be exactly equal?"),
                ],
            ),
            concept(
                name="Marginal Cost and Marginal Revenue", role="formalise", pages="150",
                objective="State the meanings of marginal cost and marginal revenue and compute them from given functions.",
                bloom="Apply", videos=[V114], diagrams=[I_MARGINAL], refs=["D: marginal cost and revenue"],
                key_terms=["marginal cost", "marginal revenue", "output"],
                blocks=[
                    ("definition", r"Marginal cost is the instantaneous rate of change of total cost at any level of output. If $C(x)$ is the total cost of producing $x$ units, then marginal cost $MC = \frac{dC}{dx}$."),
                    ("definition", r"Marginal revenue is the rate of change of total revenue with respect to the number of items sold at an instant. If $R(x)$ is the total revenue from $x$ units, then marginal revenue $MR = \frac{dR}{dx}$."),
                    ("text", r"Both are rates with respect to a number of units, not with respect to time. When $C$ and $R$ are in rupees, $MC$ and $MR$ are in rupees per unit. To differentiate, $x$ is treated as a variable that can change continuously."),
                    ("text", r"In plain words, $MC$ at a level of output estimates the extra cost of making about one more unit there, and $MR$ estimates the extra revenue from selling about one more unit."),
                    ("note", r"A constant term in $C(x)$ is a cost that does not depend on the output. It disappears on differentiating, so it never affects the marginal cost."),
                    ("teaching_example", r"Partly worked. The total revenue is $R(x) = 40x - 0.5x^2$ rupees." "\n"
                                         r"Step 1: $MR = $ ____." "\n"
                                         r"Step 2: at $x = 10$, $MR = $ ____." "\n"
                                         r"Check: $MR = 40 - x$, which is ₹$30$ per unit at $x = 10$."),
                    ("watch_for", r"Marginal cost is not the total cost at that level. Differentiate $C(x)$ first, and only then put in the number of units."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg5", "eg6"], summary="Marginal cost and marginal revenue from given total functions."),
    qtopic(group="Exercise 6.1", qids=["ex6.1.q15", "ex6.1.q16", "ex6.1.q17", "ex6.1.q18"],
           summary="Marginal cost, marginal revenue and two multiple choice questions on rates."),
    topic(
        name="Look Back: Rates of Change", sections=["6.2"],
        objective="Summarise the ideas about rates of change and test yourself against common mistakes.",
        summary="Key ideas, three common mistakes with counter examples, and a self check.",
        concepts=[
            concept(
                name="Key Ideas on Rates of Change", role="reflect", pages="147 to 152", videos=[V115], diagrams=[I_KEY],
                misconceptions=["MC1", "MC2", "MC3"],
                key_terms=["rate of change", "chain rule", "marginal cost", "marginal revenue"],
                blocks=[
                    ("summary", r"If $y = f(x)$, then $\frac{dy}{dx} = f'(x)$ is the rate of change of $y$ with respect to $x$, and $f'(x_0)$ is that rate at $x = x_0$." "\n"
                                r"If $x$ and $y$ depend on $t$, then $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$ provided $\frac{dx}{dt} \ne 0$." "\n"
                                r"A positive rate means the quantity increases as the variable increases; a negative rate means it decreases." "\n"
                                r"Marginal cost is $\frac{dC}{dx}$ and marginal revenue is $\frac{dR}{dx}$." "\n"
                                "In related rates problems: relate, differentiate, then substitute."),
                    ("watch_for", r"Mistake: the rate of change of an area with respect to a side is the same as its rate with respect to time." "\n"
                                  r"Counter example: for $A = s^2$ at $s = 7$, $\frac{dA}{ds} = 14$. If $s$ grows at $3$ cm per second, $\frac{dA}{dt} = 42$ square cm per second."),
                    ("watch_for", r"Mistake: the value at the instant may be substituted before differentiating." "\n"
                                  r"Counter example: putting $x = 2$ into $V = x^3$ first gives the constant $8$ and the derivative $0$, although $\frac{dV}{dt} = 3x^2\frac{dx}{dt} = 12\frac{dx}{dt}$ at that instant."),
                    ("watch_for", r"Mistake: the sign of the rate of a decreasing quantity can be ignored." "\n"
                                  r"Counter example: with one side shrinking at $7$ cm per second and the other growing at $2$ cm per second, $\frac{dP}{dt} = 2(-7 + 2) = -10$, not $18$."),
                    ("checklist", "I can say what a derivative measures, and in which units.\n"
                                  "I can link the rates of two quantities by the chain rule.\n"
                                  "I can set up and solve a related rates problem, substituting the instant last.\n"
                                  "I can give each rate its correct sign and read the sign of an answer.\n"
                                  "I can find marginal cost and marginal revenue."),
                ],
            ),
        ],
    ),
]

TEXT = "TEXT_SUFFICIENT: all the information is in the words"
ALGEBRA = "LATEX_ARITHMETIC: differentiation and arithmetic only"

MODULE = module(
    mid="M1", title="Rate of Change of Quantities", short="Rates of Change", sections="6.1, 6.2", pages="147 to 152",
    summary="The derivative as a rate of change, rates linked by the chain rule, the meaning of the sign of a rate, related rates problems on shapes and curves, and marginal cost and marginal revenue.",
    objectives=[
        r"State what $\frac{dy}{dx}$ and its value at a point measure, with correct units.",
        r"Derive and use $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$ for quantities that depend on a common variable.",
        "Interpret the sign of a rate and handle increasing and decreasing quantities together.",
        "Solve related rates problems on circles, cubes, spheres, cones, right triangles and curves.",
        "Find marginal cost and marginal revenue from total cost and total revenue functions.",
    ],
    success=[
        "I can say what a given derivative measures and give its units.",
        "I can write the equation linking two quantities and differentiate it with respect to time.",
        "I can find an unknown rate and say whether the quantity is increasing or decreasing.",
        "I can compute a marginal cost or a marginal revenue.",
    ],
    minutes=270,
    recall=[
        (r"Differentiate $y = (3x - 2)^4$ with respect to $x$.", r"$12(3x - 2)^3$", "the chapter on continuity and differentiability"),
        (r"If $y = u^2$ and $u$ depends on $s$, write $\frac{dy}{ds}$.", r"$2u\frac{du}{ds}$", "the chapter on continuity and differentiability"),
        (r"Differentiate $xy = 12$ with respect to $x$ and find $\frac{dy}{dx}$ for $x \ne 0$.", r"$\frac{dy}{dx} = -\frac{y}{x}$", "the chapter on continuity and differentiability"),
        (r"Write the volume of a cone of base radius $r$ and height $h$.", r"$\frac{1}{3}\pi r^2 h$", "Class 10"),
    ],
    progression={
        "Hook": ("A funnel filled at a steady rate whose level does not rise steadily.", "Video C6-V101"),
        "Recall": ("The prerequisites card, a warm up video and four quick retrieval questions.", "Video C6-V102; recall questions"),
        "Explore": ("Average rates over shrinking steps, a spreading square patch and the cost of one more unit.", "Cards: Zooming In on an Average Rate, Two Quantities on One Clock, The Cost of One More Unit"),
        "Understand": ("The meaning of a derivative as a rate and of the sign of a rate.", "Videos C6-V104 and C6-V108"),
        "Formalise": ("Rate of change and its value at a point; marginal cost and marginal revenue.", "Cards: Rate of Change at a Point, Marginal Cost and Marginal Revenue"),
        "Derive and Prove": ("The chain rule relation between rates, with its condition.", "Video C6-V106; card The Chain Rule Links the Rates"),
        "Apply": ("A routine for related rates, then solved examples on circles, cubes, rectangles and costs.", "Examples 1 to 6; videos C6-V151 to C6-V156"),
        "Practise": ("Every question of the exercise on rates of change, with hints and feedback on the guided ones.", "Exercise 6.1 questions 1 to 18; videos C6-V157 to C6-V174"),
        "Challenge": ("The sliding ladder, the particle on a cubic curve and the sand cone.", "Exercise 6.1 questions 10, 11 and 14"),
        "Reflect": ("Key ideas, three common mistakes with counter examples and a self check.", "Video C6-V115; Look Back card"),
    },
    misconceptions=["MC1", "MC2", "MC3"],
    topics=TOPICS,
    questions=QUESTIONS,
    diagram_decisions={
        "eg1": ("none", "none", TEXT),
        "eg2": ("none", "none", ALGEBRA),
        "eg3": ("none", "none", TEXT),
        "eg4": ("none", "none", TEXT),
        "eg5": ("none", "none", ALGEBRA),
        "eg6": ("none", "none", ALGEBRA),
        "ex6.1.q1": ("none", "none", TEXT),
        "ex6.1.q2": ("none", "none", ALGEBRA),
        "ex6.1.q3": ("none", "none", TEXT),
        "ex6.1.q4": ("none", "none", TEXT),
        "ex6.1.q5": ("none", "none", TEXT),
        "ex6.1.q6": ("none", "none", TEXT),
        "ex6.1.q7": ("none", "none", TEXT),
        "ex6.1.q8": ("none", "none", TEXT),
        "ex6.1.q9": ("none", "none", TEXT),
        "ex6.1.q10": ("optional", "required", "SPATIAL_GEOMETRY: the wall, ground and ladder form a right triangle; the solution adds the height and both directions of motion"),
        "ex6.1.q11": ("none", "optional", "GRAPH_CHART: the text solution is complete; a graph of the two points with slope 8 aids understanding"),
        "ex6.1.q12": ("none", "none", TEXT),
        "ex6.1.q13": ("none", "none", ALGEBRA),
        "ex6.1.q14": ("optional", "required", "SPATIAL_GEOMETRY: a cone whose height and radius keep a fixed ratio; the solution shows the cone at the instant"),
        "ex6.1.q15": ("none", "none", ALGEBRA),
        "ex6.1.q16": ("none", "none", ALGEBRA),
        "ex6.1.q17": ("none", "none", TEXT),
        "ex6.1.q18": ("none", "none", ALGEBRA),
    },
)
