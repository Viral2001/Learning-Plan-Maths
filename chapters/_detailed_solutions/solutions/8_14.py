# Class 8 Chapter 14, Area
S = {}

S["M1.S7.T7.C39"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the two rectangles $ABCD$ are identical. $X$ and $Y$ are different points on the top side $AB$. We have to compare the areas of $\triangle XDC$ and $\triangle YDC$.",
        r"Draw the altitude $XP$ from $X$ to $DC$. It cuts the first rectangle into two smaller rectangles, $ADPX$ and $XPCB$.",
        r"A diagonal divides a rectangle into two triangles of equal area. So $\triangle XDP$ is half of $ADPX$, and $\triangle XPC$ is half of $XPCB$.",
        r"Adding the two halves, the area of $\triangle XDC$ is half the area of the whole rectangle $ABCD$.",
        r"In the same way, the altitude from $Y$ shows that $\triangle YDC$ is also half the area of its rectangle.",
        r"The two rectangles are identical, so their halves are equal. The position of the top point on $AB$ does not change the area.",
    ],
    answer=r"Neither is greater: $\triangle XDC$ and $\triangle YDC$ have equal areas, each half the area of the rectangle $ABCD$.",
)

S["M1.S7.T7.C41"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the rectangles are identical. In $\triangle XDC$, the point $X$ is on side $AB$. In $\triangle YBC$, the point $Y$ is on side $AD$. We have to compare their areas.",
        r"In the first rectangle, the altitude from $X$ to $DC$ cuts it into two smaller rectangles. The lines $XD$ and $XC$ are diagonals of these.",
        r"A diagonal halves a rectangle, so $\triangle XDC$ is half the area of rectangle $ABCD$.",
        r"In the second rectangle, draw the altitude $YQ$ from $Y$ to $BC$. It cuts $ABCD$ into the rectangles $ABQY$ and $YQCD$.",
        r"$YB$ is a diagonal of $ABQY$ and $YC$ is a diagonal of $YQCD$. So $\triangle YBQ$ and $\triangle YQC$ are each half of their rectangles.",
        r"Adding them, $\triangle YBC$ is also half the area of rectangle $ABCD$.",
        r"Since the two rectangles are identical, half of one equals half of the other.",
    ],
    answer=r"Neither is greater: $\triangle XDC$ and $\triangle YBC$ have equal areas, each half the area of the rectangle $ABCD$.",
)

S["M1.S7.T7.C45"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to say which lengths must be known to work out the area of a triangle.",
        r"Take a triangle $XDC$ inside a rectangle $ABCD$, with $DC$ as its base and $X$ on the opposite side $AB$. The altitude $XY$ is drawn from $X$ to $DC$.",
        r"The altitude splits the rectangle into two smaller rectangles, and the triangle takes half of each. So the triangle is half of $ABCD$.",
        r"The sides of this outer rectangle are the base $DC$ of the triangle and $AD$, which is equal to the height $XY$.",
        r"So the two measurements needed are a base (any one side) and the height, which is the perpendicular distance from the opposite vertex to that side.",
        r"This gives the formula: area of a triangle $= \frac{1}{2} \times \text{base} \times \text{height}$.",
        r"Example: if $DC = 5$ units and $AD = 4$ units, the area is $\frac{1}{2} \times 5 \times 4 = 10$ square units.",
    ],
    answer=r"We need the length of one side taken as the base and the height on that base, which are the two sidelengths of the outer rectangle; then the area is $\frac{1}{2} \times \text{base} \times \text{height}$.",
)

S["M2.S15.T15.C118"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: in parallelogram $ABCD$, we now take side $AD$ as the base. $CZ$ is perpendicular to $AD$, so $CZ$ is the height for this base. We have to check whether base $\times$ height still gives the area.",
        r"Draw the diagonal $AC$. It divides the parallelogram into $\triangle ACD$ and $\triangle CAB$.",
        r"These two triangles are congruent, because $AD = CB$, $CD = AB$ (opposite sides of a parallelogram) and $AC$ is common.",
        r"So the area of the parallelogram is $2 \times$ the area of $\triangle ACD$.",
        r"In $\triangle ACD$, take $AD$ as the base. Its height is $CZ$, so its area is $\frac{1}{2} \times AD \times CZ$.",
        r"Therefore, the area of the parallelogram is $2 \times \frac{1}{2} \times AD \times CZ = AD \times CZ$.",
    ],
    answer=r"Yes, the side $AD$ can be taken as the base, and the area of the parallelogram is $AD \times CZ$, that is, base $\times$ corresponding height.",
)

S["M2.S15.T15.C120"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $CZ$ is perpendicular to side $AD$ of parallelogram $ABCD$. We have to see whether cutting along $CZ$ and moving a piece can make a rectangle.",
        r"Cut along $CZ$. We get two pieces: $\triangle CZD$, which has a right angle at $Z$, and the four-sided piece $ABCZ$.",
        r"Slide $\triangle CZD$, without turning it, until side $DC$ lies on side $AB$. It fits exactly, because $DC$ and $AB$ are equal and parallel.",
        r"After the slide, $D$ is at $A$, $C$ is at $B$, and $Z$ is at a new point $Z'$ on the line $AD$ extended beyond $A$.",
        r"In the new shape $ZCBZ'$, the angles at $Z$ and $Z'$ are $90^\circ$, and the sides $ZC$ and $Z'B$ are equal and parallel. So it is a rectangle.",
        r"Its one side is the height $CZ$. Its other side is $ZZ' = ZA + AZ' = ZA + DZ = AD$, the base.",
        r"No piece is lost or overlaps, so the parallelogram has the same area as this rectangle, $AD \times CZ$.",
    ],
    answer=r"Yes, cutting along $CZ$ and sliding $\triangle CZD$ to the other side gives a rectangle with sides $AD$ and $CZ$, so the area of the parallelogram is $AD \times CZ$.",
)

S["M3.S23.T23.C199"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: $1 \text{ in}^2$ is the area of a square whose side is $1$ inch. We have to write this area in $\text{cm}^2$.",
        r"We know that $1 \text{ in} = 2.54 \text{ cm}$.",
        r"So a square of side $1$ in is the same as a square of side $2.54$ cm.",
        r"Area of a square $=$ side $\times$ side.",
        r"Area $= 2.54 \times 2.54 = 6.4516$ square centimetres.",
    ],
    answer=r"$1 \text{ in}^2$ is equal to $6.4516 \text{ cm}^2$.",
)

S["M3.S23.T23.C201"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we have to change an area of $10 \text{ in}^2$ into $\text{cm}^2$.",
        r"One inch is $2.54$ cm, so $1 \text{ in}^2$ is a square of side $2.54$ cm.",
        r"Its area is $2.54 \times 2.54 = 6.4516$ square centimetres.",
        r"$10 \text{ in}^2$ means $10$ such unit squares. It does not mean a square of side $10$ in, whose area would be $100 \text{ in}^2$.",
        r"So the area is $10 \times 6.4516 = 64.516$ square centimetres.",
    ],
    answer=r"$10 \text{ in}^2$ is equal to $64.516 \text{ cm}^2$.",
)
