# Class 6 Chapter 3, Number Play: word for word with the NCERT chapter. Content is in part1.py to part4.py.
import part1, part2, part3, part4

BOOK_PAGES = (1, 19)          # pages 20-32 of the PDF are the answer pages

PLAN = {
    # 3.1, 3.2 (Figure it Out sits between the one-row and the grid supercells), 3.3
    "M1": ["M1.S1.T1", "NQI", "M1.S2.T2", "M1.S3.T3", "M1.S4.T4", "M1.S5.T5", "NSG", "M1.S6.T6",
           "M1.S7.T7", "M1.S8.T8", "M1.S9.T9"],
    # 3.4, 3.5, 3.6 (moved here from M3 so that it comes before 3.7), 3.7
    "M2": ["M2.S10.T10", "M2.S11.T11", "M2.S12.T12", "M2.S13.T13", "NDD", "NQDD",
           "M2.S14.T14", "M2.S15.T15", "NRA", "NQRA", "M3.S19.T19", "M3.S20.T20",
           "M2.S17.T17", "NQC", "M2.S18.T18"],
    # 3.8, 3.9, 3.10
    "M3": ["M3.S22.T22", "M3.S23.T23", "NAS", "NQAS", "M3.S24.T24", "M3.S26.T26",
           "M3.S27.T27", "M3.S28.T28", "M3.S30.T30", "NQCOL"],
    # 3.11, 3.12, end-of-chapter Figure it Out, Summary
    "M4": ["M4.S32.T32", "M4.S33.T33", "M4.S34.T34", "M4.S35.T35", "M4.S36.T36", "M4.S37.T37", "M4.S38.T38"],
}

NEW_TOPICS = {
    "NQI": {"name": "Questions: Introduction", "like": "M1.S3.T3", "kind": "questions"},
    "NSG": {"name": "Supercells with More Rows", "like": "M1.S4.T4", "kind": "lesson",
            "summary": "Supercells in a table with more rows."},
    "NDD": {"name": "Digit Detectives", "like": "M2.S10.T10", "kind": "lesson",
            "summary": "How many times a digit is written."},
    "NQDD": {"name": "Questions: Digit Detectives", "like": "M2.S11.T11", "kind": "questions"},
    "NRA": {"name": "Reverse-and-add Palindromes", "like": "M2.S14.T14", "kind": "lesson",
            "summary": "Reversing a number and adding until a palindrome appears."},
    "NQRA": {"name": "Questions: Reverse-and-add Palindromes", "like": "M2.S15.T15", "kind": "questions"},
    "NQC": {"name": "Questions: Clock and Calendar Numbers", "like": "M2.S18.T18", "kind": "questions"},
    "NAS": {"name": "Adding and Subtracting", "like": "M3.S22.T22", "kind": "lesson",
            "summary": "Using addition and subtraction to get a required number."},
    "NQAS": {"name": "Questions: Adding and Subtracting", "like": "M3.S23.T23", "kind": "questions"},
    "NQCOL": {"name": "Questions: The Collatz Conjecture", "like": "M3.S31.T31", "kind": "questions"},
}

CONTENT = {}
FIGURES = {}
for part in (part1, part2, part3, part4):
    CONTENT.update(part.CONTENT)
    FIGURES.update(part.FIGURES)

DROP = {}

NOTES = [
    r"Textbook page 58, Table 1: 5785 is greater than its neighbours 4580 and 1944 but is not coloured. The new Table 1 picture colours it too (five supercells).",
    r"NCERT answer for 5683 says 8 rounds (it uses 5058 for 0558). Written correctly as 7 rounds.",
    r"NCERT answer for the birth year 1980 says 6 rounds (it uses 1089 for 0189). Written correctly as 3 rounds.",
    r"NCERT answer for dates like 11/02/2011 gives 01/02/2001 and 02/02/2002, which are not palindromes. Written as 10/02/2001 and 20/02/2002.",
    r"NCERT answer on calendars says a calendar repeats after 5 years if 2 leap years are included; no calendar repeats after 5 years. That sentence is replaced (11 years, or 28 years for a leap year).",
    r"NCERT answer on Collatz sequences ends 'we will reach 1 for sure', but the chapter says this is unsolved. That sentence is replaced by the chapter's own sentence.",
    r"NCERT's answer picture for the number line leaves out 3050; the plan's picture and list include it.",
    r"Printed slips kept: 'digits '1', '2', 3'' (page 61); 'largest 5-digit whose digit sum is 14' (page 60); 'There could many more'; a stray '< 56,503' line in the card answer; 'One of the ways could be-5346; 9636'; the odd examples for objects in thousands (car numbers, salary).",
    r"NCERT's answer 'say1' is written as 'say 1'.",
    r"Roshan's fruit custard: NCERT's answer says rupees 100 is possible with small servings (kept as printed); the old video on that answer concludes about rupees 190, so 100 is too low.",
    r"The old pair on Paromita's estimate is not a textbook question; it is folded into the Paromita lesson concept with its video.",
    r"Kaprekar (section 3.6) moved from module M3 to M2 so that it comes before section 3.7, as in the textbook.",
    r"The existing picture on the grid-supercells concept already shows Table 2 filled in, before the Table 2 question.",
]
