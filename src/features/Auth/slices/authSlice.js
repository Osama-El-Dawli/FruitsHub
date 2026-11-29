import {
  createSlice,
  isFulfilled,
  isPending,
  isRejected,
} from '@reduxjs/toolkit';
import { authThunks } from './authTunks';

const initialState = {
  user: null,
  initialization: true,
  loading: false,
  profile: null,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.initialization = false;
      if (!action.payload) {
        state.profile = null;
      }
    },
    setProfile: (state, action) => {
      state.profile = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addMatcher(isPending(...authThunks), state => {
        state.loading = true;
      })
      .addMatcher(isFulfilled(...authThunks), state => {
        state.loading = false;
      })
      .addMatcher(isRejected(...authThunks), state => {
        state.loading = false;
      });
  },
});

export const { setUser, setProfile } = authSlice.actions;
export default authSlice.reducer;
