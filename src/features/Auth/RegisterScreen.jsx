import {
  View,
  Pressable,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import CustomHeader from '../../components/CustomHeader';
import RegisterForm from './components/RegisterForm';
import { useNavigation } from '@react-navigation/native';
import CustomLoadingModal from '../../components/CustomLoadingModal';
import useAuth from './hooks/useAuth';

export default function RegisterScreen() {
  const navigation = useNavigation();
  const { loading } = useAuth();
  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.container}>
        <CustomHeader title={'إنشاء حساب'} showBack />
        <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
          <ScrollView
            style={{ flexGrow: 1 }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <RegisterForm />
            <View style={styles.haveAccount}>
              <Text style={styles.text}>تمتلك حساب بالفعل؟</Text>
              <Pressable hitSlop={8} onPress={() => navigation.goBack()}>
                <Text style={[styles.text, { color: '#1B5E37' }]}>
                  {' '}
                  تسجيل الدخول
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
      <CustomLoadingModal visible={loading} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  haveAccount: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    fontFamily: 'Cairo-SemiBold',
    marginBottom: 24,
  },
});
