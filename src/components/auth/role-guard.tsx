'use client';

import { useAuthStore } from '@/stores/auth';
import { ReactNode } from 'react';

interface RoleGuardProps {
  children: ReactNode;
  allowedRoles: ('ADMIN' | 'MANAGER' | 'CASHIER')[];
  fallback?: ReactNode;
}

export function RoleGuard({ children, allowedRoles, fallback }: RoleGuardProps) {
  const { user, isAuthenticated } = useAuthStore();

  if (!isAuthenticated || !user) {
    return fallback || null;
  }

  if (!allowedRoles.includes(user.role)) {
    return fallback || null;
  }

  return <>{children}</>;
}

interface PermissionProps {
  children: ReactNode;
  role: 'ADMIN' | 'MANAGER' | 'CASHIER';
  fallback?: ReactNode;
}

export function HasPermission({ children, role, fallback }: PermissionProps) {
  const { user } = useAuthStore();

  if (!user) return fallback || null;

  // Admin has all permissions
  if (user.role === 'ADMIN') return <>{children}</>;
  
  // Manager has manager and cashier permissions
  if (user.role === 'MANAGER' && (role === 'MANAGER' || role === 'CASHIER')) {
    return <>{children}</>;
  }
  
  // Cashier only has cashier permissions
  if (user.role === 'CASHIER' && role === 'CASHIER') {
    return <>{children}</>;
  }

  return fallback || null;
}

export function usePermissions() {
  const { user } = useAuthStore();

  const hasPermission = (requiredRole: 'ADMIN' | 'MANAGER' | 'CASHIER') => {
    if (!user) return false;

    // Admin has all permissions
    if (user.role === 'ADMIN') return true;
    
    // Manager has manager and cashier permissions
    if (user.role === 'MANAGER' && (requiredRole === 'MANAGER' || requiredRole === 'CASHIER')) {
      return true;
    }
    
    // Cashier only has cashier permissions
    if (user.role === 'CASHIER' && requiredRole === 'CASHIER') {
      return true;
    }

    return false;
  };

  const isAdmin = () => user?.role === 'ADMIN';
  const isManager = () => user?.role === 'MANAGER';
  const isCashier = () => user?.role === 'CASHIER';

  return {
    hasPermission,
    isAdmin,
    isManager,
    isCashier,
    canAccessAdmin: isAdmin(),
    canManageProducts: isAdmin() || isManager(),
    canManageUsers: isAdmin(),
    canProcessSales: hasPermission('CASHIER')
  };
}
