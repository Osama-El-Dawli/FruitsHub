import { View, StyleSheet } from 'react-native';
import React, { useEffect } from 'react';
import Logo from '../../assets/svgs/logo.svg';
import SplashTop from '../../assets/svgs/splash_top.svg';
import SplashBottom from '../../assets/svgs/splash_bottom.svg';
import { useNavigation } from '@react-navigation/native';

export default function SplashScreen() {
  const navigation = useNavigation();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('onboarding');
    }, 600);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <SplashTop style={styles.top} />
      <Logo />
      <SplashBottom style={styles.bottom} />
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
