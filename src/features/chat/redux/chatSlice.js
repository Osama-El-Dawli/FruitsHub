import { createSlice } from '@reduxjs/toolkit';
import { sendMessage } from './chatThunk';

const initialState = {
  messages: [],
  loading: true,
  error: null,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setMessages: (state, action) => {
      state.messages = action.payload;
      state.loading = false;
    },
    setChatError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(sendMessage.rejected, (state, action) => {
        state.error = action.payload ?? 'تعذر إرسال الرسالة';
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.error = null;
      });
  },
});

export const { setMessages, setChatError } = chatSlice.actions;
export default chatSlice.reducer;
