# -*- coding: utf-8 -*-
"""Class 8, Chapter 5, Number Play: NCERT word-for-word content. The text is in part1.py (5.1), part2.py (5.2)
and part3.py (5.3, the last Figure it Out, Summary, Puzzle Time)."""
import os
import runpy

_here = os.path.dirname(os.path.abspath(__file__))
_parts = [runpy.run_path(os.path.join(_here, "part%d.py" % n)) for n in (1, 2, 3)]

BOOK_PAGES = (1, 24)

PLAN = {
    "M1": ["M1.S1.T1", "M1.S2.T2", "M1.S3.T3", "M1.S5.T5", "M1.S6.T6", "M1.S7.T7", "M1.S8.T8", "M1.S10.T10",
           "M1.S11.T11", "M1.S13.T13", "M1.S14.T14", "M1.S15.T15"],
    "M2": ["M2.S16.T16", "M2.S17.T17", "M2.S18.T18", "M2.S19.T19", "M2.S20.T20", "N1", "N2", "M2.S21.T21",
           "M2.S22.T22", "M2.S24.T24", "M2.S25.T25", "M2.S27.T27", "M2.S28.T28", "M2.S29.T29"],
    "M3": ["M3.S30.T30", "M3.S31.T31", "M3.S32.T32", "M3.S33.T33"],
}

NEW_TOPICS = {
    "N1": {"name": "A Shortcut for Divisibility by 3", "like": "M2.S18.T18", "kind": "lesson",
           "summary": "A number is divisible by 3 if the sum of its digits is divisible by 3."},
    "N2": {"name": "Questions: A Shortcut for Divisibility by 3", "like": "M2.S19.T19", "kind": "questions"},
}

CONTENT = {}
for _p in _parts:
    CONTENT.update(_p["CONTENT"])

FIGURES = {
    "tree_3456": {
        "title": "Signs between 3, 4, 5 and 6", "page": 2,
        "alt": "A tree diagram that starts at 3 and branches with a plus or a minus sign to 4, then to 5, then to 6, "
               "giving eight paths. The first two paths are written out as 3 + 4 + 5 + 6 and 3 + 4 + 5 - 6.",
        "text": ["3", "4", "5", "6", "+", "-", "3 + 4 + 5 + 6", "3 + 4 + 5 - 6"],
        "draw": "A left-to-right tree diagram. One node 3 at the far left. From 3, an upper branch labelled + and a "
                "lower branch labelled - each lead to a node 4. From each 4, an upper branch labelled + and a lower "
                "branch labelled - lead to a node 5 (four nodes 5). From each 5, an upper branch labelled + and a "
                "lower branch labelled - lead to a node 6 (eight nodes 6 in one column). From the top node 6 a dashed "
                "arrow points right to the red text 3 + 4 + 5 + 6. From the second node 6 a dashed arrow points right "
                "to the red text 3 + 4 + 5 - 6. No other expression and no value is written.",
        "checks": ["Eight end nodes, each 6", "Only two expressions are written out", "No values are shown"],
        "avoid": ["the value of any expression", "more than two written expressions"],
    },
    "even_pairs": {
        "title": "Two cases that give a multiple of 4", "page": 6,
        "alt": "Two dot pictures. In the first, p rows of four and q rows of four join to make p + q rows of four. "
               "In the second, two groups that each have two extra dots join, and the extra dots make one more full "
               "row, giving p + q + 1 rows of four.",
        "text": ["p rows", "q rows", "(p + q) rows", "1 row", "(p + q + 1) rows", "+", "=",
                 "4p + 4q = 4(p + q)", "(4p + 2) + (4q + 2) = 4(p + q + 1)"],
        "draw": "Two panels, one above the other. Top panel: a box of blue dots in rows of 4 (first and last row "
                "shown with a vertical dotted gap between them) with a double arrow labelled p rows; a plus sign; a "
                "box of yellow dots in rows of 4 with a double arrow labelled q rows; an equals sign; the two boxes "
                "stacked, blue above yellow, with a double arrow labelled (p + q) rows. Caption: 4p + 4q = 4(p + q). "
                "Bottom panel: a box of blue dots in rows of 4 with 2 extra blue dots below on the left, a double "
                "arrow labelled p rows beside the full rows; a plus sign; a box of yellow dots in rows of 4 with 2 "
                "extra yellow dots below on the left, a double arrow labelled q rows; an equals sign; the joined "
                "picture: the blue full rows, then one full row made of the 2 extra blue dots and the 2 extra yellow "
                "dots, then the yellow full rows, with arrows labelled p rows, 1 row and q rows and one long arrow "
                "labelled (p + q + 1) rows. Caption: (4p + 2) + (4q + 2) = 4(p + q + 1).",
        "checks": ["Every full row has exactly four dots",
                   "The lower joined picture has one row made of two blue and two yellow dots",
                   "No dot is left over in either joined picture"],
        "avoid": ["any left-over dot in a joined picture"],
    },
    "rows_mj": {
        "title": "j rows of seven, taken m times", "page": 8,
        "alt": "Dots in rows of seven: a block of j rows repeated m times.",
        "text": ["j rows", "j rows", "j rows", "m times"],
        "draw": "Three equal rectangular blocks one below the other, each holding blue dots in rows of 7 (show the "
                "first and last row of each block with a dotted gap between them). A vertical dotted gap between the "
                "second and the third block. Each block has a double arrow on its right labelled j rows. One long "
                "double arrow beside all the blocks is labelled m times.",
        "checks": ["Exactly seven dots in every row", "All blocks are the same size"],
        "avoid": ["numbers in place of the letters j and m"],
    },
    "rows_12": {
        "title": "m rows of twelve", "page": 9,
        "alt": "A rectangle of dots with 12 in each row and m rows.",
        "text": ["12", "m rows", "A factor of 12 covers a row fully.", "Hence, it covers all multiples of 12 fully."],
        "draw": "A rectangle of blue dots. Show the top row and the bottom row, each drawn as three dots, a dotted "
                "gap and three dots, with a vertical dotted gap between the two rows. A horizontal double arrow above "
                "the rectangle labelled 12. A vertical double arrow on the right labelled m rows. Caption below: A "
                "factor of 12 covers a row fully. Hence, it covers all multiples of 12 fully.",
        "checks": ["The width is labelled 12", "The height is labelled m rows"],
        "avoid": ["a number in place of the letter m"],
    },
    "blocks_427": {
        "title": "The remainder of 427 divided by 9", "page": 13,
        "alt": "427 drawn as four blocks of 99 and 1, two blocks of 9 and 1, and seven ones. Four of the ones are "
               "ringed as the remainder 4, and the other nine ones are ringed as one more 9.",
        "text": ["99", "9", "1", "4", "(Remainder)"],
        "draw": "On the left, four long blue bars each marked 99, each with one small yellow square marked 1 at its "
                "right end. In the middle, two short green bars each marked 9, each with one small yellow square "
                "marked 1. On the right, seven separate small yellow squares marked 1. A dashed oval goes round the "
                "four small squares next to the blue bars, with an arrow to the words 4 (Remainder). A dashed circle "
                "goes round the two small squares next to the green bars together with the seven separate squares, "
                "with an arrow to the number 9.",
        "checks": ["Four bars of 99, two bars of 9 and seven separate ones",
                   "The dashed oval holds exactly four small squares",
                   "The dashed circle holds exactly nine small squares"],
        "avoid": ["any other grouping of the ones"],
    },
    "blocks_7309": {
        "title": "7309 as a multiple of 9 and the digit sum", "page": 14,
        "alt": "On the left, 7309 drawn as seven blocks of 999 and 1, three blocks of 99 and 1, and nine ones. On "
               "the right, the blocks of 999 and 99 are set apart as a multiple of 9, leaving 7 + 3 + 9 ones.",
        "text": ["7 × 1000", "3 × 100", "9 × 1", "7 × 999", "3 × 99", "7", "3", "9", "999", "99", "1",
                 "This is a multiple of 9", "So, we need to just consider this part (i.e., 7 + 3 + 9 = 19)"],
        "draw": "Two halves separated by a vertical line. Left half, three columns headed 7 × 1000, 3 × 100 and 9 × 1: "
                "seven purple bars marked 999, each with a small yellow square marked 1; three blue bars marked 99, "
                "each with a small yellow square marked 1; nine small yellow squares marked 1. Right half, columns "
                "headed 7 × 999 and 3 × 99, then columns headed 7, 3 and 9: seven purple bars marked 999 with no "
                "squares; three blue bars marked 99 with no squares; then groups of 7, 3 and 9 small yellow squares "
                "marked 1. A curly bracket under the bars on the right is labelled This is a multiple of 9. A curly "
                "bracket under the squares is labelled So, we need to just consider this part (i.e., 7 + 3 + 9 = 19).",
        "checks": ["Seven bars of 999 and three bars of 99 in each half", "Exactly 19 small squares in each half"],
        "avoid": ["any bar marked 9"],
    },
    "table_blank": {
        "title": "Divisibility table to fill in", "page": 18,
        "alt": "A table of ten numbers against the divisors 2, 3, 4, 5, 6, 8, 9, 10 and 11. Only the row for 128 is "
               "filled in.",
        "text": ["Number", "Divisible by", "2", "3", "4", "5", "6", "8", "9", "10", "11", "128", "Yes", "No", "990",
                 "1586", "275", "6686", "639210", "429714", "2856", "3060", "406839"],
        "draw": "A table. The first column is headed Number. The other nine columns share the heading Divisible by "
                "and are headed 2, 3, 4, 5, 6, 8, 9, 10, 11. The number rows are 128, 990, 1586, 275, 6686, 639210, "
                "429714, 2856, 3060, 406839. Only the row for 128 is filled: Yes under 2, No under 3, Yes under 4, "
                "No under 5, No under 6, Yes under 8, No under 9, No under 10, No under 11. Every cell of the other "
                "nine rows is empty.",
        "checks": ["Ten number rows", "Only the row for 128 is filled", "The row for 128 reads Yes under 4"],
        "avoid": ["any Yes or No in the rows below 128"],
    },
}

DROP = {}

NOTES = [
    r"Textbook page 129, the filled sample row of the divisibility table says 128 is not divisible by 4. It is (4 x 32): written Yes, as NCERT's answer table also does.",
    r"Textbook page 128, step 2 of the 320185 table labels the blocks 3 x 10,000 and 0 x 100. Correct place values written: 3 x 1,00,000 and 0 x 1000.",
    r"Textbook page 128, the sentence after that table names 3,28,105 although the table works with 320185 (both give -3). Left as printed.",
    r"Textbook page 133, Q14 prints 'the product of these consecutive integers'; written 'three', as NCERT's answer page prints it.",
    r"NCERT's answer to page 133 Q13, Case I, says only R1 = 0 and R2 not equal to R3, which allows 0, 0, 1 (sum 1). Added 'with R2 and R3 not 0'.",
    r"Textbook page 125 says the single digit left by adding digits is the remainder on division by 9; for a multiple of 9 that digit is 9 and the remainder is 0. Left as printed.",
    r"NCERT's answers give one solution where more exist: ON + ON + ON = PO also 17 and 24; L2N x 2 = 2NP also 124 x 2; PP x QQ = PRP also 33 x 11 and 44 x 11. Printed answers kept; the old videos show all of them.",
    r"NCERT's answer to page 126 Q2 lists the even digits as 2, 4, 6, 8 (no 0) and names only (2, 8, 8) for the sum 18; the answer 288 is correct. Left as printed.",
    r"Printed slips kept: 'five consecutive number' (page 122 Q2 answer), 'The, first number' (Q4 answer), 'a 6-digit number that it is divisible' (page 133 Q10), 'ends with 0 and 5', 'sum of th digits', 'divisiblility', and 'hudred' in the riddle answer.",
    r"NCERT's answer to page 123 Q7 says 'For visual method refer P. 120 of the textbook'; kept. The existing solution picture uses n and m rows where the answer uses p and q.",
    r"The existing picture of the filled divisibility table sat on the question side and gave the answer away; it is now the solution picture, and the question has a new blank-table placeholder.",
    r"The videos on the practice cards that solve one particular book question now sit on that question's answer.",
    r"The video on old concept C70 tests 2856 and 3060 for 4 and 8; these numbers are not part of the book's question.",
]
