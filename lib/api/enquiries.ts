/**
 * PrefAero Enquiries API
 * 
 * Functions for managing flight enquiries
 */

import { apiRequest, API_ENDPOINTS, type ApiResponse } from './client';

export interface EnquiryLeg {
  id?: number;
  leg_number?: number;
  from_airport: string;
  to_airport: string;
  flight_date: string;
  preferred_time?: string;
  passengers: number;
}

export interface Enquiry {
  id: number;
  user_id: number;
  trip_type: 'one-way' | 'return' | 'multi-leg';
  passengers: number;
  notes?: string;
  status: 'pending' | 'quotes_received' | 'booked' | 'expired' | 'cancelled';
  created_at: string;
  updated_at: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  quotes_count?: number;
  legs?: EnquiryLeg[];
  quotes?: any[];
}

export interface CreateEnquiryData {
  trip_type: 'one-way' | 'return' | 'multi-leg';
  passengers: number;
  notes?: string;
  legs: EnquiryLeg[];
}

export interface UpdateEnquiryData {
  status?: Enquiry['status'];
  notes?: string;
}

/**
 * Get all enquiries
 */
export async function getEnquiries(): Promise<ApiResponse<{ enquiries: Enquiry[] }>> {
  return apiRequest<{ enquiries: Enquiry[] }>(API_ENDPOINTS.enquiries, {
    method: 'GET',
  });
}

/**
 * Get single enquiry by ID
 */
export async function getEnquiry(id: number): Promise<ApiResponse<{ enquiry: Enquiry }>> {
  return apiRequest<{ enquiry: Enquiry }>(`${API_ENDPOINTS.enquiries}?id=${id}`, {
    method: 'GET',
  });
}

/**
 * Create new enquiry
 */
export async function createEnquiry(
  data: CreateEnquiryData
): Promise<ApiResponse<{ enquiry_id: number }>> {
  return apiRequest<{ enquiry_id: number }>(API_ENDPOINTS.enquiries, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Update enquiry
 */
export async function updateEnquiry(
  id: number,
  data: UpdateEnquiryData
): Promise<ApiResponse> {
  return apiRequest(`${API_ENDPOINTS.enquiries}?id=${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

/**
 * Delete enquiry
 */
export async function deleteEnquiry(id: number): Promise<ApiResponse> {
  return apiRequest(`${API_ENDPOINTS.enquiries}?id=${id}`, {
    method: 'DELETE',
  });
}
