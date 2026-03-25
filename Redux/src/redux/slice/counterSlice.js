import { createSlice } from "@reduxjs/toolkit";
import { resetDestination } from "./destinationSlice";

const initialState = { count: 10 };

export const counterSlice = createSlice({
  name: "counter",
  initialState: initialState,
  reducers: {
    increment: (state) => {
      state.count += 1;
    },
    decrement: (state) => {
      state.count -= 1;
    },
    incrementMultipler: (state, action) => {
      state.count += parseInt(action.payload);
    },
    decrementMultipler: (state, action) => {
      state.count -= parseInt(action.payload);
    },
    resetCounter: (state) => {
      state.count = 10;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(resetDestination.toString(), (state) => {
      state.count = 10;
    });
  },
});

export const {
  increment,
  decrement,
  incrementMultipler,
  decrementMultipler,
  resetCounter,
} = counterSlice.actions;

export const counterReducer = counterSlice.reducer;
