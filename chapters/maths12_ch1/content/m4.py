# -*- coding: utf-8 -*-
"""M4: Composition of Functions and Invertible Functions (1.4, pages 12 to 13)."""
from dsl import module, topic, qtopic, concept, q, video, concept_image, diagram


def L(*lines):
    return "\n".join(lines)


SOLVED = "Solved examples and problem-solving methods"
CONCEPT = "Concept explanation"
PROOF = "Mathematical derivations and proofs"
RECAP = "Concept recap and misconception correction"
MODEL = "Applications and mathematical modelling"
NONE = ["none: concept only"]
STYLE = " White background, 16:9, all text and outlines in ink #2B2B2B unless a colour is named."

# =========================================================================================== concept images
I_CHAIN = concept_image(
    title="Two functions in succession",
    description=r"Three sets $A$, $B$ and $C$ with an element $x$ carried to $f(x)$ and then to $g(f(x))$, and a single lower arrow from $A$ straight to $C$.",
    spec="Three circles in a row captioned A, B and C. A dot x in A, a dot f(x) in B and a dot g(f(x)) in C. A curved blue #0072B2 arrow above from x to f(x) labelled f. A curved orange #E69F00 arrow above from f(x) to g(f(x)) labelled g. A long curved green #009E73 arrow below from x to g(f(x)) labelled g ∘ f." + STYLE,
    labels=["A", "B", "C", "x", "f(x)", "g(f(x))", "f", "g", "g ∘ f"],
    context=r"The composition $g \circ f : A \to C$ is given by $g \circ f(x) = g(f(x))$.",
    alt="An element travels from A to B by f and on to C by g, and the composite goes from A to C in one step.",
    checks=["The upper arrows run from A to B and from B to C.", "The lower arrow runs from A to C only."])

I_COMPFIN = concept_image(
    title="Composing two arrow diagrams",
    description=r"A function from $\{1, 2, 3\}$ to $\{p, q, r\}$ followed by a function from $\{p, q, r\}$ to $\{10, 20\}$, drawn as three ovals with arrows.",
    spec="Three tall ovals in a row. Left oval lists 1, 2, 3; middle oval lists p, q, r; right oval lists 10, 20. Blue #0072B2 arrows, group labelled f: 1 to q, 2 to q, 3 to r. Orange #E69F00 arrows, group labelled g: p to 10, q to 20, r to 10." + STYLE,
    labels=["1", "2", "3", "p", "q", "r", "10", "20", "f", "g"],
    context=r"$g \circ f(1) = g(q) = 20$, $g \circ f(2) = 20$, $g \circ f(3) = g(r) = 10$; $g(p)$ is never used.",
    alt="Arrows from numbers to letters and then from letters to numbers.",
    checks=["No arrow of the first group ends at p.", "Each element of the left and middle ovals has exactly one arrow leaving it."],
    must_not_show=["a direct arrow from the left oval to the right oval"])

I_ORDER = concept_image(
    title="Changing the order changes the rule",
    description=r"Two machine chains using the same two steps in opposite orders, ending in $x^2 - 8x + 15$ and in $x^2 + 2x - 5$.",
    spec="Two horizontal flow chains. Top chain, caption f first, then g: input x, arrow, box t − 5 outlined blue #0072B2, arrow, box t² + 2t outlined orange #E69F00, arrow, output g ∘ f(x) = x² − 8x + 15 in green #009E73. Bottom chain, caption g first, then f: input x, arrow, the orange box t² + 2t, arrow, the blue box t − 5, arrow, output f ∘ g(x) = x² + 2x − 5 in green." + STYLE,
    labels=["f first, then g", "g first, then f", "x", "t − 5", "t² + 2t", "g ∘ f(x) = x² − 8x + 15",
            "f ∘ g(x) = x² + 2x − 5"],
    context=r"$(x-5)^2 + 2(x-5) = x^2 - 8x + 15$ and $(x^2+2x) - 5 = x^2 + 2x - 5$.",
    alt="The same two operations applied in different orders give different results.",
    checks=["In the top chain the subtraction box comes first.", "In the bottom chain the other box comes first."])

I_CODES = concept_image(
    title="Two codes for three letters",
    description=r"Two mapping diagrams from the letters $a, b, c$ to the numbers $1, 2, 3$, one named $f$ and one named $h$, with no decoding arrows.",
    spec="Two panels side by side. Each has a left oval listing a, b, c and a right oval listing 1, 2, 3. Left panel name f: blue #0072B2 arrows a to 1, b to 2, c to 3. Right panel name h: arrows a to 1, b to 1, c to 3." + STYLE,
    labels=["f", "h", "a", "b", "c", "1", "2", "3"],
    context=r"$f(a) = 1$, $f(b) = 2$, $f(c) = 3$. $h(a) = h(b) = 1$, $h(c) = 3$.",
    alt="Two coding rules that send letters to numbers.",
    checks=["In h two arrows end at 1 and none ends at 2.", "In f each number receives one arrow."],
    must_not_show=["any arrow pointing from a number back to a letter", "a statement about which code can be reversed"])

I_INVERSE = concept_image(
    title="The inverse turns every arrow round",
    description=r"A function from $\{a, b, c\}$ to $\{1, 2, 3\}$ and its inverse, which has the same arrows pointing the opposite way.",
    spec="Two panels. Left panel, name f: left oval captioned X listing a, b, c; right oval captioned Y listing 1, 2, 3; blue #0072B2 arrows pointing right: a to 2, b to 3, c to 1. Right panel, name f⁻¹: the same two ovals in the same places; green #009E73 arrows pointing left: 2 to a, 3 to b, 1 to c." + STYLE,
    labels=["f", "f⁻¹", "X", "Y", "a", "b", "c", "1", "2", "3"],
    context=r"$f(a) = 2$, $f(b) = 3$, $f(c) = 1$, so $f^{-1}(2) = a$, $f^{-1}(3) = b$, $f^{-1}(1) = c$.",
    alt="A pairing of letters and numbers read in both directions.",
    checks=["Every pair joined in the left panel is joined in the right panel.", "The arrowheads are reversed in the right panel."])

I_IFF = concept_image(
    title="Invertible exactly when one-one and onto",
    description="Two boxes, invertible and one-one with onto, joined by an arrow in each direction, with the key step of each direction written beside it.",
    spec="Left box outlined blue #0072B2 with the text f is invertible. Right box outlined green #009E73 with the text f is one-one and onto. An arrow from left to right along the top, with the caption apply g to f(x₁) = f(x₂); take x = g(y). An arrow from right to left along the bottom, with the caption define g(y) as the only x with f(x) = y." + STYLE,
    labels=["f is invertible", "f is one-one and onto", "apply g to f(x₁) = f(x₂); take x = g(y)",
            "define g(y) as the only x with f(x) = y"],
    context=r"If $g \circ f = I_X$ and $f \circ g = I_Y$ then $f$ is one-one and onto; conversely a bijective $f$ has the inverse $y \to$ the unique $x$ with $f(x) = y$.",
    alt="Arrows in both directions show that the two properties are equivalent.",
    checks=["There are two arrows with opposite directions."])

I_FIND = concept_image(
    title="Undo the steps in reverse order",
    description=r"A flow for $f(x) = 7x - 2$ from $x$ to $y$ and, below it, the flow of the inverse from $y$ back to $x$.",
    spec="Top flow from left to right, tagged f: circle x, arrow, box × 7, arrow, box − 2, arrow, circle y; boxes outlined blue #0072B2. Bottom flow from right to left, tagged f⁻¹: starting at circle y on the right, arrow, box + 2, arrow, box ÷ 7, arrow, circle x on the left; boxes outlined green #009E73. The y circles and the x circles are vertically aligned. Under the flows: f⁻¹(y) = (y + 2)/7." + STYLE,
    labels=["f", "f⁻¹", "x", "y", "× 7", "− 2", "+ 2", "÷ 7", "f⁻¹(y) = (y + 2)/7"],
    context=r"$y = 7x - 2$ gives $x = \frac{y+2}{7}$.",
    alt="The inverse adds two and then divides by seven, undoing the steps of the function in reverse order.",
    checks=["In the lower flow the addition comes before the division.", "The lower arrows point from right to left."])

I_LOOK = concept_image(
    title="Composition and inverse at a glance",
    description="Three panels holding the definition of composition, the definition of an invertible function and the test of one-one and onto.",
    spec="Three rounded panels side by side. Panel 1, outline blue #0072B2, heading composition: g ∘ f(x) = g(f(x)) and below it f acts first. Panel 2, outline orange #E69F00, heading invertible: g ∘ f = I_X and below it f ∘ g = I_Y. Panel 3, outline green #009E73, heading test: invertible exactly when and below it one-one and onto." + STYLE,
    labels=["composition", "g ∘ f(x) = g(f(x))", "f acts first", "invertible", "g ∘ f = I_X", "f ∘ g = I_Y",
            "test", "invertible exactly when", "one-one and onto"],
    context=r"$f : X \to Y$ is invertible when some $g : Y \to X$ satisfies both equations.",
    alt="Summary panels for composition, invertibility and the one-one onto test.",
    checks=["The invertible panel shows both equations."],
    must_not_show=["a reciprocal of f"])

# =========================================================================================== card videos
V401 = video(
    vid="C1-V401", title="Two rules, one after the other", concept="Passing an input through two functions", pages="12",
    objective="Trace an input through two functions and write a single rule for the whole journey.",
    category=MODEL,
    scenes=[
        ("0:00-0:40", r"A shop first takes fifty rupees off a price and then adds a service charge of one tenth of what is left. Two rules act one after the other. Could one rule do both jobs?",
         r"$f(x) = x - 50$, then $g(x) = \frac{11x}{10}$."),
        ("0:40-1:30", r"Start with five hundred. The first rule gives four hundred and fifty. That output becomes the input of the second rule, which gives four hundred and ninety five.",
         r"$500 \to 450 \to 495$."),
        ("1:30-2:10", r"Do the same with a general price x. Wherever the second rule has its input, write the whole output of the first.",
         r"$g(f(x))$ with $f(x)$ inside a box."),
        ("2:10-3:00", r"The single rule is eleven times x minus fifty, divided by ten. Picture three sets: f carries x to f of x, g carries that to g of f of x, and one new arrow goes straight across.",
         r"$g(f(x)) = \frac{11(x - 50)}{10}$; sets $A$, $B$, $C$ with arrows $f$, $g$ and $g \circ f$."),
    ],
    equations=[r"$g(f(x)) = \frac{11(x-50)}{10}$"],
    examples=NONE,
    pauses=[("0:40", r"For a price of $500$, find the amount after the first rule and then after the second.", r"$450$ and then $495$"),
            ("1:30", r"Write one formula that takes $x$ straight to the final amount.", r"$\frac{11(x - 50)}{10}$")],
    takeaway="The output of the first function becomes the input of the second, and the pair acts as one new function.", minutes=3,
    post_check=[(r"With $f(x) = x - 20$ and $g(x) = 2x$, apply $f$ and then $g$ to $100$.", r"$160$"),
                (r"With the same $f$ and $g$, apply $g$ and then $f$ to $100$.", r"$180$")],
    summary="A discount followed by a service charge shows how two functions act in succession and combine into one rule.")

V402 = video(
    vid="C1-V402", title="The definition of composition", concept="Composition of two functions", pages="12",
    objective="State the definition of composition and compute it for functions on finite sets.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", r"Let f go from A to B and g from B to C. The composition, written g circle f, is the function from A to C that sends x to g of f of x.",
         r"$g \circ f : A \to C$, $g \circ f(x) = g(f(x))$ for all $x \in A$."),
        ("0:50-1:30", r"Read it from the inside. Although g is written first, f acts first. The output of f must be something g accepts, so the set where f lands is the set where g starts.",
         r"$A \to B \to C$ with the shared set $B$ shaded."),
        ("1:30-2:10", r"Take f from one, two, three to p, q, r, and g from p, q, r to ten and twenty. Follow the input one through both.",
         r"$f(1) = q$, $f(2) = q$, $f(3) = r$; $g(p) = 10$, $g(q) = 20$, $g(r) = 10$."),
        ("2:10-3:00", r"One goes to q and q goes to twenty. Two does the same. Three goes to r and then to ten. The value of g at p is never used, because f never produces p.",
         r"$g \circ f = \{(1, 20), (2, 20), (3, 10)\}$."),
    ],
    equations=[r"$g \circ f(x) = g(f(x))$"],
    examples=NONE,
    pauses=[("2:10", r"What is $g \circ f(1)$?", r"$g(f(1)) = g(q) = 20$")],
    takeaway="In g circle f the function f acts first, and g only ever sees values of f.", minutes=3,
    post_check=[(r"$f : \{1, 2\} \to \{a, b\}$ has $f(1) = b$, $f(2) = a$, and $g(a) = 5$, $g(b) = 9$. Find $g \circ f(1)$.", r"$9$"),
                (r"$f : \{1, 2\} \to \{a, b\}$ has $f(1) = b$, $f(2) = a$, and $g(a) = 5$, $g(b) = 9$. Find $g \circ f(2)$.", r"$5$")],
    summary="The definition of composition is stated, its order of action is explained and a composite of two finite functions is listed.")

V403 = video(
    vid="C1-V403", title="Which function acts first", concept="Comparing the two composites of two rules", pages="12",
    objective="Compute both composites of two real functions and decide whether they are equal.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:40", r"Let f subtract five, and let g send a number t to t squared plus two t. Both go from the reals to the reals, so both composites exist.",
         r"$f(x) = x - 5$, $g(x) = x^2 + 2x$."),
        ("0:40-1:40", r"For g circle f, the whole of x minus five goes wherever g has its variable. Then expand and collect.",
         r"$g(x - 5) = (x-5)^2 + 2(x-5) = x^2 - 8x + 15$."),
        ("1:40-2:30", r"For f circle g, first apply g and only then subtract five.",
         r"$f(x^2 + 2x) = x^2 + 2x - 5$."),
        ("2:30-3:30", r"To show that two functions are different, one input with different values is enough. Zero will do: the first composite gives fifteen, the second gives minus five.",
         r"$g \circ f(0) = 15$, $f \circ g(0) = -5$."),
        ("3:30-4:00", r"So the two orders give different functions here. Never swap the order without checking.",
         r"$g \circ f \neq f \circ g$."),
    ],
    equations=[r"$g \circ f(x) = x^2 - 8x + 15$", r"$f \circ g(x) = x^2 + 2x - 5$"],
    examples=NONE,
    pauses=[("0:40", r"Expand $g(x - 5)$.", r"$x^2 - 8x + 15$"),
            ("2:30", "Name one input that shows the two composites differ, and give both values.", r"$x = 0$: $15$ and $-5$")],
    takeaway="Substitute the inner function completely, and prove two functions differ with a single input.", minutes=4,
    post_check=[(r"For $f(x) = x + 4$ and $g(x) = x^2 - 1$, find $g \circ f(1)$.", r"$24$"),
                (r"For $f(x) = x + 4$ and $g(x) = x^2 - 1$, find $f \circ g(1)$.", r"$4$")],
    summary="Both composites of a shift and a quadratic are computed and shown to be different functions.")

V404 = video(
    vid="C1-V404", title="Can a function be undone", concept="Reversing a function on finite sets", pages="12",
    objective="Explain with finite examples what stops a function from being reversed.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:40", r"Two codes replace the letters a, b, c by numbers. We want a decoder that takes each number back to the letter it came from.",
         r"$f$: $a \to 1$, $b \to 2$, $c \to 3$. $h$: $a \to 1$, $b \to 1$, $c \to 3$."),
        ("0:40-1:30", r"Try the first code. Each number was produced by exactly one letter, so there is only one sensible decoder.",
         r"Arrows of $f$ turned round."),
        ("1:30-2:10", r"Now the second code. Look at the number one and ask which letter produced it.",
         r"Mapping diagram of $h$ with the two arrows into $1$."),
        ("2:10-3:00", r"It could have been a or b. A decoder is a function, so it must pick one, and then the other letter is lost. A function that repeats an image cannot be undone.",
         r"$h(a) = h(b) = 1$."),
    ],
    equations=[r"decoding after coding returns the letter"],
    examples=NONE,
    pauses=[("0:40", r"Write the decoder for the first code.", r"$1 \to a$, $2 \to b$, $3 \to c$"),
            ("2:10", r"Under the second code, which letters could the number $1$ have come from?", r"$a$ or $b$")],
    takeaway="To undo a function, every element reached must come from only one input.", minutes=3,
    post_check=[(r"A code sends $p \to 3$, $q \to 1$, $r \to 2$. To which letter does its decoder send $2$?", r"$r$"),
                (r"Can a code with $p \to 4$ and $q \to 4$ be decoded without loss?", "No")],
    summary="Two letter codes show that a function with a shared image cannot be reversed, while a pairing can.")

V405 = video(
    vid="C1-V405", title="Invertible functions", concept="Definition of an invertible function and its inverse", pages="12",
    objective="State the definition of an invertible function and verify a proposed inverse.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", r"The identity function on a set sends every element to itself. We call it I with the set as a label.",
         r"$I_X(x) = x$ for all $x \in X$; $I_Y(y) = y$ for all $y \in Y$."),
        ("0:50-1:40", r"A function f from X to Y is invertible if there is a function g from Y back to X with g circle f equal to I X and f circle g equal to I Y. Then g is called the inverse of f, written f with a raised minus one.",
         r"$g \circ f = I_X$ and $f \circ g = I_Y$; $g = f^{-1}$."),
        ("1:40-2:30", r"Here f sends a to two, b to three and c to one. We want g from the numbers back to the letters.",
         r"$f(a) = 2$, $f(b) = 3$, $f(c) = 1$."),
        ("2:30-3:20", r"Turn every arrow round: g of one is c, g of two is a, g of three is b. Going out and back returns each letter.",
         r"$g(1) = c$, $g(2) = a$, $g(3) = b$; $g(f(a)) = a$, $g(f(b)) = b$, $g(f(c)) = c$."),
        ("3:20-4:00", r"Check the other order as well: going from a number to its letter and out again returns the number. Both equations hold, so g is the inverse of f.",
         r"$f(g(1)) = 1$, $f(g(2)) = 2$, $f(g(3)) = 3$."),
    ],
    equations=[r"$g \circ f = I_X$", r"$f \circ g = I_Y$"],
    examples=NONE,
    pauses=[("2:30", r"Define $g(1)$, $g(2)$ and $g(3)$ so that $g \circ f = I_X$.", r"$g(1) = c$, $g(2) = a$, $g(3) = b$")],
    takeaway="An inverse must satisfy two equations, one on X and one on Y.", minutes=4,
    post_check=[(r"$f : \{1, 2, 3\} \to \{x, y, z\}$ has $f(1) = y$, $f(2) = z$, $f(3) = x$. Find $f^{-1}(z)$.", r"$2$"),
                (r"$f : \{1, 2, 3\} \to \{x, y, z\}$ has $f(1) = y$, $f(2) = z$, $f(3) = x$, and $g$ is its inverse. What is $g(y)$?", r"$1$")],
    summary="The identity functions and the definition of an invertible function are introduced and an inverse is built and checked for a finite function.")

V406 = video(
    vid="C1-V406", title="Invertible means one-one and onto", concept="Why invertibility is equivalent to being bijective", pages="12",
    objective="Justify both directions of the link between invertibility and being one-one and onto.",
    category=PROOF,
    scenes=[
        ("0:00-0:40", r"A function is invertible exactly when it is one-one and onto. This is stated without a printed proof, so here is the reason, taken from the definitions.",
         r"invertible $\iff$ one-one and onto."),
        ("0:40-1:10", r"Suppose f has an inverse g, and two inputs have the same image. Think about applying g to both sides.",
         r"$f(x_1) = f(x_2)$."),
        ("1:10-2:00", r"Since g circle f is the identity, applying g gives x one equals x two. So f is one-one. For onto, take y and ask for a pre-image.",
         r"$g(f(x_1)) = g(f(x_2)) \Rightarrow x_1 = x_2$."),
        ("2:00-2:50", r"The element g of y lies in X, and f sends it to y, because f circle g is the identity. So f is onto.",
         r"$x = g(y)$, $f(g(y)) = y$."),
        ("2:50-3:30", r"Conversely, let f be one-one and onto. Each y has at least one pre-image and at most one. Define g of y to be that element. Then both equations hold.",
         r"$g(y) =$ the only $x$ with $f(x) = y$."),
        ("3:30-4:00", r"So to prove that a function is invertible, it is enough to prove it one-one and onto, even when we do not want the inverse itself.",
         r"$\{1,2,3,4\} \to \{1,2,3,4\}$: values $3, 1, 4, 2$, all different."),
    ],
    equations=[r"$g(f(x)) = x$", r"$f(g(y)) = y$"],
    examples=NONE,
    pauses=[("1:10", r"Apply $g$ to both sides of $f(x_1) = f(x_2)$. What do you get?", r"$x_1 = x_2$"),
            ("2:00", r"For a given $y \in Y$, which element of $X$ is sent to $y$?", r"$g(y)$")],
    takeaway="An inverse forces one-one and onto, and one-one with onto lets us define an inverse.", minutes=4,
    post_check=[(r"Is $f : \{1, 2, 3\} \to \{1, 2, 3, 4\}$, $f(n) = n$, invertible?", "No"),
                (r"Is $f : \mathbb{Z} \to \mathbb{Z}$, $f(n) = n - 9$, invertible?", "Yes")],
    summary="Both directions of the equivalence between invertible and one-one and onto are justified from the definitions.")

V407 = video(
    vid="C1-V407", title="Finding an inverse", concept="Solving y equals f of x to build the inverse", pages="12 to 13",
    objective="Find the inverse of a function by solving for the input and verify both compositions.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:40", r"To find an inverse, start on the output side. Take f of x equal to seven x minus two on the reals, and any real number y.",
         r"$f : \mathbb{R} \to \mathbb{R}$, $f(x) = 7x - 2$."),
        ("0:40-1:30", r"Ask which input produced y. That means solving y equals seven x minus two for x.",
         r"$y = 7x - 2$."),
        ("1:30-2:20", r"We get x equals y plus two, divided by seven. This is a real number for every real y, so we may define g of y by it.",
         r"$g(y) = \frac{y+2}{7}$."),
        ("2:20-3:20", r"Now verify. Compose in one order and then in the other. Work out g of f of x yourself first.",
         r"$g(f(x))$ and $f(g(y))$."),
        ("3:20-4:00", r"g of f of x is x and f of g of y is y. So g is the inverse. Notice how it undoes the steps in reverse order: add two, then divide by seven.",
         r"$g(f(x)) = \frac{7x - 2 + 2}{7} = x$, $f(g(y)) = y$."),
    ],
    equations=[r"$f^{-1}(y) = \frac{y+2}{7}$"],
    examples=NONE,
    pauses=[("1:30", r"Solve $y = 7x - 2$ for $x$.", r"$x = \frac{y + 2}{7}$"),
            ("3:20", r"Simplify $g(f(x))$.", r"$x$")],
    takeaway="Solve y = f(x), check that the solution lies in the domain, then verify both compositions.", minutes=4,
    post_check=[(r"For $f(x) = 3x + 8$ on $\mathbb{R}$, find $f^{-1}(y)$.", r"$\frac{y - 8}{3}$"),
                (r"For $f(x) = \frac{x}{5} - 1$ on $\mathbb{R}$, find $f^{-1}(2)$.", r"$15$")],
    summary="The inverse of a linear function is found by solving for the input and is verified through both compositions.")

V408 = video(
    vid="C1-V408", title="Look back at composition and inverse", concept="Three common mistakes about composition and inverses", pages="12 to 13",
    objective="Correct three common mistakes about composition and inverse functions with counter-examples.",
    category=RECAP,
    scenes=[
        ("0:00-0:50", r"Mistake one: g circle f and f circle g are the same. Test it with f adding one and g doubling.",
         r"$f(x) = x + 1$, $g(x) = 2x$ on $\mathbb{R}$."),
        ("0:50-1:30", r"The first gives two x plus two, the second two x plus one. They differ at every x.",
         r"$g \circ f(x) = 2x + 2$, $f \circ g(x) = 2x + 1$."),
        ("1:30-2:30", r"Mistake two: one equation, g circle f equals the identity, is enough. Let f send one to a and two to b inside the set a, b, c, and let g send a to one, b to two and c to two.",
         r"$f(1) = a$, $f(2) = b$; $g(a) = 1$, $g(b) = 2$, $g(c) = 2$."),
        ("2:30-3:10", r"Going out and back returns one and two. But starting at c, g gives two and f gives b, not c. The second equation fails, so g is not an inverse.",
         r"$g \circ f = I_X$, but $f(g(c)) = b \neq c$."),
        ("3:10-4:10", r"Mistake three: the inverse of f is one divided by f. Take f of x equal to two x plus five and look for the function that undoes it.",
         r"$f(x) = 2x + 5$."),
        ("4:10-5:00", r"The inverse subtracts five and halves. The reciprocal of f is a different function altogether.",
         r"$f^{-1}(y) = \frac{y-5}{2} \neq \frac{1}{2y+5}$."),
    ],
    equations=[r"$f^{-1}(y) = \frac{y - 5}{2}$"],
    examples=NONE,
    pauses=[("0:50", r"Compute $g \circ f(x)$ and $f \circ g(x)$.", r"$2x + 2$ and $2x + 1$"),
            ("2:30", r"Compute $f(g(c))$.", r"$b$"),
            ("4:10", r"Solve $y = 2x + 5$ for $x$.", r"$x = \frac{y - 5}{2}$")],
    takeaway="Order matters, an inverse needs two equations, and the raised minus one does not mean a reciprocal.", minutes=5,
    post_check=[(r"For $f(x) = x - 4$ and $g(x) = 5x$, find $g \circ f(6)$.", r"$10$"),
                (r"For $f(x) = 4x$ on $\mathbb{R}$, find $f^{-1}(2)$.", r"$\frac{1}{2}$")],
    summary="Three frequent mistakes about composition and inverse functions are corrected with counter-examples.")

# =========================================================================================== question videos
V451 = video(
    vid="C1-V451", title="Composing two functions on finite sets", concept="Example 15", pages="12",
    objective="Find the composite of two functions given by lists of values.", category=SOLVED,
    scenes=[
        ("0:00-0:35", r"f goes from two, three, four, five to three, four, five, nine, and g goes from three, four, five, nine to seven, eleven, fifteen. f of two is three, f of three is four, and f of four and f of five are five. g of three and g of four are seven, while g of five and g of nine are eleven. Find g circle f. Pause and try it.",
         r"$f : \{2,3,4,5\} \to \{3,4,5,9\}$, $g : \{3,4,5,9\} \to \{7,11,15\}$; $f(2)=3$, $f(3)=4$, $f(4)=f(5)=5$; $g(3)=g(4)=7$, $g(5)=g(9)=11$."),
        ("0:35-1:10", r"f acts first. Two goes to three, and g sends three to seven. Three goes to four, and g sends four to seven.",
         r"$g \circ f(2) = g(3) = 7$, $g \circ f(3) = g(4) = 7$."),
        ("1:10-2:00", r"Four and five both go to five under f, and g sends five to eleven.",
         r"$g \circ f(4) = g(5) = 11$, $g \circ f(5) = g(5) = 11$."),
        ("2:00-2:30", r"So g circle f is a function from the first set to seven, eleven, fifteen, with two and three going to seven, and four and five going to eleven.",
         r"$g \circ f = \{(2,7), (3,7), (4,11), (5,11)\}$."),
    ],
    equations=[r"$g \circ f(x) = g(f(x))$"],
    examples=["Example 15"],
    pauses=[("0:35", r"For $g \circ f(2)$, which function acts first, and what is the result?", r"$f$ first: $g(f(2)) = g(3) = 7$"),
            ("1:10", r"Now find $g \circ f(4)$ and $g \circ f(5)$.", r"$11$ and $11$")],
    takeaway="Feed each input to f, then feed the result to g.", minutes=2.5,
    post_check=[(r"If $f(2)$ were $9$, with the same $g$, what would $g \circ f(2)$ be?", r"$11$"),
                (r"Is the function $g \circ f$ found here one-one?", "No")],
    summary="The composite of two functions on small sets of numbers is found element by element.")

V452 = video(
    vid="C1-V452", title="Cosine and a square in both orders", concept="Example 16", pages="12",
    objective="Find both composites of cosine and a quadratic and show that they differ.", category=SOLVED,
    scenes=[
        ("0:00-0:35", r"f and g go from the reals to the reals, with f of x equal to cos x and g of x equal to three x squared. Find g circle f and f circle g, and show that they are not equal. Pause and try it.",
         r"$f(x) = \cos x$, $g(x) = 3x^2$."),
        ("0:35-1:30", r"For g circle f, cosine acts first. Then g squares that value and multiplies by three.",
         r"$g \circ f(x) = g(\cos x) = 3(\cos x)^2 = 3\cos^2 x$."),
        ("1:30-2:20", r"For f circle g, the squaring comes first and the cosine is taken of the whole result.",
         r"$f \circ g(x) = f(3x^2) = \cos(3x^2)$."),
        ("2:20-3:00", r"To prove two functions different, find one input where the values differ. Try x equal to zero.",
         r"Compare at $x = 0$."),
        ("3:00-3:30", r"The first gives three times one, which is three. The second gives cos of zero, which is one. So g circle f is not equal to f circle g.",
         r"$3\cos^2 0 = 3$, $\cos 0 = 1$, $3 \neq 1$; $g \circ f \neq f \circ g$."),
    ],
    equations=[r"$g \circ f(x) = 3\cos^2 x$", r"$f \circ g(x) = \cos(3x^2)$"],
    examples=["Example 16"],
    pauses=[("0:35", r"Write $g \circ f(x)$ as $g$ of something and simplify.", r"$g(\cos x) = 3\cos^2 x$"),
            ("1:30", r"Now find $f \circ g(x)$.", r"$\cos(3x^2)$"),
            ("3:00", r"Evaluate both composites at $x = 0$.", r"$3$ and $1$")],
    takeaway="The inner function goes in whole, and one input with different values settles inequality.", minutes=3.5,
    post_check=[(r"For $f(x) = \sin x$ and $g(x) = 5x^2$, find $g \circ f(x)$.", r"$5\sin^2 x$"),
                (r"For $f(x) = \sin x$ and $g(x) = 5x^2$, find $f \circ g(0)$.", r"$0$")],
    summary="Both composites of cosine and a quadratic are written down and shown to differ at zero.")

V453 = video(
    vid="C1-V453", title="An inverse on a chosen co-domain", concept="Example 17", pages="12 to 13",
    objective="Show that a linear function onto its range is invertible and find the inverse.", category=SOLVED,
    scenes=[
        ("0:00-0:35", r"f goes from the natural numbers to Y, with f of x equal to four x plus three. Y is the set of natural numbers y that equal four x plus three for some natural number x. Show that f is invertible and find the inverse. Pause and try it.",
         r"$f : \mathbb{N} \to Y$, $f(x) = 4x + 3$, $Y = \{y \in \mathbb{N} : y = 4x + 3 \text{ for some } x \in \mathbb{N}\}$."),
        ("0:35-1:30", r"Take an arbitrary element y of Y. By the definition of Y, y equals four x plus three for some natural x. So x equals y minus three, divided by four. Use this to define g from Y to the naturals.",
         r"$x = \frac{y-3}{4}$; $g : Y \to \mathbb{N}$, $g(y) = \frac{y-3}{4}$."),
        ("1:30-2:30", r"Compose first one way. g of f of x is g of four x plus three. Subtract three and divide by four, and x comes back.",
         r"$g \circ f(x) = g(4x+3) = \frac{4x + 3 - 3}{4} = x$."),
        ("2:30-3:20", r"Now the other way. f of g of y is four times y minus three over four, plus three. That is y.",
         r"$f \circ g(y) = f\left(\frac{y-3}{4}\right) = \frac{4(y-3)}{4} + 3 = y$."),
        ("3:20-4:00", r"So g circle f is the identity on the naturals and f circle g is the identity on Y. Hence f is invertible and g is its inverse.",
         r"$g \circ f = I_{\mathbb{N}}$, $f \circ g = I_Y$, $f^{-1}(y) = \frac{y-3}{4}$."),
    ],
    equations=[r"$g(y) = \frac{y - 3}{4}$"],
    examples=["Example 17"],
    pauses=[("0:35", "What must you produce to show that f is invertible, and which two equations must it satisfy?", r"A function $g : Y \to \mathbb{N}$ with $g \circ f = I_{\mathbb{N}}$ and $f \circ g = I_Y$."),
            ("1:30", r"Compute $g(f(x))$.", r"$x$"),
            ("2:30", r"Compute $f(g(y))$.", r"$y$")],
    takeaway="Choosing the co-domain as the set of values makes the rule invertible.", minutes=4,
    post_check=[(r"$f : \mathbb{N} \to Y$ with $f(x) = 6x + 1$, where $Y$ is the range of this rule. Give $f^{-1}(y)$.", r"$\frac{y - 1}{6}$"),
                (r"For $f(x) = 4x + 3$ from $\mathbb{N}$ onto its range, find $f^{-1}(31)$.", r"$7$")],
    summary="A linear function from the natural numbers onto its range is proved invertible by constructing its inverse and checking both compositions.")

# =========================================================================================== diagrams
D_EG15 = diagram(
    title="Following the arrows through two functions",
    description=r"Three ovals with the arrows of $f$ and of $g$, showing that $2$ and $3$ end at $7$ while $4$ and $5$ end at $11$.",
    spec=r"Three tall ovals in a row. Left oval lists 2, 3, 4, 5; middle oval lists 3, 4, 5, 9; right oval lists 7, 11, 15. Blue #0072B2 arrows labelled f: 2 to 3, 3 to 4, 4 to 5, 5 to 5. Orange #E69F00 arrows labelled g: 3 to 7, 4 to 7, 5 to 11, 9 to 11. The element 15 receives no arrow.",
    alt="Arrow diagram of the two functions applied one after the other.",
    checks=["No arrow of f ends at 9.", "Two arrows of f end at 5.", "No arrow ends at 15."],
    labels=["f", "g", "2", "3", "4", "5", "9", "7", "11", "15"],
    reason="An arrow diagram lets each composite value be read along a path; the solution is complete in text.",
    reason_codes=["ARROW_MAP"], diagram_type="arrow_map")

# =========================================================================================== questions
EG = [
    q(qid="eg15", kind="example", page=12, level="easy", video=V451, s_diagram=D_EG15,
      question=r"Let $f : \{2, 3, 4, 5\} \to \{3, 4, 5, 9\}$ and $g : \{3, 4, 5, 9\} \to \{7, 11, 15\}$ be functions defined as $f(2) = 3$, $f(3) = 4$, $f(4) = f(5) = 5$ and $g(3) = g(4) = 7$ and $g(5) = g(9) = 11$. Find $g \circ f$.",
      steps=[r"$g \circ f(2) = g(f(2)) = g(3) = 7$.",
             r"$g \circ f(3) = g(f(3)) = g(4) = 7$.",
             r"$g \circ f(4) = g(f(4)) = g(5) = 11$.",
             r"$g \circ f(5) = g(f(5)) = g(5) = 11$."],
      answer=r"$g \circ f : \{2, 3, 4, 5\} \to \{7, 11, 15\}$ with $g \circ f(2) = g \circ f(3) = 7$ and $g \circ f(4) = g \circ f(5) = 11$.",
      verify=["(lambda F, G: [G[F[k]] for k in (2, 3, 4, 5)] == [7, 7, 11, 11])({2: 3, 3: 4, 4: 5, 5: 5}, {3: 7, 4: 7, 5: 11, 9: 11})"]),
    q(qid="eg16", kind="example", page=12, level="medium", video=V452,
      question=r"Find $g \circ f$ and $f \circ g$, if $f : \mathbb{R} \to \mathbb{R}$ and $g : \mathbb{R} \to \mathbb{R}$ are given by $f(x) = \cos x$ and $g(x) = 3x^2$. Show that $g \circ f \neq f \circ g$.",
      steps=[r"$g \circ f(x) = g(f(x)) = g(\cos x) = 3(\cos x)^2 = 3\cos^2 x$.",
             r"$f \circ g(x) = f(g(x)) = f(3x^2) = \cos(3x^2)$.",
             r"At $x = 0$: $3\cos^2 0 = 3$ while $\cos 0 = 1$, so $3\cos^2 x \neq \cos 3x^2$ for $x = 0$.",
             r"Hence $g \circ f \neq f \circ g$."],
      answer=r"$g \circ f(x) = 3\cos^2 x$ and $f \circ g(x) = \cos(3x^2)$, so $g \circ f \neq f \circ g$.",
      verify=["eq((3*x**2).subs(x, cos(x)), 3*cos(x)**2)", "eq(cos(x).subs(x, 3*x**2), cos(3*x**2))",
              "3*cos(0)**2 == 3 and cos(3*0**2) == 1"]),
    q(qid="eg17", kind="example", page=12, level="medium", video=V453,
      question=r"Let $f : \mathbb{N} \to Y$ be a function defined as $f(x) = 4x + 3$, where, $Y = \{y \in \mathbb{N} : y = 4x + 3 \text{ for some } x \in \mathbb{N}\}$. Show that $f$ is invertible. Find the inverse.",
      steps=[r"Consider an arbitrary element $y$ of $Y$. By the definition of $Y$, $y = 4x + 3$ for some $x$ in the domain $\mathbb{N}$. This shows that $x = \frac{(y - 3)}{4}$.",
             r"Define $g : Y \to \mathbb{N}$ by $g(y) = \frac{(y - 3)}{4}$.",
             r"Now $g \circ f(x) = g(f(x)) = g(4x + 3) = \frac{(4x + 3 - 3)}{4} = x$.",
             r"Also $f \circ g(y) = f(g(y)) = f\left(\frac{y - 3}{4}\right) = \frac{4(y - 3)}{4} + 3 = y - 3 + 3 = y$.",
             r"So $g \circ f = I_{\mathbb{N}}$ and $f \circ g = I_Y$. Hence $f$ is invertible and $g$ is the inverse of $f$."],
      answer=r"$f$ is invertible, with $f^{-1} = g : Y \to \mathbb{N}$, $g(y) = \frac{y - 3}{4}$.",
      verify=["eq(((4*x + 3) - 3)/4, x)", "eq(4*((y - 3)/4) + 3, y)"]),
]

# =========================================================================================== teaching cards
C_ROW = concept(
    name="Two Functions in a Row", role="explore", pages="12",
    key_terms=["succession", "composite rule"], refs=["Illustration: picture of a composition"],
    objective="Trace an element through two functions applied in succession.", bloom="Understand",
    videos=[V401], diagrams=[I_CHAIN],
    blocks=[
        ("hook", r"A shop first takes $50$ rupees off a price and then adds a service charge of one tenth of the reduced price. A customer meets two rules, one after the other. Can the two be replaced by a single rule?"),
        ("explore", r"Let $x$ be the price in rupees, $f(x) = x - 50$ and $g(x) = \frac{11x}{10}$. Find the final amount for $x = 500$. Then write one formula that gives the final amount for any $x$ above $50$."),
        ("text", r"Picture three sets $A$, $B$ and $C$. The function $f$ carries an element $x$ of $A$ to $f(x)$ in $B$. The function $g$ then carries $f(x)$ to $g(f(x))$ in $C$. One arrow from $A$ straight to $C$ does both jobs. That arrow is the composition of the two functions."),
        ("predict", r"Does adding the service charge first and taking off $50$ afterwards give the same amount for $x = 500$? Check: no. It gives $550 - 50 = 500$ instead of $495$."),
    ])

C_COMP = concept(
    name="Composition of Two Functions", role="formalise", pages="12",
    key_terms=["composition", "domain", "co-domain"], refs=["Definition 8"],
    objective="State the definition of composition and compute composites of functions on finite sets.",
    bloom="Apply", videos=[V402], diagrams=[I_COMPFIN],
    blocks=[
        ("definition", r"Let $f : A \to B$ and $g : B \to C$ be two functions. Then the composition of $f$ and $g$, denoted by $g \circ f$, is defined as the function $g \circ f : A \to C$ given by $g \circ f(x) = g(f(x))$, for all $x \in A$."),
        ("text", r"Read $g \circ f$ from the inside: $f$ acts first and $g$ acts second. The output of $f$ must be an acceptable input of $g$, which is why the co-domain of $f$ is the domain of $g$."),
        ("teaching_example", L(r"Let $f : \{1, 2, 3\} \to \{p, q, r\}$ with $f(1) = q$, $f(2) = q$, $f(3) = r$, and $g : \{p, q, r\} \to \{10, 20\}$ with $g(p) = 10$, $g(q) = 20$, $g(r) = 10$.",
                               r"Then $g \circ f(1) = g(q) = 20$, $g \circ f(2) = g(q) = 20$ and $g \circ f(3) = g(r) = 10$.")),
        ("note", r"The value $g(p)$ is never used, because $p$ is not a value of $f$. Only values of $f$ are passed on to $g$."),
        ("explore", r"Now open the tool Composite Function Target Builder. Predict what changing the order of two functions does, probe both orders, then build chains of functions that hit a target."),
    ])

C_ORDER = concept(
    name="Which Function Acts First", role="apply", pages="12",
    key_terms=["order of composition", "substitution"],
    objective="Compute both composites of two real functions and decide whether they are equal.",
    bloom="Analyse", videos=[V403], diagrams=[I_ORDER],
    blocks=[
        ("text", r"For rules given by formulas, put the whole expression $f(x)$ wherever the variable appears in $g$, using brackets."),
        ("teaching_example", L(r"Let $f, g : \mathbb{R} \to \mathbb{R}$ with $f(x) = x - 5$ and $g(x) = x^2 + 2x$.",
                               r"$g \circ f(x) = g(x - 5) = (x - 5)^2 + 2(x - 5) = x^2 - 8x + 15$.",
                               r"$f \circ g(x) = f(x^2 + 2x) = x^2 + 2x - 5$.")),
        ("text", r"These are different functions. To prove that two functions with the same domain and co-domain differ, one input with different values is enough: at $x = 0$ the values are $15$ and $-5$."),
        ("note", r"One composite may exist without the other. For $g \circ f$ the co-domain of $f$ must be the domain of $g$; for $f \circ g$ the co-domain of $g$ must be the domain of $f$."),
        ("teaching_example", L(r"Complete for $u, v : \mathbb{R} \to \mathbb{R}$ with $u(x) = 4x - 1$ and $v(x) = \sin x$.",
                               r"Step 1: $v \circ u(x) = v$( ____ ) $=$ ____ .",
                               r"Step 2: $u \circ v(x) = u$( ____ ) $=$ ____ .",
                               r"Step 3: compare the two values at $x = 0$.",
                               r"Check yourself: $v(4x - 1) = \sin(4x - 1)$ and $u(\sin x) = 4\sin x - 1$. At $x = 0$ they are $\sin(-1)$ and $-1$, which differ.")),
    ])

C_UNDO = concept(
    name="Can a Function Be Undone?", role="explore", pages="12",
    key_terms=["reversing a function", "decoding"],
    objective="Predict which functions on small finite sets can be reversed.", bloom="Understand",
    videos=[V404], diagrams=[I_CODES],
    blocks=[
        ("explore", L(r"Two codes replace the letters $a$, $b$, $c$ by numbers.",
                      r"Code $f$: $a \to 1$, $b \to 2$, $c \to 3$.",
                      r"Code $h$: $a \to 1$, $b \to 1$, $c \to 3$.",
                      r"For each code, try to write a decoding function that sends numbers back to letters, so that coding and then decoding returns the original letter.")),
        ("predict", r"Which of the two codes can be undone? Check: only $f$. Under $h$ the number $1$ may have come from $a$ or from $b$, and one decoding function cannot recover both."),
        ("text", r"Reversing a function means finding a second function that returns every element to where it started. The next card makes this exact, and asks for the return journey to work in both directions."),
    ])

C_INV = concept(
    name="Invertible Functions and the Inverse", role="formalise", pages="12",
    key_terms=["invertible", "inverse", "identity function"], refs=["Definition 9"],
    objective="State the definition of an invertible function and verify that a given function is the inverse.",
    bloom="Apply", videos=[V405], diagrams=[I_INVERSE],
    blocks=[
        ("definition", r"A function $f : X \to Y$ is defined to be invertible, if there exists a function $g : Y \to X$ such that $g \circ f = I_X$ and $f \circ g = I_Y$. The function $g$ is called the inverse of $f$ and is denoted by $f^{-1}$."),
        ("text", L(r"$I_X$ is the identity function on $X$, so $I_X(x) = x$; similarly $I_Y(y) = y$.",
                   r"The two conditions therefore read: $g(f(x)) = x$ for every $x \in X$, and $f(g(y)) = y$ for every $y \in Y$.")),
        ("text", r"Both conditions are required: $g$ undoes $f$, and $f$ undoes $g$. The inverse goes the opposite way, from $Y$ back to $X$. The raised $-1$ in $f^{-1}$ names this function; it is not a power."),
        ("teaching_example", L(r"Let $f : \{a, b, c\} \to \{1, 2, 3\}$ with $f(a) = 2$, $f(b) = 3$, $f(c) = 1$. Define $g : \{1, 2, 3\} \to \{a, b, c\}$ by $g(1) = c$, $g(2) = a$, $g(3) = b$.",
                               r"Then $g(f(a)) = g(2) = a$, $g(f(b)) = b$, $g(f(c)) = c$, so $g \circ f = I_X$.",
                               r"Also $f(g(1)) = f(c) = 1$, $f(g(2)) = 2$, $f(g(3)) = 3$, so $f \circ g = I_Y$. Hence $f^{-1} = g$.")),
        ("explore", r"Now open the tool Build the Return Map. Draw arrows back for several functions, test $g \circ f$ and $f \circ g$ separately, and look for what stops a return map from working."),
    ])

C_IFF = concept(
    name="Invertible Means One-One and Onto", role="derive", pages="12",
    key_terms=["invertible", "one-one", "onto"], refs=["P: invertible exactly when one-one and onto"],
    objective="Justify that a function is invertible exactly when it is one-one and onto.",
    bloom="Analyse", videos=[V406], diagrams=[I_IFF],
    blocks=[
        ("theorem", r"If $f$ is invertible, then $f$ must be one-one and onto; and conversely, if $f$ is one-one and onto, then $f$ must be invertible."),
        ("proof", L(r"Reason for the first part (added here; the statement is given without a printed proof). Let $f : X \to Y$ be invertible with inverse $g$.",
                    r"One-one: if $f(x_1) = f(x_2)$, apply $g$ to get $g(f(x_1)) = g(f(x_2))$. Since $g \circ f = I_X$, this says $x_1 = x_2$.",
                    r"Onto: take $y \in Y$ and put $x = g(y)$, an element of $X$. Since $f \circ g = I_Y$, we get $f(x) = f(g(y)) = y$.")),
        ("proof", L(r"Reason for the converse (added here). Let $f$ be one-one and onto.",
                    r"For each $y \in Y$ there is at least one $x$ with $f(x) = y$ (onto) and at most one (one-one). So letting $g(y)$ be that $x$ defines a function $g : Y \to X$.",
                    r"By this choice $f(g(y)) = y$. Also $g(f(x))$ is the element sent to $f(x)$, which is $x$ itself. So $g$ is the inverse of $f$.")),
        ("text", r"This fact helps greatly: to prove that a function is invertible, it is enough to show that it is one-one and onto, specially when the actual inverse is not to be determined."),
        ("teaching_example", r"Let $f : \{1, 2, 3, 4\} \to \{1, 2, 3, 4\}$, where $f(n)$ is the remainder when $3n$ is divided by $5$. The values are $3$, $1$, $4$, $2$. They are all different, so $f$ is one-one, and on a finite set mapped to itself it is then onto. Hence $f$ is invertible."),
    ])

C_FINDINV = concept(
    name="Finding the Inverse", role="apply", pages="12 to 13",
    key_terms=["inverse", "solving for the input"],
    objective="Find the inverse of a function by solving for the input and verify both compositions.",
    bloom="Apply", videos=[V407], diagrams=[I_FIND],
    blocks=[
        ("text", L(r"A method for a rule $f : X \to Y$:",
                   r"Take an arbitrary $y \in Y$ and solve $y = f(x)$ for $x$.",
                   r"Check that this $x$ lies in $X$, and define $g(y)$ to be it.",
                   r"Verify that $g(f(x)) = x$ and $f(g(y)) = y$.")),
        ("teaching_example", L(r"Let $f : \mathbb{R} \to \mathbb{R}$, $f(x) = 7x - 2$. From $y = 7x - 2$ we get $x = \frac{y + 2}{7}$. Define $g(y) = \frac{y + 2}{7}$.",
                               r"Then $g(f(x)) = \frac{7x - 2 + 2}{7} = x$ and $f(g(y)) = 7 \cdot \frac{y + 2}{7} - 2 = y$.",
                               r"So $f^{-1}(y) = \frac{y + 2}{7}$.")),
        ("teaching_example", L(r"Complete for $q(x) = x^2 + 5$, from the real numbers $x \geq 0$ to the real numbers $y \geq 5$.",
                               r"Step 1: $y = x^2 + 5$ gives $x^2 =$ ____ .",
                               r"Step 2: since $x \geq 0$, $x =$ ____ .",
                               r"Step 3: define $g(y)$ by Step 2 and work out $g(q(x))$ and $q(g(y))$.",
                               r"Check yourself: $x^2 = y - 5$ and $x = \sqrt{y - 5}$; then $g(q(x)) = \sqrt{x^2} = x$ because $x \geq 0$, and $q(g(y)) = y$.")),
        ("note", r"If for some $y$ in the co-domain the equation $y = f(x)$ has no solution in the domain, or more than one, then $f$ is not invertible."),
    ])

C_LOOK = concept(
    name="Look Back: Composition and Inverse", role="reflect", pages="12 to 13",
    key_terms=["composition", "inverse"], misconceptions=["MC9", "MC10", "MC11"],
    videos=[V408], diagrams=[I_LOOK],
    blocks=[
        ("summary", L(r"For $f : A \to B$ and $g : B \to C$, the composition $g \circ f : A \to C$ is $g \circ f(x) = g(f(x))$.",
                      r"$f : X \to Y$ is invertible if some $g : Y \to X$ has $g \circ f = I_X$ and $f \circ g = I_Y$; then $g = f^{-1}$.",
                      r"A function is invertible exactly when it is one-one and onto.",
                      r"To find an inverse, solve $y = f(x)$ for $x$ and verify both compositions.")),
        ("watch_for", L(r"Mistake: $g \circ f$ and $f \circ g$ are the same function.",
                        r"Counter-example: for $f(x) = x + 1$ and $g(x) = 2x$ on $\mathbb{R}$, $g \circ f(x) = 2x + 2$ while $f \circ g(x) = 2x + 1$.")),
        ("watch_for", L(r"Mistake: the single condition $g \circ f = I_X$ is enough to make $f$ invertible.",
                        r"Counter-example: let $f : \{1, 2\} \to \{a, b, c\}$ with $f(1) = a$, $f(2) = b$, and $g(a) = 1$, $g(b) = 2$, $g(c) = 2$. Then $g \circ f = I_X$, but $f(g(c)) = b \neq c$.")),
        ("watch_for", L(r"Mistake: $f^{-1}(x)$ means $\frac{1}{f(x)}$.",
                        r"Counter-example: for $f(x) = 2x + 5$ on $\mathbb{R}$, $f^{-1}(y) = \frac{y - 5}{2}$, which is not $\frac{1}{2y + 5}$.")),
        ("checklist", L(r"I can compute $g \circ f$ and $f \circ g$ and say when each exists.",
                        r"I can state when a function is invertible and check a proposed inverse.",
                        r"I can prove invertibility through one-one and onto.",
                        r"I can find an inverse by solving $y = f(x)$.")),
    ])

TOPICS = [
    topic(name="Composing Two Functions", sections=["1.4"],
          summary="Two functions applied in succession, the definition of composition and the effect of changing the order.",
          objective="Form the composition of two functions and read the order in which they act.",
          concepts=[C_ROW, C_COMP, C_ORDER]),
    qtopic(group="Example", qids=["eg15", "eg16"],
           summary="Composites of functions on finite sets and of two real functions."),
    topic(name="Invertible Functions and the Inverse", sections=["1.4"],
          summary="When a function can be undone, the definition of the inverse, the one-one and onto test and how to find an inverse.",
          objective="Decide whether a function is invertible and find its inverse.",
          concepts=[C_UNDO, C_INV, C_IFF, C_FINDINV]),
    qtopic(group="Example", qids=["eg17"], summary="Proving a function invertible and finding its inverse."),
    topic(name="Look Back: Composition", sections=["1.4"],
          summary="Key ideas on composition and inverses, three common mistakes with counter-examples, and a self check.",
          objective="Summarise composition and invertibility and correct common mistakes about them.",
          concepts=[C_LOOK]),
]

ALGEBRA = "TEXT_SUFFICIENT: the rules are given as formulas and the working is algebraic."

MODULE = module(
    mid="M4", title="Composition and Invertible Functions", short="Composition", sections="1.4", pages="12 to 13",
    summary="Two functions with matching sets combine into a composition. A function that can be undone in both directions is invertible, which happens exactly when it is one-one and onto, and its inverse is found by solving for the input.",
    objectives=[
        "Define and compute the composition of two functions.",
        "Recognise that the order of composition matters.",
        "Define an invertible function and its inverse, and relate invertibility to being one-one and onto.",
        "Show that a function is invertible and find its inverse.",
    ],
    success=[
        "I can compute a composition from lists of values and from formulas.",
        "I can show with one input that two composites differ.",
        "I can verify both conditions for an inverse.",
        "I can find the inverse of a function and state its domain and co-domain.",
    ],
    minutes=90,
    recall=[
        (r"When is a function $f : X \to Y$ one-one?", r"When $f(x_1) = f(x_2)$ implies $x_1 = x_2$.", "previous module"),
        (r"When is a function $f : X \to Y$ onto?", r"When every $y \in Y$ is the image of some $x \in X$, that is, the range is $Y$.", "previous module"),
        (r"If $p(t) = t^2 - 4t$, what is $p(a + 1)$?", r"$a^2 - 2a - 3$", "Class 11"),
    ],
    progression={
        "Hook": ("A discount followed by a service charge: can two rules be replaced by one?", "Card 'Two Functions in a Row'; video C1-V401"),
        "Recall": ("One-one, onto and substitution into a formula.", "Recall block on the first card"),
        "Explore": ("Students trace values through two rules and try to decode two codes.", "Cards 'Two Functions in a Row' and 'Can a Function Be Undone?'"),
        "Understand": ("The picture of three sets and the order in which functions act.", "Cards 'Two Functions in a Row' and 'Which Function Acts First'"),
        "Formalise": ("Definitions of composition, identity function, invertible function and inverse.", "Videos C1-V402 and C1-V405"),
        "Derive and Prove": ("Why invertible is the same as one-one and onto, with the reason marked as added.", "Video C1-V406"),
        "Apply": ("Computing composites and finding inverses, with partly worked examples.", "Cards 'Which Function Acts First' and 'Finding the Inverse'"),
        "Practise": ("The three solved examples of the section, each attempted before its video.", "Examples 15 to 17"),
        "Challenge": ("Proving invertibility on a co-domain chosen as the set of values and writing the inverse.", "Example 17"),
        "Reflect": ("Key ideas, three mistakes with counter-examples and a checklist.", "Look Back card; video C1-V408"),
    },
    misconceptions=["MC9", "MC10", "MC11"],
    topics=TOPICS,
    questions=EG,
    diagram_decisions={
        "eg15": ("none", "optional", "ARROW_MAP: the arrows let each composite value be read along a path; the working is complete in text."),
        "eg16": ("none", "none", ALGEBRA),
        "eg17": ("none", "none", ALGEBRA),
    },
)
