import { createAsyncThunk } from '@reduxjs/toolkit';
import { addMessage } from '../services/chatService';

export const sendMessage = createAsyncThunk(
  'chat/sendMessage',
  async ({ uid, text }, { rejectWithValue }) => {
    try {
      await addMessage(uid, text);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);