import {
  View,
  Text,
  FlatList,
  useWindowDimensions,
  StyleSheet,
} from 'react-native';
import React, { useCallback, useState, useRef } from 'react';
import OnboardingItem from './components/OnboardingItem';
import Background1 from '../../assets/svgs/page_view_item1_background.svg';
import Background2 from '../../assets/svgs/page_view_item2_background.svg';
import Item1 from '../../assets/svgs/page_view_item1_image.svg';
import Item2 from '../../assets/svgs/page_view_item2_image.svg';
import CustomButton from '../../components/CustomButton';
import { PRIMARY } from '../../utils/colors';
import { ON_BOARDING_KEY } from '../../utils/consts';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OnboardingScreen() {
  const { width } = useWindowDimensions();
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigation = useNavigation();

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0 && viewableItems[0].index != null) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 50 }).current;

  const PAGES = [
    {
      id: 1,
      title: 'مرحبًا بك في',
      description:
        ' اكتشف تجربة تسوق فريدة مع FruitHUB. استكشف مجموعتنا الواسعة من الفواكه الطازجة الممتازة واحصل على أفضل العروض والجودة العالية.',
      background: Background1,
      item: Item1,
      showBrand: true,
      skip: true,
    },
    {
      id: 2,
      title: 'ابحث وتسوق',
      description:
        'نقدم لك أفضل الفواكه المختارة بعناية. اطلع على التفاصيل والصور والتقييمات لتتأكد من اختيار الفاكهة المثالية',
      background: Background2,
      item: Item2,
      showBrand: false,
      skip: false,
    },
  ];

  const renderItem = useCallback(
    ({ item }) => (
      <View style={{ width: width }}>
        <OnboardingItem
          Background={item.background}
          Item={item.item}
          title={item.title}
          description={item.description}
          showBrand={item.showBrand}
          skip={item.skip}
        />
      </View>
    ),
    [width],
  );

  return (
    <View style={{ backgroundColor: '#fff' }}>
      <FlatList
        data={PAGES}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        viewabilityConfig={viewabilityConfig}
        onViewableItemsChanged={onViewableItemsChanged}
      />
      <View style={styles.dotsContainer}>
        <View style={[styles.activeDot]} />
        <View style={[styles.dot, currentIndex === 1 && styles.activeDot]} />
      </View>
      {currentIndex == 1 ? (
        <CustomButton
          style={styles.btn}
          text="التالي"
          onPress={async () => {
            await AsyncStorage.setItem(ON_BOARDING_KEY, 'true');
            navigation.replace('login');
          }}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  btn: {
    marginHorizontal: 16,
    marginTop: 30,
  },
  dotsContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 64,
  },
  dot: {
    margin: 5,
    width: 9,
    height: 9,
    backgroundColor: '#5DB957',
    borderRadius: 50,
  },
  activeDot: {
    borderRadius: 50,
    backgroundColor: PRIMARY,
    width: 11,
    height: 11,
  },
});
