# -*- coding: utf-8 -*-
"""Class 12, Chapter 4 (Determinants): the interactive tools, written to the Interactive Math Tool Design Framework.

Ten tools, two in every teaching module (M1 to M5) and none in the revision module M6; see TRIAGE. Ids T01 to T05
were published first and are kept, so the numbers do not follow the order of appearance.
  T01  The six lines of a determinant of order three and the position signs   (Cat. 6, UI 3, Explore -> Investigate -> Challenge)
  T02  Third vertex: area, sign and collinearity                              (Cat. 5, UI 2, Construct -> Test -> Compare -> Refine)
  T03  Arranging the nine cofactors so that A M is |A| I                      (Cat. 2, UI 7, Problem -> Interaction -> Mathematical Insight)
  T04  Determinants of products and of sums                                   (Cat. 8, UI 6, Predict -> Experiment -> Observe -> Explain)
  T05  A fixed line, a movable line and the determinant of the coefficients   (Cat. 4, UI 1, Observe -> Manipulate -> Discover -> Apply)
  T06  Every entry multiplied by k: which power appears                       (Cat. 9, UI 6, Predict -> Experiment -> Observe -> Explain)
  T07  The area of a plot with more than three corners by triangles           (Cat. 14, UI 7, Problem -> Interaction -> Mathematical Insight)
  T08  A cofactor as the change in the determinant per step of its entry      (Cat. 3, UI 1, Observe -> Manipulate -> Discover -> Apply)
  T09  Any row fed to fixed cofactors rebuilds a determinant                  (Cat. 10, UI 3, Predict -> Experiment -> Observe -> Explain)
  T10  A three ingredient blend: unique, unusable or no single answer         (Cat. 7, UI 4, Explore -> Investigate -> Challenge)
HOME: T01 'Every Row and Column Agrees' (M1), T06 'The Determinant of kB' (M1), T07 'Area from Vertex Coordinates' (M2),
T02 'Sign, Given Area and Collinearity' (M2), T08 'The Cofactor of an Element' (M3), T09 'Cofactors of Another Row' (M3),
T03 'Cofactors: Which Way Round?' (M4), T04 'Products and Their Determinants' (M4), T05 'Explore: Move One Line' (M5),
T10 'Turning Sentences into a System' (M5).

Every matrix that appears in a field is written once in MAT and put into the text by its @@name@@ token, so the
numbers in the prose cannot drift from the numbers that were checked.
"""
from dsl import tool


def _rows(rows):
    return r"\\".join(" & ".join(str(x) for x in row) for row in rows)


def bm(*rows):
    return r"\begin{bmatrix}" + _rows(rows) + r"\end{bmatrix}"


def vm(*rows):
    return r"\begin{vmatrix}" + _rows(rows) + r"\end{vmatrix}"


MAT = dict(
    # T01: the determinant on load, the second case, and the determinants of the three challenge tiers
    E=vm([2, 3, -1], [4, 0, 5], [1, -2, 6]),
    H=vm([3, 0, -2], [5, 1, 4], [0, 2, 6]),
    G1=vm([5, -2, 3], [1, 4, 0], [-3, 2, 0]),
    G2=vm([1, 2, 1], [3, 1, 2], [2, -1, 5]),
    G3=vm([1, 3, 0], ["x", 2, 0], [4, 5, 2]),
    # T02: the determinant of the default position
    V0=vm([1, 2, 1], [5, 4, 1], [2, 6, 1]),
    # T03: default matrix, its cofactors in place, the transposed arrangement and the product of the in-place one
    A=bm([3, 1, 1], [2, -1, 0], [1, -1, 2]),
    AC=bm([-2, -4, -1], [-3, 5, 4], [1, 2, -5]),
    AJ=bm([-2, -3, 1], [-4, 5, 2], [-1, 4, -5]),
    APC=bm([-8, -5, -4], [-1, -13, -6], [3, -5, -15]),
    B=bm([1, 3, 0], [1, 0, 2], [2, 2, -1]),
    BJ=bm([-4, 3, 6], [5, -1, -2], [2, 4, -3]),
    S=bm([1, -1, 1], [-1, 2, 2], [1, 0, 4]),
    SC=bm([8, 6, -2], [4, 3, -1], [-4, -3, 1]),
    SJ=bm([8, 4, -4], [6, 3, -3], [-2, -1, 1]),
    EM=bm([2, 1, 0], [3, 3, 1], [0, 1, 2]),
    EC=bm([5, -6, 3], [-2, 4, -2], [1, -2, 3]),
    # T04: the locked matrix of the first challenge tier, the default B, and the locked matrix of the third tier
    P=bm([3, 1], [4, 2]), Q=bm([1, 2], [1, 5]),
    R=bm([4, 1], [3, 2]),
    # T04: the free pair on load (A with the default B), its products and sum, and the worked step of tier 2
    F4A=bm([2, 1], [2, 3]), F4AB=bm([3, 9], [5, 19]), F4BA=bm([6, 7], [12, 16]), F4S=bm([3, 3], [3, 8]),
    T4M=bm([12, 0], [0, 1]),
    # T06: the free matrices of order two and three on load
    F6B=bm([4, 2], [1, 2]), F6C=bm([2, 1, 0], [0, 1, 2], [1, 0, 2]),
    # T06: the locked pair of the second challenge tier and the locked matrix of the first
    S6B=bm([5, 2], [4, 3]), S6C=bm([1, 2, 0], [0, 1, 3], [1, 0, 1]), S6D=bm([1, 1, 0], [0, 2, 1], [3, 0, 1]),
    # T08: the determinant on load and the determinants of the three challenge tiers
    N8E=vm([3, 1, 2], [4, 2, 5], [2, 1, -1]), N8F=vm([5, 2, 3], [1, 3, 4], [2, 6, 1]),
    N8G=vm([2, 4, 1], [3, -1, 2], [1, 2, 3]), N8H=vm([3, 0, 1], [5, -3, 4], [-4, 3, -1]),
    # T09: the determinant on load, the one rebuilt from the default feed, and those of the challenge tiers
    R9J=vm([2, 1, 3], [1, 4, 1], [3, 2, -1]), R9P=vm([2, 1, 3], [5, 0, 2], [3, 2, -1]),
    R9K=vm([1, 2, -1], [3, 0, 4], [2, 5, 1]), R9K1=vm([4, -1, 2], [3, 0, 4], [2, 5, 1]),
    R9L=vm([1, 2, 0], [3, 1, "z"], [1, 0, 2]),
    # T10: the coefficient matrix of the blending order with the content r of the third ingredient
    Z10A=bm([1, 1, 1], [6, 4, 2], [1, 5, "r"]),
)


def expand(x):
    """Put the matrices into every string of a finished spec."""
    if isinstance(x, str):
        for key, value in MAT.items():
            x = x.replace("@@%s@@" % key, value)
        if "@@" in x:
            raise ValueError("unknown matrix token in %r" % x[:80])
        return x
    if isinstance(x, dict):
        return {k: expand(v) for k, v in x.items()}
    if isinstance(x, list):
        return [expand(v) for v in x]
    if isinstance(x, tuple):
        return tuple(expand(v) for v in x)
    return x


def held(tab, clause):
    """While a chosen tier is unpassed, a free tab that is set to that tier's data keeps the answer back."""
    return (r"The free tabs stay fully usable. A tier counts as chosen once " + tab + r" has shown it, tier 1 included, "
            r"and stays chosen until it is passed. " + clause + r" Each dashed place carries the one line 'Held until the "
            r"tier is passed'. Everything returns as soon as the tier is passed; Undo, Reset and the sandbox change nothing "
            r"in this.")


# Contrast figures computed against #FFFFFF, #0F172A and #1E293B.
CONTRAST = (r"Contrast at least 4.5:1 for text and 3:1 for lines, frames and glyphs. Slate #94A3B8 reaches only 2.56:1 on "
            r"white, so it is used only for the grid, dividers and decorative outlines; every slate mark or text that carries "
            r"information is dark slate #334155 (10.35:1). Light mode is the default. The optional dark mode (canvas #0F172A, "
            r"rail #1E293B) swaps in cobalt #60A5FA, magenta #F472B6, teal #2DD4BF, amber #FBBF24 and slate #94A3B8, each at "
            r"least 5.5:1 against canvas and rail, and dark slate becomes #CBD5E1. The light theme uses a #FFFFFF canvas, a "
            r"#F3F4F6 control rail and #E5E7EB hairlines; type is Inter or IBM Plex Sans at 14 to 16 px.")

ACCESS = (r"Touch targets at least 44 by 44 px. Full keyboard operation: Tab moves between controls, arrow keys move inside "
          r"a control, Enter selects, Escape clears and Control+Z undoes.")

QUIET = (r"Animation is only functional and lasts 150 to 250 ms. The tool is silent, never autoplays, loads in under 1.5 s "
         r"and has no scores, badges or streaks. Undo and Reset are visible in every tab. No instruction paragraph is shown: "
         r"each tab has one prompt of at most 15 words. The main action is a solid button, toggles are outlined, Undo and "
         r"Reset carry an icon and a label, and feedback sits on the canvas and in one text line, never in a red pop-up.")

GRAPH = (r"Graph curves are 2 to 2.5 px; axes are dark slate #334155, 1.5 px, with arrowheads and italic labels; gridlines "
         r"are 1 px; labels sit beside their objects and there is no corner legend.")


# =====================================================================================================================
# T01  Six lines, one value
# =====================================================================================================================
T01 = tool(
    tid="M12-CH04-T01",
    name="Six Lines, One Determinant Value",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 4: Determinants",
    reference="section 4.2.3, pages 77 to 80",
    concept=r"The expansion of a determinant of order three along any of its three rows or three columns, with the sign "
            r"$(-1)^{i+j}$ taken from the position of each entry, gives one and the same value.",
    category="Cat. 6: Step-by-Step Problem-Solving Environment",
    ui_pattern="UI 3: Algebraic Manipulation Interface",
    objective=r"Test the six lines of a determinant of order three by building each expansion term by term, compare the "
              r"totals, and identify what the position signs and the zeros do.",
    experience=r"The student picks a row or a column, gives each of its three entries a sign, and sees the three terms add "
               r"up to a total that is filed under that line. When the signs follow the position of each entry, every filed "
               r"line shows the same number, while a pattern borrowed from another line can send the total elsewhere. Zeros "
               r"in a line remove whole terms, so the student sees which line asks for the least work.",
    initial_screen=(
        r"Tab 1 (Explore) is open in light mode on a 1280 by 720 reference screen. A tab bar reads Explore, Investigate, "
        r"Challenge, with Undo and Reset at its right end. The workspace takes 70% of the viewport: on its left the "
        r"determinant $\Delta = @@E@@$ as a $3 \times 3$ grid between vertical bars, with tappable headers $R_1$, $R_2$, $R_3$ "
        r"beside the rows and $C_1$, $C_2$, $C_3$ above the columns; on its right an empty expansion strip with three term "
        r"slots and an empty total box. The right rail (30%) holds the line log: six empty slots labelled $R_1$ to $C_3$. No "
        r"line is selected, no sign is set, no minor and no total is visible. Above the workspace sits the opening question "
        r"'Will the signs plus, minus, plus give the same value along every line?' with the choices Yes and No, neither "
        r"chosen. Under the workspace sit the one-line prompt, "
        r"the File line button (disabled) and a one-line feedback strip, written 'the strip' below, which is empty."),
    objects=[
        ("Determinant grid", "3 by 3 grid with six line headers",
         r"Tapping a header selects that line; one line is selected at a time and nothing is selected on load. Entries are "
         r"integers from $-9$ to $9$, step $1$. Default $@@E@@$. Entries are read-only in Explore, editable in Investigate "
         r"and, where a challenge tier allows, in Challenge."),
        ("Expansion strip", "three term slots with sign toggles",
         r"One slot for each entry of the selected line, in order. Each slot shows the entry, the determinant of order two "
         r"left after deleting its row and column, and a sign toggle that cycles blank, plus, minus. All toggles start blank. "
         r"In Explore and Investigate the tool works out each minor once its sign is set. In challenge tiers 1 and 3 the "
         r"student types the value of every minor whose entry is not $0$, an integer from $-162$ to $162$; a slot whose entry "
         r"is $0$ is greyed, reads $0$ and needs neither sign nor minor."),
        ("File line button", "solid primary button",
         r"Enabled once every slot with a non-zero entry has a sign. Files the signs and the total under the selected line, "
         r"replacing any earlier filing of that line."),
        ("Sign prediction", "two-way choice",
         r"Yes or No to the opening question about the signs plus, minus, plus. Nothing is preselected; the first choice is "
         r"locked until a full reload."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3. Tier 1 is selected when the Challenge tab is first opened. A completed tier shows the word "
         r"done beside its number."),
        ("Test button", "solid primary button",
         r"Available only in Challenge. Checks the committed grid, line, signs and minors against the condition of the "
         r"chosen tier."),
    ],
    representations=["determinant grid with the selected line and the deleted row and column",
                     "expansion strip with three signed terms and their total",
                     "line log of filed totals for the six lines"],
    actions=[
        r"Tap a row header or a column header to choose the line of expansion.",
        r"Tap each sign toggle, and watch the minor and the term appear.",
        r"Press File line, then repeat with another line.",
        r"Change entries of the determinant in Investigate and watch the filed totals.",
        r"Choose a challenge tier, build the answer and press Test.",
    ],
    behaviour=[
        r"The sign toggles work from the start, but no total is shown and File line stays disabled until the sign prediction "
        r"has been chosen.",
        r"Selecting a new line clears the signs and any typed minors in the strip. Filed lines stay in the log.",
        r"While a term slot has focus or is hovered, the row and the column of its entry are struck through in the grid and "
        r"the four entries that remain are outlined in the same arrangement. On touch, one tap focuses a slot.",
        r"A sign toggle cycles blank, plus, minus on tap; the keys plus and minus set it directly and Delete blanks it.",
        r"Entry cells take the digits $0$ to $9$ with an optional leading minus sign. A value outside $-9$ to $9$, a "
        r"non-integer such as $0.5$, or an empty cell is rejected when the cell loses focus: the cell returns to its last "
        r"valid value with an amber dashed frame and the note 'Use an integer from $-9$ to $9$'.",
        r"In Investigate every filed line keeps the signs the student gave it, and its total is recomputed live from the new "
        r"entries. A slot filed while its entry was $0$ without a sign gets a blank sign again if the entry becomes non-zero; "
        r"that filing is then marked 'sign missing' and shows no total until it is filed again.",
        r"A counter beside each header shows how many zeros the line holds.",
        r"Challenge tier 1 locks the grid at $@@G1@@$ and leaves the line, the signs and the minors to the student. Tier 2 "
        r"starts from $@@G2@@$ with an editable grid and the strip locked on $R_2$ with the signs plus, minus, plus; the "
        r"strip shows entries only until Test. Tier 3 locks the grid at $@@G3@@$ except the cell $x$, which takes an integer "
        r"from $-9$ to $9$.",
        r"Test is the only action that checks a challenge. It is enabled when every cell the tier asks for is filled, and it "
        r"has no attempt limit. Everything stays editable after Test.",
        r"All values are exact integers. The tool never rounds and never shows a decimal.",
        held("the Challenge tab",
             r"While a chosen tier is not passed, whenever the grid in Investigate holds that tier's determinant (tier 1, "
             r"$@@G1@@$; tier 2, its starting grid $@@G2@@$; tier 3, $@@G3@@$ with any value in the cell $x$), the minors, "
             r"signed terms and totals of that grid, in the strip and in the line log, show a dash, and no bracket, frame or "
             r"callout compares them."),
    ],
    rules=[
        r"Minor: $M_{ij} = ad - cb$ for the determinant $\begin{vmatrix}a & b\\c & d\end{vmatrix}$ left after deleting row $i$ "
        r"and column $j$.",
        r"Expansion along row $i$: $\Delta = \sum_{j=1}^{3} (-1)^{i+j} a_{ij} M_{ij}$. Expansion along column $j$: "
        r"$\Delta = \sum_{i=1}^{3} (-1)^{i+j} a_{ij} M_{ij}$. The signs read plus, minus, plus on $R_1$, $R_3$, $C_1$ and $C_3$, "
        r"and minus, plus, minus on $R_2$ and $C_2$.",
        r"A filed total is $\sum s_k a_k M_k$ with the student's signs $s_k$. With all three signs taken from the position it "
        r"equals $\Delta$. With all three reversed it equals $-\Delta$. With some reversed it equals $\Delta$ minus twice the "
        r"sum of the correctly signed terms in the reversed slots.",
        r"Accidental agreement: a total can equal $\Delta$ although a sign is off, because the terms in the reversed slots add "
        r"to $0$. A sign on a term that is $0$ never matters. The tool compares totals and signs separately and names this "
        r"case.",
        r"$\Delta = 0$: every correct expansion gives $0$, and so does every pattern with all three signs reversed. A line of "
        r"three zeros gives $\Delta = 0$ with no minor at all.",
        r"Bounds for entries from $-9$ to $9$: each minor has absolute value at most $162$, each term at most $1458$ and each "
        r"filed total at most $4374$.",
        r"Default determinant: $\Delta = -29$ along all six lines. Along $R_2$ the signs plus, minus, plus give $29$. The "
        r"second case $@@H@@$ has value $-26$.",
        r"Matching totals can all be wrong: with every sign reversed, two lines or all six give $-\Delta$. Equal totals are "
        r"therefore compared with $\Delta$ as well; unless $\Delta = 0$, $-\Delta$ never earns the six-line frame.",
        r"The tool never fills a sign by itself and never shows the sign pattern or the exponents $i + j$ of a filed line "
        r"before two filed totals differ, or equal filed totals differ from $\Delta$.",
    ],
    visual_response=[
        (r"Taps a line header",
         r"Over 150 ms the line gets a solid cobalt (#1D4ED8) band and the header turns bold. The strip fills with the three "
         r"entries in order, all signs blank."),
        (r"Focuses a term slot",
         r"The row and column of the entry are struck through with dark slate dashed lines, the four remaining entries get "
         r"teal (#0F766E) dashed outlines, and the same $2 \times 2$ array is drawn inside the slot."),
        (r"Sets a sign",
         r"The minor and the signed term appear in the slot. When all needed signs are set, the total box shows the sum, "
         r"written as three terms and a result in tabular numerals. The total is shown in ink, with no judging colour."),
        (r"Presses File line",
         r"The total moves into the slot of that line in the log over 200 ms, with its three signs as glyphs beside it. Slots "
         r"holding equal totals are joined by a teal bracket labelled 'same value'. Every slot outside the largest group of "
         r"equal totals (every filed slot when no group is the largest) gets a magenta (#BE185D) dashed frame and the word "
         r"'differs', and the exponent $i + j$ of each of its three entries is written under its signs."),
        (r"Edits an entry in Investigate",
         r"Every filed total changes in the same frame; the old value stays above it as a small dark slate ghost for 1 s. The "
         r"zero counters update."),
        (r"Files all six lines with the total $\Delta$",
         r"The log is framed in amber (#B45309) with the label 'six lines, one value' and the value."),
        (r"Presses Test",
         r"The committed grid, line, signs and minors are shown with every term worked out. A sign that differs from "
         r"$(-1)^{i+j}$ gets a magenta dashed frame with that power written beside it; a typed minor that differs from the "
         r"true one gets a magenta dashed frame with its cross products written out. Each condition met gets a teal tick "
         r"followed by its words."),
    ],
    feedback=[
        (r"Parameter change: picks a line, sets a sign or edits an entry",
         r"Immediate in Explore and Investigate. The strike lines, the minor, the term and the total follow within 150 ms."),
        (r"Correct move: files a total that matches the filed lines",
         r"The two slots join with the teal bracket and the strip states the fact, for example '$R_2$ and $C_3$ give the same "
         r"value.' If the match is accidental: 'The totals match because the reversed terms add to $0$. Change an entry and see "
         r"whether they still match.' If the equal totals are not $\Delta$: 'These totals match each other, but check each "
         r"sign against its $i + j$.' The exponents are then written under the matching filings."),
        (r"Incorrect move: files a total that differs",
         r"The student's total is kept and shown beside the others, for example '$R_1$ gives $-29$ and your $R_2$ gives $29$. "
         r"Compare your signs with the numbers $i + j$ written under them.' When all three signs of a filing are the reverse "
         r"of the position signs, the strip adds 'This total is the other one with its sign changed.' The strip never says "
         r"'wrong'."),
        (r"Invalid build: an entry outside $-9$ to $9$, a blank sign or a missing minor",
         r"The cell returns to its last value with the note of the behaviour rules, or the button stays disabled and the strip "
         r"names what is missing, for example 'The term with entry $5$ has no sign yet.'"),
        (r"Relationship reached: all six lines filed with the value $\Delta$, or a line with a zero filed",
         r"A one-line callout: 'Six lines, one value.' or 'The term with entry $0$ needed no minor.'"),
        (r"Pattern discovered: three filed lines agree",
         r"The strip asks once: 'Which line of this determinant would you pick if you had to work by hand, and why?'"),
        (r"Stuck: three Tests that fail, or 45 s without a change in Challenge",
         r"The three hint tiers of the ladder are offered one at a time. In Explore and Investigate the ladder opens only on "
         r"request."),
        (r"Prediction set against the evidence: two lines filed",
         r"The locked choice is written beside the filed totals without a verdict. If the pattern plus, minus, plus has been "
         r"tried on only one line, the strip asks: 'Which filing of yours would put your choice to the test?'"),
        (r"Challenge completed: a tier passes at Test",
         r"An insight card gives the invariant and the number of Tests used for the tier: tier 1, 'Two zeros in the chosen "
         r"line leave one minor, and the value is the same as along any line.'; tier 2, 'Reversed signs give the true value "
         r"only when it is $0$, the one number equal to its own negative.'; tier 3, 'An unknown outside the chosen line "
         r"sits in one minor and leaves a linear equation.' It then offers the edge case 'make a whole line zero', or the "
         r"next tier."),
        (r"Timing",
         r"Immediate in Explore and Investigate. Delayed in Challenge: no total and no check appear before Test."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse, then a steady 2 px outline until the next action). Explore and "
        r"Investigate: the row header and column header of the entry in the first slot. Challenge tier 1: the zero counters "
        r"of all six lines. Tier 2: the two total boxes shown by the last Test, or the entries of $R_2$ before any Test. "
        r"Tier 3: the two zeros of the grid.",
        r"Tier 2, conceptual nudge (a question). Explore and Investigate: 'Which two numbers give the address of this entry, "
        r"and what is $-1$ raised to their sum?' Challenge tier 1: 'Which line leaves you only one minor to evaluate?' Tier "
        r"2: 'How does the total from the reversed signs compare with the true value, and when can a number equal its own "
        r"negative?' Tier 3: 'Which line makes the value depend on a single determinant of order two?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Explore and Investigate: the sign of the first slot is "
        r"written as $(-1)^{i+j}$ with the student's $i$ and $j$ put in, and the student does the other two. Challenge tier 1: "
        r"the zero terms along the chosen line are struck out and the surviving array is written out; the student gives its "
        r"sign and value. Tier 2: the line 'total from the reversed signs $= -\Delta$' is written, and the student decides what "
        r"$\Delta$ must be and changes entries to get it. Tier 3: the surviving array is written as $1(2) - x(3)$; the student "
        r"attaches the entry and its sign and solves for $x$.",
    ],
    flow="Explore -> Investigate -> Challenge",
    phases=[
        dict(name="Tab 1 Explore",
             purpose=r"File expansions along several lines of one fixed determinant and compare the totals.",
             prompt="Answer the question, then set signs, file a line, try another.",
             controls=["Determinant grid", "Expansion strip", "File line button", "Sign prediction"], feedback="immediate"),
        dict(name="Tab 2 Investigate",
             purpose=r"Change the entries, add zeros and watch which filed lines keep agreeing.",
             prompt="Change entries, add zeros and watch every filed total.",
             controls=["Determinant grid", "Expansion strip", "File line button"], feedback="immediate"),
        dict(name="Tab 3 Challenge",
             purpose=r"Choose a line to save work, expose a sign pattern and recover a missing entry.",
             prompt="Choose a tier, build your answer, then press Test.",
             controls=["Challenge selector", "Determinant grid", "Expansion strip", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Evaluate $@@G1@@$ along the line that needs only one determinant of order two.",
         r"Accepted at Test exactly when the selected line is $C_3$, the sign on the entry $3$ is plus, the typed minor is $14$ "
         r"and so the total is $42$. Another line with a correct total is shown with the count of minors it used and the words "
         r"'a line with fewer minors exists'."),
        ("Boundary or misconception",
         r"The strip is locked on $R_2$ of $@@G2@@$ with the signs plus, minus, plus. Change entries until this pattern gives "
         r"the true value, keeping all three entries of $R_2$ non-zero.",
         r"Accepted at Test exactly when the committed determinant has value $0$ and all three entries of its second row are "
         r"non-zero. Any such determinant qualifies. Otherwise Test shows the true value $\Delta$ and the locked pattern's "
         r"total $-\Delta$ side by side; for the starting grid these are $-20$ and $20$."),
        ("Inverse or synthesis",
         r"For $@@G3@@$, find the integer $x$ that gives the value $-14$, expanding along the line with only one minor.",
         r"Accepted at Test exactly when $x = 3$, the selected line is $C_3$, the sign on the entry $2$ is plus and the typed "
         r"minor is $-7$. A different $x$ is substituted and the value it produces, $2(2 - 3x)$, is shown beside the target "
         r"$-14$."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the log. It shows the last determinant used, every filed line with its "
        r"three signs and its total, and, from the lines that agree with $(-1)^{i+j}$, the sentence: 'Along any row or column, "
        r"with the sign $(-1)^{i+j}$ on each term, the expansion gives the same value.' If a line with a zero was filed it adds: "
        r"'A zero in the chosen line removes its minor.' Exit actions: Open sandbox (Investigate with the last determinant) "
        r"and Next practice problem."),
    reset=(
        r"Undo (also Control+Z) reverses the last single step, that is one selection, sign, entry, filing or Test result, up "
        r"to 30 steps; the locked sign prediction is not undone. Reset opens a menu of Reset View, Reset Phase and New Case. "
        r"Reset View clears the focus outlines and keeps all values. Reset Phase restores the default determinant and empties "
        r"the strip; in Explore and Investigate the filed lines are kept and their totals recomputed, and in Challenge it "
        r"restores the starting state of the chosen tier. New Case switches between the default determinant and $@@H@@$ in "
        r"Explore and Investigate, each keeping its own log, and moves to the next tier in Challenge. Tiers marked done stay "
        r"done until a full reload."),
    constraints=[
        r"Colour tokens: the selected line cobalt #1D4ED8 (solid band and bold header); the surviving minor teal #0F766E "
        r"(dashed outline); struck row and column dark slate #334155 (dashed lines); a total that differs magenta #BE185D "
        r"(dashed frame and the word 'differs'); the six-line agreement amber #B45309 (frame and label). Colour is never the "
        r"only signal.",
        CONTRAST,
        r"All maths is typeset with KaTeX; grid, strip and log use tabular numerals so that a change never shifts the layout.",
        r"At most 4 primary controls in any tab; the grid with its headers is one control and the strip with its toggles is "
        r"one control. The workspace takes at least 65% of the viewport and at most 3 linked representations are shown. The "
        r"tool has no coordinate plane.",
        ACCESS,
        QUIET,
    ],
    minutes=10,
    also_used_on=[],
)


# =====================================================================================================================
# T02  Third vertex: area, sign, collinearity
# =====================================================================================================================
T02 = tool(
    tid="M12-CH04-T02",
    name="Third Vertex: Area and Sign",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 4: Determinants",
    reference="section 4.3, pages 82 to 83",
    concept=r"The determinant with a column of ones for a triangle with a fixed base and a movable third vertex: half its "
            r"absolute value is the area, its sign depends on the side of the base and on the order of the rows, and it is "
            r"$0$ exactly when the three points are collinear.",
    category="Cat. 5: Geometric Manipulation Tool",
    ui_pattern="UI 2: Geometry Construction Interface",
    objective=r"Locate every position of a third vertex that gives a stated area or a zero determinant, and explain the sign "
              r"of the determinant from the side of the base and the order of the rows.",
    experience=r"Dragging one corner of a triangle changes the determinant live, and stamping the places that give one chosen "
               r"area builds up not one line of points but two, one on each side of the base. Swapping two rows reverses the "
               r"sign while the triangle stays exactly where it was. Bringing the corner onto the line of the base flattens "
               r"the triangle and sends the determinant to zero.",
    initial_screen=(
        r"Tab 1 (Construct) is open in light mode on a 1280 by 720 reference screen. A tab bar reads Construct, Test, Compare, "
        r"Refine, with Undo and Reset at its right end. The canvas (about 75%) is a coordinate plane with $x$ from $-4$ to $10$ and "
        r"$y$ from $-3$ to $9$ at a 1:1 aspect ratio, a slate (#94A3B8) one-unit grid and dark slate axes with arrowheads and "
        r"italic labels $x$ and $y$. Fixed cobalt dots $A(1, 2)$ and $B(5, 4)$ are joined by a solid cobalt segment; the line "
        r"through them is not drawn. A magenta draggable vertex $P$ starts at $(2, 6)$ and the triangle $ABP$ is lightly "
        r"tinted. A slim primitive bar along the top of the canvas holds Stamp and Join stamps, greyed in Construct. The "
        r"invariant card on the right (25%) shows the determinant $D = @@V0@@ = 14$ with rows labelled $A$, $B$, $P$, then "
        r"'area $= \frac{1}{2}|D| = 7$', then the row order switch set to $A, B, P$. Below the canvas sit the one-line prompt "
        r"and a one-line feedback strip, written 'the strip' below, which is empty. No stamps are shown."),
    objects=[
        ("Third vertex P", "draggable point with coordinate boxes",
         r"$x$ from $-4$ to $10$ and $y$ from $-3$ to $9$, snapped to steps of $0.5$; default $(2, 6)$. Dragged, moved with the "
         r"arrow keys in steps of $0.5$, or typed into two coordinate boxes. An 11 px core with a soft halo and a grab cursor; "
         r"live coordinate badge beside the point."),
        ("Row order switch", "two-way segmented choice",
         r"Rows $A, B, P$ (default) or $B, A, P$. It reorders the rows of the determinant and changes nothing on the plane."),
        ("Locus prediction", "three-way choice",
         r"'one line', 'two lines' or 'a closed curve' for all the places of $P$ with area $4$. Test tab only; nothing is "
         r"preselected."),
        ("Stamp button", "outlined button",
         r"Leaves a persistent mark at the present position of $P$ when the tab's condition holds: area $4$ in Test, $D = 0$ "
         r"in Compare, and any position in tier 2 of Refine. At most 40 stamps; a second stamp on the same point is ignored."),
        ("Join stamps button", "outlined button",
         r"In Test, enabled after a locus prediction and at least two area stamps on each side of $AB$. In Compare, enabled "
         r"after three zero stamps. "
         r"Draws the line or lines through the stamps."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3 of Refine. Tier 1 is selected on first opening. A completed tier shows the word done."),
        ("Test button", "solid primary button",
         r"Available only in Refine. Checks the committed position or stamps against the condition of the chosen tier."),
    ],
    representations=["coordinate plane with the base, the third vertex, the triangle and the stamps",
                     "determinant with its three rows filled from the points, and its value",
                     "area readout and list of stamps with their values of the determinant"],
    actions=[
        r"Drag $P$, or move it with the arrow keys, or type its coordinates.",
        r"Switch the order of the rows $A$ and $B$.",
        r"Stamp positions of $P$ with area $4$, then join the stamps.",
        r"Stamp positions with $D = 0$, then join them and compare the lines.",
        r"Choose a challenge tier, place or stamp $P$ and press Test.",
    ],
    behaviour=[
        r"In Test the locus prediction may be changed until Join stamps is pressed; from then on it is locked, and the lines "
        r"of equal area stay hidden until that press.",
        r"$P$ snaps to the half-unit lattice and cannot leave the plane. A typed value outside the ranges, or not a multiple "
        r"of $0.5$, is rejected: the box returns to its last value with an amber dashed frame and the note 'Use a multiple of "
        r"$0.5$ inside the plane'.",
        r"The drag target of $P$ is at least 44 by 44 px with a halo. While dragging on touch the coordinate badge is lifted "
        r"above the finger.",
        r"Rows, value and area update at 60 fps during a drag.",
        r"In the Test tab a press of Stamp away from area $4$ leaves no mark; the strip states the area at that position. In "
        r"Compare a press away from $D = 0$ leaves no mark and states the value of $D$.",
        r"The line $AB$, the lines of equal area and any target position are never drawn before the student joins stamps.",
        r"Refine has its own plane with a new fixed base, $G(1, 5)$ and $H(5, 1)$, joined by a solid cobalt segment: "
        r"$A$, $B$ and any stamp, joined line, ghost or list entry of the earlier tabs are absent from it, and the "
        r"line $GH$ is never drawn. The free tabs cannot move their base, so no tier can be set up in them. In Refine "
        r"the rows are fixed in the order $G, H, P$ and no live determinant or area is shown while $P$ moves; they "
        r"appear at Test. Until then the triangle keeps one plain tint with no sign label or 'flat' label, and a tier 2 stamp "
        r"is a plain dark slate cross with its coordinates only; its shape and value of $D$ appear at Test. Test has no "
        r"attempt limit and $P$ stays movable afterwards. Tier 3 adds the fixed teal point $C(7, 2)$.",
        r"All values are exact: with $P$ on the half-unit lattice, $D$ is an integer and the area is a multiple of $0.5$.",
    ],
    rules=[
        r"With rows $A(1, 2)$, $B(5, 4)$, $P(x, y)$, each followed by $1$: $D = 4y - 2x - 6$. The area of triangle $ABP$ is "
        r"$\frac{1}{2}|D| = |2y - x - 3|$.",
        r"With rows $B, A, P$ the value is $-D$; the area is unchanged.",
        r"With rows $A, B, P$: $D > 0$ when $P$ lies above the line $AB$ and $D < 0$ when $P$ lies below it.",
        r"Area $4$ means $D = 8$ or $D = -8$, that is $2y - x = 7$ or $2y - x = -1$: two lines parallel to $AB$, one on each "
        r"side.",
        r"$D = 0$ exactly when $2y - x = 3$, the line $AB$, including $P = A$ and $P = B$. When $P$ is on $A$ or $B$ two rows are "
        r"equal and the strip says so.",
        r"On the plane $D$ runs from $-38$ to $38$, so the area is at most $19$.",
        r"Refine: with rows $G(1, 5)$, $H(5, 1)$, $P(x, y)$, each followed by $1$, $D = 4x + 4y - 24$ and the area of "
        r"triangle $GHP$ is $|2x + 2y - 12|$. $D > 0$ when $P$ lies above the line $GH$, $x + y > 6$. On the plane $D$ "
        r"runs from $-52$ to $52$. Tier 3: $G$, $C(7, 2)$ and $P$ are collinear exactly when $\begin{vmatrix}1 & 5 & "
        r"1\\7 & 2 & 1\\x & y & 1\end{vmatrix} = 0$, that is $x + 2y = 11$. Together with area $3$ for $GHP$ this "
        r"leaves exactly $P(-2, \frac{13}{2})$, where $D = -6$, and $P(4, \frac{7}{2})$, where $D = 6$.",
    ],
    visual_response=[
        (r"Drags $P$",
         r"The triangle, the third row, $D$ and the area follow. A dark slate dashed ghost keeps the starting triangle. For "
         r"$D > 0$ the fill is cobalt tint with no hatching and the label '$D > 0$'; for $D < 0$ it is magenta tint with "
         r"diagonal hatching and the label '$D < 0$'."),
        (r"Switches the row order",
         r"The two rows exchange places over 200 ms and the sign of $D$ flips. The plane does not move; a label reads 'same "
         r"triangle, same area'."),
        (r"Reaches $D = 0$",
         r"The triangle closes into a single segment, the value turns amber (#B45309) and the label 'flat: $D = 0$' appears "
         r"beside $P$."),
        (r"Stamps a position",
         r"A mark with its value of $D$ stays on the plane and joins the list: a filled circle when $D > 0$, a hollow square "
         r"when $D < 0$, an amber diamond when $D = 0$."),
        (r"Presses Join stamps in Test",
         r"Over 250 ms two teal dashed lines grow through the stamps, labelled $2y - x = 7$ and $2y - x = -1$, with parallel "
         r"tick marks they share with $AB$. The locked prediction is written beside them."),
        (r"Presses Join stamps in Compare",
         r"A solid amber line through the zero stamps, $A$ and $B$ is drawn and labelled $2y - x = 3$. Any earlier area lines "
         r"reappear faintly on both sides of it."),
        (r"Presses Test",
         r"The committed triangle is drawn with its determinant rows, $D$ and area. A condition that holds gets a teal tick and "
         r"its words; one that fails is written beside the student's own number, for example 'area $6$ asked, area $5$ built'."),
    ],
    feedback=[
        (r"Parameter change: drags $P$ or switches the rows",
         r"Immediate in Construct, Test and Compare. Triangle, rows, value and area update together."),
        (r"Correct move: a stamp that meets the condition",
         r"The mark appears with one line, for example 'Area $4$ with $D = -8$.' A passed tier gets one line of consolidation "
         r"naming the condition on $D$ that the student's position satisfies."),
        (r"Incorrect move: a stamp away from the condition, or a failed Test",
         r"The student's own triangle is kept and measured: 'Here $D = 6$, so the area is $3$. Move $P$ and watch which way the "
         r"area grows.' At Test with the right size but the other sign in tier 1: 'Your area is $6$, but $D = -12$. The task "
         r"asked for a positive value.' The strip never says 'wrong'."),
        (r"Invalid build: coordinates off the lattice or outside the plane, or Join pressed too early",
         r"The box returns to its last value with the note of the behaviour rules, or the disabled button states what it needs, "
         r"for example 'Join needs more stamps.'"),
        (r"Relationship reached: $P$ on the line $AB$, or both area lines joined",
         r"A one-line callout: '$A$, $B$ and $P$ are collinear.' or 'One area, two values of $D$, one on each side of $AB$.'"),
        (r"Pattern discovered: four area stamps all with the same value of $D$",
         r"The strip asks once: 'Every stamp so far has the same $D$. Can the area be $4$ with a different $D$?'"),
        (r"Stuck: three failed Tests, or 45 s without a new stamp or Test",
         r"The three hint tiers are offered one at a time."),
        (r"Prediction set against the evidence: area stamps joined",
         r"The strip sets the choice beside the drawing without a verdict, for example 'You chose a closed curve. Your "
         r"stamps lie on two parallel lines.'"),
        (r"Challenge completed: a tier passes at Test",
         r"An insight card gives the invariant and the number of Tests used: tier 1, 'A stated sign and area keep $P$ on one "
         r"side of the base, yet many places qualify.'; tier 2, 'One area gave two places on the given line, one for each sign "
         r"of $D$.'; tier 3, 'Two determinant conditions fix $P$, and each sign of $D$ gives its own place.' It then offers "
         r"the edge case 'drag $P$ onto $A$', then the sandbox."),
        (r"Timing",
         r"Immediate in Construct, Test and Compare. Delayed in Refine: nothing is measured before Test."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse, then a steady 2 px outline until the next action). Construct: the third "
        r"row of the determinant. Test and Compare: the base $AB$ and a dashed teal height from $P$ to it. Refine tier 1: the "
        r"row order label $G, H, P$. Tier 2: the grid line $x = 2$. Tier 3: the points $G$ and $C$.",
        r"Tier 2, conceptual nudge (a question). Construct: 'What stays the same when only the two rows change places?' Test: "
        r"'With the base fixed, where can $P$ go without changing its distance from the line of $AB$?' Compare: 'What has "
        r"happened to the height when $D = 0$?' Refine tier 1: 'Which values of $D$ give area $6$, and which of them does the "
        r"task allow?' Tier 2: 'How many values can $D$ take if the area is $5$?' Tier 3: 'Which determinant must be $0$, and "
        r"which two values may the other one take?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Test: $D = 4y - 2x - 6$ is written with the present $x$ "
        r"of $P$, rounded up to an integer so that $y$ falls on the lattice, put in and set equal to $8$; the student solves "
        r"for $y$ and looks for another equation. Compare: the same "
        r"expression is set equal to $0$ and the student solves. Refine tier 1: $4x + 4y - 24 = 12$ is written and the student "
        r"picks a point. Tier 2: on $x = 2$ the value is written as $D = 4y - 16$; the student states both equations "
        r"and solves. "
        r"Tier 3: the collinearity condition is written as $x + 2y = 11$; the student joins it to the area condition.",
    ],
    flow="Construct -> Test -> Compare -> Refine",
    phases=[
        dict(name="Tab 1 Construct",
             purpose=r"Move the third vertex and the row order and watch the determinant and the area.",
             prompt="Drag P, then swap the rows. Watch D and the area.",
             controls=["Third vertex P", "Row order switch"], feedback="immediate"),
        dict(name="Tab 2 Test",
             purpose=r"Predict the shape formed by all positions of one fixed area, then collect them.",
             prompt="Predict the shape of all area 4 places, stamp, then join.",
             controls=["Third vertex P", "Locus prediction", "Stamp button", "Join stamps button"], feedback="immediate"),
        dict(name="Tab 3 Compare",
             purpose=r"Collect positions where the determinant is zero and set that line beside the area lines.",
             prompt="Stamp positions where D is zero, join them, then compare.",
             controls=["Third vertex P", "Row order switch", "Stamp button", "Join stamps button"], feedback="immediate"),
        dict(name="Tab 4 Refine",
             purpose=r"Place the vertex to meet conditions on area, sign and collinearity without a live readout.",
             prompt="Choose a tier, place or stamp P, then press Test.",
             controls=["Challenge selector", "Third vertex P", "Stamp button", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"For the base $G(1, 5)$, $H(5, 1)$, place $P$ so that triangle $GHP$ has area $6$ square units and $D$, with "
         r"rows $G, H, P$, is positive.",
         r"Accepted at Test exactly when $D = 12$, that is $x + y = 9$. Several positions of the half-unit lattice lie on that "
         r"line; every one of them qualifies and none is shown."),
        ("Boundary or misconception",
         r"Keep $P$ on the line $x = 2$. Stamp every position at which triangle $GHP$ has area $5$ square units, then "
         r"press Test.",
         r"Accepted at Test exactly when the stamps are the two points $(2, \frac{13}{2})$ and $(2, \frac{3}{2})$ and "
         r"no other. "
         r"With only one of them Test reports its value of $D$ and the words 'one position of area $5$ is still missing'. Any "
         r"other stamp is listed with its own area."),
        ("Inverse or synthesis",
         r"With $C(7, 2)$ shown, place $P$ so that triangle $GHP$ has area $3$ and the points $G$, $C$, $P$ are collinear.",
         r"Accepted at Test exactly when $P = (-2, \frac{13}{2})$ or $P = (4, \frac{7}{2})$. Test shows both "
         r"determinants, the one for $GHP$ and the one for $GCP$. After a pass the strip asks, without requiring it, "
         r"for the second position."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is drawn from the student's stamps and last triangle. It shows the determinant, its "
        r"value and the area, and fills only the lines the student reached: 'The area is half the determinant, taken in "
        r"absolute value.' 'A given area allows the determinant either sign: here on the two sides of $AB$.' 'The determinant "
        r"is $0$ exactly when the three points are collinear.' Exit actions: Open sandbox (Construct with the last position) "
        r"and Next practice problem."),
    reset=(
        r"Undo (also Control+Z) reverses the last single step, that is one move of $P$ ending in a release, one row switch, one "
        r"stamp, one join or one Test, up to 30 steps. Reset opens a menu of Reset View, Reset Phase and New Case. Reset View "
        r"hides the ghost triangle and re-centres labels. Reset Phase returns $P$ to $(2, 6)$, restores rows $A, B, P$ "
        r"in the free tabs and "
        r"clears only the stamps of the current tab that have been neither joined nor tested; joined lines with their "
        r"stamps, tested stamps and passed tiers are kept. New Case moves to the next tier in Refine and is disabled elsewhere. "
        r"Tiers marked done stay done until a full reload."),
    constraints=[
        r"Colour tokens: $A$, $B$, $G$, $H$ and the bases cobalt #1D4ED8 (solid); $P$ and its row magenta #BE185D; "
        r"lines of equal area and "
        r"the point $C$ teal #0F766E (dashed, labelled); zero determinant amber #B45309 (diamond and label); grid slate "
        r"#94A3B8. Each side of the base also differs in hatching, mark shape and the written sign.",
        CONTRAST,
        GRAPH,
        r"The plane keeps a 1:1 aspect ratio at every viewport size. Point labels sit beside their points and never collide; "
        r"there is no corner legend.",
        r"All maths is typeset with KaTeX and all live numbers use tabular numerals.",
        r"At most 4 primary controls in any tab, at most 3 linked representations, canvas at least 65% of the viewport.",
        ACCESS,
        QUIET,
    ],
    minutes=10,
    also_used_on=[],
)


# =====================================================================================================================
# T03  Where the cofactors go
# =====================================================================================================================
T03 = tool(
    tid="M12-CH04-T03",
    name="Where Should the Cofactors Go?",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 4: Determinants",
    reference="section 4.5.1, pages 87 to 89",
    concept=r"The arrangement $M$ of the nine cofactors of a matrix $A$ of order three for which $AM$ and $MA$ are both "
            r"$|A| I$.",
    category="Cat. 2: Mathematical Construction Environment",
    ui_pattern="UI 7: Challenge-Based Problem-Solving Interface",
    objective=r"Construct from the nine cofactors of a matrix of order three an arrangement whose product with the matrix is "
              r"zero away from the diagonal, and justify each product entry by the row of elements and the cofactors that "
              r"make it.",
    experience=r"The student builds a matrix out of nine cofactor tiles, presses Test and reads the product that this "
               r"arrangement really gives. Each surviving entry off the diagonal can be traced to one row of $A$ meeting one "
               r"column of tiles, and they all vanish only when the cofactors of row $k$ stand in order down column $k$. The "
               r"diagonal then repeats a single number, the determinant of $A$, from either side.",
    initial_screen=(
        r"Tab 1 (Build) is open in light mode on a 1280 by 720 reference screen. A tab bar reads Build, Compare, Challenge, "
        r"with Undo and Reset at its right end. The canvas (68%) shows, left to right: the matrix $A = @@A@@$ in a solid cobalt "
        r"frame; an empty $3 \times 3$ slot grid $M$ in a dashed teal frame; and a product frame headed $AM$ whose six places off "
        r"the diagonal carry a faint target $0$ and whose diagonal places are empty. Under $A$ and $M$ is a tray of nine tiles "
        r"in this fixed order: $A_{23} = 4$, $A_{11} = -2$, $A_{32} = 2$, $A_{13} = -1$, $A_{21} = -3$, $A_{33} = -5$, "
        r"$A_{12} = -4$, $A_{31} = 1$, $A_{22} = 5$. The right rail (32%) holds the Test button (disabled), a Test counter at "
        r"$0$, the one-line prompt and an empty one-line feedback strip, written 'the strip' below. Tab 2 is locked until the "
        r"first Test; Tab 3 is locked until a Test in Build or Compare leaves no non-zero entry off the diagonal, or until "
        r"eight Tests have been made."),
    objects=[
        ("Tile tray and slot grid M", "drag and drop construction grid with a tray of nine tiles",
         r"Each tile carries its name $A_{ij}$ and its value and is used exactly once. A tile is dragged to a slot, or tapped "
         r"and then a slot is tapped; tapping a filled slot sends its tile back. In tier 1 of Challenge there is no tray and "
         r"each slot takes a typed integer from $-30$ to $30$."),
        ("Product side switch", "two-way segmented choice",
         r"$AM$ (default) or $MA$. Available in Compare. Shows the chosen product of the last tested arrangement."),
        ("Test button", "solid primary button",
         r"Enabled when all nine slots are filled, or in tier 3 when the entry grid differs from its start. Computes and shows "
         r"the products."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3. Tier 1 is selected on first opening. A completed tier shows the word done."),
        ("Entry grid of E", "editable 3 by 3 matrix, tier 3 only",
         r"Starts at $E = @@EM@@$. Each entry is an integer from $-9$ to $9$. A changed entry is marked; changing a second "
         r"entry returns the first to its original value."),
    ],
    representations=["matrix $A$ beside the slot grid $M$ with its tile tray",
                     "product of the tested arrangement",
                     "row and column breakdown of a selected product entry"],
    actions=[
        r"Drag each cofactor tile into a slot of $M$.",
        r"Press Test and read the product.",
        r"Tap a product entry to see which row and which column made it, then move tiles and test again.",
        r"Switch between $AM$ and $MA$.",
        r"Choose a challenge tier, build or edit, and press Test.",
    ],
    behaviour=[
        r"No product entry is computed or shown before Test. Moving any tile after a Test greys the product and marks it "
        r"'old arrangement' until the next Test.",
        r"A slot accepts one tile; dropping onto a filled slot swaps the two. Tiles snap within 24 px of a slot centre and "
        r"otherwise return to where they came from.",
        r"Tapping a product entry in position $(i, k)$ of $AM$ outlines row $i$ of $A$ and column $k$ of $M$; for $MA$ it "
        r"outlines row $i$ of $M$ and column $k$ of $A$. The breakdown line keeps the name of each tile beside its value.",
        r"Typed values that are not integers in the stated range return the cell to its previous content with the note 'Use an "
        r"integer in the range shown'.",
        r"Challenge tier 1 shows $B = @@B@@$ and an empty typed grid. Tier 2 shows $S = @@S@@$ with its nine cofactor tiles, "
        r"$S_{11}$ to $S_{33}$, whose values are the entries of $@@SC@@$ in matching positions; the tray order is fixed as "
        r"$S_{23}, S_{11}, S_{32}, S_{13}, S_{21}, S_{33}, S_{12}, S_{31}, S_{22}$. Tier 3 shows the entry grid of $E$ and a "
        r"locked grid $M$ that always holds each cofactor of the present $E$ in the position of its own element.",
        r"The number of Tests is unlimited and is only counted. The arrangement stays editable after every Test.",
        r"All values are exact integers.",
    ],
    rules=[
        r"Cofactor: $A_{ij} = (-1)^{i+j} M_{ij}$. For the default $A$ the cofactors in the positions of their elements are "
        r"$@@AC@@$ and $|A| = -11$.",
        r"If column $k$ of $M$ holds $A_{m1}, A_{m2}, A_{m3}$ in order, then $(AM)_{ik} = a_{i1}A_{m1} + a_{i2}A_{m2} + "
        r"a_{i3}A_{m3}$, which is $|A|$ when $i = m$ and $0$ when $i \neq m$. So that column has its zeros off the diagonal "
        r"exactly when $m = k$.",
        r"The arrangement with $A_{k1}, A_{k2}, A_{k3}$ down column $k$ is $@@AJ@@$. It gives $AM = MA = -11 I$. Among all "
        r"placements of the nine tiles it is the only one for which $AM$ is $0$ everywhere off the diagonal.",
        r"Two single columns also give both their zeros although they are not one row's cofactors: $(2, 4, 1)$ in column $1$ "
        r"(tiles $A_{32}, A_{23}, A_{31}$) and $(-1, -2, 5)$ in column $3$ (tiles $A_{13}, A_{11}, A_{22}$). They are the "
        r"cofactors of rows $1$ and $3$ with every sign changed, so the diagonal entry is $11$, not $-11$. Neither fits into "
        r"an arrangement with all six zeros. A correct column is column $k$ holding $A_{k1}, A_{k2}, A_{k3}$ in order.",
        r"The tiles left in the positions of their own elements give $AM = @@APC@@$.",
        r"Tier 1: $|B| = 11$ and the accepted matrix is $@@BJ@@$.",
        r"Tier 2: $|S| = 0$. The arrangement $M = @@SJ@@$ gives $SM = O$ and $MS = O$, and it is the only placement of the tiles "
        r"that gives both. Other placements, for example $M$ with its columns exchanged, give $SM = O$ but $MS \neq O$.",
        r"Tier 3: $|E| = 4$ and the cofactors in place are $@@EC@@$. Placed in position they give $EM = |E| I$ exactly when the "
        r"matrix of cofactors equals its transpose. Exactly two single-entry changes achieve this: $a_{12} = 3$, with "
        r"$|E| = -8$, and $a_{21} = 1$, with $|E| = 8$.",
        r"The tool does not name the arrangement; the formal definition follows in the lesson.",
    ],
    visual_response=[
        (r"Drags or taps a tile into a slot",
         r"The tile snaps over 150 ms, keeps its name and value, and the slot count in the rail rises, for example '6 of 9 "
         r"placed'."),
        (r"Presses Test in Build",
         r"Over 200 ms the product fills. Entries off the diagonal that are not $0$ get a magenta (#BE185D) dashed frame and a "
         r"not-zero glyph; zeros get a teal tick; diagonal values are written in ink."),
        (r"Taps a product entry",
         r"The row and column behind it are outlined (cobalt solid for $A$, teal dashed for $M$) and the breakdown prints the "
         r"sum, for the in-place arrangement at $(1, 2)$: '$3(-4) + 1(5) + 1(2) = -5$' with $A_{12}$, $A_{22}$, $A_{32}$ named "
         r"under the second factors."),
        (r"Reaches a product with every entry off the diagonal equal to $0$",
         r"The off-diagonal zeros join with a teal frame, the diagonal gets an amber (#B45309) band showing the repeated value, "
         r"and each column of $M$ is tagged 'cofactors of row $k$' with the number of the row whose cofactors it holds. In "
         r"tier 2 these marks wait until $SM$ and $MS$ are both $O$."),
        (r"Switches to $MA$",
         r"The two factors exchange sides over 200 ms and the new product appears with the same marking."),
        (r"Presses Test in Challenge",
         r"The products $BM$, or $SM$ and $MS$, or $EM$, are shown with the same marks. In tier 3 the newly computed cofactors "
         r"appear in $M$, and each pair of cofactors on opposite sides of the diagonal that differ is joined by a magenta "
         r"dashed link."),
    ],
    feedback=[
        (r"Parameter change: places, removes or swaps a tile, or edits an entry",
         r"Immediate for the placement itself; any shown product is marked 'old arrangement'."),
        (r"Correct move: a Test with all zeros off the diagonal",
         r"'Every entry off the diagonal is $0$ and the diagonal repeats $-11$. Tap one zero and name the row of cofactors in "
         r"it.'"),
        (r"Incorrect move: a Test with a non-zero entry off the diagonal",
         r"The actual product stays on screen and the strip reads one surviving entry, for example '$(AM)_{12} = -5$: row $1$ of "
         r"$A$ met $A_{12}$, $A_{22}$, $A_{32}$. Which sums of elements and cofactors are sure to be $0$?' The strip never says "
         r"'wrong'."),
        (r"Invalid build: a slot left empty, or a typed value outside the range",
         r"Test stays disabled and the rail states how many slots are empty, or the cell reverts with its note."),
        (r"Relationship reached: one column gives two zeros in the right places",
         r"That column is framed in teal: 'This column of $M$ now gives zeros off the diagonal. What do its three tiles have in "
         r"common?' If a column holds one row's cofactors but puts $|A|$ off the diagonal: 'This column found the value $-11$, "
         r"but in the wrong row. Which column should these tiles take?' With the matrix $A$, a column that gives two zeros "
         r"and $11$, on or off the diagonal, gets no teal frame: 'These tiles give $11$, but $|A| = -11$. Do the three come "
         r"from one row?'"),
        (r"Pattern discovered: $MA$ viewed after a successful $AM$",
         r"The strip asks: 'The same $M$ works on both sides. Predict what happens for a matrix with determinant $0$.'"),
        (r"Stuck: three Tests without a new correct column, or 60 s without a move",
         r"The three hint tiers are offered one at a time."),
        (r"Challenge completed: a tier passes at Test",
         r"An insight card gives the invariant and the number of Tests used: tier 1, '$BM = MB = |B| I$, with each column of "
         r"your $M$ holding the cofactors of one row of $B$.'; tier 2, 'Here $|S| = 0$ and the same construction gives $O$ "
         r"on both sides.'; tier 3, 'Cofactors left in place work exactly when turning their rows into columns changes "
         r"nothing.' It then offers the edge case of the next tier, or the sandbox."),
        (r"Timing",
         r"Delayed in Build and Challenge: nothing is computed before Test. Immediate in Compare."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse, then a steady 2 px outline until the next action). Build and tiers 1 "
        r"and 2: the surviving entry of largest absolute value and the column of $M$ that made it (in tier 2, when $SM = O$ "
        r"but $MS \neq O$, the largest entry of $MS$ in absolute value and the row of $M$ that made it); before any Test, the "
        r"six target zeros. Tier 3: the grid $M$ and the places reflected across its diagonal.",
        r"Tier 2, conceptual nudge (a question). Build: 'The elements of one row times the cofactors of which row give $0$, "
        r"and times which give $|A|$?' Tier 1: 'Which row of $B$ meets the first column of $M$ to give the first diagonal "
        r"entry?' Tier 2: 'Does a determinant of $0$ change which cofactors belong in a column?' Tier 3: 'For which kind of "
        r"cofactor matrix does it make no difference whether rows are turned into columns?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Build: the tile $A_{12} = -4$ moves to row $2$, column $1$ "
        r"with the line 'so that row $1$ of $A$ meets its own cofactors down column $1$'; the student places the rest. Tier 1: "
        r"$B_{11} = -4$ is worked out and typed into its slot. Tier 2: one tile, $S_{12} = 6$, is placed in row $2$, column $1$. "
        r"Tier 3: $A_{12}$ and $A_{21}$ of $E$ are written as $-6$ and $-2$; the student chooses one entry whose change makes "
        r"them equal and then checks the other pairs.",
    ],
    flow="Problem -> Interaction -> Mathematical Insight",
    phases=[
        dict(name="Tab 1 Build",
             purpose=r"Attempt the construction before any rule for the arrangement has been stated.",
             prompt="Arrange the tiles so AM is zero off the diagonal, then Test.",
             controls=["Tile tray and slot grid M", "Test button"], feedback="delayed"),
        dict(name="Tab 2 Compare",
             purpose=r"Trace each product entry and compare multiplication on the two sides.",
             prompt="Tap product entries, then switch sides and compare AM with MA.",
             controls=["Product side switch", "Tile tray and slot grid M", "Test button"], feedback="immediate"),
        dict(name="Tab 3 Challenge",
             purpose=r"Transfer the arrangement to a new matrix, to a determinant of zero and to a special case.",
             prompt="Choose a tier, build or change a matrix, then press Test.",
             controls=["Challenge selector", "Tile tray and slot grid M", "Entry grid of E", "Test button"],
             feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"For $B = @@B@@$, work out the cofactors yourself and type the matrix $M$ for which $BM = |B| I$.",
         r"Accepted at Test exactly when all nine typed entries equal those of $@@BJ@@$, so that $BM = MB = 11 I$. Otherwise the "
         r"actual product $BM$ is shown with each entry that differs from $11 I$ outlined and its breakdown available."),
        ("Boundary or misconception",
         r"For $S = @@S@@$, arrange its nine cofactor tiles so that the same construction works on both sides.",
         r"Accepted at Test exactly when $M = @@SJ@@$, equivalently $SM = O$ and $MS = O$. The pass line reads 'Here $|S| = 0$, so "
         r"$|S| I = O$.' If $SM = O$ but $MS \neq O$ the strip reads 'One side is zero, the other is not. With determinant $0$ a "
         r"single product no longer settles the arrangement.'"),
        ("Inverse or synthesis",
         r"Change exactly one entry of $E = @@EM@@$ so that the cofactors, left in the positions of their own elements, give "
         r"$EM = |E| I$.",
         r"Accepted at Test exactly when the one change is $a_{12} = 3$ or $a_{21} = 1$. Any other change shows the new $E$, its "
         r"cofactors in place and the product $EM$ with the entries off the diagonal that are not $0$ outlined."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the last successful arrangement. It shows $A$, the student's $M$ with "
        r"columns tagged by the row of cofactors they hold, $AM$ and, if viewed, $MA$, and the sentence 'With the cofactors of "
        r"row $k$ down column $k$, the product is the determinant times the identity.' If tier 2 was passed it adds 'This stays "
        r"true when the determinant is $0$.' If no arrangement succeeded the card keeps the best tested one and its surviving "
        r"entries, with the link back to Build. Exit actions: Open sandbox (Compare with $M$ editable) and Next practice "
        r"problem."),
    reset=(
        r"Undo (also Control+Z) reverses the last single step, that is one tile move, one typed cell, one entry change or one "
        r"Test result, up to 40 steps. Reset opens a menu of Reset View, Reset Phase and New Case. Reset View clears outlines "
        r"and the breakdown. Reset Phase returns all tiles to the tray, or empties the typed grid, or restores $E$; the last "
        r"arrangement that passed is kept for the takeaway card. New Case "
        r"moves to the next tier in Challenge and is disabled elsewhere. Unlocked tabs and tiers marked done stay until a "
        r"full reload."),
    constraints=[
        r"Colour tokens: $A$, $B$, $S$ and $E$ cobalt #1D4ED8 (solid frame); the built matrix $M$ teal #0F766E (dashed frame); "
        r"surviving entries off the diagonal magenta #BE185D with a not-zero glyph; the repeated diagonal value amber #B45309 "
        r"with a band and its label. Colour is never the only signal; tiles are told apart by their names $A_{ij}$.",
        CONTRAST,
        r"All maths is typeset with KaTeX; matrices, tiles and breakdowns use tabular numerals.",
        r"At most 4 primary controls in any tab; the tray with its slot grid is one control. The canvas takes at least 65% of "
        r"the viewport and at most 3 linked representations are shown. The tool has no coordinate plane.",
        ACCESS,
        QUIET,
    ],
    minutes=12,
    also_used_on=[],
)


# =====================================================================================================================
# T04  Determinants of products and sums
# =====================================================================================================================
T04 = tool(
    tid="M12-CH04-T04",
    name="Determinants of Products and Sums",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 4: Determinants",
    reference="section 4.5.1, Theorems 2 and 3, pages 89 to 90",
    concept=r"The determinant of a product contrasted with the determinant of a sum: $|AB| = |A| |B|$ for square matrices of "
            r"the same order, while $|A + B|$ and $|A| + |B|$ need not agree.",
    category="Cat. 8: Experimentation & Discovery Playground",
    ui_pattern="UI 6: Experimentation Playground",
    objective=r"Distinguish a determinant rule that holds for every pair of matrices tried from an equality that holds only "
              r"for special pairs, by building pairs, sampling pairs and constructing a counterexample.",
    experience=r"After committing to a prediction, the student logs pair after pair and sees that every point comparing "
               r"$|AB|$ with $|A| |B|$ falls on one straight line, while the points comparing $|A + B|$ with $|A| + |B|$ scatter "
               r"around it. A singular factor pins the product to zero, and a sum that lands on the line by chance drops off "
               r"it again after one small change.",
    initial_screen=(
        r"Tab 1 (Predict) is open in light mode on a 1280 by 720 reference screen. A tab bar reads Predict, Experiment, "
        r"Observe, Explain, with Undo and Reset at its right end. Across the top: $A = @@F4A@@$ in a solid cobalt frame and "
        r"$B = @@Q@@$ in a dashed teal frame, with $|A| = 4$ and $|B| = 3$ written beneath. The lower canvas (68% of the "
        r"viewport) holds on the left an empty trial log with columns $|A|$, $|B|$, $|AB|$, $|BA|$, $|A + B|$, and on the right "
        r"an empty comparison plot: one common scale on both axes from $-20$ to $20$, horizontal axis 'from $|A|$ and $|B|$', "
        r"vertical axis 'from the new matrix', and a dark slate dashed line labelled 'equal'. Under the matrices sit the "
        r"prediction panel, the Lock button (disabled), the one-line prompt and an empty one-line feedback strip, written "
        r"'the strip' below. $AB$, $BA$, $A + B$ and their determinants are hidden. Tabs 2 to 4 are locked."),
    objects=[
        ("Prediction panel", "two answer cells",
         r"Cell 1: a typed integer from $-999$ to $999$ for $|AB|$. Cell 2, for $|A + B|$: a two-way choice, 'fixed by $4$ and "
         r"$3$' with its own integer cell, or 'not fixed by $4$ and $3$'. Nothing is preselected."),
        ("Lock button", "solid primary button",
         r"Enabled once both cells are answered. Commits the prediction, reveals the new matrices and unlocks Tabs 2 to 4."),
        ("Grid of A", "editable matrix grid, cobalt solid frame",
         r"Integers from $-9$ to $9$. Default $@@F4A@@$ at order two."),
        ("Grid of B", "editable matrix grid, teal dashed frame",
         r"Integers from $-9$ to $9$. Default $@@Q@@$ at order two."),
        ("Order switch", "two-way segmented choice",
         r"Order $2$ (default) or order $3$ for both matrices together. On first switching to order $3$ both grids hold $I$ with "
         r"the former entries in the top left block. Each order then keeps its own two grids, and switching back shows them "
        r"as they were left."),
        ("Log pair button", "outlined button",
         r"Adds the present pair as a row of the log and as two points of the plot."),
        ("Add ten pairs button", "outlined button",
         r"Appends ten pairs of the chosen order with entries drawn uniformly from $-3$ to $3$, from a seeded generator."),
        ("Plot point picker", "tap, hover or keyboard focus on a point or log row",
         r"Selects one logged pair and shows its two matrices read-only."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3. Tier 1 is selected on first opening. A completed tier shows the word done."),
        ("Test button", "solid primary button",
         r"Available only in Explain. Checks the committed matrices against the condition of the chosen tier."),
    ],
    representations=["grids of $A$ and $B$ with the determinants of $A$, $B$, $AB$, $BA$ and $A + B$",
                     "trial log of determinant values",
                     "comparison plot with the line of equality"],
    actions=[
        r"Answer the two prediction cells and press Lock.",
        r"Edit $A$ and $B$, change the order and press Log pair.",
        r"Press Add ten pairs and tap points that look unusual.",
        r"Choose a challenge tier, build the matrices and press Test.",
    ],
    behaviour=[
        r"Entry cells accept integers from $-9$ to $9$. Anything else returns the cell to its last valid value with an amber "
        r"dashed frame and the note 'Use an integer from $-9$ to $9$'.",
        r"The log holds at most $200$ rows; at the limit both logging buttons are disabled and say 'log full'. Logging a pair "
        r"already in the log adds nothing and highlights that row.",
        r"The plot keeps one scale on both axes. Its half width is the smallest number of the form $1$, $2$ or $5$ times a "
        r"power of ten, at least $20$, that holds every logged coordinate; rescaling animates over 200 ms.",
        r"The random generator is seeded once per session, so Undo followed by Add ten pairs returns the same ten pairs.",
        r"Explain tier 1 locks $A = @@P@@$ and starts $B$ as the zero matrix. Tier 2 locks $a_{11} = 12$, a value "
        r"outside the range of the free grids, and starts every other entry of $A$ and $B$ at $0$. Tier 3 locks "
        r"$A = @@R@@$ and starts $B$ as the zero matrix. All tiers use order two. The determinant of a locked matrix stays "
        r"visible; no determinant of a matrix the student builds, or of a product or sum with it, and no preview point on the "
        r"plot, is shown before Test.",
        r"Test has no attempt limit and the grids stay editable.",
        r"All determinants and products are exact integers.",
        held("the Explain tab",
             r"While tier 1 or tier 3 is chosen and not passed, whenever either grid in Experiment, or a pair picked "
             r"in the log or "
             r"on the plot, holds that tier's locked matrix (tier 1, $@@P@@$; tier 3, $@@R@@$), these show a dash: for tier 1 "
             r"$AB$, $BA$, their determinants and the product points; for tier 3 $A + B$, its determinant and the sum point. "
             r"Tier 2 uses an entry that no free grid accepts."),
    ],
    rules=[
        r"Order two: $|A| = a_{11}a_{22} - a_{21}a_{12}$. Order three: expansion along the first row.",
        r"For square matrices of the same order $|AB| = |A| |B|$ and $|BA| = |A| |B|$, even when $AB \neq BA$. The chapter states "
        r"this without proof; the log shows instances and the tool calls them evidence, not a proof.",
        r"If $|A| = 0$ or $|B| = 0$ then $|AB| = 0$. If both are non-singular then $AB$ and $BA$ are non-singular.",
        r"Order two: $|A + B| = |A| + |B| + (a_{11}b_{22} + b_{11}a_{22} - a_{12}b_{21} - b_{12}a_{21})$, so the two sides agree "
        r"exactly when the bracket is $0$. The tool never shows this identity as a rule to learn; it uses it only to explain a "
        r"selected pair.",
        r"Default pair: $AB = @@F4AB@@$ and $BA = @@F4BA@@$ with $|AB| = |BA| = 12$; $A + B = @@F4S@@$ with $|A + B| = "
        r"15$ while $|A| + |B| = 7$.",
        r"The sum is not fixed by $|A|$ and $|B|$. After the lock a second pair with $|A| = 4$ and $|B| = 3$ is shown, "
        r"$A = @@F4A@@$ and $B = \begin{bmatrix}3 & 0\\0 & 1\end{bmatrix}$, for which $|A + B| = 18$ and not $15$.",
        r"Plot: each logged pair gives a cobalt circle at $(|A| |B|, |AB|)$ and a magenta triangle at $(|A| + |B|, |A + B|)$.",
    ],
    visual_response=[
        (r"Presses Lock",
         r"Over 200 ms $AB$, $BA$ and $A + B$ appear with their determinants, the first log row fills and its two points drop "
         r"onto the plot. The student's prediction stays written beside each value."),
        (r"Edits an entry",
         r"$|A|$, $|B|$, $|AB|$, $|BA|$ and $|A + B|$ update at once; a hollow preview of both points moves on the plot until "
         r"the pair is logged."),
        (r"Logs a pair or adds ten",
         r"Rows and points appear over 200 ms. The count of product points on the line and of sum points on the line is "
         r"written beside the plot."),
        (r"Reaches a singular factor",
         r"The zero determinant is framed in amber (#B45309) with the label 'singular', and the product point sits at the "
         r"origin with that label."),
        (r"Picks a point or log row",
         r"The pair loads read-only, both of its points are ringed and joined to their row, and a thin dark slate drop shows "
         r"each point's distance from the line."),
        (r"Presses Test",
         r"The student's matrices, their products or sum and all determinants appear; each condition of the tier is marked by "
         r"a teal tick with its words, or by a magenta dashed frame beside the number that misses it."),
    ],
    feedback=[
        (r"Parameter change: edits an entry or the order",
         r"Immediate in Experiment: all five determinants and the preview points update."),
        (r"Prediction locked",
         r"The strip states both facts, never a verdict, for example 'You predicted $7$ for $|AB|$; this pair gives "
         r"$12$. $|A + B| = 15$.' The second pair with the same $|A|$ and $|B|$ and another $|A + B|$ is then set beside it."),
        (r"Correct move: a Test that meets its condition",
         r"One line of consolidation. Tier 1: 'Only $|B|$ mattered, not which $B$.' Tier 2: 'Two non-singular matrices can "
         r"have a singular sum.' Tier 3: 'The sum matched for this pair. Change one entry by $1$ and it breaks.'"),
        (r"Incorrect move: a Test that misses its condition",
         r"Delayed until Test. The actual determinants of the student's matrices are shown beside the required ones, for "
         r"example '$|AB| = 2 \times 3 = 6$; the target is $-10$.' The strip never says 'wrong'."),
        (r"Invalid build: an entry outside the range, or a forbidden choice in a tier",
         r"The cell reverts with its note, or the strip names the clause that rules the pair out, for example 'This "
         r"pair has $|A| + |B| = 0$, which this tier excludes.'"),
        (r"Relationship reached: ten different pairs logged",
         r"'All product points lie on the line.' followed by the live count of sum points on it."),
        (r"Pattern discovered: a sum point lands on the line",
         r"The strip asks once: 'This sum matched. Load the pair, change one entry and see whether it stays.'"),
        (r"Stuck: three failed Tests, or 45 s without a change in Explain",
         r"The three hint tiers are offered one at a time."),
        (r"Challenge completed: a tier passes at Test",
         r"An insight card gives the invariant and the number of Tests used: tier 1, 'The target for $|AB|$ fixes $|B|$ and "
         r"nothing else about $B$.'; tier 2, 'Two non-singular matrices can add to a singular one.'; tier 3, 'The sum rule "
         r"can be forced for a chosen pair; one changed entry undoes it.' It then offers the edge case 'log a pair with a "
         r"singular factor', then the sandbox."),
        (r"Timing",
         r"Immediate after the lock in Predict, in Experiment and in Observe. Delayed in Explain."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse, then a steady 2 px outline until the next action). Experiment and "
        r"Observe: the line of equality and the selected pair of points. Explain tier 1: the locked value of $|A|$. Tier 2: the "
        r"entry grids whose determinant the last Test showed as $0$, or both grids before any Test. Tier 3: the labels of "
        r"$|A + B|$ and $|A| + |B|$.",
        r"Tier 2, conceptual nudge (a question). Experiment and Observe: 'Which of the two kinds of point could you predict "
        r"without seeing the entries?' Explain tier 1: 'What must $|B|$ be, given $|A|$ and the target?' Tier 2: 'What could "
        r"two columns of $A + B$ look like so that the sum is singular, while neither matrix is?' Tier 3: 'Which products in "
        r"$|A + B|$ mix an entry of $A$ with an entry of $B$, and can they cancel?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Experiment and Observe: for the selected pair, $|A| |B|$ "
        r"is written out under $|AB|$ and the student does the same for the sum. Explain tier 1: '$|AB| = 2 |B|$' is written "
        r"and the student builds $B$. Tier 2: $A = @@T4M@@$ is entered and the first row of $B$ set to $-9$ and $0$; "
        r"the student "
        r"completes the second row within the clauses. Tier 3: the mixed part is written as $2b_{11} - 3b_{12} - b_{21} + "
        r"4b_{22}$ and the student makes it $0$ with $|B| \neq 0$.",
    ],
    flow="Predict -> Experiment -> Observe -> Explain",
    phases=[
        dict(name="Tab 1 Predict",
             purpose=r"Commit to a value for the product and a view on the sum before either is shown.",
             prompt="Predict both new determinants from 4 and 3, then lock.",
             controls=["Prediction panel", "Lock button"], feedback="immediate"),
        dict(name="Tab 2 Experiment",
             purpose=r"Build pairs by hand, including singular ones, and log them.",
             prompt="Build pairs, include singular ones, and log each pair.",
             controls=["Grid of A", "Grid of B", "Order switch", "Log pair button"], feedback="immediate"),
        dict(name="Tab 3 Observe",
             purpose=r"Sample many pairs and inspect the ones that look unusual.",
             prompt="Add random pairs, then tap any point that surprises you.",
             controls=["Order switch", "Add ten pairs button", "Plot point picker"], feedback="immediate"),
        dict(name="Tab 4 Explain",
             purpose=r"Construct pairs that use the product rule, break the sum rule and force it by design.",
             prompt="Choose a tier, build the matrices, then press Test.",
             controls=["Challenge selector", "Grid of A", "Grid of B", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"With $A = @@P@@$ locked, build a $2 \times 2$ matrix $B$ with $|AB| = -10$.",
         r"Accepted at Test exactly when $|AB| = -10$, that is $|B| = -5$, with all entries integers from $-9$ to $9$. Many "
         r"matrices qualify. Otherwise $|A| = 2$, the student's $|B|$ and their product are shown beside the target."),
        ("Boundary or misconception",
         r"With $a_{11} = 12$ locked, build non-singular $A$ and $B$ of order two with $|A| + |B| \neq 0$ and $|A + B| = 0$.",
         r"Accepted at Test exactly when $a_{11} = 12$, the other entries are integers from $-9$ to $9$, $|A| \neq 0$, "
         r"$|B| \neq 0$, $|A| + |B| \neq 0$ and $|A + B| = 0$. Each failed "
         r"clause is listed with the student's number."),
        ("Inverse or synthesis",
         r"With $A = @@R@@$ locked, build a non-singular $B$ for which $|A + B|$ happens to equal $|A| + |B|$.",
         r"Accepted at Test exactly when $|B| \neq 0$ and $|A + B| = 5 + |B|$, equivalently $2b_{11} - 3b_{12} - b_{21} + 4b_{22} = 0$. "
         r"After a pass the tool changes $b_{11}$ by $1$ (down if it is $9$) and shows that the two sides now differ."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the log. It shows the number of pairs tried, how many product points and "
        r"how many sum points lay on the line, the student's pair from the highest tier passed, and the sentences 'The "
        r"determinant of a product is the product of the determinants, for square matrices of the same order.' and 'There is "
        r"no such rule for a sum.' A note says that the log is evidence and that the chapter states the product result without "
        r"proof. Exit actions: Open sandbox (Experiment with the last pair its grids accept, otherwise "
        r"the default pair) and Next practice problem."),
    reset=(
        r"Undo (also Control+Z) reverses the last single step, that is one entry, order change, logged row, batch of ten or "
        r"Test, up to 30 steps; the locked prediction cannot be undone. Reset opens a menu of Reset View, Reset Phase and New "
        r"Case. Reset View restores the plot scale to fit the log. Reset Phase restores the default pair in Experiment, clears "
        r"random rows in Observe and restores the starting matrices of the tier in Explain; it is disabled in Predict after "
        r"the lock, and it never clears rows logged by hand or passed tiers. New Case moves to the next tier in Explain and is disabled elsewhere. Tiers marked done stay done until a "
        r"full reload."),
    constraints=[
        r"Colour tokens: $A$ cobalt #1D4ED8 (solid frame), $B$ teal #0F766E (dashed frame), product points cobalt circles, sum "
        r"points magenta #BE185D hollow triangles, singular values amber #B45309 with the word 'singular', the line of equality "
        r"dark slate #334155 dashed with its label, grid slate #94A3B8. Shape and label always accompany colour.",
        CONTRAST,
        GRAPH,
        r"The plot has a 1:1 aspect ratio with direct labels and no corner legend. All maths is KaTeX; grids, log and axis "
        r"numbers use tabular numerals.",
        r"At most 4 primary controls in any tab, at most 3 linked representations, canvas at least 65% of the viewport.",
        ACCESS,
        QUIET,
    ],
    minutes=10,
    also_used_on=[],
)


# =====================================================================================================================
# T05  Turn, slide and count solutions
# =====================================================================================================================
T05 = tool(
    tid="M12-CH04-T05",
    name="Turn, Slide and Count Solutions",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 4: Determinants",
    reference="sections 4.6 and 4.6.1, pages 93 to 95",
    concept=r"The number of common solutions of two linear equations in two unknowns as one coefficient and one constant "
            r"change: the determinant of the coefficients separates exactly one solution from the rest, and when it is $0$ "
            r"the constants separate none from infinitely many.",
    category="Cat. 4: Graph Exploration Tool",
    ui_pattern="UI 1: Graph Exploration Interface",
    objective=r"Infer from turning and sliding a line when a pair of linear equations has exactly one, no or infinitely many "
              r"solutions, and link each case to the determinant of the coefficients and to $(\operatorname{adj} A)B$.",
    experience=r"Changing the coefficient turns one line and changing the constant slides it, while the student records how "
               r"many points the two lines share. When the determinant graph then opens below, the only records without "
               r"exactly one common point sit where it crosses zero, and there the constant alone decides between two parallel "
               r"lines and one line drawn twice.",
    initial_screen=(
        r"Tab 1 (Observe) is open in light mode on a 1280 by 720 reference screen. A tab bar reads Observe, Manipulate, "
        r"Discover, Apply, with Undo and Reset at its right end. The left 68% holds two stacked panels. The upper panel is a "
        r"coordinate plane with $x$ from $-4$ to $10$ and $y$ from $-5$ to $7$ at a 1:1 aspect ratio, showing the fixed line "
        r"$x + 2y = 4$ solid cobalt, the movable line $3x + 2y = 10$ dashed magenta, and their common point labelled "
        r"$(3, \frac{1}{2})$. The lower panel is empty and reads 'opens in Discover'. The right rail (32%) shows the two "
        r"equations, the form $\begin{bmatrix}1 & 2\\3 & k\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix} = "
        r"\begin{bmatrix}4\\c\end{bmatrix}$ with $k = 2$ and $c = 10$, the coefficient slider and the constant slider. Under the "
        r"panels sit the one-line prompt and an empty one-line feedback strip, written 'the strip' below. No determinant is "
        r"shown. Tab 3 opens after one record of each of the three kinds in Manipulate; Tab 4 opens once the coefficient "
        r"slider has reached $k = 6$ in Tab 3."),
    objects=[
        ("Coefficient slider", "slider with a numeric box",
         r"$k$ from $-2$ to $12$, step $0.5$, default $2$; magnetic tick at $0$. After Discover opens, an amber tick marks the "
         r"critical value in Observe, Manipulate and Discover; no tick marks it in Apply. In tiers 1 and 3 it is "
         r"relabelled $p$, from $-9$ to $9$, step $1$, starting at $0$, with no critical "
         r"tick. A click-to-type box beside it shows the symbol and the live value and accepts integers, decimals such as "
         r"$0.5$ and fractions such as $\frac{11}{2}$ that lie on the step."),
        ("Constant slider", "slider with a numeric box",
         r"$c$ from $-6$ to $24$, step $0.5$, default $10$. In tiers 1 and 3 it is relabelled $q$, from $-12$ to $12$, "
         r"step $1$, "
         r"starting at $0$. A click-to-type box beside it shows the symbol and the live value and accepts integers, "
         r"decimals and fractions on the step. In Discover, once $k = 6$ and $c = 12$ have been visited together, an amber "
         r"tick marks $c = 12$; no tick is shown in Apply."),
        ("Count choice", "three-way segmented choice",
         r"'one common point', 'no common point' or 'the same line'. Nothing is selected after any slider move."),
        ("Record button", "outlined button",
         r"Enabled once a count is chosen. Stores $k$, $c$ and the count; at most $20$ records."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3. Tier 1 is selected on first opening. A completed tier shows the word done."),
        ("Test button", "solid primary button",
         r"Available only in Apply. Draws the system set on the sliders and checks the condition of the chosen tier."),
    ],
    representations=["coordinate plane with the fixed line and the movable line",
                     "equations in matrix form with the student's records",
                     "graph of the determinant against the coefficient, with $(\\operatorname{adj} A)B$ written beside it"],
    actions=[
        r"Drag the coefficient slider and the constant slider, or type values.",
        r"Choose how many points the lines share and press Record.",
        r"Open the determinant graph and move the sliders to each recorded setting.",
        r"Choose a challenge tier, set both sliders and press Test.",
    ],
    behaviour=[
        r"Both sliders snap to their steps. A typed value off the step or outside the range is rejected: the box returns to its "
        r"last value with an amber dashed frame and the allowed range written beside it.",
        r"Lines are clipped to the plane. When the common point lies outside the plane, an arrow on the edge points towards "
        r"it; in Observe and Discover it carries the exact coordinates, in Manipulate only after Record.",
        r"In Manipulate the common point is never marked before Record, so the student decides the count from the lines.",
        r"After a Record or a Test whose common point lies outside the plane, the window widens over 250 ms to hold it, still "
        r"at 1:1, and returns to the default window at the next slider move.",
        r"The table of records is read-only; tapping a row returns both sliders to that setting.",
        r"In Apply the plane shows the fixed line of the tier and the last tested movable line, and no new movable line, "
        r"until Test. The lower panel stays blank until Test; it then graphs the determinant of the tested system; "
        r"against $p$ from $-9$ to $9$ this is $3p + 6$ in tier 1 and $p + 6$ in tier 3.",
        r"Arithmetic is exact: coordinates are shown as integers or fractions, never as rounded decimals.",
        held("the Apply tab",
             r"While tier 2 is chosen and not passed, whenever the coefficient slider in Observe, Manipulate or Discover is at "
             r"$k = 6$, the movable line, the common point, gap or coincidence marks, $(\operatorname{adj} A)B$, the tick at "
             r"$c = 12$ and the count and mark shape of every record with $k = 6$ show a dash, and Record is disabled. Tiers "
             r"1 and 3 use other systems, which no free control can set."),
    ],
    rules=[
        r"$A = \begin{bmatrix}1 & 2\\3 & k\end{bmatrix}$, $B = \begin{bmatrix}4\\c\end{bmatrix}$ and $|A| = k - 6$.",
        r"If $k \neq 6$ there is exactly one solution, $x = \frac{4k - 2c}{k - 6}$ and $y = \frac{c - 12}{k - 6}$.",
        r"If $k = 6$ and $c = 12$ the second line is the first: every $(4 - 2t, t)$ is a solution. If $k = 6$ and $c \neq 12$ "
        r"the lines are parallel and distinct: no solution. No division by $k - 6$ is ever carried out.",
        r"$(\operatorname{adj} A)B = \begin{bmatrix}4k - 2c\\c - 12\end{bmatrix}$. At $k = 6$ it is $O$ exactly when $c = 12$. For "
        r"this pair that means one line twice; the tool states that in general $(\operatorname{adj} A)B = O$ at $|A| = 0$ does not "
        r"by itself guarantee a solution.",
        r"At $k = 0$ the second line is vertical, $x = \frac{c}{3}$; it is drawn as such and still meets the first line once.",
        r"Near $k = 6$ the common point can be far away and is still one point: for $k = 5.5$ and $c = 24$ it is $(52, -24)$.",
        r"Tier 1: $A = \begin{bmatrix}1 & -3\\p & 6\end{bmatrix}$, $B = \begin{bmatrix}-1\\q\end{bmatrix}$, $|A| = 3p "
        r"+ 6$ and $(\operatorname{adj} A)B = \begin{bmatrix}3q - 6\\p + q\end{bmatrix}$. Both lines pass through $(2, "
        r"1)$ exactly when $q = 2p + 6$, and they coincide exactly when $p = -2$ and $q = 2$. Tier 3: $A = "
        r"\begin{bmatrix}2 & -1\\p & 3\end{bmatrix}$, $B = \begin{bmatrix}3\\q\end{bmatrix}$, $|A| = p + 6$ and "
        r"$(\operatorname{adj} A)B = \begin{bmatrix}q + 9\\2q - 3p\end{bmatrix}$. The two lines coincide exactly when $p = -6$ and "
        r"$q = -9$, and are parallel and distinct exactly when $p = -6$ and $q \neq -9$.",
    ],
    visual_response=[
        (r"Moves the coefficient slider",
         r"The movable line turns about its point on the $x$ axis at 60 fps; a dashed dark slate ghost keeps its last released "
         r"position. The matrix form updates."),
        (r"Moves the constant slider",
         r"The movable line slides without turning, with the same ghost; only the right side of the matrix form changes."),
        (r"Presses Record",
         r"The record joins the table. The plane confirms the count with evidence: a ringed point with coordinates, or two "
         r"equal gap markers between parallel lines, or one line shown solid and dashed together."),
        (r"Opens Discover",
         r"Over 250 ms the lower panel draws $|A| = k - 6$ against $k$ from $-2$ to $12$ as a solid teal line; a dot and a "
         r"dashed vertical marker follow the coefficient slider; recorded settings appear as marks shaped by their count."),
        (r"Reaches $k = 6$ in Discover",
         r"The marker and the zero crossing turn amber (#B45309) with the label '$|A| = 0$', and $(\operatorname{adj} A)B$ beside "
         r"the graph is framed, reading '$= O$' or '$\neq O$'."),
        (r"Presses Test",
         r"The system on the sliders is drawn with its determinant, $(\operatorname{adj} A)B$ and the number of solutions; each "
         r"condition of the tier gets a teal tick with its words or a magenta dashed frame."),
    ],
    feedback=[
        (r"Parameter change: moves a slider",
         r"Immediate outside Apply: the line turns or slides and the equations follow."),
        (r"Correct move: a record whose count matches the lines",
         r"One line of evidence, for example 'Recorded: one common point, $(3, \frac{1}{2})$.'"),
        (r"Incorrect move: a record whose count does not match",
         r"The record is not stored and the evidence is shown instead: 'These lines are not equally steep: they meet at "
         r"$(52, -24)$, outside the view.' or 'The gap between the lines is the same at every $x$.' or 'Every point of one line "
         r"is on the other.' The student then chooses again."),
        (r"Invalid build: a value off the step or outside the range, or Record without a count",
         r"The box reverts with its range, or the button stays disabled and the strip says 'Choose a count first.'"),
        (r"Relationship reached: a parallel or coincident setting",
         r"A one-line callout without naming any determinant: 'Both lines now have the same steepness.' In Manipulate it "
         r"appears only after that setting has been recorded, and in Apply only at Test."),
        (r"Pattern discovered: one record of each kind",
         r"The strip asks: 'Look at the values of $k$ in your records. What do two of the three kinds share?'"),
        (r"Stuck: 60 s without a new kind of record in Manipulate, or three failed Tests in Apply",
         r"The three hint tiers are offered one at a time."),
        (r"Challenge completed: a tier passes at Test",
         r"An insight card gives the invariant and the number of Tests used: tier 1, 'Asking one point of both lines fixes "
         r"$q$ in terms of $p$, and $|A| \ne 0$ keeps that point alone.'; tier 2, 'With $|A| = 0$ the constant decides "
         r"between no solution and a whole line of them.'; tier 3, 'Coinciding lines need both controls; parting them needs "
         r"only the constant.' It then offers the edge case $k = 0$, a vertical second line, then the sandbox."),
        (r"Timing",
         r"Immediate in Observe, Manipulate and Discover. Delayed in Apply."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse, then a steady 2 px outline until the next action). Observe and "
        r"Manipulate: the movable line and a short direction mark on each line. Discover: the marks on the determinant graph. "
        r"Apply tier 1: the point $(2, 1)$ on the fixed line. Tier 2: the records of both special kinds. Tier 3: the fixed line "
        r"and its equation.",
        r"Tier 2, conceptual nudge (a question). Manipulate: 'Which control changes how steep the movable line is, and what "
        r"must its steepness be if the lines are never to cross?' Discover: 'Where is $|A|$ for the records with one common "
        r"point, and for the others?' Apply tier 1: 'What must the second equation say about the point $(2, 1)$?' Tier 2: 'With "
        r"$|A| = 0$, what is still free to change?' Tier 3: 'By what number must the first equation be multiplied to give a "
        r"second one with $3y$ in it?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Manipulate and Discover: for $k \neq 0$ the two slopes "
        r"are written, $-\frac{1}{2}$ and $-\frac{3}{k}$, and the student finds when they agree. Apply tier 1: $p(2) + "
        r"6(1) = q$ is written and the student picks values. Tier 2: $k$ is set to $6$ and the student chooses $c$ "
        r"twice. Tier 3: the "
        r"multiplier that turns $-y$ into $3y$ is written as $-3$, and the student applies it to the rest.",
    ],
    flow="Observe -> Manipulate -> Discover -> Apply",
    phases=[
        dict(name="Tab 1 Observe",
             purpose=r"Learn what each control does to the movable line and to the common point.",
             prompt="Turn and slide the second line; watch where the lines meet.",
             controls=["Coefficient slider", "Constant slider"], feedback="immediate"),
        dict(name="Tab 2 Manipulate",
             purpose=r"Find settings of all three kinds and commit to a count for each.",
             prompt="Find all three kinds of setting, choose each count, then record.",
             controls=["Coefficient slider", "Constant slider", "Count choice", "Record button"], feedback="immediate"),
        dict(name="Tab 3 Discover",
             purpose=r"Set the records beside the determinant and beside the product with the adjoint.",
             prompt="Return to each record and compare it with the determinant graph.",
             controls=["Coefficient slider", "Constant slider"], feedback="immediate"),
        dict(name="Tab 4 Apply",
             purpose=r"Design systems with a required solution behaviour and test them.",
             prompt="Choose a tier, set both controls, then press Test.",
             controls=["Challenge selector", "Coefficient slider", "Constant slider", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"The system is now $x - 3y = -1$ with $px + 6y = q$. Set $p$ and $q$ so that the lines meet only at the "
         r"point $(2, 1)$.",
         r"Accepted at Test exactly when $q = 2p + 6$ and $p \neq -2$. If $p = -2$ and $q = 2$ the strip reads 'The "
         r"point $(2, 1)$ "
         r"is shared, but it is not the only one.' Otherwise the common points actually produced are shown beside $(2, 1)$."),
        ("Boundary or misconception",
         r"Keep $|A| = 0$ and Test two settings: one with no solution and one with infinitely many.",
         r"Accepted when one tested setting has $k = 6$ with $c \neq 12$ and another has $k = 6$ with $c = 12$, in either order. "
         r"Each half is marked as it is met. A setting with $k \neq 6$ is drawn with its one common point and its value of $|A|$."),
        ("Inverse or synthesis",
         r"The system is now $2x - y = 3$ with $px + 3y = q$. First make every point of the first line a solution, then change "
         r"one control to leave no solution.",
         r"Step 1 is accepted at Test exactly when $p = -6$ and $q = -9$. Step 2 is accepted, after step 1, exactly when $p = -6$ "
         r"and $q \neq -9$. A miss is drawn with its determinant, its $(\operatorname{adj} A)B$ and its number of solutions."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the records and the last tested system. It tabulates $k$, $c$, $|A|$, "
        r"$(\operatorname{adj} A)B$ and the number of solutions, and states: 'For this pair, $|A| \neq 0$ gives exactly one "
        r"solution. When $|A| = 0$ and $(\operatorname{adj} A)B \neq O$ there is no solution. Here, when both vanish, the two "
        r"equations describe one line.' A last line warns that in general $(\operatorname{adj} A)B = O$ settles nothing by "
        r"itself. Exit actions: Open sandbox (Discover with free sliders) and Next practice problem."),
    reset=(
        r"Undo (also Control+Z) reverses the last single step, that is one released slider move, one record or one Test, up to "
        r"30 steps. Reset opens a menu of Reset View, Reset Phase and New Case. Reset View restores the default window of the "
        r"plane. Reset Phase restores $k = 2$ and $c = 10$ and clears the count choice, keeping all records; in Apply it "
        r"restores the starting sliders of the tier. New Case moves to the next tier in Apply and is disabled elsewhere. Opened tabs and "
        r"tiers marked done stay until a full reload."),
    constraints=[
        r"Colour tokens: the fixed line cobalt #1D4ED8 (solid, labelled with its equation); the movable line magenta #BE185D "
        r"(dashed, labelled); the determinant graph teal #0F766E; the zero of the determinant amber #B45309 with a label; grid "
        r"slate #94A3B8; ghosts dark slate #334155. Dash style and direct labels always accompany colour.",
        CONTRAST,
        GRAPH,
        r"The upper plane keeps a 1:1 aspect ratio at every size and has no corner legend. The lower panel graphs $|A|$ against "
        r"$k$ with its own labelled axes.",
        r"All maths is typeset with KaTeX and all live numbers use tabular numerals.",
        r"At most 4 primary controls in any tab, at most 3 linked representations, graph panels at least 65% of the viewport.",
        ACCESS,
        QUIET,
    ],
    minutes=10,
    also_used_on=[],
)


# =====================================================================================================================
# T06  Every entry scaled: which power of k
# =====================================================================================================================
T06 = tool(
    tid="M12-CH04-T06",
    name="Scale Every Entry: Which Power?",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 4: Determinants",
    reference="section 4.2.3, Remarks, p. 80",
    concept=r"The factor by which the determinant of a square matrix of order $n = 1, 2$ or $3$ changes when every entry "
            r"is multiplied by one number $k$: every product in the determinant takes one factor $k$ from each row.",
    category="Cat. 9: Pattern Exploration Tool",
    ui_pattern="UI 6: Experimentation Playground",
    objective=r"Infer from recorded cases how the factor from $|B|$ to $|kB|$ depends on $k$ and on the order, test "
              r"candidate rules against the cases, and construct a matrix that meets two conditions on $|kB|$ and $k|B|$.",
    experience=r"After committing to two values, the student multiplies matrices of three different orders by a chosen "
               r"number and records what happens to each determinant. One value of $k$ gives different factors at "
               r"different orders, and only a rule that changes with the order in the right way passes through every "
               r"record. Opening a single product of the determinant then shows where each factor $k$ comes from.",
    initial_screen=(
        r"Tab 1 (Predict) is open in light mode on a 1280 by 720 reference screen. A tab bar reads Predict, Experiment, "
        r"Observe, Explain, with Undo and Reset at its right end. The configurator band across the top shows "
        r"$B = @@F6B@@$ with $|B| = 6$ and $C = @@F6C@@$ with $|C| = 6$, and the line 'every entry is multiplied by $3$'. "
        r"Under it the canvas (70%) holds two empty prediction cells for $|3B|$ and $|3C|$ with a disabled Lock button, on "
        r"the left an empty case log with columns order, $k$, $|B|$, $|kB|$ and factor $|kB| \div |B|$, and on the right "
        r"an empty factor plot with $k$ from $-4$ to $4$ across and the factor from $-4$ to $16$ upward. No scaled matrix, "
        r"no determinant of a scaled matrix and no candidate rule is visible. Under the canvas sit the one-line prompt and "
        r"an empty one-line feedback strip, written 'the strip' below. Tabs 2 to 4 are locked."),
    objects=[
        ("Prediction panel", "two integer cells",
         r"One typed integer from $-999$ to $999$ for $|3B|$ and one for $|3C|$. Nothing is prefilled."),
        ("Lock button", "solid primary button",
         r"Enabled once both cells are filled. Commits the two values, reveals $3B$, $3C$ and their determinants and "
         r"unlocks Tabs 2 to 4."),
        ("Order chips", "three segmented chips",
         r"Orders $1$, $2$ and $3$. Each order keeps its own matrix, at first $[-4]$, $@@F6B@@$ and $@@F6C@@$. Order $2$ is "
         r"selected when Experiment is first opened."),
        ("Matrix grid", "editable matrix grid of the chosen order",
         r"Integers from $-5$ to $5$, step $1$. In challenge tiers 1 and 2 the matrices are locked; in tier 3 the grid has "
         r"order $2$ and starts as the zero matrix."),
        ("Scale slider", "slider with a click-to-type box",
         r"Symbol $k$ with its live value; $k$ from $-4$ to $4$ in Experiment and Observe and from $-9$ to $9$ in "
         r"Explain, step $0.5$, default $3$ in Experiment and $1$ at the start "
         r"of every challenge tier. The box accepts integers, decimals such as $0.5$ and fractions such as "
         r"$-\frac{3}{2}$ that are multiples of $0.5$. Labelled ticks at $-1$, $0$ and $1$."),
        ("Record button", "outlined button",
         r"Adds the case (order, $k$, $|B|$, $|kB|$, factor) to the log and a point to the plot. At most $60$ cases; a "
         r"repeated case adds nothing and highlights its row."),
        ("Candidate rule chips", "four segmented chips",
         r"Rules offered for the factor at order $n$: $k$, $nk$, $k^n$ and $k^{n^2}$. None is selected on opening. The "
         r"chosen rule is drawn on the plot as a dashed curve for the chosen order."),
        ("Product picker", "tap or keyboard focus on one product",
         r"Lists the products that make up the determinant of $kB$: one at order $1$, two at order $2$, six at order $3$. "
         r"The chosen product opens into its separate factors."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3. Tier 1 is selected on first opening. A completed tier shows the word done."),
        ("Test button", "solid primary button",
         r"Available only in Explain. Computes and shows the determinants for the committed matrix and $k$ and checks the "
         r"condition of the chosen tier."),
    ],
    representations=[r"the matrix beside its multiple $kB$ with their determinants",
                     "log of recorded cases with the factor",
                     "plot of the factor against $k$"],
    actions=[
        r"Type the two predicted values and press Lock.",
        r"Choose an order, edit the matrix, drag or type $k$ and press Record.",
        r"Choose a candidate rule, compare its curve with the recorded points and open one product.",
        r"Choose a challenge tier, set $k$ or build the matrix and press Test.",
    ],
    behaviour=[
        r"The slider snaps to multiples of $0.5$. A typed value off the step or outside the range of the tab is "
        r"rejected: the box returns to its last value with an amber dashed frame and a note giving the step and that range.",
        r"A matrix cell accepts integers from $-5$ to $5$; anything else returns the cell to its last value with the note "
        r"'Use an integer from $-5$ to $5$'.",
        r"In Experiment $kB$ and $|kB|$ follow every change at once. The factor is written and plotted only when the case is "
        r"recorded.",
        r"When $|B| = 0$ the case is logged with the word 'none' in the factor column and no point is plotted.",
        r"Observe opens after two records made by the student in Experiment, at least one of them with a negative $k$.",
        r"The vertical range of the plot rescales over 200 ms to hold every recorded point; a candidate curve that leaves "
        r"the range is clipped with an arrow on the edge.",
        r"In Explain no determinant of a multiple, no factor and no plot point appears before Test. The determinant of a "
        r"locked matrix is shown; that of a matrix the student builds is not. Test has no attempt limit and the number of "
        r"Tests is counted for each tier.",
        r"All values are exact integers or fractions; nothing is rounded.",
        held("the Explain tab",
             r"While tier 1 or tier 2 is chosen and not passed, whenever Experiment or Observe holds that tier's "
             r"matrix (tier 1, "
             r"any matrix of order $3$ with $|B| = 5$; tier 2, $@@S6B@@$ at order $2$ or $@@S6C@@$ at order $3$), the entries "
             r"of $kB$, $|kB|$, the factor, the plotted point, the values in an opened product and those columns of matching "
             r"log rows show a dash. Tier 3 needs a multiplier beyond the reach of the free slider."),
    ],
    rules=[
        r"Order one: $|[a]| = a$. Order two: $a_{11}a_{22} - a_{21}a_{12}$. Order three: expansion along the first row.",
        r"For $n = 1, 2, 3$ the determinant of $kB$ is $k^n |B|$. Each of the products in the determinant (one, two or six "
        r"of them) takes exactly one entry from each row, and in $kB$ each of those $n$ entries carries one factor $k$.",
        r"The factor $|kB| \div |B|$ is defined only when $|B| \neq 0$. When $|B| = 0$ then $|kB| = 0$ for every $k$.",
        r"$k = 0$ gives the zero matrix and factor $0$ at every order; $k = 1$ gives factor $1$; $k = -1$ gives factor $-1$ "
        r"at orders $1$ and $3$ and $1$ at order $2$.",
        r"Candidates that coincide: at order $1$ all four rules give $k$; at $k = 0$ all four give $0$; at $k = 2$ and "
        r"order $2$ both $nk$ and $k^n$ give $4$; at $k = 1$ the rules $k$, $k^n$ and $k^{n^2}$ give $1$; at $k = -1$ the "
        r"rules $k^n$ and $k^{n^2}$ agree at every order, and at orders $1$ and $3$ the rule $k$ agrees with them. The "
        r"strip names such a tie when the only recorded points of an order cannot "
        r"separate the chosen rule from another.",
        r"Default pair: $|3B| = 54$ and $|3C| = 162$, although $|B| = |C| = 6$.",
        r"Bounds for entries from $-5$ to $5$: $|B|$ has absolute value at most $50$ at order $2$ and $500$ at order $3$, so "
        r"$|kB|$ is at most $800$ and $32000$ in absolute value in the free tabs, and $4050$ and $364500$ in Explain.",
    ],
    visual_response=[
        (r"Presses Lock",
         r"Over 200 ms $3B$ and $3C$ appear with their determinants, each predicted value stays beside the true one, and "
         r"the two cases become the first rows of the log and the first points of the plot."),
        (r"Moves the scale slider or edits an entry",
         r"Every entry of $kB$ and the value $|kB|$ change at once; the previous value of $|kB|$ stays above it as a faint "
         r"dark slate ghost."),
        (r"Presses Record",
         r"The row joins the log and a point drops onto the plot: a circle for order $1$, a square for order $2$, a "
         r"triangle for order $3$, each labelled with its order."),
        (r"Chooses a candidate rule",
         r"Its dashed teal (#0F766E) curve is drawn for the chosen order. Recorded points of that order on the curve get a "
         r"tick; points off it are ringed in magenta (#BE185D) with the rule's value written beside the recorded one."),
        (r"Opens a product",
         r"The product of $kB$ spreads into its factors; over 200 ms each $k$ slides to the front, tagged with the row it "
         r"came from, and the count of them is written as the exponent in amber (#B45309)."),
        (r"Presses Test",
         r"The committed matrix and $k$ are shown with $kB$ and the determinants the tier compares. A condition met gets a "
         r"teal tick with its words; one missed is written beside the target with the student's own number."),
    ],
    feedback=[
        (r"Parameter change: changes the order, an entry or $k$",
         r"Immediate in Experiment and Observe: the matrix, its multiple and the two determinants follow."),
        (r"Prediction locked",
         r"The strip sets the two facts beside the two predictions, never a verdict: 'Both started at $6$. Here $|3B| "
         r"= 54$ and $|3C| = 162$.'"),
        (r"Correct move: a candidate rule that passes every recorded point of the chosen order",
         r"The curve locks onto the points with one line, for example 'Every record of order $3$ lies on this curve. Does "
         r"the same rule serve the other orders?'"),
        (r"Incorrect move: a candidate rule that misses a recorded point",
         r"The student's rule stays drawn and its value stands beside the record, for example 'At order $3$ and $k = 2$ the "
         r"recorded factor is $8$; this rule gives $6$.'"),
        (r"Invalid build: an entry or a value of $k$ outside its range, or a case with $|B| = 0$",
         r"The cell or box reverts with its note. A case with $|B| = 0$ is logged with the line 'This determinant is $0$, so "
         r"no factor can be read from it.'"),
        (r"Relationship reached: the rule $k^n$ chosen with matching records at all three orders",
         r"The three families of points are joined to their curves and labelled 'one rule, three orders'."),
        (r"Pattern discovered: the student records one $k$, other than $0$, $1$ and $3$, at both order $2$ and order $3$",
         r"The strip asks once: 'The same $k$ gave different factors. How many times can $k$ enter one product at each "
         r"order?'"),
        (r"Challenge completed: a tier passes at Test",
         r"An insight card gives the invariant and the number of Tests used: tier 1, 'At order three one factor $k$ comes "
         r"from each of three rows.'; tier 2, 'The claim $|kB| = k|B|$ can hold at a special $k$ without being a rule.'; "
         r"tier 3, 'Comparing $|kB|$ with $k|B|$ leaves $k^{n-1}$, which fixes $k$ here.' It then offers the edge case 'record "
         r"a matrix whose determinant is $0$', then the sandbox."),
        (r"Stuck: three failed Tests, or 45 s without a change in Explain",
         r"The three hint tiers are offered one at a time. In Experiment and Observe the ladder opens only on request."),
        (r"Timing",
         r"Immediate after the lock in Predict, in Experiment and in Observe. Delayed in Explain."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse, then a steady 2 px outline until the next action). Experiment and "
        r"Observe: the recorded points of the chosen order and the rows of its matrix. Explain tier 1: the three rows of "
        r"the locked matrix. Tier 2: the order labels of the two locked matrices. Tier 3: the two target values.",
        r"Tier 2, conceptual nudge (a question). Experiment and Observe: 'How many entries of one product of $|kB|$ were "
        r"multiplied by $k$?' Explain tier 1: 'What number must $5$ be multiplied by, and how is it made from $k$?' Tier 2: "
        r"'Which numbers satisfy $k^3 = k$, and which of them also satisfy $k^2 = k$?' Tier 3: 'What is left if $|kB|$ is "
        r"divided by $k|B|$ at order two?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Experiment and Observe: for one product of the chosen "
        r"order the first factor $k$ is drawn to the front and the student draws out the rest. Explain tier 1: "
        r"'$k^3 \times 5 = -135$' is written and the student finds $k$. Tier 2: $k^3 = k$ is rewritten as "
        r"$k(k^2 - 1) = 0$; the student solves it and compares with order two. Tier 3: '$k^2|B| = 108$ and $k|B| = "
        r"18$' are written; the student combines them and then builds $B$.",
    ],
    flow="Predict -> Experiment -> Observe -> Explain",
    phases=[
        dict(name="Tab 1 Predict",
             purpose=r"Commit to the determinant of three times a matrix at two different orders.",
             prompt="Predict both determinants after every entry is tripled, then lock.",
             controls=["Prediction panel", "Lock button"], feedback="immediate"),
        dict(name="Tab 2 Experiment",
             purpose=r"Collect cases at all three orders, including negative and fractional multipliers.",
             prompt="Change the order and k, and record several factors.",
             controls=["Order chips", "Matrix grid", "Scale slider", "Record button"], feedback="immediate"),
        dict(name="Tab 3 Observe",
             purpose=r"Test candidate rules against the records and open one product to explain the survivor.",
             prompt="Try each rule against your records, then open one product.",
             controls=["Order chips", "Candidate rule chips", "Product picker"], feedback="immediate"),
        dict(name="Tab 4 Explain",
             purpose=r"Use the pattern backwards, find where a false rule holds by chance and build to two targets.",
             prompt="Choose a tier, set your answer, then press Test.",
             controls=["Challenge selector", "Matrix grid", "Scale slider", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"The matrix $@@S6D@@$ is locked and its determinant is $5$. Set $k$ so that the determinant of $k$ times this "
         r"matrix is $-135$.",
         r"Accepted at Test exactly when $k = -3$. Otherwise the multiple actually built and its determinant are shown beside "
         r"the target $-135$."),
        ("Boundary or misconception",
         r"For the locked pair $B = @@S6B@@$ and $C = @@S6C@@$, set a $k$ other than $0$ and $1$ for which $|kC| = k|C|$ "
         r"holds but $|kB| = k|B|$ fails.",
         r"Accepted at Test exactly when $k = -1$. For any other $k$ Test shows $|kB|$, $k|B|$, $|kC|$ and $k|C|$ for the "
         r"student's value, with a tick on each pair that agrees."),
        ("Inverse or synthesis",
         r"Build a matrix $B$ of order two and set $k$ so that $|kB| = 108$ and $k|B| = 18$.",
         r"Accepted at Test exactly when $k = 6$ and $|B| = 3$, with all entries integers from $-5$ to $5$; many matrices "
         r"qualify. Otherwise the student's $|B|$, $|kB|$ and $k|B|$ are shown beside the two targets."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the log and the last opened product. It shows the recorded cases, the "
        r"student's chosen rule and the sentence 'Multiplying every entry of a square matrix of order $n = 1, 2$ or $3$ by "
        r"$k$ multiplies its determinant by $k^n$.' If tier 2 was passed it adds 'An equality that holds for a special "
        r"$k$ is not a rule.' Exit actions: Open sandbox (Experiment with the last matrix) and Next practice problem."),
    reset=(
        r"Undo (also Control+Z) reverses the last single step, that is one entry, one released slider move, one order "
        r"change, one record or one Test, up to 30 steps; the locked prediction is not undone. Reset opens a menu of Reset "
        r"View, Reset Phase and New Case. Reset View restores the plot range. Reset Phase restores the default matrix of the "
        r"chosen order and $k = 3$ in Experiment, clears the chosen rule in Observe and restores the start of the tier in "
        r"Explain; recorded cases and passed tiers are kept. New Case moves to the next tier in Explain and is disabled "
        r"elsewhere."),
    constraints=[
        r"Colour tokens: the matrix $B$ cobalt #1D4ED8 (solid frame); its multiple $kB$ magenta #BE185D (dashed frame); the "
        r"candidate rule teal #0F766E (dashed curve with its formula); the exponent amber #B45309; grid slate #94A3B8. Each "
        r"order also has its own point shape and written label.",
        CONTRAST,
        GRAPH,
        r"All maths is typeset with KaTeX; matrices, log and axis numbers use tabular numerals.",
        r"At most 4 primary controls in any tab, at most 3 linked representations, canvas at least 65% of the viewport.",
        ACCESS,
        QUIET,
    ],
    minutes=9,
    also_used_on=[],
)


# =====================================================================================================================
# T07  Survey a plot by triangles
# =====================================================================================================================
T07 = tool(
    tid="M12-CH04-T07",
    name="Survey a Plot by Triangles",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 4: Determinants",
    reference="section 4.3, p. 82 (the triangle formula, applied to plots with more corners)",
    concept=r"The area of a plot with four or five straight sides, found from the coordinates of its corner posts by "
            r"combining triangles, each measured as half the absolute value of its determinant and then added or taken "
            r"away according to the ground it covers.",
    category="Cat. 14: Application-Based Problem Environment",
    ui_pattern="UI 7: Challenge-Based Problem-Solving Interface",
    objective=r"Construct a combination of triangles that covers a plot exactly once, determine its area from the "
              r"determinants, and justify when a triangle has to be taken away.",
    experience=r"The student cuts a plot into triangles through its corner posts, decides whether each one is added or "
               r"taken away, and tests which ground the combination really covers. With every post bulging outwards either "
               r"cut gives the same total, but when one post points inwards a cut can leave the plot, and adding both pieces "
               r"then counts land that is not there. Each determinant measures one triangle only, so the way the triangles "
               r"are combined has to follow the ground.",
    initial_screen=(
        r"Tab 1 (Problem) is open in light mode on a 1280 by 720 reference screen. A tab bar reads Problem, Interaction, "
        r"Insight, with Undo and Reset at its right end. The canvas (66%) is a coordinate plane with $x$ and $y$ from $0$ to "
        r"$10$ at a 1:1 aspect ratio, a one-unit grid and labelled axes. It shows a plot with corner posts $P_1(1, 2)$, "
        r"$P_2(8, 1)$, $P_3(9, 6)$ and $P_4(3, 8)$ as cobalt dots joined by cobalt sides, with a faint tint inside. No cut "
        r"is drawn. The input dock on the right (34%) holds room for three triangle cards, all empty, an empty area box, a "
        r"Test button (disabled) and a Test counter at $0$. Under the canvas sit the prompt, the line 'Report the area of "
        r"this plot for the land register' and an empty one-line feedback strip, written 'the strip' below."),
    objects=[
        ("Triangle builder", "tap three posts to make a determinant card",
         r"Tapping three different posts in turn makes a card whose determinant has those posts as rows, in the order "
         r"tapped, each followed by $1$. At most three cards. Every card has a switch that cycles blank, 'add' and 'take "
         r"away', and a delete button."),
        ("Movable post", "draggable point with coordinate boxes",
         r"Interaction only: post $K_3$ of the second plot moves on the integer lattice, $x$ and $y$ from $0$ to $10$, "
         r"default $(4, 4)$. Dragged, moved with the arrow keys or typed. An 11 px core with a soft halo, grab cursor and "
         r"live coordinates."),
        ("Area box", "numeric entry with a maths keypad",
         r"The reported area in square units: an integer, a decimal or a fraction such as $\frac{25}{4}$, from $0$ to "
         r"$100$."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3. Tier 1 is selected when Insight is first opened. A completed tier shows the word done."),
        ("Test button", "solid primary button",
         r"Available in Problem and Insight. Enabled when at least one card exists, every card is set to add or take away "
         r"and the area box is filled."),
    ],
    representations=["plot plan with posts, triangles and the ground they cover",
                     "triangle cards, each a determinant with its three rows",
                     "combined total beside the reported area"],
    actions=[
        r"Tap three posts to build a triangle card, and set it to add or take away.",
        r"Type the area of the plot and press Test.",
        r"Drag post $K_3$ and watch which cut leaves the plot.",
        r"Choose a challenge tier, build the cards, report the area and press Test.",
    ],
    behaviour=[
        r"A card needs three different posts; tapping a post of an unfinished card again removes it from the card. Posts "
        r"have touch targets of at least 44 by 44 px.",
        r"In Problem and Insight nothing is painted, valued or totalled before Test: each card shows its three rows with a "
        r"blank value.",
        r"At Test the plane is painted by how often each part is covered. If the cover is exact, each card also shows its "
        r"determinant $D$, so it can be compared with the reported area; the combined total is shown only after a pass.",
        r"In Interaction the painting, the values of $D$ and the combined total are live and there is no Test.",
        r"A move of $K_3$ that would make two sides cross, or put a post on a side that does not end there, is refused: the "
        r"post stays, the sides in conflict get an amber dashed outline and the strip says 'These sides would cross, so "
        r"this is not a plot.'",
        r"Three posts on one line make a flat card with $D = 0$; it is allowed, labelled 'flat', and covers no ground.",
        r"In Insight tier 3 the card stands for the change: if its three posts are one post and its two neighbours, "
        r"that middle "
        r"post is the one removed, the ground to be covered is the plot after the removal, and the present plot counts once "
        r"before the card is added to it or taken from it. At Test a card on any other three posts is painted on the present "
        r"plot and the strip says 'These are not one post and its two neighbours, so no single post is removed.'",
        r"Test has no attempt limit; the number of Tests is counted for each task. All areas are exact multiples of $0.5$.",
    ],
    rules=[
        r"A card with rows $(x_i, y_i, 1)$ has determinant $D$ and area $\frac{1}{2}|D|$. The order of tapping can change "
        r"only the sign of $D$.",
        r"Cover rule: a part of the plane counts the number of 'add' cards that contain it minus the number of 'take away' "
        r"cards that contain it. The combination is exact when the count is $1$ everywhere inside the plot and $0$ "
        r"everywhere outside (sides and cuts ignored). Then the area of the plot is the sum of the added areas minus the "
        r"sum of the areas taken away. Acceptance uses the cover, never the total alone.",
        r"First plot: area $38$. The cut $P_1P_3$ gives $18 + 20$ and the cut $P_2P_4$ gives $22 + 16$.",
        r"Second plot (Interaction): $K_1(1, 1)$, $K_2(9, 2)$, $K_3(4, 4)$, $K_4(3, 9)$, with $K_3$ pointing inwards and "
        r"area $\frac{39}{2}$. The cut $K_1K_3$ gives $\frac{21}{2} + 9$. The cut $K_2K_4$ leaves the plot: "
        r"$31 - \frac{23}{2} = \frac{39}{2}$, while adding the two gives $\frac{85}{2}$.",
        r"For every allowed position of $K_3$ at most one post points inwards. The cut through that post stays inside the "
        r"plot and the other cut leaves it; when no post points inwards both cuts stay inside and both sums equal the area.",
        r"Insight tier 3: the five cornered plot has area $45$. Removing one post and joining its neighbours changes the "
        r"area by the triangle formed by the post and its two neighbours: it falls when the post bulges outwards and rises "
        r"when it points inwards. For the posts in the order listed the new areas are $13$, $17$, $\frac{67}{2}$, "
        r"$\frac{105}{2}$ and $\frac{63}{2}$.",
        r"The formula used is the triangle formula only; splitting a plot is an application of it.",
    ],
    visual_response=[
        (r"Completes a card",
         r"The triangle is outlined on the plan over 150 ms and its three rows fill the card in the order tapped."),
        (r"Sets a card to add or take away",
         r"The card shows a plus or a minus glyph. On the plan an added triangle carries horizontal teal (#0F766E) hatching "
         r"and one taken away carries a magenta (#BE185D) dashed outline with diagonal hatching."),
        (r"Presses Test",
         r"Ground covered once inside the plot turns solid pale teal; ground counted twice, counted outside the plot or "
         r"left uncovered gets an amber (#B45309) cross hatch with a label saying which. The reported area stands beside "
         r"the cards."),
        (r"Drags $K_3$",
         r"The plot, both possible cuts and the card values follow; a dark slate dashed ghost keeps the plot before the "
         r"drag, and a cut that leaves the plot is labelled 'outside' along its length."),
        (r"Passes a task",
         r"The pieces close up into the outline of the plot and the line of the total, with its added and subtracted "
         r"areas, locks beneath."),
    ],
    feedback=[
        (r"Parameter change: adds or deletes a card, flips its switch or moves $K_3$",
         r"Immediate on the cards in every tab; the painting and totals are live only in Interaction."),
        (r"Correct move: an exact cover with the matching area",
         r"One line, for example 'Every part of the plot is counted once and nothing outside it, and your area matches.'"),
        (r"Incorrect move: a cover that is not exact, or an area that differs",
         r"The student's own triangles stay painted and measured: 'The cross hatched part is counted but lies outside the "
         r"plot' or 'This part of the plot is not covered yet.' With an exact cover and another area: 'The ground is right. "
         r"Compare each card's $D$ with the number you reported.' If that number is the combined total with the halves left "
         r"out: 'Each triangle is half of $|D|$, not $|D|$.' If it comes from using the signs of $D$ as they stand: 'The "
         r"order of tapping can make $D$ negative; the ground a card covers is never negative.' The strip never says "
         r"'wrong'."),
        (r"Invalid build: the same post twice, sides that cross, or an unreadable area",
         r"The post is not accepted, the move is refused with the sides outlined, or the box returns to its last value with "
         r"the note 'Enter a number from $0$ to $100$'."),
        (r"Relationship reached: two different exact covers of the same plot",
         r"The two totals are set side by side and joined with the label 'different cuts, one area'."),
        (r"Pattern discovered: $K_3$ has been released both where the two cuts stay inside and where one leaves the plot",
         r"The strip asks once: 'When a cut leaves the plot, which post does the other cut pass through, and will that "
         r"always be so?'"),
        (r"Challenge completed: a task passes at Test",
         r"An insight card gives the invariant and the number of Tests used: tier 1, 'Triangles that cover the plot once "
         r"add to its area.'; tier 2, 'A cut that leaves the plot still works if the extra triangle is taken away.'; tier 3, "
         r"'Dropping a post changes the area by one triangle, and an inward post makes the plot larger.' It then offers the "
         r"edge case 'build a card on three posts in a line', where the plot allows it, or the sandbox."),
        (r"Stuck: three failed Tests, or 60 s without a new card",
         r"The three hint tiers are offered one at a time."),
        (r"Timing",
         r"Delayed in Problem and Insight: nothing is measured before Test. Immediate in Interaction."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse, then a steady 2 px outline until the next action). Problem: the posts "
        r"$P_1$ and $P_3$ and the sides that meet them. Interaction: any ground counted wrongly. Insight tier 1: two posts "
        r"that are not joined by a side. Tier 2: the two named posts of the cut. Tier 3: all five posts with their sides.",
        r"Tier 2, conceptual nudge (a question). Problem: 'Into how many triangles does one cut between opposite posts "
        r"divide the plot?' Interaction: 'Which parts of the plan does each of your two triangles contain?' Insight tier 1: "
        r"'Which cut keeps both triangles inside the plot?' Tier 2: 'Which triangle on this cut contains ground that is not "
        r"in the plot?' Tier 3: 'Which triangle appears or disappears when two neighbours of a post are joined?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Problem: the card on $P_1$, $P_2$, $P_3$ is built; "
        r"the student builds the other and reports the area. Interaction: one card on the outside cut is set to add; the "
        r"student chooses the switch of the other. Insight tier 1: one triangle on an inside cut is built with its rows; the "
        r"student finishes. Tier 2: the card on $(1, 2)$, $(9, 1)$, $(6, 9)$ is built; the student builds the second and "
        r"sets both switches. Tier 3: for the post $(9, 1)$ the triangle with its two neighbours is shown with area $28$, "
        r"taken away; the student does the same for the other posts.",
    ],
    flow="Problem -> Interaction -> Mathematical Insight",
    phases=[
        dict(name="Tab 1 Problem",
             purpose=r"Report the area of a four cornered plot before any method for it has been given.",
             prompt="Cut the plot into triangles, report its area, then Test.",
             controls=["Triangle builder", "Area box", "Test button"], feedback="delayed"),
        dict(name="Tab 2 Interaction",
             purpose=r"Move one post inwards and outwards and compare what the two cuts cover.",
             prompt="Move post K3, try both cuts and watch the painted ground.",
             controls=["Triangle builder", "Movable post"], feedback="immediate"),
        dict(name="Tab 3 Insight",
             purpose=r"Use the insight on new plots, including a forced outside cut and a post to be removed.",
             prompt="Choose a tier, build triangles, report the area and Test.",
             controls=["Challenge selector", "Triangle builder", "Area box", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"A plot has posts $(2, 1)$, $(9, 3)$, $(7, 9)$ and $(1, 6)$ in order. Build triangles that cover it and report "
         r"its area.",
         r"Accepted at Test exactly when the cover is exact and the area box equals $\frac{79}{2}$. Either cut qualifies."),
        ("Boundary or misconception",
         r"A plot has posts $(1, 2)$, $(5, 4)$, $(9, 1)$ and $(6, 9)$ in order. Find its area using only the cut from "
         r"$(1, 2)$ to $(9, 1)$.",
         r"Accepted at Test exactly when the two cards are $(1, 2)$, $(9, 1)$, $(6, 9)$ set to add and $(1, 2)$, $(9, 1)$, "
         r"$(5, 4)$ set to take away, with posts tapped in any order, and the area box equals $\frac{41}{2}$."),
        ("Inverse or synthesis",
         r"The plot $(1, 1)$, $(9, 1)$, $(8, 8)$, $(5, 6)$, $(2, 9)$ has area $45$. Remove the one post that changes the "
         r"area least, and report the new area.",
         r"Accepted at Test exactly when the only card is $(8, 8)$, $(5, 6)$, $(2, 9)$, set to add, and the area box equals "
         r"$\frac{105}{2}$. Otherwise the student's card is applied and painted: another post shows its own change with the "
         r"words 'compare it with the other posts', and a wrong switch shows the ground then counted wrongly."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is drawn from the student's last plot. It shows the plan with its cuts, each card "
        r"with $D$ and $\frac{1}{2}|D|$, the combined total and the sentences 'Each triangle is half the absolute value of "
        r"its own determinant.' and 'Add a triangle that fills ground of the plot; take away one that covers ground "
        r"outside it.' If both cuts of a plot were completed it adds 'Exact covers by different cuts give one area.' Exit "
        r"actions: Open sandbox (Interaction with the last position of $K_3$) and Next practice problem."),
    reset=(
        r"Undo (also Control+Z) reverses the last single step, that is one card, one switch, one move of $K_3$ ending in a "
        r"release or one Test, up to 30 steps. Reset opens a menu of Reset View, Reset Phase and New Case. Reset View hides "
        r"the painting. Reset Phase clears the unsubmitted cards and the area box of the present task and returns $K_3$ to "
        r"$(4, 4)$; passed tasks and their cards are kept. New Case moves to the next tier in Insight and is disabled "
        r"elsewhere."),
    constraints=[
        r"Colour tokens: posts and sides cobalt #1D4ED8 (solid); added triangles teal #0F766E (horizontal hatching and a "
        r"plus glyph); triangles taken away magenta #BE185D (diagonal hatching and a minus glyph); ground counted wrongly "
        r"amber #B45309 (cross hatching and a label); grid slate #94A3B8. A clean technical plan, with no photograph.",
        CONTRAST,
        GRAPH,
        r"The plane keeps a 1:1 aspect ratio at every size. All maths is KaTeX; coordinates and areas use tabular numerals.",
        r"At most 4 primary controls in any tab, at most 3 linked representations, canvas at least 65% of the viewport.",
        ACCESS,
        QUIET,
    ],
    minutes=10,
    also_used_on=[],
)


# =====================================================================================================================
# T08  What a cofactor measures
# =====================================================================================================================
T08 = tool(
    tid="M12-CH04-T08",
    name="What a Cofactor Measures",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 4: Determinants",
    reference="section 4.4, pages 84 to 85",
    concept=r"The cofactor $A_{pq}$ in a determinant of order three as the change in the determinant when the entry "
            r"$a_{pq}$ alone goes up by $1$: it is built without that entry and carries the sign of the position.",
    category="Cat. 3: Parameter Manipulation Tool",
    ui_pattern="UI 1: Graph Exploration Interface",
    objective=r"Infer from the graph of a determinant against one of its entries what the change per step equals, compare "
              r"it with the minor at positions of both signs, and use cofactors to predict, raise and cancel a determinant.",
    experience=r"Moving one entry of a determinant of order three slides a point along a straight line, so equal steps in "
               r"the entry always change the value by the same amount. That amount stays fixed while the entry moves but "
               r"changes with some of the other entries, and at some positions it is the minor while at others it is the "
               r"minor with its sign reversed. Where it is zero the line is flat and no value of the entry can move the "
               r"determinant.",
    initial_screen=(
        r"Tab 1 (Observe) is open in light mode on a 1280 by 720 reference screen. A tab bar reads Observe, Manipulate, "
        r"Discover, Apply, with Undo and Reset at its right end. The left 68% holds two stacked panels that share a "
        r"horizontal axis $t$ from $-9$ to $9$: above, a plane for $\Delta$ against $t$, vertical range $-160$ to $120$; "
        r"below, a step strip for the change in $\Delta$ from one whole value of $t$ to the next, empty. The right rail "
        r"(32%) shows $\Delta = @@N8E@@ = -7$ with the entry $a_{12} = 1$ ringed in magenta as the variable $t$, its row and "
        r"column struck through faintly, the four surviving entries outlined, and the entry slider. One point is plotted at "
        r"$(1, -7)$; no line is drawn and no value of a minor or cofactor is written. Under the panels sit the one-line "
        r"prompt and an empty one-line feedback strip, written 'the strip' below."),
    objects=[
        ("Entry picker", "tap a cell of the grid",
         r"Chooses one of the nine entries as the variable $t$; $a_{12}$ is chosen on load. In Apply tier 2 a tap instead "
         r"marks or unmarks a position."),
        ("Entry slider", "slider with a click-to-type box",
         r"Symbol $a_{pq}$ with its live value; integers from $-9$ to $9$, step $1$, default the present value of the "
         r"entry. The box accepts an integer in the same range. A tick marks the starting value; in Discover an amber tick "
         r"marks where the line crosses $\Delta = 0$ when that lies in range. No tick appears in Apply."),
        ("Neighbour stepper", "plus and minus buttons on a second entry",
         r"In Manipulate, a long press or the key N picks a second entry, which the buttons raise or lower by $1$ within "
         r"$-9$ to $9$."),
        ("Relation chips", "two-way choice for the chosen position",
         r"In Discover: 'change per step $= M_{pq}$' or 'change per step $= -M_{pq}$'. Nothing is preselected. When the "
         r"minor is $0$ either choice is accepted."),
        ("Answer box", "numeric entry with a maths keypad",
         r"Apply: in tier 1 an integer from $-5000$ to $5000$; in tier 3 the new value of the chosen entry, an integer from "
         r"$-9$ to $9$."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3. Tier 1 is selected on first opening. A completed tier shows the word done."),
        ("Test button", "solid primary button",
         r"Available only in Apply. Computes the effect of the committed answer and checks the condition of the tier."),
    ],
    representations=["determinant grid with the chosen entry and the entries of its minor",
                     r"graph of $\Delta$ against the chosen entry",
                     "step strip of changes in the value"],
    actions=[
        r"Tap an entry, drag it through several values and watch the point and the step strip.",
        r"Raise or lower a second entry and see whether the line moves, tilts or stays.",
        r"Reveal the minor and choose how the change per step is related to it.",
        r"Choose a challenge tier, mark or type an answer and press Test.",
    ],
    behaviour=[
        r"The slider snaps to integers. A typed value that is not an integer from $-9$ to $9$ is rejected: the box returns "
        r"to its last value with an amber dashed frame and the note 'Use an integer from $-9$ to $9$'.",
        r"Visited points stay on the plane. The line through them is drawn after three different values of the chosen entry.",
        r"Choosing another entry keeps all present values of the determinant and starts a new set of points.",
        r"The vertical range rescales over 200 ms to the next of $1$, $2$ or $5$ times a power of ten that holds every point.",
        r"In Discover the minor of the chosen position is written with its two cross products; the cofactor $A_{pq}$ is "
        r"written only after a relation chip is chosen.",
        r"In Apply the determinant of the tier is locked, and the graph, the step strip, all minors and all cofactors stay "
        r"blank until Test. Test has no attempt limit and the number of Tests is counted for each tier.",
        r"All values are exact integers.",
        held("the Apply tab",
             r"While a chosen tier is not passed, whenever at least eight of the nine entries of the determinant in Observe, "
             r"Manipulate or Discover agree with that tier's determinant, the value $\Delta$, its points, line and step bars, "
             r"the words 'moved', 'tilted' and 'flat', the minor, the cofactor and the zero tick show a dash, and the relation "
             r"chips are disabled."),
    ],
    rules=[
        r"Expansion along row $p$: $\Delta = a_{p1}A_{p1} + a_{p2}A_{p2} + a_{p3}A_{p3}$, and none of these three cofactors "
        r"contains an entry of row $p$. So $\Delta(t) = \Delta(a_{pq}) + (t - a_{pq})A_{pq}$.",
        r"$A_{pq} = (-1)^{p+q}M_{pq}$ and neither contains any other entry of row $p$ or column $q$.",
        r"Changing another entry of row $p$ or column $q$ never tilts the line: it moves it up or down, or leaves it where it "
        r"is when the cofactor of that entry is $0$. Changing one of the four entries of $M_{pq}$ tilts the line, unless the "
        r"entry diagonally opposite to it inside the minor is $0$.",
        r"$A_{pq} = 0$: the line is horizontal and $\Delta$ does not depend on $t$; if also $\Delta = 0$, every value of the "
        r"entry gives $0$.",
        r"$A_{pq} \neq 0$: $\Delta = 0$ at $t = a_{pq} - \Delta \div A_{pq}$, which need not be a whole number or lie in range.",
        r"Default determinant: $\Delta = -7$. Along the chosen $a_{12}$, $\Delta(t) = 14t - 21$, with $M_{12} = -14$ and "
        r"$A_{12} = 14$. At $a_{13}$ the cofactor is $0$ and the line is flat.",
        r"Bounds for entries from $-9$ to $9$: each cofactor has absolute value at most $162$ and $\Delta$ at most $2916$.",
    ],
    visual_response=[
        (r"Drags the chosen entry",
         r"The point slides over the plane, earlier points stay, each whole step adds a bar of the same height to the step "
         r"strip, and a faint dark slate ghost marks the starting value."),
        (r"Steps a second entry",
         r"The line is redrawn in 200 ms and its previous position stays as a dashed ghost; the strip says 'moved', 'tilted' "
         r"or 'unchanged'. An entry that belongs to the minor is outlined in teal (#0F766E)."),
        (r"Chooses a relation chip",
         r"The cofactor is written as $(-1)^{p+q}M_{pq}$ with $p$ and $q$ filled in, and that cell of the grid receives a "
         r"small plus or minus glyph for its position."),
        (r"Reaches a flat line",
         r"The line turns amber (#B45309) with the label 'flat: cofactor $0$' and the two cross products of the minor are "
         r"shown equal."),
        (r"Presses Test",
         r"The consequence of the committed answer is shown: a change per step implied by a typed value, the actual change "
         r"at each marked position, or the new determinant after the chosen change."),
    ],
    feedback=[
        (r"Parameter change: moves the chosen entry or steps a second one",
         r"Immediate outside Apply: point, bars, line and grid follow."),
        (r"Correct move: a relation chip that matches the line",
         r"The step bar and the cofactor lock together with one line, for example 'Here $1 + 2$ is odd: each step changes "
         r"$\Delta$ by $-M_{12} = 14$.'"),
        (r"Incorrect move: a relation chip that does not match",
         r"The student's choice is drawn as a dashed line from the same point beside the real one: 'Your rule gives $-14$ per "
         r"step; the points climb by $14$.' The choice can be changed."),
        (r"Invalid build: a value outside the range, or a relation chosen before the entry has moved",
         r"The box reverts with its note, or the strip says 'Move the entry first, so there is a change to compare.'"),
        (r"Relationship reached: three points of one entry",
         r"The points snap onto a line with the label 'equal steps, equal changes'."),
        (r"Pattern discovered: relations matched at positions with $p + q$ even and odd",
         r"The strip asks once: 'At one position the change was the minor, at another its negative. What in the address of "
         r"the entry decides, and does it ever depend on the entry's value?'"),
        (r"Challenge completed: a tier passes at Test",
         r"An insight card gives the invariant and the number of Tests used: tier 1, 'One cofactor carries the old value to "
         r"the new one.'; tier 2, 'The sign of the cofactor, not of the minor, says whether the value rises.'; tier 3, 'An "
         r"entry can cancel the determinant only if its cofactor is not $0$ and the needed value is allowed.' It then offers "
         r"the edge case 'find a position whose line is flat', then the sandbox."),
        (r"Stuck: three failed Tests, or 45 s without a change",
         r"The three hint tiers are offered one at a time. Outside Apply the ladder opens only on request."),
        (r"Timing",
         r"Immediate in Observe, Manipulate and Discover. Delayed in Apply."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse, then a steady 2 px outline until the next action). Observe and "
        r"Manipulate: the last two points and the bar between them. Discover: the four surviving entries. Apply tier 1: the "
        r"entry to be changed with its row and column. Tier 2: the row and column numbers of all nine cells. Tier 3: the "
        r"headers of the rows and columns.",
        r"Tier 2, conceptual nudge (a question). Observe and Manipulate: 'What stays the same from one step to the next, and "
        r"what could have fixed it?' Discover: 'Is the change per step the minor itself here, and what is $p + q$?' Apply "
        r"tier 1: 'Which single number of this determinant gives the change per step at that position?' Tier 2: 'Is it the "
        r"sign of the minor or of the cofactor that decides whether the value rises?' Tier 3: 'For a chosen entry, how many "
        r"steps lead from $-24$ to $0$, and is that a whole number?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Observe, Manipulate and Discover: 'new $\Delta$ minus "
        r"old $\Delta$ $=$ (change in the entry) $\times$ ____' is written with the student's numbers. Apply tier 1: the "
        r"$2 \times 2$ array of $M_{23}$ is written out; the student attaches the sign and uses it. Tier 2: $A_{11} = -7$ is "
        r"worked out, so raising $a_{11}$ lowers the value; the student judges the others. Tier 3: for $a_{11}$ the needed "
        r"value is written as $3 - (-24) \div A_{11}$; the student finds $A_{11}$, judges the result and tries elsewhere.",
    ],
    flow="Observe -> Manipulate -> Discover -> Apply",
    phases=[
        dict(name="Tab 1 Observe",
             purpose=r"See how the determinant answers to one entry at a time.",
             prompt="Drag one entry and watch the point; then try other entries.",
             controls=["Entry picker", "Entry slider"], feedback="immediate"),
        dict(name="Tab 2 Manipulate",
             purpose=r"Find which other entries move the line and which tilt it.",
             prompt="Change a second entry and see what tilts the line.",
             controls=["Entry picker", "Entry slider", "Neighbour stepper"], feedback="immediate"),
        dict(name="Tab 3 Discover",
             purpose=r"Link the change per step to the minor and to the position of the entry.",
             prompt="Move an entry, reveal its minor, and choose the relation.",
             controls=["Entry picker", "Entry slider", "Relation chips"], feedback="immediate"),
        dict(name="Tab 4 Apply",
             purpose=r"Predict a changed determinant, find the positions that raise it and make it vanish.",
             prompt="Choose a tier, mark or type your answer, then Test.",
             controls=["Challenge selector", "Entry picker", "Answer box", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"The determinant $@@N8F@@$ equals $-91$. Without expanding the new determinant in full, give its value after "
         r"$a_{23}$ changes from $4$ to $-2$.",
         r"Accepted at Test exactly when the typed value is $65$. Otherwise the typed value is turned into a change per step, "
         r"(typed value $+ 91) \div (-6)$, and set beside the position for comparison with its cofactor."),
        ("Boundary or misconception",
         r"For $@@N8G@@$, mark every position where raising that entry alone by $1$ raises the determinant.",
         r"Accepted at Test exactly when the marked positions are $(1, 3)$, $(2, 2)$ and $(3, 1)$. Otherwise each marked "
         r"position shows its actual change per step and the strip states how many rising positions are still unmarked."),
        ("Inverse or synthesis",
         r"The determinant $@@N8H@@$ equals $-24$. Change exactly one entry to a whole number from $-9$ to $9$ so that the "
         r"determinant becomes $0$.",
         r"Accepted at Test exactly when the one change is $a_{13} = 9$ or $a_{31} = 4$. Any other change is carried out and "
         r"its new determinant is shown beside the target $0$."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the last line the student drew. It shows the determinant, the chosen "
        r"position, its minor, its cofactor and the line, with the sentences 'Change in the determinant $=$ (change in "
        r"$a_{pq}$) $\times A_{pq}$.' and '$A_{pq} = (-1)^{p+q}M_{pq}$ does not contain $a_{pq}$.' If a flat line was met it "
        r"adds 'With cofactor $0$ the entry cannot move the determinant.' Exit actions: Open sandbox (Discover with every "
        r"entry free) and Next practice problem."),
    reset=(
        r"Undo (also Control+Z) reverses the last single step, that is one released slider move, one choice of entry, one "
        r"step of the second entry, one chip, one mark or one Test, up to 30 steps. Reset opens a menu of Reset View, Reset "
        r"Phase and New Case. Reset View restores the vertical range. Reset Phase restores the default determinant, or the "
        r"start of the tier in Apply; position glyphs on the grid (hidden in Apply) and passed tiers are kept. New "
        r"Case moves to the "
        r"next tier in Apply and is disabled elsewhere."),
    constraints=[
        r"Colour tokens: the line and its points cobalt #1D4ED8 (solid); the chosen entry magenta #BE185D (ring and the "
        r"letter $t$); the entries of the minor teal #0F766E (dashed outline); a zero cofactor and the crossing of zero "
        r"amber #B45309 with a label; grid slate #94A3B8; ghosts dark slate #334155, dashed.",
        CONTRAST,
        GRAPH,
        r"The two panels share one horizontal cursor at the present value of the entry. All maths is KaTeX; grid and axis "
        r"numbers use tabular numerals.",
        r"At most 4 primary controls in any tab, at most 3 linked representations, graph panels at least 65% of the viewport.",
        ACCESS,
        QUIET,
    ],
    minutes=10,
    also_used_on=[],
)


# =====================================================================================================================
# T09  Any row against fixed cofactors
# =====================================================================================================================
T09 = tool(
    tid="M12-CH04-T09",
    name="Any Row Against Fixed Cofactors",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 4: Determinants",
    reference="section 4.4, p. 85",
    concept=r"The sum $t_1A_{k1} + t_2A_{k2} + t_3A_{k3}$ of any three numbers with the cofactors of row $k$ (or the same "
            r"with a column) is the determinant with that line replaced by the three numbers, so that another line of the "
            r"same determinant gives $0$.",
    category="Cat. 10: Proof Exploration Tool",
    ui_pattern="UI 3: Algebraic Manipulation Interface",
    objective=r"Test what the sum of any three numbers with the cofactors of one line equals, reconstruct it as a "
              r"determinant, and justify which feeds must give $0$.",
    experience=r"The student feeds rows of numbers into the cofactors of one fixed row and finds that those cofactors never "
               r"look at their own row, so the sum is a determinant with the fed numbers sitting in that row. Feeding the "
               r"row itself rebuilds the determinant, while feeding another of its rows builds two identical rows and the "
               r"sum is $0$. When the feed is tied to a row of the grid, no change of entries breaks that zero.",
    initial_screen=(
        r"Tab 1 (Predict) is open in light mode on a 1280 by 720 reference screen. A tab bar reads Predict, Experiment, "
        r"Observe, Explain, with Undo and Reset at its right end. The workspace (66%) shows $J = @@R9J@@$ with "
        r"$|J| = -38$ and its row $R_2$ shaded as the line whose cofactors are used, and beside it the derivation strip "
        r"'$5A_{21} + 0A_{22} + 2A_{23} = $ ?'. The values of the cofactors are hidden. Under the strip are three choices, "
        r"'$|J|$', '$0$' and 'another number' with a box, and a disabled Lock button. The history rail on the right (34%) "
        r"is empty. No rebuilt determinant is visible. Below sit the one-line prompt and an empty one-line feedback strip, "
        r"written 'the strip' below. Tabs 2 to 4 are locked."),
    objects=[
        ("Prediction choice", "three chips and a number box",
         r"'the value of $|J|$', '$0$' or 'another number', the last with an integer box from $-4374$ to $4374$. Nothing is "
         r"preselected."),
        ("Lock button", "solid primary button",
         r"Enabled once a choice is complete. Reveals the cofactors of the chosen line and the sum, and unlocks Tabs 2 to 4."),
        ("Cofactor line chips", "six segmented chips",
         r"$R_1$, $R_2$, $R_3$, $C_1$, $C_2$, $C_3$; $R_2$ on opening. Chooses whose cofactors are used. For a column the "
         r"three fed numbers are set out as a column."),
        ("Feeder row", "three integer cells with load chips",
         r"The numbers $t_1$, $t_2$, $t_3$, integers from $-9$ to $9$, at first $5$, $0$, $2$. Three load chips copy any "
         r"line of the same kind from the grid into the cells."),
        ("Record button", "outlined button",
         r"Files the cofactor line, the feed and the total in the history rail; at most $40$ lines."),
        ("Move into grid button", "outlined button",
         r"Slides a copy of the three fed numbers into the cofactor line of a copy of the grid and writes that determinant "
         r"beside the sum; pressing again takes them back."),
        ("Grid editor", "editable 3 by 3 determinant",
         r"Integers from $-9$ to $9$. Editable in Observe, where it starts as $J$. In Explain tier 1 it starts as all zeros "
         r"with a value box beneath; in tier 3 only the cell $z$ is editable."),
        ("Link switch", "four segmented chips",
         r"'feed free' (on opening), or the feed tied to the first, second or third line of the same kind as the cofactor "
         r"line, so that editing that line edits the feed."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3. Tier 1 is selected on first opening. A completed tier shows the word done."),
        ("Test button", "solid primary button",
         r"Available only in Explain. Computes the sum or the determinant that the student committed and checks the tier."),
    ],
    representations=["determinant grid with the cofactor line and its three cofactors",
                     "derivation strip with the fed sum and the determinant it rebuilds",
                     "history rail of fed lines and totals"],
    actions=[
        r"Choose a prediction and press Lock.",
        r"Choose the cofactor line, type or load a feed and record the total.",
        r"Move the feed into the grid, tie it to a line and edit entries.",
        r"Choose a challenge tier, build a grid, a feed or an entry, and press Test.",
    ],
    behaviour=[
        r"A cell accepts integers from $-9$ to $9$; anything else returns it to its last value with an amber dashed frame and "
        r"the note 'Use an integer from $-9$ to $9$'.",
        r"In Experiment the grid is read only and shows $J$; the cofactors of the chosen line and the total follow the feed "
        r"at once.",
        r"Changing the cofactor line keeps the three fed numbers.",
        r"A tied feed is greyed and cannot be typed; it changes only through the line of the grid it is tied to.",
        r"The rebuilt determinant is drawn only when Move into grid is pressed, or at Test.",
        r"In Explain no cofactor, sum or determinant value is shown before Test. Test has no attempt limit, the number of "
        r"Tests is counted for each tier and everything stays editable.",
        r"All values are exact integers.",
        held("the Explain tab",
             r"While a chosen tier is not passed, whenever two rows of the grid in Observe, entered as rows or as columns, are "
             r"two rows of that tier's determinant (tiers 1 and 2, $@@R9K@@$; tier 3, $@@R9L@@$ with any value of $z$), the "
             r"cofactors, the three products, the total and the rebuilt determinant of that grid show a dash. The grid of "
             r"Experiment is read only and never holds them."),
    ],
    rules=[
        r"$A_{kj} = (-1)^{k+j}M_{kj}$ contains no entry of row $k$; $A_{ik}$ contains no entry of column $k$.",
        r"$t_1A_{k1} + t_2A_{k2} + t_3A_{k3}$ is the determinant of the grid with row $k$ replaced by $t_1$, $t_2$, $t_3$, "
        r"and the same holds for a column.",
        r"Feed equal to row $k$: the sum is $|J|$. Feed equal to another row: two rows of the rebuilt determinant are "
        r"identical, and expanding along the third row gives terms of the form $pq - pq$, so the sum is $0$.",
        r"A feed tied to another line stays at total $0$ whatever is edited. A feed tied to the cofactor line itself keeps the "
        r"total equal to the determinant of the grid, and it changes with that determinant.",
        r"Other feeds can give $0$ as well, for instance $0$, $0$, $0$. If all three cofactors of a line are $0$, every feed "
        r"gives $0$, the line itself included, and the determinant is $0$.",
        r"Default: the cofactors of $R_2$ of $J$ are $A_{21} = 7$, $A_{22} = -11$, $A_{23} = -1$. The feed $5$, $0$, $2$ gives "
        r"$33 = @@R9P@@$. The rows $R_1$, $R_2$, $R_3$ of $J$ give $0$, $-38$ and $0$.",
        r"Bounds: each cofactor has absolute value at most $162$ and each sum at most $4374$.",
    ],
    visual_response=[
        (r"Presses Lock",
         r"The three cofactors appear under row $R_2$, the sum is worked term by term over 250 ms and the prediction stays "
         r"written beside the total."),
        (r"Changes the feed or the cofactor line",
         r"The three products and the total update at once; the previous total remains as a faint dark slate ghost."),
        (r"Presses Move into grid",
         r"The fed numbers travel over 250 ms into the shaded line of a copy of the grid, magenta (#BE185D) and dashed; the "
         r"cofactors beside it are shown unchanged, and the copy is expanded along that line to the same three products."),
        (r"Reaches two identical lines",
         r"The pair of lines is joined by an amber (#B45309) double bar labelled 'identical', and the total locks at $0$."),
        (r"Edits an entry with the feed tied",
         r"The grid, the feed and the cofactors change together. With a tie to another line the total stays locked at $0$ and "
         r"a counter records the edits survived; with a tie to the cofactor line the total stays beside the determinant of "
         r"the grid, equal to it."),
        (r"Presses Test",
         r"The committed grid, feed or entry is carried out: its cofactors, its three products and its total are written "
         r"beside the condition of the tier."),
    ],
    feedback=[
        (r"Parameter change: edits the feed, the grid or the cofactor line",
         r"Immediate in Experiment and Observe: cofactors, products and total follow."),
        (r"Prediction locked",
         r"The strip sets the total beside the prediction, never a verdict: 'The sum is $33$, which is neither $|J|$ nor $0$. "
         r"Where could $33$ come from?'"),
        (r"Correct move: a rebuilt determinant that matches the sum",
         r"The two lock with one line, for example 'These cofactors never used $R_2$, so $R_2$ may hold any numbers.'"),
        (r"Incorrect move: a Test whose grid, feed or entry misses the tier",
         r"The student's own sum or determinant is shown beside the target, with the line that differs outlined: 'Your feed "
         r"gives this total; the task asks for $0$.' The strip never says 'wrong'."),
        (r"Invalid build: a value outside the range, or typing into a tied feed",
         r"The cell reverts with its note, or the strip says 'This feed follows a line of the grid; edit that line.'"),
        (r"Relationship reached: a feed that is another line of the grid",
         r"The identical pair is barred and labelled, and the total snaps to $0$."),
        (r"Pattern discovered: three recorded totals of $0$ from different feeds",
         r"The strip asks once: 'Must a feed copy a line to give $0$? Describe every feed that does.'"),
        (r"Challenge completed: a tier passes at Test",
         r"An insight card gives the invariant and the number of Tests used: tier 1, 'The coefficients you feed become a "
         r"line of the determinant.'; tier 2, 'A zero sum does not force a copied line.'; tier 3, 'An entry outside the "
         r"replaced line changes the cofactors and can bring the sum to $0$.' It then offers the edge case 'make two lines "
         r"of the grid identical and feed any numbers', then the sandbox."),
        (r"Stuck: three failed Tests, or 45 s without a change in Explain",
         r"The three hint tiers are offered one at a time."),
        (r"Timing",
         r"Immediate after the lock, in Experiment and in Observe. Delayed in Explain."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse, then a steady 2 px outline until the next action). Experiment and "
        r"Observe: the shaded line and the cofactors under it. Explain tier 1: the first row of the empty grid and the three "
        r"given coefficients. Tier 2: the second row of $K$. Tier 3: the cell $z$.",
        r"Tier 2, conceptual nudge (a question). Experiment and Observe: 'Which entries of the grid went into these three "
        r"cofactors, and which did not?' Explain tier 1: 'In an expansion along the first row, what stands in front of each "
        r"cofactor?' Tier 2: 'What single equation must the three fed numbers satisfy?' Tier 3: 'Which determinant is this "
        r"sum, and where does $z$ sit in it?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Experiment and Observe: one cofactor of the chosen line "
        r"is written as a $2 \times 2$ array, showing that the line is deleted; the student checks the other two. Explain "
        r"tier 1: the second row $3$, $0$, $4$ of the new grid is entered; the student fills the rest. Tier 2: $A_{21} = -7$ "
        r"is worked out; the student finds the other two and chooses a feed. Tier 3: the rebuilt determinant is written with "
        r"first row $2$, $3$, $4$; the student expands it and solves for $z$.",
    ],
    flow="Predict -> Experiment -> Observe -> Explain",
    phases=[
        dict(name="Tab 1 Predict",
             purpose=r"Commit to what a made up row gives with the cofactors of a row of the determinant.",
             prompt="Predict this sum before any cofactor is shown, then lock.",
             controls=["Prediction choice", "Lock button"], feedback="immediate"),
        dict(name="Tab 2 Experiment",
             purpose=r"Feed rows and columns of the determinant, and other numbers, into fixed cofactors.",
             prompt="Feed different lines into fixed cofactors and record each total.",
             controls=["Cofactor line chips", "Feeder row", "Record button"], feedback="immediate"),
        dict(name="Tab 3 Observe",
             purpose=r"Rearrange the sum into a determinant, then try to break the zero by editing entries.",
             prompt="Move the feed into the grid, tie it, edit entries.",
             controls=["Feeder row", "Move into grid button", "Grid editor", "Link switch"], feedback="immediate"),
        dict(name="Tab 4 Explain",
             purpose=r"Rebuild a determinant from a sum, find an unexpected zero feed and force a zero through an entry.",
             prompt="Choose a tier, build your answer, then press Test.",
             controls=["Challenge selector", "Grid editor", "Feeder row", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"With the cofactors of $K = @@R9K@@$, build the determinant that $4A_{11} - A_{12} + 2A_{13}$ equals, and type its "
         r"value.",
         r"Accepted at Test exactly when the grid is $@@R9K1@@$ and the value box holds $-55$. Otherwise the student's grid is "
         r"expanded along its first row and each coefficient or cofactor that differs from the given sum is outlined."),
        ("Boundary or misconception",
         r"For the same $K$, feed three non-zero numbers that are not a copy of $R_1$ or $R_3$ and give $0$ with the "
         r"cofactors of $R_2$.",
         r"Accepted at Test exactly when $-7t_1 + 3t_2 - t_3 = 0$, all three are non-zero integers from $-9$ to $9$, and the "
         r"feed is neither $1, 2, -1$ nor $2, 5, 1$. Otherwise the clause that fails is named with the student's total."),
        ("Inverse or synthesis",
         r"In $@@R9L@@$ find the integer $z$, from $-9$ to $9$, for which the feed $2$, $3$, $4$ gives $0$ with the cofactors "
         r"of $R_1$.",
         r"Accepted at Test exactly when $z = 6$. Otherwise the student's $z$ is put in and the total of the feed is shown "
         r"beside the target $0$."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the history rail. It shows one of the student's feeds, the "
        r"determinant it rebuilds and the sentences 'The cofactors of a line contain nothing from that line.' and 'Any three "
        r"numbers with them give the determinant with those numbers in that line.', followed by 'The line itself gives the "
        r"determinant; another line of it gives $0$.' Exit actions: Open sandbox (Observe with the last grid) and Next "
        r"practice problem."),
    reset=(
        r"Undo (also Control+Z) reverses the last single step, that is one cell, one load, one chip, one record, one move "
        r"into the grid or one Test, up to 30 steps; the locked prediction is not undone. Reset opens a menu of Reset View, "
        r"Reset Phase and New Case. Reset View takes the feed back out of the grid. Reset Phase restores $J$, the feed $5$, "
        r"$0$, $2$ and a free link, or the start of the tier in Explain; recorded lines and passed tiers are kept. New Case "
        r"moves to the next tier in Explain and is disabled elsewhere."),
    constraints=[
        r"Colour tokens: the grid cobalt #1D4ED8 (solid frame); the fed numbers magenta #BE185D (dashed frame and the letters "
        r"$t_1$, $t_2$, $t_3$); the cofactors teal #0F766E (dashed underline and names); identical lines amber #B45309 "
        r"(double bar and the word 'identical'). Colour is never the only signal.",
        CONTRAST,
        r"All maths is typeset with KaTeX; grids, strip and history use tabular numerals.",
        r"At most 4 primary controls in any tab, at most 3 linked representations, workspace at least 65% of the viewport. "
        r"The tool has no coordinate plane.",
        ACCESS,
        QUIET,
    ],
    minutes=10,
    also_used_on=[],
)


# =====================================================================================================================
# T10  Blend to order
# =====================================================================================================================
T10 = tool(
    tid="M12-CH04-T10",
    name="Blend to Order: Is It Possible?",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 4: Determinants",
    reference="sections 4.6 and 4.6.1, pages 93 to 96",
    concept=r"A blending order modelled as three equations in three unknowns: with $|A| \ne 0$ there is exactly one set of "
            r"amounts, which can be mixed only if no amount is negative, and when one measurement is fixed by the other two, "
            r"$|A| = 0$ and the equations have infinitely many solutions or none.",
    category="Cat. 7: Mathematical Modelling Simulator",
    ui_pattern="UI 4: Mathematical Modelling Interface",
    objective=r"Design orders and ingredient contents for a blend of three ingredients, test which orders can be mixed, "
              r"and distinguish an order with a usable answer, with an unusable one and with no unique answer.",
    experience=r"The student sets the targets of an order and sees the three amounts that meet it, some of which can turn "
               r"negative although the equations are solved exactly. Changing the fibre content of one ingredient tilts the "
               r"lines of the amounts, until at one value the fibre in the sack is already fixed by its mass and protein. "
               r"There the determinant is $0$, and the fibre target either adds nothing new or contradicts the other two.",
    initial_screen=(
        r"Tab 1 (Explore) is open in light mode on a 1280 by 720 reference screen. A tab bar reads Explore, Investigate, "
        r"Challenge, with Undo and Reset at its right end. The canvas (72% of the height) has two halves. Left, a clean "
        r"schematic: three bins $P$, $Q$, $R$ with labels per kg (protein $6$, $4$, $2$ units; fibre $1$, $5$, $2$ units) "
        r"filling a $10$ kg sack, with bars $x = 2$, $y = 4$, $z = 4$ kg. Right, a graph of the three amounts, from $-10$ to "
        r"$20$ kg, against the fibre target $f$ from $0$ to $120$, with three labelled lines and a dashed vertical "
        r"marker at $f = 30$. The control dock below holds the protein slider ($p = 36$), the fibre slider ($f = 30$) "
        r"and the order "
        r"sheet: $x + y + z = 10$, $6x + 4y + 2z = 36$, $x + 5y + 2z = 30$, $A = @@Z10A@@$ with $r = 2$ and $|A| = 14$. The "
        r"prompt and an empty one-line feedback strip, written 'the strip' below, sit above the dock."),
    objects=[
        ("Protein slider", "slider with a click-to-type box",
         r"Protein units $p$ wanted in the sack, integers from $20$ to $60$, step $1$, default $36$. The box accepts an "
         r"integer in range. Labelled ticks at $20$ and $60$."),
        ("Fibre slider", "slider with a click-to-type box",
         r"Fibre units $f$ wanted in the sack, integers from $0$ to $120$, step $1$, default $30$. The box accepts an integer "
         r"in range. Once the usable band has appeared, amber ticks mark its ends."),
        ("Content slider", "slider with a click-to-type box",
         r"Investigate: fibre units $r$ in $1$ kg of ingredient $R$, integers from $0$ to $12$, step $1$, default $2$. The box "
         r"accepts an integer in range. An amber tick appears at a value of $r$ only after $|A| = 0$ has been met there."),
        ("Record button", "outlined button",
         r"Investigate: stores $r$, $p$, $f$, $|A|$ and the outcome (mixable, a negative amount, many solutions, no "
         r"solution) in a record list of at most $20$ rows."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3. Tier 1 is selected on first opening. A completed tier shows the word done."),
        ("Answer slider", "slider with a click-to-type box",
         r"Challenge only. Tier 1: the fibre target $f$, integers $0$ to $120$, starting at $0$. Tier 2: the protein target "
         r"$p$, integers $20$ to $60$, starting at $20$. Tier 3: the content $r$, integers $0$ to $12$, starting at $0$. The "
         r"box accepts an integer in the range of the tier. No ticks beyond the end values."),
        ("Test button", "solid primary button",
         r"Available only in Challenge. Solves the order with the committed value and checks the condition of the tier."),
    ],
    representations=["order sheet with the three equations, the matrix $A$ and $|A|$",
                     "bins and sack with the three amounts",
                     "graph of the amounts against the fibre target"],
    actions=[
        r"Drag or type the protein and fibre targets and watch the bins and the graph.",
        r"Change the fibre content of $R$, and record orders of different outcomes.",
        r"Choose a challenge tier, set the one free value and press Test.",
    ],
    behaviour=[
        r"All sliders snap to integers. A typed value that is not an integer in range is rejected: the box returns to its "
        r"last value with an amber dashed frame and the allowed range written beside it.",
        r"Amounts are exact fractions or integers. A negative amount is drawn as a hatched bar below the bin floor with the "
        r"label 'cannot be taken out'.",
        r"The shaded band of fibre targets with no negative amount appears after the first time an amount turns negative in "
        r"Explore or Investigate. Lines are clipped to the amounts axis; the bins always show the exact values.",
        r"When $|A| = 0$ the lines leave the graph and the order sheet shows $(\operatorname{adj} A)B$. The bins are "
        r"empty unless "
        r"the order has a usable blend.",
        r"If it has, the bins show the one with the least of $P$ and a line beneath them lists it with "
        r"the one with the most of $P$ (a single blend when $p = 20$ or $p = 60$); the tool never claims to list them all.",
        r"In Challenge the bins, the lines, the band and $(\operatorname{adj} A)B$ are blank until Test. Test shows results "
        r"only for the committed value; the lines and band appear after a pass. Tests are unlimited and counted per tier.",
        held("the Challenge tab",
             r"While a chosen tier is not passed, whenever Explore or Investigate is set to that tier's data (tier 1, $r = 3$ "
             r"with $p = 44$; tier 2, $r = 9$ with $f = 54$; tier 3, $p = 40$), the amounts in the bins, the three lines, the "
             r"usable band with its ticks, $(\operatorname{adj} A)B$, any listed blends and the outcome of a record made there "
             r"show a dash."),
    ],
    rules=[
        r"Order: $x + y + z = 10$, $6x + 4y + 2z = p$, $x + 5y + rz = f$, where $x$, $y$, $z$ are the masses in kg of $P$, "
        r"$Q$, $R$. Here $|A| = 18 - 2r$.",
        r"If $r \ne 9$: $x = \dfrac{f - 10r - \frac{1}{2}(5 - r)(p - 20)}{r - 9}$, $y = \frac{p - 20}{2} - 2x$ and "
        r"$z = 10 - x - y$.",
        r"A blend can be mixed exactly when $x$, $y$, $z$ are all at least $0$, that is when $x$ lies between the larger of "
        r"$0$ and $\frac{p}{2} - 20$ and the number $\frac{p - 20}{4}$. An amount equal to $0$ is allowed.",
        r"If $r = 9$: each kg of every ingredient has fibre $13$ minus twice its protein, so every blend of $10$ kg has "
        r"$f = 130 - 2p$. Here $(\operatorname{adj} A)B = (260 - 4p - 2f)\begin{bmatrix}1\\-2\\1\end{bmatrix}$.",
        r"At $r = 9$: if $f \ne 130 - 2p$ there is no solution. If $f = 130 - 2p$ the first two equations settle the order "
        r"and it has infinitely many solutions; for $20 < p < 60$ many of them can be mixed, while for $p = 20$ and "
        r"$p = 60$ only one has no negative amount. In general $(\operatorname{adj} A)B = O$ at $|A| = 0$ does not by itself "
        r"guarantee a solution.",
        r"$p = 20$ allows only the sack of $R$ alone, with $f = 10r$; $p = 60$ allows only the sack of $P$ alone, with "
        r"$f = 10$ (for $r \ne 9$).",
        r"Default: $p = 36$, $f = 30$, $r = 2$ gives $(x, y, z) = (2, 4, 4)$; with $p = 36$ and $r = 2$ the mixable "
        r"fibre targets run from $16$ to $44$.",
    ],
    visual_response=[
        (r"Moves the protein or fibre slider",
         r"The bars in the bins, the marker on the graph and the right side of the order sheet follow at 60 fps; dashed "
         r"dark slate ghosts keep the last released amounts."),
        (r"Moves the content slider",
         r"The third column of $A$ and $|A|$ change, and the three lines swing into their new positions with the previous "
         r"lines faintly behind."),
        (r"Reaches a negative amount",
         r"The bar drops below the bin floor, hatched and labelled, the corresponding line is ringed where it crosses zero "
         r"and the usable band is shaded teal (#0F766E)."),
        (r"Reaches $|A| = 0$",
         r"$|A|$ turns amber (#B45309) with its label, the graph shows 'no single answer for any $f$' and "
         r"$(\operatorname{adj} A)B$ is framed as '$= O$' or '$\ne O$'."),
        (r"Presses Test",
         r"The committed order is solved: the bins fill, or $(\operatorname{adj} A)B$ appears, and each condition of the tier "
         r"gets a teal tick or a magenta (#BE185D) dashed frame beside the student's own numbers."),
    ],
    feedback=[
        (r"Parameter change: moves a target or the content",
         r"Immediate in Explore and Investigate: amounts, lines and determinant follow."),
        (r"Correct move: a record or Test that meets its condition",
         r"One line of evidence, for example 'All three amounts are at least $0$, so this sack can be mixed.'"),
        (r"Incorrect move: a Test that misses its condition",
         r"The student's own order is solved and shown: in tier 1, 'This asks for a negative amount of one ingredient' or "
         r"'This sack can be mixed. Can the fibre target go further?'; in tier 2, '$(\operatorname{adj} A)B \ne O$, so no blend meets "
         r"this order'; in tier 3, the smallest and largest whole fibre target mixable with that content. The strip never "
         r"says 'wrong'."),
        (r"Invalid build: a value that is not an integer in range",
         r"The box returns to its last value with the range written beside it."),
        (r"Relationship reached: an amount exactly $0$",
         r"The empty bin and the crossing on the graph lock with the label 'edge of what can be mixed'."),
        (r"Pattern discovered: three orders with $|A| \ne 0$ and a negative amount",
         r"The strip asks once: 'The determinant was not $0$, yet the sack cannot be mixed. What did the determinant "
         r"promise?'"),
        (r"Challenge completed: a tier passes at Test",
         r"An insight card gives the invariant and the number of Tests used: tier 1, 'The largest target is reached when one "
         r"ingredient drops out.'; tier 2, 'A determinant of $0$ does not by itself make an order impossible.'; tier 3, "
         r"'The content of one ingredient decides the range of orders that can be filled.' It then offers the edge case "
         r"'set $p = 60$', then the sandbox."),
        (r"Stuck: three failed Tests, or 60 s without a new record",
         r"The three hint tiers are offered one at a time."),
        (r"Timing",
         r"Immediate in Explore and Investigate. Delayed in Challenge."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse, then a steady 2 px outline until the next action). Explore: the three "
        r"bins. Investigate: the third column of $A$ and the entry $|A|$. Challenge tier 1: the bin floors. Tier 2: the "
        r"third equation of the order sheet and the labels of the three ingredients. Tier 3: the bin $R$.",
        r"Tier 2, conceptual nudge (a question). Explore: 'The equations are solved; can every answer be poured into a "
        r"sack?' Investigate: 'For which content could you work out the fibre from mass and protein alone?' Challenge tier "
        r"1: 'What happens to one of the bins at the largest target that still works?' Tier 2: 'How is each fibre content "
        r"related to the protein content when $r = 9$?' Tier 3: 'Which blend with $40$ protein uses none of $R$, and what is "
        r"at the other end?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Explore and Investigate: the second equation minus "
        r"twice the first is written with the student's $p$; the student solves for $y$ in terms of $x$. Challenge tier 1: "
        r"'$y = 12 - 2x$' is written; the student finds $z$ and the allowed values of $x$. Tier 2: '$P$: $1 = 13 - 2 "
        r"\times 6$' is written; the student checks $Q$ and $R$ and adds over the sack. Tier 3: '$y = 10 - 2x$ and $z = x$' "
        r"are written; the student finds the fibre at each end of $x$.",
    ],
    flow="Explore -> Investigate -> Challenge",
    phases=[
        dict(name="Tab 1 Explore",
             purpose=r"Learn how the two targets move the amounts and when an amount turns negative.",
             prompt="Change the order and find when an amount turns negative.",
             controls=["Protein slider", "Fibre slider"], feedback="immediate"),
        dict(name="Tab 2 Investigate",
             purpose=r"Redesign one ingredient and find where the third target stops giving new information.",
             prompt="Change ingredient R until no single blend exists; record cases.",
             controls=["Content slider", "Protein slider", "Fibre slider", "Record button"], feedback="immediate"),
        dict(name="Tab 3 Challenge",
             purpose=r"Optimise a target, rescue an order with determinant zero and design an ingredient.",
             prompt="Choose a tier, set the free value, then press Test.",
             controls=["Challenge selector", "Answer slider", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"With $r = 3$ and $p = 44$, set the largest whole fibre target $f$ for which the sack can still be mixed.",
         r"Accepted at Test exactly when $f = 42$. Otherwise the amounts for the tested $f$ fill the bins, with a negative "
         r"amount hatched, or the line 'this works; can the fibre go further?'"),
        ("Boundary or misconception",
         r"Ingredient $R$ now has $r = 9$ and a buyer insists on $f = 54$. Set a protein target that makes the order "
         r"possible.",
         r"Accepted at Test exactly when $p = 38$; the pass shows two blends, $(0, 9, 1)$ and $(\frac{9}{2}, 0, "
         r"\frac{11}{2})$. Otherwise "
         r"$(\operatorname{adj} A)B$ for the tested $p$ is shown with the words 'no blend meets this order'."),
        ("Inverse or synthesis",
         r"With $p = 40$, choose the content $r$ so that the mixable fibre targets run from $25$ up to $50$ and no further "
         r"either way.",
         r"Accepted at Test exactly when $r = 4$. For another $r \ne 9$ the smallest and largest mixable targets for that "
         r"content are shown; for $r = 9$ the single target $50$ is shown."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the record list and the last tested order. It tabulates $r$, $p$, $f$, "
        r"$|A|$ and the outcome, and states: '$|A| \ne 0$ gives exactly one set of amounts; the model still has to be "
        r"checked for negative amounts.' and '$|A| = 0$ means one target is not independent of the others here: it either "
        r"agrees with them or no blend exists.' Exit actions: Open sandbox (Investigate with the last order) and Next "
        r"practice problem."),
    reset=(
        r"Undo (also Control+Z) reverses the last single step, that is one released slider move, one record or one Test, up "
        r"to 30 steps. Reset opens a menu of Reset View, Reset Phase and New Case. Reset View restores the amounts axis and "
        r"hides the ghosts. Reset Phase restores $p = 36$, $f = 30$ and $r = 2$, or the start of the tier in Challenge; "
        r"records and passed tiers are kept. New Case moves to the next tier in Challenge and is disabled elsewhere."),
    constraints=[
        r"Colour tokens: amount $x$ cobalt #1D4ED8 (solid line), $y$ magenta #BE185D (dashed), $z$ teal #0F766E (dotted); the "
        r"usable band pale teal with its label; $|A| = 0$ amber #B45309 with a label; grid slate #94A3B8. Each line and bin "
        r"carries its letter. The schematic is a clean technical drawing, with no photograph.",
        CONTRAST,
        GRAPH,
        r"All maths is KaTeX; amounts, targets and axis numbers use tabular numerals.",
        r"At most 4 primary controls in any tab and at most 3 sliders at once, at most 3 linked representations, canvas at "
        r"least 65% of the viewport.",
        ACCESS,
        QUIET,
    ],
    minutes=11,
    also_used_on=[],
)


TOOLS = {
    "Every Row and Column Agrees": expand(T01),
    "Sign, Given Area and Collinearity": expand(T02),
    "Cofactors: Which Way Round?": expand(T03),
    "Products and Their Determinants": expand(T04),
    "Explore: Move One Line": expand(T05),
    "The Determinant of kB": expand(T06),
    "Area from Vertex Coordinates": expand(T07),
    "The Cofactor of an Element": expand(T08),
    "Cofactors of Another Row": expand(T09),
    "Turning Sentences into a System": expand(T10),
}


TRIAGE = [
    ("4.1 Introduction: determinants and linear systems (p. 76)", "Low",
     "Orientation: why one number matters", "None; N/A", "No",
     "Context only (Gate A: 0 of 4 factors). The opening video carries it; the link between $a_1b_2 - a_2b_1$ and uniqueness "
     "returns with direct action in Tool 5."),
    ("4.2 Determinant of a square matrix; remarks on notation (pp. 76 to 77)", "Low",
     "Meaning of the bars; only square matrices", "None; N/A", "No",
     "A definition and a notation convention (Gate B fails). The slip of reading the bars as modulus is met by one negative "
     "example on the card and in practice."),
    ("4.2.1 and 4.2.2 Determinants of order one and two (p. 77)", "Low",
     "Procedural fluency", "None; N/A", "No",
     "One rule applied to four numbers: worked examples and practice teach it fully (Gate C12)."),
    ("4.2.3 Determinant of order three: expansion along any line, signs and choice of line (pp. 77 to 80)", "Medium",
     "Trust that all six lines agree; place the signs correctly",
     "Build expansions along chosen lines term by term and compare totals; Cat. 6", "Yes (Tool 1)",
     "High sign misconception and a link between grid, signs, minors and total (Gate A: 2 of 4). The student's own wrong "
     "pattern breaking the agreement is a counterexample no single video example gives (Gate B). The algebraic proof stays "
     "on paper."),
    ("4.2.3 Remark: the determinant of $kB$ (p. 80)", "Medium",
     "Replace the false factor $k$ by the power fixed by the order",
     "Predict, record cases at three orders, test candidate rules and open one product; Cat. 9", "Yes (Tool 6)",
     "Known misconception that $|kA| = k|A|$, and linked matrix, products and plot of factors (Gate A: 2 of 4); the "
     "student tests and breaks candidate rules (Gate B). A different space and action from Tool 1. A modest case on Gate "
     "C: a short video and one example carry the result; the tool adds rival rules, special values and the inverse "
     "question."),
    ("4.3 Area of a triangle: the determinant formula applied to a region cut into triangles (p. 82)", "Medium",
     "Apply the formula where one triangle is not enough and keep each area honest",
     "Cut a plot into triangles, add or take away, test the cover; Cat. 14", "Yes (Tool 7)",
     "Linked plan, determinant cards and total, and the habit of adding every piece whatever it covers (Gate A: 2 of 4); "
     "construction and testing a combination against the ground (Gate B). Several vertices and a cover test are outside "
     "the one-triangle canvas of Tool 2 (Gate C). The weaker tool of its module: cutting a plot is an application of the "
     "formula, and the chapter lists no misconception about it."),
    ("4.3 Area of a triangle: sign, given area and collinearity (pp. 82 to 83)", "Medium",
     "Understand the absolute value, the two signs and the zero case",
     "Drag a third vertex, stamp positions of equal area and of zero determinant; Cat. 5", "Yes (Tool 2)",
     "Dynamic covariation of position and determinant, a frequent loss of the second sign, and linked plane and determinant "
     "(Gate A: 3 of 4); direct spatial manipulation (Gate B)."),
    ("4.3 Equation of a line through two points (p. 83)", "Low",
     "Procedural: expand a determinant with $(x, y)$", "None; N/A", "Merge into Tool 2",
     "It is the zero determinant case with a general point; Tool 2 builds the collinear line and the card and practice do "
     "the algebra (Gate C10)."),
    ("4.4 Minors and cofactors: definitions, position signs and what a cofactor measures (pp. 84 to 85)", "Medium",
     "Separate minor from cofactor and see what the cofactor does to the value",
     "Move one entry, read the change per step and relate it to the minor; Cat. 3", "Yes (Tool 8)",
     "Misconception that minor and cofactor are the same, and linked grid, minor and graph (Gate A: 2 of 4); direct "
     "variation and testing a relation (Gate B). Deleting a row and a column stays with the cards and practice; the tool "
     "is about the effect of the cofactor, which no static figure shows."),
    ("4.4 Expansion by cofactors and the zero sum with another row (pp. 85 to 87)", "Medium",
     "Know which cofactors give the determinant, which give zero and why",
     "Feed rows into fixed cofactors and rearrange the sum into a determinant; Cat. 10", "Yes (Tool 9)",
     "Misconception that any row with any cofactors gives the determinant, and linked grid, sum and rebuilt determinant "
     "(Gate A: 2 of 4); removing the link between feed and grid and building zero feeds (Gate B). Tool 3 later uses these "
     "pairings to arrange the adjoint but never opens the reason (Gate C)."),
    ("4.5.1 Adjoint of a matrix and Theorem 1 (pp. 87 to 89)", "High",
     "Discover why the cofactors must be transposed",
     "Arrange cofactor tiles and test the product on both sides; Cat. 2", "Yes (Tool 3)",
     "High misconception that the adjoint is the cofactor matrix, with linked matrix, arrangement and product (Gate A: 2 of "
     "4); construction and hypothesis testing (Gate B)."),
    ("4.5.1 Singular and non-singular matrices; Theorems 2 and 3 (pp. 89 to 90)", "Medium",
     "Test an unproved product rule and separate it from a false sum rule",
     "Predict, log and sample pairs; construct counterexamples; Cat. 8", "Yes (Tool 4)",
     "Misconception that determinants add, and linked matrices, values and plot (Gate A: 2 of 4); repeated trials and "
     "counterexamples (Gate B). Definitions 4 and 5 themselves need no tool."),
    ("4.5.1 Determinant of the adjoint (p. 90)", "Medium",
     "Follow a short derivation", "None; N/A", "No",
     "An algebraic argument from Theorems 1 and 3: pen and paper teaches it better (Gate B fails)."),
    ("4.5.1 Theorem 4 and the inverse of a matrix; products and matrix equations (pp. 90 to 93)", "Medium",
     "Prove the criterion and compute inverses reliably", "None; N/A", "No",
     "Proof and multi-step procedure belong to videos, worked examples and guided practice. Reversibility of a matrix as a "
     "deformation can be served by the unit square tool of the chapter on matrices (Gate C11)."),
    ("4.6 Consistent and inconsistent systems (pp. 93 to 94)", "Medium",
     "See the three possibilities and their link to the determinant",
     "Turn and slide a line, record counts, then open the determinant graph; Cat. 4", "Yes (Tool 5)",
     "Dynamic behaviour near a zero determinant, the misconception that it always means no solution, and linked lines, "
     "matrix and graph (Gate A: 3 of 4); manipulation and counterexamples (Gate B)."),
    ("4.6.1 Matrix method for a unique solution: derivation and routine (pp. 94 to 98)", "Medium",
     "Procedural fluency", "None; N/A", "No",
     "The derivation and the routine are carried by videos, worked examples and practice; typing solutions into boxes "
     "would add nothing over paper (anti-pattern 15)."),
    ("4.6.1 Turning conditions into a system in three unknowns and judging the answer (pp. 94 to 96)", "Medium",
     "Judge whether a solved model is usable and when its conditions fail to fix it",
     "Set targets and the content of an ingredient, find unusable and non unique orders; Cat. 7", "Yes (Tool 10)",
     "Linked situation, matrix equation and graph, and the belief that a non zero determinant ends the matter (Gate A: 2 "
     "of 4); modelling under constraints and design backwards (Gate B). Three unknowns with an admissibility condition "
     "cannot be a tab of the two line plane of Tool 5 (Gate C)."),
    ("4.6.1 Singular coefficient matrix: the test with $(\\operatorname{adj} A)B$ (pp. 94 to 95)", "Medium",
     "Interpret what the product with the adjoint does and does not show",
     "Read the product at the zero of the determinant; N/A", "Merge into Tool 5",
     "The case in two unknowns lives at one setting of Tool 5 (Gate C10); the general caution in three unknowns is an "
     "algebraic example on the card."),
    ("Miscellaneous examples and exercise (pp. 98 to 100)", "Medium",
     "Choose a method", "None; N/A", "No",
     "Mixed procedural and proof questions; worked solutions and independent practice serve them (Gate B fails)."),
    ("Summary and historical note (pp. 101 to 103)", "Low",
     "Consolidation", "None; N/A", "No",
     "Reference reading (Gate A: 0 of 4 factors)."),
]
