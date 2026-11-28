import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import CustomTextInput from '../../../components/CustomTextInput';
import CustomButton from '../../../components/CustomButton';

export default function LoginForm() {
  return (
    <View style={styles.container}>
      <CustomTextInput placeholder={'البريد الالكتروني'} />
      <CustomTextInput placeholder={'كلمة المرور'} secure />
      <CustomButton text={'تسجيل الدخول'} style={styles.btn} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
  },
  btn: {
    marginVertical: 33,
  },
});
