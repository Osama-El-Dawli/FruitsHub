import { View, Text, StyleSheet, Pressable } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoBold, CairoRegular, CairoSemiBold } from '../../../utils/fonts';
import { PRIMARY, SECONDARY } from '../../../utils/colors';

export default function ProductDetailsInfo({ item }) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.info}>
          <Text style={styles.name}>{item.title}</Text>
          <Text style={styles.price}>{item.price} جنيه</Text>
        </View>
        <Pressable hitSlop={8} style={styles.btn}>
          <Icon color={'#fff'} name={'add'} size={24} />
        </Pressable>
        <Text style={styles.quantity}>0</Text>
        <Pressable
          hitSlop={8}
          style={[styles.btn, { backgroundColor: '#F3F5F7' }]}
        >
          <Icon color={'#000'} name={'remove'} size={24} />
        </Pressable>
      </View>
      <View style={[styles.row, { paddingTop: 12 }]}>
        <Icon name={'star'} size={20} color={'#FFC529'} />
        <Text style={styles.rating}>{item.rating}</Text>
      </View>
      <Text style={styles.description}>{item.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  info: {
    flex: 1,
  },
  name: {
    fontFamily: CairoBold,
    fontSize: 16,
    paddingBottom: 4,
  },
  price: {
    fontFamily: CairoBold,
    fontSize: 14,
    color: SECONDARY,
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
  rating: {
    fontFamily: CairoSemiBold,
    fontSize: 14,
    paddingHorizontal: 4,
  },
  description: {
    fontFamily: CairoRegular,
    fontSize: 14,
    color: '#979899',
    paddingHorizontal: 20,
    paddingTop: 8,
  },
});
