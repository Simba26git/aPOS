import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '@/types';
import { useActivityStore } from './activity';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  biometricEnabled: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  login: (email: string, password: string) => Promise<void>;
  loginWithBiometric: () => Promise<void>;
  logout: () => void;
  clearError: () => void;
  setBiometricEnabled: (enabled: boolean) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      biometricEnabled: false,

      setUser: (user) => set({ 
        user, 
        isAuthenticated: !!user,
        error: null 
      }),
      
      setBiometricEnabled: (enabled: boolean) => set({
        biometricEnabled: enabled
      }),

      setLoading: (loading) => set({ isLoading: loading }),

      setError: (error) => set({ error }),

      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null });
        
        try {
          // For demo purposes, we'll simulate a login
          // In a real app, this would make an API call
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          if (email && password) {
            // Determine role based on email for demo
            let role: 'ADMIN' | 'MANAGER' | 'CASHIER' = 'CASHIER';
            let name = email.split('@')[0] || 'User';
            
            if (email.toLowerCase().includes('admin') || email === 'admin@pos.com') {
              role = 'ADMIN';
              name = 'Admin User';
            } else if (email.toLowerCase().includes('manager') || email === 'manager@pos.com') {
              role = 'MANAGER';
              name = 'Manager User';
            }
            
            const mockUser: User = {
              id: '1',
              email,
              name,
              role,
              isActive: true,
              createdAt: new Date(),
              updatedAt: new Date(),
            };
            
            set({ 
              user: mockUser, 
              isAuthenticated: true, 
              isLoading: false,
              error: null 
            });
            
            // Assign default role in security store if not already assigned
            const { useSecurityStore } = await import('./security');
            const securityStore = useSecurityStore.getState();
            const existingPrivileges = securityStore.getUserPrivileges(mockUser.id);
            
            if (!existingPrivileges) {
              let defaultRoleId = 'cashier';
              if (role === 'ADMIN') defaultRoleId = 'admin';
              else if (role === 'MANAGER') defaultRoleId = 'manager';
              
              securityStore.assignRole(mockUser.id, defaultRoleId);
              securityStore.logAction({
                userId: mockUser.id,
                action: 'USER_LOGIN',
                details: `User logged in and assigned ${defaultRoleId} role`,
                severity: 'INFO'
              });
            }
            
            // Record the login activity
            useActivityStore.getState().recordLogin(
              mockUser.id, 
              mockUser.name, 
              mockUser.role,
              `Logged in with email: ${email}`
            );
          } else {
            throw new Error('Invalid credentials');
          }
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Login failed',
            isLoading: false 
          });
        }
      },

      loginWithBiometric: async () => {
        set({ isLoading: true, error: null });
        
        try {
          // Simulate biometric authentication for demo purposes
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // Get the currently stored user or create a default one
          const storedState = get();
          let userToAuthenticate = storedState.user;
          
          // If no user exists in storage, use a default admin user
          if (!userToAuthenticate) {
            userToAuthenticate = {
              id: '1',
              email: 'admin@pos.com',
              name: 'Admin User',
              role: 'ADMIN',
              isActive: true,
              createdAt: new Date(),
              updatedAt: new Date(),
            };
          }
          
          set({ 
            user: userToAuthenticate, 
            isAuthenticated: true, 
            isLoading: false,
            error: null 
          });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Biometric authentication failed',
            isLoading: false 
          });
        }
      },
      
      logout: () => {
        // Record logout activity before clearing the user
        const currentUser = get().user;
        if (currentUser) {
          useActivityStore.getState().recordLogout(
            currentUser.id, 
            currentUser.name, 
            currentUser.role,
            `User logged out`
          );
        }
        
        // Clear auth cookie first
        if (typeof document !== 'undefined') {
          document.cookie = 'auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
          console.log('Auth cookie cleared during logout');
        }
        
        // Then clear store state
        set({ 
          user: null, 
          isAuthenticated: false, 
          error: null 
        });
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        biometricEnabled: state.biometricEnabled,
      }),
      storage: {
        getItem: (name) => {
          if (typeof window !== 'undefined') {
            const str = localStorage.getItem(name);
            if (str) return JSON.parse(str);
          }
          return null;
        },
        setItem: (name, value) => {
          if (typeof window !== 'undefined') {
            localStorage.setItem(name, JSON.stringify(value));
          }
        },
        removeItem: (name) => {
          if (typeof window !== 'undefined') {
            localStorage.removeItem(name);
          }
        },
      },
    }
  )
);
