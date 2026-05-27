# QA Cheat Sheet

## HTTP Status Codes

| Code | Meaning | Common Cause |
|------|---------|--------------|
| 200 | OK | Successful GET/PUT |
| 201 | Created | Successful POST |
| 204 | No Content | Successful DELETE |
| 400 | Bad Request | Validation error, missing fields |
| 401 | Unauthorized | Missing or invalid auth token |
| 403 | Forbidden | Authenticated but no permission |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Duplicate resource (e.g., email already used) |
| 422 | Unprocessable Entity | Valid JSON but fails business rules |
| 500 | Internal Server Error | Bug on the server |
| 503 | Service Unavailable | Server overloaded or down |

## Bug Severity vs Priority

| | High Priority | Low Priority |
|--|--------------|-------------|
| **High Severity** | Fix immediately (P1) | Schedule soon (P2) |
| **Low Severity** | Can wait if workaround exists (P3) | Nice to fix (P4) |

**Severity** = how bad the impact is (data loss > wrong UI color)
**Priority** = how urgently it needs to be fixed (business decision)

## Test Pyramid

```
        /\
       /  \        ← E2E / UI Tests (few, slow, expensive)
      /----\
     /      \      ← Integration / API Tests (some)
    /--------\
   /          \    ← Unit Tests (many, fast, cheap)
  /____________\
```

Rule of thumb: **70% unit / 20% integration / 10% E2E**

## Playwright Locator Quick Reference

```typescript
page.getByRole('button', { name: 'Submit' })
page.getByRole('textbox', { name: 'Email' })
page.getByLabel('Password')
page.getByText('Welcome back')
page.getByTestId('submit-btn')          // data-testid="submit-btn"
page.locator('input[type="email"]')     // CSS fallback
```

## Common Jest/Playwright Assertions

```typescript
// Playwright
await expect(page).toHaveURL('/dashboard');
await expect(page).toHaveTitle('My App');
await expect(locator).toBeVisible();
await expect(locator).toBeEnabled();
await expect(locator).toBeChecked();
await expect(locator).toHaveText('Hello');
await expect(locator).toContainText('ello');
await expect(locator).toHaveValue('input value');
await expect(locator).toHaveCount(3);

// Jest
expect(value).toBe(42);
expect(value).toEqual({ id: 1 });
expect(array).toHaveLength(5);
expect(object).toHaveProperty('name');
expect(fn).toThrow();
expect(value).toBeTruthy();
expect(value).toBeFalsy();
expect(value).toBeNull();
```

## Free Practice Sites

| Site | Good For |
|------|----------|
| https://the-internet.herokuapp.com | Playwright UI automation |
| https://jsonplaceholder.typicode.com | API testing |
| https://reqres.in | API testing with auth |
| https://demoqa.com | Forms, tables, widgets |
| https://automationexercise.com | E-commerce flows |
| https://www.saucedemo.com | Login, cart, checkout |
