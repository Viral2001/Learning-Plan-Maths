# -*- coding: utf-8 -*-
"""Class 12, Chapter 2 (Inverse Trigonometric Functions): the interactive tools, written to the Interactive Math Tool
Design Framework (21 fields).

Six tools, two in each teaching module (see TRIAGE for what gets none). Ids already published are kept:
  T01  Windows on sine and cosine, and the branch each one gives   (Cat. 2,  UI 1, Construct -> Test -> Compare -> Refine)
  T02  Principal arcs of tan, cot, sec and cosec on the circle     (Cat. 5,  UI 2, Explore -> Investigate -> Challenge)
  T03  The two round trips of a function and its inverse           (Cat. 11, UI 7, Predict -> Experiment -> Observe -> Explain)
  T04  Where a substitution identity breaks                        (Cat. 10, UI 3, Problem -> Interaction -> Mathematical Insight)
  T05  The arm angle behind a sine or cosine sensor reading        (Cat. 14, UI 4, Observe -> Manipulate -> Discover -> Apply)
  T06  The order of principal values across a gap                  (Cat. 4,  UI 1, Predict -> Experiment -> Observe -> Explain)
HOME: T01 'Where Can Sine Be Inverted?' (M1), T05 'Principal Value and the Symbol' (M1), T02 'Reciprocals and a Gap' (M2),
T06 'Inverse Cotangent' (M2), T03 'Does the Inverse Always Undo?' (M3), T04 'Why the Interval Matters' (M3).
M4 is mixed revision and gets no tool.
"""
from dsl import tool

SUBJECT = "Class 12 Mathematics"
CHAPTER_NAME = "Chapter 2: Inverse Trigonometric Functions"

# Slate #94A3B8 is only 2.56:1 on white, so it is kept for the grid; the other ratios were checked numerically.
CONTRAST = (r"Contrast at least 4.5:1 for text and 3:1 for lines and markers. Slate #94A3B8 reaches only 2.56:1 on white, so it "
            r"is used for the grid alone; every slate line, tick or label that carries information is dark slate #334155 "
            r"(10.35:1). Light mode is the default. The optional dark mode (canvas #0F172A, rail #1E293B) swaps the tokens for "
            r"cobalt #60A5FA, magenta #F472B6, teal #2DD4BF, amber #FBBF24 and informative slate #CBD5E1, each at least 5.5:1 "
            r"against both.")
QUIET = (r"Animation is only functional and lasts 150 to 250 ms. The tool is silent, never autoplays, loads in under 1.5 s and "
         r"shows no points or scores. Undo and Reset are visible in every tab, each tab has one prompt of at most 15 words, "
         r"and there is no instruction paragraph.")
TOUCH = (r"Touch targets at least 44 by 44 px. Full keyboard operation: Tab moves between controls, the arrow keys move the "
         r"focused handle by one step, Enter presses a button or commits a choice, Control+Z undoes.")
KATEX = r"All maths is typeset with KaTeX, and every changing number uses tabular numerals so that nothing shifts sideways."
FRAME = (r"The tool opens full screen or in an expandable full screen, never as a small card inside scrolling text. Curves are 2 "
         r"to 2.5 px, axes dark slate #334155 at 1.5 px with arrowheads and italic labels, gridlines 1 px, angle axes ticked in "
         r"multiples of $\pi$, labels beside their objects and no corner legend. Draggable points and handles have a 10 to 12 px "
         r"core with a soft halo, a grab cursor and their live value while dragged, except a value that a challenge hides until "
         r"Test. The main action button is solid, toggles are outlined, and Undo and Reset carry an icon and a label. On first "
         r"entry to a tab its prompt sits beside the active object; the gesture hint, display toggles, hints and formal notes "
         r"open only on demand. Feedback appears on the canvas and in the one-line strip, never as a red pop-up.")


# =====================================================================================================================
# T01  Windows on sine and cosine, and the branch each one gives
# =====================================================================================================================
T01 = tool(
    tid="M12-CH02-T01",
    name="Invertible Windows on the Wave",
    class_subject=SUBJECT,
    chapter=CHAPTER_NAME,
    reference="section 2.2, pages 19 to 21",
    concept=r"Restricting $\sin$ or $\cos$ to an interval on which it is one-one and onto $[-1, 1]$, and the branch of the "
            r"inverse that the chosen interval produces.",
    category="Cat. 2: Mathematical Construction Environment",
    ui_pattern="UI 1: Graph Exploration Interface",
    objective=r"Construct intervals on which $\sin$ and $\cos$ are one-one and onto $[-1, 1]$, and infer how the choice of "
              r"interval changes the angle that the inverse returns.",
    experience=r"The student drags the two ends of a window along the wave and sweeps a level line to see how often each "
               r"height is met inside it. A window passes only when every height from $-1$ to $1$ is met exactly once, and "
               r"several different windows pass for the same function. Swapping the coordinates then shows that each passing "
               r"window gives its own branch of the inverse, so one input can come back as different angles.",
    initial_screen=(
        r"Tab 1 (Construct) is open in light mode on a 1280 by 720 reference screen, with Undo and Reset at the right end of "
        r"the tab bar. The left 68% is the canvas; the narrow right 32% is the control rail. In the canvas the wave plane shows "
        r"$y = \sin x$ as a solid cobalt (#1D4ED8) curve for $-2\pi \le x \le 2\pi$ and $-1.6 \le y \le 1.6$, aspect 1:1, with "
        r"$x$ ticks every $\frac{\pi}{2}$ and the lines $y = 1$ and $y = -1$ dotted. A window is shaded in teal (#0F766E) from "
        r"$a = -\frac{\pi}{6}$ to $b = \frac{\pi}{3}$, with a round handle at each end on the axis, and the piece of the wave "
        r"inside it is drawn thicker. A level line at $y = \frac{3}{10}$ crosses the plane in dashed dark slate. Beside the $y$ "
        r"axis a height bar from $-1$ to $1$ is solid where the window reaches and dashed where it does not. To the right of the "
        r"wave plane stands an empty tall panel, headed Swapped, with horizontal range $-1.6$ to $1.6$, vertical range $-2\pi$ "
        r"to $2\pi$ and the same unit length. One thin angle cursor is shared by the two planes: while the pointer is on either "
        r"angle axis, the same angle is marked on the other. The rail shows the function switch, the prompt, the readout "
        r"$[a, b] = [-\frac{\pi}{6}, \frac{\pi}{3}]$, the two verdict lines 'one-one: yes' and 'onto $[-1, 1]$: no', the counter "
        r"'level $\frac{3}{10}$: met 1 time in the window', and an empty one-line feedback strip, called the strip below."),
    objects=[
        ("Function switch", "two-way segmented choice",
         r"$\sin$ or $\cos$. Default $\sin$. Switching keeps the two window ends."),
        ("Window handles", "two draggable end handles on the angle axis",
         r"Ends $a < b$ of a closed interval. Each end is $\frac{k\pi}{6}$ with $k$ an integer from $-12$ to $12$; snap radius "
         r"12 px. Default $a = -\frac{\pi}{6}$, $b = \frac{\pi}{3}$. The shortest window is $\frac{\pi}{6}$. The pair counts as "
         r"one control."),
        ("Level line", "draggable horizontal line",
         r"Height $h$ from $-\frac{6}{5}$ to $\frac{6}{5}$ in steps of $\frac{1}{10}$, with magnetic ticks at $-1$, $0$ and $1$. "
         r"Default $h = \frac{3}{10}$. Tapping the value opens a box that accepts a decimal or a fraction in this range, moved to "
         r"the nearest tenth with a note."),
        ("Swap button", "toggle button",
         r"Draws or removes, in the Swapped panel, the point $(f(x), x)$ for every point $(x, f(x))$ of the windowed piece. Off "
         r"on load."),
        ("Input probe", "draggable vertical line in the Swapped panel",
         r"Input $k$ from $-1$ to $1$ in steps of $\frac{1}{5}$. Default $k = \frac{1}{5}$. Tapping the value opens a box that "
         r"accepts a decimal or a fraction, moved to the nearest fifth. Active only while a swapped piece is drawn."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3. Tier 1 is selected on first opening. A completed tier shows the word done."),
        ("Test button", "solid primary button",
         r"Challenge tab only. Checks the committed window, and the function where it is free."),
    ],
    representations=["wave plane with window, level line and height bar",
                     "Swapped panel with the input probe",
                     "interval, verdict and angle readout"],
    actions=[
        r"Drag either end of the window along the angle axis.",
        r"Drag the level line up and down and read how often it meets the wave inside the window.",
        r"Switch between $\sin$ and $\cos$.",
        r"Press Swap to turn the windowed piece into a curve in the Swapped panel.",
        r"Drag the input probe across the swapped curves and read the angles it meets.",
        r"Pick a challenge tier, build the window it asks for and press Test.",
    ],
    behaviour=[
        r"Each window end snaps to the grid $\frac{k\pi}{6}$, $-12 \le k \le 12$. An end cannot pass the other end or leave "
        r"$[-2\pi, 2\pi]$; it stops one step short.",
        r"The level line stops at $\pm\frac{6}{5}$. Beyond $1$ or below $-1$ the counter reads 'met 0 times: the wave never "
        r"reaches this height'.",
        r"In Construct and Compare the height bar, the verdict lines and the crossing marks follow every change with no delay.",
        r"In Compare, while Swap is on, the swapped copy of the current piece follows the window. When a window passes and the "
        r"handle is released, that swapped piece is also kept as a thin labelled copy. Copies belong to their function and only "
        r"those of the current function are drawn; at most 3 per function, the oldest dropped first.",
        r"In Refine the height bar, the verdicts, the counter, the level line and the swapped copy of the student's window stay "
        r"hidden until Test is pressed, and hide again after the next change. Only the wave, the window and the interval "
        r"readout stay live. No copy "
        r"kept in Compare is drawn in Refine.",
        r"Every tier starts with the window $[-\frac{\pi}{6}, \frac{\pi}{6}]$. Tier 1 locks the function to $\cos$, tier 2 to "
        r"$\sin$, tier 3 starts on $\sin$ with the switch free and shows the mystery curve in the Swapped panel.",
        r"Test has no attempt limit and the window stays editable afterwards. Each press of Test counts as one attempt of that "
        r"tier; Undo does not lower the count.",
        r"The shared angle cursor marks an angle only; it shows no height, verdict or branch value.",
    ],
    rules=[
        r"Turning points: $\sin$ has them at $x = \frac{\pi}{2} + m\pi$ and $\cos$ at $x = m\pi$, with $m$ an integer.",
        r"The function is one-one on $[a, b]$ exactly when no turning point lies strictly between $a$ and $b$. A turning point "
        r"at an end is allowed.",
        r"The function is onto $[-1, 1]$ on $[a, b]$ exactly when the window contains a point with value $1$ and a point with "
        r"value $-1$. The heights reached form the closed interval from the least to the greatest of $f(a)$, $f(b)$ and the "
        r"values at turning points inside; all of these are among $0$, $\pm\frac{1}{2}$, $\pm\frac{\sqrt{3}}{2}$, $\pm 1$.",
        r"A window passes when both hold, which happens exactly when $a$ and $b$ are neighbouring turning points. On this axis "
        r"the passing windows are, for $\sin$: $[-\frac{3\pi}{2}, -\frac{\pi}{2}]$, $[-\frac{\pi}{2}, \frac{\pi}{2}]$, "
        r"$[\frac{\pi}{2}, \frac{3\pi}{2}]$; for $\cos$: $[-2\pi, -\pi]$, $[-\pi, 0]$, $[0, \pi]$, $[\pi, 2\pi]$. The tool never "
        r"lists them before the student has found them.",
        r"Counter: the number of $x$ in $[a, b]$ with $f(x) = h$. It is $0$ when $\vert h\vert > 1$; a height touched at a crest "
        r"or trough is counted once.",
        r"The swapped piece is the set of points $(f(x), x)$ with $a \le x \le b$. It is the graph of a function with domain "
        r"$[-1, 1]$ exactly when every probe position meets it exactly once, which is the passing condition again.",
        r"For a passing window the branch value at $k$ is the one $y \in [a, b]$ with $f(y) = k$. It is shown exactly for "
        r"$k = -1$, $0$, $1$ and otherwise to two decimals after the sign $\approx$. No acceptance rule uses a decimal.",
        r"Principal value branches: range $[-\frac{\pi}{2}, \frac{\pi}{2}]$ for $\sin^{-1}$ and $[0, \pi]$ for $\cos^{-1}$. When "
        r"such a window is kept, its copy is tagged 'principal value branch'.",
        r"All acceptance tests compare the integers $k$ of the two window ends.",
    ],
    visual_response=[
        (r"Drags a window end",
         r"The teal band and its end lines move; the piece of the wave inside is thickened; each turning point strictly inside "
         r"gets an amber (#B45309) diamond; the height bar repaints within 150 ms and the two verdict lines update."),
        (r"Moves the level line",
         r"Every crossing inside the window gets a filled circle with its own number 1, 2, 3, crossings outside are hollow, and "
         r"the counter changes in the same frame."),
        (r"Switches the function",
         r"The wave morphs over 200 ms into the other wave; the window ends stay and all marks are recomputed."),
        (r"Presses Swap",
         r"Over 250 ms the windowed piece reflects into the Swapped panel as a solid magenta (#BE185D) curve labelled with its "
         r"window, while a dashed copy of the piece stays on the wave. The axis labels there read input and angle."),
        (r"Moves the input probe",
         r"Each meeting point with the current swapped curve and with each kept copy gets a dot and its angle. A failing current "
         r"window reads 'meets 2 points: not a function' (with the true number) or 'meets nothing: no value for this input'."),
        (r"Builds a passing window in Construct or Compare",
         r"Both end handles get an amber ring and the badge 'inverts on $[a, b]$' appears; the Swap button (in Construct, the "
         r"Compare tab) is outlined once."),
        (r"Presses Test in Refine",
         r"The height bar, verdicts and crossing marks of the committed window appear, its swapped curve is drawn in magenta "
         r"beside any target curve (dashed cobalt), and each condition of the tier gets a teal tick with its words or a "
         r"magenta cross with the point of the wave that breaks it."),
    ],
    feedback=[
        (r"Parameter change: moves an end, the level line, the probe or the function",
         r"Immediate in Construct and Compare: marks, bar, counter and any swapped curve change within 150 ms, and the previous "
         r"window stays as a faint dashed outline until the next move."),
        (r"Correct move: a window that meets the tier",
         r"Delayed until Test. Tier 1 and tier 2: 'Every height from $-1$ to $1$ is met exactly once between your ends, so this "
         r"window carries a branch of the inverse.' Tier 2 adds the angle at $k = -\frac{3}{5}$ and the words 'positive, "
         r"although the input is negative'. Tier 3: the swapped curve lands on the target and the strip reads 'Same function, "
         r"same window, same branch.'"),
        (r"Incorrect move: a window that does not meet the tier",
         r"Delayed until Test. The student's own swapped curve is drawn. If a height is met twice, the level line moves to such "
         r"a height and marks both crossings; if heights are missing, they stay dashed on the bar; if the window passes but "
         r"misses the extra condition, the strip states what it does, for example 'This branch sends $-\frac{7}{10}$ to a "
         r"negative angle.' The strip never says 'wrong'."),
        (r"Invalid build: an end pushed past the other end or off the axis, or a level beyond $\pm 1$",
         r"The handle resists and stays one step short, or the counter explains that the wave never reaches the height. No error "
         r"dialog opens."),
        (r"Relationship reached: a second passing window of the same function is kept",
         r"The probe shows both angles at the same input and a one-line callout reads 'two windows, two branches: one input, two "
         r"angles'."),
        (r"Pattern discovered: three passing windows found",
         r"The strip asks once, without answering: 'What do the two ends of every passing window have in common?'"),
        (r"Stuck: three Tests that do not meet the tier, or 45 s without a change",
         r"The three hint tiers are offered one at a time from a drawer; nothing opens by itself."),
        (r"Challenge completed: Test accepts the tier",
         r"Delayed until Test. An insight card opens on the canvas with the accepted window beside its swapped curve, the number "
         r"of Tests used in this tier and the invariant: tier 1, 'cosine climbs from $-1$ to $1$ between your ends without "
         r"turning back'; tier 2, 'sine falls from $1$ to $-1$ between your ends, so the negative input is returned as a "
         r"positive angle'; tier 3, 'cosine falls from $1$ to $-1$ on this window, and it draws exactly the target'. It then "
         r"offers an edge case in Compare: after tier 1 the cosine window $[\frac{2\pi}{3}, \frac{5\pi}{3}]$, as long as a "
         r"passing one, with the question why it fails; after tier 2 the probe on the accepted branch at $k = \frac{3}{5}$, a "
         r"positive input that also returns an angle above $\frac{\pi}{2}$; after tier 3, Open sandbox."),
        (r"Timing",
         r"Immediate in Construct and Compare. Delayed in Refine: nothing about the window is judged until Test."),
    ],
    hints=[
        r"Tier 1, visual spotlight: in Construct and Compare it pulses once the unreached part of the height bar or, when nothing "
        r"is unreached, two points of the window that share a height (for a passing window, its two ends). In challenge tier 1 it pulses the part of the cosine wave "
        r"with $x \ge \pi$, in challenge tier 2 the line $y = -\frac{3}{5}$ across the whole wave, in challenge tier 3 the two "
        r"end points of the target curve. It never moves a window end.",
        r"Tier 2, conceptual nudge: 'What happens to the heights just below a crest that lies inside your window?' In challenge "
        r"tier 2: 'At which places does the wave have height $-\frac{7}{10}$, and which of those places are positive angles?' In "
        r"challenge tier 3: 'The target passes through $(-1, -\pi)$. Which of the two waves has height $-1$ at the angle "
        r"$-\pi$?'",
        r"Tier 3, worked micro-step: in Construct and Compare the tool moves the left end to the nearest turning point, at or to "
        r"its left, from which a passing window fits on the axis (if there is none, to the first such point on its right), "
        r"carrying the right end one step ahead if needed, and the student places the right end. In challenge tier 1 it sets the "
        r"left end at $\pi$. In challenge tier 2 it "
        r"marks the one place with positive angle at height $-\frac{7}{10}$ between $\pi$ and $\frac{3\pi}{2}$ and the student "
        r"builds a passing window round it. In challenge tier 3 it writes $\cos(-\pi) = -1$ for the first end point and the "
        r"student sets the function and both ends.",
    ],
    flow="Construct -> Test -> Compare -> Refine",
    phases=[
        dict(name="Tab 1 Construct",
             purpose=r"Build windows and test each with the level line for one-one and onto.",
             prompt="Build a window where each height from $-1$ to $1$ appears once.",
             controls=["Function switch", "Window handles", "Level line"], feedback="immediate"),
        dict(name="Tab 2 Compare",
             purpose=r"Swap passing windows into branches and compare the angles they give for one input.",
             prompt="Swap two passing windows, then compare their angles with the probe.",
             controls=["Window handles", "Swap button", "Input probe"], feedback="immediate"),
        dict(name="Tab 3 Refine",
             purpose=r"Construct a window to a stated requirement, commit it, and refine it from what Test shows.",
             prompt="Build the window the task asks for, then press Test.",
             controls=["Challenge selector", "Function switch", "Window handles", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Build a window with $a \ge \pi$ on which $\cos$ is one-one and onto $[-1, 1]$.",
         r"Accepted at Test exactly when $a = \pi$ and $b = 2\pi$. A window that passes but starts left of $\pi$ is shown as a "
         r"branch, with the words 'this window starts before $\pi$'. A failing window shows the repeated or missing heights."),
        ("Boundary or misconception",
         r"Build a window for $\sin$ whose branch exists and sends the negative input $-\frac{7}{10}$ to a positive angle.",
         r"Accepted at Test exactly when $a = \frac{\pi}{2}$ and $b = \frac{3\pi}{2}$; the angle shown is $\approx 3.92$. The "
         r"windows $[-\frac{\pi}{2}, \frac{\pi}{2}]$ and $[-\frac{3\pi}{2}, -\frac{\pi}{2}]$ pass but give $\approx -0.78$ and "
         r"$\approx -2.37$, which the strip states. A window that is not one-one or not onto is shown with the fault."),
        ("Inverse or synthesis",
         r"The Swapped panel shows a curve falling from $(-1, -\pi)$ to $(1, -2\pi)$. Build the function and the window that "
         r"produce it.",
         r"Accepted at Test exactly when the function is $\cos$ with $a = -2\pi$ and $b = -\pi$. Any other choice draws its own "
         r"swapped curve over the dashed target, so the difference in end points or direction is visible."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the last passing window the student committed or kept (with none yet, it "
        r"shows the current window with its two verdicts and leaves the sentence blank). It draws the wave "
        r"piece beside its swapped curve and fills in: 'On $[a, b]$ the function is one-one and onto $[-1, 1]$, so it has an "
        r"inverse there: a branch with range $[a, b]$.' It lists the angle that each kept branch gives for the probe input, and "
        r"closes with: 'Every passing window runs from one turning point to the next. The principal value branch has range "
        r"$[-\frac{\pi}{2}, \frac{\pi}{2}]$ for $\sin^{-1}$ and $[0, \pi]$ for $\cos^{-1}$.' Exit actions: Open sandbox "
        r"(Compare with the kept branches) and Next practice problem."),
    reset=(
        r"Undo reverses the last single action (one end move, level move, probe move, function switch, Swap press or Test), up to "
        r"30 steps. Reset opens a menu: Reset View restores $h = \frac{3}{10}$ and $k = \frac{1}{5}$, switches Swap off and keeps "
        r"the window; Reset Phase restores the opening state of the current tab, including the default window and no kept "
        r"copies; New Case switches to the other function with its window reset to $[-\frac{\pi}{6}, \frac{\pi}{3}]$ in Construct "
        r"and Compare, and moves to the next tier in Refine. Completed tiers stay marked until a full reload."),
    constraints=[
        r"Colour tokens: wave cobalt #1D4ED8 (solid); swapped curve magenta #BE185D (solid, labelled; kept copies thin and "
        r"dash-dotted with their windows written beside them); window teal #0F766E (shaded, solid end lines); turning points "
        r"amber #B45309 diamonds; level line dashed dark slate; grid slate #94A3B8. State is never shown by colour alone.",
        CONTRAST,
        r"Both planes keep a 1:1 aspect ratio and share one unit length, so the swapped curve is a true reflection of the piece.",
        r"At most 4 primary controls are visible in any tab and at most 3 linked representations. The canvas takes at least 65% "
        r"of the viewport.",
        KATEX,
        TOUCH,
        QUIET,
        FRAME,
    ],
    minutes=12,
)


# =====================================================================================================================
# T02  Principal arcs of tan, cot, sec and cosec on the unit circle
# =====================================================================================================================
T02 = tool(
    tid="M12-CH02-T02",
    name="Four Inverses on One Circle",
    class_subject=SUBJECT,
    chapter=CHAPTER_NAME,
    reference="section 2.2, pages 21 to 25",
    concept=r"The principal arc of $\tan$, $\cot$, $\sec$ and $\operatorname{cosec}$: every value the ratio can take is "
            r"produced there by exactly one angle, some numbers are produced by no angle, and some angles are never returned.",
    category="Cat. 5: Geometric Manipulation Tool",
    ui_pattern="UI 2: Geometry Construction Interface",
    objective=r"Locate on the principal arc the one angle at which $\tan$, $\cot$, $\sec$ or $\operatorname{cosec}$ takes a "
              r"chosen value, and infer which inputs each inverse refuses and which angles it never returns.",
    experience=r"The student drags a point round the unit circle and watches a straight line from it mark the value of a ratio "
               r"on a fixed line. Lines through the centre can mark every real number, while a line touching the circle never "
               r"marks a number strictly between $-1$ and $1$ on either axis. Hunting for a chosen mark then shows that two "
               r"points of the circle may produce it, and only the one on the principal arc is the value of the inverse.",
    initial_screen=(
        r"Tab 1 (Explore) is open in light mode on a 1280 by 720 reference screen, with Undo and Reset at the right end of the "
        r"tab bar. The left 75% is one edge to edge canvas. A slim primitive bar along its top holds the four function chips, with "
        r"$\tan$ selected; below it lies a 1:1 plane with $-3.5 \le x \le 3.5$ and $-2.5 \le y \le 2.5$ holding the unit "
        r"circle, captioned 'unit circle, as in earlier work on trigonometric functions'. "
        r"The principal arc of $\tan^{-1}$, the right half of the circle, is a thick teal (#0F766E) arc with hollow rings at "
        r"$\pm\frac{\pi}{2}$. The point $P$ sits at $\theta = \frac{\pi}{9}$. The line through $O$ and $P$, solid cobalt "
        r"(#1D4ED8), meets the dashed dark slate line $x = 1$ at a magenta (#BE185D) square marked $\approx 0.364$. Under the "
        r"plane a value strip from $-6$ to $6$ is blank except for a tick at that number. The right 25% holds an invariant card "
        r"with the readout $\theta = \frac{\pi}{9}$, $\tan\theta \approx 0.364$, 'arc in use: "
        r"$(-\frac{\pi}{2}, \frac{\pi}{2})$', then the prompt and an empty one-line feedback strip, called the strip below."),
    objects=[
        ("Function switch", "four segmented chips",
         r"$\tan$, $\cot$, $\sec$, $\operatorname{cosec}$. Default $\tan$. The principal arc and the construction line change "
         r"with the chip."),
        ("Point P", "draggable point on the unit circle",
         r"Angle $\theta \in (-\pi, \pi]$ in steps of $\frac{\pi}{180}$, with a magnetic snap within $\frac{\pi}{60}$ to the "
         r"sixteen positions that are multiples of $\frac{\pi}{6}$ or $\frac{\pi}{4}$. It can also be parked on the centre, "
         r"which reads 'no angle'. Default $\theta = \frac{\pi}{9}$."),
        ("Input handle", "draggable marker on the value strip",
         r"Input $k$ from $-6$ to $6$ in steps of $\frac{1}{20}$, with magnetic ticks at $-1$, $0$ and $1$. Default "
         r"$k = \frac{3}{2}$. Tapping the value opens a box that accepts a decimal or a fraction in this range, moved to the "
         r"nearest twentieth with a note."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3. Tier 1 is selected on first opening. A completed tier shows the word done."),
        ("Test button", "solid primary button",
         r"Challenge tab only. Checks the committed position of $P$, or the committed input in tier 3."),
    ],
    representations=["unit circle with the principal arc and the construction line",
                     "value strip with painted values and the input marker",
                     "symbolic readout of the angle and the ratio"],
    actions=[
        r"Drag $P$ round the circle and watch where its line marks the number.",
        r"Switch among $\tan$, $\cot$, $\sec$ and $\operatorname{cosec}$ and paint each principal arc.",
        r"Set an input on the value strip and move $P$ until the construction marks it.",
        r"Park $P$ on the centre to declare that no angle gives an input.",
        r"Pick a challenge tier, commit a point or an input and press Test.",
    ],
    behaviour=[
        r"$P$ follows the pointer's direction from $O$ and stays on the circle. Released within 20 px of the centre it parks "
        r"there and reads 'no angle'.",
        r"In Explore the value strip is painted only while $P$ moves on the principal arc; a move across a hole or an open end "
        r"does not join the two sides. Each function has its own paint, kept until a reset.",
        r"Marks with absolute value above $6$ are shown as an arrowhead at the end of the strip with the number beside it; a "
        r"mark outside the plane is shown by an arrow on the edge of the plane.",
        r"In Investigate, within $\frac{\pi}{90}$ of an angle whose ratio equals the input, $P$ snaps to that angle (this snap "
        r"overrides the sixteen positions), shown to three decimals unless it is one of them. There is no snap when no angle "
        r"gives the input. Parking $P$ on the centre is answered at once: for an allowed input the principal arc is painted past "
        r"the input's mark; for a refused input the strip reads 'no point makes this mark'.",
        r"In Challenge nothing snaps to a solution; only the sixteen positions snap. The teal principal arc, the construction "
        r"line, its mark, the ratio readout and all earlier paint on the value strip are hidden until Test; the angle readout "
        r"stays.",
        r"Tier 2 has two parts shown one after the other; tier 3 hides $P$ and frees the input handle.",
        r"Test has no attempt limit and the answer stays editable afterwards. Each press of Test counts as one attempt of that "
        r"tier; Undo does not lower the count.",
    ],
    rules=[
        r"$P = (\cos\theta, \sin\theta)$.",
        r"$\tan$: the line $OP$ meets $x = 1$ at $(1, \tan\theta)$. At $\theta = \pm\frac{\pi}{2}$ the two lines are parallel "
        r"and $\tan\theta$ is not defined.",
        r"$\cot$: the line $OP$ meets $y = 1$ at $(\cot\theta, 1)$. At $\theta = 0$ and $\pi$ the lines are parallel and "
        r"$\cot\theta$ is not defined.",
        r"$\sec$: the line touching the circle at $P$, $x\cos\theta + y\sin\theta = 1$, meets the $x$ axis at $(\sec\theta, 0)$. "
        r"At $\theta = \pm\frac{\pi}{2}$ it is parallel to that axis and $\sec\theta$ is not defined.",
        r"$\operatorname{cosec}$: the same touching line meets the $y$ axis at $(0, \operatorname{cosec}\theta)$. At $\theta = 0$ "
        r"and $\pi$ it is parallel to that axis and $\operatorname{cosec}\theta$ is not defined.",
        r"Principal arcs: $\tan^{-1}$: $(-\frac{\pi}{2}, \frac{\pi}{2})$; $\cot^{-1}$: $(0, \pi)$; $\sec^{-1}$: "
        r"$[0, \pi] - \{\frac{\pi}{2}\}$; $\operatorname{cosec}^{-1}$: $[-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$. Included ends "
        r"are filled dots; excluded ends and holes are hollow rings.",
        r"For $\tan$ and $\cot$ every real $k$ is marked by exactly two opposite points, one of them on the principal arc.",
        r"For $\sec$ and $\operatorname{cosec}$: no point when $\vert k\vert < 1$; exactly one point when $\vert k\vert = 1$; two "
        r"mirror points when $\vert k\vert > 1$, one of them on the principal arc. A touching line has no point inside the "
        r"circle, so it cannot cross an axis strictly between $-1$ and $1$.",
        r"The value of the inverse at $k$ is the angle of the one point on the principal arc whose mark is $k$.",
        r"Ratios are exact at the sixteen positions and otherwise shown to three decimals after the sign $\approx$. Acceptance "
        r"tests compare whole multiples of $\frac{\pi}{180}$, the parked state, or the grid value of $k$.",
    ],
    visual_response=[
        (r"Drags $P$",
         r"The construction line and its magenta square move with $P$ in the same frame, the readout updates, and on the "
         r"principal arc the strip is painted solid magenta between the previous and the new mark."),
        (r"Moves $P$ towards a position where the ratio is not defined",
         r"The line tilts towards parallel, the mark runs off the strip as an arrowhead, and at the position itself the readout "
         r"reads 'not defined' beside an amber (#B45309) pair of parallel strokes."),
        (r"Switches the function",
         r"The principal arc, its filled and hollow ends and the construction line change over 200 ms; $P$ stays where it is."),
        (r"Moves the input handle",
         r"An amber triangle marks $k$ on the strip and on the matching line of the plane; nothing else is solved for the student."),
        (r"Brings the mark onto the input in Investigate",
         r"The triangle and the square coincide with a 150 ms snap. The point is labelled 'on the principal arc' or, with a dashed "
         r"outline, 'same mark, off the principal arc'."),
        (r"Presses Test",
         r"The construction line from the committed point is drawn with its true mark beside the target triangle, and a mark that "
         r"meets the target locks onto it with a 150 ms snap; the principal arc is outlined; in tier 3 both points for the committed input are drawn with their angles on one circle, labelled "
         r"$\cot^{-1}k$ (solid) and $\sec^{-1}k$ (dashed)."),
    ],
    feedback=[
        (r"Parameter change: moves $P$, the input or the function",
         r"Immediate in Explore and Investigate: line, mark, readout and paint change within 150 ms; the previous construction "
         r"line stays faint until the next move."),
        (r"Correct move: the commitment meets the tier",
         r"Delayed until Test. Tier 1: 'This point marks $-\sqrt{2}$ and lies on the principal arc, so it is $\sec^{-1}(-\sqrt{2})$.' "
         r"Tier 2: 'The mark is right and the point lies in $(0, \pi)$', then 'No touching line crosses an axis at "
         r"$\frac{3}{7}$, so no angle exists.' Tier 3: 'Both angles pass $\frac{3\pi}{4}$ for your input.'"),
        (r"Incorrect move: right mark but off the principal arc",
         r"Delayed until Test. The student's line is drawn and lands on the target mark; the strip reads 'this point gives the "
         r"same mark but lies outside' followed by the principal range of that function."),
        (r"Incorrect move: a different mark",
         r"Delayed until Test. The mark made by the student's point or input is drawn beside the target with both numbers, and the "
         r"signed gap between them is labelled. The strip never says 'wrong'."),
        (r"Invalid build: a position with no value, an angle offered for a refused input, or a refusal of an allowed input",
         r"At a parallel position the strip names the two parallel lines. An angle offered where none exists shows its line "
         r"crossing the axis outside $(-1, 1)$. 'No angle' offered for an allowed input is answered by painting the arc past the "
         r"target mark, at once in Investigate and after Test in Challenge."),
        (r"Relationship reached: a principal arc is painted from end to end",
         r"Once every piece of the principal arc has been dragged to within $\frac{\pi}{36}$ of each of its ends, a callout "
         r"names what the strip shows: 'marks run off both ends' for $\tan$ and $\cot$; 'nothing strictly between $-1$ and $1$' for $\sec$ and "
         r"$\operatorname{cosec}$."),
        (r"Pattern discovered: two different functions painted",
         r"The strip asks once, without answering: 'Which numbers did each strip miss, and which angles of the arc can never be "
         r"returned?'"),
        (r"Stuck: three Tests that do not meet the tier, or 45 s without a change",
         r"The three hint tiers are offered one at a time from a drawer; nothing opens by itself."),
        (r"Challenge completed: Test accepts the tier",
         r"Delayed until Test. An insight card keeps the accepted construction on the circle, the number of Tests used in this "
         r"tier and the invariant: tier 1, 'two points make this mark and only one of them lies on the principal arc'; tier 2, "
         r"'a line through the centre can mark any number on $y = 1$, but a touching line never crosses an axis strictly between "
         r"$-1$ and $1$'; tier 3, 'both angles pass $\frac{3\pi}{4}$ exactly when $-\sqrt{2} < k < -1$'. It then offers an edge "
         r"case in Investigate: after tier 1 the input $-6$ with $\sec$, whose principal point has crept towards "
         r"$\frac{\pi}{2}$, an angle it never reaches; after tier 2 the input $6$ with $\cot$, whose principal point crowds the "
         r"open end $0$; after tier 3, Open sandbox."),
        (r"Timing",
         r"Immediate in Explore and Investigate. Delayed in Challenge: no mark is drawn for the answer until Test."),
    ],
    hints=[
        r"Tier 1, visual spotlight: pulses once the fixed line or axis that receives the mark and the target triangle on it; in "
        r"challenge tier 3 it pulses the angle $\frac{3\pi}{4}$ on the circle. It never pulses an answer position.",
        r"Tier 2, conceptual nudge: 'Which other point of the circle makes the same mark, and which of the two lies on the "
        r"principal arc?' For an input strictly between $-1$ and $1$ with $\sec$ or $\operatorname{cosec}$: 'Can a line that only "
        r"touches the circle cross an axis inside it?' In challenge tier 3: 'As $k$ moves left from $-1$, which way does each of the two "
        r"points travel?'",
        r"Tier 3, worked micro-step: the tool rewrites the task as one equation and the student finishes. In Investigate it does "
        r"so for the current input (at $k = 0$, without dividing by $k$: for $\cot$ it writes $\cos\theta = 0$, and for $\sec$ or "
        r"$\operatorname{cosec}$ it writes $1 = 0 \cdot \cos\theta$ or $1 = 0 \cdot \sin\theta$). Challenge tier 1: "
        r"$\sec\theta = -\sqrt{2}$ means $\cos\theta = -\frac{1}{\sqrt{2}}$. Challenge "
        r"tier 2, first part: $\cot\theta = -\frac{7}{3}$ means $\tan\theta = -\frac{3}{7}$; second part: "
        r"$\operatorname{cosec}\theta = \frac{3}{7}$ would mean $\sin\theta = \frac{7}{3}$. Challenge tier 3: the tool sets "
        r"$k = -1$, shows the two angles $\frac{3\pi}{4}$ and $\pi$, and the student moves $k$.",
    ],
    flow="Explore -> Investigate -> Challenge",
    phases=[
        dict(name="Tab 1 Explore",
             purpose=r"Paint each principal arc and see which numbers its construction line can mark.",
             prompt="Drag the point along each teal arc and watch the strip fill.",
             controls=["Function switch", "Point P"], feedback="immediate"),
        dict(name="Tab 2 Investigate",
             purpose=r"Work backwards from an input to every point that marks it, then pick the principal one.",
             prompt="Set an input, then find every point that marks it.",
             controls=["Function switch", "Input handle", "Point P"], feedback="immediate"),
        dict(name="Tab 3 Challenge",
             purpose=r"Commit a principal value, a refusal or an input, and read the construction it produces.",
             prompt="Commit your answer for the chosen tier, then press Test.",
             controls=["Challenge selector", "Point P", "Input handle", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Place $P$ at the angle that is $\sec^{-1}(-\sqrt{2})$.",
         r"Accepted at Test exactly when $\theta = \frac{3\pi}{4}$. At $\theta = -\frac{3\pi}{4}$ the mark agrees but the point is "
         r"outside $[0, \pi] - \{\frac{\pi}{2}\}$, which is stated. Any other point shows its own mark beside $-\sqrt{2}$."),
        ("Boundary or misconception",
         r"First place $P$ for $\cot^{-1}(-\frac{7}{3})$. Then place $P$ for $\operatorname{cosec}^{-1}(\frac{3}{7})$, or park it "
         r"on the centre if there is no such angle.",
         r"First part accepted exactly when $\theta$ is $\frac{156\pi}{180}$, $\frac{157\pi}{180}$ or $\frac{158\pi}{180}$. A point "
         r"with $\theta$ from $-\frac{24\pi}{180}$ to $-\frac{22\pi}{180}$ gets the reply that it gives nearly the same mark below "
         r"the axis, outside $(0, \pi)$. Second part accepted exactly when $P$ is parked on the centre. The tier is done when both "
         r"parts are accepted."),
        ("Inverse or synthesis",
         r"Choose one input $k$ for which $\cot^{-1}k$ and $\sec^{-1}k$ are both greater than $\frac{3\pi}{4}$.",
         r"Accepted at Test exactly when $-\sqrt{2} < k < -1$, that is any grid value from $-\frac{7}{5}$ to $-\frac{21}{20}$. At "
         r"$k = -1$ the strip notes that $\cot^{-1}(-1)$ equals $\frac{3\pi}{4}$ and is not greater; for $k \le -\frac{29}{20}$ the "
         r"$\sec^{-1}$ point has not passed $\frac{3\pi}{4}$; for $\vert k\vert < 1$ there is no $\sec^{-1}$ point; for $k \ge 1$ "
         r"both angles are at most $\frac{\pi}{2}$."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the student's own strips. For each function painted it copies the strip, "
        r"writes the inputs reached and refused and the principal range beneath, with a note that an unfinished strip is "
        r"unfinished. It closes with: '$\tan^{-1}$ and $\cot^{-1}$ accept every real number. $\sec^{-1}$ and "
        r"$\operatorname{cosec}^{-1}$ accept only $\mathbf{R} - (-1, 1)$. An angle where the ratio is not defined is never "
        r"returned.' The student's accepted tier answers are listed. Exit actions: Open sandbox (Investigate with the last input) "
        r"and Next practice problem."),
    reset=(
        r"Undo reverses the last single action (one drag of $P$ or of the input, one chip, one Test), up to 30 steps. Reset opens "
        r"a menu: Reset View returns $P$ to $\theta = \frac{\pi}{9}$ and keeps the paint; Reset Phase restores the opening state "
        r"of the current tab and clears its paint and marks; New Case moves to the next function in Explore, to the next of the "
        r"inputs $-4$, $\frac{1}{4}$, $3$ in Investigate, and to the next tier in Challenge. Completed tiers stay marked until a "
        r"full reload."),
    constraints=[
        r"Colour tokens: construction line cobalt #1D4ED8 (solid); mark and painted values magenta #BE185D (square marker, solid "
        r"bar); principal arc teal #0F766E (thick, labelled with its range); input and undefined signs amber #B45309 (triangle, "
        r"parallel strokes); grid slate #94A3B8. State is never shown by colour alone.",
        CONTRAST,
        r"The plane keeps a 1:1 aspect ratio, so the circle is round and a touching line meets the radius at a right angle.",
        r"At most 4 primary controls are visible in any tab and at most 3 linked representations. The canvas takes at least 65% "
        r"of the viewport.",
        KATEX,
        TOUCH,
        QUIET,
        FRAME,
        r"The unit circle is a picture from earlier work used as an aid; the graphs of the four inverses are not redrawn here.",
    ],
    minutes=12,
)


# =====================================================================================================================
# T03  The two round trips of a function and its inverse
# =====================================================================================================================
T03 = tool(
    tid="M12-CH02-T03",
    name="Which Angle Comes Back?",
    class_subject=SUBJECT,
    chapter=CHAPTER_NAME,
    reference="section 2.3, pages 27 to 30",
    concept=r"The round trip $f^{-1}(f(x))$ set against $f(f^{-1}(t))$ for $\sin$, $\cos$ and $\tan$: the second returns every "
            r"allowed number, the first returns the starting angle only when it lies in the principal value branch.",
    category="Cat. 11: Comparison & Analysis Tool",
    ui_pattern="UI 7: Challenge-Based Problem-Solving Interface",
    objective=r"Predict the angle returned by $f^{-1}(f(x))$ for $\sin$, $\cos$ and $\tan$, and compare the two orders of "
              r"composition to infer where each cancellation holds.",
    experience=r"The student commits to the angle that will come back, then sees a level line at height $f(x)$ carry the start "
               r"to the one point of the graph that lies over the principal value branch. Recording many starting angles shows "
               r"that the record stays on the line $y = x$ only inside that branch, while the other order returns every allowed "
               r"number. Changing the function moves the branch, so one starting angle can come back in different ways.",
    initial_screen=(
        r"Tab 1 (Predict) is open in light mode on a 1280 by 720 reference screen, with Undo and Reset at the right end of the "
        r"tab bar. The left 68% is the canvas with two planes stacked on one common angle axis $-\pi \le x \le 2\pi$. The upper "
        r"plane shows $y = \sin x$ in cobalt (#1D4ED8) for $-1.5 \le y \le 1.5$, with the principal value branch "
        r"$[-\frac{\pi}{2}, \frac{\pi}{2}]$ shaded teal (#0F766E) and labelled, and a filled dot on the graph at the starting angle "
        r"$x = \frac{13\pi}{12}$, the visible target of the first task. The lower plane, headed Record, has returned angle $y$ from $-\frac{\pi}{2}$ to $\pi$, the dashed "
        r"dark slate line $y = x$ and no points. Both planes are 1:1. The right 32% rail is the input dock. It shows the chain "
        r"$x = \frac{13\pi}{12}$, "
        r"then $\sin x$, then $\sin^{-1}(\sin x)$ with the last two boxes blank, a vertical returned-angle scale carrying an unplaced "
        r"prediction marker, the disabled Lock prediction button, the prompt and an empty one-line feedback strip, called the "
        r"strip below. No level line is drawn. Tabs 2 to 4 are locked."),
    objects=[
        ("Function switch", "three segmented chips",
         r"$\sin$, $\cos$, $\tan$. Default $\sin$. The graph and the shaded branch change with the chip."),
        ("Order switch", "two-way segmented choice",
         r"Angle first, $f^{-1}(f(x))$, or number first, $f(f^{-1}(t))$. Default angle first."),
        ("Input handle", "draggable point on an axis",
         r"Angle first: $x$ from $-\pi$ to $2\pi$ in steps of $\frac{\pi}{12}$ ($\frac{\pi}{24}$ in Explain), default $\frac{13\pi}{12}$. Number first: $t$ on "
         r"the vertical axis of the upper plane, from $-\frac{3}{2}$ to $\frac{3}{2}$ in steps of $\frac{1}{10}$ for $\sin$ and "
         r"$\cos$, from $-4$ to $4$ in steps of $\frac{1}{2}$ for $\tan$, default $\frac{1}{5}$ for $\sin$ and $\cos$ and $\frac{1}{2}$ "
         r"for $\tan$."),
        ("Prediction marker", "draggable marker on the returned-angle scale",
         r"Values from $-\pi$ to $2\pi$ in steps of $\frac{\pi}{12}$ in Predict and $\frac{\pi}{24}$ in Explain. Unplaced on load and at the start of each prediction task."),
        ("Lock prediction button", "solid primary button",
         r"Predict tab only. Enabled once the marker is placed. One press commits it."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3 of the Explain tab. Tier 1 is selected on first opening. A completed tier shows done."),
        ("Test button", "solid primary button",
         r"Explain tab only. Checks the committed marker, or the committed starting angle in tier 3."),
    ],
    representations=["graph of the chosen function with its branch and level line",
                     "record plane of starting angle against returned angle",
                     "round-trip chain of the current input"],
    actions=[
        r"Place the prediction marker and press Lock prediction.",
        r"Drag the starting angle along the axis and watch the level line find the returned angle.",
        r"Switch among $\sin$, $\cos$ and $\tan$.",
        r"Switch the order to number first and drag the starting number.",
        r"Pick a challenge tier, commit a returned angle or starting angles and press Test.",
    ],
    behaviour=[
        r"Angles snap to $\frac{k\pi}{12}$ with integer $k$ in Predict, Experiment and Observe and to $\frac{k\pi}{24}$ in "
        r"Explain, so no Explain start can be set in an earlier tab; the handle and the marker stop at the ends of their ranges.",
        r"Starts kept for written work: $\sin$ at $\frac{2\pi}{3}$ and $\frac{5\pi}{6}$, $\cos$ at $\frac{7\pi}{6}$, $\tan$ at "
        r"$\frac{3\pi}{4}$ and $\frac{7\pi}{6}$. With one of these on the handle in Experiment or Observe, no level line, ringed "
        r"point or returned value is drawn, no record point is made and the strip reads 'work this start on paper'.",
        r"Before the lock the starting angle is fixed and neither $f(x)$ nor the returned angle is shown. After the lock the "
        r"level line and the chain appear and Tabs 2 to 4 open.",
        r"In Experiment each new starting angle adds one point to the record of the current function; a repeated angle adds none. "
        r"Records of the three functions are kept separately and only the current one is drawn.",
        r"Number first draws no record points. It marks $t$ on the vertical axis, the angle $f^{-1}(t)$ in the branch, and the "
        r"return to height $t$.",
        r"Explain always uses angle first. Each tier fixes its function ($\cos$ in tiers 1 and 3, $\sin$ then $\cos$ in tier 2); "
        r"tiers 1 and 2 fix the start and tier 3 opens with the handle at $x = \frac{\pi}{2}$. The level line, the intersections, "
        r"the chain values and the record are hidden until Test.",
        r"Tier 2 has two parts shown one after the other, each with its own marker. In tier 3 each Test checks the current "
        r"starting angle and lists it if accepted.",
        r"For the upper plane of $\tan$ the range is $-4 \le y \le 4$ with a smaller common unit, still 1:1.",
        r"In Explain the input dock shows, beside Test, the number of Tests used in the current tier, and a Hints button that "
        r"opens the drawer once a hint is offered. Undo does not lower the count.",
    ],
    rules=[
        r"Principal value branches: $[-\frac{\pi}{2}, \frac{\pi}{2}]$ for $\sin^{-1}$, $[0, \pi]$ for $\cos^{-1}$, "
        r"$(-\frac{\pi}{2}, \frac{\pi}{2})$ for $\tan^{-1}$.",
        r"Angle first: $f^{-1}(f(x))$ is the one $y$ in the branch with $f(y) = f(x)$. It equals $x$ exactly when $x$ lies in the "
        r"branch, ends included for $\sin$ and $\cos$.",
        r"Number first: $f(f^{-1}(t)) = t$ for every $t$ in the domain of $f^{-1}$, which is $[-1, 1]$ for $\sin$ and $\cos$ and "
        r"$\mathbf{R}$ for $\tan$. Outside it the chain reads 'not defined' and nothing returns.",
        r"$\tan x$ is not defined at $x = -\frac{\pi}{2}$, $\frac{\pi}{2}$ and $\frac{3\pi}{2}$: the round trip has no value, no "
        r"record point is made and the dot is replaced by a dashed vertical line labelled 'not defined'.",
        r"The level line $y = f(x)$ marks every $x$ in $[-\pi, 2\pi]$ at that height; the one over the branch is ringed.",
        r"The record shows only angles that the student has tried. Its overall shape outside the branch is a preview, is not "
        r"given a formula and is not assessed.",
        r"All angles are exact multiples of $\frac{\pi}{12}$, or of $\frac{\pi}{24}$ in Explain; predictions and starting angles "
        r"are compared as the integer numerators $k$.",
    ],
    visual_response=[
        (r"Presses Lock prediction",
         r"Over 200 ms the level line at height $\sin x$ is drawn, the point over the branch is ringed in amber (#B45309), the chain "
         r"fills, and the first record point appears. The student's marker stays as a hollow magenta (#BE185D) diamond on the "
         r"scale beside the returned value."),
        (r"Drags the starting angle",
         r"Level line, ringed point, chain and newest record point move with the handle; a record point on $y = x$ is a filled "
         r"cobalt circle, one off it is a magenta square joined to $y = x$ by a thin vertical gap line."),
        (r"Switches the function",
         r"Graph and shaded branch change over 200 ms, the starting angle stays, and the record of the new function is shown."),
        (r"Switches the order to number first",
         r"The record plane dims, the handle moves to the vertical axis and the chain reads $t$, $f^{-1}(t)$, $f(f^{-1}(t))$."),
        (r"Moves $t$ outside $[-1, 1]$ for $\sin$ or $\cos$",
         r"The horizontal line at $t$ misses the graph; the second and third boxes of the chain read 'not defined'."),
        (r"Presses Test in Explain",
         r"The level line and ringed point appear beside the student's marker; the point of the graph at the marker's angle is "
         r"drawn with its own height, so the two heights can be compared. A commitment that meets the tier locks the marker onto "
         r"the ringed point."),
    ],
    feedback=[
        (r"Parameter change: moves the input, the function or the order",
         r"Immediate in Experiment and Observe: all three representations change within 150 ms, and the previous level line stays "
         r"faint until the next move."),
        (r"Prediction locked",
         r"The strip states the facts: the returned angle, whether the student's marker lies in the branch, and the heights "
         r"$f$ at the start and at the marker."),
        (r"Correct move: a commitment that meets the tier",
         r"Delayed until Test. 'Same height as the start, and inside the branch.' Tier 2 adds, after both parts: 'One starting "
         r"angle, two functions, two returns.' Tier 3 adds: 'Different starts, one return.'"),
        (r"Incorrect move: marker inside the branch but at another height",
         r"Delayed until Test. Both heights are drawn as horizontal lines with their exact or three-decimal values, and the strip "
         r"reads 'inside the branch, but the function has a different value there'."),
        (r"Incorrect move: same height but outside the branch",
         r"Delayed until Test. The marker's point lands on the level line; the strip reads 'same value of the function, but "
         r"$f^{-1}$ never returns an angle outside' followed by the branch. The strip never says 'wrong'."),
        (r"Invalid build: $\tan x$ undefined, or $t$ outside the domain of $f^{-1}$",
         r"The affected boxes read 'not defined' with the reason; no point is recorded and nothing is cleared."),
        (r"Relationship reached: five record points on $y = x$ and five off it",
         r"A callout reads 'on the dashed line exactly when the start is in the shaded branch'."),
        (r"Pattern discovered: two different starts give the same record height",
         r"The strip asks once, without answering: 'What do these two starting angles share?'"),
        (r"Stuck: three Tests that do not meet the tier, or 45 s without a change in Explain",
         r"The three hint tiers are offered one at a time from a drawer; Predict has no hints."),
        (r"Challenge completed: Test accepts the tier",
         r"Delayed until Test. An insight card keeps the accepted commitment on the graph, the number of Tests used in this tier "
         r"and the invariant: tier 1, 'the angle returned is the one angle of $[0, \pi]$ with the same cosine as the start'; "
         r"tier 2, 'one start, two functions, two returns, each inside its own branch'; tier 3, 'different starts with the same "
         r"cosine come back as one angle'. It then offers an edge case in Experiment: after tier 1 the start $2\pi$ with $\cos$, "
         r"which returns $0$; after tier 2 the start $\frac{\pi}{4}$, which both $\sin$ and $\cos$ return unchanged; after tier "
         r"3, Open sandbox."),
        (r"Timing",
         r"Immediate after the lock in Predict and in Experiment and Observe. Delayed in Explain until Test."),
    ],
    hints=[
        r"Tier 1, visual spotlight: pulses once the shaded branch and the starting dot, without drawing the level line in "
        r"Explain. In Experiment and Observe it pulses the level line.",
        r"Tier 2, conceptual nudge: 'In which interval must every value of $f^{-1}$ lie, and where in it is the graph as high as "
        r"at your start?'",
        r"Tier 3, worked micro-step: for a start outside the branch the tool writes one related angle result with that start and "
        r"the student checks that the new angle lies in the branch. For $\sin$: $\sin x = \sin(\pi - x)$ when "
        r"$\frac{\pi}{2} < x \le \frac{3\pi}{2}$, $\sin x = \sin(x - 2\pi)$ when $x > \frac{3\pi}{2}$ and "
        r"$\sin x = \sin(-\pi - x)$ when $x < -\frac{\pi}{2}$. For $\cos$: $\cos x = \cos(-x)$ when $x < 0$ and "
        r"$\cos x = \cos(2\pi - x)$ when $x > \pi$. For $\tan$: $\tan x = \tan(x - \pi)$ when "
        r"$\frac{\pi}{2} < x < \frac{3\pi}{2}$, $\tan x = \tan(x - 2\pi)$ when $x > \frac{3\pi}{2}$ and "
        r"$\tan x = \tan(x + \pi)$ when $x < -\frac{\pi}{2}$. In challenge tier 3 it writes $\cos(-y) = \cos y$ and the student "
        r"chooses $y$.",
    ],
    flow="Predict -> Experiment -> Observe -> Explain",
    phases=[
        dict(name="Tab 1 Predict",
             purpose=r"Commit to the returned angle for one start outside the branch.",
             prompt="Place the angle you expect to come back, then lock it.",
             controls=["Prediction marker", "Lock prediction button"], feedback="immediate"),
        dict(name="Tab 2 Experiment",
             purpose=r"Record many starting angles for each function against the angle that returns.",
             prompt="Drag the starting angle and see which record points leave the line.",
             controls=["Function switch", "Input handle"], feedback="immediate"),
        dict(name="Tab 3 Observe",
             purpose=r"Set the two orders of composition against each other on starts of the student's choice.",
             prompt="Switch the order and compare which starts return unchanged.",
             controls=["Function switch", "Order switch", "Input handle"], feedback="immediate"),
        dict(name="Tab 4 Explain",
             purpose=r"Commit returned angles or starting angles and justify them from the branch.",
             prompt="Choose a tier, commit your angle, then press Test.",
             controls=["Challenge selector", "Prediction marker", "Input handle", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Predict $\cos^{-1}(\cos\frac{37\pi}{24})$.",
         r"Accepted at Test exactly when the marker is at $\frac{11\pi}{24}$. A marker at $\frac{37\pi}{24}$ gets the reply that "
         r"this angle is outside $[0, \pi]$; any other marker shows its height beside the starting height."),
        ("Boundary or misconception",
         r"From the one start $x = -\frac{13\pi}{24}$, predict first $\sin^{-1}(\sin x)$ and then $\cos^{-1}(\cos x)$.",
         r"First part accepted exactly at $-\frac{11\pi}{24}$, second exactly at $\frac{13\pi}{24}$. A marker at the start itself "
         r"gets the reply that it lies outside the branch; in the second part a negative marker is told that $\cos^{-1}$ never "
         r"returns a negative angle. Done when both parts are accepted."),
        ("Inverse or synthesis",
         r"Find two starting angles that $\cos^{-1}(\cos x)$ returns as $\frac{\pi}{24}$: one below $0$ and one above $\pi$.",
         r"Accepted starts are exactly $x = -\frac{\pi}{24}$ and $x = \frac{47\pi}{24}$; the tier is done when both are listed. "
         r"$x = \frac{\pi}{24}$ is answered with 'this start is already in the branch'. Any other start shows its own returned "
         r"angle beside $\frac{\pi}{24}$."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the student's record. It shows the record plane of each function tried and "
        r"writes: '$f(f^{-1}(t)) = t$ for every $t$ in the domain of $f^{-1}$. $f^{-1}(f(x)) = x$ for $x$ in the principal value "
        r"branch. For $x$ outside it, find the angle $\alpha$ in the branch with $f(\alpha) = f(x)$; then $f^{-1}(f(x)) = \alpha$.' "
        r"It adds the student's first prediction beside the returned angle. Exit actions: Open sandbox (Experiment with the last "
        r"start) and Next practice problem."),
    reset=(
        r"Undo reverses the last single action (one handle move, chip, order switch, marker move or Test), up to 30 steps; the "
        r"first prediction lock cannot be undone. Reset opens a menu: Reset View hides the faint lines and keeps the records; "
        r"Reset Phase clears the records and restores the defaults of the current tab, and is disabled in Predict after the lock; "
        r"New Case loads, in Experiment and Observe, the next of the starts $-\frac{3\pi}{4}$, $\frac{11\pi}{12}$, "
        r"$\frac{5\pi}{4}$, $\frac{7\pi}{4}$ with the function unchanged, and in Explain the next tier. Completed tiers stay marked until a full "
        r"reload."),
    constraints=[
        r"Colour tokens: graph cobalt #1D4ED8 (solid); branch teal #0F766E (shaded, with its interval written on it); returns "
        r"off $y = x$ and the student's marker magenta #BE185D (square, hollow diamond); ringed returned point amber #B45309; "
        r"line $y = x$ dashed dark slate; grid slate #94A3B8. State is never shown by colour alone.",
        CONTRAST,
        r"Both planes keep a 1:1 aspect ratio, so $y = x$ is at $45$ degrees on the record.",
        r"At most 4 primary controls are visible in any tab and at most 3 linked representations. The canvas takes at least 65% "
        r"of the viewport.",
        KATEX,
        TOUCH,
        QUIET,
        FRAME,
    ],
    minutes=11,
)


# =====================================================================================================================
# T04  Where a substitution identity breaks
# =====================================================================================================================
T04 = tool(
    tid="M12-CH02-T04",
    name="When Does the Identity Break?",
    class_subject=SUBJECT,
    chapter=CHAPTER_NAME,
    reference="section 2.3, pages 28 and 29",
    concept=r"A formula obtained by substitution holds only for those $x$ whose new angle lands in the principal value branch; "
            r"for the other $x$ a different formula holds.",
    category="Cat. 10: Proof Exploration Tool",
    ui_pattern="UI 3: Algebraic Manipulation Interface",
    objective=r"Determine the values of $x$ for which a claimed identity between inverse functions holds, by following the "
              r"interval of the substituted angle, and construct the correct formula where the claim fails.",
    experience=r"The student receives a claim with a proof that looks finished and pushes the variable until the two sides come "
               r"apart. Following the same value along a bar for $\theta$ and a bar for the new angle shows that the break comes "
               r"exactly where the new angle leaves the principal value branch. Bringing that angle back by a related angle "
               r"result gives the formula that holds on the other side.",
    initial_screen=(
        r"Tab 1 (Problem) is open in light mode on a 1280 by 720 reference screen, with Undo and Reset at the right end of the "
        r"tab bar. The left 68% is the derivation canvas. Its top line reads 'Claim: $\cos^{-1}(1 - 2x^2) = 2\sin^{-1}x$ for every "
        r"$x \in [-1, 1]$'. Under the claim stand two verdict chips, 'holds for every such $x$' and 'fails somewhere', neither "
        r"chosen, and the handle on the $x$ bar is locked until one is chosen. Below are the lines $x = \sin\theta$, $\theta = \sin^{-1}x$; $1 - 2x^2 = \cos 2\theta$; left side "
        r"$= \cos^{-1}(\cos 2\theta)$; and a last line '$= 2\theta$ ?'. Under them three aligned bars are stacked: $x$ on $[-1, 1]$ "
        r"with a round handle at $x = \frac{3}{10}$; $\theta$ on $[-\frac{\pi}{2}, \frac{\pi}{2}]$; the new angle $2\theta$ on "
        r"$[-\pi, \pi]$ with the principal value branch $[0, \pi]$ of $\cos^{-1}$ shaded teal (#0F766E). The right 32% rail shows "
        r"'left side $\approx 0.609$' in cobalt (#1D4ED8), 'claimed side $\approx 0.609$' in magenta (#BE185D), the badge 'equal at "
        r"this $x$', the prompt and an empty one-line feedback strip, called the strip below. A history bar runs along the foot "
        r"of the canvas, empty on load. No graph is shown; the linked graph panel waits as a collapsed tab until the first "
        r"Test."),
    objects=[
        ("Claim verdict", "two-way segmented choice",
         r"'holds for every $x \in [-1, 1]$' or 'fails somewhere'. Nothing chosen on load; one choice is committed and kept. "
         r"Problem tab only."),
        ("Variable handle", "draggable point on the x bar",
         r"$x$ in the domain of the current claim: steps of $\frac{1}{20}$ on $[-1, 1]$, or of $\frac{1}{4}$ on $[-4, 4]$ for the "
         r"claim of tier 2. Default $x = \frac{3}{10}$. Tapping the value opens a box that accepts a decimal or a fraction in the "
         r"domain, moved to the nearest grid value with a note. Problem and Interaction tabs."),
        ("Interval brackets", "two draggable end brackets on the x bar",
         r"Ends $p < q$ on the same grid. They open at the two ends of the domain, that is, on the claim as stated. A bracket end "
         r"on a value where the expression is undefined is shown as excluded."),
        ("Formula builder", "two rows of chips",
         r"Builds $c + mu$, where $u$ is the inverse function in the claim. Offset $c$ from $-\pi$, $0$, $\pi$, $2\pi$; multiplier "
         r"$m$ from $-2$, $-1$, $1$, $2$. Opens at $c = 0$ with the claimed multiplier. The two rows count as one control."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3 of the last tab. Tier 1 is selected on first opening. A completed tier shows done."),
        ("Test button", "solid primary button",
         r"Challenge tab only. Checks the committed brackets, formula or both, as the tier asks."),
        ("History bar", "row of state chips along the foot of the canvas",
         r"Empty on load. A utility like Undo, not counted among the primary controls; tapping a chip restores its state."),
    ],
    representations=["derivation lines and aligned bars for $x$, $\\theta$ and the new angle",
                     "values of the left side and of the proposed formula",
                     "graph of both sides, opened by Test"],
    actions=[
        r"Commit a verdict on the claim before moving anything.",
        r"Drag $x$ and compare the two sides.",
        r"Watch the markers on the $\theta$ bar and on the new-angle bar as $x$ moves.",
        r"Drag the two brackets to enclose the values for which a formula holds.",
        r"Build a replacement formula from an offset and a multiplier.",
        r"Pick a challenge tier, commit and press Test, then read the two graphs.",
        r"Tap a chip of the history bar to return to an earlier state and branch from it.",
    ],
    behaviour=[
        r"In Problem the variable handle stays locked until a verdict is committed.",
        r"$x$ and the brackets snap to their grid and cannot leave the domain; the brackets cannot cross.",
        r"Problem and Interaction use the claim on screen at the start. Interaction opens after the student has visited an $x$ at "
        r"which the two sides differ.",
        r"In Interaction the strip states, for the current $x$, whether the new angle is inside the shaded branch and whether the "
        r"built formula agrees with the left side.",
        r"In Challenge the variable handle, the value readouts and the markers on the bars are hidden until Test. The bars, their "
        r"ranges and the shaded branch stay visible. After a Test in tier 1 the markers and readouts take only values of $x$ "
        r"inside the bracketed set or in a left-out stretch where the claim holds, until tier 3 is accepted.",
        r"In tier 1 the formula builder is locked on the claim. In tier 2 the brackets are locked on $x > 1$ and the builder is "
        r"free. In tier 3 both are free.",
        r"Test has no attempt limit; brackets and chips stay editable afterwards. Each press of Test counts as one attempt of that "
        r"tier; Undo does not lower the count. After all three tiers a sandbox opens each claim with the variable handle.",
        r"The history bar stamps a chip, in Problem and Interaction, for each released position of $x$ at which the verdict "
        r"between the two sides has changed, for each released bracket and for each formula built, and in Challenge only for "
        r"each Test. Tapping a chip restores that state; the next change starts a new branch and the old chip stays. The graph "
        r"panel can be collapsed to its tab and reopened.",
    ],
    rules=[
        r"First claim: $x = \sin\theta$ with $\theta = \sin^{-1}x \in [-\frac{\pi}{2}, \frac{\pi}{2}]$, and "
        r"$\cos^{-1}(1 - 2x^2) = \cos^{-1}(\cos 2\theta)$. For $x \in [0, 1]$ it equals $2\sin^{-1}x$; for $x \in [-1, 0]$, "
        r"$-2\theta \in [0, \pi]$ and it equals $-2\sin^{-1}x$. The two formulae agree at $x = 0$.",
        r"Second claim (tiers 1 and 3): $\tan^{-1}\frac{\sqrt{1 - x^2}}{x} = \cos^{-1}x$ with $x \in [-1, 1]$, $x \ne 0$. With "
        r"$x = \cos\theta$, $\theta = \cos^{-1}x$, the root is $\sin\theta$ and the left side is $\tan^{-1}(\tan\theta)$. For "
        r"$x \in (0, 1]$ it is $\cos^{-1}x$; for $x \in [-1, 0)$ it is $\cos^{-1}x - \pi$. At $x = 0$ the division by $0$ leaves "
        r"it undefined.",
        r"Third claim (tier 2): $\tan^{-1}\frac{2x}{1 - x^2} = 2\tan^{-1}x$ with $x \ne \pm 1$. With $x = \tan\theta$ the left side "
        r"is $\tan^{-1}(\tan 2\theta)$. For $\vert x\vert < 1$ it is $2\tan^{-1}x$; for $x > 1$ it is $2\tan^{-1}x - \pi$; for "
        r"$x < -1$ it is $2\tan^{-1}x + \pi$. At $x = \pm 1$ it is undefined.",
        r"Principal value branches used: $[0, \pi]$ for $\cos^{-1}$ and $(-\frac{\pi}{2}, \frac{\pi}{2})$ for $\tan^{-1}$.",
        r"The $\theta$ bar and new-angle bar change with the claim. First claim: $\theta \in [-\frac{\pi}{2}, \frac{\pi}{2}]$, "
        r"new angle $2\theta$ on $[-\pi, \pi]$, branch $[0, \pi]$. Second claim: $\theta \in [0, \pi]$, the new angle is "
        r"$\theta$ itself on $[-\pi, \pi]$, branch $(-\frac{\pi}{2}, \frac{\pi}{2})$ with hollow ends. Third claim: "
        r"$\theta \in (-\frac{\pi}{2}, \frac{\pi}{2})$, new angle $2\theta$ on $[-\pi, \pi]$, branch "
        r"$(-\frac{\pi}{2}, \frac{\pi}{2})$ with hollow ends.",
        r"A bracketed set is all $x$ from $p$ to $q$ at which the left side is defined and equals the formula. Brackets are "
        r"accepted by their exact grid positions, formulae by the exact pair $(c, m)$.",
        r"Values are displayed to three decimals after the sign $\approx$; equality is decided by the rules above, never from "
        r"rounded numbers.",
    ],
    visual_response=[
        (r"Drags $x$",
         r"The markers on the three bars move together; a thin connector joins them. The two values update, and the badge reads "
         r"'equal at this $x$' or 'differ at this $x$' with the difference written."),
        (r"Pushes the new angle out of the shaded branch",
         r"The new-angle marker turns into an amber (#B45309) triangle labelled 'outside the branch', and the last derivation line "
         r"is struck through with a dashed rule."),
        (r"Moves a bracket",
         r"The enclosed part of the $x$ bar is underlined, and the images of its two ends are drawn as ticks on the $\theta$ bar "
         r"in Interaction, not in Challenge."),
        (r"Changes a chip in the formula builder",
         r"The formula line is rewritten in KaTeX; in Interaction its value at the current $x$ changes at once."),
        (r"Presses Test",
         r"The graph panel slides open over 200 ms: the left side as a solid cobalt curve, the committed formula as a dashed "
         r"magenta curve over the bracketed set, hollow rings where the expression is undefined. Parts that differ are joined by "
         r"short gap lines, and the new-angle bar shows the image of the bracketed set. In tier 1 the cobalt curve is drawn only "
         r"over the bracketed set and any left-out stretch where the claim holds, because tier 3 asks about the rest."),
    ],
    feedback=[
        (r"Parameter change: moves $x$, a bracket or a chip",
         r"Immediate in Problem and Interaction: bars, values and formula line change within 150 ms, and faint hollow markers "
         r"keep the previous position on all three bars until the next move."),
        (r"Verdict committed",
         r"The handle unlocks and the strip reads 'verdict kept; now try to break or confirm it'. Nothing is judged yet."),
        (r"Correct move: brackets or formula meet the tier",
         r"Delayed until Test. The two curves coincide over the whole bracket and one line says why: 'the new angle stays in the "
         r"branch here', or in tiers 2 and 3 'subtracting $\pi$ brings the angle back into the branch without changing its "
         r"tangent'."),
        (r"Incorrect move: brackets take in a value where the formula fails, or leave some out",
         r"Delayed until Test. The failing stretch shows both curves apart, with the new angle at one failing $x$ drawn outside "
         r"the branch; a stretch left out shows that the curves agree there too."),
        (r"Incorrect move: a formula that differs from the left side",
         r"Delayed until Test. The student's dashed curve is drawn beside the true one, so a shifted, reversed or stretched copy "
         r"is seen; the strip gives both values at one end of the bracket. It never says 'wrong'."),
        (r"Invalid build: an end placed where the expression is undefined",
         r"The end becomes a hollow ring with the note 'the left side has no value here'; the rest of the bracket stays."),
        (r"Relationship reached: in Interaction the brackets run from $-1$ to $0$ and the built formula agrees throughout",
         r"A callout reads 'one expression, two formulae, one for each sign of $x$', and the Challenge tab is outlined."),
        (r"Pattern discovered: the first value of $x$ at which the sides differ",
         r"The strip asks once, without answering: 'Where is the new angle at the last value for which they still agreed?'"),
        (r"Stuck: three Tests that do not meet the tier, or 60 s without a change",
         r"The three hint tiers are offered one at a time from a drawer; nothing opens by itself."),
        (r"Challenge completed: Test accepts the tier",
         r"Delayed until Test. An insight card sets the accepted brackets or formula beside the intervals of $\theta$ and of the "
         r"new angle, with the number of Tests used in this tier and the invariant: tier 1, 'for $0 < x \le 1$ the angle "
         r"$\theta = \cos^{-1}x$ lies in $[0, \frac{\pi}{2})$, so it may be cancelled'; tier 2, 'for $x > 1$ the angle "
         r"$2\theta$ lies in $(\frac{\pi}{2}, \pi)$, so $\pi$ is subtracted'; tier 3, 'on $[-1, 0)$ the angle $\theta$ lies in "
         r"$(\frac{\pi}{2}, \pi]$, so the value is $\theta - \pi$'. It then offers an edge case with the handle freed for that "
         r"claim (after tier 1 on $[0, 1]$ only): after tier 1 the end $x = 1$, where both sides are $0$, and $x = 0$, where the left side has no value; after "
         r"tier 2 the values $x = \frac{3}{4}$ and $x = \frac{5}{4}$, where the left side changes sign although "
         r"$2\tan^{-1}x$ keeps rising; after tier 3, Open sandbox."),
        (r"Timing",
         r"Immediate in Problem and Interaction. Delayed in Challenge: no value, marker or graph before Test."),
    ],
    hints=[
        r"Tier 1, visual spotlight: pulses once the edges of the shaded branch on the new-angle bar. It marks no value of $x$.",
        r"Tier 2, conceptual nudge: 'Between which limits must the new angle lie before you may cancel, and which values of $x$ "
        r"send it outside them?'",
        r"Tier 3, worked micro-step: in Interaction, for $x < 0$, the tool writes $\cos 2\theta = \cos(-2\theta)$. Challenge "
        r"tier 1: it writes that cancelling needs $-\frac{\pi}{2} < \theta < \frac{\pi}{2}$, and the student turns this into "
        r"values of $x = \cos\theta$. Challenge tier 2: it writes that $x > 1$ puts $2\theta$ between $\frac{\pi}{2}$ and $\pi$. "
        r"Challenge tier 3: it writes $\tan\theta = \tan(\theta - \pi)$ and the student checks where $\theta - \pi$ lies.",
    ],
    flow="Problem -> Interaction -> Mathematical Insight",
    phases=[
        dict(name="Tab 1 Problem",
             purpose=r"Commit a verdict on a claim that comes with a plausible proof, then put it to the test.",
             prompt="Judge the claim, then push the variable to test your verdict.",
             controls=["Claim verdict", "Variable handle"], feedback="immediate"),
        dict(name="Tab 2 Interaction",
             purpose=r"Find the values for which the claim survives and build the formula for the others.",
             prompt="Bracket where the claim survives, then repair it elsewhere.",
             controls=["Variable handle", "Interval brackets", "Formula builder"], feedback="immediate"),
        dict(name="Tab 3 Insight Challenge",
             purpose=r"Carry the angle argument to new claims, committing before any value is shown.",
             prompt="Reason from the angle bars, commit your answer, then press Test.",
             controls=["Challenge selector", "Interval brackets", "Formula builder", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Bracket every $x \in [-1, 1]$ for which $\tan^{-1}\frac{\sqrt{1 - x^2}}{x} = \cos^{-1}x$.",
         r"Accepted at Test exactly when $p = 0$ and $q = 1$; the set is $(0, 1]$, with $0$ excluded because the left side is "
         r"undefined there and $1$ included."),
        ("Boundary or misconception",
         r"The claim $\tan^{-1}\frac{2x}{1 - x^2} = 2\tan^{-1}x$ fails for $x > 1$. Build the formula that holds for every $x > 1$.",
         r"Accepted at Test exactly when $c = -\pi$ and $m = 2$, that is $2\tan^{-1}x - \pi$. With $c = 0$ the gap of $\pi$ is "
         r"drawn; with $c = \pi$ the gap of $2\pi$ is drawn."),
        ("Inverse or synthesis",
         r"For the claim of tier 1, bracket the part of $[-1, 1]$ where it fails and build the formula that holds there.",
         r"Accepted at Test exactly when $p = -1$, $q = 0$, $c = -\pi$ and $m = 1$: on $[-1, 0)$ the left side is "
         r"$\cos^{-1}x - \pi$. Brackets and formula are marked separately, so a right half is kept."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the student's accepted brackets and formulae. For each claim tried it "
        r"writes the formula on each set beside the interval of $\theta$ and of the new angle, and closes with: 'Before "
        r"cancelling, find the interval of $\theta$ from $x$, then the interval of the new angle, and compare it with the "
        r"principal value branch.' Claims not finished are shown without formulae, and the first verdict is shown beside what "
        r"the student found. Exit actions: Open sandbox and Next practice problem."),
    reset=(
        r"Undo reverses the last single action (one handle move, bracket move, chip or Test), up to 30 steps; the first verdict "
        r"cannot be undone. Reset opens a menu: "
        r"Reset View closes the graph panel and keeps brackets and chips; Reset Phase restores the opening state of the current "
        r"tab; New Case returns $x$ to $-\frac{3}{5}$ in Problem and Interaction and moves to the next tier in Challenge. "
        r"Completed tiers and the history bar are kept until a full reload."),
    constraints=[
        r"Colour tokens: left side cobalt #1D4ED8 (solid); claimed or built formula magenta #BE185D (dashed); principal value "
        r"branch teal #0F766E (shaded, with its interval written on it); outside-branch marker amber #B45309 (triangle with "
        r"words); grid slate #94A3B8. State is never shown by colour alone.",
        CONTRAST,
        r"The three bars are aligned and labelled. The graph panel keeps a 1:1 aspect ratio with ranges covering the claim's "
        r"domain and both curves.",
        r"At most 4 primary controls are visible in any tab and at most 3 linked representations. The canvas takes at least 65% "
        r"of the viewport.",
        KATEX,
        TOUCH,
        QUIET,
        FRAME,
    ],
    minutes=11,
)


# =====================================================================================================================
# T05  The arm angle behind a sensor reading
# =====================================================================================================================
T05 = tool(
    tid="M12-CH02-T05",
    name="The Angle Behind a Reading",
    class_subject=SUBJECT,
    chapter=CHAPTER_NAME,
    reference="section 2.2, pages 19 to 21 and 26",
    concept=r"The principal values of $\sin^{-1}$ and $\cos^{-1}$ as answers to a signed reading: which angle a positive or a "
            r"negative reading names, and how unevenly that angle turns when the reading changes evenly.",
    category="Cat. 14: Application-Based Problem Environment",
    ui_pattern="UI 4: Mathematical Modelling Interface",
    objective=r"Determine the arm angle that a sensor reading stands for through $\sin^{-1}$ or $\cos^{-1}$, and infer where "
              r"equal changes of the reading turn the arm most and least.",
    experience=r"The student moves the reading of a sensor on a swinging arm and watches the one angle inside the arm's travel "
               r"that answers it, through $\sin^{-1}$ on one mount and through $\cos^{-1}$ on the other. Stepping the reading "
               r"evenly leaves wedges of very unequal size, narrow where the reading is near $0$ and wide at the ends of the "
               r"scale. A negative reading is answered by a negative angle on one mount and by an angle beyond a right angle on the "
               r"other, because each answer must lie inside its own travel.",
    initial_screen=(
        r"Tab 1 (Observe) is open in light mode on a 1280 by 720 reference screen, with Undo and Reset at the right end of the "
        r"tab bar. The upper 72% of the height, across the full width, is the canvas, split into two side by side panels; a "
        r"control dock fills the band below. A caption on the canvas reads "
        r"'a model arm and sensor, set up for this tool'. The left panel is a flat technical schematic at 1:1: a pivot $O$, a horizontal "
        r"dotted ray to its right, an arm of length $50$ cm drawn solid cobalt (#1D4ED8) at the height reading $p = 18$, the "
        r"travel of this mount as a thick teal (#0F766E) arc from straight down to straight up labelled "
        r"$[-\frac{\pi}{2}, \frac{\pi}{2}]$, and a vertical sensor scale from $-50$ to $50$ cm joined to the arm tip by a "
        r"dashed dark slate line that ends in a magenta (#BE185D) pointer. The angle from the ray to the arm is marked "
        r"$\theta \approx 0.37$. The right panel is the record plane, 1:1: ratio $k = \frac{p}{50}$ from $-1.2$ to $1.2$ "
        r"across and angle $\theta$ from $-1.8$ to $3.4$ up, with ticks at multiples of $\frac{\pi}{2}$, one point at the "
        r"current reading and no curve. The dock holds the mount switch, the reading box, the readout "
        r"$\theta = \sin^{-1}\frac{18}{50} \approx 0.37$ and an empty one-line feedback strip, called the strip below. The "
        r"Tab 1 prompt, which is the gesture cue, sits beside the arm tip. No pop-up opens."),
    objects=[
        ("Mount switch", "two-way segmented choice",
         r"Height mount: the arm swings on the right of the pivot, from straight down to straight up, and the sensor reads the "
         r"signed height of the tip. Reach mount: the arm swings over the top, from pointing right to pointing left, and the "
         r"sensor reads the signed horizontal distance of the tip from the pivot, positive to the right. Default height mount. "
         r"Each mount keeps its own reading and its own record; the reach mount opens at $p = 34$."),
        ("Reading handle", "draggable pointer on the sensor scale or the arm tip, with a typed box",
         r"Reading $p$ in cm from $-50$ to $50$ in steps of $2$, with magnetic ticks at $-50$, $0$ and $50$. Tapping the value "
         r"opens a box that accepts a number from $-50$ to $50$, moved to the nearest even whole number (a value midway moves "
         r"towards $0$) with a note. Default $p = 18$ on the height mount. In challenge tier 3 the handle splits into two band "
         r"ends."),
        ("Step chips", "two-way segmented choice",
         r"Step of the reading, $10$ cm or $20$ cm. Default $20$ cm. Manipulate tab."),
        ("Step button", "outline button",
         r"Manipulate tab. The first press sets $p = -50$; each later press raises $p$ by the step and leaves a wedge between "
         r"the old and the new arm. At $p = 50$ it reads 'Start again' and clears the wedges of the current mount."),
        ("Error chips", "two-way segmented choice",
         r"Possible error $e$ of the reading, $2$ cm or $4$ cm on either side. Default $2$ cm. Discover tab."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3. Tier 1 is selected on first opening. A completed tier shows the word done."),
        ("Angle dial", "free pointer turning on a full circle, with a typed box",
         r"Challenge tier 2. Direction $\theta \in (-\pi, \pi]$ in steps of $\frac{\pi}{180}$ over the whole circle, so that a "
         r"direction outside the travel can be offered. The box accepts radians as a decimal or as a multiple of $\pi$ and "
         r"keeps the typed value. Starts at $\theta = 0$."),
        ("Test button", "solid primary button",
         r"Apply tab only. Checks the committed reading, direction or band."),
    ],
    representations=["arm schematic with travel arc, sensor scale and wedges",
                     "record plane of ratio against angle",
                     "readout of reading, ratio and principal value"],
    actions=[
        r"Drag the arm tip or the sensor pointer, or type a reading, and read the angle that the reading names.",
        r"Switch between the height mount and the reach mount.",
        r"Choose a step and press Step to sweep the whole scale in equal changes of the reading.",
        r"Move an uncertain reading along the scale and compare how wide the possible directions are.",
        r"Pick a challenge tier, commit a reading, a direction or a band and press Test.",
    ],
    behaviour=[
        r"The arm stays inside the travel of its mount. Dragged towards a direction outside it, the arm resists at the end and "
        r"the travel arc pulses once.",
        r"The sensor pointer can be pulled as far as $\pm 56$. Beyond $\pm 50$ the arm stays at the end, the strip reads that "
        r"no direction gives this reading, and on release the pointer returns to the end.",
        r"Dragged readings snap to even whole numbers, snap radius 12 px.",
        r"Only readings that the student has visited are plotted in the record plane. The points are never joined.",
        r"In Discover the two outer readings $p - e$ and $p + e$ are cut to $[-50, 50]$, and the part cut off is drawn hatched "
        r"on the scale.",
        r"In Apply the record plane, the readout and every arm or wedge made by a committed reading or band are hidden until "
        r"Test. Tier 1 uses the height mount and shows the target wedge from $p = 0$ to $p = 32$; the handle starts at "
        r"$p = 0$. Tier 2 uses the reach mount, shows the arm at the reading $23$ as a dashed reference marked "
        r"$\beta \approx 1.093$ and the target reading $-23$ on the scale; the dial arm turns freely, but the reading it makes "
        r"is not shown before Test and no line joins its tip to the scale. Tier 3 uses the height mount with the error fixed at $6$ cm on either side; the band ends "
        r"start at $-10$ and $10$ and cannot cross.",
        r"Test has no attempt limit and every answer stays editable. Each press of Test counts as one attempt of that tier; "
        r"Undo does not lower the count.",
    ],
    rules=[
        r"Angles are measured anticlockwise from the ray pointing right. The arm tip is $(50\cos\theta, 50\sin\theta)$.",
        r"Height mount: travel $\theta \in [-\frac{\pi}{2}, \frac{\pi}{2}]$, reading $p = 50\sin\theta$, so "
        r"$\theta = \sin^{-1}\frac{p}{50}$. Reach mount: travel $\theta \in [0, \pi]$, reading $p = 50\cos\theta$, so "
        r"$\theta = \cos^{-1}\frac{p}{50}$. Within a travel each reading belongs to exactly one direction.",
        r"Domain: $\vert p\vert \le 50$. For $\vert p\vert > 50$ the ratio lies outside $[-1, 1]$ and neither inverse has a "
        r"value.",
        r"Exact angles are shown only at $p = 0$ and $p = \pm 50$: height mount $0$ and $\pm\frac{\pi}{2}$; reach mount "
        r"$\frac{\pi}{2}$, then $0$ at $50$ and $\pi$ at $-50$. Every other grid reading is shown to two decimals after the sign "
        r"$\approx$, except $\beta$, shown to three. No grid reading gives the ratio $\pm\frac{1}{2}$, "
        r"$\pm\frac{\sqrt{2}}{2}$ or $\pm\frac{\sqrt{3}}{2}$.",
        r"A wedge is the difference of two arm angles. The wedges of one full run add to $\pi$ on either mount. For each step "
        r"the two end wedges are the widest and those at $0$ the narrowest.",
        r"Spread of an uncertain reading: $w(p) = \vert\theta(\min(p + e, 50)) - \theta(\max(p - e, -50))\vert$. For $e = 2$ "
        r"it is least at $p = 0$ ($\approx 0.080$) and greatest at $p = \pm 48$ ($\approx 0.403$); for $e = 4$ it is least at "
        r"$0$ ($\approx 0.160$) and greatest at $p = \pm 46$ ($\approx 0.574$). At $p = \pm 50$ half of the band falls off the "
        r"scale, so the spread there is below the greatest.",
        r"Acceptance compares whole readings in tiers 1 and 3. Tier 2 uses the stated tolerance of $0.015$ radian. Its readings "
        r"$23$ and $-23$ lie between grid readings, so no state outside Apply shows an accepted direction.",
    ],
    visual_response=[
        (r"Drags the reading or the arm tip",
         r"Arm, dashed line to the scale, angle mark, record point and readout move together; the ratio $\frac{p}{50}$ is set in "
         r"magenta both in the readout and on the horizontal axis of the record plane."),
        (r"Switches the mount",
         r"Over 200 ms the travel arc, the scale and the direction of the dashed line change; the record plane shows that "
         r"mount's own points and the readout writes $\sin^{-1}$ or $\cos^{-1}$. On the reach mount a second readout line reads "
         r"'$\cos^{-1}k$: the one angle in $[0, \pi]$ whose cosine is $k$'."),
        (r"Presses Step",
         r"The arm moves to the next reading and leaves a numbered wedge labelled with its angle; in the record plane the "
         r"horizontal step and the vertical rise or fall between the two points are drawn."),
        (r"Moves an uncertain reading",
         r"Two faint arms stand at $p - e$ and $p + e$, the wedge between them is hatched amber (#B45309) and labelled $w$, and "
         r"the same band and its image are marked on the two axes of the record plane."),
        (r"Pulls the pointer past an end of the scale",
         r"The part beyond $\pm 50$ turns hatched, the arm stays straight along the end of its travel and the readout reads "
         r"'no value: $\vert\frac{p}{50}\vert > 1$'."),
        (r"Presses Test",
         r"The student's own reading, direction or band is built on the schematic beside the target: the two wedges in tier 1, "
         r"the dial arm with the reading it really makes in tier 2, and in tier 3 the spread wedges at both band ends and one "
         r"step outside each."),
    ],
    feedback=[
        (r"Parameter change: moves the reading, the mount, the step or the error",
         r"Immediate in Observe, Manipulate and Discover: schematic, record plane and readout change within 150 ms, and the "
         r"previous arm stays as a faint dashed slate outline until the next move."),
        (r"Correct move: a commitment that meets the tier",
         r"Delayed until Test. Tier 1: the two wedges slide over each other and lock, nearly coinciding: 'A $12$ cm rise at the end turns the arm "
         r"about as far as a $32$ cm rise from the middle.' Tier 2: 'This direction matches the reading $-23$ and lies in $[0, \pi]$: "
         r"for a negative reading $\cos^{-1}$ gives an obtuse angle.' Tier 3: 'Every reading in your band keeps the spread within "
         r"$0.45$, and the next reading outside breaks it.'"),
        (r"Incorrect move: a commitment that misses the tier",
         r"Delayed until Test. Tier 1: the student's wedge is drawn beside the target with both angles and both rises in cm, and "
         r"the gap between the angles is labelled. Tier 2: the dial arm shows the reading it really makes beside $-23$; a "
         r"direction with the right reading outside the travel is drawn dashed with 'same reading, but the arm cannot stand "
         r"here'. Tier 3: a failing reading inside the band is drawn with its spread, or the next reading outside is shown to "
         r"pass with 'your band can grow'. The strip never says 'wrong'."),
        (r"Invalid build: a reading off the scale, an arm dragged out of its travel, or band ends pushed across each other",
         r"Gentle resistance: the arm, pointer or band end stops, and the broken condition is highlighted, the end of the scale "
         r"or the end of the travel. A dial direction outside the travel may be committed in tier 2, and Test then names the "
         r"travel."),
        (r"Relationship reached: a full run of steps is completed",
         r"The wedges close up into the whole half turn with the label 'equal changes of the reading, unequal turns; together "
         r"$\pi$'."),
        (r"Pattern discovered: full runs on both mounts",
         r"The strip asks once, without answering: 'Where on each travel are the widest wedges, and how does the arm lie "
         r"against its scale there?'"),
        (r"Stuck: three Tests that do not meet the tier, or 45 s without a change in Discover or Apply",
         r"The three hint tiers are offered one at a time from a drawer; nothing opens by itself."),
        (r"Challenge completed: Test accepts the tier",
         r"Delayed until Test. An insight card keeps the accepted build, the number of Tests used in this tier and the "
         r"invariant: tier 1, 'the nearer the arm comes to lying along its scale, the more it turns for each centimetre'; tier "
         r"2, 'the readings $23$ and $-23$ belong to two arms that mirror each other in the vertical'; tier 3, 'while the whole "
         r"band stays on the scale, a fixed error costs more angle the nearer the reading is to an end'. It then offers an edge "
         r"case in Discover: after tier 1 the reading $50$ with $e = 2$, where half the band falls off the scale; after tier 2 "
         r"the reading $-48$ on the reach mount, close to the end of the travel and still not a negative angle; after tier 3, "
         r"Open sandbox."),
        (r"Timing",
         r"Immediate in Observe, Manipulate and Discover. Delayed in Apply: nothing about the commitment is judged until Test."),
    ],
    hints=[
        r"Tier 1, visual spotlight: in Discover it pulses once the sensor scale and the two ends of the travel. In challenge "
        r"tier 1 it pulses the target wedge and the top end of the travel; in tier 2 the reference arm and the target reading "
        r"on the scale; in tier 3 the two ends of the travel. It never marks an answer reading or direction.",
        r"Tier 2, conceptual nudge: 'How does the arm lie against its scale where one centimetre turns it most?' In challenge "
        r"tier 1: 'The target wedge starts on the horizontal. On which line must your final wedge end?' In challenge tier 2: "
        r"'Which arm inside the travel has its tip as far to the left of the pivot as the reference tip is to the right?' In "
        r"challenge tier 3: 'Which end of your band has the wider spread, and what happens to it as the band grows?'",
        r"Tier 3, worked micro-step: in Discover the tool writes the spread of the current reading as a difference of two "
        r"values of $\sin^{-1}$ or $\cos^{-1}$, and the student compares it with the spread at $p = 0$. Challenge tier 1: it writes that the arm at "
        r"$p$ should make with the vertical the angle that the arm at $32$ makes with the horizontal, and the student finds $p$ "
        r"and takes the nearest reading. "
        r"Challenge tier 2: it writes $50\cos\theta = -23$ with $\theta \in [0, \pi]$, draws the vertical through the pivot as "
        r"a mirror, and the student writes the angle. Challenge tier 3: it works the spread at $p = 30$, "
        r"$\sin^{-1}\frac{36}{50} - \sin^{-1}\frac{24}{50} \approx 0.303$, and the student tries readings further out.",
    ],
    flow="Observe -> Manipulate -> Discover -> Apply",
    phases=[
        dict(name="Tab 1 Observe",
             purpose=r"Read which angle of each travel answers a positive, a zero and a negative reading.",
             prompt="Drag the arm tip and read the angle each reading names.",
             controls=["Mount switch", "Reading handle"], feedback="immediate"),
        dict(name="Tab 2 Manipulate",
             purpose=r"Sweep the scale in equal changes and compare the wedges the arm leaves.",
             prompt="Step the reading evenly and compare the wedges the arm leaves.",
             controls=["Mount switch", "Step chips", "Step button"], feedback="immediate"),
        dict(name="Tab 3 Discover",
             purpose=r"Find where a reading with a fixed error tells the angle least precisely.",
             prompt="Move the uncertain reading to where the angle is least certain.",
             controls=["Mount switch", "Reading handle", "Error chips"], feedback="immediate"),
        dict(name="Tab 4 Apply",
             purpose=r"Commit a reading, a direction or a band for a design task and test it.",
             prompt="Commit your answer for the chosen tier, then press Test.",
             controls=["Challenge selector", "Reading handle", "Angle dial", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"The height reading rising from $0$ to $32$ cm turns the arm through the wedge shown. Set the reading $p$ from which "
         r"a final rise to $50$ cm turns the arm through an angle as near to it as the readings allow.",
         r"Accepted at Test exactly when $p = 38$: its final wedge $\approx 0.708$ is the nearest to the target $\approx 0.694$ "
         r"(an exact match would need $p = \sqrt{50^2 - 32^2} \approx 38.4$). Any other reading draws its own wedge: $p = 40$ "
         r"gives $\approx 0.644$, and $p = 18$, also a $32$ cm rise, turns the arm through $\approx 1.203$."),
        ("Boundary or misconception",
         r"On the reach mount the reading $23$ puts the arm at $\beta \approx 1.093$. Set the dial to the arm's direction when "
         r"the reading is $-23$.",
         r"With $\alpha = \cos^{-1}(-\frac{23}{50}) \approx 2.049$, accepted at Test exactly when "
         r"$\vert\theta - \alpha\vert \le 0.015$; on the dial that is $\frac{117\pi}{180}$ or $\frac{118\pi}{180}$. A direction "
         r"near $-\beta$ is shown to read about $23$ and to lie outside $[0, \pi]$; a direction near $-\alpha$ gives the right "
         r"reading but lies outside $[0, \pi]$."),
        ("Inverse or synthesis",
         r"The height reading may be wrong by up to $6$ cm either way, and the angle spread must not exceed $0.45$ radian. Set "
         r"the widest band of readings around $0$ that is safe throughout.",
         r"Accepted at Test exactly when the band runs from $-40$ to $40$: the spread is $\approx 0.420$ at $\pm 40$ and "
         r"$\approx 0.483$ at $\pm 42$, and every reading further out also exceeds $0.45$. A narrower band is told that it can "
         r"grow; a wider one is shown a failing reading."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the student's last accepted build (with none yet, from the current arm, "
        r"with the sentence left blank). It shows the arm with its reading and wedge and fills in: 'The height reading $p$ "
        r"stands for $\sin^{-1}\frac{p}{50}$, an angle in $[-\frac{\pi}{2}, \frac{\pi}{2}]$; the reach reading $p$ stands for "
        r"$\cos^{-1}\frac{p}{50}$, an angle in $[0, \pi]$. A negative reading gives a negative angle on the first and an angle in "
        r"$(\frac{\pi}{2}, \pi]$ on the second.' It closes with: 'Equal changes of the reading turn the arm least near $0$ and most near the "
        r"ends of the scale.' Exit actions: Open sandbox (Discover with the last reading) and Next practice problem."),
    reset=(
        r"Undo reverses the last single action (one reading or dial move, chip, switch, Step or Test), up to 30 steps. Reset "
        r"opens a menu: Reset View removes the faint outlines and keeps readings and records; Reset Phase restores the opening "
        r"state of the current tab and clears that tab's points and wedges; New Case loads, in Observe and Discover, the next "
        r"of the readings $-38$, $26$, $-6$, $44$, in Manipulate the other step, and in Apply the next tier. Completed tiers "
        r"stay marked until a full reload."),
    constraints=[
        r"Colour tokens: arm cobalt #1D4ED8 (solid); travel arc teal #0F766E (thick, labelled with its interval); sensor "
        r"pointer and ratio magenta #BE185D (arrow, labelled $p$); uncertainty wedge amber #B45309 (hatched, labelled $w$); "
        r"previous and reference arms dashed dark slate, labelled; grid slate #94A3B8. State is never shown by colour alone.",
        CONTRAST,
        r"A flat 2D technical schematic with no photograph or scenery; schematic and record plane keep 1:1 aspect ratios. The "
        r"canvas takes at least 65% of the viewport.",
        r"At most 4 primary controls are visible in any tab and at most 3 linked representations.",
        KATEX,
        TOUCH,
        QUIET,
        FRAME,
        r"The arm is a modelled setting for reading the two principal value branches; no property outside these branches is "
        r"stated or assessed.",
    ],
    minutes=10,
)


# =====================================================================================================================
# T06  The order of principal values across a gap
# =====================================================================================================================
T06 = tool(
    tid="M12-CH02-T06",
    name="Order of Angles Across the Gap",
    class_subject=SUBJECT,
    chapter=CHAPTER_NAME,
    reference="section 2.2, pages 21 to 25",
    concept=r"On one unbroken piece of a principal value branch the direction of the graph fixes the order of two principal "
            r"values; across the gap in the domain of $\sec^{-1}$ and $\operatorname{cosec}^{-1}$ the order runs the other way.",
    category="Cat. 4: Graph Exploration Tool",
    ui_pattern="UI 1: Graph Exploration Interface",
    objective=r"Test whether a larger input gives a larger principal value of $\sec^{-1}$, $\operatorname{cosec}^{-1}$, "
              r"$\tan^{-1}$ or $\cot^{-1}$, and construct inputs that break a claimed order.",
    experience=r"The student commits to an order for two values of $\sec^{-1}$, knowing that its graph rises on each of its two "
               r"pieces. Moving two probes then shows that this rise settles the order while both stay on one piece, and that "
               r"every pair on opposite sides of the gap comes out the other way. Putting the other three graphs to the same "
               r"test shows which of them treat every pair alike and which one crosses its gap in the opposite sense.",
    initial_screen=(
        r"Tab 1 (Predict) is open in light mode on a 1280 by 720 reference screen, with Undo and Reset at the right end of the "
        r"tab bar. The left 68% is the canvas with two axes stacked on one shared input axis $x$ from $-6$ to $6$: above, an "
        r"angle plane from $-2$ to $3.5$ that is still blank, with ticks at multiples of $\frac{\pi}{2}$; below, a thin input "
        r"strip on which the stretch $-1 < x < 1$ is hatched and labelled 'no value'. On the strip stand probe "
        r"$a = -\frac{5}{2}$, a magenta (#BE185D) circle, and probe $b = \frac{7}{2}$, a teal (#0F766E) square, each with one "
        r"vertical cursor running into the upper plane. To the right of the plane an angle ladder with the same angle scale "
        r"carries no marks. The narrow right 32% rail shows the claim 'The graph of $y = \sec^{-1}x$ rises on each of its two "
        r"pieces', the question 'How do $\alpha = \sec^{-1}a$ and $\beta = \sec^{-1}b$ compare?', three unchosen order chips, "
        r"a disabled Lock button, the prompt and an empty one-line feedback strip, called the strip below. Tabs 2 to 4 are "
        r"locked."),
    objects=[
        ("Order chips", "three-way segmented choice",
         r"$\alpha < \beta$, $\alpha = \beta$ or $\alpha > \beta$. None chosen on load. Predict tab only."),
        ("Lock button", "solid primary button",
         r"Predict tab only. Enabled once a chip is chosen; one press commits it."),
        ("Function switch", "four segmented chips",
         r"$\sec^{-1}$, $\operatorname{cosec}^{-1}$, $\tan^{-1}$, $\cot^{-1}$. Default $\sec^{-1}$."),
        ("Input probes", "draggable points on the input strip, each with a typed box",
         r"Inputs $a < b$, and a third $c > b$ in challenge tier 3, from $-96$ to $96$ in steps of $\frac{1}{2}$, with "
         r"magnetic ticks at $-1$ and $1$. Defaults $a = -\frac{5}{2}$, $b = \frac{7}{2}$. Tapping a value opens a box that "
         r"accepts a number in this range, moved to the nearest half with a note. The probes count as one control."),
        ("Zoom chips", "three segmented chips",
         r"Shared input window $[-6, 6]$, $[-24, 24]$ or $[-96, 96]$. Default $[-6, 6]$, which also re-centres."),
        ("Verdict tray", "drag and drop sorting of four function cards into three trays",
         r"Trays: 'a larger input always gives a larger angle', 'a larger input always gives a smaller angle', 'it depends "
         r"where the inputs are'. All four cards start unsorted. Observe tab."),
        ("Challenge selector", "three segmented chips",
         r"Tier 1, Tier 2, Tier 3. Tier 1 is selected on first opening. A completed tier shows the word done."),
        ("Test button", "solid primary button",
         r"Explain tab only. Checks the committed inputs, and the function where it is free."),
    ],
    representations=["graph of the chosen inverse with asymptotes, probe points and tested pairs",
                     "input strip with the gap, sharing the horizontal axis of the graph",
                     "angle ladder that stacks the probed angles in order"],
    actions=[
        r"Choose an order for the two angles and press Lock.",
        r"Drag the two probes along the input strip, within one piece and across the gap.",
        r"Switch among the four inverse functions and change the input window.",
        r"Drag each function card into the tray that the tested pairs support.",
        r"Pick a challenge tier, place the inputs it asks for and press Test.",
    ],
    behaviour=[
        r"Probes snap to halves and cannot pass each other: $a$ stays at least $\frac{1}{2}$ below $b$, and $b$ below $c$.",
        r"With $\sec^{-1}$ or $\operatorname{cosec}^{-1}$ a probe may rest at $-\frac{1}{2}$, $0$ or $\frac{1}{2}$; it turns "
        r"hollow, its point and angle disappear and no pair is recorded.",
        r"Before the lock the probes are fixed and neither graph nor angle is shown. After the lock Tabs 2 to 4 open.",
        r"In Experiment and Observe a released pair is kept as a thin segment between its two points: solid when the larger "
        r"input has the larger angle, dashed when it has the smaller. At most 6 segments per function, the oldest dropped "
        r"first.",
        r"A probe outside the current window is shown as an arrow at the edge with its value.",
        r"A function card can be dropped only after at least one pair has been recorded for that function.",
        r"In Explain the window opens on $[-6, 6]$ and the plane shows axes and asymptotes only; graph, points, angles and "
        r"ladder marks are hidden until Test. "
        r"Tier 1 locks the function to $\operatorname{cosec}^{-1}$ and tier 2 to $\sec^{-1}$; tier 3 starts on $\sec^{-1}$ "
        r"with the switch free and adds the probe $c$. Every tier opens with all probes to the right of the gap: "
        r"$a = \frac{3}{2}$, $b = \frac{5}{2}$, and in tier 3 $c = \frac{7}{2}$.",
        r"Test has no attempt limit and the probes stay editable. Each press of Test counts as one attempt of that tier; Undo "
        r"does not lower the count.",
    ],
    rules=[
        r"Principal values: $\sec^{-1}x = \theta$ with $\sec\theta = x$ and $\theta \in [0, \pi] - \{\frac{\pi}{2}\}$; "
        r"$\operatorname{cosec}^{-1}x = \theta$ with $\operatorname{cosec}\theta = x$ and "
        r"$\theta \in [-\frac{\pi}{2}, \frac{\pi}{2}] - \{0\}$; $\tan^{-1}x \in (-\frac{\pi}{2}, \frac{\pi}{2})$; "
        r"$\cot^{-1}x \in (0, \pi)$.",
        r"Domains: $\vert x\vert \ge 1$ for $\sec^{-1}$ and $\operatorname{cosec}^{-1}$; every real $x$ for $\tan^{-1}$ and "
        r"$\cot^{-1}$.",
        r"Direction: $\sec^{-1}$ rises on $x \le -1$ and on $x \ge 1$; $\operatorname{cosec}^{-1}$ falls on each of these; "
        r"$\tan^{-1}$ rises and $\cot^{-1}$ falls on all of $\mathbf{R}$.",
        r"Across the gap, for every $a \le -1$ and $b \ge 1$: $\sec^{-1}a > \frac{\pi}{2} > \sec^{-1}b$, and "
        r"$\operatorname{cosec}^{-1}a < 0 < \operatorname{cosec}^{-1}b$.",
        r"Each of the four functions is one-one, so $a \ne b$ never gives equal angles.",
        r"Asymptotes are dashed and labelled: $y = \frac{\pi}{2}$ for $\sec^{-1}$; $y = 0$ for $\operatorname{cosec}^{-1}$; "
        r"$y = \pm\frac{\pi}{2}$ for $\tan^{-1}$; $y = 0$ and $y = \pi$ for $\cot^{-1}$. End points at $x = \pm 1$ are filled: "
        r"$\sec^{-1}1 = 0$, $\sec^{-1}(-1) = \pi$, $\operatorname{cosec}^{-1}1 = \frac{\pi}{2}$, "
        r"$\operatorname{cosec}^{-1}(-1) = -\frac{\pi}{2}$.",
        r"Angles are shown exactly at those end points and for $\tan^{-1}0$ and $\cot^{-1}0$, otherwise to two decimals after "
        r"the sign $\approx$. The order is decided by the direction rules, never by rounded values; when two angles agree to "
        r"two decimals, as $\sec^{-1}\frac{191}{2}$ and $\sec^{-1}96$ do, the strip says they are close but not equal.",
        r"All acceptance tests compare the grid inputs.",
    ],
    visual_response=[
        (r"Presses Lock",
         r"Over 200 ms the two pieces of the graph are drawn, the cursors reach their points, and the ladder stacks $\alpha$ "
         r"and $\beta$ with an order sign; the student's chip stays beside it."),
        (r"Drags a probe",
         r"Its cursor, point, ladder mark and the order sign move in the same frame, and the piece above the probe is "
         r"thickened."),
        (r"Takes a probe across the gap of $\sec^{-1}$ or $\operatorname{cosec}^{-1}$",
         r"The cursor passes the hatched stretch, the point reappears on the other piece and the ladder mark jumps to the other "
         r"side of the asymptote height."),
        (r"Switches the function",
         r"Graph and asymptotes change over 200 ms; the probes keep their inputs and the kept segments of that function appear."),
        (r"Changes the window",
         r"The shared input axis rescales both stacked axes over 200 ms; the angle scale does not change."),
        (r"Drops a function card",
         r"If a kept segment contradicts the tray, that segment pulses once and the card shows it; if none does, the card rests "
         r"there marked 'not contradicted by your pairs'. In the tray 'it depends where the inputs are' it is marked 'show a "
         r"rising pair and a falling pair' until segments of both kinds are recorded for that function."),
        (r"Presses Test",
         r"The graph appears with the committed points, the ladder stacks their angles in their true order, and the order that "
         r"the tier asks for is written beside it."),
    ],
    feedback=[
        (r"Parameter change: moves a probe, the function or the window",
         r"Immediate in Experiment and Observe: graph, strip and ladder update within 150 ms, and the previous pair of points "
         r"stays faint until the next move."),
        (r"Prediction locked",
         r"The strip states the facts: $\alpha \approx 1.98$ and $\beta \approx 1.28$, the order the student chose, and that "
         r"the two probes lie on different pieces."),
        (r"Correct move: a commitment that meets the tier",
         r"Delayed until Test. Tier 1: the segment locks as rising: 'Both pieces fall, yet your pair rises, because the whole "
         r"left piece lies below the whole right piece.' Tier 2: 'No pair across the gap differs by more: your two points are "
         r"the highest and the lowest of the graph.' Tier 3: 'From $a$ to $b$ you crossed the gap and rose; from $b$ to $c$ "
         r"you stayed on one piece and fell.'"),
        (r"Incorrect move: a commitment that misses the order asked",
         r"Delayed until Test. The student's own points are drawn and stacked on the ladder in their true order beside the order "
         r"asked; in tier 2 the difference found is shown as a bar with the inputs that made it. The strip never says 'wrong'."),
        (r"Invalid build: a probe in the gap, probes pushed together, or a card dropped with no evidence",
         r"Gentle resistance: the probe turns hollow with 'no angle for $\vert x\vert < 1$' or stops one half short of its "
         r"neighbour, and a card without a recorded pair slides back with 'test a pair first'."),
        (r"Relationship reached: one function has a pair within a piece and a pair across the gap with opposite orders",
         r"The two segments are outlined together with the label 'one graph, two orders: it matters where the inputs are'."),
        (r"Pattern discovered: three dashed segments recorded for $\sec^{-1}$",
         r"The strip asks once, without answering: 'Where do the two inputs of each dashed segment lie?'"),
        (r"Stuck: three Tests that do not meet the tier, or 45 s without a change in Observe or Explain",
         r"The three hint tiers are offered one at a time from a drawer; nothing opens by itself."),
        (r"Challenge completed: Test accepts the tier",
         r"Delayed until Test. An insight card keeps the accepted points, the number of Tests used in this tier and the "
         r"invariant: tier 1, 'every input left of the gap gives $\operatorname{cosec}^{-1}$ a negative angle and every input "
         r"right of it a positive one'; tier 2, 'the two inputs next to the gap are the farthest apart in angle'; tier 3, 'a "
         r"fall along a piece and a rise across the gap let the middle input stand highest and the first lowest'. It then "
         r"offers an edge case in Experiment on the window $[-96, 96]$: after tier 1 the pair $-96$, $96$ for "
         r"$\operatorname{cosec}^{-1}$, whose angles crowd towards $0$ from both sides and still rise; after tier 2 the same "
         r"pair for $\sec^{-1}$, whose angles differ by only about $0.021$; after tier 3, Open sandbox."),
        (r"Timing",
         r"Immediate after the lock in Predict and in Experiment and Observe. Delayed in Explain until Test."),
    ],
    hints=[
        r"Tier 1, visual spotlight: pulses once the two pieces of the current graph one after the other, or its single curve "
        r"for $\tan^{-1}$ and $\cot^{-1}$. In Explain, where the graph is hidden, it pulses the stretches of the input strip on "
        r"which the function has values. It never marks an input.",
        r"Tier 2, conceptual nudge: 'Does every angle of one piece lie above every angle of the other?' In challenge tier 2: "
        r"'As $a$ moves left from $-1$, and as $b$ moves right from $1$, what happens to the two angles?' In challenge tier 3: "
        r"'Which step, from $a$ to $b$ or from $b$ to $c$, can cross a gap, and what must the pieces then do?'",
        r"Tier 3, worked micro-step: in Experiment and Observe the tool writes the interval of angles of the piece under probe "
        r"$a$ and the student writes that of the piece under $b$. Challenge tier 1: it sets $a = -4$ and writes that "
        r"$\operatorname{cosec}^{-1}(-4)$ is negative, and the student places $b$. Challenge tier 2: it writes that "
        r"$\sec^{-1}b$ is least at the start of the right piece, and the student sets both inputs. Challenge tier 3: it selects "
        r"$\operatorname{cosec}^{-1}$ and writes that its angles are negative left of the gap and positive right of it, and "
        r"the student places the three inputs.",
    ],
    flow="Predict -> Experiment -> Observe -> Explain",
    phases=[
        dict(name="Tab 1 Predict",
             purpose=r"Commit to the order of two values of $\sec^{-1}$ taken from opposite pieces.",
             prompt="Choose how the two angles compare, then lock your choice.",
             controls=["Order chips", "Lock button"], feedback="immediate"),
        dict(name="Tab 2 Experiment",
             purpose=r"Test pairs of inputs within one piece and across the gap on the four graphs.",
             prompt="Drag both probes, first on one side, then on opposite sides.",
             controls=["Function switch", "Input probes", "Zoom chips"], feedback="immediate"),
        dict(name="Tab 3 Observe",
             purpose=r"Sort the four functions by what a larger input does to the angle.",
             prompt="Test each function, then drop its card into one tray.",
             controls=["Function switch", "Input probes", "Verdict tray"], feedback="immediate"),
        dict(name="Tab 4 Explain",
             purpose=r"Construct inputs that force a stated order, commit them and justify it from the pieces.",
             prompt="Place inputs that force the order asked, then press Test.",
             controls=["Challenge selector", "Function switch", "Input probes", "Test button"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Both pieces of $\operatorname{cosec}^{-1}$ fall. Place $a < b$ with "
         r"$\operatorname{cosec}^{-1}a < \operatorname{cosec}^{-1}b$.",
         r"Accepted at Test exactly when $a \le -1$ and $b \ge 1$. A pair on one side of the gap is shown with the larger input "
         r"at the smaller angle; a probe in the gap has no angle."),
        ("Boundary or misconception",
         r"For $\sec^{-1}$, place $a$ left and $b$ right of the gap so that $\sec^{-1}a - \sec^{-1}b$ is as large as possible.",
         r"Accepted at Test exactly when $a = -1$ and $b = 1$, where the difference is $\pi$. The distant pair $-96$, $96$ is "
         r"shown to differ by only $\approx 0.021$; a pair on one side of the gap gives a negative difference."),
        ("Inverse or synthesis",
         r"Choose one of the four functions and inputs $a < b < c$ so that $b$ gets the largest angle and $a$ the smallest.",
         r"Accepted at Test exactly when the function is $\operatorname{cosec}^{-1}$, $a \le -1$ and $1 \le b < c$. Any other "
         r"choice shows its three angles in their true order on the ladder."),
    ],
    completion=(
        r"The Mathematical Takeaway Card is built from the student's last accepted inputs (with none yet, from the last recorded "
        r"pair), beside the first prediction and the sorted cards. It draws that pair on its graph, notes whether the angle "
        r"rose or fell and whether the inputs lay on one piece or on opposite sides of a gap, and closes with: '$\tan^{-1}$ "
        r"rises and $\cot^{-1}$ falls for all real inputs. $\sec^{-1}$ rises and $\operatorname{cosec}^{-1}$ falls on each "
        r"piece, but for $a \le -1$ and $b \ge 1$ the order is the opposite one.' Exit actions: Open sandbox (Experiment with "
        r"the last pair) and Next practice problem."),
    reset=(
        r"Undo reverses the last single action (one probe move, chip, window change, card drop or Test), up to 30 steps; the "
        r"first prediction lock cannot be undone. Reset opens a menu: Reset View restores the window $[-6, 6]$ and hides the "
        r"faint points; Reset Phase restores the opening state of the current tab and clears its segments and cards, and is "
        r"disabled in Predict after the lock; New Case loads, in Experiment and Observe, the next of the pairs "
        r"$(-8, -\frac{3}{2})$, $(\frac{3}{2}, 9)$, $(-\frac{7}{2}, \frac{5}{2})$, and in Explain the next tier. Completed "
        r"tiers stay marked until a full reload."),
    constraints=[
        r"Colour tokens: graph cobalt #1D4ED8 (solid); probe $a$ magenta #BE185D (circle), probe $b$ teal #0F766E (square), "
        r"probe $c$ amber #B45309 (triangle), each lettered; asymptotes dashed dark slate with their equations beside them; "
        r"the gap hatched and labelled; grid slate #94A3B8. State is never shown by colour alone.",
        CONTRAST,
        r"One input axis is shared by the stacked axes; input and angle scales are independent and both are ticked and "
        r"labelled. The canvas takes at least 65% of the viewport.",
        r"At most 4 primary controls are visible in any tab and at most 3 linked representations.",
        KATEX,
        TOUCH,
        QUIET,
        FRAME,
    ],
    minutes=10,
)


# =====================================================================================================================
# Allocation and triage
# =====================================================================================================================
TOOLS = {
    "Where Can Sine Be Inverted?": T01,
    "Principal Value and the Symbol": T05,
    "Reciprocals and a Gap": T02,
    "Inverse Cotangent": T06,
    "Does the Inverse Always Undo?": T03,
    "Why the Interval Matters": T04,
}

TRIAGE = [
    ("2.1 Introduction, and the Historical Note (pp. 18 and 33)",
     "Low", "Orientation: why an angle must be recovered from a ratio",
     "None; N/A",
     "No",
     "Context only, with nothing to construct or test (Gate B fails). The opening video and the history block carry it."),
    ("2.2 Basic concepts: the six trigonometric functions and the inverse of a function (pp. 18 to 19)",
     "Low", "Recall of domains, ranges and the meaning of an inverse",
     "None; N/A",
     "No",
     "Prior knowledge from earlier classes and chapters; a warm-up video and practice serve it (Gate C12)."),
    ("2.2 Restricting sine: branches, principal value branch, principal value (pp. 19 and 26)",
     "High", "Constructive: build the interval that makes sine invertible and see that the choice decides the angle",
     "Drag a window along the wave, test it with a level line, swap passing windows into branches; Cat. 2",
     "Yes (Tool 1)",
     "Gate A: an abstract choice, the misconception that every angle with the right sine is the value, and linked graphs. "
     "Gate B: construction and counterexample. Gate C: it exceeds a video that shows three fixed windows."),
    ("2.2 The symbol for an inverse is not a reciprocal; the principal branch is meant by default (p. 19)",
     "Low", "Reading a notation correctly",
     "None; N/A",
     "No",
     "A convention: one numerical counterexample in a video settles it, and no action of the student adds to it (Gate B fails)."),
    ("2.2 Graph of inverse sine by interchanging the axes; mirror image in $y = x$ (pp. 19 to 20)",
     "Medium", "Visual: see a windowed piece turn into the graph of a branch",
     "Press Swap on a passing or failing window and probe the result; Cat. 2",
     "Merge into Tool 1",
     "It is the second tab of the window tool, on the same curve and the same invariant (Gate C10). The reason why the mirror "
     "is $y = x$ stays with the proof on the card."),
    ("2.2 Inverse cosine, its branches and graph (pp. 20 to 21)",
     "Medium", "Constructive: find the windows of cosine and compare them with those of sine",
     "Switch the same window tool to cosine; Cat. 2",
     "Merge into Tool 1",
     "A second function on the same canvas; a separate tool would repeat the interaction (Gate C11, anti-pattern 9)."),
    ("2.2 Principal values of inverse sine and inverse cosine for positive, zero and negative inputs, and how the two "
     "branches rise and fall (pp. 19 to 21 and 26)",
     "Medium", "Visual and modelling: see which angle a signed ratio names and how unevenly that angle turns",
     "Read a swinging arm through two sensors, step the reading evenly, design a safe band of readings; Cat. 14",
     "Yes (Tool 5)",
     "Gate A: the misconception that a negative input must give a negative angle, an uneven response that two static graphs "
     "leave unmeasured, and linked schematic, record and symbol. Gate B: manipulation and design under a tolerance. Gate C: "
     "another canvas and action than the windows of Tool 1."),
    ("2.2 Inverse cosecant and inverse secant: the gap in the domain and the missing angle (pp. 21 to 23)",
     "High", "Visual and constructive: see why no angle serves a number strictly between $-1$ and $1$",
     "Drag a point on the unit circle whose touching line marks the ratio; find or refuse an angle; Cat. 5",
     "Yes (Tool 2)",
     "Gate A: a spatial picture hidden by the reciprocal formula, the misconception that these inverses exist for every real "
     "number, and a linked number line. Gate B: direct manipulation and a refused case. Gate C: a circle construction that the "
     "window tool cannot give with a preset."),
    ("2.2 Inverse tangent and inverse cotangent: open ranges that differ (pp. 23 to 25)",
     "Medium", "Visual and comparative: one input, two principal arcs",
     "Mark the same input through the centre for tangent and cotangent and pick the principal point; Cat. 5",
     "Merge into Tool 2",
     "Same circle and same invariant, one principal arc for each ratio; the confusion of the two ranges is met in its "
     "Boundary tier and synthesis tier (Gate C10). The graphs are shown on the concept images and used in Tool 6."),
    ("2.2 Graphs of the four further inverses: direction of each piece, asymptotes and the order of two principal values "
     "(pp. 22 to 25)",
     "High", "Reasoning: find that a direction held on each piece need not hold across a gap",
     "Predict an order, probe pairs on the four graphs, construct inputs that break a claimed order; Cat. 4",
     "Yes (Tool 6)",
     "Gate A: the misconception that rising on each piece means rising throughout, linked graph, input line and order of "
     "angles, and behaviour near asymptotes. Gate B: breaking a hypothesis by construction. Gate C: the circle of Tool 2 "
     "takes one input at a time and shows no graph or order."),
    ("2.2 Table of domains and principal ranges; principal values and sums of principal values (pp. 25 to 27)",
     "Low", "Fluency: apply the table term by term",
     "None; N/A",
     "No",
     "Evaluation is practice on paper; a tool would retype exercises (anti-pattern 15)."),
    ("2.3 Properties: where they hold, the two cancellation results and those for the other functions; angles outside the "
     "principal branch (pp. 27 and 30)",
     "High", "Predictive and comparative: overcome the belief that an inverse always undoes",
     "Predict the returned angle, record many round trips, switch the order of composition; Cat. 11",
     "Yes (Tool 3)",
     "Gate A: a persistent misconception, a dependency on graph, record and symbol, and a condition that is hard to see in "
     "formulae. Gate B: prediction and counterexamples. Gate C: its own axis of angles; not a preset of Tools 1 or 2."),
    ("2.3 Proving results by substitution and the role of the interval of the variable (p. 28)",
     "High", "Reasoning: locate where a proof by substitution stops being valid and repair it",
     "Break a claimed identity, bracket where it holds, build the replacement formula; Cat. 10",
     "Yes (Tool 4)",
     "Gate A: three linked intervals, and the misconception that an identity found by substitution holds for every value. "
     "Gate B: breaking a hypothesis. Gate C: a chain of two angles that Tool 3, with one angle, does not carry."),
    ("2.3 Writing expressions in simplest form (pp. 28 to 29)",
     "Medium", "Procedural: choose a substitution, then check the interval before cancelling",
     "The interval check is rehearsed in Tool 4; choosing the substitution is paper work",
     "Merge into Tool 4",
     "The choice of substitution is symbolic practice carried by videos and worked examples; only the interval step needs "
     "action, and Tool 4 gives it (Gate C11)."),
    ("2.3 Values of nested and combined expressions (pp. 29 to 30)",
     "Medium", "Procedural: work outwards from the innermost principal value",
     "None; N/A",
     "No",
     "Gate B fails: it is a calculation in fixed order, best shown by worked examples (anti-pattern 15)."),
    ("Mixed revision: sums of inverse values, equations and the testing of roots (pp. 30 to 31)",
     "Medium", "Synthesis: choose a method, fix the interval of a sum, reject false roots",
     "None; N/A",
     "No",
     "The ideas that need action, principal branches and intervals, are those of Tools 3 and 4. Solving and testing roots is "
     "written reasoning; a tool would clone the exercises (Gate C12, anti-pattern 15)."),
    ("Summary of the chapter (p. 32)",
     "Low", "Revision",
     "None; N/A",
     "No",
     "A summary sheet and concept map serve revision (Gate B fails)."),
]
