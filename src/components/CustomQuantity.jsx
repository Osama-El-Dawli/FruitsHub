import { View, Text, StyleSheet, Pressable } from 'react-native';
import React from 'react';
import { PRIMARY } from '../utils/colors';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoBold } from '../utils/fonts';

export default function CustomQuantity({
  style,
  quantity = 0,
  onIncrease,
  onDecrease,
}) {
  return (
    <View style={[styles.container, style]}>
      <Pressable onPress={onIncrease} hitSlop={8} style={styles.btn}>
        <Icon color={'#fff'} name={'add'} size={24} />
      </Pressable>
      <Text style={styles.quantity}>{quantity}</Text>
      <Pressable
        onPress={onDecrease}
        hitSlop={8}
        style={[styles.btn, { backgroundColor: '#F3F5F7' }]}
      >
        <Icon color={'#000'} name={'remove'} size={24} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  btn: {
    backgroundColor: PRIMARY,
    borderRadius: 100,
    padding: 4,
  },
  quantity: {
    fontSize: 16,
    fontFamily: CairoBold,
    paddingHorizontal: 10,
  },
});
