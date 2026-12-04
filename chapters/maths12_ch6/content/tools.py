# -*- coding: utf-8 -*-
"""Class 12, Chapter 6 (Application of Derivatives): the interactive tools, written to the Interactive Math Tool
Design Framework.

Ten tools, two each for Modules 1 to 5 (master prompt v3); the mixed revision module gets none (see TRIAGE):
  T01  Linked time rates: growing shapes and a leaning ladder      (Cat. 7,  UI 4, Explore -> Investigate -> Challenge)
  T02  Sign of the first derivative and the direction of f         (Cat. 4,  UI 1, Observe -> Manipulate -> Discover -> Apply)
  T03  First and second derivative tests at one critical point     (Cat. 11, UI 1, Predict -> Experiment -> Observe -> Explain)
  T04  Open box: model, domain and greatest volume                 (Cat. 12, UI 4, Problem -> Interaction -> Mathematical Insight)
  T05  Interval end points and absolute extreme values             (Cat. 3,  UI 7, Construct -> Test -> Compare -> Refine)
  T06  Vessel shape and the speed of the water level               (Cat. 2,  UI 2, Predict -> Experiment -> Observe -> Explain)
  T07  Rewriting a derivative until its sign shows                 (Cat. 6,  UI 3, Construct -> Test -> Compare -> Refine)
  T08  Why a smooth local extremum has zero slope                  (Cat. 10, UI 2, Observe -> Manipulate -> Discover -> Apply)
  T09  Cone of least volume closed round a ball                    (Cat. 5,  UI 5, Explore -> Investigate -> Challenge)
  T10  Working back from a required extreme value                  (Cat. 13, UI 1, Problem -> Interaction -> Mathematical Insight)
HOME: T01 'Two Quantities on One Clock' and T06 'Spheres and Variable Diameters' (M1); T02 'Slopes that Point the Way'
and T07 'Deciding the Sign of a Harder Derivative' (M2); T03 'How the Slope Changes at a Turn' and T08 'Local Maxima and
Local Minima' (M3); T04 'Explore: Which Box Holds the Most?' and T09 'Cross-Sections: Linking the Dimensions of Solids'
(M4); T05 'Explore: Does the Interval Matter?' and T10 'Working Back from an Extreme Value' (M5). Where a home card states
a method, its explore block sends the student to the tool before that text is read.
The worked demonstration of the framework for this chapter has four tools (related rates, rise and fall, extrema,
applied optimisation). Here the extrema demonstration is split, because local tests (M3) and interval end points (M5)
sit in different modules and ask for different actions. Tangents, normals and approximations are not in these pages
and appear in no tool.
"""
from dsl import tool

# Slate #94A3B8 is only 2.56:1 on white and the cobalt, magenta, teal and amber tokens are under 3.6:1 on the dark canvas,
# so every tool carries this sentence in its contrast guardrail.
CONTRAST = (r"Slate #94A3B8 reaches only 2.56:1 on white, so it is used only for the grid, dividers and purely decorative "
            r"outlines; whatever carries information in slate (ghost curves, ghost digits, ticks, guides) is drawn in dark "
            r"slate #334155 (10.35:1 on white). Dark mode (canvas #0F172A, rail #1E293B) swaps the tokens for cobalt #60A5FA, "
            r"magenta #F472B6, teal #2DD4BF, amber #FBBF24 and slate #94A3B8, each at least 5.5:1 against the canvas and the "
            r"rail, and dark slate becomes #CBD5E1.")

COMMON = [
    r"Contrast at least 4.5:1 for text and 3:1 for curves, frames and glyphs. Light mode default; optional dark mode. " + CONTRAST,
    r"All maths is typeset with KaTeX. Every readout and table uses tabular numerals, so changing values never shift the layout.",
    r"Touch targets at least 44 by 44 px; draggable points have a 12 px core inside a 44 px halo. Full keyboard operation: Tab "
    r"moves between controls, the arrow keys move the focused handle by one step, Enter selects, Escape clears, Control+Z undoes.",
    r"Animation is only functional and lasts 150 to 250 ms. Nothing plays by itself. The tool is silent, loads in under 1.5 s "
    r"and keeps no points, streaks or scores.",
    r"Undo and Reset are visible in every tab. No instruction paragraph is shown: each tab has one prompt of at most 15 words.",
    r"The tool opens full screen, or expands to full screen from its card. The prompt sits beside the active object; the "
    r"gesture hint, display toggles, hints and formal notes appear only on demand.",
    r"Light canvas #FFFFFF with control rail #F3F4F6 and hairlines #E5E7EB. Type is Inter or IBM Plex Sans at 14 to 16 px. "
    r"Curves are 2.25 px, axes dark slate #334155 at 1.5 px with arrowheads and italic labels, gridlines 1 px, labels beside "
    r"their objects and no corner legend. Draggable points show a grab cursor and live coordinates while dragged.",
    r"The main action button is solid, toggles are outlined, and Undo and Reset carry an icon and a label. Feedback appears "
    r"on the canvas and in one text line, never as a red pop-up. Flat mathematics has no shadows or gloss, and nothing "
    r"bounces or moves while idle.",
]

# =====================================================================================================================
# T01  Linked time rates
# =====================================================================================================================
T01 = tool(
    tid="M12-CH06-T01",
    name="Linked Rates on One Clock",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 6: Application of Derivatives",
    reference="section 6.2, pages 147 to 151",
    concept=r"The time rates of two quantities that are tied to each other: at every instant $\frac{dy}{dt} = \frac{dy}{dx}"
            r"\cdot\frac{dx}{dt}$, whether $y$ is given as a function of $x$ or the shape ties $x$ and $y$ by an equation.",
    category="Cat. 7: Mathematical Modelling Simulator",
    ui_pattern="UI 4: Mathematical Modelling Interface",
    objective=r"Infer how $\frac{dy}{dt}$ is made from $\frac{dy}{dx}$ and $\frac{dx}{dt}$ by running growing shapes and a "
              r"sliding ladder, and determine the sign and size of a rate at a chosen instant.",
    experience=r"The student drives one clock and sees that a size growing steadily does not make an area or a volume grow "
               r"steadily, then finds the one way of combining two rates that gives the third at every instant. On the "
               r"ladder the foot moves at a constant speed while the top comes down slowly at first and then far faster, and "
               r"the minus sign of its rate is seen as a direction.",
    initial_screen=(
        r"Tab 1 (Explore) is open in light mode on a 1280 by 720 reference screen, with a tab bar Explore, Investigate, "
        r"Challenge and the Undo and Reset buttons above. The stage is split 50/50. Left: a circle of radius $x = \frac{1}{2}$ cm "
        r"drawn to true scale with equal units on a light grid, its radius drawn in solid cobalt (#1D4ED8) and labelled $x$, its "
        r"inside tinted magenta (#BE185D) and labelled $y$. Right: axes with $t$ from $0$ to $4$ s and $y$ from $0$ to $20$ "
        r"square cm, empty except for the point $\left(0, \frac{\pi}{4}\right)$ and a short tangent segment through it; the curve "
        r"is traced only as far as the clock has been moved. Under both runs a rail of three cells: $\frac{dx}{dt} = \frac{1}{2}$ "
        r"cm per s, $\frac{dy}{dx} = \pi$ square cm per cm, and $\frac{dy}{dt} = \frac{\pi}{2}$ square cm per s, the last "
        r"captioned 'slope of the tangent'. The bottom dock holds the shape chips (Circle selected), the clock scrubber at "
        r"$t = 0$, the growth rate switch at $\frac{1}{2}$ and the three relation tiles, none selected. Tabs 2 and 3 are open "
        r"from the start; in Tab 2 the foot is locked until a fall prediction is chosen."),
    objects=[
        ("Shape chips", "three segmented presets",
         r"Square (side $x$, area $y = x^2$), Circle (radius $x$, area $y = \pi x^2$), Cube (edge $x$, volume $y = x^3$). "
         r"Default Circle. The $y$ axis runs to $7$, $20$ and $16$ respectively."),
        ("Clock scrubber", "slider with magnetic ticks",
         r"$t$ from $0$ to $4$ s, step $0.25$ s, with a magnetic pull to whole seconds and marks at $t = 0, 1, 2, 3, 4$, "
         r"default $0$. It shows $t$ with its live value; a tap on the value opens a typed entry (integer, fraction or decimal; "
         r"a value off the quarter second grid goes to the nearest step with a note). A play and pause button at its left end "
         r"runs the clock and never starts by itself."),
        ("Growth rate switch", "two-way segmented choice",
         r"$\frac{dx}{dt} = \frac{1}{4}$ or $\frac{1}{2}$ cm per s, default $\frac{1}{2}$. The start value $x(0) = \frac{1}{2}$ "
         r"is fixed."),
        ("Relation tiles", "three selectable formula tiles",
         r"$\frac{dy}{dx}\times\frac{dx}{dt}$, $\frac{dy}{dx}\div\frac{dx}{dt}$ and $\frac{dy}{dx} + \frac{dx}{dt}$, each "
         r"offered as the value of $\frac{dy}{dt}$. None selected on load."),
        ("Foot handle", "draggable foot of a ladder",
         r"A ladder of length $25$ m on a wall; $x$ is the distance of the foot from the wall, from $7$ to $24$ m in steps "
         r"of $1$ m, with ticks marked at $7$, $15$, $20$ and $24$. Default $7$. In tier 3 of the challenge the ladder is "
         r"$37$ m long and $x$ runs from $5$ to $35$ m in steps of $1$ m, default $5$, with no ticks."),
        ("Foot speed switch", "two-way segmented choice",
         r"$\frac{dx}{dt} = \frac{1}{2}$ or $1$ m per s, away from the wall. Default $\frac{1}{2}$."),
        ("Fall prediction chips", "three-way segmented choice",
         r"How the top of the ladder comes down while the foot moves out steadily: at a steady speed, faster and faster, or "
         r"slower and slower. Nothing selected on load; the first tap locks the choice."),
        ("Linking equation chips", "three selectable equations",
         r"$x + y = 31$, $x^2 + y^2 = 625$ and $xy = 168$, where $y$ is the height of the top. None selected on load."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3. Tier 1 is selected on first entry. A completed tier shows the word done beside its number."),
        ("Answer fields", "one to three exact entry fields",
         r"Accept integers, fractions, terminating decimals, a leading minus sign and the symbol $\pi$. Tier 1 shows three "
         r"fields, tier 2 one field, tier 3 one speed field that opens once the foot is placed."),
        ("Test button", "solid primary button",
         r"Available in the Challenge tab. Enabled when every visible field holds a value."),
    ],
    representations=["moving scale drawing (growing shape, or ladder against a wall)",
                     "graph of the dependent quantity against time with its tangent at the instant",
                     "rail of the three rates, in symbols and exact values"],
    actions=[
        r"picks a shape and a growth rate",
        r"drags the clock scrubber and reads the three rates at several instants",
        r"selects a relation tile and checks it against the tangent slope at more than one instant",
        r"predicts how the top of the ladder comes down and locks the choice",
        r"drags the foot of the ladder and changes its speed",
        r"selects the equation that stays true as the ladder slides",
        r"types a rate in a challenge tier and presses Test",
    ],
    behaviour=[
        r"The clock moves in quarter-second steps. It stops at $0$ and at $4$ s; it cannot be "
        r"dragged outside that range.",
        r"Changing the shape or the growth rate keeps the clock time and leaves the previous curve as a dashed dark slate "
        r"ghost until the next change.",
        r"A relation tile stays selected while the clock moves, so its value is compared with the tangent slope at every "
        r"instant visited. Tapping it again clears it.",
        r"In Investigate the foot handle, the top arrow with its label and the graph of $y$ stay locked until one fall "
        r"prediction chip is chosen; the choice stays on screen.",
        r"On the ladder the handle snaps to whole metres. A drag beyond $7$ or $24$ stops at the limit; beyond $24$ a note "
        r"reads 'near $x = 25$ the top reaches the floor and this model of its rate grows without bound'. On the $37$ m "
        r"ladder of tier 3 the handle stops at $5$ and $35$ m.",
        r"Heights that are not whole numbers are shown as an exact surd with a two-decimal value beside it, marked "
        r"$\approx$. At $x = 7, 15, 20, 24$ every readout is a whole number or a fraction.",
        r"Entry fields reject letters other than $\pi$, division by $0$ and empty values: the field keeps focus, gets an "
        r"amber dashed outline and shows the note 'Enter an exact number'. No attempt is counted.",
        r"In the Challenge tab the graph, the rate rail, the tangent and, on a ladder, the height of the top and the top arrow "
        r"with its label are hidden until Test is pressed. A graph revealed there takes $t = 0$ at the instant tested and "
        r"shows up to $2$ s on each side of it, stopping where a ladder would reach the wall or the floor.",
        r"In Investigate the graph has $0 \le y \le 25$ m and $t$ from $0$ to $34$ s at the lower foot speed, $0$ to $17$ s at "
        r"the higher one.",
    ],
    rules=[
        r"Shapes: $x(t) = \frac{1}{2} + kt$ with $k = \frac{dx}{dt} \in \left\{\frac{1}{4}, \frac{1}{2}\right\}$ and "
        r"$0 \le t \le 4$, so $\frac{1}{2} \le x \le \frac{5}{2}$.",
        r"Square $\frac{dy}{dx} = 2x$; circle $\frac{dy}{dx} = 2\pi x$; cube $\frac{dy}{dx} = 3x^2$. In each case "
        r"$\frac{dy}{dt} = k\frac{dy}{dx}$, kept exact as a fraction or a fraction times $\pi$. Default circle at $t = 2$: "
        r"$x = \frac{3}{2}$, $\frac{dy}{dx} = 3\pi$, $\frac{dy}{dt} = \frac{3\pi}{2}$.",
        r"Relation tiles: the product tile equals the tangent slope in every state. Because $k \le \frac{1}{2}$ and "
        r"$\frac{dy}{dx} > 0$, the quotient and sum tiles differ from it in every state, so a wrong tile can never look right.",
        r"Ladder: $x^2 + y^2 = 625$ with $7 \le x \le 24$ and $y > 0$, so $\frac{dy}{dx} = -\frac{x}{y}$ and "
        r"$\frac{dy}{dt} = -\frac{x}{y}\cdot\frac{dx}{dt}$. At $x = 7, 15, 20, 24$ the height is $24, 20, 15, 7$ and "
        r"$\frac{dy}{dx} = -\frac{7}{24}, -\frac{3}{4}, -\frac{4}{3}, -\frac{24}{7}$. The ladder of tier 3 has "
        r"$x^2 + y^2 = 1369$ with $5 \le x \le 35$; at $x = 12$ the height is $35$.",
        r"The chips $x + y = 31$ and $xy = 168$ are true at $x = 7$ and at $x = 24$ and false at $x = 15$. Only "
        r"$x^2 + y^2 = 625$ is true at every position.",
        r"Singular positions, never reachable: at $x = 25$ the height is $0$ and $\frac{dy}{dx}$ is undefined. At $x = 0$ "
        r"the factor $-\frac{x}{y}$ would be $0$. Division by $\frac{dx}{dt}$ is never needed with a zero rate, since both "
        r"switches offer only positive speeds.",
        r"Fall prediction: at a steady foot speed the size of $\frac{dy}{dt} = -\frac{x}{y}\cdot\frac{dx}{dt}$ grows as $x$ "
        r"grows, so faster and faster is the correct choice.",
        r"All acceptance is exact arithmetic with fractions and $\pi$. A rounded decimal is not accepted; the field asks for "
        r"the exact value.",
    ],
    visual_response=[
        (r"Drags the clock",
         r"The shape resizes, the curve of $y$ against $t$ is traced up to the instant, the tangent segment moves with it and "
         r"the three cells of the rail update together. At each whole second passed, the gain in $y$ during that second is "
         r"left as a small labelled bracket, so unequal gains stand side by side."),
        (r"Switches the growth rate",
         r"The new curve is drawn in solid magenta over the dashed dark slate ghost of the old one, and the cobalt cell "
         r"$\frac{dx}{dt}$ and the magenta cell $\frac{dy}{dt}$ flash their frames for 150 ms."),
        (r"Selects a relation tile",
         r"The tile prints its value with the current numbers beside the tangent slope. Two bars with a common zero show both "
         r"values; equal bars join under a teal (#0F766E) bracket, unequal bars keep an amber (#B45309) dashed gap marker "
         r"with the difference written on it."),
        (r"Locks a fall prediction",
         r"The chosen words are pinned above the ladder, the foot unlocks, and the first falls of the top are marked on the "
         r"wall beside them."),
        (r"Drags the foot of the ladder",
         r"The previous position of the ladder stays as a faint ghost. The ladder keeps its length, which is written on it, while the "
         r"top slides. The foot arrow points away from the wall with "
         r"$\frac{dx}{dt}$ on it; the top arrow points down, with length in proportion to the size of $\frac{dy}{dt}$ and the "
         r"label showing its negative value. The graph of $y$ against $t$, with $t = \frac{x - 7}{dx/dt}$, is traced."),
        (r"Selects a linking equation chip",
         r"Its left side is worked out with the current $x$ and $y$ beside its right side. A true equation shows a teal tick "
         r"and the word holds; a false one an amber cross and the word fails, with the computed number."),
        (r"Presses Test",
         r"The true graph appears and a magenta dashed line with the student's entered slope is drawn through the point of "
         r"the instant. A correct rate lies along the tangent; any other line cuts across the curve, and the strip states the "
         r"direction and size the quantity would have under that rate."),
    ],
    feedback=[
        (r"Parameter change: clock, shape, rate or ladder position",
         r"Immediate. All three representations update within 150 ms and the strip names what moved, for instance '$x$ gained "
         r"the same amount again; $y$ gained more than in the second before'."),
        (r"Correct move: selects the product tile or the equation that holds",
         r"Immediate. The tile matches the tangent: 'This agrees at this instant. Move the clock and see whether it keeps "
         r"agreeing.' For the ladder: 'This stays true while $x$ and $y$ change, so it can be differentiated with respect "
         r"to $t$.'"),
        (r"Incorrect move: a wrong tile or chip",
         r"Immediate. The strip gives the consequence: 'This combination gives a different number from the slope of the "
         r"graph here', or 'This equation was true at $x = 7$ but gives a different number now'. The choice stays editable."),
        (r"Incorrect move in a challenge: a wrong rate",
         r"Delayed until Test. The student's line is drawn. A positive entry for the height of a ladder moving outward: 'Your "
         r"rate makes the top climb while the foot moves out; a ladder of fixed length would have to stretch.' An entry of "
         r"$0$: 'Your rate freezes the top. A value put in before differentiating behaves like a constant.' Any other value: "
         r"the line with that slope and the difference from the tangent are shown. The word wrong is never used."),
        (r"Invalid build: a non-exact or impossible entry, or a drag beyond a limit",
         r"The field or handle holds its last valid state with the amber dashed outline and one line naming the condition."),
        (r"Relationship reached: product tile verified at three different instants",
         r"A teal callout '$\frac{dy}{dt}$ and the product agreed at three instants' and the question 'Will the same hold for "
         r"another shape?'"),
        (r"Stuck: two failed Tests on a tier, or 45 s without a change",
         r"The hint ladder is offered one tier at a time. Outside the Challenge tab it opens only on request."),
        (r"Pattern discovered: the foot dragged through $7$, $15$, $20$ and $24$",
         r"'Equal speeds of the foot gave very unequal speeds of the top. Which two lengths control this? Predict between "
         r"which whole metres the two ends move equally fast, then look.'"),
        (r"Challenge completed",
         r"An insight card gives the number of attempts and the invariant with the numbers of the tier: after tier 1 the "
         r"product $\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}$, after tiers 2 and 3 the linking equation differentiated "
         r"with respect to $t$. Then an edge case: after tier 1, the same sphere at $x = \frac{7}{2}$ and the factor by which "
         r"the rate changes; after tier 2, the foot of that ladder moved to $9$ m; after tier 3, the sandbox with the foot at "
         r"$24$, close to where the rate grows without bound."),
    ],
    hints=[
        r"Tier 1, visual spotlight: one 200 ms pulse. In Explore, the units written under the three rate cells; in "
        r"Investigate, the length label of the ladder; in a challenge, the quantity that stays fixed (the growth rate in "
        r"tier 1, the ladder length in tiers 2 and 3).",
        r"Tier 2, conceptual nudge. Explore: 'Which two units multiply or divide to give the unit of $\frac{dy}{dt}$?' Investigate: "
        r"'What can you say about the wall, the floor and the ladder at every instant?' Challenge: 'Which equation holds "
        r"before the instant is chosen, and what happens to it when you differentiate with respect to $t$?'",
        r"Tier 3, worked micro-step. Tier 1 challenge: the line $y = \frac{4}{3}\pi x^3$ is written and the student "
        r"differentiates it. Tier 2: the line $2x\frac{dx}{dt} + 2y\frac{dy}{dt} = 0$ is written and the student finds $y$ "
        r"and solves. Tier 3: the line $\frac{x}{y} = \frac{\text{size of } dy/dt}{dx/dt}$ is written and the student finds "
        r"the position.",
    ],
    flow="Explore -> Investigate -> Challenge",
    phases=[
        dict(name="Tab 1 Explore",
             purpose=r"Watch a dependent quantity change on the clock and find how the three rates are related.",
             prompt="Scrub the clock, then pick how two of the rates give the third.",
             controls=["Shape chips", "Clock scrubber", "Growth rate switch", "Relation tiles"], feedback="immediate"),
        dict(name="Tab 2 Investigate",
             purpose=r"Find the equation that ties the two lengths of a sliding ladder and compare their rates.",
             prompt="Predict the top's motion, drag the foot, and find the true equation.",
             controls=["Fall prediction chips", "Foot handle", "Foot speed switch", "Linking equation chips"],
             feedback="immediate"),
        dict(name="Tab 3 Challenge",
             purpose=r"Commit to a rate or a position and test it against the true motion.",
             prompt="Commit your answer, press Test, and read the line your rate draws.",
             controls=["Challenge selector", "Foot handle", "Answer fields", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"A sphere of radius $x$ cm grows with $\frac{dx}{dt} = \frac{1}{4}$ cm per s. For its volume $y$, enter "
         r"$\frac{dx}{dt}$, $\frac{dy}{dx}$ and $\frac{dy}{dt}$ at the instant when $x = 7$.",
         r"Accepted exactly when the entries are $\frac{1}{4}$, $196\pi$ and $49\pi$. Each field is marked separately with a "
         r"tick or an amber outline, and the third is compared with the product of the student's first two."),
        ("Boundary or misconception",
         r"A different ladder, $41$ m long, has its foot $40$ m from the wall and moving away at $\frac{1}{2}$ m per s. Enter "
         r"the rate of change of the height of its top.",
         r"Accepted exactly when the entry is $-\frac{20}{9}$ m per s (height $9$ m). The entry $\frac{20}{9}$ is answered "
         r"with the direction consequence and $0$ with the frozen-top consequence; neither is accepted."),
        ("Inverse or synthesis",
         r"On a ladder $37$ m long, place the foot where the size of the rate of the top is $\frac{12}{35}$ of the speed of "
         r"the foot. Then enter the foot speed that makes the top come down at $\frac{6}{7}$ m per s at that place.",
         r"Accepted exactly when the foot is at $x = 12$ and the speed entered is $\frac{5}{2}$ m per s. A correct place with "
         r"another speed keeps the place and shows the rate that speed gives."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the last instant the student tested or viewed. It lists the equation "
        r"that holds at every instant, the two time rates and $\frac{dy}{dx}$ with their units and signs, and the line "
        r"$\frac{dy}{dt} = \frac{dy}{dx}\cdot\frac{dx}{dt}$ with those numbers put in. It closes with two sentences: "
        r"differentiate the linking equation with respect to $t$ while the quantities are still letters, then put in the "
        r"values of the instant; a negative rate means that the quantity is decreasing. Exit actions: Open sandbox "
        r"(Explore with the last state) and Next practice problem."),
    reset=(
        r"Undo reverses the last single action (a shape or rate choice, one clock or foot movement, a tile or chip choice, one "
        r"entry, one Test), up to 30 steps. Reset opens a menu: Reset View clears ghosts, brackets and selected tiles; Reset "
        r"Phase returns the current tab to its load state; New Case steps to the next shape in Explore or the next tier in "
        r"Challenge and is disabled in Investigate. A locked fall prediction and tiers marked done stay through every reset."),
    constraints=[
        r"Colour tokens: the independent quantity $x$ and its rate cobalt #1D4ED8 (solid stroke); the dependent quantity $y$ "
        r"and its rate magenta #BE185D (solid curve, the student's trial line dashed); linking equation and agreement marks "
        r"teal #0F766E; disagreement and limit notes amber #B45309; grid slate #94A3B8. Every state also carries a word, a "
        r"glyph or a dash style, so nothing rests on colour alone.",
        r"At most 4 primary controls visible in any tab and at most 3 linked representations. The stage takes at least 65% of "
        r"the viewport. Scale drawings use equal units on both axes (1:1). The graph against time plots two different units, "
        r"so each of its axes carries its own labelled scale.",
    ] + COMMON,
    minutes=12,
)

# =====================================================================================================================
# T02  Sign of the derivative and direction of the function
# =====================================================================================================================
T02 = tool(
    tid="M12-CH06-T02",
    name="Slope Sign, Rise and Fall",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 6: Application of Derivatives",
    reference="section 6.3, pages 152 to 156",
    concept=r"The sign of $f'$ throughout an interval on which $f$ is continuous, and the direction in which $f$ moves on "
            r"that interval.",
    category="Cat. 4: Graph Exploration Tool",
    ui_pattern="UI 1: Graph Exploration Interface",
    objective=r"Predict where a function rises or falls from the sign of its derivative, test the prediction on pairs of "
              r"points, and construct a derivative that produces a required behaviour.",
    experience=r"Scrubbing along a curve, the student builds the graph of the slope underneath and sees that rising stretches "
               r"stand over positive slopes and falling stretches over negative ones. Trying to break the pattern, the student "
               r"finds that a single zero of the slope does no harm, while a gap in the domain lets a function with positive "
               r"slope everywhere take a smaller value further to the right.",
    initial_screen=(
        r"Tab 1 (Observe) is open in light mode on a 1280 by 720 reference screen, with a tab bar Observe, Manipulate, "
        r"Discover, Apply and the Undo and Reset buttons above. The left 68% holds two stacked planes sharing one vertical "
        r"$x$ cursor, each with equal units on its axes. Top: the curve $f(x) = \frac{x^3 - 6x^2 - 15x}{12}$ for "
        r"$-3 \le x \le 7$, solid cobalt (#1D4ED8), with the probe at $x = -2$ and a short tangent segment. Bottom: "
        r"empty axes labelled $x$ and $f'(x)$ on the same $x$ range, holding only the one dot for $x = -2$. The right rail "
        r"shows $x = -2$, $f(x) = -\frac{1}{6}$ and $f'(x) = \frac{7}{4}$ with the word positive. Below the planes are the "
        r"curve chips (first selected) and the one-line prompt. Under them the sign strip is hidden until Tab 2. Tabs 2 and "
        r"3 are open; Tab 4 opens after one Compare in Tab 3."),
    objects=[
        ("Curve probe", "draggable point with a shared vertical cursor",
         r"Moves along the curve over its $x$ range in steps of $0.1$; snaps to a zero of $f'$ within $0.08$. Default $-2$."),
        ("Curve chips", "three segmented presets",
         r"Cubic: $f(x) = \frac{x^3 - 6x^2 - 15x}{12}$ on $[-3, 7]$. Pause: $f(x) = \frac{(2x - 3)^3}{18}$ on $[0, 3]$. "
         r"Two branches: $f(x) = x - \frac{4}{x}$, $x \ne 0$, on $[-6, 6]$. Default Cubic."),
        ("Interval handles", "two draggable end markers on the $x$ axis",
         r"$p$ and $q$ in steps of $0.5$ inside the $x$ range of the curve, with $p < q$. "
         r"Default $p = 0$, $q = 2$."),
        ("Pair probes", "two draggable points on the curve inside the interval",
         r"$x_1 < x_2$, both in $[p, q]$ and in the domain, step $0.1$. Defaults $p + 0.5$ and $q - 0.5$."),
        ("Direction prediction", "two-way choice",
         r"Shown in Manipulate for the Pause and Two branches curves: 'somewhere on this curve a point further right is not "
         r"higher', true or false. The first tap locks it for that curve. Not shown for the Cubic."),
        ("Sign strip painter", "number line with breakpoints and paintable pieces",
         r"Tap the line to add a breakpoint (at most 3, step $0.5$), drag it, tap it again to remove it; tap a piece to cycle "
         r"through $+$, $-$ and empty. Each painted piece shows the matching arrow, up or down."),
        ("Compare button", "solid primary button",
         r"Available in Tab 3. Enabled when every piece is painted."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3 of the Apply tab. Tier 1 selected first. A completed tier shows the word done."),
        ("Derivative builder", "two root handles and a leading sign switch",
         r"$f'(x) = s(x - r_1)(x - r_2)$ with $s = 1$ or $-1$ and $r_1, r_2$ from $-5$ to $5$ in steps of $0.5$; the two "
         r"handles may coincide. Defaults $s = 1$, $r_1 = -1$, $r_2 = 2$. Shown only in tier 3."),
        ("Test button", "solid primary button",
         r"Available in Tab 4. Enabled when the strip is fully painted (tiers 1 and 2) or at any time (tier 3)."),
    ],
    representations=["graph of the function", "graph of its derivative on the same horizontal axis",
                     "sign strip with rise and fall arrows"],
    actions=[
        r"drags the probe along the curve and watches slope dots appear on the lower plane",
        r"switches between the three curves",
        r"predicts, for two of the curves, whether a point further right can fail to be higher",
        r"drags the interval ends and two points inside it, comparing their two values",
        r"places breakpoints and paints the signs of the derivative of a new curve, then presses Compare",
        r"paints sign strips from a given derivative, or builds a derivative, and presses Test",
    ],
    behaviour=[
        r"The probe leaves a dot at every position visited; the lower curve is drawn only through visited stretches, so "
        r"the student generates it.",
        r"On the two-branch curve the probe cannot enter $-0.5 < x < 0.5$; dragging across jumps from one branch to the other "
        r"with the note '$f$ is not defined at $0$'. Parts of either plane outside the frame are clipped, with an arrow.",
        r"Handles keep their order: $p$ stops $0.5$ short of $q$, and $x_1$ stops $0.1$ short of $x_2$. Moving an interval "
        r"end past a pair probe carries the probe along.",
        r"On the Pause and Two branches curves in Manipulate, the pair probes, their values and the pair verdict appear only "
        r"after the direction prediction is locked.",
        r"Switching the curve resets the interval and the pair to defaults that lie in the new domain: $[0, 2]$ for the "
        r"first two curves and $[1, 3]$ for the two branches.",
        r"Frames, as $y$ ranges of the upper then the lower plane: Cubic $[-9, 2]$ and $[-3, 5]$; Pause $[-2, 2]$ and "
        r"$[-1, 4]$; Two branches $[-8, 8]$ and $[-1, 8]$; Discover curve $[-3, 3]$ and $[-4, 2]$. In Apply, tier 1 uses "
        r"$[-15, 8]$ and tier 2 $[-13, 5]$ for both planes; tier 3 uses $-6 \le x \le 6$, $-12 \le y \le 12$.",
        r"Tap targets on the strip are at least 44 px wide; a fourth breakpoint is refused with the note 'three breakpoints "
        r"are enough here'.",
        r"In Tab 3 the new curve is shown and the graph of its derivative appears only on Compare. In Tab 4 the graph of the "
        r"function whose derivative is given or built appears only on Test.",
    ],
    rules=[
        r"Cubic: $f'(x) = \frac{(x + 1)(x - 5)}{4}$; positive for $x < -1$ and $x > 5$, negative on $(-1, 5)$, zero at $-1$ "
        r"and $5$; $f(-1) = \frac{2}{3}$ and $f(5) = -\frac{25}{3}$.",
        r"Pause: $f'(x) = \frac{(2x - 3)^2}{3} \ge 0$, zero only at $x = \frac{3}{2}$; $f(0) = -\frac{3}{2}$, "
        r"$f\left(\frac{3}{2}\right) = 0$, $f(3) = \frac{3}{2}$; every pair $x_1 < x_2$ gives $f(x_1) < f(x_2)$.",
        r"Two branches: $f'(x) = 1 + \frac{4}{x^2} > 0$ for every $x \ne 0$, yet $f(-1) = 3 > f(1) = -3$.",
        r"Interval verdict for $[p, q]$: if $f$ is not defined somewhere in $[p, q]$, no verdict is given and the strip reads "
        r"'this interval is not inside the domain' (the pair verdict below is still given). Otherwise the signs of $f'$ inside "
        r"$(p, q)$ are listed: one sign, apart from isolated zeros, or mixed.",
        r"Direction prediction: false for Pause, which is strictly increasing; true for Two branches, as the pair "
        r"$x = -1$, $x = 1$ shows.",
        r"Pair verdict: the exact values $f(x_1)$ and $f(x_2)$ are compared and called rises, falls or level. A single pair "
        r"can disprove a rise or a fall on the interval; it never proves one.",
        r"Discover curve: $g(x) = -\frac{x^3}{9} + \frac{5x^2}{6} - \frac{4x}{3}$ on $[-1, 6]$, with "
        r"$g'(x) = -\frac{(x - 1)(x - 4)}{3}$, negative, positive, negative; $g(1) = -\frac{11}{18}$, $g(4) = \frac{8}{9}$.",
        r"A derivative that is $0$ on a whole interval would mean a constant function there; the builder cannot make "
        r"$f' = 0$ everywhere because $s \ne 0$.",
        r"Zeros are exact; painted breakpoints are accepted only at the exact zeros, which all lie on the half-unit grid.",
    ],
    visual_response=[
        (r"Drags the probe",
         r"The tangent turns; it and the traced piece of curve are solid cobalt where $f' > 0$, dashed magenta (#BE185D) "
         r"where $f' < 0$, and carry an amber (#B45309) dot where $f' = 0$. The matching dot is stamped on the lower plane "
         r"with the same style, and the rail prints positive, negative or zero."),
        (r"Reaches a zero of the derivative",
         r"A flat amber tangent snaps into place for 150 ms with the badge $f'(x) = 0$ and the signs just before and just "
         r"after it."),
        (r"Moves the interval ends",
         r"A teal (#0F766E) band marks $[p, q]$ on both planes, with the previous band left as a faint dashed outline until the "
         r"next release; the strip below shows the signs of $f'$ inside it with arrows, or the not-in-domain line."),
        (r"Moves a pair probe",
         r"The two points get horizontal guides to the vertical axis and the line $f(x_1) < f(x_2)$, $>$ or $=$ is printed "
         r"with both values."),
        (r"Presses Compare",
         r"The true graph of $g'$ is drawn under the painted strip. Pieces that agree get a teal tick and the word agrees; "
         r"pieces that disagree are hatched in amber, and a sample point there is shown with the sign of $g'$ and the slope "
         r"of $g$."),
        (r"Presses Test",
         r"One curve $f$ with the given or built derivative is drawn through the origin. Stretches that move against the "
         r"painted arrow, or against the required behaviour, are hatched in amber with two sample points and their values."),
    ],
    feedback=[
        (r"Parameter change: probe, curve, interval or pair",
         r"Immediate. Planes, strip and rail update within 150 ms; the strip states the sign of $f'$ and what the traced "
         r"piece did."),
        (r"Correct move: an interval with one slope sign and a pair that agrees",
         r"Immediate. 'Inside this interval the slope is positive, and this pair rises. Try to find a pair here that "
         r"falls.' The matching sentence is used for a negative slope."),
        (r"Incorrect move: a painted strip or built derivative that misses",
         r"Delayed until Compare or Test. The student's strip stays, the true behaviour is drawn beside it, and the strip "
         r"reads, for instance, 'On this piece you drew a rise; these two points show a fall.' The word wrong is never used."),
        (r"Invalid build: an interval that contains a point outside the domain, or too many breakpoints",
         r"The band turns to an amber dashed outline with the line naming the point at which $f$ is not defined; no verdict "
         r"is issued until the interval lies in the domain."),
        (r"Relationship reached: three one-sign intervals tried, with both signs",
         r"The strip asks, without answering: 'Which sentence about $f'$ and the direction of $f$ fits all your intervals?'"),
        (r"Relationship reached: the two-branch pair that falls",
         r"An amber callout 'positive slope at every point of the domain, yet this pair falls. What lies between the two "
         r"points?'"),
        (r"Stuck: two failed Tests on a tier, or 45 s without a change in Tab 3 or 4",
         r"The hint ladder is offered one tier at a time. In Tabs 1 and 2 it opens only on request."),
        (r"Pattern discovered: in Observe, one rising and one falling stretch traced completely",
         r"'Your slope graph lies above the axis under one stretch and below it under the other. Will this describe every "
         r"curve? Try the other two and hunt for an exception.'"),
        (r"Challenge completed",
         r"An insight card gives the number of attempts, the accepted strip or derivative and two sample points. Then an edge "
         r"case: after tier 1, an interval laid across one breakpoint in the sandbox; after tier 2, a pair of points on the "
         r"two sides of $-4$; after tier 3, the sign switch reversed with the double root kept."),
    ],
    hints=[
        r"Tier 1, visual spotlight: one 200 ms pulse. In Tabs 1 and 2, the tangent at the probe; in Tab 3, the places where "
        r"the curve is flat; in tiers 1 and 2, the places where the given graph of $f'$ meets the axis; in tier 3, the point "
        r"$4$ on the axis.",
        r"Tier 2, conceptual nudge. 'What does the sign of the slope at a point tell you about the tangent there?' Tier 2 "
        r"challenge: 'Can the square of a number ever be negative?' Tier 3: 'How many sign changes may a function that only "
        r"falls allow its derivative?'",
        r"Tier 3, worked micro-step. Tabs 3 and Apply tier 1: the sign of $f'$ at one test point is worked out and the "
        r"student paints that piece and does the others. Tier 2: the sign of each factor on one piece is written and the "
        r"student combines them. Tier 3: the line $f'(4) = 0$ is turned into a condition on one root, and the student "
        r"chooses the rest.",
    ],
    flow="Observe -> Manipulate -> Discover -> Apply",
    phases=[
        dict(name="Tab 1 Observe",
             purpose=r"Build the graph of the slope by moving along a curve.",
             prompt="Drag the probe and watch the slope dots build up below.",
             controls=["Curve probe", "Curve chips"], feedback="immediate"),
        dict(name="Tab 2 Manipulate",
             purpose=r"Hunt for a pair of points that moves against the sign of the slope on an interval.",
             prompt="Set an interval, predict if asked, then compare two points.",
             controls=["Interval handles", "Pair probes", "Curve chips", "Direction prediction"], feedback="immediate"),
        dict(name="Tab 3 Discover",
             purpose=r"Predict the sign of the derivative of a new curve from its shape alone.",
             prompt="Mark where the slope of this new curve changes sign, then Compare.",
             controls=["Sign strip painter", "Compare button"], feedback="delayed"),
        dict(name="Tab 4 Apply",
             purpose=r"Read behaviour from a derivative, and build a derivative for a required behaviour.",
             prompt="Commit your strip or your derivative, press Test, and read the curve.",
             controls=["Challenge selector", "Sign strip painter", "Derivative builder", "Test button"],
             feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Only the formula and graph of $f'(x) = 6 - x - x^2$ on $[-5, 4]$ are shown. Paint where $f$ rises and where it "
         r"falls.",
         r"Accepted exactly when the breakpoints are $-3$ and $2$ and the pieces read $-$, $+$, $-$ from left to right. An "
         r"extra breakpoint is accepted if the pieces on both sides of it carry the correct sign."),
        ("Boundary or misconception",
         r"For $f'(x) = \frac{(x + 4)^2 (1 - x)}{8}$ on $[-6, 3]$, paint where $f$ rises and where it falls.",
         r"Accepted exactly when $1$ is a breakpoint, every piece to its left reads $+$ and every piece to its right reads "
         r"$-$. A breakpoint at $-4$ is optional. After acceptance the strip joins the two rising pieces and names the single "
         r"rising stretch. A $-$ painted on either side of $-4$ is shown against two points of $f$ that rise."),
        ("Inverse or synthesis",
         r"Build $f'(x) = s(x - r_1)(x - r_2)$ so that $f$ is strictly decreasing on all of $\mathbf{R}$ although "
         r"$f'(4) = 0$.",
         r"Accepted exactly when $s = -1$ and $r_1 = r_2 = 4$. With distinct roots the rising stretch is hatched with two "
         r"sample points; with $s = 1$ the direction of both outer stretches is shown; with a double root elsewhere the value "
         r"of $f'(4)$ is printed."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the student's last tested derivative: its sign strip, the matching "
        r"curve and two sample points on one stretch. It states that when $f$ is continuous on an interval and $f'$ keeps one "
        r"sign inside it, that sign gives the direction of $f$ there; that a zero of $f'$ at a single point need not stop a "
        r"strict rise or fall; and that two intervals separated by a gap need two separate statements. Exit actions: Open "
        r"sandbox (Manipulate with the last curve) and Next practice problem."),
    reset=(
        r"Undo reverses one probe release, one handle move, one chip choice, one paint or breakpoint action or one Test, up "
        r"to 30 steps. Reset opens a menu: Reset View clears guides and badges and keeps stamped dots; Reset Phase clears the "
        r"current tab, including its dots or strip; New Case loads the next curve in Tabs 1 and 2 or the next tier in Tab 4 "
        r"and is disabled in Tab 3. Locked predictions and completed tiers are kept."),
    constraints=[
        r"Colour tokens: function and positive slope cobalt #1D4ED8 (solid); negative slope magenta #BE185D (dashed); zero "
        r"slope and mismatch hatching amber #B45309; interval band teal #0F766E; grid slate #94A3B8. Signs are always also "
        r"written as $+$, $-$ or $0$ and shown by arrows, so nothing rests on colour alone.",
        r"Both planes keep equal units on their two axes (1:1) so that tangents show true steepness, and they share one "
        r"horizontal scale. At most 4 primary controls visible in any tab and at most 3 linked representations. The canvas "
        r"takes at least 65% of the viewport.",
    ] + COMMON,
    minutes=12,
)

# =====================================================================================================================
# T03  First and second derivative tests side by side
# =====================================================================================================================
T03 = tool(
    tid="M12-CH06-T03",
    name="Two Tests at a Critical Point",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 6: Application of Derivatives",
    reference="section 6.4, pages 162 to 167",
    concept=r"At one critical point, the verdict read from the change of sign of $f'$ set beside the verdict read from the "
            r"sign of $f''(c)$: when they agree, when the second is silent and when it cannot be applied.",
    category="Cat. 11: Comparison & Analysis Tool",
    ui_pattern="UI 1: Graph Exploration Interface",
    objective=r"Compare the two derivative tests at smooth, flat and sharp critical points, classify each point, and "
              r"construct functions that share $f'(c) = f''(c) = 0$ but behave differently.",
    experience=r"The student commits to a verdict from two numbers alone, then probes the slopes on both sides of the point. "
               r"A positive or negative second derivative at a flat point settles the matter at once, but points with "
               r"$f''(c) = 0$ turn out to be a valley, a hill or neither, and at a corner only the signs of the slope can "
               r"speak.",
    initial_screen=(
        r"Tab 1 (Predict) is open in light mode on a 1280 by 720 reference screen, with a tab bar Predict, Experiment, "
        r"Observe, Explain and the Undo and Reset buttons above. The left 68% holds an empty graph frame, "
        r"$-\frac{3}{2} \le x \le \frac{3}{2}$, $-3 \le y \le 3$ with equal units, captioned 'curve hidden', and under it a "
        r"blank slope strip on the same horizontal scale. The narrow right rail holds a data card reading "
        r"$c = 0$, $f'(0) = 0$, $f''(0) = \frac{3}{2}$, the four-way verdict choice, nothing selected, and the Lock button, "
        r"disabled. No curve, no slope value and no other value is visible. Tabs 2 to 4 are locked until both data cards of "
        r"Tab 1 have been locked in turn."),
    objects=[
        ("Verdict choice", "four-way segmented choice",
         r"local maximum, local minimum, neither, these two numbers cannot decide. Nothing selected on load."),
        ("Lock button", "solid primary button",
         r"Enabled once a verdict is chosen. The first press reveals the first case and loads the second data card "
         r"($c = -2$, $f'(-2) = 0$, $f''(-2) = 0$); the second press reveals it and unlocks Tabs 2 to 4."),
        ("Case chips", "six segmented presets",
         r"A: $f(x) = \frac{x^3 + 6x^2}{8}$ at $c = 0$. B: the same $f$ at $c = -4$. C: $f(x) = (x + 2)^4 - 3$ at $c = -2$. "
         r"D: $f(x) = 3 - (x - 4)^4$ at $c = 4$. E: $f(x) = 1 - (x - 3)^3$ at $c = 3$. F: $f(x) = 4 - |2x - 3|$ at $c = \frac{3}{2}$. "
         r"Default A."),
        ("Offset handle", "slider with a numeric box",
         r"$h$ from $0.05$ to $1$ in steps of $0.05$, default $1$, with marks at $0.05$, $0.5$ and $1$. It places the probes at "
         r"$c - h$ and $c + h$ together. The numeric box shows $h$ and takes a typed fraction or decimal; a value off the grid "
         r"goes to the nearest step with a note."),
        ("First test choice", "segmented choice",
         r"Verdict from the signs of $f'$: local maximum, local minimum, neither."),
        ("Second test choice", "segmented choice",
         r"Verdict from $f''(c)$: local maximum, local minimum, test silent, test cannot be applied."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3 of the Explain tab. Tier 1 selected first. A completed tier shows the word done."),
        ("Answer builder", "rows of point, second derivative and verdict",
         r"Two rows, each with an exact field for $c$, an exact field for $f''(c)$ and a verdict menu with local maximum, "
         r"local minimum, neither. Tier 2 adds to each row the second-test choice. Shown in tiers 1 and 2."),
        ("Power builder", "two function cards, each a sign switch and an exponent stepper",
         r"Cards A and B, each $f(x) = s(x - 5)^m$ with $s = 1$ or $-1$ and whole $m$ from $2$ to $6$. Default both "
         r"$s = 1$, $m = 2$. Shown in tier 3."),
        ("Test button", "solid primary button",
         r"Available in Explain. Enabled when every visible field holds a value."),
    ],
    representations=["graph with tangent segments at the point and on both sides of it",
                     "strip of slope values and signs to the left, at and to the right",
                     "two-column ledger of the verdicts of the two tests"],
    actions=[
        r"chooses a verdict from two numbers and locks it",
        r"picks a case and shrinks the offset on both sides of the point",
        r"enters the verdict of each test for a case and compares the two columns",
        r"enters critical points, second derivatives and verdicts, or builds two functions, and presses Test",
    ],
    behaviour=[
        r"The offset handle moves both probes symmetrically. It cannot reach $0$: the smallest offset is $0.05$. Within "
        r"$0 < h \le 1$ no case contains a second critical point.",
        r"Each case and revealed curve is framed on $c - \frac{3}{2} \le x \le c + \frac{3}{2}$, "
        r"$f(c) - 3 \le y \le f(c) + 3$, clipped outside. After Test: tier 1 on $0 \le x \le 3$, $0 \le y \le 11$; tier 2 on "
        r"$-1 \le x \le 4$, $-4 \le y \le 2$; tier 3 on $\frac{7}{2} \le x \le \frac{13}{2}$, $-3 \le y \le 3$.",
        r"For case F the tangent at $c$ is replaced by an open amber ring with the words 'no derivative here', and the "
        r"$f''(c)$ cell reads 'does not exist'.",
        r"Ledger entries can be changed freely; a case counts as compared once both columns are filled.",
        r"Fields accept integers, fractions and terminating decimals; letters, empty values and division by $0$ leave the "
        r"last valid value with an amber dashed outline and the note 'Enter an exact number'.",
        r"The exponent stepper stops at $2$ and $6$.",
        r"In Explain no graph or sign strip of the asked function is drawn before Test.",
    ],
    rules=[
        r"A and B: $f'(x) = \frac{3x(x + 4)}{8}$, $f''(x) = \frac{3(x + 2)}{4}$. At $c = 0$: $f(c) = 0$, $f''(c) = \frac{3}{2}$, local "
        r"minimum. At $c = -4$: $f(c) = 4$, $f''(c) = -\frac{3}{2}$, local maximum.",
        r"C: $f(-2) = -3$, $f'(x) = 4(x + 2)^3$ changes from negative to positive, $f''(-2) = 0$: local minimum, second test "
        r"silent. D: $f(4) = 3$, $f'(x) = -4(x - 4)^3$ changes from positive to negative, $f''(4) = 0$: local maximum, "
        r"second test silent.",
        r"E: $f(3) = 1$, $f'(x) = -3(x - 3)^2$ is negative on both sides, $f''(3) = 0$: neither, a point of inflexion, second "
        r"test silent.",
        r"F: $f\left(\frac{3}{2}\right) = 4$; $f'(x) = 2$ for $x < \frac{3}{2}$ and $-2$ for $x > \frac{3}{2}$; "
        r"$f'\left(\frac{3}{2}\right)$ and $f''\left(\frac{3}{2}\right)$ do not exist: local maximum by the first test, second "
        r"test cannot be applied.",
        r"Second test verdict: needs $f'(c) = 0$ and an existing $f''(c)$. $f''(c) < 0$ gives a local maximum, $f''(c) > 0$ a "
        r"local minimum, $f''(c) = 0$ no verdict. First test verdict: needs continuity at $c$ and the signs of $f'$ close to "
        r"$c$ on both sides.",
        r"Data card with $f''(0) = \frac{3}{2}$: the correct choice is local minimum. Data card with $f''(-2) = 0$: the correct "
        r"choice is that the two numbers cannot decide, shown by $(x + 2)^4$, $-(x + 2)^4$ and $(x + 2)^3$, which share "
        r"both numbers.",
        r"All slope values are exact terminating decimals; signs are decided exactly, never by a tolerance.",
    ],
    visual_response=[
        (r"Presses Lock on the first data card",
         r"The curve of case A appears with a flat amber (#B45309) tangent at $c = 0$, and the ledger prints the chosen "
         r"verdict beside what the curve shows."),
        (r"Presses Lock on the second data card",
         r"Three small curves appear side by side, each with the same two numbers under it, one a valley, one a hill and one "
         r"neither, each tagged in words."),
        (r"Shrinks the offset",
         r"The two probe tangents slide towards $c$; each is solid cobalt (#1D4ED8) with $+$ when rising and dashed magenta "
         r"(#BE185D) with $-$ when falling. The slope strip prints $f'(c - h)$ and $f'(c + h)$, and their signs stay put "
         r"while their sizes shrink. The tangents of the previous offset stay as faint ghosts until the next change."),
        (r"Selects a case",
         r"Graph, strip and the $f''(c)$ cell update together; the ledger row of that case is outlined in teal (#0F766E)."),
        (r"Fills both ledger columns for a case",
         r"Each entry is marked with a tick and the word agrees, or an amber outline with the evidence beside it: the two "
         r"signs for the first column, the value of $f''(c)$ for the second."),
        (r"Presses Test",
         r"The graph of the asked function, or of both built functions, is drawn with the two probes at each point; the "
         r"student's verdict is drawn as a small dashed hill or valley beside the true shape."),
    ],
    feedback=[
        (r"Parameter change: offset or case",
         r"Immediate. Strip and graph update within 150 ms; the strip reads, for instance, 'closer in, the slopes are "
         r"smaller, but their signs have not changed'."),
        (r"Correct move: a ledger verdict that agrees with the evidence",
         r"Immediate. One line of reason, such as 'slopes change from $+$ to $-$: the graph climbs and then drops' or "
         r"'$f''(c) = 0$: this test has nothing to say, so look at the signs'."),
        (r"Incorrect move: a verdict that disagrees",
         r"In Observe immediate, in Explain delayed until Test. The shape the student's verdict would need is drawn dashed "
         r"beside the true graph, with two points showing the difference. Choosing neither for a silent second test gets: "
         r"'A silent test is not a verdict of neither. Read the signs of $f'$.' The word wrong is never used."),
        (r"Invalid build: second test asked for at a point without a derivative, or a field that is not a number",
         r"The cell keeps its amber dashed outline with the condition that fails, '$f'(c)$ does not exist here'."),
        (r"Relationship reached: cases A and B compared",
         r"A teal callout: 'At these two flat points the sign of $f''(c)$ and the change of sign of $f'$ gave the same "
         r"verdict. Which one failed to speak in other cases?'"),
        (r"Stuck: two failed Tests on a tier, or 45 s without a change in Explain",
         r"The hint ladder is offered one tier at a time. Elsewhere it opens only on request."),
        (r"Pattern discovered: cases C, D and E all entered in both columns",
         r"'Three silent second tests, three different verdicts from the signs. What in the slope strip tells them apart? "
         r"Predict the verdict for a flat point made with another power before you test one.'"),
        (r"Challenge completed",
         r"An insight card gives the number of attempts and, for each point, the signs of the slope and the value of the "
         r"second derivative. Then an edge case: after tier 1, shrink the offset at one of the two points; after tier 2, ask "
         r"what the second test would need in order to speak at $0$; after tier 3, swap the sign switches and predict."),
    ],
    hints=[
        r"Tier 1, visual spotlight: one 200 ms pulse. In Experiment and Observe, the two probe tangents; in tier 1, the "
        r"expression for $f$; in tier 2, the second-test cells of both rows; in tier 3, the exponent steppers.",
        r"Tier 2, conceptual nudge. 'Is the slope rising or falling as you pass through $c$?' Tier 2 challenge: 'If one test "
        r"is silent, what other evidence do you have?' Tier 3: 'Which powers of a negative number are positive?'",
        r"Tier 3, worked micro-step. Tier 1: $f'(x)$ is written in factorised form and the student solves and goes on. Tier "
        r"2: $g'(x)$ is written in factorised form and the sign of one factor is stated. Tier 3: the sign of $(x - 5)^3$ on "
        r"each side of $5$ is written and the student takes the derivative of their own card.",
    ],
    flow="Predict -> Experiment -> Observe -> Explain",
    phases=[
        dict(name="Tab 1 Predict",
             purpose=r"Commit to a verdict from the first and second derivative values before any curve is seen.",
             prompt="Choose what these two numbers show, then lock your choice.",
             controls=["Verdict choice", "Lock button"], feedback="immediate"),
        dict(name="Tab 2 Experiment",
             purpose=r"Read the signs of the slope on both sides of each critical point.",
             prompt="Pick a case, shrink the offset, and read both slope signs.",
             controls=["Case chips", "Offset handle"], feedback="immediate"),
        dict(name="Tab 3 Observe",
             purpose=r"Record the verdict of each test and compare the two columns across the cases.",
             prompt="Give each test its verdict for every case, then compare columns.",
             controls=["Case chips", "First test choice", "Second test choice"], feedback="immediate"),
        dict(name="Tab 4 Explain",
             purpose=r"Classify critical points of new functions and construct functions the second test cannot separate.",
             prompt="Build your answer, press Test, and compare it with the graph.",
             controls=["Challenge selector", "Answer builder", "Power builder", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"For $f(x) = 2x^3 - 9x^2 + 12x + 1$, enter both critical points, the value of $f''$ at each, and the verdict.",
         r"Accepted exactly when the rows, in either order, are $c = 1$, $f''(c) = -6$, local maximum, and $c = 2$, "
         r"$f''(c) = 6$, local minimum."),
        ("Boundary or misconception",
         r"For $g(x) = \frac{x^4 - 4x^3}{9}$, enter both critical points, $g''$ at each, what the second test says and the "
         r"final verdict.",
         r"Accepted exactly when the rows are $c = 0$, $g''(c) = 0$, test silent, neither, and $c = 3$, $g''(c) = 4$, test "
         r"says local minimum, local minimum."),
        ("Inverse or synthesis",
         r"Build two functions $s(x - 5)^m$ that both have $f'(5) = 0$ and $f''(5) = 0$, with a local maximum at $5$ for "
         r"card A and neither a maximum nor a minimum for card B.",
         r"Accepted exactly when card A has $s = -1$ and $m = 4$ or $6$, and card B has $m = 3$ or $5$ with either sign. With "
         r"$m = 2$ the value $f''(5) = 2s$ is shown against the requirement."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the student's filled ledger and last tested rows. It lists each case "
        r"with the signs of $f'$, the value of $f''(c)$ and both verdicts, then states: with $f'(c) = 0$, $f''(c) < 0$ "
        r"marks a local maximum and $f''(c) > 0$ a local minimum; $f''(c) = 0$ decides nothing, so return to the signs of "
        r"$f'$; where $f'(c)$ does not exist only the signs of $f'$ on the two sides can be used, with $f$ continuous at $c$. "
        r"Exit actions: Open sandbox (Experiment with the last case) and Next practice problem."),
    reset=(
        r"Undo reverses one offset move, case choice, ledger entry, field edit, builder step or Test, up to 30 steps; a "
        r"locked prediction cannot be undone. Reset opens a menu: Reset View returns the offset to $1$; Reset Phase clears "
        r"the current tab and is disabled in Predict once locked; New Case loads the next case in Experiment and Observe or "
        r"the next tier in Explain. Completed tiers stay done."),
    constraints=[
        r"Colour tokens: graph and rising slope cobalt #1D4ED8 (solid); falling slope and trial shapes magenta #BE185D "
        r"(dashed); critical point, flat tangent and corner ring amber #B45309; selected ledger row teal #0F766E; grid slate "
        r"#94A3B8. Every verdict is written in words beside a hill, valley or inflexion glyph.",
        r"The graph keeps equal units on both axes (1:1). At most 4 primary controls visible in any tab and at most 3 linked "
        r"representations. The canvas takes at least 65% of the viewport.",
    ] + COMMON,
    minutes=11,
)

# =====================================================================================================================
# T04  Open box laboratory
# =====================================================================================================================
T04 = tool(
    tid="M12-CH06-T04",
    name="Open Box Design Laboratory",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 6: Application of Derivatives",
    reference="section 6.4, pages 167 to 171",
    concept=r"A design quantity written as a function of one variable on the domain the object allows, and its greatest "
            r"value found where the derivative changes sign inside that domain.",
    category="Cat. 12: Interactive Laboratory",
    ui_pattern="UI 4: Mathematical Modelling Interface",
    objective=r"Optimize the volume of a box folded from a sheet by measuring trial boxes, building the volume function with "
              r"its domain, and rejecting any root of the derivative that gives no box.",
    experience=r"The student cuts and folds trial boxes and finds that more depth buys volume only up to a point, then sees "
               r"that a table of trials can only bracket the best cut. Building the formula and its domain, the student finds "
               r"the level point of the volume graph and learns why the second root of the derivative cannot be cut.",
    initial_screen=(
        r"Phase 1 (Problem) is open in light mode on a 1280 by 720 reference screen, with a tab bar Problem, Interaction, "
        r"Insight and the Undo and Reset buttons above. The stage is split 50/50. Left: a rectangular sheet $15$ cm by $7$ cm "
        r"drawn to true scale with equal units, a square of side $x = \frac{1}{2}$ cm dashed at each corner in amber "
        r"(#B45309), and under it the open box it folds into, drawn as a cobalt (#1D4ED8) oblique outline with its three "
        r"edge lengths and its volume $42$ cubic cm. Right: an empty log table with columns $x$ and $V$, room for six rows, "
        r"above a bare cut axis from $0$ to $8$ carrying the best-cut flag parked off the axis. A bottom control dock holds "
        r"the cut read-out and the Log and Lock buttons. No formula, no volume graph "
        r"and no domain marks are shown. Phase 2 opens after the flag is locked; Phase 3 opens after the domain of the first "
        r"sheet is fixed."),
    objects=[
        ("Cut handle", "draggable inner corner of one cut square",
         r"Side $x$ in steps of $0.25$ cm from $0.25$ to $0.25$ below half the shorter side of the sheet; all four corners "
         r"follow. Default $0.5$."),
        ("Log button", "outlined button",
         r"Adds the current $x$ and $V$ as a table row; six rows at most; a repeated $x$ is not added twice."),
        ("Best-cut flag", "draggable marker on the cut axis",
         r"Step $0.25$ cm over the same range as the cut. Off the axis on load."),
        ("Lock button", "solid primary button",
         r"Enabled with at least three logged rows and a placed flag. Commits the estimate."),
        ("Sheet chips", "three segmented presets",
         r"$15$ by $7$ cm (default), $27$ by $27$ cm, $40$ by $33$ cm. No free entry of sheet sizes."),
        ("Dimension tiles", "drag tiles onto the three edges of the box",
         r"Tiles $x$, $a - x$, $a - 2x$, $b - x$, $b - 2x$, where $a$ is the longer and $b$ the shorter side of the sheet; "
         r"each tile shows $a$ and $b$ as the numbers of the chosen sheet."),
        ("Domain markers", "two markers on the cut axis with open end rings",
         r"Step $0.5$ cm from $0$ to half the longer side. Unplaced on load."),
        ("Slope probe", "draggable point on the volume graph",
         r"$x$ in steps of $0.05$ inside the fixed domain, snapping to a zero of $V'$ within $0.1$."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3 of the Insight phase. Tier 1 selected first. A completed tier shows the word done."),
        ("Square side stepper", "stepper with numeric box",
         r"Odd whole side of a square sheet from $19$ to $39$ cm, step $2$, default $19$. Shown in tier 3 only."),
        ("Answer fields", "exact entry fields for cut and volume",
         r"The cut $x$ in all tiers and the volume in tiers 1 and 2. Integers, fractions and terminating decimals."),
        ("Test button", "solid primary button",
         r"Available in the Insight phase. Enabled when every visible field holds a value."),
    ],
    representations=["sheet with its corner cuts and the folded box, to scale",
                     "volume against cut, with logged trials, domain and slope probe",
                     "working panel: log table, then the built formula and its derivative"],
    actions=[
        r"drags the cut, logs trial boxes and places a flag at the believed best cut",
        r"drags dimension tiles onto the edges of the box",
        r"places the two ends of the domain",
        r"slides the probe along the volume graph to the level point and reads the slope on each side",
        r"commits a cut, a volume or a sheet size in a challenge and presses Test",
    ],
    behaviour=[
        r"The cut handle stops at $0.25$ cm and at $0.25$ cm below half the shorter side, with the note 'at the end value no "
        r"box is left'.",
        r"A tile dropped on a wrong edge stays there and the box is drawn with that length, so the mismatch with the true "
        r"sheet is visible; tiles can be moved again.",
        r"The volume graph is drawn only after all three edges carry tiles that give the true box and both domain markers "
        r"sit at the true ends, which fixes the domain. Logged trials then appear as dots on it.",
        r"A claimed range that is too long shows the sheet at a cut inside it that cannot be made, with a missing strip of "
        r"base; a range that is too short shows a box that can still be folded at a cut outside it.",
        r"The cut axis runs from $0$ to the first whole number at or beyond half the longer side of the sheet.",
        r"In Phase 3 the volume graph, the formula and every volume of the asked box stay hidden until Test is pressed.",
        r"Changing the sheet keeps each sheet's own log, tiles and markers.",
        r"Fields reject letters, empty values and division by $0$ with an amber dashed outline and the note 'Enter an exact "
        r"number'.",
    ],
    rules=[
        r"For a sheet $a$ by $b$ with cut $x$: base $a - 2x$ by $b - 2x$, height $x$, $V(x) = x(a - 2x)(b - 2x)$ with "
        r"$0 < x < \frac{b}{2}$ where $b \le a$.",
        r"$15$ by $7$: $V'(x) = (2x - 3)(6x - 35)$; the root $\frac{3}{2}$ lies in $\left(0, \frac{7}{2}\right)$ and gives "
        r"$V = 72$; the root $\frac{35}{6}$ lies outside. Default $x = \frac{1}{2}$ gives $V = 42$.",
        r"$27$ by $27$: $V'(x) = 3(2x - 9)(2x - 27)$; best cut $\frac{9}{2}$ with $V = 1458$; $\frac{27}{2}$ is the excluded end. $40$ by $33$: "
        r"$V'(x) = 4(x - 6)(3x - 55)$; best cut $6$ with $V = 3528$; $\frac{55}{3}$ lies outside $(0, 16.5)$.",
        r"At the accepted root $V'$ changes from positive to negative and it is the only critical point in the domain, so "
        r"the local maximum is the greatest value on the whole domain.",
        r"Edge cases: $x = 0$ gives a flat sheet and $x = \frac{b}{2}$ a box with no base width; both have $V = 0$ and are "
        r"drawn as open rings. $x > \frac{b}{2}$ gives a negative width and no box, even where the formula returns a number.",
        r"A flag is compared with the true best cut as a distance only; it is never marked right or wrong.",
        r"Acceptance is exact: fractions and terminating decimals equal to the stated value; no rounding tolerance.",
    ],
    visual_response=[
        (r"Drags the cut",
         r"The four corner squares grow or shrink and the box refolds in the same frame, with base lengths, height and volume "
         r"updating in tabular numerals. The box of the previous release stays as a faint dashed outline."),
        (r"Presses Log, then Lock",
         r"Each log adds a row and a tick on the cut axis. Lock freezes the flag as a dashed dark slate mark that stays "
         r"visible in Phase 2."),
        (r"Drops a dimension tile",
         r"The labelled edge is redrawn at the length of the tile. A true edge locks with a teal (#0F766E) outline; an edge "
         r"that does not fit the sheet shows the gap or overlap in amber hatching."),
        (r"Completes tiles and domain",
         r"Over 200 ms the volume curve is drawn in solid magenta (#BE185D) through the logged dots, ending in open rings, "
         r"and the formula appears in the working panel."),
        (r"Slides the probe",
         r"A tangent segment turns along the curve with its slope $V'(x)$ and the word rising or falling; at the zero it "
         r"snaps flat in amber and the box at that cut is shown beside the student's flagged box."),
        (r"Presses Test",
         r"The tool cuts and folds exactly the student's design, shows its volume against the greatest volume of the same "
         r"sheet as two bars, and marks the point on the volume curve with the slope there."),
    ],
    feedback=[
        (r"Parameter change: cut, sheet or probe",
         r"Immediate. Drawing, graph and panel update within 150 ms; the strip reads, for instance, 'a deeper box, a smaller "
         r"floor: the volume rose' or 'the volume fell'."),
        (r"Correct move: a true tile, a true domain end, the level point found",
         r"Immediate. Short consolidation: 'both cuts come out of this side' for a tile; 'beyond here the base has no "
         r"width' for a domain end; 'slope positive before, negative after: this is the greatest volume on the domain' for "
         r"the level point."),
        (r"Incorrect move: a design that is not the best",
         r"Delayed until Test. The student's box is built and the slope at that cut is shown: 'The volume is still rising "
         r"here; a slightly deeper box holds more', or the matching sentence for falling. The word wrong is never used."),
        (r"Invalid build: a cut outside the domain",
         r"The two cuts along the shorter side overlap in amber hatching and the strip shows the negative width; the volume "
         r"cell reads 'no box'."),
        (r"Relationship reached: level point found on two sheets",
         r"The strip asks: 'On each sheet, where did the other root of $V'(x) = 0$ lie, and what box would it ask for?'"),
        (r"Stuck: two failed Tests on a tier, or 45 s without a change in Phase 2 or 3",
         r"The hint ladder is offered one tier at a time. In Phase 1 no hint about the best cut is offered."),
        (r"Pattern discovered: the level point found on all three sheets",
         r"'On every sheet the best cut lay below a quarter of the shorter side. Is that forced? Predict what a very long, "
         r"narrow sheet would do, and look for a reason in the formula.'"),
        (r"Challenge completed",
         r"An insight card gives the number of attempts, the domain, the accepted root and the signs of $V'$ on both sides. "
         r"Then an edge case: after tier 1, the volume as the cut nears each end of the domain; after tier 2, the width that "
         r"the rejected root asks for; after tier 3, the side stepped once more with the best box redrawn."),
    ],
    hints=[
        r"Tier 1, visual spotlight: one 200 ms pulse. In Phase 2, the shorter side of the sheet; in tiers 1 and 2, the "
        r"domain on the cut axis; in tier 3, the base edge of the box.",
        r"Tier 2, conceptual nudge. 'How many cuts come out of each side of the sheet?' Challenge: 'What is the slope of "
        r"the volume graph at its highest point, and which of its zeros can be cut?' Tier 3: 'If the side of the sheet is a "
        r"letter, how do the best cut and the greatest volume depend on it?'",
        r"Tier 3, worked micro-step. Phase 2: the length of one base side is written from the sheet and the student writes "
        r"the rest. Tiers 1 and 2: $V(x)$ is written for that sheet and the student differentiates. Tier 3: $V(x) = x(a - 2x)^2$ "
        r"is written and the student differentiates, finds the cut in terms of $a$ and sets the volume.",
    ],
    flow="Problem -> Interaction -> Mathematical Insight",
    phases=[
        dict(name="Phase 1 Problem",
             purpose=r"Hunt for the best box by trial and commit to an estimate before any formula appears.",
             prompt="Log trial boxes, flag the cut you believe is best, then lock.",
             controls=["Cut handle", "Log button", "Best-cut flag", "Lock button"], feedback="immediate"),
        dict(name="Phase 2 Interaction",
             purpose=r"Build the volume function with its domain and find the level point of its graph.",
             prompt="Label the box, mark its domain, then find the level point.",
             controls=["Sheet chips", "Dimension tiles", "Domain markers", "Slope probe"], feedback="immediate"),
        dict(name="Phase 3 Insight",
             purpose=r"Apply the method to new sheets, reject an impossible root and design a sheet backwards.",
             prompt="Commit a design, press Test, and compare the box it builds.",
             controls=["Challenge selector", "Square side stepper", "Answer fields", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"From a square sheet of side $36$ cm, enter the cut that gives the box of greatest volume, and that volume.",
         r"Accepted exactly when the cut is $6$ cm and the volume is $3456$ cubic cm."),
        ("Boundary or misconception",
         r"A sheet $21$ cm by $16$ cm gives $V'(x) = 4(x - 3)(3x - 28)$. Enter the cut that gives the greatest volume, and "
         r"that volume.",
         r"Accepted exactly when the cut is $3$ cm and the volume is $450$ cubic cm. The entry $\frac{28}{3}$ is answered by "
         r"attempting the cut: two cuts need more than $16$ cm, and the width $16 - 2x = -\frac{8}{3}$ is shown."),
        ("Inverse or synthesis",
         r"Choose the side of a square sheet whose largest open box holds exactly $686$ cubic cm, and enter the cut that "
         r"makes that box.",
         r"Accepted exactly when the side is $21$ cm and the cut is $\frac{7}{2}$ cm. Another side shows the greatest volume "
         r"of its own best box beside $686$; the right side with another cut shows the smaller box that cut makes."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the last sheet the student solved: the sheet, the function $V(x)$, its "
        r"domain, the roots of $V'(x) = 0$ with the rejected one struck through and its reason, the signs of $V'$ on both "
        r"sides of the accepted one, and the answer in a sentence with units. It places the locked trial estimate beside the "
        r"calculated cut. Exit actions: Open sandbox (Interaction with the three preset sheets) and Next practice problem."),
    reset=(
        r"Undo reverses one cut release, log row, flag move, tile drop, marker move, probe release, field edit or Test, up "
        r"to 30 steps; the locked estimate cannot be undone. Reset opens a menu: Reset View clears hatching and comparison "
        r"bars; Reset Phase clears the current phase (the locked estimate is kept); New Case loads the next sheet in Phase 2 "
        r"or the next tier in Phase 3 and is disabled in Phase 1. Completed tiers stay done."),
    constraints=[
        r"Colour tokens: sheet and box cobalt #1D4ED8; volume curve magenta #BE185D (solid, open end rings); true edge locks "
        r"teal #0F766E (double line); cut squares, level point and impossible cuts amber #B45309 (dashed or hatched); grid "
        r"slate #94A3B8. Every state also carries a label or a pattern.",
        r"Sheet and box are drawn with equal units (1:1) as flat 2D technical drawings, the box in oblique outline without "
        r"shading. The volume graph plots two different units, so each axis carries its own labelled scale.",
        r"At most 4 primary controls visible in any phase and at most 3 linked representations. The stage takes at least 65% "
        r"of the viewport.",
    ] + COMMON,
    minutes=14,
)

# =====================================================================================================================
# T05  Interval end points and absolute extreme values
# =====================================================================================================================
T05 = tool(
    tid="M12-CH06-T05",
    name="Interval Ends and Extreme Values",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 6: Application of Derivatives",
    reference="section 6.4.1, pages 171 to 173",
    concept=r"How the greatest and least values of one continuous function depend on the interval chosen: where they are "
            r"taken, and when an open end leaves a value approached but never taken.",
    category="Cat. 3: Parameter Manipulation Tool",
    ui_pattern="UI 7: Challenge-Based Problem-Solving Interface",
    objective=r"Construct intervals that move the greatest and least values of a fixed function between end points and "
              r"interior critical points, or that make one of them disappear.",
    experience=r"The formula never changes, yet moving or opening an end of the interval moves the greatest and least values "
               r"or removes one of them altogether. The student finds that on every closed interval tried both values are "
               r"taken, and that they can only be found at a few special places.",
    initial_screen=(
        r"Tab 1 (Construct) is open in light mode on a 1280 by 720 reference screen, with a tab bar Construct, Test, Compare, "
        r"Refine and the Undo and Reset buttons above. The left 65% shows the curve $P(x) = 2x^3 - 3x^2 - 12x + 6$ on a frame "
        r"$-3 \le x \le 4$, $-42 \le y \le 42$: the whole curve thin and dashed in dark slate (#334155), the part over "
        r"$[0, 1]$ solid cobalt (#1D4ED8), with filled end dots and two light curtains outside the interval. A target card "
        r"above the canvas carries the zero slope prediction, nothing chosen. The right rail holds the candidate table and the "
        r"verdict strip, both covered until the prediction is locked. The input dock below holds the end handles, the two end "
        r"type switches set to closed and the curve chips with $P$ selected."),
    objects=[
        ("End handles", "two draggable end points $a$ and $b$ on the horizontal axis",
         r"Steps of $0.5$ with $a < b$; range $-3$ to $4$ for $P$, $-2$ to $4$ for $K$ and $-5$ to $2$ for $Q$. Defaults $a = 0$, "
         r"$b = 1$."),
        ("End type switches", "two toggles, one for each end",
         r"closed (filled dot, square bracket) or open (hollow ring, round bracket). Default closed."),
        ("Curve chips", "two segmented presets",
         r"$P(x) = 2x^3 - 3x^2 - 12x + 6$ (default) and $K(x) = 2|x - 1| - x$, shown on $-2 \le x \le 4$, $-2 \le y \le 9$. "
         r"The Refine tab has no chips: it loads a new curve $Q(x) = 2x^3 + 9x^2 - 5$, shown on $-5 \le x \le 2$, "
         r"$-35 \le y \le 50$ and offered nowhere earlier."),
        ("Zero slope prediction", "two-way choice",
         r"'On a closed interval the greatest value must be at a point where the slope is zero', true or false. Nothing "
         r"selected on load; the first tap locks it. Shown in Construct."),
        ("Extreme flags", "two flags, greatest and least",
         r"Each is dropped on a point of the highlighted curve, snapping to end points and half units, or into a tray marked "
         r"'no such value'."),
        ("Pin button", "outlined button",
         r"Keeps the present interval and its verdict strip as a ghost beside the live one; one pin at a time."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3 of the Refine tab. Tier 1 selected first. A completed tier shows the word done."),
        ("Test button", "solid primary button",
         r"In Test it needs both flags placed; in Refine it is always enabled. The attempt count of the tier stands beside "
         r"it."),
    ],
    representations=["curve with the chosen interval and its two curtains",
                     "candidate table of end points and interior critical points",
                     "verdict strip: greatest value, least value and where each is taken"],
    actions=[
        r"answers the question about a zero slope and locks the choice",
        r"drags the two ends of the interval and watches the candidates and verdicts change",
        r"opens and closes each end",
        r"plants flags where the greatest and least values are expected and presses Test",
        r"pins an interval and compares it with a changed one",
        r"constructs an interval meeting a stated condition and presses Test",
    ],
    behaviour=[
        r"Handles snap to multiples of $0.5$ and keep at least $0.5$ between them. Dragging one onto the other stops it.",
        r"Until the zero slope prediction is locked, the ends and switches are fixed and the candidate table, verdict strip "
        r"and level lines are covered.",
        r"In Test and Refine the target card above the canvas states the aim of the tab or tier.",
        r"A critical point appears as a row of the table only while it lies strictly between $a$ and $b$. When an end "
        r"reaches it, the row becomes that end point's row.",
        r"In Test and Refine the table, the verdict strip and the two level lines are hidden until Test is pressed; moving a "
        r"handle or switching an end hides them again.",
        r"Switching the curve resets the ends to $[0, 1]$, closed, and clears flags and pin. Opening Refine loads $Q$ in the "
        r"same way, and leaving it restores the curve and interval held before.",
        r"A flag dropped outside the highlighted part returns to the tray with the note 'that point is not in the interval'; "
        r"a flag cannot rest on an open end ring.",
    ],
    rules=[
        r"$P'(x) = 6(x - 2)(x + 1)$. Exact values: $P(-3) = -39$, $P\left(-\frac{5}{2}\right) = -14$, $P(-1) = 13$, "
        r"$P(0) = 6$, $P(1) = -7$, $P(2) = -14$, $P\left(\frac{7}{2}\right) = 13$, $P(4) = 38$.",
        r"$Q'(x) = 6x(x + 3)$. Exact values: $Q(-5) = -30$, $Q\left(-\frac{9}{2}\right) = -5$, $Q(-3) = 22$, $Q(0) = -5$, "
        r"$Q\left(\frac{3}{2}\right) = 22$, $Q(2) = 47$.",
        r"$K(x) = 2 - 3x$ for $x \le 1$ and $x - 2$ for $x \ge 1$; $K'(1)$ does not exist; $K(-2) = 8$, $K(1) = -1$, "
        r"$K(4) = 2$.",
        r"Candidates: the ends $a$ and $b$ and every critical point with $a < c < b$. Let $M$ be the greatest candidate value. "
        r"The greatest value exists exactly when $M$ is taken at an interior critical point or at a closed end; every point "
        r"that takes it is listed. The least value is treated the same way.",
        r"If $M$ belongs only to an open end, the strip reads 'no greatest value: the values approach $M$ and never reach "
        r"it'. Both values can be missing at once, for instance on $(-1, 2)$ for $P$.",
        r"The same value may be taken at two places: on $\left[-\frac{5}{2}, \frac{7}{2}\right]$ the greatest value $13$ is "
        r"taken at $-1$ and $\frac{7}{2}$ and the least value $-14$ at $-\frac{5}{2}$ and $2$. A flag on any one of the places "
        r"that take the value is accepted.",
        r"A critical point that is itself an end of the interval is not interior; if that end is open its value is not taken "
        r"there.",
        r"Zero slope prediction: false. On $[0, 1]$ closed the greatest value $6$ is at $x = 0$, where $P'(0) = -12$.",
        r"All values are exact fractions on the half-unit grid; ties are decided exactly.",
    ],
    visual_response=[
        (r"Locks the zero slope prediction",
         r"The covers slide off in 200 ms; the row of the greatest value is outlined amber and the slope there, "
         r"$P'(0) = -12$, is written beside the student's choice."),
        (r"Drags an end",
         r"The highlighted curve grows or shrinks, the candidate rows update, and an amber (#B45309) level line with the "
         r"label greatest and a teal (#0F766E) dashed level line with the label least move to the new values, the previous "
         r"lines staying faint until the next release."),
        (r"Opens an end",
         r"The dot becomes a hollow ring. If that end held the greatest or least value alone, its level line turns dotted "
         r"with the words 'approached, not taken'."),
        (r"Passes a critical point",
         r"A row for it slides into the table over 200 ms and a flat tangent or a corner ring is marked on the curve."),
        (r"Presses Pin, then changes the interval",
         r"The pinned interval stays as a dark slate ghost with its own verdict line under the live one, and entries that "
         r"differ are underlined."),
        (r"Presses Test",
         r"The true level lines appear with the student's flags kept in place. A flag below the greatest level or above the "
         r"least level gets a vertical gap marker with the point that beats it."),
        (r"Presses Test in Refine",
         r"The verdict strip appears and each condition of the tier is listed with a tick and the word met, or an amber "
         r"outline with the value or point that breaks it."),
    ],
    feedback=[
        (r"Parameter change: an end or its type",
         r"Immediate in Construct and Compare. Table and verdicts update within 150 ms; the strip names what moved, for "
         r"instance 'the greatest value is now taken at an end'."),
        (r"Correct move: flags at the true places, or a tier condition met",
         r"Delayed until Test. 'Greatest and least confirmed' with the two points and whether each is an end or a critical "
         r"point."),
        (r"Incorrect move: a misplaced flag, or an interval that misses the condition",
         r"Delayed until Test. The beating point is shown: 'At this end the function is higher than at your flag', or the "
         r"unmet condition with the student's own verdict strip. The word wrong is never used."),
        (r"Invalid build: a flag on an open end or outside the interval",
         r"The flag returns to the tray with the reason; if no point takes the value, the tray 'no such value' pulses once."),
        (r"Relationship reached: five different closed intervals explored",
         r"The strip asks, without answering: 'Was either value ever missing on a closed interval? At what kinds of point "
         r"did you find them?'"),
        (r"Stuck: two failed Tests on a tier, or 45 s without a change in Refine",
         r"The hint ladder is offered one tier at a time. In the other tabs it opens only on request."),
        (r"Pattern discovered: an open end that removed a value, and another open end that removed none",
         r"'Opening an end cost a value once and not the other time. What decides it? Predict, then look for an interval with "
         r"both ends open that still takes both values.'"),
        (r"Challenge completed",
         r"An insight card gives the number of attempts, the interval and the kind of point at which each value is taken or "
         r"approached. Then an edge case: after tier 1, open the end that holds the least value; after tier 2, move the open "
         r"end past a turning point; after tier 3, open both ends and predict whether the two values survive."),
    ],
    hints=[
        r"Tier 1, visual spotlight: one 200 ms pulse. In Test, the two ends; in tier 1, the flat places of the curve; in "
        r"tier 2, the two end type switches; in tier 3, the whole dashed curve.",
        r"Tier 2, conceptual nudge. 'Which points could possibly be highest on this stretch?' Tier 2 challenge: 'What "
        r"happens to a value that belongs only to a point you leave out?' Tier 3: 'Where else does the curve return to the "
        r"height of its hill, and to the depth of its valley?'",
        r"Tier 3, worked micro-step. Tier 1: one end is placed to the left of the hill and the student places the other. "
        r"Tier 2: the end of the student's interval with the lower value is opened and the student checks whether the least "
        r"value is still taken somewhere. Tier "
        r"3: the equation $Q(x) = 22$ is written as $(x + 3)^2(2x - 3) = 0$ and the student uses it and treats the least "
        r"value alike.",
    ],
    flow="Construct -> Test -> Compare -> Refine",
    phases=[
        dict(name="Tab 1 Construct",
             purpose=r"Change the interval of a fixed function and see where its greatest and least values go.",
             prompt="Answer the question, then move or open the ends.",
             controls=["Zero slope prediction", "End handles", "End type switches", "Curve chips"], feedback="immediate"),
        dict(name="Tab 2 Test",
             purpose=r"Predict where the two values are taken before the table is shown.",
             prompt="Set an interval, plant both flags, then press Test.",
             controls=["End handles", "Extreme flags", "Test button"], feedback="delayed"),
        dict(name="Tab 3 Compare",
             purpose=r"Set a closed interval beside a changed one and read what an end contributes.",
             prompt="Pin an interval, change one end, and compare both verdicts.",
             controls=["End handles", "End type switches", "Pin button"], feedback="immediate"),
        dict(name="Tab 4 Refine",
             purpose=r"Construct intervals that meet stated conditions on the greatest and least values.",
             prompt="Build the interval the tier asks for, then press Test.",
             controls=["Challenge selector", "End handles", "End type switches", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"For $Q$, build a closed interval whose greatest value is taken at an interior point while its least value is "
         r"taken only at end points.",
         r"Both ends closed. Accepted exactly when $a < -3 < b \le \frac{3}{2}$ and, in addition, $b \le 0$ or $a = -5$; on "
         r"the half-unit grid these are the intervals that meet both conditions."),
        ("Boundary or misconception",
         r"For $Q$, build an interval that has a greatest value but no least value.",
         r"Accepted exactly when the verdict strip shows a greatest value that is taken and a least value that is only "
         r"approached. Many intervals qualify, for instance an open left end at $-\frac{9}{2}$ with a closed right end at "
         r"$-3$. A closed interval is shown with both values taken."),
        ("Inverse or synthesis",
         r"For $Q$, build the closed interval on which the greatest value and the least value are each taken at exactly two "
         r"points.",
         r"Both ends closed. Accepted exactly when $a = -\frac{9}{2}$ and $b = \frac{3}{2}$."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the closed intervals the student explored: a table of each interval "
        r"with its greatest and least values and the kind of point at which each was taken. It states that on every closed "
        r"interval tried both values were taken, each at an end point or at an interior point where the slope is zero or "
        r"does not exist, and that on an interval with an open end a value may be only approached. Exit actions: Open "
        r"sandbox (Construct with curve $K$) and Next practice problem."),
    reset=(
        r"Undo reverses one handle release, switch, flag drop, pin or Test, up to 30 steps. Reset opens a menu: Reset View "
        r"removes pin, ghosts and gap markers; Reset Phase returns the tab to $[0, 1]$ closed on the current curve; New Case "
        r"switches the curve in Construct, Test and Compare, or loads the next tier in Refine. The locked prediction, explored "
        r"intervals and completed tiers are kept."),
    constraints=[
        r"Colour tokens: chosen part of the curve cobalt #1D4ED8 (solid), rest of the curve and pinned ghost dark slate "
        r"#334155 (dashed); greatest level and flag amber #B45309 (solid line); least level and flag teal #0F766E (dashed "
        r"line); a student's unconfirmed flag outlined magenta #BE185D; grid slate #94A3B8. Open and closed ends differ by "
        r"ring or dot and by bracket shape.",
        r"The two axes carry independent labelled scales, because the values of $P$ and $Q$ span about eleven times the width "
        r"of their frames; only heights are compared, never angles.",
        r"At most 4 primary controls visible in any tab and at most 3 linked representations. The canvas takes at least 65% "
        r"of the viewport.",
    ] + COMMON,
    minutes=10,
)

# =====================================================================================================================
# T06  Vessel shape and level speed
# =====================================================================================================================
T06 = tool(
    tid="M12-CH06-T06",
    name="Vessel Shape and Level Speed",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 6: Application of Derivatives",
    reference="section 6.2, pages 150 to 151",
    concept=r"How the shape of a vessel fixes the speed of its water level under a steady inflow: $\frac{dV}{dh}$ is the area "
            r"of the water surface, so $\frac{dh}{dt} = \frac{dV/dt}{dV/dh}$.",
    category="Cat. 2: Mathematical Construction Environment",
    ui_pattern="UI 2: Geometry Construction Interface",
    objective=r"Construct the walls of a vessel that make its water level move in a required way under a steady inflow, and "
              r"justify the shape from the area of the water surface at each depth.",
    experience=r"The student commits to a level graph for a steady pour, then reshapes the walls and sees the level hurry "
               r"through narrow parts and crawl through wide ones. Slicing thinner and thinner layers shows that the volume "
               r"gained per unit of depth closes in on the area of the water surface, which turns the steady inflow into the "
               r"level speed at any depth.",
    initial_screen=(
        r"Tab 1 (Predict) is open in light mode on a 1280 by 720 reference screen, with a tab bar Predict, Experiment, "
        r"Observe, Explain and the Undo and Reset buttons above. An edge-to-edge canvas takes 75% of the width. Left on it: "
        r"the upright section of an empty round vessel $12$ cm tall, drawn to true scale with equal units, with straight "
        r"walls through the radii $5, 2, 2, 5$ cm at heights $0, 4, 8, 12$ cm, and an inlet above it labelled "
        r"$\frac{dV}{dt} = 4\pi$ cubic cm per s. Right of it: axes with $t$ from $0$ to $30$ s and $h$ from $0$ to $12$ cm "
        r"and no curve. A slim bar at the bottom holds three sketch chips, none selected, each a small unlabelled shape: a "
        r"straight line; a graph that starts gently, runs steep and straight, then turns gentle; a graph that starts steep, "
        r"runs gentle and straight, then turns steep. The Lock button is disabled. The invariant card at the right edge is "
        r"closed and no rate is shown. Tabs 2 to 4 open after the lock."),
    objects=[
        ("Sketch chips", "three selectable graph thumbnails",
         r"Straight; gentle, steep, gentle; steep, gentle, steep. Nothing selected on load. Shown in Predict only."),
        ("Lock button", "solid primary button",
         r"Enabled once a thumbnail is chosen. Locks it and reveals the true level graph of the starting vessel."),
        ("Radius handles", "four draggable rim points",
         r"The radii $r_0, r_1, r_2, r_3$ at heights $0, 4, 8, 12$ cm, each from $1$ to $6$ cm in steps of $0.5$; the walls "
         r"between neighbouring heights are straight and the mirror side follows. A tap on a radius label opens a typed "
         r"value entry. Default $5, 2, 2, 5$."),
        ("Water surface", "draggable water line with a play and pause button",
         r"Depth $h$ from $0$ to $12$ cm in steps of $0.5$ by dragging, default $0$. Play pours at the model rate from the "
         r"present depth and pause stops it at the nearest half centimetre; it never starts by itself."),
        ("Inflow switch", "two-way segmented choice",
         r"$\frac{dV}{dt} = 4\pi$ or $8\pi$ cubic cm per s, default $4\pi$."),
        ("Shape chips", "four segmented presets",
         r"Cylinder $4, 4, 4, 4$; Waisted $5, 2, 2, 5$ (default); Barrel $2, 5, 5, 2$; Flaring $1, 2, 4, 6$."),
        ("Layer chips", "three segmented thicknesses",
         r"$\Delta h = 1$, $0.5$ or $0.1$ cm. A layer of that thickness is shaded just above the water surface, or just below "
         r"it if the layer would pass the rim. Default $1$."),
        ("Pin button", "outlined button",
         r"Pins the present depth on the graph and in the invariant card. At most three pins."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3 of the Explain tab. Tier 1 selected first. A completed tier shows the word done."),
        ("Answer fields", "three exact entry fields",
         r"Shown in tier 1: surface radius, $\frac{dV}{dh}$ and $\frac{dh}{dt}$. They accept integers, fractions, "
         r"terminating decimals and the symbol $\pi$."),
        ("Test button", "solid primary button",
         r"Available in Explain. Enabled in tier 1 when all three fields hold a value, in tiers 2 and 3 at any time."),
    ],
    representations=["upright section of the vessel with its water, to scale",
                     "graph of the level against time",
                     "invariant card: surface radius, surface area, inflow and level speed"],
    actions=[
        r"chooses a level graph for a steady pour and locks it",
        r"drags the rim points to reshape the walls and drags or pours the water surface",
        r"shades thinner layers above the surface and pins three depths",
        r"enters the rates at an instant, or builds a vessel to order, and presses Test",
    ],
    behaviour=[
        r"Before the lock the walls and the water are fixed. After it the true graph is drawn at once beside the chosen "
        r"thumbnail, which stays on screen.",
        r"A rim point stops at radius $1$ and at radius $6$, with the note 'the vessel keeps an open water surface'. Changing "
        r"a radius keeps the depth and leaves the previous walls and graph as dashed dark slate ghosts until the next change.",
        r"The time axis runs to the full filling time of the present vessel, written at its end; the ghost uses the same "
        r"scale. At $h = 12$ pouring stops with the note 'vessel full'.",
        r"A fourth pin is refused with the note 'three pins are enough here'. Pins are cleared when a wall or the inflow "
        r"changes.",
        r"Fields reject letters other than $\pi$, division by $0$ and empty values: the field keeps focus with an amber "
        r"dashed outline and the note 'Enter an exact number'. No attempt is counted.",
        r"In Explain the invariant card and the level graph of the asked or built vessel stay hidden until Test is pressed, "
        r"and no radius is written on a water surface; tier 2 starts from the Cylinder and tier 3 shows only the target "
        r"graph beside the Cylinder.",
        r"In tier 1 the walls are fixed and the water stands at the asked depth. Two of its radii lie beyond the range of "
        r"the rim points, so that vessel cannot be rebuilt in an earlier tab. Tier 2 is poured at $4\pi$ and tier 3 at "
        r"$12\pi$ cubic cm per s; in tier 3 the time axis runs to the longer of the two filling times.",
    ],
    rules=[
        r"In the band $4k \le h \le 4k + 4$, $k = 0, 1, 2$, the surface radius is $r(h) = r_k + (r_{k+1} - r_k)\frac{h - 4k}{4}$.",
        r"The water held in that band up to depth $h$ is $\frac{\pi (h - 4k)}{3}\left(r_k^2 + r_k r + r^2\right)$ with "
        r"$r = r(h)$; $V(h)$ adds the full bands below. Its derivative is $\frac{dV}{dh} = \pi r(h)^2$, the area of the water "
        r"surface, at every depth including $h = 4$ and $h = 8$, because $r$ is continuous there.",
        r"With a steady inflow $Q = \frac{dV}{dt}$: $t = \frac{V(h)}{Q}$ and $\frac{dh}{dt} = \frac{Q}{\pi r(h)^2}$.",
        r"Starting vessel with $Q = 4\pi$: the three bands fill in $13$, $4$ and $13$ s; the level speed is $\frac{4}{25}$ cm "
        r"per s at the base and at the rim, $\frac{16}{49}$ at $h = 2$ and $1$ along the waist. The correct thumbnail is "
        r"gentle, steep, gentle.",
        r"Layers on the starting vessel at $h = 2$: $\frac{\Delta V}{\Delta h} = \frac{157\pi}{16}$, $\frac{703\pi}{64}$ and "
        r"$\frac{19183\pi}{1600}$ for $\Delta h = 1$, $0.5$, $0.1$, closing in on $\frac{49\pi}{4}$.",
        r"Edge cases: the radius is never below $1$, so $\frac{dV}{dh} \ge \pi$ and $\frac{dh}{dt}$ is always finite. At "
        r"$h = 4$ and $h = 8$ the graph of $h$ against $t$ has no corner, though its bending may change suddenly. After the "
        r"vessel is full no level speed is defined.",
        r"All acceptance is exact arithmetic with fractions and $\pi$; no rounded decimal is accepted.",
    ],
    visual_response=[
        (r"Presses Lock",
         r"The true graph is drawn in solid magenta (#BE185D) with dotted time marks where the water passes $h = 4$ and "
         r"$h = 8$; the chosen thumbnail is set beside it with the words same shape or different shape."),
        (r"Drags a rim point",
         r"The wall redraws in solid cobalt (#1D4ED8) over its dashed ghost, and the graph redraws with its new filling "
         r"time."),
        (r"Drags or pours the water",
         r"A dot rides the graph with a short tangent segment; the card updates the surface radius, the surface area, the "
         r"inflow and $\frac{dh}{dt}$, and the surface line is labelled with its radius."),
        (r"Selects a layer thickness",
         r"The layer is shaded teal (#0F766E) and the card writes $\frac{\Delta V}{\Delta h}$ beside the surface area; "
         r"values from thicker layers stay as faint rows above."),
        (r"Pins a depth",
         r"A numbered ring stays on wall and graph, and a row holds its radius, area and level speed."),
        (r"Presses Test",
         r"The student's vessel is poured: its graph is drawn, the level speeds at the asked depths are written on it, and "
         r"in tier 3 the target graph stays on the same axes with any gap marked in amber (#B45309) dashes."),
    ],
    feedback=[
        (r"Parameter change: a wall, the depth, the inflow or the layer",
         r"Immediate. Vessel, graph and card update within 150 ms with ghosts kept; the strip reads, for instance, 'wider "
         r"surface here, slower level' or 'the same walls, twice the inflow, half the time'."),
        (r"Correct move: a thinner layer, or a tier met",
         r"The layer value moves closer to the surface area and the two bars nearly align: 'a thin layer is almost a flat "
         r"disc of the surface area'."),
        (r"Incorrect move: a thumbnail or a built vessel that misses",
         r"The student's choice stays beside the true graph. For the thumbnail that is steep at both ends: 'Your sketch rises "
         r"fastest here, but here the surface is at its widest.' For the straight one: 'Your sketch rises at one speed, but "
         r"the surface changes its width.' In Explain feedback is delayed until Test and the level speeds that were asked "
         r"are written. The word wrong is never used."),
        (r"Invalid build: a rim point pushed past a limit, or an entry that is not exact",
         r"Gentle resistance: the point stays at the limit with the amber dashed outline and the condition in one line."),
        (r"Relationship reached: three pins at different radii",
         r"The three rows light up and the strip asks: 'Which two columns combine to the same number in every row?'"),
        (r"Pattern discovered: under one inflow, two different vessels move the level equally fast where equally wide",
         r"'The water below was different, the speed was not. Will this always happen? Keep the inflow fixed and try to build "
         r"two vessels that break it.'"),
        (r"Stuck: two failed Tests on a tier, or 45 s without a change in Explain",
         r"The hint ladder is offered one tier at a time. Elsewhere it opens only on request."),
        (r"Challenge completed",
         r"An insight card gives the number of attempts and the invariant with the student's numbers, "
         r"$\frac{dV}{dh}\cdot\frac{dh}{dt} = \frac{dV}{dt}$. Then an edge case: after tier 1, double the inflow and predict "
         r"the new level speed; after tier 2, try to find a second vessel; after tier 3, the sandbox with the built vessel."),
    ],
    hints=[
        r"Tier 1, visual spotlight: one 200 ms pulse. In Experiment and Observe, the water surface line; in tier 1, the wall "
        r"band that holds the water surface; in tier 2, the walls at the three named depths; in tier 3, the two straight "
        r"parts of the target graph.",
        r"Tier 2, conceptual nudge. 'To raise the level by one small step, which part of the vessel has to be filled?' Tier 2 "
        r"challenge: 'If the level moves four times as fast, how do the two surface areas compare?' Tier 3: 'What does the "
        r"slope of a straight part tell you about the surface there?'",
        r"Tier 3, worked micro-step. Tier 1: the radius at depth $2$ is written as the mean of the two radii around it and "
        r"the student goes on. Tier 2: the line $\frac{r(2)^2}{r(6)^2} = 4$ is written and the student turns it into radii. "
        r"Tier 3: the first slope is read as $\frac{4}{3}$ cm per s and the student finds that radius.",
    ],
    flow="Predict -> Experiment -> Observe -> Explain",
    phases=[
        dict(name="Tab 1 Predict",
             purpose=r"Commit to the shape of the level graph of one vessel under a steady inflow.",
             prompt="Choose the graph a steady pour will give, then lock it.",
             controls=["Sketch chips", "Lock button"], feedback="immediate"),
        dict(name="Tab 2 Experiment",
             purpose=r"Reshape the walls and watch what the level speed responds to.",
             prompt="Drag the walls, pour the water, and compare fast and slow parts.",
             controls=["Radius handles", "Water surface", "Inflow switch", "Shape chips"], feedback="immediate"),
        dict(name="Tab 3 Observe",
             purpose=r"Link the volume gained per unit of depth with the surface area and the level speed.",
             prompt="Thin the layer, then pin three depths and compare the rows.",
             controls=["Water surface", "Layer chips", "Pin button"], feedback="immediate"),
        dict(name="Tab 4 Explain",
             purpose=r"Compute a level speed and build vessels that move the level as required.",
             prompt="Commit your values or your vessel, then press Test.",
             controls=["Challenge selector", "Radius handles", "Answer fields", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"A vessel with radii $3, 7, 7, 3$ cm at heights $0, 4, 8, 12$ cm fills at $12\pi$ cubic cm per s. When the water "
         r"is $2$ cm deep, enter the surface radius, $\frac{dV}{dh}$ and $\frac{dh}{dt}$.",
         r"Accepted exactly when the entries are $5$, $25\pi$ and $\frac{12}{25}$. Each field is marked separately, and the "
         r"third is compared with the inflow divided by the student's second."),
        ("Boundary or misconception",
         r"Build a vessel whose level rises equally fast at depths $2$ cm and $10$ cm, and four times as fast as that at "
         r"depth $6$ cm.",
         r"Accepted exactly when $r_0 + r_1 = r_2 + r_3$ and $r_0 + r_1 = 2(r_1 + r_2)$, for instance $6, 2, 2, 6$; eleven "
         r"sets on the half unit grid qualify. Any other vessel is poured and its three level speeds are written with their "
         r"ratios; for $6, 1, 1, 6$ the level at depth $6$ is shown to move $\frac{49}{4}$ times as fast as at depth $2$, "
         r"because the speed goes with the square of the radius."),
        ("Inverse or synthesis",
         r"With inflow $12\pi$, a target graph rises straight from $(0, 0)$ to $(3, 4)$, curves on to $(10, 8)$ and then runs "
         r"straight to $(22, 12)$, the points written as time and depth. Build the vessel.",
         r"Accepted exactly when the radii are $3, 3, 6, 6$. Any other vessel is poured on the same axes and the first depth "
         r"at which its graph leaves the target is marked."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the last vessel tested or poured: its section, its level graph, and "
        r"at one pinned depth the line $\frac{dh}{dt} = \frac{dV/dt}{\pi r^2}$ with the student's numbers. It states that "
        r"$\frac{dV}{dh}$ is the area of the water surface, so under a steady inflow the level is slow where the vessel is "
        r"wide and fast where it is narrow, whatever lies below. Exit actions: Open sandbox (Experiment with the last "
        r"vessel) and Next practice problem."),
    reset=(
        r"Undo reverses one handle release, water drag or pour, chip choice, pin, field edit or Test, up to 30 steps; a "
        r"locked thumbnail cannot be undone. Reset opens a menu: Reset View removes ghosts, layers and pins; Reset Phase "
        r"returns the tab to its load state and keeps the lock; New Case steps to the next shape chip in Experiment and "
        r"Observe or the next tier in Explain, and is disabled in Predict. Completed tiers stay done."),
    constraints=[
        r"Colour tokens: walls and water cobalt #1D4ED8 (solid, water tinted); level graph magenta #BE185D (solid, thumbnail "
        r"dotted); layers and pins teal #0F766E (numbered); limits and gaps from a target amber #B45309 (dashed); ghosts "
        r"dark slate #334155 (dashed). Each state also carries a number or a word.",
        r"A flat 2D section is used, since the vessel is round about its axis; it is drawn with equal units (1:1). The graph "
        r"plots two different units, so each axis carries its own labelled scale. At most 4 primary controls visible in any "
        r"tab and at most 3 linked representations. The canvas takes at least 65% of the viewport.",
    ] + COMMON,
    minutes=11,
)

# =====================================================================================================================
# T07  Rewriting a derivative until its sign shows
# =====================================================================================================================
T07 = tool(
    tid="M12-CH06-T07",
    name="Rewrite Until the Sign Shows",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 6: Application of Derivatives",
    reference="section 6.3, pages 156 to 158",
    concept=r"Deciding the sign of an unfactorised derivative on the whole of its domain by rewriting it, through legal "
            r"moves, into factors whose signs can each be justified there.",
    category="Cat. 6: Step-by-Step Problem-Solving Environment",
    ui_pattern="UI 3: Algebraic Manipulation Interface",
    objective=r"Transform a derivative by legal moves until the sign of every factor is justified on the domain, and "
              r"determine where the function rises or falls.",
    experience=r"The student starts from a derivative whose sign cannot be read, tries moves, backs out of dead ends and "
               r"finds that different routes end in the same verdict. A factor can be set aside only when it is positive "
               r"everywhere on the domain, so it is the domain, and not the look of a factor, that decides which factors "
               r"matter.",
    initial_screen=(
        r"Tab 1 (Construct) is open in light mode on a 1280 by 720 reference screen, with a tab bar Construct, Test, Compare, "
        r"Refine and the Undo and Reset buttons above. The derivation canvas takes 65% on the left: the heading "
        r"$f(x) = (x^2 - 4x + 5)e^x$, $x \in \mathbf{R}$, and one line "
        r"$f'(x) = (2x - 4)e^x + (x^2 - 4x + 5)e^x$ whose parts can be tapped. A history bar below it holds one node. On the "
        r"right is the sign tray with four empty bins: positive everywhere, negative everywhere, never negative with zeros, "
        r"changes sign. Above the canvas are the case chips with case A selected and the domain chips with the whole domain "
        r"selected. The graph panel is collapsed under the "
        r"label 'graph opens after a verdict is tested'. No verdict, zero or graph is shown."),
    objects=[
        ("Case chips", "three segmented presets",
         r"A: $f(x) = (x^2 - 4x + 5)e^x$, $x \in \mathbf{R}$. B: $f(x) = x^2 - 8\log(x + 3)$, $x > -3$. C: "
         r"$f(x) = x - \sin x\cos x$, $x \in \mathbf{R}$. Default A."),
        ("Domain chips", "two segmented choices for each case",
         r"A: $\mathbf{R}$ or $x > 1$. B: $x > -3$ or $x > 1$. C: $\mathbf{R}$ or $0 < x < \pi$. Default the first of each "
         r"pair, the whole domain. Shown in Construct only."),
        ("Move palette", "contextual move buttons",
         r"A tap on a part of the current line offers at most four moves that apply to it: take out a common factor, write "
         r"as one fraction, collect or factorise, complete the square, use a named identity, apply a bound such as "
         r"$\cos u \le 1$. Each move writes a new line under the old one."),
        ("Sign bins", "drag targets for factors",
         r"A factor of the current line is dragged into one of the four bins. A factor accepted as positive everywhere is "
         r"struck from the sign line below the canvas. Factors can be dragged out again."),
        ("Verdict choice", "three-way segmented choice with a point field",
         r"increasing on the whole domain, decreasing on the whole domain, changes direction. The third opens an exact "
         r"field for the point, which accepts multiples of $\pi$, and two arrow toggles for the left and right pieces."),
        ("Test point box", "exact entry field",
         r"Takes one $x$ of the domain (integers, fractions, decimals and multiples of $\pi$) and returns the sign of the "
         r"derivative there."),
        ("History bar", "branching list of lines",
         r"Every line written is a node; tapping a node continues from it as a new branch. Nothing is deleted."),
        ("Graph toggle", "outlined button",
         r"Opens or closes the linked graph of $f$; available only for a case whose verdict has been tested."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3 of the Refine tab. Tier 1 selected first. A completed tier shows the word done."),
        ("Answer dock", "sign bins, verdict choice and exact field in one dock",
         r"Holds the four bins and the verdict for the tier; in tier 3 it also holds an exact field for the constant $k$."),
        ("Test button", "solid primary button",
         r"In Test it needs a verdict; in Refine it needs a verdict and every factor of the student's last line in a bin."),
    ],
    representations=["derivation canvas with its branching history",
                     "sign tray and the sign line of the factors not yet set aside",
                     "collapsible graph of the function on its domain"],
    actions=[
        r"taps part of a line and applies a move, or branches from an earlier line",
        r"drags factors into sign bins and watches the sign line shorten",
        r"narrows and widens the domain and moves the factors whose bins no longer fit",
        r"states where the function rises, probes one point and presses Test",
        r"reaches a verdict by a second route and compares the two",
        r"rewrites new derivatives, chooses a constant and presses Test",
    ],
    behaviour=[
        r"Only moves that are true for every $x$ of the domain are offered; a bound writes an inequality line marked with "
        r"$\ge$ or $\le$ instead of $=$.",
        r"A move that leads nowhere, such as completing the square on $x^2 + 3x - 4$ in case B, is allowed; its line stays "
        r"as a branch.",
        r"A factorise move on a quadratic with negative discriminant is refused with the note 'no real linear factors'.",
        r"In Construct and Compare a factor dragged into a bin that does not fit returns, and the canvas writes a value of "
        r"$x$ in the domain that breaks the claim.",
        r"Changing the domain keeps every line. Each domain of a case keeps its own bins; on a first visit the narrower domain "
        r"takes over the bins of the whole one and judges them afresh, and a factor whose claim fails there returns to the "
        r"sign line with its reason (never negative with zeros fails where there is no zero). Leaving Construct brings back "
        r"the whole domain and its bins.",
        r"The test point box refuses a value outside the domain with the note naming the domain; one value can refute a "
        r"verdict and never proves it.",
        r"Fields reject empty values and division by $0$ with an amber dashed outline and the note 'Enter an exact number'.",
        r"In Refine a factor stays in whatever bin it is dropped, nothing is judged and no graph is drawn until Test; a bin "
        r"that does not fit is then shown with a value that breaks it. In tier 3 the line $h'(x)$ appears once $k$ is "
        r"entered.",
    ],
    rules=[
        r"Case A: $(2x - 4)e^x + (x^2 - 4x + 5)e^x = e^x(x^2 - 2x + 1) = e^x(x - 1)^2$. $e^x > 0$; $(x - 1)^2 \ge 0$, zero only "
        r"at $x = 1$. Verdict: increasing on $\mathbf{R}$, strictly, since the zero is a single point.",
        r"Case B: $2x - \frac{8}{x + 3} = \frac{2x^2 + 6x - 8}{x + 3} = \frac{2(x + 4)(x - 1)}{x + 3}$. On $x > -3$ the factors "
        r"$2$, $x + 4$ and $\frac{1}{x + 3}$ are positive and $x - 1$ changes sign. Verdict: decreasing on $(-3, 1]$, "
        r"increasing on $[1, \infty)$. The point $x = -4$ is outside the domain.",
        r"Case C: $1 - (\cos^2 x - \sin^2 x) = 2\sin^2 x$ by $\cos^2 x = 1 - \sin^2 x$; a second route is $1 - \cos 2x \ge 0$ "
        r"by $\cos 2x \le 1$. Zeros at $x = n\pi$, $n \in \mathbf{Z}$, are isolated. Verdict: increasing on $\mathbf{R}$, "
        r"strictly.",
        r"A factor is set aside only if it is greater than $0$ at every point of the domain; a factor that is never negative "
        r"and has even one zero there goes to never negative with zeros.",
        r"Narrower domains: on $x > 1$ in case A the factor $(x - 1)^2$ is positive everywhere; on $x > 1$ in case B all "
        r"of $2$, $x + 4$, $\frac{1}{x + 3}$ and $x - 1$ are positive everywhere; on $(0, \pi)$ in case C, $\sin^2 x$ and "
        r"$1 - \cos 2x$ are positive everywhere. On the whole domain again $(x - 1)^2$ and $\sin^2 x$ have zeros (at $1$ "
        r"and at $n\pi$) and $x - 1$ changes sign at $1$.",
        r"Verdict acceptance: the direction must hold on the stated pieces; a changing verdict needs the exact point and "
        r"both arrows. The point may be included in both closed pieces because $f$ is continuous there.",
        r"Edge cases: a denominator factor is binned as the factor $\frac{1}{x + 3}$; a derivative that is $0$ at isolated "
        r"points keeps a strict verdict; none of the offered functions has a derivative that is $0$ on a whole interval.",
    ],
    visual_response=[
        (r"Applies a move",
         r"The new line slides in under the old one over 200 ms, with the changed part outlined teal (#0F766E) and the name "
         r"of the move beside it."),
        (r"Changes the domain",
         r"The domain is rewritten beside $f(x)$; a factor that gains a stronger sign can be moved to its new bin, and a "
         r"factor that wakes up slides back onto the sign line over 200 ms with an amber (#B45309) dashed outline and the "
         r"value of $x$ that woke it."),
        (r"Drags a factor to a bin",
         r"An accepted factor takes the bin's word and glyph; a positive one is struck through in the sign line, which keeps "
         r"only the factors that can still change the sign."),
        (r"Branches from an earlier line",
         r"The history bar forks; both routes keep their own end line side by side."),
        (r"Probes a point",
         r"The value of the derivative and its sign are written next to the start line and the last line, which agree."),
        (r"Presses Test",
         r"The graph panel opens: the curve solid cobalt (#1D4ED8) where rising and dashed magenta (#BE185D) where falling, "
         r"with the student's arrows drawn above it and any piece that disagrees hatched in amber (#B45309)."),
    ],
    feedback=[
        (r"Parameter change: a new case, domain or constant $k$",
         r"Immediate. A case or constant loads its start line, and the old derivation stays in the history of its case. A "
         r"domain keeps the lines and the strip reads, for instance, 'the formula is the same, this factor can no longer "
         r"reach $0$' or 'this factor has woken up'."),
        (r"Correct move: a factor placed in a fitting bin",
         r"Immediate in Construct and Compare. The factor locks with one reason, such as 'an exponential is positive at every "
         r"$x$' or 'on this domain $x + 4$ is greater than $1$'."),
        (r"Incorrect move: a verdict that the derivative does not support",
         r"Delayed until Test. The student's arrows stay over the graph: 'Here your arrow rises but the curve falls; the "
         r"factor that changes sign is still on the sign line.' The word wrong is never used."),
        (r"Invalid build: a factor in a bin that does not fit, or a move that cannot be made",
         r"Gentle resistance: the factor returns with the amber dashed outline and a point of the domain that breaks the "
         r"claim, or the note that the move is not available."),
        (r"Relationship reached: two routes end in the same verdict",
         r"A teal callout links the two end lines: 'Different forms, same sign at every point. Which route let you read it "
         r"faster?'"),
        (r"Pattern discovered: verdicts tested on two cases whose sign line kept only a square",
         r"'Both derivatives touch $0$ without turning negative. Predict what the function does at such a point, and look for "
         r"a derivative with a zero where the direction does turn.'"),
        (r"Stuck: three moves that return to an earlier form, two failed Tests, or 45 s without a change in Refine",
         r"The hint ladder is offered one tier at a time. In the other tabs it opens only on request."),
        (r"Challenge completed",
         r"An insight card shows the number of attempts, the final line with each factor and its reason, and the verdict. "
         r"Then an edge case: after tier 1, 'would a zero of the bracket change the verdict?'; after tier 2, the same formula "
         r"on $\left(0, \frac{\pi}{2}\right)$ in the sandbox; after tier 3, a smaller $k$ to find where the sign fails."),
    ],
    hints=[
        r"Tier 1, visual spotlight: one 200 ms pulse. In Construct and Compare, the parts of the line that share something; "
        r"in tier 1, the two terms; in tier 2, the factor still on the sign line; in tier 3, the field for $k$.",
        r"Tier 2, conceptual nudge. 'Which part of this line could ever be $0$ or negative on this domain?' Tier 2 challenge: "
        r"'What is the range of $\cos x$ on this interval, and which factor notices it?' Tier 3: 'What shape must the "
        r"numerator take when $k$ is just large enough?'",
        r"Tier 3, worked micro-step. Tier 1: the common factor $e^x$ is taken out and the student reshapes the bracket. Tier "
        r"2: the line $g'(x) = \frac{2\cos^3 x - 3\cos^2 x + 1}{\cos^2 x}$ is written and the student factorises the "
        r"numerator. Tier 3: $h'(x) = \frac{kx^2 - 2x + 4k}{x^2 + 4}$ is written and the student finds $k$.",
    ],
    flow="Construct -> Test -> Compare -> Refine",
    phases=[
        dict(name="Tab 1 Construct",
             purpose=r"Rewrite a derivative until the sign of each factor can be justified.",
             prompt="Rewrite, bin each factor, then change the domain.",
             controls=["Case chips", "Domain chips", "Move palette", "Sign bins"], feedback="immediate"),
        dict(name="Tab 2 Test",
             purpose=r"Commit to a verdict on rise and fall and try to refute it before it is judged.",
             prompt="State where the function rises, probe one point, then press Test.",
             controls=["Verdict choice", "Test point box", "Test button"], feedback="delayed"),
        dict(name="Tab 3 Compare",
             purpose=r"Reach the same sign by a second route and compare the routes.",
             prompt="Branch from an earlier line and reach the verdict another way.",
             controls=["History bar", "Move palette", "Sign bins", "Graph toggle"], feedback="immediate"),
        dict(name="Tab 4 Refine",
             purpose=r"Handle new derivatives, a domain that wakes up a factor, and an unknown constant.",
             prompt="Rewrite the new derivative, commit your verdict, then press Test.",
             controls=["Challenge selector", "Move palette", "Answer dock", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"For $f(x) = (x^2 - 6x + 11)e^x$ on $\mathbf{R}$, starting from $f'(x) = (2x - 6)e^x + (x^2 - 6x + 11)e^x$, bin every "
         r"factor and give the verdict.",
         r"Accepted exactly when the last line is $e^x\left((x - 2)^2 + 1\right)$, both factors are positive everywhere and "
         r"the verdict is increasing on the whole domain. A last line ending in $e^x(x^2 - 4x + 5)$ with the right bins and "
         r"verdict gets 'the sign is right; rewrite the quadratic so that it can be read', and stays editable."),
        ("Boundary or misconception",
         r"For $g(x) = 2\sin x + \tan x - 3x$ on $\left(\frac{\pi}{2}, \pi\right)$, starting from "
         r"$g'(x) = 2\cos x + \sec^2 x - 3$, bin every factor and give the verdict.",
         r"Accepted exactly when the line is $\frac{(\cos x - 1)^2 (2\cos x + 1)}{\cos^2 x}$, $(\cos x - 1)^2$ and "
         r"$\frac{1}{\cos^2 x}$ are positive everywhere, $2\cos x + 1$ changes sign, and the verdict is increasing on "
         r"$\left(\frac{\pi}{2}, \frac{2\pi}{3}\right]$, decreasing on $\left[\frac{2\pi}{3}, \pi\right)$."),
        ("Inverse or synthesis",
         r"Find the least constant $k$ for which $h(x) = kx - \log(x^2 + 4)$ is increasing on $\mathbf{R}$, and bin the "
         r"factors of $h'(x)$ for that $k$.",
         r"Accepted exactly when $k = \frac{1}{2}$, with $h'(x) = \frac{(x - 2)^2}{2(x^2 + 4)}$, $(x - 2)^2$ never negative with "
         r"a zero, the other factors positive and the verdict increasing on the whole domain. An unsquared numerator with "
         r"this $k$ gets the request to rewrite it. A larger $k$ is answered with 'increasing, but a smaller $k$ still works'; "
         r"for a smaller $k$ an interval of falling is shown, such as $(1, 4)$ for $k = \frac{2}{5}$."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the student's last tested derivation: the start line, the moves in "
        r"order, the final factors with the reason for each sign, and the verdict on the domain. It states that a sign is "
        r"proved factor by factor on the whole domain, that a positive factor can be set aside, and that a zero at an "
        r"isolated point does not by itself change the direction. Exit actions: Open sandbox (Compare with all cases) and "
        r"Next practice problem."),
    reset=(
        r"Undo reverses one move, bin drop, domain choice, verdict choice, entry or Test, up to 30 steps. Reset opens a menu: "
        r"Reset View closes the graph and outlines; Reset Phase restores the whole domain, clears the bins and verdict of "
        r"the current tab and keeps the history; "
        r"New Case loads the next case in Construct, Test and Compare or the next tier in Refine. Derivations and completed "
        r"tiers are kept."),
    constraints=[
        r"Colour tokens: current line and rising curve cobalt #1D4ED8 (solid); falling curve magenta #BE185D (dashed); "
        r"changed part of a line and links between routes teal #0F766E; refused claims amber #B45309 (dashed outline). Every "
        r"bin carries its words and a glyph, so nothing rests on colour alone.",
        r"The derivation canvas takes at least 65% of the viewport, with the history bar below it and the graph collapsible. "
        r"At most 4 primary controls visible in any tab, at most 4 move buttons at once and at most 3 linked "
        r"representations. Equation parts are tapped or dragged; no raw syntax is typed.",
    ] + COMMON,
    minutes=12,
)

# =====================================================================================================================
# T08  Why a smooth local extremum has zero slope
# =====================================================================================================================
T08 = tool(
    tid="M12-CH06-T08",
    name="Why a Smooth Turn Is Flat",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 6: Application of Derivatives",
    reference="section 6.4, pages 163 to 164",
    concept=r"Why a local extremum at an interior point $c$ where $f$ is differentiable forces $f'(c) = 0$, read from the "
            r"signs of the slopes of chords on the two sides, and which of these conditions the conclusion cannot do without.",
    category="Cat. 10: Proof Exploration Tool",
    ui_pattern="UI 2: Geometry Construction Interface",
    objective=r"Test which conditions the result $f'(c) = 0$ at a local extremum needs, by building functions that keep or "
              r"remove them, with the signs of chord slopes as the explanation.",
    experience=r"Pulling two chords towards the top of a hill, the student sees their slopes keep opposite signs and has "
               r"only one number left for the common limit. Removing the derivative, the room on one side or the extremum "
               r"itself, the student watches a different part of the argument come loose each time.",
    initial_screen=(
        r"Tab 1 (Observe) is open in light mode on a 1280 by 720 reference screen, with a tab bar Observe, Manipulate, "
        r"Discover, Apply and the Undo and Reset buttons above. An edge-to-edge canvas takes 75% of the width and shows "
        r"$y = f(x) = \frac{x(4x^2 - 24x + 21)}{24}$ for $-1 \le x \le 5$, $-\frac{5}{2} \le y \le 1$, with equal units. The "
        r"point $P$ sits at $x = \frac{1}{2}$, a point $L$ at $x = -\frac{1}{2}$ and a point $R$ at $x = \frac{3}{2}$, with "
        r"the chords $PL$ and $PR$ labelled with their slopes $\frac{11}{12}$ and $-\frac{7}{12}$. The invariant card on the "
        r"right holds a number line of slopes from $-2$ to $2$ with the two markers. A slim bar below holds the case chips "
        r"with Hill selected. No proof statement and no value of $f'$ is shown."),
    objects=[
        ("Case chips", "two segmented presets",
         r"Hill, $c = \frac{1}{2}$, and Valley, $c = \frac{7}{2}$, on the same curve "
         r"$f(x) = \frac{x(4x^2 - 24x + 21)}{24}$. Default Hill."),
        ("Chord points", "two draggable points on the curve",
         r"$L$ left of $c$ and $R$ right of $c$, each with $|x - c|$ from $0.05$ to $1.5$ in steps of $0.05$; defaults $1$. "
         r"A tap on a coordinate label opens a typed value entry."),
        ("Sign tags", "two tag choosers, one for each side",
         r"For each side: slope at least $0$ near $P$, slope at most $0$ near $P$, both signs near $P$. None set."),
        ("Condition chips", "three segmented counter cases",
         r"No derivative: $f(x) = \frac{x}{2} - |x|$ at $c = 0$. End point: $f(x) = -x - \frac{x^2}{4}$ on "
         r"$\left[0, \frac{3}{2}\right]$ at $c = 0$. Slope zero only: $f(x) = \frac{(x + 1)^3}{4}$ at $c = -1$. A tap again "
         r"returns to Hill."),
        ("Proof tiles", "statement tiles dragged into ordered slots",
         r"True and tempting statements: sign of $f(x) - f(c)$ near $c$ (both signs offered); sign of $x - c$ on each side; "
         r"sign of each chord slope (both offered); 'a limit of numbers at most $0$ is at most $0$' and its partner for at "
         r"least $0$; 'a limit of negative numbers is negative'; '$f$ is differentiable at $c$, so both limits equal "
         r"$f'(c)$'; '$f'(c) = 0$'; '$f'(c) = 0$, so $c$ is an extreme point'."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3 of the Apply tab. Tier 1 selected first. A completed tier shows the word done."),
        ("Answer dock", "proof slots, statement choice and coefficient steppers",
         r"Tiers 1 and 2 hold a choice $f'(0) = 0$, $f'(0) \le 0$, $f'(0) \ge 0$ or no restriction. Tier 1 adds one build "
         r"of $mx + px^2$ for $x \le 0$ and $nx + qx^2$ for $x \ge 0$; tier 2 adds two builds of $px + qx^2$; tier 3 holds "
         r"two two sided builds and a choice $f'(0)$ exists or does not exist. Steppers: $m, n$ from $-3$ to $3$ and $p, q$ "
         r"from $-2$ to $2$, step $0.5$, each with a typed value box (a value off the grid goes to the nearest step with a "
         r"note); all start at $0$ in each build."),
        ("Test button", "solid primary button",
         r"Available in Apply. Enabled when the choice of the tier is made."),
    ],
    representations=["curve with the two chords through the chosen point",
                     "number line carrying the two chord slopes",
                     "proof chain of statement slots"],
    actions=[
        r"drags two points towards the chosen point and reads both chord slopes",
        r"tags the sign that each chord slope keeps",
        r"drags statement tiles into a chain and removes one condition at a time",
        r"states what $f'(0)$ must be, builds functions in a challenge and presses Test",
    ],
    behaviour=[
        r"Neither chord point can reach $P$: the smallest gap is $0.05$, with the note 'at $x = c$ the chord slope is "
        r"$\frac{0}{0}$'.",
        r"In the end point case there is no point $L$; the left side is shaded and labelled 'outside the domain'.",
        r"A proof tile that does not follow from the filled slots above it, or that is false for the shown case, springs "
        r"back and the failing chord or number is highlighted.",
        r"Turning to a counter case keeps the finished chain; the part that the case breaks detaches.",
        r"Each counter case is framed on $|x - c| \le \frac{3}{2}$, $f(c) - \frac{5}{2} \le y \le f(c) + 1$, with equal units.",
        r"In Apply no curve of the built function is drawn before Test.",
    ],
    rules=[
        r"Chord slope $s(x) = \frac{f(x) - f(c)}{x - c}$ for $x \ne c$; $f'(c) = \lim_{x \to c} s(x)$ when it exists.",
        r"Hill: $f\left(\frac{1}{2}\right) = \frac{5}{24}$ and $s(x) = \frac{(2x - 1)(x - 5)}{12}$. Valley: "
        r"$f\left(\frac{7}{2}\right) = -\frac{49}{24}$ and $s(x) = \frac{(2x - 7)(x + 1)}{12}$. For $0 < |x - c| \le \frac{3}{2}$ "
        r"the hill has $s > 0$ on the left and $s < 0$ on the right, the valley the reverse.",
        r"The proof chain has nine slots: the sign of $f(x) - f(c)$ near $c$; for each side, in either order of sides, the "
        r"sign of $x - c$, the sign of the chord slope and the rule for its limit; then both limits equal $f'(c)$; then "
        r"$f'(c) = 0$. The tempting tiles fit no slot.",
        r"Links that detach under a counter case: no derivative, 'both limits equal $f'(c)$' (the two sides still hold); "
        r"end point, the three links of the left side (only $f'(0) \le 0$ is left); slope zero only, the first link, since "
        r"$f(x) - f(c)$ has both signs near $c$, and with it the sign of the chord slope on the right.",
        r"Proof for the hill: near $c$, $f(x) - f(c) \le 0$. On the right $x - c > 0$, so $s \le 0$ and the right limit is at "
        r"most $0$. On the left $x - c < 0$, so $s \ge 0$ and the left limit is at least $0$. Both limits equal $f'(c)$, so "
        r"$0 \le f'(c) \le 0$.",
        r"Limits keep $\le$ and $\ge$ but not strict signs: on the right of the hill $s < 0$ at every point, yet its limit is "
        r"$0$.",
        r"No derivative: $s = \frac{3}{2}$ on the left and $-\frac{1}{2}$ on the right; $0$ is a local maximum and $f'(0)$ does "
        r"not exist. End point: $s = -1 - \frac{x}{4}$, with limit $-1$; $f(0) = 0$ is the greatest value on the domain, but "
        r"$0$ is not an interior point, so it is not counted as a local maximum. Slope zero only: "
        r"$s = \frac{(x + 1)^2}{4} \ge 0$ on both sides, $f'(-1) = 0$ and no extremum.",
        r"Builder on $[0, 2]$: $px + qx^2$ has its greatest value at $0$ exactly when $p \le 0$ and $p + 2q \le 0$. Two sided "
        r"builder: $0$ is a local maximum exactly when $m > 0$, or $m = 0$ and $p \le 0$, and also $n < 0$, or $n = 0$ and "
        r"$q \le 0$; $f'(0)$ exists exactly when $m = n$. For a local minimum at $0$ the signs reverse: $m < 0$, or $m = 0$ "
        r"and $p \ge 0$, and also $n > 0$, or $n = 0$ and $q \ge 0$.",
        r"A function constant near $c$ gives $s = 0$ on both sides and satisfies both the maximum and the minimum chains.",
    ],
    visual_response=[
        (r"Drags a chord point",
         r"The chord swings, its slope label and marker move together, and the previous chord stays as a faint ghost. The "
         r"rising chord is solid cobalt (#1D4ED8) with $+$, the falling one dashed magenta (#BE185D) with $-$."),
        (r"Sets a sign tag",
         r"The half of the number line named by the tag is shaded teal (#0F766E); every marker position visited on that side "
         r"is replayed as dots, inside or outside the shade."),
        (r"Drops a proof tile in a fitting slot",
         r"The tile locks and an arrow joins it to the link above; at the last link the two shaded halves close on the single "
         r"number $0$."),
        (r"Selects a counter case",
         r"The curve changes, the broken link turns amber (#B45309) with a dashed gap, and the slope markers show what the "
         r"limits do instead."),
        (r"Presses Test",
         r"The student's function is carried out: the curve is drawn with its chords, and each requirement is listed as met or "
         r"not met with a point or slope that shows it."),
    ],
    feedback=[
        (r"Parameter change: a chord point, a case or a coefficient",
         r"Immediate outside Apply. Curve, number line and labels update within 150 ms, with the previous chord as a ghost."),
        (r"Correct move: a fitting tag or tile",
         r"Immediate. The link locks with its reason, such as 'a value at most $0$ divided by a positive number stays at "
         r"most $0$'."),
        (r"Incorrect move: a tag, tile or build that does not hold",
         r"In Manipulate and Discover immediate, in Apply delayed until Test. The student's claim stays shaded beside a dot or "
         r"point that falls outside it: 'This chord slope is on the other side of $0$.' The word wrong is never used."),
        (r"Invalid build: a tile that does not follow, or a chord point pushed onto $c$",
         r"Gentle resistance: the tile springs back or the point stops, with the violated condition outlined amber."),
        (r"Relationship reached: the chain completed for the hill",
         r"'The common limit had to be at most $0$ and at least $0$. Which of your links used that $P$ is a hill?'"),
        (r"Pattern discovered: two counter cases loaded and each loosened a different link",
         r"'Every condition seems to hold up its own link. Predict which link the remaining case will break, and ask whether "
         r"the final line can be read backwards.'"),
        (r"Stuck: two failed Tests on a tier, or 45 s without a change in Discover or Apply",
         r"The hint ladder is offered one tier at a time. Elsewhere it opens only on request."),
        (r"Challenge completed",
         r"An insight card gives the number of attempts and the condition that mattered, then an edge case: after tier 1, set "
         r"$p = q = 0$ and ask whether $0$ is still a point of local minimum; after tier 2, move the greatest value to the right end of $[0, 2]$ in the sandbox; "
         r"after tier 3, a corner with a flat piece on one side."),
    ],
    hints=[
        r"Tier 1, visual spotlight: one 200 ms pulse. In Observe and Manipulate, the two slope labels; in tier 1, the two "
        r"pieces of the builder where they meet; in tier 2, the side of $0$ on which points exist; in tier 3, the two one sided chords.",
        r"Tier 2, conceptual nudge. 'What sign has $x - c$ on this side, and what does dividing by it do?' Tier 1 challenge: "
        r"'If both sides leave $0$ with one common slope that is not $0$, what happens to the values on the two sides?' "
        r"Tier 2 challenge: "
        r"'Which of your two inequalities still has points to speak about?' Tier 3: 'What must the two one sided slopes do "
        r"for $f'(0)$ to exist?'",
        r"Tier 3, worked micro-step. Discover: the sign of the right chord slope is derived and the student does the left one. "
        r"Tier 1: the condition $m = n$ for $f'(0)$ to exist is written and the student chooses the values. "
        r"Tier 2: the condition $p + qx \le 0$ for $0 < x \le 2$ is written and the student chooses numbers. Tier 3: the two "
        r"one sided slopes at $0$ are written as $m$ and $n$ and the student sets their signs.",
    ],
    flow="Observe -> Manipulate -> Discover -> Apply",
    phases=[
        dict(name="Tab 1 Observe",
             purpose=r"Watch the slopes of the chords on the two sides of a turning point.",
             prompt="Drag both points inwards and watch the two chord slopes.",
             controls=["Case chips", "Chord points"], feedback="immediate"),
        dict(name="Tab 2 Manipulate",
             purpose=r"Commit to the sign that each side keeps and try to break it.",
             prompt="Tag the sign each chord slope keeps near the fixed point.",
             controls=["Case chips", "Chord points", "Sign tags"], feedback="immediate"),
        dict(name="Tab 3 Discover",
             purpose=r"Build the proof and find the link that each condition supports.",
             prompt="Chain the tiles into a proof, then remove one condition at a time.",
             controls=["Condition chips", "Chord points", "Proof tiles"], feedback="immediate"),
        dict(name="Tab 4 Apply",
             purpose=r"Build functions that meet the conditions of the result, or stand just outside them.",
             prompt="Choose what the derivative must be, build, then press Test.",
             controls=["Challenge selector", "Answer dock", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"$f$ is to have a local minimum at $0$ and a derivative there. Choose what must be true of $f'(0)$, then build such a "
         r"function with $mx + px^2$ for $x \le 0$ and $nx + qx^2$ for $x \ge 0$ whose values near $0$ lie above $f(0)$ on "
         r"both sides.",
         r"Accepted exactly when the choice is $f'(0) = 0$ and the build has $m = n = 0$ with $p > 0$ and $q > 0$. With "
         r"$m \ne n$ the two one sided slopes are shown as a corner; with $m = n \ne 0$ a point on one side below $f(0)$ is "
         r"marked; a flat side is shown as not lying above."),
        ("Boundary or misconception",
         r"$f(x) = px + qx^2$ on $[0, 2]$ takes its greatest value at the end $x = 0$. Choose what must be true of $f'(0)$ "
         r"there, then build one such function with $f'(0) = -\frac{3}{2}$ and one with $f'(0) = 0$.",
         r"Accepted exactly when the choice is $f'(0) \le 0$, the first build has $p = -\frac{3}{2}$ with "
         r"$q \le \frac{1}{2}$, and the second has $p = 0$ with $q \le 0$."),
        ("Inverse or synthesis",
         r"With $f = mx + px^2$ for $x \le 0$ and $nx + qx^2$ for $x \ge 0$: first fix $m = -2$, $p = 0$, build a local "
         r"minimum at $0$ and say whether $f'(0)$ exists; then build $f'(0) = 0$ with no local extremum at $0$.",
         r"Accepted exactly when the first build has $n > 0$, or $n = 0$ with $q \ge 0$, and the choice does not exist; and "
         r"the second has $m = n = 0$ with $pq < 0$."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the student's last tested function and, where finished, the chain. It "
        r"states: at an interior local extremum where $f'(c)$ exists, $f'(c) = 0$, explained by chord slopes of opposite "
        r"signs that squeeze it; without a "
        r"derivative or without room on both sides this need not hold; and $f'(c) = 0$ alone does not give an extremum. Exit "
        r"actions: Open sandbox (Discover with all cases) and Next practice problem."),
    reset=(
        r"Undo reverses one point release, tag, tile drop, case choice, stepper change or Test, up to 30 steps. Reset opens a "
        r"menu: Reset View returns both gaps to $1$ and removes ghosts; Reset Phase clears the tags, chain or builds of the "
        r"current tab; New Case switches Hill and Valley or loads the next tier. Finished chains and completed tiers are "
        r"kept."),
    constraints=[
        r"Colour tokens: curve and rising chord cobalt #1D4ED8 (solid); falling chord magenta #BE185D (dashed); shaded sign "
        r"regions and locked links teal #0F766E; broken links and limits amber #B45309 (dashed); grid slate #94A3B8. Each "
        r"sign is also written as $+$, $-$ or $0$.",
        r"The result is one the chapter states without proof; the chain is labelled on the canvas as an explanation of it that "
        r"goes beyond these pages, and no challenge asks for it.",
        r"The curve is drawn with equal units on both axes (1:1). The canvas takes at least 65% of the viewport. At most 4 "
        r"primary controls visible in any tab and at most 3 linked representations.",
    ] + COMMON,
    minutes=11,
)

# =====================================================================================================================
# T09  Cone of least volume round a ball
# =====================================================================================================================
T09 = tool(
    tid="M12-CH06-T09",
    name="Smallest Cone Around a Ball",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 6: Application of Derivatives",
    reference="section 6.4, pages 170 to 171",
    concept=r"Linking the dimensions of two fitted solids through one cross-section and finding the least value on a domain "
            r"with no end points: a cone closed round a fixed ball.",
    category="Cat. 5: Geometric Manipulation Tool",
    ui_pattern="UI 5: 3D Spatial Exploration Interface",
    objective=r"Derive the link between the height and base radius of a cone closed round a ball from its cross-section, "
              r"and optimize its volume on the domain that the solids allow.",
    experience=r"Pulling the apex, the student sees a short cone spread into a vast base and a tall cone grow long and "
               r"thin, with a least volume somewhere between. A right angle found in the flat section ties the two "
               r"dimensions together and shows why no cone exists until the apex is higher than the top of the ball.",
    initial_screen=(
        r"Tab 1 (Explore) is open in light mode on a 1280 by 720 reference screen, with a tab bar Explore, Investigate, "
        r"Challenge and the Undo and Reset buttons above. A 3D view takes 65% on the left: a translucent ball of radius "
        r"$R = 3$ cm resting on a table plane, closed round by a cone whose base lies on the table and whose side touches "
        r"the ball; the apex is at height $h = 8$ cm, the base radius reads $r = 6$ cm and the volume $96\pi$ cubic cm. The "
        r"camera looks from the front, raised by 20 degrees. On the right, a 2D axial section inset (an isosceles triangle "
        r"with a circle inside, labelled apex $A$, base centre $O$, rim point $B$, ball centre $C$, touching point $T$ on "
        r"$AB$) stands above a graph with $h$ from $4$ to $30$ cm and $V$ from $0$ to $260\pi$ that holds only the point "
        r"$(8, 96\pi)$. No formula is shown."),
    objects=[
        ("Apex handle", "draggable apex of the cone",
         r"Moves vertically from $h = 2R + 0.5$ to $h = 10R$ in steps of $0.25$ cm, default $8$ for $R = 3$ and $6$ for "
         r"$R = 2$. A tap on the height label opens a typed value entry."),
        ("Ball chips", "two segmented presets",
         r"$R = 3$ cm (default) and $R = 2$ cm."),
        ("View snaps", "orbit by drag with snap buttons",
         r"Front (XY), side (YZ), top (XZ) and Reset View. Orbit is limited to elevations from $0$ to $90$ degrees."),
        ("Ratio tiles", "drag tiles into a ratio",
         r"Tiles $AT$, $AO$, $AC$, $AB$ for the blank side of $\frac{CT}{OB} = \frac{\square}{\square}$; both slots start "
         r"empty."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3. Tier 1 selected first. A completed tier shows the word done."),
        ("Answer dock", "exact fields and one choice",
         r"Tier 1: height and volume. Tier 2: lower end of the possible heights, behaviour of the volume near it (grows "
         r"without bound, falls to $0$, settles at a finite value) and height of the least cone. Tier 3: one height. Fields "
         r"accept integers, fractions, terminating decimals, the symbol $\pi$ and square roots from a keypad."),
        ("Test button", "solid primary button",
         r"Available in Challenge. Enabled when every part of the tier is filled."),
    ],
    representations=["3D ball and cone with dashed height and radius lines",
                     "synchronised 2D axial section with its marked triangles",
                     "graph of cone volume against height"],
    actions=[
        r"drags the apex up and down and watches base, volume and graph respond",
        r"orbits the solids and snaps to the front view that matches the section",
        r"drags side tiles into the ratio of two similar triangles",
        r"enters heights and volumes for new balls and presses Test",
    ],
    behaviour=[
        r"The apex stops at $2R + 0.5$ with the note 'lower, the base spreads without limit' and at $10R$ with the arrow "
        r"'taller cones continue'. A typed height at or below $2R$ is not applied and is shown as an invalid build; a value "
        r"inside the range but off the step goes to the nearest step with a note.",
        r"The projection is orthographic, so that the front view and the section inset have the same shape.",
        r"Changing the ball keeps the camera and starts a new graph; the graph of the other ball stays as a dashed dark "
        r"slate ghost with its radius written, on the same axes for both balls.",
        r"In Explore the volume graph is traced only at heights the student has visited. In Investigate the full curve and "
        r"formula are drawn only after the ratio is filled correctly.",
        r"A wrong ratio stays, and the section redraws the segment $CT$ with the length that ratio would demand beside the "
        r"true radius of the ball.",
        r"Fields reject letters other than $\pi$, division by $0$, roots of negative numbers and empty values, with an amber "
        r"dashed outline and the note 'Enter an exact number'.",
        r"In Challenge the cone, the graph and all measurements of the asked ball stay hidden until Test.",
    ],
    rules=[
        r"With the ball of radius $R$ fixed, the apex height satisfies $h > 2R$. In the section $CT \perp AB$, "
        r"$AC = h - R$, $CT = R$ and $AT = \sqrt{(h - R)^2 - R^2} = \sqrt{h^2 - 2Rh}$.",
        r"The triangles $ACT$ and $ABO$ are similar, so $\frac{CT}{OB} = \frac{AT}{AO} = \frac{AC}{AB}$; either filling is "
        r"accepted. Hence $r^2 = \frac{R^2 h}{h - 2R}$.",
        r"$V(h) = \frac{\pi R^2 h^2}{3(h - 2R)}$ and $V'(h) = \frac{\pi R^2 h(h - 4R)}{3(h - 2R)^2}$: negative on $(2R, 4R)$, "
        r"positive beyond $4R$. Least volume $\frac{8\pi R^3}{3}$ at $h = 4R$, $r = \sqrt{2}R$. The root $h = 0$ is outside "
        r"the domain.",
        r"Values: $R = 3$: $V(8) = 96\pi$, $V(12) = 72\pi$, $V(30) = \frac{225\pi}{2}$. $R = 2$: $V\left(\frac{9}{2}\right) = "
        r"54\pi$, $V(8) = \frac{64\pi}{3}$.",
        r"Edge cases: as $h$ falls to $2R$, $r$ and $V$ grow without bound; as $h$ grows, $r$ falls towards $R$ and $V$ grows "
        r"without bound; for $h \le 2R$ no cone of this kind exists.",
        r"Curved surface $\pi r l = \frac{\pi R h(h - R)}{h - 2R}$ with $l = \sqrt{r^2 + h^2}$; its derivative vanishes in the "
        r"domain only at $h = (2 + \sqrt{2})R$. Used in tier 3 and shown only after Test.",
        r"Acceptance is exact, with fractions, $\pi$ and surds; no rounded decimal is accepted.",
    ],
    visual_response=[
        (r"Drags the apex",
         r"The cone reshapes round the unmoved ball, the touching circle slides, the section and the dashed radius and "
         r"height lines follow, and a point is stamped on the volume graph. The previous cone stays as a faint outline."),
        (r"Snaps a view",
         r"The camera turns within 200 ms; in the front view the 3D outline has exactly the shape of the section inset."),
        (r"Fills the ratio",
         r"The two similar triangles are tinted teal (#0F766E) with matching angle marks, the squared ratio is written, and "
         r"the volume curve is drawn through the stamped points."),
        (r"Moves along the full curve",
         r"A tangent segment turns with the word falling or rising; where it lies flat it turns amber (#B45309)."),
        (r"Presses Test",
         r"The student's cone is built round the ball, its point is placed on the volume curve or surface curve of the tier, "
         r"and its value stands as a bar beside the least value."),
    ],
    feedback=[
        (r"Parameter change: apex height or ball",
         r"Immediate. Solids, section and graph update within 150 ms; the strip reads, for instance, 'the base shrank a "
         r"little, the height grew more: the volume rose'."),
        (r"Correct move: a matching ratio",
         r"Immediate. 'These two triangles share the angle at $A$ and each has a right angle, so their sides are in "
         r"proportion.'"),
        (r"Incorrect move: a ratio or a design that misses",
         r"The student's ratio or cone is carried out beside the true one. For a design it is delayed until Test: 'Your cone "
         r"closes the ball, but its volume still falls if the apex rises', or the matching line for rising. The word wrong is "
         r"never used."),
        (r"Invalid build: a height at which no cone closes the ball",
         r"The entered apex is marked on the section. At $h = 2R$ the sides that touch the ball there run parallel to the "
         r"table and never reach it; below $2R$ the apex lies inside the ball or at its foot, so no side from it can touch "
         r"the ball without cutting it. The condition $h > 2R$ is outlined amber."),
        (r"Relationship reached: the flat point of the curve found on one ball",
         r"'The cone that holds least is neither the shortest nor the thinnest. Compare its height with the radius of the "
         r"ball.'"),
        (r"Pattern discovered: the least cone found on both balls",
         r"'Predict the height of the least cone for any ball, and then compare its volume with the volume of the ball. Will "
         r"your ratio survive a new radius?'"),
        (r"Stuck: two failed Tests on a tier, or 45 s without a change in Investigate or Challenge",
         r"The hint ladder is offered one tier at a time. In Explore it opens only on request."),
        (r"Challenge completed",
         r"An insight card gives the number of attempts, the link between $r$ and $h$ and the sign of the derivative on both "
         r"sides of the accepted height, then an edge case: after tier 1, compare the cone with the cylinder that just holds "
         r"the ball; after tier 2, follow the volume far up the domain; after tier 3, the sandbox with both curves."),
    ],
    hints=[
        r"Tier 1, visual spotlight: one 200 ms pulse. In Investigate, the right angle at $T$; in tiers 1 and 2, the section "
        r"inset; in tier 3, the slant side of the cone.",
        r"Tier 2, conceptual nudge. 'Which two triangles in the section share the angle at the apex?' Challenge: 'For which "
        r"heights can the side leave the apex, touch the ball and still reach the table?' Tier 3: 'Which lengths does the "
        r"curved surface need, and can you write both with $h$?'",
        r"Tier 3, worked micro-step. Investigate: $AT^2 = (h - R)^2 - R^2$ is written and the student finishes the ratio. "
        r"Tiers 1 and 2: $V(h)$ is written for that ball and the student differentiates. Tier 3: $l = (h - R)\sqrt{\frac{h}"
        r"{h - 2R}}$ is written and the student forms $\pi r l$ and differentiates.",
    ],
    flow="Explore -> Investigate -> Challenge",
    phases=[
        dict(name="Tab 1 Explore",
             purpose=r"Feel how the volume of the cone responds to its height while the ball stays fixed.",
             prompt="Pull the apex up and down and watch the cone's volume.",
             controls=["Apex handle", "Ball chips", "View snaps"], feedback="immediate"),
        dict(name="Tab 2 Investigate",
             purpose=r"Use the cross-section to link height and radius, then locate the least volume.",
             prompt="Match two similar triangles in the section, then find the least cone.",
             controls=["Apex handle", "Ratio tiles", "Ball chips", "View snaps"], feedback="immediate"),
        dict(name="Tab 3 Challenge",
             purpose=r"Apply the link to new balls, respect the domain and optimize a different measure.",
             prompt="Commit your values, press Test, and compare the cone you built.",
             controls=["Challenge selector", "Answer dock", "View snaps", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"For a ball of radius $4$ cm, enter the height of the cone of least volume closed round it, and that volume.",
         r"Accepted exactly when the height is $16$ cm and the volume is $\frac{512\pi}{3}$ cubic cm."),
        ("Boundary or misconception",
         r"For a ball of radius $6$ cm, enter the lower end of the heights for which a closing cone exists, choose how the "
         r"volume behaves as $h$ falls to it, and enter the height of the least cone.",
         r"Accepted exactly when the lower end is $12$ cm, the choice is grows without bound and the height is $24$ cm. For a "
         r"lower end of $0$ or $6$ the apex is drawn there, at the foot or the centre of the ball, with the note that no "
         r"side from it can close round the ball."),
        ("Inverse or synthesis",
         r"Round the ball of radius $3$ cm, find the height of the cone with the least curved surface.",
         r"Accepted exactly when the height is $6 + 3\sqrt{2}$ cm. The entry $12$ is answered by the surfaces: that cone has "
         r"curved surface $54\pi$, more than the least value $(27 + 18\sqrt{2})\pi$ square cm."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the last cone tested: its section with the two similar triangles, the "
        r"link $r^2 = \frac{R^2 h}{h - 2R}$ with the student's numbers, the domain $h > 2R$, the sign of the derivative on both "
        r"sides of the chosen height, and a sentence saying which quantity was least. It closes: a different quantity on the "
        r"same family of solids may be least for a different cone. Exit actions: Open sandbox (Investigate with both balls) "
        r"and Next practice problem."),
    reset=(
        r"Undo reverses one apex release, ball change, tile drop, field edit or Test, up to 30 steps; camera moves are not "
        r"steps. Reset opens a menu: Reset View restores the starting camera and removes outlines and bars; Reset Phase "
        r"clears the current tab; New Case switches the ball or loads the next tier. Completed tiers stay done."),
    constraints=[
        r"3D is used because a cone closed round a ball is a solid: translucent surfaces (35 to 55%), XY, YZ and XZ snaps, "
        r"dashed drop lines for height and radius, and a 2D section inset kept in step.",
        r"Colour tokens: cone cobalt #1D4ED8 (solid); ball magenta #BE185D; similar triangles and right angle teal #0F766E; "
        r"flat point and domain limit amber #B45309 (dashed); grid slate #94A3B8. Each length carries its letter. The 3D "
        r"view takes at least 65% of the viewport. At most 4 primary controls and 3 linked representations.",
    ] + COMMON,
    minutes=13,
)

# =====================================================================================================================
# T10  Working back from a required extreme value
# =====================================================================================================================
T10 = tool(
    tid="M12-CH06-T10",
    name="Placing an Extreme Value to Order",
    class_subject="Class 12 Mathematics",
    chapter="Chapter 6: Application of Derivatives",
    reference="section 6.4.1, pages 172 and 176",
    concept=r"Working back from a required extreme value to an unknown constant: a zero slope at the interior point names "
            r"the only candidate constant, and comparison over the whole interval decides whether it works.",
    category="Cat. 13: Game-Based Mathematical Challenge",
    ui_pattern="UI 1: Graph Exploration Interface",
    objective=r"Determine constants that put a required extreme value at a required interior point of an interval, and "
              r"justify with a better point when no constants can.",
    experience=r"Asked to make a chosen point give the least value, the student arranges a zero slope there and then finds "
               r"that an end of the interval still goes lower, whatever the other constant is. Moving that end shows that "
               r"the zero slope only names the one possible constant and that the whole interval has the last word.",
    initial_screen=(
        r"Phase 1 (Problem) is open in light mode on a 1280 by 720 reference screen, with a tab bar Problem, Interaction, "
        r"Insight and the Undo and Reset buttons above. The left 68% holds two stacked planes sharing one $x$ cursor. The "
        r"upper plane, $-\frac{9}{2} \le x \le 3$, $-70 \le y \le 45$, shows only the interval $\left[-4, \frac{5}{2}\right]$ "
        r"on its axis, a target ring at $\left(\frac{3}{2}, 2\right)$ and the words 'curve appears on Launch'. The lower "
        r"plane, $-30 \le y \le 65$, shows $f'(x) = 3x^2 - 3k$ for $k = 0$ with a marker $f'\left(\frac{3}{2}\right) = "
        r"\frac{27}{4}$, and a reading $f\left(\frac{3}{2}\right) = \frac{27}{8}$. The narrow right rail holds the task 'On this interval make $2$ the least value of "
        r"$f(x) = x^3 - 3kx + m$, taken at $x = \frac{3}{2}$', the two dials at $k = 0$ and $m = 0$, the claim switch with "
        r"nothing chosen and the Launch button with an attempt count of $0$."),
    objects=[
        ("Shape dial", "slider with numeric box for $k$",
         r"$k$ from $0$ to $9$ in steps of $0.25$, default $0$. A typed value in the numeric box goes to the nearest step "
         r"with a note. One mark at $k = 0$, below which there are no turning points to place."),
        ("Lift dial", "slider with numeric box for $m$",
         r"$m$ from $-20$ to $40$ in steps of $0.25$, default $0$, typed entry as for $k$. One mark at $m = 0$."),
        ("Claim switch", "two-way segmented choice",
         r"these constants meet the target, or no constants can. Nothing chosen on load."),
        ("Launch button", "solid primary button",
         r"Enabled once the claim is chosen in Phase 1, and when every field of the tier is filled in Phase 3. Counts "
         r"attempts."),
        ("Left end handle", "draggable end point of the interval",
         r"$p$ from $-4$ to $1$ in steps of $0.25$, default $-4$; the right end stays at $\frac{5}{2}$. A tap on its label "
         r"opens a typed value entry."),
        ("Target handle", "draggable target ring with three snap positions",
         r"Phase 2 only. Moves the ring along the level $2$ to $c = 1.25$, $1.5$ or $1.75$, default $1.5$; the constants "
         r"follow as $k = c^2$ and $m = 2 + 2c^3$, so that $f'(c) = 0$ and $f(c) = 2$. A tap on its label opens a typed "
         r"value entry; another value goes to the nearest position with a note."),
        ("Comparison probe", "draggable point on the curve",
         r"$x$ in the present interval, step $0.25$, default $0$ and carried along if the left end passes it; shows "
         r"$f(x) - f(c)$, where $c$ is the target point."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3 of the Insight phase. Tier 1 selected first. A completed tier shows the word done."),
        ("Answer dock", "exact fields and claim choices",
         r"Tier 1: $k$, $m$, claim. Tier 2: $k$, a claim for each of two intervals and, for a failing one, a point. Tier 3: "
         r"a point $c$ and its $k$. Integers, fractions and terminating decimals."),
    ],
    representations=["graph of the function with its interval and target ring",
                     "graph of its derivative on the same horizontal axis",
                     "strip comparing the values at the two ends and at the target point"],
    actions=[
        r"turns the dials, commits a claim and launches",
        r"moves the left end and the target, and probes the curve for a value below the target",
        r"enters constants, claims and better points for new targets and presses Launch",
    ],
    behaviour=[
        r"In Phase 1 only the derivative graph and the readings of $f'$ and $f$ at the target point are live; the curve and "
        r"the comparison strip appear on Launch. Turning a dial afterwards hides them again until the next Launch.",
        r"Phase 2 opens after one Launch. In it $c = \frac{3}{2}$ and $k = \frac{9}{4}$, $m = \frac{35}{4}$ are loaded; the "
        r"left end cannot pass $1$ and the target stays between $\frac{5}{4}$ and $\frac{7}{4}$, so it is always inside the "
        r"interval. "
        r"Moving the target keeps the left end.",
        r"Phase 3 opens after the student has seen one left end at which the target holds and one at which it fails.",
        r"Parts of a graph outside its frame are clipped and marked with an arrow.",
        r"The probe cannot leave the interval. Fields reject letters, empty values and division by $0$ with an amber dashed "
        r"outline and the note 'Enter an exact number'.",
        r"In Phase 3 no graph of the asked function is drawn before Launch.",
    ],
    rules=[
        r"$f(x) = x^3 - 3kx + m$ and $f'(x) = 3x^2 - 3k$. An extreme value at an interior point $c$ needs $f'(c) = 0$, so "
        r"$k = c^2$; $m$ moves the whole graph up and does not move its turning points.",
        r"With $k = c^2$: $f(x) - f(c) = (x - c)^2(x + 2c)$. For $c > 0$ the value $f(c)$ is least on $[p, q]$, $p < c < q$, "
        r"exactly when $p \ge -2c$; at $p = -2c$ it is shared with the left end.",
        r"Phase 1: $k = \frac{9}{4}$ is forced and the target value needs $m = \frac{35}{4}$, but $f(-4) = -\frac{113}{4} < 2$. "
        r"The difference $f(-4) - f\left(\frac{3}{2}\right)$ does not contain $m$, so no constants meet the target.",
        r"Phase 2: the target holds exactly when $-2c \le p \le 1$; at $p = -2c$, $f(p) = f(c) = 2$. For $c = \frac{3}{2}$ the "
        r"tie is at $p = -3$, and for the three positions of the target at $-\frac{5}{2}$, $-3$ and $-\frac{7}{2}$.",
        r"For $c < 0$ with $k = c^2$ the point is a local maximum; for $c = 0$ it is neither a maximum nor a minimum.",
        r"All acceptance is exact; a least value shared with another point still counts as taken at $c$.",
    ],
    visual_response=[
        (r"Turns a dial",
         r"The derivative graph moves with $k$ and its marker at the target reads the slope; a flat reading snaps amber "
         r"(#B45309). The lift dial changes the reading of $f$ at the target, and moves the curve where it is shown, without "
         r"changing any slope. The previous graph stays as a faint ghost."),
        (r"Presses Launch",
         r"The curve is drawn over 200 ms with the interval in solid cobalt (#1D4ED8), the target ring on it or off it, and "
         r"the lowest point of the interval marked."),
        (r"Moves the left end",
         r"The interval grows or shrinks, the strip compares the three values, and the lowest of them is boxed with its "
         r"word, end or target."),
        (r"Moves the target",
         r"The ring slides, both graphs redraw with the constants that follow it, the previous curve stays as a faint ghost "
         r"and the strip compares the ends with the new target."),
        (r"Moves the probe",
         r"A vertical bar from the curve to the level of the target shows the sign and size of $f(x) - f(c)$, dashed magenta "
         r"(#BE185D) where it dips below."),
    ],
    feedback=[
        (r"Parameter change: a dial, the left end or the target",
         r"Immediate; in Phase 1 only the slopes and the reading at the target respond. The strip says what moved: 'the "
         r"turning point moved' or 'the graph rose, the turning point stayed'."),
        (r"Correct move: constants and claim that match the interval",
         r"Delayed until Launch in Phases 1 and 3. The ring locks on the curve, or for a claim that no constants can, the "
         r"curve with $k = \frac{9}{4}$, the only constant with a zero slope there, is drawn dashed beside the student's, and "
         r"its lower point is shown with the line 'the lift constant cannot change this gap'."),
        (r"Incorrect move: constants or claim that miss",
         r"Delayed until Launch. The student's own curve stays with the target ring beside it: 'The slope at your point is "
         r"not zero', 'This point is the top of a hill', or 'This end of the interval beats your point'. The word wrong is "
         r"never used."),
        (r"Invalid build: a target point pushed outside the interval, or an entry that is not exact",
         r"The handle stops or the field keeps its last value, with the amber dashed outline and the condition in one line."),
        (r"Relationship reached: a left end found at which two points share the least value",
         r"'The end and the target now tie. What happens to the claim if the end moves a step either way?'"),
        (r"Pattern discovered: the target held and failed at several left ends",
         r"'One comparison decided every case. Write down which, predict where the tie would fall for another target point, "
         r"then move the target and check.'"),
        (r"Stuck: two failed Launches on a tier, or 45 s without a change in Phase 3",
         r"The hint ladder is offered one tier at a time. Earlier it opens only on request."),
        (r"Challenge completed",
         r"An insight card gives the number of attempts, the equation $f'(c) = 0$ with the student's constant and the values "
         r"that were compared, then an edge case: after tier 1, shorten the interval to end at the target; after tier 2, "
         r"find where the right end first ties; after tier 3, try a negative $c$ in the sandbox."),
    ],
    hints=[
        r"Tier 1, visual spotlight: one 200 ms pulse. In Phases 1 and 2, the ends of the interval; in tier 1, the slope "
        r"marker at the target; in tier 2, both ends of each interval; in tier 3, the left end.",
        r"Tier 2, conceptual nudge. 'A zero slope compares the point with which other points?' Tier 2 challenge: 'Which "
        r"constant drops out when you subtract two values?' Tier 3: 'For which targets does the left end stay above them?'",
        r"Tier 3, worked micro-step. Tier 1: $f'(3) = 0$ is written and the student solves and then fixes $m$. Tier 2: "
        r"$f(x) - f(-3) = x^3 - 27x - 54$ is written and the student factorises it. Tier 3: $f(x) - f(c) = (x - c)^2(x + 2c)$ "
        r"is written and the student reads the condition at the left end.",
    ],
    flow="Problem -> Interaction -> Mathematical Insight",
    phases=[
        dict(name="Phase 1 Problem",
             purpose=r"Attempt a target that looks like a matter of one equation.",
             prompt="Set the constants, say whether they work, then launch.",
             controls=["Shape dial", "Lift dial", "Claim switch", "Launch button"], feedback="delayed"),
        dict(name="Phase 2 Interaction",
             purpose=r"Change the interval and find what a zero slope does not settle.",
             prompt="Move the left end, then the target, and find each tie.",
             controls=["Left end handle", "Target handle", "Comparison probe"], feedback="immediate"),
        dict(name="Phase 3 Insight",
             purpose=r"Place extreme values to order, refute impossible targets and find the first possible one.",
             prompt="Commit constants or a better point, then launch and compare.",
             controls=["Challenge selector", "Answer dock", "Launch button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"On $[1, 5]$ make $6$ the least value of $f(x) = x^3 - 3kx + m$, taken at $x = 3$.",
         r"Accepted exactly when $k = 9$, $m = 60$ and the claim is that they meet the target."),
        ("Boundary or misconception",
         r"The greatest value of $x^3 - 3kx + m$ is wanted at $x = -3$, first on $[-5, 2]$ and then on $[-5, 7]$. Give $k$, "
         r"decide for each interval, and for a failing one give a point that beats $x = -3$.",
         r"Accepted exactly when $k = 9$, the target can be met on $[-5, 2]$, cannot on $[-5, 7]$, and the point given lies "
         r"in $(6, 7]$."),
        ("Inverse or synthesis",
         r"On $[-5, 6]$, find the smallest interior point $c$ at which some $x^3 - 3kx + m$ takes its least value, and that "
         r"$k$.",
         r"Accepted exactly when $c = \frac{5}{2}$ and $k = \frac{25}{4}$. A smaller $c$ is shown with a point of the interval "
         r"lying below it; a larger one inside the interval with 'this works, but a smaller point still does'; a $c$ "
         r"outside $(-5, 6)$ is refused as not interior."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the last target tested: the equation $f'(c) = 0$, the constant it "
        r"gave, the values compared at the ends and at $c$, and the claim. It states that a zero slope at an interior point "
        r"is needed but is not enough, and that the constant must be put back and the value compared over the whole "
        r"interval. Exit actions: Open sandbox (Interaction with a free $k$ dial) and Next practice problem."),
    reset=(
        r"Undo reverses one dial release, claim, end, target or probe release, field edit or Launch, up to 30 steps. Reset opens a "
        r"menu: Reset View removes ghosts and bars; Reset Phase returns the current phase to its load state and keeps the "
        r"attempt count; New Case loads the next tier in Phase 3 and is disabled earlier. Completed tiers stay done."),
    constraints=[
        r"Colour tokens: function cobalt #1D4ED8 (solid); derivative and values below the target magenta #BE185D (dashed); "
        r"target ring and flat reading amber #B45309; interval ends teal #0F766E; grid slate #94A3B8. Every state also "
        r"carries a word or a shape.",
        r"The two planes share one horizontal scale and each vertical axis carries its own labelled scale, since only "
        r"heights are compared. At most 4 primary controls visible in any phase and at most 3 linked representations. The "
        r"canvas takes at least 65% of the viewport.",
    ] + COMMON,
    minutes=10,
)

TOOLS = {
    "Two Quantities on One Clock": T01,
    "Slopes that Point the Way": T02,
    "How the Slope Changes at a Turn": T03,
    "Explore: Which Box Holds the Most?": T04,
    "Explore: Does the Interval Matter?": T05,
    "Spheres and Variable Diameters": T06,
    "Deciding the Sign of a Harder Derivative": T07,
    "Local Maxima and Local Minima": T08,
    "Cross-Sections: Linking the Dimensions of Solids": T09,
    "Working Back from an Extreme Value": T10,
}

TRIAGE = [
    ("6.1 Introduction: where derivatives are applied (p. 147)",
     "Low", "Orientation: why rates, direction and best values matter",
     "None; N/A",
     "No",
     "Context only, with nothing to construct, test or compare (Gate A: 0 of 4 factors). The opening video carries it."),
    ("6.2 The derivative as a rate of change, and its value at a point (p. 147)",
     "Low", "Reading a derivative as a rate with its units",
     "Shrinking an interval to read an average rate; N/A",
     "No",
     "The explore card already has the student compute six average rates by hand and the video shows the limit; a zoom tool "
     "would add little to that (Gate C12) and would repeat limit work done before this chapter."),
    ("6.2 Related rates: two quantities that depend on time and the chain rule (pp. 147 to 149)",
     "High", "Dynamic: feel how a steady rate of one quantity makes a changing rate of another",
     "Run a clock on growing shapes and test how two rates make the third; Cat. 7",
     "Yes (Tool 1)",
     "Gate A: change in time cannot be seen on a static figure, two documented misconceptions (rate in $r$ taken for rate in "
     "$t$; substitution before differentiating) and three linked registers. Gate B: modelling under a constraint. Gate C: it "
     "exceeds a video with a worked example."),
    ("6.2 Signs of rates and several lengths changing at once (p. 149)",
     "Medium", "Reading a minus sign as a decrease",
     "The falling top of the ladder in Tool 1; Cat. 7",
     "Merge into Tool 1",
     "Same invariant and the same clock; the negative rate of the ladder makes the sign a visible direction. The rectangle "
     "cases are calculation and stay with videos and examples (Gate C10)."),
    ("6.2 Rates in solids: spheres, cones and vessels under a steady inflow (pp. 150 to 151)",
     "High", "Dynamic and constructive: see why a steady inflow gives an unsteady level",
     "Commit to a level graph, shape the walls of a vessel, thin a layer; Cat. 2",
     "Yes (Tool 6)",
     "Gate A: a documented misconception (steady inflow, steady level), a dynamic barrier and three linked registers. Gate B: "
     "construction of walls and testing of predictions. Gate C: its unknown is a length rate set by a shape the student "
     "builds, which no preset of Tool 1 gives, and it exceeds a video with a worked example."),
    ("6.2 Shapes tied by geometry and points moving on curves (pp. 150 to 151)",
     "Medium", "Constructive: find the equation that ties two quantities before differentiating",
     "Drag the foot of a ladder, find the equation that stays true; Cat. 7",
     "Merge into Tool 1",
     "A natural second tab after the single dependence of Tab 1; a separate ladder tool would repeat the same interaction "
     "(Gate C10, anti-pattern 9). Points on curves are practised through videos and worked examples."),
    ("6.2 Marginal cost and marginal revenue (p. 150)",
     "Low", "Differentiate and substitute (procedural)",
     "None; N/A",
     "No",
     "Gate B fails: a definition applied by routine differentiation. The explore card compares the derivative with the cost "
     "of the next unit by hand, which is enough."),
    ("6.3 Increasing, decreasing, constant and strict behaviour on an interval and at a point (pp. 152 to 153)",
     "Medium", "Comparing values for every pair of points",
     "Move two points inside an interval and compare their values, within Tool 2; Cat. 4",
     "Merge into Tool 2",
     "The pair test is the check used in the second tab of Tool 2 on the same canvas; the definitions themselves are carried "
     "by video, graphs and short proofs (Gate C10)."),
    ("6.3 The derivative test for rise and fall, and its wider form (pp. 153 to 154)",
     "High", "Visual and testing: link the sign of $f'$ on an interval to the direction of $f$",
     "Scrub a curve, build the slope graph, hunt for counter pairs, build a derivative; Cat. 4",
     "Yes (Tool 2)",
     "Gate A: two linked graphs, and documented misconceptions (one zero of $f'$ spoils a strict rise; a positive slope at a "
     "point settles an interval). Gate B: counterexample testing. Gate C: not served by Tool 1 and exceeds a video with a "
     "worked example. The proof stays with the video."),
    ("6.3 Sign tables, trigonometric intervals, functions that go neither way, unknown constants (pp. 154 to 159)",
     "Medium", "Procedural fluency with zeros and signs",
     "Painting a sign strip in Tool 2; Cat. 4",
     "Merge into Tool 2",
     "The strip of Tool 2 is a sign table; solving trigonometric equations and carrying out the routine belong to videos and "
     "worked examples (Gate C12)."),
    ("6.3 Harder derivatives whose sign must be proved on the whole domain (pp. 156 to 158)",
     "High", "Strategic: choose rewrites until each factor's sign can be justified on the domain",
     "Make legal moves on a derivative, bin its factors, change the domain, branch to a second route; Cat. 6",
     "Yes (Tool 7)",
     "Gate A: documented misconceptions (a difference has no fixed sign; a factor's sign is judged without the domain) and "
     "linked expression, sign tray and graph. Gate B: manipulation with branching and refutation. Gate C: Tool 2 reads a "
     "given factorised slope and cannot hold the moves; choosing among them exceeds one worked path, though by a narrow margin."),
    ("6.4 Maximum, minimum and extreme values on an interval; monotonic functions and end point results (pp. 159 to 162)",
     "Medium", "Reading extreme values from graphs and domains",
     "None; N/A",
     "No",
     "Static graphs with a stated domain show these definitions well (Gate C12). The dependence on the interval is acted on "
     "later in Tool 5."),
    ("6.4 Local maxima and minima and the slope forced at a smooth turn (pp. 162 to 164)",
     "High", "Reasoning: why the slope must vanish, and which conditions that needs",
     "Pull chords to a point, chain the explanation, remove a condition, build functions; Cat. 10",
     "Yes (Tool 8)",
     "Gate A: a limit of signed quotients is abstract, and the converse and end point misconceptions are common. Gate B: "
     "testing and breaking hypotheses. Gate C: it examines a necessary condition stated without proof, which Tool 3 only "
     "uses, and the removal of conditions exceeds a video. The chord chain is explanation beyond the pages and is not assessed."),
    ("6.4 Critical points, including corners and flat spots that are no extremum (p. 164)",
     "Medium", "Locating candidates and seeing that a zero slope is only a candidate",
     "Cases C to F of Tool 3, including a corner and a flat spot that is no extremum; Cat. 11",
     "Merge into Tool 3",
     "The same critical points are the objects the two tests classify, so one canvas serves both (Gate C9 and C10)."),
    ("6.4 First derivative test and points of inflexion (pp. 164 to 166)",
     "Medium", "Comparative: read the change of sign on both sides",
     "Shrink an offset on both sides of a critical point; Cat. 11",
     "Merge into Tool 3",
     "It is one half of the contrast pair of Tool 3 and would make a near-identical probe tool on its own (anti-pattern 9)."),
    ("6.4 Second derivative test, its failure and the choice of test (pp. 166 to 167)",
     "High", "Comparative: what $f''(c)$ can and cannot decide",
     "Predict from two numbers, probe both sides, fill a ledger for both tests, build look-alike functions; Cat. 11",
     "Yes (Tool 3)",
     "Gate A: abstract meaning of $f''(c)$, documented misconceptions ($f'' = 0$ means neither; extrema only where $f' = 0$) "
     "and two linked registers. Gate B: counterexample construction. Gate C: all four checks pass."),
    ("6.4 Applied maxima and minima: modelling, domain and rejected roots; boxes from sheets (pp. 167 to 171)",
     "High", "Modelling: from an object to a function, a domain and a best value",
     "Fold trial boxes, estimate, build the function and domain, design a sheet backwards; Cat. 12",
     "Yes (Tool 4)",
     "Gate A: object, formula and graph must be linked, and roots outside the domain are often accepted. Gate B: modelling "
     "and constraint optimisation. Gate C: the whole modelling cycle exceeds a video with a worked example."),
    ("6.4 Applied problems on fixed sums, distances and plane figures (pp. 167 to 171)",
     "Medium", "Setting up one variable and proving a statement about the best shape",
     "None; N/A",
     "No",
     "The modelling cycle is already acted out in Tool 4. These cases are proofs and calculations best learnt from annotated "
     "solutions (Gate C11, anti-pattern 15)."),
    ("6.4 Optimising fitted solids through a cross-section (pp. 170 to 171)",
     "High", "Spatial: find the link between two solids in a slice, then optimise on the allowed domain",
     "Pull the apex of a cone round a ball, match similar triangles, find the least volume; Cat. 5",
     "Yes (Tool 9)",
     "Gate A: a three dimensional barrier, linked solid, section and graph, and wrong domains. Gate B: manipulation and "
     "optimisation under a constraint. Gate C: a spatial link with no end points differs from the flat sheet of Tool 4; the "
     "pair of solids chosen leaves the chapter's own proofs to the student."),
    ("6.4.1 Absolute maximum and minimum, the two theorems on closed intervals and the working rule (pp. 171 to 173)",
     "High", "Dynamic: see the greatest and least values move with the interval",
     "Drag and open the ends of an interval, flag the extreme values, construct intervals to order; Cat. 3",
     "Yes (Tool 5)",
     "Gate A: a documented misconception (the greatest value is always where $f' = 0$), existence that depends on open or "
     "closed ends, and linked graph and table. Gate B: hypothesis-breaking examples. Gate C: its action, changing the domain, "
     "differs from the local probing of Tool 3."),
    ("6.4.1 Corners on a closed interval (pp. 172 to 174)",
     "Medium", "Applying the rule with care",
     "The curve with a corner in Tool 5; Cat. 3",
     "Merge into Tool 5",
     "The corner is the second preset of Tool 5."),
    ("6.4.1 Intervals without end points and functions that repeat (pp. 173 to 175)",
     "Medium", "Arguing from the sign of the derivative over a whole line",
     "None; N/A",
     "No",
     "Written arguments from a sign are symbolic work for videos and worked examples (Gate C12)."),
    ("6.4.1 Working back from a given extreme value to an unknown constant (pp. 172 and 176)",
     "Medium", "Testing whether the constant given by a zero slope really works",
     "Tune constants to place an extreme value, move the end and the target to find the tie, refute with a better point; Cat. 13",
     "Yes (Tool 10)",
     "Gate A: a documented misconception (a zero slope settles it) and linked derivative graph, graph and values. Gate B: "
     "construction under constraints and refutation. Gate C: its goal is an unknown constant, built to order and then tried "
     "against a moved end and target, where Tool 5 studies the extreme values of set functions; the margin over a video with "
     "a worked example is the smallest in the chapter."),
    ("Miscellaneous examples, Miscellaneous Exercise and Summary (pp. 177 to 186)",
     "Medium", "Choosing the method in mixed questions",
     "None; N/A",
     "No",
     "Gate B fails: choosing and carrying out a method belongs to questions and review; a tool would retype exercises "
     "(anti-pattern 15)."),
]
