# Class 8 Chapter 6, We Distribute, Yet Things Multiply: NCERT word-for-word
import part1
import part2
import part3

BOOK_PAGES = (1, 23)

PLAN = {
    "M1": ["M1.S1.T1"],
    "M2": ["M2.S2.T2", "M2.S3.T3", "M2.S4.T4", "M2.S5.T5", "M2.S6.T6", "M2.S7.T7", "M2.S8.T8", "M2.S9.T9"],
    "M3": ["M3.S10.T10", "M3.S11.T11", "M3.S12.T12", "M3.S13.T13", "M3.S14.T14", "M3.S15.T15", "M3.S16.T16"],
    "M4": ["M4.S17.T17", "M4.S18.T18", "M4.S20.T20", "M4.S21.T21", "M4.S22.T22"],
    "M5": ["M5.S23.T23", "N1"],
}

NEW_TOPICS = {
    "N1": {"name": "Questions: Coin Conjoin", "like": "M4.S21.T21", "kind": "questions"},
}

CONTENT = {}
for _part in (part1, part2, part3):
    CONTENT.update(_part.CONTENT)

FIGURES = {
    "distributive_dots": {
        "title": "Distributive property as rows and columns of dots", "page": 2,
        "alt": "A dot array with a rows, split into a block of b columns marked ab and a block of c columns marked ac.",
        "text": ["b columns", "c columns", "a rows", "ab", "ac", "a (b + c)"],
        "draw": "Two dot arrays side by side with the same height, each inside its own rounded rectangle. Left array: dots in rows and columns with a row of small dots across and down to show that more dots continue; 'ab' written in its middle; a bracket above it labelled 'b columns'. Right array: the same rows, fewer columns, 'ac' in its middle; a bracket above it labelled 'c columns'. One tall bracket on the far left labelled 'a rows'. Under both arrays write 'a (b + c)'.",
        "checks": ["Both blocks have the same number of rows", "ab is in the left block and ac in the right block"],
        "avoid": ["a fixed counted number of dots shown as the value of a, b or c"],
    },
    "identity1_dots": {
        "title": "Identity 1 as four blocks of dots", "page": 4,
        "alt": "A dot array split into four blocks: ab, an, mb and mn, with a and m rows and b and n columns.",
        "text": ["b columns", "n columns", "a rows", "m rows", "ab", "an", "mb", "mn", "(a + m) (b + n)"],
        "draw": "Four dot arrays arranged as two rows by two columns, each inside a rounded rectangle, with dotted continuation marks inside. Top left block (tall, wide) marked 'ab'; top right (tall, narrow) marked 'an'; bottom left (short, wide) marked 'mb'; bottom right (short, narrow) marked 'mn'. Brackets above: 'b columns' over the left blocks, 'n columns' over the right blocks. Brackets on the left: 'a rows' beside the top blocks, 'm rows' beside the bottom blocks. Under the figure write '(a + m) (b + n)'.",
        "checks": ["Each label sits in the block whose row and column brackets give that product"],
        "avoid": ["any fifth block"],
    },
    "column_dcba_11": {
        "title": "Adding ten times dcba and dcba", "page": 8,
        "alt": "A column addition of d c b a 0 and d c b a giving d, c plus d, b plus c, a plus b, a.",
        "text": ["d", "c", "b", "a", "0", "+", "(c + d)", "(b + c)", "(a + b)"],
        "draw": "A column addition in five aligned columns. First row: d, c, b, a, 0. Second row with a plus sign on the left: empty, d, c, b, a. A horizontal line. Result row: d, (c + d), (b + c), (a + b), a.",
        "checks": ["The second row is shifted one place to the right"], "avoid": ["numbers in place of the letters"],
    },
    "one_line_11": {
        "title": "3874 times 11 in one line, five steps", "page": 9,
        "alt": "Five steps that build 42614 digit by digit from 3874 times 11 by adding neighbouring digits and carrying.",
        "text": ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5", "3874 × 11", "4", "14", "614", "2614", "42614", "1", "+"],
        "draw": "Five small panels labelled Step 1 to Step 5, three on the top row and two below. Each shows '3874 × 11' with a horizontal line under it and the part of the answer found so far. Step 1: the digit 4 of 3874 is circled; answer '4'. Step 2: an arc with a plus sign joins 7 and 4, one small circled carry 1 above; answer '14'. Step 3: an arc with a plus sign joins 8 and 7, two circled 1s above; answer '614'. Step 4: an arc with a plus sign joins 3 and 8, three circled 1s above; answer '2614'. Step 5: the digit 3 is circled, three circled 1s above; answer '42614'.",
        "checks": ["The partial answers read 4, 14, 614, 2614, 42614"], "avoid": ["any other multiplication"],
    },
    "column_dcba_101": {
        "title": "Adding a hundred times dcba and dcba", "page": 9,
        "alt": "A column addition of d c b a 0 0 and d c b a giving d, c, b plus d, a plus c, b, a.",
        "text": ["d", "c", "b", "a", "0", "0", "+", "(b + d)", "(a + c)"],
        "draw": "A column addition in six aligned columns. First row: d, c, b, a, 0, 0. Second row with a plus sign on the left: empty, empty, d, c, b, a. A horizontal line. Result row: d, c, (b + d), (a + c), b, a.",
        "checks": ["The second row is shifted two places to the right"], "avoid": ["numbers in place of the letters"],
    },
    "column_101_family": {
        "title": "dcba times 101, 1001 and 10001", "page": 27,
        "alt": "Three column additions showing dcba multiplied by 101, 1001 and 10001.",
        "text": ["dcba × 101", "dcba × 1001", "dcba × 10001", "d", "c", "b", "a", "0", "+", "(b + d)", "(a + c)", "(a + d)"],
        "draw": "Three column additions one under another, each with a heading. 'dcba × 101': first row d c b a 0 0; second row, shifted two places, d c b a; result d c (b + d) (a + c) b a. 'dcba × 1001': first row d c b a 0 0 0; second row, shifted three places, d c b a; result d c b (a + d) c b a. 'dcba × 10001': first row d c b a 0 0 0 0; second row, shifted four places, d c b a; result d c b a d c b a. Digits stay aligned in columns.",
        "checks": ["The number of zeros is 2, 3 and 4", "Result rows have 6, 7 and 8 places"], "avoid": ["numbers in place of the letters"],
    },
    "split_65_two_ways": {
        "title": "A square of side 65 split in two other ways", "page": 10,
        "alt": "A square of side 65 split as 30 plus 35, and another split as 52 plus 13, each into two squares and two rectangles.",
        "text": ["30", "35", "900", "1050", "1225", "52", "13", "2704", "676", "169", "65² = 4225"],
        "draw": "Two squares of the same size side by side, drawn to scale. Left square: each side split into 30 then 35; the four parts are labelled 900 (30 by 30, top left), 1050 (top right), 1050 (bottom left), 1225 (35 by 35, bottom right). Right square: each side split into 52 then 13; parts labelled 2704 (52 by 52, top left), 676 (top right), 676 (bottom left), 169 (13 by 13, bottom right). Side lengths marked with arrows along the top and left. Under each square write '65² = 4225'.",
        "checks": ["900 + 1050 + 1050 + 1225 = 4225", "2704 + 676 + 676 + 169 = 4225"], "avoid": ["a split of 60 and 5"],
    },
    "difference_square_geometry": {
        "title": "Square of a difference using geometry", "page": 12,
        "alt": "A square of side a with a square of side a minus b in its top left corner and two strips of width b that overlap in a square of side b.",
        "text": ["a", "a − b", "b", "(a − b)²", "− ab", "+ b²"],
        "draw": "A large square of side a. In its top left corner a blue square of side a − b labelled '(a − b)²'. The remaining part is a vertical strip of width b on the right (full height) and a horizontal strip of height b at the bottom (full width), shaded light red; they overlap in a darker b by b square at the bottom right corner. Arrows mark side a, side a − b and width b. Pointers label the right strip '− ab', the bottom strip '− ab' and the corner square '+ b²'.",
        "checks": ["The two strips each have sides a and b", "The corner square belongs to both strips"], "avoid": ["numbers in place of the letters"],
    },
    "difference_of_squares_hint": {
        "title": "Hint for the difference of squares", "page": 14,
        "alt": "A rectangle of length a plus b and breadth a minus b made of a blue piece and a red strip, with an arrow showing the strip being moved below.",
        "text": ["a", "b", "What do we get when this piece is moved?"],
        "draw": "A blue rectangle of width a and height a − b with a red strip of width b and the same height joined to its right side. Below them, dashed outlines show an empty region of height b: one dashed rectangle of width a under the blue piece and one small dashed square of side b under the red strip. Arrows: 'a' across the top of the blue piece, 'b' across the top of the red strip, 'a' down the left side from the top of the blue piece to the bottom of the dashed region, 'b' down the left side of the dashed region. A curved arrow goes from the red strip to the dashed region below the blue piece, with the words 'What do we get when this piece is moved?'.",
        "checks": ["The blue piece plus the dashed region below it has height a"], "avoid": ["any area formula", "the moved piece already drawn in its new place"],
    },
    "difference_of_squares_moved": {
        "title": "The strip moved to make a square with a corner missing", "page": 14,
        "alt": "The rectangle of sides a plus b and a minus b rearranged into a square of side a with a square of side b missing from one corner.",
        "text": ["a", "b", "a − b", "a + b", "(a + b)(a − b)", "a² − b²"],
        "draw": "Left: a rectangle of length a + b and breadth a − b made of a blue piece (a by a − b) and a red strip (b by a − b) on its right; under it write '(a + b)(a − b)'. An arrow to the right. Right: a square outline of side a; the blue piece fills the top part (a by a − b); the red strip, turned, fills the bottom left (a − b by b); the bottom right b by b square is empty with a dashed outline; under it write 'a² − b²'.",
        "checks": ["The red piece has the same size in both pictures", "The empty square has side b"], "avoid": ["numbers in place of the letters"],
    },
    "circle_methods": {
        "title": "Four ways of counting the circles", "page": 16,
        "alt": "The circle pattern for Steps 1 to 4 grouped in four different ways, each with its expression.",
        "text": ["Method 1", "Method 2", "Method 3", "Method 4", "Step 1", "Step 2", "Step 3", "Step 4", "Step k",
                 "2² − 1", "3² − 1", "4² − 1", "5² − 1", "(k + 1)² − 1", "1 + 2 × 1", "2² + 2 × 2", "3² + 2 × 3", "4² + 2 × 4",
                 "k² + 2 × k", "1 × 2 + 1", "2 × 3 + 2", "3 × 4 + 3", "4 × 5 + 4", "k × (k + 1) + k", "1 × 3", "2 × 4", "3 × 5",
                 "4 × 6", "k × (k + 2)"],
        "draw": "Four horizontal bands titled Method 1 to Method 4. In each band show Steps 1 to 4 as black circles: Step k is a square block of k + 1 rows and k + 1 columns with the bottom right circle missing (3, 8, 15 and 24 circles), followed by dots and 'Step k'. Method 1: a red square around the whole k + 1 block, the missing circle drawn as a dashed green ring; expressions 2² − 1, 3² − 1, 4² − 1, 5² − 1, (k + 1)² − 1. Method 2: a red square around the top left k by k circles, a green line beside the k circles on the right and under the k circles at the bottom; expressions 1 + 2 × 1, 2² + 2 × 2, 3² + 2 × 3, 4² + 2 × 4, k² + 2 × k. Method 3: a red rectangle around the top k rows of k + 1 circles, a green line under the bottom k circles; expressions 1 × 2 + 1, 2 × 3 + 2, 3 × 4 + 3, 4 × 5 + 4, k × (k + 1) + k. Method 4: a red box around each of the k + 1 rows of the first k circles, and one upright red box around the k circles of the last column; expressions 1 × 3, 2 × 4, 3 × 5, 4 × 6, k × (k + 2).",
        "checks": ["Circle counts are 3, 8, 15, 24", "Every grouping covers each circle exactly once"], "avoid": ["a fifth method"],
    },
    "tiles_pattern": {
        "title": "Pattern of square tiles", "page": 17,
        "alt": "Three square rings made of square tiles, of side 3, 4 and 5 tiles, followed by dots.",
        "text": ["1", "2", "3"],
        "draw": "Three hollow squares made of equal pink square tiles, side by side, labelled 1, 2 and 3 above. Figure 1: 3 tiles on each side with an empty 1 by 1 middle (8 tiles). Figure 2: 4 tiles on each side with an empty 2 by 2 middle (12 tiles). Figure 3: 5 tiles on each side with an empty 3 by 3 middle (16 tiles). A row of dots after figure 3.",
        "checks": ["Tile counts are 8, 12 and 16"], "avoid": ["tile counts written in the picture", "any expression"],
    },
    "three_methods_sketch": {
        "title": "Anusha, Vaishnavi and Aditya's labelled sketches", "page": 18,
        "alt": "Three labelled sketches of the I-shaped figure used in Anusha's, Vaishnavi's and Aditya's methods.",
        "text": ["Anusha", "Vaishnavi", "Aditya", "A", "B", "C", "D", "E", "F", "G", "H", "P", "Q", "R", "S", "J", "K", "L", "M", "x", "y", "x + 2y", "(x − y)/2"],
        "draw": "Three line sketches of the same I shape: a horizontal rectangle at the top, an identical one at the bottom and an upright bar joining their middles; the outer sides of the open parts are dotted. Each rectangle is x long and y wide. Sketch 'Anusha': corners of the region between the two horizontal rectangles are A (top left), B (top right), C (bottom right), D (bottom left); the upright bar has corners E (top left), F (top right), G (bottom left), H (bottom right); arrow x above the top rectangle, arrow x down the left side from A to D, arrow y across the upright bar. Sketch 'Vaishnavi': the outer corners of the whole figure are P (top left), Q (top right), R (bottom left), S (bottom right); arrow x above, arrow 'x + 2y' down the left side from P to R. Sketch 'Aditya': in the left open part J is the top left corner, K the top right corner against the upright bar, L the bottom left and M the bottom right; arrow x above, arrow x down the left side from J to L, arrow y across the upright bar, and an arrow marked '(x − y)/2' across each open part.",
        "checks": ["The upright bar is x tall and y wide", "Both open parts have width (x − y)/2"], "avoid": ["any area written in the sketches"],
    },
    "slanted_region": {
        "title": "The region with slanting lines", "page": 18,
        "alt": "An I-shaped figure of three equal rectangles with slanting lines in the two regions beside the upright rectangle.",
        "text": ["x", "y", "Fig. 1"],
        "draw": "Three equal yellow rectangles forming a capital I: one horizontal at the top, one horizontal at the bottom and one upright in the middle joining them; each is x long and y wide. The two regions on either side of the upright rectangle, between the horizontal ones, are filled with parallel slanting lines and closed on the outside by dotted lines. A two-headed arrow above the top rectangle marked x, a short two-headed arrow at its left end marked y. Caption 'Fig. 1'.",
        "checks": ["All three rectangles are the same size", "The slanted region plus the upright bar is a square of side x"], "avoid": ["any area expression", "point letters"],
    },
    "coins_start": {
        "title": "Ten coins: the triangle and the triangle upside down", "page": 23,
        "alt": "Ten coins in a triangle on the left and ten coins in an upside down triangle on the right.",
        "text": [],
        "draw": "Left: ten identical round coins touching, in a triangle with rows of 1, 2, 3 and 4 coins from the top. Right: ten identical coins in an upside down triangle with rows of 4, 3, 2 and 1 coins from the top. All coins look the same.",
        "checks": ["Each triangle has exactly ten coins"], "avoid": ["highlighted or differently coloured coins", "arrows showing which coin moves", "a number of moves"],
    },
    "coins_15": {
        "title": "Fifteen coins turned upside down in five moves", "page": 23,
        "alt": "Fifteen coins in a triangle with five coins highlighted, and the upside down triangle with those five coins in their new places.",
        "text": ["15 coins", "5 moves"],
        "draw": "Left: fifteen coins in a triangle with rows of 1, 2, 3, 4 and 5 coins from the top, drawn on a close-packed grid; highlight exactly these five: the single top coin, the right end coin of the fourth row, the left end coin of the fifth row and the two right end coins of the fifth row. An arrow marked '5 moves'. Right: the same grid with rows of 5, 4, 3, 2 and 1 coins from the top; highlight the moved coins: in the row of 5 the two left coins and the right end coin, in the row of 4 the left end coin, and the single bottom coin. The other ten coins keep exactly the same places on the grid. Label '15 coins'.",
        "checks": ["Exactly five coins highlighted in each triangle", "Ten coins do not move"], "avoid": ["a sixth highlighted coin"],
    },
}

DROP = {}

NOTES = [
    r"Book misprint, p137: 'a(b + 1) = ab x a' is written as a(b + 1) = ab + a.",
    r"Book misprint, p147: '(a + (-b)^2' has a bracket missing; written (a + (-b))^2.",
    r"Book misprint, p148: '(a + b) x (a - b) = a^2 - ab + ba - a^2' is written ending in - b^2.",
    r"Book misprint, p150, simplification 6: '54a2bc' is written 54a^2bc (it is the card's wrong working).",
    r"NCERT answer page, calendar question: the diagonal difference is printed (a + 7)(a + 1) - (a + 8) = 7; written (a + 7)(a + 1) - a(a + 8) = 7.",
    r"NCERT's answer to 'Will the product always increase?' lowers both numbers (not one up, one down) and gives one example although three are asked. Kept as printed.",
    r"NCERT answers only part (ii) of the times-11 set, only (iii) and (v) of the times-101/99 set and only 45 x 55; kept, with its 'Try other parts'.",
    r"NCERT's table for 'Express 100 as the difference of two squares' is muddled (second column is a + 100 in the first rows, a - 100 in the last). Kept as printed.",
    r"NCERT's answer to Figure it Out Q3(ii) (page 155) lists only m^2 + (m + 1)^2; m^2 + (m - 1)^2 also fits, and the old video gives both.",
    r"NCERT's remainder answer (Figure it Out Q6, page 155) says the difference leaves 2; that is second minus first. First minus second leaves 5.",
    r"The book calls the same rectangle JKLM and JKML in Aditya's method; kept as printed.",
    r"Old video on 'Each term times each term' uses 27 growing by 3 (25 x 30 = 750) while its title and picture say 27 grows by 5 (25 x 32 = 800).",
    r"The old Coin Conjoin diagram highlights the three coins that move, so it now sits on the 'did you figure out how' answer; the questions have a new plain picture.",
]
