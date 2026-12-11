# New pictures (placeholders). Symbol shapes used across them are fixed here so that every picture matches.

EGYPT = ("Egyptian number symbols, drawn the same way every time: 1 = a short vertical stroke; 10 = a heel bone (an upside-down U arch); "
         "100 = a coil of rope (a spiral curl with a short tail hanging down); 1000 = a lotus (an upright stalk bent to the right at the top, "
         "ending in a bud, standing on a small crossed base); 10000 = a bent finger (a long curved finger shape); 100000 = a tadpole "
         "(a rounded head with an eye and a curved tail); 1000000 = a kneeling man with both arms raised; 10000000 = a sun with short rays.")

MESO = ("Mesopotamian symbols: 1 = an upright wedge (a small downward-pointing triangular head with a thin vertical tail); "
        "10 = a corner wedge shaped like the sign < with a filled head at its point.")

B5 = ("Shapes for the landmark numbers of base 5, all black outlines of the same size: 1 = triangle; 5 = square; 25 = hexagon standing on a point; "
      "125 = circle; 625 = a flat wavy line; 3125 = an upward arrow.")

BASE5_TEXT = ["5⁰ = 1", "5¹ = 5", "5² = 25", "5³ = 125", "5⁴ = 625", "5⁵ = 3125"]
BASE5_DRAW = ("One row of six columns. Above each symbol print its value: 5⁰ = 1, 5¹ = 5, 5² = 25, 5³ = 125, 5⁴ = 625, 5⁵ = 3125. "
              "Under them draw, in order: triangle, square, hexagon, circle, wavy line, upward arrow. " + B5)

MESO_KEY_TEXT = ["1", "60", "60² = 3600", "60³ = 216000 ...", "1", "2", "3"]
MESO_KEY_DRAW = ("One row of four columns with the values 1, 60, 60² = 3600 and 60³ = 216000 ... printed above. Under them: an upright wedge; "
                 "a square diamond outline with the digit 1 inside; a diamond with 2 inside; a diamond with 3 inside; then three dots. " + MESO)
MESO_KEY_Q_TEXT = ["1", "10", "60", "3600", "1", "2"]
MESO_KEY_Q_DRAW = ("A key of four symbols in one row, each with its value printed below: an upright wedge = 1; a corner wedge = 10; a diamond outline "
                   "with the digit 1 inside = 60; a diamond outline with the digit 2 inside = 3600. Nothing else. " + MESO)

D640 = ("One row: one corner wedge; then a diamond outline with the digit 1 inside; then four corner wedges set as two over two.")
D7530 = ("One row, left to right: two upright wedges; a diamond outline with the digit 2 inside; five upright wedges (three on top, two below); "
         "a diamond outline with the digit 1 inside; three corner wedges in a row.")

FIGURES = {
    "meso_nine": {
        "title": "Strange symbols: numbers from Mesopotamia", "page": 1,
        "alt": "A strip of nine boxes holding groups of one to nine wedge-shaped marks.",
        "text": [],
        "draw": "A long strip divided into nine equal boxes. Box n holds exactly n upright wedges: 1; 2 side by side; 3 side by side; "
                "then in rows of at most three: 4 = 3 + 1, 5 = 3 + 2, 6 = 3 + 3, 7 = 3 + 3 + 1, 8 = 3 + 3 + 2, 9 = 3 + 3 + 3. No digits are printed. " + MESO,
        "checks": ["Nine boxes", "Box n holds exactly n wedges"], "avoid": ["any digit", "any other mark"],
    },
    "digit_evolution": {
        "title": "Evolution of the digits used in the Indian number system", "page": 3,
        "alt": "A chart showing how the shapes of the digits changed from Brahmi to the forms used in the 16th century.",
        "text": ["Brahmi", "Hindu (Gwalior)", "Sanskrit-Devanagari", "West Arabic (Gubar)", "East Arabic", "11th century (Apices)",
                 "15th century", "16th century (Dürer)"],
        "draw": "A downward flow chart of boxed rows of digit shapes, each box with its name below. Top: Brahmi (digits 1 to 9 in Brahmi script). "
                "Arrow down to Hindu (Gwalior) (1 to 9 and a dot for zero). From it three arrows: straight down to Sanskrit-Devanagari "
                "(१ २ ३ ४ ५ ६ ७ ८ ९ ०), left to West Arabic (Gubar) (1 to 9), right to East Arabic (١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ٠). Below them "
                "11th century (Apices) (1 to 9), then side by side 15th century (1 to 9 and 0, old European forms) and 16th century (Dürer) (1 2 3 4 5 6 7 8 9 0). "
                "Use historically correct glyph forms.",
        "checks": ["Eight labelled boxes in this order", "Zero is a dot in the Gwalior and East Arabic rows"], "avoid": ["any extra script"],
    },
    "stick_table": {
        "title": "Representing numbers using sticks", "page": 5,
        "alt": "A two-column table giving the numbers 1 to 5 and that many sticks for each.",
        "text": ["Number", "Its representation (using sticks)", "1", "2", "3", "4", "5", "."],
        "draw": "A table with two columns headed 'Number' and 'Its representation (using sticks)'. Rows: 1 with one upright stick, 2 with two, "
                "3 with three, 4 with four, 5 with five, followed by three vertical dots in both columns.",
        "checks": ["Row n has exactly n sticks"], "avoid": ["any row beyond 5"],
    },
    "roman_table1": {
        "title": "Table 1: numbers 1 to 20 written with symbols", "page": 6,
        "alt": "A table giving the numbers 1 to 20 and the Roman symbols for them.",
        "text": ["Table 1", "Number", "Representation using symbols", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15",
                 "16", "17", "18", "19", "20", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV",
                 "XVI", "XVII", "XVIII", "XIX", "XX"],
        "draw": "A table titled 'Table 1' with four rows. Row 1: 'Number', 1 2 3 4 5 6 7 8 9 10. Row 2: 'Representation using symbols', "
                "I II III IV V VI VII VIII IX X. Row 3: 'Number', 11 12 13 14 15 16 17 18 19 20. Row 4: 'Representation using symbols', "
                "XI XII XIII XIV XV XVI XVII XVIII XIX XX.",
        "checks": ["Each symbol sits under its own number"], "avoid": ["any number above 20"],
    },
    "roman_table1_q": {
        "title": "Table 1 for the question on bigger numbers", "page": 6,
        "alt": "A table giving the numbers 1 to 20 and the Roman symbols for them.",
        "text": ["Table 1", "Number", "Representation using symbols", "1", "10", "11", "20", "I", "X", "XI", "XX"],
        "draw": "A table titled 'Table 1' with four rows. Row 1: 'Number', 1 2 3 4 5 6 7 8 9 10. Row 2: 'Representation using symbols', "
                "I II III IV V VI VII VIII IX X. Row 3: 'Number', 11 12 13 14 15 16 17 18 19 20. Row 4: 'Representation using symbols', "
                "XI XII XIII XIV XV XVI XVII XVIII XIX XX.",
        "checks": ["Table stops at 20"], "avoid": ["XXI or any number above 20"],
    },
    "body_parts": {
        "title": "Counting on body parts in Papua New Guinea", "page": 8,
        "alt": "A person with arms raised; 27 points on the fingers, arms, shoulders and face are numbered in order.",
        "text": [str(i) for i in range(1, 28)],
        "draw": "A friendly drawing of a person from the chest up, facing us, with both hands raised and fingers spread. Numbered dashed leader lines in this order, "
                "starting on the hand at the viewer's left: 1 to 5 on its five fingers from thumb to little finger; 6 wrist; 7 forearm; 8 elbow; 9 upper arm; "
                "10 shoulder; 11 side of the neck; 12 ear; 13 eye; 14 nose; 15 other eye; 16 other ear; 17 other side of the neck; 18 shoulder; 19 upper arm; "
                "20 elbow; 21 forearm; 22 wrist; 23 to 27 on the five fingers of the other hand from thumb to little finger. One flowing arrow shows the order of counting.",
        "checks": ["Numbers 1 to 27, each once, in order", "Each hand has five fingers"], "avoid": ["any number above 27"],
    },
    "twos_map": {
        "title": "Number names obtained by counting in twos in three places", "page": 9,
        "alt": "A world map with the number names of the Bakairi in South America, the Bushmen in South Africa and the Gumulgal in Australia.",
        "text": ["Bakairi", "Bushmen", "Gumulgal", "India", "Map not to scale",
                 "1 - tokale", "2 - ahage", "3 - ahage tokale (or ahawao)", "4 - ahage ahage", "5 - ahage ahage tokale",
                 "1 - xa", "2 - t'oa", "3 - 'quo", "4 - t'oa-t'oa", "5 - t'oa-t'oa-t'a", "6 - t'oa-t'oa-t'oa",
                 "1 - urapon", "2 - ukasar", "3 - ukasar-urapon", "4 - ukasar-ukasar", "5 - ukasar-ukasar-urapon", "6 - ukasar-ukasar-ukasar"],
        "draw": "A simple flat world map with a compass rose, 'India' marked, and the note 'Map not to scale'. Three coloured text boxes, each joined by a curved arrow. "
                "Box 'Bakairi' at South America: 1 - tokale; 2 - ahage; 3 - ahage tokale (or ahawao); 4 - ahage ahage; 5 - ahage ahage tokale. "
                "Box 'Bushmen' at southern Africa: 1 - xa; 2 - t'oa; 3 - 'quo; 4 - t'oa-t'oa; 5 - t'oa-t'oa-t'a; 6 - t'oa-t'oa-t'oa. "
                "Box 'Gumulgal' at Australia: 1 - urapon; 2 - ukasar; 3 - ukasar-urapon; 4 - ukasar-ukasar; 5 - ukasar-ukasar-urapon; 6 - ukasar-ukasar-ukasar.",
        "checks": ["Bakairi list has five rows, the other two have six", "Bakairi 4 is 'ahage ahage'"], "avoid": ["political borders", "extra place names"],
    },
    "object_boxes": {
        "title": "Boxes of objects to count quickly", "page": 10,
        "alt": "Nine boxes with different numbers of objects: hens, flowers, dolls, stairs, a dog, grapes, apples, pencils and pyramids.",
        "text": [],
        "draw": "Nine separate boxes in a 3 by 3 grid, objects clearly separated so that each can be counted. Row 1: exactly 2 hens; a bunch of exactly 17 yellow flowers; "
                "exactly 4 nesting dolls in a row. Row 2: a staircase with exactly 14 steps; exactly 1 dog; a bunch of exactly 40 grapes. "
                "Row 3: exactly 5 apples; exactly 9 pencils; exactly 3 pyramids. No digits anywhere.",
        "checks": ["2 hens", "17 flowers", "4 dolls", "14 stairs", "1 dog", "40 grapes", "5 apples", "9 pencils", "3 pyramids"],
        "avoid": ["any digit or count printed", "any extra countable object"],
    },
    "egypt_symbols": {
        "title": "Egyptian symbols for the landmark numbers", "page": 15,
        "alt": "Eight Egyptian symbols for 1, 10, 100, 1000 and the next powers of ten up to ten to the power 7.",
        "text": ["1", "10", "10²", "10³", "10⁴", "10⁵", "10⁶", "10⁷"],
        "draw": "One row of eight columns with 1, 10, 10², 10³, 10⁴, 10⁵, 10⁶, 10⁷ printed above and the matching symbol below each. " + EGYPT,
        "checks": ["Eight symbols in increasing order"], "avoid": ["any other symbol"],
    },
    "egypt_324": {
        "title": "324 in Egyptian numerals", "page": 15,
        "alt": "Three coils, two heel bones and four strokes in a row.",
        "text": ["324"],
        "draw": "Print 324, then an equals sign, then exactly 3 coils, 2 heel bones and 4 strokes in a row. " + EGYPT,
        "checks": ["3 coils, 2 heels, 4 strokes"], "avoid": ["any lotus"],
    },
    "egypt_symbols_q": {
        "title": "Egyptian symbol key", "page": 15,
        "alt": "A key of Egyptian symbols for 1, 10, 100, 1000 and the next powers of ten up to ten to the power 7.",
        "text": ["1", "10", "10²", "10³", "10⁴", "10⁵", "10⁶", "10⁷"],
        "draw": "One row of eight columns with 1, 10, 10², 10³, 10⁴, 10⁵, 10⁶, 10⁷ printed above and the matching symbol below each. " + EGYPT,
        "checks": ["Eight symbols in increasing order"], "avoid": ["any of the numbers 10458, 1023, 2660, 784, 1111, 70707"],
    },
    "five_groups": {
        "title": "Grouping in fives: 1, 5 and 25", "page": 16,
        "alt": "One dot, then a group of five dots, then five groups of five dots.",
        "text": [],
        "draw": "Three shaded clusters left to right: a single yellow dot; a cluster of exactly 5 dots (3 above 2); a large cluster made of exactly 5 such five-dot groups (3 groups on top, 2 below), 25 dots in all.",
        "checks": ["1, 5 and 25 dots"], "avoid": ["any digit"],
    },
    "five_groups_a": {
        "title": "Landmark numbers 1, 5 and 25 as groups", "page": 16,
        "alt": "One dot, then a group of five dots, then five groups of five dots.",
        "text": [],
        "draw": "Three shaded clusters left to right: a single yellow dot; a cluster of exactly 5 dots (3 above 2); a large cluster made of exactly 5 such five-dot groups (3 groups on top, 2 below), 25 dots in all.",
        "checks": ["1, 5 and 25 dots"], "avoid": ["any digit"],
    },
    "base5_symbols": {
        "title": "Symbols for the landmark numbers of base 5", "page": 16,
        "alt": "A triangle, square, hexagon, circle, wavy line and arrow standing for the powers of 5.",
        "text": BASE5_TEXT, "draw": BASE5_DRAW, "checks": ["Six symbols in order"], "avoid": ["any other shape"],
    },
    "base5_143": {
        "title": "143 in the base-5 system", "page": 16,
        "alt": "One circle, three squares and three triangles.",
        "text": ["143"],
        "draw": "Print 143, then an equals sign, then exactly 1 circle, 3 squares and 3 triangles in a row. " + B5,
        "checks": ["1 circle, 3 squares, 3 triangles"], "avoid": ["any hexagon"],
    },
    "base5_symbols_q": {
        "title": "Base-5 symbol key", "page": 16,
        "alt": "A triangle, square, hexagon, circle, wavy line and arrow standing for the powers of 5.",
        "text": BASE5_TEXT, "draw": BASE5_DRAW, "checks": ["Six symbols in order"], "avoid": ["the number 143 or its symbols as a group"],
    },
    "base5_143_a": {
        "title": "143 written with base-5 symbols", "page": 16,
        "alt": "One circle, three squares and three triangles.",
        "text": ["143"],
        "draw": "Print 143, then an equals sign, then exactly 1 circle, 3 squares and 3 triangles in a row. " + B5,
        "checks": ["1 circle, 3 squares, 3 triangles"], "avoid": ["any hexagon"],
    },
    "egypt_regroup": {
        "title": "Adding Egyptian numerals by regrouping", "page": 17,
        "alt": "Fifteen heel bones and fifteen strokes are regrouped into one coil, six heel bones and five strokes.",
        "text": ["Sum ="],
        "draw": "Two steps, one under the other. Step 1: 'Sum =' then exactly 15 heel bones in rows of three, with 10 of them ringed by a blue outline and one coil drawn above the ring; "
                "to the right exactly 15 strokes in rows of three. Step 2: 'Sum =' one coil, the 5 left-over heel bones, and the 15 strokes with 10 ringed by a blue outline and one heel bone above the ring; "
                "then an equals sign and the result: exactly 1 coil, 6 heel bones and 5 strokes. " + EGYPT,
        "checks": ["Step 1 shows 15 heels and 15 strokes", "Result is 1 coil, 6 heels, 5 strokes"], "avoid": ["16 strokes", "6 strokes in the result"],
    },
    "adding_similarity": {
        "title": "The same method of adding in three number systems", "page": 19,
        "alt": "47 plus 56 added with Hindu digits and Egyptian symbols, and 47 plus 56 added with base-5 shapes, each carrying a full group.",
        "text": ["4", "7", "5", "6", "10", "3", "1", "+"],
        "draw": "Three panels side by side, each a column addition with a curved blue arrow showing the carried group. Panel 1 (digits): 47 + 56 = 103 with a circled 1 carried from the ones to the tens. "
                "Panel 2 (Egyptian): top 4 heel bones and 7 strokes; below + 5 heel bones and 6 strokes; ten strokes become a circled heel bone carried to the heels; result 1 coil and 3 strokes. "
                "Panel 3 (base 5): top 1 hexagon, 4 squares and 2 triangles; below + 2 hexagons, 1 square and 1 triangle; five squares become a circled hexagon carried to the hexagons; "
                "result 4 hexagons and 3 triangles. " + EGYPT + " " + B5,
        "checks": ["Every panel totals 103"], "avoid": ["a fourth panel"],
    },
    "egypt_dist_one": {
        "title": "Two coils times ten using the distributive law", "page": 20,
        "alt": "Two coils times a heel bone equals two lotuses.",
        "text": ["×", "+", "=", "So,", "is same as"],
        "draw": "Lines of working using the symbols: coil coil × heel; coil coil 'is same as' coil + coil; 'So,' coil coil × heel = (coil + coil) × heel; "
                "(coil + coil) × heel = coil × heel + coil × heel; = lotus + lotus; = lotus lotus. " + EGYPT,
        "checks": ["The result is two lotuses"], "avoid": ["any digit"],
    },
    "egypt_dist_two": {
        "title": "A three-part number times ten using the distributive law", "page": 20,
        "alt": "A coil, two heel bones and a stroke, times a heel bone, equals a lotus, two coils and a heel bone.",
        "text": ["×", "+", "="],
        "draw": "Lines of working using the symbols: (coil + heel heel + stroke) × heel = (coil × heel) + (heel heel × heel) + (stroke × heel); "
                "= lotus + coil coil + heel; = lotus coil coil heel. " + EGYPT,
        "checks": ["The result is 1 lotus, 2 coils, 1 heel"], "avoid": ["any digit"],
    },
    "abacus_fig31": {
        "title": "Fig. 3.1: Abacus showing 3426", "page": 21,
        "alt": "A board with four lines for 1, 10, 100 and 1000 holding counters.",
        "text": ["1000", "100", "10", "1"],
        "draw": "A board with a vertical line and four horizontal lines labelled from top to bottom 1000, 100, 10, 1. On the 1000 line exactly 3 counters; on the 100 line exactly 4; "
                "on the 10 line exactly 2; on the 1 line exactly 1 counter, and 1 counter in the space just above the 1 line (worth 5).",
        "checks": ["The board reads 3426"], "avoid": ["any other counter", "the number 3426 printed"],
    },
    "prod_ten_q": {
        "title": "Four landmark numbers times ten", "page": 19,
        "alt": "Four products of an Egyptian landmark symbol and a heel bone.",
        "text": ["(i)", "(ii)", "(iii)", "(iv)", "×"],
        "draw": "Four products in a row: (i) heel × heel; (ii) coil × heel; (iii) lotus × heel; (iv) bent finger × heel. No answers. " + EGYPT,
        "checks": ["Four products, no answers"], "avoid": ["any result symbol", "any digit"],
    },
    "prod_ten_a": {
        "title": "The four products with ten", "page": 40,
        "alt": "The answers: coil, lotus, bent finger and tadpole, with their powers of ten.",
        "text": ["(i)", "(ii)", "(iii)", "(iv)", "10²", "10³", "10⁴", "10⁵"],
        "draw": "Four answers in a row, the power printed above each symbol: (i) 10² coil; (ii) 10³ lotus; (iii) 10⁴ bent finger; (iv) 10⁵ tadpole. " + EGYPT,
        "checks": ["Symbols match the powers"], "avoid": ["any other symbol"],
    },
    "prod_hundred_q": {
        "title": "Four landmark numbers times a hundred", "page": 19,
        "alt": "Four products of an Egyptian landmark symbol and a coil.",
        "text": ["(i)", "(ii)", "(iii)", "(iv)", "×"],
        "draw": "Four products in a row: (i) heel × coil; (ii) coil × coil; (iii) lotus × coil; (iv) bent finger × coil. No answers. " + EGYPT,
        "checks": ["Four products, no answers"], "avoid": ["any result symbol", "any digit"],
    },
    "prod_hundred_a": {
        "title": "The four products with a hundred", "page": 41,
        "alt": "The answers: lotus, bent finger, tadpole and kneeling man, with their powers of ten.",
        "text": ["(i)", "(ii)", "(iii)", "(iv)", "10³", "10⁴", "10⁵", "10⁶"],
        "draw": "Four answers in a row, the power printed above each symbol: (i) 10³ lotus; (ii) 10⁴ bent finger; (iii) 10⁵ tadpole; (iv) 10⁶ kneeling man. " + EGYPT,
        "checks": ["Symbols match the powers"], "avoid": ["any other symbol"],
    },
    "prod_large_q": {
        "title": "Four products of larger landmark numbers", "page": 20,
        "alt": "Four products of two Egyptian landmark symbols.",
        "text": ["(i)", "(ii)", "(iii)", "(iv)", "×"],
        "draw": "Four products in a row: (i) heel × tadpole; (ii) coil × lotus; (iii) lotus × lotus; (iv) bent finger × kneeling man. No answers. " + EGYPT,
        "checks": ["Four products, no answers"], "avoid": ["any result symbol", "any digit"],
    },
    "prod_large_a": {
        "title": "The products of the larger landmark numbers", "page": 41,
        "alt": "The answers: kneeling man, tadpole, kneeling man, and ten to the power ten.",
        "text": ["(i)", "(ii)", "(iii)", "(iv)", "10⁶", "10⁵", "10⁶", "10¹⁰"],
        "draw": "Four answers in a row: (i) 10⁶ above a kneeling man; (ii) 10⁵ above a tadpole; (iii) 10⁶ above a kneeling man; (iv) only the text 10¹⁰, with no symbol. " + EGYPT,
        "checks": ["The fourth answer has no symbol"], "avoid": ["a new symbol for 10¹⁰"],
    },
    "prod_numbers_q": {
        "title": "Two numbers to be multiplied by ten", "page": 21,
        "alt": "Two products of an Egyptian numeral and a heel bone.",
        "text": ["(i)", "(ii)", "×", "(", ")"],
        "draw": "(i) in large brackets: 5 coils (3 on top, 2 below), 2 heel bones and 2 strokes; then × and one heel bone. (ii) one lotus and one heel bone, then × and one heel bone. No answers. " + EGYPT,
        "checks": ["(i) has 5 coils, 2 heels, 2 strokes", "(ii) is lotus heel × heel"], "avoid": ["any result symbol", "any digit"],
    },
    "prod_numbers_a": {
        "title": "The two numbers multiplied by ten", "page": 41,
        "alt": "Five lotuses, two coils and two heel bones; and one bent finger with one coil.",
        "text": ["(i)", "(ii)"],
        "draw": "(i) exactly 5 lotuses, 2 coils and 2 heel bones in a row. (ii) exactly 1 bent finger and 1 coil. " + EGYPT,
        "checks": ["(i) 5 lotuses, 2 coils, 2 heels", "(ii) 1 finger, 1 coil"], "avoid": ["any stroke"],
    },
    "meso_one_ten": {
        "title": "The Mesopotamian symbols for 1 and 10", "page": 23,
        "alt": "An upright wedge for 1 and a corner wedge for 10.",
        "text": ["1", "10"],
        "draw": "Two large symbols side by side, labelled below: an upright wedge = 1, a corner wedge = 10. " + MESO,
        "checks": ["Two symbols only"], "avoid": ["any other symbol"],
    },
    "meso_landmarks": {
        "title": "Our own symbols for the Mesopotamian landmark numbers", "page": 24,
        "alt": "A wedge for 1 and numbered diamonds for 60, 3600 and 216000.",
        "text": MESO_KEY_TEXT, "draw": MESO_KEY_DRAW, "checks": ["Diamonds numbered 1, 2, 3"], "avoid": ["any other shape"],
    },
    "meso_1_to_59": {
        "title": "Numbers from 1 to 59 with the two Mesopotamian symbols", "page": 24,
        "alt": "A chart of wedge and corner-wedge numerals for 1 to 9, 10, 11, 12, 20, 30, 40, 50 and 59.",
        "text": ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "20", "30", "40", "50", "59"],
        "draw": "Two rows, each number printed above its numeral. Row 1: 1 to 9, using that many upright wedges in rows of at most three. "
                "Row 2: 10 = 1 corner wedge; 11 = 1 corner wedge and 1 upright wedge; 12 = 1 corner wedge and 2 upright wedges; 20 = 2 corner wedges; "
                "30 = 3; 40 = 4; 50 = 5 corner wedges; 59 = 5 corner wedges and 9 upright wedges. " + MESO,
        "checks": ["Every numeral has the right count of each symbol"], "avoid": ["any number above 59"],
    },
    "meso_640": {
        "title": "640 with our symbols", "page": 25,
        "alt": "A corner wedge, a diamond numbered 1, and four corner wedges.",
        "text": ["1"], "draw": D640 + " " + MESO, "checks": ["Ten, then the 60 diamond, then forty"], "avoid": ["any upright wedge"],
    },
    "meso_7530": {
        "title": "7530 with our symbols", "page": 25,
        "alt": "Two wedges, a diamond numbered 2, five wedges, a diamond numbered 1, and three corner wedges.",
        "text": ["2", "1"], "draw": D7530 + " " + MESO, "checks": ["2 wedges, diamond 2, 5 wedges, diamond 1, 3 corner wedges"], "avoid": ["any digit outside the diamonds"],
    },
    "meso_landmarks_q": {
        "title": "Symbol key for writing 640", "page": 24,
        "alt": "A key: a wedge for 1, a corner wedge for 10, and numbered diamonds for 60 and 3600.",
        "text": MESO_KEY_Q_TEXT, "draw": MESO_KEY_Q_DRAW, "checks": ["Four symbols with values"], "avoid": ["the numeral for 640"],
    },
    "meso_landmarks_q2": {
        "title": "Symbol key for writing 7530", "page": 24,
        "alt": "A key: a wedge for 1, a corner wedge for 10, and numbered diamonds for 60 and 3600.",
        "text": MESO_KEY_Q_TEXT, "draw": MESO_KEY_Q_DRAW, "checks": ["Four symbols with values"], "avoid": ["the numeral for 7530"],
    },
    "meso_640_a": {
        "title": "640 written compactly", "page": 25,
        "alt": "A corner wedge, a diamond numbered 1, and four corner wedges.",
        "text": ["1"], "draw": D640 + " " + MESO, "checks": ["Ten, then the 60 diamond, then forty"], "avoid": ["any upright wedge"],
    },
    "meso_7530_a": {
        "title": "The numeral for 7530", "page": 25,
        "alt": "Two wedges, a diamond numbered 2, five wedges, a diamond numbered 1, and three corner wedges.",
        "text": ["2", "1"], "draw": D7530 + " " + MESO, "checks": ["2 wedges, diamond 2, 5 wedges, diamond 1, 3 corner wedges"], "avoid": ["any digit outside the diamonds"],
    },
    "meso_fio_a": {
        "title": "Five numbers with landmark symbols", "page": 42,
        "alt": "The numbers 63, 132, 200, 60 and 3605 written with wedges, corner wedges and numbered diamonds.",
        "text": ["(i)", "(ii)", "(iii)", "(iv)", "(v)", "63", "132", "200", "60", "3605"],
        "draw": "Five rows, each labelled with its number. (i) 63: 1 upright wedge, diamond 1, 3 upright wedges. (ii) 132: 2 upright wedges, diamond 1, 1 corner wedge, 2 upright wedges. "
                "(iii) 200: 3 upright wedges, diamond 1, 2 corner wedges. (iv) 60: 1 upright wedge, diamond 1. (v) 3605: 1 upright wedge, diamond 2, 5 upright wedges (3 above 2). " + MESO,
        "checks": ["Each row adds up to its number"], "avoid": ["a place value column table"],
    },
    "meso_compact": {
        "title": "Earlier and compact representations of 640 and 7530", "page": 25,
        "alt": "A table comparing the numerals for 640 and 7530 with and without the diamond symbols.",
        "text": ["640", "7530", "Our earlier representation", "Our compact representation", "1", "2"],
        "draw": "A 2 by 2 table. Columns 640 and 7530; rows 'Our earlier representation' and 'Our compact representation'. Earlier, 640: " + D640 +
                " Earlier, 7530: " + D7530 + " Compact: the same numerals with the diamonds removed and a clear space left where each was: 640 = 1 corner wedge, space, 4 corner wedges; "
                "7530 = 2 upright wedges, space, 5 upright wedges, space, 3 corner wedges. " + MESO,
        "checks": ["No diamonds in the compact row"], "avoid": ["a third column"],
    },
    "meso_ambiguity": {
        "title": "Numerals that look alike", "page": 26,
        "alt": "A table showing that 1, 60 and 3600, and also 12, 602 and 36002, look the same in the Mesopotamian representation.",
        "text": ["Numbers", "1", "60", "3600", "12", "602", "36002", "Our representation", "Mesopotamian representation"],
        "draw": "A table with columns 1, 60, 3600, 12, 602, 36002 and two rows. Row 'Our representation': 1, 60 and 3600 each show a single upright wedge; "
                "12 shows a corner wedge close against 2 upright wedges; 602 shows the same with a small gap; 36002 shows the same with a wider gap. "
                "Row 'Mesopotamian representation': 1, 60 and 3600 each a single upright wedge; 12, 602 and 36002 all identical: a corner wedge and 2 upright wedges close together. " + MESO,
        "checks": ["The three gaps in the first row grow", "The second row repeats the same two numerals"], "avoid": ["any placeholder symbol"],
    },
    "meso_placeholder": {
        "title": "The Mesopotamian placeholder symbol", "page": 27,
        "alt": "A small slanted double wedge used to mark an empty place.",
        "text": [],
        "draw": "One large Mesopotamian placeholder sign: two small wedges set diagonally, one above and to the left of the other, with thin tails slanting down to the right. No words.",
        "checks": ["A single sign"], "avoid": ["the digit 0", "any other symbol"],
    },
    "mayan_card": {
        "title": "Mayan Number System", "page": 28,
        "alt": "A card showing the Mayan symbols for 0, 1 and 5 and how a three-level numeral is read as 1660.",
        "text": ["Mayan Number System", "Almost a base-20 system", "Landmark numbers", "1, 20, 20×18 = 360, 20²×18 = 7200, 20³×18 = 144000", "Symbols", "is 0", "is 1", "is 5",
                 "Symbols in the Mayan Number system are placed vertically to represent a number.", "A numeral", "How is this to be read?", "360", "20", "1", "4", "11", "0",
                 "Landmark number positions", "Vertically placed symbols", "Meaning of the symbols", "= (4)×360 + (11)×20 + (0)×1", "= 1660"],
        "draw": "A stone-tablet style card. Heading 'Mayan Number System', then 'Almost a base-20 system', then 'Landmark numbers: 1, 20, 20×18 = 360, 20²×18 = 7200, 20³×18 = 144000'. "
                "Symbols row: a shell (a shallow bowl shape with a triangle inside) is 0; a dot is 1; a horizontal bar is 5. Sentence: 'Symbols in the Mayan Number system are placed vertically to represent a number.' "
                "'A numeral': from top to bottom 4 dots in a row; 1 dot above 2 bars; a shell. Then 'How is this to be read?' with a table of three rows: 360 | 4 dots | 4; 20 | 1 dot over 2 bars | 11; 1 | shell | 0; "
                "column names below: 'Landmark number positions', 'Vertically placed symbols', 'Meaning of the symbols'. Last lines: '= (4)×360 + (11)×20 + (0)×1' and '= 1660'.",
        "checks": ["4×360 + 11×20 + 0×1 = 1660"], "avoid": ["(3)×10"],
    },
    "chinese_card": {
        "title": "Chinese Number System", "page": 30,
        "alt": "A card showing the Zong and Heng rod symbols for 1 to 9 and how a rod numeral is read as 2634.",
        "text": ["Chinese Number System", "Base-10 or Decimal", "Zongs", "Hengs", "1", "2", "3", "4", "5", "6", "7", "8", "9",
                 "Note: The zongs represent units, hundreds, tens of thousands, etc., and the hengs tens, thousands, hundreds of thousands, etc.",
                 "A numeral", "How is this to be read?", "2 (Heng)", "6 (Zong)", "3 (Heng)", "4 (Zong)", "Landmark number positions", "10³", "10²", "10", "1",
                 "= (2) × 10³ + (6) × 10² + (3) × 10 + (4) × 1", "= 2634"],
        "draw": "A scroll-style card. Heading 'Chinese Number System', 'Base-10 or Decimal'. A table with columns 1 to 9 and two rows. Zongs: 1 to 5 are that many upright rods; "
                "6 to 9 are one flat rod on top with 1, 2, 3, 4 upright rods under it. Hengs: 1 to 5 are that many flat rods stacked; 6 to 9 are one upright rod standing on 1, 2, 3, 4 flat rods. "
                "Then the note: 'Note: The zongs represent units, hundreds, tens of thousands, etc., and the hengs tens, thousands, hundreds of thousands, etc.' "
                "'A numeral': Heng 2, Zong 6, Heng 3, Zong 4 in a row. 'How is this to be read?' with the labels 2 (Heng), 6 (Zong), 3 (Heng), 4 (Zong) over the same four symbols, and "
                "'Landmark number positions' 10³, 10², 10, 1 under them. Last lines: '= (2) × 10³ + (6) × 10² + (3) × 10 + (4) × 1' and '= 2634'.",
        "checks": ["Zong and Heng shapes for 6 to 9 are correct", "The numeral reads 2634"], "avoid": ["a symbol for zero"],
    },
    "civilisations_map": {
        "title": "Where the civilisations were", "page": 33,
        "alt": "A world map showing where the Mayan, Egyptian, Mesopotamian and Chinese civilisations were, with India marked.",
        "text": ["Mayan Civilization", "Egyptian Civilization", "Mesopotamian Civilization", "India", "Chinese Civilization", "Map not to scale"],
        "draw": "A simple flat world map with a compass rose and the note 'Map not to scale'. Labels with arrows: 'Mayan Civilization' pointing from Central America; "
                "'Egyptian Civilization' at north-east Africa; 'Mesopotamian Civilization' at West Asia; 'India' written on the Indian subcontinent; 'Chinese Civilization' at China.",
        "checks": ["Each label points to the right region"], "avoid": ["political borders", "dates"],
    },
}
