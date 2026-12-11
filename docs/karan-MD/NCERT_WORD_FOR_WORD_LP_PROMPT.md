# NCERT Word-for-Word Learning Plan Update

Use this to bring a live maths learning plan into line with its NCERT chapter. Part 1 is the prompt. Part 2 records the decisions that apply it; where the two differ, Part 2 wins.

---

## Part 1: The prompt

Update and validate the complete Learning Plan (LP) by following the NCERT textbook strictly.

The provided NCERT chapter must be treated as the only source of truth. The entire LP must follow NCERT word-to-word, without missing any concept, explanation, example, activity, question or answer.

Follow these instructions carefully.

### NCERT content and concepts

- Every concept's content must follow the exact wording of NCERT.
- Do not paraphrase, simplify, summarise, rewrite or add your own explanations.
- Cover every concept from the complete NCERT chapter in the correct sequence.
- Do not miss any heading, subheading, definition, explanation, example or activity.
- Compare the entire existing LP against NCERT and identify anything missing, incomplete, incorrect or different.
- Correct existing content wherever required and add only what is missing.
- Do not introduce any extra content, examples, stories, names or information that is not present in NCERT.

### Separate topic for NCERT questions

- All questions provided in NCERT must be organised under a separate topic named "Questions".
- Each question must have its own separate concept.
- The answer to each question must also have its own separate concept, distinct from the question concept.
- Keep the original NCERT question and answer wording exactly as given in the textbook.
- Do not combine multiple questions or their answers into a single concept.
- Do not mix questions and answers with the regular concept explanations.
- Maintain the original order of questions as they appear in NCERT.

### Mathematical notation

- All mathematical expressions, equations, symbols, fractions, powers, variables and calculations must use proper LaTeX formatting.
- Do not leave mathematical expressions as unformatted plain text.
- Ensure the LaTeX is valid and renders correctly on the frontend.
- Preserve the exact mathematical meaning and values given in NCERT.

### Diagrams and figures

- Carefully read every question and its answer to determine whether a diagram, figure, graph, table or mathematical illustration is required.
- Check whether the required diagram is already present.
- Wherever a diagram is necessary but missing, add it to the appropriate question or answer concept.
- Do not assume a diagram is unnecessary just because the question does not explicitly say "draw a diagram". Use the context of the question and answer to decide.
- Ensure all diagrams are accurate, relevant and consistent with the NCERT question or answer.
- Preserve correct existing diagrams and their labels. Do not add unnecessary decorative visuals.

### Preserve the existing LP structure

- Work on the complete LP, not just selected concepts or sections.
- Preserve all existing IDs, schema, metadata, media references and correct structural elements.
- Do not rename or delete existing concepts unnecessarily.
- Add new concepts only where required to ensure complete NCERT coverage and the separate question-answer structure.
- Do not modify anything that is already correct and compliant.

### Complete validation before finalising

- Cross-check every concept against the NCERT chapter, from beginning to end.
- Verify that no NCERT content or question has been missed.
- Verify that every question and answer is in its own separate concept under the "Questions" topic.
- Verify the exact NCERT wording of all questions and answers.
- Check all mathematical expressions for correct LaTeX formatting.
- Check every question and answer for missing diagrams or figures.
- Ensure there is no additional or self-generated content outside NCERT.

The objective is to make the entire Learning Plan a complete and accurate representation of the NCERT chapter, following the textbook word-to-word. Do not just review and report issues. Make the necessary corrections and additions throughout the complete LP, while preserving everything that is already correct.

---

## Part 2: How it is applied (decided 11 December 2026)

### Start point and upload

- Start from the **live (active) latest plan** on staging, never from a local copy. Use only what is live: media that exists only in a draft or archived version is not pulled in.
- Upload the result as a **new version in the V2 flow**, active.
- For a whole class range, go chapter by chapter and upload each one as soon as it passes every check.

### Media

- **Every video, image and tool in the live plan stays**, attached to the same content. This is the first rule: nothing is dropped or replaced.

### IDs

- Renumber when needed. The upload server only accepts segment, topic and concept IDs numbered 1, 2, 3 in reading order, so inserting or moving a concept forces a renumber.
- A tool reports "finished" using the ID written inside its own file. A renumbered tool therefore gets a copy of its two files under the new ID. The old files are never overwritten.

### Questions

- Keep a "Questions: ..." topic **right after each lesson topic**, with its questions in textbook order. Not one single topic at the end.
- **Everything the book asks counts**, including open discussion prompts and hands-on activities ("Math Talk", "Try This", "fold a paper and see"). Each gets its own question concept and answer concept.

### Text

- **NCERT words only.** Remove the added teaching steps, extra worked examples, recap points and self-written explanations.
- Where NCERT prints an answer (in the chapter text or in its answer pages), the answer concept shows NCERT's answer and nothing else.
- This holds even when NCERT's "answer" is only a note, such as "Teacher student discussion is required" or "Refer Table 2, page 4": keep NCERT's words.
- Where NCERT prints **no answer**, write it **step by step in LaTeX**. If the old plan already solved the same question in different words, reuse that working. This includes the Part 2 books of Class 7 and 8, whose PDFs have no answer pages.
- A concept that matches no passage in the book (for example "Practice: ..." holding a tool) gets the **related NCERT lines**, often from the chapter's Summary. Its tool or video stays.
- Use LaTeX in questions as well as answers.

### Pictures

- Keep existing diagrams that are correct.
- Where a diagram is missing, add a **placeholder** with an exact description. Do not draw it as part of this task.

### Platform rules the plan must meet

- No long dashes (— or –): write a plain hyphen. Only the dash changes, never a word.
- The images of a concept are numbered IMG1, IMG2 ... in order.
- Every `{{DIAGRAM:<id>}}` token has a picture node, and every diagram node has its token.

### Printed mistakes in the textbook

- Where the book prints wrong maths, write the correct value and note it in the chapter's report. Leave other printed slips as they are, and note them.

### Worked example

Class 8 Chapter 1 was done this way (live version v49): `chapters/maths8_ch1/ncert_verbatim/`.
