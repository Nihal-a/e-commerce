import { configureStore } from "@reduxjs/toolkit";
import AuthReducer from "./AuthReducer";

export const Store = configureStore({
  reducer: {
    auth: AuthReducer,
  },
});
