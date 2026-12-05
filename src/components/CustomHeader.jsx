import { View, Text, StyleSheet, Pressable } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

export default function CustomHeader({ title, showBack, style }) {
  const navigation = useNavigation();
  return (
    <View style={[styles.container, style]}>
      {showBack ? (
        <Pressable onPress={() => navigation.goBack()}>
          <Icon style={styles.icon} name={'arrow-back-ios-new'} size={24} />
        </Pressable>
      ) : null}
      <View style={{ flex: 1 }} />
      <Text style={styles.title}>{title}</Text>
      <View style={{ flex: 1 }} />
      <View />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 16,
  },
  title: {
    fontSize: 20,
    fontFamily: 'Cairo-Bold',
  },
  icon: {
    transform: [{ rotate: '180deg' }],
  },
});
