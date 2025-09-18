import { createSlice } from "@reduxjs/toolkit";

const INITIAL_STATE = {
  isLoggedIn: false,
  isAdminLoggedIn: false,
  userName: "",
};

const AuthSlicer = createSlice({
  name: "Auth",
  initialState: INITIAL_STATE,
  reducers: {
    login: (state) => {
      state.isLoggedIn = true;
    },
    logout: (state) => {
      state.isLoggedIn = false;
    },
    admin_login: (state) => {
      state.isAdminLoggedIn = true;
    },
    admin_logout: (state) => {
      state.isAdminLoggedIn = false;
    },
    set_user_name: (state,action) => {
      state.userName = action.payload;
    },
  },
});

export const { login, logout, admin_login, admin_logout, set_user_name } =
  AuthSlicer.actions;

export default AuthSlicer.reducer;
