import React, { useCallback, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import {
  Map as MapLibreMap,
  Camera,
  Marker,
} from '@maplibre/maplibre-react-native';
import useMapLocation from './hook/useMapLocation';
import MapSearchBar from './components/MapSearchBar';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { CairoBold, CairoMedium } from '../../utils/fonts';
import { useNavigation, useRoute } from '@react-navigation/native';
import CustomButton from '../../components/CustomButton';
import { useDispatch } from 'react-redux';
import { setDeliveryLocation } from './redux/locationSlice';
import { MAP_STYLE } from '../../utils/consts';

const CAIRO = [31.2357, 30.0444];

export default function MapScreen() {
  const nav = useNavigation();
  const cameraRef = useRef();
  const { params } = useRoute();
  const mode = params?.mode ?? 'current';
  const dispatch = useDispatch();
  const [sheetHeight, setSheetHeight] = useState(0);

  const {
    markPos,
    coords,
    loading,
    error,
    address,
    addressLoading,
    getLocation,
    pickLocation,
  } = useMapLocation(mode);

  const onLocatePress = useCallback(async () => {
    const point = await getLocation();
    if (point) {
      if (mode === 'pick') pickLocation(point);
      cameraRef.current?.flyTo({ center: point, zoom: 15, duration: 800 });
    }
  }, [getLocation, mode, pickLocation]);

  const onSelectPlace = useCallback(
    place => {
      if (mode === 'pick') pickLocation(place.coords);
      cameraRef.current?.flyTo({
        center: place.coords,
        zoom: 16,
        duration: 800,
      });
    },
    [mode, pickLocation],
  );

  const onSave = useCallback(() => {
    dispatch(setDeliveryLocation({ coords: markPos, address, mode }));
    nav.goBack();
  }, [nav, markPos, address, mode, dispatch]);

  const center = coords ?? CAIRO;

  return (
    <View style={styles.container}>
      <MapLibreMap
        onPress={e => {
          if (mode === 'pick') {
            pickLocation(e.nativeEvent.lngLat);
          }
        }}
        style={styles.map}
        mapStyle={MAP_STYLE}
      >
        <Camera
          ref={cameraRef}
          key={center.join(',')}
          initialViewState={{ center, zoom: coords ? 15 : 10 }}
        />
        {markPos && (
          <Marker lngLat={markPos}>
            <View style={styles.marker} />
          </Marker>
        )}
      </MapLibreMap>

      <MapSearchBar onSelect={onSelectPlace} />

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

      <Pressable
        style={[styles.locateBtn, { bottom: sheetHeight + 16 }]}
        onPress={onLocatePress}
      >
        <Icon name={'my-location'} size={24} color={'#fff'} />
      </Pressable>

      <View
        onLayout={e => setSheetHeight(e.nativeEvent.layout.height)}
        style={styles.sheet}
      >
        <Text style={styles.sheetTitle}>الموقع المحدد</Text>

        {markPos ? (
          <>
            {addressLoading ? (
              <ActivityIndicator style={{ marginTop: 8 }} color="#1B5E37" />
            ) : address ? (
              <>
                <Text style={styles.sheetText}>
                  الشارع: {address.street || '-'}
                </Text>
                <Text style={styles.sheetText}>
                  المنطقة: {address.city || '-'}
                </Text>
                <Text style={styles.sheetText}>
                  المحافظة: {address.governorate || '-'}
                </Text>
                <Text style={styles.sheetText}>
                  الدولة: {address.country || '-'}
                </Text>
              </>
            ) : (
              <Text style={styles.sheetText}>تعذّر جلب العنوان</Text>
            )}
            <Text style={styles.sheetText}>
              الإحداثيات: {markPos[1].toFixed(5)}, {markPos[0].toFixed(5)}
            </Text>
          </>
        ) : (
          <Text style={styles.sheetText}>
            {mode === 'pick'
              ? 'اضغط على الخريطة لتحديد الموقع'
              : 'جاري تحديد موقعك...'}
          </Text>
        )}

        <CustomButton
          disabled={!markPos}
          style={[styles.saveBtn, !markPos && { opacity: 0.4 }]}
          onPress={onSave}
          text={'حفظ الموقع'}
        />
      </View>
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
    end: 16,
    backgroundColor: '#1B5E37',
    padding: 12,
    borderRadius: 100,
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    elevation: 8,
  },
  sheetTitle: {
    alignSelf: 'center',
    fontFamily: CairoBold,
    fontSize: 16,
    color: '#1B5E37',
  },
  sheetText: {
    fontFamily: CairoMedium,
    fontSize: 14,
    color: '#444',
    marginTop: 6,
  },
  saveBtn: {
    marginTop: 16,
  },
});
