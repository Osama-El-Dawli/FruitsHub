import { View, Text, Image, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoBold, CairoSemiBold } from '../utils/fonts';
import { PRIMARY, SECONDARY } from '../utils/colors';
import React from 'react';

function ProductItem({ item }) {
  return (
    <View style={styles.container}>
      <Icon style={styles.icon} name={'favorite-border'} size={24} />

      <Image
        style={styles.image}
        source={{
          uri: item?.images[0],
        }}
      />

      <View style={styles.info}>
        <View style={{ flex: 1 }}>
          <Text numberOfLines={1} style={styles.name}>
            {item?.title}
          </Text>
          <Text style={styles.amount}>{item?.price} جنية</Text>
        </View>
        <Icon style={styles.add} name={'add'} size={18} />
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
  icon: {
    position: 'absolute',
    top: 8,
    start: 8,
    color: '#292D32',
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
