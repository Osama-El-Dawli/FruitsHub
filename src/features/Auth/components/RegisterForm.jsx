import { View, StyleSheet, Alert } from 'react-native';
import React, { useCallback } from 'react';
import CustomTextInput from '../../../components/CustomTextInput';
import CustomButton from '../../../components/CustomButton';
import { Formik } from 'formik';
import { registerSchema } from '../schemas/registerSchema';
import { useNavigation } from '@react-navigation/native';
import useAuth from '../hooks/useAuth';
import Toast from 'react-native-toast-message';

export default function RegisterForm() {
  const { register } = useAuth();
  const navigation = useNavigation();
  const initialValues = {
    name: '',
    email: '',
    password: '',
  };
  const handleRegister = useCallback(
    async values => {
      try {
        await register(values);
        Toast.show({
          type: 'success',
          text1: 'تم إنشاء الحساب بنجاح، سجل دخولك الآن.',
        });

        navigation.goBack();
      } catch (error) {
        Toast.show({
          type: 'error',
          text1: error.message || 'حدث خطأ أثناء إنشاء الحساب',
        });
      }
    },
    [register, navigation],
  );
  return (
    <View style={styles.container}>
      <Formik
        initialValues={initialValues}
        validationSchema={registerSchema}
        onSubmit={handleRegister}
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
              value={values.name}
              onBlur={handleBlur('name')}
              onChangeText={handleChange('name')}
              placeholder={'الاسم'}
              error={touched.name ? errors.name : undefined}
            />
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
              text={'إنشاء حساب'}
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
    marginTop: 24,
  },
  btn: {
    marginVertical: 33,
  },
});
