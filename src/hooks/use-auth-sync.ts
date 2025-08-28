import { useEffect, useRef } from 'react';
import { useAuthStore } from '@/stores/auth';

/**
 * Custom hook to synchronize Zustand auth state with cookies for middleware
 */
export function useAuthSync() {
  const { user, isAuthenticated } = useAuthStore();
  const initialRenderRef = useRef(true);
  
  useEffect(() => {
    // Skip first render to prevent cookie problems during hydration
    if (initialRenderRef.current) {
      console.log('Initial render, skipping auth sync');
      initialRenderRef.current = false;
      return;
    }
    
    // Sync auth state with cookies for middleware consumption
    const syncAuthState = () => {
      try {
        if (isAuthenticated && user) {
          // Create simplified auth data to store in cookie
          const authData = {
            isAuthenticated,
            user: {
              id: user.id,
              role: user.role,
              email: user.email,
            },
          };
          
          // Store in cookie for middleware with expiration
          document.cookie = `auth-token=${encodeURIComponent(JSON.stringify(authData))}; path=/; max-age=86400`; // 24 hours
          console.log('Auth state synchronized with cookies:', { role: user.role });
        } else {
          console.log('No auth state to sync or user is logged out');
        }
      } catch (error) {
        console.error('Error syncing auth state:', error);
      }
    };

    // Run synchronization after a short delay to ensure state is stable
    const syncTimeout = setTimeout(syncAuthState, 200);
    
    return () => clearTimeout(syncTimeout);
  }, [isAuthenticated, user]);
}
