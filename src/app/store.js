import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "../features/ui/uiSlice";
import tasksReducer from "../features/tasks/tasksSlice";
import subjectsReducer from "../features/subjects/subjectsSlice";
import timerReducer from "../features/timer/timerSlice";
import sessionsReducer from "../features/sessions/sessionsSlice";
import authReducer from "../features/auth/authSlice";

function loadPersistedState() {
  try {
    const saved = JSON.parse(localStorage.getItem("twiga"));
    if (!saved) return undefined;
    return {
      ui: saved.ui,
      tasks: saved.tasks,
      subjects: saved.subjects,
      sessions: saved.sessions,
    };
  } catch {
    return undefined;
  }
}

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    tasks: tasksReducer,
    subjects: subjectsReducer,
    timer: timerReducer,
    sessions: sessionsReducer,
    auth: authReducer,
  },
  preloadedState: loadPersistedState(),
});

export default store;
