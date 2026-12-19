import { createSlice } from '@reduxjs/toolkit';

let nextToastId = 1;

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    toasts: [],
    sidebarOpen: false,
  },
  reducers: {
    addToast: {
      reducer(state, action) {
        state.toasts.push(action.payload);
        if (state.toasts.length > 4) state.toasts.shift();
      },
      prepare({ type = 'info', message }) {
        return { payload: { id: nextToastId++, type, message } };
      },
    },
    removeToast(state, action) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    closeSidebar(state) {
      state.sidebarOpen = false;
    },
  },
});

export const { addToast, removeToast, toggleSidebar, closeSidebar } =
  uiSlice.actions;
export default uiSlice.reducer;
