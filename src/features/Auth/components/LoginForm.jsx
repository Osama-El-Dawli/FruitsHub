import { View, Text, StyleSheet } from 'react-native';
import React, { useCallback } from 'react';
import CustomTextInput from '../../../components/CustomTextInput';
import CustomButton from '../../../components/CustomButton';
import { Formik } from 'formik';
import { loginSchema } from '../schemas/loginSchema';
import useAuth from '../hooks/useAuth';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { IS_LOGGED_IN_KEY } from '../../../utils/consts';
import Toast from 'react-native-toast-message';

export default function LoginForm() {
  const navigation = useNavigation();
  const { login } = useAuth();
  const initialValues = {
    email: '',
    password: '',
  };

  const handleLogin = useCallback(
    async values => {
      try {
        await login(values);
        AsyncStorage.setItem(IS_LOGGED_IN_KEY, 'true');
        navigation.replace('main');
      } catch (error) {
        Toast.show({
          type: 'error',
          text1:
            typeof error === 'string'
              ? error
              : error?.message || 'حدث خطأ أثناء تسجيل الدخول',
        });
      }
    },
    [login, navigation],
  );

  return (
    <View style={styles.container}>
      <Formik
        initialValues={initialValues}
        validationSchema={loginSchema}
        onSubmit={handleLogin}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
        }) => (
          <>
            <CustomTextInput
              keyboardType="email-address"
              value={values.email}
              onBlur={handleBlur('email')}
              onChangeText={handleChange('email')}
              placeholder={'البريد الالكتروني'}
              error={touched.email ? errors.email : undefined}
            />
            <CustomTextInput
              onBlur={handleBlur('password')}
              onChangeText={handleChange('password')}
              value={values.password}
              placeholder={'كلمة المرور'}
              secure
              error={touched.password ? errors.password : undefined}
            />
            <CustomButton
              text={'تسجيل الدخول'}
              style={styles.btn}
              onPress={handleSubmit}
            />
          </>
        )}
      </Formik>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
  },
  btn: {
    marginVertical: 33,
  },
});
