import { createSlice } from "@reduxjs/toolkit";
import { timerStopped } from "../timer/timerSlice";
import { loggedOut } from "../auth/authSlice";

const sessionsSlice = createSlice({
  name: "sessions",
  initialState: [],
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(timerStopped, (state, action) => {
        const { startedAt, stoppedAt, subjectId } = action.payload;
        if (!startedAt || !stoppedAt) return;
        state.unshift({
          id: crypto.randomUUID(),
          subjectId,
          startedAt,
          stoppedAt,
          durationMinutes: Math.max(1, Math.round((stoppedAt - startedAt) / 60000)),
        });
      })
      .addCase(loggedOut, () => []);
  },
});

export default sessionsSlice.reducer;
