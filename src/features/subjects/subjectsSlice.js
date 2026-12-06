import { createSlice } from "@reduxjs/toolkit";
import { loggedOut } from "../auth/authSlice";

const initialSubjects = [
  { id: "math", name: "Mathematics", color: "#D28B69", icon: "∑" },
  { id: "physics", name: "Physics", color: "#78917A", icon: "◉" },
  { id: "computer", name: "Computer Science", color: "#C5A65A", icon: "</>" },
  { id: "biology", name: "Biology", color: "#8B9C78", icon: "✿" },
];

const subjectsSlice = createSlice({
  name: "subjects",
  initialState: initialSubjects,
  reducers: {
    subjectAdded: {
      reducer(state, action) { state.push(action.payload); },
      prepare(subject) {
        return { payload: { ...subject, id: crypto.randomUUID() } };
      },
    },
  },
  extraReducers(builder) {
    builder.addCase(loggedOut, () => initialSubjects);
  },
});

export const { subjectAdded } = subjectsSlice.actions;
export default subjectsSlice.reducer;
