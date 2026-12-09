import { View, Text, StyleSheet, Pressable } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomHeader from '../../components/CustomHeader';
import { PRIMARY } from '../../utils/colors';
import { CairoRegular } from '../../utils/fonts';
import { FlashList } from '@shopify/flash-list';
import CartItem from './components/CartItem';
import CustomButton from '../../components/CustomButton';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { resetCart } from './redux/cartSlice';

export default function CartScreen() {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const nav = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title={'السلة'} />
      <View style={styles.topBanner}>
        <Text style={styles.bannerText}>
          لديك {cartItems.length} منتجات في سلة التسوق
        </Text>
      </View>
      (
      {cartItems.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>لا يوجد منتجات بالسلة</Text>
        </View>
      ) : (
        <FlashList
          style={styles.list}
          data={cartItems}
          renderItem={({ item, index }) => (
            <Animated.View
              entering={FadeInDown.springify()
                .delay(100 * index)
                .duration(600)}
            >
              <Pressable
                onPress={() =>
                  nav.navigate('productDetails', { product: item })
                }
              >
                <CartItem item={item} />
              </Pressable>
            </Animated.View>
          )}
        />
      )}
      )
      <CustomButton
        disabled={cartItems.length === 0}
        text={'الدفع'}
        style={[
          styles.btn,
          cartItems.length === 0 && { backgroundColor: '#55a2754c' },
        ]}
        onPress={() => {
          nav.navigate('map');
          // dispatch(resetCart());
        }}
      />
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
});
