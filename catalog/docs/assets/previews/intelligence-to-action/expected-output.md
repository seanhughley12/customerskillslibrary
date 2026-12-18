**Synthetic sample data — fictional companies**

*Fabrikam × Contoso — Line-quality pilot steering meeting · Tue 15 Dec 2026 · transcript (50 min) + email thread (16 Dec) · sample mode, as of Thu 17 Dec 2026 · next meeting Fri 18 Dec, 11:00*

**Bottom line:** The 5 Jan start for Lines 2 and 5 can't happen: Ken's review starts after 4 Jan and gates a firewall change that waits for 12 Jan. The bigger prize, a four-plant program worth roughly $0.8M–$2.0M a year, needs a case in the FY27 submission by 29 Jan, so use Friday to re-plan the start and get a finance owner named.

| Commitments | Open issues | Decisions | Days to next meeting |
|---|---|---|---|
| 10 · 8 at risk (2 🔴) | 9 | 3 made · 2 deferred | 1 |

Since the meeting: **1 resolved** (C1) · **2 worse** (C2, C10) · 0 new.

### 1 What we committed to

| # | Commitment | Owner | Due | Status | Evidence |
|---|---|---|---|---|---|
| C1 | Architecture + data flow to Ken | Ava | Thu 17 Dec | 🟢 Done — sent 16 Dec | Ava 00:21:10; email 16 Dec 14:05 |
| C2 | Security review | Ken | "End of next week" — ambiguous | 🔴 At risk — starts after 4 Jan | Ken 00:21:30; email 16 Dec 16:40 |
| C3 | Label a week of Line 5 warm-ups | Not stated (Contoso) | Not stated | 🟠 At risk — "we'll ask" | Ava 00:24:05 |
| C4 | Confirm on-premises option | Ava | Not stated | 🟠 At risk — "let me check" | Ava 00:24:45 |
| C5 | Supervisor training, Lines 2 and 5 | Marco | Fri 8 Jan | 🟢 On track — timed to a 5 Jan start | Marco 00:26:10 |
| C6 | Name a floor stand-in for Luis's leave | Luis | Not stated | 🟠 At risk — "let me think" | Luis 00:28:18 |
| C7 | One-page ROI for Dana (yours) | Sam | Before Fri (requested) | 🔴 At risk — soft; due tomorrow | Sam 00:34:30; Dana 00:34:50 |
| C8 | Bring finance into the business case | Not stated | Not stated | 🟠 At risk — "we should…", no owner | Marco 00:36:00 |
| C9 | Q3–Q4 scrap data by line | Luis | Not stated | 🟠 At risk — leave 5–16 Jan | Luis 00:36:20 |
| C10 | MSA redlines | Priya | Conflict: "by the 19th" vs "week of 4 Jan" | 🟠 At risk — later email used | Priya 00:37:10; email 16 Dec 17:55 |

Also agreed: sort out firewall sequencing (Sam 00:23:20) · respond to the Plant 3 offer (Sam 00:32:54) · exit terms per model (Sam 00:44:42).

### 2 What's still open

| Issue | Why it matters | What closes it |
|---|---|---|
| 5 Jan start vs 12 Jan firewall window; Ken out 24 Dec–2 Jan | No data path on 5 Jan (Ken 00:22:45) | Ken's cut-off; new date |
| Luis away 5–16 Jan, no stand-in | Champion absent at go-live (Luis 00:27:35) | A named stand-in (C6) |
| Who signs off the ROI — unanswered | "Probably finance, let me think" (Dana 00:35:30) | Dana names one |
| On-premises — unanswered | Changes Ken's review (Ken 00:24:30) | Ava's answer (C4) |
| Board date unanswered; what "good" looks like — **Never asked** | CFO wants a February story (Dana 00:30:52, 00:46:08) | Ask Dana |
| Downtime value — parked | −22% unpriced; no cost per hour (Dana 00:08:30) | Cost per hour + baseline hours |
| Plants 3–4 — deferred | Needs "numbers I can take to the CFO" (Dana 00:30:20) | ROI page, finance-built case |
| Commercial model — deferred | Per-site could cap scope (Priya 00:33:00) | Exit-terms options |
| Free 90-day pilot offered at Plant 3 | A risk, and proof of the need (Priya 00:31:40) | Plant 3's decider, date |

```
Wed 16 Dec    Architecture sent to Ken                  ✓
Fri 18 Dec    Follow-up with Dana                       ◀ next meeting
23 Dec–4 Jan  Plant shut; Ken out 24 Dec–2 Jan
Mon  4 Jan    Review can start (Ken, email)
Tue  5 Jan    Planned go-live, Lines 2 and 5            ✗ no data path
Fri  8 Jan    Training; Luis on leave 5–16 Jan
Tue 12 Jan    Firewall window, after review sign-off    → earliest go-live
Fri 29 Jan    FY27 submissions close
```

**Critical path:** at least a 7-day gap (5 → 12 Jan); 12 Jan holds only if Ken signs off in early January. Knock-on: 8 Jan training would precede live data. **Proposed:** go-live Tue 12 Jan; training week of 18 Jan, when Luis is back.

### 3 The bigger opportunity

- **Plant 2 scrap (Hypothesis, Medium).** Units: Plant 2, all lines. 2,400,000 × 0.7 pts × $11.50 = **$193.2K/yr** demonstrated; 2,400,000 × 1.8 pts × $11.50 = **$496.8K/yr** at target. No midpoint (two anchors) (Luis 00:02:19, 00:07:40; Ava 00:03:40).
- **Four-plant program (Hypothesis, Low–Medium).** Units: all four plants, the prize Dana describes (00:29:05). ×4 = $772,800–$1,987,200 → **$0.8M–$2.0M/yr**; Plants 3–4 alone (the deferred decision): 2 × = $386,400–$993,600. Assumes similar volume and scrap: a floor for Plants 3–4 ("a bit bigger"), a ceiling for Plant 1. *Test:* volumes and scrap by plant.
- **Downtime, the unpriced lever (Hypothesis).** −22% on Line 4 (Ava 00:03:40). *Ask Friday:* "What does an hour of unplanned downtime cost, and how many hours did Line 4 lose before the pilot?"

### 4 Assumptions to challenge

- **"Line 4's gain will repeat."** Six weeks, one line; Lines 2 and 5 differ (Luis 00:03:06). *Test:* Luis's data by line.
- **"Dana can approve Plants 3–4."** Finance decides; plant managers "can block it" (Luis 00:43:40). *Test:* name the decider.

### 5 Readiness tracker for Fri 18 Dec, 11:00

| # | Pri | Item | Owner | By | Status |
|---|---|---|---|---|---|
| 1 | P1 | One-page ROI (C7) | Sam | Fri 09:00 | 🔴 At risk — not started |
| 2 | P1 | Start-date options checked with Ken | Ava | Thu 17:00 | ⚪ Not started |
| 3 | P1 | Questions: ROI decider, downtime cost, board date and "good", plant volumes | Sam | Thu | ⚪ Not started |
| 4 | P2 | Reply to Priya accepting week of 4 Jan (C10) | Sam | Fri | ⚪ Not started |
| 5 | P2 | Interim on-prem answer (C4) | Ava | Fri 11:00 | 🟠 At risk |
| 6 | P2 | Data by line + stand-in (C9, C6) | Marco with Luis | Wed 23 Dec | 🟠 At risk |
| 7 | P3 | Re-time training (C5) and warm-up labelling (C3) | Marco, Ava | After date set | ⚪ Not started |
| 8 | P3 | Finance session (C8); exit-terms options | Sam | Week of 4 Jan | 🟠 At risk |

### 6 Path forward

- **Now:** items 1–4; three are yours.
- **Next 30 days:** review sign-off → go-live 12 Jan → training week of 18 Jan; Plants 3–4 case with finance, in by 29 Jan.
- **Later:** Plants 3–4 decision; commercial model and MSA (your commercial and legal leads).

**The ask for Friday:** "Dana, will you sponsor a Plants 3–4 business case in the FY27 submission and name the finance person who signs it off, so we can build it with them in the week of 4 Jan?" Confirm go-live 12 Jan (Dana decides).

### 7 Draft — not sent

> **To Fabrikam attendees:** Since Tuesday: Ava's architecture is with Ken, his review starts after 4 Jan, and Priya's redlines follow that week. Lines 2 and 5 can't reach the historian before the 12 Jan change window, so let's agree a go-live on Friday. — Sam

**Data readiness**
Used: transcript 15 Dec; email thread 16 Dec (3 messages).
Delivered: statuses, critical path, ranges, tracker, ask, draft.
Missing: downtime cost and hours · Plants 1, 3, 4 volumes and scrap · 12 Jan change cut-off · ROI decider.
Would unlock: a priced downtime lever; plant-by-plant ranges.

**Next best actions**
- Build the Friday pack: 4-slide deck + note to Dana + tracker
- Draft the one-page ROI for Dana
- What if the security review slips two weeks?
