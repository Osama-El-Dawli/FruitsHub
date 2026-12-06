import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomHeader from '../../components/CustomHeader';
import ProfileHeader from './components/ProfileHeader';
import GeneralList from './components/GeneralList';
import LogoutBtn from './components/LogoutBtn';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <CustomHeader title={'حسابي'} />
      <View style={styles.container}>
        <ProfileHeader />
        <GeneralList />
      </View>
      <LogoutBtn />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
  },
});
