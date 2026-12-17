# Brief: independent check of new solutions before they are uploaded

Another writer has written step-by-step solutions for Class 6-8 maths questions. Students will read them.
Find what is wrong. You did not write them: do not assume they are right.

Folder (E): `/data/maths-learning-plan/Learning-Plan-Maths/chapters/_detailed_solutions`

For each chapter key you were given:

1. Read `/dev/shm/detsol/<key>/questions.txt` (question, current answer, pictures, video narration).
2. For each question, **work out the answer yourself first**, from the question and its figure (open the picture
   files; textbook pages are `/dev/shm/detsol/<key>/pNN.png`, text layer `book.txt`). Compute numbers with python.
3. Then run `cd E && python3 -B detsol.py show <key>` and compare.

Report a problem only when it is one of these:
- a wrong value, wrong final answer, or a final answer that does not match the steps
- a wrong reason, a step that does not follow, or a skipped calculation a student needs
- a sub-part or a part of the question left unanswered
- a figure read wrongly, or a value taken from a figure that the figure does not show
- the solution disagrees with the answer picture when the picture is right
- a method the student has not learnt by that chapter
- the question was misunderstood, or a more natural reading of it gives another answer
- wording a Class 6-8 student could not follow

Do not report style preferences or length. **Do not edit any file**, do not upload, no git commands, never read
`.env` or key files. Temporary files go in `/dev/shm/detsol/<key>/`.

Final message: for each chapter `CHAPTER <key>: CLEAN` or a numbered list of problems, each with the answer
concept id, the step, what is wrong, and the correct value or wording. Say how sure you are when it is a matter
of reading a figure.
