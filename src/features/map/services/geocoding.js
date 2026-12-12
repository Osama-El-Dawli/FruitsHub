import { geocodingApi } from '../../../services/geocodingApi';

export async function fetchAddress([lng, lat], signal) {
  const { data } = await geocodingApi.get('/reverse', {
    signal,
    params: {
      format: 'jsonv2',
      lat,
      lon: lng,
      'accept-language': 'ar',
      addressdetails: 1,
    },
  });

  const a = data.address ?? {};

  return {
    street: a.road || a.pedestrian || a.neighbourhood || '',
    city: a.city || a.town || a.village || a.suburb || a.county || '',
    governorate: a.state || '',
    country: a.country || '',
  };
}

export async function searchPlaces(query, signal) {
  const { data } = await geocodingApi.get('/search', {
    signal,
    params: {
      format: 'jsonv2',
      q: query,
      'accept-language': 'ar',
      countrycodes: 'eg',
      limit: 5,
    },
  });

  return data.map(item => ({
    id: String(item.place_id),
    title: item.name || item.display_name.split(',')[0],
    subtitle: item.display_name,
    coords: [parseFloat(item.lon), parseFloat(item.lat)],
  }));
}
