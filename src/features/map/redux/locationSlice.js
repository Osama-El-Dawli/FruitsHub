import { createSlice } from '@reduxjs/toolkit';
import { SelectCurrentLocation } from './locationThunk';

const initialState = {
  coords: null,
  address: null,
  mode: null,
  loading: false,
  error: null,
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
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(SelectCurrentLocation.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(SelectCurrentLocation.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.coords = action.payload.coords;
        state.address = action.payload.address;
        state.mode = action.payload.mode;
      })
      .addCase(SelectCurrentLocation.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      });
  },
});

export const { setDeliveryLocation, clearDeliveryLocation } =
  locationSlice.actions;

export default locationSlice.reducer;
