import { createAsyncThunk } from '@reduxjs/toolkit';
import { signIn, signUp } from '../services/authService';
import { firebaseErrorHandler } from '../../../errors/firebaseErrorHandler';
import { createUserDoc, getUserDoc } from '../services/userService';

export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const user = await signIn(email, password);
      const userData = await getUserDoc(user.uid);
      if (!userData) return rejectWithValue('هذا المستخدم غير موجود');
      return userData;
    } catch (error) {
      return rejectWithValue(firebaseErrorHandler(error));
    }
  },
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const user = await signUp(email, password);
      await createUserDoc(user.uid, {
        name: name.trim(),
        email: email.trim(),
        role: 'user',
      });
      return user;
    } catch (error) {
      return rejectWithValue(firebaseErrorHandler(error));
    }
  },
);

export const authThunks = [loginUser, registerUser];
