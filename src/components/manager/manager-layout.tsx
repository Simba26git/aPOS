'use client';

import { ReactNode } from 'react';
import { useAuthStore } from '@/stores/auth';
import { redirect } from 'next/navigation';
import ManagerSidebar from './manager-sidebar';
import ManagerHeader from './manager-header';
import './manager-styles.css';

interface ManagerLayoutProps {
  children: ReactNode;
}

export default function ManagerLayout({ children }: ManagerLayoutProps) {
  const { user, isAuthenticated } = useAuthStore();

  // Check if user is authenticated and has manager privileges
  if (!isAuthenticated || !user) {
    redirect('/login');
  }

  if (user.role !== 'MANAGER') {
    redirect('/pos');
  }

  return (
    <div className="h-screen flex">
      <ManagerSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <ManagerHeader />
        <main className="flex-1 overflow-auto p-6 bg-muted/10">
          <div className="manager-specific-styles">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
