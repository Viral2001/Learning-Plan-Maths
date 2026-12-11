# Class 8 Chapter 1, A Square and A Cube: NCERT word-for-word version (v49)

**Uploaded to staging on 11 December 2026 and active.** v48 is archived, unchanged. Read back from the server: identical to the file sent; all 115 media files load.

Built from the live staging v48. Source of truth: `textbooks/class8/hegp101.pdf` (chapter pages 1-18, NCERT's answers on pages 19-22).

## What changed

| | Live v48 | v49 |
|---|---|---|
| Question and answer pairs | 35 | 61 |
| Concepts | 113 | 165 |
| Videos / pictures / tools | 47 / 48 / 10 | 47 / 61 / 10 |

- Lesson text is NCERT's own wording. The added teaching steps, extra worked examples and recap points are removed.
- Questions are in book order, one concept for each question and one for each answer, in a Questions topic after each lesson. All nine questions of the first "Figure it Out" are together, and all five of the second.
- Successive Differences now comes after Cube Roots, and A Pinch of History before the second "Figure it Out", as in the book.
- All maths is in LaTeX.
- All 47 videos, 48 pictures and 10 tools of v48 are carried over, each on the same content. Videos and pictures use the same file links. One picture (the filled row of 1 to 17) moved from the lesson to its answer.

## IDs were renumbered

The upload server only accepts segment, topic and concept IDs numbered in reading order, so they all run 1, 2, 3 again. The old to new list is in the plan under `source_metadata.ncert_verbatim.renumbered_from` (new ID first).

- Nine of the ten tools report "finished" under an ID written inside their own file, so they were copied under their new IDs and uploaded (`Tools/`). v48's tool files were not touched.
- Anything saved earlier against an old concept ID (student progress, a tool's saved state, feedback) will not line up with the new IDs.

## Answers written by us (NCERT prints none): please review these 20

1. The factors of 36 ("Check if this is true")
2. The first 30 squares
3. What patterns do you notice (squares table)
4. Five numbers that are not squares
5. The next two squares ending in 1
6. Find more such patterns
7. Squares in each block of 100, and the largest square below 1000
8. Triangular numbers and square numbers
9. Are 1156 and 2800 perfect squares
10. Figure it Out Q9, the tiny squares (first set)
11. Cubes of side 1 cm in a cube of side 3 cm
12. Complete the table of cubes
13. Patterns in the table of cubes
14. Possible last digits of cubes
15. Cubes with 1, 2 and 3 digits
16. The next two taxicab numbers
17. Successive differences of cubes
18. Square Pairs: 1 to 17 in a row
19. Square Pairs: more than one way
20. Square Pairs: 1 to 32 in a circle

## Answers that are very short in NCERT

These questions ask the student to explain, but NCERT's answer is only the result, and that is what the plan now shows:

- Can a cube end with exactly two zeroes? Explain. NCERT: "No".
- Second "Figure it Out" Q3, true or false with reasons. NCERT: "False" for all five.
- Second "Figure it Out" Q5, which is greatest. NCERT: "(i) is the greatest".

## Printed mistakes in the book

Corrected, because the maths was wrong:

- Page 8 prints "202 = 400". Written as 20² = 400.
- Page 14 prints the cube root of 1000 as 3. Written as 10.

Left exactly as printed:

- Page 3: "Yes, there area in square units are" (should read "their areas").
- Page 9: "From the observation in point b" (means point (ii)).

The long dashes in the book are written as plain hyphens, because the platform does not allow them.

## New picture slots still to be drawn: 13

Inverted L pattern; triangular numbers; cubes of side 1 cm and 2 cm; successive differences of squares; the squares table; the blocks-of-100 table; cube of side 3; cube of side 4; the cubes table; the perfect cubes to find differences of; the row of 17 boxes; the circle of 32 boxes; the filled circle.

## Not changed

- Videos, existing pictures and tools. Some still use their own examples (for instance locker 12, or a square of side 6) that are not in NCERT.
- Topic summaries, learning objectives and tool descriptions.

## Files

- `content.py`: the NCERT text, questions, answers and picture descriptions.
- `build.py`: makes the plan from `source_v48.json` and `tools_v48/`.
- `cbse_eng_maths8_ch1.json`: the uploaded v49.
- `verify.py`: checks nothing is lost, links, question and answer pairing, and that every formula renders.
- `carry.py --http`: checks every video, picture and tool is carried over and loads.
