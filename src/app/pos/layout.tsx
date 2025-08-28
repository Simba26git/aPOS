'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/stores/auth';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

export default function PosLayout({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const { isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    console.log('POS Layout - Auth State:', { isAuthenticated, user });
    
    // Simple check without redirecting immediately
    if (!isAuthenticated || !user) {
      console.log('POS Layout - Not authenticated');
    } else {
      console.log('POS Layout - Authenticated as:', user.role);
      // Set a cookie to help with state persistence
      if (typeof document !== 'undefined') {
        const authData = {
          isAuthenticated: true,
          user: {
            id: user.id,
            role: user.role,
            email: user.email,
          },
        };
        document.cookie = `auth-token=${encodeURIComponent(JSON.stringify(authData))}; path=/; max-age=86400`;
      }
    }
    
    // Allow render after a brief delay
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 500);
    
    return () => clearTimeout(timer);
  }, [isAuthenticated, user]);
  
  if (!isReady) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading POS interface...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
