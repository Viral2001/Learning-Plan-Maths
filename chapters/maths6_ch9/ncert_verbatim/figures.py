# New picture slots (placeholders) for Class 6 Chapter 9.
FIGURES = {}


def fig(name, title, page, alt, draw, text=(), checks=(), avoid=()):
    FIGURES[name] = {"title": title, "page": page, "alt": alt, "draw": draw, "text": list(text),
                     "checks": list(checks), "avoid": list(avoid)}


PINWHEEL = ("A flat shape made of 18 equal equilateral triangles, light blue with black edges. 6 triangles meet at one "
            "centre point and form a regular hexagon. On each of the 6 sides of the hexagon sits a rhombus made of 2 "
            "more triangles: one triangle shares the hexagon side, the second shares the edge of the first that starts "
            "at the anticlockwise end of that side, so all 6 rhombi lean the same way round, like a pinwheel.")

fig("start_pictures", "Flower, butterfly, rangoli and pinwheel", 1,
    "Four pictures in two rows: a six-petal flower, an orange butterfly, a rangoli and a blue pinwheel made of triangles.",
    "Two rows of two pictures, each with its name below. Top left 'Flower': 6 equal orange-yellow petals evenly "
    "spaced at 60 degrees around a small yellow centre. Top right 'Butterfly': an orange butterfly with black veins, "
    "black wing edges and white dots, left and right halves exact mirror images. Bottom left 'Rangoli': a design with "
    "a blue-edged white circle in the centre, a ring of small green petals, 4 large equal red petals at 90 degrees to "
    "one another and 4 equal sets of small teal drops between them. Bottom right 'Pinwheel': " + PINWHEEL,
    text=["Flower", "Butterfly", "Rangoli", "Pinwheel"],
    checks=["Flower has 6 equal petals", "Rangoli looks the same after a quarter turn",
            "Pinwheel has one rhombus on each of the 6 hexagon sides and has no mirror line"],
    avoid=["lines of symmetry", "any extra picture"])

fig("butterfly", "A butterfly", 1,
    "An orange butterfly with black wing edges and white dots, seen from above.",
    "One large orange butterfly seen from above, with black veins, black wing edges, rows of small white dots and two "
    "thin antennae. The left half and the right half are exact mirror images.",
    text=["Butterfly"], checks=["Left and right wings match exactly"], avoid=["a line of symmetry", "arrows"])

fig("rangoli", "A rangoli with four red petals", 1,
    "A rangoli with a circle in the centre and four large red petals around it.",
    "A round rangoli design: a white circle with a blue edge in the centre, a ring of small green petals around it, 4 "
    "large equal red petals at 90 degrees to one another, and 4 equal sets of small teal drops placed between them "
    "(top, bottom, left, right). The whole design looks exactly the same after a quarter turn.",
    text=["Rangoli"], checks=["Exactly 4 large red petals", "Same after a quarter turn"],
    avoid=["turn arrows", "lines of symmetry", "angle labels"])

fig("pinwheel", "A pinwheel made of triangles", 1,
    "A blue pinwheel shape made of small triangles, with a hexagon in the middle.",
    PINWHEEL + " All triangles are the same light blue; draw all their edges.",
    checks=["Exactly 18 equal triangles", "One rhombus on each of the 6 hexagon sides", "No mirror line"],
    avoid=["highlighting any one rhombus", "angle labels", "arrows"])

fig("taj_gopuram", "Taj Mahal and Gopuram", 2,
    "Two buildings side by side: the Taj Mahal and a tall temple Gopuram, both seen from the front.",
    "Two realistic front views side by side. Left, labelled 'Taj Mahal': the white marble Taj Mahal with its large "
    "central dome, smaller domes and four minarets, seen exactly from the front with the long pool before it. Right, "
    "labelled 'Gopuram': a tall South Indian temple gateway tower seen exactly from the front, many tiers getting "
    "narrower towards the top, against a blue sky.",
    text=["Taj Mahal", "Gopuram"], checks=["Both seen straight from the front"],
    avoid=["lines of symmetry drawn on the buildings", "arrows"])

fig("square_folds", "Folding a square four ways", 4,
    "A square sheet, its four folds one at a time, and the opened sheet with four creases.",
    "Two rows. Row 1: a plain pale square sheet; then 'Fold 1', the sheet folded in half along its vertical middle "
    "line; then 'Fold 2', folded in half along its horizontal middle line. Row 2: 'Fold 3', folded along one diagonal "
    "into a right triangle; 'Fold 4', folded along the other diagonal into a right triangle; last, the opened square "
    "showing 4 creases: vertical, horizontal and both diagonals, all through the centre.",
    text=["Fold 1", "Fold 2", "Fold 3", "Fold 4"], checks=["The opened square has exactly 4 creases through its centre"],
    avoid=["any fifth crease"])

fig("rectangle_dotted", "A rectangle that is not a square", 5,
    "A rectangle, clearly longer than it is wide, with a dotted line across its middle.",
    "One rectangle with a thin black outline, about twice as wide as it is tall, with a dotted horizontal line across "
    "its middle from the left side to the right side.",
    checks=["Width is about twice the height"], avoid=["a diagonal", "ticks or crosses", "any label"])

fig("square_abcd", "A square with corners A, B, C and D", 6,
    "A square with corners labelled A, B, C, D and a vertical line through its middle.",
    "A square with a black outline. Label its corners outside the square: A at the top left, B at the top right, C at "
    "the bottom right, D at the bottom left. A thin vertical line joins the middle of the top side to the middle of "
    "the bottom side.",
    text=["A", "B", "C", "D"], checks=["A top left, B top right, C bottom right, D bottom left"],
    avoid=["arrows", "a diagonal line", "a horizontal line"])

fig("unfolded_hole", "The opened paper with its hole", 7,
    "An opened sheet of green paper with a six-sided hole in the middle and a dashed fold line through it.",
    "A green rectangular sheet with a vertical dashed fold line down its middle. In the middle is a white six-sided "
    "hole symmetric about the fold line: its top and bottom corners on the fold line are far apart (one high, one "
    "low), and from each of them a straight edge slopes outwards and inwards to a shorter vertical edge on the left "
    "and a matching one on the right. Seen from one side of the fold, the hole is a trapezium whose long side lies on "
    "the fold and whose short side is parallel to it.",
    checks=["The hole is the mirror image of itself in the fold line", "Six sides",
            "Tallest along the fold, shorter vertical edges at left and right"],
    avoid=["scissors", "any other cut"])

fig("punching_game", "Punching a folded sheet", 7,
    "A folded square sheet, the same sheet with one hole punched, and the opened sheet with two holes.",
    "Three drawings in a row. 1: a square sheet of pale paper folded in half along a vertical line, shown slightly "
    "open so both layers are seen. 2: the same folded sheet with one small round hole punched through it. 3: the sheet "
    "opened flat, a square with two small round holes side by side at the same height, at equal distances left and "
    "right of the middle.",
    checks=["The two holes in the opened sheet are mirror images in the middle line"],
    avoid=["more than one punched hole", "a punching hand"])

fig("one_cut_square", "Square holes with folds and one straight cut", 10,
    "Two rows of folding steps, each ending in one straight cut that makes a square hole in the centre.",
    "Two rows labelled (a) and (b). Row (a): a square sheet with both diagonals dashed; then the sheet folded along "
    "one diagonal and again along the other, giving a small right triangle whose right-angle corner is the centre of "
    "the sheet and whose longest side is one side of the sheet; one straight dashed cut line across the right-angle "
    "corner, parallel to the longest side, labelled 'cut'; then the opened sheet with a square hole whose sides are "
    "parallel to the sides of the sheet. Row (b): a square sheet with its horizontal and vertical middle lines dashed; "
    "folded horizontally and then vertically into a small square whose one corner is the centre of the sheet; one "
    "straight slanting cut line across that corner, cutting equal lengths from both folded edges, labelled 'cut'; then "
    "the opened sheet with a tilted square hole whose corners point up, down, left and right.",
    text=["(a)", "(b)", "fold", "cut"],
    checks=["Each row has exactly one straight cut", "Row (a) hole has sides parallel to the sheet",
            "Row (b) hole is a square standing on a corner"],
    avoid=["an L-shaped cut", "two cuts in one row"])

fig("windmill", "A paper windmill", 14,
    "A paper windmill with four equal green blades around a red point.",
    "A flat paper windmill with a small red dot at its centre and 4 identical blades at 90 degrees to one another. "
    "Each blade is a light green pointed flap running from the centre towards one corner of an imaginary square, with "
    "a dark green triangle beside it. All 4 blades lean the same way round, so the figure matches itself after a "
    "quarter turn but has no mirror line.",
    checks=["Same after a turn of 90 degrees", "No line of symmetry"],
    avoid=["turn arrows", "angle labels", "a stick or a hand"])

fig("square_turn90", "A square before and after a quarter turn", 15,
    "A square ABCD with a reference line, and the same square after a quarter turn clockwise.",
    "Two squares side by side. Left: a square with A at the top left, B top right, C bottom right, D bottom left, and "
    "a black dashed line from the centre horizontally to the right, going a little past the side, labelled 'Imaginary "
    "reference line'. Right, captioned 'Square after rotation': the square turned 90 degrees clockwise, so D is at the "
    "top left, A at the top right, B at the bottom right, C at the bottom left. A black dashed line from the centre to "
    "the right is labelled 'Initial position'; a red dashed line from the centre straight down, going past the side, "
    "is labelled 'Line after rotation'; a small curved arrow runs clockwise from the black line to the red line.",
    text=["A", "B", "C", "D", "Imaginary reference line", "Initial position", "Line after rotation",
          "Square after rotation"],
    checks=["After the turn: D top left, A top right, B bottom right, C bottom left", "The arrow is clockwise"],
    avoid=["an anticlockwise arrow"])

fig("square_reference", "A square with a reference line", 15,
    "A square ABCD with a dashed line from its centre to the right.",
    "A square with A at the top left, B at the top right, C at the bottom right, D at the bottom left, and a black "
    "dashed line from its centre horizontally to the right, going a little past the side.",
    text=["A", "B", "C", "D"], checks=["Only one reference line"],
    avoid=["turn arrows", "any angle value", "diagonals"])

fig("square_other_turns", "The square after half, three-quarter and full turns", 15,
    "Three squares showing turns of 180, 270 and 360 degrees with the new places of A, B, C and D.",
    "Three squares in a row, each with a black dashed line from the centre to the right (the starting position), a red "
    "dashed line showing where that line is after the turn, a curved clockwise arrow and the angle. First, '180°': C "
    "top left, D top right, A bottom right, B bottom left; red line points left. Second, '270°': B top left, C top "
    "right, D bottom right, A bottom left; red line points up. Third, '360°': A top left, B top right, C bottom right, "
    "D bottom left; the red line lies on the black line, pointing right.",
    text=["180°", "270°", "360°", "A", "B", "C", "D"],
    checks=["The 360 degree square has the same letters in the same places as the starting square",
            "All arrows are clockwise"],
    avoid=["C and D swapped"])

fig("four_arms", "A figure with four radial arms", 16,
    "A plus-shaped figure with four equal arms, dotted lines along the arms and a right angle marked between them.",
    "An outline plus-shaped figure with 4 equal narrow arms (up, down, left, right). A horizontal and a vertical dotted "
    "line run along the middle of the arms, through the centre and a little past the ends. A curved arrow from the "
    "right dotted line to the upper dotted line is labelled '90°'.",
    text=["90°"], checks=["4 equal arms", "90 degrees between neighbouring dotted lines"],
    avoid=["a list of angles of symmetry", "bent arms"])

fig("three_arms_unequal", "A figure with three radial arms", 17,
    "A figure with three equal narrow arms from a centre dot, with unequal gaps between them.",
    "An outline figure of 3 equal narrow arms meeting at a black centre dot, with a dashed line along the middle of "
    "each arm. Measured anticlockwise from the right, the arms point at 96 degrees (up, a little to the left), 186 "
    "degrees (left, a little down) and 341 degrees (right and down). So the three gaps are about 90, 155 and 115 "
    "degrees.",
    checks=["3 arms of the same length", "The three gaps are clearly unequal"],
    avoid=["angle values", "three equal gaps"])

fig("rough_abc", "Two three-arm figures with angles A, B and C", 18,
    "Two copies of a three-arm figure, with the angles between the arms labelled A, B and C in two different places.",
    "Two identical outline figures side by side, each with 3 equal narrow arms (one straight up, one down to the left, "
    "one down to the right), a dashed line along each arm and a small arc in each of the three gaps. Left figure: the "
    "upper right gap is 'A', the bottom gap is 'B', the upper left gap is 'C'. Right figure: the upper left gap is "
    "'B', the upper right gap is 'C', the bottom gap is 'A'.",
    text=["A", "B", "C"], checks=["Left: A upper right, B bottom, C upper left", "Right: B upper left, C upper right, A bottom"],
    avoid=["any angle value"])

fig("three_turns", "Three arms turned by 120, 240 and 360 degrees", 18,
    "Four copies of a three-arm figure with coloured dashed lines, showing the starting place and three turns.",
    "Four identical outline figures in a row, each with 3 equal arms 120 degrees apart (up, lower left, lower right) "
    "and a coloured dashed line along each arm. 1, captioned 'Initial position': up green, lower left blue, lower "
    "right red. 2, 'After 120° rotation': up red, lower left green, lower right blue, with an anticlockwise arrow of "
    "120 degrees. 3, 'After 240° (120° + 120°) rotation': up blue, lower left red, lower right green, with an "
    "anticlockwise arrow of 240 degrees. 4, 'After 360° (120° + 120° + 120°) rotation': same colours as the first, "
    "with a full anticlockwise arrow.",
    text=["Initial position", "After 120° rotation", "After 240° (120° + 120°) rotation",
          "After 360° (120° + 120° + 120°) rotation"],
    checks=["Each turn is anticlockwise and moves every colour on by one arm per 120 degrees",
            "The last figure matches the first"], avoid=["unequal gaps"])

fig("three_arms_equal", "A figure with three arms equally spaced", 18,
    "A figure with three equal narrow arms, equally spaced around a centre.",
    "One outline figure with 3 equal narrow arms meeting at a centre dot, pointing straight up, down to the left and "
    "down to the right, 120 degrees apart, with a dashed line along the middle of each arm.",
    checks=["Equal gaps between the 3 arms"], avoid=["turn arrows", "any angle value", "a count of turns"])

fig("fan_flower_wheel", "Fan, flower and wheel", 21,
    "A three-blade fan, a six-petal flower and a wheel with many equal spokes.",
    "Three drawings in a row, each with its name below. 'Fan': a ceiling fan seen from below with 3 identical blue "
    "blades 120 degrees apart. 'Flower': 6 identical yellow petals 60 degrees apart with small red overlaps near the "
    "centre. 'Wheel': a circle with 24 thin equally spaced spokes.",
    text=["Fan", "Flower", "Wheel"], checks=["Fan has 3 equal blades", "Flower has 6 equal petals", "Spokes are equally spaced"],
    avoid=["turn arrows", "angle values"])

fig("regular_polygons", "Regular polygons", 23,
    "Eight regular polygons in order, from a triangle to a decagon.",
    "Eight regular polygons in two rows of four, all of similar size with black outlines and a name below each: "
    "Triangle (3 equal sides), Quadrilateral (a square), Pentagon, Hexagon, Heptagon, Octagon, Nonagon, Decagon.",
    text=["Triangle", "Quadrilateral", "Pentagon", "Hexagon", "Heptagon", "Octagon", "Nonagon", "Decagon"],
    checks=["Side counts are 3, 4, 5, 6, 7, 8, 9, 10", "All sides and angles equal in each shape"],
    avoid=["lines of symmetry", "numbers of sides written on the picture"])

fig("ashoka_chakra", "Ashoka Chakra", 23,
    "The navy blue Ashoka Chakra, a wheel with equally spaced spokes.",
    "The Ashoka Chakra in navy blue on white: an outer ring, a small solid hub, 24 identical tapering spokes equally "
    "spaced at 15 degrees, and 24 small dots on the inner edge of the ring, one midway between each pair of spokes.",
    checks=["Exactly 24 spokes", "Exactly 24 small dots, evenly placed"],
    avoid=["a flag around it", "lines of symmetry", "numbers"])

fig("tiles_diagonals", "Tile figure with exactly two lines of symmetry", 24,
    "An eight by eight tile figure whose only lines of symmetry are its two diagonals.",
    "An 8 by 8 grid of square tiles. Each tile is cut along one diagonal into a blue and a yellow triangle. Four tile "
    "types: P = cut from bottom left to top right, blue upper left, yellow lower right. Q = same cut, yellow upper "
    "left, blue lower right. R = cut from top left to bottom right, blue upper right, yellow lower left. S = same cut, "
    "yellow upper right, blue lower left. Rows from top to bottom, tiles from left to right: "
    "Row 1: P Q P Q R S R S. Row 2: Q P Q R Q R S R. Row 3: P Q Q S P R R S. Row 4: Q S R P S Q P R. "
    "Row 5: S Q P R Q S R P. Row 6: R S S Q R P P Q. Row 7: S R S P S P Q P. Row 8: R S R S P Q P Q. "
    "Draw a red vertical and a red horizontal line through the middle of the grid, and both diagonals of the whole "
    "grid as dashed black lines.",
    checks=["Folding along either dashed diagonal matches the colours",
            "Folding along either red line does not match the colours",
            "The top left 4 by 4 quarter is rows 1-4, tiles 1-4 of the list"],
    avoid=["marking the red lines as lines of symmetry"])

fig("game_grid", "The grid game", 25,
    "A six by six grid with two lines drawn, and a small grid showing a move that is not allowed.",
    "A square grid of 6 rows and 6 columns. One horizontal line with a dot at each end joins the centres of the 3rd and "
    "4th squares of the top row. One vertical line with a dot at each end joins the centres of the 2nd squares of rows "
    "2 and 3. To the right, a small 2 by 2 grid with a horizontal line across the two top squares and a vertical line "
    "down the two right squares, so both use the top right square; above it a red cross and the words 'Not allowed'.",
    text=["Not allowed"], checks=["6 by 6 grid", "The two lines on the large grid do not share a square"],
    avoid=["the winning strategy", "a marked centre point"])
