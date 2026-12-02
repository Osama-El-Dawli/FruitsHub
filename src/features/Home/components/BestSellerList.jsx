import { FlashList } from '@shopify/flash-list';
import FruitItem from '../../../components/FruiteItem';
import { View } from 'react-native';

export default function BestSellerList({ ListHeaderComponent }) {
  return (
    <FlashList
      ListHeaderComponent={ListHeaderComponent  }
      style={{ marginHorizontal: 8 }}
      data={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 1, 2, 3, 4, 5, 6, 7, 9]}
      showsVerticalScrollIndicator={false}
      numColumns={2}
      renderItem={() => (
        <View style={{ margin: 8 }}>
          <FruitItem />
        </View>
      )}
    />
  );
}
