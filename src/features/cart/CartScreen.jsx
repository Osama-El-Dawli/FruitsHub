import { View, Text, StyleSheet, Pressable, BackHandler } from 'react-native';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomHeader from '../../components/CustomHeader';
import { PRIMARY } from '../../utils/colors';
import { CairoRegular } from '../../utils/fonts';
import { FlashList } from '@shopify/flash-list';
import CartItem from './components/CartItem';
import CustomButton from '../../components/CustomButton';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { BottomSheetModal, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import ProductDetails from '../Home/ProductDetails';

export default function CartScreen() {
  const cartItems = useSelector(state => state.cart.items);
  const nav = useNavigation();

  const bottomSheetRef = useRef(null);
  const snapPoints = useMemo(() => ['65%', '90%'], []);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const isSheetOpen = useRef(false);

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
        pressBehavior="close"
      />
    ),
    [],
  );

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title={'السلة'} />
      <View style={styles.topBanner}>
        <Text style={styles.bannerText}>
          لديك {cartItems.length} منتجات في سلة التسوق
        </Text>
      </View>
      {cartItems.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>لا يوجد منتجات بالسلة</Text>
        </View>
      ) : (
        <FlashList
          style={styles.list}
          data={cartItems}
          keyExtractor={(item, index) => String(item?.id ?? index)}
          renderItem={({ item, index }) => (
            <Animated.View
              entering={FadeInDown.springify()
                .delay(100 * index)
                .duration(600)}
            >
              <Pressable onPress={() => openProductDetails(item)}>
                <CartItem item={item} />
              </Pressable>
            </Animated.View>
          )}
        />
      )}
      <CustomButton
        disabled={cartItems.length === 0}
        text={'الدفع'}
        style={[
          styles.btn,
          cartItems.length === 0 && { backgroundColor: '#55a2754c' },
        ]}
        onPress={() => {
          nav.navigate('locationOptions');
        }}
      />

      <BottomSheetModal
        ref={bottomSheetRef}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose
        enableDynamicSizing={false}
        backdropComponent={renderBackdrop}
        backgroundStyle={styles.sheetBackground}
        handleIndicatorStyle={styles.handle}
        onChange={index => {
          isSheetOpen.current = index >= 0;
        }}
        onDismiss={() => {
          isSheetOpen.create = false;
          setSelectedProduct(null);
        }}
      >
        {selectedProduct && (
          <ProductDetails
            product={selectedProduct}
            onClose={closeProductDetails}
          />
        )}
      </BottomSheetModal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBanner: {
    backgroundColor: '#EBF9F1',
    alignItems: 'center',
    padding: 10,
    marginTop: 20,
  },
  bannerText: {
    color: PRIMARY,
    fontFamily: CairoRegular,
    fontSize: 14,
  },
  list: {
    marginTop: 24,
  },
  btn: {
    margin: 16,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontFamily: CairoRegular,
    fontSize: 16,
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
