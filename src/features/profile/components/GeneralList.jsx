import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import ProfileItem from './ProfileItem';
import Profile from '../../../assets/svgs/profile.svg';
import { CairoSemiBold } from '../../../utils/fonts';
import Heart from '../../../assets/svgs/heart.svg';
import Chat from '../../../assets/svgs/chat.svg';
import Cart from '../../../assets/svgs/green_cart.svg';
import { useNavigation } from '@react-navigation/native';

export default function GeneralList() {
  const nav = useNavigation();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>عام</Text>
      <ProfileItem ItemIcon={Profile} title={'الملف الشخصي'} />
      <ProfileItem
        onPress={() => nav.navigate('favorite')}
        ItemIcon={Heart}
        title={'المفضلة'}
      />
      <ProfileItem
        iconStyle={styles.cartIcon}
        ItemIcon={Cart}
        title={'المشتريات'}
        onPress={() => {
          nav.navigate('cart');
        }}
      />
      <ProfileItem
        onPress={() => {
          nav.navigate('chat');
        }}
        ItemIcon={Chat}
        title={'المحادثة'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 32,
  },
  title: {
    fontFamily: CairoSemiBold,
    fontSize: 16,
    paddingBottom: 16,
  },
  cartIcon: {
    transform: [{ scale: 1.5 }],
    marginStart: 6,
  },
});
