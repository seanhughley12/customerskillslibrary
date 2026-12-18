# IT Incident Commander — quick start

**What it does:** turns bridge chat, alerts, recent changes and notes from a major IT incident into one picture: a timeline on one clock, impact, Sev1–Sev3 severity, ranked hypotheses, the suspect change, the decision needed now (roll back or fix forward, "Needs your OK"), owned actions and the updates that are due. Nothing is sent, posted or changed.

**When to use it:** while running a bridge, at each update interval, at handover, and after mitigation for the post-incident review.

## Try it

1. "Run incident command on the sample." *(a fictional Relecloud payment outage, no files needed)*
2. "Draft the 30-minute exec update for the payment outage."
3. Voice-style: "Tell me what we know, what we don't, and what we decide next on this outage."

## What to give it

| Level | Give it | You get |
|---|---|---|
| 1 Start now | A few sentences: what is failing, since when, who is affected, any recent change | Severity, a decision framing, actions and three update drafts; gaps marked "Not stated" |
| 2 Bring your work | Pasted bridge chat or transcript, alert export, change log, ticket export | The full picture, cited, with times converted to one zone and claims checked |
| 3 Connected (optional) | Nothing extra, if Copilot can see your Teams bridge channel, alert mail or exports in OneDrive or SharePoint | The same, from live content |

Say which time zone each file uses if the headers don't.

## What you get back

A bottom line and a metric strip, then: decision needed now · impact and severity · hypotheses · timeline · actions and roles · three update drafts · review starter · next best actions.

## What this does that a prompt can't

- **One clock:** every time is converted before comparing; wrong "that was hours ago" claims are flagged.
- **Fixed severity matrix and cadence:** impact × urgency; due and overdue times per audience.
- **Scored hypotheses:** the first theory raised is tested, not trusted.
- **Change rules:** a suspect-change window and a collision check.
- **A real decision:** four rollback criteria, a decision owner, time waited, a fallback.
- **No dropped actions:** "someone should…" becomes a flagged unowned action.

## What you can do next

Every answer ends with three **Next best actions** (buttons or paste them):

- **Turn it into work:** "Post the bridge update to the incident channel", "Draft the exec update email".
- **Go deeper:** "What if the rollback doesn't clear the errors?"
- **Several at once:** "Build the post-incident pack: PIR doc + timeline workbook + review invite".

Everything is a draft; you confirm any post or send yourself.

## Put it on a schedule

Ready-to-paste task texts:

- **During an active incident (every 30–60 minutes):** "Run IT Incident Commander in scheduled mode: active-incident update for INC-12345. Use the Teams channel 'INC-12345 bridge' and the newest alert export in OneDrive > Incidents > INC-12345. Tell me what changed since the last run and what needs a decision."
- **Open-incident digest, weekdays 08:00:** "Run IT Incident Commander in scheduled mode: open-incident digest. Use the newest incident and change exports in SharePoint > IT Operations > Daily exports. Flag overdue updates, unowned actions and today's change collisions."

Steps: run the prompt once in Copilot Chat → hover over it and select **Schedule this** → choose when and how often → **Save**. Results appear in your Chats list; manage them from the **Task** icon → **Scheduled** tab. If 30–60 minute repeats aren't offered, use **Run now** during the incident; pause the task once it's resolved.

Needs a Microsoft Copilot license; up to 10 active and 50 total schedules per person; web and desktop only for now. **Whether a scheduled task uses an installed skill is not yet documented; test T-S1 checks it.** An unreadable or stale source gives a three-line notice, never made-up results.

## Limits

- Works only from what you give it or Copilot can already see; it never runs, holds or rolls back changes.
- No security forensics and no breach, regulator or customer notifications — those go to security, compliance and legal.
- Requires Microsoft Copilot (Premium); not in Copilot Chat (Basic) or tenants using Information Barriers.
