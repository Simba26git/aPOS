'use client';

import { useAuthSync } from '@/hooks/use-auth-sync';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Use the auth sync hook to ensure cookies are updated when auth state changes
  useAuthSync();
  
  return <>{children}</>;
}
