import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  Map as MapLibreMap,
  Camera,
  Marker,
} from '@maplibre/maplibre-react-native';
import { MAP_STYLE } from '../../../utils/consts';
import { CairoBold, CairoRegular } from '../../../utils/fonts';
import { PRIMARY } from '../../../utils/colors';

export default function LocationPreview({ coords, address }) {
  return (
    <View style={styles.card}>
      <View style={styles.mapBox}>
        <MapLibreMap
          style={styles.map}
          mapStyle={MAP_STYLE}
          dragPan={false}
          touchZoom={false}
          touchRotate={false}
          touchPitch={false}
          doubleTapZoom={false}
          attribution={false}
          logo={false}
        >
          <Camera
            key={coords.join(',')}
            initialViewState={{ center: coords, zoom: 15 }}
          />
          <Marker lngLat={coords}>
            <View style={styles.marker} />
          </Marker>
        </MapLibreMap>
      </View>

      <View style={styles.info}>
        <Text style={styles.title}>الموقع المحدد</Text>
        <Text style={styles.text}>الشارع: {address?.street || '-'}</Text>
        <Text style={styles.text}>المدينة: {address?.city || '-'}</Text>
        <Text style={styles.text}>المحافظة: {address?.governorate || '-'}</Text>
        <Text style={styles.text}>الدولة: {address?.country || '-'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#d2d2d2',
    overflow: 'hidden',
  },
  mapBox: { height: 150 },
  map: { flex: 1 },
  marker: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: PRIMARY,
    borderWidth: 3,
    borderColor: '#fff',
  },
  info: { padding: 16 },
  title: { fontFamily: CairoBold, fontSize: 15, color: PRIMARY },
  text: { fontFamily: CairoRegular, fontSize: 13, marginTop: 4 },
});
