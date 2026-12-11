# Class 6 Chapter 2, Lines and Angles: word for word with the NCERT chapter.
# The content is split by module into part1.py to part4.py; the new picture slots are in figures.py.
from figures import FIGURES
from part1 import CONTENT as M1
from part2 import CONTENT as M2
from part3 import CONTENT as M3
from part4 import CONTENT as M4

BOOK_PAGES = (1, 42)          # PDF pages 43-53 are NCERT's answer pages

PLAN = {
    "M1": ["M1.S1.T1", "M1.S2.T2", "M1.S3.T3", "N1", "M1.S4.T4", "M1.S5.T5", "M1.S6.T6", "M1.S7.T7"],
    # 2.6 is split where the book prints Figure it Out: superimposition, its questions, then "without superimposition"
    "M2": ["M2.S8.T8", "M2.S9.T9", "M2.S10.T10", "N2", "N3", "M2.S11.T11", "N4", "M2.S12.T12", "M2.S13.T13",
           "M2.S14.T14", "M2.S15.T15", "M2.S16.T16"],
    # Figure it Out Q1-Q9 (S25) is printed before "Mind the Mistake" (S24, N5)
    "M3": ["M3.S17.T17", "M3.S18.T18", "M3.S19.T19", "M3.S20.T20", "M3.S21.T21", "M3.S22.T22", "M3.S23.T23",
           "M3.S25.T25", "M3.S24.T24", "N5", "M3.S26.T26", "M3.S27.T27"],
    "M4": ["M4.S28.T28", "M4.S29.T29", "N6", "M4.S30.T30", "M4.S31.T31", "M4.S32.T32", "M4.S33.T33", "N7",
           "M4.S34.T34"],
}

NEW_TOPICS = {
    "N1": {"name": "Questions: Line", "like": "M1.S4.T4", "kind": "questions"},
    "N2": {"name": "Comparing Angles Without Superimposition", "like": "M2.S8.T8", "kind": "lesson",
           "summary": "Suppose we have a transparent circle which can be moved and placed on figures."},
    "N3": {"name": "Questions: Comparing Angles Without Superimposition", "like": "M2.S9.T9", "kind": "questions"},
    "N4": {"name": "Questions: Making Rotating Arms", "like": "M2.S9.T9", "kind": "questions"},
    "N5": {"name": "Questions: Mind the Mistake, Mend the Mistake", "like": "M3.S25.T25", "kind": "questions"},
    "N6": {"name": "Questions: Let's Play a Game", "like": "M4.S29.T29", "kind": "questions"},
    "N7": {"name": "Questions: Figure it Out 2.11, Draw and Estimate", "like": "M4.S32.T32", "kind": "questions"},
}

CONTENT = {}
for part in (M1, M2, M3, M4):
    CONTENT.update(part)

DROP = {}

NOTES = [
    r"Answer pages, Figure it Out on acute angles Q4 (page 32): the printed pattern 3 x 0 + 1, 3 x 1 + 1, ... gives the number of small triangles (1, 4, 7, 10), not of acute angles (3, 12, 21, 30); written as 3 x (3 x 0 + 1), 3 x (3 x 1 + 1), ...",
    r"Answer pages, Think! (page 40): 'each of the right angles will be of measure 22.5' is wrong; written as 'each of the angles'. The answer page cites Fig. 2.20 where the chapter says Fig. 2.19.",
    r"Please check: Figure it Out 2.6 Q3 prints 'By looking at the figure we cannot say', but in the figure angle XOY (about 110 degrees) is clearly greater than angle AOB (about 55 degrees). Kept as printed; the video on that answer says the same.",
    r"Answer pages, 'Name the different angles' (page 36): the list leaves out angle POU = 180 degrees. Kept as printed.",
    r"Answer pages, toy with slanting slabs: the answer says both that the vertical arm is not visible and that the top horizontal ray is not visible. Kept as printed.",
    r"Left as printed: 'It's vertex' and 'the other rays DB' (2.5 Q1); 'lies on the rays that goes' (2.4 Q6); 'No. it is not' (comparing angles); 'Four right angle' and '1/4 the of the complete angle'; 'obtuse angle which have larger openings'; 'one the arms passes through' (page 37); '9 10' with no comma (circle question, page 34); 'divided into 12 equal parts. So.' (clock); 'the edge circle' (page 24).",
    r"The answer pages give only a drawing for Figure it Out 2.4 Q4, 2.5 Q2 and the letters M and Y, so short steps were written beside the existing solution pictures.",
    r"The video on the animals' mouths (old C41) says the crocodile's mouth is open the widest. In the book's picture the crocodile's long jaws make about the smallest angle; the written answer orders them crocodile, fish, snake, baby bird.",
    r"The teaching picture on 'Measuring directly: one arm on 0' (old C97) puts A on the base arm and B on the slanted arm, the reverse of the book's angle AOB.",
    r"The video on the clock (old C141) works out 5 o'clock, which the book does not ask. It stays on the lesson concept that now holds the Teacher's Note on clocks, doors and swings.",
    r"Old C96 (protractor angles, only questions in the book) is folded into the 'Name the different angles' pair, and old C167 (angles on a straight line) into the Let's Explore pair; their videos and pictures moved to the answers.",
    r"Concepts that held a book question inside a lesson (compass, scissors, spectacles, turning arms, label the angles, which crane, slit, snipped arms, why the two angles are equal, Mind the Mistake, the two games) are now question and answer pairs; their videos are on the answers.",
]
