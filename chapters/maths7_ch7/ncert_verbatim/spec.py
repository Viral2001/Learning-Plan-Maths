# Class 7, Chapter 7 - A Tale of Three Intersecting Lines. NCERT word for word.
# L, Q and W are given by the engine.

BOOK_PAGES = (1, 27)          # PDF pages 28-34 are NCERT's answer pages

PLAN = {
    "M1": ["M1.S1.T1", "N1", "M1.S2.T2", "M1.S3.T3", "M1.S4.T4", "M1.S5.T5", "M1.S6.T6", "M1.S7.T7", "M1.S8.T8",
           "M1.S9.T9", "N2", "M1.S10.T10", "M1.S11.T11", "M1.S12.T12", "M1.S13.T13", "N3", "M1.S14.T14"],
    "M2": ["M2.S15.T15", "M2.S16.T16", "M2.S17.T17", "M2.S18.T18", "M2.S19.T19", "M2.S20.T20", "M2.S21.T21",
           "M2.S22.T22", "M2.S23.T23", "M2.S24.T24", "M2.S25.T25", "M2.S26.T26", "M2.S27.T27", "M2.S28.T28"],
    "M3": ["M3.S29.T29", "M3.S30.T30", "M3.S31.T31", "N4", "M3.S32.T32"],
    "M4": ["M4.S33.T33", "N5", "M4.S34.T34"],
}

NEW_TOPICS = {
    "N1": {"name": "Questions: Three Corners and a Straight Line", "like": "M1.S3.T3", "kind": "questions"},
    "N2": {"name": "Questions: The Triangle Inequality", "like": "M1.S8.T8", "kind": "questions"},
    "N3": {"name": "Questions: When Circles Touch, Miss or Cross", "like": "M1.S14.T14", "kind": "questions"},
    "N4": {"name": "Questions: Types of Triangles", "like": "M3.S30.T30", "kind": "questions"},
    "N5": {"name": "Questions: Shortest Path in a Box", "like": "M3.S32.T32", "kind": "questions"},
}

CONTENT = {}

# ============================================================================================ MODULE 1
CONTENT["M1.S1.T1"] = [
    L("C1", [
        r"A triangle is the most basic closed shape. As we know, it consists of:",
        r"• three corner points, that we call the vertex of the triangle, and",
        r"• three line segments or the sides of the triangle that join the pairs of vertices.",
        r"Triangles come in various shapes. Some of them are shown below.",
        r"[[fig:four_triangles]]",
        r"Observe the symbol used to denote a triangle and how the triangles are named using their vertices. While naming a triangle, the vertices can come in any order.",
        r"The three sides meeting at the corners give rise to three angles that we call the angles of the triangle. For example, in $\triangle ABC$, these angles are $\angle CAB$, $\angle ABC$, $\angle BCA$, which we simply denote as $\angle A$, $\angle B$ and $\angle C$, respectively.",
    ]),
]

CONTENT["N1"] = [
    W(label="Three vertices on a straight line",
      q=[r"What happens when the three vertices lie on a straight line?"],
      steps=[r"Take three points $A$, $B$ and $C$ on one straight line, with $B$ between $A$ and $C$.",
             r"Join them in pairs. The segments $AB$ and $BC$ lie along the segment $AC$, and $AB + BC = AC$.",
             r"The three segments do not enclose any region, so they do not make a closed shape."],
      answer=r"No triangle is formed. All three sides lie along one straight line, and the longest side is equal to the sum of the other two."),
]

CONTENT["M1.S2.T2"] = [
    L("C2", [
        r"7.1 Equilateral Triangles",
        r"Among all the triangles, the equilateral triangles are the most symmetric ones. These are triangles in which all the sides are of equal lengths. Let us try constructing them.",
        r"How did you construct this triangle and what tools did you use? Can this construction be done only using a marked ruler (and a pencil)?",
        r"Constructing this triangle using just a ruler is certainly possible. But this might require several trials. Say we draw the base — let us call it $AB$ — of length $4$ cm (see the figure below), and mark the third point $C$ using a ruler such that $AC = 4$ cm. This may not lead to $BC$ also having a length of $4$ cm. If this happens, we will have to keep making attempts to mark $C$ till we get $BC$ to be $4$ cm long.",
        r"[[fig:ruler_trial]]",
        r"Recall solving a similar problem in the previous year using a compass (in the Chapter ‘Playing with Constructions’). We had to mark the top point of a ‘house’ which is $5$ cm from two other points. The method we used to get that point can also be used here.",
        r"After constructing $AB = 4$ cm, we can do the following.",
        r"Step $1$: Using a compass, construct a sufficiently long arc of radius $4$ cm from $A$, as shown in the figure. The point $C$ is somewhere on this arc. How do we mark it?",
        r"[[fig:arc_from_a]]",
        r"Step $2$: Construct another arc of radius $4$ cm from $B$.",
        r"Let $C$ be the point of intersection of the arcs.",
        r"The construction ensures that both $AC$ and $BC$ are of length $4$ cm.",
        r"Step $3$: Join $AC$ and $BC$ to get the required equilateral triangle.",
    ]),
]

CONTENT["M1.S3.T3"] = [
    Q(old=("C3", "C4"), cov="7.1.compass", label="Construct an equilateral triangle of side 4 cm",
      q=[r"Construct a triangle in which all the sides are of length $4$ cm."],
      a=[r"After constructing $AB = 4$ cm, we can do the following.",
         r"Step $1$: Using a compass, construct a sufficiently long arc of radius $4$ cm from $A$, as shown in the figure. The point $C$ is somewhere on this arc. How do we mark it?",
         r"Step $2$: Construct another arc of radius $4$ cm from $B$.",
         r"Let $C$ be the point of intersection of the arcs.",
         r"Step $3$: Join $AC$ and $BC$ to get the required equilateral triangle."]),
    Q(label="Making the construction more efficient",
      q=[r"How do we make this construction more efficient?"],
      a=[r"Recall solving a similar problem in the previous year using a compass (in the Chapter ‘Playing with Constructions’). We had to mark the top point of a ‘house’ which is $5$ cm from two other points. The method we used to get that point can also be used here."]),
    W(label="Why AC and BC are both 4 cm",
      q=[r"The construction ensures that both $AC$ and $BC$ are of length $4$ cm. Can you see why?"],
      qfig="two_arcs_c",
      steps=[r"The first arc has centre $A$ and radius $4$ cm, so every point on it is $4$ cm from $A$. The point $C$ lies on this arc, so $AC = 4$ cm.",
             r"The second arc has centre $B$ and radius $4$ cm. The point $C$ lies on this arc too, so $BC = 4$ cm."],
      answer=r"$C$ lies on both arcs, so it is $4$ cm from $A$ and $4$ cm from $B$."),
]

CONTENT["M1.S4.T4"] = [
    L("C5", [
        r"7.2 Constructing a Triangle When its Sides are Given",
        r"How do we construct triangles that are not equilateral?",
        r"As in the previous case, this triangle can also be constructed using just a marked ruler. But it will involve several trials.",
        r"Choose one of the given lengths to be the base of the triangle: say $4$ cm. Draw the base. Let $A$ and $B$ be the base vertices, and call the third vertex $C$. Let $AC = 5$ cm and $BC = 6$ cm.",
        r"Like we did in the case of equilateral triangles, let us first get all the points that are at a $5$ cm distance from $A$. These points lie on the circle whose centre is $A$ and has radius $5$ cm. The point $C$ must lie somewhere on this circle. How do we find it?",
        r"We will make use of the fact that the point $C$ is $6$ cm away from $B$. Construct an arc of radius $6$ cm from $B$.",
        r"[[fig:three_stages]]",
    ]),
    L("C6", [
        r"The required point $C$ is one of the points of intersection of the two circles.",
        r"The reason why the point of intersection is the third vertex is the same as for equilateral triangles. This point lies on both the circles. Hence its distance from $A$ is the radius of the circle centred at $A$ ($5$ cm) and its distance from $B$ is the same as the radius of the circle centred at $B$ ($6$ cm).",
        r"Let us summarise the steps of construction, noting that constructing full circles is not necessary to get the third vertex (see Fig. 7.2 and $7.3$).",
        r"Step $1$: Construct the base $AB$ with one of the side lengths. Let us choose $AB = 4$ cm (see Fig. 7.1).",
        r"Step $2$: From $A$, construct a sufficiently long arc of radius $5$ cm (see Fig. 7.2).",
        r"Step $3$: From $B$, construct an arc of radius $6$ cm such that it intersects the first arc (see Fig. 7.3).",
        r"Step $4$: The point where both the arcs meet is the required third vertex $C$. Join $AC$ and $BC$ to get $\triangle ABC$.",
        r"We have seen that triangles having all three equal sides are called equilateral triangles. Those having two equal sides are called isosceles triangles.",
        r"[[keep:C6.IMG1]]",
    ]),
    L("C7", [
        r"Use of a compass simplifies the construction of triangles when the sidelengths are given.",
        r"Equilateral triangles have sides of equal length. Isosceles triangles have two sides of equal length. Scalene triangles have sides of three different lengths.",
    ]),
]

CONTENT["M1.S5.T5"] = [
    Q(old=("C8", "C9"), cov="7.2.build", label="Construct a triangle of sides 4 cm, 5 cm and 6 cm",
      q=[r"Construct a triangle of sidelength $4$ cm, $5$ cm and $6$ cm."],
      a=[r"Step $1$: Construct the base $AB$ with one of the side lengths. Let us choose $AB = 4$ cm (see Fig. 7.1).",
         r"Step $2$: From $A$, construct a sufficiently long arc of radius $5$ cm (see Fig. 7.2).",
         r"Step $3$: From $B$, construct an arc of radius $6$ cm such that it intersects the first arc (see Fig. 7.3).",
         r"Step $4$: The point where both the arcs meet is the required third vertex $C$. Join $AC$ and $BC$ to get $\triangle ABC$."]),
    Q(label="Constructing the triangle more efficiently",
      q=[r"How do we construct this triangle more efficiently?"],
      a=[r"Choose one of the given lengths to be the base of the triangle: say $4$ cm. Draw the base. Let $A$ and $B$ be the base vertices, and call the third vertex $C$. Let $AC = 5$ cm and $BC = 6$ cm.",
         r"Like we did in the case of equilateral triangles, let us first get all the points that are at a $5$ cm distance from $A$. These points lie on the circle whose centre is $A$ and has radius $5$ cm. The point $C$ must lie somewhere on this circle. How do we find it?",
         r"We will make use of the fact that the point $C$ is $6$ cm away from $B$. Construct an arc of radius $6$ cm from $B$.",
         r"The required point $C$ is one of the points of intersection of the two circles."]),
    W(old=("C10", "C11"), cov="7.2.construct", label="Construct",
      q=[r"Construct triangles having the following sidelengths (all the units are in cm):",
         r"(a) $4$, $4$, $6$",
         r"(b) $3$, $4$, $5$",
         r"(c) $1$, $5$, $5$",
         r"(d) $4$, $6$, $8$",
         r"(e) $3.5$, $3.5$, $3.5$"],
      steps=[r"For each set, draw one of the lengths as the base $AB$ with a ruler.",
             r"With a compass, draw an arc from $A$ with one of the other two lengths as radius, and an arc from $B$ with the remaining length as radius.",
             r"Mark the point $C$ where the arcs meet, and join $AC$ and $BC$.",
             r"(a) Base $6$ cm, arcs of $4$ cm and $4$ cm. (b) Base $5$ cm, arcs of $3$ cm and $4$ cm. (c) Base $1$ cm, arcs of $5$ cm and $5$ cm.",
             r"(d) Base $8$ cm, arcs of $4$ cm and $6$ cm. (e) Base $3.5$ cm, arcs of $3.5$ cm and $3.5$ cm."],
      answer=r"All five triangles can be constructed. (a) and (c) are isosceles, (b) and (d) have three different sides, and (e) is equilateral."),
]

CONTENT["M1.S6.T6"] = [
    Q(old=("C12", "C13"), cov="7.2.FiOA1", figure_it_out=True, label="Figure it Out (Isosceles triangles), Q1",
      q=[r"Use the points on the circle and/or the centre to form isosceles triangles."],
      a=[r"One Such diagram is",
         r"Try more"]),
    Q(old=("C14", "C15"), cov="7.2.FiOA2", figure_it_out=True, label="Figure it Out (Isosceles triangles), Q2",
      q=[r"Use the points on the circles and/or their centres to form isosceles and equilateral triangles. The circles are of the same size.",
         r"$A$ and $B$ are the centres of circles of the same size",
         r"$A$, $B$, and $C$ are the centres of circles of the same size"],
      a=[r"Take points $C$, $C_1$, $C_2$, $C_3$ … on the circle with centre $B$. The triangles $ABC$, $AC_1B$, $AC_2B$, … are isosceles triangle. Similarly for points $D_1$, $D_2$, $D_3$ … $\triangle ADB$, $\triangle AD_1B$, $\triangle AD_2B$, … are isosceles triangles.",
         r"$\triangle ABC$ and $\triangle ADB$ are equilateral triangle.",
         r"Similarly it can be done for the other figure."],
      afig="circle_points"),
]

CONTENT["M1.S7.T7"] = [
    L("C16", [
        r"Are Triangles Possible for any Lengths?",
        r"Can one construct triangles having any given sidelengths? Are there lengths for which it is impossible to construct a triangle? Let us explore this.",
        r"We see that a triangle is possible for some sets of lengths and not possible for others. How do we check if a triangle exists for a given set of lengths? One way is to actually try to construct the triangle and check if it is possible. Is there a more efficient way to check this?",
    ]),
    L("C17", [
        r"Triangle Inequality",
        r"Consider the lengths $10$ cm, $15$ cm and $30$ cm. Does there exist a triangle having these as sidelengths?",
        r"To tackle this question, let us study a property of triangles. Imagine a small plot of plain land having a tent, a tree, and a pole. Imagine you are at the entrance of the tent and want to go to the tree. Which is the shorter path: (i) the straight-line path to the tree (the red path) or (ii) the straight-line path from the tent to the pole, followed by the straight-line path from the pole to the tree (the yellow path)?",
        r"Clearly, the direct straight-line path from the tent to the tree is shorter than the roundabout path via the pole. In fact, the direct straight-line path is the shortest possible path to the tree from the tent.",
        r"[[fig:tent_tree_pole]]",
        r"Will the direct path between any two points be shorter than the roundabout path via a third point? Clearly, the answer is yes.",
    ]),
    L("C18", [
        r"Let us suppose that there is a triangle for this set of lengths. Remember that at this point we are not sure about the existence of the triangle but we are only supposing that it exists. Let us draw a rough diagram.",
        r"[[fig:rough_diagram]]",
        r"Fig. 7.4",
        r"Does everything look right with this triangle?",
        r"If this triangle were possible, then the direct path between any two vertices should be shorter than the roundabout path via the third vertex. Is this true for our rough diagram?",
        r"Let us consider the paths between $B$ and $C$.",
        r"Direct path length $= BC = 10$ cm",
        r"What is the length of the roundabout path via the vertex $A$? It is the sum of the lengths of line segments $BA$ and $AC$.",
        r"Roundabout path length $= BA + AC = 15 \text{ cm} + 30 \text{ cm} = 45 \text{ cm}$",
        r"Is the direct path length shorter than the roundabout path length? Yes.",
        r"Let us now consider the paths between $A$ and $B$.",
        r"Direct path length $= AB = 15$ cm",
        r"Finding the length of the roundabout path via the vertex $C$, we get",
        r"Roundabout path length $= AC + CB = 30 \text{ cm} + 10 \text{ cm} = 40 \text{ cm}$",
        r"Is the direct path length shorter than the roundabout path length? Yes.",
        r"Finally, consider paths between $C$ and $A$.",
        r"Direct path length $= CA = 30$ cm",
        r"Roundabout path length $= CB + BA = 10 \text{ cm} + 15 \text{ cm} = 25 \text{ cm}$",
        r"Is the direct path length shorter than the roundabout path length? In this case, the direct path is longer, which is absurd. Can such a triangle exist? No.",
        r"Therefore, a triangle having sidelengths $10$ cm, $15$ cm and $30$ cm cannot exist.",
        r"We are thus able to see without construction why a triangle for the set of lengths $10$ cm, $15$ cm and $30$ cm cannot exist. We have been able to figure this out through spatial intuition and reasoning.",
        r"Recall how we used similar intuition and reasoning to discover properties of intersecting and parallel lines. We will continue to do this as we explore geometry.",
    ]),
    L("C19", [
        r"You would have realised that using a rough figure and comparing the direct path lengths with their corresponding roundabout path lengths is the same as comparing each length with the sum of the other two lengths. There are three such comparisons to be made.",
        r"When each length is smaller than the sum of the other two, we say that the lengths satisfy the triangle inequality. For example, the set $3$, $4$, $5$ satisfies the triangle inequality whereas, the set $10$, $15$, $30$ does not satisfy the triangle inequality.",
        r"We have seen that lengths such as $10$, $15$, $30$ that do not satisfy the triangle inequality cannot be the sidelengths of a triangle.",
    ]),
]

CONTENT["M1.S8.T8"] = [
    W(old=("C20", "C21"), cov="imp.try", label="Construct sides 3 cm, 4 cm and 8 cm",
      q=[r"Construct a triangle with sidelengths $3$ cm, $4$ cm, and $8$ cm.",
         r"What is happening? Are you able to construct the triangle?"],
      steps=[r"Draw the longest side as the base: $AB = 8$ cm.",
             r"Draw an arc of radius $3$ cm from $A$ and an arc of radius $4$ cm from $B$.",
             r"The two arcs cover only $3 + 4 = 7$ cm of the $8$ cm base. A gap of $1$ cm is left, so the arcs never meet."],
      answer=r"No, the triangle cannot be constructed. The two arcs do not meet, so there is no third vertex."),
    W(label="Check sides 2 cm, 3 cm and 6 cm",
      q=[r"Here is another set of lengths: $2$ cm, $3$ cm, and $6$ cm. Check if a triangle is possible for these sidelengths."],
      steps=[r"Draw the longest side as the base: $AB = 6$ cm.",
             r"Draw an arc of radius $2$ cm from $A$ and an arc of radius $3$ cm from $B$.",
             r"The two arcs cover only $2 + 3 = 5$ cm of the $6$ cm base, so they do not meet."],
      answer=r"A triangle is not possible with sidelengths $2$ cm, $3$ cm and $6$ cm.",
      afig="arcs_2_3_6"),
    W(label="Math Talk: more sets with no triangle",
      q=[r"Try to find more sets of lengths for which a triangle construction is impossible. See if you can find any pattern in them."],
      steps=[r"Choose two short lengths and a long one, for example $1$ cm, $2$ cm and $5$ cm. The arcs of $1$ cm and $2$ cm cover only $3$ cm of the $5$ cm base, so they do not meet.",
             r"$4$ cm, $5$ cm and $12$ cm fail in the same way, because $4 + 5 = 9 < 12$.",
             r"For $3$ cm, $4$ cm and $7$ cm the arcs only touch on the base, because $3 + 4 = 7$. So there is no triangle."],
      answer=r"Sample answer: $1$, $2$, $5$; $4$, $5$, $12$; $3$, $4$, $7$. Pattern: a triangle is impossible when the longest length is greater than or equal to the sum of the other two."),
    Q(old=("C22", "C23"), cov="ti.ex", label="Is there a triangle with sides 10 cm, 15 cm and 30 cm",
      q=[r"Can this understanding be used to tell something about the existence of a triangle having sidelengths $10$ cm, $15$ cm and $30$ cm?"],
      a=[r"Let us suppose that there is a triangle for this set of lengths. Remember that at this point we are not sure about the existence of the triangle but we are only supposing that it exists. Let us draw a rough diagram.",
         r"Does everything look right with this triangle?",
         r"If this triangle were possible, then the direct path between any two vertices should be shorter than the roundabout path via the third vertex. Is this true for our rough diagram?",
         r"Let us consider the paths between $B$ and $C$.",
         r"Direct path length $= BC = 10$ cm",
         r"What is the length of the roundabout path via the vertex $A$? It is the sum of the lengths of line segments $BA$ and $AC$.",
         r"Roundabout path length $= BA + AC = 15 \text{ cm} + 30 \text{ cm} = 45 \text{ cm}$",
         r"Is the direct path length shorter than the roundabout path length? Yes.",
         r"Let us now consider the paths between $A$ and $B$.",
         r"Direct path length $= AB = 15$ cm",
         r"Finding the length of the roundabout path via the vertex $C$, we get",
         r"Roundabout path length $= AC + CB = 30 \text{ cm} + 10 \text{ cm} = 40 \text{ cm}$",
         r"Is the direct path length shorter than the roundabout path length? Yes.",
         r"Finally, consider paths between $C$ and $A$.",
         r"Direct path length $= CA = 30$ cm",
         r"Roundabout path length $= CB + BA = 10 \text{ cm} + 15 \text{ cm} = 25 \text{ cm}$",
         r"Is the direct path length shorter than the roundabout path length? In this case, the direct path is longer, which is absurd. Can such a triangle exist? No.",
         r"Therefore, a triangle having sidelengths $10$ cm, $15$ cm and $30$ cm cannot exist."]),
    W(old=("C24", "C25"), cov="ti.337", label="Is there a triangle with sides 3 cm, 3 cm and 7 cm",
      q=[r"Can we say anything about the existence of a triangle having sidelengths $3$ cm, $3$ cm and $7$ cm? Verify your answer by construction."],
      steps=[r"The longest length is $7$ cm. This direct path must be shorter than the roundabout path through the third vertex.",
             r"The roundabout path is $3 + 3 = 6$ cm, and $7 > 6$. So such a triangle cannot exist.",
             r"By construction: draw a base of $7$ cm and an arc of radius $3$ cm from each end. A gap of $1$ cm is left and the arcs do not meet."],
      answer=r"No triangle exists with sidelengths $3$ cm, $3$ cm and $7$ cm."),
    W(label="Math Talk: can the lengths be rearranged",
      q=[r"“In the rough diagram in Fig. 7.4, is it possible to assign lengths in a different order such that the direct paths are always coming out to be shorter than the roundabout paths? If this is possible, then a triangle might exist.”",
         r"Is such rearrangement of lengths possible in the triangle?"],
      qfig="rough_diagram_question",
      steps=[r"Wherever the lengths are written, one side of the triangle has length $30$ cm.",
             r"The roundabout path between the ends of that side is made of the other two sides: $10 + 15 = 25$ cm.",
             r"So in every order, the direct path of $30$ cm is longer than the roundabout path of $25$ cm."],
      answer=r"No. No order of the lengths makes every direct path shorter than the roundabout path, so such a triangle cannot exist."),
]

CONTENT["M1.S9.T9"] = [
    Q(old=("C26", "C27"), cov="ti.FiOB1", figure_it_out=True, label="Figure it Out (Triangle inequality), Q1",
      q=[r"We checked by construction that there are no triangles having sidelengths $3$ cm, $4$ cm and $8$ cm; and $2$ cm, $3$ cm and $6$ cm. Check if you could have found this without trying to construct the triangle."],
      a=[r"Here sum of the two sides (i.e $3$ cm and $4$ cm) is less than the third side (i.e $8$ cm). Similarly for sides of lengths $2$ cm, $3$ cm and $6$ cm, $2 + 3 < 6$. So, in both cases triangles are not possible."]),
    Q(old=("C28", "C29"), cov="ti.FiOB2", figure_it_out=True, label="Figure it Out (Triangle inequality), Q2",
      q=[r"Can we say anything about the existence of a triangle for each of the following sets of lengths?",
         r"(a) $10$ km, $10$ km and $25$ km",
         r"(b) $5$ mm, $10$ mm and $20$ mm",
         r"(c) $12$ cm, $20$ cm and $40$ cm"],
      a=[r"(a) A triangle does not exist",
         r"(b) A triangle does not exist",
         r"(c) A triangle does not exist"]),
    Q(old=("C30", "C31"), cov="ti.FiOB3", figure_it_out=True, label="Figure it Out (Triangle inequality), Q3",
      q=[r"For each set of lengths seen so far, you might have noticed that in at least two of the comparisons, the direct length was less than the sum of the other two (if not, check again!). For example, for the set of lengths $10$ cm, $15$ cm and $30$ cm, there are two comparisons where this happens:",
         r"$10 < 15 + 30$",
         r"$15 < 10 + 30$",
         r"But this doesn’t happen for the third length: $30 > 10 + 15$.",
         r"Will this always happen? That is, for any set of lengths, will there be at least two comparisons where the direct length is less than the sum of the other two? Explore for different sets of lengths."],
      a=[r"Some sets are $7$, $10$, $15$; $12$, $14$, $18$"]),
]

CONTENT["N2"] = [
    W(label="Which comparisons are true without calculating",
      q=[r"Further, for a given set of lengths, is it possible to identify which lengths will immediately be less than the sum of the other two, without calculations?",
         r"[Hint: Consider the direct lengths in the increasing order.]"],
      steps=[r"Write the three lengths in increasing order, for example $10$, $15$, $30$.",
             r"For the smallest length, the sum of the other two includes the longest length, so the sum is bigger: $10 < 15 + 30$.",
             r"For the middle length, the sum of the other two also includes the longest length: $15 < 10 + 30$.",
             r"Only for the longest length is the longest length left out of the sum, so this comparison has to be worked out: $30 > 10 + 15$."],
      answer=r"Yes. The two smaller lengths are always less than the sum of the other two. Only the longest length has to be checked by calculation."),
    Q(label="What to compare to check that a triangle exists",
      q=[r"Given three sidelengths, what do we need to compare to check for the existence of a triangle?"],
      a=[r"When each length is smaller than the sum of the other two, we say that the lengths satisfy the triangle inequality. For example, the set $3$, $4$, $5$ satisfies the triangle inequality whereas, the set $10$, $15$, $30$ does not satisfy the triangle inequality.",
         r"We have seen that lengths such as $10$, $15$, $30$ that do not satisfy the triangle inequality cannot be the sidelengths of a triangle."]),
]

CONTENT["M1.S10.T10"] = [
    L("C33", [
        r"Does a triangle exist with sidelengths $4$ cm, $5$ cm and $8$ cm?",
        r"This satisfies the triangle inequality:",
        r"$8 < 4 + 5 = 9$",
        r"This means that all the direct path lengths are less than the roundabout path lengths. Does this confirm the existence of a triangle?",
        r"If one of the direct path lengths had been longer, we could have concluded that a triangle would surely not exist. But in this case, we can only say that a triangle may or may not exist.",
    ]),
    L("C32", [
        r"For the triangle to exist, the arcs that we construct to get the third vertex must intersect. Is it possible to determine that this will happen without actually carrying out the construction?",
        r"Visualising the construction of circles",
        r"Let us imagine that we start the construction by constructing the longest side as the base. Let $AB$ be the base of length $8$ cm. The next step is the construction of sufficiently long arcs corresponding to the other two lengths: $4$ cm and $5$ cm.",
        r"Instead of just constructing the arcs, let us complete the full circles. Suppose, we construct a circle of radius $4$ cm with $A$ as the centre.",
        r"Note that in the figure below, $AX = 4$ cm and $AB = 8$ cm. So, what is $BX$? Does this length help in visualising the resulting figure?",
        r"Since $BX = 4$ cm, and the radius of the circle centred at $B$ is $5$ cm, it is clear that the circles will intersect each other at two points.",
        r"Fig. 7.5: Circles intersecting each other at two points",
        r"What does this tell us about the existence of a triangle? The points $A$ and $B$ along with either of the points of intersection of the circles will give us the required triangle. Thus, there exists a triangle having sidelengths $4$ cm, $5$ cm and $8$ cm.",
    ]),
    L("C34", [
        r"A set of three lengths where the length of each is smaller than the sum of the other two is said to satisfy the triangle inequality.",
    ]),
]

CONTENT["M1.S11.T11"] = [
    W(label="Why the other two sides need no check",
      q=[r"Does a triangle exist with sidelengths $4$ cm, $5$ cm and $8$ cm?",
         r"This satisfies the triangle inequality:",
         r"$8 < 4 + 5 = 9$",
         r"Why do we not need to check the other two sides?"],
      steps=[r"The longest length is $8$ cm. The other two lengths, $4$ cm and $5$ cm, are both smaller than $8$ cm.",
             r"So $4 < 5 + 8$, because $8$ alone is already bigger than $4$.",
             r"In the same way, $5 < 4 + 8$."],
      answer=r"The other two comparisons are always true, because each of those sums includes the longest length."),
    Q(old=("C35", "C36"), cov="c458.exists", label="Rough diagram of the two circles",
      q=[r"Let $AB$ be the base of length $8$ cm. Suppose, we construct a circle of radius $4$ cm with $A$ as the centre.",
         r"Now, suppose that a circle of radius $5$ cm is constructed, centred at $B$. Can you draw a rough diagram of the resulting figure?"],
      qfig="circle_at_a",
      a=[r"Note that in the figure below, $AX = 4$ cm and $AB = 8$ cm. So, what is $BX$? Does this length help in visualising the resulting figure?",
         r"Since $BX = 4$ cm, and the radius of the circle centred at $B$ is $5$ cm, it is clear that the circles will intersect each other at two points.",
         r"What does this tell us about the existence of a triangle? The points $A$ and $B$ along with either of the points of intersection of the circles will give us the required triangle. Thus, there exists a triangle having sidelengths $4$ cm, $5$ cm and $8$ cm."]),
]

CONTENT["M1.S12.T12"] = [
    Q(old=("C37", "C38"), cov="c458.FiOC1", figure_it_out=True, label="Figure it Out (Circles), Q1",
      q=[r"Which of the following lengths can be the sidelengths of a triangle? Explain your answers. Note that for each set, the three lengths have the same unit of measure.",
         r"(a) $2$, $2$, $5$",
         r"(b) $3$, $4$, $6$",
         r"(c) $2$, $4$, $8$",
         r"(d) $5$, $5$, $8$",
         r"(e) $10$, $20$, $25$",
         r"(f) $10$, $20$, $35$",
         r"(g) $24$, $26$, $28$"],
      a=[r"(a) Since $2 + 2 < 5$. So, these are not the side lengths of a triangle.",
         r"(b) Since $3 < 4 + 6$, $4 < 6 + 3$ and $6 < 3 + 4$. These are the side lengths of a triangle.",
         r"(c) $8 > 2 + 4$. So, these are not the side lengths of a triangle.",
         r"(d) Since $5 < 5 + 8$, $8 < 5 + 5$. These are the side lengths of a triangle.",
         r"(e) Since $10 < 20 + 25$, $20 < 25 + 10$ and $25 < 10 + 20$. These are the side lengths of a triangle.",
         r"(f) $35 > 10 + 20$. So, these are not the side lengths of a triangle.",
         r"(g) Since $24 < 26 + 28$, $26 < 28 + 24$ and $28 < 24 + 26$. These are the side lengths of a triangle."]),
]

CONTENT["M1.S13.T13"] = [
    L("C39", [
        r"We observe from the previous problems that whenever there is a set of lengths satisfying the triangle inequality (each length $<$ sum of the other two lengths), there is a triangle with those three lengths as sidelengths.",
        r"We can be sure of the existence of a triangle only if we can show that the circles intersect internally (as in Fig. 7.5) whenever the triangle inequality is satisfied. But are there other possibilities when the two circles are constructed? Let us visualise and study them.",
        r"The following different cases can be conceived:",
        r"Case $1$: Circles touch each other",
        r"Case $2$: Circles do not intersect",
        r"Case $3$: Circles intersect each other internally",
        r"Note that while constructing the circles, we take",
        r"(a) the length of the base $AB =$ longest of the given length",
        r"(b) the radii of the circles to be the smaller two lengths.",
        r"Which of the above-mentioned cases will lead to the formation of a triangle? Clearly, triangles are formed only when the circles intersect each other internally (Case $3$).",
        r"Case $1$: Circles touch each other at a point",
        r"For this case to happen,",
        r"sum of the two radii $= AB$",
        r"or",
        r"sum of the two smaller lengths $=$ longest length",
        r"Case $2$: Circles do not intersect internally",
        r"It can be seen from the figure that,",
        r"sum of the two radii $< AB$",
        r"or",
        r"sum of the the two smaller lengths $<$ longest length",
        r"Case $3$: Circles intersect each other",
        r"[[fig:case3_radii]]",
        r"$AB$ is composed of one radius and a part of the other. So,",
        r"sum of the two radii $> AB$,",
        r"or",
        r"sum of the two smaller lengths $>$ longest length",
    ]),
    L("C40", [
        r"If the given lengths satisfy the triangle inequality, then the sum of the two smaller lengths is greater than the longest length. This means that this will lead to Case $3$ where the circles intersect internally, and so a triangle exists.",
        r"Conclusion",
        r"If a given set of three lengths satisfies the triangle inequality, then a triangle exists having those as sidelengths. If the set does not satisfy the triangle inequality, then a triangle with those sidelengths does not exist.",
    ]),
    L("C41", [
        r"Sidelengths of a triangle satisfy triangle inequality, and, if a given set of lengths satisfy the triangle inequality, a triangle can be constructed with those sidelengths.",
    ]),
]

CONTENT["N3"] = [
    Q(label="Does a triangle always exist when the inequality holds",
      q=[r"Will triangles always exist when a set of lengths satisfies the triangle inequality? How can we be sure?"],
      a=[r"We can be sure of the existence of a triangle only if we can show that the circles intersect internally (as in Fig. 7.5) whenever the triangle inequality is satisfied."],
      afig="circles_cross_458"),
    Q(label="Radii and AB in the three cases",
      q=[r"Let us study each of these cases by finding the relation between the radii (the smaller two lengths) and $AB$ (longest length)."],
      qfig="three_cases_plain",
      a=[r"Case $1$: Circles touch each other at a point",
         r"For this case to happen,",
         r"sum of the two radii $= AB$",
         r"or",
         r"sum of the two smaller lengths $=$ longest length",
         r"Case $2$: Circles do not intersect internally",
         r"It can be seen from the figure that,",
         r"sum of the two radii $< AB$",
         r"or",
         r"sum of the the two smaller lengths $<$ longest length",
         r"Case $3$: Circles intersect each other",
         r"$AB$ is composed of one radius and a part of the other. So,",
         r"sum of the two radii $> AB$,",
         r"or",
         r"sum of the two smaller lengths $>$ longest length"]),
    Q(label="Case 2: circles that do not intersect",
      q=[r"Case $2$: Circles do not intersect internally",
         r"For this case to happen, what should be the relation between the radii and $AB$?"],
      qfig="circles_apart",
      a=[r"It can be seen from the figure that,",
         r"sum of the two radii $< AB$",
         r"or",
         r"sum of the the two smaller lengths $<$ longest length"]),
    Q(label="Using the analysis for the triangle inequality",
      q=[r"Can we use this analysis to tell if a triangle exists when the lengths satisfy the triangle inequality?"],
      a=[r"If the given lengths satisfy the triangle inequality, then the sum of the two smaller lengths is greater than the longest length. This means that this will lead to Case $3$ where the circles intersect internally, and so a triangle exists."]),
    W(label="Circles when the inequality does not hold",
      q=[r"How will the two circles turn out for a set of lengths that do not satisfy the triangle inequality? Find $3$ examples of sets of lengths for which the circles:",
         r"(a) touch each other at a point,",
         r"(b) do not intersect."],
      steps=[r"Take the longest length as the base $AB$ and the two smaller lengths as the radii.",
             r"If the triangle inequality is not satisfied, the sum of the two radii is equal to $AB$ or less than $AB$. So the circles either touch or do not intersect.",
             r"(a) The two smaller lengths add up to the longest: $3 + 5 = 8$, $2 + 3 = 5$, $4 + 6 = 10$.",
             r"(b) The two smaller lengths add up to less than the longest: $2 + 5 < 8$, $3 + 4 < 8$, $1 + 2 < 6$."],
      answer=r"Sample answer: (a) $3$, $5$, $8$; $2$, $3$, $5$; $4$, $6$, $10$. (b) $2$, $5$, $8$; $3$, $4$, $8$; $1$, $2$, $6$."),
    Q(label="A procedure to check that a triangle exists",
      q=[r"Frame a complete procedure that can be used to check the existence of a triangle."],
      a=[r"If a given set of three lengths satisfies the triangle inequality, then a triangle exists having those as sidelengths. If the set does not satisfy the triangle inequality, then a triangle with those sidelengths does not exist."]),
]

CONTENT["M1.S14.T14"] = [
    Q(old=("C42", "C43"), cov="case.FiOD1", figure_it_out=True, label="Figure it Out (Existence of a triangle), Q1",
      q=[r"Check if a triangle exists for each of the following set of lengths:",
         r"(a) $1$, $100$, $100$",
         r"(b) $3$, $6$, $9$",
         r"(c) $1$, $1$, $5$",
         r"(d) $5$, $10$, $12$"],
      a=[r"(a) A triangle exists.",
         r"(b) A triangle cannot exists.",
         r"(c) A triangle cannot be constructed.",
         r"(d) A triangle exists."]),
    Q(old=("C44", "C45"), cov="case.FiOD2", figure_it_out=True, label="Figure it Out (Existence of a triangle), Q2",
      q=[r"Does there exist an equilateral triangle with sides $50$, $50$, $50$? In general, does there exist an equilateral triangle of any sidelength? Justify your answer."],
      a=[r"There exists an equilateral triangle with sides $50$, $50$, $50$ because each length $<$ sum of the other two lengths. There exists an equilateral triangle of any side length."]),
    Q(old=("C46", "C47"), cov="case.FiOD3", figure_it_out=True, label="Figure it Out (Existence of a triangle), Q3",
      q=[r"For each of the following, give at least $5$ possible values for the third length so there exists a triangle having these as sidelengths (decimal values could also be chosen):",
         r"(a) $1$, $100$",
         r"(b) $5$, $5$",
         r"(c) $3$, $7$"],
      a=[r"(a) $99.5$, $100$, $100.7$, $100.5$, $99.4$.",
         r"(b) $5$, $4$, $3$, $4.9$, $1$",
         r"(c) $5$, $8$, $7$, $6.4$, $6$",
         r"Try some more lengths."]),
    W(label="Try This: all possible lengths of the third side", figure_it_out=True,
      q=[r"See if you can describe all possible lengths of the third side in each case, so that a triangle exists with those sidelengths. For example, in case (a), all numbers strictly between $99$ and $101$ would be possible.",
         r"(a) $1$, $100$",
         r"(b) $5$, $5$",
         r"(c) $3$, $7$"],
      steps=[r"The third side must be less than the sum of the two given lengths.",
             r"The longer given length must also be less than the sum of the shorter one and the third side. So the third side must be more than the difference of the two given lengths.",
             r"(a) $100 - 1 = 99$ and $100 + 1 = 101$. (b) $5 - 5 = 0$ and $5 + 5 = 10$. (c) $7 - 3 = 4$ and $7 + 3 = 10$."],
      answer=r"(a) All numbers strictly between $99$ and $101$. (b) All numbers strictly between $0$ and $10$. (c) All numbers strictly between $4$ and $10$."),
]

# ============================================================================================ MODULE 2
CONTENT["M2.S15.T15"] = [
    L("C48", [
        r"7.3 Construction of Triangles When Some Sides and Angles are Given",
        r"We have seen how to construct triangles when their sidelengths are given. Now, we will take up constructions where in place of some sidelengths, angle measures are given.",
        r"Two Sides and the Included Angle",
        r"How do we construct a triangle if two sides and the angle included between them are given? Here are some examples of measurements showing the included angle.",
        r"[[fig:two_sides_angle_examples]]",
        r"[[keep:C48.IMG2]]",
    ]),
    L("C49", [
        r"Let us take one of the given sides, $AB$, as the base of the triangle.",
        r"Step $1$: Construct a side $AB$ of length $5$ cm.",
        r"Step $2$: Construct $\angle A = 45^\circ$ by drawing the other arm of the angle.",
        r"Step $3$: Mark the point $C$ on the other arm such that $AC = 4$ cm.",
        r"Step $4$: Join $BC$ to get the required triangle.",
    ]),
    L("C50", [
        r"Triangles can be constructed when the following measurements are given:",
        r"(a) two of the sides and their included angle",
    ]),
]

CONTENT["M2.S16.T16"] = [
    Q(old=("C51", "C52"), cov="sas.construct", label="Construct AB = 5 cm, AC = 4 cm, angle A = 45 degrees",
      q=[r"Construct a triangle $ABC$ with $AB = 5$ cm, $AC = 4$ cm and $\angle A = 45^\circ$."],
      a=[r"Let us take one of the given sides, $AB$, as the base of the triangle.",
         r"Step $1$: Construct a side $AB$ of length $5$ cm.",
         r"Step $2$: Construct $\angle A = 45^\circ$ by drawing the other arm of the angle.",
         r"Step $3$: Mark the point $C$ on the other arm such that $AC = 4$ cm.",
         r"Step $4$: Join $BC$ to get the required triangle."]),
]

CONTENT["M2.S17.T17"] = [
    W(old=("C53", "C54"), cov="sas.FiOE1", figure_it_out=True, label="Figure it Out (Two sides and the included angle), Q1",
      q=[r"Construct triangles for the following measurements where the angle is included between the sides:",
         r"(a) $3$ cm, $75^\circ$, $7$ cm",
         r"(b) $6$ cm, $25^\circ$, $3$ cm",
         r"(c) $3$ cm, $120^\circ$, $8$ cm"],
      steps=[r"For each set, draw one side as the base $AB$. At $A$, use a protractor to draw the arm of the given angle. Mark $C$ on the arm at the length of the other side, and join $BC$.",
             r"(a) $AB = 3$ cm, $\angle A = 75^\circ$, $AC = 7$ cm. The side $BC$ measures about $6.9$ cm.",
             r"(b) $AB = 6$ cm, $\angle A = 25^\circ$, $AC = 3$ cm. The side $BC$ measures about $3.5$ cm.",
             r"(c) $AB = 3$ cm, $\angle A = 120^\circ$, $AC = 8$ cm. The side $BC$ measures about $9.8$ cm."],
      answer=r"All three triangles can be constructed. The third side is about (a) $6.9$ cm, (b) $3.5$ cm, (c) $9.8$ cm."),
    Q(old=("C55", "C56"), cov="sas.FiOE2", label="Math Talk: two sides and an angle with no triangle",
      q=[r"We have seen that triangles do not exist for all sets of sidelengths. Is there a combination of measurements in the case of two sides and the included angle where a triangle is not possible? Justify your answer using what you observe during construction."],
      a=[r"If the included angle is greater than or equal to $180^\circ$, then a triangle is not possible.",
         r"For example—",
         r"(a) $4$ cm, $210^\circ$, $6$ cm",
         r"(b) $3$ cm, $180^\circ$, $7$ cm"]),
]

CONTENT["M2.S18.T18"] = [
    L("C57", [
        r"Two Angles and the Included Side",
        r"In this case, we are given two angles and the side that is a part of both angles, which we call the included side. Here are some examples of such measurements:",
        r"[[fig:two_angles_side_examples]]",
        r"Let us take the given side as the base.",
        r"Step $1$: Draw the base $AB$ of length $5$ cm.",
        r"Step $2$: Draw $\angle A$ and $\angle B$ of measures $45^\circ$, and $80^\circ$ respectively.",
        r"Step $3$: The point of intersection of the two new line segments is the third vertex $C$.",
    ]),
    L("C58", [
        r"Triangles can be constructed when the following measurements are given:",
        r"(b) two angles and the included side",
    ]),
]

CONTENT["M2.S19.T19"] = [
    Q(old=("C59", "C60"), cov="asa.construct", label="Construct AB = 5 cm, angle A = 45 degrees, angle B = 80 degrees",
      q=[r"Construct a triangle $ABC$ where $AB = 5$ cm, $\angle A = 45^\circ$ and $\angle B = 80^\circ$."],
      a=[r"Let us take the given side as the base.",
         r"Step $1$: Draw the base $AB$ of length $5$ cm.",
         r"Step $2$: Draw $\angle A$ and $\angle B$ of measures $45^\circ$, and $80^\circ$ respectively.",
         r"Step $3$: The point of intersection of the two new line segments is the third vertex $C$."]),
]

CONTENT["M2.S20.T20"] = [
    W(old=("C61", "C62"), cov="asa.FiOF1", figure_it_out=True, label="Figure it Out (Two angles and the included side), Q1",
      q=[r"Construct triangles for the following measurements:",
         r"(a) $75^\circ$, $5$ cm, $75^\circ$",
         r"(b) $25^\circ$, $3$ cm, $60^\circ$",
         r"(c) $120^\circ$, $6$ cm, $30^\circ$"],
      steps=[r"For each set, draw the given side as the base $AB$. Draw the two given angles at $A$ and $B$ on the same side of it. The two arms meet at the third vertex $C$.",
             r"(a) $AB = 5$ cm, $\angle A = 75^\circ$, $\angle B = 75^\circ$. Then $\angle C = 30^\circ$, and $AC$ and $BC$ are each about $9.7$ cm.",
             r"(b) $AB = 3$ cm, $\angle A = 25^\circ$, $\angle B = 60^\circ$. Then $\angle C = 95^\circ$, $AC$ is about $2.6$ cm and $BC$ is about $1.3$ cm.",
             r"(c) $AB = 6$ cm, $\angle A = 120^\circ$, $\angle B = 30^\circ$. Then $\angle C = 30^\circ$, $AC = 6$ cm and $BC$ is about $10.4$ cm."],
      answer=r"All three triangles can be constructed. Their third angles are (a) $30^\circ$, (b) $95^\circ$, (c) $30^\circ$."),
]

CONTENT["M2.S21.T21"] = [
    L("C63", [
        r"Do triangles always exist?",
        r"As in the case when we are given all three sides, it turns out that there is not always a triangle for every combination of two angles and the included side.",
        r"Let us try to visualise such a situation. Once the base is drawn, try to imagine how the other sides should be so that they do not meet.",
        r"Here are some obvious examples.",
        r"[[keep:C63.IMG2]]",
        r"If the two angles are greater than or equal to a right angle ($90^\circ$), then it is clear that a triangle is not possible.",
    ]),
    L("C64", [
        r"Now we make one of the base angles an acute angle, say $40^\circ$. What are the possible values that the other angle should take so that the lines don’t meet?",
        r"[[fig:arm_at_40]]",
        r"It is clear that if the line from $B$ is ‘inclined’ sufficiently to the right, then it will not meet the line $l$.",
        r"[[fig:blue_line]]",
        r"The blue line is the line with the least rightward bend that doesn’t meet the line ‘$l$’",
        r"Visually, it is clear that the line that creates the smallest $\angle B$ has to be the one parallel to $l$. Let us call this parallel line $m$.",
        r"Can you tell the actual value of $\angle B$ be in this case?",
        r"[Hint: Note that $AB$ is the transversal.]",
        r"We have seen that when two lines are parallel, the internal angles on the same side of the transversal add up to $180^\circ$. So $\angle B = 140^\circ$.",
        r"So, for what values of $\angle B$, does a triangle not exist? Does the length $AB$ play any part here?",
        r"From the discussion above, it can be seen that the length $AB$ does not play any part in deciding the existence of a triangle. We can say that a triangle does not exist when $\angle B$ is greater than or equal to $140^\circ$.",
    ]),
    L("C65", [
        r"When the sum of two given angles is less than $180^\circ$, a triangle exists with these angles. If the sum is greater than or equal to $180^\circ$, there is no triangle with these angles.",
    ]),
]

CONTENT["M2.S22.T22"] = [
    Q(label="Math Talk: do two angles and a side always make a triangle",
      q=[r"Do triangles exist for every combination of two angles and their included side? Explore."],
      a=[r"As in the case when we are given all three sides, it turns out that there is not always a triangle for every combination of two angles and the included side."]),
    Q(label="Examples where a triangle is not possible",
      q=[r"Find examples of measurements of two angles with the included side where a triangle is not possible."],
      a=[r"Let us try to visualise such a situation. Once the base is drawn, try to imagine how the other sides should be so that they do not meet.",
         r"Here are some obvious examples.",
         r"If the two angles are greater than or equal to a right angle ($90^\circ$), then it is clear that a triangle is not possible."],
      afig="obvious_examples"),
    Q(old=("C66", "C67"), cov="ang.forty", label="The smallest angle at B beside 40 degrees",
      q=[r"Now we make one of the base angles an acute angle, say $40^\circ$.",
         r"It is clear that if the line from $B$ is ‘inclined’ sufficiently to the right, then it will not meet the line $l$.",
         r"(a) Try to find a possible $\angle B$ (marked in the figure) for this to happen.",
         r"(b) What could be smallest value of $\angle B$ for the lines to not meet?"],
      a=[r"The blue line is the line with the least rightward bend that doesn’t meet the line ‘$l$’",
         r"Visually, it is clear that the line that creates the smallest $\angle B$ has to be the one parallel to $l$. Let us call this parallel line $m$.",
         r"We have seen that when two lines are parallel, the internal angles on the same side of the transversal add up to $180^\circ$. So $\angle B = 140^\circ$.",
         r"From the discussion above, it can be seen that the length $AB$ does not play any part in deciding the existence of a triangle. We can say that a triangle does not exist when $\angle B$ is greater than or equal to $140^\circ$."],
      afig="blue_line_answer"),
]

CONTENT["M2.S23.T23"] = [
    Q(old=("C68", "C69"), cov="ang.FiOG1", figure_it_out=True, label="Figure it Out (Two angles), Q1",
      q=[r"For each of the following angles, find another angle for which a triangle is (a) possible, (b) not possible. Find at least two different angles for each category:",
         r"(a) $30^\circ$",
         r"(b) $70^\circ$",
         r"(c) $54^\circ$",
         r"(d) $144^\circ$"],
      a=[r"(a) $30^\circ$",
         r"Triangle is possible: Another angle should be less than $150^\circ$. It could be $50^\circ$ or $90^\circ$. Find the third angle in each case.",
         r"Triangle is not possible: Another angle should be greater than or equal to $150^\circ$. It could be $150^\circ$ or $170^\circ$.",
         r"(b) $70^\circ$",
         r"Triangle is possible: Another angle should be less than $110^\circ$. It could be $60^\circ$ or $80^\circ$. Find the third angle in each case.",
         r"Triangle is not possible: Another angle should be greater than or equal to $110^\circ$. It could be $140^\circ$ or $120^\circ$.",
         r"(c) $54^\circ$",
         r"Triangle is possible: Another angle should be less than $126^\circ$. It could be $90^\circ$ or $64^\circ$. Find the third angle in each case.",
         r"Triangle is not possible: Another angle should be greater than or equal to $126^\circ$. It could be $134^\circ$ or $154^\circ$.",
         r"(d) $144^\circ$",
         r"Triangle is possible: Another angle should be less than $36^\circ$. It could be $20^\circ$ or $35^\circ$. Find the third angle in each case.",
         r"Triangle is not possible: Another angle should be greater than or equal to $36^\circ$. It could be $36^\circ$ or $90^\circ$."]),
    Q(old=("C70", "C71"), cov="ang.FiOG2", figure_it_out=True, label="Figure it Out (Two angles), Q2",
      q=[r"Determine which of the following pairs can be the angles of a triangle and which cannot:",
         r"(a) $35^\circ$, $150^\circ$",
         r"(b) $70^\circ$, $30^\circ$",
         r"(c) $90^\circ$, $85^\circ$",
         r"(d) $50^\circ$, $150^\circ$"],
      a=[r"(a) This pair cannot form angles of a triangle.",
         r"(b) This pair of angles can be the angles of a triangle.",
         r"(c) This pair of angles can be the angles of a triangle.",
         r"(d) This pair cannot form angles of a triangle."]),
    Q(old=("C72", "C73"), cov="ang.FiOG3", label="A rule for the two angles",
      q=[r"Like the triangle inequality, can you form a rule that describes the two angles for which a triangle is possible?",
         r"Can the sum of the two angles be used for framing this rule?"],
      a=[r"Rules for two angles $A$ and $B$ to form a triangle is $0^\circ < A + B < 180^\circ$."]),
]

CONTENT["M2.S24.T24"] = [
    L("C74", [
        r"Let us take two angles, say $60^\circ$ and $70^\circ$, whose sum is less than $180^\circ$. Let the included side be $5$ cm.",
        r"The measurements might show that the sidelength has no effect (or a very small effect) on the third angle. With this observation, let us see if we can find the third angle without carrying out the construction and measurement.",
    ]),
    L("C75", [
        r"Consider a triangle $ABC$ with $\angle B = 50^\circ$ and $\angle C = 70^\circ$. Let us see how we can find $\angle A$ without construction.",
        r"We saw that the notion of parallel lines was useful to determine that the sum of any two angles of a triangle is less than $180^\circ$. Parallel lines can be used to find the third angle, $\angle BAC$ as well.",
        r"Let us suppose we construct a line $XY$ parallel to $BC$ through vertex $A$.",
        r"Since the line $XY$ is parallel to $BC$,",
        r"$\angle XAB = \angle B$ and $\angle YAC = \angle C$, because they are alternate angles of the transversals $AB$ and $AC$.",
        r"Therefore, $\angle XAB = 50^\circ$, and $\angle YAC = 70^\circ$. Can we find $\angle BAC$ from this?",
        r"We know that $\angle XAB$, $\angle YAC$ and $\angle BAC$ together form $180^\circ$. So",
        r"$\angle XAB + \angle YAC + \angle BAC = 180^\circ$",
        r"$50^\circ + \angle BAC + 70^\circ = 180^\circ$",
        r"$120^\circ + \angle BAC = 180^\circ$",
        r"Thus, $\angle BAC = 60^\circ$",
    ]),
    L("C76", [
        r"The sum of the angles of a triangle is always $180^\circ$.",
    ]),
]

CONTENT["M2.S25.T25"] = [
    W(old=("C77", "C78"), cov="third.same", label="The third angle for bases of 5 cm and 7 cm",
      q=[r"Let us take two angles, say $60^\circ$ and $70^\circ$, whose sum is less than $180^\circ$. Let the included side be $5$ cm.",
         r"What could the measure of the third angle be? Does this measure change if the base length is changed to some other value, say $7$ cm? Construct and find out."],
      steps=[r"Draw $AB = 5$ cm, an angle of $60^\circ$ at $A$ and an angle of $70^\circ$ at $B$. The arms meet at $C$.",
             r"Measure $\angle C$ with a protractor. It is $50^\circ$.",
             r"Draw it again with $AB = 7$ cm. The triangle is bigger, but $\angle C$ is still $50^\circ$."],
      answer=r"The third angle is $50^\circ$. It does not change when the base length is changed to $7$ cm."),
    Q(label="Does the third angle depend on the side",
      q=[r"In general, once the two angles are fixed, does the third angle depend on the included sidelength? Try with different pairs of angles and lengths."],
      a=[r"The measurements might show that the sidelength has no effect (or a very small effect) on the third angle."]),
    W(label="Math Talk: a relation between the three angles",
      q=[r"Try experimenting with different triangles to see if there is a relation between any two angles and the third one. To find this relation, what data will you keep track of and how will you organise the data you collect?"],
      steps=[r"Draw several triangles of different shapes and measure all three angles of each one.",
             r"Keep the data in a table with four columns: first angle, second angle, third angle, and the sum of the three.",
             r"For example, the three angles may be $60^\circ$, $70^\circ$, $50^\circ$; or $45^\circ$, $80^\circ$, $55^\circ$; or $40^\circ$, $50^\circ$, $90^\circ$; or $30^\circ$, $45^\circ$, $105^\circ$.",
             r"In every row the sum of the three angles is $180^\circ$. Small differences come from measuring."],
      answer=r"Sample answer: The third angle is what is left when the sum of the other two angles is taken away from $180^\circ$."),
    Q(old=("C79", "C80"), cov="third.parallel", label="Finding angle A without construction",
      q=[r"Consider a triangle $ABC$ with $\angle B = 50^\circ$ and $\angle C = 70^\circ$. Let us see how we can find $\angle A$ without construction."],
      qfig="triangle_50_70",
      a=[r"We saw that the notion of parallel lines was useful to determine that the sum of any two angles of a triangle is less than $180^\circ$. Parallel lines can be used to find the third angle, $\angle BAC$ as well.",
         r"Let us suppose we construct a line $XY$ parallel to $BC$ through vertex $A$.",
         r"Since the line $XY$ is parallel to $BC$, $\angle XAB = \angle B$ and $\angle YAC = \angle C$, because they are alternate angles of the transversals $AB$ and $AC$.",
         r"Therefore, $\angle XAB = 50^\circ$, and $\angle YAC = 70^\circ$. Can we find $\angle BAC$ from this?",
         r"We know that $\angle XAB$, $\angle YAC$ and $\angle BAC$ together form $180^\circ$. So",
         r"$\angle XAB + \angle YAC + \angle BAC = 180^\circ$",
         r"$50^\circ + \angle BAC + 70^\circ = 180^\circ$",
         r"$120^\circ + \angle BAC = 180^\circ$",
         r"Thus, $\angle BAC = 60^\circ$"]),
    Q(label="The new angles at A",
      q=[r"Let us suppose we construct a line $XY$ parallel to $BC$ through vertex $A$.",
         r"We can see new angles being formed here: $\angle XAB$, and $\angle YAC$. What are their values?"],
      qfig="parallel_through_a",
      a=[r"Since the line $XY$ is parallel to $BC$,",
         r"$\angle XAB = \angle B$ and $\angle YAC = \angle C$, because they are alternate angles of the transversals $AB$ and $AC$.",
         r"Therefore, $\angle XAB = 50^\circ$, and $\angle YAC = 70^\circ$."]),
    W(label="Construct the triangle and verify",
      q=[r"Now construct a triangle (taking $BC$ to be of any suitable length) and verify if this is indeed the case."],
      steps=[r"Draw $BC = 6$ cm.",
             r"Draw $\angle B = 50^\circ$ and $\angle C = 70^\circ$ on the same side of $BC$. The arms meet at $A$.",
             r"Measure $\angle BAC$ with a protractor."],
      answer=r"Sample answer: $\angle BAC$ measures $60^\circ$, the same as the value found using the parallel line."),
]

CONTENT["M2.S26.T26"] = [
    Q(old=("C81", "C82"), cov="third.FiOH1", figure_it_out=True, label="Figure it Out (Third angle), Q1",
      q=[r"Find the third angle of a triangle (using a parallel line) when two of the angles are:",
         r"(a) $36^\circ$, $72^\circ$",
         r"(b) $150^\circ$, $15^\circ$",
         r"(c) $90^\circ$, $30^\circ$",
         r"(d) $75^\circ$, $45^\circ$"],
      a=[r"Process for (a) is given. Try for rest.",
         r"(a) Consider $\triangle ABC$, Draw line $XY$ parallel to line $BC$ so $AB$ and $AC$ become transversals.",
         r"Therefore $\angle XAB = \angle B = 36^\circ$ and $\angle YAC = \angle C = 72^\circ$ (Alternate Angles)",
         r"On line $XY$ —",
         r"$\angle XAB + \angle BAC + \angle YAC = 180^\circ$",
         r"So, $\angle BAC = 72^\circ$",
         r"(b) $15^\circ$",
         r"(c) $60^\circ$",
         r"(d) $60^\circ$"]),
    Q(old=("C83", "C84"), cov="third.FiOH2", figure_it_out=True, label="Figure it Out (Third angle), Q2",
      q=[r"Can you construct a triangle all of whose angles are equal to $70^\circ$? If two of the angles are $70^\circ$ what would the third angle be? If all the angles in a triangle have to be equal, then what must its measure be? Explore and find out."],
      a=[r"• No, such triangle is not possible.",
         r"• $40^\circ$",
         r"• $60^\circ$"]),
    Q(old=("C85", "C86"), cov="third.FiOH3", figure_it_out=True, label="Figure it Out (Third angle), Q3",
      q=[r"Here is a triangle in which we know $\angle B = \angle C$ and $\angle A = 50^\circ$. Can you find $\angle B$ and $\angle C$?"],
      a=[r"$\angle B = \angle C = 65^\circ$"]),
]

CONTENT["M2.S27.T27"] = [
    L("C87", [
        r"Angle Sum Property",
        r"Consider a triangle $ABC$. To find the sum of its angles, we can use the same method of drawing a line parallel to the base: construct a line through $A$ that is parallel to $BC$.",
        r"We need to find $\angle A + \angle B + \angle C$.",
        r"We know that $\angle B = \angle XAB$, $\angle C = \angle YAC$.",
        r"So, $\angle A + \angle B + \angle C = \angle A + \angle XAB + \angle YAC$",
        r"$= 180^\circ$ as together they form a straight angle.",
        r"Thus we have proved that the sum of the three angles in any triangle is $180^\circ$! This rather surprising result is called the angle sum property of triangles.",
        r"[[fig:angle_sum_coloured]]",
        r"Fig. 7.7",
        r"Take some time to reflect upon how we figured out the angle sum property. In the beginning, the relationship between the third angle and the other two angles was not at all clear. However, a simple idea of drawing a line parallel to the base through the top vertex (as in Fig. 7.7) suddenly made the relationship obvious. This ingenious idea can be found in a very influential book in the history of mathematics called ‘The Elements’. This book is attributed to the Greek mathematician Euclid, who lived around $300$ BCE.",
        r"This solution is yet another example of how creative thinking plays a key role in mathematics!",
        r"There is a convenient way of verifying the angle sum property by folding a triangular cut-out of a paper.",
        r"[[fig:paper_fold]]",
    ]),
    L("C88", [
        r"Exterior Angles",
        r"The angle formed between the extension of a side of a triangle and the other side is called an exterior angle of the triangle. In this figure, $\angle ACD$ is an exterior angle.",
        r"Find $\angle ACD$, if $\angle A = 50^\circ$, and $\angle B = 60^\circ$.",
        r"From the angle sum property, we know that",
        r"$50^\circ + 60^\circ + \angle ACB = 180^\circ$",
        r"$110^\circ + \angle ACB = 180^\circ$",
        r"So, $\angle ACB = 70^\circ$",
        r"So, $\angle ACD = 180^\circ - 70^\circ = 110^\circ$,",
        r"since, $\angle ACB$ and $\angle ACD$ together form a straight angle.",
    ]),
    L("C89", [
        r"The angle formed between the extension of a side of a triangle and the other side is called an exterior angle of the triangle.",
        r"The sum of the angles of a triangle is always $180^\circ$.",
    ]),
]

CONTENT["M2.S28.T28"] = [
    Q(old=("C90", "C91"), cov="sum.property", label="The sum of the angles of any triangle",
      q=[r"What can we say about the sum of the angles of any triangle?"],
      a=[r"Consider a triangle $ABC$. To find the sum of its angles, we can use the same method of drawing a line parallel to the base: construct a line through $A$ that is parallel to $BC$.",
         r"We need to find $\angle A + \angle B + \angle C$.",
         r"We know that $\angle B = \angle XAB$, $\angle C = \angle YAC$.",
         r"So, $\angle A + \angle B + \angle C = \angle A + \angle XAB + \angle YAC$",
         r"$= 180^\circ$ as together they form a straight angle.",
         r"Thus we have proved that the sum of the three angles in any triangle is $180^\circ$! This rather surprising result is called the angle sum property of triangles."]),
    W(label="Verifying the angle sum by paper folding",
      q=[r"There is a convenient way of verifying the angle sum property by folding a triangular cut-out of a paper. Do you see how this shows that the sum of the angles in this triangle is $180^\circ$?"],
      qfig="paper_fold_question",
      steps=[r"The top corner is folded down so that its tip touches the base.",
             r"The two corners at the ends of the base are then folded in, so that they meet the top corner at the same point on the base.",
             r"Now the three angles of the triangle lie side by side along a straight edge, with no gap and no overlap."],
      answer=r"The three angles together make a straight angle, so their sum is $180^\circ$."),
    Q(old=("C92", "C93"), cov="ext.ex", label="Finding the exterior angle ACD",
      q=[r"Find $\angle ACD$, if $\angle A = 50^\circ$, and $\angle B = 60^\circ$."],
      a=[r"From the angle sum property, we know that",
         r"$50^\circ + 60^\circ + \angle ACB = 180^\circ$",
         r"$110^\circ + \angle ACB = 180^\circ$",
         r"So, $\angle ACB = 70^\circ$",
         r"So, $\angle ACD = 180^\circ - 70^\circ = 110^\circ$,",
         r"since, $\angle ACB$ and $\angle ACD$ together form a straight angle."]),
    W(label="The exterior angle and the two other angles",
      q=[r"Find the exterior angle for different measures of $\angle A$ and $\angle B$. Do you see any relation between the exterior angle and these two angles?",
         r"[Hint: From angle sum property, we have $\angle A + \angle B + \angle ACB = 180^\circ$.]",
         r"We also have $\angle ACD + \angle ACB = 180^\circ$, since they form a straight angle. What does this show?"],
      qfig="exterior_angle_plain",
      steps=[r"For $\angle A = 50^\circ$ and $\angle B = 60^\circ$: $\angle ACB = 70^\circ$ and $\angle ACD = 110^\circ$.",
             r"For $\angle A = 35^\circ$ and $\angle B = 45^\circ$: $\angle ACB = 100^\circ$ and $\angle ACD = 80^\circ$.",
             r"In every triangle, $\angle A + \angle B + \angle ACB = 180^\circ$ and $\angle ACD + \angle ACB = 180^\circ$.",
             r"Both sums are $180^\circ$ and both contain $\angle ACB$. So $\angle ACD = \angle A + \angle B$."],
      answer=r"Sample answer: The exterior angle is equal to the sum of the two angles of the triangle that are not next to it: $\angle ACD = \angle A + \angle B$."),
]

# ============================================================================================ MODULE 3
CONTENT["M3.S29.T29"] = [
    L("C94", [
        r"7.4 Constructions Related to Altitudes of Triangles",
        r"There is another set of useful measurements with respect to a triangle — the height of each of its vertices with respect to the opposite sides.",
        r"In the world around us, we talk of the heights of various objects: the height of a person, the height of a tree, the height of a building, etc. What do we mean by the word ‘height’?",
        r"Consider a triangle $ABC$. What is the height of the vertex $A$ from its opposite side $BC$, and how can it be measured?",
        r"Let $AD$ be the line segment from $A$ drawn perpendicular to $BC$. The length of $AD$ is the height of the vertex $A$ from $BC$. The line segment $AD$ is said to be one of the ‘altitudes’ of the triangle. The other altitudes are $BE$ and $CF$ in the figure below: the perpendiculars drawn from the other vertices to their respective opposite sides.",
        r"[[fig:three_altitudes]]",
        r"Whenever we use the word height of the triangle, we generally refer to the length of the altitude to whatever side we take as base (this altitude is $AD$ in the case of Fig. 7.8).",
    ]),
    L("C95", [
        r"What would the altitude from $A$ to $BC$ be in this triangle?",
        r"We extend $BC$ and then drop the perpendicular from $A$ to this line.",
        r"Altitudes Using Paper Folding",
    ]),
    L(None, [
        r"Construction of the Altitudes of a Triangle",
        r"Construct an arbitrary triangle. Label the vertices $A$, $B$, $C$ taking $BC$ to be the base.",
        r"Constructing the altitude using just a ruler is not accurate. To get a more precise angle of $90^\circ$, we use a set square along with a ruler.",
        r"Step $1$: Keep the ruler aligned to the base. Place the set square on the ruler as shown, such that one of the edges of the right angle touches the ruler.",
        r"[[fig:set_square_step_one]]",
        r"Step $2$: Slide the set square along the ruler till the vertical edge of the set square touches the vertex $A$.",
        r"[[fig:set_square_step_two]]",
        r"Step $3$: Draw the altitude to $BC$ through $A$ using the vertical edge of the set square.",
    ], name="Construction of the altitudes of a triangle", take=["C94.VID1"]),
    L("C96", [
        r"We see that this happens in triangles where one of the angles is a right angle.",
        r"Triangles having one right angle are called right-angled triangles or simply right triangles.",
        r"Altitude from $A$ to $BC$",
        r"[[fig:right_triangle]]",
    ]),
    L("C97", [
        r"An altitude of a triangle is a perpendicular line segment from a vertex to its opposite side.",
    ]),
]

CONTENT["M3.S30.T30"] = [
    Q(old=("C98", "C99"), cov="alt.obtuse", label="The altitude from A in an obtuse triangle",
      q=[r"What would the altitude from $A$ to $BC$ be in this triangle?"],
      a=[r"We extend $BC$ and then drop the perpendicular from $A$ to this line."]),
    W(label="An altitude by paper folding",
      q=[r"Cut out a paper triangle. Fix one of the sides as the base. Fold it in such a way that the resulting crease is an altitude from the top vertex to the base. Justify why the crease formed should be perpendicular to the base."],
      steps=[r"Fold the triangle so that one part of the base falls exactly on the other part of the base, with the crease passing through the top vertex.",
             r"Open the paper. The crease runs from the top vertex to the base.",
             r"The two angles between the crease and the base fitted exactly on each other, so they are equal.",
             r"Together they make a straight angle, so each of them is $180^\circ \div 2 = 90^\circ$."],
      answer=r"The crease makes two equal angles on a straight line, each $90^\circ$. So it is perpendicular to the base, and it is the altitude.",
      afig="paper_crease"),
    Q(label="Construct the altitude from A",
      q=[r"Construct an arbitrary triangle. Label the vertices $A$, $B$, $C$ taking $BC$ to be the base.",
         r"Construct the altitude from $A$ to $BC$."],
      a=[r"Constructing the altitude using just a ruler is not accurate. To get a more precise angle of $90^\circ$, we use a set square along with a ruler."]),
    Q(old=("C100", "C101"), cov="alt.setsquare", label="Using a set square and a ruler",
      q=[r"To get a more precise angle of $90^\circ$, we use a set square along with a ruler. Can you see how to do this?"],
      a=[r"Step $1$: Keep the ruler aligned to the base. Place the set square on the ruler as shown, such that one of the edges of the right angle touches the ruler.",
         r"Step $2$: Slide the set square along the ruler till the vertical edge of the set square touches the vertex $A$.",
         r"Step $3$: Draw the altitude to $BC$ through $A$ using the vertical edge of the set square."],
      afig="set_square_answer"),
    Q(old=("C102", "C103"), cov="alt.right", label="A side that is also an altitude",
      q=[r"Does there exist a triangle in which a side is also an altitude?",
         r"Visualise such a triangle and draw a rough diagram."],
      a=[r"We see that this happens in triangles where one of the angles is a right angle.",
         r"Triangles having one right angle are called right-angled triangles or simply right triangles."]),
]

CONTENT["M3.S31.T31"] = [
    L("C104", [
        r"7.5 Types of Triangles",
        r"In our study of triangles, we have encountered the following types of triangles; equilateral, isosceles, scalene and right-angled triangles.",
        r"The classification of triangles as equilateral and isosceles was based on equality of sides.",
        r"Equilateral triangles have sides of equal length. Isosceles triangles have two sides of equal length. Scalene triangles have sides of three different lengths.",
        r"Can a similar classification be done based on equality of angles? Is there any relation between these two classifications? We will answer these questions in a later chapter.",
    ]),
    L("C105", [
        r"We used angle measures when classifying a triangle as a right-angled triangle.",
        r"A classification of triangles based on their angle measures is acute-angled, right-angled and obtuse-angled. We have already seen what a right-angled triangle is. It is a triangle with one right angle. Similarly, an obtuse-angled triangle has one obtuse angle.",
        r"In an acute-angled triangle, all three angles are acute angles.",
    ]),
    L("C106", [
        r"Triangles are classified based on their angle measures as acute-angled, right-angled and obtuse-angled triangles.",
        r"Equilateral triangles have sides of equal length. Isosceles triangles have two sides of equal length. Scalene triangles have sides of three different lengths.",
    ]),
]

CONTENT["N4"] = [
    W(label="Any other type of triangle",
      q=[r"In our study of triangles, we have encountered the following types of triangles; equilateral, isosceles, scalene and right-angled triangles. Did you spot any other type of triangle?"],
      steps=[r"Some triangles in this chapter have one angle greater than $90^\circ$, for example the triangle with measurements $120^\circ$, $6$ cm, $30^\circ$.",
             r"Some have all three angles less than $90^\circ$, for example the triangle with angles $60^\circ$, $70^\circ$ and $50^\circ$."],
      answer=r"Sample answer: Yes, triangles with one angle greater than $90^\circ$ (obtuse-angled) and triangles with all angles less than $90^\circ$ (acute-angled)."),
    Q(label="Other types based on angle measures",
      q=[r"We used angle measures when classifying a triangle as a right-angled triangle.",
         r"What are the other types of triangles based on angle measures?"],
      a=[r"A classification of triangles based on their angle measures is acute-angled, right-angled and obtuse-angled. We have already seen what a right-angled triangle is. It is a triangle with one right angle. Similarly, an obtuse-angled triangle has one obtuse angle."]),
    Q(label="Math Talk: what an acute-angled triangle is",
      q=[r"What could an acute-angled triangle be? Can we define it as a triangle with one acute angle? Why not?"],
      a=[r"In an acute-angled triangle, all three angles are acute angles."]),
]

CONTENT["M3.S32.T32"] = [
    W(old=("C107", "C108"), cov="types.FiOI1", figure_it_out=True, label="Figure it Out (Types of triangles), Q1",
      q=[r"Construct a triangle $ABC$ with $BC = 5$ cm, $AB = 6$ cm, $CA = 5$ cm. Construct an altitude from $A$ to $BC$."],
      steps=[r"The longest side is $6$ cm and $6 < 5 + 5$, so the triangle exists.",
             r"Draw $BC = 5$ cm. Draw an arc of radius $6$ cm from $B$ and an arc of radius $5$ cm from $C$. The arcs meet at $A$. Join $AB$ and $AC$.",
             r"Keep a ruler along $BC$ and slide a set square on it till its vertical edge touches $A$.",
             r"Draw the line from $A$ to $BC$ along that edge, and call the point where it meets $BC$ as $D$."],
      answer=r"$AD$ is the altitude from $A$ to $BC$. It measures about $4.8$ cm."),
    W(old=("C109", "C110"), cov="types.FiOI2", figure_it_out=True, label="Figure it Out (Types of triangles), Q2",
      q=[r"Construct a triangle $TRY$ with $RY = 4$ cm, $TR = 7$ cm, $\angle R = 140^\circ$. Construct an altitude from $T$ to $RY$."],
      steps=[r"Draw $RY = 4$ cm. At $R$, draw an angle of $140^\circ$ and mark $T$ on its arm so that $TR = 7$ cm. Join $TY$.",
             r"The angle at $R$ is obtuse, so extend the side $YR$ beyond $R$.",
             r"Keep a ruler along this line and slide a set square on it till its vertical edge touches $T$. Draw the perpendicular $TD$ to the extended line."],
      answer=r"$TD$ is the altitude from $T$ to $RY$. It falls outside the triangle and measures about $4.5$ cm."),
    W(old=("C111", "C112"), cov="types.FiOI3", figure_it_out=True, label="Figure it Out (Types of triangles), Q3",
      q=[r"Construct a right-angled triangle $\triangle ABC$ with $\angle B = 90^\circ$, $AC = 5$ cm. How many different triangles exist with these measurements?",
         r"[Hint: Note that the other measurements can take any values. Take $AC$ as the base. What values can $\angle A$ and $\angle C$ take so that the other angle is $90^\circ$?]"],
      steps=[r"Take $AC = 5$ cm as the base. Since $\angle B = 90^\circ$, the other two angles add up to $180^\circ - 90^\circ = 90^\circ$.",
             r"Choose $\angle A = 30^\circ$, so that $\angle C = 60^\circ$. Draw these angles at $A$ and $C$. The arms meet at $B$.",
             r"Choosing $\angle A = 45^\circ$ and $\angle C = 45^\circ$, or $\angle A = 70^\circ$ and $\angle C = 20^\circ$, gives other triangles.",
             r"$\angle A$ can be any value between $0^\circ$ and $90^\circ$, and then $\angle C = 90^\circ - \angle A$."],
      answer=r"Infinitely many different triangles exist with these measurements."),
    W(old=("C113", "C114"), cov="types.FiOI4", figure_it_out=True, label="Figure it Out (Types of triangles), Q4",
      q=[r"Through construction, explore if it is possible to construct an equilateral triangle that is (i) right-angled (ii) obtuse-angled. Also construct an isosceles triangle that is (i) right-angled (ii) obtuse-angled."],
      steps=[r"Construct an equilateral triangle with a compass and measure its angles. Each one is $60^\circ$.",
             r"So an equilateral triangle has no right angle and no obtuse angle.",
             r"Isosceles and right-angled: draw two sides of $4$ cm with an angle of $90^\circ$ between them, and join the ends. The other two angles are $45^\circ$ each.",
             r"Isosceles and obtuse-angled: draw two sides of $5$ cm with an angle of $120^\circ$ between them, and join the ends. The other two angles are $30^\circ$ each."],
      answer=r"An equilateral triangle cannot be right-angled or obtuse-angled. An isosceles triangle can be right-angled ($90^\circ$, $45^\circ$, $45^\circ$) and can be obtuse-angled ($120^\circ$, $30^\circ$, $30^\circ$)."),
]

# ============================================================================================ MODULE 4
CONTENT["M4.S33.T33"] = [
    L("C115", [
        r"It’s Puzzle Time!",
        r"Shortest Path in a Box!",
        r"There is a spider in a corner of a box. It wants to reach the farthest opposite corner (marked in the figure). Since it cannot fly, it can reach the opposite point only by walking on the surfaces of the box.",
        r"Hint:",
        r"[[fig:spider_hint]]",
    ]),
]

CONTENT["N5"] = [
    W(label="Puzzle: the shortest path for the spider",
      q=[r"There is a spider in a corner of a box. It wants to reach the farthest opposite corner (marked in the figure). Since it cannot fly, it can reach the opposite point only by walking on the surfaces of the box. What is the shortest path it can take?"],
      take_q=["C115.IMG2"],
      steps=[r"The spider walks across two faces of the box. Open out those two faces so that they lie flat, side by side.",
             r"On a flat surface the shortest path between two points is the straight line, so join the two corners with a straight line.",
             r"For the box in the picture ($6$ cm, $4$ cm and $3$ cm), the three ways of opening out two faces give rectangles of $6$ cm by $7$ cm, $4$ cm by $9$ cm and $3$ cm by $10$ cm.",
             r"The straight lines from corner to corner in these rectangles are about $9.2$ cm, $9.8$ cm and $10.4$ cm long."],
      answer=r"The shortest path is a straight line across two faces opened out flat. For this box it is about $9.2$ cm long."),
    W(old="C116", label="Puzzle: try it on a cardboard box",
      q=[r"Take a cardboard box and mark the path that you think is the shortest from one corner to its opposite corner. Compare the length of this path with that of the paths made by your friends."],
      steps=[r"Mark two opposite corners of the box and draw the path that you think is the shortest.",
             r"Measure its length with a thread and a ruler.",
             r"Open out the box so that two faces lie flat, join the two corners with a ruler, and measure this straight line.",
             r"Compare it with your path and with the paths of your friends."],
      answer=r"Sample answer: The shortest path is a straight line across two faces when they are laid flat. On a box of $6$ cm, $4$ cm and $3$ cm it is about $9.2$ cm, while a path along three edges is $13$ cm."),
]

CONTENT["M4.S34.T34"] = [
    L("C117", [
        r"SUMMARY",
        r"• Use of a compass simplifies the construction of triangles when the sidelengths are given.",
        r"• A set of three lengths where the length of each is smaller than the sum of the other two is said to satisfy the triangle inequality.",
        r"• Sidelengths of a triangle satisfy triangle inequality, and, if a given set of lengths satisfy the triangle inequality, a triangle can be constructed with those sidelengths.",
        r"• Triangles can be constructed when the following measurements are given:",
        r"(a) two of the sides and their included angle",
        r"(b) two angles and the included side",
        r"• The sum of the angles of a triangle is always $180^\circ$.",
        r"• An altitude of a triangle is a perpendicular line segment from a vertex to its opposite side.",
        r"• Equilateral triangles have sides of equal length. Isosceles triangles have two sides of equal length. Scalene triangles have sides of three different lengths.",
        r"• Triangles are classified based on their angle measures as acute-angled, right-angled and obtuse-angled triangles.",
    ]),
]


# ============================================================================================ new pictures
def fig(title, page, alt, text, draw, checks, avoid):
    return {"title": title, "page": page, "alt": alt, "text": text, "draw": draw, "checks": checks, "avoid": avoid}


_ROUGH_ALT = "A hand-drawn rough triangle ABC with AB 15 cm, BC 10 cm and AC 30 cm."
_ROUGH_DRAW = ("A freehand-style sketch of a long thin triangle in black. Vertex A is at the upper left, vertex B is below "
               "it near the middle bottom, vertex C is at the lower right. Side AB is labelled 15 cm, side BC is labelled "
               "10 cm and side AC (the long side) is labelled 30 cm. Caption below: Fig. 7.4. It is a rough sketch, so "
               "the sides are not drawn to scale.")
_BLUE_ALT = ("A base AB with a line l from A at 40 degrees, and several rays from B leaning to the right; the steepest of "
             "them is blue and parallel to l.")
_BLUE_DRAW = ("Horizontal segment AB, A on the left and B on the right. From A a black ray goes up to the right at 40 "
              "degrees to AB, ending in an arrowhead labelled C, with the letter l beside it and an arc labelled 40° at A. "
              "From B draw four rays going up to the right, all of the same length with arrowheads. The steepest is blue "
              "and makes 40 degrees with the line AB produced beyond B, so it is exactly parallel to l. The other three "
              "are black and make about 34, 29 and 24 degrees with AB produced. A plain arc at B marks the angle between "
              "BA and the blue ray.")
_FOLD_ALT = "Three stages of folding a paper triangle until its three corners meet on the base and it becomes a rectangle."
_FOLD_DRAW = ("Three drawings of a cream-coloured paper triangle, one below the other. First: a flat triangle with a long "
              "horizontal base, a sharp left corner and its top vertex towards the right. Second: the top corner is folded "
              "down along a crease parallel to the base (halfway up) so that its tip touches the base directly below it. "
              "Third: the left and right corners are also folded in so that their tips meet the folded top tip at the same "
              "point on the base, giving a rectangle with the three corner angles side by side along its bottom edge.")

FIGURES = {
    "four_triangles": fig(
        "Triangles of various shapes", 1,
        "Four triangles of different shapes named triangle ABC, YZX, WUV and BAU.",
        ["A", "B", "C", "∆ABC", "X", "Y", "Z", "∆YZX", "U", "V", "W", "∆WUV", "B", "A", "U", "∆BAU"],
        "Four black outline triangles in one row, each with its vertices labelled and its name written below. First: A at "
        "the top, B at the lower left, C at the lower right, name ∆ABC. Second: a wide triangle with X at the top, Y at the "
        "lower left, Z at the lower right, name ∆YZX. Third: U at the top, V at the lower left, W at the right, name ∆WUV. "
        "Fourth: B at the top, A at the lower left, U at the lower right, name ∆BAU. The four shapes are all different.",
        ["Four triangles", "Each vertex letter matches the name written under its triangle"],
        ["any side lengths or angle values"]),
    "ruler_trial": fig(
        "Trying the third point with a ruler", 2,
        "Triangle ABC with AB 4 cm, AC 4 cm and the third side dashed and marked 4 cm with a question mark.",
        ["A", "B", "C", "4 cm", "4 cm", "4 cm?"],
        "Horizontal solid segment AB labelled 4 cm. A solid segment AC from A, at 73 degrees to AB, of the same length as "
        "AB, labelled 4 cm. A dashed segment from C to B labelled 4 cm?. The dashed side is visibly longer than the other "
        "two.", ["AC equals AB in length", "BC is visibly longer than AB"], ["compass arcs", "an equilateral triangle"]),
    "arc_from_a": fig(
        "An arc of radius 4 cm from A", 2,
        "Segment AB of 4 cm with a long arc centred at A drawn above it; the rest of the circle is dashed.",
        ["A", "B", "4 cm"],
        "Horizontal segment AB labelled 4 cm, with a dot at A. A circle centred at A with radius AB drawn dashed. The part "
        "of the circle from directly above A down to about 25 degrees above AB is drawn solid.",
        ["The circle passes through B", "The solid arc is above AB"], ["a second circle", "a point C"]),
    "two_arcs_c": fig(
        "Two arcs of radius 4 cm meeting at C", 3,
        "Segment AB of 4 cm with arcs of equal radius from A and from B meeting at C above it.",
        ["A", "B", "C", "4 cm"],
        "Horizontal segment AB labelled 4 cm with dots at A and B. Draw an arc centred at A with radius AB and an arc "
        "centred at B with the same radius; they cross at a point C above the middle of AB. Mark and label C. Do not "
        "draw AC or BC.", ["C is the same distance from A and B as AB"], ["lengths written for AC or BC"]),
    "three_stages": fig(
        "Fig. 7.1, 7.2 and 7.3: base, first arc, second arc", 4,
        "Three stages: the base AB, then a circle of radius 5 cm around A, then also a circle of radius 6 cm around B.",
        ["Fig. 7.1", "Fig. 7.2", "Fig. 7.3", "A", "B", "4 cm", "5 cm", "6 cm"],
        "Three panels side by side. Fig. 7.1: a horizontal segment AB of 4 units with a dot at each end, labelled 4 cm. "
        "Fig. 7.2: the same base with a dashed circle centred at A of radius 5 units; the part above the base near the "
        "top is a solid arc; a double arrow from A to the circle is labelled 5 cm. Fig. 7.3: the same with also a dashed "
        "circle centred at B of radius 6 units, with a solid arc crossing the first solid arc; a double arrow from B to "
        "that circle is labelled 6 cm.",
        ["The two solid arcs cross above the base, 5 units from A and 6 units from B", "Drawn to scale"],
        ["the sides AC and BC joined"]),
    "circle_points": fig(
        "Isosceles and equilateral triangles in two circles", 28,
        "Two equal circles through each other's centres A and B, with crossing points C and D and further points on each "
        "circle joined to A and B.",
        ["A", "B", "C", "D", "C₁", "C₂", "C₃", "D₁", "D₂", "D₃"],
        "Two circles of radius 1 with centres A (0,0) and B (1,0). C is the upper crossing point (0.5, 0.866) and D the "
        "lower one (0.5, -0.866). On the circle centred at B mark C₁, C₂, C₃ at 100, 80 and 60 degrees measured at B. On "
        "the circle centred at A mark D₁, D₂, D₃ at 80, 100 and 120 degrees measured at A. Draw solid segments AB, AC, "
        "BC, AD, BD. Draw dashed segments from A and from B to each of C₁, C₂, C₃.",
        ["C₁, C₂, C₃ lie on the circle centred at B", "D₁, D₂, D₃ lie on the circle centred at A",
         "ABC and ABD are equilateral"], ["tick marks that are not true", "lengths"]),
    "arcs_2_3_6": fig(
        "Arcs of 2 cm and 3 cm on a base of 6 cm", 6,
        "A base of 6 cm with an arc of radius 2 cm from one end and an arc of radius 3 cm from the other, not meeting.",
        ["A", "B", "2 cm", "3 cm", "6 cm"],
        "Horizontal segment AB of 6 units labelled 6 cm. An arc centred at A with radius 2 units and an arc centred at B "
        "with radius 3 units, drawn above and below the segment. Label the radii 2 cm and 3 cm. A gap of 1 unit is left "
        "on the segment between the two arcs and is highlighted.",
        ["The arcs do not touch", "The gap is one unit"], ["a third vertex"]),
    "tent_tree_pole": fig(
        "The red path and the yellow path", 7,
        "A tree, a tent and a pole, with a red straight path from the tent to the tree and a yellow path through the pole.",
        ["tree", "pole", "tent"],
        "A palm tree on the left, a small tent on the right and a thin upright pole further back in the middle. A straight "
        "red line on the ground joins the entrance of the tent to the foot of the tree. A yellow path goes in a straight "
        "line from the tent to the foot of the pole and then in a straight line to the foot of the tree. Label tree, pole "
        "and tent.", ["The red path is one straight segment", "The yellow path bends at the pole"],
        ["any distances"]),
    "rough_diagram": fig("Fig. 7.4: rough diagram", 7, _ROUGH_ALT, ["A", "B", "C", "15 cm", "10 cm", "30 cm", "Fig. 7.4"],
                         _ROUGH_DRAW, ["15 cm on AB, 10 cm on BC, 30 cm on AC"], ["accurate scale drawing marks"]),
    "rough_diagram_question": fig("Fig. 7.4: rough diagram for rearranging", 7, _ROUGH_ALT,
                                  ["A", "B", "C", "15 cm", "10 cm", "30 cm", "Fig. 7.4"], _ROUGH_DRAW,
                                  ["15 cm on AB, 10 cm on BC, 30 cm on AC"], ["any comparison or answer"]),
    "circle_at_a": fig(
        "Circle of radius 4 cm on a base of 8 cm", 10,
        "A base AB of 8 cm with a circle of radius 4 cm around A meeting AB at X.",
        ["A", "B", "X", "4 cm", "8 cm"],
        "Horizontal segment AB of 8 units. A circle centred at A with radius 4 units, crossing AB at its midpoint X. A "
        "dimension arrow from A to X labelled 4 cm and a longer one from A to B labelled 8 cm.",
        ["X is the midpoint of AB"], ["a circle around B", "the length BX"]),
    "circles_cross_458": fig(
        "Fig. 7.5: circles intersecting each other at two points", 11,
        "Circles of radius 4 cm around A and 5 cm around B, with AB 8 cm, crossing at two points.",
        ["A", "B", "X", "4 cm", "5 cm"],
        "Segment AB of 8 units. A circle centred at A of radius 4 units and a circle centred at B of radius 5 units; they "
        "cross at two points, one above and one below AB. X is where the first circle meets AB. Dashed segments join A "
        "and B to the upper crossing point. Dimension arrows labelled 4 cm (radius at A) and 5 cm (radius at B).",
        ["Two crossing points", "Drawn to scale"], ["any sum or comparison"]),
    "three_cases_plain": fig(
        "Three cases for two circles", 12,
        "Three pairs of circles on a segment AB: touching, apart, and crossing.",
        ["A", "B", "Case 1: Circles touch each other", "Case 2: Circles do not intersect",
         "Case 3: Circles intersect each other internally"],
        "Three panels, each with a small circle centred at A and a larger circle centred at B and the segment AB. Case 1: "
        "the circles touch at one point on AB. Case 2: there is a gap between the circles. Case 3: the circles cross in "
        "two points. Write the case caption under each panel.",
        ["Touching, separate and crossing, in that order"], ["any equation or inequality", "ticks or crosses"]),
    "circles_apart": fig(
        "Circles that do not intersect", 13,
        "Two circles centred at A and B with a gap between them.", ["A", "B"],
        "Segment AB with a small circle centred at A and a larger circle centred at B. The two radii together are shorter "
        "than AB, so there is a clear gap between the circles.", ["The circles do not touch"],
        ["any equation or inequality"]),
    "case3_radii": fig(
        "Case 3: radius 1 and radius 2 overlap on AB", 13,
        "Two crossing circles with arrows showing radius 1 from A and radius 2 from B overlapping along AB.",
        ["A", "B", "radius 1", "radius 2"],
        "A smaller circle centred at A and a larger circle centred at B that cross in two points, with segment AB. Above "
        "AB a double arrow from A to the right edge of the small circle is labelled radius 1. Below AB a double arrow "
        "from the left edge of the large circle to B is labelled radius 2. Dashed upright guide lines show that the two "
        "arrows overlap.", ["radius 1 plus radius 2 is longer than AB"], ["numbers"]),
    "two_sides_angle_examples": fig(
        "Examples of two sides and the included angle", 15,
        "Three triangles, each with two side lengths and the angle between them marked.",
        ["4 cm", "3 cm", "60°", "5 cm", "6 cm", "30°", "2 cm", "3 cm", "40°"],
        "Three triangles in a row, drawn to scale. First: base 4 cm, left side 3 cm, angle 60° between them at the lower "
        "left. Second: base 5 cm, slanting side 6 cm, angle 30° between them at the lower right. Third: sides 2 cm and "
        "3 cm meeting at the top with an angle of 40° between them. Leave the third side of each unlabelled.",
        ["Each angle is between the two labelled sides"], ["the length of the third side"]),
    "two_angles_side_examples": fig(
        "Examples of two angles and the included side", 16,
        "Three triangles, each with one side length and the two angles at its ends marked.",
        ["40°", "5 cm", "50°", "30°", "4 cm", "45°", "20°", "6 cm", "50°"],
        "Three triangles in a row, drawn to scale. First: base 5 cm with angles 40° and 50° at its ends. Second: base "
        "4 cm with angles 30° and 45° at its ends. Third: a slanting side of 6 cm with an angle of 20° at its upper end "
        "and 50° at its lower end.", ["Each labelled side joins the two marked angles"], ["other side lengths"]),
    "arm_at_40": fig(
        "One base angle of 40 degrees", 17,
        "A base AB with a line l rising from A at 40 degrees towards C.", ["A", "B", "C", "l", "40°"],
        "Horizontal segment AB. From A a straight ray rises to the right at 40 degrees to AB, ending in an arrowhead "
        "labelled C, with the letter l beside the ray and an arc labelled 40° at A.", ["The angle at A is 40°"],
        ["any ray at B"]),
    "blue_line": fig("Lines from B that do not meet l", 18, _BLUE_ALT, ["A", "B", "C", "l", "40°"], _BLUE_DRAW,
                     ["The blue ray is parallel to l", "No ray from B meets l"], ["the value of angle B"]),
    "obvious_examples": fig(
        "Angles for which no triangle is possible", 17,
        "Three bases with arms that never meet: two obtuse angles, a right and an obtuse angle, and two right angles.",
        [],
        "Three drawings in a row, each a horizontal base with an arm rising from each end, ending in an arrowhead. First: "
        "both arms lean outwards (both angles obtuse). Second: the left arm is upright with a right-angle square, the "
        "right arm leans outwards. Third: both arms are upright with right-angle squares.",
        ["In no drawing do the arms meet"], ["degree values"]),
    "blue_line_answer": fig("The parallel line from B", 18, _BLUE_ALT, ["A", "B", "C", "l", "m", "40°", "140°"],
                            _BLUE_DRAW + " Also label the blue ray m and write 140° beside the arc at B.",
                            ["The blue ray m is parallel to l", "40° and 140° add to 180°"], ["rays that meet l"]),
    "triangle_50_70": fig(
        "Triangle ABC with angles 50 and 70 degrees", 19,
        "Triangle ABC with 50 degrees marked at B and 70 degrees at C.", ["A", "B", "C", "50°", "70°"],
        "Triangle with horizontal base BC and A at the top, drawn to scale with 50° at B and 70° at C, each shown by an "
        "arc and its value. No mark or value at A.", ["Angle B is 50° and angle C is 70°"],
        ["the value 60°", "a parallel line"]),
    "parallel_through_a": fig(
        "Fig. 7.6: a line through A parallel to BC", 19,
        "Triangle ABC with 50 degrees at B and 70 degrees at C, and a line XY through A parallel to BC.",
        ["X", "Y", "A", "B", "C", "50°", "70°", "Fig. 7.6"],
        "Triangle with horizontal base BC, 50° at B and 70° at C, A at the top. A straight line through A parallel to BC "
        "with a dot X on the left and a dot Y on the right. A plain arc marks angle BAC. Caption Fig. 7.6.",
        ["XY is parallel to BC"], ["values for angles XAB, BAC or YAC"]),
    "angle_sum_coloured": fig(
        "Fig. 7.7: the angle sum property", 21,
        "Triangle ABC with a line XY through A; equal angles share a colour.",
        ["X", "Y", "A", "B", "C", "Fig. 7.7"],
        "Triangle with horizontal base BC and A at the top; a straight line through A parallel to BC with dots X (left) "
        "and Y (right). Fill angle B and angle XAB red. Fill angle C and angle YAC green. Fill angle BAC brown. Caption "
        "Fig. 7.7.", ["Angle XAB equals angle B", "Angle YAC equals angle C"], ["degree values"]),
    "paper_fold": fig("Folding a paper triangle", 21, _FOLD_ALT, [], _FOLD_DRAW,
                      ["The three corner tips meet at one point on the base"], ["degree values"]),
    "paper_fold_question": fig("Paper folding to look at", 21, _FOLD_ALT, [], _FOLD_DRAW,
                               ["The three corner tips meet at one point on the base"],
                               ["degree values", "the words straight angle"]),
    "exterior_angle_plain": fig(
        "Exterior angle ACD", 22,
        "Triangle ABC with side BC extended to D and the exterior angle at C marked.", ["A", "B", "C", "D"],
        "Triangle with horizontal base BC and A at the top. Extend BC beyond C to a dot D. Mark angle ACD with an arc.",
        ["B, C and D are in one straight line"], ["any degree value", "any equation"]),
    "three_altitudes": fig(
        "The altitudes BE and CF", 23,
        "Triangle ABC with the altitude BE to side AC and the altitude CF to side AB.", ["A", "B", "C", "E", "F"],
        "Triangle with horizontal base BC and A at the top right. Draw the segment from B perpendicular to AC meeting it "
        "at E, and the segment from C perpendicular to AB meeting it at F. Mark right-angle squares at E and F.",
        ["BE is perpendicular to AC", "CF is perpendicular to AB"], ["lengths"]),
    "set_square_step_one": fig(
        "Step 1: the set square on the ruler", 24,
        "A ruler along the base of triangle ABC with a set square standing on it to the left of B.", ["A", "B", "C"],
        "Triangle ABC with horizontal base BC. A ruler lies just below the base with its top edge along line BC and "
        "extends to the left of B. A right-angled set square stands on the ruler to the left of the triangle, one edge of "
        "its right angle on the ruler and the other edge vertical, facing the triangle.",
        ["The set square rests on the ruler", "Its vertical edge is perpendicular to BC"], ["the altitude"]),
    "set_square_step_two": fig(
        "Step 2: the set square slid to A", 24,
        "The set square slid along the ruler until its vertical edge touches the vertex A.", ["A", "B", "C"],
        "The same triangle and ruler, with the set square slid to the right so that its vertical edge passes through A.",
        ["The vertical edge touches A", "The base of the set square is on the ruler"], ["a drawn altitude"]),
    "set_square_answer": fig(
        "Sliding the set square: before and after", 24,
        "Two stages: the set square placed on the ruler, then slid until its vertical edge touches A.", ["A", "B", "C"],
        "Two drawings one above the other. Top: triangle ABC with base BC, a ruler along the base, and a set square "
        "standing on the ruler to the left of B with its vertical edge towards the triangle. Bottom: the set square slid "
        "right until its vertical edge passes through A.", ["In both, the set square rests on the ruler"],
        ["any measurement"]),
    "right_triangle": fig(
        "Altitude from A to BC in a right triangle", 24,
        "A right-angled triangle ABC with the right angle at B, so that side AB is the altitude from A to BC.",
        ["A", "B", "C"],
        "Triangle with A at the top left, B at the bottom left and C at the bottom right. AB is vertical and BC is "
        "horizontal, with a right-angle square at B.", ["Right angle at B"], ["lengths"]),
    "paper_crease": fig(
        "A fold that makes an altitude", 23,
        "A paper triangle with a crease from the top vertex meeting the base at a right angle.", ["90°", "90°"],
        "A paper triangle with a horizontal base. A dashed crease runs from the top vertex straight down to the base. On "
        "both sides of the crease at the base draw a small right-angle square, each labelled 90°. A small curved arrow "
        "shows one end of the base folding onto the other part of the base.",
        ["The crease is perpendicular to the base"], ["a slanting crease"]),
    "spider_hint": fig(
        "Hint: one face of the box opened out", 27,
        "A box with one face opened out flat, a spider in one corner of the box and the target point on the flat face.",
        ["Hint:"],
        "An open cardboard box seen from the front. One side face is unfolded so that it lies flat to the left, in line "
        "with the bottom of the box. A small spider sits in the lower right corner of the box. The target point, shown "
        "with short orange rays, is at the far end of the unfolded face. A thought bubble surrounds the drawing.",
        ["One face is flat beside the box"], ["a drawn path", "any lengths"]),
}

DROP = {}

NOTES = [
    r"Book slip kept as printed (page 158): 'sum of the the two smaller lengths < longest length'.",
    r"Book slips kept as printed: 'longest of the given length' (page 157), 'What could be smallest value of angle B' (page 162), 'Can you tell the actual value of angle B be in this case?' (page 163).",
    r"Answer pages, slips kept as printed: 'A triangle cannot exists' (page 159, Q1b), 'are isosceles triangle' and 'are equilateral triangle' (page 151, Q2).",
    r"Answer pages, page 154 Q3: NCERT's answer only lists two sets (7, 10, 15; 12, 14, 18) and does not say yes or no. Kept as printed. The worked reasoning sits under the next question.",
    r"Answer pages, page 161: NCERT says no triangle when the included angle is 180 degrees or more; it does not mention 0 degrees. Kept as printed.",
    r"Answer pages, page 151 Q2: the answer drawing of the three circles uses the labels C and D differently from the question drawing (where C is a centre). The new answer picture shows only the two-circle case.",
    r"Pages 155, 161, 162 and 170: where the book's running text answers a marked question, that text is used as the answer even when it answers only in part (for example 'Why not?' about the acute-angled triangle is not explained).",
    r"Old videos use examples that are not in the book and call them 'a question from your book': the tent paths of 28 m, 24 m and 26 m; 6 cm, 5 cm and 30 degrees; 120 and 144 degrees; a second exterior-angle case of 75 and 45 degrees; the sets in the two types-of-triangle videos.",
    r"The spider video and the two spider pictures use a 6 cm by 4 cm by 3 cm box; the book gives no sizes. The written answers use the same box.",
    r"Old pictures that differ from their video: the circle cases picture uses 3,5 / 2,5 / 5,6 while its video uses 3,6,9 / 3,4,8 / 4,5,8; the two-big-angles diagram shows 100 and 95 degrees while its video uses 120 and 144.",
    r"The existing picture of the 40 degree question does not write the letter l on the ray that the question calls line l.",
    r"The video on drawing a height with a set square moved with its text to a new concept, 'Construction of the altitudes of a triangle', so that the lesson follows the book order.",
]
