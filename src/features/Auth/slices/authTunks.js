import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  logOut,
  signIn,
  signInWithGoogle,
  signUp,
} from '../services/authService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { firebaseErrorHandler } from '../../../errors/firebaseErrorHandler';
import { createUserDoc, getUserDoc } from '../services/userService';
import { IS_LOGGED_IN_KEY } from '../../../utils/consts';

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

export const googleLoginUser = createAsyncThunk(
  'auth/googleLogin',
  async (_, { rejectWithValue }) => {
    try {
      const user = await signInWithGoogle();
      if (!user)
        return rejectWithValue('حدث خطأ أثناء تسجيل الدخول باستخدام جوجل');
      let userData = await getUserDoc(user.uid);
      if (!userData) {
        await createUserDoc(user.uid, {
          name: user.displayName,
          email: user.email,
          role: 'user',
        });
        userData = await getUserDoc(user.uid);
      }
      return userData;
    } catch (error) {
      return rejectWithValue(error);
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

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await logOut();
      await AsyncStorage.removeItem(IS_LOGGED_IN_KEY);
    } catch (error) {
      return rejectWithValue(firebaseErrorHandler(error));
    }
  },
);

export const authThunks = [
  loginUser,
  registerUser,
  googleLoginUser,
  logoutUser,
];
