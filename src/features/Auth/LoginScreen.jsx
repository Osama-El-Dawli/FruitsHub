import {
  View,
  Text,
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Google from '../../assets/svgs/google_icon.svg';
import React, { useCallback } from 'react';
import CustomHeader from '../../components/CustomHeader';
import LoginForm from './components/LoginForm';
import { useNavigation } from '@react-navigation/native';
import { CairoSemiBold } from '../../utils/fonts';
import useAuth from './hooks/useAuth';
import Toast from 'react-native-toast-message';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomLoadingModal from '../../components/CustomLoadingModal';
import { IS_LOGGED_IN_KEY } from '../../utils/consts';

export default function LoginScreen() {
  const navigation = useNavigation();
  const { loading, googleLogin } = useAuth();

  const handleGoogleLogin = useCallback(async () => {
    try {
      const userData = await googleLogin();
      if (userData) {
        AsyncStorage.setItem(IS_LOGGED_IN_KEY, 'true');
        navigation.replace('main');
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: typeof error === 'string'
          ? error
          : error?.message || 'حدث خطأ أثناء تسجيل الدخول',
      });
    }
  }, [googleLogin, navigation]);

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.container}>
        <CustomHeader title={'تسجيل الدخول'} />
        <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
          <ScrollView
            style={{ flexGrow: 1 }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <LoginForm />
            <View style={styles.haveAccount}>
              <Text style={styles.text}>لا تمتلك حساب؟</Text>
              <Pressable
                hitSlop={8}
                onPress={() => navigation.navigate('register')}
              >
                <Text style={[styles.text, { color: '#1B5E37' }]}>
                  {' '}
                  قم بإنشاء حساب
                </Text>
              </Pressable>
            </View>
            <View style={styles.orWrapper}>
              <View style={styles.line} />
              <Text style={styles.or}>أو</Text>
              <View style={styles.line} />
            </View>
            <Pressable
              onPress={handleGoogleLogin}
              style={styles.googleContainer}
            >
              <Google />
              <Text style={styles.googleText}>تسجيل بواسطة جوجل</Text>
            </Pressable>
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
    backgroundColor: '#fff',
    paddingHorizontal: 16,
  },
  haveAccount: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    fontFamily: 'Cairo-SemiBold',
  },
  orWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 16,
  },
  or: {
    paddingHorizontal: 16,
    fontSize: 16,
    fontFamily: CairoSemiBold,
  },
  line: { flex: 1, height: 1, backgroundColor: '#DDDFDF' },
  googleContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#DDDFDF',
    borderRadius: 16,
    padding: 16,
    marginVertical: 16,
  },
  googleText: {
    fontSize: 16,
    fontFamily: CairoSemiBold,
    marginHorizontal: 'auto',
  },
});
