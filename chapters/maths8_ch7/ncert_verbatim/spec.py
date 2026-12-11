# NCERT word-for-word spec, Class 8 Chapter 7 "Proportional Reasoning-1". Content: part1.py (7.1 to the first
# Figure it Out), part2.py (Rule of Three to Activity 2), part3.py (sharing, units, summary, puzzle);
# new pictures: figures.py.
from part1 import C as C1
from part2 import C as C2
from part3 import C as C3
from figures import FIGURES

BOOK_PAGES = (1, 20)     # pages 21-22 are blank dot-grid sheets, 23-30 are NCERT's answers

PLAN = {
    "M1": ["M1.S1.T1", "N1", "M1.S2.T2", "M1.S3.T3"],
    "M2": ["M2.S5.T5", "M2.S6.T6", "M2.S7.T7", "M2.S9.T9", "M2.S10.T10", "M2.S11.T11", "N2", "N3", "M2.S8.T8"],
    "M3": ["M3.S13.T13", "M3.S14.T14", "M3.S21.T21", "M3.S22.T22", "M3.S15.T15", "M3.S16.T16", "M3.S17.T17",
           "M3.S19.T19", "N4", "M3.S23.T23"],
    "M4": ["M4.S24.T24", "M4.S25.T25", "M4.S26.T26", "M4.S27.T27", "M4.S28.T28", "M4.S30.T30"],
    "M5": ["M5.S31.T31", "N5"],
}

NEW_TOPICS = {
    "N1": {"name": "Questions: Which Copies Look Right?", "like": "M1.S3.T3", "kind": "questions",
           "summary": "Practise: Which Copies Look Right?"},
    "N2": {"name": "Filter Coffee!", "like": "M2.S5.T5", "kind": "lesson",
           "summary": "Filter coffee is a beverage made by mixing coffee decoction with milk."},
    "N3": {"name": "Questions: Filter Coffee!", "like": "M2.S6.T6", "kind": "questions",
           "summary": "Practise: Filter Coffee!"},
    "N4": {"name": "Comparing Shampoo Prices", "like": "M3.S21.T21", "kind": "lesson",
           "summary": "See if the volume of shampoo is proportional to the price."},
    "N5": {"name": "Questions: Binairo", "like": "M4.S30.T30", "kind": "questions"},
}

CONTENT = {}
for _part in (C1, C2, C3):
    CONTENT.update(_part)

DROP = {}

NOTES = [
    r"NCERT's answer to Figure it Out page 166 Q5 says the rectangles are 'different in shape but have same ratio'; rectangles with the same ratio differ in size, not shape, so the plan says 'different in size' (2 words changed).",
    r"Book slip kept as printed, page 168: Aryabhata is dated '199 CE'; the usual date is 499 CE. Please check.",
    r"Book slips kept as printed: 'The number of groups are m + n' (page 174); in NCERT's answers '3 ratios that are proportional of 4 : 9', 'Than ratio is 10 : 1450', '162 students and teacher', '204 student'.",
    r"The bus question says '204 students' in the chapter (used in the plan); NCERT's answer pages say '204 students and teachers'.",
    r"Example 2 says '18 more glasses' but the book then solves for 18 glasses in all; kept as printed. The old video says '18 glasses in all'.",
    r"NCERT's answer to Figure it Out page 166 Q4 gives only the method and does not say which rectangles are similar; kept as printed.",
    r"NCERT's answer to Figure it Out page 177 Q12 gives the cost of each metal (Rs 5.26 and Rs 2.59) and no total; the old video adds them to Rs 7.85.",
    r"NCERT's answer to Figure it Out page 167 Q7 is only 'Try yourself.'; the old video and picture show a worked sample.",
    r"The example Binairo puzzle on page 178 has two solutions; the printed one is one of them. The three puzzles to solve have one solution each (checked by code).",
    r"The video on the rectangle practice concept uses four rectangles K, L, M, N that are not in the book, but says it is a question from the book.",
    r"The Binairo video and its two pictures use a single row that is not in the book, but the video says it is a puzzle from the book.",
    r"The counters video jumps from 'Step one' to 'Step three'.",
]
