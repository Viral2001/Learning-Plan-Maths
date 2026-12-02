# Developer note: screens show the internal grade id ("Grade 84"), not the class

Date: 2 December 2026. Found while uploading Class 11 and Class 12 chapters.

## Symptom

The content validator header for the Class 11 chapter *Complex Numbers and Quadratic Equations* read:

    Mathematics · Grade 84 · Unit 4

It should read **Grade 11**. The Class 12 chapter *Matrices* read **Grade 85**.

## What we observed

1. We uploaded both plans through `POST /agentapi/api/lp2/learning-plans/upload` with `"grade": 11` and `"grade": 12` in the plan JSON.
2. Reading the plan back (`GET /agentapi/api/lp2/learning-plans/chapter/<chapter_id>`) returned `"grade": 84` and `"grade": 85`.
3. `lp2_chapters.grade` held the same numbers (84 and 85), and so did `lp2_plan_blobs.raw_json->>'grade'`.
4. 84 and 85 are the `GradeId` of "Class 11" and "Class 12" in `gradeMaster`, and the `GradeId` of the chapters' subjects in `subjectMaster` (subjects 183 and 184). So the upload route appears to replace the grade we send with the subject's grade id. This is inferred from the behaviour; we did not read the server code.
5. The screen then prints `lp2_chapters.grade` (or the plan's `grade`) after the word "Grade".

## How wide it is

`lp2_chapters` has 1,293 chapters. **173 of them store a `gradeMaster` id that is not the class number**, for example:

| Stored `grade` | `gradeMaster` name | Chapters | Example |
|---|---|---|---|
| 79 | Class 4 | 18 | icse_eng_maths4_ch1 |
| 81 | Class 6 | 27 | gseb_guj_maths6_ch1 |
| 82 | class 6 (lower case) | 10 | icse_eng_maths6_ch1 |
| 84 | Class 11 | 23 | cbse_eng_acc11_ch1 |
| 85 | Class 12 | 2 | cbse_eng_bio12_ch1 |
| 86 / 88 | Class 8 | 21 / 13 | zydus_eng_bio8_ch1 / gseb_eng_sci8_ch1 |
| 87 | Class 7 | 14 | gseb_eng_eng7_ch1 |
| 89 | Class 9 | 12 | gseb_eng_sci9_ch1 |
| 91 | Class 3 | 14 | icse_eng_maths3_ch1 |
| 92 | Class 5 | 17 | icse_eng_maths5_ch1 |
| 67 / 68 | Class 6 / Class 7 | 1 / 1 | cbse_hin_sci6_ch10 / cbse_hin_sanskrit7_ch8 |

Older chapters (Classes 3 to 10) look right only because `gradeMaster` ids 3 to 10 happen to equal the class number. Every newer board or class combination shows the id.

`gradeMaster` is also not a clean list of classes: "Class 6" appears under ids 6, 35, 59, 67, 80, 81 and 82, and most other classes appear two to four times. So a stored id cannot be turned into a class by arithmetic. It has to be looked up by name.

## Proposed fix, best first

1. **Fix the display.** Build the label from the chapter's subject: `lp2_chapters.subject_ref_id` -> `subjectMaster.GradeId` -> `gradeMaster.GradeName`, and print the name ("Class 11"). Do not print `lp2_chapters.grade` or the plan JSON `grade`. This repairs all 173 chapters at once, needs no data change and survives every re-upload.
2. **Make the upload route say what it stores.** Either keep the `grade` the client sent, or store the class number taken from `GradeName`. Do not silently replace it with a master-table id. Document the choice.
3. **Only after 1 and 2**, if wanted, normalise the stored column. First check every screen, filter and report that reads `lp2_chapters.grade` as an id, because the column is currently used as one.

## Temporary workaround in place (so you know the data was touched)

On 30 November and again on 2 December we hand-edited two chapters in the database so the validator shows the class:

- `cbse_eng_maths11_ch4`: `lp2_chapters.grade` 84 -> 11, and `grade` inside the saved version 2 plan JSON.
- `cbse_eng_maths12_ch3`: 85 -> 12, same two places.

Things to know:

- **Every upload of either chapter resets the value to 84 or 85.** Someone must repeat the edit until fix 1 or 2 is live.
- `gradeMaster` has **no row with id 11 or 12**. Any screen that joins `lp2_chapters.grade` to `gradeMaster.GradeId` will show a blank for these two chapters. `lp2_chapters` has no foreign key on `grade`, so the database accepted the value.
- The edit also fires the `trg_bump_lp_content_version` trigger (it only bumps the content-version counter).
- Undo files: `_db_fixes/2026-11-30_grade_maths11_ch4_before.json`, `_db_fixes/2026-11-30_grade_maths12_ch3_before.json` and `_db_fixes/2026-12-02_grade_after_tools_overwrite_before.json`.

## Acceptance test

1. Upload a plan for a chapter whose subject has `GradeId` 84, with `"grade": 11` in the JSON.
2. The validator header and the chapter list must read "Class 11" (or "Grade 11"), before and after a second upload.
3. Spot-check one chapter from each row of the table above, including the lower-case "class 6" row (82).
4. Open the educator chapter-assignment screens for a Class 11 or 12 chapter and confirm nothing disappears from a filter.

## What we did not check

- The server code of the upload route and the validator screen.
- Other screens that may filter or group chapters by `lp2_chapters.grade`.
- Whether production data has the same shape (everything above was read from the staging and beta database).

## Queries used

```sql
-- stored grade against the class name it points to
SELECT c.grade, g."GradeName", count(*)
FROM lp2_chapters c LEFT JOIN "gradeMaster" g ON g."GradeId" = c.grade
GROUP BY 1, 2 ORDER BY 1;

-- the correct label for a chapter
SELECT c.chapter_id, g."GradeName"
FROM lp2_chapters c
JOIN "subjectMaster" s ON s."SubjectId" = c.subject_ref_id
JOIN "gradeMaster"  g ON g."GradeId"   = s."GradeId";
```
