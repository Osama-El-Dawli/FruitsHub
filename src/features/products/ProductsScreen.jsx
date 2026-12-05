import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useMemo } from 'react';
import CustomHeader from '../../components/CustomHeader';
import SearchBar from '../../components/SearchBar';
import BestSeller from '../Home/components/BestSeller';
import BestSellerList from '../Home/components/BestSellerList';

export default function ProductsScreen() {
  const ListHeaderComponent = useMemo(
    () => (
      <>
        <SearchBar />
        <BestSeller />
      </>
    ),
    [],
  );
  return (
    <SafeAreaView style={styles.container}>
      <View style={{ marginHorizontal: 16 }}>
        <CustomHeader title={'المنتجات'} style={{ paddingBottom: 16 }} />
      </View>
      <BestSellerList ListHeaderComponent={ListHeaderComponent} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
