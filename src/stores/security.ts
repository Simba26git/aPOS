import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Permission, Role, UserPrivileges, SecurityLog, ApprovalRequest, SecureUser } from '@/types/security';

// Predefined system permissions
export const SYSTEM_PERMISSIONS: Permission[] = [
  // Sales Permissions
  { id: 'sales.create', name: 'Create Sales', description: 'Process sales transactions', category: 'SALES', level: 'WRITE', isSystemLevel: true },
  { id: 'sales.view', name: 'View Sales', description: 'View sales transactions', category: 'SALES', level: 'READ', isSystemLevel: true },
  { id: 'sales.refund', name: 'Process Refunds', description: 'Process customer refunds', category: 'SALES', level: 'WRITE', isSystemLevel: true },
  { id: 'sales.void', name: 'Void Transactions', description: 'Void/cancel transactions', category: 'SALES', level: 'DELETE', isSystemLevel: true },
  { id: 'sales.discount', name: 'Apply Discounts', description: 'Apply discounts to items', category: 'SALES', level: 'WRITE', isSystemLevel: true },
  { id: 'sales.price_override', name: 'Override Prices', description: 'Manually override item prices', category: 'SALES', level: 'ADMIN', isSystemLevel: true },
  
  // Financial Permissions
  { id: 'cash.drawer', name: 'Cash Drawer Access', description: 'Open and manage cash drawer', category: 'FINANCIAL', level: 'WRITE', isSystemLevel: true },
  { id: 'cash.count', name: 'Cash Counting', description: 'Perform cash counts and reconciliation', category: 'FINANCIAL', level: 'WRITE', isSystemLevel: true },
  { id: 'payments.view', name: 'View Payments', description: 'View payment transactions', category: 'FINANCIAL', level: 'READ', isSystemLevel: true },
  { id: 'reports.financial', name: 'Financial Reports', description: 'Access financial reports', category: 'FINANCIAL', level: 'READ', isSystemLevel: true },
  
  // Inventory Permissions
  { id: 'inventory.view', name: 'View Inventory', description: 'View product inventory', category: 'INVENTORY', level: 'READ', isSystemLevel: true },
  { id: 'inventory.add', name: 'Add Products', description: 'Add new products to inventory', category: 'INVENTORY', level: 'WRITE', isSystemLevel: true },
  { id: 'inventory.edit', name: 'Edit Products', description: 'Edit existing products', category: 'INVENTORY', level: 'WRITE', isSystemLevel: true },
  { id: 'inventory.delete', name: 'Delete Products', description: 'Delete products from inventory', category: 'INVENTORY', level: 'DELETE', isSystemLevel: true },
  { id: 'inventory.adjust', name: 'Stock Adjustments', description: 'Adjust stock levels', category: 'INVENTORY', level: 'WRITE', isSystemLevel: true },
  
  // User Management Permissions
  { id: 'users.view', name: 'View Users', description: 'View user accounts', category: 'USER_MANAGEMENT', level: 'READ', isSystemLevel: true },
  { id: 'users.create', name: 'Create Users', description: 'Create new user accounts', category: 'USER_MANAGEMENT', level: 'WRITE', isSystemLevel: true },
  { id: 'users.edit', name: 'Edit Users', description: 'Edit user accounts', category: 'USER_MANAGEMENT', level: 'WRITE', isSystemLevel: true },
  { id: 'users.delete', name: 'Delete Users', description: 'Delete user accounts', category: 'USER_MANAGEMENT', level: 'DELETE', isSystemLevel: true },
  { id: 'users.privileges', name: 'Manage Privileges', description: 'Assign and modify user privileges', category: 'USER_MANAGEMENT', level: 'ADMIN', isSystemLevel: true },
  
  // Reports Permissions
  { id: 'reports.sales', name: 'Sales Reports', description: 'Access sales reports', category: 'REPORTS', level: 'READ', isSystemLevel: true },
  { id: 'reports.inventory', name: 'Inventory Reports', description: 'Access inventory reports', category: 'REPORTS', level: 'READ', isSystemLevel: true },
  { id: 'reports.users', name: 'User Reports', description: 'Access user activity reports', category: 'REPORTS', level: 'READ', isSystemLevel: true },
  { id: 'reports.export', name: 'Export Reports', description: 'Export reports to files', category: 'REPORTS', level: 'WRITE', isSystemLevel: true },
  
  // Settings Permissions
  { id: 'settings.business', name: 'Business Settings', description: 'Modify business settings', category: 'SETTINGS', level: 'ADMIN', isSystemLevel: true },
  { id: 'settings.receipt', name: 'Receipt Settings', description: 'Modify receipt settings', category: 'SETTINGS', level: 'WRITE', isSystemLevel: true },
  { id: 'settings.security', name: 'Security Settings', description: 'Modify security settings', category: 'SETTINGS', level: 'ADMIN', isSystemLevel: true },
  { id: 'settings.system', name: 'System Settings', description: 'Modify system settings', category: 'SETTINGS', level: 'ADMIN', isSystemLevel: true },
  
  // System Permissions
  { id: 'system.backup', name: 'System Backup', description: 'Create and restore backups', category: 'SYSTEM', level: 'ADMIN', isSystemLevel: true },
  { id: 'system.logs', name: 'System Logs', description: 'View system logs', category: 'SYSTEM', level: 'READ', isSystemLevel: true },
  { id: 'system.maintenance', name: 'Maintenance Mode', description: 'Enable/disable maintenance mode', category: 'SYSTEM', level: 'ADMIN', isSystemLevel: true },
];

// Predefined system roles
export const SYSTEM_ROLES: Role[] = [
  {
    id: 'admin',
    name: 'Administrator',
    description: 'Full system access with all privileges',
    permissions: SYSTEM_PERMISSIONS.map(p => p.id),
    isSystemRole: true,
    maxDiscountPercent: 100,
    maxRefundAmount: 999999,
    maxVoidAmount: 999999,
    canAccessCashDrawer: true,
    canOverridePrices: true,
    canDeleteTransactions: true,
    canViewReports: true,
    canManageInventory: true,
    canManageUsers: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'manager',
    name: 'Manager',
    description: 'Management level access with most privileges',
    permissions: SYSTEM_PERMISSIONS.filter(p => 
      !['system.maintenance', 'settings.system', 'users.delete'].includes(p.id)
    ).map(p => p.id),
    isSystemRole: true,
    maxDiscountPercent: 50,
    maxRefundAmount: 10000,
    maxVoidAmount: 5000,
    canAccessCashDrawer: true,
    canOverridePrices: true,
    canDeleteTransactions: false,
    canViewReports: true,
    canManageInventory: true,
    canManageUsers: false,
    dailyTransactionLimit: 50000,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'cashier',
    name: 'Cashier',
    description: 'Basic POS operations and limited access',
    permissions: [
      'sales.create', 'sales.view', 'sales.discount', 'sales.refund',
      'inventory.view', 'cash.drawer', 'payments.view'
    ],
    isSystemRole: true,
    maxDiscountPercent: 10,
    maxRefundAmount: 500,
    maxVoidAmount: 200,
    canAccessCashDrawer: true,
    canOverridePrices: false,
    canDeleteTransactions: false,
    canViewReports: false,
    canManageInventory: false,
    canManageUsers: false,
    dailyTransactionLimit: 10000,
    shiftTransactionLimit: 5000,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

interface SecurityStore {
  permissions: Permission[];
  roles: Role[];
  userPrivileges: UserPrivileges[];
  securityLogs: SecurityLog[];
  approvalRequests: ApprovalRequest[];
  
  // Permission Management
  createPermission: (permission: Omit<Permission, 'id'>) => void;
  updatePermission: (id: string, updates: Partial<Permission>) => void;
  deletePermission: (id: string) => void;
  
  // Role Management
  createRole: (role: Omit<Role, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateRole: (id: string, updates: Partial<Role>) => void;
  deleteRole: (id: string) => void;
  
  // User Privilege Management
  assignRole: (userId: string, roleId: string, restrictions?: UserPrivileges['restrictions']) => void;
  updateUserPrivileges: (userId: string, updates: Partial<UserPrivileges>) => void;
  revokeUserPrivileges: (userId: string) => void;
  
  // Security Checking
  hasPermission: (userId: string, permission: string) => boolean;
  canPerformAction: (userId: string, action: string, amount?: number) => boolean;
  requiresApproval: (userId: string, action: string, amount?: number) => boolean;
  
  // Approval System
  requestApproval: (request: Omit<ApprovalRequest, 'id' | 'createdAt'>) => string;
  approveRequest: (requestId: string, approverId: string) => void;
  denyRequest: (requestId: string, approverId: string, reason: string) => void;
  
  // Security Logging
  logAction: (log: Omit<SecurityLog, 'id' | 'timestamp'>) => void;
  getSecurityLogs: (userId?: string, limit?: number) => SecurityLog[];
  
  // Utility functions
  getRole: (roleId: string) => Role | undefined;
  getUserPrivileges: (userId: string) => UserPrivileges | undefined;
  getUserPermissions: (userId: string) => string[];
  isSystemRole: (roleId: string) => boolean;
}

export const useSecurityStore = create<SecurityStore>()(
  persist(
    (set, get) => ({
      permissions: SYSTEM_PERMISSIONS,
      roles: SYSTEM_ROLES,
      userPrivileges: [],
      securityLogs: [],
      approvalRequests: [],
      
      createPermission: (permission) => {
        const newPermission: Permission = {
          ...permission,
          id: `custom_${Date.now()}`,
        };
        set(state => ({
          permissions: [...state.permissions, newPermission]
        }));
      },
      
      updatePermission: (id, updates) => {
        set(state => ({
          permissions: state.permissions.map(p =>
            p.id === id ? { ...p, ...updates } : p
          )
        }));
      },
      
      deletePermission: (id) => {
        const permission = get().permissions.find(p => p.id === id);
        if (permission?.isSystemLevel) return; // Cannot delete system permissions
        
        set(state => ({
          permissions: state.permissions.filter(p => p.id !== id),
          roles: state.roles.map(role => ({
            ...role,
            permissions: role.permissions.filter(pId => pId !== id)
          }))
        }));
      },
      
      createRole: (role) => {
        const newRole: Role = {
          ...role,
          id: `role_${Date.now()}`,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set(state => ({
          roles: [...state.roles, newRole]
        }));
      },
      
      updateRole: (id, updates) => {
        set(state => ({
          roles: state.roles.map(r =>
            r.id === id ? { ...r, ...updates, updatedAt: new Date() } : r
          )
        }));
      },
      
      deleteRole: (id) => {
        const role = get().roles.find(r => r.id === id);
        if (role?.isSystemRole) return; // Cannot delete system roles
        
        set(state => ({
          roles: state.roles.filter(r => r.id !== id),
          userPrivileges: state.userPrivileges.filter(up => up.roleId !== id)
        }));
      },
      
      assignRole: (userId, roleId, restrictions) => {
        const existing = get().userPrivileges.find(up => up.userId === userId);
        const newPrivileges: UserPrivileges = {
          userId,
          roleId,
          restrictions,
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        
        if (existing) {
          set(state => ({
            userPrivileges: state.userPrivileges.map(up =>
              up.userId === userId ? { ...newPrivileges, updatedAt: new Date() } : up
            )
          }));
        } else {
          set(state => ({
            userPrivileges: [...state.userPrivileges, newPrivileges]
          }));
        }
      },
      
      updateUserPrivileges: (userId, updates) => {
        set(state => ({
          userPrivileges: state.userPrivileges.map(up =>
            up.userId === userId ? { ...up, ...updates, updatedAt: new Date() } : up
          )
        }));
      },
      
      revokeUserPrivileges: (userId) => {
        set(state => ({
          userPrivileges: state.userPrivileges.filter(up => up.userId !== userId)
        }));
      },
      
      hasPermission: (userId, permission) => {
        const userPerms = get().getUserPermissions(userId);
        return userPerms.includes(permission);
      },
      
      canPerformAction: (userId, action, amount) => {
        const privileges = get().getUserPrivileges(userId);
        const role = privileges ? get().getRole(privileges.roleId) : null;
        
        if (!role) return false;
        
        // Check specific action permissions
        switch (action) {
          case 'discount':
            if (!role.permissions.includes('sales.discount')) return false;
            if (amount && role.maxDiscountPercent && amount > role.maxDiscountPercent) return false;
            break;
          case 'refund':
            if (!role.permissions.includes('sales.refund')) return false;
            if (amount && role.maxRefundAmount && amount > role.maxRefundAmount) return false;
            break;
          case 'void':
            if (!role.permissions.includes('sales.void')) return false;
            if (amount && role.maxVoidAmount && amount > role.maxVoidAmount) return false;
            break;
          case 'price_override':
            return role.canOverridePrices && role.permissions.includes('sales.price_override');
          case 'cash_drawer':
            return role.canAccessCashDrawer && role.permissions.includes('cash.drawer');
          default:
            return true;
        }
        
        return true;
      },
      
      requiresApproval: (userId, action, amount) => {
        const privileges = get().getUserPrivileges(userId);
        const role = privileges ? get().getRole(privileges.roleId) : null;
        
        if (!role) return true;
        
        // Check if action requires approval based on restrictions
        if (privileges?.restrictions?.requireManagerApproval) return true;
        
        // Check amount-based approval requirements
        switch (action) {
          case 'discount':
            return amount && role.maxDiscountPercent ? amount > role.maxDiscountPercent : false;
          case 'refund':
            return amount && role.maxRefundAmount ? amount > role.maxRefundAmount : false;
          case 'void':
            return amount && role.maxVoidAmount ? amount > role.maxVoidAmount : false;
          default:
            return false;
        }
      },
      
      requestApproval: (request) => {
        const id = `approval_${Date.now()}`;
        const newRequest: ApprovalRequest = {
          ...request,
          id,
          createdAt: new Date(),
        };
        
        set(state => ({
          approvalRequests: [...state.approvalRequests, newRequest]
        }));
        
        return id;
      },
      
      approveRequest: (requestId, approverId) => {
        set(state => ({
          approvalRequests: state.approvalRequests.map(req =>
            req.id === requestId ? {
              ...req,
              status: 'APPROVED' as const,
              approverId,
              approvedAt: new Date()
            } : req
          )
        }));
      },
      
      denyRequest: (requestId, approverId, reason) => {
        set(state => ({
          approvalRequests: state.approvalRequests.map(req =>
            req.id === requestId ? {
              ...req,
              status: 'DENIED' as const,
              approverId,
              deniedAt: new Date(),
              reason
            } : req
          )
        }));
      },
      
      logAction: (log) => {
        const newLog: SecurityLog = {
          ...log,
          id: `log_${Date.now()}`,
          timestamp: new Date(),
        };
        
        set(state => ({
          securityLogs: [newLog, ...state.securityLogs].slice(0, 1000) // Keep last 1000 logs
        }));
      },
      
      getSecurityLogs: (userId, limit = 100) => {
        const logs = get().securityLogs;
        const filtered = userId ? logs.filter(log => log.userId === userId) : logs;
        return filtered.slice(0, limit);
      },
      
      getRole: (roleId) => {
        return get().roles.find(r => r.id === roleId);
      },
      
      getUserPrivileges: (userId) => {
        return get().userPrivileges.find(up => up.userId === userId && up.isActive);
      },
      
      getUserPermissions: (userId) => {
        const privileges = get().getUserPrivileges(userId);
        if (!privileges) return [];
        
        const role = get().getRole(privileges.roleId);
        if (!role) return [];
        
        const rolePermissions = role.permissions;
        const customPermissions = privileges.customPermissions || [];
        
        return [...rolePermissions, ...customPermissions];
      },
      
      isSystemRole: (roleId) => {
        const role = get().getRole(roleId);
        return role?.isSystemRole || false;
      },
    }),
    {
      name: 'security-storage',
      version: 1,
    }
  )
);
