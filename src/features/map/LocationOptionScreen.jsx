import { View, Text, StyleSheet, Pressable } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import CustomHeader from '../../components/CustomHeader';
import { PRIMARY, SECONDARY } from '../../utils/colors';
import { CairoBold, CairoRegular } from '../../utils/fonts';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useSelector } from 'react-redux';
import CustomButton from '../../components/CustomButton';

const options = [
  {
    mode: 'current',
    title: 'موقعي الحالي',
    subtitle: 'استخدم موقعك الحالي عن طريق الـ GPS',
  },
  {
    mode: 'pick',
    title: 'اختيار موقع آخر',
    subtitle: 'حدد المكان على الخريطة',
  },
];

export default function LocationOptionsScreen() {
  const nav = useNavigation();
  const { coords, address, mode } = useSelector(state => state.location);

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title={'تحديد موقع التوصيل'} />

      <View style={styles.content}>
        {options.map(opts => (
          <Pressable
            key={opts.mode}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
            onPress={() => nav.navigate('map', { mode: opts.mode })}
          >
            <Icon
              style={styles.icon}
              name={'location-on'}
              size={30}
              color={PRIMARY}
            />
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{opts.title}</Text>
              <Text style={styles.subtitle}>{opts.subtitle}</Text>
            </View>
            {coords && mode === opts.mode && (
              <Icon name={'check'} style={styles.done} size={16} />
            )}
          </Pressable>
        ))}

        {coords && (
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>الموقع المحدد</Text>
            <Text style={styles.infoText}>
              الشارع: {address?.street || '-'}
            </Text>
            <Text style={styles.infoText}>المدينة: {address?.city || '-'}</Text>
            <Text style={styles.infoText}>
              المحافظة: {address?.governorate || '-'}
            </Text>
            <Text style={styles.infoText}>
              الدولة: {address?.country || '-'}
            </Text>
            <Text style={styles.infoText}>
              الإحداثيات: {coords[1].toFixed(5)}, {coords[0].toFixed(5)}
            </Text>
          </View>
        )}
      </View>

      <CustomButton
        disabled={!coords}
        text={'تأكيد الطلب'}
        style={[styles.btn, !coords && { backgroundColor: '#55a2754c' }]}
        onPress={() => {
          console.log('confirm order', coords, address);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, padding: 16, gap: 16, marginTop: 16 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF9F1',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: PRIMARY,
    padding: 20,
  },
  icon: {
    marginEnd: 16,
  },
  pressed: { opacity: 0.7 },
  title: { fontFamily: CairoBold, fontSize: 16, color: PRIMARY },
  subtitle: {
    fontFamily: CairoRegular,
    fontSize: 13,
    color: '#444',
    marginTop: 4,
  },
  infoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#d2d2d2',
    padding: 16,
  },
  infoTitle: { fontFamily: CairoBold, fontSize: 15, color: PRIMARY },
  infoText: { fontFamily: CairoRegular, fontSize: 13, marginTop: 4 },
  btn: { margin: 16 },
  done: {
    color: '#fff',
    backgroundColor: SECONDARY,
    padding: 4,
    borderRadius: 100,
  },
});
