# NCERT word-for-word spec, Class 8 Chapter 3 "A Story of Numbers". Content: part1.py (module M1),
# part2.py (module M2), part3.py (module M3); new pictures: figures.py.
from part1 import C as C1
from part2 import C as C2
from part3 import C as C3
from figures import FIGURES

BOOK_PAGES = (1, 34)

PLAN = {
    "M1": ["M1.S1.T1", "M1.S2.T2", "M1.S3.T3", "M1.S4.T4", "M1.S5.T5", "M1.S6.T6"],
    "M2": ["M2.S8.T8", "M2.S9.T9", "M2.S11.T11", "M2.S12.T12", "M2.S14.T14", "M2.S15.T15", "M2.S16.T16", "M2.S17.T17",
           "M2.S18.T18", "M2.S19.T19", "M2.S21.T21", "M2.S20.T20", "N1"],
    "M3": ["M3.S22.T22", "M3.S23.T23", "M3.S24.T24", "M3.S25.T25", "M3.S26.T26", "M3.S27.T27", "M3.S28.T28", "M3.S29.T29"],
}

NEW_TOPICS = {
    "N1": {"name": "Questions: Figure it Out", "like": "M2.S21.T21", "kind": "questions"},
}

CONTENT = {}
for _part in (C1, C2, C3):
    CONTENT.update(_part)

DROP = {}

NOTES = [
    r"Book misprint, page 59: 2367 is printed in Roman numerals as MMCCCLXII (that is 2362); written as MMCCCLXVII.",
    r"Book misprint, page 62: in the base-5 grouping the fourth step says 'previous landmark number (5)'; written as (25).",
    r"Book misprint, pages 64-65: the regrouping figure of 87 + 78 shows 16 strokes and a result with 6 strokes; the correct sum is 1 coil, 6 heels, 5 strokes. The new figure and answer show 5 strokes.",
    r"Book misprint, page 75: the Mayan card prints (3)×10 as the last term; written as (0)×1 so that the total is 1660.",
    r"Book misprint, page 56 map: the Bakairi names for 4 and 5 are printed as 'ahage ahage tokale' and 'ahage ahage ahage' (that is 5 and 6); the new map figure shows 4 = ahage ahage, 5 = ahage ahage tokale.",
    r"Book slip kept as printed, page 76: the text says 'a dot' but the symbol printed beside it is the shell; the plan shows a dot.",
    r"Book slip kept as printed: NCERT's answer to page 80 Q1 says 'Hong' where it means Heng.",
    r"Book slip kept as printed: NCERT's answer to page 69 Q1 says 'No, its not'.",
    r"Please check: NCERT's answer to page 80 Q2 ends 'In Base-2 system, and the Gumulgal system there are only two landmark numbers'. Base 2 has endlessly many landmark numbers (1, 2, 4, 8, ...); it has only two digits. Kept as printed.",
    r"Please check: NCERT's answer to 'What can we conclude about the product of a number and 10' is only 'We get the next landmark number', which is exact only for a landmark number; for other numbers every symbol moves to the next landmark. Kept as printed.",
    r"Page 63 Figure it Out Q1 refers to 'Table 2', but the base-5 symbol chart in the chapter has no table number.",
    r"NCERT's 'Does this property hold true in the base-5 system? Does this hold for any number system with a base?' has the one answer 'Yes, Yes.'; split into two question pairs, each answered 'Yes.'",
    r"The existing base-4 answer picture and its video use a dot, a stick and a square; NCERT's answer (now in the text) uses an angle mark, a triangle and a square. Both are correct.",
    r"The existing Mesopotamian answer picture shows the five numbers in place value columns; NCERT's answer uses landmark symbols, added as a new picture beside it.",
    r"Old lesson pictures show examples that are not in the book (2153, 89, 121 × 10, 4000, 5072 and others); they are kept.",
    r"Some old video titles or descriptions do not match what the video narrates: the base-3 video narrates base 4 with the number 25; the 4000 grouping video narrates 3605; the 5072 rod video narrates 1023; the 4072 zero video narrates 302; the Egyptian reading video narrates 1023; the Mayan reading video narrates 721.",
    r"Egyptian symbols inside sentences are typed as Unicode hieroglyphs (coil, lotus, finger); a device without that font shows a box, though the pictures show the symbols.",
]
