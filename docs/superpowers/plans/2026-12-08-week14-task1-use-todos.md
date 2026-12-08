# Week 14 Task 1 useTodos Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Extract Todo state operations into one custom Hook and demonstrate that the Todo and Archive routes own independent task lists.

**Architecture:** Each page calls `useTodos` with its own initial state. TodoPage supplies its existing storage loader and keeps the write Effect. ArchivePage starts with an empty list and reuses the existing form and list components.

**Tech Stack:** React, TypeScript, React Router, Vite, Vitest.

## Global Constraints

- Keep the existing Todo type, component Props, and positive numeric max-plus-one ID convention.
- Keep persistence in TodoPage and the Archive demonstration in memory.
- Keep the existing Todo editing, validation, completion, deletion, filters, and theme behavior.
- Branch from the checked-out Week 13 router commit before editing.

## Task 1: Extract operations and register the Archive demonstration

**Files:** Create `src/hooks/useTodos.ts` and `src/pages/ArchivePage.tsx`. Update `src/pages/TodoPage.tsx`, `src/pages/HomePage.tsx`, and `src/App.tsx`.

- [x] Create `feat/week14-task1-use-todos` from `82e6462`; run `npm test` and `npm run typecheck`. Expect 28 existing tests and a successful type check.
- [x] Implement `useTodos(initialTodos: Todo[] | (() => Todo[]))`, returning `todos`, `addTodo(text)`, `toggleTodo(id)`, `removeTodo(id)`, and `editTodo(id, text)`. Call `setTodos(currentTodos => ...)` for each operation. Allocate the next positive safe integer ID from the latest list inside the add updater. Reuse the existing add, toggle, and delete data helpers.
- [x] Connect TodoPage with `useTodos(loadTodos)`. Keep its validation, prompt, status messages and `localStorage` Effect. Connect ArchivePage with `useTodos([])`, the existing `TodoForm` and `TodoList`, and a local input value. Register `<Route path="/archive" element={<ArchivePage />} />` and add navigation from the existing pages.
- [x] Run `npm test`, `npx tsc --noEmit`, `npm run build`, `npm run lint`, `npm run format:check`, and `git diff --check`. Expect all to pass. In a fresh browser context, add a distinct item on each route and verify isolation, Archive's reset on unmount, and Todo persistence after refresh. Verify completion, editing and deletion on both routes.
- [x] Stage the five source files and this plan explicitly, review the staged diff and create a focused local commit.
