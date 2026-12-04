# -*- coding: utf-8 -*-
"""Class 12, Chapter 5 (Continuity and Differentiability): the interactive tools, written to the 21-field template of
the Interactive Math Tool Design Framework. Count rule of the master prompt (v3): two in every teaching module, none
in revision. Ids are kept once published, so T09 to T14 sit in the modules shown, not in order of appearance.

  T01  M1  Continuity at a point: left limit, right limit, value        (Cat. 2,  UI 2)
  T09  M1  Continuity judged on the domain                              (Cat. 15, UI 7)
  T02  M2  Hypotheses of the algebra of continuity                       (Cat. 10, UI 3)
  T10  M2  Where the inner values of a composite land                    (Cat. 8,  UI 6)
  T03  M3  Continuity against differentiability under magnification      (Cat. 4,  UI 1)
  T04  M3  Chain rule: two rates, and where the outer one is read        (Cat. 5,  UI 4)
  T05  M4  Principal branch and the sign of the derivative               (Cat. 1,  UI 1)
  T11  M4  Implicit differentiation move by move                         (Cat. 6,  UI 3)
  T06  M5  Slope of an exponential against its height                    (Cat. 3,  UI 1)
  T12  M5  Logarithm laws as joined lengths                              (Cat. 9,  UI 2)
  T07  M6  Moving base and moving exponent                               (Cat. 11, UI 1)
  T13  M6  Matching the ratio of derivative to function                  (Cat. 13, UI 7)
  T08  M7  Parametric point and its two rates                            (Cat. 7,  UI 4)
  T14  M7  Second order derivative on one path with several clocks       (Cat. 12, UI 6)
M8 (mixed revision) has none. Defaults and challenge cases are not textbook questions of the chapter.
"""
from dsl import tool

CLASS = "Class 12 Mathematics"
CHAPTER_FIELD = "Chapter 5: Continuity and Differentiability"

# Slate #94A3B8 is only 2.56:1 on white and the cobalt, magenta, teal and amber tokens are under 3.6:1 on the dark
# canvas (checked), so every tool carries this sentence in its contrast guardrail.
CONTRAST = (r"Contrast at least 4.5:1 for text and 3:1 for curves, handles and glyphs. Slate #94A3B8 reaches only 2.56:1 "
            r"on white, so it is used only for dividers and faint grid marks; slate that carries information (guides, ticks, ghost "
            r"curves) is dark slate #334155 (10.35:1 on white). Light mode default; the optional dark mode (canvas #0F172A, "
            r"rail #1E293B) swaps the tokens for cobalt #60A5FA, magenta #F472B6, teal #2DD4BF and amber #FBBF24, each at "
            r"least 5.5:1 against the canvas and the rail, and dark slate becomes #CBD5E1.")
HOUSE = (r"Animation is only functional and lasts 150 to 250 ms. The tool is silent, never autoplays, loads in under "
         r"1.5 s and keeps no points, streaks or scores. Undo and Reset are visible in every tab. No instruction paragraph "
         r"is shown: each tab has one prompt of at most 15 words. The tool opens full screen or in an expandable full "
         r"screen. Interface text is Inter or IBM Plex Sans at 14 to 16 px. Curves are 2 to 2.5 px, axes 1.5 px in #334155 "
         r"with arrowheads and italic labels, gridlines 1 px in #E2E8F0, with labels beside their objects. A draggable "
         r"point has an 11 px core, a soft halo, a grab cursor and live coordinates while dragged, except where a challenge "
         r"hides a coordinate. Test is a solid button, toggles are outlined, Undo and Reset carry an icon and a label, and "
         r"no message is a red pop-up.")
KATEX = r"All maths is typeset with KaTeX; every changing number uses tabular numerals so that the layout never shifts."


# =====================================================================================================================
# T01  Continuity at a point
# =====================================================================================================================
T01 = tool(
    tid="M12-CH05-T01",
    name="Close the Break at a Point",
    class_subject=CLASS,
    chapter=CHAPTER_FIELD,
    reference="section 5.2, pages 104 to 107",
    concept=r"Continuity of a function at one point $c$ of its domain as the agreement of three readings there: the left "
            r"hand limit, the right hand limit and the value $f(c)$.",
    category="Cat. 2: Mathematical Construction Environment",
    ui_pattern="UI 2: Geometry Construction Interface",
    objective=r"Construct functions in two pieces that are continuous or discontinuous at a chosen point and identify which "
              r"of the three readings causes each break.",
    experience=r"The student drags the two ends of a graph and a separate value dot at one point, trying to leave no break. "
               r"Bringing the two ends together is not enough while the dot sits elsewhere, and putting the dot on one end "
               r"is not enough while the other end is away. The break closes only when all three heights coincide, even "
               r"though the two formulas stay different.",
    initial_screen=(
        r"Tab 1 (Construct) is open in light mode on a 1280 by 720 reference screen; a tab bar reads Construct, Compare, "
        r"Refine, with Undo and Reset at its right end. The left 75% of the width is a coordinate plane with equal units on "
        r"both axes, $x$ from $-1$ to $5$ and $y$ from $-4$ to $6$, a light grid and a dashed dark slate (#334155) vertical "
        r"line labelled $x = c = 2$. For $x < 2$ a solid cobalt (#1D4ED8) curve $y = L + (x - 2) + \frac{(x - 2)^{2}}{4}$ "
        r"ends in an open ring at height $L = 1$. For $x > 2$ a dashed magenta (#BE185D) line $y = R - \frac{x - 2}{2}$ "
        r"starts in an open ring at height $R = 3$. A solid amber (#B45309) value dot sits at $(2, -1)$ with the label "
        r"$f(2) = -1$. A slim bar along the lower edge of the plane holds the case chips and the value switch in the tabs that "
        r"use them. The right 25% is the invariant card, which shows $\lim_{x \to 2^{-}} f(x) = 1$, $\lim_{x \to 2^{+}} f(x) = 3$ and "
        r"$f(2) = -1$ in the matching colours, and an approach table with the inputs $1.9, 1.99, 1.999$ and "
        r"$2.1, 2.01, 2.001$. At its top the opening question 'If the two curve ends meet, is the break closed?' offers the "
        r"chips 'yes, always' and 'not always' with a Lock button. The one line prompt sits above the plane; the feedback "
        r"strip below it, written 'the strip', reads 'The two sides arrive at different heights'."),
    objects=[
        ("Graph handles", "drag handles on the plane",
         r"In Construct, Compare and tiers 1 and 2: the ring at the end of the left piece sets $L$ and the ring at the start "
         r"of the right piece sets $R$, each from $-3$ to $5$ in steps of $0.5$, defaults $L = 1$, $R = 3$. A ring moves its "
         r"whole piece up or down without changing its shape. In tier 3 the rings are replaced by one joint handle on the "
         r"$x$ axis that sets $c$ from $-4$ to $4$ in steps of $0.5$, default $c = 0$."),
        ("Value dot", "draggable point on the line $x = c$",
         r"Sets $f(c) = V$ and moves only vertically, from $-3$ to $5$ in steps of $0.5$ (from $-2$ to $16$ in tier 3). "
         r"Default $V = -1$."),
        ("Value switch", "two way switch",
         r"Value at $c$: defined or not defined. Default defined. Switched off, the dot is removed and $c$ leaves the domain."),
        ("Case chips", "three segmented preset chips",
         r"Two formulas: the default pieces with $L = 1$, $R = 3$, $V = -1$. One formula: $f(x) = \frac{x^{2}}{4} + x$ for "
         r"$x \ne 2$ with $V = 1$, rings locked because both sides come from one formula. Runaway side: "
         r"$f(x) = \frac{1}{2 - x}$ for $x < 2$ with the right piece at $R = 1$ and $V = 1$; there is no left ring."),
        ("Opening prediction", "two segmented chips with a Lock button",
         r"Construct only, first visit: 'yes, always' or 'not always' to the opening question. No default. Once locked it "
         r"shrinks to a tag on the invariant card."),
        ("Tier selector", "three segmented chips", r"Tier 1, 2 and 3 of the Refine tab. Tier 1 is selected on first opening."),
        ("Test button", "solid primary button", r"Refine tab only. Freezes the graph and checks the condition of the tier."),
    ],
    representations=["graph of the two pieces with the value dot",
                     "the three readings in matching colours",
                     "approach table from both sides"],
    actions=[
        r"Lock an answer to the opening question, then test it on the graph.",
        r"Drag the ring of the left piece or of the right piece up and down.",
        r"Drag the value dot along the line $x = c$.",
        r"Switch the value at $c$ off and on.",
        r"Load a case and try to close its break.",
        r"In tier 3, drag the joint along the $x$ axis, set the value and press Test.",
    ],
    behaviour=[
        r"Every handle snaps to the grid of step $0.5$ and stops at the ends of its range. With the keyboard, Tab moves to a "
        r"handle and the arrow keys move it one step (up and down for rings and dot, left and right for the joint).",
        r"When the dot and a ring coincide, a drag starting there moves the dot first; the ring is then drawn around the dot "
        r"and stays reachable by its 44 px outer halo and by keyboard.",
        r"A case chip replaces pieces and value in one Undo step. In One formula and for the left side of Runaway side the "
        r"missing or locked rings cannot be dragged, and a press on that place says why in the strip.",
        r"The window is fixed in Construct, Compare and tiers 1 and 2 ($x$ from $c - 3$ to $c + 3$, $y$ from $-4$ to $6$). "
        r"Tier 3 uses $x$ from $-6$ to $6$ and $y$ from $-3$ to $17$. Equal units on both axes in every window; no free pan.",
        r"Refine does not show the value switch: the value is always defined there.",
        r"Until the opening prediction is locked the handles move and the readings update, but the state words, the merge "
        r"outline and the callouts are withheld; Compare and Refine open after the lock.",
        r"All heights are exact multiples of $0.5$; comparisons are exact and need no tolerance.",
        r"In every case and tier the approach table uses the inputs $c - 0.1, c - 0.01, c - 0.001$ and "
        r"$c + 0.1, c + 0.01, c + 0.001$.",
        r"In Refine the readings, table and bracket follow the handles, but the state words, the tick, the merge outline and "
        r"the strip verdict appear only after Test.",
    ],
    rules=[
        r"In Construct, Compare and tiers 1 and 2: $f(x) = L + (x - c) + \frac{(x - c)^{2}}{4}$ for $x < c$, $f(c) = V$ and "
        r"$f(x) = R - \frac{x - c}{2}$ for $x > c$. Hence $\lim_{x \to c^{-}} f(x) = L$ and $\lim_{x \to c^{+}} f(x) = R$.",
        r"Approach table, exact values: for the default pieces the left column reads $0.9025, 0.990025, 0.99900025$ and the "
        r"right column $2.95, 2.995, 2.9995$.",
        r"One formula case: both one sided limits at $2$ are $3$; the table reads $2.8025, 2.980025, 2.99800025$ and "
        r"$3.2025, 3.020025, 3.00200025$.",
        r"Runaway side: the left column reads $10, 100, 1000$ and $\lim_{x \to 2^{-}} f(x) = +\infty$, which is not a real "
        r"number. No $R$ and no $V$ makes $f$ continuous at $2$.",
        r"The state is exactly one of: (a) value defined and $L = R = V$: continuous at $c$; (b) $L = R$ and $V \ne L$: the "
        r"limit exists but is not the value; (c) $L \ne R$: the limit does not exist, whatever $V$ is, with the words 'value "
        r"on the left side', 'value on the right side' or 'value on neither side'; (d) a side without a real limit: "
        r"discontinuous; (e) value switched off: $c$ is not in the domain, so continuity at $c$ is not asked and $c$ is not "
        r"called a point of discontinuity.",
        r"Tier 3: $f(x) = x^{2}$ for $x < c$, $f(c) = V$ and $f(x) = x + 2$ for $x > c$. Some $V$ closes the break exactly when "
        r"$c^{2} = c + 2$, that is $(c + 1)(c - 2) = 0$: $c = -1$ with $V = 1$, or $c = 2$ with $V = 4$.",
    ],
    visual_response=[
        (r"Drags a ring",
         r"The piece, its reading and its column of the approach table update in the same frame. A dark slate bracket beside "
         r"the line $x = c$ spans the lowest to the highest of the three heights and shrinks or grows with them."),
        (r"Drags the value dot",
         r"The amber dot, the label $f(c)$ and the third reading update; the bracket follows."),
        (r"Brings all three heights together",
         r"Rings and dot merge into one solid disc and the bracket vanishes. In Construct and Compare a teal (#0F766E) "
         r"outline also marks the join for 200 ms and the strip reads 'continuous at $c$' beside a tick glyph; in Refine "
         r"both wait for Test."),
        (r"Switches the value off",
         r"The dot disappears, the approach table keeps its two columns, the third reading reads 'not defined' and the strip "
         r"states rule (e)."),
        (r"Loads a case",
         r"Pieces, readings and table are replaced in one frame; locked rings are drawn with a dotted outline."),
        (r"Presses Test",
         r"The student's graph stays as built. Each condition of the tier gets a teal tick with its words, or a dashed "
         r"magenta frame around the reading that misses it."),
    ],
    feedback=[
        (r"Parameter change: moves a ring, the dot or the joint",
         r"Immediate in Construct and Compare: readings, table and bracket update, and a faint dark slate ghost of the "
         r"moved piece or dot stays until the next change. The strip names the state (a) to (e)."),
        (r"Prediction locked",
         r"The strip does not judge the choice; it reads 'Bring the two ends together, then look at the third reading.' The "
         r"choice stays as a tag on the invariant card."),
        (r"Correct move",
         r"Delayed until Test in Refine. A teal tick and one line chosen by tier. Tier 1: 'Left, right and value are all $2$, "
         r"so the limit equals the value.' Tier 2: 'The limit exists, yet the value differs from it, so $f$ is still "
         r"discontinuous.' Tier 3: 'At $c = -1$ both sides arrive at $1$' or 'At $c = 2$ both sides arrive at $4$', followed "
         r"by 'one joint remains' until both are found."),
        (r"Incorrect move",
         r"Delayed until Test. The strip describes the student's own graph, for example 'The left side arrives at $1$ and the "
         r"right side at $2$, so no value of $f(c)$ can close this gap' or 'Both sides arrive at $2$ but $f(c) = 0.5$'. The "
         r"handles stay editable; the strip never says 'wrong'."),
        (r"Invalid build: a press on a locked or missing ring, or a drag beyond a range",
         r"The handle holds still and the strip gives the reason: 'one formula gives both sides', 'this side has no finite "
         r"end', 'this piece is locked in this tier' or the allowed range."),
        (r"Relationship reached: the three readings agree, or a limit exists while the value differs",
         r"Immediate in Construct and Compare: a 150 ms snap and the callout 'limit equals value' or 'limit exists, value "
         r"elsewhere'."),
        (r"Pattern discovered: the break has been closed at two different common heights",
         r"The strip asks once: 'What did the three readings share both times? Can you close a break with only two of them "
         r"in agreement?'"),
        (r"Stuck: three Tests that fail, or 45 s without a change in Refine",
         r"The hint ladder is offered one tier at a time. In Construct and Compare it opens only from a collapsed drawer."),
        (r"Challenge completed",
         r"An insight card states the invariant 'left limit, right limit and value share one height', the number of Tests "
         r"used, and an edge case for the sandbox: switch the value off in Compare and decide whether $c$ is still called a "
         r"point of discontinuity."),
        (r"Timing",
         r"Immediate in Construct and Compare. Delayed in Refine: nothing is judged until Test."),
    ],
    hints=[
        r"Tier 1, visual spotlight: three short ticks on the $y$ axis, at the left end, the right end and the value, pulse "
        r"once and stay outlined.",
        r"Tier 2, conceptual nudge: 'Which of the three heights is still apart from the others, and which handle owns it?' In "
        r"tier 3: 'Which two of the readings change when the joint moves, and what must they satisfy?'",
        r"Tier 3, worked micro-step, by challenge tier. Tier 1: the tool writes $\lim_{x \to -1^{+}} f(x) = 2$ and asks the "
        r"student to give this height to the other two readings. Tier 2: the tool outlines the ring of the left piece and "
        r"writes 'set $L = R$'; the student chooses the value. Tier 3: the tool writes $\lim_{x \to c^{-}} f(x) = c^{2}$ and "
        r"$\lim_{x \to c^{+}} f(x) = c + 2$; the student sets them equal and solves.",
    ],
    flow="Construct -> Test -> Compare -> Refine",
    phases=[
        dict(name="Tab 1 Construct", purpose=r"Try to remove the break by moving the three heights.",
             prompt="Lock an answer, then drag ends and dot until no break remains.",
             controls=["Graph handles", "Value dot", "Opening prediction"], feedback="immediate"),
        dict(name="Tab 2 Compare",
             purpose=r"Meet a single formula with a misplaced value, a side with no finite limit and a value removed.",
             prompt="Load each case and try to close its break.",
             controls=["Case chips", "Graph handles", "Value dot", "Value switch"], feedback="immediate"),
        dict(name="Tab 3 Refine", purpose=r"Meet an exact condition and commit it with Test.",
             prompt="Choose a tier, set the handles and press Test.",
             controls=["Tier selector", "Graph handles", "Value dot", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"With $c = -1$ and the right piece locked at $R = 2$, make $f$ continuous at $-1$.",
         r"Starts at $L = -1$, $V = 3.5$. Accepted at Test exactly when $L = 2$ and $V = 2$."),
        ("Boundary or misconception",
         r"With $c = 1$, make the two one sided limits equal while $f$ stays discontinuous at $1$.",
         r"Starts at $L = -2$, $R = 3$, $V = 0$. Accepted at Test exactly when $L = R$ and $V \ne L$."),
        ("Inverse or synthesis",
         r"The pieces are $x^{2}$ for $x < c$ and $x + 2$ for $x > c$. Find every joint $c$ at which some value closes the "
         r"break, and set that value.",
         r"Starts at $c = 0$, $V = 0$. A Test is accepted when $c = -1$ with $V = 1$, or $c = 2$ with $V = 4$. The tier is "
         r"complete when both joints have been accepted, in either order."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the student's last tested graph (or the graph on screen): a thumbnail, "
        r"the three readings with their numbers and the state in words, then: '$f$ is continuous at $c$ exactly when "
        r"$\lim_{x \to c} f(x)$ exists and equals $f(c)$. Equal one sided limits alone are not enough, and a change of "
        r"formula alone does not force a break.' Exit actions: Open sandbox (Compare, on its case chips) and Next "
        r"practice problem."),
    reset=(
        r"Undo reverses one drag, switch, case or Test, up to 30 steps; the locked prediction survives every reset. Reset "
        r"View removes hint outlines, ghosts and callouts and keeps all heights. Reset Phase restores the opening state of the tab (Construct: the default pieces; Compare: Two "
        r"formulas; Refine: the start of the selected tier). New Case loads the next case in Compare or the next tier in "
        r"Refine. Completed tiers stay marked through every reset."),
    constraints=[
        r"Colour tokens: left piece cobalt #1D4ED8 solid, right piece magenta #BE185D dashed, value dot amber #B45309 solid "
        r"disc with its label, confirmation ticks teal #0F766E. No state is shown by colour alone.",
        CONTRAST,
        r"At most 4 primary controls per tab; the plane takes at least 65% of the viewport; at most 3 linked representations. "
        r"Equal units on both axes. Open rings and filled discs are drawn exactly.",
        r"Touch targets at least 44 by 44 px; full keyboard operation. " + KATEX,
        HOUSE,
    ],
    minutes=8,
)


# =====================================================================================================================
# T02  Hypotheses of the algebra of continuity
# =====================================================================================================================
T02 = tool(
    tid="M12-CH05-T02",
    name="Breaking the Algebra of Continuity",
    class_subject=CLASS,
    chapter=CHAPTER_FIELD,
    reference="section 5.2.1, pages 113 to 114",
    concept=r"What continuity of $f$ and $g$ at a point guarantees for $f + g$, $f - g$, $f \cdot g$ and $\frac{f}{g}$ "
            r"there, and why nothing is forced once the guarantee is removed.",
    category="Cat. 10: Proof Exploration Tool",
    ui_pattern="UI 3: Algebraic Manipulation Interface",
    objective=r"Test what continuity of two functions guarantees for their combinations, and construct pairs of broken "
              r"functions whose combination is continuous.",
    experience=r"The student sets the left hand limit, the value and the right hand limit of two functions at one point and "
               r"watches the same three readings of their sum, difference, product or quotient. While both functions are "
               r"continuous there, the combination stays continuous, except that a quotient with a zero denominator is not "
               r"even defined. Once both are broken the breaks can still cancel, so a broken pair proves nothing either way.",
    initial_screen=(
        r"Tab 1 (Explore) is open in light mode on a 1280 by 720 reference screen; a tab bar reads Explore, Investigate, "
        r"Challenge, with Undo and Reset at its right end. Under it a history bar keeps one token for each pair of "
        r"functions tried. The left 65% is the derivation canvas: a large reading table with rows $f$, $g$, $f + g$ and "
        r"columns left hand limit, value, right hand limit, each cell of the last row written as its calculation, for the "
        r"opening state $2 + (-1) = 1$ in all three. The right 35% is the linked graph panel, collapsible and open on load: "
        r"three planes, each with equal units on its own two axes and $x$ from $-1$ to $3$, namely the graph of $f$ ($y$ "
        r"from $-4$ to $4$, solid cobalt #1D4ED8) and the graph of $g$ ($y$ from $-4$ to $4$, dashed teal #0F766E) side by "
        r"side above the third plane, the graph of the combination ($y$ from $-8$ to $8$, solid magenta #BE185D), with a "
        r"dark slate guide at $x = 1$. Both switches of Tab 2 are hidden: $f$ and $g$ are continuous at $1$ with common "
        r"levels $f(1) = 2$ and $g(1) = -1$, and the operation is $f + g$. Under the table the opening question 'Break "
        r"both functions at $1$. Must $f + g$ be broken there?' offers 'it must' and 'not necessarily' with a Lock button. "
        r"The strip reads 'All three readings of $f + g$ agree'."),
    objects=[
        ("Level steppers", "two integer steppers",
         r"Explore only: one level for $f$ and one for $g$, each from $-2$ to $2$, defaults $2$ and $-1$. Each level is the "
         r"left hand limit, the value and the right hand limit at once."),
        ("Operation chips", "four segmented chips",
         r"$f + g$, $f - g$, $f \cdot g$, $\frac{f}{g}$. Default $f + g$."),
        ("Hypothesis switches", "two switches",
         r"'$f$ continuous at $1$' and '$g$ continuous at $1$'. Investigate only. Opening state: $f$ off with readings "
         r"$2, 2, -1$; $g$ on with level $1$."),
        ("Readings of f", "row of three integer steppers",
         r"Left hand limit $a$, value $b$, right hand limit $d$ of $f$ at $1$, each from $-2$ to $2$ (from $-3$ to $3$ in "
         r"Challenge). While the switch of $f$ is on, the three move together. The row counts as one control."),
        ("Readings of g", "row of three integer steppers",
         r"Left hand limit $p$, value $q$, right hand limit $r$ of $g$ at $1$, each from $-2$ to $2$ (from $-3$ to $3$ in "
         r"Challenge), with the same locking rule. The row counts as one control."),
        ("Opening prediction", "two segmented chips with a Lock button",
         r"Explore only: 'it must' or 'not necessarily' to the opening question. No default."),
        ("Tier selector", "three segmented chips", r"Tier 1, 2 and 3 of the Challenge tab."),
        ("Test button", "solid primary button", r"Challenge tab only."),
    ],
    representations=["graphs of f and g", "graph of the combination", "reading table of left limit, value and right limit"],
    actions=[
        r"Lock an answer to the opening question.",
        r"Step the level of $f$ or of $g$ and choose an operation.",
        r"Switch off the continuity of $f$, of $g$ or of both, and set their three readings separately.",
        r"Hover or focus a cell of the combination row to see which two cells made it.",
        r"Build a pair for a challenge tier and press Test.",
    ],
    behaviour=[
        r"Steppers move by $1$ and stop at the ends of their ranges: $-2$ and $2$ in Explore and Investigate, $-3$ and "
        r"$3$ in Challenge, whose wider range holds a level of tier 1 that the free tabs cannot set. Switching a hypothesis on sets that function's three readings to its "
        r"current value reading, in one Undo step.",
        r"Choosing an operation redraws only the third plane and the third row. A quotient value that is not defined shows a "
        r"dashed empty cell, never a number.",
        r"A graph that leaves its plane is cut at the edge with an arrow glyph; no vertical line is ever drawn across an "
        r"unbounded side.",
        r"In Challenge all rows of readings start at $0, 0, 0$. In tier 1 the three steppers of each row are locked together, "
        r"so both functions stay continuous; in tiers 2 and 3 every stepper is free.",
        r"Test is always enabled, has no attempt limit and leaves the entries editable.",
        r"Investigate and Challenge open after the opening prediction is locked. Tapping a token of the history bar "
        r"restores that pair in one Undo step.",
        r"In Challenge the plane of the combination is blank and its table rows are absent until Test; a change of any "
        r"reading after a Test hides them again.",
    ],
    rules=[
        r"$f(x) = a + \frac{x - 1}{2}$ for $x < 1$, $f(1) = b$, $f(x) = d + \frac{x - 1}{2}$ for $x > 1$. "
        r"$g(x) = p - \frac{x - 1}{4}$ for $x < 1$, $g(1) = q$, $g(x) = r - \frac{x - 1}{4}$ for $x > 1$. A function is "
        r"continuous at $1$ exactly when its three readings are equal.",
        r"For $+$, $-$ and $\cdot$ the readings of the combination are obtained column by column from $(a, b, d)$ and "
        r"$(p, q, r)$.",
        r"Quotient value: $\frac{b}{q}$ if $q \ne 0$; if $q = 0$, $\frac{f}{g}$ is not defined at $1$, continuity there is "
        r"not asked and the strip names the condition $g(1) \ne 0$.",
        r"Quotient side limits: $\frac{a}{p}$ if $p \ne 0$ and $\frac{d}{r}$ if $r \ne 0$. If $p = 0$ and $a \ne 0$ the left "
        r"side is unbounded with the sign of $a$; if $r = 0$ and $d \ne 0$ the right side is unbounded with the sign "
        r"opposite to $d$. If $p = a = 0$ (or $r = d = 0$) the quotient equals $-2$ on that side, so that side limit is $-2$.",
        r"With integer readings from $-3$ to $3$, neither piece of $g$ takes the value $0$ anywhere in the window away from "
        r"$x = 1$; only a side limit of $g$ at $1$ can be $0$.",
        r"The combination $h$ is continuous at $1$ exactly when $h(1)$ is defined, both side limits are real numbers and the "
        r"three readings are equal. All readings and quotients are exact rationals.",
        r"When both hypotheses are on, $h$ is continuous at $1$ for every operation, except that $\frac{f}{g}$ is not "
        r"defined there when $g(1) = 0$.",
    ],
    visual_response=[
        (r"Steps a level or a reading",
         r"The graph of that function and its table row update in the same frame; in Explore and Investigate the third "
         r"plane and the third row update with them."),
        (r"Changes the operation",
         r"The third plane morphs over 200 ms and the row label and cells change."),
        (r"Switches a hypothesis off",
         r"The graph of that function gains three separate stepper handles; a small tag 'hypothesis removed' appears on its "
         r"plane."),
        (r"Hovers a cell of the combination row",
         r"The two cells of the same column are outlined and the strip writes the calculation, for the opening state "
         r"$2 + (-1) = 1$."),
        (r"Makes the combination continuous while a function is broken, in Investigate",
         r"The three cells of the third row join in a teal bracket and the callout 'broken parts, continuous result' appears."),
        (r"Presses Test",
         r"The table adds the rows needed by the tier. Each condition gets a teal tick with its words, or a dashed amber "
         r"(#B45309) frame around the cells that miss it."),
    ],
    feedback=[
        (r"Parameter change: steps a level or a reading",
         r"Immediate in Explore and Investigate: graphs and table update, the previous graph of the combination stays as a "
         r"faint dashed ghost, and the strip says which readings of the combination agree."),
        (r"Prediction locked",
         r"The strip gives no verdict; it reads 'Switch both hypotheses off in Investigate and try to make the last row "
         r"agree.' The choice stays as a tag beside the table."),
        (r"Correct move",
         r"Delayed until Test. Tier 1: 'Both are continuous, so sum and product had to be continuous; your levels fix their "
         r"values.' Tier 2: 'The breaks of $f$ and $g$ cancel in the sum.' Tier 3: 'The product is continuous while the sum is "
         r"not.'"),
        (r"Incorrect move",
         r"Delayed until Test. The student's own readings are combined cell by cell and shown, for example 'left $1$, value "
         r"$0$, right $-1$: the sum still jumps'. Entries stay editable; the strip never says 'wrong'."),
        (r"Invalid build: a quotient with $g(1) = 0$",
         r"Immediate in Explore and Investigate: the value cell stays empty and the strip reads '$\frac{f}{g}$ is not "
         r"defined at $1$', with the side behaviour of the quotient rules."),
        (r"Relationship reached: a hypothesis is removed and the combination is still continuous",
         r"Immediate: the callout of the visual response, followed by 'Does this make the theorem false? Read what it "
         r"assumes.'"),
        (r"Pattern discovered: three continuous pairs tried in Explore",
         r"The strip asks once: 'Is there any choice here for which $f + g$ or $f \cdot g$ breaks?'"),
        (r"Stuck: three Tests that fail, or 45 s without a change in Challenge",
         r"The hint ladder is offered one tier at a time."),
        (r"Challenge completed",
         r"An insight card states the invariant 'two continuous functions force a continuous sum and product; two broken "
         r"ones force nothing', the number of Tests used, and an edge case for the sandbox: choose the quotient with "
         r"$g(1) = 0$ while $f$ stays continuous."),
        (r"Timing",
         r"Immediate in Explore and Investigate. Delayed in Challenge."),
    ],
    hints=[
        r"Tier 1, visual spotlight: the three cells of the row being asked about pulse once and stay outlined.",
        r"Tier 2, conceptual nudge: 'What must happen between two columns of $f$ and the same columns of $g$ for this "
        r"operation to give equal numbers?'",
        r"Tier 3, worked micro-step: tier 1: the tool writes $a + p = -1$ and $a \cdot p = -6$ for the two levels; the "
        r"student finds the pair. Tiers 2 and 3: it writes the left cell of the required combination with the student's own "
        r"$a$ and $p$; the student chooses $b$ and $q$ to match it.",
    ],
    flow="Explore -> Investigate -> Challenge",
    phases=[
        dict(name="Tab 1 Explore",purpose=r"Combine two functions that are both continuous at the point.",
             prompt="Lock an answer, then change the levels and try all operations.",
             controls=["Level steppers", "Operation chips", "Opening prediction"], feedback="immediate"),
        dict(name="Tab 2 Investigate", purpose=r"Remove one or both hypotheses and look for a combination that survives.",
             prompt="Break one function, then both, and watch the combination.",
             controls=["Hypothesis switches", "Readings of f", "Readings of g", "Operation chips"], feedback="immediate"),
        dict(name="Tab 3 Challenge", purpose=r"Construct a pair meeting a condition and commit it with Test.",
             prompt="Build the pair for the chosen tier, then press Test.",
             controls=["Tier selector", "Readings of f", "Readings of g", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Build $f$ and $g$, both continuous at $1$, with $(f + g)(1) = -1$ and $(f \cdot g)(1) = -6$.",
         r"In this tier each row of readings is locked to one level, starting at $0$ and $0$. Accepted at Test exactly when "
         r"the levels are $2$ and $-3$ in either order. The table then shows the sum and the product rows."),
        ("Boundary or misconception",
         r"Make $f$ and $g$ both discontinuous at $1$ with $f + g$ continuous at $1$.",
         r"Accepted at Test exactly when $a, b, d$ are not all equal, $p, q, r$ are not all equal and "
         r"$a + p = b + q = d + r$."),
        ("Inverse or synthesis",
         r"Give $f$ three different readings, make $g$ discontinuous at $1$, and arrange that $f \cdot g$ is continuous at "
         r"$1$ while $f + g$ is not.",
         r"Accepted at Test exactly when $a$, $b$, $d$ are pairwise different, $p, q, r$ are not all equal, $ap = bq = dr$ and "
         r"$a + p$, $b + q$, $d + r$ are not all equal. Many pairs qualify and none is shown."),
    ],
    completion=(
        r"The Mathematical Takeaway Card shows the student's last accepted pair of tier 2 or tier 3 (if neither was met, "
        r"the last tested pair), the full reading table for all four "
        r"operations and two statements: 'If $f$ and $g$ are continuous at $c$, so are $f + g$, $f - g$ and $f \cdot g$, and "
        r"$\frac{f}{g}$ when $g(c) \ne 0$.' 'The converse does not hold: your pair is broken, yet one of its combinations is "
        r"continuous.' (The second line appears only if tier 2 or tier 3 was met.) Exit actions: Open sandbox and Next "
        r"practice problem."),
    reset=(
        r"Undo reverses one stepper press, switch, operation or Test, up to 30 steps; the locked prediction stays. Reset "
        r"View removes outlines, ghosts and callouts. Reset Phase restores the opening state of the tab or of the selected tier. New Case moves to the next "
        r"operation in Explore and Investigate and to the next tier in Challenge. Completed tiers stay marked."),
    constraints=[
        r"Colour tokens: $f$ cobalt #1D4ED8 solid, $g$ teal #0F766E dashed, the combination magenta #BE185D solid and "
        r"thicker, unmet conditions amber #B45309 dashed frames. Each plane carries its own direct label.",
        CONTRAST,
        r"At most 4 primary controls per tab; planes and table together take at least 65% of the viewport; at most 3 linked "
        r"representations. Each plane keeps equal units on its two axes; open and filled circles are exact.",
        r"Touch targets at least 44 by 44 px; full keyboard operation. " + KATEX,
        HOUSE,
    ],
    minutes=8,
)


# =====================================================================================================================
# T03  Continuity against differentiability under magnification
# =====================================================================================================================
T03 = tool(
    tid="M12-CH05-T03",
    name="Continuity and Differentiability Zoom Microscope",
    class_subject=CLASS,
    chapter=CHAPTER_FIELD,
    reference="section 5.3, pages 118 to 120",
    concept=r"Differentiability at a point, as the agreement of two finite one sided limits of the difference quotient, set "
            r"against continuity at the same point.",
    category="Cat. 4: Graph Exploration Tool",
    ui_pattern="UI 1: Graph Exploration Interface",
    objective=r"Distinguish continuity from differentiability at a point by magnifying graphs and reading both one sided "
              r"difference quotients.",
    experience=r"The student magnifies a graph about one point and reads the difference quotient from each side. A smooth "
               r"curve straightens into a single line while the two quotients close in on one number, whereas a corner stays "
               r"a corner at every magnification and an upright tangent sends both quotients off without bound. Building "
               r"pieces of their own, the student finds graphs that are unbroken but not differentiable, and none that is "
               r"differentiable but broken.",
    initial_screen=(
        r"Tab 1 (Observe) is open in light mode on a 1280 by 720 reference screen; a tab bar reads Observe, Manipulate, "
        r"Classify, Build, with Undo and Reset at its right end. The left 68% is a square window with equal units on both "
        r"axes, centred on the point $(c, f(c))$ with half width $\frac{2}{M}$ in each direction. Curve A, "
        r"$f(x) = \frac{x^{2}}{2} - x$ with $c = 2$, is solid cobalt (#1D4ED8); the point is an amber (#B45309) disc. With "
        r"$M = 1$ and step $h = \frac{1}{M} = 1$, a dashed magenta (#BE185D) secant joins the point to the curve at $c - h$ "
        r"and a dotted teal (#0F766E) secant joins it to the curve at $c + h$, each labelled directly. The right rail (32%) "
        r"shows the left quotient $\frac{f(c - h) - f(c)}{-h} = 0.5$, the right quotient $\frac{f(c + h) - f(c)}{h} = 1.5$ "
        r"and an empty 2 by 2 grid headed continuous or not, differentiable or not. Under the grid the opening question "
        r"'Curve A is unbroken at its point. Will every unbroken curve straighten into one line under magnification?' "
        r"offers 'every one' and 'not every one' with a Lock button; the chips of curves B, C and D are still disabled."),
    objects=[
        ("Magnification stepper", "four stops with minus and plus",
         r"$M = 1, 10, 100, 1000$; the step is $h = \frac{1}{M}$ and the window half width is $\frac{2}{M}$. Default $1$. "
         r"Also driven by pinch or scroll, which jumps between these four stops only."),
        ("Curve chips", "four segmented chips",
         r"A: $f(x) = \frac{x^{2}}{2} - x$ at $c = 2$. B: $f(x) = |x - 2| + \frac{x^{2}}{4}$ at $c = 2$. C: $f(x) = "
         r"\frac{x}{2}$ for $x < -1$ and $\frac{x}{2} + 2$ for $x \ge -1$, at $c = -1$. D: $f(x) = \sqrt[3]{x - 1}$ at $c = 1$."),
        ("Right piece handles", "end ring and slope handle",
         r"Right piece $y = k + m(x - c)$ for $x > c$: the ring sets $k$ from $-4$ to $4$ in steps of $0.5$, the slope handle "
         r"sets $m$ from $-4$ to $4$ in steps of $0.5$. In Manipulate $c = 2$, the left piece is $f(x) = 3 - \frac{x^{2}}{2}$ "
         r"for $x \le 2$, and the defaults are $k = 2$, $m = 1$."),
        ("Verdict grid", "2 by 2 classification grid",
         r"In Classify the student places each unlabelled curve in one cell. In Build tested pieces fill cells, and an empty "
         r"cell can be tapped to mark it 'cannot be built'."),
        ("Opening prediction", "two segmented chips with a Lock button",
         r"Observe only: 'every one' or 'not every one' to the opening question. No default."),
        ("Tier selector", "three segmented chips",
         r"Tiers 1 and 2 live in Classify, tier 3 in Build; choosing a tier opens its tab."),
        ("Test button", "solid primary button", r"Classify and Build only."),
    ],
    representations=["magnified graph with the two secants", "the two one sided quotients", "continuity and differentiability grid"],
    actions=[
        r"Lock an answer to the opening question.",
        r"Load a curve and step the magnification.",
        r"Drag the end ring and the slope handle of a right piece.",
        r"Place each unlabelled curve in a cell of the grid and press Test.",
        r"Build right pieces that land in different cells and mark the cell that cannot be filled.",
    ],
    behaviour=[
        r"Magnification scales both axes equally about $(c, f(c))$, so angles are preserved. A branch that leaves the window "
        r"is replaced by an edge marker saying how far from the point it passes.",
        r"The probes sit at $c - h$ and $c + h$ and move in with $M$. Quotients are shown to at most four decimals.",
        r"Open and filled circles mark the ends of pieces exactly; no segment is ever drawn across a jump.",
        r"Classify: three curves are offered one at a time in the same window, unlabelled; the formula appears after Test. "
        r"Placing a curve brings the next one, tapping a placed tag brings its curve back, and Test is enabled once all "
        r"three are placed. The stepper stays free.",
        r"Build: the window stays at $M = 1$ while handles move; after each Test it zooms once to $M = 100$ in 250 ms and "
        r"returns when a handle is touched.",
        r"Until the opening prediction is locked only curve A can be magnified; the other curves and the tabs Manipulate, "
        r"Classify and Build open after the lock.",
        r"Verdicts come from the exact limits stored with each curve, never from rounded readouts.",
    ],
    rules=[
        r"Right quotient $q_{+}(h) = \frac{f(c + h) - f(c)}{h}$, left quotient $q_{-}(h) = \frac{f(c - h) - f(c)}{-h}$, with "
        r"$h > 0$. $f$ is differentiable at $c$ exactly when both have the same finite limit as $h \to 0$.",
        r"A: $q_{+} = 1 + \frac{h}{2}$, $q_{-} = 1 - \frac{h}{2}$; both tend to $1$.",
        r"B: $q_{+} = 2 + \frac{h}{4}$, $q_{-} = -\frac{h}{4}$; the limits $2$ and $0$ differ although the graph is unbroken.",
        r"C: $f(-1) = \frac{3}{2}$, $q_{+} = \frac{1}{2}$, $q_{-} = \frac{1}{2} + \frac{2}{h}$, which grows without bound "
        r"($2.5, 20.5, 200.5, 2000.5$). The graph jumps by $2$.",
        r"D: both quotients equal $h^{-\frac{2}{3}}$ (about $1, 4.6416, 21.5443, 100$): unbounded, so no finite derivative, "
        r"although the graph is unbroken.",
        r"Manipulate: $f(2) = 1$, $q_{-} = -2 + \frac{h}{2}$, $q_{+} = m + \frac{k - 1}{h}$. Continuous at $2$ exactly when "
        r"$k = 1$; differentiable at $2$ exactly when $k = 1$ and $m = -2$.",
        r"The cell 'not continuous, differentiable' is empty for every function: a finite derivative forces the value to be "
        r"the limit. The tool reports this only after the student has marked the cell.",
    ],
    visual_response=[
        (r"Steps the magnification",
         r"The window rescales in 200 ms, the probes move to the new $c - h$ and $c + h$, both quotients update, and a ghost "
         r"of the previous quotient pair stays in dark slate."),
        (r"Loads a curve",
         r"Curve and window change in one frame; $M$ returns to $1$."),
        (r"Moves the ring or the slope handle",
         r"The right piece and $q_{+}$ update at once. In Manipulate, when $k = 1$ the two pieces close into one unbroken "
         r"graph, and when also $m = -2$ both quotient labels turn amber with the words 'agree in the limit'; the two secants "
         r"close onto one line only as $M$ grows."),
        (r"Places a curve in a cell",
         r"A lettered tag lands in the cell and can be dragged elsewhere before Test."),
        (r"Presses Test",
         r"In Classify the formula appears, the window runs the chosen curve once through the four magnifications and its "
         r"quotient list is printed beside the student's cell. In Build the student's piece is classified from its limits and "
         r"fills a cell."),
    ],
    feedback=[
        (r"Parameter change: magnification or handles",
         r"Immediate in Observe and Manipulate: graph and quotients update and the strip describes the shape, such as 'the "
         r"two secants still make an angle'."),
        (r"Prediction locked",
         r"The strip gives no verdict; it reads 'Now magnify the other curves and watch the two secants.' The choice stays "
         r"as a tag above the grid."),
        (r"Correct move",
         r"Delayed until Test. A teal tick with the reason, for example 'unbroken, one sided limits $2$ and $0$: continuous "
         r"and not differentiable'."),
        (r"Incorrect move",
         r"Delayed until Test. The tool magnifies the curve and prints the two quotient lists beside the student's choice, "
         r"naming the feature the choice misses ('the gap does not close', 'the two lists head for different numbers' or "
         r"'both lists head for one number'). The tag stays movable; the strip never says 'wrong'."),
        (r"Invalid build: marking a cell 'cannot be built' that a right piece can fill",
         r"After Test the strip says 'This cell can be filled' and highlights the handle that is still free, without setting "
         r"it."),
        (r"Relationship reached: $k = 1$ and $m = -2$ in Manipulate",
         r"Immediate: 150 ms snap and the callout 'one tangent line from both sides'."),
        (r"Pattern discovered: three curves magnified to $M = 1000$",
         r"The strip asks once: 'Which of these graphs became a single straight line with a finite slope?'"),
        (r"Stuck: three Tests that fail, or 45 s without a change in Classify or Build",
         r"The hint ladder is offered one tier at a time."),
        (r"Challenge completed",
         r"An insight card states the invariant 'differentiable means both quotient lists head for one finite number, and "
         r"then the graph is unbroken', the number of Tests used, and an edge case for the sandbox: curve D, unbroken with "
         r"both quotients unbounded."),
        (r"Timing",
         r"Immediate in Observe and Manipulate. Delayed in Classify and Build."),
    ],
    hints=[
        r"Tier 1, visual spotlight: the point and the two probes pulse once and stay outlined.",
        r"Tier 2, conceptual nudge: 'As $M$ grows, do the two quotients approach finite numbers, and is it the same number?'",
        r"Tier 3, worked micro-step: for the curve in question the tool writes the right quotient at $M = 1000$; the student "
        r"produces the left one and compares. In Build the tool writes $f(-2) = -2$ from the left piece; the student sets the "
        r"ring.",
    ],
    flow="Observe -> Manipulate -> Discover -> Apply",
    phases=[
        dict(name="Tab 1 Observe", purpose=r"See what magnification does to four different points.",
             prompt="Lock an answer, then zoom into each curve and watch both quotients.",
             controls=["Curve chips", "Magnification stepper", "Opening prediction"], feedback="immediate"),
        dict(name="Tab 2 Manipulate", purpose=r"Join a right piece and look for one common tangent.",
             prompt="Move the right piece until both quotients head for one number.",
             controls=["Right piece handles", "Magnification stepper"], feedback="immediate"),
        dict(name="Tab 3 Classify", purpose=r"Decide continuity and differentiability of unlabelled curves.",
             prompt="Magnify each curve, place it in a cell and press Test.",
             controls=["Tier selector", "Magnification stepper", "Verdict grid", "Test button"], feedback="delayed"),
        dict(name="Tab 4 Build", purpose=r"Construct functions for each possible cell and find the impossible one.",
             prompt="Build pieces for different cells, then mark the impossible cell.",
             controls=["Tier selector", "Right piece handles", "Verdict grid", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Classify the unlabelled graphs P1, P2 and P3, each at its marked point, using magnification and the two quotients.",
         r"P1 is $f(x) = |x + 1| - \frac{x}{2}$ at $c = -1$; P2 is $f(x) = \frac{x^{3}}{3} - x$ at $c = 2$; P3 is "
         r"$f(x) = 1 - x$ for $x < 0$ and $3 - x^{2}$ for $x \ge 0$, at $c = 0$. Accepted at Test exactly when P1 is in "
         r"'continuous, not differentiable' (quotient limits $-\frac{3}{2}$ and $\frac{1}{2}$), P2 in 'continuous, "
         r"differentiable' (derivative $3$) and P3 in 'not continuous, not differentiable' (left limit $1$, value $3$)."),
        ("Boundary or misconception",
         r"Classify the unlabelled graphs Q1, Q2 and Q3, which can mislead at first sight.",
         r"Q1 is $f(x) = x$ for $x < 0$ and $\frac{11x}{10}$ for $x \ge 0$, at $c = 0$; Q2 is $f(x) = 2x + 1$ for $x < 1$ "
         r"and $x^{2} + 2$ for $x \ge 1$, at $c = 1$; Q3 is $f(x) = \sqrt[5]{x + 2}$ at $c = -2$. Accepted at Test exactly "
         r"when Q1 is 'continuous, not differentiable' (quotients $1$ and $\frac{11}{10}$ at every $M$), Q2 'continuous, "
         r"differentiable' (both limits $2$) and Q3 'continuous, not differentiable' (both quotients unbounded)."),
        ("Inverse or synthesis",
         r"The left piece is $f(x) = \frac{x^{3}}{4}$ for $x \le -2$. Choose right pieces $k + m(x + 2)$ that land in three "
         r"different cells, and mark the fourth cell as one that cannot be built.",
         r"Starts at $k = 0$, $m = 0$. By the exact rule: $k = -2$, $m = 3$ is continuous and differentiable; $k = -2$ with "
         r"$m \ne 3$ is continuous only; $k \ne -2$ is neither. Complete when one tested piece sits in each of these three "
         r"cells and 'not continuous, differentiable' is marked 'cannot be built'."),
    ],
    completion=(
        r"The Mathematical Takeaway Card shows the student's filled grid with one graph thumbnail per cell, the empty cell "
        r"hatched, and: '$f$ is differentiable at $c$ when both one sided limits of the difference quotient are finite and "
        r"equal. Every such function was continuous at $c$; an unbroken graph with a corner or an upright tangent was not "
        r"differentiable there.' Exit actions: Open sandbox (Manipulate) and Next practice problem."),
    reset=(
        r"Undo reverses one chip, stop, drag, placement or Test, up to 30 steps; the locked prediction stays. Reset View "
        r"sets $M = 1$. Reset Phase "
        r"restores the opening state of the tab or tier. New Case moves to the next curve in Observe and to the next tier in "
        r"Classify and Build. Completed tiers stay marked."),
    constraints=[
        r"Colour tokens: curve cobalt #1D4ED8 solid, left secant magenta #BE185D dashed, right secant teal #0F766E dotted, "
        r"point and agreement label amber #B45309. Left and right are also written as words beside each secant.",
        CONTRAST,
        r"Strict equal units on both axes at every magnification; the canvas takes at least 65% of the viewport; at most 4 "
        r"primary controls and 3 linked representations.",
        r"Touch targets at least 44 by 44 px; full keyboard operation (plus and minus keys zoom). " + KATEX,
        HOUSE,
    ],
    minutes=10,
)


# =====================================================================================================================
# T04  Chain rule: two rates and where the outer one is read
# =====================================================================================================================
T04 = tool(
    tid="M12-CH05-T04",
    name="Chain Rule Rate Lines",
    class_subject=CLASS,
    chapter=CHAPTER_FIELD,
    reference="section 5.3.1, pages 120 to 122",
    concept=r"The derivative of a composite $f = v \circ u$ as the product of two local rates, with the rate of the outer "
            r"function read at the value $t = u(x)$ of the inner one.",
    category="Cat. 5: Geometric Manipulation Tool",
    ui_pattern="UI 4: Mathematical Modelling Interface",
    objective=r"Infer how the rates of the inner and outer functions combine, and at which number each is read, by nudging "
              r"the input of a composite function.",
    experience=r"The student nudges $x$ and follows the nudge to a line for the inner value $t$ and then to a line for the "
               r"output. The first segment is stretched by a rate that belongs to $x$ and the second by a rate that belongs "
               r"to $t$, and the two stretches multiply to the overall one. Reading the outer rate at $x$ instead of at $t$ "
               r"gives a product that the measured quotient does not approach.",
    initial_screen=(
        r"Tab 1 (Observe) is open in light mode on a 1280 by 720 reference screen; a tab bar reads Observe, Discover, Apply, "
        r"with Undo and Reset at its right end. The left 55% holds three horizontal number lines, one under another, labelled "
        r"$x$ (from $-2.5$ to $2.5$), $t = 3x - 1$ (from $-9$ to $7$) and $f = t^{2}$ (from $0$ to $50$). An amber (#B45309) "
        r"point at $x = 1$ links by dashed dark slate arrows to $t = 2$ and then to $f = 4$. A solid cobalt (#1D4ED8) "
        r"segment of length $h = 0.5$ on the $x$ line has its images, a teal (#0F766E) double stroke segment on the $t$ line "
        r"and a magenta (#BE185D) dashed segment on the $f$ line. The right 45% shows $\frac{\Delta t}{\Delta x} = 3$, "
        r"$\frac{\Delta f}{\Delta t} = 5.5$ and $\frac{\Delta f}{\Delta x} = 16.5$, and under them a table that keeps one "
        r"row of these three numbers for each nudge tried. A bottom control dock holds the composite chips, the nudge "
        r"stepper and, in Apply, the answer panel. At the top of the rail the opening question 'For C1 at $x = 1$, what "
        r"will $\frac{\Delta f}{\Delta x}$ approach as the nudge shrinks?' offers $4$, $6$ and $12$ with a Lock button."),
    objects=[
        ("Input handle", "drag point on the $x$ line",
         r"$x$ from $-2$ to $2$ in steps of $0.25$, default $1$. In tier 3 the range is $-1$ to $3$."),
        ("Nudge stepper", "four stops",
         r"$h = 0.5, 0.1, 0.01, 0.001$. Default $0.5$."),
        ("Composite chips", "three chips",
         r"C1: $t = 3x - 1$, $f = t^{2}$. C2: $t = \frac{x^{2}}{2} + 1$, $f = \sqrt{t}$. C3: $t = x^{2} + x$, $f = \sin t$."),
        ("Outer rate marker", "draggable marker on the $t$ line",
         r"Discover only. Marks the number at which the slope of the outer function is read. It starts at the number equal to "
         r"$x$, snaps to $t = u(x)$ and to the number $x$, and otherwise moves in steps of $0.25$ over the $t$ line."),
        ("Answer panel", "two number boxes or a mark button",
         r"Tiers 1 and 2: boxes 'inner rate' and 'outer rate' for exact integers or fractions. Tier 3: a Mark button with the "
         r"choice 'inner rate is zero' or 'outer rate is zero'."),
        ("Opening prediction", "three segmented chips with a Lock button",
         r"Observe only: $4$, $6$ or $12$ for the limit of $\frac{\Delta f}{\Delta x}$ in C1 at $x = 1$. No default."),
        ("Tier selector", "three segmented chips", r"Tier 1, 2 and 3 of the Apply tab."),
        ("Test button", "solid primary button", r"Apply only."),
    ],
    representations=["three linked number lines with the nudge and its images", "the three quotients", "table of quotients for shrinking nudges"],
    actions=[
        r"Lock a predicted limit before shrinking the nudge.",
        r"Drag the input along the $x$ line.",
        r"Shrink the nudge and read the three quotients.",
        r"Drag the outer rate marker along the $t$ line and compare the predicted product with the measured quotient.",
        r"Enter the two rates, or mark inputs with a zero derivative, and press Test.",
    ],
    behaviour=[
        r"The input snaps to multiples of $0.25$. Each new pair of input and composite starts a new table; a repeated nudge "
        r"replaces its own row.",
        r"An image that leaves its line is shown by an edge arrow with its number. Quotients are rounded to four decimals "
        r"after exact evaluation; angles are in radians.",
        r"In Discover the strip shows 'rate at marker times inner rate' beside the measured $\frac{\Delta f}{\Delta x}$ for "
        r"the current nudge.",
        r"Number boxes open a keypad with digits, a minus sign and a fraction bar, and accept integers and fractions such "
        r"as $-3$ or $\frac{1}{2}$ typed as 1/2; any other text is refused with the note 'enter one number'.",
        r"Until the opening prediction is locked the nudge stepper stays at $0.5$; Discover and Apply open after the lock.",
        r"Line ranges: the $x$ line runs from $-2.5$ to $2.5$ (from $-1.5$ to $3.5$ in tier 3). The $t$ and $f$ lines run, for "
        r"C1, from $-9$ to $7$ and $0$ to $50$; for C2, from $-3$ to $5$ and $0$ to $2.5$; for C3, from $-3$ to $9$ and "
        r"$-1.2$ to $1.2$. In Apply the lines rescale once to hold the values of the task.",
        r"In tiers 1 and 2 the input is locked at the point of the task; tier 3 opens with the input at $x = -1$.",
        r"In Apply only the three points are drawn on the lines: the nudge segments, quotients, table and slope strokes are "
        r"hidden until Test.",
    ],
    rules=[
        r"$\Delta t = u(x + h) - u(x)$ and $\Delta f = v(u(x + h)) - v(u(x))$. Whenever $\Delta t \ne 0$, "
        r"$\frac{\Delta f}{\Delta x} = \frac{\Delta f}{\Delta t} \cdot \frac{\Delta t}{\Delta x}$ exactly.",
        r"As $h \to 0$ the quotients approach $u'(x)$, $v'(u(x))$ and their product. The tool shows numerical evidence; the "
        r"chapter states the rule without proof.",
        r"C1 at $x = 1$: $\frac{\Delta t}{\Delta x} = 3$ for every nudge; $\frac{\Delta f}{\Delta t} = 5.5, 4.3, 4.03, 4.003$; "
        r"$\frac{\Delta f}{\Delta x} = 16.5, 12.9, 12.09, 12.009$; limit $12$. Reading the outer rate at $x = 1$ gives $6$.",
        r"C2: $u'(x) = x$ and $v'(t) = \frac{1}{2\sqrt{t}}$. C3: $u'(x) = 2x + 1$ and $v'(t) = \cos t$.",
        r"If $\Delta t = 0$ (C3 at $x = -0.75$ or C2 at $x = -0.25$ with $h = 0.5$) then $\frac{\Delta f}{\Delta t}$ is not "
        r"defined, although $\frac{\Delta f}{\Delta x} = 0$; the strip says the inner value did not change and asks for a "
        r"smaller nudge.",
        r"In C2 a marker at $t \le 0$ has no outer rate. A marker away from $u(x)$ may happen to give the same rate; the tool "
        r"then says 'same rate by coincidence here, try another input'.",
    ],
    visual_response=[
        (r"Drags the input",
         r"Point, images, segments and quotients move in the same frame."),
        (r"Changes the nudge",
         r"The three segments shrink over 200 ms; the new row joins the table, with the previous rows kept above it."),
        (r"Drags the outer rate marker",
         r"A short tangent stroke labelled with the outer slope at the marker follows it; the predicted product updates beside "
         r"the measured quotient."),
        (r"Places the marker on $t = u(x)$",
         r"The marker and the image of the point merge with a teal outline, and predicted product and shrinking quotient are "
         r"set side by side."),
        (r"Presses Test",
         r"The tool multiplies the student's two rates, prints the product next to $\frac{\Delta f}{\Delta x}$ at "
         r"$h = 0.001$, and draws the segment that the student's rate would have produced on each line as a dashed ghost."),
    ],
    feedback=[
        (r"Parameter change: input, nudge or composite",
         r"Immediate in Observe and Discover: segments and quotients update, the previous three segments stay as faint dark "
         r"slate ghosts until the next change, and the strip reads, for example, 'first stretch $3$, second stretch $5.5$, "
         r"overall $16.5$'."),
        (r"Prediction locked",
         r"The strip gives no verdict; it reads 'Shrink the nudge and watch which number the third quotient closes in on.' "
         r"The choice stays beside that quotient."),
        (r"Correct move",
         r"Delayed until Test. A teal tick: 'inner rate at $x$, outer rate at $t = u(x)$, overall rate their product'."),
        (r"Incorrect move",
         r"Delayed until Test. The student's product is placed beside the measured quotient and the ghost segment shows the "
         r"length it predicts. If the outer box equals $v'(x)$ the strip adds 'this outer rate belongs to the number $x$; "
         r"where did the nudge actually arrive on the $t$ line?'. The strip never says 'wrong'."),
        (r"Invalid build: a box that is not a number, or a marker where the outer function has no rate",
         r"The box keeps its previous value with a note, or the marker label reads 'no rate here'."),
        (r"Relationship reached: the marker sits at $u(x)$ and the nudge is $0.001$",
         r"Immediate: the callout 'predicted product and measured quotient now differ by less than $0.01$', shown only when "
         r"that is true."),
        (r"Pattern discovered: three nudges tried at two different inputs",
         r"The strip asks once: 'Which two of the quotients multiply to the third every time? Look for a nudge at which one "
         r"of them cannot even be formed.'"),
        (r"Stuck: three Tests that fail, or 45 s without a change in Apply",
         r"The hint ladder is offered one tier at a time."),
        (r"Challenge completed",
         r"An insight card states the invariant 'overall rate equals the inner rate at $x$ times the outer rate at "
         r"$t = u(x)$', the number of Tests used, and an edge case for the sandbox: C3 at $x = -0.75$ with $h = 0.5$, where "
         r"the inner value does not change."),
        (r"Timing",
         r"Immediate in Observe and Discover. Delayed in Apply."),
    ],
    hints=[
        r"Tier 1, visual spotlight: the segment on the $t$ line and the point it starts from pulse once.",
        r"Tier 2, conceptual nudge: 'The second stretch acts on a segment of the $t$ line. At which number does that segment "
        r"start?'",
        r"Tier 3, worked micro-step: the tool writes the value of $t = u(x)$ for the task; the student works out the two "
        r"rates. In tier 3 it writes $\frac{df}{dx} = 3t^{2} \cdot (2x - 2)$ and the student finds where each factor vanishes.",
    ],
    flow="Observe -> Manipulate -> Discover -> Apply",
    phases=[
        dict(name="Tab 1 Observe", purpose=r"Watch one nudge pass through both functions.",
             prompt="Lock a prediction, then shrink the nudge and compare three quotients.",
             controls=["Input handle", "Nudge stepper", "Composite chips", "Opening prediction"], feedback="immediate"),
        dict(name="Tab 2 Discover", purpose=r"Locate the number at which the outer rate must be read.",
             prompt="Place the marker where the product matches the shrinking quotient.",
             controls=["Input handle", "Outer rate marker", "Nudge stepper", "Composite chips"], feedback="immediate"),
        dict(name="Tab 3 Apply", purpose=r"Commit rates for new composites and find where the derivative vanishes.",
             prompt="Choose a tier, give your answer and press Test.",
             controls=["Tier selector", "Input handle", "Answer panel", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"For $t = 4 - x^{2}$, $f = t^{3}$ at $x = 1$, enter the inner rate and the outer rate.",
         r"Accepted at Test exactly when the inner rate is $-2$ and the outer rate is $27$. The product $-54$ is then shown."),
        ("Boundary or misconception",
         r"For $t = x^{2} - 4x$, $f = t^{2}$ at $x = 2$, enter both rates and read the overall rate.",
         r"Accepted at Test exactly when the inner rate is $0$ and the outer rate is $-8$ (overall $0$). An outer rate of $4$ "
         r"is the value read at $x = 2$ and triggers the matching feedback."),
        ("Inverse or synthesis",
         r"For $f = (x^{2} - 2x)^{3}$, find every input on the line at which $\frac{df}{dx} = 0$ and say which rate vanishes.",
         r"Accepted exactly when the marks are $x = 0$ (outer), $x = 1$ (inner) and $x = 2$ (outer), with no other mark. Test "
         r"may be pressed at any time and confirms the marks one by one."),
    ],
    completion=(
        r"The Mathematical Takeaway Card draws the student's last composite on the three lines and writes "
        r"$\frac{df}{dx} = \frac{dv}{dt} \cdot \frac{dt}{dx}$ with both factors filled in, the number at which each was read "
        r"underneath. Exit actions: Open sandbox (Observe) and Next practice problem."),
    reset=(
        r"Undo reverses one drag, stop, entry, mark or Test, up to 30 steps; the locked prediction stays. Reset View clears "
        r"ghost segments and hint outlines. Reset Phase restores the opening state of the tab or tier and empties its table or marks. New Case moves "
        r"to the next composite, or the next tier in Apply. Completed tiers stay marked."),
    constraints=[
        r"Colour tokens: $x$ nudge cobalt #1D4ED8 solid, $t$ image teal #0F766E double stroke, $f$ image magenta #BE185D "
        r"dashed, the point and the marker amber #B45309 (marker drawn as a triangle). Each line carries its formula.",
        CONTRAST,
        r"Each number line keeps a uniform scale with labelled ticks; the lines and quotients take at least 65% of the "
        r"viewport; at most 4 primary controls and 3 linked representations.",
        r"Touch targets at least 44 by 44 px; full keyboard operation. " + KATEX,
        HOUSE,
    ],
    minutes=8,
)


# =====================================================================================================================
# T05  Principal branch and the sign of the derivative
# =====================================================================================================================
T05 = tool(
    tid="M12-CH05-T05",
    name="Principal Branch and Derivative Sign",
    class_subject=CLASS,
    chapter=CHAPTER_FIELD,
    reference="section 5.3.3, pages 124 to 125",
    concept=r"Where $\sin^{-1}(\sin u)$, $\cos^{-1}(\cos u)$ and $\tan^{-1}(\tan u)$ equal $u$, which straight line each "
            r"equals elsewhere, and what that does to the derivative.",
    category="Cat. 1: Interactive Visualiser",
    ui_pattern="UI 1: Graph Exploration Interface",
    objective=r"Determine for a given interval the straight line that an inverse function of its own function equals, and "
              r"the sign of its derivative there.",
    experience=r"The student turns an angle round the unit circle and watches the inverse function hand back an angle from "
               r"its own principal range. Inside that range the two angles coincide, while outside it the returned angle runs "
               r"backwards or restarts, tracing straight pieces whose slope need not be $1$. With a multiple of the angle "
               r"inside, the pieces become shorter and steeper, and the interval alone decides the sign of the derivative.",
    initial_screen=(
        r"Tab 1 (Explore) is open in light mode on a 1280 by 720 reference screen; a tab bar reads Explore, Investigate, "
        r"Challenge, with Undo and Reset at its right end. The canvas (left 74%) holds, side by side, a unit circle with "
        r"equal units, on which the radius at angle $u = \frac{\pi}{4}$ is solid cobalt (#1D4ED8), the angle returned by "
        r"$\sin^{-1}$ is a dashed magenta (#BE185D) arc that coincides with it and the principal range is a thick teal "
        r"(#0F766E) arc labelled $-\frac{\pi}{2}$ to $\frac{\pi}{2}$, and the wider plot of the returned angle $y$ against "
        r"$u$ for $u$ from $-2\pi$ to $2\pi$ and $y$ from $-2$ to $4$ with equal units; only the point "
        r"$(\frac{\pi}{4}, \frac{\pi}{4})$ is drawn. A narrow right rail (26%) holds the function chips, the readout $y = u$, "
        r"$\frac{dy}{du} = 1$ and the opening question 'Later a multiple goes inside. For $y = \sin^{-1}(\sin 3\theta)$, "
        r"which values will $\frac{dy}{d\theta}$ take?' with the chips '$3$ only', '$3$ and $-3$', '$1$ and $-1$' and a Lock "
        r"button."),
    objects=[
        ("Function chips", "three segmented chips", r"Sine pair, cosine pair, tangent pair. Default sine pair."),
        ("Angle handle", "drag on the circle or along the $u$ axis",
         r"From $-2\pi$ to $2\pi$ in steps of $\frac{\pi}{36}$, with taller ticks at the multiples of $\frac{\pi}{2}$. "
         r"Default $\frac{\pi}{4}$. In Investigate it is $\theta$ from $-\pi$ to $\pi$."),
        ("Multiple stepper", "stepper",
         r"$n = 1, 2, 3$ in $y = F^{-1}(F(n\theta))$. Default $1$. The challenge tiers use the multiples $4$ and $5$, which "
         r"no free tab offers."),
        ("Line builder", "two steppers and a choice row",
         r"Builds $y = a\theta + k\pi$ with integers $a$ from $-5$ to $5$ and $k$ from $-5$ to $5$, starting at $a = 1$, "
         r"$k = 0$. In tier 3 four derivative chips are added: $\frac{4}{\sqrt{1 - x^{2}}}$, $-\frac{4}{\sqrt{1 - x^{2}}}$, "
         r"$\frac{4}{\sqrt{1 - 16x^{2}}}$, $-\frac{4}{\sqrt{1 - 16x^{2}}}$."),
        ("Opening prediction", "three segmented chips with a Lock button",
         r"Explore only: '$3$ only', '$3$ and $-3$' or '$1$ and $-1$' to the opening question. No default."),
        ("Tier selector", "three segmented chips", r"Tier 1, 2 and 3 of the Challenge tab."),
        ("Test button", "solid primary button", r"Challenge only."),
    ],
    representations=["unit circle with the given and returned angles", "graph of the returned angle", "equation and slope of the current piece"],
    actions=[
        r"Lock an answer to the opening question about a multiple angle.",
        r"Turn the angle and trace the graph of the returned angle.",
        r"Switch between the sine, cosine and tangent pairs.",
        r"Raise the multiple and find how the pieces and their slopes change.",
        r"Build the line for a given interval, choose a derivative where asked and press Test.",
    ],
    behaviour=[
        r"The graph is drawn only where the angle has been. A dragged angle leaves a continuous trace; at a jump of the "
        r"tangent pair the trace stops with an open ring and restarts with another.",
        r"The principal range of the current inverse function is shaded on the circle and as a band on the vertical axis.",
        r"Raising $n$ turns the old trace into a faint dark slate ghost and starts a new one. In Investigate the horizontal "
        r"axis is $\theta$ and a second tick row shows $n\theta$.",
        r"Investigate and Challenge open after the opening prediction is locked.",
        r"In Challenge the true graph, the returned angle on the circle and the readout of the current piece are hidden until "
        r"Test. In tiers 1 and 2 the stated interval is shaded and the student's line is drawn on it as it is built. In tier 3 "
        r"the interval is given for $x$, so nothing is shaded and the line is drawn across the whole plot until Test or the "
        r"third hint, which shades the interval of $\theta$; until then edge arrows show where that line leaves the window and "
        r"no message about an interval is given.",
        r"At a corner or a gap the slope readout shows 'no derivative here' or 'not defined here' in place of a number.",
    ],
    rules=[
        r"Principal ranges: $\sin^{-1}$ gives $[-\frac{\pi}{2}, \frac{\pi}{2}]$, $\cos^{-1}$ gives $[0, \pi]$, $\tan^{-1}$ "
        r"gives $(-\frac{\pi}{2}, \frac{\pi}{2})$.",
        r"For integers $j$: $\sin^{-1}(\sin u) = (-1)^{j}(u - j\pi)$ when $j\pi - \frac{\pi}{2} \le u \le j\pi + "
        r"\frac{\pi}{2}$; $\cos^{-1}(\cos u) = u - 2j\pi$ when $2j\pi \le u \le (2j + 1)\pi$ and $2j\pi - u$ when "
        r"$(2j - 1)\pi \le u \le 2j\pi$; $\tan^{-1}(\tan u) = u - j\pi$ when $j\pi - \frac{\pi}{2} < u < j\pi + \frac{\pi}{2}$.",
        r"No derivative: sine pair at $u = \frac{\pi}{2} + j\pi$ and cosine pair at $u = j\pi$ (corners). Tangent pair: not "
        r"defined at $u = \frac{\pi}{2} + j\pi$, with side values $\frac{\pi}{2}$ and $-\frac{\pi}{2}$.",
        r"With $u = n\theta$ the same lines hold in $n\theta$, so each slope $\frac{dy}{d\theta}$ is $n$ or $-n$ (only $n$ for "
        r"the tangent pair).",
        r"Angles are stored as exact rational multiples of $\pi$. A built line is accepted only for exact integers $a$ and $k$.",
        r"Tier 3: $x = \cos\theta$ turns $8x^{4} - 8x^{2} + 1$ into $\cos 4\theta$; $0 < x < \frac{1}{\sqrt{2}}$ means "
        r"$\frac{\pi}{4} < \theta < \frac{\pi}{2}$ and $\pi < 4\theta < 2\pi$, so $y = 2\pi - 4\theta = 2\pi - 4\cos^{-1} x$ "
        r"and $\frac{dy}{dx} = \frac{4}{\sqrt{1 - x^{2}}}$.",
    ],
    visual_response=[
        (r"Turns the angle inside the principal range",
         r"Both arcs coincide, the trace climbs and the readout keeps the current line."),
        (r"Turns the angle out of the principal range",
         r"The magenta arc stays inside the teal arc and moves its own way; the equation and slope in the readout change in "
         r"the same frame."),
        (r"Switches the function pair",
         r"Circle shading, trace and band are replaced in 200 ms; the angle is kept."),
        (r"Raises the multiple",
         r"The circle shows both $\theta$ (dark slate dotted) and $n\theta$ (cobalt); the pieces of the trace shorten."),
        (r"Builds a line in Challenge",
         r"A dashed amber (#B45309) line follows the steppers across the shaded interval, or across the whole plot in "
         r"tier 3."),
        (r"Presses Test",
         r"The true graph is drawn over the interval in cobalt, the gap to the student's line is hatched, and the circle "
         r"shows the returned angle for the midpoint of the interval."),
    ],
    feedback=[
        (r"Parameter change: angle, pair or multiple",
         r"Immediate in Explore and Investigate: arcs, trace and readout update together."),
        (r"Prediction locked",
         r"The strip gives no verdict; it reads 'Put the multiple $3$ inside in Investigate and read the slope of every "
         r"piece.' The choice stays as a tag in the rail."),
        (r"Correct move",
         r"Delayed until Test. The two lines merge with a teal tick and one line: 'on this interval $n\theta$ lies outside the "
         r"principal range, so the cancellation takes this form'."),
        (r"Incorrect move",
         r"Delayed until Test. The student's line is shown against the true graph with the returned angle at the midpoint, for "
         r"example 'your line gives an angle outside the range of $\cos^{-1}$' or 'right slope, shifted by $\pi$'. The "
         r"steppers stay editable; the strip never says 'wrong'."),
        (r"Invalid build: a line that leaves the plot window somewhere on the interval",
         r"Immediate while building: an edge arrow marks where the line leaves the window and the strip gives the window's "
         r"range; nothing is judged before Test."),
        (r"Relationship reached: a piece with negative slope is traced",
         r"Immediate: the callout 'the function falls here while the angle rises'."),
        (r"Pattern discovered: pieces traced for two values of $n$",
         r"The strip asks once: 'How is the slope of each piece related to $n$?'"),
        (r"Stuck: three Tests that fail, or 45 s without a change in Challenge",
         r"The hint ladder is offered one tier at a time."),
        (r"Challenge completed",
         r"An insight card states the invariant 'the returned angle is the angle of the principal range with the same "
         r"value, and the derivative follows its line', the number of Tests used, and an edge case for the sandbox: the "
         r"cosine pair with $n = 2$ and the inputs at which it has no derivative."),
        (r"Timing",
         r"Immediate in Explore and Investigate. Delayed in Challenge: the true graph and every judgement wait for Test."),
    ],
    hints=[
        r"Tier 1, visual spotlight: the principal band on the vertical axis and the shaded interval on the horizontal axis "
        r"pulse once; in tier 3 only the band pulses.",
        r"Tier 2, conceptual nudge: 'Which interval does the inside angle run through, and which angle of the principal "
        r"range has the same value there?'",
        r"Tier 3, worked micro-step: the tool writes the interval of the inside angle (for tier 1, $\frac{\pi}{2} < 4\theta < "
        r"\frac{3\pi}{2}$); the student chooses the identity and the line. In tier 3 it writes the interval of $\theta$ only.",
    ],
    flow="Explore -> Investigate -> Challenge",
    phases=[
        dict(name="Tab 1 Explore", purpose=r"Trace what each inverse function returns for any angle.",
             prompt="Lock an answer, then turn the angle all round for each pair.",
             controls=["Function chips", "Angle handle", "Opening prediction"], feedback="immediate"),
        dict(name="Tab 2 Investigate", purpose=r"Put a multiple of the angle inside and read the slopes.",
             prompt="Raise the multiple and find the slope of every piece.",
             controls=["Function chips", "Multiple stepper", "Angle handle"], feedback="immediate"),
        dict(name="Tab 3 Challenge", purpose=r"Commit the line on a given interval before the graph is shown.",
             prompt="Build the line for the given interval, then press Test.",
             controls=["Tier selector", "Line builder", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Build $y = \sin^{-1}(\sin 4\theta)$ on $\frac{\pi}{8} < \theta < \frac{3\pi}{8}$.",
         r"Accepted at Test exactly when $a = -4$ and $k = 1$, that is $y = \pi - 4\theta$."),
        ("Boundary or misconception",
         r"Build $y = \cos^{-1}(\cos 5\theta)$ on $\frac{\pi}{5} < \theta < \frac{2\pi}{5}$.",
         r"Accepted at Test exactly when $a = -5$ and $k = 2$, that is $y = 2\pi - 5\theta$. The choice $y = 5\theta$ "
         r"triggers the feedback that these angles exceed $\pi$."),
        ("Inverse or synthesis",
         r"For $y = \cos^{-1}(8x^{4} - 8x^{2} + 1)$ with $0 < x < \frac{1}{\sqrt{2}}$, put $x = \cos\theta$, build $y$ as "
         r"a line in $\theta$ and choose $\frac{dy}{dx}$.",
         r"Accepted at Test exactly when $a = -4$, $k = 2$ and the derivative chip is $\frac{4}{\sqrt{1 - x^{2}}}$."),
    ],
    completion=(
        r"The Mathematical Takeaway Card shows the student's last interval on the graph with its line, the principal range "
        r"beside it, and: 'An inverse function cancels its own function only on the principal range. Elsewhere find the angle "
        r"of that range with the same value; the derivative follows that line, sign included.' Exit actions: Open sandbox and "
        r"Next practice problem."),
    reset=(
        r"Undo reverses one chip, drag stroke, stepper press or Test, up to 30 steps; the locked prediction stays. Reset "
        r"View clears the trace and its ghost and keeps the settings. Reset Phase restores the opening state of the tab or tier. New Case moves to the next pair, or the next "
        r"tier in Challenge. Completed tiers stay marked."),
    constraints=[
        r"Colour tokens: given angle cobalt #1D4ED8 solid, returned angle magenta #BE185D dashed, principal range teal "
        r"#0F766E thick arc and band, student line amber #B45309 dashed. Each arc is labelled.",
        CONTRAST,
        r"Equal units on the circle and on the plot; ticks at multiples of $\frac{\pi}{2}$; circle and plot take at least 65% "
        r"of the viewport; at most 4 primary controls and 3 linked representations.",
        r"Touch targets at least 44 by 44 px; full keyboard operation (arrow keys turn the angle). " + KATEX,
        HOUSE,
    ],
    minutes=8,
)


# =====================================================================================================================
# T06  Slope of an exponential against its height
# =====================================================================================================================
T06 = tool(
    tid="M12-CH05-T06",
    name="Where Slope Equals Height",
    class_subject=CLASS,
    chapter=CHAPTER_FIELD,
    reference="section 5.4, pages 126 to 129",
    concept=r"For $y = b^{x}$ with $b > 1$ the slope at every point is one fixed multiple of the height there, and for the "
            r"base $e$ that multiple is $1$.",
    category="Cat. 3: Parameter Manipulation Tool",
    ui_pattern="UI 1: Graph Exploration Interface",
    objective=r"Discover the base of the exponential function whose slope equals its height at every point.",
    experience=r"The student slides a point along an exponential curve and sees that the slope divided by the height never "
               r"changes. Changing the base changes that one constant, and a base a little above $2.7$ makes it exactly $1$. "
               r"Reflecting this curve in the line $y = x$ then shows the slope of the logarithm as the reciprocal of its "
               r"input.",
    initial_screen=(
        r"Tab 1 (Observe) is open in light mode on a 1280 by 720 reference screen; a tab bar reads Observe, Manipulate, "
        r"Discover, Apply, with Undo and Reset at its right end. The left 65% is a plane with equal units, $x$ from $-2.5$ to "
        r"$5$ and $y$ from $-2.5$ to $8.5$. The curve $y = 2^{x}$ is solid cobalt (#1D4ED8); an amber (#B45309) point sits at "
        r"$(0, 1)$ with a dashed magenta (#BE185D) tangent. The right rail reads height $1.000$ and slope $0.693$. Its third "
        r"line, slope divided by height, and a small panel under the rail are covered, and the opening question 'As the "
        r"point climbs the curve, will slope divided by height rise, fall or stay fixed?' offers three chips and a Lock "
        r"button. After the lock the line reads $0.693$ and the panel plots slope divided by height against $x$, vertical "
        r"range $0$ to $1.6$, with a dashed amber line at $1$ labelled 'slope equals height', one dot at $(0, 0.693)$ and a "
        r"cursor line that follows the point."),
    objects=[
        ("Point handle", "drag along the curve", r"$x$ from $-2$ to $1.5$ in steps of $0.1$, default $0$."),
        ("Base slider", "slider with numeric box",
         r"Labelled with the symbol $b$ and its live value. $b$ from $1.5$ to $4$ in steps of $0.001$, default $2$, ticks at $2$ and $3$; the box accepts a decimal or the "
         r"letter $e$. When slope divided by height comes within $0.001$ of $1$ the slider settles on $b = e$ and the box "
         r"shows $e$."),
        ("Mirror switch", "switch", r"Shows the reflection in $y = x$. Default off. Discover only, with the base fixed at $e$."),
        ("Exact input box", "number box with a keypad",
         r"Apply only, tier 1. Accepts integers, fractions, decimals and $\log$ expressions such as $\log 7$ or $2\log 3$."),
        ("Opening prediction", "three segmented chips with a Lock button",
         r"Observe only: 'rise', 'fall' or 'stay fixed' for slope divided by height. No default."),
        ("Tier selector", "three segmented chips", r"Tier 1, 2 and 3 of the Apply tab."),
        ("Test button", "solid primary button", r"Apply only."),
    ],
    representations=["curve with point and tangent", "height, slope and their quotient", "panel of the quotient against x"],
    actions=[
        r"Lock an answer to the opening question.",
        r"Slide the point along the curve and watch the quotient.",
        r"Change the base until slope and height agree.",
        r"Switch on the mirror and move the point.",
        r"Answer a tier by placing the point or typing an exact input, then press Test.",
    ],
    behaviour=[
        r"The point snaps to steps of $0.1$; typed inputs in Apply move it to the exact value.",
        r"In Observe, Manipulate and Discover the tangent, and its mirror image, are drawn only as segments reaching $1$ "
        r"unit of length to each side of the point, so that no free tab shows a tangent passing through the origin. The "
        r"full line appears only after Test.",
        r"Each visited $x$ leaves a dot in the quotient panel; changing $b$ moves the old dots to dark slate ghosts and starts "
        r"new ones.",
        r"The base slider cannot go to $b \le 1$; the chapter's exponential functions have $b > 1$.",
        r"Readouts show three decimals; at $b = e$ height and slope are printed with identical digits.",
        r"With the mirror on, the reflected curve $y = \log x$ is drawn only for $x > 0$, and the reflected point and tangent "
        r"follow the original point.",
        r"Until the opening prediction is locked the quotient line and its panel stay covered and the later tabs are "
        r"closed.",
        r"In Apply the base is fixed at $e$, each tier opens with the point at $x = -1$, and the tangent, the readouts of "
        r"height, slope and quotient and the quotient panel are hidden until Test; the coordinate badge shows the input "
        r"only.",
    ],
    rules=[
        r"$\frac{b^{x + h} - b^{x}}{h} = b^{x} \cdot \frac{b^{h} - 1}{h}$, so slope divided by height is "
        r"$\lim_{h \to 0} \frac{b^{h} - 1}{h}$ and does not contain $x$.",
        r"Readings: $b = 1.5$: $0.405$; $b = 2$: $0.693$; $b = e$: $1$; $b = 3$: $1.099$; $b = 4$: $1.386$.",
        r"The tool computes the quotient exactly and presents it as a number that depends only on $b$; its name for a general "
        r"base belongs to a later part of the chapter. The readings are evidence: the chapter states the derivative of $e^{x}$ "
        r"without proof, and the strip says so.",
        r"Snap window: $b$ from about $2.716$ to $2.721$. The snap acts when a drag is released or a step enters the window; "
        r"from $e$ an arrow key moves straight to $2.715$ or $2.722$.",
        r"Mirror: $(s, e^{s})$ reflects to $(e^{s}, s)$ on $y = \log x$, where the tangent slope is $\frac{1}{e^{s}}$, the "
        r"reciprocal of the input $e^{s}$.",
        r"Tier 3: the tangent to $y = e^{x}$ at $x = s$ is $y = e^{s}(x - s + 1)$; it passes through the origin exactly when "
        r"$s = 1$.",
    ],
    visual_response=[
        (r"Slides the point",
         r"Tangent, height, slope and quotient update in the same frame; a new dot lands in the quotient panel at the same "
         r"level as the others. In Apply only the point, its height segment and the input in its badge move."),
        (r"Changes the base",
         r"The curve morphs in 150 ms over a dashed dark slate ghost of $y = 2^{x}$; the whole row of dots moves up or down."),
        (r"Reaches $b = e$",
         r"The dots sit on the amber line, the slope and height readouts turn amber with the word 'equal'."),
        (r"Switches on the mirror",
         r"The line $y = x$, the curve $y = \log x$ and the reflected slope triangle appear in 200 ms; a second readout shows "
         r"the input $p$ of the reflected point and the slope there."),
        (r"Presses Test",
         r"The full tangent line at the student's point is drawn with its slope and its crossing of the $y$ axis printed, "
         r"beside what the tier asked for."),
    ],
    feedback=[
        (r"Parameter change: point or base",
         r"Immediate in Observe, Manipulate and Discover: tangent, readouts and dots update, with the old curve and dots "
         r"left as dark slate ghosts when the base changes."),
        (r"Prediction locked",
         r"The covers lift and the strip reads 'Slide the point and compare your choice with the dots.' No verdict is "
         r"printed; the choice stays beside the panel."),
        (r"Correct move",
         r"Delayed until Test. Tier 1: 'height and slope are both $4$ at this input'. Tier 2: 'the power rule predicts a flat "
         r"tangent here, but the measured slope is $1$'. Tier 3: 'the tangent from this point runs through the origin'."),
        (r"Incorrect move",
         r"Delayed until Test. The student's tangent and its numbers are shown, such as 'slope here is $2.718$' or 'this "
         r"tangent crosses the $y$ axis at $0.824$'. The entry stays editable; the strip never says 'wrong'."),
        (r"Invalid build: a typed base of $1$ or less, or an input outside the window",
         r"The box keeps its value with the note 'use a base between $1.5$ and $4$' or the allowed range of $x$."),
        (r"Relationship reached: $b = e$",
         r"Immediate: a 150 ms snap and the callout 'for this base the slope equals the height'."),
        (r"Pattern discovered: five points visited at one base",
         r"The strip asks once: 'Which quantity stayed the same while height and slope both changed?'"),
        (r"Stuck: three Tests that fail, or 45 s without a change in Apply",
         r"The hint ladder is offered one tier at a time."),
        (r"Challenge completed",
         r"An insight card states the invariant 'for the base $e$ one number is both the height and the slope at every "
         r"point', the number of Tests used, and an edge case for the sandbox: the point at $x = -2$, where height and "
         r"slope are both small and still equal."),
        (r"Timing",
         r"Immediate in Observe, Manipulate and Discover. Delayed in Apply."),
    ],
    hints=[
        r"Tier 1, visual spotlight: the point and the height segment under it pulse once.",
        r"Tier 2, conceptual nudge: 'For this base, which single number gives both the height and the slope at a point?'",
        r"Tier 3, worked micro-step: tier 1: the tool writes $\frac{d}{dx}(e^{x}) = e^{x}$ and asks for the equation in $x$. "
        r"Tier 2: it writes the rule at $x = 1$ and asks the student to find where the rule gives $0$. Tier 3: it writes "
        r"$y - e^{s} = e^{s}(x - s)$ and the student puts in the origin.",
    ],
    flow="Observe -> Manipulate -> Discover -> Apply",
    phases=[
        dict(name="Tab 1 Observe", purpose=r"Compare height and slope along one curve.",
             prompt="Lock a prediction, then slide the point and watch the quotient.",
             controls=["Point handle", "Opening prediction"], feedback="immediate"),
        dict(name="Tab 2 Manipulate", purpose=r"Find the base for which the quotient is one.",
             prompt="Change the base until slope and height agree everywhere.",
             controls=["Base slider", "Point handle"], feedback="immediate"),
        dict(name="Tab 3 Discover", purpose=r"Read the slope of the logarithm from the mirrored tangent.",
             prompt="Switch on the mirror and compare slope with input.",
             controls=["Point handle", "Mirror switch"], feedback="immediate"),
        dict(name="Tab 4 Apply", purpose=r"Locate points of the natural exponential with a stated tangent property.",
             prompt="Choose a tier, fix the input and press Test.",
             controls=["Tier selector", "Point handle", "Exact input box", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"On $y = e^{x}$, give the input at which the slope of the tangent is $4$.",
         r"Accepted at Test for $\log 4$ or $2\log 2$ typed exactly, or a decimal within $0.005$ of $1.386$."),
        ("Boundary or misconception",
         r"The rule $x e^{x - 1}$, copied from powers of $x$, is offered as the slope of $y = e^{x}$. Place the point where "
         r"this rule predicts a flat tangent.",
         r"Accepted at Test exactly when the point is at $x = 0$. The tool then draws the predicted line of slope $0$ beside "
         r"the true tangent of slope $1$."),
        ("Inverse or synthesis",
         r"Place the point so that the tangent to $y = e^{x}$ passes through the origin.",
         r"Accepted at Test exactly when $x = 1$, where the tangent is $y = ex$."),
    ],
    completion=(
        r"The Mathematical Takeaway Card shows the student's quotient panels for the starting base and for $e$ side by side "
        r"and states $\frac{d}{dx}(e^{x}) = e^{x}$, and $\frac{d}{dx}(\log x) = \frac{1}{x}$ for $x > 0$ if the mirror was "
        r"used, each marked 'stated without proof in this chapter'. Exit actions: Open sandbox and Next practice problem."),
    reset=(
        r"Undo reverses one drag, base change, switch or Test, up to 30 steps; the locked prediction stays. Reset View "
        r"clears dots, ghosts and outlines. "
        r"Reset Phase restores the opening state of the tab or tier. New Case moves to the next tier in Apply, to the base "
        r"$2$, $3$ or $4$ in turn in Observe and Manipulate, and returns the point to $x = 0$ in Discover, where the base "
        r"stays $e$. Completed tiers stay marked."),
    constraints=[
        r"Colour tokens: curve cobalt #1D4ED8 solid, tangent magenta #BE185D dashed, point and the line 'slope equals height' "
        r"amber #B45309, mirrored curve teal #0F766E dash dot. Curves are labelled directly.",
        CONTRAST,
        r"Equal units on the main plane; it takes at least 65% of the viewport; at most 4 primary controls and 3 linked "
        r"representations.",
        r"Touch targets at least 44 by 44 px; full keyboard operation. " + KATEX,
        HOUSE,
    ],
    minutes=8,
)


# =====================================================================================================================
# T07  Moving base and moving exponent
# =====================================================================================================================
T07 = tool(
    tid="M12-CH05-T07",
    name="Base Moves, Exponent Moves",
    class_subject=CLASS,
    chapter=CHAPTER_FIELD,
    reference="section 5.5, pages 130 to 132",
    concept=r"The rate of change of $[u(x)]^{v(x)}$, with $u(x) > 0$, as the sum of one share from the moving base and one "
            r"share from the moving exponent.",
    category="Cat. 11: Comparison & Analysis Tool",
    ui_pattern="UI 1: Graph Exploration Interface",
    objective=r"Decompose the change of a power with variable base and exponent into a share from each, and compare their "
              r"sum with the actual slope.",
    experience=r"The student freezes first the exponent and then the base, and compares the two curves that each freezing "
               r"leaves through the same point. As the step shrinks, the two small changes add up to the actual change with a "
               r"leftover that dies away faster than the step. The slope of the power is therefore both familiar rules at "
               r"once, and either one alone misses whatever the other share contributes.",
    initial_screen=(
        r"Tab 1 (Predict) is open in light mode on a 1280 by 720 reference screen; a tab bar reads Predict, Experiment, "
        r"Observe, Explain, with Undo and Reset at its right end. The left 68% is a square window with equal units, half "
        r"width $2$, centred at $(2, 4)$. The curve $y = (1 + \frac{x}{2})^{x}$ is solid cobalt (#1D4ED8) through an amber "
        r"(#B45309) point $(2, 4)$. The exponent frozen curve $y = (1 + \frac{x}{2})^{2}$ is dashed magenta (#BE185D) and the "
        r"base frozen curve $y = 2^{x}$ is dotted teal (#0F766E); the last two carry tangents labelled with slopes $2$ and "
        r"$4\log 2 \approx 2.773$. No tangent is drawn on the cobalt curve. The right rail asks for its slope with four "
        r"choices and a disabled Lock button."),
    objects=[
        ("Prediction chips", "four segmented choices",
         r"First share only $2$; second share only $4\log 2$; their sum $2 + 4\log 2$; their product $8\log 2$."),
        ("Lock button", "solid primary button", r"Enabled after a choice; reveals the cobalt tangent and unlocks the other tabs."),
        ("Point handle", "drag along the cobalt curve, or type its input",
         r"Steps of $0.01$ over the range of the case or tier; the coordinate badge accepts an exact entry. Each case opens "
         r"at the input listed with it; a challenge tier opens at the left end of its range unless the input is locked."),
        ("Nudge stepper", "four stops", r"$h = 0.5, 0.1, 0.01, 0.001$. Default $0.5$."),
        ("Case chips", "four chips",
         r"K1: $y = (1 + \frac{x}{2})^{x}$, $0 \le x \le 3$, at $2$. K2: $y = (\frac{x^{2}}{2} + 1)^{2}$, $-2 \le x \le 2$, at "
         r"$1$ (constant exponent). K3: $y = 2^{\frac{x^{2}}{2}}$, $-2 \le x \le 2$, at $1$ (constant base). K4: "
         r"$y = (\frac{x}{3})^{x}$, $0.2 \le x \le 3$, at $1$ (shares of opposite sign)."),
        ("Share boxes", "two number entries",
         r"Explain only: 'base share' and 'exponent share'; exact $\log$ expressions or decimals, typed on a maths keypad "
         r"with digits, a fraction bar and $\log$."),
        ("Tier selector", "three segmented chips", r"Tier 1, 2 and 3 of the Explain tab."),
        ("Test button", "solid primary button", r"Explain only."),
    ],
    representations=["three curves through one point with their tangents", "stacked bar of the changes for one nudge", "table of the shares and the slope"],
    actions=[
        r"Predict the slope of the power and lock the choice.",
        r"Shrink the nudge and compare the stacked changes with the actual change.",
        r"Load the cases and move the point.",
        r"Place the point, enter both shares and press Test.",
    ],
    behaviour=[
        r"The window re-centres on the point after each release; during a drag it stays still.",
        r"The handle stops at the ends of the case range and wherever $u(x)$ would stop being positive.",
        r"The stacked bar shows base change, exponent change and leftover to a common scale, with the actual change as a "
        r"separate bar beside it; negative changes hang below the zero line.",
        r"Share boxes accept expressions such as $8\log 2$ or decimals; an unreadable entry is kept, marked 'not a number'.",
        r"In Explain the tangents, bars and share readouts are hidden until Test.",
    ],
    rules=[
        r"Exponent frozen: $y_{1}(x) = u(x)^{v(s)}$, with slope $v u^{v - 1} u'$ at $x = s$ (the base share). Base frozen: "
        r"$y_{2}(x) = u(s)^{v(x)}$, with slope $u^{v}\log u \cdot v'$ at $s$ (the exponent share). Here $\log$ has base $e$.",
        r"$\frac{dy}{dx} = v u^{v - 1} u' + u^{v} \log u \cdot v'$ at every allowed point.",
        r"Nudge: $\Delta y = y(s + h) - y(s)$, base change $y_{1}(s + h) - y(s)$, exponent change $y_{2}(s + h) - y(s)$, "
        r"leftover the difference. For K1 at $2$ the leftover divided by $h$ is about $1.749, 0.257, 0.024, 0.0024$.",
        r"K1 at $2$: shares $2$ and $4\log 2$. K2 at $1$: $3$ and $0$. K3 at $1$: $0$ and $\sqrt{2}\log 2$. K4 at $1$: "
        r"$\frac{1}{3}$ and $-\frac{\log 3}{3}$, slope about $-0.033$.",
        r"The base share also vanishes when $v = 0$ (K1 at $0$, where both shares are $0$)."
        r" A share vanishes when its mover is momentarily still ($u' = 0$ or $v' = 0$) and the exponent share also when "
        r"$u = 1$, since $\log 1 = 0$.",
        r"$u(x) \le 0$ never occurs inside a case range; the method needs $u(x) > 0$.",
    ],
    visual_response=[
        (r"Locks the prediction",
         r"The cobalt tangent is drawn with its slope $\approx 4.773$; the chosen chip stays outlined for comparison."),
        (r"Shrinks the nudge",
         r"The three bar segments rescale in 200 ms; the leftover segment shrinks much faster than the others, and the table "
         r"adds a row of changes divided by $h$."),
        (r"Moves the point",
         r"All three curves are recomputed for the new frozen values; shares and slope update."),
        (r"Loads a case",
         r"A frozen curve that coincides with the cobalt curve is drawn over it with alternating dashes and tagged 'nothing "
         r"was frozen', as in K2 and K3."),
        (r"Presses Test",
         r"The true tangents appear, the student's two entries are added and drawn as a dashed amber tangent beside the true "
         r"one."),
    ],
    feedback=[
        (r"Parameter change: point, nudge or case",
         r"Immediate in Experiment and Observe: curves, bars and table update, and the previous frozen curves stay as faint "
         r"dark slate ghosts until the next change."),
        (r"Prediction locked",
         r"The strip states the facts: 'actual slope $4.773$; your choice gives' followed by the student's number. Never "
         r"'wrong'."),
        (r"Correct move",
         r"Delayed until Test. A teal tick: 'base share plus exponent share gives the slope of your point'."),
        (r"Incorrect move",
         r"Delayed until Test. The student's shares are drawn as their own tangent and the share that differs is named, for "
         r"example 'your base share is the slope of the curve with the base frozen'. Entries stay editable."),
        (r"Invalid build: an unreadable entry or a typed input outside the case range",
         r"The entry is kept and marked, or the point stays where it was with the range shown."),
        (r"Relationship reached: a share becomes $0$",
         r"Immediate: the matching tangent turns flat and the callout names the cause: 'the exponent is not changing here', 'the "
         r"base is not changing here', 'the base equals $1$ here' or 'the exponent is $0$ here'."),
        (r"Pattern discovered: the nudge has been shrunk at two different points",
         r"The strip asks once: 'Which part of the actual change dies away faster than the step? Look for a point where one "
         r"share alone already gives the slope.'"),
        (r"Stuck: three Tests that fail, or 45 s without a change in Explain",
         r"The hint ladder is offered one tier at a time."),
        (r"Challenge completed",
         r"An insight card states the invariant 'the slope of $u^{v}$ is the base share plus the exponent share', the number "
         r"of Tests used, and an edge case for the sandbox: case K1 at $x = 0$, where both shares vanish."),
        (r"Timing",
         r"Immediate in Predict (after the lock), Experiment and Observe. Delayed in Explain."),
    ],
    hints=[
        r"Tier 1, visual spotlight: the point and the two frozen curves pulse once.",
        r"Tier 2, conceptual nudge: 'With the exponent frozen, which familiar rule is left, and with the base frozen, which "
        r"other?'",
        r"Tier 3, worked micro-step: the tool writes the base share $v u^{v - 1} u'$ with the values of $u$, $v$ and $u'$ at "
        r"the point filled in; the student writes the exponent share.",
    ],
    flow="Predict -> Experiment -> Observe -> Explain",
    phases=[
        dict(name="Tab 1 Predict", purpose=r"Commit to a slope before the third tangent is seen.",
             prompt="Predict the slope of the solid curve, then lock it.",
             controls=["Prediction chips", "Lock button"], feedback="immediate"),
        dict(name="Tab 2 Experiment", purpose=r"Split one small change into two shares and a leftover.",
             prompt="Shrink the nudge and watch what is left over.",
             controls=["Point handle", "Nudge stepper"], feedback="immediate"),
        dict(name="Tab 3 Observe", purpose=r"See a share vanish or change sign.",
             prompt="Load each case and find when a share disappears.",
             controls=["Case chips", "Point handle", "Nudge stepper"], feedback="immediate"),
        dict(name="Tab 4 Explain", purpose=r"Give both shares for new functions and locate special points.",
             prompt="Place the point, enter both shares and press Test.",
             controls=["Tier selector", "Point handle", "Share boxes", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"For $y = (x + 1)^{2x}$ at $x = 1$ (locked), enter the base share and the exponent share.",
         r"Accepted at Test when the base share is $4$ and the exponent share is $8\log 2$, exactly or within $0.005$."),
        ("Boundary or misconception",
         r"For $y = (\frac{x}{2})^{x}$, $0.2 \le x \le 3$, move to the point where the exponent share vanishes although the "
         r"exponent is changing, and enter both shares there.",
         r"Accepted at Test when $|x - 2| \le 0.01$, the base share entry is within $0.011$ of $1$ and the exponent share "
         r"entry is within $0.006$ of $0$."),
        ("Inverse or synthesis",
         r"For $y = (\frac{x}{4})^{x}$, $0.5 \le x \le 3$, find the point where the two shares cancel and the tangent is flat, "
         r"and enter both shares.",
         r"Accepted at Test when the input is within $0.01$ of $\frac{4}{e}$ and the two entries are $0.230$ and $-0.230$ "
         r"(base share first), each within $0.005$."),
    ],
    completion=(
        r"The Mathematical Takeaway Card shows the student's last point with its three curves and writes "
        r"$\frac{d}{dx}(u^{v}) = v u^{v - 1} u' + u^{v} \log u \cdot v'$, $u > 0$, with the student's two numbers under the two "
        r"terms and their sum. Exit actions: Open sandbox and Next practice problem."),
    reset=(
        r"Undo reverses one choice before locking, drag, stop, case, entry or Test, up to 30 steps; the lock itself stays. "
        r"Reset View re-centres the window. Reset Phase restores the opening state of the tab or tier (Predict is closed once "
        r"locked). New Case moves to the next case, or the next tier in Explain. Completed tiers stay marked."),
    constraints=[
        r"Colour tokens: actual curve cobalt #1D4ED8 solid, exponent frozen magenta #BE185D dashed, base frozen teal #0F766E "
        r"dotted, point and student tangent amber #B45309. Bar segments carry the same dash patterns and word labels.",
        CONTRAST,
        r"Equal units on both axes; the canvas takes at least 65% of the viewport; at most 4 primary controls and 3 linked "
        r"representations.",
        r"Touch targets at least 44 by 44 px; full keyboard operation. " + KATEX,
        HOUSE,
    ],
    minutes=8,
)


# =====================================================================================================================
# T08  Parametric point and its two rates
# =====================================================================================================================
T08 = tool(
    tid="M12-CH05-T08",
    name="Parametric Point and Its Two Rates",
    class_subject=CLASS,
    chapter=CHAPTER_FIELD,
    reference="section 5.6, pages 134 to 137",
    concept=r"The slope of a curve $x = f(t)$, $y = g(t)$ as the rate of $y$ divided by the rate of $x$, including the "
            r"values of the parameter at which a rate is zero.",
    category="Cat. 7: Mathematical Modelling Simulator",
    ui_pattern="UI 4: Mathematical Modelling Interface",
    objective=r"Predict the direction of a parametric curve from its two rates and locate its level and upright tangents.",
    experience=r"The student drags the parameter and sees one point move while a horizontal arrow shows how fast $x$ "
               r"changes and a vertical arrow how fast $y$ changes. The two arrows add to an arrow along the tangent, so the "
               r"slope is the second rate divided by the first, level where only the second vanishes and upright where only "
               r"the first does. Where both arrows shrink to nothing the quotient says nothing, and the curve may still have "
               r"a slope there or may not.",
    initial_screen=(
        r"Tab 1 (Explore) is open in light mode on a 1280 by 720 reference screen; a tab bar reads Explore, Investigate, "
        r"Challenge, with Undo and Reset at its right end. The left half is a plane with equal units, $x$ from $-4$ to $9$ and "
        r"$y$ from $-10$ to $5$, holding curve C1, $x = t^{2} + t$, $y = t^{3} - 3t$ for $-2.5 \le t \le 2$, in solid cobalt "
        r"(#1D4ED8). At $t = 1.5$ an amber (#B45309) point sits at $(3.75, -1.125)$ with a dashed magenta (#BE185D) horizontal "
        r"arrow for $\frac{dx}{dt} = 4$, a dotted teal (#0F766E) vertical arrow for $\frac{dy}{dt} = 3.75$ and their sum along "
        r"the tangent; all arrows are drawn at one quarter of true length. A bottom control dock holds the parameter value, "
        r"the small step stepper and, in their tabs, the curve chips and the mark panel. The right half stacks the graphs of "
        r"$\frac{dx}{dt} = 2t + 1$ and $\frac{dy}{dt} = 3t^{2} - 3$ against $t$ with a shared vertical cursor, and under them "
        r"the line $\frac{dy}{dx} = \frac{3.75}{4} = 0.9375$."),
    objects=[
        ("Parameter handle", "drag the cursor on the rate graphs or the point on the curve",
         r"Steps of $0.05$ over the range of the curve, default $t = 1.5$ on C1. A magnetic snap within $0.04$ lands exactly on "
         r"the values where a rate is $0$."),
        ("Small step stepper", "four stops",
         r"$\delta$: off, $0.1$, $0.01$, $0.001$. When on, the chord from $t$ to $t + \delta$ and "
         r"$\frac{\Delta y}{\Delta x}$ are shown. Default off."),
        ("Curve chips", "four chips",
         r"C1 as above. C2: $x = 3\cos t$, $y = 2\sin t$, $0 \le t \le 2\pi$. C3: $x = t^{3}$, $y = t^{2}$, "
         r"$-1.5 \le t \le 1.5$. C4: $x = t^{3}$, $y = 2t^{3} - t^{6}$, $-1 \le t \le 1.4$."),
        ("Mark panel", "mark button with a label choice and a slope box",
         r"Marks the current $t$. Tiers 1 and 2 attach the label 'level', 'upright' or 'both rates zero', and tier 2 also "
         r"asks for the slope as a number. In tier 3 a mark has no label and no box, since the task fixes the slope."),
        ("Tier selector", "three segmented chips", r"Tier 1, 2 and 3 of the Challenge tab."),
        ("Test button", "solid primary button", r"Challenge only."),
    ],
    representations=["curve with the moving point and rate arrows", "the two rate graphs against t", "the quotient of the rates"],
    actions=[
        r"Drag the parameter forward and back.",
        r"Turn on a small step and compare the chord slope with the quotient of rates.",
        r"Load curves whose rates vanish separately or together.",
        r"Mark parameter values in a challenge and press Test.",
    ],
    behaviour=[
        r"The point, arrows, cursor and quotient move as one; a small tick on the curve shows the direction of increasing $t$.",
        r"Each curve gets a window with equal units that holds all of it. Both arrows share one scale per curve (one quarter of "
        r"true length on C1, C4 and the curves of the tiers, one half on C2 and C3), so their directions are true; an arrow longer than the window is "
        r"cut with its head marked.",
        r"At the end of the range a small step that would leave it is taken backwards and labelled.",
        r"A rate counts as zero only at the exact snapped value; the readout then shows $0$ exactly.",
        r"The magnetic snap works in Explore and Investigate only; every challenge answer lies on the grid of step $0.05$. "
        r"Each challenge tier opens with $t$ at the left end of its range.",
        r"In Challenge $t$ is set on a bare $t$ axis with its value shown (in tiers 1 and 3 also by dragging the point), so "
        r"that tier 2 works with the curve and rate graphs hidden.",
        r"In Challenge the arrows, rate graphs and quotient are hidden until Test; the student sees the two formulas and, in "
        r"tiers 1 and 3, the curve with the moving point. In tier 2 the curve is hidden as well until Test.",
    ],
    rules=[
        r"$\frac{dy}{dx} = \frac{g'(t)}{f'(t)}$ when $f'(t) \ne 0$.",
        r"$f'(t) = 0$ with $g'(t) \ne 0$: the tangent is upright and $\frac{dy}{dx}$ is not defined. $g'(t) = 0$ with "
        r"$f'(t) \ne 0$: the tangent is level.",
        r"C1: level at $t = -1$ and $t = 1$, upright at $t = -0.5$. At $t = 1$ the chord quotients are $0.1, 0.01, 0.001$.",
        r"C2: $\frac{dy}{dx} = -\frac{2\cos t}{3\sin t}$; upright at $t = 0, \pi, 2\pi$ and level at $\frac{\pi}{2}$ and "
        r"$\frac{3\pi}{2}$.",
        r"C3 at $t = 0$: both rates are $0$. Elsewhere $\frac{dy}{dx} = \frac{2}{3t}$, unbounded with opposite signs on the "
        r"two sides: no finite slope.",
        r"C4 at $t = 0$: both rates are $0$, yet $\frac{dy}{dx} = 2 - 2t^{3} \to 2$: the point stops on the smooth curve "
        r"$y = 2x - x^{2}$. At $t = 1$ the tangent is level.",
        r"A chord with $\Delta x = 0$ and $\Delta y \ne 0$ (C1 at $t = -0.55$, $\delta = 0.1$) is upright and shows no number.",
    ],
    visual_response=[
        (r"Drags the parameter",
         r"Point, arrows, cursor, rate values and quotient update in the same frame; the traced part of the curve thickens."),
        (r"Turns on a small step",
         r"A second point and the chord appear; the chord quotient is listed beside $\frac{dy}{dx}$ and the two close up as "
         r"$\delta$ shrinks."),
        (r"Snaps to a zero rate",
         r"The matching arrow collapses to a ring, its graph shows an amber dot on the axis and the tangent is labelled 'level' "
         r"or 'upright'."),
        (r"Reaches both rates zero",
         r"Both arrows collapse, the quotient shows '$\frac{0}{0}$ gives no information', and a note under it lists the "
         r"quotient at $t - 0.01$ and $t + 0.01$."),
        (r"Presses Test",
         r"At each marked value the true arrows and tangent are drawn beside the student's label, and the parameter sweeps once "
         r"over the marks in 250 ms steps."),
    ],
    feedback=[
        (r"Parameter change: drags $t$ or changes the step",
         r"Immediate in Explore and Investigate: point, arrows and quotient update, and a faint ghost of the previous pair "
         r"of arrows stays until the next change."),
        (r"Correct move",
         r"Delayed until Test. A teal tick with the pair of rates, for example '$\frac{dx}{dt} = 0$, $\frac{dy}{dt} \ne 0$: "
         r"upright'."),
        (r"Incorrect move",
         r"Delayed until Test. The tool shows the rates at the marked value and the tangent they give, so that the student's "
         r"label can be compared with it. Marks stay editable; the strip never says 'wrong'."),
        (r"Invalid build: a slope number entered for a mark labelled 'upright', or an unreadable entry",
         r"The box is outlined with the note 'an upright tangent has no slope number' or 'enter one number'."),
        (r"Relationship reached: a zero rate is snapped",
         r"Immediate in Explore and Investigate: the callout 'only the rate of $y$ vanishes: level' or 'only the rate of $x$ "
         r"vanishes: upright'."),
        (r"Pattern discovered: C3 and C4 both visited at $t = 0$",
         r"The strip asks once: 'Both quotients read nothing there. Do the two curves behave the same way?'"),
        (r"Stuck: three Tests that fail, or 45 s without a change in Challenge",
         r"The hint ladder is offered one tier at a time."),
        (r"Challenge completed",
         r"An insight card states the invariant 'level where only the rate of $y$ vanishes, upright where only the rate of "
         r"$x$ vanishes, and a separate look where both do', the number of Tests used, and an edge case for the sandbox: "
         r"curves C3 and C4 at $t = 0$."),
        (r"Timing",
         r"Immediate in Explore and Investigate. Delayed in Challenge."),
    ],
    hints=[
        r"Tier 1, visual spotlight: the point and the two formulas pulse once.",
        r"Tier 2, conceptual nudge: 'Which of the two rates must vanish for the tangent you are looking for, and which must "
        r"not?' In tier 3: 'What must the two rates satisfy where the slope has the required value?'",
        r"Tier 3, worked micro-step: the tool writes $\frac{dx}{dt}$ for the task; the student writes $\frac{dy}{dt}$ and "
        r"solves the equation needed. In tier 3 it writes $\frac{3t^{2} - 12}{2t + 1} = -3$.",
    ],
    flow="Explore -> Investigate -> Challenge",
    phases=[
        dict(name="Tab 1 Explore", purpose=r"Connect the two rates to the direction of the curve.",
             prompt="Drag the parameter and compare both arrows with the tangent.",
             controls=["Parameter handle", "Small step stepper"], feedback="immediate"),
        dict(name="Tab 2 Investigate", purpose=r"Examine values at which one or both rates vanish.",
             prompt="Load each curve and stop where a rate vanishes.",
             controls=["Curve chips", "Parameter handle", "Small step stepper"], feedback="immediate"),
        dict(name="Tab 3 Challenge", purpose=r"Locate special tangents without the rate arrows or rate graphs.",
             prompt="Mark the required parameter values, then press Test.",
             controls=["Tier selector", "Parameter handle", "Mark panel", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"For $x = t^{2} - 4t$, $y = t^{2} + 2t$, $-3 \le t \le 4$, mark every value at which the tangent is level or upright.",
         r"Accepted at Test exactly when the marks are $t = -1$ labelled level and $t = 2$ labelled upright, with no other mark."),
        ("Boundary or misconception",
         r"For $x = (t - 1)^{3}$, $y = 3(t - 1)^{3} + 2$, $0 \le t \le 2$, mark where both rates vanish and give the slope of "
         r"the path there.",
         r"Accepted at Test exactly when the mark is $t = 1$, labelled 'both rates zero', with slope $3$."),
        ("Inverse or synthesis",
         r"For $x = t^{2} + t$, $y = t^{3} - 12t$, $-4 \le t \le 3$, a curve that no free tab offers, mark every value of "
         r"$t$ at which the tangent has slope $-3$.",
         r"Accepted at Test exactly when the marks are $t = -3$ and $t = 1$, with no other mark; Test then shows slope $-3$ "
         r"at both."),
    ],
    completion=(
        r"The Mathematical Takeaway Card shows the last curve with the student's marks and their rate pairs and writes "
        r"$\frac{dy}{dx} = \frac{g'(t)}{f'(t)}$ provided $f'(t) \ne 0$, followed by 'where $f'(t) = 0$ the formula says nothing "
        r"and the curve must be examined near that value'. Exit actions: Open sandbox and Next practice problem."),
    reset=(
        r"Undo reverses one drag, stop, chip, mark or Test, up to 30 steps. Reset View clears chords and outlines. Reset Phase "
        r"restores the opening state of the tab or tier and removes its marks. New Case moves to the next curve, or the next "
        r"tier in Challenge. Completed tiers stay marked."),
    constraints=[
        r"Colour tokens: curve cobalt #1D4ED8 solid, rate of $x$ magenta #BE185D dashed, rate of $y$ teal #0F766E dotted, "
        r"point and zero markers amber #B45309. Arrows carry the labels $\frac{dx}{dt}$ and $\frac{dy}{dt}$.",
        CONTRAST,
        r"Equal units on the curve plane; the canvas takes at least 65% of the viewport; at most 4 primary controls and 3 linked "
        r"representations.",
        r"Touch targets at least 44 by 44 px; full keyboard operation (arrow keys step $t$). " + KATEX,
        HOUSE,
    ],
    minutes=9,
)


# =====================================================================================================================
# T09  Continuity judged on the domain
# =====================================================================================================================
T09 = tool(
    tid="M12-CH05-T09",
    name="Continuity Lives on the Domain",
    class_subject=CLASS,
    chapter=CHAPTER_FIELD,
    reference="section 5.2, pages 105 to 107 and 111",
    concept=r"Continuity as a property of a rule together with its domain: only points of the domain are tested, and each "
            r"one only from the sides on which the domain has points beside it.",
    category="Cat. 15: Assessment & Reasoning Tool",
    ui_pattern="UI 7: Challenge-Based Problem-Solving Interface",
    objective=r"Determine the points of discontinuity of a rule on a chosen domain, and construct domains on which the same "
              r"rule is continuous.",
    experience=r"The student keeps one rule fixed and switches points and stretches of its domain on and off. A jump stops "
               r"counting when its point leaves the domain, an end of the domain is judged from one side only, and a point "
               r"with no neighbours cannot fail whatever its value is. The same rule therefore gives a continuous function "
               r"on one domain and not on another.",
    initial_screen=(
        r"Tab 1 (Predict) is open in light mode on a 1280 by 720 reference screen; a tab bar reads Predict, Experiment, "
        r"Explain, with Undo and Reset at its right end. The left 68% is the work area: a plane with equal units, $x$ from "
        r"$-3$ to $4$ and $y$ from $-4$ to $5$, on which rule R1 is drawn in solid cobalt (#1D4ED8) over the whole domain "
        r"$[-3, 4]$. It arrives at height $2$ from the left of $x = -1$ and has the value $-1$ there; it arrives at height "
        r"$-1$ from both sides of $x = 1$ and has the value $2$ there; open rings and filled discs are exact. Directly "
        r"under the plane, aligned with the $x$ axis, the input dock holds the domain strip: eight point cells at the "
        r"integers $-3$ to $4$ and seven stretch cells between them, all switched on. The right rail (32%) lists a verdict "
        r"row for each integer point ('discontinuous' beside $-1$ and $1$, 'continuous' beside the other six) and under it "
        r"the opening question 'Delete only the two points $x = -1$ and $x = 1$ from the domain. How many points of "
        r"discontinuity are left?' with three chips and an unpressed Lock button."),
    objects=[
        ("Prediction chips", "three segmented choices with a Lock button",
         r"Predict only: $0$, $1$ or $2$ points of discontinuity left. Lock is enabled after a choice. No default."),
        ("Domain strip", "row of toggle cells under the $x$ axis",
         r"Eight point cells at $x = -3, -2, \ldots, 4$ and seven stretch cells $(n, n + 1)$ for $n = -3, \ldots, 3$; each "
         r"is on (in the domain) or off. All on by default in Predict and Experiment; each challenge tier sets its own "
         r"opening domain and required points."),
        ("Rule chips", "two segmented preset chips",
         r"Experiment only; the challenge rules are never offered here. R1: $f(x) = x + 3$ for $x < -1$, $f(-1) = -1$, $f(x) = x^{2} - 2$ for $-1 < x < 1$, $f(1) = 2$, $f(x) = x - 2$ "
         r"for $1 < x < 3$, $f(3) = 1$, $f(x) = 4 - x$ for $x > 3$. R2: $g(x) = 1 - x$ for $x \le 1$ and "
         r"$g(x) = \frac{1}{x - 1}$ for $x > 1$. Default R1."),
        ("Point marker", "tap to mark points on the graph",
         r"Tier 1 only: marks or unmarks any integer point of the domain as a point of discontinuity. No marks at the "
         r"start."),
        ("Tier selector", "three segmented chips", r"Tier 1, 2 and 3 of the Explain tab."),
        ("Test button", "solid primary button", r"Explain only; the attempt number stands beside it."),
    ],
    representations=["graph of the rule on the chosen domain", "domain strip of points and stretches",
                     "verdict row for each integer point of the domain"],
    actions=[
        r"Predict what deleting two points does and lock the choice.",
        r"Tap point cells and stretch cells to remove them from the domain or to put them back.",
        r"Switch between the two rules.",
        r"Mark points of discontinuity, or trim the domain to meet a requirement, and press Test.",
    ],
    behaviour=[
        r"A removed stretch turns its arc into a thin dashed dark slate (#334155) ghost; a removed point leaves a hole in "
        r"the graph. A removed point has no verdict row.",
        r"Every cell is at least 44 px high and point cells never overlap stretch cells. With the keyboard, left and right "
        r"arrows move along the strip and the space bar switches the cell.",
        r"In Predict the strip is locked until the choice is locked; after Lock the tool itself switches off the point "
        r"cells at $-1$ and $1$ in one 200 ms step, and Experiment and Explain open.",
        r"In tier 1 the domain is fixed and the strip is read only. In tiers 2 and 3 the required point cells are locked "
        r"on.",
        r"If every cell is off, the rail reads 'the domain is empty: there is no point to test' and Test is disabled.",
        r"In Explain the verdict rows and the side arrows are hidden until Test; any change after a Test hides them again.",
        r"A runaway side leaves the plane at the top or bottom edge with an arrow glyph; no vertical segment is drawn "
        r"across a jump.",
    ],
    rules=[
        r"The domain is the union of the cells that are on. For an integer $c$ of the domain the left side counts only if "
        r"the stretch $(c - 1, c)$ is on, and the right side only if $(c, c + 1)$ is on.",
        r"$c$ is a point of discontinuity exactly when some side that counts has a limit different from the value at $c$, "
        r"an unbounded side included. If no side counts, the function is continuous at $c$. A number outside the domain is "
        r"neither.",
        r"Inside every stretch each rule is a single polynomial or a reciprocal formula with a nonzero denominator, so "
        r"every interior point of a stretch of the domain is continuous; only integers need rows.",
        r"R1 on the full domain, as left limit, value, right limit: at $-1$: $2, -1, -1$; at $1$: $-1, 2, -1$; at $3$: "
        r"$1, 1, 1$ although the formula changes. At $-3$ only the right side exists, limit $0$ and value $0$; at $4$ only "
        r"the left side, limit $0$ and value $0$.",
        r"R2 on the full domain: at $1$ the left limit and the value are $0$ and the right side grows without bound; at "
        r"every other integer of the window the counting sides agree with the value.",
        r"A function is called continuous exactly when no point of its domain fails.",
        r"Rule R3, shown only in tier 1: domain $[-3, -1) \cup \{0\} \cup (1, 3] \cup \{4\}$ with $h(x) = x + 4$ for "
        r"$-3 \le x < -1$, $h(0) = -3$, $h(x) = 3 - x$ for $1 < x < 2$, $h(2) = -1$, $h(x) = x - 1$ for $2 < x < 3$, "
        r"$h(3) = -2$ and $h(4) = 3$.",
        r"Rule R4, shown only in tier 2: $k(x) = \frac{1}{x + 1}$ for $x < -1$, $k(x) = x + 2$ for $-1 \le x < 2$ and "
        r"$k(x) = 8 - 2x$ for $x \ge 2$. On the full domain only $x = -1$ fails: the left side runs off while $k(-1) = 1$.",
        r"Rule R5, shown only in tier 3: $m(x) = x + 1$ for $x < 0$, $m(0) = 3$, $m(x) = 3 - x$ for $0 < x < 2$, "
        r"$m(2) = 3$ and $m(x) = x - 3$ for $x > 2$. On the full domain, as left limit, value, right limit: at $0$: "
        r"$1, 3, 3$; at $2$: $1, 3, -1$.",
        r"All comparisons use exact values; no tolerance is needed.",
    ],
    visual_response=[
        (r"Locks the prediction",
         r"The two point cells switch off, holes appear at $x = -1$ and $x = 1$, the verdict rows update and the chosen "
         r"chip stays outlined for comparison."),
        (r"Switches a cell",
         r"The arc or point on the plane and the verdict rows of the neighbouring integers change in the same frame; a "
         r"faint dark slate copy of the previous strip stays above the strip until the next change."),
        (r"Focuses a verdict row",
         r"A short arrow is drawn along each side that counts, ending at the height it reaches, beside the filled disc of "
         r"the value."),
        (r"Switches the rule",
         r"The graph changes in 200 ms and the domain is kept."),
        (r"Presses Test",
         r"For every point in question the tool draws its counting sides as arrows with their heights beside the value, "
         r"then states what the student's own marks or domain achieve."),
    ],
    feedback=[
        (r"Parameter change: switches a cell or a rule",
         r"Immediate in Experiment: graph and rows update; a row reads, for example, 'judged from the left only: arrives at "
         r"$0$, value $0$'."),
        (r"Prediction locked",
         r"After the two cells switch off the strip states the facts, 'no row fails now, although the graph still jumps at "
         r"$-1$', and the student's choice stays beside it. Never 'wrong'."),
        (r"Correct move",
         r"Delayed until Test. Tier 1: 'at $2$ both sides arrive at $1$ but the value is $-1$; at $3$ the only side "
         r"arrives at $2$ but the value is $-2$'. Tier 2: '$-1$ is now an end of the domain and is judged from the right "
         r"alone'. Tier 3: 'the point $2$ has no neighbour left, so there is nothing for its value to disagree with'."),
        (r"Incorrect move",
         r"Delayed until Test. The student's own marks or domain stay on screen with the arrows that contradict them, for "
         r"example 'at $4$ no side counts, so nothing can disagree with $h(4)$' for an extra mark, or 'your domain still "
         r"fails at $-1$: from the left the heights run off while $k(-1) = 1$'. A continuous domain that removes more cells "
         r"than needed reads 'continuous, but a smaller cut exists'."),
        (r"Invalid build: switching off a required point, editing the fixed domain of tier 1, or an empty domain",
         r"The cell holds still and the strip names the reason: 'this point must stay', 'the domain of this tier is given' "
         r"or 'a function needs at least one point'."),
        (r"Relationship reached: a rule is continuous on a domain although its graph still jumps or runs off",
         r"Immediate in Experiment: a 150 ms snap and the label 'continuous on this domain: every lift of the pen is where "
         r"there is no point'."),
        (r"Pattern discovered: the student has made one end of the domain and one point with no neighbours",
         r"The strip asks once: 'Switch rules and isolate another point. Can a point with no neighbours ever fail?'"),
        (r"Stuck: three Tests that fail, or 45 s without a change in Explain",
         r"The hint ladder is offered one tier at a time."),
        (r"Challenge completed",
         r"An insight card states the invariant 'each point of the domain is compared only along the sides that the domain "
         r"supplies', the number of Tests used, and an edge case for the sandbox: the domain made of the eight integer "
         r"points alone."),
        (r"Timing",
         r"Immediate in Experiment and, after the lock, in Predict. Delayed in Explain."),
    ],
    hints=[
        r"Tier 1, visual spotlight: the domain strip pulses once from left to right, so that the cells beside every point "
        r"can be seen.",
        r"Tier 2, conceptual nudge: 'For this point, which sides does the domain actually contain, and what height does "
        r"each of them reach?'",
        r"Tier 3, worked micro-step, by challenge tier. Tier 1: the tool writes 'at $x = 4$ neither neighbouring stretch "
        r"is in the domain, so nothing can disagree'; the student judges the other points. Tier 2: the tool writes "
        r"$\lim_{x \to -1^{+}} k(x) = 1 = k(-1)$; the student decides what to do with the left side. Tier 3: the tool writes "
        r"the three heights $1, 3, 3$ at $x = 0$; the student chooses the cell to remove there and then treats $x = 2$.",
    ],
    flow="Predict -> Experiment -> Observe -> Explain",
    phases=[
        dict(name="Tab 1 Predict", purpose=r"Commit to what deleting two points does before seeing it.",
             prompt="Predict what deleting the two points does, then lock your choice.",
             controls=["Prediction chips"], feedback="immediate"),
        dict(name="Tab 2 Experiment", purpose=r"Change the domain of a fixed rule and read each point.",
             prompt="Switch points and stretches off and on, and read every verdict.",
             controls=["Domain strip", "Rule chips"], feedback="immediate"),
        dict(name="Tab 3 Explain", purpose=r"Judge a new function and build domains to order.",
             prompt="Mark the failing points or trim the domain, then press Test.",
             controls=["Tier selector", "Domain strip", "Point marker", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"For rule R3 on its given domain, mark every point of discontinuity.",
         r"Accepted at Test exactly when the marks are $x = 2$ and $x = 3$ and no other point is marked. At $2$ both sides "
         r"arrive at $1$ and the value is $-1$; at $3$ only the left side counts, it arrives at $2$ and the value is "
         r"$-2$."),
        ("Boundary or misconception",
         r"For rule R4, whose graph runs off beside $x = -1$, keep the point $x = -1$ in the domain and make $k$ continuous "
         r"by removing as few cells as possible.",
         r"Starts with all cells on. Accepted at Test exactly when the only cell off is the stretch $(-2, -1)$."),
        ("Inverse or synthesis",
         r"For rule R5, keep the points $x = 0$ and $x = 2$ in the domain and make $m$ continuous by removing as few cells "
         r"as possible.",
         r"Starts with all cells on. Accepted at Test exactly when the cells off are the stretches $(-1, 0)$, $(1, 2)$ and "
         r"$(2, 3)$ and no others."),
    ],
    completion=(
        r"The Mathematical Takeaway Card shows the student's last tested domain on its graph with the rows of the special "
        r"points and states: 'A function is continuous when it is continuous at every point of its domain. A number outside "
        r"the domain is not asked about, an end of the domain is judged from one side, and a point with no neighbours "
        r"passes.' Exit actions: Open sandbox (Experiment with the last domain) and Next practice problem."),
    reset=(
        r"Undo reverses one cell, rule, mark or Test, up to 30 steps; the locked prediction stays. Reset View removes "
        r"arrows and outlines. Reset Phase restores the opening state of the tab or tier (Predict is closed once locked). "
        r"New Case moves to the other rule in Experiment and to the next tier in Explain. Completed tiers stay marked."),
    constraints=[
        r"Colour tokens: the rule on its domain cobalt #1D4ED8 solid, removed parts dark slate dashed, failing points an "
        r"amber #B45309 ring with the word 'discontinuous', passing points a teal #0F766E tick with the word 'continuous'. "
        r"A cell that is off is hatched as well as pale.",
        CONTRAST,
        r"Equal units on both axes; plane and domain strip take at least 65% of the viewport; at most 4 primary controls "
        r"and 3 linked representations.",
        r"Touch targets at least 44 by 44 px; full keyboard operation. " + KATEX,
        HOUSE,
    ],
    minutes=8,
)


# =====================================================================================================================
# T10  Where the inner values of a composite land
# =====================================================================================================================
T10 = tool(
    tid="M12-CH05-T10",
    name="Where the Inner Values Land",
    class_subject=CLASS,
    chapter=CHAPTER_FIELD,
    reference="section 5.2.1, pages 115 and 118",
    concept=r"Continuity of $f \circ g$ at $c$: what continuity of $g$ at $c$ together with continuity of $f$ at $g(c)$ "
            r"guarantees, and why the values that $g$ actually takes near $c$ decide the matter when $f$ is broken at "
            r"$g(c)$.",
    category="Cat. 8: Experimentation & Discovery Playground",
    ui_pattern="UI 6: Experimentation Playground",
    objective=r"Test whether a composite function is continuous by sending batches of inputs through both functions, and "
              r"construct inner functions that decide the outcome.",
    experience=r"The student faces an outer function with a jump exactly where the inner function takes it, and hunts for "
               r"an inner function that leaves the composite unbroken. Batches of inputs show where the inner values land "
               r"and which piece of the outer function receives them. A jump in the outer function matters only if the "
               r"values that arrive there, from either side, head for a height other than the value of the composite.",
    initial_screen=(
        r"Tab 1 (Problem) is open in light mode on a 1280 by 720 reference screen; a tab bar reads Problem, Interaction, "
        r"Insight, with Undo and Reset at its right end. A configurator strip across the top shows the outer function, "
        r"fixed at F1, $f(t) = t$ for $t < 1$ and $f(t) = t + 2$ for $t \ge 1$, the inner chips G1 to G4 with G1, "
        r"$g(x) = 1 + x$, selected, and the probe buttons. Below it the sample space (left 66%) stacks two planes with "
        r"equal units on their own axes: the graph of $g$ ($x$ from $-1$ to $1$, $t$ from $-3$ to $3$) in solid cobalt "
        r"(#1D4ED8) above the graph of $f$ ($t$ from $-3$ to $3$, vertical axis from $-6$ to $6$) in dashed magenta "
        r"(#BE185D). On the right (34%) an output dot plot on a vertical axis from $-6$ to $6$ is empty except for an amber "
        r"(#B45309) marker at $f(g(0)) = 3$. The prompt reads 'Find an inner function, not constant, giving an unbroken "
        r"composite.'"),
    objects=[
        ("Outer chips", "three segmented preset chips",
         r"F1: $f(t) = t$ for $t < 1$ and $t + 2$ for $t \ge 1$. F2: $f(t) = 2t$ for $t \ne 1$ and $f(1) = -1$. "
         r"F3: $f(t) = 4 - t^{2}$. Default F1; the Problem tab keeps F1."),
        ("Inner chips", "segmented preset chips",
         r"G1: $g(x) = 1 + x$. G2: $g(x) = 1 + x^{2}$. G3: $g(x) = 1 - |x|$. G4: $g(x) = 1$. G5: $g(x) = -2$ for $x < 0$ "
         r"and $2$ for $x \ge 0$. Problem offers G1 to G4; Interaction offers all five. Default G1."),
        ("Probe buttons", "three batch buttons and Clear",
         r"+1, +10 and +100 pairs. Pair $n$ is $x = -\frac{1}{n + 1}$ with $x = \frac{1}{n + 1}$, $n = 1, 2, \ldots$, up "
         r"to $300$ pairs."),
        ("Answer dock", "entry that changes with the tier",
         r"Tier 1: two number boxes, 'left outputs approach' and 'right outputs approach', and the choice 'continuous' or "
         r"'not continuous' at $0$. Tier 2: two integer steppers for the side slopes $a$ and $b$ of $g(x) = 2 + ax$ for "
         r"$x < 0$ and $g(x) = 2 + bx$ for $x \ge 0$, each from $-2$ to $2$, default $0$. Tier 3: tap the $x$ axis of the "
         r"inner graph to mark inputs $c$ from $-1.5$ to $3.5$ in steps of $0.5$."),
        ("Tier selector", "three segmented chips", r"Tier 1, 2 and 3 of the Insight tab."),
        ("Test button", "solid primary button", r"Insight only."),
    ],
    representations=["graph of the inner function with the probes", "graph of the outer function receiving the inner values",
                     "dot plot of the outputs against the value at the point"],
    actions=[
        r"Choose an inner function and send batches of inputs through both functions.",
        r"Compare where the outputs gather from the left and from the right with the value at the point.",
        r"Change the outer function and look for a broken outer function with an unbroken composite.",
        r"Enter limits, build an inner function or mark inputs, then press Test.",
    ],
    behaviour=[
        r"Each probe travels from its input up to the graph of $g$, across to the value $t$ on the axis of $f$ and on to "
        r"its output, as one 200 ms trace for the whole batch. Left probes are magenta circles marked L, right probes teal "
        r"(#0F766E) squares marked R.",
        r"Probes accumulate; changing a function clears them and keeps a faint dark slate ghost of the previous output "
        r"pile.",
        r"Outputs are computed exactly from the rational inputs; the dot plot stacks them in bins of width $0.25$ and "
        r"prints the latest left and right outputs to four decimals.",
        r"No verdict appears before $10$ pairs have been sent. Interaction and Insight open after the first batch on an "
        r"inner function that is not constant.",
        r"In Insight the probes, the dot plot and the marker are hidden until Test; the student sees the formulas and, in "
        r"tier 3, the separate graphs of the inner and outer functions, never the graph of the composite.",
        r"Number boxes accept integers and fractions; other text is refused with the note 'enter one number'.",
        r"At Test in tier 3 the pairs are $c - \frac{1}{n + 1}$ and $c + \frac{1}{n + 1}$, sent about each marked input "
        r"$c$ only; if a break is still unmarked the strip says so without showing where.",
    ],
    rules=[
        r"Write $h = f \circ g$. $h$ is continuous at $0$ exactly when the left outputs and the right outputs both approach "
        r"$h(0) = f(g(0))$; verdicts use the exact one sided limits, never the plotted dots.",
        r"If $g$ is continuous at $c$ and $f$ is continuous at $g(c)$, then $f \circ g$ is continuous at $c$. The chapter "
        r"states this without proof; it says nothing when either condition fails.",
        r"With F1, as left limit, right limit, value of $h$ at $0$: G1: $1, 3, 3$ (broken). G2: $3, 3, 3$. G3: $1, 1, 3$ "
        r"(broken). G4: $3, 3, 3$. G5: $-2, 4, 4$ (broken).",
        r"With F2: G1, G2 and G3: both limits $2$, value $-1$ (broken). G4: $-1, -1, -1$. G5: $-4, 4, 4$ (broken).",
        r"With F3: G1 to G4: $3, 3, 3$. G5: $0, 0, 0$, so the composite is continuous although $g$ is broken at $0$.",
        r"Tier 1 and tier 2 outer function: $H(t) = t + 1$ for $t \le 2$ and $5 - 2t$ for $t > 2$. Tier 3: $S(t) = 0$ for "
        r"$t < -1$, $2$ for $-1 \le t < 3$ and $4$ for $t \ge 3$, with $g(x) = x^{2} - 2x$ on $-2 \le x \le 4$; the planes "
        r"rescale once to hold $g(x)$ from $-1$ to $8$.",
        r"An input that sends $g$ exactly onto a jump of the outer function takes the value the outer function is given "
        r"there.",
    ],
    visual_response=[
        (r"Sends a batch",
         r"Traces run through both planes, the dots join their piles on the output axis and the latest left and right "
         r"outputs are printed."),
        (r"Changes a function",
         r"The graph morphs in 200 ms, the marker moves to the new $f(g(0))$ and the old pile stays as a faint ghost."),
        (r"Brings both piles onto the marker",
         r"The two piles close on the amber marker and a teal bracket joins them."),
        (r"Solves the opening problem",
         r"A consolidation card opens beside the planes with two rows, '$g$ unbroken at $0$' and '$f$ unbroken at $g(0)$', "
         r"ticked or crossed with words for the student's pair, and the sentence that the guarantee needs both rows."),
        (r"Presses Test",
         r"The tool sends $100$ pairs through the student's own entries or build, draws any predicted heights as dashed "
         r"lines on the output axis and shows where the piles actually gather."),
    ],
    feedback=[
        (r"Parameter change: chooses a function or sends a batch",
         r"Immediate in Problem and Interaction: traces, piles and printed outputs update; the strip reads, for example, "
         r"'inner values arrive on both sides of $1$'."),
        (r"Correct move",
         r"Delayed until Test in Insight. Tier 1: 'from the left $g$ stays below $2$ and from the right above it, so two "
         r"different formulas of $H$ are used'. Tier 2: 'your $g$ never rises above $2$, so only the formula that agrees "
         r"with $H(2)$ is ever used'. Tier 3: '$S$ also breaks at $-1$, but $g(x) \ge -1$ everywhere, so near $x = 1$ only "
         r"the level $2$ is used'."),
        (r"Incorrect move",
         r"Delayed until Test. The student's own limits, inner function or marks are carried through the probes and the "
         r"strip names what the outputs show, for example 'your $g$ sends the right inputs above $2$; those outputs gather "
         r"at $1$ while the value is $3$'. Entries stay editable; the strip never says 'wrong'."),
        (r"Invalid build: a constant inner function offered for the problem or for tier 2, or an unreadable entry",
         r"In Problem the strip says 'this $g$ never moves; find one that does'. In tier 2 Test is refused with 'both slopes "
         r"are zero: build an inner function that moves'. A number box keeps its value with the note 'enter one number'."),
        (r"Relationship reached: the composite is unbroken although the outer function is broken at $g(0)$",
         r"Immediate in Problem and Interaction: a 150 ms snap and the label 'broken outer function, unbroken composite'."),
        (r"Pattern discovered: three inner functions probed with the same broken outer function",
         r"The strip asks once: 'On which sides of the jump did each inner function arrive, and which arrivals left the "
         r"composite unbroken?'"),
        (r"Stuck: three Tests that fail, or 45 s without a change in Insight",
         r"The hint ladder is offered one tier at a time."),
        (r"Challenge completed",
         r"An insight card states the invariant 'near $c$ the composite sees the outer function only at values that the "
         r"inner function takes', the number of Tests used, and an edge case for the sandbox: the broken inner function "
         r"G5 under F3."),
        (r"Timing",
         r"Immediate in Problem and Interaction. Delayed in Insight."),
    ],
    hints=[
        r"Tier 1, visual spotlight: the point $t = g(c)$ on the axis of the outer function and the arriving values pulse "
        r"once.",
        r"Tier 2, conceptual nudge: 'From each side of the input, on which side of $g(c)$ do the inner values arrive, and "
        r"which formula receives them?'",
        r"Tier 3, worked micro-step, by challenge tier. Tier 1: the tool writes $g(-0.1) = 1.9$ and $H(1.9) = 2.9$; the "
        r"student works out the right side and the value. Tier 2: the tool writes that $H(t) = t + 1$ agrees with "
        r"$H(2) = 3$ for $t \le 2$; the student chooses $a$ and $b$. Tier 3: the tool writes "
        r"$g(0.9) = g(1.1) = -0.99$; the student decides about $x = 1$ and finds the other inputs.",
    ],
    flow="Problem -> Interaction -> Mathematical Insight",
    phases=[
        dict(name="Tab 1 Problem", purpose=r"Meet a jump in the outer function and look for an unbroken composite.",
             prompt="Find an inner function, not constant, giving an unbroken composite.",
             controls=["Inner chips", "Probe buttons"], feedback="immediate"),
        dict(name="Tab 2 Interaction", purpose=r"Compare other pairs of outer and inner functions.",
             prompt="Pair other outer and inner functions and compare both output piles.",
             controls=["Outer chips", "Inner chips", "Probe buttons"], feedback="immediate"),
        dict(name="Tab 3 Insight", purpose=r"Predict, construct and locate without the probes.",
             prompt="Choose a tier, commit your answer and press Test.",
             controls=["Tier selector", "Answer dock", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"For the outer function $H$ and $g(x) = 2 + x$, enter what the left and the right outputs of $H \circ g$ approach "
         r"at $0$ and say whether it is continuous there.",
         r"Accepted at Test exactly when the left entry is $3$, the right entry is $1$ and the choice is 'not continuous' "
         r"($H(g(0)) = 3$)."),
        ("Boundary or misconception",
         r"$H$ is broken at $2$. Choose side slopes so that $g(0) = 2$, $g$ is not constant and $H \circ g$ is continuous "
         r"at $0$.",
         r"Accepted at Test exactly when $a \ge 0$, $b \le 0$ and $a$, $b$ are not both $0$."),
        ("Inverse or synthesis",
         r"With $S$ and $g(x) = x^{2} - 2x$, mark every input at which $S \circ g$ is discontinuous.",
         r"Accepted at Test exactly when the marks are $c = -1$ and $c = 3$ and no other input is marked. The value "
         r"$g(1) = -1$ lies on a jump of $S$ but is approached only from above."),
    ],
    completion=(
        r"The Mathematical Takeaway Card shows the student's last tested pair with its two limits and value, and states: "
        r"'If $g$ is continuous at $c$ and $f$ is continuous at $g(c)$, then $f \circ g$ is continuous at $c$. When $f$ is "
        r"broken at $g(c)$ nothing is forced either way: follow the values that $g$ takes near $c$.' Exit actions: Open "
        r"sandbox (Interaction, with the chips as last used there) and Next practice problem."),
    reset=(
        r"Undo reverses one chip, batch, entry, mark or Test, up to 30 steps. Reset View clears dots, ghosts and "
        r"outlines. Reset Phase restores the opening state of the tab or tier. New Case moves to the next inner function "
        r"in Problem and Interaction and to the next tier in Insight. Completed tiers stay marked."),
    constraints=[
        r"Colour tokens: inner graph cobalt #1D4ED8 solid, outer graph magenta #BE185D dashed, left probes magenta circles "
        r"marked L, right probes teal #0F766E squares marked R, the value at the point an amber #B45309 diamond with its "
        r"label.",
        CONTRAST,
        r"Equal units on the two axes of each plane; planes and dot plot take at least 65% of the viewport; at most 4 "
        r"primary controls and 3 linked representations.",
        r"Touch targets at least 44 by 44 px; full keyboard operation. " + KATEX,
        HOUSE,
    ],
    minutes=9,
)


# =====================================================================================================================
# T11  Implicit differentiation move by move
# =====================================================================================================================
T11 = tool(
    tid="M12-CH05-T11",
    name="Implicit Differentiation, Move by Move",
    class_subject=CLASS,
    chapter=CHAPTER_FIELD,
    reference="section 5.3.2, pages 122 to 123",
    concept=r"Differentiating an implicit relation as a chain of moves: every variable factor is differentiated together "
            r"with its own rate, and the resulting linear equation is solved for $\frac{dy}{dx}$ wherever its coefficient "
            r"is not zero.",
    category="Cat. 6: Step-by-Step Problem-Solving Environment",
    ui_pattern="UI 3: Algebraic Manipulation Interface",
    objective=r"Construct the derivative of an implicit relation by moves of the student's own choosing, and test the "
              r"resulting slope against the curve.",
    experience=r"The student differentiates a relation term by term, deciding for every factor how fast it changes, and "
               r"then rearranges until the derivative stands alone. Each finished line is turned into a straight line "
               r"through a point of the curve, so a lost factor shows itself as a line that cuts across. Different orders "
               r"of moves reach the same line, and where the divisor vanishes the line stands upright or says nothing.",
    initial_screen=(
        r"Tab 1 (Construct) is open in light mode on a 1280 by 720 reference screen; a tab bar reads Construct, Compare, "
        r"Refine, with Undo and Reset at its right end. The left 65% is the derivation canvas holding the relation "
        r"$x^{2}y + y^{2} = 6$ and the point $(1, 2)$, with the history bar across its top. The right 35% is the linked "
        r"graph, collapsible and open on load: a window with equal units, $x$ from $-1$ to $3$ and $y$ from $0$ to $4$, "
        r"showing the branch of the curve through an amber (#B45309) point at $(1, 2)$ in solid cobalt (#1D4ED8). Above the "
        r"relation a card reads 'Another attempt wrote $2xy + x^{2}\frac{dy}{dx} + 2y = 0$. Will the line it gives touch "
        r"the curve at $(1, 2)$?' with the chips 'touches the curve' and 'cuts across it' and a Lock button. No line is "
        r"drawn."),
    objects=[
        ("Prediction chips", "two segmented choices with a Lock button",
         r"'touches the curve' or 'cuts across it' for the line of the given attempt. No default."),
        ("Relation chips", "three segmented preset chips",
         r"Compare only: E1 $x^{2}y + y^{2} = 6$ at $(1, 2)$; E2 $x^{2} - xy + y^{3} = 7$ at $(1, 2)$; E3 the same relation "
         r"at $(3, 1)$. Default E1."),
        ("Term moves", "tap a term to differentiate it",
         r"Opens the term with one empty rate slot beside each variable factor; each slot takes $1$ or $\frac{dy}{dx}$. A "
         r"product opens as its two product rule pieces, each with a slot. A constant gives $0$. Terms can be taken in any "
         r"order, before or after they are moved across."),
        ("Algebra moves", "drag and tap moves on the equation",
         r"Drag a term across the equals sign (its sign changes); select two or more terms containing $\frac{dy}{dx}$ to "
         r"take it out as a factor; drag a factor or bracket under the other side to divide by it."),
        ("Tier selector", "three segmented chips", r"Tier 1, 2 and 3 of the Refine tab."),
        ("Test panel", "solid primary button with one answer slot",
         r"Refine only. Tier 2 adds the choice 'a number', 'not defined, upright tangent' or 'the formula says nothing' "
         r"for the given point. Tier 3 adds two coordinate boxes, which accept fractional powers and decimals, and the same choice for the "
         r"origin."),
    ],
    representations=["derivation canvas with the current equation", "history bar of moves",
                     "linked graph of the curve with the line of the derived slope"],
    actions=[
        r"Judge the line of a given attempt and lock the judgement.",
        r"Differentiate the terms one at a time, choosing the rate of each variable factor.",
        r"Move terms across, take out the common factor and divide.",
        r"Tap an earlier token in the history bar and branch from it.",
        r"Finish a derivation for a new relation, give the extra answer where asked and press Test.",
    ],
    behaviour=[
        r"Division stays greyed while any term is still undifferentiated; a tap on it lists the waiting terms.",
        r"Undo and the history bar restore any earlier line; a branch keeps the old line as a side token.",
        r"A term counts as differentiated only when all its slots are filled; no slot has a default.",
        r"As soon as the canvas reads $\frac{dy}{dx}$ equals an expression, Construct and Compare draw the line of that "
        r"slope through the point and print beside it the slope from the point to a nearby point of the curve, found "
        r"numerically at an input $0.001$ to the right.",
        r"At an upright point the nearby point is taken $0.001$ higher in $y$ instead of to the right, and the tool says "
        r"so.",
        r"For E2, E3 and the relations of tiers 1 and 2 the graph window has equal units, $4$ wide and $4$ high, centred "
        r"on the stated point; in tier 3 it runs from $-2$ to $5$ on both axes.",
        r"In Refine the graph shows only the curve and the point; no line, nearby slope or tick appears until Test.",
        r"Compare and Refine open after the opening judgement is locked. The graph panel collapses to a tab at the right "
        r"edge.",
    ],
    rules=[
        r"Derivatives with respect to $x$: $x^{n}$ gives $nx^{n - 1}$ times its slot; $y^{n}$ gives $ny^{n - 1}$ times its "
        r"slot; $\sin y$ gives $\cos y$ times its slot; a product $pq$ gives $p'q + pq'$ with a slot on each derivative; a "
        r"constant gives $0$. The right slot is $1$ for a factor in $x$ and $\frac{dy}{dx}$ for a factor in $y$.",
        r"E1: $2xy + x^{2}\frac{dy}{dx} + 2y\frac{dy}{dx} = 0$, so $\frac{dy}{dx} = -\frac{2xy}{x^{2} + 2y}$ where "
        r"$x^{2} + 2y \ne 0$; at $(1, 2)$ it is $-\frac{4}{5}$.",
        r"The given attempt solves to $\frac{dy}{dx} = -\frac{2y(x + 1)}{x^{2}}$, which is $-8$ at $(1, 2)$.",
        r"E2 and E3: $\frac{dy}{dx} = \frac{y - 2x}{3y^{2} - x}$ where $3y^{2} \ne x$; at $(1, 2)$ it is $0$ (level); at "
        r"$(3, 1)$ the divisor is $0$ and the numerator is $-5$: not defined, upright tangent.",
        r"A point at which divisor and numerator are both $0$ gives no slope from the formula, and the tool says exactly "
        r"that.",
        r"If every slot has been set to $1$, no $\frac{dy}{dx}$ remains: there is nothing to solve for, and the tool says "
        r"so at the first attempt to factor or divide.",
        r"A final expression is accepted when it equals the correct one as a function of $x$ and $y$, tested symbolically, "
        r"however it is arranged.",
    ],
    visual_response=[
        (r"Differentiates a term",
         r"The term is replaced on the canvas by its derivative with the chosen slots and a new token joins the history "
         r"bar."),
        (r"Moves a term, takes out a factor or divides",
         r"The parts slide to their new places in 200 ms and keep their colour; every $\frac{dy}{dx}$ stays magenta "
         r"(#BE185D)."),
        (r"Isolates $\frac{dy}{dx}$",
         r"In Construct and Compare a dashed magenta line of the derived slope appears on the graph with the nearby slope "
         r"of the curve beside it; the previous line stays as a dark slate ghost."),
        (r"Branches from a token",
         r"Canvas and graph return to that line and the later tokens move to a side branch."),
        (r"Presses Test",
         r"The student's line is drawn at the point beside the curve; in a derivation that misses, the first token whose "
         r"slot differs gets a dashed amber frame."),
    ],
    feedback=[
        (r"Parameter change: chooses a relation or fills a slot",
         r"Immediate in Construct and Compare: canvas, history and graph update."),
        (r"Prediction locked",
         r"The line of the attempt is drawn and the strip states the facts: 'this line has slope $-8$; the curve beside the "
         r"point has slope about $-0.80$'. The choice stays on screen. Never 'wrong'."),
        (r"Correct move",
         r"A legal rearrangement rewrites the line at once. A derivation whose line lies along the curve settles with a "
         r"teal tick, 'every factor in $y$ brought its rate', immediately in Construct and Compare and only after Test in "
         r"Refine."),
        (r"Incorrect move",
         r"The student's own slots are carried through to a line that cuts across the curve, shown beside the nearby slope; "
         r"the strip asks 'which factor here changes only because another letter does?' Immediate in Construct and Compare, "
         r"delayed until Test in Refine. Every token stays editable."),
        (r"Invalid build: dividing before all terms are differentiated, factoring a term without $\frac{dy}{dx}$, or "
         r"dividing by a bracket that is identically zero",
         r"The move gives way under the finger and springs back; the term that blocks it is highlighted with the reason."),
        (r"Relationship reached: the divisor is zero at the chosen point",
         r"Immediate in Construct and Compare: the line stands upright with an amber label 'divisor zero here'."),
        (r"Pattern discovered: two relations solved with lines that lie along their curves",
         r"The strip asks once: 'Which factors brought $\frac{dy}{dx}$ with them? Can you find a term containing $y$ that "
         r"would not?'"),
        (r"Stuck: three Tests that fail, or 45 s without a move in Refine",
         r"The hint ladder is offered one tier at a time."),
        (r"Challenge completed",
         r"An insight card states the invariant 'one rate for each factor, then one linear equation for $\frac{dy}{dx}$, "
         r"valid where its coefficient is not zero', the number of Tests used, and an edge case for the sandbox: the origin "
         r"on the curve of tier 3."),
        (r"Timing",
         r"Immediate in Construct and Compare. Delayed in Refine."),
    ],
    hints=[
        r"Tier 1, visual spotlight: every factor containing $y$ in the relation pulses once.",
        r"Tier 2, conceptual nudge: 'Which letter depends on which, and how fast does each factor change when $x$ does?'",
        r"Tier 3, worked micro-step, by challenge tier. Tier 1: the tool writes the first piece of the product rule for "
        r"$xy^{3}$, namely $y^{3} \cdot 1$; the student builds the second piece and the rest. Tier 2: the tool writes "
        r"$\frac{d}{dx}(x^{2}) = 2x$ and the two pieces of $x \sin y$ with empty slots. Tier 3: the tool writes "
        r"$3x^{2} + 3y^{2}\frac{dy}{dx} = 6y + 6x\frac{dy}{dx}$; the student solves it and then looks for the level point.",
    ],
    flow="Construct -> Test -> Compare -> Refine",
    phases=[
        dict(name="Tab 1 Construct", purpose=r"Judge a faulty line and then build the derivation of the same relation.",
             prompt="Judge the given line, lock it, then build your own derivation.",
             controls=["Prediction chips", "Term moves", "Algebra moves"], feedback="immediate"),
        dict(name="Tab 2 Compare", purpose=r"Compare level and upright points of one new relation.",
             prompt="Derive each relation once and compare the lines at its points.",
             controls=["Relation chips", "Term moves", "Algebra moves"], feedback="immediate"),
        dict(name="Tab 3 Refine", purpose=r"Derive new relations without the line and commit with Test.",
             prompt="Choose a tier, finish the derivation and press Test.",
             controls=["Tier selector", "Term moves", "Algebra moves", "Test panel"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Derive $\frac{dy}{dx}$ for $xy^{3} + x^{2} = 12$ and test it at $(3, 1)$.",
         r"Accepted at Test exactly when the final expression equals $-\frac{y^{3} + 2x}{3xy^{2}}$. The line then shown "
         r"has slope $-\frac{7}{9}$."),
        ("Boundary or misconception",
         r"Derive $\frac{dy}{dx}$ for $x\sin y + x^{2} = 6$ and state what happens at $(2, \frac{\pi}{2})$.",
         r"Accepted at Test exactly when the expression equals $-\frac{\sin y + 2x}{x\cos y}$ and the choice is 'not "
         r"defined, upright tangent' (divisor $0$, numerator $-5$)."),
        ("Inverse or synthesis",
         r"For $x^{3} + y^{3} = 6xy$, derive $\frac{dy}{dx}$, find the point other than the origin at which the tangent is "
         r"level, and say what the formula says at the origin.",
         r"Accepted at Test exactly when the expression equals $\frac{2y - x^{2}}{y^{2} - 2x}$, the point is typed as "
         r"$(2^{4/3}, 2^{5/3})$ or within $0.005$ of $(2.520, 3.175)$, and the choice for the origin is 'the formula says "
         r"nothing'."),
    ],
    completion=(
        r"The Mathematical Takeaway Card shows the student's last derivation in three lines (differentiated, collected, "
        r"solved) with every $\frac{dy}{dx}$ highlighted and the divisor condition, and states: 'Differentiate both sides "
        r"as they stand; every function of $y$ brings the factor $\frac{dy}{dx}$; solve the linear equation and say where "
        r"its divisor vanishes.' Exit actions: Open sandbox (Compare) and Next practice problem."),
    reset=(
        r"Undo reverses one slot, move, relation or Test, up to 30 steps; the locked judgement stays. Reset View re-centres "
        r"the graph and removes ghosts. Reset Phase restores the unworked relation of the tab or tier. New Case moves to "
        r"the next relation in Compare and to the next tier in Refine. Completed tiers stay marked."),
    constraints=[
        r"Colour tokens: curve cobalt #1D4ED8 solid, derived line and every $\frac{dy}{dx}$ magenta #BE185D dashed, nearby "
        r"slope teal #0F766E dotted, point and blocked terms amber #B45309. A slot filled with $1$ and one filled with "
        r"$\frac{dy}{dx}$ differ in text, not only in colour.",
        CONTRAST,
        r"Equal units on the graph; the derivation canvas takes at least 65% of the viewport; at most 4 primary controls "
        r"and 3 linked representations.",
        r"Touch targets at least 44 by 44 px; every drag has a tap or keyboard equivalent. " + KATEX,
        HOUSE,
    ],
    minutes=10,
)


# =====================================================================================================================
# T12  Logarithm laws as joined lengths
# =====================================================================================================================
T12 = tool(
    tid="M12-CH05-T12",
    name="Logarithm Ruler: Products Become Lengths",
    class_subject=CLASS,
    chapter=CHAPTER_FIELD,
    reference="section 5.4, pages 127 to 129",
    concept=r"Logarithms turn multiplication into the addition of lengths: $\log_{b} pq = \log_{b} p + \log_{b} q$, with "
            r"its companions for quotients and positive integer powers, and no such law for a sum.",
    category="Cat. 9: Pattern Exploration Tool",
    ui_pattern="UI 2: Geometry Construction Interface",
    objective=r"Construct products, quotients and powers as joined lengths on a logarithmic ruler, and test which supposed "
              r"laws survive.",
    experience=r"Every positive number sits on the ruler at a distance from $1$ equal to its logarithm, and the student "
               r"lays these lengths end to end, forwards or backwards, in any base. Joined lengths always finish on a "
               r"product, a length taken backwards divides and repeated lengths raise to a power. The finishing number "
               r"equals the sum only for a special family of pairs that the student can hunt down, so there is no law for "
               r"the logarithm of a sum.",
    initial_screen=(
        r"Tab 1 (Predict) is open in light mode on a 1280 by 720 reference screen; a tab bar reads Predict, Experiment, "
        r"Explain, with Undo and Reset at its right end. The canvas (left 75%) holds one horizontal ruler with two scales: "
        r"above the line the lengths $\log_{2} u$ from $-3$ to $9$, below it the numbers $u$ from $\frac{1}{8}$ to $512$, "
        r"with $u = 1$ at length $0$. Over the ruler lie two loose segments that start at length $0$: a solid cobalt "
        r"(#1D4ED8) one of length $\log_{2} 3$ labelled $3$ and a double stroke teal (#0F766E) one of length "
        r"$\log_{2} 5$ labelled $5$. A slim primitive bar runs along the bottom of the canvas. The right 25% is the "
        r"invariant card with an empty case log and the question 'Join the two segments end to end. Which number will the "
        r"free end reach?' with the chips '$8$', '$15$', 'it depends on the base' and a Lock button."),
    objects=[
        ("Prediction chips", "three segmented choices with a Lock button",
         r"Predict only: '$8$', '$15$' or 'it depends on the base'. No default."),
        ("Number handles", "two draggable segment ends with numeric boxes",
         r"$p$ and $q$ from $\frac{1}{4}$ to $16$ in steps of $\frac{1}{4}$, defaults $p = 3$, $q = 5$; each box also "
         r"accepts a typed positive fraction in that range such as 9/4. Explain uses numbers that Experiment cannot set: tier "
         r"1 shows the locked pair $p = 18$, $q = 24$, tier 2 locks $p = 25$, and in tier 3 both handles run from "
         r"$\frac{1}{4}$ to $40$."),
        ("Copy steppers", "two integer steppers",
         r"$m$ and $n$, each from $-3$ to $4$: how many copies of the segment of $p$ and of $q$ are laid; a negative count "
         r"lays them backwards. Defaults $m = 1$, $n = 1$."),
        ("Base chips", "three segmented chips", r"$b = 2$, $e$ or $10$. Default $2$. Experiment only."),
        ("Tier selector", "three segmented chips", r"Tier 1, 2 and 3 of the Explain tab."),
        ("Test button", "solid primary button", r"Explain only."),
    ],
    representations=["ruler with the length scale and the number scale", "chain of segments laid end to end",
                     "case log of finishing numbers against sums"],
    actions=[
        r"Predict where two joined segments finish and lock the choice.",
        r"Drag the ends of the two segments to other numbers.",
        r"Change the numbers of copies, forwards and backwards, and read the finishing number.",
        r"Change the base and compare every length.",
        r"Set up a required chain and press Test.",
    ],
    behaviour=[
        r"All copies of $p$ are laid first, then all copies of $q$, head to tail from length $0$; a number below $1$ has a "
        r"segment pointing left and the number $1$ has length zero.",
        r"The ruler rescales once, keeping length $0$ fixed, when a chain would leave it.",
        r"When $m = n = 1$ a hollow amber (#B45309) marker shows the number $p + q$ at length $\log_{b}(p + q)$.",
        r"The case log keeps the last six chains: $p$, $q$, $m$, $n$, base, finishing number and, when $m = n = 1$, "
        r"$p + q$.",
        r"Finishing numbers are exact fractions, since the inputs are fractions and the counts are integers; lengths are "
        r"shown to four decimals.",
        r"In Explain the chain is not laid on the ruler, and no finishing number or marker is shown, until Test. Tier 1 "
        r"locks the number handles; tier 2 locks $p$ and the copy steppers; tier 3 locks the copy steppers at $1$.",
        r"The base is $2$ in Predict and Explain. Experiment and Explain open after the prediction is locked.",
    ],
    rules=[
        r"A number $u > 0$ sits at length $\log_{b} u$, $b > 1$. The chain finishes at length "
        r"$m\log_{b} p + n\log_{b} q$, that is at the number $p^{m}q^{n}$.",
        r"$m = n = 1$ shows the law for a product; $m = 1$, $n = -1$ the law for a quotient; $n = 0$ the power $p^{m}$. The "
        r"chapter proves the power law for positive integers and states without proof that it holds for every real "
        r"exponent; a backward copy is the quotient law applied to $1$.",
        r"For base $2$ and the default pair the chain finishes at length $\log_{2} 15 \approx 3.9069$, while the marker "
        r"for $p + q = 8$ stands at $3$.",
        r"Changing the base from $2$ to $b$ multiplies every length by the same factor $\frac{1}{\log_{2} b}$ (change of "
        r"base), about $0.6931$ for $e$ and $0.3010$ for $10$, so no finishing number changes.",
        r"With $m = n = 1$ the chain meets the sum marker exactly when $pq = p + q$, that is $(p - 1)(q - 1) = 1$ with "
        r"$p > 1$ and $q > 1$.",
        r"A number $u \le 0$ has no place on the ruler. With $m = n = 0$ the chain is empty and finishes at $1$.",
    ],
    visual_response=[
        (r"Locks the prediction",
         r"The two segments slide head to tail in 250 ms, the free end is labelled $15$ and the sum marker stays apart "
         r"from it."),
        (r"Drags a number",
         r"Its segment stretches, chain and finishing number update, and a ghost of the previous chain stays in dark "
         r"slate."),
        (r"Changes a copy count",
         r"Copies are added or turned round in the chain and the count is printed above each group."),
        (r"Changes the base",
         r"Every length and the length scale stretch by one factor while the numbers under the segment ends stay the "
         r"same."),
        (r"Presses Test",
         r"The student's chain is laid on the ruler, its finishing number is printed beside the required one and any gap "
         r"is drawn as a dashed bracket."),
    ],
    feedback=[
        (r"Parameter change: numbers, copies or base",
         r"Immediate in Experiment: chain, finishing number and case log update; the strip reads, for example, 'lengths "
         r"add, the end stands at $15$'."),
        (r"Prediction locked",
         r"The strip states the fact, 'in base $2$ the end stands at $15$', and adds 'try the other bases before you decide "
         r"whether the base matters'. Never 'wrong'."),
        (r"Correct move",
         r"Delayed until Test. Tier 1: 'two lengths of $18$ forwards and one of $24$ backwards finish at $\frac{27}{2}$'. "
         r"Tier 2: 'your pair has $pq = p + q$, so on this pair product and sum are one number'. Tier 3: 'the joined "
         r"lengths fix the product and the opposed lengths fix the quotient'."),
        (r"Incorrect move",
         r"Delayed until Test. The student's own chain is shown with its finishing number, for example 'your chain finishes "
         r"at $432$; the target is $\frac{27}{2}$'. The controls stay editable."),
        (r"Invalid build: a typed number of $0$ or below, an unreadable entry, or a number outside the range",
         r"The handle holds its place and the box reads 'only a positive number has a logarithm', 'enter one number' or "
         r"'choose from $\frac{1}{4}$ to $16$' (to $40$ in tier 3)."),
        (r"Relationship reached: the chain meets the sum marker",
         r"Immediate in Experiment: a 150 ms snap and the label '$pq = p + q$ for this pair'."),
        (r"Pattern discovered: three different pairs joined with one copy each",
         r"The strip asks once: 'What does the finishing number always do with $p$ and $q$? Try to break it with a number "
         r"below $1$.'"),
        (r"Stuck: three Tests that fail, or 45 s without a change in Explain",
         r"The hint ladder is offered one tier at a time."),
        (r"Challenge completed",
         r"An insight card states the invariant 'adding lengths multiplies numbers, in every base', the number of Tests "
         r"used, and an edge case for the sandbox: join the segments of $4$ and $\frac{1}{4}$."),
        (r"Timing",
         r"Immediate in Experiment and, after the lock, in Predict. Delayed in Explain."),
    ],
    hints=[
        r"Tier 1, visual spotlight: the two loose segments and the stated target pulse once.",
        r"Tier 2, conceptual nudge: 'When one length is added to another, what happens to the numbers under their ends?'",
        r"Tier 3, worked micro-step, by challenge tier. Tier 1: the tool writes $18 = 2 \cdot 3^{2}$, $24 = 2^{3} \cdot 3$ and "
        r"$\frac{27}{2} = 2^{-1} \cdot 3^{3}$; the student chooses counts that give both powers. Tier 2: the tool writes "
        r"'you need $pq = p + q$, that is $25q = 25 + q$'; the student solves for $q$ and types it. Tier 3: the tool writes "
        r"$pq = 100$ and $\frac{p}{q} = 4$; the student solves them.",
    ],
    flow="Predict -> Experiment -> Observe -> Explain",
    phases=[
        dict(name="Tab 1 Predict", purpose=r"Commit to the effect of joining two lengths.",
             prompt="Predict where the joined segments finish, then lock your choice.",
             controls=["Prediction chips"], feedback="immediate"),
        dict(name="Tab 2 Experiment", purpose=r"Join, reverse and repeat lengths in any base and look for a rule.",
             prompt="Join, reverse and repeat the segments, then change the base.",
             controls=["Number handles", "Copy steppers", "Base chips"], feedback="immediate"),
        dict(name="Tab 3 Explain", purpose=r"Set up chains to order before the ruler shows them.",
             prompt="Choose a tier, set the chain and press Test.",
             controls=["Tier selector", "Number handles", "Copy steppers", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"With $p = 18$ and $q = 24$ locked, choose the copy counts so that the chain finishes at $\frac{27}{2}$.",
         r"Opens at $m = 1$, $n = 1$. Accepted at Test exactly when $m = 2$ and $n = -1$."),
        ("Boundary or misconception",
         r"With $p = 25$ locked and one copy of each, find the number $q$ whose chain finishes exactly at $p + q$.",
         r"Opens at $q = 5$. Accepted at Test exactly when $q = \frac{25}{24}$, typed as a fraction ($pq = p + q = "
         r"\frac{625}{24}$). No step of the handle reaches it, so it has to be found from the condition."),
        ("Inverse or synthesis",
         r"Find $p$ and $q$ so that one copy of each finishes at $100$, while laying the copy of $q$ backwards instead "
         r"finishes at $4$.",
         r"Copies locked; opens at $p = 3$, $q = 5$; Test lays the student's pair both ways. Accepted exactly when "
         r"$p = 20$ and $q = 5$."),
    ],
    completion=(
        r"The Mathematical Takeaway Card draws the student's last chain and states, for $p > 0$ and $q > 0$: "
        r"$\log_{b} pq = \log_{b} p + \log_{b} q$, $\log_{b}\frac{p}{q} = \log_{b} p - \log_{b} q$ and "
        r"$\log_{b} p^{m} = m\log_{b} p$; 'there is no rule that turns $\log_{b}(p + q)$ into $\log_{b} p + \log_{b} q$'. "
        r"Exit actions: Open sandbox (Experiment, with the last pair used there) and Next practice problem."),
    reset=(
        r"Undo reverses one drag, count, base or Test, up to 30 steps; the locked prediction stays. Reset View restores the "
        r"ruler scale and removes ghosts. Reset Phase restores the opening state of the tab or tier and empties the log. "
        r"New Case loads the next base in Experiment and the next tier in Explain. Completed tiers stay marked."),
    constraints=[
        r"Colour tokens: segment of $p$ cobalt #1D4ED8 solid, segment of $q$ teal #0F766E double stroke, finishing point "
        r"magenta #BE185D with its number, sum marker amber #B45309 hollow. Direction is shown by arrowheads as well as "
        r"by position.",
        CONTRAST,
        r"Both scales are uniform in length; the ruler takes at least 65% of the viewport; at most 4 primary controls and "
        r"3 linked representations.",
        r"Touch targets at least 44 by 44 px; full keyboard operation (arrow keys move a segment end by one step). " + KATEX,
        HOUSE,
    ],
    minutes=8,
)


# =====================================================================================================================
# T13  Matching the ratio of derivative to function
# =====================================================================================================================
T13 = tool(
    tid="M12-CH05-T13",
    name="Build the Relative Rate Curve",
    class_subject=CLASS,
    chapter=CHAPTER_FIELD,
    reference="section 5.5, pages 131 to 134",
    concept=r"For a product or quotient of powers, $\frac{y'}{y}$ is a sum with one term for each factor, its power times "
            r"$\frac{p'(x)}{p(x)}$, and multiplying by $y$ returns the derivative.",
    category="Cat. 13: Game-Based Mathematical Challenge",
    ui_pattern="UI 7: Challenge-Based Problem-Solving Interface",
    objective=r"Construct a product of powers whose ratio of derivative to function matches a target curve.",
    experience=r"The student assembles a function from factors and powers and watches the ratio of its derivative to itself "
               r"build up from one simple curve for each factor. A power becomes the weight of its curve, a factor in a "
               r"denominator pulls with a minus sign, and every zero of a factor plants an upright asymptote. Reading "
               r"asymptotes and weights backwards rebuilds a function from this ratio alone.",
    initial_screen=(
        r"Tab 1 (Construct) is open in light mode on a 1280 by 720 reference screen; a tab bar reads Construct, Compare, "
        r"Refine, with Undo and Reset at its right end. The left 68% is the work area with two graphs sharing an $x$ axis "
        r"from $-4$ to $4$: a short upper graph of $y$ (vertical range $-30$ to $70$, solid cobalt #1D4ED8) and a taller "
        r"lower graph of $\frac{y'}{y}$ (vertical range $-8$ to $8$, solid magenta #BE185D) with the term of each factor as "
        r"a thin dashed dark slate curve and dashed amber (#B45309) asymptotes. The input dock along the bottom holds the "
        r"factor tray, with the tiles $(x + 3)^{1}$ and $(x - 1)^{2}$ placed. The right rail (32%) shows $y = 5$, "
        r"$\frac{y'}{y} = \frac{11}{5}$ and $y' = 11$ at the probe $x = 2$."),
    objects=[
        ("Factor tray", "tap to add or remove factor tiles",
         r"Tiles $x - r$ for $r = -3, -2, -1, 0, 1, 2, 3$ and the tile $x^{2} + 1$; at most four tiles. Tapping a tray tile "
         r"adds one copy with power $1$; the cross on a placed tile removes it. Default the tiles $x + 3$ and $x - 1$."),
        ("Power steppers", "one stepper under each placed tile",
         r"Powers $-3, -2, -1, -\frac{1}{2}, \frac{1}{2}, 1, 2, 3$; to reach power zero remove the tile. Defaults $1$ for "
         r"$x + 3$ and $2$ for $x - 1$; a new tile has power $1$."),
        ("Point probe", "drag a cursor on either graph or type the input",
         r"$x$ from $-4$ to $4$ in steps of $0.1$, default $2$."),
        ("Tier selector", "three segmented chips", r"Tier 1, 2 and 3 of the Refine tab."),
        ("Launch panel", "solid primary button with one answer box",
         r"Refine only; the number of launches stands beside it. Tier 2 adds a number box for $k$; tier 3 adds a number "
         r"box for $y'(0)$."),
    ],
    representations=["graph of the built function with the probe", "graph of the ratio with one thin curve for each factor",
                     "readouts of function, ratio and derivative at the probe"],
    actions=[
        r"Add factor tiles, set their powers and watch both graphs.",
        r"Slide the probe into regions where a factor is negative and compare the readouts with the measured slope.",
        r"Build a function whose ratio matches a target curve and press Launch.",
    ],
    behaviour=[
        r"Two tiles with the same factor merge into one whose power is the sum; a sum of zero removes both with a note, and "
        r"a sum outside the offered powers is refused.",
        r"A power of $\frac{1}{2}$ or $-\frac{1}{2}$ restricts the domain to inputs to the right of the zero of its factor; "
        r"nothing is drawn outside the domain. The tile $x^{2} + 1$ has no zero, so its powers restrict nothing.",
        r"Where every factor is positive the curves are solid; elsewhere in the domain they are dashed and tagged 'single "
        r"logarithms not defined here'.",
        r"At a zero of a factor the ratio reads 'not defined'; the derivative of $y$ is still shown there when it exists.",
        r"In Compare the rail also shows the measured slope $\frac{y(x + 0.001) - y(x - 0.001)}{0.002}$ beside "
        r"$y \cdot \frac{y'}{y}$ wherever the three inputs lie in the domain.",
        r"In Refine the target is drawn in magenta, and pointing at or focusing a place on it shows the input and the target "
        r"value there; the probe, the student's own curves, graph of $y$ and readouts are hidden until Launch. Refine opens with an empty tray; Launch has no attempt limit.",
    ],
    rules=[
        r"For $y = (x^{2} + 1)^{m} \prod (x - r_{i})^{k_{i}}$: $\frac{y'}{y} = \frac{2mx}{x^{2} + 1} + "
        r"\sum \frac{k_{i}}{x - r_{i}}$ at every interior point of the domain at which no factor is zero.",
        r"Taking logarithms factor by factor is justified where every factor is positive. Elsewhere, away from zeros of "
        r"factors, the same final formula still equals the derivative divided by $y$, as the product rule confirms.",
        r"Default build: $y = (x + 3)(x - 1)^{2}$ and $\frac{y'}{y} = \frac{1}{x + 3} + \frac{2}{x - 1}$.",
        r"At the zero of a factor with power $k$: for $k < 0$ the function is not defined; for $k = \frac{1}{2}$ the "
        r"one sided derivative is unbounded; for $k = 1$ the derivative equals the product of the other factors; for "
        r"$k = 2$ or $3$ it is $0$.",
        r"A constant multiple does not change $\frac{y'}{y}$, so none is offered.",
        r"A build matches a target exactly when its list of tiles and powers is the required one.",
    ],
    visual_response=[
        (r"Adds a tile",
         r"A thin curve with its asymptote appears on the lower graph and the thick sum curve rebuilds in 200 ms over a "
         r"ghost of the previous one."),
        (r"Changes a power",
         r"The thin curve of that factor scales, turning over when the sign changes; the sum and the graph of $y$ follow."),
        (r"Drags the probe",
         r"A vertical cursor shared by both graphs reads $y$, $\frac{y'}{y}$ and $y'$, with the value of each term stacked "
         r"beside the sum."),
        (r"Presses Launch",
         r"The student's curve is traced over the target in 250 ms; asymptotes that match lock with a teal (#0F766E) tick "
         r"and the others stay dashed amber."),
    ],
    feedback=[
        (r"Parameter change: tiles, powers or probe",
         r"Immediate in Construct and Compare: curves, cursor and readouts update, and the previous sum curve stays as a "
         r"faint ghost."),
        (r"Correct move",
         r"Delayed until Launch. The two curves merge and one line lists the match, for example 'power $2$ at $-1$ and "
         r"power $1$ at $2$ give both asymptotes with their weights'."),
        (r"Incorrect move",
         r"Delayed until Launch. The student's curve stays beside the target and the strip compares one place, for example "
         r"'just right of $x = -1$ your curve climbs like one over the distance, the target like two over the distance'. "
         r"Tiles stay editable; the strip never says 'wrong'."),
        (r"Invalid build: a fifth tile, a merge outside the offered powers, copies that cancel, or an unreadable entry",
         r"A fifth tile or a refused merge does not drop and the strip reads 'the tray holds four tiles' or 'that power is "
         r"not offered'; copies whose powers cancel both leave the tray with the note 'these two cancel'; a box keeps its "
         r"text with the note 'enter one number'."),
        (r"Relationship reached: the probe stands where a factor is negative",
         r"Immediate in Compare: the label 'no logarithm of this factor here, yet $y \cdot \frac{y'}{y}$ still equals the "
         r"measured slope'."),
        (r"Pattern discovered: two different powers tried on one tile",
         r"The strip asks once: 'What does the power of a factor do to its own curve, and what does the zero of the factor "
         r"do?'"),
        (r"Stuck: three launches that miss, or 45 s without a change in Refine",
         r"The hint ladder is offered one tier at a time."),
        (r"Challenge completed",
         r"An insight card states the invariant 'one term for each factor, weighted by its power, with an asymptote at its "
         r"zero', the number of launches, and an edge case for the sandbox: give a tile the power $2$ and probe at its "
         r"zero."),
        (r"Timing",
         r"Immediate in Construct and Compare. Delayed in Refine."),
    ],
    hints=[
        r"Tier 1, visual spotlight: the asymptotes of the target pulse once.",
        r"Tier 2, conceptual nudge: 'Near one asymptote, how large is the target compared with one over the distance, and "
        r"what sign has it on each side?'",
        r"Tier 3, worked micro-step, by challenge tier. Tier 1: the tool writes that at $x = -0.99$ the target times the "
        r"distance $0.01$ from $-1$ is about $1.997$; the student reads that power and treats the other asymptote. Tier 2: "
        r"the tool places the tile $x - 1$ with power $3$; the student finds the other tile and $k$. Tier 3: the tool "
        r"writes that $(x - 1)\frac{x + 5}{x^{2} - 1}$ tends to $3$ as $x \to 1$; the student treats the other zero and "
        r"then finds $y'(0)$.",
    ],
    flow="Construct -> Test -> Compare -> Refine",
    phases=[
        dict(name="Tab 1 Construct", purpose=r"See the ratio assemble from one term for each factor.",
             prompt="Add tiles, set powers and watch the lower curve assemble.",
             controls=["Factor tray", "Power steppers", "Point probe"], feedback="immediate"),
        dict(name="Tab 2 Compare", purpose=r"Check the formula where logarithms of single factors do not exist.",
             prompt="Probe where a factor is negative and compare both slopes.",
             controls=["Power steppers", "Point probe"], feedback="immediate"),
        dict(name="Tab 3 Refine", purpose=r"Rebuild a function from its target ratio and commit with Launch.",
             prompt="Build the function behind the target curve, then press Launch.",
             controls=["Tier selector", "Factor tray", "Power steppers", "Launch panel"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Build $y$ so that $\frac{y'}{y}$ matches a target curve that is shown without its formula.",
         r"The target is $\frac{2}{x + 1} + \frac{1}{x - 2}$. Accepted at Launch exactly when the tiles are $x + 1$ with "
         r"power $2$ and $x - 2$ with power $1$, and no other."),
        ("Boundary or misconception",
         r"Match a target drawn only for $x > -2$, then give the smallest number $k$ such that the logarithm of every "
         r"factor is defined for all $x > k$.",
         r"The target is $\frac{3}{x - 1} - \frac{1}{2(x + 2)}$. Accepted exactly when the tiles are $x - 1$ with power "
         r"$3$ and $x + 2$ with power $-\frac{1}{2}$, and $k = 1$. The entry $k = -2$ draws the reply 'here $y$ exists "
         r"but $x - 1$ is negative'."),
        ("Inverse or synthesis",
         r"The target is given as the single fraction $\frac{y'}{y} = \frac{x + 5}{x^{2} - 1}$. Build $y$ and give "
         r"$y'(0)$.",
         r"Accepted exactly when the tiles are $x - 1$ with power $3$ and $x + 1$ with power $-2$, and $y'(0) = 5$ "
         r"(there $y = -1$ and $\frac{y'}{y} = -5$)."),
    ],
    completion=(
        r"The Mathematical Takeaway Card shows the student's last build with its list of terms and states: '$\frac{y'}{y}$ "
        r"adds one term $k\frac{p'}{p}$ for each factor $p^{k}$; multiply by $y$ to obtain $\frac{dy}{dx}$. Write the "
        r"logarithm of a factor only where that factor is positive.' Exit actions: Open sandbox (Construct with the last "
        r"build) and Next practice problem."),
    reset=(
        r"Undo reverses one tile, power, probe release or Launch, up to 30 steps. Reset View removes ghosts and outlines. "
        r"Reset Phase restores the opening tray of the tab or tier. New Case loads the next tier in Refine and the default "
        r"build elsewhere. Completed tiers stay marked."),
    constraints=[
        r"Colour tokens: function cobalt #1D4ED8 solid, ratio and target magenta #BE185D (the target solid, the student's "
        r"curve dashed after Launch), factor terms dark slate thin dashed, asymptotes amber #B45309. Every curve is "
        r"labelled directly.",
        CONTRAST,
        r"Each axis is uniformly scaled and labelled; the two graphs take at least 65% of the viewport; at most 4 primary "
        r"controls and 3 linked representations.",
        r"Touch targets at least 44 by 44 px; full keyboard operation. " + KATEX,
        HOUSE,
    ],
    minutes=9,
)


# =====================================================================================================================
# T14  Second order derivative on one path with several clocks
# =====================================================================================================================
T14 = tool(
    tid="M12-CH05-T14",
    name="Same Path, Different Clock",
    class_subject=CLASS,
    chapter=CHAPTER_FIELD,
    reference="sections 5.6 and 5.7, pages 135 to 138",
    concept=r"The second order derivative as the rate of change of the slope for each unit of $x$: on a path run with a "
            r"parameter it is $\frac{d}{dt}\left(\frac{dy}{dx}\right) \div \frac{dx}{dt}$ whatever clock runs the path, "
            r"unlike the ratio of the second derivatives in $t$ or the square of the slope.",
    category="Cat. 12: Interactive Laboratory",
    ui_pattern="UI 6: Experimentation Playground",
    objective=r"Test rival recipes for the second order derivative against measured changes of slope on one path run with "
              r"different parameters.",
    experience=r"The student runs one fixed path with four different clocks and measures how much the slope changes for "
               r"each small step across. The measured rate belongs to the point of the path and ignores the clock, while "
               r"rival recipes change or cease to exist when the clock changes. Only the rate of the slope in the parameter "
               r"divided by the rate of $x$ agrees on every run.",
    initial_screen=(
        r"Tab 1 (Predict) is open in light mode on a 1280 by 720 reference screen; a tab bar reads Predict, Experiment, "
        r"Explain, with Undo and Reset at its right end. A configurator strip across the top shows the clocks A, $x = t$, "
        r"and B, $x = t^{2}$, inactive until the lock; in Experiment it holds all clock chips and the step stepper. Below it the work area (left 66%) "
        r"holds two panels side by side: on the left the path $y = \frac{x^{3}}{6} + x$ for $0.4 \le x \le 2.4$, with equal "
        r"units, in solid cobalt (#1D4ED8) with an amber (#B45309) point at $x = 1$, its tangent and ticks at equal steps "
        r"of $t$ for clock A; on the right the slope $\frac{dy}{dx} = \frac{x^{2}}{2} + 1$ against $x$ in solid magenta "
        r"(#BE185D) with the matching point, and under it a thin strip for the slope against $t$. The right 34% is the "
        r"record table, still empty, and above it the question 'When the clock changes, which recipe will still match the "
        r"measured rate of change of the slope for each unit of $x$?' with four chips and a Lock button."),
    objects=[
        ("Prediction chips", "four segmented choices with a Lock button",
         r"P: $\frac{d^{2}y/dt^{2}}{d^{2}x/dt^{2}}$. Q: $\frac{d}{dt}\left(\frac{dy}{dx}\right)$. R: "
         r"$\frac{d}{dt}\left(\frac{dy}{dx}\right) \div \frac{dx}{dt}$. S: $\left(\frac{dy}{dx}\right)^{2}$. No default."),
        ("Clock chips", "four segmented chips",
         r"A: $x = t$. B: $x = t^{2}$, $t > 0$. C: $x = 3t - 2$. D: $x = \frac{1}{t}$, $t > 0$. Default A."),
        ("Point handle", "drag along the path",
         r"$x$ from $0.5$ to $2$ in steps of $0.25$, default $1$; the clock supplies the matching $t$."),
        ("Step stepper", "three stops", r"Step in the parameter $\delta = 0.1, 0.01, 0.001$. Default $0.1$."),
        ("Entry dock", "number boxes that change with the tier",
         r"Tier 1: $\frac{d}{dt}\left(\frac{dy}{dx}\right)$ and $\frac{d^{2}y}{dx^{2}}$. Tier 2: $\frac{d^{2}y}{dx^{2}}$, "
         r"with a button 'not defined'. Tier 3: a value of $t$. Boxes accept integers, fractions, decimals and square "
         r"roots from a maths keypad."),
        ("Tier selector", "three segmented chips", r"Tier 1, 2 and 3 of the Explain tab."),
        ("Test button", "solid primary button", r"Explain only."),
    ],
    representations=["path with the point, its tangent and equal parameter ticks", "slope plotted against x and against t",
                     "record table of the measured rate and the four recipes"],
    actions=[
        r"Predict which recipe survives a change of clock and lock it.",
        r"Run each clock, move the point and shrink the step in the parameter.",
        r"Compare every recipe with the measured rate in the record table.",
        r"Compute the requested values for a new path and press Test.",
    ],
    behaviour=[
        r"The measured rate is the change of the slope divided by the change of $x$ between $t$ and $t + \delta$. Each "
        r"choice of $\delta$ adds one row for the current clock and point; rows are kept until Reset Phase.",
        r"With clock D the point moves left as $t$ grows, and the sign of the change in $x$ is kept.",
        r"A recipe that would divide by zero prints 'not defined' in its cell.",
        r"On a change of clock the path, the point and the slope against $x$ stay put; the ticks on the path and the strip "
        r"of slope against $t$ are redrawn, with the previous ticks left faint.",
        r"Experiment and Explain open after the prediction is locked; all four clocks appear in Experiment.",
        r"Boxes refuse other text with the note 'enter one number'; decimal entries are accepted within $0.001$ of the "
        r"exact value.",
        r"In Explain the path, the slope graphs and the record table are hidden until Test; the student sees the two "
        r"formulas of the task.",
    ],
    rules=[
        r"On the path the slope is $s = \frac{x^{2}}{2} + 1$ and $\frac{d^{2}y}{dx^{2}} = x$. The measured rate is "
        r"$\frac{s(t + \delta) - s(t)}{x(t + \delta) - x(t)} = \frac{x(t) + x(t + \delta)}{2}$.",
        r"At $x = 1$ with $\delta = 0.1, 0.01, 0.001$: A reads $1.05, 1.005, 1.0005$; B reads "
        r"$1.105, 1.01005, 1.0010005$; C reads $1.15, 1.015, 1.0015$; D reads about $0.9545, 0.9950, 0.9995$.",
        r"At $x = 1$ the recipes P, Q, R, S give, on A: not defined, $1$, $1$, $\frac{9}{4}$. On B: $\frac{7}{2}$, $2$, "
        r"$1$, $\frac{9}{4}$. On C: not defined, $3$, $1$, $\frac{9}{4}$. On D: $2$, $-1$, $1$, $\frac{9}{4}$.",
        r"Recipe R: $\frac{d^{2}y}{dx^{2}} = \frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{\frac{dx}{dt}}$ where "
        r"$\frac{dx}{dt} \ne 0$. Q agrees with it on clock A only, where $\frac{dx}{dt} = 1$. The two sections do not state "
        r"this rule themselves: it is the definition of the second order derivative combined with the parametric rule, and "
        r"the tool labels it as an addition that the mixed revision needs.",
        r"P is not defined on A and C, where $\frac{d^{2}x}{dt^{2}} = 0$. At every listed point P on B and D, Q on B, C "
        r"and D, and S differ from $\frac{d^{2}y}{dx^{2}}$.",
    ],
    visual_response=[
        (r"Locks the prediction",
         r"The chosen chip stays outlined and its column is framed in the record table."),
        (r"Changes the clock",
         r"The ticks along the path regroup in 250 ms and the strip of slope against $t$ is redrawn; the point does not "
         r"move."),
        (r"Moves the point",
         r"Tangent, slope readout and both slope graphs follow in the same frame."),
        (r"Shrinks the step",
         r"A secant on the graph of the slope against $x$ settles towards the tangent of that graph and a row joins the "
         r"table."),
        (r"Presses Test",
         r"The path and graphs of the task appear; a dashed amber line with the student's number as its slope is drawn "
         r"through the point of the slope graph beside the measured secant."),
    ],
    feedback=[
        (r"Parameter change: clock, point or step",
         r"Immediate in Experiment: ticks, graphs and table update; a faint ghost of the previous secant stays."),
        (r"Prediction locked",
         r"The strip says only 'your column is framed; now collect rows on at least two clocks'. No verdict is given."),
        (r"Correct move",
         r"Delayed until Test. A teal (#0F766E) tick: 'the rate of the slope in $t$, shared out over the rate of $x$'."),
        (r"Incorrect move",
         r"Delayed until Test. The student's number is drawn as a slope beside the measured secant, and if it equals a "
         r"rival recipe the strip names it, for example 'this is the rate of the slope for each unit of $t$' or 'this is "
         r"the square of the slope'. Boxes stay editable; the strip never says 'wrong'."),
        (r"Invalid build: an unreadable entry, or a value $t \le 0$ in tier 3",
         r"The box keeps its text, outlined, with the note 'enter one number' or 'this path is run with $t > 0$'."),
        (r"Relationship reached: two clocks recorded at one point with $\delta = 0.001$",
         r"Immediate: the two measured cells are bracketed with the label 'same place on the path, nearly the same rate'."),
        (r"Pattern discovered: three clocks recorded at one point",
         r"The strip asks once: 'Which column agrees with the measured column on every clock? Move the point and try to "
         r"break it.'"),
        (r"Stuck: three Tests that fail, or 45 s without a change in Explain",
         r"The hint ladder is offered one tier at a time."),
        (r"Challenge completed",
         r"An insight card states the invariant 'the second order derivative belongs to the point of the curve, not to the "
         r"clock', the number of Tests used, and an edge case for the sandbox: clock D at $x = 0.5$, where the point runs "
         r"backwards."),
        (r"Timing",
         r"Immediate in Experiment. In Predict only the lock is acknowledged. Delayed in Explain."),
    ],
    hints=[
        r"Tier 1, visual spotlight: the two formulas of the task pulse once.",
        r"Tier 2, conceptual nudge: 'You can find how fast the slope changes for each unit of $t$. How far does $x$ travel "
        r"in that unit?'",
        r"Tier 3, worked micro-step, by challenge tier. Tier 1: the tool writes "
        r"$\frac{dy}{dx} = \frac{4t^{3} + 1}{2t}$; the student differentiates it and divides. Tier 2: the tool writes "
        r"$\frac{dy}{dx} = \frac{3t^{2}}{2}$; the student finishes. Tier 3: the tool writes "
        r"$\frac{dy}{dx} = \frac{5t^{3} - 15t}{2}$; the student finishes.",
    ],
    flow="Predict -> Experiment -> Observe -> Explain",
    phases=[
        dict(name="Tab 1 Predict", purpose=r"Commit to a recipe before any data are seen.",
             prompt="Predict which recipe survives a change of clock, then lock it.",
             controls=["Prediction chips"], feedback="immediate"),
        dict(name="Tab 2 Experiment", purpose=r"Measure the change of slope on several clocks and compare.",
             prompt="Run every clock, shrink the step and compare the columns.",
             controls=["Clock chips", "Point handle", "Step stepper"], feedback="immediate"),
        dict(name="Tab 3 Explain", purpose=r"Compute second order derivatives for new parametric paths.",
             prompt="Choose a tier, enter your values and press Test.",
             controls=["Tier selector", "Entry dock", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"For $x = t^{2} + 1$, $y = t^{4} + t$ at $t = 1$, enter $\frac{d}{dt}\left(\frac{dy}{dx}\right)$ and "
         r"$\frac{d^{2}y}{dx^{2}}$.",
         r"Accepted at Test exactly when the entries are $\frac{7}{2}$ and $\frac{7}{4}$."),
        ("Boundary or misconception",
         r"For $x = 2t + 1$, $y = t^{3}$ at $t = 1$, where $\frac{d^{2}x}{dt^{2}} = 0$, enter $\frac{d^{2}y}{dx^{2}}$ or "
         r"mark it not defined.",
         r"Accepted at Test exactly when the entry is $\frac{3}{2}$. The button 'not defined' draws the reply that only "
         r"recipe P fails here, and the entry $3$ is named as the rate of the slope for each unit of $t$."),
        ("Inverse or synthesis",
         r"For $x = t^{2}$, $y = t^{5} - 5t^{3}$ with $t > 0$, find the value of $t$ at which $\frac{d^{2}y}{dx^{2}} = 0$.",
         r"Accepted at Test exactly when $t = 1$. The entry $\sqrt{\frac{3}{2}}$, where $\frac{d^{2}y}{dt^{2}} = 0$, is "
         r"carried out and the value of $\frac{d^{2}y}{dx^{2}}$ there, about $1.53$, is shown."),
    ],
    completion=(
        r"The Mathematical Takeaway Card shows the student's rows at the last point on every clock tried and states: "
        r"'$\frac{d^{2}y}{dx^{2}} = \frac{d}{dt}\left(\frac{dy}{dx}\right) \div \frac{dx}{dt}$ where "
        r"$\frac{dx}{dt} \ne 0$. It is the rate of the slope for each unit of $x$: not $\frac{d^{2}y/dt^{2}}{d^{2}x/dt^{2}}$ "
        r"and not $\left(\frac{dy}{dx}\right)^{2}$.' Exit actions: Open sandbox (Experiment) and Next practice problem."),
    reset=(
        r"Undo reverses one chip, drag, step, entry or Test, up to 30 steps; the locked prediction stays. Reset View "
        r"removes ghosts and outlines. Reset Phase restores the opening state of the tab or tier and empties its table. "
        r"New Case moves to the next clock in Experiment and to the next tier in Explain. Completed tiers stay marked."),
    constraints=[
        r"Colour tokens: path cobalt #1D4ED8 solid, slope graph magenta #BE185D solid and labelled, secant teal #0F766E "
        r"dashed, point and framed column amber #B45309. Each clock has its own tick shape and letter.",
        CONTRAST,
        r"Equal units on the path; the panels and table take at least 65% of the viewport; at most 4 primary controls and 3 "
        r"linked representations.",
        r"Touch targets at least 44 by 44 px; full keyboard operation. " + KATEX,
        HOUSE,
    ],
    minutes=9,
)


# =====================================================================================================================
# Allocation and triage
# =====================================================================================================================
TOOLS = {
    "Two Graphs That Need a Lifted Pen": T01,
    "Combining Functions Near a Point": T02,
    "Watching the Difference Quotient": T03,
    "One Cube, Two Methods": T04,
    "When an Inverse Undoes Its Function": T05,
    "The Derivatives of the Natural Pair": T06,
    "A Power Whose Base and Exponent Both Move": T07,
    "A Third Variable Draws the Curve": T08,
    "From One Point to the Whole Domain": T09,
    "A Function Inside a Function": T10,
    "A Term in y Hides a Factor": T11,
    "What a Logarithm Asks": T12,
    "Products, Quotients and Roots Become Sums": T13,
    "Using the Rules Twice": T14,
}

TRIAGE = [
    ("5.1 Introduction (p. 104)",
     "Low", "Orientation: what the chapter adds to earlier work on derivatives",
     "None; N/A",
     "No",
     "Context only, with nothing to construct or test (Gate A: 0 of 4 factors). The chapter introduction video carries it."),
    ("5.2 Continuity at a point: two informal examples, definition, point of discontinuity (pp. 104 to 106)",
     "High", "Coordinate left hand limit, right hand limit and value; overcome 'equal side limits are enough'",
     "Drag two pieces and a value dot until the break closes; Cat. 2",
     "Yes (Tool 1)",
     "Gate A: abstract definition, documented misconceptions (equal limits suffice; a change of formula breaks), linked graph and "
     "numbers. Gate B: construction. Gate C: exceeds a static pair of graphs and a video."),
    ("5.2 Continuity of a function: whole domain, closed interval, one point domain, gaps outside the domain (pp. 107, 111)",
     "Medium", "Judge continuity only on the domain and only from the sides it supplies; overcome 'separate pieces cannot be "
     "continuous'",
     "Switch points and stretches of a domain off and on, mark failures and trim domains to order; Cat. 15",
     "Yes (Tool 9)",
     "Gate A: a documented misconception (a graph in pieces cannot be continuous), linked graph, domain strip and verdicts. "
     "Gate B: construction of domains and testing them. Gate C: Tool 1 moves heights at one point; this keeps the rule and "
     "changes the domain at many points."),
    ("5.2 Behaviour of the reciprocal near zero and the infinity symbols (p. 109)",
     "Medium", "See that a side can have no real limit",
     "Try to close a break beside a side that runs away; Cat. 2",
     "Merge into Tool 1",
     "Same canvas and same invariant: the runaway side is a case of Tool 1. The tables for the reciprocal itself stay on the card."),
    ("5.2 Discontinuities of functions in pieces, polynomials, step functions, unknown constants (pp. 110 to 112, 116 to 118)",
     "Medium", "Apply the three step test; solve for constants",
     "Compare the three readings at each joint; Cat. 2",
     "Merge into Tool 1",
     "The idea at each joint is that of Tool 1. Finding all such points and solving for constants is written algebra, so a "
     "further tool would clone exercises (anti-pattern 15)."),
    ("5.2.1 Algebra of continuous functions: theorem, proofs, constant multiples and reciprocals (pp. 113 to 114)",
     "Medium", "Know what the hypotheses guarantee and what their failure does not imply",
     "Keep or remove the continuity of each function and hunt for counterexamples; Cat. 10",
     "Yes (Tool 2)",
     "Gate A: documented misconception (a combination of broken functions must be broken), linked graph and table. Gate B: "
     "counterexample construction. The proof itself stays on the card and in video."),
    ("5.2.1 Continuity of sine, cosine and trigonometric quotients (pp. 114 to 115, 117)",
     "Medium", "Follow a limit proof and settle domains",
     "None; N/A",
     "No",
     "A written deduction with one substitution; Gate B fails. Derivation videos and worked examples carry it."),
    ("5.2.1 Composite functions and their continuity (pp. 115, 118)",
     "Medium", "See that the outer function must be continuous at the inner value, and what failure of that does not imply",
     "Send batches of inputs through an inner and an outer function and build inner functions to order; Cat. 8",
     "Yes (Tool 10)",
     "Gate A: two conditions at two different places on a theorem stated without proof, three linked registers. Gate B: "
     "repeated experiment that tests a hypothesis. Gate C: Tool 2 combines values at one input; Tool 4 concerns rates, not "
     "continuity."),
    ("5.3 Derivative, one sided derivatives, differentiability on intervals (pp. 118 to 119)",
     "High", "See a limit of quotients from both sides at smooth points, corners, jumps and upright tangents",
     "Magnify about a point, read both quotients, classify and build; Cat. 4",
     "Yes (Tool 3)",
     "Gate A: dynamic visualisation barrier, dense misconception (continuous means differentiable), graph and numbers linked. "
     "Gate B: counterexample building. Gate C: no earlier tool covers local straightness."),
    ("5.3 Differentiability implies continuity, the modulus counterexample, corners and jumps (pp. 119 to 122)",
     "High", "Separate the theorem from its false converse",
     "Fill a two by two grid and find the impossible cell; Cat. 4",
     "Merge into Tool 3",
     "Same canvas; the impossible cell is the theorem and the corner cell its false converse. The proof stays on the card."),
    ("5.3 Rules of differentiation and standard derivatives (p. 119)",
     "Low", "Recall of earlier rules",
     "None; N/A",
     "No",
     "Recall only (Gate A fails)."),
    ("5.3.1 Chain rule for two and three functions (pp. 120 to 122)",
     "Medium", "Multiply the rates and read the outer one at the inner value; overcome 'differentiate the outer function only'",
     "Nudge the input through two linked lines and place the point where the outer rate is read; Cat. 5",
     "Yes (Tool 4)",
     "Gate A: documented misconception, three linked registers, theorem stated without proof. Gate B: manipulation shows both "
     "stretches acting in turn. Three layers repeat the idea and stay with worked examples."),
    ("5.3.2 Implicit functions (pp. 122 to 123)",
     "Medium", "Differentiate term by term, keep the factor from the chain rule and solve for the derivative",
     "Build a derivation by moves of one's own and test the line it gives against the curve; Cat. 6",
     "Yes (Tool 11)",
     "Gate A: documented misconception (the factor from $y$ is dropped), linked algebra and curve. Gate B: transformation "
     "of the relation by the student's moves, tested against the curve. Gate C: Tool 4 multiplies two rates but never "
     "solves for a derivative, and a video fixes one order of steps."),
    ("5.3.3 Derivatives of inverse trigonometric functions (p. 124)",
     "Medium", "Derive the formulas and respect their domains",
     "None; N/A",
     "No",
     "Short algebraic derivations; the reciprocal slope picture is a static mirror figure with a video (Gate C12 fails)."),
    ("5.3.3 Simplifying by substitution: principal branch and interval (pp. 124 to 125)",
     "High", "Decide when an inverse function cancels, and the sign of the derivative",
     "Turn the angle, trace the returned angle, build the line on a given interval; Cat. 1",
     "Yes (Tool 5)",
     "Gate A: a documented misconception (cancellation is always allowed), a multi register barrier between circle, graph and "
     "formula. Gate B: prediction tested against the graph. Choosing substitutions stays pen and paper."),
    ("5.4 Growth of powers and exponentials (pp. 125 to 126)",
     "Low", "Motivation: an exponential outgrows every power",
     "None; N/A",
     "No",
     "A comparison of a few powers of ten; a video and the card calculation show it completely."),
    ("5.4 Exponential functions and the number e (pp. 126 to 127)",
     "Medium", "Read the family of graphs and meet the base e",
     "Vary the base and compare slope with height; Cat. 3",
     "Merge into Tool 6",
     "The base slider of Tool 6 runs through the family; the series for e stays in video."),
    ("5.4 Logarithmic functions, change of base and laws of logarithms (pp. 127 to 129)",
     "Medium", "See each law as an operation on exponents; overcome the false law for the logarithm of a sum",
     "Join, reverse and repeat logarithmic lengths on a ruler and hunt for exceptions; Cat. 9",
     "Yes (Tool 12)",
     "Gate A: documented misconception (logarithm of a sum), linked lengths and numbers. Gate B: construction and testing a "
     "supposed law. Gate C: Tool 6 concerns slopes. The proofs stay on the cards and in video."),
    ("5.4 Derivatives of the exponential and logarithmic functions (pp. 129 to 130)",
     "High", "Believe and use a theorem stated without proof; do not treat e to the x as a power of x",
     "Change the base until slope equals height, then mirror; Cat. 3",
     "Yes (Tool 6)",
     "Gate A: abstract unproved result, a linked graph and quotient, the power rule misconception. Gate B: experiment over "
     "bases and points that no single figure covers."),
    ("5.5 Logarithmic differentiation of a variable base raised to a variable exponent, positivity (pp. 130 to 132)",
     "High", "See why neither the power rule nor the exponential rule alone works",
     "Freeze exponent or base, nudge, and add the two shares; Cat. 11",
     "Yes (Tool 7)",
     "Gate A: documented misconception (apply one familiar rule), three linked curves. Gate B: comparison under the same nudge. "
     "The derivation by logarithms stays in video."),
    ("5.5 Products, quotients, roots and several factors (pp. 131 to 132, 134)",
     "Medium", "See that each factor adds its own term to the ratio of derivative to function, and where logarithms are allowed",
     "Assemble factors and powers until the ratio matches a target curve; Cat. 13",
     "Yes (Tool 13)",
     "Gate A: linked function, ratio and terms; the sum hidden behind a long product. Gate B: construction under "
     "constraints and testing the build. Gate C: Tool 7 splits one variable power into two shares; here a function is "
     "rebuilt from the ratio."),
    ("5.5 Sums of variable powers and relations with variable powers (pp. 132 to 134)",
     "Medium", "Choose where logarithms may be taken and carry out the algebra",
     "None; N/A",
     "No",
     "Procedural; faded worked examples and exercises are stronger (Gate B fails). Collecting the derivative in a relation "
     "is practised in Tool 11."),
    ("5.6 Derivatives of functions in parametric form (pp. 134 to 137)",
     "High", "Connect two rates in a parameter with the slope of the path",
     "Drag the parameter, read two rates, mark level and upright tangents; Cat. 7",
     "Yes (Tool 8)",
     "Gate A: dynamic covariation of three variables, linked curve and rate graphs. Gate B: manipulation and prediction. "
     "Gate C: distinct from the magnification tool, which has no parameter."),
    ("5.7 Second order derivative, also on a parametric path (pp. 135 to 138)",
     "High", "See it as the rate of the slope for each unit of $x$; overcome the square of the slope and the ratio of second "
     "rates",
     "Run one path with several clocks and test rival recipes against measured rates; Cat. 12",
     "Yes (Tool 14)",
     "Gate A: two documented misconceptions, linked path, slope graphs and records. Gate B: repeated measurement that "
     "tests hypotheses. Gate C: Tool 8 stops at the first derivative and never changes the parametrisation."),
    ("5.7 Proving relations between a function and its derivatives (pp. 138 to 140)",
     "Medium", "Differentiate twice, rearrange and prove an identity",
     "None; N/A",
     "No",
     "Repeated symbolic differentiation (Gate B fails); worked examples and exercises are stronger."),
    ("Mixed revision: miscellaneous examples and exercise (pp. 140 to 145)",
     "Medium", "Choose a method and check intervals",
     "None; N/A",
     "No",
     "Applies earlier ideas; corners and branches were built in Tools 3 and 5. Method choice is practised on the questions."),
    ("Summary (pp. 145 to 146)",
     "Low", "Consolidation",
     "None; N/A",
     "No",
     "A summary sheet; no new idea."),
]
