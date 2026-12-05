import { View, Text } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomHeader from '../../components/CustomHeader';

export default function ProductDetails() {
  return (
    <SafeAreaView>
      <CustomHeader title={'تفاصيل المنتج'} />
    </SafeAreaView>
  );
}
