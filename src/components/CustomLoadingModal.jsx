import {
  View,
  StyleSheet,
  ActivityIndicator,
  useWindowDimensions,
} from 'react-native';
import React from 'react';

export default function CustomLoadingModal({ visible }) {
  const { width, height } = useWindowDimensions();

  if (!visible) {
    return null;
  }

  return (
    <View style={[styles.overlay, { width, height }]} pointerEvents="auto">
      <ActivityIndicator size="large" color="#1B5E37" />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
});
