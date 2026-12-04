# -*- coding: utf-8 -*-
"""Class 12, Chapter 6, Module 6: Mixed revision of application of derivatives, and the chapter summary."""
from dsl import module, topic, qtopic, concept, q, video, concept_image, diagram


def L(*lines):
    return "\n".join(lines)


SOLVED = "Solved examples and problem-solving methods"
RECAP = "Concept recap and misconception correction"
MODEL = "Applications and mathematical modelling"

BG = (" White background, 16:9, ink #2B2B2B for all text and lines unless a colour is named. "
      "No people and no decoration.")

# =========================================================================================== concept images
I_METHOD = concept_image(
    title="The wording points to the derivative tool",
    description="Six rows that join a phrase met in a question to the derivative method that answers it.",
    spec="At the top centre a blue #0072B2 box: What is asked? Below it six rows of equal height. Each row has a "
         "left box with an orange #E69F00 outline (the phrase), a grey #6B7280 arrow pointing right and a right box "
         "with a green #009E73 outline (the method). Row 1: how fast, at what rate; differentiate with respect to "
         "time. Row 2: increasing or decreasing; sign of f′ on each interval. Row 3: local maxima, minima, "
         "inflexion; critical points, then a derivative test. Row 4: absolute maximum or minimum on [a, b]; compare "
         "values at critical points and end points. Row 5: largest or smallest in a situation; one variable, its "
         "domain, then a test. Row 6: prove a property from f′; use a theorem and give each reason." + BG,
    labels=["What is asked?", "how fast, at what rate", "differentiate with respect to time",
            "increasing or decreasing", "sign of f′ on each interval", "local maxima, minima, inflexion",
            "critical points, then a derivative test", "absolute maximum or minimum on [a, b]",
            "compare values at critical points and end points", "largest or smallest in a situation",
            "one variable, its domain, then a test", "prove a property from f′",
            "use a theorem and give each reason"],
    context=r"The method list of the card: related rates use the chain rule; monotonicity uses the sign of $f'$; "
            r"local extrema use critical points; absolute extrema on a closed interval use the working rule.",
    alt="Chart that links the phrase used in a mixed question to the derivative method that answers it.",
    checks=["There are exactly six phrase and method rows.", "Each phrase is joined only to the method on its own row."],
    must_not_show=["any particular function or any numerical answer"])

I_RATES = concept_image(
    title="One equation links the three rates",
    description="Two straight roads meeting at right angles, a car on each, the distance between the cars, and the "
                "linking equation with its derivative.",
    spec="Left two thirds: a point named crossing at the lower left. A horizontal road runs east from it and a "
         "vertical road runs north. A small blue #0072B2 square on the eastern road is car A; a small orange #E69F00 "
         "square on the northern road is car B. Mark the distance from the crossing to car A as x (blue) and from "
         "the crossing to car B as y (orange). Join the two cars by a straight segment in focus colour #CC79A7 "
         "labelled z. A small right angle mark at the crossing. A blue arrow on car A points east (away from the "
         "crossing) with the note dx/dt > 0. An orange arrow on car B points south (towards the crossing) with the "
         "note dy/dt < 0. Right third, two lines in boxes: z² = x² + y², and under it, in green #009E73, "
         "z dz/dt = x dx/dt + y dy/dt." + BG,
    labels=["crossing", "car A", "car B", "x", "y", "z", "dx/dt > 0", "dy/dt < 0", "z² = x² + y²",
            "z dz/dt = x dx/dt + y dy/dt"],
    context=r"By Pythagoras $z^2 = x^2 + y^2$; differentiating with respect to $t$ and halving gives "
            r"$z\frac{dz}{dt} = x\frac{dx}{dt} + y\frac{dy}{dt}$. A length that grows has a positive rate and a "
            r"length that shrinks has a negative rate.",
    alt="Two cars on perpendicular roads with the distance between them and the equation that links the rates.",
    checks=["The right angle is at the crossing.", "The arrow of car B points towards the crossing.",
            "No numerical value is shown."],
    must_not_show=["any speed, distance or computed rate as a number"])

I_BRANCHES = concept_image(
    title="Increasing on each branch, not on the union",
    description="The graph of minus one over x with its two rising branches and one point on each branch.",
    spec="Coordinate axes with x from −4 to 4 and y from −4 to 4, equal scales, ticks at every integer, labels x, y "
         "and O. Plot y = −1/x: the left branch for x from −4 to −0.25 in blue #0072B2 and the right branch for x "
         "from 0.25 to 4 in orange #E69F00. The y axis is a grey #6B7280 dashed asymptote. Mark with focus colour "
         "#CC79A7 dots the points (−1, 1) on the left branch and (1, −1) on the right branch, each labelled with its "
         "coordinates. Write y = −1/x near the top right. Under the left branch region write increasing here, and "
         "above the right branch region write increasing here too. In a green #009E73 box at the bottom: "
         "f(−1) is greater than f(1)." + BG,
    labels=["x", "y", "O", "y = −1/x", "(−1, 1)", "(1, −1)", "increasing here", "increasing here too",
            "f(−1) is greater than f(1)"],
    context=r"For $f(x) = -\frac{1}{x}$, $f'(x) = \frac{1}{x^2} > 0$ on $(-\infty, 0)$ and on $(0, \infty)$. "
            r"But $f(-1) = 1 > f(1) = -1$, so $f$ is not increasing on the union of the two intervals.",
    alt="Both branches of y equals minus one over x rise, yet the value at minus one exceeds the value at one.",
    checks=["Both branches rise from left to right.", "The point (−1, 1) is higher than the point (1, −1).",
            "The two branches are not joined across x = 0."],
    must_not_show=["a line joining the two branches"])

I_ELLIPSE = concept_image(
    title="One angle describes every inscribed rectangle",
    description="An ellipse with two different rectangles inscribed in it, one wide and low and one narrow and tall, "
                "each fixed by the angle of its first quadrant corner.",
    spec="Axes with x from −6 to 6 and y from −4 to 4, equal scales. Draw the ellipse x²/25 + y²/9 = 1 in ink. "
         "Mark −5, 5 on the x axis and −3, 3 on the y axis. Rectangle 1 in blue #0072B2 with corners "
         "(±4.70, ±1.03), wide and low. Rectangle 2 in orange #E69F00 with corners (±1.71, ±2.82), narrow and tall. "
         "Both rectangles have sides parallel to the axes and all four corners on the ellipse. On the first "
         "quadrant corner of each rectangle put a focus colour #CC79A7 dot; label the dot of rectangle 2 as "
         "P (5 cos θ, 3 sin θ). Under the picture write 0 < θ < π/2 and the equation x²/25 + y²/9 = 1." + BG,
    labels=["x", "y", "O", "−5", "5", "−3", "3", "P (5 cos θ, 3 sin θ)", "0 < θ < π/2", "x²/25 + y²/9 = 1"],
    context=r"The point $(5\cos\theta, 3\sin\theta)$ lies on $\frac{x^2}{25} + \frac{y^2}{9} = 1$ for every $\theta$. "
            r"Corner values used: $\theta = 20^\circ$ gives $(4.70, 1.03)$ and $\theta = 70^\circ$ gives $(1.71, 2.82)$.",
    alt="Two rectangles of different shape inscribed in the same ellipse, each set by one angle.",
    checks=["All eight corners lie on the ellipse.", "Neither rectangle is the one of largest area."],
    must_not_show=["the area of any rectangle", "the rectangle of largest area"])

I_SUMMARY = concept_image(
    title="The chapter results at a glance",
    description="Five panels holding the results on rates, monotonic behaviour, local extrema, absolute extrema and "
                "applied problems.",
    spec="Five rounded panels of equal style: three in a top row and two in a bottom row, each with a heading and its "
         "lines. Panel 1, blue #0072B2, heading Rates: dy/dx is the rate of y with respect to x; dy/dx = (dy/dt) / "
         "(dx/dt) if dx/dt ≠ 0. Panel 2, orange #E69F00, heading Rise and fall: f′ ≥ 0: increasing; f′ ≤ 0: "
         "decreasing; f′ = 0: constant. Panel 3, focus #CC79A7, heading Local extrema: critical point: f′ = 0 or no "
         "derivative; f′ from + to −: maximum; f′ from − to +: minimum; f′ = 0, f″ < 0: maximum; f′ = 0, f″ > 0: "
         "minimum. Panel 4, green #009E73, heading On [a, b]: critical points and end points; compare the values of f. "
         "Panel 5, grey #6B7280, heading Applied problems: one variable and its domain; test the critical point; "
         "answer with units." + BG,
    labels=["Rates", "dy/dx is the rate of y with respect to x", "dy/dx = (dy/dt) / (dx/dt) if dx/dt ≠ 0",
            "Rise and fall", "f′ ≥ 0: increasing", "f′ ≤ 0: decreasing", "f′ = 0: constant", "Local extrema",
            "critical point: f′ = 0 or no derivative", "f′ from + to −: maximum", "f′ from − to +: minimum",
            "f′ = 0, f″ < 0: maximum", "f′ = 0, f″ > 0: minimum", "On [a, b]", "critical points and end points",
            "compare the values of f", "Applied problems", "one variable and its domain", "test the critical point",
            "answer with units"],
    context=r"Results of the summary sheet. The sign conditions assume $f$ continuous on $[a, b]$ and "
            r"differentiable on $(a, b)$. The first derivative test needs $f$ continuous at the critical point; the "
            r"second derivative test fails when $f''(c) = 0$.",
    alt="Summary panels for rates of change, increasing and decreasing functions, local and absolute extrema and "
        "applied problems.",
    checks=["There are exactly five panels.", "The signs in each test are as listed."],
    must_not_show=["a claim that f′ = 0 always gives a maximum or a minimum"])

I_MAP = concept_image(
    title="How the uses of the derivative connect",
    description="A concept map of seven links that start at the derivative and end at applied maximum and minimum "
                "problems.",
    spec="Seven horizontal links stacked from top to bottom. Each link is a left box with a blue #0072B2 outline, a "
         "grey #6B7280 arrow pointing right with its verb written on it, and a right box with a green #009E73 outline. "
         "Link 1: derivative, measures, rate of change. Link 2: chain rule, links, related rates in time. Link 3: sign "
         "of the derivative, decides, increasing or decreasing. Link 4: critical points, are candidates for, local "
         "maxima and minima. Link 5: derivative tests, classify, a critical point. Link 6: critical points and end "
         "points, give, absolute maximum and minimum. Link 7: a word problem as one function, is solved by, its "
         "maximum or minimum on the domain." + BG,
    labels=["derivative", "measures", "rate of change", "chain rule", "links", "related rates in time",
            "sign of the derivative", "decides", "increasing or decreasing", "critical points", "are candidates for",
            "local maxima and minima", "derivative tests", "classify", "a critical point",
            "critical points and end points", "give", "absolute maximum and minimum", "a word problem as one function",
            "is solved by", "its maximum or minimum on the domain"],
    context=r"The seven relations of the chapter concept map. Candidates for local extrema are meant for interior "
            r"points of the domain.",
    alt="Concept map from the derivative through rates, monotonic behaviour and extrema to applied problems.",
    checks=["There are exactly seven links.", "Each verb sits on the arrow of its own link."],
    must_not_show=["any link that is not in the list"])

# =========================================================================================== card videos
V601 = video(
    vid="C6-V601", title="Which derivative tool does this question need?",
    concept="Choosing a method in a mixed question on derivatives", pages="147 to 186",
    objective="Match the wording of a mixed question to the derivative method that answers it.",
    category=RECAP,
    scenes=[
        ("0:00-0:40", "Four short questions use the same kind of formula, yet each one asks for something different. "
         "Before any working, decide the first line you would write for each.",
         r"(i) A square's side grows at $2$ cm per second: how fast is its area growing at side $5$ cm? (ii) Where is "
         r"$x^2 - 8x$ increasing? (iii) Greatest value of $x^2 - 8x$ on $[0, 10]$? (iv) Greatest area of a rectangle "
         r"of perimeter $36$?"),
        ("0:40-1:40", "The words how fast mean time. Write the area in terms of the side, differentiate with respect "
         "to time, and only then put in the side of this instant.",
         r"After the pause: $A = s^2$, $\frac{dA}{dt} = 2s\frac{ds}{dt} = 2(5)(2) = 20$ square cm per second."),
        ("1:40-2:25", "Increasing asks only for the sign of the derivative. Find where it vanishes and read the sign "
         "on each side.",
         r"$f'(x) = 2x - 8$; negative for $x < 4$, positive for $x > 4$; increasing on $(4, \infty)$."),
        ("2:25-3:25", "A greatest value on a closed interval is a comparison of a short list of values. Make the list "
         "before you compare.",
         r"After the pause: $f(0) = 0$, $f(4) = -16$, $f(10) = 20$; greatest value $20$ at the end point $x = 10$."),
        ("3:25-4:25", "A greatest area in a situation needs a model first. One side fixes the other, so the area is a "
         "function of one variable with its own domain.",
         r"$A(x) = x(18 - x)$, $0 < x < 18$; $A'(x) = 18 - 2x$ changes from positive to negative at $x = 9$; "
         r"greatest area $81$."),
        ("4:25-5:00", "Whatever the method, finish in the words of the question. Say whether you owe a rate, an "
         "interval, a point or a value, and attach the unit.",
         "Four labels on the board: rate, interval, value at a point, best value of a model."),
    ],
    equations=[r"$\frac{dA}{dt} = 2s\frac{ds}{dt}$", r"$A(x) = x(18 - x)$"],
    examples=["none: concept only"],
    pauses=[("0:40", "For each of the four questions, name the first step you would take.",
             "Differentiate with respect to time; find the sign of the derivative; list critical points and end "
             "points; write the area as a function of one variable."),
            ("2:25", r"Which values of $x^2 - 8x$ must be compared on $[0, 10]$?", r"The values at $x = 0$, $4$ and $10$")],
    takeaway="The wording decides the tool: a rate, a sign, a list of values or a one variable model.", minutes=5,
    post_check=[(r"On which interval is $x^2 - 6x$ increasing?", r"$(3, \infty)$"),
                (r"What is the greatest value of $x^2 - 4x$ on $[0, 5]$?", r"$5$")],
    summary="Four look alike questions are sorted by their wording into a rate of change, a sign test, a comparison "
            "on a closed interval and an applied model. Each method is carried to its answer on a small example.")

V602 = video(
    vid="C6-V602", title="Rates that pull in opposite directions",
    concept="Related rates through one linking equation, with signs", pages="177 to 181",
    objective="Differentiate a linking equation with respect to time when one quantity grows and another shrinks.",
    category=MODEL,
    scenes=[
        ("0:00-0:40", "A rectangle is changing shape. Its length is twelve centimetres and growing at five "
         "centimetres per second. Its width is five centimetres and shrinking at twelve centimetres per second. What is "
         "its diagonal doing at this instant? Guess first.",
         r"Rectangle with length $x = 12$, width $y = 5$, diagonal $z$; an outward arrow on the length, an inward "
         r"arrow on the width."),
        ("0:40-1:30", "Write one equation that is true at every instant, not only at this one. Pythagoras does that "
         "job. Differentiate it with respect to time and the chain rule puts a rate beside every variable.",
         r"After the pause: $z^2 = x^2 + y^2$, so $z\frac{dz}{dt} = x\frac{dx}{dt} + y\frac{dy}{dt}$."),
        ("1:30-2:20", "Now translate the words into signs. Growing gives a positive rate, shrinking gives a negative "
         "one. Only now do we put in the numbers of the instant.",
         r"$\frac{dx}{dt} = 5$, $\frac{dy}{dt} = -12$, $x = 12$, $y = 5$, $z = 13$."),
        ("2:20-3:10", "The two contributions are equal and opposite. So at this instant the diagonal is neither "
         "growing nor shrinking, although both sides are changing.",
         r"After the pause: $13\frac{dz}{dt} = 12(5) + 5(-12) = 0$, so $\frac{dz}{dt} = 0$."),
        ("3:10-4:00", "Try losing the minus sign: you would get a diagonal growing at more than nine centimetres per "
         "second. And putting the numbers in before differentiating would leave only constants.",
         r"Wrong line crossed out: $13\frac{dz}{dt} = 60 + 60$. Second wrong line crossed out: differentiate "
         r"$z^2 = 144 + 25$."),
    ],
    equations=[r"$z^2 = x^2 + y^2$", r"$z\frac{dz}{dt} = x\frac{dx}{dt} + y\frac{dy}{dt}$"],
    examples=["none: concept only"],
    pauses=[("0:40", "Write an equation linking the length, the width and the diagonal that holds at every instant.",
             r"$z^2 = x^2 + y^2$"),
            ("2:20", r"Find $\frac{dz}{dt}$ at this instant.", r"$\frac{dz}{dt} = 0$")],
    takeaway="Link, differentiate, then substitute, and give every shrinking quantity a negative rate.", minutes=4,
    post_check=[(r"If $x^2 + y^2 = 100$ and $\frac{dx}{dt} = 3$ when $x = 6$ and $y = 8$, find $\frac{dy}{dt}$.",
                 r"$-\frac{9}{4}$"),
                (r"A rectangle has $x = 4$, $y = 3$ with $\frac{dx}{dt} = 1$ and $\frac{dy}{dt} = 2$. Find the rate "
                 r"of change of its diagonal.", r"$2$")],
    summary="The diagonal of a rectangle with one side growing and the other shrinking is studied through the "
            "Pythagoras relation. The signs of the rates decide the answer.")

V603 = video(
    vid="C6-V603", title="Separate intervals need separate statements",
    concept="Reporting intervals of increase and decrease", pages="177 to 186",
    objective="Decide when two intervals of increase may or may not be joined.",
    category=RECAP,
    scenes=[
        ("0:00-0:40", "Here is a function whose derivative is positive wherever the function is defined. So is it "
         "simply an increasing function? Decide before we test it.",
         r"$f(x) = -\frac{1}{x}$, $x \ne 0$; $f'(x) = \frac{1}{x^2} > 0$."),
        ("0:40-1:30", "Increasing on a set means that a larger input never gives a smaller output, for every pair "
         "taken from the set. Choose one point from each side of zero and the promise breaks.",
         r"After the pause: $f(-1) = 1$ and $f(1) = -1$, so $-1 < 1$ but $f(-1) > f(1)$."),
        ("1:30-2:20", "The sign test works on one interval on which the function is continuous. Zero is a gap, so "
         "we write two statements and join them with the word and.",
         r"Increasing on $(-\infty, 0)$ and on $(0, \infty)$; the union symbol crossed out."),
        ("2:20-3:20", "Now the opposite situation. This derivative has a squared factor. Which of its two zeros "
         "really separates different behaviour?",
         r"$g'(x) = (x - 2)^2 (x + 1)$."),
        ("3:20-4:00", "The squared factor does not change sign, and the function is continuous at two. So the pieces "
         "on both sides of two may be joined: one interval of increase.",
         r"After the pause: sign of $g'$ is $-$ for $x < -1$, $+$ for $-1 < x < 2$ and for $x > 2$; $g$ decreases on "
         r"$(-\infty, -1)$ and increases on $(-1, \infty)$."),
    ],
    equations=[r"$f(x) = -\frac{1}{x}$", r"$g'(x) = (x - 2)^2 (x + 1)$"],
    examples=["none: concept only"],
    pauses=[("0:40", "Find two inputs, one negative and one positive, that show the function is not increasing on "
             "its whole domain.", r"For example $-1$ and $1$: $f(-1) = 1 > f(1) = -1$."),
            ("3:20", r"At which zero of $g'$ does the sign change?", r"Only at $x = -1$")],
    takeaway="Join intervals only across a point of continuity with the same behaviour on both sides, never across a "
             "gap.", minutes=4,
    post_check=[(r"$k(x) = \frac{1}{x}$ decreases on $(-\infty, 0)$ and on $(0, \infty)$. Is it decreasing on "
                 r"$\mathbf{R} - \{0\}$?", r"No: $-1 < 1$ but $k(-1) = -1 < k(1) = 1$."),
                (r"If $h'(x) = (x + 3)^2 (x - 1)$, on which single interval is $h$ decreasing?", r"$(-\infty, 1)$")],
    summary="A function with positive derivative on both sides of a gap is shown not to be increasing on its whole "
            "domain. A squared factor then shows when two pieces of a sign chart can be joined.")

V604 = video(
    vid="C6-V604", title="Pick the variable, then settle the whole interval",
    concept="Choosing a length or an angle in an optimisation problem", pages="177 to 186",
    objective="Choose a convenient variable and show that one change of sign gives the greatest value on the domain.",
    category=MODEL,
    scenes=[
        ("0:00-0:40", "A rectangle sits under a straight line in the first quadrant, with one corner at the origin and "
         "the opposite corner on the line. Which rectangle is largest? Think what you would call the variable.",
         r"Line $3x + 4y = 24$ with a shaded rectangle from the origin to a movable point on it."),
        ("0:40-1:40", "The width works well. The line gives the height, and the rectangle exists only while both are "
         "positive. That is the domain.",
         r"After the pause: $A(x) = x \cdot \frac{24 - 3x}{4} = 6x - \frac{3x^2}{4}$, $0 < x < 8$."),
        ("1:40-2:40", "Differentiate. The derivative is positive up to four and negative after it. So the area climbs "
         "all the way to four and falls ever after: four gives the largest area on the whole domain.",
         r"$A'(x) = 6 - \frac{3x}{2}$; arrows up on $(0, 4)$, down on $(4, 8)$; $A(4) = 12$."),
        ("2:40-3:40", "Now put a rectangle inside an ellipse, centred, with sides parallel to the axes. A width "
         "variable would bring in a square root. Describe the corner by an angle instead.",
         r"Ellipse $\frac{x^2}{16} + \frac{y^2}{4} = 1$; corner $(4\cos\theta, 2\sin\theta)$, $0 < \theta < \frac{\pi}{2}$."),
        ("3:40-5:00", "The four corners give width eight cosine theta and height four sine theta. The double angle "
         "formula leaves a very friendly function.",
         r"After the pause: $A(\theta) = 32\sin\theta\cos\theta = 16\sin 2\theta$; $A'(\theta) = 32\cos 2\theta$ changes "
         r"from positive to negative at $\theta = \frac{\pi}{4}$; greatest area $16$."),
    ],
    equations=[r"$A(x) = 6x - \frac{3x^2}{4}$", r"$A(\theta) = 16\sin 2\theta$"],
    examples=["none: concept only"],
    pauses=[("0:40", "Write the area as a function of the width, and state its domain.",
             r"$A(x) = 6x - \frac{3x^2}{4}$ on $0 < x < 8$"),
            ("3:40", r"Write the area of the rectangle in the ellipse in terms of $\theta$ and find its greatest value.",
             r"$16\sin 2\theta$, greatest value $16$ at $\theta = \frac{\pi}{4}$")],
    takeaway="Choose the variable that keeps the formula simple, state its domain, and use one change of sign to "
             "settle the whole interval.", minutes=5,
    post_check=[(r"What is the greatest value of $10\sin 2\theta$ on $\left(0, \frac{\pi}{2}\right)$, and where is it "
                 r"taken?", r"$10$, at $\theta = \frac{\pi}{4}$"),
                (r"A rectangle has one corner at the origin and the opposite corner on $x + y = 10$ in the first "
                 r"quadrant. Find its greatest area.", r"$25$")],
    summary="A largest rectangle is found twice, first with a width as variable under a line and then with an angle as "
            "variable inside an ellipse. A single change of sign of the derivative settles the whole domain.")

# =========================================================================================== question videos
V651 = video(
    vid="C6-V651", title="When does the car stop, and how far is it?", concept="Example 30", pages="177",
    objective="Use the velocity as a rate of change to find when a car stops and how far it has gone.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "A car starts from P at time zero and stops at Q. The distance covered in t seconds is given. "
         "Find the time taken to reach Q and the distance from P to Q. Pause and try it.",
         r"$x = t^2\left(2 - \frac{t}{3}\right)$, $x$ in metres, $t$ in seconds; start P, stop Q."),
        ("0:30-1:20", "Velocity is the rate of change of distance with respect to time. Multiply out first, then "
         "differentiate, and factorise.",
         r"After the pause: $x = 2t^2 - \frac{t^3}{3}$, $v = \frac{dx}{dt} = 4t - t^2 = t(4 - t)$."),
        ("1:20-2:10", "The car is at rest when it starts and again when it stops. So both moments satisfy v equals "
         "zero. One of the two roots is the start.",
         r"After the pause: $v = 0$ gives $t = 0$ (at P) or $t = 4$ (at Q)."),
        ("2:10-3:00", "Between zero and four the velocity is positive, so the car only moves forward. The distance "
         "from P to Q is just the value of x at four seconds.",
         r"After the pause: $x(4) = 16\left(2 - \frac{4}{3}\right) = \frac{32}{3}$ m."),
    ],
    equations=[r"$v = \frac{dx}{dt}$"],
    examples=["Example 30"],
    pauses=[("0:30", "Which quantity must vanish at the point where the car stops, and how do you get it?",
             r"The velocity $\frac{dx}{dt}$"),
            ("1:20", r"Solve $t(4 - t) = 0$ and say which root belongs to Q.", r"$t = 4$"),
            ("2:10", "Find the distance between P and Q.", r"$\frac{32}{3}$ m")],
    takeaway="A body at rest has zero velocity; the root other than the start gives the stopping time.", minutes=3,
    post_check=[(r"A body moves with $x = t^2\left(3 - \frac{t}{3}\right)$ metres. After starting at $t = 0$, when is it "
                 r"next at rest?", r"At $t = 6$ seconds"),
                (r"How far is it from the start at that moment?", r"$36$ m")],
    summary=r"The velocity of a car is found by differentiating its distance. Its two zeros give the start and the stop, "
            r"and the distance between the two points follows.")

V652 = video(
    vid="C6-V652", title="Water rising in a conical tank", concept="Example 31", pages="178",
    objective="Relate the volume and the depth of water in a cone and find the rate at which the level rises.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "An inverted cone, vertex down, has semi vertical angle tan inverse of zero point five. Water "
         "enters at five cubic metres per hour. How fast is the level rising when the water is four metres deep? Pause "
         "and try it.",
         r"Inverted cone; $\alpha = \tan^{-1}(0.5)$; $\frac{dV}{dt} = 5$ cubic metres per hour; depth $h = 4$ m."),
        ("0:30-1:20", "The water itself is a smaller cone of radius r and depth h. The angle at the vertex ties the two "
         "together, so the volume can be written with h alone.",
         r"After the pause: $\tan\alpha = \frac{r}{h} = 0.5$, $r = \frac{h}{2}$, "
         r"$V = \frac{1}{3}\pi r^2 h = \frac{\pi h^3}{12}$."),
        ("1:20-2:10", "Differentiate with respect to time. The chain rule gives the rate of the depth as a factor.",
         r"After the pause: $\frac{dV}{dt} = \frac{\pi}{4} h^2 \frac{dh}{dt}$."),
        ("2:10-3:00", "Now put in the rate of flow and the depth of this instant. Taking pi as twenty two over seven "
         "gives a neat fraction.",
         r"After the pause: $5 = \frac{\pi}{4}(4)^2\frac{dh}{dt}$, $\frac{dh}{dt} = \frac{5}{4\pi} = \frac{35}{88}$ m "
         r"per hour with $\pi = \frac{22}{7}$."),
    ],
    equations=[r"$V = \frac{\pi h^3}{12}$", r"$\frac{dV}{dt} = \frac{\pi}{4} h^2 \frac{dh}{dt}$"],
    examples=["Example 31"],
    pauses=[("0:30", r"How are the radius $r$ and the depth $h$ of the water related?", r"$r = \frac{h}{2}$"),
            ("1:20", r"Differentiate $V = \frac{\pi h^3}{12}$ with respect to $t$.",
             r"$\frac{dV}{dt} = \frac{\pi h^2}{4}\frac{dh}{dt}$"),
            ("2:10", r"Find $\frac{dh}{dt}$ when $h = 4$, using $\pi = \frac{22}{7}$.", r"$\frac{35}{88}$ m per hour")],
    takeaway="Use the fixed angle to remove one variable before differentiating.", minutes=3,
    post_check=[(r"In a conical vessel with vertex down the water surface radius is always $r = \frac{h}{3}$. Write "
                 r"$V$ in terms of $h$.", r"$V = \frac{\pi h^3}{27}$"),
                (r"Water enters that vessel at $2$ cubic metres per hour. Find $\frac{dh}{dt}$ when $h = 3$ m.",
                 r"$\frac{2}{\pi}$ m per hour")],
    summary=r"The semi vertical angle of a conical tank is used to write the volume of water in terms of its depth. "
            r"Differentiating with respect to time gives the rate at which the level rises.")

V653 = video(
    vid="C6-V653", title="The lengthening shadow", concept="Example 32", pages="178 to 179",
    objective="Use similar triangles to link the walking distance and the shadow, then find the rate of the shadow.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "A man two metres tall walks at five kilometres per hour away from a lamp post six metres high. At "
         "what rate does his shadow lengthen? Pause and try it.",
         r"Lamp post AB $= 6$ m, man MN $= 2$ m, speed $5$ km per hour away from A."),
        ("0:30-1:20", "Draw the ray of light from the lamp past the top of his head to the ground at S. Call AM equal to l "
         "and the shadow MS equal to s. The two right triangles share the angle at S.",
         r"After the pause: $\triangle MSN \sim \triangle ASB$, so $\frac{MS}{AS} = \frac{MN}{AB} = \frac{2}{6}$."),
        ("1:20-2:00", "So the whole length AS is three times the shadow. Take away the shadow and you are left with the "
         "walking distance.",
         r"After the pause: $AS = 3s$, $l = AS - MS = 2s$."),
        ("2:00-3:00", "This relation holds at every instant, so we may differentiate it. The walking speed is the rate of l.",
         r"After the pause: $\frac{dl}{dt} = 2\frac{ds}{dt}$, so $\frac{ds}{dt} = \frac{5}{2}$ km per hour."),
    ],
    equations=[r"$\frac{MS}{AS} = \frac{MN}{AB}$", r"$l = 2s$"],
    examples=["Example 32"],
    pauses=[("0:30", "Which two triangles in your sketch are similar?", r"$\triangle MSN$ and $\triangle ASB$"),
            ("1:20", r"Express the distance $l$ of the man from the post in terms of the shadow $s$.", r"$l = 2s$"),
            ("2:00", "Find the rate at which the shadow lengthens.", r"$\frac{5}{2}$ km per hour")],
    takeaway="Similar triangles give a linear link, so the two rates stay in a fixed ratio.", minutes=3,
    post_check=[(r"A woman $1.5$ m tall walks away from a lamp $6$ m high at $6$ km per hour. At what rate does her "
                 r"shadow lengthen?", r"$2$ km per hour"),
                (r"In that situation, at what rate does the tip of her shadow move away from the lamp post?",
                 r"$8$ km per hour")],
    summary=r"Similar triangles link the distance of a walking man from a lamp post to the length of his shadow. "
            r"Differentiating the link gives the rate at which the shadow grows.")

V654 = video(
    vid="C6-V654", title="Intervals for a quartic", concept="Example 33", pages="179 to 180",
    objective="Factorise the derivative of a quartic and read the sign on each of four intervals.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the intervals in which this quartic is increasing, and those in which it is decreasing. Pause "
         "and try it.",
         r"$f(x) = \frac{3}{10}x^4 - \frac{4}{5}x^3 - 3x^2 + \frac{36}{5}x + 11$; (a) increasing, (b) decreasing."),
        ("0:30-1:30", "Differentiate and take out the common factor six fifths. The cubic that remains vanishes at one, so "
         "it factorises completely.",
         r"After the pause: $f'(x) = \frac{6}{5}(x^3 - 2x^2 - 5x + 6) = \frac{6}{5}(x - 1)(x + 2)(x - 3)$."),
        ("1:30-2:10", "The three zeros cut the number line into four open intervals. On each one the sign of every factor "
         "is fixed.",
         r"Number line with $-2$, $1$, $3$; intervals $(-\infty, -2)$, $(-2, 1)$, $(1, 3)$, $(3, \infty)$."),
        ("2:10-3:15", "Count the negative factors. Three negatives give a negative product, two give a positive one, and "
         "so on.",
         r"After the pause: signs of $f'$: $-$, $+$, $-$, $+$."),
        ("3:15-4:00", "State each interval on its own: two where the function rises and two where it falls.",
         r"Increasing on $(-2, 1)$ and on $(3, \infty)$; decreasing on $(-\infty, -2)$ and on $(1, 3)$."),
    ],
    equations=[r"$f'(x) = \frac{6}{5}(x - 1)(x + 2)(x - 3)$"],
    examples=["Example 33"],
    pauses=[("0:30", r"Differentiate and factorise $f'(x)$.", r"$\frac{6}{5}(x - 1)(x + 2)(x - 3)$"),
            ("2:10", r"Find the sign of $f'$ on each of the four intervals and list where $f$ increases.",
             r"$-$, $+$, $-$, $+$; increasing on $(-2, 1)$ and on $(3, \infty)$")],
    takeaway="Factorise the derivative completely; its sign alternates across simple zeros.", minutes=4,
    post_check=[(r"If $f'(x) = (x - 2)(x - 5)$, on which interval is $f$ decreasing?", r"$(2, 5)$"),
                (r"On which interval is $\frac{x^3}{3} - 4x + 1$ decreasing?", r"$(-2, 2)$")],
    summary=r"The derivative of a quartic is factorised into three linear factors. A sign count on four intervals gives "
            r"where the function increases and where it decreases.")

V655 = video(
    vid="C6-V655", title="An increasing inverse tangent", concept="Example 34", pages="180 to 181",
    objective="Prove that a composite inverse tangent function increases by fixing the sign of its derivative.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Show that tan inverse of sine x plus cos x is increasing on the interval from zero to pi by four. "
         "Pause and try it.",
         r"$f(x) = \tan^{-1}(\sin x + \cos x)$, $x > 0$; to show: increasing on $\left(0, \frac{\pi}{4}\right)$."),
        ("0:30-1:30", "Use the chain rule. In the denominator, expand the square: the squares of sine and cosine add to one "
         "and the cross term is sine two x.",
         r"After the pause: $f'(x) = \frac{\cos x - \sin x}{1 + (\sin x + \cos x)^2} = \frac{\cos x - \sin x}{2 + \sin 2x}$."),
        ("1:30-2:10", "The denominator can never fall below one, so it is always positive. Only the numerator decides the "
         "sign.",
         r"After the pause: $2 + \sin 2x \ge 1 > 0$."),
        ("2:10-3:00", "On this interval sine x is positive, so cos x exceeds sine x exactly when cot x exceeds one, that is "
         "when tan x is less than one. That is true throughout.",
         r"After the pause: $\cos x > \sin x \Leftrightarrow \cot x > 1 \Leftrightarrow \tan x < 1$, true for "
         r"$0 < x < \frac{\pi}{4}$. So $f'(x) > 0$ and $f$ is increasing."),
    ],
    equations=[r"$f'(x) = \frac{\cos x - \sin x}{2 + \sin 2x}$"],
    examples=["Example 34"],
    pauses=[("0:30", r"Differentiate $f$ and simplify the denominator.", r"$\frac{\cos x - \sin x}{2 + \sin 2x}$"),
            ("1:30", "What is the sign of the denominator, and why?", r"Positive, since $\sin 2x \ge -1$"),
            ("2:10", r"Why is $\cos x - \sin x > 0$ on $\left(0, \frac{\pi}{4}\right)$?", r"Because $\tan x < 1$ there")],
    takeaway="Split the derivative into a factor of fixed sign and a factor that decides.", minutes=3,
    post_check=[(r"Differentiate $\tan^{-1}(\sin x)$.", r"$\frac{\cos x}{1 + \sin^2 x}$"),
                (r"What is the sign of $\cos x - \sin x$ for $\frac{\pi}{4} < x < \frac{\pi}{2}$?", "Negative")],
    summary=r"The derivative of an inverse tangent of a sum of sine and cosine is simplified. Its positive denominator "
            r"leaves the sign to the numerator, which is positive on the interval.")

V656 = video(
    vid="C6-V656", title="The expanding disc", concept="Example 35", pages="181",
    objective="Find the rate of increase of the area of a disc from the rate of increase of its radius.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "A circular disc of radius three centimetres is heated. Its radius increases at zero point zero five "
         "centimetres per second. Find how fast the area increases when the radius is three point two centimetres. Pause "
         "and try it.",
         r"Disc: starting radius $3$ cm, $\frac{dr}{dt} = 0.05$ cm per second, required at $r = 3.2$ cm."),
        ("0:30-1:20", "The area depends on the radius, and the radius depends on time. The chain rule links the two rates.",
         r"After the pause: $A = \pi r^2$, $\frac{dA}{dt} = 2\pi r\frac{dr}{dt}$."),
        ("1:20-2:00", "Use the radius of the instant that is asked about. The starting radius of three centimetres only "
         "sets the scene and is not used.",
         r"After the pause: $\frac{dA}{dt} = 2\pi(3.2)(0.05) = 0.32\pi$ square cm per second."),
    ],
    equations=[r"$\frac{dA}{dt} = 2\pi r\frac{dr}{dt}$"],
    examples=["Example 35"],
    pauses=[("0:30", r"Write $\frac{dA}{dt}$ in terms of $r$ and $\frac{dr}{dt}$.", r"$2\pi r\frac{dr}{dt}$"),
            ("1:20", "Which radius do you substitute, and what is the rate of the area?",
             r"$r = 3.2$; $0.32\pi$ square cm per second")],
    takeaway="Substitute the radius of the instant asked about, after differentiating.", minutes=2,
    post_check=[(r"A circular plate expands with its radius growing at $0.02$ cm per second. Find the rate of increase "
                 r"of its area when the radius is $5$ cm.", r"$0.2\pi$ square cm per second"),
                (r"A square plate has side $6$ cm growing at $0.01$ cm per second. Find the rate of increase of its area.",
                 r"$0.12$ square cm per second")],
    summary=r"The chain rule connects the rate of the area of a heated disc with the rate of its radius, and the values "
            r"at the required instant are substituted.")

V657 = video(
    vid="C6-V657", title="The largest open box from a sheet", concept="Example 36", pages="181 to 182",
    objective="Model the volume of an open box cut from a sheet and find the largest volume on its domain.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Equal squares are cut from the corners of a three metre by eight metre sheet of aluminium and the "
         "sides are folded up. Find the volume of the largest open box. Pause and try it.",
         r"Sheet $8$ m by $3$ m with four equal corner squares marked."),
        ("0:30-1:20", "Let each square have side x. Then x is the height, and each side of the sheet loses two x. Every "
         "edge must be positive, which fixes the domain.",
         r"After the pause: $V(x) = x(3 - 2x)(8 - 2x) = 4x^3 - 22x^2 + 24x$, $0 < x < \frac{3}{2}$."),
        ("1:20-2:20", "Differentiate and factorise. There are two roots, but ask of each: is there a box at all?",
         r"After the pause: $V'(x) = 4(x - 3)(3x - 2) = 0$ gives $x = 3$ or $\frac{2}{3}$; $x = 3$ would make the width "
         r"$3 - 6 = -3$, so it is rejected."),
        ("2:20-3:10", "Test the remaining point with the second derivative.",
         r"After the pause: $V''(x) = 24x - 44$, $V''\left(\frac{2}{3}\right) = -28 < 0$: a maximum."),
        ("3:10-4:00", "It is the only critical point in the domain, so it gives the largest box. Work out the volume.",
         r"$V\left(\frac{2}{3}\right) = \frac{2}{3} \cdot \frac{5}{3} \cdot \frac{20}{3} = \frac{200}{27}$ cubic metres."),
    ],
    equations=[r"$V(x) = x(3 - 2x)(8 - 2x)$"],
    examples=["Example 36"],
    pauses=[("0:30", r"With squares of side $x$, write the volume and the domain.",
             r"$x(3 - 2x)(8 - 2x)$ with $0 < x < \frac{3}{2}$"),
            ("1:20", r"Solve $V'(x) = 0$. Why must one root be rejected?",
             r"$x = 3$ or $\frac{2}{3}$; $x = 3$ gives a negative width"),
            ("2:20", r"Test $x = \frac{2}{3}$ and find the largest volume.", r"A maximum; $\frac{200}{27}$ cubic metres")],
    takeaway="Write the domain first; a root of the derivative outside it is not an answer.", minutes=4,
    post_check=[(r"Squares of side $x$ metres are cut from a $5$ m by $8$ m sheet to make an open box. What is the "
                 r"domain of $x$?", r"$0 < x < \frac{5}{2}$"),
                (r"For $V(x) = x(5 - 2x)(8 - 2x)$ on that domain, which $x$ gives the largest volume?", r"$x = 1$")],
    summary=r"The volume of an open box cut from a rectangular sheet is written as a cubic. One root of its derivative is "
            r"rejected by the domain and the other is shown to give the largest volume.")

V658 = video(
    vid="C6-V658", title="How many items give the most profit?", concept="Example 37", pages="182 to 183",
    objective="Build a profit function from price and cost and find the number of items that maximises it.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "A manufacturer sells x items at a price of five minus x over hundred rupees each. The cost price of x "
         "items is x over five plus five hundred rupees. How many items give the most profit? Pause and try it.",
         r"Price each: $5 - \frac{x}{100}$; cost of $x$ items: $\frac{x}{5} + 500$."),
        ("0:30-1:20", "The selling price of all the items is the price of one multiplied by the number. Profit is selling "
         "price minus cost price.",
         r"After the pause: $S(x) = 5x - \frac{x^2}{100}$, $P(x) = \frac{24}{5}x - \frac{x^2}{100} - 500$."),
        ("1:20-2:10", "Differentiate and set the derivative equal to zero.",
         r"After the pause: $P'(x) = \frac{24}{5} - \frac{x}{50} = 0$, so $x = 240$."),
        ("2:10-3:00", "The second derivative is a negative constant, so this is a maximum.",
         r"$P''(x) = -\frac{1}{50} < 0$; he should sell $240$ items."),
    ],
    equations=[r"$P(x) = S(x) - C(x)$"],
    examples=["Example 37"],
    pauses=[("0:30", r"Write the profit as a function of $x$.", r"$\frac{24}{5}x - \frac{x^2}{100} - 500$"),
            ("1:20", "Find the number of items that gives the largest profit, and justify it.",
             r"$240$ items, since $P'(240) = 0$ and $P''(240) < 0$")],
    takeaway="Price per item times number gives revenue; maximise revenue minus cost.", minutes=3,
    post_check=[(r"$x$ items are sold at $10 - \frac{x}{50}$ rupees each and cost $2x + 100$ rupees in all. Which $x$ "
                 r"gives the largest profit?", r"$x = 200$"),
                (r"What is that largest profit in rupees?", r"₹$700$")],
    summary=r"A profit function is formed from a price that falls with the number sold and a linear cost. Its derivative "
            r"and second derivative give the most profitable number of items.")

V659 = video(
    vid="C6-V659", title="The peak of log x over x", concept="Miscellaneous Exercise, question 1", pages="183",
    objective="Show that a quotient with a logarithm has a maximum at the number e.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "Show that log x over x has a maximum at x equal to e. Pause and try it.",
         r"$f(x) = \frac{\log x}{x}$; to show: maximum at $x = e$."),
        ("0:30-1:20", "The logarithm needs x positive, and that is the domain. Use the quotient rule.",
         r"After the pause: $x > 0$, $f'(x) = \frac{1 - \log x}{x^2}$."),
        ("1:20-2:10", "The denominator is positive, so the sign is that of one minus log x. It vanishes only when log x "
         "equals one.",
         r"After the pause: $f'(x) = 0$ at $x = e$; $f' > 0$ for $0 < x < e$ and $f' < 0$ for $x > e$."),
        ("2:10-3:00", "The derivative changes from positive to negative, so e is a point of maximum. The function climbs "
         "up to e and falls afterwards, so this is its greatest value anywhere.",
         r"After the pause: maximum at $x = e$ with $f(e) = \frac{1}{e}$; check: "
         r"$f''(x) = \frac{2\log x - 3}{x^3}$, $f''(e) = -\frac{1}{e^3} < 0$."),
    ],
    equations=[r"$f'(x) = \frac{1 - \log x}{x^2}$"],
    examples=["Miscellaneous Exercise Q1"],
    pauses=[("0:30", r"State the domain and find $f'(x)$.", r"$x > 0$, $\frac{1 - \log x}{x^2}$"),
            ("1:20", r"For which $x$ is $f'(x) = 0$, and what is its sign on each side?",
             r"$x = e$; positive before, negative after"),
            ("2:10", r"What do you conclude, and what is the value there?", r"A maximum at $x = e$, value $\frac{1}{e}$")],
    takeaway="A change of the derivative from positive to negative proves a maximum.", minutes=3,
    post_check=[(r"At which $x$ does $\frac{\log x}{x^2}$ take its greatest value?", r"$x = \sqrt{e}$"),
                (r"What is that greatest value?", r"$\frac{1}{2e}$")],
    summary=r"The derivative of $\frac{\log x}{x}$ is found and its sign is studied around $e$, proving that the function "
            r"has its maximum there.")

V660 = video(
    vid="C6-V660", title="A shrinking isosceles triangle", concept="Miscellaneous Exercise, question 2", pages="183",
    objective="Find the rate of change of the area of an isosceles triangle whose equal sides are shrinking.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "An isosceles triangle keeps its base b fixed while its two equal sides decrease at three centimetres "
         "per second. How fast is the area decreasing when the equal sides are equal to the base? Pause and try it.",
         r"Isosceles triangle with fixed base $b$, equal sides $x$, $\frac{dx}{dt} = -3$ cm per second; instant $x = b$."),
        ("0:30-1:20", "The altitude to the base cuts it in half. Pythagoras gives the height, and then the area in terms "
         "of x alone.",
         r"After the pause: height $\sqrt{x^2 - \frac{b^2}{4}}$, $A = \frac{b}{4}\sqrt{4x^2 - b^2}$."),
        ("1:20-2:10", "Differentiate with respect to time. The base is a constant, only x changes.",
         r"After the pause: $\frac{dA}{dt} = \frac{bx}{\sqrt{4x^2 - b^2}}\frac{dx}{dt}$."),
        ("2:10-3:00", "At the required instant x equals b. The negative sign tells us the area is falling, so we state the "
         "rate of decrease as a positive number.",
         r"After the pause: $\frac{dA}{dt} = \frac{b^2}{\sqrt{3}\,b}(-3) = -\sqrt{3}\,b$; the area decreases at "
         r"$\sqrt{3}\,b$ square cm per second."),
    ],
    equations=[r"$A = \frac{b}{4}\sqrt{4x^2 - b^2}$"],
    examples=["Miscellaneous Exercise Q2"],
    pauses=[("0:30", r"Write the area in terms of $b$ and the equal side $x$.", r"$\frac{b}{4}\sqrt{4x^2 - b^2}$"),
            ("1:20", r"Find $\frac{dA}{dt}$.", r"$\frac{bx}{\sqrt{4x^2 - b^2}}\frac{dx}{dt}$"),
            ("2:10", r"Evaluate it when $x = b$.", r"$-\sqrt{3}\,b$; decreasing at $\sqrt{3}\,b$ square cm per second")],
    takeaway="Keep the fixed base as a constant, differentiate, then put the instant in.", minutes=3,
    post_check=[(r"What is the area of an isosceles triangle with base $6$ and equal sides $5$?", r"$12$"),
                (r"The side of an equilateral triangle decreases at $2$ cm per second. Find the rate of change of its area "
                 r"when the side is $4$ cm.", r"$-4\sqrt{3}$ square cm per second")],
    summary=r"The area of an isosceles triangle with a fixed base is written using its altitude. Differentiating with "
            r"respect to time gives the rate of decrease when the triangle is equilateral.")

V661 = video(
    vid="C6-V661", title="A trigonometric quotient: rise and fall", concept="Miscellaneous Exercise, question 3", pages="183",
    objective="Simplify the derivative of a trigonometric quotient until its sign can be read.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find where this function is increasing and where it is decreasing. No interval is named, so we answer "
         "for all real x. Pause and try it.",
         r"$f(x) = \frac{4\sin x - 2x - x\cos x}{2 + \cos x}$; (i) increasing, (ii) decreasing."),
        ("0:35-1:25", "Look before differentiating. Two of the terms carry the factor two plus cos x. Taking them out makes "
         "the function much lighter. The denominator is at least one, so every real x is allowed.",
         r"After the pause: $f(x) = \frac{4\sin x}{2 + \cos x} - x$."),
        ("1:25-2:40", "Use the quotient rule on the first term, replace sine squared plus cos squared by one, and bring "
         "everything over one denominator.",
         r"After the pause: $f'(x) = \frac{8\cos x + 4}{(2 + \cos x)^2} - 1 = \frac{\cos x(4 - \cos x)}{(2 + \cos x)^2}$."),
        ("2:40-3:30", "Four minus cos x is positive and so is the square. Everything depends on the sign of cos x.",
         r"After the pause: increasing on $\left(2n\pi - \frac{\pi}{2}, 2n\pi + \frac{\pi}{2}\right)$, decreasing on "
         r"$\left(2n\pi + \frac{\pi}{2}, 2n\pi + \frac{3\pi}{2}\right)$, $n \in \mathbf{Z}$."),
        ("3:30-4:00", "On one full turn from zero to two pi this reads as follows.",
         r"On $(0, 2\pi)$: increasing on $\left(0, \frac{\pi}{2}\right)$ and on $\left(\frac{3\pi}{2}, 2\pi\right)$; "
         r"decreasing on $\left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$."),
    ],
    equations=[r"$f'(x) = \frac{\cos x(4 - \cos x)}{(2 + \cos x)^2}$"],
    examples=["Miscellaneous Exercise Q3"],
    pauses=[("0:35", "Can the expression for the function be split into a simpler quotient and one more term?",
             r"$\frac{4\sin x}{2 + \cos x} - x$"),
            ("1:25", r"Find $f'(x)$ as a single fraction.", r"$\frac{\cos x(4 - \cos x)}{(2 + \cos x)^2}$"),
            ("2:40", r"Which factor decides the sign, and where does $f$ increase on $(0, 2\pi)$?",
             r"$\cos x$; on $\left(0, \frac{\pi}{2}\right)$ and on $\left(\frac{3\pi}{2}, 2\pi\right)$")],
    takeaway="Simplify before differentiating and factorise afterwards: only one factor changes sign.", minutes=4,
    post_check=[(r"On which interval inside $(0, \pi)$ is $x - 2\sin x$ increasing?", r"$\left(\frac{\pi}{3}, \pi\right)$"),
                (r"What is the sign of $\frac{\cos x(5 + \cos x)}{(3 - \cos x)^2}$ on $\left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$?",
                 "Negative")],
    summary=r"A trigonometric quotient is rewritten, differentiated and factorised so that its sign is the sign of cosine. "
            r"The intervals are given for all real $x$ and on one full turn.")

V662 = video(
    vid="C6-V662", title="Cube plus reciprocal cube", concept="Miscellaneous Exercise, question 4", pages="183",
    objective="Find intervals of increase and decrease for a function with a gap in its domain.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the intervals in which x cubed plus one over x cubed is increasing and decreasing, x not zero. "
         "Pause and try it.",
         r"$f(x) = x^3 + \frac{1}{x^3}$, $x \ne 0$; (i) increasing, (ii) decreasing."),
        ("0:30-1:20", "Differentiate and put everything over x to the fourth, which is positive.",
         r"After the pause: $f'(x) = 3x^2 - \frac{3}{x^4} = \frac{3(x^6 - 1)}{x^4}$."),
        ("1:20-2:10", "The sign is that of x squared minus one. The derivative vanishes at plus and minus one, and zero is "
         "missing from the domain. That gives four intervals.",
         r"After the pause: signs on $(-\infty, -1)$, $(-1, 0)$, $(0, 1)$, $(1, \infty)$: $+$, $-$, $-$, $+$."),
        ("2:10-3:00", "Can the two falling pieces be merged into one? A pair of points settles it, because the function "
         "jumps from large negative to large positive values across zero.",
         r"After the pause: $f\left(-\frac{1}{2}\right) = -\frac{65}{8}$ and $f\left(\frac{1}{2}\right) = \frac{65}{8}$, "
         r"so $f$ is not decreasing on $(-1, 0) \cup (0, 1)$."),
        ("3:00-4:00", "So we state the intervals one at a time: two where the function rises and two where it falls.",
         r"Increasing on $(-\infty, -1)$ and on $(1, \infty)$; decreasing on $(-1, 0)$ and on $(0, 1)$."),
    ],
    equations=[r"$f'(x) = \frac{3(x^6 - 1)}{x^4}$"],
    examples=["Miscellaneous Exercise Q4"],
    pauses=[("0:30", r"Find $f'(x)$ and mark every point where the sign may change or $f$ is undefined.",
             r"$x = -1, 0, 1$"),
            ("1:20", "Give the sign of the derivative on each of the four intervals.", r"$+$, $-$, $-$, $+$"),
            ("2:10", r"Compare $f\left(-\frac{1}{2}\right)$ with $f\left(\frac{1}{2}\right)$. What does it show?",
             r"$-\frac{65}{8} < \frac{65}{8}$, so the two decreasing intervals cannot be joined")],
    takeaway="A point outside the domain splits the intervals, and the two pieces are reported separately.", minutes=4,
    post_check=[(r"On which intervals is $x + \frac{4}{x}$ decreasing?", r"$(-2, 0)$ and $(0, 2)$"),
                (r"Compare the values of $x + \frac{4}{x}$ at $-1$ and at $1$.", r"$-5 < 5$")],
    summary=r"The derivative of $x^3 + \frac{1}{x^3}$ is analysed on four intervals around the gap at zero, with a "
            r"numerical pair showing why the decreasing pieces stay separate.")

V663 = video(
    vid="C6-V663", title="The largest isosceles triangle in an ellipse", concept="Miscellaneous Exercise, question 5",
    pages="184",
    objective="Use an angle parameter to maximise the area of an isosceles triangle inscribed in an ellipse.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "Find the maximum area of an isosceles triangle inscribed in this ellipse with its vertex at one end "
         "of the major axis. Pause, draw it and try.",
         r"Ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, $a > b$; vertex $A(a, 0)$."),
        ("0:35-1:30", "The equal sides start at A. Distance from A grows steadily as a point moves along the upper half "
         "towards the far end, so equal sides force the other two corners to be mirror images. One angle describes both.",
         r"After the pause: $P(a\cos\theta, b\sin\theta)$, $Q(a\cos\theta, -b\sin\theta)$, $0 < \theta < \pi$."),
        ("1:30-2:20", "The base is the vertical chord PQ and the height runs from that chord to A.",
         r"After the pause: $\Delta(\theta) = \frac{1}{2}(2b\sin\theta)(a - a\cos\theta) = ab\sin\theta(1 - \cos\theta)$."),
        ("2:20-3:10", "Differentiate and write the result as a product. Only one factor can vanish inside the interval.",
         r"After the pause: $\Delta'(\theta) = ab(1 - \cos\theta)(1 + 2\cos\theta) = 0$ at $\theta = \frac{2\pi}{3}$; "
         r"sign $+$ then $-$."),
        ("3:10-4:00", "So the area is greatest there. Put the angle back.",
         r"After the pause: $\Delta = ab \cdot \frac{\sqrt{3}}{2} \cdot \frac{3}{2} = \frac{3\sqrt{3}}{4}ab$."),
    ],
    equations=[r"$\Delta(\theta) = ab\sin\theta(1 - \cos\theta)$"],
    examples=["Miscellaneous Exercise Q5"],
    pauses=[("0:35", "How can both remaining corners be described with one angle?",
             r"$(a\cos\theta, \pm b\sin\theta)$"),
            ("1:30", r"Write the area as a function of $\theta$.", r"$ab\sin\theta(1 - \cos\theta)$"),
            ("2:20", r"Find the critical angle in $(0, \pi)$.", r"$\theta = \frac{2\pi}{3}$"),
            ("3:10", "Find the maximum area.", r"$\frac{3\sqrt{3}}{4}ab$")],
    takeaway="A parametric point on the ellipse turns the area into a function of one angle.", minutes=4,
    post_check=[(r"What is the greatest value of $6\sin\theta(1 - \cos\theta)$ on $(0, \pi)$?", r"$\frac{9\sqrt{3}}{2}$"),
                (r"For the greatest such triangle in $\frac{x^2}{25} + \frac{y^2}{4} = 1$ with a vertex at $(5, 0)$, what "
                 r"is the $x$ coordinate of the other two corners?", r"$-\frac{5}{2}$")],
    summary=r"An isosceles triangle with a vertex at the end of the major axis is described by one angle, and the "
            r"derivative of its area gives the largest possible value.")

V664 = video(
    vid="C6-V664", title="The cheapest open tank", concept="Miscellaneous Exercise, question 6", pages="184",
    objective="Minimise the building cost of an open rectangular tank of fixed depth and volume.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "An open tank with rectangular base and sides is two metres deep and holds eight cubic metres. The "
         "base costs seventy rupees per square metre and the sides forty five. What does the cheapest tank cost? Pause and "
         "try it.",
         r"Open tank: depth $2$ m, volume $8$ cubic metres; base ₹$70$ and sides ₹$45$ per square metre."),
        ("0:30-1:20", "Name the length x and the breadth y. The volume ties them together. There is a base but no lid, and "
         "four side walls.",
         r"After the pause: $2xy = 8$, $y = \frac{4}{x}$; base area $4$, side area $4x + 4y$."),
        ("1:20-2:10", "Multiply each area by its own rate and write the cost with x alone.",
         r"After the pause: $C(x) = 280 + 180x + \frac{720}{x}$, $x > 0$."),
        ("2:10-3:00", "Differentiate, solve and test.",
         r"After the pause: $C'(x) = 180 - \frac{720}{x^2} = 0$ gives $x = 2$; $C''(x) = \frac{1440}{x^3} > 0$; "
         r"least cost $C(2) = $ ₹$1000$."),
    ],
    equations=[r"$C(x) = 280 + 180\left(x + \frac{4}{x}\right)$"],
    examples=["Miscellaneous Exercise Q6"],
    pauses=[("0:30", r"If the base is $x$ by $y$ metres, what does the volume tell you?", r"$xy = 4$"),
            ("1:20", r"Write the cost as a function of $x$.", r"$280 + 180x + \frac{720}{x}$"),
            ("2:10", "Find the least cost.", r"₹$1000$")],
    takeaway="Count each face with its own rate; the fixed base cost does not move the minimum.", minutes=3,
    post_check=[(r"An open tank of depth $1$ m and volume $9$ cubic metres costs ₹$100$ per square metre for the base and "
                 r"₹$50$ per square metre for the sides. Find the least cost.", r"₹$1500$"),
                (r"What is the least value of $x + \frac{16}{x}$ for $x > 0$?", r"$8$")],
    summary=r"The cost of an open tank is written in terms of one side of its base and minimised using the first and "
            r"second derivatives.")

V665 = video(
    vid="C6-V665", title="Circle and square sharing a total perimeter", concept="Miscellaneous Exercise, question 7",
    pages="184",
    objective="Prove a relation between the side of a square and the radius of a circle at the least total area.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "The perimeters of a circle and a square add to a constant k. Prove that the total area is least when "
         "the side of the square is double the radius. Pause and try it.",
         r"Circle radius $r$, square side $a$, $2\pi r + 4a = k$."),
        ("0:35-1:20", "Use the constraint to remove one variable, then add the two areas.",
         r"After the pause: $a = \frac{k - 2\pi r}{4}$, $S(r) = \pi r^2 + \frac{(k - 2\pi r)^2}{16}$, "
         r"$0 < r < \frac{k}{2\pi}$."),
        ("1:20-2:20", "Differentiate. Keep k as a constant throughout.",
         r"After the pause: $S'(r) = 2\pi r - \frac{\pi(k - 2\pi r)}{4} = 0$ gives $r = \frac{k}{2\pi + 8}$."),
        ("2:20-3:00", "The second derivative is a positive constant, so this is the least total area.",
         r"$S''(r) = 2\pi + \frac{\pi^2}{2} > 0$."),
        ("3:00-4:00", "Now compare the side with the radius. At the critical point k equals two pi r plus eight r.",
         r"After the pause: $a = \frac{k - 2\pi r}{4} = \frac{8r}{4} = 2r$."),
    ],
    equations=[r"$S(r) = \pi r^2 + \frac{(k - 2\pi r)^2}{16}$"],
    examples=["Miscellaneous Exercise Q7"],
    pauses=[("0:35", r"Write the total area in terms of $r$ alone.", r"$\pi r^2 + \frac{(k - 2\pi r)^2}{16}$"),
            ("1:20", r"Find the critical value of $r$.", r"$r = \frac{k}{2\pi + 8}$"),
            ("3:00", r"Use $k = (2\pi + 8)r$ to find the side of the square.", r"$a = 2r$")],
    takeaway="Eliminate with the constraint, then read the required relation from the critical equation.", minutes=4,
    post_check=[(r"If $2\pi r + 4a = 12$, express $a$ in terms of $r$.", r"$a = 3 - \frac{\pi r}{2}$"),
                (r"Two squares have perimeters adding to $40$. What side lengths make the total area least?",
                 r"$5$ and $5$")],
    summary=r"The total area of a circle and a square with a fixed total perimeter is minimised, and the critical equation "
            r"shows that the side of the square equals the diameter of the circle.")

V666 = video(
    vid="C6-V666", title="The window that lets in most light", concept="Miscellaneous Exercise, question 8", pages="184",
    objective="Maximise the area of a rectangle topped by a semicircle with a fixed total perimeter.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "A window is a rectangle with a semicircle on top. Its total perimeter is ten metres. Find the "
         "dimensions that let in the most light. Pause and try it.",
         r"Window: rectangle with a semicircular top; total perimeter $10$ m."),
        ("0:35-1:30", "Let the width be x and the height of the rectangle y. The perimeter is the bottom, two sides and the "
         "curved arc. The line between the two parts is not part of the boundary.",
         r"After the pause: $x + 2y + \frac{\pi x}{2} = 10$, $y = 5 - \frac{x}{2} - \frac{\pi x}{4}$."),
        ("1:30-2:20", "Most light means most area. Add the rectangle and the half disc, then replace y.",
         r"After the pause: $A(x) = xy + \frac{\pi x^2}{8} = 5x - \frac{x^2}{2} - \frac{\pi x^2}{8}$, "
         r"$0 < x < \frac{20}{\pi + 2}$."),
        ("2:20-3:10", "Differentiate, solve and test.",
         r"After the pause: $A'(x) = 5 - x - \frac{\pi x}{4} = 0$ gives $x = \frac{20}{\pi + 4}$; "
         r"$A''(x) = -1 - \frac{\pi}{4} < 0$."),
        ("3:10-4:00", "Find the other dimension and state all the lengths.",
         r"After the pause: width $\frac{20}{\pi + 4}$ m, rectangle height $\frac{10}{\pi + 4}$ m, radius "
         r"$\frac{10}{\pi + 4}$ m."),
    ],
    equations=[r"$A(x) = 5x - \frac{x^2}{2} - \frac{\pi x^2}{8}$"],
    examples=["Miscellaneous Exercise Q8"],
    pauses=[("0:35", "Write the perimeter equation for a window of width x and rectangle height y.",
             r"$x + 2y + \frac{\pi x}{2} = 10$"),
            ("1:30", r"Write the area as a function of $x$.", r"$5x - \frac{x^2}{2} - \frac{\pi x^2}{8}$"),
            ("2:20", r"Find the width that maximises the area.", r"$\frac{20}{\pi + 4}$ m"),
            ("3:10", "Find the height of the rectangle.", r"$\frac{10}{\pi + 4}$ m")],
    takeaway="Only the outer boundary counts in the perimeter; the light depends on the whole area.", minutes=4,
    post_check=[(r"A window of the same shape has width $x$ and total perimeter $6$ m. Express the rectangle height $y$.",
                 r"$y = 3 - \frac{x}{2} - \frac{\pi x}{4}$"),
                (r"If the total perimeter of such a window is $20$ m, what width admits the most light?",
                 r"$\frac{40}{\pi + 4}$ m")],
    summary=r"The area of a window made of a rectangle and a semicircle with fixed perimeter is maximised, and all its "
            r"dimensions are found.")

V667 = video(
    vid="C6-V667", title="The shortest hypotenuse through a point", concept="Miscellaneous Exercise, question 9",
    pages="184",
    objective="Use an angle as variable to find the least length of a hypotenuse through a given point.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "A point on the hypotenuse of a right angled triangle is at distances a and b from the sides. Show "
         "that the least possible length of the hypotenuse is a to the two thirds plus b to the two thirds, all to the "
         "three halves. Pause and try it.",
         r"Right triangle ABC, right angle at B, point P on AC; distances $a$ from BC and $b$ from AB."),
        ("0:35-1:30", "An angle is the natural variable. Call the angle at C theta. Two small right triangles give the two "
         "pieces of the hypotenuse.",
         r"After the pause: $PC = a\,\operatorname{cosec}\theta$, $AP = b\sec\theta$, "
         r"$L = a\,\operatorname{cosec}\theta + b\sec\theta$, $0 < \theta < \frac{\pi}{2}$."),
        ("1:30-2:30", "Differentiate and write over a common denominator. The numerator decides the sign.",
         r"After the pause: $L'(\theta) = \frac{b\sin^3\theta - a\cos^3\theta}{\sin^2\theta\cos^2\theta} = 0$ gives "
         r"$\tan\theta = \left(\frac{a}{b}\right)^{1/3}$."),
        ("2:30-3:10", "The tangent increases with theta, so the derivative goes from negative to positive. We have a "
         "minimum, and the only one.",
         r"Sign line: $L' < 0$ before, $L' > 0$ after."),
        ("3:10-4:00", "Read sine and cosine from a right triangle with legs a to the one third and b to the one third, and "
         "substitute.",
         r"After the pause: $\sin\theta = \frac{a^{1/3}}{\sqrt{a^{2/3} + b^{2/3}}}$, "
         r"$\cos\theta = \frac{b^{1/3}}{\sqrt{a^{2/3} + b^{2/3}}}$, $L = (a^{2/3} + b^{2/3})^{3/2}$."),
    ],
    equations=[r"$L(\theta) = a\,\operatorname{cosec}\theta + b\sec\theta$"],
    examples=["Miscellaneous Exercise Q9"],
    pauses=[("0:35", r"Express the hypotenuse in terms of the angle $\theta$ at C.",
             r"$a\,\operatorname{cosec}\theta + b\sec\theta$"),
            ("1:30", r"Solve $L'(\theta) = 0$ for $\tan\theta$.", r"$\tan\theta = \left(\frac{a}{b}\right)^{1/3}$"),
            ("3:10", "Substitute this angle and simplify the length.", r"$(a^{2/3} + b^{2/3})^{3/2}$")],
    takeaway="Split the hypotenuse at the point and use the angle as the single variable.", minutes=4,
    post_check=[(r"What is the least hypotenuse when $a = b = 1$?", r"$2\sqrt{2}$"),
                (r"When $a = 1$ and $b = 8$, what is $\tan\theta$ for the least hypotenuse?", r"$\frac{1}{2}$")],
    summary=r"The hypotenuse through a fixed point is written with one angle, its derivative is solved for the tangent of "
            r"that angle, and the least length is simplified to the required form.")

V668 = video(
    vid="C6-V668", title="Maximum, minimum or inflexion?", concept="Miscellaneous Exercise, question 10", pages="184",
    objective="Classify three critical points of a product of powers by the first derivative test.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the points of local maximum, local minimum and inflexion of this product of powers. Pause and "
         "try it.",
         r"$f(x) = (x - 2)^4 (x + 1)^3$; (i) local maxima, (ii) local minima, (iii) point of inflexion."),
        ("0:30-1:30", "Use the product rule, and take out the highest common powers. Do not expand anything.",
         r"After the pause: $f'(x) = (x - 2)^3 (x + 1)^2 (7x - 2)$."),
        ("1:30-2:10", "Three points make the derivative zero. The second derivative would be heavy work and would vanish "
         "at two of them, so we use the signs of the first derivative.",
         r"Critical points $x = -1$, $\frac{2}{7}$, $2$."),
        ("2:10-3:20", "The squared factor never changes sign. Follow the other two factors from left to right.",
         r"After the pause: signs of $f'$ on the four intervals: $+$, $+$, $-$, $+$."),
        ("3:20-4:00", "Plus to minus gives a maximum, minus to plus a minimum, and no change gives a point of inflexion.",
         r"Local maximum at $x = \frac{2}{7}$, local minimum at $x = 2$, point of inflexion at $x = -1$."),
    ],
    equations=[r"$f'(x) = (x - 2)^3 (x + 1)^2 (7x - 2)$"],
    examples=["Miscellaneous Exercise Q10"],
    pauses=[("0:30", r"Differentiate and factorise $f'(x)$.", r"$(x - 2)^3 (x + 1)^2 (7x - 2)$"),
            ("2:10", "Find the sign of the derivative on each interval and classify each point.",
             r"$+$, $+$, $-$, $+$; inflexion at $-1$, maximum at $\frac{2}{7}$, minimum at $2$")],
    takeaway="Factorise the derivative and watch the powers: an even power keeps the sign.", minutes=4,
    post_check=[(r"For $g(x) = (x - 1)^2 (x + 2)^3$, where is the local maximum?", r"At $x = -\frac{1}{5}$"),
                (r"For the same $g$, what happens at $x = -2$?", "A point of inflexion")],
    summary=r"The derivative of a product of powers is factorised and its sign is followed across three critical points, "
            r"which are classified as inflexion, maximum and minimum.")

V669 = video(
    vid="C6-V669", title="Greatest and least on zero to pi", concept="Miscellaneous Exercise, question 11", pages="184",
    objective="Apply the working rule on a closed interval to a trigonometric function.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the absolute maximum and minimum of cos squared x plus sine x on zero to pi. Pause and try it.",
         r"$f(x) = \cos^2 x + \sin x$, $x \in [0, \pi]$."),
        ("0:30-1:20", "Differentiate and factorise.",
         r"After the pause: $f'(x) = -2\cos x\sin x + \cos x = \cos x(1 - 2\sin x)$."),
        ("1:20-2:00", "Each factor gives critical points. Add the two end points to the list.",
         r"After the pause: critical points $\frac{\pi}{6}$, $\frac{\pi}{2}$, $\frac{5\pi}{6}$; end points $0$, $\pi$."),
        ("2:00-3:00", "Evaluate at all five points and compare.",
         r"After the pause: values $f(0) = 1$, $f\left(\frac{\pi}{6}\right) = \frac{5}{4}$, $f\left(\frac{\pi}{2}\right) = 1$, "
         r"$f\left(\frac{5\pi}{6}\right) = \frac{5}{4}$, $f(\pi) = 1$. Maximum $\frac{5}{4}$, minimum $1$."),
    ],
    equations=[r"$f'(x) = \cos x(1 - 2\sin x)$"],
    examples=["Miscellaneous Exercise Q11"],
    pauses=[("0:30", r"Find and factorise $f'(x)$.", r"$\cos x(1 - 2\sin x)$"),
            ("1:20", r"Which points of $[0, \pi]$ go on your list?",
             r"$0$, $\frac{\pi}{6}$, $\frac{\pi}{2}$, $\frac{5\pi}{6}$, $\pi$"),
            ("2:00", "State the absolute maximum and minimum values.", r"$\frac{5}{4}$ and $1$")],
    takeaway="List all critical points and both end points, then compare values only.", minutes=3,
    post_check=[(r"Find the absolute maximum value of $\sin^2 x + \cos x$ on $[0, \pi]$.", r"$\frac{5}{4}$"),
                (r"Find the absolute minimum value of the same function on $[0, \pi]$.", r"$-1$")],
    summary=r"The working rule is applied to $\cos^2 x + \sin x$: critical points and end points are listed, the values "
            r"are compared and the extreme values stated with all the points where they occur.")

V670 = video(
    vid="C6-V670", title="The largest cone inside a sphere", concept="Miscellaneous Exercise, question 12", pages="184",
    objective="Show that the cone of greatest volume in a sphere has a particular altitude.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "Show that the right circular cone of maximum volume inscribed in a sphere of radius r has altitude "
         "four r over three. Pause and try it.",
         r"Sphere of radius $r$ with an inscribed right circular cone; to show altitude $\frac{4r}{3}$."),
        ("0:30-1:30", "Slice through the axis. If h is the altitude and x the base radius, the base lies at distance h minus "
         "r from the centre. Pythagoras links them.",
         r"After the pause: $x^2 = r^2 - (h - r)^2 = 2rh - h^2$, $0 < h < 2r$."),
        ("1:30-2:20", "Now the volume depends on h alone.",
         r"After the pause: $V(h) = \frac{\pi}{3}(2rh^2 - h^3)$, $V'(h) = \frac{\pi}{3}h(4r - 3h)$."),
        ("2:20-3:00", "The root h equal to zero gives no cone. Test the other root.",
         r"After the pause: $h = \frac{4r}{3}$; $V''(h) = \frac{\pi}{3}(4r - 6h) = -\frac{4\pi r}{3} < 0$: a maximum."),
    ],
    equations=[r"$x^2 = 2rh - h^2$", r"$V(h) = \frac{\pi}{3}(2rh^2 - h^3)$"],
    examples=["Miscellaneous Exercise Q12"],
    pauses=[("0:30", r"Relate the base radius $x$ of the cone to its altitude $h$.", r"$x^2 = 2rh - h^2$"),
            ("1:30", r"Write $V(h)$ and differentiate it.", r"$\frac{\pi}{3}h(4r - 3h)$"),
            ("2:20", "Which root gives a maximum, and why?", r"$h = \frac{4r}{3}$, because $V'' < 0$ there")],
    takeaway="Eliminate the base radius with Pythagoras and maximise in the altitude.", minutes=3,
    post_check=[(r"For a sphere of radius $3$, what is the altitude of the inscribed cone of greatest volume?", r"$4$"),
                (r"What is the volume of that cone?", r"$\frac{32\pi}{3}$")],
    summary=r"A cross section of a sphere and an inscribed cone gives the base radius in terms of the altitude, and the "
            r"volume is maximised at the required altitude.")

V671 = video(
    vid="C6-V671", title="A positive derivative forces an increase", concept="Miscellaneous Exercise, question 13",
    pages="184",
    objective="Prove from the Mean Value Theorem that a function with positive derivative is increasing.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "A function on a closed interval has a positive derivative at every inner point. Prove that it is "
         "increasing on the open interval. Pause and try to write a proof.",
         r"$f$ on $[a, b]$, $f'(x) > 0$ for all $x \in (a, b)$; to prove: $f$ increasing on $(a, b)$."),
        ("0:30-1:20", "Increasing is a statement about pairs of points. So start with any two points of the open interval, "
         "the smaller first. A graph or a few values would not be a proof.",
         r"After the pause: take $x_1 < x_2$ in $(a, b)$; to show $f(x_1) < f(x_2)$."),
        ("1:20-2:10", "We use the Mean Value Theorem without proving it. If a function is continuous on a closed interval "
         "and differentiable inside it, then at some inside point c the change in value equals the derivative at c times "
         "the length of the interval. Between our two points the function is differentiable, hence continuous.",
         r"After the pause: Mean Value Theorem, used without proof: $f(q) - f(p) = f'(c)(q - p)$ for some $c \in (p, q)$, "
         r"if $f$ is continuous on $[p, q]$ and differentiable on $(p, q)$. So some $c \in (x_1, x_2)$ has "
         r"$f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$."),
        ("2:10-3:00", "Look at the two factors on the right. Both are positive, and the pair of points was arbitrary.",
         r"After the pause: $f'(c) > 0$ and $x_2 - x_1 > 0$, so $f(x_2) > f(x_1)$. Hence $f$ is increasing on $(a, b)$."),
    ],
    equations=[r"$f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$"],
    examples=["Miscellaneous Exercise Q13"],
    pauses=[("0:30", "What must the first line of the proof say?", r"Take any $x_1 < x_2$ in $(a, b)$."),
            ("1:20", "Which result links the difference of two values to a derivative?", "The Mean Value Theorem"),
            ("2:10", "Finish the proof.", r"Both factors are positive, so $f(x_2) > f(x_1)$.")],
    takeaway="Take two arbitrary points and let the Mean Value Theorem turn the sign of the derivative into an "
             "inequality of values.", minutes=3,
    post_check=[(r"If $f'(x) < 0$ for all $x$ in $(a, b)$ and $x_1 < x_2$ lie in $(a, b)$, compare $f(x_1)$ and $f(x_2)$.",
                 r"$f(x_1) > f(x_2)$"),
                (r"Is $x^3 + 5x$ increasing on $(-1, 1)$?", r"Yes, since its derivative $3x^2 + 5$ is positive.")],
    summary=r"Two arbitrary points are taken and the Mean Value Theorem, used without proof, turns a positive derivative "
            r"into the inequality that defines an increasing function.")

V672 = video(
    vid="C6-V672", title="The largest cylinder inside a sphere", concept="Miscellaneous Exercise, question 14",
    pages="184",
    objective="Find the height and volume of the cylinder of greatest volume inside a sphere.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "Show that the cylinder of maximum volume inscribed in a sphere of radius R has height two R over "
         "root three, and find that volume. Pause and try it.",
         r"Sphere of radius $R$ with an inscribed cylinder; to show height $\frac{2R}{\sqrt{3}}$ and to find the volume."),
        ("0:30-1:20", "The centre of the sphere is halfway up the cylinder. A right triangle joins the centre, the middle "
         "of the top face and a point of its rim.",
         r"After the pause: $x^2 + \left(\frac{h}{2}\right)^2 = R^2$."),
        ("1:20-2:10", "Remove x squared from the volume and differentiate with respect to h.",
         r"After the pause: $V(h) = \pi\left(R^2 h - \frac{h^3}{4}\right)$, $V'(h) = \pi\left(R^2 - \frac{3h^2}{4}\right)$, "
         r"$0 < h < 2R$."),
        ("2:10-3:00", "Solve, test with the second derivative, and substitute back.",
         r"After the pause: $h = \frac{2R}{\sqrt{3}}$; $V''(h) = -\frac{3\pi h}{2} < 0$; maximum volume "
         r"$\frac{4\pi R^3}{3\sqrt{3}}$."),
    ],
    equations=[r"$V(h) = \pi h\left(R^2 - \frac{h^2}{4}\right)$"],
    examples=["Miscellaneous Exercise Q14"],
    pauses=[("0:30", r"Relate the radius $x$ and height $h$ of the cylinder to $R$.", r"$x^2 + \frac{h^2}{4} = R^2$"),
            ("1:20", r"Write $V(h)$ and find $V'(h)$.", r"$\pi\left(R^2 - \frac{3h^2}{4}\right)$"),
            ("2:10", "Find the best height and the maximum volume.",
             r"$\frac{2R}{\sqrt{3}}$ and $\frac{4\pi R^3}{3\sqrt{3}}$")],
    takeaway="In a sphere, half the height and the radius of the cylinder are the legs of a right triangle.", minutes=3,
    post_check=[(r"For a sphere of radius $\sqrt{3}$, what is the height of the largest inscribed cylinder?", r"$2$"),
                (r"What is the volume of that cylinder?", r"$4\pi$")],
    summary=r"A right triangle relates the radius and height of a cylinder to the radius of the sphere around it. The "
            r"volume is maximised and evaluated.")

V673 = video(
    vid="C6-V673", title="The largest cylinder inside a cone", concept="Miscellaneous Exercise, question 15",
    pages="184",
    objective="Find the height and volume of the cylinder of greatest volume inside a given cone.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "A cylinder stands inside a right circular cone of height h and semi vertical angle alpha. Show that "
         "the largest one is one third as high as the cone, and find its volume. Pause and try it.",
         r"Cone: height $h$, semi vertical angle $\alpha$; inscribed cylinder."),
        ("0:35-1:30", "Slice through the axis. Above the cylinder sits a small cone of height h minus y with the same "
         "angle, which gives the radius of the cylinder.",
         r"After the pause: $x = (h - y)\tan\alpha$ for cylinder radius $x$ and height $y$."),
        ("1:30-2:20", "Write the volume with y alone and differentiate by the product rule. Factorise.",
         r"After the pause: $V(y) = \pi\tan^2\alpha\; y(h - y)^2$, $V'(y) = \pi\tan^2\alpha\,(h - y)(h - 3y)$, "
         r"$0 < y < h$."),
        ("2:20-3:10", "One root leaves no cylinder. At the other the derivative goes from positive to negative.",
         r"After the pause: $y = \frac{h}{3}$ is a maximum."),
        ("3:10-4:00", "Substitute to get the greatest volume.",
         r"After the pause: $V = \pi\tan^2\alpha \cdot \frac{h}{3} \cdot \frac{4h^2}{9} = \frac{4}{27}\pi h^3\tan^2\alpha$."),
    ],
    equations=[r"$V(y) = \pi\tan^2\alpha\; y(h - y)^2$"],
    examples=["Miscellaneous Exercise Q15"],
    pauses=[("0:35", r"Find the radius of the cylinder of height $y$ in terms of $h$, $y$ and $\alpha$.",
             r"$(h - y)\tan\alpha$"),
            ("1:30", r"Write $V(y)$ and factorise $V'(y)$.", r"$\pi\tan^2\alpha\,(h - y)(h - 3y)$"),
            ("2:20", "Which height gives the maximum?", r"$y = \frac{h}{3}$"),
            ("3:10", r"Put $y = \frac{h}{3}$ into $V(y)$ and simplify it to the stated volume.",
             r"$\pi\tan^2\alpha \cdot \frac{h}{3} \cdot \frac{4h^2}{9} = \frac{4}{27}\pi h^3\tan^2\alpha$")],
    takeaway="Similar triangles give the cylinder radius; the best height is a third of the cone.", minutes=4,
    post_check=[(r"A cone has height $9$ and semi vertical angle $\frac{\pi}{4}$. What is the height of the largest "
                 r"inscribed cylinder?", r"$3$"),
                (r"What is the volume of that cylinder?", r"$108\pi$")],
    summary=r"The radius of a cylinder inside a cone is found from the semi vertical angle, and the volume is maximised "
            r"at one third of the height of the cone.")

V674 = video(
    vid="C6-V674", title="How fast does the wheat rise?", concept="Miscellaneous Exercise, question 16", pages="185",
    objective="Find the rate of rise of the depth in a cylinder filled at a known rate.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "A cylindrical tank of radius ten metres is filled with wheat at three hundred and fourteen cubic "
         "metres per hour. At what rate does the depth increase? Pause and choose an option.",
         r"Radius $10$ m, inflow $314$ cubic metres per hour. Options: (A) $1$ m/h, (B) $0.1$ m/h, (C) $1.1$ m/h, "
         r"(D) $0.5$ m/h."),
        ("0:30-1:15", "The radius of a cylinder does not change with the depth. So the volume is a constant multiple of "
         "the depth.",
         r"After the pause: $V = \pi(10)^2 h = 100\pi h$."),
        ("1:15-2:00", "Differentiate, put in the rate of filling and take pi as three point one four.",
         r"After the pause: $314 = 100\pi\frac{dh}{dt}$, so $\frac{dh}{dt} = 1$ m/h with $\pi = 3.14$: option (A)."),
    ],
    equations=[r"$\frac{dV}{dt} = 100\pi\frac{dh}{dt}$"],
    examples=["Miscellaneous Exercise Q16"],
    pauses=[("0:30", r"Write the volume of wheat of depth $h$.", r"$100\pi h$"),
            ("1:15", r"Find $\frac{dh}{dt}$ and name the option.", r"$1$ m/h, option (A)")],
    takeaway="In a cylinder the depth rises at the filling rate divided by the area of the base.", minutes=2,
    post_check=[(r"A cylindrical tank of radius $5$ m is filled at $157$ cubic metres per hour. Taking $\pi = 3.14$, find "
                 r"the rate of rise of the depth.", r"$2$ m/h"),
                (r"In a cylinder of base area $20$ square metres the depth rises at $0.5$ m/h. What is the filling rate?",
                 r"$10$ cubic metres per hour")],
    summary=r"The volume of wheat in a cylindrical tank is written in terms of its depth and differentiated, giving the "
            r"rate at which the depth increases.")

# =========================================================================================== diagrams
D31Q = diagram(
    title="Water in a conical tank",
    description="An inverted right circular cone, vertex down, partly filled with water, with the data of the question.",
    spec="Shaded 3D right circular cone with a vertical axis and the vertex at the bottom, open rim at the top. Water "
         "fills the lower part to about 60 percent of the height, light blue #0072B2, with its elliptical surface. A "
         "dashed vertical arrow from the vertex to the water surface labelled 4 m. A small arc at the vertex between "
         "the axis and the slant side labelled α, with the note tan α = 0.5 beside it. Above the rim a blue arrow "
         "pointing down into the cone labelled 5 m³ per hour." + BG,
    alt="Inverted cone holding water 4 m deep, with semi vertical angle alpha and water poured in from above.",
    checks=["The vertex is at the bottom.", "The 4 m arrow runs from the vertex to the water surface.",
            "The arc α lies between the axis and the slant side."],
    must_not_show=["the radius of the water surface as a number", "the rate of rise of the level"],
    labels=["4 m", "α", "tan α = 0.5", "5 m³ per hour"], diagram_type="geometry_figure",
    reason="A three dimensional vessel with an angle at its vertex.", reason_codes=["SPATIAL_GEOMETRY"])

D31S = diagram(
    title="Radius and depth of the water cone",
    description="The inverted cone with the water surface radius r, the depth h and the semi vertical angle alpha.",
    spec="The same cone as in the question figure. Water surface radius drawn from the axis to the rim of the water "
         "surface and labelled r; depth from the vertex to the water surface labelled h; arc at the vertex labelled α. "
         "In green #009E73 beside the cone: tan α = r/h = 0.5, and under it r = h/2." + BG,
    alt="Water cone showing radius r, depth h and the relation r equals h over 2.",
    checks=["r is perpendicular to the axis.", "h is measured along the axis from the vertex."],
    labels=["r", "h", "α", "tan α = r/h = 0.5", "r = h/2"], diagram_type="geometry_figure",
    reason="The solution reads the relation between r and h from the cone.", reason_codes=["SPATIAL_GEOMETRY"])

D32Q = diagram(
    title="Man walking away from a lamp post",
    description="A vertical lamp post, a man standing some distance away and the shadow cast by the lamp.",
    spec="Horizontal ground line. At the left a vertical segment AB of height 6 units with A on the ground and the lamp "
         "at B, labelled 6 m. Further right a vertical segment MN of height 2 units with M on the ground, labelled 2 m. "
         "A straight ray from B through N meets the ground at S; the part MS of the ground is shaded grey #6B7280 and "
         "labelled shadow. An arrow beside M pointing right labelled 5 km per hour. Take AM = 6 units and MS = 3 units." + BG,
    alt="A 2 m man walking at 5 km per hour away from a 6 m lamp post, with his shadow on the ground.",
    checks=["B, N and S are collinear.", "MN is one third of AB in length."],
    must_not_show=["the rate at which the shadow grows"],
    labels=["A", "B", "M", "N", "S", "6 m", "2 m", "shadow", "5 km per hour"], diagram_type="geometry_figure",
    reason="Similar triangles are formed by the lamp, the man and the ray of light.", reason_codes=["SPATIAL_GEOMETRY"])

D32S = diagram(
    title="Similar triangles of the shadow",
    description="The lamp post, the man and the shadow with the lengths l and s and the two similar triangles.",
    spec="The same layout as the question figure. A dashed arrow under the ground from A to M labelled l and another from "
         "M to S labelled s. Outline triangle ASB in blue #0072B2 and triangle MSN in orange #E69F00. In green #009E73 "
         "near the top right: AS = 3s, and under it l = 2s." + BG,
    alt="Two similar right triangles with the walking distance l and the shadow length s, showing l equals 2s.",
    checks=["B, N and S are collinear.", "MS equals half of AM in the drawing."],
    labels=["A", "B", "M", "N", "S", "6 m", "2 m", "l", "s", "AS = 3s", "l = 2s"], diagram_type="geometry_figure",
    reason="The solution rests on the similar triangles in the drawing.", reason_codes=["SPATIAL_GEOMETRY"])

D33S = diagram(
    title="Sign line of the derivative of the quartic",
    description="A number line cut at minus two, one and three with the sign of the derivative and the behaviour of f on "
                "each part.",
    spec="Horizontal number line with arrows at both ends and ticks at −2, 1 and 3, drawn at proportional positions "
         "between −4 and 5. Above the four parts write the signs −, +, −, + in this order: negative signs in #D55E00, "
         "positive signs in #009E73. Below the parts write falls, rises, falls, rises." + BG,
    alt="Number line showing the derivative negative, positive, negative and positive on the four intervals.",
    checks=["The signs from left to right are minus, plus, minus, plus.", "Ticks are at minus 2, 1 and 3 only."],
    labels=["−2", "1", "3", "−", "+", "falls", "rises"], diagram_type="number_line",
    reason="The printed solution uses a number line to separate the four intervals.", reason_codes=["ANSWER_IS_FIGURE"])

D36Q = diagram(
    title="Sheet with corner squares",
    description="A rectangular sheet 8 m by 3 m with four equal squares marked at its corners to be removed.",
    spec="Rectangle of width 8 units and height 3 units in ink. At each of the four corners a square of side 0.6 units, "
         "shaded grey #6B7280. Dashed fold lines join the inner corners of the squares into a smaller rectangle. Width "
         "labelled 8 m below and height labelled 3 m at the left." + BG,
    alt="A 3 m by 8 m sheet with equal squares at the corners and dashed fold lines.",
    checks=["All four corner squares are equal.", "The overall sides are in the ratio 8 to 3."],
    must_not_show=["the side of a square as a number", "any volume"],
    labels=["8 m", "3 m"], diagram_type="geometry_figure",
    reason="Shows the cutting and folding.", reason_codes=["SPATIAL_GEOMETRY"])

D36S = diagram(
    title="The sheet and the open box",
    description="The cut sheet with side x of each square and the folded open box with its three edges.",
    spec="Left: the rectangle of the question figure with x marked on both sides of each corner square, the inner width "
         "labelled 8 − 2x and the inner height labelled 3 − 2x. Right: an open box in oblique view with height x, length "
         "8 − 2x and breadth 3 − 2x, edges in blue #0072B2. Under the box in green #009E73: 0 < x < 3/2." + BG,
    alt="Cut sheet and the open box of height x, length 8 minus 2x and breadth 3 minus 2x.",
    checks=["The box has no lid.", "The three box edges carry x, 8 − 2x and 3 − 2x."],
    labels=["x", "8 − 2x", "3 − 2x", "0 < x < 3/2"], diagram_type="geometry_figure",
    reason="The solution takes the box dimensions from the net.", reason_codes=["SPATIAL_GEOMETRY"])

DQ2S = diagram(
    title="Isosceles triangle with its altitude",
    description="An isosceles triangle with base b, equal sides x and the altitude to the base.",
    spec="Isosceles triangle with a horizontal base labelled b and both slant sides labelled x. A dashed altitude in "
         "focus colour #CC79A7 from the top vertex to the midpoint of the base, with a right angle mark; half the base "
         "labelled b/2. Beside the altitude in green #009E73: √(x² − b²/4). A small inward arrow on each slant side." + BG,
    alt="Isosceles triangle split by its altitude, whose length is the square root of x squared minus b squared over 4.",
    checks=["The altitude meets the base at its midpoint.", "Both slant sides are equal."],
    labels=["b", "x", "b/2", "√(x² − b²/4)"], diagram_type="geometry_figure",
    reason="The area rests on the altitude construction.", reason_codes=["SPATIAL_GEOMETRY"])

DQ3S = diagram(
    title="Sign of the derivative over one turn",
    description="A number line from zero to two pi with the sign of the derivative on three parts.",
    spec="Horizontal segment from 0 to 2π with ticks at 0, π/2, 3π/2 and 2π at proportional positions. Above the parts "
         "write +, −, +: plus in #009E73, minus in #D55E00. Below the parts write rises, falls, rises." + BG,
    alt="The derivative is positive, then negative, then positive between zero and two pi.",
    checks=["The signs are plus, minus, plus.", "The middle part runs from π/2 to 3π/2."],
    labels=["0", "π/2", "3π/2", "2π", "+", "−", "rises", "falls"], diagram_type="number_line",
    reason="A sign line shows the three intervals at once.")

DQ4S = diagram(
    title="Sign line with a gap at zero",
    description="A number line cut at minus one, zero and one, with zero left out of the domain.",
    spec="Horizontal number line with ticks at −1, 0 and 1, equally spaced. At 0 draw an open circle in focus colour "
         "#CC79A7. Above the four parts write +, −, −, +: plus in #009E73, minus in #D55E00. Below write rises, falls, "
         "falls, rises." + BG,
    alt="The derivative is positive, negative, negative and positive, with zero excluded.",
    checks=["Zero is drawn as an open circle.", "The two middle parts are not merged."],
    labels=["−1", "0", "1", "+", "−", "rises", "falls"], diagram_type="number_line",
    reason="A sign line shows the gap and the four intervals.")

DQ5Q = diagram(
    title="Isosceles triangle in an ellipse",
    description="An ellipse with an inscribed isosceles triangle whose vertex is the right end of the major axis.",
    spec="Axes with the origin O at the centre. Ellipse with horizontal semi axis 5 units and vertical semi axis 3 units. "
         "Point A at (5, 0). Points P at (−0.87, 2.95) and Q at (−0.87, −2.95) on the ellipse. Triangle APQ in blue "
         "#0072B2. Write x²/a² + y²/b² = 1 near the curve." + BG,
    alt="Triangle APQ inscribed in an ellipse with A at one end of the major axis and AP equal to AQ.",
    checks=["A, P and Q lie on the ellipse.", "P and Q are mirror images in the major axis."],
    must_not_show=["any area value", "the triangle of largest area marked as such"],
    labels=["O", "A", "P", "Q", "x", "y", "x²/a² + y²/b² = 1"], diagram_type="geometry_figure",
    reason="Shows the position of the inscribed triangle.", reason_codes=["SPATIAL_GEOMETRY"])

DQ5S = diagram(
    title="Base and height of the inscribed triangle",
    description="The ellipse with the triangle described by one angle, its base and its height.",
    spec="As the question figure, with P labelled P(a cos θ, b sin θ) and Q labelled Q(a cos θ, −b sin θ), A labelled "
         "A(a, 0). Mark the base PQ with a bracket labelled 2b sin θ in orange #E69F00. Draw the height along the x axis "
         "from the midpoint of PQ to A as a dashed segment in focus colour #CC79A7 labelled a(1 − cos θ)." + BG,
    alt="The inscribed triangle with base 2b sine theta and height a times one minus cosine theta.",
    checks=["The height is perpendicular to the base.", "A, P and Q lie on the ellipse."],
    labels=["O", "x", "y", "A(a, 0)", "P(a cos θ, b sin θ)", "Q(a cos θ, −b sin θ)", "2b sin θ", "a(1 − cos θ)"],
    diagram_type="geometry_figure",
    reason="The area formula is read from this construction.", reason_codes=["SPATIAL_GEOMETRY"])

DQ6S = diagram(
    title="Open tank of depth two metres",
    description="An open rectangular tank with base sides x and four over x and depth two metres.",
    spec="Open box in oblique view without a lid. Base edges labelled x and 4/x, vertical edge labelled 2 m. Base face "
         "tinted blue #0072B2, side faces tinted orange #E69F00." + BG,
    alt="Open rectangular tank with base x by 4 over x and depth 2 m.",
    checks=["There is no lid.", "Base and sides have different tints."],
    labels=["x", "4/x", "2 m"], diagram_type="geometry_figure",
    reason="Shows which faces are costed at which rate.", reason_codes=["SPATIAL_GEOMETRY"])

DQ8Q = diagram(
    title="Window with a semicircular top",
    description="A rectangle surmounted by a semicircle, with the total perimeter noted.",
    spec="A rectangle with a semicircle on its top side, the diameter equal to the width of the rectangle. The outer "
         "boundary is drawn thick in ink; the line between rectangle and semicircle is dashed grey #6B7280. Below the "
         "window write total perimeter 10 m." + BG,
    alt="A window shaped as a rectangle with a semicircle on top, of total perimeter 10 m.",
    checks=["The diameter of the semicircle equals the width of the rectangle."],
    must_not_show=["any particular dimension"],
    labels=["total perimeter 10 m"], diagram_type="geometry_figure",
    reason="Shows the shape of the opening.", reason_codes=["SPATIAL_GEOMETRY"])

DQ8S = diagram(
    title="Dimensions of the window",
    description="The window with width x, rectangle height y and semicircle radius x over two.",
    spec="The same window. Width at the bottom labelled x, the two vertical sides labelled y, a radius of the semicircle "
         "drawn from the midpoint of the dashed line and labelled x/2, the arc labelled πx/2. In green #009E73 under the "
         "window: x + 2y + πx/2 = 10." + BG,
    alt="Window labelled with width x, height y, radius x over 2 and arc pi x over 2.",
    checks=["The dashed diameter is not counted in the equation."],
    labels=["x", "y", "x/2", "πx/2", "x + 2y + πx/2 = 10"], diagram_type="geometry_figure",
    reason="The perimeter and area equations are read from the figure.", reason_codes=["SPATIAL_GEOMETRY"])

DQ9Q = diagram(
    title="A point on the hypotenuse",
    description="A right angled triangle with a point on its hypotenuse and its perpendicular distances from the two legs.",
    spec="Right triangle ABC with the right angle at B at the lower left, A above B and C to the right of B. Point P on "
         "AC. Dashed perpendicular from P down to BC, meeting it at M, labelled a. Dashed perpendicular from P left to "
         "AB, meeting it at N, labelled b. Right angle marks at B, M and N." + BG,
    alt="Point P on the hypotenuse of right triangle ABC at distance a from BC and b from AB.",
    checks=["P lies on AC.", "PM is perpendicular to BC and PN is perpendicular to AB."],
    must_not_show=["the length of the hypotenuse"],
    labels=["A", "B", "C", "P", "M", "N", "a", "b"], diagram_type="geometry_figure",
    reason="The position of the point and its two distances must be seen.",
    reason_codes=["SPATIAL_GEOMETRY"])

DQ9S = diagram(
    title="The hypotenuse in two pieces",
    description="The triangle with the angle theta marked twice and the two pieces of the hypotenuse.",
    spec="As the question figure. Mark angle θ at C between CB and CA, and the equal angle θ at P between PN and PA. Label "
         "segment PC as a cosec θ in blue #0072B2 and segment AP as b sec θ in orange #E69F00." + BG,
    alt="Hypotenuse split at P into a cosec theta and b sec theta.",
    checks=["The two angles marked theta are corresponding angles.", "PN is parallel to BC."],
    labels=["A", "B", "C", "P", "M", "N", "a", "b", "θ", "a cosec θ", "b sec θ"], diagram_type="geometry_figure",
    reason="The two pieces of the hypotenuse come from small right triangles.", reason_codes=["SPATIAL_GEOMETRY"])

DQ10S = diagram(
    title="Sign line of the derivative of the product",
    description="A number line cut at minus one, two sevenths and two, with the sign of the derivative on each part.",
    spec="Horizontal number line with ticks at −1, 2/7 and 2 at proportional positions between −2 and 3. Above the four "
         "parts write +, +, −, +: plus in #009E73, minus in #D55E00. Under the ticks write inflexion at −1, maximum at "
         "2/7 and minimum at 2." + BG,
    alt="The derivative keeps its sign at minus one, changes plus to minus at two sevenths and minus to plus at two.",
    checks=["The signs are plus, plus, minus, plus.", "Each word sits under its own tick."],
    labels=["−1", "2/7", "2", "+", "−", "inflexion", "maximum", "minimum"], diagram_type="number_line",
    reason="A sign line carries the whole classification.")

DQ12Q = diagram(
    title="Cone inscribed in a sphere",
    description="A shaded sphere with a right circular cone inscribed in it.",
    spec="Shaded 3D sphere, semi transparent, with centre O. Inside it a right circular cone with its vertex at the top "
         "of the sphere and its base circle on the sphere below the centre, base radius about 0.9 of the sphere radius. "
         "One radius of the sphere from O to the base rim labelled r." + BG,
    alt="A right circular cone with vertex and base circle on a sphere of radius r.",
    checks=["The vertex and the whole base circle lie on the sphere.", "The sphere is shaded as a solid."],
    must_not_show=["the altitude 4r/3", "any numerical altitude"],
    labels=["O", "r"], diagram_type="geometry_figure",
    reason="Shows the inscribed solid.", reason_codes=["SPATIAL_GEOMETRY"])

DQ12S = diagram(
    title="Axial section of sphere and cone",
    description="A circle with an inscribed isosceles triangle, the cross section through the axis.",
    spec="Circle with centre O. Isosceles triangle with the apex at the top of the circle and a horizontal base chord below "
         "the centre. Dashed axis from the apex through O to the midpoint D of the base, labelled h along its whole length "
         "at the left. Segment OD labelled h − r. Half base from D to the right end E labelled x. Radius OE labelled r. "
         "Right angle mark at D. In green #009E73 below: x² = r² − (h − r)²." + BG,
    alt="Cross section showing the right triangle with sides h minus r, x and r.",
    checks=["OE is a radius.", "The triangle ODE has its right angle at D."],
    labels=["O", "D", "E", "h", "h − r", "x", "r", "x² = r² − (h − r)²"], diagram_type="geometry_figure",
    reason="The relation between base radius and altitude is read from this section.",
    reason_codes=["SPATIAL_GEOMETRY"])

DQ14Q = diagram(
    title="Cylinder inscribed in a sphere",
    description="A shaded sphere with a right circular cylinder inscribed in it.",
    spec="Shaded 3D sphere, semi transparent, with centre O. Inside it an upright right circular cylinder whose two rim "
         "circles lie on the sphere, radius about 0.75 of the sphere radius. One radius of the sphere from O to a point of "
         "the upper rim labelled R." + BG,
    alt="A cylinder whose two circular edges lie on a sphere of radius R.",
    checks=["Both rim circles lie on the sphere.", "The cylinder is centred at O."],
    must_not_show=["the height 2R over root 3", "any volume"],
    labels=["O", "R"], diagram_type="geometry_figure",
    reason="Shows the inscribed solid.", reason_codes=["SPATIAL_GEOMETRY"])

DQ14S = diagram(
    title="Axial section of sphere and cylinder",
    description="A circle with an inscribed rectangle and the right triangle linking radius and half height.",
    spec="Circle with centre O. Inscribed rectangle with horizontal and vertical sides, centred at O. From O a dashed "
         "vertical segment to the midpoint T of the top side labelled h/2, from T to the top right corner U labelled x, and "
         "the radius OU labelled R. Right angle mark at T. Height of the rectangle labelled h at the left. In green #009E73 "
         "below: x² + (h/2)² = R²." + BG,
    alt="Cross section showing a right triangle with legs h over 2 and x and hypotenuse R.",
    checks=["U lies on the circle.", "T is the midpoint of the top side."],
    labels=["O", "T", "U", "h", "h/2", "x", "R", "x² + (h/2)² = R²"], diagram_type="geometry_figure",
    reason="The relation between radius and height is read from this section.", reason_codes=["SPATIAL_GEOMETRY"])

DQ15Q = diagram(
    title="Cylinder inscribed in a cone",
    description="A right circular cone with a cylinder standing on its base inside it.",
    spec="Shaded 3D right circular cone, apex at the top, semi transparent. Inside it a right circular cylinder standing "
         "on the base of the cone with the rim of its top face on the cone surface; cylinder height about half the cone "
         "height. Dashed axis; the height of the cone labelled h at the left; arc at the apex between axis and slant side "
         "labelled α." + BG,
    alt="A cylinder inside a cone of height h and semi vertical angle alpha.",
    checks=["The cylinder shares the axis of the cone.", "The top rim lies on the cone surface."],
    must_not_show=["the height h over 3", "any volume"],
    labels=["h", "α"], diagram_type="geometry_figure",
    reason="Shows the inscribed solid and the given angle.", reason_codes=["SPATIAL_GEOMETRY"])

DQ15S = diagram(
    title="Axial section of cone and cylinder",
    description="An isosceles triangle with an inscribed rectangle and the small triangle above it.",
    spec="Isosceles triangle with apex V at the top and horizontal base. Rectangle standing on the base with its top corners "
         "on the slant sides. Dashed axis from V to the base. Rectangle height labelled y, the part of the axis from V to "
         "the top of the rectangle labelled h − y, half the top side labelled x, arc at V labelled α, total height labelled "
         "h. The small right triangle above the rectangle outlined in focus colour #CC79A7. In green #009E73: "
         "x = (h − y) tan α." + BG,
    alt="Cross section showing that the cylinder radius equals h minus y times tan alpha.",
    checks=["The top corners of the rectangle lie on the slant sides.", "y and h − y add up to h."],
    labels=["V", "h", "y", "h − y", "x", "α", "x = (h − y) tan α"], diagram_type="geometry_figure",
    reason="The radius of the cylinder is read from this section.", reason_codes=["SPATIAL_GEOMETRY"])

# =========================================================================================== miscellaneous examples
EG = [
    q(qid="eg30", kind="example", page=177, level="easy", video=V651,
      question=L(r"A car starts from a point P at time $t = 0$ seconds and stops at point Q. The distance $x$, in metres, covered by it, in $t$ seconds is given by",
                 r"$x = t^2 \left(2 - \frac{t}{3}\right)$",
                 r"Find the time taken by it to reach Q and also find distance between P and Q."),
      steps=[r"Let $v$ be the velocity of the car at $t$ seconds. Now $x = t^2\left(2 - \frac{t}{3}\right) = 2t^2 - \frac{t^3}{3}$.",
             r"Therefore $v = \frac{dx}{dt} = 4t - t^2 = t(4 - t)$.",
             r"So $v = 0$ gives $t = 0$ or $t = 4$.",
             r"The car is at rest at P and also at Q. At P, $t = 0$. So at Q, $t = 4$: the car reaches Q after $4$ seconds.",
             r"The distance travelled in $4$ seconds is the value of $x$ at $t = 4$: $x = 4^2\left(2 - \frac{4}{3}\right) = 16 \cdot \frac{2}{3} = \frac{32}{3}$ m."],
      answer=r"The car takes $4$ seconds to reach Q, and PQ $= \frac{32}{3}$ m.",
      verify=["eq(diff(t**2*(2 - t/3), t), t*(4 - t))",
              "sorted(solve(diff(t**2*(2 - t/3), t), t)) == [0, 4]",
              "eq((t**2*(2 - t/3)).subs(t, 4), R(32,3))"]),
    q(qid="eg31", kind="example", page=178, level="medium", video=V652, q_diagram=D31Q, s_diagram=D31S, competency=True,
      question=r"A water tank has the shape of an inverted right circular cone with its axis vertical and vertex lowermost. Its semi-vertical angle is $\tan^{-1}(0.5)$. Water is poured into it at a constant rate of $5$ cubic metre per hour. Find the rate at which the level of the water is rising at the instant when the depth of water in the tank is $4$ m.",
      steps=[r"Let $r$ be the radius of the water surface, $h$ the depth of the water and $\alpha$ the semi-vertical angle. Then $\tan\alpha = \frac{r}{h}$.",
             r"Given $\alpha = \tan^{-1}(0.5)$, so $\frac{r}{h} = 0.5$, that is $r = \frac{h}{2}$.",
             r"The volume of water is $V = \frac{1}{3}\pi r^2 h = \frac{1}{3}\pi\left(\frac{h}{2}\right)^2 h = \frac{\pi h^3}{12}$.",
             r"By the chain rule, $\frac{dV}{dt} = \frac{d}{dh}\left(\frac{\pi h^3}{12}\right) \cdot \frac{dh}{dt} = \frac{\pi}{4}h^2\frac{dh}{dt}$.",
             r"Here $\frac{dV}{dt} = 5$ cubic metre per hour and $h = 4$ m. So $5 = \frac{\pi}{4}(4)^2\frac{dh}{dt} = 4\pi\frac{dh}{dt}$.",
             r"Hence $\frac{dh}{dt} = \frac{5}{4\pi}$. Taking $\pi = \frac{22}{7}$, $\frac{dh}{dt} = \frac{35}{88}$ m per hour."],
      answer=r"The water level is rising at $\frac{5}{4\pi}$ m per hour, that is $\frac{35}{88}$ m per hour with $\pi = \frac{22}{7}$.",
      verify=["eq(R(1,3)*pi*(h/2)**2*h, pi*h**3/12)",
              "eq(5/diff(pi*h**3/12, h).subs(h, 4), 5/(4*pi))",
              "eq(5/(4*R(22,7)), R(35,88))"]),
    q(qid="eg32", kind="example", page=178, level="medium", video=V653, q_diagram=D32Q, s_diagram=D32S, competency=True,
      question=r"A man of height $2$ metres walks at a uniform speed of $5$ km/h away from a lamp post which is $6$ metres high. Find the rate at which the length of his shadow increases.",
      steps=[r"Let AB be the lamp post with the lamp at B, and MN the man at a time $t$. Let AM $= l$ metres and let MS $= s$ metres be his shadow.",
             r"$\triangle MSN \sim \triangle ASB$, so $\frac{MS}{AS} = \frac{MN}{AB} = \frac{2}{6}$.",
             r"Therefore AS $= 3s$. Then AM $= 3s - s = 2s$, that is $l = 2s$.",
             r"Differentiating with respect to $t$: $\frac{dl}{dt} = 2\frac{ds}{dt}$.",
             r"Since $\frac{dl}{dt} = 5$ km/h, we get $\frac{ds}{dt} = \frac{5}{2}$ km/h."],
      answer=r"The length of his shadow increases at the rate of $\frac{5}{2}$ km/h.",
      verify=["eq(solve(s/(l + s) - R(2,6), s)[0], l/2)",
              "eq(diff(solve(s/(5*t + s) - R(2,6), s)[0], t), R(5,2))"]),
    q(qid="eg33", kind="example", page=179, level="medium", video=V654, s_diagram=D33S,
      question=L(r"Find intervals in which the function given by",
                 r"$f(x) = \frac{3}{10}x^4 - \frac{4}{5}x^3 - 3x^2 + \frac{36}{5}x + 11$",
                 r"is",
                 r"(a) increasing",
                 r"(b) decreasing."),
      steps=[r"$f'(x) = \frac{3}{10}(4x^3) - \frac{4}{5}(3x^2) - 3(2x) + \frac{36}{5}$.",
             r"On simplification, $f'(x) = \frac{6}{5}(x^3 - 2x^2 - 5x + 6) = \frac{6}{5}(x - 1)(x + 2)(x - 3)$.",
             r"$f'(x) = 0$ gives $x = -2, 1, 3$. These points divide the real line into $(-\infty, -2)$, $(-2, 1)$, $(1, 3)$ and $(3, \infty)$.",
             r"In $(-\infty, -2)$: $x - 1 < 0$, $x + 2 < 0$, $x - 3 < 0$, so $f'(x) < 0$ and $f$ is decreasing.",
             r"In $(-2, 1)$: $x - 1 < 0$, $x + 2 > 0$, $x - 3 < 0$, so $f'(x) > 0$ and $f$ is increasing.",
             r"In $(1, 3)$: $x - 1 > 0$, $x + 2 > 0$, $x - 3 < 0$, so $f'(x) < 0$ and $f$ is decreasing.",
             r"In $(3, \infty)$: all three factors are positive, so $f'(x) > 0$ and $f$ is increasing."],
      answer=r"(a) $f$ is increasing in $(-2, 1)$ and in $(3, \infty)$. (b) $f$ is decreasing in $(-\infty, -2)$ and in $(1, 3)$.",
      verify=["eq(diff(R(3,10)*x**4 - R(4,5)*x**3 - 3*x**2 + R(36,5)*x + 11, x), R(6,5)*(x - 1)*(x + 2)*(x - 3))",
              "[sign(diff(R(3,10)*x**4 - R(4,5)*x**3 - 3*x**2 + R(36,5)*x + 11, x).subs(x, v)) for v in [-3, 0, 2, 4]] == [-1, 1, -1, 1]"]),
    q(qid="eg34", kind="example", page=180, level="medium", video=V655,
      question=L(r"Show that the function $f$ given by",
                 r"$f(x) = \tan^{-1}(\sin x + \cos x)$, $x > 0$",
                 r"is always an increasing function in $\left(0, \frac{\pi}{4}\right)$."),
      steps=[r"By the chain rule, $f'(x) = \frac{1}{1 + (\sin x + \cos x)^2}(\cos x - \sin x)$.",
             r"Since $(\sin x + \cos x)^2 = 1 + \sin 2x$, this simplifies to $f'(x) = \frac{\cos x - \sin x}{2 + \sin 2x}$.",
             r"$2 + \sin 2x > 0$ for all $x$ in $\left(0, \frac{\pi}{4}\right)$.",
             r"Therefore $f'(x) > 0$ if $\cos x - \sin x > 0$, that is if $\cos x > \sin x$, or $\cot x > 1$ (as $\sin x > 0$ here).",
             r"$\cot x > 1$ if $\tan x < 1$, which holds for $0 < x < \frac{\pi}{4}$.",
             r"Thus $f'(x) > 0$ in $\left(0, \frac{\pi}{4}\right)$, and hence $f$ is increasing there."],
      answer=r"$f'(x) = \frac{\cos x - \sin x}{2 + \sin 2x} > 0$ on $\left(0, \frac{\pi}{4}\right)$, so $f$ is increasing in $\left(0, \frac{\pi}{4}\right)$.",
      verify=["eq(diff(atan(sin(x) + cos(x)), x), (cos(x) - sin(x))/(2 + sin(2*x)))",
              "all(diff(atan(sin(x) + cos(x)), x).subs(x, v).evalf() > 0 for v in [pi/100, pi/8, 6*pi/25])"]),
    q(qid="eg35", kind="example", page=181, level="easy", video=V656,
      question=r"A circular disc of radius $3$ cm is being heated. Due to expansion, its radius increases at the rate of $0.05$ cm/s. Find the rate at which its area is increasing when radius is $3.2$ cm.",
      steps=[r"Let $r$ be the radius of the disc and $A$ its area. Then $A = \pi r^2$.",
             r"By the chain rule, $\frac{dA}{dt} = 2\pi r\frac{dr}{dt}$.",
             r"The radius increases at $\frac{dr}{dt} = 0.05$ cm/s.",
             r"When $r = 3.2$ cm, $\frac{dA}{dt} = 2\pi(3.2)(0.05) = 0.32\pi$ square cm per second.",
             r"The value $3$ cm is the radius of the disc before it expands further; the rate is asked at $r = 3.2$ cm."],
      answer=r"The area is increasing at $0.32\pi$ square cm per second.",
      verify=["eq(diff(pi*r**2, r).subs(r, R(32,10))*R(5,100), R(32,100)*pi)"]),
    q(qid="eg36", kind="example", page=181, level="medium", video=V657, q_diagram=D36Q, s_diagram=D36S, competency=True,
      question=r"An open topped box is to be constructed by removing equal squares from each corner of a $3$ metre by $8$ metre rectangular sheet of aluminium and folding up the sides. Find the volume of the largest such box.",
      steps=[r"Let $x$ metre be the side of each removed square. Then the box has height $x$, length $8 - 2x$ and breadth $3 - 2x$. All three are positive, so $0 < x < \frac{3}{2}$.",
             r"The volume is $V(x) = x(3 - 2x)(8 - 2x) = 4x^3 - 22x^2 + 24x$.",
             r"So $V'(x) = 12x^2 - 44x + 24 = 4(x - 3)(3x - 2)$ and $V''(x) = 24x - 44$.",
             r"$V'(x) = 0$ gives $x = 3$ or $x = \frac{2}{3}$. Why $x \ne 3$: the breadth would be $3 - 2(3) = -3$ metre, which is impossible. So $x = \frac{2}{3}$.",
             r"$V''\left(\frac{2}{3}\right) = 24\left(\frac{2}{3}\right) - 44 = -28 < 0$. So $x = \frac{2}{3}$ is a point of maximum. As it is the only critical point in $\left(0, \frac{3}{2}\right)$, it gives the largest box.",
             r"$V\left(\frac{2}{3}\right) = 4\left(\frac{2}{3}\right)^3 - 22\left(\frac{2}{3}\right)^2 + 24\left(\frac{2}{3}\right) = \frac{200}{27}$ cubic metres."],
      answer=r"The largest box is obtained by removing squares of side $\frac{2}{3}$ m, and its volume is $\frac{200}{27}$ cubic metres.",
      verify=["eq(diff(x*(3 - 2*x)*(8 - 2*x), x), 4*(x - 3)*(3*x - 2))",
              "diff(x*(3 - 2*x)*(8 - 2*x), x, 2).subs(x, R(2,3)) == -28",
              "eq((x*(3 - 2*x)*(8 - 2*x)).subs(x, R(2,3)), R(200,27))"]),
    q(qid="eg37", kind="example", page=182, level="easy", video=V658, competency=True,
      question=r"Manufacturer can sell $x$ items at a price of rupees $\left(5 - \frac{x}{100}\right)$ each. The cost price of $x$ items is Rs $\left(\frac{x}{5} + 500\right)$. Find the number of items he should sell to earn maximum profit.",
      steps=[r"Let $S(x)$ be the selling price of $x$ items and $C(x)$ their cost price. Then $S(x) = \left(5 - \frac{x}{100}\right)x = 5x - \frac{x^2}{100}$ and $C(x) = \frac{x}{5} + 500$.",
             r"The profit is $P(x) = S(x) - C(x) = \frac{24}{5}x - \frac{x^2}{100} - 500$.",
             r"$P'(x) = \frac{24}{5} - \frac{x}{50}$, and $P'(x) = 0$ gives $x = 240$.",
             r"$P''(x) = -\frac{1}{50}$, so $P''(240) < 0$ and $x = 240$ is a point of maximum.",
             r"Hence the manufacturer earns maximum profit when he sells $240$ items."],
      answer=r"He should sell $240$ items.",
      verify=["solve(diff((5 - x/100)*x - (x/5 + 500), x), x) == [240]",
              "diff((5 - x/100)*x - (x/5 + 500), x, 2) == -R(1,50)"]),
]

# =========================================================================================== miscellaneous exercise
MISC = [
    q(qid="misc.q1", kind="misc", page=183, level="easy", assign="c", video=V659,
      question=r"Show that the function given by $f(x) = \frac{\log x}{x}$ has maximum at $x = e$.",
      steps=[r"$f$ is defined for $x > 0$. By the quotient rule, $f'(x) = \frac{\frac{1}{x} \cdot x - \log x}{x^2} = \frac{1 - \log x}{x^2}$.",
             r"$f'(x) = 0$ gives $\log x = 1$, that is $x = e$.",
             r"$f''(x) = \frac{2\log x - 3}{x^3}$, so $f''(e) = -\frac{1}{e^3} < 0$.",
             r"Therefore $x = e$ is a point of local maximum.",
             r"Also $f'(x) > 0$ for $0 < x < e$ and $f'(x) < 0$ for $x > e$, so $f(e) = \frac{1}{e}$ is the greatest value of $f$ on its whole domain."],
      answer=r"$f$ has its maximum at $x = e$, with maximum value $\frac{1}{e}$.",
      verify=["solve(diff(log(x)/x, x), x) == [E]",
              "eq(diff(log(x)/x, x, 2), (2*log(x) - 3)/x**3)",
              "diff(log(x)/x, x, 2).subs(x, E).evalf() < 0"]),
    q(qid="misc.q2", kind="misc", page=183, level="medium", assign="b", video=V660, s_diagram=DQ2S,
      question=r"The two equal sides of an isosceles triangle with fixed base $b$ are decreasing at the rate of $3$ cm per second. How fast is the area decreasing when the two equal sides are equal to the base?",
      hints=[r"Call each equal side $x$. Which line from the top vertex gives the height?",
             r"Write the area using only $x$ and the constant $b$.",
             r"Differentiate with respect to $t$ by the chain rule. A decreasing side has a negative rate.",
             r"Only after differentiating, put $x = b$."],
      errors=[(r"Putting $x = b$ before differentiating", r"Then the area looks constant and its rate comes out as $0$. Differentiate first, then substitute."),
              (r"Taking the height as $x$", r"The height is the altitude to the base: $\sqrt{x^2 - \frac{b^2}{4}}$, not the slant side."),
              (r"Taking $\frac{dx}{dt} = 3$", r"The sides are decreasing, so $\frac{dx}{dt} = -3$ and the area rate must come out negative.")],
      steps=[r"Let each equal side be $x$ cm. The altitude to the base bisects the base, so the height is $\sqrt{x^2 - \frac{b^2}{4}} = \frac{1}{2}\sqrt{4x^2 - b^2}$.",
             r"The area is $A = \frac{1}{2} \cdot b \cdot \frac{1}{2}\sqrt{4x^2 - b^2} = \frac{b}{4}\sqrt{4x^2 - b^2}$.",
             r"By the chain rule, $\frac{dA}{dt} = \frac{b}{4} \cdot \frac{8x}{2\sqrt{4x^2 - b^2}} \cdot \frac{dx}{dt} = \frac{bx}{\sqrt{4x^2 - b^2}}\frac{dx}{dt}$.",
             r"Here $\frac{dx}{dt} = -3$. When $x = b$: $\frac{dA}{dt} = \frac{b \cdot b}{\sqrt{3}\,b}(-3) = -\sqrt{3}\,b$.",
             r"The negative sign shows that the area is decreasing."],
      answer=r"The area is decreasing at the rate of $\sqrt{3}\,b$ square cm per second.",
      verify=["(lambda B: eq(diff(B/4*sqrt(4*x**2 - B**2), x).subs(x, B)*(-3), -sqrt(3)*B))(Symbol('bb', positive=True))",
              "eq(diff(R(10,4)*sqrt(4*x**2 - 100), x).subs(x, 10)*(-3), -10*sqrt(3))"]),
    q(qid="misc.q3", kind="misc", page=183, level="hard", assign="a", video=V661, s_diagram=DQ3S,
      question=L(r"Find the intervals in which the function $f$ given by",
                 r"$f(x) = \frac{4\sin x - 2x - x\cos x}{2 + \cos x}$",
                 r"is",
                 r"(i) increasing",
                 r"(ii) decreasing."),
      steps=[r"$2 + \cos x \ge 1 > 0$, so $f$ is defined for every real $x$. Since $-2x - x\cos x = -x(2 + \cos x)$, we have $f(x) = \frac{4\sin x}{2 + \cos x} - x$.",
             r"$f'(x) = \frac{4\cos x(2 + \cos x) + 4\sin^2 x}{(2 + \cos x)^2} - 1 = \frac{8\cos x + 4}{(2 + \cos x)^2} - 1$.",
             r"So $f'(x) = \frac{8\cos x + 4 - (4 + 4\cos x + \cos^2 x)}{(2 + \cos x)^2} = \frac{\cos x(4 - \cos x)}{(2 + \cos x)^2}$.",
             r"$4 - \cos x > 0$ and $(2 + \cos x)^2 > 0$ for every $x$. So the sign of $f'(x)$ is the sign of $\cos x$.",
             r"$\cos x > 0$ on $\left(2n\pi - \frac{\pi}{2}, 2n\pi + \frac{\pi}{2}\right)$ and $\cos x < 0$ on $\left(2n\pi + \frac{\pi}{2}, 2n\pi + \frac{3\pi}{2}\right)$, where $n \in \mathbf{Z}$.",
             r"The question names no interval, so these are the answers for all real $x$. On $(0, 2\pi)$: $f' > 0$ on $\left(0, \frac{\pi}{2}\right)$ and $\left(\frac{3\pi}{2}, 2\pi\right)$, and $f' < 0$ on $\left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$."],
      answer=L(r"For $n \in \mathbf{Z}$: (i) increasing on each interval $\left(2n\pi - \frac{\pi}{2}, 2n\pi + \frac{\pi}{2}\right)$; (ii) decreasing on each interval $\left(2n\pi + \frac{\pi}{2}, 2n\pi + \frac{3\pi}{2}\right)$.",
               r"On $(0, 2\pi)$: increasing on $\left(0, \frac{\pi}{2}\right)$ and on $\left(\frac{3\pi}{2}, 2\pi\right)$, decreasing on $\left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$."),
      verify=["eq(diff((4*sin(x) - 2*x - x*cos(x))/(2 + cos(x)), x), cos(x)*(4 - cos(x))/(2 + cos(x))**2)",
              "[sign(diff((4*sin(x) - 2*x - x*cos(x))/(2 + cos(x)), x).subs(x, v).evalf()) for v in [pi/4, pi, 7*pi/4]] == [1, -1, 1]"]),
    q(qid="misc.q4", kind="misc", page=183, level="medium", assign="b", video=V662, s_diagram=DQ4S,
      question=L(r"Find the intervals in which the function $f$ given by $f(x) = x^3 + \frac{1}{x^3}$, $x \ne 0$ is",
                 r"(i) increasing",
                 r"(ii) decreasing."),
      hints=[r"Differentiate and write $f'(x)$ as a single fraction.",
             r"Which factor of the fraction can change sign?",
             r"Mark on a number line every zero of $f'$ and every point where $f$ is not defined."],
      errors=[(r"Writing: decreasing on $(-1, 1)$", r"$x = 0$ is not in the domain, and $f\left(-\frac{1}{2}\right) < f\left(\frac{1}{2}\right)$. State $(-1, 0)$ and $(0, 1)$ separately."),
              (r"Differentiating $\frac{1}{x^3}$ as $\frac{1}{3x^2}$", r"Write it as $x^{-3}$; its derivative is $-3x^{-4}$."),
              (r"Solving $x^6 = 1$ as $x = 1$ only", r"$x = -1$ is also a root, so there are two turning points.")],
      steps=[r"For $x \ne 0$, $f'(x) = 3x^2 - \frac{3}{x^4} = \frac{3(x^6 - 1)}{x^4} = \frac{3(x^2 - 1)(x^4 + x^2 + 1)}{x^4}$.",
             r"$x^4 > 0$ and $x^4 + x^2 + 1 > 0$, so the sign of $f'(x)$ is the sign of $x^2 - 1$.",
             r"$f'(x) = 0$ at $x = -1$ and $x = 1$, and $f$ is not defined at $x = 0$. These give $(-\infty, -1)$, $(-1, 0)$, $(0, 1)$ and $(1, \infty)$.",
             r"$f'(x) > 0$ on $(-\infty, -1)$ and on $(1, \infty)$.",
             r"$f'(x) < 0$ on $(-1, 0)$ and on $(0, 1)$.",
             r"The two decreasing intervals cannot be joined: $f\left(-\frac{1}{2}\right) = -\frac{65}{8}$ is less than $f\left(\frac{1}{2}\right) = \frac{65}{8}$."],
      answer=r"(i) $f$ is increasing on $(-\infty, -1)$ and on $(1, \infty)$. (ii) $f$ is decreasing on $(-1, 0)$ and on $(0, 1)$.",
      verify=["eq(diff(x**3 + x**-3, x), 3*(x**6 - 1)/x**4)",
              "[sign(diff(x**3 + x**-3, x).subs(x, v)) for v in [-2, -R(1,2), R(1,2), 2]] == [1, -1, -1, 1]",
              "(x**3 + x**-3).subs(x, -R(1,2)) == -R(65,8) and (x**3 + x**-3).subs(x, R(1,2)) == R(65,8)"]),
    q(qid="misc.q5", kind="misc", page=184, level="hard", assign="b", video=V663, q_diagram=DQ5Q, s_diagram=DQ5S,
      question=r"Find the maximum area of an isosceles triangle inscribed in the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ with its vertex at one end of the major axis.",
      hints=[r"Take $a > b$ and put the vertex at $(a, 0)$. Where must the other two corners be, if the two sides from this vertex are equal?",
             r"Describe a point of the ellipse as $(a\cos\theta, b\sin\theta)$.",
             r"Which side is the base, and how long is the height measured to the vertex?",
             r"After differentiating, use $\cos 2\theta = 2\cos^2\theta - 1$ and factorise."],
      errors=[(r"Taking the height as $a\cos\theta$", r"The height runs from the base at $x = a\cos\theta$ to the vertex at $x = a$, so it is $a(1 - \cos\theta)$."),
              (r"Restricting $\theta$ to $\left(0, \frac{\pi}{2}\right)$", r"The base may lie on the far side of the centre. $\theta$ runs through $(0, \pi)$, and the critical angle is obtuse."),
              (r"Accepting $\cos\theta = 1$ as the answer", r"At $\theta = 0$ the triangle collapses to a point and has area $0$.")],
      steps=[r"Let $a > b$, so the major axis lies along the $x$ axis, and let the vertex be $A(a, 0)$. (If $b > a$, interchange the roles of the axes; the same value results.)",
             r"For a point $(a\cos\theta, b\sin\theta)$, with $c = \cos\theta$, the square of its distance from $A$ is $(1 - c)\left(a^2(1 - c) + b^2(1 + c)\right)$. Its derivative with respect to $c$ is $-2\left(a^2(1 - c) + b^2 c\right) < 0$ since $a > b$. So equal distances from $A$ force equal values of $c$: the other two corners are mirror images in the major axis.",
             r"Take the corners $P(a\cos\theta, b\sin\theta)$ and $Q(a\cos\theta, -b\sin\theta)$, where $0 < \theta < \pi$. Base $PQ = 2b\sin\theta$ and height $= a(1 - \cos\theta)$.",
             r"The area is $\Delta(\theta) = \frac{1}{2}(2b\sin\theta) \cdot a(1 - \cos\theta) = ab\sin\theta(1 - \cos\theta)$.",
             r"$\Delta'(\theta) = ab(\cos\theta - \cos 2\theta) = ab(1 - \cos\theta)(1 + 2\cos\theta)$.",
             r"In $(0, \pi)$, $1 - \cos\theta > 0$, so $\Delta'(\theta) = 0$ only when $\cos\theta = -\frac{1}{2}$, that is $\theta = \frac{2\pi}{3}$.",
             r"$\Delta' > 0$ for $\theta < \frac{2\pi}{3}$ and $\Delta' < 0$ for $\theta > \frac{2\pi}{3}$, so the area is greatest at $\theta = \frac{2\pi}{3}$.",
             r"$\Delta\left(\frac{2\pi}{3}\right) = ab \cdot \frac{\sqrt{3}}{2} \cdot \left(1 + \frac{1}{2}\right) = \frac{3\sqrt{3}}{4}ab$."],
      answer=r"The maximum area is $\frac{3\sqrt{3}}{4}ab$ square units.",
      verify=["eq(diff(a*b*sin(theta)*(1 - cos(theta)), theta), a*b*(1 - cos(theta))*(1 + 2*cos(theta)))",
              "eq((a*b*sin(theta)*(1 - cos(theta))).subs(theta, 2*pi/3), 3*sqrt(3)*a*b/4)",
              "eq((a*cos(theta) - a)**2 + (b*sin(theta))**2, (1 - cos(theta))*(a**2*(1 - cos(theta)) + b**2*(1 + cos(theta))))",
              "eq(diff((1 - c)*(a**2*(1 - c) + b**2*(1 + c)), c), -2*(a**2*(1 - c) + b**2*c))"]),
    q(qid="misc.q6", kind="misc", page=184, level="medium", assign="c", video=V664, s_diagram=DQ6S, competency=True,
      question=r"A tank with rectangular base and rectangular sides, open at the top is to be constructed so that its depth is $2$ m and volume is $8\,\text{m}^3$. If building of tank costs Rs $70$ per sq metres for the base and Rs $45$ per square metre for sides. What is the cost of least expensive tank?",
      steps=[r"Let the base be $x$ m by $y$ m. Volume: $2xy = 8$, so $y = \frac{4}{x}$ with $x > 0$.",
             r"Area of the base $= xy = 4$ square metres. Area of the four sides $= 2(2x) + 2(2y) = 4x + \frac{16}{x}$ square metres.",
             r"The cost in rupees is $C(x) = 70(4) + 45\left(4x + \frac{16}{x}\right) = 280 + 180x + \frac{720}{x}$.",
             r"$C'(x) = 180 - \frac{720}{x^2} = 0$ gives $x^2 = 4$, so $x = 2$ (as $x > 0$).",
             r"$C''(x) = \frac{1440}{x^3} > 0$, so $x = 2$ gives the minimum cost.",
             r"$C(2) = 280 + 360 + 360 = 1000$."],
      answer=r"The least expensive tank costs Rs $1000$ (base $2$ m by $2$ m).",
      verify=["solve(diff(280 + 180*(x + 4/x), x), x) == [-2, 2]",
              "(70*4 + 45*(4*x + 16/x)).subs(x, 2) == 1000",
              "diff(280 + 180*(x + 4/x), x, 2).subs(x, 2) > 0"]),
    q(qid="misc.q7", kind="misc", page=184, level="medium", assign="b", video=V665,
      question=r"The sum of the perimeter of a circle and square is $k$, where $k$ is some constant. Prove that the sum of their areas is least when the side of square is double the radius of the circle.",
      hints=[r"Name the radius and the side. Write the condition on the two perimeters.",
             r"Solve the condition for the side and write the total area as a function of the radius alone.",
             r"At the critical point, do not rush to a formula for $r$: look for what $k - 2\pi r$ equals."],
      errors=[(r"Differentiating $\pi r^2 + a^2$ with $a$ treated as a constant", r"$a$ depends on $r$ through $2\pi r + 4a = k$. Eliminate it first, or use $\frac{da}{dr} = -\frac{\pi}{2}$."),
              (r"Using $\pi r^2 + 4a = k$", r"The condition is on perimeters: the circle contributes $2\pi r$."),
              (r"Stopping at $r = \frac{k}{2\pi + 8}$", r"The statement to prove compares the side with the radius, and you must also show that the area is least there.")],
      steps=[r"Let the radius of the circle be $r$ and the side of the square be $a$. Then $2\pi r + 4a = k$, so $a = \frac{k - 2\pi r}{4}$, with $0 < r < \frac{k}{2\pi}$.",
             r"The sum of the areas is $S(r) = \pi r^2 + a^2 = \pi r^2 + \frac{(k - 2\pi r)^2}{16}$.",
             r"$S'(r) = 2\pi r - \frac{\pi(k - 2\pi r)}{4}$.",
             r"$S'(r) = 0$ gives $8r = k - 2\pi r$, that is $r = \frac{k}{2\pi + 8}$.",
             r"$S''(r) = 2\pi + \frac{\pi^2}{2} > 0$, so this value of $r$ gives the least sum of areas.",
             r"At this value $k - 2\pi r = 8r$, so $a = \frac{8r}{4} = 2r$."],
      answer=r"The sum of the areas is least when $r = \frac{k}{2\pi + 8}$, and then the side of the square is $a = 2r$, double the radius.",
      verify=["eq(solve(diff(pi*r**2 + ((k - 2*pi*r)/4)**2, r), r)[0], k/(2*pi + 8))",
              "eq((k - 2*pi*(k/(2*pi + 8)))/4, 2*k/(2*pi + 8))",
              "eq(diff(pi*r**2 + ((k - 2*pi*r)/4)**2, r, 2), 2*pi + pi**2/2)"]),
    q(qid="misc.q8", kind="misc", page=184, level="medium", assign="b", video=V666, q_diagram=DQ8Q, s_diagram=DQ8S,
      competency=True,
      question=r"A window is in the form of a rectangle surmounted by a semicircular opening. The total perimeter of the window is $10$ m. Find the dimensions of the window to admit maximum light through the whole opening.",
      hints=[r"Let the width of the rectangle be $x$. What is the radius of the semicircle?",
             r"Which lengths make up the outer boundary of the window? Set their sum equal to $10$.",
             r"Maximum light means maximum area of rectangle and half disc together.",
             r"Eliminate the height of the rectangle before differentiating."],
      errors=[(r"Including the diameter in the perimeter", r"The line where the semicircle meets the rectangle is inside the window, not on its boundary."),
              (r"Using the area $\frac{\pi x^2}{2}$ for the half disc", r"The radius is $\frac{x}{2}$, so the half disc has area $\frac{1}{2}\pi\left(\frac{x}{2}\right)^2 = \frac{\pi x^2}{8}$."),
              (r"Maximising only the area of the rectangle", r"Light enters through the whole opening, so the semicircle must be counted.")],
      steps=[r"Let the width of the window be $x$ m (the diameter of the semicircle) and the height of the rectangle be $y$ m.",
             r"Perimeter: $x + 2y + \frac{\pi x}{2} = 10$, so $y = 5 - \frac{x}{2} - \frac{\pi x}{4}$, with $0 < x < \frac{20}{\pi + 2}$.",
             r"The area is $A = xy + \frac{1}{2}\pi\left(\frac{x}{2}\right)^2 = 5x - \frac{x^2}{2} - \frac{\pi x^2}{4} + \frac{\pi x^2}{8} = 5x - \frac{x^2}{2} - \frac{\pi x^2}{8}$.",
             r"$A'(x) = 5 - x - \frac{\pi x}{4} = 0$ gives $x = \frac{20}{\pi + 4}$.",
             r"$A''(x) = -1 - \frac{\pi}{4} < 0$, so the area is maximum there.",
             r"Then $y = 5 - \frac{x(2 + \pi)}{4} = 5 - \frac{5(\pi + 2)}{\pi + 4} = \frac{10}{\pi + 4}$, and the radius of the semicircle is $\frac{x}{2} = \frac{10}{\pi + 4}$."],
      answer=r"Width of the window $\frac{20}{\pi + 4}$ m, height of the rectangular part $\frac{10}{\pi + 4}$ m, radius of the semicircle $\frac{10}{\pi + 4}$ m.",
      verify=["eq(solve(diff(x*(5 - x/2 - pi*x/4) + pi*(x/2)**2/2, x), x)[0], 20/(pi + 4))",
              "eq(5 - (20/(pi + 4))/2 - pi*(20/(pi + 4))/4, 10/(pi + 4))",
              "eq(x + 2*(5 - x/2 - pi*x/4) + pi*x/2, 10)"]),
    q(qid="misc.q9", kind="misc", page=184, level="hard", assign="a", video=V667, q_diagram=DQ9Q, s_diagram=DQ9S,
      question=L(r"A point on the hypotenuse of a right angled triangle is at distance $a$ and $b$ from the sides of the triangle.",
                 r"Show that the minimum length of the hypotenuse is $\left(a^{\frac{2}{3}} + b^{\frac{2}{3}}\right)^{\frac{3}{2}}$."),
      steps=[r"Let triangle $ABC$ have its right angle at $B$, and let $P$ on the hypotenuse $AC$ be at distance $PM = a$ from $BC$ and $PN = b$ from $AB$. Let $\angle ACB = \theta$, $0 < \theta < \frac{\pi}{2}$.",
             r"In $\triangle PMC$, $PC = a\,\operatorname{cosec}\theta$. Since $PN$ is parallel to $BC$, $\angle APN = \theta$, so in $\triangle ANP$, $AP = b\sec\theta$.",
             r"The length of the hypotenuse is $L(\theta) = a\,\operatorname{cosec}\theta + b\sec\theta$.",
             r"$L'(\theta) = -a\,\operatorname{cosec}\theta\cot\theta + b\sec\theta\tan\theta = \frac{b\sin^3\theta - a\cos^3\theta}{\sin^2\theta\cos^2\theta}$.",
             r"$L'(\theta) = 0$ gives $\tan^3\theta = \frac{a}{b}$, that is $\tan\theta = \left(\frac{a}{b}\right)^{1/3}$.",
             r"The numerator is $\cos^3\theta\,(b\tan^3\theta - a)$. As $\tan\theta$ increases with $\theta$, $L'$ changes from negative to positive here. So $L$ is minimum. (Also $L$ grows without bound near both ends of the interval.)",
             r"For this $\theta$, $\sin\theta = \frac{a^{1/3}}{\sqrt{a^{2/3} + b^{2/3}}}$ and $\cos\theta = \frac{b^{1/3}}{\sqrt{a^{2/3} + b^{2/3}}}$.",
             r"So the minimum length is $L = a^{2/3}\sqrt{a^{2/3} + b^{2/3}} + b^{2/3}\sqrt{a^{2/3} + b^{2/3}} = \left(a^{2/3} + b^{2/3}\right)^{3/2}$."],
      answer=r"The minimum length of the hypotenuse is $\left(a^{2/3} + b^{2/3}\right)^{3/2}$, attained when $\tan\theta = \left(\frac{a}{b}\right)^{1/3}$.",
      verify=["eq(diff(a/sin(theta) + b/cos(theta), theta), (b*sin(theta)**3 - a*cos(theta)**3)/(sin(theta)**2*cos(theta)**2))",
              "eq(diff(8/sin(theta) + 27/cos(theta), theta).subs(theta, atan(R(2,3))), 0)",
              "eq((8/sin(theta) + 27/cos(theta)).subs(theta, atan(R(2,3))), (4 + 9)**R(3,2))",
              "eq(a/(a**R(1,3)/sqrt(a**R(2,3) + b**R(2,3))) + b/(b**R(1,3)/sqrt(a**R(2,3) + b**R(2,3))), (a**R(2,3) + b**R(2,3))**R(3,2))"]),
    q(qid="misc.q10", kind="misc", page=184, level="medium", assign="a", video=V668, s_diagram=DQ10S,
      question=L(r"Find the points at which the function $f$ given by $f(x) = (x - 2)^4 (x + 1)^3$ has",
                 r"(i) local maxima",
                 r"(ii) local minima",
                 r"(iii) point of inflexion"),
      steps=[r"$f'(x) = 4(x - 2)^3 (x + 1)^3 + 3(x - 2)^4 (x + 1)^2 = (x - 2)^3 (x + 1)^2 (7x - 2)$.",
             r"$f'(x) = 0$ gives the critical points $x = -1$, $x = \frac{2}{7}$ and $x = 2$.",
             r"At $x = -1$: $(x + 1)^2$ does not change sign, and $(x - 2)^3 (7x - 2) > 0$ on both sides. So $f'$ stays positive: $x = -1$ is a point of inflexion.",
             r"At $x = \frac{2}{7}$: $f' > 0$ just to the left and $f' < 0$ just to the right. So it is a point of local maxima.",
             r"At $x = 2$: $f' < 0$ just to the left and $f' > 0$ just to the right. So it is a point of local minima."],
      answer=r"(i) local maximum at $x = \frac{2}{7}$; (ii) local minimum at $x = 2$; (iii) point of inflexion at $x = -1$.",
      verify=["eq(diff((x - 2)**4*(x + 1)**3, x), (x - 2)**3*(x + 1)**2*(7*x - 2))",
              "[sign(diff((x - 2)**4*(x + 1)**3, x).subs(x, v)) for v in [-2, 0, 1, 3]] == [1, 1, -1, 1]"]),
    q(qid="misc.q11", kind="misc", page=184, level="medium", assign="c", video=V669,
      question=r"Find the absolute maximum and minimum values of the function $f$ given by $f(x) = \cos^2 x + \sin x$, $x \in [0, \pi]$",
      steps=[r"$f'(x) = -2\cos x\sin x + \cos x = \cos x(1 - 2\sin x)$.",
             r"In $[0, \pi]$, $f'(x) = 0$ gives $\cos x = 0$, that is $x = \frac{\pi}{2}$, or $\sin x = \frac{1}{2}$, that is $x = \frac{\pi}{6}, \frac{5\pi}{6}$.",
             r"The end points are $x = 0$ and $x = \pi$.",
             r"$f(0) = 1$, $f\left(\frac{\pi}{6}\right) = \frac{3}{4} + \frac{1}{2} = \frac{5}{4}$, $f\left(\frac{\pi}{2}\right) = 1$, $f\left(\frac{5\pi}{6}\right) = \frac{5}{4}$, $f(\pi) = 1$.",
             r"The greatest of these values is $\frac{5}{4}$ and the least is $1$."],
      answer=r"Absolute maximum value $\frac{5}{4}$ at $x = \frac{\pi}{6}$ and $\frac{5\pi}{6}$; absolute minimum value $1$ at $x = 0$, $\frac{\pi}{2}$ and $\pi$.",
      verify=["eq(diff(cos(x)**2 + sin(x), x), cos(x)*(1 - 2*sin(x)))",
              "[(cos(x)**2 + sin(x)).subs(x, v) for v in [0, pi/6, pi/2, 5*pi/6, pi]] == [1, R(5,4), 1, R(5,4), 1]"]),
    q(qid="misc.q12", kind="misc", page=184, level="medium", assign="b", video=V670, q_diagram=DQ12Q, s_diagram=DQ12S,
      question=r"Show that the altitude of the right circular cone of maximum volume that can be inscribed in a sphere of radius $r$ is $\frac{4r}{3}$.",
      hints=[r"Draw the section of sphere and cone through the axis of the cone.",
             r"If the altitude is $h$, how far is the centre of the sphere from the base of the cone?",
             r"Use a right triangle to write the square of the base radius in terms of $h$, then form the volume."],
      errors=[(r"Using $r$ for the base radius of the cone", r"$r$ is the radius of the sphere. Give the base radius another letter."),
              (r"Writing the base radius squared as $r^2 - h^2$", r"The distance from the centre to the base is $h - r$, not $h$."),
              (r"Taking $h = 0$ as the answer", r"$h = 0$ gives a cone of zero volume, a minimum.")],
      steps=[r"Let the cone have altitude $h$ and base radius $x$. The axis passes through the centre $O$ of the sphere, and the distance of $O$ from the base is $|h - r|$.",
             r"By Pythagoras, $x^2 = r^2 - (h - r)^2 = 2rh - h^2$, where $0 < h < 2r$.",
             r"The volume is $V(h) = \frac{1}{3}\pi x^2 h = \frac{\pi}{3}(2rh^2 - h^3)$.",
             r"$V'(h) = \frac{\pi}{3}(4rh - 3h^2) = \frac{\pi}{3}h(4r - 3h)$.",
             r"$V'(h) = 0$ with $h > 0$ gives $h = \frac{4r}{3}$.",
             r"$V''(h) = \frac{\pi}{3}(4r - 6h)$, so $V''\left(\frac{4r}{3}\right) = -\frac{4\pi r}{3} < 0$. Hence the volume is maximum."],
      answer=r"The cone of maximum volume has altitude $\frac{4r}{3}$.",
      verify=["eq(r**2 - (h - r)**2, 2*r*h - h**2)",
              "eq(diff(pi*h*(2*r*h - h**2)/3, h).subs(h, 4*r/3), 0)",
              "eq(diff(pi*h*(2*r*h - h**2)/3, h, 2).subs(h, 4*r/3), -4*pi*r/3)"]),
    q(qid="misc.q13", kind="misc", page=184, level="medium", assign="c", video=V671,
      question=r"Let $f$ be a function defined on $[a, b]$ such that $f'(x) > 0$, for all $x \in (a, b)$. Then prove that $f$ is an increasing function on $(a, b)$.",
      steps=[r"A result used without proof: the Mean Value Theorem. If $f$ is continuous on $[p, q]$ and differentiable on $(p, q)$, then there is a point $c$ in $(p, q)$ with $f(q) - f(p) = f'(c)(q - p)$.",
             r"Let $x_1, x_2 \in (a, b)$ with $x_1 < x_2$.",
             r"$f'$ exists at every point of $(a, b)$, so $f$ is differentiable, and therefore continuous, on $[x_1, x_2]$.",
             r"By the Mean Value Theorem on $[x_1, x_2]$, there is a point $c \in (x_1, x_2)$ with $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$.",
             r"Since $c \in (a, b)$, $f'(c) > 0$. Also $x_2 - x_1 > 0$.",
             r"Hence $f(x_2) - f(x_1) > 0$, that is $f(x_1) < f(x_2)$.",
             r"As $x_1$ and $x_2$ were arbitrary, $f$ is increasing (indeed strictly increasing) on $(a, b)$."],
      answer=r"For all $x_1 < x_2$ in $(a, b)$, $f(x_2) - f(x_1) = f'(c)(x_2 - x_1) > 0$, so $f$ is increasing on $(a, b)$.",
      verify=["all(diff(x**3 + x, x).subs(x, v) > 0 for v in [-1, 0, 2])",
              "(x**3 + x).subs(x, 1) < (x**3 + x).subs(x, 2)",
              "eq((x**2).subs(x, 3) - (x**2).subs(x, 1), diff(x**2, x).subs(x, 2)*(3 - 1))"]),
    q(qid="misc.q14", kind="misc", page=184, level="medium", assign="c", video=V672, q_diagram=DQ14Q, s_diagram=DQ14S,
      question=r"Show that the height of the cylinder of maximum volume that can be inscribed in a sphere of radius $R$ is $\frac{2R}{\sqrt{3}}$. Also find the maximum volume.",
      steps=[r"Let the cylinder have height $h$ and base radius $x$. The centre of the sphere is the midpoint of the axis, so $x^2 + \left(\frac{h}{2}\right)^2 = R^2$.",
             r"Thus $x^2 = R^2 - \frac{h^2}{4}$, where $0 < h < 2R$.",
             r"The volume is $V(h) = \pi x^2 h = \pi\left(R^2 h - \frac{h^3}{4}\right)$.",
             r"$V'(h) = \pi\left(R^2 - \frac{3h^2}{4}\right) = 0$ gives $h = \frac{2R}{\sqrt{3}}$.",
             r"$V''(h) = -\frac{3\pi h}{2} < 0$, so the volume is maximum at this height.",
             r"Maximum volume $= \pi \cdot \frac{2R}{\sqrt{3}}\left(R^2 - \frac{R^2}{3}\right) = \frac{4\pi R^3}{3\sqrt{3}}$."],
      answer=r"The height is $\frac{2R}{\sqrt{3}}$ and the maximum volume is $\frac{4\pi R^3}{3\sqrt{3}}$ cubic units.",
      verify=["eq(diff(pi*(r**2 - h**2/4)*h, h).subs(h, 2*r/sqrt(3)), 0)",
              "diff(pi*(r**2 - h**2/4)*h, h, 2) == -3*pi*h/2",
              "eq((pi*(r**2 - h**2/4)*h).subs(h, 2*r/sqrt(3)), 4*pi*r**3/(3*sqrt(3)))"]),
    q(qid="misc.q15", kind="misc", page=184, level="hard", assign="b", video=V673, q_diagram=DQ15Q, s_diagram=DQ15S,
      question=r"Show that height of the cylinder of greatest volume which can be inscribed in a right circular cone of height $h$ and semi vertical angle $\alpha$ is one-third that of the cone and the greatest volume of cylinder is $\frac{4}{27}\pi h^3 \tan^2\alpha$.",
      hints=[r"Draw the section through the common axis. Call the radius of the cylinder $x$ and its height $y$.",
             r"The part of the cone above the cylinder is a smaller cone with the same semi vertical angle. What is its height?",
             r"Write the volume as a function of $y$ only; $h$ and $\alpha$ are constants.",
             r"Differentiate with the product rule and take out the common factor instead of expanding."],
      errors=[(r"Using $x = y\tan\alpha$", r"$y$ is the height of the cylinder measured from the base. The angle at the vertex sees the height $h - y$ above the cylinder."),
              (r"Differentiating with respect to $h$", r"The cone is given, so $h$ and $\alpha$ are fixed. The variable is the size of the cylinder."),
              (r"Choosing $y = h$", r"Then the radius is $0$ and the volume is $0$.")],
      steps=[r"Let the cylinder have radius $x$ and height $y$. Its top rim lies on the cone, at distance $h - y$ below the vertex, so $x = (h - y)\tan\alpha$, with $0 < y < h$.",
             r"The volume is $V(y) = \pi x^2 y = \pi\tan^2\alpha \cdot y(h - y)^2$.",
             r"$V'(y) = \pi\tan^2\alpha\left[(h - y)^2 - 2y(h - y)\right] = \pi\tan^2\alpha\,(h - y)(h - 3y)$.",
             r"$V'(y) = 0$ with $0 < y < h$ gives $y = \frac{h}{3}$.",
             r"$V' > 0$ for $y < \frac{h}{3}$ and $V' < 0$ for $y > \frac{h}{3}$, so the volume is greatest at $y = \frac{h}{3}$, one third of the height of the cone.",
             r"The greatest volume is $\pi\tan^2\alpha \cdot \frac{h}{3}\left(\frac{2h}{3}\right)^2 = \frac{4}{27}\pi h^3\tan^2\alpha$."],
      answer=r"The cylinder of greatest volume has height $\frac{h}{3}$ and volume $\frac{4}{27}\pi h^3\tan^2\alpha$ cubic units.",
      verify=["eq(diff(pi*(h - y)**2*tan(alpha)**2*y, y), pi*tan(alpha)**2*(h - y)*(h - 3*y))",
              "eq((pi*(h - y)**2*tan(alpha)**2*y).subs(y, h/3), 4*pi*h**3*tan(alpha)**2/27)"]),
    q(qid="misc.q16", kind="misc", page=185, level="easy", assign="c", video=V674, competency=True,
      question=L(r"A cylindrical tank of radius $10$ m is being filled with wheat at the rate of $314$ cubic metre per hour. Then the depth of the wheat is increasing at the rate of",
                 r"(A) $1$ m/h",
                 r"(B) $0.1$ m/h",
                 r"(C) $1.1$ m/h",
                 r"(D) $0.5$ m/h"),
      steps=[r"Let $h$ m be the depth of the wheat. The volume is $V = \pi(10)^2 h = 100\pi h$.",
             r"Differentiating with respect to $t$: $\frac{dV}{dt} = 100\pi\frac{dh}{dt}$.",
             r"So $314 = 100\pi\frac{dh}{dt}$.",
             r"Taking $\pi = 3.14$, $\frac{dh}{dt} = \frac{314}{314} = 1$ m/h."],
      answer=r"(A) $1$ m/h",
      verify=["eq(314/(R(314,100)*10**2), 1)",
              "eq(diff(pi*10**2*h, h), 100*pi)"]),
]

# =========================================================================================== teaching cards
C_METHOD = concept(
    name="Reading a Mixed Derivative Question", role="recall", pages="147 to 186", videos=[V601], diagrams=[I_METHOD],
    key_terms=["rate of change", "critical point", "absolute maximum"],
    objective=r"Choose the derivative method that a mixed question calls for from its wording.", bloom="Evaluate",
    blocks=[
        ("text", r"A mixed question does not say which idea it needs. Its wording does. Read it once for the data and once for what is asked."),
        ("text", r"The same expression can call for different first steps. For $x^2 - 8x$, asking where it increases needs the sign of $2x - 8$. Asking for its greatest value on $[0, 10]$ needs the values at $0$, $4$ and $10$."),
        ("summary", L(r"How fast, at what rate: link the quantities and differentiate with respect to time.",
                      r"Increasing or decreasing: find the sign of $f'$ on each interval.",
                      r"Local maxima, minima, point of inflexion: find the critical points, then use a derivative test.",
                      r"Absolute maximum or minimum on $[a, b]$: compare $f$ at the critical points and the end points.",
                      r"Largest, smallest, cheapest or shortest in a situation: build a function of one variable, state its domain, then test.",
                      r"Prove a property from a condition on $f'$: argue from a theorem, for two arbitrary points.")),
        ("text", r"Whatever the method, keep four habits. Name the variables with their units. State the domain. Test every point you find. Answer in the words of the question: a rate, an interval, a point or a value."),
        ("watch_for", r"A critical point is only a candidate. A root of $f'$ outside the domain answers nothing. On a closed interval the end points must be compared as well."),
    ])

C_RATES = concept(
    name="Linked Rates in a New Setting", role="apply", pages="177 to 181", videos=[V602], diagrams=[I_RATES],
    key_terms=["related rates", "chain rule", "sign of a rate"],
    objective=r"Link changing quantities by one equation and differentiate it with respect to time, keeping the signs of the rates.",
    bloom="Apply",
    blocks=[
        ("text", L(r"A related rates problem follows one route.",
                   r"1. Draw the situation and name every quantity that changes.",
                   r"2. Write one equation that holds at every instant: Pythagoras, similar triangles, an area or a volume.",
                   r"3. Use the equation to remove a variable you have no rate for, if you can.",
                   r"4. Differentiate both sides with respect to $t$ by the chain rule.",
                   r"5. Only now substitute the values of the instant, and read the sign of the result.")),
        ("formula", r"If $z^2 = x^2 + y^2$ and all three lengths change with time, then $z\frac{dz}{dt} = x\frac{dx}{dt} + y\frac{dy}{dt}$."),
        ("teaching_example", L(r"Two straight roads cross at right angles. Car A is $3$ km east of the crossing and moves away from it at $40$ km per hour. Car B is $4$ km north of the crossing and moves towards it at $50$ km per hour. How is the distance between the cars changing? Complete the blanks.",
                               r"Step 1: with distances $x$ and $y$ from the crossing, the distance $z$ between the cars satisfies ____ .",
                               r"Step 2: $\frac{dx}{dt} = $ ____ and $\frac{dy}{dt} = $ ____ . Think about the signs.",
                               r"Step 3: at this instant $z = $ ____ .",
                               r"Step 4: substitute in $z\frac{dz}{dt} = x\frac{dx}{dt} + y\frac{dy}{dt}$ and solve for $\frac{dz}{dt}$.",
                               r"Check yourself: $\frac{dz}{dt} = -16$, so the cars are getting closer at $16$ km per hour.")),
        ("watch_for", r"A quantity that is shrinking has a negative rate. A quantity that stays fixed may be put in at the start; a quantity that changes must not be put in until you have differentiated."),
    ])

C_INTERVALS = concept(
    name="Rising and Falling, One Interval at a Time", role="understand", pages="177 to 186", videos=[V603],
    diagrams=[I_BRANCHES], misconceptions=["MC12"],
    key_terms=["sign chart", "interval", "domain"],
    objective=r"Report where a function rises or falls without wrongly joining separate intervals.", bloom="Understand",
    blocks=[
        ("text", L(r"To find where $f$ rises or falls, mark on a number line every point where $f'(x) = 0$, where $f'$ does not exist and where $f$ is not defined.",
                   r"Find the sign of $f'$ on each piece. Then state a conclusion for each interval.")),
        ("watch_for", r"Increasing on two separate intervals does not mean increasing on their union. For $f(x) = -\frac{1}{x}$ we have $f'(x) = \frac{1}{x^2} > 0$ on $(-\infty, 0)$ and on $(0, \infty)$. Yet $-1 < 1$ while $f(-1) = 1 > f(1) = -1$. The sign test applies to one interval on which $f$ is continuous."),
        ("note", r"Two pieces may be joined when $f$ is continuous at the dividing point and behaves the same way on both sides. For example $f(x) = x^3$ increases on $(-\infty, 0]$ and on $[0, \infty)$, and it is increasing on all of $\mathbf{R}$."),
        ("predict", r"Suppose $f'(x) = (x - 1)^2 (x - 4)$. At which of $x = 1$ and $x = 4$ does the sign of $f'$ change? Check: only at $x = 4$. The squared factor keeps its sign, so $f$ decreases on $(-\infty, 4)$ and increases on $(4, \infty)$."),
        ("text", r"When $f'$ contains a sine or a cosine, the signs repeat. Either give the intervals with an integer $n$, as in $\sin x > 0$ on $(2n\pi, (2n + 1)\pi)$, or restrict them to the interval named in the question."),
    ])

C_OPTIMISE = concept(
    name="One Variable for the Best Value", role="derive", pages="177 to 186", videos=[V604], diagrams=[I_ELLIPSE],
    key_terms=["optimisation", "domain", "parameter"],
    objective=r"Justify that the single critical point of a modelled quantity gives its greatest or least value on the whole domain.",
    bloom="Analyse",
    blocks=[
        ("explore", L(r"Rectangles with sides parallel to the axes have their corners on the ellipse $\frac{x^2}{25} + \frac{y^2}{9} = 1$.",
                      r"Work out the area when the first quadrant corner is $\left(3, \frac{12}{5}\right)$, and again when it is $\left(4, \frac{9}{5}\right)$.",
                      r"Compare the two. Do you expect a larger rectangle somewhere? Where would you look for it?")),
        ("text", r"In an applied problem you choose the variable. Choose the one that keeps the formula simple. It may be a length, a height or an angle. For a point on an ellipse an angle avoids square roots."),
        ("derivation", L(r"Why one change of sign settles a whole interval. Let $f$ be differentiable on $(p, q)$, with $f'(x) > 0$ for $p < x < c$ and $f'(x) < 0$ for $c < x < q$.",
                         r"The sign of $f'$ shows that $f$ is increasing up to $c$ and decreasing after $c$; $f$ is continuous at $c$.",
                         r"So $f(x) < f(c)$ for every $x \ne c$ in $(p, q)$. The local maximum at $c$ is the greatest value on the whole interval.",
                         r"With the signs reversed, $f(c)$ is the least value.")),
        ("note", r"For solids inside solids, draw the section through the axis. Inside a sphere use Pythagoras. Inside a cone use similar triangles or the tangent of the semi vertical angle."),
        ("teaching_example", L(r"A rectangle with sides parallel to the axes has its corners on the ellipse $\frac{x^2}{25} + \frac{y^2}{9} = 1$. Find its greatest area. Complete the blanks.",
                               r"Step 1: take the first quadrant corner as $(5\cos\theta, 3\sin\theta)$ with $\theta$ in ____ .",
                               r"Step 2: the area is $A(\theta) = $ ____ . Use $\sin 2\theta = 2\sin\theta\cos\theta$.",
                               r"Step 3: $A'(\theta) = $ ____ , which changes sign from positive to negative at $\theta = $ ____ .",
                               r"Step 4: state the greatest area and why it is the greatest on the whole domain.",
                               r"Check yourself: $A(\theta) = 30\sin 2\theta$, greatest value $30$ at $\theta = \frac{\pi}{4}$.")),
    ])

C_SUMMARY = concept(
    name="Chapter Summary Sheet", role="reflect", pages="185 to 186", diagrams=[I_SUMMARY],
    key_terms=["summary", "derivative tests", "working rule"], refs=["Summary"],
    blocks=[
        ("summary", L(r"If a quantity $y$ varies with another quantity $x$ by a rule $y = f(x)$, then $\frac{dy}{dx}$, or $f'(x)$, is the rate of change of $y$ with respect to $x$, and $f'(x_0)$ is that rate at $x = x_0$.",
                      r"If $x = f(t)$ and $y = g(t)$, then by the chain rule $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$, if $\frac{dx}{dt} \ne 0$.")),
        ("summary", L(r"$f$ is increasing on $(a, b)$ if $x_1 < x_2$ in $(a, b)$ implies $f(x_1) \le f(x_2)$, and strictly increasing if it implies $f(x_1) < f(x_2)$.",
                      r"$f$ is decreasing on $(a, b)$ if $x_1 < x_2$ implies $f(x_1) \ge f(x_2)$, and strictly decreasing if it implies $f(x_1) > f(x_2)$.",
                      r"$f$ is constant on $(a, b)$ if $f(x) = c$ for all $x \in (a, b)$, where $c$ is a constant.",
                      r"For $f$ continuous on $[a, b]$ and differentiable on $(a, b)$: $f'(x) \ge 0$ for each $x$ in $(a, b)$ gives increasing, $f'(x) \le 0$ gives decreasing and $f'(x) = 0$ gives constant.")),
        ("summary", r"A point $c$ in the domain of $f$ at which either $f'(c) = 0$ or $f$ is not differentiable is called a critical point of $f$."),
        ("summary", L(r"First derivative test. Let $f$ be defined on an open interval $I$ and continuous at a critical point $c$ in $I$.",
                      r"(i) If $f'(x)$ changes from positive to negative as $x$ increases through $c$, then $c$ is a point of local maxima.",
                      r"(ii) If $f'(x)$ changes from negative to positive, then $c$ is a point of local minima.",
                      r"(iii) If $f'(x)$ does not change sign, then $c$ is neither; such a point is called a point of inflexion.")),
        ("summary", L(r"Second derivative test. Let $f$ be defined on an interval $I$, $c \in I$, and let $f$ be twice differentiable at $c$.",
                      r"(i) If $f'(c) = 0$ and $f''(c) < 0$, then $c$ is a point of local maxima and $f(c)$ is a local maximum value.",
                      r"(ii) If $f'(c) = 0$ and $f''(c) > 0$, then $c$ is a point of local minima and $f(c)$ is a local minimum value.",
                      r"(iii) If $f'(c) = 0$ and $f''(c) = 0$, the test fails. Go back to the first derivative test.")),
        ("summary", L(r"Working rule for absolute maxima and minima on an interval $[a, b]$.",
                      r"Step 1: find all critical points of $f$ in the interval, where $f'(x) = 0$ or $f$ is not differentiable.",
                      r"Step 2: take the end points of the interval.",
                      r"Step 3: calculate the values of $f$ at all these points.",
                      r"Step 4: the greatest of these values is the absolute maximum value and the least is the absolute minimum value.",
                      r"A continuous function on $[a, b]$ always attains an absolute maximum value and an absolute minimum value.")),
        ("summary", r"Applied problems: name the variables, write the quantity as a function of one variable, state its domain, find the critical points, test them and answer in the words of the problem."),
    ])

C_MAP = concept(
    name="Concept Map of Derivative Applications", role="reflect", pages="147 to 186", diagrams=[I_MAP],
    key_terms=["concept map", "checklist"],
    blocks=[
        ("summary", L(r"The derivative $\frac{dy}{dx}$ $\rightarrow$ measures $\rightarrow$ the rate of change of one quantity with another.",
                      r"The chain rule $\rightarrow$ links $\rightarrow$ rates of related quantities with respect to time.",
                      r"The sign of the derivative $\rightarrow$ decides $\rightarrow$ where a function is increasing or decreasing.",
                      r"Critical points $\rightarrow$ are the only interior candidates for $\rightarrow$ local maxima and local minima.",
                      r"A change of sign of $f'$, or the sign of $f''$ $\rightarrow$ classifies $\rightarrow$ a critical point.",
                      r"Critical points and end points $\rightarrow$ give $\rightarrow$ the absolute maximum and minimum on a closed interval.",
                      r"A word problem written as one function $\rightarrow$ is solved by $\rightarrow$ finding its maximum or minimum on its domain.")),
        ("checklist", L(r"I can find a rate of change and solve a related rates problem with correct signs and units.",
                        r"I can find the intervals on which a function is increasing or decreasing and report them correctly.",
                        r"I can find critical points and classify them by the first or second derivative test.",
                        r"I can find absolute extreme values on a closed interval by the working rule.",
                        r"I can model a largest or smallest problem with one variable, its domain and a justified answer.")),
    ])

# =========================================================================================== diagram decisions
DECISIONS = {
    "eg30": ("none", "none", "TEXT_SUFFICIENT: the motion is given by a formula and nothing has to be seen"),
    "eg31": ("optional", "required", "SPATIAL_GEOMETRY: an inverted cone; the solution reads r and h from it"),
    "eg32": ("optional", "required", "SPATIAL_GEOMETRY: similar triangles of lamp, man and shadow carry the solution"),
    "eg33": ("none", "required", "ANSWER_IS_FIGURE: the printed solution separates the intervals on a number line"),
    "eg34": ("none", "none", "LATEX_ARITHMETIC: a derivative and an inequality, typeset as text"),
    "eg35": ("none", "none", "TEXT_SUFFICIENT: the radius and its rate are given in words"),
    "eg36": ("optional", "required", "SPATIAL_GEOMETRY: the box dimensions come from the cut and folded sheet"),
    "eg37": ("none", "none", "TEXT_SUFFICIENT: price and cost are given as formulae"),
    "misc.q1": ("none", "none", "LATEX_ARITHMETIC: a derivative and its sign, no figure asked for"),
    "misc.q2": ("none", "required", "SPATIAL_GEOMETRY: the solution adds the altitude of the triangle"),
    "misc.q3": ("none", "optional", "TEXT_SUFFICIENT for the answer; a sign line over one turn helps"),
    "misc.q4": ("none", "optional", "TEXT_SUFFICIENT for the answer; a sign line shows the gap at zero"),
    "misc.q5": ("optional", "required", "SPATIAL_GEOMETRY: a triangle inscribed in an ellipse, with base and height marked"),
    "misc.q6": ("none", "optional", "TEXT_SUFFICIENT: the faces of the open tank can be counted from the words"),
    "misc.q7": ("none", "none", "TEXT_SUFFICIENT: two perimeters and two areas, no spatial relation between the figures"),
    "misc.q8": ("optional", "required", "SPATIAL_GEOMETRY: the boundary of the window decides the perimeter equation"),
    "misc.q9": ("required", "required", "SPATIAL_GEOMETRY: the point on the hypotenuse and its distances must be seen"),
    "misc.q10": ("none", "optional", "TEXT_SUFFICIENT for the answer; a sign line shows the three kinds of point"),
    "misc.q11": ("none", "none", "LATEX_ARITHMETIC: a list of values on a closed interval"),
    "misc.q12": ("optional", "required", "SPATIAL_GEOMETRY: a cone in a sphere, solved from its axial section"),
    "misc.q13": ("none", "none", "TEXT_SUFFICIENT: a general proof from two arbitrary points"),
    "misc.q14": ("optional", "required", "SPATIAL_GEOMETRY: a cylinder in a sphere, solved from its axial section"),
    "misc.q15": ("optional", "required", "SPATIAL_GEOMETRY: a cylinder in a cone, solved from its axial section"),
    "misc.q16": ("none", "none", "TEXT_SUFFICIENT: a cylinder with a constant base, all data in words"),
}

# =========================================================================================== module
MODULE = module(
    mid="M6", title="Mixed Revision of Application of Derivatives", short="Mixed Revision", sections="6.2 to 6.4",
    pages="177 to 186", revision=True,
    summary=r"Mixed examples and exercises on rates of change, increasing and decreasing functions, maxima and minima, and the chapter summary.",
    objectives=[
        r"Choose and carry out the right derivative method in a mixed problem.",
        r"Solve related rates problems on cones, shadows, discs, triangles and tanks.",
        r"Find intervals of increase and decrease and classify critical points.",
        r"Model and solve largest and smallest problems on plane figures, solids, cost and profit.",
        r"Review the whole chapter through a summary sheet and a concept map.",
    ],
    success=[
        r"I can decide from the wording whether a rate, an interval, a point or a value is asked.",
        r"I can set up a related rates equation and keep the signs right.",
        r"I can report intervals of increase and decrease without joining separate ones wrongly.",
        r"I can state the domain of a model and justify that my answer is the greatest or least value.",
        r"I can prove a standard result on a largest inscribed solid.",
    ],
    minutes=300,
    recall=[
        (r"What are the steps of the working rule for the absolute extreme values of a function on $[a, b]$?",
         r"Find the critical points, take the end points, evaluate $f$ at all of them, and pick the greatest and the least value.",
         "previous module"),
        (r"If $f'(c) = 0$ and $f'$ does not change sign as $x$ passes through $c$, what is $c$?",
         r"A point of inflexion; it is neither a local maximum nor a local minimum.", "earlier in this chapter"),
        (r"Differentiate $\tan^{-1}u$ with respect to $x$, where $u$ is a function of $x$.",
         r"$\frac{1}{1 + u^2}\frac{du}{dx}$", "the chapter on continuity and differentiability"),
        (r"Give a general point of the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ in terms of an angle $\theta$.",
         r"$(a\cos\theta, b\sin\theta)$", "Class 11"),
    ],
    progression={
        "Hook": ("Four questions that look alike need four different first steps.", "Video C6-V601"),
        "Recall": ("The working rule, the first derivative test, the derivative of the inverse tangent and a point on an ellipse.", "Recall questions on card 'Reading a Mixed Derivative Question'"),
        "Explore": ("Students compare the areas of two rectangles inscribed in an ellipse and ask whether a larger one exists.", "Card 'One Variable for the Best Value'"),
        "Understand": ("Each kind of wording points to a method; intervals are reported one at a time.", "Cards 'Reading a Mixed Derivative Question' and 'Rising and Falling, One Interval at a Time', videos C6-V601 and C6-V603"),
        "Formalise": ("The results of the chapter are restated as a summary sheet.", "Card 'Chapter Summary Sheet'"),
        "Derive and Prove": ("Why one change of sign gives the extreme value on a whole interval; proofs on monotonic behaviour and inscribed solids.", "Card 'One Variable for the Best Value', Miscellaneous Exercise questions 7, 9 and 12 to 15"),
        "Apply": ("The miscellaneous examples and two partly worked examples.", "Examples 30 to 37, cards 'Linked Rates in a New Setting' and 'One Variable for the Best Value'"),
        "Practise": ("All questions of the Miscellaneous Exercise, with hints and videos where assigned.", "Miscellaneous Exercise question topic"),
        "Challenge": ("The shortest hypotenuse, the largest triangle in an ellipse and the largest cylinder in a cone.", "Miscellaneous Exercise questions 5, 9 and 15"),
        "Reflect": ("Summary sheet, concept map and checklist for the whole chapter.", "Chapter Summary topic"),
    },
    misconceptions=["MC12"],
    topics=[
        topic(name="Choosing the Right Method", sections=["6.2", "6.3", "6.4"],
              summary=r"How to read a mixed question, link rates, report intervals and settle a best value.",
              objective=r"Select and carry out suitable derivative methods in mixed problems.",
              concepts=[C_METHOD, C_RATES, C_INTERVALS, C_OPTIMISE]),
        qtopic(group="Example", qids=["eg%d" % i for i in range(30, 38)],
               summary=r"Mixed examples on rates, intervals, the largest box and the greatest profit."),
        qtopic(group="Miscellaneous Exercise", qids=["misc.q%d" % i for i in range(1, 17)],
               summary=r"Mixed practice on the whole chapter."),
        topic(name="Chapter Summary", sections=["6.2", "6.3", "6.4"], kind="summary",
              summary=r"The summary sheet and the concept map of the chapter.",
              concepts=[C_SUMMARY, C_MAP]),
    ],
    questions=EG + MISC,
    diagram_decisions=DECISIONS,
)
