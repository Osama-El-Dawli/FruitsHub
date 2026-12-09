import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import NotificationIcon from '../../../assets/svgs/notification.svg';
import { CairoBold, CairoRegular } from '../../../utils/fonts';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';

export default function HomeHeader() {
  const user = useSelector(state => state.auth.user);
  const nav = useNavigation();

  return (
    <View style={styles.header}>
      <Pressable onPress={() => nav.navigate('profile')}>
        <Image
          style={styles.image}
          source={require('../../../assets/images/profile_image.png')}
        />
      </Pressable>
      <View style={styles.info}>
        <Text style={styles.greeting}>صباح الخير !..</Text>
        <Text style={styles.name}>{user?.name || 'User'}</Text>
      </View>
      <Pressable onPress={()=> nav.navigate('notifications')} style={styles.notification}>
        <NotificationIcon />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    marginTop: 8,
    marginVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 44,
    height: 44,
    marginEnd: 12,
  },
  info: {
    gap: 4,
    marginEnd: 'auto',
  },
  greeting: {
    fontSize: 16,
    fontFamily: CairoRegular,
    color: '#949D9E',
  },
  name: {
    fontSize: 16,
    color: '#0C0D0D',
    fontFamily: CairoBold,
  },
  notification: {
    borderRadius: 50,
    padding: 6,
    backgroundColor: '#EEF8ED',
  },
});
