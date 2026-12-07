import React, { useCallback, useEffect } from 'react';
import HomeHeader from './components/HomeHeader';
import { SafeAreaView } from 'react-native-safe-area-context';
import SearchBar from '../../components/SearchBar';
import FeatureItemsSlider from './components/FeatureItemsSlider';
import BestSeller from './components/BestSeller';
import BestSellerList from './components/BestSellerList';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { useDispatch } from 'react-redux';
import { getProducts } from './redux/productsThunk';

export default function HomeScreen() {
  const dispatch = useDispatch();

  useEffect(() => {
    const task = requestIdleCallback(() => {
      dispatch(getProducts());
    });
    return () => cancelIdleCallback(task);
  }, [dispatch]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <BestSellerList
        ListHeaderComponent={
          <>
            <Animated.View entering={FadeInRight.springify().duration(600)}>
              <HomeHeader />
              <SearchBar />
              <FeatureItemsSlider />
            </Animated.View>
            <BestSeller />
          </>
        }
      />
    </SafeAreaView>
  );
}
