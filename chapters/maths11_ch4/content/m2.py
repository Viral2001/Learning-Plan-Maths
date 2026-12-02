# -*- coding: utf-8 -*-
from dsl import module, topic, qtopic, concept, q, video, tool15, diagram

# ------------------------------------------------------------------ videos
V201 = video(
    vid="C4-V201",
    title=r"Adding, subtracting and multiplying complex numbers",
    concept=r"Sum, difference and product of two complex numbers",
    pages="77 to 78",
    objective=r"Compute sums, differences and products and justify the product rule from $i^2 = -1$.",
    category="Concept explanation",
    scenes=[
        ("0:00-0:50",
         r"We have new numbers. Now we need to calculate with them. Let $z_1 = a + ib$ and $z_2 = c + id$. For the sum we add the real parts and add the imaginary parts.",
         r"$z_1 + z_2 = (a + c) + i(b + d)$, with $a, c$ underlined in one stroke and $b, d$ in another."),
        ("0:50-1:50",
         r"Try two plus three $i$ with minus six plus five $i$. The real parts give minus four. The imaginary parts give eight.",
         r"$(2 + i3) + (-6 + i5) = (2 - 6) + i(3 + 5) = -4 + i8$."),
        ("1:50-3:00",
         r"To subtract, we add the additive inverse. The negative of $z_2$ changes the sign of both of its parts.",
         r"$z_1 - z_2 = z_1 + (-z_2)$; then $(6 + 3i) - (2 - i) = (6 + 3i) + (-2 + i) = 4 + 4i$."),
        ("3:00-4:40",
         r"For the product, expand as you do with brackets. There are four terms. The last one has $i$ squared, which is minus one, so it moves into the real part with a changed sign.",
         r"Four arrows on $(a + ib)(c + id)$ giving $ac$, $iad$, $ibc$, $i^2 bd$. The last term turns into $-bd$ and slides next to $ac$."),
        ("4:40-6:10",
         r"So the product is $ac - bd$ plus $i$ times $ad + bc$. Try three plus five $i$ times two plus six $i$. We get minus twenty four plus twenty eight $i$.",
         r"$z_1 z_2 = (ac - bd) + i(ad + bc)$, then $(3 + i5)(2 + i6) = -24 + i28$."),
        ("6:10-7:00",
         r"Addition and multiplication are commutative and associative, and multiplication distributes over addition. So you may reorder and expand as usual. Subtraction is not commutative.",
         r"A list of the laws, then $z_1 - z_2$ and $z_2 - z_1$ shown as negatives of each other."),
    ],
    equations=[r"$z_1 + z_2 = (a + c) + i(b + d)$", r"$z_1 - z_2 = z_1 + (-z_2)$",
               r"$z_1 z_2 = (ac - bd) + i(ad + bc)$"],
    examples=["none: concept only"],
    pauses=[
        ("1:00", r"Add $2 + i3$ and $-6 + i5$ yourself.", r"$-4 + 8i$"),
        ("3:10", r"What does the term $(ib)(id)$ become?", r"$i^2 bd = -bd$"),
        ("4:55", r"Multiply $(3 + 5i)(2 + 6i)$ before the video does.", r"$-24 + 28i$"),
    ],
    takeaway=r"Add part by part. Multiply as brackets and replace $i^2$ by $-1$.",
    minutes=7,
    post_check=[
        (r"What is $(1 + 2i) + (4 - 5i)$?", r"$5 - 3i$"),
        (r"What is $(2 + i)(3 - i)$?", r"$7 + i$"),
        (r"True or false: $z_1 - z_2 = z_2 - z_1$ for all complex numbers.", r"False"),
    ],
    summary=r"The video defines the sum, difference and product of two complex numbers, shows why the product rule has $ac - bd$ as its real part and lists the laws that let us calculate as in ordinary algebra.",
)

V202 = video(
    vid="C4-V202",
    title=r"The multiplicative inverse and division",
    concept=r"Multiplicative inverse of a non-zero complex number and the quotient of two complex numbers",
    pages="78 to 79",
    objective=r"Find the inverse of a non-zero complex number and use it to divide.",
    category="Mathematical derivations and proofs",
    scenes=[
        ("0:00-0:40",
         r"Dividing by a complex number means multiplying by its inverse. So we first ask which number multiplied by $a + ib$ gives one.",
         r"$(a + ib)(x + iy) = 1 + i0$ with the unknowns $x, y$ circled."),
        ("0:40-2:10",
         r"Multiply out and equate parts. We get two linear equations. Eliminate $y$ to find $x$, then eliminate $x$ to find $y$. The divisor $a^2 + b^2$ is positive whenever $a$ and $b$ are not both zero.",
         r"$ax - by = 1$ and $bx + ay = 0$; then $x = \frac{a}{a^2 + b^2}$ and $y = \frac{-b}{a^2 + b^2}$."),
        ("2:10-2:50",
         r"A warning. The inverse is not one over $a$ plus one over $ib$. Test $a = b = 1$ and compare.",
         r"$\frac{1}{1 + i} = \frac{1 - i}{2}$ beside $\frac{1}{1} + \frac{1}{i} = 1 - i$, with the second one crossed out."),
        ("2:50-4:20",
         r"Now the quotient. $z_1$ over $z_2$ is $z_1$ times one over $z_2$. Take six plus three $i$ divided by two minus $i$.",
         r"$\frac{6 + 3i}{2 - i} = (6 + 3i)\left(\frac{2}{5} + i\,\frac{1}{5}\right)$."),
        ("4:20-5:20",
         r"Multiply out. We get one fifth of nine plus twelve $i$.",
         r"$\frac{1}{5}\left[12 - 3 + i(6 + 6)\right] = \frac{1}{5}(9 + 12i)$."),
        ("5:20-6:00",
         r"Always check a division by multiplying back. Zero has no inverse, so we never divide by zero.",
         r"$\left(\frac{9}{5} + \frac{12}{5}i\right)(2 - i) = 6 + 3i$ with a tick."),
    ],
    equations=[r"$z^{-1} = \frac{a}{a^2 + b^2} + i\,\frac{-b}{a^2 + b^2}$",
               r"$\frac{z_1}{z_2} = z_1 \cdot \frac{1}{z_2}$"],
    examples=["none: concept only"],
    pauses=[
        ("1:20", r"Solve the two equations for $x$ yourself.", r"$x = \frac{a}{a^2 + b^2}$"),
        ("3:00", r"What is the inverse of $2 - i$?", r"$\frac{2}{5} + \frac{1}{5}i$"),
    ],
    takeaway=r"Every non-zero complex number has an inverse, and division is multiplication by that inverse.",
    minutes=6,
    post_check=[
        (r"What is the multiplicative inverse of $1 + i$?", r"$\frac{1}{2} - \frac{1}{2}i$"),
        (r"Which complex number has no multiplicative inverse?", r"$0 + i0$"),
    ],
    summary=r"The inverse of $a + ib$ is derived by solving for the unknown factor, a common wrong rule is tested, and a quotient is computed and checked by multiplying back.",
)

V203 = video(
    vid="C4-V203",
    title=r"Writing a mixed expression in the form a + ib",
    concept=r"Distributive law and $i^2 = -1$ in a sum of two products",
    pages="83",
    objective=r"Reduce a sum of products to the form $a + ib$.",
    category="Solved examples and problem solving",
    scenes=[
        ("0:00-0:30",
         r"We want three times seven plus seven $i$, plus $i$ times seven plus seven $i$, as one number $a + ib$.",
         r"$3(7 + i7) + i(7 + i7)$ written at the top."),
        ("0:30-1:20",
         r"Use the distributive law on each product. The first gives twenty one plus twenty one $i$. The second gives seven $i$ plus seven $i$ squared.",
         r"Arcs from $3$ and from $i$ to each term; $21 + 21i$ and $7i + 7i^2$."),
        ("1:20-2:10",
         r"Replace $i$ squared by minus one. Then add real parts and imaginary parts.",
         r"$7i + 7i^2 = -7 + 7i$; then $(21 - 7) + (21 + 7)i = 14 + 28i$."),
        ("2:10-3:00",
         r"A quicker view: both brackets are the same, so the expression is three plus $i$ times seven plus seven $i$. The answer agrees.",
         r"$(3 + i)(7 + 7i) = 21 + 21i + 7i - 7 = 14 + 28i$."),
    ],
    equations=[r"$z_1(z_2 + z_3) = z_1 z_2 + z_1 z_3$", r"$i^2 = -1$"],
    examples=["none: concept only"],
    pauses=[("1:20", r"What is $i \times 7i$?", r"$-7$")],
    takeaway=r"Expand with the distributive law, replace $i^2$ by $-1$, then collect the two parts.",
    minutes=3,
    post_check=[
        (r"What is $i(2 + 5i)$?", r"$-5 + 2i$"),
        (r"What is $2(1 + i) + i(1 + i)$?", r"$1 + 3i$"),
    ],
    summary=r"A sum of two products is expanded with the distributive law, reduced using $i^2 = -1$ and checked by a second method that takes out the common bracket.",
)

# ------------------------------------------------------------------ tool
T201 = tool15(
    tid="C4-T201",
    title=r"Complex Operations Step Bench",
    concept=r"Sum, difference, product and quotient of complex numbers",
    pages="77 to 79",
    objective=r"Carry out each of the four operations step by step and check the result.",
    purpose=r"This tool makes each term of a complex number calculation, and the place where $i^2 = -1$ acts, visible.",
    tool_type="Step by step guided solver with instant checking",
    stage="Practise",
    interface=[
        r"Four number steppers for $a, b, c, d$ (integers from $-9$ to $9$) that build $z_1 = a + ib$ and $z_2 = c + id$.",
        r"Operation buttons: add, subtract, multiply, divide.",
        r"Work area with empty boxes for each step. For multiply: four tiles $ac$, $iad$, $ibc$, $i^2 bd$. For divide: boxes for $c^2 + d^2$ and for the two parts of $\frac{1}{z_2}$.",
        r"Result boxes: real part and imaginary part, accepting integers and fractions.",
        r"A button Swap order, which shows $z_2$ combined with $z_1$ beside $z_1$ combined with $z_2$.",
        r"A button Check back: for subtraction it adds $z_2$ to the answer, for division it multiplies the answer by $z_2$.",
        r"A running log of finished calculations.",
    ],
    actions=[
        r"Set $z_1$ and $z_2$ and pick an operation.",
        r"Predict the real part and imaginary part of the answer and lock the prediction.",
        r"Fill the step boxes one line at a time. In multiplication, drag the $i^2 bd$ tile to the real column and choose its sign.",
        r"In division, first build $\frac{1}{z_2}$, then multiply it by $z_1$.",
        r"Press Check back and compare with $z_1$.",
        r"Press Swap order for all four operations and record which results stay the same.",
        r"Set $z_2 = z_1$, then $z_2 = -z_1$, then $z_2 = 0$ and observe.",
    ],
    predict=[
        r"For $z_1 = 4 + 7i$ and $z_2 = 3 + 5i$, will the real part of the product be positive or negative?",
        r"Which of the four operations give the same result after swapping $z_1$ and $z_2$?",
        r"Is $\frac{1}{2 + 3i}$ equal to $\frac{1}{2} + \frac{1}{3i}$?",
    ],
    notice=r"Addition and subtraction work part by part. A product has real part $ac - bd$. Division means multiplying by the inverse of $z_2$, which exists exactly when $z_2 \neq 0$. Only addition and multiplication are commutative.",
    feedback=[
        (r"Product: real part entered as $ac + bd$", r"Look at the tile $i^2 bd$. Since $i^2 = -1$, it enters the real part with a minus sign."),
        (r"Product: only $ac$ and $bd$ used", r"There are four products. The terms $ad$ and $bc$ carry one factor of $i$ each."),
        (r"Difference: only the real part of $z_2$ subtracted", r"The additive inverse of $c + id$ is $-c + i(-d)$. Change both signs."),
        (r"Inverse entered as $\frac{1}{c} + i\,\frac{1}{d}$", r"Test it: multiply your number by $z_2$. You should get $1 + i0$."),
        (r"Inverse entered with divisor $c^2 - d^2$", r"The divisor is $c^2 + d^2$, because $-(id)^2 = d^2$."),
        (r"All steps correct", r"Correct. Now check back: the result should return $z_1$."),
    ],
    challenge=r"Find two non-real complex numbers whose sum and product are both real. What do you notice about them?",
    rules=[
        r"$z_1 + z_2 = (a + c) + i(b + d)$ and $z_1 - z_2 = (a - c) + i(b - d)$.",
        r"$z_1 z_2 = (ac - bd) + i(ad + bc)$.",
        r"$\frac{1}{z_2} = \frac{c}{c^2 + d^2} + i\,\frac{-d}{c^2 + d^2}$ and $\frac{z_1}{z_2} = z_1 \cdot \frac{1}{z_2}$.",
        r"All answers are exact fractions in lowest terms, never rounded decimals.",
        r"When $c = d = 0$ the divide button is disabled with the message: zero has no multiplicative inverse.",
        r"In division, if $z_1 = 0$ then Swap order would divide by zero: show the message that $\frac{z_2}{z_1}$ is not defined.",
        r"Display $0 + ib$ and $a + i0$ correctly, and accept equivalent forms such as $bi$ and $ib$.",
        r"Challenge answers: any pair $p + iq$ and $p - iq$ with $q \neq 0$ is accepted.",
    ],
    accessibility=r"Works on a phone in portrait with large steppers and a numeric keypad. Real and imaginary columns are labelled in words, not shown by colour alone. Every box has a spoken label.",
    minutes=12,
)

# ------------------------------------------------------------------ questions
QUESTIONS = [
    q(qid="ex4.1.q4", kind="exercise", level="easy", page=83, assign="a", video=V203,
      question=r"""Express in the form $a + ib$:
$3(7 + i7) + i(7 + i7)$""",
      steps=[r"By the distributive law, $3(7 + i7) = 21 + 21i$.",
             r"Also $i(7 + i7) = 7i + 7i^2 = -7 + 7i$, since $i^2 = -1$.",
             r"Adding, $(21 - 7) + (21 + 7)i = 14 + 28i$."],
      answer=r"$14 + 28i$",
      verify=[r"eq(3*(7 + i_*7) + i_*(7 + i_*7), 14 + 28*i_)"]),
    q(qid="ex4.1.q5", kind="exercise", level="easy", page=83, assign="c",
      question=r"""Express in the form $a + ib$:
$(1 - i) - (-1 + i6)$""",
      steps=[r"Add the additive inverse of $-1 + 6i$, which is $1 - 6i$.",
             r"$(1 - i) + (1 - 6i) = (1 + 1) + (-1 - 6)i$."],
      answer=r"$2 - 7i$",
      verify=[r"eq((1 - i_) - (-1 + i_*6), 2 - 7*i_)"]),
    q(qid="ex4.1.q6", kind="exercise", level="easy", page=83, assign="b",
      question=r"""Express in the form $a + ib$:
$\left(\frac{1}{5} + i\,\frac{2}{5}\right) - \left(4 + i\,\frac{5}{2}\right)$""",
      hints=[r"Subtract real parts from real parts and imaginary parts from imaginary parts.",
             r"You need a common denominator in each part: one for $\frac{1}{5} - 4$ and one for $\frac{2}{5} - \frac{5}{2}$."],
      errors=[(r"Imaginary part $\frac{2}{5} + \frac{5}{2}$", r"The minus sign in front of the second bracket applies to both of its terms."),
              (r"Imaginary part $-\frac{3}{3}$", r"Do not subtract numerators and denominators separately. Use the denominator $10$.")],
      steps=[r"Real part: $\frac{1}{5} - 4 = -\frac{19}{5}$.",
             r"Imaginary part: $\frac{2}{5} - \frac{5}{2} = \frac{4 - 25}{10} = -\frac{21}{10}$."],
      answer=r"$-\frac{19}{5} - \frac{21}{10}i$",
      verify=[r"eq((R(1,5) + i_*R(2,5)) - (4 + i_*R(5,2)), -R(19,5) - R(21,10)*i_)"]),
    q(qid="ex4.1.q7", kind="exercise", level="medium", page=83, assign="c",
      question=r"""Express in the form $a + ib$:
$\left[\left(\frac{1}{3} + i\,\frac{7}{3}\right) + \left(4 + i\,\frac{1}{3}\right)\right] - \left(-\frac{4}{3} + i\right)$""",
      steps=[r"Inside the square brackets: $\left(\frac{1}{3} + 4\right) + i\left(\frac{7}{3} + \frac{1}{3}\right) = \frac{13}{3} + i\,\frac{8}{3}$.",
             r"Subtract $-\frac{4}{3} + i$, that is, add $\frac{4}{3} - i$.",
             r"Real part: $\frac{13}{3} + \frac{4}{3} = \frac{17}{3}$. Imaginary part: $\frac{8}{3} - 1 = \frac{5}{3}$."],
      answer=r"$\frac{17}{3} + \frac{5}{3}i$",
      verify=[r"eq(((R(1,3) + i_*R(7,3)) + (4 + i_*R(1,3))) - (-R(4,3) + i_), R(17,3) + R(5,3)*i_)"]),

    q(qid="m2.mcq1", kind="mcq", level="easy",
      question=r"""$(2 - 3i) + (-5 + 7i)$ equals
(A) $-3 + 4i$
(B) $-3 - 4i$
(C) $7 - 10i$
(D) $-3 + 10i$""",
      steps=[r"Real parts: $2 - 5 = -3$. Imaginary parts: $-3 + 7 = 4$."],
      answer=r"(A) $-3 + 4i$",
      verify=[r"eq((2 - 3*i_) + (-5 + 7*i_), -3 + 4*i_)"]),
    q(qid="m2.mcq2", kind="mcq", level="easy",
      question=r"""The product $(2 + 3i)(4 - i)$ is
(A) $8 - 3i$
(B) $11 + 10i$
(C) $5 + 10i$
(D) $11 - 10i$""",
      steps=[r"$(2 + 3i)(4 - i) = 8 - 2i + 12i - 3i^2$.",
             r"$= 8 + 10i + 3 = 11 + 10i$."],
      answer=r"(B) $11 + 10i$",
      verify=[r"eq((2 + 3*i_)*(4 - i_), 11 + 10*i_)"]),
    q(qid="m2.mcq3", kind="mcq", level="medium",
      question=r"""The multiplicative inverse of $3 + 4i$ is
(A) $\frac{3}{25} + \frac{4}{25}i$
(B) $\frac{1}{3} + \frac{1}{4i}$
(C) $\frac{3}{25} - \frac{4}{25}i$
(D) $\frac{3}{7} - \frac{4}{7}i$""",
      steps=[r"Here $a = 3$, $b = 4$ and $a^2 + b^2 = 25$.",
             r"The inverse is $\frac{a}{a^2 + b^2} + i\,\frac{-b}{a^2 + b^2}$."],
      answer=r"(C) $\frac{3}{25} - \frac{4}{25}i$",
      verify=[r"eq((3 + 4*i_)*(R(3,25) - R(4,25)*i_), 1)"]),
    q(qid="m2.ar", kind="ar", level="medium", competency=True,
      question=r"""Assertion (A): The complex number $0 + i0$ has no multiplicative inverse.
Reason (R): Every non-zero complex number $a + ib$ has the multiplicative inverse $\frac{a - ib}{a^2 + b^2}$.
Choose the correct option.
(A) Both A and R are true and R is the correct explanation of A.
(B) Both A and R are true but R is not the correct explanation of A.
(C) A is true but R is false.
(D) A is false but R is true.""",
      steps=[r"Let $w = x + iy$. The product rule with $a = b = 0$ gives $(0 \cdot x - 0 \cdot y) + i(0 \cdot y + 0 \cdot x) = 0$, so $(0 + i0)w$ can never equal $1$. So A is true.",
             r"R is true: multiplying $a + ib$ by $\frac{a - ib}{a^2 + b^2}$ gives $1$ whenever $a^2 + b^2 \neq 0$.",
             r"R speaks only about non-zero numbers. It says nothing about $0 + i0$, so it does not explain A. The explanation of A is that every product with $0 + i0$ is $0$."],
      answer=r"(B)",
      verify=[r"eq(0*(x + i_*y), 0)", r"eq((3 + 4*i_)*(3 - 4*i_)/25, 1)"]),
    q(qid="m2.case", kind="case", level="medium", competency=True,
      question=r"""Computer programs draw fractal pictures by repeating the rule $z_{n+1} = z_n^2 + c$ with complex numbers. Take $c = i$ and $z_0 = 0$.
(i) Find $z_1$.
(ii) Find $z_2$.
(iii) Find $z_3$.
(iv) Find $z_4$. What happens to the values from now on?
(v) Express $\frac{1}{z_2}$ in the form $a + ib$.""",
      steps=[r"(i) $z_1 = 0^2 + i = i$.",
             r"(ii) $z_2 = i^2 + i = -1 + i$.",
             r"(iii) $(-1 + i)^2 = 1 - 2i + i^2 = -2i$, so $z_3 = -2i + i = -i$.",
             r"(iv) $z_4 = (-i)^2 + i = -1 + i = z_2$. The rule uses only the previous value, so the values keep alternating between $-1 + i$ and $-i$.",
             r"(v) $\frac{1}{-1 + i} = \frac{-1}{2} + i\,\frac{-1}{2}$."],
      answer=r"(i) $i$ (ii) $-1 + i$ (iii) $-i$ (iv) $-1 + i$; the values alternate between $-1 + i$ and $-i$ (v) $-\frac{1}{2} - \frac{1}{2}i$",
      verify=[r"eq(i_**2 + i_, -1 + i_)", r"eq((-1 + i_)**2 + i_, -i_)", r"eq((-i_)**2 + i_, -1 + i_)",
              r"eq((-1 + i_)*(-R(1,2) - R(1,2)*i_), 1)"]),
    q(qid="m2.hots", kind="hots", level="hard",
      question=r"""(i) Prove that if $z_1 z_2 = 0$ for complex numbers $z_1, z_2$, then $z_1 = 0$ or $z_2 = 0$. State the laws you use.
(ii) Hence find all complex numbers $z$ with $(z - 2 + i)(z + 3i) = 0$.""",
      steps=[r"(i) Suppose $z_1 \neq 0$. Then $z_1$ has a multiplicative inverse $z_1^{-1}$.",
             r"$z_2 = 1 \cdot z_2 = (z_1^{-1} z_1) z_2$, by the identity, inverse and commutative laws.",
             r"$= z_1^{-1}(z_1 z_2)$, by the associative law.",
             r"$= z_1^{-1} \cdot 0 = 0$, since the product rule shows that any number times $0$ is $0$. So if $z_1 \neq 0$ then $z_2 = 0$.",
             r"(ii) One factor must be zero: $z - 2 + i = 0$ or $z + 3i = 0$."],
      answer=r"(i) Proved. (ii) $z = 2 - i$ or $z = -3i$.",
      verify=[r"eq(((2 - i_) - 2 + i_)*((2 - i_) + 3*i_), 0)", r"eq(((-3*i_) - 2 + i_)*((-3*i_) + 3*i_), 0)"]),
    q(qid="m2.hots2", kind="hots", level="hard",
      question=r"""Extension: For which non-zero complex numbers $z = x + iy$ is $z + \frac{1}{z}$ a real number?""",
      steps=[r"$\frac{1}{z} = \frac{x}{x^2 + y^2} + i\,\frac{-y}{x^2 + y^2}$.",
             r"The imaginary part of $z + \frac{1}{z}$ is $y - \frac{y}{x^2 + y^2} = y\left(1 - \frac{1}{x^2 + y^2}\right)$.",
             r"The sum is real exactly when this is zero: $y = 0$ or $x^2 + y^2 = 1$."],
      answer=r"All non-zero real $z$ (so $y = 0$), and all $z$ with $x^2 + y^2 = 1$.",
      verify=[r"eq(im(R(3,5) + R(4,5)*i_ + 1/(R(3,5) + R(4,5)*i_)), 0)", r"eq(im(7 + R(1,7)), 0)",
              r"im(2*i_ + 1/(2*i_)) != 0"]),

    q(qid="m2.exit1", kind="exit", level="easy",
      question=r"""Simplify $(4 - 2i) - (1 - 5i) + (-3 + i)$.""",
      steps=[r"Real parts: $4 - 1 - 3 = 0$.", r"Imaginary parts: $-2 + 5 + 1 = 4$."],
      answer=r"$0 + 4i$",
      verify=[r"eq((4 - 2*i_) - (1 - 5*i_) + (-3 + i_), 4*i_)"]),
    q(qid="m2.exit2", kind="exit", level="medium",
      question=r"""Express $(3 - 2i)(1 + 4i)$ in the form $a + ib$.""",
      steps=[r"$(3 - 2i)(1 + 4i) = 3 + 12i - 2i - 8i^2$.",
             r"$= 3 + 8 + 10i = 11 + 10i$."],
      answer=r"$11 + 10i$",
      verify=[r"eq((3 - 2*i_)*(1 + 4*i_), 11 + 10*i_)"]),
    q(qid="m2.exit3", kind="exit", level="medium",
      question=r"""Express $\frac{5}{2 + i}$ in the form $a + ib$.""",
      steps=[r"$\frac{1}{2 + i} = \frac{2}{5} + i\,\frac{-1}{5}$.",
             r"Multiply by $5$."],
      answer=r"$2 - i$",
      verify=[r"eq(5/(2 + i_), 2 - i_)"]),
]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name=r"Adding and Subtracting",
        sections=["4.3.1", "4.3.2"],
        objective=r"Add and subtract complex numbers and justify the laws of addition.",
        key_terms=["sum", "additive identity", "additive inverse", "difference"],
        summary=r"Complex numbers are added part by part. Addition obeys five laws. Subtraction is addition of the additive inverse.",
        concepts=[
            concept(
                name=r"Adding Complex Numbers",
                role="formalise",
                pages="77",
                objective=r"Add two complex numbers by adding real parts and imaginary parts separately.",
                bloom="Apply",
                refs=["D: sum"],
                key_terms=["sum"],
                videos=[V201],
                blocks=[
                    ("hook", r"""A program stores two complex numbers, $2 + 3i$ and $-6 + 5i$. What single number should it report as their sum, if the usual rules of algebra are to survive?"""),
                    ("explore", r"""Write the two numbers in one line. Collect the terms without $i$, then the terms with $i$."""),
                    ("definition", r"""Let $z_1 = a + ib$ and $z_2 = c + id$ be any two complex numbers. Then the sum $z_1 + z_2$ is defined as follows:
$z_1 + z_2 = (a + c) + i(b + d)$,
which is again a complex number."""),
                    ("text", r"""For example, $(2 + i3) + (-6 + i5) = (2 - 6) + i(3 + 5) = -4 + i8$."""),
                ],
            ),
            concept(
                name=r"Laws of Addition",
                role="derive",
                pages="77",
                objective=r"Prove the laws of addition of complex numbers from the laws for real numbers.",
                bloom="Analyse",
                refs=["P: laws of addition"],
                key_terms=["closure", "commutative", "associative", "identity", "inverse"],
                blocks=[
                    ("property", r"""The addition of complex numbers satisfies these laws.
(i) Closure law: $z_1 + z_2$ is a complex number for all complex numbers $z_1$ and $z_2$.
(ii) Commutative law: $z_1 + z_2 = z_2 + z_1$.
(iii) Associative law: $(z_1 + z_2) + z_3 = z_1 + (z_2 + z_3)$.
(iv) Additive identity: there is the complex number $0 + i0$ (denoted $0$), called the additive identity or the zero complex number, such that $z + 0 = z$ for every $z$.
(v) Additive inverse: for every $z = a + ib$ there is $-a + i(-b)$ (denoted $-z$), called the additive inverse or negative of $z$, such that $z + (-z) = 0$."""),
                    ("text", r"""This chapter states these laws. The short proofs below are added to show why they hold."""),
                    ("proof", r"""Let $z_1 = a + ib$, $z_2 = c + id$, $z_3 = e + if$.
Closure: $a + c$ and $b + d$ are real, because the sum of real numbers is real. So $(a + c) + i(b + d)$ is a complex number.
Commutative: $z_1 + z_2 = (a + c) + i(b + d) = (c + a) + i(d + b) = z_2 + z_1$, since real addition is commutative."""),
                    ("proof", r"""Associative: $(z_1 + z_2) + z_3 = ((a + c) + e) + i((b + d) + f)$.
Real addition is associative, so this is $(a + (c + e)) + i(b + (d + f)) = z_1 + (z_2 + z_3)$."""),
                    ("proof", r"""Identity: $z + 0 = (a + 0) + i(b + 0) = a + ib = z$.
Inverse: $z + (-z) = (a + (-a)) + i(b + (-b)) = 0 + i0 = 0$."""),
                    ("predict", r"""What is the additive inverse of $-3 + 4i$? Check: $3 - 4i$, because the two add to $0 + i0$."""),
                ],
            ),
            concept(
                name=r"Subtracting Complex Numbers",
                role="apply",
                pages="77",
                objective=r"Compute a difference as the sum with an additive inverse.",
                bloom="Apply",
                refs=["D: difference"],
                key_terms=["difference"],
                blocks=[
                    ("definition", r"""Given any two complex numbers $z_1$ and $z_2$, the difference $z_1 - z_2$ is defined as follows:
$z_1 - z_2 = z_1 + (-z_2)$."""),
                    ("text", r"""For example, $(6 + 3i) - (2 - i) = (6 + 3i) + (-2 + i) = 4 + 4i$,
and $(2 - i) - (6 + 3i) = (2 - i) + (-6 - 3i) = -4 - 4i$."""),
                    ("note", r"""So $z_1 - z_2 = (a - c) + i(b - d)$. The two examples above are negatives of each other, so subtraction is not commutative."""),
                    ("teaching_example", r"""Find $(5 - 2i) - (-3 + 4i)$. Complete the missing steps.
Step 1: the additive inverse of $-3 + 4i$ is $\boxed{?}$.
Step 2: add it to $5 - 2i$: real part $\boxed{?}$, imaginary part $\boxed{?}$.
Check: $3 - 4i$; real part $8$ and imaginary part $-6$, giving $8 - 6i$."""),
                ],
            ),
        ],
    ),
    qtopic(group="Exercise 4.1", qids=["ex4.1.q5", "ex4.1.q6", "ex4.1.q7"],
           summary=r"Differences and combined sums written in the form $a + ib$."),
    topic(
        name=r"Multiplying",
        sections=["4.3.3"],
        objective=r"Multiply complex numbers and use the laws of multiplication.",
        key_terms=["product", "multiplicative identity", "distributive law"],
        summary=r"The product of $a + ib$ and $c + id$ is $(ac - bd) + i(ad + bc)$. Multiplication obeys the familiar laws.",
        concepts=[
            concept(
                name=r"The Product of Two Complex Numbers",
                role="formalise",
                pages="78",
                objective=r"Multiply two complex numbers and explain where each term of the product rule comes from.",
                bloom="Understand",
                refs=["D: product"],
                key_terms=["product"],
                blocks=[
                    ("explore", r"""Expand $(3 + 5i)(2 + 6i)$ as you would expand brackets in algebra. You will meet $i^2$ once. Replace it by $-1$. What number do you get?"""),
                    ("definition", r"""Let $z_1 = a + ib$ and $z_2 = c + id$ be any two complex numbers. Then the product $z_1 z_2$ is defined as follows:
$z_1 z_2 = (ac - bd) + i(ad + bc)$."""),
                    ("derivation", r"""Why this is the natural definition. If $i$ behaves like a letter in algebra and $i^2 = -1$, then
$(a + ib)(c + id) = ac + iad + ibc + i^2 bd$ (expand the brackets)
$= ac + i(ad + bc) - bd$ (use $i^2 = -1$)
$= (ac - bd) + i(ad + bc)$ (collect the parts)."""),
                    ("text", r"""For example, $(3 + i5)(2 + i6) = (3 \times 2 - 5 \times 6) + i(3 \times 6 + 5 \times 2) = -24 + i28$."""),
                    ("teaching_example", r"""Find $(4 - 3i)(2 + i)$. Here $a = 4$, $b = -3$, $c = 2$, $d = 1$. Complete the steps.
Step 1: $ac - bd = \boxed{?}$.
Step 2: $ad + bc = \boxed{?}$.
Check: $11$ and $-2$, so the product is $11 - 2i$."""),
                    ("watch_for", r"""The real part is $ac - bd$, not $ac + bd$. The minus sign comes from $i^2 = -1$."""),
                ],
            ),
            concept(
                name=r"Laws of Multiplication",
                role="derive",
                pages="78",
                objective=r"Use the laws of multiplication, including the distributive laws, to reorganise products.",
                bloom="Analyse",
                refs=["P: laws of multiplication"],
                key_terms=["closure", "commutative", "associative", "multiplicative identity", "distributive law"],
                blocks=[
                    ("property", r"""Multiplication of complex numbers has these properties.
(i) Closure law: $z_1 z_2$ is a complex number.
(ii) Commutative law: $z_1 z_2 = z_2 z_1$.
(iii) Associative law: $(z_1 z_2) z_3 = z_1 (z_2 z_3)$.
(iv) Multiplicative identity: there is the complex number $1 + i0$ (denoted $1$) such that $z \cdot 1 = z$ for every $z$.
(v) Multiplicative inverse: every non-zero $z$ has a number $\frac{1}{z}$ with $z \cdot \frac{1}{z} = 1$. This is studied in the next topic.
(vi) Distributive laws: (a) $z_1 (z_2 + z_3) = z_1 z_2 + z_1 z_3$ and (b) $(z_1 + z_2) z_3 = z_1 z_3 + z_2 z_3$."""),
                    ("text", r"""This chapter states these laws without proof. Short proofs of some of them show why they hold. Take $z_1 = a + ib$, $z_2 = c + id$, $z_3 = e + if$."""),
                    ("proof", r"""Commutative: $z_2 z_1 = (ca - db) + i(cb + da)$. Real multiplication and addition are commutative, so this equals $(ac - bd) + i(ad + bc) = z_1 z_2$.
Identity: $z_1 \cdot 1 = (a \cdot 1 - b \cdot 0) + i(a \cdot 0 + b \cdot 1) = a + ib = z_1$."""),
                    ("proof", r"""Distributive law (a): $z_2 + z_3 = (c + e) + i(d + f)$.
So $z_1(z_2 + z_3) = [a(c + e) - b(d + f)] + i[a(d + f) + b(c + e)]$ (product rule).
Regroup using real algebra: $[(ac - bd) + i(ad + bc)] + [(ae - bf) + i(af + be)] = z_1 z_2 + z_1 z_3$.
Law (b) then follows from (a) and the commutative law."""),
                    ("note", r"""Together with the laws of addition, these laws allow you to expand brackets and collect terms exactly as in ordinary algebra, replacing $i^2$ by $-1$."""),
                ],
            ),
        ],
    ),
    qtopic(group="Exercise 4.1", qids=["ex4.1.q4"],
           summary=r"A sum of two products written in the form $a + ib$."),
    topic(
        name=r"Inverse and Division",
        sections=["4.3.3", "4.3.4"],
        objective=r"Find multiplicative inverses and divide complex numbers.",
        key_terms=["multiplicative inverse", "quotient"],
        summary=r"Every non-zero complex number has a multiplicative inverse. Dividing by it means multiplying by that inverse.",
        concepts=[
            concept(
                name=r"The Multiplicative Inverse",
                role="derive",
                pages="78",
                objective=r"Derive the multiplicative inverse of a non-zero complex number and verify it.",
                bloom="Analyse",
                refs=["P: multiplicative inverse"],
                key_terms=["multiplicative inverse", r"$z^{-1}$"],
                misconceptions=["MC7"],
                videos=[V202],
                blocks=[
                    ("predict", r"""Is $\frac{1}{1 + i}$ equal to $\frac{1}{1} + \frac{1}{i}$? Test your guess by multiplying each by $1 + i$."""),
                    ("theorem", r"""For every non-zero complex number $z = a + ib$ (that is, $a$ and $b$ are not both zero), we have the complex number
$\frac{a}{a^2 + b^2} + i\,\frac{-b}{a^2 + b^2}$,
denoted by $\frac{1}{z}$ or $z^{-1}$, called the multiplicative inverse of $z$, such that $z \cdot \frac{1}{z} = 1$."""),
                    ("derivation", r"""Look for $x + iy$ with $(a + ib)(x + iy) = 1 + i0$.
By the product rule and equality of complex numbers: $ax - by = 1$ and $bx + ay = 0$.
Multiply the first by $a$, the second by $b$, and add: $(a^2 + b^2)x = a$.
Multiply the second by $a$, the first by $b$, and subtract the latter from the former: $(a^2 + b^2)y = -b$.
Since $a, b$ are not both zero, $a^2 + b^2 > 0$. So $x = \frac{a}{a^2 + b^2}$ and $y = \frac{-b}{a^2 + b^2}$."""),
                    ("proof", r"""Check: $(a + ib) \cdot \frac{a - ib}{a^2 + b^2}$ has real part $\frac{a \cdot a - b \cdot (-b)}{a^2 + b^2} = 1$ and imaginary part $\frac{a(-b) + b \cdot a}{a^2 + b^2} = 0$. So the product is $1$."""),
                    ("note", r"""Only $z = 0$ has no inverse. A number with one part zero still has one: the inverse of $5$ is $\frac{1}{5}$, and the inverse of $3i$ is $-\frac{1}{3}i$."""),
                    ("watch_for", r"""$\frac{1}{a + ib}$ is not $\frac{1}{a} + \frac{1}{ib}$. For $a = b = 1$ the left side is $\frac{1 - i}{2}$ but the right side is $1 - i$."""),
                ],
            ),
            concept(
                name=r"Dividing Complex Numbers",
                role="apply",
                pages="78 to 79",
                objective=r"Divide a complex number by a non-zero complex number.",
                bloom="Apply",
                refs=["D: quotient"],
                key_terms=["quotient"],
                tool=T201,
                blocks=[
                    ("definition", r"""Given any two complex numbers $z_1$ and $z_2$, where $z_2 \neq 0$, the quotient $\frac{z_1}{z_2}$ is defined by
$\frac{z_1}{z_2} = z_1 \cdot \frac{1}{z_2}$."""),
                    ("text", r"""For example, let $z_1 = 6 + 3i$ and $z_2 = 2 - i$. The inverse of $z_2$ is
$\frac{2}{2^2 + (-1)^2} + i\,\frac{-(-1)}{2^2 + (-1)^2} = \frac{2 + i}{5}$."""),
                    ("text", r"""So $\frac{z_1}{z_2} = (6 + 3i)\left(\frac{2 + i}{5}\right) = \frac{1}{5}\left[12 - 3 + i(6 + 6)\right] = \frac{1}{5}(9 + 12i)$."""),
                    ("teaching_example", r"""Find $\frac{1 + 2i}{3 - 4i}$. Complete the steps.
Step 1: the inverse of $3 - 4i$ is $\frac{\boxed{?}}{25}$.
Step 2: multiply by $1 + 2i$ and collect the parts.
Check: the inverse is $\frac{3 + 4i}{25}$, and the quotient is $\frac{-5 + 10i}{25} = -\frac{1}{5} + \frac{2}{5}i$."""),
                    ("watch_for", r"""Division by $0 + i0$ is not defined. Always check that the divisor is non-zero."""),
                ],
            ),
        ],
    ),
    qtopic(group="Challenge on Four Operations",
           qids=["m2.mcq1", "m2.mcq2", "m2.mcq3", "m2.ar", "m2.case", "m2.hots", "m2.hots2"],
           summary=r"Objective, reasoning, case based and higher order questions on the four operations."),
    topic(
        name=r"Look Back: Four Operations",
        sections=["4.3.1 to 4.3.4"],
        objective=r"Review the four operations and the laws they obey.",
        summary=r"Key formulas, one common mistake and a checklist.",
        concepts=[
            concept(
                name=r"Four Operations at a Glance",
                role="reflect",
                pages="77 to 79",
                misconceptions=["MC7"],
                blocks=[
                    ("summary", r"""1. $z_1 + z_2 = (a + c) + i(b + d)$ and $z_1 - z_2 = z_1 + (-z_2)$.
2. $z_1 z_2 = (ac - bd) + i(ad + bc)$.
3. For $z = a + ib \neq 0$: $z^{-1} = \frac{a}{a^2 + b^2} + i\,\frac{-b}{a^2 + b^2}$.
4. $\frac{z_1}{z_2} = z_1 \cdot \frac{1}{z_2}$ when $z_2 \neq 0$.
5. Addition and multiplication are closed, commutative and associative, and multiplication distributes over addition."""),
                    ("watch_for", r"""Mistake: $\frac{1}{a + ib} = \frac{1}{a} + \frac{1}{ib}$. Counter example: with $a = b = 1$ the two sides are $\frac{1 - i}{2}$ and $1 - i$."""),
                    ("checklist", r"""I can add and subtract complex numbers.
I can multiply two complex numbers and handle $i^2$ correctly.
I can name the laws of addition and multiplication.
I can find an inverse and divide, and I know when division is impossible."""),
                ],
            ),
        ],
    ),
    qtopic(group="Exit Check on Four Operations", qids=["m2.exit1", "m2.exit2", "m2.exit3"],
           summary=r"Three quick questions: a combined sum, a product and a quotient."),
]

MODULE = module(
    mid="M2",
    title=r"Adding, Subtracting, Multiplying and Dividing",
    short="Four Operations",
    sections="4.3.1 to 4.3.4",
    pages="77 to 79",
    summary=r"The sum, difference, product and quotient of complex numbers, the laws they obey and the multiplicative inverse.",
    objectives=[
        r"Add, subtract and multiply complex numbers.",
        r"State and justify the laws of addition and multiplication.",
        r"Find the multiplicative inverse and divide by a non-zero complex number.",
    ],
    success=[
        r"I can write any sum, difference or product in the form $a + ib$.",
        r"I can name the law that allows each step.",
        r"I can find $z^{-1}$ and a quotient, and check my answer by multiplying back.",
    ],
    minutes=130,
    recall=[
        (r"What are $\text{Re}\,z$ and $\text{Im}\,z$ for $z = -2 - 7i$?",
         r"$\text{Re}\,z = -2$, $\text{Im}\,z = -7$.", "previous module"),
        (r"If $a + ib = 3 - i$ with $a, b$ real, what are $a$ and $b$?",
         r"$a = 3$, $b = -1$.", "previous module"),
        (r"Expand $(2x + 3)(x - 5)$.", r"$2x^2 - 7x - 15$.", "Class 8"),
        (r"From the chapter on trigonometric functions: what is $\sin^2 x + \cos^2 x$ for a real number $x$?",
         r"$1$.", "Class 11, Trigonometric Functions"),
    ],
    progression={
        "Hook": (r"A program must report the sum of two complex numbers.", "Card: Adding Complex Numbers"),
        "Recall": (r"Parts of a complex number, expanding brackets, spaced review of trigonometry.", "Recall questions on the first card"),
        "Explore": (r"Students expand a product of brackets containing $i$ before seeing the rule.", "Card: The Product of Two Complex Numbers"),
        "Understand": (r"Where $ac - bd$ and $ad + bc$ come from.", "C4-V201"),
        "Formalise": (r"Definitions of sum, difference, product and quotient and the laws.", "Teaching cards"),
        "Derive and Prove": (r"Proofs of the addition laws, some multiplication laws and the inverse.", "Law cards, C4-V202"),
        "Apply": (r"Partly worked examples on each operation.", "Teaching cards, C4-V203"),
        "Practise": (r"Exercise 4.1 questions 4 to 7 and a step bench.", "ex4.1.q4 to ex4.1.q7, C4-T201"),
        "Challenge": (r"Fractal iteration case study, assertion and reason, zero product proof.", "m2.case, m2.ar, m2.hots, m2.hots2"),
        "Reflect": (r"Formulas, the inverse mistake and exit check.", "Look Back card, m2.exit1 to m2.exit3"),
    },
    misconceptions=["MC7"],
    topics=TOPICS,
    questions=QUESTIONS,
    exit_reveals=[
        ("m2.exit1", r"A wrong imaginary part usually means the minus sign was not applied to both terms of the second bracket."),
        ("m2.exit2", r"Getting $-5 + 10i$ shows that $-8i^2$ was read as $-8$ instead of $+8$."),
        ("m2.exit3", r"Writing $\frac{5}{2} + \frac{5}{i}$ shows the belief that the inverse splits over a sum."),
    ],
)
