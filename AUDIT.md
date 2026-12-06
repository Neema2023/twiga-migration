# Twiga Context Architecture Audit

## Before migration

The original application used one `AppContext` and one `useReducer` for tasks, subjects, search, filters, timer, sessions, theme and authentication.

### Performance observations

- Typing in search dispatches `SET_SEARCH`, changing the single Context value. Every mounted component that consumes this Context is eligible to re-render.
- A timer implementation that dispatches a global tick every second would cause the same broad Context update.
- The provider creates a new `{ state, dispatch }` object whenever its state changes.
- The reducer calls `Date.now()` for `START_TIMER`, making the reducer impure.
- Search and filter are short-lived UI state and do not need to be global.
- Persisting the entire state on every update writes search and timer-related state unnecessarily.
- Context does not provide a built-in action history comparable to Redux DevTools.

## State classification

| Field | Category | Placement |
|---|---|---|
| tasks | Client domain state | Redux |
| subjects | Client domain state | Redux |
| sessions | Client domain state | Redux |
| timer running/start/subject | Client domain state | Redux |
| elapsed timer display | Ephemeral UI state | Local component state |
| theme | Shared UI preference | Redux |
| user | Authentication state | Redux for this exercise |
| search | Ephemeral UI state | TaskList local state |
| filter | Navigational UI state | URL query parameter or local state |

## Measurements

Record actual React DevTools Profiler measurements from the Context baseline before migration. Do not invent commit times or render counts. See RESULTS.md.
