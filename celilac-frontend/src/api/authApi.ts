import { apiClient } from './apiClient';
import type { LoginRequest, LoginResponse } from '../types/auth';

export async function login(credentials: LoginRequest): Promise<LoginResponse> {
  const { data } = await apiClient.post<LoginResponse>('/auth/login', credentials);
  return data;
}
