# -*- coding: utf-8 -*-
"""M2: The Other Four Inverse Functions (2.2, pages 21 to 25, questions on 26 and 27)."""
from dsl import module, topic, qtopic, concept, q, video, concept_image, diagram

CONCEPT = "Concept explanation"
VISUAL = "Graphical or geometrical visualisation"
RECAP = "Concept recap and misconception correction"
SOLVED = "Solved examples and problem-solving methods"
NONE = ["none: concept only"]

# ------------------------------------------------------------------ concept images
I201 = concept_image(
    title="Five sine values waiting to be turned over",
    description=r"A two column table with the sine values $1$, $0.625$, $0.4$, $0.1$ and $-0.25$ and an unfilled column for $\operatorname{cosec} x$, beside a number line from $-1$ to $1$ carrying the same five values.",
    spec="White background, 16:9. Left two thirds: a table with two columns headed 'sin x' and 'cosec x = 1/sin x'. Five rows with 1, 0.625, 0.4, 0.1 and −0.25 in the first column and a pink (#CC79A7) '?' in every cell of the second column. Right third: a vertical number line in ink #2B2B2B from −1 at the bottom to 1 at the top with ticks labelled '−1', '0' and '1', headed 'values of sin x'. Mark the five values as blue (#0072B2) dots at their correct heights.",
    labels=["sin x", "cosec x = 1/sin x", "1", "0.625", "0.4", "0.1", "−0.25", "?", "values of sin x", "0", "−1"],
    context=r"The reciprocals are $1$, $1.6$, $2.5$, $10$ and $-4$. The picture leaves them for the student.",
    alt="A table of five sine values with an empty column for their reciprocals, beside a number line from minus one to one.",
    checks=["Every cell of the second column holds only a question mark",
            "The dot for −0.25 is below zero and the other four are above zero"],
    must_not_show=["any computed value of cosec x", "a graph of cosecant"],
)

I202 = concept_image(
    title="Cosecant and its inverse side by side",
    description=r"Left: the graph of $y = \operatorname{cosec} x$ from $-\pi$ to $2\pi$ with vertical asymptotes at multiples of $\pi$. Right: the graph with coordinates interchanged, with horizontal asymptotes and the two thick pieces of the principal value branch of $\operatorname{cosec}^{-1}$.",
    spec="White background, 16:9, two panels with equal importance. Left panel headed 'y = cosec x': axes labelled 'x' and 'y' with origin 'O', x from −π to 2π with ticks '−π', '−π/2', 'π/2', 'π', '3π/2', '2π', y from −4 to 4 with ticks '1' and '−1'. Dashed grey (#6B7280) vertical asymptotes at x = −π, 0, π and 2π. Draw the three U shaped pieces of y = 1/sin x in blue (#0072B2): below −1 between −π and 0, above 1 between 0 and π, below −1 between π and 2π. Right panel headed 'y = cosec⁻¹ x': axes with x from −4 to 4, ticks '1' and '−1', y from −π to 2π with the same tick labels as the left x axis. Dashed grey horizontal asymptotes at y = −π, 0, π and 2π. Draw x = 1/sin y for y in the same three intervals as thin blue curves. Over y from −π/2 to 0 and from 0 to π/2 redraw it as thick green (#009E73) curves tagged once 'principal value branch', with solid dots at (1, π/2) and (−1, −π/2) tagged '(1, π/2)' and '(−1, −π/2)'.",
    labels=["x", "y", "O", "y = cosec x", "y = cosec⁻¹ x", "−π", "−π/2", "π/2", "π", "3π/2", "2π", "1", "−1",
            "principal value branch", "(1, π/2)", "(−1, −π/2)"],
    context=r"$y = \operatorname{cosec}^{-1}x$ on the principal value branch: $x \ge 1$ gives $y \in (0, \frac{\pi}{2}]$ and $x \le -1$ gives $y \in [-\frac{\pi}{2}, 0)$.",
    alt="The cosecant graph beside its inverse, whose principal value branch has one piece for inputs of at least one and one for inputs of at most minus one.",
    checks=["No curve enters the vertical strip −1 < x < 1 in the right panel",
            "The right thick piece falls from (1, π/2) towards y = 0 from above",
            "The left thick piece falls from just below y = 0 to (−1, −π/2)"],
)

I203 = concept_image(
    title="Secant and its inverse side by side",
    description=r"Left: the graph of $y = \sec x$ from $-\pi$ to $2\pi$ with vertical asymptotes at odd multiples of $\frac{\pi}{2}$. Right: the interchanged graph with horizontal asymptotes and the two thick pieces of the principal value branch of $\sec^{-1}$.",
    spec="White background, 16:9, two panels. Left panel headed 'y = sec x': axes labelled 'x' and 'y' with origin 'O', x from −π to 2π with ticks '−π', '−π/2', 'π/2', 'π', '3π/2', '2π', y from −4 to 4 with ticks '1' and '−1'. Dashed grey (#6B7280) vertical asymptotes at x = −π/2, π/2 and 3π/2. Draw y = 1/cos x in blue (#0072B2) across the whole window. Right panel headed 'y = sec⁻¹ x': axes with x from −4 to 4, ticks '1' and '−1', y from −π to 2π with the same tick labels. Dashed grey horizontal asymptotes at y = −π/2, π/2 and 3π/2. Draw x = 1/cos y for y from −π to 2π as thin blue curves. Over y from 0 to π/2 and from π/2 to π redraw it as thick green (#009E73) curves tagged once 'principal value branch', with solid dots at (1, 0) and (−1, π) tagged '(1, 0)' and '(−1, π)'.",
    labels=["x", "y", "O", "y = sec x", "y = sec⁻¹ x", "−π", "−π/2", "π/2", "π", "3π/2", "2π", "1", "−1",
            "principal value branch", "(1, 0)", "(−1, π)"],
    context=r"$y = \sec^{-1}x$ on the principal value branch: $x \ge 1$ gives $y \in [0, \frac{\pi}{2})$ and $x \le -1$ gives $y \in (\frac{\pi}{2}, \pi]$.",
    alt="The secant graph beside its inverse, whose principal value branch lies between height zero and height pi with a gap at pi by two.",
    checks=["No curve enters the vertical strip −1 < x < 1 in the right panel",
            "The right thick piece rises from (1, 0) towards y = π/2 from below",
            "The left thick piece rises from just above y = π/2 to (−1, π)"],
)

I204 = concept_image(
    title="Tangent and its inverse side by side",
    description=r"Left: the graph of $y = \tan x$ from $-\pi$ to $2\pi$ with vertical asymptotes. Right: the interchanged graph with horizontal asymptotes and the thick principal value branch of $\tan^{-1}$ through the origin.",
    spec="White background, 16:9, two panels. Left panel headed 'y = tan x': axes labelled 'x' and 'y' with origin 'O', x from −π to 2π with ticks '−π', '−π/2', 'π/2', 'π', '3π/2', '2π', y from −4 to 4 with ticks '1' and '−1'. Dashed grey (#6B7280) vertical asymptotes at x = −π/2, π/2 and 3π/2. Draw y = tan x in blue (#0072B2). Right panel headed 'y = tan⁻¹ x': axes with x from −5 to 5, ticks '1' and '−1', y from −π to 2π with the same tick labels. Dashed grey horizontal asymptotes at y = −π/2, π/2 and 3π/2. Draw x = tan y for y from −π to 2π as thin blue curves. Over y between −π/2 and π/2 draw a thick green (#009E73) curve through the origin tagged 'principal value branch'.",
    labels=["x", "y", "O", "y = tan x", "y = tan⁻¹ x", "−π", "−π/2", "π/2", "π", "3π/2", "2π", "1", "−1",
            "principal value branch"],
    context=r"$\tan^{-1} : \mathbf{R} \to (-\frac{\pi}{2}, \frac{\pi}{2})$; the lines $y = \pm\frac{\pi}{2}$ are approached and never reached.",
    alt="The tangent graph beside its inverse, which rises between two horizontal dashed lines.",
    checks=["The thick branch passes through the origin and rises",
            "The thick branch never touches y = π/2 or y = −π/2", "No end dots are drawn on the thick branch"],
)

I205 = concept_image(
    title="Cotangent and its inverse side by side",
    description=r"Left: the graph of $y = \cot x$ from $-\pi$ to $2\pi$ with vertical asymptotes at multiples of $\pi$. Right: the interchanged graph with the thick principal value branch of $\cot^{-1}$ falling between height $\pi$ and height $0$.",
    spec="White background, 16:9, two panels. Left panel headed 'y = cot x': axes labelled 'x' and 'y' with origin 'O', x from −π to 2π with ticks '−π', '−π/2', 'π/2', 'π', '3π/2', '2π', y from −4 to 4 with ticks '1' and '−1'. Dashed grey (#6B7280) vertical asymptotes at x = −π, 0, π and 2π. Draw y = cos x / sin x in blue (#0072B2). Right panel headed 'y = cot⁻¹ x': axes with x from −5 to 5, ticks '1' and '−1', y from −π to 2π with the same tick labels. Dashed grey horizontal asymptotes at y = −π, 0, π and 2π. Draw the interchanged curves thin blue. Over y between 0 and π draw a thick green (#009E73) curve tagged 'principal value branch' with a solid dot at (0, π/2) tagged '(0, π/2)'.",
    labels=["x", "y", "O", "y = cot x", "y = cot⁻¹ x", "−π", "−π/2", "π/2", "π", "3π/2", "2π", "1", "−1",
            "principal value branch", "(0, π/2)"],
    context=r"$\cot^{-1} : \mathbf{R} \to (0, \pi)$, decreasing, with $\cot^{-1}0 = \frac{\pi}{2}$.",
    alt="The cotangent graph beside its inverse, which falls from near height pi to near height zero.",
    checks=["The thick branch lies strictly between y = 0 and y = π", "It falls from left to right",
            "It crosses the y axis at height π/2"],
)

I206 = concept_image(
    title="Six principal ranges on one angle line",
    description=r"Six horizontal bars on a common angle scale from $-\frac{\pi}{2}$ to $\pi$, showing the principal range of each inverse trigonometric function with its excluded points, and the allowed inputs of each.",
    spec="White background, 16:9. A horizontal angle axis at the bottom with ticks '−π/2', '0', 'π/2', 'π', and thin dashed grey (#6B7280) vertical guides at each. Six bars stacked above it, each with its name and inputs written at the left. Filled dot means included, hollow dot means excluded. Bar 'sin⁻¹: inputs −1 to 1': from −π/2 to π/2, filled ends. Bar 'cosec⁻¹: inputs of size 1 or more': from −π/2 to π/2, filled ends, hollow dot at 0. Bar 'tan⁻¹: all real inputs': from −π/2 to π/2, hollow ends. Bar 'cos⁻¹: inputs −1 to 1': from 0 to π, filled ends. Bar 'sec⁻¹: inputs of size 1 or more': from 0 to π, filled ends, hollow dot at π/2. Bar 'cot⁻¹: all real inputs': from 0 to π, hollow ends. The first three bars blue (#0072B2), the last three orange (#E69F00).",
    labels=["−π/2", "0", "π/2", "π", "sin⁻¹: inputs −1 to 1", "cosec⁻¹: inputs of size 1 or more",
            "tan⁻¹: all real inputs", "cos⁻¹: inputs −1 to 1", "sec⁻¹: inputs of size 1 or more",
            "cot⁻¹: all real inputs"],
    context=r"Principal ranges: $[-\frac{\pi}{2}, \frac{\pi}{2}]$, $[-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$, $(-\frac{\pi}{2}, \frac{\pi}{2})$, $[0, \pi]$, $[0, \pi] - \{\frac{\pi}{2}\}$, $(0, \pi)$.",
    alt="Six bars showing the principal ranges of the six inverse trigonometric functions with included and excluded points.",
    checks=["Only cosec⁻¹ has a hollow dot at 0 inside its bar", "Only sec⁻¹ has a hollow dot at π/2 inside its bar",
            "The tan⁻¹ and cot⁻¹ bars have hollow dots at both ends"],
)

I207 = concept_image(
    title="A sum of principal values can leave the ranges",
    description=r"Two angle arrows placed end to end on a number line, $\sin^{-1}\frac{\sqrt{3}}{2} = \frac{\pi}{3}$ followed by $\cos^{-1}\left(-\frac{\sqrt{3}}{2}\right) = \frac{5\pi}{6}$, ending at $\frac{7\pi}{6}$, past $\pi$.",
    spec="White background, 16:9. A horizontal angle axis from 0 to 3π/2 with ticks '0', 'π/2', 'π', '3π/2'. Above it a thick blue (#0072B2) arrow from 0 to π/3 tagged 'sin⁻¹(√3/2) = π/3', followed head to tail by a thick orange (#E69F00) arrow from π/3 to 7π/6 tagged 'cos⁻¹(−√3/2) = 5π/6'. A green (#009E73) dot on the axis at 7π/6 tagged 'sum = 7π/6'. A thin dashed grey (#6B7280) vertical line at π, with the short note 'past π' to its right.",
    labels=["0", "π/2", "π", "3π/2", "sin⁻¹(√3/2) = π/3", "cos⁻¹(−√3/2) = 5π/6", "sum = 7π/6", "past π"],
    context=r"$\frac{\pi}{3} + \frac{5\pi}{6} = \frac{7\pi}{6}$, which exceeds $\pi$, the largest number in any principal range.",
    alt="Two angle arrows joined end to end whose total passes pi.",
    checks=["The second arrow is two and a half times as long as the first", "The sum point lies beyond π and before 3π/2"],
)

I208 = concept_image(
    title="Check the inputs, then check the ranges",
    description=r"Left: a number line on which the inputs strictly between $-1$ and $1$ are excluded for $\sec^{-1}$ and $\operatorname{cosec}^{-1}$. Right: the different principal ranges of $\tan^{-1}$ and $\cot^{-1}$.",
    spec="White background, 16:9, two panels. Left panel headed 'inputs of sec⁻¹ and cosec⁻¹': a horizontal number line from −3 to 3 with ticks '−1', '0', '1'. Thick green (#009E73) from −3 to −1 and from 1 to 3 with solid dots at −1 and 1. The part strictly between −1 and 1 drawn dashed red orange (#D55E00) with the note 'not allowed'. Right panel headed 'principal ranges': a vertical angle line from −π/2 to π with ticks '−π/2', '0', 'π/2', 'π'. Beside it a blue (#0072B2) bar from −π/2 to π/2 with hollow ends tagged 'tan⁻¹' and an orange (#E69F00) bar from 0 to π with hollow ends tagged 'cot⁻¹'.",
    labels=["inputs of sec⁻¹ and cosec⁻¹", "−1", "0", "1", "not allowed", "principal ranges", "−π/2", "π/2", "π",
            "tan⁻¹", "cot⁻¹"],
    context=r"$\sec^{-1}$ and $\operatorname{cosec}^{-1}$ have domain $\mathbf{R} - (-1, 1)$; $\tan^{-1}$ has range $(-\frac{\pi}{2}, \frac{\pi}{2})$ and $\cot^{-1}$ has range $(0, \pi)$.",
    alt="A number line with the middle interval excluded, beside two bars comparing the ranges of inverse tangent and inverse cotangent.",
    checks=["The points −1 and 1 are included", "All four ends of the two range bars are hollow"],
)

# ------------------------------------------------------------------ card videos
V201 = video(
    vid="C2-V201", title="The Gap in Reciprocal Functions", concept="Domains and ranges of cosecant and secant",
    pages="21 to 22",
    objective="Explain why cosecant and secant never take values strictly between minus one and one.",
    category=VISUAL,
    scenes=[
        ("0:00-0:45", "Cosecant is one over sine, so whatever we know about sine tells us about cosecant. Take sine values one, nought point six two five and nought point four.",
         r"Table: $\sin x = 1, 0.625, 0.4$ with $\operatorname{cosec} x = 1, 1.6, 2.5$ appearing one by one."),
        ("0:45-1:25", "Now push sine towards zero. Pause: what is cosecant when sine is nought point one, and when it is minus nought point two five?",
         r"Two new rows $\sin x = 0.1$ and $\sin x = -0.25$ with blank cells."),
        ("1:25-2:10", "Ten and minus four. The smaller the size of sine, the larger the size of cosecant, and where sine is zero there is no value at all. So cosecant is missing at every multiple of pi.",
         r"$10$ and $-4$ filled in; asymptotes at $x = n\pi$."),
        ("2:10-2:40", "Here is a question about the output. Can cosecant ever equal nought point five? Pause and decide.",
         r"$\operatorname{cosec} x = 0.5$ with a question mark."),
        ("2:40-3:00", "No, since that needs sine equal to two. Sine never exceeds one in size, so its reciprocal is never smaller than one in size. Secant, one over cosine, obeys the same rule.",
         r"Range $\mathbf{R} - (-1, 1)$ for $\operatorname{cosec}$ and $\sec$."),
    ],
    equations=[r"$\operatorname{cosec} x = \frac{1}{\sin x}$, $\sec x = \frac{1}{\cos x}$", r"Range $\mathbf{R} - (-1, 1)$"],
    examples=NONE,
    pauses=[
        ("1:20", r"Find $\operatorname{cosec} x$ when $\sin x = 0.1$ and when $\sin x = -0.25$.", r"$10$ and $-4$"),
        ("2:35", r"Is there a real $x$ with $\operatorname{cosec} x = 0.5$?", r"No, it would need $\sin x = 2$."),
    ],
    takeaway="The reciprocals of sine and cosine leave out every value strictly between minus one and one.",
    minutes=3,
    post_check=[
        (r"If $\cos x = 0.2$, find $\sec x$.", r"$5$"),
        (r"If $\operatorname{cosec} x = -8$, find $\sin x$.", r"$-\frac{1}{8}$"),
    ],
    summary="Turns a table of sine values into cosecant values and shows why the reciprocals of sine and cosine never lie strictly between minus one and one.",
)

V202 = video(
    vid="C2-V202", title="Inverse Cosecant and Its Graph", concept="Branches, principal value branch and graph of inverse cosecant",
    pages="21 to 22",
    objective="Build the principal value branch of inverse cosecant and use it to find a value.",
    category=VISUAL,
    scenes=[
        ("0:00-0:50", "Cosecant takes every value of size one or more. To invert it, keep a window on which each of those values occurs once. The window from minus pi by two to pi by two will do, but one point must be thrown out. Pause: which one?",
         r"$y = \operatorname{cosec} x$ over $[-\frac{\pi}{2}, \frac{\pi}{2}]$."),
        ("0:50-1:30", "Zero, since sine vanishes there. Other windows work too, each with its own missing point. Each gives a branch of cosecant inverse, and the one just built is the principal value branch.",
         r"$[-\frac{3\pi}{2}, -\frac{\pi}{2}] - \{-\pi\}$, $[-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$, $[\frac{\pi}{2}, \frac{3\pi}{2}] - \{\pi\}$."),
        ("1:30-2:30", "Interchange the coordinates. Vertical asymptotes lie down into horizontal ones. The principal branch comes in two pieces, one for x at least one and one for x at most minus one.",
         "The cosecant graph folding across the line y = x."),
        ("2:30-3:10", "Read a value: cosecant inverse of two over root three. Turn it into a statement about sine, then pause and find the angle.",
         r"$\operatorname{cosec}^{-1}\left(\frac{2}{\sqrt{3}}\right) = y$"),
        ("3:10-4:00", "Sine of the angle is root three by two, so the angle is pi by three. And nothing at all happens for inputs between minus one and one: they are not in the domain.",
         r"$\sin y = \frac{\sqrt{3}}{2}$, $y = \frac{\pi}{3}$; the strip $-1 < x < 1$ stays empty."),
    ],
    equations=[r"$\operatorname{cosec}^{-1} : \mathbf{R} - (-1, 1) \to [-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$"],
    examples=NONE,
    pauses=[
        ("0:45", r"Which point must be removed from $[-\frac{\pi}{2}, \frac{\pi}{2}]$?", r"$0$, where cosecant is not defined."),
        ("3:05", r"Which angle in the principal range has cosecant $\frac{2}{\sqrt{3}}$?", r"$\frac{\pi}{3}$"),
    ],
    takeaway="Inverse cosecant accepts inputs of size one or more and returns an angle from minus pi by two to pi by two, never zero.",
    minutes=4,
    post_check=[
        (r"On the branch with range $[\frac{\pi}{2}, \frac{3\pi}{2}] - \{\pi\}$, find $\operatorname{cosec}^{-1}(-1)$.", r"$\frac{3\pi}{2}$"),
        (r"Is $\operatorname{cosec}^{-1}(-0.7)$ defined? Answer yes or no.", "No."),
    ],
    summary="Restricts cosecant to obtain its branches, draws the principal value branch of inverse cosecant and reads one value from it.",
)

V203 = video(
    vid="C2-V203", title="Inverse Secant and Its Graph", concept="Branches, principal value branch and graph of inverse secant",
    pages="22 to 23",
    objective="Build the principal value branch of inverse secant and find the angle for a negative input.",
    category=VISUAL,
    scenes=[
        ("0:00-0:50", "Secant is one over cosine. Cosine was inverted from zero to pi, so start there. One point must go. Pause: which one?",
         r"$y = \sec x$ over $[0, \pi]$."),
        ("0:50-1:40", "Pi by two, where cosine is zero. On what remains, secant takes every value of size one or more exactly once. Other windows do the same and give other branches.",
         r"$[-\pi, 0] - \{-\frac{\pi}{2}\}$, $[0, \pi] - \{\frac{\pi}{2}\}$, $[\pi, 2\pi] - \{\frac{3\pi}{2}\}$."),
        ("1:40-2:30", "Swap coordinates. For x at least one the branch starts at one, zero and climbs towards pi by two. Now the other side. Pause and find the angle for the input minus one.",
         "The right hand piece drawn; the input at minus one marked with a question mark."),
        ("2:30-3:15", "Cosine of the angle is minus one, so the angle is pi. The left piece ends at minus one, pi, and far to the left it sinks towards pi by two from above. A negative input gives an angle beyond pi by two.",
         r"$\sec^{-1}(-1) = \pi$; the left piece drawn."),
        ("3:15-3:45", "One last check on the domain. Can secant inverse accept one half? Pause.",
         r"$\sec^{-1}\frac{1}{2} = \ ?$"),
        ("3:45-4:00", "It cannot. It would need cosine equal to two.",
         r"$\cos y = 2$ crossed out."),
    ],
    equations=[r"$\sec^{-1} : \mathbf{R} - (-1, 1) \to [0, \pi] - \{\frac{\pi}{2}\}$"],
    examples=NONE,
    pauses=[
        ("0:45", r"Which point must be removed from $[0, \pi]$?", r"$\frac{\pi}{2}$, where secant is not defined."),
        ("2:25", r"What is the principal value of $\sec^{-1}(-1)$?", r"$\pi$"),
        ("3:40", r"Is $\sec^{-1}\frac{1}{2}$ defined?", r"No, it would need $\cos y = 2$."),
    ],
    takeaway="Inverse secant accepts inputs of size one or more and returns an angle from zero to pi, never pi by two.",
    minutes=4,
    post_check=[
        (r"On the branch with range $[\pi, 2\pi] - \{\frac{3\pi}{2}\}$, find $\sec^{-1}1$.", r"$2\pi$"),
        (r"On the branch with range $[-\pi, 0] - \{-\frac{\pi}{2}\}$, find $\sec^{-1}(-1)$.", r"$-\pi$"),
    ],
    summary="Restricts secant to obtain its branches, draws the principal value branch of inverse secant and tests its domain.",
)

V204 = video(
    vid="C2-V204", title="Inverse Tangent and Its Graph", concept="Definition, principal value branch and graph of inverse tangent",
    pages="23 to 24",
    objective="Explain why the principal range of inverse tangent is an open interval and draw its graph.",
    category=VISUAL,
    scenes=[
        ("0:00-0:50", "Between minus pi by two and pi by two, tangent climbs without a break. At one radian it is about one point five six, at one point five radians already about fourteen.",
         r"$y = \tan x$ with $(1, 1.56)$ and $(1.5, 14.1)$ marked."),
        ("0:50-1:30", "It has no largest value, and by the same climb in reverse no smallest one. Pause: may the end angles pi by two and minus pi by two join the window?",
         r"Window with question marks at $\pm\frac{\pi}{2}$."),
        ("1:30-2:20", "No, tangent is not defined there. So the window is open. On it tangent is bijective onto all real numbers, and so it is on the neighbouring windows. So tan inverse accepts every real input.",
         r"$\tan : (-\frac{\pi}{2}, \frac{\pi}{2}) \to \mathbf{R}$ and its neighbours."),
        ("2:20-3:10", "Swap coordinates. The vertical asymptotes lie down into horizontal ones. Pause: to which angle does the principal branch send the input zero?",
         "The graph folding across the line y = x, the crossing of the y axis hidden."),
        ("3:10-4:00", "Zero goes to zero. The curve rises, flattening towards pi by two and minus pi by two without reaching either. For an input as large as a thousand the angle is only just short of pi by two.",
         r"Thick branch through $(0, 0)$ with dashed lines $y = \pm\frac{\pi}{2}$."),
    ],
    equations=[r"$\tan^{-1} : \mathbf{R} \to (-\frac{\pi}{2}, \frac{\pi}{2})$"],
    examples=NONE,
    pauses=[
        ("1:25", r"May $\frac{\pi}{2}$ and $-\frac{\pi}{2}$ belong to the window?", "No, tangent is not defined at them."),
        ("3:05", r"What is the principal value of $\tan^{-1}0$?", r"$0$"),
    ],
    takeaway="Inverse tangent accepts every real number and returns an angle strictly between minus pi by two and pi by two.",
    minutes=4,
    post_check=[
        (r"On the branch with range $\left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$, find $\tan^{-1}0$.", r"$\pi$"),
        (r"How many points does the principal value branch of $y = \tan^{-1}x$ share with the line $y = 2$?", r"$0$, because $2 > \frac{\pi}{2}$."),
    ],
    summary="Shows tangent climbing through all real numbers on an open window and builds the graph of inverse tangent with its two horizontal asymptotes.",
)

V205 = video(
    vid="C2-V205", title="Inverse Cotangent and Its Graph", concept="Definition, principal value branch and graph of inverse cotangent",
    pages="24 to 25",
    objective="Draw the principal value branch of inverse cotangent and find the angle for a negative input.",
    category=VISUAL,
    scenes=[
        ("0:00-0:45", "Cotangent fails at multiples of pi. Between zero and pi it falls through every real number exactly once. So that open window can be used to invert it.",
         r"$y = \cot x$ on $(0, \pi)$."),
        ("0:45-1:30", "Swap coordinates. The branch lives between the lines y equals zero and y equals pi and falls from left to right. Pause: at what height does it cross the y axis?",
         "The inverse branch with its crossing point hidden."),
        ("1:30-2:10", "At pi by two, the angle with cotangent zero. Now try cotangent inverse of minus one. Pause, and watch the range.",
         r"$\cot^{-1}(-1) = \ ?$ with $(0, \pi)$."),
        ("2:10-2:50", "The acute angle with cotangent one is pi by four. Cotangent is negative in the second quadrant, so the angle is pi minus pi by four, that is three pi by four.",
         r"$\cot\left(\pi - \frac{\pi}{4}\right) = -1$, $\cot^{-1}(-1) = \frac{3\pi}{4}$."),
        ("2:50-3:30", "A negative angle could be an answer for tan inverse, but never for cot inverse. The two functions share their domain, all real numbers, and not their range.",
         r"Ranges $(-\frac{\pi}{2}, \frac{\pi}{2})$ and $(0, \pi)$ side by side."),
    ],
    equations=[r"$\cot^{-1} : \mathbf{R} \to (0, \pi)$", r"$\cot(\pi - t) = -\cot t$"],
    examples=NONE,
    pauses=[
        ("1:25", r"At what height does the principal branch of $y = \cot^{-1}x$ cross the $y$ axis?", r"$\frac{\pi}{2}$"),
        ("2:05", r"What is the principal value of $\cot^{-1}(-1)$?", r"$\frac{3\pi}{4}$"),
    ],
    takeaway="Inverse cotangent accepts every real number and returns an angle strictly between zero and pi.",
    minutes=3.5,
    post_check=[
        (r"How many points does the principal value branch of $y = \cot^{-1}x$ share with the line $y = 4$?", r"$0$, because $4 > \pi$."),
        (r"On the branch with range $(\pi, 2\pi)$, find $\cot^{-1}0$.", r"$\frac{3\pi}{2}$"),
    ],
    summary="Restricts cotangent to an open window, draws the falling graph of inverse cotangent and finds the angle for the input minus one.",
)

V206 = video(
    vid="C2-V206", title="Six Principal Branches on One Chart", concept="Domains and principal ranges of the six inverse functions",
    pages="25",
    objective="Sort the six inverse trigonometric functions by domain and principal range.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:45", "Six inverses, and they pair up by domain. Sine and cos inverse accept minus one to one. Cosecant and secant inverse accept sizes of one or more. Tan and cot inverse accept every real number.",
         "Three pairs of cards with their domains."),
        ("0:45-1:30", "Now the ranges. Three live around zero: those of sine, cosecant and tan inverse. Pause: which of the three leaves out zero, and which leaves out both ends?",
         r"Three bars from $-\frac{\pi}{2}$ to $\frac{\pi}{2}$ without their dots."),
        ("1:30-2:15", "Cosecant inverse leaves out zero, and tan inverse leaves out both ends. The other three live from zero to pi: cos inverse keeps everything, secant inverse drops pi by two, cot inverse drops both ends.",
         "Hollow dots appear; three more bars are added."),
        ("2:15-2:35", "Use the chart on a negative input. Pause: for the input minus three, between which two angles does secant inverse land?",
         r"$\sec^{-1}(-3)$ above the secant bar."),
        ("2:35-3:00", "Between pi by two and pi, because within its range secant is negative only there.",
         r"$\sec^{-1}(-3) \in (\frac{\pi}{2}, \pi)$"),
    ],
    equations=[r"Table of domains and principal ranges of the six inverse functions"],
    examples=NONE,
    pauses=[
        ("1:25", r"Of $\sin^{-1}$, $\operatorname{cosec}^{-1}$ and $\tan^{-1}$, which range leaves out $0$ and which leaves out both ends?",
         r"$\operatorname{cosec}^{-1}$ leaves out $0$; $\tan^{-1}$ leaves out $\pm\frac{\pi}{2}$."),
        ("2:30", r"Between which two angles does $\sec^{-1}(-3)$ lie?", r"Between $\frac{\pi}{2}$ and $\pi$."),
    ],
    takeaway="Pair the functions by domain, then remember which half circle each range uses and which points it drops.",
    minutes=3,
    post_check=[
        (r"Name all inverse trigonometric functions whose principal range contains $\frac{2\pi}{3}$.", r"$\cos^{-1}$, $\sec^{-1}$ and $\cot^{-1}$"),
        (r"Name all inverse trigonometric functions whose principal range contains $-\frac{\pi}{2}$.", r"$\sin^{-1}$ and $\operatorname{cosec}^{-1}$"),
    ],
    summary="Organises the six inverse trigonometric functions into pairs by domain and into two families of principal ranges.",
)

V207 = video(
    vid="C2-V207", title="Adding Principal Values", concept="Evaluating an expression with several inverse trigonometric terms",
    pages="25, 27",
    objective="Evaluate a combination of three principal values, each in its own range.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:30", "Evaluate cos inverse of minus one, plus tan inverse of one over root three, minus cosecant inverse of one. Three terms, three ranges.",
         r"$\cos^{-1}(-1) + \tan^{-1}\frac{1}{\sqrt{3}} - \operatorname{cosec}^{-1}1$"),
        ("0:30-1:10", "Take the first term alone, with its range from zero to pi. Pause and find it.",
         r"$\cos y = -1$, $y \in [0, \pi]$"),
        ("1:10-1:55", "It is pi. The second term lives between minus pi by two and pi by two, ends excluded. Pause and find it.",
         r"$\cos^{-1}(-1) = \pi$; $\tan z = \frac{1}{\sqrt{3}}$"),
        ("1:55-2:35", "It is pi by six. The third lives from minus pi by two to pi by two without zero, and cosecant one means sine one, so it is pi by two.",
         r"$\tan^{-1}\frac{1}{\sqrt{3}} = \frac{\pi}{6}$; $\operatorname{cosec}^{-1}1 = \frac{\pi}{2}$"),
        ("2:35-3:00", "Only arithmetic is left. Pause and combine the three angles.",
         r"$\pi + \frac{\pi}{6} - \frac{\pi}{2}$"),
        ("3:00-3:30", "The value is two pi by three. A total of principal values is just a number: it need not lie in the range of any particular term.",
         r"$\pi + \frac{\pi}{6} - \frac{\pi}{2} = \frac{2\pi}{3}$"),
    ],
    equations=[r"$\cos^{-1}(-1) + \tan^{-1}\frac{1}{\sqrt{3}} - \operatorname{cosec}^{-1}1$"],
    examples=NONE,
    pauses=[
        ("1:05", r"What is the principal value of $\cos^{-1}(-1)$?", r"$\pi$"),
        ("1:50", r"What is the principal value of $\tan^{-1}\frac{1}{\sqrt{3}}$?", r"$\frac{\pi}{6}$"),
        ("2:55", r"What is $\pi + \frac{\pi}{6} - \frac{\pi}{2}$?", r"$\frac{2\pi}{3}$"),
    ],
    takeaway="Evaluate each inverse term in its own principal range, then do the arithmetic.",
    minutes=3.5,
    post_check=[
        (r"Find $\sin^{-1}1 + \sec^{-1}(-1)$.", r"$\frac{3\pi}{2}$"),
        (r"Find $\cot^{-1}0 - \sin^{-1}\left(-\frac{\sqrt{3}}{2}\right)$.", r"$\frac{5\pi}{6}$"),
    ],
    summary="Evaluates an expression with an inverse cosine, an inverse tangent and an inverse cosecant term by term.",
)

V208 = video(
    vid="C2-V208", title="Two Traps With Four More Inverses", concept="Recap of domains and ranges with two common errors",
    pages="21 to 25",
    objective="Expose the errors about the range of inverse cotangent and the domain of inverse secant and cosecant.",
    category=RECAP,
    scenes=[
        ("0:00-0:40", "Four more inverses: cosecant, secant, tan and cot. Two habits protect you. Check that the input is allowed, then check the range.",
         "The four graphs as small sketches."),
        ("0:40-1:20", "Trap one: cot inverse behaves just like tan inverse, so a negative input gives a negative angle. Pause and test this with cot inverse of minus one.",
         r"Claim: $\cot^{-1}(-1) < 0$."),
        ("1:20-2:00", "The principal value is three pi by four, since it must lie between zero and pi. Trap two: secant inverse and cosecant inverse accept every real number. Pause: is there an angle whose secant is one half?",
         r"$\cot^{-1}(-1) = \frac{3\pi}{4}$; then $\sec\theta = \frac{1}{2}$."),
        ("2:00-3:00", "There is none, because secant is never smaller than one in size. So that expression has no meaning. Test the input before you hunt for an angle.",
         r"$|\sec\theta| \ge 1$; $\sec^{-1}\frac{1}{2}$ is not defined."),
    ],
    equations=[r"$\cot^{-1}(-1) = \frac{3\pi}{4}$", r"$|\sec\theta| \ge 1$"],
    examples=NONE,
    pauses=[
        ("1:15", r"What is the principal value of $\cot^{-1}(-1)$?", r"$\frac{3\pi}{4}$"),
        ("1:55", r"Is there an angle $\theta$ with $\sec\theta = \frac{1}{2}$?", r"No, since $|\sec\theta| \ge 1$."),
    ],
    takeaway="Inverse cotangent never gives a negative angle, and inverse secant and cosecant reject inputs of size less than one.",
    minutes=3,
    post_check=[
        (r"Find $\cot^{-1}0 + \tan^{-1}0$.", r"$\frac{\pi}{2}$"),
        (r"True or false: on the principal value branch, $\tan^{-1}x = \frac{3\pi}{4}$ for some real $x$.", "False."),
    ],
    summary="Disproves two common errors, about the range of inverse cotangent and about the domain of inverse secant.",
)

# ------------------------------------------------------------------ question videos
Q251 = video(
    vid="C2-V251", title="Solved: Principal Value of an Inverse Cosecant",
    concept="Principal value of inverse cosecant at a positive input", pages="26",
    objective="Find the principal value of an inverse cosecant by turning it into a sine equation.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the principal value of cosecant inverse of two. Pause and try it.",
         r"$\operatorname{cosec}^{-1}(2)$"),
        ("0:30-1:10", "Call it y, so cosecant y is two. Rewrite this using sine, and keep y in the principal range of cosecant inverse.",
         r"$\operatorname{cosec} y = 2$, $\sin y = \frac{1}{2}$, $y \in [-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$"),
        ("1:10-1:45", "On the right half of the circle, which angle has this sine? Pause.",
         r"Right half circle with the line at height $\frac{1}{2}$, angle not labelled."),
        ("1:45-2:30", "It is pi by six. It is in the range, so the principal value is pi by six.",
         r"$\operatorname{cosec}\frac{\pi}{6} = 2$; principal value $\frac{\pi}{6}$."),
    ],
    equations=[r"$\operatorname{cosec} y = 2 \Rightarrow \sin y = \frac{1}{2}$"],
    examples=["Exercise 2.1 Q3"],
    pauses=[
        ("0:25", r"Try the question. If $\operatorname{cosec} y = 2$, what is $\sin y$?", r"$\frac{1}{2}$"),
        ("1:40", r"Which angle in $[-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$ has sine $\frac{1}{2}$?", r"$\frac{\pi}{6}$"),
    ],
    takeaway="Turn a cosecant equation into a sine equation and keep to the principal range of cosecant inverse.",
    minutes=2.5,
    post_check=[
        (r"On the principal value branch, $\operatorname{cosec}^{-1}x = \frac{\pi}{2}$. Find $x$.", r"$1$"),
        (r"Which of $\frac{\pi}{2}$, $0$ and $-\frac{\pi}{6}$ cannot be a principal value of $\operatorname{cosec}^{-1}$?", r"$0$"),
    ],
    summary="Finds the principal value of inverse cosecant of two through the matching sine equation.",
)

Q252 = video(
    vid="C2-V252", title="Solved: Principal Value of an Inverse Secant",
    concept="Principal value of inverse secant at a positive input", pages="27",
    objective="Find the principal value of an inverse secant by turning it into a cosine equation.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the principal value of secant inverse of two over root three. Pause and try it.",
         r"$\sec^{-1}\left(\frac{2}{\sqrt{3}}\right)$"),
        ("0:30-1:10", "Let it be y. Then secant y is two over root three, which says something about cosine. The range runs from zero to pi, with pi by two removed.",
         r"$\sec y = \frac{2}{\sqrt{3}}$, $\cos y = \frac{\sqrt{3}}{2}$"),
        ("1:10-1:45", "Cosine is positive, so look in the first quadrant. Pause and name the angle.",
         r"Upper half circle with the line $x = \frac{\sqrt{3}}{2}$, angle not labelled."),
        ("1:45-2:30", "It is pi by six. It lies in the range, so it is the principal value.",
         r"$\sec\frac{\pi}{6} = \frac{2}{\sqrt{3}}$; principal value $\frac{\pi}{6}$."),
    ],
    equations=[r"$\sec y = \frac{2}{\sqrt{3}} \Rightarrow \cos y = \frac{\sqrt{3}}{2}$"],
    examples=["Exercise 2.1 Q7"],
    pauses=[
        ("0:25", r"Try the question. If $\sec y = \frac{2}{\sqrt{3}}$, what is $\cos y$?", r"$\frac{\sqrt{3}}{2}$"),
        ("1:40", r"Which angle in $[0, \pi] - \{\frac{\pi}{2}\}$ has cosine $\frac{\sqrt{3}}{2}$?", r"$\frac{\pi}{6}$"),
    ],
    takeaway="Turn a secant equation into a cosine equation and search from zero to pi.",
    minutes=2.5,
    post_check=[
        (r"Find the principal value of $\sec^{-1}2$.", r"$\frac{\pi}{3}$"),
        (r"On the principal value branch, $\sec^{-1}x = \frac{3\pi}{4}$. Find $x$.", r"$-\sqrt{2}$"),
    ],
    summary="Finds the principal value of inverse secant of two over root three through the matching cosine equation.",
)

Q253 = video(
    vid="C2-V253", title="Solved: Inverse Cosecant of a Negative Surd",
    concept="Principal value of inverse cosecant at a negative input", pages="27",
    objective="Find the principal value of an inverse cosecant whose input is negative.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the principal value of cosecant inverse of minus root two. Pause and try it.",
         r"$\operatorname{cosec}^{-1}(-\sqrt{2})$"),
        ("0:30-1:05", "Let it be y. Cosecant y is minus root two, so sine y is minus one over root two.",
         r"$\operatorname{cosec} y = -\sqrt{2}$, $\sin y = -\frac{1}{\sqrt{2}}$"),
        ("1:05-1:40", "y lies from minus pi by two to pi by two, without zero. Pause: is y positive or negative?",
         r"$y \in [-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$"),
        ("1:40-2:20", "Negative, since its sine is negative. The acute angle with sine one over root two is pi by four. Pause and write y.",
         r"$\sin\frac{\pi}{4} = \frac{1}{\sqrt{2}}$"),
        ("2:20-3:00", "y is minus pi by four, inside the range. Five pi by four has the same cosecant but lies outside.",
         r"$\operatorname{cosec}\left(-\frac{\pi}{4}\right) = -\sqrt{2}$; principal value $-\frac{\pi}{4}$."),
    ],
    equations=[r"$\operatorname{cosec}(-t) = -\operatorname{cosec} t$", r"$\sin y = -\frac{1}{\sqrt{2}}$"],
    examples=["Exercise 2.1 Q10"],
    pauses=[
        ("0:25", r"Try the question. If $\operatorname{cosec} y = -\sqrt{2}$, what is $\sin y$?", r"$-\frac{1}{\sqrt{2}}$"),
        ("1:35", r"Within $[-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$, is $y$ positive or negative?", "Negative."),
        ("2:15", r"Which $y$ in the principal range has $\sin y = -\frac{1}{\sqrt{2}}$?", r"$-\frac{\pi}{4}$"),
    ],
    takeaway="A negative input to inverse cosecant gives a negative angle.",
    minutes=3,
    post_check=[
        (r"On the principal value branch, $\operatorname{cosec}^{-1}x = -\frac{\pi}{6}$. Find $x$.", r"$-2$"),
        (r"Which of $\frac{7\pi}{6}$ and $-\frac{\pi}{3}$ can be a principal value of $\operatorname{cosec}^{-1}$?", r"$-\frac{\pi}{3}$"),
    ],
    summary="Finds the principal value of inverse cosecant of minus root two by deciding the sign of the angle first.",
)

Q254 = video(
    vid="C2-V254", title="Solved: Inverse Cotangent of a Negative Surd",
    concept="Principal value of inverse cotangent at a negative input", pages="26",
    objective="Find an obtuse principal value of inverse cotangent using the related angle result for pi minus an angle.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the principal value of cot inverse of minus one over root three. Pause and try it.",
         r"$\cot^{-1}\left(\frac{-1}{\sqrt{3}}\right)$"),
        ("0:30-1:05", "Let y be the value, so cot y is minus one over root three, with y strictly between zero and pi. First ignore the sign. Pause: which acute angle has cotangent one over root three?",
         r"$\cot y = \frac{-1}{\sqrt{3}}$, $y \in (0, \pi)$"),
        ("1:05-1:55", "It is pi by three, so cot y is minus cot of pi by three. Remember that cot of pi minus t is minus cot t. Pause and find y.",
         r"$\cot y = -\cot\frac{\pi}{3}$; $\cot(\pi - t) = -\cot t$"),
        ("1:55-2:30", "y is pi minus pi by three, two pi by three. Check: it lies between zero and pi, and its cotangent is minus one over root three.",
         r"$\cot\left(\pi - \frac{\pi}{3}\right) = \cot\frac{2\pi}{3} = \frac{-1}{\sqrt{3}}$"),
        ("2:30-3:00", "So the principal value is two pi by three. Minus pi by three has the same cotangent, but it is outside the range.",
         r"Principal value $\frac{2\pi}{3}$; $-\frac{\pi}{3}$ crossed out."),
    ],
    equations=[r"$\cot(\pi - t) = -\cot t$", r"$\cot y = \frac{-1}{\sqrt{3}}$"],
    examples=["Example 2"],
    pauses=[
        ("0:25", r"Try the question. Which interval holds the principal value of $\cot^{-1}$?", r"$(0, \pi)$"),
        ("1:00", r"Which acute angle has cotangent $\frac{1}{\sqrt{3}}$?", r"$\frac{\pi}{3}$"),
        ("1:50", r"Using $\cot(\pi - t) = -\cot t$, which $y \in (0, \pi)$ has $\cot y = \frac{-1}{\sqrt{3}}$?", r"$\frac{2\pi}{3}$"),
    ],
    takeaway="A negative input to inverse cotangent gives an angle between pi by two and pi.",
    minutes=3,
    post_check=[
        (r"On the principal value branch, $\cot^{-1}x = \frac{\pi}{2}$. Find $x$.", r"$0$"),
        (r"Is $\frac{5\pi}{4}$ a possible principal value of $\cot^{-1}$? Answer yes or no.", "No."),
    ],
    summary="Finds the principal value of inverse cotangent of minus one over root three in the second quadrant.",
)

Q255 = video(
    vid="C2-V255", title="Solved: Inverse Tangent of a Negative Surd",
    concept="Principal value of inverse tangent at a negative input", pages="26",
    objective="Find the principal value of an inverse tangent whose input is negative.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the principal value of tan inverse of minus root three. Pause and try it.",
         r"$\tan^{-1}(-\sqrt{3})$"),
        ("0:30-1:10", "Name it y. Then tan y is minus root three, and y lies strictly between minus pi by two and pi by two.",
         r"$\tan y = -\sqrt{3}$, $y \in (-\frac{\pi}{2}, \frac{\pi}{2})$"),
        ("1:10-1:45", "The acute angle with tangent root three is pi by three. Tangent changes sign when the angle changes sign. Pause and write y.",
         r"$\tan\frac{\pi}{3} = \sqrt{3}$, $\tan(-t) = -\tan t$"),
        ("1:45-2:30", "y is minus pi by three. It is in the open interval, so it is the principal value. Two pi by three has the same tangent, but it is outside.",
         r"$\tan\left(-\frac{\pi}{3}\right) = -\sqrt{3}$; principal value $-\frac{\pi}{3}$."),
    ],
    equations=[r"$\tan(-t) = -\tan t$"],
    examples=["Exercise 2.1 Q4"],
    pauses=[
        ("0:25", r"Try the question. Which interval holds the principal value of $\tan^{-1}$?", r"$(-\frac{\pi}{2}, \frac{\pi}{2})$"),
        ("1:40", r"Which angle in $(-\frac{\pi}{2}, \frac{\pi}{2})$ has tangent $-\sqrt{3}$?", r"$-\frac{\pi}{3}$"),
    ],
    takeaway="A negative input to inverse tangent gives a negative angle.",
    minutes=2.5,
    post_check=[
        (r"Is the principal value of $\tan^{-1}(-100)$ positive or negative?", "Negative."),
        (r"True or false: $\frac{4\pi}{3}$ is the principal value of $\tan^{-1}x$ for some real $x$.", "False."),
    ],
    summary="Finds the principal value of inverse tangent of minus root three on the open principal interval.",
)

Q256 = video(
    vid="C2-V256", title="Solved: Inverse Tangent of Minus One",
    concept="Principal value of inverse tangent at the input minus one", pages="26",
    objective="Find the principal value of inverse tangent at minus one and reject an angle outside the range.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the principal value of tan inverse of minus one. Pause and try it.",
         r"$\tan^{-1}(-1)$"),
        ("0:30-1:10", "Call it y, so tan y is minus one. The principal range is the open interval around zero, so within it a negative tangent means a negative angle.",
         r"$\tan y = -1$, $y \in (-\frac{\pi}{2}, \frac{\pi}{2})$"),
        ("1:10-1:45", "Recall the acute angle whose tangent is one, and pause to write y.",
         "The line of slope minus one through the origin, angle not labelled."),
        ("1:45-2:30", "The acute angle is pi by four, so y is minus pi by four. Three pi by four also has tangent minus one, but it is not in the range.",
         r"$\tan\left(-\frac{\pi}{4}\right) = -1$; principal value $-\frac{\pi}{4}$."),
    ],
    equations=[r"$\tan y = -1$"],
    examples=["Exercise 2.1 Q6"],
    pauses=[
        ("0:25", r"Try the question. Is the answer a positive or a negative angle?", "Negative."),
        ("1:40", r"Which angle in $(-\frac{\pi}{2}, \frac{\pi}{2})$ has tangent $-1$?", r"$-\frac{\pi}{4}$"),
    ],
    takeaway="Choose the angle inside the principal interval, not just any angle with the right tangent.",
    minutes=2.5,
    post_check=[
        (r"On the principal value branch, $\tan^{-1}x = \frac{\pi}{6}$. Find $x$.", r"$\frac{1}{\sqrt{3}}$"),
        (r"On the branch with range $\left(-\frac{3\pi}{2}, -\frac{\pi}{2}\right)$, find $\tan^{-1}0$.", r"$-\pi$"),
    ],
    summary="Finds the principal value of inverse tangent of minus one and rejects a second quadrant angle.",
)

Q257 = video(
    vid="C2-V257", title="Solved: Principal Value of an Inverse Cotangent",
    concept="Principal value of inverse cotangent at a positive surd", pages="27",
    objective="Find the principal value of an inverse cotangent with a positive input.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the principal value of cot inverse of root three. Pause and try it.",
         r"$\cot^{-1}(\sqrt{3})$"),
        ("0:30-1:10", "Let it be y. Then cot y is root three, which means tan y is its reciprocal.",
         r"$\cot y = \sqrt{3}$, $\tan y = \frac{1}{\sqrt{3}}$"),
        ("1:10-1:45", "y lies strictly between zero and pi, and its cotangent is positive. Pause and name it.",
         r"$y \in (0, \pi)$"),
        ("1:45-2:30", "It is pi by six, since cot of pi by six is root three. That is the principal value.",
         r"$\cot\frac{\pi}{6} = \sqrt{3}$; principal value $\frac{\pi}{6}$."),
    ],
    equations=[r"$\cot y = \sqrt{3} \Rightarrow \tan y = \frac{1}{\sqrt{3}}$"],
    examples=["Exercise 2.1 Q8"],
    pauses=[
        ("0:25", r"Try the question. If $\cot y = \sqrt{3}$, what is $\tan y$?", r"$\frac{1}{\sqrt{3}}$"),
        ("1:40", r"Which angle in $(0, \pi)$ has cotangent $\sqrt{3}$?", r"$\frac{\pi}{6}$"),
    ],
    takeaway="Use tangent to recognise the angle, but take the range from inverse cotangent.",
    minutes=2.5,
    post_check=[
        (r"On the principal value branch, $\cot^{-1}x = \frac{\pi}{4}$. Find $x$.", r"$1$"),
        (r"On the branch with range $(-\pi, 0)$, find $\cot^{-1}1$.", r"$-\frac{3\pi}{4}$"),
    ],
    summary="Finds the principal value of inverse cotangent of root three on the interval from zero to pi.",
)

Q258 = video(
    vid="C2-V258", title="Solved: A Sum of Three Principal Values",
    concept="Evaluating a sum of inverse tangent, inverse cosine and inverse sine", pages="27",
    objective="Evaluate a sum of three inverse trigonometric terms, each in its own principal range.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Find the value of tan inverse of one, plus cos inverse of minus one half, plus sine inverse of minus one half. Pause and try it.",
         r"$\tan^{-1}(1) + \cos^{-1}\left(-\frac{1}{2}\right) + \sin^{-1}\left(-\frac{1}{2}\right)$"),
        ("0:30-1:10", "Three terms, three ranges. Start with tan inverse of one, between minus pi by two and pi by two. Pause.",
         r"$\tan x = 1$, $x \in (-\frac{\pi}{2}, \frac{\pi}{2})$"),
        ("1:10-2:00", "It is pi by four. Next, cos inverse of minus one half, between zero and pi. Pause.",
         r"$\tan^{-1}(1) = \frac{\pi}{4}$; $\cos y = -\frac{1}{2}$, $y \in [0, \pi]$"),
        ("2:00-2:45", "It is two pi by three. Last, sine inverse of minus one half, between minus pi by two and pi by two. Pause.",
         r"$\cos^{-1}\left(-\frac{1}{2}\right) = \frac{2\pi}{3}$; $\sin z = -\frac{1}{2}$, $z \in [-\frac{\pi}{2}, \frac{\pi}{2}]$"),
        ("2:45-3:25", "It is minus pi by six. Now write all three with denominator twelve, and pause to add.",
         r"$\sin^{-1}\left(-\frac{1}{2}\right) = -\frac{\pi}{6}$; $\frac{\pi}{4} + \frac{2\pi}{3} - \frac{\pi}{6}$"),
        ("3:25-4:00", "Three pi plus eight pi minus two pi, over twelve, is nine pi by twelve, that is three pi by four.",
         r"$\frac{3\pi + 8\pi - 2\pi}{12} = \frac{3\pi}{4}$"),
    ],
    equations=[r"$\tan^{-1}(1) + \cos^{-1}\left(-\frac{1}{2}\right) + \sin^{-1}\left(-\frac{1}{2}\right)$"],
    examples=["Exercise 2.1 Q11"],
    pauses=[
        ("0:25", "Try the question. Which three functions' principal ranges are needed?", r"Those of $\tan^{-1}$, $\cos^{-1}$ and $\sin^{-1}$: $(-\frac{\pi}{2}, \frac{\pi}{2})$, $[0, \pi]$ and $[-\frac{\pi}{2}, \frac{\pi}{2}]$."),
        ("1:05", r"What is the principal value of $\tan^{-1}(1)$?", r"$\frac{\pi}{4}$"),
        ("1:55", r"What is the principal value of $\cos^{-1}\left(-\frac{1}{2}\right)$?", r"$\frac{2\pi}{3}$"),
        ("2:40", r"What is the principal value of $\sin^{-1}\left(-\frac{1}{2}\right)$?", r"$-\frac{\pi}{6}$"),
        ("3:20", r"What is $\frac{\pi}{4} + \frac{2\pi}{3} - \frac{\pi}{6}$?", r"$\frac{3\pi}{4}$"),
    ],
    takeaway="Find each angle in its own range and only then add with a common denominator.",
    minutes=4,
    post_check=[
        (r"Find $\tan^{-1}0 + \cos^{-1}(-1) + \sin^{-1}(-1)$.", r"$\frac{\pi}{2}$"),
        (r"Find $\cos^{-1}\left(-\frac{\sqrt{3}}{2}\right) - \sin^{-1}\left(-\frac{\sqrt{3}}{2}\right)$.", r"$\frac{7\pi}{6}$"),
    ],
    summary="Evaluates a three term sum of inverse trigonometric values term by term and adds the angles.",
)

Q259 = video(
    vid="C2-V259", title="Solved: A Tangent Term Minus a Secant Term",
    concept="Evaluating a difference of inverse tangent and inverse secant", pages="27",
    objective="Evaluate a difference of two principal values and choose the correct option.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "Tan inverse of root three, minus secant inverse of minus two, equals which of these: A, pi; B, minus pi by three; C, pi by three; D, two pi by three. Pause and try.",
         r"$\tan^{-1}\sqrt{3} - \sec^{-1}(-2)$ with (A) $\pi$ (B) $-\frac{\pi}{3}$ (C) $\frac{\pi}{3}$ (D) $\frac{2\pi}{3}$"),
        ("0:35-1:15", "Take the first term, in the open interval from minus pi by two to pi by two. Pause.",
         r"$\tan x = \sqrt{3}$"),
        ("1:15-2:05", "It is pi by three. For the second, turn secant into cosine: cos z is minus one half, with z from zero to pi and not pi by two. Pause.",
         r"$\tan^{-1}\sqrt{3} = \frac{\pi}{3}$; $\sec z = -2$, $\cos z = -\frac{1}{2}$"),
        ("2:05-2:35", "z is two pi by three, an obtuse angle and not a negative one. Pause and subtract in the right order.",
         r"$\sec^{-1}(-2) = \frac{2\pi}{3}$"),
        ("2:35-3:00", "Pi by three minus two pi by three is minus pi by three, option B. Option A is what you get if the secant term is wrongly taken as a negative angle.",
         r"$\frac{\pi}{3} - \frac{2\pi}{3} = -\frac{\pi}{3}$; (B) boxed."),
    ],
    equations=[r"$\tan^{-1}\sqrt{3} - \sec^{-1}(-2)$"],
    examples=["Exercise 2.1 Q14"],
    pauses=[
        ("0:30", "Try the question. Which two principal ranges are needed?", r"$(-\frac{\pi}{2}, \frac{\pi}{2})$ for $\tan^{-1}$ and $[0, \pi] - \{\frac{\pi}{2}\}$ for $\sec^{-1}$."),
        ("1:10", r"What is the principal value of $\tan^{-1}\sqrt{3}$?", r"$\frac{\pi}{3}$"),
        ("2:00", r"What is the principal value of $\sec^{-1}(-2)$?", r"$\frac{2\pi}{3}$"),
        ("2:30", r"What is $\frac{\pi}{3} - \frac{2\pi}{3}$?", r"$-\frac{\pi}{3}$"),
    ],
    takeaway="A negative input to inverse secant gives an angle between pi by two and pi.",
    minutes=3,
    post_check=[
        (r"Find $\tan^{-1}\left(\frac{1}{\sqrt{3}}\right) - \sec^{-1}(-1)$.", r"$-\frac{5\pi}{6}$"),
        (r"Find $\operatorname{cosec}^{-1}\left(\frac{2}{\sqrt{3}}\right) - \cot^{-1}1$.", r"$\frac{\pi}{12}$"),
    ],
    summary="Evaluates an inverse tangent term and an inverse secant term of a negative number and picks the correct option.",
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
        checks=["Both radii end where the described line meets the unit circle",
                "The green radius ends on the highlighted arc and the dashed red orange radius does not"],
        must_not_show=["degree measures", "a written sentence of the answer"],
        reason="The position of the angle against the principal range is the point of the question.",
        reason_codes=["HIGHLIGHT_MEANING"], diagram_type="unit_circle",
    )


D_EG2 = unit_circle(
    "The cotangent angle inside its range", r"cotangent $-\frac{1}{\sqrt{3}}$", "y = −√3 x", "The straight line y = −√3 x through the origin",
    "The upper half of the circle, from the right point to the left point,", "with hollow dots at both ends",
    "2π/3", ("2π/3 (in the second quadrant)", r"\frac{2\pi}{3}"),
    "−π/3", ("−π/3 (in the fourth quadrant, measured clockwise)", r"-\frac{\pi}{3}"))

D_Q4 = unit_circle(
    "The tangent angle inside its range", r"tangent $-\sqrt{3}$", "y = −√3 x", "The straight line y = −√3 x through the origin",
    "The right half of the circle, from the bottom point to the top point,", "with hollow dots at both ends",
    "−π/3", ("−π/3 (in the fourth quadrant, measured clockwise)", r"-\frac{\pi}{3}"),
    "2π/3", ("2π/3 (in the second quadrant)", r"\frac{2\pi}{3}"))

D_Q6 = unit_circle(
    "Which angle with tangent minus one", r"tangent $-1$", "y = −x", "The straight line y = −x through the origin",
    "The right half of the circle, from the bottom point to the top point,", "with hollow dots at both ends",
    "−π/4", ("−π/4 (in the fourth quadrant, measured clockwise)", r"-\frac{\pi}{4}"),
    "3π/4", ("3π/4 (in the second quadrant)", r"\frac{3\pi}{4}"))

D_Q10 = unit_circle(
    "The cosecant angle inside its range", r"cosecant $-\sqrt{2}$", "y = −1/√2", "The horizontal line at height −1/√2",
    "The right half of the circle, from the bottom point to the top point,",
    "with solid dots at both ends and a hollow dot at the rightmost point",
    "−π/4", ("−π/4 (in the fourth quadrant, measured clockwise)", r"-\frac{\pi}{4}"),
    "5π/4", ("5π/4 (in the third quadrant)", r"\frac{5\pi}{4}"))

# ------------------------------------------------------------------ questions
PRINCIPAL = "Find the principal values of the following:\n"

QUESTIONS = [
    q(qid="eg2", kind="example", page=26, level="medium", video=Q254, s_diagram=D_EG2,
      question=r"Find the principal value of $\cot^{-1}\left(\frac{-1}{\sqrt{3}}\right)$.",
      steps=[r"Let $\cot^{-1}\left(\frac{-1}{\sqrt{3}}\right) = y$.",
             r"Then $\cot y = \frac{-1}{\sqrt{3}} = -\cot\left(\frac{\pi}{3}\right) = \cot\left(\pi - \frac{\pi}{3}\right) = \cot\left(\frac{2\pi}{3}\right)$.",
             r"The range of the principal value branch of $\cot^{-1}$ is $(0, \pi)$, and $\cot\left(\frac{2\pi}{3}\right) = \frac{-1}{\sqrt{3}}$. The angle $-\frac{\pi}{3}$ has the same cotangent but lies outside this interval.",
             r"Hence the principal value of $\cot^{-1}\left(\frac{-1}{\sqrt{3}}\right)$ is $\frac{2\pi}{3}$."],
      answer=r"$\frac{2\pi}{3}$",
      verify=["eq(pi/2 - atan(-1/sqrt(3)), 2*pi/3)", "eq(cot(2*pi/3), -1/sqrt(3))"]),

    q(qid="ex2.1.q3", kind="exercise", page=26, level="easy", assign="c", video=Q251,
      question=PRINCIPAL + r"$\operatorname{cosec}^{-1}(2)$",
      steps=[r"Let $\operatorname{cosec}^{-1}(2) = y$. Then $\operatorname{cosec} y = 2$, that is $\sin y = \frac{1}{2}$.",
             r"The range of the principal value branch of $\operatorname{cosec}^{-1}$ is $[-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$.",
             r"$\operatorname{cosec}\frac{\pi}{6} = 2$ and $\frac{\pi}{6}$ lies in this range."],
      answer=r"$\frac{\pi}{6}$",
      verify=["eq(acsc(2), pi/6)", "eq(csc(pi/6), 2)"]),

    q(qid="ex2.1.q7", kind="exercise", page=27, level="easy", assign="b", video=Q252,
      question=PRINCIPAL + r"$\sec^{-1}\left(\frac{2}{\sqrt{3}}\right)$",
      hints=[r"Give the value a name $y$ and write the statement using $\sec y$.",
             "Turn the secant equation into a cosine equation.",
             r"Search $[0, \pi] - \{\frac{\pi}{2}\}$. In which half of it is cosine positive?"],
      steps=[r"Let $\sec^{-1}\left(\frac{2}{\sqrt{3}}\right) = y$. Then $\sec y = \frac{2}{\sqrt{3}}$, that is $\cos y = \frac{\sqrt{3}}{2}$.",
             r"The range of the principal value branch of $\sec^{-1}$ is $[0, \pi] - \{\frac{\pi}{2}\}$.",
             r"$\sec\frac{\pi}{6} = \frac{2}{\sqrt{3}}$ and $\frac{\pi}{6}$ lies in this range."],
      answer=r"$\frac{\pi}{6}$",
      errors=[(r"$\frac{\pi}{3}$", r"$\sec\frac{\pi}{3} = 2$, not $\frac{2}{\sqrt{3}}$. Check which angle has cosine $\frac{\sqrt{3}}{2}$."),
              (r"$\frac{\sqrt{3}}{2}$", r"That is the value of $\cos y$. The question asks for the angle $y$.")],
      verify=["eq(asec(2/sqrt(3)), pi/6)", "eq(sec(pi/6), 2/sqrt(3))"]),

    q(qid="ex2.1.q10", kind="exercise", page=27, level="medium", assign="a", video=Q253, s_diagram=D_Q10,
      question=PRINCIPAL + r"$\operatorname{cosec}^{-1}(-\sqrt{2})$",
      steps=[r"Let $\operatorname{cosec}^{-1}(-\sqrt{2}) = y$. Then $\operatorname{cosec} y = -\sqrt{2}$, that is $\sin y = -\frac{1}{\sqrt{2}}$.",
             r"The range of the principal value branch of $\operatorname{cosec}^{-1}$ is $[-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$.",
             r"$\operatorname{cosec} y = -\operatorname{cosec}\frac{\pi}{4} = \operatorname{cosec}\left(-\frac{\pi}{4}\right)$.",
             r"$-\frac{\pi}{4}$ lies in the range, so it is the principal value. The angle $\frac{5\pi}{4}$ has the same cosecant but lies outside this range."],
      answer=r"$-\frac{\pi}{4}$",
      verify=["eq(acsc(-sqrt(2)), -pi/4)", "eq(csc(-pi/4), -sqrt(2))"]),

    q(qid="ex2.1.q4", kind="exercise", page=26, level="easy", assign="c", video=Q255, s_diagram=D_Q4,
      question=PRINCIPAL + r"$\tan^{-1}(-\sqrt{3})$",
      steps=[r"Let $\tan^{-1}(-\sqrt{3}) = y$. Then $\tan y = -\sqrt{3}$.",
             r"The range of the principal value branch of $\tan^{-1}$ is $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.",
             r"$\tan y = -\tan\frac{\pi}{3} = \tan\left(-\frac{\pi}{3}\right)$, and $-\frac{\pi}{3}$ lies in this range. The angle $\frac{2\pi}{3}$ has the same tangent but lies outside it."],
      answer=r"$-\frac{\pi}{3}$",
      verify=["eq(atan(-sqrt(3)), -pi/3)", "eq(tan(-pi/3), -sqrt(3))"]),

    q(qid="ex2.1.q6", kind="exercise", page=26, level="easy", assign="c", video=Q256, s_diagram=D_Q6,
      question=PRINCIPAL + r"$\tan^{-1}(-1)$",
      steps=[r"Let $\tan^{-1}(-1) = y$. Then $\tan y = -1$.",
             r"The range of the principal value branch of $\tan^{-1}$ is $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.",
             r"$\tan y = -\tan\frac{\pi}{4} = \tan\left(-\frac{\pi}{4}\right)$, and $-\frac{\pi}{4}$ lies in this range. The angle $\frac{3\pi}{4}$ has the same tangent but lies outside it."],
      answer=r"$-\frac{\pi}{4}$",
      verify=["eq(atan(-1), -pi/4)", "eq(tan(-pi/4), -1)"]),

    q(qid="ex2.1.q8", kind="exercise", page=27, level="easy", assign="b", video=Q257,
      question=PRINCIPAL + r"$\cot^{-1}(\sqrt{3})$",
      hints=[r"Put $y = \cot^{-1}(\sqrt{3})$. What equation does $y$ satisfy?",
             r"Which interval is the range of the principal value branch of $\cot^{-1}$?",
             r"Cotangent is the reciprocal of tangent. What must $\tan y$ be?"],
      steps=[r"Let $\cot^{-1}(\sqrt{3}) = y$. Then $\cot y = \sqrt{3}$.",
             r"The range of the principal value branch of $\cot^{-1}$ is $(0, \pi)$.",
             r"$\cot\frac{\pi}{6} = \sqrt{3}$ and $\frac{\pi}{6} \in (0, \pi)$."],
      answer=r"$\frac{\pi}{6}$",
      errors=[(r"$\frac{\pi}{3}$", r"$\cot\frac{\pi}{3} = \frac{1}{\sqrt{3}}$. You may have solved $\tan y = \sqrt{3}$ instead."),
              (r"$\frac{7\pi}{6}$", r"Its cotangent is $\sqrt{3}$, but it lies outside $(0, \pi)$.")],
      verify=["eq(pi/2 - atan(sqrt(3)), pi/6)", "eq(cot(pi/6), sqrt(3))"]),

    q(qid="ex2.1.q11", kind="exercise", page=27, level="medium", assign="a", video=Q258,
      question="Find the values of the following:\n" r"$\tan^{-1}(1) + \cos^{-1}\left(-\frac{1}{2}\right) + \sin^{-1}\left(-\frac{1}{2}\right)$",
      steps=[r"$\tan^{-1}(1) = \frac{\pi}{4}$, because $\tan\frac{\pi}{4} = 1$ and $\frac{\pi}{4} \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.",
             r"$\cos^{-1}\left(-\frac{1}{2}\right) = \frac{2\pi}{3}$, because $\cos\frac{2\pi}{3} = -\frac{1}{2}$ and $\frac{2\pi}{3} \in [0, \pi]$.",
             r"$\sin^{-1}\left(-\frac{1}{2}\right) = -\frac{\pi}{6}$, because $\sin\left(-\frac{\pi}{6}\right) = -\frac{1}{2}$ and $-\frac{\pi}{6} \in [-\frac{\pi}{2}, \frac{\pi}{2}]$.",
             r"The sum is $\frac{\pi}{4} + \frac{2\pi}{3} - \frac{\pi}{6} = \frac{3\pi + 8\pi - 2\pi}{12} = \frac{3\pi}{4}$."],
      answer=r"$\frac{3\pi}{4}$",
      verify=["eq(atan(1) + acos(-R(1, 2)) + asin(-R(1, 2)), 3*pi/4)"]),

    q(qid="ex2.1.q14", kind="exercise", page=27, level="medium", assign="b", video=Q259,
      question=r"$\tan^{-1}\sqrt{3} - \sec^{-1}(-2)$ is equal to" "\n" r"(A) $\pi$" "\n" r"(B) $-\frac{\pi}{3}$" "\n"
               r"(C) $\frac{\pi}{3}$" "\n" r"(D) $\frac{2\pi}{3}$",
      hints=["Evaluate the two terms separately, each in its own principal range.",
             r"Change the secant equation into a cosine equation. In which part of $[0, \pi]$ is cosine negative?",
             "Subtract only after both angles are found, keeping the order of the terms."],
      steps=[r"$\tan^{-1}\sqrt{3} = \frac{\pi}{3}$, because $\tan\frac{\pi}{3} = \sqrt{3}$ and $\frac{\pi}{3} \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.",
             r"Let $\sec^{-1}(-2) = z$. Then $\sec z = -2$, so $\cos z = -\frac{1}{2}$ with $z \in [0, \pi] - \{\frac{\pi}{2}\}$.",
             r"$\cos z = -\cos\frac{\pi}{3} = \cos\left(\pi - \frac{\pi}{3}\right)$, so $z = \frac{2\pi}{3}$.",
             r"Therefore $\tan^{-1}\sqrt{3} - \sec^{-1}(-2) = \frac{\pi}{3} - \frac{2\pi}{3} = -\frac{\pi}{3}$."],
      answer=r"(B) $-\frac{\pi}{3}$",
      errors=[(r"(A) $\pi$, taking $\sec^{-1}(-2) = -\frac{2\pi}{3}$", r"A negative angle is outside $[0, \pi] - \{\frac{\pi}{2}\}$, the principal range of $\sec^{-1}$."),
              (r"(C) $\frac{\pi}{3}$", r"The secant term is subtracted from the tangent term. $\frac{2\pi}{3} - \frac{\pi}{3}$ reverses the order.")],
      verify=["eq(atan(sqrt(3)) - asec(-2), -pi/3)"]),
]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name="Inverting Cosecant and Secant", sections=["2.2"],
        objective="Define the inverses of cosecant and secant with their domains and principal value branches.",
        summary="The gap in the values of cosecant and secant, the branches and principal value branches of their inverses, and their graphs.",
        concepts=[
            concept(
                name="Reciprocals and a Gap", role="explore", pages="21 to 22", videos=[V201], diagrams=[I201],
                objective="Predict which real numbers the reciprocals of sine and cosine can take and where they are undefined.", bloom="Analyse",
                key_terms=["reciprocal", "domain", "range"],
                blocks=[
                    ("explore", r"Cosecant is the reciprocal of sine: $\operatorname{cosec} x = \frac{1}{\sin x}$. Sine takes the values $1$, $0.625$, $0.4$, $0.1$ and $-0.25$ at suitable angles. Work out the matching values of $\operatorname{cosec} x$." "\n"
                                r"Then describe what happens to $\operatorname{cosec} x$ as $\sin x$ comes close to $0$, and say where cosecant is not defined at all."),
                    ("predict", r"Is there any real number $x$ with $\operatorname{cosec} x = 0.5$? Decide and give a reason. Check: there is none. It would need $\sin x = 2$, but sine never exceeds $1$."),
                    ("text", r"Since $\operatorname{cosec} x = \frac{1}{\sin x}$, the domain of cosecant is $\{x : x \in \mathbf{R}, x \neq n\pi, n \in \mathbf{Z}\}$. Its range is $\{y : y \in \mathbf{R}, y \ge 1 \text{ or } y \le -1\}$, that is the set $\mathbf{R} - (-1, 1)$." "\n"
                             r"So $y = \operatorname{cosec} x$ takes all real values except those with $-1 < y < 1$, and it is not defined at integral multiples of $\pi$."),
                    ("text", r"Similarly $\sec x = \frac{1}{\cos x}$. The domain of secant is $\mathbf{R} - \{x : x = (2n + 1)\frac{\pi}{2}, n \in \mathbf{Z}\}$ and its range is $\mathbf{R} - (-1, 1)$. It takes all real values except those with $-1 < y < 1$, and it is not defined at odd multiples of $\frac{\pi}{2}$."),
                    ("explore", r"Now open the tool Four Inverses on One Circle. Drag the point along the marked arc for each of the four functions and watch which numbers get painted on the value strip."),
                ],
            ),
            concept(
                name="Inverse Cosecant", role="formalise", pages="21 to 22", videos=[V202], diagrams=[I202],
                objective="Define inverse cosecant, state its principal value branch and find its principal values.", bloom="Apply",
                refs=["D: inverse cosecant", "Graph: inverse cosecant"], misconceptions=["MC5"],
                key_terms=["inverse cosecant", "branch", "principal value branch", "asymptote"],
                blocks=[
                    ("text", r"If we restrict the domain of cosecant to $[-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$, it is one-one and onto with range $\mathbf{R} - (-1, 1)$. In fact cosecant restricted to any of the intervals $[-\frac{3\pi}{2}, -\frac{\pi}{2}] - \{-\pi\}$, $[-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$, $[\frac{\pi}{2}, \frac{3\pi}{2}] - \{\pi\}$ and so on is bijective, and its range is $\mathbf{R} - (-1, 1)$."),
                    ("definition", r"So $\operatorname{cosec}^{-1}$ can be defined as a function whose domain is $\mathbf{R} - (-1, 1)$ and whose range can be any of these intervals, each giving a branch. The function with range $[-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$ is called the principal value branch:" "\n"
                                   r"$\operatorname{cosec}^{-1} : \mathbf{R} - (-1, 1) \to [-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$"),
                    ("note", r"The angle $0$ is removed because $\operatorname{cosec} 0$ is not defined, so $0$ can never be the angle returned."),
                    ("text", r"The graph. Interchanging coordinates on $y = \operatorname{cosec} x$ turns its vertical asymptotes $x = n\pi$ into horizontal asymptotes $y = n\pi$. The principal value branch has two pieces." "\n"
                             r"For $x \ge 1$ it starts at $(1, \frac{\pi}{2})$ and falls towards $y = 0$." "\n"
                             r"For $x \le -1$ it comes from just below $y = 0$ far on the left and falls to $(-1, -\frac{\pi}{2})$." "\n"
                             r"There is no graph at all for $-1 < x < 1$."),
                    ("teaching_example", r"Partly worked. Find the principal value of $\operatorname{cosec}^{-1}\left(-\frac{2}{\sqrt{3}}\right)$." "\n"
                                         r"Step 1: call the value $y$. Then $\operatorname{cosec} y =$ ____ and so $\sin y =$ ____." "\n"
                                         "Step 2: $y$ must lie in ____.\n"
                                         r"Step 3: so $y =$ ____." "\n"
                                         r"Check: $\operatorname{cosec} y = -\frac{2}{\sqrt{3}}$ and $\sin y = -\frac{\sqrt{3}}{2}$; the range is $[-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$; so $y = -\frac{\pi}{3}$."),
                ],
            ),
            concept(
                name="Inverse Secant", role="formalise", pages="22 to 23", videos=[V203], diagrams=[I203],
                objective="Define inverse secant and read its principal value branch from its graph.", bloom="Understand",
                refs=["D: inverse secant", "Graph: inverse secant"], misconceptions=["MC5"],
                key_terms=["inverse secant", "principal value branch", "asymptote"],
                blocks=[
                    ("text", r"If we restrict the domain of secant to $[0, \pi] - \{\frac{\pi}{2}\}$, it is one-one and onto with range $\mathbf{R} - (-1, 1)$. In fact secant restricted to any of the intervals $[-\pi, 0] - \{-\frac{\pi}{2}\}$, $[0, \pi] - \{\frac{\pi}{2}\}$, $[\pi, 2\pi] - \{\frac{3\pi}{2}\}$ and so on is bijective, and its range is $\mathbf{R} - (-1, 1)$."),
                    ("definition", r"So $\sec^{-1}$ can be defined as a function whose domain is $\mathbf{R} - (-1, 1)$ and whose range can be any of these intervals. Corresponding to each of them we get a different branch. The branch with range $[0, \pi] - \{\frac{\pi}{2}\}$ is called the principal value branch:" "\n"
                                   r"$\sec^{-1} : \mathbf{R} - (-1, 1) \to [0, \pi] - \{\frac{\pi}{2}\}$"),
                    ("note", r"The angle $\frac{\pi}{2}$ is removed because $\sec\frac{\pi}{2}$ is not defined."),
                    ("text", r"The graph. On the principal value branch there are two pieces, with the horizontal asymptote $y = \frac{\pi}{2}$." "\n"
                             r"For $x \ge 1$ the graph starts at $(1, 0)$ and rises towards $\frac{\pi}{2}$." "\n"
                             r"For $x \le -1$ it comes from just above $\frac{\pi}{2}$ far on the left and rises to $(-1, \pi)$." "\n"
                             r"So a positive input gives an angle below $\frac{\pi}{2}$ and a negative input an angle above it."),
                    ("teaching_example", r"Partly worked. Find the principal values of $\sec^{-1}\sqrt{2}$ and $\sec^{-1}\left(-\frac{2}{\sqrt{3}}\right)$." "\n"
                                         r"(i) $\sec y = \sqrt{2}$ gives $\cos y =$ ____, with $y$ in ____, so $y =$ ____." "\n"
                                         r"(ii) $\sec z = -\frac{2}{\sqrt{3}}$ gives $\cos z =$ ____, so $z =$ ____." "\n"
                                         r"Check: (i) $\cos y = \frac{1}{\sqrt{2}}$, $y$ is in $[0, \pi] - \{\frac{\pi}{2}\}$ and $y = \frac{\pi}{4}$. (ii) $\cos z = -\frac{\sqrt{3}}{2}$ and $z = \frac{5\pi}{6}$."),
                    ("watch_for", r"No angle has $\sec\theta = \frac{1}{2}$, because $|\sec\theta| \ge 1$. So $\sec^{-1}\frac{1}{2}$ is not defined. In the same way $\operatorname{cosec}^{-1}x$ has no meaning when $-1 < x < 1$."),
                ],
            ),
        ],
    ),
    qtopic(group="Exercise 2.1", qids=["ex2.1.q3", "ex2.1.q7", "ex2.1.q10"],
           summary="Principal values of inverse cosecant and inverse secant."),
    topic(
        name="Inverting Tangent and Cotangent", sections=["2.2"],
        objective="Define the inverses of tangent and cotangent and compare their principal ranges.",
        summary="The branches, principal value branches and graphs of inverse tangent and inverse cotangent.",
        concepts=[
            concept(
                name="Inverse Tangent", role="formalise", pages="23 to 24", videos=[V204], diagrams=[I204],
                objective="Define inverse tangent and explain why its principal range is an open interval.", bloom="Understand",
                refs=["D: inverse tangent", "Graph: inverse tangent"],
                key_terms=["inverse tangent", "open interval", "asymptote"],
                blocks=[
                    ("text", r"The domain of tangent is $\{x : x \in \mathbf{R}, x \neq (2n + 1)\frac{\pi}{2}, n \in \mathbf{Z}\}$ and its range is $\mathbf{R}$. It is not defined at odd multiples of $\frac{\pi}{2}$. Just before $\frac{\pi}{2}$ it grows very fast, with angles in radians: $\tan 1 \approx 1.56$, $\tan 1.5 \approx 14.1$ and $\tan 1.57 \approx 1256$."),
                    ("text", r"If we restrict the domain of tangent to $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, it is one-one and onto with range $\mathbf{R}$. In fact tangent restricted to any of the intervals $\left(-\frac{3\pi}{2}, -\frac{\pi}{2}\right)$, $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, $\left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$ and so on is bijective with range $\mathbf{R}$."),
                    ("definition", r"So $\tan^{-1}$ can be defined as a function whose domain is $\mathbf{R}$ and whose range can be any of these intervals, each giving a different branch. The branch with range $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ is called the principal value branch:" "\n"
                                   r"$\tan^{-1} : \mathbf{R} \to \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$"),
                    ("note", r"The interval is open because tangent is not defined at $-\frac{\pi}{2}$ or at $\frac{\pi}{2}$, so neither angle can ever be returned."),
                    ("text", r"The graph. The vertical asymptotes $x = (2n + 1)\frac{\pi}{2}$ of tangent become horizontal asymptotes $y = (2n + 1)\frac{\pi}{2}$. The principal value branch passes through the origin and rises all the way. It comes ever closer to $y = -\frac{\pi}{2}$ on the left and to $y = \frac{\pi}{2}$ on the right, without reaching either."),
                    ("teaching_example", r"Partly worked. Find $\tan^{-1}\frac{1}{\sqrt{3}}$ on the principal value branch, and then on the branch with range $\left(-\frac{3\pi}{2}, -\frac{\pi}{2}\right)$." "\n"
                                         r"Step 1: the angle in $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ with tangent $\frac{1}{\sqrt{3}}$ is ____." "\n"
                                         r"Step 2: tangent repeats after every $\pi$, so the angle on the second branch is ____." "\n"
                                         r"Check: $\frac{\pi}{6}$, and $\frac{\pi}{6} - \pi = -\frac{5\pi}{6}$."),
                ],
            ),
            concept(
                name="Inverse Cotangent", role="formalise", pages="24 to 25", videos=[V205], diagrams=[I205],
                objective="Define inverse cotangent and contrast its principal range with that of inverse tangent.", bloom="Analyse",
                refs=["D: inverse cotangent", "Graph: inverse cotangent"], misconceptions=["MC4"],
                key_terms=["inverse cotangent", "principal value branch"],
                blocks=[
                    ("text", r"The domain of cotangent is $\{x : x \in \mathbf{R}, x \neq n\pi, n \in \mathbf{Z}\}$ and its range is $\mathbf{R}$. It is not defined at integral multiples of $\pi$. If we restrict its domain to $(0, \pi)$, it is bijective with range $\mathbf{R}$. In fact cotangent restricted to any of the intervals $(-\pi, 0)$, $(0, \pi)$, $(\pi, 2\pi)$ and so on is bijective with range $\mathbf{R}$."),
                    ("definition", r"So $\cot^{-1}$ can be defined as a function whose domain is $\mathbf{R}$ and whose range is any of these intervals. These intervals give different branches. The function with range $(0, \pi)$ is called the principal value branch:" "\n"
                                   r"$\cot^{-1} : \mathbf{R} \to (0, \pi)$"),
                    ("text", r"The graph. The principal value branch lies between the horizontal asymptotes $y = 0$ and $y = \pi$. It falls from left to right and crosses the $y$ axis at $(0, \frac{\pi}{2})$."),
                    ("teaching_example", r"Partly worked. Find the principal value of $\cot^{-1}(-1)$." "\n"
                                         r"Step 1: call it $y$, so $\cot y =$ ____ with $y$ in ____." "\n"
                                         r"Step 2: $\cot\frac{\pi}{4} = 1$ and $\cot(\pi - t) = -\cot t$." "\n"
                                         r"Step 3: so $y =$ ____." "\n"
                                         r"Check: $\cot y = -1$, $y$ is in $(0, \pi)$ and $y = \frac{3\pi}{4}$."),
                    ("watch_for", r"$\cot^{-1}$ and $\tan^{-1}$ do not share a range. $\cot^{-1}(-1) = \frac{3\pi}{4}$. A negative angle can never be a value of $\cot^{-1}$ on its principal value branch, because it lies outside $(0, \pi)$."),
                    ("explore", r"Now open the tool Order of Angles Across the Gap. Commit your prediction first, then use all four new inverses to test whether a larger input always gives a larger angle."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg2"], summary="Finding a principal value of inverse cotangent for a negative input."),
    qtopic(group="Exercise 2.1", qids=["ex2.1.q4", "ex2.1.q6", "ex2.1.q8"],
           summary="Principal values of inverse tangent and inverse cotangent."),
    topic(
        name="All Six Principal Branches", sections=["2.2"],
        objective="Use the table of domains and principal ranges to evaluate expressions with several inverse functions.",
        summary="The table of the six principal value branches and the evaluation of expressions that combine principal values.",
        concepts=[
            concept(
                name="One Table for Six Inverses", role="formalise", pages="25", videos=[V206], diagrams=[I206],
                objective="Classify the six inverse trigonometric functions by their domains and principal ranges.", bloom="Understand",
                refs=["Table: domains and principal ranges"],
                key_terms=["principal value branch", "domain", "principal range"],
                blocks=[
                    ("formula", "The inverse trigonometric functions on their principal value branches, with domains and ranges:\n"
                                r"$\sin^{-1} : [-1, 1] \to [-\frac{\pi}{2}, \frac{\pi}{2}]$" "\n"
                                r"$\cos^{-1} : [-1, 1] \to [0, \pi]$" "\n"
                                r"$\operatorname{cosec}^{-1} : \mathbf{R} - (-1, 1) \to [-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$" "\n"
                                r"$\sec^{-1} : \mathbf{R} - (-1, 1) \to [0, \pi] - \{\frac{\pi}{2}\}$" "\n"
                                r"$\tan^{-1} : \mathbf{R} \to \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$" "\n"
                                r"$\cot^{-1} : \mathbf{R} \to (0, \pi)$"),
                    ("text", r"Read it in pairs. $\sin^{-1}$ and $\cos^{-1}$ accept $[-1, 1]$. $\operatorname{cosec}^{-1}$ and $\sec^{-1}$ accept $\mathbf{R} - (-1, 1)$. $\tan^{-1}$ and $\cot^{-1}$ accept every real number." "\n"
                             r"The ranges of $\sin^{-1}$, $\operatorname{cosec}^{-1}$ and $\tan^{-1}$ lie from $-\frac{\pi}{2}$ to $\frac{\pi}{2}$. The ranges of $\cos^{-1}$, $\sec^{-1}$ and $\cot^{-1}$ lie from $0$ to $\pi$."),
                    ("property", r"Where a principal value sits. For a positive input in the domain, every principal value lies in $[0, \frac{\pi}{2}]$." "\n"
                                 r"For a negative input, $\sin^{-1}$, $\operatorname{cosec}^{-1}$ and $\tan^{-1}$ give a negative angle, while $\cos^{-1}$, $\sec^{-1}$ and $\cot^{-1}$ give an angle greater than $\frac{\pi}{2}$ and at most $\pi$." "\n"
                                 "The reason is the sign of the trigonometric function in each half of its range."),
                    ("note", "To find any principal value: check that the input is in the domain, name the angle, rewrite as a trigonometric equation, and solve it inside the range of that function."),
                    ("predict", r"Take the input $-3$. For which of the six inverse trigonometric functions is it allowed? Check: it is allowed for $\operatorname{cosec}^{-1}$, $\sec^{-1}$, $\tan^{-1}$ and $\cot^{-1}$, but not for $\sin^{-1}$ or $\cos^{-1}$."),
                ],
            ),
            concept(
                name="Combining Principal Values", role="apply", pages="25, 27", videos=[V207], diagrams=[I207],
                objective="Evaluate an expression that combines several principal values term by term.", bloom="Apply",
                key_terms=["principal value", "expression"],
                blocks=[
                    ("text", "An expression may contain several inverse trigonometric terms. Each term is an angle, chosen in its own principal range.\n"
                             "Evaluate the terms one at a time. Only then add, subtract or multiply."),
                    ("teaching_example", r"Partly worked. Evaluate $\sec^{-1}\sqrt{2} + \operatorname{cosec}^{-1}(-1) + \cot^{-1}(-1)$." "\n"
                                         r"First term: $\cos y = \frac{1}{\sqrt{2}}$ with $y \in [0, \pi] - \{\frac{\pi}{2}\}$, so $y =$ ____." "\n"
                                         r"Second term: $\sin z = -1$ with $z \in [-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$, so $z =$ ____." "\n"
                                         r"Third term: $\cot w = -1$ with $w \in (0, \pi)$, so $w =$ ____." "\n"
                                         r"Total: $y + z + w =$ ____." "\n"
                                         r"Check: $y = \frac{\pi}{4}$, $z = -\frac{\pi}{2}$, $w = \frac{3\pi}{4}$, and the total is $\frac{\pi}{2}$."),
                    ("note", r"The result of such a calculation is just a real number. It need not lie in the principal range of any of the functions used. For instance $\sin^{-1}\frac{\sqrt{3}}{2} + \cos^{-1}\left(-\frac{\sqrt{3}}{2}\right) = \frac{\pi}{3} + \frac{5\pi}{6} = \frac{7\pi}{6}$, which is larger than $\pi$."),
                    ("watch_for", r"Check every input first. An expression such as $\cos^{-1}2 + \tan^{-1}0$ has no value, because $2$ is not in the domain of $\cos^{-1}$."),
                ],
            ),
        ],
    ),
    qtopic(group="Exercise 2.1", qids=["ex2.1.q11", "ex2.1.q14"],
           summary="Expressions that combine principal values of different inverse functions."),
    topic(
        name="Look Back: Four More Inverses", sections=["2.2"],
        objective="Summarise the four remaining inverse functions and test yourself against common errors.",
        summary="The key facts, two common errors with counter examples, and a self check.",
        concepts=[
            concept(
                name="Key Ideas on Four Inverses", role="reflect", pages="21 to 27", videos=[V208], diagrams=[I208],
                misconceptions=["MC4", "MC5"],
                key_terms=["principal value branch", "domain", "range"],
                blocks=[
                    ("summary", r"$\operatorname{cosec}^{-1}$ and $\sec^{-1}$ exist only for inputs in $\mathbf{R} - (-1, 1)$; their principal ranges are $[-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$ and $[0, \pi] - \{\frac{\pi}{2}\}$." "\n"
                                r"$\tan^{-1}$ and $\cot^{-1}$ exist for every real input; their principal ranges are $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ and $(0, \pi)$." "\n"
                                "Each other suitable interval, taken as range, gives another branch.\n"
                                "In each graph, the asymptotes of the trigonometric function become horizontal lines of the inverse graph."),
                    ("watch_for", r"Error: $\cot^{-1}x$ has the same range as $\tan^{-1}x$." "\n"
                                  r"Counter example: $\cot^{-1}(-1) = \frac{3\pi}{4}$. The range of $\cot^{-1}$ is $(0, \pi)$, so a negative angle can never be its principal value."),
                    ("watch_for", r"Error: $\sec^{-1}x$ and $\operatorname{cosec}^{-1}x$ exist for every real number $x$." "\n"
                                  r"Counter example: no angle has $\sec\theta = \frac{1}{2}$, because $|\sec\theta| \ge 1$. So $\sec^{-1}\frac{1}{2}$ is not defined."),
                    ("checklist", "I can state the domain and the principal range of all six inverse trigonometric functions.\n"
                                  "I can explain why some ranges leave out a point or are open.\n"
                                  "I can find a principal value for a positive or a negative input.\n"
                                  "I can evaluate an expression that combines several principal values."),
                ],
            ),
        ],
    ),
]

MODULE = module(
    mid="M2", title="The Other Four Inverse Functions", short="Four More Inverses", sections="2.2",
    pages="21 to 27",
    summary="The domains, branches, principal value branches and graphs of inverse cosecant, inverse secant, inverse tangent and inverse cotangent, the table of all six, and the evaluation of principal values and expressions built from them.",
    objectives=[
        r"Define $\operatorname{cosec}^{-1}$, $\sec^{-1}$, $\tan^{-1}$ and $\cot^{-1}$ with their domains, branches and principal value branches.",
        "Read the principal value branch of each of these inverses from its graph.",
        "Find principal values of all six inverse trigonometric functions.",
        "Evaluate expressions that combine principal values of different inverse functions.",
    ],
    success=[
        "I can state the domain and principal range of each of the six inverse functions.",
        "I can say which points are left out of a principal range and why.",
        "I can find a principal value for a negative input without leaving the range.",
        "I can evaluate a sum or difference of principal values.",
    ],
    minutes=150,
    recall=[
        (r"State the ranges of the principal value branches of $\sin^{-1}$ and $\cos^{-1}$.", r"$[-\frac{\pi}{2}, \frac{\pi}{2}]$ and $[0, \pi]$", "previous module"),
        (r"Find the principal value of $\cos^{-1}0$.", r"$\frac{\pi}{2}$", "previous module"),
        (r"At which real numbers is $\cos x = 0$?", r"$x = (2n + 1)\frac{\pi}{2}$, $n \in \mathbf{Z}$", "Class 11"),
    ],
    progression={
        "Hook": ("Four of the six functions are still without an inverse, and two of them never take values near zero.", "Card: Reciprocals and a Gap"),
        "Recall": ("The principal ranges of inverse sine and inverse cosine and the zeros of cosine.", "Recall questions on the first card"),
        "Explore": ("Students compute reciprocals of sine values and find the gap.", "Card: Reciprocals and a Gap, video C2-V201"),
        "Understand": ("Graphs of the four functions beside their inverses.", "Videos C2-V202 to C2-V205"),
        "Formalise": ("Definitions, branches and principal value branches, and the table of all six.", "Teaching cards and video C2-V206"),
        "Derive and Prove": ("Students justify each removed point and each open end from where the function is undefined.", "Cards on the four inverses"),
        "Apply": ("A solved example on inverse cotangent and combined expressions.", "Videos C2-V254 and C2-V207"),
        "Practise": ("Principal values of the four new inverses and combined values.", "Exercise 2.1 questions 3, 4, 6, 7, 8, 10, 11 and 14"),
        "Challenge": ("A negative input to inverse cosecant, and expressions that need several principal ranges at once.", "Exercise 2.1 questions 10, 11 and 14"),
        "Reflect": ("Key facts and two errors with counter examples.", "Look Back card, video C2-V208"),
    },
    misconceptions=["MC4", "MC5"],
    topics=TOPICS,
    questions=QUESTIONS,
    diagram_decisions={
        "eg2": ("none", "optional", "HIGHLIGHT_MEANING: for a negative input the unit circle shows which of two angles lies in the principal range."),
        "ex2.1.q3": ("none", "none", "TEXT_SUFFICIENT: one positive value read from known sine values."),
        "ex2.1.q7": ("none", "none", "TEXT_SUFFICIENT: one positive value read from known cosine values."),
        "ex2.1.q10": ("none", "optional", "HIGHLIGHT_MEANING: for a negative input the unit circle shows which of two angles lies in the principal range."),
        "ex2.1.q4": ("none", "optional", "HIGHLIGHT_MEANING: for a negative input the unit circle shows which of two angles lies in the principal range."),
        "ex2.1.q6": ("none", "optional", "HIGHLIGHT_MEANING: for a negative input the unit circle shows which of two angles lies in the principal range."),
        "ex2.1.q8": ("none", "none", "TEXT_SUFFICIENT: one positive value read from known tangent values."),
        "ex2.1.q11": ("none", "none", "TEXT_SUFFICIENT: a sum of three standard values, each justified in words."),
        "ex2.1.q14": ("none", "none", "TEXT_SUFFICIENT: a difference of two standard values, each justified in words."),
    },
)
