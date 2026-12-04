# -*- coding: utf-8 -*-
"""New children appearance and movement text for the ten Class 6 Ch 3 videos that show children (user's instruction, 4 Dec 2026).

EDITS[video_id][beat_key] holds only the fields that change: marks (existing bookmark keys only), on_screen, removed,
carries_over, moves_through, pause_after. Narration, beat order, bookmarks, photos and video lengths are not touched.
LINES holds every line of children with the bubble numbers it must give, so build_v110.py can recompute the maths.
Marks that are only about cards, titles, questions, the working band or the recap board keep their old wording.
"""

CAST = {
    "c1": "girl in red dress", "c2": "boy in blue sweater", "c3": "girl in green polo", "c4": "boy in navy blazer",
    "c5": "boy in red sweater", "c6": "girl with yellow ponytail", "c7": "boy with green glasses", "c8": "girl with purple curls",
}

# drawing heights per video, in cm
H = {
    "park": {"c1": 135, "c2": 120, "c3": 128, "c4": 136, "c5": 148, "c6": 125, "c7": 133, "c8": 145},   # C1 and C10
    "c2": {"c1": 120, "c2": 125, "c3": 138},
    "c3": {"c1": 120, "c2": 125, "c3": 140, "c4": 145, "c5": 150},                                      # C3 and C18
    "c6": {"c1": 120, "c2": 125, "c3": 140, "c4": 145, "c5": 150},
    "c8": {"c1": 122, "c2": 128, "c3": 135, "c4": 142, "c5": 148},
    "c12": {"c1": 121, "c2": 127, "c3": 134, "c4": 142, "c5": 149},
    "c14": {"c1": 118, "c2": 124, "c3": 131, "c4": 137, "c5": 146},
    "c16": {"c1": 120, "c2": 135, "c3": 140, "c4": 145, "c5": 150},
}
VIDEO_HEIGHTS = {
    "M1.S1.T1.C1.VID1": "park", "M1.S2.T2.C2.VID1": "c2", "M1.S2.T2.C3.VID1": "c3", "M1.S3.T3.C6.VID1": "c6",
    "M1.S3.T3.C8.VID1": "c8", "M1.S3.T3.C10.VID1": "park", "M1.S3.T3.C12.VID1": "c12", "M1.S3.T3.C14.VID1": "c14",
    "M1.S3.T3.C16.VID1": "c16", "M1.S3.T3.C18.VID1": "c3",
}

# (video, line of children left to right, bubbles the plan gives for that line or None)
LINES = [
    ("M1.S1.T1.C1.VID1", "c1 c2 c3 c4 c5 c6 c7 c8", [0, 2, 1, 1, 0, 2, 1, 0]),
    ("M1.S2.T2.C2.VID1", "c1 c3 c2", [1, 0, 1]),
    ("M1.S2.T2.C2.VID1", "c3 c1 c2", [0, 2, 0]),                    # your turn (never shown)
    ("M1.S2.T2.C3.VID1", "c5 c1 c4 c2 c3", [0, 2, 0, 2, 0]),
    ("M1.S3.T3.C10.VID1", "c1 c2 c3 c4 c5 c6 c7 c8", [0, 2, 1, 1, 0, 2, 1, 0]),
    ("M1.S3.T3.C12.VID1", "c1 c2 c3 c4 c5", [1, 1, 1, 1, 0]),
    ("M1.S3.T3.C16.VID1", "c5 c3 c1 c2 c4", [0, 1, 2, 1, 0]),
]


def one(hs, c):
    """'c1 (girl in red dress, 120 cm)'"""
    return "%s (%s, %d cm)" % (c, CAST[c], H[hs][c])


def places(hs, line):
    """'place 1 c1 (girl in red dress, 120 cm), place 2 ...'"""
    return ", ".join("place %d %s" % (i + 1, one(hs, c)) for i, c in enumerate(line.split()))


def short(hs, line):
    """'place 1 c1 120 cm, place 2 ...'"""
    return ", ".join("place %d %s %d cm" % (i + 1, c, H[hs][c]) for i, c in enumerate(line.split()))


GROUND = "on one shared ground line with their feet on it, in equally spaced places numbered from the left"
BUBBLES = "number bubbles sit above the children, higher than the tallest head, never beside or over a child"
SIZE = "every child is drawn in proportion to the height given, as large as the picture allows"

EDITS = {}

# ------------------------------------------------------------------ M1.S1.T1.C1.VID1 (hook, the park line)
EDITS["M1.S1.T1.C1.VID1"] = {
    "open_door": {
        "marks": {
            "park": "ENTER-TOGETHER: eight children c1 135 cm, c2 120 cm, c3 128 cm, c4 136 cm, c5 148 cm, c6 125 cm, c7 133 cm and c8 145 cm fade in together on the park grass in places 1 to 8, left to right.",
            "door": "BUBBLE-FILL: the bubble above each child, higher than the head of c5 (148 cm), fills one by one from left to right: c1 0, c2 2, c3 1, c4 1, c5 0, c6 2, c7 1, c8 0.",
        },
        "on_screen": "the labels clear; 8 children stand on park grass " + GROUND + " 1 to 8: " + places("park", "c1 c2 c3 c4 c5 c6 c7 c8")
                     + "; " + SIZE + " (c5 at 148 cm is the largest, c2 at 120 cm the smallest); these heights are drawing sizes only and are not written on screen; "
                     + BUBBLES + ", one for each child: 0, 2, 1, 1, 0, 2, 1, 0; no child walks or changes place; the last frame holds in silence Photo: Eight school children standing in a line in a park",
        "removed": "the labels clear (the last beat); no child leaves",
        "moves_through": "nothing: the eight children fade in at their places and stay there",
    },
}

# ------------------------------------------------------------------ M1.S2.T2.C2.VID1 (worked, three children)
_c2_first = "c1 (120 cm) in place 1, c3 (138 cm) in place 2 and c2 (125 cm) in place 3"
EDITS["M1.S2.T2.C2.VID1"] = {
    "hook_line": {
        "marks": {
            "first": "ENTER-FROM-SIDE: c1 (girl in red dress, 120 cm) steps in from the left into place 1, and when she stands still her height 120 cm appears at her feet.",
            "second": "ENTER-FROM-SIDE: c3 (girl in green polo, 138 cm) steps in from the top into place 2, the middle, and when she stands still her height 138 cm appears at her feet.",
            "third": "ENTER-FROM-SIDE: c2 (boy in blue sweater, 125 cm) steps in from the right into place 3, and when he stands still his height 125 cm appears at his feet.",
        },
        "on_screen": "3 children stand " + GROUND + " 1 to 3: " + places("c2", "c1 c3 c2") + "; " + SIZE
                     + " (c3 is the largest; c1 at 120 cm is 120/138 of her size); heights written at their feet: 120 cm, 138 cm, 125 cm; the question 'What does each child say?' is written into the anchor band Photo: Three school children of different heights in a line",
        "removed": "nothing",
        "moves_through": "ENTER-FROM-SIDE only: each child steps in from the side named in its mark and then stays",
    },
    "hook_stop": {
        "marks": {"stop": "HIGHLIGHT: an empty speech bubble pops up above each of c1, c3 and c2, all three level and higher than the head of c3 (138 cm); no child moves."},
        "on_screen": _c2_first + " stay with their heights and the anchor question; three empty speech bubbles appear above them, level and higher than the tallest head, and hold",
        "carries_over": ["anchor", "c1 (120 cm) in place 1, c3 (138 cm) in place 2, c2 (125 cm) in place 3, with their heights"],
    },
    "ground_rule": {
        "marks": {
            "near": "HIGHLIGHT: a soft band joins each pair standing side by side, c1 with c3 and c3 with c2; no child moves.",
            "ends": "HIGHLIGHT: c1 (120 cm, place 1) and c2 (125 cm, place 3) each get one short arrow to c3 (138 cm, place 2); no child moves.",
            "middle": "HIGHLIGHT: c3 (138 cm, place 2) gets two short arrows, one to c1 and one to c2; no child moves.",
        },
        "on_screen": _c2_first + " stay with their heights and empty bubbles; a soft band joins each pair side by side; the rule card 'count the taller neighbours' appears; c1 and c2 each get one short arrow to c3; c3 gets two short arrows, one to each side Photo: Three school children of different heights in a line",
        "removed": "nothing",
        "carries_over": ["anchor", "c1, c3 and c2 in places 1 to 3 with their heights", "the three empty bubbles"],
    },
    "idea_first_second": {
        "marks": {
            "one": "HIGHLIGHT: the arrow from c1 (120 cm, place 1) to c3 (138 cm, place 2) lights up; no child moves.",
            "r1": "BUBBLE-FILL: the bubble above c1 (120 cm) fills with 1.",
            "two": "HIGHLIGHT: the two arrows of c3 (138 cm), to c1 and to c2, light up; no child moves.",
            "h0": "BUBBLE-FILL: as 120 < 138 and 125 < 138 are written, the bubble above c3 (138 cm) fills with 0.",
        },
        "on_screen": _c2_first + " stand still; the arrow from c1 to c3 lights up, 138 > 120 is written in the working band and the bubble above c1 fills with 1; the two arrows of c3 light up, 120 < 138 and 125 < 138 are written and the bubble above c3 fills with 0; the bubble above c2 is still empty",
        "removed": "nothing: the three children, their heights, bubbles and arrows stay",
        "carries_over": ["anchor", "c1, c3 and c2 in places 1 to 3 with their heights", "the neighbour arrows", "the three bubbles"],
    },
    "idea_third_read": {
        "marks": {
            "three": "HIGHLIGHT: the arrow from c2 (125 cm, place 3) to c3 (138 cm, place 2) lights up and 138 > 125 is written; no child moves.",
            "s1": "BUBBLE-FILL: the bubble above c2 (125 cm) fills with 1.",
            "read": "HIGHLIGHT: the three bubbles light up from left to right, c1 1, c3 0, c2 1, and 1, 0, 1 is written into the working band; no child moves.",
        },
        "on_screen": _c2_first + " stand still; the arrow from c2 to c3 lights up, 138 > 125 is written and the bubble above c2 fills with 1; the three bubbles are read from left to right and the line 1, 0, 1 is written into the working band; a notebook page shows each height with its number under it",
        "removed": "nothing",
        "carries_over": ["anchor", "c1, c3 and c2 in places 1 to 3 with their heights", "the bubbles (c1 1, c3 0)"],
    },
    "recap_turn": {
        "marks": {
            "h": "HIGHLIGHT: the heights 138 cm, 120 cm and 125 cm appear at the feet of c3, c1 and c2; no child moves.",
            "q": "HIGHLIGHT: a question mark appears over the three empty bubbles; no child moves.",
            "yours": "ENTER-TOGETHER: the same three children fade in together in a new order, c3 138 cm in place 1, c1 120 cm in place 2 and c2 125 cm in place 3, each with an empty bubble above.",
        },
        "on_screen": "the stage clears except the anchor; two lines appear on the recap board: 'look only at the children right beside you' and 'count only the taller ones'; then the same 3 children appear in a new order " + GROUND
                     + " 1 to 3: " + places("c2", "c3 c1 c2") + "; " + SIZE + "; their heights appear at their feet; the bubbles above them are empty, higher than the head of c3, and no answer is shown",
        "removed": "the three children in their first order, their bubbles and arrows, and the working band clear (part boundary)",
        "moves_through": "nothing: nobody walks or shuffles; the new order simply fades in after the first line has cleared",
    },
    "kiko_real": {
        "marks": {"a": "ENTER-TOGETHER: as the answer shows, the three children fade in together beside the photo in their first order, c1 120 cm in place 1, c3 138 cm in place 2 and c2 125 cm in place 3."},
        "on_screen": "Kiko at bottom right, blue question box beside him with the question 'What is the real-life use case?', then the photo of the school ground sits beside 3 children on one ground line: "
                     + places("c2", "c1 c3 c2") + ", with their heights; no child moves while the teacher is described. Photo: An empty school playground with a flagpole",
        "removed": "the new order from the last beat (c3, c1, c2), its heights and empty bubbles clear (part boundary)",
        "moves_through": "nothing",
    },
    "kiko_mistake": {
        "marks": {"a": "HIGHLIGHT: as the answer shows, one arrow runs from c1 (120 cm, place 1) to c3 (138 cm, place 2) and the bubble above c1 shows 1; no child moves."},
        "on_screen": "Kiko at bottom right, blue question box beside him with the question 'What mistake do some students make here?', then the same three children, " + _c2_first
                     + ", with their heights; c1 has one arrow to c3 and her bubble shows 1.",
        "removed": "the school ground photo (it leaves at the end of its own beat); the three children stay",
        "carries_over": ["c1 (120 cm) in place 1, c3 (138 cm) in place 2, c2 (125 cm) in place 3, with their heights"],
        "moves_through": "nothing",
    },
}


# ------------------------------------------------------------------ M1.S2.T2.C3.VID1 and M1.S3.T3.C18.VID1 (same question, same marks)
def _most_say_two():
    start, end = "c1 c2 c3 c4 c5", "c5 c1 c4 c2 c3"
    five = "c1 (120 cm), c2 (125 cm), c3 (140 cm), c4 (145 cm) and c5 (150 cm) in places 1 to 5"
    return {
        "hook_pose": {
            "marks": {"stage": "ENTER-TOGETHER: five children c1 120 cm, c2 125 cm, c3 140 cm, c4 145 cm and c5 150 cm appear together in places 1 to 5, left to right, each with an empty bubble above, higher than the head of c5."},
            "on_screen": "a title card 'Numbers that Tell us Things' appears; 5 children stand " + GROUND + " 1 to 5: " + places("c3", start) + "; " + SIZE
                         + " (c1 is 80% as tall as c5); heights are not written yet; five empty bubbles float above them, higher than the head of c5; the question '5 children: how can the most of them say 2?' is written into the anchor band Photo: An empty grassy park with a path and trees",
            "moves_through": "nothing: the children appear in their places",
        },
        "hook_stop": {
            "on_screen": "the five children, " + five + ", their empty bubbles and the anchor question stay; a notebook icon appears and the frame holds",
            "carries_over": ["anchor", "c1, c2, c3, c4 and c5 in places 1 to 5", "the five empty bubbles"],
        },
        "ground_hint": {
            "marks": {
                "ends": "HIGHLIGHT: the two end places dim, with c1 (120 cm, place 1) and c5 (150 cm, place 5); no child moves.",
                "three": "HIGHLIGHT: places 2, 3 and 4 light up, with c2 (125 cm), c3 (140 cm) and c4 (145 cm); no child moves.",
                "places": "HIGHLIGHT: the place numbers 1 to 5 appear under c1, c2, c3, c4 and c5; no child moves.",
            },
            "on_screen": five + " stand still with their empty bubbles; the place numbers 1 to 5 appear under them; the two end places dim; places 2, 3 and 4 light up; a small card 'says 2: both neighbours taller' appears in the working band",
            "removed": "the notebook icon",
            "carries_over": ["anchor", "c1, c2, c3, c4 and c5 in places 1 to 5", "the five empty bubbles"],
        },
        "idea_pairs": {
            "marks": {
                "best": "HIGHLIGHT: places 2 and 4, with c2 (125 cm) and c4 (145 cm), light up together; no child moves.",
                "hint2": "HIGHLIGHT: a bracket joins places 2 and 3, c2 (125 cm) and c3 (140 cm); no child moves.",
                "three": "HIGHLIGHT: a bracket joins places 3 and 4, c3 (140 cm) and c4 (145 cm), and place 3 dims; no child moves.",
                "taller": "HIGHLIGHT: c3 (140 cm), the taller child of the first pair, gets the mark 'cannot say 2'; no child moves.",
            },
            "on_screen": five + " stand still and their empty bubbles leave; a bracket joins places 2 and 3 and c3, the taller of that pair, gets the mark 'cannot say 2'; then a bracket joins places 3 and 4 and place 3 dims; places 2 and 4 light up together; the working band shows 'places 2 and 4 only'; the answer 'at most 2' is written into the anchor band",
            "removed": "the five empty bubbles; all five children stay in places 1 to 5",
            "carries_over": ["anchor", "c1, c2, c3, c4 and c5 in places 1 to 5", "the place numbers"],
        },
        "idea_build": {
            "marks": {
                "fill": "BUBBLE-FILL: a bubble above each child, higher than the head of c5, fills: place 1 c5 0, place 2 c1 2, place 3 c4 0, place 4 c2 2, place 5 c3 0, and the two 2s above c1 and c2 light up.",
                "rest": "HIGHLIGHT: the heights 125 cm and 140 cm appear under c2 in place 4 and c3 in place 5; no child moves.",
                "build": "SHUFFLE: all at once the line re-orders from 120, 125, 140, 145, 150 to 150, 120, 145, 125, 140: c1 (120 cm) hops from place 1 to 2, c2 (125 cm) from 2 to 4 and c3 (140 cm) from 3 to 5, while c4 (145 cm) slides from 4 to 3 and c5 (150 cm) from 5 to 1; when all have landed, the heights 150 cm, 120 cm and 145 cm appear under places 1 to 3.",
            },
            "on_screen": "5 children. Before the SHUFFLE: " + short("c3", start) + ". The line re-orders once. After the SHUFFLE: " + short("c3", end)
                         + ", all on the same ground line and drawn in proportion: tall, short, tall, short, tall; their heights appear under them; the bubbles above them fill with 0, 2, 0, 2, 0; the two 2s light up; the words 'tall, short, tall, short, tall' are written in the working band",
            "removed": "the brackets and the mark 'cannot say 2'; all five children stay",
            "carries_over": ["anchor", "c1, c2, c3, c4 and c5", "the place numbers"],
            "moves_through": "SHUFFLE: all five children start and finish together and take the same time, with smooth starts and stops; c1, c2 and c3 move right and hop along curved paths, higher for a longer distance, passing in front of c4 and c5, who move left and slide along the ground; nobody overlaps at the end and everyone lands exactly in a numbered place",
            "pause_after": 1,
        },
        "recap_check": {
            "on_screen": "the stage clears except the anchor and no children remain; the recap board shows 'each 2: shorter than both neighbours' and 'no two 2s side by side'",
            "removed": "all five children, their heights, bubbles and place numbers, and the working band clear (part boundary)",
        },
    }


EDITS["M1.S2.T2.C3.VID1"] = _most_say_two()
EDITS["M1.S3.T3.C18.VID1"] = _most_say_two()

# ------------------------------------------------------------------ M1.S3.T3.C6.VID1 (the two end children)
_c6 = "c1 c3 c5 c4 c2"
_c6_five = "c1 (120 cm), c3 (140 cm), c5 (150 cm), c4 (145 cm) and c2 (125 cm) in places 1 to 5"
EDITS["M1.S3.T3.C6.VID1"] = {
    "hook_pose": {
        "marks": {
            "ends": "HIGHLIGHT: the two end children, c1 (120 cm, place 1) and c2 (125 cm, place 5), get a soft outline; no child moves.",
            "line": "ENTER-TOGETHER: five children c1 120 cm, c3 140 cm, c5 150 cm, c4 145 cm and c2 125 cm appear together in places 1 to 5, left to right.",
        },
        "on_screen": "a title card 'Numbers that Tell us Things' appears; 5 children stand " + GROUND + " 1 to 5: " + places("c6", _c6) + "; " + SIZE
                     + "; the two shortest children are at the two ends; these heights are drawing sizes only and are not written on screen; the two end children get a soft outline; the question 'Can the children at both ends say 2?' is written into the anchor band Photo: An empty grassy park with a path and trees",
        "moves_through": "nothing: the children appear in their places",
    },
    "hook_stop": {
        "on_screen": "the line, " + _c6_five + ", and the anchor question stay; a notebook icon appears and the frame holds",
        "carries_over": ["anchor", "c1, c3, c5, c4 and c2 in places 1 to 5"],
    },
    "ground_hint": {
        "marks": {
            "end": "HIGHLIGHT: c1 (120 cm), the child at the left end in place 1, lights up; no child moves.",
            "try": "HIGHLIGHT: the arrow from c1 to c3 and the card pulse once, then hold; no child moves.",
            "count": "HIGHLIGHT: one short arrow runs from c1 to c3 (140 cm), the child beside her in place 2; no child moves.",
        },
        "on_screen": _c6_five + " stand still; c1, at the left end, lights up; one short arrow runs from her to c3 beside her; a small card 'say 2: two taller neighbours' appears in the working band",
        "removed": "the notebook icon",
        "carries_over": ["anchor", "c1, c3, c5, c4 and c2 in places 1 to 5"],
    },
    "idea_solve": {
        "marks": {"hint2": "HIGHLIGHT: both end children, c1 (120 cm) and c2 (125 cm), light up, each with one arrow to the child beside, c1 to c3 and c2 to c4; no child moves."},
        "on_screen": _c6_five + " stand still; both end children c1 and c2 light up, each with one arrow to the child beside; the working band shows 'end child: 1 neighbour', then 'at most 1 taller neighbour', then 'says 0 or 1'; the answer 'No, never possible' is written into the anchor band",
        "removed": "nothing: all five children stay",
        "carries_over": ["anchor", "c1, c3, c5, c4 and c2 in places 1 to 5"],
    },
    "recap_check": {
        "on_screen": "the stage clears except the anchor and no children remain; the recap board shows two lines: 'point at the child, count who stands right beside' and 'end child: 0 or 1 only'",
        "removed": "all five children and the working band clear (part boundary)",
    },
}

# ------------------------------------------------------------------ M1.S3.T3.C8.VID1 (can everyone say 0)
_c8 = "c1 c3 c2 c5 c4"
_c8_five = "c1 (122 cm), c3 (135 cm), c2 (128 cm), c5 (148 cm) and c4 (142 cm) in places 1 to 5"
EDITS["M1.S3.T3.C8.VID1"] = {
    "hook_pose": {
        "marks": {
            "mela": "ENTER-TOGETHER: five children c1 122 cm, c3 135 cm, c2 128 cm, c5 148 cm and c4 142 cm appear together in places 1 to 5, left to right.",
            "zero": "HIGHLIGHT: five empty bubbles float above the children, level and higher than the head of c5 (148 cm); no child moves.",
        },
        "on_screen": "a title card 'Numbers that Tell us Things' appears; 5 children of different heights stand " + GROUND + " 1 to 5: " + places("c8", _c8) + "; " + SIZE
                     + "; these heights are drawing sizes only and are not written on screen; five empty bubbles float above them, higher than the head of c5; the question 'Can every child in the line say 0?' is written into the anchor band Photo: An empty grassy park with a path and trees",
        "moves_through": "nothing: the children appear in their places",
    },
    "hook_stop": {
        "on_screen": "the line, " + _c8_five + ", its empty bubbles and the anchor question stay; a notebook icon appears and the frame holds",
        "carries_over": ["anchor", "c1, c3, c2, c5 and c4 in places 1 to 5", "the five empty bubbles"],
    },
    "ground_hint": {
        "marks": {
            "try": "HIGHLIGHT: the outline round c1 and c3 and the card pulse once, then hold; no child moves.",
            "pair": "HIGHLIGHT: two children side by side, c1 (122 cm, place 1) and c3 (135 cm, place 2), get a soft outline while c2, c5 and c4 dim; no child moves.",
            "shorter": "HIGHLIGHT: a small question mark appears in the bubble above c1 (122 cm), the shorter of the two; no child moves.",
        },
        "on_screen": _c8_five + " stand still; c1 and c3, side by side, get a soft outline and the rest of the line dims; a question mark appears in the bubble above c1, the shorter; a small card 'to say 0: no taller neighbour' appears in the working band",
        "removed": "the notebook icon",
        "carries_over": ["anchor", "c1, c3, c2, c5 and c4 in places 1 to 5", "the five bubbles"],
    },
    "idea_pair": {
        "marks": {
            "arrow": "HIGHLIGHT: an arrow runs from c1 (122 cm), the shorter, to c3 (135 cm), the taller; no child moves.",
            "every": "HIGHLIGHT: the next pairs light up in turn, with an arrow from c2 (128 cm) to c3, from c2 to c5 (148 cm) and from c4 (142 cm) to c5, and the bubbles above c2 and c4 show 'at least 1'; no child moves.",
            "hint2": "HIGHLIGHT: the neighbours c1 (122 cm) and c3 (135 cm) in places 1 and 2 light up; no child moves.",
            "least": "BUBBLE-FILL: the bubble above c1 (122 cm) shows 'at least 1'.",
        },
        "on_screen": _c8_five + " stand still; each pair of neighbours lights up in turn along the line, and each time an arrow runs from the shorter child to the taller one; the bubbles above c1, c2 and c4 show 'at least 1'; the working band shows 'different heights: shorter one says at least 1'",
        "removed": "the soft outline, the dimming and the question mark; all five children and their bubbles stay",
        "carries_over": ["anchor", "c1, c3, c2, c5 and c4 in places 1 to 5", "the five bubbles"],
    },
    "idea_same": {
        "marks": {
            "equal": "RESIZE: all five children, c1, c3, c2, c5 and c4, smoothly become 130 cm each, feet on the ground, staying in places 1 to 5.",
            "zeros": "BUBBLE-FILL: all five bubbles show 0.",
        },
        "on_screen": "the arrows leave and the bubbles empty; c1, c3, c2, c5 and c4 stay in places 1 to 5 and smoothly become exactly 130 cm each on one ground line, all drawn the same size; then all five bubbles show 0; the answer 'Only if all the same height' is written into the anchor band",
        "removed": "the arrows and the words 'at least 1' (those bubbles empty); all five children stay",
        "carries_over": ["anchor", "c1, c3, c2, c5 and c4 in places 1 to 5", "the five bubbles"],
        "moves_through": "RESIZE only: no child changes place; c1, c3 and c2 grow or shrink and so do c5 and c4, all to 130 cm, with their feet staying on the ground",
        "pause_after": 1,
    },
    "recap_check": {
        "on_screen": "the stage clears except the anchor and no children remain; the recap board shows 'check every pair of neighbours' and 'the shorter one says at least 1'",
        "removed": "all five children, their bubbles and the working band clear (part boundary)",
    },
}

# ------------------------------------------------------------------ M1.S3.T3.C10.VID1 (side by side, the park line)
_park = "c1 c2 c3 c4 c5 c6 c7 c8"
EDITS["M1.S3.T3.C10.VID1"] = {
    "hook_pose": {
        "marks": {"pair": "ENTER-TOGETHER: two children, c3 128 cm and c4 136 cm, appear together side by side in places 3 and 4 of an eight-place line, each with an empty bubble above."},
        "on_screen": "a title card 'Numbers that Tell us Things' appears; 2 children stand side by side on the park grass on one ground line, in places 3 and 4 of eight equally spaced places numbered from the left: place 3 "
                     + one("park", "c3") + ", place 4 " + one("park", "c4")
                     + "; places 1, 2 and 5 to 8 are still empty; the two are drawn in proportion, at the size they keep when all eight stand there; heights are not written on screen; an empty bubble sits above each, higher than the taller head; the question 'Can two neighbours say the same number?' is written into the anchor band Photo: An empty grassy park with a path and trees",
        "moves_through": "nothing: the two children appear in their places",
    },
    "hook_stop": {
        "on_screen": "the pair, c3 (128 cm) in place 3 and c4 (136 cm) in place 4, their empty bubbles and the anchor question stay; a notebook icon appears and the frame holds",
        "carries_over": ["anchor", "c3 in place 3 and c4 in place 4", "their two empty bubbles"],
    },
    "ground_hint": {
        "marks": {
            "try": "HIGHLIGHT: the finger stops at the left end, at the bubble above c1, and holds; no child moves.",
            "line": "ENTER-TOGETHER: c1 135 cm, c2 120 cm, c5 148 cm, c6 125 cm, c7 133 cm and c8 145 cm fade in together in places 1, 2 and 5 to 8 while c3 and c4 stay still, and then the eight bubbles fill from left to right with 0, 2, 1, 1, 0, 2, 1, 0.",
            "slide": "HIGHLIGHT: a pointer finger slides along the bubbles from left to right; no child moves.",
        },
        "on_screen": "the pair widens into the book's first park line of 8 children " + GROUND + " 1 to 8: " + places("park", _park)
                     + "; " + SIZE + " (heights not written on screen); the bubbles above them, higher than the head of c5, show 0, 2, 1, 1, 0, 2, 1, 0; a pointer finger slides along the bubbles from left to right; it is only a pointer and no child moves",
        "removed": "the notebook icon",
        "carries_over": ["anchor", "c3 in place 3 and c4 in place 4"],
        "moves_through": "nothing: c3 and c4 stay; the other six fade in at their places",
    },
    "idea_find": {
        "marks": {
            "ones": "HIGHLIGHT: both bubbles, 1 above c3 (128 cm) and 1 above c4 (136 cm), light up together; no child moves.",
            "hint2": "HIGHLIGHT: the finger stops at the third and fourth bubbles, above c3 and c4; no child moves.",
            "third": "HIGHLIGHT: an arrow runs from c3 (place 3) to c4 (136 cm, place 4), the one taller neighbour of c3; no child moves.",
            "fourth": "HIGHLIGHT: an arrow runs from c4 (place 4) to c5 (148 cm, place 5), the one taller neighbour of c4; no child moves.",
        },
        "on_screen": "the park line of eight, " + short("park", _park) + ", stands still with its bubbles; the third and fourth bubbles, both 1, light up together; an arrow runs from c3 to c4 and another from c4 to c5; the answer 'Yes' is written into the anchor band",
        "removed": "nothing: all eight children and their bubbles stay",
        "carries_over": ["anchor", "the park line c1 to c8 in places 1 to 8 with its bubbles"],
    },
    "recap_check": {
        "on_screen": "the stage clears except the anchor and no children remain; the recap board shows 'one example is enough to say yes' and 'count both sides of each child'",
        "removed": "the park line of eight children and their bubbles clear (part boundary)",
    },
}

# ------------------------------------------------------------------ M1.S3.T3.C12.VID1 (four say 1, last says 0)
_c12a, _c12b = "c1 c2 c5 c3 c4", "c1 c2 c3 c4 c5"
EDITS["M1.S3.T3.C12.VID1"] = {
    "hook_pose": {
        "marks": {
            "last": "HIGHLIGHT: the empty bubble above the last child, c4 (142 cm, place 5), gets an outline; no child moves.",
            "line": "ENTER-TOGETHER: five children c1 121 cm, c2 127 cm, c5 149 cm, c3 134 cm and c4 142 cm appear together in places 1 to 5, left to right, each with an empty bubble above, higher than the head of c5.",
        },
        "on_screen": "a title card 'Numbers that Tell us Things' appears; 5 children of clearly different heights stand " + GROUND + " 1 to 5: " + places("c12", _c12a) + "; " + SIZE
                     + "; heights are not written yet; five empty bubbles float above them, the last one outlined; the question '5 children, all different heights: can four say 1 and the last one say 0?' is written into the anchor band Photo: An empty grassy park with a path and trees",
        "moves_through": "nothing: the children appear in their places",
    },
    "hook_stop": {
        "on_screen": "the five children, " + short("c12", _c12a) + ", their empty bubbles and the anchor question stay; a notebook icon appears and the frame holds",
        "carries_over": ["anchor", "c1, c2, c5, c3 and c4 in places 1 to 5", "the five empty bubbles"],
    },
    "ground_hint": {
        "marks": {
            "try": "HIGHLIGHT: the outline on c5 pulses once, then holds; no child moves.",
            "who": "HIGHLIGHT: the heights 121 cm, 127 cm, 149 cm, 134 cm and 142 cm appear at the feet of c1, c2, c5, c3 and c4; no child moves.",
            "tall": "HIGHLIGHT: the tallest child, c5 (149 cm, place 3), gets a soft outline; no child moves.",
            "zero": "HIGHLIGHT: place 5, the last place, where c4 (142 cm) stands now, lights up; no child moves.",
        },
        "on_screen": "5 children stand still, " + short("c12", _c12a) + "; the last place lights up; the heights appear at their feet; the tallest child, c5, 149 cm, gets a soft outline",
        "removed": "the notebook icon",
        "carries_over": ["anchor", "c1, c2, c5, c3 and c4 in places 1 to 5", "the five empty bubbles"],
    },
    "idea_build": {
        "marks": {
            "rise": "HIGHLIGHT: places 1 to 4 pulse in order, c1 (121 cm), c2 (127 cm), c3 (134 cm) and c4 (142 cm), now rising from the shortest up to the tallest; no child moves.",
            "arrow": "HIGHLIGHT: c1, c2, c3 and c4 each get one arrow to the child on the right; no child moves.",
            "hint2": "WALK: the tallest child, c5 (149 cm), walks from place 3 to place 5, his empty bubble going with him; SHIFT: c3 (134 cm) moves from place 4 to place 3 and c4 (142 cm) from place 5 to place 4, each with its bubble.",
        },
        "on_screen": "5 children. Before the WALK: " + short("c12", _c12a) + ". The tallest child walks to the last place and the two behind him each move one place left. After: "
                     + short("c12", _c12b) + ", shortest to tallest, heights still at their feet; each of the first four gets one arrow to the child on the right; the working band shows 'left: shorter, right: taller'",
        "removed": "the lit last place and the outline on c5; all five children, their heights and empty bubbles stay",
        "carries_over": ["anchor", "c1, c2, c5, c3 and c4", "the heights", "the five empty bubbles"],
        "moves_through": "WALK and SHIFT: c5 glides along the ground from place 3 to place 5, passing in front of the others, while c3 and c4 each move one place left; everyone ends exactly in a numbered place and nobody overlaps",
        "pause_after": 1,
    },
    "idea_read": {
        "marks": {
            "ones": "BUBBLE-FILL: the bubbles above c1, c2, c3 and c4 fill with 1.",
            "zero": "BUBBLE-FILL: the bubble above the tallest child, c5 (149 cm, place 5), fills with 0.",
        },
        "on_screen": "5 children stand still, " + short("c12", _c12b) + "; the first four bubbles fill with 1; the bubble above c5 fills with 0; the line 1, 1, 1, 1, 0 is written into the working band; the answer 'Yes: 1, 1, 1, 1, 0, shortest to tallest' is written into the anchor band",
        "removed": "nothing",
        "carries_over": ["anchor", "c1, c2, c3, c4 and c5 in places 1 to 5", "the heights", "the arrows", "the five empty bubbles"],
    },
    "recap_check": {
        "on_screen": "the stage clears except the anchor and no children remain; the recap board shows 'check each child's two sides' and 'is the 0 in the right place?'",
        "removed": "all five children, their heights, bubbles and arrows, and the working band clear (part boundary)",
    },
}

# ------------------------------------------------------------------ M1.S3.T3.C14.VID1 (can all five say 1)
_c14a, _c14b = "c1 c2 c5 c3 c4", "c1 c2 c3 c4 c5"
EDITS["M1.S3.T3.C14.VID1"] = {
    "hook_pose": {
        "marks": {"line": "ENTER-TOGETHER: five children c1 118 cm, c2 124 cm, c5 146 cm, c3 131 cm and c4 137 cm appear together in places 1 to 5, left to right, each with an empty bubble above, higher than the head of c5."},
        "on_screen": "a title card 'Numbers that Tell us Things' appears; 5 children of clearly different heights stand " + GROUND + " 1 to 5: " + places("c14", _c14a) + "; " + SIZE
                     + "; heights are not written yet; five empty bubbles float above them; the question '5 children, all different heights: can all five say 1?' is written into the anchor band Photo: An empty grassy park with a path and trees",
        "moves_through": "nothing: the children appear in their places",
    },
    "hook_stop": {
        "on_screen": "the five children, " + short("c14", _c14a) + ", their empty bubbles and the anchor question stay; a notebook icon appears and the frame holds",
        "carries_over": ["anchor", "c1, c2, c5, c3 and c4 in places 1 to 5", "the five empty bubbles"],
    },
    "ground_hint": {
        "marks": {
            "try": "HIGHLIGHT: the outline on c5 pulses once, then holds; no child moves.",
            "heights": "HIGHLIGHT: the heights 118 cm, 124 cm, 146 cm, 131 cm and 137 cm appear at the feet of c1, c2, c5, c3 and c4; no child moves.",
            "tallest": "HIGHLIGHT: the tallest child, c5 (146 cm, place 3), gets a soft outline; no child moves.",
        },
        "on_screen": "5 children stand still, " + short("c14", _c14a) + "; their heights appear at their feet; the tallest child, c5, 146 cm, gets a soft outline; a small card 'to say 1: exactly one taller neighbour' appears in the working band",
        "removed": "the notebook icon",
        "carries_over": ["anchor", "c1, c2, c5, c3 and c4 in places 1 to 5", "the five empty bubbles"],
    },
    "idea_tallest": {
        "marks": {
            "hint2": "WALK: the tallest child, c5 (146 cm), walks from place 3 to the right end, place 5, his bubble going with him; SHIFT: c3 (131 cm) moves from place 4 to place 3 and c4 (137 cm) from place 5 to place 4; when everyone has stopped, BUBBLE-FILL: the bubble of c5 fills with 0.",
            "anywhere": "WALK: c5 (146 cm) walks back from place 5 to the middle, place 3, his bubble going with him and still showing 0; SHIFT: c3 (131 cm) moves from place 3 to place 4 and c4 (137 cm) from place 4 to place 5.",
        },
        "on_screen": "5 children. Before: " + short("c14", _c14a) + ". The tallest child walks to the right end: " + short("c14", _c14b)
                     + "; beside him stands c4, 137 cm, whose head is lower, and his bubble shows 0. Then he walks back to the middle: " + short("c14", _c14a)
                     + "; the heads of both neighbours stay below his and his bubble still shows 0; the working band shows 'tallest child: says 0'; the answer 'No, impossible' is written into the anchor band",
        "removed": "the soft outline on c5; all five children, their heights and bubbles stay",
        "carries_over": ["anchor", "c1, c2, c5, c3 and c4 in places 1 to 5", "the heights", "the five empty bubbles"],
        "moves_through": "WALK and SHIFT, twice: c5 glides along the ground, passing in front of the others, and his bubble travels with him; c3 and c4 each move one place to make or close the gap; everyone ends exactly in a numbered place and nobody overlaps",
        "pause_after": 1,
    },
    "recap_check": {
        "on_screen": "the stage clears except the anchor and no children remain; the recap board shows 'find the tallest child first' and 'the tallest child says 0'",
        "removed": "all five children, their heights and bubbles, and the working band clear (part boundary)",
    },
}

# ------------------------------------------------------------------ M1.S3.T3.C16.VID1 (0, 1, 2, 1, 0)
_c16 = "c5 c3 c1 c2 c4"
EDITS["M1.S3.T3.C16.VID1"] = {
    "hook_pose": {
        "marks": {
            "tanker": "five marked places, numbered 1 to 5 from the left, appear in a line",
            "bubbles": "BUBBLE-FILL: bubbles above the five empty places, set higher than the tallest child (150 cm) who will stand there, show 0, 1, 2, 1, 0.",
        },
        "on_screen": "a title card 'Numbers that Tell us Things' appears; five empty places are marked on one shared ground line, equally spaced and numbered 1 to 5 from the left, with no children yet; above them are the bubbles 0, 1, 2, 1, 0; the question 'Is 0, 1, 2, 1, 0 possible?' is written into the anchor band Photo: An empty grassy park with a path and trees",
        "moves_through": "nothing",
    },
    "hook_stop": {
        "on_screen": "the five empty places, their bubbles 0, 1, 2, 1, 0 and the anchor question stay; a notebook icon appears and the frame holds",
        "carries_over": ["anchor", "the five empty places", "the bubbles 0, 1, 2, 1, 0"],
    },
    "ground_hint": {
        "marks": {
            "try": "HIGHLIGHT: place 3, the middle place, pulses once, then holds.",
            "both": "HIGHLIGHT: two short arrows point from place 3 to places 2 and 4.",
            "middle": "HIGHLIGHT: place 3, the middle place, and its bubble 2 light up.",
        },
        "on_screen": "the five places are still empty; place 3 with its bubble 2 lights up; two short arrows point from it to places 2 and 4; a small card 'says 2: shorter than both neighbours' appears in the working band",
        "removed": "the notebook icon",
        "carries_over": ["anchor", "the five empty places", "the bubbles 0, 1, 2, 1, 0"],
    },
    "idea_build": {
        "marks": {
            "left": "ENTER-TOGETHER: c3 (girl in green polo, 140 cm) and c5 (boy in red sweater, 150 cm) fade in together into places 2 and 1, and then their heights appear under them.",
            "hint2": "ENTER-TOGETHER: c1 (girl in red dress, 120 cm) fades into place 3, the middle place, and then her height 120 cm appears under her.",
            "right": "ENTER-TOGETHER: c2 (boy in blue sweater, 135 cm) and c4 (boy in navy blazer, 145 cm) fade in together into places 4 and 5, and then their heights appear under them.",
        },
        "on_screen": "the bubbles 0, 1, 2, 1, 0 turn pale and stay above the places as the target; first c1 appears in place 3, then c3 in place 2 and c5 in place 1, then c2 in place 4 and c4 in place 5; now 5 children stand " + GROUND
                     + " 1 to 5: " + places("c16", _c16) + "; " + SIZE + " (c1 is 80% as tall as c5); their heights are written under them and the bubbles stay higher than the head of c5",
        "removed": "nothing: the five places and the bubbles stay",
        "carries_over": ["anchor", "the five places", "the bubbles 0, 1, 2, 1, 0"],
        "moves_through": "nothing: each child fades into a numbered place; nobody walks or shuffles",
    },
    "idea_read": {
        "marks": {
            "mid": "BUBBLE-FILL: the pale bubble above c1 (120 cm, place 3) fills solid with 2.",
            "ends": "BUBBLE-FILL: the pale bubbles above c5 (150 cm, place 1) and c4 (145 cm, place 5) fill solid with 0.",
            "twos": "BUBBLE-FILL: the pale bubbles above c3 (140 cm, place 2) and c2 (135 cm, place 4) fill solid with 1.",
        },
        "on_screen": "5 children stand still, " + short("c16", _c16) + "; each child's neighbours light up in turn and the bubbles fill solid: c5 and c4 get 0, c3 and c2 get 1, c1 gets 2; the line reads 0, 1, 2, 1, 0 from left to right and matches the target; the answer 'Yes' is written into the anchor band",
        "removed": "nothing",
        "carries_over": ["anchor", "c5, c3, c1, c2 and c4 in places 1 to 5", "their heights", "the bubbles"],
    },
    "recap_check": {
        "on_screen": "the stage clears except the anchor and no children remain; the recap board shows 'a 0 means no taller neighbour' and 'check your heights child by child'",
        "removed": "all five children, the five places, heights and bubbles, and the working band clear (part boundary)",
    },
}

# ------------------------------------------------------------------ C2 only: one stale maths note (user's decision, 4 Dec 2026)
RULE_FIX = {
    "M1.S2.T2.C2.VID1": (
        "your turn: heights 132 cm, 127 cm, 141 cm in that order give 0, 2, 0 (132 has one neighbour 127, not taller; 127 has neighbours 132 and 141, both taller; 141 has one neighbour 127, not taller); never shown",
        "your turn: heights 138 cm, 120 cm, 125 cm in that order give 0, 2, 0 (138 has one neighbour 120, not taller; 120 has neighbours 138 and 125, both taller; 125 has one neighbour 120, not taller); never shown",
    ),
}
