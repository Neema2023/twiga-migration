# Twiga – Study Planner

Twiga (meaning *let's learn*) is a study planner built with React 19 and Redux Toolkit. It helps students organize tasks, manage subjects, track study sessions, and monitor their learning progress.

## Features

- Dashboard with study statistics.
- Create, complete, and delete tasks.
- Manage study subjects.
- Pomodoro study timer.
- Study session history.
- Weekly progress tracking.
- Light and dark mode.
- Demo authentication.

## Technologies

- React 19
- Redux Toolkit
- React Redux
- React Router DOM
- Tailwind CSS v4
- Lucide React
- Vite
- Local Storage

## State Management

The project migrated from Context API and `useReducer` to Redux Toolkit.

The application uses separate slices for:
- UI and theme
- Tasks
- Subjects
- Timer
- Sessions
- Authentication

Search and filter state are managed outside the global Redux store.

## Installation

```bash
git clone YOUR_REPOSITORY_URL
cd twiga-migration
npm install
npm run dev
```

Open the local URL provided by Vite.

## Project Team

1. ZANINKA Neema
2.

