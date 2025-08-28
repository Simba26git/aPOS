'use client';

import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Users, 
  Plus,
  Edit, 
  Trash2, 
  Eye,
  EyeOff,
  Save,
  X,
  UserPlus
} from 'lucide-react';
import { useSecurityStore } from '@/stores/security';
import { useAuthStore } from '@/stores/auth';
import { toast } from 'sonner';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'MANAGER' | 'CASHIER';
  isActive: boolean;
  createdAt: Date;
}

// Sample users for the system
const SYSTEM_USERS: User[] = [
  {
    id: '1',
    name: 'System Administrator',
    email: 'admin@pos.com',
    role: 'ADMIN',
    isActive: true,
    createdAt: new Date('2024-01-01')
  },
  {
    id: '2', 
    name: 'Store Manager',
    email: 'manager@pos.com',
    role: 'MANAGER',
    isActive: true,
    createdAt: new Date('2024-01-02')
  },
  {
    id: '3',
    name: 'John Smith',
    email: 'john@pos.com', 
    role: 'CASHIER',
    isActive: true,
    createdAt: new Date('2024-01-03')
  },
  {
    id: '4',
    name: 'Sarah Wilson',
    email: 'sarah@pos.com',
    role: 'CASHIER', 
    isActive: true,
    createdAt: new Date('2024-01-04')
  },
  {
    id: '5',
    name: 'Mike Johnson',
    email: 'mike@pos.com',
    role: 'MANAGER',
    isActive: false,
    createdAt: new Date('2024-01-05')
  }
];

interface RealUserManagementProps {
  className?: string;
}

const RealUserManagement: React.FC<RealUserManagementProps> = ({ className }) => {
  const { user: currentUser } = useAuthStore();
  const {
    roles,
    assignRole,
    getUserPrivileges,
    hasPermission,
    getRole,
    logAction
  } = useSecurityStore();

  const [users, setUsers] = useState<User[]>(SYSTEM_USERS);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState<Partial<User>>({});
  const [showPermissions, setShowPermissions] = useState<string | null>(null);

  // Ensure admin users always have access + check for specific permission
  const canManageUsers = currentUser?.role === 'ADMIN' || hasPermission(currentUser?.id || '', 'users.edit');

  // Auto-assign admin role if user is ADMIN but doesn't have privileges yet
  useEffect(() => {
    if (currentUser?.role === 'ADMIN') {
      const existingPrivileges = getUserPrivileges(currentUser.id);
      if (!existingPrivileges) {
        assignRole(currentUser.id, 'admin');
        logAction({
          userId: currentUser.id,
          action: 'AUTO_ROLE_ASSIGNMENT',
          details: 'Auto-assigned admin role to ADMIN user',
          severity: 'INFO'
        });
      }
    }
  }, [currentUser, getUserPrivileges, assignRole, logAction]);

  const handleAssignRole = (userId: string, roleId: string) => {
    if (!canManageUsers) return;
    
    assignRole(userId, roleId);
    logAction({
      userId: currentUser?.id || '',
      action: 'ROLE_ASSIGNED',
      details: `Assigned role ${roleId} to user ${userId}`,
      severity: 'INFO'
    });
  };

  const handleToggleUserStatus = (userId: string) => {
    if (!canManageUsers) {
      toast.error("🔒 Permission denied: Cannot modify user status");
      return;
    }
    
    const user = users.find(u => u.id === userId);
    const newStatus = !user?.isActive;
    
    setUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, isActive: !user.isActive } : user
    ));
    
    toast.success(
      newStatus 
        ? `✅ User ${user?.name} has been activated` 
        : `⚠️ User ${user?.name} has been deactivated`
    );
    
    logAction({
      userId: currentUser?.id || '',
      action: 'USER_STATUS_CHANGED',
      details: `${newStatus ? 'Activated' : 'Deactivated'} user ${user?.name} (${userId})`,
      severity: newStatus ? 'INFO' : 'WARNING'
    });
  };

  const handleCreateUser = () => {
    if (!editingUser.name || !editingUser.email || !editingUser.role) return;
    
    const newUser: User = {
      id: Date.now().toString(),
      name: editingUser.name,
      email: editingUser.email,
      role: editingUser.role as 'ADMIN' | 'MANAGER' | 'CASHIER',
      isActive: true,
      createdAt: new Date()
    };
    
    setUsers(prev => [...prev, newUser]);
    
    // Assign default role based on user role
    let defaultRoleId = 'cashier';
    if (newUser.role === 'ADMIN') defaultRoleId = 'admin';
    else if (newUser.role === 'MANAGER') defaultRoleId = 'manager';
    
    assignRole(newUser.id, defaultRoleId);
    
    logAction({
      userId: currentUser?.id || '',
      action: 'USER_CREATED',
      details: `Created new user: ${newUser.name} (${newUser.email})`,
      severity: 'INFO'
    });
    
    setShowUserModal(false);
    setEditingUser({});
  };

  const getUserRole = (userId: string) => {
    const privileges = getUserPrivileges(userId);
    return privileges ? getRole(privileges.roleId) : null;
  };

  const getRoleColor = (role: any) => {
    if (!role) return 'bg-gray-100 text-gray-600';
    switch (role.id) {
      case 'admin': return 'bg-red-100 text-red-700 border-red-200';
      case 'manager': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'cashier': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-purple-100 text-purple-700 border-purple-200';
    }
  };

  if (!canManageUsers) {
    return (
      <div className={`bg-white rounded-lg shadow-sm border p-6 ${className || ''}`}>
        <div className="text-center">
          <Shield className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Access Denied</h3>
          <p className="mt-1 text-sm text-gray-500">
            You don't have permission to manage users.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${className || ''}`}>
      {/* Debug Info - Remove in production */}
      {process.env.NODE_ENV === 'development' && (
        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
          <h4 className="text-sm font-medium text-yellow-800 mb-2">Debug Info</h4>
          <div className="text-xs text-yellow-700 space-y-1">
            <div>Current User: {currentUser?.email || 'Not logged in'}</div>
            <div>User Role: {currentUser?.role || 'None'}</div>
            <div>User ID: {currentUser?.id || 'None'}</div>
            <div>Can Manage Users: {canManageUsers ? 'Yes ✅' : 'No ❌'}</div>
            <div>Has users.edit permission: {hasPermission(currentUser?.id || '', 'users.edit') ? 'Yes' : 'No'}</div>
            <div>Security privileges: {getUserPrivileges(currentUser?.id || '') ? 'Assigned' : 'Not assigned'}</div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-medium text-gray-900">User Access Control</h2>
            <p className="text-sm text-gray-500">
              Manage user accounts and their permissions in the POS system
            </p>
          </div>
          <button
            onClick={() => setShowUserModal(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 flex items-center gap-2"
          >
            <UserPlus className="h-4 w-4" />
            Add User
          </button>
        </div>
      </div>

      {/* Statistics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Users className="h-8 w-8 text-blue-500" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Total Users</p>
              <p className="text-2xl font-semibold text-gray-900">{users.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="h-8 w-8 bg-green-100 rounded-lg flex items-center justify-center">
                <div className="h-3 w-3 bg-green-500 rounded-full"></div>
              </div>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Active Users</p>
              <p className="text-2xl font-semibold text-gray-900">
                {users.filter(u => u.isActive).length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Shield className="h-8 w-8 text-purple-500" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Admins</p>
              <p className="text-2xl font-semibold text-gray-900">
                {users.filter(u => u.role === 'ADMIN').length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="h-8 w-8 bg-orange-100 rounded-lg flex items-center justify-center">
                <Users className="h-5 w-5 text-orange-500" />
              </div>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Cashiers</p>
              <p className="text-2xl font-semibold text-gray-900">
                {users.filter(u => u.role === 'CASHIER').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Users List */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">System Users</h3>
        </div>

        <div className="overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role & Permissions
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => {
                const userRole = getUserRole(user.id);
                return (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                            <span className="text-sm font-medium text-indigo-700">
                              {user.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {user.name}
                          </div>
                          <div className="text-sm text-gray-500">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="space-y-2">
                        {userRole ? (
                          <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full border ${getRoleColor(userRole)}`}>
                            {userRole.name}
                          </span>
                        ) : (
                          <span className="text-sm text-gray-500">No role assigned</span>
                        )}
                        
                        {userRole && (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setShowPermissions(showPermissions === user.id ? null : user.id)}
                              className="text-xs text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                            >
                              {showPermissions === user.id ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                              {showPermissions === user.id ? 'Hide' : 'View'} Permissions
                            </button>
                          </div>
                        )}
                        
                        {showPermissions === user.id && userRole && (
                          <div className="mt-2 p-3 bg-gray-50 rounded-lg border max-w-md">
                            <div className="text-xs font-medium text-gray-700 mb-2">Permissions:</div>
                            <div className="grid grid-cols-2 gap-1 text-xs">
                              {userRole.permissions.slice(0, 8).map(permission => (
                                <div key={permission} className="text-gray-600">
                                  • {permission.replace('.', ' → ')}
                                </div>
                              ))}
                              {userRole.permissions.length > 8 && (
                                <div className="text-gray-500 col-span-2">
                                  +{userRole.permissions.length - 8} more...
                                </div>
                              )}
                            </div>
                            <div className="mt-2 pt-2 border-t border-gray-200 text-xs text-gray-600">
                              <div>Max Discount: {userRole.maxDiscountPercent}%</div>
                              <div>Max Refund: ${userRole.maxRefundAmount}</div>
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => handleToggleUserStatus(user.id)}
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          user.isActive 
                            ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                            : 'bg-red-100 text-red-800 hover:bg-red-200'
                        }`}
                      >
                        {user.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-3">
                        <select
                          onChange={(e) => e.target.value && handleAssignRole(user.id, e.target.value)}
                          className="text-xs border border-gray-300 rounded px-2 py-1"
                          defaultValue=""
                        >
                          <option value="" disabled>Change Role</option>
                          {roles.map(role => (
                            <option key={role.id} value={role.id}>{role.name}</option>
                          ))}
                        </select>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal */}
      {showUserModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Add New User</h3>
              <button
                onClick={() => setShowUserModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  value={editingUser.name || ''}
                  onChange={(e) => setEditingUser(prev => ({ ...prev, name: e.target.value }))}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter user name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  value={editingUser.email || ''}
                  onChange={(e) => setEditingUser(prev => ({ ...prev, email: e.target.value }))}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Enter email address"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Role</label>
                <select
                  value={editingUser.role || ''}
                  onChange={(e) => setEditingUser(prev => ({ ...prev, role: e.target.value as any }))}
                  className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="">Select a role</option>
                  <option value="CASHIER">Cashier</option>
                  <option value="MANAGER">Manager</option>
                  <option value="ADMIN">Administrator</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={handleCreateUser}
                disabled={!editingUser.name || !editingUser.email || !editingUser.role}
                className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 disabled:bg-gray-400 flex items-center justify-center gap-2"
              >
                <Save className="h-4 w-4" />
                Create User
              </button>
              <button
                onClick={() => setShowUserModal(false)}
                className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RealUserManagement;
