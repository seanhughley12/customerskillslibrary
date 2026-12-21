# Work Instruction Assistant — quick start

*It never invents a step; safety-critical steps are quoted word for word with "follow the controlled document".

**When to use it:** when someone asks "how do I…?", when an instruction or drawing changes, or when new starters need checking on a procedure.

## Try it

1. "Run Work Instruction Assistant on the sample." *(a fictional welding instruction, drawing, PPE matrix and floor questions — no files needed)*
2. "Turn this SOP into a one-page work instruction and tell me what's missing." *(attach the SOP; add the drawing, spec or PPE matrix if you have them)*
3. Voice-style: "How do I reset the labeller safely, according to our procedure?"

## What to give it

| Level | Give it | You get |
| --- | --- | --- |
| 1 Start now | Paste the instruction text, or type the steps you use | The answer, check or card from your text; typed steps are marked "not a controlled document" |
| 2 Bring your work | The SOP or work instruction (Word or PDF); optional drawing or spec, PPE matrix, previous revision, defect history, question log | Quotes with step numbers and revision, values checked against your drawings, PPE checked row by row against your matrix |
| 3 Connected (optional) | Nothing extra, if Copilot can reach the controlled documents in SharePoint or OneDrive | The same, from the files where they live, with the file named |

## What you get back

Depending on what you ask: a **lookup** (steps quoted, what to stop and ask about); a **gap check** (gaps ranked 🔴 Stop · 🟠 Fix · 🟢 Improve, with evidence and what the owner must specify); a **quick-reference card** (every step, open issues marked, a coverage line); a **competency check** (quoted answers, must-pass safety questions); or a **revision compare**. A document with no specific request gets the full review. Every answer opens with a two-sentence bottom line and closes with data readiness and three next best actions.

## What this does that a prompt can't

- **Never fills gaps from general knowledge.** Missing values, times, PPE and reaction plans read "Not stated" with the role to ask.
- **Safety-critical steps stay word for word,** chosen by a written test, everywhere they are given as instructions.
- **A fixed 13-code gap sweep** with severity rules and a stated sort order, including PPE subtracted row by row from your matrix.
- **Checks the evidence first:** review dates, reference revisions, revision-history claims and values that disagree across documents.
- **Never picks between two controlled documents** — it shows both and routes them to the owners; for PPE it never advises less than any document requires.
- **A card that provably covers every step,** with a coverage line that must tie.

## What you can do next

Every answer ends with three **Next best actions** (buttons or paste them):

- **Turn it into work:** "Draft the change request to the process engineer for 2 stop items", "Turn the quick card into a one-page Word document".
- **Go deeper:** "Build a competency check from this SOP", "Show only the safety-critical steps".
- **Several at once:** "Build the floor pack: Word quick card + Teams post + briefing script".

Everything is a draft marked "Needs your OK". Cards are released through your own document control; nothing is sent or posted for you.

## Scheduling

This skill runs on demand. Questions, revisions and releases are events, not a daily routine, so it has no scheduled mode. Run it when an instruction is written, revised or questioned.

## Limits

- Not a document control system: it does not approve, release or change your controlled documents, and its card is not the controlled document.
- Works only from what you give it or Copilot can already see; without a PPE matrix or drawings it cannot name missing PPE or outdated values.
- It does not assess people: a trainer asks the competency questions, marks them and records the result.
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence (not available in tenants using Information Barriers). Install: Copilot → Plugins → Add → Upload the ZIP.
