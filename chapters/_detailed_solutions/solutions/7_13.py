S = {}

S["M2.S10.T10.C45"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: we look only at the dot plot and ask whether it shows the price of onions in Yahapur in January.",
        r"Read the Yahapur plot. Its $12$ dots are at $24, 25, 26, 28, 30, 35, 39, 43, 44, 49, 56$ and $59$ rupees per kg, one dot for each month.",
        r"The idea: a dot plot places each value on a number line according to its size. It does not place the values according to the month.",
        r"So the dots are in order from the lowest price to the highest price, not from January to December.",
        r"No dot carries the name of a month. The first dot, at $24$, is the lowest price, but the plot does not say which month had this price.",
        r"Check with the month-wise table of the same data: January is $25$, while the lowest price $24$ belongs to February. To find a month's price we need the table.",
    ],
    answer=r"No, the dot plot alone cannot tell us the January price, because it sorts the prices by size and loses the month-wise order of the values.",
)

S["M2.S12.T12.C65"] = dict(
    status="updated",
    note="",
    steps=[
        r"Understand the question: the numbers of short stories read are $6, 8, 5, 15, 3, 0, 2, 7, 12, 40, 10, 5, 0, 8, 1$. We have to pick out any value that is very different from the rest.",
        r"The idea: an outlier is a value that lies far away from the other values in the data.",
        r"Arrange the values in order: $0, 0, 1, 2, 3, 5, 5, 6, 7, 8, 8, 10, 12, 15, 40$.",
        r"Apart from $40$, all the values lie from $0$ to $15$, and they are close to one another.",
        r"The gap between $40$ and the next largest value is $40 - 15 = 25$. This is much bigger than any other gap in the list.",
        r"The small values such as $0$ are not outliers, because other values like $0, 1$ and $2$ lie right next to them.",
        r"So only $40$ stands far away from the rest, at the higher end.",
    ],
    answer=r"The value $40$ short stories is an outlier at the higher end of the data.",
)
