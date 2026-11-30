import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, loginUser } from '../slices/authTunks';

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

  return { user, loading, error, login, register };
}
