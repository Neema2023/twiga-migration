import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
    name: "ui",

    initialState: {
        theme: localStorage.getItem("twiga-theme") || "light",
    },

    reducers: {
        themeToggled(state) {
            state.theme = state.theme === "dark" ? "light" : "dark";
        },

        themeSet(state, action) {
            state.theme = action.payload;
        },
    },
});

export const { themeToggled, themeSet } = uiSlice.actions;

export default uiSlice.reducer;