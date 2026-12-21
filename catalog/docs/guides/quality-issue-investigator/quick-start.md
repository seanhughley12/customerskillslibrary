# Quality Issue Investigator — Quick start

**What it does:** the first response when someone finds a bad part. From a sentence or a few files it gives you a phone-sized card: severity from fixed rules, what to do now (an eight-step containment checklist), how much product is suspect and how much is still to find, who to call by what time, whether the defect has happened before, two or three quick checks, and a hand-off draft for the quality engineer.

**Use it for:** a defect just found at a station, an incoming check, final inspection or in finished goods; "has this happened before?"; a containment update; the hand-off note — for shift supervisors, line leads and quality technicians.
**Not for:** 8D reports, SPC, capability or root-cause studies (Production Quality Investigator, Root Cause Investigator); deciding to sort, rework, scrap or release product; customer notification; injuries or near misses.

## Try it

1. **Sample:** "What should I do right now about this quality issue? Use the sample."
2. **Voice-style:** "We found cracked housings on line 2 — about one in ten at packing, last good check was at noon, line's still running. Help me contain and escalate."
3. **Your data:** upload your defect log, the patrol-check records and the hourly counts, describe the defect and ask "Has this happened before, and how much do I need to hold?"

## What to provide

| Level | Give it | You get |
| --- | --- | --- |
| 1 — Start now | What was found, where, roughly how many, when the last good check was, whether the line is running — typed or spoken | The full card; gaps marked "Not stated" and turned into checks; default call times |
| 2 — Bring your work | Defect log (CSV, XLSX), check records with which cavities or stations each check covered, hourly production counts, your escalation matrix | Exact window, suspect count and tie; the repeat check with log IDs; your own call times |
| 3 — Connect (optional) | A defect-log list or folder in SharePoint or OneDrive, or an enabled quality-system connector | The same, without uploading |

Messy column names ("Cav", "Qty Rej", "Line/Press", "Action Status") are recognised.

## What you get back

A two-sentence bottom line, a five-cell strip (Severity · Suspect · Held · To locate · Repeat), then: Do now (C1–C8), Who to call, What we know (with claims tested), Has it happened before?, Quick checks and the hand-off draft — under 900 words, actions first.

## What you can do next

Each card ends with three clickable **next best actions**, for example:

- **Build the HSG-2210 containment pack: hold tracker + Teams notice + shipping email** (after the sample)
- **Turn this into a D1–D3 containment sheet in Word**
- **Show every short shot on Press 7 in the last 90 days** (after the sample)

Everything is a draft; nothing is sent, posted, held or released unless you confirm it.

## What this does that a prompt can't

- **Severity from written rules**, never lowered: special or safety characteristics, escapes, function defects, staged product, a 2% rate, repeats and a running line each have a rule.
- **A defensible suspect window:** it starts at the last passed check that covered the affected cavity or station, and a tie line shows suspect − held = still to locate.
- **A real repeat check:** spelling variants grouped, duplicates removed, Exact vs Related matches, "previous fix did not hold" and a rule for when an 8D is needed.
- **Claims tested:** "only station 4", "just cosmetic", "the first-off was fine" are checked against your records.
- **Scored quick checks** from changes, the stream pattern and history — never a guessed root cause.
- **Exact numbers** from a bundled script, or the same result by hand.

## Scheduling

This skill has no scheduled mode: it runs when a defect is found. For a weekly look at defect trends, use Production Quality Investigator.

## Limits

- Results depend on what the finder reports and what your log records; the card says what it assumed.
- It never decides disposition, release, restart or customer notification — it names who does and drafts the ask.
- Works in Microsoft 365 Copilot Chat; needs a Microsoft 365 Copilot licence. Not available in tenants with Information Barriers.
