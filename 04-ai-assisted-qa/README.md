# AI-Assisted QA

AI accelerates every phase of QA — from writing test cases to finding edge cases you might miss.

## What AI Can Help With

| Task | How |
|------|-----|
| Generate test cases | Paste a feature spec → get a full checklist |
| Write automation code | Paste a page URL or HTML → get Playwright tests |
| Review test coverage | Paste your tests → AI spots missing scenarios |
| Analyze bug reports | Describe a bug → AI suggests root causes |
| Write exploratory charters | Give a feature area → AI generates questions |
| Create test data | Describe constraints → AI generates valid/invalid inputs |

## Prompt Templates

See `prompts/` folder for ready-to-use AI prompts.

## Workflow: AI-Assisted Test Case Generation

1. Copy a user story or feature description
2. Use prompt: `prompts/generate-test-cases.md`
3. Review and add domain-specific cases AI missed
4. Prioritize by risk

## Workflow: AI-Assisted Automation

1. Run `npx playwright codegen <url>` to record clicks
2. Paste the generated code to AI with prompt: `prompts/improve-playwright-test.md`
3. AI adds assertions, removes brittle selectors, adds edge cases

## Tools to Know

- **Claude / ChatGPT** — test generation, code review, bug analysis
- **GitHub Copilot** — inline test suggestions in your IDE
- **Playwright Codegen** — record-then-improve automation
- **Postman AI** — API test generation from OpenAPI specs
