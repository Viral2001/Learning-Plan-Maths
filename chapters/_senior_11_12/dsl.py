# -*- coding: utf-8 -*-
"""Authoring helpers for the Class 11 and 12 learning plans (NCERT_Maths_11-12_LP_Master_Prompt.md).

A chapter folder holds content/chapter.py (defines CHAPTER = chapter(...)) and one content/mN.py per
module (defines MODULE = module(...)). build.py turns them into the Phase 2 plan JSON and LP.md.
Every helper below is keyword based and fails loudly on a missing field. All maths is inline LaTeX
between single dollar signs; write strings as raw strings (r"...") so backslashes survive.
"""
from __future__ import annotations

STAGES = ("Hook", "Recall", "Explore", "Understand", "Formalise", "Derive and Prove", "Apply",
          "Practise", "Challenge", "Reflect")

BLOCK_KINDS = ("hook", "recall", "explore", "text", "definition", "property", "theorem", "proof",
               "derivation", "formula", "teaching_example", "note", "remark", "predict", "watch_for",
               "history", "summary", "checklist")

ROLES = ("hook", "recall", "explore", "understand", "formalise", "derive", "apply", "practise",
         "challenge", "reflect")

Q_KINDS = ("example", "exercise", "misc", "diag", "mcq", "ar", "case", "hots", "exit", "test")

BLOOM = ("Remember", "Understand", "Apply", "Analyse", "Evaluate", "Create")


def _need(owner, **kw):
    for key, value in kw.items():
        if value is None or (isinstance(value, (str, list, tuple, dict)) and len(value) == 0):
            raise ValueError("%s: field %r is required and must not be empty" % (owner, key))


def video(*, vid, title, concept, pages, objective, category, scenes, equations, examples, pauses,
          takeaway, minutes, post_check, summary):
    """The 13 fields of Section 4.
    vid: "C4-V01" (C<chapter number>-V<running number>)
    scenes: [(time "0:00-0:50", what is said, what is shown), ...]
    equations: [LaTeX or a short description of a diagram, ...]
    examples: ["Example 3", ...] or ["none: concept only"]
    pauses: [(time "2:10", question or task for the student, expected answer), ...]
    post_check: [(auto-gradable question, answer), ...]   2 or 3
    summary: 2 to 4 sentences saying what happens in the video (used as the media description)
    """
    _need("video %s" % vid, vid=vid, title=title, concept=concept, pages=pages, objective=objective,
          category=category, scenes=scenes, equations=equations, examples=examples, pauses=pauses,
          takeaway=takeaway, minutes=minutes, post_check=post_check, summary=summary)
    if not 2 <= len(post_check) <= 3:
        raise ValueError("video %s: post_check needs 2 or 3 questions" % vid)
    if minutes > 12:
        raise ValueError("video %s: never longer than 12 minutes" % vid)
    for s in scenes:
        if len(s) != 3:
            raise ValueError("video %s: each scene is (time, said, shown)" % vid)
    for p in pauses:
        if len(p) != 3:
            raise ValueError("video %s: each pause is (time, prompt, expected answer)" % vid)
    return dict(vid=vid, title=title, concept=concept, pages=pages, objective=objective,
                category=category, scenes=[list(s) for s in scenes], equations=list(equations),
                examples=list(examples), pauses=[list(p) for p in pauses], takeaway=takeaway,
                minutes=minutes, post_check=[list(p) for p in post_check], summary=summary)


def tool15(*, tid, title, concept, pages, objective, purpose, tool_type, stage, interface, actions,
         predict, notice, feedback, challenge, rules, accessibility, minutes):
    """The 15 fields of Section 5.
    tid: "C4-T01"
    purpose: "This tool makes ___ visible."
    stage: Explore / Understand / Apply / Practise / Challenge
    interface: [inputs, sliders, draggable objects, buttons, outputs ...]
    actions: [student steps in order]
    predict: [predict-then-check questions]
    notice: what the student should conclude
    feedback: [(a response, correct or wrong, the feedback or hint shown), ...]
    challenge: the extension task
    rules: [maths rules, formulas and edge cases the tool must handle]
    accessibility: mobile and accessibility notes
    """
    _need("tool %s" % tid, tid=tid, title=title, concept=concept, pages=pages, objective=objective,
          purpose=purpose, tool_type=tool_type, stage=stage, interface=interface, actions=actions,
          predict=predict, notice=notice, feedback=feedback, challenge=challenge, rules=rules,
          accessibility=accessibility, minutes=minutes)
    if not purpose.startswith("This tool makes "):
        raise ValueError("tool %s: purpose must read 'This tool makes ___ visible.'" % tid)
    for f in feedback:
        if len(f) != 2:
            raise ValueError("tool %s: each feedback entry is (response, feedback shown)" % tid)
    return dict(tid=tid, title=title, concept=concept, pages=pages, objective=objective,
                purpose=purpose, tool_type=tool_type, stage=stage, interface=list(interface),
                actions=list(actions), predict=list(predict), notice=notice,
                feedback=[list(f) for f in feedback], challenge=challenge, rules=list(rules),
                accessibility=accessibility, minutes=minutes)


TOOL_CATEGORIES = (
    "Cat. 1: Interactive Visualiser", "Cat. 2: Mathematical Construction Environment",
    "Cat. 3: Parameter Manipulation Tool", "Cat. 4: Graph Exploration Tool",
    "Cat. 5: Geometric Manipulation Tool", "Cat. 6: Step-by-Step Problem-Solving Environment",
    "Cat. 7: Mathematical Modelling Simulator", "Cat. 8: Experimentation & Discovery Playground",
    "Cat. 9: Pattern Exploration Tool", "Cat. 10: Proof Exploration Tool",
    "Cat. 11: Comparison & Analysis Tool", "Cat. 12: Interactive Laboratory",
    "Cat. 13: Game-Based Mathematical Challenge", "Cat. 14: Application-Based Problem Environment",
    "Cat. 15: Assessment & Reasoning Tool")
UI_PATTERNS = (
    "UI 1: Graph Exploration Interface", "UI 2: Geometry Construction Interface",
    "UI 3: Algebraic Manipulation Interface", "UI 4: Mathematical Modelling Interface",
    "UI 5: 3D Spatial Exploration Interface", "UI 6: Experimentation Playground",
    "UI 7: Challenge-Based Problem-Solving Interface")
TOOL_FLOWS = (
    "Observe -> Manipulate -> Discover -> Apply", "Predict -> Experiment -> Observe -> Explain",
    "Construct -> Test -> Compare -> Refine", "Explore -> Investigate -> Challenge",
    "Problem -> Interaction -> Mathematical Insight")
CHALLENGE_TIERS = ("Canonical", "Boundary or misconception", "Inverse or synthesis")
ICAP_VERBS = {"infer", "construct", "distinguish", "optimize", "predict", "test", "classify", "build", "generate",
              "transform", "compare", "decompose", "justify", "design", "locate", "determine", "discover", "identify",
              "diagnose", "explain", "derive", "estimate", "restore", "reconstruct", "sort", "match"}


def tool(*, tid, name, class_subject, chapter, reference, concept, category, ui_pattern, objective, experience,
         initial_screen, objects, representations, actions, behaviour, rules, visual_response, feedback, hints,
         flow, phases, challenge, completion, reset, constraints, minutes, also_used_on=()):
    """One interactive tool, written to the 21-field developer template of the user's Interactive Math Tool
    Design Framework (Deliverable 6). Nothing is built; this is the specification of a placeholder.

    tid            1  "M12-CH03-T01"  (M<class>-CH<chapter two digits>-T<tool two digits>, in order of appearance)
    name           2  student-facing title, 6 words or fewer, mature
    class_subject  3  "Class 12 Mathematics"
    chapter        4  "Chapter 3: Matrices"   (no NCERT / CBSE / textbook wording)
    reference      5  "sections 3.4.5 and 3.4.6, pages 50 to 61"
    concept        6  ONE core idea or one tightly coupled contrast pair
    category       7  one of TOOL_CATEGORIES
    ui_pattern     7  one of UI_PATTERNS
    objective      8  one observable outcome that starts with a constructive verb (infer, construct, test, ...)
    experience     9  2 or 3 sentences: the aha the student discovers through action
    initial_screen 10 exact default state on load: layout ratio, axis bounds, objects, visible labels
    objects        11 [(control name, kind, exact spec: min/max/step, default, snap)] every manipulable object
    representations 11 the linked registers shown at once, at most 3: ["entry grid", "product", "unit square"]
    actions        12 [concrete physical operations: drag, type, toggle, tap ...]
    behaviour      13 [exact numeric bounds, snap radii, domain limits, invalid input handling, touch rules]
    rules          14 [exact equations, edge cases (undefined, singular, zero), tolerances, state transitions]
    visual_response 15 [(student action, exact visual and symbolic update)]
    feedback       16 [(event, interpretive response)] for: parameter change, correct move, incorrect move, invalid
                      build, relationship reached; plus which feedback is immediate and which is delayed
    hints          16 (tier 1 visual spotlight, tier 2 conceptual nudge, tier 3 worked micro-step)
    flow           17 one of TOOL_FLOWS
    phases         17 [dict(name=, purpose=, prompt=<15 words or fewer>, controls=[names, at most 4], feedback=
                      "immediate" | "delayed")] e.g. Tab 1 Explore, Tab 2 Investigate, Tab 3 Challenge
    challenge      18 [(tier, task, acceptance logic)] tiers exactly: Canonical, Boundary or misconception,
                      Inverse or synthesis
    completion     19 the Mathematical Takeaway Card the tool builds from the student's final state, and exit actions
    reset          20 exact behaviour of Undo, Reset View, Reset Phase, New Case
    constraints    21 hard guardrails: contrast, KaTeX, controls cap, aspect ratio, touch targets, no animation > 250 ms
    minutes        suggested time on task
    also_used_on   names of other cards that send the student back to this tool (it is homed on one card)
    """
    owner = "tool %s" % tid
    _need(owner, tid=tid, name=name, class_subject=class_subject, chapter=chapter, reference=reference,
          concept=concept, category=category, ui_pattern=ui_pattern, objective=objective, experience=experience,
          initial_screen=initial_screen, objects=objects, representations=representations, actions=actions,
          behaviour=behaviour, rules=rules, visual_response=visual_response, feedback=feedback, hints=hints,
          flow=flow, phases=phases, challenge=challenge, completion=completion, reset=reset,
          constraints=constraints, minutes=minutes)
    import re as _re
    if not _re.match(r"^M(11|12)-CH\d\d-T\d\d$", tid):
        raise ValueError("%s: id must look like M12-CH03-T01" % owner)
    if len(name.split()) > 6:
        raise ValueError("%s: name must be 6 words or fewer" % owner)
    if category not in TOOL_CATEGORIES:
        raise ValueError("%s: category must be one of the 15 categories" % owner)
    if ui_pattern not in UI_PATTERNS:
        raise ValueError("%s: ui_pattern must be one of the 7 patterns" % owner)
    if flow not in TOOL_FLOWS:
        raise ValueError("%s: flow must be one of the 5 flows" % owner)
    if objective.split()[0].lower() not in ICAP_VERBS:
        raise ValueError("%s: objective must start with a constructive verb, got %r" % (owner, objective.split()[0]))
    if not 2 <= len(_re.findall(r"[.!?](?:\s|$)", experience)) <= 3:
        raise ValueError("%s: experience is 2 or 3 sentences" % owner)
    if len(representations) > 3:
        raise ValueError("%s: at most 3 linked representations at once" % owner)
    for o in objects:
        if len(o) != 3:
            raise ValueError("%s: each object is (name, kind, spec)" % owner)
    names = {o[0] for o in objects}
    for p in phases:
        if set(p) != {"name", "purpose", "prompt", "controls", "feedback"}:
            raise ValueError("%s: a phase has name, purpose, prompt, controls, feedback" % owner)
        if len(p["controls"]) > 4:
            raise ValueError("%s: phase %r shows more than 4 controls" % (owner, p["name"]))
        if set(p["controls"]) - names:
            raise ValueError("%s: phase %r uses controls that are not in objects: %s"
                             % (owner, p["name"], sorted(set(p["controls"]) - names)))
        if len(p["prompt"].split()) > 15:
            raise ValueError("%s: phase %r prompt is longer than 15 words" % (owner, p["name"]))
        if p["feedback"] not in ("immediate", "delayed"):
            raise ValueError("%s: phase feedback is immediate or delayed" % owner)
    if not any(p["feedback"] == "delayed" for p in phases):
        raise ValueError("%s: the challenge phase needs delayed (submit to test) feedback" % owner)
    if len(hints) != 3:
        raise ValueError("%s: exactly three hint tiers" % owner)
    if [c[0] for c in challenge] != list(CHALLENGE_TIERS) or any(len(c) != 3 for c in challenge):
        raise ValueError("%s: challenge is exactly %s, each (tier, task, acceptance)" % (owner, list(CHALLENGE_TIERS)))
    for f in feedback:
        if len(f) != 2:
            raise ValueError("%s: each feedback entry is (event, response)" % owner)
    for v in visual_response:
        if len(v) != 2:
            raise ValueError("%s: each visual response is (action, update)" % owner)
    text = " ".join(str(x) for x in (experience, initial_screen, objects, actions, behaviour, rules, visual_response,
                                     feedback, hints, phases, challenge, completion, reset, constraints))
    for bad in ("confetti", "leaderboard", "star rating", "high score", "mascot", "cartoon", "emoji", "reward"):
        if _re.search(r"\b%s" % bad, text, _re.I):
            raise ValueError("%s: no extrinsic game mechanics (%r)" % (owner, bad))
    return dict(tid=tid, name=name, class_subject=class_subject, chapter=chapter, reference=reference,
                concept=concept, category=category, ui_pattern=ui_pattern, objective=objective,
                experience=experience, initial_screen=initial_screen, objects=[list(o) for o in objects],
                representations=list(representations), actions=list(actions), behaviour=list(behaviour),
                rules=list(rules), visual_response=[list(v) for v in visual_response],
                feedback=[list(f) for f in feedback], hints=list(hints), flow=flow,
                phases=[dict(p, controls=list(p["controls"])) for p in phases],
                challenge=[list(c) for c in challenge], completion=completion, reset=reset,
                constraints=list(constraints) if isinstance(constraints, (list, tuple)) else [constraints],
                minutes=minutes, also_used_on=list(also_used_on))


def concept_image(*, title, description, spec, labels, context, alt, checks, composition="", must_not_show=()):
    """The concept image of one teaching card (a slot; nothing is drawn).
    title: short claim the picture makes, no figure numbers
    description: what the finished picture shows
    spec: exact drawing instructions someone could draw from without seeing it
    labels: EVERY piece of text visible in the picture, nothing else is allowed (plain text, no LaTeX;
            write a negative number with the minus sign U+2212)
    context: the mathematics behind the picture, recomputed (internal)
    alt: one sentence for a screen reader / the teacher
    checks: [facts the drawing must satisfy]
    """
    _need("concept image %s" % title, title=title, description=description, spec=spec, labels=labels,
          context=context, alt=alt, checks=checks)
    return dict(title=title, description=description, spec=spec, alt=alt, checks=list(checks),
                labels=list(labels), context=context, composition=composition,
                must_not_show=list(must_not_show))


def diagram(*, title, description, spec, alt, checks, must_not_show=(), labels=(), reason="",
            reason_codes=(), diagram_type=""):
    """A figure to be drawn later (nothing is drawn now). Add one only where a figure is really needed.
    title: short name, no figure numbers
    description: what the finished picture shows, every label and value
    spec: exact drawing instructions (coordinates, lines, labels, colours by role)
    alt: one sentence for a screen reader
    checks: [facts the drawing must satisfy]
    """
    _need("diagram %s" % title, title=title, description=description, spec=spec, alt=alt, checks=checks)
    return dict(title=title, description=description, spec=spec, alt=alt, checks=list(checks),
                must_not_show=list(must_not_show), labels=list(labels), reason=reason,
                reason_codes=list(reason_codes), diagram_type=diagram_type)


def concept(*, name, blocks, role, pages, key_terms=(), objective=None, bloom=None, videos=(), tool=None,
            diagrams=(), misconceptions=(), refs=()):
    """One teaching card.
    blocks: [(kind, text), ...] with kind in BLOCK_KINDS
    role: the progression stage this card serves (ROLES)
    objective/bloom: the learning objective of this card (leave out only for hook/recall/reflect cards)
    refs: inventory items this card teaches, e.g. ["Definition 1", "Theorem 2", "Note (p37)"]
    """
    _need("concept %s" % name, name=name, blocks=blocks, role=role, pages=pages)
    if role not in ROLES:
        raise ValueError("concept %s: role %r not in %s" % (name, role, ROLES))
    for b in blocks:
        if len(b) != 2 or b[0] not in BLOCK_KINDS:
            raise ValueError("concept %s: block must be (kind, text) with kind in %s, got %r"
                             % (name, BLOCK_KINDS, b[0]))
    if bool(objective) != bool(bloom):
        raise ValueError("concept %s: give objective and bloom together" % name)
    if bloom and bloom not in BLOOM:
        raise ValueError("concept %s: bloom %r not in %s" % (name, bloom, BLOOM))
    return dict(name=name, blocks=[list(b) for b in blocks], role=role, pages=pages,
                key_terms=list(key_terms), objective=objective, bloom=bloom, videos=list(videos),
                tool=tool, diagrams=list(diagrams), misconceptions=list(misconceptions), refs=list(refs))


def topic(*, name, sections, concepts, summary, kind="teaching", objective=None, key_terms=()):
    """kind: "framing" (the chapter opening only), "teaching" or "summary" (the closing summary sheet)."""
    _need("topic %s" % name, name=name, sections=sections, concepts=concepts, summary=summary)
    if kind not in ("framing", "teaching", "summary"):
        raise ValueError("topic %s: bad kind %r" % (name, kind))
    if kind == "teaching" and not objective:
        raise ValueError("topic %s: a teaching topic needs a topic objective" % name)
    return dict(type="topic", name=name, sections=list(sections), concepts=list(concepts),
                summary=summary, kind=kind, objective=objective, key_terms=list(key_terms))


def qtopic(*, group, qids, summary):
    """A "Questions: <group>" topic. Each qid becomes a question card and an answer card.
    group: "Example", "Exercise 4.1", "Miscellaneous Exercise", "Challenge on <short>",
           "Exit Check on <short>", "Starting Check", "Chapter Test"."""
    _need("qtopic %s" % group, group=group, qids=qids, summary=summary)
    return dict(type="qtopic", group=group, qids=list(qids), summary=summary)


def q(*, qid, kind, question, steps, answer, level, page=None, assign=None, hints=(), errors=(),
      video=None, q_diagram=None, s_diagram=None, verify=(), marking=(), competency=False):
    """One question with its full solution.
    qid: "eg3" | "ex4.1.q7" | "misc.q2" | "diag.q1" | "m2.mcq1" | "m2.ar" | "m2.case" | "m2.hots"
         | "m2.exit1" | "test.q4"
    question: the complete statement as printed (MCQ options on their own lines as "(A) ...")
    steps: [one working step per entry]; answer: the final result
    level: "easy" | "medium" | "hard"
    page: printed book page (book questions only)
    assign: "a" fully worked solution, "b" guided with hints, "c" independent (exercise and misc only)
    hints: [2 to 4 hints] required for assign "b"
    errors: [(common wrong response, feedback)] required for assign "b"
    video: leave out. Questions carry no solution video unless chapter(question_videos=True)
    verify: [python/sympy boolean expressions that prove the answer, see AUTHOR_GUIDE.md]
    marking: [(what earns the mark, marks)] required for kind "test"
    competency: True for case-based, source-based and applied items
    """
    _need("question %s" % qid, qid=qid, kind=kind, question=question, steps=steps, answer=answer, level=level)
    if kind not in Q_KINDS:
        raise ValueError("question %s: kind %r not in %s" % (qid, kind, Q_KINDS))
    if level not in ("easy", "medium", "hard"):
        raise ValueError("question %s: bad level %r" % (qid, level))
    if kind in ("example", "exercise", "misc") and page is None:
        raise ValueError("question %s: a book item needs its printed page" % qid)
    if kind in ("exercise", "misc"):
        if assign not in ("a", "b", "c"):
            raise ValueError("question %s: assign must be a, b or c" % qid)
    elif assign is not None:
        raise ValueError("question %s: only exercise and misc questions are assigned a/b/c" % qid)
    if assign == "b" and (len(hints) < 2 or not errors):
        raise ValueError("question %s: assign b needs 2+ hints and common errors" % qid)
    if kind == "test" and not marking:
        raise ValueError("question %s: a test item needs a marking scheme" % qid)
    for e in errors:
        if len(e) != 2:
            raise ValueError("question %s: each error is (wrong response, feedback)" % qid)
    for m in marking:
        if len(m) != 2:
            raise ValueError("question %s: each marking entry is (step, marks)" % qid)
    return dict(qid=qid, kind=kind, question=question, steps=list(steps), answer=answer, level=level,
                page=page, assign=assign, hints=list(hints), errors=[list(e) for e in errors],
                video=video, q_diagram=q_diagram, s_diagram=s_diagram, verify=list(verify),
                marking=[list(m) for m in marking], competency=competency)


def module(*, mid, title, short, sections, pages, summary, objectives, success, minutes, recall,
           progression, misconceptions, topics, questions, exit_reveals=(), revision=False, diagram_decisions=None):
    """recall: [(question, answer, source: "previous module" | an earlier chapter or class), ...] 2 to 4
    progression: {stage: (what happens, which video/tool/practice delivers it)} for all of STAGES
    misconceptions: ids from CHAPTER["misconceptions"] addressed here
    exit_reveals: [(exit qid, what a wrong answer reveals), ...]
    revision: True only for the final mixed-revision module
    """
    _need("module %s" % mid, mid=mid, title=title, short=short, sections=sections, pages=pages,
          summary=summary, objectives=objectives, success=success, minutes=minutes, recall=recall,
          progression=progression, misconceptions=misconceptions, topics=topics)   # a module may have no book questions
    missing = [s for s in STAGES if s not in progression]
    if missing:
        raise ValueError("module %s: progression misses %s" % (mid, missing))
    if not 2 <= len(recall) <= 4:
        raise ValueError("module %s: 2 to 4 recall questions" % mid)
    for r in recall:
        if len(r) != 3:
            raise ValueError("module %s: each recall entry is (question, answer, source)" % mid)
    return dict(mid=mid, title=title, short=short, sections=sections, pages=pages, summary=summary,
                objectives=list(objectives), success=list(success), minutes=minutes,
                recall=[list(r) for r in recall], progression=dict(progression),
                misconceptions=list(misconceptions), topics=list(topics), questions=list(questions),
                exit_reveals=[list(e) for e in exit_reveals], revision=revision,
                diagram_decisions=dict(diagram_decisions or {}))


def chapter(*, chapter_id, chapter_master_id, subject_ref_id, grade, number, name, textbook_url,
            book_pages, big_idea, why_it_matters, leads_to, inventory, deleted, prerequisites,
            misconceptions, spaced_review, summary_sheet, concept_map, unsure,
            book_errata=(), tool_rule="framework", question_videos=False):
    """inventory: {"sections": [(no, title, page)], "definitions": [..], "theorems": [..], "proofs": [..],
                   "other": [..], "examples": <count>, "exercises": {"4.1": 14, "misc": 14}}
    deleted: [(topic not covered, note)]
    prerequisites: [(skill, learnt in, used for)]
    misconceptions: [(id "MC1", wrong idea, counter-example, module id)]
    spaced_review: [("After 1 week", [qids]), ("After 3 weeks", [...]), ("After 6 weeks", [...])]
    summary_sheet: [one summary or formula line each]
    concept_map: [(from, relation, to)]
    unsure: [items the author is unsure of]
    book_errata: [(page, what the book prints, what is correct)]
    """
    if tool_rule not in ("framework", "per_module", "two_per_module"):
        raise ValueError("chapter: tool_rule is 'two_per_module' (master prompt v3), 'per_module' or 'framework'")
    _need("chapter", chapter_id=chapter_id, chapter_master_id=chapter_master_id,
          subject_ref_id=subject_ref_id, grade=grade, number=number, name=name,
          book_pages=book_pages, big_idea=big_idea,
          why_it_matters=why_it_matters, leads_to=leads_to, inventory=inventory,
          prerequisites=prerequisites, misconceptions=misconceptions,
          spaced_review=spaced_review, summary_sheet=summary_sheet, concept_map=concept_map)
    if len(misconceptions) < 5:
        raise ValueError("chapter: at least 5 misconceptions")
    return dict(question_videos=bool(question_videos), tool_rule=tool_rule, chapter_id=chapter_id, chapter_master_id=chapter_master_id,
                subject_ref_id=subject_ref_id, grade=grade, number=number, name=name,
                textbook_url=textbook_url, book_pages=book_pages, big_idea=big_idea,
                why_it_matters=why_it_matters, leads_to=leads_to, inventory=dict(inventory),
                deleted=[list(d) for d in deleted], prerequisites=[list(p) for p in prerequisites],
                misconceptions=[list(m) for m in misconceptions],
                spaced_review=[list(s) for s in spaced_review], summary_sheet=list(summary_sheet),
                concept_map=[list(c) for c in concept_map], unsure=list(unsure),
                book_errata=[list(e) for e in book_errata])
