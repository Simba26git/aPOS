'use client';

import React, { useState } from 'react';
import { 
  Shield, 
  Lock, 
  AlertTriangle, 
  Key, 
  CheckCircle, 
  Clock,
  User,
  DollarSign
} from 'lucide-react';
import { useSecurityStore } from '@/stores/security';
import { useAuthStore } from '@/stores/auth';

interface SecurityGuardProps {
  children: React.ReactNode;
  permission: string;
  action?: string;
  amount?: number;
  requiresApproval?: boolean;
  onApprovalGranted?: () => void;
  onAccessDenied?: () => void;
  fallback?: React.ReactNode;
}

export const SecurityGuard: React.FC<SecurityGuardProps> = ({
  children,
  permission,
  action,
  amount,
  requiresApproval = false,
  onApprovalGranted,
  onAccessDenied,
  fallback
}) => {
  const { user } = useAuthStore();
  const { hasPermission, canPerformAction, requiresApproval: checkApproval, requestApproval, logAction } = useSecurityStore();

  const hasAccess = hasPermission(user?.id || '', permission);
  const canPerform = action ? canPerformAction(user?.id || '', action, amount) : true;
  const needsApproval = action ? checkApproval(user?.id || '', action, amount) : requiresApproval;

  if (!hasAccess) {
    onAccessDenied?.();
    return fallback || (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
        <div className="flex items-center">
          <Shield className="h-5 w-5 text-red-500 mr-2" />
          <span className="text-sm font-medium text-red-700">Access Denied</span>
        </div>
        <p className="text-sm text-red-600 mt-1">
          You don't have permission to perform this action.
        </p>
      </div>
    );
  }

  if (!canPerform || needsApproval) {
    return (
      <ApprovalRequired
        permission={permission}
        action={action || 'unknown'}
        amount={amount}
        onApprovalGranted={() => {
          logAction({
            userId: user?.id || '',
            action: `APPROVAL_GRANTED_${action?.toUpperCase()}`,
            details: `Approval granted for ${action} ${amount ? `($${amount})` : ''}`,
            severity: 'INFO'
          });
          onApprovalGranted?.();
        }}
        onAccessDenied={onAccessDenied}
      >
        {children}
      </ApprovalRequired>
    );
  }

  return <>{children}</>;
};

interface ApprovalRequiredProps {
  children: React.ReactNode;
  permission: string;
  action: string;
  amount?: number;
  onApprovalGranted?: () => void;
  onAccessDenied?: () => void;
}

const ApprovalRequired: React.FC<ApprovalRequiredProps> = ({
  children,
  permission,
  action,
  amount,
  onApprovalGranted,
  onAccessDenied
}) => {
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [supervisorPin, setSupervisorPin] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { user } = useAuthStore();
  const { requestApproval, logAction } = useSecurityStore();

  const handleRequestApproval = async () => {
    if (!user) return;

    const requestId = requestApproval({
      requesterId: user.id,
      requester: user,
      type: action.toUpperCase() as any,
      amount,
      reason: `User requested approval for ${action}${amount ? ` ($${amount})` : ''}`,
      details: { action, amount, permission },
      status: 'PENDING',
      expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
    });

    logAction({
      userId: user.id,
      action: 'APPROVAL_REQUESTED',
      details: `Approval requested for ${action} (Request ID: ${requestId})`,
      severity: 'INFO',
      metadata: { requestId, action, amount }
    });

    setShowApprovalModal(true);
  };

  const handleSupervisorApproval = async () => {
    if (!supervisorPin.trim()) {
      setError('Please enter supervisor PIN');
      return;
    }

    setIsVerifying(true);
    setError(null);

    try {
      // Simulate PIN verification (in real app, verify against database)
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo purposes, accept "1234" as supervisor PIN
      if (supervisorPin === '1234') {
        onApprovalGranted?.();
        setShowApprovalModal(false);
        setSupervisorPin('');
      } else {
        setError('Invalid supervisor PIN');
        logAction({
          userId: user?.id || '',
          action: 'APPROVAL_FAILED',
          details: `Invalid supervisor PIN entered for ${action}`,
          severity: 'WARNING'
        });
      }
    } catch (err) {
      setError('Verification failed. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <>
      <div className="relative">
        <div className="filter blur-sm pointer-events-none">
          {children}
        </div>
        
        <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75 backdrop-blur-sm">
          <div className="bg-white p-6 rounded-lg shadow-lg border max-w-md w-full mx-4">
            <div className="text-center">
              <Lock className="mx-auto h-12 w-12 text-yellow-500" />
              <h3 className="mt-2 text-lg font-medium text-gray-900">Approval Required</h3>
              <p className="mt-1 text-sm text-gray-500">
                This action requires supervisor approval.
              </p>
              
              <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
                <div className="flex items-center text-sm text-yellow-800">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  <span className="font-medium">Action:</span>
                  <span className="ml-1">{action}</span>
                </div>
                {amount && (
                  <div className="flex items-center text-sm text-yellow-800 mt-1">
                    <DollarSign className="h-4 w-4 mr-2" />
                    <span className="font-medium">Amount:</span>
                    <span className="ml-1">${amount.toFixed(2)}</span>
                  </div>
                )}
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={handleRequestApproval}
                  className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 flex items-center justify-center gap-2"
                >
                  <Clock className="h-4 w-4" />
                  Request Approval
                </button>
                <button
                  onClick={() => onAccessDenied?.()}
                  className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Supervisor Approval Modal */}
      {showApprovalModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="text-center">
              <Key className="mx-auto h-12 w-12 text-indigo-500" />
              <h3 className="mt-2 text-lg font-medium text-gray-900">Supervisor Authorization</h3>
              <p className="mt-1 text-sm text-gray-500">
                Enter supervisor PIN to approve this action.
              </p>
            </div>

            <div className="mt-6">
              <label htmlFor="supervisor-pin" className="block text-sm font-medium text-gray-700">
                Supervisor PIN
              </label>
              <input
                type="password"
                id="supervisor-pin"
                value={supervisorPin}
                onChange={(e) => setSupervisorPin(e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Enter PIN"
                maxLength={6}
                onKeyPress={(e) => e.key === 'Enter' && handleSupervisorApproval()}
              />
              {error && (
                <p className="mt-2 text-sm text-red-600">{error}</p>
              )}
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={handleSupervisorApproval}
                disabled={isVerifying || !supervisorPin.trim()}
                className="flex-1 bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700 disabled:bg-gray-400 flex items-center justify-center gap-2"
              >
                {isVerifying ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Verifying...
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    Approve
                  </>
                )}
              </button>
              <button
                onClick={() => {
                  setShowApprovalModal(false);
                  setSupervisorPin('');
                  setError(null);
                  onAccessDenied?.();
                }}
                disabled={isVerifying}
                className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-400 disabled:bg-gray-200"
              >
                Cancel
              </button>
            </div>

            <div className="mt-4 text-xs text-gray-500 text-center">
              For demo purposes, use PIN: 1234
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Quick access component for common protected actions
interface QuickActionProps {
  action: 'void' | 'refund' | 'discount' | 'cash_drawer' | 'price_override';
  amount?: number;
  onSuccess: () => void;
  onCancel?: () => void;
  children: React.ReactNode;
}

export const ProtectedAction: React.FC<QuickActionProps> = ({
  action,
  amount,
  onSuccess,
  onCancel,
  children
}) => {
  const permissionMap = {
    void: 'sales.void',
    refund: 'sales.refund',
    discount: 'sales.discount',
    cash_drawer: 'cash.drawer',
    price_override: 'sales.price_override'
  };

  return (
    <SecurityGuard
      permission={permissionMap[action]}
      action={action}
      amount={amount}
      onApprovalGranted={onSuccess}
      onAccessDenied={onCancel}
    >
      {children}
    </SecurityGuard>
  );
};

export default SecurityGuard;
