# Known limitations — The Skills Exchange

Last updated: [date]. Applies to every skill in the library unless stated.

## Licensing and tenant

- Needs Microsoft Copilot (Premium). Not available in Copilot Chat (Basic).
- Not supported in tenants using Microsoft Purview Information Barriers.
- Admins can restrict access to Agents & Skills (or Plugins); users then cannot upload.

## Installing and updating

- One ZIP per skill, uploaded as-is. Unzipping and re-zipping can break it.
- One skill per upload.
- Each user installs each skill. Organisation-wide deployment of individual skills to Copilot Chat has not been verified. The "Download all skills" button on the For IT page is for review; it does not install anything.
- Updates are manual: upload the new ZIP and remove the old one. Two versions installed together will compete.
- Behaviour changes need a new chat.

## Where they run

- Built for Microsoft 365 Copilot Chat on web and desktop only.
- Copilot in Teams, Outlook and on mobile: not documented for these skills, not tested.

## Scheduled tasks

- Need a Microsoft Copilot licence; up to 10 active and 50 total per user; web and desktop only.
- Treat scheduled mode as experimental.
- A scheduled run cannot use uploaded files. It needs a named OneDrive or SharePoint file or folder, or the user's meetings, mail or Teams.

## Results

- Output depends on the information given. Missing items are marked, not guessed.
- Copilot's model can vary between runs; wording and ordering may differ.
- Charts need code execution; without it the skill shows text tables instead.
- Full-year views, value ranges and scores are scenarios, not forecasts or commitments.
- Drafts only. The skills do not send, post, book, approve or update records.
- Decisions on quality, safety, spend, pricing, contracts, legal and security stay with the accountable person.
- check it before using in official, board or customer material.

## Data

- No connectors are needed. Level 3 uses only what Copilot can already reach for the user, plus any connector your admin has already enabled.
- Very large files work best as CSV with one header row.
- Sample data is fictional and labelled synthetic.
