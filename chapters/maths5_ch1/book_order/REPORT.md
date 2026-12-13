# Class 5 Ch 1 put in textbook order (12 Dec 2026)

`cbse_eng_maths5_ch1_v30` is active on staging. v29 (order only) and v28 (before) are archived. Not on production.

## What moved
- Let Us Do Q1 (patterns) now comes before Q2 (number names).
- Q2 (read and write halves) is one topic, not two.
- The book's last Let Us Do (pages 13-15) is one topic, Q1 to Q11, after Pastime Mathematics.
- The Expanded Form lesson sits just before that set, the only place its questions are.
- Mira's worked example now sits between the pebbles question and "Let us explore".

## Carried over
133 of 133 cards, 73 videos, 51 pictures, 8 tools. No question, answer or lesson text reworded.

## Changed besides order
- Concept, topic and objective numbers (the server accepts only 1, 2, 3 in reading order).
- 24 question numbers in the two joined topics.
- One phrase moved between the M2 and M3 module summaries.
- Five tools copied under new ids; old files untouched.

## Checks
- `verify.py --http`: 0 problems, 140 of 140 files reachable.
- Staging read back: same as the uploaded file.
- Pre-upload check skipped (user's OK): 332 failures, the same 332 as v28.

## Left as found
- Chapter Revision card still lists the ideas in the old order.
- The three school blanks on page 10 are inside a lesson card, not a question card.
- Media file names keep the old numbers. A remade picture or video must not be saved under the new card number
  in the same folder, or it overwrites another card's file.

## v30: "[Image: ...]" lines
User's rule: the line stays only where the question has both its question picture and its solution picture.
48 lines removed from 24 answers, 10 kept (C38, C40, C128, C130, C132). Nothing else changed. The check was
skipped again (the same 332 failures, none new). Script: `image_lines.py`.

## Files
`source_v28.json`, `tools_v28/` (before), `build.py`, `verify.py`, `cbse_eng_maths5_ch1.json` (uploaded).
