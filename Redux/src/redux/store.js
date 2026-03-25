import { configureStore } from "@reduxjs/toolkit";
import { counterReducer } from "./slice/counterSlice";
import { destinationReducer } from "./slice/destinationSlice";

export const store = configureStore({
  reducer: {
    // Add your reducers here
    counterStore: counterReducer,
    destinationStore: destinationReducer,
  },
});
console.log("Redux Store Initialized:", store.getState());
