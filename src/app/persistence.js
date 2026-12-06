import { store } from "./store";

let saveTimeout;

store.subscribe(() => {
  clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    const { tasks, subjects, sessions, ui } = store.getState();
    localStorage.setItem("twiga", JSON.stringify({ tasks, subjects, sessions, ui }));
  }, 500);
});
