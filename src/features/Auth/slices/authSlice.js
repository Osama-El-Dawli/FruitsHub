import {
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
} from '@reduxjs/toolkit';
import { authThunks, googleLoginUser, loginUser } from './authTunks';

const initialState = {
  user: null,
  loading: false,
  error: null,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: state => {
      state.user = null;
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addMatcher(isPending(...authThunks), state => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(isFulfilled(...authThunks), (state, action) => {
        state.loading = false;
        state.error = null;
        if (
          (action.type === loginUser.fulfilled.type ||
            action.type === googleLoginUser.fulfilled.type) &&
          action.payload
        )
          state.user = action.payload;
      })
      .addMatcher(isRejected(...authThunks), (state, action) => {
        state.loading = false;
        state.error = action.payload ?? action.error.message;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
