# -*- coding: utf-8 -*-
"""M6: Logarithmic Differentiation (5.5, pages 130 to 134)."""
from dsl import module, topic, qtopic, concept, q, video, concept_image

SOLVED = "Solved examples and problem-solving methods"
CONCEPT = "Concept explanation"
GRAPHICAL = "Graphical or geometrical visualisation"
PROOF = "Mathematical derivations and proofs"
RECAP = "Concept recap and misconception correction"
NONE = ["none: concept only"]

D_INSTR = r"Differentiate the function given below w.r.t. $x$."
F_INSTR = r"Find $\frac{dy}{dx}$ of the function given below."


def solved(vid, label, concept_text, pages, objective, scenes, equations, pauses, takeaway, minutes,
           post_check, summary, title=None):
    """A question video: same thirteen fields, fixed category."""
    return video(vid=vid, title=title or label, concept=concept_text, pages=pages, objective=objective,
                 category=SOLVED, scenes=scenes, equations=equations, examples=[label], pauses=pauses,
                 takeaway=takeaway, minutes=minutes, post_check=post_check, summary=summary)


def near(f, g, *points):
    """verify: the stated derivative g agrees with the derivative of f at the given points."""
    return ["abs(N((diff(%s, x) - (%s)).subs(x, %s), 30)) < 1e-12" % (f, g, p) for p in points]


# ------------------------------------------------------------------ concept card videos
V601 = video(
    vid="C5-V601", title="A Power that Neither Rule Can Handle",
    concept="A function whose base and exponent both vary", pages="130",
    objective="Test two familiar derivative rules against a numerical slope for a power with a variable base and a variable exponent.",
    category=GRAPHICAL,
    scenes=[
        ("0:00-0:40", "You know how to differentiate x to a fixed power. You can also handle a fixed number raised to x. But what about x raised to x, where the base and the exponent move together?",
         r"Three expressions written side by side: $x^2$, $2^x$, $x^x$, with the moving parts underlined."),
        ("0:40-1:30", "Two guesses suggest themselves. One treats the exponent as if it were fixed. The other treats the base as if it were fixed. Work out what each guess says at x equal to two.",
         r"Guess 1: $x \cdot x^{x - 1}$. Guess 2: $x^x \log x$. A blank value beside each, headed $x = 2$."),
        ("1:30-2:20", "The first guess gives four and the second gives four times log two, about two point seven seven. Now let the numbers judge. Take points just left and just right of two.",
         r"$4$ and $4 \log 2 \approx 2.77$; then $(1.999)^{1.999} \approx 3.993234$ and $(2.001)^{2.001} \approx 4.006779$."),
        ("2:20-2:50", "Before dividing, decide what you expect the slope to be, and compare that with the two guesses.",
         r"$\frac{(2.001)^{2.001} - (1.999)^{1.999}}{0.002} = $ with the value left blank."),
        ("2:50-3:30", "The slope is about six point seven seven. Neither guess is close. Look again: the slope is very nearly the sum of the two guesses. We need a method that lets both parts vary, and explains that sum.",
         r"$\approx 6.77$, then $4 + 2.77 \approx 6.77$ with a question mark."),
    ],
    equations=[r"$y = x^x$, $x > 0$", r"$\frac{(2.001)^{2.001} - (1.999)^{1.999}}{0.002} \approx 6.77$"],
    examples=NONE,
    pauses=[
        ("1:30", r"Find the value of each guess at $x = 2$, using $\log 2 \approx 0.693$.", r"Guess 1 gives $4$; guess 2 gives $4 \log 2 \approx 2.77$."),
        ("2:50", "Divide the difference of the two values by their distance apart. What slope do you get, and how does it compare with the guesses?",
         r"About $6.77$, which is close to the sum of the two guesses and to neither of them."),
    ],
    takeaway="When both base and exponent depend on the variable, neither the power rule nor the exponential rule alone gives the derivative.",
    minutes=3.5,
    post_check=[
        (r"Find the value of $x \cdot x^{x - 1}$ at $x = 3$.", r"$27$"),
        (r"Find the value of $x^x \log x$ at $x = 1$.", r"$0$"),
    ],
    summary="Poses the derivative of x to the x, tests two tempting rules at one point against a difference quotient and finds that the slope is close to the sum of the two guesses.",
)

V602 = video(
    vid="C5-V602", title="Take the Logarithm, Then Differentiate",
    concept="Derivation of the formula of logarithmic differentiation", pages="130",
    objective="Derive the derivative of u(x) raised to v(x) and give the reason for every step.",
    category=PROOF,
    scenes=[
        ("0:00-0:50", "Our target is any function of the form u of x raised to v of x. The trouble is the exponent. A logarithm to base e can bring it down.",
         r"$y = f(x) = [u(x)]^{v(x)}$ with $u(x) > 0$."),
        ("0:50-1:30", "Take the logarithm of both sides. Which law turns the exponent into a factor? Write the new equation yourself.",
         r"$\log y = $ with the right side left blank."),
        ("1:30-2:20", "Log y equals v of x times log u of x. Now both sides are things we know how to differentiate. On the left, y is a function of x, so the chain rule applies.",
         r"$\log y = v(x) \log [u(x)]$; left side: $\frac{d}{dx}(\log y) = \frac{1}{y} \frac{dy}{dx}$."),
        ("2:20-2:50", "The right side is a product of two functions. Differentiate it before I do.",
         r"$\frac{d}{dx}\left(v(x) \log [u(x)]\right) = $ left blank."),
        ("2:50-4:00", "The product rule gives v times u dash over u, plus v dash times log u. Multiply through by y and we are done. This process is called logarithmic differentiation.",
         r"$\frac{1}{y} \frac{dy}{dx} = v(x) \cdot \frac{1}{u(x)} \cdot u'(x) + v'(x) \log [u(x)]$, then $\frac{dy}{dx} = y \left[\frac{v(x)}{u(x)} u'(x) + v'(x) \log [u(x)]\right]$."),
    ],
    equations=[r"$\log y = v(x) \log [u(x)]$",
               r"$\frac{dy}{dx} = y \left[\frac{v(x)}{u(x)} u'(x) + v'(x) \log [u(x)]\right]$"],
    examples=NONE,
    pauses=[
        ("1:30", r"Write $\log y$ for $y = [u(x)]^{v(x)}$.", r"$\log y = v(x) \log [u(x)]$"),
        ("2:50", r"Differentiate $v(x) \log [u(x)]$ with respect to $x$.", r"$\frac{v(x) u'(x)}{u(x)} + v'(x) \log [u(x)]$"),
    ],
    takeaway="Logarithms bring the exponent down; the chain rule and the product rule then do the rest.",
    minutes=4,
    post_check=[
        (r"For $y = (x^2 + 3)^x$, write $\log y$.", r"$x \log(x^2 + 3)$"),
        (r"For $y = x^{4x}$, $x > 0$, find $\frac{1}{y} \frac{dy}{dx}$.", r"$4 \log x + 4$"),
        (r"In $y = (2x + 5)^{x^3}$, name $u(x)$ and $v(x)$.", r"$u(x) = 2x + 5$ and $v(x) = x^3$."),
    ],
    summary="Derives the formula of logarithmic differentiation step by step, using a logarithm law, the chain rule on the left side and the product rule on the right side.",
)

V603 = video(
    vid="C5-V603", title="Where Is the Logarithm Defined?",
    concept="The positivity condition of logarithmic differentiation", pages="130",
    objective="Find the interval on which a power with a variable base may be differentiated by logarithms.",
    category=GRAPHICAL,
    scenes=[
        ("0:00-0:40", "The method starts with a logarithm, and a logarithm accepts only positive numbers. So the function and its base must be positive wherever we use it.",
         r"$y = (4 - x^2)^x$ with a note: $\log$ needs a positive number."),
        ("0:40-1:10", "Take the base four minus x squared. For which real numbers x is it positive? Sketch its graph in your head.",
         r"Empty axes with the formula $u(x) = 4 - x^2$."),
        ("1:10-2:10", "It is positive exactly between minus two and two. At the two ends it is zero, and outside it is negative. So we write log y equals x log of four minus x squared only inside that interval.",
         r"The downward parabola with the part above the axis highlighted; $\log y = x \log(4 - x^2)$, $-2 < x < 2$."),
        ("2:10-2:40", "There is a second way to see the same condition. A positive number can be written as e raised to its logarithm. How would you rewrite y using this?",
         r"$u = e^{\log u}$ for $u > 0$; $y = $ left blank."),
        ("2:40-3:30", "Y equals e raised to v log u. Differentiating with the chain rule gives y times the derivative of v log u, which is exactly our formula. Both routes need u positive.",
         r"$y = e^{v \log u}$, $\frac{dy}{dx} = e^{v \log u} \cdot \frac{d}{dx}(v \log u)$."),
    ],
    equations=[r"$u(x) = 4 - x^2 > 0$ for $-2 < x < 2$", r"$[u(x)]^{v(x)} = e^{v(x) \log u(x)}$"],
    examples=NONE,
    pauses=[
        ("1:10", r"For which real $x$ is $4 - x^2$ positive?", r"For $-2 < x < 2$."),
        ("2:40", r"Write $[u(x)]^{v(x)}$ as a power of $e$ when $u(x) > 0$.", r"$e^{v(x) \log u(x)}$"),
    ],
    takeaway="State where the base is positive before taking logarithms.",
    minutes=3.5,
    post_check=[
        (r"For which real $x$ is the base of $(25 - x^2)^x$ positive?", r"$-5 < x < 5$"),
        (r"Write $(x^2 + 1)^{\sin x}$ as a power of $e$.", r"$e^{\sin x \log(x^2 + 1)}$"),
    ],
    summary="Finds where the base of a variable power is positive, explains why logarithmic differentiation is limited to that interval and gives the same formula by writing the power as an exponential.",
)

V604 = video(
    vid="C5-V604", title="Two Familiar Rules Added Together",
    concept="The two terms of the logarithmic derivative formula", pages="130 to 132",
    objective="Interpret each term of the formula and recover the power rule and an exponential rule as special cases.",
    category=GRAPHICAL,
    scenes=[
        ("0:00-0:50", "Multiply y into the bracket of our formula. Two separate terms appear. Each one looks like something you have met before.",
         r"$\frac{dy}{dx} = v u^{v - 1} u' + u^v \log u \cdot v'$ with the two terms boxed."),
        ("0:50-1:40", "The first term is what the power rule would give if the exponent stood still. The second is what the exponential rule would give if the base stood still. The truth is their sum.",
         r"Labels under the boxes: exponent frozen; base frozen."),
        ("1:40-2:10", "Apply this to x raised to x at x equal to two. Find the two terms separately before I do.",
         r"$y = x^x$ at $x = 2$: term one $=$ blank, term two $=$ blank."),
        ("2:10-3:00", "The first term is four. The second is four log two. Together they are about six point seven seven, which is the slope we measured numerically.",
         r"Three tangent lines at $(2, 4)$ to $y = x^2$, $y = 2^x$ and $y = x^x$ with slopes $4$, $4 \log 2$ and $4 + 4 \log 2$."),
        ("3:00-3:30", "So never pick just one of the two rules. And when the exponent is constant, or the base is constant, one term vanishes and the old rule returns.",
         r"$x^x$: derivative $x^x(1 + \log x)$; a strike through $x \cdot x^{x - 1}$ alone and through $x^x \log x$ alone."),
    ],
    equations=[r"$\frac{d}{dx}(u^v) = v u^{v - 1} u' + u^v \log u \cdot v'$", r"$\frac{d}{dx}(x^x) = x^x (1 + \log x)$"],
    examples=NONE,
    pauses=[
        ("2:10", r"For $y = x^x$ at $x = 2$, find the term with the exponent frozen and the term with the base frozen.",
         r"$4$ and $4 \log 2$."),
    ],
    takeaway="The derivative of a variable power is the sum of the answer with the exponent frozen and the answer with the base frozen.",
    minutes=3.5,
    post_check=[
        (r"For $y = x^x$, find $\frac{dy}{dx}$ at $x = 3$ in exact form.", r"$27(1 + \log 3)$"),
        (r"For $y = x^x$, $x > 0$, at which value of $x$ is $\frac{dy}{dx} = 0$?", r"$x = \frac{1}{e}$"),
    ],
    summary="Splits the formula into a term with the exponent frozen and a term with the base frozen, checks the sum on x to the x at one point and shows when one of the terms vanishes.",
)

V605 = video(
    vid="C5-V605", title="Turning Products and Roots into Sums",
    concept="Using logarithm laws before differentiating a product, quotient or root", pages="131 to 132",
    objective="Rewrite the logarithm of a product, quotient or root as a sum and differentiate it.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:40", "Logarithmic differentiation helps even when no exponent varies. A function built from several factors, a quotient and a root can be long to differentiate directly.",
         r"$y = \frac{x^3 (x + 2)}{\sqrt{x + 4}}$, $x > 0$."),
        ("0:40-1:10", "Use the logarithm laws. Write log y as a sum and a difference, with one term for each factor.",
         r"$\log y = $ left blank."),
        ("1:10-2:00", "The cube comes down as a three. The product becomes a sum. The root in the denominator becomes minus one half of a logarithm.",
         r"$\log y = 3 \log x + \log(x + 2) - \frac{1}{2} \log(x + 4)$."),
        ("2:00-2:30", "Now differentiate both sides. Try it before the answer appears.",
         r"$\frac{1}{y} \frac{dy}{dx} = $ left blank."),
        ("2:30-3:30", "Each term is a derivative of a logarithm. Multiply by y and replace y by the original expression. Remember that a sum inside the function cannot be split this way.",
         r"$\frac{1}{y} \frac{dy}{dx} = \frac{3}{x} + \frac{1}{x + 2} - \frac{1}{2(x + 4)}$; then $\frac{dy}{dx} = \frac{x^3 (x + 2)}{\sqrt{x + 4}} \left[\frac{3}{x} + \frac{1}{x + 2} - \frac{1}{2(x + 4)}\right]$."),
    ],
    equations=[r"$\log y = 3 \log x + \log(x + 2) - \frac{1}{2} \log(x + 4)$",
               r"$\frac{1}{y} \frac{dy}{dx} = \frac{3}{x} + \frac{1}{x + 2} - \frac{1}{2(x + 4)}$"],
    examples=NONE,
    pauses=[
        ("1:10", r"Write $\log y$ as a sum and difference of simpler logarithms.", r"$3 \log x + \log(x + 2) - \frac{1}{2} \log(x + 4)$"),
        ("2:30", r"Differentiate both sides with respect to $x$.", r"$\frac{1}{y} \frac{dy}{dx} = \frac{3}{x} + \frac{1}{x + 2} - \frac{1}{2(x + 4)}$"),
    ],
    takeaway="Logarithms turn products into sums, quotients into differences and powers or roots into multiples.",
    minutes=3.5,
    post_check=[
        (r"For $x > 0$, write $\log \frac{x^5}{x + 9}$ as a difference of two terms.", r"$5 \log x - \log(x + 9)$"),
        (r"For $y = x^2 (x + 3)$, $x > 0$, find $\frac{1}{y} \frac{dy}{dx}$.", r"$\frac{2}{x} + \frac{1}{x + 3}$"),
    ],
    summary="Uses the laws of logarithms on a quotient with a power and a root, differentiates the resulting sum and multiplies back by the function.",
)

V606 = video(
    vid="C5-V606", title="Never Take the Logarithm of a Sum Term by Term",
    concept="Why each term of a sum of variable powers is treated separately", pages="132 to 133",
    objective="Explain why a sum of variable powers is split into named terms before logarithms are used.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:40", "Suppose y is a sum of two powers whose bases and exponents vary. It is tempting to take logarithms of the whole sum and bring both exponents down at once.",
         r"$y = x^x + x^x$ with the tempting line $\log y = x \log x + x \log x$ marked with a question mark."),
        ("0:40-1:20", "Test the tempting line on this simple case. The sum is just two times x to the x. But what function does the tempting line describe? Work it out.",
         r"Left: $y = 2x^x$. Right: $\log y = 2x \log x$ gives $y = $ blank."),
        ("1:20-2:00", "The tempting line gives x to the two x, which is the square of x to the x. A sum has turned into a product. At x equal to two the true value is eight, and the false one is sixteen.",
         r"$y = x^{2x} = (x^x)^2$ against $y = 2x^x$; values $16$ and $8$ at $x = 2$."),
        ("2:00-3:00", "There is no law for the logarithm of a sum. So we name the terms, say u and w, differentiate each with its own logarithm, and add the two derivatives by the sum rule. A difference is handled the same way.",
         r"$y = u + w$; $\log u$ and $\log w$ in two separate columns; $\frac{dy}{dx} = \frac{du}{dx} + \frac{dw}{dx}$."),
    ],
    equations=[r"$\log(u + w) \ne \log u + \log w$ in general", r"$\frac{dy}{dx} = \frac{du}{dx} + \frac{dw}{dx}$"],
    examples=NONE,
    pauses=[
        ("1:20", r"If $\log y = 2x \log x$, what is $y$? Is it equal to $2x^x$?", r"$y = x^{2x}$, which is not $2x^x$."),
    ],
    takeaway="Split a sum into terms first; take logarithms of one term at a time.",
    minutes=3,
    post_check=[
        (r"Is $\log(x^2 + 9) = \log(x^2) + \log 9$ true for every $x \ne 0$?", r"No. The right side equals $\log(9x^2)$."),
        (r"In $y = x^x + x^5$, $x > 0$, which term needs logarithmic differentiation?", r"$x^x$; the term $x^5$ is handled by the power rule."),
    ],
    summary="Shows with a simple case that taking logarithms across a sum gives a different function, then sets out the method of naming the terms and differentiating each one separately.",
)

V607 = video(
    vid="C5-V607", title="Split, Differentiate, Add, Solve",
    concept="Differentiating a relation that adds a variable power containing y to other terms", pages="132 to 133",
    objective="Differentiate each term of a sum involving y and solve the result for dy/dx.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:40", "Here is a relation in which y sits inside a variable power. It is a sum, so we work term by term.",
         r"$x^y + y^2 = 5$, $x > 0$; name $u = x^y$."),
        ("0:40-1:10", "Take the logarithm of u alone. Remember that y is a function of x. What is du by dx?",
         r"$\log u = y \log x$; $\frac{du}{dx} = $ left blank."),
        ("1:10-2:10", "The product rule gives dy by dx times log x, plus y over x. Multiply by u, which is x to the y.",
         r"$\frac{du}{dx} = x^y \left[\frac{dy}{dx} \log x + \frac{y}{x}\right]$."),
        ("2:10-2:50", "The second term is y squared, an ordinary implicit term. The constant five differentiates to zero. Now write the whole differentiated equation and solve for dy by dx.",
         r"$x^y \left[\frac{dy}{dx} \log x + \frac{y}{x}\right] + 2y \frac{dy}{dx} = 0$."),
        ("2:50-4:00", "Collect the dy by dx terms on one side and divide. The answer contains both x and y, which is normal for a relation like this. It is valid where the denominator is not zero.",
         r"$\frac{dy}{dx} = -\frac{y x^{y - 1}}{x^y \log x + 2y}$."),
    ],
    equations=[r"$x^y + y^2 = 5$", r"$\frac{dy}{dx} = -\frac{y x^{y - 1}}{x^y \log x + 2y}$"],
    examples=NONE,
    pauses=[
        ("1:10", r"For $u = x^y$, find $\frac{du}{dx}$.", r"$x^y \left[\frac{dy}{dx} \log x + \frac{y}{x}\right]$"),
        ("2:50", r"Solve $x^y \left[\frac{dy}{dx} \log x + \frac{y}{x}\right] + 2y \frac{dy}{dx} = 0$ for $\frac{dy}{dx}$.",
         r"$-\frac{y x^{y - 1}}{x^y \log x + 2y}$"),
    ],
    takeaway="Each term gets its own method; the terms in dy/dx are then collected and solved.",
    minutes=4,
    post_check=[
        (r"For $w = y^{x^3}$ with $y > 0$, find $\frac{dw}{dx}$.", r"$y^{x^3} \left[3x^2 \log y + \frac{x^3}{y} \frac{dy}{dx}\right]$"),
        (r"For $y = x^x + x^3$, $x > 0$, find $\frac{dy}{dx}$ at $x = 1$.", r"$4$"),
    ],
    summary="Differentiates a relation that adds a variable power containing y to an ordinary term, one term at a time, and solves for the derivative.",
)

V608 = video(
    vid="C5-V608", title="Logarithms on Both Sides of a Relation",
    concept="Implicit differentiation after taking logarithms of a whole relation", pages="133 to 134",
    objective="Take logarithms of both sides of a relation, differentiate and collect the terms in dy/dx.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:40", "In this relation each side is a single power. So we can take the logarithm of both sides in one move.",
         r"$x^y = 2^x$, $x > 1$."),
        ("0:40-1:10", "Do that now. Write the new equation.",
         r"Logarithm of both sides: left blank."),
        ("1:10-2:00", "Y log x equals x log two. On the left both y and log x depend on x. On the right, log two is only a number.",
         r"$y \log x = x \log 2$."),
        ("2:00-2:30", "Differentiate both sides and solve for dy by dx.",
         r"$\frac{d}{dx}(y \log x) = \frac{d}{dx}(x \log 2)$."),
        ("2:30-3:20", "The product rule gives dy by dx log x plus y over x equals log two. So dy by dx is log two minus y over x, all divided by log x.",
         r"$\frac{dy}{dx} \log x + \frac{y}{x} = \log 2$, $\frac{dy}{dx} = \frac{\log 2 - \frac{y}{x}}{\log x}$."),
        ("3:20-4:00", "Check it at two points on the curve. At two comma two the slope is negative, about minus zero point four four. At four comma two it is positive, about zero point one four.",
         r"The curve of the relation with tangent segments at $(2, 2)$ and $(4, 2)$; slopes $\approx -0.44$ and $\approx 0.14$."),
    ],
    equations=[r"$x^y = 2^x \Rightarrow y \log x = x \log 2$", r"$\frac{dy}{dx} = \frac{\log 2 - \frac{y}{x}}{\log x}$"],
    examples=NONE,
    pauses=[
        ("1:10", r"Take logarithms of both sides of $x^y = 2^x$.", r"$y \log x = x \log 2$"),
        ("2:30", r"Differentiate $y \log x = x \log 2$ and solve for $\frac{dy}{dx}$.", r"$\frac{dy}{dx} = \frac{\log 2 - \frac{y}{x}}{\log x}$"),
    ],
    takeaway="Take logarithms, differentiate both sides, collect the derivative and divide.",
    minutes=4,
    post_check=[
        (r"For $x^y = 3^x$, $x > 1$, find $\frac{dy}{dx}$ in terms of $x$ and $y$.", r"$\frac{\log 3 - \frac{y}{x}}{\log x}$"),
        (r"If $x \log y = y$ with $y > 0$ and $y \ne x$, find $\frac{dy}{dx}$.", r"$\frac{y \log y}{y - x}$"),
    ],
    summary="Takes logarithms of both sides of a relation between two powers, differentiates implicitly, solves for the derivative and reads it at two points of the curve.",
)

V609 = video(
    vid="C5-V609", title="Many Factors, One Sum of Fractions",
    concept="The derivative of a product of several functions through its logarithm", pages="134",
    objective="Differentiate a product of several factors by logarithms and compare the method with the product rule and expansion.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:40", "A product of three or more factors can be differentiated in more than one way. Here is a small one that we can check by expanding.",
         r"$y = x(x + 1)(x + 2)$, $x > 0$."),
        ("0:40-1:10", "Take logarithms and differentiate. What does one over y times dy by dx become?",
         r"$\frac{1}{y} \frac{dy}{dx} = $ left blank."),
        ("1:10-2:10", "It is a sum of three simple fractions, one for each factor. Multiply by y and each fraction cancels exactly its own factor.",
         r"$\frac{1}{y} \frac{dy}{dx} = \frac{1}{x} + \frac{1}{x + 1} + \frac{1}{x + 2}$; $\frac{dy}{dx} = (x + 1)(x + 2) + x(x + 2) + x(x + 1)$."),
        ("2:10-2:40", "Now expand the original product and differentiate the polynomial. What should you get?",
         r"$y = x(x + 1)(x + 2)$; expanded form and $\frac{dy}{dx}$ left blank."),
        ("2:40-4:00", "Three x squared plus six x plus two, and the three term expression above simplifies to the same thing. The logarithm needed positive factors, but the final polynomial agrees for every real x.",
         r"$y = x^3 + 3x^2 + 2x$, $\frac{dy}{dx} = 3x^2 + 6x + 2$; a comparison list: product rule, expansion, logarithms."),
    ],
    equations=[r"$\frac{1}{y} \frac{dy}{dx} = \frac{1}{x} + \frac{1}{x + 1} + \frac{1}{x + 2}$", r"$\frac{dy}{dx} = 3x^2 + 6x + 2$"],
    examples=NONE,
    pauses=[
        ("1:10", r"For $y = x(x + 1)(x + 2)$, $x > 0$, write $\frac{1}{y} \frac{dy}{dx}$.", r"$\frac{1}{x} + \frac{1}{x + 1} + \frac{1}{x + 2}$"),
        ("2:40", r"Expand $x(x + 1)(x + 2)$ and differentiate.", r"$3x^2 + 6x + 2$"),
    ],
    takeaway="Each factor contributes the derivative of its own logarithm, and multiplying back by y keeps all the other factors.",
    minutes=4,
    post_check=[
        (r"For $y = x(x + 3)(x + 4)$, $x > 0$, write $\frac{1}{y} \frac{dy}{dx}$.", r"$\frac{1}{x} + \frac{1}{x + 3} + \frac{1}{x + 4}$"),
        (r"For $y = (x + 1)(x + 2)(x + 3)$, find $\frac{dy}{dx}$ at $x = 0$.", r"$11$"),
    ],
    summary="Differentiates a product of three factors by logarithms, checks the result by expansion and compares when each method is convenient and justified.",
)

V610 = video(
    vid="C5-V610", title="Look Back: Choosing the Move",
    concept="Recap of logarithmic differentiation and its common mistakes", pages="130 to 134",
    objective="Choose the correct first step for a given function and avoid the standard mistakes of logarithmic differentiation.",
    category=RECAP,
    scenes=[
        ("0:00-0:50", "Every problem in this module starts with one decision. Is the expression a single power or product, a sum of such pieces, or a relation between x and y?",
         "Three headings: one power or product; a sum; a relation."),
        ("0:50-1:30", "Here is a common claim: x raised to x can be differentiated by the power rule alone. Find a point where that claim fails.",
         r"Claim: $\frac{d}{dx}(x^x) = x \cdot x^{x - 1}$."),
        ("1:30-2:20", "At x equal to e, the power rule alone gives e to the e, but the correct derivative x to the x times one plus log x gives twice that. The other half is missing.",
         r"At $x = e$: claimed $e^e$, correct $2e^e$."),
        ("2:20-2:50", "Second claim: the logarithm of u plus w splits into log u plus log w. Give numbers that destroy it.",
         r"Claim: $\log(u + w) = \log u + \log w$."),
        ("2:50-3:30", "Take u and w both equal to one. The left side is log two, which is positive. The right side is zero. Finally, state where the bases are positive, and give the answer in terms of the original variables.",
         r"$\log 2 > 0 = \log 1 + \log 1$; a closing checklist."),
    ],
    equations=[r"$\frac{d}{dx}(x^x) = x^x(1 + \log x)$", r"$\log(1 + 1) \ne \log 1 + \log 1$"],
    examples=NONE,
    pauses=[
        ("1:30", r"Compare $x \cdot x^{x - 1}$ with $x^x(1 + \log x)$ at $x = e$.", r"They are $e^e$ and $2e^e$."),
        ("2:50", r"Find positive numbers $u$ and $w$ with $\log(u + w) \ne \log u + \log w$.", r"For example $u = w = 1$."),
    ],
    takeaway="Decide the structure first, take logarithms of products and powers only, and state where the bases are positive.",
    minutes=3.5,
    post_check=[
        (r"Differentiate $x^{5x}$, $x > 0$.", r"$5x^{5x}(1 + \log x)$"),
        (r"Which of these is a law of logarithms for positive $p$ and $q$: $\log pq = \log p + \log q$ or $\log(p + q) = \log p + \log q$?",
         r"$\log pq = \log p + \log q$"),
    ],
    summary="Reviews how to choose the first step, then refutes the power rule only answer for x to the x and the false law for the logarithm of a sum with explicit counter examples.",
)

# ------------------------------------------------------------------ concept images
I601 = concept_image(
    title="Three powers through one point",
    description=r"The curves $y = x^2$, $y = 2^x$ and $y = x^x$ on one pair of axes, all passing through the point $(2, 4)$, showing that a power with a fixed exponent, a fixed base or both varying are different functions.",
    spec="White background, 16:9, one pair of axes labelled 'x' and 'y' with origin 'O': x from 0 to 2.5 with ticks 1 and 2; y from 0 to 8 with ticks 2, 4, 6. Draw y = x² for x from 0 to 2.35 in blue #0072B2, y = 2ˣ for x from 0 to 2.35 in orange #E69F00 and y = xˣ for x from 0.2 to 2.35 in magenta #CC79A7 with a longer dash pattern. Mark a solid ink #2B2B2B dot at (2, 4) labelled '(2, 4)' and one at (1, 1) labelled '(1, 1)'. Tag each curve near its upper right end with 'y = x²', 'y = 2ˣ', 'y = xˣ'. A small key under the axes reads 'exponent fixed', 'base fixed', 'both vary', each beside a short sample of the matching line.",
    labels=["x", "y", "O", "1", "2", "4", "6", "(1, 1)", "(2, 4)", "y = x²", "y = 2ˣ", "y = xˣ",
            "exponent fixed", "base fixed", "both vary"],
    context=r"$2^2 = 4$ for all three at $x = 2$. At $x = 1$: $x^2 = 1$ and $x^x = 1$, while $2^x = 2$. At $x = 2.35$: $x^x \approx 7.45$, $x^2 \approx 5.52$, $2^x \approx 5.10$.",
    alt="Three rising curves that all pass through the point (2, 4); the curve of x to the x is the steepest there.",
    checks=["All three curves pass exactly through (2, 4)", "The curves x² and xˣ both pass through (1, 1) and 2ˣ passes above it at height 2",
            "No tangent line, slope value or derivative formula is shown"],
    must_not_show=["any tangent line or slope", "any derivative formula"],
)

I602 = concept_image(
    title="The logarithm brings the exponent down",
    description=r"A chain of four boxes: the function $y = u^v$, its logarithm, the differentiated equation and the final formula for the derivative, joined by three labelled arrows.",
    spec="White background, 16:9. Four rounded boxes from left to right in two rows (top row boxes 1 and 2, bottom row boxes 3 and 4), ink #2B2B2B borders. Box 1: 'y = uᵛ' with the v set as a raised exponent. Box 2: 'log y = v log u'. Box 3: 'y′ / y = v u′ / u + v′ log u', typeset as fractions. Box 4: 'y′ = y (v u′ / u + v′ log u)'. Arrow 1 to 2 in blue #0072B2 labelled 'take logarithm'. Arrow 2 to 3 in blue labelled 'differentiate'. Arrow 3 to 4 in blue labelled 'multiply by y'. A thin grey #6B7280 note under box 1 reads 'u > 0'. Box 4 has a green #009E73 border.",
    labels=["y = uᵛ", "log y = v log u", "y′ / y = v u′ / u + v′ log u", "y′ = y (v u′ / u + v′ log u)",
            "take logarithm", "differentiate", "multiply by y", "u > 0"],
    context=r"$\log y = v \log u$; the chain rule gives $\frac{y'}{y}$ on the left and the product rule gives $\frac{v u'}{u} + v' \log u$ on the right.",
    alt="Flow of logarithmic differentiation from a variable power to the formula for its derivative.",
    checks=["The four boxes are read in the order function, logarithm, derivative, final formula",
            "The second term of the formula is v′ log u, with no fraction"],
)

I603 = concept_image(
    title="The method lives where the base is positive",
    description=r"The graph of the base $u(x) = 4 - x^2$ with the interval $-2 < x < 2$, where it is positive, shaded and marked as the region where its logarithm exists.",
    spec="White background, 16:9, one pair of axes labelled 'x' and 'y' with origin 'O': x from −3.5 to 3.5 with ticks −2, 2; y from −5 to 5 with tick 4. Draw u(x) = 4 − x² from x = −3 to 3: the part between −2 and 2 in blue #0072B2, the parts outside in vermilion #D55E00 dashed. Open circles at (−2, 0) and (2, 0). Lightly shade the vertical strip −2 < x < 2 in pale blue. Inside the strip near the top write 'u > 0: log u exists'. Beside each outer branch write 'u < 0'. Label the blue curve 'u(x) = 4 − x²'.",
    labels=["x", "y", "O", "−2", "2", "4", "u(x) = 4 − x²", "u > 0: log u exists", "u < 0"],
    context=r"$u(x) = 4 - x^2$ is zero at $x = \pm 2$, equals $4$ at $x = 0$, equals $-5$ at $x = \pm 3$.",
    alt="A downward parabola that is above the axis only between minus 2 and 2, with that strip shaded.",
    checks=["The open circles are exactly at x = −2 and x = 2", "The vertex is at (0, 4)", "Only the strip between −2 and 2 is shaded"],
)

I604 = concept_image(
    title="Two slopes add to give the third",
    description=r"Near the point $(2, 4)$ the tangents of $y = x^2$, $y = 2^x$ and $y = x^x$, with slopes $4$, $4 \log 2$ and their sum.",
    spec="White background, 16:9, one pair of axes labelled 'x' and 'y': x from 1 to 2.5 with ticks 1, 2; y from 0 to 8 with ticks 2, 4, 6. Draw faint curves y = x² (blue #0072B2), y = 2ˣ (orange #E69F00) and y = xˣ (magenta #CC79A7) for x from 1 to 2.35. Through the point (2, 4), marked with an ink dot and labelled '(2, 4)', draw three straight tangent segments for x from 1.6 to 2.4: slope 4 in blue, slope 2.7726 in orange, slope 6.7726 in magenta, each solid and thicker than the curves. In a box on the right list: 'x²: slope 4', '2ˣ: slope 4 log 2 ≈ 2.77', 'xˣ: slope 4 + 4 log 2 ≈ 6.77', each beside a sample of its colour and line.",
    labels=["x", "y", "1", "2", "4", "6", "(2, 4)", "x²: slope 4", "2ˣ: slope 4 log 2 ≈ 2.77", "xˣ: slope 4 + 4 log 2 ≈ 6.77"],
    context=r"$\frac{d}{dx} x^2 = 2x = 4$; $\frac{d}{dx} 2^x = 2^x \log 2 = 4 \log 2 \approx 2.7726$; $\frac{d}{dx} x^x = x^x(1 + \log x) = 4 + 4 \log 2 \approx 6.7726$ at $x = 2$.",
    alt="Three tangent lines at the point (2, 4); the steepest has a slope equal to the sum of the other two.",
    checks=["All three tangent segments pass through (2, 4)", "The magenta tangent is the steepest and the orange the least steep",
            "At x = 2.4 the magenta tangent is at height about 6.71"],
)

I605 = concept_image(
    title="One factor, one logarithmic term",
    description=r"A two column diagram that matches each factor of $y = \frac{x^3 (x + 2)}{\sqrt{x + 4}}$ with its term in $\log y$.",
    spec="White background, 16:9. At the top centre write 'y = x³ (x + 2) / √(x + 4)' as a stacked fraction. Below, two columns headed 'factor of y' and 'term of log y'. Three rows joined by blue #0072B2 arrows from left to right: 'x³' to '3 log x'; 'x + 2' to 'log(x + 2)'; '√(x + 4) in the denominator' to '−½ log(x + 4)'. The third arrow and its result are in vermilion #D55E00 with a dashed line to show subtraction. At the bottom in ink: 'x > 0'.",
    labels=["y = x³ (x + 2) / √(x + 4)", "factor of y", "term of log y", "x³", "3 log x", "x + 2", "log(x + 2)",
            "√(x + 4) in the denominator", "−½ log(x + 4)", "x > 0"],
    context=r"$\log y = 3 \log x + \log(x + 2) - \frac{1}{2} \log(x + 4)$ for $x > 0$.",
    alt="Arrows match the three factors of a quotient with the three terms of its logarithm.",
    checks=["The cube becomes the coefficient 3", "The denominator root becomes a term with coefficient minus one half"],
)

I606 = concept_image(
    title="A sum is split before logarithms are taken",
    description=r"A diagram in which $y = u + w$ divides into two separate lanes, each with its own logarithm and derivative, which are joined again by the sum rule.",
    spec="White background, 16:9. A box at the top: 'y = u + w'. Two arrows lead down to two lanes. Left lane (blue #0072B2): box 'log u', arrow, box 'du/dx'. Right lane (orange #E69F00): box 'log w', arrow, box 'dw/dx'. The two lanes join at a bottom box with green #009E73 border: 'dy/dx = du/dx + dw/dx'. Between the lanes a thin grey #6B7280 dashed divider labelled 'separate logarithms'.",
    labels=["y = u + w", "log u", "du/dx", "log w", "dw/dx", "dy/dx = du/dx + dw/dx", "separate logarithms"],
    context=r"The sum rule gives $\frac{dy}{dx} = \frac{du}{dx} + \frac{dw}{dx}$; each of $u$, $w$ is differentiated through its own logarithm.",
    alt="One sum splits into two lanes that are differentiated separately and then added.",
    checks=["No box contains the logarithm of the whole sum", "Both lanes lead into the same bottom box"],
)

I607 = concept_image(
    title="What to do with each term of a sum",
    description="A decision diagram that sends each term of a sum to the method that suits it, and then collects the results.",
    spec="White background, 16:9. A box at the top: 'one term of the sum'. Three arrows to three boxes in a row. First box (grey #6B7280 border): 'constant' with a line below 'derivative 0'. Second box (blue #0072B2 border): 'only base or only exponent varies' with a line below 'standard rule'. Third box (magenta #CC79A7 border): 'base and exponent both vary' with a line below 'logarithm of this term alone'. All three feed down into a bottom box with green #009E73 border: 'add all derivatives, then solve for dy/dx'.",
    labels=["one term of the sum", "constant", "derivative 0", "only base or only exponent varies", "standard rule",
            "base and exponent both vary", "logarithm of this term alone", "add all derivatives, then solve for dy/dx"],
    context=r"A constant such as $5^3$ has derivative $0$; $x^7$ and $7^x$ follow standard rules; $x^y$ or $x^x$ need their own logarithm.",
    alt="A three way choice for each term of a sum, joined by adding the derivatives.",
    checks=["Each of the three branches ends in the same bottom box", "Only the third branch mentions a logarithm"],
)

I608 = concept_image(
    title="A relation between two powers is a curve",
    description=r"The part of the curve $x^y = 2^x$ for $x > 1$, with the points $(2, 2)$ and $(4, 2)$ marked on it.",
    spec="White background, 16:9, one pair of axes labelled 'x' and 'y' with origin 'O': x from 0 to 8 with ticks 1, 2, 4, 6, 8; y from 0 to 6 with ticks 2, 4, 6. Draw the curve y = x log 2 / log x (natural logarithm) for x from 1.15 to 8 in blue #0072B2; it falls steeply from height about 5.7, has its lowest point near x = 2.72 at height about 1.88 and then rises slowly to about 2.67 at x = 8. Draw a dashed grey #6B7280 vertical line x = 1. Solid ink dots at (2, 2) and (4, 2) labelled with their coordinates. Label the curve 'xʸ = 2ˣ'. Do not draw tangents.",
    labels=["x", "y", "O", "1", "2", "4", "6", "8", "(2, 2)", "(4, 2)", "xʸ = 2ˣ"],
    context=r"On the curve $y = \frac{x \log 2}{\log x}$. At $x = 2$, $y = 2$; at $x = 4$, $y = 2$; at $x = e$, $y = e \log 2 \approx 1.88$; at $x = 8$, $y = \frac{8}{3}$.",
    alt="A curve that falls steeply near x equal to 1, passes through (2, 2), dips and passes through (4, 2) before rising slowly.",
    checks=["The curve passes through (2, 2) and (4, 2)", "The curve never touches the line x = 1",
            "The lowest point lies between the two marked points"],
    must_not_show=["tangent lines", "any formula for dy/dx"],
)

I609 = concept_image(
    title="Each factor adds its own share of the rate",
    description=r"For $y = x(x + 1)(x + 2)$ at $x = 2$, three bars show the contributions of the factors to $\frac{y'}{y}$, and their total is multiplied by $y$.",
    spec="White background, 16:9. Heading text 'y = x(x + 1)(x + 2) at x = 2'. A horizontal bar chart with three bars on a common scale starting at zero: factor 'x' bar of length 1/2, factor 'x + 1' bar of length 1/3, factor 'x + 2' bar of length 1/4, coloured blue #0072B2, orange #E69F00 and magenta #CC79A7, each labelled with its fraction '1/2', '1/3', '1/4'. Below, one stacked bar made of the same three pieces labelled 'y′ / y = 13/12'. At the bottom in green #009E73: 'y = 24, y′ = 24 × 13/12 = 26'.",
    labels=["y = x(x + 1)(x + 2) at x = 2", "x", "x + 1", "x + 2", "1/2", "1/3", "1/4", "y′ / y = 13/12",
            "y = 24, y′ = 24 × 13/12 = 26"],
    context=r"At $x = 2$: $y = 2 \cdot 3 \cdot 4 = 24$, $\frac{y'}{y} = \frac{1}{2} + \frac{1}{3} + \frac{1}{4} = \frac{13}{12}$, $y' = 26 = 3 \cdot 4 + 6 \cdot 2 + 2$.",
    alt="Three bars of lengths one half, one third and one quarter stack up to thirteen twelfths.",
    checks=["Bar lengths are in the ratio 6 : 4 : 3", "The stacked bar is as long as the three bars together"],
)

I610 = concept_image(
    title="Choose the first move from the structure",
    description="A summary chart with three kinds of expression and the first move for each, ending with the common last step.",
    spec="White background, 16:9. Title text 'first move'. Three rows, each a left box joined by a blue #0072B2 arrow to a right box. Row 1: 'one power, product or quotient' to 'take log of y'. Row 2: 'sum of such pieces' to 'split, then log each piece'. Row 3: 'relation in x and y' to 'log both sides, or split first'. Under the rows a green #009E73 box: 'differentiate, collect dy/dx, state where bases are positive'.",
    labels=["first move", "one power, product or quotient", "take log of y", "sum of such pieces", "split, then log each piece",
            "relation in x and y", "log both sides, or split first", "differentiate, collect dy/dx, state where bases are positive"],
    context=r"Logarithms split products, quotients and powers, never sums.",
    alt="A chart matching three kinds of expression with the first step of logarithmic differentiation.",
    checks=["The row for a sum says to split before taking logarithms"],
)

# ------------------------------------------------------------------ question videos
Q651 = solved(
    "C5-V651", "Example 27", "Differentiating the square root of a quotient", "131",
    "Differentiate the square root of a rational expression by logarithms.",
    [
        ("0:00-0:30", "Differentiate the square root of x minus three times x squared plus four, over three x squared plus four x plus five. Try it on paper first.",
         r"$y = \sqrt{\frac{(x - 3)(x^2 + 4)}{3x^2 + 4x + 5}}$"),
        ("0:30-1:20", "Take x greater than three so that every factor is positive. Taking logarithms, the root becomes a half, the product a sum and the quotient a difference.",
         r"$\log y = \frac{1}{2}[\log(x - 3) + \log(x^2 + 4) - \log(3x^2 + 4x + 5)]$"),
        ("1:20-2:10", "Differentiate both sides. Each logarithm gives the derivative of its inside over the inside.",
         r"$\frac{1}{y} \cdot \frac{dy}{dx} = \frac{1}{2}\left[\frac{1}{x - 3} + \frac{2x}{x^2 + 4} - \frac{6x + 4}{3x^2 + 4x + 5}\right]$"),
        ("2:10-3:00", "Multiply by y and write y in terms of x. That is the derivative.",
         r"$\frac{dy}{dx} = \frac{1}{2}\sqrt{\frac{(x - 3)(x^2 + 4)}{3x^2 + 4x + 5}}\left[\frac{1}{x - 3} + \frac{2x}{x^2 + 4} - \frac{6x + 4}{3x^2 + 4x + 5}\right]$"),
    ],
    [r"$\log y = \frac{1}{2}[\log(x - 3) + \log(x^2 + 4) - \log(3x^2 + 4x + 5)]$"],
    [("0:30", "How can you rewrite the function so that the root and the quotient disappear?",
      r"Take logarithms: $\log y = \frac{1}{2}[\log(x - 3) + \log(x^2 + 4) - \log(3x^2 + 4x + 5)]$."),
     ("1:20", "Differentiate both sides of the logarithmic equation.",
      r"$\frac{1}{y} \frac{dy}{dx} = \frac{1}{2}\left[\frac{1}{x - 3} + \frac{2x}{x^2 + 4} - \frac{6x + 4}{3x^2 + 4x + 5}\right]$")],
    "Logarithms reduce a root of a quotient to a sum of simple terms.", 3,
    [(r"For $y = \sqrt{\frac{x + 1}{x^2 + 2}}$, $x > -1$, write $\log y$ using two logarithms.", r"$\frac{1}{2}[\log(x + 1) - \log(x^2 + 2)]$"),
     (r"For $y = \sqrt{(x - 2)(x + 6)}$, $x > 2$, find $\frac{1}{y} \frac{dy}{dx}$.", r"$\frac{1}{2}\left[\frac{1}{x - 2} + \frac{1}{x + 6}\right]$")],
    "Takes logarithms of a square root of a quotient, differentiates term by term and multiplies back by the function.",
)

Q652 = solved(
    "C5-V652", "Example 28", "The derivative of a positive constant raised to x", "131",
    "Differentiate a to the x by logarithms and by rewriting it as a power of e.",
    [
        ("0:00-0:30", "Differentiate a raised to x, where a is a positive constant. Which part is moving? Try it first.",
         r"$y = a^x$, $a > 0$"),
        ("0:30-1:10", "Take logarithms. Log y equals x log a, and log a is just a constant.",
         r"$\log y = x \log a$"),
        ("1:10-1:50", "Differentiating gives one over y times dy by dx equals log a. Multiply by y.",
         r"$\frac{1}{y} \frac{dy}{dx} = \log a$, so $\frac{dy}{dx} = y \log a = a^x \log a$"),
        ("1:50-2:20", "Here is a second route to the same result. Write a to the x as a power of e before differentiating.",
         r"Alternatively: $a^x = $ left blank."),
        ("2:20-3:00", "A to the x is e raised to x log a. The chain rule gives the same power of e times log a, which is a to the x log a.",
         r"$\frac{d}{dx}(a^x) = \frac{d}{dx}(e^{x \log a}) = e^{x \log a} \frac{d}{dx}(x \log a) = a^x \log a$"),
    ],
    [r"$\log y = x \log a$", r"$a^x = e^{x \log a}$"],
    [("0:30", r"What do you get on taking logarithms of $y = a^x$?", r"$\log y = x \log a$"),
     ("1:10", r"Differentiate $\log y = x \log a$ and find $\frac{dy}{dx}$ in terms of $x$.", r"$\frac{dy}{dx} = a^x \log a$"),
     ("2:20", r"Write $a^x$ as a power of $e$, where $a > 0$.", r"$a^x = e^{x \log a}$")],
    "The derivative of a to the x is a to the x times log a.", 3,
    [(r"Differentiate $7^x$ w.r.t. $x$.", r"$7^x \log 7$"),
     (r"Differentiate $3^{2x}$ w.r.t. $x$.", r"$2 \cdot 3^{2x} \log 3$")],
    "Finds the derivative of a positive constant raised to x in two ways, by logarithms and by writing it as a power of e.",
)

Q653 = solved(
    "C5-V653", "Example 29", "A power of x with a trigonometric exponent", "132",
    "Differentiate x raised to sin x by logarithmic differentiation.",
    [
        ("0:00-0:30", "Differentiate x raised to sine x, for positive x. Pause and have a go.",
         r"$y = x^{\sin x}$, $x > 0$"),
        ("0:30-1:00", "Both the base and the exponent vary. Taking logarithms gives sine x times log x.",
         r"$\log y = \sin x \log x$"),
        ("1:00-1:50", "Differentiate the right side with the product rule. Sine x times the derivative of log x, plus log x times the derivative of sine x.",
         r"$\frac{1}{y} \cdot \frac{dy}{dx} = \sin x \frac{d}{dx}(\log x) + \log x \frac{d}{dx}(\sin x) = (\sin x)\frac{1}{x} + \log x \cos x$"),
        ("1:50-2:10", "Now finish: solve for dy by dx and put y back.",
         r"$\frac{dy}{dx} = $ left blank."),
        ("2:10-3:00", "Dy by dx is x to the sine x times the bracket sine x over x plus cos x log x. Multiplying out shows two terms, one from each moving part.",
         r"$\frac{dy}{dx} = x^{\sin x}\left[\frac{\sin x}{x} + \cos x \log x\right] = x^{\sin x - 1} \cdot \sin x + x^{\sin x} \cdot \cos x \log x$"),
    ],
    [r"$\log y = \sin x \log x$"],
    [("0:30", "What is the first step when both base and exponent vary?", r"Take logarithms: $\log y = \sin x \log x$."),
     ("2:10", r"Write $\frac{dy}{dx}$ in terms of $x$.", r"$x^{\sin x}\left[\frac{\sin x}{x} + \cos x \log x\right]$")],
    "Take logarithms, use the product rule, multiply back by y.", 3,
    [(r"Differentiate $x^{\cos x}$, $x > 0$.", r"$x^{\cos x}\left[\frac{\cos x}{x} - \sin x \log x\right]$"),
     (r"Find the derivative of $x^{\sin x}$ at $x = \frac{\pi}{2}$.", r"$1$")],
    "Differentiates x to the sine x by logarithms and shows the answer both factorised and as two terms.",
)

Q654 = solved(
    "C5-V654", "Exercise 5.5 Q1", "A product of three cosines", "134",
    "Differentiate a product of three cosine functions by logarithms.",
    [
        ("0:00-0:30", "Differentiate cos x times cos two x times cos three x. Try it before watching.",
         r"$y = \cos x \cdot \cos 2x \cdot \cos 3x$"),
        ("0:30-1:20", "Work where all three cosines are positive, for example between zero and pi by six. Taking logarithms turns the product into a sum.",
         r"$\log y = \log \cos x + \log \cos 2x + \log \cos 3x$"),
        ("1:20-2:10", "Each term differentiates to minus a tangent, with the inner multiple coming out in front.",
         r"$\frac{1}{y} \frac{dy}{dx} = -\tan x - 2 \tan 2x - 3 \tan 3x$"),
        ("2:10-3:00", "Multiply by y. This form needs the tangents to exist. Multiplied out, it is the product rule result, which needs no sign condition and holds at every x.",
         r"$\frac{dy}{dx} = -\cos x \cos 2x \cos 3x \,(\tan x + 2 \tan 2x + 3 \tan 3x)$; multiplied out: $-(\sin x \cos 2x \cos 3x + 2 \cos x \sin 2x \cos 3x + 3 \cos x \cos 2x \sin 3x)$"),
    ],
    [r"$\log y = \log \cos x + \log \cos 2x + \log \cos 3x$"],
    [("0:30", "How will you turn this product into a sum?", r"Take logarithms: $\log y = \log \cos x + \log \cos 2x + \log \cos 3x$."),
     ("1:20", r"Find $\frac{1}{y} \frac{dy}{dx}$.", r"$-\tan x - 2 \tan 2x - 3 \tan 3x$")],
    "The logarithm of a product of cosines gives a sum of tangent terms.", 3,
    [(r"For $y = \cos x \cdot \cos 5x > 0$, find $\frac{1}{y} \frac{dy}{dx}$.", r"$-\tan x - 5 \tan 5x$"),
     (r"For $y = \sin x \cdot \sin 2x > 0$, find $\frac{1}{y} \frac{dy}{dx}$.", r"$\cot x + 2 \cot 2x$")],
    "Differentiates a product of three cosines by logarithms and notes that the multiplied out result agrees with the product rule everywhere.",
)

Q655 = solved(
    "C5-V655", "Exercise 5.5 Q2", "The square root of a quotient with five linear factors", "134",
    "Differentiate the square root of a quotient of linear factors by logarithms.",
    [
        ("0:00-0:30", "Differentiate the square root of x minus one times x minus two, over x minus three, x minus four, x minus five. Give it a try first.",
         r"$y = \sqrt{\frac{(x - 1)(x - 2)}{(x - 3)(x - 4)(x - 5)}}$"),
        ("0:30-1:10", "Take x greater than five, so that all five factors are positive. Now write the logarithm.",
         r"$x > 5$; $\log y = $ left blank."),
        ("1:10-2:00", "It is one half of two logarithms from the top minus three from the bottom.",
         r"$\log y = \frac{1}{2}[\log(x - 1) + \log(x - 2) - \log(x - 3) - \log(x - 4) - \log(x - 5)]$"),
        ("2:00-2:20", "Differentiate both sides, keeping the signs.",
         r"$\frac{1}{y} \frac{dy}{dx} = $ left blank."),
        ("2:20-3:20", "Five simple fractions, two with plus signs and three with minus signs. Multiply by y. The same formula holds on the other intervals where the quantity under the root is positive.",
         r"$\frac{dy}{dx} = \frac{1}{2}\sqrt{\frac{(x - 1)(x - 2)}{(x - 3)(x - 4)(x - 5)}}\left[\frac{1}{x - 1} + \frac{1}{x - 2} - \frac{1}{x - 3} - \frac{1}{x - 4} - \frac{1}{x - 5}\right]$"),
        ("3:20-4:00", "Those intervals are one to two and three to four. There, for example, log of four minus x also has derivative one over x minus four.",
         r"Radicand positive on $(1, 2)$, $(3, 4)$ and $(5, \infty)$; $\frac{d}{dx}\log(4 - x) = \frac{1}{x - 4}$."),
    ],
    [r"$\log y = \frac{1}{2}[\log(x - 1) + \log(x - 2) - \log(x - 3) - \log(x - 4) - \log(x - 5)]$"],
    [("0:30", "Which method suits this function, and what must you check before using it?",
      "Logarithmic differentiation, on an interval where the factors allow logarithms."),
     ("1:10", r"For $x > 5$, write $\log y$ as a sum and difference of logarithms.",
      r"$\frac{1}{2}[\log(x - 1) + \log(x - 2) - \log(x - 3) - \log(x - 4) - \log(x - 5)]$"),
     ("2:20", r"Differentiate to find $\frac{1}{y} \frac{dy}{dx}$.",
      r"$\frac{1}{2}\left[\frac{1}{x - 1} + \frac{1}{x - 2} - \frac{1}{x - 3} - \frac{1}{x - 4} - \frac{1}{x - 5}\right]$")],
    "A root of a quotient of linear factors differentiates into half a signed sum of reciprocals.", 4,
    [(r"For $y = \sqrt{\frac{x - 6}{x - 7}}$, $x > 7$, find $\frac{1}{y} \frac{dy}{dx}$.", r"$\frac{1}{2}\left[\frac{1}{x - 6} - \frac{1}{x - 7}\right]$"),
     (r"For $y = \sqrt{\frac{x}{(x + 1)(x + 2)}}$, $x > 0$, find $\frac{dy}{dx}$ at $x = 1$.", r"$\frac{1}{12\sqrt{6}}$")],
    "Takes logarithms of a square root of a quotient of five linear factors, differentiates and discusses the intervals on which the formula holds.",
)

Q656 = solved(
    "C5-V656", "Exercise 5.5 Q3", "A logarithm raised to a cosine", "134",
    "Differentiate log x raised to cos x.",
    [
        ("0:00-0:30", "Differentiate log x raised to cos x. Think about where this is safe, then try it.",
         r"$y = (\log x)^{\cos x}$"),
        ("0:30-1:10", "The base log x is positive when x is greater than one. Take logarithms there. The result involves the logarithm of a logarithm.",
         r"$x > 1$; $\log y = \cos x \log(\log x)$"),
        ("1:10-1:30", "Now differentiate the right side. Watch the chain inside log of log x.",
         r"$\frac{1}{y} \frac{dy}{dx} = $ left blank."),
        ("1:30-2:20", "The product rule gives cos x times one over x log x, minus sine x times log of log x.",
         r"$\frac{1}{y} \frac{dy}{dx} = \cos x \cdot \frac{1}{\log x} \cdot \frac{1}{x} - \sin x \log(\log x)$"),
        ("2:20-3:00", "Multiply by y to finish.",
         r"$\frac{dy}{dx} = (\log x)^{\cos x}\left[\frac{\cos x}{x \log x} - \sin x \log(\log x)\right]$"),
    ],
    [r"$\log y = \cos x \log(\log x)$"],
    [("0:30", r"For which $x$ is the base positive, and what is $\log y$ there?", r"For $x > 1$, $\log y = \cos x \log(\log x)$."),
     ("1:30", r"Differentiate $\cos x \log(\log x)$.", r"$\frac{\cos x}{x \log x} - \sin x \log(\log x)$")],
    "The inner function log x brings a factor one over x.", 3,
    [(r"For $y = (\log x)^{x^2}$, $x > 1$, write $\log y$.", r"$x^2 \log(\log x)$"),
     (r"Differentiate $(\log x)^5$, $x > 0$.", r"$\frac{5(\log x)^4}{x}$")],
    "States the domain of a logarithm raised to a cosine, takes logarithms and differentiates with the product and chain rules.",
)

Q657 = solved(
    "C5-V657", "Exercise 5.5 Q4", "A difference of two powers", "134",
    "Differentiate a difference of two powers by treating each term separately.",
    [
        ("0:00-0:30", "Differentiate x to the x minus two to the sine x. Plan your approach first.",
         r"$y = x^x - 2^{\sin x}$, $x > 0$"),
        ("0:30-1:10", "This is a difference, so a single logarithm will not work. Put u equal to x to the x and v equal to two to the sine x. Differentiate u first.",
         r"$u = x^x$, $v = 2^{\sin x}$; $\log u = x \log x$, so $\frac{du}{dx} = x^x(1 + \log x)$"),
        ("1:10-1:40", "Now do v in the same way. Its base is constant, its exponent is not.",
         r"$\log v = $ left blank; $\frac{dv}{dx} = $ left blank."),
        ("1:40-2:20", "Log v is sine x log two, so dv by dx is two to the sine x times cos x log two.",
         r"$\log v = \sin x \log 2$, $\frac{dv}{dx} = 2^{\sin x} \cos x \log 2$"),
        ("2:20-3:00", "Subtract the two derivatives.",
         r"$\frac{dy}{dx} = x^x(1 + \log x) - 2^{\sin x} \cos x \log 2$"),
    ],
    [r"$\frac{dy}{dx} = \frac{du}{dx} - \frac{dv}{dx}$"],
    [("0:30", "Can you take one logarithm of the whole expression? What should you do?",
      "No. Name the two terms and differentiate each separately."),
     ("1:40", r"Find $\frac{dv}{dx}$ for $v = 2^{\sin x}$.", r"$2^{\sin x} \cos x \log 2$")],
    "Each term of a difference is differentiated on its own.", 3,
    [(r"Differentiate $3^{\cos x}$.", r"$-3^{\cos x} \sin x \log 3$"),
     (r"Differentiate $x^x - x^2$, $x > 0$.", r"$x^x(1 + \log x) - 2x$")],
    "Splits a difference of two powers into two terms, differentiates each by logarithms and subtracts.",
)

Q658 = solved(
    "C5-V658", "Exercise 5.5 Q5", "A product of three powers of linear factors", "134",
    "Differentiate a product of powers of linear factors and simplify.",
    [
        ("0:00-0:30", "Differentiate x plus three squared, times x plus four cubed, times x plus five to the fourth. Try it yourself.",
         r"$y = (x + 3)^2 \cdot (x + 4)^3 \cdot (x + 5)^4$"),
        ("0:30-1:10", "For x greater than minus three all factors are positive. Logarithms bring the powers down.",
         r"$\log y = 2 \log(x + 3) + 3 \log(x + 4) + 4 \log(x + 5)$"),
        ("1:10-1:50", "Differentiating gives three simple fractions.",
         r"$\frac{1}{y} \frac{dy}{dx} = \frac{2}{x + 3} + \frac{3}{x + 4} + \frac{4}{x + 5}$"),
        ("1:50-2:10", "Multiply by y and take out the common factor. What remains in the bracket?",
         r"$\frac{dy}{dx} = (x + 3)(x + 4)^2(x + 5)^3 \, [\ldots]$"),
        ("2:10-3:00", "The bracket is nine x squared plus seventy x plus one hundred and thirty three. The result holds for every real x.",
         r"$\frac{dy}{dx} = (x + 3)(x + 4)^2(x + 5)^3(9x^2 + 70x + 133)$"),
    ],
    [r"$\frac{1}{y} \frac{dy}{dx} = \frac{2}{x + 3} + \frac{3}{x + 4} + \frac{4}{x + 5}$"],
    [("0:30", r"Write $\log y$.", r"$2 \log(x + 3) + 3 \log(x + 4) + 4 \log(x + 5)$"),
     ("2:10", r"After taking out $(x + 3)(x + 4)^2(x + 5)^3$, what quadratic is left?", r"$9x^2 + 70x + 133$")],
    "Logarithmic differentiation of powers of linear factors leads to a quick factorised answer.", 3,
    [(r"For $y = (x + 1)^3 (x + 2)^2$, $x > -1$, find $\frac{1}{y} \frac{dy}{dx}$.", r"$\frac{3}{x + 1} + \frac{2}{x + 2}$"),
     (r"For $y = (x + 1)^5 (x - 1)^2$, find $\frac{dy}{dx}$ at $x = 2$.", r"$891$")],
    "Differentiates a product of three powers by logarithms and simplifies the answer to a factorised form.",
)

Q659 = solved(
    "C5-V659", "Example 30", "An implicit relation adding three variable powers", "132 to 133",
    "Find dy/dx for a relation in which three variable powers add to a constant.",
    [
        ("0:00-0:35", "Find dy by dx if y to the x plus x to the y plus x to the x equals a to the b. This one takes planning, so try it first.",
         r"$y^x + x^y + x^x = a^b$"),
        ("0:35-1:00", "Name the three powers u, v and w. The right side is a constant, so the three derivatives add to zero. Start with u equal to y to the x.",
         r"$u = y^x$, $v = x^y$, $w = x^x$; $\frac{du}{dx} + \frac{dv}{dx} + \frac{dw}{dx} = 0$ ... (1)"),
        ("1:00-1:40", "Log u is x log y. Differentiate, remembering that y depends on x.",
         r"$\frac{du}{dx} = y^x\left[\frac{x}{y} \frac{dy}{dx} + \log y\right]$ ... (2)"),
        ("1:40-2:00", "Now treat v equal to x to the y in the same way.",
         r"$\log v = y \log x$; $\frac{dv}{dx} = $ left blank."),
        ("2:00-3:00", "Dv by dx is x to the y times y over x plus log x dy by dx. For w, equal to x to the x, the derivative is x to the x times one plus log x.",
         r"$\frac{dv}{dx} = x^y\left[\frac{y}{x} + \log x \frac{dy}{dx}\right]$ ... (3); $\frac{dw}{dx} = x^x(1 + \log x)$ ... (4)"),
        ("3:00-3:20", "Substitute into equation one and make dy by dx the subject.",
         r"$y^x\left(\frac{x}{y} \frac{dy}{dx} + \log y\right) + x^y\left(\frac{y}{x} + \log x \frac{dy}{dx}\right) + x^x(1 + \log x) = 0$"),
        ("3:20-4:00", "Collect the dy by dx terms. The derivative is the negative of the remaining terms over their coefficient.",
         r"$\frac{dy}{dx} = \frac{-[y^x \log y + y \cdot x^{y - 1} + x^x(1 + \log x)]}{x \cdot y^{x - 1} + x^y \log x}$"),
    ],
    [r"$\frac{du}{dx} + \frac{dv}{dx} + \frac{dw}{dx} = 0$"],
    [("0:35", "The left side is a sum of three powers. How will you set up the work?",
      r"Put $u = y^x$, $v = x^y$, $w = x^x$; then $\frac{du}{dx} + \frac{dv}{dx} + \frac{dw}{dx} = 0$."),
     ("2:00", r"For $v = x^y$, find $\frac{dv}{dx}$.", r"$x^y\left[\frac{y}{x} + \log x \frac{dy}{dx}\right]$"),
     ("3:20", r"Solve the combined equation for $\frac{dy}{dx}$.",
      r"$\frac{-[y^x \log y + y x^{y - 1} + x^x(1 + \log x)]}{x y^{x - 1} + x^y \log x}$")],
    "Differentiate each power separately, add the results to zero and solve.", 4,
    [(r"For $u = y^{3x}$ with $y > 0$, find $\frac{du}{dx}$.", r"$y^{3x}\left[3 \log y + \frac{3x}{y} \frac{dy}{dx}\right]$"),
     (r"If $x^y + y = 7$, $x > 0$, find $\frac{dy}{dx}$.", r"$-\frac{y x^{y - 1}}{x^y \log x + 1}$")],
    "Splits a relation of three variable powers into three terms, differentiates each by logarithms and solves for the derivative.",
)

Q660 = solved(
    "C5-V660", "Exercise 5.5 Q6", "Two powers with reciprocal terms", "134",
    "Differentiate a sum of two powers that involve one over x.",
    [
        ("0:00-0:30", "Differentiate x plus one over x, raised to x, plus x raised to one plus one over x. Try it first.",
         r"$y = \left(x + \frac{1}{x}\right)^x + x^{\left(1 + \frac{1}{x}\right)}$, $x > 0$"),
        ("0:30-1:20", "Call the terms u and v. For u, take logarithms and use the product rule. The inner derivative of x plus one over x is one minus one over x squared.",
         r"$\log u = x \log\left(x + \frac{1}{x}\right)$; $\frac{du}{dx} = \left(x + \frac{1}{x}\right)^x\left[\log\left(x + \frac{1}{x}\right) + \frac{x^2 - 1}{x^2 + 1}\right]$"),
        ("1:20-1:50", "Now v. Take its logarithm and differentiate. Both factors depend on x.",
         r"$\log v = \left(1 + \frac{1}{x}\right)\log x$; $\frac{1}{v} \frac{dv}{dx} = $ left blank."),
        ("1:50-2:50", "The product rule gives minus log x over x squared plus x plus one over x squared. Combine them over x squared.",
         r"$\frac{1}{v} \frac{dv}{dx} = -\frac{\log x}{x^2} + \left(1 + \frac{1}{x}\right)\frac{1}{x} = \frac{x + 1 - \log x}{x^2}$"),
        ("2:50-3:30", "Add the two derivatives.",
         r"$\frac{dy}{dx} = \left(x + \frac{1}{x}\right)^x\left[\frac{x^2 - 1}{x^2 + 1} + \log\left(x + \frac{1}{x}\right)\right] + x^{\left(1 + \frac{1}{x}\right)}\left(\frac{x + 1 - \log x}{x^2}\right)$"),
    ],
    [r"$\frac{dy}{dx} = \frac{du}{dx} + \frac{dv}{dx}$"],
    [("0:30", "How should you start with this sum?", "Name the two powers and take the logarithm of each separately."),
     ("1:50", r"Find $\frac{1}{v} \frac{dv}{dx}$.", r"$\frac{x + 1 - \log x}{x^2}$")],
    "Each power gets its own logarithm; simplify the inner derivatives carefully.", 3.5,
    [(r"For $u = x^{\frac{1}{x}}$, $x > 0$, find $\frac{1}{u} \frac{du}{dx}$.", r"$\frac{1 - \log x}{x^2}$"),
     (r"For $u = \left(x + \frac{2}{x}\right)^x$, $x > 0$, find $\frac{1}{u} \frac{du}{dx}$.", r"$\log\left(x + \frac{2}{x}\right) + \frac{x^2 - 2}{x^2 + 2}$")],
    "Differentiates two variable powers containing reciprocals separately by logarithms and adds the results.",
)

Q661 = solved(
    "C5-V661", "Exercise 5.5 Q7", "Powers built from log x", "134",
    "Differentiate a sum of two powers in which log x is a base and an exponent.",
    [
        ("0:00-0:30", "Differentiate log x to the x plus x to the log x. Try it before watching.",
         r"$y = (\log x)^x + x^{\log x}$"),
        ("0:30-1:20", "Take x greater than one so that log x is positive. Let u be the first term. Its logarithm is x times log of log x.",
         r"$\log u = x \log(\log x)$; $\frac{du}{dx} = (\log x)^x\left[\log(\log x) + \frac{1}{\log x}\right]$"),
        ("1:20-1:50", "For v, equal to x to the log x, what is log v, and what is its derivative?",
         r"$\log v = $ left blank."),
        ("1:50-2:30", "Log v is the square of log x. Its derivative is two log x over x.",
         r"$\log v = (\log x)^2$; $\frac{dv}{dx} = x^{\log x} \cdot \frac{2 \log x}{x}$"),
        ("2:30-3:00", "Add the two derivatives.",
         r"$\frac{dy}{dx} = (\log x)^x\left[\frac{1}{\log x} + \log(\log x)\right] + 2x^{\log x} \cdot \frac{\log x}{x}$"),
    ],
    [r"$\log v = (\log x)^2$"],
    [("0:30", "Which values of $x$ make both powers suitable for logarithms?", r"$x > 1$, where $\log x > 0$."),
     ("1:50", r"Find $\frac{dv}{dx}$ for $v = x^{\log x}$.", r"$x^{\log x} \cdot \frac{2 \log x}{x}$")],
    "The logarithm of x to the log x is the square of log x.", 3,
    [(r"Differentiate $x^{2 \log x}$, $x > 0$.", r"$x^{2 \log x} \cdot \frac{4 \log x}{x}$"),
     (r"For $v = (\log x)^{2x}$, $x > 1$, find $\frac{1}{v} \frac{dv}{dx}$.", r"$2 \log(\log x) + \frac{2}{\log x}$")],
    "Differentiates two powers involving log x separately by logarithms and adds them.",
)

Q662 = solved(
    "C5-V662", "Exercise 5.5 Q8", "A variable power added to an inverse sine", "134",
    "Differentiate a sum of a variable power and an inverse trigonometric function.",
    [
        ("0:00-0:30", "Differentiate sine x to the x plus the inverse sine of root x. Which term needs logarithms? Try it.",
         r"$y = (\sin x)^x + \sin^{-1}\sqrt{x}$"),
        ("0:30-1:20", "Work between zero and one. Only the first term needs logarithms. For u equal to sine x to the x, log u is x log sine x.",
         r"$0 < x < 1$; $\log u = x \log \sin x$; $\frac{du}{dx} = (\sin x)^x (x \cot x + \log \sin x)$"),
        ("1:20-1:50", "The second term is a chain: an inverse sine of a square root. Differentiate it.",
         r"$w = \sin^{-1}\sqrt{x}$; $\frac{dw}{dx} = $ left blank."),
        ("1:50-2:30", "One over the root of one minus x, times one over two root x.",
         r"$\frac{dw}{dx} = \frac{1}{\sqrt{1 - x}} \cdot \frac{1}{2\sqrt{x}} = \frac{1}{2\sqrt{x - x^2}}$"),
        ("2:30-3:00", "Add the two pieces.",
         r"$\frac{dy}{dx} = (\sin x)^x (x \cot x + \log \sin x) + \frac{1}{2\sqrt{x - x^2}}$"),
    ],
    [r"$\frac{d}{dx}(\sin^{-1}\sqrt{x}) = \frac{1}{2\sqrt{x - x^2}}$"],
    [("0:30", "Which of the two terms needs logarithmic differentiation?", r"Only $(\sin x)^x$."),
     ("1:50", r"Differentiate $\sin^{-1}\sqrt{x}$.", r"$\frac{1}{2\sqrt{x - x^2}}$")],
    "Use logarithms only on the term that needs them.", 3,
    [(r"Differentiate $\sin^{-1}\sqrt{3x}$, $0 < x < \frac{1}{3}$.", r"$\frac{3}{2\sqrt{3x - 9x^2}}$"),
     (r"Differentiate $(\cos x)^x$, $0 < x < \frac{\pi}{2}$.", r"$(\cos x)^x (\log \cos x - x \tan x)$")],
    "Differentiates a variable power by logarithms and an inverse sine by the chain rule, then adds the derivatives.",
)

Q663 = solved(
    "C5-V663", "Exercise 5.5 Q9", "Two variable powers of x and sine x", "134",
    "Differentiate a sum of two variable powers.",
    [
        ("0:00-0:30", "Differentiate x to the sine x plus sine x to the cos x. Try the whole question first.",
         r"$y = x^{\sin x} + (\sin x)^{\cos x}$"),
        ("0:30-1:00", "Both bases must be positive, so take x between zero and pi. Name the terms u and v.",
         r"$0 < x < \pi$; $u = x^{\sin x}$, $v = (\sin x)^{\cos x}$"),
        ("1:00-1:50", "Log u is sine x log x. The product rule and multiplication by u give du by dx.",
         r"$\frac{du}{dx} = x^{\sin x}\left(\frac{\sin x}{x} + \cos x \log x\right)$"),
        ("1:50-2:20", "Your turn for v. Write log v and differentiate it.",
         r"$\log v = $ left blank."),
        ("2:20-3:10", "Log v is cos x log sine x. Its derivative is cos x cot x minus sine x log sine x.",
         r"$\frac{dv}{dx} = (\sin x)^{\cos x}(\cos x \cot x - \sin x \log \sin x)$"),
        ("3:10-4:00", "Add the two derivatives. Notice that each bracket has one term from each moving part.",
         r"$\frac{dy}{dx} = x^{\sin x}\left(\frac{\sin x}{x} + \cos x \log x\right) + (\sin x)^{\cos x}(\cos x \cot x - \sin x \log \sin x)$"),
    ],
    [r"$\frac{dy}{dx} = \frac{du}{dx} + \frac{dv}{dx}$"],
    [("0:30", r"Name an interval of positive $x$ on which both bases are positive.", r"For example $0 < x < \pi$."),
     ("2:20", r"Find $\frac{dv}{dx}$ for $v = (\sin x)^{\cos x}$.", r"$(\sin x)^{\cos x}(\cos x \cot x - \sin x \log \sin x)$")],
    "Two variable powers are differentiated independently and added.", 4,
    [(r"Differentiate $x^{\tan x}$, $0 < x < \frac{\pi}{2}$.", r"$x^{\tan x}\left(\frac{\tan x}{x} + \sec^2 x \log x\right)$"),
     (r"For $v = (\sin x)^{\sin 2x}$, $0 < x < \pi$, find $\frac{1}{v} \frac{dv}{dx}$.", r"$2 \cos 2x \log \sin x + \sin 2x \cot x$")],
    "Differentiates two variable powers by separate logarithms on the interval where both bases are positive.",
)

Q664 = solved(
    "C5-V664", "Exercise 5.5 Q10", "A variable power added to a rational function", "134",
    "Differentiate a power with exponent x cos x added to a quotient.",
    [
        ("0:00-0:30", "Differentiate x raised to x cos x, plus x squared plus one over x squared minus one. Try it first.",
         r"$y = x^{x \cos x} + \frac{x^2 + 1}{x^2 - 1}$"),
        ("0:30-1:00", "Take positive x other than one. For u, the logarithm is x cos x log x, a product of three factors.",
         r"$x > 0$, $x \ne 1$; $\log u = x \cos x \log x$"),
        ("1:00-1:50", "Differentiate one factor at a time and add. Then multiply by u.",
         r"$\frac{du}{dx} = x^{x \cos x}[\cos x \log x - x \sin x \log x + \cos x]$"),
        ("1:50-2:10", "The second term needs no logarithm. Which rule will you use, and what is the result?",
         r"$w = \frac{x^2 + 1}{x^2 - 1}$; $\frac{dw}{dx} = $ left blank."),
        ("2:10-3:00", "The quotient rule gives minus four x over the square of x squared minus one. Add the two derivatives.",
         r"$\frac{dy}{dx} = x^{x \cos x}[\cos x (1 + \log x) - x \sin x \log x] - \frac{4x}{(x^2 - 1)^2}$"),
    ],
    [r"$\log u = x \cos x \log x$"],
    [("0:30", r"Write $\log u$ for $u = x^{x \cos x}$.", r"$x \cos x \log x$"),
     ("2:10", r"Differentiate $\frac{x^2 + 1}{x^2 - 1}$.", r"$-\frac{4x}{(x^2 - 1)^2}$")],
    "A three factor logarithm is differentiated one factor at a time.", 3,
    [(r"Differentiate $\frac{x^2 + 4}{x^2 - 4}$.", r"$-\frac{16x}{(x^2 - 4)^2}$"),
     (r"For $u = x^{x \sin x}$, $x > 0$, find $\frac{1}{u} \frac{du}{dx}$.", r"$\sin x \log x + x \cos x \log x + \sin x$")],
    "Differentiates a power with a product exponent by logarithms and a rational term by the quotient rule.",
)

Q665 = solved(
    "C5-V665", "Exercise 5.5 Q11", "Two variable powers of x cos x and x sin x", "134",
    "Differentiate a sum of two powers whose bases are products.",
    [
        ("0:00-0:35", "Differentiate x cos x raised to x, plus x sine x raised to one over x. Give it a serious try first.",
         r"$y = (x \cos x)^x + (x \sin x)^{\frac{1}{x}}$"),
        ("0:35-1:00", "For x between zero and pi by two, both bases are positive. Name the terms u and v.",
         r"$0 < x < \frac{\pi}{2}$; $\log u = x(\log x + \log \cos x)$"),
        ("1:00-1:50", "Differentiate log u with the product rule. The derivative of log cos x is minus tan x.",
         r"$\frac{du}{dx} = (x \cos x)^x[1 - x \tan x + \log(x \cos x)]$"),
        ("1:50-2:20", "Now v. Its logarithm is one over x times log of x sine x. Differentiate it yourself.",
         r"$\log v = \frac{1}{x}\log(x \sin x)$; $\frac{1}{v} \frac{dv}{dx} = $ left blank."),
        ("2:20-3:20", "Two terms: minus log of x sine x over x squared, and one over x times one over x plus cot x. Combine them over x squared.",
         r"$\frac{1}{v} \frac{dv}{dx} = -\frac{\log(x \sin x)}{x^2} + \frac{1}{x}\left(\frac{1}{x} + \cot x\right) = \frac{1 + x \cot x - \log(x \sin x)}{x^2}$"),
        ("3:20-4:00", "Multiply by v and add du by dx.",
         r"$\frac{dy}{dx} = (x \cos x)^x[1 - x \tan x + \log(x \cos x)] + (x \sin x)^{\frac{1}{x}}\left[\frac{x \cot x + 1 - \log(x \sin x)}{x^2}\right]$"),
    ],
    [r"$\log u = x \log(x \cos x)$", r"$\log v = \frac{1}{x}\log(x \sin x)$"],
    [("0:35", "How will you organise the work, and where are both bases positive?",
      r"Take $u$ and $v$ separately, on $0 < x < \frac{\pi}{2}$."),
     ("2:20", r"Find $\frac{1}{v} \frac{dv}{dx}$.", r"$\frac{1 + x \cot x - \log(x \sin x)}{x^2}$")],
    "Split the logarithm of a product base into a sum before differentiating.", 4,
    [(r"For $u = (x e^x)^x$, $x > 0$, find $\frac{1}{u} \frac{du}{dx}$.", r"$\log x + 2x + 1$"),
     (r"For $v = (3x)^{\frac{1}{x}}$, $x > 0$, find $\frac{1}{v} \frac{dv}{dx}$.", r"$\frac{1 - \log 3x}{x^2}$")],
    "Differentiates two powers with product bases separately by logarithms and adds the derivatives.",
)

Q666 = solved(
    "C5-V666", "Exercise 5.5 Q12", "Two powers that add to one", "134",
    "Find dy/dx for a relation in which two mixed powers add to a constant.",
    [
        ("0:00-0:30", "Find dy by dx if x to the y plus y to the x equals one. Try it first.",
         r"$x^y + y^x = 1$"),
        ("0:30-1:00", "An honest remark first: no pair of positive numbers actually makes this sum equal to one, so we differentiate formally, as practice of the method. The left side is a sum, so name u as x to the y and v as y to the x.",
         r"Formal working: no $x > 0$, $y > 0$ satisfies the relation. $u = x^y$, $v = y^x$; $\frac{du}{dx} + \frac{dv}{dx} = 0$"),
        ("1:00-1:50", "For u, log u is y log x. Differentiate and multiply by u.",
         r"$\frac{du}{dx} = x^y\left(\frac{y}{x} + \log x \frac{dy}{dx}\right)$"),
        ("1:50-2:20", "Do the same for v equal to y to the x.",
         r"$\log v = x \log y$; $\frac{dv}{dx} = $ left blank."),
        ("2:20-3:00", "Dv by dx is y to the x times log y plus x over y dy by dx.",
         r"$\frac{dv}{dx} = y^x\left(\log y + \frac{x}{y} \frac{dy}{dx}\right)$"),
        ("3:00-3:20", "Add the two, set the sum to zero and solve for dy by dx.",
         r"$x^y\left(\frac{y}{x} + \log x \frac{dy}{dx}\right) + y^x\left(\log y + \frac{x}{y} \frac{dy}{dx}\right) = 0$"),
        ("3:20-4:00", "Gather the derivative terms and divide.",
         r"$\frac{dy}{dx} = -\frac{y x^{y - 1} + y^x \log y}{x^y \log x + x y^{x - 1}}$"),
    ],
    [r"$\frac{du}{dx} + \frac{dv}{dx} = 0$"],
    [("0:30", "The left side is a sum of two powers. How will you set up the work?",
      r"Put $u = x^y$ and $v = y^x$; then $\frac{du}{dx} + \frac{dv}{dx} = 0$."),
     ("2:20", r"For $v = y^x$, find $\frac{dv}{dx}$.", r"$y^x\left(\log y + \frac{x}{y} \frac{dy}{dx}\right)$"),
     ("3:20", r"Solve for $\frac{dy}{dx}$.", r"$-\frac{y x^{y - 1} + y^x \log y}{x^y \log x + x y^{x - 1}}$")],
    "A sum of powers is split first; the derivative is then collected from both terms.", 4,
    [(r"If $x^y + x = 3$, $x > 0$, $x \ne 1$, find $\frac{dy}{dx}$.", r"$-\frac{1 + y x^{y - 1}}{x^y \log x}$"),
     (r"If $y^x + y = 2$, $y > 0$, find $\frac{dy}{dx}$.", r"$-\frac{y^x \log y}{x y^{x - 1} + 1}$")],
    "Splits a relation between two mixed powers into two terms, differentiates each and solves for the derivative.",
)

Q667 = solved(
    "C5-V667", "Exercise 5.5 Q13", "Equal mixed powers", "134",
    "Find dy/dx when y to the x equals x to the y.",
    [
        ("0:00-0:30", "Find dy by dx if y to the x equals x to the y. Try it before watching.",
         r"$y^x = x^y$"),
        ("0:30-1:00", "Each side is a single power, so for positive x and y we take logarithms of both sides.",
         r"$x \log y = y \log x$"),
        ("1:00-1:30", "Differentiate both sides. Each side is a product.",
         r"Derivative of both sides: left blank."),
        ("1:30-2:10", "On the left, log y plus x over y dy by dx. On the right, dy by dx log x plus y over x.",
         r"$\log y + \frac{x}{y} \frac{dy}{dx} = \log x \frac{dy}{dx} + \frac{y}{x}$"),
        ("2:10-3:00", "Collect the derivative terms, divide, and clear the small fractions.",
         r"$\frac{dy}{dx}\left(\frac{x}{y} - \log x\right) = \frac{y}{x} - \log y$, so $\frac{dy}{dx} = \frac{y(y - x \log y)}{x(x - y \log x)}$"),
    ],
    [r"$x \log y = y \log x$"],
    [("0:30", "What can you do to both sides at once?", r"Take logarithms: $x \log y = y \log x$."),
     ("1:30", "Differentiate both sides with respect to $x$.", r"$\log y + \frac{x}{y} \frac{dy}{dx} = \log x \frac{dy}{dx} + \frac{y}{x}$")],
    "When both sides are single powers, one logarithm step reduces the relation to two products.", 3,
    [(r"If $y^2 = x^y$ with $x, y > 0$, find $\frac{dy}{dx}$.", r"$\frac{y^2}{x(2 - y \log x)}$"),
     (r"If $y^x = 5$ with $y > 0$ and $x \ne 0$, find $\frac{dy}{dx}$.", r"$-\frac{y \log y}{x}$")],
    "Takes logarithms of both sides of a relation between mixed powers, differentiates and solves for the derivative.",
)

Q668 = solved(
    "C5-V668", "Exercise 5.5 Q14", "Powers of two cosines", "134",
    "Find dy/dx for a relation between powers of cos x and cos y.",
    [
        ("0:00-0:30", "Find dy by dx if cos x to the y equals cos y to the x. Try it first.",
         r"$(\cos x)^y = (\cos y)^x$"),
        ("0:30-1:00", "Where both cosines are positive we take logarithms of both sides.",
         r"$y \log \cos x = x \log \cos y$"),
        ("1:00-1:30", "Differentiate. Take care with the chain inside log cos y.",
         r"Derivative of both sides: left blank."),
        ("1:30-2:20", "Left: dy by dx log cos x minus y tan x. Right: log cos y minus x tan y dy by dx.",
         r"$\frac{dy}{dx}\log \cos x - y \tan x = \log \cos y - x \tan y \frac{dy}{dx}$"),
        ("2:20-3:00", "Collect the derivative terms and divide.",
         r"$\frac{dy}{dx} = \frac{y \tan x + \log \cos y}{x \tan y + \log \cos x}$"),
    ],
    [r"$y \log \cos x = x \log \cos y$"],
    [("0:30", "Write the relation after taking logarithms of both sides.", r"$y \log \cos x = x \log \cos y$"),
     ("1:30", "Differentiate both sides with respect to $x$.",
      r"$\frac{dy}{dx}\log \cos x - y \tan x = \log \cos y - x \tan y \frac{dy}{dx}$")],
    "The chain rule on log cos y brings a derivative of y on the right side too.", 3,
    [(r"For $(\sin x)^y = (\sin y)^x$ with $\sin x, \sin y > 0$, write the equation obtained on taking logarithms.", r"$y \log \sin x = x \log \sin y$"),
     (r"If $(\cos x)^y = 2$, $0 < x < \frac{\pi}{2}$, find $\frac{dy}{dx}$.", r"$\frac{y \tan x}{\log \cos x}$")],
    "Takes logarithms of both sides of a relation between powers of cosines and solves for the derivative.",
)

Q669 = solved(
    "C5-V669", "Exercise 5.5 Q15", "A product equal to an exponential", "134",
    "Find dy/dx when x y equals e to the x minus y.",
    [
        ("0:00-0:30", "Find dy by dx if x y equals e to the x minus y. Try it first.",
         r"$xy = e^{(x - y)}$"),
        ("0:30-1:00", "The right side is positive, so x and y have the same sign. Take both positive and apply logarithms.",
         r"$\log x + \log y = x - y$"),
        ("1:00-1:30", "Differentiate both sides term by term.",
         r"Derivative of both sides: left blank."),
        ("1:30-2:10", "One over x plus one over y dy by dx equals one minus dy by dx.",
         r"$\frac{1}{x} + \frac{1}{y} \frac{dy}{dx} = 1 - \frac{dy}{dx}$"),
        ("2:10-3:00", "Bring the derivative terms together and simplify. If both x and y are negative the same formula results.",
         r"$\frac{dy}{dx}\left(1 + \frac{1}{y}\right) = 1 - \frac{1}{x}$, so $\frac{dy}{dx} = \frac{y(x - 1)}{x(y + 1)}$"),
    ],
    [r"$\log x + \log y = x - y$"],
    [("0:30", "How can logarithms simplify this relation?", r"$\log x + \log y = x - y$"),
     ("1:30", "Differentiate both sides with respect to $x$.", r"$\frac{1}{x} + \frac{1}{y} \frac{dy}{dx} = 1 - \frac{dy}{dx}$")],
    "Logarithms turn a product equal to an exponential into a simple sum.", 3,
    [(r"If $xy = e^{y - x}$ with $x, y > 0$ and $y \ne 1$, find $\frac{dy}{dx}$.", r"$\frac{y(x + 1)}{x(y - 1)}$"),
     (r"If $x = e^{x - y}$, $x > 0$, find $\frac{dy}{dx}$.", r"$\frac{x - 1}{x}$")],
    "Takes logarithms of a product equal to an exponential, differentiates and solves for the derivative.",
)

Q670 = solved(
    "C5-V670", "Exercise 5.5 Q16", "A product of four factors and its derivative at one", "134",
    "Differentiate a product of four factors and evaluate the derivative at 1.",
    [
        ("0:00-0:30", "Find the derivative of one plus x, times one plus x squared, times one plus x to the fourth, times one plus x to the eighth, and hence f dash of one. Try it.",
         r"$f(x) = (1 + x)(1 + x^2)(1 + x^4)(1 + x^8)$"),
        ("0:30-1:10", "For x greater than minus one every factor is positive. Logarithms give a sum of four terms.",
         r"$\log f(x) = \log(1 + x) + \log(1 + x^2) + \log(1 + x^4) + \log(1 + x^8)$"),
        ("1:10-1:40", "Differentiate, then multiply by f of x.",
         r"$\frac{f'(x)}{f(x)} = $ left blank."),
        ("1:40-2:30", "Each term is the derivative of the factor over the factor.",
         r"$f'(x) = f(x)\left[\frac{1}{1 + x} + \frac{2x}{1 + x^2} + \frac{4x^3}{1 + x^4} + \frac{8x^7}{1 + x^8}\right]$"),
        ("2:30-2:50", "Now evaluate at x equal to one. What is f of one, and what is the bracket?",
         r"$f(1) = $ blank, bracket $=$ blank."),
        ("2:50-3:30", "F of one is sixteen and the bracket is fifteen over two, so f dash of one is one hundred and twenty.",
         r"$f'(1) = 16 \times \frac{15}{2} = 120$"),
    ],
    [r"$\frac{f'(x)}{f(x)} = \frac{1}{1 + x} + \frac{2x}{1 + x^2} + \frac{4x^3}{1 + x^4} + \frac{8x^7}{1 + x^8}$"],
    [("0:30", "How can you avoid applying the product rule again and again?",
      "Take logarithms, which turn the four factors into a sum of four terms."),
     ("1:40", r"Find $\frac{f'(x)}{f(x)}$.", r"$\frac{1}{1 + x} + \frac{2x}{1 + x^2} + \frac{4x^3}{1 + x^4} + \frac{8x^7}{1 + x^8}$"),
     ("2:50", r"Find $f(1)$ and the value of the bracket at $x = 1$.", r"$16$ and $\frac{15}{2}$")],
    "At a convenient point the logarithmic derivative is a quick sum of numbers.", 3.5,
    [(r"If $g(x) = (1 + x)(1 + x^2)$, find $g'(1)$.", r"$6$"),
     (r"If $h(x) = (1 + 2x)(1 + 3x)(1 + 4x)$, find $h'(0)$.", r"$9$")],
    "Differentiates a product of four factors by logarithms and evaluates the derivative at one.",
)

Q671 = solved(
    "C5-V671", "Exercise 5.5 Q17", "One product differentiated in three ways", "134",
    "Differentiate a product of a quadratic and a cubic by three methods and compare the answers.",
    [
        ("0:00-0:30", "Differentiate x squared minus five x plus eight, times x cubed plus seven x plus nine, by the product rule, by expansion and by logarithms. Do they agree? Try all three first.",
         r"$y = (x^2 - 5x + 8)(x^3 + 7x + 9)$"),
        ("0:30-1:20", "First, the product rule. Differentiate each factor once and keep the other.",
         r"$\frac{dy}{dx} = (2x - 5)(x^3 + 7x + 9) + (x^2 - 5x + 8)(3x^2 + 7) = 5x^4 - 20x^3 + 45x^2 - 52x + 11$"),
        ("1:20-1:40", "Second, expand. What single polynomial do you get before differentiating?",
         r"$y = $ left blank."),
        ("1:40-2:30", "The product is x to the fifth minus five x to the fourth plus fifteen x cubed minus twenty six x squared plus eleven x plus seventy two. Differentiating term by term gives the same quartic.",
         r"$y = x^5 - 5x^4 + 15x^3 - 26x^2 + 11x + 72$, $\frac{dy}{dx} = 5x^4 - 20x^3 + 45x^2 - 52x + 11$"),
        ("2:30-3:00", "Third, logarithms. For x greater than minus one both factors are positive. Write one over y times dy by dx.",
         r"$\log y = \log(x^2 - 5x + 8) + \log(x^3 + 7x + 9)$"),
        ("3:00-4:00", "Multiplying by y cancels each denominator, which brings back the product rule expression. All three methods give the same answer.",
         r"$\frac{dy}{dx} = y\left[\frac{2x - 5}{x^2 - 5x + 8} + \frac{3x^2 + 7}{x^3 + 7x + 9}\right] = 5x^4 - 20x^3 + 45x^2 - 52x + 11$"),
    ],
    [r"$\frac{dy}{dx} = 5x^4 - 20x^3 + 45x^2 - 52x + 11$"],
    [("0:30", "Write the derivative by the product rule, before simplifying.",
      r"$(2x - 5)(x^3 + 7x + 9) + (x^2 - 5x + 8)(3x^2 + 7)$"),
     ("1:40", "Expand the product into a single polynomial.", r"$x^5 - 5x^4 + 15x^3 - 26x^2 + 11x + 72$"),
     ("3:00", r"Differentiate $\log y$ and multiply by $y$. What expression appears, and does it match the first two methods?",
      r"$(2x - 5)(x^3 + 7x + 9) + (3x^2 + 7)(x^2 - 5x + 8)$, which matches.")],
    "Three valid methods must give one derivative.", 4,
    [(r"Differentiate $(x^2 + 1)(x^3 + 2)$ and simplify.", r"$5x^4 + 3x^2 + 4x$"),
     (r"For $y = (x + 2)(x^2 + 3)$, $x > -2$, find $\frac{1}{y} \frac{dy}{dx}$.", r"$\frac{1}{x + 2} + \frac{2x}{x^2 + 3}$")],
    "Differentiates one product by the product rule, by expansion and by logarithms and shows that the results coincide.",
)

Q672 = solved(
    "C5-V672", "Exercise 5.5 Q18", "The product rule for three functions", "134",
    "Prove the product rule for three functions in two ways.",
    [
        ("0:00-0:30", "If u, v and w are functions of x, show the three function product rule in two ways. First by the product rule applied twice, second by logarithms. Try both.",
         r"$\frac{d}{dx}(u \cdot v \cdot w) = \frac{du}{dx} v \cdot w + u \cdot \frac{dv}{dx} \cdot w + u \cdot v \frac{dw}{dx}$"),
        ("0:30-1:00", "First way: think of u times the bracket v w, and apply the rule for two functions.",
         r"$\frac{d}{dx}[u \cdot (vw)] = \frac{du}{dx}(vw) + u \frac{d}{dx}(vw)$"),
        ("1:00-1:30", "Now apply the rule once more to the bracket and finish the first proof.",
         r"$\frac{d}{dx}(vw) = $ left blank."),
        ("1:30-2:10", "The derivative of v w is v dash w plus v w dash. Substituting gives three terms.",
         r"$= \frac{du}{dx} vw + u \frac{dv}{dx} w + uv \frac{dw}{dx}$"),
        ("2:10-2:40", "Second way: let y equal u v w, all positive. What do you get after taking logarithms and differentiating?",
         r"$y = uvw$; $\frac{1}{y} \frac{dy}{dx} = $ left blank."),
        ("2:40-3:30", "One over y dy by dx is the sum of the three logarithmic derivatives. Multiply by y equals u v w, and each fraction cancels its own factor. The two proofs agree.",
         r"$\frac{dy}{dx} = uvw\left[\frac{1}{u}\frac{du}{dx} + \frac{1}{v}\frac{dv}{dx} + \frac{1}{w}\frac{dw}{dx}\right] = \frac{du}{dx} vw + u \frac{dv}{dx} w + uv \frac{dw}{dx}$"),
    ],
    [r"$\log y = \log u + \log v + \log w$"],
    [("0:30", "You know the rule for a product of two functions. How can it be used on three?",
      r"Group two of them, for example $u \cdot (vw)$."),
     ("1:30", r"Differentiate $vw$ and substitute.", r"$\frac{d}{dx}(vw) = \frac{dv}{dx} w + v \frac{dw}{dx}$"),
     ("2:40", r"For $y = uvw$ with positive factors, find $\frac{1}{y} \frac{dy}{dx}$.",
      r"$\frac{1}{u}\frac{du}{dx} + \frac{1}{v}\frac{dv}{dx} + \frac{1}{w}\frac{dw}{dx}$")],
    "Each term of the result differentiates exactly one factor.", 3.5,
    [(r"Differentiate $x \cdot e^x \cdot \sin x$.", r"$e^x \sin x + x e^x \sin x + x e^x \cos x$"),
     (r"The product rule is applied to a product of five differentiable functions. How many terms does the derivative have?", r"$5$")],
    "Proves the product rule for three functions by repeating the two function rule and again by logarithmic differentiation.",
)

# ------------------------------------------------------------------ questions
IMPL30 = "y**x + x**y + x**x - a**b"
QUESTIONS = [
    q(qid="eg27", kind="example", page=131, level="medium", video=Q651,
      question=r"Differentiate $\sqrt{\frac{(x - 3)(x^2 + 4)}{3x^2 + 4x + 5}}$ w.r.t. $x$.",
      steps=[r"Let $y = \sqrt{\frac{(x - 3)(x^2 + 4)}{3x^2 + 4x + 5}}$. We take $x > 3$, so that $y > 0$ and each factor has a logarithm. (The other two factors, $x^2 + 4$ and $3x^2 + 4x + 5$, are positive for every real $x$.)",
             r"Taking logarithm on both sides: $\log y = \frac{1}{2}[\log(x - 3) + \log(x^2 + 4) - \log(3x^2 + 4x + 5)]$.",
             r"Differentiating both sides w.r.t. $x$: $\frac{1}{y} \cdot \frac{dy}{dx} = \frac{1}{2}\left[\frac{1}{x - 3} + \frac{2x}{x^2 + 4} - \frac{6x + 4}{3x^2 + 4x + 5}\right]$.",
             r"So $\frac{dy}{dx} = \frac{y}{2}\left[\frac{1}{x - 3} + \frac{2x}{x^2 + 4} - \frac{6x + 4}{3x^2 + 4x + 5}\right]$, and we replace $y$ by the given expression."],
      answer=r"$\frac{dy}{dx} = \frac{1}{2}\sqrt{\frac{(x - 3)(x^2 + 4)}{3x^2 + 4x + 5}}\left[\frac{1}{x - 3} + \frac{2x}{x^2 + 4} - \frac{6x + 4}{3x^2 + 4x + 5}\right]$ for $x > 3$.",
      verify=near("sqrt((x - 3)*(x**2 + 4)/(3*x**2 + 4*x + 5))",
                  "R(1, 2)*sqrt((x - 3)*(x**2 + 4)/(3*x**2 + 4*x + 5))*(1/(x - 3) + 2*x/(x**2 + 4) - (6*x + 4)/(3*x**2 + 4*x + 5))",
                  "4", "7", "R(31, 3)")),

    q(qid="eg28", kind="example", page=131, level="easy", video=Q652,
      question=r"Differentiate $a^x$ w.r.t. $x$, where $a$ is a positive constant.",
      steps=[r"Let $y = a^x$. Since $a > 0$, $y > 0$ and $\log y = x \log a$.",
             r"Differentiating both sides w.r.t. $x$: $\frac{1}{y} \frac{dy}{dx} = \log a$, as $\log a$ is a constant.",
             r"So $\frac{dy}{dx} = y \log a$. Thus $\frac{d}{dx}(a^x) = a^x \log a$.",
             r"Alternatively, $\frac{d}{dx}(a^x) = \frac{d}{dx}(e^{x \log a}) = e^{x \log a} \frac{d}{dx}(x \log a) = e^{x \log a} \cdot \log a = a^x \log a$."],
      answer=r"$\frac{d}{dx}(a^x) = a^x \log a$.",
      verify=["eq(diff(a**x, x), a**x*log(a))", "eq(diff(exp(x*log(a)), x), exp(x*log(a))*log(a))"]),

    q(qid="eg29", kind="example", page=132, level="medium", video=Q653,
      question=r"Differentiate $x^{\sin x}$, $x > 0$ w.r.t. $x$.",
      steps=[r"Let $y = x^{\sin x}$. Taking logarithm on both sides: $\log y = \sin x \log x$.",
             r"Therefore $\frac{1}{y} \cdot \frac{dy}{dx} = \sin x \frac{d}{dx}(\log x) + \log x \frac{d}{dx}(\sin x)$, by the product rule.",
             r"So $\frac{1}{y} \frac{dy}{dx} = (\sin x)\frac{1}{x} + \log x \cos x$.",
             r"Hence $\frac{dy}{dx} = y\left[\frac{\sin x}{x} + \cos x \log x\right] = x^{\sin x}\left[\frac{\sin x}{x} + \cos x \log x\right]$.",
             r"This can also be written as $x^{\sin x - 1} \cdot \sin x + x^{\sin x} \cdot \cos x \log x$."],
      answer=r"$\frac{dy}{dx} = x^{\sin x - 1} \cdot \sin x + x^{\sin x} \cdot \cos x \log x$.",
      verify=near("x**sin(x)", "x**(sin(x) - 1)*sin(x) + x**sin(x)*cos(x)*log(x)", "R(1, 2)", "2", "5")),

    q(qid="ex5.5.q1", kind="exercise", page=134, level="medium", assign="c", video=Q654,
      question=D_INSTR + "\n" + r"$\cos x \cdot \cos 2x \cdot \cos 3x$",
      steps=[r"Let $y = \cos x \cdot \cos 2x \cdot \cos 3x$. Work first where all three factors are positive, for example $0 < x < \frac{\pi}{6}$.",
             r"$\log y = \log \cos x + \log \cos 2x + \log \cos 3x$.",
             r"Differentiating: $\frac{1}{y} \frac{dy}{dx} = -\tan x - 2 \tan 2x - 3 \tan 3x$, using the chain rule on each term.",
             r"So $\frac{dy}{dx} = -y(\tan x + 2 \tan 2x + 3 \tan 3x)$.",
             r"Multiplied out, this is the same as the product rule result, which needs no sign condition, so it holds for every real $x$ in the form $-(\sin x \cos 2x \cos 3x + 2 \cos x \sin 2x \cos 3x + 3 \cos x \cos 2x \sin 3x)$."],
      answer=r"$\frac{dy}{dx} = -\cos x \cos 2x \cos 3x (\tan x + 2 \tan 2x + 3 \tan 3x)$ where the tangents are defined; multiplied out, the same result holds for every real $x$.",
      verify=near("cos(x)*cos(2*x)*cos(3*x)", "-cos(x)*cos(2*x)*cos(3*x)*(tan(x) + 2*tan(2*x) + 3*tan(3*x))", "R(1, 3)", "R(2, 7)")
             + near("cos(x)*cos(2*x)*cos(3*x)",
                    "-(sin(x)*cos(2*x)*cos(3*x) + 2*cos(x)*sin(2*x)*cos(3*x) + 3*cos(x)*cos(2*x)*sin(3*x))", "2", "4")),

    q(qid="ex5.5.q2", kind="exercise", page=134, level="medium", assign="a", video=Q655,
      question=D_INSTR + "\n" + r"$\sqrt{\frac{(x - 1)(x - 2)}{(x - 3)(x - 4)(x - 5)}}$",
      steps=[r"Let $y = \sqrt{\frac{(x - 1)(x - 2)}{(x - 3)(x - 4)(x - 5)}}$. Take $x > 5$, so that all five factors are positive.",
             r"$\log y = \frac{1}{2}[\log(x - 1) + \log(x - 2) - \log(x - 3) - \log(x - 4) - \log(x - 5)]$.",
             r"Differentiating: $\frac{1}{y} \frac{dy}{dx} = \frac{1}{2}\left[\frac{1}{x - 1} + \frac{1}{x - 2} - \frac{1}{x - 3} - \frac{1}{x - 4} - \frac{1}{x - 5}\right]$.",
             r"Multiply by $y$.",
             r"The quantity under the root is also positive for $1 < x < 2$ and $3 < x < 4$. There some factors are negative, and we write for example $\log(4 - x)$, whose derivative is again $\frac{1}{x - 4}$. So the same formula holds."],
      answer=r"$\frac{dy}{dx} = \frac{1}{2}\sqrt{\frac{(x - 1)(x - 2)}{(x - 3)(x - 4)(x - 5)}}\left[\frac{1}{x - 1} + \frac{1}{x - 2} - \frac{1}{x - 3} - \frac{1}{x - 4} - \frac{1}{x - 5}\right]$, wherever the quantity under the root is positive.",
      verify=near("sqrt((x - 1)*(x - 2)/((x - 3)*(x - 4)*(x - 5)))",
                  "R(1, 2)*sqrt((x - 1)*(x - 2)/((x - 3)*(x - 4)*(x - 5)))*(1/(x - 1) + 1/(x - 2) - 1/(x - 3) - 1/(x - 4) - 1/(x - 5))",
                  "6", "R(3, 2)", "R(7, 2)")),

    q(qid="ex5.5.q3", kind="exercise", page=134, level="medium", assign="b", video=Q656,
      question=D_INSTR + "\n" + r"$(\log x)^{\cos x}$",
      hints=["Which parts of this power vary with $x$: the base, the exponent or both?",
             "Decide for which $x$ the base is positive before using logarithms.",
             r"In $\log y$ there is a logarithm of a logarithm. Which rule differentiates it?"],
      errors=[(r"$\frac{dy}{dx} = \cos x (\log x)^{\cos x - 1} \cdot \frac{1}{x}$",
               r"This treats the exponent as a constant. The exponent $\cos x$ also varies, so a term containing its derivative is missing."),
              (r"$\frac{d}{dx}\log(\log x) = \frac{1}{\log x}$",
               r"Apply the chain rule: multiply by the derivative $\frac{1}{x}$ of the inner function $\log x$.")],
      steps=[r"Let $y = (\log x)^{\cos x}$. We need $\log x > 0$, so take $x > 1$.",
             r"$\log y = \cos x \log(\log x)$.",
             r"Differentiating by the product and chain rules: $\frac{1}{y} \frac{dy}{dx} = \cos x \cdot \frac{1}{\log x} \cdot \frac{1}{x} - \sin x \log(\log x)$.",
             r"Multiply by $y = (\log x)^{\cos x}$."],
      answer=r"$\frac{dy}{dx} = (\log x)^{\cos x}\left[\frac{\cos x}{x \log x} - \sin x \log(\log x)\right]$ for $x > 1$.",
      verify=near("log(x)**cos(x)", "log(x)**cos(x)*(cos(x)/(x*log(x)) - sin(x)*log(log(x)))", "2", "3", "7")),

    q(qid="ex5.5.q4", kind="exercise", page=134, level="medium", assign="b", video=Q657,
      question=D_INSTR + "\n" + r"$x^x - 2^{\sin x}$",
      hints=["Is the expression one power, or a difference of two powers?",
             "Give each term its own name and take the logarithm of one term at a time.",
             "In the second term the base is a constant. What does its logarithm look like?"],
      errors=[(r"Writing $\log y = x \log x - \sin x \log 2$",
               "A logarithm does not split a difference. Take the logarithm of each term separately."),
              (r"$\frac{d}{dx}(2^{\sin x}) = 2^{\sin x} \cos x$",
               r"The factor $\log 2$ is missing: the base is $2$, not $e$.")],
      steps=[r"Let $y = u - v$ with $u = x^x$ and $v = 2^{\sin x}$, where $x > 0$.",
             r"$\log u = x \log x$, so $\frac{1}{u} \frac{du}{dx} = 1 + \log x$ and $\frac{du}{dx} = x^x(1 + \log x)$.",
             r"$\log v = \sin x \log 2$, so $\frac{1}{v} \frac{dv}{dx} = \cos x \log 2$ and $\frac{dv}{dx} = 2^{\sin x} \cos x \log 2$.",
             r"Therefore $\frac{dy}{dx} = \frac{du}{dx} - \frac{dv}{dx}$."],
      answer=r"$\frac{dy}{dx} = x^x(1 + \log x) - 2^{\sin x} \cos x \log 2$ for $x > 0$.",
      verify=near("x**x - 2**sin(x)", "x**x*(1 + log(x)) - 2**sin(x)*cos(x)*log(2)", "R(1, 2)", "2", "4")),

    q(qid="ex5.5.q5", kind="exercise", page=134, level="easy", assign="c", video=Q658,
      question=D_INSTR + "\n" + r"$(x + 3)^2 \cdot (x + 4)^3 \cdot (x + 5)^4$",
      steps=[r"Let $y = (x + 3)^2 (x + 4)^3 (x + 5)^4$ and take $x > -3$, so that all factors are positive.",
             r"$\log y = 2 \log(x + 3) + 3 \log(x + 4) + 4 \log(x + 5)$.",
             r"$\frac{1}{y} \frac{dy}{dx} = \frac{2}{x + 3} + \frac{3}{x + 4} + \frac{4}{x + 5}$.",
             r"$\frac{dy}{dx} = (x + 3)(x + 4)^2(x + 5)^3[2(x + 4)(x + 5) + 3(x + 3)(x + 5) + 4(x + 3)(x + 4)]$.",
             r"The bracket equals $9x^2 + 70x + 133$. The result is a polynomial identity, so it holds for every real $x$."],
      answer=r"$\frac{dy}{dx} = (x + 3)(x + 4)^2(x + 5)^3(9x^2 + 70x + 133)$.",
      verify=["eq(diff((x + 3)**2*(x + 4)**3*(x + 5)**4, x), (x + 3)*(x + 4)**2*(x + 5)**3*(9*x**2 + 70*x + 133))"]),

    q(qid="eg30", kind="example", page=132, level="hard", video=Q659,
      question=r"Find $\frac{dy}{dx}$, if $y^x + x^y + x^x = a^b$.",
      steps=[r"We take $x > 0$, $y > 0$ and $a > 0$, so that the powers have logarithms. Put $u = y^x$, $v = x^y$ and $w = x^x$. Then $u + v + w = a^b$.",
             r"Since $a^b$ is a constant, $\frac{du}{dx} + \frac{dv}{dx} + \frac{dw}{dx} = 0$ ... (1)",
             r"Now $\log u = x \log y$. So $\frac{1}{u} \frac{du}{dx} = x \cdot \frac{1}{y} \frac{dy}{dx} + \log y \cdot 1$, giving $\frac{du}{dx} = y^x\left[\frac{x}{y} \frac{dy}{dx} + \log y\right]$ ... (2)",
             r"Also $\log v = y \log x$. So $\frac{1}{v} \frac{dv}{dx} = y \cdot \frac{1}{x} + \log x \cdot \frac{dy}{dx}$, giving $\frac{dv}{dx} = x^y\left[\frac{y}{x} + \log x \frac{dy}{dx}\right]$ ... (3)",
             r"Again $\log w = x \log x$. So $\frac{1}{w} \frac{dw}{dx} = x \cdot \frac{1}{x} + \log x \cdot 1$, giving $\frac{dw}{dx} = x^x(1 + \log x)$ ... (4)",
             r"From (1), (2), (3) and (4): $y^x\left(\frac{x}{y} \frac{dy}{dx} + \log y\right) + x^y\left(\frac{y}{x} + \log x \frac{dy}{dx}\right) + x^x(1 + \log x) = 0$.",
             r"So $(x \cdot y^{x - 1} + x^y \log x)\frac{dy}{dx} = -x^x(1 + \log x) - y \cdot x^{y - 1} - y^x \log y$, and we divide where the coefficient is not zero."],
      answer=r"$\frac{dy}{dx} = \frac{-[y^x \log y + y \cdot x^{y - 1} + x^x(1 + \log x)]}{x \cdot y^{x - 1} + x^y \log x}$.",
      verify=["abs(N((-diff(%s, x)/diff(%s, y) - (-(y**x*log(y) + y*x**(y - 1) + x**x*(1 + log(x)))/(x*y**(x - 1) + x**y*log(x)))).subs({x: %s, y: %s}), 30)) < 1e-12"
              % (IMPL30, IMPL30, p, r) for p, r in (("R(3, 2)", "R(7, 5)"), ("3", "R(1, 2)"))]),

    q(qid="ex5.5.q6", kind="exercise", page=134, level="hard", assign="b", video=Q660,
      question=D_INSTR + "\n" + r"$\left(x + \frac{1}{x}\right)^x + x^{\left(1 + \frac{1}{x}\right)}$",
      hints=["Name the two terms $u$ and $v$. Can one logarithm handle both?",
             r"For $u$, the logarithm is a product, and the inner function $x + \frac{1}{x}$ has its own derivative.",
             "For $v$, the exponent also depends on $x$, so both factors of its logarithm must be differentiated."],
      errors=[(r"$\frac{dv}{dx} = \left(1 + \frac{1}{x}\right)x^{\frac{1}{x}}$",
               "This is the power rule with the exponent frozen. The exponent contains $x$, so use logarithms."),
              (r"$\frac{1}{u} \frac{du}{dx} = \log\left(x + \frac{1}{x}\right) + \frac{x}{x + \frac{1}{x}}$",
               r"The derivative of the inner function $x + \frac{1}{x}$, which is $1 - \frac{1}{x^2}$, must multiply the fraction.")],
      steps=[r"Take $x > 0$. Let $y = u + v$ with $u = \left(x + \frac{1}{x}\right)^x$ and $v = x^{\left(1 + \frac{1}{x}\right)}$.",
             r"$\log u = x \log\left(x + \frac{1}{x}\right)$, so $\frac{1}{u} \frac{du}{dx} = \log\left(x + \frac{1}{x}\right) + x \cdot \frac{1 - \frac{1}{x^2}}{x + \frac{1}{x}} = \log\left(x + \frac{1}{x}\right) + \frac{x^2 - 1}{x^2 + 1}$.",
             r"$\log v = \left(1 + \frac{1}{x}\right)\log x$, so $\frac{1}{v} \frac{dv}{dx} = -\frac{1}{x^2}\log x + \left(1 + \frac{1}{x}\right)\frac{1}{x} = \frac{x + 1 - \log x}{x^2}$.",
             r"Then $\frac{dy}{dx} = \frac{du}{dx} + \frac{dv}{dx}$."],
      answer=r"$\frac{dy}{dx} = \left(x + \frac{1}{x}\right)^x\left[\frac{x^2 - 1}{x^2 + 1} + \log\left(x + \frac{1}{x}\right)\right] + x^{\left(1 + \frac{1}{x}\right)}\left(\frac{x + 1 - \log x}{x^2}\right)$ for $x > 0$.",
      verify=near("(x + 1/x)**x + x**(1 + 1/x)",
                  "(x + 1/x)**x*((x**2 - 1)/(x**2 + 1) + log(x + 1/x)) + x**(1 + 1/x)*(x + 1 - log(x))/x**2",
                  "R(1, 2)", "2", "3")),

    q(qid="ex5.5.q7", kind="exercise", page=134, level="medium", assign="c", video=Q661,
      question=D_INSTR + "\n" + r"$(\log x)^x + x^{\log x}$",
      steps=[r"Take $x > 1$, so that $\log x > 0$. Let $y = u + v$ with $u = (\log x)^x$ and $v = x^{\log x}$.",
             r"$\log u = x \log(\log x)$, so $\frac{1}{u} \frac{du}{dx} = \log(\log x) + x \cdot \frac{1}{\log x} \cdot \frac{1}{x} = \log(\log x) + \frac{1}{\log x}$.",
             r"$\log v = \log x \cdot \log x = (\log x)^2$, so $\frac{1}{v} \frac{dv}{dx} = \frac{2 \log x}{x}$.",
             r"$\frac{dy}{dx} = \frac{du}{dx} + \frac{dv}{dx}$."],
      answer=r"$\frac{dy}{dx} = (\log x)^x\left[\frac{1}{\log x} + \log(\log x)\right] + x^{\log x} \cdot \frac{2 \log x}{x}$ for $x > 1$.",
      verify=near("log(x)**x + x**log(x)", "log(x)**x*(1/log(x) + log(log(x))) + x**log(x)*2*log(x)/x", "2", "3", "5")),

    q(qid="ex5.5.q8", kind="exercise", page=134, level="medium", assign="b", video=Q662,
      question=D_INSTR + "\n" + r"$(\sin x)^x + \sin^{-1}\sqrt{x}$",
      hints=["Treat the two terms separately. Only one of them has a variable base and a variable exponent.",
             r"For the first term, write down the logarithm of $(\sin x)^x$.",
             r"For the second term use the chain rule, with $\sqrt{x}$ as the inner function."],
      errors=[(r"$\frac{d}{dx}(\sin^{-1}\sqrt{x}) = \frac{1}{\sqrt{1 - x}}$",
               r"Multiply by the derivative of the inner function, $\frac{1}{2\sqrt{x}}$."),
              (r"$\frac{d}{dx}(\sin x)^x = x(\sin x)^{x - 1}\cos x$",
               r"This treats the exponent as a constant. The term $(\sin x)^x \log \sin x$ is missing.")],
      steps=[r"Take $0 < x < 1$, where $\sin x > 0$ and $\sin^{-1}\sqrt{x}$ is differentiable. Let $y = u + w$ with $u = (\sin x)^x$ and $w = \sin^{-1}\sqrt{x}$.",
             r"$\log u = x \log \sin x$, so $\frac{1}{u} \frac{du}{dx} = \log \sin x + x \cdot \frac{\cos x}{\sin x} = x \cot x + \log \sin x$.",
             r"$\frac{dw}{dx} = \frac{1}{\sqrt{1 - (\sqrt{x})^2}} \cdot \frac{1}{2\sqrt{x}} = \frac{1}{2\sqrt{x - x^2}}$.",
             r"Add the two derivatives."],
      answer=r"$\frac{dy}{dx} = (\sin x)^x(x \cot x + \log \sin x) + \frac{1}{2\sqrt{x - x^2}}$ for $0 < x < 1$.",
      verify=near("sin(x)**x + asin(sqrt(x))", "sin(x)**x*(x*cot(x) + log(sin(x))) + 1/(2*sqrt(x - x**2))", "R(1, 4)", "R(1, 2)", "R(9, 10)")),

    q(qid="ex5.5.q9", kind="exercise", page=134, level="medium", assign="a", video=Q663,
      question=D_INSTR + "\n" + r"$x^{\sin x} + (\sin x)^{\cos x}$",
      steps=[r"Both bases must be positive, so take $0 < x < \pi$. Let $y = u + v$ with $u = x^{\sin x}$ and $v = (\sin x)^{\cos x}$.",
             r"$\log u = \sin x \log x$, so $\frac{du}{dx} = x^{\sin x}\left(\frac{\sin x}{x} + \cos x \log x\right)$.",
             r"$\log v = \cos x \log \sin x$, so $\frac{1}{v} \frac{dv}{dx} = \cos x \cdot \frac{\cos x}{\sin x} - \sin x \log \sin x = \cos x \cot x - \sin x \log \sin x$.",
             r"$\frac{dy}{dx} = \frac{du}{dx} + \frac{dv}{dx}$."],
      answer=r"$\frac{dy}{dx} = x^{\sin x}\left(\frac{\sin x}{x} + \cos x \log x\right) + (\sin x)^{\cos x}(\cos x \cot x - \sin x \log \sin x)$ for $0 < x < \pi$.",
      verify=near("x**sin(x) + sin(x)**cos(x)",
                  "x**sin(x)*(sin(x)/x + cos(x)*log(x)) + sin(x)**cos(x)*(cos(x)*cot(x) - sin(x)*log(sin(x)))",
                  "R(1, 2)", "2", "3")),

    q(qid="ex5.5.q10", kind="exercise", page=134, level="hard", assign="c", video=Q664,
      question=D_INSTR + "\n" + r"$x^{x \cos x} + \frac{x^2 + 1}{x^2 - 1}$",
      steps=[r"Take $x > 0$ and $x \ne 1$. Let $y = u + w$ with $u = x^{x \cos x}$ and $w = \frac{x^2 + 1}{x^2 - 1}$.",
             r"$\log u = x \cos x \log x$, so $\frac{1}{u} \frac{du}{dx} = \cos x \log x - x \sin x \log x + x \cos x \cdot \frac{1}{x} = \cos x(1 + \log x) - x \sin x \log x$.",
             r"By the quotient rule, $\frac{dw}{dx} = \frac{2x(x^2 - 1) - 2x(x^2 + 1)}{(x^2 - 1)^2} = -\frac{4x}{(x^2 - 1)^2}$.",
             r"$\frac{dy}{dx} = \frac{du}{dx} + \frac{dw}{dx}$."],
      answer=r"$\frac{dy}{dx} = x^{x \cos x}[\cos x(1 + \log x) - x \sin x \log x] - \frac{4x}{(x^2 - 1)^2}$ for $x > 0$, $x \ne 1$.",
      verify=near("x**(x*cos(x)) + (x**2 + 1)/(x**2 - 1)",
                  "x**(x*cos(x))*(cos(x)*(1 + log(x)) - x*sin(x)*log(x)) - 4*x/(x**2 - 1)**2",
                  "R(1, 2)", "2", "3")),

    q(qid="ex5.5.q11", kind="exercise", page=134, level="hard", assign="b", video=Q665,
      question=D_INSTR + "\n" + r"$(x \cos x)^x + (x \sin x)^{\frac{1}{x}}$",
      hints=["Name the two terms and take the logarithm of each one separately.",
             "The base of each term is a product. How can its logarithm be split before differentiating?",
             "In the second term the factor in front of the logarithm also depends on $x$."],
      errors=[(r"$\frac{1}{v} \frac{dv}{dx} = \frac{1}{x}\left(\frac{1}{x} + \cot x\right)$ for $v = (x \sin x)^{\frac{1}{x}}$",
               r"The factor $\frac{1}{x}$ in $\log v$ depends on $x$. The product rule adds $-\frac{1}{x^2}\log(x \sin x)$."),
              (r"$\frac{1}{u} \frac{du}{dx} = \log(x \cos x) + 1 + x \tan x$ for $u = (x \cos x)^x$",
               r"The derivative of $\log \cos x$ is $-\tan x$, so this term is negative.")],
      steps=[r"Take $0 < x < \frac{\pi}{2}$, where $x \cos x$ and $x \sin x$ are positive. Let $y = u + v$ with $u = (x \cos x)^x$ and $v = (x \sin x)^{\frac{1}{x}}$.",
             r"$\log u = x(\log x + \log \cos x)$, so $\frac{1}{u} \frac{du}{dx} = \log(x \cos x) + x\left(\frac{1}{x} - \tan x\right) = 1 - x \tan x + \log(x \cos x)$.",
             r"$\log v = \frac{1}{x}\log(x \sin x) = \frac{\log x + \log \sin x}{x}$.",
             r"$\frac{1}{v} \frac{dv}{dx} = -\frac{\log(x \sin x)}{x^2} + \frac{1}{x}\left(\frac{1}{x} + \cot x\right) = \frac{x \cot x + 1 - \log(x \sin x)}{x^2}$.",
             r"$\frac{dy}{dx} = \frac{du}{dx} + \frac{dv}{dx}$."],
      answer=r"$\frac{dy}{dx} = (x \cos x)^x[1 - x \tan x + \log(x \cos x)] + (x \sin x)^{\frac{1}{x}}\left[\frac{x \cot x + 1 - \log(x \sin x)}{x^2}\right]$ for $0 < x < \frac{\pi}{2}$.",
      verify=near("(x*cos(x))**x + (x*sin(x))**(1/x)",
                  "(x*cos(x))**x*(1 - x*tan(x) + log(x*cos(x))) + (x*sin(x))**(1/x)*(x*cot(x) + 1 - log(x*sin(x)))/x**2",
                  "R(1, 3)", "1", "R(7, 5)")),

    q(qid="ex5.5.q12", kind="exercise", page=134, level="hard", assign="a", video=Q666,
      question=F_INSTR + "\n" + r"$x^y + y^x = 1$",
      steps=[r"We differentiate formally: the powers and their logarithms are written for $x > 0$ and $y > 0$, and $y$ is treated as a differentiable function of $x$. Put $u = x^y$ and $v = y^x$, so that $u + v = 1$ and $\frac{du}{dx} + \frac{dv}{dx} = 0$.",
             r"$\log u = y \log x$, so $\frac{du}{dx} = x^y\left(\frac{y}{x} + \log x \frac{dy}{dx}\right)$.",
             r"$\log v = x \log y$, so $\frac{dv}{dx} = y^x\left(\log y + \frac{x}{y} \frac{dy}{dx}\right)$.",
             r"Adding: $(x^y \log x + x y^{x - 1})\frac{dy}{dx} + y x^{y - 1} + y^x \log y = 0$.",
             r"Divide by the coefficient of $\frac{dy}{dx}$, where it is not zero.",
             r"A remark on the relation itself: in fact $x^y + y^x > 1$ whenever $x > 0$ and $y > 0$ (this is clear if $x \ge 1$ or $y \ge 1$; the remaining case needs a further inequality). So no such pair satisfies $x^y + y^x = 1$. The question practises the method, and the result is a formal derivative."],
      answer=r"$\frac{dy}{dx} = -\frac{y x^{y - 1} + y^x \log y}{x^y \log x + x y^{x - 1}}$. This is a formal result: no pair with $x > 0$ and $y > 0$ actually satisfies $x^y + y^x = 1$.",
      verify=["abs(N((-diff(x**y + y**x - 1, x)/diff(x**y + y**x - 1, y) - (-(y*x**(y - 1) + y**x*log(y))/(x**y*log(x) + x*y**(x - 1)))).subs({x: %s, y: %s}), 30)) < 1e-12"
              % (p, r) for p, r in (("R(3, 2)", "R(7, 5)"), ("R(1, 3)", "R(1, 5)"))]),

    q(qid="ex5.5.q13", kind="exercise", page=134, level="medium", assign="c", video=Q667,
      question=F_INSTR + "\n" + r"$y^x = x^y$",
      steps=[r"Take $x > 0$ and $y > 0$. Taking logarithm on both sides: $x \log y = y \log x$.",
             r"Differentiating: $\log y + \frac{x}{y} \frac{dy}{dx} = \log x \frac{dy}{dx} + \frac{y}{x}$.",
             r"$\left(\frac{x}{y} - \log x\right)\frac{dy}{dx} = \frac{y}{x} - \log y$.",
             r"$\frac{dy}{dx} = \frac{\frac{y - x \log y}{x}}{\frac{x - y \log x}{y}} = \frac{y(y - x \log y)}{x(x - y \log x)}$, where $x - y \log x \ne 0$."],
      answer=r"$\frac{dy}{dx} = \frac{y(y - x \log y)}{x(x - y \log x)}$.",
      verify=["abs(N((-diff(y**x - x**y, x)/diff(y**x - x**y, y) - y*(y - x*log(y))/(x*(x - y*log(x)))).subs({x: %s, y: %s}), 30)) < 1e-12"
              % (p, r) for p, r in (("2", "4"), ("4", "2"), ("3", "3"))]
             + ["eq(-diff(x*log(y) - y*log(x), x)/diff(x*log(y) - y*log(x), y), y*(y - x*log(y))/(x*(x - y*log(x))))"]),

    q(qid="ex5.5.q14", kind="exercise", page=134, level="medium", assign="b", video=Q668,
      question=F_INSTR + "\n" + r"$(\cos x)^y = (\cos y)^x$",
      hints=["Each side is a single power. What can you do to both sides at once?",
             "After that step each side is a product. Differentiate both with the product rule.",
             r"Every derivative of a function of $y$ carries a factor $\frac{dy}{dx}$. Gather those terms."],
      errors=[(r"$\frac{dy}{dx} = \frac{\log \cos y}{\log \cos x}$",
               r"The product rule gives two terms on each side. The terms from differentiating $\log \cos x$ and $\log \cos y$ are missing."),
              (r"$\frac{d}{dx}(\log \cos y) = -\tan y$",
               r"Here $y$ depends on $x$, so the chain rule gives $-\tan y \frac{dy}{dx}$.")],
      steps=[r"Take $\cos x > 0$ and $\cos y > 0$. Taking logarithm on both sides: $y \log \cos x = x \log \cos y$.",
             r"Differentiating: $\frac{dy}{dx}\log \cos x + y(-\tan x) = \log \cos y + x(-\tan y)\frac{dy}{dx}$.",
             r"$(\log \cos x + x \tan y)\frac{dy}{dx} = \log \cos y + y \tan x$.",
             "Divide by the coefficient of the derivative, where it is not zero."],
      answer=r"$\frac{dy}{dx} = \frac{y \tan x + \log \cos y}{x \tan y + \log \cos x}$.",
      verify=["eq(-diff(y*log(cos(x)) - x*log(cos(y)), x)/diff(y*log(cos(x)) - x*log(cos(y)), y), (y*tan(x) + log(cos(y)))/(x*tan(y) + log(cos(x))))"]),

    q(qid="ex5.5.q15", kind="exercise", page=134, level="medium", assign="c", video=Q669,
      question=F_INSTR + "\n" + r"$xy = e^{(x - y)}$",
      steps=[r"The right side is positive, so $xy > 0$. Take $x > 0$, $y > 0$. Then $\log x + \log y = x - y$.",
             r"Differentiating: $\frac{1}{x} + \frac{1}{y} \frac{dy}{dx} = 1 - \frac{dy}{dx}$.",
             r"$\left(\frac{1}{y} + 1\right)\frac{dy}{dx} = 1 - \frac{1}{x}$, that is, $\frac{1 + y}{y} \cdot \frac{dy}{dx} = \frac{x - 1}{x}$.",
             r"Solve for $\frac{dy}{dx}$, where $y \ne -1$. If $x$ and $y$ are both negative, using $\log(-x) + \log(-y)$ gives the same derivative."],
      answer=r"$\frac{dy}{dx} = \frac{y(x - 1)}{x(y + 1)}$.",
      verify=["eq((-diff(x*y - exp(x - y), x)/diff(x*y - exp(x - y), y)).subs(exp(x - y), x*y), y*(x - 1)/(x*(y + 1)))",
              "eq(-diff(log(x) + log(y) - x + y, x)/diff(log(x) + log(y) - x + y, y), y*(x - 1)/(x*(y + 1)))"]),

    q(qid="ex5.5.q16", kind="exercise", page=134, level="medium", assign="b", video=Q670,
      question=r"Find the derivative of the function given by $f(x) = (1 + x)(1 + x^2)(1 + x^4)(1 + x^8)$ and hence find $f'(1)$.",
      hints=["Which operation turns a product of four factors into a sum of four terms?",
             r"Write $\frac{f'(x)}{f(x)}$ with one term for each factor.",
             r"At $x = 1$, find the value of $f$ and the value of your sum separately."],
      errors=[(r"$f'(x) = 1 \cdot 2x \cdot 4x^3 \cdot 8x^7$",
               "The derivative of a product is not the product of the derivatives."),
              (r"$f'(1) = \frac{15}{2}$",
               r"That is the value of $\frac{f'(1)}{f(1)}$. It must still be multiplied by $f(1)$.")],
      steps=[r"Take $x > -1$, so that every factor is positive. $\log f(x) = \log(1 + x) + \log(1 + x^2) + \log(1 + x^4) + \log(1 + x^8)$.",
             r"$\frac{f'(x)}{f(x)} = \frac{1}{1 + x} + \frac{2x}{1 + x^2} + \frac{4x^3}{1 + x^4} + \frac{8x^7}{1 + x^8}$.",
             r"Multiply by $f(x)$ to get $f'(x)$. After the denominators cancel, the formula agrees with the product rule for every real $x$.",
             r"$f(1) = 2 \cdot 2 \cdot 2 \cdot 2 = 16$ and the bracket at $x = 1$ is $\frac{1}{2} + 1 + 2 + 4 = \frac{15}{2}$.",
             r"$f'(1) = 16 \times \frac{15}{2} = 120$."],
      answer=r"$f'(x) = (1 + x)(1 + x^2)(1 + x^4)(1 + x^8)\left[\frac{1}{1 + x} + \frac{2x}{1 + x^2} + \frac{4x^3}{1 + x^4} + \frac{8x^7}{1 + x^8}\right]$ and $f'(1) = 120$.",
      verify=["eq(diff((1 + x)*(1 + x**2)*(1 + x**4)*(1 + x**8), x).subs(x, 1), 120)"]
             + near("(1 + x)*(1 + x**2)*(1 + x**4)*(1 + x**8)",
                    "(1 + x)*(1 + x**2)*(1 + x**4)*(1 + x**8)*(1/(1 + x) + 2*x/(1 + x**2) + 4*x**3/(1 + x**4) + 8*x**7/(1 + x**8))",
                    "R(1, 2)", "2")),

    q(qid="ex5.5.q17", kind="exercise", page=134, level="medium", assign="a", video=Q671,
      question=r"Differentiate $(x^2 - 5x + 8)(x^3 + 7x + 9)$ in three ways mentioned below:" "\n"
               "(i) by using product rule\n"
               "(ii) by expanding the product to obtain a single polynomial.\n"
               "(iii) by logarithmic differentiation.\n"
               "Do they all give the same answer?",
      steps=[r"Let $y = (x^2 - 5x + 8)(x^3 + 7x + 9)$.",
             r"(i) $\frac{dy}{dx} = (2x - 5)(x^3 + 7x + 9) + (x^2 - 5x + 8)(3x^2 + 7)$" "\n"
             r"$= (2x^4 - 5x^3 + 14x^2 - 17x - 45) + (3x^4 - 15x^3 + 31x^2 - 35x + 56)$" "\n"
             r"$= 5x^4 - 20x^3 + 45x^2 - 52x + 11$.",
             r"(ii) $y = x^5 - 5x^4 + 15x^3 - 26x^2 + 11x + 72$, so $\frac{dy}{dx} = 5x^4 - 20x^3 + 45x^2 - 52x + 11$.",
             r"(iii) Take $x > -1$, where both factors are positive. $\log y = \log(x^2 - 5x + 8) + \log(x^3 + 7x + 9)$, so $\frac{1}{y} \frac{dy}{dx} = \frac{2x - 5}{x^2 - 5x + 8} + \frac{3x^2 + 7}{x^3 + 7x + 9}$.",
             r"Multiplying by $y$: $\frac{dy}{dx} = (2x - 5)(x^3 + 7x + 9) + (3x^2 + 7)(x^2 - 5x + 8) = 5x^4 - 20x^3 + 45x^2 - 52x + 11$.",
             "All three methods give the same derivative."],
      answer=r"Yes. Each of the three methods gives $\frac{dy}{dx} = 5x^4 - 20x^3 + 45x^2 - 52x + 11$.",
      verify=["eq(expand((x**2 - 5*x + 8)*(x**3 + 7*x + 9)), x**5 - 5*x**4 + 15*x**3 - 26*x**2 + 11*x + 72)",
              "eq((2*x - 5)*(x**3 + 7*x + 9) + (x**2 - 5*x + 8)*(3*x**2 + 7), 5*x**4 - 20*x**3 + 45*x**2 - 52*x + 11)",
              "eq((x**2 - 5*x + 8)*(x**3 + 7*x + 9)*((2*x - 5)/(x**2 - 5*x + 8) + (3*x**2 + 7)/(x**3 + 7*x + 9)), 5*x**4 - 20*x**3 + 45*x**2 - 52*x + 11)",
              "eq((2*x - 5)*(x**3 + 7*x + 9), 2*x**4 - 5*x**3 + 14*x**2 - 17*x - 45)",
              "eq((x**2 - 5*x + 8)*(3*x**2 + 7), 3*x**4 - 15*x**3 + 31*x**2 - 35*x + 56)"]),

    q(qid="ex5.5.q18", kind="exercise", page=134, level="medium", assign="b", video=Q672,
      question=r"If $u$, $v$ and $w$ are functions of $x$, then show that" "\n"
               r"$\frac{d}{dx}(u \cdot v \cdot w) = \frac{du}{dx} v \cdot w + u \cdot \frac{dv}{dx} \cdot w + u \cdot v \frac{dw}{dx}$" "\n"
               "in two ways, first by repeated application of product rule, second by logarithmic differentiation.",
      hints=["For the first way, group two of the functions so that you have a product of only two.",
             "The rule for two functions is needed once more, inside the bracket.",
             r"For the second way, put $y = uvw$ with positive factors and decide what to do before differentiating."],
      errors=[(r"$\frac{d}{dx}(uvw) = \frac{du}{dx} \cdot \frac{dv}{dx} \cdot \frac{dw}{dx}$",
               "Differentiate one factor at a time while keeping the other two, then add the three terms."),
              (r"$\frac{1}{y} \frac{dy}{dx} = \frac{1}{u} + \frac{1}{v} + \frac{1}{w}$",
               r"By the chain rule $\frac{d}{dx}(\log u) = \frac{1}{u} \frac{du}{dx}$: each fraction needs the derivative of its function.")],
      steps=[r"We take $u$, $v$ and $w$ differentiable. First way: write $uvw = u \cdot (vw)$. By the product rule, $\frac{d}{dx}(uvw) = \frac{du}{dx}(vw) + u \frac{d}{dx}(vw)$.",
             r"Applying the product rule again, $\frac{d}{dx}(vw) = \frac{dv}{dx} w + v \frac{dw}{dx}$.",
             r"Hence $\frac{d}{dx}(uvw) = \frac{du}{dx} v w + u \frac{dv}{dx} w + u v \frac{dw}{dx}$.",
             r"Second way: let $y = uvw$ with $u$, $v$, $w$ positive. Then $\log y = \log u + \log v + \log w$.",
             r"Differentiating: $\frac{1}{y} \frac{dy}{dx} = \frac{1}{u} \frac{du}{dx} + \frac{1}{v} \frac{dv}{dx} + \frac{1}{w} \frac{dw}{dx}$.",
             r"Multiplying by $y = uvw$: $\frac{dy}{dx} = \frac{du}{dx} v w + u \frac{dv}{dx} w + u v \frac{dw}{dx}$. The first way needs no condition on the signs of $u$, $v$ and $w$."],
      answer=r"Both ways give $\frac{d}{dx}(uvw) = \frac{du}{dx} v w + u \frac{dv}{dx} w + u v \frac{dw}{dx}$. The logarithmic way as written needs positive $u$, $v$, $w$.",
      verify=["eq(diff((x**2 + 1)*exp(x)*(sin(x) + 2), x), diff(x**2 + 1, x)*exp(x)*(sin(x) + 2) + (x**2 + 1)*diff(exp(x), x)*(sin(x) + 2) + (x**2 + 1)*exp(x)*diff(sin(x) + 2, x))",
              "eq(diff(Function('U')(x)*Function('V')(x)*Function('W')(x), x), diff(Function('U')(x), x)*Function('V')(x)*Function('W')(x) + Function('U')(x)*diff(Function('V')(x), x)*Function('W')(x) + Function('U')(x)*Function('V')(x)*diff(Function('W')(x), x))"]),
]

# ------------------------------------------------------------------ diagram decisions
_ALG = ("none", "none", "TEXT_SUFFICIENT: the function is given by a formula and the solution is a chain of algebraic steps.")
_REL = ("none", "none", "LATEX_ARITHMETIC: the relation is differentiated algebraically; no graph is asked for or needed.")
_PRF = ("none", "none", "TEXT_SUFFICIENT: both proofs are symbolic and a picture would add nothing.")
DECISIONS = {
    "eg27": _ALG, "eg28": _ALG, "eg29": _ALG, "eg30": _REL,
    "ex5.5.q1": _ALG, "ex5.5.q2": _ALG, "ex5.5.q3": _ALG, "ex5.5.q4": _ALG, "ex5.5.q5": _ALG, "ex5.5.q6": _ALG,
    "ex5.5.q7": _ALG, "ex5.5.q8": _ALG, "ex5.5.q9": _ALG, "ex5.5.q10": _ALG, "ex5.5.q11": _ALG,
    "ex5.5.q12": _REL, "ex5.5.q13": _REL, "ex5.5.q14": _REL, "ex5.5.q15": _REL,
    "ex5.5.q16": _ALG, "ex5.5.q17": _ALG, "ex5.5.q18": _PRF,
}

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name="The Method of Logarithmic Differentiation", sections=["5.5"],
        objective="Derive and apply logarithmic differentiation for powers with variable base and exponent and for products and quotients.",
        summary="A power that neither familiar rule can handle, the method of taking logarithms before differentiating, the positivity condition, the meaning of the two terms and the use of logarithm laws on products and quotients.",
        key_terms=["logarithmic differentiation", "variable power"],
        concepts=[
            concept(
                name="A Power Whose Base and Exponent Both Move", role="hook", pages="130", videos=[V601], diagrams=[I601],
                objective="Test two familiar derivative rules numerically on a power whose base and exponent both vary.",
                bloom="Analyse", misconceptions=["MC10"], key_terms=["variable base", "variable exponent"],
                blocks=[
                    ("hook", r"You can differentiate $x^2$: the base moves and the exponent stays fixed. You can differentiate $2^x$, by writing it as $e^{x \log 2}$: the exponent moves and the base stays fixed. Now look at $y = x^x$ for $x > 0$. Both move at the same time. Which rule applies?"),
                    ("explore", "Two guesses are on the table.\n"
                                r"Guess 1, as if the exponent were a constant: $\frac{dy}{dx} = x \cdot x^{x - 1}$." "\n"
                                r"Guess 2, as if the base were a constant: $\frac{dy}{dx} = x^x \log x$." "\n"
                                r"Task 1. Find the value of each guess at $x = 2$. Use $\log 2 \approx 0.6931$." "\n"
                                r"Task 2. With a calculator, estimate the true slope at $x = 2$ from $\frac{(2.001)^{2.001} - (1.999)^{1.999}}{0.002}$." "\n"
                                "Task 3. Compare your three numbers. Record any arithmetic link between them."),
                    ("predict", r"Using whatever link you found in Task 3, what do you expect the slope of $y = x^x$ to be at $x = 1$? Check: the two guesses at $x = 1$ are $1$ and $0$. Their sum is $1$, and a difference quotient taken around $x = 1$ also comes out close to $1$."),
                    ("explore", r"Open the tool Base Moves, Exponent Moves. Freeze first the exponent and then the base, and compare the two small changes with the actual change."),
                    ("text", "Neither guess on its own is a rule for this function. Each one pretends that one of the two moving parts is standing still. We need a method in which both are allowed to vary."),
                    ("text", r"The idea is to change the form of the function before differentiating it. The operation that brings an exponent down is the logarithm."),
                ],
            ),
            concept(
                name="Taking Logarithms First", role="derive", pages="130", videos=[V602], diagrams=[I602],
                objective="Derive the derivative of a function of the form u(x) raised to v(x) by taking logarithms to base e.",
                bloom="Understand", refs=["D: logarithmic differentiation", "Derivation: logarithmic differentiation"],
                key_terms=["logarithmic differentiation", "natural logarithm", "chain rule", "product rule"],
                blocks=[
                    ("text", "This part of the chapter deals with a special class of functions, those of the form\n"
                             r"$y = f(x) = [u(x)]^{v(x)}$."),
                    ("derivation", r"Step 1. Take the logarithm to base $e$ of both sides. The law $\log p^n = n \log p$ brings the exponent down:" "\n"
                                   r"$\log y = v(x) \log [u(x)]$." "\n"
                                   r"Step 2. Differentiate both sides w.r.t. $x$. On the left, $y$ is a function of $x$, so the chain rule gives $\frac{1}{y} \cdot \frac{dy}{dx}$. On the right, use the product rule, and the chain rule on $\log [u(x)]$:" "\n"
                                   r"$\frac{1}{y} \cdot \frac{dy}{dx} = v(x) \cdot \frac{1}{u(x)} \cdot u'(x) + v'(x) \cdot \log [u(x)]$." "\n"
                                   "Step 3. Multiply both sides by $y$:\n"
                                   r"$\frac{dy}{dx} = y\left[\frac{v(x)}{u(x)} \cdot u'(x) + v'(x) \cdot \log [u(x)]\right]$."),
                    ("definition", "This process of taking logarithms and then differentiating is known as logarithmic differentiation."),
                    ("text", "In plain words: the logarithm turns an exponent into an ordinary factor, which the product rule can handle. The price is that the left side now carries a derivative of $\\log y$."),
                    ("remark", r"The answer still contains $y$ on the right. At the end, replace $y$ by $[u(x)]^{v(x)}$, so that the derivative is expressed in terms of $x$."),
                    ("teaching_example", r"Return to $y = x^x$, $x > 0$. Here $u(x) = x$ and $v(x) = x$." "\n"
                                         r"$\log y = x \log x$." "\n"
                                         r"$\frac{1}{y} \frac{dy}{dx} = x \cdot \frac{1}{x} + 1 \cdot \log x = 1 + \log x$." "\n"
                                         r"So $\frac{dy}{dx} = x^x(1 + \log x)$." "\n"
                                         r"At $x = 2$ this is $4(1 + \log 2) \approx 6.77$, the slope found numerically."),
                    ("watch_for", r"The derivative of $\log y$ with respect to $x$ is $\frac{1}{y} \frac{dy}{dx}$, not $\frac{1}{y}$. Dropping $\frac{dy}{dx}$ leaves nothing to solve for."),
                ],
            ),
            concept(
                name="Where the Method Is Allowed", role="understand", pages="130", videos=[V603], diagrams=[I603],
                objective="Determine the interval on which logarithmic differentiation of a given power is justified.",
                bloom="Analyse", refs=["Note: positivity for logarithms"], key_terms=["positive base", "domain"],
                blocks=[
                    ("note", r"The main point to be noted in this method is that $f(x)$ and $u(x)$ must always be positive, as otherwise their logarithms are not defined."),
                    ("text", r"Take $y = (4 - x^2)^x$. The base is $u(x) = 4 - x^2$." "\n"
                             r"It is positive exactly when $-2 < x < 2$. On this interval $y > 0$ as well, and we may write $\log y = x \log(4 - x^2)$." "\n"
                             r"At $x = \pm 2$ the base is $0$, and outside this interval it is negative. There $\log u(x)$ does not exist."),
                    ("text", r"A second way to see the formula uses the same condition. If $u(x) > 0$, then $u(x) = e^{\log u(x)}$, so" "\n"
                             r"$[u(x)]^{v(x)} = e^{v(x) \log u(x)}$." "\n"
                             r"By the chain rule, $\frac{dy}{dx} = e^{v(x) \log u(x)} \cdot \frac{d}{dx}[v(x) \log u(x)]$, which is $y\left[\frac{v(x)}{u(x)} u'(x) + v'(x) \log u(x)\right]$ again."),
                    ("predict", r"On which interval may $y = (x - 3)^x$ be differentiated by this method? Check: the base $x - 3$ is positive only when $x > 3$."),
                    ("watch_for", r"A base may be defined where its logarithm is not. For example $x^2 - 1$ is defined for every $x$, but $(x^2 - 1)^x$ may be treated this way only where $x^2 - 1 > 0$, that is, where $|x| > 1$."),
                    ("remark", "When a question gives no interval, state the one you are working on before taking logarithms."),
                ],
            ),
            concept(
                name="Two Rules Inside One Formula", role="understand", pages="130 to 132", videos=[V604], diagrams=[I604],
                objective="Interpret the two terms of the formula and recover familiar rules when the base or the exponent is constant.",
                bloom="Evaluate", misconceptions=["MC10"], key_terms=["power rule", "exponential rule", "special case"],
                blocks=[
                    ("derivation", "Multiply $y = u^v$ into the bracket of the formula:\n"
                                   r"$u^v \cdot \frac{v}{u} u' = v u^{v - 1} u'$ and $u^v \cdot v' \log u = u^v \log u \cdot v'$." "\n"
                                   r"So $\frac{d}{dx}(u^v) = v u^{v - 1} u' + u^v \log u \cdot v'$."),
                    ("property", "The first term is what the power rule with the chain rule would give if the exponent were frozen. The second term is what the exponential rule would give if the base were frozen. The derivative is the sum of the two."),
                    ("text", "Check it against cases you can trust.\n"
                             r"If $v = 5$, then $v' = 0$ and only the first term remains: $5u^4 u'$." "\n"
                             r"If $u = 5$, then $u' = 0$ and only the second term remains: $5^v \log 5 \cdot v'$." "\n"
                             r"For $u = v = x$ both terms remain: $x \cdot x^{x - 1} + x^x \log x = x^x(1 + \log x)$. These are the two guesses of the opening problem, added."),
                    ("watch_for", r"Mistake: $x^x$ can be differentiated by the power rule as $x \cdot x^{x - 1}$, or by the exponential rule as $x^x \log x$." "\n"
                                  r"Counter example: the correct derivative is $x^x(1 + \log x)$. At $x = 1$ it is $1$, while $x^x \log x$ gives $0$. At $x = e$ it is $2e^e$, while $x \cdot x^{x - 1}$ gives $e^e$."),
                    ("teaching_example", r"Partly worked. Differentiate $y = (3x + 1)^x$, $x > -\frac{1}{3}$, term by term." "\n"
                                         r"Exponent frozen: $v u^{v - 1} u' =$ ____." "\n"
                                         r"Base frozen: $u^v \log u \cdot v' =$ ____." "\n"
                                         r"So $\frac{dy}{dx} =$ ____." "\n"
                                         r"Check: the terms are $3x(3x + 1)^{x - 1}$ and $(3x + 1)^x \log(3x + 1)$, so $\frac{dy}{dx} = (3x + 1)^x\left[\frac{3x}{3x + 1} + \log(3x + 1)\right]$."),
                ],
            ),
            concept(
                name="Products, Quotients and Roots Become Sums", role="apply", pages="131 to 132", videos=[V605], diagrams=[I605],
                objective="Convert a product, quotient or root of positive functions into a sum of logarithms and differentiate it.",
                bloom="Apply", key_terms=["laws of logarithms", "product", "quotient", "root"],
                blocks=[
                    ("text", "Logarithms are useful even when no exponent varies. They replace multiplication by addition, so a long product or quotient becomes a list of short terms."),
                    ("explore", "Open the tool Build the Relative Rate Curve. Assemble a function from factors and powers and watch what its derivative divided by the function itself looks like."),
                    ("formula", r"For positive $p$ and $q$: $\log pq = \log p + \log q$, $\log \frac{p}{q} = \log p - \log q$, and $\log p^n = n \log p$." "\n"
                                r"For a positive differentiable function $p(x)$: $\frac{d}{dx}\log p(x) = \frac{p'(x)}{p(x)}$."),
                    ("text", "The method has four moves: name the function $y$; take logarithms and expand; differentiate both sides; multiply by $y$ and write $y$ in terms of $x$."),
                    ("teaching_example", r"Partly worked. Differentiate $y = \frac{(x + 1)^4 \sqrt{2x + 3}}{x^2 + 5}$ for $x > -1$." "\n"
                                         r"Step 1: $\log y = 4 \log(x + 1) + $ ____ $\log(2x + 3) - \log(x^2 + 5)$." "\n"
                                         r"Step 2: $\frac{1}{y} \frac{dy}{dx} = \frac{4}{x + 1} + $ ____ $ - $ ____." "\n"
                                         r"Step 3: at $x = 0$ we have $y = \frac{\sqrt{3}}{5}$; the right side of Step 2 is ____, so $\frac{dy}{dx} =$ ____." "\n"
                                         r"Check: the missing coefficient is $\frac{1}{2}$; the terms are $\frac{1}{2x + 3}$ and $\frac{2x}{x^2 + 5}$; at $x = 0$ the right side is $\frac{13}{3}$ and $\frac{dy}{dx} = \frac{13\sqrt{3}}{15}$."),
                    ("watch_for", "A logarithm splits products, quotients and powers only. It does not split a sum or a difference. When the function is a sum or difference of separate terms, differentiate each term on its own."),
                    ("remark", "When the factors are not all positive on an interval, say which interval you use. Multiplying by $y$ at the end removes the factors from the denominators."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg27", "eg28", "eg29"],
           summary="Logarithmic differentiation of a root of a quotient, of a constant raised to x and of x raised to sin x."),
    qtopic(group="Exercise 5.5", qids=["ex5.5.q1", "ex5.5.q2", "ex5.5.q3", "ex5.5.q4", "ex5.5.q5"],
           summary="Differentiating products, a root of a quotient, variable powers and a difference of powers."),
    topic(
        name="Sums of Variable Powers", sections=["5.5"],
        objective="Differentiate sums of variable powers by splitting them into terms and using logarithms on each term.",
        summary="Why a logarithm cannot be taken across a sum, and how to differentiate each term separately, including terms that contain y.",
        key_terms=["sum rule", "separate logarithms"],
        concepts=[
            concept(
                name="A Logarithm Cannot Split a Sum", role="understand", pages="132 to 133", videos=[V606], diagrams=[I606],
                objective="Explain why each term of a sum of variable powers must be given its own logarithm.",
                bloom="Understand", key_terms=["sum", "logarithm of a sum"],
                blocks=[
                    ("predict", r"Is $\log(u + w)$ equal to $\log u + \log w$? Decide using $u = w = 4$ before reading on. Check: no. $\log(4 + 4) = 3 \log 2$, while $\log 4 + \log 4 = 4 \log 2$."),
                    ("text", r"There is no law for the logarithm of a sum. So when $y = u + w$, where $u$ and $w$ are variable powers, we cannot bring both exponents down with one logarithm."),
                    ("property", r"Treat the terms one at a time. Find $\frac{du}{dx}$ using $\log u$, find $\frac{dw}{dx}$ using $\log w$, and add by the sum rule:" "\n"
                                 r"$\frac{dy}{dx} = \frac{du}{dx} + \frac{dw}{dx}$." "\n"
                                 "A difference of two terms is treated in the same way, with a subtraction at the end."),
                    ("watch_for", r"Suppose $y = x^x + x^x$ and someone writes $\log y = x \log x + x \log x$. That equation says $y = x^{2x}$, which is a product $x^x \cdot x^x$, not the sum $2x^x$. At $x = 2$ the first is $16$ and the second is $8$."),
                    ("remark", "A single constant factor or a single quotient inside one term is no problem: it is the plus or minus sign between terms that stops the logarithm."),
                ],
            ),
            concept(
                name="Split, Differentiate, Add", role="apply", pages="132 to 133", videos=[V607], diagrams=[I607],
                objective="Differentiate a sum of variable powers, including terms in which y appears, and solve for dy/dx.",
                bloom="Apply", key_terms=["implicit differentiation", "variable power containing y"],
                blocks=[
                    ("text", "A reliable routine:\n"
                             "1. Give each awkward term its own letter.\n"
                             "2. Look at each term. A constant has derivative zero. A term with only a fixed exponent or a fixed base follows a standard rule. A term in which both vary gets its own logarithm.\n"
                             "3. Add or subtract the derivatives as the equation demands.\n"
                             r"4. If $y$ occurs inside the terms, collect everything that contains $\frac{dy}{dx}$ and solve."),
                    ("text", r"A term may contain $y$. Take $u = y^{x^2}$ with $y > 0$. Then $\log u = x^2 \log y$, and since $y$ depends on $x$," "\n"
                             r"$\frac{1}{u} \frac{du}{dx} = 2x \log y + \frac{x^2}{y} \frac{dy}{dx}$." "\n"
                             r"So $\frac{du}{dx} = y^{x^2}\left[2x \log y + \frac{x^2}{y} \frac{dy}{dx}\right]$."),
                    ("watch_for", r"A power of two constants, such as $7^3$ or $c^k$ with fixed $c > 0$ and $k$, is just a number. Its derivative is $0$ and it needs no logarithm."),
                    ("teaching_example", r"Partly worked. Differentiate $y = x^{2x} + (x^2 + 1)^x$ for $x > 0$." "\n"
                                         r"Step 1: put $u = x^{2x}$ and $w = (x^2 + 1)^x$." "\n"
                                         r"Step 2: $\log u = 2x \log x$, so $\frac{du}{dx} = u \cdot A$, where $A =$ ____." "\n"
                                         r"Step 3: $\log w = x \log(x^2 + 1)$, so $\frac{dw}{dx} = w \cdot B$, where $B =$ ____." "\n"
                                         r"Step 4: $\frac{dy}{dx} =$ ____, and at $x = 1$ its value is ____." "\n"
                                         r"Check: $A = 2 \log x + 2$ and $B = \log(x^2 + 1) + \frac{2x^2}{x^2 + 1}$. At $x = 1$: $u' = 2$ and $w' = 2(\log 2 + 1)$, so $\frac{dy}{dx} = 4 + 2 \log 2$."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg30"],
           summary="Differentiating a relation in which three variable powers add to a constant."),
    qtopic(group="Exercise 5.5", qids=["ex5.5.q6", "ex5.5.q7", "ex5.5.q8", "ex5.5.q9", "ex5.5.q10", "ex5.5.q11"],
           summary="Differentiating sums of two terms in which at least one has a variable base and exponent."),
    topic(
        name="Relations with Variable Powers", sections=["5.5"],
        objective="Find dy/dx for relations between x and y that contain variable powers or exponentials.",
        summary="Taking logarithms of both sides of a relation, differentiating implicitly and collecting the derivative.",
        key_terms=["implicit relation", "logarithms of both sides"],
        concepts=[
            concept(
                name="Logarithms of a Whole Relation", role="apply", pages="133 to 134", videos=[V608], diagrams=[I608],
                objective="Find dy/dx for a relation by taking logarithms of both sides and collecting the terms in the derivative.",
                bloom="Apply", key_terms=["implicit relation", "collecting the derivative"],
                blocks=[
                    ("explore", r"Look at the relation $x^y = 2^x$ with $x > 1$." "\n"
                                r"Task 1. Verify by substitution that $(2, 2)$ and $(4, 2)$ satisfy it." "\n"
                                "Task 2. Take logarithms of both sides. Which side now needs the product rule, and why?"),
                    ("text", r"Taking logarithms gives $y \log x = x \log 2$. On the left both $y$ and $\log x$ depend on $x$; on the right $\log 2$ is a constant." "\n"
                             r"Differentiating: $\frac{dy}{dx} \log x + \frac{y}{x} = \log 2$." "\n"
                             r"So $\frac{dy}{dx} = \frac{\log 2 - \frac{y}{x}}{\log x}$." "\n"
                             r"At $(2, 2)$ the slope is $\frac{\log 2 - 1}{\log 2} \approx -0.44$. At $(4, 2)$ it is $\frac{\log 2 - \frac{1}{2}}{\log 4} \approx 0.14$."),
                    ("property", "Pattern for a relation whose two sides are each a single product, quotient or power:\n"
                                 "1. Take logarithms of both sides, saying where both sides and the bases are positive.\n"
                                 r"2. Differentiate both sides w.r.t. $x$; every derivative of a function of $y$ brings $\frac{dy}{dx}$." "\n"
                                 r"3. Collect the terms in $\frac{dy}{dx}$ on one side." "\n"
                                 "4. Divide, noting where the divisor is zero."),
                    ("watch_for", r"If one side is a sum, as in $x^y + x = 4$, a logarithm of the whole side does not help. Split it into terms first."),
                    ("note", "The answer usually contains both $x$ and $y$. The original relation can often be used to write it in another, equally correct, form."),
                    ("teaching_example", r"Partly worked. Find $\frac{dy}{dx}$ if $e^y = x^{y + 1}$, $x > 0$, $x \ne e$." "\n"
                                         r"Step 1: taking logarithms, $y = k \log x$, where the factor $k$ is ____." "\n"
                                         r"Step 2: differentiating, $\frac{dy}{dx} =$ ____." "\n"
                                         r"Step 3: collecting, $\frac{dy}{dx} \cdot C = D$, where $C =$ ____ and $D =$ ____." "\n"
                                         r"Step 4: $\frac{dy}{dx} =$ ____." "\n"
                                         r"Check: $k = y + 1$; $\frac{dy}{dx} = \frac{dy}{dx}\log x + \frac{y + 1}{x}$; $C = 1 - \log x$ and $D = \frac{y + 1}{x}$; $\frac{dy}{dx} = \frac{y + 1}{x(1 - \log x)}$."),
                ],
            ),
        ],
    ),
    qtopic(group="Exercise 5.5", qids=["ex5.5.q12", "ex5.5.q13", "ex5.5.q14", "ex5.5.q15"],
           summary="Finding the derivative from relations that involve variable powers and an exponential."),
    topic(
        name="Products of Several Functions", sections=["5.5"],
        objective="Compare ways of differentiating a product of several functions and use the logarithmic method where it is justified.",
        summary="The logarithmic derivative of a product as a sum over its factors, and how it compares with the product rule and expansion.",
        key_terms=["product of several functions", "logarithmic derivative"],
        concepts=[
            concept(
                name="Each Factor Takes Its Turn", role="derive", pages="134", videos=[V609], diagrams=[I609],
                objective="Compare the product rule, expansion and logarithms for a product of several functions and judge when each is justified.",
                bloom="Evaluate", key_terms=["product of factors", "logarithmic derivative", "expansion"],
                blocks=[
                    ("explore", r"Take $y = x(x + 1)(x + 2)$." "\n"
                                r"Task 1. Expand, differentiate and find $\frac{dy}{dx}$ at $x = 1$." "\n"
                                r"Task 2. For $x > 0$, take logarithms, differentiate and evaluate at $x = 1$ again." "\n"
                                "Task 3. Which route would you choose if there were six factors?"),
                    ("text", r"For $x > 0$, $\log y = \log x + \log(x + 1) + \log(x + 2)$, so" "\n"
                             r"$\frac{1}{y} \frac{dy}{dx} = \frac{1}{x} + \frac{1}{x + 1} + \frac{1}{x + 2}$." "\n"
                             r"At $x = 1$: $y = 6$ and the sum is $\frac{11}{6}$, so $\frac{dy}{dx} = 11$. Expansion, $y = x^3 + 3x^2 + 2x$, gives $3x^2 + 6x + 2 = 11$ too."),
                    ("text", r"Each factor $p(x)$ contributes $\frac{p'(x)}{p(x)}$. Multiplying by $y$ cancels exactly that factor, so every term of $\frac{dy}{dx}$ differentiates one factor and keeps all the others."),
                    ("property", "Choosing a method.\n"
                                 "Product rule: valid wherever every factor is differentiable, with no condition on signs; long for many factors.\n"
                                 r"Expansion: exact and simple for short polynomials; heavy for high degree, and not available for factors such as $\cos x$." "\n"
                                 "Logarithms: quick for many factors and quotients; each factor must be positive on the interval used."),
                    ("note", "Where some factor is negative or zero, the logarithm cannot be written factor by factor as above. After multiplying by $y$ and cancelling, the final expression contains no such division and agrees with the product rule."),
                    ("teaching_example", r"Partly worked. Differentiate $y = x^2 e^x \sin x$ for $0 < x < \pi$." "\n"
                                         r"Step 1: $\log y =$ ____." "\n"
                                         r"Step 2: $\frac{1}{y} \frac{dy}{dx} =$ ____." "\n"
                                         r"Step 3: $\frac{dy}{dx} =$ ____." "\n"
                                         r"Check: $\log y = 2 \log x + x + \log \sin x$; $\frac{1}{y} \frac{dy}{dx} = \frac{2}{x} + 1 + \cot x$; $\frac{dy}{dx} = x^2 e^x \sin x\left(\frac{2}{x} + 1 + \cot x\right)$."),
                ],
            ),
        ],
    ),
    qtopic(group="Exercise 5.5", qids=["ex5.5.q16", "ex5.5.q17", "ex5.5.q18"],
           summary="Differentiating a product of four factors, one product in three ways, and proving the product rule for three functions."),
    topic(
        name="Look Back: Log Differentiation", sections=["5.5"],
        objective="Summarise logarithmic differentiation and test yourself against its common mistakes.",
        summary="Key ideas, counter examples to common mistakes and a self check.",
        concepts=[
            concept(
                name="Key Ideas on Logarithmic Differentiation", role="reflect", pages="130 to 134", videos=[V610], diagrams=[I610],
                misconceptions=["MC10"], key_terms=["logarithmic differentiation", "positive base"],
                blocks=[
                    ("summary", r"For $y = [u(x)]^{v(x)}$ with $u(x) > 0$: $\log y = v \log u$ and $\frac{dy}{dx} = y\left[\frac{v}{u} u' + v' \log u\right]$." "\n"
                                r"$\frac{d}{dx}(a^x) = a^x \log a$ for a constant $a > 0$." "\n"
                                "Logarithms turn products, quotients and powers into sums, differences and multiples.\n"
                                "Sums of terms are split first, and each awkward term gets its own logarithm.\n"
                                r"In relations, every derivative of a function of $y$ carries $\frac{dy}{dx}$."),
                    ("watch_for", r"Mistake: $x^x$ can be differentiated by the power rule alone or the exponential rule alone." "\n"
                                  r"Counter example: the derivative is $x^x(1 + \log x)$. At $x = 1$ it equals $1$, while $x^x \log x$ gives $0$. At $x = e$ it equals $2e^e$, while $x \cdot x^{x - 1}$ gives $e^e$."),
                    ("watch_for", r"Mistake: $\log(u + w) = \log u + \log w$." "\n"
                                  r"Counter example: with $u = w = 1$ the left side is $\log 2 > 0$ and the right side is $0$."),
                    ("watch_for", r"Mistake: taking logarithms without asking where the base is positive. For $(x - 3)^x$ the method applies only when $x > 3$."),
                    ("checklist", "I can decide whether a function needs logarithmic differentiation.\n"
                                  "I can derive and use the formula for a variable power.\n"
                                  "I can state the interval on which the bases are positive.\n"
                                  "I can differentiate sums of variable powers term by term.\n"
                                  r"I can find $\frac{dy}{dx}$ for relations with variable powers." "\n"
                                  "I can compare logarithms with the product rule and expansion for long products."),
                ],
            ),
        ],
    ),
]

MODULE = module(
    mid="M6", title="Logarithmic Differentiation", short="Log Differentiation", sections="5.5",
    pages="130 to 134",
    summary="How to differentiate functions whose base and exponent both vary, and long products and quotients, by taking logarithms first, including sums of variable powers and implicit relations.",
    objectives=[
        "Derive the formula for the derivative of a variable power by logarithmic differentiation.",
        "State the positivity condition and choose a suitable interval.",
        "Differentiate products, quotients and roots using logarithm laws.",
        "Differentiate sums of variable powers term by term.",
        "Find dy/dx for relations involving variable powers.",
        "Compare logarithmic differentiation with the product rule and expansion.",
    ],
    success=[
        "I can differentiate a function such as a variable power by taking logarithms.",
        "I can say where the logarithms I use are defined.",
        "I can handle a sum of powers without taking the logarithm of the sum.",
        "I can find the derivative from a relation containing powers of x and y.",
        "I can show that different methods give the same derivative of a product.",
    ],
    minutes=330,
    recall=[
        (r"Write the derivatives of $e^x$ and of $\log x$ for $x > 0$.", r"$e^x$ and $\frac{1}{x}$.", "previous module"),
        (r"For positive $p$, $q$ and $r$, write $\log \frac{p^2 q}{r}$ using $\log p$, $\log q$ and $\log r$.", r"$2 \log p + \log q - \log r$.", "previous module"),
        (r"If $y > 0$ is a differentiable function of $x$, what is $\frac{d}{dx}(\log y)$?", r"$\frac{1}{y} \frac{dy}{dx}$, by the chain rule.", "previous module"),
        (r"State the product rule for two differentiable functions $u$ and $v$.", r"$(uv)' = u'v + uv'$.", "Class 11"),
    ],
    progression={
        "Hook": (r"A power in which base and exponent both vary, where two familiar rules give different answers.", "Video C5-V601"),
        "Recall": ("Derivatives of the exponential and logarithm, laws of logarithms, chain and product rules.", "Recall questions on the first teaching card"),
        "Explore": ("Students test two guesses against a difference quotient, and compare methods on a short product.", "Cards on the opening power and on products of factors"),
        "Understand": ("Meaning of the two terms of the formula, the positivity condition and why sums must be split.", "Videos C5-V603, C5-V604, C5-V606"),
        "Formalise": ("The form u(x) raised to v(x), logarithmic differentiation and its condition.", "Cards Taking Logarithms First and Where the Method Is Allowed"),
        "Derive and Prove": ("Derivation of the formula; both proofs of the product rule for three functions.", "Video C5-V602; Exercise 5.5 question 18"),
        "Apply": ("Roots, quotients, variable powers, sums and relations.", "Solved examples 27 to 30 and partly worked examples"),
        "Practise": ("Differentiating functions and relations by the method.", "Exercise 5.5 questions 1 to 17"),
        "Challenge": ("Sums and relations with several variable powers, and comparing three methods.", "Example 30; Exercise 5.5 questions 6, 11, 12 and 17"),
        "Reflect": ("Choosing the first move and refuting the common mistakes.", "Look Back card, video C5-V610"),
    },
    misconceptions=["MC10"],
    topics=TOPICS,
    questions=QUESTIONS,
    diagram_decisions=DECISIONS,
)
