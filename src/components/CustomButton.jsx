import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { Pressable } from 'react-native';
import { PRIMARY } from '../utils/colors';

export default function CustomButton({ text, onPress, style, disabled }) {
  return (
    <Pressable
      style={[styles.btn, style]}
      disabled={disabled}
      onPress={onPress}
    >
      <Text style={styles.text}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: PRIMARY,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
    color: '#fff',
    fontFamily: 'Cairo-Bold',
  },
});
