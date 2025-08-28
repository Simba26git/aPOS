'use client';

import React, { useState } from 'react';
import { 
  Shield, 
  Users, 
  DollarSign, 
  Percent, 
  RotateCcw,
  CreditCard,
  Key,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';
import { SecurityGuard, ProtectedAction } from '@/components/security/SecurityGuard';
import { useSecurityStore } from '@/stores/security';
import { useAuthStore } from '@/stores/auth';

interface SecurityDemoProps {
  className?: string;
}

const SecurityDemo: React.FC<SecurityDemoProps> = ({ className }) => {
  const { user } = useAuthStore();
  const { getUserPrivileges, getRole, getSecurityLogs } = useSecurityStore();
  const [testAmount, setTestAmount] = useState(100);
  const [discountPercent, setDiscountPercent] = useState(15);
  const [lastAction, setLastAction] = useState<string | null>(null);

  const userPrivileges = getUserPrivileges(user?.id || '');
  const userRole = userPrivileges ? getRole(userPrivileges.roleId) : null;
  const recentLogs = getSecurityLogs(user?.id, 5);

  const handleProtectedAction = (actionName: string) => {
    setLastAction(`✅ ${actionName} completed successfully!`);
    setTimeout(() => setLastAction(null), 3000);
  };

  const handleActionDenied = (actionName: string) => {
    setLastAction(`❌ ${actionName} was denied - insufficient privileges`);
    setTimeout(() => setLastAction(null), 3000);
  };

  return (
    <div className={`space-y-6 ${className || ''}`}>
      {/* Current User Status */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-gray-900">Security Status</h2>
          <Shield className="h-6 w-6 text-indigo-600" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center">
              <Users className="h-5 w-5 text-gray-500 mr-2" />
              <span className="text-sm font-medium text-gray-700">Current User</span>
            </div>
            <p className="text-lg font-semibold text-gray-900 mt-1">
              {user?.name}
            </p>
            <p className="text-sm text-gray-500">{user?.email}</p>
          </div>

          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center">
              <Key className="h-5 w-5 text-blue-500 mr-2" />
              <span className="text-sm font-medium text-blue-700">Role</span>
            </div>
            <p className="text-lg font-semibold text-blue-900 mt-1">
              {userRole?.name || 'No Role'}
            </p>
            <p className="text-sm text-blue-600">
              {userRole?.permissions.length || 0} permissions
            </p>
          </div>

          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
              <span className="text-sm font-medium text-green-700">Limits</span>
            </div>
            <p className="text-sm text-green-900 mt-1">
              Max Discount: {userRole?.maxDiscountPercent}%
            </p>
            <p className="text-sm text-green-900">
              Max Refund: ${userRole?.maxRefundAmount}
            </p>
          </div>
        </div>

        {lastAction && (
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">{lastAction}</p>
          </div>
        )}
      </div>

      {/* Protected Actions Demo */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Protected Actions Demo</h3>
        <p className="text-sm text-gray-600 mb-6">
          Try these actions to see the security system in action. Some may require approval based on your role.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Discount Action */}
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3 flex items-center">
              <Percent className="h-4 w-4 mr-2 text-green-500" />
              Apply Discount
            </h4>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700">Discount %</label>
                <input
                  type="number"
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(Number(e.target.value))}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-2 py-1 text-sm"
                  min="0"
                  max="100"
                />
              </div>
              <ProtectedAction
                action="discount"
                amount={discountPercent}
                onSuccess={() => handleProtectedAction(`Applied ${discountPercent}% discount`)}
                onCancel={() => handleActionDenied('Discount application')}
              >
                <button className="w-full bg-green-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-green-700">
                  Apply {discountPercent}% Discount
                </button>
              </ProtectedAction>
            </div>
          </div>

          {/* Refund Action */}
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3 flex items-center">
              <RotateCcw className="h-4 w-4 mr-2 text-blue-500" />
              Process Refund
            </h4>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700">Amount ($)</label>
                <input
                  type="number"
                  value={testAmount}
                  onChange={(e) => setTestAmount(Number(e.target.value))}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-2 py-1 text-sm"
                  min="0"
                  step="0.01"
                />
              </div>
              <ProtectedAction
                action="refund"
                amount={testAmount}
                onSuccess={() => handleProtectedAction(`Processed $${testAmount} refund`)}
                onCancel={() => handleActionDenied('Refund processing')}
              >
                <button className="w-full bg-blue-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-700">
                  Refund ${testAmount}
                </button>
              </ProtectedAction>
            </div>
          </div>

          {/* Void Transaction */}
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3 flex items-center">
              <AlertTriangle className="h-4 w-4 mr-2 text-red-500" />
              Void Transaction
            </h4>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700">Amount ($)</label>
                <input
                  type="number"
                  value={testAmount}
                  onChange={(e) => setTestAmount(Number(e.target.value))}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-2 py-1 text-sm"
                  min="0"
                  step="0.01"
                />
              </div>
              <ProtectedAction
                action="void"
                amount={testAmount}
                onSuccess={() => handleProtectedAction(`Voided $${testAmount} transaction`)}
                onCancel={() => handleActionDenied('Transaction void')}
              >
                <button className="w-full bg-red-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-red-700">
                  Void ${testAmount}
                </button>
              </ProtectedAction>
            </div>
          </div>

          {/* Cash Drawer */}
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3 flex items-center">
              <DollarSign className="h-4 w-4 mr-2 text-yellow-500" />
              Cash Drawer
            </h4>
            <ProtectedAction
              action="cash_drawer"
              onSuccess={() => handleProtectedAction('Opened cash drawer')}
              onCancel={() => handleActionDenied('Cash drawer access')}
            >
              <button className="w-full bg-yellow-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-yellow-700">
                Open Cash Drawer
              </button>
            </ProtectedAction>
          </div>

          {/* Price Override */}
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3 flex items-center">
              <CreditCard className="h-4 w-4 mr-2 text-purple-500" />
              Price Override
            </h4>
            <ProtectedAction
              action="price_override"
              onSuccess={() => handleProtectedAction('Price override applied')}
              onCancel={() => handleActionDenied('Price override')}
            >
              <button className="w-full bg-purple-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-purple-700">
                Override Price
              </button>
            </ProtectedAction>
          </div>

          {/* Security Guard Example */}
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3 flex items-center">
              <Shield className="h-4 w-4 mr-2 text-indigo-500" />
              Admin Settings
            </h4>
            <SecurityGuard
              permission="settings.business"
              fallback={
                <div className="p-2 bg-red-50 border border-red-200 rounded text-xs text-red-600">
                  Admin access required
                </div>
              }
            >
              <button className="w-full bg-indigo-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-indigo-700">
                Modify Settings
              </button>
            </SecurityGuard>
          </div>
        </div>
      </div>

      {/* Recent Security Logs */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Security Activity</h3>
        {recentLogs.length > 0 ? (
          <div className="space-y-3">
            {recentLogs.map((log) => (
              <div key={log.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="flex-shrink-0">
                  {log.severity === 'INFO' && <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />}
                  {log.severity === 'WARNING' && <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5" />}
                  {log.severity === 'ERROR' && <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5" />}
                  {log.severity === 'CRITICAL' && <AlertTriangle className="h-4 w-4 text-red-700 mt-0.5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900">{log.action}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                  <p className="text-sm text-gray-600">{log.details}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Clock className="mx-auto h-8 w-8 text-gray-400" />
            <p className="mt-2 text-sm text-gray-500">No recent activity</p>
          </div>
        )}
      </div>

      {/* Role Permissions Summary */}
      {userRole && (
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Your Permissions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {userRole.permissions.map((permission) => (
              <div key={permission} className="flex items-center space-x-2 text-sm">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="text-gray-700">{permission.replace('.', ' → ')}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SecurityDemo;
