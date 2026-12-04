# -*- coding: utf-8 -*-
"""Class 12, Chapter 1 (Relations and Functions): the interactive tools, written to the Interactive Math Tool Design
Framework. The count follows the master prompt v3: two tools in every teaching module, none in revision.

  T01  Reflexive, symmetric and transitive as three separate tests   (Cat. 2,  UI 7, Construct -> Test -> Compare -> Refine)
  T02  Sets of related elements, equivalence classes and groupings   (Cat. 11, UI 6, Explore -> Investigate -> Challenge)
  T03  One-one and onto depend on domain and co-domain               (Cat. 4,  UI 1, Observe -> Manipulate -> Discover -> Apply)
  T04  The return map and its two round trips                        (Cat. 10, UI 2, Problem -> Interaction -> Mathematical Insight)
  T05  Counter-example hunt for rules on infinite sets               (Cat. 8,  UI 6, Predict -> Experiment -> Observe -> Explain)
  T06  Sets of related points of rules on the plane                  (Cat. 2,  UI 2, Construct -> Test -> Compare -> Refine)
  T07  Free first arrows and a shifted tail on N                     (Cat. 9,  UI 4, Predict -> Experiment -> Observe -> Explain)
  T08  Chains of functions: order and domain                         (Cat. 13, UI 3, Predict -> Experiment -> Observe -> Explain)

HOME: M1 T01 'Transitive Relations', T05 'Equivalence Relations'; M2 T02 'The Class of an Element', T06 'Classes Divide
the Whole Set' (after that card's prediction); M3 T03 'One Formula, Different Sets', T07 'Rules Given in Pieces';
M4 T08 'Composition of Two Functions', T04 'Invertible Functions and the Inverse'. M5 is mixed revision and gets no
tool (see TRIAGE).

All sets, rules and challenge cases are the plan's own: none repeats the data of a question. Every default state,
witness, acceptance set and count quoted below was checked by exhaustive computation.
"""
from dsl import tool

SUBJECT = "Class 12 Mathematics"
CHAPTER_NAME = "Chapter 1: Relations and Functions"

# Contrast of the tokens was computed: on white cobalt 6.7:1, magenta 6.0:1, teal 5.5:1, amber 5.0:1, dark slate 10.4:1,
# slate #94A3B8 only 2.6:1; each dark mode token is at least 5.5:1 on the canvas and on the rail.
CONTRAST = (r"Contrast at least 4.5:1 for text and 3:1 for curves, arrows, frames and glyphs. Slate #94A3B8 reaches only "
            r"2.6:1 on white, so it is used only for grid lines and dividers; whatever carries information in slate (ghost "
            r"copies, ticks, guides, locked marks) is drawn in dark slate #334155. Light mode is the default; the optional "
            r"dark mode (canvas #0F172A, rail #1E293B) swaps the tokens for cobalt #60A5FA, magenta #F472B6, teal #2DD4BF, "
            r"amber #FBBF24 and slate #94A3B8, and dark slate becomes #CBD5E1.")

GUARDS = [
    r"Touch targets at least 44 by 44 px. Full keyboard operation: Tab moves between the controls, the arrow keys move "
    r"inside the active control, Enter or Space acts, Escape cancels, Control+Z undoes.",
    r"Animation is only functional and lasts 150 to 250 ms. The tool is silent, never autoplays, loads in under 1.5 s and "
    r"has no points, streaks or scores.",
    r"Undo and Reset are visible in every tab. No instruction paragraph is shown: each tab has one prompt of at most 15 "
    r"words.",
    r"The tool opens full screen or has an expand to full screen button; it is never a small card inside scrolling text. "
    r"Gesture hints, display toggles, hints and formal notes appear only on demand.",
    r"Type is Inter or IBM Plex Sans at 14 to 16 px. Light mode uses canvas #FFFFFF or #FAFAFA, rail #F3F4F6 and "
    r"hairlines #E5E7EB. The main action (Test or Launch) is a solid button, toggles are outlined, Undo and Reset carry "
    r"an icon and a word, and feedback appears on the canvas and in one text line, never as a red pop-up. No shadows or "
    r"gloss.",
]


# =====================================================================================================================
# T01  Reflexive, symmetric and transitive as three separate tests
# =====================================================================================================================
T01 = tool(
    tid="M12-CH01-T01",
    name="Relation Property Test Bench",
    class_subject=SUBJECT,
    chapter=CHAPTER_NAME,
    reference="section 1.2, pages 2 to 3",
    concept=r"Reflexive, symmetric and transitive as three separate tests on one set of ordered pairs: what each test "
            r"demands and the exact pairs that decide it.",
    category="Cat. 2: Mathematical Construction Environment",
    ui_pattern="UI 7: Challenge-Based Problem-Solving Interface",
    objective=r"Construct relations on a four element set that pass or fail each of the reflexive, symmetric and transitive "
              r"tests, and justify every verdict with the pairs that decide it.",
    experience=r"The student switches ordered pairs on and off and sees the reflexive, symmetric and transitive tests "
               r"answer with the exact pairs that decide them. Repairing one broken chain can create a new chain that forces "
               r"further pairs, even pairs of the form $(x, x)$, while a relation in which no two pairs link up passes the "
               r"transitive test untouched.",
    initial_screen=(
        r"Tab 1 (Construct) is open in light mode on a 1280 by 720 reference screen, with the three tabs 'Construct', "
        r"'Compare' and 'Test and Refine' along the top and Undo and Reset at their right end. The canvas takes 68% of the width. On its left is "
        r"the pair grid of $A \times A$ for $A = \{k, m, p, t\}$, with rows headed 'first element' and columns headed 'second "
        r"element'; the five cells $(k, k)$, $(m, m)$, $(k, m)$, $(m, k)$ and $(m, p)$ are on (solid cobalt fill with a tick). "
        r"On its right is the arrow diagram: four labelled points $k, m, p, t$ at the corners of a square, a loop at $k$ and "
        r"at $m$, one arrow from $k$ to $m$, one from $m$ to $k$ and one from $m$ to $p$. The right rail (32%) holds the "
        r"verdict panel with three covered rows, reflexive, symmetric and transitive, each waiting for a tap on 'passes' or "
        r"'fails'. The one line prompt sits just above the panel; under the canvas are the start chooser with Start pairs "
        r"selected and a one line feedback strip, called the strip below, which is empty. Once all three rows are set they "
        r"uncover beside the student's choices: reflexive fails, $(p, p)$ and $(t, t)$ are missing; symmetric fails, "
        r"$(m, p)$ is on but $(p, m)$ is off; transitive fails, $(k, m)$ and $(m, p)$ are on but $(k, p)$ is off."),
    objects=[
        ("Pair grid", "4 by 4 grid of toggle cells",
         r"The cell in row $x$ and column $y$ is the ordered pair $(x, y)$ of $A \times A$ with $A = \{k, m, p, t\}$; 16 "
         r"cells of at least 48 px, each on or off. Default on: $(k, k)$, $(m, m)$, $(k, m)$, $(m, k)$, $(m, p)$. A running "
         r"count of the pairs that are on sits above the grid."),
        ("Arrow diagram", "directed graph on four fixed points",
         r"Drag from point $x$ to point $y$ to switch on $(x, y)$; drag out of a point and back into it to switch on the loop "
         r"$(x, x)$; tap an arrow head to switch its pair off. It always shows the same relation as the grid."),
        ("Start chooser", "four preset chips",
         r"Start pairs (the default five), Empty (no pair), Loops only (the four pairs $(x, x)$), All pairs (all sixteen). A "
         r"chip replaces the whole relation in one Undo step."),
        ("Witness taps", "tap on a verdict row",
         r"On a covered row a tap chooses 'passes' or 'fails' (prediction). On an open row, each tap on a failing row steps "
         r"to the next witness (a missing loop, a one way pair or a broken chain) and lights its cells and arrows; a tap on "
         r"a passing row states what was checked."),
        ("Pin button", "outlined button",
         r"Copies the current relation as a ghost with a dashed dark slate outline in the grid and the diagram, and its three "
         r"verdicts into a column headed 'pinned'. A second press replaces the copy."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3. Tier 1 is selected on first opening; a completed tier shows the word done beside its "
         r"number."),
        ("Test button", "solid primary button",
         r"Present only in the Test and Refine tab. Checks the committed relation against the condition of the chosen tier. "
         r"The demand of the tier stays visible on a target card above the grid, and the number of Tests used on that tier "
         r"is written beside the button."),
    ],
    representations=[r"pair grid of $A \times A$",
                     "arrow diagram of the same relation",
                     "verdict panel with the deciding pairs"],
    actions=[
        r"Tap grid cells to switch ordered pairs on and off.",
        r"Drag arrows between points, or out of a point and back into it for a loop.",
        r"Tap a verdict row to step through the pairs that decide it.",
        r"Load a start relation from the chooser.",
        r"Pin a relation, change one pair and compare the two verdict columns.",
        r"Choose a challenge tier, build the relation and press Test.",
    ],
    behaviour=[
        r"Prediction lock: on first opening, and the first time the Empty chip and the Loops only chip are chosen, the three "
        r"verdict rows are covered and the grid and diagram cannot be edited until each row has been set to 'passes' or "
        r"'fails'; the hint drawer is closed meanwhile. The choices stay written beside the uncovered verdicts.",
        r"Every subset of $A \times A$ is a legal relation, so no toggle is invalid in the Construct and Compare tabs; the "
        r"pair count runs from $0$ to $16$.",
        r"A drag snaps to the nearest point within 30 px. A drag released anywhere else adds nothing. A loop is made by "
        r"leaving a point by more than 30 px and returning to it.",
        r"All three verdicts are recomputed within 150 ms of every change, from every element, every ordered pair and every "
        r"combination of two pairs; nothing is sampled.",
        r"Witnesses are listed in the order $k, m, p, t$, by first element, then second, then third. A row shows at most "
        r"three witnesses and the number of further ones.",
        r"Locked cells. In challenge tier 1 the cells $(k, m)$, $(m, p)$, $(p, k)$ and $(t, t)$ are locked on (padlock glyph). "
        r"In tier 3 the cells $(k, m)$, $(p, t)$ and $(t, p)$ are locked on and $(m, k)$ is locked off (crossed glyph). A tap "
        r"on a locked cell changes nothing and shows the note 'fixed in this task'.",
        r"Each tier opens with only its locked cells on; tier 2 opens empty. Test is enabled at any time, is never disabled "
        r"by a failed attempt and has no attempt limit; the relation stays editable afterwards.",
        r"In the grid the arrow keys move the focus and Space toggles. In the diagram Tab moves between points, Enter picks a "
        r"starting point and a second Enter on the end point switches the pair.",
    ],
    rules=[
        r"$R \subset A \times A$, so there are $2^{16} = 65536$ possible relations.",
        r"Reflexive exactly when $(x, x) \in R$ for every $x \in A$. Witnesses: each missing pair $(x, x)$.",
        r"Symmetric exactly when $(x, y) \in R$ implies $(y, x) \in R$. Witnesses: each pair that is on while its reverse is "
        r"off. A pair $(x, x)$ is never a witness.",
        r"Transitive exactly when $(x, y), (y, z) \in R$ implies $(x, z) \in R$ for all $x, y, z \in A$, repeats allowed. "
        r"Witness: a broken chain, that is $(x, y)$ and $(y, z)$ on with $(x, z)$ off. A chain with $x = y$ or $y = z$ can "
        r"never be broken; a chain with $z = x$ demands the pair $(x, x)$.",
        r"Two pairs link up when one is $(x, y)$ and the same or another pair is $(y, z)$; so a pair $(x, x)$ links up with "
        r"itself. A relation in which no two pairs link up passes the transitive test with the line 'no two pairs link up, "
        r"so nothing can break it'.",
        r"Empty relation: reflexive fails with four missing pairs; symmetric and transitive pass with the line 'no pair to "
        r"test'. All pairs and Loops only: all three tests pass.",
        r"The label 'equivalence relation' appears exactly when all three tests pass. The three verdicts are independent "
        r"results and are never combined into a number.",
    ],
    visual_response=[
        (r"Sets the last covered row",
         r"The three rows uncover together; a choice that differs from the verdict is ringed in dark slate with the deciding "
         r"pairs lit."),
        (r"Switches a pair on",
         r"The cell fills solid cobalt with a tick and the matching arrow draws itself over 200 ms; the three verdict rows "
         r"update in the same frame, and the earlier wording of a changed row stays beneath it as a faint ghost until the "
         r"next action."),
        (r"Switches a pair off",
         r"The cell empties and the arrow fades over 150 ms to a faint dashed dark slate ghost; a verdict row that has just "
         r"changed shows a dark frame and its earlier wording until the next action."),
        (r"Taps a failing verdict row",
         r"Missing $(x, x)$: a dashed magenta cell and a dashed magenta loop labelled 'missing'. One way pair: the pair "
         r"stays solid and its reverse is drawn dashed magenta, labelled 'missing'. Broken chain: the two arrows turn teal "
         r"and carry the numbers 1 and 2, and the direct pair is drawn dashed magenta, labelled 'needed'."),
        (r"Presses Pin and then changes a pair",
         r"The ghost stays; the pinned and current verdict columns sit side by side and the pair that was changed is ringed "
         r"in both the grid and the diagram."),
        (r"Makes all three tests pass",
         r"An amber frame closes round the verdict panel with the label 'equivalence relation'."),
        (r"Presses Test",
         r"Each condition of the tier is listed in words, with a teal tick when it holds and a dashed magenta outline on the "
         r"pairs that break it when it does not."),
    ],
    feedback=[
        (r"Parameter change: switches a pair",
         r"Immediate in Construct and Compare. The strip names the consequence, for example after $(p, m)$ is added to the "
         r"start pairs: 'Symmetric now passes. New chains appear: $(p, m)$ then $(m, p)$ needs $(p, p)$.'"),
        (r"Correct move: the condition of a tier is met",
         r"Delayed until Test. Tier 1: 'Transitive passes with ten pairs. Going from an element out and back forced "
         r"$(k, k)$, $(m, m)$ and $(p, p)$.' Tier 2: 'Four pairs and no two of them link up: nothing can break transitivity.' "
         r"Tier 3: 'Seven pairs, transitive. The two way link between $p$ and $t$ forced $(p, p)$ and $(t, t)$.' Tier 3 then "
         r"offers: 'Find a different one.'"),
        (r"Incorrect move: the condition is not met",
         r"Delayed until Test. The student's own relation is judged: broken chains are lit with the needed pair; pairs that "
         r"no chain demanded are outlined and labelled 'not demanded' (tier 1); two pairs that link up are lit, with the "
         r"direct pair marked present or missing (tier 2); the pair count is shown beside seven (tier 3). The strip never "
         r"says 'wrong', and the relation stays editable."),
        (r"Invalid build: taps a locked cell",
         r"The cell keeps its state and the note 'fixed in this task' appears beside it. Nothing is cleared."),
        (r"Relationship reached: all three tests pass",
         r"A 150 ms snap and the callout 'reflexive, symmetric and transitive: an equivalence relation'."),
        (r"Pattern discovered: a repair creates a new broken chain for the second time",
         r"The strip asks once, without answering: 'Predict how many more pairs you will need before the transitive test "
         r"passes.'"),
        (r"Stuck: three failed Tests, or 45 s without a change in Test and Refine",
         r"The three hint tiers are offered one at a time. In Construct and Compare they are opened only from a collapsed "
         r"hint drawer."),
        (r"Challenge completed: a tier is accepted",
         r"An insight card gives the number of Tests used and the invariant of the tier: tier 1 'a chain that returns forces "
         r"pairs of the form $(x, x)$'; tier 2 'with $s$ elements starting pairs at most $4 - s$ can end them'; tier 3 'a two "
         r"way link forces $(x, x)$ at both of its ends'. Then an edge case: 'tier 1: switch on $(t, k)$ and find the two "
         r"further pairs it forces', 'tier 2: add a fifth pair and find the link it makes', tier 3 the "
         r"search for a different answer. Open sandbox leads to Construct."),
        (r"Timing",
         r"Immediate in Construct and Compare once a covered panel has been set. Delayed in Test and Refine: no verdict is "
         r"shown for a tier until Test is pressed, and the verdict panel is folded away until then."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse, then a steady outline until the next action). Construct and Compare: "
        r"the first witness of the first failing test. Challenge tier 1: the two arrows of the first broken chain, or the "
        r"pairs not demanded when no chain is broken. Challenge tier 2: every point that one pair enters and some pair "
        r"leaves, or the pair count when there is no such point. Challenge tier 3: the two locked cells $(p, t)$ and $(t, p)$.",
        r"Tier 2, conceptual nudge (a question). Construct and Compare: 'Which single pair does this test ask for, and which "
        r"new chains would adding it start?' Challenge tier 1: 'Does a chain that goes out and comes back to the same element "
        r"demand anything?' Challenge tier 2: 'Can one element be the first element of a pair and also the second element of "
        r"a pair?' Challenge tier 3: 'What does the definition demand when $(t, p)$ and $(p, t)$ are both on?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Construct and Compare: the first witness is written out "
        r"as a sentence with its needed pair. Challenge tier 1: '$(k, m)$ and $(m, p)$ need $(k, p)$' and $(k, p)$ is "
        r"switched on; the student follows the next chain. Challenge tier 2: any pair that ends at $k$ or starts at "
        r"$p$ is switched off, $(k, p)$ is switched on and the note reads '$k$ now starts a pair and $p$ ends one'; the "
        r"student adds the others. Challenge tier 3: '$(p, t)$ then $(t, p)$ needs "
        r"$(p, p)$' and $(p, p)$ is switched on; the student finds the rest. If the pair a step would switch on is already "
        r"on, challenge tier 1 takes the first broken chain that remains instead, and tiers 2 and 3 show the note and pulse "
        r"that pair.",
    ],
    flow="Construct -> Test -> Compare -> Refine",
    phases=[
        dict(name="Tab 1 Construct",
             purpose=r"Build relations freely and read which pairs decide each of the three tests.",
             prompt="Predict the three verdicts, then switch pairs and tap each.",
             controls=["Pair grid", "Arrow diagram", "Start chooser", "Witness taps"], feedback="immediate"),
        dict(name="Tab 2 Compare",
             purpose=r"Isolate the effect of a single pair on the three verdicts.",
             prompt="Pin a relation, change one pair, and compare both verdict columns.",
             controls=["Pair grid", "Pin button", "Witness taps"], feedback="immediate"),
        dict(name="Tab 3 Test and Refine",
             purpose=r"Commit to a relation that meets a demand, test it, and refine it from the pairs shown.",
             prompt="Choose a tier, build the relation, then press Test.",
             controls=["Challenge selector", "Pair grid", "Arrow diagram", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"The pairs $(k, m)$, $(m, p)$, $(p, k)$ and $(t, t)$ are fixed. Add exactly the pairs that are needed to make the "
         r"relation transitive.",
         r"Accepted at Test exactly when the relation consists of ten pairs: all nine pairs with both elements in "
         r"$\{k, m, p\}$, and $(t, t)$. The tool then shows all three verdicts. A transitive relation with a further pair, "
         r"such as one that uses $t$ besides $(t, t)$, is shown with those pairs labelled 'not demanded'; a relation that is "
         r"not transitive lists its broken chains."),
        ("Boundary or misconception",
         r"Build the largest relation you can in which no two pairs link up, so that nothing can ever break transitivity.",
         r"Accepted at Test exactly when there are $4$ pairs and no pair starts at an element where some pair ends. Four is "
         r"the largest possible number: if $s$ elements start pairs, the other $4 - s$ at most can end them, and "
         r"$s(4 - s) \le 4$. Six relations qualify, one for each choice of two starting elements; none is shown. With fewer "
         r"pairs and no link the strip says 'transitive, and a larger relation of this kind exists'. With a link, the two "
         r"pairs are lit and the direct pair is marked present or missing."),
        ("Inverse or synthesis",
         r"With $(k, m)$, $(p, t)$ and $(t, p)$ fixed on and $(m, k)$ fixed off, build a transitive relation with exactly "
         r"seven pairs.",
         r"Accepted at Test exactly when the relation has $7$ pairs, contains the three fixed pairs, omits $(m, k)$ and is "
         r"transitive. The pairs $(p, p)$ and $(t, t)$ are forced, and exactly three relations qualify, which add to these "
         r"five either $(k, p), (k, t)$, or $(p, m), (t, m)$, or $(k, k), (m, m)$. Otherwise the broken chains are listed "
         r"and the pair count is shown beside seven."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the last relation tested (or on screen if none was tested): its pairs "
        r"in roster form, the three verdicts, each with one deciding witness or the line 'every case checked', and two "
        r"sentences: one missing pair is enough to fail a test, and the three tests are decided separately; transitivity "
        r"can be broken only by two pairs that link up while the direct pair is missing. Exit actions: Open sandbox "
        r"(Construct with the last relation) and Next practice problem."),
    reset=(
        r"Undo (button and Control+Z) reverses one toggle, one preset, one pin or one Test result, up to 30 steps; it "
        r"never withdraws a committed prediction. Reset "
        r"opens a menu of Reset View (clears the lit witness and the ghost), Reset Phase (Construct and Compare return to "
        r"the start pairs and Compare drops its pin; Test and Refine returns the chosen tier to its locked cells only) and "
        r"New Case (loads the next start relation, or in Test and Refine the next tier, after the last the first). Tiers "
        r"marked done stay done through every reset; only a full reload clears them."),
    constraints=[
        r"Colour tokens: pairs that are on cobalt #1D4ED8 (solid fill, solid arrow, tick); missing or needed pairs magenta "
        r"#BE185D (dashed, with the word 'missing' or 'needed'); the two arrows of a chain teal #0F766E (numbered 1 and 2); "
        r"the equivalence label amber #B45309; ghost copies and locks dark slate #334155; grid lines slate #94A3B8. State is "
        r"never shown by colour alone.",
        CONTRAST,
        r"All maths is typeset with KaTeX; the pair count uses tabular numerals.",
        r"At most 4 primary controls are visible in any tab. The grid, the diagram and the verdict panel are the only three "
        r"linked representations, and the canvas takes at least 65% of the viewport. There is no coordinate plane; grid "
        r"cells are square.",
    ] + GUARDS,
    minutes=12,
)


# =====================================================================================================================
# T02  Sets of related elements, equivalence classes and groupings
# =====================================================================================================================
T02 = tool(
    tid="M12-CH01-T02",
    name="Equivalence Class Sorter",
    class_subject=SUBJECT,
    chapter=CHAPTER_NAME,
    reference="section 1.2, pages 3 to 4",
    concept=r"The set of all elements related to $a$: how these sets sit against each other under an equivalence relation, "
            r"and how a grouping into separate boxes gives such a relation back.",
    category="Cat. 11: Comparison & Analysis Tool",
    ui_pattern="UI 6: Experimentation Playground",
    objective=r"Compare the sets of related elements under equivalence rules and under rules that fail one property, and "
              r"reconstruct an equivalence relation from a grouping of the elements.",
    experience=r"The student taps numbers and collects the set of elements related to each one, finding that under some "
               r"rules any two such sets are identical or completely apart, while other rules leave numbers out or give sets "
               r"that share only part of their members. Dragging letters into boxes then runs the idea backwards, and the "
               r"related pairs of a grouping settle into square blocks.",
    initial_screen=(
        r"Tab 1 (Explore) is open in light mode on a 1280 by 720 reference screen, with Undo and Reset at the right of the "
        r"tab bar. A configurator strip across the top holds the three equivalence rule chips with Rule 1 selected, reading "
        r"'$a\,R\,b$ when $5$ divides $a^2 - b^2$'. The canvas (68% of the width) shows the sample space, twelve number tiles "
        r"$1, 2, \ldots, 12$ in one row headed $X = \{1, 2, \ldots, 12\}$, with the line $S(a) = \{b \in X : b\,R\,a\}$. "
        r"The right rail (32%) is an empty tray headed 'kept sets' that doubles as a bar chart: each kept card will carry a "
        r"bar as long as its number of members, above a total bar measured against a mark at $12$; the readout says 'numbers "
        r"covered: 0 of 12'. No tile is selected, the Keep set button is disabled, the one line prompt sits just above the "
        r"tiles and an empty feedback strip, called the strip below, lies under the canvas. No set is shown until a tile is "
        r"tapped."),
    objects=[
        ("Equivalence rule chips", "three preset chips",
         r"On $X = \{1, 2, \ldots, 12\}$. Rule 1 (default): $a\,R\,b$ when $5$ divides $a^2 - b^2$. Rule 2: when $a$ and $b$ "
         r"have the same number of positive divisors. Rule 3: when $6$ divides $a - b$."),
        ("Contrast rule chips", "four preset chips",
         r"On the same $X$. Rule 1 again. Rule U (default): $a\,R\,b$ when $|a - b| \le 2$. Rule V: when $a$ and $b$ are "
         r"both multiples of $3$. Rule W: when $b - a$ is $0$, $4$ or $8$."),
        ("Number tiles", "twelve tappable tiles",
         r"Tiles $1$ to $12$ in a row, each at least 48 px wide. In Explore one tile is selected at a time. In Investigate two "
         r"tiles are selected, the first ringed solid cobalt and the second dashed magenta; a third tap replaces the older "
         r"one. Default: none selected."),
        ("Prediction chips", "four answer chips",
         r"Used in Investigate: the same set, no common element, partly shared, both empty. One is chosen before the first "
         r"comparison under each contrast rule is revealed."),
        ("Keep set button", "outlined button",
         r"Enabled once a tile is selected in Explore. Moves a copy of its set $S(a)$ into the tray."),
        ("Grouping boxes", "drag and drop of tiles into six boxes",
         r"In the reverse tab the tiles are the five letters $c, d, g, h, n$, none of them a tile of a challenge, and "
         r"each starts alone in its own box. In challenge tier 1 the tiles are the numbers $1$ to $12$, and in tiers 2 "
         r"and 3 the six letters $j, k, m, p, t, w$; in every tier all tiles start "
         r"in an unsorted strip. A tile is always in exactly one box or in the strip; empty boxes are ignored."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3; tier 1 selected on first opening; a completed tier shows the word done."),
        ("Test button", "solid primary button",
         r"Present only in the Challenge tab. Enabled when no tile is left in the unsorted strip."),
    ],
    representations=["number tiles or grouping boxes",
                     "sets of related elements, as a tray of kept sets or as two sets side by side",
                     "property readout, which in the reverse tab is the grid of related pairs"],
    actions=[
        r"Choose a rule and tap a number to see the set of elements related to it.",
        r"Keep each different set until every number has appeared in one.",
        r"Under a contrast rule, tap two numbers and compare their sets side by side.",
        r"Drag letters between boxes and read the grid of related pairs that results.",
        r"Choose a challenge tier, group the tiles and press Test.",
    ],
    behaviour=[
        r"Tapping a tile $a$ puts a bar under every tile of $S(a)$ within 200 ms and lists $S(a)$ in roster form; if the "
        r"set is empty the list reads $\phi$.",
        r"Keep set adds $S(a)$ to the tray only if that set is not there yet; otherwise the matching card is outlined and the "
        r"strip says it is the same set as the one already kept. Changing the rule empties the tray, with Undo restoring "
        r"it.",
        r"Investigate shows the two sets as two rows over the same twelve positions, so that common members line up in one "
        r"column. The relation between them is named only after both tiles are chosen.",
        r"Prediction lock: for the first pair of tiles chosen under each contrast rule, both rows, the property readout and "
        r"the name stay covered until one prediction chip is tapped, while the strip and the hint drawer stay silent; later "
        r"pairs under that rule open at once.",
        r"Dragging snaps a tile into the nearest box within 40 px; released elsewhere it returns to where it came from. With "
        r"the keyboard, Enter picks up the focused tile, the keys 1 to 6 drop it into that box and 0 returns it to the "
        r"unsorted strip.",
        r"The order of the boxes and of the tiles inside a box never matters.",
        r"In the Challenge tab no pair grid, pair count or verdict is shown before Test; in tier 3 the squares of the "
        r"box sizes and the pair count of the committed grouping appear with the result of Test and are hidden again at "
        r"the next move. Test has no attempt limit and the grouping stays editable.",
    ],
    rules=[
        r"$S(a) = \{b \in X : b\,R\,a\}$. For an equivalence relation this set is the class $[a]$.",
        r"Rule 1 gives the sets $\{1, 4, 6, 9, 11\}$, $\{2, 3, 7, 8, 12\}$ and $\{5, 10\}$. Rule 2 gives $\{1\}$, "
        r"$\{2, 3, 5, 7, 11\}$, $\{4, 9\}$, $\{6, 8, 10\}$ and $\{12\}$. Rule 3 gives $\{1, 7\}$, $\{2, 8\}$, $\{3, 9\}$, "
        r"$\{4, 10\}$, $\{5, 11\}$ and $\{6, 12\}$.",
        r"Rule U is reflexive and symmetric, not transitive: $1\,R\,3$ and $3\,R\,5$ but not $1\,R\,5$. For instance "
        r"$S(3) = \{1, 2, 3, 4, 5\}$ and $S(6) = \{4, 5, 6, 7, 8\}$.",
        r"Rule V is symmetric and transitive, not reflexive: $1$ is not related to $1$. Here $S(a) = \{3, 6, 9, 12\}$ when "
        r"$3$ divides $a$ and $S(a) = \phi$ otherwise.",
        r"Rule W is reflexive and transitive, not symmetric: $1\,R\,5$ but not $5\,R\,1$. For instance $S(9) = \{1, 5, 9\}$ "
        r"and $S(5) = \{1, 5\}$.",
        r"Two sets are named exactly one of: 'the same set', 'no common element', 'partly shared' (they differ but meet; "
        r"this includes one lying inside the other), or 'both empty'. An empty set and a non-empty set have no common "
        r"element.",
        r"Reverse tab: $u\,R\,v$ exactly when $u$ and $v$ are in the same box. Boxes of sizes $s_1, s_2, \ldots$ give "
        r"$s_1^2 + s_2^2 + \ldots$ ordered pairs. All three property tests are run on the pairs and their results shown.",
        r"All tests are exact integer tests over every element and every pair.",
    ],
    visual_response=[
        (r"Taps a number in Explore",
         r"The tiles of $S(a)$ get a solid cobalt bar, the tapped tile a ring, and the roster appears under the row."),
        (r"Presses Keep set",
         r"The set slides into the tray as a card (200 ms), headed $S(a)$, with its size bar; the total bar grows by that "
         r"length, the covered numbers get a small dot and the readout counts them out of 12."),
        (r"Covers all twelve numbers",
         r"The cards line up over the twelve positions, one row per kept set, and the readout counts the numbers that appear "
         r"in more than one card."),
        (r"Chooses a second number in Investigate",
         r"Two rows appear; common columns are boxed in amber with the word 'shared', and the property readout lists the "
         r"three tests of the rule, the failing one with its deciding pairs."),
        (r"Moves a letter into another box",
         r"The grid of pairs reorders within 200 ms so that the letters of one box stand together; each non-empty box shows "
         r"as a solid square of cobalt cells with its letters written beside it, and the pair count updates."),
        (r"Presses Test",
         r"Each box is checked against the demand of the tier; a pair of tiles that breaks it is joined by a dashed magenta "
         r"link with the reason written beside it."),
    ],
    feedback=[
        (r"Parameter change: another rule or another number",
         r"Immediate. The bars, the roster and the readout change together; in Investigate the earlier two rows stay as "
         r"dashed dark slate ghosts for 1 s."),
        (r"Correct move: a grouping meets the demand of a tier",
         r"Delayed until Test. Tier 1: 'Within each box every difference of squares is a multiple of $7$, and across boxes "
         r"none is: these are the classes.' Tier 2: 'Every given fact is kept inside a box and no more letters are tied "
         r"together than the facts require.' Tier 3: 'Boxes of $3$, $2$ and $1$ give $9 + 4 + 1 = 14$ pairs.'"),
        (r"Incorrect move: the demand is not met",
         r"Delayed until Test. The student's own boxes are judged: for tier 1 a wrong pair inside a box shows "
         r"$a^2 - b^2$ and its remainder on division by $7$, and a related pair split over two boxes is joined by a link; "
         r"for tier 2 a fact whose two letters sit apart is linked, or the strip says that more boxes are possible; for tier "
         r"3 the squares of the box sizes are written out with their sum beside $14$. The strip never says 'wrong'."),
        (r"Invalid build: a tile dropped outside the boxes, or Test with tiles unsorted",
         r"The tile glides back to where it was; the Test button stays disabled and the number of unsorted tiles is shown."),
        (r"Relationship reached: every number is covered and no number appears twice",
         r"A 150 ms snap and the callout 'the kept sets cover $X$ and no two of them meet'."),
        (r"Pattern discovered: two different taps give the same kept set twice",
         r"The strip asks once, without answering: 'Which other numbers do you predict will give this set again?'"),
        (r"Stuck: three failed Tests, or 45 s without a change in the Challenge tab",
         r"The three hint tiers are offered one at a time; elsewhere they are opened only from a collapsed hint drawer."),
        (r"Challenge completed: a tier is accepted",
         r"An insight card gives the number of Tests used and the invariant of the tier: tier 1 'every member of a box names "
         r"the same set'; tier 2 'the facts tie letters together through shared partners and nothing else need be tied'; "
         r"tier 3 'the pair count is the sum of the squares of the box sizes'. Then an edge case: 'tier 1: say why a box "
         r"with one number is still a class', 'tier 2: add one fact joining two boxes and count the boxes left', 'tier 3: "
         r"find the box sizes with the most and with the fewest pairs'. Open sandbox leads to the reverse tab."),
        (r"Timing",
         r"Immediate in Explore and the reverse tab, and in Investigate once a prediction asked for has been made. Delayed "
         r"in the Challenge tab until Test."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse, then a steady outline until the next action). Explore: the smallest "
        r"number not yet covered. Investigate: the shared columns, or both rows when nothing is shared. Reverse tab: the "
        r"largest square of the grid. Challenge tier 1: the tile $1$ and its box. Challenge tier 2: the letter that appears "
        r"in two of the given facts. Challenge tier 3: the box that holds $k$ and the box that holds $m$.",
        r"Tier 2, conceptual nudge (a question). Explore: 'Which number have you not yet seen in a kept set, and what does "
        r"its set contain?' Investigate: 'Take a number that is in one set only: which property would have put it in the "
        r"other?' Reverse tab: 'Can a cell outside every square ever be on?' Challenge tier 1: 'What remainders do the "
        r"squares of two numbers in one class leave on division by $7$?' Challenge tier 2: 'If two letters are each related "
        r"to $p$, must they be related to each other?' Challenge tier 3: 'How many ordered pairs does one box of $s$ tiles "
        r"contribute?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Explore: the set of the spotlit number is shown and "
        r"the student keeps it. Investigate: one shared or unshared number is written out with the rule applied to it. "
        r"Challenge tier 1: '$6^2 - 1^2 = 35 = 7 \times 5$, so $6$ joins $1$' and the tile $6$ moves into the box of $1$ (a "
        r"tile $1$ still in the strip goes first into the first empty box, or into box 1 if none is empty); the student sorts "
        r"the rest. Challenge tier 2: '$w\,R\,p$ gives $p\,R\,w$; with $k\,R\,p$ this gives $k\,R\,w$' and $k, p, w$ move into "
        r"one box; the student decides the others. Challenge tier 3: 'A box of $3$ gives $9$ pairs, so the other three tiles "
        r"must give $5$'; $j, p, t$ move into box 1, $k, m, w$ return to the strip and the student splits them.",
    ],
    flow="Explore -> Investigate -> Challenge",
    phases=[
        dict(name="Tab 1 Explore",
             purpose=r"Collect the sets of related elements of an equivalence rule until every number has appeared.",
             prompt="Tap a number, read its set, and keep each different set.",
             controls=["Equivalence rule chips", "Number tiles", "Keep set button"], feedback="immediate"),
        dict(name="Tab 2 Investigate",
             purpose=r"Compare two such sets under rules that fail one property and see what goes wrong.",
             prompt="Tap two numbers, predict how their sets stand, then compare.",
             controls=["Contrast rule chips", "Number tiles", "Prediction chips"], feedback="immediate"),
        dict(name="Tab 3 Investigate in Reverse",
             purpose=r"Start from a grouping and read the relation 'in the same box' that it makes.",
             prompt="Drag letters between boxes and read the related pairs.",
             controls=["Grouping boxes"], feedback="immediate"),
        dict(name="Tab 4 Challenge",
             purpose=r"Commit to a grouping that meets a demand and test it.",
             prompt="Choose a tier, group every tile, then press Test.",
             controls=["Challenge selector", "Grouping boxes", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"On $\{1, 2, \ldots, 12\}$, let $a\,R\,b$ when $7$ divides $a^2 - b^2$. Sort the twelve numbers so that each box is "
         r"one equivalence class.",
         r"Accepted at Test exactly when the non-empty boxes are $\{1, 6, 8\}$, $\{2, 5, 9, 12\}$, $\{3, 4, 10, 11\}$ and "
         r"$\{7\}$, in any order. The tool then shows $S(1) = S(6) = S(8)$."),
        ("Boundary or misconception",
         r"An equivalence relation on $\{j, k, m, p, t, w\}$ has $k\,R\,p$, $w\,R\,p$ and $t\,R\,m$. Group the letters into "
         r"as many boxes as these facts allow.",
         r"Accepted at Test exactly when the non-empty boxes are $\{k, p, w\}$, $\{m, t\}$ and $\{j\}$. A fact whose letters "
         r"are in different boxes is linked in dashed magenta. A grouping that keeps all three facts in fewer than three "
         r"boxes is shown with the line 'this is an equivalence relation, but more boxes are possible'."),
        ("Inverse or synthesis",
         r"Group the letters $j, k, m, p, t, w$ so that the relation 'in the same box' has exactly $14$ ordered pairs, with "
         r"$k$ and $m$ in different boxes.",
         r"Accepted at Test exactly when the non-empty box sizes are $3$, $2$ and $1$ (the only sizes adding to $6$ whose "
         r"squares add to $14$) and $k$ and $m$ are in different boxes; $44$ groupings qualify. The tool then draws the grid "
         r"of the student's relation. Otherwise the squares of the sizes and their sum are written beside $14$, and a shared "
         r"box of $k$ and $m$ is outlined."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the student's last tested grouping: each box written as a class with "
        r"all its representatives, the pair count as a sum of squares, and two sentences: under an equivalence relation every "
        r"element lies in its own class, and two classes are either the same set or have no common element; a division of a "
        r"set into separate non-empty boxes that fill it gives an equivalence relation whose classes are the boxes. "
        r"Exit actions: Open sandbox (the reverse tab: with the tiles and grouping of that test once all three tiers "
        r"are done, before that with its own five letters) and Next practice problem."),
    reset=(
        r"Undo (button and Control+Z) reverses one tap, one kept set, one move of a tile or one Test result, up to 30 steps. "
        r"Reset opens a menu of Reset View (clears selections and ghost rows), Reset Phase (Explore empties the tray; "
        r"Investigate returns to Rule U with nothing selected; the reverse tab puts each letter alone in a box; the Challenge "
        r"tab returns every tile of the chosen tier to the unsorted strip) and New Case (next rule in Explore and "
        r"Investigate, next tier in the Challenge tab; unavailable in the reverse tab). Tiers marked done stay done until a "
        r"full reload."),
    constraints=[
        r"Colour tokens: first set cobalt #1D4ED8 (solid bar and ring); second set magenta #BE185D (dashed bar and ring); "
        r"box outlines teal #0F766E with the box number; shared columns amber #B45309 with the word 'shared'; ghost rows "
        r"dark slate #334155; dividers slate #94A3B8. State is never shown by colour alone.",
        CONTRAST,
        r"All maths is typeset with KaTeX; counts and tile numbers use tabular numerals.",
        r"At most 4 primary controls are visible in any tab; the row of rule chips, the row of tiles and the set of boxes "
        r"each count as one. At most 3 linked representations are on screen, and the canvas takes at least 65% of the "
        r"viewport. There is no coordinate plane; grid cells are square.",
    ] + GUARDS,
    minutes=12,
)


# =====================================================================================================================
# T03  One-one and onto depend on the domain and the co-domain
# =====================================================================================================================
H_RULE = r"$h(x) = \begin{cases} x + 2, & x \le -1 \\ -x, & -1 < x < 1 \\ x - 2, & x \ge 1 \end{cases}$"

M_RULE = r"$m(x) = \begin{cases} 1 - x, & x \le -1 \\ x + 3, & -1 < x < 1 \\ 5 - x, & x \ge 1 \end{cases}$"

T03 = tool(
    tid="M12-CH01-T03",
    name="Domain, Co-domain and Horizontal Line",
    class_subject=SUBJECT,
    chapter=CHAPTER_NAME,
    reference="section 1.3, pages 7 to 11",
    concept=r"One-one and onto as verdicts on a rule taken together with its domain and co-domain, read with a horizontal "
            r"line on the graph.",
    category="Cat. 4: Graph Exploration Tool",
    ui_pattern="UI 1: Graph Exploration Interface",
    objective=r"Determine which domains and co-domains make a fixed rule a function, one-one, onto or bijective, and justify "
              r"each verdict with a horizontal line.",
    experience=r"The student leaves a rule untouched, moves only the ends of its domain and co-domain, and watches the "
               r"verdicts on function, one-one and onto change. A horizontal line names two inputs that share an output, or "
               r"an output that no input reaches, and switching from real numbers to integers changes the answers again.",
    initial_screen=(
        r"Tab 1 (Observe) is open in light mode on a 1280 by 720 reference screen. The left 68% is a coordinate plane with "
        r"equal unit lengths, $-6 \le x \le 8$ and $-5 \le y \le 14$, gridlines at the integers and labelled axes. The graph "
        r"of $g(x) = x^2 - 2x - 2$ is drawn in cobalt and labelled $y = g(x)$. A teal bar along the whole $x$ axis, with an "
        r"arrow at each end, is the domain (reals); a bar along the whole $y$ axis, with an arrow at each end, is the "
        r"co-domain (reals). A dashed amber horizontal line at height $y = 1$ meets the graph at two marked points labelled "
        r"$x = -1$ and $x = 3$. The right rail (32%) lists '$g(x) = 1$ for $x = -1$ and $x = 3$' and the verdict strip: "
        r"function, yes; one-one, no, since $g(-1) = g(3) = 1$; onto, no, since $-4$ is not a value. Undo and Reset sit at "
        r"the right of the tab bar, the one line prompt sits beside the handle of the horizontal line and an empty feedback "
        r"strip (the strip) lies under the plane."),
    objects=[
        ("Rule chips", "three preset chips",
         r"Rule g (default): $g(x) = x^2 - 2x - 2$. Rule h: " + H_RULE + r". Rule l: $l(x) = 4 - x$."),
        ("Domain bar", "two end handles on the x axis with a switch between reals and integers",
         r"Each end takes the values $-3, -2, \ldots, 5$ in steps of $1$, or runs off the plane (left end to $-\infty$, right "
         r"end to $\infty$), with the left end $p$ less than the right end $q$. Finite ends are included. The switch reads "
         r"reals or integers; integers from $1$ to $\infty$ is labelled $\mathbb{N}$ and integers with both ends open "
         r"$\mathbb{Z}$. Default: reals, both ends open."),
        ("Co-domain bar", "two end handles on the y axis with a switch between reals and integers",
         r"Each end takes the values $-5, -4, \ldots, 13$ in steps of $1$, or runs off the plane, lower end $c$ less than "
         r"upper end $d$. Finite ends are included. Default: reals, both ends open."),
        ("Horizontal line", "draggable line with a handle at the left edge",
         r"Height $y$ from $-5$ to $14$, snapping to steps of $0.5$ and magnetically to the heights $-3$, $-1$ and $1$. "
         r"Default $y = 1$."),
        ("Verdict prediction", "three covered rows of the verdict strip, each with two answers",
         r"Used in Discover: for function, one-one and onto the student taps 'stays' or 'changes' before the first switch of "
         r"a bar to integers shows its verdicts."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3; tier 1 selected on first opening; a completed tier shows the word done."),
        ("Test button", "solid primary button",
         r"Present only in the Apply tab. Checks the committed domain and co-domain against the demand of the tier."),
    ],
    representations=["graph with the domain bar, the co-domain bar and the horizontal line",
                     "exact list of the inputs of the domain that reach the line",
                     "verdict strip for function, one-one and onto"],
    actions=[
        r"Drag the horizontal line and read which inputs of the domain reach it.",
        r"Drag the ends of the domain and of the co-domain.",
        r"Switch the domain or the co-domain between reals and integers.",
        r"Change the rule and compare.",
        r"Choose a challenge tier, set the bars and press Test.",
    ],
    behaviour=[
        r"Handles snap to the integers within 0.3 unit; dragging an end past the last integer on its side sends it to "
        r"infinity, shown by an arrow head. An end cannot cross or reach the other end.",
        r"A real domain draws the part of the graph above the domain solid and the rest as a thin dashed dark slate ghost. "
        r"An integer domain draws only the points with integer $x$ solid, and the full curve as the ghost.",
        r"Crossing points inside the domain are filled and labelled with their exact $x$ values; crossings of the ghost are "
        r"hollow and labelled 'not in the domain'.",
        r"If the horizontal line lies outside the co-domain it is greyed and tagged 'not in the co-domain'.",
        r"Changing the rule keeps both bars and the line. The Apply tab has its own rule and bars; leaving it restores "
        r"the rule and bars last used in the other tabs.",
        r"In Manipulate the co-domain bar wakes only after the domain has been moved once, so each set is first explored "
        r"alone.",
        r"Prediction lock in Discover: the first time a bar is switched to integers, the graph redraws as dots but the "
        r"verdict rows, the crossing list and the horizontal line stay covered until all three rows are set to 'stays' or "
        r"'changes', while the strip and the hint drawer stay silent; the choices remain beside the verdicts.",
        r"With the keyboard, Tab picks a handle or the line, the arrow keys move it one step, Home and End send an end to "
        r"its limit and Space flips the switch of the focused bar.",
        r"In the Apply tab nothing that judges the sets is drawn until Test: the verdict strip, the crossing list, the "
        r"horizontal line and its crossing points, the shadow of the set of values, the hatching and rings on the co-domain, "
        r"the witness flash and the bijective frame are all hidden. The locked rule and any locked bar carry a padlock.",
    ],
    rules=[
        r"$g(x) = (x - 1)^2 - 3$ has smallest value $-3$ at $x = 1$. The turning inputs of $h$ are $-1$ and $1$, with "
        r"$h(-1) = 1$ and $h(1) = -1$. The rule $l$ always falls.",
        r"Domain $D$ and co-domain $Y$: real numbers or integers between the two ends. The rule gives a function from $D$ "
        r"to $Y$ exactly when every value at an input of $D$ lies in $Y$. A real domain with an integer co-domain is never a "
        r"function here; the witness is a half integer input with a value that is not an integer.",
        r"One-one on a real domain exactly when $D$ lies in one stretch where the rule only rises or only falls: for $g$, "
        r"$q \le 1$ or $p \ge 1$; for $h$, $q \le -1$, or $p \ge -1$ with $q \le 1$, or $p \ge 1$; for $l$, always.",
        r"One-one on an integer domain unless $D$ holds two integers with one value: for $g$, two different integers $x$ and "
        r"$2 - x$; for $h$, two of $-2, 0, 2$, or both $-1$ and $3$, or both $-3$ and $1$; for $l$, never.",
        r"Onto exactly when the set of values equals $Y$. For a real domain the values fill the interval from the smallest "
        r"to the largest, found from the ends and the turning inputs, open towards infinity where unbounded. An integer "
        r"domain is never onto a real co-domain. For integer domain and co-domain the missed integer nearest to $0$ is named "
        r"(the positive one if two are equally near).",
        r"Verdicts on one-one and onto are given only when the rule is a function from $D$ to $Y$; otherwise they read "
        r"'not applicable' and one value outside $Y$ is shown.",
        r"Solutions of the line: for $g$, $x = 1 \pm \sqrt{y + 3}$ when $y > -3$, only $x = 1$ when $y = -3$, none below; "
        r"for $l$, $x = 4 - y$; for $h$, $x = y - 2$ if $y < -1$; $-3$ and $1$ if $y = -1$; $y - 2$, $-y$ and $y + 2$ if "
        r"$-1 < y < 1$; $-1$ and $3$ if $y = 1$; $y + 2$ if $y > 1$. Only those that lie in $D$ count.",
        r"All verdicts come from exact comparisons of integers and surds, never from pixels or rounded decimals.",
        r"Apply rules, shown only in the Apply tab and never loaded in the other tabs. Tier 1 uses $k(x) = x^2 + 4x + 1 = "
        r"(x + 2)^2 - 3$, with smallest value $-3$ at $x = -2$. Tiers 2 and 3 use " + M_RULE + r", with turning inputs $-1$ "
        r"and $1$, $m(-1) = 2$ and $m(1) = 4$.",
        r"For $k$: one-one on a real domain exactly when $q \le -2$ or $p \ge -2$; on an integer domain unless it holds two "
        r"different integers $x$ and $-4 - x$; the line meets the graph at $x = -2 \pm \sqrt{y + 3}$ when $y > -3$, only at "
        r"$x = -2$ when $y = -3$, never below. For $m$: since $m(x) = 3 - h(x)$, it is one-one on exactly the same domains "
        r"as $h$, and the inputs on the line at height $y$ are those of $h$ at height $3 - y$.",
    ],
    visual_response=[
        (r"Drags the horizontal line",
         r"Crossing points move with it at 60 fps; the rail lists the inputs in the domain with exact values and their "
         r"count."),
        (r"Moves an end of the domain",
         r"The solid part of the graph grows or shrinks, the shadow of the set of values on the $y$ axis updates, and the "
         r"verdict strip changes in the same frame."),
        (r"Moves an end of the co-domain",
         r"Parts of the co-domain that no input reaches are hatched magenta and tagged 'not reached'; values outside the "
         r"co-domain are ringed and tagged 'outside'."),
        (r"Sets the third covered verdict row",
         r"The three verdicts uncover beside the choices, any choice that differs is ringed in dark slate with its witness, "
         r"and the horizontal line returns."),
        (r"Loses one-one",
         r"A horizontal line through one shared output flashes at 200 ms with its two inputs, as a witness beside the "
         r"verdict."),
        (r"Reaches function, one-one and onto together",
         r"An amber frame closes round the verdict strip with the label 'bijective'."),
        (r"Presses Test",
         r"The bars as committed are judged and each demand is listed with a teal tick or with its witness pair, missed "
         r"output or outside value drawn on the graph."),
    ],
    feedback=[
        (r"Parameter change: a rule, an end, a switch or the line",
         r"Immediate outside the Apply tab. The previous bars stay as dashed dark slate ghosts for 1 s, and the strip names "
         r"the verdict that changed together with its witness."),
        (r"Correct move: the demand of a tier is met",
         r"Delayed until Test. Tier 1: 'Every height from $-3$ upwards is met exactly once on your domain.' Tier 2: "
         r"'Every integer up to $4$ is the value at exactly one natural number.' Tier 3: 'Two different domains, one "
         r"co-domain, both bijective: the formula alone did not fix the domain.'"),
        (r"Incorrect move: the demand is not met",
         r"Delayed until Test. The consequence of the student's own bars is drawn: the horizontal line through two inputs "
         r"with one value, the hatched part of the co-domain with one missed output, or a value outside the co-domain. The "
         r"strip never says 'wrong'."),
        (r"Invalid build: the rule is not a function between the chosen sets",
         r"The verdict reads 'not a function from $D$ to $Y$', one input and its value outside $Y$ are shown, and the other "
         r"two verdicts read 'not applicable'. The bars stay where they are."),
        (r"Relationship reached: bijective",
         r"A 150 ms snap and the callout 'each element of the co-domain is reached exactly once'."),
        (r"Pattern discovered: the one-one verdict of one rule differs between a real and an integer domain",
         r"The two domains have different ends, such as all reals and $\mathbb{N}$ under $g$ (with the same two ends the "
         r"three rules never differ here). The strip asks once, without answering: 'Which inputs of the real domain share an "
         r"output, and are both of them still present?'"),
        (r"Stuck: three failed Tests, or 45 s without a change in the Apply tab",
         r"The three hint tiers are offered one at a time; elsewhere they are opened only from a collapsed hint drawer."),
        (r"Challenge completed: a tier is accepted",
         r"An insight card gives the number of Tests used and the invariant of the tier: tier 1 'the largest stretch "
         r"around $0$ on which $k$ is one-one stops at the turning input $-2$'; tier 2 'a co-domain that gives onto is "
         r"exactly the "
         r"set of values'; tier 3 'one formula and one co-domain still allow different domains'. Then an edge case, "
         r"for which the locked bar of a passed tier can be moved: 'tier 1: keep the co-domain and try the reals from "
         r"$-\infty$ to $-2$', 'tier 2: switch the domain to $\mathbb{Z}$, press Test and read which verdict fails "
         r"first', 'tier 3: look for the stretch you have not used'. Open sandbox leads to Discover, with the rule and "
         r"sets last used there."),
        (r"Timing",
         r"Immediate in Observe, Manipulate and Discover, apart from the covered verdicts of the first switch. Delayed in "
         r"Apply until Test."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse, then a steady outline until the next action). Outside Apply: the "
        r"crossing points of the current line. Challenge tier 1: the lowest point of the graph of $k$. Challenge tier "
        r"2: the point of the graph of $m$ at the input $1$. Challenge tier 3: the heights $y = 2$ and $y = 4$.",
        r"Tier 2, conceptual nudge (a question). Outside Apply: 'Which inputs on your line lie in the domain, and what would "
        r"removing one of them change?' Challenge tier 1: 'Where does the graph of $k$ stop falling and start rising?' "
        r"Challenge tier 2: 'What values does $m$ take at $1, 2, 3, \ldots$, and is any integer between them skipped?' "
        r"Challenge tier 3: 'On which stretches does the graph of $m$ travel between height $2$ and height $4$ exactly "
        r"once?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Outside Apply: one crossing is checked by computing the "
        r"rule at it. Challenge tier 1: the right end of the domain is sent to $\infty$ and the note reads 'as large "
        r"as possible, with $0$ inside'; the student sets the rest. Challenge tier 2: $m(1) = 4$ is computed and the "
        r"upper end of the co-domain moves to $4$; the student sets the lower end and the number system. Challenge tier "
        r"3: if no "
        r"domain has passed, the domain from $-1$ to $1$ is set and stored as the first answer and the student finds another; "
        r"if one has passed, the right end is opened to $\infty$, the left end alone is set for a second answer (to $1$, or "
        r"to $-3$ if the stored domain runs from $1$ to $3$) and the student sets the right end.",
    ],
    flow="Observe -> Manipulate -> Discover -> Apply",
    phases=[
        dict(name="Tab 1 Observe",
             purpose=r"Read shared outputs and missed outputs with a horizontal line on the whole real line.",
             prompt="Drag the horizontal line and count the inputs on it.",
             controls=["Rule chips", "Horizontal line"], feedback="immediate"),
        dict(name="Tab 2 Manipulate",
             purpose=r"Move the ends of a real domain and co-domain while the rule stays fixed.",
             prompt="Keep one rule and move the ends until a verdict changes.",
             controls=["Rule chips", "Domain bar", "Co-domain bar", "Horizontal line"], feedback="immediate"),
        dict(name="Tab 3 Discover",
             purpose=r"Compare real numbers with integers and natural numbers under one rule.",
             prompt="Switch to integers, predict the three verdicts, then compare.",
             controls=["Verdict prediction", "Domain bar", "Co-domain bar", "Horizontal line"], feedback="immediate"),
        dict(name="Tab 4 Apply",
             purpose=r"Choose sets that make a rule bijective and test the choice.",
             prompt="Choose a tier, set the bars, then press Test.",
             controls=["Challenge selector", "Domain bar", "Co-domain bar", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"The rule is $k(x) = x^2 + 4x + 1$. Choose the largest real domain that contains $0$, and a real co-domain, "
         r"so that $k$ is bijective.",
         r"Accepted at Test exactly when the domain is the reals from $-2$ to $\infty$ and the co-domain the reals "
         r"from $-3$ to $\infty$. A smaller domain around $0$ with its matching co-domain is reported as bijective with "
         r"the line 'a "
         r"larger domain containing $0$ is possible'; a domain without $0$ is reported with the line '$0$ is not in the "
         r"domain'."),
        ("Boundary or misconception",
         r"The rule is $m$, shown in pieces, and its domain is fixed as $\mathbb{N}$. Choose a co-domain, real or integer, "
         r"that makes $m$ bijective.",
         r"Accepted at Test exactly when the co-domain is the integers from $-\infty$ to $4$. A real co-domain is "
         r"reported with a missed output such as $3.5$, or with an outside value; a set of integers that leaves out "
         r"some value is reported with that outside value, such as $m(1) = 4$ when the upper end is below $4$; any "
         r"larger set of integers with a missed integer."),
        ("Inverse or synthesis",
         r"The rule is $m$ and the co-domain is fixed as the reals from $2$ to $4$. Find two different real domains on "
         r"which $m$ is bijective.",
         r"Press Test once for each domain. Accepted when two different domains among the reals from $-3$ to $-1$, from $-1$ "
         r"to $1$, and from $1$ to $3$ have each passed; these are the only ones with ends on the handles. A failing domain "
         r"is shown with a pair of inputs sharing a value, a missed output or an outside value."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the last tested state: the rule, the domain and co-domain in symbols, "
        r"the three verdicts each with its witness or reason, and two sentences: whether a rule is one-one depends on which "
        r"inputs the domain holds; whether it is onto depends on whether its values fill the chosen co-domain. Exit actions: "
        r"Open sandbox (Discover with the last sets) and Next practice problem."),
    reset=(
        r"Undo (button and Control+Z) reverses one completed drag, one switch, one rule change or one Test result, up to 30 "
        r"steps. Reset opens a menu of Reset View (redraws the plane and clears ghosts, keeping the sets), Reset Phase "
        r"(Observe, Manipulate and Discover return to rule g, real domain and co-domain with open ends and $y = 1$; Apply "
        r"returns the unlocked bars of the tier to open real ends and clears a stored domain) and New Case (next rule, or in "
        r"Apply the next tier). Tiers marked done stay done until a full reload."),
    constraints=[
        r"Colour tokens: the graph cobalt #1D4ED8 (solid on the domain); the domain bar teal #0F766E (thick solid, labelled "
        r"'domain'); the co-domain bar and unreached parts magenta #BE185D (outlined and hatched, labelled); the horizontal "
        r"line amber #B45309 (dashed, with its height); ghosts and axes dark slate #334155; gridlines #E2E8F0, 1 px. State "
        r"is never shown by colour alone.",
        r"Curves are 2.5 px; axes are 1.5 px with arrow heads and italic labels. Every draggable handle has a core of 10 to "
        r"12 px with a soft halo, a grab cursor and its live value while dragged.",
        CONTRAST,
        r"The plane keeps equal unit lengths on both axes at every screen size. Open ends carry arrow heads, included ends "
        r"filled dots, and an integer set is drawn as separate dots, never as a joined line.",
        r"All maths is typeset with KaTeX and coordinates use tabular numerals. At most 4 primary controls are visible in "
        r"any tab (each bar with its switch counts as one), at most 3 linked representations, and the plane takes at least "
        r"65% of the viewport.",
    ] + GUARDS,
    minutes=15,
)


# =====================================================================================================================
# T04  The return map and its two round trips
# =====================================================================================================================
T04 = tool(
    tid="M12-CH01-T04",
    name="Build the Return Map",
    class_subject=SUBJECT,
    chapter=CHAPTER_NAME,
    reference="section 1.4, pages 12 to 13",
    concept=r"An inverse as one return map that must complete both round trips, $g \circ f = I_X$ and $f \circ g = I_Y$, and "
            r"what in $f$ blocks each of them.",
    category="Cat. 10: Proof Exploration Tool",
    ui_pattern="UI 2: Geometry Construction Interface",
    objective=r"Construct return maps for functions between finite sets, test both compositions against the identity, and "
              r"diagnose which feature of the function blocks each failure.",
    experience=r"The student tries to undo a function by drawing arrows back and finds that for some functions one element "
               r"defeats every choice. Making one round trip succeed does not make the other succeed, and the element that "
               r"stands in the way is either a shared image or an element that $f$ never reaches.",
    initial_screen=(
        r"Tab 1 (Problem) is open in light mode on a 1280 by 720 reference screen. The edge to edge canvas (75% of the width) "
        r"shows two ovals, $X = \{p, q, r\}$ on the left and $Y = \{1, 2, 3, 4\}$ on the right, with the arrows of $f$ in "
        r"solid cobalt: $p \to 2$, $q \to 4$, $r \to 1$. There is no return arrow. A slim bar along the top of the canvas "
        r"holds the construction tools: return arrow, round trip tracer and, from the third tab, remove element. The "
        r"invariant card at the right (25%) holds two tables, one headed $g \circ f$ with a row for each element of $X$ and "
        r"one headed $f \circ g$ with a row for each element of $Y$; every row reads 'no return yet'. A line above the ovals "
        r"reads '$g : Y \to X$ is not yet a function: $4$ elements have no arrow'. Undo and Reset sit at the right of the tab "
        r"bar, the one line prompt sits beside the set $Y$ and an empty feedback strip (the strip) lies under the canvas."),
    objects=[
        ("Case chips", "four preset chips",
         r"Case A: $X = \{p, q, r, s\}$, $Y = \{1, 2, 3, 4\}$, $p \to 3$, $q \to 1$, $r \to 4$, $s \to 2$. Case B (default): "
         r"$X = \{p, q, r\}$, $Y = \{1, 2, 3, 4\}$, $p \to 2$, $q \to 4$, $r \to 1$. Case C: $X = \{p, q, r, s\}$, "
         r"$Y = \{1, 2, 3\}$, $p \to 1$, $q \to 3$, $r \to 1$, $s \to 2$. Case D: $X = \{p, q, r\}$, $Y = \{1, 2, 3\}$, "
         r"$p \to 2$, $q \to 2$, $r \to 3$."),
        ("Return arrows", "drag from an element of Y to an element of X",
         r"Each element of $Y$ carries at most one return arrow; a new drag from it replaces the old arrow, and a tap on an "
         r"arrow head removes it. Default: none. The arrows of $f$ cannot be changed."),
        ("Round trip tracer", "tap on an element",
         r"A tap on $x$ in $X$ moves a dot along $f$ and then along $g$; a tap on $y$ in $Y$ moves it along $g$ and then "
         r"along $f$; 200 ms for each leg."),
        ("Trip prediction", "two answer chips",
         r"Yes or No. Appears on the covered table the first time every row of the other table reads home in a case, and asks "
         r"whether every element of the covered table will also come home once each has its trip. Default: unanswered."),
        ("Remove element toggle", "two state mode button",
         r"Used only in challenge tier 3 and disabled in tiers 1 and 2. While it is on, a tap on an element of $X$ or $Y$ "
         r"removes it (dashed outline and the word removed) or restores it."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3; tier 1 selected on first opening; a completed tier shows the word done."),
        ("Test button", "solid primary button",
         r"Present only in the Insight tab. Enabled when every remaining element of $Y$ has a return arrow."),
    ],
    representations=[r"mapping diagram of $X$ and $Y$ with the arrows of $f$ and of $g$",
                     r"round trip table of $g \circ f$ on $X$",
                     r"round trip table of $f \circ g$ on $Y$"],
    actions=[
        r"Drag a return arrow from each element of the second set to an element of the first.",
        r"Tap an element to follow its round trip.",
        r"Switch between the four functions and try both round trips on each.",
        r"In the third tier, remove elements from the two sets before drawing the inverse.",
        r"Choose a challenge tier, build the return map and press Test.",
    ],
    behaviour=[
        r"A drag snaps to an element of $X$ within 30 px. A drag started in $X$ draws nothing and shows the note 'a return "
        r"arrow starts in $Y$'. A drag released on empty canvas leaves the earlier arrow as it was.",
        r"Until every element of $Y$ has an arrow, the two overall verdicts read 'not yet decided'; table rows whose trip is "
        r"complete are already filled in.",
        r"Return arrows are kept separately for each case, so switching cases loses nothing.",
        r"Prediction lock in Problem and Interaction: the first time every row of one table of a case reads home, the other "
        r"table and its overall verdict are covered until Yes or No is tapped; if both fill at once, the table of "
        r"$f \circ g$ is the covered one. Until then neither the strip, the tracer nor the hint drawer reports a trip of "
        r"the covered table. The answer stays written beside that table.",
        r"Removing an element removes its arrows. Removing an element of $Y$ that a remaining element of $X$ is sent to is "
        r"refused, with a note naming that element, because $f$ would then not be a function.",
        r"With the keyboard, Tab moves between elements of $Y$, Enter picks one up, the arrow keys choose an element of $X$ "
        r"and Enter draws; Delete removes the arrow.",
        r"In the Insight tab the two tables stay hidden until Test. Test has no attempt limit and the arrows stay editable.",
    ],
    rules=[
        r"$g : Y \to X$ is a function exactly when every element of $Y$ has exactly one arrow.",
        r"$g \circ f(x) = g(f(x))$, and $g \circ f = I_X$ exactly when $g(f(x)) = x$ for every $x \in X$.",
        r"$f \circ g(y) = f(g(y))$, and $f \circ g = I_Y$ exactly when $f(g(y)) = y$ for every $y \in Y$.",
        r"The label $g = f^{-1}$ appears exactly when both identities hold.",
        r"Case A: exactly one return map gives both, namely $1 \to q$, $2 \to s$, $3 \to p$, $4 \to r$. Case B: three give "
        r"$g \circ f = I_X$ (the arrow from $3$ is free) and none gives $f \circ g = I_Y$. Case C: two give $f \circ g = I_Y$ "
        r"(the arrow from $1$ goes to $p$ or $r$) and none gives $g \circ f = I_X$. Case D: no return map gives either; at "
        r"most two of the three elements return in each direction.",
        r"Whether any return map can succeed is computed by checking all of them, at most $5^4 = 625$ in any case of the "
        r"tool; the answer is not announced before the student has tried.",
        r"With elements removed, $X$, $Y$, $f$ and both identities mean those on the remaining elements.",
    ],
    visual_response=[
        (r"Draws or redraws a return arrow",
         r"The arrow appears dashed magenta, labelled $g$, over 200 ms; every uncovered table row that it completes fills "
         r"in. An arrow that was replaced or removed stays as a faint dashed dark slate ghost until the next change."),
        (r"Answers the trip prediction",
         r"The covered table opens beside the answer, with the rows that miss home outlined and the element that stands in "
         r"the way ringed."),
        (r"Taps an element",
         r"The dot travels out and back; if it ends on the starting element the row gets a teal tick and the word 'home', "
         r"otherwise both the start and the finish are ringed and the row reads where it landed."),
        (r"Completes the return map",
         r"Both overall verdicts appear. A table that succeeds is framed in teal; in a failing table the rows that miss home "
         r"are outlined in dashed magenta."),
        (r"Achieves both identities",
         r"An amber frame closes round both tables with the label $g = f^{-1}$."),
        (r"Removes an element in challenge tier 3",
         r"The element and the arrows touching it fade to a dashed dark slate outline within 150 ms, and a count of removed "
         r"elements updates."),
        (r"Presses Test",
         r"Both tables unfold for the committed arrows, with each condition of the tier listed beside a teal tick or the "
         r"rows that break it."),
    ],
    feedback=[
        (r"Parameter change: an arrow or a case",
         r"Immediate in Problem and Interaction. Changed table rows flash their frame, and the strip states the trip, for "
         r"example in Case B with the arrow from $3$ drawn to $p$: '$f(g(3)) = f(p) = 2$, not $3$.'"),
        (r"Correct move: the demand of a tier is met",
         r"Delayed until Test. Tier 1: 'Both round trips bring every element home, so $g = f^{-1}$.' Tier 2: 'Both of your "
         r"maps bring every element of $X$ home, yet each still sends some element of $Y$ somewhere else on the second trip.' "
         r"Tier 3: 'On the elements that remain, one return map completes both round trips.'"),
        (r"Incorrect move: some element does not come home",
         r"Delayed until Test. The trips of the student's own arrows are traced, each element that lands elsewhere is shown "
         r"with its start and finish, and the arrows stay editable. The strip never says 'wrong'."),
        (r"Invalid build: an element of Y without an arrow, or a removal that breaks f",
         r"Test stays disabled and the elements without an arrow are listed; a refused removal names the element of $X$ that "
         r"would lose its image."),
        (r"Relationship reached: exactly one of the two identities holds",
         r"A 150 ms snap and the callout naming it, such as '$g \circ f = I_X$ holds, $f \circ g = I_Y$ does not'."),
        (r"Pattern discovered: three different choices fail for the same element",
         r"The strip asks, without answering: 'Which arrows of $f$ arrive at or leave from this element, and how many are "
         r"there?'"),
        (r"Stuck: three failed Tests, or 45 s without a change in the Insight tab",
         r"The three hint tiers are offered one at a time; elsewhere they are opened only from a collapsed hint drawer."),
        (r"Challenge completed: a tier is accepted",
         r"An insight card gives the number of Tests used and the invariant of the tier: tier 1 'one arrow of $f$ arrives at "
         r"each element, so every return arrow is forced'; tier 2 'only the arrows from reached elements are forced, and the "
         r"others stay free'; tier 3 'what remains keeps one input for each image and no image that is never reached'. Then "
         r"an edge case: 'tier 1: redraw one return arrow and find the failing row in each table', 'tier 2: change a free "
         r"arrow and read both tables again', 'tier 3: keep the other input of a shared image'. Open sandbox leads to "
         r"Interaction."),
        (r"Timing",
         r"Immediate in Problem and Interaction, apart from a covered table awaiting its prediction. Delayed in the Insight "
         r"tab until Test."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse, then a steady outline until the next action). Problem and Interaction: "
        r"the first row, $g \circ f$ before $f \circ g$, whose element does not come home or has no return yet. Challenge "
        r"tiers 1 and 2: the first arrow of $f$ whose round trip is not complete. Challenge tier 3: two arrows of $f$ that "
        r"end at the same element.",
        r"Tier 2, conceptual nudge (a question). Problem and Interaction: 'Follow the arrows of $f$ backwards: how many "
        r"arrive at the element you are returning from?' Challenge tier 1: 'Which element of $X$ sent the arrow that arrives "
        r"at $4$?' Challenge tier 2: 'Which of your return arrows does the round trip on $X$ never use?' Challenge tier 3: "
        r"'What must be true of the arrows of $f$ before one return map can complete both trips?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Problem and Interaction: one return arrow is drawn "
        r"along an arrow of $f$ in reverse, for the first element of $X$ that does not come home. Challenge tier 1: '$f(p) = 4$, "
        r"so draw $4 \to p$' and it is drawn. Challenge tier 2: '$f(p) = 5$, so $g(5) = p$' and it is drawn. Challenge tier 3: "
        r"'$p$ and $r$ share the image $4$, so one of them must go' and $p$ is removed; the student does the rest. If every "
        r"element of $X$ already comes home outside the Insight tab, no arrow is drawn: the first element $y$ of $Y$ that "
        r"does not come home is traced with the note 'to come home, an arrow of $f$ must end here'. If the arrow of challenge "
        r"tier 1 or 2 is already drawn, the same step is taken for the next arrow of $f$ in the listed order. In tier 3, once "
        r"one of $p$ and $r$ is gone the step is taken for $q$ and $u$, and after that for the element of $Y$ that no arrow "
        r"of $f$ reaches.",
    ],
    flow="Problem -> Interaction -> Mathematical Insight",
    phases=[
        dict(name="Tab 1 Problem",
             purpose=r"Try to undo one function in both directions before any criterion is stated.",
             prompt="Draw a return arrow from every element of the second set.",
             controls=["Return arrows", "Round trip tracer", "Trip prediction"], feedback="immediate"),
        dict(name="Tab 2 Interaction",
             purpose=r"Repeat on four functions and compare which round trips can be made to succeed.",
             prompt="Try each function and see which round trips can succeed.",
             controls=["Case chips", "Return arrows", "Round trip tracer", "Trip prediction"], feedback="immediate"),
        dict(name="Tab 3 Mathematical Insight",
             purpose=r"Construct inverses and near inverses to order, and test them.",
             prompt="Choose a tier, build the return map, then press Test.",
             controls=["Challenge selector", "Return arrows", "Remove element toggle", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"For $f : \{p, q, r, s\} \to \{1, 2, 3, 4\}$ with $p \to 4$, $q \to 2$, $r \to 3$, $s \to 1$, build the return map "
         r"that completes both round trips.",
         r"Accepted at Test exactly when $g(1) = s$, $g(2) = q$, $g(3) = r$ and $g(4) = p$."),
        ("Boundary or misconception",
         r"For $f : \{p, q, r\} \to \{1, 2, 3, 4, 5\}$ with $p \to 5$, $q \to 1$, $r \to 3$, build two different return maps "
         r"with $g \circ f = I_X$, then read $f \circ g$ for each.",
         r"Press Test once for each map. A map passes exactly when $g(5) = p$, $g(1) = q$ and $g(3) = r$; the tier is done "
         r"when two maps that differ at $2$ or at $4$ have passed ($9$ maps pass in all). After each Test the table of "
         r"$f \circ g$ shows that $2$ and $4$ do not come home."),
        ("Inverse or synthesis",
         r"For $f : \{p, q, r, s, u\} \to \{1, 2, 3, 4\}$ with $p \to 4$, $q \to 2$, $r \to 4$, $s \to 1$, $u \to 2$, remove "
         r"as few elements as possible so that what remains is invertible, then draw its inverse.",
         r"Accepted at Test exactly when three elements are removed (the element $3$, one of $p$ and $r$, and one of $q$ and "
         r"$u$) and $g$ is the inverse on the rest: $1 \to s$, $2$ to whichever of $q, u$ remains and $4$ to whichever of "
         r"$p, r$ remains. Four answers qualify. If more elements are removed and $g$ is an inverse, the tool says 'fewer "
         r"removals are enough'; otherwise the trips that fail are traced."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the last tested map: the arrows of $f$ and $g$, both compositions as "
        r"tables, and two sentences: $g$ is the inverse of $f$ only when $g \circ f = I_X$ and $f \circ g = I_Y$ both hold; in "
        r"the functions tried, a shared image stopped the first and an element never reached stopped the second. Exit "
        r"actions: Open sandbox (Interaction with the last function) and Next practice problem."),
    reset=(
        r"Undo (button and Control+Z) reverses one arrow, one removal, one case change or one Test result, up to 30 steps. "
        r"Reset opens a menu of Reset View (clears the tracer and highlights), Reset Phase (Problem and Interaction remove "
        r"every return arrow and Interaction returns to Case B; the Insight tab clears the arrows, removals and stored maps "
        r"of the chosen tier) and New Case (next case in Interaction, next tier in the Insight tab; unavailable in Problem). "
        r"Tiers marked done stay done until a full reload."),
    constraints=[
        r"Colour tokens: arrows of $f$ cobalt #1D4ED8 (solid, labelled $f$); return arrows magenta #BE185D (dashed, labelled "
        r"$g$); successful trips teal #0F766E with the word 'home'; the inverse label amber #B45309; removed elements dark "
        r"slate #334155 (dashed outline and the word removed); oval outlines slate #94A3B8 with a dark slate set name. State "
        r"is never shown by colour alone.",
        CONTRAST,
        r"All maths is typeset with KaTeX. Arrows of $f$ and $g$ between the same two elements are drawn as separate curves "
        r"so that neither hides the other.",
        r"At most 4 primary controls are visible in any tab, at most 3 linked representations, and the canvas takes at least "
        r"65% of the viewport. There is no coordinate plane, so no aspect ratio rule applies.",
    ] + GUARDS,
    minutes=12,
)


# =====================================================================================================================
# T05  Testing a rule on an infinite set: one test can refute, no number of tests can prove
# =====================================================================================================================
T05 = tool(
    tid="M12-CH01-T05",
    name="Counter-example Hunt for Relation Rules",
    class_subject=SUBJECT,
    chapter=CHAPTER_NAME,
    reference="section 1.2, pages 2 to 3",
    concept=r"What a test can show about a rule on an infinite set: one counter-example disproves reflexivity, symmetry or "
            r"transitivity, while no number of passing tests proves any of them.",
    category="Cat. 8: Experimentation & Discovery Playground",
    ui_pattern="UI 6: Experimentation Playground",
    objective=r"Test committed predictions about a rule on an infinite set, construct counter-examples from chosen elements, "
              r"and distinguish a search that found nothing from an argument for every element.",
    experience=r"The student commits to three verdicts for a rule, then runs random and hand picked tests and sees that many "
               r"random triples say nothing at all because their premise is false. One well chosen triple settles a failure "
               r"for good, while thousands of passing tests settle nothing until an argument for arbitrary elements is opened.",
    initial_screen=(
        r"Tab 1 (Predict) is open in light mode on a 1280 by 720 reference screen, with the tabs 'Predict', 'Experiment', "
        r"'Observe and Explain' and 'Challenge' along the top and Undo and Reset at their right end. A configurator strip "
        r"across the top holds five rule chips with Rule B selected, reading '$a\,R\,b$ when $|a - b| < 1$, on "
        r"$\mathbb{R}$'. Below it the live canvas (70% of the width) is split: on the left (45%) the test bench, an empty "
        r"number line from $-2$ to $2$ with a premise mark and a conclusion mark, both blank; to its right (25%) a histogram "
        r"with three empty bars headed 'says nothing', 'obeys' and 'breaks', with axis from $0$ to $100$ per cent. The right "
        r"rail (30%) holds the verdict table with the rows reflexive, symmetric and transitive and the columns 'your "
        r"prediction' (three unset switches) and 'evidence' (reading 'locked'). The one line prompt sits beside the "
        r"switches, an empty feedback strip (the strip) lies under the canvas, and no test can be run yet."),
    objects=[
        ("Rule chips", "five segmented preset chips",
         r"Rule A: $a\,R\,b$ when $|a - b| < 1$, on $\mathbb{Z}$. Rule B (default): $a\,R\,b$ when $|a - b| < 1$, on "
         r"$\mathbb{R}$. Rule C: $a\,R\,b$ when $a + b > 10$, on $\mathbb{N}$. Rule D: $a\,R\,b$ when $a - b$ is odd, on "
         r"$\mathbb{Z}$. Rule E: $a\,R\,b$ when $ab$ is the square of a natural number, on $\mathbb{N}$."),
        ("Prediction switches", "three two state switches",
         r"One each for reflexive, symmetric and transitive, with the states holds and fails. Default: unset."),
        ("Lock button", "solid primary button",
         r"Enabled when all three switches are set. It commits the predictions for the current rule and opens testing for "
         r"that rule."),
        ("Property chips", "three segmented chips",
         r"Reflexive (default), symmetric, transitive: the property being tested."),
        ("Element boxes", "up to three typed entry boxes with markers on the number line",
         r"Box $a$ for reflexive; $a, b$ for symmetric; $a, b, c$ for transitive. On $\mathbb{Z}$ whole numbers from "
         r"$-1000$ to $1000$; on $\mathbb{N}$ whole numbers from $1$ to $1000$; on $\mathbb{R}$ decimals with at most $3$ "
         r"places or fractions with a denominator up to $100$, from $-1000$ to $1000$. Enter runs the test. The number "
         r"line spans the sampling window of the rule; a typed element outside it is shown at an arrow on that side "
         r"with its value. A marker inside the line can also be dragged, snapping to whole numbers, or to tenths on "
         r"$\mathbb{R}$. In the Challenge tab the boxes follow the tier: one triple in tier 1, a single box and one "
         r"triple in tier 2, three triples labelled with the demanded outcome in tier 3, whose $b$ boxes are filled "
         r"with $15$ and fixed and whose entries are whole numbers from $2$ to $1000$; the whole set counts as one "
         r"control. Default: empty."),
        ("Trial buttons", "segmented step buttons +1, +10, +100",
         r"Each test draws its elements independently and with equal chances from the sampling window of the rule: the "
         r"integers $-10$ to $10$ for $\mathbb{Z}$, $1$ to $20$ for $\mathbb{N}$, the tenths $-2.0, -1.9, \ldots, 2.0$ for "
         r"$\mathbb{R}$; repeats are allowed. Counts are kept for each rule and property, up to $10000$."),
        ("Argument button", "outlined button",
         r"Active after at least $10$ tests of the selected property. Each tap adds one line of the general argument, "
         r"beginning with the arbitrary elements and the premise. For a property that fails, a second tap reads 'this "
         r"step is not justified yet: test it' until a witness is trapped, and after that it says that no argument for "
         r"every element exists and that the witness is the proof."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3; tier 1 selected on first opening; a completed tier shows the word done."),
        ("Test button", "solid primary button",
         r"Present only in the Challenge tab. Enabled when every box of the tier is filled."),
    ],
    representations=[r"test bench with the chosen elements, a premise mark and a conclusion mark",
                     r"histogram of test outcomes with the exact shares inside the window",
                     r"verdict table of prediction against evidence"],
    actions=[
        r"Choose a rule, set the three prediction switches and lock them.",
        r"Type or drag chosen elements and run one test.",
        r"Run batches of random tests and read how many of them say nothing.",
        r"Open the general argument line by line for a property that could not be broken.",
        r"Choose a challenge tier, type the elements and press Test.",
    ],
    behaviour=[
        r"Trial buttons, element boxes and the argument button stay inactive for a rule until its three predictions "
        r"are locked; choosing a rule without locked predictions in Experiment or Observe and Explain opens Tab 1 "
        r"Predict for that rule. The Challenge tab needs no prediction.",
        r"A value outside the set of the rule is refused: the box keeps the typed text, the name of the set is highlighted "
        r"and no test runs. Empty boxes cannot be tested.",
        r"All tests are exact: rational arithmetic for $|a - b|$ and an integer square root test for Rule E. Nothing is "
        r"rounded.",
        r"Hand picked tests are logged in their own row under the histogram and never enter the random counts, so the random "
        r"bars can be compared with the exact shares.",
        r"The exact shares are drawn as dashed dark slate outline bars once $100$ random tests of that rule and property "
        r"have been run, with the label 'exact shares inside the window only'.",
        r"The evidence column reads 'broken by' with the first witness trapped, or 'not broken in $n$ tests: nothing "
        r"proved'. It reads 'holds for every element' only after all lines of the general argument have been opened.",
        r"In the Challenge tab nothing judges the typed elements before Test; the premise and conclusion marks stay blank. "
        r"Test has no attempt limit and the boxes stay editable.",
    ],
    rules=[
        r"Reflexive test of $a$: obeys when $a\,R\,a$, otherwise breaks. Symmetric test of $(a, b)$: says nothing when "
        r"$a\,R\,b$ is false; otherwise obeys when $b\,R\,a$ and breaks when not. Transitive test of $(a, b, c)$: says "
        r"nothing unless both $a\,R\,b$ and $b\,R\,c$; otherwise obeys when $a\,R\,c$ and breaks when not. Repeated elements "
        r"are allowed everywhere.",
        r"True verdicts. Rule A: all three hold, since for integers $|a - b| < 1$ means $a = b$. Rule B: reflexive and "
        r"symmetric hold, transitive fails, for example at $(0, 0.6, 1.2)$; $|a - b| = 1$ is not related. Rule C: reflexive "
        r"fails exactly for $a \le 5$, symmetric holds, transitive fails, for example at $(1, 10, 2)$ and at $(1, 10, 1)$; "
        r"$a + b = 10$ is not related. Rule D: reflexive fails for every $a$, since $a - a = 0$ is even; symmetric holds; "
        r"every transitive test with a true premise breaks, because two odd differences add to an even one. Rule E: all "
        r"three hold.",
        r"General arguments shown by the argument button. A: $a - b$ is a whole number of modulus below $1$, so $a = b$, and "
        r"equality has all three properties. B: $|a - a| = 0 < 1$ and $|b - a| = |a - b|$. C: $a + b = b + a$. D: "
        r"$b - a = -(a - b)$. E: $a \cdot a = a^2$ and $ab = ba$; if $ab = m^2$ and $bc = n^2$ with natural numbers $m, n$, "
        r"then $ac = \left(\frac{mn}{b}\right)^2$, and a natural number that is the square of a rational number is the "
        r"square of a natural number.",
        r"Exact window shares as counts (says nothing, obeys, breaks). Symmetric: A $420, 21, 0$ of $441$; B "
        r"$992, 689, 0$ of $1681$; C $45, 355, 0$ of $400$; D $221, 220, 0$ of $441$; E $358, 42, 0$ of $400$. Transitive: "
        r"A $9240, 21, 0$ of $9261$; B $56970, 9401, 2550$ of $68921$; C $1515, 5940, 545$ of $8000$; D $6951, 0, 2310$ of "
        r"$9261$; E $7884, 116, 0$ of $8000$. Reflexive (obeys, breaks): A $21, 0$; B $41, 0$; C $15, 5$; D $0, 21$; E "
        r"$20, 0$.",
        r"Challenge rules are separate from the five chips and are shown only in the Challenge tab. Tier 1: $a - b$ is a "
        r"multiple of $5$ or of $8$, on $\mathbb{Z}$. Tier 2: $ab \le 50$, on $\mathbb{N}$. Tier 3: $a$ and $b$ have a "
        r"common factor greater than $1$, on $\{2, 3, 4, \ldots\}$.",
    ],
    visual_response=[
        (r"Locks a prediction",
         r"The switches freeze with a padlock, the evidence column changes from 'locked' to 'no test yet' and the trial "
         r"controls wake."),
        (r"Runs one typed test",
         r"The elements appear on the number line, the premise mark fills or stays hollow with the premise written out, "
         r"and the conclusion mark follows only when the premise is true."),
        (r"Runs a batch of random tests",
         r"The three bars grow in 200 ms with counts and percentages; the latest breaking test, if any, is listed with its "
         r"elements."),
        (r"Traps a first counter-example",
         r"An amber frame closes round the row of the verdict table, the witness is written there with the word 'broken', "
         r"and it stays through later tests."),
        (r"Taps the argument button",
         r"One more line of the argument appears under the test bench, with the symbol it explains marked in the premise."),
        (r"Presses Test",
         r"Each typed set of elements is run as a test, with its premise and conclusion written beside the demand of the "
         r"tier."),
    ],
    feedback=[
        (r"Parameter change: another rule, property or element",
         r"Immediate. The marks and the written premise update together; the bars of the previous rule or property remain "
         r"as faint dashed dark slate ghosts until the next test."),
        (r"Correct move: a counter-example is trapped, or the demand of a tier is met",
         r"Immediate in Experiment: 'Premise true, conclusion false: this one case disproves the property.' Delayed in "
         r"Challenge until Test. Tier 1: 'Each step used one of the two divisors and the direct difference uses neither.' "
         r"Tier 2: 'The chain goes out and comes back, and the pair it needs is missing.' Tier 3: 'The same middle element "
         r"gives all three outcomes; only the third one disproves anything.'"),
        (r"Incorrect move: the test does not do what was wanted",
         r"The student's own elements are carried out and shown: either 'premise false: this test says nothing', with the "
         r"false statement written, or 'premise true and conclusion true: one case that obeys', or in tier 2 the product that "
         r"stays within $50$. The strip never says 'wrong' and the boxes stay editable."),
        (r"Invalid build: an element outside the set of the rule",
         r"The box resists, the set name is highlighted and a line states the condition, such as '$0.4$ is not in "
         r"$\mathbb{Z}$' or '$0$ is not in $\mathbb{N}$'."),
        (r"Relationship reached: evidence settles a prediction",
         r"A 150 ms snap and the callout 'prediction disproved by one case', or 'witness found, as you predicted'."),
        (r"Pattern discovered: at least ten tests with a true premise all end the same way",
         r"The strip asks once, without answering: 'Will every test with a true premise end like this? Say why for "
         r"arbitrary $a$, $b$ and $c$, or find one that does not.'"),
        (r"Stuck: three failed Tests, or 45 s without a test in Experiment or Challenge",
         r"The three hint tiers are offered one at a time; elsewhere they are opened only from a collapsed hint drawer."),
        (r"Challenge completed: a tier is accepted",
         r"An insight card gives the number of Tests used and the invariant of the tier (one breaking case is enough; the "
         r"elements need not differ; a test with a false premise proves nothing), then an edge case: 'tier 1: swap $a$ and "
         r"$c$ and test again', 'tier 2: break transitivity again with a larger $a$', 'tier 3: find a middle element for "
         r"which no triple can break'. Open sandbox leads to Experiment."),
        (r"Timing",
         r"Immediate in Predict, Experiment and Observe and Explain after the lock. Delayed in the Challenge tab until "
         r"Test."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse, then a steady outline until the next action). Experiment and "
        r"Observe and Explain: the premise mark and the written premise of the last test. Challenge tier 1: the two "
        r"divisors in the rule. Challenge tier 2: "
        r"the product shown inside the rule. Challenge tier 3: the box holding $b = 15$.",
        r"Tier 2, conceptual nudge (a question). Experiment and Observe and Explain: 'Which two statements must be "
        r"true before a test can break anything?' Challenge tier 1: 'Must both steps of a chain use the same divisor?' "
        r"Challenge tier 2: 'Which of the "
        r"three letters could be equal, and what pair would then be demanded?' Challenge tier 3: 'Which prime factors does "
        r"$15$ offer to $a$ and to $c$?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Observe and Explain: the opening line of the "
        r"argument for the selected property is written and the student continues. Experiment: for the selected "
        r"property the premise is made true with one element typed in, and the student chooses the others. "
        r"Challenge tier 1: '$a = 0$, $b = 5$ makes "
        r"the first step true' and both are typed; the student chooses $c$. Challenge tier 2: '$b = 4$ allows $4a \le 50$' "
        r"and $b$ is typed in the triple; the student chooses $a = c$. Challenge tier 3: '$a = 6$ shares the factor $3$ with "
        r"$15$' and $6$ is typed in all three triples as $a$; the student chooses each $c$.",
    ],
    flow="Predict -> Experiment -> Observe -> Explain",
    phases=[
        dict(name="Tab 1 Predict",
             purpose=r"Commit to a verdict on each property before any test can be run.",
             prompt="Set all three verdicts, then lock your prediction.",
             controls=["Rule chips", "Prediction switches", "Lock button"], feedback="immediate"),
        dict(name="Tab 2 Experiment",
             purpose=r"Hunt for counter-examples with chosen elements and with random batches.",
             prompt="Try to break one of your verdicts.",
             controls=["Rule chips", "Property chips", "Element boxes", "Trial buttons"], feedback="immediate"),
        dict(name="Tab 3 Observe and Explain",
             purpose=r"Set the evidence beside the exact shares and argue what no batch of tests can show.",
             prompt="Run more tests, then open the argument for what never broke.",
             controls=["Rule chips", "Property chips", "Trial buttons", "Argument button"], feedback="immediate"),
        dict(name="Tab 4 Challenge",
             purpose=r"Construct elements that produce a demanded outcome and test them.",
             prompt="Choose a tier, type the elements, then press Test.",
             controls=["Challenge selector", "Element boxes", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"On $\mathbb{Z}$, let $a\,R\,b$ when $a - b$ is a multiple of $5$ or of $8$. Type $a$, $b$ and $c$ that break "
         r"transitivity.",
         r"Accepted at Test exactly when $a - b$ is a multiple of $5$ or of $8$, $b - c$ is a multiple of $5$ or of $8$, and "
         r"$a - c$ is a multiple of neither. All three tests are exact integer tests."),
        ("Boundary or misconception",
         r"On $\mathbb{N}$, let $a\,R\,b$ when $ab \le 50$. The numbers $1$, $2$ and $3$ pass the reflexive test. Type the "
         r"smallest natural number that fails it, and then a triple with $c = a$ that breaks transitivity.",
         r"Accepted at Test exactly when the first box is $8$ and the triple has $c = a$, $ab \le 50$ and $a^2 > 50$ (then "
         r"$a\,R\,b$ and $b\,R\,a$ hold and $a\,R\,a$ fails). A number below $8$ is shown with its square within $50$; a "
         r"larger one that fails is shown with the line 'this fails, but a smaller number fails too'."),
        ("Inverse or synthesis",
         r"On $\{2, 3, 4, \ldots\}$, let $a\,R\,b$ when $a$ and $b$ have a common factor greater than $1$. With $b = 15$, "
         r"type three transitive tests: one that says nothing, one that obeys and one that breaks.",
         r"Accepted at Test exactly when, in the first triple, $\gcd(a, 15) = 1$ or $\gcd(15, c) = 1$; in the second, "
         r"$\gcd(a, 15) > 1$, $\gcd(15, c) > 1$ and $\gcd(a, c) > 1$; in the third, $\gcd(a, 15) > 1$, $\gcd(15, c) > 1$ and "
         r"$\gcd(a, c) = 1$; every entry from $2$ to $1000$. Each triple that lands in another outcome is labelled with the "
         r"outcome it gives."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the rule last tested: the three predictions, the evidence for each (a "
        r"witness, a completed argument, or 'not broken, not proved'), the number of random tests that said nothing, and two "
        r"sentences: one test with a true premise and a false conclusion disproves a property for good; on an infinite set "
        r"no number of passing tests proves it, which needs an argument for arbitrary elements. Exit actions: Open sandbox "
        r"(Experiment with the last rule) and Next practice problem."),
    reset=(
        r"Undo (button and Control+Z) reverses one typed test, one batch, one argument line, one rule change or one Test "
        r"result, up to 30 steps; it never undoes a locked prediction. Reset opens a menu of Reset View (clears the lit "
        r"test and the ghosts), Reset Phase (Experiment and Observe and Explain clear the counts of the current rule but "
        r"keep its witnesses and opened arguments; Challenge empties the boxes of the tier) and New Case (the next "
        r"rule that has no locked prediction, or the next rule in order once all five are locked; in Challenge the next "
        r"tier). Predictions, witnesses and tiers marked done stay "
        r"until a full reload."),
    constraints=[
        r"Colour tokens: chosen elements cobalt #1D4ED8 (solid dots labelled $a$, $b$, $c$); the conclusion that fails "
        r"magenta #BE185D (dashed link with the word 'breaks'); the premise links teal #0F766E (labelled 'premise'); the "
        r"trapped witness amber #B45309 with the word 'broken'; ghosts and window outlines dark slate #334155; grid lines "
        r"slate #94A3B8. The three histogram bars differ by fill pattern and label as well as colour.",
        CONTRAST,
        r"All maths is typeset with KaTeX; counts and percentages use tabular numerals. At most 4 primary controls are "
        r"visible in any tab, at most 3 linked representations, and the bench with the histogram takes at least 65% of the "
        r"viewport. The number line is to scale; no coordinate plane is used.",
    ] + GUARDS,
    minutes=12,
)


# =====================================================================================================================
# T06  The sets of related points of rules on the plane
# =====================================================================================================================
T06 = tool(
    tid="M12-CH01-T06",
    name="Equivalence Classes in the Plane",
    class_subject=SUBJECT,
    chapter=CHAPTER_NAME,
    reference="section 1.2, pages 3 to 4",
    concept=r"The set of all points related to a point of the plane under an equivalence rule: the shape it takes, and why "
            r"two such sets are one set or have no common point.",
    category="Cat. 2: Mathematical Construction Environment",
    ui_pattern="UI 2: Geometry Construction Interface",
    objective=r"Construct the set of points related to an anchor under rules on the plane, and compare two such sets to "
              r"decide whether they coincide, miss each other or only overlap.",
    experience=r"The student plots points related to an anchor until they trace a parabola, two separate branches or a strip "
               r"with one open edge, then drags the anchor and finds that moving inside its own set changes nothing. A "
               r"contrast rule whose related sets are crosses gives two sets that meet without being the same, which the "
               r"equivalence rules never do.",
    initial_screen=(
        r"Tab 1 (Construct) is open in light mode on a 1280 by 720 reference screen, with the tabs 'Construct', 'Compare' "
        r"and 'Test and Refine' along the top and Undo and Reset at their right end. The edge to edge canvas (75% of the "
        r"width) is a coordinate plane with equal unit lengths, $-6 \le x \le 6$ and $-6 \le y \le 6$, gridlines at the "
        r"integers and labelled axes. A slim bar along its top holds four rule chips with Rule K selected, reading "
        r"'$P\,R\,Q$ when $y_P - x_P^2 = y_Q - x_Q^2$'. The anchor $A$ is a cobalt point at $(1, 3)$ with its coordinates "
        r"beside it; no other point and no set is drawn. The invariant card at the right (25%) reads 'at $A$: "
        r"$y - x^2 = 2$' and 'related points plotted: $0$'. The Trace set button is disabled, the one line prompt sits "
        r"beside the anchor and an empty feedback strip (the strip) lies under the plane."),
    objects=[
        ("Rule chips", "four segmented preset chips",
         r"With $P = (x_P, y_P)$. Rule K (default): $P\,R\,Q$ when $y_P - x_P^2 = y_Q - x_Q^2$. Rule H: when "
         r"$x_P y_P = x_Q y_Q$. Rule F: when $[x_P] = [x_Q]$, where $[x]$ is the greatest integer not exceeding $x$. "
         r"Contrast rule X: when $x_P = x_Q$ or $y_P = y_Q$."),
        ("Test point", "tap on the plane, drag, or typed coordinates",
         r"Tap or drag snaps to multiples of $0.25$ within $0.1$ unit; the typed boxes accept decimals with at most $3$ "
         r"places or fractions with a denominator up to $100$, each coordinate from $-6$ to $6$. A related point stays as a "
         r"filled dot, an unrelated one as a hollow cross; up to $30$ of each."),
        ("Anchor A", "draggable point",
         r"Default $(1, 3)$; fixed in Construct, draggable in Compare; snaps to multiples of $0.25$ and, within $0.15$ unit "
         r"of the ghost of its previous set, onto the ghost; typed coordinates as for the test point. Core 12 px with a soft "
         r"halo and live coordinates."),
        ("Anchor B", "draggable point",
         r"Compare only. Default $(-1, -2)$; same snaps, ranges and typed boxes as $A$."),
        ("Trace button", "outlined button",
         r"Enabled in Construct once three different related points other than $A$ have been plotted under the current "
         r"rule. Draws the whole set $S(A)$ inside the window with its equation."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3; tier 1 selected on first opening; a completed tier shows the word done."),
        ("No point button", "outlined answer button",
         r"Used only in challenge tier 3, one for the pair of anchors on screen: it selects the answer that no point "
         r"is related to both, which Test then checks. Placing a point clears the selection."),
        ("Test button", "solid primary button",
         r"Present only in the Test and Refine tab. Enabled when every labelled place of the tier is filled, or in "
         r"tier 3 when a point is placed or No point is selected. Checks the committed points or the committed answer."),
    ],
    representations=[r"coordinate plane with the anchors, the test points and the traced sets",
                     r"invariant card with the quantity the rule compares at each point",
                     r"equation or inequality of each traced set"],
    actions=[
        r"Tap or type test points and keep the ones related to the anchor.",
        r"Trace the whole set of related points once its trend shows.",
        r"Drag two anchors and compare their two sets.",
        r"Drag an anchor along its own earlier set and watch whether the set moves.",
        r"Choose a challenge tier, place the points or answer, and press Test.",
    ],
    behaviour=[
        r"Relatedness is decided exactly from the coordinates as rational numbers; no distance tolerance is used.",
        r"Parts of a set outside the window are not drawn; arrow heads and the note 'continues outside the window' mark the "
        r"edges where it leaves.",
        r"In Compare both sets redraw live while an anchor is dragged, and their relation is named in the invariant card as "
        r"'the same set', 'no common point' or 'partly shared'.",
        r"A test point outside the window or with a malformed coordinate is refused: the box keeps the text and states the "
        r"allowed range.",
        r"Changing the rule keeps the anchors and clears the plotted points and traces of Construct, with Undo restoring "
        r"them.",
        r"With the keyboard, Tab picks an anchor or the test point, arrow keys move it by $0.25$, Enter plots the test "
        r"point and Delete removes the last one.",
        r"In Test and Refine no set is traced, no point is judged and the invariant card shows only the anchors' "
        r"coordinates until Test. Test has no attempt limit and the points stay editable.",
        r"In Test and Refine the placed points are numbered and fill the labelled places of the tier in order; a placed "
        r"point can be dragged or retyped. Tier 3 shows one pair of anchors at a time, with its rule, and moves to the next "
        r"pair when Test accepts the answer.",
    ],
    rules=[
        r"$S(A) = \{P : P\,R\,A\}$. Rule K: the parabola $y = x^2 + (y_A - x_A^2)$. Rule H: the curve $xy = x_A y_A$; when "
        r"$x_A y_A \ne 0$ it is two separate branches, both parts of one set; when $x_A y_A = 0$ it is the two axes "
        r"together, the origin included. Rule F: the strip $[x_A] \le x < [x_A] + 1$, left edge drawn solid and included, "
        r"right edge dashed and excluded; for example $[-0.5] = -1$ and $[1] = 1$. Rule X: the line $x = x_A$ together with "
        r"the line $y = y_A$.",
        r"Rules K, H and F are equivalence relations on the plane; for them two sets are the same set when the compared "
        r"quantity agrees at $A$ and $B$, and otherwise have no common point.",
        r"Rule X is reflexive and symmetric, not transitive. When $A = B$ the sets are the same. When $A$ and $B$ share "
        r"exactly one coordinate the sets share a whole line and are partly shared. When they share none, the sets have "
        r"exactly the two common points $(x_A, y_B)$ and $(x_B, y_A)$, both inside the window. Two sets under Rule X are "
        r"never without a common point.",
        r"Deciding chain under Rule X when $A$ and $B$ share no coordinate: with $C = (x_A, y_B)$ we have $A\,R\,C$ "
        r"and $C\,R\,B$ but not $A\,R\,B$.",
        r"Challenge rules, shown only in Test and Refine and never loaded in the other tabs. Rule J: $P\,R\,Q$ when "
        r"$x_P(y_P - 1) = x_Q(y_Q - 1)$. Rule G: when $[x_P + y_P] = [x_Q + y_Q]$. Rule L: when $y_P + x_P^2 = y_Q + x_Q^2$. "
        r"Rule Y: when $x_P = x_Q$ or $x_P + y_P = x_Q + y_Q$. J, G and L are equivalence relations; Y is reflexive and "
        r"symmetric, not transitive.",
        r"Sets under the challenge rules. J: the curve $x(y - 1) = x_A(y_A - 1)$, two separate branches unless the right "
        r"side is $0$, when it is the lines $x = 0$ and $y = 1$ together. G: the slanted strip $n \le x + y < n + 1$ with "
        r"$n = [x_A + y_A]$, lower edge solid and included, upper edge dashed and excluded. L: the parabola "
        r"$y = -x^2 + (y_A + x_A^2)$. Y: the line $x = x_A$ together with the line $x + y = x_A + y_A$.",
        r"The default $S(A)$ under Rule K is $y = x^2 + 2$; points of it on the snap grid include $(0, 2)$, $(-1, 3)$ and "
        r"$(0.5, 2.25)$.",
    ],
    visual_response=[
        (r"Plots a test point",
         r"The invariant card writes the compared quantity at the test point beside its value at $A$; equal values leave a "
         r"filled cobalt dot, unequal ones a hollow magenta cross."),
        (r"Presses Trace",
         r"The set draws itself through the plotted dots in 200 ms and its equation appears beside it."),
        (r"Drags an anchor in Compare",
         r"Its set follows at once while a dashed dark slate ghost marks where it was when the drag began; the card names "
         r"how the two sets stand."),
        (r"Drags an anchor to another point of its own set",
         r"The new set settles exactly onto the ghost and the label 'same set' appears in amber."),
        (r"Gets two partly shared sets under Rule X",
         r"The common points or the common line are ringed, and the chain from $A$ through a common point to $B$ is drawn "
         r"with each step labelled related or not related."),
        (r"Presses Test",
         r"Each committed point is joined to its anchor with the compared quantities written at both ends; then the sets "
         r"concerned are traced."),
    ],
    feedback=[
        (r"Parameter change: a rule or an anchor",
         r"Immediate outside Test and Refine. Sets, equations and the invariant card update together and the previous set "
         r"stays as a faint dashed dark slate ghost until the next action."),
        (r"Correct move: a related point is plotted, or the demand of a tier is met",
         r"Immediate in Construct: 'Same value as at $A$, so this point is related.' Delayed in Test and Refine until Test. "
         r"Tier 1: 'Both branches belong to one set: a set need not be in one piece.' Tier 2: 'Closeness decides "
         r"nothing here; only the whole number below $x + y$ does.' Tier 3: 'Under an equivalence rule a common point "
         r"forces the two sets to be one; under Rule Y two different sets can share a point.'"),
        (r"Incorrect move: the point is not related, or the demand is not met",
         r"The student's own point is drawn where it was put, with the two unequal values written, for example "
         r"'$y - x^2 = 5$ here and $2$ at $A$'. In Test and Refine this appears only after Test. The strip never says "
         r"'wrong' and the point stays draggable."),
        (r"Invalid build: a point outside the window, or a trace asked too early",
         r"The box states the allowed range; the Trace button stays disabled and shows how many related points are still "
         r"needed."),
        (r"Relationship reached: two anchors give the same set",
         r"A 150 ms snap and the callout 'two names, one set: every point on it gives this set again'."),
        (r"Pattern discovered: two comparisons under Rule X have both met",
         r"The strip asks once, without answering: 'Can you place two anchors under this rule whose sets miss each other? "
         r"Predict, then search.' Under Rules K, H and F, after two comparisons with no common point: 'Can you make two sets "
         r"cross without coinciding?'"),
        (r"Stuck: three failed Tests, or 45 s without a change in Test and Refine",
         r"The three hint tiers are offered one at a time; elsewhere they are opened only from a collapsed hint drawer."),
        (r"Challenge completed: a tier is accepted",
         r"An insight card gives the number of Tests used and the invariant of the tier (a set of related points may "
         r"have two pieces; the whole number part of $x + y$ decides Rule G; a shared point forces equal sets under an "
         r"equivalence rule), then an edge case: 'tier 1: in Compare, put an anchor of Rule H on an axis and read its "
         r"set', 'tier 2: move one related point across a dashed edge and press Test again', 'tier 3: in Compare, try "
         r"anchors under Rule X that share one coordinate'. Open sandbox leads to Compare."),
        (r"Timing",
         r"Immediate in Construct and Compare. Delayed in Test and Refine until Test."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse, then a steady outline until the next action). Construct: the quantity "
        r"at $A$ on the invariant card. Compare: the two values on the card. Challenge tier 1: the anchor and the "
        r"product in the rule. Challenge tier 2: the expression $x_P + y_P$ in the rule. Challenge tier 3: the two "
        r"anchors of the "
        r"pair on screen.",
        r"Tier 2, conceptual nudge (a question). Construct: 'If you choose $x$ for a test point, what must $y$ be for the "
        r"two values to agree?' Compare: 'What would a point common to both sets say about the two values?' Challenge "
        r"tier 1: 'Which signs can $x$ and $y - 1$ take when their product is negative?' Challenge tier 2: 'Which whole "
        r"number does $x + y$ stand above at each of your points?' Challenge tier 3: 'If one point is related to both "
        r"anchors, what must the "
        r"transitive property then say, and does this rule have it?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Construct: $x = 0$ is typed for the test point and the "
        r"student solves for $y$. Compare: the quantity is written out at both anchors. Challenge tier 1: '$x = -3$ "
        r"needs $-3(y - 1) = -3$' and $(-3, 2)$ is placed; the student finds the point with $x > 0$. Challenge tier 2: "
        r"'$[0 + 1.9] = 1$' and the point $(0, 1.9)$ is placed; the student places the other points. A point placed by "
        r"a hint takes the first empty place, or the first place if none is empty. Challenge tier 3: the compared "
        r"quantity (or under Rule Y the two lines) is written out for the first unanswered pair; the student decides.",
    ],
    flow="Construct -> Test -> Compare -> Refine",
    phases=[
        dict(name="Tab 1 Construct",
             purpose=r"Build the set of points related to an anchor from tested points, then trace it.",
             prompt="Plot points related to the anchor, then trace the set.",
             controls=["Rule chips", "Test point", "Trace button"], feedback="immediate"),
        dict(name="Tab 2 Compare",
             purpose=r"Set two such sets side by side on one plane, including under the contrast rule.",
             prompt="Drag the anchors and compare their two sets.",
             controls=["Rule chips", "Anchor A", "Anchor B"], feedback="immediate"),
        dict(name="Tab 3 Test and Refine",
             purpose=r"Commit points or an answer that meets a demand, test it and refine it.",
             prompt="Choose a tier, commit your points or answer, then Test.",
             controls=["Challenge selector", "Test point", "No point button", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Rule J, $P\,R\,Q$ when $x_P(y_P - 1) = x_Q(y_Q - 1)$, with $A = (2, -0.5)$. Plot two points related to $A$, "
         r"different from $A$: one with $x < 0$ and one with $x > 0$.",
         r"Accepted at Test exactly when both points have $x(y - 1) = -3$, one has $x < 0$ and the other has $x > 0$ "
         r"and differs from $A$. Examples exist on the snap grid in both places. A point with another product is shown "
         r"with that product."),
        ("Boundary or misconception",
         r"Rule G, $P\,R\,Q$ when $[x_P + y_P] = [x_Q + y_Q]$. Place two unrelated points that differ by less than "
         r"$0.25$ in $x$ and in $y$, and two related points at least $3$ apart in $x$. Typed coordinates may be used.",
         r"Accepted at Test exactly when the first pair has $|x_P - x_Q| < 0.25$, $|y_P - y_Q| < 0.25$ and $[x_P + "
         r"y_P] \ne [x_Q + y_Q]$, and the second pair has $|x_U - x_V| \ge 3$ and $[x_U + y_U] = [x_V + y_V]$. The "
         r"first pair needs typed values, since two different snap grid points differ by at least $0.25$ in some "
         r"coordinate."),
        ("Inverse or synthesis",
         r"For each pair of anchors, plot a point related to both, other than the anchors, or answer that none exists: "
         r"Rule L, $y_P + x_P^2 = y_Q + x_Q^2$, with $(1, 1)$ and $(-2, -2)$; Rule L with $(1, 1)$ and $(0, 3)$; Rule "
         r"Y, $x_P = x_Q$ or $x_P + y_P = x_Q + y_Q$, with $(-3, 2)$ and $(2, -1)$.",
         r"Accepted at Test pair by pair. First pair: any point with $y = 2 - x^2$ other than the two anchors. Second "
         r"pair: the answer that none exists, since $y + x^2$ is $2$ at one anchor and $3$ at the other. Third pair: "
         r"$(-3, 4)$ or $(2, -3)$. The tier is done when all three have passed; after the third the tool shows that the "
         r"two anchors are "
         r"not related to each other."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the sets on the student's last screen: each anchor with the equation "
        r"or inequality of its set, how the two sets stand, and two sentences: under an equivalence rule every point "
        r"lies in its own set and two sets are the same or have no common point, whatever their shape; under a rule "
        r"that is not transitive, such as Rule X, two sets can meet without being the same, which no equivalence rule "
        r"allows. Exit actions: Open sandbox (Compare, with the rule and anchors last used there) and Next practice "
        r"problem."),
    reset=(
        r"Undo (button and Control+Z) reverses one plotted point, one trace, one anchor drag, one rule change or one Test "
        r"result, up to 30 steps. Reset opens a menu of Reset View (clears ghosts and rings), Reset Phase (Construct clears "
        r"points and traces and returns $A$ to $(1, 3)$ under Rule K; Compare returns both anchors to their defaults; Test "
        r"and Refine clears the points of the tier) and New Case (next rule in Construct and Compare, next tier in Test and "
        r"Refine). Tiers and pairs marked done stay done until a full reload."),
    constraints=[
        r"Colour tokens: anchor $A$ and its set cobalt #1D4ED8 (solid, 2.5 px); anchor $B$ and its set magenta #BE185D "
        r"(dashed); chains and strip edges teal #0F766E; shared points and the label 'same set' amber #B45309; ghosts and "
        r"axes dark slate #334155 (axes 1.5 px with arrow heads and italic labels); gridlines #E2E8F0, 1 px. Strips are "
        r"translucent and labelled; state is never shown by colour alone.",
        CONTRAST,
        r"The plane keeps equal unit lengths on both axes at every screen size.",
        r"All maths is typeset with KaTeX and coordinates use tabular numerals. At most 4 primary controls are visible in "
        r"any tab, at most 3 linked representations, and the plane takes at least 65% of the viewport.",
    ] + GUARDS,
    minutes=12,
)


# =====================================================================================================================
# T07  A rule on N with free first arrows and a shifted tail
# =====================================================================================================================
T07 = tool(
    tid="M12-CH01-T07",
    name="Spare Room on the Natural Numbers",
    class_subject=SUBJECT,
    chapter=CHAPTER_NAME,
    reference="section 1.3, pages 7 to 10",
    concept=r"One-one and onto for rules from $\mathbb{N}$ to $\mathbb{N}$ whose large inputs are all shifted alike: how the "
            r"shift fixes the difference between missed values and spare arrows.",
    category="Cat. 9: Pattern Exploration Tool",
    ui_pattern="UI 4: Mathematical Modelling Interface",
    objective=r"Construct functions on the natural numbers with chosen first arrows and a shifted tail, and infer when one "
              r"of one-one and onto can hold without the other.",
    experience=r"The student aims the first four arrows of a rule from $\mathbb{N}$ to $\mathbb{N}$, shifts every later arrow "
               r"by one whole number, and counts the values missed and the spare arrows. The difference of the two counts "
               r"refuses to change while the first arrows move, so a zero shift behaves like a finite set and any other shift "
               r"makes one of the two properties impossible.",
    initial_screen=(
        r"Tab 1 (Predict) is open in light mode on a 1280 by 720 reference screen, with the tabs 'Predict', 'Experiment', "
        r"'Observe and Explain' and 'Challenge' along the top and Undo and Reset at their right end. The canvas (70% of the "
        r"width) shows side by side the arrow diagram, with inputs $1$ to $18$ in one column and outputs $1$ to $14$ in "
        r"another, and a bar chart of the number of arrows arriving at each output $1$ to $14$. The head arrows $1 \to 1$, "
        r"$2 \to 2$, $3 \to 3$, $4 \to 4$ are solid cobalt; the tail arrows $n \to n + 2$ for $n \ge 5$ are dashed teal, "
        r"those that leave the column marked as continuing. The bar chart and the two counts are covered. A bottom dock holds "
        r"the question 'With $f(n) = n + 2$ for $n \ge 5$, can the first four arrows make $f$ both one-one and onto?' with "
        r"the answers Yes and No and a Lock button. The right rail (30%) is an empty record table with the columns shift, "
        r"missed $M$ and spare $E$. The one line prompt sits beside the question and an empty feedback strip (the strip) lies "
        r"under the canvas."),
    objects=[
        ("Prediction buttons", "two answer chips with a lock",
         r"Yes or No to the question of the dock; Lock commits it. Default: no answer. Until the lock the head arrows cannot "
         r"be moved and the counts stay covered."),
        ("Head arrows", "four draggable arrow ends",
         r"The values $f(1), f(2), f(3), f(4)$, each any of $1$ to $9$; default $1, 2, 3, 4$. The end snaps to the nearest "
         r"output within 20 px; a value can also be typed beside its input."),
        ("Tail shift stepper", "whole number stepper with a typed box",
         r"$f(n) = n + s$ for $n \ge 5$ with $s$ a whole number, in steps of $1$; default $s = 2$. In Experiment and "
         r"Observe and Explain $s$ runs from $-2$ to $2$; in the Challenge tab, and in every tab once all three tiers "
         r"are done, from $-4$ to $4$. The box accepts a typed whole number in the range on offer."),
        ("Record button", "outlined button",
         r"Adds the current head, shift, $M$ and $E$ as a row of the record table; at most $12$ rows, the oldest folding "
         r"away."),
        ("Formula box", "typed expression with a maths keypad",
         r"An expression in $s$ proposed as the value of $M - E$. Default empty. Entering it tests it against every recorded "
         r"row and every shift."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3; tier 1 selected on first opening; a completed tier shows the word done."),
        ("Test button", "solid primary button",
         r"Present only in the Challenge tab. Judges the committed head arrows and shift."),
    ],
    representations=[r"arrow diagram from the inputs to the outputs",
                     r"bar chart of arrows arriving at each output, headed by the counts $M$ and $E$",
                     r"record table of shift, $M$ and $E$"],
    actions=[
        r"Commit an answer to the opening question.",
        r"Drag the four head arrows to other outputs.",
        r"Step or type the shift of all the later arrows.",
        r"Record functions and compare the rows.",
        r"Type a formula for $M - E$ and see it tested.",
        r"Choose a challenge tier, build the function and press Test.",
    ],
    behaviour=[
        r"Every choice of the four values from $1$ to $9$ and of $s$ from $-4$ to $4$ is a function from $\mathbb{N}$ to "
        r"$\mathbb{N}$, since $n + s \ge 1$ for $n \ge 5$; there are $9^4 \times 9 = 59049$ choices. The shifts $\pm "
        r"3$ and $\pm 4$ are kept out of the free tabs until all three tiers are done, so no function that a tier asks "
        r"for can be built there beforehand. The Challenge tab keeps its own head and shift; leaving it restores those "
        r"last used in the other tabs.",
        r"The inputs $1$ to $18$ are drawn, enough to show every arrow that reaches the outputs $1$ to $14$; arrows to "
        r"outputs above $14$ leave the column with the note 'continues in the same way'.",
        r"An arrow end released away from the output column, or on an input, returns to where it was; a typed value outside "
        r"its range is refused with the range stated.",
        r"With the keyboard, Tab picks a head arrow, the up and down keys move its end, and plus and minus change the shift.",
        r"The formula box accepts whole numbers, $s$, plus, minus, times and brackets; any expression equal to $s$ for all "
        r"nine shifts is accepted. Anything else is shown against a built function where it gives another number.",
        r"In the Challenge tab the bar chart, both counts and the verdicts are covered until Test. Test has no attempt limit "
        r"and the arrows stay editable.",
    ],
    rules=[
        r"The values $f(1), \ldots, f(4)$ are chosen freely, and $f(n) = n + s$ for $n \ge 5$.",
        r"$M$ is the number of natural numbers that receive no arrow. $E$ is the number of spare arrows: each output that "
        r"receives $k \ge 1$ arrows adds $k - 1$. Every output $y \ge 10$ receives exactly one arrow, so both counts are "
        r"computed exactly from the outputs $1$ to $9$.",
        r"$f$ is one-one exactly when $E = 0$ and onto exactly when $M = 0$.",
        r"$M - E = s$ for every function of the tool. Formal note, on demand: for a large $N$, the arrows into $1$ to $N$ "
        r"are the $4$ head arrows and the $N - s - 4$ tail arrows, $N - s$ in all; counted by outputs they are $N - M + E$.",
        r"If $s > 0$ then $M \ge s$, so $f$ is never onto. If $s < 0$ then $E \ge -s$, so $f$ is never one-one. If $s = 0$ "
        r"then $M = E$, so $f$ is one-one exactly when it is onto, and it is both exactly when the head values are "
        r"$1, 2, 3, 4$ in some order.",
        r"The correct answer to the opening question is No. One-one functions with $s = 2$ exist, with $M = 2$.",
    ],
    visual_response=[
        (r"Locks the prediction",
         r"The bar chart and the counts uncover, the head arrows wake and the dock changes to the tail shift stepper "
         r"and the Record button."),
        (r"Moves a head arrow",
         r"The arrow travels in 200 ms; the bars of the output it left and the output it reached change, empty outputs get a "
         r"dashed magenta ring labelled 'missed' and outputs with two or more arrows an amber bracket labelled 'spare'."),
        (r"Changes the shift",
         r"All tail arrows tilt together, the bars update, and the previous bars stay as dashed dark slate outlines."),
        (r"Presses Record",
         r"A row slides into the record table with the shift, $M$ and $E$ and a small copy of the head arrows."),
        (r"Enters a formula",
         r"Each recorded row gets a teal tick or shows the two unequal numbers; an accepted formula frames the table in "
         r"amber."),
        (r"Presses Test",
         r"The chart uncovers for the committed function and each demand of the tier is listed with a tick or with the "
         r"outputs that break it."),
    ],
    feedback=[
        (r"Parameter change: a head arrow or the shift",
         r"Immediate outside the Challenge tab. The strip names what changed, such as 'output $5$ is now reached', and the "
         r"previous bars stay as faint dashed dark slate ghosts until the next move."),
        (r"Correct move: a formula is accepted, or the demand of a tier is met",
         r"Delayed until Test in the Challenge tab. Formula: 'It matches every function this tool can build.' Tier 1: "
         r"'No output has two arrows and exactly your three outputs are left empty.' Tier 2: 'Every output is reached "
         r"although one of them holds four arrows.' Tier 3: 'Five missed and two spare force the shift between them.'"),
        (r"Incorrect move: the formula or the demand is not met",
         r"The student's own function is carried out: empty outputs and crowded outputs are marked beside those asked for, "
         r"or the formula's value is written beside $M - E$ for one recorded row. The strip never says 'wrong'."),
        (r"Invalid build: an arrow end off the output column, or a value outside its range",
         r"The arrow returns, and the strip states the condition: a head arrow must end at one of the outputs $1$ to $9$, "
         r"and the shift is a whole number in the range on offer."),
        (r"Relationship reached: one-one and onto together",
         r"A 150 ms snap and the callout 'each natural number receives exactly one arrow'."),
        (r"Pattern discovered: three recorded rows share a shift but differ in M",
         r"The strip asks once, without answering: 'What stays the same in these rows? Predict it for another shift before "
         r"you build one.'"),
        (r"Stuck: three failed Tests, or 45 s without a change in the Challenge tab",
         r"The three hint tiers are offered one at a time; elsewhere they are opened only from a collapsed hint drawer."),
        (r"Challenge completed: a tier is accepted",
         r"An insight card gives the number of Tests used and the invariant $M - E = s$ read from the student's own "
         r"function, then an edge case: 'tier 1: keep the head and set the shift to $0$', 'tier 2: remove one spare arrow "
         r"and see which count has to follow', 'tier 3: find another shift for which your head still works, or say why none "
         r"does'. Open sandbox leads to Experiment."),
        (r"Timing",
         r"Immediate in Experiment and Observe and Explain, locked in Predict until commitment, delayed in the Challenge tab "
         r"until Test."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse, then a steady outline until the next action). Experiment and "
        r"Observe and Explain: all outputs marked missed or spare. Challenge tier 1: the outputs $2$, $5$ and $7$. "
        r"Challenge tier 2: the output $2$. "
        r"Challenge "
        r"tier 3: the headings of the two counts.",
        r"Tier 2, conceptual nudge (a question). Experiment and Observe and Explain: 'When you move one head arrow, "
        r"which two counts can change, and in which directions?' Challenge tier 1: 'With no spare arrow, what decides "
        r"how many values are missed?' Challenge "
        r"tier 2: 'How many spare arrows does an output with four arrows hold, and how many values may be missed?' "
        r"Challenge tier 3: 'Which single shift fits these two counts?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Experiment and Observe and Explain: one head "
        r"arrow is moved from a spare place to a missed output, or if there is no spare arrow one arrow is moved onto a "
        r"reached output, and both counts are "
        r"read before and after. Challenge tier 1: 'Three missed and none spare means $s = 3$' and the shift is set; "
        r"the student aims the head. Challenge tier 2: 'Three spare and none missed means $s = -3$' and the shift is "
        r"set; the student aims the head. Challenge tier 3: '$5 - 2 = 3$' and the shift is set to $3$; the student aims "
        r"the head.",
    ],
    flow="Predict -> Experiment -> Observe -> Explain",
    phases=[
        dict(name="Tab 1 Predict",
             purpose=r"Commit to an answer about a shifted rule before any count is shown.",
             prompt="Answer the question and lock it before moving an arrow.",
             controls=["Prediction buttons"], feedback="immediate"),
        dict(name="Tab 2 Experiment",
             purpose=r"Move the first arrows and the tail and gather cases.",
             prompt="Aim the arrows, change the shift and record your functions.",
             controls=["Head arrows", "Tail shift stepper", "Record button"], feedback="immediate"),
        dict(name="Tab 3 Observe and Explain",
             purpose=r"Propose what the recorded rows have in common and test it against new cases.",
             prompt="Type a formula for the difference and try to defeat it.",
             controls=["Head arrows", "Tail shift stepper", "Record button", "Formula box"], feedback="immediate"),
        dict(name="Tab 4 Challenge",
             purpose=r"Construct a function with demanded counts and test it.",
             prompt="Choose a tier, build the function, then press Test.",
             controls=["Challenge selector", "Head arrows", "Tail shift stepper", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Build a one-one function whose only missed values are $2$, $5$ and $7$.",
         r"Accepted at Test exactly when $s = 3$ and the values $f(1), \ldots, f(4)$ are $1, 3, 4, 6$ in any order "
         r"($24$ functions). Otherwise the crowded outputs and the missed outputs of the student's function are marked "
         r"beside $2$, $5$ and $7$."),
        ("Boundary or misconception",
         r"Build an onto function in which the output $2$ receives four arrows and every other output exactly one.",
         r"Accepted at Test exactly when $s = -3$, one head arrow ends at $1$ and the other three end at $2$ ($4$ "
         r"functions). Otherwise the number of arrows at each output that differs from the demand is written on its "
         r"bar."),
        ("Inverse or synthesis",
         r"Build a function that misses exactly five natural numbers and has exactly two spare arrows.",
         r"Accepted at Test exactly when $M = 5$ and $E = 2$. This forces $s = 3$; $2310$ functions of the tool "
         r"qualify. "
         r"Otherwise both counts of the student's function are written beside the demand."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the student's last function: its head values and tail rule, the list "
        r"of missed values, the spare arrows, the verdicts on one-one and onto, and two sentences: for the functions built "
        r"here the missed values minus the spare arrows equal the shift; a shift of $0$ lets one-one and onto come only "
        r"together, as on a finite set, while a positive shift rules out onto and a negative one rules out one-one. "
        r"Exit actions: Open sandbox (Experiment; once all three tiers are done with the last function, before that "
        r"with the function last used there) and Next practice problem."),
    reset=(
        r"Undo (button and Control+Z) reverses one arrow move, one shift step, one recorded row, one formula or one Test "
        r"result, up to 30 steps; it never undoes the locked prediction. Reset opens a menu of Reset View (clears ghosts and "
        r"marks), Reset Phase (Experiment and Observe and Explain return to head $1, 2, 3, 4$ with $s = 2$ and keep the "
        r"record table; Challenge returns the same default for the chosen tier) and New Case (the next shift in Experiment "
        r"and Observe and Explain, the next tier in Challenge). The record table, the prediction and tiers marked done stay "
        r"until a full reload."),
    constraints=[
        r"Colour tokens: head arrows cobalt #1D4ED8 (solid, draggable ends 12 px with a halo); tail arrows teal #0F766E "
        r"(dashed, labelled with the rule); missed outputs magenta #BE185D (dashed ring and the word 'missed'); spare arrows "
        r"amber #B45309 (bracket and the word 'spare'); ghosts dark slate #334155; dividers slate #94A3B8. State is never "
        r"shown by colour alone.",
        CONTRAST,
        r"All maths is typeset with KaTeX and counts use tabular numerals. At most 4 primary controls are visible in any "
        r"tab (the four head arrows count as one), at most 3 linked representations, and the diagram with the chart takes "
        r"at least 65% of the viewport. No coordinate plane is used.",
    ] + GUARDS,
    minutes=12,
)


# =====================================================================================================================
# T08  Chains of functions: order and domain
# =====================================================================================================================
MACHINES = (r"$a(t) = t + 3$, $d(t) = 2t$, $s(t) = t^2$, $m(t) = t - 4$ and $n(t) = -t$, each from $\mathbb{R}$ to "
            r"$\mathbb{R}$, and $w(t) = \sqrt{t}$, which accepts only $t \ge 0$")

T08 = tool(
    tid="M12-CH01-T08",
    name="Composite Function Target Builder",
    class_subject=SUBJECT,
    chapter=CHAPTER_NAME,
    reference="section 1.4, pages 12 to 13",
    concept=r"Composition as an ordered chain: what changing the order of two functions does, and the need for every output "
            r"of the first to be an input of the second.",
    category="Cat. 13: Game-Based Mathematical Challenge",
    ui_pattern="UI 3: Algebraic Manipulation Interface",
    objective=r"Construct chains of functions that match a target composite on all real numbers, and predict how swapping the "
              r"order of two functions changes the result.",
    experience=r"The student predicts, probes and launches short chains of simple functions and watches the composite formula "
               r"grow by one substitution at each stage. Swapping two of them may leave a single input in agreement, change "
               r"nothing at all, never agree, or leave whole stretches of inputs with no output.",
    initial_screen=(
        r"Tab 1 (Predict) is open in light mode on a 1280 by 720 reference screen, with the tabs 'Predict', 'Experiment', "
        r"'Observe and Explain' and 'Challenge' along the top and Undo and Reset at their right end. The derivation canvas "
        r"(65% of the width) shows two chain strips for the pair $a(t) = t + 3$ and $s(t) = t^2$: the upper strip $x$ into "
        r"$a$ into $s$, headed $s \circ a$, and the lower strip $x$ into $s$ into $a$, headed $a \circ s$; the formula lines "
        r"under both are covered. The right rail (35%) holds the four pair chips and the question 'At how many real inputs "
        r"do the two chains give the same output?' with four answer chips and a Lock button. A history bar along the "
        r"bottom and the table of probed inputs under the strips are empty, the graph panel is folded at the right "
        r"edge, the one line prompt sits beside the answers and an empty "
        r"feedback strip (the strip) lies under the canvas."),
    objects=[
        ("Pair chips", "four preset chips",
         r"The pairs $(a, s)$ (default), $(a, m)$, $(n, a)$ and $(s, w)$, with " + MACHINES + r"."),
        ("Prediction chips", "four answer chips",
         r"None; exactly one; infinitely many but not all; every real input. Default: none chosen."),
        ("Lock button", "solid primary button",
         r"Enabled once an answer chip is chosen. It commits the prediction for the current pair and uncovers its formulas."),
        ("Probe input", "draggable marker on a number line with a typed box",
         r"$x$ from $-6$ to $6$ in steps of $0.5$ by dragging; the box accepts decimals with at most $3$ places or fractions "
         r"with a denominator up to $100$, from $-100$ to $100$. Default $x = 1$."),
        ("Graph toggle", "outlined toggle",
         r"Opens or folds the linked graph panel, $-6 \le x \le 6$ and $-20 \le y \le 20$, which draws the composites "
         r"on screen. In the Challenge tab the panel is open without the toggle and shows the target alone until "
         r"Launch."),
        ("Chain builder", "tray of function cards and three ordered slots",
         r"The free tray of Observe and Explain holds $a, s, n, w$; the Challenge tab, and Observe and Explain once "
         r"all three tiers are done, holds all six $a, d, s, m, n, w$. Cards are dragged, or sent with Enter, into the "
         r"slots; the left slot acts first, slots "
         r"fill from the left and each card is used at most once in a chain. A card tapped in a slot returns to the "
         r"tray and any cards to its right move one slot left. "
         r"Default: all slots empty."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3; tier 1 selected on first opening; a completed tier shows the word done."),
        ("Launch button", "solid primary button",
         r"Present only in the Challenge tab. Enabled when at least one slot is filled. Compares the "
         r"chain with the demand of the tier."),
    ],
    representations=[r"chain strips with the formula grown one substitution per line",
                     r"table of probed inputs and their outputs",
                     r"foldable graph of the composites and of the target"],
    actions=[
        r"Choose a pair, predict how often the two orders agree and lock the answer.",
        r"Drag or type a probe input and follow it through both chains.",
        r"Drag function cards into slots and read each substitution.",
        r"Reload an earlier chain from the history bar and branch from it.",
        r"Choose a challenge tier, build a chain and press Launch.",
    ],
    behaviour=[
        r"A chain with the cards $c_1, c_2, c_3$ from the left is the composite $c_3 \circ c_2 \circ c_1$; its formula lines "
        r"are $c_1(x)$, then $c_2$ of that expression, then $c_3$ of that, each simplified on a tap.",
        r"Formulas of a pair stay covered, and the probe runs nothing, until its prediction is locked; choosing a pair "
        r"without a locked prediction in Experiment opens Tab 1 Predict for it.",
        r"When a probe sends a negative number into $w$, that chain stops there: the slot of $w$ is highlighted, the "
        r"condition $t \ge 0$ is written beside the offending value and the table shows 'no output'.",
        r"The tool decides equality of two chains exactly from their formulas and domains, computed in advance for all "
        r"$6 + 30 + 120 = 156$ chains; the probes and the graph never decide it.",
        r"A card cannot be dropped into a slot that leaves a gap to its left; it slides to the first free slot. Dropped "
        r"outside the slots it returns to the tray.",
        r"The history bar belongs to Observe and Explain and keeps its last $10$ chains; tapping one reloads it "
        r"without erasing the later ones.",
        r"The cards $d$ and $m$ are not in the free tray before all three tiers are done ($m$ is met earlier only "
        r"inside the pair $(a, m)$), so no target of a tier can be assembled there beforehand. In the Challenge tab the "
        r"slots show card names only: no formula line, simplification or drawing of the student's chain appears until "
        r"Launch. Launch has no attempt limit and the chain stays editable.",
    ],
    rules=[
        r"The cards are " + MACHINES + r".",
        r"The domain of a chain is the set of real $x$ at which every card receives an input it accepts. A chain is a "
        r"function on $\mathbb{R}$ only when its domain is all of $\mathbb{R}$. Two chains are the same function exactly when "
        r"they have the same domain and the same value at each of its points.",
        r"Pair $(a, s)$: $s \circ a(x) = (x + 3)^2$ and $a \circ s(x) = x^2 + 3$ agree only at $x = -1$, where both are $4$: "
        r"exactly one. Pair $(a, m)$: both orders give $x - 1$: every real input. Pair $(n, a)$: $a \circ n(x) = 3 - x$ and "
        r"$n \circ a(x) = -x - 3$: none. Pair $(s, w)$: $w \circ s(x) = |x|$ on $\mathbb{R}$ and $s \circ w(x) = x$ only for "
        r"$x \ge 0$: they agree for every $x \ge 0$ and only one of them exists for $x < 0$: infinitely many but not all.",
        r"Domains with $w$: $w$ alone and $d$ then $w$ need $x \ge 0$; $a$ then $w$ needs $x \ge -3$; $m$ then $w$ needs "
        r"$x \ge 4$; $n$ then $w$ needs $x \le 0$; $s$ then $w$ accepts every $x$; $s$, $m$, $w$ needs $|x| \ge 2$; $s$, $n$, "
        r"$w$ accepts only $x = 0$.",
        r"Among the six cards, two different ones give the same function in both orders only for the pairs $\{a, m\}$ and "
        r"$\{d, n\}$.",
        r"Incorrect chains are compared with the target at $x = 0, 1, -1, 2, -2, 5$ in that order, and then at further "
        r"integers if needed; the first input with a different value or no output is quoted.",
    ],
    visual_response=[
        (r"Locks a prediction",
         r"Both formula strips uncover line by line in 200 ms and the answer stays written beside them."),
        (r"Moves the probe",
         r"A token labelled with the current value travels through each strip; the two outputs stand side by side and a row "
         r"is added to the table."),
        (r"Opens the graph",
         r"The two composites are drawn, one solid and one dashed, each labelled; a break in a domain shows as an end point "
         r"and the note 'no output here'."),
        (r"Puts a card in a slot",
         r"Outside the Challenge tab, a new formula line appears under the strip with the earlier expression boxed "
         r"inside it."),
        (r"Presses Launch",
         r"The student's composite is simplified and drawn over the target; matching curves lock into one, otherwise the "
         r"first differing input is marked on both curves."),
    ],
    feedback=[
        (r"Parameter change: a pair, a probe or a card",
         r"Immediate outside the Challenge tab. Strips, table and graph update together; the previous composite stays as a "
         r"faint dashed dark slate ghost on the graph until the next change."),
        (r"Correct move: a prediction matches, or a chain meets the demand",
         r"Predictions are judged once both strips have been probed at three inputs: 'Your answer agrees with the two "
         r"formulas.' Delayed until Launch in the Challenge tab. Tier 1: 'The part inside the square was complete before $s$ "
         r"acted.' Tier 2: 'Squaring and then taking the root removes the sign: the result is the modulus, not the inner "
         r"expression.' Tier 3: 'Two of the three cards may change places; the third may not.'"),
        (r"Incorrect move: the prediction or the chain does not fit",
         r"The student's own prediction or chain is carried out beside the facts: both formulas with their difference, or the "
         r"student's curve beside the target with one input and both values, such as 'at $x = 0$ yours gives $-8$, the target "
         r"$16$'. The strip never says 'wrong' and the chain stays editable."),
        (r"Invalid build: a card receives an input it cannot accept",
         r"The slot of $w$ resists with a highlighted frame and the line 'needs $t \ge 0$', with the inputs that break it; in "
         r"the Challenge tab this is shown after Launch as 'not a function on all of $\mathbb{R}$'."),
        (r"Relationship reached: the two orders are one function",
         r"A 150 ms snap and the callout 'same domain and same value at every input: here the order does not matter'."),
        (r"Pattern discovered: a probe where two orders agree is followed by one where they differ, or two different "
         r"chains give one formula",
         r"The strip asks once, without answering: 'What would one probe have to show to settle whether two chains are "
         r"one function?' or 'Which step made no difference between your two chains? Predict another chain where it "
         r"will make none, then build it.'"),
        (r"Stuck: three failed Launches, or 45 s without a change in the Challenge tab",
         r"The three hint tiers are offered one at a time; elsewhere they are opened only from a collapsed hint drawer."),
        (r"Challenge completed: a tier is accepted",
         r"An insight card gives the number of Launches used and the invariant of the tier (the first card acts first; a "
         r"square root of a square is the modulus; some swaps keep the function and others do not), then an edge case: 'tier "
         r"1: swap the first two cards and find an input that now differs', 'tier 2: move $w$ before $s$ and read the domain', "
         r"'tier 3: put $s$ last and compare'. Open sandbox leads to Observe and Explain."),
        (r"Timing",
         r"Locked in Predict until commitment, immediate in Experiment and Observe and Explain, delayed in the Challenge tab "
         r"until Launch."),
    ],
    hints=[
        r"Tier 1, visual spotlight (one 200 ms pulse, then a steady outline until the next action). Experiment and "
        r"Observe and Explain: the output boxes of the strips. Challenge tier 1: the lowest point of the target graph. "
        r"Challenge tier 2: the corner of the "
        r"target graph. Challenge tier 3: the part of the target graph below the horizontal axis.",
        r"Tier 2, conceptual nudge (a question). Experiment and Observe and Explain: 'Which card does your probe meet "
        r"first?' Challenge "
        r"tier 1: 'If a square is the last thing done, what must it receive?' Challenge tier 2: 'Which two cards in a row can "
        r"turn a negative number into the matching positive one?' Challenge tier 3: 'Which of your cards can change places "
        r"without altering a single output?'",
        r"Tier 3, worked micro-step (one step, the student finishes). Experiment: the probe $x = 0$ is carried through "
        r"one strip stage by stage; the student does the other. Observe and Explain: the first stage of the student's "
        r"chain at $x = 0$ is written out and the student continues. Challenge tier 1: $s$ is placed in the third slot "
        r"with the note "
        r"'the first two cards must build $2x - 4$'. Challenge tier 2: $m$ is placed in the first slot, giving $x - 4$; the "
        r"student removes its sign. Challenge tier 3: $s$ is placed in the first slot, giving $x^2$; the student orders two "
        r"more cards.",
    ],
    flow="Predict -> Experiment -> Observe -> Explain",
    phases=[
        dict(name="Tab 1 Predict",
             purpose=r"Commit to how often the two orders of a pair agree before any formula is shown.",
             prompt="Predict how often the two chains agree, then lock.",
             controls=["Pair chips", "Prediction chips", "Lock button"], feedback="immediate"),
        dict(name="Tab 2 Experiment",
             purpose=r"Probe both orders of each locked pair and compare formulas and graphs.",
             prompt="Probe inputs and compare the two orders line by line.",
             controls=["Pair chips", "Probe input", "Graph toggle"], feedback="immediate"),
        dict(name="Tab 3 Observe and Explain",
             purpose=r"Assemble own chains and explain each formula as a substitution.",
             prompt="Drag cards into the slots and read each substitution.",
             controls=["Chain builder", "Probe input", "Graph toggle"], feedback="immediate"),
        dict(name="Tab 4 Challenge",
             purpose=r"Build chains that hit a target composite and launch them.",
             prompt="Choose a tier, build the chain, then press Launch.",
             controls=["Challenge selector", "Chain builder", "Launch button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Build $h : \mathbb{R} \to \mathbb{R}$, $h(x) = (2x - 4)^2$, with three cards.",
         r"Accepted at Launch exactly for the chain $d$, $m$, $s$ from the left, that is $s \circ m \circ d$; it is the only "
         r"chain of at most three different cards equal to $h$ on all of $\mathbb{R}$."),
        ("Boundary or misconception",
         r"Build $h : \mathbb{R} \to \mathbb{R}$, $h(x) = |x - 4|$, with three cards.",
         r"Accepted at Launch exactly for the chain $m$, $s$, $w$ from the left; it is the only chain equal to $h$ on all of "
         r"$\mathbb{R}$. The chain $m$, $w$, $s$ is shown as $x - 4$ defined only for $x \ge 4$."),
        ("Inverse or synthesis",
         r"Build two different chains that each give $h(x) = -2x^2$ on $\mathbb{R}$, then a chain of the same three cards "
         r"that gives a different function.",
         r"Launch once for each chain. The first two passes are the chains $s$, $d$, $n$ and $s$, $n$, $d$ from the left, the "
         r"only chains equal to $h$. The third passes for any other order of $s$, $d$, $n$: $d, s, n$ gives $-4x^2$; "
         r"$d, n, s$ and $n, d, s$ give $4x^2$; $n, s, d$ gives $2x^2$."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the student's last launched or built chain: the cards in order, the "
        r"composite in symbols with its domain, and two sentences: in $g \circ f$ the function $f$ acts first and every value "
        r"of $f$ must be an input of $g$; changing the order may change the function, keep it, or lose inputs, so one input "
        r"with different results proves two composites differ while one agreement proves nothing. Exit actions: Open "
        r"sandbox (Observe and Explain; once all three tiers are done with the last chain, before that with the last "
        r"chain built there) and Next practice problem."),
    reset=(
        r"Undo (button and Control+Z) reverses one card move, one probe, one pair change or one Launch result, up to 30 "
        r"steps; it never undoes a locked prediction. Reset opens a menu of Reset View (folds the graph and clears ghosts), "
        r"Reset Phase (Experiment returns the probe to $x = 1$; Observe and Explain and Challenge empty the slots) and New "
        r"Case (the next pair, or in Challenge the next tier). Predictions, the history bar, chains already passed in tier 3 "
        r"and tiers marked done stay until a full reload."),
    constraints=[
        r"Colour tokens: the first composite or the student's chain cobalt #1D4ED8 (solid, 2.5 px); the second composite or "
        r"the target magenta #BE185D (dashed, 2 px); substituted inner expressions boxed in teal #0F766E; a broken domain condition "
        r"and a locked match amber #B45309 with words; ghosts and axes dark slate #334155 (axes 1.5 px with arrow heads and "
        r"italic labels); gridlines #E2E8F0, 1 px. State is never shown by colour alone.",
        CONTRAST,
        r"All maths is typeset with KaTeX; the table uses tabular numerals. At most 4 primary controls are visible in any "
        r"tab (the tray with its slots counts as one), at most 3 linked representations, and the canvas takes at least 65% "
        r"of the viewport. The graph is a function graph with each axis labelled with its own scale.",
    ] + GUARDS,
    minutes=12,
)


# =====================================================================================================================
# Allocation and triage
# =====================================================================================================================
TOOLS = {
    "Transitive Relations": T01,
    "Equivalence Relations": T05,
    "The Class of an Element": T02,
    "Classes Divide the Whole Set": T06,
    "One Formula, Different Sets": T03,
    "Rules Given in Pieces": T07,
    "Composition of Two Functions": T08,
    "Invertible Functions and the Inverse": T04,
}

TRIAGE = [
    ("1.1 Introduction: relations as links, and the recall of relations and functions (pp. 1 to 2)",
     "Low", "Orientation and recall",
     "None; N/A",
     "No",
     "Context only: nothing to construct, test or compare (Gate A: 0 of 4 factors). The introduction video and image "
     "carry it."),
    ("1.2 A relation as a set of ordered pairs and the notation $a\\,R\\,b$ (pp. 1 to 2)",
     "Low", "Reading and writing pairs (notation)",
     "Choosing pairs from a product; N/A",
     "No",
     "Gate A fails: the one slip, expecting a recognisable link, is met by the card's own pen and paper exploration and a "
     "video (Gate C12). The pair grid of Tool 1, one card group later, lets the student choose pairs freely."),
    ("1.2 Empty, universal and trivial relations (p. 2)",
     "Low", "Reading two extreme cases",
     "Load the empty and the full relation and read the three tests; Cat. 2",
     "Merge into Tool 1",
     "Too small for a tool of its own (Gate C9 and C10): both appear as start relations of Tool 1, where the empty relation "
     "shows how a test can pass with nothing to check. The definitions themselves stay with the card and Example 1."),
    ("1.2 Reflexive, symmetric and transitive relations (p. 2)",
     "High", "Constructive and experimental: decide each property from the pairs and find the pair that breaks it",
     "Build a relation on a grid and an arrow diagram, read witnesses, repair chains and meet demands; Cat. 2",
     "Yes (Tool 1)",
     "Gate A: abstract if then conditions, documented misconceptions (some pairs $(x, x)$ are enough; a relation with no "
     "chain cannot be transitive) and linked pair, arrow and verdict registers. Gate B: counterexample construction. A "
     "video cannot show the consequences of the student's own relation."),
    ("1.2 Equivalence relations: the definition, and proving or disproving the three properties for rules on infinite "
     "sets (pp. 2 to 3)",
     "High", "Experimental: see what one test can settle when the pairs cannot be listed",
     "Predict verdicts, run chosen and random tests, trap counter-examples, open general arguments; Cat. 8",
     "Yes (Tool 5)",
     "Gate A: abstract if then conditions over infinitely many elements and the misconceptions that passing tests prove a "
     "property and that a test with a false premise counts. Gate B: repeated random experimentation and breaking "
     "hypotheses. Not a setting of Tool 1, where every pair can be listed and nothing stays unseen. Writing the proof "
     "itself stays with videos, the partly worked example and the solved examples."),
    ("1.2 Equivalence classes and how they divide a set; even and odd integers (p. 4)",
     "High", "Comparative: see how the sets of related elements sit against each other, and what breaks when a property "
     "fails",
     "Collect sets of related elements, compare two under rules failing one property, group elements; Cat. 11",
     "Yes (Tool 2)",
     "Gate A: high abstractness, the documented misconception that two classes may overlap partly, and linked element, set "
     "and pair registers. Gate B: reasoning from counterexamples. Distinct from Tool 1: whole sets are collected and "
     "compared, no pair is toggled."),
    ("1.2 An equivalence relation divides an arbitrary set into mutually disjoint classes (p. 4)",
     "High", "Constructive and visual: meet classes of an infinite set that cannot be listed, as sets with a shape",
     "Plot points related to an anchor on the plane, trace the sets, drag anchors and compare; Cat. 2",
     "Yes (Tool 6)",
     "Gate A: high abstractness hiding a geometric picture, a visual barrier and linked rule, value and equation registers. "
     "Gate B: construction and direct manipulation, with a contrast rule that breaks the pattern. It needs a coordinate "
     "plane and drag testing, which the finite number tiles of Tool 2 cannot give."),
    ("1.2 A grouping gives an equivalence relation back; remainders on division by 3 (p. 4)",
     "Medium", "Constructive: pass from a division of a set to a relation",
     "Drag elements into boxes and read the related pairs; Cat. 11",
     "Merge into Tool 2",
     "It is the same invariant read backwards on the same elements, so it is a tab of Tool 2, not a second tool (Gate C10, "
     "anti-pattern 9). Remainders on division by 3 are left to the card and its video."),
    ("1.3 One-one, many-one, onto and bijective functions on finite sets; the four mapping diagrams (pp. 7 to 8)",
     "Medium", "Reading definitions from arrows (visual)",
     "None; N/A",
     "No",
     "Gate C12: four fixed diagrams with a video and static figures show shared images and unused elements completely. "
     "The student meets arrow construction in Tools 7 and 4."),
    ("1.3 Testing a rule on $\\mathbb{N}$, $\\mathbb{Z}$ and $\\mathbb{R}$, and what a graph shows (pp. 8 to 11)",
     "High", "Experimental and visual: see that the verdicts belong to rule, domain and co-domain together",
     "Move the ends of domain and co-domain, switch reals and integers, probe with a horizontal line; Cat. 4",
     "Yes (Tool 3)",
     "Gate A: a visual barrier, the documented misconception that onto depends only on the formula, and linked graph, set "
     "and verdict registers. Gate B: direct manipulation of the sets and counterexample inputs. A video fixes one choice "
     "of sets; here the student makes them."),
    ("1.3 Rules given in pieces on $\\mathbb{N}$; finite sets, one-one exactly when onto, and why infinite sets differ "
     "(pp. 9 to 10)",
     "High", "Constructive and pattern seeking: find what makes room on an infinite set",
     "Aim the first arrows, shift the rest, count missed values and spare arrows and test a formula; Cat. 9",
     "Yes (Tool 7)",
     "Gate A: high abstractness of an infinite domain and the documented misconception that a one-one function from a set "
     "to itself must be onto. Gate B: construction and testing a general formula against cases. The finite case is the "
     "zero shift; a video can show two infinite examples but not the student's own attempts to get both properties. The "
     "proof for finite sets stays with its card and Examples 13 and 14."),
    ("1.4 Composition of two functions (p. 12)",
     "Medium", "Constructive: assemble functions in order and learn what the order and the sets decide",
     "Predict, probe both orders, chain functions to hit a target; Cat. 13",
     "Yes (Tool 8)",
     "Gate A: the documented misconception that both orders give one function, the unnoticed condition on which values the "
     "second function accepts, and linked chain, formula and graph registers. Gate B: construction under constraints and "
     "testing predictions. Routine substitution itself stays with videos, the worked cards and the solved examples."),
    ("1.4 Invertible functions and the inverse; invertible exactly when one-one and onto (pp. 12 to 13)",
     "High", "Constructive: build the inverse, and learn from a failed build what an inverse needs",
     "Draw return arrows, test both compositions, remove elements until an inverse exists; Cat. 10",
     "Yes (Tool 4)",
     "Gate A: an abstract two sided definition, the misconception that one composition is enough, and linked diagram and "
     "table registers. Gate B: testing hypotheses and hitting counterexamples. It lets the student meet the criterion "
     "before the next card states and justifies it."),
    ("1.4 Finding the inverse of a rule by solving $y = f(x)$ (pp. 12 to 13)",
     "Low", "Procedural algebra",
     "None; N/A",
     "No",
     "Solving and verifying is pen and paper work; a tool would only collect typed answers (anti-pattern 15)."),
    ("Miscellaneous examples and exercise: mixed proofs, counting functions and relations, equal functions and sums "
     "(pp. 13 to 16)",
     "Medium", "Choosing a method and arguing in general",
     "None; N/A",
     "No",
     "Gate B fails: these are proofs and counting arguments on paper. A tool would hand over the counts the questions ask "
     "for or clone the exercise (anti-pattern 15, Gate C11). The module is mixed revision and gets no tool."),
    ("Summary and the historical note (pp. 16 to 17)",
     "Low", "Consolidation",
     "None; N/A",
     "No",
     "Nothing to act on; the summary sheet and concept map cards carry it."),
]
