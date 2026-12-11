# Module M4: Drawing Angles and Types of Angles (2.10, 2.11, Summary).
import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout"); from engine import L, Q, W

STEPS_30 = [
    r"In $\angle TIN$, $I$ will be the vertex, $IT$ and $IN$ will be the arms of the angle. Keeping one arm, say $IN$, as the reference (base), the other arm $IT$ should take a turn of $30^\circ$.",
    r"Step $1$: We begin with the base and draw $\overrightarrow{IN}$:",
    r"Step $2$: We will place the centre point of the protractor on $I$ and align $IN$ to the $0$ line.",
    r"Step $3$: Now, starting from $0$, count your degrees ($0$, $10$, $30$) up to $30$ on the protractor. Mark point $T$ at the label $30^\circ$.",
    r"Step $4$: Using a ruler join the point $I$ and $T$.",
    r"$\angle TIN = 30^\circ$ is the required angle.",
]

CONTENT = {
    # ================================================================ 2.10
    "M4.S28.T28": [
        L("C153", [
            r"2.10 Drawing Angles",
            r"Vidya wants to draw a $30^\circ$ angle and name it $\angle TIN$ using a protractor.",
        ] + STEPS_30 + [r"[[fig:drawing_30]]"]),
        L("C156", [
            r"Teacher's Note: These games are important to play to build intuition about angles and their measures. Return to this game at least once or twice on different days to build practice in estimating angles. Note that these games can also be played between pairs of students.",
            r"Degree measures of angles can be measured using a protractor.",
        ]),
    ],

    "M4.S29.T29": [
        Q(old=("C157", "C158"), label="Drawing a 30 degree angle TIN", cov="2.10.ex1",
          q=[r"Vidya wants to draw a $30^\circ$ angle and name it $\angle TIN$ using a protractor."],
          a=STEPS_30),
    ],

    "N6": [
        W(old="C154", label="Let's Play a Game #1", cov="2.10.game1", take_a=["C154.IMG1"],
          q=[r"Let's Play a Game $\#1$",
             r"This is an angle guessing game! Play this game with your classmates by making two teams, Team $1$ and Team $2$. Here are the instructions and rules for the game:",
             r"• Team $1$ secretly choose an angle measure, for example, $49^\circ$ and makes an angle with that measure using a protractor without Team $2$ being able to see it.",
             r"• Team $2$ now gets to look at the angle. They have to quickly discuss and guess the number of degrees in the angle (without using a protractor!).",
             r"• Team $1$ now demonstrates the true measure of the angle with a protractor.",
             r"• Team $2$ scores the number of points that is the absolute difference in degrees between their guess and the correct measure. For example, if Team $2$ guesses $39^\circ$, then they score $10$ points ($49^\circ - 39^\circ$).",
             r"• Each team gets five turns. The winner is the team with the lowest score!"],
          steps=[
              r"Team $1$ draws a secret angle with the protractor, say $65^\circ$.",
              r"Team $2$ looks at it and guesses, say $60^\circ$.",
              r"Team $1$ shows the true measure with the protractor.",
              r"Team $2$ scores the difference: $65 - 60 = 5$ points.",
          ],
          answer=r"Sample answer: For a secret angle of $65^\circ$ and a guess of $60^\circ$, Team $2$ scores $5$ points. After five turns each, the team with the lower total wins."),
        W(old="C155", label="Let's Play a Game #2", cov="2.10.game2",
          q=[r"Let's Play a Game $\#2$",
             r"We now change the rules of the game a bit. Play this game with your classmates by again making two teams, Team $1$ and Team $2$. Here are the instructions and rules:",
             r"• Team $1$ announces to all, an angle measure, e.g., $34^\circ$.",
             r"• A player from Team $2$ must draw that angle on the board without using a protractor. Other members of Team $2$ can help the player by speaking words like 'Make it bigger!' or 'Make it smaller!'.",
             r"• A player from Team $1$ measures the angle with a protractor for all to see.",
             r"• Team $2$ scores the number of points that is the absolute difference in degrees between Team $2$'s angle size and the intended angle size. For example, if player's angle from Team $2$ is measured to be $25^\circ$, then Team $2$ scores $9$ points ($34^\circ - 25^\circ$).",
             r"• Each team gets five turns. The winner is again the team with the lowest score."],
          steps=[
              r"Team $1$ announces an angle, say $120^\circ$.",
              r"A player of Team $2$ draws it without a protractor. Since $120^\circ$ is more than a right angle, the drawing should be wider than a square corner.",
              r"Team $1$ measures the drawing, say $112^\circ$.",
              r"Team $2$ scores the difference: $120 - 112 = 8$ points.",
          ],
          answer=r"Sample answer: For an announced angle of $120^\circ$ and a drawing of $112^\circ$, Team $2$ scores $8$ points. The team with the lower total after five turns wins."),
    ],

    # ================================================================ Figure it Out (2.10)
    "M4.S30.T30": [
        Q(old=("C159", "C160"), label="Figure it Out 2.10, Q1", cov="2.10.FiO.Q1", figure_it_out=True,
          q=[r"In Fig. 2.23, list all the angles possible. Did you find them all? Now, guess the measures of all the angles. Then, measure the angles with a protractor. Record all your numbers in a table. See how close your guesses are to the actual measures."],
          a=[r"$\angle CAP$, $\angle ACD$, $\angle APL$, $\angle DLP$, $\angle RPL$, $\angle SLP$, $\angle PRS$, $\angle LSR$, $\angle BRS$, $\angle CLP$ Try more!"]),
        W(old=("C161", "C162"), label="Figure it Out 2.10, Q2", cov="2.10.FiO.Q2", figure_it_out=True,
          q=[r"Use a protractor to draw angles having the following degree measures:",
             r"a. $110^\circ$ b. $40^\circ$ c. $75^\circ$ d. $112^\circ$ e. $134^\circ$"],
          steps=[
              r"Draw a ray as the base.",
              r"Put the centre of the protractor on the starting point of the ray, with the ray along the $0$ line.",
              r"On the scale that starts at $0$ on the ray, find the required number and mark a point there. For $112^\circ$, count $2$ small marks after $110$; for $134^\circ$, count $4$ small marks after $130$.",
              r"Join the starting point to the marked point with a ruler.",
              r"Check: $40^\circ$ and $75^\circ$ are less than $90^\circ$, while $110^\circ$, $112^\circ$ and $134^\circ$ are more than $90^\circ$.",
          ],
          answer=r"The five angles of $110^\circ$, $40^\circ$, $75^\circ$, $112^\circ$ and $134^\circ$ are drawn as shown in the picture."),
        W(old=("C163", "C164"), label="Figure it Out 2.10, Q3", cov="2.10.FiO.Q3", figure_it_out=True,
          q=[r"Draw an angle whose degree measure is the same as the angle given below:",
             r"Also, write down the steps you followed to draw the angle."],
          steps=[
              r"Measure $\angle IHJ$ with a protractor. It is about $116^\circ$.",
              r"Draw a ray as the base of the new angle.",
              r"Put the centre of the protractor on the starting point of the ray, with the ray along the $0$ line.",
              r"Count from $0$ up to $116$ and mark a point.",
              r"Join the starting point to this point with a ruler.",
          ],
          answer=r"The new angle measures about $116^\circ$, the same as $\angle IHJ$."),
    ],

    # ================================================================ 2.11
    "M4.S31.T31": [
        L("C165", [
            r"2.11 Types of Angles and their Measures",
            r"We have read about different types of angles in this chapter. We have seen that a straight angle is $180^\circ$ and a right angle is $90^\circ$. How can other types of angles - acute and obtuse - be described in terms of their degree measures?",
            r"Acute Angle: Angles that are smaller than the right angle, i.e., less than $90^\circ$ and are greater than $0^\circ$, are called acute angles.",
            r"Obtuse Angle: Angles that are greater than the right angle and less than the straight angle, i.e., greater than $90^\circ$ and less than $180^\circ$, are called obtuse angles.",
        ]),
        L("C166", [
            r"Have we covered all the possible measures that an angle can take? Here is another type of angle.",
            r"Reflex angle: Angles that are greater than the straight angle and less than the whole angle, i.e., greater than $180^\circ$ and less than $360^\circ$, are called reflex angles.",
        ]),
        L("C168", [
            r"Angles can be straight ($180^\circ$), right ($90^\circ$), acute (more than $0^\circ$ and less than $90^\circ$), obtuse (more than $90^\circ$ and less than $180^\circ$), and reflex (more than $180^\circ$ and less than $360^\circ$).",
        ]),
    ],

    "M4.S32.T32": [
        W(old=("C169", "C170"), label="Figure it Out 2.11 (grids and protractor), Q1", cov="2.11.FiO1.Q1", figure_it_out=True,
          q=[r"In each of the below grids, join $A$ to other grid points in the figure by a straight line to get:",
             r"a. An acute angle",
             r"b. An obtuse angle",
             r"c. A reflex angle",
             r"Mark the intended angles with curves to specify the angles. One has been done for you."],
          steps=[
              r"Acute angle: in the first grid it has been done for you. In the slanting grid, join $A$ to the dot $2$ places straight down. The angle is $45^\circ$.",
              r"Obtuse angle: in the first grid, join $A$ to the dot $2$ places up and $2$ places left. In the slanting grid, join $A$ to the dot $2$ places to the left. Each angle is $135^\circ$.",
              r"Reflex angle: in the first grid, join $A$ to the dot $2$ places down and $2$ places left, and mark the curve the long way round: $360^\circ - 135^\circ = 225^\circ$.",
              r"In the slanting grid, join $A$ to the dot $2$ places up and $2$ places right, and mark the curve the long way round: $360^\circ - 90^\circ = 270^\circ$.",
          ],
          answer=r"Sample answer: The angles shown in the picture: $45^\circ$ (acute), $135^\circ$ (obtuse), and $225^\circ$ and $270^\circ$ (reflex), each marked with a curve at $A$."),
        Q(old=("C171", "C172"), label="Figure it Out 2.11 (grids and protractor), Q2", cov="2.11.FiO1.Q2", figure_it_out=True,
          q=[r"Use a protractor to find the measure of each angle. Then classify each angle as acute, obtuse, right, or reflex.",
             r"a. $\angle PTR$ b. $\angle PTQ$ c. $\angle PTW$ d. $\angle WTP$"],
          a=[r"a. $\angle PTR = 30^\circ$ (Acute angle)",
             r"b. $\angle PTQ = 60^\circ$ (Acute angle)",
             r"c. $\angle PTW = 102^\circ$ (Obtuse angle)",
             r"d. $\angle WTP = 258^\circ$ (Reflex angle)"]),
    ],

    "M4.S33.T33": [
        Q(old=("C187", "C188"), label="Let's Explore: angles BET and SET", cov="2.11.q1", absorb=["C167"],
          q=[r"Let's Explore",
             r"In this figure, $\angle TER = 80^\circ$. What is the measure of $\angle BET$? What is the measure of $\angle SET$?",
             r"Hint: Observe that $\angle REB$ is a straight angle. Hence, the degree measure of $\angle REB = 180^\circ$ of which $80^\circ$ is covered by $\angle TER$. A similar argument can be applied to find the measure of $\angle SET$."],
          a=[r"$\angle BET = 100^\circ$, $\angle SET = 10^\circ$"]),
    ],

    # ================================================================ Figure it Out (after Let's Explore)
    "N7": [
        W(old=("C173", "C174"), label="Figure it Out 2.11 (draw and estimate), Q1", cov="2.11.FiO2.Q1", figure_it_out=True,
          q=[r"Draw angles with the following degree measures:",
             r"a. $140^\circ$ b. $82^\circ$ c. $195^\circ$ d. $70^\circ$ e. $35^\circ$"],
          steps=[
              r"For $140^\circ$, $82^\circ$, $70^\circ$ and $35^\circ$: draw a base ray, put the centre of the protractor on its starting point, count from $0$ on the ray, mark a point at the measure and join it to the starting point.",
              r"$195^\circ$ is more than $180^\circ$, so it is a reflex angle. Find the rest of the full turn: $360^\circ - 195^\circ = 165^\circ$.",
              r"Draw an angle of $165^\circ$ and mark the curve on the outer side. That angle is $195^\circ$.",
          ],
          answer=r"The five angles are drawn as shown in the picture; the angle of $195^\circ$ is the outer side of an angle of $165^\circ$."),
        W(old=("C175", "C176"), label="Figure it Out 2.11 (draw and estimate), Q2", cov="2.11.FiO2.Q2", figure_it_out=True,
          q=[r"Estimate the size of each angle and then measure it with a protractor:",
             r"Classify these angles as acute, right, obtuse or reflex angles."],
          steps=[
              r"First estimate each angle by comparing it with a right angle $(90^\circ)$ and a straight angle $(180^\circ)$.",
              r"Then place the centre of the protractor on the vertex, with one arm on the $0$ line, and read the other arm. For a reflex angle, measure the smaller side and subtract it from $360^\circ$.",
              r"Angle (a) is about $45^\circ$: acute. Angle (b) is about $165^\circ$: obtuse. Angle (c) is about $120^\circ$: obtuse.",
              r"Angle (d) is about $30^\circ$: acute. Angle (e) is about $100^\circ$: obtuse. Angle (f) is about $360^\circ - 12^\circ = 348^\circ$: reflex.",
          ],
          answer=r"Sample answer: (a) about $45^\circ$, acute; (b) about $165^\circ$, obtuse; (c) about $120^\circ$, obtuse; (d) about $30^\circ$, acute; (e) about $100^\circ$, obtuse; (f) about $348^\circ$, reflex."),
        Q(old=("C177", "C178"), label="Figure it Out 2.11 (draw and estimate), Q3", cov="2.11.FiO2.Q3", figure_it_out=True,
          q=[r"Make any figure with three acute angles, one right angle and two obtuse angles."],
          a=[r"$\angle A$, $\angle B$ & $\angle C$ are three acute angles",
             r"$\angle D$, $\angle F$ are obtuse angle",
             r"$\angle E$ is right angle"]),
        W(old=("C179", "C180"), label="Figure it Out 2.11 (draw and estimate), Q4", cov="2.11.FiO2.Q4", figure_it_out=True,
          q=[r"Draw the letter 'M' such that the angles on the sides are $40^\circ$ each and the angle in the middle is $60^\circ$."],
          steps=[
              r"Draw the middle part of the M first: a V shape with an angle of $60^\circ$ between its two equal arms.",
              r"At the top end of the left arm, use the protractor to draw a side line going down that makes $40^\circ$ with that arm.",
              r"Do the same at the top end of the right arm.",
          ],
          answer=r"The letter M has an angle of $40^\circ$ at each of its two top corners and $60^\circ$ in the middle, as shown in the picture."),
        W(old=("C181", "C182"), label="Figure it Out 2.11 (draw and estimate), Q5", cov="2.11.FiO2.Q5", figure_it_out=True,
          q=[r"Draw the letter 'Y' such that the three angles formed are $150^\circ$, $60^\circ$ and $150^\circ$."],
          steps=[
              r"The three angles go all the way round one point: $150^\circ + 60^\circ + 150^\circ = 360^\circ$.",
              r"Draw the two upper arms of the Y from one point with an angle of $60^\circ$ between them.",
              r"From the same point, draw the stem so that it makes $150^\circ$ with one upper arm.",
              r"Check that it also makes $150^\circ$ with the other arm.",
          ],
          answer=r"The letter Y has $60^\circ$ between its two upper arms and $150^\circ$ between the stem and each upper arm, as shown in the picture."),
        Q(old=("C183", "C184"), label="Figure it Out 2.11 (draw and estimate), Q6", cov="2.11.FiO2.Q6", figure_it_out=True,
          q=[r"The Ashoka Chakra has $24$ spokes. What is the degree measure of the angle between two spokes next to each other? What is the largest acute angle formed between two spokes?"],
          a=[r"The angle between two spokes next to each other is $15^\circ$. Largest acute angle between spokes is $75^\circ$."]),
        Q(old=("C185", "C186"), label="Figure it Out 2.11 (draw and estimate), Q7", cov="2.11.FiO2.Q7", figure_it_out=True,
          q=[r"Puzzle: I am an acute angle. If you double my measure, you get an acute angle. If you triple my measure, you will get an acute angle again. If you quadruple (four times) my measure, you will get an acute angle yet again! But if you multiply my measure by $5$, you will get an obtuse angle measure. What are the possibilities for my measure?"],
          a=[r"The acute angle can be $19^\circ$, $20^\circ$, $21^\circ$ & $22^\circ$."]),
    ],

    # ================================================================ Summary
    "M4.S34.T34": [
        L("C189", [
            r"Summary",
            r"• A point determines a location. It is denoted by a capital letter.",
            r"• A line segment corresponds to the shortest distance between two points. The line segment joining points $S$ and $T$ is denoted by $\overline{ST}$.",
            r"• A line is obtained when a line segment like $\overline{ST}$ is extended on both sides indefinitely; it is denoted by $\overleftrightarrow{ST}$ or sometimes by a single small letter like $m$.",
            r"• A ray is a portion of a line starting at a point $D$ and going in one direction indefinitely. It is denoted by $\overrightarrow{DP}$ where $P$ is another point on the ray.",
            r"• An angle can be visualised as two rays starting from a common starting point. Two rays $\overrightarrow{OP}$ and $\overrightarrow{OM}$ form the angle $\angle POM$ (also called $\angle MOP$); here, $O$ is called the vertex of the angle, and the rays $\overrightarrow{OP}$ and $\overrightarrow{OM}$ are called the arms of the angle.",
            r"• The size of an angle is the amount of rotation or turn needed about the vertex to rotate one ray of the angle onto the other ray of the angle.",
            r"• The sizes of angles can be measured in degrees. One full rotation or turn is considered as $360$ degrees and denoted as $360^\circ$.",
            r"• Degree measures of angles can be measured using a protractor.",
            r"• Angles can be straight ($180^\circ$), right ($90^\circ$), acute (more than $0^\circ$ and less than $90^\circ$), obtuse (more than $90^\circ$ and less than $180^\circ$), and reflex (more than $180^\circ$ and less than $360^\circ$).",
        ]),
    ],
}
