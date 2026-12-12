import { View, StyleSheet } from 'react-native';
import React, { useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withDelay,
  FadeInDown,
} from 'react-native-reanimated';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { PRIMARY } from '../../utils/colors';
import { CairoBold } from '../../utils/fonts';
import CustomButton from '../../components/CustomButton';
import LocationPreview from './components/LocationPreview';
import { clearDeliveryLocation } from './redux/locationSlice';
import { resetTo } from '../../navigation/navigationRef';

export default function OrderSuccessScreen() {
  const dispatch = useDispatch();
  const { coords, address } = useSelector(state => state.location);

  const circleScale = useSharedValue(0);
  const checkScale = useSharedValue(0);

  useEffect(() => {
    circleScale.value = withSpring(1, { damping: 50 });
    checkScale.value = withDelay(
      250,
      withSpring(1, { damping: 8, stiffness: 150 }),
    );
  }, [circleScale, checkScale]);

  const circleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: circleScale.value }],
  }));

  const checkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
  }));

  const onDone = () => {
    dispatch(clearDeliveryLocation());
    resetTo('main');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.top}>
        <Animated.View style={[styles.circle, circleStyle]}>
          <Animated.View style={checkStyle}>
            <Icon name={'check'} size={64} color={'#fff'} />
          </Animated.View>
        </Animated.View>

        <Animated.Text
          entering={FadeInDown.delay(450).duration(400)}
          style={styles.message}
        >
          تم تأكيد طلب شحنتك
        </Animated.Text>
      </View>

      {coords && (
        <Animated.View
          entering={FadeInDown.delay(750).duration(500)}
          style={styles.preview}
        >
          <LocationPreview coords={coords} address={address} />
        </Animated.View>
      )}

      <CustomButton
        text={'العودة للرئيسية'}
        style={styles.btn}
        onPress={onDone}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  top: { alignItems: 'center', marginTop: 48 },
  circle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    fontFamily: CairoBold,
    fontSize: 20,
    color: PRIMARY,
    marginTop: 24,
  },
  preview: { padding: 16, marginTop: 24, flex: 1 },
  btn: { margin: 16 },
});
