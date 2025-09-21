// src/redux/reducer/index.ts
import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import profileReducer from "./Profile.reducer";

const rootReducer = combineReducers({
  auth: authReducer,
  profile: profileReducer,
});

export default rootReducer;
