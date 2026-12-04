# -*- coding: utf-8 -*-
"""M2: Increasing and Decreasing Functions (6.3, pages 152 to 159)."""
from dsl import module, topic, qtopic, concept, q, video, concept_image, diagram

SOLVED = "Solved examples and problem-solving methods"
RECAP = "Concept recap and misconception correction"
CONCEPT = "Concept explanation"
GRAPH = "Graphical or geometrical visualisation"
PROOF = "Mathematical derivations and proofs"
NONE = ["none: concept only"]

# ------------------------------------------------------------------ card videos
V201 = video(
    vid="C6-V201", title="Going Up or Coming Down?", concept="Why a table of values cannot settle where a function rises or falls",
    pages="152", objective="Explain why a few plotted points cannot show how a function behaves between them.",
    category=GRAPH,
    scenes=[
        ("0:00-0:50", "Here is a rule, g of x equals x cubed minus twelve x. We would like to know where its values climb and where they drop.",
         r"$g(x) = x^3 - 12x$ above a pair of empty axes."),
        ("0:50-1:40", "Take four inputs and work out the values. Minus three gives nine. Minus one gives eleven. One gives minus eleven. Three gives minus nine. Between minus three and minus one the value went up. Pause and decide whether the graph must have gone up all the way.",
         r"Table: $x = -3, -1, 1, 3$ with $g(x) = 9, 11, -11, -9$; the four dots appear on the axes."),
        ("1:40-2:30", "Now test the input in between, minus two. The value is sixteen, higher than both of its neighbours. So the graph climbed and then came down again, and the four dots hid it.",
         r"$g(-2) = 16$ appears as a new dot above the segment from $(-3, 9)$ to $(-1, 11)$; the curve is drawn through the five dots."),
        ("2:30-3:00", "However many points we list, there are always more between them. We need a tool that speaks about every point of an interval at once. The slope of the graph, given by the derivative, will be that tool.",
         "A magnifying circle moves along the curve between two dots while a short slope segment tilts up, lies flat and tilts down."),
    ],
    equations=[r"$g(x) = x^3 - 12x$", r"$g(-3) = 9$, $g(-2) = 16$, $g(-1) = 11$"],
    examples=NONE,
    pauses=[("1:35", r"The value rose from $g(-3) = 9$ to $g(-1) = 11$. Must $g$ be rising everywhere between $-3$ and $-1$?",
             "No. Two values say nothing about the points between them; an input in between has to be examined.")],
    takeaway="A table of values describes only the listed points; behaviour on an interval needs an argument about all its points.",
    minutes=3,
    post_check=[
        (r"For $g(x) = x^3 - 12x$, find $g(0)$.", r"$0$"),
        (r"For $g(x) = x^3 - 12x$, find $g(2)$ and say whether it is below or above $g(3) = -9$.", r"$g(2) = -16$, which is below $-9$."),
    ],
    summary="Tabulates four values of a cubic, shows that a fifth value in between breaks the apparent trend, and argues for a tool that covers every point of an interval.",
)

V202 = video(
    vid="C6-V202", title="Two Halves of the Square Function",
    concept="How the height of the graph of the square function changes on each side of the origin",
    pages="152", objective="Describe how the height of the graph of the square function changes as x moves from left to right on each side of the origin.",
    category=GRAPH,
    scenes=[
        ("0:00-0:40", "This is the graph of x squared, a parabola. Read it the way you read a line of writing, from left to right.",
         r"The parabola $y = x^2$ with a long arrow under the $x$ axis pointing to the right."),
        ("0:40-1:30", "Start left of the origin. The inputs are minus two, minus three halves, minus one, minus a half and zero. Pause, fill in the outputs and decide what the height does.",
         r"A two row table with $x = -2, -\frac{3}{2}, -1, -\frac{1}{2}, 0$ and an empty row for $x^2$."),
        ("1:30-2:10", "The outputs are four, nine quarters, one, a quarter and zero. A dot sliding along the left branch goes steadily downhill.",
         r"Outputs $4, \frac{9}{4}, 1, \frac{1}{4}, 0$ fill the row; a dot slides down the left branch."),
        ("2:10-2:50", "Now go right of the origin, with inputs zero, a half, one, three halves and two. Pause and predict the trend before the dot moves.",
         r"A second table with $x = 0, \frac{1}{2}, 1, \frac{3}{2}, 2$ and an empty row."),
        ("2:50-3:30", "The outputs are zero, a quarter, one, nine quarters and four. The height now climbs. So we say that the function is decreasing for x less than zero and increasing for x greater than zero. Five values only suggest this, so next we need a definition that covers every pair of points.",
         r"Outputs $0, \frac{1}{4}, 1, \frac{9}{4}, 4$ fill the row; the left branch is tagged decreasing and the right branch increasing."),
    ],
    equations=[r"$f(x) = x^2$, $x \in \mathbf{R}$", "Value tables to the left and to the right of the origin"],
    examples=NONE,
    pauses=[
        ("1:20", r"Fill in $x^2$ for $x = -2, -\frac{3}{2}, -1, -\frac{1}{2}, 0$. Does the height rise or fall from left to right?",
         r"$4, \frac{9}{4}, 1, \frac{1}{4}, 0$: the height falls."),
        ("2:40", r"What happens to the height as $x$ runs from $0$ to $2$?", r"It rises, from $0$ to $4$."),
    ],
    takeaway=r"Read a graph from left to right: $x^2$ is decreasing for $x < 0$ and increasing for $x > 0$.",
    minutes=3.5,
    post_check=[
        (r"For $f(x) = x^2$, which is larger, $f(-5)$ or $f(-4)$?", r"$f(-5) = 25$ is larger than $f(-4) = 16$."),
        (r"As $x$ moves from $3$ to $6$, does $x^2$ rise or fall?", r"It rises, from $9$ to $36$."),
    ],
    summary="Fills value tables for the square function on both sides of the origin and reads off that the height falls on the left and rises on the right.",
)

V203 = video(
    vid="C6-V203", title="Five Words for Behaviour on an Interval",
    concept="Increasing, decreasing, constant, strictly increasing and strictly decreasing on an interval",
    pages="152 to 153", objective="State the five definitions of behaviour on an interval and tell them apart.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "Take an interval I inside the domain, and any two inputs in it, x one smaller than x two. Everything depends on how the first output compares with the second.",
         r"A number line with the interval $I$ shaded and two movable points $x_1 < x_2$; bars for $f(x_1)$ and $f(x_2)$."),
        ("0:50-1:40", "If the value never drops, so that f of x one is at most f of x two for every such pair, the function is increasing on I. If the value never rises, it is decreasing on I.",
         r"increasing: $x_1 < x_2 \Rightarrow f(x_1) \le f(x_2)$; decreasing: $x_1 < x_2 \Rightarrow f(x_1) \ge f(x_2)$."),
        ("1:40-2:20", "Remove the equality and we get the strict forms. And if the value is the same number c at every point, the function is constant on I.",
         r"strictly increasing: $f(x_1) < f(x_2)$; strictly decreasing: $f(x_1) > f(x_2)$; constant: $f(x) = c$ for all $x \in I$."),
        ("2:20-3:10", "Here is a graph that rises, stays level for a while and then rises again. Pause and choose which of increasing and strictly increasing describes it.",
         "A graph that rises, runs flat and rises again, with two points marked on the flat part."),
        ("3:10-4:00", "Two points on the level part have equal outputs. That is allowed for increasing but not for strictly increasing. Remember the words for all. To prove a property, argue with a general pair. To destroy it, a single pair is enough.",
         r"The two equal outputs light up with $f(x_1) = f(x_2)$; the verdict reads increasing, not strictly increasing."),
    ],
    equations=[r"$x_1 < x_2 \Rightarrow f(x_1) \le f(x_2)$", r"$x_1 < x_2 \Rightarrow f(x_1) < f(x_2)$",
               "A graph with a level stretch between two rising stretches"],
    examples=NONE,
    pauses=[("2:55", "A graph rises, stays level for a while, then rises. Is it increasing? Is it strictly increasing?",
             "It is increasing but not strictly increasing, because two different inputs on the level part have the same output.")],
    takeaway=r"Compare $f(x_1)$ with $f(x_2)$ for every pair $x_1 < x_2$; the strict forms forbid equality.",
    minutes=4,
    post_check=[
        (r"$x_1 < x_2$ in $I$ and $f(x_1) = f(x_2) = 7$. Can $f$ be strictly increasing on $I$?", "No, strictly increasing forbids equal values."),
        (r"Is $f(x) = -4x$ strictly increasing or strictly decreasing on $\mathbf{R}$?", "Strictly decreasing."),
    ],
    summary="Builds the five definitions from a comparison of two outputs and uses a graph with a level stretch to separate increasing from strictly increasing.",
)

V204 = video(
    vid="C6-V204", title="Reading the Definitions from Graphs",
    concept="Graphs of strictly increasing, strictly decreasing and constant functions", pages="153",
    objective="Match a graph with the behaviour it shows and justify the choice from the definitions.",
    category=GRAPH,
    scenes=[
        ("0:00-1:00", "First picture. As we move right the curve keeps climbing and never levels off over any stretch. Any point further right is strictly higher. This is a strictly increasing function.",
         "A curve rising from left to right; two pairs of points compared with vertical bars."),
        ("1:00-1:50", "Second picture. The curve keeps dropping. Any point further right is strictly lower. This is strictly decreasing.",
         "A curve falling from left to right with the same comparison bars."),
        ("1:50-2:40", "Third picture, a horizontal segment. Every point has the same height. Pause and test it against increasing, decreasing and the two strict forms.",
         "A horizontal segment with filled end points, with four empty tick boxes beside it."),
        ("2:40-3:30", "Equal heights satisfy less than or equal and also greater than or equal, so the segment is increasing and decreasing at the same time. Neither strict inequality ever holds. It is constant, and it is neither strictly increasing nor strictly decreasing.",
         r"Ticks appear for increasing and decreasing, crosses for the strict forms; $f(x_1) = f(x_2) = c$."),
    ],
    equations=[r"$f(x) = c$ on a segment", "Three graphs: rising, falling and level"],
    examples=NONE,
    pauses=[("2:30", "For a horizontal segment, which of these hold: increasing, decreasing, strictly increasing, strictly decreasing?",
             "Increasing and decreasing both hold; neither strict form holds.")],
    takeaway="A constant function is increasing and decreasing in the wide sense, but neither strictly increasing nor strictly decreasing.",
    minutes=3.5,
    post_check=[
        (r"Is $f(x) = -x^3$ strictly increasing, strictly decreasing or constant on $\mathbf{R}$?", "Strictly decreasing."),
        (r"$f(x) = 9$ for all $x \in [0, 4]$. Is $f$ constant? Is it strictly decreasing?", "It is constant; it is not strictly decreasing."),
    ],
    summary="Compares a rising curve, a falling curve and a level segment with the five definitions, ending with the status of a constant function.",
)

V205 = video(
    vid="C6-V205", title="Behaviour at a Single Point",
    concept="A function increasing or decreasing at a point", pages="153",
    objective="Decide whether a function is increasing, decreasing or neither at a given point using open intervals around it.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "One point cannot rise or fall by itself. So we look at an open interval around it. The function is increasing at x nought if it is increasing on some open interval containing x nought. Decreasing at a point is defined the same way.",
         r"A point $x_0$ on an axis with a small open interval $I$ around it."),
        ("0:50-1:40", "Take p of x equals x minus six, all squared, and the point eight. The interval from seven to nine contains eight, and p only climbs there. So p is increasing at eight.",
         r"$p(x) = (x - 6)^2$ with the interval $(7, 9)$ highlighted on its right branch."),
        ("1:40-2:20", "At four, use the interval from three to five. There p only falls, so p is decreasing at four. Now look at the point six. Pause and decide whether any open interval around six works.",
         r"The interval $(3, 5)$ highlighted on the left branch; then the marker moves to $x = 6$."),
        ("2:20-3:00", "Every open interval around six, however small, holds points on both sides. On the left side p falls, on the right side p rises. So at six p is neither increasing nor decreasing.",
         "Shrinking intervals around 6, each showing a falling half and a rising half."),
    ],
    equations=[r"$p(x) = (x - 6)^2$", "Open intervals around 4, 6 and 8"],
    examples=NONE,
    pauses=[("2:15", r"Is there an open interval around $x = 6$ on which $p(x) = (x - 6)^2$ only rises or only falls?",
             "No. Every such interval contains a falling part on the left and a rising part on the right.")],
    takeaway="Behaviour at a point means behaviour on some open interval containing that point.",
    minutes=3,
    post_check=[
        (r"For $p(x) = (x - 6)^2$, is $p$ increasing or decreasing at $x = 10$?", "Increasing."),
        (r"For $p(x) = (x - 6)^2$, is $p$ increasing or decreasing at $x = 1$?", "Decreasing."),
    ],
    summary="Defines increasing and decreasing at a point through open intervals and tests three points of a shifted square function.",
)

V206 = video(
    vid="C6-V206", title="Slopes that Point the Way",
    concept="The link between the sign of the slope and the rise or fall of a graph", pages="153",
    objective="Relate the sign of the derivative at points of a curve to whether the curve is rising or falling there.",
    category=GRAPH,
    scenes=[
        ("0:00-0:50", "Here is q of x equals x squared minus six x. Its derivative is two x minus six. At any point we can draw a short segment with exactly that slope.",
         r"$q(x) = x^2 - 6x$ and $q'(x) = 2x - 6$ beside the parabola."),
        ("0:50-1:40", "At one the slope is minus four, and at two it is minus two. Both segments lean downward, and the curve is coming down there.",
         r"Short segments at $x = 1$ and $x = 2$ with $q'(1) = -4$, $q'(2) = -2$."),
        ("1:40-2:30", "Pause. Work out the slopes at four and five and say what the curve is doing there.",
         r"Empty slope boxes at $x = 4$ and $x = 5$."),
        ("2:30-3:30", "The slopes are two and four. The segments lean upward and the curve climbs. At three the slope is zero, just where the fall turns into a rise. The pattern suggests that the sign of the derivative tells us the direction. Next we state this exactly, with its conditions.",
         r"Segments at $x = 3, 4, 5$ with $q'(3) = 0$, $q'(4) = 2$, $q'(5) = 4$; the left part tagged negative slope and the right part positive slope."),
    ],
    equations=[r"$q(x) = x^2 - 6x$", r"$q'(x) = 2x - 6$"],
    examples=NONE,
    pauses=[("2:00", r"Find $q'(4)$ and $q'(5)$. Is the curve rising or falling there?", r"$q'(4) = 2$ and $q'(5) = 4$; the curve is rising.")],
    takeaway="Where the derivative is negative the graph falls, and where it is positive the graph rises.",
    minutes=3.5,
    post_check=[
        (r"For $q(x) = x^2 - 6x$, what is the slope at $x = 7$?", r"$8$"),
        (r"For $q(x) = x^2 - 6x$, do you expect the graph to be rising or falling at $x = 0$?", r"Falling, since $q'(0) = -6 < 0$."),
    ],
    summary="Draws short slope segments on a parabola and matches negative slopes with falling parts and positive slopes with rising parts.",
)

V207 = video(
    vid="C6-V207", title="The Derivative Test for Rise and Fall",
    concept="Theorem on increasing, decreasing and constant functions from the sign of the derivative", pages="153",
    objective="State the derivative test with its conditions and apply it on a closed interval.",
    category=CONCEPT,
    scenes=[
        ("0:00-1:00", "Let f be continuous on the closed interval from a to b and differentiable inside it. If the derivative is greater than or equal to zero at every inside point, f is increasing on the whole closed interval.",
         r"$f$ continuous on $[a, b]$, differentiable on $(a, b)$; $f'(x) \ge 0$ on $(a, b)$ gives $f$ increasing in $[a, b]$."),
        ("1:00-1:50", "If the derivative is less than or equal to zero at every inside point, f is decreasing. If it is zero at every inside point, f is constant.",
         r"$f'(x) \le 0$ gives decreasing; $f'(x) = 0$ gives constant."),
        ("1:50-2:40", "Try it on u of x equals x squared minus ten x, on the interval from five to eight. Pause, differentiate and read off the behaviour.",
         r"$u(x) = x^2 - 10x$ on $[5, 8]$."),
        ("2:40-3:20", "The derivative is two x minus ten, which is positive inside the interval. The function is a polynomial, so it is continuous at the ends. Therefore u is increasing on the closed interval from five to eight.",
         r"$u'(x) = 2x - 10 > 0$ on $(5, 8)$, so $u$ is increasing in $[5, 8]$."),
        ("3:20-4:00", "Do not forget continuity. Take k of x equal to x below one, but zero at one. Inside the interval its derivative is one, yet the value drops at the end. The jump breaks the condition.",
         r"Graph of $k(x) = x$ for $0 \le x < 1$ with $k(1) = 0$: open circle at $(1, 1)$, filled dot at $(1, 0)$."),
    ],
    equations=[r"$f'(x) \ge 0$, $f'(x) \le 0$, $f'(x) = 0$ on $(a, b)$", r"$u'(x) = 2x - 10$"],
    examples=NONE,
    pauses=[("2:30", r"What does the sign of $u'(x)$ on $(5, 8)$ tell you about $u(x) = x^2 - 10x$ on $[5, 8]$?",
             r"$u'(x) = 2x - 10 > 0$ there and $u$ is continuous, so $u$ is increasing in $[5, 8]$.")],
    takeaway=r"Continuity on $[a, b]$ together with the sign of $f'$ on $(a, b)$ decides increasing, decreasing or constant on $[a, b]$.",
    minutes=4,
    post_check=[
        (r"$f$ is continuous on $[1, 4]$ and $f'(x) = 0$ on $(1, 4)$. If $f(1) = 5$, find $f(3)$.", r"$5$"),
        (r"$g'(x) = -2x$. Is $g$ increasing or decreasing on $[1, 6]$?", r"Decreasing, since $g'(x) < 0$ on $(1, 6)$."),
    ],
    summary="States the three parts of the derivative test with their conditions, applies it on a closed interval and shows why continuity cannot be dropped.",
)

V208 = video(
    vid="C6-V208", title="Why the Derivative Test Works",
    concept="Proof of the derivative test using the Mean Value Theorem as a result used without proof", pages="153 to 154",
    objective="Prove the three parts of the derivative test from the Mean Value Theorem.",
    category=PROOF,
    scenes=[
        ("0:00-1:00", "We use one result without proving it, the Mean Value Theorem. If f is continuous on a closed interval and differentiable inside it, some inside point c has a tangent parallel to the chord joining the ends.",
         r"A curve from $x_1$ to $x_2$ with its chord and a parallel tangent at $c$; $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$."),
        ("1:00-2:00", "To prove part a, pick any x one less than x two in the closed interval. Apply the theorem between them. Pause and say which factor on the right gets its sign from the hypothesis and which from our choice.",
         r"$x_1, x_2 \in [a, b]$, $x_1 < x_2$; $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$ with $x_1 < c < x_2$."),
        ("2:00-3:00", "The derivative at c is at least zero by hypothesis. The difference x two minus x one is positive by choice. So f of x two is at least f of x one, for every such pair. The function is increasing. If the derivative is strictly positive, the same line gives a strict inequality.",
         r"$f'(c) \ge 0$ and $x_2 - x_1 > 0$ give $f(x_2) \ge f(x_1)$; with $f'(c) > 0$ this becomes $f(x_2) > f(x_1)$."),
        ("3:00-3:40", "Part b is the same line with the derivative at most zero. For part c, pause and finish it yourself.",
         r"$f'(c) \le 0$ gives $f(x_2) \le f(x_1)$. Then: $f'(x) = 0$ on $(a, b)$ ..."),
        ("3:40-4:30", "If the derivative is zero everywhere inside, the right side is zero, so the two values are equal. Any two values agree, so f is constant on the interval.",
         r"$f(x_2) - f(x_1) = 0 \cdot (x_2 - x_1) = 0$, so $f(x_2) = f(x_1)$."),
    ],
    equations=[r"$f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$, $x_1 < c < x_2$", "A chord and a parallel tangent"],
    examples=NONE,
    pauses=[
        ("1:50", r"In $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$, which sign comes from the hypothesis and which from the choice of points?",
         r"$f'(c) \ge 0$ comes from the hypothesis; $x_2 - x_1 > 0$ comes from choosing $x_1 < x_2$."),
        ("3:30", r"Prove that $f'(x) = 0$ on $(a, b)$ makes $f$ constant on $[a, b]$.",
         r"For any $x_1 < x_2$, $f(x_2) - f(x_1) = 0$, so all values are equal."),
    ],
    takeaway=r"The Mean Value Theorem turns the sign of $f'$ at an in-between point into the sign of $f(x_2) - f(x_1)$.",
    minutes=4.5,
    post_check=[
        (r"In $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$ suppose $x_2 - x_1 = 4$ and $f'(c) = -3$. Find $f(x_2) - f(x_1)$.", r"$-12$"),
        (r"For $f(x) = x^2 + x$ on $[0, 4]$, find the point $c$ with $f(4) - f(0) = 4f'(c)$.", r"$c = 2$"),
    ],
    summary="States the Mean Value Theorem as a result used without proof and derives from it all three parts of the derivative test.",
)

V209 = video(
    vid="C6-V209", title="A Wider Form of the Test",
    concept="The generalised test and a derivative that vanishes at a single point", pages="154",
    objective="Use the generalised test and explain why an isolated zero of the derivative does not spoil strict increase.",
    category=CONCEPT,
    scenes=[
        ("0:00-1:00", "There is a wider form of the test. If the derivative is positive at every point of an interval apart from its end points, and f is continuous on the whole interval, then f is increasing there. With a negative derivative it is decreasing. The interval may be a half line.",
         r"$f'(x) > 0$ inside the interval and $f$ continuous on it gives $f$ increasing; $f'(x) < 0$ gives decreasing."),
        ("1:00-2:00", "Now take x to the fifth. Its derivative is five x to the fourth, which is positive except at zero, where it vanishes. On the half line up to zero the wider form gives strictly increasing, and the same holds on the half line from zero.",
         r"$f(x) = x^5$, $f'(x) = 5x^4$; the intervals $(-\infty, 0]$ and $[0, \infty)$ shaded in two colours."),
        ("2:00-2:50", "What if x one is on the left of zero and x two on the right? Pause and join the two halves.",
         r"Points $x_1 < 0 < x_2$ on the curve $y = x^5$."),
        ("2:50-4:00", "f of x one is less than f of zero, and f of zero is less than f of x two. So f of x one is less than f of x two. The function is strictly increasing on the whole line, even though its derivative is zero at one point. A zero slope at a single point does not stop the climb.",
         r"$f(x_1) < f(0) < f(x_2)$; verdict: strictly increasing on $\mathbf{R}$ with $f'(0) = 0$."),
    ],
    equations=[r"$f(x) = x^5$, $f'(x) = 5x^4 \ge 0$", r"$f(x_1) < f(0) < f(x_2)$"],
    examples=NONE,
    pauses=[("2:40", r"For $x_1 < 0 < x_2$, how can you show $x_1^5 < x_2^5$ using the two half lines?",
             r"$f(x_1) < f(0)$ on $(-\infty, 0]$ and $f(0) < f(x_2)$ on $[0, \infty)$, so $f(x_1) < f(x_2)$.")],
    takeaway=r"$f' > 0$ except at isolated points, with $f$ continuous, still gives a strictly increasing function.",
    minutes=4,
    post_check=[
        (r"$f'(x) = 3(x - 5)^2$ for all real $x$. Is $f$ strictly increasing on $\mathbf{R}$?", r"Yes: $f' > 0$ except at the single point $5$ and $f$ is continuous."),
        (r"$f$ is continuous on $[2, 7]$ and $f'(x) < 0$ on $(2, 7)$. Compare $f(2)$ and $f(7)$.", r"$f(2) > f(7)$."),
    ],
    summary="States the generalised test and uses the fifth power function to show that one zero of the derivative does not prevent strict increase.",
)

V210 = video(
    vid="C6-V210", title="Testing a Cubic on the Whole Line",
    concept="Showing that a cubic is increasing everywhere by completing the square in its derivative", pages="154",
    objective="Prove that a cubic polynomial is increasing on the real line by showing that its derivative is always positive.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:40", "We want to show that g of x equals x cubed plus six x squared plus fifteen x minus two is increasing on the whole line.",
         r"$g(x) = x^3 + 6x^2 + 15x - 2$."),
        ("0:40-1:20", "Differentiate. We get three x squared plus twelve x plus fifteen. Looking for zeros leads to no real roots, but we want a form whose sign is obvious.",
         r"$g'(x) = 3x^2 + 12x + 15$."),
        ("1:20-2:20", "Pause and write this as three times a perfect square, plus a number.",
         r"$g'(x) = 3(x + \square)^2 + \square$."),
        ("2:20-3:30", "It is three times x plus two squared, plus three. A square is never negative, so the whole expression is at least three. The derivative is positive at every real number, so g is increasing on the whole line.",
         r"$g'(x) = 3(x + 2)^2 + 3 \ge 3 > 0$, so $g$ is increasing on $\mathbf{R}$."),
    ],
    equations=[r"$g'(x) = 3x^2 + 12x + 15 = 3(x + 2)^2 + 3$"],
    examples=NONE,
    pauses=[("1:55", r"Write $3x^2 + 12x + 15$ as $3(x + p)^2 + r$.", r"$3(x + 2)^2 + 3$")],
    takeaway="When a quadratic derivative has no real zero, completing the square shows its sign at a glance.",
    minutes=3.5,
    post_check=[
        (r"Write $3x^2 - 12x + 14$ as a multiple of a square plus a number.", r"$3(x - 2)^2 + 2$"),
        (r"Is $f(x) = -x^3 - 2x$ increasing or decreasing on $\mathbf{R}$?", r"Decreasing, since $f'(x) = -3x^2 - 2 < 0$."),
    ],
    summary="Differentiates a cubic, completes the square in the derivative and concludes that the cubic is increasing everywhere.",
)

V211 = video(
    vid="C6-V211", title="The Sign Table Method",
    concept="Finding intervals of increase and decrease from the zeros and signs of the derivative", pages="155 to 156",
    objective="Divide the real line at the zeros of the derivative and decide the behaviour on each piece.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "To find where a function rises and falls, find where its derivative can change sign. Our example is w of x equals two x cubed minus nine x squared minus twenty four x plus five.",
         r"$w(x) = 2x^3 - 9x^2 - 24x + 5$ above a bare number line."),
        ("0:50-1:50", "Differentiate. Pause, factorise the derivative completely and find its zeros.",
         r"$w'(x) = 6x^2 - 18x - 24$."),
        ("1:50-2:50", "It is six times x minus four times x plus one. The zeros are minus one and four. They cut the line into three disjoint open intervals. On each one the sign of the derivative cannot change.",
         r"$w'(x) = 6(x - 4)(x + 1)$; the number line marked at $-1$ and $4$."),
        ("2:50-3:50", "Test one point in each piece. At minus two the derivative is positive. At zero it is negative. Pause and decide the sign beyond four.",
         r"$w'(-2) = 36 > 0$, $w'(0) = -24 < 0$, third box empty."),
        ("3:50-5:00", "At five the derivative is thirty six, positive. So w is increasing up to minus one, decreasing from minus one to four, and increasing beyond four. On the whole line it is neither. Report the intervals one by one.",
         r"$w'(5) = 36 > 0$; sign table: $+$, $-$, $+$ with rising, falling and rising arrows."),
    ],
    equations=[r"$w'(x) = 6(x - 4)(x + 1)$", "A number line divided at minus one and four"],
    examples=NONE,
    pauses=[
        ("1:35", r"Factorise $6x^2 - 18x - 24$ and find where it is zero.", r"$6(x - 4)(x + 1)$, zero at $x = -1$ and $x = 4$."),
        ("3:40", r"What is the sign of $w'(x) = 6(x - 4)(x + 1)$ for $x > 4$?", "Positive."),
    ],
    takeaway="Zeros of the derivative split the line into pieces; one test value in each piece fixes the sign there.",
    minutes=5,
    post_check=[
        (r"The zeros of a polynomial $f'$ are $-3$ and $2$. Into how many disjoint open intervals do they split $\mathbf{R}$?", r"$3$"),
        (r"If $f'(x) = (x - 2)(x - 7)$, what is the sign of $f'$ on $(2, 7)$?", "Negative."),
        (r"If $f'(x) = 5 - x$, on which interval is $f$ increasing?", r"$(-\infty, 5)$"),
    ],
    summary="Factorises the derivative of a cubic, divides the number line at its zeros, tests each piece and lists the intervals of increase and decrease.",
)

V212 = video(
    vid="C6-V212", title="Intervals for a Trigonometric Function",
    concept="Sign of the derivative of a trigonometric function on a closed interval and closing the end points", pages="156 to 158",
    objective="Find the intervals of increase and decrease of a trigonometric function on a closed interval, including end points where this is justified.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "Let v of x be root three sine x plus cos x, with x from zero to two pi. We want to know where it rises and where it falls.",
         r"$v(x) = \sqrt{3}\sin x + \cos x$, $x \in [0, 2\pi]$."),
        ("0:50-1:50", "The derivative is root three cos x minus sine x. Pause and solve derivative equal to zero inside the given interval.",
         r"$v'(x) = \sqrt{3}\cos x - \sin x$."),
        ("1:50-2:50", "Setting it to zero gives tan x equal to root three. In our interval that is x equal to pi by three and four pi by three. These two points cut the interval into three pieces.",
         r"$\tan x = \sqrt{3}$, $x = \frac{\pi}{3}, \frac{4\pi}{3}$; number line from $0$ to $2\pi$."),
        ("2:50-3:50", "At zero the derivative is root three, positive. At two pi it is again root three. Pause and find the sign on the middle piece by testing x equal to pi.",
         r"$v'(0) = \sqrt{3}$, $v'(2\pi) = \sqrt{3}$; middle box empty."),
        ("3:50-5:00", "At pi it is minus root three, negative. So v increases on the first and last pieces and decreases in the middle. Since v is continuous, the derivative test lets us include the dividing points and the ends, giving closed intervals.",
         r"Increasing on $\left[0, \frac{\pi}{3}\right]$ and $\left[\frac{4\pi}{3}, 2\pi\right]$; decreasing on $\left[\frac{\pi}{3}, \frac{4\pi}{3}\right]$."),
    ],
    equations=[r"$v'(x) = \sqrt{3}\cos x - \sin x$", r"$\tan x = \sqrt{3}$"],
    examples=NONE,
    pauses=[
        ("1:40", r"Solve $\sqrt{3}\cos x - \sin x = 0$ for $x \in [0, 2\pi]$.", r"$x = \frac{\pi}{3}$ and $x = \frac{4\pi}{3}$."),
        ("3:40", r"Find $v'(\pi)$ for $v'(x) = \sqrt{3}\cos x - \sin x$.", r"$-\sqrt{3}$, so $v$ is decreasing on the middle piece."),
    ],
    takeaway="Solve inside the given interval only, fix the sign on each piece, then use continuity to include the dividing points.",
    minutes=5,
    post_check=[
        (r"Find the zeros of $f'(x) = \cos x - \frac{1}{2}$ in $[0, 2\pi]$.", r"$\frac{\pi}{3}$ and $\frac{5\pi}{3}$"),
        (r"$f$ is continuous on $[0, 3]$ and $f'(x) > 0$ on $(0, 3)$. May we say that $f$ is increasing on $[0, 3]$?", "Yes, by continuity at the ends and the derivative test."),
    ],
    summary="Finds where a sum of sine and cosine rises and falls on a full period and uses continuity to give closed intervals.",
)

V213 = video(
    vid="C6-V213", title="Deciding the Sign of a Harder Derivative",
    concept="Reading the sign of a derivative that involves a logarithm and a fraction", pages="156 to 158",
    objective="Simplify a derivative into a form whose sign is evident and draw the conclusion about the function.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "Show that s of x equals x minus log of one plus x squared is increasing on the whole line. First check the domain. One plus x squared is always positive, so the logarithm is always defined.",
         r"$s(x) = x - \log(1 + x^2)$, domain $\mathbf{R}$."),
        ("0:50-1:50", "Differentiate. The derivative is one minus two x over one plus x squared. As written, its sign is not clear. Pause and make it a single fraction.",
         r"$s'(x) = 1 - \frac{2x}{1 + x^2}$."),
        ("1:50-3:00", "The numerator is x squared minus two x plus one, which is x minus one squared. The denominator is positive. So the derivative is never negative.",
         r"$s'(x) = \frac{(x - 1)^2}{1 + x^2} \ge 0$."),
        ("3:00-4:00", "It is zero only at x equal to one, a single point, and s is continuous. So s is increasing on the whole line, in fact strictly. The recipe is domain, one fraction, factors, and signs of the factors.",
         "A four step list: domain, single fraction, factorise, sign of each factor."),
    ],
    equations=[r"$s'(x) = 1 - \frac{2x}{1 + x^2} = \frac{(x - 1)^2}{1 + x^2}$"],
    examples=NONE,
    pauses=[("1:40", r"Write $1 - \frac{2x}{1 + x^2}$ as a single fraction and decide its sign.",
             r"$\frac{(x - 1)^2}{1 + x^2}$, which is never negative.")],
    takeaway="Rewrite the derivative as products and quotients of factors whose signs you know.",
    minutes=4,
    post_check=[
        (r"What is the derivative of $\log|x - 3|$ for $x \ne 3$?", r"$\frac{1}{x - 3}$"),
        (r"What is the sign of $\frac{x^2 + 1}{(x + 4)^2}$ for $x \ne -4$?", "Positive."),
        (r"Differentiate $\log(5 + x^4)$.", r"$\frac{4x^3}{5 + x^4}$"),
    ],
    summary="Shows that a function containing a logarithm is increasing by turning its derivative into a square over a positive quantity.",
)

V214 = video(
    vid="C6-V214", title="When a Function Goes Neither Way",
    concept="Disproving that a function is strictly increasing or strictly decreasing on an interval", pages="154 to 155",
    objective="Show that a function is neither strictly increasing nor strictly decreasing on an interval.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "Take m of x equals x squared minus six x plus two, on the open interval from one to six. We claim that it is neither strictly increasing nor strictly decreasing there.",
         r"$m(x) = x^2 - 6x + 2$ on $(1, 6)$."),
        ("0:50-1:50", "The derivative is two x minus six. Pause and find a part of the interval where m falls and a part where it rises.",
         r"$m'(x) = 2x - 6$."),
        ("1:50-2:40", "The derivative is negative from one to three and positive from three to six. So m is strictly decreasing on the first part and strictly increasing on the second.",
         "The number line from 1 to 6 split at 3, with a falling arrow and a rising arrow."),
        ("2:40-3:30", "Three values make it plain. At two m is minus six, at three it is minus seven, and at five it is minus three. It first goes down and then up, so no single word fits the whole interval.",
         r"$m(2) = -6$, $m(3) = -7$, $m(5) = -3$."),
    ],
    equations=[r"$m'(x) = 2x - 6$", r"$m(2) > m(3) < m(5)$"],
    examples=NONE,
    pauses=[("1:40", r"Where in $(1, 6)$ is $m'(x) = 2x - 6$ negative, and where positive?",
             r"Negative on $(1, 3)$ and positive on $(3, 6)$.")],
    takeaway="A change of sign of the derivative inside an interval rules out both strict increase and strict decrease there.",
    minutes=3.5,
    post_check=[
        (r"For $f(x) = x^2 - 14x$, at which point of $(5, 9)$ does $f'$ change sign?", r"$x = 7$"),
        (r"A function has $f(1) = 4$, $f(2) = 9$ and $f(3) = 6$. Can it be increasing on $[1, 3]$ or decreasing on $[1, 3]$?", "Neither: it rises from 1 to 2 and falls from 2 to 3."),
    ],
    summary="Uses a change of sign of the derivative, and then three values, to show that a quadratic goes neither way on an interval.",
)

V215 = video(
    vid="C6-V215", title="Finding a Constant and Testing Options",
    concept="Choosing a constant that makes a function increase on a given interval", pages="155 to 158",
    objective="Find all values of a constant for which a function is increasing on a given interval.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "For which constants k is g of x equals x squared plus k x minus one increasing on the interval from three to five?",
         r"$g(x) = x^2 + kx - 1$ on $[3, 5]$."),
        ("0:50-1:50", "The derivative is two x plus k. We need it to be at least zero at every inside point. Pause and decide where on the interval the derivative is smallest.",
         r"$g'(x) = 2x + k \ge 0$ for all $x \in (3, 5)$."),
        ("1:50-2:50", "Two x plus k grows with x, so it is smallest at the left end, where it is six plus k. Pause and write the condition on k.",
         r"Inside the interval $2x + k > 6 + k$."),
        ("2:50-4:00", "We need six plus k to be at least zero, so k is at least minus six. At k equal to minus six the derivative is still positive inside the interval, so the end value is allowed.",
         r"$k \ge -6$; for $k = -6$, $g'(x) = 2x - 6 > 0$ on $(3, 5)$."),
    ],
    equations=[r"$g'(x) = 2x + k$", r"$6 + k \ge 0$"],
    examples=NONE,
    pauses=[
        ("1:40", r"At which end of $[3, 5]$ is $2x + k$ smallest?", r"At the left end $x = 3$."),
        ("2:40", r"What condition on $k$ keeps $2x + k$ from being negative anywhere in $(3, 5)$?", r"$6 + k \ge 0$, that is, $k \ge -6$."),
    ],
    takeaway="Make the smallest value of the derivative on the interval non negative, and test the boundary value of the constant separately.",
    minutes=4,
    post_check=[
        (r"For which $k$ is $f(x) = x^2 + kx$ increasing on $[4, 7]$?", r"$k \ge -8$"),
        (r"Is $f(x) = x^3 + x$ increasing or decreasing on $(0, 2)$?", "Increasing."),
    ],
    summary="Finds every value of a constant that makes a quadratic increase on an interval, including the check of the boundary value.",
)

V216 = video(
    vid="C6-V216", title="Look Back: Rise and Fall", concept="Recap of increasing and decreasing functions and two common mistakes",
    pages="152 to 159", objective="Summarise the derivative test and correct two common misconceptions.",
    category=RECAP,
    scenes=[
        ("0:00-0:50", "We compared two outputs to define increasing and decreasing. The derivative test then replaced all those comparisons by the sign of one function.",
         r"$x_1 < x_2$ comparisons on the left; sign of $f'$ on the right."),
        ("0:50-1:50", "Mistake one. If the derivative is zero somewhere, the function cannot be strictly increasing around that point. Pause and think of x to the fifth.",
         r"Claim: $f'(0) = 0$ stops strict increase."),
        ("1:50-2:30", "x to the fifth has zero derivative at zero, yet larger inputs always give larger outputs. The claim is false.",
         r"$f(x) = x^5$, $f'(0) = 0$, strictly increasing on $\mathbf{R}$."),
        ("2:30-3:20", "Mistake two. A positive derivative at one point shows that the function increases on the whole interval. Take j of x equals x squared minus ten x on the interval from zero to eight, where the derivative at six is positive. Pause and test the claim.",
         r"$j(x) = x^2 - 10x$ on $(0, 8)$, $j'(6) = 2 > 0$."),
        ("3:20-4:00", "On the part from zero to five the derivative is negative, so j falls there. One point tells nothing about the rest of the interval. Always examine the whole of it.",
         r"$j'(x) = 2x - 10 < 0$ on $(0, 5)$."),
    ],
    equations=[r"$f(x) = x^5$", r"$j'(x) = 2x - 10$"],
    examples=NONE,
    pauses=[
        ("1:40", r"Is $f(x) = x^5$ strictly increasing on $\mathbf{R}$ even though $f'(0) = 0$?", "Yes."),
        ("3:10", r"$j(x) = x^2 - 10x$ has $j'(6) > 0$. Is $j$ increasing on all of $(0, 8)$?", r"No, it is decreasing on $(0, 5)$."),
    ],
    takeaway="Judge an interval by the sign of the derivative at all its inside points; isolated zeros are harmless.",
    minutes=4,
    post_check=[
        (r"Is $f(x) = (x + 3)^3$ strictly increasing on $\mathbf{R}$, although $f'(-3) = 0$?", "Yes."),
        (r"For $f(x) = x^2 - 2x$, give one point of $(0, 3)$ at which $f' < 0$.", r"Any $x$ in $(0, 1)$, for example $x = \frac{1}{2}$."),
    ],
    summary="Reviews the definitions and the derivative test, then corrects the beliefs that a zero derivative stops strict increase and that one positive value settles a whole interval.",
)

# ------------------------------------------------------------------ concept images
I_HOOK = concept_image(
    title="Four dots do not tell the whole story",
    description=r"Axes with four dots of the cubic $g(x) = x^3 - 12x$ at $(-3, 9)$, $(-1, 11)$, $(1, -11)$ and $(3, -9)$ and question marks in the gaps between neighbouring dots. No curve is drawn.",
    spec="White background, 16:9. Draw x and y axes. The x axis runs from −4 to 4 and the y axis from −20 to 20 (the two scales differ). Mark the origin 'O' and name the axes 'x' and 'y'. Plot four solid blue (#0072B2) dots at (−3, 9), (−1, 11), (1, −11) and (3, −9), each labelled with its coordinates just beside it. In each of the three horizontal gaps between neighbouring dots place a large pink (#CC79A7) '?'. Draw no curve and no joining segments.",
    labels=["x", "y", "O", "(−3, 9)", "(−1, 11)", "(1, −11)", "(3, −9)", "?"],
    context=r"$g(x) = x^3 - 12x$: $g(-3) = -27 + 36 = 9$, $g(-1) = -1 + 12 = 11$, $g(1) = -11$, $g(3) = 27 - 36 = -9$. In between, $g(-2) = 16$ and $g(2) = -16$, which the picture must not show.",
    alt="Four separate points on coordinate axes with question marks between them.",
    checks=["Exactly four dots at (−3, 9), (−1, 11), (1, −11) and (3, −9)", "Three question marks, one in each gap",
            "No curve or line joins the dots"],
    must_not_show=["a curve through the points", "the points with x equal to −2 or 2"],
)

I_SQUARE = concept_image(
    title="Reading the square function from left to right",
    description=r"The parabola $y = x^2$ from $x = -2$ to $x = 2$ with dots at the half unit inputs and a dashed height line under each dot; the two sides of the origin are named but nothing says whether the graph rises or falls.",
    spec="White background, 16:9. Draw axes with x from −2.5 to 2.5 and y from 0 to 4.5. Mark the origin 'O', axis names 'x' and 'y', x ticks labelled '−2', '−1', '1', '2' and y ticks labelled '1', '4'. Draw the curve y = x² for x from −2 to 2 in ink #2B2B2B and label it 'y = x²'. Put dots at x = −2, −1.5, −1, −0.5, 0, 0.5, 1, 1.5, 2 (heights 4, 2.25, 1, 0.25, 0, 0.25, 1, 2.25, 4), blue (#0072B2) for negative x, orange (#E69F00) for positive x and ink at the origin. From each dot drop a thin dashed grey (#6B7280) segment to the x axis. Under the x axis write 'left of the origin' below the negative half and 'right of the origin' below the positive half. Draw no direction arrows on the curve.",
    labels=["x", "y", "O", "−2", "−1", "1", "2", "4", "y = x²", "left of the origin", "right of the origin"],
    context=r"Heights: $4, 2.25, 1, 0.25, 0, 0.25, 1, 2.25, 4$. The card asks the student to say how the height changes, so the picture does not say it.",
    alt="A parabola with dots at half unit steps and dashed height lines on both sides of the origin.",
    checks=["The curve is symmetric about the y axis and passes through the origin", "The dots at x = −2 and x = 2 are at height 4",
            "No word rising, falling, increasing or decreasing appears"],
)

I_DEF1 = concept_image(
    title="Compare two outputs for two ordered inputs",
    description=r"A number line carrying an interval with two points $x_1 < x_2$, above five definition boxes for increasing, decreasing, strictly increasing, strictly decreasing and constant.",
    spec="White background, 16:9. At the top draw a horizontal number line, shade a segment of it in grey (#6B7280) and label the segment 'interval I'. Inside the segment mark two dots labelled 'x₁' (left) and 'x₂' (right). Below, five rounded boxes in two rows. First row: box one in blue (#0072B2) with the two lines 'increasing' and 'f(x₁) ≤ f(x₂)'; box two in orange (#E69F00) with 'decreasing' and 'f(x₁) ≥ f(x₂)'; box three in grey with 'constant' and 'f(x) = c'. Second row: box four in blue with 'strictly increasing' and 'f(x₁) < f(x₂)'; box five in orange with 'strictly decreasing' and 'f(x₁) > f(x₂)'. A line above the first row reads 'for every x₁ < x₂ in I'.",
    labels=["interval I", "x₁", "x₂", "for every x₁ < x₂ in I", "increasing", "f(x₁) ≤ f(x₂)", "decreasing",
            "f(x₁) ≥ f(x₂)", "constant", "f(x) = c", "strictly increasing", "f(x₁) < f(x₂)",
            "strictly decreasing", "f(x₁) > f(x₂)"],
    context=r"The five parts of the definition of behaviour on an interval $I$; the strict forms exclude equality.",
    alt="An interval with two ordered points and five boxes giving the five definitions.",
    checks=["Increasing and decreasing use the signs with equality", "The strict boxes use signs without equality",
            "x₁ is drawn to the left of x₂"],
)

I_GRAPHS = concept_image(
    title="Rising, falling, level, and rising with a pause",
    description=r"Four small graphs: a strictly increasing curve, a strictly decreasing curve, a constant segment, and a graph that rises, stays level and rises again.",
    spec="White background, 16:9, four equal panels in one row, each with plain x and y axes labelled 'x' and 'y' and origin 'O'. Panel one: a smooth curve climbing from lower left to upper right in blue (#0072B2), caption 'strictly increasing'. Panel two: a smooth curve falling from upper left to lower right in orange (#E69F00), caption 'strictly decreasing'. Panel three: a horizontal segment well above the x axis with a filled dot at each end in grey (#6B7280), caption 'constant'. Panel four: a graph that climbs, runs exactly horizontally for a middle stretch and climbs again, in green (#009E73), caption 'increasing, not strictly'.",
    labels=["x", "y", "O", "strictly increasing", "strictly decreasing", "constant", "increasing, not strictly"],
    context=r"A constant function satisfies both $f(x_1) \le f(x_2)$ and $f(x_1) \ge f(x_2)$ and neither strict inequality. A graph with a level stretch that never falls is increasing but not strictly increasing.",
    alt="Four graphs showing a rising curve, a falling curve, a level segment and a rising graph with a level stretch.",
    checks=["The first curve never turns down or runs level", "The third graph is exactly horizontal",
            "The fourth graph never goes down"],
)

I_ATPOINT = concept_image(
    title="Open intervals decide behaviour at a point",
    description=r"The graph of $y = (x - 6)^2$ with open intervals highlighted around $x = 4$, $x = 6$ and $x = 8$ on the $x$ axis.",
    spec="White background, 16:9. Axes with x from 2 to 10 and y from 0 to 16, axis names 'x' and 'y', x ticks labelled '4', '6', '8'. Draw y = (x − 6)² from x = 2 to x = 10 in ink #2B2B2B, labelled 'y = (x − 6)²'. On the x axis highlight three open intervals with hollow end circles: from 3 to 5 in orange (#E69F00) tagged 'decreasing at 4'; from 7 to 9 in blue (#0072B2) tagged 'increasing at 8'; from 5.4 to 6.6 in pink (#CC79A7) tagged 'neither at 6'. Mark the points of the curve at x = 4, 6 and 8 with dots.",
    labels=["x", "y", "4", "6", "8", "y = (x − 6)²", "decreasing at 4", "increasing at 8", "neither at 6"],
    context=r"On $(3, 5)$ the function falls, on $(7, 9)$ it rises, and every open interval around $6$ contains both a falling and a rising part.",
    alt="A parabola with its lowest point at 6 and three short intervals marked around 4, 6 and 8.",
    checks=["The lowest point of the curve is at (6, 0)", "The points at x = 4 and x = 8 are both at height 4",
            "The three intervals have hollow end circles"],
)

I_SLOPES = concept_image(
    title="Short slope segments along a parabola",
    description=r"The graph of $y = x^2 - 6x$ from $x = 0$ to $x = 6$ with short segments touching it at $x = 1, 2, 3, 4, 5$.",
    spec="White background, 16:9. Axes with x from 0 to 7 and y from −10 to 1, axis names 'x' and 'y', origin 'O', x ticks labelled '1', '2', '3', '4', '5', '6'. Draw y = x² − 6x from x = 0 to x = 6 in ink #2B2B2B, labelled 'y = x² − 6x'. At the points (1, −5), (2, −8), (3, −9), (4, −8) and (5, −5) draw short straight segments with slopes −4, −2, 0, 2 and 4, each centred on its point, all in pink (#CC79A7) and with the same horizontal width. Do not write the slope values.",
    labels=["x", "y", "O", "1", "2", "3", "4", "5", "6", "y = x² − 6x"],
    context=r"$y' = 2x - 6$ gives slopes $-4, -2, 0, 2, 4$ at $x = 1, 2, 3, 4, 5$; heights $-5, -8, -9, -8, -5$. The student is asked to find these slopes, so no value is written.",
    alt="A parabola with five short tangent segments, leaning down on the left, flat in the middle and leaning up on the right.",
    checks=["The segment at x = 3 is horizontal", "Segments left of 3 lean downward and segments right of 3 lean upward",
            "The segments at x = 1 and x = 5 are the steepest"],
)

I_TEST = concept_image(
    title="The sign of the derivative decides the direction",
    description=r"Three graphs over $[a, b]$: a rising curve with $f'(x) \ge 0$, a falling curve with $f'(x) \le 0$ and a level segment with $f'(x) = 0$.",
    spec="White background, 16:9, three panels in a row, each with an x axis on which two points 'a' and 'b' are marked, dashed verticals above them and filled dots at both ends of the graph. Panel one: rising curve in blue (#0072B2) with a short upward leaning tangent segment; caption two lines 'f′(x) ≥ 0 on (a, b)' and 'increasing in [a, b]'. Panel two: falling curve in orange (#E69F00) with a downward leaning tangent segment; caption 'f′(x) ≤ 0 on (a, b)' and 'decreasing in [a, b]'. Panel three: horizontal segment in grey (#6B7280); caption 'f′(x) = 0 on (a, b)' and 'constant in [a, b]'. A banner line across the top reads 'f continuous on [a, b], differentiable on (a, b)'.",
    labels=["f continuous on [a, b], differentiable on (a, b)", "a", "b", "f′(x) ≥ 0 on (a, b)", "increasing in [a, b]",
            "f′(x) ≤ 0 on (a, b)", "decreasing in [a, b]", "f′(x) = 0 on (a, b)", "constant in [a, b]"],
    context=r"The derivative test: with $f$ continuous on $[a, b]$ and differentiable on $(a, b)$, $f' \ge 0$ gives increasing, $f' \le 0$ gives decreasing and $f' = 0$ gives constant.",
    alt="Three graphs between a and b showing the three cases of the derivative test.",
    checks=["The first curve rises from a to b", "The second curve falls from a to b", "The third graph is horizontal",
            "Every graph has filled dots above a and above b"],
)

I_MVT = concept_image(
    title="A tangent parallel to the chord",
    description=r"The curve $y = \frac{x^2}{4}$ from $x_1 = 1$ to $x_2 = 5$ with the chord joining its ends and the parallel tangent at $c = 3$.",
    spec="White background, 16:9. Axes with x from 0 to 6 and y from −1 to 7, axis names 'x' and 'y', origin 'O'. Draw y = x²/4 from x = 1 to x = 5 in ink #2B2B2B. Join (1, 0.25) to (5, 6.25) with a blue (#0072B2) chord labelled 'chord'. At (3, 2.25) draw a green (#009E73) tangent segment of slope 1.5, from x = 1.8 to x = 4.2, labelled 'tangent at c'. Drop dashed grey (#6B7280) verticals from x = 1, 3 and 5 and label their feet 'x₁', 'c' and 'x₂'. At the bottom of the picture write 'f(x₂) − f(x₁) = f′(c)(x₂ − x₁)'.",
    labels=["x", "y", "O", "chord", "tangent at c", "x₁", "c", "x₂", "f(x₂) − f(x₁) = f′(c)(x₂ − x₁)"],
    context=r"Chord slope $\frac{6.25 - 0.25}{5 - 1} = 1.5$ and the derivative $\frac{x}{2}$ equals $1.5$ at $x = 3$.",
    alt="A curve with a chord between two of its points and a tangent in between that is parallel to the chord.",
    checks=["The tangent at c is parallel to the chord", "The tangent touches the curve at the point above c",
            "c lies between x₁ and x₂"],
)

I_WIDER = concept_image(
    title="One flat spot does not stop the climb",
    description=r"The graph of $y = x^5$ from $-1.2$ to $1.2$ with a short horizontal tangent at the origin and the two half lines coloured differently.",
    spec="White background, 16:9. Axes with x from −1.4 to 1.4 and y from −2.6 to 2.6, axis names 'x' and 'y', origin 'O', x ticks labelled '−1' and '1'. Draw y = x⁵ from x = −1.2 to x = 1.2: the part with x negative in blue (#0072B2), the part with x positive in orange (#E69F00). Draw a short horizontal pink (#CC79A7) segment through the origin tagged 'slope 0 here'. Label the curve 'y = x⁵'. At the lower right write 'strictly increasing on both sides'.",
    labels=["x", "y", "O", "−1", "1", "y = x⁵", "slope 0 here", "strictly increasing on both sides"],
    context=r"$(x^5)' = 5x^4 > 0$ for $x \ne 0$ and $= 0$ at $x = 0$; $x^5$ is continuous, with values about $\pm 2.49$ at $x = \pm 1.2$.",
    alt="The fifth power curve, flat at the origin and climbing on both sides.",
    checks=["The curve never falls", "The only horizontal tangent is at the origin", "The curve passes through (1, 1) and (−1, −1)"],
)

I_CUBIC = concept_image(
    title="Every slope on this cubic points upward",
    description=r"The graph of $g(x) = x^3 + 6x^2 + 15x - 2$ from $x = -4$ to $x = 0$ with upward leaning slope segments at $x = -4$, $-2$ and $0$.",
    spec="White background, 16:9. Axes with x from −4.5 to 0.8 and y from −32 to 4 (the two scales differ), axis names 'x' and 'y', origin 'O', x ticks labelled '−4' and '−2'. Draw y = x³ + 6x² + 15x − 2 from x = −4 to x = 0 in blue (#0072B2), labelled 'y = g(x)'. At the points (−4, −30), (−2, −16) and (0, −2) put dots and short pink (#CC79A7) tangent segments with slopes 15, 3 and 15. Next to the graph write 'g(x) = x³ + 6x² + 15x − 2'.",
    labels=["x", "y", "O", "−4", "−2", "y = g(x)", "g(x) = x³ + 6x² + 15x − 2"],
    context=r"$g(-4) = -30$, $g(-2) = -16$, $g(0) = -2$; $g'(-4) = 15$, $g'(-2) = 3$, $g'(0) = 15$. The worked example asks for the completed square form, which is not written.",
    alt="A steadily climbing cubic with three upward tangent segments.",
    checks=["The curve climbs everywhere", "All three tangent segments lean upward", "The segment at x = −2 is the least steep"],
)

I_SIGN = concept_image(
    title="Two zeros of the derivative make three intervals",
    description=r"A number line for $w'(x) = 6(x - 4)(x + 1)$ marked at $-1$ and $4$, with the signs $+$, $-$, $+$ above the three pieces and rising, falling and rising arrows below.",
    spec="White background, 16:9. At the top write 'w′(x) = 6(x − 4)(x + 1)'. In the middle draw a long horizontal number line with arrow heads at both ends, marked with two ticks labelled '−1' and '4', the ends labelled '−∞' and '∞'. Above the three pieces write large signs: '+' in blue (#0072B2), '−' in red orange (#D55E00), '+' in blue. Below the pieces draw a rising arrow, a falling arrow and a rising arrow in the same colours, with the words 'increasing', 'decreasing', 'increasing'.",
    labels=["w′(x) = 6(x − 4)(x + 1)", "−∞", "−1", "4", "∞", "+", "−", "increasing", "decreasing"],
    context=r"$w'(-2) = 36 > 0$, $w'(0) = -24 < 0$, $w'(5) = 36 > 0$ for $w(x) = 2x^3 - 9x^2 - 24x + 5$.",
    alt="A sign line for a quadratic derivative showing increase, decrease and increase.",
    checks=["The tick at −1 is left of the tick at 4", "The signs read plus, minus, plus from left to right",
            "The arrows rise, fall and rise from left to right"],
)

I_TRIG = concept_image(
    title="One period split at two turning points",
    description=r"The graph of $v(x) = \sqrt{3}\sin x + \cos x$ on $[0, 2\pi]$ with dashed lines at $\frac{\pi}{3}$ and $\frac{4\pi}{3}$ and the sign of $v'$ on each of the three pieces.",
    spec="White background, 16:9. Axes with x from 0 to 6.6 and y from −2.5 to 2.5, axis names 'x' and 'y', origin 'O'. x ticks labelled 'π/3', '4π/3' and '2π'; y ticks labelled '2' and '−2'. Draw y = √3 sin x + cos x for x from 0 to 2π in ink #2B2B2B, labelled 'y = v(x)', passing through (0, 1), (π/3, 2), (4π/3, −2) and (2π, 1). Draw dashed grey (#6B7280) vertical lines at π/3 and 4π/3. At the top of the three pieces write 'v′ > 0' in blue (#0072B2), 'v′ < 0' in red orange (#D55E00) and 'v′ > 0' in blue.",
    labels=["x", "y", "O", "π/3", "4π/3", "2π", "2", "−2", "y = v(x)", "v′ > 0", "v′ < 0"],
    context=r"$v(x) = 2\sin\left(x + \frac{\pi}{6}\right)$: $v(0) = 1$, $v\left(\frac{\pi}{3}\right) = 2$, $v\left(\frac{4\pi}{3}\right) = -2$, $v(2\pi) = 1$.",
    alt="One period of a sine type curve divided into rising, falling and rising pieces.",
    checks=["The highest point is at x = π/3 with height 2", "The lowest point is at x = 4π/3 with height −2",
            "The curve starts and ends at height 1"],
)

I_HARDER = concept_image(
    title="Four moves for reading a sign",
    description=r"A four step chain for deciding the sign of a derivative: state the domain, write one fraction, factorise, read the sign of each factor, with three facts that are often used.",
    spec="White background, 16:9. A horizontal chain of four rounded boxes joined by grey (#6B7280) arrows, with the texts 'state the domain', 'write one fraction', 'factorise', 'sign of each factor', outlined in blue (#0072B2). Under the chain, three smaller boxes outlined in orange (#E69F00) with the texts 'a square is never negative', 'sin x and cos x lie from −1 to 1' and 'an exponential is always positive'.",
    labels=["state the domain", "write one fraction", "factorise", "sign of each factor", "a square is never negative",
            "sin x and cos x lie from −1 to 1", "an exponential is always positive"],
    context=r"Standard facts: $u^2 \ge 0$, $-1 \le \sin x \le 1$, $-1 \le \cos x \le 1$ and $e^x > 0$.",
    alt="A chain of four steps for reading the sign of a derivative, with three helpful facts.",
    checks=["The four steps appear in order from left to right", "The three facts are mathematically correct"],
)

I_NEITHER = concept_image(
    title="Down then up on the same interval",
    description=r"The graph of $y = x^2 - 6x + 2$ on $(1, 6)$ with the points $(2, -6)$, $(3, -7)$ and $(5, -3)$ marked.",
    spec="White background, 16:9. Axes with x from 0 to 7 and y from −8 to 3, axis names 'x' and 'y', origin 'O', x ticks labelled '1', '6'. Draw y = x² − 6x + 2 for x from 1 to 6 with hollow circles at both ends, (1, −3) and (6, 2); colour the part from 1 to 3 orange (#E69F00) tagged 'falls' and the part from 3 to 6 blue (#0072B2) tagged 'rises'. Mark and label the points '(2, −6)', '(3, −7)' and '(5, −3)'. Label the curve 'y = x² − 6x + 2'.",
    labels=["x", "y", "O", "1", "6", "falls", "rises", "(2, −6)", "(3, −7)", "(5, −3)", "y = x² − 6x + 2"],
    context=r"$m(2) = 4 - 12 + 2 = -6$, $m(3) = -7$, $m(5) = 25 - 30 + 2 = -3$, $m(1) = -3$, $m(6) = 2$.",
    alt="A parabolic arc that falls to x equals 3 and then rises.",
    checks=["The lowest point is (3, −7)", "Both end points are hollow circles"],
)

I_CONSTANT = concept_image(
    title="The constant slides the derivative line up or down",
    description=r"The lines $y = 2x - 10$ and $y = 2x - 4$ drawn over $3 \le x \le 5$, showing the derivative of $x^2 + kx - 1$ for $k = -10$ and $k = -4$.",
    spec="White background, 16:9. Axes with x from 0 to 6 and y from −6 to 8, axis names 'x' and 'y', origin 'O', x ticks labelled '3' and '5'. Shade the vertical strip between x = 3 and x = 5 very lightly in grey (#6B7280). Draw the segment of y = 2x − 10 from (3, −4) to (5, 0) in red orange (#D55E00) tagged 'k = −10', and the segment of y = 2x − 4 from (3, 2) to (5, 6) in blue (#0072B2) tagged 'k = −4'. At the top write 'g′(x) = 2x + k'.",
    labels=["x", "y", "O", "3", "5", "k = −10", "k = −4", "g′(x) = 2x + k"],
    context=r"For $k = -10$ the derivative runs from $-4$ to $0$ on the strip; for $k = -4$ it runs from $2$ to $6$. The least admissible $k$ is not marked.",
    alt="Two parallel segments over the strip from 3 to 5, one below the axis and one above it.",
    checks=["The two segments are parallel with slope 2", "One lies below or on the x axis and the other lies above it",
            "The line for the least admissible constant is not drawn"],
)

I_LOOK = concept_image(
    title="Rise and fall on one sheet",
    description=r"A summary chart linking the sign of $f'$ to increase, decrease and constancy, with two cautions about isolated zeros and single points.",
    spec="White background, 16:9. A rounded box at the top reading 'sign of f′ on an interval'. Three arrows lead down to three boxes: 'f′ > 0: strictly increasing' outlined in blue (#0072B2), 'f′ < 0: strictly decreasing' outlined in orange (#E69F00), 'f′ = 0 throughout: constant' outlined in grey (#6B7280). Along the bottom two caution boxes outlined in pink (#CC79A7): 'a zero at one point does no harm' and 'one positive value proves nothing about the whole'.",
    labels=["sign of f′ on an interval", "f′ > 0: strictly increasing", "f′ < 0: strictly decreasing",
            "f′ = 0 throughout: constant", "a zero at one point does no harm",
            "one positive value proves nothing about the whole"],
    context=r"With $f$ continuous: $f' > 0$ inside gives strictly increasing, $f' < 0$ strictly decreasing, $f' = 0$ throughout constant. $x^5$ shows the first caution; $x^2 - 10x$ on $(0, 8)$ the second.",
    alt="A summary of how the sign of the derivative decides the behaviour of a function.",
    checks=["Each sign condition is joined to the correct behaviour"],
)

# ------------------------------------------------------------------ question diagrams
D_EG9 = diagram(
    title="Cosine falls and then rises on one period",
    description=r"The graph of $y = \cos x$ on $(0, 2\pi)$, coloured as decreasing on $(0, \pi)$ and increasing on $(\pi, 2\pi)$.",
    spec="White background, 16:9. Axes with x from 0 to 6.6 and y from −1.4 to 1.4, axis names 'x' and 'y', origin 'O', x ticks labelled 'π' and '2π', y ticks labelled '1' and '−1'. Draw y = cos x from x = 0 to x = 2π with hollow circles at (0, 1) and (2π, 1): the part on (0, π) in orange (#E69F00) tagged 'decreasing', the part on (π, 2π) in blue (#0072B2) tagged 'increasing'. Dashed grey (#6B7280) vertical line at x = π.",
    labels=["x", "y", "O", "π", "2π", "1", "−1", "decreasing", "increasing"],
    alt="One period of the cosine curve, falling to its lowest point at pi and then rising.",
    checks=["The lowest point is (π, −1)", "Both ends are hollow circles at height 1"],
    reason="The picture shows at a glance why neither word fits the whole of (0, 2π).",
    reason_codes=["ANSWER_IS_FIGURE"], diagram_type="function_graph",
)

D_Q3 = diagram(
    title="Sine rises and then falls from 0 to pi",
    description=r"The graph of $y = \sin x$ on $(0, \pi)$, coloured as increasing on $\left(0, \frac{\pi}{2}\right)$ and decreasing on $\left(\frac{\pi}{2}, \pi\right)$.",
    spec="White background, 16:9. Axes with x from 0 to 3.5 and y from 0 to 1.3, axis names 'x' and 'y', origin 'O', x ticks labelled 'π/2' and 'π', y tick labelled '1'. Draw y = sin x from x = 0 to x = π with hollow circles at both ends: the first half in blue (#0072B2) tagged 'increasing', the second half in orange (#E69F00) tagged 'decreasing'. Dashed grey (#6B7280) vertical line at x = π/2.",
    labels=["x", "y", "O", "π/2", "π", "1", "increasing", "decreasing"],
    alt="One arch of the sine curve, rising to pi by 2 and falling to pi.",
    checks=["The highest point is (π/2, 1)", "Both ends of the arch are hollow circles on the x axis"],
    reason="The arch makes the three claims visible together.",
    reason_codes=["ANSWER_IS_FIGURE"], diagram_type="function_graph",
)

D_EG10 = diagram(
    title="Number line split at 2",
    description=r"A number line split at $2$, decreasing to the left with $f'(x) < 0$ and increasing to the right with $f'(x) > 0$.",
    spec="White background, strip 4:1. A horizontal line with arrow heads at both ends labelled '−∞' and '+∞', one tick labelled '2'. Above the left piece 'f′ < 0' and below it 'decreasing' in orange (#E69F00). Above the right piece 'f′ > 0' and below it 'increasing' in blue (#0072B2).",
    labels=["−∞", "+∞", "2", "f′ < 0", "f′ > 0", "decreasing", "increasing"],
    alt="A number line divided at 2 into a decreasing part and an increasing part.",
    checks=["The left piece is marked decreasing and the right piece increasing"],
    reason="The solution marks the dividing point on a number line.",
    reason_codes=["ANSWER_IS_FIGURE"], diagram_type="number_line",
)

D_EG11 = diagram(
    title="Number line split at minus 2 and 3",
    description=r"A number line split at $-2$ and $3$ with $f'$ positive, negative and positive on the three pieces.",
    spec="White background, strip 4:1. A horizontal line with arrow heads at both ends labelled '−∞' and '+∞', ticks labelled '−2' and '3'. Above the three pieces 'f′ > 0', 'f′ < 0', 'f′ > 0'. Below them 'increasing' in blue (#0072B2), 'decreasing' in orange (#E69F00), 'increasing' in blue.",
    labels=["−∞", "+∞", "−2", "3", "f′ > 0", "f′ < 0", "increasing", "decreasing"],
    alt="A number line divided at minus 2 and 3 showing increase, decrease and increase.",
    checks=["The ticks are −2 and then 3 from left to right", "The middle piece is the decreasing one"],
    reason="The solution marks the dividing points on a number line.",
    reason_codes=["ANSWER_IS_FIGURE"], diagram_type="number_line",
)

D_EG12 = diagram(
    title="Interval from 0 to pi by 2 split at pi by 6",
    description=r"The interval $\left[0, \frac{\pi}{2}\right]$ split at $\frac{\pi}{6}$, increasing before it and decreasing after it.",
    spec="White background, strip 4:1. A horizontal segment with filled dots at its ends labelled '0' and 'π/2', and one tick at one third of its length labelled 'π/6'. Above the first piece 'f′ > 0' and below it 'increasing' in blue (#0072B2). Above the second piece 'f′ < 0' and below it 'decreasing' in orange (#E69F00).",
    labels=["0", "π/6", "π/2", "f′ > 0", "f′ < 0", "increasing", "decreasing"],
    alt="A segment from 0 to pi by 2 divided at pi by 6 into a rising and a falling part.",
    checks=["The point π/6 is one third of the way from 0 to π/2"],
    reason="The solution marks the dividing point on a number line.",
    reason_codes=["ANSWER_IS_FIGURE"], diagram_type="number_line",
)

D_EG13 = diagram(
    title="One period split at pi by 4 and 5 pi by 4",
    description=r"The interval $[0, 2\pi]$ split at $\frac{\pi}{4}$ and $\frac{5\pi}{4}$ with $f'$ positive, negative and positive on the three pieces.",
    spec="White background, strip 4:1. A horizontal segment with filled dots at its ends labelled '0' and '2π', ticks at one eighth and five eighths of its length labelled 'π/4' and '5π/4'. Above the three pieces 'f′ > 0', 'f′ < 0', 'f′ > 0'. Below them 'increasing' in blue (#0072B2), 'decreasing' in orange (#E69F00), 'increasing' in blue.",
    labels=["0", "π/4", "5π/4", "2π", "f′ > 0", "f′ < 0", "increasing", "decreasing"],
    alt="A segment from 0 to 2 pi divided into increasing, decreasing and increasing parts.",
    checks=["π/4 is at one eighth and 5π/4 at five eighths of the length", "The middle piece is the decreasing one"],
    reason="The solution marks the dividing points on a number line.",
    reason_codes=["ANSWER_IS_FIGURE"], diagram_type="number_line",
)


# ------------------------------------------------------------------ question videos
def solved(vid, title, concept, pages, objective, example, minutes, scenes, equations, pauses, takeaway, post, summary):
    return video(vid=vid, title=title, concept=concept, pages=pages, objective=objective, category=SOLVED,
                 scenes=scenes, equations=equations, examples=[example], pauses=pauses, takeaway=takeaway,
                 minutes=minutes, post_check=post, summary=summary)


Q_EG7 = solved(
    "C6-V251", "Solved: A Linear Function Climbs", "Proving that a linear function is increasing from the definition", "153",
    "Prove from the definition that a linear function with positive slope is increasing.", "Example 7", 2,
    [("0:00-0:30", "Show that f of x equals seven x minus three is increasing on the whole real line. Pause and try it first.",
      r"$f(x) = 7x - 3$, show increasing on $\mathbf{R}$."),
     ("0:30-1:00", "We use the definition. Take any two real numbers with x one less than x two. Pause and build f of x one and f of x two out of this inequality.",
      r"Let $x_1, x_2 \in \mathbf{R}$ with $x_1 < x_2$."),
     ("1:00-1:35", "Multiply by seven, which is positive, so the sign stays. Then subtract three from both sides.",
      r"$7x_1 < 7x_2$, then $7x_1 - 3 < 7x_2 - 3$, so $f(x_1) < f(x_2)$."),
     ("1:35-2:00", "Larger inputs give strictly larger outputs, for every pair. So f is strictly increasing, and therefore increasing, on the whole line.",
      r"$f$ is strictly increasing on $\mathbf{R}$.")],
    [r"$x_1 < x_2 \Rightarrow 7x_1 - 3 < 7x_2 - 3$"],
    [("0:25", "Try it first. Which definition can you use with two general inputs?", "Take two real numbers in order and compare their outputs."),
     ("0:55", r"Starting from $x_1 < x_2$, how do you reach $f(x_1)$ and $f(x_2)$?", r"Multiply by $7$ and subtract $3$: $f(x_1) < f(x_2)$.")],
    "Starting from a general pair in order and keeping the order through each operation proves increase.",
    [(r"Is $f(x) = 4x + 9$ strictly increasing on $\mathbf{R}$?", "Yes."),
     (r"For $g(x) = 2 - 5x$ and $x_1 < x_2$, which of $g(x_1)$ and $g(x_2)$ is larger?", r"$g(x_1)$")],
    "Proves from the definition that a linear function with slope seven is strictly increasing.",
)

Q_EG8 = solved(
    "C6-V252", "Solved: A Cubic that Never Falls", "Increase of a cubic from a completed square in its derivative", "154",
    "Show that a cubic is increasing on the real line using the derivative test.", "Example 8", 2.5,
    [("0:00-0:30", "Show that f of x equals x cubed minus three x squared plus four x is increasing on the whole line. Pause and try it first.",
      r"$f(x) = x^3 - 3x^2 + 4x$, $x \in \mathbf{R}$."),
     ("0:30-1:00", "Differentiate term by term.", r"$f'(x) = 3x^2 - 6x + 4$."),
     ("1:00-1:50", "Pause and arrange this as three times a perfect square plus a number.",
      r"$f'(x) = 3(x^2 - 2x + 1) + 1 = 3(x - 1)^2 + 1$."),
     ("1:50-2:30", "A square is never negative, so the derivative is at least one at every real number. Hence f is increasing on the whole line.",
      r"$f'(x) = 3(x - 1)^2 + 1 > 0$, so $f$ is increasing on $\mathbf{R}$.")],
    [r"$f'(x) = 3(x - 1)^2 + 1$"],
    [("0:25", "Try it first. What has to be shown about the derivative?", "That it is positive at every real number."),
     ("1:10", r"Write $3x^2 - 6x + 4$ as $3(\text{square}) + \text{number}$.", r"$3(x - 1)^2 + 1$")],
    "A derivative written as a square plus a positive number is positive everywhere.",
    [(r"Write $3x^2 + 6x + 5$ in the form $3(x + p)^2 + r$.", r"$3(x + 1)^2 + 2$"),
     (r"Is $f(x) = x^3 + 3x^2 + 5x$ increasing on $\mathbf{R}$?", r"Yes, since $f'(x) = 3(x + 1)^2 + 2 > 0$.")],
    "Shows that a cubic is increasing on the whole line by completing the square in its derivative.",
)

Q_EG9 = solved(
    "C6-V253", "Solved: The Behaviour of Cosine", "Increase and decrease of the cosine function on a period", "154 to 155",
    "Prove where the cosine function decreases and increases and why neither holds on a whole period.", "Example 9", 3,
    [("0:00-0:30", "Prove that cos x is decreasing from zero to pi, increasing from pi to two pi, and neither on the whole interval from zero to two pi. Pause and try it first.",
      r"$f(x) = \cos x$: (a) $(0, \pi)$ (b) $(\pi, 2\pi)$ (c) $(0, 2\pi)$."),
     ("0:30-1:20", "The derivative is minus sine x. On the first interval sine is positive. Pause and conclude part a.",
      r"$f'(x) = -\sin x$; on $(0, \pi)$, $\sin x > 0$, so $f'(x) < 0$: decreasing."),
     ("1:20-2:10", "Between pi and two pi sine is negative. Pause and settle part b.",
      r"On $(\pi, 2\pi)$, $\sin x < 0$, so $f'(x) > 0$: increasing."),
     ("2:10-3:00", "On the whole period the function falls on one part and rises on another. So it is neither increasing nor decreasing there.",
      r"Neither on $(0, 2\pi)$; graph of $\cos x$ over one period.")],
    [r"$f'(x) = -\sin x$"],
    [("0:25", "Try it first. Which derivative decides all three parts?", r"$f'(x) = -\sin x$"),
     ("1:00", r"Given $\sin x > 0$ on $(0, \pi)$, what is the sign of $f'(x)$ there, and why does this prove part (a)?",
      r"$f'(x) = -\sin x < 0$, and a negative derivative means that $\cos x$ is decreasing."),
     ("1:40", r"What is the sign of $f'(x) = -\sin x$ on $(\pi, 2\pi)$, and what does it prove?",
      r"$\sin x < 0$ there, so $f'(x) > 0$, which proves that $\cos x$ is increasing.")],
    "The sign of sine decides the behaviour of cosine, and a change of behaviour rules out both words on the whole period.",
    [(r"Is $f(x) = -\cos x$ increasing or decreasing on $(0, \pi)$?", "Increasing."),
     (r"What is the sign of $-\sin x$ for $x \in (2\pi, 3\pi)$?", "Negative.")],
    "Uses the sign of sine to show where cosine falls and rises and why neither description fits a full period.",
)

Q_Q1 = solved(
    "C6-V258", "Solved: Slope Three Everywhere", "Increase of a linear function by the derivative test", "158",
    "Show that a linear function is increasing using its derivative.", "Exercise 6.2 Q1", 2,
    [("0:00-0:30", "Show that f of x equals three x plus seventeen is increasing on the whole line. Pause and try it first.",
      r"$f(x) = 3x + 17$, show increasing on $\mathbf{R}$."),
     ("0:30-1:00", "Differentiate. Pause and say what the derivative is.", r"$f(x) = 3x + 17$."),
     ("1:00-1:30", "The derivative is the constant three, which is positive at every real number.", r"$f'(x) = 3 > 0$."),
     ("1:30-2:00", "By the derivative test f is increasing on the whole line, in fact strictly.", r"$f$ is increasing on $\mathbf{R}$.")],
    [r"$f'(x) = 3 > 0$"],
    [("0:25", "Try it first. What do you need to check about the derivative?", "That it is positive for every real number."),
     ("0:55", r"What is $f'(x)$ for $f(x) = 3x + 17$?", r"$3$")],
    "A constant positive derivative gives increase everywhere.",
    [(r"Is $f(x) = 8x - 1$ increasing on $\mathbf{R}$?", "Yes."),
     (r"Is $f(x) = 11 - 4x$ increasing or decreasing on $\mathbf{R}$?", "Decreasing.")],
    "Shows by the derivative test that a linear function with slope three increases everywhere.",
)

Q_Q2 = solved(
    "C6-V259", "Solved: An Exponential Climbs", "Increase of an exponential function", "158",
    "Show that an exponential function with a positive multiple in the exponent is increasing.", "Exercise 6.2 Q2", 2,
    [("0:00-0:30", "Show that e to the two x is increasing on the whole line. Pause and try it first.", r"$f(x) = e^{2x}$."),
     ("0:30-1:05", "Pause and differentiate, remembering the chain rule.", r"$f(x) = e^{2x}$, derivative to be found."),
     ("1:05-1:35", "The derivative is two times e to the two x. An exponential is positive for every real exponent.",
      r"$f'(x) = 2e^{2x} > 0$."),
     ("1:35-2:00", "So the derivative is positive everywhere and f is increasing on the whole line.", r"$f$ is increasing on $\mathbf{R}$.")],
    [r"$f'(x) = 2e^{2x}$"],
    [("0:25", "Try it first. Which fact about exponentials will you need?", "An exponential is always positive."),
     ("1:00", r"Differentiate $e^{2x}$.", r"$2e^{2x}$")],
    "The derivative of an exponential keeps a positive sign.",
    [(r"Differentiate $e^{5x}$.", r"$5e^{5x}$"),
     (r"Is $e^{-3x}$ increasing or decreasing on $\mathbf{R}$?", r"Decreasing, since $-3e^{-3x} < 0$.")],
    "Differentiates an exponential and uses its positivity to show increase.",
)

Q_Q3 = solved(
    "C6-V260", "Solved: The Behaviour of Sine", "Increase and decrease of the sine function from zero to pi", "158",
    "Prove where the sine function increases and decreases between zero and pi.", "Exercise 6.2 Q3", 3,
    [("0:00-0:30", "Show that sine x is increasing from zero to pi by two, decreasing from pi by two to pi, and neither on the whole interval from zero to pi. Pause and try it first.",
      r"$f(x) = \sin x$: (a) $\left(0, \frac{\pi}{2}\right)$ (b) $\left(\frac{\pi}{2}, \pi\right)$ (c) $(0, \pi)$."),
     ("0:30-1:20", "The derivative is cos x. Pause and decide its sign in the first quadrant, then conclude part a.",
      r"$f'(x) = \cos x > 0$ on $\left(0, \frac{\pi}{2}\right)$: increasing."),
     ("1:20-2:10", "Pause and do the same for the second quadrant.",
      r"$\cos x < 0$ on $\left(\frac{\pi}{2}, \pi\right)$: decreasing."),
     ("2:10-3:00", "Since sine rises on one part and falls on the other, it is neither increasing nor decreasing on the whole interval from zero to pi.",
      r"Neither on $(0, \pi)$; one arch of $\sin x$.")],
    [r"$f'(x) = \cos x$"],
    [("0:25", "Try it first. Which function carries the sign information?", r"$f'(x) = \cos x$"),
     ("0:55", r"What is the sign of $\cos x$ on $\left(0, \frac{\pi}{2}\right)$?", "Positive."),
     ("1:30", r"What is the sign of $\cos x$ on $\left(\frac{\pi}{2}, \pi\right)$?", "Negative.")],
    "The sign of cosine changes at pi by two, so sine rises and then falls.",
    [(r"Is $\cos x$ positive or negative on $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$?", "Positive."),
     (r"Is $\sin x$ increasing or decreasing on $\left(\frac{3\pi}{2}, 2\pi\right)$?", "Increasing.")],
    "Uses the sign of cosine to show the rise and fall of sine between zero and pi.",
)

Q_EG10 = solved(
    "C6-V254", "Solved: A Quadratic Split at One Point", "Intervals of increase and decrease of a quadratic", "155",
    "Find the intervals on which a quadratic function increases and decreases.", "Example 10", 2.5,
    [("0:00-0:30", "Find where f of x equals x squared minus four x plus six is increasing and where it is decreasing. Pause and try it first.",
      r"$f(x) = x^2 - 4x + 6$."),
     ("0:30-1:15", "Differentiate. Pause and find where the derivative is zero.", r"$f'(x) = 2x - 4$; then $x = 2$."),
     ("1:15-2:00", "The point two cuts the line into two disjoint intervals. To the left of two the derivative is negative. To the right it is positive.",
      r"Number line split at $2$; $f'(x) < 0$ on $(-\infty, 2)$, $f'(x) > 0$ on $(2, \infty)$."),
     ("2:00-2:30", "So f is decreasing from minus infinity to two, and increasing from two to infinity.",
      r"Decreasing in $(-\infty, 2)$; increasing in $(2, \infty)$.")],
    [r"$f'(x) = 2x - 4$", "A number line split at two"],
    [("0:25", "Try it first. Where could the behaviour change?", "Where the derivative is zero."),
     ("0:55", r"Solve $2x - 4 = 0$.", r"$x = 2$")],
    "One zero of a linear derivative gives one falling and one rising interval.",
    [(r"On which interval is $f(x) = x^2 - 12x$ decreasing?", r"$(-\infty, 6)$"),
     (r"On which interval is $f(x) = -x^2 + 8x$ increasing?", r"$(-\infty, 4)$")],
    "Finds the single dividing point of a quadratic and states where it falls and rises.",
)

Q_EG11 = solved(
    "C6-V255", "Solved: A Cubic and its Sign Table", "Intervals of increase and decrease of a cubic using a sign table", "155 to 156",
    "Find the intervals of increase and decrease of a cubic from a sign table.", "Example 11", 4,
    [("0:00-0:30", "Find the intervals where four x cubed minus six x squared minus seventy two x plus thirty is increasing and where it is decreasing. Pause and try it first.",
      r"$f(x) = 4x^3 - 6x^2 - 72x + 30$."),
     ("0:30-1:40", "Differentiate. Pause and factorise the derivative.",
      r"$f'(x) = 12x^2 - 12x - 72 = 12(x^2 - x - 6) = 12(x - 3)(x + 2)$."),
     ("1:40-2:20", "The derivative vanishes at minus two and three. These points give three disjoint intervals.",
      r"Number line marked $-2$ and $3$."),
     ("2:20-3:20", "Pause and find the sign of each factor on each interval.",
      r"Sign table: $(-\infty, -2)$: $(-)(-) > 0$; $(-2, 3)$: $(-)(+) < 0$; $(3, \infty)$: $(+)(+) > 0$."),
     ("3:20-4:00", "So f increases before minus two and after three, and decreases between them. On the whole line it is neither increasing nor decreasing.",
      r"Increasing in $(-\infty, -2)$ and $(3, \infty)$; decreasing in $(-2, 3)$.")],
    [r"$f'(x) = 12(x - 3)(x + 2)$", "A sign table with three rows"],
    [("0:25", "Try it first. What is the first thing to compute?", "The derivative, then its zeros."),
     ("0:55", r"Factorise $12x^2 - 12x - 72$.", r"$12(x - 3)(x + 2)$"),
     ("2:35", r"What is the sign of $(x - 3)(x + 2)$ on $(-2, 3)$?", "Negative.")],
    "The signs of the factors on each interval give the behaviour of the function.",
    [(r"If $f'(x) = 6(x - 2)(x + 5)$, on which open interval is $f$ decreasing?", r"$(-5, 2)$"),
     (r"Find the zeros of $f'(x)$ for $f(x) = x^3 - 27x + 4$.", r"$x = -3$ and $x = 3$")],
    "Factorises the derivative of a cubic and reads three intervals from a sign table.",
)

Q_EG12 = solved(
    "C6-V256", "Solved: Sine of Three x", "Intervals of increase and decrease of a sine function on a closed interval", "156 to 157",
    "Find the intervals of increase and decrease of a multiple angle sine function on a closed interval.", "Example 12", 4,
    [("0:00-0:30", "Find where sine three x is increasing and where it is decreasing, for x from zero to pi by two. Pause and try it first.",
      r"$f(x) = \sin 3x$, $x \in \left[0, \frac{\pi}{2}\right]$."),
     ("0:30-1:40", "The derivative is three cos three x. As x runs from zero to pi by two, three x runs from zero to three pi by two. Pause and solve cos three x equal to zero.",
      r"$f'(x) = 3\cos 3x = 0$ gives $3x = \frac{\pi}{2}, \frac{3\pi}{2}$, so $x = \frac{\pi}{6}, \frac{\pi}{2}$."),
     ("1:40-2:50", "The point pi by six splits the interval into two pieces. On the first piece three x is below pi by two. On the second it lies between pi by two and three pi by two. Pause and read the two signs.",
      r"$f'(x) > 0$ on $\left[0, \frac{\pi}{6}\right)$; $f'(x) < 0$ on $\left(\frac{\pi}{6}, \frac{\pi}{2}\right)$."),
     ("2:50-4:00", "The function is continuous at zero, at pi by six and at pi by two. So the derivative test lets us include those points. It increases up to pi by six and decreases after it.",
      r"Increasing on $\left[0, \frac{\pi}{6}\right]$; decreasing on $\left[\frac{\pi}{6}, \frac{\pi}{2}\right]$.")],
    [r"$f'(x) = 3\cos 3x$", "A number line from zero to pi by two split at pi by six"],
    [("0:25", "Try it first. In what range does $3x$ lie?", r"$\left[0, \frac{3\pi}{2}\right]$"),
     ("1:05", r"Solve $\cos 3x = 0$ with $x \in \left[0, \frac{\pi}{2}\right]$.", r"$x = \frac{\pi}{6}$ and $x = \frac{\pi}{2}$"),
     ("2:20", r"What is the sign of $\cos 3x$ when $\frac{\pi}{6} < x < \frac{\pi}{2}$?", "Negative.")],
    "Find the zeros inside the interval only, read the signs, then close the intervals by continuity.",
    [(r"At which point of $\left(0, \frac{\pi}{4}\right)$ is the derivative of $\sin 4x$ zero?", r"$\frac{\pi}{8}$"),
     (r"Is $\sin 4x$ increasing or decreasing on $\left(0, \frac{\pi}{8}\right)$?", "Increasing.")],
    "Finds the dividing point of sine three x on a closed interval and closes the intervals by continuity.",
)

Q_EG13 = solved(
    "C6-V257", "Solved: Sine Plus Cosine over a Period", "Intervals of increase and decrease of the sum of sine and cosine", "157 to 158",
    "Find the intervals of increase and decrease of the sum of sine and cosine over a full period.", "Example 13", 4,
    [("0:00-0:30", "Find where sine x plus cos x is increasing or decreasing, for x from zero to two pi. Pause and try it first.",
      r"$f(x) = \sin x + \cos x$, $0 \le x \le 2\pi$."),
     ("0:30-1:40", "The derivative is cos x minus sine x. Pause and solve for its zeros in the interval.",
      r"$f'(x) = \cos x - \sin x = 0$ gives $\sin x = \cos x$, so $x = \frac{\pi}{4}, \frac{5\pi}{4}$."),
     ("1:40-2:20", "These two points divide the interval into three disjoint pieces.",
      r"$\left[0, \frac{\pi}{4}\right)$, $\left(\frac{\pi}{4}, \frac{5\pi}{4}\right)$, $\left(\frac{5\pi}{4}, 2\pi\right]$."),
     ("2:20-3:20", "Pause and test the derivative at zero, at pi and at two pi.",
      r"$f'(0) = 1 > 0$, $f'(\pi) = -1 < 0$, $f'(2\pi) = 1 > 0$."),
     ("3:20-4:00", "So f increases on the first and the third pieces and decreases on the middle one. Since f is continuous, the two dividing points may also be included in these intervals.",
      r"Increasing in $\left[0, \frac{\pi}{4}\right)$ and $\left(\frac{5\pi}{4}, 2\pi\right]$; decreasing in $\left(\frac{\pi}{4}, \frac{5\pi}{4}\right)$. Note: $\frac{\pi}{4}$ and $\frac{5\pi}{4}$ may be included, by continuity.")],
    [r"$f'(x) = \cos x - \sin x$", "A number line from zero to two pi with two dividing points"],
    [("0:25", "Try it first. Which equation locates the dividing points?", r"$\cos x = \sin x$"),
     ("1:00", r"Solve $\sin x = \cos x$ for $0 \le x \le 2\pi$.", r"$x = \frac{\pi}{4}$ and $x = \frac{5\pi}{4}$"),
     ("2:35", r"What are the signs of $\cos x - \sin x$ at $x = 0$, $\pi$ and $2\pi$?", "Positive, negative, positive.")],
    "Two zeros of the derivative give three intervals, each decided by one test value.",
    [(r"Solve $\tan x = -1$ for $x \in [0, \pi]$.", r"$x = \frac{3\pi}{4}$"),
     (r"For $f(x) = \sin x - x$, what is the sign of $f'$ on $(0, \pi)$?", r"Negative, since $\cos x - 1 < 0$.")],
    "Locates two dividing points of a sum of sine and cosine and states the three intervals.",
)

Q_Q4 = solved(
    "C6-V261", "Solved: Where this Quadratic Turns", "Intervals of increase and decrease of a quadratic", "158",
    "Find where a quadratic function increases and decreases.", "Exercise 6.2 Q4", 2.5,
    [("0:00-0:30", "Find where two x squared minus three x is increasing and where it is decreasing. Pause and try it first.",
      r"$f(x) = 2x^2 - 3x$."),
     ("0:30-1:15", "Differentiate. Pause and find the zero of the derivative.", r"$f'(x) = 4x - 3 = 0$ at $x = \frac{3}{4}$."),
     ("1:15-2:00", "Below three quarters the derivative is negative, above three quarters it is positive.",
      r"$f'(x) < 0$ for $x < \frac{3}{4}$; $f'(x) > 0$ for $x > \frac{3}{4}$."),
     ("2:00-2:30", "So f increases after three quarters and decreases before it.",
      r"Increasing in $\left(\frac{3}{4}, \infty\right)$; decreasing in $\left(-\infty, \frac{3}{4}\right)$.")],
    [r"$f'(x) = 4x - 3$"],
    [("0:25", "Try it first. Where can the behaviour change?", "At the zero of the derivative."),
     ("0:55", r"Solve $4x - 3 = 0$.", r"$x = \frac{3}{4}$")],
    "The sign of a linear derivative changes at its zero.",
    [(r"Where is $f(x) = 3x^2 - 12x$ increasing?", r"In $(2, \infty)$."),
     (r"Where is $f(x) = 5x^2 + 10x$ decreasing?", r"In $(-\infty, -1)$.")],
    "Finds the dividing point of a quadratic and states the two intervals.",
)

Q_Q5 = solved(
    "C6-V262", "Solved: A Cubic with Two Turns", "Intervals of increase and decrease of a cubic", "158",
    "Find the intervals of increase and decrease of a cubic by factorising its derivative.", "Exercise 6.2 Q5", 3.5,
    [("0:00-0:30", "Find where two x cubed minus three x squared minus thirty six x plus seven is increasing and where it is decreasing. Pause and try it first.",
      r"$f(x) = 2x^3 - 3x^2 - 36x + 7$."),
     ("0:30-1:40", "Differentiate and take out six. Pause and factorise the quadratic.",
      r"$f'(x) = 6x^2 - 6x - 36 = 6(x^2 - x - 6) = 6(x - 3)(x + 2)$."),
     ("1:40-2:40", "The zeros are minus two and three. Pause and decide the sign of the derivative on the three intervals.",
      r"$(-\infty, -2)$: positive; $(-2, 3)$: negative; $(3, \infty)$: positive."),
     ("2:40-3:30", "So f is increasing before minus two and after three, and decreasing between.",
      r"Increasing in $(-\infty, -2)$ and $(3, \infty)$; decreasing in $(-2, 3)$.")],
    [r"$f'(x) = 6(x - 3)(x + 2)$", "A number line marked at minus two and three"],
    [("0:25", "Try it first. What will you factorise?", "The derivative."),
     ("1:05", r"Factorise $x^2 - x - 6$.", r"$(x - 3)(x + 2)$"),
     ("2:10", "Give the three signs from left to right.", "Positive, negative, positive.")],
    "Two zeros of the derivative of a cubic give three intervals.",
    [(r"Find the zeros of $f'$ for $f(x) = x^3 - 6x^2$.", r"$x = 0$ and $x = 4$"),
     (r"If $f'(x) = 4(x - 1)(x - 6)$, what is the sign of $f'(3)$?", "Negative.")],
    "Factorises the derivative of a cubic and states its intervals of increase and decrease.",
)

Q_Q6 = solved(
    "C6-V263", "Solved: Five Functions, Strictly", "Intervals of strict increase and decrease of five polynomials", "158",
    "Find the intervals of strict increase and strict decrease of polynomial functions.", "Exercise 6.2 Q6", 8,
    [("0:00-0:40", "Find the intervals in which these five functions are strictly increasing or decreasing. Pause and try them all first.",
      r"(a) $x^2 + 2x - 5$ (b) $10 - 6x - 2x^2$ (c) $-2x^3 - 9x^2 - 12x + 1$ (d) $6 - 9x - x^2$ (e) $(x + 1)^3(x - 3)^3$."),
     ("0:40-1:50", "Part a. The derivative is two x plus two, zero at minus one. Negative before it and positive after it.",
      r"(a) $f'(x) = 2x + 2$: strictly decreasing in $(-\infty, -1)$, strictly increasing in $(-1, \infty)$."),
     ("1:50-3:00", "Part b. Pause, differentiate and watch the negative coefficient.",
      r"(b) $f'(x) = -6 - 4x$, zero at $x = -\frac{3}{2}$: strictly increasing in $\left(-\infty, -\frac{3}{2}\right)$, strictly decreasing in $\left(-\frac{3}{2}, \infty\right)$."),
     ("3:00-4:30", "Part c. The derivative is minus six times x plus one times x plus two. Pause and find the signs, keeping the minus in front.",
      r"(c) $f'(x) = -6(x + 1)(x + 2)$: strictly decreasing in $(-\infty, -2)$ and $(-1, \infty)$, strictly increasing in $(-2, -1)$."),
     ("4:30-5:20", "Part d. The derivative is minus nine minus two x, zero at minus nine by two.",
      r"(d) $f'(x) = -9 - 2x$: strictly increasing in $\left(-\infty, -\frac{9}{2}\right)$, strictly decreasing in $\left(-\frac{9}{2}, \infty\right)$."),
     ("5:20-6:50", "Part e. Use the product rule and take out the common squares. Pause and simplify.",
      r"(e) $f'(x) = 3(x + 1)^2(x - 3)^3 + 3(x + 1)^3(x - 3)^2 = 6(x + 1)^2(x - 3)^2(x - 1)$."),
     ("6:50-8:00", "The squares are never negative, so the sign is that of x minus one. The derivative vanishes at minus one and at three only as single points. So the function is strictly decreasing up to one and strictly increasing after one.",
      r"(e) strictly decreasing in $(-\infty, 1)$, strictly increasing in $(1, \infty)$.")],
    [r"$f'(x) = -6(x + 1)(x + 2)$ for part (c)", r"$f'(x) = 6(x + 1)^2(x - 3)^2(x - 1)$ for part (e)"],
    [("0:35", "Try all five first. What do you compute for each?", "The derivative, its zeros and its sign between them."),
     ("2:10", r"Differentiate $10 - 6x - 2x^2$ and find the zero.", r"$-6 - 4x$, zero at $x = -\frac{3}{2}$."),
     ("3:30", r"On which interval is $-6(x + 1)(x + 2)$ positive?", r"$(-2, -1)$"),
     ("6:00", r"Take out the common factors of $3(x + 1)^2(x - 3)^3 + 3(x + 1)^3(x - 3)^2$.", r"$6(x + 1)^2(x - 3)^2(x - 1)$")],
    "Factorise the derivative fully; squared factors do not change the sign.",
    [(r"Where is $f(x) = x^2 + 8x$ strictly increasing?", r"In $(-4, \infty)$."),
     (r"If $f'(x) = (x - 2)^2(x - 9)$, on which side of $9$ is $f$ strictly increasing?", r"To the right, in $(9, \infty)$."),
     (r"If $f'(x) = -3(x - 1)(x - 4)$, on which interval is $f$ strictly increasing?", r"$(1, 4)$")],
    "Works through five polynomials, ending with a product of cubes whose derivative contains two squared factors.",
)

Q_Q7 = solved(
    "C6-V264", "Solved: A Logarithm Minus a Fraction", "Showing that an expression with a logarithm increases on its domain", "158",
    "Show that a function with a logarithm and a rational term is increasing on its domain.", "Exercise 6.2 Q7", 3.5,
    [("0:00-0:30", "Show that y equals log of one plus x, minus two x over two plus x, is increasing for x greater than minus one. Pause and try it first.",
      r"$y = \log(1 + x) - \frac{2x}{2 + x}$, $x > -1$."),
     ("0:30-1:30", "Differentiate each term. The quotient rule gives four over two plus x, all squared.",
      r"$\frac{dy}{dx} = \frac{1}{1 + x} - \frac{4}{(2 + x)^2}$."),
     ("1:30-2:30", "Pause and combine these into a single fraction.",
      r"$\frac{dy}{dx} = \frac{(2 + x)^2 - 4(1 + x)}{(1 + x)(2 + x)^2} = \frac{x^2}{(1 + x)(2 + x)^2}$."),
     ("2:30-3:30", "For x above minus one, one plus x is positive and the square below is positive. The top is never negative, and it is zero only at x equal to zero. So y is increasing throughout its domain.",
      r"$\frac{dy}{dx} \ge 0$ for $x > -1$, zero only at $x = 0$; $y$ is increasing.")],
    [r"$\frac{dy}{dx} = \frac{x^2}{(1 + x)(2 + x)^2}$"],
    [("0:25", "Try it first. What must you show about the derivative?", r"That it is not negative for any $x > -1$."),
     ("1:50", r"Combine $\frac{1}{1 + x} - \frac{4}{(2 + x)^2}$ into one fraction.", r"$\frac{x^2}{(1 + x)(2 + x)^2}$")],
    "A single fraction shows the sign of every factor.",
    [(r"Combine $\frac{1}{1 + x} - \frac{1}{2 + x}$ into one fraction.", r"$\frac{1}{(1 + x)(2 + x)}$"),
     (r"What is the sign of $\frac{x^2}{(x + 3)(x + 5)^2}$ for $x > -3$, $x \ne 0$?", "Positive.")],
    "Turns the derivative into one fraction whose sign is evident on the domain.",
)

Q_Q8 = solved(
    "C6-V265", "Solved: A Squared Product", "Values of x for which a squared quadratic expression increases", "158",
    "Find where the square of a quadratic expression is increasing.", "Exercise 6.2 Q8", 3.5,
    [("0:00-0:30", "Find the values of x for which y equals x times x minus two, all squared, is increasing. Pause and try it first.",
      r"$y = [x(x - 2)]^2$."),
     ("0:30-1:30", "Use the chain rule. Pause and write the derivative in factors.",
      r"$\frac{dy}{dx} = 2(x^2 - 2x)(2x - 2) = 4x(x - 1)(x - 2)$."),
     ("1:30-2:50", "The zeros are zero, one and two. Pause and find the sign on the four intervals.",
      r"$(-\infty, 0)$: negative; $(0, 1)$: positive; $(1, 2)$: negative; $(2, \infty)$: positive."),
     ("2:50-3:30", "So y increases between zero and one and again beyond two. Since y is continuous, the dividing points may be included.",
      r"Increasing for $0 < x < 1$ and $x > 2$, that is on $[0, 1]$ and on $[2, \infty)$.")],
    [r"$\frac{dy}{dx} = 4x(x - 1)(x - 2)$"],
    [("0:25", "Try it first. Which rule differentiates the square?", "The chain rule."),
     ("0:55", r"Factorise $2(x^2 - 2x)(2x - 2)$.", r"$4x(x - 1)(x - 2)$"),
     ("2:00", r"On which of the four intervals is $4x(x - 1)(x - 2)$ positive?", r"$(0, 1)$ and $(2, \infty)$")],
    "Three zeros of the derivative give four intervals whose signs alternate here.",
    [(r"Find the zeros of the derivative of $y = (x^2 - 6x)^2$.", r"$x = 0$, $3$ and $6$"),
     (r"Is $y = (x^2 - 6x)^2$ increasing or decreasing on $(0, 3)$?", "Increasing.")],
    "Differentiates a squared quadratic, finds three zeros and states where the function increases.",
)

Q_Q9 = solved(
    "C6-V266", "Solved: A Trigonometric Quotient", "Increase of a function made of sine, cosine and the angle", "158",
    "Prove that a trigonometric quotient minus the angle is increasing on the first quadrant.", "Exercise 6.2 Q9", 4,
    [("0:00-0:30", "Prove that y equals four sine theta over two plus cos theta, minus theta, is increasing from zero to pi by two. Pause and try it first.",
      r"$y = \frac{4\sin\theta}{2 + \cos\theta} - \theta$ on $\left[0, \frac{\pi}{2}\right]$."),
     ("0:30-1:30", "Apply the quotient rule. The top of the new fraction has a sine squared and a cos squared.",
      r"$\frac{dy}{d\theta} = \frac{4\cos\theta(2 + \cos\theta) + 4\sin^2\theta}{(2 + \cos\theta)^2} - 1 = \frac{8\cos\theta + 4}{(2 + \cos\theta)^2} - 1$."),
     ("1:30-2:40", "Pause. Take the one inside the fraction and factorise the new numerator.",
      r"$\frac{dy}{d\theta} = \frac{4\cos\theta - \cos^2\theta}{(2 + \cos\theta)^2} = \frac{\cos\theta(4 - \cos\theta)}{(2 + \cos\theta)^2}$."),
     ("2:40-3:25", "Pause and read the sign of each factor inside the first quadrant.",
      r"On $\left(0, \frac{\pi}{2}\right)$: $\cos\theta > 0$, $4 - \cos\theta > 0$, $(2 + \cos\theta)^2 > 0$."),
     ("3:25-4:00", "The derivative is positive inside, and y is continuous at both ends. So y is increasing on the closed interval from zero to pi by two.",
      r"$\frac{dy}{d\theta} > 0$ on $\left(0, \frac{\pi}{2}\right)$; $y$ is increasing in $\left[0, \frac{\pi}{2}\right]$.")],
    [r"$\frac{dy}{d\theta} = \frac{\cos\theta(4 - \cos\theta)}{(2 + \cos\theta)^2}$"],
    [("0:25", "Try it first. Which rule and which identity will you need?", r"The quotient rule and $\sin^2\theta + \cos^2\theta = 1$."),
     ("1:45", r"Simplify $\frac{8\cos\theta + 4}{(2 + \cos\theta)^2} - 1$.", r"$\frac{\cos\theta(4 - \cos\theta)}{(2 + \cos\theta)^2}$"),
     ("2:55", r"What is the sign of each factor on $\left(0, \frac{\pi}{2}\right)$?", "All are positive.")],
    "Combine with the constant before factorising; then each factor has a clear sign.",
    [(r"Differentiate $\frac{\sin\theta}{2 + \cos\theta}$.", r"$\frac{2\cos\theta + 1}{(2 + \cos\theta)^2}$"),
     (r"What is the sign of $5 - \cos\theta$ for a real $\theta$?", "Positive.")],
    "Differentiates a trigonometric quotient, factorises the derivative and reads its sign on the first quadrant.",
)

Q_Q10 = solved(
    "C6-V267", "Solved: The Logarithm Increases", "Increase of the logarithmic function on the positive reals", "159",
    "Prove that the logarithmic function is increasing for positive inputs.", "Exercise 6.2 Q10", 2,
    [("0:00-0:30", "Prove that the logarithmic function is increasing from zero to infinity. Pause and try it first.",
      r"$f(x) = \log x$, $x > 0$."),
     ("0:30-1:05", "Pause and write the derivative.", r"$f(x) = \log x$."),
     ("1:05-1:35", "The derivative is one over x. For a positive x this is positive.", r"$f'(x) = \frac{1}{x} > 0$ for $x > 0$."),
     ("1:35-2:00", "So the logarithmic function is increasing on the interval from zero to infinity.",
      r"$\log x$ is increasing on $(0, \infty)$.")],
    [r"$f'(x) = \frac{1}{x}$"],
    [("0:25", "Try it first. What would you have to show about the derivative to prove this?", r"That it is positive at every $x$ in $(0, \infty)$."),
     ("1:00", r"Differentiate $\log x$.", r"$\frac{1}{x}$")],
    "A positive derivative throughout the domain proves the increase.",
    [(r"Is $f(x) = \log(x - 4)$ increasing on $(4, \infty)$?", "Yes."),
     (r"Is $f(x) = -\log x$ increasing or decreasing on $(0, \infty)$?", "Decreasing.")],
    "Shows that the logarithm increases because its derivative is positive on its domain.",
)

Q_Q11 = solved(
    "C6-V268", "Solved: Neither Way on a Short Interval", "Showing that a quadratic is neither strictly increasing nor decreasing", "159",
    "Prove that a quadratic is neither strictly increasing nor strictly decreasing on an interval.", "Exercise 6.2 Q11", 3,
    [("0:00-0:30", "Prove that x squared minus x plus one is neither strictly increasing nor decreasing from minus one to one. Pause and try it first.",
      r"$f(x) = x^2 - x + 1$ on $(-1, 1)$."),
     ("0:30-1:20", "Differentiate. Pause and find where the derivative changes sign.",
      r"$f'(x) = 2x - 1$, zero at $x = \frac{1}{2}$."),
     ("1:20-2:10", "Before one half the derivative is negative and after it the derivative is positive.",
      r"$f'(x) < 0$ on $\left(-1, \frac{1}{2}\right)$; $f'(x) > 0$ on $\left(\frac{1}{2}, 1\right)$."),
     ("2:10-3:00", "So f is strictly decreasing on the first part and strictly increasing on the second. Therefore it is neither on the whole interval.",
      r"Neither strictly increasing nor strictly decreasing on $(-1, 1)$.")],
    [r"$f'(x) = 2x - 1$"],
    [("0:25", "Try it first. What would you have to find to disprove both properties?", "A part where the function falls and a part where it rises."),
     ("0:55", r"Where is $2x - 1 = 0$, and is that point inside $(-1, 1)$?", r"At $x = \frac{1}{2}$, which is inside.")],
    "A change of sign of the derivative inside the interval settles the matter.",
    [(r"At which point does the derivative of $x^2 - 3x$ change sign?", r"At $x = \frac{3}{2}$."),
     (r"Is $f(x) = x^2 - 3x$ strictly increasing on $(0, 3)$?", "No.")],
    "Finds the sign change of the derivative inside the interval and concludes that neither strict property holds.",
)

Q_Q12 = solved(
    "C6-V269", "Solved: Which Functions Decrease?", "Testing four trigonometric functions for decrease on the first quadrant", "159",
    "Identify every function in a list that decreases on the first quadrant.", "Exercise 6.2 Q12", 4,
    [("0:00-0:30", "Which of cos x, cos two x, cos three x and tan x are decreasing from zero to pi by two? Pause and test each one.",
      r"(A) $\cos x$ (B) $\cos 2x$ (C) $\cos 3x$ (D) $\tan x$ on $\left(0, \frac{\pi}{2}\right)$."),
     ("0:30-1:30", "For cos x the derivative is minus sine x. Pause and do cos two x yourself, watching the range of two x.",
      r"(A) $-\sin x < 0$. (B) $-2\sin 2x < 0$ since $2x \in (0, \pi)$."),
     ("1:30-2:50", "For cos three x the angle three x runs up to three pi by two. Pause and decide whether the sign stays the same.",
      r"(C) $-3\sin 3x < 0$ on $\left(0, \frac{\pi}{3}\right)$ but $> 0$ on $\left(\frac{\pi}{3}, \frac{\pi}{2}\right)$."),
     ("2:50-3:30", "The derivative of tan x is sec squared x, which is positive. So tan x increases.",
      r"(D) $\sec^2 x > 0$."),
     ("3:30-4:00", "Two of the options are correct, A and B. Always test every option.",
      "Correct: (A) and (B).")],
    [r"$-\sin x$, $-2\sin 2x$, $-3\sin 3x$, $\sec^2 x$"],
    [("0:25", "Try it first. May more than one option be correct?", "Yes, every option must be tested."),
     ("1:00", r"What is the sign of $-2\sin 2x$ on $\left(0, \frac{\pi}{2}\right)$?", "Negative."),
     ("2:05", r"Does $-3\sin 3x$ keep one sign on $\left(0, \frac{\pi}{2}\right)$?", r"No, it changes at $x = \frac{\pi}{3}$.")],
    "Track the range of the inner angle before judging the sign.",
    [(r"Is $\sin 2x$ decreasing on $\left(\frac{\pi}{4}, \frac{\pi}{2}\right)$?", r"Yes, since $2\cos 2x < 0$ there."),
     (r"Is $\cot x$ increasing or decreasing on $\left(0, \frac{\pi}{2}\right)$?", "Decreasing.")],
    "Tests four functions on the first quadrant and finds that two of them decrease.",
)

Q_Q13 = solved(
    "C6-V270", "Solved: A Hundredth Power Plus Sine", "Ruling out decrease on three intervals", "159",
    "Decide on which given intervals a function is decreasing by bounding its derivative.", "Exercise 6.2 Q13", 4,
    [("0:00-0:30", "On which of these intervals is x to the hundred plus sine x minus one decreasing: zero to one, pi by two to pi, zero to pi by two, or none of these? Pause and try it first.",
      r"$f(x) = x^{100} + \sin x - 1$: (A) $(0, 1)$ (B) $\left(\frac{\pi}{2}, \pi\right)$ (C) $\left(0, \frac{\pi}{2}\right)$ (D) None of these."),
     ("0:30-1:00", "Differentiate.", r"$f'(x) = 100x^{99} + \cos x$."),
     ("1:00-1:50", "Pause and decide the sign on zero to one. Notice that one is less than pi by two.",
      r"On $(0, 1)$: $100x^{99} > 0$ and $\cos x > 0$, so $f'(x) > 0$."),
     ("1:50-3:00", "From pi by two to pi cos x is negative, but never below minus one. Pause and compare it with the power term.",
      r"On $\left(\frac{\pi}{2}, \pi\right)$: $100x^{99} > 100$ and $\cos x > -1$, so $f'(x) > 0$."),
     ("3:00-4:00", "On zero to pi by two both terms are positive again. The function increases on all three intervals, so the answer is D.",
      r"On $\left(0, \frac{\pi}{2}\right)$: $f'(x) > 0$. Answer: (D).")],
    [r"$f'(x) = 100x^{99} + \cos x$"],
    [("0:25", "Try it first. What do you need for the function to decrease?", "A negative derivative."),
     ("1:10", r"What is the sign of $100x^{99} + \cos x$ on $(0, 1)$?", "Positive."),
     ("2:15", r"On $\left(\frac{\pi}{2}, \pi\right)$, which is larger in size, $100x^{99}$ or $\cos x$?", r"$100x^{99}$, which exceeds $100$.")],
    "A large positive term outweighs a cosine, which is never below minus one.",
    [(r"What is the sign of $8x^7 + \cos x$ on $(0, 1)$?", "Positive."),
     (r"Is $f(x) = x^{50} + x$ increasing or decreasing on $(0, 1)$?", "Increasing.")],
    "Bounds the two terms of a derivative to show that the function decreases on none of the listed intervals.",
)

Q_Q14 = solved(
    "C6-V271", "Solved: Choosing the Constant a", "Values of a constant that make a quadratic increase on an interval", "159",
    "Find all values of a constant for which a quadratic increases on a closed interval.", "Exercise 6.2 Q14", 3.5,
    [("0:00-0:30", "For what values of a is x squared plus a x plus one increasing on the closed interval from one to two? Pause and try it first.",
      r"$f(x) = x^2 + ax + 1$ on $[1, 2]$."),
     ("0:30-1:20", "The derivative is two x plus a. Pause and find the range of this expression when x is between one and two.",
      r"$f'(x) = 2x + a$; for $x \in (1, 2)$, $2 + a < 2x + a < 4 + a$."),
     ("1:20-2:20", "We need the derivative to be at least zero inside the interval. Pause and write the condition.",
      r"$f'(x) \ge 0$ on $(1, 2)$ exactly when $2 + a \ge 0$."),
     ("2:20-3:30", "So a is at least minus two. At a equal to minus two the derivative is two x minus two, positive inside, so this value works. Below minus two the function falls near one.",
      r"$a \ge -2$.")],
    [r"$f'(x) = 2x + a$", r"$2 + a \ge 0$"],
    [("0:25", "Try it first. Which condition on the derivative do you need?", r"$f'(x) \ge 0$ on $(1, 2)$."),
     ("0:55", r"Between which values does $2x + a$ lie for $1 < x < 2$?", r"Between $2 + a$ and $4 + a$."),
     ("1:50", "Write the condition on $a$.", r"$2 + a \ge 0$")],
    "The smallest value of the derivative on the interval controls the constant.",
    [(r"For which $b$ is $f(x) = x^2 + bx$ increasing on $[2, 5]$?", r"$b \ge -4$"),
     (r"For which $b$ is $f(x) = x^2 + bx$ decreasing on $[0, 3]$?", r"$b \le -6$")],
    "Finds the least admissible constant from the smallest value of the derivative on the interval.",
)

Q_Q15 = solved(
    "C6-V272", "Solved: x Plus Its Reciprocal", "Increase of x plus its reciprocal away from the middle interval", "159",
    "Prove that a number plus its reciprocal increases on any interval disjoint from the closed interval from minus one to one.", "Exercise 6.2 Q15", 3,
    [("0:00-0:30", "Let I be any interval disjoint from the closed interval from minus one to one. Prove that x plus one over x is increasing on I. Pause and try it first.",
      r"$f(x) = x + \frac{1}{x}$ on $I$, where $I$ is disjoint from $[-1, 1]$."),
     ("0:30-1:20", "Zero is not in I, so f is differentiable there. Pause and write the derivative as one fraction.",
      r"$f'(x) = 1 - \frac{1}{x^2} = \frac{x^2 - 1}{x^2}$."),
     ("1:20-2:20", "What does disjoint from minus one to one tell us about a point of I? Pause and answer.",
      r"For $x \in I$: $x < -1$ or $x > 1$, so $x^2 > 1$."),
     ("2:20-3:00", "So the top and bottom are both positive, the derivative is positive throughout I, and f is increasing on I.",
      r"$f'(x) > 0$ on $I$; $f$ is increasing on $I$.")],
    [r"$f'(x) = \frac{x^2 - 1}{x^2}$"],
    [("0:25", "Try it first. What would you have to show about the derivative on $I$?", r"That $f'(x)$ exists and is positive at every point of $I$."),
     ("0:55", r"Write $1 - \frac{1}{x^2}$ as one fraction.", r"$\frac{x^2 - 1}{x^2}$"),
     ("1:45", r"If $x \in I$, what can you say about $x^2$?", r"$x^2 > 1$")],
    "The condition on the interval is exactly what makes the derivative positive.",
    [(r"Is $f(x) = x - \frac{1}{x}$ increasing for $x > 0$?", r"Yes, since $f'(x) = 1 + \frac{1}{x^2} > 0$."),
     (r"For $f(x) = x + \frac{25}{x}$, for which positive $x$ is $f'(x) > 0$?", r"$x > 5$")],
    "Uses the condition that the interval avoids minus one to one to fix the sign of the derivative.",
)

Q_Q16 = solved(
    "C6-V273", "Solved: Logarithm of Sine", "Increase and decrease of the logarithm of sine", "159",
    "Prove where the logarithm of sine increases and decreases.", "Exercise 6.2 Q16", 2.5,
    [("0:00-0:30", "Prove that log sine x is increasing from zero to pi by two and decreasing from pi by two to pi. Pause and try it first.",
      r"$f(x) = \log \sin x$."),
     ("0:30-1:15", "On zero to pi sine is positive, so the logarithm is defined. Pause and differentiate.",
      r"$f'(x) = \frac{\cos x}{\sin x} = \cot x$."),
     ("1:15-2:00", "Cot x is positive in the first quadrant and negative in the second.",
      r"$\cot x > 0$ on $\left(0, \frac{\pi}{2}\right)$; $\cot x < 0$ on $\left(\frac{\pi}{2}, \pi\right)$."),
     ("2:00-2:30", "So f increases on the first interval and decreases on the second.",
      r"Increasing on $\left(0, \frac{\pi}{2}\right)$; decreasing on $\left(\frac{\pi}{2}, \pi\right)$.")],
    [r"$f'(x) = \cot x$"],
    [("0:25", r"Try it first. Where is the function defined between $0$ and $\pi$?", r"Everywhere in $(0, \pi)$, since $\sin x > 0$."),
     ("0:55", r"Differentiate $\log \sin x$.", r"$\cot x$")],
    "The logarithm of a function has derivative equal to the derivative of the function divided by the function.",
    [(r"Differentiate $\log(x^2 + 1)$.", r"$\frac{2x}{x^2 + 1}$"),
     (r"What is the sign of $\cot x$ on $\left(\pi, \frac{3\pi}{2}\right)$?", "Positive.")],
    "Reduces the derivative of the logarithm of sine to the cotangent and reads its sign.",
)

Q_Q17 = solved(
    "C6-V274", "Solved: Logarithm of the Size of Cosine", "Behaviour of the logarithm of the modulus of cosine", "159",
    "Prove where the logarithm of the modulus of cosine decreases and increases.", "Exercise 6.2 Q17", 3,
    [("0:00-0:30", "Prove that log of mod cos x is decreasing from zero to pi by two and increasing from three pi by two to two pi. Pause and try it first.",
      r"$f(x) = \log |\cos x|$."),
     ("0:30-1:20", "Where cos x is not zero, the derivative of log mod u is u dash over u. Pause and apply this.",
      r"$f'(x) = \frac{-\sin x}{\cos x} = -\tan x$."),
     ("1:20-2:10", "In the first quadrant tan x is positive. Pause and conclude.",
      r"On $\left(0, \frac{\pi}{2}\right)$: $f'(x) = -\tan x < 0$."),
     ("2:10-3:00", "In the fourth quadrant tan x is negative, so the derivative is positive. This gives both claims.",
      r"On $\left(\frac{3\pi}{2}, 2\pi\right)$: $-\tan x > 0$. Decreasing, then increasing.")],
    [r"$f'(x) = -\tan x$"],
    [("0:25", "Try it first. At which points is the function not defined?", r"Where $\cos x = 0$."),
     ("0:55", r"Differentiate $\log |\cos x|$.", r"$-\tan x$"),
     ("1:40", r"What is the sign of $f'(x) = -\tan x$ on $\left(0, \frac{\pi}{2}\right)$, and what does it prove?",
      r"$\tan x > 0$ there, so $f'(x) < 0$, which proves that $f$ is decreasing.")],
    "The modulus does not change the form of the logarithmic derivative.",
    [(r"What is the sign of $\tan x$ on $\left(\frac{\pi}{2}, \pi\right)$?", "Negative."),
     (r"Differentiate $\log |\sin x|$ where $\sin x \ne 0$.", r"$\cot x$")],
    "Differentiates the logarithm of the modulus of cosine and uses the sign of the tangent in two quadrants.",
)

Q_Q18 = solved(
    "C6-V275", "Solved: A Cubic with a Flat Spot", "Increase of a cubic whose derivative vanishes once", "159",
    "Prove that a cubic whose derivative is a multiple of a square is increasing on the real line.", "Exercise 6.2 Q18", 2.5,
    [("0:00-0:30", "Prove that x cubed minus three x squared plus three x minus one hundred is increasing on the whole line. Pause and try it first.",
      r"$f(x) = x^3 - 3x^2 + 3x - 100$."),
     ("0:30-1:15", "Differentiate. Pause and factorise.", r"$f'(x) = 3x^2 - 6x + 3 = 3(x - 1)^2$."),
     ("1:15-2:00", "A square is never negative, so the derivative is at least zero for every real x. It is zero only at one.",
      r"$f'(x) \ge 0$ for all $x$; $f'(x) = 0$ only at $x = 1$."),
     ("2:00-2:30", "By the derivative test f is increasing on the whole line.", r"$f$ is increasing in $\mathbf{R}$.")],
    [r"$f'(x) = 3(x - 1)^2$"],
    [("0:25", "Try it first. Which sign of the derivative do you need?", "Never negative."),
     ("0:55", r"Factorise $3x^2 - 6x + 3$.", r"$3(x - 1)^2$")],
    "A derivative that is a multiple of a square gives increase, even though it vanishes once.",
    [(r"Is $f(x) = x^3 + 6x^2 + 12x$ increasing on $\mathbf{R}$?", r"Yes, since $f'(x) = 3(x + 2)^2 \ge 0$."),
     (r"At how many points is the derivative of $x^3 - 9x^2 + 27x$ zero?", r"At one point, $x = 3$.")],
    "Shows increase of a cubic whose derivative is three times a square.",
)

Q_Q19 = solved(
    "C6-V276", "Solved: A Square Times a Decaying Exponential", "Interval of increase of a product with a decaying exponential", "159",
    "Find the interval on which a product of a square and a decaying exponential increases.", "Exercise 6.2 Q19", 3,
    [("0:00-0:30", "In which interval is x squared times e to the minus x increasing: the whole line, minus two to zero, two to infinity, or zero to two? Pause and try it first.",
      r"$y = x^2 e^{-x}$: (A) $(-\infty, \infty)$ (B) $(-2, 0)$ (C) $(2, \infty)$ (D) $(0, 2)$."),
     ("0:30-1:20", "Use the product rule. Pause and take out the common factors.",
      r"$\frac{dy}{dx} = 2xe^{-x} - x^2 e^{-x} = x(2 - x)e^{-x}$."),
     ("1:20-2:20", "The exponential is always positive. Pause and find where x times two minus x is positive.",
      r"$x(2 - x) > 0$ exactly when $0 < x < 2$."),
     ("2:20-3:00", "So y increases on the interval from zero to two, which is option D.", r"Answer: (D) $(0, 2)$.")],
    [r"$\frac{dy}{dx} = x(2 - x)e^{-x}$"],
    [("0:25", "Try it first. Which factor of the derivative can never change sign?", r"$e^{-x}$"),
     ("0:55", r"Factorise $2xe^{-x} - x^2 e^{-x}$.", r"$x(2 - x)e^{-x}$"),
     ("1:45", r"Where is $x(2 - x) > 0$?", r"On $(0, 2)$.")],
    "Drop the positive exponential and judge the remaining factors.",
    [(r"Differentiate $xe^{-x}$.", r"$(1 - x)e^{-x}$"),
     (r"On which interval is $xe^{-x}$ increasing?", r"$(-\infty, 1)$")],
    "Factorises the derivative of a product with a decaying exponential and finds the interval of increase.",
)

# ------------------------------------------------------------------ questions
UNION = "solve_univariate_inequality(%s, x, relational=False) == %s"

QUESTIONS = [
    # solved examples
    q(qid="eg7", kind="example", page=153, level="easy", video=Q_EG7,
      question=r"Show that the function given by $f(x) = 7x - 3$ is increasing on $\mathbf{R}$.",
      steps=[r"Let $x_1$ and $x_2$ be any two numbers in $\mathbf{R}$ with $x_1 < x_2$.",
             r"Multiplying by the positive number $7$ keeps the order: $7x_1 < 7x_2$.",
             r"Subtracting $3$ keeps the order: $7x_1 - 3 < 7x_2 - 3$, that is, $f(x_1) < f(x_2)$.",
             r"So $x_1 < x_2 \Rightarrow f(x_1) < f(x_2)$ for all $x_1, x_2 \in \mathbf{R}$."],
      answer=r"By the definition, $f$ is strictly increasing on $\mathbf{R}$, and therefore increasing on $\mathbf{R}$.",
      verify=["diff(7*x - 3, x) == 7", "7*(-2) - 3 < 7*5 - 3"]),
    q(qid="eg8", kind="example", page=154, level="easy", video=Q_EG8,
      question=r"Show that the function $f$ given by" "\n"
               r"$f(x) = x^3 - 3x^2 + 4x$, $x \in \mathbf{R}$" "\n"
               r"is increasing on $\mathbf{R}$.",
      steps=[r"$f'(x) = 3x^2 - 6x + 4$.",
             r"Complete the square: $f'(x) = 3(x^2 - 2x + 1) + 1 = 3(x - 1)^2 + 1$.",
             r"Since $(x - 1)^2 \ge 0$, we get $f'(x) \ge 1 > 0$ in every interval of $\mathbf{R}$."],
      answer=r"$f'(x) = 3(x - 1)^2 + 1 > 0$ for all real $x$, so $f$ is increasing on $\mathbf{R}$.",
      verify=["eq(diff(x**3 - 3*x**2 + 4*x, x), 3*(x - 1)**2 + 1)", "minimum(3*(x - 1)**2 + 1, x) == 1"]),
    q(qid="eg9", kind="example", page=154, level="medium", video=Q_EG9, s_diagram=D_EG9,
      question=r"Prove that the function given by $f(x) = \cos x$ is" "\n"
               r"(a) decreasing in $(0, \pi)$" "\n"
               r"(b) increasing in $(\pi, 2\pi)$, and" "\n"
               r"(c) neither increasing nor decreasing in $(0, 2\pi)$.",
      steps=[r"$f'(x) = -\sin x$.",
             r"(a) For each $x \in (0, \pi)$ we have $\sin x > 0$, so $f'(x) < 0$. Hence $f$ is decreasing in $(0, \pi)$.",
             r"(b) For each $x \in (\pi, 2\pi)$ we have $\sin x < 0$, so $f'(x) > 0$. Hence $f$ is increasing in $(\pi, 2\pi)$.",
             r"(c) By (a) and (b), $f$ falls on one part of $(0, 2\pi)$ and rises on another. For instance $\cos\frac{\pi}{2} = 0 > \cos \pi = -1$, while $\cos \pi = -1 < \cos\frac{3\pi}{2} = 0$."],
      answer=r"$\cos x$ is decreasing in $(0, \pi)$, increasing in $(\pi, 2\pi)$ and neither increasing nor decreasing in $(0, 2\pi)$.",
      verify=["diff(cos(x), x) == -sin(x)", "sin(pi/2) > 0 and sin(3*pi/2) < 0",
              "cos(pi/2) > cos(pi) and cos(pi) < cos(3*pi/2)"]),
    q(qid="eg10", kind="example", page=155, level="easy", video=Q_EG10, s_diagram=D_EG10,
      question=r"Find the intervals in which the function $f$ given by $f(x) = x^2 - 4x + 6$ is" "\n"
               "(a) increasing\n"
               "(b) decreasing",
      steps=[r"$f'(x) = 2x - 4$.",
             r"$f'(x) = 0$ gives $x = 2$. The point $x = 2$ divides the real line into the disjoint intervals $(-\infty, 2)$ and $(2, \infty)$.",
             r"In $(-\infty, 2)$, $f'(x) = 2x - 4 < 0$, so $f$ is decreasing there.",
             r"In $(2, \infty)$, $f'(x) > 0$, so $f$ is increasing there."],
      answer=r"(a) $f$ is increasing in $(2, \infty)$. (b) $f$ is decreasing in $(-\infty, 2)$.",
      verify=[UNION % ("diff(x**2 - 4*x + 6, x) > 0", "Interval.open(2, oo)"),
              UNION % ("diff(x**2 - 4*x + 6, x) < 0", "Interval.open(-oo, 2)")]),
    q(qid="eg11", kind="example", page=155, level="medium", video=Q_EG11, s_diagram=D_EG11,
      question=r"Find the intervals in which the function $f$ given by $f(x) = 4x^3 - 6x^2 - 72x + 30$ is" "\n"
               "(a) increasing\n"
               "(b) decreasing.",
      steps=[r"$f'(x) = 12x^2 - 12x - 72 = 12(x^2 - x - 6) = 12(x - 3)(x + 2)$.",
             r"$f'(x) = 0$ gives $x = -2, 3$. These points divide the real line into $(-\infty, -2)$, $(-2, 3)$ and $(3, \infty)$.",
             r"In $(-\infty, -2)$: the signs of $(x - 3)(x + 2)$ are $(-)(-)$, so $f'(x) > 0$ and $f$ is increasing.",
             r"In $(-2, 3)$: the signs are $(-)(+)$, so $f'(x) < 0$ and $f$ is decreasing.",
             r"In $(3, \infty)$: the signs are $(+)(+)$, so $f'(x) > 0$ and $f$ is increasing.",
             r"On the whole of $\mathbf{R}$, $f$ is therefore neither increasing nor decreasing."],
      answer=r"(a) $f$ is increasing in $(-\infty, -2)$ and in $(3, \infty)$. (b) $f$ is decreasing in $(-2, 3)$.",
      verify=[UNION % ("diff(4*x**3 - 6*x**2 - 72*x + 30, x) > 0", "Union(Interval.open(-oo, -2), Interval.open(3, oo))"),
              UNION % ("diff(4*x**3 - 6*x**2 - 72*x + 30, x) < 0", "Interval.open(-2, 3)")]),
    q(qid="eg12", kind="example", page=156, level="medium", video=Q_EG12, s_diagram=D_EG12,
      question=r"Find intervals in which the function given by $f(x) = \sin 3x$, $x \in \left[0, \frac{\pi}{2}\right]$ is" "\n"
               "(a) increasing\n"
               "(b) decreasing.",
      steps=[r"$f'(x) = 3\cos 3x$.",
             r"$f'(x) = 0$ gives $\cos 3x = 0$. As $x \in \left[0, \frac{\pi}{2}\right]$ implies $3x \in \left[0, \frac{3\pi}{2}\right]$, we get $3x = \frac{\pi}{2}, \frac{3\pi}{2}$, so $x = \frac{\pi}{6}$ and $\frac{\pi}{2}$.",
             r"The point $x = \frac{\pi}{6}$ divides the interval into $\left[0, \frac{\pi}{6}\right)$ and $\left(\frac{\pi}{6}, \frac{\pi}{2}\right]$.",
             r"For $x \in \left[0, \frac{\pi}{6}\right)$: $0 \le 3x < \frac{\pi}{2}$, so $f'(x) > 0$.",
             r"For $x \in \left(\frac{\pi}{6}, \frac{\pi}{2}\right)$: $\frac{\pi}{2} < 3x < \frac{3\pi}{2}$, so $f'(x) < 0$.",
             r"So $f$ is increasing in $\left[0, \frac{\pi}{6}\right)$ and decreasing in $\left(\frac{\pi}{6}, \frac{\pi}{2}\right)$.",
             r"$f$ is also continuous at $x = 0$, $x = \frac{\pi}{6}$ and $x = \frac{\pi}{2}$, so by the derivative test these points may be included."],
      answer=r"(a) $f$ is increasing on $\left[0, \frac{\pi}{6}\right]$. (b) $f$ is decreasing on $\left[\frac{\pi}{6}, \frac{\pi}{2}\right]$.",
      verify=["solveset(diff(sin(3*x), x), x, Interval(0, pi/2)) == FiniteSet(pi/6, pi/2)",
              "diff(sin(3*x), x).subs(x, pi/12) > 0", "diff(sin(3*x), x).subs(x, pi/3) < 0"]),
    q(qid="eg13", kind="example", page=157, level="medium", video=Q_EG13, s_diagram=D_EG13,
      question=r"Find the intervals in which the function $f$ given by" "\n"
               r"$f(x) = \sin x + \cos x$, $0 \le x \le 2\pi$" "\n"
               "is increasing or decreasing.",
      steps=[r"$f'(x) = \cos x - \sin x$.",
             r"$f'(x) = 0$ gives $\sin x = \cos x$, so $x = \frac{\pi}{4}, \frac{5\pi}{4}$ since $0 \le x \le 2\pi$.",
             r"These points divide $[0, 2\pi]$ into the disjoint intervals $\left[0, \frac{\pi}{4}\right)$, $\left(\frac{\pi}{4}, \frac{5\pi}{4}\right)$ and $\left(\frac{5\pi}{4}, 2\pi\right]$.",
             r"$f'(x) > 0$ for $x \in \left[0, \frac{\pi}{4}\right) \cup \left(\frac{5\pi}{4}, 2\pi\right]$, so $f$ is increasing in each of these two intervals.",
             r"$f'(x) < 0$ for $x \in \left(\frac{\pi}{4}, \frac{5\pi}{4}\right)$, so $f$ is decreasing there.",
             r"Since $f$ is continuous, the dividing points $\frac{\pi}{4}$ and $\frac{5\pi}{4}$ may also be included in these intervals."],
      answer=r"$f$ is increasing in $\left[0, \frac{\pi}{4}\right)$ and in $\left(\frac{5\pi}{4}, 2\pi\right]$, and decreasing in $\left(\frac{\pi}{4}, \frac{5\pi}{4}\right)$.",
      verify=["solveset(cos(x) - sin(x), x, Interval(0, 2*pi)) == FiniteSet(pi/4, 5*pi/4)",
              "diff(sin(x) + cos(x), x).subs(x, 0) > 0", "diff(sin(x) + cos(x), x).subs(x, pi) < 0",
              "diff(sin(x) + cos(x), x).subs(x, 2*pi) > 0"]),

    # exercise 6.2
    q(qid="ex6.2.q1", kind="exercise", page=158, level="easy", assign="c", video=Q_Q1,
      question=r"Show that the function given by $f(x) = 3x + 17$ is increasing on $\mathbf{R}$.",
      steps=[r"$f'(x) = 3$.",
             r"$f'(x) > 0$ for every $x \in \mathbf{R}$, so $f$ is increasing (indeed strictly increasing) on $\mathbf{R}$."],
      answer=r"$f'(x) = 3 > 0$, so $f$ is increasing on $\mathbf{R}$.",
      verify=["diff(3*x + 17, x) == 3"]),
    q(qid="ex6.2.q2", kind="exercise", page=158, level="easy", assign="c", video=Q_Q2,
      question=r"Show that the function given by $f(x) = e^{2x}$ is increasing on $\mathbf{R}$.",
      steps=[r"$f'(x) = 2e^{2x}$.",
             r"An exponential is positive for every real exponent, so $f'(x) > 0$ for every $x \in \mathbf{R}$."],
      answer=r"$f'(x) = 2e^{2x} > 0$, so $f$ is increasing on $\mathbf{R}$.",
      verify=["eq(diff(E**(2*x), x), 2*E**(2*x))", "E**(-10) > 0"]),
    q(qid="ex6.2.q3", kind="exercise", page=158, level="easy", assign="b", video=Q_Q3, s_diagram=D_Q3,
      question=r"Show that the function given by $f(x) = \sin x$ is" "\n"
               r"(a) increasing in $\left(0, \frac{\pi}{2}\right)$" "\n"
               r"(b) decreasing in $\left(\frac{\pi}{2}, \pi\right)$" "\n"
               r"(c) neither increasing nor decreasing in $(0, \pi)$",
      hints=[r"Which function tells you whether $\sin x$ is rising or falling?",
             r"Decide the sign of $\cos x$ in the first quadrant and then in the second.",
             r"For (c), put the two results side by side: can one word describe the whole of $(0, \pi)$?"],
      steps=[r"$f'(x) = \cos x$.",
             r"(a) On $\left(0, \frac{\pi}{2}\right)$, $\cos x > 0$, so $f$ is increasing there.",
             r"(b) On $\left(\frac{\pi}{2}, \pi\right)$, $\cos x < 0$, so $f$ is decreasing there.",
             r"(c) $f$ rises on one part of $(0, \pi)$ and falls on another. For instance $\sin\frac{\pi}{6} = \frac{1}{2} < \sin\frac{\pi}{2} = 1$ and $\sin\frac{\pi}{2} = 1 > \sin\frac{5\pi}{6} = \frac{1}{2}$."],
      answer=r"$\sin x$ is increasing in $\left(0, \frac{\pi}{2}\right)$, decreasing in $\left(\frac{\pi}{2}, \pi\right)$ and neither increasing nor decreasing in $(0, \pi)$.",
      errors=[(r"$\sin x > 0$ on $(0, \pi)$, so $\sin x$ is increasing on $(0, \pi)$", r"The sign of $f$ itself does not decide this. Look at the sign of $f'(x) = \cos x$."),
              (r"$f'\left(\frac{\pi}{2}\right) = 0$, so $f$ is constant near $\frac{\pi}{2}$", "A zero derivative at one point says nothing of the kind. Compare values on both sides.")],
      verify=["diff(sin(x), x) == cos(x)", "cos(pi/4) > 0 and cos(3*pi/4) < 0",
              "sin(pi/6) < sin(pi/2) and sin(pi/2) > sin(5*pi/6)"]),
    q(qid="ex6.2.q4", kind="exercise", page=158, level="easy", assign="c", video=Q_Q4,
      question=r"Find the intervals in which the function $f$ given by $f(x) = 2x^2 - 3x$ is" "\n"
               "(a) increasing\n"
               "(b) decreasing",
      steps=[r"$f'(x) = 4x - 3$, which is zero at $x = \frac{3}{4}$.",
             r"$f'(x) > 0$ for $x > \frac{3}{4}$ and $f'(x) < 0$ for $x < \frac{3}{4}$."],
      answer=r"(a) increasing in $\left(\frac{3}{4}, \infty\right)$. (b) decreasing in $\left(-\infty, \frac{3}{4}\right)$.",
      verify=[UNION % ("diff(2*x**2 - 3*x, x) > 0", "Interval.open(R(3, 4), oo)"),
              UNION % ("diff(2*x**2 - 3*x, x) < 0", "Interval.open(-oo, R(3, 4))")]),
    q(qid="ex6.2.q5", kind="exercise", page=158, level="medium", assign="b", video=Q_Q5,
      question=r"Find the intervals in which the function $f$ given by $f(x) = 2x^3 - 3x^2 - 36x + 7$ is" "\n"
               "(a) increasing\n"
               "(b) decreasing",
      hints=[r"Differentiate, then take out any common numerical factor.",
             r"Factorise the quadratic and find the points where $f'(x) = 0$.",
             r"Mark the two points on a number line and test one value in each of the three pieces."],
      steps=[r"$f'(x) = 6x^2 - 6x - 36 = 6(x - 3)(x + 2)$.",
             r"$f'(x) = 0$ at $x = -2$ and $x = 3$, giving the intervals $(-\infty, -2)$, $(-2, 3)$, $(3, \infty)$.",
             r"$f'(x) > 0$ on $(-\infty, -2)$, $f'(x) < 0$ on $(-2, 3)$ and $f'(x) > 0$ on $(3, \infty)$."],
      answer=r"(a) increasing in $(-\infty, -2)$ and $(3, \infty)$. (b) decreasing in $(-2, 3)$.",
      errors=[(r"Increasing in $(-2, 3)$ and decreasing outside it", r"Test $x = 0$: $f'(0) = -36 < 0$, so the middle interval is the decreasing one."),
              (r"The dividing points are $x = 2$ and $x = -3$", r"Check the factors: $(x - 3)(x + 2) = x^2 - x - 6$.")],
      verify=[UNION % ("diff(2*x**3 - 3*x**2 - 36*x + 7, x) > 0", "Union(Interval.open(-oo, -2), Interval.open(3, oo))"),
              UNION % ("diff(2*x**3 - 3*x**2 - 36*x + 7, x) < 0", "Interval.open(-2, 3)")]),
    q(qid="ex6.2.q6", kind="exercise", page=158, level="medium", assign="a", video=Q_Q6,
      question=r"Find the intervals in which the following functions are strictly increasing or decreasing:" "\n"
               r"(a) $x^2 + 2x - 5$" "\n"
               r"(b) $10 - 6x - 2x^2$" "\n"
               r"(c) $-2x^3 - 9x^2 - 12x + 1$" "\n"
               r"(d) $6 - 9x - x^2$" "\n"
               r"(e) $(x + 1)^3 (x - 3)^3$",
      steps=[r"(a) $f'(x) = 2x + 2$, zero at $x = -1$. $f'(x) < 0$ for $x < -1$ and $f'(x) > 0$ for $x > -1$.",
             r"(b) $f'(x) = -6 - 4x$, zero at $x = -\frac{3}{2}$. $f'(x) > 0$ for $x < -\frac{3}{2}$ and $f'(x) < 0$ for $x > -\frac{3}{2}$.",
             r"(c) $f'(x) = -6x^2 - 18x - 12 = -6(x + 1)(x + 2)$. $f'(x) < 0$ for $x < -2$ and for $x > -1$; $f'(x) > 0$ for $-2 < x < -1$.",
             r"(d) $f'(x) = -9 - 2x$, zero at $x = -\frac{9}{2}$. $f'(x) > 0$ for $x < -\frac{9}{2}$ and $f'(x) < 0$ for $x > -\frac{9}{2}$.",
             r"(e) By the product rule, $f'(x) = 3(x + 1)^2(x - 3)^3 + 3(x + 1)^3(x - 3)^2 = 6(x + 1)^2(x - 3)^2(x - 1)$.",
             r"(e) The squared factors are never negative, so for $x \ne -1, 3$ the sign of $f'(x)$ is the sign of $x - 1$. Also $f'(x) = 0$ only at the single points $-1$, $1$ and $3$, and $f$ is continuous. Hence $f$ is strictly decreasing for $x < 1$ and strictly increasing for $x > 1$."],
      answer=r"(a) strictly decreasing in $(-\infty, -1)$, strictly increasing in $(-1, \infty)$." "\n"
             r"(b) strictly increasing in $\left(-\infty, -\frac{3}{2}\right)$, strictly decreasing in $\left(-\frac{3}{2}, \infty\right)$." "\n"
             r"(c) strictly decreasing in $(-\infty, -2)$ and in $(-1, \infty)$, strictly increasing in $(-2, -1)$." "\n"
             r"(d) strictly increasing in $\left(-\infty, -\frac{9}{2}\right)$, strictly decreasing in $\left(-\frac{9}{2}, \infty\right)$." "\n"
             r"(e) strictly increasing in $(1, 3)$ and $(3, \infty)$, and strictly decreasing in $(-\infty, -1)$ and $(-1, 1)$; in fact strictly increasing in $(1, \infty)$ and strictly decreasing in $(-\infty, 1)$.",
      verify=[UNION % ("diff(x**2 + 2*x - 5, x) > 0", "Interval.open(-1, oo)"),
              UNION % ("diff(10 - 6*x - 2*x**2, x) > 0", "Interval.open(-oo, -R(3, 2))"),
              UNION % ("diff(-2*x**3 - 9*x**2 - 12*x + 1, x) > 0", "Interval.open(-2, -1)"),
              UNION % ("diff(-2*x**3 - 9*x**2 - 12*x + 1, x) < 0", "Union(Interval.open(-oo, -2), Interval.open(-1, oo))"),
              UNION % ("diff(6 - 9*x - x**2, x) > 0", "Interval.open(-oo, -R(9, 2))"),
              "eq(diff((x + 1)**3*(x - 3)**3, x), 6*(x + 1)**2*(x - 3)**2*(x - 1))",
              UNION % ("6*(x + 1)**2*(x - 3)**2*(x - 1) > 0", "Union(Interval.open(1, 3), Interval.open(3, oo))")]),
    q(qid="ex6.2.q7", kind="exercise", page=158, level="medium", assign="b", video=Q_Q7,
      question=r"Show that $y = \log(1 + x) - \frac{2x}{2 + x}$, $x > -1$, is an increasing function of $x$ throughout its domain.",
      hints=[r"Differentiate both terms; the second needs the quotient rule.",
             r"Bring the derivative to a single fraction with denominator $(1 + x)(2 + x)^2$.",
             r"Expand the numerator and simplify it. Then judge each factor for $x > -1$."],
      steps=[r"$\frac{dy}{dx} = \frac{1}{1 + x} - \frac{2(2 + x) - 2x}{(2 + x)^2} = \frac{1}{1 + x} - \frac{4}{(2 + x)^2}$.",
             r"$\frac{dy}{dx} = \frac{(2 + x)^2 - 4(1 + x)}{(1 + x)(2 + x)^2} = \frac{x^2}{(1 + x)(2 + x)^2}$.",
             r"For $x > -1$: $x^2 \ge 0$, $1 + x > 0$ and $(2 + x)^2 > 0$. So $\frac{dy}{dx} \ge 0$, with equality only at $x = 0$."],
      answer=r"$\frac{dy}{dx} = \frac{x^2}{(1 + x)(2 + x)^2} \ge 0$ for all $x > -1$, so $y$ is an increasing function of $x$ throughout its domain.",
      errors=[(r"The numerator is $x^2 + 4x + 4 - 4x + 4 = x^2 + 8$", r"$-4(1 + x) = -4 - 4x$. The constants cancel and the numerator is $x^2$."),
              (r"$\frac{dy}{dx} = 0$ at $x = 0$, so $y$ is not increasing", "A zero derivative at one isolated point does not stop a continuous function from increasing.")],
      verify=["eq(diff(log(1 + x) - 2*x/(2 + x), x), x**2/((1 + x)*(2 + x)**2))"]),
    q(qid="ex6.2.q8", kind="exercise", page=158, level="medium", assign="b", video=Q_Q8,
      question=r"Find the values of $x$ for which $y = [x(x - 2)]^2$ is an increasing function.",
      hints=[r"Write $y = (x^2 - 2x)^2$ and use the chain rule.",
             r"Factorise $\frac{dy}{dx}$ completely. How many zeros does it have?",
             r"Find the sign on each of the four intervals cut off by those zeros."],
      steps=[r"$y = (x^2 - 2x)^2$, so $\frac{dy}{dx} = 2(x^2 - 2x)(2x - 2) = 4x(x - 1)(x - 2)$.",
             r"$\frac{dy}{dx} = 0$ at $x = 0, 1, 2$.",
             r"The sign of $\frac{dy}{dx}$ is negative on $(-\infty, 0)$, positive on $(0, 1)$, negative on $(1, 2)$ and positive on $(2, \infty)$.",
             r"So $y$ is increasing on $(0, 1)$ and on $(2, \infty)$; by continuity the points $0$, $1$ and $2$ may be included."],
      answer=r"$y$ is increasing for $0 < x < 1$ and for $x > 2$ (that is, on $[0, 1]$ and on $[2, \infty)$).",
      errors=[(r"$y$ is a square, so it increases for all $x$ with $x(x - 2) > 0$", r"The sign of $y$ or of its base does not decide the matter. Use the sign of $\frac{dy}{dx}$."),
              (r"$\frac{dy}{dx} = 2x(x - 2)$", r"The chain rule needs the derivative of the inside, $2x - 2$, as a factor.")],
      verify=[UNION % ("diff((x*(x - 2))**2, x) > 0", "Union(Interval.open(0, 1), Interval.open(2, oo))")]),
    q(qid="ex6.2.q9", kind="exercise", page=158, level="hard", assign="a", video=Q_Q9,
      question=r"Prove that $y = \frac{4\sin\theta}{(2 + \cos\theta)} - \theta$ is an increasing function of $\theta$ in $\left[0, \frac{\pi}{2}\right]$.",
      steps=[r"$\frac{dy}{d\theta} = \frac{4\cos\theta(2 + \cos\theta) - 4\sin\theta(-\sin\theta)}{(2 + \cos\theta)^2} - 1$.",
             r"$= \frac{8\cos\theta + 4(\cos^2\theta + \sin^2\theta)}{(2 + \cos\theta)^2} - 1 = \frac{8\cos\theta + 4}{(2 + \cos\theta)^2} - 1$.",
             r"$= \frac{8\cos\theta + 4 - (4 + 4\cos\theta + \cos^2\theta)}{(2 + \cos\theta)^2} = \frac{\cos\theta(4 - \cos\theta)}{(2 + \cos\theta)^2}$.",
             r"For $\theta \in \left(0, \frac{\pi}{2}\right)$: $\cos\theta > 0$, $4 - \cos\theta > 0$ and $(2 + \cos\theta)^2 > 0$, so $\frac{dy}{d\theta} > 0$.",
             r"$y$ is continuous on $\left[0, \frac{\pi}{2}\right]$, so $y$ is increasing on the closed interval."],
      answer=r"$\frac{dy}{d\theta} = \frac{\cos\theta(4 - \cos\theta)}{(2 + \cos\theta)^2} > 0$ on $\left(0, \frac{\pi}{2}\right)$ and $y$ is continuous, so $y$ is increasing in $\left[0, \frac{\pi}{2}\right]$.",
      verify=["eq(diff(4*sin(theta)/(2 + cos(theta)) - theta, theta), cos(theta)*(4 - cos(theta))/(2 + cos(theta))**2)"]),
    q(qid="ex6.2.q10", kind="exercise", page=159, level="easy", assign="c", video=Q_Q10,
      question=r"Prove that the logarithmic function is increasing on $(0, \infty)$.",
      steps=[r"Let $f(x) = \log x$ for $x > 0$. Then $f'(x) = \frac{1}{x}$.",
             r"For every $x \in (0, \infty)$ we have $\frac{1}{x} > 0$."],
      answer=r"$f'(x) = \frac{1}{x} > 0$ on $(0, \infty)$, so the logarithmic function is increasing there.",
      verify=["diff(log(x), x) == 1/x", "log(2) < log(5)"]),
    q(qid="ex6.2.q11", kind="exercise", page=159, level="medium", assign="b", video=Q_Q11,
      question=r"Prove that the function $f$ given by $f(x) = x^2 - x + 1$ is neither strictly increasing nor decreasing on $(-1, 1)$.",
      hints=[r"Where is $f'(x) = 0$? Does that point lie inside $(-1, 1)$?",
             r"Find the sign of $f'$ on each side of that point.",
             "What follows if a function falls on one part of an interval and rises on another?"],
      steps=[r"$f'(x) = 2x - 1$, which is zero at $x = \frac{1}{2} \in (-1, 1)$.",
             r"$f'(x) < 0$ on $\left(-1, \frac{1}{2}\right)$, so $f$ is strictly decreasing there.",
             r"$f'(x) > 0$ on $\left(\frac{1}{2}, 1\right)$, so $f$ is strictly increasing there.",
             r"For instance $f(0) = 1 > f\left(\frac{1}{2}\right) = \frac{3}{4} < f\left(\frac{9}{10}\right) = \frac{91}{100}$."],
      answer=r"$f$ is strictly decreasing on $\left(-1, \frac{1}{2}\right)$ and strictly increasing on $\left(\frac{1}{2}, 1\right)$, so it is neither strictly increasing nor strictly decreasing on $(-1, 1)$.",
      errors=[(r"$f'(0) = -1 < 0$, so $f$ is decreasing on $(-1, 1)$", "One value of the derivative cannot describe the whole interval. Look for a change of sign."),
              (r"$f(-1) = 3 > f(1) = 1$, so $f$ is decreasing", "Comparing only two values proves nothing about the points between them.")],
      verify=["solve(diff(x**2 - x + 1, x), x) == [R(1, 2)]",
              "R(1, 4) - R(1, 2) + 1 == R(3, 4) and R(81, 100) - R(9, 10) + 1 == R(91, 100)"]),
    q(qid="ex6.2.q12", kind="exercise", page=159, level="medium", assign="b", video=Q_Q12,
      question=r"Which of the following functions are decreasing on $\left(0, \frac{\pi}{2}\right)$?" "\n"
               r"(A) $\cos x$" "\n"
               r"(B) $\cos 2x$" "\n"
               r"(C) $\cos 3x$" "\n"
               r"(D) $\tan x$",
      hints=[r"A function is decreasing here if its derivative is negative on the whole of $\left(0, \frac{\pi}{2}\right)$.",
             r"For each cosine, find the range of the angle inside it.",
             "More than one option may be correct, so test all four."],
      steps=[r"(A) $\frac{d}{dx}\cos x = -\sin x < 0$ on $\left(0, \frac{\pi}{2}\right)$: decreasing.",
             r"(B) $\frac{d}{dx}\cos 2x = -2\sin 2x$. Here $2x \in (0, \pi)$, so $\sin 2x > 0$ and the derivative is negative: decreasing.",
             r"(C) $\frac{d}{dx}\cos 3x = -3\sin 3x$. Here $3x \in \left(0, \frac{3\pi}{2}\right)$: the derivative is negative on $\left(0, \frac{\pi}{3}\right)$ and positive on $\left(\frac{\pi}{3}, \frac{\pi}{2}\right)$: neither increasing nor decreasing.",
             r"(D) $\frac{d}{dx}\tan x = \sec^2 x > 0$: increasing."],
      answer=r"(A) $\cos x$ and (B) $\cos 2x$ are decreasing on $\left(0, \frac{\pi}{2}\right)$.",
      errors=[(r"Only (A)", r"Check (B) again: $2x$ stays in $(0, \pi)$, where the sine is positive."),
              (r"(A), (B) and (C)", r"For $x$ just below $\frac{\pi}{2}$, $3x$ is just below $\frac{3\pi}{2}$ and $\sin 3x < 0$, so $\cos 3x$ is rising there.")],
      verify=["diff(cos(x), x).subs(x, pi/4) < 0 and diff(cos(2*x), x).subs(x, pi/4) < 0",
              "diff(cos(3*x), x).subs(x, pi/6) < 0 and diff(cos(3*x), x).subs(x, 5*pi/12) > 0",
              "solveset(sin(2*x), x, Interval.open(0, pi/2)) == EmptySet",
              "diff(tan(x), x).subs(x, pi/4) > 0"]),
    q(qid="ex6.2.q13", kind="exercise", page=159, level="hard", assign="a", video=Q_Q13,
      question=r"On which of the following intervals is the function $f$ given by $f(x) = x^{100} + \sin x - 1$ decreasing?" "\n"
               r"(A) $(0, 1)$" "\n"
               r"(B) $\left(\frac{\pi}{2}, \pi\right)$" "\n"
               r"(C) $\left(0, \frac{\pi}{2}\right)$" "\n"
               "(D) None of these",
      steps=[r"$f'(x) = 100x^{99} + \cos x$.",
             r"(A) On $(0, 1)$: $100x^{99} > 0$ and $\cos x > 0$ since $1 < \frac{\pi}{2}$. So $f'(x) > 0$.",
             r"(B) On $\left(\frac{\pi}{2}, \pi\right)$: $x > \frac{\pi}{2} > 1$, so $100x^{99} > 100$, while $\cos x \ge -1$. So $f'(x) > 99 > 0$.",
             r"(C) On $\left(0, \frac{\pi}{2}\right)$: both $100x^{99}$ and $\cos x$ are positive, so $f'(x) > 0$.",
             r"So $f$ is increasing on all three intervals and decreasing on none of them."],
      answer=r"(D) None of these.",
      verify=["eq(diff(x**100 + sin(x) - 1, x), 100*x**99 + cos(x))", "cos(1) > 0", "100*(pi/2)**99 - 1 > 99"]),
    q(qid="ex6.2.q14", kind="exercise", page=159, level="medium", assign="a", video=Q_Q14,
      question=r"For what values of $a$ the function $f$ given by $f(x) = x^2 + ax + 1$ is increasing on $[1, 2]$?",
      steps=[r"$f'(x) = 2x + a$.",
             r"For $x \in (1, 2)$ we have $2 + a < 2x + a < 4 + a$.",
             r"$f$ is increasing on $[1, 2]$ when $f'(x) \ge 0$ on $(1, 2)$, which holds exactly when $2 + a \ge 0$, that is, $a \ge -2$.",
             r"If $a < -2$, then $f'(x) < 0$ for $x$ just to the right of $1$, so $f$ is not increasing on $[1, 2]$.",
             r"At the end value $a = -2$, $f'(x) = 2x - 2 > 0$ on $(1, 2)$, so $f$ is increasing."],
      answer=r"$a \ge -2$ (so the least such value of $a$ is $-2$).",
      verify=["diff(x**2 + a*x + 1, x).subs(x, 1) == a + 2", "minimum(2*x - 2, x, Interval(1, 2)) == 0",
              "diff(x**2 - R(21, 10)*x + 1, x).subs(x, R(101, 100)) < 0"]),
    q(qid="ex6.2.q15", kind="exercise", page=159, level="medium", assign="b", video=Q_Q15,
      question=r"Let I be any interval disjoint from $[-1, 1]$. Prove that the function $f$ given by $f(x) = x + \frac{1}{x}$ is increasing on I.",
      hints=[r"Is $f$ defined and differentiable at every point of $I$?",
             r"Write $f'(x)$ as a single fraction.",
             r"If a number lies outside $[-1, 1]$, how does its square compare with $1$?"],
      steps=[r"Since $I$ does not meet $[-1, 1]$, it does not contain $0$, so $f$ is differentiable on $I$.",
             r"$f'(x) = 1 - \frac{1}{x^2} = \frac{x^2 - 1}{x^2}$.",
             r"For $x \in I$ we have $x < -1$ or $x > 1$, so $x^2 > 1$.",
             r"Hence $f'(x) > 0$ for every $x \in I$."],
      answer=r"$f'(x) = \frac{x^2 - 1}{x^2} > 0$ on $I$, so $f$ is increasing (strictly increasing) on $I$.",
      errors=[(r"$f'(x) = 1 + \frac{1}{x^2}$", r"The derivative of $\frac{1}{x}$ is $-\frac{1}{x^2}$."),
              (r"$f$ is increasing on every interval that avoids $0$", r"On $(0, 1)$ we have $x^2 < 1$ and $f' < 0$. The condition that $I$ avoids $[-1, 1]$ is needed.")],
      verify=["eq(diff(x + 1/x, x), (x**2 - 1)/x**2)", "diff(x + 1/x, x).subs(x, -2) > 0 and diff(x + 1/x, x).subs(x, 3) > 0"]),
    q(qid="ex6.2.q16", kind="exercise", page=159, level="easy", assign="c", video=Q_Q16,
      question=r"Prove that the function $f$ given by $f(x) = \log \sin x$ is increasing on $\left(0, \frac{\pi}{2}\right)$ and decreasing on $\left(\frac{\pi}{2}, \pi\right)$.",
      steps=[r"On $(0, \pi)$, $\sin x > 0$, so $f$ is defined and $f'(x) = \frac{\cos x}{\sin x} = \cot x$.",
             r"On $\left(0, \frac{\pi}{2}\right)$, $\cot x > 0$.",
             r"On $\left(\frac{\pi}{2}, \pi\right)$, $\cot x < 0$."],
      answer=r"$f'(x) = \cot x$ is positive on $\left(0, \frac{\pi}{2}\right)$ and negative on $\left(\frac{\pi}{2}, \pi\right)$, so $f$ is increasing on the first interval and decreasing on the second.",
      verify=["eq(diff(log(sin(x)), x), cos(x)/sin(x))", "cot(pi/4) > 0 and cot(3*pi/4) < 0"]),
    q(qid="ex6.2.q17", kind="exercise", page=159, level="medium", assign="b", video=Q_Q17,
      question=r"Prove that the function $f$ given by $f(x) = \log |\cos x|$ is decreasing on $\left(0, \frac{\pi}{2}\right)$ and increasing on $\left(\frac{3\pi}{2}, 2\pi\right)$.",
      hints=[r"Where $u \ne 0$, what is the derivative of $\log |u|$?",
             r"Simplify $f'(x)$ to a single trigonometric ratio.",
             r"What is the sign of $\tan x$ in the first and in the fourth quadrant?"],
      steps=[r"On both intervals $\cos x \ne 0$, and $f'(x) = \frac{-\sin x}{\cos x} = -\tan x$.",
             r"On $\left(0, \frac{\pi}{2}\right)$, $\tan x > 0$, so $f'(x) < 0$.",
             r"On $\left(\frac{3\pi}{2}, 2\pi\right)$, $\tan x < 0$, so $f'(x) > 0$."],
      answer=r"$f'(x) = -\tan x$, so $f$ is decreasing on $\left(0, \frac{\pi}{2}\right)$ and increasing on $\left(\frac{3\pi}{2}, 2\pi\right)$.",
      errors=[(r"$f'(x) = \frac{1}{|\cos x|}$", r"Apply the chain rule: the derivative of $\log |u|$ is $\frac{1}{u}\frac{du}{dx}$."),
              (r"$\tan x > 0$ on $\left(\frac{3\pi}{2}, 2\pi\right)$", "In the fourth quadrant sine is negative and cosine positive, so the tangent is negative.")],
      verify=["eq(diff(log(cos(x)), x), -tan(x))", "-tan(pi/4) < 0 and -tan(7*pi/4) > 0"]),
    q(qid="ex6.2.q18", kind="exercise", page=159, level="easy", assign="c", video=Q_Q18,
      question=r"Prove that the function given by $f(x) = x^3 - 3x^2 + 3x - 100$ is increasing in $\mathbf{R}$.",
      steps=[r"$f'(x) = 3x^2 - 6x + 3 = 3(x - 1)^2$.",
             r"$f'(x) \ge 0$ for every $x \in \mathbf{R}$, with equality only at $x = 1$."],
      answer=r"$f'(x) = 3(x - 1)^2 \ge 0$, so $f$ is increasing in $\mathbf{R}$.",
      verify=["eq(diff(x**3 - 3*x**2 + 3*x - 100, x), 3*(x - 1)**2)"]),
    q(qid="ex6.2.q19", kind="exercise", page=159, level="medium", assign="b", video=Q_Q19,
      question=r"The interval in which $y = x^2 e^{-x}$ is increasing is" "\n"
               r"(A) $(-\infty, \infty)$" "\n"
               r"(B) $(-2, 0)$" "\n"
               r"(C) $(2, \infty)$" "\n"
               r"(D) $(0, 2)$",
      hints=[r"Use the product rule.",
             r"Take $x e^{-x}$ out as a common factor.",
             r"One factor of $\frac{dy}{dx}$ is always positive. Study the sign of the rest."],
      steps=[r"$\frac{dy}{dx} = 2x e^{-x} - x^2 e^{-x} = x(2 - x)e^{-x}$.",
             r"Since $e^{-x} > 0$, the sign of $\frac{dy}{dx}$ is the sign of $x(2 - x)$.",
             r"$x(2 - x) > 0$ exactly when $0 < x < 2$."],
      answer=r"(D) $(0, 2)$",
      errors=[(r"(C) $(2, \infty)$", r"At $x = 3$, $x(2 - x) = -3 < 0$, so $y$ is falling there."),
              (r"(A), because $x^2$ and $e^{-x}$ are positive", r"A product of positive quantities need not increase. Use the sign of $\frac{dy}{dx}$.")],
      verify=[UNION % ("diff(x**2*E**(-x), x) > 0", "Interval.open(0, 2)")]),
]

# ------------------------------------------------------------------ topics and teaching cards
TOPICS = [
    topic(
        name="Rise and Fall of a Graph", sections=["6.3"],
        objective="Describe increasing, decreasing and constant behaviour of a function on an interval and at a point.",
        summary="From a puzzling table of values and the graph of the square function to the definitions of behaviour on an interval and at a point.",
        concepts=[
            concept(
                name="Going Up or Coming Down?", role="hook", pages="152", videos=[V201], diagrams=[I_HOOK],
                key_terms=["rise", "fall"],
                blocks=[
                    ("hook", r"Here is a function: $g(x) = x^3 - 12x$. Four of its values are $g(-3) = 9$, $g(-1) = 11$, $g(1) = -11$ and $g(3) = -9$." "\n"
                             r"From $x = -3$ to $x = -1$ the value went up. Did it go up all the way?"),
                    ("predict", r"Choose an input between $-3$ and $-1$ and guess whether its value lies between $9$ and $11$. Check: at $x = -2$ the value is $g(-2) = 16$, above both. So $g$ rose and then came down."),
                    ("text", "A table checks only the points it lists. Between two of them lie infinitely many others.\n"
                             "In this module we find a way to decide where a function goes up and where it comes down, at every point of an interval."),
                ],
            ),
            concept(
                name="Two Halves of the Square Function", role="explore", pages="152", videos=[V202], diagrams=[I_SQUARE],
                objective="Describe how the height of the graph of the square function changes on each side of the origin.",
                bloom="Analyse", refs=["Graph of the square function"],
                key_terms=["parabola", "increasing", "decreasing"],
                blocks=[
                    ("explore", r"Take $f(x) = x^2$, $x \in \mathbf{R}$. Its graph is a parabola." "\n"
                                r"Left of the origin, find $f(x)$ for $x = -2, -\frac{3}{2}, -1, -\frac{1}{2}, 0$." "\n"
                                r"Right of the origin, find $f(x)$ for $x = 0, \frac{1}{2}, 1, \frac{3}{2}, 2$."),
                    ("predict", r"Move along each side of the graph from left to right. What happens to the height? Check: on the left the values are $4, \frac{9}{4}, 1, \frac{1}{4}, 0$, so the height falls; on the right they are $0, \frac{1}{4}, 1, \frac{9}{4}, 4$, so the height rises."),
                    ("text", r"To the right of the origin the height of the graph increases steadily as we move from left to right. So the function is said to be increasing for $x > 0$." "\n"
                             r"To the left of the origin the height decreases steadily. So the function is said to be decreasing for $x < 0$."),
                    ("remark", "A table and a picture only suggest the behaviour. To be sure for every pair of points we need exact definitions."),
                ],
            ),
            concept(
                name="Increasing, Decreasing and Constant on an Interval", role="formalise", pages="152 to 153",
                videos=[V203], diagrams=[I_DEF1], refs=["Definition 1"],
                objective="State the five definitions of behaviour on an interval and use them to prove a property of a simple function.",
                bloom="Understand",
                key_terms=["increasing", "decreasing", "constant", "strictly increasing", "strictly decreasing"],
                blocks=[
                    ("definition", r"Definition. Let $I$ be an interval contained in the domain of a real valued function $f$. Then $f$ is said to be" "\n"
                                   r"(i) increasing on $I$ if $x_1 < x_2$ in $I$ $\Rightarrow f(x_1) \le f(x_2)$ for all $x_1, x_2 \in I$;" "\n"
                                   r"(ii) decreasing on $I$ if $x_1 < x_2$ in $I$ $\Rightarrow f(x_1) \ge f(x_2)$ for all $x_1, x_2 \in I$;" "\n"
                                   r"(iii) constant on $I$ if $f(x) = c$ for all $x \in I$, where $c$ is a constant;" "\n"
                                   r"(iv) strictly increasing on $I$ if $x_1 < x_2$ in $I$ $\Rightarrow f(x_1) < f(x_2)$ for all $x_1, x_2 \in I$;" "\n"
                                   r"(v) strictly decreasing on $I$ if $x_1 < x_2$ in $I$ $\Rightarrow f(x_1) > f(x_2)$ for all $x_1, x_2 \in I$."),
                    ("text", "In plain words: increasing means the value never drops as the input grows, and strictly increasing means it always goes up. Decreasing and strictly decreasing are the mirror images."),
                    ("teaching_example", r"Partly worked. Show that $h(x) = 5 - 2x$ is strictly decreasing on $\mathbf{R}$." "\n"
                                         r"Step 1: take $x_1 < x_2$." "\n"
                                         r"Step 2: multiply by $-2$, which reverses the order: $-2x_1$ ____ $-2x_2$." "\n"
                                         r"Step 3: add $5$: $h(x_1)$ ____ $h(x_2)$." "\n"
                                         r"Step 4: so $h$ is ____ on $\mathbf{R}$." "\n"
                                         r"Check: $-2x_1 > -2x_2$; $h(x_1) > h(x_2)$; strictly decreasing."),
                    ("watch_for", r"The words for all matter. One pair of points can never prove that $f$ is increasing. But one pair with $x_1 < x_2$ and $f(x_1) > f(x_2)$ is enough to show that it is not."),
                ],
            ),
            concept(
                name="The Five Behaviours on Graphs", role="understand", pages="153", videos=[V204], diagrams=[I_GRAPHS],
                objective="Identify strictly increasing, strictly decreasing and constant behaviour from a graph.",
                bloom="Understand", refs=["Graphs: increasing and decreasing"],
                key_terms=["strictly increasing", "strictly decreasing", "constant function"],
                blocks=[
                    ("text", "Read each graph from left to right.\n"
                             "Strictly increasing: the curve keeps climbing.\n"
                             "Strictly decreasing: the curve keeps falling.\n"
                             "Constant: the graph is a horizontal segment."),
                    ("note", r"On a horizontal segment $f(x_1) = f(x_2)$ for every pair. So a constant function is both increasing and decreasing in the sense of the definitions, but it is neither strictly increasing nor strictly decreasing."),
                    ("text", "A graph that rises, stays level for a while and then rises again is increasing, but not strictly increasing."),
                    ("predict", r"Take $f(x) = |x - 3|$. Which word fits it on $[1, 3]$, on $[3, 5]$ and on $[1, 5]$? Check: strictly decreasing on $[1, 3]$, strictly increasing on $[3, 5]$, and none of the five on $[1, 5]$."),
                ],
            ),
            concept(
                name="Increasing or Decreasing at a Point", role="formalise", pages="153", videos=[V205],
                diagrams=[I_ATPOINT], refs=["Definition 2"],
                objective="Decide whether a function is increasing or decreasing at a given point.", bloom="Apply",
                key_terms=["open interval", "behaviour at a point"],
                blocks=[
                    ("definition", r"Definition. Let $x_0$ be a point in the domain of definition of a real valued function $f$. Then $f$ is said to be increasing, decreasing at $x_0$ if there exists an open interval $I$ containing $x_0$ such that $f$ is increasing, decreasing, respectively, in $I$."),
                    ("text", r"For the increasing case: there is some $h > 0$, perhaps very small, such that $x_1 < x_2$ in $(x_0 - h, x_0 + h)$ always gives $f(x_1) \le f(x_2)$. One suitable open interval is enough."),
                    ("teaching_example", r"Take $p(x) = (x - 6)^2$." "\n"
                                         r"At $x_0 = 8$: $p$ is increasing on $(7, 9)$, so $p$ is increasing at $8$." "\n"
                                         r"At $x_0 = 4$: $p$ is decreasing on $(3, 5)$, so $p$ is decreasing at $4$." "\n"
                                         r"At $x_0 = 6$: every open interval containing $6$ has a falling part and a rising part. So $p$ is neither increasing nor decreasing at $6$."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg7"], summary="Proving from the definition that a linear function is increasing."),
    topic(
        name="Testing Rise and Fall with the Derivative", sections=["6.3"],
        objective="State, prove and apply the derivative test for increasing, decreasing and constant functions.",
        summary="Slopes suggest a test, the test is stated with its conditions, proved with the Mean Value Theorem, widened and applied.",
        concepts=[
            concept(
                name="Slopes that Point the Way", role="explore", pages="153", videos=[V206], diagrams=[I_SLOPES],
                objective="Relate the sign of the derivative to the rise or fall of a graph.", bloom="Analyse",
                key_terms=["slope", "sign of the derivative"],
                blocks=[
                    ("explore", r"Take $q(x) = x^2 - 6x$. Its derivative $q'(x) = 2x - 6$ is the slope of the graph at the point with first coordinate $x$." "\n"
                                r"Compute $q'(x)$ at $x = 1, 2, 3, 4, 5$. At each point note whether the graph is going down or up."),
                    ("predict", r"If $q'(x)$ is negative at every point of an interval, what will the graph do there? Check: $q'(1) = -4$, $q'(2) = -2$, $q'(3) = 0$, $q'(4) = 2$, $q'(5) = 4$; the graph falls where $q'$ is negative and rises where it is positive."),
                    ("explore", r"Now open the tool Slope Sign, Rise and Fall. Build the graph of the slope under other curves, and try to find an interval of positive slope with two points where the function falls."),
                    ("text", "A pattern seen at a few points is not yet a theorem. We now state the exact result and its conditions."),
                ],
            ),
            concept(
                name="The Derivative Test for Rise and Fall", role="formalise", pages="153", videos=[V207],
                diagrams=[I_TEST], refs=["Theorem 1"],
                objective="State the derivative test for increasing, decreasing and constant functions with its conditions.",
                bloom="Understand", key_terms=["continuity", "differentiability", "derivative test"],
                blocks=[
                    ("theorem", r"Theorem. Let $f$ be continuous on $[a, b]$ and differentiable on the open interval $(a, b)$. Then" "\n"
                                r"(a) $f$ is increasing in $[a, b]$ if $f'(x) \ge 0$ for each $x \in (a, b)$;" "\n"
                                r"(b) $f$ is decreasing in $[a, b]$ if $f'(x) \le 0$ for each $x \in (a, b)$;" "\n"
                                r"(c) $f$ is a constant function in $[a, b]$ if $f'(x) = 0$ for each $x \in (a, b)$."),
                    ("text", "In plain words: to know whether a function rises, falls or stays level on a closed interval, look at the sign of its derivative inside the interval."),
                    ("teaching_example", r"Let $u(x) = x^2 - 10x$ on $[5, 8]$. It is a polynomial, so it is continuous on $[5, 8]$ and differentiable on $(5, 8)$." "\n"
                                         r"$u'(x) = 2x - 10 > 0$ for each $x \in (5, 8)$. By part (a), $u$ is increasing in $[5, 8]$."),
                    ("watch_for", r"Continuity on the closed interval cannot be dropped. Let $k(x) = x$ for $0 \le x < 1$ and $k(1) = 0$. Then $k'(x) = 1 > 0$ on $(0, 1)$, yet $k(1) < k\left(\frac{1}{2}\right)$."),
                ],
            ),
            concept(
                name="Why the Derivative Test Works", role="derive", pages="153 to 154", videos=[V208],
                diagrams=[I_MVT], refs=["Proof: Theorem 1"],
                objective="Prove the derivative test using the Mean Value Theorem.", bloom="Analyse",
                key_terms=["Mean Value Theorem", "proof"],
                blocks=[
                    ("property", r"A result used without proof: the Mean Value Theorem. If $f$ is continuous on $[p, q]$ and differentiable on $(p, q)$, then there is a point $c$ in $(p, q)$ with" "\n"
                                 r"$f(q) - f(p) = f'(c)(q - p)$." "\n"
                                 "In a picture: somewhere in between, the tangent is parallel to the chord joining the two ends."),
                    ("proof", r"Proof of (a). Let $x_1, x_2 \in [a, b]$ with $x_1 < x_2$. By the Mean Value Theorem there is a point $c$ between $x_1$ and $x_2$ such that" "\n"
                              r"$f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$." "\n"
                              r"Here $x_2 - x_1 > 0$ and, by hypothesis, $f'(c) \ge 0$. So $f(x_2) - f(x_1) \ge 0$, that is, $f(x_1) \le f(x_2)$. Hence $f$ is increasing in $[a, b]$." "\n"
                              r"If $f'(x) > 0$ for each $x \in (a, b)$, the same line gives $f(x_2) - f(x_1) > 0$, so $f$ is strictly increasing in $[a, b]$."),
                    ("proof", r"Proof of (b). With $f'(c) \le 0$ the same equation gives $f(x_2) - f(x_1) \le 0$, so $f(x_1) \ge f(x_2)$: $f$ is decreasing. If $f'(x) < 0$ throughout $(a, b)$, it is strictly decreasing."),
                    ("proof", r"Proof of (c). If $f'(x) = 0$ on $(a, b)$, then $f'(c) = 0$, so $f(x_2) = f(x_1)$ for every such pair. All values of $f$ on $[a, b]$ are equal: $f$ is constant."),
                    ("predict", r"Where was the continuity of $f$ on $[a, b]$ used? Check: it is one of the two conditions needed to apply the Mean Value Theorem on $[x_1, x_2]$."),
                ],
            ),
            concept(
                name="A Wider Form of the Test", role="understand", pages="154", videos=[V209], diagrams=[I_WIDER],
                refs=["Remark: generalised test"], misconceptions=["MC4"],
                objective="Use the wider form of the test and explain why a single zero of the derivative does not stop strict increase.",
                bloom="Analyse", key_terms=["strictly increasing", "isolated zero"],
                blocks=[
                    ("remark", r"There is a more general result. If $f'(x) > 0$ for $x$ in an interval excluding the end points and $f$ is continuous in the interval, then $f$ is increasing. Similarly, if $f'(x) < 0$ for $x$ in an interval excluding the end points and $f$ is continuous in the interval, then $f$ is decreasing."),
                    ("text", r"The increase and the decrease here are in fact strict. The interval may be of any kind, for example $[a, b)$ or $[0, \infty)$."),
                    ("teaching_example", r"Take $f(x) = x^5$. Here $f'(x) = 5x^4$, which is positive except at $x = 0$." "\n"
                                         r"On $(-\infty, 0]$ and on $[0, \infty)$ the general result gives strict increase." "\n"
                                         r"If $x_1 < 0 < x_2$, then $f(x_1) < f(0) < f(x_2)$." "\n"
                                         r"So $f$ is strictly increasing on all of $\mathbf{R}$, although $f'(0) = 0$."),
                    ("watch_for", r"It is wrong to think that $f'(c) = 0$ at some point stops $f$ from being strictly increasing around $c$. The function $x^5$ is a counter example."),
                    ("predict", r"$f$ is continuous on $\mathbf{R}$ and $f'(x) > 0$ except at $x = 1$ and $x = 4$, where $f'(x) = 0$. Is $f$ strictly increasing on $\mathbf{R}$? Check: yes; apply the general result on each of the three pieces and join them at $1$ and $4$."),
                ],
            ),
            concept(
                name="Testing a Cubic on the Whole Line", role="apply", pages="154", videos=[V210], diagrams=[I_CUBIC],
                objective="Prove that a cubic is increasing on the real line by completing the square in its derivative.",
                bloom="Apply", key_terms=["completing the square"],
                blocks=[
                    ("teaching_example", r"Partly worked. Show that $g(x) = x^3 + 6x^2 + 15x - 2$ is increasing on $\mathbf{R}$." "\n"
                                         r"Step 1: $g'(x) = $ ____." "\n"
                                         r"Step 2: $g'(x) = 3(x + \square)^2 + \square$." "\n"
                                         r"Step 3: a square is never negative, so $g'(x)$ ____ $0$ for every $x$." "\n"
                                         r"Step 4: by the derivative test, $g$ is ____ on $\mathbf{R}$." "\n"
                                         r"Check: $3x^2 + 12x + 15$; $3(x + 2)^2 + 3$; $>$; increasing."),
                    ("note", r"A polynomial is continuous and differentiable everywhere, so the derivative test can be used on every interval of $\mathbf{R}$."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg8", "eg9"], summary="Proving behaviour of a cubic and of cosine from the sign of the derivative."),
    qtopic(group="Exercise 6.2", qids=["ex6.2.q1", "ex6.2.q2", "ex6.2.q3"],
           summary="Showing that linear, exponential and sine functions increase or decrease on given sets."),
    topic(
        name="Finding the Intervals with a Sign Table", sections=["6.3"],
        objective="Find the intervals on which a function increases or decreases by studying the sign of its derivative.",
        summary="The zeros of the derivative split the domain into pieces whose signs decide the behaviour, for polynomials and trigonometric functions.",
        concepts=[
            concept(
                name="The Sign Table Method", role="understand", pages="155 to 156", videos=[V211], diagrams=[I_SIGN],
                refs=["Method: sign table"],
                objective="Find intervals of increase and decrease by locating the zeros of the derivative and testing each piece.",
                bloom="Apply", key_terms=["number line", "disjoint intervals", "sign table"],
                blocks=[
                    ("text", "To find where a function is increasing or decreasing:\n"
                             r"$1$. Find the derivative and factorise it." "\n"
                             r"$2$. Solve $f'(x) = 0$." "\n"
                             r"$3$. Mark these points on a number line. They cut the domain into disjoint intervals." "\n"
                             r"$4$. Decide the sign of $f'(x)$ on each interval, from the signs of the factors or from one test value." "\n"
                             r"$5$. Positive means increasing and negative means decreasing."),
                    ("note", r"Why is one test value enough? For a polynomial, $f'$ is continuous, so it cannot change sign inside an interval that contains none of its zeros."),
                    ("teaching_example", r"Let $w(x) = 2x^3 - 9x^2 - 24x + 5$. Then $w'(x) = 6x^2 - 18x - 24 = 6(x - 4)(x + 1)$." "\n"
                                         r"The zeros $-1$ and $4$ give $(-\infty, -1)$, $(-1, 4)$ and $(4, \infty)$." "\n"
                                         r"$w'(-2) = 36 > 0$, $w'(0) = -24 < 0$ and $w'(5) = 36 > 0$." "\n"
                                         r"So $w$ is increasing in $(-\infty, -1)$ and in $(4, \infty)$, and decreasing in $(-1, 4)$."),
                    ("watch_for", r"On the whole of $\mathbf{R}$ this $w$ is neither increasing nor decreasing. Name the intervals one by one."),
                    ("predict", r"If $f'(x) = (x - 3)^2(x - 8)$, does the sign of $f'$ change at $x = 3$? Check: no, since $(x - 3)^2$ is never negative; the sign changes only at $x = 8$."),
                ],
            ),
            concept(
                name="Intervals for a Trigonometric Function", role="apply", pages="156 to 158", videos=[V212],
                diagrams=[I_TRIG],
                objective="Find intervals of increase and decrease of a trigonometric function on a closed interval and decide which end points may be included.",
                bloom="Apply", key_terms=["closed interval", "end points", "continuity"],
                blocks=[
                    ("text", "On a limited interval, keep only the zeros of the derivative that lie in it. First write the half open or open intervals on which the sign is clear. Then use continuity and the derivative test to close them."),
                    ("teaching_example", r"Let $v(x) = \sqrt{3}\sin x + \cos x$, $x \in [0, 2\pi]$. Then $v'(x) = \sqrt{3}\cos x - \sin x$." "\n"
                                         r"$v'(x) = 0$ gives $\tan x = \sqrt{3}$, so $x = \frac{\pi}{3}, \frac{4\pi}{3}$." "\n"
                                         r"$v'(x) > 0$ on $\left[0, \frac{\pi}{3}\right)$ and $\left(\frac{4\pi}{3}, 2\pi\right]$; $v'(x) < 0$ on $\left(\frac{\pi}{3}, \frac{4\pi}{3}\right)$." "\n"
                                         r"Since $v$ is continuous, $v$ is increasing on $\left[0, \frac{\pi}{3}\right]$ and on $\left[\frac{4\pi}{3}, 2\pi\right]$, and decreasing on $\left[\frac{\pi}{3}, \frac{4\pi}{3}\right]$."),
                    ("watch_for", r"Watch the range of the inner angle. For $\sin 5x$ with $x \in [0, \pi]$, the angle $5x$ runs over $[0, 5\pi]$, so look for zeros of $\cos 5x$ over that whole range."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg10", "eg11", "eg12", "eg13"],
           summary="Intervals of increase and decrease for a quadratic, a cubic and two trigonometric functions."),
    qtopic(group="Exercise 6.2", qids=["ex6.2.q4", "ex6.2.q5", "ex6.2.q6"],
           summary="Finding intervals of increase and decrease of polynomial functions."),
    topic(
        name="Proving Behaviour from a Harder Derivative", sections=["6.3"],
        objective="Prove that functions with logarithms, fractions or trigonometric terms increase by deciding the sign of the derivative.",
        summary="A routine for turning a complicated derivative into factors whose signs can be read.",
        concepts=[
            concept(
                name="Deciding the Sign of a Harder Derivative", role="apply", pages="156 to 158", videos=[V213],
                diagrams=[I_HARDER],
                objective="Rewrite a derivative involving logarithms, fractions or trigonometric functions so that its sign can be read.",
                bloom="Analyse", key_terms=["domain", "single fraction", "factors"],
                blocks=[
                    ("explore", r"Before you read the order of work, open the tool Rewrite Until the Sign Shows. Rewrite each derivative until the sign of every factor can be justified on its domain, and look for a second route to the same verdict."),
                    ("text", "When the derivative is not a simple polynomial, work in this order.\n"
                             r"$1$. Write down the domain." "\n"
                             r"$2$. Combine everything into one fraction." "\n"
                             r"$3$. Factorise the numerator and the denominator." "\n"
                             r"$4$. Decide the sign of each factor on the domain."),
                    ("formula", r"Useful facts: $u^2 \ge 0$; $-1 \le \sin x \le 1$ and $-1 \le \cos x \le 1$; $e^{x} > 0$." "\n"
                                r"$\frac{d}{dx}\log u = \frac{1}{u}\frac{du}{dx}$ for $u > 0$, and $\frac{d}{dx}\log |u| = \frac{1}{u}\frac{du}{dx}$ for $u \ne 0$."),
                    ("teaching_example", r"Partly worked. Show that $s(x) = x - \log(1 + x^2)$ is increasing on $\mathbf{R}$." "\n"
                                         r"Step 1: $1 + x^2 > 0$, so the domain is $\mathbf{R}$." "\n"
                                         r"Step 2: $s'(x) = 1 - $ ____." "\n"
                                         r"Step 3: as one fraction, $s'(x) = \frac{(x - \square)^2}{1 + x^2}$." "\n"
                                         r"Step 4: $s'(x)$ ____ $0$, with equality only at $x = $ ____, so $s$ is ____." "\n"
                                         r"Check: $\frac{2x}{1 + x^2}$; $\frac{(x - 1)^2}{1 + x^2}$; $\ge$; $1$; increasing."),
                ],
            ),
        ],
    ),
    qtopic(group="Exercise 6.2", qids=["ex6.2.q7", "ex6.2.q8", "ex6.2.q9", "ex6.2.q10"],
           summary="Increasing functions involving logarithms, a squared product and a trigonometric quotient."),
    topic(
        name="Neither Way, Constants and Choices", sections=["6.3"],
        objective="Show that a function goes neither way, find constants that make it increase, and test intervals in multiple choice items.",
        summary="Disproving strict behaviour on an interval, finding admissible constants and checking every option.",
        concepts=[
            concept(
                name="Showing a Function Goes Neither Way", role="apply", pages="154 to 159", videos=[V214],
                diagrams=[I_NEITHER],
                objective="Show that a function is neither strictly increasing nor strictly decreasing on an interval.",
                bloom="Analyse", key_terms=["change of sign"],
                blocks=[
                    ("text", r"To show that $f$ is neither strictly increasing nor strictly decreasing on an interval $I$, find a part of $I$ where $f' < 0$ and a part where $f' > 0$."),
                    ("teaching_example", r"Let $m(x) = x^2 - 6x + 2$ on $(1, 6)$. Then $m'(x) = 2x - 6$." "\n"
                                         r"$m'(x) < 0$ on $(1, 3)$ and $m'(x) > 0$ on $(3, 6)$." "\n"
                                         r"Also $m(2) = -6$, $m(3) = -7$ and $m(5) = -3$: the values go down and then up." "\n"
                                         r"So $m$ is neither strictly increasing nor strictly decreasing on $(1, 6)$."),
                    ("watch_for", "Comparing the values at the two ends alone proves nothing. Look at values or signs inside the interval."),
                    ("predict", r"Is $n(x) = x^2 - 12x$ strictly increasing on $(7, 9)$, and on $(5, 9)$? Check: yes on $(7, 9)$, since $n'(x) = 2x - 12 > 0$ there; no on $(5, 9)$, since $n'$ changes sign at $6$. The answer depends on the interval."),
                ],
            ),
            concept(
                name="Finding a Constant and Testing Options", role="apply", pages="155 to 159", videos=[V215],
                diagrams=[I_CONSTANT],
                objective="Find the values of a constant that make a function increase on an interval.", bloom="Apply",
                key_terms=["parameter", "multiple choice"],
                blocks=[
                    ("text", r"A function containing a constant $k$ is increasing on $[a, b]$ when $f'(x) \ge 0$ on $(a, b)$. So ask how small $f'(x)$ can get on the interval, and for which $k$ it is still not negative."),
                    ("teaching_example", r"Let $g(x) = x^2 + kx - 1$ on $[3, 5]$. Then $g'(x) = 2x + k$." "\n"
                                         r"On $(3, 5)$ we have $g'(x) > 6 + k$, and $g'(x)$ comes as close to $6 + k$ as we please near $3$." "\n"
                                         r"So we need $6 + k \ge 0$, that is, $k \ge -6$." "\n"
                                         r"At $k = -6$, $g'(x) = 2x - 6 > 0$ on $(3, 5)$, so this value is included."),
                    ("note", "In a multiple choice item test every option. To reject an option, one point inside the interval where a continuous derivative has the wrong sign is enough. An item may have more than one correct option."),
                ],
            ),
        ],
    ),
    qtopic(group="Exercise 6.2", qids=["ex6.2.q11", "ex6.2.q12", "ex6.2.q13", "ex6.2.q14", "ex6.2.q15",
                                       "ex6.2.q16", "ex6.2.q17", "ex6.2.q18", "ex6.2.q19"],
           summary="Neither increasing nor decreasing, choices of intervals, a constant to be found and proofs of increase."),
    topic(
        name="Look Back: Increasing and Decreasing", sections=["6.3"],
        objective="Summarise the tests for increasing and decreasing functions and correct common mistakes.",
        summary="Key ideas on rise and fall, two mistakes with counter examples and a self check.",
        concepts=[
            concept(
                name="Key Ideas on Increasing and Decreasing", role="reflect", pages="152 to 159", videos=[V216],
                diagrams=[I_LOOK], misconceptions=["MC4", "MC5"], key_terms=["derivative test", "sign table"],
                blocks=[
                    ("summary", r"$f$ is increasing on $I$ if $x_1 < x_2 \Rightarrow f(x_1) \le f(x_2)$ and strictly increasing if $f(x_1) < f(x_2)$; decreasing and strictly decreasing reverse these." "\n"
                                r"At a point: the property holds on some open interval containing the point." "\n"
                                r"With $f$ continuous on $[a, b]$ and differentiable on $(a, b)$: $f' \ge 0$ gives increasing, $f' \le 0$ gives decreasing, $f' = 0$ gives constant." "\n"
                                r"Method: differentiate, solve $f'(x) = 0$, split the domain, read the sign on each piece."),
                    ("watch_for", r"Mistake: if $f'(c) = 0$ at some point, then $f$ cannot be strictly increasing around $c$." "\n"
                                  r"Counter example: $f(x) = x^5$ is strictly increasing on $\mathbf{R}$ although $f'(0) = 0$."),
                    ("watch_for", r"Mistake: a positive derivative at one point of an interval shows that the function increases on the whole interval." "\n"
                                  r"Counter example: $j(x) = x^2 - 10x$ on $(0, 8)$ has $j'(6) = 2 > 0$, yet $j$ decreases on $(0, 5)$."),
                    ("checklist", "I can state the five definitions of behaviour on an interval.\n"
                                  "I can prove the derivative test from the Mean Value Theorem.\n"
                                  "I can find intervals of increase and decrease with a sign table.\n"
                                  "I can prove that a function is increasing from the sign of its derivative.\n"
                                  "I can find the constants that make a function increase on a given interval."),
                ],
            ),
        ],
    ),
]

TEXT = "TEXT_SUFFICIENT: algebra of the derivative settles the item"
LINE = "ANSWER_IS_FIGURE: the solution marks the dividing points on a number line"

MODULE = module(
    mid="M2", title="Increasing and Decreasing Functions", short="Increasing and Decreasing", sections="6.3",
    pages="152 to 159",
    summary="What it means for a function to increase or decrease, the derivative test with its proof, and the method of finding and proving intervals of increase and decrease.",
    objectives=[
        "Define increasing, decreasing, constant and strictly monotone behaviour on an interval and at a point.",
        "State the derivative test with its conditions and prove it using the Mean Value Theorem.",
        "Find the intervals on which polynomial and trigonometric functions increase or decrease.",
        "Prove that a function increases or decreases by deciding the sign of its derivative.",
        "Find constants that make a function increase, and show that a function goes neither way.",
    ],
    success=[
        "I can decide from the definitions whether a function is increasing or strictly increasing.",
        "I can prove the derivative test.",
        "I can build a sign table and list the intervals of increase and decrease.",
        "I can turn a harder derivative into factors with known signs.",
        "I can find the values of a constant that make a function increase.",
    ],
    minutes=210,
    recall=[
        (r"If $y = x^2 + 5x$, what is $\frac{dy}{dx}$ at $x = 2$?", r"$2(2) + 5 = 9$", "previous module"),
        (r"A quantity $y$ decreases as $x$ increases. What sign does its rate of change $\frac{dy}{dx}$ have?", "Negative.", "previous module"),
        (r"For which real $x$ is $(x - 1)(x - 4) < 0$?", r"$1 < x < 4$", "Class 11"),
        (r"Differentiate $\log x$ (for $x > 0$) and $\cos x$.", r"$\frac{1}{x}$ and $-\sin x$", "the chapter on continuity and differentiability"),
    ],
    progression={
        "Hook": ("Four values of a cubic suggest a rise that a fifth value overturns.", "Video C6-V201; hook card"),
        "Recall": ("Rates and their signs from the previous module, a quadratic inequality and two derivatives.", "Recall block"),
        "Explore": ("Value tables of the square function and slopes along a parabola.", "Cards on the square function and on slopes"),
        "Understand": ("The five behaviours on graphs and the wider form of the test.", "Videos C6-V204 and C6-V209"),
        "Formalise": ("Definitions of behaviour on an interval and at a point; statement of the derivative test.", "Teaching cards"),
        "Derive and Prove": ("Proof of all three parts of the derivative test from the Mean Value Theorem.", "Video C6-V208"),
        "Apply": ("Sign tables, trigonometric intervals, harder derivatives and constants.", "Examples 7 to 13; videos C6-V211 to C6-V215; partly worked examples"),
        "Practise": ("Proofs of increase and interval finding.", "Exercise 6.2 questions 1 to 19"),
        "Challenge": ("The trigonometric quotient, the hundredth power and the constant to be found.", "Exercise 6.2 questions 9, 13 and 14"),
        "Reflect": ("Summary and two mistakes with counter examples.", "Look Back card; video C6-V216"),
    },
    misconceptions=["MC4", "MC5"],
    topics=TOPICS,
    questions=QUESTIONS,
    diagram_decisions={
        "eg7": ("none", "none", "TEXT_SUFFICIENT: a proof from the definition"),
        "eg8": ("none", "none", TEXT),
        "eg9": ("none", "optional", "ANSWER_IS_FIGURE: a graph of cosine shows the three claims together"),
        "eg10": ("none", "required", LINE),
        "eg11": ("none", "required", LINE),
        "eg12": ("none", "required", LINE),
        "eg13": ("none", "required", LINE),
        "ex6.2.q1": ("none", "none", TEXT),
        "ex6.2.q2": ("none", "none", TEXT),
        "ex6.2.q3": ("none", "optional", "ANSWER_IS_FIGURE: one arch of sine shows the three claims together"),
        "ex6.2.q4": ("none", "none", TEXT),
        "ex6.2.q5": ("none", "none", TEXT),
        "ex6.2.q6": ("none", "none", "TEXT_SUFFICIENT: five short sign arguments written in LaTeX"),
        "ex6.2.q7": ("none", "none", TEXT),
        "ex6.2.q8": ("none", "none", TEXT),
        "ex6.2.q9": ("none", "none", TEXT),
        "ex6.2.q10": ("none", "none", TEXT),
        "ex6.2.q11": ("none", "none", TEXT),
        "ex6.2.q12": ("none", "none", TEXT),
        "ex6.2.q13": ("none", "none", "TEXT_SUFFICIENT: the argument compares the sizes of two terms"),
        "ex6.2.q14": ("none", "none", TEXT),
        "ex6.2.q15": ("none", "none", TEXT),
        "ex6.2.q16": ("none", "none", TEXT),
        "ex6.2.q17": ("none", "none", TEXT),
        "ex6.2.q18": ("none", "none", TEXT),
        "ex6.2.q19": ("none", "none", TEXT),
    },
)
