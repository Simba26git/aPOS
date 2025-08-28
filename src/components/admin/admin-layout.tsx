'use client';

import { ReactNode } from 'react';
import { useAuthStore } from '@/stores/auth';
import { redirect } from 'next/navigation';
import AdminSidebar from './admin-sidebar';
import AdminHeader from './admin-header';

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { user, isAuthenticated } = useAuthStore();

  // Check if user is authenticated and has admin privileges
  if (!isAuthenticated || !user) {
    redirect('/login');
  }

  if (user.role !== 'ADMIN' && user.role !== 'MANAGER') {
    redirect('/pos');
  }

  return (
    <div className="h-screen flex">
      <AdminSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <AdminHeader />
        <main className="flex-1 overflow-auto p-6 bg-muted/10">
          {children}
        </main>
      </div>
    </div>
  );
}
