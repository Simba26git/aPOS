'use client';

import { useSecurityStore } from '@/stores/security';
import { useAuthStore } from '@/stores/auth';
import { toast } from 'sonner';

export const usePermissionCheck = () => {
  const { user } = useAuthStore();
  const { hasPermission, canPerformAction, requiresApproval, logAction } = useSecurityStore();

  const checkPermission = (permission: string, showToast = true) => {
    const hasAccess = hasPermission(user?.id || '', permission);
    
    if (!hasAccess && showToast) {
      toast.error('Access Denied', {
        description: `You don't have permission for: ${permission.replace('.', ' → ')}`
      });
      
      logAction({
        userId: user?.id || '',
        action: 'ACCESS_DENIED',
        details: `Attempted to access: ${permission}`,
        severity: 'WARNING'
      });
    }
    
    return hasAccess;
  };

  const checkAction = (action: string, amount?: number, showToast = true) => {
    const canPerform = canPerformAction(user?.id || '', action, amount);
    const needsApproval = requiresApproval(user?.id || '', action, amount);
    
    if (!canPerform && showToast) {
      toast.error('Action Not Allowed', {
        description: `You cannot perform: ${action}${amount ? ` for $${amount}` : ''}`
      });
      
      logAction({
        userId: user?.id || '',
        action: 'ACTION_BLOCKED',
        details: `Blocked ${action}${amount ? ` ($${amount})` : ''}`,
        severity: 'WARNING'
      });
    }
    
    return { canPerform, needsApproval };
  };

  const logUserAction = (action: string, details: string, severity: 'INFO' | 'WARNING' | 'ERROR' = 'INFO') => {
    logAction({
      userId: user?.id || '',
      action,
      details,
      severity
    });
  };

  return {
    checkPermission,
    checkAction,
    logUserAction,
    hasPermission: (permission: string) => hasPermission(user?.id || '', permission),
    canPerformAction: (action: string, amount?: number) => canPerformAction(user?.id || '', action, amount),
    requiresApproval: (action: string, amount?: number) => requiresApproval(user?.id || '', action, amount)
  };
};

// Hook for protecting routes/components
export const useRouteProtection = (requiredPermission: string) => {
  const { checkPermission } = usePermissionCheck();
  
  return checkPermission(requiredPermission, false);
};

export default usePermissionCheck;
