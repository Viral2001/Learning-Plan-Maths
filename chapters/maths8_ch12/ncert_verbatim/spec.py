# -*- coding: utf-8 -*-
"""Class 8, Chapter 12 (textbook Part II, Chapter 5), Tales by Dots and Lines: NCERT word-for-word content.
The text is in part1.py (5.1 and its Figure it Out), part2.py (5.2 and the line-graph Figure it Out) and
part3.py (the chapter-end Figure it Out, Summary, Puzzle Time). New pictures are described in figures.py."""
import os
import runpy

_here = os.path.dirname(os.path.abspath(__file__))
_parts = [runpy.run_path(os.path.join(_here, "part%d.py" % n)) for n in (1, 2, 3)]

BOOK_PAGES = (1, 32)          # the PDF is the chapter itself; Part II has no answer pages

PLAN = {
    "M1": ["M1.S1.T1", "N1", "M1.S2.T2", "M1.S3.T3", "M1.S5.T5", "M1.S7.T7", "M1.S9.T9", "M1.S11.T11",
           "M1.S13.T13", "M1.S14.T14", "M1.S4.T4"],
    "M2": ["M2.S15.T15", "M2.S16.T16", "M2.S18.T18", "M2.S19.T19", "M2.S21.T21", "M2.S22.T22", "M2.S17.T17",
           "M2.S24.T24", "N2", "M2.S25.T25", "N3"],
    "M3": ["M3.S28.T28", "M3.S26.T26", "M3.S29.T29", "N4"],
}

NEW_TOPICS = {
    "N1": {"name": "Questions: Where Is the Centre?", "like": "M1.S3.T3", "kind": "questions"},
    "N2": {"name": "Questions: Infographics: Rice or Wheat?", "like": "M2.S19.T19", "kind": "questions"},
    "N3": {"name": "Questions: What Can a Strip Say? Sleepy-Deepy", "like": "M2.S19.T19", "kind": "questions"},
    "N4": {"name": "Questions: Game of Hex", "like": "M3.S28.T28", "kind": "questions"},
}

CONTENT = {}
for _p in _parts:
    CONTENT.update(_p["CONTENT"])

FIGURES = runpy.run_path(os.path.join(_here, "figures.py"))["FIGURES"]

DROP = {}

NOTES = [
    r"Page 110: the dot plot of family sizes shows 6 dots at 6 and 2 dots at 7, but the table gives frequencies 7 and 3 (total 36). The table is used.",
    r"Page 104: the fourth distance diagram uses 2, 6, 10, 12, while the fourth collection asked just before it is 3, 5, 10, 12 (both have mean 7.5). Both kept as printed.",
    r"Printed slips left as they are: 'column B7' for cell B7 and 'Odiya' (page 112); 'Number of value in the data' (page 110); '5 times more than' for 5 times (page 108).",
    r"Page 123 numbers two questions '2.'; the births graph question is taken as Figure it Out Q3.",
    r"Page 125 says 'five types of activities' but lists six. The strips have no colour key, so the colour and day reading in our answer is a sample answer.",
    r"Page 126: the zoomed sleep graph's scale skips 10.0. Page 127 says '80 data points' and also '70 columns' for the same data. Left as printed.",
    r"Page 128, Q6(iii) says 'new class average height' but every option is about the median. Left as printed.",
    r"New C110.VID1, the old video on the weekly cycle rides (Figure it Out Q10), says statement (d), 'Exactly 5 students have used their cycles more than once on some days', is valid. It is not valid (only 'at least 5' follows). The written answer says so; the video needs re-making.",
    r"New C126.VID1, 'Do three countries make up the World count?', reads the USA in 2024 as about 2100 and the gap as about 300; the graph shows about 2250 and a gap of about 200.",
    r"The old videos on the births, lighting, hobbies, sunrise and moon graphs give a method but few or no final readings; the written answers give values read from the graphs.",
    r"No answer pages exist for this chapter (Part II), so every answer not printed in the chapter text was written and checked by computation; graph readings are approximate.",
]
