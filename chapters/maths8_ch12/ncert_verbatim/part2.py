# -*- coding: utf-8 -*-
"""Module M2: 5.2 Visualising and Interpreting Data (textbook pages 116-127)."""
import sys; sys.path.insert(0, "/root/maths-learning-plan/Learning-Plan-Maths/chapters/_ncert_rollout"); from engine import L, Q, W

FIO2 = "Figure it Out (Line Graphs), Q%d"

WEATHER = r"There could be a few weather stations across the state that regularly track the local temperature. We can get the monthly maximum temperature by looking at the maximum value among all the values recorded across the state."
HOW_DATA = r"When we try to understand how the data is collected or produced, we gain a clearer idea of its scope and can interpret it more meaningfully. It also helps us identify any limitations, such as bias or missing information, and decide how confidently we can draw conclusions from the data."
STEP_ONE = [
    r"• The data for each month for a city is marked and connected by lines to show the change over time. Kerala’s data is shown using blue circle marks connected by blue lines and Punjab’s data is shown in red.",
    r"• The horizontal line shows the months of the year. The vertical line shows the temperature in $^\circ$C.",
]
STEP_TWO = [
    r"• In Punjab, the monthly maximum temperature increases from January to June, reaching a high of $38^\circ$C. Then, it reduces to just under $35^\circ$C in July, stays mostly flat till September, and then falls continuously till December, reaching about $23^\circ$C. January has the lowest among the monthly maximum temperature of about $19^\circ$C.",
    r"• Kerala’s trend is different - it stays mostly flat throughout the year. The peak is around $33^\circ$C in April and the lowest point is around $29^\circ$C in July. Notice that the monthly maximum temperatures in Kerala are similar both in summer and winter!",
    r"• In short, the temperature in Punjab varies more, reaching colder and warmer temperatures than in Kerala.",
]
SPACE_TWO = [
    r"• In $2024$, the worldwide count is around $2800$, whereas in $2023$, it was around $2900$. We can say that $2023$ saw the highest number of objects launched into space worldwide (assuming the trend before $2012$ was decreasing).",
    r"• The counts of the three countries don’t add up to the worldwide count. Therefore, we can infer that the counts of other countries are not shown in this visualisation.",
]
STEEP = r"• For the USA, the increase from $2022$ to $2023$ is more than from $2023$ to $2024$. We can say this by looking at how steep the line segments are - the steeper the line is, the greater the increase."
RAIN_METHOD = r"This data shows the monthly average rainfall in $6$ cities. This means rainfall data is collected over a few years in every city. The total rainfall in a month, say June, across years is averaged to get the monthly average rainfall in June in a city."
COASTS = r"Kovalam, Udupi, and Mumbai are along the west coast. Rameswaram, Chennai, and Puri are along the east coast. It appears that regions along the west coast receive more rain."
PEAKS = r"Udupi, Mumbai, and Kovalam have peak rainfall during June - August. Rameswaram gets most of its rain during October - December. Chennai starts getting rain from June onwards, which peaks in November, and continues till December. Puri, although on the east coast, gets its peak rainfall during July - September. January - March are dry months, with low rainfall, for all the cities. Rameswaram receives very little rain from January - September."
SCALE_LINE = r"The colour scale at the top right indicates how to interpret the different shades in terms of preferences."
STRIP_INTRO = r"Manoj has an interesting hobby. He makes note of what he does throughout the day. He records his activities by colouring a strip of paper with $48$ boxes, marking time in $30$ minute intervals from midnight to midnight."
STRIP_LIST = [
    r"He has recorded five types of activities for three different days of the week on three coloured strips, shown to the right.",
    r"(i) Sleeping",
    r"(ii) Eating",
    r"(iii) Meeting friends, hobbies, media, time with family",
    r"(iv) Attending classes, studying and homework",
    r"(v) Showering and getting dressed, yoga or exercise",
    r"(vi) Travelling",
]
SLEEP_WHY = [
    r"Unlike the earlier graphs that were made up of a few connected line segments, this line graph looks like a smooth curve because it contains $80$ data points that are placed very close to each other. Representing the same data using a column graph would require $70$ columns, making the graph look cluttered and heavy. A line graph is a better choice here. It is light and captures the pattern well.",
    r"From the graph we can see that the average sleep time for $6$-year olds is about $9.5$ hours per day. The daily sleep time decreases as we grow through teenage years and step into adulthood, touching about $8$ hours a day between ages $30$ and $50$. After $50$, the daily sleep time increases, reaching about $8.5$ hours.",
    r"You might wonder - why do newborns and infants sleep for so long? Do people in different countries sleep differently? Do animals also exhibit such patterns in sleep durations across age?",
]

CONTENT = {
    # ------------------------------------------------------------------ line graphs: temperature
    "M2.S15.T15": [
        L("C56", [
            r"5.2 Visualising and Interpreting Data",
            r"So far we have learnt how to read and make pictographs, bar graphs, clustered-bar graphs, and dot plots. We now examine some more ways of visualising data.",
            r"Line Graphs",
            r"Temperature",
            r"The following figure is a clustered-column graph that shows the monthly maximum temperature in Kerala and Punjab in $2023$.",
            r"[[fig:temp_columns]]",
            r"[[fig:temp_lines]]",
            r"We call such a graph made up of lines a line graph. Line graphs are generally used to visualise data across time.",
            WEATHER,
            HOW_DATA,
        ]),
        L("C57", [
            r"To identify and interpret the information presented, let us follow a two-step process.",
            r"Step $1$: Identify what is given",
        ] + STEP_ONE + [
            r"The different shape markers help in easily distinguishing if the graph is printed in greyscale/black-and-white, or for people who find it difficult to distinguish colour.",
            r"[[keep:C57.IMG2]]",
            r"Step $2$: Infer and interpret from what is given",
        ] + STEP_TWO + [
            r"This can trigger questions in different directions, some of which can be answered using data.",
        ]),
        L("C59", [
            r"We call such a graph made up of lines a line graph. Line graphs are generally used to visualise data across time.",
            r"Line graphs can be used to visualise change over time.",
        ]),
    ],

    "M2.S16.T16": [
        W(label="Columns and lines: the same information", cov="5.2.temp_same",
          q=[r"Now, observe the following graph. Do both these graphs represent the same information?"],
          qfig=["temp_columns", "temp_lines"],
          steps=[
              r"Both graphs show the monthly maximum temperature of Kerala and Punjab for the twelve months of $2023$.",
              r"In each month, the point on the line graph is at the same height as the top of the matching column. For example, Punjab’s value in June is about $38^\circ$C in both.",
          ],
          answer=r"Yes. Both graphs represent the same information. One uses columns and the other uses points joined by lines."),
        Q(label="Maximum temperature over a month", cov="5.2.temp_method",
          q=[r"How do we get the maximum temperature over a month in a state?"], a=[WEATHER]),
        Q(label="Step 1: identify what is given", cov="5.2.temp_step1",
          q=[r"Notice how the graph is organised, what scale is used, and what patterns the data shows."],
          qfig="temp_lines", a=STEP_ONE, afig="temp_annotated"),
        Q(label="Step 2: infer and interpret", cov="5.2.temp_step2",
          q=[r"Analyse and interpret each of the observations you made. Share appropriate summary/conclusion statements."],
          qfig="temp_lines", a=STEP_TWO),
        W(absorb=["C58"], label="Directions to think about", cov="5.2.temp_wonder",
          q=[r"This can trigger questions in different directions, some of which can be answered using data. Here are some directions to think about -",
             r"• Why are the trends so distinct in these two states? What factors determine a region’s temperature?",
             r"• You might be curious to look at the trends of a few other states. Are there other types of trends that states exhibit?",
             r"• Which states show trends similar to Punjab’s? Is there anything common between these states?",
             r"• What would a plot of the monthly minimum temperatures for these states look like?",
             r"What thoughts or questions occur to you?"],
          steps=[
              r"A region’s temperature depends on things such as its distance from the sea, how far north it is and how high it is. Kerala is by the sea, so its temperature changes little. Punjab is far from the sea, so it has hot summers and cool winters.",
              r"States near Punjab, such as Haryana, are likely to show a similar trend. Other coastal states may show a flatter line like Kerala’s.",
              r"A plot of the monthly minimum temperatures would lie below these lines, and Punjab’s would again change much more than Kerala’s.",
          ],
          answer=r"Sample answer: I wonder how these temperatures have changed over the last twenty years, and which state has the biggest gap between its hottest and coolest months."),
    ],

    # ------------------------------------------------------------------ space
    "M2.S18.T18": [
        L("C63", [
            r"Space Jam: A Traffic Problem in the Future?",
            r"Take a look at the line graph below showing the annual number of objects launched into space.",
            r"[[fig:space_graph]]",
            r"Step $1$: Identify what is given",
            r"Step $2$: Infer from and interpret what is given",
        ] + SPACE_TWO),
        L("C64", [STEEP]),
        L("C65", [
            r"Imagine the same data being shown as a clustered column graph. There would be $13$ clusters - one for each year - and within each cluster, $4$ columns, making a total of $52$ bars! Such a graph would look crowded and difficult to read, making it hard to interpret the trends clearly.",
            r"A line graph, on the other hand, is better suited for illustrating changes over time. By connecting data points with line segments, it provides a clear visual representation of trends and variations, allowing the reader to easily track how a parameter evolves across different years.",
        ]),
        L("C66", [
            r"Line graphs can be used to visualise change over time.",
            r"We saw that examining data can lead to new questions and directions to probe further.",
        ]),
    ],

    "M2.S19.T19": [
        W(label="How the space data was collected", cov="5.2.space_method",
          q=[r"What could be the possible method used to derive this data? Discuss."], qfig="space_graph",
          steps=[
              r"Countries and agencies record the satellites, probes and other objects that they launch and report them.",
              r"The source written below the graph is the United Nations Office for Outer Space Affairs, which keeps such a record.",
              r"For every year, the objects launched are counted for each country and added up for the world.",
          ],
          answer=r"Sample answer: The launches reported to the United Nations Office for Outer Space Affairs are counted year by year, for each country and for the whole world."),
        W(label="Step 1: how the space graph is organised", cov="5.2.space_step1",
          q=[r"Notice how the graph is organised, what scale is used, and what patterns the data shows."], qfig="space_graph",
          steps=[
              r"The horizontal line shows the years from $2012$ to $2024$.",
              r"The vertical line shows the number of objects launched into space, from $0$ to $3000$ in steps of $500$.",
              r"There are four lines: World, United States, China and Russia.",
              r"The World and United States lines stay low till $2016$, rise a little till $2019$ and then rise very steeply. China’s line rises slowly, and Russia’s stays low and almost flat.",
          ],
          answer=r"The graph plots the number of objects against the year. The counts of the World and the United States have grown sharply since $2019$, while those of China and Russia have stayed much smaller."),
        Q(label="Step 2: interpret the space graph", cov="5.2.space_step2",
          q=[r"Analyse and interpret each of the observations you made. Once all interpretations are made, summarising/concluding statements can be made."],
          qfig="space_graph", a=SPACE_TWO + [STEEP]),
        W(label="Valid inferences about launches", cov="5.2.space_valid",
          q=[r"Which of the following statements are valid inferences?",
             r"• From $2012$ till $2024$, the worldwide count of space object launches increased every year.",
             r"• USA is a major contributor in the years $2022$ - $24$, launching about $\frac{3}{4}\text{th}$ of the worldwide count.",
             r"• Nepal did not launch any object in the period $2012$ - $24$.",
             r"• The combined count of object launches by China and Russia in $2024$ is about $400$."],
          qfig="space_graph",
          steps=[
              r"First statement: not valid. The World line goes down in some years, for example from $2017$ to $2018$ and from $2023$ to $2024$.",
              r"Second statement: valid. In $2024$ the United States launched about $2250$ of about $2850$ objects, which is close to $\frac{3}{4}$. The share is about the same in $2022$ and $2023$.",
              r"Third statement: not valid. Nepal is not shown in the graph, so the graph tells us nothing about it.",
              r"Fourth statement: valid. In $2024$ China launched about $280$ objects and Russia about $120$, about $400$ together.",
          ],
          answer=r"The second and fourth statements are valid inferences. The first and third are not."),
        W(old=("C67", "C68"), take_a=["C64.VID1"], label="Two years where the count doubled", cov="5.2.space_double",
          q=[r"Identify two consecutive years where the worldwide count increased by $2$ times or more."],
          steps=[
              r"We need the count in one year to be at least twice the count in the year before.",
              r"From $2016$ to $2017$ the World count rose from about $230$ to about $475$, which is more than twice.",
              r"From $2019$ to $2020$ it rose from about $600$ to about $1265$, again more than twice.",
          ],
          answer=r"$2016$ and $2017$. The years $2019$ and $2020$ are another such pair."),
    ],

    # ------------------------------------------------------------------ rain
    "M2.S21.T21": [
        L("C73", [
            r"Catch the (Pattern in) Rain",
            r"The following graphs show monthly average rainfall data of a few cities.",
            r"[[fig:rain_graphs]]",
            RAIN_METHOD,
        ]),
        L("C74", [COASTS, PEAKS]),
        L("C76", [
            r"The following graphs show monthly average rainfall data of a few cities.",
            COASTS,
        ]),
    ],

    "M2.S22.T22": [
        Q(label="How the rainfall data was compiled", cov="5.2.rain_method",
          q=[r"What could be the possible method to compile this data?"], qfig="rain_graphs", a=[RAIN_METHOD]),
        Q(label="Cities on a map of India", cov="5.2.rain_map",
          q=[r"Mark these cities on a map of India. What is common to how they are grouped in the graphs? Share your observations and inferences about the graphs."],
          qfig="rain_graphs", a=[COASTS], afig="rain_city_map"),
        Q(old=("C77", "C78"), label="Peak months and low months of rainfall", cov="5.2.rain_peaks",
          q=[r"Identify the peak months and low months of rainfall for each city."], a=[PEAKS]),
        W(absorb=["C75"], label="The two monsoons", cov="5.2.monsoons",
          q=[r"Read about the south-west monsoon and north-east monsoon and which regions come under the influence of these and when."],
          steps=[
              r"The south-west monsoon lasts from June to September. It brings rain to most of India, especially the west coast (Kerala, coastal Karnataka, Goa and Mumbai) and the north-east.",
              r"The north-east monsoon lasts from October to December. It brings rain mainly to the south-east: Tamil Nadu (including Chennai and Rameswaram), Puducherry and coastal Andhra Pradesh.",
              r"This agrees with the graphs: Udupi and Mumbai have their peak in July, while Chennai and Rameswaram have their peak in November.",
          ],
          answer=r"Sample answer: The south-west monsoon (June to September) brings rain to the west coast and most of India. The north-east monsoon (October to December) brings rain mainly to the south-east coast."),
    ],

    # ------------------------------------------------------------------ Figure it Out, line graphs
    "M2.S17.T17": [
        W(old=("C60", "C61"), take_a=["C59.VID1"], figure_it_out=True, label=FIO2 % 1, cov="FiO2.q1",
          q=[r"The average number of customers visiting a shop and the average number of customers actually purchasing items over different days of the week is shown in the table below. Visualise this data on a line graph."],
          qfig="shop_table",
          steps=[
              r"Mark the days from Monday to Sunday along the horizontal line, and the number of customers along the vertical line from $0$ to $40$ in steps of $5$.",
              r"For customers visiting, mark $16, 19, 10, 14, 20, 22, 35$ above the days and join the points with line segments.",
              r"For customers purchasing, mark $10, 8, 7, 11, 12, 16, 26$ with a different shape and colour, and join these points.",
              r"Both lines rise towards the weekend and are highest on Sunday. The purchasing line is below the visiting line on every day.",
          ],
          answer=r"The line graph has two lines, one for customers visiting and one for customers purchasing."),
        W(old=("C79", "C80"), take_a=["C76.VID1"], figure_it_out=True, label=FIO2 % 2, cov="FiO2.q2",
          q=[r"The average number of days of rainfall in each month for a few cities is shown in the table below:",
             r"(i) What could be the possible method to compile this data?",
             r"(ii) Mark the data for Mangaluru, Port Blair, and Rameswaram in the line graph shown below. You can round off the values to the nearest integer.",
             r"(iii) Based on the line for New Delhi in the graph fill the data in the table.",
             r"(iv) Which city among these receives the most number of days of rainfall per year? Which city gets the least number of days of rainfall per year?",
             r"(v) Looking at the table, when is the rainy season in New Delhi and Rameswaram?"],
          qfig="rain_days_table",
          steps=[
              r"(i) In each city, the number of rainy days in a month is counted for several years, and the counts for the same month are averaged.",
              r"(ii) Rounded off, from January to December: Mangaluru $0, 0, 0, 2, 6, 24, 28, 25, 14, 9, 4, 1$; Port Blair $2, 1, 1, 3, 16, 19, 17, 19, 17, 14, 11, 5$; Rameswaram $3, 1, 2, 3, 3, 0, 1, 1, 2, 8, 10, 8$. Mark these points and join them.",
              r"(iii) Reading the line for New Delhi from January to December gives about $1.3, 1.5, 1.5, 1.1, 1.5, 3.8, 9.7, 9.7, 4, 1, 0.3, 1$.",
              r"(iv) Adding the twelve months: Mangaluru $112.1$ days, New Delhi about $36.4$ days, Port Blair $125.8$ days and Rameswaram $42.3$ days.",
              r"(v) New Delhi has most of its rainy days from June to September, mainly in July and August. Rameswaram has most of its rainy days from October to December.",
          ],
          answer=r"(iv) Port Blair gets the most days of rainfall per year and New Delhi the least. (v) New Delhi: June to September. Rameswaram: October to December."),
        W(old=("C69", "C70"), take_a=["C66.VID1"], figure_it_out=True, label=FIO2 % 3, cov="FiO2.q3",
          q=[r"The following line graph shows the number of births in every month in India over a time period:",
             r"(i) What are your observations?",
             r"(ii) What was the approximate number of births in July $2017$?",
             r"(iii) What time period does the graph capture?",
             r"(iv) Compare the number of births in the month of January in the years $2018$, $2019$, and $2020$.",
             r"(v) Estimate the number of births in the year $2019$."],
          steps=[
              r"(i) The number of births goes up and down in a pattern that repeats every year. It is high from about August to October (close to $2$ million a month) and low from about February to June (about $1.5$ million).",
              r"(ii) In July $2017$ there were about $1.8$ million births.",
              r"(iii) The points run from April $2017$ to March $2020$, which is about three years.",
              r"(iv) January $2018$ had about $1.7$ million births, January $2019$ about $1.75$ million and January $2020$ about $1.8$ million. So January $2018$ had the fewest, and the other two were nearly equal.",
              r"(v) Adding the twelve monthly values read from the graph for $2019$ gives about $21$ million.",
          ],
          answer=r"(ii) About $1.8$ million. (iii) April $2017$ to March $2020$. (iv) It was lowest in $2018$ and nearly the same in $2019$ and $2020$. (v) About $21$ million births."),
    ],

    # ------------------------------------------------------------------ infographics
    "M2.S24.T24": [
        L("C83", [
            r"Infographics",
            r"In Grade $6$, we saw an example of how infographics can be used to communicate information and insights more clearly and quickly in a visually appealing way. Take a look at the following infographic. Are you able to understand the information presented here?",
            r"[[fig:rice_map]]",
            r"This infographic compares the preference between rice and wheat in different states. " + SCALE_LINE,
            r"The difference between the per capita consumption of rice and wheat is mapped to values between $-100$ and $+100$. A value of $+100$ doesn’t mean that the state doesn’t consume wheat at all. It means that this state prefers mostly rice and the difference between per capita rice and wheat consumption is the highest. Isn’t it interesting how there is a clear geographical split in preferences of rice vs. wheat shown by the red line?",
        ]),
        L("C85", [
            r"I wonder if there is anything common in all the states preferring rice or states preferring wheat.",
            r"I want to know if the preferences were similar even $100$ years ago.",
        ]),
        L("C86", [
            r"This infographic compares the preference between rice and wheat in different states. " + SCALE_LINE,
        ]),
    ],

    "N2": [
        W(absorb=["C84"], label="Reading the rice and wheat infographic", cov="5.2.rice_wheat",
          q=[r"Share your observations. Based on this infographic, answer the following:",
             r"(i) The value of Karnataka is hidden. Can you guess what it could be?",
             r"(ii) Which are the top $5$ states where rice is the most popular?",
             r"(iii) Which are the top $5$ states where wheat is the most popular?",
             r"(iv) List a few states where the preference between rice and wheat is more or less balanced."],
          qfig="rice_map",
          steps=[
              r"The states in the east, north-east and south mostly prefer rice, while many states in the north and west prefer wheat. The national value $+13.48$ shows that rice is preferred a little more overall.",
              r"(i) The shade of Karnataka is close to that of Bengal, which is $+68$, and a little lighter than that of Tamil Nadu, which is $+85$. So it may be about $+65$ to $+70$.",
              r"(ii) Manipur $(+100)$, Nagaland $(+99)$, Mizoram $(+97)$, Tripura $(+96)$ and Meghalaya $(+95)$.",
              r"(iii) Rajasthan $(-93)$, Haryana $(-81)$, Punjab $(-78)$, Madhya Pradesh $(-60)$ and Delhi $(-45)$.",
              r"(iv) Bihar $(+3)$, Maharashtra $(-15)$, Uttarakhand $(-18)$ and Himachal Pradesh $(-19)$ have values close to $0$.",
          ],
          answer=r"Sample answer: (i) About $+65$. (ii) Manipur, Nagaland, Mizoram, Tripura, Meghalaya. (iii) Rajasthan, Haryana, Punjab, Madhya Pradesh, Delhi. (iv) Bihar, Maharashtra, Uttarakhand, Himachal Pradesh."),
    ],

    # ------------------------------------------------------------------ strips and sleep
    "M2.S25.T25": [
        L("C87", [
            r"What can a Strip Say?",
            STRIP_INTRO,
        ] + STRIP_LIST + [r"[[fig:manoj_strips]]"]),
        L("C89", [
            r"Data Story: Sleepy-Deepy",
            r"Do you remember the sleep time pie chart from the Proportionality chapter?",
            r"Isn’t it amusing that there are animals that sleep as little as $2$ hours per day and animals that sleep as much as $20$ hours per day? How about insects - have you seen any insect sleep/rest? Humans typically sleep for about $7$ - $9$ hours a day. The sleep duration can vary greatly among people. The amount of sleep people need depends on age, living conditions, lifestyle (food they consume, the activities they engage in, etc.) among other factors. You may have observed that babies sleep longer than adults.",
            r"The line graphs below show typical sleep durations of Indians across ages $6$ to $75$. The second picture is a zoomed-in version of the first picture.",
            r"[[fig:sleep_full]]",
            r"[[keep:C89.IMG2]]",
        ] + SLEEP_WHY),
        L("C90", [STRIP_INTRO]),
    ],

    "N3": [
        W(label="Reading the three coloured strips", cov="5.2.strips",
          q=[STRIP_INTRO,
             r"He has recorded five types of activities for three different days of the week on three coloured strips: (i) Sleeping (ii) Eating (iii) Meeting friends, hobbies, media, time with family (iv) Attending classes, studying and homework (v) Showering and getting dressed, yoga or exercise (vi) Travelling",
             r"Look at the three coloured strips carefully.",
             r"(i) What activity does each colour stand for?",
             r"(ii) The three strips correspond to the days Friday - Sunday in some order. Which day do you think each strip represents?",
             r"(iii) On one of these days, he went out with friends to watch a long movie. When do you think this happened?",
             r"(iv) At what time does his school break for lunch?",
             r"(v) What more can the strips tell us?"],
          qfig="manoj_strips",
          steps=[
              r"(i) Light blue: sleeping, as it fills the night. Purple: showering, getting dressed, yoga or exercise, just after waking up. Green: eating, three times a day. Grey: travelling. Orange: classes, studying and homework. Yellow: friends, hobbies, media and family time.",
              r"(ii) The first strip has long orange blocks between $9\text{:}30$ am and $4\text{:}30$ pm, his school hours, so it is Friday. The third strip has a later bedtime, so it is likely Saturday. The second strip is then Sunday, with an early bedtime before school.",
              r"(iii) Probably on the day of the second strip: after lunch there is a long yellow block from $1\text{:}30$ pm to $4\text{:}30$ pm, followed by travel back home.",
              r"(iv) On the first strip, there is a green box from $12\text{:}30$ pm to $1$ pm, so the lunch break starts at about $12\text{:}30$ pm.",
              r"(v) On all three days he sleeps for $21$ boxes, that is, $10.5$ hours, and he eats three times. He studies much more on the school day than on the other two days.",
          ],
          answer=r"Sample answer: The strips are Friday, Sunday and Saturday in that order. He went to the movie on Sunday afternoon, and his school breaks for lunch at about $12\text{:}30$ pm."),
        W(label="Your strip for a weekday", cov="5.2.strip_weekday",
          q=[r"What would your strip for a weekday look like? How similar or different is it to Manoj’s?"],
          steps=[
              r"Take a strip of $48$ boxes, one for each half hour, and use the same colours as Manoj.",
              r"For example, colour sleep from $10$ pm to $6$ am ($16$ boxes) and school from $8$ am to $2$ pm ($12$ boxes), and use the other boxes for getting ready, eating, travelling, homework and play.",
          ],
          answer=r"Sample answer: My strip has less sleep than Manoj’s ($8$ hours against his $10.5$ hours) and my school starts earlier. The order of sleeping, getting ready, school and homework is similar."),
        W(absorb=["C88"], label="Your strip during a vacation", cov="5.2.strip_vacation",
          q=[r"What would a strip of your typical day during your vacation look like? How similar/different would it look?"],
          steps=[
              r"In a vacation there are no classes, so the long block for school disappears.",
              r"Sleep may become longer. For example, going from $8$ hours to $10$ hours makes the sleep part grow from $16$ boxes to $20$ boxes.",
          ],
          answer=r"Sample answer: My vacation strip has more sleep and much more time for play, friends and family, and very little study. It looks quite different from my weekday strip."),
        W(label="A strip for an adult at home", cov="5.2.strip_adult",
          q=[r"What would a strip for any of the adults in your family look like? Make a strip of a day for any adult at home. Compare your strip with theirs. What do you find interesting?"],
          steps=[
              r"Ask an adult what they did in each half hour of a day and colour their strip with the same colours.",
              r"Compare the two strips part by part: sleep, meals, work or study, travel and free time.",
          ],
          answer=r"Sample answer: The adult sleeps less than I do, wakes up earlier, and has a long block of work where my strip shows school. We eat dinner at the same time."),
        Q(label="Night sleep across ages", cov="5.2.sleep_graph",
          q=[r"Share your observations on this graph. What do you find interesting?"], qfig="sleep_pair",
          a=SLEEP_WHY),
    ],
}
