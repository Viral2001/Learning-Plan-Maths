# Class 8 Chapter 14, Area (NCERT Part II, Chapter 7): word for word with the NCERT chapter.
from part1 import CONTENT1, PLAN_M1
from part2 import CONTENT2, PLAN_M2
from part3 import CONTENT3, PLAN_M3
from figures import FIGURES

BOOK_PAGES = (1, 24)          # PDF pages 25-29 are learning material sheets; there are no answer pages

PLAN = {
    # Each Figure it Out set stays together where the book prints it, so M1.S7.T7 and M2.S19.T19 are no longer needed.
    "M1": PLAN_M1,
    "M2": PLAN_M2,
    "M3": PLAN_M3,
}

NEW_TOPICS = {
    "N1": {"name": "Questions: Four Equal Parts of a Square", "like": "M1.S3.T3", "kind": "questions"},
}

CONTENT = {}
for part in (CONTENT1, CONTENT2, CONTENT3):
    CONTENT.update(part)

DROP = {}

NOTES = [
    r"The textbook PDF (Part II) has no answer pages: answers the chapter text does not print are written step by step.",
    r"The section heading is printed 'Rectangle and Squares' (singular); kept as printed.",
    r"Page 168 prints x + y = 180 and u + v = 180 without the degree sign; kept as printed.",
    r"Figure it Out (triangles) Q1: the 4 cm and 5cm labels have no dimension arrows; read as the whole sides BC and EF.",
    r"Fig. 7.1 gives the lengths 4 and 5 without units; the older pictures of that question show them in cm.",
    r"Older pictures on several lesson concepts come from worked examples that are now removed (8 cm by 5 cm triangle, obtuse triangle, 8 cm by 6 cm rectangle, parallel lines, reflection, quadrilateral, pentagon, parallelograms, rhombuses, trapeziums). They are kept, but show values the book does not give.",
    r"Several lesson-concept videos solve a Figure it Out or in-text question (missing sidelengths, three triangles, altitude BY, quadrilateral, seven parallelograms, rhombus 20 by 15, four trapeziums, 161.29 sq. cm). They stay on their practice concepts.",
    r"The sample answers for the largest and smallest city (Delhi, Hulunbuir, Mahe, Vatican City and their areas) are outside facts; the older videos give a method only. Please have them checked.",
]
