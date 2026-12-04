# -*- coding: utf-8 -*-
"""M2: Area of a Triangle (4.3, pages 82 and 83)."""
from dsl import module, topic, qtopic, concept, q, video, concept_image, diagram

CONCEPT = "Concept explanation"
DERIVE = "Mathematical derivations and proofs"
APPLY = "Applications and mathematical modelling"
SOLVED = "Solved examples and problem-solving methods"
RECAP = "Concept recap and misconception correction"
NONE = ["none: concept only"]

# ------------------------------------------------------------------ concept images
I_AREA = concept_image(
    title="Three vertices, one determinant",
    description=r"A triangle on coordinate axes with vertices $(x_1, y_1)$, $(x_2, y_2)$ and $(x_3, y_3)$, beside the determinant whose rows are the coordinates of the vertices followed by $1$, with the factor one half in front.",
    spec="White background, 16:9. Left half: first quadrant axes in ink #2B2B2B labelled 'x', 'y' and 'O', no tick numbers. A scalene triangle with its interior tinted light blue (#0072B2) and three solid dots at its vertices, labelled '(x₁, y₁)' lower left, '(x₂, y₂)' lower right and '(x₃, y₃)' at the top. Right half: the text 'Δ = 1/2 ×' followed by a 3 by 3 determinant between vertical bars with rows 'x₁ y₁ 1', 'x₂ y₂ 1', 'x₃ y₃ 1'. The column of ones is highlighted pink (#CC79A7).",
    labels=["x", "y", "O", "(x₁, y₁)", "(x₂, y₂)", "(x₃, y₃)", "Δ = 1/2 ×", "x₁", "y₁", "x₂", "y₂", "x₃", "y₃", "1"],
    context=r"$\Delta = \frac{1}{2}\begin{vmatrix}x_1 & y_1 & 1\\x_2 & y_2 & 1\\x_3 & y_3 & 1\end{vmatrix}$, whose expansion is $\frac{1}{2}[x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)]$.",
    alt="A triangle with general vertex coordinates next to the determinant formula for its area.",
    checks=["Each row of the determinant holds the coordinates of one vertex followed by 1", "The factor one half stands in front of the determinant",
            "The three points are not collinear"],
)

I_SIGN = concept_image(
    title="Same area on both sides, none on a line",
    description=r"Left, a base $AB$ with two apexes $P$ and $Q$ at equal distances above and below it, giving two triangles of equal area. Right, three points on one straight line, forming no triangle.",
    spec="White background, 16:9, two panels separated by a thin grey (#6B7280) line. Left panel: a horizontal segment with end dots 'A' and 'B'. Above it a dot 'P' and below it a dot 'Q', vertically aligned and at equal distances from the segment. Triangle ABP tinted light blue (#0072B2), triangle ABQ tinted light orange (#E69F00). Two equal dashed height markers from P and Q to the segment, each tagged 'h'. Caption below: 'equal areas'. Right panel: a slanted straight line in ink #2B2B2B with three dots on it labelled 'R', 'S', 'T'. Caption below: 'collinear: area 0'.",
    labels=["A", "B", "P", "Q", "h", "equal areas", "R", "S", "T", "collinear: area 0"],
    context=r"Triangles $ABP$ and $ABQ$ have the same base and the same height, so the same area. For vertices listed in the same order the two determinants have opposite signs. Collinear points enclose no area.",
    alt="Two triangles of equal area on opposite sides of a common base, and three collinear points.",
    checks=["P and Q are at the same distance from segment AB, on opposite sides", "R, S and T lie exactly on one straight line"],
)

I_LINE = concept_image(
    title="Which points keep the triangle flat?",
    description=r"A straight line through two fixed points $A$ and $B$, a variable point $P(x, y)$ on the line, and a point $Q$ off the line with the triangle $ABQ$ shaded.",
    spec="White background, 16:9. Axes in thin grey (#6B7280) labelled 'x' and 'y', no tick numbers. A long straight line in blue #0072B2 rising to the right, tagged 'line AB'. On it three dots: 'A', 'B' and, further along, 'P(x, y)' in pink #CC79A7. Above the line a dot 'Q' in orange #E69F00, with the triangle formed by A, B and Q tinted light orange.",
    labels=["x", "y", "line AB", "A", "B", "P(x, y)", "Q"],
    context=r"Points on line $AB$ give a flat triangle with $A$ and $B$; a point off the line gives a triangle with non zero area.",
    alt="A line through two points with a movable point on it and another point off the line forming a triangle.",
    checks=["A, B and P lie on the same straight line", "Q does not lie on that line", "No area value or equation of the line is written"],
    must_not_show=["any area value", "the equation of the line"],
)

I_KEY = concept_image(
    title="One formula, three uses",
    description=r"A concept map with the area determinant at the centre linked to finding an area, finding an unknown coordinate from a given area, testing collinearity and finding the equation of a line.",
    spec="White background, 16:9. Central rounded box 'half of the determinant of rows (x, y, 1)' in blue #0072B2. Four rounded boxes around it, each joined by a grey (#6B7280) line: 'area: take the absolute value', 'given area: use both signs', 'collinear points: determinant is 0', 'line through two points: set determinant to 0'. Text in ink #2B2B2B.",
    labels=["half of the determinant of rows (x, y, 1)", "area: take the absolute value", "given area: use both signs",
            "collinear points: determinant is 0", "line through two points: set determinant to 0"],
    context=r"Summary of section 4.3: $\Delta = \frac{1}{2}\begin{vmatrix}x_1 & y_1 & 1\\x_2 & y_2 & 1\\x_3 & y_3 & 1\end{vmatrix}$ and its remarks.",
    alt="A concept map showing four uses of the determinant formula for the area of a triangle.",
    checks=["Four boxes are joined to the central box", "The box about a given area mentions both signs"],
)

# ------------------------------------------------------------------ solution diagrams
D_EG6 = diagram(
    title="Triangle with the three given vertices",
    description=r"Coordinate axes with the triangle whose vertices are $(3, 8)$, $(-4, 2)$ and $(5, 1)$, shaded and tagged with its area.",
    spec="White background, 16:9. Axes with equal unit length, x from −5 to 6 and y from −1 to 9, integer tick labels, axis names 'x' and 'y', origin 'O'. Plot solid dots at (3, 8), (−4, 2) and (5, 1). Join them with straight blue (#0072B2) segments and tint the interior light blue. Label the dots '(3, 8)', '(−4, 2)' and '(5, 1)', outside the triangle. Inside the triangle write 'area 61/2' in green #009E73.",
    alt="A triangle with vertices at (3, 8), (−4, 2) and (5, 1), with area 61/2 square units.",
    checks=["The vertices are at (3, 8), (−4, 2) and (5, 1)", "The unit length is the same on both axes"],
    labels=["x", "y", "O", "−5", "−4", "−3", "−2", "−1", "1", "2", "3", "4", "5", "6", "7", "8", "9", "(3, 8)",
            "(−4, 2)", "(5, 1)", "area 61/2"],
    reason="A plot of the triangle lets the student judge that the computed area is reasonable.",
    reason_codes=["SPATIAL_GEOMETRY"], diagram_type="coordinate_plot",
)

D_EG7 = diagram(
    title="Line AB and two positions of D",
    description=r"Coordinate axes with the line $y = 3x$ through $B(0, 0)$ and $A(1, 3)$, and the two points $D(2, 0)$ and $D(-2, 0)$, each forming with $A$ and $B$ a triangle of area $3$ square units.",
    spec="White background, 16:9. Axes with equal unit length, x from −3 to 3 and y from −1 to 4, integer tick labels, axis names 'x' and 'y'. Draw the line y = 3x in blue #0072B2 from (−0.25, −0.75) to (1.25, 3.75), tagged 'y = 3x'. Solid dots 'A(1, 3)' and 'B(0, 0)'. Solid dots at (2, 0) labelled 'D(2, 0)' and at (−2, 0) labelled 'D(−2, 0)'. Triangle with vertices A, B, (2, 0) tinted light orange (#E69F00) and tagged 'area 3'; triangle with vertices A, B, (−2, 0) tinted light green (#009E73) and tagged 'area 3'.",
    alt="The line y = 3x through B and A, with a triangle of area 3 on each side of B along the x axis.",
    checks=["A is at (1, 3) and B is at the origin", "The two positions of D are 2 units from the origin on opposite sides",
            "Both triangles have base 2 and height 3"],
    labels=["x", "y", "−3", "−2", "−1", "1", "2", "3", "4", "y = 3x", "A(1, 3)", "B(0, 0)", "D(2, 0)", "D(−2, 0)", "area 3"],
    reason="The picture shows why a given area leads to two positions of D.",
    reason_codes=["SPATIAL_GEOMETRY"], diagram_type="coordinate_plot",
)

D_E3 = diagram(
    title="Two values of k in each part",
    description=r"Two coordinate panels. The first shows the points $(4, 0)$ and $(0, 2)$ with the third vertex at $(0, 0)$ or at $(8, 0)$. The second shows $(-2, 0)$ and $(0, 4)$ with the third vertex at $(0, 0)$ or at $(0, 8)$.",
    spec="White background, 16:9, two panels side by side, each with equal unit length on both axes, integer ticks without crowding and axis names 'x' and 'y'. Left panel headed '(i)': x from −1 to 9, y from −1 to 3. Dots at (4, 0), (0, 2), (0, 0) and (8, 0), labelled '(4, 0)', '(0, 2)', '(0, 0)' and '(8, 0)'. Triangle (0, 0), (4, 0), (0, 2) tinted light blue (#0072B2); triangle (8, 0), (4, 0), (0, 2) tinted light orange (#E69F00). Right panel headed '(ii)': x from −3 to 2, y from −1 to 9. Dots at (−2, 0), (0, 4), (0, 0) and (0, 8), labelled '(−2, 0)', '(0, 4)', '(0, 0)' and '(0, 8)'. Triangle (−2, 0), (0, 4), (0, 0) tinted light blue; triangle (−2, 0), (0, 4), (0, 8) tinted light orange. Under each panel 'area 4 each'.",
    alt="In each part two triangles of area 4 share two vertices and differ in the third vertex.",
    checks=["In (i) both triangles have base 4 on the x axis and height 2", "In (ii) both triangles have base 4 on the y axis and height 2"],
    labels=["(i)", "(ii)", "x", "y", "−3", "−2", "−1", "1", "2", "3", "4", "5", "6", "7", "8", "9", "(4, 0)", "(0, 2)",
            "(0, 0)", "(8, 0)", "(−2, 0)", "(0, 4)", "(0, 8)", "area 4 each"],
    reason="Shows the two possible third vertices that give the same area.",
    reason_codes=["SPATIAL_GEOMETRY"], diagram_type="coordinate_plot",
)

# ------------------------------------------------------------------ card videos
V201 = video(
    vid="C4-V201", title="Area of a Triangle as a Determinant", concept="Writing the coordinate formula for area as a determinant of order three",
    pages="82",
    objective="Show that the coordinate formula for the area of a triangle equals half of a determinant of order three.",
    category=DERIVE,
    scenes=[
        ("0:00-0:50", "From earlier classes you know the area of a triangle from the coordinates of its vertices. It is a long expression with a pattern that is easy to get wrong.",
         r"$\frac{1}{2}[x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)]$"),
        ("0:50-1:30", "Build a determinant whose rows are the three vertices, each followed by the number one. Pause and expand it down the first column.",
         r"$\begin{vmatrix}x_1 & y_1 & 1\\x_2 & y_2 & 1\\x_3 & y_3 & 1\end{vmatrix}$"),
        ("1:30-2:30", "The signs down the first column are plus, minus, plus. Each small determinant has a column of ones, so it is simply a difference of two y values. The minus sign reverses the middle difference.",
         r"$= x_1(y_2 - y_3) - x_2(y_1 - y_3) + x_3(y_1 - y_2)$"),
        ("2:30-3:05", "This is exactly the bracket in the old formula. So the area is one half of the determinant. Now try numbers: vertices two, one; six, two; and three, five. Pause and find the area.",
         r"$\Delta = \frac{1}{2}\begin{vmatrix}x_1 & y_1 & 1\\x_2 & y_2 & 1\\x_3 & y_3 & 1\end{vmatrix}$; then vertices $(2, 1)$, $(6, 2)$, $(3, 5)$."),
        ("3:05-4:00", "Along the first row: two times minus three, then minus one times three, then plus one times twenty four. The determinant is fifteen, so the area is fifteen halves square units.",
         r"$\frac{1}{2}[2(2 - 5) - 1(6 - 3) + 1(30 - 6)] = \frac{15}{2}$"),
    ],
    equations=[r"$\Delta = \frac{1}{2}\begin{vmatrix}x_1 & y_1 & 1\\x_2 & y_2 & 1\\x_3 & y_3 & 1\end{vmatrix}$"],
    examples=NONE,
    pauses=[
        ("1:25", r"Expand down the first column. What multiplies $x_1$?", r"$y_2 - y_3$"),
        ("3:00", r"Find the area of the triangle with vertices $(2, 1)$, $(6, 2)$ and $(3, 5)$.", r"$\frac{15}{2}$ square units"),
    ],
    takeaway="The area of a triangle is half of the determinant whose rows are the vertex coordinates followed by one.",
    minutes=4,
    post_check=[
        (r"Find the area of the triangle with vertices $(0, 0)$, $(3, 0)$ and $(0, 8)$ using the determinant.", r"$12$ square units"),
        (r"Find the area of the triangle with vertices $(1, 2)$, $(4, 2)$ and $(2, 7)$.", r"$\frac{15}{2}$ square units"),
    ],
    summary="Derives the determinant form of the area of a triangle by expanding it along the first column and applies it to one numerical triangle.",
)

V202 = video(
    vid="C4-V202", title="Signs, Absolute Value and Collinearity", concept="The sign of the area determinant, a given area and collinear points",
    pages="82",
    objective="Handle the sign of the area determinant when finding an area, an unknown coordinate or testing collinearity.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:55", "The determinant formula can come out negative. List the same three vertices in a different order and the sign may flip, while the triangle stays where it is. An area is positive, so we take the absolute value.",
         r"A triangle with its vertices read in two orders; values $+7$ and $-7$ of half the determinant, both giving area $7$."),
        ("0:55-1:35", "Now run the question backwards. The area is twelve, two vertices are zero, zero and six, zero, and the third is one, k. Pause and write what half the determinant can equal.",
         r"Vertices $(0, 0)$, $(6, 0)$, $(1, k)$; area $12$."),
        ("1:35-2:35", "Half the determinant can be plus twelve or minus twelve. Here it equals three k, so k is four or minus four. One third vertex lies above the base and the other below it.",
         r"$\frac{1}{2}\begin{vmatrix}0 & 0 & 1\\6 & 0 & 1\\1 & k & 1\end{vmatrix} = 3k = \pm 12$, so $k = \pm 4$."),
        ("2:35-3:15", "Last case: what if the three points lie on one straight line? Pause and predict the determinant for zero, one; two, five; and four, nine.",
         r"Points $(0, 1)$, $(2, 5)$, $(4, 9)$ on one line."),
        ("3:15-4:00", "No area is enclosed, and indeed the determinant is zero. It works in reverse too: a zero determinant means a flat triangle, so the points are collinear.",
         r"$0(5 - 9) - 1(2 - 4) + 1(18 - 20) = 0$"),
    ],
    equations=[r"$\Delta = \left|\frac{1}{2}\begin{vmatrix}x_1 & y_1 & 1\\x_2 & y_2 & 1\\x_3 & y_3 & 1\end{vmatrix}\right|$",
               "Two triangles on opposite sides of a common base"],
    examples=NONE,
    pauses=[
        ("1:30", "If the area is $12$, what values can half of the determinant take?", r"$12$ or $-12$."),
        ("3:10", r"Predict the value of the area determinant for the collinear points $(0, 1)$, $(2, 5)$ and $(4, 9)$.", r"$0$"),
    ],
    takeaway="Report an area as a positive number, use both signs when the area is given, and read a zero determinant as collinearity.",
    minutes=4,
    post_check=[
        (r"Are the points $(2, 1)$, $(4, 2)$ and $(8, 4)$ collinear? Give the value of the area determinant.", r"Yes, the determinant is $0$."),
        (r"The area of the triangle with vertices $(0, 0)$, $(7, 0)$ and $(2, k)$ is $7$ square units. Find $k$.", r"$k = \pm 2$"),
    ],
    summary="Explains why the absolute value is taken, why a given area gives two possibilities and why collinear points make the area determinant zero.",
)

V203 = video(
    vid="C4-V203", title="The Equation of a Line from a Determinant", concept="Finding the line through two points by setting the area determinant to zero",
    pages="82 to 83",
    objective="Derive the equation of the line through two given points using the area determinant.",
    category=APPLY,
    scenes=[
        ("0:00-0:50", "Two points fix a line. Let x, y be any point on it. Think about the triangle formed by this moving point and the two fixed ones.",
         r"Fixed points $(1, 1)$ and $(3, 7)$; a point $P(x, y)$ slides along the line through them."),
        ("0:50-1:30", "While P stays on the line, the triangle is flat. Pause and say what that means for the determinant.",
         r"$\begin{vmatrix}x & y & 1\\1 & 1 & 1\\3 & 7 & 1\end{vmatrix}$"),
        ("1:30-2:30", "It must be zero. The one half in front makes no difference to an equation with zero on the right. Expand along the first row, where the unknowns sit.",
         r"$x(1 - 7) - y(1 - 3) + 1(7 - 3) = 0$"),
        ("2:30-3:10", "This is minus six x plus two y plus four equals zero. Pause and write y in terms of x.",
         r"$-6x + 2y + 4 = 0$"),
        ("3:10-4:00", "So y equals three x minus two. Check both fixed points: at x equals one we get one, and at x equals three we get seven.",
         r"$y = 3x - 2$"),
    ],
    equations=[r"$\begin{vmatrix}x & y & 1\\x_1 & y_1 & 1\\x_2 & y_2 & 1\end{vmatrix} = 0$"],
    examples=NONE,
    pauses=[
        ("1:25", r"When $P$ lies on the line, what value must the determinant have?", r"$0$"),
        ("3:05", r"Solve $-6x + 2y + 4 = 0$ for $y$.", r"$y = 3x - 2$"),
    ],
    takeaway="A point lies on the line through two points exactly when the area determinant of the three is zero.",
    minutes=4,
    post_check=[
        (r"Use a determinant to find the equation of the line through $(0, 2)$ and $(1, 5)$.", r"$y = 3x + 2$"),
        (r"Use a determinant to find the equation of the line through $(2, 2)$ and $(5, 5)$.", r"$y = x$"),
    ],
    summary="Turns the condition of zero area into the equation of the line through two points and checks that both points satisfy it.",
)

V204 = video(
    vid="C4-V204", title="Look Back: Area Without Slips", concept="Recap of the area determinant and its common mistakes",
    pages="82 to 83",
    objective="Diagnose errors about the factor one half, the sign of an area and a given area.",
    category=RECAP,
    scenes=[
        ("0:00-0:45", "Slip one: forgetting the half. For vertices zero, zero; four, zero; zero, three, a student reports twelve square units. Pause and correct it.",
         r"Vertices $(0, 0)$, $(4, 0)$, $(0, 3)$ with the claim area $= 12$."),
        ("0:45-1:20", "The determinant is twelve, but the area is half of it, six, as base and height confirm.",
         r"$\frac{1}{2}(12) = 6$"),
        ("1:20-1:55", "Slip two: reporting a negative area. Reorder the vertices and half the determinant becomes minus six. The area is still six.",
         r"Order $(0, 0)$, $(0, 3)$, $(4, 0)$: half the determinant is $-6$; area $6$."),
        ("1:55-2:30", "Slip three: using one sign when the area is given. With vertices zero, zero; two, zero; zero, k and area three, pause and list every k.",
         r"Vertices $(0, 0)$, $(2, 0)$, $(0, k)$; area $3$."),
        ("2:30-3:00", "Both three and minus three work. One triangle sits above the axis and the other below.",
         r"$k = \pm 3$"),
    ],
    equations=[r"$\Delta = \frac{1}{2}\begin{vmatrix}x_1 & y_1 & 1\\x_2 & y_2 & 1\\x_3 & y_3 & 1\end{vmatrix}$"],
    examples=NONE,
    pauses=[
        ("0:40", "What is the correct area?", r"$6$ square units"),
        ("2:25", r"List every $k$ for which the area is $3$.", r"$k = 3$ and $k = -3$"),
    ],
    takeaway="Halve the determinant, report areas as positive and keep both signs when working backwards.",
    minutes=3,
    post_check=[
        (r"The determinant in the area formula equals $-18$. What is the area of the triangle?", r"$9$ square units"),
        (r"Find the area of the triangle with vertices $(-1, 0)$, $(1, 0)$ and $(0, 4)$.", r"$4$ square units"),
    ],
    summary="Reviews three frequent slips in area problems: a missing factor of one half, a negative area and a lost second answer.",
)


# ------------------------------------------------------------------ question videos
def solved(vid, title, concept_, pages, objective, scenes, equations, example, pauses, takeaway, minutes,
           post_check, summary):
    return video(vid=vid, title=title, concept=concept_, pages=pages, objective=objective, category=SOLVED,
                 scenes=scenes, equations=equations, examples=[example], pauses=pauses, takeaway=takeaway,
                 minutes=minutes, post_check=post_check, summary=summary)


Q_EG6 = solved(
    "C4-V251", "Solved: Area from Three Vertices", "Finding the area of a triangle with given vertices", "82 to 83",
    "Find the area of a triangle from the coordinates of its vertices using a determinant.",
    [
        ("0:00-0:30", "Find the area of the triangle whose vertices are three, eight; minus four, two; and five, one. Pause and try it.",
         r"Vertices $(3, 8)$, $(-4, 2)$, $(5, 1)$."),
        ("0:30-1:10", "Place one vertex in each row, followed by the number one, and keep the half in front. We expand along the first row.",
         r"$\Delta = \frac{1}{2}\begin{vmatrix}3 & 8 & 1\\-4 & 2 & 1\\5 & 1 & 1\end{vmatrix}$"),
        ("1:10-2:05", "Signs plus, minus, plus. Three times one, then minus eight times minus nine, then one times minus fourteen. Pause and total them.",
         r"$= \frac{1}{2}[3(2 - 1) - 8(-4 - 5) + 1(-4 - 10)]$"),
        ("2:05-2:45", "Three plus seventy two minus fourteen is sixty one. The area is sixty one halves square units. The value is positive, so it needs no change of sign.",
         r"$= \frac{1}{2}(3 + 72 - 14) = \frac{61}{2}$"),
    ],
    [r"$\Delta = \frac{1}{2}(3 + 72 - 14) = \frac{61}{2}$"], "Example 6",
    [("0:25", "Try it. Which determinant will you write, and what factor goes in front?",
      r"Rows $(x, y, 1)$ for the three vertices, with the factor $\frac{1}{2}$."),
     ("2:00", "Total the three terms and state the area.", r"$\frac{61}{2}$ square units")],
    "One row per vertex, a column of ones, one half in front.", 2.75,
    [(r"Find the area of the triangle with vertices $(2, 3)$, $(-1, 0)$ and $(2, -4)$.", r"$\frac{21}{2}$ square units"),
     (r"Find the area of the triangle with vertices $(0, 0)$, $(5, 2)$ and $(1, 4)$.", r"$9$ square units")],
    "Applies the determinant formula to a triangle with one negative coordinate and finds its area.",
)

Q_EG7 = solved(
    "C4-V252", "Solved: A Line and a Third Point", "Equation of a line by determinants and a point from a given area", "83",
    "Find the equation of a line by determinants and then an unknown coordinate from a given area.",
    [
        ("0:00-0:35", "Find the equation of the line joining A, one, three, and B, zero, zero, using determinants. Then find k if D, k, zero, is a point such that the area of triangle ABD is three square units. Pause and plan both parts.",
         r"$A(1, 3)$, $B(0, 0)$, $D(k, 0)$; area of $ABD$ is $3$."),
        ("0:35-1:15", "Take any point P, x, y, on the line AB. Pause: what is the area of triangle ABP, and why?",
         r"$P(x, y)$ drawn on the line through $A$ and $B$."),
        ("1:15-2:00", "A, B and P are collinear, so the area is zero. Expand along the first row, where two zeros leave one term.",
         r"$\frac{1}{2}\begin{vmatrix}0 & 0 & 1\\1 & 3 & 1\\x & y & 1\end{vmatrix} = 0$, so $\frac{1}{2}(y - 3x) = 0$."),
        ("2:00-2:50", "So the line is y equals three x. For the second part the area is three, so half the determinant is plus three or minus three. Pause, expand along the second row and solve.",
         r"$y = 3x$; $\frac{1}{2}\begin{vmatrix}1 & 3 & 1\\0 & 0 & 1\\k & 0 & 1\end{vmatrix} = \pm 3$"),
        ("2:50-3:30", "The only non zero entry of row two sits in an odd position, and half the determinant is three k over two. So k is plus or minus two.",
         r"$\frac{3k}{2} = \pm 3$, so $k = \pm 2$."),
    ],
    [r"$y = 3x$", r"$\frac{3k}{2} = \pm 3 \Rightarrow k = \pm 2$"], "Example 7",
    [("0:30", "Try it. What condition on a moving point will give the equation of the line?",
      "The triangle formed with $A$ and $B$ has area zero."),
     ("1:10", "What is the area of triangle $ABP$, and why?", r"$0$, because $A$, $B$ and $P$ are collinear."),
     ("2:45", r"Solve for $k$.", r"$k = \pm 2$")],
    "Zero area gives the line; a given area gives two values, one for each sign.", 3.5,
    [(r"Use a determinant to find the equation of the line joining $(0, 0)$ and $(2, 5)$.", r"$5x - 2y = 0$"),
     (r"The area of the triangle with vertices $(0, 0)$, $(1, 4)$ and $(k, 0)$ is $6$ square units. Find $k$.", r"$k = \pm 3$")],
    "Finds the line through two points from a zero area condition and then both positions of a third point for a given area.",
)

Q_E1 = solved(
    "C4-V253", "Solved: Three Areas", "Areas of three triangles with given vertices", "83",
    "Find areas of triangles from vertex coordinates, including a case where the determinant is negative.",
    [
        ("0:00-0:35", "Find the area of each triangle. One: vertices one, zero; six, zero; four, three. Two: two, seven; one, one; ten, eight. Three: minus two, minus three; three, two; minus one, minus eight. Pause and try.",
         r"(i) $(1, 0)$, $(6, 0)$, $(4, 3)$ (ii) $(2, 7)$, $(1, 1)$, $(10, 8)$ (iii) $(-2, -3)$, $(3, 2)$, $(-1, -8)$"),
        ("0:35-1:25", "For the first triangle, write the determinant and expand along the first row. Pause and finish.",
         r"(i) $\frac{1}{2}\begin{vmatrix}1 & 0 & 1\\6 & 0 & 1\\4 & 3 & 1\end{vmatrix} = \frac{1}{2}[1(0 - 3) - 0 + 1(18 - 0)]$"),
        ("1:25-2:15", "It is fifteen halves. For the second, set up the same way. Pause and finish.",
         r"(i) $\frac{15}{2}$. (ii) $\frac{1}{2}[2(1 - 8) - 7(1 - 10) + 1(8 - 10)]$"),
        ("2:15-3:05", "The second is forty seven halves. In the third, watch every double negative. Pause and finish.",
         r"(ii) $\frac{47}{2}$. (iii) $\frac{1}{2}[-2(2 + 8) + 3(3 + 1) + 1(-24 + 2)]$"),
        ("3:05-3:45", "The bracket is minus twenty plus twelve minus twenty two, minus thirty, so half of it is minus fifteen. An area is positive, so the area is fifteen square units.",
         r"(iii) $\frac{1}{2}(-30) = -15$, area $= 15$."),
    ],
    [r"(i) $\frac{15}{2}$ (ii) $\frac{47}{2}$ (iii) $15$"], "Exercise 4.2 Q1",
    [("0:30", "Try all three. What will you do if a value comes out negative?", "Take its absolute value."),
     ("1:20", "Finish part (i).", r"$\frac{15}{2}$ square units"),
     ("2:10", "Finish part (ii).", r"$\frac{47}{2}$ square units"),
     ("3:00", "Finish part (iii). What is the area?", r"$15$ square units")],
    "The determinant may be negative; the area is its half taken in absolute value.", 3.75,
    [(r"Find the area of the triangle with vertices $(0, 0)$, $(7, 0)$ and $(2, 6)$.", r"$21$ square units"),
     (r"Find the area of the triangle with vertices $(1, 1)$, $(3, 4)$ and $(5, 2)$.", r"$5$ square units")],
    "Finds three areas by the determinant formula, taking the absolute value in the last one.",
)

Q_E2 = solved(
    "C4-V254", "Solved: Three Points on a Line", "Proving collinearity with the area determinant", "83",
    "Prove that three points with literal coordinates are collinear by showing that the area determinant vanishes.",
    [
        ("0:00-0:35", "Show that the points A, with coordinates a and b plus c; B, with b and c plus a; and C, with c and a plus b, are collinear. Pause and think what has to be shown.",
         r"$A(a, b + c)$, $B(b, c + a)$, $C(c, a + b)$."),
        ("0:35-1:15", "Collinear points enclose no area, so we show that the area determinant is zero. Write it with one row for each point.",
         r"$\begin{vmatrix}a & b + c & 1\\b & c + a & 1\\c & a + b & 1\end{vmatrix}$"),
        ("1:15-2:15", "The third column is all ones, so expand along it with signs plus, minus, plus. Pause and work out the three small determinants.",
         r"$= \begin{vmatrix}b & c + a\\c & a + b\end{vmatrix} - \begin{vmatrix}a & b + c\\c & a + b\end{vmatrix} + \begin{vmatrix}a & b + c\\b & c + a\end{vmatrix}$"),
        ("2:15-3:00", "Here they are, each kept in its own bracket. Pause and add them, cancelling in pairs.",
         r"$= (ab + b^2 - c^2 - ac) - (a^2 + ab - bc - c^2) + (ac + a^2 - b^2 - bc)$"),
        ("3:00-3:30", "Every term meets its opposite, so the sum is zero. The area is zero and the three points are collinear for all values of a, b and c.",
         r"$= 0$, so $A$, $B$, $C$ are collinear."),
    ],
    [r"$\begin{vmatrix}a & b + c & 1\\b & c + a & 1\\c & a + b & 1\end{vmatrix} = 0$"], "Exercise 4.2 Q2",
    [("0:30", "What must you show about the triangle $ABC$?", "Its area is zero."),
     ("2:10", r"Evaluate $\begin{vmatrix}b & c + a\\c & a + b\end{vmatrix}$.", r"$ab + b^2 - c^2 - ac$"),
     ("2:55", "Add the three brackets. What is the total?", r"$0$")],
    "To prove collinearity, show that the area determinant is identically zero.", 3.5,
    [(r"Are the points $(1, 4)$, $(3, 8)$ and $(6, 14)$ collinear?", r"Yes, their area determinant is $0$."),
     (r"For which $k$ are the points $(1, 1)$, $(2, 3)$ and $(4, k)$ collinear?", r"$k = 7$")],
    "Proves that three points with coordinates in a, b and c are collinear by expanding the area determinant to zero.",
)

Q_E3 = solved(
    "C4-V255", "Solved: A Given Area, Two Values of k", "Finding unknown coordinates from a given area", "83",
    "Find all values of an unknown coordinate for which a triangle has a given area.",
    [
        ("0:00-0:35", "The area of a triangle is four square units. Find the values of k if the vertices are: part one, k, zero; four, zero; zero, two. Part two, minus two, zero; zero, four; zero, k. Pause and try part one.",
         r"Area $4$. (i) $(k, 0)$, $(4, 0)$, $(0, 2)$ (ii) $(-2, 0)$, $(0, 4)$, $(0, k)$"),
        ("0:35-1:25", "Because the area is given, half the determinant is plus four or minus four. The second column has two zeros, so we expand along it.",
         r"(i) $\frac{1}{2}\begin{vmatrix}k & 0 & 1\\4 & 0 & 1\\0 & 2 & 1\end{vmatrix} = \pm 4$"),
        ("1:25-2:10", "Half the determinant is four minus k. Pause and solve both cases.",
         r"(i) $\frac{1}{2}[-2(k - 4)] = 4 - k = \pm 4$"),
        ("2:10-3:00", "With plus four, k is zero. With minus four, k is eight. Now part two: the first column has two zeros. Pause and finish part two.",
         r"(i) $k = 0$ or $k = 8$. (ii) $\frac{1}{2}\begin{vmatrix}-2 & 0 & 1\\0 & 4 & 1\\0 & k & 1\end{vmatrix} = \pm 4$"),
        ("3:00-3:45", "The determinant is minus two times four minus k, so half of it is k minus four. Then k minus four is plus or minus four, and k is eight or zero.",
         r"(ii) $\frac{1}{2}[-2(4 - k)] = k - 4 = \pm 4$, so $k = 8$ or $k = 0$."),
    ],
    [r"(i) $4 - k = \pm 4$", r"(ii) $k - 4 = \pm 4$"], "Exercise 4.2 Q3",
    [("0:30", "The area is given as $4$. What equation will you write?", r"Half of the determinant equals $\pm 4$."),
     ("2:05", r"Solve $4 - k = \pm 4$.", r"$k = 0$ or $k = 8$"),
     ("2:55", "Find the values of $k$ in part (ii).", r"$k = 0$ or $k = 8$")],
    "A given area always leads to two equations, one for each sign.", 3.75,
    [(r"The area of the triangle with vertices $(k, 0)$, $(3, 0)$ and $(0, 4)$ is $6$ square units. Find $k$.", r"$k = 0$ or $k = 6$"),
     (r"The area of the triangle with vertices $(0, 0)$, $(0, 5)$ and $(k, 1)$ is $5$ square units. Find $k$.", r"$k = \pm 2$")],
    "Finds both values of the unknown coordinate in two triangles of area four square units.",
)

Q_E4 = solved(
    "C4-V256", "Solved: Two Lines by Determinants", "Equations of lines through two points", "83",
    "Find the equations of two lines through given points using determinants.",
    [
        ("0:00-0:30", "Using determinants, find the equation of the line joining one, two and three, six, and then the line joining three, one and nine, three. Pause and try.",
         r"(i) $(1, 2)$, $(3, 6)$ (ii) $(3, 1)$, $(9, 3)$"),
        ("0:30-1:15", "Let x, y be any point on the first line. The three points are collinear, so the determinant is zero. Pause and expand along the first row.",
         r"(i) $\begin{vmatrix}x & y & 1\\1 & 2 & 1\\3 & 6 & 1\end{vmatrix} = 0$"),
        ("1:15-2:00", "We get minus four x plus two y equals zero, so y equals two x. Set up the second line in the same way and pause to finish it.",
         r"(i) $-4x + 2y = 0$, $y = 2x$. (ii) $\begin{vmatrix}x & y & 1\\3 & 1 & 1\\9 & 3 & 1\end{vmatrix} = 0$"),
        ("2:00-2:45", "Expanding gives minus two x plus six y equals zero, that is x minus three y equals zero. Test the given points to be sure.",
         r"(ii) $-2x + 6y = 0$, $x - 3y = 0$."),
    ],
    [r"(i) $y = 2x$", r"(ii) $x - 3y = 0$"], "Exercise 4.2 Q4",
    [("0:25", "What do you set equal to zero, and why?", "The area determinant of a general point with the two given points, because the three are collinear."),
     ("1:10", "Expand the first determinant. What is the line?", r"$y = 2x$"),
     ("1:55", "Find the second line.", r"$x - 3y = 0$")],
    "Put a general point in the first row, set the determinant to zero and expand along that row.", 2.75,
    [(r"Use a determinant to find the equation of the line joining $(2, 3)$ and $(4, 7)$.", r"$y = 2x - 1$"),
     (r"Use a determinant to find the equation of the line joining $(5, 2)$ and $(10, 4)$.", r"$2x - 5y = 0$")],
    "Finds two lines through pairs of points by setting an area determinant equal to zero.",
)

Q_E5 = solved(
    "C4-V257", "Solved: Choose the Values of k", "A multiple choice question on a given area", "83",
    "Determine all values of an unknown vertex coordinate for a triangle of given area.",
    [
        ("0:00-0:35", "The area of a triangle is thirty five square units, with vertices two, minus six; five, four; and k, four. Then k is: A, twelve; B, minus two; C, minus twelve and minus two; D, twelve and minus two. Pause and try.",
         r"Area $35$; $(2, -6)$, $(5, 4)$, $(k, 4)$. (A) $12$ (B) $-2$ (C) $-12, -2$ (D) $12, -2$"),
        ("0:35-1:15", "Half the determinant is plus or minus thirty five. We expand along the first row.",
         r"$\frac{1}{2}\begin{vmatrix}2 & -6 & 1\\5 & 4 & 1\\k & 4 & 1\end{vmatrix} = \pm 35$"),
        ("1:15-2:05", "The three terms are zero, six times five minus k, and twenty minus four k. Pause, simplify and solve.",
         r"$\frac{1}{2}[2(4 - 4) + 6(5 - k) + 1(20 - 4k)] = \pm 35$"),
        ("2:05-3:00", "Half of fifty minus ten k is twenty five minus five k. Plus thirty five gives k equals minus two; minus thirty five gives k equals twelve. The answer is option D.",
         r"$25 - 5k = \pm 35$, so $k = -2$ or $12$: option (D)."),
    ],
    [r"$25 - 5k = \pm 35$"], "Exercise 4.2 Q5",
    [("0:30", "How many equations in $k$ do you expect, and why?", "Two, because the determinant may be positive or negative."),
     ("2:00", "Solve for $k$ and choose the option.", r"$k = 12$ or $-2$, option (D)")],
    "Solve with both signs before comparing with the options.", 3,
    [(r"The area of the triangle with vertices $(0, 0)$, $(4, 2)$ and $(k, 6)$ is $8$ square units. Find $k$.", r"$k = 4$ or $k = 20$"),
     (r"The area of the triangle with vertices $(1, 0)$, $(k, 0)$ and $(1, 3)$ is $3$ square units. Find $k$.", r"$k = 3$ or $k = -1$")],
    "Solves a multiple choice question in which a given area leads to two values of a coordinate.",
)

# ------------------------------------------------------------------ questions
QUESTIONS = [
    q(qid="eg6", kind="example", page=82, level="easy",
      question=r"Find the area of the triangle whose vertices are $(3, 8)$, $(-4, 2)$ and $(5, 1)$.",
      steps=[r"The area of the triangle is $\Delta = \frac{1}{2}\begin{vmatrix}3 & 8 & 1\\-4 & 2 & 1\\5 & 1 & 1\end{vmatrix}$.",
             r"Expand along $R_1$: $\Delta = \frac{1}{2}[3(2 - 1) - 8(-4 - 5) + 1(-4 - 10)]$",
             r"$= \frac{1}{2}(3 + 72 - 14) = \frac{61}{2}$"],
      answer=r"$\frac{61}{2}$ square units", video=Q_EG6, s_diagram=D_EG6,
      verify=["M([[3, 8, 1], [-4, 2, 1], [5, 1, 1]]).det()/2 == R(61, 2)"]),
    q(qid="eg7", kind="example", page=83, level="medium",
      question=r"Find the equation of the line joining $A(1, 3)$ and $B(0, 0)$ using determinants and find $k$ if $D(k, 0)$ is a point such that area of triangle $ABD$ is $3$ sq units.",
      steps=[r"Let $P(x, y)$ be any point on $AB$. Since $A$, $B$ and $P$ are collinear, the area of triangle $ABP$ is zero.",
             r"So $\frac{1}{2}\begin{vmatrix}0 & 0 & 1\\1 & 3 & 1\\x & y & 1\end{vmatrix} = 0$.",
             r"This gives $\frac{1}{2}(y - 3x) = 0$, or $y = 3x$, which is the equation of the line $AB$.",
             r"The area of triangle $ABD$ is $3$ square units, so $\frac{1}{2}\begin{vmatrix}1 & 3 & 1\\0 & 0 & 1\\k & 0 & 1\end{vmatrix} = \pm 3$.",
             r"Expand along $R_2$: the determinant is $-1\begin{vmatrix}1 & 3\\k & 0\end{vmatrix} = 3k$, so $\frac{3k}{2} = \pm 3$.",
             r"Hence $k = \pm 2$."],
      answer=r"The line $AB$ is $y = 3x$, and $k = \pm 2$.", video=Q_EG7, s_diagram=D_EG7,
      verify=["eq(M([[0, 0, 1], [1, 3, 1], [x, y, 1]]).det(), y - 3*x)",
              "eq(M([[1, 3, 1], [0, 0, 1], [k, 0, 1]]).det(), 3*k)",
              "set(solve(M([[1, 3, 1], [0, 0, 1], [k, 0, 1]]).det()**2/4 - 9, k)) == {2, -2}"]),

    # exercise 4.2
    q(qid="ex4.2.q1", kind="exercise", page=83, level="easy", assign="c",
      question="Find area of the triangle with vertices at the point given in each of the following:\n"
               r"(i) $(1, 0)$, $(6, 0)$, $(4, 3)$" "\n"
               r"(ii) $(2, 7)$, $(1, 1)$, $(10, 8)$" "\n"
               r"(iii) $(-2, -3)$, $(3, 2)$, $(-1, -8)$",
      steps=[r"(i) $\frac{1}{2}\begin{vmatrix}1 & 0 & 1\\6 & 0 & 1\\4 & 3 & 1\end{vmatrix} = \frac{1}{2}[1(0 - 3) - 0 + 1(18 - 0)] = \frac{15}{2}$.",
             r"(ii) $\frac{1}{2}\begin{vmatrix}2 & 7 & 1\\1 & 1 & 1\\10 & 8 & 1\end{vmatrix} = \frac{1}{2}[2(1 - 8) - 7(1 - 10) + 1(8 - 10)] = \frac{1}{2}(-14 + 63 - 2) = \frac{47}{2}$.",
             r"(iii) $\frac{1}{2}\begin{vmatrix}-2 & -3 & 1\\3 & 2 & 1\\-1 & -8 & 1\end{vmatrix} = \frac{1}{2}[-2(2 + 8) + 3(3 + 1) + 1(-24 + 2)] = \frac{1}{2}(-30) = -15$.",
             r"Area is positive, so we take the absolute value in (iii): $15$."],
      answer=r"(i) $\frac{15}{2}$ square units. (ii) $\frac{47}{2}$ square units. (iii) $15$ square units", video=Q_E1,
      verify=["abs(M([[1, 0, 1], [6, 0, 1], [4, 3, 1]]).det())/2 == R(15, 2)",
              "abs(M([[2, 7, 1], [1, 1, 1], [10, 8, 1]]).det())/2 == R(47, 2)",
              "M([[-2, -3, 1], [3, 2, 1], [-1, -8, 1]]).det()/2 == -15"]),
    q(qid="ex4.2.q2", kind="exercise", page=83, level="medium", assign="b",
      question="Show that points\n"
               r"$A(a, b + c)$, $B(b, c + a)$, $C(c, a + b)$ are collinear.",
      hints=[r"What is the area of a triangle whose three vertices lie on one line?",
             r"Write the area determinant with rows $(x, y, 1)$ for $A$, $B$ and $C$.",
             r"The column of ones is a convenient line of expansion. Keep each small determinant in a bracket."],
      errors=[(r"Choosing numbers for $a$, $b$, $c$ and finding area $0$", r"One choice of numbers only checks one case. Expand with the letters so that the result holds for all values."),
              (r"The three brackets add to $2(ab - bc)$ or another non zero expression", r"The middle bracket is subtracted: change the sign of every term inside it.")],
      steps=[r"The points are collinear if the area of triangle $ABC$ is zero, that is if $\begin{vmatrix}a & b + c & 1\\b & c + a & 1\\c & a + b & 1\end{vmatrix} = 0$.",
             r"Expand along $C_3$: $\begin{vmatrix}b & c + a\\c & a + b\end{vmatrix} - \begin{vmatrix}a & b + c\\c & a + b\end{vmatrix} + \begin{vmatrix}a & b + c\\b & c + a\end{vmatrix}$",
             r"$= (ab + b^2 - c^2 - ac) - (a^2 + ab - bc - c^2) + (ac + a^2 - b^2 - bc)$",
             r"All terms cancel, so the value is $0$.",
             r"Hence the area of triangle $ABC$ is zero and $A$, $B$, $C$ are collinear."],
      answer=r"The area determinant is $0$ for all $a$, $b$, $c$, so the three points are collinear.", video=Q_E2,
      verify=["eq(M([[a, b + c, 1], [b, c + a, 1], [c, a + b, 1]]).det(), 0)",
              "eq((a*b + b**2 - c**2 - a*c) - (a**2 + a*b - b*c - c**2) + (a*c + a**2 - b**2 - b*c), 0)"]),
    q(qid="ex4.2.q3", kind="exercise", page=83, level="medium", assign="a",
      question="Find values of $k$ if area of triangle is $4$ sq. units and vertices are\n"
               r"(i) $(k, 0)$, $(4, 0)$, $(0, 2)$" "\n"
               r"(ii) $(-2, 0)$, $(0, 4)$, $(0, k)$",
      steps=[r"The area is given, so half of the determinant equals $\pm 4$.",
             r"(i) $\frac{1}{2}\begin{vmatrix}k & 0 & 1\\4 & 0 & 1\\0 & 2 & 1\end{vmatrix} = \pm 4$. Expanding along $C_2$: $\frac{1}{2}[-2(k - 4)] = 4 - k = \pm 4$.",
             r"So $k = 0$ or $k = 8$.",
             r"(ii) $\frac{1}{2}\begin{vmatrix}-2 & 0 & 1\\0 & 4 & 1\\0 & k & 1\end{vmatrix} = \pm 4$. Expanding along $C_1$: $\frac{1}{2}[-2(4 - k)] = k - 4 = \pm 4$.",
             r"So $k = 8$ or $k = 0$."],
      answer=r"(i) $k = 0$ or $8$. (ii) $k = 0$ or $8$", video=Q_E3, s_diagram=D_E3,
      verify=["all(abs(M([[s, 0, 1], [4, 0, 1], [0, 2, 1]]).det())/2 == 4 for s in [0, 8])",
              "all(abs(M([[-2, 0, 1], [0, 4, 1], [0, s, 1]]).det())/2 == 4 for s in [0, 8])",
              "eq(M([[k, 0, 1], [4, 0, 1], [0, 2, 1]]).det()/2, 4 - k)",
              "eq(M([[-2, 0, 1], [0, 4, 1], [0, k, 1]]).det()/2, k - 4)"]),
    q(qid="ex4.2.q4", kind="exercise", page=83, level="easy", assign="c",
      question=r"(i) Find equation of line joining $(1, 2)$ and $(3, 6)$ using determinants." "\n"
               r"(ii) Find equation of line joining $(3, 1)$ and $(9, 3)$ using determinants.",
      steps=[r"Let $P(x, y)$ be any point on the line. It is collinear with the two given points, so the area determinant is zero.",
             r"(i) $\begin{vmatrix}x & y & 1\\1 & 2 & 1\\3 & 6 & 1\end{vmatrix} = 0$ gives $x(2 - 6) - y(1 - 3) + 1(6 - 6) = 0$, that is $-4x + 2y = 0$ or $y = 2x$.",
             r"(ii) $\begin{vmatrix}x & y & 1\\3 & 1 & 1\\9 & 3 & 1\end{vmatrix} = 0$ gives $x(1 - 3) - y(3 - 9) + 1(9 - 9) = 0$, that is $-2x + 6y = 0$ or $x - 3y = 0$."],
      answer=r"(i) $y = 2x$. (ii) $x - 3y = 0$", video=Q_E4,
      verify=["eq(M([[x, y, 1], [1, 2, 1], [3, 6, 1]]).det(), -4*x + 2*y)",
              "eq(M([[x, y, 1], [3, 1, 1], [9, 3, 1]]).det(), -2*x + 6*y)"]),
    q(qid="ex4.2.q5", kind="exercise", page=83, level="medium", assign="b",
      question=r"If area of triangle is $35$ sq units with vertices $(2, -6)$, $(5, 4)$ and $(k, 4)$. Then $k$ is" "\n"
               r"(A) $12$" "\n"
               r"(B) $-2$" "\n"
               r"(C) $-12, -2$" "\n"
               r"(D) $12, -2$",
      hints=[r"The area is given. What are the two possible values of half the determinant?",
             r"Write the determinant with rows $(x, y, 1)$ and expand along the first row.",
             r"Simplify to a linear expression in $k$ and solve two linear equations."],
      errors=[(r"(B) $-2$", r"This comes from using only $+35$. Solve with $-35$ as well."),
              (r"(C) $-12, -2$", r"Check the equation with $-35$: solve $25 - 5k = -35$ again and watch the sign.")],
      steps=[r"$\frac{1}{2}\begin{vmatrix}2 & -6 & 1\\5 & 4 & 1\\k & 4 & 1\end{vmatrix} = \pm 35$",
             r"Expand along $R_1$: $\frac{1}{2}[2(4 - 4) + 6(5 - k) + 1(20 - 4k)] = \pm 35$",
             r"So $25 - 5k = \pm 35$.",
             r"$25 - 5k = 35$ gives $k = -2$, and $25 - 5k = -35$ gives $k = 12$.",
             r"Hence the correct option is (D)."],
      answer=r"(D) $12, -2$", video=Q_E5,
      verify=["eq(M([[2, -6, 1], [5, 4, 1], [k, 4, 1]]).det()/2, 25 - 5*k)",
              "set(solve(M([[2, -6, 1], [5, 4, 1], [k, 4, 1]]).det()**2/4 - 35**2, k)) == {12, -2}"]),
]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name="Area of a Triangle as a Determinant", sections=["4.3"],
        objective="Find areas of triangles with determinants and interpret the sign and the value zero.",
        summary="The coordinate formula for the area of a triangle written as a determinant, with remarks on its sign, a given area and collinear points.",
        concepts=[
            concept(
                name="Area from Vertex Coordinates", role="derive", pages="82", videos=[V201], diagrams=[I_AREA],
                objective="Derive the determinant formula for the area of a triangle from the coordinate formula.",
                bloom="Apply", refs=["P: area of a triangle"], key_terms=["area of a triangle", "vertices"],
                blocks=[
                    ("hook", "A surveyor has only the coordinates of the three corners of a plot. No side is horizontal and no height is drawn. Can one determinant give the area?"),
                    ("explore", r"Take the triangle with vertices $(0, 0)$, $(4, 0)$ and $(1, 3)$." "\n"
                                r"First find its area from base and height. Then evaluate $\frac{1}{2}\begin{vmatrix}0 & 0 & 1\\4 & 0 & 1\\1 & 3 & 1\end{vmatrix}$. Compare the two results."),
                    ("text", r"In earlier classes you learnt that the area of a triangle with vertices $(x_1, y_1)$, $(x_2, y_2)$ and $(x_3, y_3)$ is" "\n"
                             r"$\frac{1}{2}[x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)]$."),
                    ("formula", r"This expression can be written as a determinant:" "\n"
                                r"$\Delta = \frac{1}{2}\begin{vmatrix}x_1 & y_1 & 1\\x_2 & y_2 & 1\\x_3 & y_3 & 1\end{vmatrix}$ ... equation (1)"),
                    ("derivation", r"Check it by expanding along $C_1$." "\n"
                                   r"$\begin{vmatrix}x_1 & y_1 & 1\\x_2 & y_2 & 1\\x_3 & y_3 & 1\end{vmatrix} = x_1\begin{vmatrix}y_2 & 1\\y_3 & 1\end{vmatrix} - x_2\begin{vmatrix}y_1 & 1\\y_3 & 1\end{vmatrix} + x_3\begin{vmatrix}y_1 & 1\\y_2 & 1\end{vmatrix}$" "\n"
                                   r"$= x_1(y_2 - y_3) - x_2(y_1 - y_3) + x_3(y_1 - y_2)$" "\n"
                                   r"$= x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)$" "\n"
                                   "Multiplying by one half gives the formula of earlier classes."),
                    ("teaching_example", r"Partly worked. Find the area of the triangle with vertices $(1, 1)$, $(5, 2)$ and $(3, 6)$." "\n"
                                         r"Step 1: $\Delta = \frac{1}{2}\begin{vmatrix}1 & 1 & 1\\5 & 2 & 1\\3 & 6 & 1\end{vmatrix}$." "\n"
                                         r"Step 2: along $R_1$ the three terms are $1(2 - 6)$, $-1(5 - 3)$ and $1(30 - 6)$, that is ____, ____ and ____." "\n"
                                         r"Step 3: $\Delta =$ ____ square units." "\n"
                                         r"Check: the terms are $-4$, $-2$ and $24$, so $\Delta = 9$."),
                    ("note", "The column of ones is part of the formula. Each row holds one vertex: first its x coordinate, then its y coordinate, then the number one."),
                    ("explore", "Now open the tool Survey a Plot by Triangles. A plot has more than three corner posts: decide how triangles can give its area, and test which ground your triangles really cover."),
                ],
            ),
            concept(
                name="Sign, Given Area and Collinearity", role="understand", pages="82", videos=[V202], diagrams=[I_SIGN],
                objective="Interpret the sign of the area determinant, use a given area and test three points for collinearity.",
                bloom="Analyse", refs=["Remarks: area, sign and collinearity"], misconceptions=["MC4"],
                key_terms=["absolute value", "collinear points"],
                blocks=[
                    ("explore", r"Evaluate $\frac{1}{2}\begin{vmatrix}0 & 0 & 1\\1 & 3 & 1\\4 & 0 & 1\end{vmatrix}$. These are the vertices $(0, 0)$, $(4, 0)$, $(1, 3)$ listed in another order. What has changed, and what has not?"),
                    ("explore", "Then open the tool Third Vertex: Area and Sign. Move one corner while the other two stay fixed, and watch what the determinant and the area do."),
                    ("text", r"The value is $-6$, although the triangle is the same one with area $6$. The order in which the vertices are listed can change the sign of the determinant."),
                    ("remark", "Remarks.\n"
                               "(i) Since area is a positive quantity, we always take the absolute value of the determinant in equation (1).\n"
                               "(ii) If the area is given, use both the positive and the negative values of the determinant for calculation.\n"
                               "(iii) The area of the triangle formed by three collinear points is zero."),
                    ("text", "Reasons. For (ii): a third vertex on one side of the base and a matching vertex on the other side give triangles of the same area, and their determinants have opposite signs.\n"
                             r"For (iii): points on one line enclose no region. The converse also holds, because a determinant equal to zero means the area is zero. So three points are collinear exactly when $\begin{vmatrix}x_1 & y_1 & 1\\x_2 & y_2 & 1\\x_3 & y_3 & 1\end{vmatrix} = 0$."),
                    ("teaching_example", r"Partly worked. The area of the triangle with vertices $(1, 0)$, $(5, 0)$ and $(2, k)$ is $6$ square units." "\n"
                                         r"Step 1: expanding along $C_2$, $\frac{1}{2}\begin{vmatrix}1 & 0 & 1\\5 & 0 & 1\\2 & k & 1\end{vmatrix} =$ ____ in terms of $k$." "\n"
                                         r"Step 2: set it equal to ____ or ____." "\n"
                                         r"Step 3: $k =$ ____ or ____." "\n"
                                         r"Check: the expression is $2k$, so $2k = \pm 6$ and $k = \pm 3$."),
                    ("watch_for", r"A given area does not fix the sign. With vertices $(0, 0)$, $(2, 0)$, $(0, k)$ and area $3$ square units, $k = 3$ and $k = -3$ both work."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg6"], summary="Finding the area of a triangle from its vertices."),
    topic(
        name="Lines Through Determinants", sections=["4.3"],
        objective="Obtain the equation of a line through two points from the condition of zero area.",
        summary="A point lies on the line through two others when the three enclose no area, and this gives the equation of the line.",
        concepts=[
            concept(
                name="The Line Through Two Points", role="apply", pages="82 to 83", videos=[V203], diagrams=[I_LINE],
                objective="Construct the equation of the line through two given points using a determinant.", bloom="Create",
                key_terms=["equation of a line", "collinear points"],
                blocks=[
                    ("explore", r"Take $A(2, 1)$ and $B(4, 5)$. For each of the points $(3, 3)$, $(3, 4)$ and $(5, 7)$, evaluate the area determinant with $A$ and $B$. Which of the points lie on the line $AB$?"),
                    ("text", r"The method. Let $P(x, y)$ be any point on the line through $A(x_1, y_1)$ and $B(x_2, y_2)$. Then $A$, $B$ and $P$ are collinear, so the area of triangle $ABP$ is zero:" "\n"
                             r"$\begin{vmatrix}x & y & 1\\x_1 & y_1 & 1\\x_2 & y_2 & 1\end{vmatrix} = 0$" "\n"
                             r"The factor $\frac{1}{2}$ can be dropped, since the right side is $0$. Expanding along $R_1$ gives a linear equation in $x$ and $y$, the equation of the line."),
                    ("teaching_example", r"Partly worked. Find the line through $A(2, 1)$ and $B(4, 5)$." "\n"
                                         r"Step 1: $\begin{vmatrix}x & y & 1\\2 & 1 & 1\\4 & 5 & 1\end{vmatrix} = 0$." "\n"
                                         r"Step 2: along $R_1$: $x($____$) - y($____$) + 1($____$) = 0$ becomes ____." "\n"
                                         r"Step 3: so $y =$ ____." "\n"
                                         r"Check: $-4x + 2y + 6 = 0$, so $y = 2x - 3$. Both $A$ and $B$ satisfy it, and so do $(3, 3)$ and $(5, 7)$, but not $(3, 4)$."),
                    ("note", "Always test the two given points in your final equation. It takes a few seconds and catches sign errors."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg7"], summary="Finding the equation of a line and an unknown point from a given area."),
    qtopic(group="Exercise 4.2", qids=["ex4.2.q1", "ex4.2.q2", "ex4.2.q3", "ex4.2.q4", "ex4.2.q5"],
           summary="Areas of triangles, collinearity, unknown coordinates and equations of lines."),
    topic(
        name="Look Back: Area", sections=["4.3"],
        objective="Summarise the uses of the area determinant and test yourself against common mistakes.",
        summary="Key ideas on area, collinearity and lines, a common mistake with a counter example, and a self check.",
        concepts=[
            concept(
                name="Key Ideas on Area", role="reflect", pages="82 to 83", videos=[V204], diagrams=[I_KEY],
                misconceptions=["MC4"], key_terms=["area", "collinear", "equation of a line"],
                blocks=[
                    ("summary", r"The area of the triangle with vertices $(x_1, y_1)$, $(x_2, y_2)$, $(x_3, y_3)$ is the absolute value of $\frac{1}{2}\begin{vmatrix}x_1 & y_1 & 1\\x_2 & y_2 & 1\\x_3 & y_3 & 1\end{vmatrix}$." "\n"
                                "If the area is given, use both signs.\n"
                                "Three points are collinear exactly when the determinant is zero.\n"
                                "Putting a general point in one row and setting the determinant to zero gives the line through the other two points."),
                    ("watch_for", r"Mistake: when the area is given, the determinant has only the positive sign." "\n"
                                  r"Counter example: with vertices $(0, 0)$, $(2, 0)$, $(0, k)$ and area $3$ square units, $k = 3$ and $k = -3$ both work."),
                    ("watch_for", "Mistake: the determinant itself is the area.\n"
                                  r"Counter example: for $(0, 0)$, $(4, 0)$, $(0, 3)$ the determinant is $12$, but base and height give area $6$. The factor $\frac{1}{2}$ is needed."),
                    ("checklist", "I can find the area of a triangle from its vertices.\n"
                                  "I can find unknown coordinates when the area is given, using both signs.\n"
                                  "I can prove that three points are collinear.\n"
                                  "I can find the equation of a line through two points with a determinant."),
                ],
            ),
        ],
    ),
]

# ------------------------------------------------------------------ diagram decisions
TEXT = "TEXT_SUFFICIENT: the vertices are given as coordinates and the answer is a number or an equation"
PROOF = "LATEX_ARITHMETIC: an algebraic proof with determinants"
DECISIONS = {
    "eg6": ("none", "optional", "SPATIAL_GEOMETRY: the data are in the words; a plot of the triangle helps the student judge the area"),
    "eg7": ("none", "optional", "SPATIAL_GEOMETRY: a plot of the line and the two positions of D shows why there are two values"),
    "ex4.2.q1": ("none", "none", TEXT),
    "ex4.2.q2": ("none", "none", PROOF),
    "ex4.2.q3": ("none", "optional", "SPATIAL_GEOMETRY: a sketch of the two possible third vertices supports the two values of k"),
    "ex4.2.q4": ("none", "none", TEXT),
    "ex4.2.q5": ("none", "none", TEXT),
}

MODULE = module(
    mid="M2", title="Area of a Triangle", short="Area of a Triangle", sections="4.3", pages="82 to 83",
    summary="The area of a triangle from the coordinates of its vertices as a determinant, with its use for unknown coordinates, collinearity and equations of lines.",
    objectives=[
        "Write the area of a triangle with given vertices as a determinant and evaluate it.",
        "Find unknown coordinates of a vertex when the area is given.",
        "Test three points for collinearity.",
        "Find the equation of a line through two points using determinants.",
    ],
    success=[
        "I can find an area with the determinant formula and report it as a positive number.",
        "I can use both signs when an area is given.",
        "I can prove collinearity with a determinant.",
        "I can write the equation of a line from two points using a determinant.",
    ],
    minutes=120,
    recall=[
        (r"Evaluate $\begin{vmatrix}1 & 4 & 0\\2 & 3 & 0\\5 & 7 & 2\end{vmatrix}$ along its most convenient line.",
         r"Along $C_3$: $2(3 - 8) = -10$.", "previous module"),
        (r"With which signs are the entries of the third column of a determinant of order three taken in an expansion?",
         r"$+, -, +$ from top to bottom.", "previous module"),
        ("A right triangle has its two shorter sides of lengths $6$ and $5$ units. What is its area?",
         r"$15$ square units.", "Class 9"),
    ],
    progression={
        "Hook": ("Can one determinant give the area of a plot known only by the coordinates of its corners?", "Card: Area from Vertex Coordinates"),
        "Recall": ("Expansion from the previous module and the area of a right triangle.", "Recall block of the first card"),
        "Explore": ("Students compare base and height area with half a determinant, change the order of vertices and test points against a line.", "Explore blocks of the three teaching cards"),
        "Understand": ("The meaning of the sign, of a zero value and of a given area.", "Video C4-V202"),
        "Formalise": ("The area formula as equation (1) and the three remarks.", "Teaching cards"),
        "Derive and Prove": ("Expansion of the determinant recovers the coordinate formula.", "Video C4-V201"),
        "Apply": ("Areas, a line through two points and a point from a given area.", "Examples 6 and 7, videos C4-V251 and C4-V252, partly worked examples"),
        "Practise": ("Areas, collinearity, unknown coordinates and lines.", "Exercise 4.2 questions 1 to 5"),
        "Challenge": ("The collinearity proof with letters and the given area questions.", "Exercise 4.2 questions 2, 3 and 5"),
        "Reflect": ("Summary and two mistakes with counter examples.", "Look Back card, video C4-V204"),
    },
    misconceptions=["MC4"],
    topics=TOPICS,
    questions=QUESTIONS,
    diagram_decisions=DECISIONS,
)
