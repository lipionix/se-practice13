# Smart Campus Room Availability Checker

Standalone code-based Smart Campus Room Availability Checker for Software Engineering Practice #13 (Team Workflow and Collaboration).

Enter a start time (`HH:MM`), duration (minutes), and room status to check availability for Room A101. All booking data is fictional and read-only.

## Acceptance Criteria

- **AC1:** Start time is in the future (relative to fixed reference time `09:00`).
- **AC2:** Duration is `> 0` and `<= 120` minutes.
- **AC3:** Overlapping bookings are unavailable.
- **AC4:** Blocked room is unavailable.
- **AC5:** Result is clear; existing bookings remain unchanged.
- **AC6:** Invalid inputs show understandable feedback.

## Project Structure

| File | Layer |
| --- | --- |
| `src/validation.ts` | Input validation (start time, duration) |
| `src/availability.ts` | Fictional room/booking fixtures, time parsing, and overlap check |
| `src/checker.ts` | Core contract: `checkSlot(input) -> { available, reasonCode, message }` |
| `src/App.tsx`, `src/App.css` | Responsive UI (down to 375 px) |
| `src/checker.test.ts` | Automated test suite (T1–T8 and regression tests) |

## Setup & Running Locally

Requires Node.js (v20+) and npm.

```bash
# Install dependencies cleanly from lockfile
npm ci

# Start local development server
npm run dev
```

## Testing & Verification

```bash
# Run unit & regression tests
npm test

# Type-check with TypeScript
npm run typecheck

# Lint with ESLint
npm run lint

# Build for production
npm run build
```
