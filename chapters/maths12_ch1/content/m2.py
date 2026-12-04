# -*- coding: utf-8 -*-
"""M2: Equivalence Relations and Equivalence Classes (1.2, second part; pages 3 to 7)."""
from dsl import module, topic, qtopic, concept, q, video, concept_image, diagram

SOLVED = "Solved examples and problem-solving methods"
CONCEPT = "Concept explanation"
PROOF = "Mathematical derivations and proofs"
RECAP = "Concept recap and misconception correction"
NONE = ["none: concept only"]

# ------------------------------------------------------------------ concept images
I_METHOD = concept_image(
    title="Three proofs, each with a start and a goal",
    description="Three side by side panels for reflexive, symmetric and transitive, each showing what the proof starts with and which pair it must reach.",
    spec="White background, 16:9, three equal rounded panels in a row with blue #0072B2, orange #E69F00 and pink #CC79A7 outlines. First panel heading 'reflexive', line 'start: any element a', a downward grey #6B7280 arrow, line 'reach: (a, a) in R'. Second panel heading 'symmetric', line 'start: (a, b) in R', arrow, line 'reach: (b, a) in R'. Third panel heading 'transitive', line 'start: (a, b) and (b, c) in R', arrow, line 'reach: (a, c) in R'. Under all three, centred in ink #2B2B2B: 'argue for arbitrary elements'.",
    labels=["reflexive", "start: any element a", "reach: (a, a) in R", "symmetric", "start: (a, b) in R",
            "reach: (b, a) in R", "transitive", "start: (a, b) and (b, c) in R", "reach: (a, c) in R",
            "argue for arbitrary elements"],
    context=r"The three conditions: $(a, a) \in R$; $(a, b) \in R \Rightarrow (b, a) \in R$; $(a, b), (b, c) \in R \Rightarrow (a, c) \in R$.",
    alt="Three panels showing the starting point and the goal of each of the three proofs.",
    checks=["The transitive panel starts with two pairs sharing the middle element b", "No relation with numbers is judged in the picture"],
)

I_PARITY = concept_image(
    title="Which integers are tied to zero and to one",
    description=r"A number line from $-4$ to $4$ with $0$ and $1$ ringed and two questions asking which integers are related to each of them.",
    spec="White background, 16:9. A horizontal number line in ink #2B2B2B with nine equally spaced ticks labelled −4, −3, −2, −1, 0, 1, 2, 3, 4, each with a plain grey #6B7280 dot. A blue #0072B2 ring round the dot at 0 and an orange #E69F00 ring round the dot at 1. Above the line, in blue: 'which integers are related to 0?'. Below the line, in orange: 'which are related to 1?'. At the bottom: 'rule: 2 divides a − b'. No other dot is coloured and no arc is drawn.",
    labels=["−4", "−3", "−2", "−1", "0", "1", "2", "3", "4", "which integers are related to 0?",
            "which are related to 1?", "rule: 2 divides a − b"],
    context=r"The relation $\{(a, b) : 2 \text{ divides } a - b\}$ on $\mathbb{Z}$. The card asks the student to find the integers related to $0$ and to $1$, so they are not marked.",
    alt="A number line with zero and one ringed and two questions about which integers are related to them.",
    checks=["The ticks are equally spaced from −4 to 4", "Only the dots at 0 and 1 are ringed"],
    must_not_show=["the even integers and odd integers coloured differently", "arcs joining related integers"],
)

I_CLASSES = concept_image(
    title="Each class collects everything related to one element",
    description=r"Two boxes, the class $[0]$ of even integers and the class $[1]$ of odd integers, each with sample members and its other names.",
    spec="White background, 16:9, two large rounded boxes side by side with a clear gap. Left box outlined blue #0072B2, heading 'E = [0]', inside the numbers −4, −2, 0, 2, 4 in a row followed and preceded by three dots; under the box 'also called [2], [−4], [6]'. Right box outlined orange #E69F00, heading 'O = [1]', inside −3, −1, 1, 3, 5 with three dots on both sides; under the box 'also called [3], [−1], [7]'. Between the boxes in red orange #D55E00: 'no common element'. Above both boxes: 'Z = E ∪ O'.",
    labels=["E = [0]", "O = [1]", "...", "−4", "−2", "0", "2", "4", "−3", "−1", "1", "3", "5",
            "also called [2], [−4], [6]", "also called [3], [−1], [7]", "no common element", "Z = E ∪ O"],
    context=r"$[0] = [2r]$ and $[1] = [2r + 1]$ for $r \in \mathbb{Z}$: $2$, $-4$, $6$ are even and $3$, $-1$, $7$ are odd.",
    alt="Two separate boxes of even and odd integers with their class names.",
    checks=["Every number in the left box is even", "Every number in the right box is odd", "The boxes do not overlap"],
)

I_PARTITION = concept_image(
    title="Classes cover the set without overlapping",
    description=r"A set $X$ divided into three regions $A_1$, $A_2$, $A_3$; points are joined to each other inside a region and never across regions.",
    spec="White background, 16:9. A large rounded rectangle outlined ink #2B2B2B labelled 'X' at its top left corner, divided by two straight grey #6B7280 lines into three regions side by side. Region labels near the top: 'A₁' (blue #0072B2), 'A₂' (orange #E69F00), 'A₃' (pink #CC79A7). Region one holds three dots, region two holds two dots, region three holds four dots. Inside each region every pair of dots is joined by a thin line in the region colour. No line crosses a dividing line. Under the rectangle: 'related inside a class, never across'.",
    labels=["X", "A₁", "A₂", "A₃", "related inside a class, never across"],
    context=r"An equivalence relation divides $X$ into mutually disjoint classes with union $X$; elements of one class are related to each other, elements of different classes are not.",
    alt="A set divided into three separate groups of points, joined only within each group.",
    checks=["The three regions cover the whole rectangle", "No joining line crosses between regions",
            "Regions hold three, two and four dots"],
)

I_MOD3 = concept_image(
    title="Integers sorted into three interleaved subsets",
    description=r"A number line from $-6$ to $8$ on which the three subsets $A_1$, $A_2$, $A_3$ are shown by different shapes that repeat in turn.",
    spec="White background, 16:9. A horizontal number line with fifteen equally spaced ticks labelled −6 to 8. Above each tick a marker: a blue #0072B2 circle at −6, −3, 0, 3, 6; an orange #E69F00 square at −5, −2, 1, 4, 7; a pink #CC79A7 triangle at −4, −1, 2, 5, 8. A legend under the line with the three markers and the texts 'A₁', 'A₂', 'A₃'. Three dots at both ends of the line.",
    labels=["−6", "−5", "−4", "−3", "−2", "−1", "0", "1", "2", "3", "4", "5", "6", "7", "8", "A₁", "A₂", "A₃", "..."],
    context=r"$A_1$: multiples of $3$; $A_2$: $x - 1$ a multiple of $3$; $A_3$: $x - 2$ a multiple of $3$. Shapes carry the information as well as colour.",
    alt="A number line where circles, squares and triangles repeat every three integers.",
    checks=["Each integer from −6 to 8 has exactly one marker", "Markers of the same shape are exactly 3 apart"],
)

I_BUILD = concept_image(
    title="A subdivision tells which pairs belong",
    description=r"The set $\{u, v, w, y, z\}$ split into two parts; inside each part every element has a loop and is joined both ways to the others.",
    spec="White background, 16:9. Two separate rounded regions. Left region outlined blue #0072B2 holding three points u, v, w at the corners of a triangle, each with a loop, and each pair joined by a double headed arrow. Right region outlined orange #E69F00 holding two points y and z, each with a loop, joined by one double headed arrow. Above the left region 'part {u, v, w}', above the right region 'part {y, z}'. Under both: 'related means: in the same part'.",
    labels=["part {u, v, w}", "part {y, z}", "u", "v", "w", "y", "z", "related means: in the same part"],
    context=r"The relation has $9 + 4 = 13$ ordered pairs: all pairs within $\{u, v, w\}$ and within $\{y, z\}$.",
    alt="Two separate groups of points, each fully joined within the group.",
    checks=["No arrow joins the two regions", "Every point has a loop"],
)

I_LOOK2 = concept_image(
    title="Equivalence relations and partitions are two views",
    description="A two way diagram: an equivalence relation gives classes that divide the set, and a division of the set gives back an equivalence relation.",
    spec="White background, 16:9. Left box outlined blue #0072B2: 'equivalence relation in X'. Right box outlined green #009E73: 'disjoint subsets with union X'. An arrow on top from left to right labelled 'its classes'. An arrow below from right to left labelled 'relate elements of one subset'. Under the left box three small tags: 'reflexive', 'symmetric', 'transitive'. Arrows grey #6B7280, text ink #2B2B2B.",
    labels=["equivalence relation in X", "disjoint subsets with union X", "its classes", "relate elements of one subset",
            "reflexive", "symmetric", "transitive"],
    context=r"Classes of an equivalence relation partition $X$; a partition of $X$ gives an equivalence relation whose classes are the parts.",
    alt="A two way diagram between equivalence relations and subdivisions of a set.",
    checks=["There is one arrow in each direction", "The three property tags belong to the relation side"],
)

# ------------------------------------------------------------------ card videos
V201 = video(
    vid="C1-V201", title="How to Prove an Equivalence Relation",
    concept="A three part proof for a relation given by a rule", pages="3",
    objective="Prove reflexivity, symmetry and transitivity of a rule on an infinite set using arbitrary elements.",
    category=PROOF,
    scenes=[
        ("0:00-0:50", "On all non-zero integers, relate a to b when their product is positive. Test a few pairs: two and seven pass, minus three and minus eight pass, four and minus one fail.",
         r"$A$: non-zero integers; $R = \{(a, b) : ab > 0\}$; $(2, 7)$ ticked, $(-3, -8)$ ticked, $(4, -1)$ crossed."),
        ("0:50-1:50", "Tests cannot prove anything about infinitely many integers. For reflexivity take any a in A. Pause: why is a a positive?",
         r"Take any $a \in A$; need $a \cdot a > 0$."),
        ("1:50-2:40", "A non-zero number has a positive square. For symmetry take a pair in R. Multiplication can be done in either order, so b a equals a b, which is positive.",
         r"$a^2 > 0$. $(a, b) \in R \Rightarrow ab > 0 \Rightarrow ba > 0 \Rightarrow (b, a) \in R$"),
        ("2:40-3:10", "For transitivity we know a b is positive and b c is positive. Pause: multiply them and read off what a c must be.",
         r"$ab > 0$ and $bc > 0$; wanted: $ac > 0$."),
        ("3:10-4:00", "The product is a c times b squared. It is positive, and b squared is positive, so a c is positive.",
         r"$(ab)(bc) = ac\,b^2 > 0$ and $b^2 > 0 \Rightarrow ac > 0 \Rightarrow (a, c) \in R$"),
        ("4:00-4:30", "All three hold, so R is an equivalence relation. Notice the shape: start with arbitrary elements, use the condition, end at the required pair.",
         "Three ticks: reflexive, symmetric, transitive."),
    ],
    equations=[r"$a \ne 0 \Rightarrow a^2 > 0$", r"$(ab)(bc) = ac\,b^2$"],
    examples=NONE,
    pauses=[
        ("1:35", r"Why is $(a, a)$ in $R$ for every non-zero integer $a$?", r"Because $a^2 > 0$ when $a \ne 0$."),
        ("3:05", r"You know $ab > 0$ and $bc > 0$. Multiply them. What follows about $ac$?", r"$ac\,b^2 > 0$, so $ac > 0$."),
    ],
    takeaway="Prove each property for arbitrary elements; the condition and a little algebra do the work.",
    minutes=4.5,
    post_check=[
        (r"If $0$ is added to the set, which property of $\{(a, b) : ab > 0\}$ fails?", r"Reflexivity, since $(0, 0)$ is not in the relation."),
        (r"On the non-zero integers, is $(-4, 9)$ in $\{(a, b) : ab > 0\}$?", r"No, since $-36 < 0$."),
    ],
    summary="Proves that having a positive product is an equivalence relation on the non-zero integers, one property at a time.",
)

V202 = video(
    vid="C1-V202", title="Even and Odd Integers Fall Apart",
    concept="How the parity relation separates the integers", pages="4",
    objective=r"Identify the integers related to $0$ and to $1$ under the relation $2$ divides $a - b$.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "We showed that the relation two divides a minus b is an equivalence relation on the integers. Now ask who is related to whom, starting from zero.",
         r"$R = \{(a, b) : 2 \text{ divides } a - b\}$ and a number line."),
        ("0:50-2:00", "Pause and test the pairs zero six, zero minus three and zero minus four.",
         r"$(0, 6)$, $(0, -3)$, $(0, -4)$ with empty tick boxes."),
        ("2:00-3:00", "The even partners pass and the odd one fails. Every even integer is tied to zero and no odd one is. Start from one instead, and every odd integer is tied to it and no even one.",
         r"Even integers joined to $0$; odd integers joined to $1$."),
        ("3:00-3:35", "Collect the even integers in E and the odd ones in O. Inside each set everybody is related, and nobody is related across. Pause: could one integer sit in both?",
         r"(i) related within $E$ and within $O$; (ii) not related across."),
        ("3:35-4:00", "It cannot, and together the two sets give all the integers.",
         r"(iii) $E \cap O = \phi$, $\mathbb{Z} = E \cup O$."),
    ],
    equations=[r"$\mathbb{Z} = E \cup O$, $E \cap O = \phi$"],
    examples=NONE,
    pauses=[
        ("1:20", r"Which of $(0, 6)$, $(0, -3)$ and $(0, -4)$ lie in $R$?", r"$(0, 6)$ and $(0, -4)$."),
        ("3:30", r"Can an integer belong to both $E$ and $O$?", "No, no integer is both even and odd."),
    ],
    takeaway="The parity relation cuts the integers into two sets: related inside, unrelated across.",
    minutes=4,
    post_check=[
        (r"Is $(7, -5)$ in $\{(a, b) : 2 \text{ divides } a - b\}$?", r"Yes, since $7 - (-5) = 12$."),
        (r"Is $(10, 3)$ in $\{(a, b) : 2 \text{ divides } a - b\}$?", r"No, since $7$ is odd."),
    ],
    summary="Finds the integers related to zero and to one under the parity relation and states the three conditions satisfied by the even and odd integers.",
)

V203 = video(
    vid="C1-V203", title="Naming an Equivalence Class",
    concept="Definition and notation of the equivalence class of an element", pages="4",
    objective=r"Define the equivalence class $[a]$ and recognise different names of the same class.",
    category=CONCEPT,
    scenes=[
        ("0:00-1:00", "Fix an element a. Gather every b in the set that is related to a. That gathering is the equivalence class of a, written with square brackets.",
         r"$[a] = \{b \in X : b\,R\,a\}$"),
        ("1:00-2:00", "For parity, the class of zero is the set of even integers, and the class of one is the set of odd integers. They are different classes.",
         r"$[0] = E$, $[1] = O$, $[0] \ne [1]$"),
        ("2:00-3:00", "Now the class of minus eight. Pause: which of our two classes is it?",
         r"$[-8] = ?$"),
        ("3:00-4:00", "It is the class of zero. Any even number names it, and any odd number names the other. For the relation with a positive product, pause and describe the class of minus two. It holds all the negative integers.",
         r"$[0] = [2r]$, $[1] = [2r + 1]$; then $[-2]$ for $ab > 0$, shown after the pause."),
    ],
    equations=[r"$[a] = \{b \in X : b\,R\,a\}$", r"$[0] = [2r]$, $[1] = [2r + 1]$, $r \in \mathbb{Z}$"],
    examples=NONE,
    pauses=[
        ("2:20", r"Which of the two classes, $[0]$ or $[1]$, is $[-8]$?", r"$[-8] = [0]$, since $-8$ is even."),
        ("3:30", r"For the relation $ab > 0$ on the non-zero integers, describe $[-2]$.", "The set of all negative integers."),
    ],
    takeaway="A class is a set; any one of its members can be used to name it.",
    minutes=4,
    post_check=[
        (r"For the relation $2$ divides $a - b$ in $\mathbb{Z}$, is $[13] = [-1]$?", "Yes, both are the class of odd integers."),
        (r"For the equivalence relation $\{(1, 1), (2, 2), (3, 3), (1, 3), (3, 1)\}$ in $\{1, 2, 3\}$, write $[1]$.", r"$\{1, 3\}$"),
        (r"For the equivalence relation $\{(1, 1), (2, 2), (3, 3), (1, 3), (3, 1)\}$ in $\{1, 2, 3\}$, write $[2]$.", r"$\{2\}$"),
    ],
    summary="Defines the equivalence class of an element, names the two parity classes in many ways and describes a class for another relation.",
)

V204 = video(
    vid="C1-V204", title="Why Classes Never Overlap Partly",
    concept="An equivalence relation divides a set into mutually disjoint classes", pages="4",
    objective="Explain why the classes of an equivalence relation cover the set and are either equal or disjoint.",
    category=PROOF,
    scenes=[
        ("0:00-1:00", "For any equivalence relation on any set X, the set is divided into mutually disjoint subsets. Inside one subset all elements are related, across two subsets none are, and together they make X.",
         r"$\cup A_j = X$ and $A_i \cap A_j = \phi$, $i \ne j$"),
        ("1:00-2:00", "The reason is added here, to see the three properties at work. First, every element must be in some class. Pause: which property puts a into its own class?",
         r"Is $a \in [a]$?"),
        ("2:00-3:10", "Reflexivity does it. Second, suppose some c lies in both the class of a and the class of b. Then c is related to a and to b. Pause: how do we get a related to b?",
         r"$a \in [a]$. Then $c \in [a] \cap [b]$: $c\,R\,a$ and $c\,R\,b$."),
        ("3:10-4:30", "Symmetry turns the first pair round, and transitivity joins a to b. Then any member of the class of a is carried to b by transitivity, and the same the other way. So two classes that meet are one and the same class.",
         r"$a\,R\,c$, $c\,R\,b \Rightarrow a\,R\,b$; $d\,R\,a \Rightarrow d\,R\,b$; $[a] = [b]$. Classes are equal or disjoint."),
    ],
    equations=[r"$a \in [a]$", r"$c \in [a] \cap [b] \Rightarrow [a] = [b]$"],
    examples=NONE,
    pauses=[
        ("1:40", r"Which property of $R$ guarantees that $a$ belongs to $[a]$?", "Reflexivity."),
        ("2:55", r"Suppose $c\,R\,a$ and $c\,R\,b$. Which two properties let you conclude $a\,R\,b$?", "Symmetry and then transitivity."),
    ],
    takeaway="Reflexivity makes the classes cover the set; symmetry and transitivity stop them from overlapping partly.",
    minutes=4.5,
    post_check=[
        (r"An equivalence relation has the classes $\{1, 4\}$, $\{2\}$ and $\{3, 5, 6\}$. Are $3$ and $6$ related?", "Yes."),
        (r"An equivalence relation has the classes $\{1, 4\}$, $\{2\}$ and $\{3, 5, 6\}$. Are $4$ and $5$ related?", "No."),
        (r"The classes of an equivalence relation in $X$ are $\{1, 4\}$, $\{2\}$ and $\{3, 5, 6\}$. How many elements does $X$ have?", r"$6$"),
    ],
    summary="States how an equivalence relation divides a set and gives an added reason showing where reflexivity, symmetry and transitivity are used.",
)

V205 = video(
    vid="C1-V205", title="Three Classes from Division by Three",
    concept="The integers divided by remainder on division by 3", pages="4",
    objective=r"Relate the subsets $A_1$, $A_2$, $A_3$ to the classes of the relation $3$ divides $a - b$.",
    category=CONCEPT,
    scenes=[
        ("0:00-0:50", "This time we start with the pieces. A one holds the multiples of three, A two the integers that are one more than a multiple of three, and A three those that are two more. They share nothing and together give every integer.",
         r"$A_1 = \{\ldots, -6, -3, 0, 3, 6, \ldots\}$, $A_2 = \{\ldots, -5, -2, 1, 4, 7, \ldots\}$, $A_3 = \{\ldots, -4, -1, 2, 5, 8, \ldots\}$"),
        ("0:50-1:40", "Check you can place a number. Pause and decide where eleven and minus eight go.",
         r"$11$ and $-8$ floating above the three lists."),
        ("1:40-2:40", "Eleven minus two is nine, so eleven is in A three. Minus eight minus one is minus nine, so it is in A two. Which relation keeps each piece together? Say a is related to b when three divides a minus b.",
         r"$11 \in A_3$, $-8 \in A_2$; $R = \{(a, b) : 3 \text{ divides } a - b\}$"),
        ("2:40-3:40", "It is an equivalence relation. A minus a is zero. Turning the pair changes only the sign. For a chain, pause and write a minus c.",
         r"$a - a = 0$; $a - b = 3m \Rightarrow b - a = 3(-m)$; chain: $a - b = 3m$, $b - c = 3n$."),
        ("3:40-4:30", "A minus c is three times m plus n. Now the integers related to zero are exactly A one, those related to one are A two, and those related to two are A three. Moving by any multiple of three keeps the name of the class.",
         r"$a - c = 3(m + n)$; $A_1 = [0] = [3r]$, $A_2 = [1] = [3r + 1]$, $A_3 = [2] = [3r + 2]$, $r \in \mathbb{Z}$"),
    ],
    equations=[r"$R = \{(a, b) : 3 \text{ divides } a - b\}$", r"$A_1 = [0]$, $A_2 = [1]$, $A_3 = [2]$"],
    examples=NONE,
    pauses=[
        ("1:15", r"Into which of $A_1$, $A_2$, $A_3$ do $11$ and $-8$ fall?", r"$11 \in A_3$ and $-8 \in A_2$."),
        ("3:15", r"If $a - b = 3m$ and $b - c = 3n$, what is $a - c$?", r"$3(m + n)$"),
    ],
    takeaway="The three subsets are exactly the three equivalence classes of divisibility of the difference by 3.",
    minutes=4.5,
    post_check=[
        (r"Which of $A_1$, $A_2$, $A_3$ (multiples of $3$, one more, two more) contains $20$?", r"$A_3$"),
        (r"For the relation $3$ divides $a - b$ in $\mathbb{Z}$, is $[4] = [-5]$?", r"Yes, since $4 - (-5) = 9$."),
        (r"For the relation $3$ divides $a - b$ in $\mathbb{Z}$, is $14$ related to $7$?", r"No, since $7$ is not divisible by $3$."),
    ],
    summary="Starts from three disjoint subsets of the integers, builds the relation that keeps them together and identifies the subsets as its classes.",
)

V206 = video(
    vid="C1-V206", title="Building a Relation from a Subdivision",
    concept="A subdivision of a set gives an equivalence relation", pages="4",
    objective="Construct the equivalence relation of a subdivision and verify its three properties.",
    category=PROOF,
    scenes=[
        ("0:00-0:50", "Split the five letters u, v, w, y, z into two parts. Now declare two letters related when they lie in the same part.",
         r"$X = \{u, v, w, y, z\}$ with parts $\{u, v, w\}$ and $\{y, z\}$."),
        ("0:50-1:50", "Test two pairs. Pause: is w related to u, and is w related to y?",
         r"$(w, u)$ and $(w, y)$ with empty tick boxes."),
        ("1:50-2:30", "The first is in, the second is not. In general, every element lies in the same part as itself, and if a shares a part with b then b shares it with a.",
         r"$(w, u) \in R$, $(w, y) \notin R$; reflexive and symmetric."),
        ("2:30-3:20", "For transitivity, a and b lie in one part A i, and b and c in a part A j. Pause: why must these be the same part?",
         r"$a, b \in A_i$ and $b, c \in A_j$."),
        ("3:20-4:00", "Element b lies in both, and different parts share nothing, so i equals j. Then a and c are together. So R is an equivalence relation, and its classes are the parts we began with.",
         r"$i = j \Rightarrow a, c \in A_i$; $[u] = \{u, v, w\}$, $[y] = \{y, z\}$"),
    ],
    equations=[r"$a\,R\,b$ exactly when $a$ and $b$ lie in the same part", r"$A_i \cap A_j = \phi$, $i \ne j$"],
    examples=NONE,
    pauses=[
        ("1:15", r"With parts $\{u, v, w\}$ and $\{y, z\}$, is $(w, u)$ in the relation? Is $(w, y)$?", r"$(w, u)$ is, $(w, y)$ is not."),
        ("2:55", r"$b$ lies in $A_i$ and in $A_j$. Why must $A_i$ and $A_j$ be the same part?", "Different parts have no common element."),
    ],
    takeaway="Disjoint parts that fill the set give an equivalence relation; disjointness is what makes it transitive.",
    minutes=4,
    post_check=[
        (r"$\{1, 2, 3, 4\}$ is split into $\{1, 2, 3\}$ and $\{4\}$. How many ordered pairs are in the relation 'lies in the same part'?", r"$10$"),
        (r"$\{1, 2, 3, 4\}$ is split into $\{1, 2, 3\}$ and $\{4\}$. Which elements are related to $2$?", r"$1$, $2$ and $3$."),
        (r"Do $\{1, 2\}$, $\{3\}$ and $\{2, 4\}$ form a subdivision of $\{1, 2, 3, 4\}$ into disjoint subsets?", r"No, $2$ lies in two of them."),
    ],
    summary="Turns a subdivision of five letters into a relation, checks the three properties and shows where disjointness is needed.",
)

V207 = video(
    vid="C1-V207", title="Equivalence: Two Traps to Avoid",
    concept="Recap of equivalence relations and classes with two common mistakes", pages="3 to 7",
    objective="Correct two common mistakes about equivalence relations and their classes.",
    category=RECAP,
    scenes=[
        ("0:00-0:50", "An equivalence relation is reflexive, symmetric and transitive. It cuts the set into classes, and a cut set gives back such a relation.",
         "A two way arrow between equivalence relation and disjoint classes covering the set."),
        ("0:50-2:00", "Trap one: symmetry and transitivity give reflexivity for free, since a b and b a lead to a a. Take only the pair one one on the set one, two. Pause and test two.",
         r"$R = \{(1, 1)\}$ in $\{1, 2\}$."),
        ("2:00-3:00", "Two is related to nothing, so the argument never starts for it, and two two is missing. Trap two: two classes can share some elements. Take five divides a minus b. Pause and compare the classes of two and of seven.",
         r"$(2, 2) \notin R$; then $[2]$ and $[7]$ for $5$ divides $a - b$."),
        ("3:00-4:00", "They are the same set. And the classes of two and three have nothing in common. Classes are either identical or completely separate.",
         r"$[2] = [7] = \{\ldots, -8, -3, 2, 7, 12, \ldots\}$ and $[3] = \{\ldots, -7, -2, 3, 8, 13, \ldots\}$."),
    ],
    equations=[r"$[2] = [7]$", r"$[2] \cap [3] = \phi$"],
    examples=NONE,
    pauses=[
        ("1:40", r"Is $\{(1, 1)\}$ reflexive in $\{1, 2\}$?", r"No, $(2, 2)$ is missing."),
        ("2:40", r"For the relation $5$ divides $a - b$ in $\mathbb{Z}$, how are $[2]$ and $[7]$ related as sets?", "They are the same set."),
    ],
    takeaway="Every element must be tied to itself, and two classes never overlap partly.",
    minutes=4,
    post_check=[
        (r"Is $\{(3, 3), (4, 4), (3, 4), (4, 3)\}$ reflexive in $\{3, 4, 5\}$?", r"No, $(5, 5)$ is missing."),
        (r"For the relation $5$ divides $a - b$ in $\mathbb{Z}$, is $[11] = [1]$?", "Yes."),
        (r"How many different classes does the relation $5$ divides $a - b$ have in $\mathbb{Z}$?", r"$5$"),
    ],
    summary="Recaps classes and subdivisions and tests two common mistakes with a one pair relation and the relation of divisibility of differences by five.",
)

# ------------------------------------------------------------------ question videos
Q_EG5 = video(
    vid="C1-V251", title="Solved: Divisibility of the Difference by Two",
    concept="Proving that 2 divides a minus b is an equivalence relation", pages="3",
    objective=r"Prove that the relation $2$ divides $a - b$ is an equivalence relation on the integers.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "On the integers, a is related to b when two divides a minus b. Show that this is an equivalence relation. Pause and write your three arguments.",
         r"$R = \{(a, b) : 2 \text{ divides } a - b\}$ in $\mathbb{Z}$."),
        ("0:35-1:10", "Reflexive: a minus a is zero, and two divides zero. This holds for every integer a.",
         r"$2$ divides $a - a = 0$, so $(a, a) \in R$."),
        ("1:10-1:35", "Symmetric: b minus a is the negative of a minus b, so two divides it too.",
         r"$2 \mid (a - b) \Rightarrow 2 \mid (b - a)$, so $(b, a) \in R$."),
        ("1:35-2:20", "Transitive: two divides a minus b and b minus c. Pause and express a minus c through these two.",
         r"$a - b = 2m$, $b - c = 2n$; $a - c = ?$"),
        ("2:20-3:00", "A minus c is their sum, which is two times m plus n, so it is even. A sum of two even integers is even. Hence R is an equivalence relation.",
         r"$a - c = (a - b) + (b - c) = 2(m + n)$, so $(a, c) \in R$. $R$ is an equivalence relation."),
    ],
    equations=[r"$a - c = (a - b) + (b - c)$"],
    examples=["Example 5"],
    pauses=[
        ("0:30", r"Try it. What does the condition say for the pair $(a, a)$?", r"$2$ divides $a - a = 0$."),
        ("2:00", r"Write $a - c$ using $a - b$ and $b - c$.", r"$a - c = (a - b) + (b - c)$"),
    ],
    takeaway="Zero is even, negatives of even numbers are even and sums of even numbers are even.",
    minutes=3,
    post_check=[
        (r"Is $\{(a, b) : 10 \text{ divides } a - b\}$ symmetric in $\mathbb{Z}$?", "Yes."),
        (r"Is $(23, 3)$ in $\{(a, b) : 10 \text{ divides } a - b\}$?", r"Yes, since $23 - 3 = 20$."),
    ],
    summary="Proves reflexivity, symmetry and transitivity of the parity relation on the integers.",
)

Q_EG6 = video(
    vid="C1-V252", title="Solved: Odd with Odd, Even with Even",
    concept="An equivalence relation on seven numbers and its two classes", pages="4 to 5",
    objective="Prove that having the same parity is an equivalence relation and describe its two groups.",
    category=SOLVED,
    scenes=[
        ("0:00-0:40", "On the numbers one to seven, a is related to b when both are odd or both are even. Show it is an equivalence relation, that the odd ones are all related, the even ones are all related, and no odd one is related to an even one. Pause and try.",
         r"$A = \{1, 2, 3, 4, 5, 6, 7\}$, $R = \{(a, b) : \text{both } a \text{ and } b \text{ are either odd or even}\}$; subsets $\{1, 3, 5, 7\}$ and $\{2, 4, 6\}$."),
        ("0:40-1:30", "Reflexive: a and a have the same parity. Symmetric: if a and b are alike, so are b and a. Transitive: if a is like b and b is like c, all three share one parity, because b cannot be both odd and even.",
         r"$(a, a) \in R$; $(a, b) \in R \Rightarrow (b, a) \in R$; $(a, b), (b, c) \in R \Rightarrow (a, c) \in R$"),
        ("1:30-2:10", "So R is an equivalence relation. All of one, three, five, seven are odd, so any two are related. All of two, four, six are even, so the same holds.",
         r"Within $\{1, 3, 5, 7\}$ and within $\{2, 4, 6\}$: every pair is in $R$."),
        ("2:10-2:40", "Last, no odd one may be related to an even one. Take one number from each subset. Pause: why can this pair not be in R?",
         r"$a \in \{1, 3, 5, 7\}$, $b \in \{2, 4, 6\}$"),
        ("2:40-3:30", "One of them is odd and the other even, so they are not both odd or both even. No element of the first subset is related to any element of the second.",
         r"$(a, b) \notin R$ across the two subsets."),
    ],
    equations=[r"$\{1, 3, 5, 7\}$ and $\{2, 4, 6\}$"],
    examples=["Example 6"],
    pauses=[
        ("0:35", r"Try it. Why is $(a, a)$ in $R$ for every $a \in A$?", "The two entries are the same number, so both are odd or both are even."),
        ("2:25", r"Why can an element of $\{1, 3, 5, 7\}$ never be related to an element of $\{2, 4, 6\}$?", "One is odd and the other is even, so they are not both odd or both even."),
    ],
    takeaway="Related means same parity, so the odd numbers and the even numbers form two separate groups.",
    minutes=3.5,
    post_check=[
        (r"Under 'both odd or both even' on $\{1, 2, \ldots, 9\}$, how many elements are related to $4$?", r"$4$"),
        (r"Under 'both odd or both even' on $\{1, 2, \ldots, 9\}$, how many elements are related to $5$?", r"$5$"),
    ],
    summary="Proves the same parity relation is an equivalence relation on seven numbers and shows its two groups are related inside and not across.",
)

Q_Q7 = video(
    vid="C1-V253", title="Solved: Books with Equal Page Counts",
    concept="An equivalence relation defined by equal numbers of pages", pages="6",
    objective="Prove that having the same number of pages is an equivalence relation.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "A is the set of all books in a college library, and two books are related when they have the same number of pages. Show that this is an equivalence relation. Pause and try.",
         r"$R = \{(x, y) : x \text{ and } y \text{ have same number of pages}\}$"),
        ("0:30-1:05", "Reflexive: a book has the same number of pages as itself. Symmetric: if x matches y, then y matches x.",
         r"$(x, x) \in R$; $(x, y) \in R \Rightarrow (y, x) \in R$"),
        ("1:05-1:50", "Transitive: suppose x and y have equally many pages, and so do y and z. Pause: what about x and z?",
         r"$(x, y), (y, z) \in R$"),
        ("1:50-2:30", "Both x and z have as many pages as y, so they have as many as each other. So R is an equivalence relation.",
         r"$(x, z) \in R$; $R$ is an equivalence relation."),
    ],
    equations=["Equality of the two page counts"],
    examples=["Exercise 1.1 Q7"],
    pauses=[
        ("0:25", "Try it. Which property of equality of numbers will you use for the third condition?",
         "Two numbers equal to a third are equal to each other."),
        ("1:30", r"$x$ and $y$ have equally many pages, and so do $y$ and $z$. What about $x$ and $z$?", "They have equally many pages."),
    ],
    takeaway="A relation defined by an equal measurement inherits the three properties of equality.",
    minutes=2.5,
    post_check=[
        (r"In a set of boxes, is $\{(x, y) : x \text{ and } y \text{ hold the same number of balls}\}$ symmetric?", "Yes."),
        (r"In a set of books, is $\{(x, y) : x \text{ has more pages than } y\}$ reflexive?", "No."),
    ],
    summary="Uses the properties of equality of page counts to prove a relation on library books is an equivalence relation.",
)

Q_Q8 = video(
    vid="C1-V254", title="Solved: Even Differences on Five Numbers",
    concept="The relation that the modulus of a difference is even, and its two groups", pages="6",
    objective=r"Prove that $|a - b|$ even is an equivalence relation on $\{1, 2, 3, 4, 5\}$ and find its two groups.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "On the numbers one to five, relate a to b when the modulus of a minus b is even. Show it is an equivalence relation, that one, three, five are related to each other, so are two and four, and nothing crosses over. Pause and try.",
         r"$A = \{1, 2, 3, 4, 5\}$, $R = \{(a, b) : |a - b| \text{ is even}\}$; groups $\{1, 3, 5\}$ and $\{2, 4\}$."),
        ("0:35-1:20", "Reflexive: the modulus of a minus a is zero, which is even. Symmetric: swapping a and b does not change the modulus.",
         r"$|a - a| = 0$; $|b - a| = |a - b|$"),
        ("1:20-2:05", "Transitive: both moduli are even, so both differences themselves are even. Pause and write a minus c from them.",
         r"$a - b$ even and $b - c$ even; $a - c = ?$"),
        ("2:05-2:45", "A minus c is their sum, again even, so its modulus is even. R is an equivalence relation.",
         r"$a - c = (a - b) + (b - c)$ is even, so $(a, c) \in R$."),
        ("2:45-3:30", "Inside one, three, five the differences are two or four. Inside two, four the difference is two. Between an odd and an even number the difference is odd. So the groups are related inside and never across.",
         r"$|1 - 3| = 2$, $|1 - 5| = 4$, $|3 - 5| = 2$, $|2 - 4| = 2$; odd minus even is odd."),
    ],
    equations=[r"$a - c = (a - b) + (b - c)$", r"$|b - a| = |a - b|$"],
    examples=["Exercise 1.1 Q8"],
    pauses=[
        ("0:30", r"Try it. If $|a - b|$ is even, what can you say about $a - b$?", r"$a - b$ is even."),
        ("1:45", r"Write $a - c$ using $a - b$ and $b - c$.", r"$a - c = (a - b) + (b - c)$"),
    ],
    takeaway="Drop the modulus to add differences; parity then decides both the proof and the groups.",
    minutes=3.5,
    post_check=[
        (r"In $\{6, 7, 8, 9\}$ with $|a - b|$ even, which elements are related to $7$?", r"$7$ and $9$."),
        (r"Is $(10, 4)$ in $\{(a, b) : |a - b| \text{ is even}\}$?", r"Yes, since $|10 - 4| = 6$."),
    ],
    summary="Proves the even difference relation is an equivalence relation and checks the differences inside and across the odd and even groups.",
)

Q_Q9 = video(
    vid="C1-V255", title="Solved: Multiples of Four and Equality",
    concept="Two equivalence relations on the integers from 0 to 12 and the elements related to 1", pages="6",
    objective="Prove two relations are equivalence relations and find the elements related to a given element.",
    category=SOLVED,
    scenes=[
        ("0:00-0:40", "A is the set of integers from zero to twelve. Relation one: the modulus of a minus b is a multiple of four. Relation two: a equals b. Show each is an equivalence relation and find everything related to one. Pause and try.",
         r"$A = \{x \in \mathbb{Z} : 0 \le x \le 12\}$; (i) $\{(a, b) : |a - b| \text{ is a multiple of } 4\}$; (ii) $\{(a, b) : a = b\}$."),
        ("0:40-1:40", "For the first, the modulus of a minus a is zero, a multiple of four, and swapping keeps the modulus. For a chain, a minus b is four m and b minus c is four n, so a minus c is four times m plus n.",
         r"$|a - a| = 0 = 4 \cdot 0$; $|b - a| = |a - b|$; $a - c = 4(m + n)$"),
        ("1:40-2:25", "Now who is related to one? Pause and search from zero to twelve.",
         r"$\{x \in A : |x - 1| \text{ is a multiple of } 4\} = ?$"),
        ("2:25-3:10", "The modulus can be zero, four or eight, giving one, five and nine. The other two solutions, minus three and minus seven, lie outside the set.",
         r"$|x - 1| \in \{0, 4, 8\} \Rightarrow \{1, 5, 9\}$"),
        ("3:10-4:00", "For equality: a equals a, a equals b gives b equals a, and two equalities in a chain give a equals c. Only one itself is related to one.",
         r"(ii) equivalence relation; elements related to $1$: $\{1\}$."),
    ],
    equations=[r"$a - c = (a - b) + (b - c) = 4(m + n)$"],
    examples=["Exercise 1.1 Q9"],
    pauses=[
        ("0:35", r"Try it. For relation (i), why is $(a, a)$ in $R$?", r"$|a - a| = 0$ is a multiple of $4$."),
        ("2:00", r"Which integers from $0$ to $12$ differ from $1$ by a multiple of $4$?", r"$1$, $5$, $9$"),
    ],
    takeaway="The set of elements related to a given one is its equivalence class, found inside the given set only.",
    minutes=4,
    post_check=[
        (r"In $\{0, 1, 2, \ldots, 12\}$ with $|a - b|$ a multiple of $4$, which elements are related to $2$?", r"$2$, $6$, $10$"),
        (r"In $\{0, 1, 2, \ldots, 12\}$ with $|a - b|$ a multiple of $6$, which elements are related to $0$?", r"$0$, $6$, $12$"),
    ],
    summary="Proves both relations on the integers from zero to twelve are equivalence relations and lists the elements related to one in each.",
)

Q_Q10 = video(
    vid="C1-V256", title="Solved: Five Relations Built to Order",
    concept="Constructing relations with chosen properties", pages="6",
    objective="Construct examples of relations that have some of the three properties and lack others.",
    category=SOLVED,
    scenes=[
        ("0:00-0:40", "Give examples: symmetric only; transitive only; reflexive and symmetric, not transitive; reflexive and transitive, not symmetric; symmetric and transitive, not reflexive. Pause and try part one. Many answers are possible.",
         "(i) to (v) listed with their wanted and unwanted properties."),
        ("0:40-1:35", "One answer for part one: integers with a negative product. The product does not care about order. No number times itself is negative. And one, minus one followed by minus one, two asks for one, two. For part two, strictly less than on the real numbers passes along a chain but never turns back.",
         r"(i) $\{(a, b) : ab < 0\}$ in $\mathbb{Z}$: $(1, -1), (-1, 2)$ in, $(1, 2)$ out. (ii) $\{(a, b) : a < b\}$ in $\mathbb{R}$."),
        ("1:35-2:20", "Part three: on one, two, three take all self pairs and join one with two and two with three, both ways. Pause: which pair must you leave out so that transitivity fails?",
         r"(iii) $\{(1, 1), (2, 2), (3, 3), (1, 2), (2, 1), (2, 3), (3, 2)\}$"),
        ("2:20-3:10", "Leave out one, three. Part four: all self pairs together with one, three only. Nothing new is demanded by a chain, and three, one is missing. Pause for part five: which element can be left unrelated?",
         r"$(1, 3)$ absent. (iv) $\{(1, 1), (2, 2), (3, 3), (1, 3)\}$."),
        ("3:10-4:00", "Take four, five, six. Tie four and five completely together and leave six alone. It is symmetric and transitive, but six, six is missing.",
         r"(v) $\{(4, 4), (5, 5), (4, 5), (5, 4)\}$ in $\{4, 5, 6\}$."),
    ],
    equations=["Five relations written as rules or lists of pairs"],
    examples=["Exercise 1.1 Q10"],
    pauses=[
        ("0:35", "Try part (i). Think of a condition that treats both numbers alike but fails when they are equal.",
         r"Sample answer: $ab < 0$."),
        ("1:55", r"With all self pairs and $(1, 2), (2, 1), (2, 3), (3, 2)$ in $\{1, 2, 3\}$, which missing pair breaks transitivity?",
         r"$(1, 3)$, and also $(3, 1)$."),
        ("2:55", r"For part (v) on $\{4, 5, 6\}$, how can one self pair be left out without breaking symmetry or transitivity?",
         "Sample answer: relate one element to nothing at all."),
    ],
    takeaway="Force the failure first, then add only the pairs that the wanted properties demand.",
    minutes=4,
    post_check=[
        (r"Is $\{(a, b) : a > b + 1\}$ transitive in $\mathbb{R}$?", r"Yes: $a > b + 1 > c + 2 > c + 1$."),
        (r"Is $\{(p, p)\}$ reflexive in $\{p, q\}$?", r"No, $(q, q)$ is missing."),
    ],
    summary="Constructs one example for each of five combinations of properties and names the counter-example that makes each unwanted property fail.",
)

Q_Q11 = video(
    vid="C1-V257", title="Solved: Points at Equal Distance from Origin",
    concept="An equivalence relation on points whose classes are circles", pages="6",
    objective="Prove that equal distance from the origin is an equivalence relation and describe the set related to a point.",
    category=SOLVED,
    scenes=[
        ("0:00-0:40", "A is the set of points of a plane. P is related to Q when both are at the same distance from the origin. Show that this is an equivalence relation, and that the points related to a point P other than the origin form the circle through P centred at the origin. Pause and try.",
         r"$R = \{(P, Q) : \text{distance of } P \text{ from the origin equals that of } Q\}$"),
        ("0:40-1:35", "Write O for the origin. The condition is O P equals O Q. Equality gives all three properties: O P equals O P, it can be read backwards, and it passes along a chain.",
         r"$OP = OP$; $OP = OQ \Rightarrow OQ = OP$; $OP = OQ$, $OQ = OS \Rightarrow OP = OS$"),
        ("1:35-2:30", "Now fix P away from the origin and call its distance k, a positive number. A point Q is related to P exactly when O Q equals k. Pause: why do these points make up a circle, and why is P on it?",
         r"A point $P$ with segment $OP$ of length $k > 0$."),
        ("2:30-3:20", "They form the circle with centre O and radius k. Every related point is on that circle, and every point of the circle is related to P.",
         r"$\{Q \in A : OQ = OP\}$ drawn as a circle with a second point $Q$ and radius $OQ$."),
        ("3:20-4:00", "The circle passes through P itself, because O P is k. So the set of all points related to P is the circle through P with the origin as centre.",
         r"Circle through $P$, centre $O$, radius $OP$."),
    ],
    equations=[r"$OP = OQ$", "A circle with centre the origin passing through P"],
    examples=["Exercise 1.1 Q11"],
    pauses=[
        ("0:35", r"Try it. Write the condition $(P, Q) \in R$ using the distances from the origin $O$.", r"$OP = OQ$"),
        ("2:10", r"Why do the points $Q$ with $OQ = OP$ make up a circle, and why does $P$ lie on it?", r"A circle with centre $O$ is the set of points at one fixed distance from $O$; here the distance is $OP$, so $P$ is one of these points."),
    ],
    takeaway="Each class of this relation is a circle about the origin.",
    minutes=4,
    post_check=[
        (r"Are the points $(5, 12)$ and $(-13, 0)$ related under 'same distance from the origin'?", r"Yes, both distances are $13$."),
        (r"Write the equation of the set of points related to $(6, 8)$ under 'same distance from the origin'.", r"$x^2 + y^2 = 100$"),
    ],
    summary="Proves equal distance from the origin is an equivalence relation and shows that the points related to a given point form a circle.",
)

Q_Q12 = video(
    vid="C1-V258", title="Solved: Similar Triangles",
    concept="Similarity of triangles as an equivalence relation, tested on three right triangles", pages="6",
    objective="Prove similarity is an equivalence relation and decide which of three right triangles are related.",
    category=SOLVED,
    scenes=[
        ("0:00-0:40", "Triangles are related when they are similar. Show this is an equivalence relation. Then take right triangles with sides three, four, five; five, twelve, thirteen; and six, eight, ten. Which are related? Pause and try.",
         r"$R = \{(T_1, T_2) : T_1 \text{ is similar to } T_2\}$; $T_1$: $3, 4, 5$; $T_2$: $5, 12, 13$; $T_3$: $6, 8, 10$."),
        ("0:40-1:30", "Every triangle is similar to itself. Similarity can be read both ways. And triangles with equal angles to a common triangle have equal angles to each other, so similarity passes along a chain.",
         "Reflexive, symmetric, transitive: equivalence relation."),
        ("1:30-2:15", "To compare two triangles, put the sides in increasing order and form the ratios of matching sides.",
         r"$T_1$: $3, 4, 5$ under $T_3$: $6, 8, 10$."),
        ("2:15-2:45", "Pause and compute the three ratios for T one and T three.",
         "The matching sides of the two triangles joined in pairs, with three blank ratios."),
        ("2:45-3:30", "All are one half, so T one and T three are similar. Against T two the ratios three fifths, one third and five thirteenths disagree, and so do five sixths, three halves and thirteen tenths. Only T one and T three are related to each other.",
         r"$\frac{1}{2} = \frac{1}{2} = \frac{1}{2}$; $\frac{3}{5}, \frac{1}{3}, \frac{5}{13}$; $\frac{5}{6}, \frac{3}{2}, \frac{13}{10}$. $T_1$ and $T_3$ are related."),
    ],
    equations=[r"$\frac{3}{6} = \frac{4}{8} = \frac{5}{10}$"],
    examples=["Exercise 1.1 Q12"],
    pauses=[
        ("0:35", "Try it. For two triangles to be similar, what must be true of their corresponding sides?", "They must be in one common ratio."),
        ("2:30", r"What are the ratios of matching sides of $T_1$ and $T_3$?", r"All three are $\frac{1}{2}$."),
    ],
    takeaway="Similar triangles form one class; compare sides in order to see who belongs.",
    minutes=3.5,
    post_check=[
        (r"Are triangles with sides $8, 15, 17$ and $16, 30, 34$ similar?", r"Yes, all ratios are $\frac{1}{2}$."),
        (r"Are triangles with sides $3, 4, 5$ and $7, 24, 25$ similar?", "No, the ratios of matching sides differ."),
    ],
    summary="Proves similarity is an equivalence relation and compares side ratios to find that the first and third right triangles are related.",
)

Q_Q13 = video(
    vid="C1-V259", title="Solved: Polygons with Equal Sides Count",
    concept="Polygons related by number of sides and the class of a triangle", pages="6",
    objective="Prove the same number of sides relation is an equivalence relation and describe the class of a triangle.",
    category=SOLVED,
    scenes=[
        ("0:00-0:30", "Two polygons are related when they have the same number of sides. Show this is an equivalence relation, and find everything related to the right triangle with sides three, four and five. Pause and try.",
         r"$R = \{(P_1, P_2) : P_1 \text{ and } P_2 \text{ have same number of sides}\}$; $T$: sides $3, 4, 5$."),
        ("0:30-1:20", "Equality of the side counts gives everything. A polygon has as many sides as itself, the statement reads both ways, and two polygons with as many sides as a third match each other.",
         "Reflexive, symmetric, transitive: equivalence relation."),
        ("1:20-1:55", "Now the triangle T. Pause: which polygons are related to it?",
         r"$T$ drawn beside a square, a pentagon and a slim triangle."),
        ("1:55-2:30", "T has three sides, so exactly the polygons with three sides are related to it: all triangles, whatever their lengths or angles.",
         "The class of T is the set of all triangles in A."),
    ],
    equations=["Number of sides of T is 3"],
    examples=["Exercise 1.1 Q13"],
    pauses=[
        ("0:25", r"Try it. How many sides does $T$ have?", r"$3$"),
        ("1:35", "Which polygons have exactly as many sides as the triangle with sides 3, 4 and 5?", "All triangles."),
    ],
    takeaway="The class of one polygon holds all polygons with its number of sides, whatever their shape.",
    minutes=2.5,
    post_check=[
        ("Under 'same number of sides', which polygons are related to a square?", "All quadrilaterals."),
        ("Under 'same number of sides', is a regular hexagon related to an irregular hexagon?", "Yes."),
    ],
    summary="Proves the relation of equal side counts is an equivalence relation and identifies the class of a right triangle as all triangles.",
)

Q_Q14 = video(
    vid="C1-V260", title="Solved: Parallel Lines",
    concept="Parallelism as an equivalence relation and the class of one line", pages="6",
    objective="Prove parallelism is an equivalence relation and find all lines related to a given line.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "L is the set of all lines in the X Y plane, and two lines are related when they are parallel. Show this is an equivalence relation, and find all lines related to y equals two x plus four. Pause and try.",
         r"$R = \{(L_1, L_2) : L_1 \text{ is parallel to } L_2\}$; the line $y = 2x + 4$."),
        ("0:35-1:25", "We agree that a line is parallel to itself. Parallelism reads both ways. And if L one is parallel to L two, and L two to L three, then L one is parallel to L three, even when L three is L one itself, thanks to our agreement. So R is an equivalence relation.",
         r"$L_1 \parallel L_1$; $L_1 \parallel L_2 \Rightarrow L_2 \parallel L_1$; $L_1 \parallel L_2$, $L_2 \parallel L_3 \Rightarrow L_1 \parallel L_3$"),
        ("1:25-2:15", "For the class of our line, ask what parallel lines share. Pause and read off the slope of y equals two x plus four.",
         r"$y = 2x + 4$ drawn on axes."),
        ("2:15-2:45", "Its slope is two. Pause and write the equation of every line parallel to it.",
         r"Slope $2$; $y = ?$"),
        ("2:45-3:30", "Every such line is y equals two x plus c, with c any real number, and c equal to four gives the line itself.",
         r"Lines related to $y = 2x + 4$: $y = 2x + c$, $c \in \mathbb{R}$, shown with $y = 2x$ and $y = 2x - 3$."),
    ],
    equations=[r"$y = 2x + c$, $c \in \mathbb{R}$", "A family of parallel lines of slope 2"],
    examples=["Exercise 1.1 Q14"],
    pauses=[
        ("0:30", "Try it first. To prove that this relation is reflexive, what must we agree about a single line?", "That every line is parallel to itself."),
        ("1:45", r"What is the slope of the line $y = 2x + 4$?", r"$2$"),
        ("2:30", r"Write the equation of every line parallel to $y = 2x + 4$.", r"$y = 2x + c$, $c \in \mathbb{R}$"),
    ],
    takeaway="A class of parallel lines is the family of all lines with one slope.",
    minutes=3.5,
    post_check=[
        (r"Which of $y = 2x - 9$ and $y = -2x + 4$ is related to $y = 2x + 4$ under parallelism?", r"$y = 2x - 9$"),
        (r"Describe all lines related to $y = -3x + 1$ under parallelism.", r"$y = -3x + c$, $c \in \mathbb{R}$"),
    ],
    summary="Proves parallelism is an equivalence relation and describes the lines related to a given line as all lines of the same slope.",
)

Q_Q15 = video(
    vid="C1-V261", title="Solved: Choosing the Properties",
    concept="Testing a seven pair relation on four numbers", pages="7",
    objective="Decide which properties a listed relation has and select the matching statement.",
    category=SOLVED,
    scenes=[
        ("0:00-0:40", "On one to four we have seven pairs. Which statement is right: reflexive and symmetric, not transitive; reflexive and transitive, not symmetric; symmetric and transitive, not reflexive; or an equivalence relation? Pause and test.",
         r"$R = \{(1, 2), (2, 2), (1, 1), (4, 4), (1, 3), (3, 3), (3, 2)\}$ with options (A) to (D)."),
        ("0:40-1:15", "Reflexive first. One one, two two, three three and four four are all present.",
         r"$(1, 1), (2, 2), (3, 3), (4, 4) \in R$"),
        ("1:15-2:05", "For symmetry look at the pairs with different entries. Pause and find one whose reverse is missing.",
         r"$(1, 2)$, $(1, 3)$, $(3, 2)$"),
        ("2:05-3:00", "One, two is there and two, one is not, so it is not symmetric. For transitivity the chain one, three then three, two asks for one, two, which is present. Chains with self pairs bring back a pair already there. So the answer is B.",
         r"$(2, 1) \notin R$; $(1, 3), (3, 2) \Rightarrow (1, 2) \in R$. Answer: (B)."),
    ],
    equations=[r"$(1, 3), (3, 2) \Rightarrow (1, 2)$"],
    examples=["Exercise 1.1 Q15"],
    pauses=[
        ("0:35", r"Try it. Which four pairs must you find to decide reflexivity?", r"$(1, 1)$, $(2, 2)$, $(3, 3)$, $(4, 4)$"),
        ("1:40", r"Among $(1, 2)$, $(1, 3)$, $(3, 2)$, find a pair whose reverse is not in $R$.", r"For example $(1, 2)$, since $(2, 1)$ is missing."),
    ],
    takeaway="Check self pairs, then reverses, then only the chains made of pairs with different entries.",
    minutes=3,
    post_check=[
        (r"Is $\{(1, 1), (2, 2), (3, 3), (2, 1), (3, 1)\}$ symmetric in $\{1, 2, 3\}$?", "No."),
        (r"Is $\{(1, 1), (2, 2), (3, 3), (2, 1), (3, 1)\}$ transitive in $\{1, 2, 3\}$?", "Yes."),
    ],
    summary="Checks a seven pair relation for the three properties and selects the statement that matches.",
)

Q_Q16 = video(
    vid="C1-V262", title="Solved: Which Pair Belongs",
    concept="Membership in a relation given by two conditions", pages="7",
    objective="Decide whether an ordered pair belongs to a relation defined by two conditions.",
    category=SOLVED,
    scenes=[
        ("0:00-0:35", "On the natural numbers, a is related to b when a equals b minus two and b is greater than six. Which pair is in R: two four, three eight, six eight, or eight seven? Pause and try.",
         r"$R = \{(a, b) : a = b - 2, b > 6\}$ in $\mathbb{N}$; (A) $(2, 4)$ (B) $(3, 8)$ (C) $(6, 8)$ (D) $(8, 7)$"),
        ("0:35-1:15", "A pair must pass both conditions. Two, four satisfies the equation, but four is not greater than six.",
         r"(A) $2 = 4 - 2$ but $4 > 6$ is false."),
        ("1:15-1:45", "Three, eight has b greater than six, but three is not eight minus two. Pause and test six, eight.",
         r"(B) $3 \ne 8 - 2$. (C) $(6, 8)$: ?"),
        ("1:45-2:30", "Six is eight minus two and eight is greater than six, so C is correct. For eight, seven, eight is not seven minus two.",
         r"(C) $6 = 8 - 2$ and $8 > 6$. (D) $8 \ne 7 - 2$. Answer: (C)."),
    ],
    equations=[r"$a = b - 2$, $b > 6$"],
    examples=["Exercise 1.1 Q16"],
    pauses=[
        ("0:30", r"Try it. Which of the four pairs satisfy the equation $a = b - 2$?", r"$(2, 4)$ and $(6, 8)$."),
        ("1:30", r"Does $(6, 8)$ meet both conditions?", "Yes."),
    ],
    takeaway="A pair belongs only when every condition of the set builder form holds.",
    minutes=2.5,
    post_check=[
        (r"Does $(10, 12)$ belong to $\{(a, b) : a = b - 2, b > 6\}$?", "Yes."),
        (r"Does $(4, 6)$ belong to $\{(a, b) : a = b - 2, b > 6\}$?", r"No, since $6 > 6$ is false."),
    ],
    summary="Tests four ordered pairs against the two conditions of a relation on the natural numbers.",
)

# ------------------------------------------------------------------ solution figures
D_Q11 = diagram(
    title="Points related to P lie on one circle",
    description=r"Coordinate axes with origin $O$, the circle with centre $O$ through a point $P$, another point $Q$ on the circle, and the equal radii $OP$ and $OQ$.",
    spec="White background. Draw x and y axes in ink #2B2B2B with equal units and no numbers, labelled 'x' and 'y', the origin marked with a dot and the letter 'O'. Draw a circle of radius 5 units centred at the origin in green #009E73. Mark a solid dot P on it in the first quadrant at the position (3, 4) and a solid dot Q on it in the third quadrant at the position (−4, −3). Join O to P with a blue #0072B2 segment and O to Q with an orange #E69F00 segment. Put one small equal length tick on each of the two segments.",
    alt="A circle centred at the origin with two points on it joined to the centre by equal radii.",
    checks=["P and Q are both on the circle", "The centre of the circle is the origin", "OP and OQ have the same length and carry the same tick",
            "No coordinates are printed"],
    labels=["x", "y", "O", "P", "Q"],
    must_not_show=["numbers on the axes or coordinates of the points", "any sentence of the proof"],
    reason="The set of related points is a geometric locus that the solution identifies as a circle.",
    reason_codes=["SPATIAL_GEOMETRY"],
    diagram_type="geometry_figure",
)

D_Q14 = diagram(
    title="Lines parallel to a given line",
    description=r"Coordinate axes with the line $y = 2x + 4$ and two other lines of the same slope, $y = 2x$ and $y = 2x - 3$.",
    spec="White background. Draw x and y axes in ink #2B2B2B with equal units, x from −4 to 4 and y from −6 to 8, labelled 'x' and 'y', origin 'O'. Draw the line y = 2x + 4 in blue #0072B2 from (−4, −4) to (2, 8), with dots at (0, 4) and (−2, 0) and the tick labels '4' on the y axis and '−2' on the x axis. Draw the lines y = 2x, from (−3, −6) to (4, 8), and y = 2x − 3, from (−1.5, −6) to (4, 5), in green #009E73. Label each line near its upper end with its equation.",
    alt="Three parallel lines of slope two on coordinate axes, one of them the given line.",
    checks=["The three lines are parallel", "y = 2x + 4 passes through (0, 4) and (−2, 0)", "y = 2x passes through the origin",
            "y = 2x − 3 passes through (0, −3)"],
    labels=["x", "y", "O", "4", "−2", "y = 2x + 4", "y = 2x", "y = 2x − 3"],
    must_not_show=["any line of a different slope"],
    reason="A picture of the family of parallel lines helps to read the answer set.",
    reason_codes=["SPATIAL_GEOMETRY"],
    diagram_type="geometry_figure",
)

# ------------------------------------------------------------------ questions
QUESTIONS = [
    q(qid="eg5", kind="example", page=3, level="easy", video=Q_EG5,
      question=r"Show that the relation $R$ in the set $\mathbb{Z}$ of integers given by" "\n"
               r"$R = \{(a, b) : 2 \text{ divides } a - b\}$" "\n"
               "is an equivalence relation.",
      steps=[r"Reflexive: $2$ divides $a - a = 0$ for all $a \in \mathbb{Z}$. So $(a, a) \in R$.",
             r"Symmetric: if $(a, b) \in R$, then $2$ divides $a - b$. Therefore $2$ divides $b - a = -(a - b)$. Hence $(b, a) \in R$.",
             r"Transitive: if $(a, b) \in R$ and $(b, c) \in R$, then $a - b$ and $b - c$ are divisible by $2$.",
             r"Now $a - c = (a - b) + (b - c)$ is even, because a sum of two even integers is even: $2m + 2n = 2(m + n)$. So $a - c$ is divisible by $2$ and $(a, c) \in R$."],
      answer=r"$R$ is reflexive, symmetric and transitive, so it is an equivalence relation in $\mathbb{Z}$.",
      verify=["(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (True, True, True))(range(-7, 8), {(i, j) for i in range(-7, 8) for j in range(-7, 8) if (i - j) % 2 == 0})"]),
    q(qid="eg6", kind="example", page=4, level="easy", video=Q_EG6,
      question=r"Let $R$ be the relation defined in the set $A = \{1, 2, 3, 4, 5, 6, 7\}$ by $R = \{(a, b) : \text{both } a \text{ and } b \text{ are either odd or even}\}$. Show that $R$ is an equivalence relation. Further, show that all the elements of the subset $\{1, 3, 5, 7\}$ are related to each other and all the elements of the subset $\{2, 4, 6\}$ are related to each other, but no element of the subset $\{1, 3, 5, 7\}$ is related to any element of the subset $\{2, 4, 6\}$.",
      steps=[r"Reflexive: for any $a \in A$, both $a$ and $a$ are either odd or even. So $(a, a) \in R$.",
             r"Symmetric: $(a, b) \in R \Rightarrow$ both $a$ and $b$ are either odd or even $\Rightarrow (b, a) \in R$.",
             r"Transitive: $(a, b) \in R$ and $(b, c) \in R \Rightarrow$ all of $a, b, c$ are odd or all are even $\Rightarrow (a, c) \in R$. Hence $R$ is an equivalence relation.",
             r"All elements of $\{1, 3, 5, 7\}$ are odd, so they are related to each other. All elements of $\{2, 4, 6\}$ are even, so they are related to each other.",
             r"No element of $\{1, 3, 5, 7\}$ is related to any element of $\{2, 4, 6\}$, because the first are odd and the second are even."],
      answer=r"$R$ is an equivalence relation; the odd elements are all related, the even elements are all related, and no odd element is related to an even one.",
      verify=["(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (True, True, True))(range(1, 8), {(i, j) for i in range(1, 8) for j in range(1, 8) if i % 2 == j % 2})",
              "not any(i % 2 == j % 2 for i in [1, 3, 5, 7] for j in [2, 4, 6])"]),

    q(qid="ex1.1.q7", kind="exercise", page=6, level="easy", assign="c", video=Q_Q7,
      question=r"Show that the relation $R$ in the set $A$ of all the books in a library of a college, given by $R = \{(x, y) : x \text{ and } y \text{ have same number of pages}\}$ is an equivalence relation.",
      steps=[r"Reflexive: every book $x$ has the same number of pages as itself, so $(x, x) \in R$.",
             r"Symmetric: if $(x, y) \in R$, then $x$ and $y$ have the same number of pages, so $y$ and $x$ do too. Hence $(y, x) \in R$.",
             r"Transitive: if $(x, y) \in R$ and $(y, z) \in R$, then $x$ and $z$ each have the same number of pages as $y$. So $x$ and $z$ have the same number of pages and $(x, z) \in R$."],
      answer=r"$R$ is reflexive, symmetric and transitive, so it is an equivalence relation."),
    q(qid="ex1.1.q8", kind="exercise", page=6, level="medium", assign="b", video=Q_Q8,
      question=r"Show that the relation $R$ in the set $A = \{1, 2, 3, 4, 5\}$ given by $R = \{(a, b) : |a - b| \text{ is even}\}$, is an equivalence relation. Show that all the elements of $\{1, 3, 5\}$ are related to each other and all the elements of $\{2, 4\}$ are related to each other. But no element of $\{1, 3, 5\}$ is related to any element of $\{2, 4\}$.",
      hints=[r"What can you say about $a - b$ itself when $|a - b|$ is even?",
             r"For transitivity, write $a - c$ using $a - b$ and $b - c$.",
             "For the two groups, look at the parity of the numbers in each, and of a difference taken across the groups."],
      steps=[r"Reflexive: $|a - a| = 0$ is even, so $(a, a) \in R$ for every $a \in A$.",
             r"Symmetric: $|b - a| = |a - b|$. So if $|a - b|$ is even, $|b - a|$ is even, and $(a, b) \in R \Rightarrow (b, a) \in R$.",
             r"Transitive: let $(a, b), (b, c) \in R$. Then $a - b$ and $b - c$ are even. So $a - c = (a - b) + (b - c)$ is even, and $|a - c|$ is even. Hence $(a, c) \in R$.",
             r"So $R$ is an equivalence relation.",
             r"The elements of $\{1, 3, 5\}$ are all odd, so the difference of any two is even: they are related to each other. The elements of $\{2, 4\}$ are both even, so $|2 - 4| = 2$ is even and they are related.",
             r"The difference of an odd and an even number is odd. So no element of $\{1, 3, 5\}$ is related to any element of $\{2, 4\}$."],
      answer=r"$R$ is an equivalence relation; $\{1, 3, 5\}$ and $\{2, 4\}$ are related within themselves and not across.",
      errors=[(r"$|a - c| = |a - b| + |b - c|$, a sum of even numbers", r"This equality is false in general, for example with $a = 1$, $b = 5$, $c = 3$. Remove the modulus before adding the differences."),
              ("Checking only the odd numbers and concluding that the relation is an equivalence relation", "The three properties must be argued for every element of the set, including mixed choices.")],
      verify=["(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (True, True, True))(range(1, 6), {(i, j) for i in range(1, 6) for j in range(1, 6) if abs(i - j) % 2 == 0})",
              "all(abs(i - j) % 2 == 0 for i in [1, 3, 5] for j in [1, 3, 5]) and abs(2 - 4) % 2 == 0",
              "not any(abs(i - j) % 2 == 0 for i in [1, 3, 5] for j in [2, 4])"]),
    q(qid="ex1.1.q9", kind="exercise", page=6, level="medium", assign="a", video=Q_Q9,
      question=r"Show that each of the relation $R$ in the set $A = \{x \in \mathbb{Z} : 0 \le x \le 12\}$, given by" "\n"
               r"(i) $R = \{(a, b) : |a - b| \text{ is a multiple of } 4\}$" "\n"
               r"(ii) $R = \{(a, b) : a = b\}$" "\n"
               r"is an equivalence relation. Find the set of all elements related to $1$ in each case.",
      steps=[r"(i) Reflexive: $|a - a| = 0$ is a multiple of $4$. Symmetric: $|b - a| = |a - b|$.",
             r"Transitive: if $|a - b|$ and $|b - c|$ are multiples of $4$, then $a - b = 4m$ and $b - c = 4n$ for integers $m, n$. So $a - c = 4(m + n)$ and $|a - c|$ is a multiple of $4$. Hence $R$ is an equivalence relation.",
             r"Elements related to $1$: we need $x \in A$ with $|x - 1|$ a multiple of $4$. Since $0 \le x \le 12$, we have $|x - 1| \le 11$, so $|x - 1| = 0, 4$ or $8$. The values $x = -3$ and $x = -7$ are not in $A$, which leaves $x = 1, 5, 9$.",
             r"(ii) Reflexive: $a = a$. Symmetric: $a = b \Rightarrow b = a$. Transitive: $a = b$ and $b = c \Rightarrow a = c$. So $R$ is an equivalence relation.",
             r"The only element equal to $1$ is $1$."],
      answer="Both relations are equivalence relations. The set of elements related to $1$ is\n"
             r"(i) $\{1, 5, 9\}$" "\n"
             r"(ii) $\{1\}$",
      verify=["(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (True, True, True))(range(13), {(i, j) for i in range(13) for j in range(13) if abs(i - j) % 4 == 0})",
              "(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (True, True, True))(range(13), {(i, i) for i in range(13)})",
              "sorted(j for j in range(13) if abs(j - 1) % 4 == 0) == [1, 5, 9]",
              "[j for j in range(13) if j == 1] == [1]"]),
    q(qid="ex1.1.q10", kind="exercise", page=6, level="hard", assign="b", video=Q_Q10,
      question="Give an example of a relation. Which is\n"
               "(i) Symmetric but neither reflexive nor transitive.\n"
               "(ii) Transitive but neither reflexive nor symmetric.\n"
               "(iii) Reflexive and symmetric but not transitive.\n"
               "(iv) Reflexive and transitive but not symmetric.\n"
               "(v) Symmetric and transitive but not reflexive.",
      hints=["A set of three numbers is large enough for a list of pairs; simple conditions on numbers work as well.",
             "Decide first which missing pair will make the unwanted property fail.",
             "Then add only the pairs that the wanted properties demand, and test each property once more."],
      steps=[r"There are many correct answers. Here is one for each part.",
             r"(i) $R = \{(a, b) : ab < 0\}$ in $\mathbb{Z}$. Symmetric since $ab = ba$. Not reflexive: $1 \cdot 1 > 0$. Not transitive: $(1, -1), (-1, 2) \in R$ but $(1, 2) \notin R$.",
             r"(ii) $R = \{(a, b) : a < b\}$ in $\mathbb{R}$. Transitive since $a < b < c$ gives $a < c$. Not reflexive: $1 < 1$ is false. Not symmetric: $(1, 2) \in R$ but $(2, 1) \notin R$.",
             r"(iii) In $\{1, 2, 3\}$, $R = \{(1, 1), (2, 2), (3, 3), (1, 2), (2, 1), (2, 3), (3, 2)\}$. Reflexive and symmetric. Not transitive: $(1, 2), (2, 3) \in R$ but $(1, 3) \notin R$.",
             r"(iv) In $\{1, 2, 3\}$, $R = \{(1, 1), (2, 2), (3, 3), (1, 3)\}$. Reflexive; transitive, since a chain with $(1, 3)$ uses a pair $(a, a)$ and gives $(1, 3)$ again. Not symmetric: $(3, 1) \notin R$.",
             r"(v) In $\{4, 5, 6\}$, $R = \{(4, 4), (5, 5), (4, 5), (5, 4)\}$. Symmetric and transitive. Not reflexive: $(6, 6) \notin R$."],
      answer="Sample answers:\n"
             r"(i) $ab < 0$ in $\mathbb{Z}$" "\n"
             r"(ii) $a < b$ in $\mathbb{R}$" "\n"
             r"(iii) $\{(1, 1), (2, 2), (3, 3), (1, 2), (2, 1), (2, 3), (3, 2)\}$ in $\{1, 2, 3\}$" "\n"
             r"(iv) $\{(1, 1), (2, 2), (3, 3), (1, 3)\}$ in $\{1, 2, 3\}$" "\n"
             r"(v) $\{(4, 4), (5, 5), (4, 5), (5, 4)\}$ in $\{4, 5, 6\}$",
      errors=[("For (v), using only two pairs that are reverses of each other", "Following one of these pairs with the other demands self pairs. Add what the chains demand, and let some other element stay out."),
              ("For (iii), choosing the universal relation", "The universal relation is transitive. You need one chain whose direct pair is missing."),
              ("Writing a relation without saying why the other properties fail", "Each unwanted property needs a named counter-example.")],
      verify=["(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (False, True, False))(range(-5, 6), {(i, j) for i in range(-5, 6) for j in range(-5, 6) if i*j < 0})",
              "(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (False, False, True))(range(-5, 6), {(i, j) for i in range(-5, 6) for j in range(-5, 6) if i < j})",
              "(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (True, True, False))([1, 2, 3], {(1, 1), (2, 2), (3, 3), (1, 2), (2, 1), (2, 3), (3, 2)})",
              "(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (True, False, True))([1, 2, 3], {(1, 1), (2, 2), (3, 3), (1, 3)})",
              "(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (False, True, True))([4, 5, 6], {(4, 4), (5, 5), (4, 5), (5, 4)})"]),
    q(qid="ex1.1.q11", kind="exercise", page=6, level="medium", assign="a", video=Q_Q11, s_diagram=D_Q11,
      question=r"Show that the relation $R$ in the set $A$ of points in a plane given by $R = \{(P, Q) : \text{distance of the point } P \text{ from the origin is same as the distance of the point } Q \text{ from the origin}\}$, is an equivalence relation. Further, show that the set of all points related to a point $P \ne (0, 0)$ is the circle passing through $P$ with origin as centre.",
      steps=[r"Let $O$ be the origin. Then $(P, Q) \in R$ exactly when $OP = OQ$.",
             r"Reflexive: $OP = OP$, so $(P, P) \in R$.",
             r"Symmetric: $OP = OQ \Rightarrow OQ = OP$, so $(P, Q) \in R \Rightarrow (Q, P) \in R$.",
             r"Transitive: if $(P, Q), (Q, S) \in R$, then $OP = OQ$ and $OQ = OS$, so $OP = OS$ and $(P, S) \in R$. Hence $R$ is an equivalence relation.",
             r"Now let $P \ne (0, 0)$ and $k = OP > 0$. The points related to $P$ are all $Q$ with $OQ = k$.",
             r"These are exactly the points of the circle with centre $O$ and radius $k$. Since $OP = k$, this circle passes through $P$."],
      answer=r"$R$ is an equivalence relation, and the set of all points related to $P \ne (0, 0)$ is the circle with centre at the origin passing through $P$.",
      verify=["sqrt(3**2 + 4**2) == sqrt((-4)**2 + (-3)**2) == 5"]),
    q(qid="ex1.1.q12", kind="exercise", page=6, level="medium", assign="b", video=Q_Q12,
      question=r"Show that the relation $R$ defined in the set $A$ of all triangles as $R = \{(T_1, T_2) : T_1 \text{ is similar to } T_2\}$, is equivalence relation. Consider three right angle triangles $T_1$ with sides $3, 4, 5$, $T_2$ with sides $5, 12, 13$ and $T_3$ with sides $6, 8, 10$. Which triangles among $T_1$, $T_2$ and $T_3$ are related?",
      hints=["For the three properties, think about the equal angles of similar triangles.",
             "Arrange the sides of each triangle from the shortest to the longest.",
             "Form the ratios of corresponding sides for each pair of triangles and compare them."],
      steps=[r"Reflexive: every triangle is similar to itself, so $(T_1, T_1) \in R$ for every triangle $T_1$.",
             r"Symmetric: if $T_1$ is similar to $T_2$, then $T_2$ is similar to $T_1$.",
             r"Transitive: if $T_1$ is similar to $T_2$ and $T_2$ is similar to $T_3$, their corresponding angles are equal in turn, so $T_1$ is similar to $T_3$. Hence $R$ is an equivalence relation.",
             r"Two triangles are similar when their corresponding sides are proportional. For $T_1$ and $T_3$: $\frac{3}{6} = \frac{4}{8} = \frac{5}{10} = \frac{1}{2}$. So they are similar.",
             r"For $T_1$ and $T_2$: $\frac{3}{5}$, $\frac{4}{12}$ and $\frac{5}{13}$ are not equal. For $T_2$ and $T_3$: $\frac{5}{6}$, $\frac{12}{8}$ and $\frac{13}{10}$ are not equal."],
      answer=r"$R$ is an equivalence relation. $T_1$ and $T_3$ are related to each other; $T_2$ is related to neither of them. (Each triangle is also related to itself.)",
      errors=[("All three are related because all are right triangles", "One equal angle is not enough for similarity. The other angles, or the ratios of matching sides, must agree as well."),
              (r"$T_1$ and $T_3$ are not related because their sides differ", "Similar triangles may differ in size. Their matching sides need only be in one common ratio.")],
      verify=["[R(3, 6), R(4, 8), R(5, 10)] == [R(1, 2)]*3", "len({R(3, 5), R(4, 12), R(5, 13)}) == 3",
              "len({R(5, 6), R(12, 8), R(13, 10)}) == 3", "3**2 + 4**2 == 5**2 and 5**2 + 12**2 == 13**2 and 6**2 + 8**2 == 10**2"]),
    q(qid="ex1.1.q13", kind="exercise", page=6, level="easy", assign="c", video=Q_Q13,
      question=r"Show that the relation $R$ defined in the set $A$ of all polygons as $R = \{(P_1, P_2) : P_1 \text{ and } P_2 \text{ have same number of sides}\}$, is an equivalence relation. What is the set of all elements in $A$ related to the right angle triangle $T$ with sides $3, 4$ and $5$?",
      steps=[r"Reflexive: a polygon $P_1$ has the same number of sides as itself, so $(P_1, P_1) \in R$.",
             r"Symmetric: if $P_1$ and $P_2$ have the same number of sides, so do $P_2$ and $P_1$.",
             r"Transitive: if $P_1$ and $P_2$ have the same number of sides, and $P_2$ and $P_3$ too, then $P_1$ and $P_3$ have the same number of sides. So $R$ is an equivalence relation.",
             r"$T$ has $3$ sides. A polygon is related to $T$ exactly when it has $3$ sides."],
      answer=r"$R$ is an equivalence relation, and the set of all elements of $A$ related to $T$ is the set of all triangles."),
    q(qid="ex1.1.q14", kind="exercise", page=6, level="medium", assign="b", video=Q_Q14, s_diagram=D_Q14,
      question=r"Let $L$ be the set of all lines in $XY$ plane and $R$ be the relation in $L$ defined as $R = \{(L_1, L_2) : L_1 \text{ is parallel to } L_2\}$. Show that $R$ is an equivalence relation. Find the set of all lines related to the line $y = 2x + 4$.",
      hints=["Agree first on whether a line is parallel to itself. Which property needs this?",
             "What number stays the same for all lines parallel to a given line that is not vertical?",
             "Write the general equation of a line with that slope, leaving the intercept free."],
      steps=[r"We take every line to be parallel to itself. Reflexive: $(L_1, L_1) \in R$ for every $L_1 \in L$.",
             r"Symmetric: if $L_1$ is parallel to $L_2$, then $L_2$ is parallel to $L_1$.",
             r"Transitive: if $L_1$ is parallel to $L_2$ and $L_2$ is parallel to $L_3$, then $L_1$ is parallel to $L_3$ (if $L_3$ is the line $L_1$ itself, this is our agreement). Hence $R$ is an equivalence relation.",
             r"The line $y = 2x + 4$ has slope $2$. A line is parallel to it (or coincides with it) exactly when its slope is $2$.",
             r"So the related lines are $y = 2x + c$, where $c$ is any real number; for example $y = 2x$ and $y = 2x - 3$, and $c = 4$ gives the line itself."],
      answer=r"$R$ is an equivalence relation. The set of all lines related to $y = 2x + 4$ is the set of lines $y = 2x + c$, $c \in \mathbb{R}$.",
      errors=[(r"The lines $y = 2x + c$ with $c \ne 4$", r"The relation is reflexive, so the line $y = 2x + 4$ is related to itself and must be included."),
              (r"The lines $y = mx + 4$ for any $m$", "Lines with different slopes through one point of the y axis cross there. Parallel lines share the slope, not the intercept.")],
      verify=["all(diff(2*x + h, x) == 2 for h in range(-5, 6))", "(2*x + 4).subs(x, -2) == 0"]),
    q(qid="ex1.1.q15", kind="exercise", page=7, level="easy", assign="c", video=Q_Q15,
      question=r"Let $R$ be the relation in the set $\{1, 2, 3, 4\}$ given by $R = \{(1, 2), (2, 2), (1, 1), (4, 4), (1, 3), (3, 3), (3, 2)\}$. Choose the correct answer." "\n"
               r"(A) $R$ is reflexive and symmetric but not transitive." "\n"
               r"(B) $R$ is reflexive and transitive but not symmetric." "\n"
               r"(C) $R$ is symmetric and transitive but not reflexive." "\n"
               r"(D) $R$ is an equivalence relation.",
      steps=[r"Reflexive: $(1, 1)$, $(2, 2)$, $(3, 3)$, $(4, 4)$ are in $R$.",
             r"Not symmetric: $(1, 2) \in R$ but $(2, 1) \notin R$.",
             r"Transitive: the chain $(1, 3), (3, 2)$ needs $(1, 2)$, which is present. Every other chain uses a pair $(a, a)$ and only asks for a pair already in $R$."],
      answer=r"(B) $R$ is reflexive and transitive but not symmetric.",
      verify=["(lambda A, Q: (all((i, i) in Q for i in A), all((j, i) in Q for i, j in Q), all((i, k) in Q for i, j in Q for h, k in Q if j == h)) == (True, False, True))([1, 2, 3, 4], {(1, 2), (2, 2), (1, 1), (4, 4), (1, 3), (3, 3), (3, 2)})"]),
    q(qid="ex1.1.q16", kind="exercise", page=7, level="easy", assign="c", video=Q_Q16,
      question=r"Let $R$ be the relation in the set $\mathbb{N}$ given by $R = \{(a, b) : a = b - 2, b > 6\}$. Choose the correct answer." "\n"
               r"(A) $(2, 4) \in R$" "\n"
               r"(B) $(3, 8) \in R$" "\n"
               r"(C) $(6, 8) \in R$" "\n"
               r"(D) $(8, 7) \in R$",
      steps=[r"A pair $(a, b)$ lies in $R$ only if $a = b - 2$ and $b > 6$.",
             r"(A) $b = 4$ is not greater than $6$. (B) $8 - 2 = 6 \ne 3$. (D) $7 - 2 = 5 \ne 8$.",
             r"(C) $6 = 8 - 2$ and $8 > 6$. So $(6, 8) \in R$."],
      answer=r"(C) $(6, 8) \in R$",
      verify=["[(i, j) for i, j in [(2, 4), (3, 8), (6, 8), (8, 7)] if i == j - 2 and j > 6] == [(6, 8)]"]),
]

# ------------------------------------------------------------------ topics
TOPICS = [
    topic(
        name="Proving a Relation Is an Equivalence Relation", sections=["1.2"],
        objective="Prove that a relation defined by a rule is reflexive, symmetric and transitive.",
        summary="The method of a three part proof, worked on a relation between non-zero integers.",
        concepts=[
            concept(
                name="A Proof in Three Parts", role="derive", pages="3", videos=[V201], diagrams=[I_METHOD],
                objective="Prove that a relation given by a rule is an equivalence relation using arbitrary elements.", bloom="Apply",
                key_terms=["proof", "arbitrary element", "counter-example"],
                blocks=[
                    ("text", "To prove that a relation is an equivalence relation you give three general arguments, one for each property. Take arbitrary elements, use the condition, and arrive at the pair you need."),
                    ("explore", r"Let $A$ be the set of all non-zero integers and $R = \{(a, b) : ab > 0\}$. Test a few pairs first: is $(2, 7)$ in $R$? Is $(-3, -8)$? Is $(4, -1)$?"),
                    ("predict", r"Which of the three properties do you expect $R$ to have? Decide and give a one line reason for each. Check: it has all three, as the proof below shows."),
                    ("proof", r"Reflexive. Take any $a \in A$. Since $a \ne 0$, we have $a \cdot a = a^2 > 0$. So $(a, a) \in R$."),
                    ("proof", r"Symmetric. Let $(a, b) \in R$. Then $ab > 0$. Since $ba = ab$, we get $ba > 0$. So $(b, a) \in R$."),
                    ("proof", r"Transitive. Let $(a, b) \in R$ and $(b, c) \in R$. Then $ab > 0$ and $bc > 0$. Multiplying, $(ab)(bc) = ac\,b^2 > 0$. Since $b^2 > 0$, it follows that $ac > 0$. So $(a, c) \in R$."),
                    ("text", r"Hence $R$ is an equivalence relation in $A$."),
                    ("watch_for", r"Why did we leave out $0$? The pair $(0, 0)$ would need $0 > 0$, which is false. The set on which a relation is defined is part of the question."),
                    ("teaching_example", r"Partly worked. In $\mathbb{R}$ let $S = \{(x, y) : x - y \text{ is a rational number}\}$." "\n"
                                         r"Step 1: reflexive, because $x - x =$ ____, which is rational." "\n"
                                         r"Step 2: symmetric, because if $x - y = r$ is rational, then $y - x =$ ____." "\n"
                                         r"Step 3: transitive, because $x - z = (x - y) + w$, a sum of two rational numbers when $w =$ ____." "\n"
                                         "Step 4: so the relation is ____.\n"
                                         r"Check: $0$; $-r$, which is rational; $w = y - z$; an equivalence relation."),
                    ("note", "Examples never prove a property for all elements. They only help you to guess. A single counter-example, however, does disprove a property."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg5"], summary="Proving that divisibility of a difference by two gives an equivalence relation."),
    topic(
        name="Equivalence Classes", sections=["1.2"],
        objective="Describe the equivalence classes of an equivalence relation and explain how they divide the set.",
        summary="The even and odd integers lead to equivalence classes, and every equivalence relation divides its set into such classes.",
        concepts=[
            concept(
                name="Even and Odd Integers Apart", role="explore", pages="4", videos=[V202], diagrams=[I_PARITY],
                objective="Observe how the relation of divisibility of a difference by two separates the integers.", bloom="Analyse",
                refs=["Illustration: even and odd integers"], key_terms=["even integers", "odd integers", "disjoint"],
                blocks=[
                    ("text", r"You have seen that $R = \{(a, b) : 2 \text{ divides } a - b\}$ is an equivalence relation in $\mathbb{Z}$. Now ask a new question: which integers are related to which?"),
                    ("explore", r"Start from $0$. Test the pairs $(0, \pm 2)$, $(0, \pm 4)$, $(0, \pm 1)$ and $(0, \pm 3)$. Which of them belong to $R$? Then repeat the test starting from $1$."),
                    ("predict", r"Can any odd integer be related to $0$? Can any even integer be related to $1$? Decide and give a reason. Check: no in both cases, since the difference of an odd integer and an even integer is odd, and $2$ does not divide an odd integer."),
                    ("text", r"All even integers are related to $0$, as $(0, \pm 2)$, $(0, \pm 4)$ and so on lie in $R$, and no odd integer is related to $0$. Similarly, all odd integers are related to $1$ and no even integer is related to $1$."),
                    ("property", r"Therefore the set $E$ of all even integers and the set $O$ of all odd integers are subsets of $\mathbb{Z}$ satisfying:" "\n"
                                 r"(i) All elements of $E$ are related to each other and all elements of $O$ are related to each other." "\n"
                                 r"(ii) No element of $E$ is related to any element of $O$, and vice versa." "\n"
                                 r"(iii) $E$ and $O$ are disjoint and $\mathbb{Z} = E \cup O$."),
                    ("derivation", r"Reason: $2m - 2n = 2(m - n)$ and $(2m + 1) - (2n + 1) = 2(m - n)$ are divisible by $2$, while $2m - (2n + 1) = 2(m - n) - 1$ is not."),
                ],
            ),
            concept(
                name="The Class of an Element", role="formalise", pages="4", videos=[V203], diagrams=[I_CLASSES],
                objective="Define the equivalence class of an element and find it for a given relation.", bloom="Understand",
                refs=["D: equivalence class"], key_terms=["equivalence class"],
                blocks=[
                    ("definition", r"Let $R$ be an equivalence relation in a set $X$ and let $a \in X$. The equivalence class $[a]$ containing $a$ is the subset of $X$ made up of all elements $b$ related to $a$."),
                    ("formula", r"$[a] = \{b \in X : b\,R\,a\}$" "\n"
                                r"Because $R$ is symmetric, $b\,R\,a$ and $a\,R\,b$ say the same thing."),
                    ("text", r"For the relation $2$ divides $a - b$, the subset $E$ of even integers is the equivalence class containing zero, denoted $[0]$. Similarly, $O$ is the equivalence class containing $1$, denoted $[1]$."),
                    ("property", r"$[0] \ne [1]$, and $[0] = [2r]$ and $[1] = [2r + 1]$ for every $r \in \mathbb{Z}$."),
                    ("derivation", r"An integer $b$ lies in $[2r]$ exactly when $2$ divides $b - 2r$, that is, exactly when $b$ is even. So $[2r] = E = [0]$. In the same way $[2r + 1] = O = [1]$. And $[0] \ne [1]$, because $0$ lies in $[0]$ but not in $[1]$."),
                    ("text", r"Another example: for the relation $ab > 0$ on the non-zero integers, $[5]$ is the set of all positive integers and $[-2]$ is the set of all negative integers."),
                    ("watch_for", r"$[a]$ is a set, not a number. Different elements can name the same class: $[0]$, $[6]$ and $[-4]$ are one and the same set $E$."),
                    ("explore", r"Now open the Equivalence Class Sorter. Collect the sets of related elements on $\{1, 2, \ldots, 12\}$, compare them under rules that fail one property, and group elements yourself."),
                ],
            ),
            concept(
                name="Classes Divide the Whole Set", role="derive", pages="4", videos=[V204], diagrams=[I_PARTITION],
                objective="Explain why the equivalence classes of a relation form disjoint subsets whose union is the set.", bloom="Analyse",
                refs=["P: equivalence classes partition the set"], misconceptions=["MC5"],
                key_terms=["partition", "subdivision", "mutually disjoint"],
                blocks=[
                    ("text", r"What we have seen for the even and odd integers is true for an arbitrary equivalence relation $R$ in a set $X$."),
                    ("theorem", r"Given an arbitrary equivalence relation $R$ in an arbitrary set $X$, $R$ divides $X$ into mutually disjoint subsets $A_i$, called partitions or subdivisions of $X$, satisfying:" "\n"
                                r"(i) all elements of $A_i$ are related to each other, for all $i$;" "\n"
                                r"(ii) no element of $A_i$ is related to any element of $A_j$, $i \ne j$;" "\n"
                                r"(iii) $\cup A_j = X$ and $A_i \cap A_j = \phi$, $i \ne j$."),
                    ("definition", r"The subsets $A_i$ are called equivalence classes."),
                    ("predict", r"Which properties of $R$ do you think stop two different classes from sharing an element? Decide before reading on. Check: symmetry and transitivity. Reflexivity has a different job: it puts every element into some class."),
                    ("explore", r"Now open the tool Equivalence Classes in the Plane. Plot the points related to a chosen point, compare the sets that two points collect, and try a rule that does not divide the plane so tidily. Then read the reason below."),
                    ("note", r"The chapter states this result without a printed proof. The reason below is added to show where each property of $R$ is used."),
                    ("proof", r"The classes cover $X$: by reflexivity $a\,R\,a$, so $a \in [a]$. Every element is in some class."),
                    ("proof", r"Two classes that meet are equal: let $c \in [a]$ and $c \in [b]$. Then $c\,R\,a$ and $c\,R\,b$. By symmetry $a\,R\,c$, and by transitivity $a\,R\,b$. Now if $d \in [a]$, then $d\,R\,a$ and $a\,R\,b$, so $d\,R\,b$, that is, $d \in [b]$. So $[a] \subset [b]$. Exchanging $a$ and $b$ gives $[b] \subset [a]$. Hence $[a] = [b]$."),
                    ("proof", r"Inside one class: if $c, d \in [a]$, then $c\,R\,a$ and $a\,R\,d$, so $c\,R\,d$." "\n"
                              r"Across two different classes: if $c \in [a]$, $d \in [b]$ and $c\,R\,d$, then $c\,R\,d$ and $d\,R\,b$ give $c\,R\,b$. So $c$ would lie in both classes, and the classes would be equal."),
                    ("text", "So an equivalence relation sorts every element into exactly one class."),
                ],
            ),
        ],
    ),
    topic(
        name="From a Partition Back to a Relation", sections=["1.2"],
        objective="Build an equivalence relation from a subdivision of a set and identify its classes.",
        summary="The integers split by division by three, and the general way a subdivision of a set gives an equivalence relation.",
        concepts=[
            concept(
                name="Integers by Remainder on Division by 3", role="explore", pages="4", videos=[V205], diagrams=[I_MOD3],
                objective="Match three disjoint subsets of the integers with the classes of a divisibility relation.", bloom="Apply",
                refs=["Illustration: integers by remainder on division by 3"], key_terms=["remainder", "equivalence class"],
                blocks=[
                    ("text", r"The interesting part is that we can also go the other way. Here is a subdivision of $\mathbb{Z}$ into three mutually disjoint subsets whose union is $\mathbb{Z}$."),
                    ("text", r"$A_1 = \{x \in \mathbb{Z} : x \text{ is a multiple of } 3\} = \{\ldots, -6, -3, 0, 3, 6, \ldots\}$" "\n"
                             r"$A_2 = \{x \in \mathbb{Z} : x - 1 \text{ is a multiple of } 3\} = \{\ldots, -5, -2, 1, 4, 7, \ldots\}$" "\n"
                             r"$A_3 = \{x \in \mathbb{Z} : x - 2 \text{ is a multiple of } 3\} = \{\ldots, -4, -1, 2, 5, 8, \ldots\}$"),
                    ("explore", r"Place $11$, $-8$ and $12$ in these subsets. Can any integer belong to two of them?"),
                    ("predict", r"Find one condition on $a - b$ that holds exactly when $a$ and $b$ lie in the same subset. Check: $3$ divides $a - b$. Also, $11 \in A_3$, $-8 \in A_2$ and $12 \in A_1$, and no integer lies in two subsets."),
                    ("text", r"Define a relation $R$ in $\mathbb{Z}$ by $R = \{(a, b) : 3 \text{ divides } a - b\}$."),
                    ("proof", r"$R$ is an equivalence relation, by arguments like those for divisibility by $2$." "\n"
                              r"Reflexive: $a - a = 0$ is divisible by $3$." "\n"
                              r"Symmetric: if $a - b = 3m$, then $b - a = 3(-m)$." "\n"
                              r"Transitive: if $a - b = 3m$ and $b - c = 3n$, then $a - c = 3(m + n)$."),
                    ("property", r"$A_1$ coincides with the set of all integers related to $0$, $A_2$ with the set of all integers related to $1$, and $A_3$ with the set of all integers related to $2$. Thus $A_1 = [0]$, $A_2 = [1]$ and $A_3 = [2]$." "\n"
                                 r"In fact $A_1 = [3r]$, $A_2 = [3r + 1]$ and $A_3 = [3r + 2]$ for all $r \in \mathbb{Z}$."),
                    ("derivation", r"For example, $b \in [3r + 1]$ exactly when $3$ divides $b - 3r - 1$, that is, exactly when $3$ divides $b - 1$. So $[3r + 1] = A_2$."),
                ],
            ),
            concept(
                name="From a Partition to a Relation", role="derive", pages="4", videos=[V206], diagrams=[I_BUILD],
                objective="Construct the equivalence relation given by a subdivision of a set and justify it.", bloom="Create",
                refs=["P: a partition gives an equivalence relation"], key_terms=["subdivision", "same subset"],
                blocks=[
                    ("text", r"The division by $3$ shows a general idea: a subdivision of a set can be turned into an equivalence relation."),
                    ("property", r"Let $X$ be divided into mutually disjoint non-empty subsets whose union is $X$. Define $a\,R\,b$ to mean that $a$ and $b$ lie in the same subset. Then $R$ is an equivalence relation in $X$, and the given subsets are its equivalence classes."),
                    ("note", r"The chapter shows this through the integers and division by $3$. The general reason below is added."),
                    ("proof", r"Reflexive: the union is $X$, so each $a$ lies in some subset, and it lies in the same subset as itself." "\n"
                              r"Symmetric: if $a$ and $b$ lie in the same subset, so do $b$ and $a$."),
                    ("proof", r"Transitive: let $a, b \in A_i$ and $b, c \in A_j$. Then $b$ lies in both $A_i$ and $A_j$. Different subsets are disjoint, so $A_i = A_j$. Hence $a$ and $c$ lie in the same subset."),
                    ("proof", r"Classes: for $a \in A_i$, the elements related to $a$ are exactly the elements of $A_i$. So $[a] = A_i$."),
                    ("teaching_example", r"Partly worked. Let $X = \{p, q, r, s, t\}$ be divided into $\{p, t\}$, $\{q\}$ and $\{r, s\}$." "\n"
                                         r"Step 1: from $\{p, t\}$ come the pairs $(p, p)$, $(t, t)$, $(p, t)$, $(t, p)$." "\n"
                                         r"Step 2: from $\{q\}$ comes ____." "\n"
                                         r"Step 3: from $\{r, s\}$ come ____." "\n"
                                         r"Step 4: $R$ has ____ pairs, and $[s] =$ ____." "\n"
                                         r"Check: $(q, q)$; $(r, r)$, $(s, s)$, $(r, s)$, $(s, r)$; $9$ pairs; $[s] = \{r, s\}$."),
                    ("watch_for", r"The subsets must not overlap. With the sets $\{p, t\}$ and $\{t, r\}$ we would have $p$ related to $t$ and $t$ related to $r$, but not $p$ related to $r$, so transitivity would fail."),
                ],
            ),
        ],
    ),
    qtopic(group="Example", qids=["eg6"], summary="Two groups of numbers that are related within themselves and not across."),
    qtopic(group="Exercise 1.1", qids=["ex1.1.q7", "ex1.1.q8", "ex1.1.q9", "ex1.1.q10", "ex1.1.q11", "ex1.1.q12",
                                       "ex1.1.q13", "ex1.1.q14", "ex1.1.q15", "ex1.1.q16"],
           summary="Proving equivalence relations on books, numbers, points, triangles, polygons and lines, building examples and choosing properties."),
    topic(
        name="Look Back: Equivalence", sections=["1.2"],
        objective="Summarise equivalence relations and classes and test yourself against common mistakes.",
        summary="Key ideas on equivalence relations and classes, two common mistakes with counter-examples, and a self check.",
        concepts=[
            concept(
                name="Key Ideas on Equivalence", role="reflect", pages="3 to 7", videos=[V207], diagrams=[I_LOOK2],
                misconceptions=["MC4", "MC5"], key_terms=["equivalence relation", "equivalence class", "partition"],
                blocks=[
                    ("summary", "An equivalence relation is reflexive, symmetric and transitive.\n"
                                r"The equivalence class $[a]$ is the set of all $b \in X$ related to $a$." "\n"
                                r"The classes are mutually disjoint and their union is $X$." "\n"
                                r"A subdivision of $X$ into disjoint subsets with union $X$ gives an equivalence relation whose classes are those subsets." "\n"
                                r"For $2$ divides $a - b$ there are the classes $[0]$ and $[1]$; for $3$ divides $a - b$ the classes $[0]$, $[1]$ and $[2]$."),
                    ("watch_for", r"Mistake: a symmetric and transitive relation is automatically reflexive, since $(a, b)$ and $(b, a)$ give $(a, a)$." "\n"
                                  r"Counter-example: in $\{1, 2\}$, $R = \{(1, 1)\}$ is symmetric and transitive, but $2$ is related to nothing, so $(2, 2) \notin R$."),
                    ("watch_for", "Mistake: two equivalence classes of one relation may overlap partly.\n"
                                  r"Counter-example: for the relation in $\mathbb{Z}$ given by $5$ divides $a - b$, the classes $[2]$ and $[7]$ are the same set, while $[2]$ and $[3]$ have no common element."),
                    ("checklist", "I can prove that a relation is an equivalence relation.\n"
                                  r"I can find the class $[a]$ of an element." "\n"
                                  "I can explain why the classes divide the set.\n"
                                  "I can build an equivalence relation from a subdivision of a set.\n"
                                  "I can give examples of relations with some properties and not others."),
                ],
            ),
        ],
    ),
]

MODULE = module(
    mid="M2", title="Equivalence Relations and Equivalence Classes", short="Equivalence", sections="1.2", pages="3 to 7",
    summary="How to prove that a relation is an equivalence relation, how such a relation divides its set into classes, and how a division of a set gives such a relation back.",
    objectives=[
        "Prove that a relation defined by a rule is an equivalence relation.",
        "Define the equivalence class of an element and find it.",
        "Explain why equivalence classes divide a set into disjoint subsets.",
        "Construct an equivalence relation from a subdivision of a set.",
        "Give examples of relations with chosen properties.",
    ],
    success=[
        "I can write a complete three part proof of equivalence.",
        "I can list or describe all elements related to a given element.",
        "I can explain why two classes are either the same or have no common element.",
        "I can turn a subdivision of a set into a relation and back.",
    ],
    minutes=200,
    recall=[
        ("Which three properties make a relation an equivalence relation?", "Reflexive, symmetric and transitive.", "previous module"),
        (r"Is the relation $\{(k, m)\}$ transitive in the set $\{k, m\}$?", "Yes, no two of its pairs form a chain.", "previous module"),
        (r"What are the possible remainders when a natural number is divided by $4$?", r"$0$, $1$, $2$ and $3$.", "Class 6"),
    ],
    progression={
        "Hook": (r"Which integers are tied to $0$ and which to $1$ when $2$ divides the difference?", "Card: Even and Odd Integers Apart; video C1-V202"),
        "Recall": ("Retrieval of the three properties and of remainders.", "Recall questions on the first card"),
        "Explore": ("Students test pairs of integers and place numbers in three subsets.", "Cards on even and odd integers and on division by 3; videos C1-V202, C1-V205"),
        "Understand": ("Boxes and number lines show classes that cover the set without overlapping.", "Videos C1-V203, C1-V205"),
        "Formalise": ("Equivalence class, partition into classes and the reverse construction.", "Cards on the class of an element and on dividing the set"),
        "Derive and Prove": ("Three part proofs, the reason classes never overlap partly and the reason a subdivision gives a relation.", "Videos C1-V201, C1-V204, C1-V206"),
        "Apply": ("Solved examples on divisibility by two and on parity among seven numbers.", "Examples 5 and 6; videos C1-V251, C1-V252"),
        "Practise": ("Proofs on books, numbers, points, triangles, polygons and lines, and two multiple choice items.", "Exercise 1.1 questions 7 to 16; videos C1-V253 to C1-V262"),
        "Challenge": ("Building relations with chosen properties and describing a class as a circle.", "Exercise 1.1 questions 10 and 11"),
        "Reflect": ("Summary, two common mistakes with counter-examples and a self check.", "Look Back card; video C1-V207"),
    },
    misconceptions=["MC4", "MC5"],
    topics=TOPICS,
    questions=QUESTIONS,
    diagram_decisions={
        "eg5": ("none", "none", "LATEX_ARITHMETIC: divisibility argument with symbols"),
        "eg6": ("none", "none", "TEXT_SUFFICIENT: the two subsets are listed in the question"),
        "ex1.1.q7": ("none", "none", "TEXT_SUFFICIENT: an argument about equal page counts"),
        "ex1.1.q8": ("none", "none", "LATEX_ARITHMETIC: differences of small numbers"),
        "ex1.1.q9": ("none", "none", "LATEX_ARITHMETIC: differences and listed sets"),
        "ex1.1.q10": ("none", "none", "TEXT_SUFFICIENT: the examples are rules and lists of pairs"),
        "ex1.1.q11": ("none", "required", "SPATIAL_GEOMETRY: the set of related points is a circle about the origin"),
        "ex1.1.q12": ("none", "none", "LATEX_ARITHMETIC: ratios of listed side lengths"),
        "ex1.1.q13": ("none", "none", "TEXT_SUFFICIENT: only the number of sides matters"),
        "ex1.1.q14": ("none", "optional", "SPATIAL_GEOMETRY: a sketch of parallel lines shows the answer set"),
        "ex1.1.q15": ("none", "none", "TEXT_SUFFICIENT: the relation is a short list of pairs"),
        "ex1.1.q16": ("none", "none", "LATEX_ARITHMETIC: substitution into two conditions"),
    },
)
