'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const [redirecting, setRedirecting] = useState(true);
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    // Forceful redirection with direct window location to avoid Next.js caching issues
    if (!isAuthenticated) {
      window.location.href = '/login';
      return;
    }

    // Redirect based on user role with direct window navigation
    if (user?.role === 'ADMIN' || user?.role === 'MANAGER') {
      window.location.href = '/admin';
    } else {
      window.location.href = '/pos';
    }

    // Set a timeout to ensure we don't show loading forever
    const timer = setTimeout(() => {
      setRedirecting(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [user, isAuthenticated]);

  // If redirection didn't work, show manual links
  if (!redirecting) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="w-96">
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground">
              If you are seeing this message, please click one of these links:
            </p>
            <div className="mt-4 space-y-2">
              <button 
                onClick={() => router.push('/admin')} 
                className="w-full bg-primary text-primary-foreground py-2 rounded"
              >
                Go to Admin Dashboard
              </button>
              <button 
                onClick={() => router.push('/pos')} 
                className="w-full bg-primary text-primary-foreground py-2 rounded"
              >
                Go to POS Screen
              </button>
              <button 
                onClick={() => router.push('/login')} 
                className="w-full bg-secondary text-secondary-foreground py-2 rounded"
              >
                Go to Login
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show loading state during redirection
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Card className="w-96">
        <CardContent className="p-6 text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Redirecting to your dashboard...</p>
        </CardContent>
      </Card>
    </div>
  );
}
