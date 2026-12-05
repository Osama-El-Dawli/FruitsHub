import { View, Text } from 'react-native';
import React from 'react';
import HomeHeader from './components/HomeHeader';
import { SafeAreaView } from 'react-native-safe-area-context';
import SearchBar from './components/SearchBar';
import FeatureItemsSlider from './components/FeatureItemsSlider';
import BestSeller from './components/BestSeller';
import FruitItem from '../../components/ProductItem';
import BestSellerList from './components/BestSellerList';

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <BestSellerList
        ListHeaderComponent={
          <>
            <HomeHeader />
            <SearchBar />
            <FeatureItemsSlider />
            <BestSeller />
          </>
        }
      />
    </SafeAreaView>
  );
}
