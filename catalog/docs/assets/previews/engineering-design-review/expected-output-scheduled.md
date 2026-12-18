*Open review items · Synthetic sample data — fictional company · Fabrikam FB-220 sensor mounting bracket · scheduled run Mon 11 Jan 2027 09:00 (sample clock) · next review DR-3 Thu 14 Jan 2027 10:00*

**Bottom line:** 🔴 Hold — 6 open items (3 High) before DR-3 on Thursday. The most urgent is the Z-axis exceedance (4.62 g at 250 Hz vs ≤ 4.0 g), which needs a fix path chosen at DR-3.

| # | Open item | Req · clause | Status | Severity | Owner (role) | First seen |
|---|---|---|---|---|---|---|
| 1 | Z axis 4.62 g at 250 Hz vs ≤ 4.0 g | R-01 · 6.2 | Not met | 🔴 High | Design engineer | VR-220-02, 17 Dec 2026 |
| 2 | Thermal run at 23.0 °C, not 40 ± 2 °C; adjusted 88.5 °C (Hypothesis) | R-02 · 6.3 | Not verified | 🔴 High | Validation engineer | VR-220-03, 22 Dec 2026 |
| 3 | Flatness 0.08 mm vs ≤ 0.05 mm; draft loosens to ≤ 0.10 mm, undeclared | R-04 · 3.4 | Not met | 🔴 High | Design and quality engineers | Rev C draft, 6 Jan 2027 |
| 4 | Y axis 4.00 g at 160 Hz, zero margin | R-01 · 6.2 | Met — low margin | 🟠 Medium | Design engineer | VR-220-02, 17 Dec 2026 |
| 5 | Mass limit loosened 85 → 90 g; prototype weighs 75.0 g | R-05 · 5.1 | Pending approval | 🟠 Medium | Design engineer | RN-0412, 6 Jan 2027 |
| 6 | No salt-spray evidence after the Type III finish change | R-06 · 6.5 | Not verified | 🟠 Medium | Quality engineer | RN-0412, 6 Jan 2027 |

**What changed since last run** (baseline: DR-2 actions, 10 Dec 2026; no earlier digest in the source)
- Claimed closed but not supported: A1 (first resonance above 300 Hz — Z peak still at 250 Hz) and A3 (thermal test at 40 °C — run at 23.0 °C).
- Closed on paper: A2 (finish chosen; no corrosion evidence yet).
- New: undeclared clause 3.4 loosening, flatness Not met, Y axis at the limit, mass limit loosened.

**Decisions due before DR-3** (Proposed)
1. Book a chamber retest at 40 ± 2 °C for R-02 — validation engineer. Needs your OK.
2. Ask the design engineer to declare or reverse the clause 3.4 change before DR-3. Needs your OK.
3. Confirm DR-3 reviews fix paths, not sign-off — program engineering manager. Needs your OK.

Data readiness: Used: sample Rev B and draft Rev C specs, RN-0412, VR-220-02 (36 points), VR-220-03; bundled script · Missing: action log or earlier digest, salt-spray and chamber data · Drafts only — nothing was sent or posted.

**Next best actions**
- Show the full design review for the FB-220 bracket
- Send the DR-3 agenda and pre-read to the reviewers
- Draft the DR-3 action list as a Teams post
