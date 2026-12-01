import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, loginUser, googleLoginUser } from '../slices/authTunks';

export default function useAuth() {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector(state => state.auth);

  const login = useCallback(
    async credentials => {
      return await dispatch(loginUser(credentials)).unwrap();
    },
    [dispatch],
  );

  const register = useCallback(
    async userData => {
      return await dispatch(registerUser(userData)).unwrap();
    },
    [dispatch],
  );

  const googleLogin = useCallback(async () => {
    return await dispatch(googleLoginUser()).unwrap();
  }, [dispatch]);

  return { user, loading, error, login, register, googleLogin };
}
