import { View, StyleSheet, Image, Pressable } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Ellipse from '../../assets/svgs/productEllipse.svg';
import ProductDetailsInfo from './components/ProductDetailsInfo';
import CustomButton from '../../components/CustomButton';
import Animated, {
  FadeInDown,
  FadeInRight,
  FadeInUp,
} from 'react-native-reanimated';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../cart/redux/cartSlice';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';

export default function ProductDetails({ product, onClose }) {
  const dispatch = useDispatch();

  const inCart = useSelector(state =>
    state.cart.items.some(i => i.id === product.id),
  );

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeInUp.springify().delay(200).duration(600)}>
        <Ellipse style={styles.ellipse} width="100%" />
      </Animated.View>

      <Animated.View entering={FadeInRight.springify().duration(600)}>
        <View style={{ alignItems: 'center' }}>
          <Image
            style={styles.image}
            source={{ uri: product.images[0] }}
            resizeMode="contain"
          />
        </View>
      </Animated.View>

      <Pressable hitSlop={8} style={styles.icon} onPress={onClose}>
        <Icon name="close" size={24} />
      </Pressable>

      <Animated.View
        style={{ flex: 1 }}
        entering={FadeInDown.springify().duration(600)}
      >
        <BottomSheetScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 16 }}
          showsVerticalScrollIndicator={false}
        >
          <ProductDetailsInfo item={product} />
        </BottomSheetScrollView>

        <CustomButton
          disabled={inCart}
          text={inCart ? 'مضاف إلى السلة' : 'أضف إلى السلة'}
          onPress={() => dispatch(addToCart(product))}
          style={[styles.btn, inCart && { backgroundColor: '#55a2754c' }]}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  ellipse: {
    position: 'relative',
  },
  image: {
    position: 'absolute',
    bottom: 90,
    width: 200,
    height: 200,
  },
  icon: {
    position: 'absolute',
    top: 32,
    start: 16,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 100,
    zIndex: 10,
  },
  btn: {
    marginHorizontal: 20,
    marginTop: 12,
    marginBottom: 20,
  },
});
