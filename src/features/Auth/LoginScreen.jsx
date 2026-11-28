import {
  View,
  Text,
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import CustomHeader from '../../components/CustomHeader';
import LoginForm from './components/LoginForm';
import { useNavigation } from '@react-navigation/native';

export default function LoginScreen() {
  const navigation = useNavigation();
  return (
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
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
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
});
