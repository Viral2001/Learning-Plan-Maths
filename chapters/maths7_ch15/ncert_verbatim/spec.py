# -*- coding: utf-8 -*-
"""Class 7 Chapter 15, Finding the Unknown (NCERT Ganita Prakash Part II, chapter 7): NCERT word for word.

The content is in part1.py (module 1), part2.py (module 2), part3.py (module 3) and part4.py (module 4).
"""
import part1
import part2
import part3
import part4

BOOK_PAGES = (1, 27)

PLAN = {
    "M1": ["M1.S1.T1", "M1.S2.T2", "M1.S3.T3", "M1.S4.T4", "M1.S5.T5"],
    "M2": ["M2.S6.T6", "M2.S7.T7", "M2.S8.T8", "M2.S9.T9", "M2.S10.T10", "M2.S11.T11", "M2.S12.T12", "M2.S13.T13"],
    # M3.S16.T16 is left out: all its questions belong to the end-of-chapter Figure it Out (N2)
    "M3": ["M3.S14.T14", "M3.S15.T15", "M3.S17.T17", "M3.S18.T18", "M3.S19.T19", "M3.S20.T20", "M3.S21.T21",
           "M3.S22.T22", "N1", "M3.S23.T23", "M3.S24.T24"],
    "M4": ["M4.S25.T25", "M4.S26.T26", "M4.S27.T27", "N2", "M4.S28.T28", "N3"],
}

NEW_TOPICS = {
    "N1": {"name": "Questions: Figure it Out", "like": "M3.S21.T21", "kind": "questions"},
    "N2": {"name": "Questions: Figure it Out", "like": "M4.S27.T27", "kind": "questions"},
    "N3": {"name": "Questions: A Magic Trick", "like": "M4.S27.T27", "kind": "questions"},
}

CONTENT = {}
for _part in (part1, part2, part3, part4):
    CONTENT.update(_part.CONTENT)

FIGURES = {
    "mobiles_six_seven": {
        "title": "Hand-held mobiles of Fig. 7.6 and Fig. 7.7", "page": 2,
        "alt": "Two level mobiles held by a hand. In Fig. 7.6 three slices of bread balance two fried eggs. In Fig. 7.7 four yellow crosses balance a donut, a cross and a donut.",
        "text": ["Fig. 7.6", "Fig. 7.7", "= 2", "= 4"],
        "draw": "Two panels side by side, each a level mobile hanging from a hand: one horizontal bar with two strings. Left panel, captioned 'Fig. 7.6': left string holds 3 slices of bread, right string holds 2 fried eggs. Under it a key: bread slice = 2, fried egg = followed by an empty box. Right panel, captioned 'Fig. 7.7': left string holds 4 yellow crosses, right string holds, from top to bottom, a pink donut, a yellow cross and a pink donut. Under it a key: yellow cross = 4, donut = followed by an empty box.",
        "checks": ["3 bread slices against 2 eggs", "4 crosses against donut, cross, donut", "Both bars are level"],
        "avoid": ["the weight of the egg or of the donut", "any equation"],
    },
    "tiles_method_two": {
        "title": "Square tile arrangements, Method 2", "page": 11,
        "alt": "T-shaped tile arrangements for Steps 1 to 4, each seen as a top row plus a vertical column below it.",
        "text": ["Method 2", "Step 1", "Step 2", "Step 3", "Step 4", "Step k", "1 + 3 = 4", "2 + 5 = 7", "3 + 7 = 10",
                 "4 + 9 = 4 + (4 × 2 + 1) = 13", "k + (2k + 1) = 3k + 1"],
        "draw": "Heading 'Method 2'. Four T-shaped arrangements of equal square tiles side by side, labelled Step 1 to Step 4. Step n has a top row of 2n + 1 tiles and a vertical column of n tiles hanging below the middle tile of the row. An orange line runs along each top row, with the number 3, 5, 7 and 9 above it (above Step 4 write 9 = (4 × 2 + 1)). A blue line runs down each column, with the number 1, 2, 3 and 4 beside it. Under the four figures write 1 + 3 = 4, 2 + 5 = 7, 3 + 7 = 10, and 4 + 9 = 4 + (4 × 2 + 1) = 13. At the far right, under the heading Step k, write k + (2k + 1) = 3k + 1.",
        "checks": ["Top rows have 3, 5, 7, 9 tiles", "Columns have 1, 2, 3, 4 tiles", "Totals 4, 7, 10, 13"],
        "avoid": ["the step number that uses 100 tiles"],
    },
    "party_cost": {
        "title": "Party cost: Fatima's rough diagram", "page": 12,
        "alt": "A rough diagram: an oval 'Snack cost' points to 25 times an empty box, and an oval 'Delivery cost' points to plus 50. A brace joins the two parts.",
        "text": ["Snack cost", "Delivery cost", "25 × □", "+ 50"],
        "draw": "Two yellow ovals at the top: 'Snack cost' on the left and 'Delivery cost' on the right. An arrow from the left oval points down to a rectangle containing '25 ×' followed by a small empty square. An arrow from the right oval points down to '+ 50', written just to the right of the rectangle. A curly brace under the whole expression groups the two parts.",
        "checks": ["The square after 25 × is empty"],
        "avoid": ["the number of plates", "the number of friends"],
    },
    "two_savings": {
        "title": "Savings of Jahnavi and Sunita", "page": 13,
        "alt": "Jahnavi: 4000 plus 650 times m. Sunita: 5050 plus 500 times m. Arrows from both lead to the word Equal.",
        "text": ["Jahnavi", "Sunita", "4000", "650 × m", "5050", "500 × m", "Equal"],
        "draw": "Two rows. Top row: the name 'Jahnavi', then an oval with 4000, a plus sign, an oval with 650 × m. Bottom row: the name 'Sunita', then an oval with 5050, a plus sign, an oval with 500 × m. An arrow from the end of each row points to the single word 'Equal' on the right.",
        "checks": ["m is in italics", "Both arrows end at Equal"],
        "avoid": ["the value of m"],
    },
    "marbles": {
        "title": "Marbles with Suresh and Ramesh", "page": 16,
        "alt": "Suresh has a group of red marbles. Ramesh has an equal group and 30 more marbles.",
        "text": ["Suresh", "Ramesh", "1", "2", "3", "30"],
        "draw": "Two rounded boxes side by side with the same contents: two rows of red dots, each row showing three dots, then a line of small dots meaning 'and so on', then one more red dot. The left box is labelled 'Suresh'. The right box is surrounded by a larger dashed outline that also holds, under the box, a row of numbered circles 1, 2, 3, a line of small dots, and 30. Below the dashed outline write 'Ramesh'.",
        "checks": ["The two solid boxes are identical", "The extra numbered circles belong only to Ramesh and end at 30"],
        "avoid": ["the number of marbles with Suresh or Ramesh"],
    },
    "equation_chains": {
        "title": "Two chains of equations", "page": 17,
        "alt": "Two chains of equations written downwards, with the operation beside each arrow, starting at y + 1 = 6 and 3y = 15 and ending at 5 = y and y = 5.",
        "text": ["y + 1 = 6", "Multiplying by −1", "−y − 1 = −6", "Adding y", "−1 = −6 + y", "Adding 6", "5 = y",
                 "3y = 15", "Adding 6", "3y + 6 = 21", "Dividing by 3", "y + 2 = 7", "Subtracting 2", "y = 5"],
        "draw": "A framed box with two vertical chains side by side, each of four equations joined by three downward arrows. Left chain: y + 1 = 6, arrow labelled 'Multiplying by −1', −y − 1 = −6, arrow labelled 'Adding y', −1 = −6 + y, arrow labelled 'Adding 6', 5 = y. Right chain: 3y = 15, arrow labelled 'Adding 6', 3y + 6 = 21, arrow labelled 'Dividing by 3', y + 2 = 7, arrow labelled 'Subtracting 2', y = 5.",
        "checks": ["Four equations in each chain", "All arrows point downwards"],
        "avoid": ["any upward arrow", "any extra equation"],
    },
    "machine_chain": {
        "title": "Number machine: add 3, multiply by 4, subtract 5", "page": 22,
        "alt": "A machine that adds 3, multiplies by 4 and subtracts 5. The input 12 gives 55. The inputs for the outputs 43 and 75 are unknown.",
        "text": ["(a)", "12", "+3", "15", "×4", "60", "−5", "= 55", "?", "= 43", "?", "= 75"],
        "draw": "Three horizontal machine strips one below another, each: input, then a blue plus-shaped block '+3', arrow, an orange cross-shaped block '×4', arrow, a light yellow block '−5', then '=' and an output box. Top strip: input 12, small red 15 above the first arrow, small red 60 above the second arrow, output 55. Middle strip: input is a red question mark, no numbers above the arrows, output 43. Bottom strip: input is a red question mark, output 75.",
        "checks": ["Order of blocks is +3, ×4, −5", "Outputs 55, 43, 75"],
        "avoid": ["the unknown inputs", "intermediate numbers in the second and third strips"],
    },
    "machine_two_paths": {
        "title": "Number machine with two paths", "page": 23,
        "alt": "A machine sends its input along two paths, times 3 and plus 3, then subtracts the second result from the first. The input 12 gives 21. The inputs for 63 and 227 are unknown.",
        "text": ["(b)", "12", "×3", "36", "+3", "15", "−", "= 21", "?", "= 63", "?", "= 227"],
        "draw": "Three machine panels: one on top in the middle, two side by side below it. In each, the input splits into an upper path through an orange cross-shaped block '×3' and a lower path through a blue plus-shaped block '+3'. The two paths meet at a small block with a minus sign, the upper one arriving from above and the lower one from below, followed by '=' and an output box. Top panel: input 12, small red 36 on the upper path, small red 15 on the lower path, output 21. Lower left panel: input a red question mark, output 63. Lower right panel: input a red question mark, output 227.",
        "checks": ["The lower result is subtracted from the upper result", "Outputs 21, 63, 227"],
        "avoid": ["the unknown inputs"],
    },
    "machine_repeat": {
        "title": "Two machines that repeat a step", "page": 23,
        "alt": "One machine divides by 3 twice and gives +5. The other subtracts 4 twice and gives -11. Both inputs are unknown.",
        "text": ["?", "÷3", "÷3", "= +5", "?", "−4", "−4", "= −11"],
        "draw": "Two horizontal machine strips one below the other. Top strip: a red question mark as input, a pink block '÷3', a red arrow, another pink block '÷3', then '=' and an output box '+5'. Bottom strip: a red question mark as input, a light yellow block '−4', a red arrow, another light yellow block '−4', then '=' and an output box '−11'.",
        "checks": ["Outputs +5 and −11"],
        "avoid": ["the inputs", "intermediate numbers"],
    },
}

DROP = {}

NOTES = [
    r"Textbook misprint, page 170 (Example 3): the working prints 132 where the question has 135. Written as 135; the printed value 7024 is the correct one for 135.",
    r"Textbook misprint, page 182 (Mind the Mistake, box 8): the second line is printed as -6v - 8x = 14. The stray v is removed: -6 - 8x = 14.",
    r"The examples jump from Example 13 to Example 16; the textbook has no Example 14 or 15.",
    r"Left as printed: 'Madhubanthi' in the table of Example 8 (Madhubanti elsewhere), '₹300 rupees' in Example 16, and 'kā and nī referred to as the first letters' in 7.4.",
    r"In the Fig. 7.7 passage the textbook prints small pictures inside the sentence; they are written as the words 'a cross' and 'donut'.",
    r"The existing pictures and videos call Fig. 7.1 to Fig. 7.8 'Mobile 1' to 'Mobile 8' and Fig. 7.9 to Fig. 7.12 'Sack scale 1' to 'Sack scale 4'. The answers give both names.",
    r"Figure it Out Q8 (window grill): the textbook figure marks only the top border as 3 cm. The written answer takes the bottom border as 3 cm too, as the existing picture does.",
    r"Figure it Out Q12: the existing question picture labels both base angles of the first triangle y + 15; the textbook labels only one.",
    r"Old live fault fixed: the picture tokens in the chains question, its answer and the history lesson pointed one concept ahead (to the C123, C124 and C158 picture ids). Each concept now points to its own picture; no picture node had to move.",
    r"The solution picture of the chains question (going up the chains) was never uploaded: its file address returns 404 in the old live plan as well. It still needs to be drawn.",
]
