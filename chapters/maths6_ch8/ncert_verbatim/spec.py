# Class 6 Chapter 8, Playing with Constructions: word for word with the NCERT chapter.
# The content is split by module into part1.py to part4.py; the new picture slots are in figures.py.
from figures import FIGURES
from part1 import CONTENT as M1
from part2 import CONTENT as M2
from part3 import CONTENT as M3
from part4 import CONTENT as M4

BOOK_PAGES = (1, 30)          # PDF pages 31-38 are NCERT's answer pages

PLAN = {
    # Book order: Artwork, circles, A Person, Wavy Wave, Figure it Out, Eyes
    "M1": ["M1.S1.T1", "N1", "M1.S2.T2", "M1.S3.T3", "M1.S7.T7", "M1.S8.T8", "M1.S4.T4", "M1.S5.T5", "M1.S6.T6",
           "N2", "N3"],
    "M2": ["M2.S10.T10", "M2.S11.T11", "M2.S13.T13", "M2.S14.T14", "M2.S16.T16", "N4", "M2.S17.T17", "M2.S18.T18",
           "M2.S19.T19", "M2.S20.T20", "M2.S21.T21", "M2.S23.T23", "M2.S24.T24", "M2.S25.T25"],
    "M3": ["M3.S26.T26", "N5", "M3.S27.T27", "M3.S28.T28", "M3.S29.T29", "M3.S30.T30", "M3.S32.T32", "M3.S33.T33",
           "M3.S34.T34"],
    "M4": ["M4.S35.T35", "M4.S36.T36", "M4.S37.T37", "M4.S38.T38", "N6", "M4.S40.T40"],
}

NEW_TOPICS = {
    "N1": {"name": "Questions: Artwork", "like": "M1.S3.T3", "kind": "questions"},
    "N2": {"name": "Eyes", "like": "M1.S7.T7", "kind": "lesson",
           "summary": "The technique to draw the upper and the lower curves of the eye is the same as that used in the figure, ‘A Person’."},
    "N3": {"name": "Questions: Eyes", "like": "M1.S8.T8", "kind": "questions"},
    "N4": {"name": "Questions: Constructing a Square", "like": "M2.S18.T18", "kind": "questions"},
    "N5": {"name": "Questions: Diagonals of a Rectangle", "like": "M3.S28.T28", "kind": "questions"},
    "N6": {"name": "Questions: Hints", "like": "M4.S39.T39", "kind": "questions"},
}

CONTENT = {}
for part in (M1, M2, M3, M4):
    CONTENT.update(part)

DROP = {}

NOTES = [
    r"Book mistake, page 196: the figures for Steps 4 to 6 put R above P and S above Q, the reverse of Step 3 (S above P) and of the name PQRS. The new pictures use S above P and R above Q.",
    r"Answer pages, XY table for equal distances: the reprinted question shows the distances of Y as 5 cm, 1 cm, 4 cm; the chapter prints 5 mm, 1 cm, 1 cm 5 mm. The chapter's values are used.",
    r"Left as printed: 'If this seem difficult' (page 199); 'the circular hole is the same as the centre of the square' (page 203); table headings A to H although the angles are a to h (page 204); 'B) (From Construct above (page no. 211).', which means the Construct on page 215 and has an unclosed bracket (page 216); 'Yes, In the above figure ...' and a missing full stop in the dot grid answer.",
    r"The answer pages label the Square with a Hole answer 'page 201'; the question is on page 203.",
    r"The answer pages give only a drawing for Figure it Out 8.1 Q2 and Q3, Figure it Out 8.2 Q3, the four constructions on page 211 and the three on page 215, so short steps were written beside the existing solution pictures.",
    r"NCERT's drawing for recreating 'A Person' (page 215, Q2) shows a plain square body instead of the curved top; the existing solution picture copies it.",
    r"The video on Falling Squares (old C83, new M2.S25.T25.C120.VID1) is wrong: it draws squares of 5, 7 and 3 cm. The book asks for three 4 cm squares and then 7, 5 and 3 cm from bottom to top. Its picture is correct. The video needs re-making.",
    r"The video on Shadings (old C85, new M2.S25.T25.C122.VID1) says every small square carries the shaded triangle; the book's figure also has one empty small square beside the empty large square.",
    r"The video on the bigger house (old C133, new M4.S37.T37.C193.VID1) draws a 1 cm by 2 cm door 'as in the book'; NCERT's answer drawing has a 2 cm by 3 cm door (the question does not fix the door).",
    r"Old C36, C48, C60 and C72 (their text in the book is only a question) are folded into the matching question pairs; their videos and pictures are on the answers.",
    r"Concepts that held only a book question inside a lesson (old C2, C3, C5, C45, C46, C57, C58, C94, C106, C115, C117, C127) are now question and answer pairs; their videos are on the answers.",
    r"Old C80 and C96 stay as lessons holding NCERT's answer-page sentence, because their videos explain it.",
    r"Topic names are unchanged: 'Arcs for A Person and Eyes' and its Questions topic now hold only A Person (Eyes comes after Figure it Out, as in the book, in the new 'Eyes' topics); 'Questions: Figure it Out 8.5' holds the page 211 Construct set.",
]
