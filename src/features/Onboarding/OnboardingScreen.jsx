import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import Background from '../../assets/svgs/page_view_item1_background.svg';
import Item from '../../assets/svgs/page_view_item1_image.svg';

export default function OnboardingScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ alignItems: 'center' }}>
        <Background style={{ position: 'relative' }} />
        <Item style={{ position: 'absolute', bottom: 0 }} />
        <Text style={styles.skip}>تخط</Text>
      </View>
      <View style={styles.textWrapper}>
        <Text style={styles.title}>مرحبًا بك في</Text>
        <Text style={[styles.title, { color: '#F4A91F' }]}>HUB </Text>
        <Text style={[styles.title, { color: '#1B5E37' }]}>Fruit</Text>
      </View>
      <Text style={styles.description}>
        اكتشف تجربة تسوق فريدة مع FruitHUB. استكشف مجموعتنا الواسعة من الفواكه
        الطازجة الممتازة واحصل على أفضل العروض والجودة العالية.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  skip: {
    fontSize: 14,
    fontFamily: 'Cairo-Regular',
    color: '#949D9E',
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
