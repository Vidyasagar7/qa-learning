# Prompt: Improve a Recorded Playwright Test

## When to Use
After using `npx playwright codegen` to record a user flow. The recorded code works but needs better assertions and resilience.

## The Prompt

```
You are a senior QA automation engineer. I recorded the following Playwright test using codegen. 
Please improve it by:

1. Replacing fragile CSS selectors with semantic locators (getByRole, getByLabel, getByText, getByTestId)
2. Adding meaningful assertions beyond just clicks and navigation
3. Adding a negative test case for the same flow
4. Adding comments explaining what each section tests
5. Using a beforeEach for any repeated setup
6. Making the test resilient to minor UI changes

Recorded test:
[PASTE YOUR CODEGEN OUTPUT HERE]

Target URL: [URL]
What this flow does: [DESCRIBE IN ONE SENTENCE]
```

## Example Input

```typescript
// Recorded from https://example.com/login
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://example.com/login');
  await page.locator('#username').fill('admin');
  await page.locator('#password').fill('secret');
  await page.locator('.btn-primary').click();
  await page.waitForTimeout(2000);
});
```
