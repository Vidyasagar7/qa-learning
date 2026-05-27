# Prompt: Generate Test Cases from a Feature Description

## When to Use
When you have a user story, feature spec, or Jira ticket and need comprehensive test coverage.

## The Prompt

```
You are a senior QA engineer. Given the following feature description, generate a complete set of test cases.

Feature:
[PASTE FEATURE DESCRIPTION OR USER STORY HERE]

Organize test cases into these categories:
1. Happy Path — the main successful scenarios
2. Edge Cases — boundary values, empty states, maximum limits
3. Negative Tests — invalid inputs, unauthorized access, missing required fields
4. Error Handling — network failures, timeouts, server errors

For each test case, provide:
- Test Case ID (TC-001, TC-002, etc.)
- Title
- Preconditions
- Steps to reproduce
- Expected result
- Priority (P1/P2/P3)

Be thorough and include cases a developer might forget to handle.
```

## Example Input

> Feature: User Registration
> As a new user, I want to register with my email and password so I can access the app.
> Requirements:
> - Email must be valid format
> - Password must be at least 8 characters with one number
> - Email must not already be registered
> - Send a confirmation email after registration
