# -*- coding: utf-8 -*-
# Class 8 Chapter 2, Power Play: word for word with the NCERT chapter. Content is in part1.py to part4.py.
import re
import part1, part2, part3, part4

BOOK_PAGES = (1, 29)          # pages 30-38 of the PDF are the answer pages

PLAN = {
    # 2.1 Experiencing the Power Play
    "M1": ["M1.S1.T1", "N1", "M1.S2.T2", "M1.S3.T3"],
    # 2.2 Exponential Notation and Operations, with the first Figure it Out
    "M2": ["M2.S4.T4", "M2.S5.T5", "M2.S6.T6"],
    # The Stones that Shine, Magical Pond, How Many Combinations
    "M3": ["M3.S7.T7", "M3.S8.T8", "M3.S10.T10", "M3.S11.T11", "M3.S12.T12", "M3.S13.T13"],
    # 2.3 The Other Side of Powers, Power Lines
    "M4": ["M4.S15.T15", "M4.S16.T16", "M4.S17.T17", "M4.S18.T18", "M4.S20.T20", "M4.S21.T21"],
    # 2.4 Powers of 10, Scientific Notation
    "M5": ["M5.S22.T22", "M5.S23.T23"],
    # Did You Ever Wonder, large numbers, A Pinch of History, end-of-chapter Figure it Out, Summary, puzzle
    "M6": ["M6.S25.T25", "M6.S26.T26", "M6.S27.T27", "M6.S28.T28", "M6.S30.T30", "M6.S31.T31",
           "M6.S29.T29", "M6.S32.T32", "NPZ"],
}

NEW_TOPICS = {
    "N1": {"name": "Questions: An Impossible Venture!", "like": "M1.S3.T3", "kind": "questions"},
    "NPZ": {"name": "Questions: Puzzle Time - Tremendous in Ten!", "like": "M6.S31.T31", "kind": "questions"},
}

CONTENT = {}
for part in (part1, part2, part3, part4):
    CONTENT.update(part.CONTENT)


# The plain-text copy of a question or answer (core/solutions/schema.py, tex_to_plain) turns 10^{20} into "10²0" and
# cannot read a \frac with braces inside it. Both are rewritten here in a form that renders the same.
def _group(s, i):
    depth = 0
    for j in range(i, len(s)):
        depth += {"{": 1, "}": -1}.get(s[j], 0)
        if depth == 0:
            return s[i + 1:j], j + 1
    raise ValueError("unbalanced braces: " + s)


def _plain_safe(s):
    out, i = "", 0
    while True:
        j = s.find(r"\frac{", i)
        if j < 0:
            out += s[i:]
            break
        top, k = _group(s, j + 5)
        bottom, end = _group(s, k)
        if "{" in top or "{" in bottom:
            out += s[i:j] + "{" + top + r" \over " + bottom + "}"
        else:
            out += s[i:end]
        i = end
    return re.sub(r"\^\{([23][^{}]+)\}", r"^{{\1}}", out)


for entries in CONTENT.values():
    for e in entries:
        if e["kind"] == "q":
            for field in ("q", "a", "steps"):
                e[field] = [_plain_safe(x) for x in e[field]]
            e["answer"] = _plain_safe(e["answer"])

FOLD_ROWS = ["0.002 cm", "0.004 cm", "0.008 cm", "0.016 cm", "0.032 cm", "0.064 cm", "0.128 cm", "0.256 cm",
             "0.512 cm", "1.024 cm", "2.048 cm", "4.096 cm", "8.192 cm", "16.384 cm", "32.768 cm", "65.536 cm",
             "≈ 131 cm"]

FIGURES = {
    "fold_table": {
        "title": "Folding paper: thickness after folds 1 to 17", "page": 2,
        "alt": "A table of the thickness of a folded sheet after each of 1 to 17 folds.",
        "text": ["Fold", "Thickness"] + ["%d: %s" % (i, t) for i, t in enumerate(FOLD_ROWS, 1)],
        "draw": "A table in three side-by-side blocks, each with the two column headings Fold and Thickness. "
                "Left block, six rows: 1, 0.002 cm; 2, 0.004 cm; 3, 0.008 cm; 4, 0.016 cm; 5, 0.032 cm; 6, 0.064 cm. "
                "Middle block, six rows: 7, 0.128 cm; 8, 0.256 cm; 9, 0.512 cm; 10, 1.024 cm; 11, 2.048 cm; 12, 4.096 cm. "
                "Right block, five rows: 13, 8.192 cm; 14, 16.384 cm; 15, 32.768 cm; 16, 65.536 cm; 17, ≈ 131 cm.",
        "checks": ["Folds 1 to 17 appear once each", "Each thickness is double the one before",
                   "Fold 17 is written as ≈ 131 cm"],
        "avoid": ["any fold beyond 17"],
    },
    "blank_tables": {
        "title": "Folding paper: thickness table to fill, folds 18 to 45", "page": 2,
        "alt": "Three tables of fold number and thickness for folds 18 to 45 with most thickness cells empty.",
        "text": ["Fold", "Thickness", "18: ≈ 262 cm", "19: ≈ 524 cm", "20: ≈ 10.4 m", "27: ≈ 1.3 km"],
        "draw": "Three separate tables one below the other, each with columns Fold and Thickness. Table 1, in three "
                "side-by-side blocks: folds 18, 19, 20 with ≈ 262 cm, ≈ 524 cm, ≈ 10.4 m; folds 21, 22, 23 with empty "
                "cells; folds 24, 25, 26 with empty cells. Table 2, in two blocks: folds 27 (≈ 1.3 km) and 28 (empty); "
                "folds 29 and 30 (empty). Table 3, in three blocks: folds 31 to 35, folds 36 to 40, folds 41 to 45, all "
                "with empty thickness cells.",
        "checks": ["Only folds 18, 19, 20 and 27 have a thickness filled in", "Folds 18 to 45 appear once each"],
        "avoid": ["any value in a cell that must be empty"],
    },
    "growth_table": {
        "title": "Folding paper: growth over every 10 folds", "page": 3,
        "alt": "A table showing that over every 10 folds the thickness becomes 1024 times larger.",
        "text": ["Fold", "Thickness", "Times increased by", "0 to 10", "1.024 cm - 0.001 cm = 1.023 cm",
                 "1.024 ÷ 0.001 = 1024", "10 to 20", "10.485 m - 1.024 cm ≈ 10.474 m", "10.485 m ÷ 1.024 cm = 1024",
                 "20 to 30", "10.737 km - 10.485 m ≈ 10.726 km", "10.737 km ÷ 10.485 m = 1024", "30 to 40",
                 "10995 km - 10.737 km ≈ 10984.2 km", "10995 km ÷ 10.737 km = 1024"],
        "draw": "A table with three columns headed Fold, Thickness, Times increased by, and four rows. Row 1: "
                "0 to 10 | 1.024 cm - 0.001 cm = 1.023 cm | 1.024 ÷ 0.001 = 1024. Row 2: 10 to 20 | 10.485 m - 1.024 cm "
                "≈ 10.474 m | 10.485 m ÷ 1.024 cm = 1024. Row 3: 20 to 30 | 10.737 km - 10.485 m ≈ 10.726 km | "
                "10.737 km ÷ 10.485 m = 1024. Row 4: 30 to 40 | 10995 km - 10.737 km ≈ 10984.2 km | "
                "10995 km ÷ 10.737 km = 1024.",
        "checks": ["Four rows", "Every row ends in = 1024"],
        "avoid": ["any extra row"],
    },
    "prime_ladder": {
        "title": "32400 divided by primes again and again", "page": 4,
        "alt": "A division ladder that splits 32400 into the primes 2, 2, 2, 2, 5, 5, 3, 3, 3, 3.",
        "text": ["32400", "16200", "8100", "4050", "2025", "405", "81", "27", "9", "3", "1", "2", "5"],
        "draw": "A repeated division ladder with the divisor to the left of a vertical bar and the number to its right, "
                "stepping down. Rows (divisor, number): 2, 32400; 2, 16200; 2, 8100; 2, 4050; 5, 2025; 5, 405; 3, 81; "
                "3, 27; 3, 9; 3, 3; then 1 alone at the bottom.",
        "checks": ["Four divisions by 2, two by 5 and four by 3", "The last number is 1"],
        "avoid": ["a factor tree"],
    },
    "stones_tree": {
        "title": "The Stones that Shine: daughters, baskets, keys and rooms", "page": 5,
        "alt": "A tree diagram from a king to 3 daughters, each with 3 baskets, each basket with 3 keys, each key with 3 rooms.",
        "text": ["King", "daughters", "baskets", "keys", "rooms"],
        "draw": "A tree diagram drawn top to bottom. The word King at the top branches into 3 daughters (3 girls' faces in "
                "three coloured groups). Each daughter branches into 3 baskets (9 baskets). Each basket branches into 3 "
                "keys (27 keys). Each key branches into 3 rooms, drawn as short prongs (81 rooms). Labels with arrows on "
                "the right: daughters, baskets, keys, rooms.",
        "checks": ["3 daughters, 9 baskets, 27 keys, 81 rooms"],
        "avoid": ["any counts or products written on the picture"],
    },
    "caps_dresses": {
        "title": "Caps and dresses that can be combined", "page": 8,
        "alt": "Two drawings of 3 caps above 4 outfits: one cap joined to all 4 outfits, and one outfit joined to all 3 caps.",
        "text": [],
        "draw": "Two drawings side by side, each with a row of 3 different coloured caps above a row of 4 different "
                "outfits (a top with shorts). In the left drawing, 4 arrows go from the first cap down to each of the 4 "
                "outfits. In the right drawing, 3 arrows go from the first outfit up to each of the 3 caps.",
        "checks": ["3 caps and 4 outfits in each drawing", "4 arrows on the left, 3 arrows on the right"],
        "avoid": ["any numbers", "shoes or hats of another kind"],
    },
    "moon_ladder": {
        "title": "A ladder from the Earth to the Moon", "page": 18,
        "alt": "A sketch of a ladder from the Earth to the Moon with 20 cm between steps and a total length of 3,84,400 km.",
        "text": ["Earth", "Moon", "20 cm", "3,84,400 km"],
        "draw": "A simple line sketch. A large circle labelled Earth on the left and a smaller circle labelled Moon on the "
                "right. A horizontal ladder starts at the Earth, followed by a dotted line to the Moon. Two dashed lines mark "
                "the gap between two neighbouring steps, labelled 20 cm. A long double-headed arrow below, from the Earth "
                "to the Moon, is labelled 3,84,400 km.",
        "checks": ["The gap between two steps is labelled 20 cm", "The full distance is labelled 3,84,400 km"],
        "avoid": ["the number of steps"],
    },
    "power_line_four": {
        "title": "The powers of 4 along a line, with jumps", "page": 11,
        "alt": "A vertical line of the powers of 4 from 4 to the power -2 up to 4 to the power 8, with arrows showing jumps between them.",
        "text": ["4⁸ 65536", "4⁷ 16384", "4⁶ 4096", "4⁵ 1024", "4⁴ 256", "4³ 64", "4² 16", "4¹ 4", "4⁰ 1",
                 "4⁻¹ 1/4", "4⁻² 1/16", "÷ 4", "× 16", "÷ 16", "× 4", "4⁸ ÷ 4³", "4³ × 4²", "4⁷ × 4⁻²",
                 "65536 ÷ 64", "64 × 16", "16384 × 1/16"],
        "draw": "A vertical line with eleven tick marks. From top to bottom the power is on the left of each tick and its "
                "value on the right: 4⁸ 65536, 4⁷ 16384, 4⁶ 4096, 4⁵ 1024, 4⁴ 256, 4³ 64, 4² 16, 4¹ 4, 4⁰ 1, 4⁻¹ 1/4, "
                "4⁻² 1/16. A curved arrow on the left from 4⁸ down to 4⁷ labelled ÷ 4. A curved arrow on the right from "
                "4⁶ up to 4⁸ labelled × 16. A curved arrow on the left from 4³ down to 4¹ labelled ÷ 16. A curved arrow "
                "on the right from 4¹ up to 4² labelled × 4. To the left of 4⁵ three branches that meet at it: 4⁸ ÷ 4³, "
                "4³ × 4², 4⁷ × 4⁻². To the right of 1024 three branches that meet at it: 65536 ÷ 64, 64 × 16, "
                "16384 × 1/16.",
        "checks": ["Eleven ticks", "All six branch expressions equal 1024"],
        "avoid": ["any missing power between 4⁻² and 4⁸"],
    },
}

DROP = {}

NOTES = [
    r"Textbook slip corrected: the 3-digit passwords list prints 997, 997, 999; written as 997, 998, 999.",
    r"NCERT answer slip corrected: 172 = 1 × 10^2 + 7 + 10^1 + 2 × 10^0 is written with 7 × 10^1.",
    r"NCERT answer slip corrected: chapter-end Q8(iii) says 2^100 is greater than 10^2; written as greater than 100^2.",
    r"NCERT's answer to chapter-end Q12 is only (vi); (v) 2 × 10^9 is the same number, so the plan answers (v), (vi). The old video on this answer also gives both.",
    r"Chapter-end Q12 prints two choices labelled (ii); the first is labelled (i), as on NCERT's answer page.",
    r"Textbook slip corrected: the trillion row prints 1,00,000,000,000; written as 1,000,000,000,000.",
    r"Textbook maths corrected: 5-10 minutes is 3 × 10^2 to 6 × 10^2 seconds (printed 4 × 10^2 to 8 × 10^2).",
    r"Textbook maths corrected: 90 minutes is 5.4 × 10^3 seconds (printed 5.5 × 10^3).",
    r"Textbook maths corrected: 298 days is 2.57 × 10^7 seconds (printed 2.65 × 10^7).",
    r"Textbook maths corrected: 2-3 lakh years is 6.3 × 10^12 to 9.5 × 10^12 seconds (printed 7 × 10^12 to 9 × 10^12).",
    r"Rough roundings kept as printed: 20 folds as about 10.4 m (10.49 m), 10^3 seconds as 16.6 minutes, 10^4 seconds as 2.7 hours.",
    r"NCERT's answer to chapter-end Q2 is 200 bottles, which does not count the 5 bottles already there (205 with them). Kept as printed.",
    r"The answer to 'how many rooms' ends with 81 × 3 = 243 as printed, although the number of rooms is 81.",
    r"Printed slips kept: 'Exponents of the form 5^n are called powers of 5'; 'products where exponents are the same letter-numbers' (means bases); 'Halving 16 cm' after '16 units'; 'an trillion'; 'becterial'; 'like as you do it often'; two sections numbered 2.5; '2000 rupees' as the highest Indian note.",
    r"NCERT's answer for marking the Earth on the number line is only a drawing; the answer shows the picture with its three labels.",
    r"The caption sentence 'A picture of a starling murmuration over a farm in the UK' is left out because the photo is not in the plan; the rest of the caption is kept.",
    r"Old video descriptions use the names Laksh and Ruhee in places where the lesson text says Estu and Roxie.",
    r"The open-icon line 'The following table lists the thickness after each fold' asks nothing, so it stays in the lesson.",
    r"The existing lesson picture of the power line of 4 shows 16384 ÷ 16 where the textbook figure has 16384 × 1/16; both are correct. A picture of the textbook figure is added beside it.",
    r"Several worked-solution videos for chapter-end questions sit on 'Practice' lesson concepts (statements, circle the same numbers, locker, units digit, simplify, power line of 7, greater number, bottles, clothing and bees, number names). They were left there.",
]
