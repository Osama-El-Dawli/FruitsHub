import { View, Text, StyleSheet, Pressable } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoSemiBold } from '../../../utils/fonts';

export default function ProfileItem({ ItemIcon, title, onPress, iconStyle }) {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <ItemIcon style={iconStyle} />
      <Text style={styles.text}>{title}</Text>
      <Icon
        
        color={'#0C0D0D'}
        name={'arrow-back-ios-new'}
        size={24}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 16,
    borderBottomWidth: 1,
    alignItems: 'center',
    borderBottomColor: '#F2F3F3',
  },
  text: {
    paddingHorizontal: 12,
    color: '#949D9E',
    fontFamily: CairoSemiBold,
    fontSize: 14,
    flex: 1,
  },
});
