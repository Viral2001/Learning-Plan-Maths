# -*- coding: utf-8 -*-
# Class 8 Chapter 8, Fractions in Disguise (Ganita Prakash Grade 8 Part II, chapter 1): word for word with the NCERT
# chapter. Content is in part1.py (sections 1.1, 1.2), part2.py (section 1.3 to Taxes) and part3.py (the rest).
import part1, part2, part3

BOOK_PAGES = (1, 32)          # the PDF has no answer pages

PLAN = {
    # 1.1 Fractions as Percentages, its Figure it Out, why percentages
    "M1": ["M1.S1.T1", "M1.S2.T2", "M1.S3.T3", "M1.S4.T4", "N_why", "N_whyq"],
    # 1.2 Percentage of Some Quantity and its Figure it Out
    "M2": ["M2.S5.T5", "M2.S6.T6", "M2.S7.T7"],
    # 1.3 Using Percentages: compare, increase and decrease, profit and loss, taxes, Figure it Out
    "M3": ["M3.S8.T8", "M3.S9.T9", "M3.S11.T11", "M3.S12.T12", "M3.S13.T13"],
    # Growth and Compounding, Decline, Tricky Percentages, end Figure it Out, Summary, puzzle
    "M4": ["M4.S14.T14", "M4.S15.T15", "M4.S16.T16", "N_gen", "N_genq", "N_genfio", "N_dec", "N_decq",
           "M4.S17.T17", "N_trickq", "M4.S19.T19", "M4.S18.T18", "N_puzzle"],
}

NEW_TOPICS = {
    "N_why": {"name": "Percentages Around Us", "like": "M1.S2.T2", "kind": "lesson",
              "summary": "Percentages are widely used in a variety of contexts."},
    "N_whyq": {"name": "Questions: Percentages Around Us", "like": "M1.S3.T3", "kind": "questions"},
    "N_gen": {"name": "Generalising the Pattern", "like": "M4.S14.T14", "kind": "lesson",
              "summary": "Let us try to generalise the pattern observed in each of the options."},
    "N_genq": {"name": "Questions: Generalising the Pattern", "like": "M4.S15.T15", "kind": "questions"},
    "N_genfio": {"name": "Questions: Figure it Out on Compounding", "like": "M4.S16.T16", "kind": "questions"},
    "N_dec": {"name": "Decline", "like": "M4.S14.T14", "kind": "lesson",
              "summary": "Several items or materials lose financial value over time."},
    "N_decq": {"name": "Questions: Decline", "like": "M4.S15.T15", "kind": "questions"},
    "N_trickq": {"name": "Questions: Percentages That Trick You", "like": "M4.S15.T15", "kind": "questions"},
    "N_puzzle": {"name": "Questions: Puzzle Time - Peaceful Knights", "like": "M4.S19.T19", "kind": "questions"},
}

CONTENT = {}
for part in (part1, part2, part3):
    CONTENT.update(part.CONTENT)

MENTAL_VALUES = ["100", "200", "50", "80", "10", "35", "287"]

FIGURES = {
    "mental_table": {
        "title": "Percentages of seven values: table to fill", "page": 7,
        "alt": "A table with the values 100, 200, 50, 80, 10, 35 and 287 across the top and 25%, 10%, 20% and 5% down "
               "the side. Only the cell for 25% of 100 is filled, with 25.",
        "text": MENTAL_VALUES + ["25%", "10%", "20%", "5%", "25"],
        "draw": "A table with eight columns and five rows. Top row: an empty corner cell, then 100, 200, 50, 80, 10, "
                "35, 287. First column below the corner: 25%, 10%, 20%, 5%. The cell in row 25% and column 100 shows 25. "
                "All other inner cells are empty.",
        "checks": ["Seven value columns and four per cent rows", "Only one inner cell is filled, with 25"],
        "avoid": ["any other value inside the table"],
    },
    "fdp_table": {
        "title": "Per cent, fraction and decimal table to complete", "page": 8,
        "alt": "A table of per cents 50%, 100%, 25%, 75%, 10%, 1%, 5% and 43% with rows for the fraction and the "
               "decimal; only the column for 50% is filled.",
        "text": ["Per cent", "Fraction", "Decimal", "50%", "100%", "25%", "75%", "10%", "1%", "5%", "43%", "50/100", "0.5"],
        "draw": "A table with three rows labelled Per cent, Fraction, Decimal and eight value columns. Per cent row: "
                "50%, 100%, 25%, 75%, 10%, 1%, 5%, 43%. Under 50% the Fraction cell shows 50 over 100 as a stacked "
                "fraction and the Decimal cell shows 0.5. All other Fraction and Decimal cells are empty.",
        "checks": ["Eight per cent columns in the given order", "Only the 50% column is filled"],
        "avoid": ["any filled cell other than those under 50%"],
    },
    "target_days12": {
        "title": "Sales against the target on Day 1 and Day 2", "page": 11,
        "alt": "Two bars against a target of 5000: on Day 1 sales of 2000 fill 40% and on Day 2 sales of 3500 fill 70%.",
        "text": ["0", "5000", "Day 1: 2000", "Day 2: 3500", "0", "100%", "% of target:", "2000/5000 × 100 = 40%",
                 "40% = 40/100 = 2/5 = 0.4", "3500/5000 × 100 = 70%", "70% = 70/100 = 7/10 = 0.7"],
        "draw": "Two bar models side by side. Each is a long bar with a red outline between two vertical marks: 0 and "
                "5000 written above, 0 and 100% written below. Left bar labelled Day 1: 2000, filled green for two "
                "fifths of its length; under it: % of target: 2000/5000 × 100 = 40%, then 40% = 40/100 = 2/5 = 0.4. "
                "Right bar labelled Day 2: 3500, filled green for seven tenths of its length; under it: % of target: "
                "3500/5000 × 100 = 70%, then 70% = 70/100 = 7/10 = 0.7. Fractions are stacked.",
        "checks": ["Left fill is 40% of the bar", "Right fill is 70% of the bar"],
        "avoid": ["any bar for another day"],
    },
    "target_days34": {
        "title": "Sales against the target on Day 3 and Day 4", "page": 11,
        "alt": "Two bars against a target of 5000: on Day 3 sales of 5000 fill 100% and on Day 4 sales of 6000 go 20% "
               "past the target.",
        "text": ["0", "5000", "Day 3: 5000", "Day 4: 6000", "0%", "100%", "20%", "% of target:", "5000/5000 × 100 = 100%",
                 "100% = 100/100 = 1/1 = 1.0", "6000/5000 × 100 = 120%", "120% = 120/100 = 6/5 = 1.2"],
        "draw": "Two bar models side by side. Each has a red outlined bar from 0 to 5000, with 0 and 5000 written above "
                "and 0% and 100% below. Left bar labelled Day 3: 5000, fully filled green; under it: % of target: "
                "5000/5000 × 100 = 100%, then 100% = 100/100 = 1/1 = 1.0. Right bar labelled Day 4: 6000, filled green "
                "fully and continuing one fifth of its length past the 5000 mark, with a double arrow labelled 20% under "
                "the extra part; under it: % of target: 6000/5000 × 100 = 120%, then 120% = 120/100 = 6/5 = 1.2. "
                "Fractions are stacked.",
        "checks": ["The extra part on Day 4 is one fifth of the target bar"],
        "avoid": ["any bar for another day"],
    },
    "table_beyond_100": {
        "title": "Percentages beyond 100: table to complete", "page": 12,
        "alt": "A table of nine percentages with empty rows for the fraction and the decimal.",
        "text": ["Percent", "Fraction", "Decimal", "90%", "110%", "200%", "250%", "15%", "173%", "358%", "28.9%", "305%"],
        "draw": "A table with three rows labelled Percent, Fraction, Decimal and nine value columns. Percent row: 90%, "
                "110%, 200%, 250%, 15%, 173%, 358%, 28.9%, 305%. Every Fraction and Decimal cell is empty.",
        "checks": ["Nine columns in the given order", "All Fraction and Decimal cells empty"],
        "avoid": ["any filled fraction or decimal"],
    },
    "badam_labels": {
        "title": "Labels of two badam drink mixes", "page": 15,
        "alt": "Two food packets with ingredient labels: DEF Badam Mix Powder of 150 g and Zacni Badam Mix of 400 g.",
        "text": ["DEF Badam Mix Powder", "Ingredients:", "Sugar 99 g", "Milk solids 30 g", "Badam powder 12 g",
                 "Food chemicals 9 g", "Total weight 150 g", "Zacni Badam Mix", "Nutritional Information",
                 "Sugar 272 g", "Milk solids 64 g", "Badam powder 40 g", "Food chemicals 24 g", "Total weight 400 g"],
        "draw": "Two packets side by side, each with a clear label. Left: a red pouch titled DEF Badam Mix Powder with "
                "the list Ingredients: Sugar 99 g, Milk solids 30 g, Badam powder 12 g, Food chemicals 9 g, and below a "
                "line Total weight 150 g. Right: a yellow box titled Zacni Badam Mix with Nutritional Information, "
                "Ingredients: Sugar 272 g, Milk solids 64 g, Badam powder 40 g, Food chemicals 24 g, and below a line "
                "Total weight 400 g.",
        "checks": ["DEF weights add to 150 g", "Zacni weights add to 400 g"],
        "avoid": ["any percentage on either label"],
    },
    "kyc_table": {
        "title": "Ingredients of the two mixes as percentages: table to complete", "page": 15,
        "alt": "A table with rows DEF and Zacni and columns Sugar, Milk Solids, Badam Powder, Food Chemicals; only DEF "
               "sugar, 66%, is filled.",
        "text": ["Sugar", "Milk Solids", "Badam Powder", "Food Chemicals", "DEF", "Zacni", "66%"],
        "draw": "A table with an empty corner cell and column headings Sugar, Milk Solids, Badam Powder, Food Chemicals. "
                "Two rows labelled DEF and Zacni. The cell DEF, Sugar shows 66%. All other cells are empty.",
        "checks": ["Only one value cell is filled, with 66%"],
        "avoid": ["any other percentage"],
    },
    "kishanlal_bar": {
        "title": "Kishanlal's sweater: rough diagram of cost price and selling price", "page": 17,
        "alt": "A bar from 0 to 430: the buying price up to 300 is 100% and the extra 130 up to the selling price is "
               "marked with a question mark.",
        "text": ["0", "300", "430", "Kishanlal’s buying price", "130", "0", "100%", "?", "Selling price"],
        "draw": "A horizontal bar with vertical marks at 0, 300 and 430 drawn to scale, these numbers written above. The "
                "part from 0 to 300 is filled yellow and labelled Kishanlal's buying price; the part from 300 to 430 is "
                "white with a double arrow below it labelled 130. Under the marks: 0, 100% and ?. At the bottom a long "
                "double arrow from 0 to 430 labelled Selling price.",
        "checks": ["The mark at 300 is at 300/430 of the length", "The selling price arrow reaches 430"],
        "avoid": ["the value 43.3% or any other per cent for the profit"],
    },
    "vase_estimate": {
        "title": "Damaged vase: rough diagram of buying price and selling price", "page": 17,
        "alt": "A bar for the buying price of 2650 rupees, 100%, in which the selling price is 82% and the loss is 18%.",
        "text": ["Buying price ₹2650", "100%", "Selling price", "82%", "Loss", "18%"],
        "draw": "A long horizontal bar labelled Buying price ₹2650, 100% above it. The left 82% of the bar is shaded and "
                "labelled Selling price, 82%. The remaining 18% at the right is white and labelled Loss, 18%.",
        "checks": ["The shaded part is 82% of the bar"],
        "avoid": ["the value 2173"],
        "reason": "The answer asks for a rough diagram of the situation.",
    },
    "clubs_comic": {
        "title": "Two clubs compare how fast they are growing", "page": 26,
        "alt": "A four-panel comic in which one club says it grew by 80% this year and another says it grew by 100%, "
               "although the first club has 678 members.",
        "text": ["Join the Puzzle-Solvers Club! We are the fastest growing in the school.",
                 "‘Fastest-growing’ seems suspicious", "We are, really! We grew by 80% this year.",
                 "Hey Bittu! Want to join my Puzzle-Creators Club?", "Sure, sounds interesting.",
                 "Well, my club just grew by 100% this year.", "But our club has 678 members.",
                 "Hope they are all okay with 2nd place in the ‘fastest growing’ list."],
        "draw": "Four comic panels in a row with two simple stick figures and speech bubbles. The first child holds a "
                "red notebook; the second child has none. Panel 1: the first child says: Join the Puzzle-Solvers Club! "
                "We are the fastest growing in the school. The second says: 'Fastest-growing' seems suspicious. The "
                "first replies: We are, really! We grew by 80% this year. Panel 2: the second child calls out: Hey "
                "Bittu! Want to join my Puzzle-Creators Club? A reply bubble comes from someone outside the panel on "
                "the right: Sure, sounds interesting. Panel 3: the second child, smiling, tells the first: Well, my club "
                "just grew by 100% this year. Panel 4: the first child says: But our club has 678 members. The second "
                "child, walking away, says: Hope they are all okay with 2nd place in the 'fastest growing' list.",
        "checks": ["Eight speech bubbles in reading order", "The figures 80%, 100% and 678 are exact"],
        "avoid": ["any extra speech bubble"],
    },
    "surbhi_model": {
        "title": "Surbhi's cookware: bought, marked up and discounted", "page": 27,
        "alt": "Three bars: the price bought at is x, the selling price including profit is 1.5x and the price after "
               "discount is 0.75x.",
        "text": ["x", "Price bought at", "1.5x", "Selling price including profit", "0.75x", "After discount"],
        "draw": "Three horizontal bars one below the other, starting at the same left edge, with lengths in the ratio "
                "1 : 1.5 : 0.75. Above each bar a double arrow with its length: x, 1.5x, 0.75x. Inside the bars: Price "
                "bought at, Selling price including profit, After discount.",
        "checks": ["Lengths are in the ratio 4 : 6 : 3"],
        "avoid": ["any rupee amount"],
    },
    "excursion_diagram": {
        "title": "School excursion: rough diagram of Grade 8 girls", "page": 29,
        "alt": "A bar of all students split into 40% Grade 8 and 60% Grade 9, with 60% of the Grade 8 part marked as "
               "girls, which is 24% of all students.",
        "text": ["All students 100%", "Grade 8: 40%", "Grade 9: 60%", "Grade 8 girls: 60% of 40% = 24%"],
        "draw": "A long horizontal bar labelled All students 100%, split into a left part of 40% labelled Grade 8: 40% "
                "and a right part of 60% labelled Grade 9: 60%. Inside the Grade 8 part, shade the left three fifths and "
                "label it with a bracket below: Grade 8 girls: 60% of 40% = 24%.",
        "checks": ["The Grade 8 part is 40% of the bar", "The shaded part is 24% of the whole bar"],
        "avoid": ["any number of students"],
        "reason": "The question suggests a rough diagram.",
    },
    "knight_board": {
        "title": "Peaceful Knights: the board and the moves of a knight", "page": 32,
        "alt": "An empty chequered board of 10 rows and 10 columns, and beside it a small 5 by 5 board showing the "
               "eight L-shaped moves of a knight from the centre.",
        "text": [],
        "draw": "Left: an empty chequered board with 10 rows and 10 columns of dark red and white squares, the top left "
                "square dark red. Right: a smaller chequered board of 5 rows and 5 columns with one white knight on the "
                "centre square and eight arrows from it, each shaped like an L and ending on one of the eight squares a "
                "knight can reach: four arrows go two squares up or down and then one square sideways (orange), four go "
                "two squares left or right and then one square up or down (blue).",
        "checks": ["The large board is empty", "Eight arrows, each two squares one way and one square across"],
        "avoid": ["any knight on the large board", "any solution"],
    },
}

DROP = {}

NOTES = [
    r"Page 4: the book prints 13/45 as 28.88%; written as 28.89% (13/45 = 28.888...).",
    r"Page 17, Example 5: the book prints the loss as 14.28%; written as 14.29% (50/350 = 14.2857...).",
    r"Page 5: the book prints 'physical actvity'; kept as printed.",
    r"Page 16, Example 3: the statements are numbered (i), (ii) but the solution calls them Statement A and Statement B; kept.",
    r"Pages 19-20: the numbering of this Figure it Out runs 1, 2, 3, 4, 5 and then 3, 4, 5, 6, 7, 8, 9; all twelve questions are kept in book order in one topic.",
    r"Page 19, Q3: the book does not say whether the 25% profit margin is on sales or on costs. The answer takes it on sales (1.875 crore, as the old video does first) and gives 2 crore for costs.",
    r"Page 23: r is called 'the rate of interest in percentage' but the formulas use it as a decimal; kept.",
    r"Page 28, Q2: 2% is printed twice among the options and the USA's share, about 4%, is missing; question kept as printed.",
    r"Page 29, Q8: 60% of 40% of 160 is 38.4, not a whole number of students; kept and said in the answer.",
    r"Page 32: the board printed for Peaceful Knights has 10 rows and 10 columns, while the old video and the old solution picture use an 8 by 8 chess board. The solution works on both.",
    r"Old video on 'How Close Can You Get?' says any guess within five of the exact percentage wins; the book says the closest estimate wins.",
    r"The old Peaceful Knights picture shows a solution, so it was moved from the question to the answer.",
]
