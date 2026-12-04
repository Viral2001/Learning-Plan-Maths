# -*- coding: utf-8 -*-
"""M1: Relations and Their Types (1.1 and 1.2, first part; pages 1 to 3, Exercise 1.1 Q1 to Q6 on pages 5 to 6)."""
from dsl import module, topic, qtopic, concept, q, video, concept_image, diagram

SOLVED = "Solved examples and problem-solving methods"
CONCEPT = "Concept explanation"
RECAP = "Concept recap and misconception correction"
NONE = ["none: concept only"]

# ------------------------------------------------------------------ concept images
I_HOOK = concept_image(
    title="Many different links between two sets of students",
    description="Two ovals of students, one for Class 12 and one for Class 11, one student marked in each, an arrow with a question mark between them and five tags naming possible links.",
    spec="White background, 16:9. Left: a tall oval outlined in blue #0072B2 with the heading 'A: students of Class 12' above it and five small ink #2B2B2B dots inside. Right: a tall oval outlined in orange #E69F00 with the heading 'B: students of Class 11' above it and five dots inside. One dot in the left oval is ringed in pink #CC79A7 and labelled 'a'; one dot in the right oval is ringed in pink and labelled 'b'. A pink arrow runs from a to b with a large '?' above its middle. Along the bottom of the picture, five equal rounded tags in a single row with grey #6B7280 outlines, in this order: 'brother of', 'sister of', 'older than', 'fewer total marks than', 'same locality as'. No faces, figures or other decoration.",
    labels=["A: students of Class 12", "B: students of Class 11", "a", "b", "?", "brother of", "sister of",
            "older than", "fewer total marks than", "same locality as"],
    context=r"The five relations from $A$ to $B$ of the introduction: brother of, sister of, greater age, fewer total marks in the final examination, lives in the same locality.",
    alt="Two sets of students with an arrow from one student to another and five possible links listed underneath.",
    checks=["The arrow points from a in the left set to b in the right set",
            "Exactly five link tags appear",
            "No definition of a relation is written in the picture"],
    must_not_show=["a definition of a relation", "the symbol for a subset"],
)

I_TOOLS = concept_image(
    title="Earlier ideas that feed this chapter",
    description=r"Four tiles around a central tag: sets, ordered pairs and the product of two sets, functions, and facts about numbers and geometry.",
    spec="White background, 16:9. A rounded box in the centre with the text 'Used in this chapter'. Four rounded tiles at the four corners, each joined to the centre by a straight grey #6B7280 line. Top left tile (blue #0072B2 outline), heading 'Sets', lines 'subset, empty set' and 'union, intersection'. Top right tile (orange #E69F00 outline), heading 'Ordered pairs', lines '(1, 2) is not (2, 1)' and 'A × B holds all pairs'. Bottom left tile (pink #CC79A7 outline), heading 'Functions', lines 'domain, co-domain, range' and 'one image for each input'. Bottom right tile (grey outline), heading 'Numbers and shapes', lines 'divisibility, parity' and 'congruent, similar, parallel'. Text in ink #2B2B2B.",
    labels=["Used in this chapter", "Sets", "subset, empty set", "union, intersection", "Ordered pairs",
            "(1, 2) is not (2, 1)", "A × B holds all pairs", "Functions", "domain, co-domain, range",
            "one image for each input", "Numbers and shapes", "divisibility, parity", "congruent, similar, parallel"],
    context=r"Prerequisites: sets and subsets; ordered pairs and $A \times B$ (order matters: $(1, 2)$ and $(2, 1)$ differ); functions; divisibility and simple geometry.",
    alt="Four tiles showing the earlier ideas of sets, ordered pairs, functions, numbers and shapes.",
    checks=["Four tiles are joined to the central tag", "No worked answer appears in any tile"],
)

I_PRODUCT = concept_image(
    title="All the pairs of a product, ready to be tested",
    description=r"The six ordered pairs of $P \times Q$ for $P = \{2, 3, 5\}$ and $Q = \{6, 10\}$ laid out in a grid, with a rule written above and no pair marked.",
    spec="White background, 16:9. A grid of three columns and two rows of equal rounded cells. Column headings above the grid, in blue #0072B2: '2', '3', '5'. Row headings to the left, in orange #E69F00: '10' for the top row and '6' for the bottom row. Cell texts: top row '(2, 10)', '(3, 10)', '(5, 10)'; bottom row '(2, 6)', '(3, 6)', '(5, 6)'. All six cells have the same grey #6B7280 outline and white fill. Above the grid the heading 'P × Q', and next to it the lines 'P = {2, 3, 5}' and 'Q = {6, 10}'. Below the grid, in pink #CC79A7: 'rule: p + q is a prime number. Which pairs pass?'",
    labels=["P × Q", "P = {2, 3, 5}", "Q = {6, 10}", "2", "3", "5", "10", "6", "(2, 10)", "(3, 10)", "(5, 10)",
            "(2, 6)", "(3, 6)", "(5, 6)", "rule: p + q is a prime number. Which pairs pass?"],
    context=r"$P \times Q$ has $3 \times 2 = 6$ pairs. The sums are $8, 9, 11$ and $12, 13, 15$, so the card's answer is not drawn.",
    alt="A grid of six ordered pairs with a rule written below it and no pair highlighted.",
    checks=["Exactly six cells, each with a different pair", "The first entry of each pair matches its column heading",
            "No cell is highlighted"],
    must_not_show=["any circled or coloured pair", "the sums of the pairs"],
)

I_ARB = concept_image(
    title="Arrows show which pairs belong to the relation",
    description=r"The set $A = \{1, 2, \ldots, 7\}$ drawn twice, with four arrows for the relation $b = a + 3$ and the notation $2 \, R \, 5$.",
    spec="White background, 16:9. Two vertical ovals side by side, each headed 'A' and each holding the numbers 1 to 7 from top to bottom. Left oval outlined blue #0072B2, right oval outlined orange #E69F00. Four straight arrows from left to right: 1 to 4, 2 to 5, 3 to 6, 4 to 7. The arrow from 2 to 5 is drawn thicker in pink #CC79A7, the other three in ink #2B2B2B. To the right of the ovals three stacked lines: 'R : b = a + 3', '(2, 5) ∈ R' and '2 R 5', the last two in pink.",
    labels=["A", "1", "2", "3", "4", "5", "6", "7", "R : b = a + 3", "(2, 5) ∈ R", "2 R 5"],
    context=r"On $\{1, \ldots, 7\}$ the pairs with $b = a + 3$ are $(1, 4)$, $(2, 5)$, $(3, 6)$, $(4, 7)$.",
    alt="Two copies of the set one to seven with four arrows showing the relation b equals a plus three.",
    checks=["Exactly four arrows: 1 to 4, 2 to 5, 3 to 6, 4 to 7", "No arrow starts at 5, 6 or 7"],
)

I_EXTREME = concept_image(
    title="The smallest and the largest relation in a set",
    description=r"Two grids of the nine pairs of $\{1, 2, 3\}$: in the first no pair belongs, in the second all nine belong.",
    spec="White background, 16:9, two 3 by 3 grids of dots side by side, each with column labels 1, 2, 3 under it (first member a) and row labels 1, 2, 3 to its left from bottom to top (second member b); the letter 'a' at the end of the column labels and 'b' above the row labels. Left grid: all nine dots are small hollow grey #6B7280 circles. Heading above: 'empty relation'. Caption below: 'rule a + b < 2'. Right grid: all nine dots are large filled green #009E73 circles. Heading above: 'universal relation'. Caption below: 'rule a + b ≥ 2'.",
    labels=["empty relation", "universal relation", "rule a + b < 2", "rule a + b ≥ 2", "a", "b", "1", "2", "3"],
    context=r"For $a, b \in \{1, 2, 3\}$ the least value of $a + b$ is $2$, so $a + b < 2$ holds for no pair and $a + b \ge 2$ holds for all $9$ pairs.",
    alt="A grid with no pair chosen beside a grid with all nine pairs chosen.",
    checks=["Each grid has exactly nine dots", "No dot is filled in the left grid", "All dots are filled in the right grid"],
)

I_REFL = concept_image(
    title="Reflexive means a loop at every point",
    description=r"Two arrow diagrams on the set $\{p, q, r\}$: one with a loop at each point, one with the loop at $r$ missing.",
    spec="White background, 16:9, two panels separated by a thin grey #6B7280 line. Each panel shows three points p, q, r at the corners of a triangle (p top, q bottom left, r bottom right). Left panel: a blue #0072B2 loop at p, at q and at r, plus one ink #2B2B2B arrow from p to q. Heading: 'reflexive: a loop at every point'. Right panel: blue loops at p and q only, an ink arrow from q to r and another from r to q. At r a dashed red orange #D55E00 empty loop. Heading: 'not reflexive: loop at r missing'.",
    labels=["reflexive: a loop at every point", "not reflexive: loop at r missing", "p", "q", "r"],
    context=r"Left relation: $\{(p, p), (q, q), (r, r), (p, q)\}$. Right relation: $\{(p, p), (q, q), (q, r), (r, q)\}$, where $(r, r)$ is absent.",
    alt="One arrow diagram with loops at all three points and one with a loop missing.",
    checks=["The left panel has three solid loops", "The right panel has exactly two solid loops and one dashed loop at r"],
)

I_SYMM = concept_image(
    title="Symmetric means every arrow has a return arrow",
    description=r"Two arrow diagrams on the set $\{k, m, n\}$: in one every arrow is matched by an arrow back, in the other one arrow has no partner.",
    spec="White background, 16:9, two panels separated by a thin grey #6B7280 line. Each panel has three points k (top), m (bottom left), n (bottom right). Left panel: a pair of curved blue #0072B2 arrows, k to m and m to k; a second blue pair, m to n and n to m; one blue loop at n. Heading: 'symmetric'. Right panel: the blue pair k to m and m to k, and a single red orange #D55E00 arrow from m to n with a dashed grey curved line where the return arrow would be, tagged 'no return'. Heading: 'not symmetric'.",
    labels=["symmetric", "not symmetric", "no return", "k", "m", "n"],
    context=r"Left relation: $\{(k, m), (m, k), (m, n), (n, m), (n, n)\}$ is symmetric. Right relation: $\{(k, m), (m, k), (m, n)\}$ lacks $(n, m)$.",
    alt="A diagram with two way arrows beside a diagram with one arrow that has no return.",
    checks=["Every non loop arrow in the left panel has a reverse arrow", "Only one arrow in the right panel lacks a reverse"],
)

I_TRANS = concept_image(
    title="A two step chain forces the direct step",
    description=r"Three points $a_1$, $a_2$, $a_3$ with two solid arrows forming a chain and a dashed arrow for the shortcut that a transitive relation must also contain.",
    spec="White background, 16:9. Three large points in a shallow triangle: a₁ bottom left, a₂ top middle, a₃ bottom right. A solid blue #0072B2 arrow from a₁ to a₂ and a solid blue arrow from a₂ to a₃. A dashed green #009E73 arrow from a₁ to a₃ along the bottom. Near the two blue arrows the text 'if these two pairs are in R'. Under the green arrow the text 'then this pair must be in R'.",
    labels=["a₁", "a₂", "a₃", "if these two pairs are in R", "then this pair must be in R"],
    context=r"$(a_1, a_2) \in R$ and $(a_2, a_3) \in R$ imply $(a_1, a_3) \in R$.",
    alt="Two solid arrows from the first point to the third through a middle point, and a dashed direct arrow.",
    checks=["The two solid arrows share the middle point head to tail", "The dashed arrow goes from the first point to the third"],
)

I_EQUIV = concept_image(
    title="Equivalence needs all three properties together",
    description="Three overlapping circles named reflexive, symmetric and transitive; the region common to all three is marked as the equivalence relations.",
    spec="White background, 16:9. Three equal circles in the usual three set arrangement: top circle outlined blue #0072B2 labelled 'reflexive', bottom left circle outlined orange #E69F00 labelled 'symmetric', bottom right circle outlined pink #CC79A7 labelled 'transitive'. The central region common to all three is filled light green with a green #009E73 outline. A leader line from that region to a tag at the right: 'equivalence relation: all three'. No points or numbers.",
    labels=["reflexive", "symmetric", "transitive", "equivalence relation: all three"],
    context=r"A relation is an equivalence relation exactly when it is reflexive, symmetric and transitive.",
    alt="Three overlapping circles with the common middle region marked as equivalence relations.",
    checks=["The shaded region lies inside all three circles", "Each circle carries one property name"],
)

I_LOOK1 = concept_image(
    title="From ordered pairs to equivalence relations",
    description="A concept map: a set of ordered pairs is a relation; a relation in a set may be empty or universal, or may have the reflexive, symmetric or transitive property; all three properties give an equivalence relation.",
    spec="White background, 16:9. Left box 'ordered pairs in A × B'. Arrow labelled 'any chosen set' to a box 'relation'. From 'relation', one arrow upward to a box 'empty or universal' and three arrows to the right to boxes 'reflexive', 'symmetric', 'transitive', stacked vertically. Lines from these three boxes join at one point, and a single arrow labelled 'all three together' leads from that point to a green #009E73 box 'equivalence relation'. Box outlines blue #0072B2, arrows grey #6B7280, text ink #2B2B2B.",
    labels=["ordered pairs in A × B", "any chosen set", "relation", "empty or universal", "reflexive", "symmetric",
            "transitive", "all three together", "equivalence relation"],
    context=r"A relation from $A$ to $B$ is a subset of $A \times B$; equivalence means reflexive, symmetric and transitive.",
    alt="A concept map leading from ordered pairs to relations and their types.",
    checks=["The lines from all three property boxes join before one arrow reaches the equivalence relation box",
            "No single property box has its own arrow to the equivalence relation box"],
)

# ------------------------------------------------------------------ card videos
V101 = video(
    vid="C1-V101", title="Which Pairs Are Linked?",
    concept="Chapter motivation: from everyday links to relations and functions",
    pages="1",
    objective="Describe several different links between the members of two sets as choices of ordered pairs.",
    category="Chapter introduction and mathematical motivation",
    scenes=[
        ("0:00-0:50", "In everyday speech two things are related when some recognisable link joins them. A brother, a shared address, a higher mark. What could mathematics keep from all these different links?",
         "Two ovals of dots headed Class 12 students and Class 11 students."),
        ("0:50-1:50", "Name the first set A and the second set B. Here are five links from A to B: is brother of, is sister of, is older than, has fewer total marks in the final examination than, and lives in the same locality as. In each one we pick a first from A and a second from B.",
         r"Five tags beside an arrow from a dot $a \in A$ to a dot $b \in B$; each tag lights up as it is named."),
        ("1:50-2:50", "Take one pair of students. Some links may hold for it and others may not. Pause and think about which links can clash.",
         r"The pair $(a, b)$ with five empty tick boxes."),
        ("2:50-4:00", "Our road ahead: sort relations into types and meet the equivalence relation. Then study types of functions, put two functions one after another, and ask when a function can be reversed.",
         "A road map with stations: types of relations, equivalence relation, types of functions, composition, invertible functions."),
    ],
    equations=[r"$(a, b) \in A \times B$", "Two ovals with an arrow from a member of the first to a member of the second"],
    examples=NONE,
    pauses=[
        ("2:15", r"Suppose '$a$ is brother of $b$' holds. Which other link in the list can then not hold for the same pair $(a, b)$?",
         r"'$a$ is sister of $b$'."),
        ("3:20", "Name one more link from the first set to the second that is not in the list.",
         "Sample answer: a travels on the same bus as b."),
    ],
    takeaway="Very different everyday links all pick out some pairs with the first member from one set and the second from another.",
    minutes=4,
    post_check=[
        (r"A link runs the other way: $b$ from $B$ comes first and $a$ from $A$ second. In which product set does the pair $(b, a)$ lie?",
         r"In $B \times A$."),
        (r"$A$ has $3$ students and $B$ has $2$ students. How many ordered pairs $(a, b)$ are there to test?", r"$6$"),
    ],
    summary="Starts from everyday links between students of two classes, treats each link as a way of picking ordered pairs and sets out the road map of the chapter.",
)

V102 = video(
    vid="C1-V102", title="Warm Up: Sets, Pairs and Functions",
    concept="Revision of subsets, Cartesian products, functions and a few number and geometry facts",
    pages="1",
    objective="Recall subsets, the Cartesian product of two sets and the domain, co-domain and range of a function.",
    category=RECAP,
    scenes=[
        ("0:00-1:00", "Start with a set of two numbers. A subset takes some of its elements, possibly none, possibly all. Pause and list every subset before we do.",
         r"$M = \{3, 5\}$; then the list $\phi$, $\{3\}$, $\{5\}$, $\{3, 5\}$."),
        ("1:00-1:50", "Now pair this set with a set of two letters. Each pair has a first member from M and a second member from K. The order inside a pair matters.",
         r"$M = \{3, 5\}$, $K = \{u, v\}$; $M \times K = \{(3, u), (3, v), (5, u), (5, v)\}$."),
        ("1:50-3:00", "A function gives each element of its domain exactly one image in its co-domain. The set of images that really occur is the range. Pause and find an element of the co-domain that is never used.",
         r"Arrow diagram of $f(x) = x + 4$ from $\{1, 2, 3\}$ to $\{5, 6, 7, 8\}$."),
        ("3:00-4:00", "Two last tools. A number m divides n when n equals m times an integer. And the distance of a point from the origin comes from Pythagoras.",
         r"$42 = 6 \times 7$; the point $(6, 8)$ with $\sqrt{6^2 + 8^2} = 10$."),
    ],
    equations=[r"$M \times K = \{(3, u), (3, v), (5, u), (5, v)\}$", r"$\sqrt{x^2 + y^2}$"],
    examples=NONE,
    pauses=[
        ("0:40", r"List all the subsets of $\{3, 5\}$.", r"$\phi$, $\{3\}$, $\{5\}$, $\{3, 5\}$"),
        ("2:30", r"For $f(x) = x + 4$ from $\{1, 2, 3\}$ to $\{5, 6, 7, 8\}$, which element of the co-domain is not in the range?", r"$8$"),
    ],
    takeaway="Subsets, ordered pairs and the language of functions are the raw material of this chapter.",
    minutes=4,
    post_check=[
        (r"How many subsets does $\{4, 6, 9\}$ have?", r"$8$"),
        (r"Find $\{1, 2, 3\} \cap \{3, 4\}$.", r"$\{3\}$"),
        (r"How far is the point $(8, 15)$ from the origin?", r"$17$"),
    ],
    summary="A short warm up on subsets, the product of two sets, the domain and range of a function, divisibility and distance from the origin, all with fresh numbers.",
)

V103 = video(
    vid="C1-V103", title="Picking Pairs from a Product",
    concept="Choosing a set of ordered pairs from a Cartesian product, by a rule or by hand",
    pages="1",
    objective="Collect the pairs of a product set that satisfy a given condition.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "Two small sets, P and Q. Their product holds every pair with the first member from P and the second from Q. Count them as we draw.",
         r"$P = \{2, 3, 5\}$, $Q = \{6, 10\}$ and a grid of the six pairs."),
        ("0:50-1:50", "Now a rule: keep a pair only when the sum of its members is a prime number. Pause and test all six pairs yourself.",
         r"The rule $p + q$ is prime written above the unmarked grid."),
        ("1:50-2:40", "The sums are eight, nine, eleven in the bottom row and twelve, thirteen, fifteen in the top row. Only eleven and thirteen are prime. So the rule keeps two pairs.",
         r"Sums written in the cells; $S = \{(5, 6), (3, 10)\}$ collected below."),
        ("2:40-3:30", "Now forget the rule and pick two pairs by hand. This is also a collection of pairs from the same product. Is it any less respectable than the first? Hold that question for the next idea.",
         r"$T = \{(2, 6), (5, 10)\}$ beside $S$."),
    ],
    equations=[r"$P \times Q = \{(2, 6), (2, 10), (3, 6), (3, 10), (5, 6), (5, 10)\}$", r"$S = \{(3, 10), (5, 6)\}$"],
    examples=NONE,
    pauses=[
        ("1:30", r"Which pairs of $P \times Q$ have a prime sum?", r"$(3, 10)$ and $(5, 6)$"),
        ("3:05", r"Is $T = \{(2, 6), (5, 10)\}$ a subset of $P \times Q$?", "Yes, both pairs lie in the product."),
    ],
    takeaway="A condition on pairs picks out a subset of the product, and so can a free choice.",
    minutes=3.5,
    post_check=[
        (r"With $P = \{2, 3, 5\}$ and $Q = \{6, 10\}$, list the pairs $(p, q)$ with $q = 2p$.", r"$(3, 6)$, $(5, 10)$"),
        (r"How many pairs of $P \times Q$ satisfy $p > q$?", r"$0$"),
    ],
    summary="Lists the six pairs of a product of two small sets, filters them with a rule about prime sums and compares the result with a collection chosen freely.",
)

V104 = video(
    vid="C1-V104", title="A Relation and the Notation a R b",
    concept="Definition of a relation from a set to a set and the two ways of speaking about its pairs",
    pages="1 to 2",
    objective=r"Define a relation from $A$ to $B$ and translate between pair notation, $a\,R\,b$ and a stated condition.",
    category=CONCEPT,
    scenes=[
        ("0:00-1:00", "Here is the step mathematics takes. A relation from A to B is any subset of A cross B. Any one. We do not ask for a link we can recognise.",
         r"$R \subset A \times B$ with a loosely drawn region inside a grid of pairs."),
        ("1:00-2:00", "When a pair a comma b lies in R, we say a is related to b and write a R b. Read it from left to right: the order is fixed.",
         r"$(a, b) \in R$ written beside $a\,R\,b$."),
        ("2:00-3:00", "Take the numbers one to seven and the condition b equals a plus three. Pause and list the pairs.",
         r"$A = \{1, 2, 3, 4, 5, 6, 7\}$, condition $b = a + 3$."),
        ("3:00-4:00", "In roster form we list them. In set builder form we state the condition. We may also say: a R b if and only if b equals a plus three. A relation in A is a subset of A cross A, and a function is a special kind of relation.",
         r"$R = \{(1, 4), (2, 5), (3, 6), (4, 7)\} = \{(a, b) : b = a + 3\}$; $2\,R\,5$ ticked and $5\,R\,2$ crossed."),
    ],
    equations=[r"$R \subset A \times B$", r"$(a, b) \in R \Leftrightarrow a\,R\,b$"],
    examples=NONE,
    pauses=[
        ("2:30", r"On $A = \{1, 2, \ldots, 7\}$, write $\{(a, b) : b = a + 3\}$ in roster form.",
         r"$\{(1, 4), (2, 5), (3, 6), (4, 7)\}$"),
        ("3:30", r"For this relation, is $6\,R\,3$ true?", r"No, because $3 \ne 6 + 3$."),
    ],
    takeaway=r"A relation from $A$ to $B$ is any subset of $A \times B$; $a\,R\,b$ means that $(a, b)$ belongs to it.",
    minutes=4,
    post_check=[
        (r"On $\{1, 2, 3, 4, 5, 6\}$ let $R = \{(a, b) : a - b = 3\}$. Is $4\,R\,1$ true?", r"Yes, since $4 - 1 = 3$."),
        (r"Is $\{(p, 7), (q, 7)\}$ a relation from $\{p, q\}$ to $\{7, 8\}$?", r"Yes, it is a subset of $\{p, q\} \times \{7, 8\}$."),
        (r"How many pairs does $\{(a, b) : a + b = 5\}$ contain in the set $\{1, 2, 3, 4\}$?", r"$4$"),
    ],
    summary="States that a relation is an arbitrary subset of a product set, introduces the notation for related elements and writes one relation in roster and set builder form.",
)

V105 = video(
    vid="C1-V105", title="The Two Extreme Relations",
    concept="The empty relation and the universal relation in a set",
    pages="2",
    objective="Decide whether a relation given by a condition is empty or universal.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "A relation in A is a subset of A cross A. The smallest subset is the empty set. The largest is the whole product. Can a harmless looking condition give either of them?",
         r"$\phi \subset R \subset A \times A$"),
        ("0:50-2:00", "Take A as the numbers one to four and ask for a minus b equal to ten. Pause and count the pairs that pass.",
         r"A $4 \times 4$ grid of pairs and the condition $a - b = 10$."),
        ("2:00-3:00", "The largest difference here is three, so nothing passes: the relation is empty. Now ask that the modulus of a minus b is at least zero. Pause and count again.",
         r"$R = \phi$; then the condition $|a - b| \ge 0$ over the same grid."),
        ("3:00-4:00", "A modulus is never negative, so all sixteen pairs pass. These two extremes get names: the empty relation, where no element is related to any element, and the universal relation, where each element is related to every element. Both are sometimes called trivial relations.",
         r"Empty: $R = \phi \subset A \times A$. Universal: $R = A \times A$."),
    ],
    equations=[r"$R = \phi \subset A \times A$", r"$R = A \times A$"],
    examples=NONE,
    pauses=[
        ("1:30", r"In $\{1, 2, 3, 4\}$, how many pairs satisfy $a - b = 10$?", "None."),
        ("2:40", r"How many of the $16$ pairs satisfy $|a - b| \ge 0$?", r"All $16$."),
    ],
    takeaway="A condition that no pair meets gives the empty relation; a condition that every pair meets gives the universal relation.",
    minutes=4,
    post_check=[
        (r"In $\{5, 6, 7\}$, is $\{(a, b) : a + b > 20\}$ empty or universal?", "Empty."),
        (r"In $\{5, 6, 7\}$, is $\{(a, b) : ab \ge 25\}$ empty or universal?", "Universal."),
        (r"How many pairs does the universal relation in a set of $5$ elements contain?", r"$25$"),
    ],
    summary="Shows that one condition on the set one to four is met by no pair and another by all sixteen pairs, then names the empty, universal and trivial relations.",
)

V106 = video(
    vid="C1-V106", title="Reflexive: Related to Itself",
    concept="Definition and testing of a reflexive relation", pages="2",
    objective="Prove or disprove that a relation in a set is reflexive.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "Our first property asks each element about itself. A relation in A is reflexive if the pair a comma a is in R for every a in A.",
         r"$(a, a) \in R$ for every $a \in A$, with a loop drawn at a point."),
        ("0:50-1:50", "Here are two relations on the set two, five, eight. Pause and decide which one has every self pair.",
         r"$R_1 = \{(2, 2), (5, 5), (8, 8), (2, 8)\}$ and $R_2 = \{(2, 8), (5, 5), (8, 2)\}$."),
        ("1:50-2:50", "The first has all three loops, and the extra pair does no harm. The second has only the loop at five. For a rule on the real numbers we cannot list pairs, so we take an arbitrary a. Then a minus a is zero, which is less than two.",
         r"Loops compared; then $R = \{(a, b) : a - b < 2\}$ on $\mathbb{R}$ with $a - a = 0 < 2$."),
        ("2:50-4:00", "To disprove the property, one element without its loop is enough. Look at the pairs from one to nine whose sum is ten, and find such an element.",
         r"$R = \{(a, b) : a + b = 10\}$ on $\{1, 2, \ldots, 9\}$; then $(1, 1) \notin R$."),
    ],
    equations=[r"$(a, a) \in R$ for every $a \in A$", r"$a - a = 0 < 2$"],
    examples=NONE,
    pauses=[
        ("1:20", r"Which of $R_1$ and $R_2$ contains $(a, a)$ for every $a \in \{2, 5, 8\}$?", r"Only $R_1$."),
        ("3:15", r"For $a + b = 10$ on $\{1, 2, \ldots, 9\}$, name an element that is not related to itself.",
         r"Any element except $5$, for example $1$, since $1 + 1 \ne 10$."),
    ],
    takeaway="Reflexive needs every self pair; one missing self pair disproves it.",
    minutes=4,
    post_check=[
        (r"Which pair must be added to $\{(3, 3), (3, 4)\}$ to make it reflexive in $\{3, 4\}$?", r"$(4, 4)$"),
        (r"Is $\{(a, b) : |a - b| < 1\}$ reflexive in $\mathbb{R}$?", r"Yes, since $|a - a| = 0 < 1$."),
        (r"At least how many pairs does a reflexive relation in a set of $4$ elements contain?", r"$4$"),
    ],
    summary="Defines a reflexive relation, compares two small relations, proves the property for a rule on the real numbers and disproves it with one element.",
)

V107 = video(
    vid="C1-V107", title="Symmetric: Every Pair Can Be Turned",
    concept="Definition and testing of a symmetric relation", pages="2",
    objective="Prove or disprove that a relation in a set is symmetric.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "The second property is about turning a pair around. A relation is symmetric if whenever a one comma a two is in R, a two comma a one is in R too.",
         r"$(a_1, a_2) \in R \Rightarrow (a_2, a_1) \in R$"),
        ("0:50-1:50", "Take the numbers one to nine with the condition a plus b equals ten. The pair three, seven passes. Pause: what about the turned pair, and why?",
         r"$(3, 7)$ with $3 + 7 = 10$."),
        ("1:50-2:50", "Because addition can be done in either order, every pair can be turned. That is a general argument. Now try the condition a minus b equals four. Pause and look for a one way pair.",
         r"$b + a = a + b = 10$; then $\{(a, b) : a - b = 4\}$."),
        ("2:50-4:00", "Seven, three passes but three, seven does not, so this relation is not symmetric. Finally, the integers with a plus b equals zero form a symmetric relation in which only zero is related to itself.",
         r"$(7, 3) \in R$, $(3, 7) \notin R$; then $\{(a, b) : a + b = 0\}$ on $\mathbb{Z}$ with $(1, 1) \notin R$."),
    ],
    equations=[r"$(a_1, a_2) \in R \Rightarrow (a_2, a_1) \in R$"],
    examples=NONE,
    pauses=[
        ("1:25", r"$(3, 7)$ satisfies $a + b = 10$. Does the reversed pair satisfy it, and why?", r"Yes, because $7 + 3 = 10$."),
        ("2:30", r"For the condition $a - b = 4$ on $\{1, 2, \ldots, 9\}$, give a pair in the relation whose reverse is not in it.",
         r"For example $(7, 3)$, since $3 - 7 = -4$."),
    ],
    takeaway="Symmetry is proved by turning an arbitrary pair and disproved by one pair with no reverse.",
    minutes=4,
    post_check=[
        (r"Which pair must be added to $\{(4, 6), (6, 4), (4, 9)\}$ to make it symmetric?", r"$(9, 4)$"),
        (r"Is $\{(a, b) : |a - b| = 5\}$ symmetric in $\mathbb{Z}$?", r"Yes, since $|b - a| = |a - b|$."),
        (r"Is $\{(a, b) : a - 2b = 0\}$ symmetric in $\mathbb{Z}$?", r"No: $(2, 1)$ is in it but $(1, 2)$ is not."),
    ],
    summary="Defines a symmetric relation, proves symmetry for a sum condition, disproves it for a difference condition and shows that a symmetric relation need not be reflexive.",
)

V108 = video(
    vid="C1-V108", title="Transitive: Following a Chain",
    concept="Definition and testing of a transitive relation", pages="2",
    objective="Prove or disprove that a relation in a set is transitive, including the case with no chains.",
    category=CONCEPT,
    scenes=[
        ("0:00-1:00", "The third property is about chains. If a one is related to a two, and a two to a three, then a one must be related to a three.",
         r"$(a_1, a_2), (a_2, a_3) \in R \Rightarrow (a_1, a_3) \in R$"),
        ("1:00-2:00", "On the integers, relate a to b when a minus b is a positive multiple of three. Eleven relates to eight, and eight to two. Pause and test eleven with two.",
         r"$11 - 8 = 3$, $8 - 2 = 6$."),
        ("2:00-3:00", "Nine is a positive multiple of three. In general, add the two differences and the middle number cancels. Now ask for a difference of exactly three, with eleven, eight, five. Pause and test the shortcut.",
         r"$a - c = (a - b) + (b - c) = 3(m + n)$; then $\{(a, b) : a - b = 3\}$ with $(11, 8)$, $(8, 5)$."),
        ("3:00-4:30", "The difference is six, so the shortcut is missing and the relation is not transitive. What if a relation has no chain at all, like these two pairs that both end at nine? Then nothing can break the condition. And the three letters need not stand for different elements.",
         r"$(11, 5) \notin R$; $\{(3, 9), (4, 9)\}$ on $\{3, 4, 9\}$; the chain $(p, q)$, $(q, p)$ forcing $(p, p)$."),
    ],
    equations=[r"$(a_1, a_2), (a_2, a_3) \in R \Rightarrow (a_1, a_3) \in R$", r"$3m + 3n = 3(m + n)$"],
    examples=NONE,
    pauses=[
        ("1:35", r"$(11, 8)$ and $(8, 2)$ have differences $3$ and $6$. Is $11 - 2$ a positive multiple of $3$?", r"Yes, it is $9$."),
        ("2:35", r"For the condition $a - b = 3$, the pairs $(11, 8)$ and $(8, 5)$ are in the relation. Is $(11, 5)$?",
         r"No, since $11 - 5 = 6$."),
    ],
    takeaway="Only a chain whose shortcut is missing can break transitivity.",
    minutes=4.5,
    post_check=[
        (r"Which pair must be added to $\{(1, 4), (4, 6)\}$ to make it transitive?", r"$(1, 6)$"),
        (r"Is $\{(a, b) : a - b \text{ is a positive multiple of } 5\}$ transitive in $\mathbb{Z}$?",
         r"Yes, since $5m + 5n = 5(m + n)$."),
        (r"A transitive relation contains $(2, 7)$ and $(7, 2)$. Name two more pairs it must contain.", r"$(2, 2)$ and $(7, 7)$"),
    ],
    summary="Defines a transitive relation, proves it for positive multiples of three, disproves it for a difference of exactly three and explains the case with no chain.",
)

V109 = video(
    vid="C1-V109", title="Equivalence: All Three Together",
    concept="Definition of an equivalence relation and how to test for it", pages="2 to 3",
    objective="Test a relation for all three properties and conclude whether it is an equivalence relation.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "A relation that is reflexive, symmetric and transitive is called an equivalence relation. It is one of the most important kinds of relation in mathematics.",
         "Three property names joining into one box: equivalence relation."),
        ("0:50-2:10", "Test this relation on two, five, eight. All three self pairs are there. Two, five has its partner five, two. For chains, pause and find which one forces a self pair.",
         r"$R = \{(2, 2), (5, 5), (8, 8), (2, 5), (5, 2)\}$"),
        ("2:10-3:20", "Going out and coming back needs two, two, and it is present. So all three hold. Now a rule on the real numbers: a minus b is less than two. It is reflexive. Pause and hunt for a pair that cannot be turned.",
         r"$(2, 5), (5, 2) \Rightarrow (2, 2)$; then $S = \{(a, b) : a - b < 2\}$ with $a - a = 0$."),
        ("3:20-4:30", "Zero, five is in it and five, zero is not. For transitivity, three, two and two, one are in it, but three, one is not, because two is not less than two. One failure would already be enough.",
         r"$(0, 5) \in S$, $(5, 0) \notin S$; $(3, 2), (2, 1) \in S$, $(3, 1) \notin S$."),
    ],
    equations=[r"Reflexive, symmetric and transitive $=$ equivalence relation", r"$S = \{(a, b) : a - b < 2\}$"],
    examples=NONE,
    pauses=[
        ("1:35", r"In $\{(2, 2), (5, 5), (8, 8), (2, 5), (5, 2)\}$, which chain forces you to look for $(2, 2)$?",
         r"$(2, 5)$ followed by $(5, 2)$."),
        ("3:00", r"Find real numbers showing that $\{(a, b) : a - b < 2\}$ is not symmetric.",
         r"For example $(0, 5)$ is in it but $(5, 0)$ is not."),
    ],
    takeaway="Proving equivalence takes three general arguments; refuting it takes one counter-example.",
    minutes=4.5,
    post_check=[
        (r"Is $\{(1, 1), (2, 2), (3, 3), (3, 1), (1, 3)\}$ an equivalence relation in $\{1, 2, 3\}$?", "Yes."),
        (r"Which property fails for $\{(6, 6), (7, 7), (6, 7)\}$ in $\{6, 7\}$?", r"Symmetry, since $(7, 6)$ is missing."),
        (r"Is the universal relation in a set an equivalence relation?", "Yes, every pair that could be demanded is present."),
    ],
    summary="Defines an equivalence relation, checks all three properties on a small relation and shows a rule on the real numbers that is reflexive but neither symmetric nor transitive.",
)

V110 = video(
    vid="C1-V110", title="Relations: Three Traps to Avoid",
    concept="Recap of relations and their types with three common mistakes", pages="1 to 3",
    objective="Correct three common mistakes about relations by testing counter-examples.",
    category=RECAP,
    scenes=[
        ("0:00-0:50", "A relation is any set of ordered pairs from a product. In a set it may be empty, universal, reflexive, symmetric, transitive, or an equivalence relation. Now three traps.",
         "A one line map of these names."),
        ("0:50-1:50", "Trap one: a relation must follow a formula or express a link. Look at these two pairs taken from the set one to four. Pause and decide whether they form a relation.",
         r"$R = \{(1, 3), (4, 2)\}$ in $\{1, 2, 3, 4\}$."),
        ("1:50-2:50", "They do, because they form a subset of A cross A. Trap two: some self pairs are enough for reflexive. Pause and judge this one on one, two, three.",
         r"$R \subset A \times A$; then $\{(1, 1), (2, 2)\}$ in $\{1, 2, 3\}$."),
        ("2:50-4:00", "The pair three, three is missing, so it is not reflexive. Trap three: without a chain a relation cannot be transitive. Pause on this single pair. In fact nothing can break the condition, so it is transitive.",
         r"$(3, 3) \notin R$; then $\{(5, 7)\}$ in $\{5, 6, 7\}$ marked transitive after the pause."),
    ],
    equations=[r"$R \subset A \times A$"],
    examples=NONE,
    pauses=[
        ("1:30", r"Is $\{(1, 3), (4, 2)\}$ a relation in $\{1, 2, 3, 4\}$?", r"Yes, it is a subset of $A \times A$."),
        ("2:30", r"Is $\{(1, 1), (2, 2)\}$ reflexive in $\{1, 2, 3\}$?", r"No, $(3, 3)$ is missing."),
        ("3:30", r"Is $\{(5, 7)\}$ transitive in $\{5, 6, 7\}$?", "Yes, there is no chain that could break it."),
    ],
    takeaway="Test every claim against the definition, not against what feels like a relationship.",
    minutes=4,
    post_check=[
        (r"Is $\{(9, 2)\}$ a relation in $\{2, 9\}$?", "Yes."),
        (r"Which pair is missing for $\{(4, 4), (8, 8), (4, 8)\}$ to be reflexive in $\{4, 8, 12\}$?", r"$(12, 12)$"),
        (r"Is $\{(10, 4), (10, 6)\}$ transitive in $\{4, 6, 10\}$?", r"Yes, no pair starts at $4$ or at $6$."),
    ],
    summary="Recaps the types of relations and tests three common mistakes with one counter-example each.",
)

# ------------------------------------------------------------------ question videos
Q_EG1 = video(
    vid="C1-V151", title="Solved: An Empty and a Universal Relation",
    concept="Showing that one relation is empty and another is universal", pages="2",
    objective="Show that a relation described in words is empty or universal.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "A is the set of all students of a boys school. R relates a to b when a is sister of b. R dash relates them when their heights differ by less than three meters. Show that R is empty and R dash is universal. Pause and try.",
         r"$R = \{(a, b) : a \text{ is sister of } b\}$ and $R' = \{(a, b) : \text{the difference between heights of } a \text{ and } b \text{ is less than } 3 \text{ meters}\}$."),
        ("0:35-1:25", "Start from what we know about the set. Every student in it is a boy. A boy cannot be anyone's sister. So not a single pair passes.",
         r"Every $a \in A$ is a boy, so no $(a, b)$ satisfies the condition: $R = \phi$."),
        ("1:25-1:55", "For the second relation, take any two students of this school. Pause and decide whether their heights can differ by three meters or more.",
         r"Two arbitrary members $a, b \in A$."),
        ("1:55-2:30", "They cannot. So every pair satisfies the condition, including a student paired with himself. R dash is the whole of A cross A.",
         r"$R' = A \times A$. $R$: empty relation. $R'$: universal relation."),
    ],
    equations=[r"$R = \phi$", r"$R' = A \times A$"],
    examples=["Example 1"],
    pauses=[
        ("0:30", "Try it first. Which fact about every member of the set will you use for the first relation?",
         "Every student of the school is a boy."),
        ("1:40", r"Take any two students of the school. Can their heights differ by $3$ meters or more?", "No."),
    ],
    takeaway="Empty means no pair can pass; universal means every pair must pass.",
    minutes=2.5,
    post_check=[
        (r"In a school with only girls, is $\{(a, b) : a \text{ is brother of } b\}$ empty or universal?", "Empty."),
        (r"In a class of students, is $\{(a, b) : \text{the ages of } a \text{ and } b \text{ differ by less than } 100 \text{ years}\}$ empty or universal?",
         "Universal."),
    ],
    summary="Uses the fact that all students are boys to show one relation is empty, and a bound on differences of height to show the other is universal.",
)

Q_EG2 = video(
    vid="C1-V152", title="Solved: Congruence of Triangles",
    concept="Proving that congruence is an equivalence relation", pages="3",
    objective="Prove that congruence of triangles is reflexive, symmetric and transitive.",
    category=SOLVED,
    scenes=[
        ("0:00-0:40", "T is the set of all triangles in a plane, and R relates T one to T two when T one is congruent to T two. Show that R is an equivalence relation. Pause and plan your proof.",
         r"$R = \{(T_1, T_2) : T_1 \text{ is congruent to } T_2\}$"),
        ("0:40-1:20", "Reflexive first. Any triangle can be placed exactly on itself, so every triangle is congruent to itself.",
         r"$(T_1, T_1) \in R$ for every $T_1 \in T$."),
        ("1:20-2:00", "Symmetric: suppose T one is congruent to T two. Then the same matching, read backwards, shows T two is congruent to T one.",
         r"$(T_1, T_2) \in R \Rightarrow T_2 \cong T_1 \Rightarrow (T_2, T_1) \in R$"),
        ("2:00-2:30", "Transitive: now T one is congruent to T two, and T two is congruent to T three. Pause and finish the chain.",
         r"$T_1 \cong T_2$ and $T_2 \cong T_3$."),
        ("2:30-3:00", "T one is congruent to T three, so the shortcut pair is in R. All three properties hold, so R is an equivalence relation.",
         r"$(T_1, T_3) \in R$; $R$ is an equivalence relation."),
    ],
    equations=[r"$T_1 \cong T_2$, $T_2 \cong T_3 \Rightarrow T_1 \cong T_3$"],
    examples=["Example 2"],
    pauses=[
        ("0:30", "Try it first. Which three statements about congruence will your proof need?",
         "Every triangle is congruent to itself; congruence can be reversed; two triangles congruent to a common one in a chain are congruent."),
        ("2:15", r"If $T_1 \cong T_2$ and $T_2 \cong T_3$, which pair must now be shown to lie in $R$?", r"$(T_1, T_3)$"),
    ],
    takeaway="Each property of the relation is a familiar fact about congruence, argued for arbitrary triangles.",
    minutes=3,
    post_check=[
        ("In the set of all circles in a plane, is the relation 'has the same radius as' symmetric?", "Yes."),
        ("In the set of all squares, is the relation 'has the same area as' an equivalence relation?", "Yes."),
    ],
    summary="Proves reflexivity, symmetry and transitivity of congruence on the set of all triangles in a plane.",
)

Q_EG3 = video(
    vid="C1-V153", title="Solved: Perpendicular Lines",
    concept="A relation that is symmetric but neither reflexive nor transitive", pages="3",
    objective="Show that perpendicularity of lines is symmetric but neither reflexive nor transitive.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "L is the set of all lines in a plane, and R relates L one to L two when L one is perpendicular to L two. Show that R is symmetric but neither reflexive nor transitive. Pause and try.",
         r"$R = \{(L_1, L_2) : L_1 \text{ is perpendicular to } L_2\}$"),
        ("0:35-1:05", "Reflexive asks whether a line is perpendicular to itself. It makes a zero angle with itself, never a right angle.",
         r"$(L_1, L_1) \notin R$"),
        ("1:05-1:35", "Symmetry needs a general argument. If L one meets L two at a right angle, then L two meets L one at that same right angle.",
         r"$(L_1, L_2) \in R \Rightarrow L_2 \perp L_1 \Rightarrow (L_2, L_1) \in R$"),
        ("1:35-2:05", "For transitivity, draw L one, then L two perpendicular to it, then L three perpendicular to L two. Pause: how do L one and L three lie?",
         r"A horizontal line $L_1$ and a segment $L_2$ rising from it at a right angle; $L_3$ still to be drawn."),
        ("2:05-3:00", "L three is parallel to L one, so it is certainly not perpendicular to it. The two linked pairs are in R and the shortcut is not. So R is symmetric, but neither reflexive nor transitive.",
         r"$L_3 \parallel L_1$; $(L_1, L_2), (L_2, L_3) \in R$ but $(L_1, L_3) \notin R$."),
    ],
    equations=[r"$L_1 \perp L_2$, $L_2 \perp L_3 \Rightarrow L_1 \parallel L_3$ for distinct $L_1$ and $L_3$",
               "Two parallel lines joined by a perpendicular segment"],
    examples=["Example 3"],
    pauses=[
        ("0:30", "Try it first. Which of the three properties needs a general argument, and which two need only a counter-example?",
         "Symmetry needs a general argument; the failures of reflexivity and transitivity need counter-examples."),
        ("1:55", r"$L_2$ is perpendicular to $L_1$ and $L_3$ is a different line from $L_1$ perpendicular to $L_2$. How do $L_1$ and $L_3$ lie in the plane?",
         r"They are parallel."),
    ],
    takeaway="Perpendicularity turns around, but a line is never perpendicular to itself and two steps lead to a parallel line.",
    minutes=3,
    post_check=[
        (r"Both lines $x = 1$ and $x = 4$ are perpendicular to $y = 0$. Is $x = 1$ perpendicular to $x = 4$?", "No, they are parallel."),
        (r"The pair (line $y = 2$, line $x = -3$) lies in the perpendicularity relation. Which other pair must lie in it?",
         r"(line $x = -3$, line $y = 2$)"),
    ],
    summary="Tests perpendicularity on the set of lines in a plane and uses two parallel lines joined by a third to break transitivity.",
)

Q_EG4 = video(
    vid="C1-V154", title="Solved: Reflexive Only on Three Elements",
    concept="A listed relation that is reflexive but neither symmetric nor transitive", pages="3",
    objective="Test a relation given as a list of pairs for all three properties.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "On the set one, two, three we have five pairs. Show that this relation is reflexive but neither symmetric nor transitive. Pause and try.",
         r"$R = \{(1, 1), (2, 2), (3, 3), (1, 2), (2, 3)\}$ on $\{1, 2, 3\}$."),
        ("0:35-1:15", "Reflexive needs the three self pairs. All of them are in the list.",
         r"$(1, 1), (2, 2), (3, 3) \in R$"),
        ("1:15-1:55", "For symmetry, turn each remaining pair around. One, two is present. Is two, one? It is not, and that is enough.",
         r"$(1, 2) \in R$, $(2, 1) \notin R$"),
        ("1:55-2:20", "For transitivity look for two pairs that chain together. Pause and find the chain whose shortcut is missing.",
         r"The list of five pairs again."),
        ("2:20-3:00", "One, two followed by two, three asks for one, three. It is absent. So R is reflexive, but neither symmetric nor transitive.",
         r"$(1, 2), (2, 3) \in R$, $(1, 3) \notin R$"),
    ],
    equations=[r"$R = \{(1, 1), (2, 2), (3, 3), (1, 2), (2, 3)\}$"],
    examples=["Example 4"],
    pauses=[
        ("0:30", r"Try it first. Which pairs must you look for to decide whether $R$ is reflexive?", r"$(1, 1)$, $(2, 2)$ and $(3, 3)$"),
        ("2:10", r"Find two pairs of $R$ that form a chain whose shortcut is missing.", r"$(1, 2)$ and $(2, 3)$; $(1, 3)$ is missing."),
    ],
    takeaway="For a listed relation, check self pairs, then reverses, then chains.",
    minutes=3,
    post_check=[
        (r"Which single pair added to $\{(4, 4), (5, 5), (6, 6), (4, 5), (5, 6)\}$ makes it transitive in $\{4, 5, 6\}$?", r"$(4, 6)$"),
        (r"Is $\{(7, 7), (8, 8), (7, 8), (8, 7)\}$ symmetric in $\{7, 8\}$?", "Yes."),
    ],
    summary="Checks the self pairs, finds a pair without its reverse and a chain without its shortcut in a five pair relation.",
)

Q_E1 = video(
    vid="C1-V155", title="Solved: Testing Nine Relations",
    concept="Deciding reflexivity, symmetry and transitivity of nine relations", pages="5",
    objective="Decide the three properties for relations given by rules, lists or descriptions.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "Nine relations, three questions each: reflexive, symmetric, transitive? Draw a table with three columns. Pause and start with part one.",
         r"(i) $\{(x, y) : 3x - y = 0\}$ in $\{1, 2, 3, \ldots, 13, 14\}$. (ii) $\{(x, y) : y = x + 5 \text{ and } x < 4\}$ in $\mathbb{N}$. (iii) $\{(x, y) : y \text{ is divisible by } x\}$ in $\{1, 2, 3, 4, 5, 6\}$. (iv) $\{(x, y) : x - y \text{ is an integer}\}$ in $\mathbb{Z}$. (v) Human beings in a town at a particular time: (a) work at the same place, (b) live in the same locality, (c) $x$ is exactly $7$ cm taller than $y$, (d) $x$ is wife of $y$, (e) $x$ is father of $y$."),
        ("0:35-1:30", "Part one is four pairs. No self pair, one three cannot be turned, and one three followed by three nine asks for one nine, which is missing. So it has none of the three. Part two is three pairs. It has no self pair and no reverse. Pause before judging chains.",
         r"(i) $\{(1, 3), (2, 6), (3, 9), (4, 12)\}$: no, no, no. (ii) $\{(1, 6), (2, 7), (3, 8)\}$: no, no, ?"),
        ("1:30-2:30", "No second entry ever appears as a first entry, so there is no chain and the condition is never broken. Part three: every number divides itself, four is divisible by two but not the other way, and divisibility passes along a chain. Pause and think about part four.",
         r"(ii) transitive: yes. (iii) $x \mid x$; $(2, 4)$ in, $(4, 2)$ out; $y = mx$, $z = ny \Rightarrow z = (mn)x$: yes, no, yes."),
        ("2:30-3:20", "Every difference of integers is an integer, so part four is universal and has all three. In part five take everyday meanings: one place of work and one locality for each person. Then same place and same locality have all three.",
         r"(iv) yes, yes, yes. (v)(a) yes, yes, yes. (v)(b) yes, yes, yes."),
        ("3:20-4:00", "Seven centimetres taller has none: two steps give fourteen. Wife is only transitive, because no chain can occur. Father has none, since a father of a father is a grandfather. For height and father we suppose the town has such a chain.",
         r"(v)(c) no, no, no. (d) no, no, yes. (e) no, no, no."),
    ],
    equations=[r"$x - z = (x - y) + (y - z)$", "A verdict table with columns reflexive, symmetric, transitive"],
    examples=["Exercise 1.1 Q1"],
    pauses=[
        ("0:30", r"Try it. Write the relation of part (i) as a list of pairs.", r"$\{(1, 3), (2, 6), (3, 9), (4, 12)\}$"),
        ("1:22", r"Part (ii) is $\{(1, 6), (2, 7), (3, 8)\}$. Can you find two pairs that form a chain $(x, y)$, $(y, z)$?",
         r"No: $6$, $7$ and $8$ are never first entries."),
        ("2:22", r"In part (iv), which pairs of integers fail the condition that $x - y$ is an integer?", "None; every pair satisfies it."),
    ],
    takeaway="Write the pairs when you can, argue with arbitrary elements when you cannot, and watch for relations with no chain.",
    minutes=4,
    post_check=[
        (r"List $\{(x, y) : 4x - y = 0\}$ in the set $\{1, 2, 3, \ldots, 10\}$.", r"$\{(1, 4), (2, 8)\}$"),
        (r"Is $\{(x, y) : y = x + 7 \text{ and } x < 3\}$ transitive in $\mathbb{N}$?", "Yes, it has no chain."),
        (r"Is $\{(x, y) : x + y \text{ is an integer}\}$ in $\mathbb{Z}$ the universal relation?", "Yes."),
    ],
    summary="Works through five numerical relations with lists and general arguments, then judges the relations among people under stated everyday assumptions.",
)

Q_E2 = video(
    vid="C1-V156", title="Solved: The Relation a at Most b Squared",
    concept="Disproving all three properties with counter-examples", pages="5",
    objective="Construct counter-examples to reflexivity, symmetry and transitivity for an inequality relation.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "On the real numbers, a is related to b when a is at most b squared. Show that this relation is neither reflexive nor symmetric nor transitive. Pause and hunt for counter-examples.",
         r"$R = \{(a, b) : a \le b^2\}$ in $\mathbb{R}$."),
        ("0:35-1:15", "Reflexive would need a to be at most a squared for every real a. Squaring makes a number between zero and one smaller. Take one half.",
         r"$\frac{1}{2} \le \frac{1}{4}$ is false, so $\left(\frac{1}{2}, \frac{1}{2}\right) \notin R$."),
        ("1:15-1:50", "For symmetry we want a pair that works one way only. Pause and choose one with a small first number and a large second number.",
         r"Wanted: $a \le b^2$ true, $b \le a^2$ false."),
        ("1:50-2:30", "One and four work: one is at most sixteen, but four is not at most one. For transitivity take three and two, then two and three halves. Pause and test the shortcut.",
         r"$1 \le 16$, $4 \le 1$ false; $3 \le 4$ and $2 \le \frac{9}{4}$."),
        ("2:30-3:00", "Three is not at most nine quarters. The shortcut fails. So the relation is neither reflexive, nor symmetric, nor transitive.",
         r"$3 \le \frac{9}{4}$ is false, so $\left(3, \frac{3}{2}\right) \notin R$."),
    ],
    equations=[r"$a \le b^2$"],
    examples=["Exercise 1.1 Q2"],
    pauses=[
        ("0:30", "Try it. Which real numbers are larger than their own squares?", r"Those strictly between $0$ and $1$."),
        ("1:30", r"Find $a$ and $b$ with $a \le b^2$ true and $b \le a^2$ false.", r"For example $a = 1$, $b = 4$."),
        ("2:15", r"$(3, 2)$ and $\left(2, \frac{3}{2}\right)$ are in $R$. Is $\left(3, \frac{3}{2}\right)$ in $R$?",
         r"No, since $3 > \frac{9}{4}$."),
    ],
    takeaway="A single well chosen set of numbers disproves each property.",
    minutes=3,
    post_check=[
        (r"Does $(-3, -2)$ belong to $\{(a, b) : a \le b^2\}$?", r"Yes, since $-3 \le 4$."),
        (r"Does $\left(\frac{1}{3}, \frac{1}{3}\right)$ belong to $\{(a, b) : a \le b^2\}$?", r"No, since $\frac{1}{3} > \frac{1}{9}$."),
    ],
    summary="Disproves reflexivity with one half, symmetry with one and four, and transitivity with a chain through two.",
)

Q_E3 = video(
    vid="C1-V157", title="Solved: The Next Number Relation",
    concept="Testing the relation b equals a plus one on six numbers", pages="5",
    objective=r"Check the relation $b = a + 1$ on a finite set for all three properties.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "On the numbers one to six, a is related to b when b equals a plus one. Check whether it is reflexive, symmetric or transitive. Pause and try.",
         r"$R = \{(a, b) : b = a + 1\}$ in $\{1, 2, 3, 4, 5, 6\}$."),
        ("0:35-1:10", "List the pairs. Each number is joined to the next one, and six has no next number in the set.",
         r"$R = \{(1, 2), (2, 3), (3, 4), (4, 5), (5, 6)\}$"),
        ("1:10-1:45", "No number is one more than itself, so there is no self pair. And one, two is present while two, one is not.",
         r"$(1, 1) \notin R$; $(1, 2) \in R$, $(2, 1) \notin R$."),
        ("1:45-2:00", "Take the chain one, two and two, three. Pause and say which pair is demanded, and whether it is there.",
         r"$(1, 2), (2, 3) \in R$"),
        ("2:00-2:30", "It is one, three, and it is missing, since three is two more than one. So the relation has none of the three properties.",
         r"$(1, 3) \notin R$: not reflexive, not symmetric, not transitive."),
    ],
    equations=[r"$R = \{(1, 2), (2, 3), (3, 4), (4, 5), (5, 6)\}$"],
    examples=["Exercise 1.1 Q3"],
    pauses=[
        ("0:30", r"Try it. Write $R$ as a list of ordered pairs.", r"$(1, 2)$, $(2, 3)$, $(3, 4)$, $(4, 5)$, $(5, 6)$"),
        ("1:55", r"$(1, 2)$ and $(2, 3)$ are in $R$. Which pair does transitivity demand, and is it there?", r"$(1, 3)$; it is not."),
    ],
    takeaway="A step of exactly one cannot be repeated and still be a step of one.",
    minutes=2.5,
    post_check=[
        (r"How many pairs does $\{(a, b) : b = a + 2\}$ have in $\{1, 2, 3, 4, 5, 6\}$?", r"$4$"),
        (r"In $\{(a, b) : b = a + 2\}$ the pairs $(1, 3)$ and $(3, 5)$ chain. Which pair is demanded and missing?", r"$(1, 5)$"),
    ],
    summary="Lists the five pairs and disproves each of the three properties with one pair or one chain.",
)

Q_E4 = video(
    vid="C1-V158", title="Solved: The Relation Less Than or Equal",
    concept="A relation that is reflexive and transitive but not symmetric", pages="5",
    objective=r"Prove that $a \le b$ gives a reflexive and transitive relation that is not symmetric.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "On the real numbers relate a to b when a is less than or equal to b. Show that the relation is reflexive and transitive but not symmetric. Pause and try.",
         r"$R = \{(a, b) : a \le b\}$ in $\mathbb{R}$."),
        ("0:30-1:00", "Every real number is equal to itself, so a is less than or equal to a. That covers all a at once.",
         r"$a \le a$, so $(a, a) \in R$ for every $a \in \mathbb{R}$."),
        ("1:00-1:40", "Take arbitrary a, b, c with a at most b and b at most c. The order of real numbers carries through the chain.",
         r"$a \le b$ and $b \le c \Rightarrow a \le c$, so $(a, c) \in R$."),
        ("1:40-1:55", "Symmetry fails, and one pair shows it. Pause and name such a pair.",
         r"Wanted: a pair in $R$ whose reverse is not in $R$."),
        ("1:55-2:30", "One is at most two, but two is not at most one. So the relation is reflexive and transitive but not symmetric.",
         r"$(1, 2) \in R$, $(2, 1) \notin R$"),
    ],
    equations=[r"$a \le b$, $b \le c \Rightarrow a \le c$"],
    examples=["Exercise 1.1 Q4"],
    pauses=[
        ("0:25", r"Try it. Why is $(a, a)$ in $R$ for every real number $a$?", r"Because $a \le a$ always holds."),
        ("1:50", r"Name a pair in $R$ whose reverse is not in $R$.", r"For example $(1, 2)$."),
    ],
    takeaway="General arguments prove the two properties; one pair disproves the third.",
    minutes=2.5,
    post_check=[
        (r"If $a \ge b$ and $b \ge c$ for real numbers, how are $a$ and $c$ related?", r"$a \ge c$"),
        (r"Is $(-4, -9)$ in $\{(a, b) : a \le b\}$?", r"No, since $-4 > -9$."),
    ],
    summary="Proves reflexivity and transitivity of the order relation on real numbers and breaks symmetry with the pair one and two.",
)

Q_E5 = video(
    vid="C1-V159", title="Solved: The Relation a at Most b Cubed",
    concept="Checking an inequality relation with a cube for all three properties", pages="5",
    objective=r"Check the relation $a \le b^3$ on the real numbers for the three properties.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "On the real numbers, a is related to b when a is at most b cubed. Check whether it is reflexive, symmetric or transitive. Pause and test some numbers.",
         r"$R = \{(a, b) : a \le b^3\}$ in $\mathbb{R}$."),
        ("0:35-1:10", "A number between zero and one is larger than its cube. One half is larger than one eighth, so one half is not related to itself.",
         r"$\left(\frac{1}{2}, \frac{1}{2}\right) \notin R$"),
        ("1:10-1:40", "One is at most eight, so one is related to two. Two is not at most one. So symmetry fails.",
         r"$(1, 2) \in R$, $(2, 1) \notin R$"),
        ("1:40-2:20", "For a chain, begin with three and three halves: three is at most twenty seven eighths. Pause and find a third number just small enough.",
         r"$3 \le \frac{27}{8}$, so $\left(3, \frac{3}{2}\right) \in R$."),
        ("2:20-3:00", "Take six fifths. Three halves is at most two hundred and sixteen over one hundred and twenty five, but three is not. So the relation is not reflexive, not symmetric and not transitive.",
         r"$\frac{3}{2} \le \frac{216}{125}$ and $3 > \frac{216}{125}$: $\left(3, \frac{6}{5}\right) \notin R$."),
    ],
    equations=[r"$a \le b^3$"],
    examples=["Exercise 1.1 Q5"],
    pauses=[
        ("0:30", "Try it. Find a real number that is larger than its own cube.", r"For example $\frac{1}{2}$."),
        ("2:00", r"$\left(3, \frac{3}{2}\right)$ is in $R$. Find $c$ with $\left(\frac{3}{2}, c\right)$ in $R$ but $(3, c)$ not in $R$.",
         r"For example $c = \frac{6}{5}$."),
    ],
    takeaway="Choose numbers where the power changes the size only gently, and the chain breaks.",
    minutes=3,
    post_check=[
        (r"Does $(-8, -2)$ belong to $\{(a, b) : a \le b^3\}$?", r"Yes, since $-8 \le -8$."),
        (r"Does $(2, -2)$ belong to $\{(a, b) : a \le b^3\}$?", r"No, since $2 > -8$."),
    ],
    summary="Finds one counter-example each for reflexivity, symmetry and transitivity of the cube inequality.",
)

Q_E6 = video(
    vid="C1-V160", title="Solved: Symmetric and Nothing Else",
    concept="A two pair relation that is symmetric only", pages="6",
    objective="Show that a two pair relation is symmetric but neither reflexive nor transitive.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "On the set one, two, three take just two pairs, one two and two one. Show that the relation is symmetric but neither reflexive nor transitive. Pause and try.",
         r"$R = \{(1, 2), (2, 1)\}$ in $\{1, 2, 3\}$."),
        ("0:35-1:10", "Symmetry: turn each pair. Each one turns into the other, which is present.",
         r"$(1, 2) \leftarrow$ reverse $\rightarrow (2, 1)$"),
        ("1:10-1:35", "Reflexive needs one one, two two and three three. None is present.",
         r"$(1, 1) \notin R$"),
        ("1:35-1:50", "Now follow one two with two one. Pause: which pair does transitivity demand?",
         r"$(1, 2), (2, 1) \in R$"),
        ("1:50-2:30", "It is one one, with the same element at both ends. It is absent. So the relation is symmetric only.",
         r"$(1, 1) \notin R$: symmetric, not reflexive, not transitive."),
    ],
    equations=[r"$R = \{(1, 2), (2, 1)\}$"],
    examples=["Exercise 1.1 Q6"],
    pauses=[
        ("0:30", r"Try it. Which pairs would $R$ need in order to be reflexive in $\{1, 2, 3\}$?", r"$(1, 1)$, $(2, 2)$, $(3, 3)$"),
        ("1:45", r"Follow $(1, 2)$ with $(2, 1)$. Which pair does transitivity demand?", r"$(1, 1)$"),
    ],
    takeaway="A pair and its reverse form a chain that demands a self pair.",
    minutes=2.5,
    post_check=[
        (r"Is $\{(5, 8), (8, 5), (5, 5), (8, 8)\}$ transitive in $\{5, 8\}$?", "Yes."),
        (r"Is $\{(3, 4), (4, 3), (5, 5)\}$ symmetric in $\{3, 4, 5\}$?", "Yes."),
    ],
    summary="Shows that two mutually reversed pairs give symmetry, while the missing self pairs break both other properties.",
)

# ------------------------------------------------------------------ solution figure
D_EG3 = diagram(
    title="Two lines perpendicular to the same line",
    description=r"Lines $L_1$ and $L_3$ are horizontal and parallel; the line $L_2$ between them is vertical and meets both at right angles.",
    spec="White background. Draw a horizontal straight line near the bottom, in ink #2B2B2B, and label its right end 'L₁'. Draw a second horizontal line of the same length near the top and label its right end 'L₃'. Draw a vertical segment in blue #0072B2 joining the midpoints of the two lines, ending on them, labelled 'L₂' to its left halfway up. Mark a small square right angle in grey #6B7280 where the vertical segment meets the bottom line and another where it meets the top line.",
    alt="A vertical line joining two parallel horizontal lines at right angles.",
    checks=["L1 and L3 are parallel and distinct", "L2 is perpendicular to both L1 and L3", "L1 is at the bottom and L3 at the top"],
    labels=["L₁", "L₂", "L₃"],
    must_not_show=["any sentence or verdict written on the figure", "an intersection of L1 and L3"],
    reason="The counter-example to transitivity is a spatial arrangement of three lines.",
    reason_codes=["SPATIAL_GEOMETRY"],
    diagram_type="geometry_figure",
)

# ------------------------------------------------------------------ questions
QUESTIONS = [
    q(qid="eg1", kind="example", page=2, level="easy", video=Q_EG1,
      question=r"Let $A$ be the set of all students of a boys school. Show that the relation $R$ in $A$ given by $R = \{(a, b) : a \text{ is sister of } b\}$ is the empty relation and $R' = \{(a, b) : \text{the difference between heights of } a \text{ and } b \text{ is less than } 3 \text{ meters}\}$ is the universal relation.",
      steps=[r"The school is a boys school, so every element of $A$ is a boy.",
             r"No boy can be the sister of any student. So no pair $(a, b) \in A \times A$ satisfies the condition of $R$. Hence $R = \phi$, which shows that $R$ is the empty relation.",
             r"Take any two students $a$ and $b$ of the school (they may be the same student). The difference between their heights has to be less than $3$ meters. So $(a, b) \in R'$.",
             r"Every pair of $A \times A$ lies in $R'$. Hence $R' = A \times A$, which shows that $R'$ is the universal relation."],
      answer=r"$R = \phi$, so $R$ is the empty relation; $R' = A \times A$, so $R'$ is the universal relation."),
    q(qid="eg2", kind="example", page=3, level="easy", video=Q_EG2,
      question=r"Let $T$ be the set of all triangles in a plane with $R$ a relation in $T$ given by $R = \{(T_1, T_2) : T_1 \text{ is congruent to } T_2\}$. Show that $R$ is an equivalence relation.",
      steps=[r"Reflexive: every triangle is congruent to itself. So $(T_1, T_1) \in R$ for every $T_1 \in T$.",
             r"Symmetric: $(T_1, T_2) \in R \Rightarrow T_1$ is congruent to $T_2 \Rightarrow T_2$ is congruent to $T_1 \Rightarrow (T_2, T_1) \in R$.",
             r"Transitive: $(T_1, T_2), (T_2, T_3) \in R \Rightarrow T_1$ is congruent to $T_2$ and $T_2$ is congruent to $T_3 \Rightarrow T_1$ is congruent to $T_3 \Rightarrow (T_1, T_3) \in R$.",
             r"$R$ is reflexive, symmetric and transitive."],
      answer=r"$R$ is an equivalence relation."),
    q(qid="eg3", kind="example", page=3, level="medium", video=Q_EG3, s_diagram=D_EG3,
      question=r"Let $L$ be the set of all lines in a plane and $R$ be the relation in $L$ defined as $R = \{(L_1, L_2) : L_1 \text{ is perpendicular to } L_2\}$. Show that $R$ is symmetric but neither reflexive nor transitive.",
      steps=[r"Not reflexive: a line $L_1$ cannot be perpendicular to itself, that is, $(L_1, L_1) \notin R$.",
             r"Symmetric: $(L_1, L_2) \in R \Rightarrow L_1$ is perpendicular to $L_2 \Rightarrow L_2$ is perpendicular to $L_1 \Rightarrow (L_2, L_1) \in R$.",
             r"Not transitive: let $L_1$ be perpendicular to $L_2$ and $L_2$ be perpendicular to $L_3$, with $L_3$ different from $L_1$. In a plane, two lines perpendicular to the same line are parallel. So $L_1$ is parallel to $L_3$ and can never be perpendicular to $L_3$.",
             r"Thus $(L_1, L_2) \in R$ and $(L_2, L_3) \in R$, but $(L_1, L_3) \notin R$."],
      answer=r"$R$ is symmetric, but it is neither reflexive nor transitive."),
    q(qid="eg4", kind="example", page=3, level="easy", video=Q_EG4,
      question=r"Show that the relation $R$ in the set $\{1, 2, 3\}$ given by $R = \{(1, 1), (2, 2), (3, 3), (1, 2), (2, 3)\}$ is reflexive but neither symmetric nor transitive.",
      steps=[r"Reflexive: $(1, 1)$, $(2, 2)$ and $(3, 3)$ lie in $R$.",
             r"Not symmetric: $(1, 2) \in R$ but $(2, 1) \notin R$.",
             r"Not transitive: $(1, 2) \in R$ and $(2, 3) \in R$ but $(1, 3) \notin R$."],
      answer=r"$R$ is reflexive, but neither symmetric nor transitive.",
      verify=["(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (True, False, False))([1, 2, 3], {(1, 1), (2, 2), (3, 3), (1, 2), (2, 3)})"]),

    q(qid="ex1.1.q1", kind="exercise", page=5, level="medium", assign="a", video=Q_E1,
      question="Determine whether each of the following relations are reflexive, symmetric and transitive:\n"
               r"(i) Relation $R$ in the set $A = \{1, 2, 3, \ldots, 13, 14\}$ defined as $R = \{(x, y) : 3x - y = 0\}$" "\n"
               r"(ii) Relation $R$ in the set $\mathbb{N}$ of natural numbers defined as $R = \{(x, y) : y = x + 5 \text{ and } x < 4\}$" "\n"
               r"(iii) Relation $R$ in the set $A = \{1, 2, 3, 4, 5, 6\}$ as $R = \{(x, y) : y \text{ is divisible by } x\}$" "\n"
               r"(iv) Relation $R$ in the set $\mathbb{Z}$ of all integers defined as $R = \{(x, y) : x - y \text{ is an integer}\}$" "\n"
               r"(v) Relation $R$ in the set $A$ of human beings in a town at a particular time given by" "\n"
               r"(a) $R = \{(x, y) : x \text{ and } y \text{ work at the same place}\}$" "\n"
               r"(b) $R = \{(x, y) : x \text{ and } y \text{ live in the same locality}\}$" "\n"
               r"(c) $R = \{(x, y) : x \text{ is exactly } 7 \text{ cm taller than } y\}$" "\n"
               r"(d) $R = \{(x, y) : x \text{ is wife of } y\}$" "\n"
               r"(e) $R = \{(x, y) : x \text{ is father of } y\}$",
      steps=[r"(i) $y = 3x$ with $x, y \in A$ gives $R = \{(1, 3), (2, 6), (3, 9), (4, 12)\}$. Not reflexive, since $(1, 1) \notin R$. Not symmetric, since $(1, 3) \in R$ but $(3, 1) \notin R$. Not transitive, since $(1, 3), (3, 9) \in R$ but $(1, 9) \notin R$.",
             r"(ii) $R = \{(1, 6), (2, 7), (3, 8)\}$. Not reflexive, since $(1, 1) \notin R$. Not symmetric, since $(1, 6) \in R$ but $(6, 1) \notin R$. There are no two pairs of the form $(x, y)$ and $(y, z)$ in $R$, because $6$, $7$ and $8$ are never first entries. So the transitive condition is never broken: $R$ is transitive.",
             r"(iii) Reflexive, since every $x \in A$ is divisible by itself. Not symmetric, since $4$ is divisible by $2$, so $(2, 4) \in R$, but $2$ is not divisible by $4$, so $(4, 2) \notin R$. Transitive: if $y = mx$ and $z = ny$ for natural numbers $m$ and $n$, then $z = (mn)x$, so $(x, z) \in R$.",
             r"(iv) $x - x = 0$ is an integer, so $R$ is reflexive. If $x - y$ is an integer, so is $y - x = -(x - y)$, so $R$ is symmetric. If $x - y$ and $y - z$ are integers, so is $x - z = (x - y) + (y - z)$, so $R$ is transitive.",
             r"(v) We read the relations in their everyday sense and assume that each person has one place of work and lives in one locality. We also take it that the town contains the people each counter-example needs, for instance a married couple.",
             r"(a) $x$ works at the same place as $x$; if $x$ and $y$ work at the same place, so do $y$ and $x$; if $x, y$ work at the same place and $y, z$ work at the same place, then $x, z$ do. So $R$ is reflexive, symmetric and transitive.",
             r"(b) The same three arguments with the locality show that $R$ is reflexive, symmetric and transitive.",
             r"(c) Not reflexive: no one is $7$ cm taller than himself or herself. Not symmetric: if $x$ is $7$ cm taller than $y$, then $y$ is shorter than $x$. Not transitive: if $x$ is $7$ cm taller than $y$ and $y$ is $7$ cm taller than $z$, then $x$ is $14$ cm taller than $z$ (we take it that the town has such three people).",
             r"(d) Not reflexive: no one is her own wife. Not symmetric: if $x$ is wife of $y$, then $y$ is husband of $x$, not wife. Transitive: if $x$ is wife of $y$, then $y$ is a husband and so is not the wife of any $z$. The two pairs $(x, y)$ and $(y, z)$ never occur together, so the condition is never broken.",
             r"(e) Not reflexive: no one is his own father. Not symmetric: if $x$ is father of $y$, then $y$ is not father of $x$. Not transitive: if $x$ is father of $y$ and $y$ is father of $z$, then $x$ is grandfather of $z$, not father (we take it that the town has such three people)."],
      answer="(i) neither reflexive nor symmetric nor transitive.\n"
             "(ii) transitive only.\n"
             "(iii) reflexive and transitive, not symmetric.\n"
             "(iv) reflexive, symmetric and transitive.\n"
             "(v) (a) and (b): reflexive, symmetric and transitive.\n"
             "(c) and (e): none of the three.\n"
             "(d): transitive only.",
      verify=["(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (False, False, False))(range(1, 15), {(i, j) for i in range(1, 15) for j in range(1, 15) if 3*i - j == 0})",
              "(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (False, False, True))(range(1, 40), {(i, i + 5) for i in range(1, 4)})",
              "(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (True, False, True))(range(1, 7), {(i, j) for i in range(1, 7) for j in range(1, 7) if j % i == 0})",
              "(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (True, True, True))(range(-5, 6), {(i, j) for i in range(-5, 6) for j in range(-5, 6) if (i - j) % 1 == 0})",
              "(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (False, False, False))([156, 163, 170], {(i, j) for i in [156, 163, 170] for j in [156, 163, 170] if i - j == 7})"]),
    q(qid="ex1.1.q2", kind="exercise", page=5, level="medium", assign="b", video=Q_E2,
      question=r"Show that the relation $R$ in the set $\mathbb{R}$ of real numbers, defined as $R = \{(a, b) : a \le b^2\}$ is neither reflexive nor symmetric nor transitive.",
      hints=[r"To disprove a property, one counter-example is enough. The set is all of $\mathbb{R}$, so do not stop at integers.",
             r"For reflexivity, ask which real numbers are larger than their own squares.",
             r"For symmetry, try two numbers of very different sizes.",
             r"For transitivity, work with numbers a little above $1$, where squaring enlarges only slightly."],
      steps=[r"Not reflexive: take $a = \frac{1}{2}$. Then $\frac{1}{2} \le \left(\frac{1}{2}\right)^2 = \frac{1}{4}$ is false. So $\left(\frac{1}{2}, \frac{1}{2}\right) \notin R$.",
             r"Not symmetric: $1 \le 4^2$, so $(1, 4) \in R$. But $4 \le 1^2$ is false, so $(4, 1) \notin R$.",
             r"Not transitive: $3 \le 2^2 = 4$, so $(3, 2) \in R$. Also $2 \le \left(\frac{3}{2}\right)^2 = \frac{9}{4}$, so $\left(2, \frac{3}{2}\right) \in R$. But $3 \le \frac{9}{4}$ is false, so $\left(3, \frac{3}{2}\right) \notin R$."],
      answer=r"$R$ is neither reflexive, nor symmetric, nor transitive.",
      errors=[(r"$R$ is reflexive because $a \le a^2$ for $a = 1, 2, 3$", "Checking some numbers proves nothing for all of them, and the set is all real numbers. Look between whole numbers."),
              ("For transitivity, using two pairs whose middle numbers differ", r"The condition needs $(a, b)$ and $(b, c)$ with the same middle number $b$.")],
      verify=["not R(1, 2) <= R(1, 2)**2", "1 <= 4**2 and not 4 <= 1**2",
              "3 <= 2**2 and 2 <= R(3, 2)**2 and not 3 <= R(3, 2)**2"]),
    q(qid="ex1.1.q3", kind="exercise", page=5, level="easy", assign="c", video=Q_E3,
      question=r"Check whether the relation $R$ defined in the set $\{1, 2, 3, 4, 5, 6\}$ as $R = \{(a, b) : b = a + 1\}$ is reflexive, symmetric or transitive.",
      steps=[r"In roster form, $R = \{(1, 2), (2, 3), (3, 4), (4, 5), (5, 6)\}$.",
             r"Not reflexive: $(1, 1) \notin R$, because $1 \ne 1 + 1$.",
             r"Not symmetric: $(1, 2) \in R$ but $(2, 1) \notin R$.",
             r"Not transitive: $(1, 2) \in R$ and $(2, 3) \in R$ but $(1, 3) \notin R$."],
      answer=r"$R$ is neither reflexive, nor symmetric, nor transitive.",
      verify=["(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (False, False, False))(range(1, 7), {(i, j) for i in range(1, 7) for j in range(1, 7) if j == i + 1})"]),
    q(qid="ex1.1.q4", kind="exercise", page=5, level="easy", assign="b", video=Q_E4,
      question=r"Show that the relation $R$ in $\mathbb{R}$ defined as $R = \{(a, b) : a \le b\}$, is reflexive and transitive but not symmetric.",
      hints=["For the two properties to be proved, start with arbitrary real numbers, not particular ones.",
             r"Which fact about the order of real numbers joins $a \le b$ and $b \le c$?",
             "For the third property, find a pair in the relation made of two different numbers, and turn it around."],
      steps=[r"Reflexive: for every $a \in \mathbb{R}$ we have $a \le a$. So $(a, a) \in R$.",
             r"Transitive: let $(a, b) \in R$ and $(b, c) \in R$. Then $a \le b$ and $b \le c$, so $a \le c$. Hence $(a, c) \in R$.",
             r"Not symmetric: $1 \le 2$, so $(1, 2) \in R$. But $2 \le 1$ is false, so $(2, 1) \notin R$."],
      answer=r"$R$ is reflexive and transitive but not symmetric.",
      errors=[(r"Transitivity is proved because $1 \le 2$ and $2 \le 3$ give $1 \le 3$", "One instance does not prove a statement about all real numbers. Argue with general numbers."),
              (r"$R$ is symmetric because $(3, 3)$ can be turned around", "A pair with equal entries is its own reverse. Symmetry must hold for every pair, so test one with different entries.")],
      verify=["(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (True, False, True))(range(-5, 6), {(i, j) for i in range(-5, 6) for j in range(-5, 6) if i <= j})"]),
    q(qid="ex1.1.q5", kind="exercise", page=5, level="medium", assign="c", video=Q_E5,
      question=r"Check whether the relation $R$ in $\mathbb{R}$ defined by $R = \{(a, b) : a \le b^3\}$ is reflexive, symmetric or transitive.",
      steps=[r"Not reflexive: take $a = \frac{1}{2}$. Then $\frac{1}{2} \le \frac{1}{8}$ is false, so $\left(\frac{1}{2}, \frac{1}{2}\right) \notin R$.",
             r"Not symmetric: $1 \le 2^3 = 8$, so $(1, 2) \in R$. But $2 \le 1^3 = 1$ is false, so $(2, 1) \notin R$.",
             r"Not transitive: $3 \le \left(\frac{3}{2}\right)^3 = \frac{27}{8}$, so $\left(3, \frac{3}{2}\right) \in R$. Also $\frac{3}{2} \le \left(\frac{6}{5}\right)^3 = \frac{216}{125}$, so $\left(\frac{3}{2}, \frac{6}{5}\right) \in R$.",
             r"But $3 \le \frac{216}{125}$ is false, so $\left(3, \frac{6}{5}\right) \notin R$."],
      answer=r"$R$ is neither reflexive, nor symmetric, nor transitive.",
      verify=["not R(1, 2) <= R(1, 2)**3", "1 <= 2**3 and not 2 <= 1**3",
              "3 <= R(3, 2)**3 and R(3, 2) <= R(6, 5)**3 and not 3 <= R(6, 5)**3"]),
    q(qid="ex1.1.q6", kind="exercise", page=6, level="easy", assign="b", video=Q_E6,
      question=r"Show that the relation $R$ in the set $\{1, 2, 3\}$ given by $R = \{(1, 2), (2, 1)\}$ is symmetric but neither reflexive nor transitive.",
      hints=["Write the reverse of each pair beside it.",
             "Which pairs would be needed for every element of the set to be related to itself?",
             "In the transitive condition, may the first and the third element be the same? Try following one pair with the other."],
      steps=[r"Symmetric: the only pairs are $(1, 2)$ and $(2, 1)$, and each is the reverse of the other.",
             r"Not reflexive: $(1, 1) \notin R$.",
             r"Not transitive: $(1, 2) \in R$ and $(2, 1) \in R$, but $(1, 1) \notin R$."],
      answer=r"$R$ is symmetric but neither reflexive nor transitive.",
      errors=[("The relation is transitive because there is no chain", "One pair can be followed by the other. The first and third elements of a chain may be equal."),
              (r"The relation is reflexive because $1$ and $2$ both appear", r"Reflexivity needs the pairs $(a, a)$ themselves, for every element of the set.")],
      verify=["(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (False, True, False))([1, 2, 3], {(1, 2), (2, 1)})"]),
]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name="Relations and Functions: Where We Start", sections=["1.1"], kind="framing",
        summary="Everyday links between two sets of students raise the question of what a relation is in mathematics.",
        concepts=[
            concept(
                name="Which Pairs Are Linked?", role="hook", pages="1", videos=[V101], diagrams=[I_HOOK],
                refs=["Introduction"], key_terms=["relation", "connection", "domain", "co-domain", "range"],
                blocks=[
                    ("hook", "In everyday English two objects or quantities are related when there is a recognisable connection or link between them. The mathematical idea of a relation grew out of this meaning." "\n"
                             r"Let $A$ be the set of students of Class 12 of a school and $B$ be the set of students of Class 11 of the same school. Take a student $a$ from $A$ and a student $b$ from $B$. When would you call the pair $(a, b)$ related?"),
                    ("text", "Some examples of relations from $A$ to $B$:\n"
                             r"(i) $\{(a, b) \in A \times B : a \text{ is brother of } b\}$" "\n"
                             r"(ii) $\{(a, b) \in A \times B : a \text{ is sister of } b\}$" "\n"
                             r"(iii) $\{(a, b) \in A \times B : \text{age of } a \text{ is greater than age of } b\}$" "\n"
                             r"(iv) The pairs $(a, b) \in A \times B$ in which the total marks obtained by $a$ in the final examination are less than the total marks obtained by $b$." "\n"
                             r"(v) $\{(a, b) \in A \times B : a \text{ lives in the same locality as } b\}$"),
                    ("explore", "The five links are about family, age, marks and address. Mathematics does not know what a brother or an address is. What could be left of a relation if we forget why two students are linked? Write down your guess. The next topics answer it."),
                    ("history", "The chapter opens with a thought of the mathematician G. H. Hardy: there is no permanent place in the world for ugly mathematics. Mathematical beauty may be hard to define, like the beauty of a poem, yet we recognise it when we meet it."),
                    ("text", "In Class 11 you met relations, functions, domain, co-domain and range, along with several real valued functions and their graphs. You also saw that functions are a special kind of relation." "\n"
                             "In this chapter we study different types of relations and functions, the composition of functions and invertible functions."),
                ],
            ),
        ],
    ),
    topic(
        name="What You Already Know", sections=["1.1"],
        objective="Recall the ideas about sets, ordered pairs, functions, numbers and shapes that this chapter uses.",
        summary="A short revision of the earlier ideas that relations and functions build on.",
        concepts=[
            concept(
                name="Ideas This Chapter Builds On", role="recall", pages="1", videos=[V102], diagrams=[I_TOOLS],
                key_terms=["subset", "empty set", "Cartesian product", "function", "range"],
                blocks=[
                    ("recall", "Several ideas from earlier classes come back throughout this chapter. Read each one and test it on a small example of your own."),
                    ("text", r"Sets: $B \subset A$ means that every element of $B$ is in $A$. The empty set $\phi$ has no element and is a subset of every set. $A \cup B$ holds the elements that are in at least one of the two sets, and $A \cap B$ those that are in both. Two sets are disjoint when $A \cap B = \phi$."),
                    ("text", r"Ordered pairs: $A \times B$ is the set of all pairs $(a, b)$ with $a \in A$ and $b \in B$. Order matters, so $(1, 2)$ and $(2, 1)$ are different pairs." "\n"
                             "A relation can be written in roster form, by listing its pairs, or in set builder form, by stating the condition they satisfy."),
                    ("text", r"Functions: a function $f : X \to Y$ gives every element of $X$ exactly one image in $Y$. $X$ is the domain, $Y$ is the co-domain and the set of images is the range." "\n"
                             "You know the identity, constant, polynomial, rational, modulus, signum and greatest integer functions and their graphs, and how to add two functions."),
                    ("text", r"Numbers: an integer is even when $2$ divides it and odd otherwise. A non-zero integer $m$ divides $n$ when $n = mk$ for some integer $k$." "\n"
                             r"Shapes: congruent triangles have the same shape and size; similar triangles have the same shape. In a plane, lines may be parallel or perpendicular. The point $(x, y)$ is at distance $\sqrt{x^2 + y^2}$ from the origin."),
                    ("text", r"Counting and trigonometry: $n$ different objects can be arranged in a row in $n!$ ways. For $0 \le x \le \frac{\pi}{2}$, both $\sin x$ and $\cos x$ lie between $0$ and $1$."),
                    ("note", r"Throughout the chapter $\mathbb{N}$ is the set of natural numbers $1, 2, 3, \ldots$, $\mathbb{Z}$ is the set of integers and $\mathbb{R}$ is the set of real numbers."),
                ],
            ),
        ],
    ),
    topic(
        name="A Relation as a Set of Pairs", sections=["1.1", "1.2"],
        objective="Define a relation from one set to another and use its notation.",
        summary="Choosing pairs from a product of two sets leads to the definition of a relation and the notation for related elements.",
        concepts=[
            concept(
                name="Choosing Pairs from a Product", role="explore", pages="1", videos=[V103], diagrams=[I_PRODUCT],
                objective="List the pairs of a product set that satisfy a chosen condition.", bloom="Apply",
                key_terms=["ordered pair", "Cartesian product", "condition"],
                blocks=[
                    ("explore", r"Take $P = \{2, 3, 5\}$ and $Q = \{6, 10\}$. Write all the ordered pairs of $P \times Q$ in a grid." "\n"
                                r"Now keep only the pairs $(p, q)$ for which $p + q$ is a prime number. Which pairs survive? Write them as a set $S$."),
                    ("predict", r"Can two different conditions pick out exactly the same pairs of $P \times Q$? Try to find a condition other than yours that gives your set $S$. Check: here $S = \{(3, 10), (5, 6)\}$, and the condition that $|p - q|$ is either $1$ or $7$ picks exactly the same two pairs."),
                    ("explore", r"Next, ignore every rule and choose the pairs $(2, 6)$ and $(5, 10)$ by hand. Is this collection less of a relation than $S$? Write your view before you read the definition."),
                    ("text", r"Notice what the two collections share. Each is a set of ordered pairs taken from $P \times Q$, that is, a subset of $P \times Q$."),
                ],
            ),
            concept(
                name="Relations and the Notation a R b", role="formalise", pages="1 to 2", videos=[V104], diagrams=[I_ARB],
                objective=r"State the definition of a relation from $A$ to $B$ and express membership as $a\,R\,b$.", bloom="Understand",
                refs=["D: relation from A to B", "Remark: the notation a R b"], misconceptions=["MC1"],
                key_terms=["relation", "relation in a set", "roster method", "set builder method"],
                blocks=[
                    ("definition", r"A relation $R$ from a set $A$ to a set $B$ is an arbitrary subset of $A \times B$."),
                    ("text", "In plain words: the word arbitrary means that any subset counts. There may be a simple rule behind it, a complicated one, or no rule that we can recognise. We have stepped away from the everyday meaning of a link." "\n"
                             r"When $B$ is the same set as $A$, we call $R$ a relation in $A$. So a relation in $A$ is a subset of $A \times A$."),
                    ("definition", r"If $(a, b) \in R$, we say that $a$ is related to $b$ under the relation $R$, and we write $a\,R\,b$." "\n"
                                   r"In general we do not ask whether there is a recognisable connection between $a$ and $b$."),
                    ("remark", r"You know two ways of representing a relation: the roster method, which lists the pairs, and the set builder method, which states a condition. Many authors also describe a relation by saying when $a\,R\,b$ holds. We use this notation too, whenever it is convenient."),
                    ("text", r"Example: let $A = \{1, 2, 3, 4, 5, 6, 7\}$ and $R = \{(a, b) : b = a + 3\}$." "\n"
                             r"Roster form: $R = \{(1, 4), (2, 5), (3, 6), (4, 7)\}$." "\n"
                             r"The same relation in the other notation: $a\,R\,b$ if and only if $b = a + 3$." "\n"
                             r"So $2\,R\,5$ is true, and $5\,R\,2$ is false."),
                    ("watch_for", r"$a\,R\,b$ and $b\,R\,a$ are different statements, because $(a, b)$ and $(b, a)$ are different ordered pairs when $a \ne b$."),
                    ("text", "Functions, which you studied earlier, are relations of a special kind. We return to them after sorting relations into types."),
                ],
            ),
        ],
    ),
    topic(
        name="Two Extreme Relations", sections=["1.2"],
        objective="Identify the empty relation and the universal relation in a set.",
        summary="Two conditions, one satisfied by no pair and one by every pair, lead to the empty and universal relations.",
        concepts=[
            concept(
                name="The Empty and the Universal Relation", role="formalise", pages="2", videos=[V105], diagrams=[I_EXTREME],
                objective="State the definitions of the empty and universal relations and recognise them from a condition.", bloom="Understand",
                refs=["Illustration: two extreme relations", "Definition 1", "Definition 2", "D: trivial relations"],
                key_terms=["empty relation", "universal relation", "trivial relations"],
                blocks=[
                    ("explore", r"A relation in a set $A$ is a subset of $A \times A$. So the empty set $\phi$ and the whole product $A \times A$ are two extreme relations. Take $A = \{1, 2, 3, 4\}$ and look at these two conditions." "\n"
                                r"$R = \{(a, b) : a - b = 10\}$" "\n"
                                r"$R' = \{(a, b) : |a - b| \ge 0\}$"),
                    ("predict", r"How many of the $16$ pairs of $A \times A$ lie in $R$, and how many in $R'$? Check: no pair lies in $R$, because no two elements of $A$ differ by $10$. All $16$ pairs lie in $R'$, because a modulus is never negative."),
                    ("text", r"So $R = \phi$, the empty set, while $R' = A \times A$. These two extreme examples lead to two definitions."),
                    ("definition", r"Empty relation. A relation $R$ in a set $A$ is called an empty relation if no element of $A$ is related to any element of $A$, that is, $R = \phi \subset A \times A$."),
                    ("definition", r"Universal relation. A relation $R$ in a set $A$ is called a universal relation if each element of $A$ is related to every element of $A$, that is, $R = A \times A$."),
                    ("note", "Both the empty relation and the universal relation are sometimes called trivial relations."),
                    ("watch_for", r"To show that a relation is empty, show that no pair can satisfy the condition. To show that it is universal, show that every pair satisfies it, including each pair $(a, a)$."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg1"], summary="Recognising an empty relation and a universal relation described in words."),
    topic(
        name="Reflexive, Symmetric and Transitive Relations", sections=["1.2"],
        objective="Test a relation in a set for reflexivity, symmetry and transitivity, and decide whether it is an equivalence relation.",
        summary="Three properties of a relation in a set, each with its test, and the equivalence relation that has all three.",
        concepts=[
            concept(
                name="Reflexive Relations", role="understand", pages="2", videos=[V106], diagrams=[I_REFL],
                objective="Define a reflexive relation and prove or disprove reflexivity.", bloom="Apply",
                refs=["Definition 3"], misconceptions=["MC2"], key_terms=["reflexive"],
                blocks=[
                    ("text", "One of the most important relations in mathematics is the equivalence relation. To study it, we first consider three types of relations: reflexive, symmetric and transitive."),
                    ("explore", r"Let $A = \{2, 5, 8\}$ and consider two relations in $A$." "\n"
                                r"$R_1 = \{(2, 2), (5, 5), (8, 8), (2, 8)\}$" "\n"
                                r"$R_2 = \{(a, b) : a + b = 10\}$" "\n"
                                r"Write $R_2$ in roster form. In which of the two relations is every element of $A$ related to itself?"),
                    ("predict", r"Decide before reading on which relation contains all of $(2, 2)$, $(5, 5)$ and $(8, 8)$. Check: only $R_1$. Here $R_2 = \{(2, 8), (5, 5), (8, 2)\}$, so $(2, 2)$ and $(8, 8)$ are missing."),
                    ("definition", r"A relation $R$ in a set $A$ is called reflexive if $(a, a) \in R$ for every $a \in A$."),
                    ("text", r"In plain words: every element must be related to itself. The word every carries the weight. Extra pairs such as $(2, 8)$ do no harm."),
                    ("text", r"To prove reflexivity, take an arbitrary $a \in A$ and show that $(a, a)$ satisfies the condition. To disprove it, name one element $a$ with $(a, a) \notin R$."),
                    ("text", r"Example: let $R = \{(a, b) : a - b < 2\}$ in $\mathbb{R}$. For every real number $a$ we have $a - a = 0 < 2$. So $(a, a) \in R$, and $R$ is reflexive."),
                ],
            ),
            concept(
                name="Symmetric Relations", role="understand", pages="2", videos=[V107], diagrams=[I_SYMM],
                objective="Define a symmetric relation and prove or disprove symmetry.", bloom="Apply",
                refs=["Definition 3"], key_terms=["symmetric"],
                blocks=[
                    ("explore", r"In the set $A = \{1, 2, 3, \ldots, 9\}$ consider $S = \{(a, b) : a + b = 10\}$ and $D = \{(a, b) : a - b = 4\}$." "\n"
                                r"$(3, 7)$ belongs to $S$. Must $(7, 3)$ belong to $S$ as well? Ask the same kind of question about the pairs of $D$."),
                    ("predict", r"Which of $S$ and $D$ lets you reverse every one of its pairs? Check: $S$ does, because $a + b = 10$ gives $b + a = 10$. $D$ does not: $(7, 3)$ belongs to it but $(3, 7)$ does not."),
                    ("definition", r"A relation $R$ in a set $A$ is called symmetric if $(a_1, a_2) \in R$ implies that $(a_2, a_1) \in R$, for all $a_1, a_2 \in A$."),
                    ("text", "In plain words: whenever one element is related to a second, the second is related back to the first. The definition is a promise about the pairs that are present. It does not require any particular pair to be present."),
                    ("text", r"To prove symmetry, start with an arbitrary pair $(a_1, a_2) \in R$, use the condition and reach $(a_2, a_1) \in R$. To disprove it, give one pair of $R$ whose reverse is not in $R$."),
                    ("note", r"A pair $(a, a)$ is its own reverse, so such a pair can never break symmetry."),
                    ("text", r"Example: let $R = \{(a, b) : a + b = 0\}$ in $\mathbb{Z}$. If $a + b = 0$ then $b + a = 0$, so $R$ is symmetric. It is not reflexive, since $1 + 1 = 2$ and so $(1, 1) \notin R$."),
                ],
            ),
            concept(
                name="Transitive Relations", role="understand", pages="2", videos=[V108], diagrams=[I_TRANS],
                objective="Define a transitive relation and prove or disprove transitivity.", bloom="Analyse",
                refs=["Definition 3"], misconceptions=["MC3"], key_terms=["transitive", "chain"],
                blocks=[
                    ("explore", r"In $\mathbb{Z}$ let $U = \{(a, b) : a - b \text{ is a positive multiple of } 3\}$. Check that $(11, 8)$ and $(8, 2)$ belong to $U$. Does $(11, 2)$ belong to $U$? Try another two linked pairs."),
                    ("predict", r"Now take $W = \{(a, b) : a - b = 3\}$. The pairs $(11, 8)$ and $(8, 5)$ belong to $W$. Does $(11, 5)$? Decide first. Check: no, because $11 - 5 = 6$, not $3$."),
                    ("definition", r"A relation $R$ in a set $A$ is called transitive if $(a_1, a_2) \in R$ and $(a_2, a_3) \in R$ implies that $(a_1, a_3) \in R$, for all $a_1, a_2, a_3 \in A$."),
                    ("text", r"In plain words: whenever you can go from $a_1$ to $a_2$ and then from $a_2$ to $a_3$, the direct pair $(a_1, a_3)$ must be present too."),
                    ("proof", r"$U$ is transitive. Let $(a, b), (b, c) \in U$. Then $a - b = 3m$ and $b - c = 3n$ for some $m, n \in \mathbb{N}$. Adding, $a - c = 3(m + n)$, which is again a positive multiple of $3$. So $(a, c) \in U$."),
                    ("explore", r"Now open the Relation Property Test Bench. Build relations of your own on $\{k, m, p, t\}$, tap each verdict to see the pairs that decide it, then take its three challenges."),
                    ("remark", r"The definition is an if then statement. Only two pairs $(a_1, a_2)$ and $(a_2, a_3)$ of $R$ with $(a_1, a_3)$ missing can break it. If no two pairs of $R$ link up in this way, nothing can break it, and $R$ is transitive. For example, $\{(3, 9), (4, 9)\}$ in $\{3, 4, 9\}$ is transitive, since no pair starts at $9$."),
                    ("watch_for", r"The letters $a_1, a_2, a_3$ need not stand for three different elements. If $(p, q)$ and $(q, p)$ are both in a transitive relation, then $(p, p)$ must be in it."),
                ],
            ),
            concept(
                name="Equivalence Relations", role="formalise", pages="2 to 3", videos=[V109], diagrams=[I_EQUIV],
                objective="State the definition of an equivalence relation and test a relation against all three properties.", bloom="Apply",
                refs=["Definition 4"], key_terms=["equivalence relation"],
                blocks=[
                    ("definition", r"A relation $R$ in a set $A$ is said to be an equivalence relation if $R$ is reflexive, symmetric and transitive."),
                    ("text", "All three properties must hold. To prove that a relation is an equivalence relation you give three general arguments. To show that it is not, one counter-example to any one property is enough."),
                    ("text", r"Example: in $A = \{2, 5, 8\}$ let $R = \{(2, 2), (5, 5), (8, 8), (2, 5), (5, 2)\}$." "\n"
                             r"Reflexive: $(2, 2)$, $(5, 5)$ and $(8, 8)$ are present." "\n"
                             r"Symmetric: $(2, 5)$ and $(5, 2)$ are both present." "\n"
                             r"Transitive: $(2, 5), (5, 2)$ require $(2, 2)$, and $(5, 2), (2, 5)$ require $(5, 5)$; both are present. A chain using a pair $(a, a)$ only asks for the other pair of the chain." "\n"
                             r"So $R$ is an equivalence relation."),
                    ("teaching_example", r"Partly worked. In $A = \{10, 20, 30\}$ let $R = \{(10, 10), (20, 20), (30, 30), (10, 30), (30, 10), (20, 30)\}$." "\n"
                                         "Step 1, reflexive: the pairs needed are ____, and they are ____.\n"
                                         r"Step 2, symmetric: $(20, 30) \in R$, but ____." "\n"
                                         r"Step 3, transitive: $(20, 30) \in R$ and $(30, 10) \in R$, so we need ____, which is ____." "\n"
                                         r"Step 4: so $R$ is ____." "\n"
                                         r"Check: $(10, 10)$, $(20, 20)$, $(30, 30)$ are all present, so $R$ is reflexive; $(30, 20) \notin R$, so it is not symmetric; $(20, 10)$ is missing, so it is not transitive; $R$ is not an equivalence relation."),
                    ("watch_for", "Hunt for counter-examples cleverly: for symmetry, look for a pair that goes one way only; for transitivity, look for two linked pairs whose direct pair is missing."),
                    ("explore", r"Now open the tool Counter-example Hunt for Relation Rules. Commit a verdict on each property of a rule on an infinite set, then test elements until you have broken a property or can argue that nothing will."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg2", "eg3", "eg4"],
           summary="Congruence of triangles, perpendicular lines and a listed relation tested for the three properties."),
    qtopic(group="Exercise 1.1", qids=["ex1.1.q1", "ex1.1.q2", "ex1.1.q3", "ex1.1.q4", "ex1.1.q5", "ex1.1.q6"],
           summary="Deciding reflexivity, symmetry and transitivity for relations given by lists, rules and descriptions."),
    topic(
        name="Look Back: Relations", sections=["1.1", "1.2"],
        objective="Summarise the types of relations and test yourself against common mistakes.",
        summary="Key ideas on relations and their types, three common mistakes with counter-examples, and a self check.",
        concepts=[
            concept(
                name="Key Ideas on Relations", role="reflect", pages="1 to 3", videos=[V110], diagrams=[I_LOOK1],
                misconceptions=["MC1", "MC2", "MC3"],
                key_terms=["relation", "reflexive", "symmetric", "transitive", "equivalence relation"],
                blocks=[
                    ("summary", r"A relation from $A$ to $B$ is a subset of $A \times B$; $a\,R\,b$ means $(a, b) \in R$." "\n"
                                r"In a set $A$: the empty relation is $\phi$ and the universal relation is $A \times A$." "\n"
                                r"Reflexive: $(a, a) \in R$ for every $a \in A$." "\n"
                                r"Symmetric: $(a_1, a_2) \in R$ implies $(a_2, a_1) \in R$." "\n"
                                r"Transitive: $(a_1, a_2), (a_2, a_3) \in R$ implies $(a_1, a_3) \in R$." "\n"
                                "Equivalence relation: all three."),
                    ("watch_for", "Mistake: a relation must express a recognisable link or follow a formula.\n"
                                  r"Counter-example: in the set $\{1, 2, 3, 4\}$, $R = \{(1, 3), (4, 2)\}$ is a relation simply because it is a subset of $A \times A$."),
                    ("watch_for", r"Mistake: if some pairs $(a, a)$ are in a relation, it is reflexive." "\n"
                                  r"Counter-example: in $\{1, 2, 3\}$, $R = \{(1, 1), (2, 2)\}$ is not reflexive, because $(3, 3)$ is missing."),
                    ("watch_for", r"Mistake: a relation with no chain $(a, b)$, $(b, c)$ to follow cannot be transitive." "\n"
                                  r"Counter-example: in $\{5, 6, 7\}$, $R = \{(5, 7)\}$ is transitive. The condition never applies, so it is never broken."),
                    ("checklist", r"I can say what a relation from $A$ to $B$ is and use the notation $a\,R\,b$." "\n"
                                  "I can recognise the empty and universal relations.\n"
                                  "I can prove or disprove that a relation is reflexive, symmetric or transitive.\n"
                                  "I can decide whether a relation is an equivalence relation."),
                ],
            ),
        ],
    ),
]

MODULE = module(
    mid="M1", title="Relations and Their Types", short="Relations", sections="1.1, 1.2", pages="1 to 3, 5 to 6",
    summary="What a relation is in mathematics, the empty and universal relations, the reflexive, symmetric and transitive properties, and the equivalence relation that has all three.",
    objectives=[
        r"State the definition of a relation from $A$ to $B$ and use the notation $a\,R\,b$.",
        "Recognise the empty relation and the universal relation in a set.",
        "State the definitions of reflexive, symmetric and transitive relations.",
        "Test a relation for these properties with a general proof or a counter-example.",
        "State the definition of an equivalence relation and decide whether a relation is one.",
    ],
    success=[
        "I can describe a relation in roster form, in set builder form and with the notation of related elements.",
        "I can tell whether a relation is empty, universal or neither.",
        "I can prove or disprove each of the three properties.",
        "I can give a reason for every verdict, including when a relation has no chain at all.",
    ],
    minutes=180,
    recall=[
        (r"Let $P = \{2, 7\}$ and $Q = \{u, v, w\}$. How many ordered pairs does $P \times Q$ contain?", r"$6$", "Class 11"),
        (r"Write $\{x \in \mathbb{Z} : -2 < x \le 2\}$ in roster form.", r"$\{-1, 0, 1, 2\}$", "Class 11"),
        (r"Is the empty set $\phi$ a subset of $\{4, 9\}$?", "Yes, the empty set is a subset of every set.", "Class 11"),
    ],
    progression={
        "Hook": ("Five different links between two classes of students raise the question of what a relation is.", "Video C1-V101"),
        "Recall": ("Retrieval on products of sets, roster form and subsets, with a warm up on earlier ideas.", "Recall questions; video C1-V102"),
        "Explore": ("Students filter the pairs of a product by a rule and then by free choice.", "Card: Choosing Pairs from a Product; video C1-V103"),
        "Understand": ("Pictures of loops, return arrows and chains explain the three properties.", "Videos C1-V106 to C1-V108"),
        "Formalise": ("Definitions of relation, empty, universal, reflexive, symmetric, transitive and equivalence relations.", "Teaching cards; videos C1-V104, C1-V105, C1-V109"),
        "Derive and Prove": ("General arguments with arbitrary elements, and the case where a condition is never tested.", "Cards on transitive and equivalence relations; solved examples"),
        "Apply": ("Solved examples on school students, triangles, lines and a listed relation.", "Examples 1 to 4; videos C1-V151 to C1-V154"),
        "Practise": ("Testing relations from lists, rules and everyday descriptions.", "Exercise 1.1 questions 1 to 6; videos C1-V155 to C1-V160"),
        "Challenge": ("Counter-examples over the real numbers and relations with no chain.", "Exercise 1.1 questions 1, 2 and 5"),
        "Reflect": ("Summary, three common mistakes with counter-examples and a self check.", "Look Back card; video C1-V110"),
    },
    misconceptions=["MC1", "MC2", "MC3"],
    topics=TOPICS,
    questions=QUESTIONS,
    diagram_decisions={
        "eg1": ("none", "none", "TEXT_SUFFICIENT: two verbal conditions on a set of students"),
        "eg2": ("none", "none", "TEXT_SUFFICIENT: the argument uses only the properties of congruence"),
        "eg3": ("none", "required", "SPATIAL_GEOMETRY: the solution rests on two lines perpendicular to the same line"),
        "eg4": ("none", "none", "TEXT_SUFFICIENT: the relation is a short list of pairs"),
        "ex1.1.q1": ("none", "none", "TEXT_SUFFICIENT: relations given by rules and descriptions"),
        "ex1.1.q2": ("none", "none", "LATEX_ARITHMETIC: counter-examples with numbers"),
        "ex1.1.q3": ("none", "none", "TEXT_SUFFICIENT: the relation is a short list of pairs"),
        "ex1.1.q4": ("none", "none", "LATEX_ARITHMETIC: inequalities only"),
        "ex1.1.q5": ("none", "none", "LATEX_ARITHMETIC: counter-examples with numbers"),
        "ex1.1.q6": ("none", "none", "TEXT_SUFFICIENT: the relation is two ordered pairs"),
    },
)
