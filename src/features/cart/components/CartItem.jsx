import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import React, { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import CustomQuantity from '../../../components/CustomQuantity';
import Trash from '../../../assets/svgs/trash.svg';
import { CairoBold } from '../../../utils/fonts';
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from '../redux/cartSlice';

function CartItem({ item }) {
  const dispatch = useDispatch();

  const onIncrease = useCallback(
    () => dispatch(increaseQuantity(item.id)),
    [dispatch, item.id],
  );
  const onDecrease = useCallback(
    () => dispatch(decreaseQuantity(item.id)),
    [dispatch, item.id],
  );
  const onRemove = useCallback(
    () => dispatch(removeFromCart(item.id)),
    [dispatch, item.id],
  );

  return (
    <View style={styles.container}>
      <View style={styles.imageBg}>
        <Image
          style={styles.image}
          resizeMode="contain"
          source={{ uri: item.thumbnail ?? item.images?.[0] }}
        />
      </View>
      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text numberOfLines={1} style={styles.name}>
            {item.title}
          </Text>
          <Pressable hitSlop={8} onPress={onRemove}>
            <Trash />
          </Pressable>
        </View>
        <View style={styles.quantityRow}>
          <CustomQuantity
            style={{ flex: 1 }}
            quantity={item.quantity}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
          />
          <Text style={styles.price}>
            {(item.price * item.quantity).toFixed(2)} جنية
          </Text>
        </View>
      </View>
    </View>
  );
}

export default React.memo(CartItem);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: 4,
    borderBottomColor: '#F1F1F5',
    borderBottomWidth: 1,
  },
  imageBg: {
    backgroundColor: '#F3F5F7',
    padding: 16,
    width: 100,
    height: 100,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  nameRow: {
    flexDirection: 'row',
    flex: 1,
    paddingTop: 12,
  },
  name: {
    flex: 1,
    fontFamily: CairoBold,
    fontSize: 16,
  },
  quantityRow: {
    flexDirection: 'row',
    flex: 1,
    alignItems: 'center',
  },
  info: {
    flex: 1,
    paddingHorizontal: 16,
  },
  price: {
    fontSize: 16,
    fontFamily: CairoBold,
    color: '#F4A91F',
  },
});
