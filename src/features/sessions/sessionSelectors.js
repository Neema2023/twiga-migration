import { createSelector } from "@reduxjs/toolkit";

export const selectMinutesPerSubjectThisWeek = createSelector(
  [(state) => state.sessions],
  (sessions) => {
    const now = new Date();
    const day = now.getDay();
    const monday = new Date(now);
    monday.setDate(now.getDate() - ((day + 6) % 7));
    monday.setHours(0, 0, 0, 0);
    const totals = {};
    sessions.forEach((session) => {
      if (new Date(session.startedAt) >= monday) {
        totals[session.subjectId] = (totals[session.subjectId] || 0) + session.durationMinutes;
      }
    });
    return totals;
  }
);
