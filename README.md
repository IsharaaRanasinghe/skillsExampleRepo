# skillsExampleRepo

A tiny sandbox repo for testing the **jira-triage** skill end to end
(triage → fix → draft PR → auto-review).

It contains a small pricing module with one deliberately planted bug in
`applyDiscount` (treats a percentage as a raw fraction). A matching Jira card in
project **BH** describes the symptom; the skill should reproduce it with a test,
fix it, open a draft PR, and review the diff.

## Run the tests

```bash
npm test        # node --test
```
