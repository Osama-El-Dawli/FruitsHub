import { View, Text, Image, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoBold, CairoSemiBold } from '../utils/fonts';
import { PRIMARY } from '../utils/colors';
import React from 'react';

function FruiteItem() {
  return (
    <View style={styles.container}>
      <Icon style={styles.icon} name={'favorite-border'} size={24} />

      <Image
        style={styles.image}
        source={require('../assets/images/watermelon_test.png')}
      />

      <View style={styles.info}>
        <View>
          <Text style={styles.name}>بطيخ</Text>
          <Text style={styles.amount}>20جنية / الكيلو</Text>
        </View>
        <Icon style={styles.add} name={'add'} size={18} />
      </View>
    </View>
  );
}

export default React.memo(FruiteItem);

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
    color: '#F8C76D',
  },
  add: {
    color: '#fff',
    backgroundColor: PRIMARY,
    padding: 6,
    borderRadius: 100,
    overflow: 'hidden',
  },
});
