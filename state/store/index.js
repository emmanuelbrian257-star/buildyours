import { configureStore } from "@reduxjs/toolkit";
import globalReducer from "../lib/index";

export const makeStore = () => {
  const store = configureStore({
    reducer: {
      global: globalReducer,
    },
  });

  return store;
};
