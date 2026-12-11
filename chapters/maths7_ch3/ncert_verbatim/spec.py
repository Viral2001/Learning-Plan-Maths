# -*- coding: utf-8 -*-
"""Class 7 Chapter 3, A Peek Beyond the Point (NCERT Ganita Prakash): NCERT word for word."""
from part1 import CONTENT1, FIGURES1
from part2 import CONTENT2, FIGURES2
from part3 import CONTENT3, FIGURES3
from part4 import CONTENT4

BOOK_PAGES = (1, 35)

PLAN = {
    "M1": ["M1.S1.T1", "M1.S2.T2", "M1.S3.T3", "M1.S4.T4", "M1.S5.T5", "M1.S6.T6", "M1.S7.T7", "M1.S8.T8", "M1.S9.T9"],
    "M2": ["M2.S10.T10", "M2.S11.T11", "M2.S12.T12", "M2.S13.T13", "M2.S14.T14", "M2.S15.T15"],
    "M3": ["M3.S16.T16", "M3.S17.T17", "NZL", "NZQ", "NZM", "NZMQ", "M3.S18.T18", "M3.S19.T19",
           "M3.S20.T20", "M3.S21.T21", "M3.S22.T22", "M3.S23.T23", "NF1", "M3.S24.T24", "M3.S25.T25", "NEL", "NEQ"],
    "M4": ["M4.S26.T26", "NMQ", "M4.S27.T27", "NEND", "M4.S28.T28"],
}

NEW_TOPICS = {
    "NZL": {"name": "There is Zero Dilemma!", "like": "M3.S16.T16", "kind": "lesson",
            "summary": "We can see that 0.2, 0.20, and 0.200 are all equal as they represent the same quantity, i.e., 2 tenths."},
    "NZQ": {"name": "Questions: There is Zero Dilemma!", "like": "M3.S17.T17", "kind": "questions"},
    "NZM": {"name": "Zooming In on the Number Line", "like": "M3.S16.T16", "kind": "lesson",
            "summary": "At each level, a particular segment of the number line is magnified to locate the number 4.185."},
    "NZMQ": {"name": "Questions: Zooming In on the Number Line", "like": "M3.S17.T17", "kind": "questions"},
    "NF1": {"name": "Questions: Figure it Out, Sums and Differences", "like": "M3.S23.T23", "kind": "questions"},
    "NEL": {"name": "Estimating Sums and Differences", "like": "M3.S20.T20", "kind": "lesson",
            "summary": "Estimating the result before computing may help in identifying if a mistake happens with the calculation."},
    "NEQ": {"name": "Questions: Estimating Sums and Differences", "like": "M3.S21.T21", "kind": "questions"},
    "NMQ": {"name": "Questions: Deceptive Decimal Notation", "like": "M3.S25.T25", "kind": "questions"},
    "NEND": {"name": "Questions: Figure it Out (End of Chapter)", "like": "M3.S25.T25", "kind": "questions"},
}

CONTENT = {}
for part in (CONTENT1, CONTENT2, CONTENT3, CONTENT4):
    CONTENT.update(part)

FIGURES = {}
for part in (FIGURES1, FIGURES2, FIGURES3):
    FIGURES.update(part)

DROP = {}

NOTES = [
    r"Textbook page 58, Figure it Out (f), prints 12 6/100 2/100; NCERT's own answer 11 63/100 needs 12 6/10 2/100, which is what the plan shows.",
    r"Textbook page 79, Q10, prints the pattern as ... 7.28, 6.18, 6.17; the pattern and NCERT's answer pages need 8.18, 8.17, which is what the plan shows.",
    r"NCERT answer pages, longest and shortest group (f): the longest is printed as 7 5/100; it is 7 5/10, written correctly.",
    r"NCERT answer pages, Q15 give 9.476 + 1.025 = 10.501, but the sum can be exactly 10.5; the plan shows 0.643 + 9.857 = 10.500, which the old video and diagram also use.",
    r"NCERT answer pages, Q14 print the four answers in two columns with only the labels (a) and (b); they are labelled (a) to (d) in the plan.",
    r"NCERT answer pages, tenths sequence (f), fill only three of the four blanks (the fourth term is 4 9/10). Left as printed.",
    r"Textbook page 55, fourth ruler, prints its first label as 4 9/10 where it should be 8 9/10.",
    r"Textbook page 73, digit boxes: the second row has only four boxes, so all of the digits 4, 1, 8, 2, 5 cannot be used there; NCERT's answer 8.542 is kept.",
    r"Textbook page 75 prints the sequence as 4.4, 4.8. 5.2 (a full stop for a comma). Left as printed.",
    r"Old media to re-make: the video and diagram of 'A tenth part: two ways to write a length' use finger 1 6/10, box 2 3/10 and leaf 3 9/10; the textbook figure shows 1 3/10, 2 8/10 and 10 9/10. They sit in the lesson; the question has a new, correct picture.",
    r"Old video to re-make: 'Which length is longest and which is shortest?' reads group (e) as 8/100, 2/100, 9/100, 1 8/100; the textbook has 8/10 2/100, 9/100, 1 8/100, so the shortest is 9/100.",
    r"Old media to re-make: the picture and video of the five-digits-near-25 question write the one-whole-digit row as 8.5421 (five digits); the textbook row has four boxes and the answer is 8.542. A correct answer picture is added.",
    r"NCERT answer pages, wire-marks figure: the given label 99/100 is printed there as 99/10. The plan's diagram has 99/100.",
    r"Old video titles say 'Ruhee' (screws, arm length) and 'Ziva' (middle finger) while their narration says Sonu and Shylaja.",
]
