import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useDispatch, useSelector } from 'react-redux';
import { CairoBold, CairoSemiBold } from '../utils/fonts';
import { PRIMARY, SECONDARY } from '../utils/colors';
import React, { useCallback, useState } from 'react';
import Toast from 'react-native-toast-message';
import { addToCart } from '../features/cart/redux/cartSlice';
import { toggleFavorite } from '../features/favorites/redux/favoriteSlice';

function ProductItem({ item }) {
  const dispatch = useDispatch();
  const inCart = useSelector(state =>
    state.cart.items.some(i => i.id === item.id),
  );
  const isFavorite = useSelector(state => state.favorite.ids.includes(item.id));

  const onAdd = useCallback(() => {
    dispatch(addToCart(item));
    Toast.show({ type: 'success', text1: 'تمت إضافة المنتج إلى السلة' });
  }, [dispatch, item]);

  const onToggleFavorite = useCallback(() => {
    dispatch(toggleFavorite(item.id));
  }, [dispatch, item.id]);

  return (
    <View style={styles.container}>
      <Pressable style={styles.fav} onPress={onToggleFavorite} hitSlop={8}>
        <Icon
          name={isFavorite ? 'favorite' : 'favorite-border'}
          size={24}
          color={isFavorite ? SECONDARY : PRIMARY}
        />
      </Pressable>

      <Image
        style={styles.image}
        source={{ uri: item?.thumbnail ?? item?.images?.[0] }}
      />

      <View style={styles.info}>
        <View style={{ flex: 1 }}>
          <Text numberOfLines={1} style={styles.name}>
            {item?.title}
          </Text>
          <Text style={styles.amount}>{item?.price} جنية</Text>
        </View>
        <Pressable disabled={inCart} hitSlop={8} onPress={onAdd}>
          <Icon
            style={[styles.add, inCart && { backgroundColor: '#55a2754c' }]}
            name={'add'}
            size={18}
          />
        </Pressable>
      </View>
    </View>
  );
}

export default React.memo(ProductItem);

const styles = StyleSheet.create({
  container: {
    aspectRatio: 150 / 180,
    backgroundColor: '#F3F5F7',
    borderRadius: 4,
    paddingTop: 16,
  },
  fav: {
    position: 'absolute',
    top: 8,
    start: 8,
    zIndex: 1,
  },
  image: {
    width: '100%',
    flex: 1,
    alignSelf: 'center',
    resizeMode: 'contain',
    marginBottom: 'auto',
  },
  info: {
    marginTop: 16,
    marginBottom: 16,
    marginHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  name: {
    fontFamily: CairoBold,
    fontSize: 14,
  },
  amount: {
    fontFamily: CairoSemiBold,
    fontSize: 14,
    color: SECONDARY,
  },
  add: {
    color: '#fff',
    backgroundColor: PRIMARY,
    padding: 6,
    borderRadius: 100,
    overflow: 'hidden',
  },
});
