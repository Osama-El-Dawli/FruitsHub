import { View, Text, StyleSheet, Image } from 'react-native';
import React from 'react';
import { CairoBold, CairoRegular } from '../../../utils/fonts';
import { useSelector } from 'react-redux';

export default function ProfileHeader() {
  const { name, email } = useSelector(state => state.auth.user);
  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={require('../../../assets/images/profile_image.png')}
      />
      <View style={styles.profileInfo}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.email}>{email}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingTop: 24,
    alignItems: 'center',
    paddingBottom: 16,
  },
  image: {
    height: 70,
    width: 70,
    resizeMode: 'contain',
  },
  profileInfo: {
    paddingStart: 20,
  },
  name: {
    fontFamily: CairoBold,
    fontSize: 18,
  },
  email: {
    fontFamily: CairoRegular,
    fontSize: 14,
    color: '#888FA0',
  },
});
