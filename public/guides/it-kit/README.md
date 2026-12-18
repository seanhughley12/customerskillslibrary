# Central IT enablement kit — The Skills Exchange

*Less prompting. More doing.*

Everything IT needs to introduce The Skills Exchange to one department at a time. The files are written to send as they are: fill in the [brackets] and go.

**Status:** 10 skills at version 0.9.1: 3 pilots and 7 release candidates. No skill is formally verified in Copilot Chat and nothing is approved for external release. Use internally, and only after your own review.

## What IT does

Only one of two things:

1. **Download the skills and add them for your organisation.** The library's For IT page has one "Download all skills" button, so you can review every skill ZIP. Deploying individual skills to Copilot Chat for the whole organisation has not been verified, so today each person still uploads the skills they want (Copilot → Plugins → Add → Upload, choosing the ZIP).
2. **Forward the library link.** People find, download and upload the skills they want.

The files below are optional. Use them if a department wants more support.

## The files

| File | What it is | Send to |
|---|---|---|
| `employee-quick-start.md` | One page: what skills are, install in 4 steps, first run on the sample, three data levels, next best actions, help | All pilot users — attach to the announcement |
| `announcement-email.md` | Ready-to-send email, Teams post and collection intros (Executive & Leadership, Finance, Operations, Sales, Freight Brokerage & 3PL, Manufacturing & Engineering, Ocean Shipping & Maritime) | All pilot users, from IT or the department sponsor |
| `enablement-session-15min.md` | Facilitator guide: agenda, demo script with exact prompts, install walkthrough, hands-on prompts, Q&A, wrap-up | Session facilitators and champions |
| `data-and-security.md` | Package contents, data access, storage, scripts sandbox, drafts-only behaviour, review checklist, update and retire steps | Security, compliance, data protection, IT approvers |
| `adoption-measurement.md` | Leading and outcome indicators, 30/60/90-day plan, 5-question pulse survey, what not to measure | Department sponsor, IT adoption lead |
| `rollout-checklist.md` | Step-by-step rollout for one department | IT owner and department sponsor |
| `known-limitations.md` | Library-wide limitations and version table | IT approvers, helpdesk, champions; link from the quick start if asked |
| `README.md` | This file | IT only |

## Order of use

1. **IT and security:** read `data-and-security.md` and `known-limitations.md`; complete the review checklist.
2. **IT owner and sponsor:** follow `rollout-checklist.md`; set up measures from `adoption-measurement.md`.
3. **Users:** send `announcement-email.md` with `employee-quick-start.md` attached.
4. **Facilitators:** run `enablement-session-15min.md` in week 0.

## Placeholders to fill in

[Your company] · [IT contact] · [Teams channel] · [link to the library] · [link to quick start] · [link to feedback form] · [day and time] for office hours · [date and time] for sessions · [library owner contact] · [date] in `known-limitations.md`.

## Also send

Each skill's own quick start (`05-guides-and-enablement/<skill>/quick-start.md`) gives the sample prompt, inputs, outputs, scheduling text and limits for that skill. Attach the ones for the skills you publish.

## Keep in mind

- One skill = one ZIP = one upload. Copilot Chat does not accept several skills in one upload.
- Each person installs each skill. Organisation-wide deployment to Copilot Chat has not been verified.
- Only list skills that are published at [link to the library] on the day you send. Release candidates have not been run in Copilot Chat yet.
- Do not promise scheduled runs with skills until this is confirmed.
