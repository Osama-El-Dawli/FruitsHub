import { View, StyleSheet } from 'react-native';
import React from 'react';
import CustomTextInput from '../../../components/CustomTextInput';
import CustomButton from '../../../components/CustomButton';
import { Formik } from 'formik';
import { registerSchema } from '../schemas/registerSchema';

export default function RegisterForm() {
  const initialValues = {
    name: '',
    email: '',
    password: '',
  };
  return (
    <View style={styles.container}>
      <Formik
        initialValues={initialValues}
        validationSchema={registerSchema}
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
              value={values.name}
              onBlur={handleBlur('name')}
              onChangeText={handleChange('name')}
              placeholder={'الاسم'}
              error={touched.name ? errors.name : undefined}
            />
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
