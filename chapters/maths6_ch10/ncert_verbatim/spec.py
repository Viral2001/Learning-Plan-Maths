# Class 6 Chapter 10, The Other Side of Zero: NCERT word-for-word. Content is in part1.py (M1) to part4.py (M4).
from part1 import CONTENT as C1
from part2 import CONTENT as C2
from part3 import CONTENT as C3
from part4 import CONTENT as C4
from figures import FIGURES

BOOK_PAGES = (1, 30)          # pages 31-43 are learning material sheets, 44-56 NCERT's answers

PLAN = {
    "M1": ["M1.S1.T1", "N_zero_q",
           "M1.S2.T2", "M1.S3.T3",
           "M1.S4.T4", "M1.S5.T5", "M1.S6.T6", "N_combine_q", "N_inverse_q",
           "M1.S7.T7", "M1.S8.T8", "M1.S9.T9"],
    "M2": ["M2.S10.T10", "M2.S11.T11", "M2.S12.T12", "M2.S13.T13",
           "M2.S14.T14", "M2.S15.T15", "M2.S16.T16", "M2.S17.T17",
           "M2.S18.T18", "M2.S19.T19", "M2.S20.T20",
           "M2.S21.T21", "M2.S22.T22", "M2.S23.T23", "N_convert_q"],
    "M3": ["M3.S24.T24", "M3.S25.T25", "M3.S26.T26", "M3.S27.T27",
           "M3.S28.T28", "M3.S29.T29", "M3.S30.T30", "N_zeropair_q", "N_tokens_fio",
           "M3.S31.T31", "M3.S32.T32", "M3.S33.T33",
           "M3.S34.T34", "M3.S35.T35", "N_temp_q", "N_temp_fio"],
    "M4": ["M4.S36.T36", "M4.S37.T37",
           "M4.S38.T38", "M4.S39.T39",
           "M4.S40.T40", "M4.S41.T41",
           "M4.S42.T42", "M4.S43.T43", "N_history",
           "M4.S44.T44", "M4.S45.T45"],
}

NEW_TOPICS = {
    "N_zero_q": {"name": "Questions: More and More Numbers", "like": "M1.S3.T3", "kind": "questions"},
    "N_combine_q": {"name": "Questions: Combining button presses", "like": "M1.S5.T5", "kind": "questions"},
    "N_inverse_q": {"name": "Questions: Back to zero", "like": "M1.S5.T5", "kind": "questions"},
    "N_convert_q": {"name": "Questions: Converting subtraction to addition", "like": "M2.S22.T22", "kind": "questions"},
    "N_zeropair_q": {"name": "Questions: Adding zero pairs", "like": "M3.S29.T29", "kind": "questions"},
    "N_tokens_fio": {"name": "Questions: Figure it Out, more zero pairs", "like": "M3.S30.T30", "kind": "questions"},
    "N_temp_q": {"name": "Questions: Temperature", "like": "M3.S35.T35", "kind": "questions"},
    "N_temp_fio": {"name": "Questions: Figure it Out, Temperature", "like": "M3.S35.T35", "kind": "questions"},
    "N_history": {"name": "How Zero and Negative Numbers Spread", "like": "M4.S42.T42", "kind": "lesson",
                  "summary": "However, it took many centuries for the rest of the world to adopt zero and negative numbers as numbers."},
}

CONTENT = {}
for part in (C1, C2, C3, C4):
    CONTENT.update(part)

DROP = {}

NOTES = [
    r"Textbook page 265, Figure it Out Q2: the first grid prints -7 in the bottom row; it must be -17 (with -7 the game gives -8 or 2). The plan's pictures already show -17, and NCERT's answer -8 is kept.",
    r"NCERT's answer to the bank question with debits 1, 2, 4 ... 128 starts '(1) - (2)'; written correctly as '-(1) - (2)'. Balance 1 rupee is unchanged.",
    r"NCERT's answer to the year 320 years after 680 BCE is '-360 BCE'; written as 360 BCE.",
    r"NCERT answers only part c of the 'Find the years' question; parts a and b are written by us, taking the present year as 2026.",
    r"NCERT's answer to 'Number all the floors' lists only floors +3 to -2; kept as printed. The answer picture and old video number all twelve floors.",
    r"NCERT's answer to 'Complete the grids' fills the +4 grid as -10, 10, 4 / 5, -5 / 9, -10, 5. The old video matches NCERT, but the live answer picture (already drawn, although marked placeholder) shows another correct filling (-10, 8, 6 / 5, -5 / 9, -8, 3). A corrected copy is in ncert_verbatim/redraw/ and still has to be uploaded; the picture's description needs the same change.",
    r"Printed slips kept: 'Floor -1 similarly starting' (page 244); '+2000 more after that to get to +2200' (page 251, it means a total of +2200); 'allows you to make, 200' (page 259); 'The lowest know point' (NCERT answer).",
    r"The mine box says levels go from -200 to +180, but the mine picture's lowest mark is -175 m; kept as printed.",
    r"'Make a border integer square puzzle': the old video builds a puzzle with border sum 5, the existing answer picture and the written sample answer use border sum 0. Both are correct.",
    r"The old video on the thermometers lesson concept says 'the book asks how a thermometer could show a temperature below zero'; the textbook asks no such question.",
]
