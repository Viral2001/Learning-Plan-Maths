# -*- coding: utf-8 -*-
"""M2: Algebra and Composition of Continuous Functions (5.2.1, pages 113 to 115, 117 to 118)."""
from dsl import module, topic, qtopic, concept, q, video, concept_image, diagram

SOLVED = "Solved examples and problem-solving methods"
CONCEPT = "Concept explanation"
GRAPHICAL = "Graphical or geometrical visualisation"
PROOF = "Mathematical derivations and proofs"
RECAP = "Concept recap and misconception correction"
NONE = ["none: concept only"]
K_INSTR = r"Find the values of $k$ so that the function $f$ is continuous at the indicated point."


def solved(vid, label, concept_text, pages, objective, scenes, equations, pauses, takeaway, minutes,
           post_check, summary, title=None):
    """A question video: same thirteen fields, fixed category."""
    return video(vid=vid, title=title or label, concept=concept_text, pages=pages, objective=objective,
                 category=SOLVED, scenes=scenes, equations=equations, examples=[label], pauses=pauses,
                 takeaway=takeaway, minutes=minutes, post_check=post_check, summary=summary)


# ------------------------------------------------------------------ concept card videos
V201 = video(
    vid="C5-V201", title="Combining Continuous Functions: Try It on Numbers",
    concept="Numerical behaviour of a sum, a product and a quotient near a point", pages="113",
    objective="Predict and check numerically how combinations of two continuous functions behave near a point.",
    category=GRAPHICAL,
    scenes=[
        ("0:00-0:50", "Continuity at a point is a statement about a limit and a value. If two functions each pass that test, does their sum pass it too? Their product? Their quotient? Let us test it on numbers first.",
         r"Two curves drawn on one pair of axes: $f(x) = x^2$ and $g(x) = 2x - 4$, with the point $x = 3$ marked."),
        ("0:50-1:20", "We look close to three. At three itself f is nine and g is two. Before any table, decide what you expect the sum to approach.",
         r"$f(3) = 9$ and $g(3) = 2$ written beside the two curves."),
        ("1:20-2:20", "Now compute at two point nine nine and at three point zero one. The sum closes in on eleven, the product on eighteen, and the quotient on nine halves.",
         r"A table with columns $x = 2.99$, $x = 3.01$: sum $10.9201$, $11.0801$; product $17.7014$, $18.3014$; quotient $4.515$, $4.485$ (rounded)."),
        ("2:20-2:50", "Move to two. Here the bottom function g takes the value zero. Think about what the quotient does just to the left of two.",
         r"The line $g(x) = 2x - 4$ crossing the axis at $x = 2$; the cell $\frac{f(2)}{g(2)}$ left empty."),
        ("2:50-3:30", "The quotient is about minus one hundred and ninety eight just left of two and two hundred and two just right of it. A sum and a product survived at every point we tried. A quotient needs one extra condition on its denominator.",
         r"$\frac{f(1.99)}{g(1.99)} = -198.005$ and $\frac{f(2.01)}{g(2.01)} = 202.005$, then the note: watch the denominator."),
    ],
    equations=[r"$f(x) = x^2$, $g(x) = 2x - 4$", r"A table of $f + g$, $f \cdot g$ and $\frac{f}{g}$ near $x = 3$ and $x = 2$"],
    examples=NONE,
    pauses=[
        ("1:20", r"What number should $f(x) + g(x)$ approach as $x$ approaches $3$?", r"$11$, which is $f(3) + g(3)$."),
        ("2:50", r"Just to the left of $2$, is $\frac{f(x)}{g(x)}$ positive or negative, and is it small or large in size?",
         "Negative and very large in size."),
    ],
    takeaway="Sums and products follow the limits of their parts; a quotient also needs a denominator that is not zero at the point.",
    minutes=3.5,
    post_check=[
        (r"If $f(x) = x + 5$ and $g(x) = x - 1$, what does $f(x) \cdot g(x)$ approach as $x \to 2$?", r"$7$"),
        (r"At which real number is $\frac{x^2}{3x - 12}$ not defined?", r"$x = 4$"),
    ],
    summary="Tabulates the sum, product and quotient of a quadratic and a linear function near two points, showing why only the quotient needs an extra condition.",
)

V202 = video(
    vid="C5-V202", title="Proving that a Sum Stays Continuous",
    concept="The algebra of continuous functions and the proof for a sum", pages="113",
    objective="State the algebra of continuity and justify each line of the proof for a sum.",
    category=PROOF,
    scenes=[
        ("0:00-0:50", "Here is the theorem. If f and g are continuous at c, then so are their sum, difference and product, and their quotient as long as g of c is not zero.",
         r"Four lines: $f + g$, $f - g$, $f \cdot g$, $\frac{f}{g}$ with $g(c) \neq 0$ beside the last."),
        ("0:50-1:50", "We prove the first. To show a function is continuous at c we need its limit at c to equal its value at c. The sum is certainly defined at c. Start with its limit and use what a sum of functions means.",
         r"Goal: $\lim_{x \to c} (f + g)(x) = (f + g)(c)$. First line: $= \lim_{x \to c} [f(x) + g(x)]$."),
        ("1:50-2:40", "Next, the limit of a sum is the sum of the limits. We know this from the theorem on limits. Now we have two separate limits.",
         r"$= \lim_{x \to c} f(x) + \lim_{x \to c} g(x)$"),
        ("2:40-3:20", "Replace each limit by a number. Which property of f and g allows that? Once we have f of c plus g of c, one definition brings us home.",
         r"$= f(c) + g(c)$"),
        ("3:20-4:00", "By the definition of the sum, f of c plus g of c is f plus g at c. The limit equals the value, so f plus g is continuous at c.",
         r"$= (f + g)(c)$. Hence $f + g$ is continuous at $x = c$."),
    ],
    equations=[r"$\lim_{x \to c} (f + g)(x) = \lim_{x \to c} f(x) + \lim_{x \to c} g(x) = f(c) + g(c) = (f + g)(c)$"],
    examples=NONE,
    pauses=[
        ("2:40", "Which property turns the two separate limits into two function values, and what do they become?",
         r"Continuity of $f$ and $g$ at $c$; the sum becomes $f(c) + g(c)$."),
    ],
    takeaway="The proof runs: definition of the sum, limit of a sum, continuity of each part, definition of the sum again.",
    minutes=4,
    post_check=[
        (r"$f$ and $g$ are continuous at $1$ with $f(1) = 4$ and $g(1) = -7$. Find $\lim_{x \to 1} (f + g)(x)$.", r"$-3$"),
        (r"$f$ and $g$ are continuous at $2$ with $f(2) = 3$ and $g(2) = 5$. Find $\lim_{x \to 2} [f(x) + g(x) + f(x)]$.", r"$11$"),
    ],
    summary="States the four parts of the algebra of continuity and proves the part for sums line by line with the reason for each step.",
)

V203 = video(
    vid="C5-V203", title="Difference, Product and Quotient",
    concept="Proofs that differences, products and quotients of continuous functions are continuous", pages="113",
    objective="Prove the three remaining parts of the algebra of continuity.", category=PROOF,
    scenes=[
        ("0:00-0:50", "The sum is done. The other three proofs follow the same four moves. Take the difference first: only the law of limits changes.",
         r"$\lim_{x \to c} (f - g)(x) = \lim f(x) - \lim g(x) = f(c) - g(c) = (f - g)(c)$"),
        ("0:50-1:30", "Now the product. Write its definition. Then think about which law of limits applies and what the two limits become.",
         r"$\lim_{x \to c} (f \cdot g)(x) = \lim_{x \to c} f(x) g(x)$, rest of the line blank."),
        ("1:30-2:20", "The limit of a product is the product of the limits, and continuity turns them into f of c and g of c. So the product is continuous at c.",
         r"$= \lim f(x) \cdot \lim g(x) = f(c) g(c) = (f \cdot g)(c)$"),
        ("2:20-3:00", "The quotient needs more care. There is a law for the limit of a quotient, but it comes with a condition. What is it?",
         r"$\lim_{x \to c} \frac{f(x)}{g(x)}$ with a question mark beside the splitting step."),
        ("3:00-4:00", "The limit of the denominator must not be zero. That limit is g of c, which we assumed is not zero. So g of x stays away from zero near c, and the limit is f of c over g of c.",
         r"$g(c) \neq 0$ boxed; $\lim_{x \to c} \frac{f(x)}{g(x)} = \frac{f(c)}{g(c)} = \left(\frac{f}{g}\right)(c)$"),
    ],
    equations=[r"$\lim_{x \to c} (f - g)(x) = f(c) - g(c)$", r"$\lim_{x \to c} (f \cdot g)(x) = f(c) \, g(c)$",
               r"$\lim_{x \to c} \frac{f(x)}{g(x)} = \frac{f(c)}{g(c)}$, $g(c) \neq 0$"],
    examples=NONE,
    pauses=[
        ("1:30", "Complete the line for the product. Which law of limits is used, and what do the two limits become?",
         r"The limit of a product; the limits become $f(c)$ and $g(c)$."),
        ("3:00", "What condition must hold before the limit of a quotient can be written as a quotient of limits?",
         r"The limit of the denominator, here $g(c)$, must not be zero."),
    ],
    takeaway=r"Each operation uses its own law of limits; the quotient also needs $g(c) \neq 0$.", minutes=4,
    post_check=[
        (r"$p$ and $q$ are continuous at $0$ with $p(0) = 6$ and $q(0) = -2$. Find $\lim_{x \to 0} p(x) q(x)$.", r"$-12$"),
        (r"$p$ and $q$ are continuous at $4$ with $p(4) = 10$ and $q(4) = -5$. Find $\lim_{x \to 4} \frac{p(x)}{q(x)}$.", r"$-2$"),
        (r"$r$ and $s$ are continuous at $3$ with $r(3) = 7$ and $s(3) = 7$. Does the quotient part cover $\frac{r}{r - s}$ at $x = 3$?",
         r"No, because $r(3) - s(3) = 0$."),
    ],
    summary="Writes out the proofs for a difference, a product and a quotient of continuous functions and pins down why the quotient needs a non zero denominator.",
)

V204 = video(
    vid="C5-V204", title="Multiples, Negatives and Reciprocals",
    concept="Special cases of the product and quotient results with a constant function", pages="114",
    objective="Obtain the continuity of constant multiples, negatives and reciprocals from the algebra of continuity.",
    category=CONCEPT,
    scenes=[
        ("0:00-1:20", "A constant function is continuous. So we may feed it into the theorem. Suppose f of x is always lambda. We want to say something about lambda times g.",
         r"$f(x) = \lambda$, a horizontal line, beside a general continuous curve $y = g(x)$."),
        ("1:20-2:10", "The product part with f equal to lambda shows that lambda times g is continuous wherever g is. Choose lambda equal to minus one and the negative of g is continuous.",
         r"$(\lambda \cdot g)(x) = \lambda g(x)$; with $\lambda = -1$: $-g$."),
        ("2:10-2:40", "Now the quotient part with lambda on top gives lambda over g, wherever g is not zero. Try it on seven over x minus four.",
         r"$\frac{\lambda}{g}(x) = \frac{\lambda}{g(x)}$, $g(x) \neq 0$; then $\frac{7}{x - 4}$."),
        ("2:40-3:30", "The denominator vanishes at four only. So seven over x minus four is continuous at every other real number. With lambda equal to one we get one over g.",
         r"$\frac{7}{x - 4}$ continuous for $x \neq 4$; $\frac{1}{g}$ continuous where $g(x) \neq 0$."),
    ],
    equations=[r"$(\lambda \cdot g)(x) = \lambda g(x)$", r"$\frac{\lambda}{g}(x) = \frac{\lambda}{g(x)}$, $g(x) \neq 0$"],
    examples=NONE,
    pauses=[
        ("1:20", r"Which part of the theorem, applied with $f(x) = \lambda$, gives a statement about $\lambda g$?",
         "The part for the product of two continuous functions."),
        ("2:40", r"For $\frac{7}{x - 4}$, which real number must be removed?", r"$4$"),
    ],
    takeaway=r"With a constant function in the theorem we get $\lambda g$, $-g$, $\frac{\lambda}{g}$ and $\frac{1}{g}$ as continuous functions, the last two where $g(x) \neq 0$.",
    minutes=3.5,
    post_check=[
        (r"$g$ is continuous at $6$ with $g(6) = 3$. Find $\lim_{x \to 6} \frac{5}{g(x)}$.", r"$\frac{5}{3}$"),
        (r"Is $\frac{1}{x^2 + 4}$ continuous at every real number? Answer yes or no.", "Yes."),
        (r"At which real number is $\frac{2}{x - 7}$ not defined?", r"$x = 7$"),
    ],
    summary="Derives the continuity of constant multiples, negatives and reciprocals as special cases of the product and quotient results.",
)

V205 = video(
    vid="C5-V205", title="Sine and Cosine Near Zero",
    concept="The substitution that moves a point to zero and the two limits near zero", pages="114",
    objective="Move a limit at any point to a limit at zero and recall what sine and cosine approach there.",
    category=GRAPHICAL,
    scenes=[
        ("0:00-1:00", "Look at a point on the unit circle reached by an angle h. Its height is sine h and its horizontal distance is cosine h. Now let the angle shrink.",
         r"A unit circle with the point $(\cos h, \sin h)$; the angle $h$ closing towards $0$ from above and below."),
        ("1:00-2:00", "The height dies away to zero. The horizontal distance stretches to the full radius, one. We have not proved these two facts, but the graphs near zero make them clear.",
         r"$\lim_{h \to 0} \sin h = 0$ and $\lim_{h \to 0} \cos h = 1$, beside the graphs of sine and cosine near $0$."),
        ("2:00-2:30", "There is one more tool. Write x as c plus h. As x moves towards c, think about what h does.",
         r"A number line with $c$ fixed and $x = c + h$ sliding towards it."),
        ("2:30-3:30", "Since h goes to zero, every limit at c becomes a limit at zero. For x squared, c plus h all squared tends to c squared. For sine we will need the addition formula.",
         r"$\lim_{x \to c} f(x) = \lim_{h \to 0} f(c + h)$; $(c + h)^2 = c^2 + 2ch + h^2 \to c^2$; $\sin(c + h) = \sin c \cos h + \cos c \sin h$."),
    ],
    equations=[r"$\lim_{h \to 0} \sin h = 0$, $\lim_{h \to 0} \cos h = 1$", r"$\lim_{x \to c} f(x) = \lim_{h \to 0} f(c + h)$"],
    examples=NONE,
    pauses=[
        ("1:00", r"As the angle $h$ shrinks to $0$, what do the height $\sin h$ and the distance $\cos h$ approach?",
         r"$\sin h \to 0$ and $\cos h \to 1$."),
        ("2:30", r"If $x = c + h$ and $x \to c$, what does $h$ approach?", r"$h \to 0$"),
    ],
    takeaway=r"Put $x = c + h$ to bring any limit to $h \to 0$, where $\sin h \to 0$ and $\cos h \to 1$.", minutes=3.5,
    post_check=[
        (r"Find $\lim_{h \to 0} (3 \cos h + \sin h)$.", r"$3$"),
        (r"Find $\lim_{h \to 0} \sin\left(\frac{\pi}{6} + h\right)$.", r"$\frac{1}{2}$"),
        (r"Find $\lim_{h \to 0} (2 + h)^3 \cos h$.", r"$8$"),
    ],
    summary="Shows on the unit circle what sine and cosine approach near zero and introduces the substitution that turns a limit at any point into a limit at zero.",
)

V206 = video(
    vid="C5-V206", title="Continuity of the Cosine Function",
    concept="Adapting the argument for sine to prove that cosine is continuous", pages="115",
    objective="Prove that cosine is continuous at every real number.", category=PROOF,
    scenes=[
        ("0:00-0:50", "Cosine is defined at every real number. Pick any c and write x as c plus h. We need the limit of cosine of c plus h as h goes to zero.",
         r"The cosine curve with a point at $c$ and a moving point at $c + h$; $\lim_{h \to 0} \cos(c + h)$."),
        ("0:50-1:50", "Expand cosine of c plus h with the addition formula. Mind the sign between the two products.",
         r"$\cos(c + h) = \cos c \cos h - \sin c \sin h$"),
        ("1:50-2:30", "Split the limit into the two products. The numbers cos c and sin c do not move. Only the factors with h do.",
         r"$\cos c \lim_{h \to 0} \cos h - \sin c \lim_{h \to 0} \sin h$"),
        ("2:30-3:30", "The first factor tends to one and the second to zero. So the limit is cos c, which is the value of the function at c. Cosine is continuous everywhere.",
         r"$= \cos c \cdot 1 - \sin c \cdot 0 = \cos c = f(c)$"),
    ],
    equations=[r"$\cos(c + h) = \cos c \cos h - \sin c \sin h$", r"$\lim_{h \to 0} \cos(c + h) = \cos c$"],
    examples=NONE,
    pauses=[
        ("0:50", r"Expand $\cos(c + h)$ before it appears.", r"$\cos c \cos h - \sin c \sin h$"),
        ("2:30", r"What do the two products $\cos c \cos h$ and $\sin c \sin h$ tend to as $h \to 0$?",
         r"$\cos c$ and $0$."),
    ],
    takeaway="Cosine is continuous at every real number, by the same route as sine.", minutes=3.5,
    post_check=[
        (r"Find $\lim_{x \to \frac{\pi}{3}} \cos x$.", r"$\frac{1}{2}$"),
        (r"Find $\lim_{x \to \frac{\pi}{2}} (4 \sin x + \cos x)$.", r"$4$"),
    ],
    summary="Proves the continuity of cosine at an arbitrary point with the substitution x = c + h and the addition formula.",
)

V207 = video(
    vid="C5-V207", title="Domain First, Then Continuity",
    concept="Continuity of a quotient involving a trigonometric function", pages="115",
    objective="Find the domain of a quotient and then state where it is continuous.", category=CONCEPT,
    scenes=[
        ("0:00-0:40", "To discuss the continuity of a quotient, first find out where it is defined. So the real work is to find where the bottom is zero. Take sine x over x squared minus four.",
         r"$R(x) = \frac{\sin x}{x^2 - 4}$"),
        ("0:40-1:30", "Set the denominator equal to zero and solve. These are the points that are not in the domain.",
         r"$x^2 - 4 = 0 \Rightarrow x = 2$ or $x = -2$; two dashed lines on the graph."),
        ("1:30-2:10", "At every other point the numerator is continuous, the denominator is continuous and it is not zero. One part of the theorem now finishes the argument.",
         r"$\sin x$ continuous, $x^2 - 4$ continuous and non zero."),
        ("2:10-3:00", "The quotient part gives continuity at every point of the domain. At plus and minus two the function does not exist, so continuity is not even asked there. For sine and cosine in a denominator remember their zero sets.",
         r"$R$ continuous for all $x \neq 2, -2$; $\sin x = 0 \Leftrightarrow x = n\pi$, $\cos x = 0 \Leftrightarrow x = (2n + 1)\frac{\pi}{2}$."),
    ],
    equations=[r"$R(x) = \frac{\sin x}{x^2 - 4}$", r"$\sin x = 0 \Leftrightarrow x = n\pi$, $\cos x = 0 \Leftrightarrow x = (2n + 1)\frac{\pi}{2}$"],
    examples=NONE,
    pauses=[
        ("0:40", r"Which real numbers are outside the domain of $\frac{\sin x}{x^2 - 4}$?", r"$2$ and $-2$"),
        ("1:30", "Where the denominator is not zero, which result gives continuity?",
         "The quotient part of the algebra of continuous functions."),
    ],
    takeaway="Find the zeros of the denominator first; everywhere else the quotient of continuous functions is continuous.",
    minutes=3,
    post_check=[
        (r"At which real number is $\frac{\cos x}{x - \pi}$ not defined?", r"$x = \pi$"),
        (r"At which points of $[0, 2\pi]$ is $\frac{x}{\sin x}$ not defined?", r"$0$, $\pi$ and $2\pi$"),
        (r"Is $\frac{\sin x}{x^2 + 9}$ continuous at every real number? Answer yes or no.", "Yes."),
    ],
    summary="Shows how to discuss the continuity of a quotient by first removing the zeros of the denominator, with a rational trigonometric example.",
)

V208 = video(
    vid="C5-V208", title="Limits at Zero for Functions in Pieces",
    concept="The standard sine limit and the squeeze argument at zero", pages="114, 117",
    objective="Decide whether a value given at zero matches the limit there.", category=GRAPHICAL,
    scenes=[
        ("0:00-1:10", "Some formulas are not defined at zero, and a second piece supplies the value. To test continuity we need the limit. Start with sine of four x over x. Rewrite it so that the standard limit appears.",
         r"$\frac{\sin 4x}{x} = 4 \cdot \frac{\sin 4x}{4x}$"),
        ("1:10-1:30", "The angle in the sine and the denominator now match. Decide what that matched ratio tends to.",
         r"$\lim_{x \to 0} \frac{\sin 4x}{4x}$ with a question mark."),
        ("1:30-2:30", "The matched ratio tends to one, so the limit is four. A value of four at zero makes the function continuous there. Next, x times cosine of one over x. The cosine factor oscillates without settling.",
         r"$\lim_{x \to 0} \frac{\sin 4x}{x} = 4$; then the graph of $\cos \frac{1}{x}$ oscillating between $-1$ and $1$."),
        ("2:30-3:00", "A product law cannot be used, because one factor has no limit. But that factor is always between minus one and one. Trap the product.",
         r"$\left|\cos \frac{1}{x}\right| \le 1$, with two empty boxes around $x \cos \frac{1}{x}$."),
        ("3:00-4:00", "The product lies between minus the size of x and the size of x. Both bounds go to zero, so the trapped product goes to zero too.",
         r"$-|x| \le x \cos \frac{1}{x} \le |x|$, hence $\lim_{x \to 0} x \cos \frac{1}{x} = 0$."),
    ],
    equations=[r"$\lim_{x \to 0} \frac{\sin x}{x} = 1$", r"$-|x| \le x \cos \frac{1}{x} \le |x|$"],
    examples=NONE,
    pauses=[
        ("1:10", r"What is $\lim_{x \to 0} \frac{\sin 4x}{4x}$, and so $\lim_{x \to 0} \frac{\sin 4x}{x}$?", r"$1$ and $4$"),
        ("3:00", r"Between which two functions can $x \cos \frac{1}{x}$ be trapped?", r"$-|x|$ and $|x|$"),
    ],
    takeaway="Compare the limit with the given value; use the standard sine limit, or trap a bounded oscillation by a factor that vanishes.",
    minutes=4,
    post_check=[
        (r"Find $\lim_{x \to 0} \frac{\sin 7x}{x}$.", r"$7$"),
        (r"Find $\lim_{x \to 0} x^3 \sin \frac{2}{x}$.", r"$0$"),
        (r"What value at $0$ makes $\frac{\sin x}{5x}$ continuous there?", r"$\frac{1}{5}$"),
    ],
    summary="Tests continuity at zero for formulas that need a second piece, using the standard sine limit and a squeeze between two vanishing bounds.",
)

V209 = video(
    vid="C5-V209", title="Choosing One Constant", concept="Fixing a constant by the condition of continuity",
    pages="117 to 118", objective="Determine a constant so that a function is continuous at a joining point.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "One piece of this function carries an unknown number k. Changing k slides that piece up and down. Only one setting closes the gap at one.",
         r"$f(x) = 2x + k$ for $x \le 1$ and $x^2 + 4$ for $x > 1$; the line shown for two trial values $k = 1$ and $k = 5$."),
        ("0:50-1:20", "Continuity asks for the left limit, the right limit and the value to agree. The point one belongs to the first piece. Write the left limit in terms of k.",
         r"$\lim_{x \to 1^-} f(x) = f(1) =$ blank; $\lim_{x \to 1^+} f(x) = 5$."),
        ("1:20-2:20", "The left limit is two plus k and the right limit is five. Equate them. k is three.",
         r"$2 + k = 5 \Rightarrow k = 3$"),
        ("2:20-3:10", "Sometimes the value at one missing point is the unknown. Take x cubed minus eight over x minus two, with value k at two. First simplify the fraction for x not equal to two.",
         r"$g(x) = \frac{x^3 - 8}{x - 2}$, $x \neq 2$; $g(2) = k$."),
        ("3:10-4:00", "It simplifies to x squared plus two x plus four, whose limit at two is twelve. So k must be twelve. And if the limit does not exist at all, no value of k will help.",
         r"$\lim_{x \to 2} (x^2 + 2x + 4) = 12 \Rightarrow k = 12$"),
    ],
    equations=[r"$\lim_{x \to c^-} f(x) = \lim_{x \to c^+} f(x) = f(c)$",
               r"$\frac{x^3 - 8}{x - 2} = x^2 + 2x + 4$ for $x \neq 2$"],
    examples=NONE,
    pauses=[
        ("1:20", r"Write the left hand limit of $f$ at $1$ in terms of $k$.", r"$2 + k$"),
        ("3:10", r"For $x \neq 2$, what does $\frac{x^3 - 8}{x - 2}$ simplify to, and what is its limit at $2$?",
         r"$x^2 + 2x + 4$, with limit $12$."),
    ],
    takeaway="Set the one sided limits equal to the value at the point and solve for the constant.", minutes=4,
    post_check=[
        (r"$f(x) = kx + 5$ for $x \le 3$ and $f(x) = 20$ for $x > 3$. Find $k$ so that $f$ is continuous at $3$.", r"$k = 5$"),
        (r"$g(x) = \frac{x^2 - 49}{x - 7}$ for $x \neq 7$ and $g(7) = k$. Find $k$ so that $g$ is continuous at $7$.", r"$k = 14$"),
    ],
    summary="Fixes an unknown constant in a piecewise function and at a missing point by demanding that limit and value agree.",
)

V210 = video(
    vid="C5-V210", title="Two Joins, Two Unknowns", concept="Simultaneous conditions from two joining points",
    pages="118", objective="Find two constants from the continuity conditions at two joins.", category=CONCEPT,
    scenes=[
        ("0:00-1:00", "A function has three pieces. The outer two are flat and the middle one is a straight line with unknown slope and intercept. It must meet both neighbours.",
         r"$f(x) = 1$ for $x \le 1$, $ax + b$ for $1 < x < 4$, $10$ for $x \ge 4$; two fixed ends on the graph."),
        ("1:00-1:30", "Inside each open interval there is nothing to check. Only the two joins matter. Write the condition at the first one.",
         r"Joins at $x = 1$ and $x = 4$ circled."),
        ("1:30-2:30", "At one the middle piece must arrive at one, so a plus b is one. At four it must arrive at ten, so four a plus b is ten.",
         r"$a + b = 1$ and $4a + b = 10$"),
        ("2:30-3:00", "Two equations, two unknowns. Solve them.",
         r"$a + b = 1$, $4a + b = 10$ with the solution blank."),
        ("3:00-4:00", "Subtract to get three a equals nine. So a is three and b is minus two. The bridge is three x minus two, the only line through both fixed ends.",
         r"$a = 3$, $b = -2$; the segment $y = 3x - 2$ drawn from $(1, 1)$ to $(4, 10)$."),
    ],
    equations=[r"$a + b = 1$, $4a + b = 10$", r"$y = 3x - 2$"],
    examples=NONE,
    pauses=[
        ("1:30", r"What equation does continuity at $x = 1$ give?", r"$a + b = 1$"),
        ("3:00", r"Solve $a + b = 1$ and $4a + b = 10$.", r"$a = 3$, $b = -2$"),
    ],
    takeaway="Each join gives one equation; solve the equations together.", minutes=4,
    post_check=[
        (r"$h(x) = 0$ for $x \le 0$, $h(x) = ax + b$ for $0 < x < 2$ and $h(x) = 8$ for $x \ge 2$. Find $a$ and $b$ for which $h$ is continuous.",
         r"$a = 4$, $b = 0$"),
        (r"$r(x) = -3$ for $x \le -1$, $r(x) = ax + b$ for $-1 < x < 1$ and $r(x) = 7$ for $x \ge 1$. Find $a$ and $b$ for which $r$ is continuous.",
         r"$a = 5$, $b = 2$"),
    ],
    summary="Sets up and solves the two linear equations that make a three piece function continuous.",
)

V211 = video(
    vid="C5-V211", title="Inside and Outside of a Composite", concept="Composition of two real functions",
    pages="115", objective="Evaluate a composite function and identify its inner and outer functions.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "A composite feeds one function into another. First g acts on x, then f acts on the result. It is defined when every output of g is an allowed input of f.",
         r"$(f \circ g)(x) = f(g(x))$; range of $g$ inside domain of $f$."),
        ("0:50-1:20", "Take g of x as x cubed minus two and f of t as the modulus of t. Follow the input zero through both machines.",
         r"$g(x) = x^3 - 2$, $f(t) = |t|$; an arrow diagram starting at $0$."),
        ("1:20-2:00", "g sends zero to minus two and the modulus sends minus two to two. In general the composite is the modulus of x cubed minus two.",
         r"$0 \to -2 \to 2$; $(f \circ g)(x) = |x^3 - 2|$."),
        ("2:00-2:30", "Now reverse the order: modulus first, then cube and subtract two. Follow the input minus one.",
         r"$(g \circ f)(x) = |x|^3 - 2$ with $x = -1$ blank."),
        ("2:30-3:00", "We get minus one, while the other order at minus one gives three. Order matters. To split a composite, ask which operation is done last.",
         r"$(g \circ f)(-1) = -1$, $(f \circ g)(-1) = 3$."),
    ],
    equations=[r"$(f \circ g)(x) = f(g(x))$", r"$|x^3 - 2|$ against $|x|^3 - 2$"],
    examples=NONE,
    pauses=[
        ("1:20", r"With $g(x) = x^3 - 2$ and $f(t) = |t|$, find $(f \circ g)(0)$.", r"$2$"),
        ("2:30", r"Find $(g \circ f)(-1)$.", r"$-1$"),
    ],
    takeaway="In a composite the inner function acts first; the last operation names the outer function.", minutes=3,
    post_check=[
        (r"If $g(x) = 2x + 1$ and $f(t) = t^2$, find $(f \circ g)(2)$.", r"$25$"),
        (r"In $\cos(x^4 + x)$, what is the inner function?", r"$x^4 + x$"),
        (r"If $g(x) = x - 4$ and $f(t) = |t|$, find $(g \circ f)(-6)$.", r"$2$"),
    ],
    summary="Recalls composition, follows numbers through two functions in both orders and shows how to split a composite.",
)

V212 = video(
    vid="C5-V212", title="Continuity Passes Through a Composite",
    concept="The theorem on continuity of a composite function", pages="115",
    objective="State the conditions of the composite theorem and check them for a given function.",
    category=CONCEPT,
    scenes=[
        ("0:00-1:00", "Suppose x is close to c. If g is continuous there, g of x is close to g of c. Now f receives a number close to g of c. What do we need from f?",
         r"Three number lines for $x$, $g(x)$ and $f(g(x))$ with arrows $g$ and $f$."),
        ("1:00-2:00", "We need f to be continuous at g of c, not at c. Then the composite is continuous at c. This theorem is stated here without proof.",
         r"$g$ continuous at $c$, $f$ continuous at $g(c)$ $\Rightarrow$ $f \circ g$ continuous at $c$."),
        ("2:00-2:40", "Use it on the modulus of x to the fifth plus four x. Split it into an inner and an outer function.",
         r"$h(x) = |x^5 + 4x|$"),
        ("2:40-3:20", "The inner function is the polynomial x to the fifth plus four x. The outer one is the modulus. Check each condition.",
         r"$g(x) = x^5 + 4x$, $f(t) = |t|$, $h = f \circ g$."),
        ("3:20-4:00", "A polynomial is continuous at every c, and the modulus is continuous at every number, so in particular at g of c. Hence h is continuous everywhere.",
         r"$h(x) = |x^5 + 4x|$ is continuous at every real number."),
    ],
    equations=[r"$g$ continuous at $c$ and $f$ continuous at $g(c)$ $\Rightarrow$ $f \circ g$ continuous at $c$"],
    examples=NONE,
    pauses=[
        ("1:00", r"At which number must the outer function $f$ be continuous?", r"At $g(c)$."),
        ("2:40", r"For $|x^5 + 4x|$, name the inner and the outer function.", r"Inner $x^5 + 4x$, outer the modulus."),
    ],
    takeaway=r"If $g$ is continuous at $c$ and $f$ is continuous at $g(c)$, then $f \circ g$ is continuous at $c$.",
    minutes=4,
    post_check=[
        (r"If $g(2) = 5$, at which number must $f$ be continuous for the theorem to apply to $f \circ g$ at $x = 2$?", r"At $5$."),
        (r"Is $\sin(x^3 - x)$ continuous at every real number? Answer yes or no.", "Yes."),
        (r"If $f(t) = |t|$ and $g(x) = x^2 - 6x$, find $\lim_{x \to 1} f(g(x))$.", r"$5$"),
    ],
    summary="Explains why closeness passes through two continuous functions, states the composite theorem and applies it to the modulus of a polynomial.",
)

V213 = video(
    vid="C5-V213", title="Combining Continuity: Recap", concept="Review of the algebra and composition of continuous functions",
    pages="113 to 115", objective="Correct the belief that combining discontinuous functions must give a discontinuous function.",
    category=RECAP,
    scenes=[
        ("0:00-1:00", "Two results carry this part of the chapter. Sums, differences, products and quotients of continuous functions are continuous, with a non zero denominator. And so is a composite, under its two conditions.",
         r"Two boxes: the algebra of continuity and the composite theorem."),
        ("1:00-1:40", "A tempting claim: if f breaks, then f times f must break too. Test it on a step function that is one from zero onwards and minus one before zero.",
         r"The step graph $f(x) = 1$ for $x \ge 0$, $-1$ for $x < 0$."),
        ("1:40-2:40", "Left of zero f is minus one, and its square is one. From zero onwards the square is also one. So f times f is the constant one: continuous everywhere. The claim is false.",
         r"$f(x) \cdot f(x) = 1$ for every $x$; a flat line."),
        ("2:40-3:00", "Now try f plus its own negative, again at zero. Decide before I draw it.",
         r"$f(x) + (-f(x))$ with the graph hidden."),
        ("3:00-4:00", "It is zero everywhere, so continuous. The theorems tell us when a combination must be continuous. They say nothing about what happens when their conditions fail.",
         r"$f(x) + (-f(x)) = 0$; the note: the theorems work in one direction."),
    ],
    equations=[r"$f(x) \cdot f(x) = 1$", r"$f(x) + (-f(x)) = 0$"],
    examples=NONE,
    pauses=[
        ("1:40", r"For this step function, what is $f(x) \cdot f(x)$ when $x < 0$ and when $x \ge 0$?", r"$1$ in both cases."),
        ("3:00", r"Is $f(x) + (-f(x))$ continuous at $0$?", r"Yes, it is $0$ for every $x$."),
    ],
    takeaway="Continuity of the parts guarantees continuity of the combination, but discontinuity of the parts guarantees nothing.",
    minutes=4,
    post_check=[
        (r"$u(x) = 2$ for $x \ge 3$ and $u(x) = -2$ for $x < 3$. Is $u^2$ continuous at $3$? Answer yes or no.", "Yes."),
        (r"$m(x) = 4$ for $x \ge 1$ and $6$ for $x < 1$, and $n(x) = 10 - m(x)$. Is $m + n$ continuous at $1$? Answer yes or no.", "Yes."),
        (r"$f$ is continuous everywhere and $f(2) = 0$. Is $\frac{1}{f}$ defined at $2$? Answer yes or no.", "No."),
    ],
    summary="Reviews the two ways of building continuous functions and uses a step function to show that discontinuous parts can combine into a continuous whole.",
)

# ------------------------------------------------------------------ concept images
I201 = concept_image(
    title="Two continuous functions and two test points",
    description=r"Axes with the parabola $y = x^2$ and the line $y = 2x - 4$, with dashed vertical lines at $x = 2$ and $x = 3$ and the four points where they meet the two graphs.",
    spec="White background, 16:9, one pair of axes labelled 'x' and 'y': x from 0 to 4 with ticks 0, 1, 2, 3, 4; y from −5 to 17 with ticks −4, 4, 8, 12, 16. Draw y = x² for x from 0 to 4 in blue #0072B2 and the straight line y = 2x − 4 for x from 0 to 4 in orange #E69F00, tagged near their right ends 'f(x) = x²' and 'g(x) = 2x − 4'. Draw thin dashed grey #6B7280 vertical lines at x = 2 and x = 3, tagged 'x = 2' and 'x = 3' at the top. Mark solid dots at (3, 9), (3, 2), (2, 4) and (2, 0) and label each with its coordinates. Do not draw any sum, product or quotient curve.",
    labels=["x", "y", "0", "1", "2", "3", "4", "−4", "4", "8", "12", "16", "f(x) = x²", "g(x) = 2x − 4", "x = 2", "x = 3",
            "(3, 9)", "(3, 2)", "(2, 4)", "(2, 0)"],
    context=r"$f(3) = 9$, $g(3) = 6 - 4 = 2$, $f(2) = 4$, $g(2) = 0$.",
    alt="A parabola and a straight line with their points marked at x equal to 2 and x equal to 3; the line meets the x axis at 2.",
    checks=["The line crosses the x axis exactly at x = 2", "At x = 3 the line is at height 2 and the parabola at height 9",
            "No combined curve and no value of a sum, product or quotient is shown"],
    must_not_show=["a graph or value of f + g, f times g or f divided by g"],
)

I202 = concept_image(
    title="Four steps carry the limit of a sum to its value",
    description="A left to right chain of five expressions for a sum of two functions continuous at c, each arrow tagged with the reason for the step.",
    spec="White background, 16:9. A heading at the top: 'f and g continuous at c'. Five rounded boxes in a zigzag from top left to bottom right, joined by thick grey #6B7280 arrows. Box texts in order: 'lim (f + g)(x)', 'lim [f(x) + g(x)]', 'lim f(x) + lim g(x)', 'f(c) + g(c)', '(f + g)(c)'. Small text under the first three boxes: 'x → c'. Tags on the four arrows in order: 'definition of f + g', 'limit of a sum', 'continuity of f and g', 'definition of f + g'. First box outline blue #0072B2, last box outline green #009E73, the others ink #2B2B2B.",
    labels=["f and g continuous at c", "lim (f + g)(x)", "lim [f(x) + g(x)]", "lim f(x) + lim g(x)", "f(c) + g(c)", "(f + g)(c)",
            "x → c", "definition of f + g", "limit of a sum", "continuity of f and g"],
    context=r"$\lim_{x \to c} (f + g)(x) = \lim [f(x) + g(x)] = \lim f(x) + \lim g(x) = f(c) + g(c) = (f + g)(c)$.",
    alt="A chain of five expressions leading from the limit of a sum to the value of the sum, with a reason on each arrow.",
    checks=["The four reasons appear in the stated order", "The chain starts with a limit and ends with a value at c"],
)

I203 = concept_image(
    title="Each operation uses its own law of limits",
    description="A table with one row for each of the four operations: the function, the law of limits used and the limit at c, with the extra condition on the quotient.",
    spec="White background, 16:9. Heading 'f and g continuous at c'. A table with three columns headed 'Function', 'Law of limits used', 'Limit at c', and four rows. Row 1: 'f + g', 'limit of a sum', 'f(c) + g(c)'. Row 2: 'f − g', 'limit of a difference', 'f(c) − g(c)'. Row 3: 'f · g', 'limit of a product', 'f(c) · g(c)'. Row 4: 'f / g', 'limit of a quotient', 'f(c) / g(c)'. To the right of row 4 a small pink #CC79A7 tag 'needs g(c) ≠ 0'. Thin grey #6B7280 grid lines, text ink #2B2B2B, headings blue #0072B2.",
    labels=["f and g continuous at c", "Function", "Law of limits used", "Limit at c", "f + g", "limit of a sum", "f(c) + g(c)",
            "f − g", "limit of a difference", "f(c) − g(c)", "f · g", "limit of a product", "f(c) · g(c)", "f / g",
            "limit of a quotient", "f(c) / g(c)", "needs g(c) ≠ 0"],
    context=r"The four parts of the algebra of continuity and the law of limits behind each.",
    alt="A table matching sum, difference, product and quotient to the law of limits used and the resulting value.",
    checks=["Only the quotient row carries the condition", "Each limit at c uses the same operation as its row"],
)

I204 = concept_image(
    title="Negative and reciprocal of a function that is never zero",
    description=r"On one pair of axes the unbroken graphs of $g(x) = x^2 + 1$, of $-g(x)$ and of $\frac{1}{g(x)}$.",
    spec="White background, 16:9, axes with x from −2 to 2 (ticks −2, −1, 0, 1, 2) and y from −5.5 to 5.5 (ticks −4, −2, 2, 4). Draw y = x² + 1 in blue #0072B2, y = −(x² + 1) in orange #E69F00 and y = 1 / (x² + 1) in green #009E73, all for x from −2 to 2 as smooth unbroken curves, tagged 'g(x) = x² + 1', '−g(x)' and '1 / g(x)' in that order. Mark a dot at (0, 1), where the blue and green curves meet, and at (0, −1); label both. The green curve stays between 0 and 1.",
    labels=["x", "y", "−2", "−1", "0", "1", "2", "−4", "4", "g(x) = x² + 1", "−g(x)", "1 / g(x)", "(0, 1)", "(0, −1)"],
    context=r"$g(x) = x^2 + 1 \ge 1$, so $g$ is never zero; $-g$ and $\frac{1}{g}$ are continuous everywhere. $g(\pm 2) = 5$, $\frac{1}{g(\pm 2)} = 0.2$, $g(0) = 1$.",
    alt="A parabola opening upwards, its mirror image below the axis, and a low bell shaped reciprocal curve, all without breaks.",
    checks=["The reciprocal curve has maximum value 1 at x = 0 and value 0.2 at x = 2 and x = −2",
            "The orange curve is the reflection of the blue curve in the x axis", "No curve has a gap"],
)

I205 = concept_image(
    title="Height and horizontal distance of a small angle",
    description=r"The first quadrant of the unit circle with the point $(\cos h, \sin h)$, its height and its horizontal distance marked, and a second smaller angle drawn faintly.",
    spec="White background, 16:9. Axes with origin O; first quadrant arc of a circle of radius 1 from (1, 0) to (0, 1) in ink #2B2B2B, equal scales on both axes. Draw a radius from O at 0.7 radian to the point P on the arc; label P '(cos h, sin h)' and mark the angle at O with a small arc labelled 'h'. Drop a vertical segment from P to the x axis in orange #E69F00 labelled 'sin h'. Highlight the horizontal segment from O to the foot of that perpendicular in blue #0072B2 labelled 'cos h'. Draw a second, faint grey #6B7280 radius at 0.3 radian with its own faint vertical segment, unlabelled, and a curved grey arrow from the first radius towards the second tagged 'h → 0'. Label the point (1, 0).",
    labels=["O", "h", "(cos h, sin h)", "sin h", "cos h", "(1, 0)", "h → 0"],
    context=r"At angle $h = 0.7$ the point is about $(0.765, 0.644)$; at $0.3$ about $(0.955, 0.296)$. The limits themselves are not written.",
    alt="A quarter circle with a radius at angle h, its height labelled sine h and its horizontal distance labelled cos h, and a smaller angle shown faintly.",
    checks=["The point P lies on the arc", "The orange segment is vertical and the blue segment lies along the x axis",
            "No value of either limit is written"],
    must_not_show=["the words sin h tends to 0", "the words cos h tends to 1"],
)

I206 = concept_image(
    title="A point sliding towards c on the cosine graph",
    description=r"The graph of $y = \cos x$ with a fixed point at $x = c$, a moving point at $x = c + h$ and an arrow showing the moving point approaching the fixed one.",
    spec="White background, 16:9, axes with x from −1 to 7 and y from −1.4 to 1.4, y ticks −1 and 1, no x tick numbers. Draw y = cos x as a smooth blue #0072B2 curve. Mark a solid ink dot on the curve at x = 1 and a hollow pink #CC79A7 dot on the curve at x = 2.2. Drop dashed grey #6B7280 vertical guides from both to the x axis and label the feet 'c' and 'c + h'. Between the feet draw a short double headed segment labelled 'h'. Along the curve draw a pink arrow from the second dot towards the first. Label the first dot '(c, cos c)' and the curve 'y = cos x'. Label the origin O.",
    labels=["x", "y", "O", "1", "−1", "y = cos x", "c", "c + h", "h", "(c, cos c)"],
    context=r"$\cos 1 \approx 0.540$, $\cos 2.2 \approx -0.589$. As $h \to 0$ the second point slides along the unbroken curve to the first.",
    alt="A cosine curve with a fixed point at c and a nearby point at c plus h moving towards it.",
    checks=["The moving point lies on the curve below the x axis", "The curve has value 1 at x = 0 and crosses the axis near x = 1.57"],
)

I207 = concept_image(
    title="A quotient breaks only where it is not defined",
    description=r"The graph of $y = \frac{\sin x}{x^2 - 4}$ with dashed vertical lines at $x = -2$ and $x = 2$ and unbroken pieces everywhere else.",
    spec="White background, 16:9, axes labelled 'x' and 'y' with origin O, x from −6 to 6 (ticks −2 and 2 labelled) and y from −3 to 3 with no y tick numbers. Draw dashed grey #6B7280 vertical lines at x = −2 and x = 2 tagged 'x = −2' and 'x = 2'. Plot y = sin x / (x² − 4) in blue #0072B2 in three pieces, clipping where it leaves the window. Left piece (x < −2): small values far out, falling steeply to minus infinity as x approaches −2. Middle piece (−2 < x < 2): comes down from plus infinity just right of −2, passes through the origin, and goes to minus infinity just left of 2. Right piece (x > 2): comes down from plus infinity just right of 2, then small oscillating values. Tag the curve 'R(x) = sin x / (x² − 4)'.",
    labels=["x", "y", "O", "−2", "2", "x = −2", "x = 2", "R(x) = sin x / (x² − 4)"],
    context=r"$R$ is undefined at $\pm 2$. $R(0) = 0$, $R(1) \approx -0.28$, $R(-1) \approx 0.28$, $R(3) \approx 0.03$. Near $-2$: left side $\to -\infty$, right side $\to +\infty$. Near $2$: left side $\to -\infty$, right side $\to +\infty$.",
    alt="A graph in three unbroken pieces separated by vertical dashed lines at minus 2 and 2.",
    checks=["The middle piece passes through the origin and falls from left to right near it", "No point is plotted on either dashed line",
            "R(1) is negative and R(−1) is positive"],
)

I208 = concept_image(
    title="Two behaviours near zero",
    description=r"Left, the graph of $y = \frac{\sin x}{x}$ with a hole at $(0, 1)$. Right, the graph of $y = \cos \frac{1}{x}$ oscillating faster and faster between $-1$ and $1$ near zero.",
    spec="White background, 16:9, two panels side by side. Both panels have axes labelled 'x' and 'y'. Left panel: x from −8 to 8 and y from −0.4 to 1.3; plot y = sin x / x in blue #0072B2 with a hollow circle at (0, 1) labelled '(0, 1)'; tag 'y = sin x / x'. Right panel: axes with x from −0.5 to 0.5 (ticks −0.5 and 0.5) and y from −1.4 to 1.4; dashed grey #6B7280 horizontal lines at y = 1 and y = −1 labelled '1' and '−1'; plot y = cos(1/x) in orange #E69F00 for 0.01 ≤ |x| ≤ 0.5, with a solid orange shaded blur for |x| below 0.01 to show unresolved oscillation; tag 'y = cos(1/x)'. Do not plot any product of x with the cosine.",
    labels=["y = sin x / x", "(0, 1)", "y = cos(1/x)", "1", "−1", "−0.5", "0.5", "x", "y"],
    context=r"$\frac{\sin x}{x} \to 1$ as $x \to 0$ (recalled). $\cos \frac{1}{x}$ takes every value in $[-1, 1]$ infinitely often near $0$ and has no limit.",
    alt="A smooth curve with a hole at height 1, and beside it a curve oscillating rapidly between minus 1 and 1 near zero.",
    checks=["The hole in the left panel is at height 1", "The right curve never goes above 1 or below −1",
            "The product x cos(1/x) is not drawn"],
    must_not_show=["a graph of x cos(1/x)", "the bounding lines y = |x| and y = −|x|"],
)

I209 = concept_image(
    title="A constant slides one piece up or down",
    description=r"The parabola $y = x^2 + 4$ for $x > 1$ with an open end at $(1, 5)$, and two trial positions of the line $y = 2x + k$ for $x \le 1$, ending at $(1, 3)$ and $(1, 7)$.",
    spec="White background, 16:9, axes labelled 'x' and 'y' with origin O, x from −1 to 2.5 and y from −1 to 11, x tick 1 labelled. Draw y = x² + 4 for 1 < x ≤ 2.5 in blue #0072B2 starting with a hollow circle at (1, 5). Draw y = 2x + 1 for −1 ≤ x ≤ 1 in orange #E69F00 ending with a solid dot at (1, 3), tagged 'k = 1'. Draw y = 2x + 5 for −1 ≤ x ≤ 1 in pink #CC79A7 ending with a solid dot at (1, 7), tagged 'k = 5'. Dashed grey #6B7280 vertical line x = 1. Label the three end points with coordinates and the parabola 'y = x² + 4'. Add a small vertical double arrow near the lines tagged 'change k'.",
    labels=["x", "y", "O", "1", "x = 1", "y = x² + 4", "k = 1", "k = 5", "change k", "(1, 3)", "(1, 5)", "(1, 7)"],
    context=r"$2(1) + 1 = 3$, $2(1) + 5 = 7$, $1^2 + 4 = 5$. The matching position of the line is not drawn.",
    alt="A parabola piece starting at height 5 and two trial lines ending below and above it.",
    checks=["The two trial lines are parallel", "Neither trial line meets the open end of the parabola",
            "The line that closes the gap is not drawn"],
    must_not_show=["a line ending at (1, 5)"],
)

I210 = concept_image(
    title="A straight bridge between two fixed ends",
    description=r"The flat pieces $y = 1$ for $x \le 1$ and $y = 10$ for $x \ge 4$ joined by the straight segment from $(1, 1)$ to $(4, 10)$.",
    spec="White background, 16:9, axes labelled 'x' and 'y' with origin O, x from 0 to 6 (ticks 1 and 4 labelled) and y from 0 to 12 (ticks 1 and 10 labelled). Draw y = 1 for 0 ≤ x ≤ 1 and y = 10 for 4 ≤ x ≤ 6 in blue #0072B2, tagged 'y = 1' and 'y = 10'. Draw the segment from (1, 1) to (4, 10) in green #009E73 tagged 'y = ax + b'. Solid dots at (1, 1) and (4, 10) labelled with coordinates. Dashed grey #6B7280 vertical lines at x = 1 and x = 4 tagged 'x = 1' and 'x = 4'.",
    labels=["x", "y", "O", "1", "4", "10", "x = 1", "x = 4", "y = 1", "y = 10", "y = ax + b", "(1, 1)", "(4, 10)"],
    context=r"$a + b = 1$ and $4a + b = 10$ give $a = 3$, $b = -2$; the slope of the bridge is $3$.",
    alt="Two horizontal pieces at heights 1 and 10 joined by a rising straight segment.",
    checks=["The segment joins the right end of the lower piece to the left end of the upper piece", "The graph has no gap"],
)

I211 = concept_image(
    title="Inner function first, outer function second",
    description=r"An arrow diagram taking $x$ through $g(x) = x^3 - 2$ and then through $f(t) = |t|$, with the values for $x = 1$.",
    spec="White background, 16:9. Top row: three rounded boxes left to right reading 'x', 'g(x) = x³ − 2', 'f(g(x)) = |x³ − 2|', joined by arrows tagged 'g' and 'f'. Under the first arrow write 'inner', under the second 'outer'. Bottom row, aligned under the boxes: '1', then '−1', then '1', joined by matching grey #6B7280 arrows. First arrow blue #0072B2, second arrow orange #E69F00, final box green #009E73.",
    labels=["x", "g(x) = x³ − 2", "f(g(x)) = |x³ − 2|", "g", "f", "inner", "outer", "1", "−1"],
    context=r"$g(1) = 1 - 2 = -1$ and $f(-1) = |-1| = 1$, where $f(t) = |t|$.",
    alt="A two step arrow diagram: x goes to x cubed minus 2 and then to its modulus, with 1 going to minus 1 and then 1.",
    checks=["The middle value for input 1 is −1 and the final value is 1", "The inner function acts before the outer one"],
)

I212 = concept_image(
    title="Closeness passes through both functions",
    description=r"Three number lines for $x$, $g(x)$ and $f(g(x))$, with a small interval about $c$ carried by $g$ to a small interval about $g(c)$ and by $f$ to a small interval about $f(g(c))$.",
    spec="White background, 16:9, three horizontal number lines stacked vertically, tagged at the left 'x', 'g(x)', 'f(g(x))'. On each, one solid dot in the middle labelled from top to bottom 'c', 'g(c)', 'f(g(c))', with a short shaded pink #CC79A7 interval about it. Curved arrow from the top interval to the middle interval tagged 'g', and from the middle to the bottom tagged 'f'. To the right of the first arrow write 'g continuous at c'; to the right of the second write 'f continuous at g(c)'. No numbers.",
    labels=["x", "g(x)", "f(g(x))", "c", "g(c)", "f(g(c))", "g", "f", "g continuous at c", "f continuous at g(c)"],
    context=r"Points near $c$ go to points near $g(c)$ because $g$ is continuous at $c$; points near $g(c)$ go to points near $f(g(c))$ because $f$ is continuous at $g(c)$.",
    alt="Three number lines showing a neighbourhood of c carried through g and then f.",
    checks=["The condition on f is stated at g(c), not at c", "The arrows run from top to bottom"],
)

I213 = concept_image(
    title="A broken function whose square is unbroken",
    description=r"Left, the step function equal to $1$ for $x \ge 0$ and $-1$ for $x < 0$. Right, its square, the unbroken line $y = 1$.",
    spec="White background, 16:9, two panels with identical axes labelled 'x' and 'y' with origin O: x from −3 to 3, y from −2 to 2 with ticks −1 and 1. Left panel, heading 'y = f(x)': orange #E69F00 horizontal ray y = −1 for x < 0 ending in a hollow circle at (0, −1), and horizontal ray y = 1 for x ≥ 0 starting with a solid dot at (0, 1); label both points. Right panel, heading 'y = f(x) · f(x)': a single green #009E73 horizontal line y = 1 across the whole window with the point (0, 1) not marked by any circle.",
    labels=["y = f(x)", "y = f(x) · f(x)", "x", "y", "O", "1", "−1", "(0, 1)", "(0, −1)"],
    context=r"$f(x)^2 = 1$ for every real $x$, although $f$ jumps by $2$ at $0$.",
    alt="A step function that jumps at zero, beside the flat line that is its square.",
    checks=["The filled dot is at (0, 1) and the hollow circle at (0, −1)", "The right panel shows one unbroken horizontal line at height 1"],
)

# ------------------------------------------------------------------ question diagrams (solutions)
D_Q19 = diagram(
    title="Graph of x minus its greatest integer",
    description=r"The sawtooth graph of $g(x) = x - [x]$ from $x = -2$ to $x = 3$, with a filled point at height $0$ and a hollow circle at height $1$ at each integer.",
    spec="Axes with x from −2 to 3 (integer ticks) and y from −0.3 to 1.4 with a tick at 1. For each n = −2, −1, 0, 1, 2 draw the straight segment from (n, 0) to (n + 1, 1) in blue #0072B2, with a solid dot at (n, 0) and a hollow circle at (n + 1, 1). Add a solid dot at (3, 0). Dashed grey #6B7280 horizontal line at y = 1.",
    alt="A sawtooth graph rising from 0 towards 1 on each unit interval and dropping back at every integer.",
    checks=["Each filled point is on the x axis at an integer", "Each hollow circle is at height 1", "Every tooth has slope 1"],
    labels=["x", "y", "O", "−2", "−1", "1", "2", "3"],
    reason="The sketch shows the jump of height 1 at every integer that the limits prove.", reason_codes=["GRAPH_CHART"],
    diagram_type="graph",
)

D_Q24 = diagram(
    title="Oscillation trapped between two parabolas",
    description=r"The graph of $y = x^2 \sin \frac{1}{x}$ near $0$ lying between $y = x^2$ and $y = -x^2$, with the point $(0, 0)$ filled.",
    spec="Axes with x from −0.4 to 0.4 and y from −0.16 to 0.16. Dashed grey #6B7280 curves y = x² and y = −x², labelled. Blue #0072B2 curve y = x² sin(1/x) for 0.008 ≤ |x| ≤ 0.4, continuing into the origin. Solid green #009E73 dot at (0, 0).",
    alt="A rapidly oscillating curve pinched between two parabolas that meet at the origin.",
    checks=["The oscillating curve never leaves the region between the two parabolas", "The point (0, 0) is filled",
            "The two bounding parabolas touch only at the origin"],
    labels=["x", "y", "O", "y = x²", "y = −x²", "y = x² sin(1/x)"],
    reason="The picture shows the squeeze that gives the limit 0.", reason_codes=["GRAPH_CHART"], diagram_type="graph",
)

D_Q30 = diagram(
    title="The three pieces joined",
    description=r"The graph with $y = 5$ for $x \le 2$, the segment $y = 2x + 1$ from $(2, 5)$ to $(10, 21)$ and $y = 21$ for $x \ge 10$.",
    spec="Axes with x from 0 to 13 (ticks 2 and 10) and y from 0 to 25 (ticks 5 and 21). Draw y = 5 for 0 ≤ x ≤ 2 and y = 21 for 10 ≤ x ≤ 13 in ink #2B2B2B. Draw the green #009E73 segment from (2, 5) to (10, 21) tagged 'y = 2x + 1'. Solid dots at (2, 5) and (10, 21) with coordinates.",
    alt="Two horizontal pieces at heights 5 and 21 joined by a straight segment.",
    checks=["The segment passes through (6, 13)", "There is no gap at x = 2 or x = 10"],
    labels=["x", "y", "O", "2", "10", "5", "21", "(2, 5)", "(10, 21)", "y = 5", "y = 21", "y = 2x + 1"],
    reason="The graph shows the bridge meeting both flat pieces.", reason_codes=["GRAPH_CHART"], diagram_type="graph",
)

D_Q34 = diagram(
    title="Difference of two modulus functions",
    description=r"The unbroken graph of $y = |x| - |x + 1|$: level at $1$ for $x \le -1$, falling in a straight line from $(-1, 1)$ to $(0, -1)$, and level at $-1$ for $x \ge 0$.",
    spec="Axes with x from −4 to 3 (ticks −1 labelled) and y from −2 to 2 (ticks −1 and 1). Blue #0072B2 polyline: y = 1 from x = −4 to −1, straight segment from (−1, 1) to (0, −1), y = −1 from x = 0 to 3. Solid dots at (−1, 1) and (0, −1) with coordinates.",
    alt="A graph that is flat at 1, slopes down between minus 1 and 0, and is flat at minus 1, without any gap.",
    checks=["The slanting segment has slope −2", "The three pieces meet without gaps"],
    labels=["x", "y", "O", "−1", "1", "(−1, 1)", "(0, −1)", "y = |x| − |x + 1|"],
    reason="The graph shows that the two corners are not breaks.", reason_codes=["GRAPH_CHART"], diagram_type="graph",
)

# ------------------------------------------------------------------ question videos
Q216 = solved(
    "C5-V251", "Example 16", "Continuity of rational functions", "114",
    "Prove that a rational function is continuous on its domain.",
    [
        ("0:00-0:35", "Here is the task: prove that every rational function is continuous. Take a moment to plan a proof before we begin.",
         "The statement: prove that every rational function is continuous."),
        ("0:35-1:30", "A rational function is a quotient of two polynomials, p over q, where q of x is not zero. Its domain is every real number except the zeros of q.",
         r"$f(x) = \frac{p(x)}{q(x)}$, $q(x) \neq 0$; the domain written below."),
        ("1:30-2:10", "Take any point c of that domain. Both p and q are polynomial functions, and every polynomial function is continuous, as we showed earlier.",
         r"$p$, $q$ continuous at $c$ and $q(c) \neq 0$."),
        ("2:10-3:00", "The quotient part of the algebra of continuity now applies, so f is continuous at c. Since c was any point of the domain, every rational function is continuous.",
         r"$\lim_{x \to c} \frac{p(x)}{q(x)} = \frac{p(c)}{q(c)}$; every rational function is continuous."),
    ],
    [r"$f(x) = \frac{p(x)}{q(x)}$, $q(x) \neq 0$"],
    [("0:35", "Write the general form of a rational function and say where it is defined.",
      r"$f(x) = \frac{p(x)}{q(x)}$ with $p$, $q$ polynomials, defined where $q(x) \neq 0$."),
     ("2:10", "Which earlier result finishes the proof?", "The quotient part of the algebra of continuous functions.")],
    "A rational function is continuous at every point of its domain.", 3,
    [(r"At which real numbers is $\frac{x + 2}{x - 6}$ continuous?", r"All real numbers except $6$."),
     (r"At which real numbers is $\frac{x^2}{x^2 - 5x + 6}$ not defined?", r"$x = 2$ and $x = 3$")],
    "Writes a rational function as a quotient of polynomials and proves its continuity with the algebra of continuity.",
)

Q217 = solved(
    "C5-V252", "Example 17", "Continuity of the sine function", "114",
    "Prove that sine is continuous at every real number.",
    [
        ("0:00-0:35", "Discuss the continuity of the sine function. We may use that sine h tends to zero and cosine h tends to one as h tends to zero. Try it yourself first.",
         r"$f(x) = \sin x$; $\lim_{h \to 0} \sin h = 0$, $\lim_{h \to 0} \cos h = 1$."),
        ("0:35-1:20", "Sine is defined at every real number. Let c be any real number and put x equal to c plus h. As x tends to c, h tends to zero.",
         r"$\lim_{x \to c} \sin x = \lim_{h \to 0} \sin(c + h)$"),
        ("1:20-2:20", "Expand with the addition formula and split the limit into two limits.",
         r"$= \lim_{h \to 0} [\sin c \cos h] + \lim_{h \to 0} [\cos c \sin h]$"),
        ("2:20-3:30", "The first term tends to sine c and the second to zero. So the limit is sine c, the value of the function at c. Therefore sine is a continuous function.",
         r"$= \sin c + 0 = \sin c = f(c)$"),
    ],
    [r"$\sin(c + h) = \sin c \cos h + \cos c \sin h$", r"$\lim_{x \to c} \sin x = \sin c$"],
    [("0:35", r"With $x = c + h$, what does $h$ approach, and how will you expand $\sin(c + h)$?",
      r"$h \to 0$ and $\sin c \cos h + \cos c \sin h$."),
     ("2:20", r"What do the two terms tend to as $h \to 0$?", r"$\sin c$ and $0$.")],
    "Sine is continuous at every real number.", 3.5,
    [(r"Find $\lim_{x \to \frac{\pi}{4}} \sin x$.", r"$\frac{\sqrt{2}}{2}$"),
     (r"Find $\lim_{x \to \frac{3\pi}{2}} \sin x$.", r"$-1$")],
    "Proves that sine is continuous with the substitution x = c + h and the addition formula.",
)

Q218 = solved(
    "C5-V253", "Example 18", "Continuity of the tangent function", "115",
    "Prove that tangent is continuous wherever it is defined.",
    [
        ("0:00-0:35", "Prove that tan x is a continuous function. Think about how tangent is built from functions you already know.",
         r"$f(x) = \tan x$"),
        ("0:35-1:20", "Tangent is sine over cosine. It is defined only where cosine is not zero, that is, where x is not an odd multiple of pi by two.",
         r"$\tan x = \frac{\sin x}{\cos x}$, $x \neq (2n + 1)\frac{\pi}{2}$."),
        ("1:20-2:00", "We have already shown that sine is continuous, and a similar argument shows that cosine is continuous.",
         r"$\sin x$ continuous; $\cos x$ continuous."),
        ("2:00-3:00", "So tangent is a quotient of two continuous functions with a non zero denominator on its domain. It is continuous wherever it is defined.",
         r"$\tan x$ is continuous for all $x \neq (2n + 1)\frac{\pi}{2}$."),
    ],
    [r"$\tan x = \frac{\sin x}{\cos x}$, $x \neq (2n + 1)\frac{\pi}{2}$"],
    [("0:35", r"Write $\tan x$ as a quotient and say where it is defined.",
      r"$\frac{\sin x}{\cos x}$, for $x \neq (2n + 1)\frac{\pi}{2}$."),
     ("2:00", "Which result about quotients completes the proof?",
      "A quotient of continuous functions is continuous where the denominator is not zero.")],
    "Tangent is continuous at every point of its domain.", 3,
    [(r"Find $\lim_{x \to \frac{\pi}{3}} \tan x$.", r"$\sqrt{3}$"),
     (r"Is $\tan x$ defined at $x = \frac{7\pi}{2}$? Answer yes or no.", "No.")],
    "Writes tangent as sine over cosine, fixes its domain and concludes continuity.",
)

Q219 = solved(
    "C5-V254", "Example 19", "Continuity of a composite of sine and a square", "115",
    "Use the composite theorem to prove continuity.",
    [
        ("0:00-0:35", "Show that sine of x squared is a continuous function. Pause and decide how this function is put together.",
         r"$f(x) = \sin(x^2)$"),
        ("0:35-1:50", "The function is defined at every real number. It is a composite: first square x, then take the sine. Call the square h of x and the sine g.",
         r"$f = g \circ h$ with $g(x) = \sin x$ and $h(x) = x^2$."),
        ("1:50-2:30", "Now check the two functions. One is the sine function and the other is a polynomial.",
         r"$g$ and $h$ listed with a blank beside each."),
        ("2:30-3:00", "Both are continuous everywhere. By the theorem on composites, sine of x squared is continuous.",
         r"$f(x) = \sin(x^2)$ is continuous at every real number."),
    ],
    [r"$f = g \circ h$, $g(x) = \sin x$, $h(x) = x^2$"],
    [("0:35", r"Name an inner function and an outer function for $\sin(x^2)$.", r"Inner $h(x) = x^2$, outer $g(x) = \sin x$."),
     ("1:50", "What must be known about the two functions before the composite theorem can be used?",
      "Both are continuous: the sine function and a polynomial.")],
    "Split into inner and outer functions, check continuity of each, apply the composite theorem.", 3,
    [(r"Find $\lim_{x \to \sqrt{\pi}} \sin(x^2)$.", r"$0$"),
     (r"In $\sin(x^3 + 1)$, what is the inner function?", r"$x^3 + 1$")],
    "Shows that sine of x squared is continuous by writing it as a composite of sine and a square.",
)

Q220 = solved(
    "C5-V255", "Example 20", "Continuity of a nested modulus expression", "115",
    "Express a nested modulus as a composite and prove its continuity.",
    [
        ("0:00-0:40", "Show that the modulus of one minus x plus the modulus of x is a continuous function on all real numbers. Look for an inside and an outside.",
         r"$f(x) = \left|1 - x + |x|\right|$, $x \in \mathbb{R}$"),
        ("0:40-1:40", "Take g of x as one minus x plus modulus x, and h as the modulus. Then h of g of x gives back f.",
         r"$g(x) = 1 - x + |x|$, $h(x) = |x|$; $(h \circ g)(x) = h(g(x)) = \left|1 - x + |x|\right| = f(x)$."),
        ("1:40-2:20", "The modulus function h is continuous, as shown earlier. What about g?",
         r"$h$ continuous; $g(x) = (1 - x) + |x|$."),
        ("2:20-3:30", "g is the sum of a polynomial and the modulus function, so it is continuous. A composite of two continuous functions is continuous. Therefore f is continuous.",
         r"$f = h \circ g$ is continuous at every real number."),
    ],
    [r"$g(x) = 1 - x + |x|$, $h(x) = |x|$, $f = h \circ g$"],
    [("0:40", r"Find $g$ and $h$ with $f = h \circ g$.", r"$g(x) = 1 - x + |x|$ and $h(x) = |x|$."),
     ("2:20", r"Why is $g$ continuous?", "It is the sum of a polynomial and the modulus function.")],
    "Build the function as a composite and use the algebra of continuity for the inner part.", 3.5,
    [(r"Find the value of $\left|2 + x - |x|\right|$ at $x = -5$.", r"$8$"),
     (r"Is $\left|x^2 - |x|\right|$ continuous at $0$? Answer yes or no.", "Yes.")],
    "Writes a nested modulus as a composite and proves it continuous with the algebra of continuity.",
)

Q221 = solved(
    "C5-V256", "Exercise 5.1 Q19", "Discontinuity of x minus its greatest integer", "117",
    "Prove a jump at every integer from the one sided limits.",
    [
        ("0:00-0:35", "Show that g of x equals x minus the greatest integer of x is discontinuous at all integral points. Here the bracket means the greatest integer less than or equal to x. Try it first.",
         r"$g(x) = x - [x]$; $[x]$ is the greatest integer less than or equal to $x$."),
        ("0:35-1:15", "Fix any integer n. At n the greatest integer is n itself, so g of n is zero. Just to the left of n the greatest integer drops to n minus one.",
         r"$g(n) = n - n = 0$; for $n - 1 < x < n$: $[x] = n - 1$."),
        ("1:15-1:55", "Just to the right of n the greatest integer is n. Now you have both formulas. Work out the one sided limits.",
         r"Left: $g(x) = x - (n - 1)$. Right, $n < x < n + 1$: $g(x) = x - n$."),
        ("1:55-3:00", "From the left g tends to one. From the right it tends to zero. They are unequal, so the limit at n does not exist and g is discontinuous at n. Since n was any integer, this holds at every integral point.",
         r"$\lim_{x \to n^-} g(x) = 1$, $\lim_{x \to n^+} g(x) = 0$."),
    ],
    [r"$g(x) = x - [x]$"],
    [("0:35", r"For an integer $n$, what is $[x]$ when $x$ is just to the left of $n$?", r"$n - 1$"),
     ("1:55", r"Find the two one sided limits of $g$ at $n$.", r"$1$ from the left and $0$ from the right.")],
    "At every integer the left limit is 1 and the right limit is 0.", 3,
    [(r"Find $\lim_{x \to 3^+} (2x - [x])$.", r"$3$"),
     (r"Find the value of $x - [x]$ at $x = 4.75$.", r"$0.75$"),
     (r"Find $\lim_{x \to 2^-} (x + [x])$.", r"$3$")],
    "Proves that x minus its greatest integer jumps at every integer.",
)

Q222 = solved(
    "C5-V257", "Exercise 5.1 Q20", "Continuity of a combination at pi", "117",
    "Test continuity at a given point.",
    [
        ("0:00-0:30", "Is x squared minus sine x plus five continuous at x equal to pi? Try it before we go on.",
         r"$f(x) = x^2 - \sin x + 5$ at $x = \pi$."),
        ("0:30-1:00", "The value at pi is pi squared minus sine pi plus five, which is pi squared plus five.",
         r"$f(\pi) = \pi^2 + 5$"),
        ("1:00-1:30", "For the limit put x equal to pi plus h. Think about what sine of pi plus h becomes.",
         r"$\lim_{h \to 0} [(\pi + h)^2 - \sin(\pi + h) + 5]$"),
        ("1:30-2:30", "Sine of pi plus h is minus sine h, which tends to zero. So the limit is pi squared plus five. It equals the value, so f is continuous at pi.",
         r"$\lim_{h \to 0} [(\pi + h)^2 + \sin h + 5] = \pi^2 + 5 = f(\pi)$"),
    ],
    [r"$\sin(\pi + h) = -\sin h$"],
    [("0:30", r"What is $f(\pi)$?", r"$\pi^2 + 5$"),
     ("1:30", r"Simplify $\sin(\pi + h)$ and find the limit of the whole expression as $h \to 0$.",
      r"$-\sin h$; the limit is $\pi^2 + 5$.")],
    "The limit at pi equals the value pi squared plus five, so the function is continuous there.", 2.5,
    [(r"Find $\lim_{x \to \pi} (x^2 + \cos x)$.", r"$\pi^2 - 1$"),
     (r"Find $\lim_{x \to 0} (x^3 - \sin x + 2)$.", r"$2$")],
    "Compares the value and the limit at pi for a sum of a polynomial, a sine and a constant.",
)

Q223 = solved(
    "C5-V258", "Exercise 5.1 Q21", "Continuity of a sum, a difference and a product of sine and cosine", "117",
    "Apply the algebra of continuity to sine and cosine.",
    [
        ("0:00-0:35", "Discuss the continuity of sine x plus cos x, sine x minus cos x, and sine x times cos x. Decide your strategy first.",
         r"(a) $\sin x + \cos x$ (b) $\sin x - \cos x$ (c) $\sin x \cdot \cos x$"),
        ("0:35-1:20", "Both building blocks are known. Sine is continuous at every real number, and so is cosine.",
         r"$g(x) = \sin x$, $h(x) = \cos x$, continuous for every real $c$."),
        ("1:20-1:55", "Parts a and b are a sum and a difference, which the first two parts of the theorem cover. Which part covers c?",
         r"(a) $g + h$ (b) $g - h$ continuous."),
        ("1:55-3:00", "Part c is a product, covered by the third part. So all three functions are continuous at every real number. No point needs to be excluded.",
         r"(a), (b), (c) are continuous on $\mathbb{R}$."),
    ],
    [r"$g(x) = \sin x$, $h(x) = \cos x$", r"$g + h$, $g - h$, $g \cdot h$"],
    [("0:35", "Which two facts do all three parts rest on?", "Sine and cosine are continuous at every real number."),
     ("1:55", "Which part of the algebra of continuity handles the function in (c)?", "The product part.")],
    "Sums, differences and products of sine and cosine are continuous everywhere.", 3,
    [(r"Find $\lim_{x \to \pi} (\sin x - 3 \cos x)$.", r"$3$"),
     (r"Find $\lim_{x \to \frac{\pi}{4}} \sin x \cos x$.", r"$\frac{1}{2}$")],
    "Uses the continuity of sine and cosine and the algebra of continuity for three combinations.",
)

Q224 = solved(
    "C5-V259", "Exercise 5.1 Q22", "Continuity of cosine, cosecant, secant and cotangent", "117",
    "Determine the domain and continuity of four trigonometric functions.",
    [
        ("0:00-0:40", "Discuss the continuity of cosine, cosecant, secant and cotangent. Start with cosine and think about how the other three are built.",
         r"$\cos x$, $\operatorname{cosec} x$, $\sec x$, $\cot x$"),
        ("0:40-1:40", "For cosine put x equal to c plus h. The expansion gives cos c cos h minus sin c sin h, which tends to cos c. So cosine is continuous at every real number.",
         r"$\lim_{h \to 0} \cos(c + h) = \lim_{h \to 0} (\cos c \cos h - \sin c \sin h) = \cos c$"),
        ("1:40-2:30", "Cosecant is one over sine, secant is one over cosine and cotangent is cos over sine. Each is a quotient of continuous functions. We only need their domains.",
         r"$\operatorname{cosec} x = \frac{1}{\sin x}$, $\sec x = \frac{1}{\cos x}$, $\cot x = \frac{\cos x}{\sin x}$."),
        ("2:30-4:00", "Sine vanishes at integer multiples of pi, so cosecant and cotangent are continuous away from those points. Cosine vanishes at odd multiples of pi by two, so secant is continuous away from those. Here n is any integer.",
         r"$\operatorname{cosec}$, $\cot$: $x \neq n\pi$; $\sec$: $x \neq (2n + 1)\frac{\pi}{2}$; $n \in \mathbb{Z}$."),
    ],
    [r"$\cos(c + h) = \cos c \cos h - \sin c \sin h$", r"$x \neq n\pi$ and $x \neq (2n + 1)\frac{\pi}{2}$"],
    [("0:40", r"Expand $\cos(c + h)$. What does it tend to as $h \to 0$?", r"$\cos c \cos h - \sin c \sin h$, tending to $\cos c$."),
     ("2:30", "Which points must be removed for cosecant and cotangent, and which for secant?",
      r"$x = n\pi$ for cosecant and cotangent; $x = (2n + 1)\frac{\pi}{2}$ for secant.")],
    "Each of the four functions is continuous at every point where it is defined.", 4,
    [(r"At which point of $(0, \pi)$ is $\sec x$ not defined?", r"$x = \frac{\pi}{2}$"),
     (r"Find $\lim_{x \to \frac{\pi}{6}} \cot x$.", r"$\sqrt{3}$"),
     (r"Find $\lim_{x \to \frac{\pi}{2}} \operatorname{cosec} x$.", r"$1$")],
    "Proves cosine continuous and deduces the continuity of cosecant, secant and cotangent on their domains.",
)

Q225 = solved(
    "C5-V260", "Exercise 5.1 Q23", "Points of discontinuity of a function with a sine quotient", "117",
    "Find all points of discontinuity of a function in two pieces.",
    [
        ("0:00-0:35", "Find all points of discontinuity of f, which is sine x over x for negative x and x plus one from zero onwards. Try it.",
         r"$f(x) = \frac{\sin x}{x}$ if $x < 0$; $x + 1$ if $x \ge 0$."),
        ("0:35-1:20", "For c negative, f is a quotient of continuous functions with a non zero denominator. For c positive, f is a polynomial. So only zero is left.",
         r"$c < 0$: continuous. $c > 0$: continuous. Test $x = 0$."),
        ("1:20-1:55", "At zero the value comes from the second piece. For the left limit we need the first formula.",
         r"$f(0) = 1$; $\lim_{x \to 0^-} \frac{\sin x}{x}$ with a blank."),
        ("1:55-3:00", "The left limit is the standard one, equal to one. The right limit of x plus one is also one. Both equal f of zero, so f is continuous at zero. There is no point of discontinuity.",
         r"$\lim_{x \to 0^-} f(x) = 1 = \lim_{x \to 0^+} f(x) = f(0)$"),
    ],
    [r"$\lim_{x \to 0} \frac{\sin x}{x} = 1$"],
    [("0:35", "Which points can be settled without any limit calculation at a join, and which point cannot?",
      r"All $x \neq 0$ are settled; only $x = 0$ needs the one sided limits."),
     ("1:55", r"Find the left hand limit of $f$ at $0$.", r"$1$")],
    "Both one sided limits and the value at zero are 1, so there is no discontinuity.", 3,
    [(r"$g(x) = \frac{\sin 2x}{x}$ for $x < 0$ and $g(x) = x + 2$ for $x \ge 0$. Is $g$ continuous at $0$? Answer yes or no.", "Yes."),
     (r"$w(x) = \frac{\sin x}{x}$ for $x < 0$ and $w(x) = x + 4$ for $x \ge 0$. Name the point of discontinuity of $w$.", r"$x = 0$")],
    "Checks each side and then the join, using the standard sine limit.",
)

Q226 = solved(
    "C5-V261", "Exercise 5.1 Q24", "Continuity of x squared sine of one over x", "117",
    "Prove continuity at zero by a squeeze argument.",
    [
        ("0:00-0:40", "Determine whether the function equal to x squared sine of one over x away from zero, and zero at zero, is continuous. Try it before watching on.",
         r"$f(x) = x^2 \sin \frac{1}{x}$ if $x \neq 0$; $0$ if $x = 0$."),
        ("0:40-1:30", "At any c not zero, one over x is continuous, so its sine is continuous, and the product with x squared is continuous too. The only question is at zero.",
         r"$c \neq 0$: composite and product of continuous functions."),
        ("1:30-2:20", "Near zero the sine oscillates without a limit, but it never leaves the interval from minus one to one. Multiply that inequality by x squared, which is positive.",
         r"$-1 \le \sin \frac{1}{x} \le 1$, so $-x^2 \le x^2 \sin \frac{1}{x} \le x^2$."),
        ("2:20-3:30", "Both outer functions tend to zero. So the function in the middle is forced to zero. The limit equals f of zero, and f is a continuous function.",
         r"$\lim_{x \to 0} f(x) = 0 = f(0)$; $f$ is continuous on $\mathbb{R}$."),
    ],
    [r"$-x^2 \le x^2 \sin \frac{1}{x} \le x^2$"],
    [("0:40", r"Between which two numbers does $\sin \frac{1}{x}$ always lie?", r"$-1$ and $1$"),
     ("2:20", r"What do $-x^2$ and $x^2$ tend to as $x \to 0$, and what does that force on $f(x)$?",
      r"Both tend to $0$, so $f(x) \to 0$.")],
    "A bounded oscillation times a vanishing factor tends to zero, which matches the value.", 3.5,
    [(r"Find $\lim_{x \to 0} x^4 \cos \frac{3}{x}$.", r"$0$"),
     (r"What value at $0$ makes $x^2 \cos \frac{1}{x}$ continuous there?", r"$0$")],
    "Settles the points away from zero, then squeezes the function between two parabolas at zero.",
)

Q227 = solved(
    "C5-V262", "Exercise 5.1 Q25", "Continuity of a difference of sine and cosine with a separate value", "118",
    "Examine continuity where a separate value is given at zero.",
    [
        ("0:00-0:30", "Examine the continuity of the function equal to sine x minus cos x when x is not zero, and minus one at zero. Try it.",
         r"$f(x) = \sin x - \cos x$ if $x \neq 0$; $-1$ if $x = 0$."),
        ("0:30-1:00", "Away from zero f is a difference of continuous functions. So it is continuous at every c that is not zero.",
         r"$c \neq 0$: continuous."),
        ("1:00-1:40", "At zero we need the limit from the first formula, and then compare it with the given value.",
         r"$\lim_{x \to 0} (\sin x - \cos x)$ with a blank; $f(0) = -1$."),
        ("1:40-2:30", "The limit is zero minus one, which is minus one. It matches f of zero. So f is continuous at zero, and therefore at every real number.",
         r"$\lim_{x \to 0} f(x) = 0 - 1 = -1 = f(0)$"),
    ],
    [r"$\lim_{x \to 0} (\sin x - \cos x) = -1$"],
    [("0:30", "At which single point is a limit calculation needed?", r"At $x = 0$."),
     ("1:40", r"Find $\lim_{x \to 0} (\sin x - \cos x)$.", r"$-1$")],
    "The limit at zero equals the assigned value, so the function is continuous everywhere.", 2.5,
    [(r"$g(x) = \cos x + \sin x$ for $x \neq 0$ and $g(0) = 2$. Is $g$ continuous at $0$? Answer yes or no.", "No."),
     (r"$h(x) = 3 \cos x - \sin x$ for $x \neq 0$. What value $h(0)$ makes $h$ continuous at $0$?", r"$3$")],
    "Checks the general points and then compares limit and value at zero.",
)

Q228 = solved(
    "C5-V263", "Exercise 5.1 Q26", "A constant in a trigonometric quotient", "118",
    "Find the constant that makes a trigonometric quotient continuous.",
    [
        ("0:00-0:40", "Find k so that f is continuous at pi by two, where f is k cos x over pi minus two x away from that point and three at it. Try it first.",
         r"$f(x) = \frac{k \cos x}{\pi - 2x}$ if $x \neq \frac{\pi}{2}$; $3$ if $x = \frac{\pi}{2}$."),
        ("0:40-1:30", "Put x equal to pi by two plus h. Then h tends to zero. Cos of pi by two plus h is minus sine h, and the denominator becomes minus two h.",
         r"$x = \frac{\pi}{2} + h$; $\cos\left(\frac{\pi}{2} + h\right) = -\sin h$; $\pi - 2x = -2h$."),
        ("1:30-2:20", "The two minus signs cancel. We are left with k over two, times sine h over h. Now find the limit and set up continuity.",
         r"$\frac{-k \sin h}{-2h} = \frac{k}{2} \cdot \frac{\sin h}{h}$"),
        ("2:20-3:30", "The limit is k over two. Continuity needs it to equal the value three. So k is six.",
         r"$\frac{k}{2} = 3 \Rightarrow k = 6$"),
    ],
    [r"$\cos\left(\frac{\pi}{2} + h\right) = -\sin h$", r"$\frac{k}{2} = 3$"],
    [("0:40", r"Which substitution moves the point $\frac{\pi}{2}$ to $0$?", r"$x = \frac{\pi}{2} + h$"),
     ("2:20", r"What is the limit in terms of $k$, and what equation follows?", r"$\frac{k}{2}$, so $\frac{k}{2} = 3$.")],
    "Shift the point to zero, use the standard sine limit and equate with the value.", 3.5,
    [(r"Find $k$ so that the function equal to $\frac{k \sin x}{\pi - x}$ for $x \neq \pi$ and to $4$ at $x = \pi$ is continuous at $\pi$.", r"$k = 4$"),
     (r"Find $k$ so that the function equal to $\frac{k \sin 2x}{x}$ for $x \neq 0$ and to $10$ at $x = 0$ is continuous at $0$.", r"$k = 5$")],
    "Uses a shift and the standard sine limit to find the constant.",
)

Q229 = solved(
    "C5-V264", "Exercise 5.1 Q27", "A constant in a quadratic piece", "118",
    "Find a constant from continuity at a joining point.",
    [
        ("0:00-0:30", "Find k so that f is continuous at two, where f is k x squared up to two and three beyond two. Try it.",
         r"$f(x) = kx^2$ if $x \le 2$; $3$ if $x > 2$."),
        ("0:30-1:00", "The point two belongs to the first piece. So the value at two and the left limit both come from k x squared. The right limit comes from the constant.",
         r"$f(2) = \lim_{x \to 2^-} kx^2$; $\lim_{x \to 2^+} f(x)$."),
        ("1:00-1:30", "Write the two sides as expressions and set up the equation.",
         r"Left side and right side with blanks."),
        ("1:30-2:30", "The left side is four k and the right side is three. So four k equals three, and k is three quarters.",
         r"$4k = 3 \Rightarrow k = \frac{3}{4}$"),
    ],
    [r"$4k = 3$"],
    [("0:30", r"Which piece gives $f(2)$?", r"$kx^2$, since $x \le 2$ includes $2$."),
     ("1:30", r"Write the equation that $k$ must satisfy.", r"$4k = 3$")],
    "Equate the value from the left piece with the limit from the right.", 2.5,
    [(r"$f(x) = kx^2$ for $x \le 3$ and $18$ for $x > 3$. Find $k$ for continuity at $3$.", r"$k = 2$"),
     (r"$g(x) = kx^3$ for $x \le 2$ and $24$ for $x > 2$. Find $k$ for continuity at $2$.", r"$k = 3$")],
    "Matches the quadratic piece with the constant piece at two.",
)

Q230 = solved(
    "C5-V265", "Exercise 5.1 Q28", "A constant in a linear piece meeting cosine", "118",
    "Find a constant when a line must meet the cosine curve.",
    [
        ("0:00-0:30", "Find k so that f is continuous at pi, where f is k x plus one up to pi and cos x beyond pi. Try it.",
         r"$f(x) = kx + 1$ if $x \le \pi$; $\cos x$ if $x > \pi$."),
        ("0:30-1:10", "The left limit and the value come from the line. The right limit comes from cosine, which is continuous.",
         r"$\lim_{x \to \pi^-} f(x) = f(\pi) = k\pi + 1$; $\lim_{x \to \pi^+} f(x) = \cos \pi$."),
        ("1:10-1:40", "Cos pi is minus one. Now equate the two sides and solve for k.",
         r"$k\pi + 1 = -1$"),
        ("1:40-2:30", "Subtract one from both sides to get k pi equal to minus two. So k is minus two over pi.",
         r"$k = -\frac{2}{\pi}$"),
    ],
    [r"$k\pi + 1 = \cos \pi = -1$"],
    [("0:30", r"Write the left hand and right hand limits of $f$ at $\pi$.", r"$k\pi + 1$ and $\cos \pi = -1$."),
     ("1:40", r"Solve $k\pi + 1 = -1$.", r"$k = -\frac{2}{\pi}$")],
    "The line must reach the height of the cosine curve at pi.", 2.5,
    [(r"$f(x) = kx + 3$ for $x \le \pi$ and $\cos x$ for $x > \pi$. Find $k$ for continuity at $\pi$.", r"$k = -\frac{4}{\pi}$"),
     (r"$g(x) = kx + 1$ for $x \le \frac{\pi}{2}$ and $\sin x$ for $x > \frac{\pi}{2}$. Find $k$ for continuity at $\frac{\pi}{2}$.", r"$k = 0$")],
    "Equates a linear piece with cosine at pi and solves exactly.",
)

Q231 = solved(
    "C5-V266", "Exercise 5.1 Q29", "A constant in one of two linear pieces", "118",
    "Find a constant that joins two linear pieces.",
    [
        ("0:00-0:30", "Find k so that f is continuous at five, where f is k x plus one up to five and three x minus five beyond five. Try it.",
         r"$f(x) = kx + 1$ if $x \le 5$; $3x - 5$ if $x > 5$."),
        ("0:30-1:00", "The right piece has no unknown. Find where it starts as x comes down to five.",
         r"$\lim_{x \to 5^+} (3x - 5)$ with a blank."),
        ("1:00-1:30", "It starts at height ten. The left piece gives five k plus one at five. Write the condition and solve.",
         r"$\lim_{x \to 5^+} f(x) = 10$; $f(5) = 5k + 1$."),
        ("1:30-2:30", "Five k plus one equals ten, so five k is nine and k is nine fifths.",
         r"$5k + 1 = 10 \Rightarrow k = \frac{9}{5}$"),
    ],
    [r"$5k + 1 = 10$"],
    [("0:30", r"Find the right hand limit of $f$ at $5$.", r"$10$"),
     ("1:30", r"Solve the condition for $k$.", r"$k = \frac{9}{5}$")],
    "Two linear pieces join when their heights agree at the point.", 2.5,
    [(r"$f(x) = kx + 2$ for $x \le 4$ and $5x - 6$ for $x > 4$. Find $k$ for continuity at $4$.", r"$k = 3$"),
     (r"$g(x) = kx - 1$ for $x \le 2$ and $x + 5$ for $x > 2$. Find $k$ for continuity at $2$.", r"$k = 4$")],
    "Matches the heights of two linear pieces at five.",
)

Q232 = solved(
    "C5-V267", "Exercise 5.1 Q30", "Two constants from two joining points", "118",
    "Find two constants that make a three piece function continuous.",
    [
        ("0:00-0:40", "Find a and b so that f is continuous, where f is five up to two, a x plus b between two and ten, and twenty one from ten onwards. Try it.",
         r"$f(x) = 5$ if $x \le 2$; $ax + b$ if $2 < x < 10$; $21$ if $x \ge 10$."),
        ("0:40-1:30", "Inside each interval the formula is a constant or a polynomial. So continuity is automatic there. At two, the left limit and the value are five, and the right limit is two a plus b.",
         r"At $x = 2$: $2a + b = 5$."),
        ("1:30-2:15", "At ten the left limit comes from the middle piece and the value from the last piece. That gives a second equation. Now solve the pair.",
         r"At $x = 10$: $10a + b = 21$."),
        ("2:15-3:30", "Subtracting gives eight a equal to sixteen, so a is two. Then b is five minus four, which is one.",
         r"$a = 2$, $b = 1$"),
    ],
    [r"$2a + b = 5$, $10a + b = 21$"],
    [("0:40", "Which points need to be checked, and why only those?",
      r"$x = 2$ and $x = 10$, because the formula changes only there."),
     ("2:15", r"Solve $2a + b = 5$ and $10a + b = 21$.", r"$a = 2$, $b = 1$")],
    "Two joins give two linear equations with solution a equal to 2 and b equal to 1.", 3.5,
    [(r"$f(x) = 3$ for $x \le 1$, $ax + b$ for $1 < x < 6$ and $18$ for $x \ge 6$. Find $a$ and $b$ for continuity.", r"$a = 3$, $b = 0$"),
     (r"$g(x) = 4$ for $x \le 0$, $ax + b$ for $0 < x < 5$ and $-6$ for $x \ge 5$. Find $a$ and $b$ for continuity.", r"$a = -2$, $b = 4$")],
    "Writes the condition at each join and solves the two equations.",
)

Q233 = solved(
    "C5-V268", "Exercise 5.1 Q31", "Continuity of cosine of x squared", "118",
    "Prove continuity of a composite with cosine.",
    [
        ("0:00-0:30", "Show that cos of x squared is a continuous function. Try it.", r"$f(x) = \cos(x^2)$"),
        ("0:30-1:30", "Write f as a composite. The inner function squares x and the outer function takes the cosine.",
         r"$f = g \circ h$, $g(x) = \cos x$, $h(x) = x^2$."),
        ("1:30-1:50", "State what you need before using the theorem on composites.", r"Conditions left blank beside $g$ and $h$."),
        ("1:50-2:30", "h is a polynomial and cosine is continuous everywhere. By the composite theorem, cos of x squared is continuous at every real number.",
         r"$f(x) = \cos(x^2)$ is continuous."),
    ],
    [r"$f = g \circ h$"],
    [("0:30", "Name the inner and outer functions.", r"Inner $x^2$, outer cosine."),
     ("1:50", "Which theorem will you use, and what must be true of the two functions?",
      "The composite theorem; both functions must be continuous.")],
    "Cosine of a polynomial is continuous by the composite theorem.", 2.5,
    [(r"Find $\lim_{x \to 0} \cos(x^2 + \pi)$.", r"$-1$"),
     (r"Is $\cos(x^3 - 2x)$ continuous at every real number? Answer yes or no.", "Yes.")],
    "Writes cos of x squared as a composite and applies the theorem.",
)

Q234 = solved(
    "C5-V269", "Exercise 5.1 Q32", "Continuity of the modulus of cosine", "118",
    "Prove continuity of a modulus of a continuous function.",
    [
        ("0:00-0:35", "Show that the modulus of cos x is a continuous function. Decide which operation comes last.",
         r"$f(x) = |\cos x|$"),
        ("0:35-1:20", "Cosine is computed first and the modulus last. So take h as cosine and g as the modulus.",
         r"$h(x) = \cos x$, $g(t) = |t|$, $f = g \circ h$."),
        ("1:20-1:55", "Now justify the continuity of each of the two functions and name the theorem.",
         r"$g$ and $h$ with blank reasons."),
        ("1:55-3:00", "Cosine is continuous and the modulus function is continuous. By the composite theorem f is continuous everywhere, even though its graph has corners.",
         r"$|\cos x|$ is continuous on $\mathbb{R}$; a sketch with corners but no gaps."),
    ],
    [r"$f = g \circ h$, $g(t) = |t|$, $h(x) = \cos x$"],
    [("0:35", r"Which operation is done last in $|\cos x|$?", "Taking the modulus."),
     ("1:55", "Why are the two functions continuous, and which theorem combines them?",
      "Cosine and the modulus function are continuous; the composite theorem.")],
    "A corner is not a break: the modulus of cosine is continuous.", 3,
    [(r"Find $\lim_{x \to \pi} |\sin x - 1|$.", r"$1$"),
     (r"Is $|x^2 - 7x|$ continuous at $x = 7$? Answer yes or no.", "Yes.")],
    "Writes the modulus of cosine as a composite and proves it continuous.",
)

Q235 = solved(
    "C5-V270", "Exercise 5.1 Q33", "Continuity of sine of the modulus", "118",
    "Examine the continuity of sine of a modulus.",
    [
        ("0:00-0:30", "Examine that sine of modulus x is a continuous function. Try it.", r"$f(x) = \sin |x|$"),
        ("0:30-1:20", "This time the modulus is inside. Put h as the modulus and g as sine.",
         r"$h(x) = |x|$, $g(t) = \sin t$, $f = g \circ h$."),
        ("1:20-1:45", "Say why each is continuous and which theorem applies.", r"$h$ and $g$ with blank reasons."),
        ("1:45-2:30", "The modulus is continuous and sine is continuous. So their composite sine of modulus x is continuous at every real number.",
         r"$\sin |x|$ is continuous on $\mathbb{R}$."),
    ],
    [r"$f = g \circ h$, $g(t) = \sin t$, $h(x) = |x|$"],
    [("0:30", r"Which is the inner function in $\sin |x|$?", "The modulus."),
     ("1:45", "Why is the composite continuous?",
      "Both the modulus and sine are continuous, so the composite theorem applies.")],
    "Sine of a modulus is continuous by the composite theorem.", 2.5,
    [(r"Find the value of $\sin |x|$ at $x = -\frac{\pi}{6}$.", r"$\frac{1}{2}$"),
     (r"Find $\lim_{x \to 0} \cos |x|$.", r"$1$")],
    "Writes sine of the modulus as a composite and concludes continuity.",
)

Q236 = solved(
    "C5-V271", "Exercise 5.1 Q34", "Discontinuities of a difference of two modulus functions", "118",
    "Decide whether a difference of modulus functions has points of discontinuity.",
    [
        ("0:00-0:35", "Find all the points of discontinuity of modulus x minus modulus x plus one. Think before you draw anything.",
         r"$f(x) = |x| - |x + 1|$"),
        ("0:35-1:25", "The modulus function is continuous. The second term is a composite: first add one, then take the modulus.",
         r"$g(x) = |x|$, $u(x) = x + 1$, $|x + 1| = g(u(x))$."),
        ("1:25-2:20", "So both terms are continuous. As a check, write the function in pieces. It changes formula at minus one and at zero.",
         r"$f(x) = 1$ for $x < -1$; $-2x - 1$ for $-1 \le x < 0$; $-1$ for $x \ge 0$."),
        ("2:20-3:30", "At minus one both sides give one. At zero both sides give minus one. A difference of continuous functions is continuous, so there is no point of discontinuity.",
         r"$f(-1) = 1$, $f(0) = -1$; no point of discontinuity."),
    ],
    [r"$|x + 1| = g(x + 1)$ with $g(x) = |x|$"],
    [("0:35", r"Write $|x + 1|$ as a composite of two functions you know.", r"$g(u(x))$ with $g(x) = |x|$ and $u(x) = x + 1$."),
     ("2:20", r"At $x = -1$ and $x = 0$, is there any break?", "No. The one sided limits equal the values.")],
    "A difference of continuous functions has no point of discontinuity.", 3.5,
    [(r"How many points of discontinuity does $|x - 2| - |x|$ have?", r"$0$"),
     (r"Find the value of $|x - 2| + |x|$ at $x = 1$.", r"$2$")],
    "Proves continuity by composition and difference, then confirms it with the three linear pieces.",
)

# ------------------------------------------------------------------ questions
QUESTIONS = [

    q(qid="eg16", kind="example", page=114, level="medium", video=Q216,
      question="Prove that every rational function is continuous.",
      steps=[r"Every rational function $f$ is given by $f(x) = \frac{p(x)}{q(x)}$, $q(x) \neq 0$, where $p$ and $q$ are polynomial functions.",
             r"The domain of $f$ is all real numbers except the points at which $q$ is zero.",
             "Since polynomial functions are continuous (Example 14), we may apply the algebra of continuous functions to $p$ and $q$.",
             r"Hence, by part (4) of that theorem, $f$ is continuous at every point of its domain."],
      answer=r"Every rational function $\frac{p(x)}{q(x)}$ is continuous at every point of its domain, that is, wherever $q(x) \neq 0$.",
      verify=["limit((x**2 + 1)/(x - 3), x, 5) == ((x**2 + 1)/(x - 3)).subs(x, 5)"]),

    q(qid="eg17", kind="example", page=114, level="medium", video=Q217,
      question="Discuss the continuity of sine function.",
      steps=[r"We use the facts $\lim_{h \to 0} \sin h = 0$ and $\lim_{h \to 0} \cos h = 1$. They are not proved here but are clear from the graphs near $0$.",
             r"$f(x) = \sin x$ is defined for every real number. Let $c$ be a real number and put $x = c + h$. If $x \to c$ then $h \to 0$.",
             r"$\lim_{x \to c} f(x) = \lim_{x \to c} \sin x = \lim_{h \to 0} \sin(c + h) = \lim_{h \to 0} [\sin c \cos h + \cos c \sin h]$",
             r"$= \lim_{h \to 0} [\sin c \cos h] + \lim_{h \to 0} [\cos c \sin h] = \sin c + 0 = \sin c = f(c)$"],
      answer=r"$\lim_{x \to c} \sin x = \sin c$ for every real $c$, so the sine function is continuous.",
      verify=["eq(limit(sin(c + h), h, 0), sin(c))"]),

    q(qid="eg18", kind="example", page=115, level="easy", video=Q218,
      question=r"Prove that the function defined by $f(x) = \tan x$ is a continuous function.",
      steps=[r"$f(x) = \tan x = \frac{\sin x}{\cos x}$.",
             r"This is defined for all real numbers such that $\cos x \neq 0$, that is, $x \neq (2n + 1)\frac{\pi}{2}$.",
             "Both the sine and the cosine functions are continuous.",
             r"So $\tan x$, a quotient of two continuous functions, is continuous wherever it is defined."],
      answer=r"$\tan x$ is continuous at every point of its domain, that is, for all $x \neq (2n + 1)\frac{\pi}{2}$, $n \in \mathbb{Z}$.",
      verify=["limit(tan(x), x, pi/4) == 1", "cos(5*pi/2) == 0"]),

    q(qid="eg19", kind="example", page=115, level="easy", video=Q219,
      question=r"Show that the function defined by $f(x) = \sin(x^2)$ is a continuous function.",
      steps=["The function is defined for every real number.",
             r"Think of $f$ as the composition $g \circ h$ of the two functions $g$ and $h$, where $g(x) = \sin x$ and $h(x) = x^2$.",
             r"Both $g$ and $h$ are continuous functions.",
             r"Hence, by the theorem on composite functions, $f$ is a continuous function."],
      answer=r"$f(x) = \sin(x^2)$ is a continuous function, being the composite of the continuous functions $\sin x$ and $x^2$.",
      verify=["limit(sin(x**2), x, 2) == sin(4)"]),

    q(qid="eg20", kind="example", page=115, level="medium", video=Q220,
      question=r"Show that the function $f$ defined by" "\n"
               r"$f(x) = \left|1 - x + |x|\right|$," "\n"
               r"where $x$ is any real number, is a continuous function.",
      steps=[r"Define $g$ by $g(x) = 1 - x + |x|$ and $h$ by $h(x) = |x|$ for all real $x$.",
             r"Then $(h \circ g)(x) = h(g(x)) = h(1 - x + |x|) = \left|1 - x + |x|\right| = f(x)$.",
             r"The modulus function $h$ is continuous, as seen in Example 7.",
             r"$g$ is a sum of a polynomial function and the modulus function, so it is continuous.",
             r"Hence $f$, a composite of two continuous functions, is continuous."],
      answer=r"$f(x) = \left|1 - x + |x|\right|$ is continuous at every real number.",
      verify=["limit(Abs(1 - x + Abs(x)), x, 0) == 1", "limit(Abs(1 - x + Abs(x)), x, -2, '-') == 5",
              "limit(Abs(1 - x + Abs(x)), x, -2, '+') == 5"]),

    q(qid="ex5.1.q19", kind="exercise", page=117, level="medium", assign="b", video=Q221, s_diagram=D_Q19,
      question=r"Show that the function defined by $g(x) = x - [x]$ is discontinuous at all integral points. Here $[x]$ denotes the greatest integer less than or equal to $x$.",
      hints=[r"Fix an integer $n$. What is $g(n)$?",
             r"For $x$ just below $n$ and just above $n$, what is $[x]$ in each case?",
             r"Compare the two one sided limits of $g$ at $n$."],
      steps=[r"Let $n$ be any integer. Then $g(n) = n - [n] = n - n = 0$.",
             r"For $n - 1 < x < n$, $[x] = n - 1$, so $\lim_{x \to n^-} g(x) = \lim_{x \to n^-} (x - n + 1) = 1$.",
             r"For $n < x < n + 1$, $[x] = n$, so $\lim_{x \to n^+} g(x) = \lim_{x \to n^+} (x - n) = 0$.",
             r"The left hand and right hand limits are not equal, so $\lim_{x \to n} g(x)$ does not exist and $g$ is discontinuous at $n$."],
      answer=r"At every integer $n$ the left hand limit of $g$ is $1$ and the right hand limit is $0$, so $g$ is discontinuous at all integral points.",
      errors=[(r"The left hand limit at $n$ is $n - 1$", r"That is the limit of $[x]$ alone. Here $g(x) = x - [x]$ tends to $n - (n - 1) = 1$."),
              (r"Both one sided limits are $0$ because $g(n) = 0$", r"The value at $n$ does not decide the limits. Just below $n$ the greatest integer is $n - 1$.")],
      verify=["limit(x - floor(x), x, 3, '-') == 1", "limit(x - floor(x), x, 3, '+') == 0",
              "limit(x - floor(x), x, -2, '-') == 1", "limit(x - floor(x), x, -2, '+') == 0"]),

    q(qid="ex5.1.q20", kind="exercise", page=117, level="easy", assign="c", video=Q222,
      question=r"Is the function defined by $f(x) = x^2 - \sin x + 5$ continuous at $x = \pi$?",
      steps=[r"$f(\pi) = \pi^2 - \sin \pi + 5 = \pi^2 + 5$.",
             r"Put $x = \pi + h$. Then $\sin(\pi + h) = -\sin h$.",
             r"$\lim_{x \to \pi} f(x) = \lim_{h \to 0} [(\pi + h)^2 + \sin h + 5] = \pi^2 + 5$.",
             r"The limit equals the value $f(\pi)$."],
      answer=r"Yes. $\lim_{x \to \pi} f(x) = f(\pi) = \pi^2 + 5$, so $f$ is continuous at $x = \pi$.",
      verify=["eq(limit(x**2 - sin(x) + 5, x, pi), pi**2 + 5)", "eq((x**2 - sin(x) + 5).subs(x, pi), pi**2 + 5)"]),

    q(qid="ex5.1.q21", kind="exercise", page=117, level="easy", assign="b", video=Q223,
      question="Discuss the continuity of the following functions:\n"
               r"(a) $f(x) = \sin x + \cos x$" "\n"
               r"(b) $f(x) = \sin x - \cos x$" "\n"
               r"(c) $f(x) = \sin x \cdot \cos x$",
      hints=["Which functions in these three expressions are already known to be continuous everywhere?",
             "Which part of the algebra of continuity matches each operation?",
             "Is there any point where one of the conditions of the theorem fails?"],
      steps=[r"$g(x) = \sin x$ and $h(x) = \cos x$ are continuous at every real number.",
             r"(a) $f = g + h$ is a sum of continuous functions, so it is continuous at every real number.",
             r"(b) $f = g - h$ is a difference of continuous functions, so it is continuous at every real number.",
             r"(c) $f = g \cdot h$ is a product of continuous functions, so it is continuous at every real number."],
      answer="(a), (b) and (c): each function is continuous at every real number.",
      errors=[(r"(c) is continuous only where $\cos x \neq 0$", "That condition belongs to quotients. A product needs no restriction."),
              (r"They are continuous only at $x = 0$", "No point is special: sine and cosine are continuous at every real number, so each combination is too.")],
      verify=["eq(limit(sin(x) + cos(x), x, c), sin(c) + cos(c))", "eq(limit(sin(x) - cos(x), x, c), sin(c) - cos(c))",
              "eq(limit(sin(x)*cos(x), x, c), sin(c)*cos(c))"]),

    q(qid="ex5.1.q22", kind="exercise", page=117, level="medium", assign="b", video=Q224,
      question="Discuss the continuity of the cosine, cosecant, secant and cotangent functions.",
      hints=[r"Start with cosine and use $x = c + h$.",
             "Write the other three as quotients that have sine or cosine in the denominator.",
             "Remove the zeros of each denominator from the domain before drawing a conclusion."],
      steps=[r"Cosine is defined for all real $x$. With $x = c + h$: $\lim_{h \to 0} \cos(c + h) = \lim_{h \to 0} (\cos c \cos h - \sin c \sin h) = \cos c$. So cosine is continuous at every real number.",
             r"$\operatorname{cosec} x = \frac{1}{\sin x}$ is defined for $x \neq n\pi$, $n \in \mathbb{Z}$. It is a quotient of continuous functions with a non zero denominator there, so it is continuous on its domain.",
             r"$\sec x = \frac{1}{\cos x}$ is defined for $x \neq (2n + 1)\frac{\pi}{2}$, $n \in \mathbb{Z}$, and is continuous on its domain for the same reason.",
             r"$\cot x = \frac{\cos x}{\sin x}$ is defined for $x \neq n\pi$, $n \in \mathbb{Z}$, and is continuous on its domain for the same reason."],
      answer=r"Cosine is continuous for all real $x$; cosecant and cotangent are continuous for all $x \neq n\pi$; secant is continuous for all $x \neq (2n + 1)\frac{\pi}{2}$, where $n \in \mathbb{Z}$.",
      errors=[(r"$\operatorname{cosec} x$ is discontinuous at $x = n\pi$, so it is not a continuous function", "It is not defined at those points. On its domain it is continuous everywhere."),
              (r"$\sec x$ is not defined at $x = n\pi$", r"$\sec x = \frac{1}{\cos x}$, so the excluded points are the zeros of cosine, the odd multiples of $\frac{\pi}{2}$.")],
      verify=["eq(limit(cos(c + h), h, 0), cos(c))", "limit(csc(x), x, pi/6) == 2", "limit(sec(x), x, pi/3) == 2",
              "limit(cot(x), x, pi/4) == 1", "sin(3*pi) == 0", "cos(5*pi/2) == 0"]),

    q(qid="ex5.1.q23", kind="exercise", page=117, level="medium", assign="b", video=Q225,
      question=r"Find all points of discontinuity of $f$, where" "\n"
               r"$f(x) = \begin{cases} \frac{\sin x}{x}, & \text{if } x < 0 \\ x + 1, & \text{if } x \ge 0 \end{cases}$",
      hints=["Which points can be settled by looking at the formula on one whole side?",
             "At the point where the formula changes, find each one sided limit separately.",
             r"Compare both limits with $f(0)$, taking $f(0)$ from the piece that includes $0$."],
      steps=[r"For $c < 0$, $f(x) = \frac{\sin x}{x}$ is a quotient of continuous functions with a non zero denominator near $c$, so $f$ is continuous at $c$.",
             r"For $c > 0$, $f(x) = x + 1$ is a polynomial, so $f$ is continuous at $c$.",
             r"At $0$: $\lim_{x \to 0^-} f(x) = \lim_{x \to 0^-} \frac{\sin x}{x} = 1$.",
             r"$\lim_{x \to 0^+} f(x) = \lim_{x \to 0^+} (x + 1) = 1$ and $f(0) = 1$.",
             r"The limit equals the value, so $f$ is continuous at $0$."],
      answer=r"$f$ has no point of discontinuity; it is continuous at every real number.",
      errors=[(r"$f$ is discontinuous at $0$ because $\frac{\sin x}{x}$ is not defined there", r"The formula $\frac{\sin x}{x}$ is used only for $x < 0$. The value at $0$ comes from $x + 1$."),
              (r"The left hand limit at $0$ is $0$", r"$\sin x$ and $x$ both tend to $0$, and their ratio tends to $1$.")],
      verify=["limit(sin(x)/x, x, 0, '-') == 1", "limit(x + 1, x, 0, '+') == 1", "(x + 1).subs(x, 0) == 1"]),

    q(qid="ex5.1.q24", kind="exercise", page=117, level="hard", assign="a", video=Q226, s_diagram=D_Q24,
      question=r"Determine if $f$ defined by" "\n"
               r"$f(x) = \begin{cases} x^2 \sin \frac{1}{x}, & \text{if } x \neq 0 \\ 0, & \text{if } x = 0 \end{cases}$" "\n"
               "is a continuous function?",
      steps=[r"For $c \neq 0$: $\frac{1}{x}$ is continuous at $c$, so $\sin \frac{1}{x}$ is continuous at $c$ (composite), and so is its product with $x^2$.",
             r"At $0$: for $x \neq 0$, $-1 \le \sin \frac{1}{x} \le 1$. Multiplying by $x^2 > 0$ gives $-x^2 \le x^2 \sin \frac{1}{x} \le x^2$.",
             r"As $x \to 0$ both $-x^2$ and $x^2$ tend to $0$, so $\lim_{x \to 0} x^2 \sin \frac{1}{x} = 0$.",
             r"$\lim_{x \to 0} f(x) = 0 = f(0)$."],
      answer=r"Yes. $f$ is continuous at every real number, including $x = 0$.",
      verify=["limit(x**2*sin(1/x), x, 0) == 0", "eq(limit(x**2*sin(1/x), x, 2), 4*sin(R(1, 2)))"]),

    q(qid="ex5.1.q25", kind="exercise", page=118, level="easy", assign="c", video=Q227,
      question=r"Examine the continuity of $f$, where $f$ is defined by" "\n"
               r"$f(x) = \begin{cases} \sin x - \cos x, & \text{if } x \neq 0 \\ -1, & \text{if } x = 0 \end{cases}$",
      steps=[r"For $c \neq 0$, $f$ is the difference of the continuous functions sine and cosine, so it is continuous at $c$.",
             r"At $0$: $\lim_{x \to 0} f(x) = \lim_{x \to 0} (\sin x - \cos x) = 0 - 1 = -1$.",
             r"$f(0) = -1$, so the limit equals the value."],
      answer=r"$f$ is continuous at every real number.",
      verify=["limit(sin(x) - cos(x), x, 0) == -1"]),

    q(qid="ex5.1.q26", kind="exercise", page=118, level="hard", assign="a", video=Q228,
      question=K_INSTR + "\n"
               r"$f(x) = \begin{cases} \frac{k \cos x}{\pi - 2x}, & \text{if } x \neq \frac{\pi}{2} \\ 3, & \text{if } x = \frac{\pi}{2} \end{cases}$ at $x = \frac{\pi}{2}$",
      steps=[r"Put $x = \frac{\pi}{2} + h$. Then $x \to \frac{\pi}{2}$ means $h \to 0$.",
             r"$\cos\left(\frac{\pi}{2} + h\right) = -\sin h$ and $\pi - 2x = -2h$.",
             r"$\lim_{x \to \frac{\pi}{2}} f(x) = \lim_{h \to 0} \frac{-k \sin h}{-2h} = \frac{k}{2} \lim_{h \to 0} \frac{\sin h}{h} = \frac{k}{2}$.",
             r"For continuity this must equal $f\left(\frac{\pi}{2}\right) = 3$, so $\frac{k}{2} = 3$."],
      answer=r"$k = 6$",
      verify=["limit(6*cos(x)/(pi - 2*x), x, pi/2) == 3"]),

    q(qid="ex5.1.q27", kind="exercise", page=118, level="easy", assign="c", video=Q229,
      question=K_INSTR + "\n"
               r"$f(x) = \begin{cases} kx^2, & \text{if } x \le 2 \\ 3, & \text{if } x > 2 \end{cases}$ at $x = 2$",
      steps=[r"$f(2) = \lim_{x \to 2^-} kx^2 = 4k$.",
             r"$\lim_{x \to 2^+} f(x) = 3$.",
             r"For continuity at $2$: $4k = 3$."],
      answer=r"$k = \frac{3}{4}$",
      verify=["limit(R(3, 4)*x**2, x, 2, '-') == 3"]),

    q(qid="ex5.1.q28", kind="exercise", page=118, level="medium", assign="b", video=Q230,
      question=K_INSTR + "\n"
               r"$f(x) = \begin{cases} kx + 1, & \text{if } x \le \pi \\ \cos x, & \text{if } x > \pi \end{cases}$ at $x = \pi$",
      hints=[r"Which piece gives $f(\pi)$ and the left hand limit?",
             "Which property of cosine gives the right hand limit directly?",
             r"Equate the two sides and keep $\pi$ exact."],
      steps=[r"$f(\pi) = \lim_{x \to \pi^-} (kx + 1) = k\pi + 1$.",
             r"$\lim_{x \to \pi^+} f(x) = \lim_{x \to \pi^+} \cos x = \cos \pi = -1$.",
             r"For continuity at $\pi$: $k\pi + 1 = -1$, so $k\pi = -2$."],
      answer=r"$k = -\frac{2}{\pi}$",
      errors=[(r"$k = 0$, from $\cos \pi = 1$", r"$\cos \pi = -1$, so the equation is $k\pi + 1 = -1$."),
              (r"$k = -2\pi$", r"From $k\pi = -2$ divide by $\pi$: $k = -\frac{2}{\pi}$.")],
      verify=["eq(limit((-2/pi)*x + 1, x, pi, '-'), cos(pi))"]),

    q(qid="ex5.1.q29", kind="exercise", page=118, level="easy", assign="c", video=Q231,
      question=K_INSTR + "\n"
               r"$f(x) = \begin{cases} kx + 1, & \text{if } x \le 5 \\ 3x - 5, & \text{if } x > 5 \end{cases}$ at $x = 5$",
      steps=[r"$f(5) = \lim_{x \to 5^-} (kx + 1) = 5k + 1$.",
             r"$\lim_{x \to 5^+} (3x - 5) = 10$.",
             r"For continuity at $5$: $5k + 1 = 10$."],
      answer=r"$k = \frac{9}{5}$",
      verify=["limit(R(9, 5)*x + 1, x, 5, '-') == limit(3*x - 5, x, 5, '+')"]),

    q(qid="ex5.1.q30", kind="exercise", page=118, level="medium", assign="a", video=Q232, s_diagram=D_Q30,
      question=r"Find the values of $a$ and $b$ such that the function defined by" "\n"
               r"$f(x) = \begin{cases} 5, & \text{if } x \le 2 \\ ax + b, & \text{if } 2 < x < 10 \\ 21, & \text{if } x \ge 10 \end{cases}$" "\n"
               "is a continuous function.",
      steps=["In each of the three open intervals the function is a constant or a polynomial, so it is continuous there. Only the two joining points need to be checked.",
             r"At $x = 2$: $\lim_{x \to 2^-} f(x) = f(2) = 5$ and $\lim_{x \to 2^+} f(x) = 2a + b$. So $2a + b = 5$.",
             r"At $x = 10$: $\lim_{x \to 10^-} f(x) = 10a + b$ and $\lim_{x \to 10^+} f(x) = f(10) = 21$. So $10a + b = 21$.",
             r"Subtracting, $8a = 16$, so $a = 2$ and then $b = 5 - 4 = 1$."],
      answer=r"$a = 2$, $b = 1$",
      verify=["solve([2*a + b - 5, 10*a + b - 21], [a, b]) == {a: 2, b: 1}"]),

    q(qid="ex5.1.q31", kind="exercise", page=118, level="easy", assign="c", video=Q233,
      question=r"Show that the function defined by $f(x) = \cos(x^2)$ is a continuous function.",
      steps=[r"$f$ is defined for every real number and $f = g \circ h$, where $g(x) = \cos x$ and $h(x) = x^2$.",
             r"$h$ is a polynomial, so it is continuous; $g$ is the cosine function, which is continuous.",
             "By the theorem on composite functions, the composite of two continuous functions is continuous."],
      answer=r"$f(x) = \cos(x^2)$ is a continuous function.",
      verify=["limit(cos(x**2), x, 3) == cos(9)"]),

    q(qid="ex5.1.q32", kind="exercise", page=118, level="medium", assign="b", video=Q234,
      question=r"Show that the function defined by $f(x) = |\cos x|$ is a continuous function.",
      hints=[r"In $|\cos x|$, which operation is carried out first and which last?",
             "Name an inner and an outer function and check the continuity of each.",
             "Which theorem passes continuity through the two steps?"],
      steps=[r"$f = g \circ h$, where $h(x) = \cos x$ and $g(t) = |t|$. It is defined for every real number.",
             "The cosine function is continuous, and the modulus function is continuous.",
             "By the theorem on composite functions, their composite is continuous at every real number."],
      answer=r"$f(x) = |\cos x|$ is a continuous function.",
      errors=[(r"$f$ is discontinuous where $\cos x = 0$ because the graph has corners there", "A corner is not a break. At those points the limit equals the value, which is zero."),
              (r"Taking $f(x) = \cos |x|$", "The order is reversed. Cosine is computed first and the modulus is applied last.")],
      verify=["limit(Abs(cos(x)), x, pi/2) == 0", "limit(Abs(cos(x)), x, pi) == 1"]),

    q(qid="ex5.1.q33", kind="exercise", page=118, level="easy", assign="c", video=Q235,
      question=r"Examine that $\sin |x|$ is a continuous function.",
      steps=[r"Let $f(x) = \sin |x|$. Then $f = g \circ h$, where $h(x) = |x|$ and $g(t) = \sin t$.",
             "The modulus function and the sine function are both continuous.",
             "By the theorem on composite functions, their composite is continuous."],
      answer=r"$\sin |x|$ is continuous at every real number.",
      verify=["limit(sin(Abs(x)), x, 0) == 0", "limit(sin(Abs(x)), x, -pi/2) == 1"]),

    q(qid="ex5.1.q34", kind="exercise", page=118, level="medium", assign="b", video=Q236, s_diagram=D_Q34,
      question=r"Find all the points of discontinuity of $f$ defined by $f(x) = |x| - |x + 1|$.",
      hints=["Is the modulus function continuous?",
             r"Write $|x + 1|$ as a composite of two functions.",
             "What does the algebra of continuity say about a difference of two continuous functions?"],
      steps=[r"Let $g(x) = |x|$, which is continuous everywhere.",
             r"$|x + 1| = g(x + 1)$ is a composite of $g$ with the polynomial $x + 1$, so it is continuous everywhere.",
             r"$f(x) = |x| - |x + 1|$ is a difference of continuous functions, so it is continuous everywhere.",
             r"Check in pieces: $f(x) = 1$ for $x < -1$, $f(x) = -2x - 1$ for $-1 \le x < 0$ and $f(x) = -1$ for $x \ge 0$; the pieces meet at $x = -1$ and at $x = 0$."],
      answer=r"There is no point of discontinuity; $f$ is continuous at every real number.",
      errors=[(r"$x = -1$ and $x = 0$ are points of discontinuity", "The formula changes there and the graph has corners, but the one sided limits equal the value at both points."),
              (r"$|x| - |x + 1| = -1$ for every $x$", r"That removes the modulus signs without checking signs. For $x < -1$ the value is $1$.")],
      verify=["limit(Abs(x) - Abs(x + 1), x, -1, '-') == 1", "limit(Abs(x) - Abs(x + 1), x, -1, '+') == 1",
              "limit(Abs(x) - Abs(x + 1), x, 0, '-') == -1", "limit(Abs(x) - Abs(x + 1), x, 0, '+') == -1",
              "(Abs(x) - Abs(x + 1)).subs(x, -R(1, 2)) == -2*(-R(1, 2)) - 1"]),
]

# ------------------------------------------------------------------ diagram decisions
_NONE_ALG = ("none", "none", "TEXT_SUFFICIENT: the data and the argument are fully carried by the formulas and limits.")
_NONE_PIECE = ("none", "none", "LATEX_ARITHMETIC: the condition for continuity is an algebraic equation in the constants.")
DECISIONS = {
    "eg16": _NONE_ALG, "eg17": _NONE_ALG, "eg18": _NONE_ALG, "eg19": _NONE_ALG, "eg20": _NONE_ALG,
    "ex5.1.q19": ("none", "optional", "GRAPH_CHART: a sawtooth sketch shows the jump at every integer, though the limits prove it."),
    "ex5.1.q20": _NONE_ALG, "ex5.1.q21": _NONE_ALG, "ex5.1.q22": _NONE_ALG, "ex5.1.q23": _NONE_ALG,
    "ex5.1.q24": ("none", "optional", "GRAPH_CHART: a sketch of the curve between two parabolas shows the squeeze."),
    "ex5.1.q25": _NONE_ALG, "ex5.1.q26": _NONE_PIECE, "ex5.1.q27": _NONE_PIECE, "ex5.1.q28": _NONE_PIECE,
    "ex5.1.q29": _NONE_PIECE,
    "ex5.1.q30": ("none", "optional", "GRAPH_CHART: a graph shows the line meeting both flat pieces; the equations already give the answer."),
    "ex5.1.q31": _NONE_ALG, "ex5.1.q32": _NONE_ALG, "ex5.1.q33": _NONE_ALG,
    "ex5.1.q34": ("none", "optional", "GRAPH_CHART: a graph shows that the two corners are not breaks."),
}

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name="Algebra of Continuous Functions", sections=["5.2.1"],
        objective="Build new continuous functions from old ones by sums, differences, products and quotients, with proof.",
        summary="A numerical exploration, the theorem on sums, differences, products and quotients with its proofs, and two special cases.",
        concepts=[
            concept(
                name="Combining Functions Near a Point", role="explore", pages="113", videos=[V201], diagrams=[I201],
                objective="Investigate numerically how a sum, a product and a quotient of two continuous functions behave near a point.",
                bloom="Analyse", key_terms=["sum of functions", "product of functions", "quotient of functions"],
                blocks=[
                    ("hook", "Two functions have no break at a point. Must every way of combining them be free of a break there too?"),
                    ("text", "Continuity at a point is decided entirely by a limit and a value. You already know an algebra of limits. So it is reasonable to expect a matching algebra of continuous functions. Before stating it, test it on numbers."),
                    ("explore", r"Take $f(x) = x^2$ and $g(x) = 2x - 4$. Both are polynomials, so both are continuous everywhere." "\n"
                                r"Task 1. Work out $f(x) + g(x)$, $f(x) \cdot g(x)$ and $\frac{f(x)}{g(x)}$ at $x = 2.99$ and at $x = 3.01$." "\n"
                                r"Task 2. Work out the quotient at $x = 1.99$ and at $x = 2.01$." "\n"
                                "Record your values in a table. Where the combined function has a value at the point itself, compare the column with it."),
                    ("predict", r"Before calculating: which combinations do you expect to behave well near $x = 3$, and which one may fail near $x = 2$? Why? Check: near $x = 3$ the three combinations approach $11$, $18$ and $\frac{9}{2}$, which are their values there. At $x = 2$ the denominator is $0$: the quotient is not defined, and near $2$ it takes very large values of both signs."),
                    ("text", "Two questions to carry forward. What did you use about each function separately when you guessed the limits? What single extra condition would protect the quotient?"),
                    ("explore", r"Open the tool Breaking the Algebra of Continuity. Combine two functions that are continuous at a point, then break one or both of them and find out what can still happen to their combinations."),
                ],
            ),
            concept(
                name="The Theorem and the Proof for Sums", role="formalise", pages="113", videos=[V202], diagrams=[I202],
                objective="State the algebra of continuous functions and prove the result for a sum with a reason for every step.",
                bloom="Understand", refs=["Theorem 1", "Proof: Theorem 1 for sums"],
                key_terms=["algebra of continuous functions", "sum", "limit of a sum"],
                blocks=[
                    ("theorem", r"Theorem 1. Suppose $f$ and $g$ are two real functions continuous at a real number $c$. Then" "\n"
                                r"(1) $f + g$ is continuous at $x = c$." "\n"
                                r"(2) $f - g$ is continuous at $x = c$." "\n"
                                r"(3) $f \cdot g$ is continuous at $x = c$." "\n"
                                r"(4) $\frac{f}{g}$ is continuous at $x = c$, provided $g(c) \neq 0$."),
                    ("text", "In plain words: adding, subtracting, multiplying or dividing functions that have no break at a point cannot create a break there, as long as you never divide by zero at that point."),
                    ("proof", r"Proof of (1). We investigate the continuity of $f + g$ at $x = c$. It is defined at $x = c$. We have" "\n"
                              r"$\lim_{x \to c} (f + g)(x) = \lim_{x \to c} [f(x) + g(x)]$ (by the definition of $f + g$)" "\n"
                              r"$= \lim_{x \to c} f(x) + \lim_{x \to c} g(x)$ (by the theorem on limits)" "\n"
                              r"$= f(c) + g(c)$ (as $f$ and $g$ are continuous)" "\n"
                              r"$= (f + g)(c)$ (by the definition of $f + g$)." "\n"
                              r"Hence $f + g$ is continuous at $x = c$."),
                    ("note", "The proof has a pattern: definition of the new function, the matching law of limits, continuity of each part, and the definition again. The same pattern proves the other three parts."),
                    ("watch_for", r"The theorem needs both functions to be continuous at the same point $c$. If that fails, the theorem says nothing either way."),
                ],
            ),
            concept(
                name="Difference, Product and Quotient", role="derive", pages="113", videos=[V203], diagrams=[I203],
                objective="Prove that a difference, a product and a quotient of continuous functions are continuous.", bloom="Apply",
                key_terms=["difference", "product", "quotient"],
                blocks=[
                    ("text", "The proofs of the other three parts are similar to the proof for a sum and are often left to the reader. Here they are, written out."),
                    ("proof", r"Difference. $f - g$ is defined at $c$, and" "\n"
                              r"$\lim_{x \to c} (f - g)(x) = \lim_{x \to c} f(x) - \lim_{x \to c} g(x) = f(c) - g(c) = (f - g)(c)$." "\n"
                              r"The reasons are, in order: the definition and the limit of a difference, continuity of $f$ and $g$, and the definition of $f - g$."),
                    ("proof", r"Product. $f \cdot g$ is defined at $c$, and" "\n"
                              r"$\lim_{x \to c} (f \cdot g)(x) = \lim_{x \to c} f(x) \cdot \lim_{x \to c} g(x) = f(c) \cdot g(c) = (f \cdot g)(c)$." "\n"
                              "The reasons are the definition and the limit of a product, continuity of both functions, and the definition of the product."),
                    ("proof", r"Quotient, with $g(c) \neq 0$. Since $g(x)$ approaches $g(c) \neq 0$, the values $g(x)$ are not zero for $x$ close to $c$, so $\frac{f}{g}$ is defined there and at $c$. Then" "\n"
                              r"$\lim_{x \to c} \frac{f(x)}{g(x)} = \frac{\lim_{x \to c} f(x)}{\lim_{x \to c} g(x)} = \frac{f(c)}{g(c)} = \left(\frac{f}{g}\right)(c)$." "\n"
                              "The limit of a quotient may be used only because the limit of the denominator is not zero."),
                    ("predict", r"Which steps of the quotient proof break down if $g(c) = 0$? Check: the limit of a quotient can no longer be written as the quotient of the limits, and $\frac{f}{g}$ is not even defined at $c$."),
                    ("watch_for", r"The condition is checked point by point. A quotient can be continuous at one point and undefined at another, as $\frac{x^2}{2x - 4}$ is at $x = 3$ and at $x = 2$."),
                ],
            ),
            concept(
                name="Constant Multiples and Reciprocals", role="apply", pages="114", videos=[V204], diagrams=[I204],
                objective="Deduce that constant multiples, negatives and reciprocals of continuous functions are continuous.",
                bloom="Apply", refs=["Remarks: constant multiple and reciprocal"],
                key_terms=["constant multiple", "reciprocal"],
                blocks=[
                    ("remark", r"Remark 1. As a special case of part (3), let $f$ be a constant function, $f(x) = \lambda$ for some real number $\lambda$. Then the function $\lambda \cdot g$, defined by $(\lambda \cdot g)(x) = \lambda \cdot g(x)$, is also continuous. In particular, with $\lambda = -1$, continuity of a function implies continuity of its negative."),
                    ("remark", r"Remark 2. As a special case of part (4), let $f$ be the constant function $f(x) = \lambda$. Then the function $\frac{\lambda}{g}$, defined by $\frac{\lambda}{g}(x) = \frac{\lambda}{g(x)}$, is also continuous wherever $g(x) \neq 0$. In particular, continuity of $g$ implies continuity of $\frac{1}{g}$ there."),
                    ("text", r"The theorem can be used to generate many continuous functions from a few, and to decide whether a given function is continuous. Start with constants, $x$ and $|x|$. Then $x^3 + |x|$, $5|x|$ and $\frac{3}{x^2 + 1}$ are continuous at every real number."),
                    ("teaching_example", r"Partly worked. Where is $P(x) = \frac{4|x|}{x^2 - 9}$ continuous?" "\n"
                                         r"Step 1: $4|x|$ is continuous everywhere because ____." "\n"
                                         r"Step 2: $x^2 - 9$ is a polynomial, so it is ____ everywhere." "\n"
                                         r"Step 3: the quotient needs $x^2 - 9 \neq 0$, that is $x \neq$ ____." "\n"
                                         r"Conclusion: $P$ is continuous at ____." "\n"
                                         r"Check: it is a constant multiple of the modulus function; continuous; $3$ and $-3$; every real number except $3$ and $-3$."),
                    ("watch_for", r"$\frac{3}{x^2 + 1}$ has a denominator that is never zero, so nothing is excluded. In $\frac{3}{x^2 - 1}$ the points $1$ and $-1$ must be excluded."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg16"], summary="Proving that every rational function is continuous."),
    topic(
        name="Continuity of the Sine Function", sections=["5.2.1"],
        objective="Prepare and carry out a continuity argument for a trigonometric function using limits at zero.",
        summary="The two limits of sine and cosine near zero and the substitution that moves any point to zero.",
        concepts=[
            concept(
                name="Two Facts Near Zero", role="understand", pages="114", videos=[V205], diagrams=[I205],
                objective="Rewrite a limit at any point as a limit at zero and state the limits of sine and cosine needed there.",
                bloom="Understand", refs=["Fact: sine tends to zero"],
                key_terms=["substitution", "limit at zero", "sine", "cosine"],
                blocks=[
                    ("explore", r"On a unit circle, mark an angle of $h$ radians from the positive horizontal axis. The point reached is $(\cos h, \sin h)$. Let $h$ shrink to $0$ from both sides." "\n"
                                r"What happens to the height $\sin h$? What happens to the horizontal distance $\cos h$?"),
                    ("property", r"Facts used for the continuity of sine:" "\n"
                                 r"$\lim_{x \to 0} \sin x = 0$, and together with it $\lim_{x \to 0} \cos x = 1$." "\n"
                                 "Neither is proved here. Both are intuitively clear from the graphs of sine and cosine near zero."),
                    ("text", r"A change of variable moves any point to zero. Put $x = c + h$. If $x \to c$ then $h \to 0$. So" "\n"
                             r"$\lim_{x \to c} f(x) = \lim_{h \to 0} f(c + h)$."),
                    ("text", r"For example, with $f(x) = x^2$: $\lim_{h \to 0} (c + h)^2 = \lim_{h \to 0} (c^2 + 2ch + h^2) = c^2 = f(c)$."),
                    ("recall", r"The addition formulas needed next:" "\n"
                               r"$\sin(c + h) = \sin c \cos h + \cos c \sin h$" "\n"
                               r"$\cos(c + h) = \cos c \cos h - \sin c \sin h$"),
                    ("predict", r"A function satisfies $f(c + h) = f(c) \cos h + 4 \sin h$ for all small $h$. What is $\lim_{x \to c} f(x)$, and is $f$ continuous at $c$? Check: the limit is $f(c) \cdot 1 + 4 \cdot 0 = f(c)$, so $f$ is continuous at $c$."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg17"], summary="Discussing the continuity of the sine function."),
    topic(
        name="Cosine and Trigonometric Quotients", sections=["5.2.1"],
        objective="Extend continuity to cosine and to quotients of continuous functions on their domains.",
        summary="The continuity of cosine by the method used for sine, and the routine of finding the domain of a quotient first.",
        concepts=[
            concept(
                name="Cosine by the Same Route", role="derive", pages="115", videos=[V206], diagrams=[I206],
                objective="Prove that the cosine function is continuous by adapting the argument used for sine.", bloom="Apply",
                refs=["Remark: cosine continuity"], key_terms=["cosine", "addition formula"],
                blocks=[
                    ("remark", "Remark. A proof similar to the one for sine may be given for the continuity of the cosine function."),
                    ("teaching_example", r"Partly worked. Let $f(x) = \cos x$ and let $c$ be any real number. Fill each gap." "\n"
                                         r"Step 1: put $x = c + h$. As $x \to c$, $h \to$ ____." "\n"
                                         r"Step 2: $\cos(c + h) =$ ____." "\n"
                                         r"Step 3: as $h \to 0$, $\cos h \to$ ____ and $\sin h \to$ ____." "\n"
                                         r"Step 4: so the limit of $f(x)$ at $c$ is ____, which equals $f(c)$." "\n"
                                         r"Check: $0$; $\cos c \cos h - \sin c \sin h$; $1$ and $0$; $\cos c$. So cosine is continuous at every real number."),
                    ("text", r"Now sine and cosine are both continuous on all of $\mathbb{R}$. By the algebra of continuous functions, so is anything built from them with sums, differences, products and constant multiples, for example $3 \sin x - 7 \cos x$ or $\sin^2 x$."),
                    ("watch_for", r"The sign matters. In $\cos(c + h)$ there is a minus sign between the two products. The limit still comes out as $\cos c$ because the second product tends to $0$."),
                ],
            ),
            concept(
                name="Quotients: Settle the Domain First", role="apply", pages="115", videos=[V207], diagrams=[I207],
                objective="Determine where a quotient involving trigonometric functions is defined and conclude its continuity there.",
                bloom="Apply", key_terms=["domain", "zeros of the denominator"],
                blocks=[
                    ("text", r"A quotient $\frac{f}{g}$ of continuous functions is continuous at every point where it is defined, that is, wherever $g(x) \neq 0$. So the work lies in finding the domain."),
                    ("formula", r"Zero sets you will use, with $n$ any integer:" "\n"
                                r"$\sin x = 0$ exactly when $x = n\pi$." "\n"
                                r"$\cos x = 0$ exactly when $x = (2n + 1)\frac{\pi}{2}$."),
                    ("text", r"For example, $R(x) = \frac{\sin x}{x^2 - 4}$ is continuous at every real number except $2$ and $-2$, where it is not defined."),
                    ("teaching_example", r"Partly worked. Discuss the continuity of $Q(x) = \frac{x \cos x}{1 - 2 \sin x}$." "\n"
                                         r"Step 1: the numerator is a product of continuous functions, so it is ____." "\n"
                                         r"Step 2: the denominator is continuous. It vanishes when $\sin x =$ ____." "\n"
                                         r"Step 3: so we need $x \neq \frac{\pi}{6} + 2n\pi$ and $x \neq$ ____." "\n"
                                         r"Conclusion: $Q$ is continuous at every point of its domain." "\n"
                                         r"Check: continuous; $\frac{1}{2}$; $\frac{5\pi}{6} + 2n\pi$."),
                    ("note", "A function is not called discontinuous at a point outside its domain. Continuity is a question only about points where the function is defined."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg18"], summary="Proving that the tangent function is continuous."),
    qtopic(group="Exercise 5.1", qids=["ex5.1.q19", "ex5.1.q20", "ex5.1.q21", "ex5.1.q22"],
           summary="A greatest integer difference, combinations of polynomial and trigonometric functions, and the continuity of four trigonometric functions."),
    topic(
        name="Limits at Zero that Need Care", sections=["5.2.1"],
        objective="Decide continuity at a point where one piece supplies the value and a special limit is needed.",
        summary="The standard sine limit and a squeeze argument for a bounded oscillation.",
        concepts=[
            concept(
                name="Matching a Value at Zero", role="apply", pages="114, 117", videos=[V208], diagrams=[I208],
                objective="Evaluate limits at zero by the standard sine limit and by trapping an expression between two vanishing bounds.",
                bloom="Apply", key_terms=["standard limit", "squeeze argument", "bounded factor"],
                blocks=[
                    ("recall", r"From your earlier study of limits: $\lim_{x \to 0} \frac{\sin x}{x} = 1$, with $x$ in radians."),
                    ("text", r"A formula such as $\frac{\sin x}{x}$ is not defined at $0$. A function in pieces may supply a value there. To test continuity, compare the limit with that value." "\n"
                             r"Example: $\lim_{x \to 0} \frac{\sin 4x}{x} = \lim_{x \to 0} 4 \cdot \frac{\sin 4x}{4x} = 4$. So the function equal to $\frac{\sin 4x}{x}$ for $x \neq 0$ and to $4$ at $0$ is continuous at $0$."),
                    ("explore", r"Now look at $x \cos \frac{1}{x}$ near $0$. The factor $\cos \frac{1}{x}$ swings between $-1$ and $1$ faster and faster and has no limit. Can the product still have one?"),
                    ("property", r"Squeeze argument, a case of the sandwich theorem from your earlier study of limits. If $-u(x) \le w(x) \le u(x)$ for all $x$ near $c$ other than $c$, and $u(x) \to 0$ as $x \to c$, then $w(x) \to 0$ as $x \to c$."),
                    ("teaching_example", r"Partly worked. Let $w(x) = x \cos \frac{1}{x}$ for $x \neq 0$ and $w(0) = 0$." "\n"
                                         r"Step 1: for $x \neq 0$, $\left|\cos \frac{1}{x}\right| \le$ ____." "\n"
                                         r"Step 2: so $-|x| \le x \cos \frac{1}{x} \le$ ____." "\n"
                                         r"Step 3: as $x \to 0$, both bounds tend to ____." "\n"
                                         r"Step 4: so $\lim_{x \to 0} w(x) =$ ____, which equals $w(0)$." "\n"
                                         r"Check: $1$; $|x|$; $0$; $0$. So $w$ is continuous at $0$."),
                    ("watch_for", r"You may not write $\lim x \cos \frac{1}{x} = \lim x \cdot \lim \cos \frac{1}{x}$, because the second limit does not exist."),
                ],
            ),
        ],
    ),
    qtopic(group="Exercise 5.1", qids=["ex5.1.q23", "ex5.1.q24", "ex5.1.q25"],
           summary="Functions in pieces with trigonometric parts, including a bounded oscillation."),
    topic(
        name="Constants that Make a Function Continuous", sections=["5.2.1"],
        objective="Determine unknown constants from the condition that limit and value agree at each joining point.",
        summary="Fixing one constant at one point, and two constants from two joining points.",
        concepts=[
            concept(
                name="One Condition for One Constant", role="apply", pages="117 to 118", videos=[V209], diagrams=[I209],
                objective="Find the value of a constant that makes a function continuous at a given point.", bloom="Apply",
                key_terms=["unknown constant", "one sided limits"],
                blocks=[
                    ("text", r"A constant in one piece of a function works like a dial. Continuity at the point $c$ fixes its setting through the condition" "\n"
                             r"$\lim_{x \to c^-} f(x) = \lim_{x \to c^+} f(x) = f(c)$."),
                    ("explore", r"Let $f(x) = 2x + k$ for $x \le 1$ and $f(x) = x^2 + 4$ for $x > 1$. The figure shows the graph for $k = 1$ and for $k = 5$. In each case, which way must the straight piece move to close the gap? Estimate the value of $k$ that works."),
                    ("text", r"Solve it exactly. The left hand limit and the value at $1$ are $2 + k$. The right hand limit is $1 + 4 = 5$. So $2 + k = 5$ and $k = 3$."),
                    ("text", r"When one point is left out of a formula, the value there can be the dial. Let $g(x) = \frac{x^3 - 8}{x - 2}$ for $x \neq 2$ and $g(2) = k$. For $x \neq 2$, $\frac{x^3 - 8}{x - 2} = x^2 + 2x + 4$, so the limit at $2$ is $12$. Hence $k = 12$."),
                    ("teaching_example", r"Partly worked. Let $p(x) = \frac{\sin 3x}{x}$ for $x \neq 0$ and $p(0) = k$." "\n"
                                         r"Step 1: for $x \neq 0$, write $p(x) = 3 \cdot \frac{\sin 3x}{3x}$." "\n"
                                         r"Step 2: $\lim_{x \to 0} p(x) =$ ____." "\n"
                                         r"Step 3: continuity needs $p(0)$ to equal this limit, so $k =$ ____." "\n"
                                         r"Check: $3$ and $3$."),
                    ("watch_for", r"Sometimes no constant works. If $q(x) = \frac{1}{x}$ for $x \neq 0$ and $q(0) = k$, the values of $q$ near $0$ have no finite limit, so no choice of $k$ makes $q$ continuous at $0$."),
                    ("note", r"Check which piece owns the point $c$. That piece gives $f(c)$, and its formula also gives the limit from its own side."),
                ],
            ),
            concept(
                name="Two Joins and Two Unknowns", role="practise", pages="118", videos=[V210], diagrams=[I210],
                objective="Form and solve simultaneous equations from continuity conditions at two joining points.", bloom="Apply",
                key_terms=["joining point", "simultaneous equations"],
                blocks=[
                    ("text", "A function in three pieces has two joining points. Each join gives one equation, and two equations can fix two unknown constants."),
                    ("text", r"Example: $f(x) = 1$ for $x \le 1$, $f(x) = ax + b$ for $1 < x < 4$, and $f(x) = 10$ for $x \ge 4$." "\n"
                             r"At $x = 1$: $a + b = 1$." "\n"
                             r"At $x = 4$: $4a + b = 10$." "\n"
                             r"Subtracting, $3a = 9$. So $a = 3$ and $b = -2$."),
                    ("text", "Inside each open interval the function is a polynomial, so it is already continuous there. Only the joins need testing."),
                    ("teaching_example", r"Partly worked. Let $g(x) = x^2$ for $x \le 2$, $g(x) = ax + b$ for $2 < x < 5$, and $g(x) = 19$ for $x \ge 5$." "\n"
                                         r"Step 1: at $x = 2$ the condition is $2a + b =$ ____." "\n"
                                         r"Step 2: at $x = 5$ the condition is ____." "\n"
                                         r"Step 3: solving, $a =$ ____ and $b =$ ____." "\n"
                                         r"Check: $4$; $5a + b = 19$; $a = 5$ and $b = -6$."),
                    ("remark", r"Geometrically, $ax + b$ is a straight bridge whose two ends must land exactly on the ends of the outer pieces. There is exactly one straight line through two points with different $x$ coordinates."),
                ],
            ),
        ],
    ),
    qtopic(group="Exercise 5.1", qids=["ex5.1.q26", "ex5.1.q27", "ex5.1.q28", "ex5.1.q29", "ex5.1.q30"],
           summary="Finding one or two constants that make a function continuous."),
    topic(
        name="Continuity of Composite Functions", sections=["5.2.1"],
        objective="Prove the continuity of composite functions by identifying the inner and outer functions.",
        summary="Composition recalled, the theorem on composite functions, and how to apply it layer by layer.",
        concepts=[
            concept(
                name="A Function Inside a Function", role="recall", pages="115", videos=[V211], diagrams=[I211],
                objective="Express a given function as a composite of two simpler functions.", bloom="Analyse",
                refs=["Recall: composite function"], key_terms=["composite function", "inner function", "outer function"],
                blocks=[
                    ("recall", r"If $f$ and $g$ are two real functions, then $(f \circ g)(x) = f(g(x))$. It is defined whenever the range of $g$ is a subset of the domain of $f$."),
                    ("text", r"Read it from the inside out: first apply $g$ to $x$, then apply $f$ to the result."),
                    ("text", r"Let $g(x) = x^3 - 2$ and $f(t) = |t|$. Then $(f \circ g)(x) = |x^3 - 2|$. At $x = 1$: $g(1) = -1$ and $f(-1) = 1$."),
                    ("watch_for", r"Order matters. With the same two functions, $(g \circ f)(x) = |x|^3 - 2$, which is a different function: at $x = -1$ it equals $-1$, while $(f \circ g)(-1) = 3$."),
                    ("predict", r"Split each of $\cos(5x + 2)$, $(\sin x)^4$ and $|x^2 - 3x|$ into an inner and an outer function. In each case, which operation is done last? Check: inner $5x + 2$ with outer cosine; inner $\sin x$ with outer fourth power; inner $x^2 - 3x$ with outer modulus."),
                    ("explore", "Open the tool Where the Inner Values Land. Send inputs through an inner function into an outer function that jumps, and find out whether the composite has to jump too."),
                ],
            ),
            concept(
                name="The Composite Function Theorem", role="formalise", pages="115", videos=[V212], diagrams=[I212],
                objective="State the theorem on continuity of composite functions and verify its two conditions for a given function.",
                bloom="Understand", refs=["Theorem 2"], key_terms=["composite function", "continuity of a composite"],
                blocks=[
                    ("theorem", r"Theorem 2. Suppose $f$ and $g$ are real valued functions such that $(f \circ g)$ is defined at $c$. If $g$ is continuous at $c$ and if $f$ is continuous at $g(c)$, then $(f \circ g)$ is continuous at $c$. The theorem is stated without proof."),
                    ("text", r"In plain words: when $x$ is close to $c$, $g(x)$ is close to $g(c)$; and when the input of $f$ is close to $g(c)$, its output is close to $f(g(c))$."),
                    ("note", r"Look carefully at where each function must be continuous: $g$ at $c$, but $f$ at the number $g(c)$. If both are continuous everywhere, then $f \circ g$ is continuous everywhere."),
                    ("teaching_example", r"Partly worked. Show that $k(x) = \cos(|x| + x^2)$ is continuous." "\n"
                                         r"Step 1: the inner function is $g(x) =$ ____, a sum of two continuous functions." "\n"
                                         r"Step 2: the outer function is $f(t) =$ ____, which is continuous at every real $t$." "\n"
                                         r"Step 3: so by ____, $k = f \circ g$ is continuous at every real number." "\n"
                                         r"Check: $|x| + x^2$; $\cos t$; the theorem on composite functions."),
                    ("watch_for", r"The theorem works in one direction only. With $f(t) = [t]$, the greatest integer function, and $g(x) = x^2$, the outer function is not continuous at $g(0) = 0$. Yet $[x^2] = 0$ for $-1 < x < 1$, so $f \circ g$ is continuous at $0$."),
                    ("property", "For a longer chain of functions, apply the theorem one layer at a time, from the inside outwards."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg19", "eg20"], summary="Proving the continuity of two composite functions."),
    qtopic(group="Exercise 5.1", qids=["ex5.1.q31", "ex5.1.q32", "ex5.1.q33", "ex5.1.q34"],
           summary="Composites involving cosine, sine and the modulus."),
    topic(
        name="Look Back: Continuity Rules", sections=["5.2.1"],
        objective="Summarise how continuous functions are combined and test yourself against a common mistake.",
        summary="Key results, a common mistake with a counter example, and a self check.",
        concepts=[
            concept(
                name="Key Ideas on Combining Continuity", role="reflect", pages="113 to 115", videos=[V213], diagrams=[I213],
                misconceptions=["MC4"], key_terms=["algebra of continuity", "composite theorem"],
                blocks=[
                    ("summary", r"If $f$ and $g$ are continuous at $c$, so are $f + g$, $f - g$ and $f \cdot g$, and also $\frac{f}{g}$ when $g(c) \neq 0$." "\n"
                                r"Constant multiples $\lambda g$ are continuous, and so is $\frac{\lambda}{g}$ where $g(x) \neq 0$." "\n"
                                "Polynomial, sine, cosine and modulus functions are continuous everywhere; rational and tangent functions are continuous on their domains." "\n"
                                r"If $g$ is continuous at $c$ and $f$ is continuous at $g(c)$, then $f \circ g$ is continuous at $c$." "\n"
                                "To fix unknown constants, set the one sided limits equal to the value at each joining point."),
                    ("watch_for", r"Mistake: a sum or a product of discontinuous functions must be discontinuous." "\n"
                                  r"Counter example: let $f(x) = 1$ for $x \ge 0$ and $f(x) = -1$ for $x < 0$. Then $f$ is discontinuous at $0$, but $f(x) \cdot f(x) = 1$ for every $x$, which is continuous everywhere." "\n"
                                  r"In the same way $f(x) + (-f(x)) = 0$ is continuous, although neither term is continuous at $0$."),
                    ("checklist", "I can prove that sums, differences, products and quotients of continuous functions are continuous.\n"
                                  "I can show that sine, cosine and tangent are continuous where they are defined.\n"
                                  "I can split a function into inner and outer parts and use the composite theorem.\n"
                                  "I can find constants that make a function in pieces continuous.\n"
                                  "I can test continuity at zero when a standard limit or a squeeze is needed."),
                ],
            ),
        ],
    ),
]

MODULE = module(
    mid="M2", title="Algebra and Composition of Continuous Functions", short="Continuity Rules", sections="5.2.1",
    pages="113 to 115, 117 to 118",
    summary="How continuity behaves under sums, differences, products, quotients and composition, why the trigonometric functions are continuous, and how to choose constants that remove a break.",
    objectives=[
        "State and prove the algebra of continuous functions.",
        "Prove that rational, sine, cosine and tangent functions are continuous on their domains.",
        "State the theorem on composite functions and apply it.",
        "Find unknown constants that make a function continuous.",
        "Decide continuity at a point where a special limit is needed.",
    ],
    success=[
        "I can prove that a sum of continuous functions is continuous, giving every reason.",
        "I can discuss the continuity of any trigonometric function.",
        "I can show that a composite function is continuous.",
        "I can find constants so that a function in pieces is continuous.",
    ],
    minutes=300,
    recall=[
        (r"When is a function $f$ continuous at a point $c$ of its domain?", r"When $\lim_{x \to c} f(x) = f(c)$.", "previous module"),
        ("Name two kinds of function already shown to be continuous at every real number.", "Polynomial functions and the modulus function.", "previous module"),
        (r"If $\lim_{x \to 2} u(x) = 3$ and $\lim_{x \to 2} v(x) = 4$, what is $\lim_{x \to 2} u(x) v(x)$?", r"$12$", "Class 11"),
    ],
    progression={
        "Hook": ("If two functions are unbroken at a point, must every way of combining them be unbroken too?", "Video C5-V201"),
        "Recall": ("Definition of continuity, continuous families met so far, the limit of a product; composition later.", "Recall questions; card A Function Inside a Function"),
        "Explore": ("Students tabulate a sum, a product and a quotient near two points.", "Card Combining Functions Near a Point"),
        "Understand": ("Moving a limit to zero and the behaviour of sine and cosine there.", "Video C5-V205"),
        "Formalise": ("The algebra of continuity and the composite function theorem.", "Cards on the two theorems"),
        "Derive and Prove": ("Proofs for sum, difference, product, quotient and the cosine function.", "Videos C5-V202, C5-V203, C5-V206"),
        "Apply": ("Rational and trigonometric functions, limits at zero, unknown constants, composites.", "Solved examples 16 to 20 and teaching cards"),
        "Practise": ("Continuity of combinations and composites and finding constants.", "Exercise 5.1 questions 19 to 34"),
        "Challenge": ("The squeeze argument and the trigonometric constant problem.", "Exercise 5.1 questions 24 and 26"),
        "Reflect": ("Summary and the mistake about combining discontinuous functions.", "Look Back card, video C5-V213"),
    },
    misconceptions=["MC4"],
    topics=TOPICS,
    questions=QUESTIONS,
    diagram_decisions=DECISIONS,
)
