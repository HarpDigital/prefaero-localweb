/**
 * PrefAero Quotes API
 *
 * Functions for managing quotes and quote images
 */

import { apiRequest, API_ENDPOINTS, API_BASE_URL, REQUEST_CONFIG, type ApiResponse } from './client';

export interface QuoteImage {
  id: number;
  sort_order: number;
}

export interface Quote {
  id: number;
  enquiry_id: number;
  operator_id: number;
  aircraft_id: number;
  total_price: number;
  currency: string;
  flight_cost?: number;
  fuel_cost?: number;
  airport_fees?: number;
  crew_cost?: number;
  estimated_flight_time?: string;
  commission_percent: number;
  status: 'submitted' | 'accepted' | 'declined' | 'expired';
  valid_until: string;
  operator_notes?: string;
  created_at: string;
  updated_at: string;
  // Quote images (single quote has full list; list has primary only)
  images?: QuoteImage[];
  primary_image_id?: number | null;
  // Joined data
  registration?: string;
  aircraft_type?: string;
  category?: string;
  operator_name?: string;
  operator_email?: string;
  seats?: number;
}

/** Build URL for a quote image (thumbnail or full); use in img src */
export function getQuoteImageUrl(imageId: number): string {
  return `${API_BASE_URL.replace(/\/$/, '')}/endpoints/quote-images.php?id=${imageId}`;
}

export interface CreateQuoteData {
  enquiry_id: number;
  aircraft_id: number;
  total_price: number;
  currency?: string;
  flight_cost?: number;
  fuel_cost?: number;
  airport_fees?: number;
  crew_cost?: number;
  estimated_flight_time?: string;
  commission_percent?: number;
  operator_notes?: string;
}

export interface UpdateQuoteData {
  status: Quote['status'];
}

/**
 * Get all quotes
 */
export async function getQuotes(params?: {
  enquiry_id?: number;
  status?: Quote['status'];
}): Promise<ApiResponse<{ quotes: Quote[] }>> {
  const queryParams = new URLSearchParams();
  if (params?.enquiry_id) queryParams.set('enquiry_id', params.enquiry_id.toString());
  if (params?.status) queryParams.set('status', params.status);

  const url = queryParams.toString()
    ? `${API_ENDPOINTS.quotes}?${queryParams}`
    : API_ENDPOINTS.quotes;

  return apiRequest<{ quotes: Quote[] }>(url, {
    method: 'GET',
  });
}

/**
 * Get single quote by ID
 */
export async function getQuote(id: number): Promise<ApiResponse<{ quote: Quote }>> {
  return apiRequest<{ quote: Quote }>(`${API_ENDPOINTS.quotes}?id=${id}`, {
    method: 'GET',
  });
}

/**
 * Create new quote (operators only)
 */
export async function createQuote(
  data: CreateQuoteData
): Promise<ApiResponse<{ quote_id: number }>> {
  return apiRequest<{ quote_id: number }>(API_ENDPOINTS.quotes, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Update quote status
 */
export async function updateQuote(id: number, data: UpdateQuoteData): Promise<ApiResponse> {
  return apiRequest(`${API_ENDPOINTS.quotes}?id=${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

/**
 * Accept quote (customers only)
 */
export async function acceptQuote(id: number): Promise<ApiResponse<{ booking_id: number }>> {
  return apiRequest<{ booking_id: number }>(`${API_ENDPOINTS.quotes}?id=${id}`, {
    method: 'PUT',
    body: JSON.stringify({ status: 'accepted' }),
  });
}

/**
 * Decline quote (customers only)
 */
export async function declineQuote(id: number): Promise<ApiResponse> {
  return apiRequest(`${API_ENDPOINTS.quotes}?id=${id}`, {
    method: 'PUT',
    body: JSON.stringify({ status: 'declined' }),
  });
}

/** Max images per quote (enforced by API and UI) */
export const MAX_QUOTE_IMAGES = 10;

export interface UploadQuoteImagesResponse {
  success: true;
  message: string;
  uploaded: { id: number; sort_order: number }[];
}

/**
 * Upload aircraft images for a quote (operators only). Max 10 per quote, JPEG/PNG/WebP, 5MB each.
 */
export async function uploadQuoteImages(
  quoteId: number,
  files: File[]
): Promise<ApiResponse<UploadQuoteImagesResponse>> {
  const formData = new FormData();
  formData.append('quote_id', String(quoteId));
  files.forEach((file) => formData.append('images[]', file));

  const response = await fetch(API_ENDPOINTS.quoteImages, {
    method: 'POST',
    credentials: REQUEST_CONFIG.credentials,
    body: formData,
  });

  const data = await response.json();
  if (!response.ok) {
    return {
      success: false,
      message: data.message || `Upload failed: ${response.status}`,
    };
  }
  return { success: true, ...data };
}
