import { View, StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import FruitItem from '../../../components/FruiteItem';

const DATA = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

export default function BestSellerList({ ListHeaderComponent }) {
  return (
    <FlashList
      ListHeaderComponent={ListHeaderComponent}
      data={DATA}
      style={{ marginHorizontal: 16 }}
      numColumns={2}
      showsVerticalScrollIndicator={false}
      keyExtractor={item => String(item)}
      renderItem={({ index }) => (
        <View
          style={[styles.cell, index % 2 === 0 ? styles.first : styles.second]}
        >
          <FruitItem />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  cell: {
    flex: 1,
    marginBottom: 16,
  },
  first: {
    marginEnd: 8,
  },
  second: {
    marginStart: 8,
  },
});
