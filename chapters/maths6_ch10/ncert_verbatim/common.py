# Class 6 Chapter 10, The Other Side of Zero. Lines used in more than one part.

BL = r"$\underline{\hspace{2em}}$"

# ------------------------------------------------------------------ the chapter's Summary, bullet by bullet
S_NEG = r"There are numbers that are less than zero. They are written with a '$-$' sign in front of them (e.g., $-2$), and are called negative numbers. They lie to the left of zero on the number line."
S_INT = r"The numbers $\ldots$, $-4$, $-3$, $-2$, $-1$, $0$, $1$, $2$, $3$, $4$, $\ldots$ are called integers. The numbers $1$, $2$, $3$, $4$, $\ldots$ are called positive integers and the numbers $\ldots$, $-4$, $-3$, $-2$, $-1$ are called negative integers. Zero ($0$) is neither positive nor negative."
S_INV = r"Every given number has another number associated to it which when added to the given number gives zero. This is called the additive inverse of the number. For example, the additive inverse of $7$ is $-7$ and the additive inverse of $-543$ is $543$."
S_ADD = r"Addition can be interpreted as Starting Position $+$ Movement $=$ Target Position."
S_COMB = r"Addition can also be interpreted as the combination of movements or increases/decreases: Movement $1$ $+$ Movement $2$ $=$ Total Movement."
S_SUB = r"Subtraction can be interpreted as Target Position $-$ Starting Position $=$ Movement."
S_RULES = [
    r"In general, we can add two numbers by following Brahmagupta's Rules for Addition:",
    r"a. If both numbers are positive, add the numbers and the result is a positive number (e.g., $2 + 3 = 5$).",
    r"b. If both numbers are negative, add the numbers (without the signs), and then place a minus sign to obtain the result ($-2 + (-3) = -5$).",
    r"c. If one number is positive and the other is negative, subtract the smaller number (without the sign) from the greater number (without the sign), and place the sign of the greater number to obtain the result (e.g., $-5 + 3 = -2$).",
    r"d. A number plus its additive inverse is zero (e.g., $2 + (-2) = 0$).",
    r"e. A number plus zero gives back the same number (e.g., $-2 + 0 = -2$).",
]
S_CONVERT = r"We can subtract two integers by converting the problem into an addition problem and then following the rules of addition. Subtraction of an integer is the same as the addition of its additive inverse."
S_COMPARE = r"Integers can be compared: $\ldots -3 < -2 < -1 < 0 < +1 < +2 < +3 < \ldots$ Smaller numbers are to the left of larger numbers on the number line."
S_CREDIT = r"We can give meaning to positive and negative numbers by interpreting them as credits and debits."
S_LEVELS = r"We can also interpret positive numbers as distances above a reference point like the ground level. Similarly, negative numbers can be interpreted as distances below the ground level."
S_TEMP = r"When measuring temperatures in degrees Celsius, positive temperatures are those above the freezing point of water, and negative temperatures are those below the freezing point of water."

SUMMARY = [r"Summary", S_NEG, S_INT, S_INV, S_ADD, S_COMB, S_SUB] + S_RULES + [
    S_CONVERT, S_COMPARE, S_CREDIT + " " + S_LEVELS + " " + S_TEMP]
