/**
 * PrefAero Authentication API
 * 
 * Functions for user authentication and session management
 */

import { apiRequest, API_ENDPOINTS, type ApiResponse } from './client';

export interface User {
  id: number;
  email: string;
  role: 'customer' | 'operator' | 'admin';
  name: string;
  company?: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
  role?: 'customer' | 'operator' | 'admin'; // For dev mode
}

export interface RegisterData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone?: string;
  role: 'customer' | 'operator';
  company_name?: string;
  aoc_number?: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  user?: User;
  dev_mode?: boolean;
}

export interface RegisterResponse {
  success: boolean;
  message: string;
  user_id?: number;
  status?: string;
}

/**
 * Login user
 */
export async function login(credentials: LoginCredentials): Promise<LoginResponse> {
  const response = await apiRequest<LoginResponse>(API_ENDPOINTS.auth.login, {
    method: 'POST',
    body: JSON.stringify(credentials),
  });

  if (response.success) {
    return response as unknown as LoginResponse;
  }

  return {
    success: false,
    message: 'message' in response ? response.message : 'Login failed',
  };
}

/**
 * Register new user
 */
export async function register(data: RegisterData): Promise<RegisterResponse> {
  const response = await apiRequest<RegisterResponse>(API_ENDPOINTS.auth.register, {
    method: 'POST',
    body: JSON.stringify(data),
  });

  if (response.success) {
    return response as unknown as RegisterResponse;
  }

  return {
    success: false,
    message: 'message' in response ? response.message : 'Registration failed',
  };
}

/**
 * Logout current user
 */
export async function logout(): Promise<ApiResponse> {
  return apiRequest(API_ENDPOINTS.auth.logout, {
    method: 'POST',
  });
}

/**
 * Get current user data
 */
export async function getCurrentUser(): Promise<ApiResponse<{ user: User }>> {
  return apiRequest<{ user: User }>(API_ENDPOINTS.auth.me, {
    method: 'GET',
  });
}

/**
 * Check if user is authenticated
 */
export async function checkAuth(): Promise<{ isAuthenticated: boolean; user: User | null }> {
  const response = await getCurrentUser();

  if (response.success && 'user' in response) {
    return {
      isAuthenticated: true,
      user: response.user,
    };
  }

  return {
    isAuthenticated: false,
    user: null,
  };
}
