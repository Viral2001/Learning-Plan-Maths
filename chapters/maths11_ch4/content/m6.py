# -*- coding: utf-8 -*-
from dsl import module, topic, qtopic, concept, q, video, tool15, diagram

# ------------------------------------------------------------------ videos
V601 = video(
    vid="C4-V601",
    title=r"Finding real numbers from a conjugate condition",
    concept=r"Conjugate and equality of complex numbers",
    pages="86",
    objective=r"Find real unknowns from a condition that involves a conjugate.",
    category="Solved examples and problem solving",
    scenes=[
        ("0:00-0:40",
         r"We need real $x$ and $y$ so that $x - iy$ times three plus five $i$ is the conjugate of minus six minus twenty four $i$. Start with the right side.",
         r"$\overline{-6 - 24i} = -6 + 24i$."),
        ("0:40-1:40",
         r"Now multiply out the left side and replace $i$ squared by minus one.",
         r"$(x - iy)(3 + 5i) = (3x + 5y) + i(5x - 3y)$."),
        ("1:40-2:50",
         r"Both sides are in standard form, so equate real parts and imaginary parts. Solve the two linear equations.",
         r"$3x + 5y = -6$ and $5x - 3y = 24$; elimination gives $34x = 102$."),
        ("2:50-3:30",
         r"So $x$ is three and $y$ is minus three. Check in the original expression.",
         r"$(3 + 3i)(3 + 5i) = -6 + 24i$."),
    ],
    equations=[r"$a + ib = c + id$ exactly when $a = c$ and $b = d$", r"$\overline{a + ib} = a - ib$"],
    examples=["none: concept only"],
    pauses=[("1:00", r"Multiply out $(x - iy)(3 + 5i)$.", r"$(3x + 5y) + i(5x - 3y)$")],
    takeaway=r"Take the conjugate first, expand, then equate parts.",
    minutes=3.5,
    post_check=[
        (r"What is the conjugate of $2 - 7i$?", r"$2 + 7i$"),
        (r"If $(x + iy)(i) = 3 - 2i$ with $x, y$ real, what are $x$ and $y$?", r"$x = -2$, $y = -3$"),
    ],
    summary=r"A condition involving a conjugate is turned into two linear equations by equating real and imaginary parts, solved and checked.",
)

V602 = video(
    vid="C4-V602",
    title=r"Using a modulus of one",
    concept=r"$\beta\,\overline{\beta} = 1$ and the modulus of a product",
    pages="86",
    objective=r"Simplify a modulus expression by rewriting $1$ as $\beta\,\overline{\beta}$.",
    category="Solved examples and problem solving",
    scenes=[
        ("0:00-0:40",
         r"$\alpha$ and $\beta$ are different complex numbers and $\beta$ has modulus one. We want the modulus of $\beta$ minus $\alpha$ over one minus $\overline{\alpha}$ times $\beta$.",
         r"$\left|\frac{\beta - \alpha}{1 - \overline{\alpha}\beta}\right|$ with $|\beta| = 1$ underlined."),
        ("0:40-1:30",
         r"The key is that $\beta$ times its conjugate is one. Replace the one in the denominator by that product and take $\beta$ out.",
         r"$1 - \overline{\alpha}\beta = \beta\,\overline{\beta} - \overline{\alpha}\beta = \beta(\overline{\beta} - \overline{\alpha})$."),
        ("1:30-2:30",
         r"The bracket is the conjugate of $\beta$ minus $\alpha$. A number and its conjugate have the same modulus.",
         r"$|1 - \overline{\alpha}\beta| = |\beta|\,|\overline{\beta - \alpha}| = |\beta - \alpha|$."),
        ("2:30-3:30",
         r"Since $\alpha$ is not $\beta$, this is not zero, and the required value is one.",
         r"$\left|\frac{\beta - \alpha}{1 - \overline{\alpha}\beta}\right| = 1$."),
    ],
    equations=[r"$z\,\overline{z} = |z|^2$", r"$|z_1 z_2| = |z_1|\,|z_2|$", r"$|\overline{z}| = |z|$"],
    examples=["none: concept only"],
    pauses=[("0:40", r"What does $|\beta| = 1$ tell you about $\beta\,\overline{\beta}$?", r"It equals $1$.")],
    takeaway=r"A condition $|\beta| = 1$ lets you write $1$ as $\beta\,\overline{\beta}$.",
    minutes=3.5,
    post_check=[
        (r"If $|w| = 1$, what is $\frac{1}{w}$?", r"$\overline{w}$"),
        (r"What is $|\overline{3 - 4i}|$?", r"$5$"),
    ],
    summary=r"The denominator is factorised by writing $1$ as $\beta\,\overline{\beta}$, and the properties of modulus and conjugate give the value of the quotient.",
)

# ------------------------------------------------------------------ questions
QUESTIONS = [
    q(qid="eg7", kind="example", level="medium", page=85,
      question=r"""Find the conjugate of $\frac{(3 - 2i)(2 + 3i)}{(1 + 2i)(2 - i)}$.""",
      steps=[r"Numerator: $(3 - 2i)(2 + 3i) = 6 + 9i - 4i + 6 = 12 + 5i$.",
             r"Denominator: $(1 + 2i)(2 - i) = 2 - i + 4i + 2 = 4 + 3i$.",
             r"$\frac{12 + 5i}{4 + 3i} \times \frac{4 - 3i}{4 - 3i} = \frac{48 - 36i + 20i + 15}{16 + 9} = \frac{63 - 16i}{25}$.",
             r"So the number is $\frac{63}{25} - \frac{16}{25}i$. Change the sign of the imaginary part to get its conjugate."],
      answer=r"$\frac{63}{25} + \frac{16}{25}i$",
      verify=[r"eq(conjugate(((3 - 2*i_)*(2 + 3*i_))/((1 + 2*i_)*(2 - i_))), R(63,25) + R(16,25)*i_)"]),
    q(qid="eg8", kind="example", level="medium", page=85,
      question=r"""If $x + iy = \frac{a + ib}{a - ib}$, prove that $x^2 + y^2 = 1$.""",
      steps=[r"Here $a, b, x, y$ are real and $a, b$ are not both zero.",
             r"$x + iy = \frac{(a + ib)(a + ib)}{(a - ib)(a + ib)} = \frac{a^2 - b^2 + 2abi}{a^2 + b^2} = \frac{a^2 - b^2}{a^2 + b^2} + \frac{2ab}{a^2 + b^2}i$.",
             r"So $x - iy = \frac{a^2 - b^2}{a^2 + b^2} - \frac{2ab}{a^2 + b^2}i$.",
             r"Therefore $x^2 + y^2 = (x + iy)(x - iy) = \frac{(a^2 - b^2)^2}{(a^2 + b^2)^2} + \frac{4a^2 b^2}{(a^2 + b^2)^2}$.",
             r"$= \frac{(a^2 + b^2)^2}{(a^2 + b^2)^2} = 1$.",
             r"Shorter route: $|x + iy| = \frac{|a + ib|}{|a - ib|} = 1$, so $x^2 + y^2 = 1$."],
      answer=r"$x^2 + y^2 = 1$ (proved).",
      verify=[r"eq(abs((3 + 4*i_)/(3 - 4*i_))**2, 1)"]),

    q(qid="misc.q1", kind="misc", level="medium", page=85, assign="b",
      question=r"""Evaluate: $\left[i^{18} + \left(\frac{1}{i}\right)^{25}\right]^3$.""",
      hints=[r"Reduce $i^{18}$ and $\left(\frac{1}{i}\right)^{25}$ separately.",
             r"Use $\frac{1}{i} = -i$.",
             r"Take the common minus sign out of the bracket before cubing."],
      errors=[(r"$\left(\frac{1}{i}\right)^{25} = i$", r"$\frac{1}{i} = -i$, so the power is $(-i)^{25} = -i$."),
              (r"$-2 + 2i$", r"This is $(1 + i)^3$. The minus sign taken out must be cubed and kept.")],
      steps=[r"$i^{18} = (i^4)^4\, i^2 = -1$.",
             r"$\left(\frac{1}{i}\right)^{25} = (-i)^{25} = -i^{25} = -i$.",
             r"So the bracket is $-1 - i$.",
             r"$(-1 - i)^3 = -(1 + i)^3 = -(1 + 3i + 3i^2 + i^3) = -(-2 + 2i)$."],
      answer=r"$2 - 2i$",
      verify=[r"eq((i_**18 + (1/i_)**25)**3, 2 - 2*i_)"]),
    q(qid="misc.q2", kind="misc", level="easy", page=85, assign="c",
      question=r"""For any two complex numbers $z_1$ and $z_2$, prove that
$\text{Re}\,(z_1 z_2) = \text{Re}\,z_1\, \text{Re}\,z_2 - \text{Im}\,z_1\, \text{Im}\,z_2$.""",
      steps=[r"Let $z_1 = a + ib$ and $z_2 = c + id$ with $a, b, c, d$ real.",
             r"$z_1 z_2 = (ac - bd) + i(ad + bc)$.",
             r"So $\text{Re}\,(z_1 z_2) = ac - bd$.",
             r"Here $a = \text{Re}\,z_1$, $c = \text{Re}\,z_2$, $b = \text{Im}\,z_1$ and $d = \text{Im}\,z_2$. Substituting gives the result."],
      answer=r"$\text{Re}\,(z_1 z_2) = \text{Re}\,z_1\, \text{Re}\,z_2 - \text{Im}\,z_1\, \text{Im}\,z_2$ (proved).",
      verify=[r"eq(re(expand((2 + 3*i_)*(5 - 7*i_))), 2*5 - 3*(-7))"]),
    q(qid="misc.q3", kind="misc", level="hard", page=86, assign="b",
      question=r"""Reduce $\left(\frac{1}{1 - 4i} - \frac{2}{1 + i}\right)\left(\frac{3 - 4i}{5 + i}\right)$ to the standard form.""",
      hints=[r"Make each fraction have a real denominator before combining.",
             r"Notice that $\frac{2}{1 + i}$ simplifies very neatly.",
             r"Multiply the two simplified brackets only at the end."],
      errors=[(r"Denominator $1 - 16 = -15$ for $\frac{1}{1 - 4i}$", r"$(1 - 4i)(1 + 4i) = 1 + 16 = 17$."),
              (r"$\frac{-659 + 599i}{442}$", r"In the final product $-483i^2$ equals $+483$.")],
      steps=[r"$\frac{1}{1 - 4i} = \frac{1 + 4i}{17}$ and $\frac{2}{1 + i} = 1 - i$.",
             r"First bracket: $\frac{1 + 4i}{17} - (1 - i) = \frac{-16 + 21i}{17}$.",
             r"Second bracket: $\frac{(3 - 4i)(5 - i)}{26} = \frac{11 - 23i}{26}$.",
             r"Product: $\frac{(-16 + 21i)(11 - 23i)}{442} = \frac{-176 + 368i + 231i + 483}{442} = \frac{307 + 599i}{442}$."],
      answer=r"$\frac{307}{442} + \frac{599}{442}i$",
      verify=[r"eq((1/(1 - 4*i_) - 2/(1 + i_))*((3 - 4*i_)/(5 + i_)), R(307,442) + R(599,442)*i_)"]),
    q(qid="misc.q4", kind="misc", level="hard", page=86, assign="b",
      question=r"""If $x - iy = \sqrt{\frac{a - ib}{c - id}}$ prove that $(x^2 + y^2)^2 = \frac{a^2 + b^2}{c^2 + d^2}$.""",
      hints=[r"The root sign says that the square of $x - iy$ is the fraction. Write that equation first.",
             r"Take the modulus of both sides and use the product and quotient rules.",
             r"Remember that $|x - iy|^2 = x^2 + y^2$."],
      errors=[(r"Using $|x - iy|^2 = (x - iy)^2$", r"$|z|^2 = z\,\overline{z}$, not $z^2$. So $|x - iy|^2 = x^2 + y^2$."),
              (r"Writing $|a - ib|^2 = a^2 - b^2$", r"$|a - ib|^2 = a^2 + (-b)^2 = a^2 + b^2$.")],
      steps=[r"Here $x, y, a, b, c, d$ are real and $c - id \neq 0$. The given equation means $(x - iy)^2 = \frac{a - ib}{c - id}$.",
             r"Take the modulus of both sides: $|x - iy|^2 = \frac{|a - ib|}{|c - id|}$.",
             r"So $x^2 + y^2 = \frac{\sqrt{a^2 + b^2}}{\sqrt{c^2 + d^2}}$.",
             r"Square both sides."],
      answer=r"$(x^2 + y^2)^2 = \frac{a^2 + b^2}{c^2 + d^2}$ (proved).",
      verify=[r"eq(expand((2 - i_)**2*(1 - i_)), -1 - 7*i_)", r"eq((2**2 + 1**2)**2, R((-1)**2 + 7**2, 1**2 + 1**2))"]),
    q(qid="misc.q5", kind="misc", level="easy", page=86, assign="c",
      question=r"""If $z_1 = 2 - i$, $z_2 = 1 + i$, find $\left|\frac{z_1 + z_2 + 1}{z_1 - z_2 + 1}\right|$.""",
      steps=[r"$z_1 + z_2 + 1 = 4$ and $z_1 - z_2 + 1 = 2 - 2i$.",
             r"The modulus is $\frac{4}{|2 - 2i|} = \frac{4}{2\sqrt{2}} = \sqrt{2}$."],
      answer=r"$\sqrt{2}$",
      verify=[r"eq(abs(((2 - i_) + (1 + i_) + 1)/((2 - i_) - (1 + i_) + 1)), sqrt(2))"]),
    q(qid="misc.q6", kind="misc", level="medium", page=86, assign="b",
      question=r"""If $a + ib = \frac{(x + i)^2}{2x^2 + 1}$, prove that $a^2 + b^2 = \frac{(x^2 + 1)^2}{(2x^2 + 1)^2}$.""",
      hints=[r"Take the modulus of both sides. Is the denominator real and positive?",
             r"Use $|z^2| = |z|^2$ with $z = x + i$."],
      errors=[(r"Writing $(x + i)^2 = x^2 + 1$", r"$(x + i)^2 = x^2 - 1 + 2xi$. It is $|x + i|^2$ that equals $x^2 + 1$."),
              (r"Taking $|(x + i)^2| = x^2 - 1$", r"$x^2 - 1$ is only the real part of the square.")],
      steps=[r"Here $x$, $a$ and $b$ are real, so $2x^2 + 1$ is a positive real number.",
             r"$|a + ib| = \frac{|(x + i)^2|}{2x^2 + 1} = \frac{|x + i|^2}{2x^2 + 1} = \frac{x^2 + 1}{2x^2 + 1}$.",
             r"Square both sides, using $|a + ib|^2 = a^2 + b^2$."],
      answer=r"$a^2 + b^2 = \frac{(x^2 + 1)^2}{(2x^2 + 1)^2}$ (proved).",
      verify=[r"eq(abs(expand((2 + i_)**2)/9)**2, R((2**2 + 1)**2, (2*2**2 + 1)**2))"]),
    q(qid="misc.q7", kind="misc", level="medium", page=86, assign="c",
      question=r"""Let $z_1 = 2 - i$, $z_2 = -2 + i$. Find
(i) $\text{Re}\left(\frac{z_1 z_2}{\overline{z_1}}\right)$,
(ii) $\text{Im}\left(\frac{1}{z_1 \overline{z_1}}\right)$.""",
      steps=[r"(i) $z_1 z_2 = (2 - i)(-2 + i) = -3 + 4i$ and $\overline{z_1} = 2 + i$.",
             r"$\frac{-3 + 4i}{2 + i} = \frac{(-3 + 4i)(2 - i)}{5} = \frac{-2 + 11i}{5}$, so the real part is $-\frac{2}{5}$.",
             r"(ii) $z_1 \overline{z_1} = |z_1|^2 = 5$, so $\frac{1}{z_1 \overline{z_1}} = \frac{1}{5}$, a real number."],
      answer=r"(i) $-\frac{2}{5}$ (ii) $0$",
      verify=[r"eq(re(expand_complex((2 - i_)*(-2 + i_)/(2 + i_))), -R(2,5))",
              r"eq(im(expand_complex(1/((2 - i_)*(2 + i_)))), 0)"]),
    q(qid="misc.q8", kind="misc", level="medium", page=86, assign="a", video=V601,
      question=r"""Find the real numbers $x$ and $y$ if $(x - iy)(3 + 5i)$ is the conjugate of $-6 - 24i$.""",
      steps=[r"The conjugate of $-6 - 24i$ is $-6 + 24i$.",
             r"$(x - iy)(3 + 5i) = (3x + 5y) + i(5x - 3y)$.",
             r"Equate parts: $3x + 5y = -6$ and $5x - 3y = 24$.",
             r"Multiply the first by $3$ and the second by $5$ and add: $34x = 102$, so $x = 3$.",
             r"Then $9 + 5y = -6$, so $y = -3$."],
      answer=r"$x = 3$, $y = -3$.",
      verify=[r"eq((3 - i_*(-3))*(3 + 5*i_), conjugate(-6 - 24*i_))"]),
    q(qid="misc.q9", kind="misc", level="easy", page=86, assign="c",
      question=r"""Find the modulus of $\frac{1 + i}{1 - i} - \frac{1 - i}{1 + i}$.""",
      steps=[r"$\frac{1 + i}{1 - i} = \frac{(1 + i)^2}{2} = i$ and $\frac{1 - i}{1 + i} = \frac{(1 - i)^2}{2} = -i$.",
             r"The difference is $i - (-i) = 2i$, whose modulus is $2$."],
      answer=r"$2$",
      verify=[r"eq(abs(expand_complex((1 + i_)/(1 - i_) - (1 - i_)/(1 + i_))), 2)"]),
    q(qid="misc.q10", kind="misc", level="medium", page=86, assign="b",
      question=r"""If $(x + iy)^3 = u + iv$, then show that $\frac{u}{x} + \frac{v}{y} = 4(x^2 - y^2)$.""",
      hints=[r"Expand $(x + iy)^3$ with the cube identity and separate the real and imaginary parts.",
             r"Equate parts to find $u$ and $v$, then divide $u$ by $x$ and $v$ by $y$."],
      errors=[(r"$u = x^3 + 3xy^2$", r"$(iy)^2 = -y^2$, so the third term is $-3xy^2$."),
              (r"$v = 3x^2 y + y^3$", r"$(iy)^3 = -iy^3$.")],
      steps=[r"Here $x, y, u, v$ are real, with $x \neq 0$ and $y \neq 0$.",
             r"$(x + iy)^3 = x^3 + 3x^2(iy) + 3x(iy)^2 + (iy)^3 = (x^3 - 3xy^2) + i(3x^2 y - y^3)$.",
             r"So $u = x^3 - 3xy^2$ and $v = 3x^2 y - y^3$.",
             r"$\frac{u}{x} + \frac{v}{y} = (x^2 - 3y^2) + (3x^2 - y^2) = 4(x^2 - y^2)$."],
      answer=r"$\frac{u}{x} + \frac{v}{y} = 4(x^2 - y^2)$ (shown).",
      verify=[r"eq((x**3 - 3*x*y**2) + i_*(3*x**2*y - y**3), expand((x + i_*y)**3))",
              r"eq((x**3 - 3*x*y**2)/x + (3*x**2*y - y**3)/y, 4*(x**2 - y**2))"]),
    q(qid="misc.q11", kind="misc", level="hard", page=86, assign="a", video=V602,
      question=r"""If $\alpha$ and $\beta$ are different complex numbers with $|\beta| = 1$, then find $\left|\frac{\beta - \alpha}{1 - \overline{\alpha}\beta}\right|$.""",
      steps=[r"Since $|\beta| = 1$, we have $\beta\,\overline{\beta} = |\beta|^2 = 1$.",
             r"$1 - \overline{\alpha}\beta = \beta\,\overline{\beta} - \overline{\alpha}\beta = \beta(\overline{\beta} - \overline{\alpha}) = \beta\,\overline{(\beta - \alpha)}$.",
             r"So $|1 - \overline{\alpha}\beta| = |\beta|\,|\overline{\beta - \alpha}| = |\beta - \alpha|$.",
             r"Since $\alpha \neq \beta$, $|\beta - \alpha| \neq 0$, so the denominator is non-zero and the quotient of the moduli is $1$."],
      answer=r"$1$",
      verify=[r"eq(abs(expand_complex((R(3,5) + R(4,5)*i_ - (2 + i_))/(1 - conjugate(2 + i_)*(R(3,5) + R(4,5)*i_)))), 1)"]),
    q(qid="misc.q12", kind="misc", level="medium", page=86, assign="b",
      question=r"""Find the number of non-zero integral solutions of the equation $|1 - i|^x = 2^x$.""",
      hints=[r"Find $|1 - i|$ first.",
             r"Write both sides as powers of $2$ and compare the exponents."],
      errors=[(r"One solution, $x = 0$", r"The question asks only for non-zero integers, and $x = 0$ is not one."),
              (r"Taking $|1 - i| = 2$", r"$|1 - i| = \sqrt{1 + 1} = \sqrt{2}$.")],
      steps=[r"$|1 - i| = \sqrt{2}$.",
             r"So $(\sqrt{2})^x = 2^x$, that is, $2^{\frac{x}{2}} = 2^x$.",
             r"Hence $\frac{x}{2} = x$, which gives $x = 0$ only.",
             r"There is no non-zero integer solution."],
      answer=r"$0$ (there are no non-zero integral solutions).",
      verify=[r"eq(abs(1 - i_), sqrt(2))", r"all(sqrt(2)**k_ != Integer(2)**k_ for k_ in range(-12, 13) if k_ != 0)"]),
    q(qid="misc.q13", kind="misc", level="medium", page=86, assign="c",
      question=r"""If $(a + ib)(c + id)(e + if)(g + ih) = A + iB$, then show that
$(a^2 + b^2)(c^2 + d^2)(e^2 + f^2)(g^2 + h^2) = A^2 + B^2$.""",
      steps=[r"All the letters $a$ to $h$, $A$ and $B$ stand for real numbers.",
             r"Take the modulus of both sides and use the product rule repeatedly: $|a + ib|\,|c + id|\,|e + if|\,|g + ih| = |A + iB|$.",
             r"Square both sides. Each $|p + iq|^2$ equals $p^2 + q^2$."],
      answer=r"The identity follows by squaring the moduli (shown).",
      verify=[r"eq(abs(expand((1 + 2*i_)*(3 + 4*i_)*(5 + 6*i_)*(7 + 8*i_)))**2, 5*25*61*113)"]),
    q(qid="misc.q14", kind="misc", level="medium", page=86, assign="b",
      question=r"""If $\left(\frac{1 + i}{1 - i}\right)^m = 1$, then find the least positive integral value of $m$.""",
      hints=[r"Simplify $\frac{1 + i}{1 - i}$ before thinking about the power.",
             r"Which is the smallest positive power of that number which equals $1$?"],
      errors=[(r"$m = 2$", r"$i^2 = -1$, not $1$."),
              (r"$m = 0$", r"The question asks for a positive integer.")],
      steps=[r"$\frac{1 + i}{1 - i} = \frac{(1 + i)^2}{(1 - i)(1 + i)} = \frac{2i}{2} = i$.",
             r"So $i^m = 1$. This holds exactly when $m$ is a multiple of $4$.",
             r"The least positive such $m$ is $4$."],
      answer=r"$m = 4$",
      verify=[r"eq(expand_complex((1 + i_)/(1 - i_)), i_)", r"[k_ for k_ in range(1, 9) if i_**k_ == 1][0] == 4"]),

    # -------------------------------------------------------- chapter test (30 marks)
    q(qid="test.q1", kind="test", level="easy",
      question=r"""If $(2x - 3) + i(y + 1) = 7 - 4i$, where $x, y$ are real, then $(x, y)$ is
(A) $(5, -5)$
(B) $(2, -5)$
(C) $(5, 3)$
(D) $(5, -3)$""",
      steps=[r"$2x - 3 = 7$ gives $x = 5$.", r"$y + 1 = -4$ gives $y = -5$."],
      answer=r"(A) $(5, -5)$",
      marking=[(r"Correct option", 1)],
      verify=[r"eq((2*5 - 3) + i_*(-5 + 1), 7 - 4*i_)"]),
    q(qid="test.q2", kind="test", level="easy",
      question=r"""$(1 + 2i)(3 - i)$ equals
(A) $3 - 2i$
(B) $5 + 5i$
(C) $1 + 5i$
(D) $5 - 7i$""",
      steps=[r"$(1 + 2i)(3 - i) = 3 - i + 6i - 2i^2 = 5 + 5i$."],
      answer=r"(B) $5 + 5i$",
      marking=[(r"Correct option", 1)],
      verify=[r"eq((1 + 2*i_)*(3 - i_), 5 + 5*i_)"]),
    q(qid="test.q3", kind="test", level="easy",
      question=r"""$i^{103}$ equals
(A) $1$
(B) $i$
(C) $-1$
(D) $-i$""",
      steps=[r"$103 = 4 \times 25 + 3$, so $i^{103} = i^3 = -i$."],
      answer=r"(D) $-i$",
      marking=[(r"Correct option", 1)],
      verify=[r"eq(i_**103, -i_)"]),
    q(qid="test.q4", kind="test", level="medium",
      question=r"""The modulus of $\frac{3 - 4i}{1 + i}$ is
(A) $5$
(B) $5\sqrt{2}$
(C) $\frac{5}{\sqrt{2}}$
(D) $\frac{1}{\sqrt{2}}$""",
      steps=[r"$\frac{|3 - 4i|}{|1 + i|} = \frac{5}{\sqrt{2}}$."],
      answer=r"(C) $\frac{5}{\sqrt{2}}$",
      marking=[(r"Correct option", 1)],
      verify=[r"eq(abs(expand_complex((3 - 4*i_)/(1 + i_))), 5/sqrt(2))"]),
    q(qid="test.q5", kind="test", level="easy",
      question=r"""In the Argand plane, the points representing $5 - 2i$ and $5 + 2i$ are mirror images of each other in
(A) the real axis
(B) the imaginary axis
(C) the line $y = x$
(D) the line $y = -x$""",
      steps=[r"The two numbers are conjugates of each other, and conjugation reflects in the real axis."],
      answer=r"(A) the real axis",
      marking=[(r"Correct option", 1)],
      verify=[r"eq(conjugate(5 - 2*i_), 5 + 2*i_)"]),
    q(qid="test.q6", kind="test", level="medium",
      question=r"""The additive inverse and the multiplicative inverse of $i$ are, in this order,
(A) $-i$ and $i$
(B) $-i$ and $-i$
(C) $i$ and $-i$
(D) $-1$ and $1$""",
      steps=[r"$i + (-i) = 0$, so the additive inverse is $-i$.",
             r"$i(-i) = 1$, so the multiplicative inverse is also $-i$."],
      answer=r"(B) $-i$ and $-i$",
      marking=[(r"Correct option", 1)],
      verify=[r"eq(i_ + (-i_), 0)", r"eq(i_*(-i_), 1)"]),
    q(qid="test.q7", kind="test", level="medium", competency=True,
      question=r"""Assertion (A): $\sqrt{-9} \times \sqrt{-16} = -12$.
Reason (R): $\sqrt{a} \times \sqrt{b} = \sqrt{ab}$ holds for all real numbers $a$ and $b$.
Choose the correct option.
(A) Both A and R are true and R is the correct explanation of A.
(B) Both A and R are true but R is not the correct explanation of A.
(C) A is true but R is false.
(D) A is false but R is true.""",
      steps=[r"$\sqrt{-9}\,\sqrt{-16} = (3i)(4i) = -12$, so A is true.",
             r"R fails when both numbers are negative: it would give $\sqrt{144} = 12$. So R is false."],
      answer=r"(C)",
      marking=[(r"Correct option", 1)],
      verify=[r"eq(sqrt(-9)*sqrt(-16), -12)", r"sqrt((-9)*(-16)) == 12"]),
    q(qid="test.q8", kind="test", level="medium", competency=True,
      question=r"""A communications engineer describes the effect of each stage of an amplifier on a certain signal by a complex number. Stage P multiplies the signal by $p = 3 - 4i$ and stage Q by $q = 1 + i$. The strength factor of a stage is the modulus of its number, and stages joined one after another multiply their numbers.
(i) Find the strength factor of each stage.
(ii) Find the number $pq$ of the combined system in the form $a + ib$.
(iii) Verify that the strength factor of the combined system is the product of the two strength factors.
(iv) A third stage must undo stage P, that is, its number $r$ satisfies $pr = 1$. Find $r$.""",
      steps=[r"(i) $|p| = \sqrt{9 + 16} = 5$ and $|q| = \sqrt{2}$.",
             r"(ii) $pq = (3 - 4i)(1 + i) = 3 + 3i - 4i + 4 = 7 - i$.",
             r"(iii) $|7 - i| = \sqrt{50} = 5\sqrt{2} = |p|\,|q|$.",
             r"(iv) $r = \frac{\overline{p}}{|p|^2} = \frac{3 + 4i}{25}$."],
      answer=r"(i) $5$ and $\sqrt{2}$ (ii) $7 - i$ (iii) both are $5\sqrt{2}$ (iv) $\frac{3}{25} + \frac{4}{25}i$",
      marking=[(r"(i) Both moduli", 1), (r"(ii) Product $7 - i$", 1),
               (r"(iii) Modulus of the product and comparison", 1), (r"(iv) Inverse of $p$", 1)],
      verify=[r"eq((3 - 4*i_)*(1 + i_), 7 - i_)", r"eq(abs(7 - i_), 5*sqrt(2))",
              r"eq((3 - 4*i_)*(R(3,25) + R(4,25)*i_), 1)"]),
    q(qid="test.q9", kind="test", level="medium", competency=True,
      question=r"""A designer draws a logo on the Argand plane, with one unit equal to one centimetre. The corner P represents $z = 4 + 3i$. The logo is symmetric about the real axis, so there is a corner Q that is the mirror image of P in the real axis. O is the origin.
(i) Write the complex number represented by Q.
(ii) Find the distances OP and OQ.
(iii) Find the length PQ.
(iv) Find the area of triangle OPQ.""",
      steps=[r"(i) Q represents $\overline{z} = 4 - 3i$.",
             r"(ii) $OP = |4 + 3i| = 5$ cm and $OQ = |4 - 3i| = 5$ cm.",
             r"(iii) P and Q have the same real part and imaginary parts $3$ and $-3$, so $PQ = 6$ cm.",
             r"(iv) Take PQ as base. The height from O is $4$ cm, so the area is $\frac{1}{2} \times 6 \times 4 = 12$ square centimetres."],
      answer=r"(i) $4 - 3i$ (ii) $5$ cm each (iii) $6$ cm (iv) $12$ square centimetres",
      marking=[(r"(i) Conjugate", 1), (r"(ii) Both distances", 1), (r"(iii) Length of PQ", 1), (r"(iv) Area", 1)],
      verify=[r"eq(conjugate(4 + 3*i_), 4 - 3*i_)", r"eq(abs(4 + 3*i_), 5)", r"eq(R(1,2)*6*4, 12)"]),
    q(qid="test.q10", kind="test", level="medium", competency=True,
      question=r"""A program starts with $S = 0$ and, for $n = 1, 2, 3, \dots, 30$ in turn, adds $i^n$ to $S$. Find the final value of $S$ in the form $a + ib$.""",
      steps=[r"$S = i + i^2 + \dots + i^{30}$.",
             r"Any four consecutive powers add to $0$. The first $28$ terms make $7$ such blocks.",
             r"So $S = i^{29} + i^{30} = i - 1$."],
      answer=r"$-1 + i$",
      marking=[(r"Grouping into blocks of four with sum $0$", 1), (r"Reducing $i^{29}$ and $i^{30}$", 1),
               (r"Answer in the form $a + ib$", 1)],
      verify=[r"eq(sum(i_**k_ for k_ in range(1, 31)), -1 + i_)"]),
    q(qid="test.q11", kind="test", level="medium", competency=True,
      question=r"""In an alternating current circuit, the voltage $V$, current $I$ and impedance $Z$ are complex numbers with $V = IZ$. If $V = 10 + 5i$ volts and $Z = 3 + 4i$ ohms, find the current $I$ in the form $a + ib$ and find $|I|$.""",
      steps=[r"$I = \frac{V}{Z} = \frac{10 + 5i}{3 + 4i} \times \frac{3 - 4i}{3 - 4i}$.",
             r"$= \frac{30 - 40i + 15i + 20}{25} = \frac{50 - 25i}{25} = 2 - i$ amperes.",
             r"$|I| = \sqrt{4 + 1} = \sqrt{5}$ amperes."],
      answer=r"$I = 2 - i$ amperes and $|I| = \sqrt{5}$ amperes.",
      marking=[(r"$I = \frac{V}{Z}$ and multiplying by the conjugate", 1), (r"$I = 2 - i$", 1), (r"$|I| = \sqrt{5}$", 1)],
      verify=[r"eq((10 + 5*i_)/(3 + 4*i_), 2 - i_)", r"eq(abs(2 - i_), sqrt(5))"]),
    q(qid="test.q12", kind="test", level="easy",
      question=r"""Express $(7 - 2i) - (3 + 5i) + i(2 - i)$ in the form $a + ib$.""",
      steps=[r"$i(2 - i) = 2i - i^2 = 1 + 2i$.",
             r"$(7 - 2i) - (3 + 5i) + (1 + 2i) = 5 - 5i$."],
      answer=r"$5 - 5i$",
      marking=[(r"Simplifying $i(2 - i)$", 1), (r"Collecting real and imaginary parts", 1)],
      verify=[r"eq((7 - 2*i_) - (3 + 5*i_) + i_*(2 - i_), 5 - 5*i_)"]),
    q(qid="test.q13", kind="test", level="medium",
      question=r"""Express $(1 - 2i)^3$ in the form $a + ib$.""",
      steps=[r"$(1 - 2i)^3 = 1 - 3(2i) + 3(2i)^2 - (2i)^3$.",
             r"$= 1 - 6i - 12 + 8i = -11 + 2i$."],
      answer=r"$-11 + 2i$",
      marking=[(r"Correct expansion with the cube identity", 1), (r"Reducing powers of $i$ and final answer", 1)],
      verify=[r"eq((1 - 2*i_)**3, -11 + 2*i_)"]),
    q(qid="test.q14", kind="test", level="hard",
      question=r"""Let $z_1 = 2 + 3i$ and $z_2 = 1 - 2i$.
(i) Find $\overline{z_1}$, $|z_2|$ and $z_1 z_2$.
(ii) Verify that $\overline{z_1 z_2} = \overline{z_1}\,\overline{z_2}$.
(iii) Express $\frac{z_1}{z_2}$ in the form $a + ib$.
(iv) Prove that $\left|\frac{w_1}{w_2}\right| = \frac{|w_1|}{|w_2|}$ for complex numbers $w_1, w_2$ with $w_2 \neq 0$, using $|w_1 w_2| = |w_1|\,|w_2|$. Then use it to check the modulus of your answer to (iii).""",
      steps=[r"(i) $\overline{z_1} = 2 - 3i$, $|z_2| = \sqrt{5}$ and $z_1 z_2 = 2 - 4i + 3i + 6 = 8 - i$.",
             r"(ii) $\overline{z_1 z_2} = 8 + i$ and $\overline{z_1}\,\overline{z_2} = (2 - 3i)(1 + 2i) = 8 + i$.",
             r"(iii) $\frac{z_1}{z_2} = \frac{(2 + 3i)(1 + 2i)}{5} = -\frac{4}{5} + \frac{7}{5}i$.",
             r"(iv) Let $w = \frac{w_1}{w_2}$. Then $w w_2 = w_1$, so $|w|\,|w_2| = |w_1|$. Since $|w_2| \neq 0$, $|w| = \frac{|w_1|}{|w_2|}$.",
             r"Check: $\frac{\sqrt{16 + 49}}{5} = \frac{\sqrt{65}}{5}$ and $\frac{|z_1|}{|z_2|} = \frac{\sqrt{13}}{\sqrt{5}} = \frac{\sqrt{65}}{5}$."],
      answer=r"(i) $2 - 3i$, $\sqrt{5}$, $8 - i$ (ii) both equal $8 + i$ (iii) $-\frac{4}{5} + \frac{7}{5}i$ (iv) proved; both moduli equal $\frac{\sqrt{65}}{5}$",
      marking=[(r"(i) All three values", 1), (r"(ii) Both sides computed", 1), (r"(iii) Quotient using the conjugate", 1),
               (r"(iv) Proof from the product rule", 1), (r"(iv) Numerical check", 1)],
      verify=[r"eq((2 + 3*i_)*(1 - 2*i_), 8 - i_)", r"eq((2 - 3*i_)*(1 + 2*i_), 8 + i_)",
              r"eq((2 + 3*i_)/(1 - 2*i_), -R(4,5) + R(7,5)*i_)", r"eq(sqrt(65)/5, sqrt(13)/sqrt(5))"]),
]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name=r"Choosing the Right Method",
        sections=["4.1", "4.2", "4.3", "4.4", "4.5"],
        objective=r"Choose and combine methods to solve mixed problems on complex numbers.",
        key_terms=["method", "modulus on both sides"],
        summary=r"Match each kind of question with a method, and use modulus or conjugate on both sides to shorten proofs.",
        concepts=[
            concept(
                name=r"A Map of Methods",
                role="apply",
                pages="85 to 86",
                objective=r"Select an efficient method for a mixed problem before calculating.",
                bloom="Evaluate",
                key_terms=["strategy"],
                misconceptions=["MC3", "MC7"],
                blocks=[
                    ("text", r"""Read the question, then choose.
1. Write in the form $a + ib$: expand, use $i^2 = -1$; for a quotient, multiply by the conjugate of the denominator.
2. High powers: use the cycle of $i$, or simplify the base first.
3. Real unknowns: bring both sides to the form $a + ib$ and equate parts.
4. Modulus of a product or quotient: use the modulus rules without expanding.
5. A square root of a negative number: write it with $i$ first."""),
                    ("predict", r"""Which method would you choose for $\left|\frac{(2 + i)^5}{(1 - 2i)^3}\right|$? Check: use the modulus rules, giving $\frac{(\sqrt{5})^5}{(\sqrt{5})^3} = 5$."""),
                    ("watch_for", r"""Two shortcuts that are not allowed: $\sqrt{a}\sqrt{b} = \sqrt{ab}$ with both $a, b$ negative, and $\frac{1}{a + ib} = \frac{1}{a} + \frac{1}{ib}$."""),
                ],
            ),
            concept(
                name=r"Act on Both Sides",
                role="apply",
                pages="85 to 86",
                objective=r"Prove relations between real and imaginary parts by taking the modulus or the conjugate of both sides.",
                bloom="Analyse",
                key_terms=["modulus", "conjugate"],
                misconceptions=["MC4"],
                blocks=[
                    ("text", r"""If two complex numbers are equal, then their moduli are equal and their conjugates are equal.
So from $x + iy = w$, with $x, y$ real, you may write both $\sqrt{x^2 + y^2} = |w|$ and $x - iy = \overline{w}$."""),
                    ("teaching_example", r"""If $x + iy = \frac{2 + i}{2 - i}$ with $x, y$ real, find $x^2 + y^2$ without finding $x$ and $y$. Complete the steps.
Step 1: $|x + iy| = \frac{\boxed{?}}{\boxed{?}}$.
Step 2: $x^2 + y^2 = \boxed{?}$.
Check: $\frac{\sqrt{5}}{\sqrt{5}}$; the value is $1$."""),
                    ("watch_for", r"""Take the modulus across products and quotients only. It does not split over sums: $|z_1 + z_2|$ is usually not $|z_1| + |z_2|$."""),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg7", "eg8"],
           summary=r"A conjugate of a quotient and a proof about real and imaginary parts."),
    qtopic(group="Miscellaneous Exercise", qids=["misc.q%d" % k for k in range(1, 15)],
           summary=r"Fourteen mixed questions from the whole chapter."),
    qtopic(group="Chapter Test", qids=["test.q%d" % k for k in range(1, 15)],
           summary=r"A test of $30$ marks with multiple choice, reasoning, case based, short and long questions."),
    topic(
        name=r"Chapter Summary",
        kind="summary",
        sections=["4.1", "4.2", "4.3", "4.4", "4.5"],
        summary=r"The summary sheet of definitions and formulas and a concept map of the chapter.",
        concepts=[
            concept(
                name=r"Summary Sheet and Concept Map",
                role="reflect",
                pages="87",
                refs=["Summary"],
                blocks=[
                    ("summary", r"""1. A number of the form $a + ib$, where $a, b$ are real, is a complex number; $a$ is its real part and $b$ its imaginary part.
2. $a + ib = c + id$ exactly when $a = c$ and $b = d$.
3. For $z_1 = a + ib$ and $z_2 = c + id$: $z_1 + z_2 = (a + c) + i(b + d)$ and $z_1 z_2 = (ac - bd) + i(ad + bc)$.
4. For $z = a + ib \neq 0$ (that is, $a^2 + b^2 \neq 0$) the multiplicative inverse is $\frac{a}{a^2 + b^2} + i\,\frac{-b}{a^2 + b^2}$, and $z \cdot z^{-1} = 1 + i0 = 1$.
5. For any integer $k$: $i^{4k} = 1$, $i^{4k + 1} = i$, $i^{4k + 2} = -1$, $i^{4k + 3} = -i$.
6. The conjugate of $z = a + ib$ is $\overline{z} = a - ib$."""),
                    ("formula", r"""Further results from this chapter.
For $a > 0$: $\sqrt{-a} = \sqrt{a}\,i$.
$|z| = \sqrt{a^2 + b^2}$, $z\,\overline{z} = |z|^2$, $z^{-1} = \frac{\overline{z}}{|z|^2}$ for $z \neq 0$.
$|z_1 z_2| = |z_1|\,|z_2|$ and $\overline{z_1 z_2} = \overline{z_1}\,\overline{z_2}$.
$\overline{z_1 \pm z_2} = \overline{z_1} \pm \overline{z_2}$; for $z_2 \neq 0$, $\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}$ and $\overline{\left(\frac{z_1}{z_2}\right)} = \frac{\overline{z_1}}{\overline{z_2}}$.
In the Argand plane, $x + iy$ is the point $(x, y)$, $|z|$ is its distance from the origin and $\overline{z}$ is its reflection in the real axis."""),
                    ("text", r"""Concept map.
Equation $x^2 + 1 = 0$ forces us to define the number $i$.
The number $i$ builds complex numbers $a + ib$.
Complex numbers can be added, subtracted, multiplied and divided.
Multiplication gives the cycle of powers of $i$ and the usual identities.
Conjugate and modulus give the multiplicative inverse and division.
The Argand plane shows modulus as distance and conjugate as reflection."""),
                    ("checklist", r"""Before the next chapter, I can calculate in the form $a + ib$, use $i$ for square roots of negatives, use modulus and conjugate, and draw numbers in the Argand plane."""),
                ],
            ),
        ],
    ),
]

MODULE = module(
    mid="M6",
    title=r"Mixed Revision",
    short="Revision",
    sections="4.1 to 4.5",
    pages="85 to 88",
    summary=r"Mixed examples, the miscellaneous exercise, a chapter test and the chapter summary.",
    objectives=[
        r"Choose methods for mixed problems on complex numbers.",
        r"Prove relations using modulus and conjugate.",
        r"Show command of the whole chapter in a test of $30$ marks.",
    ],
    success=[
        r"I can decide on a method before calculating.",
        r"I can write full step by step solutions.",
        r"I can state the main formulas from memory.",
    ],
    minutes=150,
    recall=[
        (r"Which point represents the conjugate of $x + iy$?", r"$(x, -y)$.", "previous module"),
        (r"What is the distance from the origin of the point representing $1 - i$?", r"$\sqrt{2}$.", "previous module"),
        (r"From the chapter on sets: is the set of real numbers a subset of the set of complex numbers?",
         r"Yes, since every real $a$ equals $a + i0$.", "Class 11, Sets"),
    ],
    progression={
        "Hook": (r"A power of a quotient that needs no expansion.", "Card: A Map of Methods"),
        "Recall": (r"Conjugate, distance and sets of numbers.", "Recall questions on the first card"),
        "Explore": (r"Students compare methods for the same problem.", "Card: A Map of Methods"),
        "Understand": (r"Why taking the modulus of both sides is valid.", "Card: Act on Both Sides"),
        "Formalise": (r"The summary sheet of definitions and formulas.", "Chapter Summary"),
        "Derive and Prove": (r"Proofs in Example 8 and the miscellaneous questions.", "eg8, misc.q2, misc.q4, misc.q6, misc.q10, misc.q13"),
        "Apply": (r"Miscellaneous examples.", "eg7, eg8"),
        "Practise": (r"Miscellaneous Exercise questions 1 to 14.", "misc.q1 to misc.q14, C4-V601, C4-V602"),
        "Challenge": (r"Chapter test with case based and long questions.", "test.q1 to test.q14"),
        "Reflect": (r"Summary sheet and concept map.", "Chapter Summary"),
    },
    misconceptions=["MC3", "MC4", "MC7"],
    topics=TOPICS,
    questions=QUESTIONS,
    revision=True,
)
