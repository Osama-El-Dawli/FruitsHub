import { View, Text, StyleSheet, Pressable } from 'react-native';
import React, { useCallback, useState } from 'react';
import { PRIMARY } from '../../../utils/colors';
import { CairoSemiBold } from '../../../utils/fonts';
import Logout from '../../../assets/svgs/logout.svg';
import { useDispatch } from 'react-redux';
import { logoutUser } from '../../Auth/slices/authTunks';
import { resetTo } from '../../../navigation/navigationRef';
import LogoutModal from './LogoutModal';

export default function LogoutBtn() {
  const dispatch = useDispatch();
  const [visible, setVisible] = useState(false);

  const handleLogout = useCallback(async () => {
    setVisible(false);
    resetTo('login');
    await dispatch(logoutUser()).unwrap();
  }, [dispatch]);

  return (
    <>
      <Pressable
        onPress={() => {
          setVisible(true);
        }}
        style={styles.container}
      >
        <Text style={styles.text}>تسجيل الخروج</Text>
        <Logout style={styles.icon} />
      </Pressable>
      <LogoutModal
        onConfirm={handleLogout}
        visible={visible}
        onCancel={() => {
          setVisible(false);
        }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 'auto',
    marginBottom: 32,
    backgroundColor: '#EBF9F1',
    alignItems: 'center',
    paddingVertical: 12,
    position: 'relative',
    justifyContent: 'center',
  },
  text: {
    color: PRIMARY,
    fontFamily: CairoSemiBold,
    fontSize: 16,
  },
  icon: {
    position: 'absolute',
    end: 50,
  },
});
