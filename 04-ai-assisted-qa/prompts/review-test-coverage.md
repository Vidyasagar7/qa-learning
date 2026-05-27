# Prompt: Review Test Coverage Gaps

## When to Use
When you have existing tests and want AI to identify what's missing.

## The Prompt

```
You are a senior QA engineer doing a coverage review. 

Here is the feature we are testing:
[PASTE FEATURE DESCRIPTION]

Here are the existing tests:
[PASTE YOUR TEST FILE OR TEST CASE LIST]

Please:
1. Identify test cases that are missing or under-tested
2. Flag any tests that are testing the same thing redundantly
3. Point out tests that are fragile or testing implementation details instead of behavior
4. Suggest additional negative tests and edge cases
5. Rate the overall coverage on a scale of 1-10 with justification

Be specific — for each gap, explain why it matters and what bug it could catch.
```
