import Geolocation from '@react-native-community/geolocation';
import { PermissionsAndroid, Platform } from 'react-native';

export async function requestLocationPermission() {
  if (Platform.OS === 'android') {
    const result = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );
    return result === PermissionsAndroid.RESULTS.GRANTED;
  }
  Geolocation.requestAuthorization();
  return true;
}

export async function getCurrentCoords() {
  const granted = await requestLocationPermission();
  if (!granted) throw new Error('PERMISSION_DENIED');

  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      ({ coords }) => resolve([coords.longitude, coords.latitude]),
      err => reject(err),
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 10000 },
    );
  });
}
