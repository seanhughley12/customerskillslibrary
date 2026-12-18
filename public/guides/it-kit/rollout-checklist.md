# Rollout checklist — one department

Department: [name] · Sponsor: [name] · IT owner: [IT contact] · Start date: [date]

## 1. Check readiness (week −2)

- [ ] Pilot users have **Microsoft Copilot (Premium)**. Copilot Chat (Basic) users cannot install skills.
- [ ] Tenant does **not** use Microsoft Purview Information Barriers.
- [ ] Pilot users can open **Agents & Skills** (or **Plugins**) and see **Upload**.
- [ ] Security review done with `data-and-security.md`; approved versions recorded.

## 2. Choose the collection and skills (week −2)

- [ ] Pick the department's collection and 1–2 skills that match a recurring task (month-end, morning review, weekly deal review).
- [ ] Prefer the pilot skills first; add release candidates once they have been run in Copilot Chat.
- [ ] Publish the individual ZIPs at [link to the library]. One ZIP per skill — each person uploads each skill on its own.

## 3. Form the pilot group (week −1)

- [ ] 10–25 people, including one team lead and one sceptic.
- [ ] Record a baseline for one outcome per skill (see `adoption-measurement.md`).

## 4. Communicate (week 0)

- [ ] Send `announcement-email.md` with the department's collection paragraph.
- [ ] Post the Teams version in [Teams channel].
- [ ] Attach `employee-quick-start.md` and the skill quick-starts.

## 5. Enable (weeks 0–1)

- [ ] Run the 15-minute session (`enablement-session-15min.md`); repeat once for those who missed it.
- [ ] Open the install form: [link to feedback form].
- [ ] Follow up with anyone stuck within one working day.

## 6. Support (weeks 1–8)

- [ ] Weekly 30-minute office hours: [day and time].
- [ ] Keep a short FAQ from office-hours questions.

## 7. Feedback loop (ongoing)

- [ ] Review form responses weekly. Tag each: install, licence, data, output quality, idea.
- [ ] Send output-quality issues, with an example and the skill version, to the library owner: [library owner contact].
- [ ] Run the pulse survey at day 60 and day 90.

## 8. Updates

- [ ] Each ZIP's version and changelog are in `references/about.md`.
- [ ] Before replacing a ZIP: review the changelog, re-run the sample on a test account, record the version and date.
- [ ] Tell users: upload the new ZIP, remove the old version, start a new chat.
- [ ] Keep the previous ZIP for rollback.

## 9. Decide (day 90)

- [ ] Compare outcomes with baseline. Expand to the next team, adjust, or stop. Record the decision and why.
