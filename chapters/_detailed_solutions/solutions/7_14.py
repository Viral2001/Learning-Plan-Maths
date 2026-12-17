S = {}

S["M1.S3.T3.C11"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $A$ and $B$ are the points where arcs of the same radius, drawn from $X$ and $Y$, meet above and below $XY$. We join $AB$ and name the point where it crosses $XY$ as $O$.",
        r"What we know: all the arcs have the same radius, so $AX = AY = BX = BY$. Join $AX$, $AY$, $BX$ and $BY$.",
        r"In $\triangle ABX$ and $\triangle ABY$: $AX = AY$, $BX = BY$ and $AB$ is common. So $\triangle ABX \cong \triangle ABY$ by SSS congruence.",
        r"Matching angles of congruent triangles are equal, so $\angle XAB = \angle YAB$, which means $\angle XAO = \angle YAO$.",
        r"In $\triangle AOX$ and $\triangle AOY$: $AX = AY$, $\angle XAO = \angle YAO$ and $AO$ is common. So $\triangle AOX \cong \triangle AOY$ by SAS congruence.",
        r"Therefore $OX = OY$, so $O$ is the midpoint of $XY$.",
        r"Also $\angle AOX = \angle AOY$. These two angles together make a straight angle: $\angle AOX + \angle AOY = 180^\circ$.",
        r"So each of them is $180^\circ \div 2 = 90^\circ$.",
    ],
    answer=r"$AB$ cuts $XY$ at its midpoint and makes an angle of $90^\circ$ with it, so $AB$ is the perpendicular bisector of $XY$.",
)

S["M2.S12.T12.C50"] = dict(
    status="updated",
    note="The exact sizes (petal length 6 cm, arc radius 8 cm) are chosen to match the shape in the figure; the question gives none.",
    steps=[
        r"Understand the figure: it has $8$ equal petals round one centre. Each petal lies along a supporting line, so there are $8$ arms with equal angles between them: $360^\circ \div 8 = 45^\circ$.",
        r"Draw a line and mark a point $O$ on it. Mark points $P$ and $Q$ on the line, $2$ cm from $O$ on each side.",
        r"With radius $4$ cm, draw arcs from $P$ and from $Q$ to meet at a point $R$ above the line. Draw the line $RO$ and extend it below $O$. Now there are $4$ arms at $90^\circ$ to each other.",
        r"Bisect one right angle: with centre $O$ and radius $3$ cm, cut its two arms. From these two points draw arcs of radius $3$ cm to meet at $S$. Draw the line $SO$ and extend it through $O$.",
        r"Bisect the right angle next to it in the same way. Now there are $8$ arms, each at $90^\circ \div 2 = 45^\circ$ to the next.",
        r"With centre $O$ and radius $6$ cm, mark a point on each of the $8$ arms. These $8$ points are the tips of the petals.",
        r"Take one tip and call it $T$. With radius $8$ cm, draw arcs from $O$ and from $T$ on both sides of $OT$. Name the meeting points $C$ and $D$.",
        r"With centre $C$ and radius $8$ cm, draw the arc from $O$ to $T$. With centre $D$ and the same radius, draw the other arc from $O$ to $T$. This makes one petal.",
        r"Repeat this on the other $7$ arms, keeping the radius $8$ cm each time. Then erase the supporting lines and arcs.",
        r"Why it works: $C$ and $D$ are each $8$ cm from both $O$ and $T$, so both arcs pass through $O$ and $T$. Equal lengths and equal radii make all the petals identical, and the $45^\circ$ angles space them evenly.",
    ],
    answer=r"Draw $8$ supporting lines at $45^\circ$ to each other from a centre $O$, mark a tip $6$ cm along each, and join $O$ to each tip by two arcs of radius $8$ cm to form the $8$ petals.",
)

S["M2.S21.T21.C90"] = dict(
    status="updated",
    note="The old answer did not say how the arch is made; the new one gives a full construction. The sizes are chosen by us.",
    steps=[
        r"Understand the question: yes, arches like this can be seen in gates and doorways of many old buildings. The arch has $3$ curved parts, a big one on top and two smaller ones at the sides. To make it, we first learn to draw this outline accurately.",
        r"Draw the base $AD = 10$ cm. Mark points $E$ and $F$ on it with $AE = 2$ cm and $FD = 2$ cm, so that $EF = 6$ cm.",
        r"With a compass and ruler, draw lines at $90^\circ$ to $AD$ at $E$ and at $F$, above $AD$. Mark $B$ and $C$ on them with $EB = 2$ cm and $FC = 2$ cm.",
        r"Join $AB$, $BC$ and $CD$. These are the support lines, and $BC = 6$ cm.",
        r"Find the midpoint $M$ of $BC$ by drawing its perpendicular bisector. With centre $M$ and radius $3$ cm, draw the half circle from $B$ to $C$ above $BC$. This is the top curve.",
        r"With centre $E$ and radius $2$ cm, draw the quarter circle from $A$ to $B$. With centre $F$ and radius $2$ cm, draw the quarter circle from $C$ to $D$. These are the side curves.",
        r"Why the two sides match: $\triangle ABE \cong \triangle DCF$ by SAS congruence, since $AE = DF$, $EB = FC$ and the angles between them are $90^\circ$. So $AB = CD$ and $\angle BAD = \angle CDA$.",
        r"Draw straight pillars down from $A$ and $D$ and erase the support lines. Changing the radii gives arches of different looks.",
        r"For a real arch, this outline is drawn in a large size on the stone, and the stone is cut along the curves.",
    ],
    answer=r"Such an arch is made by first drawing its outline on a flat surface: with symmetrical support lines, one large curve is drawn on top and two equal smaller curves at the sides, and the stone is then cut to this shape.",
)

S["M4.S37.T37.C181"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: suppose the plain region can be covered exactly by $2 \times 1$ tiles. We have to see whether the coloured region can then be covered by black and white tiles, with black on black and white on white.",
        r"Take any tiling of the plain grid and colour the grid like a chessboard. Then any two squares that share a side have different colours.",
        r"Every $2 \times 1$ tile covers two squares that share a side. So each tile covers exactly one black square and one white square.",
        r"Replace each plain tile by a black and white tile in the same place. The black and white tile can be turned so that its black part is left, right, top or bottom, so the colours can always be matched.",
        r"So the positions of the tiles do not change, and every square is still covered exactly once.",
        r"Example: a $2 \times 2$ grid can be tiled with two horizontal tiles. Its top row is white then black, and its bottom row is black then white. So use one tile as it is on top and give the other a half turn for the bottom.",
        r"Note that the region in the figure has $8$ white and $6$ black squares. Each tile covers one of each, so this region cannot actually be tiled. The question is about any region whose plain grid is tileable.",
    ],
    answer=r"Yes, if the plain grid is tileable then the black and white grid is also tileable, because each tile always lies on one black and one white square.",
)

S["M4.S37.T37.C183"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: suppose the coloured region can be covered exactly by black and white tiles. We have to see whether the plain region of the same shape can then be covered by plain tiles.",
        r"Take any tiling of the black and white grid. It has no gaps and no overlaps.",
        r"Now remove the colours from the grid and from the tiles. The grid becomes the plain grid, and each tile becomes a plain $2 \times 1$ tile.",
        r"Removing colour does not move any tile or change its size. So there are still no gaps and no overlaps.",
        r"Example: two black and white tiles that cover a $2 \times 2$ grid still cover the same $2 \times 2$ grid when all of it is made plain.",
        r"From the previous question we also know that a tileable plain grid gives a tileable coloured grid. The region in the figure has $8$ white and $6$ black squares, so its coloured grid cannot be tiled. If its plain grid could be tiled, the coloured grid could be tiled too, so its plain grid cannot be tiled either.",
    ],
    answer=r"Yes, if the black and white grid is tileable then the plain grid is also tileable, by placing the plain tiles in exactly the same positions.",
)

S["M4.S40.T40.C196"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we need one shape whose copies cover a flat surface in all directions, without gaps and without overlaps.",
        r"The idea: where corners of the tiles meet at a point, their angles must add up to exactly $360^\circ$.",
        r"Take a square. Each of its angles is $90^\circ$, and $4 \times 90^\circ = 360^\circ$. So $4$ squares fit exactly round a point.",
        r"Place equal squares side by side in a row. There are no gaps, and the row can be continued both ways for as long as we like.",
        r"Put identical rows one above another, above and below the first row. The rows fit exactly, so the whole plane gets covered.",
        r"Other shapes also work. For an equilateral triangle $6 \times 60^\circ = 360^\circ$, and for a regular hexagon $3 \times 120^\circ = 360^\circ$.",
    ],
    answer=r"Yes, copies of a square can tile the entire plane, and so can equilateral triangles and regular hexagons.",
)
