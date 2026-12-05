import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import CustomHeader from '../../components/CustomHeader';
import BestSellerList from './components/BestSellerList';

export default function BestSellerScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader
        title={'الأكثر مبيعًا'}
        showBack
        style={{ marginHorizontal: 8 }}
      />
      <BestSellerList style={{ marginTop: 16 }} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 8,
  },
});
