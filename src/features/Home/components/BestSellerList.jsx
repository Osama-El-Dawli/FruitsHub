import {
  View,
  StyleSheet,
  ActivityIndicator,
  Text,
  Pressable,
  BackHandler,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import ProductItem from '../../../components/ProductItem';
import { useDispatch, useSelector } from 'react-redux';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CairoRegular } from '../../../utils/fonts';
import { PRIMARY } from '../../../utils/colors';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { getProducts } from '../redux/productsThunk';
import { BottomSheetBackdrop, BottomSheetModal } from '@gorhom/bottom-sheet';
import ProductDetails from '../ProductDetails';

export default function BestSellerList({ style, ListHeaderComponent }) {
  const { products, loading, error } = useSelector(state => state.products);

  const dispatch = useDispatch();

  const bottomSheetRef = useRef(null);
  const snapPoints = useMemo(() => ['65%', '90%'], []);
  const isSheetOpen = useRef(false);

  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (isSheetOpen.current) {
          bottomSheetRef.current.dismiss();
          return true;
        }
        return false;
      },
    );
    return () => subscription.remove();
  }, []);

  const fetchProducts = useCallback(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const openProductDetails = useCallback(product => {
    setSelectedProduct(product);
    bottomSheetRef.current?.present();
  }, []);

  const closeProductDetails = useCallback(() => {
    bottomSheetRef.current?.dismiss();
  }, []);

  const renderBackdrop = useCallback(
    props => (
      <BottomSheetBackdrop
        {...props}
        style={styles.bottomSheetBackdrop}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        pressBehavior={'close'}
      />
    ),
    [],
  );

  const renderItem = useCallback(
    ({ item, index }) => (
      <Animated.View
        entering={
          index <= 8
            ? FadeInDown.springify()
                .delay(index * 100)
                .duration(800)
            : undefined
        }
      >
        <Pressable onPress={() => openProductDetails(item)}>
          <View
            style={[
              styles.cell,
              index % 2 === 0 ? styles.first : styles.second,
            ]}
          >
            <ProductItem item={item} />
          </View>
        </Pressable>
      </Animated.View>
    ),
    [openProductDetails],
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
    <>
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

      <BottomSheetModal
        ref={bottomSheetRef}
        backdropComponent={renderBackdrop}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose
        enableDynamicSizing={false}
        backgroundStyle={styles.sheetBackground}
        handleIndicatorStyle={styles.handle}
        onDismiss={() => {
          isSheetOpen.current = false;
          setSelectedProduct(null);
        }}
        onChange={index => {
          isSheetOpen.current = index >= 0;
        }}
      >
        {selectedProduct && (
          <ProductDetails
            product={selectedProduct}
            onClose={closeProductDetails}
          />
        )}
      </BottomSheetModal>
    </>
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
  sheetBackground: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  handle: {
    backgroundColor: '#aaa',
    width: 45,
  },
  bottomSheetBackdrop: {
    backgroundColor: '#4b4b4b63',
  },
});
