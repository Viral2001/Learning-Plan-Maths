# -*- coding: utf-8 -*-
"""M3: Differentiability and the Chain Rule (5.3, 5.3.1, pages 118 to 122)."""
from dsl import module, topic, qtopic, concept, q, video, concept_image, diagram

SOLVED = "Solved examples and problem-solving methods"
CONCEPT = "Concept explanation"
GRAPHICAL = "Graphical or geometrical visualisation"
PROOF = "Mathematical derivations and proofs"
RECAP = "Concept recap and misconception correction"
NONE = ["none: concept only"]
D_INSTR = r"Differentiate the functions with respect to $x$."


def solved(vid, label, concept_text, pages, objective, scenes, equations, pauses, takeaway, minutes,
           post_check, summary, title=None):
    """A question video: same thirteen fields, fixed category."""
    return video(vid=vid, title=title or label, concept=concept_text, pages=pages, objective=objective,
                 category=SOLVED, scenes=scenes, equations=equations, examples=[label], pauses=pauses,
                 takeaway=takeaway, minutes=minutes, post_check=post_check, summary=summary)


# ------------------------------------------------------------------ concept card videos
V301 = video(
    vid="C5-V301", title="Slopes from the Left and from the Right",
    concept="Numerical behaviour of a difference quotient from each side", pages="118 to 119",
    objective="Compute difference quotients with positive and negative steps and compare their behaviour.",
    category=GRAPHICAL,
    scenes=[
        ("0:00-0:40", "How fast is a quantity changing at one single instant? Take two curves and look at the point where x is three: x squared, and the modulus of x squared minus nine. Both are unbroken there.",
         r"Graphs of $f(x) = x^2$ and $g(x) = |x^2 - 9|$ side by side with $x = 3$ marked."),
        ("0:40-1:10", "An instant has no length, so we average the change over a short step h and then shrink the step. Try x squared with h equal to nought point one.",
         r"The difference quotient $\frac{f(3 + h) - f(3)}{h}$ and an empty table for $h = 0.1, 0.01, -0.1, -0.01$."),
        ("1:10-2:00", "That gives six point one. With a smaller step six point nought one. With negative steps five point nine and five point nine nine. All of them close in on six.",
         r"The row for $f$: $6.1$, $6.01$, $5.9$, $5.99$."),
        ("2:00-2:30", "Now the second curve. To the right of three it rises. Think about what a step to the left gives.",
         r"The graph of $g$ with a secant drawn to the left of $x = 3$; the row for $g$ still empty."),
        ("2:30-3:30", "For positive steps we get six point one and six point nought one. For negative steps we get minus five point nine and minus five point nine nine. The two sides head for different numbers. One curve has a single rate at three; the other does not.",
         r"The row for $g$: $6.1$, $6.01$, $-5.9$, $-5.99$, with the two targets $6$ and $-6$ marked."),
    ],
    equations=[r"$\frac{f(c + h) - f(c)}{h}$", r"Two graphs with secants on both sides of $x = 3$"],
    examples=NONE,
    pauses=[
        ("1:10", r"For $f(x) = x^2$, what is $\frac{f(3.1) - f(3)}{0.1}$?", r"$6.1$"),
        ("2:30", r"For $g(x) = |x^2 - 9|$, what is the quotient at $3$ with $h = -0.1$?", r"$-5.9$"),
    ],
    takeaway="A rate at a point exists only if the quotients from both sides head for the same number.",
    minutes=3.5,
    post_check=[
        (r"For $f(x) = x^2$, compute $\frac{f(1 + h) - f(1)}{h}$ at $h = 0.1$.", r"$2.1$"),
        (r"For $g(x) = |x - 5|$, compute $\frac{g(5 + h) - g(5)}{h}$ at $h = -0.2$.", r"$-1$"),
    ],
    summary="Tabulates difference quotients of a smooth curve and a curve with a corner at the same point, from both sides.",
)

V302 = video(
    vid="C5-V302", title="What the Derivative Means", concept="The derivative at a point and as a function",
    pages="118 to 119", objective="Pass from the slope of a secant to the derivative and use the notation.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "On a curve take the point P above c and a second point Q above c plus h. The line through them is a secant. Its slope is an average rate of change.",
         r"A curve $y = f(x)$ with points $P$ at $x = c$ and $Q$ at $x = c + h$, the run $h$ and the rise."),
        ("0:50-1:20", "Write the slope of this secant yourself, using only f, c and h.", r"Rise and run labelled; the slope left blank."),
        ("1:20-2:20", "The slope is the difference quotient. Now let h tend to zero. If the quotient has a limit, that limit is the derivative of f at c, written f dash of c. Letting the point vary gives a new function, f dash of x. We also write d y by d x, or y dash.",
         r"$f'(c) = \lim_{h \to 0} \frac{f(c + h) - f(c)}{h}$; then $f'(x)$, $\frac{d}{dx}(f(x))$, $\frac{dy}{dx}$, $y'$."),
        ("2:20-3:00", "Try it on x squared plus four x. Expand f of x plus h, subtract f of x and divide by h.",
         r"$f(x) = x^2 + 4x$; $\frac{f(x + h) - f(x)}{h}$ with the simplification blank."),
        ("3:00-4:00", "What is left is two x plus h plus four. Only now let h tend to zero. The derivative is two x plus four. Finding it is called differentiation.",
         r"$\frac{2xh + h^2 + 4h}{h} = 2x + h + 4 \to 2x + 4$"),
    ],
    equations=[r"$f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$"],
    examples=NONE,
    pauses=[
        ("1:20", r"Write the slope of the secant $PQ$ in terms of $f$, $c$ and $h$.", r"$\frac{f(c + h) - f(c)}{h}$"),
        ("3:00", r"For $f(x) = x^2 + 4x$, simplify the difference quotient for $h \neq 0$.", r"$2x + h + 4$"),
    ],
    takeaway="The derivative is the limit of the difference quotient, wherever that limit exists.", minutes=4,
    post_check=[
        (r"Using the definition, find $f'(x)$ for $f(x) = 3x + 7$.", r"$3$"),
        (r"Find $f'(2)$ for $f(x) = x^2 - x$.", r"$3$"),
    ],
    summary="Turns the slope of a secant into the derivative, introduces the notation and differentiates a quadratic from the definition.",
)

V303 = video(
    vid="C5-V303", title="Rules and Standard Derivatives", concept="Algebra of derivatives and standard derivatives",
    pages="119", objective="Apply the sum, product and quotient rules to standard functions.", category=CONCEPT,
    scenes=[
        ("0:00-1:00", "Three rules do most of the work. A sum or difference is differentiated term by term. A product follows the Leibnitz rule. A quotient has its own rule, valid where the denominator is not zero.",
         r"$(u \pm v)' = u' \pm v'$, $(uv)' = u'v + uv'$, $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$."),
        ("1:00-1:40", "And four standard derivatives from earlier work: of x to the n, of sine, of cosine and of tangent.",
         r"A table: $x^n \to nx^{n - 1}$, $\sin x \to \cos x$, $\cos x \to -\sin x$, $\tan x \to \sec^2 x$."),
        ("1:40-2:00", "Put them to work on x cubed times sine x.", r"$\frac{d}{dx}(x^3 \sin x)$"),
        ("2:00-3:10", "The product rule gives three x squared sine x plus x cubed cos x. Next, secant is one over cosine. Use the quotient rule on it.",
         r"$3x^2 \sin x + x^3 \cos x$; then $\sec x = \frac{1}{\cos x}$."),
        ("3:10-4:30", "The numerator is zero times cos x minus one times minus sine x, so we get sine x over cos squared x, which is sec x tan x. In the same way cot gives minus cosec squared, and cosec gives minus cosec x cot x.",
         r"$\frac{\sin x}{\cos^2 x} = \sec x \tan x$; $\frac{d}{dx}\cot x = -\operatorname{cosec}^2 x$; $\frac{d}{dx}\operatorname{cosec} x = -\operatorname{cosec} x \cot x$."),
    ],
    equations=[r"$(uv)' = u'v + uv'$", r"$\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$",
               r"$\frac{d}{dx}\sec x = \sec x \tan x$"],
    examples=NONE,
    pauses=[
        ("2:00", r"Differentiate $x^3 \sin x$.", r"$3x^2 \sin x + x^3 \cos x$"),
        ("3:10", r"Apply the quotient rule to $\frac{1}{\cos x}$. What do you get?", r"$\frac{\sin x}{\cos^2 x}$"),
    ],
    takeaway="The three rules and four standard derivatives give the derivatives of the other trigonometric functions too.",
    minutes=4.5,
    post_check=[
        (r"Differentiate $x^2 \cos x$.", r"$2x \cos x - x^2 \sin x$"),
        (r"Differentiate $\frac{x}{x + 1}$ for $x \neq -1$.", r"$\frac{1}{(x + 1)^2}$"),
        (r"Differentiate $5 \tan x - x^4$.", r"$5 \sec^2 x - 4x^3$"),
    ],
    summary="Reviews the algebra of derivatives and the standard table, then derives the derivative of secant with the quotient rule.",
)

V304 = video(
    vid="C5-V304", title="One Sided Derivatives and Intervals", concept="Differentiability at a point and on an interval",
    pages="119", objective="Use one sided derivatives to decide differentiability at a point and at the ends of an interval.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "If the difference quotient has no limit at c, we say f is not differentiable at c. Put another way, the left hand and right hand limits of the quotient must both be finite and equal.",
         r"$\lim_{h \to 0^-} \frac{f(c + h) - f(c)}{h}$ and $\lim_{h \to 0^+} \frac{f(c + h) - f(c)}{h}$."),
        ("0:50-1:20", "Now think of a closed interval from a to b. At the end a, steps can go in only one direction inside the interval.",
         r"A curve over $[a, b]$ with an arrow trying to step left of $a$, crossed out."),
        ("1:20-2:10", "So at a we use the right hand derivative, and at b the left hand derivative. A function is differentiable on the closed interval if it is differentiable at every point in this sense. On an open interval we ask the two sided condition at every point.",
         r"Right hand derivative at $a$, left hand derivative at $b$; $[a, b]$ and $(a, b)$."),
        ("2:10-2:50", "Test a function that changes formula at one: x squared up to one and two x minus one beyond. From the left the quotient is two plus h, tending to two. Now the right.",
         r"$u(x) = x^2$ for $x \le 1$, $2x - 1$ for $x > 1$; left limit $2$, right limit blank."),
        ("2:50-4:00", "The right hand quotient is two h over h, which is two. Both are finite and equal, so u is differentiable at one with derivative two, even though the formula changes.",
         r"$u'(1) = 2$, with the graph joining smoothly."),
    ],
    equations=[r"$\lim_{h \to 0^-}$ and $\lim_{h \to 0^+}$ of $\frac{f(c + h) - f(c)}{h}$"],
    examples=NONE,
    pauses=[
        ("1:20", r"At the left end $a$ of the interval $[a, b]$, which one sided derivative can be used?", "The right hand derivative."),
        ("2:50", r"For $u(x) = x^2$ ($x \le 1$) and $2x - 1$ ($x > 1$), find the right hand derivative at $1$.", r"$2$"),
    ],
    takeaway="Differentiable at an interior point means both one sided derivatives are finite and equal; at an end point only the inside one is used.",
    minutes=4,
    post_check=[
        (r"$f(x) = x^2$ for $x \le 2$ and $f(x) = 4x - 4$ for $x > 2$. Find $f'(2)$.", r"$4$"),
        (r"$f(x) = 3x$ for $x \le 0$ and $f(x) = x$ for $x > 0$. Find the left hand derivative at $0$.", r"$3$"),
        (r"For $f(x) = x^2$ on $[1, 4]$, take the one sided derivative that the interval allows at $x = 4$. What is its value?", r"$8$"),
    ],
    summary="Defines differentiability through one sided derivatives, explains the end points of an interval and tests a function in two pieces.",
)

V305 = video(
    vid="C5-V305", title="Why Differentiable Means Continuous", concept="Differentiability at a point implies continuity there",
    pages="120", objective="Reconstruct the proof that differentiability at a point implies continuity.", category=PROOF,
    scenes=[
        ("0:00-1:00", "Theorem: if f is differentiable at c, it is continuous at c. To prove continuity we must show that f of x tends to f of c, or that their difference tends to zero.",
         r"Statement; goal $\lim_{x \to c} [f(x) - f(c)] = 0$."),
        ("1:00-1:40", "What we are given is a limit of a quotient, f of x minus f of c over x minus c, tending to f dash of c. How can we bring that quotient into the difference?",
         r"$\lim_{x \to c} \frac{f(x) - f(c)}{x - c} = f'(c)$ beside $f(x) - f(c)$."),
        ("1:40-3:00", "For x not equal to c, multiply and divide by x minus c. Take limits. The limit of a product is the product of the limits, because both limits exist.",
         r"$f(x) - f(c) = \frac{f(x) - f(c)}{x - c} \cdot (x - c)$, then the limit split into two factors."),
        ("3:00-4:30", "The first factor tends to f dash of c, a finite number, and the second to zero. The product is zero. So f of x tends to f of c. Every differentiable function is continuous. And a function with a break at a point cannot be differentiable there.",
         r"$f'(c) \cdot 0 = 0$, so $\lim_{x \to c} f(x) = f(c)$. Corollary: every differentiable function is continuous."),
    ],
    equations=[r"$\lim_{x \to c} [f(x) - f(c)] = \lim_{x \to c} \frac{f(x) - f(c)}{x - c} \cdot \lim_{x \to c} (x - c) = f'(c) \cdot 0 = 0$"],
    examples=NONE,
    pauses=[
        ("1:40", r"By what should $f(x) - f(c)$ be multiplied and divided to bring in the difference quotient?", r"$x - c$"),
        ("3:00", r"What do the two factors tend to as $x \to c$?", r"$f'(c)$ and $0$."),
    ],
    takeaway="A finite derivative forces the change in the function to vanish with the step.", minutes=4.5,
    post_check=[
        (r"$f$ is differentiable at $3$ and $f(3) = 11$. Find $\lim_{x \to 3} f(x)$.", r"$11$"),
        (r"$g$ is differentiable at $1$ with $g(1) = 6$. Find $\lim_{x \to 1} [g(x)]^2$.", r"$36$"),
        (r"If $f'(5) = 7$, find $\lim_{x \to 5} [f(x) - f(5)]$.", r"$0$"),
    ],
    summary="Proves line by line that a function differentiable at a point is continuous there and draws the corollary.",
)

V306 = video(
    vid="C5-V306", title="The Corner of the Modulus Function", concept="A continuous function that is not differentiable",
    pages="120", objective="Show that the modulus function is not differentiable at zero.", category=GRAPHICAL,
    scenes=[
        ("0:00-0:40", "We proved that differentiable implies continuous. Is the reverse true? The modulus function is continuous at zero. Let us test its derivative there.",
         r"The graph of $y = |x|$ with the point at $0$."),
        ("0:40-1:10", "Form the difference quotient at zero: modulus h over h. Think about a negative step.",
         r"$\frac{f(0 + h) - f(0)}{h} = \frac{|h|}{h}$"),
        ("1:10-2:00", "For negative h, modulus h is minus h, so the quotient is minus one. For positive h the quotient is plus one.",
         r"$\lim_{h \to 0^-} \frac{-h}{h} = -1$, $\lim_{h \to 0^+} \frac{h}{h} = 1$."),
        ("2:00-2:20", "Two one sided limits are on the board. Decide what that means for the two sided limit.",
         r"The two values $-1$ and $1$ side by side."),
        ("2:20-3:30", "They differ, so the limit does not exist. The modulus function is not differentiable at zero, although it is continuous there. So the converse is false. On the graph this is the sharp corner.",
         r"$\lim_{h \to 0} \frac{f(0 + h) - f(0)}{h}$ does not exist; the two slopes drawn on the corner."),
    ],
    equations=[r"$\lim_{h \to 0^-} \frac{|h|}{h} = -1$, $\lim_{h \to 0^+} \frac{|h|}{h} = 1$"],
    examples=NONE,
    pauses=[
        ("1:10", r"For $h < 0$, what is $\frac{|h|}{h}$?", r"$-1$"),
        ("2:20", r"Does $\lim_{h \to 0} \frac{|h|}{h}$ exist? Why?", "No, the one sided limits are different."),
    ],
    takeaway="Continuity does not guarantee differentiability: a corner is the typical failure.", minutes=3.5,
    post_check=[
        (r"What is the right hand derivative of $|x - 7|$ at $7$?", r"$1$"),
        (r"What is the left hand derivative of $3|x|$ at $0$?", r"$-3$"),
        (r"Is $|x|$ differentiable at $x = 4$? If so, give the derivative.", r"Yes, the derivative is $1$."),
    ],
    summary="Computes both one sided derivatives of the modulus at zero and concludes that the converse of the theorem is false.",
)

V307 = video(
    vid="C5-V307", title="One Cube, Two Methods", concept="Differentiating a power of a linear expression in two ways",
    pages="120 to 121", objective="Differentiate a cube by expansion and through an inner variable, and compare.",
    category=PROOF,
    scenes=[
        ("0:00-0:50", "Here is two x plus one, all cubed. The direct way is to expand it by the binomial theorem and differentiate the polynomial. Do it now.",
         r"$f(x) = (2x + 1)^3$"),
        ("0:50-1:50", "The expansion is eight x cubed plus twelve x squared plus six x plus one. Its derivative is twenty four x squared plus twenty four x plus six, which factorises as six times two x plus one squared.",
         r"$\frac{d}{dx}(8x^3 + 12x^2 + 6x + 1) = 24x^2 + 24x + 6 = 6(2x + 1)^2$"),
        ("1:50-2:40", "Now look inside. Let t be two x plus one. Then f is t cubed: an outer function h of an inner function g. Differentiate each on its own.",
         r"$t = g(x) = 2x + 1$, $h(t) = t^3$, $f = h \circ g$."),
        ("2:40-4:00", "Three t squared times two is six times two x plus one squared, exactly what we found. So d f by d x is d h by d t times d t by d x. For the hundredth power this saves expanding a hundred and one terms.",
         r"$\frac{df}{dx} = 3t^2 \cdot 2 = \frac{dh}{dt} \cdot \frac{dt}{dx} = 6(2x + 1)^2$; then $(2x + 1)^{100}$."),
    ],
    equations=[r"$(2x + 1)^3 = 8x^3 + 12x^2 + 6x + 1$", r"$\frac{df}{dx} = \frac{dh}{dt} \cdot \frac{dt}{dx}$"],
    examples=NONE,
    pauses=[
        ("0:50", r"Expand $(2x + 1)^3$ and differentiate the result.", r"$24x^2 + 24x + 6$"),
        ("2:40", r"With $t = 2x + 1$ and $h(t) = t^3$, find $\frac{dh}{dt}$ and $\frac{dt}{dx}$.", r"$3t^2$ and $2$."),
    ],
    takeaway="The derivative of the composite equals the derivative of the outer function times the derivative of the inner one.",
    minutes=4,
    post_check=[
        (r"Differentiate $(3x + 2)^2$ using an inner variable.", r"$6(3x + 2)$"),
        (r"For $(4x - 1)^3$ with $t = 4x - 1$, what is $\frac{dt}{dx}$?", r"$4$"),
    ],
    summary="Differentiates a cube first by expansion and then through an inner variable, revealing the product of two rates.",
)

V308 = video(
    vid="C5-V308", title="Using the Chain Rule", concept="The chain rule for a composite of two functions",
    pages="121", objective="State the chain rule and apply it to composites of two functions.", category=CONCEPT,
    scenes=[
        ("0:00-0:50", "The chain rule: let f be v composed with u, and put t equal to u of x. If d t by d x and d v by d t both exist, then d f by d x is their product. We accept it without proof.",
         r"$f = v \circ u$, $t = u(x)$, $\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx}$."),
        ("0:50-1:20", "Take x squared minus three x, all to the fifth power. Name the inner variable and the outer function.",
         r"$f(x) = (x^2 - 3x)^5$"),
        ("1:20-2:20", "t is x squared minus three x and v is t to the fifth. The derivatives are five t to the fourth and two x minus three. Multiply and write everything in x.",
         r"$\frac{df}{dx} = 5t^4 (2x - 3) = 5(2x - 3)(x^2 - 3x)^4$"),
        ("2:20-2:50", "Now sine of four x. Do not forget the inside.", r"$\frac{d}{dx}(\sin 4x)$"),
        ("2:50-4:00", "The answer is four cos four x. Writing only cos four x differentiates the outer function and forgets the inner one. At zero the graph really has slope four.",
         r"$4 \cos 4x$; the graph of $\sin 4x$ with its tangent of slope $4$ at $0$."),
    ],
    equations=[r"$\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx}$"],
    examples=NONE,
    pauses=[
        ("1:20", r"In $(x^2 - 3x)^5$, what is $t = u(x)$ and what is $v(t)$?", r"$t = x^2 - 3x$, $v(t) = t^5$."),
        ("2:50", r"Differentiate $\sin 4x$.", r"$4 \cos 4x$"),
    ],
    takeaway="Differentiate the outer function at the inner expression, then multiply by the derivative of the inner expression.",
    minutes=4,
    post_check=[
        (r"Differentiate $\cos 6x$.", r"$-6 \sin 6x$"),
        (r"Differentiate $(x^3 + 1)^4$.", r"$12x^2 (x^3 + 1)^3$"),
        (r"Differentiate $\tan 5x$.", r"$5 \sec^2 5x$"),
    ],
    summary="States the chain rule and applies it to a power of a quadratic and to a sine with a multiplied angle.",
)

V309 = video(
    vid="C5-V309", title="Peeling Three Layers", concept="The chain rule for three or more functions",
    pages="121", objective="Differentiate a composite of three functions layer by layer.", category=CONCEPT,
    scenes=[
        ("0:00-1:00", "With three layers the rule simply grows. If t is v of x and s is u of t, then d f by d x is d w by d s times d s by d t times d t by d x, provided all three exist.",
         r"$f = (w \circ u) \circ v$, $\frac{df}{dx} = \frac{dw}{ds} \cdot \frac{ds}{dt} \cdot \frac{dt}{dx}$."),
        ("1:00-1:30", "Take sine of cos three x. Work from the inside outwards and name the layers.", r"$f(x) = \sin(\cos 3x)$"),
        ("1:30-2:10", "t is three x, s is cos t and w is sine s. Each layer has one derivative. Work out all three.",
         r"$t = 3x$, $s = \cos t$, $w(s) = \sin s$."),
        ("2:10-3:10", "They are cos s, minus sine t and three. Multiply them and return to x.",
         r"$\frac{df}{dx} = \cos s \cdot (-\sin t) \cdot 3 = -3 \sin 3x \cos(\cos 3x)$"),
        ("3:10-4:00", "Four layers would give four factors, and so on. The only skill is to see which operation is outermost.",
         r"A chain of four boxes with one rate on each link."),
    ],
    equations=[r"$\frac{df}{dx} = \frac{dw}{ds} \cdot \frac{ds}{dt} \cdot \frac{dt}{dx}$"],
    examples=NONE,
    pauses=[
        ("1:30", r"Name the three layers of $\sin(\cos 3x)$ from the inside out.", r"$3x$, then cosine, then sine."),
        ("2:10", r"Give $\frac{dw}{ds}$, $\frac{ds}{dt}$ and $\frac{dt}{dx}$.", r"$\cos s$, $-\sin t$ and $3$."),
    ],
    takeaway="One factor for every layer, from the outermost to the innermost.", minutes=4,
    post_check=[
        (r"Differentiate $\cos(\sin 2x)$.", r"$-2 \cos 2x \sin(\sin 2x)$"),
        (r"Differentiate $\sin^3 5x$.", r"$15 \sin^2 5x \cos 5x$"),
    ],
    summary="Extends the chain rule to three layers and works through a sine of a cosine of a multiplied angle.",
)

V310 = video(
    vid="C5-V310", title="Two Ways to Fail", concept="Proving that a derivative does not exist",
    pages="119 to 122", objective="Show non differentiability at a corner and at a jump.", category=GRAPHICAL,
    scenes=[
        ("0:00-0:50", "To prove that a derivative does not exist at a point, compare the one sided quotients, or show that the function is not even continuous there.",
         "Two routes written as two branches of an arrow."),
        ("0:50-1:20", "First a corner: the modulus of two x minus six at three. The quotient is modulus two h over h. Try a negative step.",
         r"$p(x) = |2x - 6|$; $\frac{p(3 + h) - p(3)}{h} = \frac{|2h|}{h}$."),
        ("1:20-2:10", "From the left it is minus two, from the right plus two. Unequal, so p is not differentiable at three.",
         r"$-2$ and $2$ on the two arms of the V shaped graph."),
        ("2:10-2:50", "Now a jump: q of x is x below two and x plus three from two onwards. For negative h the quotient is one minus three over h.",
         r"$\frac{q(2 + h) - q(2)}{h} = 1 - \frac{3}{h}$ for $h < 0$."),
        ("2:50-4:00", "It grows without bound, so there is no finite left hand derivative. Notice that both pieces have slope one, yet q is not differentiable at two. The second route is quicker: q is not continuous there.",
         r"$q$ is not differentiable at $2$; the graph with its jump."),
    ],
    equations=[r"$\frac{|2h|}{h}$", r"$1 - \frac{3}{h}$"],
    examples=NONE,
    pauses=[
        ("1:20", r"What is $\frac{|2h|}{h}$ for negative $h$?", r"$-2$"),
        ("2:50", r"What happens to $1 - \frac{3}{h}$ as $h \to 0^-$?", "It grows without bound."),
    ],
    takeaway="Unequal or infinite one sided quotients, or a break in the graph, rule out a derivative.", minutes=4,
    post_check=[
        (r"What is the right hand derivative of $|3x - 12|$ at $4$?", r"$3$"),
        (r"$r(x) = 2x$ for $x < 1$ and $r(x) = 2x + 5$ for $x \ge 1$. Is $r$ differentiable at $1$? Answer yes or no.", "No."),
    ],
    summary="Shows a corner with unequal one sided derivatives and a jump with an unbounded quotient.",
)

V311 = video(
    vid="C5-V311", title="Differentiability and the Chain Rule: Recap",
    concept="Review of differentiability and the chain rule with two common mistakes", pages="118 to 122",
    objective="Correct two common mistakes about differentiability and composite functions.", category=RECAP,
    scenes=[
        ("0:00-0:50", "The derivative is the limit of the difference quotient. Differentiable implies continuous. The chain rule multiplies one rate for every layer.",
         "Three summary lines appear one at a time."),
        ("0:50-1:20", "First mistake: every continuous function is differentiable. Give a function that is continuous at minus four but not differentiable there.",
         r"The claim written and underlined; a point at $x = -4$ on an empty pair of axes."),
        ("1:20-2:30", "The modulus of x plus four works. Its left hand derivative at minus four is minus one and its right hand derivative is one.",
         r"The graph of $|x + 4|$ with slopes $-1$ and $1$."),
        ("2:30-3:00", "Second mistake: the derivative of sine four x is cos four x. Test it at zero. What is the true slope there?",
         r"The claim $\frac{d}{dx}(\sin 4x) = \cos 4x$ with a question mark."),
        ("3:00-4:00", "The true slope is four, because the inner function four x contributes a factor of four. Always differentiate every layer.",
         r"$\frac{d}{dx}(\sin 4x) = 4 \cos 4x$"),
    ],
    equations=[r"$f'(c) = \lim_{h \to 0} \frac{f(c + h) - f(c)}{h}$", r"$\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx}$"],
    examples=NONE,
    pauses=[
        ("1:20", r"Give a function that is continuous at $-4$ but not differentiable there.", r"For example $|x + 4|$."),
        ("3:00", r"What is the slope of $y = \sin 4x$ at $x = 0$?", r"$4$"),
    ],
    takeaway="Continuity does not give a derivative, and the chain rule never skips the inner function.", minutes=4,
    post_check=[
        (r"At which point is $|2x - 10|$ continuous but not differentiable?", r"$x = 5$"),
        (r"Differentiate $\sin 9x$.", r"$9 \cos 9x$"),
        (r"Is $|x + 1|$ differentiable at $x = -1$? Answer yes or no.", "No."),
    ],
    summary="Recaps the main results and corrects the two beliefs that continuity gives a derivative and that only the outer function needs differentiating.",
)

# ------------------------------------------------------------------ concept images
I301 = concept_image(
    title="Secants from both sides on two curves",
    description=r"Two panels: the smooth parabola $y = x^2$ and the graph of $y = |x^2 - 9|$ with its corner, each with one secant to the left and one to the right of the point at $x = 3$.",
    spec="White background, 16:9, two panels side by side with axes labelled 'x' and 'y'. Left panel, heading 'y = x²': x from 1 to 4.4, y from 0 to 20; blue #0072B2 curve; ink dot at (3, 9) labelled '(3, 9)'; orange #E69F00 secant from (3, 9) to the curve point at x = 2.2 and pink #CC79A7 secant to the curve point at x = 3.8, both extended a little beyond their end points. Right panel, heading 'y = |x² − 9|': x from 1 to 4.3, y from −1 to 10; blue curve y = |x² − 9|, which falls to a corner at (3, 0) and rises after it; ink dot at (3, 0) labelled '(3, 0)'; orange secant to the curve point at x = 2.2 and pink secant to the curve point at x = 3.8. Write no slope values.",
    labels=["y = x²", "y = |x² − 9|", "(3, 9)", "(3, 0)", "x", "y"],
    context=r"$2.2^2 = 4.84$, $3.8^2 = 14.44$; $|4.84 - 9| = 4.16$, $|14.44 - 9| = 5.44$. No difference quotient is written.",
    alt="A smooth parabola and a curve with a corner, each with secant lines drawn to the left and right of the point at x equal to 3.",
    checks=["The right panel has a sharp corner on the x axis at x = 3", "The left curve is smooth at x = 3",
            "No numerical slope appears"],
)

I302 = concept_image(
    title="The derivative is the limit of secant slopes",
    description=r"A curve $y = f(x)$ with points $P$ and $Q$ above $c$ and $c + h$, the secant $PQ$, the run, the rise and the tangent at $P$.",
    spec="White background, 16:9, axes labelled 'x' and 'y', x from 0 to 4.4, y from 0 to 6. Draw the curve y = x²/4 + 1 in blue #0072B2, tagged 'y = f(x)'. Mark P at (1.5, 1.5625) and Q at (4, 5) with dots and letters. Draw the line through P and Q, for x from 1 to 4.3, in orange #E69F00 tagged 'secant'. Draw through P the line with slope 0.75 dashed in green #009E73 tagged 'tangent at c'. Dashed grey #6B7280 verticals from P and Q to the x axis with feet labelled 'c' and 'c + h'. A horizontal segment from P to the vertical through Q labelled 'h', and the vertical segment from there up to Q labelled 'f(c + h) − f(c)'. Add a curved arrow from Q along the curve towards P tagged 'h → 0'.",
    labels=["x", "y", "y = f(x)", "P", "Q", "secant", "tangent at c", "c", "c + h", "h", "f(c + h) − f(c)", "h → 0"],
    context=r"Secant slope $\frac{5 - 1.5625}{2.5} = 1.375$; tangent slope of $\frac{x^2}{4} + 1$ at $1.5$ is $0.75$. No slope value is written.",
    alt="A curve with a secant through two points and the tangent at the first point, with run h and rise marked.",
    checks=["P and Q lie on the curve", "The tangent touches the curve at P", "The secant is steeper than the tangent"],
)

I303 = concept_image(
    title="Three rules and four standard derivatives",
    description="A table of four standard functions with their derivatives, above the sum, product and quotient rules.",
    spec="White background, 16:9. Top half: a two row table. Row 1 headed 'f(x)' with cells 'xⁿ', 'sin x', 'cos x', 'tan x'. Row 2 headed 'f′(x)' with cells 'nxⁿ⁻¹', 'cos x', '−sin x', 'sec² x'. Bottom half: three rounded boxes side by side. Box one, heading 'Sum and difference', text '(u ± v)′ = u′ ± v′'. Box two, heading 'Product', text '(uv)′ = u′v + uv′'. Box three, heading 'Quotient', text '(u/v)′ = (u′v − uv′)/v², v ≠ 0'. Headings blue #0072B2, grid lines grey #6B7280, text ink #2B2B2B.",
    labels=["f(x)", "f′(x)", "xⁿ", "sin x", "cos x", "tan x", "nxⁿ⁻¹", "−sin x", "sec² x", "Sum and difference", "(u ± v)′ = u′ ± v′",
            "Product", "(uv)′ = u′v + uv′", "Quotient", "(u/v)′ = (u′v − uv′)/v², v ≠ 0"],
    context=r"The algebra of derivatives and the standard derivatives recalled from earlier study.",
    alt="A table of standard derivatives and boxes with the sum, product and quotient rules.",
    checks=["The derivative of cos x carries a minus sign", "The quotient rule numerator is u′v minus uv′, in that order"],
)

I304 = concept_image(
    title="Which side can be used at each point",
    description=r"A curve over a closed interval $[a, b]$ with a step arrow only from the right at $a$, only from the left at $b$, and from both sides at an interior point $c$.",
    spec="White background, 16:9, axes labelled 'x' and 'y' without numbers. Draw a smooth blue #0072B2 curve tagged 'y = f(x)' only between x = a and x = b, with solid dots at both ends. Mark feet 'a', 'c', 'b' on the x axis with dashed grey #6B7280 verticals up to the curve. At a draw one orange #E69F00 arrow along the x axis pointing towards a from the right, tagged 'right hand derivative'. At b draw one orange arrow pointing towards b from the left, tagged 'left hand derivative'. At c draw two green #009E73 arrows pointing towards c from both sides, tagged 'both sides'.",
    labels=["x", "y", "y = f(x)", "a", "c", "b", "right hand derivative", "left hand derivative", "both sides"],
    context=r"On $[a, b]$ the quotient at $a$ allows only $h > 0$ and at $b$ only $h < 0$; an interior point needs both.",
    alt="A curve over an interval with one sided arrows at the ends and two sided arrows inside.",
    checks=["The arrow at a comes from the right and the arrow at b from the left", "No arrow comes from outside the interval"],
)

I305 = concept_image(
    title="A finite slope times a vanishing step",
    description=r"The difference $f(x) - f(c)$ split into the difference quotient times $x - c$, with the limit of each factor and the conclusion.",
    spec="White background, 16:9. Top line: a box 'f(x) − f(c)', the sign '=', a blue #0072B2 box '(f(x) − f(c)) / (x − c)', the sign '×', an orange #E69F00 box '(x − c)'. Under the blue box a downward arrow to the text 'tends to f′(c)'. Under the orange box a downward arrow to 'tends to 0'. Under the left box a downward arrow to 'tends to 0'. At the bottom a wide green #009E73 box 'so f is continuous at c'. A small note at the top left 'x ≠ c, x → c'.",
    labels=["f(x) − f(c)", "=", "(f(x) − f(c)) / (x − c)", "×", "(x − c)", "tends to f′(c)", "tends to 0", "so f is continuous at c",
            "x ≠ c, x → c"],
    context=r"$\lim [f(x) - f(c)] = f'(c) \cdot 0 = 0$, so $\lim_{x \to c} f(x) = f(c)$.",
    alt="A diagram splitting the change in f into a difference quotient times the step, with their limits and the conclusion of continuity.",
    checks=["The quotient tends to the derivative and the step tends to zero", "The conclusion is continuity, not differentiability"],
)

I306 = concept_image(
    title="Unbroken but with a corner",
    description=r"The graph of $y = |x|$ with slope $-1$ on the left arm and slope $1$ on the right arm meeting at the origin.",
    spec="White background, 16:9, equal scales, axes labelled 'x' and 'y' with origin O, x from −3 to 3 (ticks −2 and 2), y from −1 to 3.2 (tick 2). Draw the left arm y = −x for x from −3 to 0 in orange #E69F00 tagged 'slope −1' and the right arm y = x for x from 0 to 3 in blue #0072B2 tagged 'slope 1'. Solid dot at the origin. Tag the graph 'y = |x|'.",
    labels=["x", "y", "O", "−2", "2", "slope −1", "slope 1", "y = |x|"],
    context=r"The left hand derivative at $0$ is $-1$ and the right hand derivative is $1$.",
    alt="A V shaped graph with slopes minus one and one meeting at the origin.",
    checks=["The two arms meet at the origin", "The arms make equal angles with the y axis"],
)

I307 = concept_image(
    title="A composite cube as two machines",
    description=r"An arrow diagram from $x$ to $t = 2x + 1$ to $f = t^3$, with the three rates left unknown.",
    spec="White background, 16:9. Three rounded boxes left to right: 'x', 't = 2x + 1', 'f = t³', joined by thick arrows. Under the first arrow write 'dt/dx = ?', under the second 'df/dt = ?'. A long curved arrow above, from the first box to the third, tagged 'df/dx = ?'. Under the whole row write '(2x + 1)³ as a composite'. First arrow blue #0072B2, second orange #E69F00, long arrow green #009E73.",
    labels=["x", "t = 2x + 1", "f = t³", "dt/dx = ?", "df/dt = ?", "df/dx = ?", "(2x + 1)³ as a composite"],
    context=r"The rates are $\frac{dt}{dx} = 2$, $\frac{df}{dt} = 3t^2$ and $\frac{df}{dx} = 6(2x + 1)^2$; none of them is written.",
    alt="Two linked boxes showing x becoming 2x plus 1 and then its cube, with the rates marked by question marks.",
    checks=["All three rates are question marks", "The inner expression comes before the cube"],
    must_not_show=["any value of a derivative", "the expanded cubic"],
)

I308 = concept_image(
    title="Rates multiply along the chain",
    description=r"The chain $x \to t = u(x) \to f = v(t)$ with a rate on each link and the product formula below.",
    spec="White background, 16:9. Three rounded boxes left to right: 'x', 't = u(x)', 'f = v(t)', joined by thick arrows tagged above with 'u' and 'v'. Under the first arrow a blue #0072B2 tag 'dt/dx', under the second an orange #E69F00 tag 'dv/dt'. Centred at the bottom a green #009E73 box 'df/dx = dv/dt · dt/dx'. At the top the heading 'f = v ∘ u'.",
    labels=["x", "t = u(x)", "f = v(t)", "u", "v", "dt/dx", "dv/dt", "df/dx = dv/dt · dt/dx", "f = v ∘ u"],
    context=r"The chain rule for $f = v \circ u$ with $t = u(x)$.",
    alt="A chain of two functions with the derivative of each link and their product.",
    checks=["u acts first and v second", "The formula multiplies the two rates"],
)

I309 = concept_image(
    title="Three layers, three factors",
    description=r"A chain $x \to t \to s \to f$ through $v$, $u$ and $w$ with one rate on each link and their product.",
    spec="White background, 16:9. Four rounded boxes left to right: 'x', 't = v(x)', 's = u(t)', 'f = w(s)', joined by three arrows tagged above 'v', 'u', 'w'. Under the arrows in order the tags 'dt/dx' in blue #0072B2, 'ds/dt' in orange #E69F00, 'dw/ds' in pink #CC79A7. Centred at the bottom a green #009E73 box 'df/dx = dw/ds · ds/dt · dt/dx'.",
    labels=["x", "t = v(x)", "s = u(t)", "f = w(s)", "v", "u", "w", "dt/dx", "ds/dt", "dw/ds", "df/dx = dw/ds · ds/dt · dt/dx"],
    context=r"$f = (w \circ u) \circ v$ with $t = v(x)$ and $s = u(t)$.",
    alt="A chain of three functions with a derivative on each link.",
    checks=["The innermost function is v and the outermost is w", "There are exactly three rate factors"],
)

I310 = concept_image(
    title="A corner and a jump",
    description=r"Left, the graph of $y = |2x - 6|$ with its corner at $(3, 0)$. Right, the function equal to $x$ below $2$ and $x + 3$ from $2$ onwards, with its jump.",
    spec="White background, 16:9, two panels with axes labelled 'x' and 'y'. Left panel, heading 'y = |2x − 6|': x from 1 to 5, y from −0.5 to 4.5; blue #0072B2 V shaped graph through (1, 4), (3, 0) and (5, 4); ink dot at (3, 0) labelled '(3, 0)'. Right panel, heading 'y = q(x)': x from 0 to 4, y from 0 to 7.5; orange #E69F00 segment y = x for 0 ≤ x < 2 ending in a hollow circle at (2, 2) labelled '(2, 2)'; orange segment y = x + 3 for 2 ≤ x ≤ 4 starting with a solid dot at (2, 5) labelled '(2, 5)'.",
    labels=["y = |2x − 6|", "y = q(x)", "(3, 0)", "(2, 2)", "(2, 5)", "x", "y"],
    context=r"$|2x - 6|$ has slopes $-2$ and $2$ about $3$. $q$ jumps by $3$ at $2$; both pieces have slope $1$.",
    alt="A graph with a sharp corner beside a graph with a jump.",
    checks=["The left graph is unbroken", "The two pieces on the right are parallel",
            "The filled dot on the right is the upper one"],
)

I311 = concept_image(
    title="Differentiable functions sit inside continuous ones",
    description=r"Nested regions showing that differentiability at a point is a stronger property than continuity, with one example in each region.",
    spec="White background, 16:9. A large rounded region in light blue outline #0072B2 titled 'continuous at 0'. Inside it a smaller rounded region in green #009E73 titled 'differentiable at 0'. Inside the green region a dot labelled 'x²'. Inside the blue region but outside the green one a dot labelled '|x|'. Outside both regions, at the right, a dot labelled 'greatest integer [x]' in red orange #D55E00. Under the picture one line: 'differentiable ⇒ continuous, not the other way round'.",
    labels=["continuous at 0", "differentiable at 0", "x²", "|x|", "greatest integer [x]", "differentiable ⇒ continuous, not the other way round"],
    context=r"$x^2$ is differentiable at $0$; $|x|$ is continuous but not differentiable at $0$; $[x]$ is not continuous at $0$.",
    alt="Nested regions with x squared inside the differentiable region, modulus x only inside the continuous region and the greatest integer function outside both.",
    checks=["The green region lies completely inside the blue one", "The modulus dot is outside the green region",
            "The greatest integer dot is outside both regions"],
)

# ------------------------------------------------------------------ question diagrams (solutions)
D_Q9 = diagram(
    title="Corner of the modulus of x minus 1",
    description=r"The graph of $y = |x - 1|$ with slope $-1$ to the left of $(1, 0)$ and slope $1$ to the right.",
    spec="Axes with x from −1 to 3 (integer ticks) and y from −0.5 to 2.5, equal scales. Blue #0072B2 ray from (1, 0) to (−1, 2) tagged 'slope −1', blue ray from (1, 0) to (3, 2) tagged 'slope 1'. Solid green #009E73 dot at (1, 0) with coordinates.",
    alt="A V shaped graph with its corner at the point 1 on the x axis.",
    checks=["The corner is at (1, 0)", "The graph passes through (0, 1) and (2, 1)"],
    labels=["x", "y", "O", "−1", "1", "2", "3", "(1, 0)", "slope −1", "slope 1"],
    reason="The sketch shows the two different one sided slopes at the corner.", reason_codes=["GRAPH_CHART"],
    diagram_type="graph",
)

D_Q10 = diagram(
    title="Greatest integer function between 0 and 3",
    description=r"The step graph of $y = [x]$ for $0 < x < 3$: heights $0$, $1$ and $2$ on successive unit intervals, with jumps at $x = 1$ and $x = 2$.",
    spec="Axes with x from 0 to 3.3 (ticks 1, 2, 3) and y from −0.4 to 2.5 (ticks 1, 2). Blue #0072B2 segment at height 0 from x = 0 (hollow circle) to x = 1 (hollow circle); segment at height 1 from x = 1 (solid dot) to x = 2 (hollow circle); segment at height 2 from x = 2 (solid dot) to x = 3 (hollow circle).",
    alt="Three horizontal steps at heights 0, 1 and 2 with jumps at 1 and 2.",
    checks=["The points (1, 1) and (2, 2) are filled", "The points (1, 0) and (2, 1) are hollow",
            "The ends at x = 0 and x = 3 are hollow"],
    labels=["x", "y", "O", "1", "2", "3", "y = [x]"],
    reason="The graph shows the jumps that rule out a derivative at 1 and 2.", reason_codes=["GRAPH_CHART"],
    diagram_type="graph",
)

# ------------------------------------------------------------------ question videos
Q321 = solved(
    "C5-V351", "Example 21", "Derivative of sine of x squared", "121",
    "Apply the chain rule to a sine of a square.",
    [
        ("0:00-0:35", "Find the derivative of f of x equal to sine of x squared. Think about how this function is put together before you differentiate.",
         r"$f(x) = \sin(x^2)$"),
        ("0:35-1:30", "It is a composite of two functions: t equal to u of x equal to x squared, and v of t equal to sine t. Then f is v of u of x.",
         r"$t = u(x) = x^2$, $v(t) = \sin t$, $f(x) = (v \circ u)(x) = v(x^2) = \sin x^2$."),
        ("1:30-2:00", "Both pieces are easy to differentiate. Write the two derivatives.", r"$\frac{dv}{dt} = $ blank, $\frac{dt}{dx} = $ blank."),
        ("2:00-3:00", "We get cos t and two x, and both exist. By the chain rule the derivative is their product. In terms of x alone it is two x cos of x squared.",
         r"$\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx} = \cos t \cdot 2x = 2x \cos x^2$"),
    ],
    [r"$\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx}$"],
    [("0:35", r"Split $\sin(x^2)$ into an inner function and an outer function.", r"Inner $t = x^2$, outer $v(t) = \sin t$."),
     ("2:00", r"Give $\frac{dv}{dt}$ and $\frac{dt}{dx}$.", r"$\cos t$ and $2x$.")],
    "Choose the inner variable, differentiate each layer and multiply.", 3,
    [(r"Differentiate $\sin(x^3)$.", r"$3x^2 \cos x^3$"),
     (r"Differentiate $\cos(x^2)$.", r"$-2x \sin x^2$")],
    "Differentiates sine of x squared with the chain rule and states the result in terms of x.",
)

Q322 = solved(
    "C5-V352", "Exercise 5.2 Q1", "Derivative of a sine of a quadratic", "122",
    "Differentiate a sine of a polynomial.",
    [
        ("0:00-0:30", "Differentiate sine of x squared plus five with respect to x. Try it first.", r"$y = \sin(x^2 + 5)$"),
        ("0:30-1:00", "Let t be the expression inside the sine, so that y is sine t.", r"$t = x^2 + 5$, $y = \sin t$."),
        ("1:00-1:30", "Differentiate the two layers separately.", r"$\frac{dy}{dt}$ and $\frac{dt}{dx}$ blank."),
        ("1:30-2:30", "They are cos t and two x. The constant five disappears. So the derivative is two x cos of x squared plus five.",
         r"$\frac{dy}{dx} = \cos t \cdot 2x = 2x \cos(x^2 + 5)$"),
    ],
    [r"$\frac{dy}{dx} = \frac{dy}{dt} \cdot \frac{dt}{dx}$"],
    [("0:30", "Which expression will you call $t$?", r"$t = x^2 + 5$"),
     ("1:30", r"Give $\frac{dy}{dt}$ and $\frac{dt}{dx}$.", r"$\cos t$ and $2x$.")],
    "The derivative of the inside multiplies the derivative of the sine.", 2.5,
    [(r"Differentiate $\sin(x^2 - 9x)$.", r"$(2x - 9) \cos(x^2 - 9x)$"),
     (r"Differentiate $\cos(x^3 + 4)$.", r"$-3x^2 \sin(x^3 + 4)$")],
    "Applies the chain rule to a sine of a quadratic.",
)

Q323 = solved(
    "C5-V353", "Exercise 5.2 Q2", "Derivative of a cosine of a sine", "122",
    "Differentiate a composite of two trigonometric functions.",
    [
        ("0:00-0:30", "Differentiate cos of sine x with respect to x. Decide which function is outside.", r"$y = \cos(\sin x)$"),
        ("0:30-1:00", "The sine is applied first and the cosine last. So put t equal to sine x and y equal to cos t.",
         r"$t = \sin x$, $y = \cos t$."),
        ("1:00-1:30", "Differentiate both layers, keeping track of the sign.", r"$\frac{dy}{dt}$ and $\frac{dt}{dx}$ blank."),
        ("1:30-2:30", "The derivative of cos t is minus sine t and that of sine x is cos x. The product is minus cos x times sine of sine x.",
         r"$\frac{dy}{dx} = -\sin t \cdot \cos x = -\cos x \sin(\sin x)$"),
    ],
    [r"$\frac{d}{dt}\cos t = -\sin t$"],
    [("0:30", r"In $\cos(\sin x)$, what are the inner and outer functions?", "Inner sine, outer cosine."),
     ("1:30", r"Give $\frac{dy}{dt}$ and $\frac{dt}{dx}$.", r"$-\sin t$ and $\cos x$.")],
    "Keep the inner function inside the derivative of the outer one and multiply by the inner derivative.", 2.5,
    [(r"Differentiate $\sin(\cos x)$.", r"$-\sin x \cos(\cos x)$"),
     (r"Differentiate $\cos(\tan x)$.", r"$-\sec^2 x \sin(\tan x)$")],
    "Applies the chain rule to a cosine of a sine.",
)

Q324 = solved(
    "C5-V354", "Exercise 5.2 Q3", "Derivative of a sine of a linear expression", "122",
    "Differentiate a sine of a linear expression with constants.",
    [
        ("0:00-0:30", "Differentiate sine of a x plus b with respect to x, where a and b are constants. Try it.", r"$y = \sin(ax + b)$"),
        ("0:30-1:00", "Let t be a x plus b, so that y is sine t.", r"$t = ax + b$, $y = \sin t$."),
        ("1:00-1:30", "Remember that b is a constant and a is a constant multiplier.", r"$\frac{dt}{dx}$ blank."),
        ("1:30-2:30", "The derivative of t is a. The derivative of y with respect to t is cos t. So the derivative is a cos of a x plus b.",
         r"$\frac{dy}{dx} = \cos t \cdot a = a \cos(ax + b)$"),
    ],
    [r"$\frac{d}{dx} \sin(ax + b) = a \cos(ax + b)$"],
    [("0:30", "Choose the inner variable.", r"$t = ax + b$"),
     ("1:30", r"What is $\frac{dt}{dx}$?", r"$a$")],
    "A linear inside contributes its coefficient of x as a factor.", 2.5,
    [(r"Differentiate $\sin(7x - 2)$.", r"$7 \cos(7x - 2)$"),
     (r"Differentiate $\cos(ax + b)$.", r"$-a \sin(ax + b)$")],
    "Differentiates a sine of a general linear expression.",
)

Q325 = solved(
    "C5-V355", "Exercise 5.2 Q4", "A chain of three layers with secant, tangent and a root", "122",
    "Differentiate a composite of three functions.",
    [
        ("0:00-0:40", "Differentiate secant of tan of root x with respect to x. Count the layers before you start.",
         r"$y = \sec(\tan(\sqrt{x}))$, $x > 0$."),
        ("0:40-1:30", "From the inside: first the square root, then the tangent, then the secant. Call them t, s and y.",
         r"$t = \sqrt{x}$, $s = \tan t$, $y = \sec s$."),
        ("1:30-2:20", "Differentiate each layer with respect to its own variable.",
         r"$\frac{dy}{ds}$, $\frac{ds}{dt}$, $\frac{dt}{dx}$ blank."),
        ("2:20-3:30", "We get secant s tan s, then secant squared t, then one over two root x. Multiply and put x back everywhere. This holds for positive x where both trigonometric expressions are defined.",
         r"$\frac{dy}{dx} = \frac{\sec(\tan\sqrt{x}) \tan(\tan\sqrt{x}) \sec^2\sqrt{x}}{2\sqrt{x}}$"),
    ],
    [r"$\frac{dy}{dx} = \frac{dy}{ds} \cdot \frac{ds}{dt} \cdot \frac{dt}{dx}$"],
    [("0:40", r"List the layers of $\sec(\tan(\sqrt{x}))$ from the inside out.", "Square root, then tangent, then secant."),
     ("2:20", r"Give $\frac{dy}{ds}$, $\frac{ds}{dt}$ and $\frac{dt}{dx}$.",
      r"$\sec s \tan s$, $\sec^{2} t$ and $\frac{1}{2\sqrt{x}}$.")],
    "Three layers give three factors, each evaluated at what lies inside it.", 3.5,
    [(r"Differentiate $\sec 5x$.", r"$5 \sec 5x \tan 5x$"),
     (r"Differentiate $\tan \sqrt{x}$ for $x > 0$.", r"$\frac{\sec^2 \sqrt{x}}{2\sqrt{x}}$")],
    "Names the three layers and multiplies their derivatives.",
)

Q326 = solved(
    "C5-V356", "Exercise 5.2 Q5", "Quotient of a sine and a cosine of linear expressions", "122",
    "Combine the quotient rule with the chain rule.",
    [
        ("0:00-0:40", "Differentiate sine of a x plus b over cos of c x plus d. Plan which rule comes first.",
         r"$y = \frac{\sin(ax + b)}{\cos(cx + d)}$"),
        ("0:40-1:30", "The outer structure is a quotient. Take u as the sine and v as the cosine.",
         r"$u = \sin(ax + b)$, $v = \cos(cx + d)$, $y' = \frac{u'v - uv'}{v^2}$."),
        ("1:30-2:20", "Each of u and v needs the chain rule. Find u dash and v dash.", r"$u' = $ blank, $v' = $ blank."),
        ("2:20-3:30", "u dash is a cos of a x plus b and v dash is minus c sine of c x plus d. The two minus signs give a plus in the numerator. The result holds wherever cos of c x plus d is not zero.",
         r"$\frac{dy}{dx} = \frac{a \cos(ax + b) \cos(cx + d) + c \sin(ax + b) \sin(cx + d)}{\cos^2(cx + d)}$"),
    ],
    [r"$\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$"],
    [("0:40", "Which rule applies to the outermost structure?", "The quotient rule."),
     ("2:20", r"Find $u'$ and $v'$.", r"$u' = a \cos(ax + b)$, $v' = -c \sin(cx + d)$.")],
    "Apply the quotient rule outside and the chain rule inside, watching the signs.", 3.5,
    [(r"Differentiate $\frac{\sin 2x}{\cos 3x}$.", r"$\frac{2 \cos 2x \cos 3x + 3 \sin 2x \sin 3x}{\cos^2 3x}$"),
     (r"Differentiate $\frac{x}{\cos 2x}$.", r"$\frac{\cos 2x + 2x \sin 2x}{\cos^2 2x}$")],
    "Differentiates a quotient of two trigonometric functions of linear expressions.",
)

Q327 = solved(
    "C5-V357", "Exercise 5.2 Q6", "Product of a cosine of a cube and a squared sine", "122",
    "Combine the product rule with chains of two and three layers.",
    [
        ("0:00-0:40", "Differentiate cos x cubed times sine squared of x to the fifth. Decide the first rule you will use.",
         r"$y = \cos x^3 \cdot \sin^2(x^5)$"),
        ("0:40-1:30", "It is a product. Let u be cos x cubed and v be sine squared of x to the fifth. u is a composite of two layers, so u dash is minus three x squared sine x cubed.",
         r"$u = \cos x^3$, $v = \sin^2(x^5)$; $u' = -3x^2 \sin x^3$."),
        ("1:30-2:00", "v has three layers: the square, the sine and the fifth power. Differentiate it yourself.",
         r"$v = (\sin(x^5))^2$; $v' = $ blank."),
        ("2:00-3:00", "v dash is two sine x to the fifth, times cos x to the fifth, times five x to the fourth. Now assemble u dash v plus u v dash. What do you get?",
         r"$v' = 10x^4 \sin x^5 \cos x^5$; $y' = u'v + uv'$ left to complete."),
        ("3:00-4:00", "The derivative is ten x to the fourth sine x to the fifth cos x to the fifth cos x cubed, minus three x squared sine x cubed sine squared x to the fifth.",
         r"$y' = 10x^4 \sin x^5 \cos x^5 \cos x^3 - 3x^2 \sin x^3 \sin^2 x^5$"),
    ],
    [r"$(uv)' = u'v + uv'$"],
    [("0:40", r"Which rule comes first, and what are $u$ and $v$?", r"Product rule with $u = \cos x^3$ and $v = \sin^2(x^5)$."),
     ("2:00", r"Differentiate $\sin^2(x^5)$ layer by layer.", r"$10x^4 \sin x^5 \cos x^5$"),
     ("3:00", r"Assemble $u'v + uv'$.", r"$10x^4 \sin x^5 \cos x^5 \cos x^3 - 3x^2 \sin x^3 \sin^2 x^5$")],
    "Use the product rule first, then peel each factor.", 4,
    [(r"Differentiate $\sin^2 3x$.", r"$6 \sin 3x \cos 3x$"),
     (r"Differentiate $x^2 \cos(x^3)$.", r"$2x \cos x^3 - 3x^4 \sin x^3$")],
    "Differentiates a product in which one factor needs a three layer chain.",
)

Q328 = solved(
    "C5-V358", "Exercise 5.2 Q7", "Square root of a cotangent of a square", "122",
    "Differentiate a root of a trigonometric function of a square.",
    [
        ("0:00-0:40", "Differentiate two root cot of x squared. Identify the layers first.",
         r"$y = 2\sqrt{\cot(x^2)}$, where $\cot(x^2) > 0$."),
        ("0:40-1:30", "Inside is x squared, then the cotangent, and outside two times a square root. Name them t, s and y.",
         r"$t = x^2$, $s = \cot t$, $y = 2\sqrt{s}$."),
        ("1:30-2:20", "Differentiate each layer. Remember that the derivative of cot carries a minus sign.",
         r"$\frac{dy}{ds}$, $\frac{ds}{dt}$, $\frac{dt}{dx}$ blank."),
        ("2:20-3:30", "They are one over root s, minus cosec squared t, and two x. So the derivative is minus two x cosec squared of x squared over root cot of x squared.",
         r"$\frac{dy}{dx} = -\frac{2x \operatorname{cosec}^2(x^2)}{\sqrt{\cot(x^2)}}$"),
    ],
    [r"$\frac{d}{ds}(2\sqrt{s}) = \frac{1}{\sqrt{s}}$", r"$\frac{d}{dt}\cot t = -\operatorname{cosec}^{2} t$"],
    [("0:40", r"List the layers of $2\sqrt{\cot(x^2)}$ from the inside out.", "The square, the cotangent, and twice the square root."),
     ("2:20", r"Give the three derivatives.", r"$\frac{1}{\sqrt{s}}$, $-\operatorname{cosec}^{2} t$ and $2x$.")],
    "The factor 2 cancels with the one half from the square root.", 3.5,
    [(r"Differentiate $\sqrt{\sin 2x}$, where $\sin 2x > 0$.", r"$\frac{\cos 2x}{\sqrt{\sin 2x}}$"),
     (r"Differentiate $\cot 3x$.", r"$-3 \operatorname{cosec}^2 3x$")],
    "Differentiates twice the square root of a cotangent of a square.",
)

Q329 = solved(
    "C5-V359", "Exercise 5.2 Q8", "Cosine of a square root", "122",
    "Differentiate a cosine of a square root.",
    [
        ("0:00-0:30", "Differentiate cos of root x with respect to x. Try it first.", r"$y = \cos(\sqrt{x})$, $x > 0$."),
        ("0:30-1:00", "Let t be root x, so that y is cos t.", r"$t = \sqrt{x}$, $y = \cos t$."),
        ("1:00-1:30", "Write the derivative of each layer. The square root is the power one half.", r"$\frac{dy}{dt}$, $\frac{dt}{dx}$ blank."),
        ("1:30-2:30", "They are minus sine t and one over two root x. So the derivative is minus sine root x over two root x, for positive x.",
         r"$\frac{dy}{dx} = -\frac{\sin\sqrt{x}}{2\sqrt{x}}$"),
    ],
    [r"$\frac{d}{dx}\sqrt{x} = \frac{1}{2\sqrt{x}}$"],
    [("0:30", "Which function is the inner one?", "The square root."),
     ("1:30", r"Give $\frac{dy}{dt}$ and $\frac{dt}{dx}$.", r"$-\sin t$ and $\frac{1}{2\sqrt{x}}$.")],
    "The inner square root contributes one over twice itself.", 2.5,
    [(r"Differentiate $\sin \sqrt{x}$ for $x > 0$.", r"$\frac{\cos \sqrt{x}}{2\sqrt{x}}$"),
     (r"Differentiate $\cos(2\sqrt{x})$ for $x > 0$.", r"$-\frac{\sin(2\sqrt{x})}{\sqrt{x}}$")],
    "Applies the chain rule to a cosine of a square root.",
)

Q330 = solved(
    "C5-V360", "Exercise 5.2 Q9", "A modulus function is not differentiable at its corner", "122",
    "Prove non differentiability from the one sided derivatives.",
    [
        ("0:00-0:35", "Prove that the modulus of x minus one is not differentiable at x equal to one. Think about what you must compare.",
         r"$f(x) = |x - 1|$, $x \in \mathbb{R}$; point $x = 1$."),
        ("0:35-1:25", "At one the value is zero. So the difference quotient is modulus h over h.",
         r"$\frac{f(1 + h) - f(1)}{h} = \frac{|h|}{h}$"),
        ("1:25-1:55", "The modulus behaves differently for the two signs of h. Compute each one sided limit.",
         r"$\lim_{h \to 0^-}$ and $\lim_{h \to 0^+}$ with blanks."),
        ("1:55-3:00", "From the left the limit is minus one and from the right it is one. They are not equal, so the limit does not exist. Therefore f is not differentiable at one, although it is continuous there.",
         r"$-1 \neq 1$, so $f'(1)$ does not exist."),
    ],
    [r"$\frac{f(1 + h) - f(1)}{h} = \frac{|h|}{h}$"],
    [("0:35", r"Write the difference quotient of $f$ at $1$.", r"$\frac{|h|}{h}$"),
     ("1:55", "Find the left hand and right hand limits of the quotient.", r"$-1$ and $1$.")],
    "Unequal one sided derivatives mean there is no derivative.", 3,
    [(r"What is the left hand derivative of $|x - 6|$ at $6$?", r"$-1$"),
     (r"What is the right hand derivative of $|2x + 8|$ at $-4$?", r"$2$"),
     (r"Find the derivative of $|x - 1|$ at $x = 4$.", r"$1$")],
    "Computes both one sided derivatives of a shifted modulus at its corner.",
)

Q331 = solved(
    "C5-V361", "Exercise 5.2 Q10", "The greatest integer function is not differentiable at 1 and 2", "122",
    "Prove non differentiability at the jumps of the greatest integer function.",
    [
        ("0:00-0:40", "Prove that the greatest integer function on the interval from zero to three is not differentiable at one and at two. Try it before watching on.",
         r"$f(x) = [x]$, $0 < x < 3$; points $x = 1$ and $x = 2$."),
        ("0:40-1:30", "At one the value is one. For a small negative h the number one plus h lies just below one, so its greatest integer is zero. The left quotient is minus one over h.",
         r"$f(1) = 1$; for $-1 < h < 0$: $\frac{f(1 + h) - f(1)}{h} = \frac{0 - 1}{h} = -\frac{1}{h}$."),
        ("1:30-2:15", "Look at what happens to this expression as h comes up to zero from below.",
         r"$\lim_{h \to 0^-} \left(-\frac{1}{h}\right)$ with a question mark."),
        ("2:15-3:30", "It grows without bound, so there is no finite left hand derivative at one. At two the same happens: just below two the value is one, so the left quotient is again minus one over h. So f is not differentiable at one or at two. It is not even continuous there.",
         r"$f'(1)$ and $f'(2)$ do not exist; the step graph with jumps at $1$ and $2$."),
    ],
    [r"$\frac{f(1 + h) - f(1)}{h} = -\frac{1}{h}$ for $-1 < h < 0$"],
    [("0:40", r"What are $f(1)$ and $f(1 + h)$ for a small negative $h$?", r"$f(1) = 1$ and $f(1 + h) = 0$."),
     ("2:15", r"What happens to $-\frac{1}{h}$ as $h \to 0^-$?", "It grows without bound.")],
    "At a jump the quotient from one side is unbounded, so there is no derivative.", 3.5,
    [(r"What is the derivative of $[x]$ at $x = 1.5$?", r"$0$"),
     (r"Is $[x]$ differentiable at $x = 5$? Answer yes or no.", "No."),
     (r"For $f(x) = [x]$, compute $\frac{f(3 + h) - f(3)}{h}$ at $h = -0.1$.", r"$10$")],
    "Shows that the left hand quotient is unbounded at both integers.",
)

# ------------------------------------------------------------------ questions
QUESTIONS = [

    q(qid="eg21", kind="example", page=121, level="easy", video=Q321,
      question=r"Find the derivative of the function given by $f(x) = \sin(x^2)$.",
      steps=[r"The function is a composite of two functions: if $t = u(x) = x^2$ and $v(t) = \sin t$, then $f(x) = (v \circ u)(x) = v(u(x)) = v(x^2) = \sin x^2$.",
             r"Put $t = u(x) = x^2$. Then $\frac{dv}{dt} = \cos t$ and $\frac{dt}{dx} = 2x$ exist.",
             r"By the chain rule, $\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx} = \cos t \cdot 2x$.",
             r"Expressing the result only in terms of $x$: $\frac{df}{dx} = 2x \cos x^2$."],
      answer=r"$\frac{df}{dx} = 2x \cos x^2$",
      verify=["eq(diff(sin(x**2), x), 2*x*cos(x**2))"]),

    q(qid="ex5.2.q1", kind="exercise", page=122, level="easy", assign="c", video=Q322,
      question=D_INSTR + "\n" r"$\sin(x^2 + 5)$",
      steps=[r"Let $y = \sin t$ with $t = x^2 + 5$.",
             r"$\frac{dy}{dt} = \cos t$ and $\frac{dt}{dx} = 2x$.",
             r"By the chain rule, $\frac{dy}{dx} = \cos t \cdot 2x$."],
      answer=r"$2x \cos(x^2 + 5)$",
      verify=["eq(diff(sin(x**2 + 5), x), 2*x*cos(x**2 + 5))"]),

    q(qid="ex5.2.q2", kind="exercise", page=122, level="easy", assign="b", video=Q323,
      question=D_INSTR + "\n" r"$\cos(\sin x)$",
      hints=["Which of the two functions is applied last?",
             r"Differentiate the outer function and keep $\sin x$ inside it.",
             "What factor does the inner function contribute?"],
      steps=[r"Let $y = \cos t$ with $t = \sin x$.",
             r"$\frac{dy}{dt} = -\sin t$ and $\frac{dt}{dx} = \cos x$.",
             r"$\frac{dy}{dx} = -\sin t \cdot \cos x = -\sin(\sin x) \cos x$."],
      answer=r"$-\cos x \sin(\sin x)$",
      errors=[(r"$-\sin(\sin x)$", r"Only the outer function has been differentiated. Multiply by $\frac{d}{dx}(\sin x) = \cos x$."),
              (r"$-\sin(\cos x)$", "The derivative of the inner function does not replace the inner expression. Keep $\\sin x$ inside and multiply.")],
      verify=["eq(diff(cos(sin(x)), x), -cos(x)*sin(sin(x)))"]),

    q(qid="ex5.2.q3", kind="exercise", page=122, level="easy", assign="c", video=Q324,
      question=D_INSTR + "\n" r"$\sin(ax + b)$",
      steps=[r"Let $y = \sin t$ with $t = ax + b$, where $a$ and $b$ are constants.",
             r"$\frac{dy}{dt} = \cos t$ and $\frac{dt}{dx} = a$.",
             r"$\frac{dy}{dx} = \cos t \cdot a$."],
      answer=r"$a \cos(ax + b)$",
      verify=["eq(diff(sin(a*x + b), x), a*cos(a*x + b))"]),

    q(qid="ex5.2.q4", kind="exercise", page=122, level="medium", assign="b", video=Q325,
      question=D_INSTR + "\n" r"$\sec(\tan(\sqrt{x}))$",
      hints=[r"Count the layers. Which operation is applied to $x$ first?",
             r"What is the derivative of $\sec s$ with respect to $s$?",
             r"Two more factors are needed: one from the tangent and one from $\sqrt{x}$."],
      steps=[r"Take $x > 0$, with both trigonometric expressions defined. Let $t = \sqrt{x}$, $s = \tan t$ and $y = \sec s$.",
             r"$\frac{dy}{ds} = \sec s \tan s$, $\frac{ds}{dt} = \sec^{2} t$, $\frac{dt}{dx} = \frac{1}{2\sqrt{x}}$.",
             r"$\frac{dy}{dx} = \sec s \tan s \cdot \sec^{2} t \cdot \frac{1}{2\sqrt{x}}$.",
             r"Write everything in terms of $x$."],
      answer=r"$\frac{\sec(\tan\sqrt{x}) \tan(\tan\sqrt{x}) \sec^2\sqrt{x}}{2\sqrt{x}}$",
      errors=[(r"$\sec(\tan\sqrt{x}) \tan(\tan\sqrt{x})$", "Only the outermost layer has been differentiated. The tangent and the square root each give a factor."),
              (r"The last factor written as $\frac{1}{\sqrt{x}}$", r"$\frac{d}{dx}(\sqrt{x}) = \frac{1}{2\sqrt{x}}$.")],
      verify=["eq(diff(sec(tan(sqrt(x))), x), sec(tan(sqrt(x)))*tan(tan(sqrt(x)))*sec(sqrt(x))**2/(2*sqrt(x)))"]),

    q(qid="ex5.2.q5", kind="exercise", page=122, level="medium", assign="b", video=Q326,
      question=D_INSTR + "\n" r"$\frac{\sin(ax + b)}{\cos(cx + d)}$",
      hints=["Which rule handles the outermost structure of this expression?",
             "Differentiate the numerator and the denominator separately, each by the chain rule.",
             "Check the sign that comes from differentiating a cosine before you substitute."],
      steps=[r"Let $u = \sin(ax + b)$ and $v = \cos(cx + d)$, with $\cos(cx + d) \neq 0$.",
             r"By the chain rule, $u' = a \cos(ax + b)$ and $v' = -c \sin(cx + d)$.",
             r"$\frac{dy}{dx} = \frac{u'v - uv'}{v^2} = \frac{a \cos(ax + b) \cos(cx + d) + c \sin(ax + b) \sin(cx + d)}{\cos^2(cx + d)}$.",
             r"This may also be written as $a \cos(ax + b) \sec(cx + d) + c \sin(ax + b) \tan(cx + d) \sec(cx + d)$."],
      answer=r"$a \cos(ax + b) \sec(cx + d) + c \sin(ax + b) \tan(cx + d) \sec(cx + d)$",
      errors=[(r"$\frac{a \cos(ax + b)}{-c \sin(cx + d)}$", "A quotient is not differentiated by differentiating the top and the bottom separately. Use the quotient rule."),
              (r"A minus sign between the two products in the numerator", r"Since $v' = -c \sin(cx + d)$, the term $-uv'$ becomes $+c \sin(ax + b) \sin(cx + d)$.")],
      verify=["eq(diff(sin(a*x + b)/cos(c*x + d), x), (a*cos(a*x + b)*cos(c*x + d) + c*sin(a*x + b)*sin(c*x + d))/cos(c*x + d)**2)",
              "eq(diff(sin(a*x + b)/cos(c*x + d), x), a*cos(a*x + b)*sec(c*x + d) + c*sin(a*x + b)*tan(c*x + d)*sec(c*x + d))"]),

    q(qid="ex5.2.q6", kind="exercise", page=122, level="hard", assign="a", video=Q327,
      question=D_INSTR + "\n" r"$\cos x^3 \cdot \sin^2(x^5)$",
      steps=[r"Let $u = \cos x^3$ and $v = \sin^2(x^5)$.",
             r"$u' = -\sin x^3 \cdot 3x^2$.",
             r"$v' = 2 \sin(x^5) \cdot \cos(x^5) \cdot 5x^4 = 10x^4 \sin x^5 \cos x^5$.",
             r"$\frac{dy}{dx} = u'v + uv' = -3x^2 \sin x^3 \sin^2 x^5 + 10x^4 \sin x^5 \cos x^5 \cos x^3$."],
      answer=r"$10x^4 \sin x^5 \cos x^5 \cos x^3 - 3x^2 \sin x^3 \sin^2 x^5$",
      verify=["eq(diff(cos(x**3)*sin(x**5)**2, x), 10*x**4*sin(x**5)*cos(x**5)*cos(x**3) - 3*x**2*sin(x**3)*sin(x**5)**2)"]),

    q(qid="ex5.2.q7", kind="exercise", page=122, level="medium", assign="b", video=Q328,
      question=D_INSTR + "\n" r"$2\sqrt{\cot(x^2)}$",
      hints=["Write the square root as a power and list the three layers.",
             r"What is the derivative of $\cot t$, including its sign?",
             r"Do not forget the factor contributed by $x^2$."],
      steps=[r"Take values of $x$ with $\cot(x^2) > 0$. Write $y = 2(\cot x^2)^{\frac{1}{2}}$.",
             r"$\frac{dy}{dx} = 2 \cdot \frac{1}{2} (\cot x^2)^{-\frac{1}{2}} \cdot \frac{d}{dx}(\cot x^2)$.",
             r"$\frac{d}{dx}(\cot x^2) = -\operatorname{cosec}^2(x^2) \cdot 2x$.",
             r"$\frac{dy}{dx} = -\frac{2x \operatorname{cosec}^2(x^2)}{\sqrt{\cot(x^2)}}$.",
             r"Another form: where $\sin(x^2) > 0$ this equals $-\frac{2\sqrt{2}x}{\sin(x^2) \sqrt{\sin(2x^2)}}$. Where $\sin(x^2) < 0$ that second form has the wrong sign, while the cosecant form still holds."],
      answer=r"$-\frac{2x \operatorname{cosec}^2(x^2)}{\sqrt{\cot(x^2)}}$",
      errors=[(r"$-\frac{\operatorname{cosec}^2(x^2)}{\sqrt{\cot(x^2)}}$", r"The factor $2x$ from the innermost function $x^2$ is missing."),
              (r"$\frac{2x \operatorname{cosec}^2(x^2)}{\sqrt{\cot(x^2)}}$", r"The derivative of $\cot t$ is $-\operatorname{cosec}^{2} t$, so the result is negative.")],
      verify=["eq(diff(2*sqrt(cot(x**2)), x), -2*x*csc(x**2)**2/sqrt(cot(x**2)))",
              "Abs(N((-2*x*csc(x**2)**2/sqrt(cot(x**2)) + 2*sqrt(2)*x/(sin(x**2)*sqrt(sin(2*x**2)))).subs(x, R(1, 2)), 30)) < R(1, 10**20)",
              "Abs(N((-2*x*csc(x**2)**2/sqrt(cot(x**2)) - 2*sqrt(2)*x/(sin(x**2)*sqrt(sin(2*x**2)))).subs(x, 2), 30)) < R(1, 10**20)"]),

    q(qid="ex5.2.q8", kind="exercise", page=122, level="easy", assign="c", video=Q329,
      question=D_INSTR + "\n" r"$\cos(\sqrt{x})$",
      steps=[r"Take $x > 0$. Let $y = \cos t$ with $t = \sqrt{x}$.",
             r"$\frac{dy}{dt} = -\sin t$ and $\frac{dt}{dx} = \frac{1}{2\sqrt{x}}$.",
             r"$\frac{dy}{dx} = -\sin t \cdot \frac{1}{2\sqrt{x}}$."],
      answer=r"$-\frac{\sin\sqrt{x}}{2\sqrt{x}}$",
      verify=["eq(diff(cos(sqrt(x)), x), -sin(sqrt(x))/(2*sqrt(x)))"]),

    q(qid="ex5.2.q9", kind="exercise", page=122, level="medium", assign="b", video=Q330, s_diagram=D_Q9,
      question=r"Prove that the function $f$ given by" "\n"
               r"$f(x) = |x - 1|$, $x \in \mathbb{R}$" "\n"
               r"is not differentiable at $x = 1$.",
      hints=[r"Write the difference quotient of $f$ at $1$.",
             r"Simplify it separately for $h < 0$ and for $h > 0$.",
             "What must be true of the two one sided limits if the derivative exists?"],
      steps=[r"$f(1) = 0$, so $\frac{f(1 + h) - f(1)}{h} = \frac{|h|}{h}$.",
             r"Left hand limit: $\lim_{h \to 0^-} \frac{|h|}{h} = \lim_{h \to 0^-} \frac{-h}{h} = -1$.",
             r"Right hand limit: $\lim_{h \to 0^+} \frac{|h|}{h} = \lim_{h \to 0^+} \frac{h}{h} = 1$.",
             r"The two limits are not equal, so $\lim_{h \to 0} \frac{f(1 + h) - f(1)}{h}$ does not exist."],
      answer=r"The left hand derivative at $1$ is $-1$ and the right hand derivative is $1$, so $f$ is not differentiable at $x = 1$.",
      errors=[(r"$f$ is not continuous at $1$, so it is not differentiable", "The function is continuous at $1$. It fails to be differentiable because the one sided derivatives differ."),
              (r"Both one sided limits are $1$, since $|h|$ is positive", r"The numerator $|h|$ is positive but the denominator $h$ keeps its sign, so for $h < 0$ the quotient is $-1$.")],
      verify=["limit((Abs(1 + h - 1) - 0)/h, h, 0, '-') == -1", "limit((Abs(1 + h - 1) - 0)/h, h, 0, '+') == 1"]),

    q(qid="ex5.2.q10", kind="exercise", page=122, level="hard", assign="a", video=Q331, s_diagram=D_Q10,
      question=r"Prove that the greatest integer function defined by" "\n"
               r"$f(x) = [x]$, $0 < x < 3$" "\n"
               r"is not differentiable at $x = 1$ and $x = 2$.",
      steps=[r"At $x = 1$: $f(1) = 1$. For $-1 < h < 0$, $f(1 + h) = 0$, so $\frac{f(1 + h) - f(1)}{h} = -\frac{1}{h}$.",
             r"As $h \to 0^-$, $-\frac{1}{h}$ increases without bound, so the left hand derivative at $1$ is not finite. Hence $f$ is not differentiable at $1$.",
             r"For comparison, for $0 < h < 1$, $f(1 + h) = 1$ and the quotient is $0$.",
             r"At $x = 2$: $f(2) = 2$. For $-1 < h < 0$, $f(2 + h) = 1$, so the quotient is again $-\frac{1}{h}$, which is not bounded as $h \to 0^-$. Hence $f$ is not differentiable at $2$.",
             r"The same conclusion follows because $f$ is not continuous at $1$ and at $2$, and every differentiable function is continuous."],
      answer=r"At $x = 1$ and at $x = 2$ the left hand limit of the difference quotient is not finite (the right hand limit is $0$), so $f$ is not differentiable at these points.",
      verify=["limit((floor(1 + h) - floor(1))/h, h, 0, '-') == oo", "limit((floor(1 + h) - floor(1))/h, h, 0, '+') == 0",
              "limit((floor(2 + h) - floor(2))/h, h, 0, '-') == oo", "limit((floor(2 + h) - floor(2))/h, h, 0, '+') == 0"]),
]

# ------------------------------------------------------------------ diagram decisions
_NONE_DIFF = ("none", "none", "LATEX_ARITHMETIC: a differentiation carried out entirely in symbols.")
DECISIONS = {
    "eg21": _NONE_DIFF, "ex5.2.q1": _NONE_DIFF, "ex5.2.q2": _NONE_DIFF, "ex5.2.q3": _NONE_DIFF,
    "ex5.2.q4": _NONE_DIFF, "ex5.2.q5": _NONE_DIFF, "ex5.2.q6": _NONE_DIFF, "ex5.2.q7": _NONE_DIFF,
    "ex5.2.q8": _NONE_DIFF,
    "ex5.2.q9": ("none", "optional", "GRAPH_CHART: a sketch of the corner supports the one sided limits, which already prove the result."),
    "ex5.2.q10": ("none", "optional", "GRAPH_CHART: a sketch of the steps shows the jumps at 1 and 2; the limits already prove the result."),
}

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name="The Derivative and Differentiability", sections=["5.3"],
        objective="Define the derivative as a limit and decide when a function is differentiable.",
        summary="A numerical exploration of difference quotients, the definition and notation of the derivative, the rules and standard derivatives, and differentiability on points and intervals.",
        concepts=[
            concept(
                name="Watching the Difference Quotient", role="explore", pages="118 to 119", videos=[V301], diagrams=[I301],
                objective="Investigate numerically how a difference quotient behaves as the step shrinks from each side.",
                bloom="Analyse", key_terms=["difference quotient", "rate of change"],
                blocks=[
                    ("hook", "How fast is something changing at one single instant? An instant has no duration. So we measure the average change over a short step, make the step shorter, and watch the numbers."),
                    ("explore", r"Take $f(x) = x^2$ and $g(x) = |x^2 - 9|$ at the point $c = 3$. For each function compute $\frac{f(3 + h) - f(3)}{h}$ and $\frac{g(3 + h) - g(3)}{h}$ for $h = 0.1$, $0.01$, $-0.1$ and $-0.01$." "\n"
                                "Record the four values for each function. Compare what happens for positive and for negative steps."),
                    ("predict", r"Before calculating: both graphs are unbroken at $3$. Will both difference quotients settle to a single number as $h \to 0$? Check: for $f$ the values $6.1$, $6.01$, $5.9$ and $5.99$ close in on $6$ from both sides. For $g$ the values are $6.1$, $6.01$, $-5.9$ and $-5.99$: they close in on $6$ from the right but on $-6$ from the left."),
                    ("text", "A question to carry forward: what could a single rate of change mean at a point where the two sides disagree?"),
                    ("explore", r"Open the tool Continuity and Differentiability Zoom Microscope. Magnify each curve about its marked point, watch the two difference quotients, and then build graphs of your own."),
                ],
            ),
            concept(
                name="The Derivative at a Point and as a Function", role="formalise", pages="118 to 119", videos=[V302],
                diagrams=[I302], refs=["D: derivative"],
                objective="State the definition of the derivative at a point and as a function and use its notations.",
                bloom="Understand", key_terms=["derivative", "differentiation", "difference quotient"],
                blocks=[
                    ("definition", r"Suppose $f$ is a real function and $c$ is a point in its domain. The derivative of $f$ at $c$ is" "\n"
                                   r"$\lim_{h \to 0} \frac{f(c + h) - f(c)}{h}$," "\n"
                                   r"provided this limit exists. It is denoted by $f'(c)$ or by $\frac{d}{dx}(f(x))\Big|_c$."),
                    ("text", "In plain words: the quotient is the average rate of change over a short step, and the derivative is the number that those averages settle on."),
                    ("definition", r"The function defined by $f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$, wherever the limit exists, is defined to be the derivative of $f$."),
                    ("note", r"Notation: the derivative of $f$ is written $f'(x)$ or $\frac{d}{dx}(f(x))$; if $y = f(x)$ it is written $\frac{dy}{dx}$ or $y'$. The process of finding a derivative is called differentiation. To differentiate $f(x)$ with respect to $x$ means to find $f'(x)$."),
                    ("teaching_example", r"Partly worked. Find $f'(x)$ for $f(x) = x^2 + 4x$ from the definition." "\n"
                                         r"Step 1: $f(x + h) = x^2 + 2xh + h^2 + 4x + 4h$." "\n"
                                         r"Step 2: $f(x + h) - f(x) =$ ____." "\n"
                                         r"Step 3: for $h \neq 0$ the quotient is ____." "\n"
                                         r"Step 4: letting $h \to 0$, $f'(x) =$ ____." "\n"
                                         r"Check: $2xh + h^2 + 4h$; $2x + h + 4$; $2x + 4$."),
                    ("watch_for", r"Never put $h = 0$ into the quotient. Simplify first with $h \neq 0$, and only then take the limit."),
                ],
            ),
            concept(
                name="Rules and Standard Derivatives", role="recall", pages="119", videos=[V303], diagrams=[I303],
                objective="Apply the sum, product and quotient rules together with the standard derivatives.", bloom="Apply",
                refs=["P: rules and standard derivatives"],
                key_terms=["product rule", "quotient rule", "Leibnitz rule", "standard derivative"],
                blocks=[
                    ("property", r"The algebra of derivatives:" "\n"
                                 r"(1) $(u \pm v)' = u' \pm v'$" "\n"
                                 r"(2) $(uv)' = u'v + uv'$ (the Leibnitz or product rule)" "\n"
                                 r"(3) $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$, wherever $v \neq 0$ (the quotient rule)"),
                    ("formula", r"Standard derivatives:" "\n"
                                r"$\frac{d}{dx}(x^n) = nx^{n - 1}$" "\n"
                                r"$\frac{d}{dx}(\sin x) = \cos x$" "\n"
                                r"$\frac{d}{dx}(\cos x) = -\sin x$" "\n"
                                r"$\frac{d}{dx}(\tan x) = \sec^2 x$"),
                    ("text", r"An example of the product rule: $\frac{d}{dx}(x^3 \sin x) = 3x^2 \sin x + x^3 \cos x$."),
                    ("teaching_example", r"Partly worked. Use the quotient rule on $\sec x = \frac{1}{\cos x}$." "\n"
                                         r"Step 1: take $u = 1$ and $v = \cos x$, so $u' = 0$ and $v' =$ ____." "\n"
                                         r"Step 2: $\left(\frac{u}{v}\right)' = \frac{0 \cdot \cos x - 1 \cdot (-\sin x)}{\cos^2 x} =$ ____." "\n"
                                         r"Step 3: in terms of secant and tangent this is ____." "\n"
                                         r"Check: $-\sin x$; $\frac{\sin x}{\cos^2 x}$; $\sec x \tan x$."),
                    ("text", r"The same method gives $\frac{d}{dx}(\cot x) = -\operatorname{cosec}^2 x$ and $\frac{d}{dx}(\operatorname{cosec} x) = -\operatorname{cosec} x \cot x$."),
                    ("watch_for", r"The derivative of a product is not the product of the derivatives. For $x \cdot x = x^2$ the derivative is $2x$, not $1 \cdot 1 = 1$."),
                ],
            ),
            concept(
                name="Differentiable at a Point and on an Interval", role="understand", pages="119", videos=[V304],
                diagrams=[I304], refs=["D: differentiability"],
                objective="Decide whether a function is differentiable at a point or on an interval by comparing one sided derivatives.",
                bloom="Analyse", key_terms=["differentiable", "left hand derivative", "right hand derivative"],
                blocks=[
                    ("definition", r"If $\lim_{h \to 0} \frac{f(c + h) - f(c)}{h}$ does not exist, we say that $f$ is not differentiable at $c$. In other words, $f$ is differentiable at a point $c$ in its domain if both" "\n"
                                   r"$\lim_{h \to 0^-} \frac{f(c + h) - f(c)}{h}$ and $\lim_{h \to 0^+} \frac{f(c + h) - f(c)}{h}$" "\n"
                                   "are finite and equal."),
                    ("text", "These two limits are called the left hand derivative and the right hand derivative of the function at the point."),
                    ("definition", r"A function is differentiable in an interval $[a, b]$ if it is differentiable at every point of $[a, b]$. At the end point $a$ we take the right hand derivative, and at the end point $b$ the left hand derivative. A function is differentiable in an interval $(a, b)$ if it is differentiable at every point of $(a, b)$."),
                    ("explore", r"Let $u(x) = x^2$ for $x \le 1$ and $u(x) = 2x - 1$ for $x > 1$. The formula changes at $1$. Do you expect $u$ to be differentiable there? Test both sides."),
                    ("text", r"Solve it. $u(1) = 1$. From the left, $\frac{(1 + h)^2 - 1}{h} = 2 + h \to 2$. From the right, $\frac{2(1 + h) - 1 - 1}{h} = 2$. Both are finite and equal, so $u'(1) = 2$."),
                    ("teaching_example", r"Partly worked. Let $w(x) = x^2$ for $x \le 1$ and $w(x) = x$ for $x > 1$, so $w(1) = 1$." "\n"
                                         r"Step 1: the left hand derivative is $\lim_{h \to 0^-} \frac{(1 + h)^2 - 1}{h} =$ ____." "\n"
                                         r"Step 2: the right hand derivative is $\lim_{h \to 0^+} \frac{(1 + h) - 1}{h} =$ ____." "\n"
                                         r"Conclusion: at $1$ the function $w$ is ____." "\n"
                                         r"Check: $2$; $1$; not differentiable."),
                    ("watch_for", "A change of formula alone decides nothing. The two one sided derivatives must be computed and compared."),
                ],
            ),
        ],
    ),
    topic(
        name="Differentiable Implies Continuous", sections=["5.3"],
        objective="Prove that differentiability implies continuity and show that the converse is false.",
        summary="The theorem and its proof, its corollary, and the modulus function as a counter example to the converse.",
        concepts=[
            concept(
                name="Differentiability Forces Continuity", role="derive", pages="120", videos=[V305], diagrams=[I305],
                objective="Prove that a function differentiable at a point is continuous there, with a reason for each step.",
                bloom="Understand", refs=["Theorem 3", "Proof: Theorem 3", "Corollary 1"],
                key_terms=["differentiability", "continuity", "corollary"],
                blocks=[
                    ("theorem", r"Theorem 3. If a function $f$ is differentiable at a point $c$, then it is also continuous at that point."),
                    ("proof", r"Since $f$ is differentiable at $c$, we have" "\n"
                              r"$\lim_{x \to c} \frac{f(x) - f(c)}{x - c} = f'(c)$." "\n"
                              r"(This is the definition of $f'(c)$ with $x = c + h$.) But for $x \neq c$ we may multiply and divide by $x - c$:" "\n"
                              r"$f(x) - f(c) = \frac{f(x) - f(c)}{x - c} \cdot (x - c)$."),
                    ("proof", r"Therefore $\lim_{x \to c} [f(x) - f(c)] = \lim_{x \to c} \left[\frac{f(x) - f(c)}{x - c} \cdot (x - c)\right]$," "\n"
                              r"or $\lim_{x \to c} [f(x)] - \lim_{x \to c} [f(c)] = \lim_{x \to c} \left[\frac{f(x) - f(c)}{x - c}\right] \cdot \lim_{x \to c} [(x - c)]$" "\n"
                              r"$= f'(c) \cdot 0 = 0$." "\n"
                              r"The product may be split because both limits on the right exist."),
                    ("proof", r"So $\lim_{x \to c} f(x) = f(c)$. Hence $f$ is continuous at $x = c$."),
                    ("theorem", "Corollary 1. Every differentiable function is continuous."),
                    ("remark", "Read the theorem backwards: if a function is not continuous at a point, then it cannot be differentiable there. This gives a quick test for failure."),
                    ("predict", r"Where does the proof use that $f'(c)$ is a finite number? Check: in the product $f'(c) \cdot 0 = 0$. If the quotient grew without bound, the limit of the product could not be split, and the product of a very large factor with a very small one need not tend to $0$."),
                ],
            ),
            concept(
                name="Continuous Yet Not Differentiable", role="derive", pages="120", videos=[V306], diagrams=[I306],
                objective="Show that the converse of the theorem fails by using the modulus function at zero.", bloom="Analyse",
                refs=["Proof: modulus not differentiable at 0"], misconceptions=["MC5"],
                key_terms=["converse", "modulus function", "corner"],
                blocks=[
                    ("text", r"The converse of the theorem is not true. We have seen that $f(x) = |x|$ is a continuous function. Now test whether it has a derivative at $0$."),
                    ("proof", r"Left hand limit: for $h < 0$, $f(0 + h) - f(0) = -h$, so" "\n"
                              r"$\lim_{h \to 0^-} \frac{f(0 + h) - f(0)}{h} = \lim_{h \to 0^-} \frac{-h}{h} = -1$."),
                    ("proof", r"Right hand limit: for $h > 0$, $f(0 + h) - f(0) = h$, so" "\n"
                              r"$\lim_{h \to 0^+} \frac{f(0 + h) - f(0)}{h} = \lim_{h \to 0^+} \frac{h}{h} = 1$."),
                    ("proof", r"The left hand and right hand limits at $0$ are not equal. So $\lim_{h \to 0} \frac{f(0 + h) - f(0)}{h}$ does not exist, and $f$ is not differentiable at $0$. Thus $f$ is not a differentiable function."),
                    ("note", "On the graph this is a sharp corner: the curve is unbroken, but the two sides arrive with different slopes."),
                    ("watch_for", r"Mistake: every continuous function is differentiable. Counter example: $f(x) = |x + 4|$ is continuous at $-4$, but the one sided derivatives there are $-1$ and $1$."),
                ],
            ),
        ],
    ),
    topic(
        name="The Chain Rule", sections=["5.3.1"],
        objective="Differentiate composite functions by multiplying the derivatives of their layers.",
        summary="A cube differentiated in two ways, the chain rule for two functions and its extension to three and more.",
        concepts=[
            concept(
                name="One Cube, Two Methods", role="explore", pages="120 to 121", videos=[V307], diagrams=[I307],
                objective="Compare differentiation by expansion with differentiation through an inner variable.",
                bloom="Analyse", refs=["Derivation: composite power example"],
                key_terms=["composite function", "inner variable"],
                blocks=[
                    ("explore", r"We want the derivative of $f(x) = (2x + 1)^3$. One way is to expand it with the binomial theorem and differentiate the polynomial. Do that before reading on."),
                    ("derivation", r"$\frac{d}{dx} f(x) = \frac{d}{dx}\left[(2x + 1)^3\right] = \frac{d}{dx}(8x^3 + 12x^2 + 6x + 1)$" "\n"
                                   r"$= 24x^2 + 24x + 6 = 6(2x + 1)^2$."),
                    ("derivation", r"Now observe that $f(x) = (h \circ g)(x)$, where $g(x) = 2x + 1$ and $h(x) = x^3$. Put $t = g(x) = 2x + 1$. Then $f(x) = h(t) = t^3$. Thus" "\n"
                                   r"$\frac{df}{dx} = 6(2x + 1)^2 = 3(2x + 1)^2 \cdot 2 = 3t^2 \cdot 2 = \frac{dh}{dt} \cdot \frac{dt}{dx}$."),
                    ("text", r"The advantage of this observation is that it simplifies the work for a high power such as $(2x + 1)^{100}$. Expanding that would give $101$ terms; the second way needs only two short derivatives."),
                    ("predict", r"Use the same pattern on $(5x - 2)^4$. What do you expect its derivative to be? Check: $4(5x - 2)^3 \cdot 5 = 20(5x - 2)^3$."),
                    ("explore", r"Open the tool Chain Rule Rate Lines. Nudge $x$, follow the nudge to the inner value $t$ and then to the output, and find at which number the outer rate has to be read."),
                ],
            ),
            concept(
                name="The Chain Rule for Two Functions", role="formalise", pages="121", videos=[V308], diagrams=[I308],
                objective="State the chain rule and use it to differentiate a composite of two functions.", bloom="Apply",
                refs=["Theorem 4"], misconceptions=["MC6"], key_terms=["chain rule", "composite function"],
                blocks=[
                    ("theorem", r"Theorem 4 (Chain Rule). Let $f$ be a real valued function which is a composite of two functions $u$ and $v$; that is, $f = v \circ u$. Suppose $t = u(x)$ and both $\frac{dt}{dx}$ and $\frac{dv}{dt}$ exist. Then" "\n"
                                r"$\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx}$." "\n"
                                "We skip the proof of this theorem."),
                    ("text", "In plain words: differentiate the outer function with the inner expression kept inside it, and then multiply by the derivative of the inner expression."),
                    ("note", r"It is normal practice to express the final result only in terms of $x$."),
                    ("text", r"Example: $f(x) = (x^2 - 3x)^5$. Here $t = x^2 - 3x$ and $v(t) = t^5$. So $\frac{df}{dx} = 5t^4 \cdot (2x - 3) = 5(2x - 3)(x^2 - 3x)^4$."),
                    ("teaching_example", r"Partly worked. Differentiate $\tan(x^3 + 2x)$." "\n"
                                         r"Step 1: put $t = x^3 + 2x$, so $v(t) =$ ____." "\n"
                                         r"Step 2: $\frac{dv}{dt} =$ ____ and $\frac{dt}{dx} =$ ____." "\n"
                                         r"Step 3: $\frac{df}{dx} =$ ____, written in terms of $x$." "\n"
                                         r"Check: $\tan t$; $\sec^{2} t$ and $3x^2 + 2$; $(3x^2 + 2) \sec^2(x^3 + 2x)$."),
                    ("watch_for", r"Mistake: differentiating only the outer function. $\frac{d}{dx}(\sin 4x) = 4 \cos 4x$, not $\cos 4x$. At $x = 0$ the slope is $4$."),
                ],
            ),
            concept(
                name="Chains of Three or More Functions", role="apply", pages="121", videos=[V309], diagrams=[I309],
                objective="Extend the chain rule to a composite of three or more functions.", bloom="Apply",
                refs=["P: chain rule for three functions"], key_terms=["chain rule", "layers"],
                blocks=[
                    ("property", r"The chain rule may be extended. Suppose $f$ is a composite of three functions $u$, $v$ and $w$: $f = (w \circ u) \circ v$. If $t = v(x)$ and $s = u(t)$, then" "\n"
                                 r"$\frac{df}{dx} = \frac{d(w \circ u)}{dt} \cdot \frac{dt}{dx} = \frac{dw}{ds} \cdot \frac{ds}{dt} \cdot \frac{dt}{dx}$," "\n"
                                 "provided all the derivatives in the statement exist."),
                    ("text", "Think of peeling layers. Each layer contributes one factor, from the outermost to the innermost. For more layers, keep multiplying, one factor per layer."),
                    ("text", r"Example: $f(x) = \sin(\cos 3x)$. The layers are $t = 3x$, $s = \cos t$ and $w(s) = \sin s$. So $\frac{df}{dx} = \cos s \cdot (-\sin t) \cdot 3 = -3 \sin 3x \cos(\cos 3x)$."),
                    ("teaching_example", r"Partly worked. Differentiate $\cos^4 2x$." "\n"
                                         r"Step 1: read it as $(\cos 2x)^4$. Put $t = 2x$ and $s = \cos t$, so $w(s) =$ ____." "\n"
                                         r"Step 2: $\frac{dw}{ds} =$ ____, $\frac{ds}{dt} =$ ____, $\frac{dt}{dx} =$ ____." "\n"
                                         r"Step 3: the product, in terms of $x$, is ____." "\n"
                                         r"Check: $s^4$; $4s^3$, $-\sin t$ and $2$; $-8 \cos^3 2x \sin 2x$."),
                    ("remark", "Try to write the rule for a composite of four functions yourself. It has four factors."),
                    ("watch_for", r"$\sin^2 x$, $\sin(x^2)$ and $\sin(\sin x)$ look alike but are layered differently. The outermost layer is the square in the first and a sine in the other two, whose inner layers are $x^2$ and $\sin x$. Decide which operation is performed last before you start."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg21"], summary="Differentiating a composite of two functions by the chain rule."),
    qtopic(group="Exercise 5.2",
           qids=["ex5.2.q1", "ex5.2.q2", "ex5.2.q3", "ex5.2.q4", "ex5.2.q5", "ex5.2.q6", "ex5.2.q7", "ex5.2.q8"],
           summary="Differentiating composite functions built from trigonometric functions, powers and roots."),
    topic(
        name="Where a Derivative Fails to Exist", sections=["5.3"],
        objective="Prove that a function is not differentiable at a given point.",
        summary="Corners with unequal one sided derivatives and jumps where the difference quotient is unbounded.",
        concepts=[
            concept(
                name="Corners and Jumps", role="apply", pages="119 to 122", videos=[V310], diagrams=[I310],
                objective="Prove that a derivative does not exist at a point by a continuity test or by one sided quotients.",
                bloom="Evaluate", key_terms=["corner", "jump", "unbounded quotient"],
                blocks=[
                    ("text", "There are two routes to show that a function is not differentiable at a point.\n"
                             "Route 1: examine the one sided difference quotients. If they have different limits, or one of them has no finite limit, the derivative does not exist.\n"
                             "Route 2: show that the function is not continuous there. Since differentiability implies continuity, it cannot be differentiable."),
                    ("text", r"A corner. Let $p(x) = |2x - 6|$ and look at $3$. Here $p(3) = 0$ and $\frac{p(3 + h) - p(3)}{h} = \frac{|2h|}{h}$. This is $-2$ for $h < 0$ and $2$ for $h > 0$. So $p$ is not differentiable at $3$."),
                    ("teaching_example", r"Partly worked. A jump. Let $q(x) = x$ for $x < 2$ and $q(x) = x + 3$ for $x \ge 2$." "\n"
                                         r"Step 1: $q(2) =$ ____." "\n"
                                         r"Step 2: for $h < 0$, $\frac{q(2 + h) - q(2)}{h} = \frac{h - 3}{h} = 1 - \frac{3}{h}$. As $h \to 0^-$ this ____." "\n"
                                         r"Step 3: for $h > 0$ the quotient equals ____." "\n"
                                         r"Conclusion: at $2$ the function $q$ is ____." "\n"
                                         r"Check: $5$; grows without bound; $1$; not differentiable."),
                    ("watch_for", r"At a jump, do not judge by the slopes of the two pieces. Both pieces of $q$ have slope $1$, yet $q'(2)$ does not exist, because the quotient uses the value $q(2)$."),
                    ("note", "A continuous function can fail to be differentiable at a corner. A function with a break fails automatically."),
                ],
            ),
        ],
    ),
    qtopic(group="Exercise 5.2", qids=["ex5.2.q9", "ex5.2.q10"],
           summary="Proving that a modulus function and the greatest integer function are not differentiable at certain points."),
    topic(
        name="Look Back: Chain Rule", sections=["5.3", "5.3.1"],
        objective="Summarise differentiability and the chain rule and test yourself against two common mistakes.",
        summary="Key results, two common mistakes with counter examples, and a self check.",
        concepts=[
            concept(
                name="Key Ideas on Differentiability", role="reflect", pages="118 to 122", videos=[V311], diagrams=[I311],
                misconceptions=["MC5", "MC6"], key_terms=["derivative", "differentiable", "chain rule"],
                blocks=[
                    ("summary", r"$f'(c) = \lim_{h \to 0} \frac{f(c + h) - f(c)}{h}$, provided the limit exists." "\n"
                                "A function is differentiable at a point when both one sided derivatives are finite and equal.\n"
                                "Every differentiable function is continuous. The converse is false.\n"
                                r"Chain rule: if $f = v \circ u$, $t = u(x)$ and both $\frac{dt}{dx}$ and $\frac{dv}{dt}$ exist, then $\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx}$. Each further layer adds a factor."),
                    ("watch_for", r"Mistake: every continuous function is differentiable." "\n"
                                  r"Counter example: $f(x) = |x + 4|$ is continuous at $-4$, but the one sided derivatives there are $-1$ and $1$."),
                    ("watch_for", r"Mistake: to differentiate a composite function it is enough to differentiate the outer function." "\n"
                                  r"Counter example: $\frac{d}{dx}(\sin 4x) = 4 \cos 4x$, not $\cos 4x$. At $x = 0$ the slope is $4$."),
                    ("checklist", "I can state the definition of the derivative at a point and as a function.\n"
                                  "I can use the sum, product and quotient rules.\n"
                                  "I can prove that a differentiable function is continuous.\n"
                                  "I can differentiate a composite of two or more functions by the chain rule.\n"
                                  "I can prove that a function is not differentiable at a point."),
                ],
            ),
        ],
    ),
]

MODULE = module(
    mid="M3", title="Differentiability and the Chain Rule", short="Chain Rule", sections="5.3, 5.3.1",
    pages="118 to 122",
    summary="The derivative as a limit, differentiability and why it implies continuity but not conversely, and the chain rule for composite functions.",
    objectives=[
        "Define the derivative and differentiability at a point and on an interval.",
        "Prove that differentiability implies continuity.",
        "Show by an example that a continuous function need not be differentiable.",
        "State the chain rule and apply it to composite functions.",
        "Prove that a function is not differentiable at a given point.",
    ],
    success=[
        "I can find a derivative from the definition.",
        "I can prove that differentiability implies continuity.",
        "I can differentiate composite functions with several layers.",
        "I can show where a function has no derivative.",
    ],
    minutes=220,
    recall=[
        (r"What does the theorem on composite functions say about the continuity of $f \circ g$ at $c$?",
         r"If $g$ is continuous at $c$ and $f$ is continuous at $g(c)$, then $f \circ g$ is continuous at $c$.", "previous module"),
        (r"Differentiate $x^5 + \sin x$.", r"$5x^4 + \cos x$", "Class 11"),
        (r"What is $\lim_{h \to 0} \frac{\sin h}{h}$?", r"$1$", "Class 11"),
    ],
    progression={
        "Hook": ("How can a rate of change be measured at a single instant?", "Card Watching the Difference Quotient"),
        "Recall": ("Composite functions, derivatives and limits from earlier work; the rules of differentiation.", "Recall questions; card Rules and Standard Derivatives"),
        "Explore": ("Difference quotients from both sides, and a cube differentiated in two ways.", "Videos C5-V301 and C5-V307"),
        "Understand": ("One sided derivatives and differentiability on intervals.", "Video C5-V304"),
        "Formalise": ("Definition of the derivative and the statement of the chain rule.", "Cards on the derivative and the chain rule"),
        "Derive and Prove": ("Differentiability implies continuity; the modulus counter example.", "Videos C5-V305 and C5-V306"),
        "Apply": ("Chain rule on two and three layers; tests for non differentiability.", "Solved example 21, videos C5-V308 to C5-V310"),
        "Practise": ("Differentiating composites and proving non differentiability.", "Exercise 5.2 questions 1 to 10"),
        "Challenge": ("A product with a three layer factor and the greatest integer proof.", "Exercise 5.2 questions 6 and 10"),
        "Reflect": ("Summary and the two common mistakes with counter examples.", "Look Back card, video C5-V311"),
    },
    misconceptions=["MC5", "MC6"],
    topics=TOPICS,
    questions=QUESTIONS,
    diagram_decisions=DECISIONS,
)
