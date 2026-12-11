# Class 7 Chapter 14, Constructions and Tilings: word for word with the NCERT chapter (Part II, chapter 6).
# Lesson and question content is in part1.py (modules M1, M2) and part2.py (M3, M4, M5); pictures are in figs.py.

from part1 import CONTENT as CONTENT_1
from part2 import CONTENT as CONTENT_2
from figs import FIGURES

BOOK_PAGES = (1, 28)          # the PDF has no answer pages

PLAN = {
    "M1": ["M1.S1.T1", "M1.S2.T2", "M1.S3.T3", "M1.S4.T4", "N1", "M1.S5.T5", "M1.S6.T6", "M1.S7.T7", "N2", "N3"],
    "M2": ["M2.S8.T8", "N4", "M2.S9.T9", "M2.S10.T10", "M2.S11.T11", "M2.S12.T12", "M2.S13.T13", "N5", "M2.S14.T14",
           "N6", "N7", "N8", "N9", "N10"],
    "M3": ["M3.S15.T15", "M3.S16.T16", "M3.S17.T17", "M3.S18.T18", "M3.S19.T19", "M3.S20.T20", "M3.S21.T21"],
    "M4": ["N11", "N12", "M4.S22.T22", "M4.S23.T23", "M4.S24.T24", "M4.S25.T25", "M4.S26.T26", "M4.S27.T27", "N13"],
    "M5": ["M5.S28.T28"],
}

NEW_TOPICS = {
    "N1": {"name": "Questions: Constructing the Perpendicular Bisector", "like": "M1.S3.T3", "kind": "questions"},
    "N2": {"name": "Construction Methods in Śulba-Sūtras", "like": "M1.S6.T6", "kind": "lesson",
           "summary": "The Śulba-Sūtras construct the perpendicular bisector using a rope."},
    "N3": {"name": "Questions: Figure it Out (Rope Constructions)", "like": "M1.S5.T5", "kind": "questions"},
    "N4": {"name": "Questions: Angle Bisection for a Design", "like": "M2.S11.T11", "kind": "questions"},
    "N5": {"name": "Questions: A Line Parallel to a Given Line", "like": "M2.S11.T11", "kind": "questions"},
    "N6": {"name": "Arch Designs: Trefoil Arch", "like": "M2.S13.T13", "kind": "lesson",
           "summary": "A trefoil arch is drawn on support lines."},
    "N7": {"name": "Questions: Trefoil Arch", "like": "M2.S11.T11", "kind": "questions"},
    "N8": {"name": "Arch Designs: A Pointed Arch", "like": "M2.S13.T13", "kind": "lesson",
           "summary": "A pointed arch is drawn on two supporting line segments of equal length."},
    "N9": {"name": "Questions: A Pointed Arch", "like": "M2.S11.T11", "kind": "questions"},
    "N10": {"name": "Questions: Figure it Out (Arch Designs)", "like": "M2.S12.T12", "kind": "questions"},
    "N11": {"name": "Tangrams", "like": "M4.S22.T22", "kind": "lesson",
            "summary": "A square divided into seven tangram pieces that can be rearranged into figures."},
    "N12": {"name": "Questions: Figure it Out (Tangrams)", "like": "M4.S26.T26", "kind": "questions"},
    "N13": {"name": "Questions: Tiling the Entire Plane", "like": "M4.S23.T23", "kind": "questions"},
}

CONTENT = {}
CONTENT.update(CONTENT_1)
CONTENT.update(CONTENT_2)

DROP = {}

NOTES = [
    r"Page 12 prints 'triangle ABC is congruent to XYZ' without the triangle sign before XYZ; left as printed.",
    r"Page 25 says a tiled region must have an equal number of 'black tiles and white tiles' where it means black and white squares; left as printed.",
    r"Page 17 prints '60 + 60 = 120 degrees' without degree signs on the 60s; left as printed. Page 7 prints 'the parts of the rope that has gone'; left as printed.",
    r"Page 21: several tangram silhouettes are not drawn to exact tangram proportions. The written sample answer gives piece positions for six of the ten figures (C, M, windmill and zigzag checked by code; cat and duck read from the printed drawing) and only a method for the other four (boat-like bird, fish, running person, last figure).",
    r"The PDF has no answer pages: where the chapter text gives no answer, the working was written by us.",
    r"Questions the chapter text answers only partly: 'Construct this arch shape' shows the book's support-line text as its answer; the 70 degree gap question has a written answer that uses the book's equation.",
    r"Two lesson concepts changed places to follow book order: the eight-petal design now comes before the bisection steps, and the 120 degree concept before the 60 degree construction, so their videos play in that order too.",
    r"Sections the old plan did not have are now added: Sulba-Sutra rope constructions, arch designs and tangrams.",
]
