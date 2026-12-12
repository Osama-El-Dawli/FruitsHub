import { createAsyncThunk } from '@reduxjs/toolkit';
import { getCurrentCoords } from '../services/location';
import { fetchAddress } from '../services/geocoding';

export const SelectCurrentLocation = createAsyncThunk(
  'location/selectCurrent',
  async (_, { rejectWithValue }) => {
    let coords;
    try {
      coords = await getCurrentCoords();
    } catch (error) {
      return rejectWithValue(
        error.message === 'PERMISSION_DENIED'
          ? 'PERMISSION_DENIED'
          : 'GPS_ERROR',
      );
    }

    let address = null;
    try {
      address = await fetchAddress(coords);
    } catch {}

    return { coords, address, mode: 'current' };
  },
);
