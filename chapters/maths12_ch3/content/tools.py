# -*- coding: utf-8 -*-
"""Class 12, Chapter 3 (Matrices): the interactive tools, written to the Interactive Math Tool Design Framework.

Three tools, as the framework's own worked example for this chapter allocates them (the plan also keeps its eight
earlier tools, so each of these sits on a card that has no other tool; see HOME below):
  T01  Matrix multiplication, compatibility and non-commutativity   (Cat. 11, UI 3, Predict -> Experiment -> Observe -> Explain)
  T02  Transpose, reversal law and the symmetric and skew split     (Cat. 10, UI 3, Explore -> Investigate -> Challenge)
  T03  Invertible matrices on the unit square                       (Cat. 5,  UI 2, Construct -> Test -> Compare -> Refine)
Sections 3.1 to 3.3 and entry-wise addition and scalar multiples get no tool in the framework's allocation (see TRIAGE).
HOME: T01 'When Are Both AB and BA Defined?' (M4), T02 'Why the Order Reverses in a Product' (M5), T03 'Invertible Matrices
and the Inverse' (M6).

Every matrix that appears in a field is written once in MAT and put into the text by its @@name@@ token, so the
numbers in the prose cannot drift from the numbers that were checked.
"""
from dsl import tool


def bm(*rows):
    return r"\begin{bmatrix}" + r"\\".join(" & ".join(str(x) for x in row) for row in rows) + r"\end{bmatrix}"


# Slate #94A3B8 is only 2.56:1 on white and the cobalt, magenta, teal and amber tokens are under 3.6:1 on the dark canvas
# (checked), so every tool carries this sentence in its contrast guardrail.
CONTRAST = (r"Slate #94A3B8 reaches only 2.56:1 on white, so it is used only for the grid, dividers, the lattice and purely "
            r"decorative ghost outlines; whatever carries information in slate (ghost digits, the target square, ticks, guides) is "
            r"drawn in dark slate #475569 (7.58:1 on white). Dark mode (canvas #0F172A, rail #1E293B) swaps the tokens for "
            r"cobalt #60A5FA, magenta #F472B6, teal #2DD4BF, amber #FBBF24 and slate #94A3B8, each at least 5.5:1 against the "
            r"canvas and the rail, and dark slate becomes #CBD5E1.")


H = r"\frac{1}{2}"
MAT = dict(
    # T01: default pair of the Predict tab and its products
    T01A=bm([2, 1], [-2, 1]), T01B=bm([1, 2], [3, 2]),
    # T01: the given matrix of the commuting task
    T01P=bm([2, -1], [2, 1]),
    # T01: contrast cases of the Observe tab
    C2A=bm([3, 1, 3], [0, 1, 1]), C2B=bm([1, -1], [1, 2], [0, 1]),
    C3B=bm([1, 2], [3, 1]),
    D1=bm([4, 0], [0, -2]), D2=bm([-3, 0], [0, 5]),
    # T02: defaults of the tabs
    T02A1=bm([3, -2, 5], [1, 4, -6]),
    T02A2=bm([2, 1], [2, 3]), T02B2=bm([1, -2], [1, 1]),
    T02A3=bm([3, 2], [-1, 5]), T02A33=bm([4, -2, 6], [8, 1, -3], [0, 5, 7]),
    # T02: the further cases that New Case steps through
    T02F2=bm([2, 5], [-3, 1], [4, -6]), T02F3=bm([1, -4, 2], [0, 5, -3], [6, -2, 7]),
    T02R2A=bm([1, 0, 2], [-1, 3, 1]), T02R2B=bm([2, 1], [0, -1], [3, 2]),
    T02R3A=bm([3, 1], [0, 2]), T02R3B=bm([1, 3], [2, -1]), T02S3=bm([0, 6], [-2, 1]),
    # T02: the given symmetric part of the synthesis task
    T02PT=bm([2, 1, -3], [1, 4, 2], [-3, 2, 5]),
    # T03: the three shapes and the matrix of the canonical task
    T03A1=bm([2, -1], [3, -1]), T03A2=bm([1, -1], [1, 1]), T03A3=bm([3, -3], [1, -1]),
    T03AC=bm([2, -1], [1, -1]),
    T03I=bm([1, 0], [0, 1]),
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


# =====================================================================================================================
# T01  Matrix multiplication, compatibility and non-commutativity
# =====================================================================================================================
T01 = tool(
    tid="M12-CH03-T01",
    name="Matrix Multiplication Comparison Lab",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 3: Matrices",
    reference="section 3.4.5, pages 50 to 54",
    concept=r"The product $AB$ set beside the product $BA$ of the same two matrices: when each product exists, which "
            r"row and column make each entry, and why the two products need not agree.",
    category="Cat. 11: Comparison & Analysis Tool",
    ui_pattern="UI 3: Algebraic Manipulation Interface",
    objective=r"Compare the products $AB$ and $BA$ of matrices of the student's own choosing, construct pairs for which they "
              r"differ, agree or are zero, and trace any entry of a product to the one row and one column that make it.",
    experience=r"The student predicts, then sees the products $AB$ and $BA$ of the same two matrices side by side, and finds "
               r"that swapping the order sends different rows to meet different columns. Hovering any product entry shows "
               r"the single row and the single column behind it, so a difference between $AB$ and $BA$ is traced to one "
               r"dot product. Building pairs of their own, the student finds that the two products can differ in order, "
               r"differ in entries, agree, or be the zero matrix.",
    initial_screen=(
        r"Tab 1 (Predict) is open in light mode on a 1280 by 720 reference screen. A tab bar across the top reads Predict, "
        r"Experiment, Observe, Explain, with Undo and Reset at its right end. Below it the workspace is a 50/50 split with a "
        r"thin slate (#94A3B8) divider. "
        r"Left half, headed $AB$: the grid $A = @@T01A@@$ in a solid cobalt (#1D4ED8) frame, the grid $B = @@T01B@@$ in a dashed "
        r"teal (#0F766E) frame, an equals sign, and an empty frame of order $2 \times 2$ for $AB$. "
        r"Right half, headed $BA$: read-only mirror copies of $B$ and then $A$ in the same frames, an equals sign, and an empty "
        r"frame of order $2 \times 2$ for $BA$. "
        r"Both orders are $2 \times 2$ and no entry of either product is visible. Under the split sit the one-line prompt, "
        r"the prediction switch with the two choices $AB = BA$ and $AB \neq BA$ (neither chosen), the Lock prediction "
        r"button (disabled) and a one-line feedback strip, written 'the strip' below, which is empty. The two grids are "
        r"shown read-only. Tabs 2 to 4 are visible but locked; Tabs 2 and 3 open when the prediction is locked, and Tab 4 opens "
        r"then or at once when the tool is launched from the card 'A Zero Product Without a Zero Factor'. Each tab shows only its "
        r"own controls: the order steppers first appear in Tab 2 and the contrast cases in Tab 3. A separate breakdown strip "
        r"under the left half is hidden."),
    objects=[
        ("Entry grid of A", "editable matrix grid, cobalt solid frame",
         r"Order from $1 \times 1$ to $3 \times 3$ set by the order steppers. Every entry is an integer from $-9$ to $9$, "
         r"step $1$, typed or changed with the up and down keys. Default order $2 \times 2$ with $A = @@T01A@@$. Read-only in "
         r"Predict and Observe; editable in Experiment and, where a challenge tier allows, in Explain."),
        ("Entry grid of B", "editable matrix grid, teal dashed frame",
         r"Same ranges as $A$. Default order $2 \times 2$ with $B = @@T01B@@$. Read-only in Predict and Observe; editable in "
         r"Experiment and, where a challenge tier allows, in Explain. The copies of $B$ and $A$ in the right half follow these two "
         r"grids and cannot be edited."),
        ("Order steppers", "four steppers",
         r"Rows of $A$, columns of $A$, rows of $B$, columns of $B$; each from $1$ to $3$ in steps of $1$; defaults $2, 2, 2, 2$."),
        ("Product entry hover or tap", "pointer, touch or keyboard focus on one product entry",
         r"Any entry of $AB$ or $BA$. Selects position $(i, k)$ and opens the breakdown strip. One position is selected at a time."),
        ("Prediction switch", "two-way segmented choice",
         r"$AB = BA$ or $AB \neq BA$. Nothing is selected on load. Available only in Tab 1."),
        ("Lock prediction button", "solid primary button",
         r"Enabled once a choice is selected. One press commits the choice, reveals the two products and unlocks Tabs 2 and 3, "
         r"and Tab 4 if it is not already open."),
        ("Contrast cases", "four segmented preset chips",
         r"Case 1 Same order: the default pair. Case 2 Different orders: $A = @@C2A@@$ with $B = @@C2B@@$. Case 3 One product "
         r"only: the same $A$ with $B = @@C3B@@$. Case 4 Diagonal pair: $A = @@D1@@$ with $B = @@D2@@$. A chip replaces both "
         r"matrices and all four orders at once."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3 of the Explain tab. Tier 2 is selected when the tab is first opened from the home card, tier 1 "
         r"when it is opened from the card on zero products. A tier already completed shows the word done beside its number."),
        ("Test button", "solid primary button",
         r"Available only in Explain. Checks the committed matrices against the condition of the chosen tier."),
    ],
    representations=["entry grids of $A$ and $B$",
                     "the two product grids side by side, with difference marks",
                     "dot-product breakdown strip for the selected entry"],
    actions=[
        r"Choose $AB = BA$ or $AB \neq BA$ and press Lock prediction.",
        r"Type integers into the entry grids of $A$ and $B$, or change them with the up and down keys.",
        r"Press any of the four order steppers.",
        r"Hover, tap or focus an entry of $AB$ or $BA$ and read the row and column behind it.",
        r"Load a contrast case.",
        r"Pick a challenge tier, build the matrices and press Test.",
    ],
    behaviour=[
        r"Entry cells take the digits $0$ to $9$ with an optional leading minus sign. A value outside $-9$ to $9$, a non-integer such "
        r"as $1.5$ or $1/2$, or an empty cell is rejected when the cell loses focus: the cell returns to its last valid value and its "
        r"frame shows an amber dashed outline until the next edit, beside the note 'Use an integer from $-9$ to $9$'.",
        r"The up and down keys change the focused entry by $1$ and stop at $-9$ and $9$.",
        r"Each order stepper runs from $1$ to $3$ in steps of $1$ and is disabled at its limits. Entries that stay inside the new "
        r"order keep their values, new entries start at $0$, and removed entries come back with Undo. The row of four steppers "
        r"counts as one control, as does each entry grid.",
        r"While the prediction is not locked, the two grids are read-only, Tabs 2 and 3 are locked (Tab 4 too, unless the tool was "
        r"launched from the card 'A Zero Product Without a Zero Factor') and the product frames show only their orders.",
        r"Launch and session. From the home card the tool opens on Tab 1. The prediction lock, the tier marks and the loaded case "
        r"belong to the student's session: opening the tool again from another card keeps them. In Experiment, Observe and Explain a "
        r"collapsed hint drawer opens on request, and in Explain the stuck trigger of the feedback list also offers it, never "
        r"automatically in the other tabs. Predict has no hints, because no product is visible there.",
        r"Hover has no delay. On touch, a tap selects a product entry, a second tap on the same entry clears it, and a tap on "
        r"another entry moves the selection. With the keyboard the arrow keys move the selection between product entries, Enter "
        r"selects and Escape clears. The selection survives edits when its position still exists, and clears otherwise.",
        r"A contrast case replaces both matrices and all four orders in a single Undo step. In Observe the grids show the loaded case "
        r"and are read-only; Experiment shows the same case and makes it editable.",
        r"In Explain tier 1 the orders are locked at $2 \times 2$ for both matrices and every entry of both grids starts at $0$. In "
        r"tier 2 the grid of $A$ holds the given matrix $P = @@T01P@@$ and is locked, and the grid of $B$ is editable at $2 \times 2$ "
        r"with every entry starting at $0$. In tier 3 the orders are locked at $1 \times 3$ for $A$ and $3 \times 1$ for $B$ and "
        r"every entry starts at $0$. Tier 2 is open when the tool is launched from the home card. Tiers 1 and 3 build zero products, "
        r"so they stay locked, with the words 'opens from the card on zero products', until the tool is launched from the card "
        r"'A Zero Product Without a Zero Factor' or tier 2 is done; launched from that card, Explain opens on tier 1. The tier "
        r"chips of a locked tier cannot be selected.",
        r"Test is the only action that checks a challenge. It is enabled whenever the editable grids hold values, is never disabled "
        r"by an earlier failed Test, and has no attempt limit. The matrices stay editable after Test.",
        r"All values are exact integers. The tool never rounds, never uses floating point and never shows a decimal.",
    ],
    rules=[
        r"Orders: $A$ is $m \times n$ and $B$ is $p \times q$, with every number from $1$ to $3$. $AB$ is defined exactly when "
        r"$n = p$; it is then $m \times q$ with $(AB)_{ik} = \sum_{j=1}^{n} a_{ij}b_{jk}$. $BA$ is defined exactly when $q = m$; it is "
        r"then $p \times n$ with $(BA)_{ik} = \sum_{j=1}^{q} b_{ij}a_{jk}$.",
        r"Both products are defined exactly when $p = n$ and $q = m$, that is when $A$ is $m \times n$ and $B$ is $n \times m$. Then "
        r"$AB$ is $m \times m$ and $BA$ is $n \times n$, so the two orders agree exactly when $m = n$.",
        r"Largest possible product entry: three terms of at most $9 \times 9$, so every product entry has absolute value at most $243$.",
        r"The pair is always in exactly one state, which the strip names from the moment the prediction is locked: (a) both defined, same order, every entry equal; "
        r"(b) both defined, same order, $d$ positions differ, with $d$ from $1$ to $9$; (c) both defined, different orders, so never "
        r"equal and no entry comparison is drawn; (d) exactly one product defined; (e) neither defined. The two products are called "
        r"equal only in state (a).",
        r"Unpaired inner numbers. If $n \neq p$, the panel $AB$ is dimmed to 40% opacity and reads '$AB$ is not defined: $A$ has $n$ "
        r"columns, $B$ has $p$ rows'. If $n > p$ the last $n - p$ entries of every row of $A$ get a dashed amber (#B45309) outline "
        r"and the tag 'no partner'; if $n < p$ the last $p - n$ entries of every column of $B$ get them. The same rule applies to "
        r"$BA$ with $q$ and $m$: the last entries of the rows of $B$ or of the columns of $A$ are tagged.",
        r"Row and column behind an entry. For position $(i, k)$ of $AB$ the tool outlines row $i$ of $A$ and column $k$ of $B$; for "
        r"position $(i, k)$ of $BA$ it outlines row $i$ of $B$ and column $k$ of $A$. Position $(i, k)$ is outlined in both products "
        r"when it exists in both, so one selection shows two different dot products.",
        r"Zero product. If $AB$ is defined and every entry is $0$ the panel reads '$AB = O$'. If in addition $A$ and $B$ each have a "
        r"non-zero entry, an amber callout reads 'neither factor is $O$'. The same rule applies to $BA$.",
        r"Commuting. In state (a) an amber label '$AB = BA$' is shown. If $A$ or $B$ is a scalar matrix $kI$ (this includes $O$ and "
        r"$I$) the label also carries the word 'trivial'. Two $1 \times 1$ matrices always give state (a).",
        r"The prediction is made only for the locked default pair, where both products are defined with the same order. The choice "
        r"$AB = BA$ is true only in state (a); the choice $AB \neq BA$ is true in every other state.",
    ],
    visual_response=[
        (r"Presses Lock prediction",
         r"Over 200 ms both product frames fill with their entries. The feedback strip names the state of the pair, for the default pair 'The "
         r"products differ in 4 of 4 positions'. Each position where the entries differ gets a magenta (#BE185D) fill at 20% opacity "
         r"and a not-equal glyph in its top right corner."),
        (r"Hovers, taps or focuses entry $(i, k)$ of $AB$ or $BA$",
         r"Row $i$ of $A$ gets a solid cobalt outline and column $k$ of $B$ a dashed teal outline in the left half; in the right half "
         r"row $i$ of $B$ gets a dashed teal outline and column $k$ of $A$ a solid cobalt outline, each matrix keeping its own style. "
         r"The selected entry gets a 2 px dark frame. The breakdown "
         r"strip prints both dot products with the numbers put in, for position $(1, 1)$ of the default pair "
         r"'$(AB)_{11} = 2(1) + 1(3) = 5$' and '$(BA)_{11} = 1(2) + 2(-2) = -2$', in tabular numerals."),
        (r"Edits an entry of $A$ or $B$",
         r"The edited cell flashes its frame colour for 150 ms. Both products recompute in the same frame. Every product entry that "
         r"changed shows its previous value as a small dark slate (#475569) ghost digit above the new value for 1 s."),
        (r"Changes an order so that the inner numbers differ",
         r"The grid resizes at once. The affected product panel dims to 40% opacity and shows the not-defined text, and the unpaired "
         r"entries or the $n$ and $p$ counts are outlined with the 'no partner' tags of rule 5. The other product panel stays live."),
        (r"Reaches state (a), that is $AB = BA$",
         r"The amber label '$AB = BA$' appears between the two halves and every difference mark disappears in the same frame. The "
         r"prompt line becomes 'Change one entry of $B$ and watch what happens.'"),
        (r"Reaches $AB = O$ or $BA = O$",
         r"The zero panel reads '$AB = O$' in amber; if both factors have a non-zero entry the callout 'neither factor is $O$' "
         r"appears and the other product is outlined so that it can be compared."),
        (r"Loads a contrast case",
         r"Both grids, all four steppers and both halves update in one frame. For a case with different orders the two product frames "
         r"have different sizes and carry the text 'different orders'. For case 4 the amber label '$AB = BA$' appears."),
        (r"Presses Test in Explain",
         r"Both products are shown with the entries that break the condition of the chosen tier outlined by a dashed magenta frame, "
         r"their breakdowns listed in the breakdown strip, and each satisfied condition marked by a teal tick followed by its words: "
         r"tier 1 'AB is the zero matrix', 'A is not zero', 'B is not zero'; tier 2 'PB = BP', 'B has an off-diagonal entry', 'B is "
         r"not a multiple of P'; tier 3 'A is not zero', 'B is not zero', 'AB = [0]'."),
    ],
    feedback=[
        (r"Parameter change: edits an entry or an order",
         r"Immediate. Both products update within 150 ms, changed entries keep a ghost of the old value for 1 s, and every position "
         r"where $AB$ and $BA$ differ carries a magenta mark with a not-equal glyph."),
        (r"Prediction locked",
         r"The products appear and the feedback strip states the facts of the pair, never 'wrong'. If the choice was $AB = BA$: 'You predicted "
         r"$AB = BA$. The products differ in 4 of 4 positions. Hover one to see which row met which column.' If the choice was "
         r"$AB \neq BA$: 'Your prediction holds for this pair. Now try pairs of your own.'"),
        (r"Correct move: a pair that meets a challenge condition",
         r"Delayed until Test. The condition is confirmed by a teal tick with its words and one line of consolidation chosen by tier. "
         r"Tier 1: '$AB = O$ with a non-zero $A$ and a non-zero $B$: each entry adds the products of a row of $A$ with a column of $B$, "
         r"and these products can cancel although no factor is $0$.' Tier 2: '$PB = BP$ although $B$ is not a number multiple of $P$' "
         r"followed by the student's product matrix. Tier 3: '$AB$ is $1 \times 1$ and $BA$ is $3 \times 3$: the two products do not "
         r"even have the same order.' The tool then shows $BA$ (or $PB$ beside $BP$) for the same pair."),
        (r"Incorrect move: a pair that does not meet the condition",
         r"Delayed until Test. The actual products of the student's matrices are shown, every entry that breaks the condition is "
         r"outlined with its breakdown, and the matrices stay editable. For tier 1 the non-zero entries of $AB$ are outlined; for tier "
         r"2 the positions where $PB$ and $BP$ differ are outlined with both dot products; for tier 3 the three products of the dot "
         r"product are listed beside their sum. The feedback strip never says 'wrong'."),
        (r"Invalid build: orders whose inner numbers differ, or an entry outside $-9$ to $9$",
         r"The product panel dims and names the unpaired inner numbers, or the cell returns to its last valid value with the amber "
         r"dashed flash and the note of the behaviour rules. No error dialog opens and nothing is cleared."),
        (r"Relationship reached: $AB = BA$, $AB = O$, or products of different orders",
         r"Subtle snap (150 ms) and a one-line callout in the feedback strip: '$AB = BA$ for this pair' with the word 'trivial' when a factor "
         r"is scalar; '$AB = O$, yet neither factor is $O$'; or '$AB$ is $m \times m$ but $BA$ is $n \times n$, so they cannot be "
         r"equal'."),
        (r"Pattern discovered: three different pairs in state (b) or (c) in Experiment, each counted once the student has hovered "
         r"or focused one of its product entries",
         r"The feedback strip asks once, without answering: 'Can you build a pair with a non-zero off-diagonal entry in each matrix for "
         r"which $AB = BA$?'"),
        (r"Stuck: three Tests that fail, or 45 s without a change in Explain",
         r"The three hint tiers of the hint ladder are offered one at a time. In Experiment and Observe the ladder is opened from the "
         r"hint drawer, never automatically."),
        (r"Timing",
         r"Immediate in Predict (after the lock), Experiment and Observe. Delayed in Explain: nothing is checked until Test is pressed, "
         r"and each Test shows the consequence of the matrices the student committed."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse of the relevant feature, then a steady 2 px outline until the next student "
        r"action; it never names a fix). In Experiment and Observe: "
        r"the first position, in row order, where $AB$ and $BA$ differ; when the products have different orders or one is not "
        r"defined, the two orders or the unpaired inner numbers instead; when $AB = BA$, the amber label. In Explain, challenge tier 1: the non-zero entries of $AB$. "
        r"Challenge tier 2: the positions where $PB$ and $BP$ differ. Challenge tier 3: the three products of the dot product in the "
        r"breakdown strip.",
        r"Tier 2, conceptual nudge (a question). Experiment: 'Which row and column made this entry of $AB$, and which row and column "
        r"made the same position of $BA$?' Challenge tier 1: 'What must a row of $A$ do against a column of $B$ for the products to add to "
        r"$0$?' Challenge tier 2: 'Which two entries must agree in each position, and how many unknown entries does that leave in $B$?' "
        r"Challenge tier 3: 'How can three products add to $0$ without every product being $0$?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Experiment: the top left entry of $AB$ and of $BA$ are written out "
        r"with the student's numbers, one line each (for a product that is not defined, the unpaired inner numbers are written "
        r"out instead). Challenge tier 1: the top left entry of $AB$ is written as $a_{11}b_{11} + a_{12}b_{21}$ with the student's "
        r"numbers and the student changes the numbers of that row and column until it is $0$. Challenge tier 2: the top left entries "
        r"of $PB$ and $BP$ are written in terms of $b_{11}, b_{12}, b_{21}, b_{22}$ and set equal, and the student solves. Challenge "
        r"tier 3: $AB$ is written as $a_1b_1 + a_2b_2 + a_3b_3$ with the first two products worked out from the student's numbers; "
        r"the student chooses $a_3$ and $b_3$ so that the third product cancels their sum, and if no integers from $-9$ to $9$ do, "
        r"changes $a_1$ or $b_1$ first.",
    ],
    flow="Predict -> Experiment -> Observe -> Explain",
    phases=[
        dict(name="Tab 1 Predict",
             purpose=r"Commit to a prediction about $AB$ and $BA$ before any product is shown.",
             prompt=r"Predict whether $AB$ equals $BA$, then lock your answer.",
             controls=["Prediction switch", "Lock prediction button"], feedback="immediate"),
        dict(name="Tab 2 Experiment",
             purpose=r"Edit entries and orders freely and watch both products and the unpaired inner numbers.",
             prompt="Change entries and orders, then hover any product entry.",
             controls=["Entry grid of A", "Entry grid of B", "Order steppers", "Product entry hover or tap"],
             feedback="immediate"),
        dict(name="Tab 3 Observe",
             purpose=r"Compare four curated cases and read the row and column behind each entry.",
             prompt="Load each case, then hover entries to see which row and column made them.",
             controls=["Contrast cases", "Product entry hover or tap"], feedback="immediate"),
        dict(name="Tab 4 Explain",
             purpose=r"Construct matrices that meet a condition, press Test, and explain the result from the entry breakdowns.",
             prompt="Choose a tier, build the matrices, press Test, then read the breakdowns.",
             controls=["Challenge selector", "Entry grid of A", "Entry grid of B", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Build two non-zero $2 \times 2$ matrices $A$ and $B$ with $AB = O$.",
         r"Orders are locked at $2 \times 2$. Accepted at Test exactly when $A$ has at least one non-zero entry, $B$ has at least one "
         r"non-zero entry and all four entries of $AB$ are $0$. The tool then shows $BA$ and passes no judgement on it. Many pairs "
         r"qualify and none is shown. If $AB = O$ but $A$ or $B$ is the zero matrix, that factor is outlined in dashed magenta with the words 'A is the zero matrix' "
         r"or 'B is the zero matrix'. Otherwise each non-zero entry of $AB$ is outlined with its breakdown."),
        ("Boundary or misconception",
         r"With $P = @@T01P@@$ locked as $A$, build a $2 \times 2$ matrix $B$ with $PB = BP$ that has a non-zero entry off its "
         r"diagonal and is not a number multiple of $P$.",
         r"Accepted at Test exactly when all four entries of $PB$ and $BP$ agree, $b_{12} \neq 0$ or $b_{21} \neq 0$, and $B \neq kP$ "
         r"for every number $k$ (this excludes $B = O$, $B = P$ and $B = 2P$). Entries are integers from $-9$ to $9$. For this $P$ "
         r"the accepted matrices are exactly $pP + qI$ with $p$ and $q$ non-zero integers and every entry in range; there are 124 "
         r"of them. If $PB = BP$ but $B$ is diagonal, or $B$ is a number multiple of $P$ (including $B = O$ and $B = P$), the tool says "
         r"'B is diagonal' or 'B is a number multiple of P', in dashed magenta. Otherwise the positions where $PB$ and $BP$ differ are "
         r"outlined in magenta with both breakdowns."),
        ("Inverse or synthesis",
         r"With $A$ of order $1 \times 3$ and $B$ of order $3 \times 1$, build non-zero $A$ and $B$ with $AB = [0]$, then read $BA$.",
         r"Orders are locked. Accepted at Test exactly when $A$ has a non-zero entry, $B$ has a non-zero entry and the single entry of "
         r"$AB$ is $0$. The tool then shows $BA$ of order $3 \times 3$ with all nine breakdowns available. If $AB = [0]$ but "
         r"$A$ or $B$ is the zero matrix, that factor is outlined in dashed magenta with the words 'A is the zero matrix' or 'B is the "
         r"zero matrix'. Otherwise the three products of the dot product are listed beside their sum."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the last pair the student tested. It shows $A$, $B$, $AB$ and $BA$ as grids with "
        r"their orders written beneath, and fills these lines from the pair: whether each product is defined and what its order is; "
        r"the number of positions where $AB$ and $BA$ differ (when both are defined with the same order; otherwise the two orders); and, if reached, the lines '$AB = BA$ for this pair' or '$AB = O$ while "
        r"neither $A$ nor $B$ is $O$'. It closes with two sentences: matrix multiplication is not commutative, so the order of the "
        r"factors must be kept; and a zero product does not force a zero factor. If no Test was pressed, the card uses the pair on "
        r"screen. Exit actions: Open sandbox (Experiment with the last pair loaded) and Next practice problem."),
    reset=(
        r"Undo is its own button (and Control+Z); Reset is a second button that opens a menu of Reset View, Reset Phase and New Case. "
        r"Undo reverses the last single edit, that is one entry, one stepper press, one contrast case or one Test result, up to 30 "
        r"steps; the prediction lock cannot be undone. Reset View clears the selection and the breakdown strip and keeps all entries. "
        r"Reset Phase returns the current tab to its start: it is disabled in Predict once the prediction is locked, because a "
        r"prediction made after the products were seen would not be one; Experiment restores the default pair and orders; Observe returns to case 1; Explain sets every editable entry of the chosen tier to $0$. "
        r"New Case loads the next contrast case in Observe (after case 4, case 1) or the next unlocked tier in Explain (after the "
        r"last, the first), and is disabled in Predict and Experiment. Tiers marked done stay done through every "
        r"reset; only a full reload clears them."),
    constraints=[
        r"Colour tokens: $A$ and its frame cobalt #1D4ED8 (solid frame); $B$ and its frame teal #0F766E (dashed frame); positions "
        r"where $AB$ and $BA$ differ magenta #BE185D with a not-equal glyph; unpaired inner numbers and the commuting label amber "
        r"#B45309; the divider slate #94A3B8; guides and ghost digits dark slate #475569. State is never shown by colour alone: each colour comes with a frame style, "
        r"a glyph or a text label.",
        r"Contrast at least 4.5:1 for text and 3:1 for frames and glyphs. Light mode default; optional dark mode. " + CONTRAST,
        r"All maths is typeset with KaTeX. Every grid and the breakdown strip use tabular numerals so that changing entries never "
        r"shift the layout.",
        r"At most 4 primary controls are visible in any tab; an entry grid or the row of four steppers counts as one control. The workspace takes at least 65% of the viewport. There are no more than "
        r"3 linked representations on screen at once. The tool has no coordinate plane, so no aspect-ratio rule applies.",
        r"Touch targets at least 44 by 44 px; each grid cell at least 48 px wide. Full keyboard operation: Tab moves between the grids "
        r"and the controls, arrow keys move inside a grid or between product entries, digits and the minus key edit, Enter selects, "
        r"Escape clears, Control+Z undoes.",
        r"Animation is only functional and lasts 150 to 250 ms. The tool is silent, never autoplays, loads in under 1.5 s and has no "
        r"points, streaks or scores; amber labels are statements of state.",
        r"Undo and Reset are visible in every tab. No instruction paragraph is shown: each tab has one prompt of at most 15 words.",
    ],
    minutes=12,
    also_used_on=["A Zero Product Without a Zero Factor"],
)


# =====================================================================================================================
# T02  Transpose, reversal law and the symmetric and skew split
# =====================================================================================================================
T02 = tool(
    tid="M12-CH03-T02",
    name="Transpose, Reversal and Symmetric Split",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 3: Matrices",
    reference="sections 3.5, 3.5.1 and 3.6, pages 61 to 66",
    concept=r"Reflection of a matrix across its main diagonal, which is the transpose, and what that one reflection does to a "
            r"product and to the two halves of a square matrix.",
    category="Cat. 10: Proof Exploration Tool",
    ui_pattern="UI 3: Algebraic Manipulation Interface",
    objective=r"Decompose a square matrix into a symmetric part and a skew symmetric part, having built the transpose of a "
              r"matrix entry by entry and tested $(AB)'$ against $B'A'$ and $A'B'$.",
    experience=r"Each entry of a matrix is dragged across the diagonal to its mirror place, so the student sees the order turn from "
               r"$m \times n$ into $n \times m$ and a second flip bring the matrix back. A counterexample test sets $(AB)'$ against "
               r"$B'A'$ and against $A'B'$ and shows which of the two survives pair after pair. In a square matrix every mirror pair "
               r"of entries has to be shared between a part that equals its own transpose and a part that equals minus its own "
               r"transpose, and the student finds how a pair must be shared for the two parts to add back to the matrix.",
    initial_screen=(
        r"Tab 1 (Flip) is open in light mode on a 1280 by 720 reference screen. A tab bar reads Flip, Reversal, Split, Challenge, "
        r"with Undo and Reset at its right end. The canvas is the left 65%: the grid $A = @@T02A1@@$ in a solid cobalt (#1D4ED8) "
        r"frame, with row numbers $1$ and $2$ down its left edge and column numbers $1$ to $3$ above it; every entry is a chip that "
        r"carries its value and a small tag $a_{ij}$. To its right, headed $A'$, sits a fixed $3 \times 3$ lattice of empty dotted "
        r"slate (#94A3B8) cells with row and column numbers $1$ to $3$, no entries, no bracket and no diagonal line, and the line "
        r"'order of $A'$: not yet known'. The right 35% is the justification rail with the heading 'Where does $a_{ij}$ go?' and no "
        r"lines yet. The Flip again button is visible and disabled. A one-line feedback strip, written 'the strip' below, runs under the canvas and "
        r"is empty. "
        r"The other tabs open with these defaults. Reversal: $A = @@T02A2@@$ and $B = @@T02B2@@$, with the three result panels "
        r"$(AB)'$, $B'A'$ and $A'B'$ showing only their orders. Split: order $2$ is chosen and $A = @@T02A3@@$ (the order choice $3$ loads $A = @@T02A33@@$), with empty grids $P$ and $Q$ "
        r"and the Auto split switch off. Challenge: tier 1, with every editable entry $0$. Each tab keeps its own matrices; none is "
        r"carried from one tab to another."),
    objects=[
        ("Matrix A", "editable matrix grid, cobalt solid frame",
         r"Tabs 1, 2 and Challenge: order from $1 \times 1$ to $3 \times 3$ by two steppers (rows, columns). Split: square only, a "
         r"two-way choice of order $2$ or $3$. Every entry an integer from $-9$ to $9$, step $1$, typed or changed with the up and "
         r"down keys. Defaults: Flip $A = @@T02A1@@$; Reversal $A = @@T02A2@@$; Split $A = @@T02A3@@$ (order $2$) and "
         r"$A = @@T02A33@@$ (order $3$). Changing an entry or an order clears the work done in the current tab, except that with Auto split on $P$ and $Q$ follow $A$. "
         r"New entries created by a larger order start at $0$."),
        ("Entry chips of A", "draggable chips, Tab 1",
         r"One chip for each entry of $A$, showing its value and its tag $a_{ij}$. A press that moves lifts the chip; a click or tap "
         r"without movement puts the cursor in its value for typing. A chip is dragged onto a cell of the fixed "
         r"$3 \times 3$ lattice of $A'$. The drop target is the lattice cell whose centre is nearest the pointer, within 24 px of that centre; a drop farther away "
         r"returns the chip. Keyboard: Tab reaches a chip, Enter lifts it, the arrow keys move it over the lattice, Enter drops it "
         r"and Escape returns it."),
        ("Flip again button", "outlined secondary button, Tab 1",
         r"Enabled only when every entry of $A$ has been placed correctly. One press reflects the finished $A'$ across the "
         r"diagonal into a third grid $(A')'$ to its right."),
        ("Matrix B", "editable matrix grid, teal dashed frame",
         r"Reversal and Challenge. Order from $1 \times 1$ to $3 \times 3$ by two steppers, integer entries from $-9$ to $9$. "
         r"Default in Reversal $B = @@T02B2@@$."),
        ("Candidate selector", "four-way segmented choice, Tab 2",
         r"$B'A'$, $A'B'$, both, neither. Nothing is selected on load. A choice must be made before Test is enabled."),
        ("Test button", "solid primary button, Tab 2 and Challenge",
         r"Reversal: fills the three result panels and compares them with $(AB)'$. Challenge: checks the committed matrices "
         r"against the condition of the chosen tier. Disabled in Reversal while $AB$ is not defined."),
        ("Symmetric part grid P", "mirror-tied editable grid, teal solid frame, Tab 3",
         r"Same order as $A$. Typing a value into an off-diagonal cell $(i, j)$ writes the same value into cell $(j, i)$; the "
         r"diagonal cells are free. Entries are exact numbers: integers, fractions $p/q$ with $q \neq 0$, or terminating decimals, "
         r"of absolute value at most $9$. Empty on load; an empty cell counts as $0$ in the sum grid $P + Q$, but the test $P + Q = A$ "
         r"is ticked only when no cell of $P$ and no off-diagonal cell of $Q$ is empty."),
        ("Skew part grid Q", "mirror-tied editable grid, magenta solid frame, Tab 3",
         r"Same order as $A$. Typing a value $v$ into cell $(i, j)$ with $i \neq j$ writes $-v$ into cell $(j, i)$; the diagonal "
         r"cells are locked at $0$ and carry a lock glyph. Entries as for $P$. Empty on load apart from the locked diagonal."),
        ("Auto split toggle", "switch, Tab 3",
         r"Locked off until the student's own $P$ and $Q$ satisfy $P + Q = A$ for a matrix on screen; once unlocked it stays unlocked "
         r"for the rest of the session. When on, $P$ and $Q$ are "
         r"replaced at once by the exact matrices $\tfrac{1}{2}(A + A')$ and $\tfrac{1}{2}(A - A')$ and follow every later edit of "
         r"$A$ without typing. Off on load."),
        ("Challenge selector", "three segmented chips, Challenge tab",
         r"Tier 1, Tier 2, Tier 3. A completed tier shows the word done."),
    ],
    representations=["matrix grids with the main diagonal and the mirror pairs marked",
                     "justification rail with the entry rule written out for the selected entry or pair"],
    actions=[
        r"Drag an entry chip of $A$ to the lattice cell of $A'$ where it belongs, or lift and drop it with the keyboard.",
        r"Press Flip again once $A'$ is complete.",
        r"Type integers into $A$ and $B$ and set their orders.",
        r"Choose a candidate and press Test.",
        r"Type numbers into $P$ and $Q$, and switch on Auto split once $P + Q = A$.",
        r"Pick a challenge tier, build the matrices and press Test.",
    ],
    behaviour=[
        r"Drop rule in Flip. The chip $a_{ij}$ is accepted only on the lattice cell in row $j$, column $i$ (the cell with the same "
        r"two numbers when $i = j$). A drop on any other cell, on an occupied cell or outside the lattice returns the chip to its place "
        r"in 200 ms and leaves $A'$ unchanged. Equal values never confuse the check, because every chip carries its own tag.",
        r"While a chip is lifted, row $i$ of $A$ is outlined in solid cobalt and every lattice cell stays a dotted possible target; no "
        r"single cell is marked. A placed chip is fixed and leaves a slate ghost of its value in $A$; Undo removes the last placed chip.",
        r"The bracket of $A'$ and its order readout appear only after the last chip has been placed correctly. The order is never "
        r"shown earlier. The amber dashed diagonal appears in both $A$ and the lattice after the first correct drop.",
        r"Entry input in every grid of $A$ and $B$: digits and an optional leading minus sign. A value outside $-9$ to $9$, a "
        r"non-integer or an empty cell is rejected when the cell loses focus; the cell returns to its last valid value and flashes an "
        r"amber dashed outline that stays until the next edit. Each order stepper runs from $1$ to $3$.",
        r"Launch and unlocking. The home card 'Why the Order Reverses "
        r"in a Product' opens the tool on Reversal and the card 'Theorem 2: Splitting Any Square Matrix' on Split. Flip is always open. Reversal stays "
        r"locked until the tool is launched from its card or Flip again has been pressed; Split until it is launched from its card or "
        r"three Tests have been pressed in Reversal; Challenge until Auto split has been unlocked. These unlock flags, the tier "
        r"marks and each tab's matrices belong to the student's session: opening the tool again from another card keeps them. In "
        r"every tab a collapsed hint drawer opens on request, and the stuck trigger of the feedback list also offers it.",
        r"Case lists. Each tab keeps its own list of three cases, and New Case steps through it and returns from the third to the "
        r"first. Flip: $A = @@T02A1@@$, then $A = @@T02F2@@$, then $A = @@T02F3@@$. Reversal: the default pair of the initial screen, then $A = @@T02R2A@@$ "
        r"with $B = @@T02R2B@@$, then $A = @@T02R3A@@$ with $B = @@T02R3B@@$. Split: order $2$ with $A = @@T02A3@@$, then order $3$ with "
        r"$A = @@T02A33@@$, then order $2$ with $A = @@T02S3@@$.",
        r"Reversal: the three result panels show only their orders until Test is pressed. Test is enabled when a candidate is "
        r"selected and $AB$ is defined. After Test the panels show their entries and the comparison; any edit of $A$, $B$ or the "
        r"candidate hides the entries again, so that every Test follows a fresh commitment.",
        r"Split: $A$ is always square, because only the orders $2$ and $3$ are offered; the note 'Splitting needs a square matrix: "
        r"$A + A'$ exists only when the orders agree' sits beside the order choice.",
        r"Split: after each typed value the sum grid $P + Q$ is compared with $A$ cell by cell and the rail shows the two equations of "
        r"the selected mirror pair. The two tests $P' = P$ and $Q' = -Q$ are ticked from the start because the ties enforce them. The "
        r"test $P + Q = A$ is ticked only when no cell of $P$ and no off-diagonal cell of $Q$ is empty and all cells of the sum grid "
        r"agree with $A$.",
        r"Auto split: while on, $P$ and $Q$ are read-only. Turning it off keeps the values and unlocks them; Undo restores the "
        r"student's own values.",
        r"Challenge: tier 1 locks both orders at $2 \times 2$. Tier 2 leaves both orders free. Tier 3 shows the given symmetric part "
        r"$P = @@T02PT@@$ as a read-only grid beside a $3 \times 3$ grid for $A$ in which $a_{12} = 4$, $a_{13} = -1$ and $a_{23} = 7$ "
        r"are locked and the other six cells are editable and start at $0$. In tiers 1 and 2 every editable entry starts at $0$; tier "
        r"2 starts with $A$ and $B$ both $2 \times 2$. Test has no attempt limit and every value is exact.",
    ],
    rules=[
        r"Transpose. If $A$ is $m \times n$ then $A'$ is $n \times m$ and the entry of $A'$ in row $j$, column $i$ is $a_{ij}$. The chip "
        r"$a_{ij}$ therefore belongs in row $j$, column $i$ of $A'$. When $i = j$ the entry stays in its own cell, which is on the "
        r"main diagonal. A $1 \times 1$ matrix is its own transpose and a row matrix becomes a column matrix.",
        r"Flip again. The transpose of $A'$ is $(A')'$, of order $m \times n$, and $((A')')_{ij} = a_{ij}$ in every cell, so $(A')' = A$.",
        r"Reversal test. Let $A$ be $m \times n$ and $B$ be $p \times q$. $AB$ is defined exactly when $n = p$, and $(AB)'$ is then "
        r"$q \times m$. $B'A'$ is a product of a $q \times p$ matrix and an $n \times m$ matrix, so it is defined exactly when $p = n$ "
        r"and then has order $q \times m$: whenever $(AB)'$ exists, $B'A'$ exists with the same order. $A'B'$ is a product of an "
        r"$n \times m$ matrix and a $q \times p$ matrix, so it is defined exactly when $m = q$ and then has order $n \times p$.",
        r"Panels are compared by direct computation and never by quoting a law: two panels are called the same only when they have the "
        r"same order and every entry agrees. All entries are exact integers.",
        r"For square $A$ and $B$ of one order, $A'B'$ equals $(BA)'$, so it matches $(AB)'$ exactly when $AB = BA$. The tool states "
        r"nothing beyond what its comparison shows and never claims that $A'B'$ cannot match.",
        r"Split. For a square $A$ of order $n$, $P$ is symmetric when $p_{ij} = p_{ji}$ and $Q$ is skew symmetric when $q_{ji} = -q_{ij}$, "
        r"which forces $q_{ii} = 0$. For each pair $i < j$ the two conditions $p_{ij} + q_{ij} = a_{ij}$ and $p_{ij} - q_{ij} = a_{ji}$ "
        r"have exactly one solution, $p_{ij} = \tfrac{1}{2}(a_{ij} + a_{ji})$ and $q_{ij} = \tfrac{1}{2}(a_{ij} - a_{ji})$. On the "
        r"diagonal $p_{ii} = a_{ii}$ and $q_{ii} = 0$. So exactly one pair $(P, Q)$ gives $P + Q = A$.",
        r"Special cases. If $A$ is symmetric then $Q = O$; if $A$ is skew symmetric then $P = O$; if $A = O$ both are $O$. Each case is "
        r"shown as it comes, without comment.",
        r"Non-square input. For $A$ of order $m \times n$ with $m \neq n$ the transpose $A'$ has order $n \times m$, so $A + A'$ and "
        r"$A - A'$ are not defined and no split exists. The Split tab therefore offers only the orders $2$ and $3$ and never builds "
        r"such a sum; a non-square $A$ can be built only in Flip, Reversal and Challenge, where no sum $A + A'$ is formed.",
        r"All numbers in $P$ and $Q$ are stored as exact fractions. A typed decimal is converted to the exact fraction it names. A "
        r"denominator of $0$ is rejected like any invalid entry.",
    ],
    visual_response=[
        (r"Lifts a chip $a_{ij}$",
         r"The chip grows to 120% and shows its tag in large type; row $i$ of $A$ is outlined in solid cobalt and the other rows are "
         r"dimmed to 60%."),
        (r"Drops a chip on its correct cell",
         r"The chip crosses the diagonal in a 200 ms arc and lands in the cell, its source cell in $A$ keeps a slate ghost, and the rail "
         r"adds one line with the numbers, for the chip $a_{12} = -2$ of the default matrix 'the entry in row $1$, column $2$ goes to row $2$, column $1$'. "
         r"During the first correct drop the amber (#B45309) dashed diagonal fades in through the cells $(1,1)$, $(2,2)$, and so on up to "
         r"the smaller of $m$ and $n$, in both $A$ and the lattice. A chip with $i = j$ is dropped on its own cell and does not cross the "
         r"diagonal: it pulses amber once and the rail line reads 'stays on the diagonal'."),
        (r"Drops a chip on a wrong cell",
         r"The chip slides back in 200 ms. Row $i$ of $A$ stays outlined in cobalt. If the row of the hit cell is wrong that lattice row is "
         r"outlined in dashed magenta (#BE185D); if only the column is wrong, that lattice column is. The strip gives the rule that was "
         r"broken, as in the feedback list. The right cell is never marked."),
        (r"Places the last chip",
         r"The bracket of $A'$ is drawn around the filled cells, the readout 'order of $A'$: $n \times m$' appears with the order of $A$ "
         r"beside it, and Flip again is enabled."),
        (r"Presses Flip again",
         r"Over 200 ms $A'$ reflects across the diagonal into the grid $(A')'$ at its right. The strip reads 'order $m \times n$' and "
         r"every cell of $(A')'$ shows a slate tick when it equals the cell of $A$ in the same place."),
        (r"Presses Test in Reversal",
         r"The three panels fill with their entries and the strip repeats the student's choice in words, for example 'You chose "
         r"$B'A'$.', before it states the verdict. Each candidate cell that equals the cell of $(AB)'$ in the same place gets a teal "
         r"(#0F766E) tick and the word 'same'; each that does not gets a magenta cross and the word 'differs'; a panel of another order "
         r"is not compared cell by cell and carries 'order differs'. For the default pair $B'A'$ is same in 4 of 4 cells and $A'B'$ differs "
         r"in 4 of 4."),
        (r"Selects an entry of a Reversal panel",
         r"The rail writes the entry of $(AB)'$ as an entry of $AB$ with its sum of products, and the same entry of $B'A'$ as a sum over "
         r"the same terms with the factors in the other order; for $A'B'$ it writes the row and column that actually make it."),
        (r"Types a value into $P$ or $Q$",
         r"The tied cell takes its value at once, the sum grid $P + Q$ updates, each cell of $P + Q$ equal to the cell of $A$ gets a teal "
         r"tick and each unequal cell a magenta cross with the difference. The rail shows the two equations of the selected pair with "
         r"the student's numbers, for the default $A$ and $p_{12} = 1$, $q_{12} = 1$: '$p_{12} + q_{12} = 2$, and $a_{12} = 2$: same' "
         r"and '$p_{12} - q_{12} = 0$, and $a_{21} = -1$: differs'."),
        (r"Reaches $P + Q = A$",
         r"All cells of $P + Q$ turn teal, the three tests $P' = P$, $Q' = -Q$ and $P + Q = A$ are ticked, and the Auto split switch "
         r"unlocks with a 150 ms pulse."),
        (r"Switches Auto split on",
         r"$P$ and $Q$ fill with the exact halves and follow every edit of $A$. The rail shows the general entries filled in for the "
         r"selected pair, for the default $A$: '$p_{12} = \tfrac{1}{2}(2 + (-1)) = \tfrac{1}{2}$ and $q_{12} = \tfrac{1}{2}(2 - (-1)) = "
         r"\tfrac{3}{2}$'. A line confirms that the student's own $P$ and $Q$ are these same matrices."),
        (r"Presses Test in Challenge",
         r"The matrices are shown with the panels the tier needs; each cell or order that breaks the condition is outlined in dashed "
         r"magenta with its numbers, and each satisfied condition carries a teal tick and its words."),
    ],
    feedback=[
        (r"Parameter change: edits $A$ or $B$ or an order",
         r"The work in the current tab clears after a 150 ms fade. Flip empties $A'$; Reversal returns its three panels to showing only "
         r"their orders; Split empties $P$ and $Q$ (with Auto split on they follow $A$ instead); Challenge empties the editable "
         r"cells of the tier. The previous state stays available through Undo."),
        (r"Correct move in Flip: a chip on its mirror cell",
         r"Immediate. The chip crosses the diagonal and lands, the rail line is written with the student's numbers, and the diagonal "
         r"appears with the first one. A diagonal chip stays, pulses and the rail reads 'stays on the diagonal'."),
        (r"Incorrect move in Flip: a chip on another cell",
         r"Immediate and interpretive, never 'wrong'. If the row of the cell is not $j$: 'This entry is number $j$ in its row. Down a "
         r"column it must sit in row $j$.' If the row is $j$ but the column is not $i$: 'Row $j$ is right. Row $i$ of $A$ is written "
         r"down as column number $i$: which column is that?' If the cell is taken: 'That place already holds $a_{kl}$.'"),
        (r"Invalid build: $AB$ undefined in Reversal, or an entry out of range",
         r"Reversal: Test stays disabled, the panels carry 'not defined' and the columns of $A$ and the rows of $B$ are outlined with "
         r"their counts and the words 'no partner', as in the multiplication tool. An out-of-range entry returns to its last valid "
         r"value with the amber dashed outline. Split has no invalid build, since only square orders are offered. Nothing is cleared."),
        (r"Relationship reached",
         r"Flip: the readout of the order of $A'$ and, after Flip again, the line '$(A')'$ has order $m \times n$ and equals $A$ cell by "
         r"cell'. Reversal: the verdict line '$B'A'$ is the same as $(AB)'$ in $k$ of $k$ cells; $A'B'$ is the same in $j$ of $k$ cells'. Split: the three "
         r"ticks and the unlocked Auto split switch."),
        (r"Pattern discovered: $B'A'$ the same as $(AB)'$ in three Tests in a row",
         r"The strip asks, without answering: 'Does $A'B'$ ever match? Build a pair of your own where it does.'"),
        (r"Stuck: three rejected drops in a row in Flip, three typed values in a row after which $P + Q = A$ still fails in Split, three "
         r"failed Tests in Challenge, or 45 s without a change in any tab",
         r"The three hint tiers are offered one at a time. Reversal has no stuck trigger, because nothing in it is rejected."),
        (r"Timing",
         r"Immediate in Flip, Reversal and Split, with no attempt limit. Delayed in Challenge: nothing is checked until Test is pressed, "
         r"and each Test shows the consequence of the committed matrices."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse of the feature, then a steady 2 px outline until the next student action; it "
        r"marks no answer). Flip: row $i$ of $A$ of the lifted chip and "
        r"the column numbers of the lattice, with no single cell marked. Reversal: the order labels of the three panels. Split: the "
        r"mirror pair of cells in $A$, $P$ and $Q$ that currently disagree. Challenge: the panel or cell that breaks the condition of the chosen challenge tier.",
        r"Tier 2, conceptual nudge (a question). Flip: 'Where does row $1$ of $A$ end up, and in what order are its entries written?' "
        r"Reversal: 'Which of the panels has the same order as $(AB)'$, and why?' Split: 'For one mirror pair, what must $p + q$ and "
        r"$p - q$ equal?' Challenge tier 1: 'Which product is $A'B'$ the "
        r"transpose of, and does that product agree with $AB$ for your pair?' Challenge tier 2: 'For $A'B'$ to exist, which two numbers "
        r"must be equal, and what order does it then have?' Challenge tier 3: 'Which two cells of $A$ make one cell of the symmetric "
        r"part, and which of them is already given?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Flip: one more chip is placed and its two subscripts are written "
        r"out. Reversal: the top left entry of $(AB)'$ and of $B'A'$ are written as sums with the student's numbers. Split: $p_{12}$ and "
        r"$q_{12}$ are filled for one mirror pair with the two equations shown, and the other pairs are left. Challenge tier 3: the "
        r"entry $a_{21}$ is worked out from $p_{12}$ and $a_{12}$.",
    ],
    flow="Explore -> Investigate -> Challenge",
    phases=[
        dict(name="Tab 1 Explore: Flip",
             purpose=r"Move each entry of $A$ to its place in $A'$ and see what the move does to the order and to the diagonal.",
             prompt=r"Drag each entry of $A$ to where it belongs in $A'$.",
             controls=["Matrix A", "Entry chips of A", "Flip again button"], feedback="immediate"),
        dict(name="Tab 2 Investigate: Reversal",
             purpose=r"Test $(AB)'$ against $B'A'$ and $A'B'$ on pairs of the student's choice.",
             prompt=r"Predict which product equals $(AB)'$, then press Test.",
             controls=["Matrix A", "Matrix B", "Candidate selector", "Test button"], feedback="immediate"),
        dict(name="Tab 3 Investigate: Split",
             purpose=r"Share each mirror pair of $A$ between a symmetric part and a skew symmetric part.",
             prompt=r"Fill $P$ and $Q$ so that they add up to $A$.",
             controls=["Matrix A", "Symmetric part grid P", "Skew part grid Q", "Auto split toggle"], feedback="immediate"),
        dict(name="Tab 4 Challenge",
             purpose=r"Construct matrices that meet a condition, commit, press Test and read the consequence.",
             prompt="Choose a tier, build your matrices, then press Test.",
             controls=["Challenge selector", "Matrix A", "Matrix B", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Build $2 \times 2$ matrices $A$ and $B$, every entry non-zero, for which $A'B'$ is not the same matrix as $(AB)'$.",
         r"Orders are locked at $2 \times 2$. Accepted at Test exactly when all eight entries are non-zero and $A'B'$ differs from "
         r"$(AB)'$ in at least one cell. The tool shows $(AB)'$, $B'A'$ and $A'B'$ with the differing cells outlined. No particular "
         r"pair is required. Otherwise the panels are shown with the cells that agree and the entries that are zero outlined."),
        ("Boundary or misconception",
         r"Choose orders, each matrix with at least $2$ rows and $2$ columns, so that $AB$ and $A'B'$ are both defined but $A'B'$ has "
         r"a different order from $(AB)'$.",
         r"Accepted at Test exactly when $A$ is $m \times n$ and $B$ is $n \times p$ with $p = m$, $n \neq m$ and $m, n, p \geq 2$, "
         r"because then $A'B'$ is $n \times n$ while $(AB)'$ is $m \times m$. For orders up to $3 \times 3$ there are two such triples "
         r"$(m, n, p)$: $(2,3,2)$ and $(3,2,3)$. Without the bound $2$ there would be six, among them $(3,1,3)$, which the card on the "
         r"reversal law already works through. Entries are free. Otherwise the tool reports that "
         r"$AB$ is not defined (nothing can then be compared), that $A'B'$ is not defined (when $AB$ is defined and $p \neq m$), that "
         r"the two orders coincide (when $p = m$ and $n = m$), or that a matrix has only one row or only one column (when $p = m$ and "
         r"$n \neq m$ but some number is $1$), with the orders shown."),
        ("Inverse or synthesis",
         r"The symmetric part $P$ of a $3 \times 3$ matrix $A$ is given, and so are $a_{12} = 4$, $a_{13} = -1$ and $a_{23} = 7$. Fill the "
         r"other cells of $A$.",
         r"Accepted at Test exactly when $\tfrac{1}{2}(A + A') = P$ in all nine cells and the three locked entries are unchanged. "
         r"The only matrix that passes has $a_{ii} = p_{ii}$ and $a_{ji} = 2p_{ij} - a_{ij}$ for $i < j$. Otherwise $\tfrac{1}{2}(A + "
         r"A')$ for the student's $A$ is shown beside $P$ with each disagreeing mirror pair outlined, and the skew symmetric part "
         r"$\tfrac{1}{2}(A - A')$ is shown below."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the last tab the student finished. After Flip it shows $A$ and $A'$ with their "
        r"orders, the rule that the entry in row $i$, column $j$ goes to row $j$, column $i$, the diagonal that did not move and "
        r"$(A')' = A$. After Reversal it shows the tested pair with $(AB)'$ and $B'A'$ the same, and the result for $A'B'$. After Split "
        r"it shows $A = P + Q$ with $P = \tfrac{1}{2}(A + A')$, $Q = \tfrac{1}{2}(A - A')$, $P' = P$ and $Q' = -Q$ and states that every "
        r"square matrix is the sum of a symmetric and a skew symmetric matrix. Exit actions: Open sandbox (the Split tab with Auto "
        r"split on) and Next practice problem. If the student leaves before finishing any tab, the card shows the matrices on screen "
        r"in the current tab."),
    reset=(
        r"Undo is its own button (and Control+Z); Reset is a second button that opens a menu of Reset View, Reset Phase and New Case. "
        r"Undo reverses the last single action: one placed chip, one entry, one stepper press, one typed value in $P$ or $Q$ or one "
        r"Test result, up to 30 steps. Reset View clears the selected entry or pair and the rail lines. Reset Phase returns the "
        r"current tab to its start: Flip empties $A'$ and removes the diagonal; Reversal hides the panels and clears the candidate; "
        r"Split empties $P$ and $Q$ and turns Auto split off; Challenge clears the editable cells of the chosen tier. New Case "
        r"loads the next case of the current tab's list in the behaviour rules, or the next tier in Challenge (after tier 3, tier 1), "
        r"and clears the work of the tab. Tiers marked done stay done through every reset; only a full reload clears them."),
    constraints=[
        r"Colour tokens: $A$ and its frame cobalt #1D4ED8 (solid); $B$ teal #0F766E (dashed frame); $P$ teal (solid frame); $Q$ and "
        r"cells that differ magenta #BE185D with a cross and the word 'differs'; cells that agree teal with a tick and the word "
        r"'same'; the main diagonal and its invariant entries amber #B45309 (dashed line); the lattice slate #94A3B8; ghosts and "
        r"guides dark slate #475569. State is never shown by colour alone: each colour comes with a frame style, a glyph or a text label.",
        r"Contrast at least 4.5:1 for text and 3:1 for frames and glyphs. Light mode default; optional dark mode. " + CONTRAST,
        r"All maths is typeset with KaTeX, including the subscripted tags $a_{ij}$. Every grid and the rail use tabular numerals.",
        r"At most 4 primary controls visible per tab, at most 3 linked representations at once, and at least 65% of the viewport "
        r"for the canvas; the rail takes the other 35% and can be collapsed. A matrix grid together with its order steppers counts "
        r"as one control, and the matrix grids of a tab count as one representation, the rail as the second. No coordinate plane is "
        r"used, so no aspect-ratio rule applies.",
        r"Touch targets at least 44 by 44 px; each grid cell and each chip at least 48 px wide. Full keyboard operation: Tab moves "
        r"between chips, grids and controls, arrow keys move inside a grid or over the lattice, Enter lifts and drops, Escape "
        r"returns, Control+Z undoes.",
        r"Animation is only functional and lasts 150 to 250 ms (reflection 200 ms). The tool is silent, never autoplays, loads in "
        r"under 1.5 s and has no points, streaks or scores.",
        r"Undo and Reset are visible in every tab. Each tab has one prompt of at most 15 words and no instruction paragraph.",
    ],
    minutes=14,
    also_used_on=["Theorem 2: Splitting Any Square Matrix"],
)


# =====================================================================================================================
# T03  Invertible matrices on the unit square
# =====================================================================================================================
T03 = tool(
    tid="M12-CH03-T03",
    name="Invertible Matrices on the Unit Square",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 3: Matrices",
    reference="section 3.7, pages 68 to 69",
    concept=r"A $2 \times 2$ matrix $A$ as a deformation of the unit square, and a matrix $B$ that undoes it so that "
            r"$AB = BA = I$; when the image of the square is flat, no such $B$ exists.",
    category="Cat. 5: Geometric Manipulation Tool",
    ui_pattern="UI 2: Geometry Construction Interface",
    objective=r"Transform the unit square with a $2 \times 2$ matrix $A$, construct a matrix $B$ that undoes it, test that $AB$ "
              r"and $BA$ both return the square, and identify when no such $B$ exists.",
    experience=r"Dragging the two columns of $A$ turns the unit square into a parallelogram, and dragging the columns of $B$ until the "
               r"teal shape covers the square again shows what it takes to undo $A$. When $AB$ is the identity the square also "
               r"comes back when $A$ acts first and $B$ second. When the two columns of $A$ lie on one line the image is flat, its "
               r"area is zero, and no choice of $B$ brings the square back.",
    initial_screen=(
        r"Tab 1 (Construct) is open in light mode on a 1280 by 720 reference screen. A tab bar reads Construct, Test, Compare, "
        r"Refine, with Undo and Reset at its right end. The canvas, at least 65% of the viewport, holds two square coordinate planes "
        r"side by side. Each plane has $x$ and $y$ from $-6$ to $6$ at a 1:1 aspect ratio, a slate (#94A3B8) one-unit grid, and dark "
        r"slate axes with arrowheads and italic labels $x$ and $y$. "
        r"Left plane, headed 'Start': the unit square $U$ with corners $(0,0)$, $(1,0)$, $(1,1)$, $(0,1)$ as a slate dashed outline "
        r"without fill; the arrow from the origin to $(1,0)$, solid and labelled $\mathbf{e}_1$; the arrow to $(0,1)$, dashed and "
        r"labelled $\mathbf{e}_2$; a thin slate arc from the first arrow to the second. "
        r"Right plane, headed 'Image under $A$': the slate dashed ghost of $U$ and the parallelogram with corners $(0,0)$, $(2,3)$, "
        r"$(1,2)$, $(-1,-1)$ in a 2.5 px cobalt (#1D4ED8) outline with a 12% cobalt fill. A solid arrow runs from the origin to the "
        r"handle at $(2,3)$ labelled $\mathbf{a}_1$ and a dashed arrow to the handle at $(-1,-1)$ labelled $\mathbf{a}_2$; each handle "
        r"has a 12 px core and a 44 px halo. A thin cobalt arc inside the parallelogram runs counterclockwise from the "
        r"$\mathbf{a}_1$ edge to the $\mathbf{a}_2$ edge. "
        r"Under the planes the entry strip shows $A = @@T03A1@@$ in cobalt and the line 'Area of the image (preview, not assessed): $1$ "
        r"square unit', and a one-line feedback strip, written 'the feedback strip' below, is empty. Above the right plane sit the chips Shape 1, Shape 2, Shape 3 with Shape 1 selected. In the other tabs $B$ starts "
        r"as $I = @@T03I@@$ with its handles at $(1,0)$ and $(0,1)$. Construct, Test and Compare share one $A$ and one $B$, so each "
        r"opens with the matrices the student left in the one before; Refine keeps its own matrices for each tier."),
    objects=[
        ("Column handles of A", "two draggable points, cobalt",
         r"The tips of the two columns of $A$ in the right plane: $\mathbf{a}_1 = (a_{11}, a_{21})$ drawn as a solid arrow and "
         r"$\mathbf{a}_2 = (a_{12}, a_{22})$ drawn as a dashed arrow. Each coordinate snaps to the integers and is limited to "
         r"$-3 \leq x, y \leq 3$; a drag beyond a limit stops at the limit. Defaults $\mathbf{a}_1 = (2,3)$ and $\mathbf{a}_2 = (-1,-1)$, "
         r"that is $A = @@T03A1@@$. Keyboard: Tab reaches a handle and the arrow keys move it by $1$."),
        ("Shape presets", "three segmented chips",
         r"Shape 1: $A = @@T03A1@@$. Shape 2: $A = @@T03A2@@$. Shape 3: $A = @@T03A3@@$. A chip replaces $A$ in one Undo step and "
         r"resets $B$ to $I$. A chip shows as selected only while $A$ equals its shape; dragging a handle to any other $A$ clears it."),
        ("Column handles of B", "two draggable points, magenta",
         r"The tips of the two columns of $B$ in the left plane: $\mathbf{b}_1 = (b_{11}, b_{21})$ drawn as a solid arrow and "
         r"$\mathbf{b}_2 = (b_{12}, b_{22})$ drawn as a dashed arrow. Each coordinate snaps to a multiple of $\tfrac{1}{2}$ and is "
         r"limited to $-4 \leq x, y \leq 4$. Defaults $\mathbf{b}_1 = (1,0)$ and $\mathbf{b}_2 = (0,1)$, that is $B = I$. Keyboard: the "
         r"arrow keys move a focused handle by $\tfrac{1}{2}$."),
        ("Entry boxes of B", "four numeric inputs in a collapsible drawer",
         r"The four entries of $B$, each an integer or a fraction $p/q$ with $q \neq 0$ and absolute value at most $9$, stored "
         r"exactly. A typed value places the matching handle exactly, without snapping, while its coordinate is within $-6$ to $6$; "
         r"beyond $\pm 6$ the handle sits on the border of the plane with an amber arrowhead. The matrix keeps the exact typed value "
         r"and the next drag of that handle snaps it to the half lattice. The drawer is collapsed on load and exists in Test, Compare "
         r"and Refine, the tabs where $B$ is built; it is a secondary input and is not counted among the four visible controls, "
         r"and Construct, which has no $B$, does not show it."),
        ("Order toggle", "two-way segmented switch",
         r"'$AB$: $B$ first, then $A$' or '$BA$: $A$ first, then $B$'. Default $AB$."),
        ("Challenge tier selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3 of the Refine tab. A completed tier shows the word done."),
        ("Test button", "solid primary button",
         r"Available only in Refine. Checks the committed matrices against the condition of the chosen tier."),
    ],
    representations=["two 1:1 planes: the start plane with the unit square and the image plane with the shapes",
                     "entry grids of $A$, $B$, $AB$ and $BA$",
                     "area preview label on the image plane"],
    actions=[
        r"Drag the two column handles of $A$ in the right plane.",
        r"Choose one of the three shapes.",
        r"Drag the two column handles of $B$ in the left plane, or type the entries of $B$.",
        r"Switch the order between $AB$ and $BA$.",
        r"Pick a challenge tier, build the matrices and press Test.",
    ],
    behaviour=[
        r"Snapping. Handles of $A$ snap to integer coordinates within $[-3, 3]$ and handles of $B$ to multiples of $\tfrac{1}{2}$ "
        r"within $[-4, 4]$. All positions are exact rationals, so every lock test is exact and uses no tolerance.",
        r"Typed entries accept an integer or a fraction $p/q$ with $q \neq 0$ and absolute value at most $9$. Anything else is rejected "
        r"when the box loses focus: the box returns to its last valid value and shows an amber dashed outline until the next edit, beside "
        r"the note 'Use an integer or a fraction from $-9$ to $9$'.",
        r"Clipping. Each plane shows $-6 \leq x, y \leq 6$. A corner or handle outside is clipped at the border and marked by an amber "
        r"arrowhead on the border; its exact coordinates stay in the entry strip.",
        r"Handles may coincide and the columns may be equal, opposite or zero; every such state is legal and is drawn.",
        r"$B$ resets to $I$ whenever $A$ changes (a drag, a shape chip, or an Undo of either), so that $B$ is always built for the $A$ on "
        r"screen. In the $BA$ view the handles of $B$ are hidden and $B$ is edited through the entry boxes; in the $AB$ view both ways work.",
        r"Construct, Test and Compare answer while the student drags: the planes and the strip update in the same frame. Refine checks "
        r"only when Test is pressed.",
        r"Touch: one finger drags one handle; no gesture zooms or pans. If the $B$ that undoes $A$ has an entry that is not a "
        r"multiple of $\tfrac{1}{2}$, the handles cannot land on it; the lock then fires from the entry boxes only.",
    ],
    rules=[
        r"Column picture. $A = [\mathbf{a}_1\ \mathbf{a}_2]$ sends the point $(x, y)$ to $x\mathbf{a}_1 + y\mathbf{a}_2$. So $A$ sends "
        r"$\mathbf{e}_1 = (1,0)$ to $\mathbf{a}_1$ and $\mathbf{e}_2 = (0,1)$ to $\mathbf{a}_2$, and sends the unit square $U$ to the "
        r"parallelogram with corners $\mathbf{0}$, $\mathbf{a}_1$, $\mathbf{a}_1 + \mathbf{a}_2$, $\mathbf{a}_2$.",
        r"View $AB$ ($B$ first, then $A$). The left plane draws $BU$ with corners $\mathbf{0}$, $\mathbf{b}_1$, $\mathbf{b}_1 + "
        r"\mathbf{b}_2$, $\mathbf{b}_2$. The right plane draws $A(BU)$, whose corners are $\mathbf{0}$, $A\mathbf{b}_1$, "
        r"$A\mathbf{b}_1 + A\mathbf{b}_2$, $A\mathbf{b}_2$; these are the columns of $AB$. The slate ghost of $U$ in the right plane is "
        r"the target.",
        r"View $BA$ ($A$ first, then $B$). The left plane draws $AU$ and the right plane draws $B(AU)$, whose corners are $\mathbf{0}$, "
        r"$B\mathbf{a}_1$, $B\mathbf{a}_1 + B\mathbf{a}_2$, $B\mathbf{a}_2$; these are the columns of $BA$. The target is $U$.",
        r"Plane headings. Construct: 'Start' (left) and 'Image under $A$' (right). View $AB$: 'Image under $B$' (left) and 'Then $A$' "
        r"(right). View $BA$: 'Image under $A$' (left) and 'Then $B$' (right).",
        r"Refine layout. Tier 1 uses view $AB$ with the locked $A$ drawn in cobalt as $AU$ in the right plane (no handles) and the "
        r"handles of $B$ in the left plane. Tier 2 uses the Construct layout (left plane $U$, right plane $AU$ with the handles of $A$) "
        r"and starts with $A = I$. Tier 3 uses view $AB$ with the right plane showing the slate ghost of $U$, the cobalt outline "
        r"$AU$ with the handles of $A$ (outline only, 2 px, no fill) and the teal $A(BU)$, the left plane showing $BU$ with the handles of "
        r"$B$; it starts with $A = I$ and $B = I$. As everywhere, $B$ returns to $I$ when $A$ changes.",
        r"Lock. Column $j$ of the product locks when it equals $\mathbf{e}_j$ exactly. Both columns locked means the product is $I$ and "
        r"the product shape coincides with $U$. A locked column is drawn amber (#B45309) and thick. The tool compares the matrices "
        r"exactly and reads nothing off the picture.",
        r"Area preview. The image area is the area of the parallelogram spanned by the two columns, computed exactly as "
        r"$|a_{11}a_{22} - a_{12}a_{21}|$ and shown as a number of square units with the label 'preview, not assessed'. The "
        r"expression is internal: no formula for the area is ever displayed and no question or challenge condition is stated in "
        r"terms of area.",
        r"Orientation arc. A thin arc runs from the first column to the second inside the shape: counterclockwise, as for $U$, when "
        r"$a_{11}a_{22} - a_{12}a_{21} > 0$; clockwise when it is negative; absent when it is $0$. It carries the label 'orientation "
        r"(preview, not assessed)', is drawn only in Tab 1, and no challenge condition is stated in terms of it.",
        r"Flat image. When $a_{11}a_{22} - a_{12}a_{21} = 0$ the columns lie on one line through the origin and the image of the square is "
        r"a segment of that line (a single point if both columns are $\mathbf{0}$). The tool draws the segment with a 3 px stroke and shows "
        r"area $0$ with the preview label. It keeps the line $L$ through the origin and the non-zero column, and the markers at "
        r"$\mathbf{e}_1$ and $\mathbf{e}_2$, out of sight, and reveals them in two steps, never earlier. Step 1: $L$ appears as an "
        r"amber dashed line labelled 'line of all images of $A$ (picture only, not assessed)' when hint tier 1 is shown, after three "
        r"released drags of the handles of $B$ in Test without a column locking, or after Test in Refine tier 2. Step 2: each marker "
        r"at $\mathbf{e}_1$ or $\mathbf{e}_2$ that is off $L$ gets a dashed amber outline, when hint tier 3 is shown or after Test "
        r"in Refine tier 2. If both columns are $\mathbf{0}$ no line is drawn and the label reads 'every point goes to the origin'.",
        r"A flat $A$ has no partner. When $A$ is flat, $A\mathbf{x}$ lies on $L$ for every $\mathbf{x}$, and $\mathbf{e}_1$ and $\mathbf{e}_2$ "
        r"do not lie on one line through the origin, so $AB = I$ is impossible whatever $B$ is. Column $j$ can lock only if $\mathbf{e}_j$ "
        r"lies on $L$: if $L$ is the $x$ axis only column 1 can lock, if $L$ is the $y$ axis only column 2, otherwise neither; if both "
        r"columns are $\mathbf{0}$ neither can lock. The two columns never lock together.",
        r"An invertible $A$ has one partner. When the columns of $A$ are not on one line, exactly one $B$ gives $AB = I$: $\mathbf{b}_j$ "
        r"is the point that $A$ sends to $\mathbf{e}_j$. For $2 \times 2$ matrices $AB = I$ holds exactly when $BA = I$ holds, so the tool "
        r"never shows one without the other. The entries of this $B$ are never displayed before the student's own $B$ locks.",
    ],
    visual_response=[
        (r"Drags a column handle of $A$ in Construct",
         r"The cobalt shape redraws in every frame with its two arrows; the entry strip, the orientation arc and the area preview "
         r"update in the same frame; a slate ghost of the shape before the drag stays for 1 s. When the area passes through $0$ the arc "
         r"disappears and the shape becomes a segment; when the arc reverses direction the orientation of the shape has flipped."),
        (r"Chooses a shape chip",
         r"The cobalt shape morphs to the new shape in 200 ms and the entry strip updates. $B$ returns to $I$."),
        (r"Drags a column handle of $B$ in Test",
         r"The magenta shape $BU$ moves in the left plane and the teal shape $A(BU)$ in the right plane, the entry strip shows $A$, $B$ "
         r"and $AB$, and only the teal edge of the column that was dragged moves. For a column not yet on target a dashed amber segment "
         r"joins the tip of the teal column to its target corner and is labelled with the exact gap vector; for Shape 1 and $B = I$ the "
         r"first column of $AB$ is $(2,3)$, its target is $(1,0)$ and the gap is $(-1,-3)$. The invariant card at the bottom right of "
         r"the right plane reads 'columns of $AB$ on target: $k$ of $2$'."),
        (r"Lands a column of $AB$ on its target",
         r"That teal edge snaps (150 ms), turns amber and thick, its gap segment disappears and the feedback strip reads 'column $j$ of $AB$ "
         r"is $\mathbf{e}_j$'. With both columns locked the teal shape coincides with the slate $U$ and its whole outline turns amber; "
         r"the feedback strip reads '$AB = I$'."),
        (r"Switches the order toggle to $BA$ in Compare",
         r"Both planes redraw in 200 ms: the left plane shows $AU$ in cobalt, the right plane shows $B(AU)$ in teal over the slate target "
         r"$U$. The entry strip shows $AB$ and $BA$ together with their entries and says for each whether it equals $I$."),
        (r"Makes $A$ flat",
         r"The segment appears and the area preview reads $0$. In Test the teal shape stays a segment of one line whatever the "
         r"handles of $B$ do. The line $L$ and the markers follow the reveal rule of the flat image rule."),
        (r"Presses Test in Refine",
         r"The committed matrices are drawn with the shapes the tier needs. Each satisfied condition carries a teal tick and its words; "
         r"each gap, each pair of columns that is not on one line, each zero column or each equal pair of matrices that breaks the "
         r"condition is drawn with its exact numbers in dashed amber."),
    ],
    feedback=[
        (r"Parameter change: drags a handle or types an entry",
         r"Immediate. All views update in the same frame, with a slate ghost of the previous shape for 1 s. After the first drag in Test "
         r"the feedback strip says once: 'Moving $\mathbf{b}_1$ changes only the first column of $AB$.'"),
        (r"Correct move: a column of $AB$ on its target",
         r"The edge locks in amber and the feedback strip reads 'column $j$ of $AB$ is $\mathbf{e}_j$'. With both locked: '$AB = I$: the teal "
         r"square covers $U$, so $A$ sends $BU$ onto $U$.' Nothing is said about $BA$ in Test."),
        (r"Incorrect move: a column of $AB$ off its target",
         r"The student's own input is drawn and measured: the teal column lands at its exact coordinates, a dashed amber segment shows "
         r"the gap to the target corner with its exact vector, and nothing is called wrong."),
        (r"Invalid build: a flat $A$ in Test, or an out-of-range or malformed entry",
         r"For a flat $A$ the feedback strip reads 'The image of the unit square is a segment (area $0$, preview).' No reason and no "
         r"conclusion about $B$ is written; the two columns of $AB$ simply never lock together. A malformed entry returns to its last "
         r"valid value with the amber dashed outline and the note of the behaviour rules."),
        (r"Relationship reached: $AB = I$ in Test, then $BA$ in Compare",
         r"In Test, the callout of the correct move. In Compare, in the $BA$ view, a subtle snap (150 ms) and the callout '$BA = I$: $B$ "
         r"sends $AU$ back onto $U$.' Once both views have been seen with both products equal to $I$: '$AB = I$ and $BA = I$: each of $A$ "
         r"and $B$ undoes the other.'"),
        (r"Pattern discovered: $AB = I$ found in Test for two different matrices $A$",
         r"The feedback strip invites once, without answering: 'Drag the columns of $A$ to a shape of your own and look for its $B$.'"),
        (r"Stuck: three released drags of the handles of $B$ without a column locking (in Test or Refine), or 45 s without a change",
         r"The three hint tiers are offered one at a time, from a collapsed hint drawer that also opens on request in every tab."),
        (r"Timing",
         r"Immediate in Construct, Test and Compare: the picture answers every drag. Delayed in Refine: nothing is checked until Test is "
         r"pressed, and each Test draws the consequence of the committed matrices."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse of the feature, then a steady 2 px outline until the next student action; it marks "
        r"no position). The edge of the teal shape for the first "
        r"column that is not yet on target together with its target corner; for a flat $A$ the amber line $L$, revealed at that moment "
        r"without any marker outline, together with the two target "
        r"corners; in Compare the target square $U$ in both views.",
        r"Tier 2, conceptual nudge (a question). 'Only the first column of $B$ changes the first column of $AB$: where must $A$ send "
        r"$\mathbf{b}_1$?' For a flat $A$: 'Do both target corners $(1,0)$ and $(0,1)$ lie on the amber line?' In Compare: 'If $A$ acts first, "
        r"which matrix must act second to return the square?'",
        r"Tier 3, worked micro-step (one step, the student finishes). The two conditions of the first column are written with this $A$'s "
        r"numbers and left unsolved: with $\mathbf{b}_1 = (p, r)$ they read $a_{11}p + a_{12}r = 1$ and $a_{21}p + a_{22}r = 0$, for "
        r"Shape 3 '$3p - 3r = 1$ and $p - r = 0$'. The student solves them or sees that they clash. For a flat $A$ the markers at "
        r"$\mathbf{e}_1$ and $\mathbf{e}_2$ that are off $L$ also get their dashed amber outline now.",
    ],
    flow="Construct -> Test -> Compare -> Refine",
    phases=[
        dict(name="Tab 1 Construct",
             purpose=r"Deform the unit square by dragging the two columns of $A$ and read the image area as a preview.",
             prompt="Drag the two column handles to deform the unit square.",
             controls=["Column handles of A", "Shape presets"], feedback="immediate"),
        dict(name="Tab 2 Test",
             purpose=r"Build $B$ column by column until the teal shape returns to the unit square.",
             prompt=r"Drag the columns of $B$ until the teal shape matches the target square.",
             controls=["Shape presets", "Column handles of B"], feedback="immediate"),
        dict(name="Tab 3 Compare",
             purpose=r"Switch the order of the two matrices and compare where each product sends the square.",
             prompt="Switch the order, then compare where the two products send the square.",
             controls=["Order toggle", "Column handles of B"], feedback="immediate"),
        dict(name="Tab 4 Refine",
             purpose=r"Construct matrices that meet a condition, commit, press Test and read the consequence.",
             prompt="Choose a tier, build your matrices, then press Test.",
             controls=["Challenge tier selector", "Column handles of A", "Column handles of B", "Test button"],
             feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"With $A = @@T03AC@@$ locked, build $B$ so that the teal shape covers the unit square, then press Test.",
         r"$A$ is locked and drawn in the right plane. Accepted at Test exactly when $AB = I$, that is when column 1 of $AB$ equals "
         r"$(1,0)$ and column 2 equals $(0,1)$ exactly. The tool then shows the $BA$ view and reads $BA = I$ from the same exact "
         r"arithmetic. Otherwise the teal shape and the gap segments of the committed $B$ are drawn."),
        ("Boundary or misconception",
         r"Drag the columns of $A$ to two non-zero columns for which no matrix $B$ gives $AB = I$, then press Test.",
         r"Accepted at Test exactly when $\mathbf{a}_1 \neq \mathbf{0}$, $\mathbf{a}_2 \neq \mathbf{0}$ and no $B$ gives $AB = I$, which "
         r"the tool decides exactly from $a_{11}a_{22} - a_{12}a_{21} = 0$ (the two columns then lie on one line through the origin; "
         r"neither the expression nor that wording is shown as a condition). The tool then draws the flat image, the amber line $L$ and "
         r"the markers at $\mathbf{e}_1$ and $\mathbf{e}_2$ with the ones off $L$ outlined, and opens Tab 2 Test with this $A$ loaded and "
         r"$B = I$, in which the two columns of $AB$ can never lock together. Otherwise it reports which condition fails: a column "
         r"is $\mathbf{0}$ (named), or a matrix $B$ with $AB = I$ exists for this $A$ (its entries are not shown) with the image of the "
         r"square drawn."),
        ("Inverse or synthesis",
         r"Build your own pair, $A$ and $B$, neither diagonal, with $AB = I$ and $B \neq A$.",
         r"The student builds $A$ with the handles in the right plane and then $B$ with the handles in the left plane or the entry boxes. "
         r"Accepted at Test exactly when $a_{12} \neq 0$ or $a_{21} \neq 0$, $b_{12} \neq 0$ or $b_{21} \neq 0$, $B \neq A$ and "
         r"$AB = I$. Entries of $B$ that are not multiples of $\tfrac{1}{2}$ are typed in the entry-box drawer. The tool then shows $BA = I$ in the other view. "
         r"Otherwise the teal shape and the gap segments are drawn, or the failed condition among the four named is stated."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the last pair that locked. It shows $A$, $B$, $AB$ and $BA$ as grids, the image of "
        r"$U$ under $A$ and the square after $B$ has acted as well, and the line '$AB = I$ and $BA = I$: each of $A$ and $B$ undoes the "
        r"other.' If a flat shape was met in this session the card adds 'When the image of the square has area $0$ it lies on one line, "
        r"and no matrix $B$ brings the square back.' It states that a matrix $B$ of this kind is called the inverse of $A$ and is written "
        r"$A^{-1}$, which the definition that follows the exploration makes precise, and that the area of the image is only a preview of "
        r"the next chapter and is not assessed. If no pair has locked, the card shows the last $A$ with the image of $U$ and omits $B$ "
        r"and the line about the inverse. Exit actions: Open sandbox (Construct with the last $A$) and Next practice problem."),
    reset=(
        r"Undo is its own button (and Control+Z); Reset is a second button that opens a menu of Reset View, Reset Phase and New Case. "
        r"Undo reverses the last single action: one released drag, one shape chip, one committed entry or one Test result, up to 30 steps. "
        r"Reset View hides the gap segments and the amber edge markers and keeps every matrix; there is no zoom or pan. Reset Phase "
        r"returns the current tab to its start: Construct restores Shape 1; Test sets $B$ to $I$ for the current $A$; Compare sets the order "
        r"toggle to $AB$ and $B$ to $I$; Refine clears the editable matrices of the chosen tier and restores the given $A$ of tier 1. New "
        r"Case loads the next shape (after Shape 3, Shape 1) in Construct, Test and Compare, and sets $B$ to $I$, or the next tier "
        r"in Refine (after tier 3, tier 1). Tiers marked done stay done through every reset; "
        r"only a full reload clears them."),
    constraints=[
        r"Colour tokens: $A$ and its shape cobalt #1D4ED8; $B$ and its shape magenta #BE185D; the product shape teal #0F766E; locked columns, the "
        r"flat-image line $L$ and edge markers amber #B45309; the grid slate #94A3B8; the unit square, the target and the ghosts dark slate #475569. State is never "
        r"shown by colour alone: column 1 is always a solid arrow and column 2 a dashed arrow, locked columns are also thick and carry the "
        r"words 'on target', and every shape and arrow has a direct text label.",
        r"Contrast at least 4.5:1 for text and 3:1 for graphics. Light mode default; optional dark mode. " + CONTRAST,
        r"All maths is typeset with KaTeX, including $\mathbf{a}_1$, $\mathbf{b}_2$ and the entry grids; the entry strip and every readout use "
        r"tabular numerals.",
        r"Both planes keep a strict 1:1 aspect ratio, so squares stay square and perpendicular lines stay at a true right angle. There are no "
        r"sliders: every continuous quantity is a draggable handle with a snap.",
        r"At most 4 primary controls visible per tab, at most 3 linked representations on screen at once, and at least 65% of the viewport "
        r"for the two planes. Secondary inputs (entry boxes) sit in a collapsible drawer.",
        r"Touch targets at least 44 by 44 px (the handle halo). Full keyboard operation: Tab moves between handles and controls, the arrow "
        r"keys move a focused handle, Enter commits a typed entry, Control+Z undoes.",
        r"Animation is only functional and lasts 150 to 250 ms. The tool is silent, never autoplays, loads in under 1.5 s and has no points, "
        r"streaks or scores.",
        r"Undo and Reset are visible in every tab. Each tab has one prompt of at most 15 words and no instruction paragraph. The unit-square "
        r"picture is a visual aid in line with the chapter's introduction (magnification, rotation, reflection); the area preview, "
        r"the orientation arc and the line $L$ are labelled as previews or pictures and are never assessed.",
    ],
    minutes=12,
)


# =====================================================================================================================
# Allocation and triage
# =====================================================================================================================
TOOLS = {
    "When Are Both AB and BA Defined?": expand(T01),
    "Why the Order Reverses in a Product": expand(T02),
    "Invertible Matrices and the Inverse": expand(T03),
}

TRIAGE = [
    ("3.1 Introduction: where matrices are used, and magnification, rotation and reflection (p. 34)",
     "Low", "Orientation: why matrices matter",
     "None; N/A",
     "No",
     "Context only: nothing to construct, test or compare (Gate A: 0 of 4 factors). The hook video carries it. The remark on "
     "magnification, rotation and reflection is used as the visual aid of Tool 3, where the area readout is labelled a preview."),
    ("3.2 Matrix: arrays, rows and columns, notation (pp. 34 to 36)",
     "Low", "Notation and reading entries (procedural)",
     "None; N/A",
     "No",
     "No abstraction barrier and no misconception beyond mixing up rows and columns (Gate A fails). A short video, worked examples and "
     "practice teach notation as well as a tool would (Gate C12)."),
    ("3.2.1 Order of a matrix and the general entry (pp. 36 to 38)",
     "Low", "Reading and writing orders and addresses (procedural)",
     "None; N/A",
     "No",
     "Gate A: 0 of 4 factors; the only slip, reversing rows and columns, is cured by a picture and practice. Building a matrix "
     "from a rule would be an exercise typed into boxes (anti-pattern 15)."),
    ("3.3 Types of matrices: row, column, square, diagonal, scalar, identity, zero (pp. 39 to 41)",
     "Low", "Classification fluency (visual)",
     "Sorting by definition; N/A",
     "No",
     "Classification needs no construction, experiment or counterexample (Gate B fails). A sorting card, worked examples and "
     "practice serve it, and no later concept needs a tool for it."),
    ("3.3.1 Equality of matrices (pp. 41 to 43)",
     "Low", "Reading two conditions: same order, equal entries (procedural)",
     "Equating entries to find unknowns; N/A",
     "No",
     "Gate A: 0 of 4 factors; unknown entries are found by solving equations on paper, so Gate B fails too. A tool would clone the "
     "exercise (anti-pattern 15)."),
    ("3.4 Operations on matrices: overview (p. 43)",
     "Low", "Orientation",
     "None; N/A",
     "No",
     "A heading that lists the operations; each operation is judged in the rows below."),
    ("3.4.1 Addition of matrices (pp. 43 to 44)",
     "Low", "Entry-wise arithmetic (procedural)",
     "None; N/A",
     "No",
     "Direct generalisation of the addition of numbers; only the same-order condition is new and the factory card shows it. "
     "No documented misconception density (Gate A: 0 of 4 factors)."),
    ("3.4.2 Multiplication of a matrix by a scalar, the negative and the difference (pp. 44 to 46)",
     "Low", "Entry-wise arithmetic (procedural)",
     "None; N/A",
     "No",
     "Every entry is multiplied by the same number; a direct generalisation of real arithmetic with no deep barrier. Videos, worked "
     "examples and practice are enough (Gate C12)."),
    ("3.4.3 Properties of matrix addition (pp. 46 to 47)",
     "Low", "Justifying laws entry by entry (procedural)",
     "None; N/A",
     "No",
     "Gate A: 0 of 4 factors, since each law follows from the same law for numbers, entry by entry; Gate B fails: there is no "
     "spatial or experimental barrier. The proofs are carried by a video and annotated proofs."),
    ("3.4.4 Properties of scalar multiplication (pp. 47 to 50)",
     "Low", "Justifying laws entry by entry; solving matrix equations (procedural)",
     "None; N/A",
     "No",
     "Same gates as 3.4.3 (A: 0 of 4 factors; B fails). Solving equations such as $2X + 3A = B$ is symbolic practice that belongs "
     "to worked examples."),
    ("3.4.5 Multiplication of matrices: when a product exists, the row by column rule, non-commutativity, a zero product of "
     "non-zero matrices (pp. 50 to 54)",
     "High", "Comparative and constructive: overcome $AB = BA$ and the zero product rule of numbers; see which row meets which column",
     "Edit two matrices, read $AB$ beside $BA$, trace any entry to its row and column, and build counterexamples; Cat. 11",
     "Yes (Tool 1)",
     "Gate A: abstractness hides the row by column pairing; three documented misconceptions ($AB = BA$, a zero product forces a zero "
     "factor, entry by entry products); two linked registers. Gate B: counterexample construction. Gate C: not a stepping stone of "
     "3.4.6 and not covered by an earlier tool; it exceeds a video with a worked example. Left out on purpose: the unit-square "
     "composition panel of the framework's sketch for this tool. The pages never treat a matrix as a map of the plane in 3.4.5, a "
     "fourth register would pass the limit of three, and Tool 3 carries the geometric reading (its Compare tab draws $AB$ and $BA$ "
     "as shapes)."),
    ("3.4.6 Properties of multiplication: associative, distributive, identity, powers (pp. 54 to 57)",
     "Medium", "Procedural verification; the one trap is keeping the order of the factors",
     "None; N/A",
     "No",
     "Gate B fails: the laws are stated without proof and verified by calculation, which worked examples do, and no construction or "
     "counterexample is needed. The one trap, keeping the order of the factors, is the concept of Tool 1 and is not taught again, "
     "so a second tool would repeat the same interaction (Gate C11, anti-pattern 9)."),
    ("3.5 and 3.5.1 Transpose of a matrix and its properties, including the reversal law $(AB)' = B'A'$ (pp. 61 to 63)",
     "Medium", "Visual and constructive: see each entry cross the diagonal; test the reversal law by counterexample",
     "Drag entries across the diagonal, test $(AB)'$ against $B'A'$ and $A'B'$; Cat. 10",
     "Yes (Tool 2)",
     "Gate A: a spatial barrier (rows become columns), the documented misconception $(AB)' = A'B'$, two linked registers. Gate B: "
     "counterexample testing. Gate C: shares one invariant (reflection in the diagonal) with 3.6, so one tool serves both; it exceeds a "
     "video with a worked example."),
    ("3.5.1 properties (i) to (iii): double transpose, scalar multiple, sum (pp. 61 to 62)",
     "Low", "Justifying rules entry by entry (procedural)",
     "The double transpose is seen through Flip again in Tool 2; the other two are not acted on",
     "Merge into Tool 2",
     "$(A')' = A$ appears for free when the student flips twice; $(kA)' = kA'$ and $(A+B)' = A' + B'$ are entry-wise facts carried by a "
     "video and worked examples."),
    ("3.6 Symmetric and skew symmetric matrices, Theorems 1 and 2 (pp. 63 to 66)",
     "High", "Constructive and decomposing: share each mirror pair of entries between a symmetric and a skew symmetric part",
     "Type a symmetric part and a skew symmetric part with tied mirror cells that add to $A$, then let the tool split any matrix; Cat. 10",
     "Merge into Tool 2",
     "Same canvas and same invariant (reflection in the diagonal) as 3.5, so it is a tab of Tool 2, not a tool of its own (Gate C10, "
     "anti-pattern 9). The proofs of Theorems 1 and 2 stay with videos."),
    ("3.7 Invertible matrices: the inverse, uniqueness, the inverse of a product (pp. 68 to 69)",
     "High", "Visual and constructive: undo a deformation, and see why a flat image cannot be undone",
     "Drag the columns of a $2 \\times 2$ matrix to deform the unit square, build a matrix that returns it, test both products, "
     "flatten the image to area zero; Cat. 5",
     "Yes (Tool 3)",
     "Gate A: an abstract definition, the misconception that every square matrix has an inverse, and a geometric register that makes "
     "both ideas visible. Gate B: direct spatial manipulation and a hypothesis-breaking counterexample, the flat shape. Gate C: it is "
     "the last section of the chapter, so it is not a stepping stone to a later section, and it is not served by Tools 1 or 2, "
     "whose canvases are entry grids. The unit square is only a visual aid beyond the pages; the area readout, the orientation arc "
     "and the line of a flat image are labelled previews and are not assessed. Theorems 3 and 4 stay with videos and proofs."),
    ("Summary, Exercise 3.4 and Miscellaneous Exercise (pp. 69 to 74)",
     "Medium", "Mixed practice and revision (procedural)",
     "None; N/A",
     "No",
     "Gate B fails: revision and practice belong to the practice items and the revision module; a tool would only retype exercises "
     "(anti-pattern 15)."),
]
