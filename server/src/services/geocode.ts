import axios from 'axios';
import { config } from '../config';
import { prisma } from '../db';

export async function reverseGeocode(lat: number, lon: number) {
  // Round to 3 decimals for cache key (~111m resolution)
  const roundedLat = Math.round(lat * 1000) / 1000;
  const roundedLon = Math.round(lon * 1000) / 1000;

  // Check cache
  const cached = await prisma.locationCache.findUnique({
    where: { lat_lon: { lat: roundedLat, lon: roundedLon } },
  });

  if (cached) {
    return { district: cached.district, state: cached.state, cached: true };
  }

  // Call Nominatim
  try {
    const url = `${config.nominatimBase}/reverse?format=json&lat=${lat}&lon=${lon}&addressdetails=1`;
    const response = await axios.get(url, {
      headers: { 'User-Agent': 'MGNREGA-App/1.0' },
      timeout: 10000,
    });

    const address = response.data.address || {};
    const district =
      address.county ||
      address.state_district ||
      address.district ||
      address.city ||
      null;
    const state = address.state || null;

    // Store in cache
    await prisma.locationCache.create({
      data: {
        lat: roundedLat,
        lon: roundedLon,
        district,
        state,
      },
    });

    return { district, state, cached: false };
  } catch (error) {
    console.error('Nominatim error:', error);
    return { district: null, state: null, error: 'Geocoding failed' };
  }
}
