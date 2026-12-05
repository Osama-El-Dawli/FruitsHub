import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Ellipse from '../../assets/svgs/productEllipse.svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import ProductDetailsInfo from './components/ProductDetailsInfo';
import CustomButton from '../../components/CustomButton';

export default function ProductDetails() {
  const route = useRoute();
  const { product } = route.params;
  const nav = useNavigation();
  return (
    <View style={styles.container}>
      <Ellipse style={styles.ellipse} />
      <View style={{ alignItems: 'center' }}>
        <Image style={styles.image} source={{ uri: product.images[0] }} />
      </View>
      <Pressable
        hitSlop={8}
        style={styles.icon}
        onPress={() => {
          nav.goBack();
        }}
      >
        <Icon name={'arrow-back-ios-new'} size={24} />
      </Pressable>
      <ProductDetailsInfo item={product} />
      <CustomButton text={'أضف إلى السلة'} style={styles.btn} />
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
    paddingStart: 12,
    paddingEnd: 8,
    paddingVertical: 10,
    borderRadius: 100,
    transform: [
      {
        rotate: '180deg',
      },
    ],
  },
  btn: {
    marginTop: 'auto',
    marginHorizontal: 20,
    marginBottom: 20,
  },
});
