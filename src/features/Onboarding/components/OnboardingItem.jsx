import { View, Text, StyleSheet, Pressable } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ON_BOARDING_KEY } from '../../../utils/consts';

function OnboardingItem({
  Background,
  Item,
  title,
  description,
  showBrand,
  skip,
}) {
  const navigation = useNavigation();

  return (
    <View>
      <View style={{ alignItems: 'center' }}>
        <Background width="100%" style={{ position: 'relative' }} />
        <Item style={{ position: 'absolute', bottom: 0 }} />
        {skip ? (
          <Pressable
            style={styles.skip}
            hitSlop={8}
            onPress={async () => {
              await AsyncStorage.setItem(ON_BOARDING_KEY, 'true');
              navigation.replace('login');
            }}
          >
            <Text style={styles.skipText}>تخط</Text>
          </Pressable>
        ) : null}
      </View>
      <View style={styles.textWrapper}>
        <Text style={styles.title}>{title}</Text>
        {showBrand ? (
          <>
            <Text style={[styles.title, { color: '#F4A91F' }]}>HUB </Text>
            <Text style={[styles.title, { color: '#1B5E37' }]}>Fruit</Text>
          </>
        ) : null}
      </View>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  skipText: {
    fontSize: 14,
    color: '#949D9E',
    fontFamily: 'Cairo-Regular',
  },
  skip: {
    position: 'absolute',
    top: 40,
    start: 20,
  },
  textWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 84,
    flexDirection: 'row',
    paddingHorizontal: 37,
  },
  title: {
    fontFamily: 'Cairo-Bold',
    fontSize: 24,
  },
  description: {
    paddingTop: 24,
    textAlign: 'center',
    paddingHorizontal: 37,
    fontSize: 14,
    fontFamily: 'Cairo-SemiBold',
  },
});

export default React.memo(OnboardingItem);
