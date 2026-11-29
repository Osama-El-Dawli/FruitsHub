import { createAsyncThunk } from '@reduxjs/toolkit';
import { signIn, signUp } from '../../../services/authService';
import { firebaseErrorHandler } from '../../../errors/firebaseErrorHandler';
import { createUserDoc } from '../../../services/userService';

export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValues }) => {
    try {
      await signIn(email, password);
    } catch (error) {
      return rejectWithValues(firebaseErrorHandler(error));
    }
  },
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async ({ name, email, password }, { rejectWithValues }) => {
    try {
      const user = await signUp(email, password);
      await createUserDoc(user.uid, {
        name: name.trim(),
        email: email.trim(),
        role: 'user',
      });
    } catch {
      return rejectWithValues(firebaseErrorHandler(error));
    }
  },
);

export const authThunks = [loginUser, registerUser];
