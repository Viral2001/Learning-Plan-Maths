# -*- coding: utf-8 -*-
"""Class 11, Chapter 4 (Complex Numbers and Quadratic Equations): the tools of the plan, written to the
Interactive Math Tool Design Framework (21 fields). Nothing is built; each tool is the specification of a placeholder.

Allocation (framework archetype 2, Moderately Complex, three gates applied): exactly three tools with three different
categories, UI patterns and cognitive verbs. The plan also keeps its four earlier tools, so each of these sits on a card
that has no other tool.
  M11-CH04-T01  Root Rule Breaker                    Cat. 10, UI 7, construct      card: Two Square Roots and One Symbol
  M11-CH04-T02  Product and Conjugate Compare Lab    Cat. 11, UI 3, distinguish    card: Dividing With the Conjugate
  M11-CH04-T03  Argand Plane Lab                     Cat. 1,  UI 2, locate         card: The Argand Plane
Not built, on purpose: polar form, argument, rotation-and-dilation of a product and quadratic equations (these pages
contain none of them). A quarter turn appears only as a labelled visual reading of the cycle of powers of i, in Tab 3 of
Tool 3, and is not assessed. The point of -z and the order statement are labelled extensions and are not assessed.

Every number below was checked with sympy or exact fractions (see the report): defaults, challenge cases, acceptance
logic and edge cases. None of the defaults or challenge cases occurs in a question, example or video of this chapter.
"""
from dsl import tool

CHAPTER_NAME = "Chapter 4: Complex Numbers and Quadratic Equations"
CLASS = "Class 11 Mathematics"

# ====================================================================================================================
# Tool 1: Root Rule Breaker  (module M3, card "Two Square Roots and One Symbol", before the card that derives the result)
# ====================================================================================================================
T01 = tool(
    tid="M11-CH04-T01",
    name="Root Rule Breaker",
    class_subject=CLASS,
    chapter=CHAPTER_NAME,
    reference="section 4.3.6, pp. 79 to 80",
    concept=r"Whether $\sqrt{a}\,\sqrt{b} = \sqrt{ab}$ survives when the sign of $a$ or $b$ changes, with the convention $\sqrt{-c} = \sqrt{c}\,i$ for $c > 0$: the safe case $a, b > 0$ against the broken hypothesis, zero included.",
    category="Cat. 10: Proof Exploration Tool",
    ui_pattern="UI 7: Challenge-Based Problem-Solving Interface",
    objective=r"Construct counterexamples that show exactly which sign cases break $\sqrt{a}\,\sqrt{b} = \sqrt{ab}$.",
    experience=r"The student breaks the hypothesis that $a$ and $b$ are positive, one sign at a time, and watches two routes to the same product, roots first or product first, either agree or split. The routes split only when both numbers are negative, because the left route meets $i \cdot i = -1$ while the right route stays positive. The student ends with a counterexample they built themselves and the one line of algebra that explains it.",
    initial_screen=(
        r"Opens directly in the Predict phase, with no introduction screen. Landscape layout: the live canvas is 72% of the width and a right rail is 28%; the canvas uses the full height. "
        r"Canvas top, in cobalt #1D4ED8 (KaTeX, 20 px): the question $\sqrt{a}\,\sqrt{b} = \sqrt{ab}\ ?$. "
        r"Canvas centre: an empty $3 \times 3$ sign map with rows labelled $a > 0$, $a = 0$, $a < 0$ and columns labelled $b > 0$, $b = 0$, $b < 0$; each cell is a 72 px square with a dark slate #334155 dashed outline and no mark. "
        r"Under the map, two ghost route panels drawn as slate outlines with no numbers, the left headed Roots first and the right headed Product first; they stay inactive until the prediction is locked. "
        r"Right rail: a teal #0F766E outlined card headed Convention that reads $\sqrt{-c} = \sqrt{c}\,i$ for $c > 0$; below it the pair that will be tested after locking, $a = 24$ and $b = 6$ with both signs positive, shown dimmed. "
        r"Visible controls: the sign map, Lock prediction (disabled), Undo and Reset. One-line gesture cue, dismissed on the first tap: Tap a cell."),
    objects=[
        ("Sign map", "tap grid, then read-only grid",
         r"$3 \times 3$ cells for the cases of $(a, b)$ with each of $a$ and $b$ positive, zero or negative. Predict phase: a tap cycles a cell blank, equal, differ, blank, and the mirror cell $(b, a)$ changes with it, because swapping $a$ and $b$ changes neither route. From Experiment on, each cell shows its tested result (equal: cobalt tick and the word equal; differ: magenta hatch and the word differ), with the student's prediction kept as a small dark slate ring in the cell corner. In Experiment the map is read-only; in Observe a tap on a filled cell loads that sign case into the two sign toggles."),
        ("Lock prediction", "button",
         r"Solid primary button, at least 44 px high. Enabled only when all nine cells are marked equal or differ. One press stores the prediction and unlocks the route panels; only Reset Phase undoes it."),
        (r"Sign toggle for $a$", "3-segment toggle",
         r"Segments $a > 0$, $a = 0$, $a < 0$, each at least 44 by 44 px; default $a > 0$. Choosing a segment sets $a$ to $+m_a$, $0$ or $-m_a$, where $m_a$ is the stored magnitude. Left and Right arrow keys move between segments."),
        (r"Magnitude of $a$", "integer stepper with number field",
         r"Minimum $1$, maximum $99$, step $1$, default $24$. Plus and minus buttons and a typed field that accepts whole numbers only. Disabled (greyed, value kept) while the sign toggle is on $a = 0$."),
        (r"Sign toggle for $b$", "3-segment toggle",
         r"Segments $b > 0$, $b = 0$, $b < 0$, each at least 44 by 44 px; default $b > 0$. Choosing a segment sets $b$ to $+m_b$, $0$ or $-m_b$, where $m_b$ is the stored magnitude."),
        (r"Magnitude of $b$", "integer stepper with number field",
         r"Minimum $1$, maximum $99$, step $1$, default $6$. Same behaviour as the magnitude of $a$. Disabled while the sign toggle is on $b = 0$."),
        ("Assume the rule", "toggle button",
         r"Observe phase. When on, the tool assumes $\sqrt{a}\,\sqrt{b} = \sqrt{ab}$ for the current pair and writes the consequence line by line in the contradiction strip under the route panels. Off by default."),
        ("Justification chips", "tap-to-fill chips",
         r"Explain phase. Three blanks in the argument for $a = -p$ and $b = -q$ with $p, q > 0$, written for the pair on which Assume the rule was last pressed on a differing case; each blank offers 3 or 4 chips in a fixed mixed order (the fitting chip is never always first). Blank 1 is one chip that fills both boxes of its line. A tap fills the blank and checks it at once; a filled blank can be tapped again to change it."),
        ("Pair entry", "two whole-number fields",
         r"Challenge phase. Fields for $a$ and $b$, each from $-99$ to $99$, step $1$, blank at the start, whole numbers only (a decimal or a fraction is not accepted). Tab moves from $a$ to $b$."),
        ("Test pair", "button",
         r"Challenge phase. Solid primary button, enabled when both fields hold whole numbers in range. One press evaluates both routes for the submitted pair and shows them in full."),
    ],
    representations=["Twin route panels (roots first, product first)", "Sign map of the nine cases", "Contradiction strip"],
    actions=[
        r"Tap cells of the sign map to mark where the two routes will differ, then press Lock prediction.",
        r"Tap a segment of the sign toggle of $a$ or of $b$ to break or restore the hypothesis that the number is positive.",
        r"Change the magnitude of $a$ or $b$ with the stepper or by typing a whole number.",
        r"Press Assume the rule on a case where the routes disagree and read the consequence line by line.",
        r"Tap a chip to fill a blank in the argument.",
        r"Type $a$ and $b$ in the Pair entry fields and press Test pair.",
        r"Press Undo to reverse the last toggle, number or chip; press Reset to restore the phase.",
    ],
    behaviour=[
        r"All numbers are whole numbers. Magnitudes run from $1$ to $99$, so $|ab| \le 9801$ and every radical is simplified exactly with integer arithmetic.",
        r"In Experiment, Observe and Explain a change takes effect at once, with at most 150 to 250 ms of motion. Nothing is evaluated in Predict until Lock prediction is pressed.",
        r"The sign toggle decides the sign and the magnitude never changes it. A magnitude typed as $0$, as a negative number, as a decimal or as text is rejected: the field keeps its old value, shows a dark slate dashed outline and the line Enter a whole number from 1 to 99.",
        r"Switching a number to zero keeps its stored magnitude, so returning to positive or negative restores the same $|a|$ or $|b|$.",
        r"The first result for a sign case fills its cell. Later tests of the same case add to a small count in the cell and must agree, because the result depends only on the signs.",
        r"Observe opens when all nine cells hold a result (a mirror cell fills with its partner). Explain opens after the student has pressed Assume the rule on a case where the routes disagree.",
        r"Challenge entries that are out of range or not whole numbers are not evaluated: the fields stay editable and the line Use whole numbers from -99 to 99 appears. Tier 2 shows two empty slots, one for each pair the task asks for, and a submitted pair is placed in the slot it fits; after a pair fills a slot the fields clear, and a pair that fills nothing stays in the fields, editable.",
        r"Observe and Explain use the magnitudes the student last set in Experiment: in Observe the two magnitude steppers are hidden and the sign toggles are the only inputs, so a tap on a filled cell of the sign map sets the signs and keeps those magnitudes. Changing a sign toggle while Assume the rule is on turns it off and clears the contradiction strip. A phase that has been opened stays open after Reset Phase, even when its results are cleared.",
        r"Placement: this tool comes before the card that derives the result. It uses only the convention of its own card and the rule for positive numbers known from earlier classes, and it states that the rule fails for two negative numbers only after the student's own test of such a pair.",
        r"Touch and keyboard: every segment, chip and button is at least 44 by 44 px and there is no drag in this tool. The tab order follows the visual order; Space or Enter activates a control; the arrow keys change segments.",
    ],
    rules=[
        r"Convention (the symbol): for $c > 0$, $\sqrt{c}$ is the positive root and $\sqrt{-c} = \sqrt{c}\,i$; also $\sqrt{0} = 0$. The other root of a negative number, $-\sqrt{c}\,i$, is never what the symbol means.",
        r"Left route (roots first): rewrite each root with the convention, then multiply and replace $i^2$ by $-1$. Right route (product first): form $ab$ first, then apply the convention to $\sqrt{ab}$.",
        r"Sign cases. (i) $a > 0$ and $b > 0$: both routes give $\sqrt{ab}$. (ii) Exactly one number negative, say $a = -p$ with $p > 0$ and $b > 0$: left $\sqrt{p}\,i\,\sqrt{b} = \sqrt{pb}\,i$ and right $\sqrt{-pb} = \sqrt{pb}\,i$, so they agree (the same with $a$ and $b$ swapped). (iii) Both negative, $a = -p$ and $b = -q$ with $p, q > 0$: left $(\sqrt{p}\,i)(\sqrt{q}\,i) = -\sqrt{pq}$ and right $\sqrt{pq}$, so the routes differ and left $= -$ right. (iv) $a = 0$ or $b = 0$, both included: both routes give $0$.",
        r"Verdict: the routes are equal exactly when their simplified exact forms are identical. Each side is written as $u + vi$ with $u$ and $v$ of the form $k\sqrt{m}$ ($m$ square free) before comparing; no decimal is ever used in a decision. Example: $\sqrt{24} = 2\sqrt{6}$ and $\sqrt{-6} = \sqrt{6}\,i$.",
        r"The nine-cell map has exactly one differing case, $(a < 0,\ b < 0)$, and that cell is its own mirror. Zero cases: $(a = 0$ or $b = 0)$ always agree, both routes reading $0$.",
        r"Contradiction strip (Assume the rule, both numbers negative): assuming $\sqrt{a}\,\sqrt{b} = \sqrt{ab}$ gives $-\sqrt{pq} = \sqrt{pq}$, which forces $\sqrt{pq} = 0$; that is false because $pq \ge 1$. For $a = b = -1$ the strip uses the chain $i^2 = \sqrt{-1}\,\sqrt{-1} = \sqrt{(-1)(-1)} = \sqrt{1} = 1$ against $i^2 = -1$. When the routes agree the strip writes that the assumption adds no contradiction, shows the common value and stops.",
        r"Explain argument for $a = -p$, $b = -q$ with $p, q > 0$ (three blanks; the fitting chip is named here, the screen shows the chips in the fixed order given). Blank 1, $\sqrt{a} = \sqrt{p}\,\boxed{\ }$ and $\sqrt{b} = \sqrt{q}\,\boxed{\ }$ (one chip fills both boxes): chips in the order [$-i$], [$i$], [$1$], [$-1$]; fitting chip $i$. Blank 2, $\sqrt{a}\,\sqrt{b} = \sqrt{p}\,\sqrt{q}\cdot i \cdot i = \boxed{\ }$: chips in the order [$\sqrt{pq}$], [$\sqrt{pq}\,i$], [$-\sqrt{pq}$]; fitting chip $-\sqrt{pq}$. Blank 3, $ab = pq > 0$, so $\sqrt{ab} = \boxed{\ }$: chips in the order [$\sqrt{pq}\,i$], [$\sqrt{pq}$], [$-\sqrt{pq}$]; fitting chip $\sqrt{pq}$. The tool then writes the closing line itself: since $\sqrt{pq} > 0$, $-\sqrt{pq} \neq \sqrt{pq}$, so the routes differ. The chip $-i$ in blank 1 is shown as not the convention (the symbol means $+i$), even though it would give the same product.",
        r"Edge cases. Perfect squares: $\sqrt{-36}$ is written $6i$. Equal numbers are allowed: $a = b = -24$ gives left $-24$ and right $24$. Magnitude $1$ twice, $a = b = -1$, triggers the chain above. The hypothesis zero disables the magnitude. Only whole numbers from $-99$ to $99$ are accepted anywhere; fractions and decimals are outside this tool.",
        r"Default state (checked exactly): $a = 24$, $b = 6$ gives left $2\sqrt{6} \cdot \sqrt{6} = 12$ and right $\sqrt{144} = 12$. With $a = -24$, $b = -6$ the left route is $-12$ and the right route $12$. With $a = -24$, $b = 6$ both routes give $12i$.",
    ],
    visual_response=[
        (r"Tap a sign-map cell (Predict)", r"Within 150 ms the cell shows the next mark: a hollow dark slate ring with the word equal, then a hollow dark slate hatch with the word differ, then blank. The mirror cell changes in the same frame."),
        (r"Press Lock prediction", r"The marks freeze as small dark slate rings. The ghost panels fill for the pair $a = 24$, $b = 6$ (200 ms fade) and the cell $(a > 0,\ b > 0)$ takes its result. Left panel, cobalt, headed Roots first: $\sqrt{24} = 2\sqrt{6}$, $\sqrt{6}$, product $12$. Right panel, magenta, headed Product first: $ab = 144$, $\sqrt{144} = 12$. Between the panels an amber #B45309 symbol $=$ with the word equal."),
        (r"Set a sign toggle to negative", r"The left panel rewrites that root as $\sqrt{p}\,i$ with the factor $i$ in amber and underlined (not colour alone); the product line and the $i \cdot i$ step update. The right panel updates $ab$ and $\sqrt{ab}$. The central symbol, the word beside it and the sign-map cell update in the same frame; the previous values stay for 1 second as a line of smaller dark slate type under each panel."),
        (r"Set a sign toggle to zero", r"The matching magnitude greys out, the root line reads $\sqrt{0} = 0$, both panels read $0$ and the central symbol is $=$."),
        (r"Test the case with both numbers negative for the first time", r"The sign-map cell turns magenta with hatch and the word differ, the central symbol changes to $\neq$ (magenta, with the word differ) and the amber $i \cdot i = -1$ step pulses once (200 ms). The prediction ring and the result sit side by side in the cell."),
        (r"Press Assume the rule (both numbers negative)", r"Under the panels the contradiction strip appears within 200 ms with its lines already written, one under the other: the assumption, the consequence $-\sqrt{pq} = \sqrt{pq}$ with the student's numbers, and the false statement $\sqrt{pq} = 0$ in magenta with a cross-hatched line; for $a = b = -1$ it writes the $i^2$ chain."),
        (r"Press Assume the rule (routes agree)", r"The strip writes that nothing contradicts the assumption for this case and shows the common value in amber."),
        (r"Tap a chip in Explain", r"The blank takes the chip. A fitting chip turns the line teal with a tick and the word fits; any other chip turns the line magenta, dashed, and shows the value that chip would give for the student's own pair beside the value the tool computed."),
        (r"Press Test pair (Challenge)", r"Both routes for the submitted pair appear in full, in the same cobalt and magenta panels, with the sign case named under them. The challenge line then states in words which condition of the task the pair met or did not meet."),
    ],
    feedback=[
        (r"Changes a parameter (sign toggle or magnitude), immediate", r"Both route panels, the central symbol and the sign-map cell update in the same frame; the previous values stay for 1 second as a line of smaller dark slate type so the two states can be compared."),
        (r"Locks a prediction", r"Each cell keeps the student's mark as a small ring. The tool says only: Now test each case. It does not say which cells differ."),
        (r"Tests a case where the routes agree", r"The cell takes a cobalt tick and a one-line reason that names the step that kept the rule, for example for one negative number: root first gives $\sqrt{pb}\,i$, product first gives $\sqrt{-pb} = \sqrt{pb}\,i$."),
        (r"Reaches the relationship: tests both numbers negative", r"The cell turns magenta and reads differ. One line: Two factors of $i$ meet only when both numbers are negative, and $i \cdot i = -1$ flips the sign of the left route. Then the prompt: Can you find a pair in this case where the routes agree?"),
        (r"Result differs from the prediction", r"The ring and the result sit side by side. The tool states what was marked and what was found without judging, for example: You marked equal; the routes gave $-12$ and $12$."),
        (r"Invalid build: decimal, text, $0$ or a negative magnitude, or a value out of range", r"The field keeps its old value, shows a dark slate dashed outline and the line Enter a whole number from 1 to 99. Nothing is evaluated."),
        (r"Fills a wrong chip in Explain", r"The chip is placed into the student's own pair and the implied value is shown next to the computed one, for example: this chip would make the left route $12$, but $\sqrt{p}\,i \cdot \sqrt{q}\,i$ with $p = 24$, $q = 6$ is $-12$. The blank stays editable."),
        (r"Submits a challenge pair that does not meet the task, delayed", r"After Test pair both routes are shown for the submitted pair and the unmet condition is named in terms of that pair, for example: for $(-7, 8)$ the routes agree, $\sqrt{-7}\,\sqrt{8} = 2\sqrt{14}\,i = \sqrt{-56}$; a pair with both numbers negative is needed. A pair that gives another value shows its own left value, for example $(-10, -40)$ gives $-20$ for a target of $-30$."),
        (r"Gets stuck: 3 tries in a row that fill no new cell (Experiment) or fail the same condition (Challenge), or 45 seconds without input", r"The three-tier hint ladder opens on request and offers itself once: tier 1 visual spotlight, tier 2 conceptual nudge, tier 3 worked micro-step. Tier 1 never states the answer."),
        (r"Timing", r"Immediate in Experiment, Observe and Explain. Delayed in Predict (the student commits first) and in Challenge (the student commits, presses Test pair, and only then sees the consequence of the pair they entered)."),
        (r"Completes a challenge tier", r"One consolidating line that names the invariant the student used, for example: Negative on both sides puts two factors of $i$ together, so the left route is $-\sqrt{ab}$. The next tier opens; completed tiers stay marked."),
    ],
    hints=(
        r"Tier 1, visual spotlight (pulses the relevant feature once for 200 ms, never states the answer): in Predict it pulses the Convention card; in Experiment and Observe it pulses the last line of each route panel; in Explain it pulses the line that holds the open blank; in Challenge it pulses the Pair entry fields.",
        r"Tier 2, conceptual nudge (one question under the panels): Predict, which of the nine cases put a negative number under a root in the left route? Experiment and Observe, in the left route how many factors of $i$ meet, and what is the product of two of them? Explain, which sign does the product $i \cdot i$ put in front of $\sqrt{pq}$? Challenge Tier 1, which cell of the sign map split the routes, and what signs do $a$ and $b$ have there? Challenge Tier 2, in the sign map, which cells with $a$ negative show equal routes? Challenge Tier 3, what is the left route in terms of $ab$ when both numbers are negative?",
        r"Tier 3, worked micro-step (shows one step and leaves the rest to the student; Predict has tiers 1 and 2 only, because a worked step there would give the prediction): Experiment, the tool sets the toggles to the first empty cell of the sign map and writes its left route up to the last step, which stays blank. Observe, the tool writes the first line of the assumption for the current case and leaves the consequence to the student. Explain, the tool fills blank 1 and leaves blanks 2 and 3. Challenge Tier 1 and Tier 2, the tool types $a = -p$ with the student's last magnitude and leaves $b$ blank. Challenge Tier 3, the line $\sqrt{a}\,\sqrt{b} = -\sqrt{ab}$ is shown and the student finds $ab$.",
    ),
    flow="Predict -> Experiment -> Observe -> Explain",
    phases=[
        dict(name="Predict", purpose=r"Commit to the sign cases where the two routes will differ before any value is shown.",
             prompt=r"Mark each sign case where the two routes will differ.",
             controls=["Sign map", "Lock prediction"], feedback="delayed"),
        dict(name="Experiment", purpose=r"Break the hypothesis that a number is positive, one sign at a time, and read both routes.",
             prompt=r"Set the signs of $a$ and $b$, then compare the routes.",
             controls=[r"Sign toggle for $a$", r"Magnitude of $a$", r"Sign toggle for $b$", r"Magnitude of $b$"], feedback="immediate"),
        dict(name="Observe", purpose=r"Find the single sign case that splits the routes and follow the assumption to its contradiction.",
             prompt=r"Open the sign case that splits the routes, then assume the rule.",
             controls=["Sign map", "Assume the rule", r"Sign toggle for $a$", r"Sign toggle for $b$"], feedback="immediate"),
        dict(name="Explain", purpose=r"State why the routes split, by completing the argument for two negative numbers.",
             prompt=r"Fill each blank of the argument with the chip that fits.",
             controls=["Justification chips"], feedback="immediate"),
        dict(name="Challenge", purpose=r"Construct counterexamples on demand, with the result shown only after the student commits.",
             prompt=r"Construct the pairs each task asks for, then press Test pair.",
             controls=["Pair entry", "Test pair"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Construct a pair of whole numbers $a$ and $b$ with $\sqrt{a}\,\sqrt{b} \neq \sqrt{ab}$.",
         r"Accepted when both fields hold whole numbers from $-99$ to $99$ and the exact routes differ. By the sign cases this happens exactly when $a \le -1$ and $b \le -1$. No tolerance: the two simplified exact forms are compared. If the routes agree the tool shows them side by side and names the sign case; the student may submit again at no cost."),
        ("Boundary or misconception",
         r"Disprove the claim that the rule fails whenever $a$ is negative: build one pair with $a < 0$ and $b > 0$, and one pair with $a < 0$ and $b = 0$.",
         r"Two submissions, in either order. A submission fills the first slot when $a \le -1$ and $b \ge 1$, and the second slot when $a \le -1$ and $b = 0$; for both, the exact routes are computed and shown to agree (computed, not assumed). Both slots must be filled. A pair that fills neither slot is shown with both routes and the unmet condition."),
        ("Inverse or synthesis",
         r"Find whole numbers $a$ and $b$, both negative, with $\sqrt{a}\,\sqrt{b} = -30$.",
         r"Accepted when $a, b \in \{-99, \dots, -1\}$ and the left route simplifies exactly to $-30$, which holds exactly when $ab = 900$: the magnitudes are $\{10, 90\}$, $\{12, 75\}$, $\{15, 60\}$, $\{18, 50\}$, $\{20, 45\}$, $\{25, 36\}$ or $\{30, 30\}$, in either order. A pair with another product shows its own left value so the student can adjust, for example $(-10, -40)$ gives $-20$ and $(30, 30)$ gives $30$."),
    ],
    completion=(
        r"Mathematical Takeaway Card, built from the student's own state, on the canvas in place of the panels: line 1, the rule $\sqrt{a}\,\sqrt{b} = \sqrt{ab}$ held in every sign case tested except $a < 0$, $b < 0$, and holds when a number is zero; "
        r"line 2, the student's own counterexample with both routes written out, in the form $\sqrt{a}\,\sqrt{b} = -\sqrt{pq}$ against $\sqrt{ab} = \sqrt{pq}$ for their numbers; line 3, the cause, two factors of $i$ meeting and $i \cdot i = -1$. "
        r"Exit actions: Open Sandbox (all toggles and the Pair entry free, sign map kept) and Next, which continues to the card When the Root Rule Breaks."),
    reset=(
        r"Undo reverses the last single action (a toggle, a number, a chip or a tap on the sign map) back to the start of the current phase, up to 20 steps. "
        r"Reset View has nothing to reset in this tool and is disabled. "
        r"Reset Phase restores the entry state of the current phase (Predict clears the marks; Experiment restores the magnitudes of the current case, $a = 24$ and $b = 6$ in the first case, with both signs positive, and clears the map results; Observe turns Assume the rule off and keeps the sign case; Explain clears the chips; Challenge clears the entry fields and the two slots of Tier 2) and keeps every challenge tier already completed and every phase already opened. "
        r"New Case replaces the magnitudes with the next pair from $(24, 6)$, $(28, 7)$, $(40, 10)$, $(54, 6)$, $(63, 7)$ and clears the map and the chips; completed phases stay marked complete, and from then on Reset Phase restores that pair."),
    constraints=[
        r"Contrast: text at least 4.5:1 and graphics at least 3:1 against white #FFFFFF. Tokens: cobalt #1D4ED8 for the left route and primary objects, magenta #BE185D for the right route and the differ result, teal #0F766E for the Convention card and a fitting chip, amber #B45309 for the factor $i \cdot i$ and the central symbol, slate #94A3B8 (2.56:1 on white) only for the ghost panels, which carry nothing to read, and dark slate #334155 for prediction rings, outlines and any neutral text.",
        r"Never colour alone: every state also has a word (equal, differ, fits) and a stroke style (solid for equal, hatched for differ, dashed for ghost).",
        r"All mathematics is typeset with KaTeX; numbers use tabular numerals so values do not shift; the font is a clean sans-serif at 14 to 16 px for body text.",
        r"At most 4 visible primary controls in any phase and at most 3 linked representations on screen at once; Undo and Reset are always visible. The sign map counts as one control (one selector of nine cells whose cells map one to one onto the cases it shows). The live canvas is at least 65% of the viewport (72% specified).",
        r"Touch targets at least 44 by 44 px; full keyboard operation with a visible focus ring; no motion longer than 250 ms and none that is decorative; no sound; no autoplay; the first screen loads in under 1.5 seconds.",
        r"No instruction paragraph anywhere: prompts are one imperative sentence of at most 15 words; no extrinsic game elements and no decorative imagery.",
    ],
    minutes=12,
)

# ====================================================================================================================
# Tool 2: Product and Conjugate Compare Lab  (module M4, card "Dividing With the Conjugate", before "Testing Before Proving")
# ====================================================================================================================
T02 = tool(
    tid="M11-CH04-T02",
    name="Product and Conjugate Compare Lab",
    class_subject=CLASS,
    chapter=CHAPTER_NAME,
    reference="section 4.4, p. 81",
    concept=r"Which operations the modulus and the conjugate respect: $|z_1 z_2|$, $\overline{z_1 z_2}$ and the quotient versions, contrasted with the sum $|z_1 + z_2|$ against $|z_1| + |z_2|$ (one contrast pair, product against sum).",
    category="Cat. 11: Comparison & Analysis Tool",
    ui_pattern="UI 3: Algebraic Manipulation Interface",
    objective=r"Distinguish the claims that held for every pair of complex numbers tested from the one that fails, using pairs the student chooses.",
    experience=r"Two panels evaluate the same five claims from the same two editable numbers, one by combining first and measuring after, the other by measuring first and combining after. Four claims agree for every pair the student tries, while the sum claim fails for most pairs and holds only for special ones. The student learns that one pair can disprove a claim but many agreeing pairs cannot prove one, and that these claims need proofs.",
    initial_screen=(
        r"Opens in the Predict phase, with no introduction screen. Landscape layout: the comparison workspace is 72% of the width and a right rail is 28%. The workspace holds two equal panels side by side with a narrow gutter between them. "
        r"Left panel, headed Combine, then measure, in cobalt #1D4ED8; right panel, headed Measure, then combine, in magenta #BE185D. Each panel has the same five aligned rows, written as claims with the two sides facing each other: "
        r"row 1, $|z_1 z_2|$ against $|z_1|\,|z_2|$; row 2, $\overline{z_1 z_2}$ against $\overline{z_1}\,\overline{z_2}$; row 3, $\left|\frac{z_1}{z_2}\right|$ against $\frac{|z_1|}{|z_2|}$; row 4, $\overline{\left(\frac{z_1}{z_2}\right)}$ against $\frac{\overline{z_1}}{\overline{z_2}}$; row 5, $|z_1 + z_2|$ against $|z_1| + |z_2|$. "
        r"Rows 3 and 4 carry the condition $z_2 \neq 0$. Every value is hidden behind a dark slate #334155 dashed box. The gutter of each row holds a prediction switch with two positions, Holds for every pair and Can fail, set to neither. "
        r"Right rail: the pair that will be tested after locking, $z_1 = -4 + i$ and $z_2 = -2 - 2i$, shown dimmed, and an empty test log. The entries for $z_1$ and $z_2$ are locked until the prediction is locked. Visible controls: the five switches, Lock prediction (disabled until all five are set), Undo and Reset."),
    objects=[
        ("Prediction switches", "five 2-position switches",
         r"One switch per row in the gutter, positions Holds for every pair and Can fail, each at least 44 by 44 px, no default position. Active in Predict only; afterwards they stay visible as small dark slate rings next to the row verdict."),
        ("Lock prediction", "button",
         r"Solid primary button at least 44 px high, enabled when all five switches are set. One press stores the prediction, unlocks the entries, evaluates the default pair and logs it. Only Reset Phase undoes it."),
        (r"Entry for $z_1$", "two number fields",
         r"Real part $a$ and imaginary part $b$ of $z_1 = a + bi$. Each field accepts a whole number, a fraction $p/q$ with $q$ from 1 to 12, or a decimal with at most two places (converted exactly, so $0.5$ becomes $\tfrac{1}{2}$), from $-12$ to $12$. Default $a = -4$, $b = 1$. Pressing Enter in any of the four fields commits $(z_1, z_2)$ with the four current values when all four are valid; moving between fields does not commit, so no half-typed pair is logged. The plus and minus buttons step a part by $1$, stop at $-12$ and $12$, and commit at once. In Challenge, Enter only checks a field and Test pair evaluates. In Challenge Tier 3 the entry for $z_1$ is locked at $-2 + 4i$ and shown, not editable."),
        (r"Entry for $z_2$", "two number fields",
         r"Real part $c$ and imaginary part $d$ of $z_2 = c + di$, same rules as $z_1$. Default $c = -2$, $d = -2$."),
        ("Show difference", "toggle",
         r"Off by default. When on, the gutter of each row shows the exact value of (left side) minus (right side), written as $0$ when the sides are equal."),
        ("Claim chips", "two chips per row",
         r"Explain phase. Chips Disproved by a pair in my log and Still needs a proof for each row. Disproved is enabled only for a row for which the log holds a pair whose two sides differ; choosing it opens that pair. There is no chip that says proved."),
        (r"Entry for $w_2$", "two number fields",
         r"Challenge Tier 3 only. Real and imaginary parts of a second number $w_2$, same entry rules as $z_1$, blank at the start."),
        ("Test pair", "button",
         r"Challenge phase. Solid primary button, enabled when every editable field shown holds a valid number. One press evaluates the submitted numbers in the twin panels and checks the task. In Challenge Tier 2, once step 1 is accepted, the entries lock and this button is replaced by one selector of three chips for step 2 (a positive real number, a negative real number, not a real number)."),
    ],
    representations=["Twin comparison panels (five paired rows)", "Test log of the pairs tried", "Difference line per row"],
    actions=[
        r"Set the five prediction switches, then press Lock prediction.",
        r"Type the real and imaginary parts of $z_1$ and of $z_2$, including numbers with a zero part, and commit with Enter.",
        r"Read the left and right value of each row and the symbol between them.",
        r"Switch on Show difference and read the exact difference of each row.",
        r"Choose a chip for each row: disproved by a pair in the log, or still needs a proof.",
        r"In the challenge, type the numbers a task asks for and press Test pair.",
        r"Press Undo to reverse the last entry; press Reset to restore the phase.",
    ],
    behaviour=[
        r"Entries: parts from $-12$ to $12$ inclusive, whole numbers, fractions $p/q$ with $q$ from 1 to 12 and decimals of at most two places; all are stored as exact fractions and shown in lowest terms. Anything else leaves the field unchanged, outlines it with a dark slate dashed stroke and shows Enter a number from -12 to 12, such as -3/2.",
        r"Committing a valid pair evaluates all five rows within 100 ms and adds the pair to the log: newest first, at most 12 pairs, no duplicates (a commit of a pair already in the log adds no line); $(z_1, z_2)$ and $(z_2, z_1)$ count as different pairs. When a thirteenth pair is added the oldest line that is not pinned drops off. Each log line shows the pair, the five verdict symbols, the quotient $z_2 \div z_1$ (or the words no quotient when $z_1 = 0$) and exactly one tag, chosen in this order: contains zero (either number is $0$), both real, one real (exactly one imaginary part is $0$), both non-real.",
        r"Rows 3 and 4 need $z_2 \neq 0$. When $z_2 = 0$ both panels show undefined in dark slate for these rows, with the line Division by $0 + 0i$ is not defined; rows 1, 2 and 5 are still evaluated and the pair is still logged, but it counts toward nothing in rows 3 and 4.",
        r"Observe opens when the log holds at least 4 distinct pairs including one tagged one real and one tagged both non-real; the default pair, tagged both non-real, counts as the first. Explain opens when Observe has been open and the student has pressed Show difference at least once. A phase that has been opened stays open after Reset Phase, even when its log is cleared. The next card, Testing Before Proving, compares one pair for rows 1 and 5 by hand; Predict asks whether each claim holds for every pair, which one pair cannot settle.",
        r"Exact display. Moduli are written as simplified radicals (for example $\sqrt{136} = 2\sqrt{34}$), products and quotients of radicals are combined and simplified, and the real and imaginary parts of products, quotients and conjugates are fractions in lowest terms. A decimal to 3 places appears only as a second line in dark slate for reading and is never used to decide equal or not equal.",
        r"The twin panels keep identical row heights and number formats so that the eye moves horizontally across a row; a row is never reordered or hidden.",
        r"Touch and keyboard: fields and chips at least 44 by 44 px; Tab follows reading order ($z_1$ real part, $z_1$ imaginary part, $z_2$ real part, $z_2$ imaginary part); Enter commits; no drag in this tool.",
    ],
    rules=[
        r"Write $z_1 = a + bi$ and $z_2 = c + di$ with $a, b, c, d$ rational. Product: $z_1 z_2 = (ac - bd) + (ad + bc)i$. For $z_2 \neq 0$ (that is $c^2 + d^2 > 0$) the quotient is $\frac{z_1}{z_2} = \frac{(ac + bd) + (bc - ad)i}{c^2 + d^2}$. Conjugate: $\overline{u + vi} = u - vi$. Modulus: $|u + vi| = \sqrt{u^2 + v^2}$.",
        r"Row verdicts are decided exactly. Rows 1 and 3 compare the squares of the two non-negative sides as rationals: row 1, $(ac - bd)^2 + (ad + bc)^2$ against $(a^2 + b^2)(c^2 + d^2)$; row 3, $\frac{(ac + bd)^2 + (bc - ad)^2}{(c^2 + d^2)^2}$ against $\frac{a^2 + b^2}{c^2 + d^2}$. Rows 2 and 4 compare real and imaginary parts as rationals. The tool computes both sides and compares them; it never assumes the result.",
        r"Row 5. Put $s = 2(ac + bd)$ and $P = (a^2 + b^2)(c^2 + d^2)$. Since $|z_1 + z_2|^2 = a^2 + b^2 + c^2 + d^2 + s$ and $(|z_1| + |z_2|)^2 = a^2 + b^2 + c^2 + d^2 + 2\sqrt{P}$, the sides are equal exactly when $s \ge 0$ and $s^2 = 4P$. Otherwise the left side is smaller (symbol $<$). Equivalently, by the identity $P - (ac + bd)^2 = (ad - bc)^2$: equal exactly when $ad - bc = 0$ and $ac + bd \ge 0$, that is when $z_1 = 0$, or $z_2 = 0$, or $z_2 \div z_1$ is a positive real number.",
        r"Rows 1 to 4 are equal for every admissible pair and the tool must show the symbol $=$ for them. The symbol $>$ never occurs in row 5. If any row ever returns a result outside these two statements, treat it as an engineering fault: show Check the entries and do not log the pair.",
        r"Edge cases. $z_2 = 0$: rows 3 and 4 undefined, other rows evaluated (row 5 equal, since $|z_1 + 0| = |z_1| + 0$). $z_1 = 0$: all rows evaluate; row 5 is equal for a trivial reason and the log tag says contains zero. Both numbers real: rows 1 to 4 equal; row 5 is equal when they have the same sign and smaller when the signs differ, for example $2$ and $-5$. Equal numbers $z_1 = z_2$: row 5 equal.",
        r"Default state (checked exactly): $z_1 = -4 + i$ and $z_2 = -2 - 2i$ give $z_1 z_2 = 10 + 6i$; $|z_1 z_2| = \sqrt{136} = 2\sqrt{34}$ and $|z_1|\,|z_2| = \sqrt{17} \cdot 2\sqrt{2} = 2\sqrt{34}$; $\overline{z_1 z_2} = 10 - 6i = (-4 - i)(-2 + 2i)$; $\frac{z_1}{z_2} = \frac{3}{4} - \frac{5}{4}i$ with modulus $\frac{\sqrt{34}}{4}$ on both sides; $\overline{z_1/z_2} = \frac{3}{4} + \frac{5}{4}i$ on both sides; and $|z_1 + z_2| = |-6 - i| = \sqrt{37}$ against $\sqrt{17} + 2\sqrt{2}$, where $\sqrt{37} < \sqrt{17} + 2\sqrt{2}$.",
        r"Explain rules. A row's Disproved chip is enabled only if the log holds a pair whose two sides differ in that row. Rows 1 to 4 can never be disproved, so for them only Still needs a proof is enabled and the tool states that agreement in the pairs tried cannot prove the claim for every pair; the count of agreeing pairs for rows 3 and 4 includes only pairs with $z_2 \neq 0$. Row 5 is disproved by any logged pair with the symbol $<$, and the default pair, which is logged when the prediction is locked, already is one.",
        r"Challenge acceptance logic is exact (see field 18): equality of row 5 holds when $ad - bc = 0$ and $ac + bd \ge 0$; strict smallness when that fails; equal moduli when $c^2 + d^2 = e^2 + f^2$ for $w_2 = e + fi$.",
    ],
    visual_response=[
        (r"Set a prediction switch", r"The switch moves within 150 ms and the row label shows the chosen position in words; no value is evaluated. Lock prediction enables when all five rows are set."),
        (r"Press Lock prediction", r"The entry fields unlock and the default pair fills both panels in a 200 ms fade. For each row the left value is written in cobalt, the right value in magenta, and the gutter shows the symbol between them: $=$ in amber #B45309 with the word equal, or $<$ in magenta with the word smaller. The student's switches stay as small dark slate rings beside the symbols."),
        (r"Commit a new pair", r"All ten values and five symbols update in the same frame. Under each value a working line in dark slate shows the intermediate result (for example $z_1 z_2 = 10 + 6i$ and $|10 + 6i| = \sqrt{136}$). The previous pair's values stay for 1 second as a line of smaller dark slate type. The pair is added to the log with its tag."),
        (r"Commit a pair with $z_2 = 0$", r"Rows 3 and 4 show undefined in dark slate in both panels; the other rows evaluate. The log line gets the tag contains zero and a dash in the quotient column."),
        (r"Commit a pair for which row 5 shows $=$", r"The row 5 symbol turns amber with a short pulse (200 ms) and the word equal, and the log line shows the quotient $z_2 \div z_1$ in amber. The log line is tagged equal on the sum row."),
        (r"Commit a pair for which row 5 shows $<$", r"The row 5 symbol is magenta with the word smaller and the log line is tagged separates the sides in magenta. The first such pair is also pinned to the top of the log."),
        (r"Switch on Show difference", r"Each gutter adds a line (left side) minus (right side) in dark slate: $0$ for equal rows, and for a smaller row the exact expression, for example $\sqrt{37} - \sqrt{17} - 2\sqrt{2}$, with its decimal to 3 places as a second line in dark slate."),
        (r"Choose a chip in Explain", r"The chip fills. A Disproved chip opens the pair that separates the sides and highlights the two values that differ; a Still needs a proof chip on rows 1 to 4 shows the count of agreeing pairs, for example agrees in 5 of 5 pairs, with the line that this is not a proof."),
        (r"Press Test pair (Challenge)", r"The submitted numbers are evaluated in the same twin panels with all five rows; the row the task is about is outlined in amber. In Tier 3 the panels hold the pair $(z_1, z_2)$ and the row 5 of the pair $(z_1, w_2)$ is added as a second line under row 5 with its own symbol. The task line states in words what the pair met or missed."),
    ],
    feedback=[
        (r"Changes a parameter (commits a pair), immediate", r"Both panels and all five symbols update in the same frame, with the previous values kept for 1 second as a line of smaller dark slate type, and the pair is logged."),
        (r"Locks a prediction", r"The panels open on the default pair. The tool does not say which switches were right; the student's switches stay as rings beside the results."),
        (r"Makes a correct move: logs a pair that separates the sides in row 5", r"The log line is tagged separates the sides. One line: One pair where the sides differ is enough to disprove a claim about every pair."),
        (r"Reaches a relationship: row 5 shows equal for two non-zero numbers", r"The quotient $z_2 \div z_1$ is shown in amber in the log line. Prompt: What do you notice about this quotient? Which other pairs would give the same?"),
        (r"Discovers a pattern: rows 1 to 4 agree in 4 or more different pairs", r"Prompt, as a question: Can you construct a pair that breaks row 1? The tool then reminds that agreement in the pairs tried is not a proof."),
        (r"Builds something invalid: $z_2 = 0$ in the quotient rows, or an unreadable entry", r"For $z_2 = 0$ the tool shows Division by $0 + 0i$ is not defined in rows 3 and 4 and still evaluates the other rows. For an unreadable entry the field keeps its old value and shows Enter a number from -12 to 12, such as -3/2."),
        (r"Makes an incorrect move: tries to call a row proved or to disprove a row with no separating pair", r"No chip says proved. For a row without a separating pair the tool shows the count of agreeing pairs and the line: No pair in your log separates the sides, and agreeing pairs do not prove the claim. For row 5 with a separating pair in the log it shows that pair and the two different values."),
        (r"Submits a challenge pair that does not meet the task, delayed", r"The pair is evaluated in the twin panels and the unmet condition is named in terms of the pair, for example: $z_2 \div z_1 = \frac{1}{2} - \frac{1}{4}i$ is not a positive real number, so the sum row is smaller, not equal. The entries stay editable."),
        (r"Gets stuck: 3 commits in a row that do not change any row-5 verdict, or 45 seconds without input", r"The three-tier hint ladder opens on request and offers itself once. Tier 1 never states the answer."),
        (r"Timing", r"Immediate in Experiment, Observe and Explain. Delayed in Predict (commit first) and Challenge (the student commits, presses Test pair, and only then sees the consequence)."),
        (r"Completes a challenge tier", r"One consolidating line naming the invariant, for example: The sum row agrees exactly when $z_2 \div z_1$ is a positive real number. The next tier opens; completed tiers stay marked."),
    ],
    hints=(
        r"Tier 1, visual spotlight (pulses once for 200 ms, never states the answer): Predict pulses row 5; Experiment pulses the tag column of the test log; Observe pulses the symbol column; Explain pulses the row for which a chip is open; Challenge pulses the quotient $z_2 \div z_1$ in the log line of the last pair.",
        r"Tier 2, conceptual nudge (one question; Predict has tiers 1 and 2 only, because a worked step there would give the prediction): Predict, can one pair settle that a claim holds for every pair? Experiment, have you tried a number with imaginary part $0$, and one with real part $0$? Observe, which rows show $0$ in every difference line, and which row does not? Explain, could one more agreeing pair prove this row, or only add to the count? Challenge Tier 1 and Tier 2, which pairs of real numbers make the sum row equal, and does a non-real pair ever behave the same way? Challenge Tier 3, how can two numbers have the same modulus and yet give different sum rows?",
        r"Tier 3, worked micro-step (one step, the student finishes): Experiment, the tool commits one pair of a kind the log is missing, for example $z_1 = 3$ with $z_2 = 2 + 5i$ when no pair tagged one real is logged. Observe, the tool opens the difference line of row 5 and leaves the other four rows to the student. Explain, the tool opens the separating pair of row 5 and leaves the chips of the other rows to the student. Challenge Tier 1 and Tier 2, the tool types $z_1 = 5 + 6i$ and shows $z_2 \div z_1 = r$ with $r$ a positive real number; the student chooses $r$ and types $z_2$. Challenge Tier 3, the tool shows that every $z_2 = t(-1 + 2i)$ with $t > 0$ is a positive multiple of $z_1$, in the same direction, and asks for one such number.",
    ),
    flow="Predict -> Experiment -> Observe -> Explain",
    phases=[
        dict(name="Predict", purpose=r"Commit to which of the five claims hold for every pair before any value is shown.",
             prompt=r"Mark each claim as holding for every pair, or able to fail.",
             controls=["Prediction switches", "Lock prediction"], feedback="delayed"),
        dict(name="Experiment", purpose=r"Test the five claims on pairs of the student's own choice, varying the kinds of number.",
             prompt=r"Enter pairs of your own, including numbers with a zero part.",
             controls=[r"Entry for $z_1$", r"Entry for $z_2$"], feedback="immediate"),
        dict(name="Observe", purpose=r"Read how each row behaved across the log and expose the exact difference of every row.",
             prompt=r"Switch on the difference and read what each row did.",
             controls=["Show difference", r"Entry for $z_1$", r"Entry for $z_2$"], feedback="immediate"),
        dict(name="Explain", purpose=r"Separate what a pair can disprove from what only a proof can settle.",
             prompt=r"Label each claim: disproved by a pair, or still needs a proof.",
             controls=["Claim chips"], feedback="immediate"),
        dict(name="Challenge", purpose=r"Construct pairs on demand, with the result shown only after the student commits.",
             prompt=r"Construct the pairs each task asks for, then press Test pair.",
             controls=[r"Entry for $z_1$", r"Entry for $z_2$", r"Entry for $w_2$", "Test pair"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Construct two non-zero numbers $z_1$ and $z_2$ with $|z_1 + z_2| = |z_1| + |z_2|$.",
         r"Accepted when both numbers are non-zero and, with $z_1 = a + bi$ and $z_2 = c + di$, exactly $ad - bc = 0$ and $ac + bd > 0$ (rational arithmetic, no tolerance). Real numbers of the same sign are accepted, for example $2$ and $5$. The tool then shows $z_2 \div z_1$ for the pair. A pair that fails is evaluated in the panels with the row 5 symbol and the quotient shown."),
        ("Boundary or misconception",
         r"Construct non-real numbers $z_1 \neq z_2$ with $|z_1 + z_2| = |z_1| + |z_2|$, then say what $z_2 \div z_1$ must be.",
         r"Step 1, accepted when $b \neq 0$, $d \neq 0$, $(a, b) \neq (c, d)$, $ad - bc = 0$ and $ac + bd > 0$, so that neither real numbers nor equal numbers are used. Step 2: after a pair is accepted the entries lock and three chips for $z_2 \div z_1$ take the place of Test pair: a positive real number, a negative real number, not a real number. Only a positive real number is accepted; it is true for every accepted pair, and the tool shows the student's own quotient beside the chosen chip, for example $3 + 0i$ when $z_2 = 3z_1$. A chip that does not fit shows the student's own quotient instead."),
        ("Inverse or synthesis",
         r"With $z_1 = -2 + 4i$ fixed, construct $z_2$ and $w_2$ of the same modulus so that $z_1 + z_2$ reaches the sum of moduli while $z_1 + w_2$ stays strictly below it.",
         r"Accepted when $z_2 \neq 0$, $c^2 + d^2 = e^2 + f^2$ (exact equality of the squared moduli for $z_2 = c + di$ and $w_2 = e + fi$), $|z_1 + z_2| = |z_1| + |z_2|$ and $|z_1 + w_2| < |z_1| + |w_2|$, all by the exact tests of field 14. The equality case is exactly $z_2 = t(-1 + 2i)$ with rational $t > 0$, for example $-6 + 12i$ with $w_2 = 12 + 6i$ (both have squared modulus $180$, and $|z_1 + w_2| = \sqrt{200} < 8\sqrt{5}$). A submission that meets only part of the task shows which part, for example: the two numbers have different moduli, $\sqrt{20}$ and $\sqrt{80}$."),
    ],
    completion=(
        r"Mathematical Takeaway Card, built from the student's log, in place of the panels: line 1, rows 1 to 4 agreed for every pair tried (the number of pairs is shown) and each claim still needs a proof, which the next cards give; "
        r"line 2, the sum row, with the student's own separating pair written out, $|z_1 + z_2| < |z_1| + |z_2|$ for those numbers; line 3, the sum row agrees exactly when one number is $0$ or $z_2 \div z_1$ is a positive real number, with the student's own equal pair and quotient. "
        r"Exit actions: Open Sandbox (both entries free, log kept) and Next, which continues to the card Results on Conjugates."),
    reset=(
        r"Undo reverses the last single action (a committed pair, a switch, a chip or the Show difference toggle), up to 20 steps; a committed pair is also removed from the log. "
        r"Reset View returns the log panel to its top and the panels to their default scroll. "
        r"Reset Phase restores the entry state of the current phase (Predict clears the five switches; Experiment restores the default pair of the current case and clears the log except that pair; Observe turns Show difference off; Explain clears the chips; Challenge clears the entries) and keeps every challenge tier already completed and every phase already opened. "
        r"New Case loads the next default pair from $(-4 + i,\ -2 - 2i)$, $(-3 - 3i,\ -2 - i)$, $(-5 + i,\ -1 - 3i)$, $(-2 - 2i,\ -1 - 5i)$ and $(-4 - i,\ -2 + 4i)$, with a fresh log; completed phases stay marked complete, and from then on Reset Phase restores that pair."),
    constraints=[
        r"Contrast: text at least 4.5:1 and graphics at least 3:1 against white #FFFFFF. Tokens: cobalt #1D4ED8 for the left panel and primary values, magenta #BE185D for the right panel and the smaller result, teal #0F766E for log tags that confirm a pair kind, amber #B45309 for equality and the invariant, dark slate #334155 for hidden boxes, working lines, decimals and prediction rings, and slate #94A3B8 (2.56:1 on white) only for ghosts, which carry nothing to read.",
        r"Never colour alone: equal and smaller are always shown with the symbols $=$ and $<$, a word, and a stroke style (solid for equal, dashed outline for smaller).",
        r"All mathematics is typeset with KaTeX; numbers use tabular numerals; panels use identical column widths so values never shift sideways; no raw text such as sqrt or ^ appears anywhere.",
        r"At most 4 visible primary controls in any phase and at most 3 linked representations on screen at once; Undo and Reset are always visible. The five prediction switches form one selector (one switch per row, aligned with the rows), the claim chips form one selector (two chips per row) and an entry of a complex number (its two fields) is one control. The workspace is at least 65% of the viewport (72% specified); at 1280 by 720 the five rows are visible without scrolling.",
        r"Touch targets at least 44 by 44 px; full keyboard operation with a visible focus ring; no motion longer than 250 ms and none that is decorative; no sound; no autoplay; the first screen loads in under 1.5 seconds.",
        r"No Argand diagram in this tool: it works with numbers only, because the plane belongs to the next tool. No instruction paragraph: prompts are one imperative sentence of at most 15 words; no extrinsic game elements.",
    ],
    minutes=14,
)

# ====================================================================================================================
# Tool 3: Argand Plane Lab  (module M5, card "The Argand Plane")
# ====================================================================================================================
T03 = tool(
    tid="M11-CH04-T03",
    name="Argand Plane Lab",
    class_subject=CLASS,
    chapter=CHAPTER_NAME,
    reference="sections 4.4 and 4.5, pp. 81 and 83 to 84, with the cycle of section 4.3.5, p. 79, re-read in Tab 3",
    concept=r"The Argand plane as one picture of a complex number: the point $(x, y)$ for $x + iy$, the modulus $|z|$ as the distance from the origin, the conjugate $\overline{z}$ as the mirror image in the real axis, and the four points of the cycle of powers of $i$ on the same axes.",
    category="Cat. 1: Interactive Visualiser",
    ui_pattern="UI 2: Geometry Construction Interface",
    objective=r"Locate complex numbers as points and discover how the modulus and the conjugate appear as a distance and a mirror image.",
    experience=r"By dragging one point the student finds that a complex number is two real numbers read as a place, and that its distance from the origin and its mirror image follow from the pair $(x, y)$. Two different points can lie on one circle about the origin, so equal distance does not put them in order, and the chapter uses no greater or smaller between complex numbers. On the same axes a marker multiplied by $i$ again and again visits only four points and returns to its start.",
    initial_screen=(
        r"Opens in Tab 1 when launched from its home card, with no introduction screen. Layout: the plane is a square at an exact 1:1 aspect ratio, filling 72% of the width and the full height, and a right rail takes 28%. "
        r"The plane shows $-8 \le x \le 8$ and $-8 \le y \le 8$ with slate #94A3B8 hairline grid lines at every integer, dark slate #334155 axes of 1.5 px with arrowheads and integer tick labels in tabular numerals. The axes are labelled $x$ (horizontal) and $y$ (vertical); the origin $O$ is a small ring. "
        r"One cobalt #1D4ED8 filled circle $P$ at $(-5, 4)$ (12 px core, translucent 44 px halo) with its label $P$ and a coordinate tag $(-5, 4)$. The distance segment, the circle about $O$ and the second point are off. "
        r"Right rail, top to bottom: the readout $P = (-5, 4)$; the line $z = ?$ in dark slate; the Name box with the placeholder Name P as a number; a collapsed Layers drawer (Distance, Circle, Coordinates). "
        r"Tabs across the top of the plane, labelled Point (Tab 1, the Observe stage), Mirror (Tab 2, Manipulate), Cycle (Tab 3, Discover) and Apply. Snap is Whole. One-line gesture cue, dismissed on the first drag: Drag $P$. Visible controls: $P$, Add second point, the Name box, Snap, Undo and Reset."),
    objects=[
        (r"Point $P$", "draggable handle with typed coordinates",
         r"Cobalt filled circle, 12 px core, 44 px halo, default $(-5, 4)$. Drag it, or move it with the arrow keys (one snap step; Shift and arrow, four steps), or type its coordinates in the two fields of its readout. Range $-8$ to $8$ in each coordinate; it stays inside the plane."),
        ("Second point", "draggable handle",
         r"Magenta #BE185D filled diamond. Called $W$ in Tab 1 (compare), $Q$ in Tab 2 (the mirror attempt) and in the challenge (placed as the task says). Created by pressing Add second point; default positions: $W$ at $(-6, 2)$, $Q$ at $O$; in Apply Tiers 1 and 2 the second point is created at $O$ by the tier. Same range, snap and typed-entry rules as $P$."),
        ("Name box", "text field",
         r"One field beside the readout of $P$. Accepts $a + bi$, $a - bi$, $bi$, $a$, $i$ and $-i$ (also $a + ib$), with $a$ and $b$ whole numbers, fractions $p/q$ with $q$ from 1 to 12, or decimals of at most two places, each from $-8$ to $8$, spaces optional. Evaluated when Enter is pressed. Anything else, or a part outside $-8$ to $8$, shows Write a number such as 1/2 + 3i, parts from -8 to 8."),
        ("Snap", "2-segment toggle",
         r"Segments Whole (step $1$) and Half (step $\tfrac{1}{2}$), each at least 44 by 44 px, default Whole. It sets the grid nodes to which dragged handles jump. Typed entries are not affected. In Apply Tiers 1 and 2 Snap is fixed at Half and the toggle is hidden, so that every point the tasks need can be dragged to."),
        (r"Point $R$", "draggable handle (extension)",
         r"Teal #0F766E filled triangle, Tab 2 only, appearing once $Q$ has been confirmed as the mirror image. Labelled Extension: not in the chapter pages, not assessed. Same range, snap and typed-entry rules as $P$."),
        ("Layers drawer", "collapsed set of 3 toggles",
         r"Distance (the segment $OP$ with its dashed legs), Circle (the circle about $O$ through $P$) and Coordinates (the feet of the legs and tick labels). Secondary controls, collapsed by default; the launch context sets their state."),
        (r"Times $i$", "button",
         r"Tab 3. Moves the marker from $i^n$ to $i^{n+1}$. At least 44 by 44 px. Keyboard: focus and press Enter or Space."),
        (r"Divide by $i$", "button",
         r"Tab 3. Moves the marker from $i^n$ to $i^{n-1}$. At least 44 by 44 px."),
        ("Exponent entry", "integer field(s)",
         r"Tab 3: one field for $n$, whole numbers from $-99$ to $99$, default $0$, committed with Enter, jumping the marker to $i^n$. Apply Tier 3: two fields $m$ and $n$, blank at the start, same range."),
        ("Test", "button",
         r"Apply phase. Solid primary button, enabled in Tiers 1 and 2 once the second point exists and in Tier 3 when both exponent fields hold valid entries. One press checks the placement or the exponents against the task and shows the result."),
    ],
    representations=["Argand plane with the points and layers", "Number and coordinate readout", "Invariant card (distance, mirror test or cycle table)"],
    actions=[
        r"Drag $P$ or type its coordinates, read $(x, y)$, and type the complex number that names $P$ in the Name box.",
        r"Open the Layers drawer and switch on Distance and Circle; press Add second point and drag it onto the circle through $P$.",
        r"Switch Snap between Whole and Half.",
        r"In Tab 2, drag the second point to where the mirror image of $P$ lies; optionally drag the extension point $R$ to where $-z$ lies.",
        r"In Tab 3, press Times $i$ or Divide by $i$, or type an exponent, and watch where the marker lands.",
        r"In Apply, place or type what each task asks for and press Test.",
        r"Press Undo to reverse the last move; press Reset to restore the tab.",
    ],
    behaviour=[
        r"Launch contexts. The home card opens Tab 1 as in the initial screen. The cards that send the student back to the lab (listed as also used on) open a matching view: Modulus as Distance opens Tab 1 with Distance and Circle on and no second point, because its task is about one point; No Greater or Smaller opens Tab 1 with Distance and Circle on and the second point $W$ placed at $(-6, 2)$; Conjugate as Mirror Image opens Tab 2. Every launch from these three cards sets both axis names to real axis and imaginary axis (see the Name box). The tab bar is always free: any tab can be opened from any launch.",
        r"Plane: fixed window $-8 \le x, y \le 8$ in Tabs 1 and 2 and in Apply Tiers 1 and 2; $-2 \le x, y \le 2$ in Tab 3 and Apply Tier 3 (grid every $\tfrac{1}{2}$, tick labels at integers). Always an exact 1:1 scale on both axes (a circle is drawn as a circle). No zoom and no pan, so there is nothing to re-centre.",
        r"Dragging: the handle snaps continuously to the nearest node of the snap grid, choosing a node when the pointer is within half a step of it; there is no inertia and no free (unsnapped) position while dragging. A coordinate tag follows the handle while it is held. A held handle cannot leave the window: it stops at the edge node. On touch the tag is drawn 32 px above the finger.",
        r"Typed coordinates: whole numbers, fractions $p/q$ with $q$ from 1 to 12 and decimals of at most two places (converted exactly, so $0.5$ becomes $\tfrac{1}{2}$), from $-8$ to $8$. An unreadable or out-of-range entry leaves the point where it was, outlines the field with a dark slate dashed stroke and shows Enter a number from -8 to 8, such as 3/2.",
        r"Name box and its three state flags, all false at load when the lab is opened from its home card: named, horizontal axis named and vertical axis named. The first time the typed number equals the number of $P$ exactly, named becomes true and the line $z = ?$ becomes the live line $z = x + iy$ for the current $P$. If that $P$ is on the horizontal axis ($y = 0$) the horizontal label $x$ becomes real axis; if it is on the vertical axis ($x = 0$) the vertical label $y$ becomes imaginary axis; the origin changes both; a point on neither axis changes no axis label, so the student meets the names by naming points of the axes. Tabs 2 and 3 and Apply always use the names real axis and imaginary axis.",
        r"Apply Tiers 1 and 2 open with $P$ at $(-5, 4)$, as in Tab 1, and add the second point at $O$. Tier 3 shows the plane with the four points of the cycle only ($P$ is not shown) and the two exponent fields, and the exponents are checked, not placed.",
        r"Second point: pressing Add second point creates it; pressing it again removes it. If $W$ is dropped on $P$ the two points coincide and one combined label $P = W$ is drawn. In Apply the second point is placed by the student; the tool never moves it. In Tab 2 a confirmed $Q$ follows $P$; if the student drags a confirmed $Q$ away it detaches, turns back into a free second point and is tested again at the next drop. The pattern prompt counts confirmed drops at three different positions of $P$.",
        r"Tab 3 marker: starts at $n = 0$ on the point $1$. Times $i$ and Divide by $i$ move it one stop with a 200 ms slide along a straight chord; a typed $n$ jumps it with the same slide. A stop appears, with its value, only when the marker first reaches it, so the number of different points is not shown in advance. When the marker returns to a point already visited by consecutive presses, a line states how many presses it took.",
        r"Touch and keyboard: handles have a 44 by 44 px hit target; all controls are reachable by Tab; arrow keys move the focused handle one snap step, Shift and arrow four steps. The extension point $R$ and everything about $-z$ is labelled Extension: not in the chapter pages, not assessed; so is the quarter-turn wording of Tab 3, labelled Visual reading, not assessed.",
    ],
    rules=[
        r"Correspondence: the complex number $z = x + iy$ is the point $(x, y)$; the horizontal coordinate is the real part and the vertical coordinate is the imaginary part. Different numbers give different points. Points of the horizontal axis are $a + i0$, points of the vertical axis are $0 + ib$; the origin is $0 + i0$ and lies on both axes. A point on an axis belongs to no quadrant (the readout says on an axis).",
        r"Name check: a typed number $u + vi$ names $P = (x, y)$ exactly when $u = x$ and $v = y$ (exact rational equality). If it does not, the tool plots the typed number as a hollow ring at $(u, v)$, draws a dashed dark slate segment from the ring to $P$ and writes both pairs; if $P$ is on the vertical axis and the typed number is real it says that a real number lies on the horizontal axis, and if $P$ is on the horizontal axis and the typed number is purely imaginary it says that a number with real part $0$ lies on the vertical axis, not on the horizontal one; otherwise, if $u = y$ and $v = x$ with $x \neq y$, it says the parts are swapped (the axis messages take precedence over the swapped message).",
        r"Modulus: $|z| = \sqrt{x^2 + y^2}$, the distance $OP$. Exact display: write $x^2 + y^2 = N/D$ in lowest terms and show $\sqrt{N/D} = \sqrt{ND}/D$ with square factors removed, for example $\sqrt{41}$ for $P = (-5, 4)$ and $\tfrac{5}{2}$ for $(-\tfrac{3}{2}, -2)$. A decimal to 3 places is a second line in dark slate for reading only. The circle about $O$ through $P$ has radius $|z|$.",
        r"Equal modulus: $|z| = |w|$ exactly when $x_1^2 + y_1^2 = x_2^2 + y_2^2$ (exact rational equality). When $W \neq P$ and the moduli are equal the card writes $|z| = |w|$ and $z \neq w$: equal distance does not rank them. Unless both numbers are real, the tool shows no $>$ and no $<$ between $z$ and $w$ and writes: no greater or smaller between these numbers; only $|z|$ and $|w|$ can be compared. Edge case: if both numbers are real, for example $3$ and $-3$ (equal moduli, different points), the real order of the number line applies and the card writes $-3 < 3$ without using the distance; equal moduli never decide it.",
        r"Conjugate: $\overline{z} = x - iy$ is the point $(x, -y)$, the mirror image of $P$ in the real axis. Mirror test for a second point $Q$ dropped by the student: with the midpoint $M = \left(\frac{x_P + x_Q}{2}, \frac{y_P + y_Q}{2}\right)$ the tool reports (a) the segment $PQ$ is vertical, which means $x_Q = x_P$ (or $P = Q$), and (b) $M$ lies on the real axis, which means $y_P + y_Q = 0$. $Q$ is the mirror image exactly when both hold, that is when $Q = (x_P, -y_P)$. On the real axis the mirror image is $P$ itself; on the imaginary axis it is the point on the other side of $O$; at $O$ it is $O$.",
        r"Extension, not assessed: the point of $-z$ is $(-x, -y)$. Test for a point $R$ dropped by the student: the midpoint of $PR$ is $O$, that is $x_R = -x_P$ and $y_R = -y_P$.",
        r"Cycle: $i^0 = 1$, $i^1 = i$, $i^2 = -1$, $i^3 = -i$, and for every integer $n = 4k + r$ with $0 \le r \le 3$ (also for negative $n$) $i^n = i^r$. The four points are $(1, 0)$, $(0, 1)$, $(-1, 0)$ and $(0, -1)$, all at distance $1$ from $O$. Times $i$ takes $(x, y)$ of these points to $(-y, x)$ and Divide by $i$ takes $(x, y)$ to $(y, -x)$. Each reading of $n$ shows $n = 4k + r$ with the integers $k$ and $r$ computed exactly (for example $n = -11$ gives $k = -3$, $r = 1$, value $i$). Visual reading only, not assessed: each press of Times $i$ moves the marker to the next of the four points, a quarter turn about $O$ in the counterclockwise direction, and each press of Divide by $i$ a quarter turn the other way.",
        r"Default state (checked exactly): $P = (-5, 4)$ has $|z| = \sqrt{41}$ (about $6.403$); the circle through it also contains the seven other whole-number points $(\pm 4, \pm 5)$ and $(\pm 5, \pm 4)$ with $P$ excluded; $W = (-6, 2)$ has $|W| = \sqrt{40} = 2\sqrt{10}$, so the moduli differ until $W$ is moved onto that circle.",
        r"Edge cases. $P = O$: $|z| = 0$, the circle and the distance segment are hidden, the readout says $|z| = 0$, and $P$, its mirror image and $-z$ coincide in one point labelled $z = \overline{z} = -z$. $P$ on the real axis: the mirror image coincides with $P$ and one combined label is drawn. $P$ on the imaginary axis: the mirror image coincides with the point of $-z$. A circle whose radius exceeds the window is clipped at the window edge while the readout still gives the exact radius. Typed entries outside $-8$ to $8$ are rejected.",
        r"Challenge acceptance logic is exact; see field 18.",
    ],
    visual_response=[
        (r"Drag $P$ (Tab 1)", r"The handle jumps node to node, the coordinate tag and the readout $P = (x, y)$ update in the same frame, the modulus readout (if Distance is on) updates, and the previous position stays as a faded slate ghost point for 1 second. While Circle is on, the circle about $O$ through $P$ is redrawn in teal #0F766E, dashed."),
        (r"Type a number in the Name box that matches $P$", r"The label $z = x + iy$ appears beside $P$ in cobalt and the line: The number $x + iy$ is the point $(x, y)$. If $P$ is on an axis, the label of that axis changes (real axis for the horizontal one, imaginary axis for the vertical one, 200 ms fade); if $P$ is on neither axis, no axis label changes."),
        (r"Type a number that does not match", r"A hollow cobalt ring appears at $(u, v)$, a dashed dark slate segment joins it to $P$, and the two pairs are written side by side. The entry stays editable."),
        (r"Switch on Distance and Circle", r"The segment $OP$ is drawn solid cobalt with dashed teal legs to the axes, and the readout adds $|z| = \sqrt{x^2 + y^2}$ with its exact value; the circle about $O$ through $P$ is teal and dashed."),
        (r"Drag $W$ onto a point of equal modulus (Tab 1)", r"An amber #B45309 tag with the word equal appears at $W$ and the invariant card writes $|z| = |w|$ with the exact radius and $z \neq w$, then the order statement. Dragging $W$ off the circle removes the tag and shows which modulus is the larger; the inequality is written between $|z|$ and $|w|$ only."),
        (r"Drop the second point $Q$ (Tab 2)", r"The segment $PQ$ is drawn dashed in dark slate, the midpoint $M$ is marked as an amber dot with its coordinates, and two lines report: segment vertical, yes or no; midpoint on the real axis, yes or no. When both are yes, $Q$ turns solid, takes the label $\overline{z}$ with its exact value $x - iy$, and from then on follows $P$ as $P$ is dragged. The real axis is highlighted as a dashed amber fold line while $M$ is shown."),
        (r"Drop the extension point $R$ (Tab 2)", r"The midpoint of $PR$ is shown. When it is $O$, $R$ turns solid, takes the label $-z$ and the tag Extension, not assessed."),
        (r"Press Times $i$ (Tab 3)", r"The marker slides along a chord in 200 ms to the next point; the stop appears with its value the first time it is reached; a teal dashed arc joins consecutive stops with the label times $i$ and the tag Visual reading, not assessed; the table row $n \mid i^n$ is added and the line $n = 4k + r$ updates."),
        (r"Press Test (Apply)", r"The student's points or exponents are drawn exactly as entered, the task's test is shown as in Tab 1 or Tab 2 (the circle, the midpoint) or as the two landing points, and the result line states in words what was met or missed."),
    ],
    feedback=[
        (r"Changes a parameter (drags or types a point), immediate", r"Every linked register (coordinates, number line $z = \dots$ once named, distance, circle) updates in the same frame; the previous position stays as a ghost for 1 second."),
        (r"Makes a correct move: names $P$ correctly", r"The label $z = x + iy$ locks in with the line: The number $x + iy$ is the point $(x, y)$. When $P$ is on an axis, that axis takes its name, real axis or imaginary axis; the student has then named a number of that axis."),
        (r"Makes an incorrect move: names $P$ with the parts swapped or with a real number for an imaginary-axis point", r"The number the student typed is plotted at its own place and joined to $P$; the tool writes both pairs and, for swapped parts, Parts swapped: $u$ is measured across and $v$ up."),
        (r"Reaches a relationship: a second point at equal modulus", r"The amber equal tag and the card: $|z| = |w|$ and $z \neq w$, neither is greater. Prompt: Can you find another point on this circle?"),
        (r"Discovers a pattern: three mirror points confirmed", r"Prompt, as a question: Where must $P$ be for its mirror image to be $P$ itself?"),
        (r"Builds something invalid: an unreadable or out-of-range coordinate, name or exponent", r"The old value stays, the field is outlined with a dark slate dashed stroke and a one-line message names the allowed form; for a name: Write a number such as 1/2 + 3i; for an exponent: Enter a whole number from -99 to 99."),
        (r"Drops the second point away from the mirror image (Tab 2)", r"The midpoint $M$ is shown with its coordinates and the two tests report which one failed, for example: segment vertical, yes; midpoint on the real axis, no, it is at $(x, \tfrac{y_P + y_Q}{2})$. The point stays where it was dropped and can be dragged again."),
        (r"Submits a challenge answer that does not meet the task, delayed", r"After Test the entries are drawn as entered and the unmet condition is named in terms of them, for example: the points are at distance $\sqrt{17}$ and $\sqrt{10}$, not $\tfrac{5}{2}$. The entries stay editable."),
        (r"Gets stuck: 3 tries in a row that fail the same condition, or 45 seconds without input", r"The three-tier hint ladder opens on request and offers itself once. Tier 1 never states the answer."),
        (r"Timing", r"Immediate in Tabs 1, 2 and 3. Delayed in Apply (the student commits, presses Test, and only then sees the consequence)."),
        (r"Completes a challenge tier", r"One consolidating line, for example: The mirror image keeps $x$ and changes the sign of $y$; on the real axis it is the same point. The next tier opens; completed tiers stay marked."),
    ],
    hints=(
        r"Tier 1, visual spotlight (pulses once for 200 ms, never states the answer): Tab 1 pulses the dashed legs from $P$ to the axes (the Coordinates layer is switched on first if it is off); Tab 2 pulses the real axis and, once a second point exists, the midpoint tag; Tab 3 pulses the next stop slot; Apply Tier 1 pulses the target circle, Tier 2 and Tier 3 pulse the real axis.",
        r"Tier 2, conceptual nudge (one question): Tab 1, which part of $P$ is measured across and which up? Tab 2, if a mirror lies along the real axis, which coordinate of $P$ stays and which changes? Tab 3, after how many presses is the marker back at the start? Apply Tier 1, what must $x^2 + y^2$ equal for a point on the dashed circle? Apply Tier 2, which coordinate of the mirror image changes sign, and what is that coordinate for a point on the real axis? Apply Tier 3, which remainders on division by $4$ give two points that are mirror images of each other?",
        r"Tier 3, worked micro-step (one step, the student finishes): Tab 1, the tool types the real part of the name and leaves the imaginary part blank. Tab 2, the tool places $Q$ on the vertical line through $P$ and leaves the height to the student. Tab 3, the tool shows $n = 4k + r$ for the current $n$ and leaves $i^r$ blank. Apply Tier 1, the tool places $P$ at $(-\tfrac{3}{2}, -2)$ and leaves $W$ to the student. Apply Tier 2, the tool places $P$ for part (i) and leaves its mirror image to the student. Apply Tier 3, the tool shows $m = 21$ with $21 = 4 \times 5 + 1$ and leaves $n$ to the student.",
    ),
    flow="Observe -> Manipulate -> Discover -> Apply",
    phases=[
        dict(name="Tab 1 Observe", purpose=r"Read a point as the pair $(x, y)$ and name it as a complex number; with Distance and Circle on, compare distances from the origin.",
             prompt=r"Drag $P$, read its coordinates, then name it as a number.",
             controls=[r"Point $P$", "Second point", "Name box", "Snap"], feedback="immediate"),
        dict(name="Tab 2 Manipulate", purpose=r"Construct the mirror image of $P$ in the real axis and test it.",
             prompt=r"Place the second point at the mirror image of $P$ in the real axis.",
             controls=[r"Point $P$", "Second point", r"Point $R$", "Snap"], feedback="immediate"),
        dict(name="Tab 3 Discover", purpose=r"Re-read the cycle of powers of $i$, met earlier, as four points of the plane: where does the marker land and when does it return?",
             prompt=r"Press Times $i$ and watch where the marker lands.",
             controls=[r"Times $i$", r"Divide by $i$", "Exponent entry"], feedback="immediate"),
        dict(name="Apply", purpose=r"Place points and choose exponents on demand, with the result shown only after the student commits.",
             prompt=r"Place or type what each task asks for, then press Test.",
             controls=[r"Point $P$", "Second point", "Exponent entry", "Test"], feedback="delayed"),
    ],
    challenge=[
        ("Canonical",
         r"Place $P$ and $W$, two different points, both in the third quadrant at distance $\tfrac{5}{2}$ from $O$.",
         r"The third quadrant is shaded and a dashed dark slate target circle of radius $\tfrac{5}{2}$ is shown. Accepted when both points have $x < 0$ and $y < 0$, both satisfy $x^2 + y^2 = \tfrac{25}{4}$ exactly (rational arithmetic, no tolerance) and $P \neq W$. With Snap Half the only whole-or-half points are $(-\tfrac{3}{2}, -2)$ and $(-2, -\tfrac{3}{2})$; other rational points with denominator at most 12 typed into the fields are accepted by the same exact test. After Test the card writes $|z| = |w| = \tfrac{5}{2}$, $z \neq w$, neither is greater."),
        ("Boundary or misconception",
         r"Place $P$ on the real axis $\tfrac{7}{2}$ units left of $O$ and its mirror image, then $P$ on the imaginary axis $\tfrac{7}{2}$ units below $O$ and its mirror image.",
         r"Two parts, both required, in either order. Part (i): accepted when $P = (-\tfrac{7}{2}, 0)$ and the second point equals $P$ (the mirror image of a point on the real axis is the point itself). Part (ii): accepted when $P = (0, -\tfrac{7}{2})$ and the second point is $(0, \tfrac{7}{2})$. Exact equality, no tolerance. If the second point is left on $P$ in part (ii) the tool shows $M = P$ off the real axis and says the mirror test fails."),
        ("Inverse or synthesis",
         r"Find exponents $m$ and $n$, both greater than $20$, so that $i^n$ is the mirror image of $i^m$ and the two points differ.",
         r"Accepted when $m$ and $n$ are whole numbers with $m > 20$ and $n > 20$, the point of $i^n$ is the mirror image of the point of $i^m$ in the real axis, and the two points are different. Exactly: $m \equiv 1$ and $n \equiv 3 \pmod 4$, or $m \equiv 3$ and $n \equiv 1 \pmod 4$, for example $m = 21$, $n = 23$. If $i^m$ lands on the real axis (the point $1$ or $-1$) the tool shows that its mirror image is itself, so no different point can be its mirror image; if $m \equiv n \pmod 4$ it shows one point twice."),
    ],
    completion=(
        r"Mathematical Takeaway Card, built from the student's final state, in the invariant card: line 1, $x + iy$ is the point $(x, y)$, with the last point the student named; "
        r"line 2, $|z|$ is the distance from the origin, with the student's circle and the two different points on it, and the statement that equal distance does not rank them; line 3, $\overline{z}$ is the mirror image in the real axis, with the student's constructed pair, and the point is its own mirror image on the real axis; "
        r"line 4, the powers of $i$ visit four points and repeat, with the student's own pair of exponents whose points are mirror images (the quarter-turn wording is a visual reading, not assessed). Exit actions: Open Sandbox (all tabs free with the second point and layers) and Next, which continues to the card The Argand Plane."),
    reset=(
        r"Undo reverses the last single move (a drag, a typed value, a toggle or a press of Times $i$), up to 20 steps. "
        r"Reset View is disabled in this tool because the window is fixed and every point stays inside it. "
        r"Reset Phase restores the entry state of the current tab (Tab 1 returns $P$ to the default point of the current case, $(-5, 4)$ in the first case, removes $W$, clears the Name box and sets the three Name box flags to false again, unless the lab was launched from a later card, which sets both axis names true; Tab 2 removes $Q$ and $R$; Tab 3 returns the marker to $n = 0$ and hides all stops; Apply clears the placements and entries) and keeps every challenge tier already completed and every tab already opened. "
        r"New Case replaces the default point $P$ by the next one of $(-5, 4)$, $(5, -4)$, $(-6, 3)$, $(3, -6)$ and $(-5, 6)$ and clears the second point, the name and the stops; completed tabs stay marked complete, and from then on Reset Phase restores that point."),
    constraints=[
        r"Contrast: text at least 4.5:1 and graphics at least 3:1 against white #FFFFFF. Tokens: cobalt #1D4ED8 for $P$ and the segment $OP$, magenta #BE185D for the second point and the mirror attempt, teal #0F766E for the circle, the legs and the extension point, amber #B45309 for the midpoint, the fold line and the equal tag, slate #94A3B8 (2.56:1 on white) only for the grid and ghosts, which carry nothing to read, and dark slate #334155 for the target circle, the dashed attempt segments, outlines and neutral text.",
        r"Never colour alone: $P$ is a filled circle, $W$ and $Q$ are filled diamonds, $R$ is a filled triangle; the circle is dashed and the segment is solid; every state also carries a word.",
        r"1:1 aspect ratio on the plane at all times; equal-scale grid; axes with arrowheads and labels; no zoom or pan; exact integer and fraction snaps (Whole step $1$, Half step $\tfrac{1}{2}$); a 12 px core and a 44 by 44 px hit target for every handle.",
        r"All mathematics is typeset with KaTeX; coordinates and readouts use tabular numerals so they do not jitter; no raw text such as sqrt or ^ appears anywhere.",
        r"At most 4 visible primary controls in any tab and at most 3 linked representations on screen at once; Undo and Reset are always visible; the plane is at least 65% of the viewport (72% specified).",
        r"No motion longer than 250 ms and none that is decorative; no sound; no autoplay; full keyboard operation with a visible focus ring; the first screen loads in under 1.5 seconds. No instruction paragraph: prompts are one imperative sentence of at most 15 words; no extrinsic game elements.",
    ],
    minutes=15,
    also_used_on=["Modulus as Distance", "Conjugate as Mirror Image", "No Greater or Smaller"],
)

# ====================================================================================================================
TOOLS = {
    "Two Square Roots and One Symbol": T01,
    "Dividing With the Conjugate": T02,
    "The Argand Plane": T03,
}

# The framework's chapter-to-tool table (seven columns, the section reference folded into the first column; the
# builder takes six: concept with sections and pages, difficulty, student learning need, concrete student action with
# the tool category, separate tool?, reason from gates A to C).
TRIAGE = [
    (r"4.1 Introduction: why $x^2 + 1 = 0$ needs a new number, p. 76", "Low",
     "Procedural: motivation only",
     "Watch the motivating video; no tool action. N/A", "No",
     r"Gate A fails: one fact (the square of a real number is never negative) with no spatial barrier and almost no misconception. Gate B fails: nothing to do but listen. A short video serves it (Gate C factor 12)."),
    (r"4.2 Complex numbers: the number $i$, $a + ib$, real and imaginary parts, equality, p. 76", "Low",
     "Procedural: notation and definitions",
     "Read the definitions and worked examples. N/A", "No",
     r"Definitions and notation go to videos and worked examples (framework step 6). Gate A has one factor only (the slip that $\mathrm{Im}(a + ib)$ is $ib$); Gate B fails."),
    (r"4.3.1 and 4.3.2 Addition and difference of complex numbers, p. 77", "Low",
     "Procedural: entry-wise arithmetic",
     "Practise adding and subtracting. N/A", "No",
     r"Entry-wise arithmetic with no misconception density; Gate B fails; a worked example matches anything a tool could show (Gate C factor 12)."),
    (r"4.3.3 Multiplication of two complex numbers and the laws of multiplication, p. 78", "Medium",
     r"Procedural: expand with the distributive law and $i^2 = -1$",
     "Practise the procedure on worked examples. N/A", "No",
     r"Gate A has at most one factor (the new step, replacing $i^2$ by $-1$, is a single slip) and Gate B fails: there is nothing to construct or test, only a routine expansion. A worked example shows the step (Gate C factor 12: a tool would not exceed a 3-minute video plus a worked example)."),
    (r"4.3.4 Multiplicative inverse and division of complex numbers, pp. 78 to 79", "Medium",
     "Procedural: a computation with a known formula",
     "Practise inverses and quotients. N/A", "No",
     r"Decision: the inverse and division by the conjugate stay with videos and worked examples. The one misconception, that $\frac{1}{a + ib}$ equals $\frac{1}{a} + \frac{1}{ib}$, is a single Gate A factor and one multiplication check on the card refutes it."),
    (r"4.3.5 Power of $i$: the cycle $i, -1, -i, 1$, p. 79", "Medium",
     "Visual: see the four values repeat",
     "Step a marker through the four axis points of the Argand plane (Tab 3). Cat. 1", "Merge into Tool 3",
     r"The algebra ($i^{4k + r} = i^r$) stays with the video and worked examples. Gate A is met by two factors (the cycle hides a pattern of four places, and the misconception that $i^n$ keeps giving new values) and Gate B only weakly (stepping a marker on the plane and choosing exponents, factor 6), so it does not earn its own tool. Gate C factor 10 fails: it lives better as a tab of the Argand plane lab, on the same plane and axes. The quarter-turn wording is a labelled visual reading and is not assessed."),
    (r"4.3.6 Square roots of a negative real number: $\sqrt{-a} = \sqrt{a}\,i$, p. 79", "Medium",
     "Procedural: a rewriting convention",
     "Practise rewriting a root before multiplying. N/A", "No",
     r"Gate A has one factor (reading the symbol as both roots) and Gate B fails: the convention is one rewriting step, so it goes to the video and worked examples. It is the setting for Tool 1, not a concept that needs its own tool."),
    (r"4.3.6 The rule $\sqrt{a}\,\sqrt{b} = \sqrt{ab}$ and where it breaks (both numbers negative; the zero case), pp. 79 to 80", "High",
     "Constructive: break a hypothesis and build counterexamples",
     "Toggle the signs of $a$ and $b$, test both routes, construct counterexamples. Cat. 10", "Yes (Tool 1)",
     r"Gate A: high misconception density (the rule is believed for all real numbers) and a hidden structural reason ($i \cdot i = -1$). Gate B: hypothesis-breaking counterexamples (factor 7). Gate C: not a stepping stone, not a tab of a sibling tool, no earlier tool, and a video cannot make the student build the counterexample."),
    (r"4.3.7 Identities for squares, cubes and $z_1^2 - z_2^2$, p. 80", "Medium",
     "Procedural: proofs by the laws of arithmetic",
     "Follow the proof and practise expansions. N/A", "No",
     r"The proofs follow from the distributive and commutative laws and the practice is routine expansion. Gate A fails (no spatial or misconception barrier), so proofs and expansions stay on the cards and in worked examples."),
    (r"4.4 Modulus and conjugate: definitions and computing $|z|$ and $\overline{z}$, p. 81", "Low",
     "Procedural: notation and a one-line computation",
     "Compute from the definitions. N/A", "No",
     r"Gate A has one factor on its own (the slip of changing both signs in the conjugate) and Gate B fails: a definition and a one-line computation. Their geometric meaning is shown by Tool 3 (Tabs 1 and 2)."),
    (r"4.4 The inverse through the conjugate: $z\,\overline{z} = |z|^2$ and $z^{-1} = \frac{\overline{z}}{|z|^2}$, pp. 81 to 82", "Medium",
     "Procedural: a derivation of two lines and its use",
     "Follow the derivation; practise on worked examples. N/A", "No",
     r"Decision: the inverse and division by the conjugate stay with videos and worked examples; the derivation is two lines, Gate A has at most one factor (the same misconception as in 4.3.4) and Gate B fails."),
    (r"4.4 Five results: $|z_1 z_2|$, $\left|\frac{z_1}{z_2}\right|$, $\overline{z_1 z_2}$, $\overline{z_1 \pm z_2}$ and $\overline{\left(\frac{z_1}{z_2}\right)}$, p. 81", "High",
     "Experimental: test claims on chosen pairs and contrast them with a false one",
     "Edit two numbers, compare twin panels, test $|z_1 + z_2|$ against $|z_1| + |z_2|$, construct pairs. Cat. 11", "Yes (Tool 2)",
     r"Gate A: high misconception density (the modulus is believed to respect sums) and two registers (combine then measure, measure then combine). Gate B: counterexample reasoning (factor 7). Gate C: the contrast of product against sum is the whole point, so it is one tool, and trying many pairs beats a worked example. The conjugate of a sum, which always holds, is left to its proof card so the tool keeps one contrast pair."),
    (r"4.5 The Argand plane: $x + iy$ as the point $(x, y)$, real axis and imaginary axis, Fig 4.1, p. 83", "Medium",
     "Visual: connect the pair $(x, y)$ with the number $x + iy$",
     "Drag a point, read $(x, y)$, name it as a number. Cat. 1", "Yes (Tool 3)",
     r"Gate A: two linked registers (algebraic and spatial) and a spatial barrier. Gate B: direct manipulation of a point (factor 6). Gate C: no earlier tool covers it and the next row needs the same plane."),
    (r"4.5 Modulus as distance from the origin and the conjugate as the mirror image in the real axis, Figs 4.2 and 4.3, p. 84, with the lesson's extension that equal moduli do not order complex numbers", "Medium",
     "Visual: read a distance and construct a reflection",
     "Read $|z|$ as $OP$, place a second point on the same circle, construct the mirror image (Tabs 1 and 2). Cat. 1", "Merge into Tool 3",
     r"Same canvas and same invariant as the row above (Gate C factors 9 and 10: a tab, not a sibling tool); splitting would give two near-identical plane widgets."),
    (r"4.5 The heading words Polar Representation, and the title words Quadratic Equations (no section on either in these pages)", "Low",
     "None: nothing is taught here",
     "No tool; nothing to act on. N/A", "No",
     r"These pages contain no polar form, no argument, no rotation-and-dilation of a product and no quadratic-equation section, so the framework's generic Complex Numbers row (argument arc, rotation-dilation product) is deliberately not built. A quarter turn appears only as a labelled visual reading of the cycle of $i$ in Tool 3 and is not assessed."),
    (r"Summary and Historical Note, pp. 87 to 88", "Low",
     "Procedural: reading",
     "Read. N/A", "No",
     r"Reading material with no action to take; Gate B fails."),
    (r"Exercise 4.1 (14 questions), Miscellaneous Examples 7 and 8 and Miscellaneous Exercise (14 questions), pp. 82 to 86", "Medium",
     "Procedural: practice and proof",
     "Solve and prove on the practice items. N/A", "No",
     r"Practice, not new concepts. A tool that took typed final answers would be an exercise clone (anti-pattern 15); the practice items already carry hints and solutions."),
]
