import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  destination: [
    {
      id: 1,
      name: "Paris",
      days: 5,
      fact: "Known as the city of light",
    },
    {
      id: 2,
      name: "Tokyo",
      days: 7,
      fact: "One of the most populated cities in the world",
    },
    {
      id: 3,
      name: "Cairo",
      days: 4,
      fact: "Home to the pyramids",
    },
  ],
  destinationSelected: null,
};

const destinationSlice = createSlice({
  name: "destination",
  initialState: initialState,
  reducers: {
    destinationClicked: (state, action) => {
      state.destinationSelected = action.payload;
      console.log(action);
    },
    resetDestination: (state) => {
      state.destinationSelected = null;
    },
  },
});

export const destinationReducer = destinationSlice.reducer;
export const { destinationClicked, resetDestination } =
  destinationSlice.actions;
