import { View, Text, StyleSheet, Pressable } from 'react-native';
import React from 'react';
import { PRIMARY } from '../../../utils/colors';
import { CairoSemiBold } from '../../../utils/fonts';
import Logout from '../../../assets/svgs/logout.svg';

export default function LogoutBtn() {
  return (
    <Pressable style={styles.container}>
      <Text style={styles.text}>تسجيل الخروج</Text>
      <Logout style={styles.icon} />
    </Pressable>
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
