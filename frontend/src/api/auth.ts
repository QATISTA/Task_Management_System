import { apiRequest, setToken, clearToken } from './client';
import type { User } from '../types';

interface AuthResponse {
  token: string;
  user: User;
}

export async function signup(name: string, email: string, password: string): Promise<User> {
  const data = await apiRequest<AuthResponse>('/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });

  setToken(data.token);
  localStorage.setItem('teamflow_user', JSON.stringify(data.user));
  return data.user;
}

export async function login(email: string, password: string): Promise<User> {
  const data = await apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });

  setToken(data.token);
  localStorage.setItem('teamflow_user', JSON.stringify(data.user));
  return data.user;
}

export async function logout(): Promise<void> {
  clearToken();
  localStorage.removeItem('teamflow_user');
}

export async function getCurrentUser(): Promise<User | null> {
  const userStr = localStorage.getItem('teamflow_user');
  if (!userStr) return null;
  
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
}
