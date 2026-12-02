# -*- coding: utf-8 -*-
from dsl import module, topic, qtopic, concept, q, video, tool15, diagram

# ------------------------------------------------------------------ videos
V401 = video(
    vid="C4-V401",
    title=r"Modulus, conjugate and the inverse",
    concept=r"Modulus, conjugate and the formula $z^{-1} = \frac{\overline{z}}{|z|^2}$",
    pages="81 to 82",
    objective=r"Use the conjugate and modulus to invert and divide complex numbers.",
    category="Concept explanation",
    scenes=[
        ("0:00-1:10",
         r"Take $z = a + ib$. Its modulus is the non-negative real number root of $a$ squared plus $b$ squared. Its conjugate keeps $a$ and changes the sign of $b$.",
         r"$|z| = \sqrt{a^2 + b^2}$ and $\overline{z} = a - ib$ side by side."),
        ("1:10-2:00",
         r"Be careful with the order of terms. In minus three $i$ minus five, only the sign of the $i$ term changes. We get three $i$ minus five.",
         r"$\overline{-3i - 5} = 3i - 5$, with $-5$ underlined as unchanged."),
        ("2:00-3:10",
         r"Now multiply $z$ by its conjugate. The $i$ terms cancel and we get $a$ squared plus $b$ squared, which is the modulus squared.",
         r"$(a + ib)(a - ib) = a^2 + b^2 = |z|^2$."),
        ("3:10-4:00",
         r"Divide both sides by $z$ times the modulus squared. For non-zero $z$ the inverse is the conjugate divided by the modulus squared.",
         r"$z^{-1} = \frac{\overline{z}}{|z|^2}$ boxed."),
        ("4:00-5:00",
         r"Let us invert two minus three $i$. The conjugate is two plus three $i$ and the modulus squared is thirteen.",
         r"$(2 - 3i)^{-1} = \frac{2}{13} + \frac{3}{13}i$; then the same result by multiplying top and bottom by $2 + 3i$."),
        ("5:00-7:00",
         r"The same step divides any two complex numbers: multiply top and bottom by the conjugate of the bottom. Watch it on a quotient with root two, and then on a negative power of $i$.",
         r"$\frac{5 + \sqrt{2}i}{1 - \sqrt{2}i} = 1 + 2\sqrt{2}i$ and $i^{-35} = i$."),
    ],
    equations=[r"$|z| = \sqrt{a^2 + b^2}$", r"$\overline{z} = a - ib$", r"$z\,\overline{z} = |z|^2$",
               r"$z^{-1} = \frac{\overline{z}}{|z|^2}$"],
    examples=["Example 5", "Example 6"],
    pauses=[
        ("1:15", r"What is the conjugate of $-3i - 5$?", r"$3i - 5$"),
        ("4:05", r"Find the conjugate and $|z|^2$ for $z = 2 - 3i$.", r"$2 + 3i$ and $13$."),
        ("5:40", r"What would you multiply top and bottom by in $\frac{5 + \sqrt{2}i}{1 - \sqrt{2}i}$?", r"$1 + \sqrt{2}i$"),
    ],
    takeaway=r"Multiplying by the conjugate turns a complex denominator into a real one.",
    minutes=7,
    post_check=[
        (r"What is $|5 - 12i|$?", r"$13$"),
        (r"What is $\overline{4i}$?", r"$-4i$"),
        (r"What is $(1 + i)^{-1}$?", r"$\frac{1}{2} - \frac{1}{2}i$"),
    ],
    summary=r"Modulus and conjugate are defined, their product is shown to be real, the inverse formula follows and it is used on a reciprocal, a quotient and a negative power of $i$.",
)

V402 = video(
    vid="C4-V402",
    title=r"Five results on modulus and conjugate",
    concept=r"Conjugate of sums, products and quotients, and modulus of products and quotients",
    pages="81",
    objective=r"Prove the five results and use them without long calculation.",
    category="Mathematical derivations and proofs",
    scenes=[
        ("0:00-1:00",
         r"Conjugating changes the sign of the imaginary part. Add two numbers first and then conjugate, or conjugate first and then add: the results agree. The same is true for a difference.",
         r"$\overline{z_1 + z_2} = (a + c) - i(b + d) = \overline{z_1} + \overline{z_2}$."),
        ("1:00-2:20",
         r"For a product, compare the two sides term by term. Both give $ac$ minus $bd$, minus $i$ times $ad + bc$.",
         r"$\overline{z_1 z_2}$ and $\overline{z_1}\,\overline{z_2}$ expanded in two columns, matching lines highlighted."),
        ("2:20-3:00",
         r"For a quotient, write $w$ for $z_1$ over $z_2$, so $w z_2 = z_1$, and use the product result.",
         r"$\overline{w}\,\overline{z_2} = \overline{z_1}$, so $\overline{w} = \frac{\overline{z_1}}{\overline{z_2}}$ with $z_2 \neq 0$."),
        ("3:00-4:40",
         r"Now the modulus of a product. Square it, write it as a number times its conjugate, and regroup.",
         r"$|z_1 z_2|^2 = z_1 z_2\,\overline{z_1}\,\overline{z_2} = |z_1|^2 |z_2|^2$, then square roots."),
        ("4:40-5:40",
         r"The quotient rule for modulus follows in one line from the product rule.",
         r"$|w|\,|z_2| = |z_1|$, so $|w| = \frac{|z_1|}{|z_2|}$ with $z_2 \neq 0$."),
        ("5:40-7:00",
         r"One warning. Sums do not behave this way. Take one and $i$. The modulus of the sum is root two, but the moduli add to two.",
         r"$|1 + i| = \sqrt{2}$ against $|1| + |i| = 2$."),
    ],
    equations=[r"$\overline{z_1 \pm z_2} = \overline{z_1} \pm \overline{z_2}$",
               r"$\overline{z_1 z_2} = \overline{z_1}\,\overline{z_2}$", r"$|z_1 z_2| = |z_1|\,|z_2|$",
               r"$\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}$ for $z_2 \neq 0$"],
    examples=["none: concept only"],
    pauses=[
        ("1:05", r"Expand $\overline{z_1}\,\overline{z_2}$ yourself.", r"$(ac - bd) - i(ad + bc)$"),
        ("3:40", r"Why may we take square roots of both sides at the end?", r"Both $|z_1 z_2|$ and $|z_1||z_2|$ are non-negative."),
        ("5:45", r"Is $|z_1 + z_2| = |z_1| + |z_2|$ for $z_1 = 1$, $z_2 = i$?", r"No: $\sqrt{2} \neq 2$."),
    ],
    takeaway=r"Conjugation respects sums, products and quotients; modulus respects products and quotients but not sums.",
    minutes=7,
    post_check=[
        (r"What is $|(3 + 4i)(1 + i)|$?", r"$5\sqrt{2}$"),
        (r"True or false: $|z_1 + z_2| = |z_1| + |z_2|$ for all complex numbers.", r"False"),
    ],
    summary=r"The conjugate results are proved by components and the modulus results by multiplying a number with its conjugate, followed by a warning about sums.",
)

V403 = video(
    vid="C4-V403",
    title=r"The inverse of a number containing a surd",
    concept=r"Multiplicative inverse by the conjugate",
    pages="83",
    objective=r"Find the multiplicative inverse of $\sqrt{5} + 3i$.",
    category="Solved examples and problem solving",
    scenes=[
        ("0:00-0:30", r"Find the multiplicative inverse of root five plus three $i$.", r"$z = \sqrt{5} + 3i$."),
        ("0:30-1:10",
         r"The conjugate changes only the sign of the $i$ term. The modulus squared is five plus nine.",
         r"$\overline{z} = \sqrt{5} - 3i$, $|z|^2 = 5 + 9 = 14$."),
        ("1:10-1:50", r"The inverse is the conjugate over the modulus squared.",
         r"$z^{-1} = \frac{\sqrt{5}}{14} - \frac{3}{14}i$."),
        ("1:50-2:30", r"Check by multiplying: we should get one.",
         r"$\frac{(\sqrt{5} + 3i)(\sqrt{5} - 3i)}{14} = \frac{14}{14} = 1$."),
    ],
    equations=[r"$z^{-1} = \frac{\overline{z}}{|z|^2}$"],
    examples=["none: concept only"],
    pauses=[("0:35", r"What is $|z|^2$?", r"$14$")],
    takeaway=r"Conjugate on top, modulus squared below.",
    minutes=2.5,
    post_check=[
        (r"What is $(\sqrt{2} + i)^{-1}$?", r"$\frac{\sqrt{2}}{3} - \frac{1}{3}i$"),
        (r"What is $(2i)^{-1}$?", r"$-\frac{1}{2}i$"),
    ],
    summary=r"The inverse of a complex number with a surd real part is found using the conjugate and the modulus and then checked by multiplication.",
)

# ------------------------------------------------------------------ tool
T401 = tool15(
    tid="C4-T401",
    title=r"Conjugate and Modulus Test Bench",
    concept=r"Properties of modulus and conjugate",
    pages="81",
    objective=r"Test claimed properties on chosen numbers and separate laws from false claims.",
    purpose=r"This tool makes the difference between a property that always holds and a claim that fails visible.",
    tool_type="Algebraic property tester with exact arithmetic and a record of counter examples",
    stage="Explore",
    interface=[
        r"Number steppers for $a, b, c, d$ (integers from $-9$ to $9$) that build $z_1 = a + ib$ and $z_2 = c + id$.",
        r"A panel showing $\overline{z_1}$, $\overline{z_2}$, $|z_1|$ and $|z_2|$, updated at once, moduli kept as exact surds.",
        r"A list of claim cards: $|z_1 z_2| = |z_1||z_2|$; $\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}$; $\overline{z_1 z_2} = \overline{z_1}\,\overline{z_2}$; $\overline{z_1 \pm z_2} = \overline{z_1} \pm \overline{z_2}$; $\overline{\left(\frac{z_1}{z_2}\right)} = \frac{\overline{z_1}}{\overline{z_2}}$; $|z_1 + z_2| = |z_1| + |z_2|$; $|z_1 - z_2| = |z_1| - |z_2|$.",
        r"For each claim: a prediction switch (always true or can fail), then boxes where the student computes the left side and the right side before the tool reveals them.",
        r"A record table with the pair used, both sides and the verdict for that pair.",
        r"A second tab, Make it real: with two more steppers for the parts of $w$, the student chooses $w$ so that $z_1 w$ is a positive real number.",
    ],
    actions=[
        r"Predict for each claim whether it is always true.",
        r"Choose $z_1$ and $z_2$, compute both sides of one claim and compare with the tool.",
        r"Test each claim with at least three different pairs, including one with $b = 0$ and one with $d = 0$.",
        r"Hunt for a pair that breaks a claim and save it as a counter example.",
        r"Open Make it real and find $w$ for three different $z_1$. State the pattern in $w$ and in the value of $z_1 w$.",
    ],
    predict=[
        r"Will $|z_1 z_2|$ and $|z_1||z_2|$ agree for $z_1 = 2 + i$, $z_2 = -1 + 3i$?",
        r"Will $|z_1 + z_2|$ and $|z_1| + |z_2|$ agree for the same pair?",
        r"What could you multiply $5 - 7i$ by to get a positive real number?",
    ],
    notice=r"Five of the claims hold for every pair (where the divisor is non-zero). The two claims about the modulus of a sum or difference can fail. Also $z\,\overline{z} = |z|^2$, which gives $z^{-1} = \frac{\overline{z}}{|z|^2}$.",
    feedback=[
        (r"Marks a sum claim as always true after one pair that happens to work", r"One pair that works does not prove a claim. Try $z_1 = 1$ and $z_2 = i$."),
        (r"Computes $|c + id|$ as $\sqrt{c^2 - d^2}$", r"Square the real number $d$, not $id$: $|c + id| = \sqrt{c^2 + d^2}$."),
        (r"Writes the conjugate by changing the sign of the real part", r"Only the sign of the imaginary part changes."),
        (r"Chooses $w = z_1$ in Make it real", r"$z_1^2$ still has an imaginary part in general. Which sign must change so that the $i$ terms cancel?"),
        (r"Finds a valid counter example", r"Correct. One counter example is enough to show a claim is false."),
    ],
    challenge=r"Find pairs with $z_2 \neq 0$ for which $|z_1 + z_2| = |z_1| + |z_2|$ does hold. What do the pairs have in common?",
    rules=[
        r"$|a + ib| = \sqrt{a^2 + b^2}$ and $\overline{a + ib} = a - ib$.",
        r"Compare the two sides exactly (surds and fractions), never by rounded decimals.",
        r"Quotient claims are disabled when $z_2 = 0$, with a message that division is not defined.",
        r"$|z_1 - z_2| = |z_1| - |z_2|$ holds exactly when $z_2 = 0$ or $z_1 = t z_2$ with real $t \geq 1$. For such pairs say that it holds for this pair only.",
        r"$|z_1 + z_2| = |z_1| + |z_2|$ holds exactly when one number is zero or $z_2 = t z_1$ with $t > 0$. For such pairs say that it holds for this pair only.",
        r"In Make it real, accept any $w = k\,\overline{z_1}$ with real $k > 0$ when $z_1 \neq 0$.",
        r"When $z_1 = 0$, no $w$ gives a positive product: say so.",
    ],
    accessibility=r"One claim card at a time on phones. Verdicts are written as equal or not equal with an icon, not colour alone. Surds are read aloud correctly by screen readers.",
    minutes=12,
)

# ------------------------------------------------------------------ questions
QUESTIONS = [
    q(qid="eg5", kind="example", level="easy", page=82,
      question=r"""Find the multiplicative inverse of $2 - 3i$.""",
      steps=[r"Let $z = 2 - 3i$. Then $\overline{z} = 2 + 3i$ and $|z|^2 = 2^2 + (-3)^2 = 13$.",
             r"So $z^{-1} = \frac{\overline{z}}{|z|^2} = \frac{2 + 3i}{13} = \frac{2}{13} + \frac{3}{13}i$.",
             r"The same working another way: $z^{-1} = \frac{1}{2 - 3i} = \frac{2 + 3i}{(2 - 3i)(2 + 3i)} = \frac{2 + 3i}{2^2 - (3i)^2} = \frac{2 + 3i}{13}$."],
      answer=r"$\frac{2}{13} + \frac{3}{13}i$",
      verify=[r"eq((2 - 3*i_)*(R(2,13) + R(3,13)*i_), 1)"]),
    q(qid="eg6", kind="example", level="medium", page=82,
      question=r"""Express the following in the form $a + ib$:
(i) $\frac{5 + \sqrt{2}i}{1 - \sqrt{2}i}$
(ii) $i^{-35}$""",
      steps=[r"(i) Multiply the numerator and the denominator by $1 + \sqrt{2}i$: $\frac{5 + \sqrt{2}i}{1 - \sqrt{2}i} \times \frac{1 + \sqrt{2}i}{1 + \sqrt{2}i}$.",
             r"$= \frac{5 + 5\sqrt{2}i + \sqrt{2}i - 2}{1 - (\sqrt{2}i)^2} = \frac{3 + 6\sqrt{2}i}{1 + 2}$.",
             r"$= \frac{3(1 + 2\sqrt{2}i)}{3} = 1 + 2\sqrt{2}i$.",
             r"(ii) $i^{-35} = \frac{1}{i^{35}} = \frac{1}{(i^2)^{17}\, i} = \frac{1}{-i}$.",
             r"$= \frac{1}{-i} \times \frac{i}{i} = \frac{i}{-i^2} = i$."],
      answer=r"(i) $1 + 2\sqrt{2}i$ (ii) $0 + i$",
      verify=[r"eq((5 + sqrt(2)*i_)/(1 - sqrt(2)*i_), 1 + 2*sqrt(2)*i_)", r"eq(i_**(-35), i_)"]),

    q(qid="ex4.1.q11", kind="exercise", level="easy", page=83, assign="b",
      question=r"""Find the multiplicative inverse of $4 - 3i$.""",
      hints=[r"Write the conjugate of $4 - 3i$ and compute $|z|^2$.",
             r"Use $z^{-1} = \frac{\overline{z}}{|z|^2}$."],
      errors=[(r"$\frac{4 - 3i}{25}$", r"The numerator is the conjugate, so the sign of the imaginary part changes."),
              (r"$\frac{4 + 3i}{7}$", r"$|z|^2 = 4^2 + (-3)^2 = 25$, not $16 - 9$.")],
      steps=[r"$\overline{z} = 4 + 3i$ and $|z|^2 = 16 + 9 = 25$.",
             r"$z^{-1} = \frac{4 + 3i}{25}$."],
      answer=r"$\frac{4}{25} + \frac{3}{25}i$",
      verify=[r"eq((4 - 3*i_)*(R(4,25) + R(3,25)*i_), 1)"]),
    q(qid="ex4.1.q12", kind="exercise", level="medium", page=83, assign="a", video=V403,
      question=r"""Find the multiplicative inverse of $\sqrt{5} + 3i$.""",
      steps=[r"$\overline{z} = \sqrt{5} - 3i$ and $|z|^2 = 5 + 9 = 14$.",
             r"$z^{-1} = \frac{\sqrt{5} - 3i}{14}$."],
      answer=r"$\frac{\sqrt{5}}{14} - \frac{3}{14}i$",
      verify=[r"eq((sqrt(5) + 3*i_)*(sqrt(5)/14 - R(3,14)*i_), 1)"]),
    q(qid="ex4.1.q13", kind="exercise", level="easy", page=83, assign="c",
      question=r"""Find the multiplicative inverse of $-i$.""",
      steps=[r"$z = 0 + i(-1)$, so $\overline{z} = i$ and $|z|^2 = 1$.",
             r"$z^{-1} = \frac{i}{1} = i$. Check: $(-i)(i) = 1$."],
      answer=r"$0 + 1i$",
      verify=[r"eq((-i_)*i_, 1)"]),
    q(qid="ex4.1.q14", kind="exercise", level="medium", page=83, assign="b",
      question=r"""Express the following expression in the form of $a + ib$:
$\frac{(3 + i\sqrt{5})(3 - i\sqrt{5})}{(\sqrt{3} + \sqrt{2}\,i) - (\sqrt{3} - i\sqrt{2})}$""",
      hints=[r"Simplify the numerator and the denominator separately before dividing.",
             r"The numerator is a number times its conjugate.",
             r"In the denominator the two $\sqrt{3}$ terms cancel."],
      errors=[(r"Numerator $9 - 5 = 4$", r"$(i\sqrt{5})^2 = -5$, so the product is $9 - (-5) = 14$."),
              (r"$\frac{7\sqrt{2}}{2}i$", r"Dividing by $i$ changes the sign, because $\frac{1}{i} = -i$.")],
      steps=[r"Numerator: $(3 + i\sqrt{5})(3 - i\sqrt{5}) = 9 + 5 = 14$.",
             r"Denominator: $\sqrt{3} + \sqrt{2}\,i - \sqrt{3} + i\sqrt{2} = 2\sqrt{2}\,i$.",
             r"Quotient: $\frac{14}{2\sqrt{2}\,i} = \frac{7}{\sqrt{2}\,i} = -\frac{7}{\sqrt{2}}i = -\frac{7\sqrt{2}}{2}i$."],
      answer=r"$0 - \frac{7\sqrt{2}}{2}i$",
      verify=[r"eq((3 + i_*sqrt(5))*(3 - i_*sqrt(5))/((sqrt(3) + sqrt(2)*i_) - (sqrt(3) - i_*sqrt(2))), -7*sqrt(2)*i_/2)"]),

    q(qid="m4.mcq1", kind="mcq", level="easy",
      question=r"""If $z = -2 - 5i$, then $\overline{z}$ is
(A) $2 + 5i$
(B) $2 - 5i$
(C) $-2 - 5i$
(D) $-2 + 5i$""",
      steps=[r"Keep the real part $-2$ and change the sign of the imaginary part."],
      answer=r"(D) $-2 + 5i$",
      verify=[r"eq(conjugate(-2 - 5*i_), -2 + 5*i_)"]),
    q(qid="m4.mcq2", kind="mcq", level="medium",
      question=r"""$|(3 + 4i)(5 - 12i)|$ equals
(A) $18$
(B) $65$
(C) $63$
(D) $17$""",
      steps=[r"$|(3 + 4i)(5 - 12i)| = |3 + 4i|\,|5 - 12i| = 5 \times 13 = 65$."],
      answer=r"(B) $65$",
      verify=[r"eq(abs(expand((3 + 4*i_)*(5 - 12*i_))), 65)"]),
    q(qid="m4.mcq3", kind="mcq", level="easy",
      question=r"""For a non-zero complex number $z$, the multiplicative inverse $z^{-1}$ equals
(A) $\frac{z}{|z|}$
(B) $\frac{\overline{z}}{|z|}$
(C) $\frac{\overline{z}}{|z|^2}$
(D) $\frac{z}{|z|^2}$""",
      steps=[r"Since $z\,\overline{z} = |z|^2$, we get $z \cdot \frac{\overline{z}}{|z|^2} = 1$."],
      answer=r"(C) $\frac{\overline{z}}{|z|^2}$",
      verify=[r"eq(1/(2 + 3*i_), conjugate(2 + 3*i_)/13)"]),
    q(qid="m4.ar", kind="ar", level="medium", competency=True,
      question=r"""Assertion (A): If $|z| = 1$, then $\frac{1}{z} = z$.
Reason (R): $z\,\overline{z} = |z|^2$ for every complex number $z$.
Choose the correct option.
(A) Both A and R are true and R is the correct explanation of A.
(B) Both A and R are true but R is not the correct explanation of A.
(C) A is true but R is false.
(D) A is false but R is true.""",
      steps=[r"R is true: $(a + ib)(a - ib) = a^2 + b^2$.",
             r"If $|z| = 1$ then by R, $z\,\overline{z} = 1$, so $\frac{1}{z} = \overline{z}$, not $z$.",
             r"One case is enough to show that A is false: $|i| = 1$, but $\frac{1}{i} = -i$, which is not $i$. So A is false and R is true."],
      answer=r"(D)",
      verify=[r"eq(1/i_, -i_)", r"not eq(1/i_, i_)", r"eq(1/(R(3,5) + R(4,5)*i_), R(3,5) - R(4,5)*i_)"]),
    q(qid="m4.case", kind="case", level="medium", competency=True,
      question=r"""In signal processing, the effect of an audio filter on a tone of one particular pitch is described by a complex number $H$. The modulus $|H|$ is the factor by which the filter changes the strength of the tone. For one tone, $H = \frac{3 + 4i}{1 + 2i}$.
(i) Find $|3 + 4i|$ and $|1 + 2i|$.
(ii) Without dividing, find the strength factor $|H|$.
(iii) Express $H$ in the form $a + ib$.
(iv) Check that your answer to (iii) has the modulus found in (ii).
(v) Two such filters are joined one after the other, so that the combined number is $H^2$. Find the combined strength factor.""",
      steps=[r"(i) $|3 + 4i| = \sqrt{9 + 16} = 5$ and $|1 + 2i| = \sqrt{5}$.",
             r"(ii) $|H| = \frac{|3 + 4i|}{|1 + 2i|} = \frac{5}{\sqrt{5}} = \sqrt{5}$.",
             r"(iii) $H = \frac{(3 + 4i)(1 - 2i)}{5} = \frac{11 - 2i}{5} = \frac{11}{5} - \frac{2}{5}i$.",
             r"(iv) $|H| = \frac{\sqrt{121 + 4}}{5} = \frac{\sqrt{125}}{5} = \sqrt{5}$.",
             r"(v) $|H^2| = |H|^2 = 5$."],
      answer=r"(i) $5$ and $\sqrt{5}$ (ii) $\sqrt{5}$ (iii) $\frac{11}{5} - \frac{2}{5}i$ (iv) it agrees (v) $5$",
      verify=[r"eq((3 + 4*i_)/(1 + 2*i_), R(11,5) - R(2,5)*i_)", r"eq(abs(R(11,5) - R(2,5)*i_), sqrt(5))",
              r"eq(abs(expand((R(11,5) - R(2,5)*i_)**2)), 5)"]),
    q(qid="m4.hots", kind="hots", level="hard",
      question=r"""Extension: Let $z$ be a complex number with $|z| = 1$ and $z \neq -1$. Prove that the real part of $\frac{z - 1}{z + 1}$ is $0$.""",
      steps=[r"Let $z = x + iy$. Multiply above and below by $\overline{z + 1} = \overline{z} + 1$: $\frac{z - 1}{z + 1} = \frac{(z - 1)(\overline{z} + 1)}{|z + 1|^2}$.",
             r"The numerator is $z\,\overline{z} + z - \overline{z} - 1 = |z|^2 - 1 + (z - \overline{z})$.",
             r"Here $|z|^2 = 1$ and $z - \overline{z} = 2iy$.",
             r"So $\frac{z - 1}{z + 1} = \frac{2iy}{|z + 1|^2}$. Since $|z + 1|^2$ is a positive real number, the real part is $0$."],
      answer=r"The quotient equals $0 + i\,\frac{2y}{|z + 1|^2}$, so its real part is $0$.",
      verify=[r"eq((R(3,5) + R(4,5)*i_ - 1)/(R(3,5) + R(4,5)*i_ + 1), i_/2)"]),
    q(qid="m4.hots2", kind="hots", level="hard",
      question=r"""Extension: Find the complex number $z$ for which $|z| + z = 2 + 8i$.""",
      steps=[r"Let $z = x + iy$. Then $\sqrt{x^2 + y^2} + x + iy = 2 + 8i$.",
             r"Equate parts: $y = 8$ and $\sqrt{x^2 + 64} = 2 - x$.",
             r"Square: $x^2 + 64 = 4 - 4x + x^2$, so $x = -15$.",
             r"Check: $2 - x = 17 \geq 0$ and $\sqrt{225 + 64} = 17$."],
      answer=r"$z = -15 + 8i$",
      verify=[r"eq(abs(-15 + 8*i_) + (-15 + 8*i_), 2 + 8*i_)"]),

    q(qid="m4.exit1", kind="exit", level="easy",
      question=r"""For $z = -6 + 8i$, write $\overline{z}$ and $|z|$.""",
      steps=[r"$\overline{z} = -6 - 8i$.", r"$|z| = \sqrt{36 + 64} = 10$."],
      answer=r"$\overline{z} = -6 - 8i$, $|z| = 10$.",
      verify=[r"eq(conjugate(-6 + 8*i_), -6 - 8*i_)", r"eq(abs(-6 + 8*i_), 10)"]),
    q(qid="m4.exit2", kind="exit", level="medium",
      question=r"""Find the multiplicative inverse of $1 - 4i$.""",
      steps=[r"$\overline{z} = 1 + 4i$ and $|z|^2 = 17$."],
      answer=r"$\frac{1}{17} + \frac{4}{17}i$",
      verify=[r"eq((1 - 4*i_)*(R(1,17) + R(4,17)*i_), 1)"]),
    q(qid="m4.exit3", kind="exit", level="medium",
      question=r"""Without multiplying out, find $|(1 + i)(2 - i)(1 + 3i)|$.""",
      steps=[r"The modulus of a product is the product of the moduli.",
             r"$\sqrt{2} \times \sqrt{5} \times \sqrt{10} = \sqrt{100} = 10$."],
      answer=r"$10$",
      verify=[r"eq(abs(expand((1 + i_)*(2 - i_)*(1 + 3*i_))), 10)"]),
]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name=r"Modulus and Conjugate",
        sections=["4.4"],
        objective=r"Find the modulus and the conjugate of a complex number.",
        key_terms=["modulus", "conjugate"],
        summary=r"The modulus of $a + ib$ is $\sqrt{a^2 + b^2}$ and its conjugate is $a - ib$.",
        concepts=[
            concept(
                name=r"The Modulus",
                role="formalise",
                pages="81",
                objective=r"Calculate the modulus of a complex number.",
                bloom="Apply",
                refs=["D: modulus"],
                key_terms=["modulus", r"$|z|$"],
                blocks=[
                    ("hook", r"""Multiply $3 + 4i$ by $3 - 4i$. Then multiply $5 - 12i$ by $5 + 12i$. What kind of number do you get each time, and how is it linked to the two parts?"""),
                    ("definition", r"""Let $z = a + ib$ be a complex number. Then the modulus of $z$, denoted by $|z|$, is defined to be the non-negative real number $\sqrt{a^2 + b^2}$, that is,
$|z| = \sqrt{a^2 + b^2}$."""),
                    ("text", r"""For example, $|3 + i| = \sqrt{3^2 + 1^2} = \sqrt{10}$ and $|2 - 5i| = \sqrt{2^2 + (-5)^2} = \sqrt{29}$."""),
                    ("note", r"""$|z|$ is always a real number and never negative. Since $a^2 + b^2 = 0$ only when $a = b = 0$, we have $|z| = 0$ exactly when $z = 0$."""),
                    ("watch_for", r"""Use the real numbers $a$ and $b$. Do not square $i$: $|2 - 5i|$ is $\sqrt{4 + 25}$, not $\sqrt{4 - 25}$."""),
                ],
            ),
            concept(
                name=r"The Conjugate",
                role="formalise",
                pages="81",
                objective=r"Write the conjugate of a complex number given in any order of terms.",
                bloom="Apply",
                refs=["D: conjugate"],
                key_terms=["conjugate", r"$\overline{z}$"],
                misconceptions=["MC5"],
                blocks=[
                    ("definition", r"""The conjugate of $z = a + ib$, denoted by $\overline{z}$, is the complex number $a - ib$, that is,
$\overline{z} = a - ib$."""),
                    ("text", r"""For example, $\overline{3 + i} = 3 - i$, $\overline{2 - 5i} = 2 + 5i$ and $\overline{-3i - 5} = 3i - 5$."""),
                    ("predict", r"""What is the conjugate of the real number $7$? Of $7i$? What do you get if you conjugate twice? Check: $7$; $-7i$; the number you started with."""),
                    ("watch_for", r"""Only the sign of the imaginary part changes. In $-3i - 5$ first read $z = -5 - 3i$. Its conjugate is $-5 + 3i$, which is $3i - 5$."""),
                ],
            ),
        ],
    ),
    topic(
        name=r"The Inverse Through the Conjugate",
        sections=["4.4"],
        objective=r"Use the conjugate and modulus to find inverses and quotients.",
        key_terms=[r"$z\,\overline{z}$", "inverse"],
        summary=r"Since $z\,\overline{z} = |z|^2$, the inverse of a non-zero $z$ is its conjugate divided by $|z|^2$.",
        concepts=[
            concept(
                name=r"A Number Times Its Conjugate",
                role="derive",
                pages="81",
                objective=r"Derive $z^{-1} = \frac{\overline{z}}{|z|^2}$ from the inverse formula.",
                bloom="Analyse",
                refs=["P: inverse using the conjugate", "Derivation: inverse using the conjugate"],
                key_terms=[r"$z\,\overline{z} = |z|^2$"],
                videos=[V401],
                blocks=[
                    ("explore", r"""Compute $(a + ib)(a - ib)$. Which terms cancel? What is left?"""),
                    ("derivation", r"""For a non-zero complex number $z = a + ib$,
$z^{-1} = \frac{1}{a + ib} = \frac{a}{a^2 + b^2} + i\,\frac{-b}{a^2 + b^2}$ (multiplicative inverse)
$= \frac{a - ib}{a^2 + b^2}$ (one common denominator)
$= \frac{\overline{z}}{|z|^2}$ (definitions of conjugate and modulus)."""),
                    ("formula", r"""$z^{-1} = \frac{\overline{z}}{|z|^2}$ for $z \neq 0$, or $z\,\overline{z} = |z|^2$."""),
                    ("proof", r"""Direct check of the second form, which holds for every $z$ including $0$:
$z\,\overline{z} = (a + ib)(a - ib) = a^2 - (ib)^2 = a^2 + b^2 = |z|^2$."""),
                    ("teaching_example", r"""Find the inverse of $1 + 2i$. Complete the steps.
Step 1: $\overline{z} = \boxed{?}$.
Step 2: $|z|^2 = \boxed{?}$.
Step 3: write $z^{-1}$ in the form $a + ib$.
Check: $1 - 2i$; $5$; $\frac{1}{5} - \frac{2}{5}i$."""),
                ],
            ),
            concept(
                name=r"Dividing With the Conjugate",
                role="apply",
                pages="81 to 82",
                objective=r"Simplify a quotient to the form $a + ib$ by multiplying with the conjugate of the denominator.",
                bloom="Apply",
                key_terms=["real denominator"],
                blocks=[
                    ("text", r"""For $z_2 \neq 0$, $\frac{z_1}{z_2} = \frac{z_1\,\overline{z_2}}{z_2\,\overline{z_2}} = \frac{z_1\,\overline{z_2}}{|z_2|^2}$.
So multiply the numerator and the denominator by the conjugate of the denominator. The denominator becomes a positive real number."""),
                    ("teaching_example", r"""Simplify $\frac{3 + 2i}{2 - 3i}$. Complete the steps.
Step 1: multiply above and below by $\boxed{?}$.
Step 2: the new denominator is $\boxed{?}$.
Step 3: expand the numerator and simplify.
Check: $2 + 3i$; $13$; the numerator is $13i$, so the quotient is $i$."""),
                    ("note", r"""Once the denominator is real, split the fraction to read off the real part and the imaginary part."""),
                    ("explore", r"""Before the next card, open the Product and Conjugate Compare Lab and lock a prediction for the pair it shows."""),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg5", "eg6"],
           summary=r"A multiplicative inverse, a quotient with surds and a negative power of $i$."),
    qtopic(group="Exercise 4.1", qids=["ex4.1.q11", "ex4.1.q12", "ex4.1.q13", "ex4.1.q14"],
           summary=r"Multiplicative inverses and one quotient in the form $a + ib$."),
    topic(
        name=r"Five Results on Modulus and Conjugate",
        sections=["4.4"],
        objective=r"Prove and use the results on modulus and conjugate of sums, products and quotients.",
        key_terms=["properties of modulus", "properties of conjugate"],
        summary=r"Conjugation respects sums, differences, products and quotients. Modulus respects products and quotients, but not sums.",
        concepts=[
            concept(
                name=r"Testing Before Proving",
                role="explore",
                pages="81",
                objective=r"Test conjectures about modulus and conjugate and find counter examples.",
                bloom="Evaluate",
                key_terms=["conjecture", "counter example"],
                tool=T401,
                blocks=[
                    ("explore", r"""Take $z_1 = 3 + 4i$ and $z_2 = 1 - i$. Compare $|z_1 z_2|$ with $|z_1|\,|z_2|$. Then compare $|z_1 + z_2|$ with $|z_1| + |z_2|$."""),
                    ("predict", r"""Which of the two comparisons do you expect to give equal values for every choice of numbers? Why?"""),
                    ("remark", r"""Here $z_1 z_2 = 7 + i$ and $|7 + i| = 5\sqrt{2} = |z_1|\,|z_2|$. But $z_1 + z_2 = 4 + 3i$ has modulus $5$, while $|z_1| + |z_2| = 5 + \sqrt{2}$."""),
                ],
            ),
            concept(
                name=r"Results on Conjugates",
                role="derive",
                pages="81",
                objective=r"Prove that conjugation respects sums, differences, products and quotients.",
                bloom="Analyse",
                refs=["P: modulus and conjugate results"],
                key_terms=["conjugate of a product"],
                blocks=[
                    ("property", r"""For any two complex numbers $z_1$ and $z_2$:
(i) $|z_1 z_2| = |z_1|\,|z_2|$
(ii) $\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}$ provided $|z_2| \neq 0$
(iii) $\overline{z_1 z_2} = \overline{z_1}\,\overline{z_2}$
(iv) $\overline{z_1 \pm z_2} = \overline{z_1} \pm \overline{z_2}$
(v) $\overline{\left(\frac{z_1}{z_2}\right)} = \frac{\overline{z_1}}{\overline{z_2}}$ provided $z_2 \neq 0$.
We prove (iv), (iii) and (v) here, and (i) and (ii) on the next card."""),
                    ("proof", r"""Let $z_1 = a + ib$ and $z_2 = c + id$.
(iv) $z_1 \pm z_2 = (a \pm c) + i(b \pm d)$. So $\overline{z_1 \pm z_2} = (a \pm c) - i(b \pm d) = (a - ib) \pm (c - id) = \overline{z_1} \pm \overline{z_2}$."""),
                    ("proof", r"""(iii) $z_1 z_2 = (ac - bd) + i(ad + bc)$, so $\overline{z_1 z_2} = (ac - bd) - i(ad + bc)$.
Also $\overline{z_1}\,\overline{z_2} = (a - ib)(c - id) = ac - iad - ibc + i^2 bd = (ac - bd) - i(ad + bc)$.
The two are equal."""),
                    ("proof", r"""(v) Let $w = \frac{z_1}{z_2}$. Then $w z_2 = z_1$. By (iii), $\overline{w}\,\overline{z_2} = \overline{z_1}$.
Since $z_2 \neq 0$, also $\overline{z_2} \neq 0$. So $\overline{w} = \frac{\overline{z_1}}{\overline{z_2}}$."""),
                ],
            ),
            concept(
                name=r"Results on Moduli",
                role="derive",
                pages="81",
                objective=r"Prove the product and quotient rules for modulus and use them to shorten calculations.",
                bloom="Analyse",
                refs=["P: modulus and conjugate results"],
                key_terms=["modulus of a product"],
                misconceptions=["MC4"],
                videos=[V402],
                blocks=[
                    ("proof", r"""(i) $|z_1 z_2|^2 = (z_1 z_2)\,\overline{(z_1 z_2)}$ (since $w\,\overline{w} = |w|^2$)
$= z_1 z_2\,\overline{z_1}\,\overline{z_2}$ (conjugate of a product)
$= (z_1\,\overline{z_1})(z_2\,\overline{z_2})$ (commutative and associative laws)
$= |z_1|^2\,|z_2|^2$.
Both $|z_1 z_2|$ and $|z_1|\,|z_2|$ are non-negative, so $|z_1 z_2| = |z_1|\,|z_2|$."""),
                    ("proof", r"""(ii) Let $w = \frac{z_1}{z_2}$ with $z_2 \neq 0$. Then $w z_2 = z_1$, and by (i) $|w|\,|z_2| = |z_1|$. Since $|z_2| \neq 0$, $|w| = \frac{|z_1|}{|z_2|}$."""),
                    ("note", r"""Using (i) again and again, $|z_1 z_2 z_3| = |z_1|\,|z_2|\,|z_3|$, and $|z^n| = |z|^n$ for every positive integer $n$."""),
                    ("teaching_example", r"""Find $|(1 + 2i)(3 - i)|$ without multiplying. Complete the steps.
Step 1: $|1 + 2i| = \boxed{?}$.
Step 2: $|3 - i| = \boxed{?}$.
Step 3: multiply.
Check: $\sqrt{5}$, $\sqrt{10}$, product $\sqrt{50} = 5\sqrt{2}$."""),
                    ("watch_for", r"""There is no such rule for sums. $|z_1 + z_2| = |z_1| + |z_2|$ is not true in general: for $z_1 = 1$ and $z_2 = i$, $|1 + i| = \sqrt{2}$ but $|1| + |i| = 2$."""),
                ],
            ),
        ],
    ),
    qtopic(group="Challenge on Modulus and Conjugate",
           qids=["m4.mcq1", "m4.mcq2", "m4.mcq3", "m4.ar", "m4.case", "m4.hots", "m4.hots2"],
           summary=r"Objective, reasoning, case based and higher order questions on modulus and conjugate."),
    topic(
        name=r"Look Back: Modulus and Conjugate",
        sections=["4.4"],
        objective=r"Review the modulus, the conjugate, the inverse formula and the five results.",
        summary=r"Key results, two common mistakes and a checklist.",
        concepts=[
            concept(
                name=r"Modulus and Conjugate in Brief",
                role="reflect",
                pages="81",
                misconceptions=["MC4", "MC5"],
                blocks=[
                    ("summary", r"""1. $|z| = \sqrt{a^2 + b^2}$ and $\overline{z} = a - ib$ for $z = a + ib$.
2. $z\,\overline{z} = |z|^2$ and, for $z \neq 0$, $z^{-1} = \frac{\overline{z}}{|z|^2}$.
3. $|z_1 z_2| = |z_1|\,|z_2|$ and $\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}$ ($z_2 \neq 0$).
4. Conjugation respects $+$, $-$, $\times$ and division by a non-zero number."""),
                    ("watch_for", r"""Mistake: $|z_1 + z_2| = |z_1| + |z_2|$ always. Counter example: $z_1 = 1$, $z_2 = i$ gives $\sqrt{2}$ on the left and $2$ on the right."""),
                    ("watch_for", r"""Mistake: the conjugate changes the sign of both parts, or of the first term written. Counter example: the conjugate of $-3i - 5$ is $3i - 5$: only the sign of the imaginary part changes."""),
                    ("checklist", r"""I can find $|z|$ and $\overline{z}$.
I can find an inverse and a quotient using the conjugate.
I can prove the five results.
I know which claims about modulus are false."""),
                ],
            ),
        ],
    ),
    qtopic(group="Exit Check on Modulus and Conjugate", qids=["m4.exit1", "m4.exit2", "m4.exit3"],
           summary=r"Three quick questions: conjugate and modulus, an inverse and a modulus of a product."),
]

MODULE = module(
    mid="M4",
    title=r"Modulus, Conjugate and Inverse",
    short="Modulus and Conjugate",
    sections="4.4",
    pages="81 to 83",
    summary=r"The modulus and the conjugate of a complex number, the inverse and quotients through the conjugate, and five useful results.",
    objectives=[
        r"Find the modulus and the conjugate of a complex number.",
        r"Find multiplicative inverses and quotients using $z\,\overline{z} = |z|^2$.",
        r"Prove and apply the results on modulus and conjugate.",
    ],
    success=[
        r"I can write $|z|$ and $\overline{z}$ for any $z$.",
        r"I can remove a complex denominator.",
        r"I can use the five results to avoid long multiplication.",
    ],
    minutes=130,
    recall=[
        (r"Find $i^{18}$.", r"$-1$.", "previous module"),
        (r"Write $\sqrt{-9}$ using $i$.", r"$3i$.", "previous module"),
        (r"Find the distance of the point $(5, -12)$ from the origin.", r"$13$.", "Class 10"),
        (r"Simplify $(x + y)(x - y)$.", r"$x^2 - y^2$.", "Class 8"),
    ],
    progression={
        "Hook": (r"A number times its partner with the sign changed always comes out real.", "Card: The Modulus"),
        "Recall": (r"Powers of $i$, roots of negatives and distance from the origin.", "Recall questions on the first card"),
        "Explore": (r"Students test claims about modulus and conjugate before any proof.", "C4-T401; lab M11-CH04-T02 on Dividing With the Conjugate"),
        "Understand": (r"Why multiplying by the conjugate clears a denominator.", "C4-V401"),
        "Formalise": (r"Definitions of modulus and conjugate and the inverse formula.", "Teaching cards"),
        "Derive and Prove": (r"The inverse formula and all five results.", "Teaching cards, C4-V402, C4-V425"),
        "Apply": (r"Solved examples on an inverse and a quotient.", "Examples 5 and 6, C4-V403"),
        "Practise": (r"Exercise 4.1 questions 11 to 14.", "ex4.1.q11 to ex4.1.q14"),
        "Challenge": (r"Audio filter case study, assertion and reason and two extension problems.", "m4.case, m4.ar, m4.hots, m4.hots2"),
        "Reflect": (r"Two misconceptions and exit check.", "Look Back card, m4.exit1 to m4.exit3"),
    },
    misconceptions=["MC4", "MC5"],
    topics=TOPICS,
    questions=QUESTIONS,
    exit_reveals=[
        ("m4.exit1", r"Writing $6 - 8i$ or $6 + 8i$ shows that the sign of the real part was changed, as well as or instead of the sign of the imaginary part."),
        ("m4.exit2", r"A denominator of $-15$ shows that $|z|^2$ was computed as $1 - 16$."),
        ("m4.exit3", r"Adding the three moduli instead of multiplying them shows the product rule is not yet secure."),
    ],
)
