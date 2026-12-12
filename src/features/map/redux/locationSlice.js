import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  coords: null,
  address: null,
  mode: null,
};

const locationSlice = createSlice({
  name: 'location',
  initialState,
  reducers: {
    setDeliveryLocation: (state, action) => {
      state.coords = action.payload.coords;
      state.address = action.payload.address;
      state.mode = action.payload.mode;
    },
    clearDeliveryLocation: state => {
      state.coords = null;
      state.address = null;
      state.mode = null;
    },
  },
});

export const { setDeliveryLocation, clearDeliveryLocation } =
  locationSlice.actions;

export default locationSlice.reducer;
