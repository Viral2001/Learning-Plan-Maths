# -*- coding: utf-8 -*-
"""Class 7 Ch 6 'Number Play': animation instructions for the 14 videos of section 8 of the user's instruction (4 Dec 2026).

Every narration line gets a list of moves (only the eight allowed ones). build_v64.py turns the moves into the "On screen:"
sentences, simulating the children so that token colours, bubble numbers and ladder places are computed from the ranks.

Per beat: "scene" = the plan's own non-child elements (titles, questions, cards, board, photo); "lines" = one move list per
narration line, in order; "marks" = every bookmark: "line" (the sentence of its line), "keep" (unchanged), "keep+" (unchanged
text followed by the sentence) or a replacement string; "removed" = what leaves the screen.
"""

CAST = {
    1: "girl, yellow pinafore dress with white sleeves, yellow headband, dark hair with two small tails",
    2: "girl, maroon pinafore with a white shirt, high ponytail",
    3: "girl, green top and blue skirt, one long braid",
    4: "boy, navy sweater, glasses, short black hair",
    5: "girl, sky-blue kurta with teal trousers, one braid",
    6: "boy, red sweater, navy trousers, short curly hair",
    7: "girl, lilac dress, grey socks, bob hair",
    8: "boy, orange hoodie, black trousers, side-parted hair",
}


def show(line, ranks=None):
    return ("show", list(line), ranks)


def ring(*ks):
    return ("ring", list(ks))


def tok(k):
    return ("tokens", k)


def grp(k):
    return ("group", k)


def bub(*pairs):
    return ("bubble", list(pairs))


PAUSE = ("pause",)
BACK = ("back",)
ASIDE = ("aside",)


def ladder(k):
    return ("ladder", k)


def move(line, who):
    return ("line", list(line), who)


def place(k):
    return ("place", k)


def say(text):
    return ("say", text)


def count(k, n):
    """RING, TOKENS, GROUP, BUBBLE for one child, in the order of the instruction."""
    out = [ring(k)]
    if n is not None:
        out += [tok(k), grp(k), bub((k, n))]
    return out


VIDEOS = {}
SEVEN = [1, 2, 3, 4, 5, 6, 7]


# ====================================================================== find the heights (C3, C9, C11, C15, C17): shared scenes
def hook_pose_find(calls):
    return {
        "scene": "a title card 'Numbers Tell us Things' appears; an arrow at the left end reads front; the anchor question is written into the anchor band Photo: Seven school children of different heights standing in a line",
        "lines": [
            [],
            [show(SEVEN)],
            [],
            [],
            [bub(*list(zip(SEVEN, calls)))],
            [],
        ],
        "marks": {"book": "keep", "line": "line", "calls": "no new move; the children stand still", "ask": "keep+"},
        "removed": "nothing",
    }


HOOK_STOP_FIND = {
    "scene": "the line of children with their bubbles and the anchor question stay; a notebook icon appears beside the anchor and the frame holds",
    "lines": [[], [PAUSE]],
    "marks": {"stop": "keep+"},
    "removed": "nothing",
}

# ---------------------------------------------------------------------- C3: 0,0,0,3,3,3,3
VIDEOS["M1.S2.T2.C3.VID1"] = {
    "ranks": {1: 5, 2: 6, 3: 7, 4: 1, 5: 2, 6: 3, 7: 4}, "calls": [0, 0, 0, 3, 3, 3, 3], "mode": "find",
    "beats": {
        "hook_pose": hook_pose_find([0, 0, 0, 3, 3, 3, 3]),
        "hook_stop": HOOK_STOP_FIND,
        "ground_hint": {
            "scene": "an empty height ladder appears on the floor with tallest marked at the top end; a card in the working band reads 'says 3: right below the top 3'",
            "lines": [[ring(1, 2, 3)], [ring(4), tok(4), grp(4)], [], []],
            "marks": {"three": "line", "fourth": "line", "ladder": "keep", "try": "keep"},
            "removed": "the notebook icon",
        },
        "idea_ladder": {
            "scene": "the height ladder is on the floor, tallest end marked top",
            "lines": [[ladder(1), ladder(2), ladder(3)], [ladder(4)], [ladder(5), ladder(6), ladder(7)], [ring(3, 2, 1)]],
            "marks": {"hint2": "line", "c4": "line", "rest": "line", "top": "line"},
            "removed": "nothing",
            "longer": {0: "First step, the first three children say zero, so the first, then the second, then the third each goes to the very top.",
                       2: "The fifth, sixth and seventh children say three too, and one after another each of them slots in at that same place, below the top three."},
        },
        "idea_heights": {
            "scene": "the ladder levels are numbered 1 at the bottom end up to 7 at the top end; the heights 5, 6, 7, 1, 2, 3, 4 are written for children 1 to 7 in the anchor line Photo: Seven school children of different heights standing in a line",
            "lines": [[], [ring(1, 2, 3, 4, 5, 6, 7)], [ring(1, 2, 3), ring(4, 5, 6, 7)]],
            "marks": {"rank": "keep", "pay": "keep+"},
            "removed": "nothing",
        },
        "recap_check": {
            "scene": "the ladder clears; the heights stay in the anchor line; the recap board shows 'count again for every child' and 'the same number does not mean shrinking'",
            "lines": [[BACK], [ring(1, 2, 3)], [ring(4), tok(4), grp(4), ring(5), tok(5), grp(5), ring(6), tok(6), grp(6), ring(7), tok(7), grp(7)], []],
            "marks": {"check": "keep+", "big": "line", "ticks": "line", "slip": "keep"},
            "removed": "the ladder (part boundary)",
        },
    },
    "notes": ["The height ladder is a row of places on the same floor; its tallest end is the top."],
}

# ---------------------------------------------------------------------- C9: 0,1,1,2,4,1,5
VIDEOS["M1.S4.T4.C9.VID1"] = {
    "ranks": {1: 7, 2: 3, 3: 5, 4: 4, 5: 1, 6: 6, 7: 2}, "calls": [0, 1, 1, 2, 4, 1, 5], "mode": "find",
    "beats": {
        "hook_pose": hook_pose_find([0, 1, 1, 2, 4, 1, 5]),
        "hook_stop": HOOK_STOP_FIND,
        "ground_ladder": {
            "scene": "an empty height ladder appears on the floor with the words tallest at the top end and shortest at the bottom end; a card in the working band reads 'says 2: just below the top 2'",
            "lines": [[], [ladder(1)], [], [], []],
            "marks": {"ladder": "an empty height ladder appears on the floor with tallest marked at the top end", "one": "line", "rule": "keep", "try": "keep"},
            "removed": "the notebook icon",
        },
        "idea_first_four": {
            "scene": "the height ladder stays on the floor",
            "lines": [[ring(1)], [ladder(2)], [ladder(3)], [ladder(4)]],
            "marks": {"hint2": "line", "c2": "line", "c3": "line", "c4": "line"},
            "removed": "nothing",
        },
        "idea_last_three": {
            "scene": "the ladder levels are numbered 7 at the top end down to 1 at the bottom end; the heights 7, 3, 5, 4, 1, 6, 2 are written for children 1 to 7 in the anchor line Photo: Seven school children of different heights standing in a line",
            "lines": [[ladder(5)], [ladder(6)], [ladder(7)], [], [ring(1, 2, 3, 4, 5, 6, 7)]],
            "marks": {"c5": "line", "c6": "line", "c7": "line", "rank": "keep", "pay": "keep+"},
            "removed": "nothing",
        },
        "recap_check": {
            "scene": "the ladder clears; the heights stay in the anchor line; the recap board shows 'count the taller ones in front for every child' and 'slot in, never drop to the bottom'",
            "lines": [[BACK], [ring(7), tok(7), grp(7)], [ring(7)], [], []],
            "marks": {"check": "keep+", "last": "line", "tick": "line", "slip": "keep"},
            "removed": "the ladder (part boundary)",
        },
    },
    "notes": ["The height ladder is a row of places on the same floor; its tallest end is the top."],
}

# ---------------------------------------------------------------------- C11: all 0
VIDEOS["M1.S4.T4.C11.VID1"] = {
    "ranks": {1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7}, "calls": [0, 0, 0, 0, 0, 0, 0], "mode": "find",
    "beats": {
        "hook_pose": hook_pose_find([0, 0, 0, 0, 0, 0, 0]),
        "hook_stop": HOOK_STOP_FIND,
        "ground_hint": {
            "scene": "an empty height ladder appears on the floor with tallest marked at the top end; a card in the working band reads 'says 0: nobody in front is taller'",
            "lines": [[ring(4)], [tok(4), grp(4)], [], [], []],
            "marks": {"zero": "line", "front": "line", "ladder": "keep", "try": "keep"},
            "removed": "the notebook icon",
        },
        "idea_ladder": {
            "scene": "the height ladder stays on the floor",
            "lines": [[ladder(1)], [ladder(2)], [ladder(3)], [ladder(4), ladder(5), ladder(6), ladder(7)]],
            "marks": {"hint2": "line", "c2": "line", "c3": "line", "rest": "line"},
            "removed": "the hint card",
            "longer": {3: "Every child after that also says zero, so the fourth, the fifth, the sixth and then the seventh each go to the very top."},
        },
        "idea_heights": {
            "scene": "the ladder levels are numbered 1 at the bottom end up to 7 at the top end; the heights 1, 2, 3, 4, 5, 6, 7 are written for children 1 to 7 in the anchor line Photo: Seven school children of different heights standing in a line",
            "lines": [[], [ring(1, 2, 3, 4, 5, 6, 7)], [ring(1), ring(7)]],
            "marks": {"rank": "keep", "pay": "keep+", "rise": "line"},
            "removed": "nothing",
        },
        "recap_check": {
            "scene": "the ladder clears; the heights stay in the anchor line; the recap board shows 'count again for every child' and 'the front is the left end'",
            "lines": [[BACK], [ring(7), tok(7), grp(7)], [ring(1)], [ring(6), ring(7)], [ring(1)]],
            "marks": {"check": "keep+", "last": "line", "flip": "line", "strike": "line", "front": "keep+"},
            "removed": "the ladder (part boundary)",
        },
    },
    "notes": ["The height ladder is a row of places on the same floor; its tallest end is the top.",
              "The plan's second small line (tallest first) for 'count from the other end' is not drawn, because it would be a copy of the children; RING on child 6 and then child 7 shows who would be seen from the other end, with no new number."],
}

# ---------------------------------------------------------------------- C15: 0,1,0,1,0,1,0
VIDEOS["M1.S4.T4.C15.VID1"] = {
    "ranks": {1: 2, 2: 1, 3: 4, 4: 3, 5: 6, 6: 5, 7: 7}, "calls": [0, 1, 0, 1, 0, 1, 0], "mode": "find",
    "beats": {
        "hook_pose": hook_pose_find([0, 1, 0, 1, 0, 1, 0]),
        "hook_stop": HOOK_STOP_FIND,
        "ground_hint": {
            "scene": "an empty height ladder appears on the floor with tallest marked at the top end; a card in the working band reads 'says 0: taller than all in front' and 'says 1: one taller in front'",
            "lines": [[ring(1, 3, 5, 7)], [ring(3, 5, 7)], [ring(2, 4, 6)], [], [], []],
            "marks": {"zeros": "line", "zmean": "keep+", "ones": "the card line 'says 1: one taller in front' appears; ", "ladder": "keep", "try": "keep"},
            "removed": "the notebook icon",
        },
        "idea_first_four": {
            "scene": "the height ladder stays on the floor",
            "lines": [[ladder(1)], [ladder(2)], [ladder(3)], [ladder(4)]],
            "marks": {"hint2": "line", "c2": "line", "c3": "line", "c4": "line"},
            "removed": "nothing",
        },
        "idea_last_three": {
            "scene": "the ladder levels are numbered 1 at the bottom end up to 7 at the top end; the heights 2, 1, 4, 3, 6, 5, 7 are written for children 1 to 7 in the anchor line Photo: Seven school children of different heights standing in a line",
            "lines": [[ladder(5)], [ladder(6)], [ladder(7)], [], [ring(1, 2, 3, 4, 5, 6, 7)]],
            "marks": {"c5": "line", "c6": "line", "c7": "line", "rank": "keep", "pay": "keep+"},
            "removed": "nothing",
        },
        "recap_check": {
            "scene": "the ladder clears; the heights stay in the anchor line; the recap board shows 'count again for every child' and 'says 1: one taller, not the shortest'",
            "lines": [[BACK], [ring(1, 2), ring(3, 4), ring(5, 6), ring(7)], [ring(2), tok(2), grp(2), ring(4), tok(4), grp(4), ring(6), tok(6), grp(6)], []],
            "marks": {"check": "keep+", "pairs": "line", "tick": "line", "slip": "keep"},
            "removed": "the ladder (part boundary)",
        },
    },
    "notes": ["The height ladder is a row of places on the same floor; its tallest end is the top."],
}

# ---------------------------------------------------------------------- C17: 0,1,1,1,1,1,1
VIDEOS["M1.S4.T4.C17.VID1"] = {
    "ranks": {1: 7, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 7: 6}, "calls": [0, 1, 1, 1, 1, 1, 1], "mode": "find",
    "beats": {
        "hook_pose": hook_pose_find([0, 1, 1, 1, 1, 1, 1]),
        "hook_stop": HOOK_STOP_FIND,
        "ground_hint": {
            "scene": "an empty height ladder appears on the floor with tallest marked at the top end; a card in the working band reads 'says 1: right below the top 1'",
            "lines": [[ring(2), tok(2), grp(2)], [ring(3, 4, 5, 6, 7)], [ladder(1)], []],
            "marks": {"second": "line", "six": "line", "ladder": "an empty height ladder appears; ", "try": "keep"},
            "removed": "the notebook icon",
        },
        "idea_ladder": {
            "scene": "the height ladder stays on the floor",
            "lines": [[ring(1), ladder(2)], [ladder(3)], [ladder(4), ladder(5), ladder(6), ladder(7)], [ring(1)]],
            "marks": {"hint2": "line", "c3": "line", "rest": "line", "top": "line"},
            "removed": "nothing",
            "longer": {2: "Every child after her does the same, so the fourth, the fifth, the sixth and then the seventh each slide in right below the top child."},
        },
        "idea_heights": {
            "scene": "the ladder levels are numbered 1 at the bottom end up to 7 at the top end; the heights 7, 1, 2, 3, 4, 5, 6 are written for children 1 to 7 in the anchor line Photo: Seven school children of different heights standing in a line",
            "lines": [[], [ring(1, 2, 3, 4, 5, 6, 7)], [ring(1), ring(2, 3, 4, 5, 6, 7)]],
            "marks": {"rank": "keep", "pay": "keep+"},
            "removed": "nothing",
        },
        "recap_check": {
            "scene": "the ladder clears; the heights stay in the anchor line; the recap board shows 'count again for every child' and 'one taller in front need not be the child right before'",
            "lines": [[BACK], [ring(1)],
                      [ring(2), tok(2), grp(2), ring(3), tok(3), grp(3), ring(4), tok(4), grp(4), ring(5), tok(5), grp(5), ring(6), tok(6), grp(6), ring(7), tok(7), grp(7)],
                      [ring(1)]],
            "marks": {"check": "keep+", "tall": "line", "ticks": "line", "slip": "keep+"},
            "removed": "the ladder (part boundary)",
        },
    },
    "notes": ["The height ladder is a row of places on the same floor; its tallest end is the top."],
}

# ====================================================================== C2: counting
VIDEOS["M1.S2.T2.C2.VID1"] = {
    "ranks": {1: 1, 2: 5, 3: 3, 4: 6, 5: 2, 6: 7, 7: 4}, "calls": [0, 0, 1, 0, 3, 0, 3], "mode": "count",
    "beats": {
        "hook_pose": {
            "scene": "a title card 'Book example' appears; small rank cards 1, 5, 3, 6, 2, 7, 4 appear under the children's feet; an arrow at the left end reads front; the anchor question is written into the anchor band Photo: Seven school children of different heights standing in a line",
            "lines": [[], [show(SEVEN)], [], [], [], []],
            "marks": {"book": "keep", "line": "line", "ranks": "keep", "ask": "keep"},
            "removed": "nothing",
        },
        "hook_stop": {
            "scene": "the line and the anchor stay and the frame holds",
            "lines": [[PAUSE], []],
            "marks": {"stop": "line"},
            "removed": "nothing",
        },
        "ground_look": {
            "scene": "the front arrow at the left end lights up",
            "lines": [[], [ring(3)], [ring(1, 2)], [], [], [ring(3)]],
            "marks": {"front": "keep", "third": "line", "left": "line", "taller": "no new move; the children stand still", "care": "line"},
            "removed": "nothing",
        },
        "idea_first_four": {
            "scene": "the line of children with its rank cards stays Photo: Seven school children of different heights standing in a line",
            "lines": [[ring(1), bub((1, 0))], count(2, 0), count(3, 1), count(4, 0)],
            "marks": {"one": "line", "two": "line", "three": "line", "four": "line"},
            "removed": "nothing",
        },
        "idea_last_three": {
            "scene": "the full row 0, 0, 1, 0, 3, 0, 3 is written into the working band under the ranks; the two rows line up in the working band",
            "lines": [count(5, 3), count(6, 0), count(7, 3), [], []],
            "marks": {"five": "line", "six": "line", "seven": "line", "pay": "keep", "note": "keep"},
            "removed": "nothing",
        },
        "recap_turn": {
            "scene": "the stage clears except the anchor; the recap board shows 'look only in front' and 'count only the taller ones'; then five children appear with small rank cards 4, 2, 5, 1, 3 under their feet",
            "lines": [[], [], [show([1, 2, 3, 4, 5], {1: 4, 2: 2, 3: 5, 4: 1, 5: 3}), ring(5)], [PAUSE]],
            "marks": {"look": "keep", "count": "keep", "yours": "line"},
            "removed": "the line of seven children, their bubbles and the working band (part boundary)",
        },
        "kiko_real": {
            "scene": "Kiko at bottom right, blue question box beside him with the question 'What is the real-life use case?', then the school line of children shown beside the box Photo: Seven school children of different heights standing in a line",
            "lines": [[], [], [], [], []],
            "marks": {"kq1": "keep", "kb1": "keep", "ku1": "keep"},
            "removed": "the line of five children (part boundary)",
        },
        "kiko_mistake": {
            "scene": "Kiko at bottom right, blue question box beside him with the question 'What mistake do some students make here?'",
            "lines": [[], [], [show(SEVEN), ring(5)], [ring(1), ring(5)], [("tokens", 5, [1])], [("tokens", 5, [2, 3, 4]), grp(5), bub((5, 3))]],
            "marks": {"kq2": "keep", "kb2": "keep", "km2": "line"},
            "removed": "the school photo",
        },
    },
    "notes": [
        "Narration line changed: in the 'your turn' scene the fifth child of the five-child line has height three, not two.",
        "The five 'your turn' children are children 1 to 5 shown again as a new line with ranks 4, 2, 5, 1, 3, after the stage has cleared; nobody changes height on screen.",
        "GROUP is left out for child 7, because her green and red children do not stand side by side.",
    ],
}

# ====================================================================== C4: largest number with 8 children
EIGHT_START = [1, 2, 3, 8, 4, 5, 6, 7]
VIDEOS["M1.S2.T2.C4.VID1"] = {
    "ranks": {1: 8, 2: 7, 3: 6, 4: 5, 5: 4, 6: 3, 7: 2, 8: 1}, "calls": None, "mode": "solve",
    "beats": {
        "hook_pose": {
            "scene": "a title card 'Numbers Tell us Things' appears; a short arrow towards the left end shows the way of 'in front'; the question 'In a group of 8, what is the largest number anyone can call out?' is written into the anchor band Photo: Eight school children of different heights standing in a line",
            "lines": [[], [show(EIGHT_START)], [], []],
            "marks": {"book": "keep", "line": "line", "rule": "keep", "ask": "keep"},
            "removed": "nothing",
        },
        "hook_stop": {
            "scene": "the line and the question stay; a notebook icon appears and the frame holds",
            "lines": [[], [PAUSE]],
            "marks": {"stop": "keep+"},
            "removed": "nothing",
        },
        "ground_hint": {
            "scene": "the question stays in the anchor band",
            "lines": [[ring(4), tok(4), grp(4)], [], [ring(7)], []],
            "marks": {"front": "line", "most": "no new move; the children stand still", "last": "line", "try": "no new move; the children stand still"},
            "removed": "the notebook icon",
        },
        "idea_solve": {
            "scene": "the answer 7 is written into the anchor band Photo: Eight school children of different heights standing in a line",
            "lines": [[ring(7)], [ring(1, 2, 3, 8, 4, 5, 6)], [move([1, 2, 3, 4, 5, 6, 7, 8], 8), ring(8)], [ring(8), tok(8), grp(8), bub((8, 7))], [], []],
            "marks": {"hint2": "line", "count": "line", "shortest": "line", "taller": "line", "pay": "keep"},
            "removed": "nothing",
        },
        "recap_check": {
            "scene": "the anchor stays; the recap board shows two lines: 'count the children in front of the last child' and 'never count the child herself'",
            "lines": [[ring(8), tok(8), grp(8)], [ring(8)]],
            "marks": {"check": "keep+", "slip": "keep+"},
            "removed": "nothing",
        },
    },
    "notes": [
        "Starting line chosen: only the shortest child (child 8) is out of place, standing fourth; one slide takes him to the back and gives the line 8, 7, 6, 5, 4, 3, 2, 1.",
        "Narration lines changed to fit the cast: child 8 is a boy. The line 'Seven children stand in front of her' is unchanged, because a girl (child 7) stands last when it is spoken.",
    ],
}
VIDEOS["M1.S2.T2.C4.VID1"]["beats"]["recap_check"]["scene"] = "the anchor stays; the recap board shows two lines: 'count the children in front of the last child' and 'never count the child himself'"

# ====================================================================== C13: arrange for 0..6
JUMBLED = [4, 1, 6, 3, 7, 2, 5]
VIDEOS["M1.S4.T4.C13.VID1"] = {
    "ranks": {1: 7, 2: 6, 3: 5, 4: 4, 5: 3, 6: 2, 7: 1}, "calls": [0, 1, 2, 3, 4, 5, 6], "mode": "places",
    "beats": {
        "hook_pose": {
            "scene": "a title card 'Numbers Tell us Things' appears; an arrow at the left end reads front; the target 0, 1, 2, 3, 4, 5, 6 is written into the anchor band Photo: Seven school children of different heights standing in a line",
            "lines": [[], [show(JUMBLED)], [], [], []],
            "marks": {"book": "keep", "line": "line", "rule": "keep", "ask": "keep"},
            "removed": "nothing",
        },
        "hook_stop": {
            "scene": "the line and the target stay; a notebook icon appears and the frame holds",
            "lines": [[], [PAUSE]],
            "marks": {"stop": "keep+"},
            "removed": "nothing",
        },
        "ground_hint": {
            "scene": "the seven places of the line are marked, each with its target number above; the second place lights up with 1 above it and one arrow runs from the second place to the first place",
            "lines": [[ASIDE], [], [], [], []],
            "marks": {"first": "keep+", "second": "keep", "count": "keep", "want": "keep", "try": "keep"},
            "removed": "the notebook icon",
        },
        "idea_solve": {
            "scene": "the places refill from the front; the working band shows 'tallest to shortest'; the height ranks 7, 6, 5, 4, 3, 2, 1 appear under the children's feet Photo: Seven school children of different heights standing in a line",
            "lines": [[place(1), bub((1, 0)), place(2), bub((2, 1))], [place(3), tok(3), grp(3), bub((3, 2))],
                      [place(4), bub((4, 3)), place(5), bub((5, 4))], [place(6), bub((6, 5)), place(7), bub((7, 6))],
                      [ring(1), ring(7)], [ring(1, 2, 3, 4, 5, 6, 7)]],
            "marks": {"hint2": "line", "three": "line", "all": "line", "down": "line", "pay": "line", "ranks": "keep+"},
            "removed": "the target numbers above empty places, as each child arrives with her or his own bubble",
            "longer": {0: "First step, the first child takes the first place, and then the second child, who is shorter than the first, stands behind her.",
                       2: "Each child must be shorter than every child in front, so now the fourth child and then the fifth child take their places.",
                       3: "The heights go down, one child at a time, as the sixth child and then the seventh child take their places at the back."},
        },
        "recap_check": {
            "scene": "the anchor and the finished line stay; the recap board shows two lines: 'count the taller children in front of each child' and 'a bigger number means more taller children in front, not a taller child'",
            "lines": [[ring(1, 2, 3, 4, 5, 6, 7)], [ring(7), tok(7), grp(7)], []],
            "marks": {"check": "keep+", "last": "line", "slip": "keep"},
            "removed": "the working band (part boundary)",
        },
    },
    "notes": ["The line starts mixed up (children 4, 1, 6, 3, 7, 2, 5), as the plan has it, with no numbers; all of them slide aside and then take their places one at a time, so no BACK TO LINE is needed."],
}

# ====================================================================== C21: if a child says 0, tallest?
VIDEOS["M1.S4.T4.C21.VID1"] = {
    "ranks": {1: 3, 2: 5, 3: 2, 4: 4, 5: 1}, "calls": None, "mode": "lines",
    "beats": {
        "hook_pose": {
            "scene": "a title card 'Numbers Tell us Things' appears; an arrow at the left end reads front; the statement card 'If a child says 0, that child is the tallest' is written into the anchor band with three empty option cards: always, only sometimes, never Photo: Five school children of different heights standing in a line",
            "lines": [[], [show([1, 2, 3, 4, 5])], [], [], []],
            "marks": {"book": "keep", "line": "line", "rule": "keep", "claim": "keep", "ask": "keep"},
            "removed": "nothing",
        },
        "hook_stop": {
            "scene": "the line and the statement stay; a notebook icon appears and the frame holds",
            "lines": [[], [PAUSE]],
            "marks": {"stop": "keep+"},
            "removed": "nothing",
        },
        "ground_hint": {
            "scene": "the working band shows 'zero: no taller child in front'; two empty result cards appear, one marked 'holds?' and one marked 'fails?'",
            "lines": [[ring(2), tok(2), grp(2), bub((2, 0))], [], [], []],
            "marks": {"zero": "line", "who": "keep", "two": "keep", "try": "keep"},
            "removed": "the notebook icon",
        },
        "idea_holds": {
            "scene": "the 'holds?' card lights up and a tick marks it 'holds' Photo: Five school children of different heights standing in a line",
            "lines": [[], [move([2, 3, 4, 5, 1], 1), ring(2)], [bub((2, 0), (3, 1), (4, 1), (5, 3), (1, 2))], [ring(2)]],
            "marks": {"hint2": "keep", "linea": "line", "nums": "line", "only": "line"},
            "removed": "the bubble from the last scene, when the line changes order",
        },
        "idea_fails": {
            "scene": "a cross marks the 'fails?' card and the stamp 'Only sometimes true' lands on the statement card",
            "lines": [[move([3, 2, 5, 4, 1], None), ring(3), ring(2)], [bub((3, 0), (2, 0), (5, 2), (4, 1), (1, 2))], [ring(3)], []],
            "marks": {"lineb": "line", "nums2": "line", "first": "line", "pay": "keep"},
            "removed": "the bubbles of the first line, when the line changes order",
        },
        "recap_check": {
            "scene": "the anchor and the two result cards stay; the recap board shows two lines: 'count again: the taller children in front of each child' and 'zero counts only the front of the line'",
            "lines": [[ring(3, 2, 5, 4, 1)], [], []],
            "marks": {"check": "keep+", "one": "keep", "slip": "keep"},
            "removed": "nothing",
        },
    },
    "notes": [
        "Starting line chosen: ranks 3, 5, 2, 4, 1 (children 1 to 5); line A is made by one slide of child 1 to the back, and line B by one re-ordering directly from line A (BACK TO LINE is not used).",
        "The plan shows the two lines in two frames side by side; because the children must not appear twice, there is one line that changes order, and the two frames become two result cards for the tick and the cross.",
    ],
}

# ====================================================================== C23: the tallest child says 0
VIDEOS["M1.S4.T4.C23.VID1"] = {
    "ranks": {1: 2, 2: 5, 3: 1, 4: 4, 5: 3, 6: 6}, "calls": None, "mode": "lines",
    "beats": {
        "hook_pose": {
            "scene": "a title card 'Numbers Tell us Things' appears; an arrow at the left end reads front; the statement card 'If a child is the tallest, his number is 0' is written into the anchor band with three empty option cards: always, only sometimes, never Photo: Six school children of different heights standing in a line",
            "lines": [[], [show([1, 2, 3, 4, 5, 6])], [], [ring(6)], [ring(6)], []],
            "marks": {"book": "keep", "line": "line", "tall": "line", "claim": "keep+", "ask": "keep"},
            "removed": "nothing",
        },
        "hook_stop": {
            "scene": "the line and the statement stay; a notebook icon appears and the frame holds",
            "lines": [[], [PAUSE]],
            "marks": {"stop": "keep+"},
            "removed": "nothing",
        },
        "ground_hint": {
            "scene": "the working band shows 'his number: the taller children in front of him'; a question mark hangs over the group",
            "lines": [[ring(6)], [], [], []],
            "marks": {"count": "keep+", "who": "a question mark hangs over the group", "try": "keep"},
            "removed": "the notebook icon",
        },
        "idea_solve": {
            "scene": "the working band shows 'nobody taller than the tallest', then 'nobody taller in front of him', then 'his number: 0 in every line'; the stamp 'Always true' lands on the statement card Photo: Six school children of different heights standing in a line",
            "lines": [[ring(6), ring(1, 2, 3, 4, 5)], [ring(6)], [ring(6), tok(6), grp(6)], [ring(6), bub((6, 0))], []],
            "marks": {"hint2": "line", "nobody": "keep+", "front": "keep+", "every": "keep+", "pay": "keep"},
            "removed": "nothing",
        },
        "recap_check": {
            "scene": "the anchor stays; the recap board line 'always true needs a reason that fits every line' appears",
            "lines": [[move([6, 1, 2, 3, 4, 5], 6), ring(6), bub((6, 0))], [move([1, 2, 6, 3, 4, 5], 6), ring(6), tok(6), grp(6), bub((6, 0))], []],
            "marks": {"check": "line", "mid": "line", "slip": "keep"},
            "removed": "the working band (part boundary); the bubble of the last line, when the line changes order",
        },
    },
    "notes": [
        "Narration lines, title and statement card changed from 'she/her' to 'he/him/his', because the tallest child at the back of the first line is child 6, a boy.",
        "The starting line is the first listed line, 2, 5, 1, 4, 3, 6; the other two lines are made by sliding child 6 to the front and then to the third place.",
    ],
}

# ====================================================================== C25: the first child says 0
VIDEOS["M1.S4.T4.C25.VID1"] = {
    "ranks": {1: 2, 2: 5, 3: 3, 4: 1, 5: 4}, "calls": None, "mode": "lines",
    "beats": {
        "hook_pose": {
            "scene": "a title card 'Numbers Tell us Things' appears; an arrow at the left end reads front; the statement card 'The first child's number is 0' is written into the anchor band with three empty option cards: always, only sometimes, never Photo: Five school children of different heights standing in a line",
            "lines": [[], [show([1, 2, 3, 4, 5])], [], [ring(1)], [ring(1)], []],
            "marks": {"book": "keep", "line": "line", "first": "line", "claim": "keep+", "ask": "keep"},
            "removed": "nothing",
        },
        "hook_stop": {
            "scene": "the line and the statement stay; a notebook icon appears and the frame holds",
            "lines": [[], [PAUSE]],
            "marks": {"stop": "keep+"},
            "removed": "nothing",
        },
        "ground_hint": {
            "scene": "the working band shows 'the first child's number: the taller children in front of her'; the space in front of the first child glows and a question mark appears in that space",
            "lines": [[ring(1)], [], [], []],
            "marks": {"count": "keep+", "gap": "keep", "try": "keep"},
            "removed": "the notebook icon",
        },
        "idea_solve": {
            "scene": "the empty space in front of the first child glows; the working band shows 'children in front of the first child: none', then 'taller children in front: none', then 'number: 0 in every line'; the stamp 'Always true' lands on the statement card Photo: Five school children of different heights standing in a line",
            "lines": [[ring(1)], [], [], [ring(1), bub((1, 0))], [ring(1)]],
            "marks": {"hint2": "keep+", "none": "keep", "taller": "keep", "any": "keep+", "pay": "keep"},
            "removed": "nothing",
        },
        "recap_check": {
            "scene": "the anchor stays; the recap board line 'look at who stands in front before you look at height' appears",
            "lines": [[move([4, 2, 3, 1, 5], 4), ring(4)], [bub((4, 0))], []],
            "marks": {"check": "line", "zero": "line", "slip": "keep"},
            "removed": "the working band (part boundary); the bubble of the first line, when the line changes order",
        },
    },
    "notes": [
        "Narration lines changed to fit the cast: the first child of the first line is child 1, a girl ('him/his' becomes 'her'), and the shortest child who moves to the front is child 4, a boy ('she' becomes 'he').",
        "The starting line is the first listed line, 2, 5, 3, 1, 4; the check line 1, 5, 3, 2, 4 is made by child 4 and child 1 changing places.",
    ],
}

# ====================================================================== C27: a middle child says 0?
VIDEOS["M1.S4.T4.C27.VID1"] = {
    "ranks": {1: 4, 2: 5, 3: 3, 4: 1, 5: 2}, "calls": None, "mode": "lines",
    "beats": {
        "hook_pose": {
            "scene": "a title card 'Numbers Tell us Things' appears; an arrow at the left end reads front; the statement card 'A child who is not first or last cannot say 0' is written into the anchor band with three empty option cards: always, only sometimes, never Photo: Five school children of different heights standing in a line",
            "lines": [[], [show([1, 2, 3, 4, 5])], [ring(2, 3, 4)], [], [], [], []],
            "marks": {"book": "keep", "line": "line", "middle": "line", "claim": "keep", "ask": "keep"},
            "removed": "nothing",
        },
        "hook_stop": {
            "scene": "the line and the statement stay; a notebook icon appears and the frame holds",
            "lines": [[], [PAUSE]],
            "marks": {"stop": "keep+"},
            "removed": "nothing",
        },
        "ground_hint": {
            "scene": "the working band shows 'says 0: no taller child in front'; two empty result cards appear, one marked 'holds?' and one marked 'fails?'",
            "lines": [[], [ring(2, 3, 4)], [], []],
            "marks": {"zero": "keep", "ask": "line", "two": "keep", "try": "keep"},
            "removed": "the notebook icon",
        },
        "idea_holds": {
            "scene": "the 'holds?' card lights up and a tick marks it 'holds' Photo: Five school children of different heights standing in a line",
            "lines": [[], [move([2, 1, 3, 5, 4], None)], [bub((2, 0), (1, 1), (3, 2), (5, 3), (4, 4))], [ring(1, 3, 5)]],
            "marks": {"hint2": "keep", "linea": "line", "nums": "line", "none": "line"},
            "removed": "nothing",
        },
        "idea_fails": {
            "scene": "a cross marks the 'fails?' card and the stamp 'Only sometimes true' lands on the statement card",
            "lines": [[move([4, 5, 3, 1, 2], None)], [bub((4, 0), (5, 0), (3, 0), (1, 0), (2, 0))], [ring(5, 3, 1)], []],
            "marks": {"lineb": "line", "nums2": "line", "mid": "line", "pay": "keep"},
            "removed": "the bubbles of the first line, when the line changes order",
        },
        "recap_check": {
            "scene": "the anchor and the two result cards stay; the recap board shows two lines: 'count again: the taller children in front of each middle child' and 'children in front are not always taller'",
            "lines": [[ring(5), tok(5), grp(5), ring(3), tok(3), grp(3), ring(1), tok(1), grp(1)], []],
            "marks": {"check": "keep+", "slip": "keep"},
            "removed": "nothing",
        },
    },
    "notes": [
        "Starting line chosen: ranks 4, 5, 3, 1, 2 (children 1 to 5); line A and then line B are each made by one re-ordering of the whole line, with all movers sliding at once (BACK TO LINE is not used).",
        "The plan's two side-by-side frames become two result cards, because the children must not appear twice.",
    ],
}

# ====================================================================== C29: largest number = shortest?
VIDEOS["M1.S4.T4.C29.VID1"] = {
    "ranks": {1: 3, 2: 5, 3: 1, 4: 4, 5: 2}, "calls": None, "mode": "lines",
    "beats": {
        "hook_pose": {
            "scene": "a title card 'Numbers Tell us Things' appears; an arrow at the left end reads front; the statement card 'The child who calls out the largest number is the shortest' is written into the anchor band with three empty option cards: always, only sometimes, never Photo: Five school children of different heights standing in a line",
            "lines": [[], [show([1, 2, 3, 4, 5])], [], [ring(3)], [], []],
            "marks": {"book": "keep", "line": "line", "short": "line", "claim": "keep", "ask": "keep"},
            "removed": "nothing",
        },
        "hook_stop": {
            "scene": "the line and the statement stay; a notebook icon appears and the frame holds",
            "lines": [[], [PAUSE]],
            "marks": {"stop": "keep+"},
            "removed": "nothing",
        },
        "ground_hint": {
            "scene": "the working band shows 'the shortest child's number: the taller children in front of her'; two empty result cards appear, one marked 'holds?' and one marked 'fails?'",
            "lines": [[ring(3)], [ring(3)], [], []],
            "marks": {"count": "keep+", "place": "line", "two": "keep", "try": "keep"},
            "removed": "the notebook icon",
        },
        "idea_holds": {
            "scene": "the 'holds?' card lights up and a tick marks it 'holds' Photo: Five school children of different heights standing in a line",
            "lines": [[], [move([2, 4, 1, 5, 3], None)], [bub((2, 0), (4, 1), (1, 2), (5, 3), (3, 4))], [ring(3)]],
            "marks": {"hint2": "keep", "linea": "line", "nums": "line", "big": "line"},
            "removed": "nothing",
        },
        "idea_fails": {
            "scene": "a cross marks the 'fails?' card and the stamp 'Only sometimes true' lands on the statement card",
            "lines": [[move([3, 2, 4, 1, 5], 3)], [bub((3, 0), (2, 0), (4, 1), (1, 2), (5, 3))], [ring(5), ring(3)], []],
            "marks": {"lineb": "line", "nums2": "line", "big2": "line", "pay": "keep"},
            "removed": "the bubbles of the first line, when the line changes order",
        },
        "recap_check": {
            "scene": "the anchor and the two result cards stay; the recap board shows two lines: 'count again: the taller children in front of each child' and 'the shortest child's number depends on her place'",
            "lines": [[ring(3, 2, 4, 1, 5)], [ring(3)]],
            "marks": {"check": "keep+", "slip": "keep+"},
            "removed": "nothing",
        },
    },
    "notes": [
        "Starting line chosen: ranks 3, 5, 1, 4, 2 (children 1 to 5), so the shortest child is child 3, a girl; line A is one re-ordering of the whole line and line B is one slide of child 3 from the back to the front (BACK TO LINE is not used).",
        "The plan's two side-by-side frames become two result cards, because the children must not appear twice.",
    ],
}

# ====================================================================== C126: recap, board line 1 only
VIDEOS["M5.S26.T26.C126.VID1"] = {
    "ranks": {1: 1, 2: 5, 3: 3, 4: 6, 5: 2, 6: 7, 7: 4}, "calls": [0, 0, 1, 0, 3, 0, 3], "mode": "recap",
    "beats": {
        "recap_open": {
            "scene": "a recap board titled 'Number Play' opens on the stage; line 1 'Numbers can describe an arrangement' appears with the line of children beside it; line 2 'Even numbers pair up; odd numbers leave one over' appears with dots in pairs and one dot left over Photo: Seven school children of different heights standing in a line",
            "lines": [[], [show(SEVEN)], [], [bub(*list(zip(SEVEN, [0, 0, 1, 0, 3, 0, 3])))], [], [], []],
            "marks": {"board": "keep", "line1": "line 1 appears on the board with the line of children beside it; ", "line2": "keep"},
            "removed": "nothing",
        },
        "recap_parity_grids": {
            "scene": "line 3 'odd + odd = even; odd × odd = odd' appears with two leftover dots joining into a pair; line 4 'Row and column sums can show a grid is impossible' appears with a small grid and circled sums; line 5 'Magic square: every row, column and diagonal has the same sum' appears with a 3 by 3 grid whose lines light up in turn; the children of line 1 stay still beside line 1",
            "lines": [[], [], [], [], [], []],
            "marks": {"line3": "keep", "times": "keep", "line4": "keep", "line5": "keep", "lines": "keep"},
            "removed": "nothing",
        },
        "recap_virahanka": {
            "scene": "line 6 'Virahanka numbers: 1, 2, 3, 5, 8, 13, 21, 34, 55, ...' appears; arrows show 5 + 8 making 13, then 8 + 13 making 21; a row of one-beat and two-beat marks beside the line shows a rhythm; line 7 'Cryptarithm: letters hide digits. Units column first, then size' appears with a small letter sum from the chapter, C1 + C = 1FF, its letters unsolved; the children of line 1 stay still Photo: A daisy with many petals",
            "lines": [[], [], [], [], [], []],
            "marks": {"line6": "keep", "two": "keep", "poets": "keep", "daisy": "keep", "line7": "keep", "moves": "keep"},
            "removed": "nothing",
        },
        "recap_question": {
            "scene": "the full board of seven lines stays; a speech bubble shows 'I heard that 14,70,369 people got married last year'; two small figures holding hands appear under the word 'married'; the question 'Can this number be right? Which line tells you?' is written into the anchor band and the frame holds",
            "lines": [[], [], []],
            "marks": {"heard": "keep", "pair": "keep", "ask": "keep"},
            "removed": "nothing",
        },
    },
    "notes": ["The recap plan gives no line for board line 1, so the book example is used: ranks 1, 5, 3, 6, 2, 7, 4, calling 0, 0, 1, 0, 3, 0, 3."],
}

# ====================================================================== narration changes (old text -> new text, bookmarks kept)
NARRATION = {
    "M1.S2.T2.C2.VID1": [("recap_turn", "Your turn, count again for the fifth child, height two.", "Your turn, count again for the fifth child, height three.")],
    "M1.S2.T2.C4.VID1": [
        ("idea_solve", "All seven in front are taller, so she calls out seven.", "All seven in front are taller, so he calls out seven."),
        ("idea_solve", "No child has more than seven children in front of her.", "No child has more than seven children in front of them."),
        ("recap_check", "Never count the child herself, and never count the children behind her.", "Never count the child himself, and never count the children behind him."),
    ],
    "M1.S4.T4.C11.VID1": [("idea_ladder", "The third child says zero, so he goes above both of them.", "The third child says zero, so she goes above both of them.")],
    "M1.S4.T4.C23.VID1": [
        ("ground_hint", "The tallest child's number counts the taller children standing in front of her.", "The tallest child's number counts the taller children standing in front of him."),
        ("ground_hint", "Think about that before you think about her place.", "Think about that before you think about his place."),
        ("idea_solve", "She is the tallest, so nobody in the whole group is taller.", "He is the tallest, so nobody in the whole group is taller."),
        ("idea_solve", "That means nobody in front of her can be taller either.", "That means nobody in front of him can be taller either."),
        ("idea_solve", "Her number is zero in every line, wherever she stands.", "His number is zero in every line, wherever he stands."),
        ("recap_check", "To check, put the tallest child at the front, and she says zero.", "To check, put the tallest child at the front, and he says zero."),
        ("recap_check", "Put her in the middle, and the children in front are shorter, so again zero.", "Put him in the middle, and the children in front are shorter, so again zero."),
    ],
    "M1.S4.T4.C25.VID1": [
        ("ground_hint", "The first child's number counts the taller children standing in front of him.", "The first child's number counts the taller children standing in front of her."),
        ("ground_hint", "Look at his place before you look at his height.", "Look at her place before you look at her height."),
        ("recap_check", "Count again, and she also says zero.", "Count again, and he also says zero."),
    ],
}

# other text fields of the same videos whose he/she follows the narration change: (path inside the video node, old, new)
TEXT_FIXES = {
    "M1.S2.T2.C4.VID1": [
        ("video_script.maths_rules.3", "she says 7 exactly when all 7 are taller, that is when she is the shortest", "he says 7 exactly when all 7 are taller, that is when he is the shortest"),
        ("video_script.maths_rules.5", "the slip's 8 counts the shortest child herself", "the slip's 8 counts the shortest child himself"),
        ("video_script.substitution", "and she can never count herself", "and he can never count himself"),
        ("video_script.wrong_move", "to herself", "to himself"),
        ("teaching_notes", "counting the child herself", "counting the child himself"),
    ],
    "M1.S4.T4.C23.VID1": [
        ("title", "wherever she stands", "wherever he stands"),
        ("source_video_walkthrough.title", "wherever she stands", "wherever he stands"),
        ("source_video_walkthrough.intent", "is her number 0", "is his number 0"),
        ("video_script.why", "is her number 0", "is his number 0"),
        ("video_script.anchor", "her number is 0", "his number is 0"),
        ("video_script.substitution", "in front of her", "in front of him"),
        ("video_script.wrong_answer", "only when she stands", "only when he stands"),
        ("video_script.maths_rules.2", "so she says 0", "so he says 0"),
        ("description", "ties her zero to the front place; asking who in the group is taller than her", "ties his zero to the front place; asking who in the group is taller than him"),
        ("teaching_notes", "to her place in the line", "to his place in the line"),
        ("video_script.wrong_move", "and her bubble still shows 0", "and his bubble still shows 0"),
    ],
    "M1.S4.T4.C25.VID1": [
        ("description", "only if he is the tallest", "only if she is the tallest"),
        ("video_script.wrong_move", "in front of him, and his bubble shows 0", "in front of her, and her bubble shows 0"),
        ("video_script.wrong_answer", "only if he is the tallest", "only if she is the tallest"),
        ("video_script.maths_rules.2", "he has 0 children in front, so he says 0, though heights 5, 3 and 4 behind him", "she has 0 children in front, so she says 0, though heights 5, 3 and 4 behind her"),
        ("video_script.maths_rules.3", "she has 0 children in front, so she says 0", "he has 0 children in front, so he says 0"),
    ],
}
