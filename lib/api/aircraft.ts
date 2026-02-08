/**
 * PrefAero Aircraft API
 * 
 * Functions for managing aircraft fleet
 */

import { apiRequest, API_ENDPOINTS, type ApiResponse } from './client';

export type AircraftCategory =
  | 'Very Light Jet'
  | 'Light Jet'
  | 'Midsize Jet'
  | 'Super-Midsize Jet'
  | 'Large Jet'
  | 'VIP Airliner'
  | 'Single-Engine Turboprop'
  | 'Twin-Engine Turboprop'
  | 'Single-Engine Helicopter'
  | 'Twin-Engine Helicopter';

export interface Aircraft {
  id: number;
  operator_id: number;
  registration: string;
  type: string;
  category: AircraftCategory;
  seats: number;
  year_of_manufacture?: number;
  base_airport?: string;
  status: 'available' | 'maintenance' | 'chartered' | 'inactive';
  created_at: string;
  updated_at: string;
  operator_name?: string;
}

export interface CreateAircraftData {
  registration: string;
  type: string;
  category: AircraftCategory;
  seats: number;
  year_of_manufacture?: number;
  base_airport?: string;
  status?: Aircraft['status'];
}

export interface UpdateAircraftData {
  type?: string;
  category?: AircraftCategory;
  seats?: number;
  year_of_manufacture?: number;
  base_airport?: string;
  status?: Aircraft['status'];
}

/**
 * Get all aircraft
 */
export async function getAircraft(params?: {
  operator_id?: number;
  status?: Aircraft['status'];
  category?: AircraftCategory;
}): Promise<ApiResponse<{ aircraft: Aircraft[] }>> {
  const queryParams = new URLSearchParams();
  if (params?.operator_id) queryParams.set('operator_id', params.operator_id.toString());
  if (params?.status) queryParams.set('status', params.status);
  if (params?.category) queryParams.set('category', params.category);

  const url = queryParams.toString()
    ? `${API_ENDPOINTS.aircraft}?${queryParams}`
    : API_ENDPOINTS.aircraft;

  return apiRequest<{ aircraft: Aircraft[] }>(url, {
    method: 'GET',
  });
}

/**
 * Get single aircraft by ID
 */
export async function getAircraftById(id: number): Promise<ApiResponse<{ aircraft: Aircraft }>> {
  return apiRequest<{ aircraft: Aircraft }>(`${API_ENDPOINTS.aircraft}?id=${id}`, {
    method: 'GET',
  });
}

/**
 * Create new aircraft (operators only)
 */
export async function createAircraft(
  data: CreateAircraftData
): Promise<ApiResponse<{ aircraft_id: number }>> {
  return apiRequest<{ aircraft_id: number }>(API_ENDPOINTS.aircraft, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Update aircraft
 */
export async function updateAircraft(
  id: number,
  data: UpdateAircraftData
): Promise<ApiResponse> {
  return apiRequest(`${API_ENDPOINTS.aircraft}?id=${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

/**
 * Delete aircraft
 */
export async function deleteAircraft(id: number): Promise<ApiResponse> {
  return apiRequest(`${API_ENDPOINTS.aircraft}?id=${id}`, {
    method: 'DELETE',
  });
}
