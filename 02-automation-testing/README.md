# Automation Testing with Playwright (TypeScript)

Playwright is the modern standard for browser automation — cross-browser, fast, and built for TypeScript.

## Setup

```bash
cd playwright
npm install
npx playwright install   # downloads browser binaries
```

## Run Tests

```bash
npx playwright test                    # run all tests (headless)
npx playwright test --headed           # see the browser
npx playwright test --ui               # interactive UI mode
npx playwright test tests/login.spec.ts  # single file
npx playwright show-report             # open HTML report
```

## Key Concepts

| Concept | Description |
|---------|-------------|
| `test()` | Defines a single test |
| `expect()` | Assertion — what you're verifying |
| `page.goto()` | Navigate to a URL |
| `page.locator()` | Find an element |
| `page.fill()` | Type into an input |
| `page.click()` | Click an element |
| `page.waitForURL()` | Wait for navigation |
| `beforeEach` | Runs setup before every test |

## Locator Strategy (Preference Order)

1. `getByRole()` — most resilient, matches accessible name
2. `getByText()` — visible text
3. `getByLabel()` — form labels
4. `getByTestId()` — `data-testid` attributes (add to your app)
5. CSS / XPath — last resort

## Project Structure

```
playwright/
├── tests/
│   ├── example.spec.ts     # sample tests to study
│   └── your-tests.spec.ts  # write your own here
├── playwright.config.ts
└── package.json
```

## AI Tip

Record interactions in the Playwright Codegen tool, then ask AI to clean up and add assertions:
```bash
npx playwright codegen https://example.com
```
