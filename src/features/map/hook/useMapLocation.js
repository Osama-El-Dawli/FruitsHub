import Geolocation from '@react-native-community/geolocation';
import { useCallback, useEffect, useState } from 'react';
import { PermissionsAndroid } from 'react-native';
import { Platform } from 'react-native';
import { fetchAddress } from '../services/geocoding';
import axios from 'axios';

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

export default function useMapLocaion(mode) {
  const [coords, setCoords] = useState(null);
  const [loading, setLoading] = useState(null);
  const [error, setError] = useState(null);
  const [picked, setPicked] = useState(null);
  const [address, setAddress] = useState(null);
  const [addressLoading, setAddressLoading] = useState(false);

  const markPos = mode === 'pick' ? picked : coords;
  const lng = markPos?.[0];
  const lat = markPos?.[1];

  const getLocation = useCallback(async () => {
    setLoading(true);
    setError(null);

    const granted = await requestLocationPermission();
    if (!granted) {
      setError('من فضلك فعّل صلاحية الموقع');
      setLoading(false);
      return null;
    }

    return new Promise(resolve => {
      Geolocation.getCurrentPosition(
        position => {
          const { longitude, latitude } = position.coords;
          const point = [longitude, latitude];
          setCoords(point);
          setLoading(false);
          resolve(point);
        },
        () => {
          setError('تعذّر تحديد موقعك، تأكد من تشغيل الـ GPS');
          setLoading(false);
          resolve(null);
        },
        { enableHighAccuracy: false, timeout: 15000, maximumAge: 10000 },
      );
    });
  }, []);

  useEffect(() => {
    getLocation();
  }, [getLocation]);

  useEffect(() => {
    if (lng == null || lat == null) {
      setAddress(null);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        setAddressLoading(true);
        const result = await fetchAddress([lng, lat], controller.signal);
        setAddress(result);
      } catch (e) {
        if (!axios.isCancel(e)) setAddress(null);
      } finally {
        setAddressLoading(false);
      }
    }, 500);  
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [lng, lat]);

  return {
    markPos,
    coords,
    loading,
    error,
    address,
    addressLoading,
    getLocation,
    pickLocation: setPicked,
  };
}
