# Class 6 Chapter 10: the new picture slots.

_FLOORS_UP = ["Space", "Sports", "Ice Cream", "Books", "Art Centre", "Food Court", "Welcome Hall"]
_FLOORS_DOWN = ["Toys", "Video Games", "Cinema", "Ghost House", "Dinosaur"]
_HUNDREDS = ["+1000", "+900", "+800", "+700", "+600", "+500", "+400", "+300", "+200", "+100", "0",
             "−100", "−200", "−300", "−400", "−500", "−600", "−700", "−800", "−900", "−1000"]
_TEN = ["−10", "−9", "−8", "−7", "−6", "−5", "−4", "−3", "−2", "−1", "0",
        "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]

FIGURES = {
    "number_ray": {
        "title": "The number ray from 0 to 10", "page": 1,
        "alt": "A horizontal number ray that starts at 0, has ticks at 0 to 10 and an arrowhead on the right.",
        "text": ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
        "draw": "One horizontal black line that starts at a vertical tick labelled 0 on the left and ends with a single arrowhead on the right. Eleven equally spaced ticks labelled 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 below the line. The line does not extend to the left of 0.",
        "checks": ["Eleven ticks, equally spaced, labelled 0 to 10", "An arrowhead on the right end only"],
        "avoid": ["anything to the left of 0", "negative numbers"],
    },
    "bela_building": {
        "title": "Bela's Building of Fun with its lift", "page": 2,
        "alt": "A tall building of shops with seven floors at and above the ground, five floors below the ground, and a lift strip with buttons along its right side.",
        "text": ["Bela's Building of Fun"] + _FLOORS_UP + _FLOORS_DOWN + ["+", "−"],
        "draw": "A tall building in front view with a sign on top reading Bela's Building of Fun. A thick horizontal ground line crosses it. On and above the ground line, from top to bottom, seven equal floors labelled " + ", ".join(_FLOORS_UP) + " (Welcome Hall sits just above the ground line and has the entrance door). Below the ground line, drawn inside the earth, five equal floors from top to bottom labelled " + ", ".join(_FLOORS_DOWN) + ". Along the right side, one narrow vertical lift shaft runs through all twelve floors, with a lift car carrying two buttons marked + and −. No floor numbers anywhere.",
        "checks": ["Seven floors on or above the ground line and five below", "Floor names in the given order",
                   "One lift shaft on the right with a + button and a − button"],
        "avoid": ["any floor number", "an arrow or label that points out the lift"],
    },
    "mine_levels": {
        "title": "A mine with levels above and below the ground", "page": 9,
        "alt": "A side view of a mine: a vertical mineshaft with a lift, tunnels above and below the ground at marked heights in metres, and a truck at ground level.",
        "text": ["+180 m", "+125 m", "+100 m", "+40 m", "0 m", "−50 m", "−80 m", "−125 m", "−175 m"],
        "draw": "A side view cut through a hill. A flat ground line with a small truck on it at the left. Above the ground line a rocky hill, below it earth. One vertical mineshaft runs from the top of the hill to the bottom, with a small lift cage inside it. Horizontal tunnels leave the shaft at these heights, each labelled: +180 m (top), +125 m, +100 m, +40 m, 0 m (level with the ground and the truck), −50 m, −80 m, −125 m, −175 m (bottom). The vertical positions are in proportion to the numbers.",
        "checks": ["Nine labelled levels in the given order", "0 m is exactly at ground level", "Four levels above 0 and four below"],
        "avoid": ["any extra level label"],
    },
    "infinite_lift": {
        "title": "The infinite lift from −1000 to +1000", "page": 10,
        "alt": "A vertical line with arrowheads at both ends, marked every hundred from −1000 at the bottom to +1000 at the top, with 0 in the middle.",
        "text": _HUNDREDS,
        "draw": "One vertical line with an arrowhead at the top and one at the bottom. Twenty-one equally spaced ticks. From top to bottom they are labelled " + ", ".join(_HUNDREDS) + ", with the labels to the left of the line.",
        "checks": ["Twenty-one ticks, equally spaced", "0 is the middle tick", "Positive labels above 0, negative labels below"],
        "avoid": ["a horizontal line", "a building around the line"],
    },
    "number_line_10": {
        "title": "The number line from −10 to 10", "page": 11,
        "alt": "A horizontal number line with arrowheads at both ends and ticks for every integer from −10 to 10.",
        "text": _TEN,
        "draw": "One horizontal line with an arrowhead at each end. Twenty-one equally spaced ticks labelled below the line, from left to right: " + ", ".join(_TEN) + ".",
        "checks": ["Twenty-one ticks, 0 in the middle", "Negative numbers to the left of 0"],
        "avoid": ["any dot, hop or highlight"],
    },
    "unmarked_line": {
        "title": "An unmarked number line", "page": 13,
        "alt": "A horizontal line with arrowheads at both ends and a single tick labelled 0.",
        "text": ["0"],
        "draw": "One long horizontal line with an arrowhead at each end and exactly one vertical tick at the middle, labelled 0 below it. Nothing else.",
        "checks": ["Exactly one tick, labelled 0"], "avoid": ["any other tick or number"],
    },
    "cross_section": {
        "title": "A geographical cross section", "page": 20,
        "alt": "A side view of land against a height scale from −1500 m to 1500 m with sea level at 0 and seven marked points A to G.",
        "text": ["Height (m)", "1500", "1000", "500", "0", "−500", "−1000", "−1500", "Sea level", "A", "B", "C", "D", "E", "F", "G"],
        "draw": "A rectangular chart with a vertical axis titled Height (m). Solid horizontal grid lines labelled 1500, 1000, 500, 0, −500, −1000, −1500, dotted lines every 100, and the words Sea level beside 0. One continuous land profile, shaded grey underneath, runs from left to right starting at 0: it rises to a peak at point A (1500), falls below 0 to a basin whose lowest point is B (−500), rises to a hill top C (300), falls to a deep basin whose lowest point is D (−1200), rises to a peak E (1200), falls to a shallow basin whose lowest point is F (−200) and rises to a small hill top G (100). The parts below 0 inside the three basins are shaded darker. Each point is a black dot with its letter.",
        "checks": ["A is the highest point and D the lowest", "A, C, E, G are above 0; B, D, F are below 0", "Heights read 1500, −500, 300, −1200, 1200, −200, 100"],
        "avoid": ["writing any height next to a point"],
    },
    "first_hollow_grid": {
        "title": "The first hollow integer grid", "page": 22,
        "alt": "A three by three grid with an empty centre, holding the numbers 4, −1, −3 on top, −3 and 1 in the middle row, and −1, −1, 2 at the bottom.",
        "text": ["4", "−1", "−3", "−3", "1", "−1", "−1", "2"],
        "draw": "A square grid of three rows and three columns. The eight outer cells have a light yellow fill; the centre cell is white and empty. Top row from left to right: 4, −1, −3. Middle row: −3, empty, 1. Bottom row: −1, −1, 2.",
        "checks": ["Each of the top row, bottom row, left column and right column adds to 0", "The centre cell is empty"],
        "avoid": ["writing any sum"],
    },
}
