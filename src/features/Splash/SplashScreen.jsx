import { View, StyleSheet } from 'react-native';
import React, { useEffect } from 'react';
import Logo from '../../assets/svgs/logo.svg';
import SplashTop from '../../assets/svgs/splash_top.svg';
import SplashBottom from '../../assets/svgs/splash_bottom.svg';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { IS_LOGGED_IN_KEY, ON_BOARDING_KEY } from '../../utils/consts';
import { getAuth } from '@react-native-firebase/auth';
import { getUserDoc } from '../Auth/services/userService';
import { useDispatch } from 'react-redux';
import { setUser } from '../Auth/slices/authSlice';

export default function SplashScreen() {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  useEffect(() => {
    const timer = setTimeout(async () => {
      const visited = await AsyncStorage.getItem(ON_BOARDING_KEY);
      if (visited) {
        const isLoggedIn = await AsyncStorage.getItem(IS_LOGGED_IN_KEY);
        const firebaseUser = getAuth().currentUser;

        if (isLoggedIn === 'true' && firebaseUser) {
          const userData = await getUserDoc(firebaseUser.uid);
          if (userData) {
            dispatch(setUser(userData));
            navigation.replace('main');
            return;
          }
        } else {
          navigation.replace('login');
        }
      } else {
        navigation.replace('onboarding');
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <SplashTop style={styles.top} />
      <Logo />
      <SplashBottom width={'100%'} style={styles.bottom} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  top: {
    position: 'absolute',
    top: 0,
    end: 0,
  },
  bottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
});
