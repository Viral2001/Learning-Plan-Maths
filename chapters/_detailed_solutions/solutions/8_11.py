# Class 8 Chapter 11, Exploring Some Geometric Themes
S = {}

S["M2.S14.T14.C77"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to explain what a net of a cube is.",
        r"A net of a solid is the flat shape we get when we unfold the solid onto a plane. Folding the net back along its edges builds the solid again.",
        r"A cube has $6$ square faces, all of the same size. So its net has $6$ equal squares joined edge to edge.",
        r"Fig. 4.1 is one such net: a column of $4$ squares, with $1$ extra square on the left and $1$ on the right of the third square from the top.",
        r"To fold it, keep the third square of the column as the base. Fold up the squares on its left, right, above and below it to make the four walls.",
        r"The last square at the top of the column then folds over to become the lid. All $6$ faces are covered, with no gap and no overlap.",
        r"This is not the only net: different arrangements of $6$ squares can also fold into a cube.",
    ],
    answer=r"A net of a cube is a flat arrangement of $6$ equal squares joined edge to edge that folds into a cube, such as the one shown in Fig. 4.1.",
)

S["M2.S17.T17.C93"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to check whether a regular tetrahedron has any nets other than the two that work.",
        r"A regular tetrahedron has $4$ faces, all equilateral triangles. So a net must be made of $4$ equal equilateral triangles joined edge to edge.",
        r"If turned or flipped shapes are counted as the same, only $3$ different shapes can be made in this way.",
        r"Shape $1$: a big equilateral triangle, made of one middle triangle with one triangle on each of its sides. Folding up the three outer triangles closes the tetrahedron, so it is a net.",
        r"Shape $2$: a straight strip of $4$ triangles, which looks like a parallelogram. It also folds into a tetrahedron, so it is a net.",
        r"Shape $3$: a bent shape in which all $4$ triangles meet at one point. It is not a net.",
        r"The reason: only $3$ faces meet at each corner of a tetrahedron. So with $4$ triangles around one point, one triangle would overlap another when folded.",
    ],
    answer=r"No, there are no others: a regular tetrahedron has only $2$ nets, the big triangle and the straight strip of four triangles.",
)

S["M2.S17.T17.C99"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to find the flat shape that we get when a cylinder is cut open and unfolded.",
        r"A cylinder has two flat circular faces of the same size, one at the top and one at the bottom, and one curved surface.",
        r"First open out the two circular faces. They stay as two equal circles.",
        r"Now cut the curved surface straight along the height and unroll it. It becomes a flat rectangle.",
        r"One side of this rectangle is the height of the cylinder, because the cut was made along the height.",
        r"The other side wraps around the circular faces, so its length equals the circumference (the distance around) of one circle.",
        r"In the net, one circle is attached to the top side of the rectangle and the other to the bottom side, as the picture shows.",
    ],
    answer=r"The net of a cylinder is one rectangle, with sides equal to the height and the circumference of the base, together with two equal circles attached to two opposite sides.",
)

S["M2.S17.T17.C103"] = dict(
    status="updated",
    note="The answer picture and the old answer show only the curved surface; a cone with a base also needs the base circle in its net, which the solution adds.",
    steps=[
        r"Understand the question: the cone has its tip at $O$, and $l$ is a straight line from $O$ down to the edge of the base circle. We have to find how the cone looks when it is cut open and laid flat.",
        r"Slit the curved surface along the line $l$ and unroll it.",
        r"Every point on the edge of the base circle is at the same distance $l$ from the tip $O$.",
        r"On the flat sheet, the points at the same distance $l$ from $O$ lie on a circle with centre $O$ and radius $l$.",
        r"So the curved surface opens into a part of a circle (a sector). Its two straight edges both have length $l$, because they are the two sides of the cut.",
        r"The length of its curved edge is equal to the circumference of the base of the cone, because this edge was wrapped around the base.",
        r"For a cone closed at the bottom, the net also has this circular base, attached to the curved edge of the sector.",
    ],
    answer=r"The curved surface of a cone opens into a sector of a circle with centre $O$ and radius $l$, and the full net of a closed cone is this sector together with the circle of the base.",
)

S["M2.S19.T19.C120"] = dict(
    status="updated",
    note="The straight path through the shared edge is shortest for a cuboid of the proportions drawn; for a very thin cuboid a route over the front face can be shorter.",
    steps=[
        r"Understand the question: the ant is at the centre of a side face and the laddu is at the centre of the top face. The ant can walk only on the surface, and we need its shortest path.",
        r"The idea: unfold the cuboid into its net. A path on the surface becomes a path of the same length on the net.",
        r"On a flat net, the shortest path between two points is the straight line joining them.",
        r"Keep the side face with the ant joined to the top face along their common edge. Join the ant and the laddu by a straight line.",
        r"Both points are at the centres of their faces, so this line crosses the common edge at its middle and meets it at a right angle.",
        r"Fold the net back: the ant walks straight up the side face to the middle of the top edge, and then straight across the top face to the laddu.",
        r"For a cuboid shaped like this one, a route over the front or back face is longer, because the ant must also go sideways to that face and come back.",
    ],
    answer=r"The shortest path goes straight up the side face to the middle of the top edge and then straight along the top face to the laddu, shown in red.",
)

S["M2.S19.T19.C122"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: now the laddu is at the centre of the edge where the front face meets the top face, and the ant is at the centre of the side face. We need the shortest path.",
        r"The idea: unfold the cuboid, so that a path on its surface becomes a path of the same length on the flat net.",
        r"Place the side face next to the top face in the net. Mark the ant at the centre of the side face and the laddu at the centre of the edge.",
        r"The straight line joining them is the red path. On the cuboid, it goes from the laddu across the top face to the side edge, and then down to the ant.",
        r"The blue path goes along the front edge to the corner and then slants to the ant. On the net it has a bend.",
        r"Two sides of a triangle together are longer than the third side. So the bent blue path is longer than the straight red path.",
        r"If the face with the ant is a square, as in the net drawn here, there is also a similar straight path over the front face with the same length as the red one.",
    ],
    answer=r"The red path is the shortest, because it becomes a straight line from the ant to the laddu on the net of the cuboid.",
)

S["M2.S19.T19.C124"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: there are endlessly many paths on the surface of a cuboid, so we cannot measure them all. We need a way to be sure that a path is the shortest.",
        r"Unfold the cuboid into a net. Every path on the surface becomes a path of the same length on the net, and every path on the net folds back into a path on the cuboid.",
        r"On a flat net we know the answer: the straight line segment is the shortest path between two points.",
        r"A cuboid can be unfolded in different ways, and each way can give a straight line of a different length. So we list the useful unfoldings.",
        r"In each one, we keep the straight line only if it stays inside the net, because a line going outside the net is not a path on the cuboid.",
        r"Then we compare the lengths and choose the smallest.",
        r"Example: a box is $30$ cm long, $12$ cm wide and $12$ cm high. The ant is in the middle of one end face, $1$ cm below the top. The laddu is in the middle of the opposite end face, $1$ cm above the floor.",
        r"Going straight over the top gives $1 + 30 + 11 = 42$ cm.",
        r"Another way: unfold so that the ant's end face is joined to the top face, then a long side face, then the bottom face, with the laddu's end face joined to the bottom face. Along the length, the ant and the laddu are now $1 + 30 + 1 = 32$ cm apart, and across it they are $6 + 12 + 6 = 24$ cm apart. These are the two shorter sides of a right triangle, so the straight path is $\sqrt{24^2 + 32^2} = \sqrt{1600} = 40$ cm, which is shorter than $42$ cm.",
    ],
    answer=r"We unfold the cuboid into a net, draw the straight line between the two points in every useful unfolding, and take the shortest of those lines that stays on the net.",
)
