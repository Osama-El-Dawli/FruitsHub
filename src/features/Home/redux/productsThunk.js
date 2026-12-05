import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiService } from '../../../services/apiService';

export const getProducts = createAsyncThunk(
  'products/getProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await apiService.get('/products');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);
