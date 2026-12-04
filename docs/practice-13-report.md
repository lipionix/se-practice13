# Software Engineering — Practice #13 Report
## Team Workflow, Issue Tracking, Code Review & Safe Agent Collaboration

**Course:** AI-Driven Software Engineering — Lesson #13 (Practice Work #13)  
**Scenario:** Smart Campus Room Availability Checker (Room A101, fictional read-only data)  
**Date:** December 4, 2026  

---

## 1. Team Members & Roles

| Student ID | Full Name | GitHub | Role & Contributions | Evidence Links |
| --- | --- | --- | --- | --- |
| `24B031124` | **Alexandr Chernov** | `@lipionix` | **Author** — Repository baseline setup, Issue #1 & Issue #2 creation/triage, feature branch `fix/duration-feedback`, validation fix & regression tests, review-fix commit, safe merge & GitHub Pages deployment | [PR #3](https://github.com/lipionix/se-practice13/pull/3), [`a2a0ff1`](https://github.com/lipionix/se-practice13/commit/a2a0ff1), [`b2cd275`](https://github.com/lipionix/se-practice13/commit/b2cd275), [`5615581`](https://github.com/lipionix/se-practice13/commit/5615581), [`65c2edb`](https://github.com/lipionix/se-practice13/commit/65c2edb) |
| `24B031131` | **Maksim Khan** | `@yurililyn` | **Independent Reviewer** — Code review of PR #3 against AC1–AC6, 3 substantive inline review comments (edge-case overflow, non-integer precedence, mutable-room immutability), independent local verification (`npm test` 14/14, `typecheck`, `lint`, `build`), formal `APPROVED` decision | [Initial Review](https://github.com/lipionix/se-practice13/pull/3#pullrequestreview-6188408604), [Approval Review](https://github.com/lipionix/se-practice13/pull/3#pullrequestreview-6193534750) |

**AI Tooling Used:** Antigravity CLI, Gemini 4 Neon (Medium)

---

## 2. Repository & Commit References (Task #01)

| Field | Value |
| --- | --- |
| **Public Repository** | [`https://github.com/lipionix/se-practice13`](https://github.com/lipionix/se-practice13) |
| **Live Demo (GitHub Pages)** | [`https://lipionix.github.io/se-practice13/`](https://lipionix.github.io/se-practice13/) |
| **Default Branch** | `main` |
| **Feature Branch** | `fix/duration-feedback` |
| **Baseline Commit (`main`)** | `a2a0ff1afaedd11db430d12ca0c547459dca2677` (`a2a0ff1`) |
| **Implementation Commit** | `b2cd275` — `fix(validation): clarify >120 min duration error and add regression tests (#1, #2)` |
| **Review-Fix Commit** | `5615581` — `fix(validation): guard oversized integers and strengthen regression tests (#1, #2)` |
| **Final Merge Commit (`main`)** | `65c2edb` — `Merge pull request #3 from lipionix/fix/duration-feedback` |
| **Pull Request** | [#3](https://github.com/lipionix/se-practice13/pull/3) — **Merged** after independent human approval |

### Commit Graph
```text
*   65c2edb (main) Merge pull request #3 from lipionix/fix/duration-feedback
|\
| * 5615581 (fix/duration-feedback) fix(validation): guard oversized integers and strengthen regression tests (#1, #2)
| * b2cd275 fix(validation): clarify >120 min duration error and add regression tests (#1, #2)
|/
* a2a0ff1 chore: import Smart Campus baseline with README and gitignore
* 6d5fe7d Initial commit
```

---

## 3. Issues & Acceptance Criteria (Task #02)

| Issue | Title | Labels | Owner(s) | Status | Acceptance Criteria |
| --- | --- | --- | --- | --- | --- |
| [#1](https://github.com/lipionix/se-practice13/issues/1) | Improve validation feedback for invalid duration > 120 minutes | `enhancement`, `validation` | Alexandr Chernov (`@lipionix`); Reviewer: Maksim Khan (`@yurililyn`) | **Closed** (via PR #3) | Preserve AC1–AC5; AC6: invalid duration `> 120` shows specific, understandable feedback without changing `reasonCode`, booking logic, or fictional fixtures. |
| [#2](https://github.com/lipionix/se-practice13/issues/2) | Add regression test for 121-minute duration validation | `testing` | Alexandr Chernov (`@lipionix`), Maksim Khan (`@yurililyn`) | **Closed** (via PR #3) | Linked to #1; test `0`, `120`, and `121` minutes (asserting exact message), plus overlap, blocked room, adjacent intervals, and unchanged bookings. |

![GitHub Issues list](screenshots/github-issues.png)

---

## 4. Evidence Matrix

| Issue | Branch | Commits | Pull Request | Reviewer & Decision | Automated Checks | Final Status |
| --- | --- | --- | --- | --- | --- | --- |
| [#1](https://github.com/lipionix/se-practice13/issues/1) | `fix/duration-feedback` | `b2cd275`, `5615581` | [#3](https://github.com/lipionix/se-practice13/pull/3) | Maksim Khan (`@yurililyn`) — `COMMENTED` (3 inline) → **`APPROVED`** (`6193534750`) | `npm test` 14/14, `typecheck`, `lint`, `build` PASS | Merged (`65c2edb`), Issue #1 Closed |
| [#2](https://github.com/lipionix/se-practice13/issues/2) | `fix/duration-feedback` | `b2cd275`, `5615581` | [#3](https://github.com/lipionix/se-practice13/pull/3) | Maksim Khan (`@yurililyn`) — `COMMENTED` (3 inline) → **`APPROVED`** (`6193534750`) | `npm test` 14/14, `typecheck`, `lint`, `build` PASS | Merged (`65c2edb`), Issue #2 Closed |

---

## 5. Before / After UI Evidence & Human Code Review (Tasks #05 & #06)

### Before vs. After (121-minute request, Start `12:00`, Room `Open`)

| Before (`main` @ `a2a0ff1`) | After (`fix/duration-feedback` @ `b2cd275` / `65c2edb`) |
| --- | --- |
| ![Before 121-minute message](screenshots/before-121min.png) | ![After 121-minute message](screenshots/after-121min.png) |

### Human Code Review Evidence (Maksim Khan `@yurililyn` on PR #3)
1. **Inline Comment #1 (`src/validation.ts:48`):** Flagged that interpolating `${minutes}` on a 309-digit input yields `(entered Infinity minutes)`.
   - **Author Resolution (`5615581`):** Guarded detail interpolation with `Number.isSafeInteger(minutes)` so oversized integers return `"Duration cannot exceed 120 minutes."`, and added a 309-digit regression test.
2. **Inline Comment #2 (`src/validation.ts:45`):** Asked whether non-integer values above 120 (e.g., `120.5`, `+121`, `1e3`) should hit the whole-number format error or the `> 120` cap error.
   - **Author Resolution (`5615581`):** Confirmed whole-number format validation (`/^\d+$/`) intentionally runs first and pinned `120.5` with a regression test.
3. **Inline Comment #3 (`src/checker.test.ts:113`):** Pointed out that asserting `JSON.stringify(ROOM_A101)` against an `Object.freeze`d fixture gives weaker immutability confidence than testing an unfrozen room.
   - **Author Resolution (`5615581`):** Updated the 121-minute test to pass a deliberately mutable (unfrozen) `Room` copy and assert deep equality against a `structuredClone` snapshot.
4. **Final Decision:** Maksim Khan independently ran `npm test` (14/14), `npm run typecheck`, `npm run lint`, and `npm run build` on commit `5615581` and submitted formal **`APPROVED`** review (`6193534750`).

![GitHub PR #3 review and approval](screenshots/github-pr-review.png)

![GitHub PR #3 inline replies, formal approval, and merge](screenshots/github-pr-approval.png)

---

## 6. Test Table — Expected vs. Observed Results (Task #04)

### Commands Executed
```bash
npm ci
npm test
npm run typecheck
npm run lint
npm run build
```

- **Baseline (`a2a0ff1`):** `npm test` — **9/9 passed**; `typecheck`, `lint`, `build` — **PASS**.
- **Final (`5615581` / `65c2edb`):** `npm test` — **14/14 passed** (1 test file: `src/checker.test.ts`); `typecheck`, `lint`, `build` — **PASS**.

| Case | Input (`start`, `duration`, `blocked`) | Expected Result | Observed (Baseline `a2a0ff1`) | Observed (Final `65c2edb`) | Status |
| --- | --- | --- | --- | --- | --- |
| T1 | `12:00`, `60`, `false` | `available: true`, `AVAILABLE` | `AVAILABLE` (`12:00 to 13:00`) | `AVAILABLE` (`12:00 to 13:00`) | PASS |
| T2 | `10:30`, `60`, `false` | `available: false`, `OVERLAP` | `OVERLAP` (`10:00 to 11:00`) | `OVERLAP` (`10:00 to 11:00`) | PASS |
| T3 / R1 | `12:00`, `60`, `true` (or `room.blocked`) | `available: false`, `ROOM_BLOCKED` | `ROOM_BLOCKED` | `ROOM_BLOCKED` | PASS |
| T4 / Reg | `12:00`, `0`, `false` | `INVALID_DURATION`, range guidance (`1 to 120`) | `Duration must be a whole number from 1 to 120 minutes.` | `Duration must be a whole number from 1 to 120 minutes.` | PASS |
| Reg | `12:00`, `120`, `false` | `available: true`, `AVAILABLE` (`12:00 to 14:00`) | *(not explicitly tested)* | `AVAILABLE` (`12:00 to 14:00`) | PASS |
| T5 / Reg | `12:00`, `121`, `false` | `INVALID_DURATION`, specific `> 120` message; bookings unchanged | Generic `1 to 120` message | `Duration cannot exceed 120 minutes (entered 121 minutes).`; mutable room unchanged | PASS |
| Reg | `12:00`, `'9'.repeat(309)`, `false` | `INVALID_DURATION`, no `Infinity` | *(not tested)* | `Duration cannot exceed 120 minutes.` | PASS |
| Reg | `12:00`, `120.5`, `false` | `INVALID_DURATION`, whole-number guidance | *(not tested)* | `Duration must be a whole number from 1 to 120 minutes.` | PASS |
| T6 | `08:00`, `30`, `false` | `available: false`, `PAST_START` | `PAST_START` | `PAST_START` | PASS |
| T7 | `11:00`, `30`, `false` | `available: true`, `AVAILABLE` (adjacent) | `AVAILABLE` | `AVAILABLE` | PASS |
| T8 | Repeated mixed checks | Deterministic; `ROOM_A101.bookings` unchanged | Deterministic; unchanged | Deterministic; unchanged | PASS |

---

## 7. AI-Agent Read-Only Review Log (Task #07)

A read-only AI reviewer inspected `src/validation.ts`, `src/checker.ts`, `src/availability.ts`, `src/App.tsx`, and `src/checker.test.ts` across three perspectives (**Security**, **Performance**, **Tests**). Every finding was independently verified against the code and tests:

| # | Perspective | File & Lines | Severity | AI Finding | Verification | Decision |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Security | `src/validation.ts:26,37-39`; `src/App.tsx:72,90` | Low | HTML `maxLength` is client-side only; `validateRequest` does not cap raw string length before `.trim()` / regex, though `/^\d+$/` is linear-time (no ReDoS). | **Confirmed** — verified `maxLength={4}` is only in `App.tsx:90` and `validateRequest` accepts arbitrary strings; no ReDoS exists. | Non-blocking (no backend/server exposure; noted for future hardening). |
| 2 | Security | `src/validation.ts:45-50`; `src/App.tsx:126` | Info | Reflecting `${minutes}` in the error message is safe from XSS (gated by `/^\d+$/`, `Number.isSafeInteger`, and React text-node escaping); no secrets or unsafe permissions. | **Confirmed** — verified `App.tsx:126` renders `{result.message}` as plain text with no `dangerouslySetInnerHTML`. | No action needed. |
| 3 | Performance | `src/validation.ts:37-39` | Low | `Number(duration)` runs before `WHOLE_NUMBER.test(duration)`, converting invalid strings unnecessarily. | **Confirmed** — verified line 38 evaluates `Number(duration)` prior to line 39's regex check. | Non-blocking micro-optimization; kept minimal diff for PR #3. |
| 4 | Performance | `src/validation.ts:5,45-51`; `src/availability.ts:16,40-45` | Info | Regexes are hoisted module constants; PR #3 adds only a numeric check + `Number.isSafeInteger` on failure; `findConflict` is $O(n)$ and short-circuited. | **Confirmed** — verified module-level `WHOLE_NUMBER` and `TIME_PATTERN` and early returns in `checker.ts:27-37`. | No action needed. |
| 5 | Tests | `src/checker.test.ts:89-137`; `src/validation.ts:46` | Medium | `Number.MAX_SAFE_INTEGER` exact boundary (`9007199254740991` vs. `9007199254740992`) and lower boundary `'1'` / `'-1'` / `''` are not explicitly tested. | **Confirmed** — verified `checker.test.ts` tests `0`, `120`, `121`, `120.5`, and 309-digit overflow, not `MAX_SAFE_INTEGER ± 1`. | Non-blocking for Issue #1/#2 scope; logged as future test backlog. |
| 6 | Tests | `src/checker.test.ts:1-137`; `src/validation.ts:27-35,52-54` | Medium | `INVALID_START`, `ENDS_AFTER_MIDNIGHT`, `isValidationError`, and React UI component tests are not yet covered. | **Confirmed** — verified `checker.test.ts` focuses on T1–T8, R1, and duration boundaries. | Out of scope for Issue #1/#2 (minimal diff rule); logged as future test backlog. |

---

## 8. Bounded Background-Agent Task & Safeguards Plan for Issue #2 (Task #08)

### Objective
Autonomously add focused regression tests for 121-minute duration validation (Issue #2) in an isolated sandbox and open a reviewable Pull Request without altering booking logic or production state.

### Scope & Sandbox Boundaries
- **Allowed Files (Write):** `src/checker.test.ts` only.
- **Allowed Files (Read-Only):** `src/validation.ts`, `src/checker.ts`, `src/availability.ts`, `package.json`, `AGENTS.md`.
- **Allowed Commands:** `npm ci`, `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, `git status`, `git diff`, `git checkout -b`, `git add`, `git commit`, `git push origin <feature-branch>`, `gh pr create`.
- **Runtime & Resource Limits:** Ephemeral container with no external network egress (except GitHub remote push/PR via scoped token), 5-minute wall-clock timeout, non-root user, fictional fixtures only.

### Explicit Prohibitions
- **No secrets or credentials** in code, logs, commits, or environment dumps.
- **No production access or deployment** (`vite preview` / local test runner only; no deploy commands).
- **No direct pushes or merges to `main`** (branch protection + human review gate required).
- **No mutations** to `src/availability.ts`, `src/checker.ts`, `package.json`, or `ROOM_A101` fixtures.

### Required Agent Deliverables
1. Isolated feature branch (e.g. `test/duration-121-regression`).
2. Minimal, focused `git diff` restricted to `src/checker.test.ts`.
3. Saved verbatim test logs (`npm test`, `npm run typecheck`, `npm run lint`, `npm run build`).
4. Draft/Open Pull Request referencing `Closes #2` with problem summary, diff summary, test output, and risk notes.

### Human Approval & Rollback Steps
- **Human Approval Gate:** A human reviewer must inspect the diff, verify no prohibited files were touched, confirm all tests pass, and submit a formal GitHub `APPROVE` review before merging.
- **Rollback Steps:**
  - *Before merge:* Close the PR and delete the remote feature branch (`git push origin --delete <branch>`).
  - *After merge:* Revert the merge commit safely on `main` (`git revert -m 1 <merge-sha>`), re-run `npm test && npm run typecheck && npm run lint && npm run build`, and push the revert commit.

---

## 9. Short Reflection: What Collaboration Prevented or Improved

Working with an independent human reviewer (Maksim Khan, `@yurililyn`) and a read-only multi-perspective AI reviewer directly improved both correctness and test quality even on a minimal validation change:
- **Prevented an edge-case UX bug:** Maksim caught that interpolating `${minutes}` on an oversized 309-digit numeric input would display `(entered Infinity minutes)`, leading to the `Number.isSafeInteger(minutes)` guard and a dedicated regression test.
- **Strengthened test validity:** Maksim identified that asserting immutability on an `Object.freeze`d fixture (`ROOM_A101`) only tested the freeze rather than proving `checkSlot` avoids mutating room state; switching to an unfrozen mutable `Room` copy with `structuredClone` closed that gap.
- **Clarified intentional behavior:** Documenting and pinning `120.5` format precedence prevented ambiguity about AC6, while the read-only AI review verified security/performance safety and surfaced clear, verified follow-up items (`MAX_SAFE_INTEGER` boundary and `ENDS_AFTER_MIDNIGHT` coverage) without bloating the PR diff.
