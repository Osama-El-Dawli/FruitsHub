import { View, StyleSheet } from 'react-native';
import React from 'react';
import Logo from '../../assets/svgs/logo.svg';
import SplashTop from '../../assets/svgs/splash_top.svg';
import SplashBottom from '../../assets/svgs/splash_bottom.svg';

export default function SplashScreen() {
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
