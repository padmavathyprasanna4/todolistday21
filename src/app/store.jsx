import { configureStore } from "@reduxjs/toolkit";
import todolistReducer from "../features/TodolistSlice";

export const store = configureStore({
  reducer: {
    todos: todolistReducer,
  },
});
