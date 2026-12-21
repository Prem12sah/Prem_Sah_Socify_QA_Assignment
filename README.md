# Socify QA Assignment - Prem Sah

**Position:** Junior QA Engineer - VanarX Tech Pvt. Ltd.
**Environment:** https://apps.moaaapp.com (own test workspace, industry: Online Store)

## Candidate details
| Item | Detail |
|---|---|
| Full name | Prem Sah |
| Date started | 20 December 2026 |
| Date completed | 21 December 2026 |
| Approximate total time spent | ~6 hours |
| Device / OS | Acer Aspire, Windows 11, Wi-Fi |
| Browser | Google Chrome (desktop), DevTools for network inspection |
| Tools used | Chrome DevTools (Network, Console, Application, device toolbar), Microsoft Excel, Socify "Try me" AI test chat, screen recorder, Playwright (TypeScript) for the bonus |

## Folder structure
```
Prem_Sah_Socify_QA_Assignment/
|-- README.md
|-- Test_Scenarios.xlsx      29 scenarios (Parts 2, 3, 4)
|-- Bug_Reports.xlsx         5 bugs (Part 5)
|-- Test_Summary.pdf         Parts 1, 3, 4, 6, 7, 8, 9 and final QA summary
|-- evidence/
|   |-- screenshots/
|   `-- recordings/
`-- automation/              Playwright bonus (optional part)
```

## Sections completed
| Part | Section | Where |
|---|---|---|
| 1 | Explore Socify | Test_Summary.pdf - section 1 |
| 2 | Functional and exploratory testing | Test_Scenarios.xlsx, Test_Summary.pdf - section 2 |
| 3 | Customer / CRM testing (incl. required edit-refresh scenario TS-12 and edge cases) | Test_Scenarios.xlsx TS-07 to TS-15, Test_Summary.pdf - section 3 |
| 4 | Knowledge / Product / AI testing (8 AI scenarios) | Test_Scenarios.xlsx TS-16 to TS-29, Test_Summary.pdf - section 4 |
| 5 | Bug reporting (5 bugs) | Bug_Reports.xlsx |
| 6 | Debugging exercise | Test_Summary.pdf - section 6 |
| 7 | Multi-tenant SaaS scenario (written design only) | Test_Summary.pdf - section 7 |
| 8 | Browser / API investigation | Test_Summary.pdf - section 8 |
| 9 | Automation (bonus) | automation/ |
| - | Test summary and release assessment | Test_Summary.pdf - section 10 |

## Results at a glance
- 29 scenarios: 25 Pass, 2 Fail, 1 Blocked, 1 Not executed
- 5 bugs: 2 High, 3 Medium
- Overall assessment: **Ready with known risks**

## Assumptions made
- Testing was done only in my own workspace; no other organisation's data was accessed.
- Workspace timezone is Asia/Kathmandu (UTC+5:45); dates in the API are expected in UTC and converted for display.
- Test product "QA Test Shampoo" (Rs 1,250, in stock) was created by me for the AI tests.
- The "Try me" chat in Train your AI behaves the same as the AI that answers real customers on connected channels.
- Severity was judged by business impact (wrong data to customers, blocked features) rather than by visual effort to fix.

## Areas I was unable to test
- **Cross-tenant access in practice** - the assignment asks for a written design only, and I had no second business to test with safely.
- **Real channel conversations** (WhatsApp / Messenger / Instagram) - no channel connected in the trial workspace.
- **Duplicate customer creation (TS-10)** - blocked because no active Asset/channel was available in Add contact.
- **CSV import (TS-15)** - not executed in this cycle.
- **Roles and permissions** with a second team member, other browsers, mobile devices, and performance / load testing.
