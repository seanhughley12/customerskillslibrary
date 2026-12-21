# Compatibility and licensing — The Skills Exchange

Target runtime: Microsoft 365 Copilot Chat only. 17 Dec 2026.

## Where the skills run

| Surface | Basis |
| --- | --- |
| Microsoft 365 Copilot Chat, web and desktop, Microsoft Copilot (Premium) | The only target runtime. Package format and upload path match Microsoft Learn (Dec 2026). |
| Copilot Chat (Basic) | Microsoft: skills aren't available to Copilot Chat (Basic) users. |
| Tenants using Microsoft Purview Information Barriers | Microsoft: skills aren't supported in Copilot Chat in these tenants. |
| Copilot in Teams or Outlook | Using uploaded skills there is not documented. Not tested. |
| Mobile | Not documented for Chat skills. Not tested. |
| Scheduled tasks (Copilot Chat) | Scheduled tasks are documented; whether they invoke an installed skill is not. |
| Agents built in Agent Builder or Copilot Studio | Not a target for this library. Not tested. |
| Several skills in one upload | One skill = one ZIP = one upload. |

## Licences

| To do this | You need |
| --- | --- |
| Install and use a skill in Copilot Chat | Microsoft Copilot (Premium) licence |
| Run a skill on a schedule | Microsoft Copilot licence; up to 10 active and 50 total scheduled tasks per user |
| Use your own Microsoft 365 content (Level 3) | What your Copilot licence and permissions already allow; the skill adds no access |
| Use CRM, ERP or other system data (Level 3) | A connector your admin has enabled for Copilot; never required |
| Share skills across the organization | Today: forward the library link, or IT downloads all skills to review; each person uploads the skills they want. Deploying individual skills to Copilot Chat for the whole organization has not been verified for this library |

## Data handling

- Skill files you upload are stored in tenant-scoped SharePoint Embedded containers; sensitivity labels are kept.
- The skills read only what you give them or what Copilot can already reach for you. They draft; they never send, post, book or update records.
- Sample data is fictional and labelled synthetic in every file and every sample answer.
