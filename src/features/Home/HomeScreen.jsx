import { View, Text } from 'react-native';
import React from 'react';
import HomeHeader from './components/HomeHeader';
import { SafeAreaView } from 'react-native-safe-area-context';
import SearchBar from './components/SearchBar';

export default function HomeScreen() {
  return (
    <SafeAreaView>
      <HomeHeader />
      <SearchBar />
    </SafeAreaView>
  );
}
