import { View, Text, StyleSheet, FlatList } from 'react-native';
import React from 'react';
import { useSelector } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomHeader from '../../components/CustomHeader';
import ProductItem from '../../components/ProductItem';
import { CairoSemiBold } from '../../utils/fonts';

export default function FavoritesScreen() {
  const ids = useSelector(state => state.favorite.ids);
  const products = useSelector(state => state.products.products);

  const favorites = React.useMemo(
    () => products.filter(p => ids.includes(p.id)),
    [products, ids],
  );

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title={'المفضلة'} showBack />

      <FlatList
        data={favorites}
        keyExtractor={item => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.cell}>
            <ProductItem item={item} />
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>لا توجد منتجات في المفضلة</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  list: {
    paddingVertical: 16,
    flexGrow: 1,
  },
  row: {
    gap: 16,
  },
  cell: {
    flex: 1,
    marginBottom: 16,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontFamily: CairoSemiBold,
    fontSize: 16,
    color: '#616A6B',
  },
});
