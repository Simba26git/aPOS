'use client';

import React, { useState } from 'react';
import { 
  Shield, 
  Users, 
  Key, 
  Eye, 
  Edit, 
  Trash2, 
  Plus,
  AlertTriangle,
  CheckCircle,
  Clock,
  Search,
  Filter
} from 'lucide-react';
import { useSecurityStore } from '@/stores/security';
import { useAuthStore } from '@/stores/auth';
import { Permission, Role, UserPrivileges, SecurityLog } from '@/types/security';

interface UserManagementProps {
  className?: string;
}

const UserManagement: React.FC<UserManagementProps> = ({ className }) => {
  const { user } = useAuthStore();
  const {
    roles,
    userPrivileges,
    securityLogs,
    permissions,
    createRole,
    updateRole,
    deleteRole,
    assignRole,
    updateUserPrivileges,
    revokeUserPrivileges,
    getUserPrivileges,
    hasPermission,
    getSecurityLogs,
    logAction
  } = useSecurityStore();

  const [activeTab, setActiveTab] = useState<'users' | 'roles' | 'permissions' | 'logs'>('users');
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [isCreateRoleOpen, setIsCreateRoleOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState<string>('all');

  // Mock users data (in real app, this would come from users store)
  const mockUsers = [
    { id: '1', username: 'admin', email: 'admin@company.com', firstName: 'System', lastName: 'Admin', isActive: true },
    { id: '2', username: 'manager1', email: 'manager@company.com', firstName: 'John', lastName: 'Manager', isActive: true },
    { id: '3', username: 'cashier1', email: 'cashier1@company.com', firstName: 'Alice', lastName: 'Smith', isActive: true },
    { id: '4', username: 'cashier2', email: 'cashier2@company.com', firstName: 'Bob', lastName: 'Johnson', isActive: false },
  ];

  const canManageUsers = hasPermission(user?.id || '', 'users.edit');
  const canManageRoles = hasPermission(user?.id || '', 'users.privileges');

  const handleAssignRole = (userId: string, roleId: string) => {
    if (!canManageUsers) return;
    
    assignRole(userId, roleId);
    logAction({
      userId: user?.id || '',
      action: 'ROLE_ASSIGNED',
      details: `Assigned role ${roleId} to user ${userId}`,
      severity: 'INFO'
    });
  };

  const handleRevokePrivileges = (userId: string) => {
    if (!canManageUsers) return;
    
    revokeUserPrivileges(userId);
    logAction({
      userId: user?.id || '',
      action: 'PRIVILEGES_REVOKED',
      details: `Revoked privileges for user ${userId}`,
      severity: 'WARNING'
    });
  };

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         `${user.firstName} ${user.lastName}`.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterRole === 'all') return matchesSearch;
    
    const privileges = getUserPrivileges(user.id);
    return matchesSearch && privileges?.roleId === filterRole;
  });

  const getUserRole = (userId: string) => {
    const privileges = getUserPrivileges(userId);
    return privileges ? roles.find(r => r.id === privileges.roleId) : null;
  };

  const getRoleColor = (role: Role | null) => {
    if (!role) return 'bg-gray-100 text-gray-600';
    switch (role.id) {
      case 'admin': return 'bg-red-100 text-red-700';
      case 'manager': return 'bg-blue-100 text-blue-700';
      case 'cashier': return 'bg-green-100 text-green-700';
      default: return 'bg-purple-100 text-purple-700';
    }
  };

  const getLogSeverityColor = (severity: SecurityLog['severity']) => {
    switch (severity) {
      case 'INFO': return 'text-blue-600';
      case 'WARNING': return 'text-yellow-600';
      case 'ERROR': return 'text-red-600';
      case 'CRITICAL': return 'text-red-800';
      default: return 'text-gray-600';
    }
  };

  if (!canManageUsers && !canManageRoles) {
    return (
      <div className={`bg-white rounded-lg shadow-sm border p-6 ${className || ''}`}>
        <div className="text-center">
          <Shield className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Access Denied</h3>
          <p className="mt-1 text-sm text-gray-500">
            You don't have permission to manage users or roles.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow-sm border ${className || ''}`}>
      {/* Header */}
      <div className="border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-medium text-gray-900">Security & User Management</h2>
            <p className="text-sm text-gray-500">
              Manage user privileges, roles, and security settings
            </p>
          </div>
          <Shield className="h-6 w-6 text-indigo-600" />
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8 px-6">
          {[
            { id: 'users', name: 'Users', icon: Users },
            { id: 'roles', name: 'Roles', icon: Key },
            { id: 'permissions', name: 'Permissions', icon: Shield },
            { id: 'logs', name: 'Security Logs', icon: Eye }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`${
                  activeTab === tab.id
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2`}
              >
                <Icon className="h-4 w-4" />
                {tab.name}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'users' && (
          <div className="space-y-6">
            {/* Search and Filter */}
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <select
                  value={filterRole}
                  onChange={(e) => setFilterRole(e.target.value)}
                  className="pl-10 pr-8 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="all">All Roles</option>
                  {roles.map(role => (
                    <option key={role.id} value={role.id}>{role.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Users Table */}
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      User
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Role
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
                  {filteredUsers.map((user) => {
                    const userRole = getUserRole(user.id);
                    return (
                      <tr key={user.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                                <span className="text-sm font-medium text-gray-700">
                                  {user.firstName[0]}{user.lastName[0]}
                                </span>
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">
                                {user.firstName} {user.lastName}
                              </div>
                              <div className="text-sm text-gray-500">{user.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {userRole ? (
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleColor(userRole)}`}>
                              {userRole.name}
                            </span>
                          ) : (
                            <span className="text-sm text-gray-500">No role assigned</span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            user.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {user.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <select
                              onChange={(e) => e.target.value && handleAssignRole(user.id, e.target.value)}
                              className="text-xs border border-gray-300 rounded px-2 py-1"
                              defaultValue=""
                              disabled={!canManageUsers}
                            >
                              <option value="" disabled>Assign Role</option>
                              {roles.map(role => (
                                <option key={role.id} value={role.id}>{role.name}</option>
                              ))}
                            </select>
                            <button
                              onClick={() => handleRevokePrivileges(user.id)}
                              disabled={!canManageUsers}
                              className="text-red-600 hover:text-red-900 disabled:text-gray-400"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'roles' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-900">System Roles</h3>
              <button
                onClick={() => setIsCreateRoleOpen(true)}
                disabled={!canManageRoles}
                className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 disabled:bg-gray-400 flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                Create Role
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {roles.map((role) => (
                <div key={role.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-medium text-gray-900">{role.name}</h4>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getRoleColor(role)}`}>
                      {role.isSystemRole ? 'System' : 'Custom'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{role.description}</p>
                  
                  <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Permissions:</span>
                      <span className="font-medium">{role.permissions.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Max Discount:</span>
                      <span className="font-medium">{role.maxDiscountPercent}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Max Refund:</span>
                      <span className="font-medium">${role.maxRefundAmount}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      disabled={!canManageRoles}
                      className="flex-1 text-sm text-indigo-600 hover:text-indigo-900 disabled:text-gray-400"
                    >
                      <Edit className="h-4 w-4 inline mr-1" />
                      Edit
                    </button>
                    {!role.isSystemRole && (
                      <button
                        onClick={() => deleteRole(role.id)}
                        disabled={!canManageRoles}
                        className="flex-1 text-sm text-red-600 hover:text-red-900 disabled:text-gray-400"
                      >
                        <Trash2 className="h-4 w-4 inline mr-1" />
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'permissions' && (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900">System Permissions</h3>
            
            {Object.entries(
              permissions.reduce((acc, perm) => {
                if (!acc[perm.category]) acc[perm.category] = [];
                acc[perm.category].push(perm);
                return acc;
              }, {} as Record<string, Permission[]>)
            ).map(([category, perms]) => (
              <div key={category} className="border border-gray-200 rounded-lg">
                <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                  <h4 className="text-sm font-medium text-gray-900">{category.replace('_', ' ')}</h4>
                </div>
                <div className="p-4 space-y-3">
                  {perms.map((permission) => (
                    <div key={permission.id} className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{permission.name}</div>
                        <div className="text-xs text-gray-500">{permission.description}</div>
                      </div>
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        permission.level === 'ADMIN' ? 'bg-red-100 text-red-800' :
                        permission.level === 'WRITE' ? 'bg-yellow-100 text-yellow-800' :
                        permission.level === 'DELETE' ? 'bg-red-100 text-red-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {permission.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'logs' && (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-gray-900">Security Audit Log</h3>
            
            <div className="space-y-4">
              {getSecurityLogs(undefined, 50).map((log) => (
                <div key={log.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-medium ${getLogSeverityColor(log.severity)}`}>
                          {log.action}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(log.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{log.details}</p>
                      {log.metadata && (
                        <pre className="text-xs text-gray-500 mt-2 bg-gray-50 p-2 rounded">
                          {JSON.stringify(log.metadata, null, 2)}
                        </pre>
                      )}
                    </div>
                    <div className="ml-4">
                      {log.severity === 'CRITICAL' && <AlertTriangle className="h-5 w-5 text-red-500" />}
                      {log.severity === 'ERROR' && <AlertTriangle className="h-5 w-5 text-red-500" />}
                      {log.severity === 'WARNING' && <AlertTriangle className="h-5 w-5 text-yellow-500" />}
                      {log.severity === 'INFO' && <CheckCircle className="h-5 w-5 text-green-500" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserManagement;
