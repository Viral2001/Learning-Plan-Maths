# -*- coding: utf-8 -*-
# Class 8, Chapter 11 (Ganita Prakash Part II, Chapter 4: Exploring Some Geometric Themes).
# L, Q and W are given by the engine (chapters/_ncert_rollout/engine.py).

BOOK_PAGES = (1, 33)

PLAN = {
    "M1": ["M1.S1.T1", "M1.S2.T2", "M1.S3.T3", "M1.S4.T4", "M1.S5.T5", "M1.S6.T6", "M1.S7.T7", "M1.S9.T9"],
    "M2": ["M2.S10.T10", "M2.S11.T11", "M2.S12.T12", "M2.S13.T13", "M2.S14.T14", "M2.S15.T15", "M2.S16.T16",
           "M2.S17.T17", "M2.S18.T18", "M2.S19.T19", "M2.S20.T20"],
    "M3": ["M3.S21.T21", "N1", "M3.S22.T22", "M3.S23.T23", "M3.S24.T24", "M3.S25.T25", "M3.S26.T26",
           "M3.S27.T27", "M3.S28.T28", "M3.S29.T29", "M3.S30.T30", "M3.S31.T31"],
}

NEW_TOPICS = {
    "N1": {"name": "Questions: Projections of Points, Lines and Shapes", "like": "M3.S23.T23", "kind": "questions"},
}

# ------------------------------------------------------------------ lines the book uses more than once
SUM_FRACTALS_1 = r"Fractals are self-similar geometric objects found in nature and in art."
SUM_FRACTALS_2 = (r"The Sierpinski Carpet, Sierpinski Gasket, and Koch Snowflake are some examples of mathematical "
                  r"fractals. They can be obtained by repeatedly applying certain geometric operations that generate "
                  r"a sequence of shapes approaching the fractal.")
SUM_NETS = (r"Cuboids, tetrahedrons, cylinders, cones, prisms, pyramids, and octahedrons are some of the solids that "
            r"can be obtained by folding suitable nets.")
SUM_PATH = r"The shortest path between two points on the surface of a cuboid can be found by using a suitable net of the cuboid."
SUM_VIEWS_1 = r"Any object can be represented on a plane surface by using its projections on plane surfaces."
SUM_VIEWS_2 = (r"For this purpose, we generally use the front view (projection on the vertical plane), top view "
               r"(projection on the horizontal plane), and side view (projection on the side plane) of the object.")
SUM_ISO = (r"A cube can be oriented such that the lengths of all its edges in the projection are equal. Such a "
           r"projection is called the isometric projection. Isometric projections of different solids can be drawn "
           r"using isometric grid paper.")

CARPET_REMAIN = [
    r"Let $R_n$ represent the number of remaining squares at the $n\text{th}$ step, and $H_n$ represent the number of holes at the $n\text{th}$ step.",
    r"Let us understand how these numbers grow by analysing how the holes and squares that remain are generated from the previous step.",
    r"Every square that remains at a given step, say Step $n$, gives rise to $8$ squares that remain at the $(n + 1)\text{th}$ step. Thus, we have",
    r"$R_{n+1} = 8R_n$.",
]
CARPET_FORMULA = [
    r"We have",
    r"$R_0 = 1$",
    r"$R_1 = 8 \times 1 = 8$",
    r"$R_2 = 8 \times 8 = 8^2$.",
    r"In general, $R_n = 8^n$.",
]
CARPET_HOLES = [
    r"Every square that remains at the $n\text{th}$ step gives rise to a hole in the $(n + 1)\text{th}$ step. All the holes present at the $n\text{th}$ step remain in the $(n + 1)\text{th}$ step as well. Thus,",
    r"$H_{n+1} = H_n + R_n$.",
    r"So we have",
    r"$R_0 = 1$, $H_0 = 0$",
    r"$R_1 = 8$, $H_1 = 1$",
    r"$R_2 = 8^2$, $H_2 = 1 + 8$",
    r"$R_3 = 8^3$, $H_3 = 1 + 8 + 8^2$",
    r"$\vdots$",
]

PROFILE_STEM = (r"Can you describe a solid and a viewpoint that would result in each of the following cases? If it "
                r"helps, you can imagine the solid passing through a wall like Tom did, and leaving a hole of the "
                r"appropriate shape.")
CONTRAST_STEM = r"Can you visualise solids that have the following contrasting profiles?"

PATH_FIRST = (r"In the first case, the path marked on the cuboid is the shortest since it transforms to a straight "
              r"line between the ant and laddu on the net, which is the shortest path between them.")
PATH_SECOND = (r"In the second case, the path marked on the cuboid does not transform to a straight line path on the "
               r"net, and hence is not the shortest path for the ant to take.")
PATH_SAME_LENGTH = (r"A path on the surface of the cuboid can be transformed to a path of the same length on the net. "
                    r"Conversely, every path on the net transforms to a path of the same length on the cuboid.")
PATH_CONVERT = (r"Thus, by using a net, we convert the problem of finding the shortest path on a cuboid to the problem "
                r"of finding the shortest path on the net.")
PATH_OUTSIDE = (r"Notice the line segment between the ant and laddu going outside the net! Obviously, this does not "
                r"correspond to any path on the cuboid.")
PATH_REUNFOLD = r"If the net is unfolded in the following way, then we get a path on the cuboid."
PATH_MATTERS = r"Thus, the way a cuboid is unfolded matters!"
PATH_D = (r"In the second case, the distance $d$ between the ant and the laddu can be calculated using the Baudhayana "
          r"Theorem, since we have a right triangle here.")
PATH_DIFFERENT = (r"We see that in each of these unfoldings, the lengths of the line segments between the ant and the "
                  r"laddu are different! So we have to carefully list all the possible different unfoldings to find "
                  r"the answer!")

SHADOW_SEE = (r"We will see that the shape of the shadow on a plane is quite similar to the shape of the projection on "
              r"that plane! However the shadow may be scaled up, stretched, or even distorted slightly, depending on "
              r"how the object is held.")
PARALLELOGRAM_1 = (r"You can now physically answer this question by making a cutout of a parallelogram and viewing "
                   r"its shadows under sunlight. No matter how you orient the parallelogram, you will see that the "
                   r"shadow remains a parallelogram!")
PARALLEL_LINES = r"More generally, the projection of a pair of parallel lines will always remain parallel."
ISO_WHY = (r"Earlier we observed that parallel lines project to parallel lines. This geometric fact ensures that the "
           r"three families of parallel edges on the solid (corresponding to height, the length, and depth) project "
           r"to three families of parallel edges on the isometric paper: $|$, $/$, and $\backslash$. Moreover, the "
           r"isometric nature of the projection ensures that the projections of unit distances along the three axes "
           r"are equal.")

CONTENT = {

# =============================================================================================== 4.1 Fractals
"M1.S1.T1": [
    L("C1", [
        r"In this chapter, we will explore two geometric themes. We will study fractals which are self-similar shapes. They exhibit the same or similar pattern over and over again - but at smaller and smaller scales. We will then look at different ways of visualising solids.",
        r"4.1 Fractals",
        r"One of the most beautiful examples of a fractal that also occurs in nature is the fern. The fern is seen to have smaller copies of itself as its leaves, and these in turn have even smaller copies of themselves in their sub-leaves, and so on!",
        r"Similar phenomena of self-similarity occur in trees (where a trunk has limbs, and a limb has branches, and the branches have branchlets, and so on), clouds, coastlines, mountains, lightning, and many other objects in nature.",
        r"Other mathematical fractals can also be very beautiful. We will explore some of them here.",
    ]),
],

"M1.S2.T2": [
    L("C2", [
        r"Sierpinski Carpet",
        r"The Polish mathematician Sierpinski discovered a type of fractal known as the Sierpinski Carpet. It is made by taking a square, breaking it into $9$ smaller squares, and then removing the central square (see the figure below); the same procedure is then repeated on the remaining $8$ squares, and so on. One then sees the same pattern at smaller and smaller scales.",
        r"By its construction, each step in the sequence has",
        r"(i) squares of the same size that remain in the figure, and the size of these squares becomes smaller and smaller as the step number increases, and",
        r"(ii) square holes that are formed by removing square pieces.",
    ]),
    L("C3", CARPET_REMAIN + CARPET_FORMULA),
    L("C4", CARPET_HOLES),
    L("C5", [SUM_FRACTALS_2]),
],

"M1.S3.T3": [
    W(old=("C6", "C7"), label="Sierpinski Carpet: draw the first steps", cov="4.1.carpet_steps",
      q=[r"Draw the initial few steps (at least till Step $2$) of the shape sequence that leads to the Sierpinski Carpet."],
      steps=[r"Step $0$: draw a square.",
             r"Step $1$: break the square into $9$ equal smaller squares and remove the central square. $8$ squares remain and there is $1$ hole.",
             r"Step $2$: do the same with each of the $8$ remaining squares. $8 \times 8 = 64$ squares remain and there are $1 + 8 = 9$ holes."],
      answer=r"Step $0$ is a full square, Step $1$ has its central square removed, and Step $2$ also has the central square of each of the $8$ remaining squares removed."),
    Q(label="Sierpinski Carpet: the pattern in holes and squares",
      q=[r"Do you see any pattern in the number of holes and squares that remain at each step?"],
      a=CARPET_REMAIN),
    Q(label="Sierpinski Carpet: a formula for the remaining squares",
      q=[r"$R_{n+1} = 8R_n$.", r"Can this be used to get a formula for $R_n$?"],
      a=CARPET_FORMULA),
    Q(label="Sierpinski Carpet: the number of holes",
      q=[r"Similarly, how do we find the number of holes at a given step?"],
      a=CARPET_HOLES),
],

"M1.S4.T4": [
    L("C8", [
        r"Sierpinski Gasket",
        r"Sierpinski came up with another fractal made in a similar way. An equilateral triangle is broken up into $4$ identical equilateral triangles by joining the midpoints of the bigger triangle, and then the central triangle is removed.",
    ]),
    L("C9", [
        r"This procedure is repeated on the $3$ remaining triangles, and so on.",
        r"This fractal is called the Sierpinski Triangle/Gasket.",
    ]),
    L("C10", [
        r"We will study fractals which are self-similar shapes. They exhibit the same or similar pattern over and over again - but at smaller and smaller scales.",
        SUM_FRACTALS_2,
    ]),
],

"M1.S5.T5": [
    W(label="Sierpinski Gasket: four identical triangles",
      q=[r"Show that by joining the midpoints of an equilateral triangle, we divide it into $4$ identical equilateral triangles.",
         r"[Hint: Note that the corner triangles are isosceles.]"],
      steps=[r"Let $ABC$ be an equilateral triangle of side $a$, and let $D$, $E$, $F$ be the midpoints of $BC$, $CA$, $AB$.",
             r"In the corner triangle $AFE$, $AF = AE = \frac{a}{2}$. So it is isosceles and $\angle AFE = \angle AEF$.",
             r"$\angle A = 60^\circ$, so $\angle AFE = \angle AEF = \frac{180^\circ - 60^\circ}{2} = 60^\circ$.",
             r"All the angles of $\triangle AFE$ are $60^\circ$, so it is equilateral and $FE = \frac{a}{2}$.",
             r"In the same way, $\triangle BDF$ and $\triangle CED$ are equilateral with side $\frac{a}{2}$.",
             r"The middle triangle $DEF$ has $FE = FD = DE = \frac{a}{2}$, so it is equilateral too."],
      answer=r"All $4$ triangles are equilateral with side $\frac{a}{2}$, so they are identical.",
      afig="midpoint_proof"),
],

"M1.S6.T6": [
    W(old=("C11", "C12"), figure_it_out=True, label="Figure it Out (Sierpinski fractals), Q1", cov="FiO1.q1",
      q=[r"Draw the initial few steps (at least till Step $2$) of the shape sequence that leads to the Sierpinski Triangle."],
      steps=[r"Step $0$: draw an equilateral triangle.",
             r"Step $1$: join the midpoints of its sides and remove the central triangle. $3$ triangles remain around $1$ hole.",
             r"Step $2$: do the same with each of the $3$ remaining triangles. $3 \times 3 = 9$ triangles remain."],
      answer=r"Step $0$ is one triangle, Step $1$ has $3$ triangles and $1$ hole, and Step $2$ has $9$ triangles and $4$ holes."),
    W(old="C13", figure_it_out=True, label="Figure it Out (Sierpinski fractals), Q2", cov="FiO1.q2",
      q=[r"Find the number of holes, and the triangles that remain at each step of the shape sequence that leads to the Sierpinski Triangle."],
      steps=[r"Let $R_n$ be the number of triangles that remain and $H_n$ the number of holes at the $n\text{th}$ step. $R_0 = 1$ and $H_0 = 0$.",
             r"Every remaining triangle gives $3$ remaining triangles at the next step, so $R_{n+1} = 3R_n$ and $R_n = 3^n$.",
             r"Every remaining triangle also gives one new hole, and the old holes remain, so $H_{n+1} = H_n + R_n$.",
             r"So $H_1 = 1$, $H_2 = 1 + 3 = 4$, $H_3 = 1 + 3 + 9 = 13$.",
             r"In general, $H_n = 1 + 3 + 3^2 + \cdots + 3^{n-1} = \frac{3^n - 1}{2}$."],
      answer=r"At the $n\text{th}$ step, $3^n$ triangles remain and there are $\frac{3^n - 1}{2}$ holes."),
    W(old="C14", figure_it_out=True, label="Figure it Out (Sierpinski fractals), Q3", cov="FiO1.q3",
      q=[r"Find the area of the region remaining at the $n\text{th}$ step in each of the shape sequences that lead to the Sierpinski fractals. Take the area of the starting square/triangle to be $1$ sq. unit."],
      steps=[r"Carpet: each step keeps $8$ of the $9$ equal parts of every remaining square, so the area is multiplied by $\frac{8}{9}$.",
             r"After $n$ steps the area of the carpet is $\left(\frac{8}{9}\right)^n$ sq. unit.",
             r"Triangle: each step keeps $3$ of the $4$ equal parts of every remaining triangle, so the area is multiplied by $\frac{3}{4}$.",
             r"After $n$ steps the area of the triangle is $\left(\frac{3}{4}\right)^n$ sq. unit."],
      answer=r"Sierpinski Carpet: $\left(\frac{8}{9}\right)^n$ sq. unit. Sierpinski Triangle: $\left(\frac{3}{4}\right)^n$ sq. unit."),
],

"M1.S7.T7": [
    L("C15", [
        r"Koch Snowflake",
        r"The Koch Snowflake is another fractal, named after the Swedish mathematician Von Koch, who first described it in $1904$. We have already encountered this fractal in Grade $6$, Ganita Prakash.",
        r"To generate it, we start with an equilateral triangle. Each side is",
        r"(i) divided into $3$ equal parts, and",
        r"(ii) an equilateral triangle is raised over the middle part, and then the middle part is removed.",
        r"Effectively, each side gets replaced by a ‘bump’ - shaped structure.",
        r"This procedure is repeated on the sides of the new resulting shape, and so on.",
    ]),
    L("C16", [
        r"Fractals in Art",
        r"Fractals have also long been used in human-made art! Perhaps the oldest such fractals appear in the temples of India. An example occurs in the Kandariya Mahadev Temple in Khajuraho, Madhya Pradesh which was completed in around $1025$ C.E.; there one sees a tall temple structure, which is made up of smaller copies of the full structure, on which there are even smaller copies of the same structure, and so on. Fractal-like patterns also occur in temples in Madurai, Hampi, Rameswaram, Varanasi, among many others.",
        r"Fractals are also common in traditional African cultures. For example, patterns on Nigerian Fulani wedding blankets often exhibit fractal structures.",
        r"In the blanket shown in the figure, there are diamond shaped patterns, inside of which there are smaller diamond shaped patterns, and so on.",
        r"[[fig:wedding_blanket]]",
        r"The modern maestro of fractal art is undoubtedly the Dutch artist M.C. Escher. We have already seen that some of his prints explore the mathematical theme of tiling. One famous example involving fractals is his work ‘Smaller and Smaller’, which exhibits the identical pattern of lizards but at smaller and smaller scales. Here is a print inspired by Escher’s ‘Smaller and Smaller’.",
        r"[[fig:lizard_print]]",
    ]),
    L("C17", [SUM_FRACTALS_1, SUM_FRACTALS_2]),
],

"M1.S9.T9": [
    W(old=("C18", "C19"), figure_it_out=True, label="Figure it Out (Koch Snowflake), Q1", cov="FiO2.q1",
      q=[r"Draw the initial few steps (at least till Step $2$) of the shape sequence that leads to the Koch Snowflake."],
      steps=[r"Step $0$: draw an equilateral triangle, say with each side $9$ units long.",
             r"Step $1$: divide each side into $3$ equal parts of $3$ units, raise an equilateral triangle over the middle part and remove the middle part. A star with $12$ sides appears.",
             r"Step $2$: do the same on each of the $12$ sides, using parts of $1$ unit."],
      answer=r"Step $0$ is a triangle with $3$ sides, Step $1$ is a star with $12$ sides, and Step $2$ is a snowflake with $48$ sides."),
    W(old="C20", figure_it_out=True, label="Figure it Out (Koch Snowflake), Q2", cov="FiO2.q2",
      q=[r"Find the number of sides in the $n\text{th}$ step of the shape sequence that leads to the Koch Snowflake."],
      steps=[r"Step $0$ is a triangle, so it has $3$ sides.",
             r"At every step each side is replaced by $4$ smaller sides, so the number of sides is multiplied by $4$.",
             r"Step $1$: $3 \times 4 = 12$. Step $2$: $12 \times 4 = 48$. Step $3$: $48 \times 4 = 192$."],
      answer=r"The shape at the $n\text{th}$ step has $3 \times 4^n$ sides."),
    W(old="C21", figure_it_out=True, label="Figure it Out (Koch Snowflake), Q3", cov="FiO2.q3",
      q=[r"Find the perimeter of the shape at the $n\text{th}$ step of the sequence. Take the starting equilateral triangle to have a sidelength of $1$ unit."],
      steps=[r"At the $n\text{th}$ step there are $3 \times 4^n$ sides.",
             r"At every step the length of a side becomes one third, so each side is $\left(\frac{1}{3}\right)^n$ unit long.",
             r"Perimeter $= 3 \times 4^n \times \left(\frac{1}{3}\right)^n = 3 \times \left(\frac{4}{3}\right)^n$.",
             r"Check: at Step $1$ it is $12 \times \frac{1}{3} = 4$ units."],
      answer=r"The perimeter at the $n\text{th}$ step is $3 \times \left(\frac{4}{3}\right)^n$ units."),
],

# =============================================================================================== 4.2 Visualising Solids
"M2.S10.T10": [
    L("C24", [
        r"4.2 Visualising Solids",
        r"Build it in Your Imagination",
        r"We will start this section by practising visualisation. For each prompt, feel free to talk to your partner, gesture, draw it in the air - but do not actually draw on paper!",
        r"My method is different. I do not rush into actual work. When I get an idea I start at once building it up in my imagination. I change the construction, make improvements, and operate the device entirely in my mind.",
        r"- Nikolas Tesla ($1856$ - $1943$), the great Serbian-American engineer and inventor, who made fundamental contributions to electrical engineering and other fields.",
        r"When we see a solid object, we are really seeing its profile from a specific viewpoint. Depending on our viewpoint, the outline of this profile can vary dramatically!",
        r"[[fig:elephant_profiles]]",
        r"Perhaps you’ve noticed interesting profiles of objects yourself, while taking a photograph or observing the shadow of an object? Or, maybe you’ve seen a cartoon like the following, in which a character bursts through a wall and leaves a hole shaped like their outline!",
        r"[[fig:cartoon_hole]]",
        r"In previous classes, you’ve seen solids that are much simpler than an elephant or cat, such as cubes, spheres, cylinders, and cones.",
    ]),
    L("C26", [
        r"As we saw with the elephant, a given solid might have very different profiles from different viewpoints.",
        r"Feel free to consider viewpoints from any direction, including directly above the object.",
    ]),
],

"M2.S11.T11": [
    W(label="Build it in Your Imagination, prompt 1",
      q=[r"Picture your name, then read off the letters backwards. Make sure to do this by sight, not by sound - really see your name! Now try with your friend’s name."],
      steps=[r"Picture the letters of the name standing in a row, for example the name TESLA.",
             r"Without saying the name aloud, look at the picture in your mind and read the letters from the right end to the left end."],
      answer=r"Sample answer: For the name TESLA, the letters read backwards are A, L, S, E, T. Do the same with your friend’s name."),
    W(old="C22", take_a=["C22.IMG1"], label="Build it in Your Imagination, prompt 2",
      q=[r"Cut off the four corners of an imaginary square, with each cut going between midpoints of adjacent edges. What shape is left over? How can you reassemble the four corners to make another square?"],
      steps=[r"Each corner piece is a right triangle whose two shorter sides are each half a side of the square.",
             r"So the four cuts are equal. Each cut makes an angle of $45^\circ$ with the edges, so two cuts meet at $180^\circ - 45^\circ - 45^\circ = 90^\circ$.",
             r"A shape with four equal sides and four right angles is left: a square standing on its corner.",
             r"Turn the four corner triangles so that their right angles meet at one point. Since $4 \times 90^\circ = 360^\circ$, they fit together into a square."],
      answer=r"A square is left over. Placing the four corners with their right angles together at the centre makes another square of the same size."),
    W(label="Build it in Your Imagination, prompt 3",
      q=[r"Mark the sides of an equilateral triangle into thirds. Cut off each corner of the triangle, as far as the marks. What shape do you get?"],
      steps=[r"Let each side be $3a$. Each corner piece has two sides of length $a$ with an angle of $60^\circ$ between them, so it is an equilateral triangle of side $a$.",
             r"So each cut edge has length $a$. The part left on each side of the triangle also has length $a$.",
             r"The shape left has $6$ sides, all of length $a$, and each of its angles is $180^\circ - 60^\circ = 120^\circ$."],
      answer=r"A regular hexagon.", afig="hexagon_thirds"),
    W(old="C23", take_a=["C23.IMG1"], label="Build it in Your Imagination, prompt 4",
      q=[r"Mark the sides of a square into thirds and cut off each of its corners as far as the marks. What shape is left?"],
      steps=[r"Let each side be $3a$. Each corner piece is a right triangle with two sides of length $a$.",
             r"By the Baudhayana Theorem, each cut edge has length $\sqrt{a^2 + a^2} = \sqrt{2}\,a$.",
             r"The part left on each side of the square has length $a$.",
             r"So the shape left has $8$ sides, of lengths $a$ and $\sqrt{2}\,a$ in turn, and every angle is $135^\circ$."],
      answer=r"An octagon is left. It is not a regular octagon, because its sides are not all equal."),
    W(label="Profiles of cubes, spheres, cylinders and cones",
      q=[r"In previous classes, you’ve seen solids that are much simpler than an elephant or cat, such as cubes, spheres, cylinders, and cones. What would the profiles of these look like, from different viewpoints?"],
      steps=[r"Cube: looking straight at a face we see a square; looking straight at an edge we see a rectangle; looking along a corner we see a hexagon.",
             r"Sphere: from every viewpoint we see a circle.",
             r"Cylinder: from above we see a circle; from the side we see a rectangle.",
             r"Cone: from above we see a circle; from the side we see a triangle."],
      answer=r"Sample answer: A cube can look like a square, a rectangle or a hexagon; a sphere always looks like a circle; a cylinder can look like a circle or a rectangle; a cone can look like a circle or a triangle."),
    W(label="Build it in Your Imagination, prompt 5",
      q=[PROFILE_STEM, r"A solid whose profile has a square outline"],
      steps=[r"Take a cube and look straight at one of its faces.", r"Only that face is seen, and it is a square."],
      answer=r"Sample answer: A cube, seen straight on one of its faces."),
    W(label="Build it in Your Imagination, prompt 6",
      q=[PROFILE_STEM, r"A solid whose profile has a circular outline"],
      steps=[r"Take a sphere, such as a ball.", r"From whichever side we look, its outline is a circle."],
      answer=r"Sample answer: A sphere, seen from any direction."),
    W(label="Build it in Your Imagination, prompt 7",
      q=[PROFILE_STEM, r"A solid whose profile has a triangular outline"],
      steps=[r"Take a cone standing on its base and look at it from the side.", r"Its outline is a triangle."],
      answer=r"Sample answer: A cone, seen from the side."),
    W(label="Build it in Your Imagination, prompt 8",
      q=[r"As we saw with the elephant, a given solid might have very different profiles from different viewpoints. " + CONTRAST_STEM,
         r"Spend some time on this, and if you are finding it difficult to visualise, you may look around and use objects that are around you, or that you will make in the next section. Feel free to consider viewpoints from any direction, including directly above the object.",
         r"A solid with a rectangular profile from one viewpoint and a circular profile from another viewpoint"],
      steps=[r"Take a cylinder standing on its circular face.", r"From the side its outline is a rectangle.", r"From directly above its outline is a circle."],
      answer=r"Sample answer: A cylinder."),
    W(label="Build it in Your Imagination, prompt 9",
      q=[CONTRAST_STEM, r"A solid with a circular profile from one viewpoint and a triangular one from another viewpoint"],
      steps=[r"Take a cone standing on its base.", r"From directly above its outline is a circle.", r"From the side its outline is a triangle."],
      answer=r"Sample answer: A cone."),
    W(old=("C27", "C28"), absorb=["C25"], label="Build it in Your Imagination, prompt 10", cov="4.2.profile_pairs",
      q=[CONTRAST_STEM, r"A solid with a rectangular profile from one viewpoint and a triangular one from another viewpoint"],
      steps=[r"Take a triangular prism lying like a tent. Seen from one end, its outline is a triangle.",
             r"Seen from the side, its outline is a rectangle.",
             r"A square pyramid also works: from the side it is a triangle, and from above it is a square, which is a rectangle with equal sides."],
      answer=r"Sample answer: A triangular prism. A square pyramid also works."),
    W(label="Build it in Your Imagination, prompt 11",
      q=[CONTRAST_STEM, r"A solid with a trapezium shaped profile from one viewpoint and a circular one from another viewpoint"],
      steps=[r"Take a bucket, which is a cone with its pointed top cut off parallel to the base.", r"From the side its outline is a trapezium.", r"From directly above its outline is a circle."],
      answer=r"Sample answer: A bucket (a cone with its top cut off)."),
    W(label="Build it in Your Imagination, prompt 12",
      q=[CONTRAST_STEM, r"A solid with a pentagonal profile from one viewpoint and a rectangular one from another viewpoint"],
      steps=[r"Take a pentagonal prism.", r"Seen from one end, its outline is a pentagon.", r"Seen from the side, its outline is a rectangle."],
      answer=r"Sample answer: A pentagonal prism."),
    W(label="Build it in Your Imagination: one solid or many",
      q=[r"Are there unique solids for each of the conditions, or can you come up with multiple possibilities?"],
      steps=[r"A cylinder of any height and radius gives a rectangle from the side and a circle from above.",
             r"A rectangle and a triangle come from a triangular prism and also from a square pyramid."],
      answer=r"Sample answer: The solids are not unique. Many different solids satisfy each condition."),
],

"M2.S12.T12": [
    L("C29", [
        r"Making Solids",
        r"Many basic solid shapes such as a cuboid, parallelopiped, cylinder, cone, prism, and pyramid can be made using foldable flat materials like paper, cardboard, and even metallic sheets! This is one of the methods for manufacturing hollow solids.",
        r"While discussing solids that contain plane surfaces in their boundaries, the notion of faces, edges and vertices serves a useful purpose.",
        r"Faces are the plane/flat surfaces of a solid that form its boundary. Edges are the line segments that form the sides of the faces, and vertices are the points at which the edges meet. For example, a cuboid or cube has $6$ faces, $12$ edges and $8$ vertices.",
    ]),
    L("C30", [
        r"There are multiple types of prisms and pyramids, whose names depend on the shapes of their faces.",
        r"Prism: A prism, in general, has two congruent polygons as opposite faces, with edges connecting the corresponding vertices of these polygons. All the other faces are parallelograms. Based on the shape of the congruent polygons, prisms may be called triangular prisms, pentagonal prisms, and so on.",
    ]),
    L("C31", [
        r"Pyramids: A pyramid, in general, has a polygonal base and a point outside it, and edges connect the point with each of the vertices of the base. Based on the shape of the base, pyramids may be called triangular pyramids, square pyramids, pentagonal pyramids, and so on. A triangular pyramid is also known as a tetrahedron.",
    ]),
    L("C32", [
        r"Faces are the plane/flat surfaces of a solid that form its boundary. Edges are the line segments that form the sides of the faces, and vertices are the points at which the edges meet.",
    ]),
],

"M2.S13.T13": [
    W(old=("C33", "C34"), label="Faces, edges and vertices of a prism", cov="4.2.prism_count",
      q=[r"If the congruent polygons of a prism have $10$ sides, how many faces, edges and vertices does the prism have? What if the polygons have $n$ sides?"],
      steps=[r"Faces: one parallelogram on each of the $10$ sides, and the $2$ polygons: $10 + 2 = 12$.",
             r"Edges: $10$ on each polygon and $10$ joining them: $10 + 10 + 10 = 30$.",
             r"Vertices: $10$ on each polygon: $10 + 10 = 20$.",
             r"With $n$ sides: faces $n + 2$, edges $3n$, vertices $2n$."],
      answer=r"$12$ faces, $30$ edges and $20$ vertices. For $n$ sides: $n + 2$ faces, $3n$ edges and $2n$ vertices."),
    W(old=("C35", "C36"), label="Faces, edges and vertices of a pyramid", cov="4.2.pyramid_count",
      q=[r"If the base of a pyramid has $10$ sides, how many faces, edges and vertices does the pyramid have? What if the base is an $n$-sided polygon?"],
      steps=[r"Faces: one triangle on each of the $10$ sides, and the base: $10 + 1 = 11$.",
             r"Edges: $10$ on the base and $10$ joining the base to the point: $10 + 10 = 20$.",
             r"Vertices: $10$ on the base and the point outside it: $10 + 1 = 11$.",
             r"With $n$ sides: faces $n + 1$, edges $2n$, vertices $n + 1$."],
      answer=r"$11$ faces, $20$ edges and $11$ vertices. For $n$ sides: $n + 1$ faces, $2n$ edges and $n + 1$ vertices."),
],

"M2.S14.T14": [
    L("C37", [
        r"Now we will see how to make different solids using a foldable flat surface such as paper, cardboard, etc.",
        r"The basic idea is to create a shape on a flat surface that can be folded into the solid. Such a shape is called a net. In other words, a net is obtained by ‘unfolding’ a solid onto a plane.",
        r"Fig. 4.1 is a net of a cube.",
        r"[[keep:C37.IMG2]]",
    ]),
    L("C39", [
        r"Practical Aspects of Using a Net",
        r"To make an actual cube from its net, certain practical aspects have to be kept in mind. One is that the material used must have sufficient sturdiness for the cube to stand. The second aspect is that there should be some mechanism for attaching the faces together. If cardboard or a similar material is used, cello tape is one way to join the adjacent faces. For less sturdy materials, such as chart paper, it is useful to have extra ‘flaps’ on some of the faces that can be stuck to the adjacent faces. You might have observed this strategy in packaging boxes.",
        r"However, when we talk about the net of a solid, we consider only the shape formed by unfolding the solid, and not the other supporting flaps that we may use to actually make the solid.",
    ]),
    L("C38", [
        r"Apart from using a net, there are other ways to make a cube from paper.",
        r"There are multiple possible nets one can use to build a cube.",
    ]),
    L("C40", [SUM_NETS]),
],

"M2.S15.T15": [
    Q(label="What is a net of a cube", q=[r"What is a net of a cube?"], a=[r"Fig. 4.1 is a net of a cube."], afig="fig_4_1"),
    W(label="Folding the net into a cube",
      q=[r"Fig. 4.1 is a net of a cube.", r"Visualise how it can be folded to form a cube."],
      qfig="fig_4_1",
      steps=[r"Keep flat the square to which the two side squares are joined. It is the bottom of the cube.",
             r"Fold up the four squares that share an edge with it. They become the four side walls.",
             r"The sixth square, at the far end of the long column, is joined to one wall. Fold it over to become the top."],
      answer=r"The $6$ squares become the bottom, the four sides and the top of a cube, with no gap and no overlap."),
],

"M2.S16.T16": [
    W(old=("C41", "C42"), figure_it_out=True, label="Figure it Out (nets), Q1", cov="FiO3.q1",
      q=[r"Which of the following are the nets of a cube? First, try to answer by visualisation. Then, you may use cutouts and try."],
      steps=[r"A shape is a net of a cube if, on folding, its $6$ squares cover the $6$ faces of a cube, one square on each face.",
             r"In (i), two of the squares fold onto the same face, so one face is left open.",
             r"In (ii), (iii), (iv) and (vi), every square goes to a different face.",
             r"In (v), two of the squares fold onto the same face, so one face is left open."],
      answer=r"(ii), (iii), (iv) and (vi) are nets of a cube. (i) and (v) are not."),
    W(old="C43", figure_it_out=True, label="Figure it Out (nets), Q2", cov="FiO3.q2",
      q=[r"A cube has $11$ possible net structures in total. In this count, two nets are considered the same if one can be obtained from the other by a rotation or a flip. For example, the following nets are all considered the same -",
         r"Find all the $11$ nets of a cube."],
      qfig="same_nets",
      steps=[r"Sort the nets by the longest row of squares in them.",
             r"A row of four squares with one square on each side of the row: after removing rotations and flips there are $6$ different nets.",
             r"A row of three squares with two squares in a row on one side and one square on the other side: $3$ nets.",
             r"Two rows of three squares, joined along the side of one square: $1$ net.",
             r"A staircase of three rows with two squares each: $1$ net.",
             r"Total $= 6 + 3 + 1 + 1 = 11$."],
      answer=r"The $11$ nets are the ones shown in the figure: $6$ with a row of four, $4$ whose longest row has three squares, and $1$ staircase."),
    W(old="C44", figure_it_out=True, label="Figure it Out (nets), Q3", cov="FiO3.q3",
      q=[r"Draw a net of a cuboid having sidelengths:", r"(i) $5$ cm, $3$ cm, and $1$ cm", r"(ii) $6$ cm, $3$ cm, and $2$ cm"],
      steps=[r"A cuboid has three pairs of equal rectangular faces.",
             r"(i) Draw four rectangles in a row, all $1$ cm tall, of widths $5$ cm, $3$ cm, $5$ cm and $3$ cm. Attach a $5 \text{ cm} \times 3 \text{ cm}$ rectangle above and below the first one.",
             r"(ii) Draw four rectangles in a row, all $2$ cm tall, of widths $6$ cm, $3$ cm, $6$ cm and $3$ cm. Attach a $6 \text{ cm} \times 3 \text{ cm}$ rectangle above and below the first one."],
      answer=r"Each net has six rectangles in three equal pairs, as shown in the figure."),
],

"M2.S17.T17": [
    L("C45", [
        r"Let us find out the nets of other solids.",
        r"A tetrahedron whose faces are equilateral triangles is called a regular tetrahedron.",
        r"A regular tetrahedron has only $2$ possible nets.",
    ]),
    L("C46", [
        r"If the circular faces of a cylinder are unfolded, and if a cut is made along the height of the cylinder, as shown in the figure below, then we get",
        r"[[fig:cylinder_unfold]]",
    ]),
    L("C47", [
        r"Observe that all the points on the boundary of the base circle are at equal distances from ‘$O$’. So after unrolling the cone, the boundary of the net will be a portion of a circle with centre $O$.",
    ]),
    L("C48", [
        r"Here is a solid called the octahedron, made by joining two square pyramids at their square bases.",
        r"[[fig:octahedron]]",
        r"Can you visualise its net? This is one of its nets.",
        r"[[fig:octahedron_net]]",
        r"[[keep:C48.IMG2]]",
        r"As in the case of cubes, an octahedron too has $11$ different nets.",
        r"So far, we have seen solids whose faces are all equilateral triangles (regular tetrahedrons), and all squares (cubes). Does there exist a solid whose faces are all pentagons? Interestingly, the answer is yes!",
        r"This solid is called a dodecahedron. This solid too can be made from a net! Mathematicians have been even able to determine exactly how many nets a dodecahedron has - $43{,}380$.",
        r"[[fig:dodecahedron]]",
    ]),
],

"M2.S18.T18": [
    W(old=("C49", "C50"), label="Nets of a regular tetrahedron", cov="4.2.tetra_nets",
      q=[r"What is a net of a regular tetrahedron? Which of the following are nets of a regular tetrahedron?"],
      steps=[r"A net of a regular tetrahedron is a flat shape of $4$ equilateral triangles that folds into it, with $3$ faces meeting at each corner.",
             r"First shape (a large triangle made of $4$): fold up the three corner triangles and they meet at a point. It is a net.",
             r"Second shape ($4$ triangles all meeting at one point): $4$ faces would meet at one corner. It is not a net.",
             r"Third shape (a straight strip of $4$): it folds into a tetrahedron. It is a net.",
             r"Fourth shape: it has $5$ triangles, but a tetrahedron has only $4$ faces. It is not a net."],
      answer=r"The first shape (the large triangle) and the third shape (the straight strip of four triangles) are nets of a regular tetrahedron."),
    Q(label="Any other nets of a regular tetrahedron",
      q=[r"Are there any other possible nets?"],
      a=[r"A regular tetrahedron has only $2$ possible nets."]),
    W(label="Math Talk: make a regular tetrahedron",
      q=[r"Draw a net with appropriate measurements that can be folded into a regular tetrahedron. Verify if it works by making an actual cutout."],
      steps=[r"Draw an equilateral triangle with each side $10$ cm.",
             r"Join the midpoints of its sides. This gives $4$ equilateral triangles with each side $5$ cm.",
             r"Cut out the large triangle, fold the three corner triangles up along the joining lines and tape the edges."],
      answer=r"Sample answer: An equilateral triangle of side $10$ cm divided into $4$ equilateral triangles of side $5$ cm folds into a regular tetrahedron with every edge $5$ cm.",
      afig="tetrahedron_net_cm"),
    W(label="Math Talk: make a square pyramid",
      q=[r"Draw a net with appropriate measurements that can be folded into a square pyramid. Verify if it works by making an actual cutout."],
      steps=[r"Draw a square with each side $5$ cm.",
             r"On each of its four sides, draw an equilateral triangle with each side $5$ cm, pointing outwards.",
             r"Cut out the shape, fold the four triangles up until their tips meet and tape the edges."],
      answer=r"Sample answer: A square of side $5$ cm with an equilateral triangle of side $5$ cm on each side folds into a square pyramid.",
      afig="square_pyramid_net"),
    Q(label="Net of a cylinder",
      q=[r"What is the net of a cylinder?"],
      a=[r"If the circular faces of a cylinder are unfolded, and if a cut is made along the height of the cylinder, as shown in the figure below, then we get"],
      afig="cylinder_unfold"),
    W(label="Sides of the rectangle in the net of a cylinder",
      q=[r"What are the sidelengths of the rectangle obtained?"],
      qfig="cylinder_unfold",
      steps=[r"Let the cylinder have height $h$ and let its circular faces have radius $r$.",
             r"The cut was made along the height, so one side of the rectangle is $h$.",
             r"The other side wraps exactly once round a circular face, so it equals the circumference $2\pi r$."],
      answer=r"The sidelengths are the height $h$ of the cylinder and the circumference $2\pi r$ of its circular face."),
    Q(label="Net of a cone",
      q=[r"How will the net of a cone look?"],
      a=[r"So after unrolling the cone, the boundary of the net will be a portion of a circle with centre $O$."],
      qfig="cone_slant", afig="cone_net"),
    Q(label="Unrolling a cone",
      q=[r"If the cone is slit open along the line $l$ and then unrolled, what will we get?"],
      a=[r"Observe that all the points on the boundary of the base circle are at equal distances from ‘$O$’. So after unrolling the cone, the boundary of the net will be a portion of a circle with centre $O$."],
      qfig="cone_slant", afig="cone_net"),
    W(label="Math Talk: a net in which O is not the centre",
      q=[r"What surface do you construct by using the above net, in which $O$ is not the centre of the boundary circle? Make a physical model to help you answer this question!"],
      qfig="off_centre_net",
      steps=[r"Cut out such a net and tape its two straight edges together. The point $O$ becomes the tip.",
             r"The points of the curved edge are now at different distances from $O$.",
             r"So the rim is nearer to the tip on one side and farther from it on the other side."],
      answer=r"Sample answer: We get a slanted, lopsided cone: it still has its tip at $O$, but the tip leans to one side instead of standing straight above the middle of the base."),
    W(label="Math Talk: make a triangular prism",
      q=[r"Draw a net with appropriate measurements that can be folded into a triangular prism. Verify that it works by making an actual cutout."],
      steps=[r"Draw three rectangles side by side, each $4$ cm wide and $8$ cm long.",
             r"On the two short sides of the middle rectangle, draw an equilateral triangle with each side $4$ cm.",
             r"Cut out the shape, fold along the inner lines and tape the edges."],
      answer=r"Sample answer: Three rectangles of $8 \text{ cm} \times 4 \text{ cm}$ and two equilateral triangles of side $4$ cm fold into a triangular prism.",
      afig="triangular_prism_net"),
    W(label="Math Talk: make an octahedron",
      q=[r"Taking all the triangles in the net to be equilateral, make a cutout of the net and fold it to form an octahedron."],
      qfig="octahedron_net",
      steps=[r"Draw the net on card with $8$ equilateral triangles, each of side $4$ cm.",
             r"Cut it out and crease every line between two triangles.",
             r"Fold the triangles round and tape the free edges so that $4$ triangles meet at every corner."],
      answer=r"Sample answer: The $8$ triangles fold into an octahedron with $4$ triangles meeting at each of its $6$ vertices."),
    W(label="Net of a sphere",
      q=[r"Net of a sphere? Experiment and see if you can make a paper cutout that can perfectly wrap around a ball without leaving any wrinkles, gaps or overlaps."],
      steps=[r"Try to wrap a ball with a sheet of paper: the paper creases and overlaps.",
             r"Cut the paper into thin pointed strips: it fits better, but small gaps or overlaps still remain.",
             r"A flat sheet can bend in one direction without creasing, but a ball curves in every direction."],
      answer=r"Sample answer: No such cutout can be made. Some wrinkles, gaps or overlaps are always left, so a sphere has no net."),
],

"M2.S19.T19": [
    L("C51", [
        r"Shortest Paths on a Cube",
        r"Let us consider an interesting problem related to the discussion so far. We know that on a plane, the shortest path between two points is the straight line between them. Now, what is the shortest path between two points on the surface of a cuboid, if we are allowed to travel only along its surface?",
        r"Let us imagine a hungry ant living on the surface of a cuboid. To its good fortune, there is a laddu on the surface.",
        r"[[fig:ant_top]]",
        PATH_SAME_LENGTH,
        r"[[fig:two_paths_nets]]",
        PATH_FIRST,
    ]),
    L("C52", [
        PATH_SECOND,
        r"[[fig:edge_paths]]",
        r"The red path is the shortest",
        PATH_CONVERT,
    ]),
    L("C53", [
        r"Have we now completely analysed the problem of finding the shortest path between two points on a cuboid?",
        r"If we unfold the cuboid as before, we get",
        r"[[fig:net_outside]]",
        PATH_OUTSIDE,
        PATH_REUNFOLD,
        r"[[fig:net_shortest]]",
        r"The shortest path",
        PATH_MATTERS,
    ]),
    L("C54", [
        r"Now we will look at a trickier case.",
        r"[[fig:box_30]]",
        r"Here are some of the ways of unfolding the cuboid.",
        r"[[fig:unfoldings_30]]",
        PATH_D,
        r"$d^2 = 24^2 + 32^2$",
        r"$d = \sqrt{1600} = 40$ cm",
        PATH_DIFFERENT,
    ]),
    L("C55", [SUM_PATH]),
],

"M2.S20.T20": [
    Q(label="Ant and laddu: laddu on the top face",
      q=[r"Let us imagine a hungry ant living on the surface of a cuboid. To its good fortune, there is a laddu on the surface.",
         r"Laddu (at the centre of the top face). Ant (at the centre of the side face).",
         r"What is the shortest path for the ant to reach the laddu?"],
      a=[PATH_FIRST],
      qfig="ant_top", afig="top_path_net"),
    Q(label="Ant and laddu: laddu on an edge",
      q=[r"What about in the following case?", r"Laddu (at the centre of the edge)"],
      a=[r"The red path is the shortest"],
      qfig="ant_edge", afig="edge_paths"),
    Q(label="How to be sure a path is the shortest",
      q=[r"If we think that a certain path is the shortest, how can we be sure that it truly is, among all the infinite possibilities?"],
      a=[PATH_CONVERT]),
    Q(label="Are these the shortest paths",
      q=[r"For example, are either of these the shortest path?", r"[Hint: Draw the net and see how these paths appear on the net.]"],
      a=[PATH_FIRST, PATH_SECOND],
      qfig="two_paths_cuboids", afig="two_paths_nets"),
    Q(label="What the nets show",
      q=[r"What does this show?"],
      a=[PATH_SAME_LENGTH],
      qfig="two_paths_nets"),
    Q(old=("C56", "C57"), label="Shortest path on a cuboid of 8 cm by 4 cm by 4 cm", cov="4.2.path_cuboid",
      q=[r"Find the shortest path between the ant and the laddu in the following case:"],
      a=[r"If we unfold the cuboid as before, we get", PATH_OUTSIDE, PATH_REUNFOLD, r"The shortest path", PATH_MATTERS],
      afig="net_outside"),
    Q(label="When the line goes outside the net",
      q=[PATH_OUTSIDE, r"So what do we do now?"],
      a=[PATH_REUNFOLD, PATH_MATTERS],
      qfig="net_outside", afig="net_shortest"),
    Q(old=("C58", "C59"), label="Try This: shortest path on the 30 cm box", cov="4.2.path_try",
      q=[r"Now we will look at a trickier case.", r"What is the length of the shortest path between the ant and the laddu?"],
      a=[r"Here are some of the ways of unfolding the cuboid.", PATH_D, r"$d^2 = 24^2 + 32^2$", r"$d = \sqrt{1600} = 40$ cm", PATH_DIFFERENT],
      qfig="box_30"),
],

# =============================================================================================== Representation on a plane
"M3.S21.T21": [
    L("C60", [
        r"Representation of Solids on a Plane Surface",
        r"Drawing is one of the oldest human activities. People have been doing it for thousands of years for both aesthetic as well as practical and engineering purposes. Regarding the latter, making a drawing of an object is a useful way to record or convey information about it. Visual representation also helps us in thinking about the objects being represented. Such needs often arise in engineering - while constructing buildings, designing machines, etc. Further, engineering drawings need to be detailed enough so that one can physically construct the objects they depict.",
        r"We will now explore some ways of drawing solids on a plane.",
        r"Projections",
        r"The net of a solid (when it exists) is one way of representing a solid on the plane. But it can be difficult to visualise the solid from the net, without physically cutting out the net and folding it up.",
        r"Another way to represent a solid is by looking at the projections of all its points on a plane. This idea is closely related to the profile of a solid from a specific viewpoint, which we discussed earlier. Let us see how this technique works.",
        r"[[fig:point_projection]]",
        r"$O$ is the projection of $P$",
        r"Consider a point $P$ in space, and a plane $M$. Imagine a line from $P$ intersecting the plane $M$ at a point $O$.",
        r"We say that $OP$ is perpendicular to the plane if for any line $OX$ on the plane, $\angle POX = 90^\circ$. In this case, we say that point $O$ is the projection of point $P$ on the plane. The projections of all the points of an object together form the projection of the object on the plane.",
        r"Let us consider projections in Fig. 4.3.",
        r"For example let $l$ be the actual length of the line and $p$ be the length of its projection.",
        r"[[fig:fig_4_3]]",
        r"Draw $AE \perp BC$. $AECD$ is a rectangle (why?). So, $AE = DC = p$. Also, $\angle AEB = 90^\circ$.",
    ]),
    L("C62", [
        r"Let us consider projections of solids now.",
        r"If an object were to pass perpendicularly through a plane and form a hole, the shape of the hole would be the same as the shape of the projection of the object.",
        r"[[fig:fig_4_6]]",
        r"Different lines and different cuboids giving the same projections",
        r"We see that a given projection is not made by a unique object.",
    ]),
    L("C63", [SUM_VIEWS_1]),
],

"N1": [
    W(label="The projection of a line",
      q=[r"Let us visualise the projection of a line."],
      steps=[r"From each end of the line, draw a perpendicular to the plane. The points where they meet the plane are the projections of the two ends.",
             r"Every other point of the line projects to a point between these two."],
      answer=r"The projection of a line is the line joining the projections of its two ends. (If the line is perpendicular to the plane, its projection is a single point.)",
      afig="fig_4_2"),
    W(label="The length of a line in its projection",
      q=[r"What happens to the length of a line in its projection?"],
      steps=[r"A line held parallel to the plane has a projection of the same length.",
             r"As the line is tilted away from the plane, its projection becomes shorter.",
             r"When the line is perpendicular to the plane, its projection is only a point."],
      answer=r"The projection of a line is never longer than the line. It is usually shorter."),
    W(label="Why AECD is a rectangle",
      q=[r"Draw $AE \perp BC$. $AECD$ is a rectangle (why?)."],
      qfig="fig_4_3",
      steps=[r"$D$ and $C$ are the projections of $A$ and $B$, so $AD$ and $BC$ are perpendicular to the plane. So $\angle ADC = 90^\circ$ and $\angle DCB = 90^\circ$.",
             r"$AE \perp BC$, so $\angle AEC = 90^\circ$.",
             r"The angles of a quadrilateral add up to $360^\circ$, so $\angle DAE = 360^\circ - 3 \times 90^\circ = 90^\circ$."],
      answer=r"All four angles of $AECD$ are $90^\circ$, so $AECD$ is a rectangle."),
    W(label="Comparing p and l",
      q=[r"Can you now compare the lengths $p$ and $l$?"],
      qfig="fig_4_3",
      steps=[r"$AECD$ is a rectangle, so $AE = DC = p$.",
             r"$\triangle AEB$ has a right angle at $E$, and $AB = l$ is its hypotenuse.",
             r"By the Baudhayana Theorem, $l^2 = p^2 + BE^2$."],
      answer=r"$p \leq l$. The projection is never longer than the line."),
    W(label="When the projection has the same length",
      q=[r"When is the length of the projected line equal to its actual length?"],
      steps=[r"$l^2 = p^2 + BE^2$, so $p = l$ only when $BE = 0$.",
             r"$BE = 0$ means that $A$ and $B$ are at the same distance from the plane."],
      answer=r"When the line is parallel to the plane."),
    W(old="C61", take_a=["C61.IMG1"], label="Math Talk: projections of a square",
      q=[r"What do you think are the different possible projections of a square that we get based on its orientation?"],
      steps=[r"Square held parallel to the plane: the projection is a square of the same size.",
             r"Square tilted about one of its sides: the projection is a rectangle.",
             r"Square tilted about one of its diagonals: the projection is a rhombus. Other tilts give a parallelogram.",
             r"Square held perpendicular to the plane: the projection is a line segment."],
      answer=r"Sample answer: A square, a rectangle, a rhombus or another parallelogram, or just a line segment."),
    Q(label="Projections of a parallelogram",
      q=[r"What do you think is the projection of a parallelogram under different orientations?",
         r"Can this ever be a quadrilateral that is not a parallelogram?",
         r"As a starting point, you could think about the projection of a pair of parallel lines."],
      a=[PARALLELOGRAM_1, PARALLEL_LINES]),
    W(label="Math Talk: projection of a regular polygon",
      q=[r"What can you say about the projection of an $n$-sided regular polygon?",
         r"[Hint: Projection of a polygon is composed of the projections of its sides.]"],
      steps=[r"Each of the $n$ sides projects to a line segment, and these segments join at the projections of the corners.",
             r"If the polygon is parallel to the plane, every side keeps its length and every angle stays the same.",
             r"If it is tilted, the sides become shorter by different amounts.",
             r"If it is perpendicular to the plane, all the sides fall on one line."],
      answer=r"Sample answer: It is usually a polygon with $n$ sides: the same regular polygon when it is parallel to the plane, and usually not regular when it is tilted. When it is perpendicular to the plane it is a line segment."),
    W(label="Projections of a cube and a cone",
      q=[r"How would the projections of a cube and a cone look?"],
      steps=[r"A cube with one face parallel to the plane: its front face and back face fall on the same square.",
             r"A cone with its base perpendicular to the plane: its base falls on a line segment and its tip falls on one point away from it."],
      answer=r"Sample answer: Held as in Fig. 4.4 and Fig. 4.5, the projection of the cube is a square and the projection of the cone is a triangle.",
      afig="fig_4_4_5"),
    Q(label="Another object with the same projection",
      q=[r"See Figures $4.2$ - $4.5$. In each case, see if you can visualise another object that gives the same projection."],
      a=[r"Different lines and different cuboids giving the same projections", r"We see that a given projection is not made by a unique object."],
      qfig=["fig_4_2", "fig_4_3", "fig_4_4_5"], afig="fig_4_6"),
    W(label="Another object with the projection of a cone",
      q=[r"Find another object that makes the same projection as that of a given cone."],
      steps=[r"Seen from the side, a cone projects to a triangle. A square pyramid with the same width and height projects to the same triangle.",
             r"Seen from above, a cone projects to a circle. A cylinder or a ball of the same radius projects to the same circle."],
      answer=r"Sample answer: A square pyramid of the same width and height as the cone (seen from the side)."),
],

"M3.S22.T22": [
    L("C64", [
        r"For this reason, we often take three mutually perpendicular projections of an object. As shown in the figure, we consider a plane in front of the object called the vertical plane, a plane below the object called the horizontal plane and a plane to the side of the object called the side plane.",
        r"We give names to the projections on these three planes based on the directions from which the object is viewed. The projection on the vertical plane is called the front view, on the horizontal plane the top view and on the side plane the side view. These projections formalise the notion of profiles that we explored in an earlier section.",
    ]),
    L("C65", [
        r"Projections of the different lines in Fig. 4.6 -",
        r"[[fig:line_views]]",
        r"Projections of the different cuboids in Fig. 4.6 -",
        r"[[fig:cuboid_views]]",
    ]),
    L("C66", [SUM_VIEWS_2]),
],

"M3.S23.T23": [
    Q(label="Views of the objects in Fig. 4.6",
      q=[r"Let us see what these projections are for the objects shown in Fig. 4.6, when the planes shown are taken to be vertical planes."],
      a=[r"Projections of the different lines in Fig. 4.6 -", r"Projections of the different cuboids in Fig. 4.6 -"],
      qfig="fig_4_6", afig=["line_views", "cuboid_views"]),
],

"M3.S24.T24": [
    W(old=("C67", "C68"), figure_it_out=True, label="Figure it Out (views), Q1", cov="FiO4.q1",
      q=[r"Observe the front view, top view and side view of the different lines in Fig. 4.6. Is there any relation between their lengths?"],
      steps=[r"Every view is a projection, so no view is longer than the line itself.",
             r"If a line goes $a$ units along, $b$ units deep and $c$ units up, the squares of the lengths of its three views are $a^2 + c^2$, $a^2 + b^2$ and $b^2 + c^2$.",
             r"Adding them gives $2(a^2 + b^2 + c^2)$, which is twice the square of the length of the line.",
             r"The lines in Fig. 4.6 do not go up or down, so $c = 0$. If their front, top and side views have lengths $f$, $t$ and $s$, then $f = a$, $s = b$ and $t^2 = a^2 + b^2 = f^2 + s^2$."],
      answer=r"Yes. For the lines in Fig. 4.6, the square of the length in the top view equals the sum of the squares of the lengths in the front view and the side view."),
    W(old="C69", figure_it_out=True, label="Figure it Out (views), Q2", cov="FiO4.q2",
      q=[r"Find the front view, top view and side view of each of the following solids, fixing its orientation with respect to the vertical, horizontal and side planes: cube, cuboid, parallelepiped, cylinder, cone, prism, and pyramid. If needed, see the next problem for clues."],
      steps=[r"Cube resting on a face: all three views are squares.",
             r"Cuboid resting on a face: all three views are rectangles.",
             r"Parallelepiped leaning forward: the front view is a rectangle, the top view is a rectangle divided by one line, and the side view is a parallelogram.",
             r"Cylinder standing on its base: front view a rectangle, top view a circle, side view a rectangle.",
             r"Cone standing on its base: front view a triangle, top view a circle with its centre marked, side view a triangle.",
             r"Triangular prism with a triangle facing the front: front view a triangle, top view a rectangle divided into two by one line, side view a rectangle.",
             r"Square pyramid standing on its base: front view a triangle, top view a square with both diagonals, side view a triangle."],
      answer=r"Sample answer (front, top, side): cube: square, square, square. Cuboid: three rectangles. Parallelepiped: rectangle, divided rectangle, parallelogram. Cylinder: rectangle, circle, rectangle. Cone: triangle, circle, triangle. Prism: triangle, divided rectangle, rectangle. Pyramid: triangle, square with diagonals, triangle."),
    W(old="C70", figure_it_out=True, label="Figure it Out (views), Q3", cov="FiO4.q3",
      q=[r"Match each of the following objects with its projections."],
      qfig="match_objects",
      steps=[r"Number the rows of views from $1$ to $8$, from top to bottom, and look for the most telling view in each row.",
             r"Row $1$ shows the headlights and wheels of the car. Row $2$ shows a round container with a handle.",
             r"Row $3$ shows the sloping shape of the slide. Row $4$ shows the back and legs of the chair.",
             r"Row $5$ shows the three blades of the ceiling fan. Row $6$ shows the wide mouth and thin stem of the funnel.",
             r"Row $7$ shows the head and handle of the hammer. Row $8$ shows the spout and handle of the jug."],
      answer=r"Jug: row $8$. Funnel: row $6$. Hammer: row $7$. Car: row $1$. Slide: row $3$. Chair: row $4$. Ceiling fan: row $5$. Container with a handle: row $2$."),
],

"M3.S25.T25": [
    L("C71", [
        r"Shadows",
        r"Place an object in front of a plane, such as a wall of your room. Shine a torch light on the object in a direction perpendicular to the wall.",
        SHADOW_SEE,
        r"Now, imagine your torch is extremely powerful and will continue casting a shadow of the object on the wall, no matter how far back you move it.",
        r"If this imaginary torch always points in a direction perpendicular to the wall, then, as the distance between the torch and the object increases, the shadow of the object will become indistinguishable from the projection of the object to the wall plane!",
        r"Although this experiment may sound fanciful, you have encountered one such extremely powerful and distant torch before … namely, the Sun! Indeed, when sunlight is perpendicular to a plane, the shadows it casts on that plane are indistinguishable from projections!",
    ]),
    L("C72", [
        r"Earlier we asked what the projection of a parallelogram might look like. " + PARALLELOGRAM_1,
        PARALLEL_LINES,
        r"This property is useful for drawing projections of objects.",
    ]),
    L("C73", [SUM_VIEWS_1 + " " + SUM_VIEWS_2]),
],

"M3.S26.T26": [
    Q(label="Shadows: what you see",
      q=[r"Place an object in front of a plane, such as a wall of your room. Shine a torch light on the object in a direction perpendicular to the wall.",
         r"What do you see?"],
      a=[SHADOW_SEE],
      qfig="torch_setup"),
    W(label="Shadows: changing the distance of the torch",
      q=[r"Observe what happens to the size of the shadow as you vary the distance between your torch and your object."],
      steps=[r"Keep the object and the wall fixed.",
             r"Move the torch closer to the object: the shadow becomes bigger.",
             r"Move the torch farther from the object: the shadow becomes smaller, closer to the size of the object."],
      answer=r"Sample answer: The shadow grows when the torch comes closer to the object and shrinks when the torch moves away."),
    W(label="Try This: why the size of the shadow changes",
      q=[r"Observe what happens to the size of the shadow as you vary the distance between your torch and your object.",
         r"Why does this happen?"],
      steps=[r"Light travels in straight lines and spreads out from the torch.",
             r"The shadow is the part of the wall that these lines cannot reach because the object is in the way.",
             r"When the torch is near, the lines that just pass the edges of the object spread widely, so they are far apart at the wall.",
             r"When the torch is far, these lines are nearly parallel, so they stay almost as far apart as the edges of the object."],
      answer=r"The light spreads out from the torch. The nearer the torch, the more the light spreads beyond the object, so the bigger the shadow."),
],

"M3.S27.T27": [
    W(old=("C74", "C75"), figure_it_out=True, label="Figure it Out (shadows), Q1", cov="FiO5.q1",
      q=[r"Draw the top view, front view and the side view of each of the following combinations of identical cubes."],
      steps=[r"Number the solids $1$ to $6$, left to right and top to bottom. The side view is taken from the right, so the front of the solid is on its left.",
             r"Solid $1$: top view, $2$ squares in a row with $1$ square behind the right one; front view, $2$ squares in a row; side view, $2$ squares in a row.",
             r"Solid $2$: top view, $2$ squares in a row with $1$ square in front of the left one; front view, $2$ squares in a row with $1$ on top of the right one; side view, $2$ squares in a row with $1$ on top of the right one.",
             r"Solid $3$: top view, $3$ squares in a row with $1$ square in front of the left one; front view, $3$ squares in a row; side view, $2$ squares in a row.",
             r"Solid $4$: top view, a $3 \times 3$ square; front view, columns of $3$, $3$ and $2$ squares; side view, columns of $1$, $1$ and $3$ squares.",
             r"Solid $5$: top view, $2$ squares in a row; front view, a column of $3$ squares with $1$ square to the right of the middle one; side view, a column of $3$ squares.",
             r"Solid $6$: top view, a $3 \times 3$ square without its front right square; front view, columns of $3$, $2$ and $3$ squares; side view, columns of $1$, $1$ and $3$ squares."],
      answer=r"The three views of all six solids are shown in the figure."),
    W(old="C76", figure_it_out=True, label="Figure it Out (shadows), Q2", cov="FiO5.q2",
      q=[r"Imagine eight identical cubes, glued together along faces to form the letter ‘C’.",
         r"(i) This looks like a ‘C’ from the front. What does it look like from the side? From the top?",
         r"(ii) Glue additional cubes to make a shape that looks like ‘C’ from the front and ‘A’ from the top.",
         r"(iii) Now, can you glue even more cubes to make it look like ‘C’ from the front, ‘A’ from the top, and ‘F’ from the side?",
         r"(iv) Can you think of other letter combinations to make with a single combination of cubes in this manner?"],
      steps=[r"(i) The letter has $3$ cubes in the top row, $1$ cube at the left in each of the two middle rows and $3$ in the bottom row. From the side we see a column of $4$ squares. From the top we see a row of $3$ squares.",
             r"The letter ‘A’ shown is $4$ squares wide, so first glue one more cube to the end of the top row and one to the end of the bottom row. The ‘C’ is now $4$ cubes wide.",
             r"(ii) Treat this ‘C’ as the back wall. At the level of its top row, glue $8$ cubes in front of it: one in front of each end, then a full row of $4$, then one in front of each end of that row. From the top this is ‘A’, and from the front it is still ‘C’.",
             r"(iii) Glue $3$ cubes in a line going forward from the left cube in the second row from the bottom. Seen from the left side, the shape is now ‘F’. The front and top views do not change.",
             r"(iv) For example, an ‘L’ from the front and a ‘T’ from the top can also be made with one set of cubes."],
      answer=r"(i) From the side a column of $4$ squares; from the top a row of $3$ squares. (ii) Yes, with $18$ cubes. (iii) Yes, with $21$ cubes. (iv) Yes, for example ‘L’ from the front and ‘T’ from the top.",
      afig="letter_solid"),
    W(old="C77", figure_it_out=True, label="Figure it Out (shadows), Q3", cov="FiO5.q3",
      q=[r"Which solid corresponds to the given top view, front view, and side view?"],
      steps=[r"The top view shows that the left half of the solid comes farther forward than the right half, and that there is no gap in the middle of the front. This rules out the solids with a notch cut into the front.",
             r"The front view shows that the tall part at the back is higher on the left than on the right.",
             r"The side view shows a low part in front, two steps deep, and the tall part only at the back.",
             r"Only solid (ii) has all of these."],
      answer=r"Solid (ii)."),
    W(old="C78", figure_it_out=True, label="Figure it Out (shadows), Q4", cov="FiO5.q4",
      q=[r"Using identical cubes, make a solid that gives the following projections."],
      steps=[r"Use the top view to decide where the cubes stand, then use the front view and the side view to decide how high each column is.",
             r"For (i), (ii), (iii): in the bottom layer put cubes at the left and right of the front row, three cubes in the middle row, and two cubes (middle and right) in the back row. Put one more cube on each of the two back cubes. This uses $9$ cubes.",
             r"For (iv), (v), (vi): in the bottom layer put one cube at the left of the front row, two cubes in the middle row and two in the back row. Put one more cube on each of the two back cubes. This uses $7$ cubes.",
             r"For (vii), (viii), (ix): build the second solid and put one more cube on top of its back right column. This uses $8$ cubes."],
      answer=r"Sample answer: The three solids use $9$, $7$ and $8$ cubes, as shown in the figure."),
    W(old="C79", figure_it_out=True, label="Figure it Out (shadows), Q5", cov="FiO5.q5",
      q=[r"Find the number of cubes in this stack of identical cubes."],
      steps=[r"Count layer by layer from the top, including the hidden cubes that support the cubes above them.",
             r"The layers have $1$, $3$, $6$ and $10$ cubes.",
             r"Total $= 1 + 3 + 6 + 10 = 20$."],
      answer=r"There are $20$ cubes."),
    W(old="C80", figure_it_out=True, label="Figure it Out (shadows), Q6", cov="FiO5.q6",
      q=[r"What are the different shapes the projection of a cube can make under different orientations?"],
      steps=[r"With one face parallel to the plane, the projection is a square.",
             r"Turned about one edge, so that two faces are seen, the projection is a rectangle.",
             r"Turned so that three faces are seen, the projection is a hexagon. When the cube is balanced on a corner, it is a regular hexagon."],
      answer=r"A square, a rectangle or a hexagon.",
      afig="cube_projections"),
],

"M3.S28.T28": [
    L("C81", [
        r"Isometric Projections",
        r"In general we lose information when projecting a solid to a plane. But depending on the orientation of the solid, we can sometimes recover much of the information we’ve lost.",
        r"Let us consider an orientation of a cube in which the lengths of the projections of all the edges of the cube are equal. Such a projection is called the isometric projection of the cube. ‘Isometric’ means ‘equal measure’ in Greek.",
        r"Imagine balancing a cube perfectly on one of its corner vertices, and then projecting it down to the floor plane. This projection is isometric and appears as shown.",
        r"The isometric representation of a cube is a regular hexagon. If the cube is made of glass, then all the edges would be visible.",
        r"This structure is the basis for isometric drawing! Tile the plane with hexagons and we get an isometric grid.",
        r"Isometric grids are widely used in engineering. They make it easy to draw projections of solids and to measure lengths along all the $3$ primary directions - length, depth and height, as shown in Fig. 4.7.",
        r"[[fig:fig_4_7]]",
    ]),
    L("C82", [
        r"Drawing on Isometric Grids",
        r"As seen in Fig. 4.7, there are three principal axes of the solid shape, which we will call the depth axis, length axis, and height axis.",
        r"The edges of the grid appear in three different orientations: $/$, $\backslash$ and $|$. We will associate height to $|$, depth to $/$, and length to $\backslash$.",
        r"[[fig:grid_axes]]",
        r"While drawing on the grid, it may be useful to draw edge by edge, counting the number of units you want to go along a given axis.",
        r"For example, you can draw a $1 \times 1 \times 1$ cube as follows.",
        r"[[fig:unit_cube]]",
        r"Feel free to add shading, if it helps you visualise the solid.",
        r"The first tetris shape is a row of four cubes joined face-to-face. In order to draw this solid, you will need to choose an orientation for the row of four cubes.",
        r"Let’s draw it oriented along the depth axis. You could draw it cube-by-cube, but in that case you may need to erase the lines that get hidden by additional cubes. (If you don’t have an eraser, you can also draw faint lines initially, and then darken the visible ones later.)",
        r"[[fig:row_cube_by_cube]]",
        r"You could also draw it all at once, by counting edges as you go:",
        r"[[fig:row_all_at_once]]",
        r"Similarly, you could draw the shape oriented along the height axis or the length axis.",
        r"[[fig:row_other_axes]]",
    ]),
    L("C83", [
        r"In your drawing, moving in the vertical direction on the isometric paper corresponds to moving along the height axis of the solid. Similarly, moving along the $\backslash$ or $/$ direction on the paper corresponds to moving along the length or depth axis respectively of the solid.",
        ISO_WHY,
    ]),
    L("C84", [SUM_ISO]),
],

"M3.S29.T29": [
    W(label="Math Talk: a cube balanced on a corner",
      q=[r"Construct a model of a cube and use your hands to keep it balanced on one corner vertex. Can you try to understand why all the projected edges have equal length?"],
      steps=[r"When the cube is balanced on a corner, the opposite corner is straight above it.",
             r"Turning the cube by one third of a full turn about this upright line leaves it looking the same. So the $3$ edges at the bottom corner are tilted equally to the floor.",
             r"Each of the other $9$ edges is parallel to one of these $3$, so all $12$ edges are tilted equally.",
             r"Edges of equal length that are tilted equally have projections of equal length."],
      answer=r"All $12$ edges of the cube make the same angle with the floor, so their projections have the same length."),
    W(label="Drawing the Tetris shapes as cubes",
      q=[r"Have you played Tetris? There are five basic shapes in Tetris, corresponding to the different ways of arranging four squares.",
         r"Imagine these are cubes, not squares. Draw each of these on your isometric paper (you can find it at the end of the book)."],
      qfig="tetris_shapes", afig="tetris_solids",
      steps=[r"Let each square become a cube of side $1$ unit, with the shape lying flat.",
             r"Let one side of the shape run along the length direction of the grid and the other along the depth direction.",
             r"Draw edge by edge, counting units, and erase the lines that are hidden."],
      answer=r"Sample answer: The five solids, each made of $4$ cubes, are drawn in the figure."),
    W(old=("C85", "C86"), label="Drawing a 2 × 2 × 2 cube", cov="4.2.iso_axes_cube",
      q=[r"For example, you can draw a $1 \times 1 \times 1$ cube as follows. How would you draw a $2 \times 2 \times 2$ cube? Feel free to add shading, if it helps you visualise the solid."],
      steps=[r"Draw it like the $1 \times 1 \times 1$ cube, but make every edge $2$ units long.",
             r"Draw a regular hexagon with each side $2$ units on the grid.",
             r"From its centre, draw three edges of $2$ units to alternate corners of the hexagon.",
             r"Shade the three faces differently if you like."],
      answer=r"A regular hexagon of side $2$ units with three edges of $2$ units from its centre, as shown in the figure."),
    Q(label="Why isometric paper shows shapes well",
      q=[r"Why is this correspondence between directions on isometric paper and axes of the solid so effective for communicating the shape of the solid?"],
      a=[ISO_WHY]),
    W(label="Drawing the other Tetris shapes",
      q=[r"Can you try drawing the other tetris shapes on isometric paper?"],
      qfig="tetris_shapes", afig="tetris_solids",
      steps=[r"The first shape, a row of four cubes, is already drawn. Take the other four shapes one at a time.",
             r"Decide which edges run along the length, the depth and the height.",
             r"Draw edge by edge, counting units, and keep only the lines that can be seen."],
      answer=r"Sample answer: The square, L, zigzag and T shapes made of cubes are drawn in the figure."),
],

"M3.S30.T30": [
    W(old=("C87", "C88"), figure_it_out=True, label="Figure it Out (isometric drawing), Q1", cov="FiO6.q1",
      q=[r"In addition to the $5$ ways shown in Fig. 4.8, are there any additional ways of gluing four cubes together along faces? Can you visualise and draw these as well?"],
      steps=[r"All $5$ shapes of Fig. 4.8 lie flat. A new shape must have a cube that comes out of the flat surface.",
             r"Start with three cubes in an L shape, lying flat.",
             r"Put the fourth cube on top of the corner cube: three arms meet at one corner.",
             r"Put the fourth cube on top of one end cube instead: the shape twists. Putting it on top of the other end cube gives its mirror image."],
      answer=r"Yes, there are $3$ more: one with three arms meeting at a corner and two twisted shapes that are mirror images of each other. That makes $8$ ways in all."),
    W(old="C89", figure_it_out=True, label="Figure it Out (isometric drawing), Q2", cov="FiO6.q2",
      q=[r"Draw the following figures on the isometric grid.",
         r"[Hint: It may be useful to determine whether the edge to be currently drawn - say, along the height - goes from down to up or up to down. Accordingly, draw the line segment on the grid either in the direction of the height axis or opposite to it.]"],
      steps=[r"First figure: $3$ cubes in a row along the depth, with $2$ more cubes standing on the back one.",
             r"Second figure: $3$ cubes in a row along the length, with $2$ more cubes standing on the middle one.",
             r"Third figure: three steps of heights $3$, $2$ and $1$ units, each $1$ unit wide and $3$ units deep.",
             r"Draw each figure edge by edge along the three grid directions, counting units."],
      answer=r"Sample answer: The three figures drawn on the isometric grid are shown in the figure."),
    W(old="C90", figure_it_out=True, label="Figure it Out (isometric drawing), Q3", cov="FiO6.q3",
      q=[r"Is there anything strange about the path of this ball? Recreate it on the isometric grid.",
         r"[Hint: Consider a portion of this figure that is physically realisable and identify the $3$ primary directions.]"],
      steps=[r"Follow the arrows. The ball moves along the tops of the cubes and at two places it climbs up a step.",
             r"It never comes down a step, yet it reaches the place where it started.",
             r"In a real solid it would then be $2$ units higher than where it started, so this path cannot exist.",
             r"Each part of the figure by itself can be built. The drawing joins a far, high end to a near, low end so that they look like one place.",
             r"To recreate it, draw the cubes one arm at a time along the height, length and depth directions of the grid."],
      answer=r"Yes. The ball keeps climbing but still returns to its starting point, which is impossible in a real solid."),
    W(old="C91", figure_it_out=True, label="Figure it Out (isometric drawing), Q4", cov="FiO6.q4",
      q=[r"Observe this triangle.",
         r"(i) Would it be possible to build a model out of actual cubes? What are the front, top, and side profiles of this impossible triangle?",
         r"(ii) Recreate this on an isometric grid.",
         r"(iii) Why does the illusion work?"],
      steps=[r"(i) The three arms go along the height, the length and the depth. In real space, the two ends of such a chain cannot meet, so the closed triangle cannot be built.",
             r"A model with three arms of $5$ cubes each, left open at one corner ($13$ cubes), looks like this triangle from one viewpoint. Its front, top and side profiles are each an L shape with $5$ squares along each arm.",
             r"(ii) On the grid, draw $5$ cubes along the height, then $5$ along the length and $5$ along the depth, so that the last cube lands on the first.",
             r"(iii) The drawing does not show how far away a point is. Two ends, one far behind the other, are drawn at the same spot, so we see them as joined."],
      answer=r"(i) No, the closed triangle cannot be built; an open model that looks like it has L-shaped front, top and side profiles. (ii) Draw three arms of cubes along the three grid directions. (iii) The drawing loses depth, so the two ends appear to be joined."),
],

"M3.S31.T31": [
    L("C92", [
        r"Summary",
        SUM_FRACTALS_1,
        SUM_FRACTALS_2,
        SUM_NETS,
        SUM_PATH,
        SUM_VIEWS_1 + " " + SUM_VIEWS_2,
        SUM_ISO,
    ]),
],
}


# =============================================================================================== new pictures
def F(title, page, alt, text, draw, checks=(), avoid=()):
    return {"title": title, "page": page, "alt": alt, "text": list(text), "draw": draw,
            "checks": list(checks), "avoid": list(avoid)}


FIGURES = {
    "midpoint_proof": F(
        "Joining the midpoints of an equilateral triangle", 3,
        "An equilateral triangle ABC with the midpoints D, E, F of its sides joined, making four small equilateral triangles.",
        ["A", "B", "C", "D", "E", "F"],
        "Draw an equilateral triangle with A at the top, B at the bottom left and C at the bottom right. Mark the midpoint D of BC, "
        "E of CA and F of AB with dots, and join D, E, F by straight segments. Label all six points. Shade the small corner triangle AFE lightly.",
        ["D, E, F are exactly at the midpoints", "Four equal small triangles"], ["any lengths or angle values"]),
    "wedding_blanket": F(
        "A woven wedding blanket with diamonds inside diamonds", 5,
        "A cream woven blanket with dark diamond shaped patterns that contain smaller diamond shaped patterns.",
        ["Nigerian Fulani Wedding Blanket"],
        "A rectangular cream coloured woven blanket with a narrow red stripe near the left edge and several columns of dark brown and red "
        "woven motifs. The main motifs are large diamonds; inside each large diamond is a smaller diamond, and inside that a still smaller "
        "one. Caption below: 'Nigerian Fulani Wedding Blanket'.",
        ["At least three sizes of diamond, one inside another"], ["any other writing"]),
    "lizard_print": F(
        "Lizards repeating at smaller and smaller scales", 6,
        "A square print of interlocking green, black and white lizards that get smaller and smaller towards the centre.",
        [],
        "A square print: rings of identical interlocking lizards in green, black and white around the centre of the square. Each ring "
        "nearer the centre repeats the same lizards at a smaller size, until they are tiny at the middle. An original drawing, not a copy of any artwork.",
        ["Same lizard shape in every ring", "Size decreases towards the centre"], ["any writing"]),
    "elephant_profiles": F(
        "Two profiles of one elephant", 7,
        "An elephant seen from the side and from the front, and below each the plain outline seen from that viewpoint.",
        [],
        "Top row: a grey cartoon elephant seen from the side (facing left) and the same elephant seen from the front. Bottom row: under "
        "each, the same shape as a flat grey silhouette with a bold outline, so the two outlines can be compared.",
        ["The side outline and the front outline are clearly different"], ["any writing"]),
    "cartoon_hole": F(
        "A cartoon cat leaves a hole shaped like its outline", 7,
        "A cartoon cat runs at a wall and bursts through it, leaving a hole shaped exactly like the cat's outline.",
        [],
        "Three panels left to right: an original cartoon cat running towards a wall with arms spread; a burst of light and flying pieces as "
        "it hits the wall; the wall afterwards with a hole whose shape is exactly the outline of the running cat.",
        ["The hole matches the cat's outline"], ["any known cartoon character", "any writing"]),
    "hexagon_thirds": F(
        "Cutting the corners of an equilateral triangle at the thirds", 7,
        "An equilateral triangle with each side marked into thirds; cutting off the three corners leaves a regular hexagon.",
        [],
        "An equilateral triangle. Mark the two points that divide each side into three equal parts. Join the marks nearest each corner "
        "with a dashed cut line. Fill the six-sided region left in the middle; leave the three small corner triangles white.",
        ["The hexagon has six equal sides"], ["any writing"]),
    "fig_4_1": F(
        "Fig. 4.1, a net of a cube", 11,
        "A net of a cube: a column of four equal squares with one square on each side of the third square from the top.",
        ["Fig. 4.1"],
        "Six equal squares with black outlines. A vertical column of four squares. One square is attached to the left and one to the right "
        "of the third square from the top. Caption below: 'Fig. 4.1'.",
        ["Exactly six squares", "The side squares are on the third square from the top"], ["fold arrows", "letters on the faces"]),
    "same_nets": F(
        "Three drawings of the same net of a cube", 12,
        "Three nets, each a row of four squares with one square above and one below, which are turns or flips of one another.",
        [],
        "Three nets of equal squares side by side. Give each square as (column, row), row 0 at the top. First: (2,0), (0,1), (1,1), (2,1), "
        "(3,1), (0,2). Second: (3,0), (0,1), (1,1), (2,1), (3,1), (1,2). Third: (0,0), (0,1), (1,1), (2,1), (3,1), (2,2).",
        ["Six squares in each", "All three are the same net turned or flipped"], ["any writing"]),
    "cylinder_unfold": F(
        "A cylinder opened into its net", 13,
        "A cylinder with its two circular faces lifted off, and beside it the net: a rectangle with a circle above and a circle below.",
        ["height"],
        "Left: an upright cylinder with a dashed vertical cut line along its height, one circle just above it and one just below it, and a "
        "vertical double arrow beside it labelled 'height'. Right: a wide rectangle with one circle touching the middle of its top side and "
        "an equal circle touching the middle of its bottom side.",
        ["Both circles are equal", "The rectangle's long side is about 3.14 times the diameter of a circle"], ["any lengths on the rectangle"]),
    "cone_slant": F(
        "A cone with the line l from its tip", 13,
        "A cone with tip O and a dashed line l from O down its surface to the base circle.",
        ["O", "l"],
        "An upright cone drawn with black lines. Label the tip O. Draw a dashed straight line from O to a point on the front of the base "
        "circle and label it l.",
        ["The line l runs from the tip to the rim"], ["the unrolled shape"]),
    "cone_net": F(
        "The net of a cone: part of a circle with centre O", 13,
        "A part of a circle with centre O, bounded by two radii and an arc.",
        ["O", "l"],
        "Part of a circle with centre O: two equal straight edges from O (the gap between them opens upwards) and the longer circular arc "
        "joining their ends. Mark O with a dot and label one straight edge l.",
        ["O is the centre of the arc", "Both straight edges are equal"], ["the cone itself"]),
    "off_centre_net": F(
        "A net in which O is not the centre of the boundary circle", 13,
        "A flat net with two equal straight edges from O and a circular boundary whose centre is a different point.",
        ["O", "centre of the circle"],
        "Draw a circle of radius 5 units as a thin guide with its centre marked by a small cross and labelled 'centre of the circle'. Mark "
        "O 2 units straight above that centre. Draw two straight edges of equal length from O to the circle, 50 degrees to the left and "
        "right of the upward direction. Outline in bold the two edges and the longer arc of the circle that joins their ends.",
        ["O is clearly not at the centre", "The two straight edges are equal"], ["the folded surface"]),
    "tetrahedron_net_cm": F(
        "A net of a regular tetrahedron with measurements", 12,
        "An equilateral triangle of side 10 cm divided into four equilateral triangles of side 5 cm.",
        ["10 cm", "5 cm"],
        "An equilateral triangle; join the midpoints of its sides with dashed fold lines to make four equal triangles. Label one whole side "
        "'10 cm' and one side of a small triangle '5 cm'.",
        ["Four equal triangles"], []),
    "square_pyramid_net": F(
        "A net of a square pyramid with measurements", 12,
        "A square of side 5 cm with an equilateral triangle on each of its four sides.",
        ["5 cm"],
        "A square with an equilateral triangle of the same side attached outwards on each of its four sides. The sides of the square are "
        "dashed fold lines. Label one side '5 cm'.",
        ["Four equilateral triangles", "One square"], []),
    "triangular_prism_net": F(
        "A net of a triangular prism with measurements", 13,
        "Three rectangles of 8 cm by 4 cm side by side with an equilateral triangle above and below the middle one.",
        ["4 cm", "8 cm"],
        "Three equal rectangles side by side, each 4 units wide and 8 units tall. An equilateral triangle of side 4 units is attached above "
        "the middle rectangle and another below it. Fold lines dashed. Label one width '4 cm' and one height '8 cm'.",
        ["Three rectangles and two equilateral triangles"], []),
    "octahedron": F(
        "An octahedron", 14,
        "An octahedron: two square pyramids joined at their square bases.",
        ["Octahedron"],
        "A regular octahedron in three dimensions with lightly shaded see-through faces, visible edges solid and hidden edges dashed. "
        "Caption 'Octahedron'.",
        ["Eight triangular faces, six vertices"], []),
    "octahedron_net": F(
        "One net of an octahedron", 14,
        "A net of eight equilateral triangles: a strip of six with one triangle above and one below.",
        [],
        "Eight equal equilateral triangles. First a horizontal strip of six triangles pointing alternately up and down, starting with one "
        "pointing up. Add one triangle pointing up on the top side of the fourth triangle, and one pointing down below the bottom side of the third.",
        ["Exactly eight triangles", "One above the fourth, one below the third"], ["any writing"]),
    "dodecahedron": F(
        "A dodecahedron", 14,
        "A dodecahedron, a solid whose twelve faces are all pentagons.",
        ["Dodecahedron"],
        "A regular dodecahedron in three dimensions with lightly shaded see-through faces and faint hidden edges. Caption 'Dodecahedron'.",
        ["Twelve regular pentagon faces"], []),
    "ant_top": F(
        "Ant on the side face, laddu on the top face", 15,
        "A cuboid with a laddu at the centre of its top face and an ant at the centre of its small side face.",
        ["Laddu (at the centre of the top face)", "Ant (at the centre of the side face)"],
        "A long cuboid in three dimensions showing the front, top and right end faces. A round yellow laddu sits at the centre of the top "
        "face and a black ant at the centre of the right end face. Label them 'Laddu (at the centre of the top face)' and "
        "'Ant (at the centre of the side face)' with arrows.",
        ["Both are exactly at the centres of their faces"], ["any path"]),
    "ant_edge": F(
        "Ant on the side face, laddu at the centre of an edge", 15,
        "A cuboid with a laddu at the centre of the front top edge and an ant at the centre of the small side face.",
        ["Laddu (at the centre of the edge)"],
        "A long cuboid showing the front, top and right end faces. A laddu sits at the midpoint of the long edge where the front face meets "
        "the top face, labelled 'Laddu (at the centre of the edge)'. A black ant is at the centre of the right end face.",
        ["The laddu is at the midpoint of that edge"], ["any path"]),
    "two_paths_cuboids": F(
        "Two paths drawn on the cuboid", 15,
        "Two cuboids, one with a red path from the ant to the laddu on the top face and one with a blue path to the laddu on an edge.",
        [],
        "Two long cuboids side by side, each with an ant at the centre of the right end face. Left: laddu at the centre of the top face; a "
        "red path goes straight up the end face to its top edge and then straight along the top face to the laddu. Right: laddu at the "
        "midpoint of the front top edge; a blue path goes straight from the ant to the front top corner of that end face and then along the "
        "front top edge to the laddu.",
        ["Left path red, right path blue"], ["the nets", "any statement about which path is shortest"]),
    "two_paths_nets": F(
        "The two paths drawn on the net", 16,
        "Two nets of the cuboid: on the first the red path is one straight line, on the second the blue path bends.",
        [],
        "Two cross shaped cuboid nets side by side. Each is a column of four long rectangles with a small square on the left and on the "
        "right of the second rectangle from the top. Left net: laddu at the centre of the second rectangle, ant at the centre of the right "
        "square, one straight horizontal red line between them. Right net: laddu at the middle of the lower side of the second rectangle; a "
        "blue line goes from the ant at the centre of the right square down to the lower left corner of that square, then horizontally to the laddu.",
        ["The red line is straight", "The blue line has one bend"], []),
    "top_path_net": F(
        "The shortest path to the laddu on the top face", 16,
        "A net of the cuboid with one straight red line from the ant to the laddu, and the same path on the cuboid.",
        [],
        "Left: a cross shaped cuboid net (a column of four long rectangles, a small square on each side of the second rectangle). Laddu at "
        "the centre of the second rectangle, ant at the centre of the right square, a straight red line between them. Right: the folded "
        "cuboid with the same red path going up the end face and along the top face.",
        ["The line on the net is straight"], ["any lengths"]),
    "edge_paths": F(
        "The red path to the laddu on the edge is the shortest", 16,
        "A net and a cuboid showing a straight red path and a bent blue path from the ant to the laddu at the centre of an edge.",
        ["Laddu (at the centre of the edge)", "The red path is the shortest"],
        "Left: a cross shaped cuboid net (a column of four long rectangles, a small square on each side of the second rectangle). Laddu at "
        "the middle of the lower side of the second rectangle, ant at the centre of the right square. A straight red line joins them. A "
        "blue line goes from the ant to the lower left corner of the right square and then horizontally to the laddu. Right: the cuboid "
        "with the laddu labelled 'Laddu (at the centre of the edge)' and both paths. Caption 'The red path is the shortest'.",
        ["The red line is straight on the net"], []),
    "net_outside": F(
        "The straight line goes outside the net", 17,
        "A net of an 8 cm by 4 cm by 4 cm cuboid where the straight line from the ant to the laddu passes outside the net.",
        ["8 cm", "4 cm"],
        "Use units of 1 cm, y downward. A column of four rectangles, each 8 wide and 4 tall (rows y 0 to 4, 4 to 8, 8 to 12, 12 to 16, x 0 "
        "to 8). A 4 by 4 square on the left of the second rectangle (x -4 to 0, y 4 to 8) and one on its right (x 8 to 12, y 4 to 8). Ant at "
        "(10, 6). Laddu at (6, 12). A straight blue line from the ant to the laddu. Label the sides '8 cm' and '4 cm'.",
        ["Part of the line is outside the net"], ["the length of the line"]),
    "net_shortest": F(
        "The shortest path", 17,
        "The same cuboid unfolded differently, so the straight line from the ant to the laddu stays inside the net.",
        ["The shortest path"],
        "Use units of 1 cm, y downward. A column of four rectangles, each 8 wide and 4 tall (x 0 to 8). A 4 by 4 square on the left of the "
        "second rectangle (y 4 to 8) and a 4 by 4 square on the right of the third rectangle (x 8 to 12, y 8 to 12). Ant at (10, 10). "
        "Laddu at (6, 12). A straight red line joins them. Caption 'The shortest path'.",
        ["The whole line lies inside the net"], []),
    "box_30": F(
        "The box with the laddu on one end and the ant on the other", 18,
        "A box 30 cm long with square ends of side 12 cm, the laddu 1 cm above the bottom of one end and the ant 1 cm below the top of the other.",
        ["30 cm", "12 cm", "6 cm", "1 cm", "laddu (stuck to the back of the box)"],
        "In the middle a long cuboid labelled '30 cm'. To its left the left end face drawn flat: a square labelled '12 cm' on two sides, "
        "with the laddu halfway across ('6 cm') and '1 cm' above the bottom edge. To its right the right end face drawn flat: a square "
        "labelled '12 cm', with the ant halfway across ('6 cm') and '1 cm' below the top edge. Arrows show which end each square is. Label "
        "'laddu (stuck to the back of the box)'.",
        ["Laddu 1 cm from the bottom", "Ant 1 cm from the top"], ["any path", "42 cm or 40 cm"]),
    "unfoldings_30": F(
        "Two ways of unfolding the 30 cm box", 18,
        "Two nets of the box: in one the straight path is 42 cm, in the other it is the slant side of a right triangle with sides 32 cm and 24 cm.",
        ["42 cm", "32 cm", "24 cm"],
        "Units of 1 cm, y downward. Net 1: a column of four rectangles each 30 wide and 12 tall; a 12 by 12 square on the left and one on "
        "the right of the top rectangle. Laddu at (-11, 6), ant at (31, 6), straight line labelled '42 cm'. Net 2: the same column; a "
        "square on the right of the top rectangle and a square on the left of the third rectangle. Ant at (31, 6), laddu at (-1, 30), "
        "straight line joining them, with a horizontal leg labelled '32 cm' and a vertical leg labelled '24 cm'.",
        ["The legs are 32 and 24", "The first path is 42"], []),
    "point_projection": F(
        "The projection of a point on a plane", 19,
        "A point P and a plane M; the perpendicular from P meets the plane at O.",
        ["P", "M", "O", "X", "O is the projection of P"],
        "An upright plane drawn as a parallelogram labelled M. A point P to its right. A straight segment from P meets the plane at O. "
        "Draw a line OX lying in the plane, going upwards from O, and a right angle mark between OP and OX. Caption 'O is the projection of P'.",
        ["Right angle at O"], []),
    "fig_4_2": F(
        "Fig. 4.2, the projection of a line", 19,
        "Two pictures of a line in space and its projection on a plane, drawn with dashed perpendiculars.",
        ["Projection", "Fig. 4.2"],
        "Two pictures side by side, each with an upright plane and a line segment to its right. Dashed segments from both ends of the line "
        "meet the plane at right angles; the segment joining the two feet is labelled 'Projection'. In the first picture the line is "
        "parallel to the plane; in the second it is tilted so that one end is farther from the plane. Caption 'Fig. 4.2'.",
        ["Right angle marks at both feet", "First: projection as long as the line; second: shorter"], []),
    "fig_4_3": F(
        "Fig. 4.3, a line AB and its projection DC", 20,
        "A line AB of length l, its projection DC of length p on a plane, and the segment AE drawn perpendicular to BC.",
        ["A", "B", "C", "D", "E", "p", "l", "Fig. 4.3"],
        "An upright plane. A segment AB to its right labelled l, with B farther from the plane than A. Dashed perpendiculars from A to D "
        "and from B to C on the plane, with right angle marks at D and C. Segment DC labelled p. A dashed segment AE with E on BC, a right "
        "angle mark at E, labelled p. Caption 'Fig. 4.3'.",
        ["E lies on BC", "AE is parallel to DC"], []),
    "fig_4_4_5": F(
        "Fig. 4.4 and Fig. 4.5, projections of a cube and a cone", 20,
        "A cube whose projection on a plane is a square, and a cone whose projection on a plane is a triangle.",
        ["Fig. 4.4", "Fig. 4.5"],
        "Left: an upright plane and a cube beside it with one face parallel to the plane; dashed perpendicular lines from its corners end "
        "on a square on the plane. Caption 'Fig. 4.4'. Right: an upright plane and a cone standing on its base; dashed perpendicular lines "
        "end on a triangle on the plane. Caption 'Fig. 4.5'.",
        ["The cube gives a square", "The cone gives a triangle"], []),
    "fig_4_6": F(
        "Fig. 4.6, different objects with the same projection", 21,
        "Three different lines with one projection, and three different cuboids with one projection.",
        ["Fig. 4.6", "Different lines and different cuboids giving the same projections"],
        "Top: an upright plane; three segments starting from one point in space and ending on one common dashed perpendicular line, so all "
        "three have the same projection, drawn as one segment on the plane. Bottom: an upright plane; a row of three equal cubes pointing "
        "away from the plane (hidden edges dashed), showing cuboids 1, 2 and 3 cubes long, all with the same square projection. Captions "
        "'Fig. 4.6' and 'Different lines and different cuboids giving the same projections'.",
        ["One projection for the three lines", "One square for the three cuboids"], []),
    "line_views": F(
        "Front, top and side views of the three lines", 23,
        "A table of the front view, top view and side view of three lines with the same front view.",
        ["Front View", "Top View", "Side View"],
        "A table of boxes with three rows and the headings 'Front View', 'Top View', 'Side View'. Front View: the same horizontal segment "
        "of length 10 units in every row. Top View: row 1 a horizontal segment of length 10; row 2 a segment going 10 right and 2 down; "
        "row 3 a segment going 10 right and 4.5 down. Side View: row 1 a single dot; row 2 a horizontal segment of length 2; row 3 a "
        "horizontal segment of length 4.5.",
        ["Side lengths 0, 2, 4.5 match the drop in the top view"], []),
    "cuboid_views": F(
        "Front, top and side views of the three cuboids", 23,
        "A table of the front view, top view and side view of cuboids that are one, two and three cubes long.",
        ["Front View", "Top View", "Side View"],
        "A table of boxes with three rows and the headings 'Front View', 'Top View', 'Side View'. Front View: the same small square (side 1) "
        "in every row. Top View: row 1 a square; row 2 a rectangle 1 wide and 2 tall; row 3 a rectangle 1 wide and 3 tall. Side View: row 1 "
        "a square; row 2 a rectangle 2 wide and 1 tall; row 3 a rectangle 3 wide and 1 tall.",
        ["Lengths 1, 2, 3"], []),
    "match_objects": F(
        "Eight objects and their views, to be matched", 24,
        "Eight everyday objects in one column and eight rows of front, top and side views in a different order.",
        ["F", "S", "T", "FRONT", "TOP", "SIDE", "1", "2", "3", "4", "5", "6", "7", "8"],
        "Left column, top to bottom, coloured drawings with direction arrows marked F, S and T: a jug, a funnel, a hammer standing on its "
        "handle, a car, a playground slide with a box on it, a chair, a three-blade ceiling fan, a round lidded container with a handle. "
        "Beside it, a table with the headings FRONT, TOP, SIDE and rows numbered 1 to 8 of line drawings of the views, in this order: "
        "1 the car, 2 the lidded container, 3 the slide, 4 the chair, 5 the ceiling fan, 6 the funnel, 7 the hammer, 8 the jug.",
        ["Each row shows the three views of one object", "The rows are not in the same order as the objects"],
        ["lines or arrows joining objects to rows", "names beside the rows"]),
    "torch_setup": F(
        "A torch shining on an object in front of a wall", 25,
        "A torch shines straight at a wall with an upright cylinder between them.",
        ["?"],
        "A torch on the left shining horizontally to the right, an upright cylinder in the beam, and a wall on the right facing the torch. "
        "Draw the lit wall with a question mark where the shadow would fall.",
        ["The beam is perpendicular to the wall"], ["the shadow itself"]),
    "letter_solid": F(
        "Cubes that look like C, A and F", 26,
        "A solid of 21 cubes whose front view is C, top view is A and left side view is F.",
        ["Front", "Top", "Side"],
        "Draw on an isometric grid the solid of unit cubes at (x, y, z), x to the right, y away from the front, z up: back wall (0,3,0), "
        "(1,3,0), (2,3,0), (3,3,0), (0,3,1), (0,3,2), (0,3,3), (1,3,3), (2,3,3), (3,3,3); top level (0,2,3), (3,2,3), (0,1,3), (1,1,3), "
        "(2,1,3), (3,1,3), (0,0,3), (3,0,3); bar (0,2,1), (0,1,1), (0,0,1). Beside it three views with rows from the top, # a square: "
        "'Front' ####, #..., #..., ####; 'Top' ####, #..#, ####, #..#; 'Side' (seen from the left) ####, #..., ####, #... .",
        ["21 cubes", "Front view C, top view A, side view F"], []),
    "cube_projections": F(
        "The shapes a cube can project to", 28,
        "A cube held three ways, with its projections: a square, a rectangle and a regular hexagon.",
        ["square", "rectangle", "hexagon"],
        "Three columns. In each, a small cube above and the flat shape of its projection below: face on, a square, labelled 'square'; "
        "turned about an upright edge, a wider rectangle labelled 'rectangle'; seen along a corner, a regular hexagon labelled 'hexagon'.",
        ["The rectangle is wider than the square", "The hexagon is regular"], []),
    "fig_4_7": F(
        "Fig. 4.7, the three directions of an isometric drawing", 29,
        "A cube in the corner formed by three planes, with arrows for height, length and depth.",
        ["Vertical Plane", "Side Plane", "Horizontal Plane", "height", "depth", "length", "Fig. 4.7"],
        "An isometric drawing of three planes meeting at a back corner, with a hexagonal outline: left wall 'Vertical Plane', right wall "
        "'Side Plane', floor 'Horizontal Plane'. A cube sits in the corner. Dashed arrows run along its three edges: upwards 'height', "
        "along the lower left edge 'depth', along the lower right edge 'length'. Caption 'Fig. 4.7'.",
        ["Three arrows in three different directions"], []),
    "grid_axes": F(
        "Height, depth and length on the grid", 30,
        "A pattern of hexagons with three arrows for height, depth and length.",
        ["height", "depth", "length"],
        "Two rows of joined regular hexagons with pointed tops. From one shared corner draw three bold arrows along edges: straight up "
        "labelled 'height', down to the left labelled 'depth', down to the right labelled 'length'.",
        ["Arrows 120 degrees apart"], []),
    "unit_cube": F(
        "A 1 × 1 × 1 cube on the isometric grid", 30,
        "A cube with every edge one unit long drawn on isometric grid paper.",
        [],
        "On faint isometric grid paper draw one cube with every edge 1 grid unit: nine visible edges, top, left and right faces.",
        ["Every edge is one grid unit"], ["a larger cube", "any writing"]),
    "row_cube_by_cube": F(
        "Drawing a row of four cubes one cube at a time", 30,
        "Five drawings on isometric paper building a row of four cubes along the depth, one cube at a time.",
        ["height", "depth", "length"],
        "On isometric grid paper, five stages joined by arrows: one cube; a second cube added with the hidden lines still showing; the "
        "same two cubes with the hidden lines erased; three cubes; four cubes. The row runs along the depth direction (down to the left). "
        "Add a small axis mark: 'height' up, 'depth' down-left, 'length' down-right.",
        ["The row follows the depth direction", "Four cubes at the end"], []),
    "row_all_at_once": F(
        "Drawing the row of four cubes all at once", 31,
        "Three drawings on isometric paper: one end face, then the long edges, then the finished row of four cubes.",
        ["height", "depth", "length"],
        "On isometric grid paper, three stages joined by arrows: the square end face of the row; the long edges of 4 units along the depth "
        "direction (down to the left) with the other end; the finished row divided into four cubes. Add the axis mark: 'height' up, 'depth' "
        "down-left, 'length' down-right.",
        ["The row follows the depth direction"], []),
    "row_other_axes": F(
        "The row of four cubes along the length and along the height", 31,
        "Two rows of four cubes on isometric paper, one along the length and one standing upright.",
        ["height", "depth", "length"],
        "On isometric grid paper, two finished rows of four cubes: one running along the length direction (down to the right), one standing "
        "upright along the height. Add the axis mark: 'height' up, 'depth' down-left, 'length' down-right.",
        ["Four cubes in each"], []),
    "tetris_shapes": F(
        "Fig. 4.8, the five Tetris shapes", 29,
        "Five flat shapes each made of four squares.",
        ["(i)", "(ii)", "(iii)", "(iv)", "(v)", "Fig. 4.8"],
        "Five shapes of four equal squares, each in its own colour, with squares given as (column, row), row 0 at the top. (i): (0,0), "
        "(1,0), (2,0), (3,0). (ii): (0,0), (1,0), (0,1), (1,1). (iii): (0,0), (0,1), (0,2), (1,2). (iv): (0,0), (0,1), (1,1), (1,2). (v): "
        "(0,0), (1,0), (2,0), (1,1). Label each, and caption 'Fig. 4.8'.",
        ["Four squares in each shape"], []),
    "tetris_solids": F(
        "The five Tetris shapes drawn as cubes on isometric paper", 30,
        "Five solids of four cubes each, lying flat, drawn on isometric grid paper.",
        ["(i)", "(ii)", "(iii)", "(iv)", "(v)"],
        "On isometric grid paper draw five solids of unit cubes, each one cube high, with cubes at (length, depth): (i): (0,0), (1,0), "
        "(2,0), (3,0). (ii): (0,0), (1,0), (0,1), (1,1). (iii): (0,0), (0,1), (0,2), (1,0). (iv): (0,2), (0,1), (1,1), (1,0). (v): (0,1), "
        "(1,1), (2,1), (1,0). Label them (i) to (v) and erase hidden lines.",
        ["Four cubes in each", "All five are different"], []),
}

DROP = {}

NOTES = [
    r"The textbook PDF (Part II) has no answer pages; every answer the chapter text does not give is written by us.",
    r"Figure it Out (shadows) Q2: the printed letter A is 4 squares wide but C and F are 3 wide, so the three views cannot all be met as drawn; the written answer widens C by one cube (and F with it). Answers: 18 cubes for (ii), 21 for (iii), checked by code.",
    r"Isometric drawing: the text says depth is '/' and length is '\', but Fig. 4.7 labels them the other way round, and the printed row of four 'along the depth axis' is drawn along the length. Text and Fig. 4.7 kept as printed; the new row pictures follow the text.",
    r"30 cm box: the chapter shows 42 cm and 40 cm and does not state the final answer; the answer concept keeps its words (40 cm is in fact the shortest).",
    r"8 cm cuboid: the chapter shows the shortest path but gives no length; the old solution picture still shows about 4.47 cm.",
    r"The book spells it both 'parallelopiped' and 'parallelepiped'; left as printed.",
    r"Please review the model answer about a cone net in which O is not the centre (a slanted cone).",
    r"Old video of Figure it Out (isometric) Q3 describes a ball rolling DOWN four slopes; the book's figure shows the ball CLIMBING two steps. The video should be remade.",
    r"Old video of Figure it Out (shadows) Q3 solves a made-up cylinder question, not the book's seven solids (answer: solid (ii)). The videos for shadows Q4 and isometric Q2 also use made-up examples.",
    r"Old video of views Q3 calls the lidded container with a handle a pressure cooker.",
    r"Old video on 'Drawing a net of a cuboid' uses a 5 by 3 by 1 cuboid while its picture shows 4 by 2 by 1.",
    r"Some video descriptions hold wrong names (Ruhee Triangle, snowflake of Jia, theorem of Ziva) for Sierpinski, Koch and Baudhayana; the narration is right.",
    r"Concepts on cutting corners (two) and on projections of a square became question and answer pairs, with their videos on the answers; 'Two profiles at once' was folded into prompt 10.",
]
