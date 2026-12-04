# -*- coding: utf-8 -*-
"""M3: Maxima, Minima and the Derivative Tests (6.4, pages 159 to 167; Exercise 6.3 Q1 to Q4 on pages 174 and 175)."""
from dsl import module, topic, qtopic, concept, q, video, concept_image, diagram

SOLVED = "Solved examples and problem-solving methods"
RECAP = "Concept recap and misconception correction"
CONCEPT = "Concept explanation"
GRAPH = "Graphical or geometrical visualisation"
PROOF = "Mathematical derivations and proofs"
MODEL = "Applications and mathematical modelling"
NONE = ["none: concept only"]

# ------------------------------------------------------------------ card videos
V301 = video(
    vid="C6-V301", title="Where is the Best Value?", concept="Three applied questions that ask for a largest or smallest value",
    pages="159 to 160", objective="Recognise an applied question as a search for the largest or smallest value of a function.",
    category=MODEL,
    scenes=[
        ("0:00-0:50", "A grove of orange trees earns a profit of a x plus b x squared, where x is the number of trees per acre and a and b are constants. How many trees per acre give the most profit?",
         r"$P(x) = ax + bx^2$ beside rows of dots standing for trees."),
        ("0:50-1:50", "A ball is thrown from a building sixty metres high. At horizontal distance x its height is sixty plus x minus x squared over sixty. Pause and compare the height at the start with the height ten metres out.",
         r"$h(x) = 60 + x - \frac{x^2}{60}$ and the path of the ball leaving a building."),
        ("1:50-2:50", "The start is at sixty metres and ten metres out it is already higher, about sixty eight metres. Somewhere it must stop rising. A third question puts a helicopter on the curve y equals x squared plus seven and a soldier at the point one comma two, and asks when the helicopter is nearest.",
         r"$h(0) = 60$, $h(10) = 68\frac{1}{3}$; the curve $y = x^2 + 7$ with the point $(1, 2)$."),
        ("2:50-3:30", "Pause and say what the three questions share. Each asks for a largest or a smallest value of a function. To answer them we first say exactly what those words mean.",
         "The three pictures side by side under the words most, highest and nearest."),
    ],
    equations=[r"$P(x) = ax + bx^2$", r"$h(x) = 60 + x - \frac{x^2}{60}$", r"$y = x^2 + 7$"],
    examples=NONE,
    pauses=[
        ("1:45", r"Find $h(0)$ and $h(10)$ for $h(x) = 60 + x - \frac{x^2}{60}$.", r"$h(0) = 60$ and $h(10) = 68\frac{1}{3}$."),
        ("2:58", "What do the profit, ball and helicopter questions have in common?",
         "Each asks for the largest or the smallest value of a quantity given by a function."),
    ],
    takeaway="Many applied questions are searches for the largest or the smallest value of a function.",
    minutes=3.5,
    post_check=[
        (r"For $h(x) = 60 + x - \frac{x^2}{60}$, find $h(60)$.", r"$60$"),
        (r"In the grove question take $a = 10$ and $b = -1$. Find $P(3)$ for $P(x) = ax + bx^2$.", r"$21$"),
    ],
    summary="Poses the questions of the orange grove, the ball from a building and the helicopter, and identifies the common search for a largest or smallest value.",
)

V302 = video(
    vid="C6-V302", title="Maximum, Minimum and Extreme Values",
    concept="Maximum, minimum and extreme values of a function on an interval", pages="160",
    objective="Define maximum, minimum and extreme values on an interval and identify the point and the value.",
    category=CONCEPT,
    scenes=[
        ("0:00-1:00", "Let f be defined on an interval I. It has a maximum value there if some point c of I has f of c at least as big as f of x for every x in I. The number f of c is the maximum value, and c is the point of maximum value.",
         r"A curve over an interval $I$ with its highest point; $f(c) \ge f(x)$ for all $x \in I$."),
        ("1:00-1:50", "For a minimum value, f of c is at most f of x for every x in I. Either kind is called an extreme value, and c is then an extreme point.",
         r"$f(c) \le f(x)$ for all $x \in I$; the words extreme value and extreme point."),
        ("1:50-2:50", "Take g of x equals four minus the square of x minus five, on the whole line. A square is never negative, so g never exceeds four, and equals four at five. Pause and decide whether there is a minimum value.",
         r"$g(x) = 4 - (x - 5)^2 \le 4$, with $g(5) = 4$."),
        ("2:50-4:00", "There is none. Far from five the square is enormous and g drops below any number you name. So g has a maximum value four at the point five, and no minimum value. Keep the value and the point apart.",
         r"$g(105) = -9996$; verdict: maximum value $4$ at $x = 5$, no minimum value."),
    ],
    equations=[r"$f(c) \ge f(x)$ and $f(c) \le f(x)$ for all $x \in I$", r"$g(x) = 4 - (x - 5)^2$"],
    examples=NONE,
    pauses=[("2:45", r"Does $g(x) = 4 - (x - 5)^2$ have a minimum value on $\mathbf{R}$? Why?",
             "No. Its values fall below every number as x moves far from 5.")],
    takeaway="A maximum or minimum value is attained at a point of the interval and compared with every other point of it.",
    minutes=4,
    post_check=[
        (r"Find the maximum value of $f(x) = 7 - (x + 2)^2$ on $\mathbf{R}$ and the point where it occurs.", r"$7$, at $x = -2$."),
        (r"Does $f(x) = x^4 + 6$ have a minimum value on $\mathbf{R}$? If so, state it.", r"Yes, $6$, at $x = 0$."),
    ],
    summary="Defines maximum, minimum and extreme values on an interval and applies the definitions to a downward parabola.",
)

V303 = video(
    vid="C6-V303", title="Reading Extreme Values from Graphs",
    concept="Finding maximum and minimum values from the graph, also at a corner", pages="160 to 161",
    objective="Read maximum and minimum values from a graph, including at a point where the function is not differentiable.",
    category=GRAPH,
    scenes=[
        ("0:00-0:50", "Often the picture is enough. Here is a hill shaped curve. Its highest point sits above c, so f of c is the maximum value. A bowl shaped curve has a lowest point, which gives the minimum value.",
         r"A downward curve with $f(c)$ marked at its top; an upward curve with $f(c)$ marked at its bottom."),
        ("0:50-1:50", "Now a rising segment of the line y equals x plus one, from x equals one to x equals four. Pause and read its minimum and maximum values.",
         r"The segment of $y = x + 1$ from $x = 1$ to $x = 4$ with filled end dots."),
        ("1:50-2:30", "The minimum value is two at x equals one, and the maximum value is five at x equals four. On a segment the extremes sit at the ends.",
         r"$f(1) = 2$ and $f(4) = 5$ highlighted."),
        ("2:30-3:30", "Finally a V shaped graph, mod of x minus four, plus one. Every point is at height one or more. So the minimum value is one at x equals four, a corner where there is no derivative. Graphs can find extreme values even there.",
         r"$r(x) = |x - 4| + 1$ with its corner at $(4, 1)$."),
    ],
    equations=[r"$y = x + 1$, $1 \le x \le 4$", r"$r(x) = |x - 4| + 1$"],
    examples=NONE,
    pauses=[("1:45", r"For $y = x + 1$ on $1 \le x \le 4$, what are the minimum and maximum values and where are they?",
             r"Minimum $2$ at $x = 1$; maximum $5$ at $x = 4$.")],
    takeaway="The lowest and highest points of a graph give the extreme values, even at corners and end points.",
    minutes=3.5,
    post_check=[
        (r"A graph on $[0, 6]$ falls steadily from height $9$ at $x = 0$ to height $1$ at $x = 6$. State its maximum and minimum values.", r"Maximum $9$, minimum $1$."),
        (r"Find the minimum value of $f(x) = |x + 7|$ and the point where it occurs.", r"$0$, at $x = -7$."),
    ],
    summary="Reads extreme values from hill, bowl, segment and corner graphs.",
)

V304 = video(
    vid="C6-V304", title="The Domain Decides the Answer", concept="How extreme values change when the domain changes",
    pages="161 to 162", objective="Find the extreme values of one function on different domains.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "Take d of x equals x minus three, all squared. On the whole line it has the minimum value zero at three and no maximum value.",
         r"$d(x) = (x - 3)^2$ on $\mathbf{R}$ with its lowest point."),
        ("0:50-1:50", "Now cut the domain down to the closed interval from one to six. Pause and find the largest value now.",
         r"The part of the graph over $[1, 6]$ drawn heavily."),
        ("1:50-2:40", "The end values are four at one and nine at six. So a maximum value has appeared, nine at six. The minimum value zero stays, because three is still in the domain.",
         r"$d(1) = 4$, $d(6) = 9$, $d(3) = 0$."),
        ("2:40-3:30", "Move the window to the interval from four to five and the point three drops out. The minimum is then at an end. Always read the domain before you answer. A modulus graph behaves in the same way.",
         r"The part over $[4, 5]$ drawn heavily; a V shaped graph with a shaded window beside it."),
    ],
    equations=[r"$d(x) = (x - 3)^2$ on $\mathbf{R}$, on $[1, 6]$ and on $[4, 5]$"],
    examples=NONE,
    pauses=[("1:45", r"What is the maximum value of $d(x) = (x - 3)^2$ on $[1, 6]$?", r"$9$, at $x = 6$.")],
    takeaway="Extreme values belong to a function together with its domain.",
    minutes=3.5,
    post_check=[
        (r"Find the maximum value of $d(x) = (x - 3)^2$ on $[0, 2]$.", r"$9$, at $x = 0$."),
        (r"Find the minimum value of $d(x) = (x - 3)^2$ on $[7, 9]$.", r"$16$, at $x = 7$."),
    ],
    summary="Shows one squared function gaining a maximum value on a closed interval and changing its minimum when the vertex leaves the domain.",
)

V305 = video(
    vid="C6-V305", title="End Points and Two Guarantees",
    concept="Open and closed intervals, monotonic functions and continuous functions on closed intervals", pages="162",
    objective="Explain why extreme values may be missing on an open interval and state the guarantees on a closed one.",
    category=CONCEPT,
    scenes=[
        ("0:00-1:00", "Take j of x equals two x plus one for x strictly between one and three. It is strictly increasing. Pause and decide whether some point of the interval gives the least value.",
         r"$j(x) = 2x + 1$, $1 < x < 3$, with open circles at both ends."),
        ("1:00-2:00", "No point does. Whatever point you offer, halfway between it and one lies another point of the interval with a smaller value. The same happens near three. So j has neither a minimum value nor a maximum value.",
         r"$x_0$ and $\frac{1 + x_0}{2}$ on the axis, with $j\left(\frac{1 + x_0}{2}\right) < j(x_0)$."),
        ("2:00-2:50", "Put the end points in. On the closed interval the least value is three at one, and the greatest is seven at three.",
         r"Filled circles at $(1, 3)$ and $(3, 7)$."),
        ("2:50-4:00", "A function that is either increasing or decreasing on an interval is called monotonic. On a closed interval a monotonic function takes its extreme values at the ends. More generally, every continuous function on a closed interval has a maximum and a minimum value. We use these two results without proof.",
         "The definition of monotonic and the two results written one under the other."),
    ],
    equations=[r"$j(x) = 2x + 1$ on $(1, 3)$ and on $[1, 3]$"],
    examples=NONE,
    pauses=[("0:55", r"Is there a point of $(1, 3)$ at which $j(x) = 2x + 1$ is least?",
             r"No; for any $x_0$ the point $\frac{1 + x_0}{2}$ gives a smaller value.")],
    takeaway="Closed intervals guarantee extreme values for continuous functions; open intervals guarantee nothing.",
    minutes=4,
    post_check=[
        (r"$f$ is decreasing on $[2, 8]$. At which point does it take its maximum value?", r"At $x = 2$."),
        (r"Find the greatest and the least values of $f(x) = 3x - 2$ on $[2, 6]$.", r"Greatest $16$, least $4$."),
    ],
    summary="Contrasts a linear function on an open and on a closed interval, defines monotonic functions and states two results on extreme values.",
)

V306 = video(
    vid="C6-V306", title="Hills and Valleys", concept="Turning points of a graph", pages="162 to 163",
    objective="Locate turning points on a graph and describe each as a hill or a valley.",
    category=GRAPH,
    scenes=[
        ("0:00-0:50", "Walk along this graph from left to right. It goes down, then up, then down, then up, then down.",
         "A smooth wavy graph with points P, Q, R and S where the direction changes."),
        ("0:50-1:40", "Its behaviour changes at four points, P, Q, R and S. Pause and sort them into tops of hills and bottoms of valleys.",
         "Dashed verticals under P, Q, R and S."),
        ("1:40-2:20", "Q and S are tops of hills. P and R are bottoms of valleys. These are called turning points.",
         "Q and S marked as hills, P and R as valleys; the words turning points."),
        ("2:20-3:00", "Near P the value at P is the smallest, but only near P. So we call it a local, or relative, minimum value. The tops give local, or relative, maximum values.",
         "A small window around P and around Q, showing that comparison is only with nearby points."),
    ],
    equations=["A smooth graph with two hills and two valleys"],
    examples=NONE,
    pauses=[("1:35", "Among P, Q, R and S, which are tops of hills and which are bottoms of valleys?",
             "Q and S are tops of hills; P and R are bottoms of valleys.")],
    takeaway="At a turning point the function changes between decreasing and increasing, giving a local low or a local high.",
    minutes=3,
    post_check=[
        (r"A continuous function is decreasing on $(0, 3)$ and increasing on $(3, 7)$. Is its turning point at $x = 3$ a hill or a valley?", "A valley."),
        (r"A graph has just two valleys, at heights $4$ and $1$. Can $4$ be the smallest value of the whole function?", "No, because the height $1$ is smaller."),
    ],
    summary="Walks along a wavy graph, identifies its turning points and introduces local maximum and local minimum values informally.",
)

V307 = video(
    vid="C6-V307", title="Local Maxima and Local Minima",
    concept="Definition of points of local maxima and minima and their values", pages="163",
    objective="Use the definition to prove that a point is a point of local maximum or local minimum.",
    category=CONCEPT,
    scenes=[
        ("0:00-1:00", "Let c be an interior point of the domain. It is a point of local maximum if for some positive h, f of c is at least f of x for every x within h of c, other than c. For a local minimum, f of c is at most f of x there.",
         r"An interval $(c - h, c + h)$ around a hill and around a valley."),
        ("1:00-2:00", "Take v of x equals x plus nine over x. For positive x, v of x minus six equals x minus three squared over x. Pause and say what this shows at three.",
         r"$v(x) = x + \frac{9}{x}$; for $x > 0$: $v(x) - 6 = \frac{(x - 3)^2}{x}$."),
        ("2:00-3:00", "The right side is never negative for positive x. So v of x is at least six, and three is a point of local minimum with value six. For negative x, v of x plus six is x plus three squared over x.",
         r"$v(x) \ge 6 = v(3)$ for $x > 0$; for $x < 0$: $v(x) + 6 = \frac{(x + 3)^2}{x}$."),
        ("3:00-4:00", "Pause and finish the negative side. A square over a negative number is never positive, so v of x is at most minus six, and minus three is a point of local maximum. Notice that the local maximum value is smaller than the local minimum value.",
         r"$v(x) \le -6 = v(-3)$ for $x < 0$; local maximum value $-6$, local minimum value $6$."),
    ],
    equations=[r"$v(x) - 6 = \frac{(x - 3)^2}{x}$", r"$v(x) + 6 = \frac{(x + 3)^2}{x}$"],
    examples=NONE,
    pauses=[
        ("1:55", r"If $v(x) - 6 = \frac{(x - 3)^2}{x}$ for $x > 0$, what kind of point is $x = 3$?", r"A point of local minimum, with value $6$."),
        ("3:08", r"What does $v(x) + 6 = \frac{(x + 3)^2}{x}$ say when $x < 0$?", r"$v(x) \le -6$, so $x = -3$ is a point of local maximum."),
    ],
    takeaway="Local extrema compare a value only with values near the point; a local maximum can lie below a local minimum.",
    minutes=4,
    post_check=[
        (r"$c$ is a point of local maximum of $f$ and $f(c) = 2$. Must $f(x) \le 2$ for every $x$ in the domain?", r"No, only for $x$ in some interval around $c$."),
        (r"Is $x = 0$ a point of local minimum of $f(x) = x^2 + 8$? State the value.", r"Yes, with local minimum value $8$."),
    ],
    summary="States the definition of local maxima and minima and proves both kinds for a function made of a number and a reciprocal.",
)

V308 = video(
    vid="C6-V308", title="The Slope at a Smooth Turn", concept="Why the derivative should vanish at a smooth turning point",
    pages="163 to 164", objective="Argue from the signs of the derivative that it should vanish at a smooth local maximum or minimum.",
    category=PROOF,
    scenes=[
        ("0:00-1:00", "Look closely at a smooth hill with its top above c. Just before c the function is increasing, so the slope is positive. Just after c it is decreasing, so the slope is negative.",
         r"A smooth hill with segments: $f'(x) > 0$ on $(c - h, c)$ and $f'(x) < 0$ on $(c, c + h)$."),
        ("1:00-1:50", "Pause and predict the slope exactly at the top.",
         r"The slope segment slides toward $c$."),
        ("1:50-2:30", "On the way from positive to negative the slope of a smooth curve should pass through zero. At a smooth valley the order is negative then positive, and again we expect zero.",
         r"$f'(c) = 0$ at the top; a valley with $f'(x) < 0$ then $f'(x) > 0$."),
        ("2:30-3:30", "Here is an extra reason why a positive slope at c is impossible. If the derivative at c is positive, then close to c the points on the right lie higher than f of c and those on the left lie lower. Such a point is neither a top nor a bottom. A negative slope fails in the same way.",
         r"A rising straight piece through $(c, f(c))$ with higher points on the right and lower points on the left."),
    ],
    equations=[r"$f'(x) > 0$ on $(c - h, c)$, $f'(x) < 0$ on $(c, c + h)$", r"$\frac{f(x) - f(c)}{x - c} > 0$ near $c$ if $f'(c) > 0$"],
    examples=NONE,
    pauses=[("1:45", r"The slope is positive just before $c$ and negative just after it. What do you expect $f'(c)$ to be for a smooth curve?", r"$0$")],
    takeaway=r"At a local maximum or minimum where the derivative exists, it must be zero.",
    minutes=3.5,
    post_check=[
        (r"For $f(x) = (x - 7)^2$, what is the sign of $f'(x)$ just to the left of its valley?", "Negative."),
        (r"For $f(x) = 9 - (x - 4)^2$, what is $f'(4)$?", r"$0$"),
    ],
    summary="Argues from the change of slope that the derivative vanishes at a smooth turning point and explains why a nonzero slope is impossible there.",
)

V309 = video(
    vid="C6-V309", title="Where Local Extrema Can Hide", concept="Necessary condition for a local extremum and critical points",
    pages="164", objective="Find the critical points of a function and explain their role.",
    category=CONCEPT,
    scenes=[
        ("0:00-1:00", "Here is the theorem, stated without proof. If f is defined on an open interval and has a local maximum or minimum at c, then either the derivative at c is zero, or f is not differentiable at c.",
         r"Local extremum at $c$ $\Rightarrow$ $f'(c) = 0$ or $f$ not differentiable at $c$."),
        ("1:00-2:00", "Compare a smooth top, y equals four minus x squared, with a sharp top, y equals three minus mod x minus one. Pause and ask whether the sharp one has a derivative at its tip.",
         r"$y = 4 - x^2$ and $y = 3 - |x - 1|$ side by side."),
        ("2:00-3:00", "It has none, since the slope jumps from plus one to minus one. Both kinds of point are called critical points: the derivative is zero there, or does not exist.",
         r"Slopes $+1$ and $-1$ at $x = 1$; the definition of a critical point."),
        ("3:00-3:40", "Now find the critical points of k of x equals x cubed plus three x squared minus twenty four x plus one. Pause and try.",
         r"$k(x) = x^3 + 3x^2 - 24x + 1$."),
        ("3:40-4:30", "The derivative is three times x plus four times x minus two, so the critical points are minus four and two. They are only candidates. Another test will decide what each one is.",
         r"$k'(x) = 3(x + 4)(x - 2)$; critical points $-4$ and $2$."),
    ],
    equations=[r"$f'(c) = 0$ or $f'(c)$ does not exist", r"$k'(x) = 3(x + 4)(x - 2)$"],
    examples=NONE,
    pauses=[
        ("1:50", r"Does $y = 3 - |x - 1|$ have a derivative at $x = 1$?", r"No. The slope is $1$ on the left and $-1$ on the right."),
        ("3:35", r"Find the critical points of $x^3 + 3x^2 - 24x + 1$.", r"$x = -4$ and $x = 2$."),
    ],
    takeaway="On an open interval, local extrema can occur only at critical points.",
    minutes=4.5,
    post_check=[
        (r"What is the critical point of $f(x) = |x - 8|$?", r"$x = 8$"),
        (r"Find the critical points of $f(x) = x^3 - 48x$.", r"$x = -4$ and $x = 4$"),
        (r"A function is differentiable at $c$ with $f'(c) = 5$. Can $c$ be a point of local maximum on an open interval?", "No."),
    ],
    summary="States the condition that local extrema occur only where the derivative vanishes or fails to exist, defines critical points and finds them for a cubic.",
)

V310 = video(
    vid="C6-V310", title="A Zero Slope is Not Enough", concept="The converse of the necessary condition is false",
    pages="164", objective="Show by a counter example that a zero derivative need not give a local extremum.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "The theorem says that a smooth local extremum forces a zero derivative. Does a zero derivative force an extremum? Look at f of x equals x cubed.",
         r"$f(x) = x^3$, $f'(x) = 3x^2$, $f'(0) = 0$."),
        ("0:50-1:30", "The slope at zero is zero, yet the values are negative just to the left and positive just to the right. Zero is neither a top nor a bottom.",
         r"The graph of $x^3$ with a flat tangent at the origin."),
        ("1:30-2:20", "Try x minus two, all cubed. Pause and compare its values at one point nine, two, and two point one.",
         r"$f(x) = (x - 2)^3$ with $f'(2) = 0$."),
        ("2:20-3:00", "They are minus point zero zero one, zero and point zero zero one. The values keep climbing through the point. So the converse of the theorem is false.",
         r"$f(1.9) = -0.001$, $f(2) = 0$, $f(2.1) = 0.001$."),
    ],
    equations=[r"$f(x) = x^3$", r"$f(x) = (x - 2)^3$"],
    examples=NONE,
    pauses=[("2:15", r"For $f(x) = (x - 2)^3$, find $f(1.9)$, $f(2)$ and $f(2.1)$.", r"$-0.001$, $0$ and $0.001$.")],
    takeaway="A zero derivative gives a candidate, not a verdict.",
    minutes=3,
    post_check=[
        (r"What is $f'(-1)$ for $f(x) = (x + 1)^3$?", r"$0$"),
        (r"Is $x = -1$ a point of local maximum or minimum of $(x + 1)^3$?", "Neither; the values are smaller to the left and larger to the right."),
    ],
    summary="Uses two cubes to show that a point with zero derivative need not be a local maximum or minimum.",
)

V311 = video(
    vid="C6-V311", title="The First Derivative Test", concept="Classifying a critical point by the change of sign of the derivative",
    pages="164 to 165", objective="Classify a critical point from the signs of the derivative on its two sides.",
    category=CONCEPT,
    scenes=[
        ("0:00-1:00", "Let c be a critical point at which f is continuous. Watch the sign of the derivative as x moves through c. From positive to negative means climb then fall, so c is a point of local maximum.",
         r"Sign strip $+ \mid c \mid -$ with a hill."),
        ("1:00-1:50", "Now suppose the derivative is negative just before c and positive just after it. Pause and name the kind of point.",
         r"Sign strip $- \mid c \mid +$."),
        ("1:50-2:40", "It is a fall then a climb, a point of local minimum.",
         r"A valley under the strip $- \mid c \mid +$."),
        ("2:40-3:30", "The third case is no change of sign at all. Then c is neither, and we call it a point of inflection. Its picture is a flat spot on a climbing or falling graph.",
         r"Sign strips $+ \mid c \mid +$ and $- \mid c \mid -$ with flat spots."),
        ("3:30-4:30", "Two reminders. The test looks only at points sufficiently close to c. And the value f of c at a point of local maximum is the local maximum value, with the same wording for a minimum.",
         r"A narrow window around $c$; the words local maximum value $= f(c)$."),
    ],
    equations=["Three sign strips around a critical point"],
    examples=NONE,
    pauses=[("1:45", r"$f'(x) < 0$ just left of $c$ and $f'(x) > 0$ just right of $c$, with $f$ continuous at $c$. What is $c$?",
             "A point of local minimum.")],
    takeaway="Positive to negative gives a local maximum, negative to positive a local minimum, no change gives neither.",
    minutes=4.5,
    post_check=[
        (r"$f'(x) = (x - 4)(x - 9)$. Is $x = 4$ a point of local maximum or of local minimum of $f$?", "A point of local maximum."),
        (r"$f'(x) = x^2(x - 7)$. What kind of point is $x = 0$?", "A point of inflection, neither a local maximum nor a local minimum."),
    ],
    summary="States the first derivative test through sign strips for the three possible cases and fixes the wording of local values.",
)

V312 = video(
    vid="C6-V312", title="Smooth and Sharp Extrema", concept="Smooth and non differentiable points of local maxima and minima",
    pages="165", objective="Classify smooth and sharp turning points of a graph and relate each to the derivative.",
    category=GRAPH,
    scenes=[
        ("0:00-1:00", "This graph has four special points. At c one there is a smooth top with a flat tangent. At c two there is a smooth bottom, again with a flat tangent.",
         r"A graph with $c_1$ and $c_2$ and horizontal tangents: $f'(c_1) = 0$, $f'(c_2) = 0$."),
        ("1:00-1:50", "At c three the graph has a sharp tip, and at c four a sharp bottom. Pause and say what happens to the derivative at these two points.",
         r"Corners above $c_3$ and $c_4$."),
        ("1:50-2:40", "The derivative does not exist there. Yet its sign still changes, from positive to negative at c three and from negative to positive at c four. So these are a local maximum and a local minimum.",
         r"Signs $+, -$ around $c_3$ and $-, +$ around $c_4$."),
        ("2:40-3:30", "So solving derivative equals zero is not the whole search. The corners of a modulus function must be on the list too.",
         r"$r(x) = |x - 4| + 1$ with minimum value $1$ at its corner."),
    ],
    equations=[r"$f'(c_1) = 0 = f'(c_2)$; $f'$ does not exist at $c_3$ and $c_4$", r"$r(x) = |x - 4| + 1$"],
    examples=NONE,
    pauses=[("1:45", r"At the sharp points $c_3$ and $c_4$, what can you say about the derivative?", "It does not exist there.")],
    takeaway="Local extrema occur at smooth points with zero derivative and at corners without a derivative.",
    minutes=3.5,
    post_check=[
        (r"$f(x) = 2 - |x - 3|$ has a corner at $x = 3$. Is it a local maximum or a local minimum, and what is the value?", r"A local maximum, with value $2$."),
        (r"List the critical points of $f(x) = |x - 6| + 2$.", r"Only $x = 6$, where $f'$ does not exist."),
    ],
    summary="Examines smooth and sharp tops and bottoms on one graph and shows why corners belong to the critical points.",
)

V313 = video(
    vid="C6-V313", title="Using the First Derivative Test", concept="Finding local extrema of a polynomial from sign changes",
    pages="165 to 166", objective="Find all local maxima and minima of a cubic with the first derivative test and recognise when there are none.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "Find the local extrema of f of x equals x cubed plus three x squared minus nine x plus four.",
         r"$f(x) = x^3 + 3x^2 - 9x + 4$."),
        ("0:50-1:40", "The derivative is three x squared plus six x minus nine. Pause and factorise it to get the critical points.",
         r"$f'(x) = 3x^2 + 6x - 9$."),
        ("1:40-2:40", "It is three times x plus three times x minus one. Near minus three the sign goes from positive to negative. So minus three is a point of local maximum, with value thirty one.",
         r"$f'(x) = 3(x + 3)(x - 1)$; $f(-3) = 31$, local maximum."),
        ("2:40-3:20", "Pause and settle the point one in the same way.",
         r"Sign strip around $x = 1$, empty."),
        ("3:20-4:00", "From negative to positive, so one gives the local minimum value minus one. Compare g of x equals x cubed plus three x. Its derivative never changes sign, so it has no turning point at all.",
         r"$f(1) = -1$, local minimum; $g'(x) = 3x^2 + 3 > 0$."),
    ],
    equations=[r"$f'(x) = 3(x + 3)(x - 1)$", r"$g'(x) = 3x^2 + 3$"],
    examples=NONE,
    pauses=[
        ("1:35", r"Factorise $3x^2 + 6x - 9$ and give the critical points.", r"$3(x + 3)(x - 1)$; $x = -3$ and $x = 1$."),
        ("3:15", r"How does the sign of $3(x + 3)(x - 1)$ change through $x = 1$, and what is $f(1)$?", r"Negative to positive; local minimum value $-1$."),
    ],
    takeaway="Factorise the derivative, follow its sign through each critical point, and state both the point and the value.",
    minutes=4,
    post_check=[
        (r"$f'(x) = (x - 6)(x + 1)$. Is $x = -1$ a point of local maximum or minimum?", "A point of local maximum."),
        (r"Does $f(x) = x^3 + 5x$ have any local maximum or minimum?", r"No, $f'(x) = 3x^2 + 5 > 0$ everywhere."),
        (r"$f'(x) = (x - 2)^2$. What kind of point is $x = 2$?", "A point of inflection."),
    ],
    summary="Applies the first derivative test to a cubic with two critical points and contrasts it with a cubic whose derivative never changes sign.",
)

V314 = video(
    vid="C6-V314", title="How the Slope Changes at a Turn", concept="The sign of the second derivative at hills and valleys",
    pages="166", objective="Relate the sign of the second derivative at a stationary point to a hill or a valley.",
    category=GRAPH,
    scenes=[
        ("0:00-0:50", "Two curves, A of x equals ten x minus x squared, and B of x equals x squared minus ten x. Both have a flat tangent at five.",
         r"$A(x) = 10x - x^2$ and $B(x) = x^2 - 10x$."),
        ("0:50-1:50", "For A the slopes at four, five and six are two, zero and minus two. The slope is falling. Pause and say what sign the second derivative of A has.",
         r"$A'(4) = 2$, $A'(5) = 0$, $A'(6) = -2$."),
        ("1:50-2:40", "A double dash is minus two, negative, and the curve has a hill. Now do B yourself: find its slopes and second derivative.",
         r"$A''(x) = -2$; empty boxes for $B$."),
        ("2:40-3:30", "The slopes are minus two, zero and two, rising, and the second derivative is two, positive. The curve has a valley. So at a flat tangent the second derivative seems to tell hill from valley.",
         r"$B'(4) = -2$, $B'(5) = 0$, $B'(6) = 2$, $B''(x) = 2$."),
    ],
    equations=[r"$A'(x) = 10 - 2x$, $A''(x) = -2$", r"$B'(x) = 2x - 10$, $B''(x) = 2$"],
    examples=NONE,
    pauses=[
        ("1:45", r"The slope of $A$ drops from $2$ to $-2$ through $x = 5$. What is the sign of $A''$?", "Negative."),
        ("2:30", r"For $B(x) = x^2 - 10x$ find $B'(4)$, $B'(6)$ and $B''(x)$.", r"$-2$, $2$ and $2$."),
    ],
    takeaway="A falling slope through zero makes a hill; a rising slope through zero makes a valley.",
    minutes=3.5,
    post_check=[
        (r"For $C(x) = 4x - x^2$, what is $C''(x)$?", r"$-2$"),
        (r"For $E(x) = x^2 + 6x$, find $E''(x)$ and say whether the flat point $x = -3$ is a hill or a valley.", r"$E''(x) = 2$; a valley."),
    ],
    summary="Compares the slopes and second derivatives of two parabolas at their flat points.",
)

V315 = video(
    vid="C6-V315", title="The Second Derivative Test", concept="Classifying a stationary point by the sign of the second derivative",
    pages="166", objective="State the second derivative test, justify it from the first derivative test and apply it.",
    category=PROOF,
    scenes=[
        ("0:00-1:00", "Let f be twice differentiable at c, which means its second order derivative exists there. If the first derivative is zero and the second is negative, c is a point of local maximum. If the second is positive, a local minimum. If the second is also zero, the test fails.",
         r"$f'(c) = 0$: $f''(c) < 0$ maximum; $f''(c) > 0$ minimum; $f''(c) = 0$ test fails."),
        ("1:00-2:10", "Why? Here is an extra explanation. The second derivative at c is the limit of f dash of c plus h, divided by h. If this is negative, then for small h the slope at c plus h has the sign opposite to h. So the slope goes from positive to negative, and the first test gives a maximum.",
         r"$f''(c) = \lim_{h \to 0} \frac{f'(c + h)}{h} < 0$."),
        ("2:10-3:00", "Apply it to f of x equals x cubed minus twelve x squared plus forty five x. The derivative is three times x minus three times x minus five. Pause and find the second derivative at three.",
         r"$f'(x) = 3(x - 3)(x - 5)$."),
        ("3:00-4:00", "The second derivative is six x minus twenty four, which is minus six at three. So three is a point of local maximum with value fifty four. Pause and handle five.",
         r"$f''(3) = -6 < 0$, $f(3) = 54$."),
        ("4:00-5:00", "At five the second derivative is six, positive, so there is a local minimum, with value fifty. Notice how quickly the test decided both points.",
         r"$f''(5) = 6 > 0$, $f(5) = 50$."),
    ],
    equations=[r"$f''(c) = \lim_{h \to 0}\frac{f'(c + h) - f'(c)}{h}$", r"$f''(x) = 6x - 24$"],
    examples=NONE,
    pauses=[
        ("2:55", r"If $f'(x) = 3(x - 3)(x - 5)$, find $f''(3)$.", r"$-6$"),
        ("3:55", r"What does the test say at $x = 5$?", r"$f''(5) = 6 > 0$, a point of local minimum."),
    ],
    takeaway=r"At a point with $f'(c) = 0$, a negative $f''(c)$ means maximum and a positive $f''(c)$ means minimum.",
    minutes=5,
    post_check=[
        (r"$f'(2) = 0$ and $f''(2) = 7$. What is $x = 2$?", "A point of local minimum."),
        (r"$f'(-1) = 0$ and $f''(-1) = -4$. What is $x = -1$?", "A point of local maximum."),
        (r"Find the local minimum value of $f(x) = x^2 - 16x$ with the second derivative test.", r"$-64$, at $x = 8$, where $f'' = 2 > 0$."),
    ],
    summary="States the second derivative test, explains it through the first derivative test and applies it to a cubic with two stationary points.",
)

V316 = video(
    vid="C6-V316", title="When the Second Test is Silent", concept="Cases with both derivatives zero",
    pages="166 to 167", objective="Handle a stationary point at which the second derivative is also zero.",
    category=CONCEPT,
    scenes=[
        ("0:00-1:00", "Three functions, x to the fourth, minus x to the fourth, and x cubed. At zero each has first derivative zero and second derivative zero. The second test says nothing.",
         r"$x^4$, $-x^4$, $x^3$ with $f'(0) = f''(0) = 0$."),
        ("1:00-1:50", "Go back to the first derivative test. For x to the fourth, pause and follow the sign of four x cubed through zero.",
         r"$f(x) = x^4$, $f'(x) = 4x^3$."),
        ("1:50-2:40", "Negative before and positive after, so x to the fourth has a local minimum at zero. For minus x to the fourth the signs are reversed, giving a local maximum.",
         r"$x^4$: local minimum; $-x^4$: local maximum."),
        ("2:40-3:20", "Now x cubed. Pause and decide.",
         r"$f(x) = x^3$, $f'(x) = 3x^2$."),
        ("3:20-4:00", "Three x squared is positive on both sides, so zero is a point of inflection. Three different answers from the same two zeros. So say the test fails, never say there is no extremum.",
         r"$x^3$: point of inflection."),
    ],
    equations=[r"$f'(x) = 4x^3$, $-4x^3$, $3x^2$"],
    examples=NONE,
    pauses=[
        ("1:45", r"What is the sign of $4x^3$ just left and just right of $0$?", "Negative on the left, positive on the right."),
        ("3:15", r"What kind of point is $x = 0$ for $f(x) = x^3$?", "A point of inflection."),
    ],
    takeaway="When both derivatives vanish, the first derivative test must decide.",
    minutes=4,
    post_check=[
        (r"For $f(x) = (x - 1)^4$, find $f''(1)$ and say what kind of point $x = 1$ is.", r"$f''(1) = 0$; a point of local minimum."),
        (r"For $f(x) = x^5$, what kind of point is $x = 0$?", "A point of inflection."),
    ],
    summary="Shows with three powers that a zero second derivative allows a minimum, a maximum or neither.",
)

V317 = video(
    vid="C6-V317", title="Choosing a Test and Ruling Out Extrema",
    concept="Selecting a derivative test and proving that a function has no local extrema", pages="166 to 167",
    objective="Choose a suitable test, classify several stationary points and prove that a function has none.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "Which test to use? The second is quick when the second derivative is easy and not zero. Otherwise use the first. Our example is q of x equals x to the fourth minus eight x squared plus three.",
         r"$q(x) = x^4 - 8x^2 + 3$."),
        ("0:50-1:50", "Pause and find all the points where the derivative of q is zero.",
         r"$q'(x) = 4x^3 - 16x$."),
        ("1:50-3:00", "There are three, minus two, zero and two. The second derivative is twelve x squared minus sixteen. At zero it is minus sixteen, a local maximum with value three. At plus or minus two it is thirty two, local minima with value minus thirteen.",
         r"$q''(0) = -16$, $q(0) = 3$; $q''(\pm 2) = 32$, $q(\pm 2) = -13$."),
        ("3:00-3:50", "Now p of x equals x cubed plus two x plus seven. Pause and explain why it has no local maximum or minimum.",
         r"$p(x) = x^3 + 2x + 7$."),
        ("3:50-4:30", "Its derivative is three x squared plus two, which exists everywhere and is never zero. With no critical point there is nothing to test.",
         r"$p'(x) = 3x^2 + 2 > 0$."),
    ],
    equations=[r"$q''(x) = 12x^2 - 16$", r"$p'(x) = 3x^2 + 2$"],
    examples=NONE,
    pauses=[
        ("1:40", r"Solve $4x^3 - 16x = 0$.", r"$x = -2, 0, 2$"),
        ("3:45", r"Why has $p(x) = x^3 + 2x + 7$ no local extremum?", "Its derivative exists everywhere and is always positive."),
    ],
    takeaway="No critical point means no local extremum; otherwise pick the test that decides fastest.",
    minutes=4.5,
    post_check=[
        (r"Does $f(x) = x^3 + 4x - 1$ have a local maximum or minimum?", "No."),
        (r"For $f(x) = x^4 - 2x^2$, find $f''(1)$ and classify $x = 1$.", r"$f''(1) = 8 > 0$, a point of local minimum."),
    ],
    summary="Classifies three stationary points of a quartic by the second derivative test and proves that a cubic with positive derivative has no local extremum.",
)

V318 = video(
    vid="C6-V318", title="Look Back: Peaks and Valleys", concept="Recap of local extrema and four common mistakes",
    pages="159 to 167", objective="Summarise the two derivative tests and correct four common misconceptions.",
    category=RECAP,
    scenes=[
        ("0:00-0:50", "Local extrema can only be at critical points. Two tests sort them. Now four traps. First, every zero of the derivative is a maximum or a minimum. Pause and think of x minus two, cubed.",
         r"Claim 1 and $f(x) = (x - 2)^3$."),
        ("0:50-1:40", "Its derivative vanishes at two, but the values rise straight through. Second trap: extrema occur only where the derivative is zero. Mod of x minus four, plus one, has its minimum at a corner.",
         r"$(x - 2)^3$ rising through $2$; $|x - 4| + 1$ with minimum $1$ at $x = 4$."),
        ("1:40-2:40", "Third trap: if both derivatives vanish, there is no extremum. Pause and test x to the fourth at zero.",
         r"Claim 3 and $f(x) = x^4$."),
        ("2:40-3:30", "It has a minimum at zero. The second test merely fails. Fourth trap: a local maximum value always beats a local minimum value.",
         r"$x^4$ with minimum at $0$; claim 4."),
        ("3:30-4:30", "For x plus nine over x the local maximum value is minus six and the local minimum value is six. Local values compare only with neighbours.",
         r"$x + \frac{9}{x}$: local maximum $-6$ at $x = -3$, local minimum $6$ at $x = 3$."),
    ],
    equations=[r"$(x - 2)^3$, $|x - 4| + 1$, $x^4$, $x + \frac{9}{x}$"],
    examples=NONE,
    pauses=[
        ("0:48", r"Is $x = 2$ a maximum or a minimum of $(x - 2)^3$, given that the derivative is zero there?", "Neither."),
        ("2:35", r"$x^4$ has $f'(0) = f''(0) = 0$. Is $0$ an extreme point?", "Yes, a point of local minimum."),
    ],
    takeaway="List all critical points, test each one honestly, and compare local values only with neighbours.",
    minutes=4.5,
    post_check=[
        (r"Find the critical points of $f(x) = x^3 - 75x$.", r"$x = -5$ and $x = 5$"),
        (r"Find the minimum value of $f(x) = |x + 3| - 2$ and where it occurs.", r"$-2$, at $x = -3$."),
        (r"For $f(x) = -(x - 4)^6$, what kind of point is $x = 4$?", "A point of local maximum."),
    ],
    summary="Reviews critical points and the two tests and corrects four common mistakes with counter examples.",
)

# ------------------------------------------------------------------ concept images
I_PROBLEMS = concept_image(
    title="Most profit, greatest height, nearest point",
    description=r"Three panels for the three motivating questions: rows of trees with $P(x) = ax + bx^2$, the path of a ball thrown from a building $60$ metres high, and the curve $y = x^2 + 7$ with the point $(1, 2)$. No answer is marked.",
    spec="White background, 16:9, three panels separated by thin grey (#6B7280) lines. Panel one, heading 'Orange grove': a tidy grid of 4 rows of 6 small circles standing for trees, with 'P(x) = ax + bx²' below and 'x trees per acre' under it. Panel two, heading 'Ball from a building': at the left a plain tall rectangle with a height arrow labelled '60 m'; from its top a smooth blue (#0072B2) arc drawn as a dashed path that leaves the roof and rises slightly, fading before it turns; below 'h(x) = 60 + x − x²/60'. Panel three, heading 'Helicopter path': plain axes with the parabola y = x² + 7 in orange (#E69F00) labelled 'y = x² + 7', and a pink (#CC79A7) dot well below its lowest point, to the right of the y axis, labelled 'soldier (1, 2)'. Draw no highest point, no nearest point and no distance line. No people, trees drawn only as circles.",
    labels=["Orange grove", "P(x) = ax + bx²", "x trees per acre", "Ball from a building", "60 m", "h(x) = 60 + x − x²/60",
            "Helicopter path", "y = x² + 7", "soldier (1, 2)"],
    context=r"The three questions of the section: maximise $P(x) = ax + bx^2$, find the greatest height of $h(x) = 60 + x - \frac{x^2}{60}$, and find the least distance from $(1, 2)$ to $y = x^2 + 7$.",
    alt="Three panels showing an orchard, a ball's path from a building and a helicopter's parabolic path above a point.",
    checks=["No maximum height, profit or nearest distance is marked", "The point (1, 2) lies below the lowest point (0, 7) of the curve"],
    must_not_show=["any numerical answer", "a drawn shortest distance"],
)

I_EXTREME = concept_image(
    title="Highest and lowest over an interval",
    description=r"A smooth graph over an interval $I$ with its highest point above $c$ and its lowest point above $d$.",
    spec="White background, 16:9. Draw x and y axes labelled 'x' and 'y' with origin 'O'. Mark an interval on the x axis from x = 1 to x = 8 as a thick grey (#6B7280) segment labelled 'I'. Draw a smooth curve in ink #2B2B2B over that interval passing through (1, 3), rising to its highest point at (3, 7), falling to its lowest point at (6, 1) and rising to (8, 4). Put a blue (#0072B2) dot at the highest point with a dashed vertical to the axis, foot labelled 'c', and the tag 'maximum value f(c)'. Put an orange (#E69F00) dot at the lowest point with a dashed vertical, foot labelled 'd', tag 'minimum value f(d)'.",
    labels=["x", "y", "O", "I", "c", "d", "maximum value f(c)", "minimum value f(d)"],
    context=r"On $I$ the value $f(c)$ is at least every other value and $f(d)$ is at most every other value.",
    alt="A curve over an interval with its highest and lowest points marked.",
    checks=["No point of the curve is higher than the point above c", "No point of the curve is lower than the point above d"],
)

I_READ = concept_image(
    title="Three graphs that show their extremes",
    description=r"Three graphs: $y = 5 - (x - 2)^2$ with its top, the segment of $y = x + 1$ from $x = 1$ to $x = 4$, and $y = (x - 3)^2 + 1$ with its bottom.",
    spec="White background, 16:9, three panels in a row, each with axes 'x', 'y' and origin 'O'. Panel one: y = 5 − (x − 2)² for x from 0 to 4 in ink, blue (#0072B2) dot at (2, 5) labelled '(2, 5)'. Panel two: the segment from (1, 2) to (4, 5) with filled dots at both ends labelled '(1, 2)' and '(4, 5)'. Panel three: y = (x − 3)² + 1 for x from 1 to 5, orange (#E69F00) dot at (3, 1) labelled '(3, 1)'. Under the panels write the equations 'y = 5 − (x − 2)²', 'y = x + 1' and 'y = (x − 3)² + 1'.",
    labels=["x", "y", "O", "(2, 5)", "(1, 2)", "(4, 5)", "(3, 1)", "y = 5 − (x − 2)²", "y = x + 1", "y = (x − 3)² + 1"],
    context=r"The first has maximum value $5$ at $x = 2$; the segment has minimum $2$ at $x = 1$ and maximum $5$ at $x = 4$; the third has minimum $1$ at $x = 3$.",
    alt="A downward parabola, a rising segment and an upward parabola with their key points marked.",
    checks=["The top of the first curve is at (2, 5)", "The segment runs from (1, 2) to (4, 5)", "The bottom of the third curve is at (3, 1)"],
)

I_DOMAIN = concept_image(
    title="Same formula, chosen window",
    description=r"The parabola $y = (x - 3)^2$ drawn faintly, with the part over $1 \le x \le 6$ drawn heavily and its points $(1, 4)$, $(3, 0)$ and $(6, 9)$ marked.",
    spec="White background, 16:9. Axes with x from −1 to 7 and y from 0 to 11, axis names 'x' and 'y', origin 'O', x ticks labelled '1', '3', '6'. Draw y = (x − 3)² faintly in grey (#6B7280) from x = −0.3 to x = 6.3. Redraw the part from x = 1 to x = 6 heavily in blue (#0072B2) with filled dots at (1, 4) and (6, 9) and a dot at (3, 0). Label the dots '(1, 4)', '(3, 0)' and '(6, 9)'. Write 'y = (x − 3)²' beside the curve and '1 ≤ x ≤ 6' under the axis.",
    labels=["x", "y", "O", "1", "3", "6", "(1, 4)", "(3, 0)", "(6, 9)", "y = (x − 3)²", "1 ≤ x ≤ 6"],
    context=r"$d(1) = 4$, $d(3) = 0$, $d(6) = 9$; on $[1, 6]$ the maximum value is $9$ and the minimum value is $0$.",
    alt="A parabola with the part between 1 and 6 highlighted and three points marked.",
    checks=["The highlighted part starts at (1, 4) and ends at (6, 9)", "The lowest point is (3, 0)"],
)

I_ENDS = concept_image(
    title="Open ends against closed ends",
    description=r"The line $y = 2x + 1$ drawn twice: for $1 < x < 3$ with open circles at the ends, and for $1 \le x \le 3$ with filled dots.",
    spec="White background, 16:9, two panels, each with axes 'x', 'y', origin 'O', x ticks '1' and '3', y ticks '3' and '7'. Left panel: the segment from (1, 3) to (3, 7) in blue (#0072B2) with hollow circles at both ends, caption '1 < x < 3'. Right panel: the same segment with filled dots at both ends, caption '1 ≤ x ≤ 3'. A line along the top reads 'y = 2x + 1'.",
    labels=["x", "y", "O", "1", "3", "7", "y = 2x + 1", "1 < x < 3", "1 ≤ x ≤ 3"],
    context=r"On $(1, 3)$ the values fill $(3, 7)$ and no extreme value is attained; on $[1, 3]$ the minimum is $3$ and the maximum is $7$.",
    alt="The same line segment with hollow ends in one panel and filled ends in the other.",
    checks=["The left segment has hollow circles at both ends", "The right segment has filled dots at both ends"],
)

I_HILLS = concept_image(
    title="Four places where the graph turns",
    description=r"A smooth wavy graph with four points $P$, $Q$, $R$ and $S$ where it changes direction. Nothing names them as hills or valleys.",
    spec="White background, 16:9. Axes 'x' and 'y' with origin 'O'. Draw a smooth curve in ink through (0.5, 3), down to a bottom at (1.5, 1), up to a top at (3, 5), down to a bottom at (4.5, 2), up to a top at (6, 4) and down to (7, 2.5). Mark the four turning places with pink (#CC79A7) dots labelled 'P' at (1.5, 1), 'Q' at (3, 5), 'R' at (4.5, 2) and 'S' at (6, 4), each with a dashed grey (#6B7280) vertical to the x axis.",
    labels=["x", "y", "O", "P", "Q", "R", "S"],
    context=r"$P$ and $R$ are bottoms of valleys, $Q$ and $S$ tops of hills; the card asks the student to say so, so the picture does not.",
    alt="A wavy graph with four marked points where it changes direction.",
    checks=["P is lower than R and Q is higher than S", "The curve is smooth at all four points", "No word hill, valley, maximum or minimum appears"],
)

I_LOCAL = concept_image(
    title="Compare only inside a small window",
    description=r"A hill with the window $(c - h, c + h)$ around its top and a valley with a window around its bottom.",
    spec="White background, 16:9, two panels. Left: a smooth hill; on the x axis mark 'c − h', 'c' and 'c + h', shade the strip between c − h and c + h lightly in blue (#0072B2), dot at the top with a dashed vertical to c, tag 'local maximum value f(c)'. Right: a smooth valley with the same three axis marks, the strip shaded lightly in orange (#E69F00), dot at the bottom, tag 'local minimum value f(c)'.",
    labels=["c − h", "c", "c + h", "local maximum value f(c)", "local minimum value f(c)"],
    context=r"At a point of local maximum $f(c) \ge f(x)$ on $(c - h, c + h)$; at a point of local minimum $f(c) \le f(x)$ there.",
    alt="A hill and a valley, each with a shaded window around its turning point.",
    checks=["c is midway between c − h and c + h", "In the left window no point is higher than the dot", "In the right window no point is lower than the dot"],
)

I_ZERO = concept_image(
    title="The slope on its way from plus to minus",
    description=r"A smooth hill with a rising slope segment, a horizontal segment at the top above $c$ and a falling segment, and the mirror picture for a valley.",
    spec="White background, 16:9, two panels. Left: a smooth hill; three short pink (#CC79A7) tangent segments, one rising on the left tagged 'f′(x) > 0', one horizontal at the top tagged 'f′(c) = 0', one falling on the right tagged 'f′(x) < 0'; dashed vertical from the top to the axis, foot 'c'. Right: a smooth valley with the segments falling ('f′(x) < 0'), horizontal ('f′(c) = 0') and rising ('f′(x) > 0'), foot 'c'.",
    labels=["f′(x) > 0", "f′(c) = 0", "f′(x) < 0", "c"],
    context=r"Near a smooth local maximum the derivative passes from positive through zero to negative, and the reverse at a minimum.",
    alt="Tangent segments on a hill and on a valley, horizontal at the turning point.",
    checks=["The middle segment in each panel is horizontal", "The hill slopes run up, flat, down", "The valley slopes run down, flat, up"],
)

I_CRITICAL = concept_image(
    title="Two kinds of critical point",
    description=r"A smooth top on $y = 4 - x^2$ with $f'(0) = 0$ beside a sharp top on $y = 3 - |x - 1|$ where the derivative does not exist.",
    spec="White background, 16:9, two panels with axes 'x', 'y', origin 'O'. Left: y = 4 − x² for x from −2 to 2 in blue (#0072B2), horizontal pink (#CC79A7) segment at (0, 4), caption 'f′(0) = 0', equation 'y = 4 − x²'. Right: y = 3 − |x − 1| for x from −1 to 3 in orange (#E69F00), pink circle round the tip (1, 3), caption 'f′(1) does not exist', equation 'y = 3 − |x − 1|'. A line along the bottom reads 'critical points'.",
    labels=["x", "y", "O", "f′(0) = 0", "y = 4 − x²", "f′(1) does not exist", "y = 3 − |x − 1|", "critical points"],
    context=r"$4 - x^2$ has derivative $-2x$, zero at $0$; $3 - |x - 1|$ has one sided slopes $1$ and $-1$ at $x = 1$.",
    alt="A rounded peak with a horizontal tangent and a pointed peak with no tangent.",
    checks=["The left peak is at (0, 4) and is rounded", "The right peak is at (1, 3) and is pointed"],
)

I_CONVERSE = concept_image(
    title="Flat for an instant, still climbing",
    description=r"The graph of $y = (x - 2)^3$ with a horizontal tangent at $x = 2$, lower values on the left and higher values on the right.",
    spec="White background, 16:9. Axes 'x', 'y', origin 'O', x ticks '1', '2', '3'. Draw y = (x − 2)³ for x from 0.8 to 3.2 in ink. At (2, 0) a dot and a short horizontal pink (#CC79A7) segment tagged 'f′(2) = 0'. Tag the left part 'lower on the left' in orange (#E69F00) and the right part 'higher on the right' in blue (#0072B2). Write 'y = (x − 2)³'.",
    labels=["x", "y", "O", "1", "2", "3", "f′(2) = 0", "lower on the left", "higher on the right", "y = (x − 2)³"],
    context=r"$(x - 2)^3$ has derivative $3(x - 2)^2$, zero at $2$, and is strictly increasing.",
    alt="A cubic that flattens at x equals 2 but keeps rising.",
    checks=["The curve rises everywhere", "The tangent at (2, 0) is horizontal"],
)

I_FDT = concept_image(
    title="Three ways a sign can behave",
    description=r"Three sign strips through a critical point $c$: plus to minus gives a local maximum, minus to plus a local minimum, and no change gives neither.",
    spec="White background, 16:9, three rows. Row one: a number line with a tick 'c', a large '+' on the left and '−' on the right, a small hill sketch, text 'local maximum' in blue (#0072B2). Row two: '−' left and '+' right, a small valley sketch, text 'local minimum' in orange (#E69F00). Row three: '+' left and '+' right, a small rising sketch with a flat spot, text 'neither: point of inflection' in pink (#CC79A7). A heading reads 'sign of f′ as x increases through c'.",
    labels=["sign of f′ as x increases through c", "c", "+", "−", "local maximum", "local minimum", "neither: point of inflection"],
    context=r"The first derivative test at a critical point where $f$ is continuous.",
    alt="Three sign patterns of the derivative and the kind of point each gives.",
    checks=["Plus to minus is joined to local maximum", "Minus to plus is joined to local minimum", "Plus to plus is joined to neither"],
)

I_KINDS = concept_image(
    title="Smooth and sharp turning points together",
    description=r"One graph with a smooth top at $c_1$, a smooth bottom at $c_2$, a sharp top at $c_3$ and a sharp bottom at $c_4$.",
    spec="White background, 16:9. Axes 'x', 'y', origin 'O'. Draw a continuous graph in ink: rising smoothly from (0.5, 2) to a rounded top at (2, 5), falling to a rounded bottom at (4, 1.5), rising to a pointed top at (5.5, 4.5), falling in a straight or gently curved piece to a pointed bottom at (6.8, 2), then rising to (8, 4.5). Drop dashed grey (#6B7280) verticals to the x axis with feet 'c₁', 'c₂', 'c₃', 'c₄'. Horizontal pink (#CC79A7) segments at the two rounded points tagged 'f′ = 0'. Tags near the points: 'local maximum' at c₁ and c₃ in blue (#0072B2), 'local minimum' at c₂ and c₄ in orange (#E69F00), and 'no derivative' beside the two pointed ones.",
    labels=["x", "y", "O", "c₁", "c₂", "c₃", "c₄", "f′ = 0", "local maximum", "local minimum", "no derivative"],
    context=r"At $c_1$, $c_2$ the derivative is zero; at $c_3$, $c_4$ the function is continuous but not differentiable; in each case the sign of $f'$ changes.",
    alt="A graph with two rounded and two pointed turning points.",
    checks=["The points above c₁ and c₂ are rounded", "The points above c₃ and c₄ are pointed", "Maxima are at c₁ and c₃, minima at c₂ and c₄"],
)

I_METHOD = concept_image(
    title="From derivative to verdict",
    description=r"A flow chart of the first derivative test: find the critical points, test the sign on both sides, and read the verdict from the change of sign.",
    spec="White background, 16:9. A top box 'find where f′(x) = 0 or f′ is missing' outlined in grey (#6B7280). An arrow down to a box 'test the sign just left and just right'. Three arrows down to three boxes: 'plus to minus: local maximum' in blue (#0072B2), 'minus to plus: local minimum' in orange (#E69F00), 'no change: neither' in pink (#CC79A7).",
    labels=["find where f′(x) = 0 or f′ is missing", "test the sign just left and just right", "plus to minus: local maximum",
            "minus to plus: local minimum", "no change: neither"],
    context=r"The working order of the first derivative test.",
    alt="A flow chart from critical points through a sign test to three verdicts.",
    checks=["Each sign change is joined to the correct verdict"],
)

I_BEND = concept_image(
    title="One flat tangent, two different shapes",
    description=r"The curves $y = 10x - x^2$ and $y = x^2 - 10x$ with short tangent segments at $x = 4, 5, 6$.",
    spec="White background, 16:9, two panels with axes 'x', 'y', origin 'O' and x ticks '4', '5', '6'. Left: y = 10x − x² for x from 2 to 8 in blue (#0072B2), short pink (#CC79A7) tangent segments at (4, 24), (5, 25) and (6, 24) with slopes 2, 0 and −2, equation 'y = 10x − x²'. Right: y = x² − 10x for x from 2 to 8 in orange (#E69F00), segments at (4, −24), (5, −25) and (6, −24) with slopes −2, 0 and 2, equation 'y = x² − 10x'. Write no slope values and no second derivatives.",
    labels=["x", "y", "O", "4", "5", "6", "y = 10x − x²", "y = x² − 10x"],
    context=r"$A'(x) = 10 - 2x$ and $B'(x) = 2x - 10$; the student computes the slopes and second derivatives.",
    alt="A downward parabola and an upward parabola with tangent segments around x equals 5.",
    checks=["The middle segment in each panel is horizontal", "The left curve has a top at (5, 25)", "The right curve has a bottom at (5, −25)"],
)

I_SDT = concept_image(
    title="The second derivative gives the verdict",
    description=r"Three cases at a point with $f'(c) = 0$: negative second derivative gives a local maximum, positive gives a local minimum, zero means the test fails.",
    spec="White background, 16:9. A heading 'at a point with f′(c) = 0'. Three columns. Column one: text 'f″(c) < 0' above a small hill sketch and the words 'local maximum' in blue (#0072B2). Column two: 'f″(c) > 0' above a small valley and 'local minimum' in orange (#E69F00). Column three: 'f″(c) = 0' above a large '?' and 'test fails' in pink (#CC79A7).",
    labels=["at a point with f′(c) = 0", "f″(c) < 0", "local maximum", "f″(c) > 0", "local minimum", "f″(c) = 0", "?", "test fails"],
    context=r"The second derivative test for a function twice differentiable at $c$.",
    alt="Three columns showing the three outcomes of the second derivative test.",
    checks=["The negative case shows a hill and the positive case a valley"],
)

I_SILENT = concept_image(
    title="Same two zeros, three different points",
    description=r"The graphs of $y = x^4$, $y = -x^4$ and $y = x^3$, each flat at the origin.",
    spec="White background, 16:9, three panels with axes 'x', 'y', origin 'O', x ticks '−1' and '1'. Panel one: y = x⁴ for x from −1.2 to 1.2 in orange (#E69F00). Panel two: y = −x⁴ over the same range in blue (#0072B2). Panel three: y = x³ over the same range in ink. A dot and a short horizontal pink (#CC79A7) segment at the origin in every panel. Equations 'y = x⁴', 'y = −x⁴', 'y = x³' under the panels and a line along the top 'f′(0) = 0 and f″(0) = 0 in all three'.",
    labels=["x", "y", "O", "−1", "1", "y = x⁴", "y = −x⁴", "y = x³", "f′(0) = 0 and f″(0) = 0 in all three"],
    context=r"$x^4$ has a minimum at $0$, $-x^4$ a maximum and $x^3$ a point of inflection, with both derivatives zero.",
    alt="Three flat spots at the origin: a bottom, a top and a pause in a climb.",
    checks=["The first curve lies on or above the x axis", "The second lies on or below it", "The third crosses it going upward"],
)

I_CHOOSE = concept_image(
    title="Which tool settles a critical point",
    description=r"A decision chart for choosing between the two derivative tests, with the case of no critical point.",
    spec="White background, 16:9. Left box 'no critical point' with an arrow to 'no local extremum' in grey (#6B7280). Centre box 'f′(c) = 0 and f″(c) not zero' with an arrow to 'second derivative test' in blue (#0072B2). Right box 'f″(c) = 0, or f″ or f′ missing' with an arrow to 'first derivative test' in orange (#E69F00).",
    labels=["no critical point", "no local extremum", "f′(c) = 0 and f″(c) not zero", "second derivative test",
            "f″(c) = 0, or f″ or f′ missing", "first derivative test"],
    context=r"The second derivative test decides when $f'(c) = 0$ and $f''(c) \ne 0$; otherwise the first derivative test is used at a critical point.",
    alt="A chart showing which derivative test to use at a critical point.",
    checks=["Each situation is joined to the correct method"],
)

I_LOOK = concept_image(
    title="Local extrema on one sheet",
    description=r"A summary chart from critical points through the two derivative tests, with a graph of $y = x + \frac{9}{x}$ showing a local maximum below a local minimum.",
    spec="White background, 16:9. Left half: a vertical chain of boxes 'critical points', 'first or second derivative test', 'local maximum, local minimum or neither', joined by grey (#6B7280) arrows. Right half: axes 'x', 'y', origin 'O' with the two branches of y = x + 9/x for x from −9 to −1 and from 1 to 9, the point (−3, −6) as a blue (#0072B2) dot labelled '(−3, −6)', the point (3, 6) as an orange (#E69F00) dot labelled '(3, 6)', equation 'y = x + 9/x'.",
    labels=["critical points", "first or second derivative test", "local maximum, local minimum or neither", "x", "y", "O",
            "(−3, −6)", "(3, 6)", "y = x + 9/x"],
    context=r"$x + \frac{9}{x}$ has local maximum value $-6$ at $x = -3$ and local minimum value $6$ at $x = 3$; $y(\pm 1) = \pm 10$ and $y(\pm 9) = \pm 10$.",
    alt="A method chain beside a two branch curve whose local maximum lies below its local minimum.",
    checks=["The point (−3, −6) is the top of the left branch", "The point (3, 6) is the bottom of the right branch"],
)

# ------------------------------------------------------------------ question diagrams
D_EG14 = diagram(
    title="The square function and its lowest point",
    description=r"The parabola $y = x^2$ with its lowest point at the origin, rising without end on both sides.",
    spec="White background, 16:9. Axes with x from −3.5 to 3.5 and y from 0 to 11, axis names 'x' and 'y', origin 'O', x ticks labelled '−3', '−2', '−1', '1', '2', '3'. Draw y = x² from x = −3.3 to x = 3.3 in blue (#0072B2) with arrow heads at both upper ends. Mark the origin with a green (#009E73) dot tagged 'minimum value 0'.",
    labels=["x", "y", "O", "−3", "−2", "−1", "1", "2", "3", "minimum value 0"],
    alt="An upward parabola with its lowest point at the origin.",
    checks=["The curve passes through (0, 0), (1, 1) and (3, 9)", "Both ends carry arrows to show the curve continues upward"],
    reason="The solution reads the minimum value and the absence of a maximum value from the graph.",
    reason_codes=["ANSWER_IS_FIGURE"], diagram_type="function_graph",
)

D_EG15 = diagram(
    title="The modulus function and its corner",
    description=r"The V shaped graph of $y = |x|$ with its lowest point at the origin.",
    spec="White background, 16:9. Axes with x from −4 to 4 and y from 0 to 4.5, axis names 'x' and 'y', origin 'O', x ticks labelled '−3', '−2', '−1', '1', '2', '3', y ticks labelled '1', '2', '3'. Draw y = |x| from x = −4 to x = 4 in blue (#0072B2) with arrow heads at both upper ends. Mark the origin with a green (#009E73) dot tagged 'minimum value 0'.",
    labels=["x", "y", "O", "−3", "−2", "−1", "1", "2", "3", "minimum value 0"],
    alt="A V shaped graph with its corner at the origin.",
    checks=["The two arms are straight and make equal angles with the y axis", "The corner is at (0, 0)"],
    reason="The solution reads the minimum value and the absence of a maximum value from the graph.",
    reason_codes=["ANSWER_IS_FIGURE"], diagram_type="function_graph",
)

D_EG16 = diagram(
    title="A line with both ends missing",
    description=r"The graph of $y = x$ for $0 < x < 1$ with hollow circles at both ends.",
    spec="White background, 16:9. Axes with x from −0.2 to 1.4 and y from −0.2 to 1.3, equal units, axis names 'x' and 'y', origin 'O', x tick labelled '1', y tick labelled '1'. Draw the segment from (0, 0) to (1, 1) in blue (#0072B2) with hollow circles at both ends. Dashed grey (#6B7280) vertical from (1, 1) to the x axis. Write 'y = x on (0, 1)' beside the segment.",
    labels=["x", "y", "O", "1", "y = x on (0, 1)"],
    alt="A short slanting segment whose end points are not included.",
    checks=["Both ends of the segment are hollow circles", "The segment rises from (0, 0) to (1, 1)"],
    reason="The solution reads from the graph that neither end value is attained.",
    reason_codes=["ANSWER_IS_FIGURE"], diagram_type="function_graph",
)

D_EG19 = diagram(
    title="The graph of 3 plus the modulus",
    description=r"The V shaped graph of $y = 3 + |x|$ with its corner at $(0, 3)$, the left arm $y = 3 - x$ and the right arm $y = 3 + x$.",
    spec="White background, 16:9. Axes with x from −4 to 4 and y from 0 to 7.5, axis names 'x' and 'y', origin 'O', x ticks labelled '−3', '−2', '−1', '1', '2', '3', y tick labelled '3'. Draw y = 3 − x for x from −4 to 0 in orange (#E69F00) labelled 'y = 3 − x' and y = 3 + x for x from 0 to 4 in blue (#0072B2) labelled 'y = 3 + x'. Mark (0, 3) with a green (#009E73) dot tagged 'minimum value 3'.",
    labels=["x", "y", "O", "−3", "−2", "−1", "1", "2", "3", "y = 3 − x", "y = 3 + x", "minimum value 3"],
    alt="A V shaped graph with its lowest point at height 3 on the y axis.",
    checks=["The corner is at (0, 3)", "The left arm falls and the right arm rises"],
    reason="The graph shows the corner at which the derivative does not exist and the value there.",
    reason_codes=["ANSWER_IS_FIGURE"], diagram_type="function_graph",
)


# ------------------------------------------------------------------ question videos
def solved(vid, title, concept, pages, objective, example, minutes, scenes, equations, pauses, takeaway, post, summary):
    return video(vid=vid, title=title, concept=concept, pages=pages, objective=objective, category=SOLVED,
                 scenes=scenes, equations=equations, examples=[example], pauses=pauses, takeaway=takeaway,
                 minutes=minutes, post_check=post, summary=summary)


Q_EG14 = solved(
    "C6-V351", "Solved: Extremes of the Square Function", "Maximum and minimum values of the square function read from its graph", "161",
    "Find the extreme values of the square function on the real line.", "Example 14", 2.5,
    [("0:00-0:30", "Find the maximum and minimum values, if any, of x squared on the whole real line. Pause and try it first.",
      r"$f(x) = x^2$, $x \in \mathbf{R}$."),
     ("0:30-1:20", "Look at the graph. Pause and name the lowest height it ever reaches.",
      r"The parabola $y = x^2$, with no height marked yet."),
     ("1:20-2:00", "So the minimum value is zero, at the point zero. Going out to either side the graph climbs without end, so there is no maximum value.",
      r"$f(0) = 0$ and $f(x) \ge 0$ for all $x$. Minimum value $0$ at $x = 0$; no maximum value."),
     ("2:00-2:30", "A note. If the domain is cut down to the interval from minus two to one, a maximum value appears: four, at minus two.",
      r"On $[-2, 1]$: maximum value $(-2)^2 = 4$ at $x = -2$.")],
    [r"$x^2 \ge 0$", "The graph of the square function"],
    [("0:25", "Try it first. What can you say about the sign of $x^2$?", "It is never negative."),
     ("0:55", r"What is the least value of $x^2$, and where is it taken?", r"$0$, at $x = 0$.")],
    "The graph settles the minimum, and the endless rise shows there is no maximum.",
    [(r"Find the minimum value of $f(x) = 5x^2$ on $\mathbf{R}$.", r"$0$, at $x = 0$."),
     (r"What is the maximum value of $x^2$ on $[-5, 2]$?", r"$25$, at $x = -5$.")],
    "Reads the minimum of the square function from its graph and notes the maximum gained on a closed interval.",
)

Q_EG15 = solved(
    "C6-V352", "Solved: Extremes of the Modulus", "Maximum and minimum values of the modulus function", "161 to 162",
    "Find the extreme values of the modulus function on the real line.", "Example 15", 2.5,
    [("0:00-0:30", "Find the maximum and minimum values, if any, of mod x on the whole line. Pause and try it first.",
      r"$f(x) = |x|$, $x \in \mathbf{R}$."),
     ("0:30-1:20", "The graph is a V. Pause and find its lowest point.",
      r"The V shaped graph, with no point marked yet."),
     ("1:20-2:00", "The minimum value is zero at zero. Both arms rise without end, so there is no maximum value.",
      r"$f(x) \ge 0$ and $f(0) = 0$. Minimum value $0$ at $x = 0$; no maximum value."),
     ("2:00-2:30", "Two notes. On the interval from minus two to one there is a maximum value two. And the minimum sits at a corner, where mod x is not differentiable.",
      r"On $[-2, 1]$: maximum value $|-2| = 2$; no derivative at $x = 0$.")],
    [r"$|x| \ge 0$", "The graph of the modulus function"],
    [("0:25", "Try it first. Can $|x|$ ever be negative?", "No."),
     ("0:55", r"Where is $|x|$ least, and what is that value?", r"At $x = 0$, with value $0$.")],
    "An extreme value can sit at a corner where there is no derivative.",
    [(r"Find the minimum value of $f(x) = |2x|$ on $\mathbf{R}$.", r"$0$, at $x = 0$."),
     (r"Find the maximum value of $|x|$ on $[-6, 4]$.", r"$6$, at $x = -6$.")],
    "Reads the extreme values of the modulus function and notes the missing derivative at its minimum.",
)

Q_EG16 = solved(
    "C6-V353", "Solved: No Extremes on an Open Interval", "A strictly increasing function on an open interval", "162",
    "Show that the identity function on the open unit interval has neither a maximum nor a minimum value.", "Example 16", 3,
    [("0:00-0:30", "Find the maximum and minimum values, if any, of f of x equals x, for x strictly between zero and one. Pause and try it first.",
      r"$f(x) = x$, $x \in (0, 1)$."),
     ("0:30-1:20", "The function is strictly increasing, so we would want the smallest value nearest zero and the largest nearest one. Pause and ask whether a point nearest zero exists.",
      r"Graph of $y = x$ with open circles at both ends."),
     ("1:20-2:10", "Take any point x nought of the interval. Half of it is also in the interval and is smaller. So no point gives a minimum value. Now pause and do the same near one.",
      r"$\frac{x_0}{2} < x_0$ for all $x_0 \in (0, 1)$."),
     ("2:10-3:00", "Near one, take x one and average it with one. That is bigger and still inside. So there is no maximum value either. If zero and one were added, the minimum would be zero and the maximum one.",
      r"$\frac{x_1 + 1}{2} > x_1$ for all $x_1 \in (0, 1)$; neither value exists.")],
    [r"$\frac{x_0}{2} < x_0$", r"$\frac{x_1 + 1}{2} > x_1$"],
    [("0:25", "Try it first. Which points would you need to give the extreme values?", "A point closest to 0 and a point closest to 1."),
     ("1:12", r"Given $x_0 \in (0, 1)$, name a point of $(0, 1)$ with a smaller value.", r"$\frac{x_0}{2}$"),
     ("2:05", r"Given $x_1 \in (0, 1)$, name a point of $(0, 1)$ with a larger value.", r"$\frac{x_1 + 1}{2}$")],
    "Any candidate can be beaten, so neither extreme value exists.",
    [(r"Does $f(x) = x$ on $(2, 5)$ have a minimum value?", "No."),
     (r"State the maximum and minimum values of $f(x) = x$ on $[2, 5]$.", r"Maximum $5$, minimum $2$.")],
    "Shows that every candidate point of the open interval can be beaten, so the function has no extreme values.",
)

Q_EG17 = solved(
    "C6-V354", "Solved: A Cubic by the First Test", "Local maxima and minima of a cubic by the first derivative test", "165",
    "Find the points of local maxima and minima of a cubic by the first derivative test.", "Example 17", 3.5,
    [("0:00-0:30", "Find all points of local maxima and minima of x cubed minus three x plus three. Pause and try it first.",
      r"$f(x) = x^3 - 3x + 3$."),
     ("0:30-1:20", "Differentiate. Pause and factorise the derivative to find the critical points.",
      r"$f'(x) = 3x^2 - 3$. After the pause: $f'(x) = 3(x - 1)(x + 1)$; $x = 1, -1$."),
     ("1:20-2:20", "Look near one. A little to the left, say at point nine, the derivative is negative. A little to the right, at one point one, it is positive. Pause and name the point.",
      r"$f'(0.9) < 0$, $f'(1.1) > 0$. After the pause: local minima at $x = 1$, value $f(1) = 1$."),
     ("2:20-3:30", "Near minus one the derivative is positive on the left and negative on the right. So minus one is a point of local maxima, with value five.",
      r"$f'(-1.1) > 0$, $f'(-0.9) < 0$: local maxima at $x = -1$, value $f(-1) = 5$.")],
    [r"$f'(x) = 3(x - 1)(x + 1)$", "A table of signs close to one and minus one"],
    [("0:25", "Try it first. Where can the local extrema be?", "Only at the critical points."),
     ("0:55", r"Solve $3x^2 - 3 = 0$.", r"$x = \pm 1$"),
     ("1:55", r"$f'$ changes from negative to positive at $x = 1$. What is $x = 1$?", "A point of local minima.")],
    "Follow the change of sign of the derivative at each critical point.",
    [(r"Find the points of local maxima and local minima of $f(x) = x^3 - 12x + 1$.", r"Local maxima at $x = -2$, local minima at $x = 2$."),
     (r"If $f'(x) = 3(x - 4)(x + 4)$, what is $x = 4$?", "A point of local minima.")],
    "Locates two critical points of a cubic and classifies them from the signs of the derivative on each side.",
)

Q_EG18 = solved(
    "C6-V355", "Solved: A Critical Point without a Turn", "A cubic whose derivative does not change sign", "166",
    "Show that the single critical point of a cubic is a point of inflexion.", "Example 18", 3,
    [("0:00-0:30", "Find all points of local maxima and minima of two x cubed minus six x squared plus six x plus five. Pause and try it first.",
      r"$f(x) = 2x^3 - 6x^2 + 6x + 5$."),
     ("0:30-1:20", "Differentiate and take out six. Pause and finish the factorisation.",
      r"$f'(x) = 6x^2 - 12x + 6 = 6(x^2 - 2x + 1)$. After the pause: $f'(x) = 6(x - 1)^2$."),
     ("1:20-2:10", "The only critical point is one. Pause and decide the sign of the derivative on each side of it.",
      r"The point $1$ on a number line. After the pause: $f'(x) > 0$ for $x$ close to $1$ on both sides."),
     ("2:10-3:00", "There is no change of sign. So one is neither a point of local maxima nor of local minima. It is a point of inflexion, and the graph has no turning point at all.",
      r"$x = 1$ is a point of inflexion; no local maxima or minima.")],
    [r"$f'(x) = 6(x - 1)^2$"],
    [("0:25", "Try it first. At which points of this cubic can a local maximum or minimum occur?", "Only where the derivative is zero."),
     ("0:55", r"Factorise $6x^2 - 12x + 6$.", r"$6(x - 1)^2$"),
     ("1:45", r"What is the sign of $6(x - 1)^2$ on the two sides of $1$?", "Positive on both sides.")],
    "A squared factor does not change sign, so the point is not a turning point.",
    [(r"How many points of local maxima or minima has $f(x) = (x - 7)^3 + 2$?", "None."),
     (r"If $f'(x) = 5(x + 1)^2$, what is $x = -1$?", "A point of inflexion.")],
    "Shows that the only critical point of the cubic is a point of inflexion.",
)

Q_EG19 = solved(
    "C6-V356", "Solved: A Minimum at a Corner", "Local minimum of a function involving a modulus", "166 to 167",
    "Find the local minimum value of a function with a corner by the first derivative test.", "Example 19", 3,
    [("0:00-0:30", "Find the local minimum value of three plus mod x. Pause and try it first.",
      r"$f(x) = 3 + |x|$, $x \in \mathbf{R}$."),
     ("0:30-1:00", "At zero the function is not differentiable, so the second derivative test cannot be used. But zero is a critical point. Pause and write the function on each side of zero.",
      r"$f(x) = 3 + |x|$ with two empty branches, for $x < 0$ and for $x > 0$."),
     ("1:00-1:40", "On the left it is three minus x and on the right it is three plus x. Pause and differentiate each branch.",
      r"For $x < 0$: $f(x) = 3 - x$; for $x > 0$: $f(x) = 3 + x$."),
     ("1:40-2:20", "On the left the derivative is minus one. On the right it is plus one.",
      r"$f'(x) = -1 < 0$ on the left; $f'(x) = 1 > 0$ on the right."),
     ("2:20-3:00", "The sign changes from negative to positive, so zero is a point of local minima, and the local minimum value is three.",
      r"Local minimum value $f(0) = 3$.")],
    [r"$f(x) = 3 - x$ and $f(x) = 3 + x$", "The V shaped graph"],
    [("0:25", "Try it first. Which test can be used at a corner?", "The first derivative test."),
     ("0:58", r"Write $3 + |x|$ without the modulus for $x < 0$ and for $x > 0$.", r"$3 - x$ and $3 + x$."),
     ("1:38", r"Find $f'(x)$ on each side.", r"$-1$ and $1$.")],
    "At a corner use the first derivative test on the two sides.",
    [(r"Find the local minimum value of $f(x) = 8 + |x|$.", r"$8$"),
     (r"Find the local maximum value of $f(x) = 6 - |x|$.", r"$6$")],
    "Uses the first derivative test at a corner to find the local minimum value.",
)

Q_EG20 = solved(
    "C6-V357", "Solved: A Quartic by the Second Test", "Local extreme values of a quartic by the second derivative test", "167",
    "Find all local maximum and minimum values of a quartic using the second derivative test.", "Example 20", 4,
    [("0:00-0:30", "Find the local maximum and local minimum values of three x to the fourth plus four x cubed minus twelve x squared plus twelve. Pause and try it first.",
      r"$f(x) = 3x^4 + 4x^3 - 12x^2 + 12$."),
     ("0:30-1:30", "Differentiate. Pause and factorise the derivative completely.",
      r"$f'(x) = 12x^3 + 12x^2 - 24x$. After the pause: $f'(x) = 12x(x - 1)(x + 2)$; zeros $0, 1, -2$."),
     ("1:30-2:30", "The second derivative is twelve times three x squared plus two x minus two. Pause and evaluate it at the three points.",
      r"$f''(x) = 36x^2 + 24x - 24$. After the pause: $f''(0) = -24$, $f''(1) = 36$, $f''(-2) = 72$."),
     ("2:30-3:15", "A negative value at zero means local maxima. Positive values at one and minus two mean local minima.",
      r"Local maxima at $x = 0$; local minima at $x = 1$ and $x = -2$."),
     ("3:15-4:00", "The values are twelve at zero, seven at one and minus twenty at minus two.",
      r"$f(0) = 12$; $f(1) = 7$; $f(-2) = -20$.")],
    [r"$f'(x) = 12x(x - 1)(x + 2)$", r"$f''(x) = 12(3x^2 + 2x - 2)$"],
    [("0:25", "Try it first. How many critical points can a quartic have at most?", "Three."),
     ("0:55", r"Factorise $12x^3 + 12x^2 - 24x$.", r"$12x(x - 1)(x + 2)$"),
     ("2:00", r"Find $f''(0)$, $f''(1)$ and $f''(-2)$.", r"$-24$, $36$ and $72$.")],
    "Evaluate the second derivative at each critical point, then the function itself.",
    [(r"For $f(x) = x^4 - 18x^2$, classify $x = 0$.", r"A point of local maxima, since $f''(0) = -36 < 0$."),
     (r"For $f(x) = x^4 - 18x^2$, classify $x = 3$.", r"A point of local minima, since $f''(3) = 72 > 0$.")],
    "Finds three critical points of a quartic, classifies them with the second derivative and states the local values.",
)

Q_EG21 = solved(
    "C6-V358", "Solved: When the Second Test Fails", "A cubic for which the second derivative test decides nothing", "167",
    "Recognise the failure of the second derivative test and finish with the first derivative test.", "Example 21", 2.5,
    [("0:00-0:30", "Find all points of local maxima and minima of two x cubed minus six x squared plus six x plus five, trying the second derivative test. Pause and try it first.",
      r"$f(x) = 2x^3 - 6x^2 + 6x + 5$."),
     ("0:30-1:10", "The first derivative is six times x minus one squared. Pause and find the second derivative at one.",
      r"$f'(x) = 6(x - 1)^2$. After the pause: $f''(x) = 12(x - 1)$, $f''(1) = 0$."),
     ("1:10-1:50", "The second derivative is zero, so this test fails. Pause and say what to do now.",
      "The second derivative test fails at $x = 1$."),
     ("1:50-2:30", "We return to the first derivative test. The derivative is positive on both sides of one, so one is a point of inflexion. There are no local maxima or minima.",
      r"$f'(x) = 6(x - 1)^2 > 0$ near $1$: point of inflexion.")],
    [r"$f''(x) = 12(x - 1)$"],
    [("0:25", "Try it first. Which points must be examined?", "The zeros of the first derivative."),
     ("0:52", r"Find $f''(1)$ when $f'(x) = 6(x - 1)^2$.", r"$f''(x) = 12(x - 1)$, so $f''(1) = 0$."),
     ("1:30", "The second derivative test fails. Which test do you use next?", "The first derivative test.")],
    "A zero second derivative sends us back to the signs of the first derivative.",
    [(r"For $f(x) = (x + 4)^4$, find $f''(-4)$ and say what kind of point $x = -4$ is.", r"$f''(-4) = 0$; a point of local minima, by the first derivative test."),
     (r"For $f(x) = (x - 2)^3$, what is $f''(2)$?", r"$0$")],
    "Shows the second derivative test failing for a cubic and finishes with the first derivative test.",
)

Q_6301 = solved(
    "C6-V359", "Solved: Four Functions, Largest and Smallest", "Extreme values of quadratics and a cubic from their form", "174",
    "Find maximum and minimum values of functions from squares that cannot be negative.", "Exercise 6.3 Q1", 5,
    [("0:00-0:40", "Find the maximum and minimum values, if any, of these four functions. Pause and try them all first.",
      r"(i) $(2x - 1)^2 + 3$ (ii) $9x^2 + 12x + 2$ (iii) $-(x - 1)^2 + 10$ (iv) $x^3 + 1$."),
     ("0:40-1:40", "Part one. A square is never negative, so the function is at least three, and it equals three at one half. It grows without end.",
      r"(i) minimum value $3$ at $x = \frac{1}{2}$; no maximum value."),
     ("1:40-2:50", "Part two. Pause and complete the square.",
      r"(ii) $9x^2 + 12x + 2$. After the pause: $(3x + 2)^2 - 2$; minimum value $-2$ at $x = -\frac{2}{3}$; no maximum value."),
     ("2:50-3:50", "Part three has a minus sign in front of the square. Pause and decide which extreme value exists.",
      r"(iii) $-(x - 1)^2 + 10$. After the pause: maximum value $10$ at $x = 1$; no minimum value."),
     ("3:50-5:00", "Part four. A cube takes every real value, however large or however negative. So x cubed plus one has neither a maximum nor a minimum value.",
      r"(iv) neither a maximum nor a minimum value.")],
    [r"$(3x + 2)^2 - 2$", "Squares are never negative"],
    [("0:35", "Try all four first. Which property of a square will help?", "A square is never negative."),
     ("2:00", r"Write $9x^2 + 12x + 2$ as a square minus a number.", r"$(3x + 2)^2 - 2$"),
     ("3:05", r"Does $-(x - 1)^2 + 10$ have a largest or a smallest value?", r"A largest value, $10$, at $x = 1$.")],
    "Read the extreme value from the square; a cube has none.",
    [(r"Find the minimum value of $(3x - 6)^2 + 1$.", r"$1$, at $x = 2$."),
     (r"Find the maximum value of $4 - (x + 5)^2$.", r"$4$, at $x = -5$.")],
    "Finds extreme values of three quadratic forms by using squares and shows that a cube has none.",
)

Q_6302 = solved(
    "C6-V360", "Solved: Moduli, Sines and an Open Interval", "Extreme values of functions built from modulus and sine", "175",
    "Find extreme values of modulus, sine and linear functions from the ranges of their parts.", "Exercise 6.3 Q2", 6,
    [("0:00-0:40", "Find the maximum and minimum values, if any, of these five functions. Pause and try them first.",
      r"(i) $|x + 2| - 1$ (ii) $-|x + 1| + 3$ (iii) $\sin 2x + 5$ (iv) $|\sin 4x + 3|$ (v) $x + 1$ on $(-1, 1)$."),
     ("0:40-1:40", "Part one. A modulus is at least zero, so the function is at least minus one, reached at minus two.",
      r"(i) minimum value $-1$ at $x = -2$; no maximum value."),
     ("1:40-2:40", "Part two has a minus in front of the modulus. Pause and read the extreme value.",
      r"(ii) $-|x + 1| + 3$. After the pause: maximum value $3$ at $x = -1$; no minimum value."),
     ("2:40-3:50", "Part three. Sine lies between minus one and one. Pause and find the range of the whole expression.",
      r"(iii) $\sin 2x + 5$. After the pause: $4 \le \sin 2x + 5 \le 6$; maximum $6$, minimum $4$."),
     ("3:50-5:00", "Part four. The quantity inside lies between two and four, always positive, so the modulus changes nothing.",
      r"(iv) $2 \le |\sin 4x + 3| \le 4$: maximum $4$, minimum $2$."),
     ("5:00-6:00", "Part five. The values fill the open interval from zero to two, and neither end is reached. So there is neither a maximum nor a minimum value.",
      r"(v) $0 < x + 1 < 2$: neither value exists.")],
    [r"$|u| \ge 0$", r"$-1 \le \sin\theta \le 1$"],
    [("0:35", "Try all five first. Which two facts bound a modulus and a sine?", r"A modulus is at least $0$, and a sine lies from $-1$ to $1$."),
     ("1:55", r"What is the largest value of $-|x + 1| + 3$?", r"$3$, at $x = -1$."),
     ("3:00", r"Between which numbers does $\sin 2x + 5$ lie?", r"$4$ and $6$.")],
    "Bound the modulus or the sine first, then shift the bounds; on an open interval check whether the bounds are reached.",
    [(r"Find the maximum and minimum values of $\sin 3x + 2$.", r"Maximum $3$, minimum $1$."),
     (r"Find the minimum value of $|x - 9| + 4$.", r"$4$, at $x = 9$.")],
    "Finds extreme values of five functions from the bounds of modulus and sine and from an open domain.",
)

Q_6303 = solved(
    "C6-V361", "Solved: Eight Searches for Local Extrema", "Local maxima and minima of eight functions", "175",
    "Find local maxima and minima and their values for polynomial, trigonometric and rational functions.", "Exercise 6.3 Q3", 11,
    [("0:00-0:40", "Find the local maxima and minima, and their values, for these eight functions. Pause and try them first.",
      r"(i) $x^2$ (ii) $x^3 - 3x$ (iii) $\sin x + \cos x$, $0 < x < \frac{\pi}{2}$ (iv) $\sin x - \cos x$, $0 < x < 2\pi$ (v) $x^3 - 6x^2 + 9x + 15$ (vi) $\frac{x}{2} + \frac{2}{x}$, $x > 0$ (vii) $\frac{1}{x^2 + 2}$ (viii) $x\sqrt{1 - x}$, $0 < x < 1$."),
     ("0:40-1:30", "Part one. The derivative two x vanishes at zero and the second derivative is two, positive. So there is a local minimum value zero.",
      r"(i) $f''(0) = 2 > 0$: local minimum value $0$ at $x = 0$; no local maximum."),
     ("1:30-2:40", "Part two. Pause, find the critical points and use the second derivative.",
      r"(ii) $g(x) = x^3 - 3x$. After the pause: $g'(x) = 3x^2 - 3$, $g''(x) = 6x$; local minimum $g(1) = -2$, local maximum $g(-1) = 2$."),
     ("2:40-3:50", "Part three. Cos x equals sine x only at pi by four in this interval, and the second derivative there is negative.",
      r"(iii) $h''\left(\frac{\pi}{4}\right) = -\sqrt{2} < 0$: local maximum $\sqrt{2}$ at $x = \frac{\pi}{4}$."),
     ("3:50-5:30", "Part four. Now cos x plus sine x is zero, so tan x is minus one. Pause and find both points and test them.",
      r"(iv) $\cos x + \sin x = 0$. After the pause: local maximum $\sqrt{2}$ at $x = \frac{3\pi}{4}$; local minimum $-\sqrt{2}$ at $x = \frac{7\pi}{4}$."),
     ("5:30-6:50", "Part five. The derivative is three times x minus one times x minus three. The second derivative is six x minus twelve.",
      r"(v) local maximum $f(1) = 19$; local minimum $f(3) = 15$."),
     ("6:50-8:00", "Part six, for positive x. Pause and solve derivative equals zero, keeping the condition on x.",
      r"(vi) $g'(x) = \frac{1}{2} - \frac{2}{x^2}$, $x > 0$. After the pause: $g'(2) = 0$ and $g''(2) > 0$; local minimum value $2$."),
     ("8:00-9:00", "Part seven. The derivative is minus two x over a square. It changes from positive to negative at zero.",
      r"(vii) $g'(x) = \frac{-2x}{(x^2 + 2)^2}$: local maximum value $\frac{1}{2}$ at $x = 0$."),
     ("9:00-10:10", "Part eight. Use the product and chain rules and combine into one fraction. Pause and find its zero.",
      r"(viii) $f'(x) = \frac{2 - 3x}{2\sqrt{1 - x}}$. After the pause: zero at $x = \frac{2}{3}$."),
     ("10:10-11:00", "The sign changes from positive to negative, so there is a local maximum, of value two root three over nine.",
      r"Local maximum value $\frac{2\sqrt{3}}{9}$ at $x = \frac{2}{3}$.")],
    [r"$f'(x) = 0$, then $f''(x)$ or a change of sign", r"$f'(x) = \frac{2 - 3x}{2\sqrt{1 - x}}$"],
    [("0:35", "Try the eight parts first. What do you find before applying a test?", "The critical points inside the given domain."),
     ("1:45", r"For $x^3 - 3x$, give the critical points and the sign of the second derivative at each.", r"$x = \pm 1$; positive at $1$, negative at $-1$."),
     ("4:20", r"Solve $\cos x + \sin x = 0$ for $0 < x < 2\pi$.", r"$x = \frac{3\pi}{4}, \frac{7\pi}{4}$"),
     ("7:05", r"Solve $\frac{1}{2} - \frac{2}{x^2} = 0$ with $x > 0$.", r"$x = 2$"),
     ("9:30", r"Where is $\frac{2 - 3x}{2\sqrt{1 - x}}$ zero?", r"At $x = \frac{2}{3}$.")],
    "Keep only critical points inside the domain, then classify each by the quicker of the two tests.",
    [(r"Find the local minimum value of $x + \frac{16}{x}$ for $x > 0$.", r"$8$, at $x = 4$."),
     (r"At which point has $\frac{1}{x^2 + 5}$ a local maximum?", r"At $x = 0$.")],
    "Finds and classifies the critical points of eight functions, each within its own domain.",
)

Q_6304 = solved(
    "C6-V362", "Solved: Functions without Maxima or Minima", "Proving that three functions have no extrema", "175",
    "Prove that a function has no maxima or minima by showing that its derivative never vanishes.", "Exercise 6.3 Q4", 4,
    [("0:00-0:30", "Prove that e to the x, log x, and x cubed plus x squared plus x plus one have no maxima or minima. Pause and try it first.",
      r"(i) $e^x$ (ii) $\log x$ (iii) $x^3 + x^2 + x + 1$."),
     ("0:30-1:20", "For e to the x the derivative is e to the x itself, never zero. Pause and do log x.",
      r"(i) $f'(x) = e^x > 0$. After the pause: (ii) $g'(x) = \frac{1}{x} > 0$ for $x > 0$."),
     ("1:20-2:40", "For the cubic the derivative is three x squared plus two x plus one. Pause and show that it can never be zero.",
      r"(iii) $h'(x) = 3x^2 + 2x + 1$. After the pause: $h'(x) = 3\left(x + \frac{1}{3}\right)^2 + \frac{2}{3} > 0$."),
     ("2:40-3:20", "So none of the three has a critical point, because each is differentiable throughout its domain and the derivative is never zero.",
      r"No critical points."),
     ("3:20-4:00", "Without a critical point there can be no local maximum or minimum. And since each function is strictly increasing on an open domain, there is no largest or smallest value either.",
      r"No maxima and no minima.")],
    [r"$e^x > 0$", r"$3\left(x + \frac{1}{3}\right)^2 + \frac{2}{3}$"],
    [("0:25", "Try it first. Where must a local maximum or minimum occur?", "At a critical point."),
     ("0:58", r"What is the derivative of $\log x$ and what is its sign?", r"$\frac{1}{x}$, positive for $x > 0$."),
     ("1:40", r"Show that $3x^2 + 2x + 1$ is never zero.", r"It equals $3\left(x + \frac{1}{3}\right)^2 + \frac{2}{3}$, which is positive.")],
    "A derivative that exists everywhere and never vanishes leaves no candidate for an extremum.",
    [(r"Does $f(x) = e^{3x}$ have any local maximum or minimum?", "No."),
     (r"Does $f(x) = x^5 + x$ have a critical point?", r"No, since $5x^4 + 1 > 0$.")],
    "Proves that an exponential, a logarithm and a cubic have no maxima or minima.",
)

# ------------------------------------------------------------------ questions
F20 = "(3*x**4 + 4*x**3 - 12*x**2 + 12)"

QUESTIONS = [
    # solved examples
    q(qid="eg14", kind="example", page=161, level="easy", video=Q_EG14, s_diagram=D_EG14,
      question=r"Find the maximum and the minimum values, if any, of the function $f$ given by" "\n"
               r"$f(x) = x^2$, $x \in \mathbf{R}$.",
      steps=[r"From the graph of the function, $f(x) = 0$ if $x = 0$.",
             r"Also $f(x) \ge 0$ for all $x \in \mathbf{R}$.",
             r"Therefore the minimum value of $f$ is $0$ and the point of minimum value is $x = 0$.",
             r"The graph rises without end, so $f$ has no maximum value and no point of maximum value in $\mathbf{R}$.",
             r"Note: if the domain is restricted to $[-2, 1]$, then $f$ has the maximum value $(-2)^2 = 4$ at $x = -2$."],
      answer=r"Minimum value $0$ at $x = 0$; $f$ has no maximum value in $\mathbf{R}$.",
      verify=["minimum(x**2, x) == 0", "limit(x**2, x, oo) == oo", "maximum(x**2, x, Interval(-2, 1)) == 4"]),
    q(qid="eg15", kind="example", page=161, level="easy", video=Q_EG15, s_diagram=D_EG15,
      question=r"Find the maximum and minimum values of $f$, if any, of the function given by $f(x) = |x|$, $x \in \mathbf{R}$.",
      steps=[r"From the graph, $f(x) \ge 0$ for all $x \in \mathbf{R}$ and $f(x) = 0$ if $x = 0$.",
             r"Therefore $f$ has the minimum value $0$, and the point of minimum value is $x = 0$.",
             r"The graph also shows that $f$ has no maximum value in $\mathbf{R}$, hence no point of maximum value.",
             r"Note: if the domain is restricted to $[-2, 1]$, then $f$ has the maximum value $|-2| = 2$.",
             r"Note: this $f$ is not differentiable at $x = 0$, although it has its minimum value there."],
      answer=r"Minimum value $0$ at $x = 0$; $f$ has no maximum value in $\mathbf{R}$.",
      verify=["Abs(0) == 0 and min(Abs(v) for v in range(-20, 21)) == 0", "limit(Abs(x), x, oo) == oo",
              "max(Abs(-2), Abs(1), Abs(0)) == 2"]),
    q(qid="eg16", kind="example", page=162, level="medium", video=Q_EG16, s_diagram=D_EG16,
      question=r"Find the maximum and the minimum values, if any, of the function given by" "\n"
               r"$f(x) = x$, $x \in (0, 1)$.",
      steps=[r"The function is strictly increasing in $(0, 1)$. From the graph, a minimum value would have to be at a point closest to $0$ and a maximum value at a point closest to $1$.",
             r"No point is closest to $0$: for every $x_0 \in (0, 1)$ we have $\frac{x_0}{2} \in (0, 1)$ and $\frac{x_0}{2} < x_0$.",
             r"No point is closest to $1$: for every $x_1 \in (0, 1)$ we have $\frac{x_1 + 1}{2} \in (0, 1)$ and $\frac{x_1 + 1}{2} > x_1$.",
             r"Note: if $0$ and $1$ are included, so that the domain is $[0, 1]$, the minimum value is $0$ at $x = 0$ and the maximum value is $1$ at $x = 1$."],
      answer=r"$f$ has neither a maximum value nor a minimum value in $(0, 1)$.",
      verify=["limit(x, x, 0) == 0 and limit(x, x, 1) == 1", "R(1, 1000)/2 < R(1, 1000)",
              "(R(999, 1000) + 1)/2 > R(999, 1000) and (R(999, 1000) + 1)/2 < 1"]),
    q(qid="eg17", kind="example", page=165, level="medium", video=Q_EG17,
      question=r"Find all points of local maxima and local minima of the function $f$ given by" "\n"
               r"$f(x) = x^3 - 3x + 3$.",
      steps=[r"$f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$, so $f'(x) = 0$ at $x = 1$ and $x = -1$. These are the only critical points.",
             r"Close to $1$: to the left, say at $0.9$, $f'(x) < 0$; to the right, say at $1.1$, $f'(x) > 0$.",
             r"By the first derivative test, $x = 1$ is a point of local minima, and the local minimum value is $f(1) = 1$.",
             r"Close to $-1$: to the left, say at $-1.1$, $f'(x) > 0$; to the right, say at $-0.9$, $f'(x) < 0$.",
             r"By the first derivative test, $x = -1$ is a point of local maxima, and the local maximum value is $f(-1) = 5$."],
      answer=r"Local maxima at $x = -1$ with local maximum value $5$; local minima at $x = 1$ with local minimum value $1$.",
      verify=["solve(diff(x**3 - 3*x + 3, x), x) == [-1, 1]",
              "(x**3 - 3*x + 3).subs(x, 1) == 1 and (x**3 - 3*x + 3).subs(x, -1) == 5",
              "diff(x**3 - 3*x + 3, x).subs(x, R(9, 10)) < 0 and diff(x**3 - 3*x + 3, x).subs(x, R(11, 10)) > 0",
              "diff(x**3 - 3*x + 3, x).subs(x, -R(11, 10)) > 0 and diff(x**3 - 3*x + 3, x).subs(x, -R(9, 10)) < 0"]),
    q(qid="eg18", kind="example", page=166, level="medium", video=Q_EG18,
      question=r"Find all the points of local maxima and local minima of the function $f$ given by" "\n"
               r"$f(x) = 2x^3 - 6x^2 + 6x + 5$.",
      steps=[r"$f'(x) = 6x^2 - 12x + 6 = 6(x - 1)^2$, so $f'(x) = 0$ only at $x = 1$.",
             r"$f'(x) \ge 0$ for all $x \in \mathbf{R}$; in particular $f'(x) > 0$ close to $1$ on the left and on the right.",
             r"By the first derivative test, $x = 1$ is neither a point of local maxima nor a point of local minima.",
             r"Hence $x = 1$ is a point of inflexion.",
             r"Since $f'(x)$ never changes sign on $\mathbf{R}$, the graph of $f$ has no turning point."],
      answer=r"There is no point of local maxima or local minima; $x = 1$ is a point of inflexion.",
      verify=["eq(diff(2*x**3 - 6*x**2 + 6*x + 5, x), 6*(x - 1)**2)", "solve(diff(2*x**3 - 6*x**2 + 6*x + 5, x), x) == [1]"]),
    q(qid="eg19", kind="example", page=166, level="easy", video=Q_EG19, s_diagram=D_EG19,
      question=r"Find local minimum value of the function $f$ given by $f(x) = 3 + |x|$, $x \in \mathbf{R}$.",
      steps=[r"$f$ is not differentiable at $x = 0$, so the second derivative test cannot be used there. We use the first derivative test; $0$ is a critical point.",
             r"To the left of $0$, $f(x) = 3 - x$, so $f'(x) = -1 < 0$.",
             r"To the right of $0$, $f(x) = 3 + x$, so $f'(x) = 1 > 0$.",
             r"By the first derivative test, $x = 0$ is a point of local minima, and the local minimum value is $f(0) = 3$."],
      answer=r"The local minimum value is $f(0) = 3$.",
      verify=["3 + Abs(0) == 3", "diff(3 - x, x) == -1 and diff(3 + x, x) == 1",
              "min(3 + Abs(R(v, 100)) for v in range(-100, 101)) == 3"]),
    q(qid="eg20", kind="example", page=167, level="medium", video=Q_EG20,
      question=r"Find local maximum and local minimum values of the function $f$ given by" "\n"
               r"$f(x) = 3x^4 + 4x^3 - 12x^2 + 12$",
      steps=[r"$f'(x) = 12x^3 + 12x^2 - 24x = 12x(x - 1)(x + 2)$, so $f'(x) = 0$ at $x = 0$, $x = 1$ and $x = -2$.",
             r"$f''(x) = 36x^2 + 24x - 24 = 12(3x^2 + 2x - 2)$.",
             r"$f''(0) = -24 < 0$, $f''(1) = 36 > 0$ and $f''(-2) = 72 > 0$.",
             r"By the second derivative test, $x = 0$ is a point of local maxima and $x = 1$ and $x = -2$ are points of local minima.",
             r"$f(0) = 12$, $f(1) = 7$ and $f(-2) = -20$."],
      answer=r"Local maximum value $12$ at $x = 0$; local minimum values $7$ at $x = 1$ and $-20$ at $x = -2$.",
      verify=["sorted(solve(diff(%s, x), x)) == [-2, 0, 1]" % F20,
              "[diff(%s, x, 2).subs(x, v) for v in (0, 1, -2)] == [-24, 36, 72]" % F20,
              "[%s.subs(x, v) for v in (0, 1, -2)] == [12, 7, -20]" % F20]),
    q(qid="eg21", kind="example", page=167, level="medium", video=Q_EG21,
      question=r"Find all the points of local maxima and local minima of the function $f$ given by" "\n"
               r"$f(x) = 2x^3 - 6x^2 + 6x + 5$.",
      steps=[r"$f'(x) = 6x^2 - 12x + 6 = 6(x - 1)^2$ and $f''(x) = 12(x - 1)$.",
             r"$f'(x) = 0$ gives $x = 1$. Also $f''(1) = 0$, so the second derivative test fails.",
             r"We go back to the first derivative test: $f'(x) > 0$ on both sides of $1$ and close to it.",
             r"So $x = 1$ is neither a point of local maxima nor a point of local minima; it is a point of inflexion."],
      answer=r"There is no point of local maxima or local minima; $x = 1$ is a point of inflexion.",
      verify=["diff(2*x**3 - 6*x**2 + 6*x + 5, x, 2).subs(x, 1) == 0",
              "diff(2*x**3 - 6*x**2 + 6*x + 5, x).subs(x, R(9, 10)) > 0 and diff(2*x**3 - 6*x**2 + 6*x + 5, x).subs(x, R(11, 10)) > 0"]),

    # exercise 6.3
    q(qid="ex6.3.q1", kind="exercise", page=174, level="easy", assign="b", video=Q_6301,
      question="Find the maximum and minimum values, if any, of the following functions given by\n"
               r"(i) $f(x) = (2x - 1)^2 + 3$" "\n"
               r"(ii) $f(x) = 9x^2 + 12x + 2$" "\n"
               r"(iii) $f(x) = -(x - 1)^2 + 10$" "\n"
               r"(iv) $g(x) = x^3 + 1$",
      hints=[r"What is the smallest value a square can take?",
             r"In (ii), write the expression as a perfect square plus or minus a number.",
             r"In (iv), ask what happens to $x^3$ for very large and for very negative $x$."],
      steps=[r"(i) $(2x - 1)^2 \ge 0$, so $f(x) \ge 3$, with equality at $x = \frac{1}{2}$. As $|x|$ grows, $f(x)$ grows without bound.",
             r"(ii) $f(x) = (3x + 2)^2 - 2 \ge -2$, with equality at $x = -\frac{2}{3}$. There is no upper bound.",
             r"(iii) $-(x - 1)^2 \le 0$, so $f(x) \le 10$, with equality at $x = 1$. There is no lower bound.",
             r"(iv) $x^3 + 1$ takes arbitrarily large positive and arbitrarily large negative values."],
      answer=r"(i) Minimum value $3$ (at $x = \frac{1}{2}$); no maximum value." "\n"
             r"(ii) Minimum value $-2$ (at $x = -\frac{2}{3}$); no maximum value." "\n"
             r"(iii) Maximum value $10$ (at $x = 1$); no minimum value." "\n"
             r"(iv) Neither a maximum value nor a minimum value.",
      errors=[(r"In (i), the minimum value is $\frac{1}{2}$", r"$\frac{1}{2}$ is the point. The minimum value is $f\left(\frac{1}{2}\right) = 3$."),
              (r"In (iv), the minimum value is $1$ at $x = 0$", r"$g(-1) = 0 < 1$. A cube is negative for negative $x$.")],
      verify=["minimum((2*x - 1)**2 + 3, x) == 3", "minimum(9*x**2 + 12*x + 2, x) == -2",
              "eq(9*x**2 + 12*x + 2, (3*x + 2)**2 - 2)", "maximum(-(x - 1)**2 + 10, x) == 10",
              "limit(x**3 + 1, x, oo) == oo and limit(x**3 + 1, x, -oo) == -oo"]),
    q(qid="ex6.3.q2", kind="exercise", page=175, level="medium", assign="c", video=Q_6302,
      question="Find the maximum and minimum values, if any, of the following functions given by\n"
               r"(i) $f(x) = |x + 2| - 1$" "\n"
               r"(ii) $g(x) = -|x + 1| + 3$" "\n"
               r"(iii) $h(x) = \sin(2x) + 5$" "\n"
               r"(iv) $f(x) = |\sin 4x + 3|$" "\n"
               r"(v) $h(x) = x + 1$, $x \in (-1, 1)$",
      steps=[r"(i) $|x + 2| \ge 0$, so $f(x) \ge -1$, with equality at $x = -2$. There is no upper bound.",
             r"(ii) $-|x + 1| \le 0$, so $g(x) \le 3$, with equality at $x = -1$. There is no lower bound.",
             r"(iii) $-1 \le \sin 2x \le 1$, so $4 \le h(x) \le 6$, and both bounds are attained.",
             r"(iv) $2 \le \sin 4x + 3 \le 4$, so $f(x) = \sin 4x + 3$; the bounds $2$ and $4$ are attained.",
             r"(v) $h$ is strictly increasing on $(-1, 1)$ and $0 < h(x) < 2$; neither $0$ nor $2$ is attained, and values as close to them as we please occur."],
      answer=r"(i) Minimum value $-1$; no maximum value." "\n"
             r"(ii) Maximum value $3$; no minimum value." "\n"
             r"(iii) Maximum value $6$, minimum value $4$." "\n"
             r"(iv) Maximum value $4$, minimum value $2$." "\n"
             r"(v) Neither a maximum value nor a minimum value.",
      verify=["Abs(-2 + 2) - 1 == -1 and -Abs(-1 + 1) + 3 == 3",
              "maximum(sin(2*x) + 5, x) == 6 and minimum(sin(2*x) + 5, x) == 4",
              "maximum(sin(4*x) + 3, x) == 4 and minimum(sin(4*x) + 3, x) == 2",
              "limit(x + 1, x, -1) == 0 and limit(x + 1, x, 1) == 2"]),
    q(qid="ex6.3.q3", kind="exercise", page=175, level="hard", assign="a", video=Q_6303,
      question="Find the local maxima and local minima, if any, of the following functions. Find also the local maximum and the local minimum values, as the case may be:\n"
               r"(i) $f(x) = x^2$" "\n"
               r"(ii) $g(x) = x^3 - 3x$" "\n"
               r"(iii) $h(x) = \sin x + \cos x$, $0 < x < \frac{\pi}{2}$" "\n"
               r"(iv) $f(x) = \sin x - \cos x$, $0 < x < 2\pi$" "\n"
               r"(v) $f(x) = x^3 - 6x^2 + 9x + 15$" "\n"
               r"(vi) $g(x) = \frac{x}{2} + \frac{2}{x}$, $x > 0$" "\n"
               r"(vii) $g(x) = \frac{1}{x^2 + 2}$" "\n"
               r"(viii) $f(x) = x\sqrt{1 - x}$, $0 < x < 1$",
      steps=[r"(i) $f'(x) = 2x = 0$ at $x = 0$ and $f''(0) = 2 > 0$: local minima at $x = 0$, value $0$.",
             r"(ii) $g'(x) = 3x^2 - 3 = 0$ at $x = \pm 1$ and $g''(x) = 6x$. $g''(1) = 6 > 0$: local minimum value $g(1) = -2$. $g''(-1) = -6 < 0$: local maximum value $g(-1) = 2$.",
             r"(iii) $h'(x) = \cos x - \sin x = 0$ at $x = \frac{\pi}{4}$. $h''(x) = -\sin x - \cos x$, so $h''\left(\frac{\pi}{4}\right) = -\sqrt{2} < 0$: local maximum value $\sqrt{2}$.",
             r"(iv) $f'(x) = \cos x + \sin x = 0$ gives $\tan x = -1$, so $x = \frac{3\pi}{4}, \frac{7\pi}{4}$. $f''(x) = -\sin x + \cos x$.",
             r"(iv) $f''\left(\frac{3\pi}{4}\right) = -\sqrt{2} < 0$: local maximum value $\sqrt{2}$. $f''\left(\frac{7\pi}{4}\right) = \sqrt{2} > 0$: local minimum value $-\sqrt{2}$.",
             r"(v) $f'(x) = 3x^2 - 12x + 9 = 3(x - 1)(x - 3)$ and $f''(x) = 6x - 12$. $f''(1) = -6 < 0$: local maximum value $f(1) = 19$. $f''(3) = 6 > 0$: local minimum value $f(3) = 15$.",
             r"(vi) $g'(x) = \frac{1}{2} - \frac{2}{x^2} = 0$ with $x > 0$ gives $x = 2$. $g''(x) = \frac{4}{x^3}$, so $g''(2) > 0$: local minimum value $g(2) = 2$.",
             r"(vii) $g'(x) = \frac{-2x}{(x^2 + 2)^2} = 0$ at $x = 0$; $g'$ changes from positive to negative: local maximum value $g(0) = \frac{1}{2}$.",
             r"(viii) $f'(x) = \sqrt{1 - x} - \frac{x}{2\sqrt{1 - x}} = \frac{2 - 3x}{2\sqrt{1 - x}} = 0$ at $x = \frac{2}{3}$; $f'$ changes from positive to negative: local maximum value $f\left(\frac{2}{3}\right) = \frac{2}{3\sqrt{3}} = \frac{2\sqrt{3}}{9}$."],
      answer=r"(i) Local minimum value $0$ at $x = 0$; no local maximum." "\n"
             r"(ii) Local maximum value $2$ at $x = -1$; local minimum value $-2$ at $x = 1$." "\n"
             r"(iii) Local maximum value $\sqrt{2}$ at $x = \frac{\pi}{4}$; no local minimum." "\n"
             r"(iv) Local maximum value $\sqrt{2}$ at $x = \frac{3\pi}{4}$; local minimum value $-\sqrt{2}$ at $x = \frac{7\pi}{4}$." "\n"
             r"(v) Local maximum value $19$ at $x = 1$; local minimum value $15$ at $x = 3$." "\n"
             r"(vi) Local minimum value $2$ at $x = 2$; no local maximum." "\n"
             r"(vii) Local maximum value $\frac{1}{2}$ at $x = 0$; no local minimum." "\n"
             r"(viii) Local maximum value $\frac{2\sqrt{3}}{9}$ at $x = \frac{2}{3}$; no local minimum.",
      verify=["solve(diff(x**2, x), x) == [0]",
              "solve(diff(x**3 - 3*x, x), x) == [-1, 1] and [(x**3 - 3*x).subs(x, v) for v in (-1, 1)] == [2, -2]",
              "solveset(cos(x) - sin(x), x, Interval.open(0, pi/2)) == FiniteSet(pi/4)",
              "eq((sin(x) + cos(x)).subs(x, pi/4), sqrt(2))",
              "solveset(cos(x) + sin(x), x, Interval.open(0, 2*pi)) == FiniteSet(3*pi/4, 7*pi/4)",
              "eq((sin(x) - cos(x)).subs(x, 3*pi/4), sqrt(2)) and eq((sin(x) - cos(x)).subs(x, 7*pi/4), -sqrt(2))",
              "diff(sin(x) - cos(x), x, 2).subs(x, 3*pi/4) < 0 and diff(sin(x) - cos(x), x, 2).subs(x, 7*pi/4) > 0",
              "solve(diff(x**3 - 6*x**2 + 9*x + 15, x), x) == [1, 3] and [(x**3 - 6*x**2 + 9*x + 15).subs(x, v) for v in (1, 3)] == [19, 15]",
              "solve(diff(x/2 + 2/x, x), x) == [-2, 2] and (x/2 + 2/x).subs(x, 2) == 2",
              "solve(diff(1/(x**2 + 2), x), x) == [0] and (1/(x**2 + 2)).subs(x, 0) == R(1, 2)",
              "solve(diff(x*sqrt(1 - x), x), x) == [R(2, 3)]",
              "eq((x*sqrt(1 - x)).subs(x, R(2, 3)), 2*sqrt(3)/9)",
              "diff(x*sqrt(1 - x), x).subs(x, R(1, 2)) > 0 and diff(x*sqrt(1 - x), x).subs(x, R(3, 4)) < 0"]),
    q(qid="ex6.3.q4", kind="exercise", page=175, level="medium", assign="b", video=Q_6304,
      question="Prove that the following functions do not have maxima or minima:\n"
               r"(i) $f(x) = e^x$" "\n"
               r"(ii) $g(x) = \log x$" "\n"
               r"(iii) $h(x) = x^3 + x^2 + x + 1$",
      hints=[r"At what kind of point can a local maximum or minimum occur?",
             r"Differentiate each function. Can the derivative be zero? Does it exist throughout the domain?",
             r"For (iii), complete the square in the derivative or look at its discriminant."],
      steps=[r"(i) $f'(x) = e^x > 0$ for all $x \in \mathbf{R}$. So $f'$ exists everywhere and is never zero: there is no critical point.",
             r"(ii) $g$ is defined for $x > 0$ and $g'(x) = \frac{1}{x} > 0$ there: there is no critical point.",
             r"(iii) $h'(x) = 3x^2 + 2x + 1 = 3\left(x + \frac{1}{3}\right)^2 + \frac{2}{3} > 0$ for all $x$: there is no critical point.",
             r"A local maximum or minimum can occur only at a critical point, so none of the three has one.",
             r"Each function is strictly increasing on an open domain, so for any point there are points with larger and with smaller values: there is no maximum value and no minimum value either."],
      answer=r"In each case the derivative exists throughout the domain and is always positive, so the function has no maxima and no minima.",
      errors=[(r"$\log x$ has a minimum at $x = 0$", r"$0$ is not in the domain of $\log x$, and near $0$ its values fall without bound."),
              (r"$h'(x) = 0$ has two roots because it is a quadratic", r"Its discriminant is $4 - 12 = -8 < 0$, so it has no real root.")],
      verify=["diff(E**x, x) == E**x", "diff(log(x), x) == 1/x",
              "eq(3*x**2 + 2*x + 1, 3*(x + R(1, 3))**2 + R(2, 3))", "discriminant(3*x**2 + 2*x + 1, x) == -8"]),
]

# ------------------------------------------------------------------ topics and teaching cards
TOPICS = [
    topic(
        name="Largest and Smallest Values", sections=["6.4"],
        objective="Define maximum, minimum and extreme values and find them on given domains from the form or the graph.",
        summary="Three applied questions lead to maximum and minimum values, which are read from graphs and shown to depend on the domain.",
        concepts=[
            concept(
                name="Where is the Best Value?", role="hook", pages="159 to 160", videos=[V301], diagrams=[I_PROBLEMS],
                refs=["Motivating problems"], key_terms=["profit", "maximum height", "nearest distance"],
                blocks=[
                    ("hook", "Three questions from daily life.\n"
                             r"(i) The profit from a grove of orange trees is $P(x) = ax + bx^2$, where $a$, $b$ are constants and $x$ is the number of orange trees per acre. How many trees per acre will maximise the profit?" "\n"
                             r"(ii) A ball, thrown into the air from a building $60$ metres high, travels along a path given by $h(x) = 60 + x - \frac{x^2}{60}$, where $x$ is the horizontal distance from the building and $h(x)$ is the height of the ball. What is the maximum height the ball will reach?" "\n"
                             r"(iii) An enemy Apache helicopter flies along the curve $f(x) = x^2 + 7$. A soldier at the point $(1, 2)$ wants to shoot it down when it is nearest to him. What is the nearest distance?"),
                    ("predict", "What do the three questions have in common? Check: each asks for the largest or the smallest value of a quantity given by a function."),
                    ("text", "We now use the derivative to find the turning points of a graph, where it is locally highest or lowest. These points help in sketching graphs. We also find the greatest and least values needed in applied problems."),
                ],
            ),
            concept(
                name="Maximum, Minimum and Extreme Values", role="formalise", pages="160", videos=[V302],
                diagrams=[I_EXTREME], refs=["Definition 3"],
                objective="Define maximum, minimum and extreme values of a function on an interval.", bloom="Understand",
                key_terms=["maximum value", "minimum value", "extreme value", "extreme point"],
                blocks=[
                    ("definition", r"Definition. Let $f$ be a function defined on an interval $I$. Then" "\n"
                                   r"(a) $f$ has a maximum value in $I$ if there is a point $c$ in $I$ such that $f(c) \ge f(x)$ for all $x \in I$. The number $f(c)$ is the maximum value of $f$ in $I$ and $c$ is a point of maximum value." "\n"
                                   r"(b) $f$ has a minimum value in $I$ if there is a point $c$ in $I$ such that $f(c) \le f(x)$ for all $x \in I$. The number $f(c)$ is the minimum value of $f$ in $I$ and $c$ is a point of minimum value." "\n"
                                   r"(c) $f$ has an extreme value in $I$ if there is a point $c$ in $I$ such that $f(c)$ is either a maximum value or a minimum value of $f$ in $I$. Then $f(c)$ is an extreme value and $c$ is an extreme point."),
                    ("text", r"The signs allow equality, because $x$ may be $c$ itself. Keep two things apart: the value $f(c)$ is a height, and the point $c$ is where it happens."),
                    ("teaching_example", r"Partly worked. Let $g(x) = (x - 5)^2 + 4$, $x \in \mathbf{R}$." "\n"
                                         r"Step 1: $(x - 5)^2$ ____ $0$ for every $x$." "\n"
                                         r"Step 2: so $g(x) \ge $ ____, with equality at $x = $ ____." "\n"
                                         r"Step 3: the minimum value is ____ and the point of minimum value is ____." "\n"
                                         r"Step 4: as $x$ grows, $g(x)$ ____, so is there a maximum value? ____." "\n"
                                         r"Check: $\ge$; $4$; $5$; $4$ and $5$; grows without bound; no."),
                ],
            ),
            concept(
                name="Reading Extreme Values from Graphs", role="understand", pages="160 to 161", videos=[V303],
                diagrams=[I_READ], refs=["Remark: extrema from graphs"],
                objective="Find maximum and minimum values from a graph, also at a point where the function is not differentiable.",
                bloom="Understand", key_terms=["graph", "corner"],
                blocks=[
                    ("remark", "For many functions the graph alone shows the maximum or the minimum value at a point. This works even at a point where the function is not differentiable."),
                    ("text", r"A curve with a single highest point above $x = c$: $f(c)$ is the maximum value." "\n"
                             r"A rising segment drawn from $x = 1$ to $x = 4$: the minimum value is at $x = 1$ and the maximum value at $x = 4$." "\n"
                             r"A curve with a single lowest point above $x = c$: $f(c)$ is the minimum value."),
                    ("teaching_example", r"The graph of $r(x) = |x - 4| + 1$ is a V with its corner at $(4, 1)$. Every point of the graph is at height $1$ or more. So the minimum value is $1$ at $x = 4$, although $r$ is not differentiable there. There is no maximum value."),
                    ("predict", r"A graph rises from the point $(0, 2)$ to $(3, 7)$ and then falls to $(5, 4)$, and the domain is $[0, 5]$. Read the maximum and the minimum values. Check: maximum value $7$ at $x = 3$; minimum value $2$ at $x = 0$."),
                ],
            ),
            concept(
                name="The Domain Decides the Answer", role="understand", pages="161 to 162", videos=[V304],
                diagrams=[I_DOMAIN], refs=["Note: restricted domain"],
                objective="Compare the extreme values of one function on different domains.", bloom="Analyse",
                key_terms=["domain", "restricted domain"],
                blocks=[
                    ("note", r"The same formula can have different extreme values on different domains. A function with no maximum value on $\mathbf{R}$ may gain one when the domain is cut down."),
                    ("teaching_example", r"Let $d(x) = (x - 3)^2$." "\n"
                                         r"On $\mathbf{R}$: minimum value $0$ at $x = 3$; no maximum value." "\n"
                                         r"On $[1, 6]$: $d(1) = 4$ and $d(6) = 9$; minimum value $0$ at $x = 3$ and maximum value $9$ at $x = 6$."),
                    ("note", "A modulus function behaves in the same way. Its minimum value sits at a corner, where it is not differentiable, and on a closed interval it also has a maximum value."),
                    ("predict", r"Find the maximum and the minimum values of $d(x) = (x - 3)^2$ on $[4, 5]$. Check: minimum value $1$ at $x = 4$ and maximum value $4$ at $x = 5$."),
                ],
            ),
            concept(
                name="End Points and Two Guarantees", role="formalise", pages="162", videos=[V305], diagrams=[I_ENDS],
                refs=["Remark: including end points", "D: monotonic function", "P: end point results"],
                objective="State when extreme values are guaranteed and why they may be missing on an open interval.",
                bloom="Understand", key_terms=["monotonic function", "closed interval", "open interval"],
                blocks=[
                    ("explore", r"Let $j(x) = 2x + 1$ for $1 < x < 3$. It is strictly increasing. If $x_0$ is any point of $(1, 3)$, then $\frac{1 + x_0}{2}$ is also in $(1, 3)$, is smaller than $x_0$ and gives a smaller value. So no point gives a minimum value, and in the same way none gives a maximum value."),
                    ("predict", r"What are the extreme values of $k(x) = 5 - x$ on $[0, 4]$, and on $(0, 4)$? Check: on $[0, 4]$ the maximum value is $5$ at $x = 0$ and the minimum value is $1$ at $x = 4$; on $(0, 4)$ it has neither."),
                    ("definition", r"Monotonic function. A function $f$ is monotonic in an interval $I$ if it is either increasing in $I$ or decreasing in $I$."),
                    ("property", "Two results, used here without proof.\n"
                                 "Every monotonic function assumes its maximum value and its minimum value at the end points of its domain of definition, when that domain is a closed interval.\n"
                                 "More generally, every continuous function on a closed interval has a maximum value and a minimum value."),
                    ("watch_for", r"On an open interval these guarantees are lost, as $j$ on $(1, 3)$ shows."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg14", "eg15", "eg16"], summary="Extreme values of the square function, the modulus function and a line on an open interval."),
    qtopic(group="Exercise 6.3", qids=["ex6.3.q1", "ex6.3.q2"], summary="Maximum and minimum values read from squares, moduli, sines and open intervals."),
    topic(
        name="Turning Points and Local Extrema", sections=["6.4"],
        objective="Define local maxima and minima and identify the critical points at which they can occur.",
        summary="Hills and valleys on a graph, local maxima and minima, the vanishing slope, critical points and a caution about the converse.",
        concepts=[
            concept(
                name="Hills and Valleys on a Graph", role="explore", pages="162 to 163", videos=[V306],
                diagrams=[I_HILLS], refs=["D: turning points"],
                objective="Locate the turning points of a graph and describe each one.", bloom="Understand",
                key_terms=["turning point", "relative maximum", "relative minimum"],
                blocks=[
                    ("explore", r"A smooth graph falls, rises, falls, rises and falls again. Its behaviour changes at four points $P$, $Q$, $R$ and $S$, in this order from left to right." "\n"
                                "At which points is there a little hill, and at which a little valley?"),
                    ("predict", r"Is the value at $R$ the smallest value of the whole function? Check: $R$ is the bottom of a valley, but its value need be the smallest only among points near $R$."),
                    ("definition", "Points at which a function changes its nature from decreasing to increasing, or from increasing to decreasing, are called turning points of the function. At a turning point the graph has a little hill or a little valley."),
                    ("text", "At the bottom of a valley the function has its smallest value in some neighbourhood: a local (or relative) minimum value. At the top of a hill it has a local (or relative) maximum value. These are called the local minima and the local maxima of the function."),
                ],
            ),
            concept(
                name="Local Maxima and Local Minima", role="formalise", pages="163", videos=[V307], diagrams=[I_LOCAL],
                refs=["Definition 4"], misconceptions=["MC9"],
                objective="Define points of local maxima and local minima and use the definition to prove a claim.",
                bloom="Understand", key_terms=["interior point", "local maximum value", "local minimum value"],
                blocks=[
                    ("definition", r"Definition. Let $f$ be a real valued function and let $c$ be an interior point in the domain of $f$. Then" "\n"
                                   r"(a) $c$ is called a point of local maxima if there is an $h > 0$ such that $f(c) \ge f(x)$ for all $x$ in $(c - h, c + h)$, $x \ne c$. The value $f(c)$ is called the local maximum value of $f$." "\n"
                                   r"(b) $c$ is called a point of local minima if there is an $h > 0$ such that $f(c) \le f(x)$ for all $x$ in $(c - h, c + h)$. The value $f(c)$ is called the local minimum value of $f$."),
                    ("text", r"Local means that we compare only with points near $c$. Interior means that the domain has room on both sides of $c$."),
                    ("teaching_example", r"Let $v(x) = x + \frac{9}{x}$, $x \ne 0$." "\n"
                                         r"For $x > 0$: $v(x) - 6 = \frac{(x - 3)^2}{x} \ge 0$, so $x = 3$ is a point of local minima with value $6$." "\n"
                                         r"For $x < 0$: $v(x) + 6 = \frac{(x + 3)^2}{x} \le 0$, so $x = -3$ is a point of local maxima with value $-6$."),
                    ("watch_for", r"A local maximum value need not be greater than a local minimum value. For $v$ the local maximum value $-6$ is less than the local minimum value $6$."),
                    ("explore", r"Now open the tool Why a Smooth Turn Is Flat. Pull two points towards a turning point, read the slopes of the chords, and find out what a local extremum forces on the derivative and which conditions that needs."),
                ],
            ),
            concept(
                name="The Slope at a Smooth Turn", role="derive", pages="163 to 164", videos=[V308], diagrams=[I_ZERO],
                refs=["Argument: zero slope at turning points"],
                objective="Argue why the derivative vanishes at a smooth local maximum or local minimum.", bloom="Analyse",
                key_terms=["zero slope", "change of sign"],
                blocks=[
                    ("text", r"Let $c$ be a point of local maxima of a function whose graph is smooth near $c$. The graph climbs up to $c$ and comes down after it:" "\n"
                             r"$f$ is increasing, with $f'(x) > 0$, in $(c - h, c)$;" "\n"
                             r"$f$ is decreasing, with $f'(x) < 0$, in $(c, c + h)$." "\n"
                             r"This suggests that $f'(c)$ must be zero."),
                    ("text", r"At a point of local minima the order is reversed: $f'(x) < 0$ in $(c - h, c)$ and $f'(x) > 0$ in $(c, c + h)$. Again this suggests that $f'(c) = 0$."),
                    ("derivation", r"An extra reason. Suppose $f$ is differentiable at $c$ and $f'(c) > 0$. Then $\frac{f(x) - f(c)}{x - c} > 0$ for all $x \ne c$ close to $c$. So $f(x) > f(c)$ just to the right of $c$ and $f(x) < f(c)$ just to the left, and $c$ is neither a point of local maxima nor of local minima. A negative value of $f'(c)$ is ruled out in the same way."),
                    ("predict", r"The graph of $f(x) = 9 - (x - 4)^2$ is a smooth hill. Where is $f'(x) = 0$? Check: $f'(x) = -2(x - 4) = 0$ at $x = 4$, the top of the hill."),
                ],
            ),
            concept(
                name="Where Local Extrema Can Hide", role="formalise", pages="164", videos=[V309], diagrams=[I_CRITICAL],
                refs=["Theorem 2", "D: critical point"], misconceptions=["MC7"],
                objective="State the condition satisfied at every local extremum and find the critical points of a function.",
                bloom="Apply", key_terms=["critical point", "not differentiable"],
                blocks=[
                    ("theorem", r"Theorem (stated without proof). Let $f$ be a function defined on an open interval $I$, and let $c \in I$ be any point. If $f$ has a local maxima or a local minima at $x = c$, then either $f'(c) = 0$ or $f$ is not differentiable at $c$."),
                    ("definition", r"Critical point. A point $c$ in the domain of a function $f$ at which either $f'(c) = 0$ or $f$ is not differentiable is called a critical point of $f$."),
                    ("text", "So on an open interval the search for local maxima and minima is a search among the critical points. The theorem supplies candidates, not answers."),
                    ("teaching_example", r"Find the critical points of $k(x) = x^3 + 3x^2 - 24x + 1$." "\n"
                                         r"$k'(x) = 3x^2 + 6x - 24 = 3(x + 4)(x - 2)$. The derivative exists everywhere, so the critical points are $x = -4$ and $x = 2$."),
                    ("watch_for", r"A local minimum can sit where there is no derivative at all: $r(x) = |x - 4| + 1$ has its minimum value $1$ at $x = 4$."),
                    ("predict", r"What are the critical points of $|x + 5|$? Check: only $x = -5$, where the function is not differentiable; elsewhere its derivative is $1$ or $-1$."),
                ],
            ),
            concept(
                name="A Zero Slope is Not Enough", role="understand", pages="164", videos=[V310], diagrams=[I_CONVERSE],
                refs=["Remark: converse of Theorem 2"], misconceptions=["MC6"],
                objective="Disprove the converse of the condition for a local extremum with a counter example.", bloom="Analyse",
                key_terms=["converse", "counter example"],
                blocks=[
                    ("remark", "The converse of the theorem need not be true: a point at which the derivative vanishes need not be a point of local maxima or local minima."),
                    ("teaching_example", r"For $f(x) = x^3$, $f'(x) = 3x^2$, so $f'(0) = 0$. But $f(x) < 0$ just to the left of $0$ and $f(x) > 0$ just to the right. So $0$ is neither a point of local maxima nor of local minima."),
                    ("watch_for", r"It is wrong to say that every zero of $f'$ gives a maximum or a minimum. For $f(x) = (x - 2)^3$ we have $f'(2) = 0$, yet $f(1.9) = -0.001$, $f(2) = 0$ and $f(2.1) = 0.001$."),
                ],
            ),
        ],
    ),
    topic(
        name="The First Derivative Test", sections=["6.4"],
        objective="Classify critical points from the change of sign of the first derivative.",
        summary="The first derivative test, points of inflection, smooth and sharp extrema on one graph and worked use of the test.",
        concepts=[
            concept(
                name="Reading the Change of Sign", role="formalise", pages="164 to 165", videos=[V311], diagrams=[I_FDT],
                refs=["Theorem 3", "D: point of inflection", "Note: local extreme values"],
                objective="State the first derivative test and the meaning of a point of inflection.", bloom="Understand",
                key_terms=["first derivative test", "point of inflection", "change of sign"],
                blocks=[
                    ("theorem", r"Theorem (First Derivative Test). Let $f$ be a function defined on an open interval $I$, and let $f$ be continuous at a critical point $c$ in $I$. Then" "\n"
                                r"(i) if $f'(x)$ changes sign from positive to negative as $x$ increases through $c$, that is, $f'(x) > 0$ at every point sufficiently close to and to the left of $c$, and $f'(x) < 0$ at every point sufficiently close to and to the right of $c$, then $c$ is a point of local maxima;" "\n"
                                r"(ii) if $f'(x)$ changes sign from negative to positive as $x$ increases through $c$, that is, $f'(x) < 0$ at every point sufficiently close to and to the left of $c$, and $f'(x) > 0$ at every point sufficiently close to and to the right of $c$, then $c$ is a point of local minima;" "\n"
                                r"(iii) if $f'(x)$ does not change sign as $x$ increases through $c$, then $c$ is neither a point of local maxima nor a point of local minima. In fact, such a point is called a point of inflection."),
                    ("definition", r"Point of inflection (also spelt inflexion): here, a critical point through which $f'(x)$ does not change sign."),
                    ("note", r"If $c$ is a point of local maxima of $f$, then $f(c)$ is a local maximum value of $f$. Similarly, if $c$ is a point of local minima of $f$, then $f(c)$ is a local minimum value of $f$."),
                    ("text", r"Why it is reasonable: where $f' > 0$ the function climbs and where $f' < 0$ it falls. A climb followed by a fall makes a top. A fall followed by a climb makes a bottom."),
                ],
            ),
            concept(
                name="Smooth and Sharp Turning Points", role="understand", pages="165", videos=[V312], diagrams=[I_KINDS],
                refs=["Graph: kinds of extrema"], misconceptions=["MC7"],
                objective="Classify the smooth and sharp critical points of a graph.", bloom="Analyse",
                key_terms=["non differentiability", "local maxima", "local minima"],
                blocks=[
                    ("text", r"Picture a graph with four critical points $c_1 < c_2 < c_3 < c_4$." "\n"
                             r"$c_1$: a smooth top. $f'(c_1) = 0$ and $f'$ changes from positive to negative: local maxima." "\n"
                             r"$c_2$: a smooth bottom. $f'(c_2) = 0$ and $f'$ changes from negative to positive: local minima." "\n"
                             r"$c_3$: a sharp top. $f$ is not differentiable there: local maxima." "\n"
                             r"$c_4$: a sharp bottom. $f$ is not differentiable there: local minima."),
                    ("note", r"The first derivative test needs $f$ to be continuous at $c$ and to have a derivative at the nearby points on both sides. It does not need $f'(c)$ to exist."),
                    ("predict", r"At $c_3$ the derivative does not exist. How do you still know that it is a top? Check: $f$ is continuous there, $f' > 0$ just before $c_3$ and $f' < 0$ just after it."),
                ],
            ),
            concept(
                name="Using the First Derivative Test", role="apply", pages="165 to 166", videos=[V313], diagrams=[I_METHOD],
                refs=["Remark: no sign change"],
                objective="Find the points of local maxima and minima of a polynomial with the first derivative test.",
                bloom="Apply", key_terms=["sign of the derivative", "no turning point"],
                blocks=[
                    ("teaching_example", r"Partly worked. Find the local extrema of $f(x) = x^3 + 3x^2 - 9x + 4$." "\n"
                                         r"Step 1: $f'(x) = 3x^2 + 6x - 9 = 3(x + \square)(x - \square)$." "\n"
                                         r"Step 2: the critical points are ____ and ____." "\n"
                                         r"Step 3: through the smaller one the sign of $f'$ changes from ____ to ____: local ____, with value ____." "\n"
                                         r"Step 4: through the larger one it changes from ____ to ____: local ____, with value ____." "\n"
                                         r"Check: $3$ and $1$; $-3$ and $1$; positive to negative, maximum, $f(-3) = 31$; negative to positive, minimum, $f(1) = -1$."),
                    ("remark", r"If $f'(x)$ never changes its sign on $\mathbf{R}$, then the graph has no turning points, and so no point of local maxima or local minima. For instance, $g(x) = x^3 + 3x$ has $g'(x) = 3x^2 + 3 > 0$ everywhere."),
                    ("watch_for", "Judge the sign close to the critical point under test, before another critical point is crossed."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg17", "eg18", "eg19"], summary="Local maxima, local minima and a point of inflexion by the first derivative test, including a corner."),
    topic(
        name="The Second Derivative Test", sections=["6.4"],
        objective="Classify stationary points with the second derivative test and know when to return to the first.",
        summary="The sign of the second derivative at hills and valleys, the test, its failure and how to choose a test.",
        concepts=[
            concept(
                name="How the Slope Changes at a Turn", role="explore", pages="166", videos=[V314], diagrams=[I_BEND],
                objective="Investigate the sign of the second derivative at a hill and at a valley.", bloom="Analyse",
                key_terms=["second derivative", "slope"],
                blocks=[
                    ("explore", r"Compare $A(x) = 10x - x^2$ and $B(x) = x^2 - 10x$ near $x = 5$." "\n"
                                r"Find each slope at $x = 4, 5, 6$. Then find $A''(x)$ and $B''(x)$."),
                    ("predict", r"At $x = 5$ both slopes are zero. How might the sign of the second derivative tell a hill from a valley? Check: the slopes of $A$ are $2, 0, -2$ with $A'' = -2$, a hill; the slopes of $B$ are $-2, 0, 2$ with $B'' = 2$, a valley."),
                    ("explore", r"Now open the tool Two Tests at a Critical Point. Commit to a verdict from the derivative values alone, then check it against the slopes on both sides, including points where $f''(c) = 0$."),
                ],
            ),
            concept(
                name="The Second Derivative Test", role="formalise", pages="166", videos=[V315], diagrams=[I_SDT],
                refs=["Theorem 4", "Note: twice differentiable"],
                objective="State the second derivative test and apply it to classify stationary points.", bloom="Apply",
                key_terms=["twice differentiable", "second derivative test"],
                blocks=[
                    ("theorem", r"Theorem (Second Derivative Test). Let $f$ be a function defined on an interval $I$ and $c \in I$. Let $f$ be twice differentiable at $c$. Then" "\n"
                                r"(i) $x = c$ is a point of local maxima if $f'(c) = 0$ and $f''(c) < 0$. The value $f(c)$ is a local maximum value of $f$." "\n"
                                r"(ii) $x = c$ is a point of local minima if $f'(c) = 0$ and $f''(c) > 0$. In this case $f(c)$ is a local minimum value of $f$." "\n"
                                r"(iii) The test fails if $f'(c) = 0$ and $f''(c) = 0$. In this case we go back to the first derivative test and find whether $c$ is a point of local maxima, local minima or inflexion."),
                    ("note", r"Saying that $f$ is twice differentiable at $c$ means that the second order derivative of $f$ exists at $c$."),
                    ("derivation", r"An extra reason for (i), using the first derivative test. Since $f'(c) = 0$, we have $f''(c) = \lim_{h \to 0}\frac{f'(c + h) - f'(c)}{h} = \lim_{h \to 0}\frac{f'(c + h)}{h}$. If this is negative, then for small $h \ne 0$ the numbers $f'(c + h)$ and $h$ have opposite signs. So $f' > 0$ just left of $c$ and $f' < 0$ just right of $c$: a point of local maxima. Part (ii) is similar."),
                    ("teaching_example", r"Let $f(x) = x^3 - 12x^2 + 45x$. Then $f'(x) = 3(x - 3)(x - 5)$ and $f''(x) = 6x - 24$." "\n"
                                         r"$f''(3) = -6 < 0$: local maximum value $f(3) = 54$." "\n"
                                         r"$f''(5) = 6 > 0$: local minimum value $f(5) = 50$."),
                ],
            ),
            concept(
                name="When the Second Test Decides Nothing", role="understand", pages="166 to 167", videos=[V316],
                diagrams=[I_SILENT], misconceptions=["MC8"],
                objective="Classify a stationary point at which the second derivative also vanishes.", bloom="Analyse",
                key_terms=["test fails", "first derivative test"],
                blocks=[
                    ("text", r"If $f'(c) = 0$ and $f''(c) = 0$, the second derivative test is silent. Three functions show that anything can then happen at $x = 0$."),
                    ("teaching_example", r"$x^4$: the derivative $4x^3$ changes from negative to positive at $0$: a point of local minima." "\n"
                                         r"$-x^4$: the derivative $-4x^3$ changes from positive to negative: a point of local maxima." "\n"
                                         r"$x^3$: the derivative $3x^2$ does not change sign: a point of inflexion."),
                    ("watch_for", r"The statement is that the test fails. It does not say that $c$ is neither a maximum nor a minimum."),
                ],
            ),
            concept(
                name="Choosing a Test and Ruling Out Extrema", role="apply", pages="166 to 167", videos=[V317],
                diagrams=[I_CHOOSE],
                objective="Choose a suitable derivative test and prove that a function has no local maxima or minima.",
                bloom="Evaluate", key_terms=["choice of test", "no critical point"],
                blocks=[
                    ("text", r"The second derivative test is often quicker when $f''$ is easy to find and is not zero at the critical point. Use the first derivative test when $f$ is not differentiable at $c$, when $f''(c) = 0$, or when the sign of $f'$ is easier to read." "\n"
                             r"To prove that a function has no local maxima or minima on an open interval, show that it has no critical point, or that $f'$ never changes sign."),
                    ("teaching_example", r"Partly worked. Find the local extrema of $q(x) = x^4 - 8x^2 + 3$." "\n"
                                         r"Step 1: $q'(x) = 4x^3 - 16x = 4x(x - \square)(x + \square)$." "\n"
                                         r"Step 2: $q''(x) = $ ____." "\n"
                                         r"Step 3: $q''(0) = $ ____, so at $0$ there is a local ____ with value ____." "\n"
                                         r"Step 4: $q''(\pm 2) = $ ____, so at $x = \pm 2$ there are local ____ with value ____." "\n"
                                         r"Check: $2$ and $2$; $12x^2 - 16$; $-16$, maximum, $3$; $32$, minima, $-13$."),
                    ("teaching_example", r"$p(x) = x^3 + 2x + 7$ has $p'(x) = 3x^2 + 2 > 0$ and is differentiable everywhere. It has no critical point, so it has no local maxima or minima."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg20", "eg21"], summary="The second derivative test on a quartic, and a cubic for which it fails."),
    qtopic(group="Exercise 6.3", qids=["ex6.3.q3", "ex6.3.q4"], summary="Local maxima and minima of eight functions, and three functions that have none."),
    topic(
        name="Look Back: Local Maxima and Minima", sections=["6.4"],
        objective="Summarise the tests for local extrema and correct common mistakes.",
        summary="Key ideas on extreme values and critical points, four mistakes with counter examples and a self check.",
        concepts=[
            concept(
                name="Key Ideas on Local Extrema", role="reflect", pages="159 to 167", videos=[V318], diagrams=[I_LOOK],
                misconceptions=["MC6", "MC7", "MC8", "MC9"], key_terms=["critical point", "derivative tests"],
                blocks=[
                    ("summary", r"Maximum or minimum value on $I$: $f(c) \ge f(x)$ or $f(c) \le f(x)$ for all $x \in I$." "\n"
                                r"Local maxima or minima: the same comparison only on some $(c - h, c + h)$ around an interior point." "\n"
                                r"On an open interval local extrema occur only at critical points: $f'(c) = 0$ or $f$ not differentiable." "\n"
                                r"First derivative test: $f'$ changes from positive to negative, maximum; negative to positive, minimum; no change, inflexion." "\n"
                                r"Second derivative test: $f'(c) = 0$ with $f''(c) < 0$, maximum; with $f''(c) > 0$, minimum; with $f''(c) = 0$, the test fails." "\n"
                                "A continuous function on a closed interval has a maximum value and a minimum value."),
                    ("watch_for", r"Mistake: every point where the derivative is zero is a point of local maximum or local minimum." "\n"
                                  r"Counter example: $f(x) = (x - 2)^3$ has $f'(2) = 0$, but $f$ is smaller to the left of $2$ and larger to the right."),
                    ("watch_for", r"Mistake: a local maximum or minimum can occur only where the derivative is zero." "\n"
                                  r"Counter example: $f(x) = |x - 4| + 1$ has its minimum value $1$ at $x = 4$, where it is not differentiable."),
                    ("watch_for", r"Mistake: if $f'(c) = 0$ and $f''(c) = 0$, then $c$ is neither a maximum nor a minimum." "\n"
                                  r"Counter example: $f(x) = x^4$ has $f'(0) = f''(0) = 0$ and a minimum at $0$."),
                    ("watch_for", r"Mistake: a local maximum value is always greater than a local minimum value." "\n"
                                  r"Counter example: $f(x) = x + \frac{9}{x}$ has local maximum value $-6$ at $x = -3$ and local minimum value $6$ at $x = 3$."),
                    ("checklist", "I can define maximum, minimum and local extreme values.\n"
                                  "I can find the critical points of a function, including corners.\n"
                                  "I can classify a critical point with the first derivative test.\n"
                                  "I can use the second derivative test and say when it fails.\n"
                                  "I can prove that a function has no maxima or minima."),
                ],
            ),
        ],
    ),
]

TEXT = "TEXT_SUFFICIENT: derivatives and signs settle the item"
GRAPHS = "ANSWER_IS_FIGURE: the solution reads the extreme values from a graph"

MODULE = module(
    mid="M3", title="Maxima, Minima and the Derivative Tests", short="Local Maxima and Minima", sections="6.4",
    pages="159 to 167, 174 to 175",
    summary="Maximum and minimum values, local maxima and minima, critical points, the first and second derivative tests and their limits.",
    objectives=[
        "Define maximum, minimum and extreme values of a function on an interval and read them from graphs.",
        "Define local maxima and local minima and find the critical points of a function.",
        "Classify critical points with the first derivative test, including points where the derivative does not exist.",
        "Apply the second derivative test and handle the cases where it fails.",
        "Show that a function has no maximum or minimum value.",
    ],
    success=[
        "I can say whether a function has a maximum or minimum value on a given domain.",
        "I can find every critical point of a function.",
        "I can classify a critical point by the change of sign of the derivative.",
        "I can use the second derivative test and recognise when it decides nothing.",
        "I can justify that a function has no local extrema.",
    ],
    minutes=220,
    recall=[
        (r"The derivative of a function is positive at every point of an interval. What can you say about the function there?",
         "It is strictly increasing on that interval.", "previous module"),
        (r"Where is the derivative of $x^2 - 8x$ zero, and what is its sign on each side?",
         r"At $x = 4$; negative to the left and positive to the right.", "previous module"),
        (r"At which point is $|x|$ not differentiable?", r"At $x = 0$.", "the chapter on continuity and differentiability"),
        (r"Find the second derivative of $x^4 - 6x^2$.", r"$12x^2 - 12$", "the chapter on continuity and differentiability"),
    ],
    progression={
        "Hook": ("Most profit from a grove, greatest height of a ball, nearest approach of a helicopter.", "Video C6-V301; hook card"),
        "Recall": ("Sign of the derivative, a stationary point, a corner and a second derivative.", "Recall block"),
        "Explore": ("A line on an open interval, hills and valleys on a graph, and slopes around two flat points.", "Cards on end points, hills and valleys and changing slope"),
        "Understand": ("Extreme values from graphs and the effect of the domain.", "Videos C6-V303 and C6-V304"),
        "Formalise": ("Definitions of extreme and local extreme values, critical points and the two tests.", "Teaching cards"),
        "Derive and Prove": ("Why the slope vanishes at a smooth turn and why the second derivative test follows from the first.", "Videos C6-V308 and C6-V315"),
        "Apply": ("Solved examples read from graphs and decided by both tests; partly worked examples.", "Examples 14 to 21; videos C6-V313 and C6-V317"),
        "Practise": ("Extreme values of given functions, local extrema and proofs of their absence.", "Exercise 6.3 questions 1 to 4"),
        "Challenge": ("Eight functions with different domains and tests, and counter examples where a test fails.", "Exercise 6.3 question 3; card on the silent test"),
        "Reflect": ("Summary and four mistakes with counter examples.", "Look Back card; video C6-V318"),
    },
    misconceptions=["MC6", "MC7", "MC8", "MC9"],
    topics=TOPICS,
    questions=QUESTIONS,
    diagram_decisions={
        "eg14": ("none", "required", GRAPHS),
        "eg15": ("none", "required", GRAPHS),
        "eg16": ("none", "required", GRAPHS),
        "eg17": ("none", "none", "LATEX_TABLE: the table of signs is text"),
        "eg18": ("none", "none", TEXT),
        "eg19": ("none", "required", "ANSWER_IS_FIGURE: the solution is read beside the graph with its corner"),
        "eg20": ("none", "none", TEXT),
        "eg21": ("none", "none", TEXT),
        "ex6.3.q1": ("none", "none", "TEXT_SUFFICIENT: bounds on squares and cubes settle the item"),
        "ex6.3.q2": ("none", "none", "TEXT_SUFFICIENT: bounds on moduli and sines settle the item"),
        "ex6.3.q3": ("none", "none", TEXT),
        "ex6.3.q4": ("none", "none", TEXT),
    },
)
