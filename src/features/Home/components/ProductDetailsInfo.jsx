import { View, Text, StyleSheet, Pressable } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoBold, CairoRegular, CairoSemiBold } from '../../../utils/fonts';
import { PRIMARY, SECONDARY } from '../../../utils/colors';
import CustomQuantity from '../../../components/CustomQuantity';
import { useDispatch, useSelector } from 'react-redux';
import {
  addToCart,
  decreaseQuantity,
  increaseQuantity,
} from '../../cart/redux/cartSlice';
import ReviewItem from './ReviewItem'

export default function ProductDetailsInfo({ item }) {
  const dispatch = useDispatch();
  const cartItem = useSelector(state =>
    state.cart.items.find(i => i.id === item.id),
  );
  const quantity = cartItem?.quantity ?? 0;

  const onIncrease = () => {
    if (cartItem) dispatch(increaseQuantity(item.id));
    else dispatch(addToCart(item));
  };

  const onDecrease = () => {
    if (cartItem) dispatch(decreaseQuantity(item.id));
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.info}>
          <Text style={styles.name}>{item.title}</Text>
          <Text style={styles.price}>{item.price} جنيه</Text>
        </View>
        <CustomQuantity
          onDecrease={onDecrease}
          onIncrease={onIncrease}
          quantity={quantity}
        />
      </View>
      <View style={[styles.row, { paddingTop: 12 }]}>
        <Icon name={'star'} size={20} color={'#FFC529'} />
        <Text style={styles.rating}>{item.rating}</Text>
      </View>
      <Text style={styles.description}>{item.description}</Text>

      {item.reviews?.length > 0 && (
        <View style={styles.reviews}>
          <Text style={styles.sectionTitle}>
            التقييمات ({item.reviews.length})
          </Text>
          {item.reviews.map((review, index) => (
            <ReviewItem
              key={`${review.reviewerEmail}-${index}`}
              review={review}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  info: {
    flex: 1,
  },
  name: {
    fontFamily: CairoBold,
    fontSize: 16,
    paddingBottom: 4,
  },
  price: {
    fontFamily: CairoBold,
    fontSize: 14,
    color: SECONDARY,
  },
  rating: {
    fontFamily: CairoSemiBold,
    fontSize: 14,
    paddingHorizontal: 4,
  },
  description: {
    fontFamily: CairoRegular,
    fontSize: 14,
    color: '#979899',
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  reviews: {
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 12,
  },
  sectionTitle: {
    fontFamily: CairoBold,
    fontSize: 16,
  },
});
