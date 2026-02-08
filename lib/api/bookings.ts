/**
 * PrefAero Bookings API
 * 
 * Functions for managing bookings
 */

import { apiRequest, API_ENDPOINTS, type ApiResponse } from './client';

export interface Booking {
  id: number;
  quote_id: number;
  customer_id: number;
  operator_id: number;
  total_price: number;
  currency: string;
  commission_amount: number;
  flight_date: string;
  booking_status: 'confirmed' | 'completed' | 'cancelled';
  payment_status: 'pending' | 'paid' | 'refunded';
  created_at: string;
  updated_at: string;
  // Joined data
  customer_first_name?: string;
  customer_last_name?: string;
  customer_email?: string;
  operator_name?: string;
  operator_email?: string;
  aircraft_id?: number;
  registration?: string;
  aircraft_type?: string;
  category?: string;
  trip_type?: string;
  legs?: any[];
  commission?: any;
}

export interface UpdateBookingData {
  booking_status?: Booking['booking_status'];
  payment_status?: Booking['payment_status'];
}

/**
 * Get all bookings
 */
export async function getBookings(params?: {
  booking_status?: Booking['booking_status'];
  payment_status?: Booking['payment_status'];
}): Promise<ApiResponse<{ bookings: Booking[] }>> {
  const queryParams = new URLSearchParams();
  if (params?.booking_status) queryParams.set('booking_status', params.booking_status);
  if (params?.payment_status) queryParams.set('payment_status', params.payment_status);

  const url = queryParams.toString()
    ? `${API_ENDPOINTS.bookings}?${queryParams}`
    : API_ENDPOINTS.bookings;

  return apiRequest<{ bookings: Booking[] }>(url, {
    method: 'GET',
  });
}

/**
 * Get single booking by ID
 */
export async function getBooking(id: number): Promise<ApiResponse<{ booking: Booking }>> {
  return apiRequest<{ booking: Booking }>(`${API_ENDPOINTS.bookings}?id=${id}`, {
    method: 'GET',
  });
}

/**
 * Update booking
 */
export async function updateBooking(id: number, data: UpdateBookingData): Promise<ApiResponse> {
  return apiRequest(`${API_ENDPOINTS.bookings}?id=${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

/**
 * Cancel booking
 */
export async function cancelBooking(id: number): Promise<ApiResponse> {
  return updateBooking(id, { booking_status: 'cancelled' });
}

/**
 * Complete booking
 */
export async function completeBooking(id: number): Promise<ApiResponse> {
  return updateBooking(id, { booking_status: 'completed' });
}
