import { StyleSheet, Text } from 'react-native';
import { View } from 'react-native';
import FeatureImage from '../../../assets/svgs/page_view_item2_image.svg';
import FeatureBackground from '../../../assets/svgs/featured_item_background.svg';
import { CairoBold, CairoRegular } from '../../../utils/fonts';
import { PRIMARY } from '../../../utils/colors';

export default function FeatureItem() {
  return (
    <View style={styles.featureItem}>
      <FeatureBackground width="50%" height="100%" style={styles.background} />
      <FeatureImage width="60%" style={styles.image} />
      <Text style={styles.title}>عروض العيد</Text>
      <Text style={styles.discount}>خصم 25%</Text>
      <Text style={styles.btn}>تسوق الان</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  featureItem: {
    marginVertical: 16,
    marginHorizontal: 16,
    height: 160,
    backgroundColor: '#fff',
    overflow: 'hidden',
    borderRadius: 4,
  },
  image: {
    position: 'absolute',
    zIndex: 1,
    top: -50,
    end: 10,
  },
  background: {
    borderRadius: 16,
    zIndex: 2,
  },
  title: {
    zIndex: 3,
    position: 'absolute',
    color: '#fff',
    top: 25,
    start: 25,
    fontFamily: CairoRegular,
    fontSize: 13,
  },
  discount: {
    zIndex: 3,
    position: 'absolute',
    color: '#fff',
    top: 54,
    start: 25,
    fontFamily: CairoBold,
    fontSize: 19,
  },
  btn: {
    zIndex: 3,
    position: 'absolute',
    color: PRIMARY,
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 4,
    bottom: 30,
    start: 25,
    fontFamily: CairoBold,
    fontSize: 19,
  },
});
