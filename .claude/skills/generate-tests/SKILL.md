
---
name: generate-tests
description: Generate comprehensive Vitest unit tests for TypeScript functions, including normal cases, edge cases, and invalid inputs.
user-invocable: true
---

# Generate TypeScript Tests

## Objective
Generate meaningful unit tests for TypeScript functions using Vitest.

## Workflow

1. Read and understand the target TypeScript file.
2. Identify the functions and their expected behaviour.
3. Identify normal inputs and expected outputs.
4. Identify edge cases and invalid inputs.
5. Create appropriate Vitest test cases.
6. Use descriptive test names.
7. Group related tests using describe blocks.
8. Follow the existing project structure and conventions.

## Testing Guidelines

- Use Vitest functions such as describe, it, and expect.
- Test successful scenarios.
- Test boundary conditions.
- Test invalid inputs and error handling.
- Avoid unnecessary duplicate test cases.
- Do not modify the original source code.

## Output

Provide:
- Test scenarios identified.
- Generated test cases.
- Instructions to execute the tests.

## Important Rules

- Do not install additional dependencies.
- Do not modify unrelated files.
- Do not claim tests pass without executing them.
