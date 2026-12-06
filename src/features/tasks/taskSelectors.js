import { createSelector } from "@reduxjs/toolkit";

const selectTasks = (state) => state.tasks;

export const makeSelectTasksBySubject = (subjectId) =>
  createSelector([selectTasks], (tasks) =>
    tasks.filter((task) => task.subjectId === subjectId)
  );

export const selectCompletedCount = createSelector(
  [selectTasks],
  (tasks) => tasks.filter((task) => task.done).length
);

export const selectOverdueTasks = createSelector(
  [selectTasks],
  (tasks) => {
    const today = new Date().toISOString().slice(0, 10);
    return tasks.filter((task) => !task.done && task.dueDate < today);
  }
);
