import { test, expect } from '@playwright/test';

// Practice site: https://the-internet.herokuapp.com
// A free site with common UI patterns to automate

// --- LESSON 1: Basic Navigation & Assertions ---
test('page title is correct', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/The Internet/);
});

// --- LESSON 2: Clicking Links ---
test('navigate to login page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Form Authentication' }).click();
  await expect(page).toHaveURL('/login');
  await expect(page.getByRole('heading', { name: 'Login Page' })).toBeVisible();
});

// --- LESSON 3: Form Interaction ---
test('successful login', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Username').fill('tomsmith');
  await page.getByLabel('Password').fill('SuperSecretPassword!');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL('/secure');
  await expect(page.locator('.flash.success')).toContainText('You logged into a secure area');
});

// --- LESSON 4: Negative Test — Invalid Login ---
test('invalid login shows error message', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Username').fill('wronguser');
  await page.getByLabel('Password').fill('wrongpassword');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.locator('.flash.error')).toBeVisible();
  await expect(page.locator('.flash.error')).toContainText('Your username is invalid');
});

// --- LESSON 5: Checkboxes ---
test('checkbox can be checked and unchecked', async ({ page }) => {
  await page.goto('/checkboxes');

  const checkboxes = page.getByRole('checkbox');
  const first = checkboxes.nth(0);
  const second = checkboxes.nth(1);

  // Second checkbox starts checked
  await expect(second).toBeChecked();

  // Toggle both
  await first.check();
  await second.uncheck();

  await expect(first).toBeChecked();
  await expect(second).not.toBeChecked();
});

// --- LESSON 6: Dropdowns ---
test('select an option from dropdown', async ({ page }) => {
  await page.goto('/dropdown');

  const dropdown = page.locator('#dropdown');
  await dropdown.selectOption({ label: 'Option 2' });

  await expect(dropdown).toHaveValue('2');
});

// --- LESSON 7: Dynamic Content / Waiting ---
test('dynamic loading - wait for element', async ({ page }) => {
  await page.goto('/dynamic_loading/1');
  await page.getByRole('button', { name: 'Start' }).click();

  // Wait for element that takes time to appear
  const finishText = page.locator('#finish');
  await expect(finishText).toBeVisible({ timeout: 10_000 });
  await expect(finishText).toContainText('Hello World!');
});

// --- EXERCISE: Write your own test ---
// Try automating one of these pages:
//   /add_remove_elements   — add and remove DOM elements
//   /drag_and_drop         — drag element A onto element B
//   /hovers                — hover over images to reveal captions
//   /javascript_alerts     — handle browser alert/confirm/prompt dialogs
