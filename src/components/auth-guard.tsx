'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface AuthGuardProps {
  children: React.ReactNode;
  requiredRole?: 'ADMIN' | 'MANAGER' | 'CASHIER' | Array<'ADMIN' | 'MANAGER' | 'CASHIER'>;
}

export default function AuthGuard({ children, requiredRole }: AuthGuardProps) {
  const [checking, setChecking] = useState(true);
  const { isAuthenticated, user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    console.log('AuthGuard checking auth state:', { isAuthenticated, user, requiredRole });
    
    // Wait a moment for state to stabilize
    const authCheck = setTimeout(() => {
      // Check if user is authenticated
      if (!isAuthenticated || !user) {
        console.log('Not authenticated, redirecting to login page');
        toast.error('Please login to access this page');
        window.location.href = '/login';
        return;
      }

      // Check if user has required role
      if (requiredRole) {
        const requiredRoles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
        
        if (!requiredRoles.includes(user.role as any)) {
          console.log(`Unauthorized: Required roles are ${requiredRoles.join(' or ')}`);
          toast.error(`You don't have permission to access this page`);
          window.location.href = '/pos';
          return;
        }
      }

      console.log('Auth check passed, rendering content');
      setChecking(false);
    }, 500); // Increased delay to allow state to stabilize

    // Clean up timeout
    return () => clearTimeout(authCheck);
  }, [isAuthenticated, user, requiredRole]);

  if (checking) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Verifying access...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
