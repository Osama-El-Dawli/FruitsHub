import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { Pressable } from 'react-native';

export default function CustomButton({ text, onPress, style }) {
  return (
    <Pressable style={[style, styles.btn]} onPress={onPress}>
      <Text style={styles.text}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: '#1B5E37',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center'
  },
  text: {
    fontSize: 16,
    color: '#fff',
    fontFamily: 'Cairo-Bold',
  },
});
