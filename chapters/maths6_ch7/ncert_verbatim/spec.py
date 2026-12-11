# Class 6 Chapter 7, Fractions: word for word with the NCERT chapter. Content is in part1.py to part3.py.
import part1, part2, part3

BOOK_PAGES = (1, 36)          # pages 37-50 of the PDF are the answer pages

PLAN = {
    # introduction, 7.1 to 7.4
    "M1": ["M1.S1.T1", "M1.S2.T2", "M1.S3.T3", "M1.S4.T4", "M1.S5.T5", "M1.S6.T6", "M1.S7.T7", "M1.S8.T8",
           "M1.S9.T9", "M1.S10.T10", "M1.S11.T11", "M1.S12.T12"],
    # 7.5 (three Figure it Out sets), 7.6: fraction wall, equal shares, comparing shares (moved here from M3), lowest terms
    "M2": ["M2.S13.T13", "NQGT", "M2.S14.T14", "NLMN", "NQMN", "NLMF", "NQMF",
           "M2.S15.T15", "M2.S16.T16", "M2.S17.T17", "NLES", "NQES", "NLSS", "NQSS", "NQMISS",
           "NLCS", "M3.S22.T22", "M2.S18.T18", "M2.S19.T19", "M2.S20.T20"],
    # 7.7, 7.8 (the solved examples of "Questions: Example" are now in book order inside Adding Fractions)
    "M3": ["M3.S21.T21", "M3.S23.T23", "M3.S24.T24", "M3.S25.T25", "M3.S27.T27", "M3.S28.T28", "NQNL",
           "M3.S29.T29", "NLSD", "M3.S30.T30", "NQSD"],
    # 7.9, Summary
    "M4": ["M4.S31.T31", "M4.S32.T32", "M4.S33.T33"],
}

NEW_TOPICS = {
    "NQGT": {"name": "Questions: Fractions Greater than One", "like": "M2.S14.T14", "kind": "questions"},
    "NLMN": {"name": "Writing Fractions Greater than One as Mixed Numbers", "like": "M2.S13.T13", "kind": "lesson",
             "summary": "A mixed number or mixed fraction contains a whole number (called the whole part) and a fraction that is less than 1 (called the fractional part)."},
    "NQMN": {"name": "Questions: Writing Mixed Numbers", "like": "M2.S14.T14", "kind": "questions"},
    "NLMF": {"name": "Writing Mixed Numbers as Fractions", "like": "M2.S13.T13", "kind": "lesson",
             "summary": "Yes! I figured out a way to write a mixed number as a regular fraction!"},
    "NQMF": {"name": "Questions: Mixed Numbers as Fractions", "like": "M2.S14.T14", "kind": "questions"},
    "NLES": {"name": "Understanding Equivalent Fractions Using Equal Shares", "like": "M2.S15.T15", "kind": "lesson",
             "summary": "You can also express this event through division facts, addition facts, and multiplication facts."},
    "NQES": {"name": "Questions: Sharing Rotis and Cakes", "like": "M2.S17.T17", "kind": "questions"},
    "NLSS": {"name": "Equal Shares and Equivalent Fractions", "like": "M2.S15.T15", "kind": "lesson",
             "summary": "Fractions where the shares are equal are called 'equivalent fractions'."},
    "NQSS": {"name": "Questions: Equal Shares", "like": "M2.S16.T16", "kind": "questions"},
    "NQMISS": {"name": "Questions: Missing Numbers", "like": "M2.S17.T17", "kind": "questions"},
    "NLCS": {"name": "Comparing Shares", "like": "M3.S21.T21", "kind": "lesson",
             "summary": "If the number of units that are shared is the same, but the number of children among whom the units are shared is more, then the share is less."},
    "NQNL": {"name": "Questions: Subtraction on the Number Line", "like": "M3.S29.T29", "kind": "questions"},
    "NLSD": {"name": "Subtracting Fractions with Different Fractional Units", "like": "M3.S28.T28", "kind": "lesson",
             "summary": "Convert the given fractions into equivalent fractions with the same fractional unit, i.e., the same denominator."},
    "NQSD": {"name": "Questions: Figure it Out 7.8 (Subtraction)", "like": "M3.S29.T29", "kind": "questions"},
}

CONTENT = {}
for part in (part1, part2, part3):
    CONTENT.update(part.CONTENT)

FIGURES = {
    "quarter_strip": {
        "title": "Strip folded into four equal parts", "page": 6,
        "alt": "A paper strip cut into four equal parts, with brackets showing one, two, three and four quarters.",
        "text": ["1/4", "2 times 1/4 = 2/4", "3 times 1/4 = 3/4", "4 times 1/4 = 4/4"],
        "draw": "A long horizontal pale grey strip divided into four equal parts by three dotted vertical lines. Under it, four curly brackets one below another, all starting at the left end: the first spans one part and is labelled 1/4; the second spans two parts and is labelled 2 times 1/4 = 2/4; the third spans three parts and is labelled 3 times 1/4 = 3/4; the fourth spans all four parts and is labelled 4 times 1/4 = 4/4. Fractions are stacked with a horizontal bar.",
        "checks": ["Four equal parts", "Brackets span exactly 1, 2, 3 and 4 parts"], "avoid": ["unequal parts"],
    },
    "half_table": {
        "title": "Collecting half rotis", "page": 7,
        "alt": "A table of five columns showing one to five half rotis, each with its addition statement.",
        "text": ["Represents a full roti (whole)", "1/2 = 1 times half", "1/2 + 1/2 = 2 times half",
                 "1/2 + 1/2 + 1/2 = 3 times half", "1/2 + 1/2 + 1/2 + 1/2 = 4 times half",
                 "1/2 + 1/2 + 1/2 + 1/2 + 1/2 = 5 times half"],
        "draw": "At the top, one full circle hatched with horizontal purple lines, labelled 'Represents a full roti (whole)'. Below it a table of two rows and five columns. The top row shows half circles with the same hatching: column 1 has one half circle; column 2 has two halves forming one circle with a thin gap; column 3 has one split circle and one half; column 4 has two split circles; column 5 has two split circles and one half. The bottom row reads, column by column: 1/2 = 1 times half; 1/2 + 1/2 = 2 times half; 1/2 + 1/2 + 1/2 = 3 times half; 1/2 + 1/2 + 1/2 + 1/2 = 4 times half; 1/2 + 1/2 + 1/2 + 1/2 + 1/2 = 5 times half.",
        "checks": ["Columns hold 1, 2, 3, 4 and 5 half circles"], "avoid": ["a sixth or seventh column"],
    },
    "third_sixth": {
        "title": "One third and two sixths on paper strips", "page": 14,
        "alt": "Two strips of the same length, one with one third shaded and one with two sixths shaded, ending at the same place.",
        "text": ["1/3", "2/6"],
        "draw": "Two horizontal strips of exactly the same length, one above the other with left ends in line. The top strip is divided into three equal parts and the first part is shaded blue, with a bracket below it labelled 1/3. The bottom strip is divided into six equal parts and the first two parts are shaded blue, with a bracket below them labelled 2/6. A dashed vertical line shows that both shaded lengths end at the same place.",
        "checks": ["Shaded lengths are equal"], "avoid": ["strips of different lengths"],
    },
    "wall6": {
        "title": "Fraction wall up to sixths", "page": 14,
        "alt": "A fraction wall with rows for one unit, halves, thirds, quarters, fifths and sixths.",
        "text": ["1 UNIT", "1/2", "2/2", "1/3", "2/3", "3/3", "1/4", "2/4", "3/4", "4/4", "1/5", "2/5", "3/5", "4/5", "5/5",
                 "1/6", "2/6", "3/6", "4/6", "5/6", "6/6"],
        "draw": "Six stacked bars of the same length in light blue with white dividing lines. Row 1 is one bar labelled 1 UNIT. Row 2 has two equal parts labelled 1/2, 2/2. Row 3 has three equal parts labelled 1/3, 2/3, 3/3. Row 4 has four labelled 1/4 to 4/4. Row 5 has five labelled 1/5 to 5/5. Row 6 has six labelled 1/6 to 6/6. Each label sits near the right edge of its part.",
        "checks": ["Row n has n equal parts", "All rows have the same length"], "avoid": ["highlighted parts"],
    },
    "wall10": {
        "title": "Fraction wall up to tenths", "page": 15,
        "alt": "A fraction wall with rows from one unit down to tenths.",
        "text": ["1 UNIT", "1/2", "2/2", "1/3", "2/3", "3/3", "1/4", "4/4", "1/5", "5/5", "1/6", "6/6", "1/7", "2/7", "3/7",
                 "4/7", "5/7", "6/7", "7/7", "1/8", "8/8", "1/9", "9/9", "1/10", "10/10"],
        "draw": "Ten stacked bars of the same length in light blue with white dividing lines. Row 1 is one bar labelled 1 UNIT. Row n, for n from 2 to 10, has n equal parts labelled 1/n, 2/n and so on up to n/n, each label near the right edge of its part. The last part of the sevenths row is labelled 7/7.",
        "checks": ["Row n has n equal parts", "The seventh row ends with 7/7"], "avoid": ["any row beyond tenths"],
    },
    "cake_groups": {
        "title": "Two groups sharing cakes", "page": 17,
        "alt": "Group 1 has 2 cakes for 5 children; Group 2 has two such sets, 4 cakes for 10 children.",
        "text": ["Group 1", "Group 2"],
        "draw": "Two rows. The first row, labelled Group 1, shows two equal light blue rectangular cakes side by side with five simple stick figure children under them. The second row, labelled Group 2, shows two copies of the first arrangement side by side: two cakes over five children, then two more cakes over five more children.",
        "checks": ["Group 1: 2 cakes, 5 children", "Group 2: 4 cakes, 10 children"], "avoid": ["any share written under a child"],
    },
    "roti_halves": {
        "title": "Three sharing situations with equal shares", "page": 17,
        "alt": "One roti for two children, two rotis for four children and three rotis for six children, every child getting the same share.",
        "text": ["1 roti is divided equally between 2", "2 rotis are divided equally among 4",
                 "3 rotis are divided equally among 6", "1/2", "2/4", "3/6"],
        "draw": "Three panels side by side, separated by vertical lines. Panel 1, heading '1 roti is divided equally between 2': one round roti cut into two halves, two children below, each with a box reading 1/2. Panel 2, heading '2 rotis are divided equally among 4': two rotis, each cut into halves, with two children under each roti, each box reading 2/4. Panel 3, heading '3 rotis are divided equally among 6': three rotis cut into halves, two children under each, each box reading 3/6.",
        "checks": ["2, 4 and 6 children", "Every roti is cut into two equal halves"], "avoid": ["unequal pieces"],
    },
    "fifths_sum": {
        "title": "Adding 2/5 and 1/5 with strips", "page": 26,
        "alt": "Strips cut into five equal parts showing two fifths, one fifth and their sum three fifths.",
        "text": ["2/5", "1/5", "3/5"],
        "draw": "Three rectangular strips of the same size, one below another, each cut into five equal parts by dotted lines. The first has two parts shaded red and is labelled 2/5. The second has one part shaded red and is labelled 1/5. The third has three parts shaded red and is labelled 3/5.",
        "checks": ["Shaded parts are 2, 1 and 3 out of 5"], "avoid": ["unequal parts"],
    },
    "sevenths_sum": {
        "title": "Adding 4/7 and 6/7 with strips", "page": 27,
        "alt": "Strips cut into seven equal parts showing four sevenths, six sevenths and their sum as one whole strip and three sevenths.",
        "text": ["4/7", "6/7", "10/7", "1 3/7"],
        "draw": "Rectangular strips of the same size, each cut into seven equal parts by dotted lines. The first strip has four parts shaded red, labelled 4/7. The second has six parts shaded red, labelled 6/7. Below them, labelled 10/7, a pair of stacked strips: the upper one fully shaded (seven parts) and the lower one with three parts shaded, labelled 1 3/7.",
        "checks": ["The sum shows 7 + 3 = 10 shaded parts"], "avoid": ["unequal parts"],
    },
    "puzzle_circle": {
        "title": "One half, one third and one sixth make a circle", "page": 35,
        "alt": "A circle in six equal parts coloured as one half, one third and one sixth.",
        "text": ["1/2 + 1/3 + 1/6 = 1"],
        "draw": "A circle divided into six equal sectors by dark lines. Three neighbouring sectors on the left are green, two neighbouring sectors on the lower right are orange and the one sector on the upper right is dark blue. Below the circle: 1/2 + 1/3 + 1/6 = 1 with stacked fractions.",
        "checks": ["3 green, 2 orange, 1 blue sector"], "avoid": ["any other fraction"],
    },
    "four_circle": {
        "title": "Four different fractional units make a circle", "page": 35,
        "alt": "A circle in twelve equal parts coloured as one half, one fourth, one sixth and one twelfth.",
        "text": ["1/2 + 1/4 + 1/6 + 1/12 = 1"],
        "draw": "A circle divided into twelve equal sectors by thin lines. Six neighbouring sectors are green, the next three orange, the next two blue and the last one pink, with a thick dark line between colours. Below the circle: 1/2 + 1/4 + 1/6 + 1/12 = 1 with stacked fractions.",
        "checks": ["6, 3, 2 and 1 sectors", "12 sectors in all"], "avoid": ["unequal sectors"],
    },
}

DROP = {}

NOTES = [
    r"Textbook page 169 prints 'We must compare 1/7 and 4/7'; the groups give 1/2 and 4/7, which is what the plan says.",
    r"Textbook page 165: the sevenths row of the fraction wall ends with 1/7; the new wall picture shows 7/7.",
    r"Textbook page 173 labels the lowest-terms parts a, b, e, d; the plan writes a, b, c, d as NCERT's answer page does.",
    r"Printed slips kept: 'Therefore, 2/5 + 1/5 = 3/5?' (page 176), 'What must be third fraction' (page 185), 'The Sulba-sutras shows' (page 183), '12 kgs'.",
    r"NCERT's answer to 'How many fractions lie between 0 and 1?' is 'Uncountable number of fractions' (kept). Strictly they are infinitely many but countable; the old video says 'infinitely many'.",
    r"NCERT prints no answer for Figure it Out 7.3 Q3 or 7.4 Q2 (its answer pages skip them); these are written. A stray 'Try Further!' after the 7.3 Q2 answer is kept there.",
    r"NCERT's answers to 7.3 Q5 and 7.4 Q1 are drawings only; the plan gives the matching and the marked points, with the existing diagrams.",
    r"Old video titles or descriptions use names the textbook does not: 'Ziva' (Meena), 'Ruhee' (Anil) and 'Leeza's method' (Brahmagupta's). The narrations use the textbook names.",
    r"Some old concept pictures carry their own stories (a name 'Joseph' on the subtraction chikki picture, a lassi glass, saplings, watermelon slices); they are kept.",
    r"The old number-line picture for 6/7 - 4/7 already showed the answer, so it now sits on the answer instead of the question.",
    r"The comparing-shares part of section 7.6 (textbook pages 169-172) was in module M3; it now comes in M2 before lowest terms, as in the textbook.",
]
