import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CairoBold, CairoRegular } from '../../../utils/fonts';
import { useNavigation } from '@react-navigation/native';

export default function BestSeller() {
  const nav = useNavigation();
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>الأكثر مبيعًا</Text>
        <Pressable
          hitSlop={8}
          onPress={() => {
            nav.navigate('bestSeller');
          }}
        >
          <Text style={styles.more}>المزيد</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  title: {
    fontFamily: CairoBold,
    fontSize: 16,
    color: '#0C0D0D',
    marginEnd: 'auto',
  },
  more: {
    fontFamily: CairoRegular,
    fontSize: 13,
    color: '#949D9E',
  },
});
