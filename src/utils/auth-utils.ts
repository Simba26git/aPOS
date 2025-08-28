import { useAuthStore } from '@/stores/auth';

/**
 * Utility function to properly log out the user and clear all auth cookies
 */
export function logoutUser() {
  // Clear auth cookie
  document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  
  // Clear auth state in Zustand store
  useAuthStore.getState().logout();
  
  // Redirect to login page
  window.location.href = '/login';
}
