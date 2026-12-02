import { StyleSheet, Text, View } from 'react-native';
import { CairoBold, CairoRegular } from '../../../utils/fonts';

export default function BestSeller() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>الأكثر مبيعًا</Text>
        <Text style={styles.more}>المزيد</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 12,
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
