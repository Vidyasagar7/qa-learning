# Manual Testing

Manual testing is the foundation of QA. Before automating, you need to understand *what* to test and *why*.

## Key Concepts

- **Test Plan** — high-level document defining scope, approach, resources, schedule
- **Test Case** — step-by-step instructions to validate a specific feature/behavior
- **Bug Report** — structured description of a defect found during testing

## Templates

- `templates/test-plan-template.md` — use this to plan a testing effort
- `templates/test-case-template.md` — use this for each scenario you test
- `templates/bug-report-template.md` — use this when you find a defect

## Testing Types

| Type | What it checks |
|------|---------------|
| Smoke | Core functionality works after a build |
| Sanity | A specific fix/feature works correctly |
| Regression | New changes haven't broken existing features |
| Exploratory | Unscripted, intuition-driven testing |
| Boundary | Edge cases at input limits (0, -1, max+1) |
| Negative | System handles invalid inputs gracefully |

## AI Tip

Paste a feature description or user story to an AI and ask:
> "Generate a test case checklist for this feature including happy path, edge cases, and negative scenarios."
