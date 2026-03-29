import { createSlice } from "@reduxjs/toolkit";
import { loginUser, registerUser, getUserMe } from "./auth.service";

const authReducer = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: false,
    authChecked: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.authChecked = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.authChecked = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.authChecked = true;
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.authChecked = true;
        // state.user = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.authChecked = true;
      })
      .addCase(getUserMe.pending, (state) => {
        state.loading = true;
      })
      .addCase(getUserMe.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.authChecked = true;
      })
      .addCase(getUserMe.rejected, (state) => {
        state.loading = false;
        state.user = null;
        state.authChecked = true;
      });
  },
});

export const { logout } = authReducer.actions;
export default authReducer.reducer;
