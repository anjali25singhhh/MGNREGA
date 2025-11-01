import axios, { AxiosError } from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:3001';

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
});

// Retry logic with exponential backoff
const retryRequest = async <T>(fn: () => Promise<T>, retries = 3, delay = 1000): Promise<T> => {
  try {
    return await fn();
  } catch (error) {
    if (retries === 0) throw error;
    
    const axiosError = error as AxiosError;
    // Only retry on network errors or 5xx server errors
    if (!axiosError.response || (axiosError.response.status >= 500)) {
      await new Promise(resolve => setTimeout(resolve, delay));
      return retryRequest(fn, retries - 1, delay * 2);
    }
    throw error;
  }
};

export async function fetchStates() {
  return retryRequest(async () => {
    const { data } = await api.get('/api/states');
    return data;
  });
}

export async function fetchDistricts(stateCode?: string) {
  return retryRequest(async () => {
    const params = stateCode ? { stateCode } : {};
    const { data } = await api.get('/api/districts', { params });
    return data;
  });
}

export async function fetchFinancialYears() {
  return retryRequest(async () => {
    const { data } = await api.get('/api/financial-years');
    return data;
  });
}

export async function fetchDistrictData(districtCode: string, finYear?: string) {
  return retryRequest(async () => {
    const params = finYear ? { finYear } : {};
    const { data } = await api.get(`/api/district-data/${districtCode}`, { params });
    return data;
  });
}

export async function reverseGeocode(lat: number, lon: number) {
  return retryRequest(async () => {
    const { data } = await api.post('/api/reverse-geocode', { lat, lon });
    return data;
  });
}
