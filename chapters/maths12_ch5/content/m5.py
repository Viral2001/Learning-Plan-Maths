# -*- coding: utf-8 -*-
"""M5: Exponential and Logarithmic Functions (5.4, pages 125 to 130)."""
from dsl import module, topic, qtopic, concept, q, video, diagram, concept_image

SOLVED = "Solved examples and problem-solving methods"
RECAP = "Concept recap and misconception correction"
CONCEPT = "Concept explanation"
GRAPH = "Graphical or geometrical visualisation"
DERIVE = "Mathematical derivations and proofs"
NONE = ["none: concept only"]

DIFF = r"Differentiate the following w.r.t. $x$:" "\n"

# ------------------------------------------------------------------ concept images
I_POWERS = concept_image(
    title="Higher powers climb more steeply beyond one",
    description=r"The graphs of $y = x$, $y = x^2$, $y = x^3$ and $y = x^4$ for $x$ from $0$ to $2$, all passing through the origin and the point $(1, 1)$.",
    spec="White background, 16:9. Axes with x from 0 to 2.2 and y from 0 to 8.5, axis names 'x' and 'y', origin 'O', x ticks labelled '1' and '2', y ticks labelled '2', '4', '6' and '8'. Plot y = x for x from 0 to 2 in blue #0072B2, y = x² for x from 0 to 2 in orange #E69F00, y = x³ for x from 0 to 2 in green #009E73, and y = x⁴ for x from 0 to 1.682 in pink #CC79A7 (stop at height 8). Each curve is tagged at its upper end with 'y = x', 'y = x²', 'y = x³', 'y = x⁴'. A dot at (1, 1) labelled '(1, 1)'. Dashed grey (#6B7280) vertical lines at x = 1 and x = 2.",
    labels=["y = x", "y = x²", "y = x³", "y = x⁴", "(1, 1)", "x", "y", "O", "1", "2", "4", "6", "8"],
    context=r"At $x = 2$ the heights are $2, 4, 8$ and $16$, so $x^4$ leaves the frame first, at $x = 8^{1/4} \approx 1.682$.",
    alt="Four power curves through the origin and (1, 1), each steeper than the one before beyond 1.",
    checks=["All four curves pass through (0, 0) and (1, 1)", "Between 0 and 1 the higher power lies lower",
            "Beyond 1 the higher power lies higher", "The curve of the fourth power stops at height 8"],
)

I_OUTGROW = concept_image(
    title="The exponential leaves the frame first",
    description=r"The graphs of $y = 10^x$, $y = x^2$, $y = x^3$ and $y = x^4$ for $x$ from $0$ to $2$ with heights up to $20$.",
    spec="White background, 16:9. Axes with x from 0 to 2.2 and y from 0 to 21, axis names 'x' and 'y', origin 'O', x ticks labelled '1' and '2', y ticks labelled '5', '10', '15' and '20'. Plot y = 10ˣ from x = 0 (height 1) to x = 1.301 (height 20) through (0.5, 3.16), (1, 10), (1.2, 15.8) in pink #CC79A7, tagged 'y = 10ˣ'. Plot y = x² for x from 0 to 2 in blue #0072B2, y = x³ in orange #E69F00 and y = x⁴ in green #009E73, tagged 'y = x²', 'y = x³', 'y = x⁴' at their right ends. Dots at (0, 1) labelled '(0, 1)' and (1, 10) labelled '(1, 10)'.",
    labels=["y = 10ˣ", "y = x²", "y = x³", "y = x⁴", "(0, 1)", "(1, 10)", "x", "y", "O", "1", "2", "5", "10",
            "15", "20"],
    context=r"$10^0 = 1$, $10^{0.5} \approx 3.16$, $10^{1.2} \approx 15.8$, $10^{1.301} \approx 20$; at $x = 2$ the powers are $4, 8, 16$.",
    alt="The curve of 10 to the x rising far faster than three power curves near the origin.",
    checks=["The exponential curve starts at height 1 on the y axis", "It reaches the top of the frame before x = 1.4",
            "At x = 2 the three powers have heights 4, 8 and 16"],
    must_not_show=["any comparison at x = 1000", "the powers of ten 10^300 or 10^1000"],
)

I_EXPFAM = concept_image(
    title="Every such exponential passes through (0, 1)",
    description=r"The graphs of $y = 2^x$, $y = 3^x$ and $y = 4^x$, all through the point $(0, 1)$, rising to the right and flattening towards the horizontal axis on the left.",
    spec="White background, 16:9. Axes with x from −3.2 to 1.8 and y from −0.5 to 8.5, axis names 'x' and 'y', origin 'O', x ticks labelled '−3', '−2', '−1' and '1', y ticks labelled '2', '4', '6' and '8'. Plot y = 2ˣ from x = −3 to 1.5 (ending at height 2.83) in blue #0072B2, y = 3ˣ from −3 to 1.5 (ending at 5.20) in orange #E69F00, y = 4ˣ from −3 to 1.5 (ending at 8) in green #009E73, tagged 'y = 2ˣ', 'y = 3ˣ', 'y = 4ˣ' at their right ends. A pink (#CC79A7) dot at (0, 1) labelled '(0, 1)'. No curve touches or crosses the x axis.",
    labels=["y = 2ˣ", "y = 3ˣ", "y = 4ˣ", "(0, 1)", "x", "y", "O", "−3", "−2", "−1", "1", "2", "4", "6", "8"],
    context=r"$2^{1.5} \approx 2.83$, $3^{1.5} \approx 5.20$, $4^{1.5} = 8$; at $x = -3$ the values are $\frac{1}{8}$, $\frac{1}{27}$, $\frac{1}{64}$.",
    alt="Three increasing exponential curves that all pass through the point (0, 1) and approach the x axis on the left.",
    checks=["All curves meet only at (0, 1)", "Left of the y axis the curve for base 4 is the lowest",
            "Right of the y axis the curve for base 4 is the highest", "No curve goes below the x axis"],
)

I_E = concept_image(
    title="Partial sums settle between 2 and 3",
    description=r"The partial sums $1$, $2$, $2.5$, $2.667$, $2.708$, $2.717$ and $2.718$ of the series for $e$ plotted against the number of terms, approaching a dashed horizontal line at $e \approx 2.718$.",
    spec="White background, 16:9. Horizontal axis 'terms added' with ticks '1' to '7'. Vertical axis 'sum' from 0 to 3.2 with ticks '1', '2' and '3'. Blue (#0072B2) dots at (1, 1), (2, 2), (3, 2.5), (4, 2.667), (5, 2.708), (6, 2.717), (7, 2.718), each labelled with its value '1', '2', '2.5', '2.667', '2.708', '2.717', '2.718' just above the dot (the last two labels staggered above and below so that they do not overlap). A dashed green (#009E73) horizontal line at height 2.718 tagged 'e ≈ 2.718'.",
    labels=["terms added", "sum", "1", "2", "3", "4", "5", "6", "7", "2.5", "2.667", "2.708", "2.717", "2.718",
            "e ≈ 2.718"],
    context=r"$S_1 = 1$, $S_2 = 2$, $S_3 = 2.5$, $S_4 = \frac{8}{3}$, $S_5 = \frac{65}{24}$, $S_6 = \frac{163}{60}$, $S_7 = \frac{1957}{720} \approx 2.718$.",
    alt="Dots for partial sums rising quickly and levelling off just below 3 at about 2.718.",
    checks=["The dots increase from left to right", "No dot lies above the dashed line",
            "The dashed line lies between 2 and 3"],
)

I_LOGDEF = concept_image(
    title="The same fact written two ways",
    description=r"Four pairs of equivalent statements, an exponential one and a logarithmic one, joined by double arrows.",
    spec="White background, 16:9. Two column headings 'power statement' (blue #0072B2) and 'logarithm statement' (orange #E69F00). Four rows, each with the power statement on the left, a grey (#6B7280) double arrow '⇔' in the middle and the logarithm statement on the right: '2³ = 8' and 'log₂ 8 = 3'; '10⁴ = 10000' and 'log₁₀ 10000 = 4'; '5⁴ = 625' and 'log₅ 625 = 4'; '25² = 625' and 'log₂₅ 625 = 2'. At the bottom in pink #CC79A7: 'bˣ = a ⇔ log_b a = x'.",
    labels=["power statement", "logarithm statement", "2³ = 8", "log₂ 8 = 3", "10⁴ = 10000", "log₁₀ 10000 = 4",
            "5⁴ = 625", "log₅ 625 = 4", "25² = 625", "log₂₅ 625 = 2", "⇔", "bˣ = a ⇔ log_b a = x"],
    context=r"$2^3 = 8$, $10^4 = 10000$, $5^4 = 625 = 25^2$.",
    alt="Four power statements each matched with its logarithm statement.",
    checks=["In every row the logarithm equals the exponent of the power statement",
            "The number 625 appears with two different bases"],
)

I_LOGGRAPH = concept_image(
    title="Logarithms rise slowly and mirror the exponential",
    description=r"Left: the graphs of the logarithms to bases $2$, $e$ and $10$, all through $(1, 0)$. Right: the graphs of $y = e^x$ and $y = \log x$ as mirror images in the line $y = x$.",
    spec="White background, 16:9, two panels separated by a thin grey (#6B7280) line. Left panel: axes with x from −0.5 to 5.2 and y from −3 to 2.6, axis names 'x' and 'y', origin 'O'. Plot y = log base 2 of x for x from 0.15 (height −2.74) to 5 (height 2.32) in blue #0072B2, tagged 'y = log₂ x'; the natural logarithm from 0.15 (height −1.90) to 5 (height 1.61) in orange #E69F00, tagged 'y = logₑ x'; the base 10 logarithm from 0.15 (height −0.82) to 5 (height 0.70) in green #009E73, tagged 'y = log₁₀ x'. A pink (#CC79A7) dot at (1, 0) labelled '(1, 0)'. Right panel: square axes with x and y from −3.2 to 4.6, equal units, axis names 'x' and 'y', origin 'O'. Plot y = eˣ for x from −3 to 1.5 in blue, tagged 'y = eˣ'; the natural logarithm for x from 0.05 to 4.48 in orange, tagged 'y = log x'; the line y = x dashed grey, tagged 'y = x'. Pink dots at (0, 1) labelled '(0, 1)' and at (1, 0) labelled '(1, 0)'.",
    labels=["y = log₂ x", "y = logₑ x", "y = log₁₀ x", "y = eˣ", "y = log x", "y = x", "(1, 0)", "(0, 1)", "x",
            "y", "O"],
    context=r"$\log_2 5 \approx 2.32$, $\log 5 \approx 1.61$, $\log_{10} 5 \approx 0.70$; $e^{1.5} \approx 4.48$ and $\log 0.05 \approx -3.00$.",
    alt="Three logarithm curves through (1, 0), and the exponential and natural logarithm reflected in the line y equals x.",
    checks=["No logarithm curve touches or crosses the y axis", "All three logarithms pass through (1, 0) only",
            "On the right the two curves are reflections of each other in the dashed line"],
)

I_BASE = concept_image(
    title="Three powers lead to the change of base rule",
    description=r"A flow chart of the proof: three logarithms rewritten as powers, one substituted into another, and the exponents compared.",
    spec="White background, 16:9. Top row: three rounded boxes. Box one (blue #0072B2): 'logₐ p = α' with 'a^α = p' below. Box two (orange #E69F00): 'log_b p = β' with 'b^β = p' below. Box three (green #009E73): 'log_b a = γ' with 'b^γ = a' below. A grey (#6B7280) arrow from the third and first boxes down to a middle box 'p = (b^γ)^α = b^(γα)'. An arrow from the second box and the middle box to a lower box 'β = γα'. Final box in pink #CC79A7: 'logₐ p = log_b p / log_b a'.",
    labels=["logₐ p = α", "a^α = p", "log_b p = β", "b^β = p", "log_b a = γ", "b^γ = a", "p = (b^γ)^α = b^(γα)",
            "β = γα", "logₐ p = log_b p / log_b a"],
    context=r"$p = a^{\alpha} = (b^{\gamma})^{\alpha} = b^{\gamma\alpha}$ and $p = b^{\beta}$ give $\beta = \gamma\alpha$.",
    alt="A flow chart that turns three logarithms into powers and reaches the change of base rule.",
    checks=["Each Greek letter appears with the same logarithm in its box", "The final box divides the logarithm of p by the logarithm of a"],
)

I_LAWS = concept_image(
    title="A product of numbers is a sum of exponents",
    description=r"The chain from $p = b^{\beta}$ and $q = b^{\gamma}$ to $\log_b pq = \log_b p + \log_b q$, beside the false rule for the logarithm of a sum.",
    spec="White background, 16:9, left two thirds and right third separated by a thin grey (#6B7280) line. Left: two boxes 'p = b^β' (blue #0072B2) and 'q = b^γ' (orange #E69F00) joined by arrows into a box 'pq = b^(β + γ)', then an arrow down to 'log_b pq = β + γ', then a final green (#009E73) box 'log_b pq = log_b p + log_b q'. Right: heading 'not a law' in red orange #D55E00, then 'log(1 + 1) = log 2 > 0' and under it 'log 1 + log 1 = 0', with the sign '≠' between the two lines.",
    labels=["p = b^β", "q = b^γ", "pq = b^(β + γ)", "log_b pq = β + γ", "log_b pq = log_b p + log_b q", "not a law",
            "log(1 + 1) = log 2 > 0", "log 1 + log 1 = 0", "≠"],
    context=r"$pq = b^{\beta}b^{\gamma} = b^{\beta + \gamma}$. Since $\log 1 = 0$ and $\log 2 > 0$, $\log(1 + 1) \ne \log 1 + \log 1$.",
    alt="A derivation of the product law of logarithms beside a counter example for the logarithm of a sum.",
    checks=["The product law sits on the left and the counter example on the right",
            "The counter example uses the numbers 1 and 1"],
)

I_SLOPES = concept_image(
    title="How steep is the natural exponential?",
    description=r"The graph of $y = e^x$ with short tangent segments at $x = -1$, $0$ and $1$, the heights given and the slopes left as questions.",
    spec="White background, 16:9. Axes with x from −2.2 to 1.8 and y from −0.5 to 5, axis names 'x' and 'y', origin 'O', x ticks labelled '−1' and '1'. Plot y = eˣ for x from −2 to 1.55 in blue #0072B2, tagged 'y = eˣ'. Pink (#CC79A7) dots at (−1, 0.37), (0, 1) and (1, 2.72), labelled '(−1, 1/e)', '(0, 1)' and '(1, e)'. Through each dot draw a short orange (#E69F00) tangent segment of slope equal to the height, each tagged 'slope ?'.",
    labels=["y = eˣ", "(−1, 1/e)", "(0, 1)", "(1, e)", "slope ?", "x", "y", "O", "−1", "1"],
    context=r"$e^{-1} \approx 0.37$, $e^0 = 1$, $e^1 \approx 2.72$. By the theorem of this card the slope at each point equals the height; the card asks the student to explore this, so no slope is written.",
    alt="The exponential curve with tangents at three points whose slopes are not written.",
    checks=["Each tangent touches the curve at its dot", "The tangents become steeper from left to right"],
    must_not_show=["a numerical value of any slope"],
)

I_CHAIN = concept_image(
    title="Two chain rules, one for each of the pair",
    description=r"Two parallel chains: $x$ to $u$ to $e^u$ with derivative $e^u$ times $u'$, and $x$ to $u$ to $\log u$ with derivative $u'$ divided by $u$.",
    spec="White background, 16:9, two horizontal chains one above the other. Upper chain: boxes 'x', 'u', 'eᵘ' joined by arrows; the first arrow tagged 'u′', the second tagged 'eᵘ'; at the far right, in green #009E73, 'derivative: eᵘ × u′'. Lower chain: boxes 'x', 'u > 0', 'log u' joined by arrows; the first arrow tagged 'u′', the second tagged '1/u'; at the far right, in green, 'derivative: u′ / u'. Upper boxes blue #0072B2, lower boxes orange #E69F00, arrow tags in ink #2B2B2B.",
    labels=["x", "u", "eᵘ", "u′", "derivative: eᵘ × u′", "u > 0", "log u", "1/u", "derivative: u′ / u"],
    context=r"$\frac{d}{dx}e^{u} = e^{u}u'$ and $\frac{d}{dx}\log u = \frac{u'}{u}$ for $u > 0$.",
    alt="Two chain rule diagrams for the exponential and the logarithm of a function.",
    checks=["The logarithm chain carries the condition that u is positive", "Each derivative is the product of the two arrow tags"],
)

I_LOOK = concept_image(
    title="Exponentials and logarithms on one sheet",
    description=r"A concept map joining the exponential and the logarithm as inverse functions, with the laws of logarithms and the two derivatives.",
    spec="White background, 16:9. Two large rounded boxes side by side: 'y = eˣ: domain all reals' (blue #0072B2) and 'y = log x: domain x > 0' (orange #E69F00), joined by a pink (#CC79A7) double headed arrow tagged 'inverse functions'. Under the left box: 'derivative eˣ'. Under the right box: 'derivative 1/x'. Along the bottom a green (#009E73) box with two lines: 'log pq = log p + log q' and 'log pⁿ = n log p', and beside it a box 'logₐ p = log_b p / log_b a'.",
    labels=["y = eˣ: domain all reals", "y = log x: domain x > 0", "inverse functions", "derivative eˣ",
            "derivative 1/x", "log pq = log p + log q", "log pⁿ = n log p", "logₐ p = log_b p / log_b a"],
    context=r"$e^x$ and $\log x$ are inverse to each other; $(e^x)' = e^x$ and $(\log x)' = \frac{1}{x}$ for $x > 0$.",
    alt="A concept map of the exponential, the logarithm, their derivatives and the laws of logarithms.",
    checks=["The domain of the logarithm is stated as positive numbers", "The derivative 1/x sits under the logarithm"],
)

# ------------------------------------------------------------------ card videos
V501 = video(
    vid="C5-V501", title="Which Power Grows Fastest?", concept="Growth of the powers of x and the effect of the degree",
    pages="125 to 126", objective="Compare how fast different powers of x increase beyond 1.", category=GRAPH,
    scenes=[
        ("0:00-0:40", "You know polynomial, rational and trigonometric functions. We now meet a new family. Some statements here are pictures and reasons, with full proofs left for later study.",
         r"Headings: exponential functions, logarithmic functions."),
        ("0:40-1:30", "Draw y equals x, x squared, x cubed and x to the fourth. All pass through one, one. Beyond that point each higher power climbs faster.",
         r"Four curves through $(0, 0)$ and $(1, 1)$."),
        ("1:30-2:15", "Measure the climb from x equals one to two. The rises are one, three, seven and fifteen. Pause and predict the rise for x to the fifth.",
         r"A table of increases $1, 3, 7, 15$ for $n = 1, 2, 3, 4$."),
        ("2:15-3:00", "Thirty one. The graph leans more and more towards the y axis. So the degree decides how fast a polynomial grows.",
         r"$2^5 - 1 = 31$; a higher curve leaning towards the $y$ axis."),
        ("3:00-3:40", "Now compare between two and three. Pause: which rises more, x squared or x cubed?",
         r"$x^2$ and $x^3$ between $x = 2$ and $x = 3$."),
        ("3:40-4:00", "x cubed, by nineteen against five. Here is the next question: is there a function that grows faster than every one of these powers?",
         r"$27 - 8 = 19$ and $9 - 4 = 5$; a question mark above all the curves."),
    ],
    equations=[r"$f_n(x) = x^n$", r"Increase from $1$ to $2$ equals $2^n - 1$"], examples=NONE,
    pauses=[
        ("2:00", r"From $x = 1$ to $x = 2$, how much does $x^5$ increase?", r"$2^5 - 1 = 31$"),
        ("3:20", r"From $x = 2$ to $x = 3$, which increases more, $x^2$ or $x^3$?", r"$x^3$, by $19$ against $5$."),
    ],
    takeaway=r"For $x$ beyond $1$, a higher power of $x$ grows faster over the same step.",
    minutes=4,
    post_check=[
        (r"By how much does $x^4$ increase from $x = 1$ to $x = 3$?", r"$80$"),
        (r"Over the same step from $x = 5$ to $x = 6$, which increases more, $x^6$ or $x^7$?", r"$x^7$"),
    ],
    summary="Compares the increases of successive powers of x over equal steps and raises the question of a function that beats them all.",
)

V502 = video(
    vid="C5-V502", title="Beating Every Power", concept="The growth of ten to the x against a very high power",
    pages="126", objective=r"Compare $10^x$ with a high power of $x$ at small and at large values.", category=CONCEPT,
    scenes=[
        ("0:00-0:40", "Our challenger is ten to the x. Its opponent is x to the hundred, a very strong power.",
         r"$f(x) = 10^x$ against $x^{100}$."),
        ("0:40-1:30", "At x equals ten, the power wins easily: ten to the hundred against ten to the ten. At x equals one hundred it still wins: ten to the two hundred against ten to the hundred.",
         r"A table for $x = 10$ and $x = 10^2$ in powers of $10$."),
        ("1:30-2:10", "Try x equals a thousand. Pause and write both values as powers of ten.", r"$x = 10^3$ with two empty cells."),
        ("2:10-3:00", "Ten to the three hundred against ten to the thousand. The exponential has overtaken, and it never falls behind again beyond this point, although we will not prove that here.",
         r"$(10^3)^{100} = 10^{300}$ and $10^{10^3} = 10^{1000}$."),
        ("3:00-3:40", "Raise the opponent to x to the five hundred and move to x equals ten thousand. Pause and compare.",
         r"$x^{500}$ against $10^x$ at $x = 10^4$."),
        ("3:40-4:00", "Ten to the two thousand against ten to the ten thousand. For any positive integer power, large enough x lets ten to the x win.",
         r"$10^{2000} < 10^{10000}$"),
    ],
    equations=[r"$(10^3)^{100} = 10^{300}$", r"$10^{10^3} = 10^{1000}$"], examples=NONE,
    pauses=[
        ("1:50", r"At $x = 10^3$, write $x^{100}$ and $10^x$ as powers of $10$.", r"$10^{300}$ and $10^{1000}$"),
        ("3:20", r"At $x = 10^4$, compare $x^{500}$ with $10^x$.", r"$10^{2000}$ against $10^{10000}$: $10^x$ is larger."),
    ],
    takeaway=r"$10^x$ eventually grows faster than every power $x^n$, though a high power can be far ahead for a while.",
    minutes=4,
    post_check=[
        (r"Write $(10^5)^{20}$ as a single power of $10$.", r"$10^{100}$"),
        (r"Which is larger at $x = 10$: $x^{20}$ or $10^x$?", r"$x^{20}$, since $10^{20} > 10^{10}$."),
    ],
    summary="Compares ten to the x with high powers of x at several inputs and shows the exponential overtaking for large inputs.",
)

V503 = video(
    vid="C5-V503", title="The Exponential Family", concept="Definition and features of exponential functions with base greater than 1",
    pages="126 to 127", objective="Describe the domain, range and graph of an exponential function with base greater than 1.",
    category=GRAPH,
    scenes=[
        ("0:00-0:40", "Take a base b bigger than one and let the variable sit in the exponent. That is an exponential function.",
         r"$y = f(x) = b^x$, $b > 1$."),
        ("0:40-1:40", "Plot two to the x and three to the x from tables. Every real x is allowed, and every value is positive.",
         r"Tables for $2^x$ and $3^x$ at $x = -2, -1, 0, 1, 2$ and their curves."),
        ("1:40-2:20", "Lay the two curves together. Pause: which single point do they share, and would any other base greater than one share it?",
         r"Two curves, the common point not yet marked."),
        ("2:20-3:10", "The point zero, one, because b to the zero is one. And as we move right, each curve only rises: the function is ever increasing.",
         r"$b^0 = 1$; arrows rising to the right."),
        ("3:10-3:50", "Now go far to the left. The values get very close to zero. Pause: find an integer x for which two to the x is below one hundredth.",
         r"The left end of $y = 2^x$ hugging the $x$ axis."),
        ("3:50-4:30", "Any integer from minus seven downwards works. Yet the value is never zero: the curve approaches the x axis and never meets it.",
         r"$2^{-7} = \frac{1}{128} < \frac{1}{100}$"),
    ],
    equations=[r"$y = b^x$, $b > 1$", r"$b^0 = 1$"], examples=NONE,
    pauses=[
        ("1:55", r"Which point lies on every graph $y = b^x$ with $b > 1$?", r"$(0, 1)$"),
        ("3:30", r"Find an integer $x$ with $2^x < \frac{1}{100}$.", r"Any integer $x \le -7$, for example $-7$."),
    ],
    takeaway=r"$b^x$ with $b > 1$ is defined for all real $x$, is positive, increases and passes through $(0, 1)$.",
    minutes=4.5,
    post_check=[
        (r"What is the range of $y = 5^x$?", "All positive real numbers."),
        (r"Which is larger, $4^{-2}$ or $4^{-3}$?", r"$4^{-2}$, because $4^x$ is increasing."),
    ],
    summary="Defines the exponential function with base greater than one and reads its domain, range, fixed point, increase and left end behaviour from graphs.",
)

V504 = video(
    vid="C5-V504", title="Meeting the Number e", concept="The series for e and the natural exponential function",
    pages="127", objective="Describe e as the sum of a series and name the natural exponential function.", category=CONCEPT,
    scenes=[
        ("0:00-0:40", "Base ten gives the common exponential function. Another base is even more important, and it comes from an endless sum.",
         r"$y = 10^x$, then $1 + \frac{1}{1!} + \frac{1}{2!} + \ldots$"),
        ("0:40-1:40", "Add the terms one at a time. Pause: what is the sum of the first four?",
         r"$1 + \frac{1}{1!} + \frac{1}{2!} + \frac{1}{3!}$"),
        ("1:40-2:30", "Eight thirds. Each new term is much smaller than the last, so the sums creep upwards and settle between two and three. That limit is called e.",
         r"$\frac{8}{3}$, $\frac{65}{24}$, $\frac{163}{60}$ and $e \approx 2.718$."),
        ("2:30-3:15", "With e as base we get the natural exponential function. Since e lies between two and three, its graph sits between those of two to the x and three to the x for positive x. Pause: how does e squared compare with four?",
         r"$y = e^x$ between $y = 2^x$ and $y = 3^x$."),
        ("3:15-3:30", "It is larger, since e exceeds two. This function will turn out to have a remarkable derivative.",
         r"$e^2 > 2^2 = 4$"),
    ],
    equations=[r"$e = 1 + \frac{1}{1!} + \frac{1}{2!} + \ldots$"], examples=NONE,
    pauses=[
        ("1:20", r"Add $1 + \frac{1}{1!} + \frac{1}{2!} + \frac{1}{3!}$.", r"$\frac{8}{3}$"),
        ("3:00", r"Is $e^2$ smaller or larger than $4$?", r"Larger, because $e > 2$."),
    ],
    takeaway=r"$e$ is a number between $2$ and $3$, and $y = e^x$ is the natural exponential function.",
    minutes=3.5,
    post_check=[
        (r"What is the fifth term, $\frac{1}{4!}$, of the series?", r"$\frac{1}{24}$"),
        (r"Between which two consecutive integers does $e + 1$ lie?", r"$3$ and $4$"),
    ],
    summary="Adds the first terms of the series for e, places e between two and three and introduces the natural exponential function.",
)

V505 = video(
    vid="C5-V505", title="Logarithms Undo Powers", concept="Definition of the logarithm to a base greater than 1",
    pages="127", objective="Translate between statements about powers and statements about logarithms.", category=CONCEPT,
    scenes=[
        ("0:00-0:40", "Does the exponential function have a useful inverse? To find it, we ask the reverse question: which exponent gives this number?",
         r"$2^{?} = 8$"),
        ("0:40-1:25", "For b greater than one, the logarithm of a to base b is x exactly when b to the x is a. So log to base two of eight is three.",
         r"$\log_b a = x \Leftrightarrow b^x = a$; $\log_2 8 = 3$."),
        ("1:25-2:10", "Your turn. Pause and translate three to the fifth equals two hundred and forty three.",
         r"$3^5 = 243$"),
        ("2:10-2:50", "Log to base three of two hundred and forty three equals five. A logarithm need not be a whole number. Pause: what is the logarithm of seven to base forty nine?",
         r"$\log_3 243 = 5$; then $\log_{49} 7 = ?$"),
        ("2:50-3:30", "One half, because seven is the square root of forty nine. Since powers of a base above one are always positive, only positive numbers have logarithms.",
         r"$49^{\frac{1}{2}} = 7$; $b^x > 0$."),
    ],
    equations=[r"$\log_b a = x \Leftrightarrow b^x = a$"], examples=NONE,
    pauses=[
        ("1:40", r"Rewrite $3^5 = 243$ as a statement about a logarithm.", r"$\log_3 243 = 5$"),
        ("2:35", r"What is $\log_{49} 7$?", r"$\frac{1}{2}$"),
    ],
    takeaway="A logarithm is an exponent: it names the power to which the base must be raised.",
    minutes=3.5,
    post_check=[
        (r"Evaluate $\log_2 64$.", r"$6$"),
        (r"Evaluate $\log_{10} 0.001$.", r"$-3$"),
    ],
    summary="Introduces the logarithm as the exponent that produces a number and practises translating between powers and logarithms.",
)

V506 = video(
    vid="C5-V506", title="The Logarithm Graph and Its Mirror",
    concept="Features of the logarithmic function and its relation to the exponential", pages="127 to 128",
    objective="Read the features of the logarithmic function from its graph and link it to the exponential by reflection.",
    category=GRAPH,
    scenes=[
        ("0:00-0:40", "Fix a base above one. Taking the logarithm turns a positive number into a real number. That rule is the logarithmic function.",
         r"$\log_b : \mathbb{R}^+ \to \mathbb{R}$"),
        ("0:40-1:35", "Draw it for bases two, e and ten. A bigger base gives a flatter curve to the right. Pause: which point do all three share?",
         r"Three curves, the common point not marked."),
        ("1:35-2:25", "One, zero, since the logarithm of one is zero. All three increase. Near zero the values drop below any number you name, hugging the y axis without meeting it.",
         r"$\log_b 1 = 0$; the curves plunging beside the $y$ axis."),
        ("2:25-3:05", "A note on writing: in this chapter log x means the logarithm to base e, often written ln elsewhere. Now put y equals e to the x beside it.",
         r"$\log x = \log_e x$; $y = e^x$ and $y = x$."),
        ("3:05-3:35", "The point two, e squared lies on the exponential. Pause: which point of the logarithm graph does it give?",
         r"$(2, e^2)$ marked on $y = e^x$."),
        ("3:35-4:00", "Swap the coordinates: e squared, two. Every point reflects in the line y equals x, so the two curves are mirror images.",
         r"$(e^2, 2)$ on $y = \log x$."),
    ],
    equations=[r"$\log_b x = y \Leftrightarrow b^y = x$", "Mirror graphs of the exponential and the logarithm"],
    examples=NONE,
    pauses=[
        ("1:20", r"Which point lies on every graph $y = \log_b x$ with $b > 1$?", r"$(1, 0)$"),
        ("3:20", r"The point $(2, e^2)$ lies on $y = e^x$. Which point must lie on $y = \log x$?", r"$(e^2, 2)$"),
    ],
    takeaway=r"The logarithm has domain $\mathbb{R}^+$, range $\mathbb{R}$, increases and mirrors the exponential in $y = x$.",
    minutes=4,
    post_check=[
        (r"What is the domain of $\log_{10}(x - 3)$?", r"$x > 3$"),
        (r"The point $(1, e)$ is on $y = e^x$. Name the matching point on $y = \log x$.", r"$(e, 1)$"),
    ],
    summary="Draws logarithms to three bases, reads their common features and shows that the natural logarithm and exponential are mirror images.",
)

V507 = video(
    vid="C5-V507", title="Proving the Change of Base", concept="Proof of the change of base rule",
    pages="128", objective="Prove the change of base rule and use it to evaluate a logarithm.", category=DERIVE,
    scenes=[
        ("0:00-0:45", "We know a logarithm in base b and want it in base a. Give the three logarithms names: alpha, beta and gamma.",
         r"$\log_a p = \alpha$, $\log_b p = \beta$, $\log_b a = \gamma$, with $a, b > 1$ and $p > 0$."),
        ("0:45-1:50", "Each is a power: a to the alpha is p, b to the beta is p, b to the gamma is a. Substitute the third into the first. Pause and write p as a power of b.",
         r"$a^{\alpha} = p$, $b^{\beta} = p$, $b^{\gamma} = a$."),
        ("1:50-2:45", "It is b to the gamma alpha. So b to the beta equals b to the gamma alpha. Because the exponential with base b only increases, the exponents are equal.",
         r"$b^{\beta} = p = b^{\gamma\alpha}$, so $\beta = \alpha\gamma$."),
        ("2:45-3:15", "Gamma is not zero since a is not one, so divide. That is the change of base rule.",
         r"$\log_a p = \frac{\log_b p}{\log_b a}$"),
        ("3:15-4:00", "Use it at once. Pause: write log to base eight of thirty two using base two.", r"$\log_8 32 = ?$"),
        ("4:00-4:30", "Five over three.", r"$\log_8 32 = \frac{\log_2 32}{\log_2 8} = \frac{5}{3}$"),
    ],
    equations=[r"$\log_a p = \frac{\log_b p}{\log_b a}$"], examples=NONE,
    pauses=[
        ("1:30", r"If $a^{\alpha} = p$ and $a = b^{\gamma}$, write $p$ as a power of $b$.", r"$p = b^{\gamma\alpha}$"),
        ("3:35", r"Write $\log_8 32$ using logarithms to base $2$ and evaluate.", r"$\frac{5}{3}$"),
    ],
    takeaway="Name each logarithm, turn it into a power, and compare exponents.",
    minutes=4.5,
    post_check=[
        (r"Evaluate $\log_{25} 125$ using base $5$.", r"$\frac{3}{2}$"),
        (r"Write $\log_7 10$ using natural logarithms.", r"$\frac{\log 10}{\log 7}$"),
    ],
    summary="Proves the change of base rule by writing three logarithms as powers and comparing exponents, then applies it.",
)

V508 = video(
    vid="C5-V508", title="Turning Products into Sums", concept="Proofs of the laws of logarithms for products, powers and quotients",
    pages="128 to 129", objective="Prove the product law and deduce the power and quotient laws.", category=DERIVE,
    scenes=[
        ("0:00-0:40", "Logarithms are exponents, so laws of exponents become laws of logarithms. Start with a product.",
         r"$\log_b pq = ?$ for $p, q > 0$."),
        ("0:40-1:40", "Let log p be beta and log q be gamma, in base b. Pause: write p q as a single power of b.",
         r"$p = b^{\beta}$, $q = b^{\gamma}$."),
        ("1:40-2:25", "b to the beta plus gamma. Reading this as a logarithm gives log p q equals log p plus log q.",
         r"$pq = b^{\beta + \gamma}$, so $\log_b pq = \log_b p + \log_b q$."),
        ("2:25-3:15", "Put q equal to p and the log of p squared is twice the log of p. Repeating gives n times for a positive integer n. A quotient subtracts, because dividing powers subtracts exponents.",
         r"$\log_b p^n = n\log_b p$ and $\log_b\frac{p}{q} = \log_b p - \log_b q$."),
        ("3:15-3:50", "Beware the sum. Pause: is log to base two of four plus four equal to log four plus log four?",
         r"$\log_2(4 + 4)$ and $\log_2 4 + \log_2 4$"),
        ("3:50-4:30", "No. One side is three, the other four. There is no law for the logarithm of a sum.",
         r"$\log_2 8 = 3$, while $\log_2 4 + \log_2 4 = 4$."),
    ],
    equations=[r"$\log_b pq = \log_b p + \log_b q$", r"$\log_b p^n = n\log_b p$",
               r"$\log_b\frac{p}{q} = \log_b p - \log_b q$"],
    examples=NONE,
    pauses=[
        ("1:20", r"If $p = b^{\beta}$ and $q = b^{\gamma}$, write $pq$ as a single power of $b$.", r"$b^{\beta + \gamma}$"),
        ("3:30", r"Is $\log_2(4 + 4)$ equal to $\log_2 4 + \log_2 4$?", r"No: the left side is $3$ and the right side is $4$."),
    ],
    takeaway="Logarithms turn products into sums, quotients into differences and powers into multiples.",
    minutes=4.5,
    post_check=[
        (r"If $\log_b 2 = u$ and $\log_b 3 = v$, write $\log_b 12$ using $u$ and $v$.", r"$2u + v$"),
        (r"Evaluate $\log_5 50 - \log_5 2$.", r"$2$"),
    ],
    summary="Proves the product law of logarithms, obtains the power and quotient laws and shows that sums have no such law.",
)

V509 = video(
    vid="C5-V509", title="A Function That Is Its Own Derivative",
    concept="The derivatives of the natural exponential and the natural logarithm", pages="129",
    objective="State both derivatives and use them to find slopes.", category=CONCEPT,
    scenes=[
        ("0:00-0:50", "What is the slope of y equals e to the x? Go back to the difference quotient and split the exponential.",
         r"$\frac{e^{x + h} - e^x}{h}$, using $e^{x + h} - e^x = e^x(e^h - 1)$."),
        ("0:50-1:40", "One factor does not involve h at all. Pause: which factor still has to be studied as h goes to zero?",
         r"$e^x \cdot \frac{e^h - 1}{h}$"),
        ("1:40-2:40", "The second one. Numbers suggest it tends to one. This is evidence, and the full proof is beyond this chapter. Accepting it, the derivative of e to the x is e to the x.",
         r"A table: $h = 0.1$ gives $1.0517$, $h = 0.01$ gives $1.0050$, $h = 0.001$ gives $1.0005$. Then $\frac{d}{dx}(e^x) = e^x$."),
        ("2:40-3:20", "For the natural logarithm the result is one over x, for positive x. Pause: what is the slope of y equals log x at x equals four?",
         r"$\frac{d}{dx}(\log x) = \frac{1}{x}$, $x > 0$."),
        ("3:20-4:00", "One quarter. The logarithm keeps rising, but ever more gently, while the exponential's slope grows with its own height.",
         r"Slope $\frac{1}{4}$ at $(4, \log 4)$."),
    ],
    equations=[r"$\frac{d}{dx}(e^x) = e^x$", r"$\frac{d}{dx}(\log x) = \frac{1}{x}$"], examples=NONE,
    pauses=[
        ("1:20", r"In $e^x \cdot \frac{e^h - 1}{h}$, which factor depends on $h$?", r"$\frac{e^h - 1}{h}$"),
        ("3:05", r"What is the slope of $y = \log x$ at $x = 4$?", r"$\frac{1}{4}$"),
    ],
    takeaway=r"$e^x$ is unchanged by differentiation, and $\log x$ has derivative $\frac{1}{x}$.",
    minutes=4,
    post_check=[
        (r"What is the slope of $y = e^x$ at $x = 2$?", r"$e^2$"),
        (r"At which point of $y = \log x$ is the slope $\frac{1}{5}$?", r"$(5, \log 5)$"),
    ],
    summary="Splits the difference quotient of the natural exponential, gathers numerical evidence, states both derivatives and reads slopes from them.",
)

V510 = video(
    vid="C5-V510", title="Chain Rule with e and log", concept="Differentiating exponentials and logarithms of functions",
    pages="129 to 130", objective="Apply the chain rule to exponentials and logarithms of functions.", category=CONCEPT,
    scenes=[
        ("0:00-0:45", "Real problems put a function in the exponent or inside the logarithm. The chain rule handles both.",
         r"$\frac{d}{dx}e^{u} = e^{u}u'$ and $\frac{d}{dx}\log u = \frac{u'}{u}$, $u > 0$."),
        ("0:45-1:40", "Start with e to the tan x. The outer function is the exponential, the inner one is tan x. Pause and differentiate.",
         r"$y = e^{\tan x}$"),
        ("1:40-2:20", "Sec squared x times e to the tan x. The exponential itself is copied unchanged.",
         r"$\frac{dy}{dx} = \sec^2 x \cdot e^{\tan x}$"),
        ("2:20-3:25", "Now log of x squared plus five. First check the inside is positive: it always is. Pause and differentiate.",
         r"$y = \log(x^2 + 5)$"),
        ("3:25-4:00", "Derivative of the inside over the inside: two x over x squared plus five. Always ask where the logarithm is defined.",
         r"$\frac{dy}{dx} = \frac{2x}{x^2 + 5}$"),
    ],
    equations=[r"$\frac{d}{dx}e^{u} = e^{u}u'$", r"$\frac{d}{dx}\log u = \frac{u'}{u}$"], examples=NONE,
    pauses=[
        ("1:20", r"Differentiate $e^{\tan x}$.", r"$\sec^2 x \cdot e^{\tan x}$"),
        ("3:00", r"Differentiate $\log(x^2 + 5)$.", r"$\frac{2x}{x^2 + 5}$"),
    ],
    takeaway=r"Exponential: copy it and multiply by $u'$. Logarithm: $u'$ over $u$, where $u > 0$.",
    minutes=4,
    post_check=[
        (r"Differentiate $e^{\cot x}$.", r"$-\operatorname{cosec}^2 x \cdot e^{\cot x}$"),
        (r"Differentiate $\log(\tan x)$ where $\tan x > 0$.", r"$\frac{\sec^2 x}{\tan x}$"),
    ],
    summary="Works two chain rule derivatives, one exponential and one logarithmic, with attention to the domain.",
)

V511 = video(
    vid="C5-V511", title="Recap: Exponentials and Logarithms",
    concept="Summary of the properties, laws and derivatives, with a common mistake", pages="125 to 130",
    objective="Recall the properties and derivatives and correct the mistake about the logarithm of a sum.", category=RECAP,
    scenes=[
        ("0:00-0:50", "The exponential accepts every real number and gives a positive one. The logarithm goes back the other way.",
         r"$y = e^x$ and $y = \log x$ as a pair."),
        ("0:50-1:45", "Products, quotients and powers have laws. What about sums? Pause: is log of two plus three equal to log two plus log three?",
         r"$\log(2 + 3)$ and $\log 2 + \log 3$"),
        ("1:45-2:25", "No. The right side is log six, the left is log five.", r"$\log 2 + \log 3 = \log 6 \ne \log 5$"),
        ("2:25-3:15", "Finally the derivatives. Pause: differentiate e to the two x plus log three x, for positive x.",
         r"$\frac{d}{dx}\left(e^{2x} + \log 3x\right)$"),
        ("3:15-4:00", "Two e to the two x plus one over x. The three inside the logarithm disappears, since log three x is log three plus log x.",
         r"$2e^{2x} + \frac{1}{x}$"),
    ],
    equations=[r"$\log pq = \log p + \log q$", r"$\frac{d}{dx}(e^x) = e^x$, $\frac{d}{dx}(\log x) = \frac{1}{x}$"],
    examples=NONE,
    pauses=[
        ("1:30", r"Is $\log(2 + 3) = \log 2 + \log 3$?", r"No: $\log 5 \ne \log 6$."),
        ("3:00", r"Differentiate $e^{2x} + \log 3x$ for $x > 0$.", r"$2e^{2x} + \frac{1}{x}$"),
    ],
    takeaway="Know the domain first, apply laws only to products, quotients and powers, then differentiate.",
    minutes=4,
    post_check=[
        (r"Write $\log 20 - \log 4$ as a single logarithm.", r"$\log 5$"),
        (r"Differentiate $e^{-x^2}$.", r"$-2xe^{-x^2}$"),
    ],
    summary="Recaps the exponential and logarithm pair, corrects the false law for sums and practises one mixed derivative.",
)

# ------------------------------------------------------------------ question videos
Q551 = video(
    vid="C5-V551", title="Solved: Is e to the log x Always x?", concept="The domain behind an identity",
    pages="129", objective=r"Decide for which real $x$ the statement $x = e^{\log x}$ holds.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "Is it true that x equals e to the log x for all real x? Pause and decide, with a reason.",
         r"Is $x = e^{\log x}$ for all real $x$?"),
        ("0:30-1:10", "An equation can only hold where both sides make sense. The right side contains log x.", r"$e^{\log x}$ with $\log x$ circled."),
        ("1:10-1:50", "The logarithm function takes only positive numbers. So for zero or negative x the right side does not exist.",
         r"Domain of $\log$: $\mathbb{R}^+$."),
        ("1:50-2:20", "For positive x, call the right side y. It is positive, so we may take its logarithm. Pause: what is log y?",
         r"$y = e^{\log x}$, $y > 0$."),
        ("2:20-3:00", "The exponent comes down: log x times log e, and log e is one. So log y equals log x, and therefore y equals x. The statement is true only for positive x.",
         r"$\log y = \log x \cdot \log e = \log x$, so $y = x$ for $x > 0$ only."),
    ],
    equations=[r"$\log\left(e^{\log x}\right) = \log x \cdot \log e = \log x$"], examples=["Example 25"],
    pauses=[
        ("0:20", r"Try it first. For which real $x$ does $\log x$ have a meaning?", r"Only for $x > 0$."),
        ("2:05", r"If $y = e^{\log x}$ with $x > 0$, what is $\log y$?", r"$\log x \cdot \log e = \log x$"),
    ],
    takeaway=r"$x = e^{\log x}$ is true only for $x > 0$.", minutes=3,
    post_check=[
        (r"For which real $x$ is $\log(e^x) = x$ true?", r"For all real $x$, since $e^x > 0$ always."),
        (r"Simplify $e^{3\log x}$ for $x > 0$.", r"$x^3$"),
    ],
    summary="Examines the domain of the logarithm to show that the identity between x and e to the log x holds only for positive x.",
)

Q552 = video(
    vid="C5-V552", title="Solved: Four Chain Rule Derivatives", concept="Chain rule with exponential, logarithmic and inverse trigonometric functions",
    pages="129 to 130", objective="Differentiate four composite functions with the chain rule.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Differentiate four functions: e to the minus x, sine of log x for positive x, inverse cos of e to the x, and e to the cos x. Pause and try them first.",
         r"(i) $e^{-x}$ (ii) $\sin(\log x)$, $x > 0$ (iii) $\cos^{-1}(e^x)$ (iv) $e^{\cos x}$"),
        ("0:35-1:15", "In the first, the exponential is copied and multiplied by the derivative of minus x.",
         r"(i) $\frac{dy}{dx} = e^{-x} \cdot (-1) = -e^{-x}$"),
        ("1:15-1:50", "The second is a sine of a logarithm. Pause and differentiate it.", r"(ii) $y = \sin(\log x)$"),
        ("1:50-2:30", "Cos of log x, times one over x. Now the third: pause, using the rule for inverse cosine.",
         r"(ii) $\frac{\cos(\log x)}{x}$; (iii) $y = \cos^{-1}(e^x)$"),
        ("2:30-3:15", "Minus one over the root of one minus e to the two x, times e to the x. This needs x negative, so that e to the x is below one. Pause for the last one.",
         r"(iii) $-\frac{e^x}{\sqrt{1 - e^{2x}}}$, $x < 0$; (iv) $y = e^{\cos x}$"),
        ("3:15-4:00", "Copy e to the cos x and multiply by minus sine x.",
         r"(iv) $-\sin x \cdot e^{\cos x}$"),
    ],
    equations=[r"$\frac{d}{dx}e^{u} = e^{u}u'$", r"$\frac{d}{dx}\cos^{-1} u = -\frac{u'}{\sqrt{1 - u^2}}$"],
    examples=["Example 26"],
    pauses=[
        ("0:25", r"Try them all first. In part (i), what is the inner function and its derivative?", r"$-x$, with derivative $-1$."),
        ("1:25", r"Differentiate $\sin(\log x)$.", r"$\frac{\cos(\log x)}{x}$"),
        ("2:10", r"Differentiate $\cos^{-1}(e^x)$.", r"$-\frac{e^x}{\sqrt{1 - e^{2x}}}$"),
        ("3:00", r"Differentiate $e^{\cos x}$.", r"$-\sin x \cdot e^{\cos x}$"),
    ],
    takeaway="Name the outer and inner functions, differentiate from outside to inside and multiply.", minutes=4,
    post_check=[
        (r"Differentiate $e^{-4x}$.", r"$-4e^{-4x}$"),
        (r"Differentiate $\cos(\log x)$ for $x > 0$.", r"$-\frac{\sin(\log x)}{x}$"),
        (r"Differentiate $\sin^{-1}(e^x)$ for $x < 0$.", r"$\frac{e^x}{\sqrt{1 - e^{2x}}}$"),
    ],
    summary="Differentiates four composite functions involving exponentials, a logarithm and an inverse cosine with the chain rule.",
)

Q553 = video(
    vid="C5-V553", title="Solved: An Exponential over a Sine", concept="Quotient rule with the natural exponential",
    pages="130", objective=r"Differentiate $\frac{e^x}{\sin x}$.", category=SOLVED,
    scenes=[
        ("0:00-0:35", "Differentiate e to the x over sine x. Pause and try it first.", r"$y = \frac{e^x}{\sin x}$"),
        ("0:35-1:05", "It is a quotient. Name the top u and the bottom v.", r"$u = e^x$, $v = \sin x$, $u' = e^x$, $v' = \cos x$."),
        ("1:05-1:35", "Pause and put these into the quotient rule.", r"$\frac{u'v - uv'}{v^2}$"),
        ("1:35-2:30", "e to the x times sine x minus e to the x times cos x, over sine squared x. Take out e to the x. The result holds wherever sine x is not zero.",
         r"$\frac{dy}{dx} = \frac{e^x(\sin x - \cos x)}{\sin^2 x}$, $x \ne n\pi$."),
    ],
    equations=[r"$\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$"], examples=["Exercise 5.4 Q1"],
    pauses=[
        ("0:25", r"Try it first. Which rule does this function need, and what are $u$ and $v$?", r"The quotient rule with $u = e^x$ and $v = \sin x$."),
        ("1:15", r"Substitute into $\frac{u'v - uv'}{v^2}$ and simplify.", r"$\frac{e^x(\sin x - \cos x)}{\sin^2 x}$"),
    ],
    takeaway="The exponential keeps its form, so it comes out as a common factor.", minutes=2.5,
    post_check=[
        (r"Differentiate $\frac{e^x}{x}$ for $x \ne 0$.", r"$\frac{e^x(x - 1)}{x^2}$"),
        (r"Differentiate $e^x\sin x$.", r"$e^x(\sin x + \cos x)$"),
    ],
    summary="Applies the quotient rule to the natural exponential over the sine function and factorises the result.",
)

Q554 = video(
    vid="C5-V554", title="Solved: e to the Inverse Sine", concept="Chain rule with an inverse trigonometric exponent",
    pages="130", objective=r"Differentiate $e^{\sin^{-1} x}$.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "Differentiate e to the inverse sine x. Pause and try it first.", r"$y = e^{\sin^{-1} x}$"),
        ("0:30-1:00", "The exponential is outside and inverse sine sits in the exponent.", r"$y = e^{u}$ with $u = \sin^{-1} x$."),
        ("1:00-1:30", "Pause and multiply the two derivatives.", r"$\frac{dy}{dx} = e^{u}\frac{du}{dx}$"),
        ("1:30-2:00", "e to the inverse sine x over the root of one minus x squared, for x strictly between minus one and one.",
         r"$\frac{dy}{dx} = \frac{e^{\sin^{-1} x}}{\sqrt{1 - x^2}}$, $-1 < x < 1$."),
    ],
    equations=[r"$\frac{d}{dx}(\sin^{-1} x) = \frac{1}{\sqrt{1 - x^2}}$"], examples=["Exercise 5.4 Q2"],
    pauses=[
        ("0:20", r"Try it first. Which is the outer function and which the inner one?", r"Outer: the exponential; inner: $\sin^{-1} x$."),
        ("1:10", r"Now write the derivative of $e^{\sin^{-1} x}$.", r"$\frac{e^{\sin^{-1} x}}{\sqrt{1 - x^2}}$"),
    ],
    takeaway="The exponential is copied; the derivative of the exponent multiplies it.", minutes=2,
    post_check=[
        (r"Differentiate $e^{\tan^{-1} x}$.", r"$\frac{e^{\tan^{-1} x}}{1 + x^2}$"),
        (r"Differentiate $e^{\cos^{-1} x}$ for $-1 < x < 1$.", r"$-\frac{e^{\cos^{-1} x}}{\sqrt{1 - x^2}}$"),
    ],
    summary="Differentiates the exponential of an inverse sine with the chain rule and states where the result holds.",
)

Q555 = video(
    vid="C5-V555", title="Solved: e to the x Cubed", concept="Chain rule with a power in the exponent",
    pages="130", objective=r"Differentiate $e^{x^3}$.", category=SOLVED,
    scenes=[
        ("0:00-0:30", "Differentiate e to the x cubed. Pause and try it first.", r"$y = e^{x^3}$"),
        ("0:30-1:00", "The whole of x cubed is the exponent. So the outer function is the exponential.", r"$y = e^{u}$, $u = x^3$."),
        ("1:00-1:30", "Differentiate the inner function first. Then pause and assemble the answer.", r"$\frac{du}{dx} = 3x^2$"),
        ("1:30-2:00", "Three x squared times e to the x cubed. The exponent stays as it was.", r"$\frac{dy}{dx} = 3x^2 e^{x^3}$"),
    ],
    equations=[r"$\frac{dy}{dx} = e^{u}\frac{du}{dx}$"], examples=["Exercise 5.4 Q3"],
    pauses=[
        ("0:20", r"Try it first. What is the derivative of the exponent $x^3$?", r"$3x^2$"),
        ("1:15", r"Now write the derivative of $e^{x^3}$.", r"$3x^2 e^{x^3}$"),
    ],
    takeaway="Never lower the exponent of an exponential; multiply by its derivative.", minutes=2,
    post_check=[
        (r"Differentiate $e^{x^6}$.", r"$6x^5 e^{x^6}$"),
        (r"Differentiate $e^{5x^2}$.", r"$10x e^{5x^2}$"),
    ],
    summary="Differentiates the exponential of a cube with the chain rule.",
)

Q556 = video(
    vid="C5-V556", title="Solved: Four Layers Deep", concept="A long chain with sine, inverse tangent and an exponential",
    pages="130", objective=r"Differentiate $\sin(\tan^{-1} e^{-x})$.", category=SOLVED,
    scenes=[
        ("0:00-0:40", "Differentiate sine of inverse tan of e to the minus x. Pause and try it first.", r"$y = \sin(\tan^{-1} e^{-x})$"),
        ("0:40-1:15", "Peel it from outside in: sine, then inverse tangent, then the exponential, then minus x.",
         r"Four nested boxes: $\sin$, $\tan^{-1}$, $e^{(\cdot)}$, $-x$."),
        ("1:15-2:00", "The outer sine gives cos of inverse tan e to the minus x. Pause: now differentiate the inverse tangent part.",
         r"$\frac{dy}{dx} = \cos(\tan^{-1} e^{-x}) \cdot \frac{d}{dx}\left(\tan^{-1} e^{-x}\right)$"),
        ("2:00-2:40", "One over one plus e to the minus two x, times the derivative of e to the minus x, which is minus e to the minus x.",
         r"$\frac{d}{dx}\left(\tan^{-1} e^{-x}\right) = -\frac{e^{-x}}{1 + e^{-2x}}$"),
        ("2:40-3:05", "Pause and put all the factors together.", r"The two factors side by side."),
        ("3:05-3:30", "Multiply: minus e to the minus x times cos of inverse tan e to the minus x, over one plus e to the minus two x.",
         r"$\frac{dy}{dx} = -\frac{e^{-x}\cos(\tan^{-1} e^{-x})}{1 + e^{-2x}}$"),
    ],
    equations=[r"$\frac{d}{dx}\tan^{-1} u = \frac{u'}{1 + u^2}$"], examples=["Exercise 5.4 Q4"],
    pauses=[
        ("0:30", r"Try it first. List the layers of $\sin(\tan^{-1} e^{-x})$ from outside to inside.", r"Sine, inverse tangent, exponential, then $-x$."),
        ("1:40", r"Differentiate $\tan^{-1}(e^{-x})$.", r"$-\frac{e^{-x}}{1 + e^{-2x}}$"),
        ("2:50", r"Combine all the factors.", r"$-\frac{e^{-x}\cos(\tan^{-1} e^{-x})}{1 + e^{-2x}}$"),
    ],
    takeaway="Work through the layers one at a time and keep every factor.", minutes=3.5,
    post_check=[
        (r"Differentiate $\tan^{-1}(e^{2x})$.", r"$\frac{2e^{2x}}{1 + e^{4x}}$"),
        (r"Differentiate $\cos(\tan^{-1} x)$.", r"$-\frac{\sin(\tan^{-1} x)}{1 + x^2}$"),
    ],
    summary="Differentiates a function nested four deep, one layer at a time, and collects the factors.",
)

Q557 = video(
    vid="C5-V557", title="Solved: Logarithm of a Cosine of an Exponential", concept="A logarithmic chain with a domain condition",
    pages="130", objective=r"Differentiate $\log(\cos e^x)$ and state where it is defined.", category=SOLVED,
    scenes=[
        ("0:00-0:40", "Differentiate log of cos of e to the x. Pause and try it first.", r"$y = \log(\cos e^x)$"),
        ("0:40-1:20", "First the domain: the logarithm accepts only positive numbers, so we work where cos of e to the x is positive.",
         r"$\cos e^x > 0$"),
        ("1:20-1:55", "Three layers: logarithm, cosine, exponential. Pause and chain them.", r"$\log \to \cos \to e^x$"),
        ("1:55-2:30", "One over cos e to the x, times minus sine e to the x, times e to the x. Together that is minus e to the x tan of e to the x.",
         r"$\frac{dy}{dx} = \frac{1}{\cos e^x}\cdot(-\sin e^x)\cdot e^x = -e^x\tan(e^x)$"),
    ],
    equations=[r"$\frac{d}{dx}\log u = \frac{u'}{u}$"], examples=["Exercise 5.4 Q5"],
    pauses=[
        ("0:30", r"Try it first. For the logarithm to make sense, what must be true of $\cos e^x$?", r"$\cos e^x > 0$"),
        ("1:35", r"Apply the chain rule through all three layers.", r"$-e^x\tan(e^x)$"),
    ],
    takeaway="State the domain of the logarithm, then chain every layer.", minutes=2.5,
    post_check=[
        (r"Differentiate $\log(\sin x)$ where $\sin x > 0$.", r"$\cot x$"),
        (r"Differentiate $\log(1 + \sin e^x)$ where $\sin e^x > -1$.", r"$\frac{e^x\cos e^x}{1 + \sin e^x}$"),
    ],
    summary="Notes where the logarithm is defined and differentiates a logarithm of a cosine of an exponential.",
)

Q558 = video(
    vid="C5-V558", title="Solved: A Sum of Five Exponentials", concept="Term by term differentiation of exponentials",
    pages="130", objective=r"Differentiate $e^x + e^{x^2} + \ldots + e^{x^5}$.", category=SOLVED,
    scenes=[
        ("0:00-0:40", "Differentiate e to the x plus e to the x squared and so on up to e to the x to the fifth. Pause and try it first.",
         r"$y = e^x + e^{x^2} + \ldots + e^{x^5}$"),
        ("0:40-1:15", "First make the dots honest: there are five terms, with exponents x to x to the fifth.",
         r"$y = e^x + e^{x^2} + e^{x^3} + e^{x^4} + e^{x^5}$"),
        ("1:15-1:50", "A sum is differentiated term by term, and every term has the same shape. Pause: differentiate e to the x to the n.",
         r"General term $e^{x^n}$"),
        ("1:50-2:30", "n x to the n minus one times e to the x to the n. Now let n run from one to five and add.",
         r"$\frac{dy}{dx} = e^x + 2xe^{x^2} + 3x^2 e^{x^3} + 4x^3 e^{x^4} + 5x^4 e^{x^5}$"),
    ],
    equations=[r"$\frac{d}{dx}e^{x^n} = nx^{n - 1}e^{x^n}$"], examples=["Exercise 5.4 Q6"],
    pauses=[
        ("0:30", r"Try it first. Write out all five terms of the sum.", r"$e^x + e^{x^2} + e^{x^3} + e^{x^4} + e^{x^5}$"),
        ("1:35", r"Differentiate the general term $e^{x^n}$.", r"$nx^{n - 1}e^{x^n}$"),
    ],
    takeaway="Find the derivative of the general term, then write one term for each value.", minutes=2.5,
    post_check=[
        (r"Differentiate $e^{2x} + e^{x^2}$.", r"$2e^{2x} + 2xe^{x^2}$"),
        (r"What is the derivative of $e^{x^7}$ at $x = 1$?", r"$7e$"),
    ],
    summary="Writes out a sum of five exponentials and differentiates it using the derivative of the general term.",
)

Q559 = video(
    vid="C5-V559", title="Solved: A Root of an Exponential of a Root", concept="Simplifying an exponential before differentiating",
    pages="130", objective=r"Differentiate $\sqrt{e^{\sqrt{x}}}$ for $x > 0$.", category=SOLVED,
    scenes=[
        ("0:00-0:40", "Differentiate the square root of e to the square root of x, for positive x. Pause and try it first.",
         r"$y = \sqrt{e^{\sqrt{x}}}$, $x > 0$."),
        ("0:40-1:15", "A square root is a power one half, and a power of a power multiplies exponents. So y is a single exponential.",
         r"$y = e^{\frac{\sqrt{x}}{2}}$"),
        ("1:15-1:50", "Pause: differentiate the new exponent.", r"$\frac{d}{dx}\left(\frac{\sqrt{x}}{2}\right)$"),
        ("1:50-2:30", "One over four root x. Multiply by the exponential itself and we are done.",
         r"$\frac{dy}{dx} = \frac{e^{\frac{\sqrt{x}}{2}}}{4\sqrt{x}} = \frac{\sqrt{e^{\sqrt{x}}}}{4\sqrt{x}}$"),
    ],
    equations=[r"$\sqrt{e^{t}} = e^{\frac{t}{2}}$"], examples=["Exercise 5.4 Q7"],
    pauses=[
        ("0:30", r"Try it first. Rewrite $\sqrt{e^{\sqrt{x}}}$ as a single power of $e$.", r"$e^{\frac{\sqrt{x}}{2}}$"),
        ("1:30", r"Differentiate $\frac{\sqrt{x}}{2}$.", r"$\frac{1}{4\sqrt{x}}$"),
    ],
    takeaway="Simplify with the laws of exponents before you differentiate.", minutes=2.5,
    post_check=[
        (r"Differentiate $\sqrt{e^{x}}$.", r"$\frac{\sqrt{e^x}}{2}$"),
        (r"Differentiate $e^{\sqrt{x}}$ for $x > 0$.", r"$\frac{e^{\sqrt{x}}}{2\sqrt{x}}$"),
    ],
    summary="Rewrites a nested root as one exponential and differentiates it.",
)

Q560 = video(
    vid="C5-V560", title="Solved: The Logarithm of a Logarithm", concept="A logarithm inside a logarithm",
    pages="130", objective=r"Differentiate $\log(\log x)$ for $x > 1$.", category=SOLVED,
    scenes=[
        ("0:00-0:40", "Differentiate log of log x, where x is greater than one. Pause and try it first.", r"$y = \log(\log x)$, $x > 1$."),
        ("0:40-1:10", "The condition guarantees that the inner logarithm is positive, so the outer one is defined.",
         r"$x > 1 \Rightarrow \log x > 0$"),
        ("1:10-1:45", "Pause and use the chain rule.", r"$y = \log u$, $u = \log x$."),
        ("1:45-2:30", "One over log x, times one over x.", r"$\frac{dy}{dx} = \frac{1}{\log x}\cdot\frac{1}{x} = \frac{1}{x\log x}$"),
    ],
    equations=[r"$\frac{d}{dx}\log u = \frac{u'}{u}$"], examples=["Exercise 5.4 Q8"],
    pauses=[
        ("0:30", r"Try it first. Why is the condition $x > 1$ needed?", r"The outer logarithm needs $\log x > 0$, which means $x > 1$."),
        ("1:25", r"Differentiate $\log(\log x)$.", r"$\frac{1}{x\log x}$"),
    ],
    takeaway="Each logarithm contributes the reciprocal of its own input.", minutes=2.5,
    post_check=[
        (r"Differentiate $\log(x^4 + 1)$.", r"$\frac{4x^3}{x^4 + 1}$"),
        (r"Differentiate $\log(\log 2x)$ for $x > \frac{1}{2}$.", r"$\frac{1}{x\log 2x}$"),
    ],
    summary="Explains the domain of a repeated logarithm and differentiates it with the chain rule.",
)

Q561 = video(
    vid="C5-V561", title="Solved: Cosine over a Logarithm", concept="Quotient rule with a logarithm in the denominator",
    pages="130", objective=r"Differentiate $\frac{\cos x}{\log x}$ and state its true domain.", category=SOLVED,
    scenes=[
        ("0:00-0:40", "Differentiate cos x over log x, with x greater than zero. Pause and try it first.",
         r"$y = \frac{\cos x}{\log x}$, $x > 0$."),
        ("0:40-1:25", "Look at the denominator before anything else. Log x is zero at x equals one, so the function does not exist there, although the question only says x positive. We work with x positive and not one.",
         r"$\log 1 = 0$, so the domain is $x > 0$, $x \ne 1$."),
        ("1:25-1:55", "Here u is cos x and v is log x. Pause and apply the quotient rule.",
         r"$u' = -\sin x$, $v' = \frac{1}{x}$."),
        ("1:55-2:30", "Minus sine x times log x, minus cos x over x, all over log x squared.",
         r"$\frac{dy}{dx} = \frac{-\sin x\log x - \frac{\cos x}{x}}{(\log x)^2}$"),
        ("2:30-3:00", "Multiply top and bottom by x to clear the small fraction.",
         r"$\frac{dy}{dx} = -\frac{x\sin x\log x + \cos x}{x(\log x)^2}$, $x > 0$, $x \ne 1$."),
    ],
    equations=[r"$\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$"], examples=["Exercise 5.4 Q9"],
    pauses=[
        ("0:30", r"Try it first. Is the function defined for every $x > 0$?", r"No. At $x = 1$ the denominator $\log x$ is $0$."),
        ("1:40", r"Apply the quotient rule with $u = \cos x$ and $v = \log x$.", r"$-\frac{x\sin x\log x + \cos x}{x(\log x)^2}$"),
    ],
    takeaway="Check the denominator: the stated domain may still contain a point where the function is undefined.", minutes=3,
    post_check=[
        (r"Differentiate $\frac{\log x}{x}$ for $x > 0$.", r"$\frac{1 - \log x}{x^2}$"),
        (r"At which $x > 0$ is $\frac{\sin x}{\log x - 1}$ undefined?", r"$x = e$"),
    ],
    summary="Finds the point where the logarithm in the denominator vanishes and applies the quotient rule on the rest of the domain.",
)

Q562 = video(
    vid="C5-V562", title="Solved: Cosine of a Logarithm Plus an Exponential", concept="Chain rule with a sum inside a cosine",
    pages="130", objective=r"Differentiate $\cos(\log x + e^x)$ for $x > 0$.", category=SOLVED,
    scenes=[
        ("0:00-0:40", "Differentiate cos of log x plus e to the x, for positive x. Pause and try it first.",
         r"$y = \cos(\log x + e^x)$, $x > 0$."),
        ("0:40-1:10", "One outer function, cosine, and inside it a sum of two familiar functions.", r"$y = \cos u$, $u = \log x + e^x$."),
        ("1:10-1:45", "Pause: differentiate the inside.", r"$\frac{du}{dx}$"),
        ("1:45-2:30", "One over x plus e to the x. Cosine differentiates to minus sine, with the inside unchanged. Pause, then finish.",
         r"$\frac{du}{dx} = \frac{1}{x} + e^x$"),
        ("2:30-3:00", "Minus sine of log x plus e to the x, times one over x plus e to the x.",
         r"$\frac{dy}{dx} = -\left(\frac{1}{x} + e^x\right)\sin(\log x + e^x)$"),
    ],
    equations=[r"$\frac{d}{dx}\cos u = -\sin u \cdot u'$"], examples=["Exercise 5.4 Q10"],
    pauses=[
        ("0:30", r"Try it first. What is the inner function here?", r"$\log x + e^x$"),
        ("1:25", r"Differentiate $\log x + e^x$.", r"$\frac{1}{x} + e^x$"),
        ("2:15", r"Complete the chain rule.", r"$-\left(\frac{1}{x} + e^x\right)\sin(\log x + e^x)$"),
    ],
    takeaway="Differentiate the outer function at the unchanged inside, then multiply by the inside derivative.", minutes=3,
    post_check=[
        (r"Differentiate $\sin(\log x - x)$ for $x > 0$.", r"$\left(\frac{1}{x} - 1\right)\cos(\log x - x)$"),
        (r"Differentiate $\cos(e^x + x^2)$.", r"$-(e^x + 2x)\sin(e^x + x^2)$"),
    ],
    summary="Differentiates a cosine whose input is a sum of a logarithm and an exponential.",
)

# ------------------------------------------------------------------ diagrams
D_EG25 = diagram(
    title="Where the two sides agree",
    description=r"The graph of $y = e^{\log x}$: the ray $y = x$ for $x > 0$ with an open circle at the origin. The part of the line $y = x$ for $x \le 0$ is shown only as a faint dashed line.",
    spec="White background, 16:9. Square axes with x and y from −3 to 3, equal units, axis names 'x' and 'y', origin 'O', ticks labelled '−2' and '2' on both axes. A solid green (#009E73) ray from the origin through (2, 2) to (3, 3), tagged 'y = e^(log x), x > 0'. An open circle (white fill, green rim) at (0, 0). A faint dashed grey (#6B7280) segment from (−3, −3) to just short of the origin, tagged 'not part of the graph'.",
    labels=["x", "y", "O", "−2", "2", "y = e^(log x), x > 0", "not part of the graph"],
    alt="A ray along the line y equals x in the first quadrant that starts with an open circle at the origin.",
    checks=["The solid graph exists only for positive x", "The circle at the origin is open",
            "Nothing solid is drawn in the third quadrant"],
    reason="The picture shows that the two sides of the statement agree only for positive x.",
    reason_codes=["GRAPH_CHART"], diagram_type="graph",
)

# ------------------------------------------------------------------ questions
QUESTIONS = [
    q(qid="eg25", kind="example", page=129, level="medium", video=Q551, s_diagram=D_EG25,
      question=r"Is it true that $x = e^{\log x}$ for all real $x$?",
      steps=[r"The domain of the logarithm function is the set of all positive real numbers. So the equation is not true for non-positive real numbers, where $\log x$ is not defined.",
             r"Now let $y = e^{\log x}$ with $x > 0$. Then $y > 0$, so we may take logarithms.",
             r"$\log y = \log\left(e^{\log x}\right) = \log x \cdot \log e = \log x$, since $\log e = 1$.",
             r"Thus $y = x$."],
      answer=r"No. $x = e^{\log x}$ is true only for positive values of $x$.",
      verify=["eq(exp(log(R(7, 3))), R(7, 3))", "log(-2).is_real is False", "log(0) == zoo"]),

    q(qid="eg26", kind="example", page=129, level="medium", video=Q552,
      question=r"Differentiate the following w.r.t. $x$:" "\n"
               r"(i) $e^{-x}$" "\n"
               r"(ii) $\sin(\log x)$, $x > 0$" "\n"
               r"(iii) $\cos^{-1}(e^x)$" "\n"
               r"(iv) $e^{\cos x}$",
      steps=[r"(i) Let $y = e^{-x}$. By the chain rule, $\frac{dy}{dx} = e^{-x}\cdot\frac{d}{dx}(-x) = -e^{-x}$.",
             r"(ii) Let $y = \sin(\log x)$. Then $\frac{dy}{dx} = \cos(\log x)\cdot\frac{d}{dx}(\log x) = \frac{\cos(\log x)}{x}$.",
             r"(iii) Let $y = \cos^{-1}(e^x)$. Then $\frac{dy}{dx} = \frac{-1}{\sqrt{1 - (e^x)^2}}\cdot\frac{d}{dx}(e^x) = \frac{-e^x}{\sqrt{1 - e^{2x}}}$. This needs $e^x < 1$, that is $x < 0$.",
             r"(iv) Let $y = e^{\cos x}$. Then $\frac{dy}{dx} = e^{\cos x}\cdot(-\sin x) = -(\sin x)e^{\cos x}$."],
      answer=r"(i) $-e^{-x}$ (ii) $\frac{\cos(\log x)}{x}$ (iii) $-\frac{e^x}{\sqrt{1 - e^{2x}}}$ for $x < 0$ (iv) $-(\sin x)e^{\cos x}$",
      verify=["eq(diff(exp(-x), x), -exp(-x))", "eq(diff(sin(log(x)), x), cos(log(x))/x)",
              "eq(diff(acos(exp(x)), x), -exp(x)/sqrt(1 - exp(2*x)))", "eq(diff(exp(cos(x)), x), -sin(x)*exp(cos(x)))"]),

    q(qid="ex5.4.q1", kind="exercise", page=130, level="easy", assign="b", video=Q553,
      question=DIFF + r"$\frac{e^x}{\sin x}$",
      hints=[r"The function is a quotient. Which function is on top and which is below?",
             r"What happens to $e^x$ when it is differentiated?",
             r"Write $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$ and look for a common factor in the top."],
      steps=[r"Let $y = \frac{e^x}{\sin x}$, defined for $\sin x \ne 0$.",
             r"By the quotient rule, $\frac{dy}{dx} = \frac{\sin x\cdot\frac{d}{dx}(e^x) - e^x\cdot\frac{d}{dx}(\sin x)}{\sin^2 x}$.",
             r"$= \frac{e^x\sin x - e^x\cos x}{\sin^2 x} = \frac{e^x(\sin x - \cos x)}{\sin^2 x}$."],
      answer=r"$\frac{e^x(\sin x - \cos x)}{\sin^2 x}$, where $x \ne n\pi$ for any integer $n$",
      errors=[(r"$\frac{e^x}{\cos x}$", r"The derivative of a quotient is not the quotient of the derivatives."),
              (r"$\frac{e^x(\cos x - \sin x)}{\sin^2 x}$", r"The order in the top is $u'v - uv'$: the derivative of the numerator comes first.")],
      verify=["eq(diff(exp(x)/sin(x), x), exp(x)*(sin(x) - cos(x))/sin(x)**2)"]),

    q(qid="ex5.4.q2", kind="exercise", page=130, level="easy", assign="c", video=Q554,
      question=DIFF + r"$e^{\sin^{-1} x}$",
      steps=[r"Let $y = e^{\sin^{-1} x}$.",
             r"By the chain rule, $\frac{dy}{dx} = e^{\sin^{-1} x}\cdot\frac{d}{dx}(\sin^{-1} x)$.",
             r"$= \frac{e^{\sin^{-1} x}}{\sqrt{1 - x^2}}$ for $x \in (-1, 1)$."],
      answer=r"$\frac{e^{\sin^{-1} x}}{\sqrt{1 - x^2}}$, for $x \in (-1, 1)$",
      verify=["eq(diff(exp(asin(x)), x), exp(asin(x))/sqrt(1 - x**2))"]),

    q(qid="ex5.4.q3", kind="exercise", page=130, level="easy", assign="c", video=Q555,
      question=DIFF + r"$e^{x^3}$",
      steps=[r"Let $y = e^{x^3}$.",
             r"By the chain rule, $\frac{dy}{dx} = e^{x^3}\cdot\frac{d}{dx}(x^3) = 3x^2 e^{x^3}$."],
      answer=r"$3x^2 e^{x^3}$",
      verify=["eq(diff(exp(x**3), x), 3*x**2*exp(x**3))"]),

    q(qid="ex5.4.q4", kind="exercise", page=130, level="hard", assign="a", video=Q556,
      question=DIFF + r"$\sin(\tan^{-1} e^{-x})$",
      steps=[r"Let $y = \sin(\tan^{-1} e^{-x})$.",
             r"By the chain rule, $\frac{dy}{dx} = \cos(\tan^{-1} e^{-x})\cdot\frac{d}{dx}(\tan^{-1} e^{-x})$.",
             r"$\frac{d}{dx}(\tan^{-1} e^{-x}) = \frac{1}{1 + (e^{-x})^2}\cdot\frac{d}{dx}(e^{-x}) = -\frac{e^{-x}}{1 + e^{-2x}}$.",
             r"Therefore $\frac{dy}{dx} = -\frac{e^{-x}\cos(\tan^{-1} e^{-x})}{1 + e^{-2x}}$."],
      answer=r"$-\frac{e^{-x}\cos(\tan^{-1} e^{-x})}{1 + e^{-2x}}$",
      verify=["eq(diff(sin(atan(exp(-x))), x), -exp(-x)*cos(atan(exp(-x)))/(1 + exp(-2*x)))"]),

    q(qid="ex5.4.q5", kind="exercise", page=130, level="medium", assign="b", video=Q557,
      question=DIFF + r"$\log(\cos e^x)$",
      hints=[r"Name the three functions nested here, from outside to inside.",
             r"What is the derivative of $\log u$ with respect to $x$ when $u$ depends on $x$?",
             r"The innermost function also has a derivative that must appear as a factor."],
      steps=[r"Let $y = \log(\cos e^x)$, defined where $\cos e^x > 0$.",
             r"By the chain rule, $\frac{dy}{dx} = \frac{1}{\cos e^x}\cdot\frac{d}{dx}(\cos e^x)$.",
             r"$= \frac{1}{\cos e^x}\cdot(-\sin e^x)\cdot e^x = -e^x\tan(e^x)$."],
      answer=r"$-e^x\tan(e^x)$, where $\cos e^x > 0$",
      errors=[(r"$\frac{1}{\cos e^x}$", r"This is only the outermost factor. Multiply by the derivative of $\cos e^x$."),
              (r"$-\tan(e^x)$", r"The derivative of the innermost function $e^x$ is missing.")],
      verify=["eq(diff(log(cos(exp(x))), x), -exp(x)*tan(exp(x)))"]),

    q(qid="ex5.4.q6", kind="exercise", page=130, level="medium", assign="b", video=Q558,
      question=DIFF + r"$e^x + e^{x^2} + \ldots + e^{x^5}$",
      hints=[r"Write out all the terms that the dots stand for.",
             r"Each term is $e^{u}$ with a different $u$. What is $\frac{du}{dx}$ in the second term?",
             r"Differentiate term by term and keep each exponent unchanged."],
      steps=[r"The sum is $y = e^x + e^{x^2} + e^{x^3} + e^{x^4} + e^{x^5}$.",
             r"Each term is differentiated by the chain rule: $\frac{d}{dx}(e^{x^n}) = e^{x^n}\cdot nx^{n - 1}$.",
             r"Hence $\frac{dy}{dx} = e^x + 2xe^{x^2} + 3x^2 e^{x^3} + 4x^3 e^{x^4} + 5x^4 e^{x^5}$."],
      answer=r"$e^x + 2xe^{x^2} + 3x^2 e^{x^3} + 4x^3 e^{x^4} + 5x^4 e^{x^5}$",
      errors=[(r"$e^x + e^{2x} + e^{3x^2} + e^{4x^3} + e^{5x^4}$", r"The exponent does not change. Its derivative comes out as a factor in front of the same exponential."),
              (r"$xe^{x - 1} + x^2 e^{x^2 - 1} + \ldots$", r"The power rule is for a variable base with a constant exponent. Here the base $e$ is constant and the exponent varies.")],
      verify=["eq(diff(exp(x) + exp(x**2) + exp(x**3) + exp(x**4) + exp(x**5), x), exp(x) + 2*x*exp(x**2) + 3*x**2*exp(x**3) + 4*x**3*exp(x**4) + 5*x**4*exp(x**5))"]),

    q(qid="ex5.4.q7", kind="exercise", page=130, level="medium", assign="b", video=Q559,
      question=DIFF + r"$\sqrt{e^{\sqrt{x}}}$, $x > 0$",
      hints=[r"Can the outer square root be written as a power, so that there is a single exponential?",
             r"What is the derivative of $\sqrt{x}$ for $x > 0$?",
             r"Multiply the exponential by the derivative of its whole exponent, constant factor included."],
      steps=[r"Let $y = \sqrt{e^{\sqrt{x}}} = e^{\frac{\sqrt{x}}{2}}$.",
             r"By the chain rule, $\frac{dy}{dx} = e^{\frac{\sqrt{x}}{2}}\cdot\frac{d}{dx}\left(\frac{\sqrt{x}}{2}\right)$.",
             r"$\frac{d}{dx}\left(\frac{\sqrt{x}}{2}\right) = \frac{1}{4\sqrt{x}}$.",
             r"So $\frac{dy}{dx} = \frac{\sqrt{e^{\sqrt{x}}}}{4\sqrt{x}} = \frac{e^{\sqrt{x}}}{4\sqrt{x e^{\sqrt{x}}}}$."],
      answer=r"$\frac{e^{\sqrt{x}}}{4\sqrt{x e^{\sqrt{x}}}}$, which equals $\frac{\sqrt{e^{\sqrt{x}}}}{4\sqrt{x}}$, for $x > 0$",
      errors=[(r"$\frac{1}{2\sqrt{e^{\sqrt{x}}}}$", r"This differentiates only the outer square root. The exponential and $\sqrt{x}$ inside still have to be differentiated."),
              (r"$\frac{\sqrt{e^{\sqrt{x}}}}{2\sqrt{x}}$", r"One factor of $\frac{1}{2}$ is missing: the exponent is $\frac{\sqrt{x}}{2}$.")],
      verify=["abs(N((diff(sqrt(exp(sqrt(x))), x) - exp(sqrt(x))/(4*sqrt(x*exp(sqrt(x))))).subs(x, R(7, 3)))) < 1e-12",
              "abs(N((diff(sqrt(exp(sqrt(x))), x) - sqrt(exp(sqrt(x)))/(4*sqrt(x))).subs(x, R(1, 5)))) < 1e-12"]),

    q(qid="ex5.4.q8", kind="exercise", page=130, level="easy", assign="c", video=Q560,
      question=DIFF + r"$\log(\log x)$, $x > 1$",
      steps=[r"Let $y = \log(\log x)$. For $x > 1$ we have $\log x > 0$, so $y$ is defined.",
             r"By the chain rule, $\frac{dy}{dx} = \frac{1}{\log x}\cdot\frac{d}{dx}(\log x) = \frac{1}{x\log x}$."],
      answer=r"$\frac{1}{x\log x}$, for $x > 1$",
      verify=["eq(diff(log(log(x)), x), 1/(x*log(x)))"]),

    q(qid="ex5.4.q9", kind="exercise", page=130, level="medium", assign="a", video=Q561,
      question=DIFF + r"$\frac{\cos x}{\log x}$, $x > 0$",
      steps=[r"Let $y = \frac{\cos x}{\log x}$. The question states $x > 0$, but $\log 1 = 0$, so $y$ is not defined at $x = 1$. We differentiate for $x > 0$, $x \ne 1$.",
             r"By the quotient rule, $\frac{dy}{dx} = \frac{\log x\cdot(-\sin x) - \cos x\cdot\frac{1}{x}}{(\log x)^2}$.",
             r"Multiplying the numerator and the denominator by $x$: $\frac{dy}{dx} = -\frac{x\sin x\log x + \cos x}{x(\log x)^2}$."],
      answer=r"$-\frac{x\sin x\log x + \cos x}{x(\log x)^2}$, for $x > 0$, $x \ne 1$",
      verify=["eq(diff(cos(x)/log(x), x), -(x*sin(x)*log(x) + cos(x))/(x*log(x)**2))", "log(1) == 0"]),

    q(qid="ex5.4.q10", kind="exercise", page=130, level="medium", assign="b", video=Q562,
      question=DIFF + r"$\cos(\log x + e^x)$, $x > 0$",
      hints=[r"What is the outer function, and what sits inside it?",
             r"Differentiate the inside one term at a time.",
             r"The derivative of cosine brings a sign with it, and the angle inside stays as it is."],
      steps=[r"Let $y = \cos(\log x + e^x)$ with $x > 0$.",
             r"By the chain rule, $\frac{dy}{dx} = -\sin(\log x + e^x)\cdot\frac{d}{dx}(\log x + e^x)$.",
             r"$\frac{d}{dx}(\log x + e^x) = \frac{1}{x} + e^x$.",
             r"So $\frac{dy}{dx} = -\left(\frac{1}{x} + e^x\right)\sin(\log x + e^x)$."],
      answer=r"$-\left(\frac{1}{x} + e^x\right)\sin(\log x + e^x)$, for $x > 0$",
      errors=[(r"$-\sin\left(\frac{1}{x} + e^x\right)$", r"Do not replace the angle by its derivative. The angle stays; its derivative multiplies."),
              (r"$\left(\frac{1}{x} + e^x\right)\sin(\log x + e^x)$", r"The derivative of cosine is minus sine.")],
      verify=["eq(diff(cos(log(x) + exp(x)), x), -(1/x + exp(x))*sin(log(x) + exp(x)))"]),
]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name="Growth Beyond Polynomials", sections=["5.4"],
        objective="Compare the growth of powers of a variable with the growth of an exponential.",
        summary="How the degree controls the growth of a power, and a function that eventually outgrows every power.",
        concepts=[
            concept(
                name="Steeper and Steeper Powers", role="hook", pages="125 to 126", videos=[V501], diagrams=[I_POWERS],
                refs=["Growth of powers and exponentials"], key_terms=["rate of growth", "degree"],
                blocks=[
                    ("hook", r"Money that doubles again and again, or a message that every receiver forwards to several others, soon runs far ahead of any square or cube. Is there a single function that eventually beats every power of $x$?"),
                    ("text", "So far you have studied polynomial, rational and trigonometric functions. This part of the chapter introduces a new pair of related functions, the exponential and the logarithmic functions. Many statements made here are motivational, and their precise proofs lie well beyond this chapter."),
                    ("explore", r"Sketch $y = f_1(x) = x$, $y = f_2(x) = x^2$, $y = f_3(x) = x^3$ and $y = f_4(x) = x^4$. For each one, find how much $y$ increases when $x$ goes from $1$ to $2$."),
                    ("text", r"The curves get steeper as the power of $x$ increases, and a steeper curve means faster growth. For a fixed increase in $x$ beyond $1$, the increase in $y = f_n(x) = x^n$ gets larger as $n$ goes from $1$ to $4$. It is reasonable to expect this for all positive integers $n$. The graph of $y = x^n$ leans more towards the $y$-axis as $n$ increases."),
                    ("predict", r"When $x$ increases from $1$ to $2$, how far do $x^{10}$ and $x^{15}$ climb? Check: $x^{10}$ rises from $1$ to $2^{10} = 1024$, while $x^{15}$ rises from $1$ to $2^{15} = 32768$."),
                    ("text", "So the growth of a polynomial function depends on its degree: the higher the degree, the greater the growth."),
                ],
            ),
            concept(
                name="A Function That Outgrows Every Power", role="explore", pages="126", videos=[V502], diagrams=[I_OUTGROW],
                refs=["Growth of powers and exponentials"],
                objective="Compare the growth of an exponential with that of a high power for large inputs.", bloom="Analyse",
                key_terms=["exponential growth"],
                blocks=[
                    ("text", r"The natural question is whether some function grows faster than every polynomial function. The answer is yes, and an example is $y = f(x) = 10^x$."),
                    ("explore", r"Put $10^x$ against $f_{100}(x) = x^{100}$. Work out both at $x = 2$ and at $x = 10$, using a calculator or powers of ten. Which is ahead?"),
                    ("predict", r"At $x = 10^3$, which is larger, $x^{100}$ or $10^x$? Write both as powers of $10$ before you decide. Check: $f_{100}(10^3) = (10^3)^{100} = 10^{300}$, while $f(10^3) = 10^{10^3} = 10^{1000}$. The exponential is far larger."),
                    ("text", r"At small inputs the power can be far ahead: at $x = 2$, $2^{100}$ is about $1.27 \times 10^{30}$, while $10^2$ is only $100$. What counts is the behaviour for large $x$."),
                    ("note", r"It can be proved that $10^x > x^{100}$ for all $x > 10^3$; the proof is not attempted here. In the same way, by choosing large values of $x$, one can see that $10^x$ grows faster than $x^n$ for any positive integer $n$."),
                ],
            ),
        ],
    ),
    topic(
        name="Exponential Functions", sections=["5.4"],
        objective="Describe exponential functions with base greater than 1, including the natural exponential function.",
        summary="The definition of an exponential function, five features of its graph and the natural base.",
        concepts=[
            concept(
                name="The Exponential Function", role="formalise", pages="126 to 127", videos=[V503], diagrams=[I_EXPFAM],
                refs=["Definition 3", "P: exponential features"],
                objective="State the definition of an exponential function with base greater than 1 and list the features of its graph.",
                bloom="Remember", key_terms=["exponential function", "base", "domain", "range"],
                blocks=[
                    ("explore", r"Make a table of $2^x$ and of $3^x$ for $x = -3, -2, -1, 0, 1, 2, 3$. By what factor is each value multiplied when $x$ increases by $1$? What does that tell you about the values far to the left?"),
                    ("definition", r"Definition. The exponential function with positive base $b > 1$ is the function $y = f(x) = b^x$."),
                    ("text", r"In plain words: the base is a fixed number bigger than $1$ and the variable sits in the exponent. The graph of $y = 10^x$ is one example. The cases $b = 2, 3, 4$ look alike."),
                    ("property", "Salient features of exponential functions:\n"
                                 r"(1) The domain is $\mathbb{R}$, the set of all real numbers." "\n"
                                 r"(2) The range is the set of all positive real numbers." "\n"
                                 r"(3) The point $(0, 1)$ is always on the graph. This restates $b^0 = 1$ for any real $b > 1$." "\n"
                                 "(4) The function is ever increasing: as we move from left to right the graph rises.\n"
                                 r"(5) For very large negative $x$ the value is very close to $0$. In the second quadrant the graph approaches the $x$-axis but never meets it."),
                    ("watch_for", r"$x^2$ and $2^x$ are different kinds of function. In $x^2$ the base varies; in $2^x$ the exponent varies. At $x = -3$ they give $9$ and $\frac{1}{8}$."),
                ],
            ),
            concept(
                name="The Natural Base", role="understand", pages="127", videos=[V504], diagrams=[I_E],
                refs=["D: natural exponential and e"],
                objective="Explain how the number $e$ arises from a series and name the natural exponential function.",
                bloom="Understand", key_terms=["common exponential function", "natural exponential function", "number $e$"],
                blocks=[
                    ("definition", r"The exponential function with base $10$, $y = 10^x$, is called the common exponential function."),
                    ("text", r"In the earlier study of infinite series it was observed that the sum of the series" "\n"
                             r"$1 + \frac{1}{1!} + \frac{1}{2!} + \ldots$" "\n"
                             r"is a number between $2$ and $3$. It is denoted by $e$."),
                    ("text", r"Adding the terms one by one gives $1, 2, 2.5$, then about $2.667, 2.708, 2.717$ and $2.718$. The sums rise and settle near $2.718$."),
                    ("definition", r"Using $e$ as the base gives an extremely important exponential function, $y = e^x$. It is called the natural exponential function."),
                    ("remark", r"Since $e > 1$, all five features of exponential functions hold for $y = e^x$."),
                    ("note", "Does the exponential function have an inverse with a useful meaning? That question leads to logarithms."),
                ],
            ),
        ],
    ),
    topic(
        name="Logarithms as Inverses", sections=["5.4"],
        objective="Define logarithms and describe the logarithmic function and its graph.",
        summary="The logarithm as an exponent, the logarithmic function, its features and its mirror relation with the exponential.",
        concepts=[
            concept(
                name="What a Logarithm Asks", role="formalise", pages="127", videos=[V505], diagrams=[I_LOGDEF],
                refs=["Definition 4"],
                objective="Convert between exponential statements and logarithmic statements.", bloom="Apply",
                key_terms=["logarithm", "base"],
                blocks=[
                    ("text", r"To what power must $2$ be raised to give $8$? The answer is $3$. A logarithm is the name for such an exponent."),
                    ("definition", r"Definition. Let $b > 1$ be a real number. We say that the logarithm of $a$ to base $b$ is $x$ if $b^x = a$. It is denoted by $\log_b a$. Thus $\log_b a = x$ if $b^x = a$."),
                    ("text", "Some explicit examples:\n"
                             r"$2^3 = 8$ is the same as $\log_2 8 = 3$." "\n"
                             r"$10^4 = 10000$ is the same as $\log_{10} 10000 = 4$." "\n"
                             r"$625 = 5^4 = 25^2$ says both $\log_5 625 = 4$ and $\log_{25} 625 = 2$."),
                    ("predict", r"Find $\log_3 81$ and $\log_2\frac{1}{16}$. Check: $\log_3 81 = 4$ because $3^4 = 81$, and $\log_2\frac{1}{16} = -4$ because $2^{-4} = \frac{1}{16}$."),
                    ("explore", "Open the tool Logarithm Ruler: Products Become Lengths. Place numbers at distances equal to their logarithms, join the lengths and find which number each chain reaches."),
                    ("watch_for", r"Since $b^x$ is always positive, only a positive number $a$ has a logarithm. The same number has different logarithms to different bases."),
                ],
            ),
            concept(
                name="The Logarithmic Function", role="understand", pages="127 to 128", videos=[V506], diagrams=[I_LOGGRAPH],
                refs=["D: logarithmic function", "Note: log means base e", "P: logarithm features"],
                objective="Describe the logarithmic function, its features and its relation to the graph of the exponential function.",
                bloom="Understand", key_terms=["logarithmic function", "common logarithm", "natural logarithm"],
                blocks=[
                    ("definition", r"Fix a base $b > 1$. Then the logarithm can be seen as a function from the positive real numbers to all real numbers. It is called the logarithmic function:" "\n"
                                   r"$\log_b : \mathbb{R}^+ \to \mathbb{R}$, $x \mapsto \log_b x = y$ if $b^y = x$"),
                    ("text", r"If $b = 10$ we speak of common logarithms. If $b = e$ we speak of natural logarithms, often written $\ln x$."),
                    ("note", r"In this chapter, $\log x$ denotes the logarithm to base $e$. So $\ln x$ is written simply as $\log x$."),
                    ("property", r"Important observations about the logarithm function with any base $b > 1$:" "\n"
                                 r"(1) Logarithms of non-positive numbers have no meaningful definition, so the domain is $\mathbb{R}^+$." "\n"
                                 r"(2) The range is the set of all real numbers." "\n"
                                 r"(3) The point $(1, 0)$ is always on the graph." "\n"
                                 "(4) The function is ever increasing: the graph rises from left to right.\n"
                                 r"(5) For $x$ very near $0$, $\log_b x$ can be made less than any given real number. In the fourth quadrant the graph approaches the $y$-axis but never meets it." "\n"
                                 r"(6) The graphs of $y = e^x$ and $y = \log x$ are mirror images of each other in the line $y = x$."),
                    ("text", r"The chapter observes the mirror image from the graphs. Here is an added reason: the point $(p, q)$ lies on $y = e^x$ exactly when $q = e^p$, that is when $p = \log q$, that is when $(q, p)$ lies on $y = \log x$. Swapping coordinates is reflection in $y = x$."),
                ],
            ),
        ],
    ),
    topic(
        name="Laws of Logarithms", sections=["5.4"],
        objective="Prove and apply the change of base rule and the laws for products, powers and quotients.",
        summary="The change of base rule and the laws for the logarithm of a product, a power and a quotient, with their proofs.",
        concepts=[
            concept(
                name="Changing the Base", role="derive", pages="128", videos=[V507], diagrams=[I_BASE],
                refs=["P: change of base", "Proof: change of base"],
                objective="Prove the change of base rule and use it to rewrite a logarithm.", bloom="Analyse",
                key_terms=["change of base"],
                blocks=[
                    ("text", r"Two properties of logarithm functions are proved next. The first connects logarithms to different bases. For example $\log_2 8 = 3$, $\log_2 4 = 2$ and $\log_4 8 = \frac{3}{2}$: the third number is the quotient of the first two, and this is no accident."),
                    ("formula", r"Change of base rule. For bases $a > 1$ and $b > 1$ and $p > 0$:" "\n"
                                r"$\log_a p = \frac{\log_b p}{\log_b a}$"),
                    ("proof", r"Let $\log_a p = \alpha$, $\log_b p = \beta$ and $\log_b a = \gamma$." "\n"
                              r"By the definition, $a^{\alpha} = p$, $b^{\beta} = p$ and $b^{\gamma} = a$." "\n"
                              r"Substituting the third equation into the first: $(b^{\gamma})^{\alpha} = b^{\gamma\alpha} = p$." "\n"
                              r"Using the second equation: $b^{\beta} = p = b^{\gamma\alpha}$." "\n"
                              r"Hence $\beta = \alpha\gamma$ (added reason: $b^x$ is ever increasing, so equal values come from equal exponents)." "\n"
                              r"So $\alpha = \frac{\beta}{\gamma}$ (added reason: $\gamma = \log_b a \ne 0$ because $a > 1$)." "\n"
                              r"Hence $\log_a p = \frac{\log_b p}{\log_b a}$."),
                    ("teaching_example", r"Partly worked. Find $\log_9 27$ using base $3$." "\n"
                                         r"Step 1: $\log_3 27 =$ ____." "\n"
                                         r"Step 2: $\log_3 9 =$ ____." "\n"
                                         r"Step 3: so $\log_9 27 =$ ____." "\n"
                                         r"Check: $3$; then $2$; then $\frac{3}{2}$."),
                    ("remark", r"With $b = e$ the rule reads $\log_a p = \frac{\log p}{\log a}$. So a logarithm to any base can be written with natural logarithms."),
                ],
            ),
            concept(
                name="Logarithms of Products, Powers and Quotients", role="derive", pages="128 to 129", videos=[V508], diagrams=[I_LAWS],
                refs=["P: log of product, power, quotient", "Proof: log of a product"], misconceptions=["MC9"],
                objective="Prove the laws for the logarithm of a product, a power and a quotient.", bloom="Analyse",
                key_terms=["product law", "power law", "quotient law"],
                blocks=[
                    ("formula", r"For a base $b > 1$ and $p, q > 0$:" "\n"
                                r"$\log_b pq = \log_b p + \log_b q$"),
                    ("proof", r"Let $\log_b pq = \alpha$. Then $b^{\alpha} = pq$." "\n"
                              r"Let $\log_b p = \beta$ and $\log_b q = \gamma$. Then $b^{\beta} = p$ and $b^{\gamma} = q$." "\n"
                              r"So $b^{\alpha} = pq = b^{\beta}b^{\gamma} = b^{\beta + \gamma}$, by the law of exponents." "\n"
                              r"Hence $\alpha = \beta + \gamma$, that is $\log_b pq = \log_b p + \log_b q$."),
                    ("text", r"An important case is $p = q$:" "\n"
                             r"$\log_b p^2 = \log_b p + \log_b p = 2\log_b p$"),
                    ("derivation", r"Power law: $\log_b p^n = n\log_b p$ for any positive integer $n$. The chapter leaves this proof to you; one is added here." "\n"
                                   r"Let $\log_b p = \beta$, so $p = b^{\beta}$." "\n"
                                   r"Then $p^n = (b^{\beta})^n = b^{n\beta}$, so $\log_b p^n = n\beta = n\log_b p$." "\n"
                                   r"The same law holds for every real number $n$, but that is not proved here."),
                    ("derivation", r"Quotient law: $\log_b\frac{x}{y} = \log_b x - \log_b y$ for $x, y > 0$. The chapter invites you to verify this; a proof is added here." "\n"
                                   r"Let $\log_b x = \beta$ and $\log_b y = \gamma$." "\n"
                                   r"Then $\frac{x}{y} = \frac{b^{\beta}}{b^{\gamma}} = b^{\beta - \gamma}$, so $\log_b\frac{x}{y} = \beta - \gamma = \log_b x - \log_b y$."),
                    ("teaching_example", r"Partly worked. For positive $x, y, z$ expand $\log_b\frac{x^3 y}{z^2}$." "\n"
                                         r"Step 1: quotient law: $\log_b(x^3 y) -$ ____." "\n"
                                         r"Step 2: product law: ____ $+ \log_b y - \log_b z^2$." "\n"
                                         r"Step 3: power law: ____." "\n"
                                         r"Check: $\log_b z^2$; then $\log_b x^3$; then $3\log_b x + \log_b y - 2\log_b z$."),
                    ("watch_for", r"There is no law for the logarithm of a sum: $\log(a + b)$ is not $\log a + \log b$ in general. Take $a = b = 1$: $\log 2 > 0$, but $\log 1 + \log 1 = 0$."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg25"], summary="Deciding where an identity linking the exponential and the logarithm is true."),
    topic(
        name="Derivatives of Exponentials and Logarithms", sections=["5.4"],
        objective="Differentiate functions built from the natural exponential and the natural logarithm.",
        summary="The derivatives of the natural exponential and logarithm, and their use inside the chain rule.",
        concepts=[
            concept(
                name="The Derivatives of the Natural Pair", role="formalise", pages="129", videos=[V509], diagrams=[I_SLOPES],
                refs=["Theorem 5"],
                objective=r"State the derivatives of $e^x$ and $\log x$.", bloom="Remember",
                key_terms=["derivative of the exponential", "derivative of the logarithm"],
                blocks=[
                    ("explore", r"Since $e^{x + h} - e^x = e^x(e^h - 1)$, the slope of $y = e^x$ depends on the quotient $\frac{e^h - 1}{h}$. With $e \approx 2.718282$, evaluate this quotient for $h = 0.1$, $0.01$ and $0.001$. What value does it seem to approach?"),
                    ("explore", r"Open the tool Where Slope Equals Height. Compare the slope and the height of $y = b^x$ at many points, then look for a base at which the two agree."),
                    ("text", "One of the striking properties of the natural exponential function in differential calculus is that it does not change during differentiation. The theorem below records this. Its proof is skipped in this chapter."),
                    ("theorem", "Theorem.\n"
                                r"(1) The derivative of $e^x$ with respect to $x$ is $e^x$; that is, $\frac{d}{dx}(e^x) = e^x$." "\n"
                                r"(2) The derivative of $\log x$ with respect to $x$ is $\frac{1}{x}$; that is, $\frac{d}{dx}(\log x) = \frac{1}{x}$, for $x > 0$."),
                    ("text", r"In plain words: at every point, the slope of $y = e^x$ equals its height. The slope of $y = \log x$ is large near $0$ and small for large $x$."),
                    ("remark", r"An added consistency check, not the skipped proof, assuming that $\log x$ is differentiable. If $y = \log x$ then $e^y = x$. Differentiating implicitly, $e^y\frac{dy}{dx} = 1$, so $\frac{dy}{dx} = \frac{1}{e^y} = \frac{1}{x}$. This agrees with part (2)."),
                    ("watch_for", r"$e^x$ is not a power of $x$. Writing $\frac{d}{dx}(e^x) = xe^{x - 1}$ uses the wrong rule."),
                ],
            ),
            concept(
                name="Chain Rule with Exponentials and Logarithms", role="apply", pages="129 to 130", videos=[V510], diagrams=[I_CHAIN],
                objective="Differentiate composite functions built from exponentials and logarithms, stating where the result holds.",
                bloom="Apply", key_terms=["chain rule", "domain of a logarithm"],
                blocks=[
                    ("formula", r"If $u$ is a differentiable function of $x$:" "\n"
                                r"$\frac{d}{dx}\left(e^{u}\right) = e^{u}\frac{du}{dx}$" "\n"
                                r"$\frac{d}{dx}\left(\log u\right) = \frac{1}{u}\frac{du}{dx}$, where $u > 0$"),
                    ("text", r"A logarithm to another base is first changed to base $e$: since $\log_b x = \frac{\log x}{\log b}$, we get $\frac{d}{dx}(\log_b x) = \frac{1}{x\log b}$ for $x > 0$."),
                    ("teaching_example", r"Partly worked. Differentiate $y = \log\left(1 + e^{2x}\right)$." "\n"
                                         r"Step 1: put $u =$ ____. It is positive for every real $x$." "\n"
                                         r"Step 2: $\frac{du}{dx} =$ ____." "\n"
                                         r"Step 3: $\frac{dy}{dx} = \frac{1}{u}\frac{du}{dx} =$ ____." "\n"
                                         r"Check: $1 + e^{2x}$; then $2e^{2x}$; then $\frac{2e^{2x}}{1 + e^{2x}}$."),
                    ("note", "Before differentiating a logarithm, find where its input is positive. The derivative formula applies only there."),
                    ("watch_for", r"$\frac{d}{dx}\left(e^{3x}\right) = 3e^{3x}$. The factor from the exponent is easy to forget."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg26"], summary="Differentiating four composite functions by the chain rule."),
    qtopic(group="Exercise 5.4", qids=["ex5.4.q1", "ex5.4.q2", "ex5.4.q3", "ex5.4.q4", "ex5.4.q5", "ex5.4.q6", "ex5.4.q7", "ex5.4.q8", "ex5.4.q9", "ex5.4.q10"],
           summary="Differentiating quotients, sums and compositions that involve exponentials and logarithms."),
    topic(
        name="Look Back: Exponentials and Logs", sections=["5.4"],
        objective="Summarise exponential and logarithmic functions and test yourself against a common mistake.",
        summary="Key ideas, a common mistake with a counter example, and a self check.",
        concepts=[
            concept(
                name="Key Ideas on Exponentials and Logarithms", role="reflect", pages="125 to 130", videos=[V511], diagrams=[I_LOOK],
                misconceptions=["MC9"], key_terms=["exponential function", "logarithmic function"],
                blocks=[
                    ("summary", r"$y = b^x$ with $b > 1$ has domain $\mathbb{R}$, positive values, passes through $(0, 1)$ and increases." "\n"
                                r"$\log_b a = x$ means $b^x = a$. The logarithmic function has domain $\mathbb{R}^+$ and range $\mathbb{R}$." "\n"
                                r"$\log x$ means the logarithm to base $e$." "\n"
                                r"$\log_a p = \frac{\log_b p}{\log_b a}$, $\log_b pq = \log_b p + \log_b q$, $\log_b\frac{p}{q} = \log_b p - \log_b q$, $\log_b p^n = n\log_b p$." "\n"
                                r"$\frac{d}{dx}(e^x) = e^x$ and $\frac{d}{dx}(\log x) = \frac{1}{x}$ for $x > 0$."),
                    ("watch_for", r"Mistake: $\log(a + b) = \log a + \log b$." "\n"
                                  r"Counter example: $\log(1 + 1) = \log 2 > 0$, but $\log 1 + \log 1 = 0$."),
                    ("checklist", "I can describe the graph and features of an exponential function.\n"
                                  "I can move between powers and logarithms and prove the laws of logarithms.\n"
                                  r"I can differentiate expressions with $e^x$ and $\log x$ using the chain rule." "\n"
                                  "I can say where a logarithm in my function is defined."),
                ],
            ),
        ],
    ),
]

# ------------------------------------------------------------------ diagram decisions
ALG = "LATEX_ARITHMETIC: differentiation is typeset as algebra; no figure is needed"
DECISIONS = {
    "eg25": ("none", "optional", "GRAPH_CHART: the graph is the ray y = x for positive x only, which shows the answer; the text is complete without it"),
    "eg26": ("none", "none", ALG),
    "ex5.4.q1": ("none", "none", ALG),
    "ex5.4.q2": ("none", "none", ALG),
    "ex5.4.q3": ("none", "none", ALG),
    "ex5.4.q4": ("none", "none", ALG),
    "ex5.4.q5": ("none", "none", ALG),
    "ex5.4.q6": ("none", "none", ALG),
    "ex5.4.q7": ("none", "none", ALG),
    "ex5.4.q8": ("none", "none", ALG),
    "ex5.4.q9": ("none", "none", ALG),
    "ex5.4.q10": ("none", "none", ALG),
}

MODULE = module(
    mid="M5", title="Exponential and Logarithmic Functions", short="Exponentials and Logs",
    sections="5.4", pages="125 to 130",
    summary="Why exponentials outgrow powers, exponential and logarithmic functions and their graphs, the laws of logarithms and the derivatives of the natural pair.",
    objectives=[
        "Describe exponential functions with base greater than 1 and the number e.",
        "Define the logarithm and the logarithmic function and describe its graph.",
        "Prove and apply the change of base rule and the laws of logarithms.",
        "Differentiate functions that involve the natural exponential and the natural logarithm.",
    ],
    success=[
        "I can explain why an exponential eventually outgrows every power.",
        "I can state the features of exponential and logarithmic graphs.",
        "I can prove the laws of logarithms from the laws of exponents.",
        "I can differentiate composite exponential and logarithmic functions and state their domains.",
    ],
    minutes=220,
    recall=[
        (r"Differentiate $\tan^{-1}(3x)$ with respect to $x$.", r"$\frac{3}{1 + 9x^2}$", "previous module"),
        (r"Find $\frac{dy}{dx}$ if $xy = 4$.", r"$-\frac{y}{x}$", "previous module"),
        (r"Simplify $2^5 \times 2^{-2}$ and write $\frac{1}{8}$ as a power of $2$.", r"$2^3 = 8$, and $2^{-3}$.", "Classes 8 and 9"),
    ],
    progression={
        "Hook": ("Is there a function that eventually beats every power of x?", "Card: Steeper and Steeper Powers; video C5-V501"),
        "Recall": ("Retrieval of two derivatives from the previous module and a law of exponents.", "Recall questions on the first card"),
        "Explore": ("Students compare increases of powers and test ten to the x against a very high power.", "Cards: Steeper and Steeper Powers; A Function That Outgrows Every Power"),
        "Understand": ("The number e and the logarithmic graph as a mirror of the exponential.", "Videos C5-V504, C5-V506"),
        "Formalise": ("Definitions of the exponential function and the logarithm; the theorem on derivatives.", "Cards: The Exponential Function; What a Logarithm Asks; The Derivatives of the Natural Pair"),
        "Derive and Prove": ("Change of base and the laws for products, powers and quotients.", "Videos C5-V507, C5-V508"),
        "Apply": ("Solved examples and the chain rule with exponentials and logarithms.", "Examples 25 and 26; video C5-V510"),
        "Practise": ("Quotients, compositions and sums involving exponentials and logarithms.", "Exercise 5.4 questions 1 to 10"),
        "Challenge": ("A deeply nested composition and a quotient whose stated domain contains a gap.", "Exercise 5.4 questions 4 and 9"),
        "Reflect": ("Summary and the mistake about the logarithm of a sum.", "Card: Key Ideas on Exponentials and Logarithms; video C5-V511"),
    },
    misconceptions=["MC9"],
    topics=TOPICS,
    questions=QUESTIONS,
    diagram_decisions=DECISIONS,
)
