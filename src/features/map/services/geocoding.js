import { geocodingApi } from "../../../services/geocodingApi";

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
