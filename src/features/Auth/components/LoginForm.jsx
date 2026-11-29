import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import CustomTextInput from '../../../components/CustomTextInput';
import CustomButton from '../../../components/CustomButton';
import { Formik } from 'formik';
import { loginSchema } from '../schemas/loginSchema';

export default function LoginForm() {
  const initialValues = {
    email: '',
    password: '',
  };

  return (
    <View style={styles.container}>
      <Formik
        initialValues={initialValues}
        validationSchema={loginSchema}
        onSubmit={() => {}}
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
