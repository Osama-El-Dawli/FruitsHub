import { Carousel } from 'react-native-reanimated-carousel';
import FeatureItem from './FeatureItem';

export default function FeatureItemsSlider() {
  return (
    <Carousel
      autoplayInterval={5000}
      data={[0, 1, 2]}
      style={{ height: 160 }}
      renderItem={() => <FeatureItem />}
      autoplay
      loop
    />
  );
}
