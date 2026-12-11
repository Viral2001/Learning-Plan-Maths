# Class 8 Chapter 14 (Area), module M3: areas in real life and the summary (textbook pages 170-171).
import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout")
from engine import L, Q, W

SQ_INCH = r"So, $1 \text{ in}^2 = 2.54^2 \text{ cm}^2 = 6.4516 \text{ cm}^2$."
TEN_SQ_INCH = r"$10 \text{ in}^2 = 10 \times 6.4516 \text{ cm}^2 = 64.516 \text{ cm}^2$."
EVERY = r"Every $6.4516 \text{ cm}^2$ gives an $\text{in}^2$. Hence,"
QUOTIENT = r"$161.29 \text{ cm}^2 = \frac{161.29}{6.4516} \text{ in}^2$."

PLAN_M3 = ["M3.S23.T23", "M3.S24.T24", "M3.S25.T25"]

CONTENT3 = {
    "M3.S23.T23": [
        L("C84", [
            r"Areas in Real Life",
            r"The dimensions of furniture like tables and chairs are sometimes measured in inches (in) and feet (ft).",
            r"$1 \text{ in} = 2.54 \text{ cm}$",
            r"$1 \text{ ft} = 12 \text{ in}$",
            SQ_INCH,
            TEN_SQ_INCH,
        ]),
        L("C85", [
            r"Areas of classroom, house, etc., are generally measured in $\text{ft}^2$ or $\text{m}^2$.",
            r"Larger areas of land are also measured in acres.",
            r"$1 \text{ acre} = 43{,}560 \text{ ft}^2$.",
            r"Besides these units, different parts of India use different local units for measuring area, such as bigha, gaj, katha, dhur, cent, ankanam, etc.",
            r"Larger areas are measured in $\text{km}^2$.",
        ]),
        L("C86", [
            EVERY,
            QUOTIENT,
        ]),
    ],
    "M3.S24.T24": [
        W(old=("C87", "C88"), label="Area of an A4 sheet", cov="rl.a4",
          q=[r"What do you think is the area of an $\text{A4}$ sheet?",
             r"Its sidelengths are $21$ cm and $29.7$ cm. Now find its area."],
          steps=[
              r"An $\text{A4}$ sheet is a rectangle, so $\text{Area} = \text{length} \times \text{width}$.",
              r"$\text{Area} = 29.7 \times 21 = 623.7 \text{ cm}^2$.",
          ],
          answer=r"The area of an $\text{A4}$ sheet is $623.7 \text{ cm}^2$."),
        W(old="C83", label="Area of your tabletop", cov="rl.tabletop",
          q=[r"What do you think is the area of the tabletop that you use at school or at home? You could perhaps try to visualise how many $\text{A4}$ sheets can fit on your table."],
          steps=[
              r"Suppose $3$ rows of $4$ sheets just cover the table. That is $3 \times 4 = 12$ sheets.",
              r"One $\text{A4}$ sheet has an area of $623.7 \text{ cm}^2$.",
              r"$\text{Area of the tabletop} \approx 12 \times 623.7 = 7484.4 \text{ cm}^2$.",
          ],
          answer=r"Sample answer: about $12$ sheets fit on the table, so its area is about $7500 \text{ cm}^2$.",
          take_a=["C83.IMG1"]),
        W(old=("C89", "C90"), label="Lengths in centimetres", cov="rl.to_cm",
          q=[r"Express the following lengths in centimeters:", r"(i) $5$ in", r"(ii) $7.4$ in"],
          steps=[
              r"$1 \text{ in} = 2.54 \text{ cm}$, so we multiply the number of inches by $2.54$.",
              r"(i) $5 \times 2.54 = 12.7$ cm.",
              r"(ii) $7.4 \times 2.54 = 18.796$ cm.",
          ],
          answer=r"(i) $12.7$ cm (ii) $18.796$ cm"),
        W(label="Lengths in inches", cov="rl.to_in",
          q=[r"Express the following lengths in inches:", r"(i) $5.08$ cm", r"(ii) $11.43$ cm"],
          steps=[
              r"$2.54$ cm make $1$ in, so we divide the number of centimetres by $2.54$.",
              r"(i) $5.08 \div 2.54 = 2$ in.",
              r"(ii) $11.43 \div 2.54 = 4.5$ in.",
          ],
          answer=r"(i) $2$ in (ii) $4.5$ in"),
        Q(label="Square centimetres in 1 square inch", cov="rl.sq_in",
          q=[r"How many $\text{cm}^2$ is $1 \text{ in}^2$?"],
          a=[SQ_INCH],
          afig="square_inch"),
        Q(label="Square centimetres in 10 square inches", cov="rl.ten_sq_in",
          q=[r"How many $\text{cm}^2$ is $10 \text{ in}^2$?"],
          a=[TEN_SQ_INCH]),
        Q(old=("C91", "C92"), label="Converting 161.29 square cm to square inches", cov="rl.convert",
          q=[r"Convert $161.29 \text{ cm}^2$ to $\text{in}^2$."],
          a=[EVERY, QUOTIENT]),
        W(label="Evaluating the quotient", cov="rl.quotient",
          q=[QUOTIENT, r"Evaluate the quotient."],
          steps=[
              r"$\frac{161.29}{6.4516} = \frac{1612900}{64516}$.",
              r"$64516 \times 25 = 1612900$.",
          ],
          answer=r"The quotient is $25$, so $161.29 \text{ cm}^2 = 25 \text{ in}^2$."),
        W(label="Area of your classroom", cov="rl.classroom",
          q=[r"What do you think is the area of your classroom?"],
          steps=[
              r"Estimate or measure the length and the width of the classroom, say $8$ m and $6$ m.",
              r"$\text{Area} = 8 \times 6 = 48 \text{ m}^2$.",
          ],
          answer=r"Sample answer: a classroom $8$ m long and $6$ m wide has an area of $48 \text{ m}^2$."),
        W(old="C93", label="Square inches in 1 square foot", cov="rl.sq_ft",
          q=[r"How many $\text{in}^2$ is $1 \text{ ft}^2$?"],
          steps=[
              r"$1 \text{ ft} = 12 \text{ in}$, so a square of side $1$ ft is a square of side $12$ in.",
              r"$1 \text{ ft}^2 = 12 \times 12 = 144 \text{ in}^2$.",
          ],
          answer=r"$1 \text{ ft}^2 = 144 \text{ in}^2$"),
        W(label="Area of your school", cov="rl.school",
          q=[r"What do you think is the area of your school? Make an estimate and compare it with the actual data."],
          steps=[
              r"Estimate the length and the width of the school land, say $100$ m and $80$ m.",
              r"$\text{Estimated area} = 100 \times 80 = 8000 \text{ m}^2$.",
              r"Ask the school office for the actual area and find the difference between the two.",
          ],
          answer=r"Sample answer: the school covers about $8000 \text{ m}^2$. Compare this with the area in the school records."),
        W(label="Local unit of area in your region", cov="rl.local_unit",
          q=[r"Find out the local unit of area measurement in your region."],
          steps=[
              r"Ask your family or neighbours which unit they use when they buy or sell land.",
              r"Find out how big that unit is in $\text{ft}^2$ or $\text{m}^2$. For example, $1$ cent is one hundredth of an acre, which is $\frac{43560}{100} = 435.6 \text{ ft}^2$.",
          ],
          answer=r"Sample answer: in many parts of South India land is measured in cents, and $1$ cent is $435.6 \text{ ft}^2$."),
        W(label="Area of your village, town or city", cov="rl.town",
          q=[r"What do you think is the area of your village/town/city? Make an estimate and compare it with the actual data."],
          steps=[
              r"Estimate how long and how wide your town is, say $5$ km and $2$ km.",
              r"$\text{Estimated area} = 5 \times 2 = 10 \text{ km}^2$.",
              r"Look up the actual area at the local government office or on its website, and compare.",
          ],
          answer=r"Sample answer: the town covers about $10 \text{ km}^2$. Compare this with the official figure."),
        W(label="Square metres in 1 square kilometre", cov="rl.sq_km",
          q=[r"How many $\text{m}^2$ is a $\text{km}^2$?"],
          steps=[
              r"$1 \text{ km} = 1000 \text{ m}$.",
              r"$1 \text{ km}^2 = 1000 \times 1000 = 1000000 \text{ m}^2$.",
          ],
          answer=r"$1 \text{ km}^2 = 1000000 \text{ m}^2$"),
        W(old="C94", label="How many times your town is bigger than your school", cov="rl.times_bigger",
          q=[r"How many times is your village/town/city bigger than your school?"],
          steps=[
              r"Write both areas in the same unit. Say the school covers $8000 \text{ m}^2$ and the town covers $10 \text{ km}^2$.",
              r"$10 \text{ km}^2 = 10 \times 1000000 = 10000000 \text{ m}^2$.",
              r"$10000000 \div 8000 = 1250$.",
          ],
          answer=r"Sample answer: a town of $10 \text{ km}^2$ is $1250$ times as big as a school of $8000 \text{ m}^2$."),
        W(old="C95", label="City with the largest area", cov="rl.largest_city",
          q=[r"Find the city with the largest area in (i) India, and (ii) the world."],
          steps=[
              r"Decide what counts as a city. Here we take the area that comes under one city government.",
              r"Look up the areas of large cities in $\text{km}^2$ in an atlas or a government website, and compare them.",
              r"(i) In India, Delhi is usually listed first, with about $1484 \text{ km}^2$.",
              r"(ii) In the world, Hulunbuir in China is usually listed first, with about $264000 \text{ km}^2$. Most of this area is open land.",
          ],
          answer=r"Sample answer: (i) Delhi, about $1484 \text{ km}^2$. (ii) Hulunbuir in China, about $264000 \text{ km}^2$. The answer changes if a city's boundary is defined in another way."),
        W(old="C96", label="City with the smallest area", cov="rl.smallest_city",
          q=[r"Find the city with the smallest area in (i) India, and (ii) the world."],
          steps=[
              r"Use the same meaning of a city as before.",
              r"Look up the areas of very small cities and towns in $\text{km}^2$, and compare them.",
              r"(i) In India, Mahe in Puducherry is often named, with about $9 \text{ km}^2$.",
              r"(ii) In the world, Vatican City, which is a city and also a country, covers about $0.49 \text{ km}^2$.",
          ],
          answer=r"Sample answer: (i) Mahe, about $9 \text{ km}^2$. (ii) Vatican City, about $0.49 \text{ km}^2$. The answer changes with what is counted as a city, so check a recent official list."),
    ],
    "M3.S25.T25": [
        L("C97", [
            r"Summary",
            r"$\text{Area of a triangle} = \frac{1}{2} \times \text{base} \times \text{height}$.",
            r"The area of any polygon can be evaluated by breaking it into triangles.",
            r"$\text{Area of a parallelogram} = \text{base} \times \text{height}$.",
            r"$\text{Area of a rhombus} = \frac{1}{2} \times \text{product of its diagonals}$.",
            r"$\text{Area of a trapezium} = \frac{1}{2} \times \text{height} \times \text{sum of parallel sides}$.",
        ]),
    ],
}
