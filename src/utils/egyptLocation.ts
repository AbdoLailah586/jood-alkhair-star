import { findAddressGovernorate, type Governorate } from '../data/governorates';

export type GeoCoords = [number, number];

const REGION_COORDS: Record<string, GeoCoords> = {
  riyadh: [24.7136, 46.6753],
  makkah: [21.4858, 39.1925],
  eastern: [26.4207, 50.0888],
  madinah: [24.5247, 39.5692],
  qassim: [26.3592, 43.9818],
  asir: [18.2164, 42.5053],
  tabuk: [28.3835, 36.5662],
  hail: [27.5114, 41.7208],
  jazan: [16.8892, 42.5511],
  najran: [17.5656, 44.2289],
  bahah: [20.0129, 41.4677],
  jouf: [29.9697, 40.2064],
  northern_borders: [30.9753, 41.0381],
  uae: [25.2048, 55.2708],
  kuwait: [29.3759, 47.9774],
  qatar: [25.2854, 51.5310],
  bahrain: [26.2285, 50.5860],
  oman: [23.5880, 58.3829],
};

export function coordsForGovernorate(govId?: string): GeoCoords {
  const key = String(govId || '').trim().toLowerCase();
  return REGION_COORDS[key] || [24.7136, 46.6753];
}

export async function reverseGeocodeCoords(lat: number, lng: number): Promise<{
  displayName?: string;
  governorate?: Governorate;
  city?: string;
  district?: string;
  street?: string;
}> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}&accept-language=ar`,
      { headers: { Accept: 'application/json' } }
    );
    if (!res.ok) return {};
    const data = await res.json();
    const addr = data?.address || {};
    const stateName = addr.state || addr.region || '';
    const cityName = addr.city || addr.town || addr.county || '';
    const matched = findAddressGovernorate(stateName, cityName);
    return {
      displayName: data?.display_name || '',
      governorate: matched,
      city: cityName,
      district: addr.suburb || addr.neighbourhood || addr.quarter || '',
      street: addr.road || '',
    };
  } catch {
    return {};
  }
}
