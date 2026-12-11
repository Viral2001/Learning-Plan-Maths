# -*- coding: utf-8 -*-
"""Descriptions of every new picture (placeholders)."""

MONTHS = "Jan, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep, Oct, Nov, Dec"
MONTH_LIST = MONTHS.split(", ")
DOT = ("A dot plot is a long grid with a number line along the bottom; each value is a filled dot above its number, "
       "and equal values are stacked. ")


def fig(title, page, alt, text, draw, checks, avoid):
    return {"title": title, "page": page, "alt": alt, "text": text, "draw": draw, "checks": checks, "avoid": avoid}


KERALA = "Kerala (blue, circle marks): 30.6, 31.4, 32.5, 33.1, 31.8, 30.4, 28.8, 29.1, 29.6, 30.2, 30.8, 31.2"
PUNJAB = "Punjab (red, square marks): 18.8, 25.8, 28.8, 34.2, 37.1, 38.2, 34.4, 35.3, 35.6, 33.1, 27.9, 23.1"
TEMP_AXES = ("Title at top left: Monthly Maximum Temperature. Vertical axis labelled Temperature (in Celsius), 0 to 40 "
             "with labels every 10. Horizontal axis: the twelve months " + MONTHS + ". A key naming Kerala and Punjab. ")

NAMES = ["Ratna 25 39 29 36 34 37", "Nagesh 41 43 48 39 40 39", "Ashwin 29 31 33 34 30 28", "Farooq 47 46 38 42 49 44",
         "Mrinal 33 35 28 32 30 36", "Gowri 27 29 34 31 32 30", "Pankaj 16 19 22 17 18 20", "Jaya 31 38 40 50 43 46",
         "Ganesh 39 37 35 38 36 40", "Shravan 12 17 21 20 14 18", "Aishwarya 48 45 46 47 44 43", "Hari 25 28 24 21 23 26",
         "Trupti 29 36 30 33 27 33", "Veeresh 23 25 28 31 19 22", "Vidhya 34 36 37 40 32 34", "Sanskruti 35 42 41 46 38 40",
         "Shanker 42 45 39 36 31 39", "Vyshnavi 37 32 29 33 31 35", "Govind 15 18 12 20 20 18", "Shiva 29 24 32 34 28 30",
         "Tarun 41 44 39 43 37 42", "Jyothi 29 30 33 28 34 29"]

FIGURES = {
    "two_dots": fig(
        "Mean of 3 and 7", 1,
        "A dot plot with dots at 3 and 7 and a vertical line at 5, halfway between them. Mean = 5.",
        ["0", "2", "4", "6", "8", "Mean = 5"],
        DOT + "Number line 0 to 10, labelled 0, 2, 4, 6, 8. One blue dot at 3 and one blue dot at 7. A dark vertical "
        "line at 5 that crosses the whole grid. To the right of the plot the text Mean = 5.",
        ["Dots only at 3 and 7", "The line is exactly at 5"], ["any other dot"]),

    "distance_plots": fig(
        "Distances on both sides of the mean", 2,
        "Four dot plots, each with a vertical line at its mean and arrows showing that the distances on the left add up to the distances on the right.",
        ["Mean = 7", "LHS = 1", "RHS = 1", "Mean = 5", "LHS = 3 + 1 = 4", "RHS = 4", "Mean = 12",
         "LHS = 2 + 2 + 1 = 5", "RHS = 5", "Mean = 7.5", "LHS = 5.5 + 1.5 = 7", "RHS = 2.5 + 4.5 = 7"],
        DOT + "Four plots in a 2 by 2 layout, each with a dark vertical line at the mean and a double-headed arrow, "
        "labelled with its length, from the line to every dot that is not on the line. Plot 1: number line 0 to 10, "
        "teal dots at 6, 7, 8; line at 7; arrows 1 (left) and 1 (right); text Mean = 7, LHS = 1, RHS = 1. Plot 2: 0 to "
        "10, yellow dots at 2, 4, 9; line at 5; arrows 3 and 1 on the left, 4 on the right; Mean = 5, LHS = 3 + 1 = 4, "
        "RHS = 4. Plot 3: 9 to 18, green dots at 10 (two stacked), 11, 17; line at 12; arrows 2, 2 and 1 on the left, "
        "5 on the right; Mean = 12, LHS = 2 + 2 + 1 = 5, RHS = 5. Plot 4: 1 to 13, green dots at 2, 6, 10, 12; line at "
        "7.5; arrows 5.5 and 1.5 on the left, 2.5 and 4.5 on the right; Mean = 7.5, LHS = 5.5 + 1.5 = 7, RHS = 2.5 + 4.5 = 7.",
        ["Left total equals right total in all four plots", "Plot 4 has dots at 2, 6, 10 and 12"],
        ["a mean line anywhere other than 7, 5, 12 and 7.5"]),

    "two_centres": fig(
        "Other centres do not balance", 3,
        "Two dot plots of 10, 10, 11 and 17. With a line at 12.5 the left distances add to 6.5 and the right to 4.5. With a line at 11 they add to 2 and 6.",
        ["LHS = 2.5 + 2.5 + 1.5 = 6.5", "RHS = 4.5", "LHS = 1 + 1 = 2", "RHS = 6"],
        DOT + "Two plots side by side, each with number line 9 to 18 (labels 9, 11, 13, 15, 17) and green dots at 10 "
        "(two stacked), 11 and 17. Left plot: dark vertical line at 12.5; arrows 2.5, 2.5, 1.5 to the left and 4.5 to "
        "the right; below it LHS = 2.5 + 2.5 + 1.5 = 6.5 and RHS = 4.5. Right plot: dark vertical line at 11; arrows 1 "
        "and 1 to the left and 6 to the right; below it LHS = 1 + 1 = 2 and RHS = 6.",
        ["Lines at 12.5 and 11", "The two sides are unequal in both plots"], ["a line at 12"]),

    "new_value": fig(
        "A new value above the mean", 3,
        "Three dot plots: 5, 5, 10, 24 with mean 11; a new value 17 being inserted; and the new data with mean 12.2.",
        ["Mean = 11", "new value inserted", "Mean = 12.2"],
        DOT + "Three plots one below the other, each with number line 4 to 25 labelled at even numbers. Top: orange "
        "dots at 5 (two stacked), 10, 24; black vertical line at 11; text Mean = 11. Middle: the same dots and a green "
        "dot at 17 with a green arrow labelled new value inserted; a red vertical line at 11. Bottom: orange dots at 5 "
        "(two), 10, 17, 24; black vertical line at 12.2; text Mean = 12.2.",
        ["Bottom mean line at 12.2", "Five dots in the bottom plot"], ["any other value"]),

    "shift_ten": fig(
        "Every value increased by 10", 5,
        "A dot plot of 13, 14, 15, 16, 17, 17, 18, 18, 18, 20, 23 with a line at the mean 17.18.",
        ["Mean = 17.18"],
        DOT + "Number line 10 to 24, labelled at even numbers. Purple dots at 13, 14, 15, 16, 17 (two stacked), 18 "
        "(three stacked), 20, 23. A dark vertical line at 17.18. Text Mean = 17.18 on the right.",
        ["Eleven dots", "Line just right of 17"], ["any other dot"]),

    "reduce_one": fig(
        "Every value reduced by 1", 5,
        "A dot plot of 12, 13, 14, 15, 16, 16, 17, 17, 17, 19, 22 with a line at the mean 16.18.",
        ["Mean = 16.18"],
        DOT + "Number line 9 to 23, labelled at odd numbers. Purple dots at 12, 13, 14, 15, 16 (two stacked), 17 "
        "(three stacked), 19, 22. A dark vertical line at 16.18. Text Mean = 16.18 on the right.",
        ["Eleven dots", "Line just right of 16"], ["any other dot"]),

    "double_plots": fig(
        "Every value doubled", 6,
        "Two dot plots: the data with mean 7.18, and the same data doubled with mean 14.36.",
        ["Mean = 7.18", "Mean = 14.36"],
        DOT + "Two plots one below the other with red dots. Top: number line 0 to 14, dots at 3, 4, 5, 6, 7 (two "
        "stacked), 8 (three stacked), 10, 13; vertical line at 7.18; text Mean = 7.18. Bottom: number line 0 to 28 "
        "labelled at even numbers, dots at 6, 8, 10, 12, 14 (two), 16 (three), 20, 26; vertical line at 14.36; text "
        "Mean = 14.36.",
        ["Eleven dots in each plot", "Every lower value is twice the upper one"], ["any other dot"]),

    "three_value_plots": fig(
        "Four collections of three values", 1,
        "Four dot plots, each with three dots: 6, 7, 8; 3, 6, 9; 2, 4, 9; and 4, 11, 15.",
        ["0", "2", "4", "6", "8"],
        DOT + "Four plots in a 2 by 2 layout. Plot 1: number line 0 to 10, teal dots at 6, 7, 8. Plot 2: 0 to 10, teal "
        "dots at 3, 6, 9. Plot 3: 0 to 10, yellow dots at 2, 4, 9. Plot 4: 3 to 16 labelled at odd numbers, yellow dots "
        "at 4, 11, 15.",
        ["Exactly three dots in each plot"], ["any mean line or mean value"]),

    "three_value_means": fig(
        "Four collections with their means", 1,
        "The four three-dot plots with a line at each mean: 7, 6, 5 and 10.",
        ["Mean = 7", "Mean = 6", "Mean = 5", "Mean = 10"],
        DOT + "Four plots in a 2 by 2 layout, each with a dark vertical line at its mean and the mean written beside "
        "it. Plot 1: 0 to 10, dots at 6, 7, 8, line at 7. Plot 2: 0 to 10, dots at 3, 6, 9, line at 6. Plot 3: 0 to 10, "
        "dots at 2, 4, 9, line at 5. Plot 4: 3 to 16, dots at 4, 11, 15, line at 10.",
        ["Means 7, 6, 5, 10"], ["any other line"]),

    "four_value_plots": fig(
        "Four collections of four values", 2,
        "Four dot plots: 11, 13, 17, 19; 5, 6, 15, 16; 10, 10, 11, 17; and 3, 5, 10, 12.",
        [],
        DOT + "Four plots in a 2 by 2 layout. Plot 1: number line 10 to 20 labelled at even numbers, orange dots at 11, "
        "13, 17, 19. Plot 2: 4 to 17 labelled at even numbers, orange dots at 5, 6, 15, 16. Plot 3: 9 to 18 labelled at "
        "odd numbers, green dots at 10 (two stacked), 11, 17. Plot 4: 0 to 13 labelled at even numbers, green dots at "
        "3, 5, 10, 12.",
        ["Exactly four dots in each plot"], ["any mean line or mean value"]),

    "four_value_means": fig(
        "Four-value collections with their means", 2,
        "The four four-dot plots with a line at each mean: 15, 10.5, 12 and 7.5.",
        ["Mean = 15", "Mean = 10.5", "Mean = 12", "Mean = 7.5"],
        DOT + "Four plots in a 2 by 2 layout, each with a dark vertical line at its mean and the mean written beside "
        "it. Plot 1: 10 to 20, dots at 11, 13, 17, 19, line at 15. Plot 2: 4 to 17, dots at 5, 6, 15, 16, line at 10.5. "
        "Plot 3: 9 to 18, dots at 10 (two), 11, 17, line at 12. Plot 4: 0 to 13, dots at 3, 5, 10, 12, line at 7.5.",
        ["Means 15, 10.5, 12, 7.5"], ["any other line"]),

    "all_collections": fig(
        "All eight collections", 2,
        "Eight small dot plots: 6, 7, 8; 3, 6, 9; 2, 4, 9; 4, 11, 15; 11, 13, 17, 19; 5, 6, 15, 16; 10, 10, 11, 17; and 3, 5, 10, 12.",
        [],
        DOT + "Eight small plots in a grid of two columns and four rows, in this order: dots at 6, 7, 8; at 3, 6, 9; at "
        "2, 4, 9; at 4, 11, 15; at 11, 13, 17, 19; at 5, 6, 15, 16; at 10, 10 (stacked), 11, 17; at 3, 5, 10, 12. "
        "Each has its own number line wide enough for its values.",
        ["Eight plots with the listed values"], ["any mean line or distance arrow"]),

    "mean_nine_data": fig(
        "Data with mean 9", 4,
        "A dot plot of seventeen values with a line at the mean 9.",
        ["Mean = 9"],
        DOT + "Number line 2 to 16, labelled at even numbers. Orange dots at 2.5, 5, 6.5, 7, 7.5, 8 (four stacked), 9, "
        "10, 10.5, 11, 12 (two stacked), 13, 15. A dark vertical line at 9. Text Mean = 9 on the right.",
        ["Seventeen dots", "Their sum is 153"], ["any extra or highlighted dot"]),

    "mean_nine_added": fig(
        "Two values below and one above added", 4,
        "The same dot plot with two green dots added at 7 and one green dot at 13; the mean is still 9.",
        ["2", "2", "4", "Mean = 9"],
        DOT + "Number line 2 to 16. Orange dots at 2.5, 5, 6.5, 7, 7.5, 8 (four stacked), 9, 10, 10.5, 11, 12 (two "
        "stacked), 13, 15. Two new green dots stacked above 7 and one new green dot above 13. A dark vertical line at 9. "
        "Two arrows labelled 2 from 7 to the line and one arrow labelled 4 from the line to 13. Text Mean = 9.",
        ["Green dots at 7, 7 and 13", "2 + 2 = 4"], ["any other new dot"]),

    "hint_plots": fig(
        "Original data and data increased by 10", 4,
        "Two dot plots of the same shape: the first, on 0 to 14, has mean 7.18; the second, on 10 to 24, is shifted 10 to the right.",
        ["Mean = 7.18"],
        DOT + "Two plots one below the other with purple dots. Top: number line 0 to 14, dots at 3, 4, 5, 6, 7 (two "
        "stacked), 8 (three stacked), 10, 13; vertical line at 7.18; text Mean = 7.18. Bottom: number line 10 to 24, "
        "dots at 13, 14, 15, 16, 17 (two), 18 (three), 20, 23; no line and no mean written.",
        ["Bottom dots are the top dots moved by 10"], ["the value 17.18"]),

    "median_plots": fig(
        "Including a value and the median", 6,
        "Three dot plots: 4, 7, 8, 12, 14 with median 8; the value 11 added; and the new data with median 9.5.",
        ["Median = 8", "Median = 9.5"],
        DOT + "Three plots one below the other, number line 3 to 15 labelled at odd numbers. Top: blue dots at 4, 7, 8, "
        "12, 14; dashed vertical line at 8; text Median = 8. Middle: the same blue dots and an orange dot at 11; no line. "
        "Bottom: blue dots at 4, 7, 8, 11, 12, 14; dashed vertical line at 9.5; text Median = 9.5.",
        ["Medians 8 and 9.5"], ["any other value"]),

    "kushti_list": fig(
        "Weights of the kushti players", 7,
        "A handwritten list of nine weights and one smudged entry, with the average 39.2 circled beside it.",
        ["42", "40", "39", "33", "48", "38", "42", "35", "32", "Avg 39.2"],
        "A handwritten-style column of numbers, one below the other: 42, 40, 39, 33, 48, 38, 42, 35, 32, and below "
        "them a dark ink blot hiding the tenth number. To the right, circled: Avg 39.2.",
        ["Nine readable weights and one blot"], ["the number 43"]),

    "family_table": fig(
        "Family size and frequency", 8,
        "A two-column table of family sizes 3 to 10 with their frequencies.",
        ["Number", "Frequency", "3", "3", "4", "11", "5", "9", "6", "7", "7", "3", "8", "1", "9", "1", "10", "1"],
        "A table with two columns headed Number and Frequency and eight rows: 3 and 3; 4 and 11; 5 and 9; 6 and 7; 7 "
        "and 3; 8 and 1; 9 and 1; 10 and 1.",
        ["Frequencies add up to 36"], ["totals, mean or median"]),

    "marks_table": fig(
        "Mid-term marks of 22 students", 9,
        "A table of the marks of 22 students in Odia, Telugu, English, Maths, Social Science and Science.",
        ["Name", "Odia", "Telugu", "English", "Maths", "Social Science", "Science"] + NAMES,
        "A spreadsheet-style table. Column letters A to G above the headings Name, Odia, Telugu, English, Maths, Social "
        "Science, Science (heading row numbered 1, students numbered 2 to 23). Rows in this order, as name then the six "
        "marks: " + "; ".join(NAMES) + ".",
        ["22 students", "Marks exactly as listed"], ["any total or average"]),

    "sheet_snapshot": fig(
        "Marks entered in a spreadsheet", 10,
        "A spreadsheet with columns A to H and rows 1 to 8 showing the marks of seven students and an empty Total column.",
        ["Name", "Odia(R1)", "Telugu(R2)", "English(R3)", "Maths", "Social", "Science", "Total"] + NAMES[:7],
        "A spreadsheet grid with column letters A to H and row numbers 1 to 8. Row 1: Name, Odia(R1), Telugu(R2), "
        "English(R3), Maths, Social, Science, Total. Rows 2 to 8 as name then marks: " + "; ".join(NAMES[:7]) +
        ". Column H is empty below its heading.",
        ["Rows 2 to 8 exactly as listed", "Total column empty"], ["any highlighted cell", "any total"]),

    "darts_table": fig(
        "Throws needed to hit the bull's eye", 14,
        "A table giving the number of students who needed 1 to 10 trials.",
        ["No. of trials", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "No. of students", "1", "0", "0", "1", "4", "9", "12", "15", "10", "10"],
        "A two-row table. First row: No. of trials, then 1, 2, 3, 4, 5, 6, 7, 8, 9, 10. Second row: No. of students, "
        "then 1, 0, 0, 1, 4, 9, 12, 15, 10, 10. A small dart board beside it.",
        ["Student counts add up to 62"], ["mean or median"]),

    "temp_columns": fig(
        "Monthly maximum temperature as columns", 14,
        "A clustered column graph of the monthly maximum temperature of Kerala and Punjab in 2023.",
        ["Monthly Maximum Temperature", "Kerala", "Punjab", "Temperature (in Celsius)"] + MONTH_LIST,
        "A clustered column graph. " + TEMP_AXES + "For each month a blue column (Kerala) beside a red column "
        "(Punjab). Values from January to December: " + KERALA + ". " + PUNJAB + ".",
        ["Punjab is highest in June, about 38", "Kerala stays between 28 and 34"], ["any lines joining the columns"]),

    "temp_lines": fig(
        "Monthly maximum temperature as lines", 15,
        "A line graph of the monthly maximum temperature of Kerala and Punjab in 2023.",
        ["Monthly Maximum Temperature", "Kerala", "Punjab", "Temperature (in Celsius)"] + MONTH_LIST,
        "A line graph. " + TEMP_AXES + "Two lines with these values from January to December: " + KERALA + ". " + PUNJAB + ".",
        ["Same values as the column graph", "Lines cross between March and April and between October and November"],
        ["annotations"]),

    "temp_annotated": fig(
        "Temperature graph with observations", 16,
        "The temperature line graph with three notes: an upward slope for Punjab, a peak in June for Punjab and a low in July for Kerala.",
        ["An upward slope between January and June, corresponding to Punjab", "A peak in June with a value around 38, corresponding to Punjab",
         "A low in July with a value around 29, corresponding to Kerala"],
        "A line graph. " + TEMP_AXES + "Values from January to December: " + KERALA + ". " + PUNJAB + ". Three note "
        "boxes with arrows: 'An upward slope between January and June, corresponding to Punjab' pointing at the rising "
        "red line; 'A peak in June with a value around 38, corresponding to Punjab' pointing at the June red point; 'A "
        "low in July with a value around 29, corresponding to Kerala' pointing at the July blue point.",
        ["Each arrow points at the right line and month"], ["any other note"]),

    "space_graph": fig(
        "Objects launched into space each year", 17,
        "A line graph from 2012 to 2024 of the number of objects launched into space by the World, the United States, China and Russia.",
        ["Annual number of objects launched into space",
         "Including satellites, probes, landers, crewed spacecrafts, and space station flight elements launched into Earth orbit or beyond.",
         "World", "United States", "China", "Russia", "Source: United Nations Office for Outer Space Affairs (2025)"],
        "A line graph. Title: Annual number of objects launched into space. Subtitle: Including satellites, probes, "
        "landers, crewed spacecrafts, and space station flight elements launched into Earth orbit or beyond. Vertical "
        "axis 0 to 3,000 in steps of 500. Horizontal axis 2012 to 2024, every second year labelled. Values from 2012 to "
        "2024: World (green) 150, 240, 255, 245, 230, 475, 450, 600, 1265, 1810, 2480, 2905, 2855. United States (blue) "
        "45, 95, 120, 115, 110, 310, 210, 380, 1000, 1235, 1940, 2235, 2265. China (grey) 30, 25, 50, 45, 45, 50, 115, "
        "95, 85, 135, 210, 220, 285. Russia (red) 35, 30, 45, 35, 25, 45, 30, 55, 35, 40, 75, 80, 125. Each line "
        "labelled at its right end. Source line below: United Nations Office for Outer Space Affairs (2025).",
        ["World peaks in 2023", "World at least doubles 2016 to 2017 and 2019 to 2020"], ["value labels on the points"]),

    "rain_graphs": fig(
        "Monthly average rainfall of six cities", 18,
        "Two line graphs of monthly average rainfall: Kovalam, Udupi and Mumbai; and Rameswaram, Chennai and Puri.",
        ["Monthly Average Rainfall along the ______ Coast", "Kovalam", "Udupi", "Mumbai", "Rameswaram", "Chennai", "Puri",
         "Average Rainfall (in mm)", "Source: weather-and-climate.com"] + MONTH_LIST,
        "Two line graphs one below the other, each titled 'Monthly Average Rainfall along the ______ Coast' with the "
        "blank left empty. Both have a vertical axis Average Rainfall (in mm) from 0 to 900 in steps of 100 and the "
        "months " + MONTHS + ". Graph 1: Kovalam (blue circles) 25, 50, 85, 148, 215, 295, 198, 168, 172, 260, 215, 80; "
        "Udupi (red triangles) 2, 2, 15, 48, 168, 780, 878, 605, 310, 245, 78, 17; Mumbai (yellow squares) 1, 1, 2, 1, "
        "20, 432, 597, 432, 295, 68, 10, 7. Graph 2: Rameswaram (teal circles) 65, 37, 31, 75, 58, 14, 11, 22, 48, 218, "
        "355, 200; Chennai (violet triangles) 18, 10, 12, 18, 40, 74, 77, 100, 112, 215, 232, 120; Puri (pink squares) "
        "14, 18, 14, 17, 50, 230, 368, 360, 290, 204, 59, 19. Source line below: weather-and-climate.com.",
        ["Udupi peaks in July near 880", "Rameswaram and Chennai peak in November", "The coast name stays blank"],
        ["the words East or West in the titles"]),

    "rain_city_map": fig(
        "Six cities on the two coasts", 19,
        "An outline map of India marking Mumbai, Udupi and Kovalam on the west coast and Puri, Chennai and Rameswaram on the east coast.",
        ["Mumbai", "Udupi", "Kovalam", "Puri", "Chennai", "Rameswaram", "West coast", "East coast"],
        "A simple, accurate outline map of India. Mark six cities with dots and names at their real places: on the west "
        "coast Mumbai (Maharashtra), Udupi (Karnataka) and Kovalam (near Thiruvananthapuram, Kerala); on the east coast "
        "Puri (Odisha), Chennai (Tamil Nadu) and Rameswaram (southern Tamil Nadu, facing Sri Lanka). Label West coast "
        "and East coast. The three west cities in one colour, the three east cities in another.",
        ["Each city at its correct location", "Three cities on each side"], ["any other city", "rainfall numbers"]),

    "shop_table": fig(
        "Customers visiting and purchasing", 20,
        "A table of the average number of customers visiting and purchasing from Monday to Sunday.",
        ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Visiting", "16", "19", "10", "14", "20", "22", "35", "Purchasing", "10", "8", "7", "11", "12", "16", "26"],
        "A table with columns Mon, Tue, Wed, Thu, Fri, Sat, Sun. Row Visiting: 16, 19, 10, 14, 20, 22, 35. Row "
        "Purchasing: 10, 8, 7, 11, 12, 16, 26.",
        ["Seven days, two rows"], ["any graph"]),

    "rain_days_table": fig(
        "Days of rainfall in each month", 20,
        "A table of the average number of rainy days in each month for Mangaluru, New Delhi, Port Blair and Rameswaram; the New Delhi row is empty.",
        MONTH_LIST + ["Mangaluru", "New Delhi", "Port Blair", "Rameswaram"],
        "A table with columns " + MONTHS + ". Row Mangaluru: 0.1, 0, 0.1, 1.8, 6.2, 24.1, 27.7, 24.5, 14, 8.8, 3.9, 0.9. "
        "Row New Delhi: all twelve cells empty. Row Port Blair: 2.4, 1.3, 0.9, 3.3, 15.5, 18.7, 17.3, 18.8, 16.8, 14.1, "
        "11.3, 5.4. Row Rameswaram: 2.6, 1.3, 1.9, 3.4, 2.5, 0.4, 1, 1, 1.9, 8.1, 10.4, 7.8.",
        ["New Delhi row empty"], ["any number in the New Delhi row"]),

    "rice_map": fig(
        "Wheat vs Rice map of India", 22,
        "A map of India coloured from amber (mostly wheat, -100) through white to purple (mostly rice, +100), with a value on each state except Karnataka.",
        ["Wheat vs Rice", "-100 Mostly Wheat", "-50 Prefer Wheat", "0 Prefer Both", "+50 Prefer Rice", "+100 Mostly Rice",
         "+13.48 National Preference Rice Wins", "Karnataka", "Map not to scale",
         "Source: 68th National Sample Survey June 2014, data from 2011-12"],
        "A map of India titled Wheat vs Rice with a colour bar at the top right: -100 Mostly Wheat (amber), -50 Prefer "
        "Wheat, 0 Prefer Both (white), +50 Prefer Rice, +100 Mostly Rice (deep purple). Colour each state by its value "
        "and write it: Undivided Jammu Kashmir +41, Himachal -19, Punjab -78, Haryana -81, Uttarakhand -18, Delhi -45, "
        "Rajasthan -93, Uttar Pradesh -30, Bihar +3, Sikkim +86, Arunachal +93, Assam +91, Nagaland +99, Meghalaya +95, "
        "Manipur +100, Tripura +96, Mizoram +97, Gujarat -37, Madhya Pradesh -60, Jharkhand +45, Bengal +68, "
        "Chhattisgarh +80, Odisha +86, Maharashtra -15, Goa +57, Undivided Andhra +92, Tamil Nadu +85, Kerala +79, "
        "Lakshadweep +80, Puducherry +80, Andaman & Nicobar +65. Karnataka is named and shaded like a +68 state but has "
        "NO number. A red straight line runs from near Lakshadweep to near Bihar. Text: +13.48 National Preference, Rice "
        "Wins. Small text: Map not to scale; Source: 68th National Sample Survey June 2014, data from 2011-12.",
        ["Karnataka has no value", "Every other value as listed"], ["any number on Karnataka"]),

    "manoj_strips": fig(
        "Manoj's three coloured strips", 23,
        "Three vertical strips of 48 half-hour boxes, numbered 1 to 24 by hour, coloured in six colours to show one day each.",
        ["1", "12", "24"],
        "Three vertical strips side by side, each of 48 equal boxes from midnight (top) to midnight (bottom), with hour "
        "numbers 1 to 24 on the left (one number for every two boxes). Colours by box number. Strip 1: light blue 1-13, "
        "purple 14-16, yellow 17-18, green 19, orange 20-25, green 26, grey 27, orange 28-33, grey 34, light blue 35, "
        "yellow 36-37, green 38, orange 39-41, light blue 42-48. Strip 2: light blue 1-14, purple 15-16, green 17, grey "
        "18, yellow 19-25, green 26, orange 27, yellow 28-33, grey 34, orange 35-37, green 38, yellow 39, orange 40-41, "
        "light blue 42-48. Strip 3: light blue 1-14, purple 15-16, green 17, grey 18, yellow 19-25, orange 26, grey 27, "
        "green 28, light blue 29-30, orange 31-37, grey 38, green 39, yellow 40, orange 41-43, light blue 44-48.",
        ["48 boxes in each strip", "Box colours exactly as listed"], ["a colour key", "day names"]),

    "sleep_full": fig(
        "Night sleep across ages", 24,
        "A line graph of hours of sleep a day against age, on a scale from 0 to 12 hours; the curve stays between 8 and 10.",
        ["Night sleep across ages", "Sleep (hours/day)", "Age (years)", "Source: National Time Use Survey 2024"],
        "A line graph titled Night sleep across ages. Vertical axis Sleep (hours/day) 0 to 12 in steps of 2. Horizontal "
        "axis Age (years) labelled 10, 30, 50, 70. A smooth blue curve through (6, 9.7), (10, 9.2), (20, 8.6), (30, "
        "8.3), (40, 8.1), (50, 8.1), (60, 8.2), (70, 8.5), (80, 9.0). Source line: National Time Use Survey 2024.",
        ["Curve falls until middle age and then rises"], ["a zoomed scale"]),

    "sleep_pair": fig(
        "Night sleep across ages, full and zoomed", 24,
        "Two line graphs of the same sleep data: the first on a 0 to 12 hour scale, the second zoomed to 7 to 12 hours.",
        ["Night sleep across ages", "Sleep (hours/day)", "Age (years)", "Source: National Time Use Survey 2024"],
        "Two line graphs side by side, each titled Night sleep across ages, with Age (years) across and Sleep "
        "(hours/day) up. Left: scale 0 to 12 in steps of 2, ages labelled 10, 30, 50, 70. Right: scale 7.0 to 12.0 in "
        "steps of 0.5, ages labelled 10 to 70 in tens. The same smooth blue curve on both: about 9.5 hours at age 6, "
        "9.0 at 10, 8.35 at 20, 8.05 at 30, 8.0 at 40, 8.1 at 50, 8.25 at 60, 8.5 at 70, 8.75 at 80. Source line: "
        "National Time Use Survey 2024.",
        ["Both graphs show the same curve", "The scale on the right includes 10.0"], ["any value label on the curve"]),

    "blank_grid": fig(
        "Empty 3 by 3 grid", 25,
        "An empty square grid of three rows and three columns.",
        [],
        "A square divided into 3 rows and 3 columns of equal light blue cells, all empty.",
        ["Nine empty cells"], ["any number in a cell"]),

    "salt_table": fig(
        "Price of iodised salt, 2016 to 2025", 27,
        "A table of the January retail price of iodised salt in six states from 2016 to 2025.",
        ["Andaman and Nicobar Islands", "Assam", "Gujarat", "Mizoram", "Uttar Pradesh", "West Bengal",
         "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"],
        "A table with columns Andaman and Nicobar Islands, Assam, Gujarat, Mizoram, Uttar Pradesh, West Bengal. Rows: "
        "2016: 16, 6, 16.5, 20, 16.15, 9.47. 2017: 12, 12, 14.75, 20, 16.97, 11.65. 2018: 12, 12, 14.75, 22, 16.18, "
        "11.63. 2019: 12, 12, 14.75, 22, 18.24, 11.43. 2020: 13.88, 12, 13, 20, 18.96, 11.11. 2021: 18.22, 15, 14.45, "
        "22, 20.63, 12.79. 2022: 18.73, 14, 14.28, 25, 21.3, 16.14. 2023: 20.63, 12.02, 14.54, 27.65, 25.39, 18.43. "
        "2024: 19.73, 13.72, 14.8, 29.03, 26.9, 21.66. 2025: 20.99, 12.35, 19.2, 29.8, 24.81, 23.99.",
        ["Ten years and six states", "Values exactly as listed"], ["any difference or highlight"]),

    "hex_games": fig(
        "Two finished games of Hex", 32,
        "Two 11 by 11 Hex boards: on the first, blue crosses join the two blue sides; on the second, red dots join the two red sides.",
        [],
        "Two rhombus-shaped boards of 11 by 11 hexagonal cells, side by side, slanted so that each row sits half a cell "
        "to the right of the row above. The top and bottom sides are red; the left and right sides are blue. Pieces are "
        "red dots and blue crosses; number rows 1 to 11 from the top and cells 1 to 11 from the left (do not print the "
        "numbers). First board: blue crosses fill all 11 cells of row 6, joining the left side to the right side; red "
        "dots on cells 4 of rows 1 to 5 and cell 8 of rows 7 to 10. Second board: red dots fill cell 6 of all 11 rows, "
        "joining the top side to the bottom side; blue crosses on cells 1 to 5 of row 4 and cells 7 to 10 of row 8.",
        ["Blue joins left to right only on the first board", "Red joins top to bottom only on the second board"],
        ["a winning chain for both colours on one board"]),

    "hex_empty": fig(
        "Empty Hex board", 32,
        "An empty rhombus-shaped board of 11 by 11 hexagonal cells with two red sides and two blue sides.",
        [],
        "One large rhombus-shaped board of 11 by 11 empty hexagonal cells, slanted so that each row sits half a cell "
        "to the right of the row above. The top and bottom sides are outlined in red; the left and right sides in blue.",
        ["11 cells along every side", "All cells empty"], ["any piece on the board"]),
}
