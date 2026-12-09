import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  PermissionsAndroid,
  Platform,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import {
  Map as MapLibreMap,
  Camera,
  Marker,
} from '@maplibre/maplibre-react-native';
import { CairoBold, CairoMedium } from '../../utils/fonts';

const OSM_STYLE = {
  version: 8,
  sources: {
    osm: {
      type: 'raster',
      tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
      tileSize: 256,
      attribution: '© OpenStreetMap contributors',
    },
  },
  layers: [{ id: 'osm', type: 'raster', source: 'osm' }],
};

const CAIRO = [31.2357, 30.0444]; // [longitude, latitude]

async function requestLocationPermission() {
  if (Platform.OS === 'android') {
    const result = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    );
    return result === PermissionsAndroid.RESULTS.GRANTED;
  }
  Geolocation.requestAuthorization();
  return true;
}

export default function MapScreen() {
  const [coords, setCoords] = useState(null);
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState(true);

  const getLocation = useCallback(async () => {
    setLoading(true);
    setError(null);

    const granted = await requestLocationPermission();
    if (!granted) {
      setError('من فضلك فعّل صلاحية الموقع');
      setLoading(true);
      return;
    }

    Geolocation.getCurrentPosition(
      position => {
        const { longitude, latitude } = position.coords;
        setCoords([longitude, latitude]);
        setLoading(false);
      },
      err => {
        setError('تعذّر تحديد موقعك، تأكد من تشغيل الـ GPS');
        setLoading(false);
      },
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 10000 },
    );
  }, []);

  useEffect(() => {
    getLocation();
  }, [getLocation]);

  const center = coords ?? CAIRO;

  return (
    <View style={styles.container}>
      <MapLibreMap style={styles.map} mapStyle={OSM_STYLE}>
        <Camera
          key={center.join(',')}
          initialViewState={{ center, zoom: coords ? 15 : 10 }}
        />
        {coords && (
          <Marker lngLat={coords}>
            <View style={styles.marker} />
          </Marker>
        )}
      </MapLibreMap>

      {loading && (
        <View style={styles.overlay}>
          <ActivityIndicator size="large" color="#1B5E37" />
        </View>
      )}

      {error && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable style={styles.retryBtn} onPress={getLocation}>
            <Text style={styles.retry}>إعادة المحاولة</Text>
          </Pressable>
        </View>
      )}

      <Pressable style={styles.locateBtn} onPress={getLocation}>
        <Text style={styles.locateText}>موقعي</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  map: { flex: 1, width: '100%' },
  marker: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#1B5E37',
    borderWidth: 3,
    borderColor: '#fff',
  },
  overlay: {
    position: 'absolute',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    zIndex: 10,
    flex: 1,
    width: '100%',
    height: '100%',
  },
  errorBox: {
    position: 'absolute',
    backgroundColor: '#fff',
    borderRadius: 12,
    alignItems: 'center',
    elevation: 4,
    overflow: 'hidden',
  },
  errorText: {
    padding: 24,
    color: '#000',
    fontSize: 16,
    fontFamily: CairoMedium,
  },
  retryBtn: {
    alignSelf: 'stretch',
    alignItems: 'center',
    borderTopColor: '#d2d2d2',
    borderTopWidth: 1,
    paddingVertical: 12,
  },
  retry: {
    color: '#1B5E37',
    fontFamily: CairoBold,
    fontSize: 14,
  },
  locateBtn: {
    position: 'absolute',
    bottom: 24,
    right: 16,
    backgroundColor: '#1B5E37',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 100,
  },
  locateText: { color: '#fff', fontFamily: CairoMedium },
});
