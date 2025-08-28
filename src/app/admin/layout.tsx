'use client';

import { useAuthStore } from '@/stores/auth';
import AdminLayout from '@/components/admin/admin-layout';
import ManagerLayout from '@/components/manager/manager-layout';
import AuthGuard from '@/components/auth-guard';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user } = useAuthStore();

  // Use different layouts based on the user role
  return (
    <AuthGuard requiredRole={["ADMIN", "MANAGER"]}>
      {user?.role === "MANAGER" ? (
        <ManagerLayout>{children}</ManagerLayout>
      ) : (
        <AdminLayout>{children}</AdminLayout>
      )}
    </AuthGuard>
  );
}
