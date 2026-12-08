# Week 14 Task 2 Render Measurement Implementation Plan

**Goal:** Measure TodoItem renders when typing, then skip unchanged item renders and cache the filtered list.

**Architecture:** Keep a baseline commit with the development-only TodoItem render log, then implement the optimization in a second commit. useTodos supplies stable state actions. TodoItem prompts for edit text and passes it to the existing state action. Each page forwards the Hook actions directly.

**Tech Stack:** React, TypeScript, Vite, Chrome, Vitest.

## Constraints

- Measure baseline before implementing memoization.
- Keep StrictMode, browser persistence, route isolation, and existing Todo actions.
- Match the browser, task data, filter, and input sequence in both runs.

## Tasks

- [x] Add the same development-only render log used for both versions. Commit the baseline and run Chrome with two unfinished tasks, the active filter and the input sequence abc. Clear setup logs and record calls per key.
- [x] Wrap TodoItem with memo and move its edit prompt into its click handler. Stabilize edit, toggle and remove in useTodos using functional state updates and [setTodos]. Pass the relevant Hook actions directly through TodoList.
- [x] In TodoPage, memoize visibleTodos using [todos, filter], returning todos directly for the all filter. Use the existing tasks Effect to clear prior feedback after a successful save.
- [x] Repeat the baseline measurement. Confirm task, filter and theme changes still render as needed. Verify edit, delete, persistence, and Archive isolation in Chrome.
- [x] Run typecheck, build, tests, lint, formatting and Git diff checks and commit this scoped change.

## Verification

- Baseline commit `7162466`: Chrome in Vite development mode with StrictMode, two visible unfinished tasks, and one keypress each for a, b, c. Counts were 4, 4, 4 after clearing setup logs, 12 total.
- Optimized version: repeated the same scenario in a fresh browser context. Counts were 0, 0, 0, and the input contained abc.
- Browser checks passed for editing, filter changes, theme changes, persistence, deletion and Archive isolation.
- All 28 existing unit tests passed. Typecheck, build, lint, Prettier and Git diff checks passed. ESLint reported the existing eslintrc configuration deprecation.
