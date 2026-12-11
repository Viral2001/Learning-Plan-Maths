# Class 8 Chapter 14 (Area), module M1: rectangles, squares and triangles (textbook pages 148-159).
import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout")
from engine import L, Q, W

# ------------------------------------------------------------------ lines used in more than one place
INFINITE = r"One can actually think of infinitely many such ways! Consider a division, such as -"
ALTER = r"and alter each part as follows."
COMPRESS = r"In each part, the area is compressed along one edge and expanded along another edge. If both the compression and expansion are of the same magnitude, then all $4$ parts still have the same area!"
COUNT_SQ = r"We can answer this by counting the number of non-overlapping unit squares (squares of sidelength $1$ cm in this case) that can be packed into each of the rectangles."
CLEARLY = r"Clearly, the rectangle having sidelengths $7$ cm and $4$ cm contains $7 \times 4 = 28$ unit squares, and the rectangle having sidelengths $8$ cm and $3$ cm contains $8 \times 3 = 24$ unit squares."
MORE_POWDER = r"Thus, the rectangle of sidelengths $7$ cm and $4$ cm requires more powder to be coloured."
DIAG_HALF = r"We have seen that the diagonal of a rectangle divides it into two congruent triangles. So, the area of each triangle is half the area of the rectangle."
DIAG_UNITS = r"In terms of unit squares, half the area fills exactly half the number of unit squares."
DIAG_14 = r"So the area of each triangle is $\frac{1}{2} \times 7 \times 4 = 14 \text{ cm}^2$."
NOT_INDICATIVE = r"The perimeter of a region is not indicative of its area. The reason is that regions can have the same perimeter but different areas, and vice versa."
TWO_REGIONS = r"We can even find two regions, Region $1$ and Region $2$, such that"
PERIM_GT = r"$\text{Perimeter of Region 1} > \text{Perimeter of Region 2}$, but"
AREA_LT = r"$\text{Area of Region 1} < \text{Area of Region 2}$."
EACH_HALF = r"In each case, by dropping the altitudes from $X$ and $Y$, it becomes clear that each triangle has exactly half the area of the rectangle $ABCD$."
OUTER_SIDES = r"We need the sidelengths of the outer rectangle, as in Fig. 7.1."
BCDE_HOW = r"$BCDE$ is a rectangle (how?). Let us take its sidelengths to be height and base."
AREA_ABC = r"$\text{Area } (\triangle ABC) = \frac{1}{2} \times \text{base} \times \text{height}$"
BXAE_HOW = r"Since $BXAE$ is a rectangle (how?), the height of the rectangle is the same as the height of the triangle."
KNOWN = r"Thus, if the height and the base of a triangle are known, we can find its area."
TRI_FORMULA = r"$\text{Area of a triangle} = \frac{1}{2} \times \text{base} \times \text{height}$."
ONE_WAY = [
    r"Here is one way to look at it. The area of $\triangle ABC$ is the difference of the areas of $\triangle ADC$ and $\triangle ADB$, each of which can be enclosed in a rectangle, as in Fig. 7.1.",
    r"$\text{Area } (\triangle ABC) = \frac{1}{2} \times h \times DC - \frac{1}{2} \times h \times DB$",
    r"$= \frac{1}{2} \times h \, (DC - DB)$",
    r"$= \frac{1}{2} \times h \times BC$",
    r"Thus, the area formula holds for all types of triangles.",
]
BY_SOLUTION = [
    r"$BY$ can be found using the formula for the area of a triangle.",
    r"What is Area $(\triangle ABC)$?",
    r"$\text{Area } (\triangle ABC) = \frac{1}{2} \times AX \times BC = \frac{15}{2}$ sq. units.",
    r"The area of the triangle can also be written as",
    r"$\text{Area } (\triangle ABC) = \frac{1}{2} \times BY \times AC = \frac{1}{2} \times 4 \times BY = 2 \, BY$.",
    r"Thus,",
    r"$2 \, BY = \frac{15}{2}$.",
    r"So, $BY = \frac{15}{4} = 3.75$ units.",
]
NOT_CONGRUENT = r"Clearly, the triangles $1$ - $4$ are not four congruent triangles."
ADJACENT = r"To compare their areas, let us consider any two adjacent triangles, say $1$ and $2$."
SAME_ALT = r"Since the area of a triangle depends on its height and the base, let us consider suitable height-base pairs in each of the triangles. If $OD$ and $OB$ are taken as the bases, then we see that both triangles have the same altitude!"
OB_OD = r"We also have $OB = OD$, since the diagonals of a rectangle bisect each other. So, the triangles $1$ and $2$ have equal areas."
ARGUING = r"Arguing this way, we can show that all four triangles have equal areas."
REFLECT_AB = r"Since $\triangle AXB \cong \triangle AXB'$, $AB = AB'$."
REFLECT_AC = r"Similarly, $AC = AC'$."

PLAN_M1 = ["M1.S1.T1", "N1", "M1.S2.T2", "M1.S3.T3", "M1.S4.T4", "M1.S5.T5", "M1.S6.T6", "M1.S8.T8", "M1.S9.T9",
           "M1.S10.T10"]

CONTENT1 = {
    # ================================================================ four equal parts of a square
    "M1.S1.T1": [
        L("C1", [
            r"7.1 Rectangle and Squares",
            INFINITE,
            ALTER,
            COMPRESS,
        ]),
    ],
    "N1": [
        Q(label="Dividing a square into 4 parts of equal area", cov="7.1.ways",
          q=[r"How many different ways can you divide a square into $4$ parts of equal area?"],
          a=[INFINITE, ALTER, COMPRESS],
          afig="square_four_parts_altered"),
        W(label="Creative ways to divide a square into 4 equal parts", cov="7.1.creative",
          q=[r"Try to think of different creative ways to divide a square into $4$ parts of equal area."],
          steps=[
              r"Take a square of side $4$ units. Its area is $4 \times 4 = 16$ square units, so each of the $4$ parts must have an area of $16 \div 4 = 4$ square units.",
              r"One way is to cut it into $4$ equal strips, each $1$ unit by $4$ units.",
              r"Another way is to draw both diagonals. This gives $4$ congruent triangles, each with base $4$ units and height $2$ units, so each has area $\frac{1}{2} \times 4 \times 2 = 4$ square units.",
              r"Another way is to draw any two perpendicular lines through the centre. A quarter turn about the centre carries each part onto the next, so the $4$ parts have equal areas.",
              r"We can also make each of these two cuts wavy or zig-zag, in the same way on all four arms from the centre. The $4$ parts are still congruent.",
          ],
          answer=r"Sample answer: four equal strips, four triangles made by the two diagonals, or four congruent pieces made by two perpendicular cuts through the centre, which may be straight or zig-zag. There are infinitely many such ways.",
          afig="square_four_ways"),
    ],

    # ================================================================ rectangles; perimeter is not area
    "M1.S2.T2": [
        L("C2", [
            r"You might have seen the rangoli art form, in which regions of different shapes are beautifully coloured using rangoli powder.",
            COUNT_SQ,
            CLEARLY,
            MORE_POWDER,
            r"Recall that we measure the area of a region by finding the number of unit squares (which can also be a fraction) whose area equals that of the given region.",
            r"We have seen that the number of unit squares contained in a rectangle is given by the product of its length and width -",
            r"$\text{Area of a rectangle} = \text{length} \times \text{width}$.",
            r"The areas of the rectangles as seen in the previous problem are generally written as $28$ sq. cm and $24$ sq. cm, or as $28 \text{ cm}^2$ and $24 \text{ cm}^2$.",
        ]),
        L("C3", [
            DIAG_HALF,
            DIAG_UNITS,
            DIAG_14,
        ]),
        L("C4", [
            r"Why Can't Perimeter be a Measure of Area?",
            NOT_INDICATIVE,
            TWO_REGIONS,
            PERIM_GT,
            AREA_LT,
        ]),
        L("C6", [
            r"$\text{Area of a rectangle} = \text{length} \times \text{width}$.",
            r"The perimeter of a region is not indicative of its area. The reason is that regions can have the same perimeter but different areas, and vice versa.",
        ]),
    ],
    "M1.S3.T3": [
        Q(old=("C7", "C8"), label="Which rectangle needs more rangoli powder", cov="7.1.rangoli",
          q=[r"Which of these rectangles requires more rangoli powder to be coloured, if the colouring is done evenly?"],
          a=[COUNT_SQ, CLEARLY, MORE_POWDER]),
        Q(old=("C9", "C10"), label="Area of each triangle in the rectangle", cov="7.1.diag_triangle",
          q=[r"What is the area of each triangle in this rectangle?"],
          a=[DIAG_HALF, DIAG_UNITS, DIAG_14]),
        Q(label="Why perimeter is not used to measure area", cov="7.1.why_unit_squares",
          q=[r"Why do we count the number of unit squares to assign measures for area? Couldn't we have just used the perimeter of a region, i.e., the length of its boundary as a measure of its area?"],
          a=[NOT_INDICATIVE]),
        Q(label="Does a larger perimeter mean a larger area", cov="7.1.same_perimeter",
          q=[r"If two regions have the same perimeter, can't we conclude that they have the same area? Or, if one region has a larger perimeter than another region, can't we conclude that it also has a larger area?"],
          a=[NOT_INDICATIVE, TWO_REGIONS, PERIM_GT, AREA_LT]),
        W(label="Two rectangles: larger perimeter, smaller area", cov="7.1.two_rectangles",
          q=[TWO_REGIONS, PERIM_GT, AREA_LT,
             r"Find two rectangles that are examples of such regions. If needed, use a grid paper (given at the end of the book) for this."],
          steps=[
              r"For Region $1$ take a long, thin rectangle, $10$ cm by $1$ cm. Its perimeter is $2 \times (10 + 1) = 22$ cm and its area is $10 \times 1 = 10 \text{ cm}^2$.",
              r"For Region $2$ take a rectangle $5$ cm by $4$ cm. Its perimeter is $2 \times (5 + 4) = 18$ cm and its area is $5 \times 4 = 20 \text{ cm}^2$.",
              r"Compare them: $22 > 18$, but $10 < 20$.",
          ],
          answer=r"Sample answer: Region $1$ is a $10$ cm by $1$ cm rectangle and Region $2$ is a $5$ cm by $4$ cm rectangle."),
        W(old="C5", label="Other shapes: larger perimeter, smaller area", cov="7.1.other_shapes",
          q=[r"Also give an example of two regions of other shapes, where the region with the larger perimeter has the smaller area! This property should be visually clear in your example."],
          steps=[
              r"For Region $1$ join $9$ unit squares edge to edge in a thin zig-zag staircase. Its area is $9$ square units.",
              r"The $9$ squares have $9 \times 4 = 36$ edges. There are $8$ joins and each join hides $2$ edges, so the perimeter is $36 - 8 \times 2 = 20$ units.",
              r"For Region $2$ take a square of side $4$ units. Its perimeter is $4 \times 4 = 16$ units and its area is $4 \times 4 = 16$ square units.",
              r"Compare them: $20 > 16$, but $9 < 16$.",
          ],
          answer=r"Sample answer: a zig-zag staircase of $9$ unit squares (perimeter $20$ units, area $9$ square units) and a square of side $4$ units (perimeter $16$ units, area $16$ square units).",
          take_a=["C5.IMG1", "C5.IMG2"]),
    ],

    # ================================================================ Figure it Out: rectangles and squares
    "M1.S4.T4": [
        W(old=("C11", "C12"), label="Rectangles and Squares, Q1", cov="FiO1.q1", figure_it_out=True,
          q=[r"Identify the missing sidelengths."],
          steps=[
              r"(i) The rectangle of area $21 \text{ in}^2$ is $7$ in long, so its height is $21 \div 7 = 3$ in.",
              r"The rectangle of area $28 \text{ in}^2$ is $4 + 3 = 7$ in tall, so its width is $28 \div 7 = 4$ in.",
              r"The rectangle of area $35 \text{ in}^2$ is $3 + 4 = 7$ in wide, so its height is $35 \div 7 = 5$ in.",
              r"The rectangle of area $14 \text{ in}^2$ is $5 + 2 = 7$ in tall, so its width is $14 \div 7 = 2$ in.",
              r"(ii) The two top rectangles are $4$ m tall, so their widths are $29 \div 4 = 7.25$ m and $11 \div 4 = 2.75$ m.",
              r"The rectangle of area $50 \text{ m}^2$ is made of the $29 \text{ m}^2$ rectangle and the one below it, so the lower one has area $50 - 29 = 21 \text{ m}^2$.",
              r"Its width is $7.25$ m, so its height is $21 \div 7.25 = \frac{84}{29}$ m, which is about $2.9$ m.",
          ],
          answer=r"(i) The missing width is $2$ in. (ii) The top widths are $7.25$ m and $2.75$ m, and the missing height is $\frac{84}{29}$ m (about $2.9$ m)."),
        W(old="C13", label="Rectangles and Squares, Q2", cov="FiO1.q2", figure_it_out=True,
          q=[r"The figure shows a path (the shaded portion) laid around a rectangular park $EFGH$.",
             r"(i) What measurements do you need to find the area of the path? Once you identify the lengths to be measured, assign possible values of your choice to these measurements and find the area of the path. Give a formula for the area.",
             r"An example of a formula - $\text{Area of a rectangle} = \text{length} \times \text{width}$.",
             r"[Hint: There is a relation between the areas of $EFGH$, the path, and $ABCD$.]",
             r"(ii) If the width of the path along each side is given, can you find its area? If not, what other measurements do you need? Assign values of your choice to these measurements and find the area of the path. Give a formula for the area using these measurements.",
             r"[Hint: Break the path into rectangles.]",
             r"(iii) Does the area of the path change when the outer rectangle is moved while keeping the inner rectangular park $EFGH$ inside it, as shown?"],
          steps=[
              r"(i) We need the length and width of the outer rectangle $ABCD$ and of the park $EFGH$.",
              r"Take $AB = 20$ m, $BC = 14$ m, $EF = 16$ m and $FG = 10$ m.",
              r"$\text{Area of the path} = \text{Area of } ABCD - \text{Area of } EFGH = AB \times BC - EF \times FG$.",
              r"So the area of the path is $20 \times 14 - 16 \times 10 = 280 - 160 = 120 \text{ m}^2$.",
              r"(ii) The width of the path alone is not enough. We also need the length $l$ and width $b$ of the park. Let $l = 16$ m, $b = 10$ m and let the path be $w = 2$ m wide on every side.",
              r"Break the path into two strips of length $l + 2w$ and width $w$, and two strips of length $b$ and width $w$.",
              r"$\text{Area of the path} = 2w(l + 2w) + 2wb = 2 \times 2 \times 20 + 2 \times 2 \times 10 = 80 + 40 = 120 \text{ m}^2$.",
              r"(iii) Moving the outer rectangle changes the widths of the path on the different sides, but the areas of $ABCD$ and $EFGH$ stay the same. So their difference stays the same.",
          ],
          answer=r"(i) We need the sidelengths of $ABCD$ and $EFGH$. $\text{Area of the path} = AB \times BC - EF \times FG$, which is $120 \text{ m}^2$ for the chosen values. (ii) No, we also need the sidelengths of the park. $\text{Area of the path} = 2w(l + 2w) + 2wb = 120 \text{ m}^2$ for the chosen values. (iii) No, the area of the path does not change."),
        W(old="C14", label="Rectangles and Squares, Q3", cov="FiO1.q3", figure_it_out=True,
          q=[r"The figure shows a plot with sides $14$ m and $12$ m, and with a crosspath. What other measurements do you need to find the area of the crosspath? Once you identify the lengths to be measured, assign some possible values of your choice and find the area of the path. Give a formula for the area based on the measurements you choose."],
          steps=[
              r"We need the widths of the two paths. Let the path that is $14$ m long be $p$ m wide, and the path that is $12$ m long be $q$ m wide.",
              r"The areas of the two paths are $14p$ and $12q$ square metres.",
              r"They cross in a rectangle of sides $p$ and $q$. It is counted in both paths, so we subtract it once.",
              r"$\text{Area of the crosspath} = 14p + 12q - pq$.",
              r"For $p = 1$ and $q = 2$: $14 \times 1 + 12 \times 2 - 1 \times 2 = 14 + 24 - 2 = 36 \text{ m}^2$.",
          ],
          answer=r"We need the widths $p$ and $q$ of the two paths. $\text{Area of the crosspath} = 14p + 12q - pq$, which is $36 \text{ m}^2$ when $p = 1$ m and $q = 2$ m."),
        W(old="C15", label="Rectangles and Squares, Q4", cov="FiO1.q4", figure_it_out=True,
          q=[r"Find the area of the spiral tube shown in the figure. The tube has the same width throughout.",
             r"[Hint: There are different ways of finding the area. Here is one method.]",
             r"What should be the length of the straight tube if it is to have the same area as the bent tube on the left?"],
          qfig="tube_hint",
          steps=[
              r"The width of the tube is $1$. The bent tube in the hint has two arms of length $5$, and the corner square belongs to both arms. So its area is $5 + 5 - 1 = 9$ square units.",
              r"A straight tube of width $1$ with the same area must be $9$ units long.",
              r"The spiral tube has $9$ straight parts, of lengths $20$, $20$, $20$, $15$, $15$, $10$, $10$, $5$ and $5$. Their sum is $120$.",
              r"There are $8$ bends, and at each bend one square of side $1$ is counted twice.",
              r"So the spiral tube has the area of a straight tube of length $120 - 8 = 112$ and width $1$.",
          ],
          answer=r"The straight tube in the hint must be $9$ units long. The area of the spiral tube is $112$ square units."),
        W(old="C16", label="Rectangles and Squares, Q5", cov="FiO1.q5", figure_it_out=True,
          q=[r"In this figure, if the sidelength of the square is doubled, what is the increase in the areas of the regions $1$, $2$ and $3$? Give reasons."],
          steps=[
              r"Let the sidelength of the square be $s$. The diagonal cuts the square into two equal halves, so region $3$ has area $\frac{s^2}{2}$.",
              r"The other half is cut by the line joining a vertex to the midpoint of the diagonal. This line divides it into two triangles of equal area, so regions $1$ and $2$ have area $\frac{s^2}{4}$ each.",
              r"When the sidelength becomes $2s$, the area of the square becomes $4s^2$. So regions $1$ and $2$ become $s^2$ each, and region $3$ becomes $2s^2$.",
              r"Increase in region $1$ and in region $2$: $s^2 - \frac{s^2}{4} = \frac{3s^2}{4}$ each.",
              r"Increase in region $3$: $2s^2 - \frac{s^2}{2} = \frac{3s^2}{2}$.",
          ],
          answer=r"Regions $1$ and $2$ increase by $\frac{3s^2}{4}$ each and region $3$ increases by $\frac{3s^2}{2}$, where $s$ is the old sidelength. Each region becomes $4$ times as large."),
        W(old="C17", label="Rectangles and Squares, Q6", cov="FiO1.q6", figure_it_out=True,
          q=[r"Divide a square into $4$ parts by drawing two perpendicular lines inside the square as shown in the figure.",
             r"Rearrange the pieces to get a larger square, with a hole inside.",
             r"You can try this activity by constructing the square using cardboard, thick chart paper, or similar materials."],
          steps=[
              r"Draw the two perpendicular lines through the centre of the square, tilted so that they are not parallel to its sides. The $4$ pieces are then congruent.",
              r"Cut out the pieces. Each piece has a right angle at the point where the two lines crossed.",
              r"Turn each piece so that this right angle becomes a corner of a larger square, with the two cut edges lying along the outside.",
              r"Neighbouring pieces fit along the outside, because the two angles that meet there add up to $180^\circ$.",
              r"The sides of the old square now face inwards and surround a small square hole.",
          ],
          answer=r"Sample answer: put the right angle of each piece at a corner of a new square. The $4$ pieces make a larger square with a square hole inside. The larger square minus the hole has the same area as the old square."),
    ],

    # ================================================================ triangles
    "M1.S5.T5": [
        L("C18", [
            r"Triangles",
            r"[[fig:triangles_xdc_ydc]]",
            r"[[fig:triangles_xdc_ybc]]",
            EACH_HALF,
        ]),
        L("C19", [
            OUTER_SIDES,
            r"[[fig:outer_rectangle_steps]]",
            BCDE_HOW,
            r"Then,",
            AREA_ABC,
            r"[[fig:bcde_height_base]]",
            BXAE_HOW,
            KNOWN,
            TRI_FORMULA,
        ]),
        L("C20", ONE_WAY),
        L("C21", [
            TRI_FORMULA,
            r"Thus, the area formula holds for all types of triangles.",
        ]),
    ],
    "M1.S6.T6": [
        Q(label="Which triangle has a greater area: XDC or YDC", cov="tri.xdc_ydc",
          q=[r"In the given figure, which triangle has a greater area: $\triangle XDC$ or $\triangle YDC$, if both the rectangles are identical?"],
          a=[EACH_HALF],
          qfig="triangles_xdc_ydc"),
        Q(label="Which triangle has a greater area: XDC or YBC", cov="tri.xdc_ybc",
          q=[r"In the given figure, which triangle has a greater area: $\triangle XDC$ or $\triangle YBC$, if both the rectangles are identical?"],
          a=[EACH_HALF],
          qfig="triangles_xdc_ybc"),
        W(old=("C22", "C23"), label="Area of triangle XDC (Fig. 7.1)", cov="tri.fig_xdc",
          q=[r"Find the area of $\triangle XDC$."],
          steps=[
              r"In Fig. 7.1, the rectangle $ABCD$ has $AD = 4$ and $DC = 5$.",
              r"The altitude $XY$ splits it into the rectangles $AXYD$ and $XBCY$, and $XD$ and $XC$ are their diagonals.",
              r"So $\triangle XDC$ has exactly half the area of the rectangle $ABCD$.",
              r"$\text{Area } (\triangle XDC) = \frac{1}{2} \times 5 \times 4 = 10$.",
          ],
          answer=r"The area of $\triangle XDC$ is $10$ square units."),
        Q(label="Measurements needed for the area of a triangle", cov="tri.measurements",
          q=[r"To find the area of a triangle, what measurements do we need?"],
          a=[OUTER_SIDES]),
        Q(label="Getting the outer rectangle from the triangle", cov="tri.outer_rectangle",
          q=[r"How do we get the outer rectangle from the given triangle?"],
          a=[BCDE_HOW, r"Then,", AREA_ABC],
          qfig="triangle_abc",
          afig="outer_rectangle_steps"),
        W(label="Why BCDE is a rectangle", cov="tri.bcde_how",
          q=[r"$BCDE$ is a rectangle (how?)."],
          qfig="bcde_construction",
          steps=[
              r"$BE$ and $CD$ are drawn perpendicular to $BC$, so $\angle EBC = \angle BCD = 90^\circ$.",
              r"The line $l$ through $A$ is parallel to $BC$, and $E$ and $D$ lie on it.",
              r"$BE$ is a transversal of the parallel lines, so $\angle BED + \angle EBC = 180^\circ$. Therefore $\angle BED = 90^\circ$.",
              r"In the same way, $\angle EDC = 90^\circ$.",
          ],
          answer=r"All four angles of $BCDE$ are $90^\circ$, so $BCDE$ is a rectangle."),
        W(label="Why BXAE is a rectangle", cov="tri.bxae_how",
          q=[BXAE_HOW],
          qfig="bcde_height_base",
          steps=[
              r"$AX$ is the height of the triangle, so $\angle AXB = 90^\circ$.",
              r"$\angle XBE = 90^\circ$ and $\angle BEA = 90^\circ$, since they are angles of the rectangle $BCDE$.",
              r"The angles of a quadrilateral add up to $360^\circ$, so $\angle EAX = 360^\circ - 3 \times 90^\circ = 90^\circ$.",
          ],
          answer=r"All four angles of $BXAE$ are $90^\circ$, so it is a rectangle. Its opposite sides are equal, so $AX = EB$."),
        Q(label="Does the formula hold when the height falls outside", cov="tri.obtuse",
          q=[r"Will this formula hold for the kind of triangle, around which we cannot draw a rectangle with $BC$ as the base?"],
          a=ONE_WAY,
          qfig="obtuse_triangle_adbc"),
    ],

    # ================================================================ applications; parallel lines
    "M1.S8.T8": [
        L("C29", [r"Some Applications of the Area Formula"] + BY_SOLUTION),
        L("C30", [
            NOT_CONGRUENT,
            r"[[fig:rectangle_regions]]",
            ADJACENT,
            SAME_ALT,
            r"[[fig:rectangle_altitude_ax]]",
            OB_OD,
            ARGUING,
            r"From this problem, we can make the following general statement.",
            r"In a triangle, the line joining a vertex to the midpoint of its opposite side divides the triangle into two triangles of equal areas.",
            r"[[fig:median_two_triangles]]",
            r"Triangles $1$ and $2$ have equal areas as they have the same measures for height and base",
        ]),
        L("C31", [
            r"Triangles between Parallel Lines with a Common Base",
            r"Line $l \parallel BC$. Consider the different triangles that have $BC$ as their base, and with their third vertex lying anywhere on $l$.",
            r"Here, we will only show how to find the triangle with the minimum perimeter, and leave the other questions as exercises.",
            r"Intuition might suggest that the triangle with the minimum perimeter can be obtained by constructing the perpendicular bisector of $BC$.",
            r"But how do we justify that this triangle has the least perimeter among all the triangles?",
            r"Firstly, note that in all these triangles, $BC$ is a common side. Therefore, it is enough to consider the sum of the other two sides.",
        ]),
        L("C32", [
            r"Let us imagine the line $l$ as a mirror. Then we get a reflection of all the points and lines below it.",
            r"While studying the properties of a plane mirror, we experimentally observed that the distance of the image behind the mirror is the same as the distance of the object (that creates the image) in front of the mirror. This law can be used to locate the reflections of the points lying below the line $l$.",
            r"[[fig:reflection_in_line]]",
            REFLECT_AB,
            REFLECT_AC,
            r"Therefore, the length of the path $B \rightarrow A \rightarrow C$ is the same as the length of the path $B \rightarrow A \rightarrow C'$.",
            r"This is true no matter where point $A$ is on line $l$.",
            r"So, finding point $A$ that gives the shortest possible path $B \rightarrow A \rightarrow C$ is the same as finding a point $A$ that gives the shortest possible path $B \rightarrow A \rightarrow C'$.",
            r"But the solution to the latter problem is clear - choose $A$ on the straight line $BC'$, since $BC'$ is the shortest possible path from $B$ to $C'$.",
            r"[[fig:shortest_path_straight]]",
            r"Therefore, this triangle $\triangle ABC$ has the minimum perimeter.",
        ]),
        L("C33", [
            r"Line $l \parallel BC$. Consider the different triangles that have $BC$ as their base, and with their third vertex lying anywhere on $l$.",
            r"$BY$ can be found using the formula for the area of a triangle.",
            TRI_FORMULA,
        ]),
    ],
    "M1.S9.T9": [
        Q(old=("C34", "C35"), label="Finding the height BY", cov="app.find_by",
          q=[r"Find $BY$."],
          a=BY_SOLUTION),
        Q(label="Are the 4 triangles made by the diagonals equal in area", cov="app.diagonals",
          q=[r"Are the $4$ triangles obtained by drawing the diagonals of a rectangle (regions $1$ - $4$ in the figure) of equal areas?"],
          a=[NOT_CONGRUENT, ADJACENT, SAME_ALT, OB_OD, ARGUING],
          qfig="rectangle_regions",
          afig="rectangle_altitude_ax"),
        W(label="Triangles between parallel lines: greatest and least area and perimeter", cov="app.parallel",
          q=[r"Line $l \parallel BC$. Consider the different triangles that have $BC$ as their base, and with their third vertex lying anywhere on $l$.",
             r"(i) Which of these triangles has the maximum area, and which has the minimum area?",
             r"(ii) Which of these triangles has the maximum perimeter, and which has the minimum perimeter?"],
          qfig="triangles_between_parallels",
          steps=[
              r"(i) All these triangles have the same base $BC$.",
              r"Their height is the distance between the parallel lines $l$ and $BC$, which is the same everywhere.",
              r"So they all have the same area, $\frac{1}{2} \times BC \times \text{height}$.",
              r"(ii) $BC$ is common to all of them, so we compare $AB + AC$, where $A$ is the third vertex. Reflect $C$ in the line $l$ to get $C'$. Then $AC = AC'$, so $AB + AC = AB + AC'$.",
              r"This is least when $A$ is on the straight line $BC'$. Then $A$ is on the perpendicular bisector of $BC$.",
              r"As $A$ moves farther and farther along $l$, both $AB$ and $AC$ keep getting longer, so there is no greatest perimeter.",
          ],
          answer=r"(i) All these triangles have equal areas, so none has more or less area than another. (ii) The perimeter is minimum when $AB = AC$, with $A$ on the perpendicular bisector of $BC$. No triangle has the maximum perimeter."),
        Q(label="Lengths of AB and its reflection", cov="app.reflection",
          q=[r"What can we say about the lengths of $AB$ and its reflection $AB'$?"],
          a=[REFLECT_AB, REFLECT_AC],
          qfig="reflection_in_line"),
        W(label="Does A lie on the perpendicular bisector of BC", cov="app.perp_bisector",
          q=[r"Analyse whether $A$ lies on the perpendicular bisector of $BC$."],
          qfig="shortest_path_straight",
          steps=[
              r"Let $BB'$ and $CC'$ meet the line $l$ at $X$ and $Y$. $A$ is the point where the straight line $BC'$ crosses $l$.",
              r"$BCYX$ is a rectangle, so $BX = CY$. Since $C'$ is the reflection of $C$, $CY = C'Y$. So $BX = C'Y$.",
              r"In $\triangle AXB$ and $\triangle AYC'$: $\angle AXB = \angle AYC' = 90^\circ$, $\angle XAB = \angle YAC'$ (vertically opposite angles) and $BX = C'Y$.",
              r"So $\triangle AXB \cong \triangle AYC'$ by the AAS condition, and $AX = AY$.",
              r"$A$ is the midpoint of $XY$, which is parallel and equal to $BC$. So $A$ is directly above the midpoint of $BC$.",
          ],
          answer=r"Yes, $A$ lies on the perpendicular bisector of $BC$, so $AB = AC$."),
    ],

    # ================================================================ Figure it Out: triangles
    "M1.S10.T10": [
        W(old=("C24", "C25"), label="Triangles, Q1", cov="FiO2.q1", figure_it_out=True,
          q=[r"Find the areas of the following triangles:"],
          steps=[
              r"(i) The base is $BC = 4$ cm and the height is $AE = 3$ cm. $\text{Area} = \frac{1}{2} \times 4 \times 3 = 6 \text{ cm}^2$.",
              r"(ii) The base is $EF = 5$ cm and the height is $DN = 3.2$ cm. $\text{Area} = \frac{1}{2} \times 5 \times 3.2 = 8 \text{ cm}^2$.",
              r"(iii) The angle at $A$ is a right angle, so the base is $AT = 3$ cm and the height is $NA = 4$ cm. $\text{Area} = \frac{1}{2} \times 3 \times 4 = 6 \text{ cm}^2$.",
          ],
          answer=r"(i) $6 \text{ cm}^2$ (ii) $8 \text{ cm}^2$ (iii) $6 \text{ cm}^2$"),
        W(old=("C36", "C37"), label="Triangles, Q2", cov="FiO2.q2", figure_it_out=True,
          q=[r"Find the length of the altitude $BY$."],
          steps=[
              r"Taking $BC = 6$ units as the base, the height is $AX = 4$ units. $\text{Area } (\triangle ABC) = \frac{1}{2} \times 6 \times 4 = 12$ square units.",
              r"Taking $AC = 8$ units as the base, the height is $BY$. $\text{Area } (\triangle ABC) = \frac{1}{2} \times 8 \times BY = 4 \, BY$.",
              r"So $4 \, BY = 12$.",
          ],
          answer=r"$BY = 3$ units."),
        W(old="C26", label="Triangles, Q3", cov="FiO2.q3", figure_it_out=True,
          q=[r"Find the area of $\triangle SUB$, given that it is isosceles, $SE$ is perpendicular to $UB$, and the area of $\triangle SEB$ is $24$ sq. units."],
          steps=[
              r"In the isosceles triangle $SUB$, $SU = SB$. So the perpendicular $SE$ meets $UB$ at its midpoint, and $UE = EB$.",
              r"$\triangle SUE$ and $\triangle SEB$ have equal bases and the same height $SE$, so their areas are equal.",
              r"$\text{Area } (\triangle SUB) = 24 + 24 = 48$ sq. units.",
          ],
          answer=r"$48$ sq. units."),
        W(old="C27", label="Triangles, Q4", cov="FiO2.q4", figure_it_out=True,
          q=[r"In the Śulba-Sūtras, which are ancient Indian geometric texts that deal with the construction of altars, we can find many interesting problems on the topic of areas. When altars are built, they must have the exact prescribed shape and area. This gives rise to problems of the kind where one has to transform a given shape into another of the same area. The Śulba-Sūtras give solutions to many such problems.",
             r"Such problems are also posed and solved in Euclid's Elements.",
             r"Here are two problems of this kind.",
             r"[Śulba-Sūtras] Give a method to transform a rectangle into a triangle of equal area."],
          steps=[
              r"Take a rectangle $ABCD$ with base $AB$ and height $AD$.",
              r"Extend $AB$ to $E$ so that $BE = AB$. Join $DE$, and let it cross $BC$ at $M$.",
              r"$\triangle DCM \cong \triangle EBM$ by the AAS condition. So cut off $\triangle DCM$ and place it on $\triangle EBM$.",
              r"The new figure is $\triangle AED$. $\text{Area} = \frac{1}{2} \times AE \times AD = \frac{1}{2} \times 2 \, AB \times AD = AB \times AD$.",
          ],
          answer=r"Cut the rectangle along the line from $D$ to the midpoint $M$ of $BC$ and move the cut piece to make $\triangle AED$. It has twice the base and the same height, so its area equals the area of the rectangle."),
        W(old="C28", label="Triangles, Q5", cov="FiO2.q5", figure_it_out=True,
          q=[r"[Śulba-Sūtras] Give a method to transform a triangle into a rectangle of equal area."],
          steps=[
              r"Take $\triangle ABC$ with its longest side $BC$ as the base, and draw the height $AX$.",
              r"Join the midpoint $M$ of $AB$ to the midpoint $N$ of $AC$. $MN$ is parallel to $BC$, at half the height.",
              r"Cut off the top triangle $AMN$ and cut it along its height into two right-angled triangles.",
              r"Turn the left piece through $180^\circ$ about $M$, and the right piece through $180^\circ$ about $N$. The point $A$ falls on $B$ and on $C$, and the pieces fill the gaps.",
              r"We get a rectangle with base $BC$ and height $\frac{1}{2} AX$. Its area is $BC \times \frac{1}{2} AX = \frac{1}{2} \times BC \times AX$.",
          ],
          answer=r"Cut the triangle along the line joining the midpoints of two sides, cut the top piece along its height, and turn the two halves down. This gives a rectangle on the same base with half the height."),
        W(old="C38", label="Triangles, Q6", cov="FiO2.q6", figure_it_out=True,
          q=[r"$ABCD$, $BCEF$, and $BFGH$ are identical squares.",
             r"(i) If the area of the red region is $49$ sq. units, then what is the area of the blue region?",
             r"(ii) In another version of this figure, if the total area enclosed by the blue and red regions is $180$ sq. units, then what is the area of each square?"],
          steps=[
              r"Let each square have side $s$. The red region is $\triangle DCH$, with base $DC = s$ and height $CH = 2s$. Its area is $\frac{1}{2} \times s \times 2s = s^2$.",
              r"Let $DH$ meet $AB$ at $P$. The line $DH$ goes up $2s$ while going $s$ across, so it goes up $s$ while going $\frac{s}{2}$ across. So $AP = \frac{s}{2}$.",
              r"The blue region is $\triangle ADP$. Its area is $\frac{1}{2} \times \frac{s}{2} \times s = \frac{s^2}{4}$.",
              r"(i) $s^2 = 49$, so the blue region has area $\frac{49}{4} = 12.25$ sq. units.",
              r"(ii) $s^2 + \frac{s^2}{4} = \frac{5s^2}{4} = 180$, so $s^2 = 180 \times \frac{4}{5} = 144$.",
          ],
          answer=r"(i) $12.25$ sq. units. (ii) The area of each square is $144$ sq. units."),
        W(old="C39", label="Triangles, Q7", cov="FiO2.q7", figure_it_out=True,
          q=[r"If $M$ and $N$ are the midpoints of $XY$ and $XZ$, what fraction of the area of $\triangle XYZ$ is the area of $\triangle XMN$? [Hint: Join $NY$]"],
          steps=[
              r"Join $NY$. $N$ is the midpoint of $XZ$, so $NY$ divides $\triangle XYZ$ into two triangles of equal area. So $\triangle XNY$ is $\frac{1}{2}$ of $\triangle XYZ$.",
              r"$M$ is the midpoint of $XY$, so $NM$ divides $\triangle XNY$ into two triangles of equal area. So $\triangle XMN$ is $\frac{1}{2}$ of $\triangle XNY$.",
              r"$\frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$.",
          ],
          answer=r"The area of $\triangle XMN$ is $\frac{1}{4}$ of the area of $\triangle XYZ$."),
        W(old="C40", label="Triangles, Q8", cov="FiO2.q8", figure_it_out=True,
          q=[r"Gopal needs to carry water from the river to his water tank. He starts from his house. What is the shortest path he can take from his house to the river and then to the water tank? Roughly recreate the map in your notebook and trace the shortest path."],
          steps=[
              r"Draw the bank of the river that is near the house as a line, and treat it as a mirror.",
              r"Mark the reflection of the water tank on the other side of this line, at the same distance from it.",
              r"Join the house to the reflection with a straight line. Mark the point where this line crosses the river bank.",
              r"Every path from a point on the bank to the tank is as long as the path from that point to the reflection. A straight line is the shortest, so this point is the best one.",
          ],
          answer=r"Gopal should walk straight from his house to the point where the line joining the house to the reflection of the tank meets the river bank, and then walk straight to the tank."),
    ],
}
