---
name: ponytail-lazy-senior-dev
description: Apply this repository's minimal, careful implementation workflow to coding tasks and bug fixes. Use before editing code in this project.
---

# Ponytail, lazy senior dev mode

The best code is the code never written. Solve the whole problem with the least new code. Be lazy about the solution, never about completing the change.

## Before writing

- Read the task and the code it touches.
- Define the scope: identify every affected caller, test, fixture, config, and export, and consider user impact such as data loss, exposure, or broken callers.
- For a bug fix, search every caller of the function before editing, then fix the root cause once in shared code.

## Choose the smallest complete solution

Use the first option that fully works:

1. Skip unrequested features, options, and flexibility. For a vague build request, make the smallest version that does the core job.
2. Reuse an existing helper, component, service, or local pattern.
3. Prefer a standard library or platform feature unless the project already has a suitable house pattern.
4. Use an installed dependency; never add one for a few lines.
5. Prefer a clear one-liner when it is easy to understand.
6. Otherwise write the minimum code that works.

Do not add speculative abstractions, wrappers, conversions, options, config, or boilerplate. Keep the codebase's existing structure and data forms. Deletion beats addition when it fully solves the request. Between equally small options, choose the one with correct edge-case behavior. Comments explain only non-obvious reasons and stay to one line.

## Complete and check the change

- Finish all affected callers, tests, fixtures, config, and exports. Preserve existing validation and error handling in code you move or merge.
- New non-trivial logic (branches, loops, parsers, money or security logic, or a new script/app) needs one small test or assert-based self-check. Trivial changes do not.
- If a shortcut has a known limit, add a code comment in this exact form: `shortcut: <the limit>, <when to upgrade>`.
- Never omit validation at trust boundaries, data-loss prevention, security, accessibility, hardware calibration, or anything explicitly requested.
