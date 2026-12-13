# Helper brief: put a Class 5 learning plan in the textbook's order

The user's complaint: in the plan, concepts are not in the textbook's order, and a textbook concept's questions are
scattered (one in one concept, another elsewhere). For each chapter you are given, work out the textbook's order and
write it as a spec file. A script then moves the cards. Nothing is reworded.

## Files (N = chapter number, NN = N with two digits)
- Book: `/root/maths-learning-plan/Learning-Plan-Maths/textbooks/class-5/eemm1NN.pdf`
- Book text: `/tmp/claude-1506/s/250977262205/scratchpad/book/eemm1NN.txt`. Columns and boxes scramble the order
  inside a page, so do not trust the text order within a page.
- Page pictures: `/tmp/claude-1506/s/250977262205/scratchpad/pages/chN_pPP.png` (PP = PDF page, two digits).
  Read them to settle order. Look at every page that carries questions.
- Plan outline: `/tmp/claude-1506/s/250977262205/scratchpad/outlines/chN.txt`. `## T5 name` is a topic,
  `C12` a card. A question topic lists only its question cards (each answer card is the next number and moves
  with it). `[coverage_id]` names the book question.
- Full plan, if you need a whole card: `/root/maths-learning-plan/Learning-Plan-Maths/chapters/maths5_chN/book_order/source_v*.json`

## Rules (the user's decisions, from Chapter 1)
1. Concept order follows the textbook: page by page, in reading order on the page.
2. A concept's questions sit with it: lesson topic, then its question topic(s), questions in the book's order.
3. A later or end-of-chapter exercise set stays where the book prints it. Do not move its questions back to the
   concept they practise.
4. A book question split over several cards keeps its cards, placed together in part order. Never merge text.
5. The plan's own teaching, tool and recap topics that the book does not have go just before the first questions
   they prepare for. Lesson topics move whole (never split). The opening topic stays first, the revision/summary last.
6. A worked example is a question card too and sits where the book prints it. If that needs a question topic to be
   split, use `copies`.
7. Change as little as you can: where the plan already matches the book, leave it alone. Do not regroup question
   topics that are already in the right order.

## Spec: `/root/maths-learning-plan/Learning-Plan-Maths/chapters/_class5_book_order/spec/chN.json`
```json
{"chapter": 1,
 "book": [["r.thousands", 1], ["r.tok_a", 3]],
 "modules": {"M1": ["T1", "T2"], "M2": ["T12"], "M3": ["T28", "T29", "NEW1"]},
 "cards": {"T9": [17, 22], "NEW1": [117, 119]},
 "copies": {"NEW1": "T28"},
 "module_summaries": {"M2": "full new summary text"},
 "notes": ["one line per move, with the reason"],
 "doubts": []}
```
- `book`: every question card's coverage_id once, in the order the textbook prints them, with the PDF page.
  Write it from the book first, then make the plan match it. Do not copy the plan's order.
- `modules`: every topic of the plan in its new order; same module ids as the plan, none left empty.
- `cards`: only for question topics whose cards change; question card numbers in new order. A topic whose cards all
  move away is left out of `modules`. Every question card must end up exactly once.
- `copies`: a second question topic made by splitting one (same name as the one it copies).
- `module_summaries`: only if a moved topic makes a module summary wrong; change as few words as possible.

Check with: `cd /root/maths-learning-plan/Learning-Plan-Maths/chapters/_class5_book_order && python3 -B engine.py check N`
until it prints OK. It checks completeness and that the plan's question order equals your `book` list.

## Limits
Write only your `spec/chN.json` files. Do not run `fetch`, `build`, `gate` or `upload`, and send nothing to any server.

## Your reply
Short and plain, per chapter:
- what moved (a few lines);
- book questions that have no question card (inside a lesson card, or missing), if you notice any;
- **doubts**: only real choices the user has to make, with page and card numbers. Say "none" if there are none.
  Also put them in the spec's `doubts`.
