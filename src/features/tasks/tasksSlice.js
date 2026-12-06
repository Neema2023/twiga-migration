import { createSlice } from "@reduxjs/toolkit";
import { loggedOut } from "../auth/authSlice";

const initialTasks = [
  { id: "t1", title: "Finish quadratic equations", subjectId: "math", dueDate: "2026-12-08", priority: "High", done: false, createdAt: "2026-12-04T08:00:00.000Z" },
  { id: "t2", title: "Review Newton's laws", subjectId: "physics", dueDate: "2026-12-09", priority: "Medium", done: false, createdAt: "2026-12-04T09:00:00.000Z" },
  { id: "t3", title: "Build a JavaScript function", subjectId: "computer", dueDate: "2026-12-05", priority: "High", done: true, createdAt: "2026-12-03T10:00:00.000Z" },
  { id: "t4", title: "Read cell biology notes", subjectId: "biology", dueDate: "2026-12-10", priority: "Low", done: false, createdAt: "2026-12-05T11:00:00.000Z" },
];

const tasksSlice = createSlice({
  name: "tasks",
  initialState: initialTasks,
  reducers: {
    taskAdded: {
      reducer(state, action) { state.unshift(action.payload); },
      prepare(task) {
        return { payload: { ...task, id: crypto.randomUUID(), done: false, createdAt: new Date().toISOString() } };
      },
    },
    taskToggled(state, action) {
      const task = state.find((item) => item.id === action.payload);
      if (task) task.done = !task.done;
    },
    taskDeleted(state, action) {
      return state.filter((task) => task.id !== action.payload);
    },
  },
  extraReducers(builder) {
    builder.addCase(loggedOut, () => initialTasks);
  },
});

export const { taskAdded, taskToggled, taskDeleted } = tasksSlice.actions;
export default tasksSlice.reducer;
