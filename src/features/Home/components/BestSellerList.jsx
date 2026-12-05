import {
  View,
  StyleSheet,
  ActivityIndicator,
  Text,
  Pressable,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import ProductItem from '../../../components/ProductItem';
import { useDispatch, useSelector } from 'react-redux';
import { useCallback, useEffect, useMemo } from 'react';
import { getProducts } from '../redux/productsThunk';
import { CairoRegular } from '../../../utils/fonts';
import { PRIMARY } from '../../../utils/colors';
import { useNavigation } from '@react-navigation/native';

export default function BestSellerList({ style, ListHeaderComponent }) {
  const { products, loading, error } = useSelector(state => state.products);
  const dispatch = useDispatch();
  const nav = useNavigation();

  const fetchProducts = useCallback(() => {
    dispatch(getProducts());
  }, [dispatch]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const renderItem = useCallback(
    ({ item, index }) => (
      <Pressable
        onPress={() => {
          nav.navigate('productDetails', { product: item });
        }}
      >
        <View
          style={[styles.cell, index % 2 === 0 ? styles.first : styles.second]}
        >
          <ProductItem item={item} />
        </View>
      </Pressable>
    ),
    [],
  );

  const renderEmpty = useMemo(() => {
    if (loading) {
      return (
        <View style={styles.centeredView}>
          <ActivityIndicator size="large" />
        </View>
      );
    }
    if (error) {
      return (
        <View style={styles.centeredView}>
          <Text style={styles.error}>{String(error)}</Text>
          <Pressable onPress={fetchProducts}>
            <Text style={styles.retry}>Retry</Text>
          </Pressable>
        </View>
      );
    }
    return null;
  }, [loading, error, fetchProducts]);

  return (
    <FlashList
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={renderEmpty}
      data={products}
      style={[{ marginHorizontal: 16 }, style]}
      numColumns={2}
      showsVerticalScrollIndicator={false}
      keyExtractor={(item, index) => String(item?.id ?? index)}
      renderItem={renderItem}
    />
  );
}

const styles = StyleSheet.create({
  cell: { flex: 1, marginBottom: 16 },
  first: { marginEnd: 8 },
  second: { marginStart: 8 },
  centeredView: {
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    color: 'red',
    fontSize: 16,
    fontFamily: CairoRegular,
  },
  retry: {
    backgroundColor: PRIMARY,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginTop: 10,
    color: '#fff',
    fontSize: 16,
    fontFamily: CairoRegular,
  },
});
