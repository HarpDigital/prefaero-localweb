/**
 * PrefAero API Client Configuration
 * 
 * Centralized configuration for API calls to PHP backend
 */

// API Base URL - update this based on your environment
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost/api';

// API Endpoints
export const API_ENDPOINTS = {
  // Authentication
  auth: {
    login: `${API_BASE_URL}/auth/login.php`,
    register: `${API_BASE_URL}/auth/register.php`,
    logout: `${API_BASE_URL}/auth/logout.php`,
    me: `${API_BASE_URL}/auth/me.php`,
  },
  // Enquiries
  enquiries: `${API_BASE_URL}/endpoints/enquiries.php`,
  // Quotes
  quotes: `${API_BASE_URL}/endpoints/quotes.php`,
  // Aircraft
  aircraft: `${API_BASE_URL}/endpoints/aircraft.php`,
  // Bookings
  bookings: `${API_BASE_URL}/endpoints/bookings.php`,
  // Quote images (upload + serve)
  quoteImages: `${API_BASE_URL}/endpoints/quote-images.php`,
} as const;

// Request configuration
export const REQUEST_CONFIG = {
  headers: {
    'Content-Type': 'application/json',
  },
  credentials: 'include' as RequestCredentials, // Send cookies for session
};

/**
 * API Error type
 */
export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}

/**
 * API Success response type
 */
export interface ApiSuccess<T = any> {
  success: true;
  data?: T;
  message?: string;
}

export type ApiResponse<T = any> = ApiSuccess<T> | ApiError;

/**
 * Check if response is an error
 */
export function isApiError(response: ApiResponse): response is ApiError {
  return !response.success;
}

/**
 * Make API request with error handling
 */
export async function apiRequest<T = any>(
  url: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(url, {
      ...REQUEST_CONFIG,
      ...options,
      headers: {
        ...REQUEST_CONFIG.headers,
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data.message || `HTTP ${response.status}: ${response.statusText}`,
      };
    }

    return {
      success: true,
      ...data,
    };
  } catch (error) {
    console.error('API Request Error:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Network error occurred',
    };
  }
}
