# Descriptions of every new picture (placeholders) used in spec.py.
# Rectangle convention A: A bottom left, B top left, C top right, D bottom right.
# Rectangle convention B (the 60 degree figures): A top left, B top right, C bottom right, D bottom left.


def F(title, page, alt, text, draw, checks, avoid):
    return {"title": title, "page": page, "alt": alt, "text": text, "draw": draw, "checks": checks, "avoid": avoid}


RECT_A = "A rectangle, wider than tall, with A at the bottom left, B at the top left, C at the top right and D at the bottom right."
RECT_B = ("A rectangle about 1.7 times as tall as it is wide, with A at the top left, B at the top right, C at the bottom right "
          "and D at the bottom left. Draw the diagonals AC and BD crossing at O. Put one equal tick mark on each of OA, OB, OC and OD.")
SQUARE_B = "A square with A at the top left, B at the top right, C at the bottom right and D at the bottom left."
PARA = "A parallelogram with A at the bottom left, B at the bottom right, C at the top right and D at the top left."
GAME = ("A rhombus with G at the bottom left, A at the bottom right, M at the top right and E at the top left, with one equal "
        "tick mark on each side.")

FIGURES = {
    "five_figures": F(
        "Five figures, three of them quadrilaterals", 1,
        "Five closed figures numbered (i) to (v): three have four straight sides and two have curved sides.",
        ["(i)", "(ii)", "(iii)", "(iv)", "(v)"],
        "Five closed black outlines, three in the top row and two in the bottom row. (i) a convex four-sided figure with straight "
        "sides and a small arc inside each of its four corners. (ii) a slanted convex four-sided figure with straight sides and an "
        "arc inside each corner. (iii) an arrowhead-like four-sided figure with straight sides and one corner caving inwards, with "
        "an arc at each corner and a reflex arc at the caved-in corner. (iv) a figure with a straight left side, a straight bottom "
        "side, a straight right side and a curved top. (v) a figure with two straight sides meeting at the bottom and two curved "
        "arcs along the top that meet in a point. Write (i) to (v) under the figures.",
        ["(i), (ii), (iii) have only straight sides", "(iv) and (v) have at least one curved side", "No angle arcs on (iv) and (v)"],
        ["the word quadrilateral", "any measurement"]),
    "fig1_strips": F(
        "Two strips and a thread", 2,
        "A rectangle ABCD made by a thread around the ends of two thin wooden strips that cross at O.",
        ["A", "B", "C", "D", "O", "Fig. 1"],
        RECT_A + " The two diagonals AC and BD are drawn as thin brown wooden strips crossing at O. The four sides are a thin black "
        "thread passing through the ends of the strips. Caption: Fig. 1.",
        ["Strips join A to C and B to D", "O is where the strips cross"],
        ["any length of a strip", "any angle value", "tick marks"]),
    "fig2_rectangle": F(
        "Rectangle ABCD with its diagonals", 2,
        "Rectangle ABCD with diagonals AC and BD, and the note AC = 8 cm.",
        ["A", "B", "C", "D", "AC = 8 cm", "Fig. 2"],
        RECT_A + " Draw both diagonals AC and BD as plain lines. To the right of the rectangle write AC = 8 cm. Caption: Fig. 2.",
        ["Only AC is given a length"],
        ["a length written on BD", "angle values"]),
    "ded2_angles": F(
        "Which two triangles are congruent", 3,
        "Two copies of rectangle ABCD with diagonals meeting at O: one shades triangles AOB and COD, the other marks angles 1, 2 and 3.",
        ["A", "B", "C", "D", "O", "1", "2", "3"],
        "Two panels side by side, each showing the same figure: " + RECT_A + " Both diagonals are drawn, crossing at O. Left panel: "
        "shade triangle AOB pink and triangle COD green, colour the two vertically opposite angles at O (angle AOB and angle COD) "
        "blue, and put one equal tick on AB and on CD. Right panel: mark angle ABD as 1 (at B, between BA and BD), angle CBD as 3 "
        "(at B, between BC and BD) and angle CDB as 2 (at D, between DC and DB), with right-angle squares at B and at C.",
        ["Angle 1 and angle 3 together make the right angle at B", "Angle 2 is at D between DC and DB"],
        ["any degree value", "colour on the other two triangles"]),
    "rect_with_o": F(
        "Rectangle ABCD with its diagonals meeting at O", 4,
        "Rectangle ABCD with diagonals AC and BD meeting at O.",
        ["A", "B", "C", "D", "O"],
        RECT_A + " Draw both diagonals and label their crossing point O. No other marks.",
        ["No ticks, no angle arcs"],
        ["shading", "angle values", "tick marks"]),
    "diag60_given": F(
        "Equal diagonals with 60 degrees between them", 4,
        "A four-sided figure ABCD whose equal diagonals bisect each other at O, with 60 degrees between them at the top.",
        ["A", "B", "C", "D", "O", "60°"],
        RECT_B + " Mark angle AOB (at O, facing side AB) with an arc labelled 60°. Show no other angle.",
        ["AB equals OA in length", "Only one angle is labelled"],
        ["right-angle marks", "any other angle value"]),
    "diag60_centre": F(
        "The four angles between the diagonals", 4,
        "The same figure with the four angles at O: 60, 120, 60 and 120 degrees.",
        ["A", "B", "C", "D", "O", "60°", "120°", "60°", "120°"],
        RECT_B + " At O mark all four angles: angle AOB = 60° (top), angle BOC = 120° (right), angle COD = 60° (bottom), "
        "angle AOD = 120° (left).",
        ["Top and bottom angles are 60", "Left and right angles are 120"],
        ["angles at the corners", "right-angle marks"]),
    "diag60_a": F(
        "The equal base angles a", 4,
        "The same figure with the four angles at O and the two equal angles a at A and B in triangle AOB.",
        ["A", "B", "C", "D", "O", "60°", "120°", "60°", "120°", "a", "a"],
        RECT_B + " At O mark 60° (top and bottom) and 120° (left and right). Mark angle OAB and angle OBA with arcs, each labelled a.",
        ["Both angles labelled a are inside triangle AOB"],
        ["the number 60 at A or B", "right-angle marks", "angles at C or D"]),
    "diag60_all": F(
        "All the angles when the diagonals meet at 60 degrees", 5,
        "The same figure with every angle: 60 and 30 degrees at each corner and 60 and 120 degrees at O.",
        ["A", "B", "C", "D", "O", "60°", "30°", "120°"],
        RECT_B + " At O: 60° top and bottom, 120° left and right. At each corner split the angle with the diagonal: the part next to "
        "the short side (AB or DC) is 60° and the part next to the long side (AD or BC) is 30°. Label all eight corner angles.",
        ["At every corner the two labels are 60 and 30", "60 degree parts lie against AB and DC"],
        ["right-angle squares", "the word rectangle", "the number 90"]),
    "diag60_pairs": F(
        "Two pairs of congruent triangles", 5,
        "Two copies of figure ABCD: one shades triangles AOB and COD, the other shades triangles AOD and COB.",
        ["A", "B", "C", "D", "O", "60°", "60°", "120°", "120°"],
        "Two panels side by side, each showing this figure: " + RECT_B + " Left panel: shade triangle AOB pink and triangle COD green, "
        "and mark their angles at O as 60°. Right panel: shade triangle AOD pink and triangle COB green, and mark their angles at O "
        "as 120°.",
        ["Left panel shades top and bottom triangles", "Right panel shades left and right triangles"],
        ["corner angle values"]),
    "diag_x_given": F(
        "Equal diagonals with an angle x between them", 5,
        "A four-sided figure ABCD whose equal diagonals bisect each other at O, with angle x between them at the top.",
        ["A", "B", "C", "D", "O", "x"],
        RECT_B + " Mark angle AOB with an arc labelled x. Show no other angle.",
        ["Only angle AOB is labelled"],
        ["degree values", "right-angle marks"]),
    "diag_x_centre": F(
        "The four angles at O in terms of x", 6,
        "The same figure with the four angles at O: x, 180 minus x, x and 180 minus x.",
        ["A", "B", "C", "D", "O", "x", "180° - x", "x", "180° - x"],
        RECT_B + " At O: top angle x, right angle 180° - x, bottom angle x, left angle 180° - x.",
        ["Opposite angles at O have the same label"],
        ["corner angles", "right-angle marks"]),
    "diag_x_a": F(
        "The base angles a of triangle AOB", 6,
        "The same figure with the angles at O in terms of x and the two equal base angles a at A and B.",
        ["A", "B", "C", "D", "O", "x", "180° - x", "a", "a"],
        RECT_B + " At O: x at top and bottom, 180° - x at left and right. Mark angle OAB and angle OBA with arcs labelled a.",
        ["Both a labels are inside triangle AOB"],
        ["the value of a in terms of x", "angles at C or D"]),
    "diag_x_final": F(
        "All the angles in terms of x", 6,
        "The same figure with every angle written in terms of x.",
        ["A", "B", "C", "D", "O", "x", "180° - x", "90° - x/2", "x/2"],
        RECT_B + " At O: x at top and bottom, 180° - x at left and right. At each corner the part next to the short side (AB or DC) "
        "is 90° - x/2 and the part next to the long side (AD or BC) is x/2. Write x/2 as a stacked fraction.",
        ["At every corner the two labels are 90 - x/2 and x/2"],
        ["the number 90 alone at a corner", "right-angle squares"]),
    "ded4_angles": F(
        "A diagonal of a quadrilateral with four right angles", 8,
        "Quadrilateral ABCD with four right angles, joined along BD, with angles 1 and 3 at B and angle 2 at D.",
        ["A", "B", "C", "D", "1", "2", "3", "Common side"],
        RECT_A + " Draw the diagonal BD and write Common side along it. Mark a right angle at A and at C. At B mark angle ABD as 1 "
        "and angle CBD as 3. At D mark angle CDB as 2. Shade triangle BAD pink and triangle DCB green.",
        ["Angle 1 lies between BA and BD", "Angle 3 lies between BD and BC", "Angle 2 lies between DB and DC"],
        ["degree values at 1, 2 or 3", "the diagonal AC"]),
    "rect_diagonal_bd": F(
        "Quadrilateral ABCD with the diagonal BD", 9,
        "A quadrilateral ABCD with four right angles and the diagonal BD.",
        ["A", "B", "C", "D"],
        RECT_A + " Mark a right-angle square at all four corners and draw only the diagonal BD.",
        ["Four right-angle marks", "Only one diagonal"],
        ["shading", "the diagonal AC", "numbered angles"]),
    "rect_transversal": F(
        "AB as a transversal to AD and BC", 9,
        "Rectangle ABCD with right angles at all four corners; side AB crosses the sides AD and BC.",
        ["A", "B", "C", "D"],
        RECT_A + " Mark a right-angle square at all four corners. No diagonals.",
        ["A and B are the two left corners"],
        ["diagonals", "arrow marks on the sides"]),
    "four_rectangles": F(
        "Four quadrilaterals with all angles 90 degrees", 9,
        "Four figures with right angles: 5 cm by 2 cm, 3.6 cm by 6 cm, 5 cm by 1 cm and 4 cm by 4 cm.",
        ["(i)", "(ii)", "(iii)", "(iv)", "5 cm", "2 cm", "3.6 cm", "6 cm", "1 cm", "4 cm"],
        "Four shapes in a row, each with a right-angle square in every corner and a length on every side. (i) a slightly tilted "
        "rectangle with long sides 5 cm and short sides 2 cm. (ii) an upright rectangle with top and bottom 3.6 cm and left and right "
        "6 cm. (iii) a tilted thin rectangle with long sides 5 cm and short sides 1 cm. (iv) a square with all four sides 4 cm. Write "
        "(i) to (iv) below.",
        ["Opposite sides carry the same length", "Only (iv) has four equal sides"],
        ["the words square or rectangle"]),
    "venn_squares": F(
        "The set of all squares", 10,
        "A yellow circle labelled Square with a dashed line from a point inside it to a small square outside.",
        ["Square"],
        "A yellow circle with the word Square inside. From a dot inside the circle draw a dashed curve to a small black-outlined "
        "square drawn outside the circle at the upper right.",
        ["The small square is outside the circle"],
        ["any other set"]),
    "venn_square_rectangle": F(
        "Squares inside rectangles", 10,
        "A Venn diagram with the circle of squares completely inside the oval of rectangles.",
        ["Square", "Rectangle"],
        "A large red oval labelled Rectangle. Completely inside it, towards the left, a yellow circle labelled Square.",
        ["The Square circle does not touch or cross the edge of the Rectangle oval"],
        ["overlap that sticks out", "any other set"]),
    "square_strips": F(
        "Two strips making a square", 11,
        "A square ABCD made by a thread around the ends of two wooden strips crossing at O.",
        ["A", "B", "C", "D", "O"],
        "A square with A at the bottom left, B at the top left, C at the top right and D at the bottom right. The diagonals AC and BD "
        "are thin brown wooden strips crossing at O. The sides are a thin black thread.",
        ["The four sides are equal"],
        ["right-angle mark at O", "any angle or length"]),
    "square_sss": F(
        "Triangles BOA and BOC in a square", 11,
        "Square ABCD with diagonals meeting at O; triangles BOA and BOC are shaded and share the side BO.",
        ["A", "B", "C", "D", "O", "Common side"],
        SQUARE_B + " Draw both diagonals crossing at O. Shade triangle BOA red and triangle BOC green. Put one tick on AB and on BC, "
        "two ticks on OA and on OC, and write Common side along BO.",
        ["AB and BC have the same tick", "OA and OC have the same tick"],
        ["right-angle mark at O", "the number 90"]),
    "square_1234": F(
        "The angles 1, 2, 3 and 4 of a square", 12,
        "Square ABCD with diagonal AC and the four angles it makes at A and C numbered 1 to 4.",
        ["A", "B", "C", "D", "1", "2", "3", "4"],
        SQUARE_B + " Draw the diagonal AC. Put one equal tick on all four sides and right-angle squares at B and D. Mark angle DAC "
        "as 1, angle BAC as 2, angle DCA as 3 and angle BCA as 4.",
        ["1 and 2 are at A; 1 is next to AD", "3 and 4 are at C; 3 is next to CD"],
        ["degree values at the numbered angles", "the diagonal BD"]),
    "answer_quad_30": F(
        "Quadrilateral from two 8 cm diagonals at 30 degrees", 31,
        "Segment AB with midpoint O, a line l through O at 30 degrees with C and D 4 cm from O, and the quadrilateral ADBC.",
        ["A", "B", "C", "D", "O", "l", "30°", "4 cm", "8 cm"],
        "Draw a horizontal segment AB (8 cm) with its midpoint O. Through O draw a line l, with arrows at both ends, making 30° with "
        "OB; it rises to the right. Mark C on it above and to the right of O and D below and to the left, each 4 cm from O. Join AD, "
        "DB, BC and AC. Label AO 4 cm, OC 4 cm, AB 8 cm and the angle BOC 30°.",
        ["OA = OB = OC = OD", "Angle BOC is 30 degrees", "The order of vertices is A, D, B, C"],
        ["right-angle marks"]),
    "answer_sticks": F(
        "A right angle from two sticks and a thread", 32,
        "Two equal sticks AB and CD crossing at their midpoints O, with a dotted thread from A to C to B.",
        ["A", "B", "C", "D", "O"],
        "A horizontal stick AB with midpoint O. A second stick CD of the same length passes through O at about 60° to AB, with C at "
        "the upper left and D at the lower right, O being its midpoint. Draw a dotted thread from A to C and from C to B. Put one "
        "equal tick on OA, OB, OC and OD.",
        ["OA = OB = OC = OD", "Angle ACB is exactly 90 degrees"],
        ["thread from B to D or D to A"]),
    "quad_some": F(
        "Quadrilateral SOME with the diagonal SM", 14,
        "Quadrilateral SOME split by diagonal SM, with the six angles of the two triangles numbered 1 to 6.",
        ["S", "O", "M", "E", "1", "2", "3", "4", "5", "6"],
        "An irregular quadrilateral with S at the upper left, O at the top right, M at the lower right and E at the bottom left. Draw "
        "the diagonal SM. In triangle SEM mark the angle at S as 1, at E as 2 and at M as 3. In triangle SOM mark the angle at S as 4, "
        "at O as 5 and at M as 6.",
        ["1, 2, 3 are inside triangle SEM", "4, 5, 6 are inside triangle SOM"],
        ["degree values"]),
    "parallel_lines": F(
        "Two pairs of parallel lines", 14,
        "Two horizontal parallel lines crossed by two slanting parallel lines, making the quadrilateral ABCD.",
        ["A", "B", "C", "D"],
        "Draw two horizontal parallel lines and two parallel lines that slant (not at right angles to the horizontal ones). All four "
        "lines extend past their crossing points. Label the crossing points A (top left), B (top right), C (bottom right) and D "
        "(bottom left).",
        ["Opposite sides of ABCD are parallel", "No angle of ABCD is 90 degrees"],
        ["right-angle marks"]),
    "venn_parallelogram": F(
        "Squares, rectangles and parallelograms", 15,
        "A Venn diagram with squares inside rectangles inside parallelograms.",
        ["Parallelogram", "Rectangle", "Square"],
        "Three nested closed curves: a large green oval labelled Parallelogram, completely inside it a red-brown oval labelled "
        "Rectangle, and completely inside that a yellow circle labelled Square.",
        ["Each inner set lies wholly inside the outer one"],
        ["other sets"]),
    "parallelogram_steps": F(
        "Constructing the parallelogram in two steps", 15,
        "Two construction stages: two sides of 4 cm and 5 cm with 30 degrees between them, then two parallel lines meeting at C.",
        ["A", "B", "C", "D", "4 cm", "5 cm", "30°", "Step 1", "Step 2"],
        "Two panels. Step 1: a horizontal segment AB labelled 4 cm and a segment AD labelled 5 cm rising to the right at 30° from AB; "
        "the arm continues a little past D, which is marked with a short cross stroke. Step 2: the same, plus a line through D "
        "parallel to AB and a line through B parallel to AD, meeting at C.",
        ["Angle DAB is 30 degrees", "AD is longer than AB in the ratio 5 to 4", "DC is parallel to AB and BC to AD"],
        ["other angle values"]),
    "parallelogram_30": F(
        "Parallelogram ABCD with sides 4 cm and 5 cm and angle 30 degrees", 15,
        "Parallelogram ABCD with AB = 4 cm, AD = 5 cm and 30 degrees at A; the other angles and sides are not marked.",
        ["A", "B", "C", "D", "4 cm", "5 cm", "30°"],
        PARA + " AB is horizontal and labelled 4 cm; AD is labelled 5 cm; the angle at A is 30°.",
        ["Only AB, AD and angle A are labelled"],
        ["150°", "any label on BC or CD", "diagonals"]),
    "parallelogram_pear": F(
        "Parallelogram PEAR with one angle x", 16,
        "Parallelogram PEAR with the angle at P marked x.",
        ["P", "E", "A", "R", "x"],
        "A parallelogram with P at the bottom left, E at the bottom right, A at the top right and R at the top left. Mark the angle "
        "at P as x.",
        ["Only angle P is marked"],
        ["degree values", "expressions for the other angles"]),
    "parallelogram_abd": F(
        "Triangles ABD and CDB in a parallelogram", 17,
        "Parallelogram ABCD with diagonal BD, single arcs at A and C and double arcs on the alternate angles.",
        ["A", "B", "C", "D", "Common side"],
        PARA + " Draw the diagonal BD and write Common side along it. Shade triangle ABD green and triangle CDB red. Mark angle A and "
        "angle C with one arc each; mark angle ADB and angle CBD with a double arc each. Put one arrow on AB and DC and two arrows on "
        "AD and BC.",
        ["Single arcs at A and C", "Double arcs at ADB and CBD"],
        ["degree values", "the diagonal AC"]),
    "parallelogram_easy": F(
        "Parallelogram EASY and its diagonals", 18,
        "Parallelogram EASY with diagonals AY and ES meeting at O; triangles AOE and YOS are shaded with matching arcs.",
        ["E", "A", "S", "Y", "O"],
        "A parallelogram with E at the bottom left, A at the top left, S at the top right and Y at the bottom right. Draw the "
        "diagonals AY and ES meeting at O. Shade triangle AOE orange and triangle YOS green. Mark angle OAE and angle OYS with one arc "
        "each, and angle OEA and angle OSY with a double arc each. Put two arrows on AS and EY and one arrow and one tick on AE and YS.",
        ["AE is parallel to YS", "Single arcs at A and Y inside the shaded triangles", "Double arcs at E and S inside the shaded triangles"],
        ["any length", "any degree value"]),
    "rhombus_start": F(
        "Two equal sides that are not perpendicular", 18,
        "Two equal segments AB and AD with 50 degrees between them.",
        ["A", "B", "D", "50°"],
        "A horizontal segment AB. From A a ray rising to the right at 50°, with point D on it marked by a short arc so that AD equals "
        "AB. Label the angle 50°.",
        ["AD equals AB", "Angle is 50 degrees"],
        ["the point C", "completed sides"]),
    "rhombus_50": F(
        "Rhombus ABCD with an angle of 50 degrees", 19,
        "Rhombus ABCD with four equal sides and 50 degrees at A.",
        ["A", "B", "C", "D", "50°"],
        PARA + " All four sides are equal, each with one tick. Mark only the angle at A as 50°.",
        ["All sides equal", "Only angle A is labelled"],
        ["65°", "130°", "diagonals"]),
    "rhombus_game_abcd": F(
        "Rhombus GAME with one diagonal", 19,
        "Rhombus GAME with diagonal AE and the four angles it makes marked a, b, c and d.",
        ["G", "A", "M", "E", "a", "b", "c", "d"],
        GAME + " Draw the diagonal AE. Mark angle GEA as a and angle MEA as b (at E); mark angle MAE as c and angle GAE as d (at A).",
        ["a and b are at E", "c and d are at A", "a is on the G side and b on the M side"],
        ["degree values", "the diagonal GM"]),
    "rhombus_four_a": F(
        "The four equal angles made by a diagonal", 19,
        "Rhombus ABCD with diagonal BD, 50 degrees at A and C, and four angles each marked a.",
        ["A", "B", "C", "D", "50°", "a"],
        PARA + " All sides equal with one tick each. Mark 50° at A and at C. Draw the diagonal BD and mark both parts of angle B and "
        "both parts of angle D with a.",
        ["Exactly four angles are marked a"],
        ["65°", "130°"]),
    "venn_rhombus": F(
        "Where rectangles, rhombuses and squares lie", 20,
        "A Venn diagram: rectangles and rhombuses overlap inside parallelograms, and the overlap is the squares.",
        ["Parallelogram", "Rectangle", "Rhombus", "Square"],
        "A large green oval labelled Parallelogram. Completely inside it, two overlapping ovals: a red one labelled Rectangle on the "
        "left and a blue one labelled Rhombus on the right. An arrow points from the word Square to the region where they overlap.",
        ["Both inner ovals lie wholly inside Parallelogram", "Square points to the overlap only"],
        ["kites", "trapeziums"]),
    "rhombus_game_diagonals": F(
        "The diagonals of rhombus GAME", 21,
        "Rhombus GAME with both diagonals meeting at O.",
        ["G", "A", "M", "E", "O"],
        GAME + " Draw both diagonals GM and AE meeting at O. Put a double tick on GO and on OM.",
        ["O is the midpoint of both diagonals"],
        ["right-angle mark at O", "lengths", "the number 90"]),
    "answer_parallelogram_140": F(
        "Parallelogram from diagonals of 7 cm and 5 cm at 140 degrees", 33,
        "Segment AB of 7 cm with midpoint O, a line l through O at 140 degrees with C and D 2.5 cm from O, and the parallelogram ADBC.",
        ["A", "B", "C", "D", "O", "l", "7 cm", "2.5 cm", "140°"],
        "Draw a horizontal segment AB labelled 7 cm with midpoint O. Through O draw a line l with arrows, so that the angle between OB "
        "and the upper part of the line is 140° (the upper part leans to the left). Mark C on the upper part and D on the lower part, "
        "each 2.5 cm from O. Join AC, AD, BD and BC. Label OC and OD 2.5 cm and the angle BOC 140°.",
        ["OA = OB = 3.5 cm to scale", "OC = OD = 2.5 cm", "Angle BOC is 140 degrees"],
        ["right-angle marks"]),
    "answer_rhombus": F(
        "Rhombus from diagonals of 5 cm and 4 cm", 34,
        "Segment AB of 5 cm with a perpendicular through its midpoint O, C and D 2 cm from O, and the rhombus ADBC.",
        ["A", "B", "C", "D", "O", "5 cm", "2 cm"],
        "Draw a horizontal segment AB labelled 5 cm with midpoint O. Through O draw a perpendicular line with arrows. Mark C above and "
        "D below, each 2 cm from O. Join AC, CB, BD and DA. Mark a right angle at O and label OC and OD 2 cm.",
        ["OA = OB = 2.5 cm to scale", "OC = OD = 2 cm", "Right angle at O"],
        ["other angle values"]),
    "geoboard_equal": F(
        "Two equal rubber bands on a geoboard", 22,
        "A geoboard with two equal rubber bands crossing at right angles at their middles.",
        [],
        "A square yellow geoboard with a regular grid of pegs, 9 by 9. Two rubber bands cross at right angles at the centre peg: one "
        "horizontal and one vertical, each reaching 2 peg spaces on either side of the centre. Do not draw the bands joining the ends.",
        ["Both bands are 4 peg spaces long", "They cross at the middle of each"],
        ["the joined sides", "the name of any shape"]),
    "geoboard_extended": F(
        "One rubber band made longer", 22,
        "A geoboard with two perpendicular rubber bands crossing at their middles, the vertical one longer than the horizontal one.",
        [],
        "The same geoboard. The horizontal band reaches 2 peg spaces on either side of the centre; the vertical band reaches 4 peg "
        "spaces above and below the centre. Do not draw the bands joining the ends.",
        ["Vertical band is 8 peg spaces, horizontal 4", "They cross at the middle of each"],
        ["the joined sides", "the name of any shape"]),
    "two_equilateral": F(
        "Two equilateral triangles of side 8 cm", 23,
        "Two separate equilateral triangles, every side 8 cm.",
        ["8 cm"],
        "Two identical equilateral triangles side by side, not touching, each with 8 cm written beside all three sides.",
        ["Six labels, all 8 cm"],
        ["a joined figure"]),
    "equilateral_joined": F(
        "Two equilateral triangles joined", 23,
        "A quadrilateral made of two equilateral triangles joined along a vertical side, all lengths 8 cm.",
        ["8 cm"],
        "Two equilateral triangles sharing a vertical side, one pointing left and one pointing right. Write 8 cm beside the four outer "
        "sides and along the shared side.",
        ["Five labels, all 8 cm"],
        ["the name of the shape", "angle values"]),
    "two_isosceles": F(
        "Two isosceles triangles with sides 8 cm, 8 cm and 6 cm", 23,
        "Two separate identical isosceles triangles with sides 8 cm, 8 cm and base 6 cm.",
        ["8 cm", "6 cm"],
        "Two identical isosceles triangles side by side, not touching, each with a 6 cm base and two 8 cm sides, all labelled.",
        ["Each triangle: two sides 8 cm and base 6 cm"],
        ["a joined figure"]),
    "isosceles_two_joins": F(
        "Two ways of joining the isosceles triangles", 23,
        "Two quadrilaterals made from two 8 cm, 8 cm, 6 cm triangles: one joined along the 6 cm side, one along an 8 cm side.",
        ["8 cm", "6 cm", "Joining them in this way you get"],
        "Two figures side by side, each headed Joining them in this way you get. Left: the two triangles joined along their 6 cm side "
        "(vertical), one pointing left and one right; all four outer sides 8 cm, the shared side 6 cm. Right: the two triangles joined "
        "along an 8 cm side with one turned half round; top and bottom 6 cm, the two slanting outer sides 8 cm, the shared side 8 cm.",
        ["Left: outer sides 8, 8, 8, 8", "Right: outer sides 6, 8, 6, 8 in order"],
        ["the names of the shapes"]),
    "isosceles_three_joins": F(
        "Three ways of joining the isosceles triangles", 23,
        "Three quadrilaterals made from two 8 cm, 8 cm, 6 cm triangles, joined along the 6 cm side or along an 8 cm side in two ways.",
        ["8 cm", "6 cm"],
        "Three figures in a row, each with the shared side dashed and every side labelled. (a) joined along the 6 cm side: outer sides "
        "8, 8, 8, 8. (b) joined along an 8 cm side with one triangle turned half round: outer sides 8, 6, 8, 6 in order. (c) joined "
        "along an 8 cm side with one triangle flipped over: outer sides 8, 8, 6, 6 in order, equal sides next to each other.",
        ["(a) shared side 6", "(b) and (c) shared side 8"],
        ["the names of the shapes"]),
    "two_scalene": F(
        "Two triangles with sides 6 cm, 9 cm and 12 cm", 24,
        "Two separate identical triangles with sides 6 cm, 9 cm and 12 cm.",
        ["6 cm", "9 cm", "12 cm"],
        "Two identical triangles side by side, not touching, with the 12 cm side as a horizontal base, the 6 cm side on the left and "
        "the 9 cm side on the right, all labelled.",
        ["The angle opposite the 12 cm side is a little more than 90 degrees"],
        ["a joined figure"]),
    "scalene_six_joins": F(
        "Six ways of joining the two scalene triangles", 24,
        "Six quadrilaterals made from two 6 cm, 9 cm, 12 cm triangles, joined along each side, turned or flipped.",
        ["6 cm", "9 cm", "12 cm", "turned half round", "flipped over"],
        "Six figures in two rows of three, each made of two congruent triangles with sides 6, 9 and 12 cm and the shared side dashed. "
        "Top row, headed turned half round: joined along 6 cm, 9 cm and 12 cm. Bottom row, headed flipped over: joined along 6 cm, "
        "9 cm and 12 cm. Label all sides.",
        ["Top row: opposite sides equal", "Bottom row: adjacent sides equal in pairs", "The first two figures of the bottom row cave in at one corner"],
        ["the names of the shapes"]),
    "kite_from_triangles": F(
        "A kite made from the two triangles", 24,
        "Two 6 cm, 9 cm, 12 cm triangles joined along the 12 cm side to make a kite.",
        ["6 cm", "9 cm", "12 cm"],
        "A kite with a vertical shared side labelled 12 cm joining the top and bottom vertices. The two upper outer sides are 6 cm and "
        "the two lower outer sides are 9 cm, drawn to scale.",
        ["Adjacent sides equal in pairs: 6, 6 and 9, 9"],
        ["a second diagonal"]),
    "trapezium_pqrs": F(
        "Trapezium PQRS with its base angles marked", 25,
        "Trapezium PQRS with PQ parallel to SR and the two base angles at S and R marked.",
        ["P", "Q", "R", "S"],
        "A trapezium with P at the top left, Q at the top right, R at the bottom right and S at the bottom left. PQ is the shorter top "
        "side, parallel to SR. The two slanting sides are of different lengths. Mark the angles at S and at R with arcs, without values.",
        ["PQ parallel to SR", "Only the angles at S and R are marked"],
        ["degree values", "arrow marks that suggest the slanting sides are parallel"]),
    "isosceles_trapezium_steps": F(
        "Constructing an isosceles trapezium", 25,
        "Two stages: points X and W marked on a line parallel to UV so that UX = VW, then the sides joined.",
        ["U", "V", "W", "X", "Mark X and W such that UX = VW"],
        "Two panels. Left: a segment UV with an arrow, and above it a parallel line with an arrow; two compass arcs of the same radius "
        "(from U and from V) cut the upper line at X (near U) and W (near V). Under the panel write Mark X and W such that UX = VW. "
        "Right: the same with UX and VW joined.",
        ["UX equals VW", "The sides lean towards each other"],
        ["angle values"]),
    "isosceles_trapezium_uvwx": F(
        "Isosceles trapezium UVWX", 25,
        "Isosceles trapezium UVWX with UV parallel to XW and UX equal to VW.",
        ["U", "V", "W", "X"],
        "A trapezium with U at the bottom left, V at the bottom right, W at the top right and X at the top left. Arrows on UV and XW; "
        "one equal tick on UX and on VW.",
        ["UX = VW", "UV is longer than XW"],
        ["angle values", "perpendiculars"]),
    "isosceles_trapezium_perpendiculars": F(
        "Perpendiculars XY and WZ", 25,
        "Isosceles trapezium UVWX with XY and WZ drawn perpendicular to UV, and angles a and b at X and W.",
        ["U", "V", "W", "X", "Y", "Z", "a", "b"],
        "A trapezium with U at the bottom left, V at the bottom right, W at the top right and X at the top left, arrows on XW and UV, "
        "one equal tick on UX and VW. Draw dashed segments XY and WZ perpendicular to UV, with Y and Z on UV and right-angle squares "
        "at Y and Z. Mark angle WXY as a and angle XWZ as b.",
        ["Y is below X and Z is below W", "a and b are between the top side and the dashed lines"],
        ["degree values at a or b"]),
    "answer_kite": F(
        "Kite PRQS with diagonals of 6 cm and 8 cm", 34,
        "Kite PRQS with horizontal diagonal PQ of 6 cm and vertical diagonal RS of 8 cm, which cuts PQ at right angles at T.",
        ["P", "Q", "R", "S", "T", "6 cm", "8 cm"],
        "A horizontal segment PQ (6 cm) with midpoint T. A vertical segment through T from S above to R below, 8 cm in all, with ST "
        "about 2.5 cm and TR about 5.5 cm. Join PS, SQ, QR and RP. Mark a right angle at T and label PQ 6 cm and RS 8 cm.",
        ["T is the midpoint of PQ", "T is not the midpoint of RS", "RS = 8 and PQ = 6 to scale"],
        ["other lengths"]),
    "answer_trapeziums": F(
        "The two trapeziums with their vertices named", 35,
        "Trapezium PQRS with angles of 135 and 105 degrees, and isosceles trapezium ABCD with an angle of 100 degrees.",
        ["(i)", "(ii)", "P", "Q", "R", "S", "A", "B", "C", "D", "135°", "105°", "100°"],
        "(i) a trapezium with P at the bottom left, Q at the bottom right, R at the top right and S at the top left; PQ parallel to SR "
        "(arrows), SR longer; angle P = 135°, angle Q = 105°. (ii) a tilted isosceles trapezium with D at the upper left, C at the top, "
        "B at the right and A at the bottom; AB parallel to DC (arrows), one equal tick on AD and BC, angle D = 100°.",
        ["Angle P 135 and angle Q 105 on the same parallel side", "AD = BC"],
        ["the unknown angle values"]),
    "answer_square_in_square": F(
        "Square UXWV inside square CASE", 37,
        "Square CASE with the midpoints of its sides joined, and the angles at U, V, X and W numbered 1 to 8.",
        ["C", "A", "S", "E", "U", "V", "W", "X", "1", "2", "3", "4", "5", "6", "7", "8"],
        "A square with C at the top left, A at the top right, S at the bottom right and E at the bottom left. U, X, W, V are the "
        "midpoints of CA, AS, SE and EC; join U to X, X to W, W to V and V to U. Number the angles: 1 = angle CVU, 2 = angle CUV, "
        "3 = angle EVW, 4 = angle EWV, 5 = angle UVW, 6 = angle VUX, 7 = angle UXW, 8 = angle XWV.",
        ["5, 6, 7, 8 are inside the inner figure", "1 and 3 are at V, outside the inner figure"],
        ["degree values"]),
    "answer_opposite_sides": F(
        "A quadrilateral with equal opposite sides and a diagonal", 38,
        "Quadrilateral ABCD with AB equal to CD and BC equal to AD, diagonal AC, and angles 1 to 4.",
        ["A", "B", "C", "D", "1", "2", "3", "4"],
        "A parallelogram-shaped figure with A at the top left, D at the top right, C at the bottom right and B at the bottom left. Draw "
        "the diagonal AC. One tick on AB and CD, two ticks on AD and BC. Mark angle BAC as 1, angle CAD as 2, angle ACB as 3 and "
        "angle ACD as 4.",
        ["1 and 2 are at A", "3 and 4 are at C"],
        ["arrow marks showing parallel sides", "degree values"]),
    "summary_venn": F(
        "The family of quadrilaterals", 29,
        "A Venn diagram of trapeziums, parallelograms, rectangles, kites, rhombuses and squares.",
        ["Trapezium", "Parallelogram", "Rectangle", "Kite", "Rhombus", "Square"],
        "A large purple oval labelled Trapezium. Completely inside it a green oval labelled Parallelogram. Completely inside that a "
        "red-brown oval labelled Rectangle. A yellow oval labelled Kite overlaps the left part of the Parallelogram oval and part of "
        "the Rectangle oval. Outline the whole region common to Kite and Parallelogram in a thick line and label it Rhombus; hatch the "
        "region common to Rhombus and Rectangle and label it Square.",
        ["Rhombus is exactly Kite and Parallelogram together", "Square is exactly Rhombus and Rectangle together", "Part of Kite is outside Parallelogram"],
        ["any other set"]),
    "fold_steps": F(
        "Folding the sheet", 30,
        "Three stages: a sheet folded in half, then into a quarter, then a triangular crease at the corner from the middle of the sheet.",
        ["1", "2", "3"],
        "Three drawings of pink paper numbered 1, 2, 3. 1: a rectangular sheet with its lower half being folded up onto the upper half, "
        "shown with a curved arrow. 2: the half sheet being folded sideways into a quarter. 3: the quarter sheet with the corner that "
        "was at the middle of the whole sheet folded over to make a small triangular crease.",
        ["The crease is at the corner that is the middle of the whole sheet"],
        ["the opened sheet"]),
    "creases_open": F(
        "The opened sheet with its creases", 30,
        "An opened pink sheet showing two fold lines and four slanting creases around the middle.",
        [],
        "A pink landscape rectangle with a horizontal and a vertical fold line crossing at its centre. Four straight creases join a "
        "point on one fold line to a point on the other, one in each quarter, with points farther from the centre on the horizontal "
        "fold than on the vertical fold.",
        ["The figure is symmetric about both fold lines"],
        ["the name of the shape", "tick marks", "equal diagonals"]),
    "creases_many": F(
        "The sheet with many creases", 30,
        "An opened pink sheet with several creases in each quarter, one inside another around the middle.",
        [],
        "A pink landscape rectangle with a horizontal and a vertical fold line crossing at its centre. In every quarter draw five "
        "parallel creases joining the two fold lines at increasing distances from the centre, so that they form five similar "
        "four-sided shapes one inside another.",
        ["All creases in a quarter are parallel", "Symmetric about both fold lines"],
        ["labels", "the name of the shape"]),
}
