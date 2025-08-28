'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth';
import AdminDashboard from '@/components/admin/admin-dashboard-new';

export default function AdminPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    if (user?.role !== 'ADMIN' && user?.role !== 'MANAGER') {
      router.push('/pos');
      return;
    }
  }, [isAuthenticated, user, router]);

  return (
    <div className="space-y-6">
      <AdminDashboard />
    </div>
  );
}
