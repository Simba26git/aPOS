import { User } from './index';

// Security and Permission Types
export interface Permission {
  id: string;
  name: string;
  description: string;
  category: 'SALES' | 'INVENTORY' | 'FINANCIAL' | 'USER_MANAGEMENT' | 'REPORTS' | 'SETTINGS' | 'SYSTEM';
  level: 'READ' | 'WRITE' | 'DELETE' | 'ADMIN';
  isSystemLevel: boolean; // Cannot be modified by non-super-admin
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[]; // Permission IDs
  isSystemRole: boolean; // Built-in roles that cannot be deleted
  maxDiscountPercent?: number;
  maxRefundAmount?: number;
  maxVoidAmount?: number;
  canAccessCashDrawer: boolean;
  canOverridePrices: boolean;
  canDeleteTransactions: boolean;
  canViewReports: boolean;
  canManageInventory: boolean;
  canManageUsers: boolean;
  dailyTransactionLimit?: number;
  shiftTransactionLimit?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserPrivileges {
  userId: string;
  roleId: string;
  customPermissions?: string[]; // Additional permissions beyond role
  restrictions?: {
    maxDiscountPercent?: number;
    maxRefundAmount?: number;
    maxVoidAmount?: number;
    dailyTransactionLimit?: number;
    shiftTransactionLimit?: number;
    allowedHours?: {
      start: string; // "09:00"
      end: string; // "17:00"
    };
    allowedDays?: number[]; // 0-6 (Sunday-Saturday)
    requireManagerApproval?: boolean;
    requireDualApproval?: boolean;
  };
  isActive: boolean;
  expiresAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface SecurityLog {
  id: string;
  userId: string;
  user?: User;
  action: string;
  resource?: string;
  details: string;
  severity: 'INFO' | 'WARNING' | 'ERROR' | 'CRITICAL';
  metadata?: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  success?: boolean;
  reason?: string; // If action failed
  timestamp: Date;
}

export interface ApprovalRequest {
  id: string;
  requesterId: string;
  requester?: User;
  approverId?: string;
  approver?: User;
  type: 'DISCOUNT' | 'REFUND' | 'VOID' | 'PRICE_OVERRIDE' | 'CASH_DRAWER' | 'DELETE_TRANSACTION';
  amount?: number;
  percentage?: number;
  reason: string;
  details: any;
  status: 'PENDING' | 'APPROVED' | 'DENIED' | 'EXPIRED';
  expiresAt: Date;
  approvedAt?: Date;
  deniedAt?: Date;
  createdAt: Date;
}

// Extended User interface with security features
export interface SecureUser extends Omit<User, 'role'> {
  roleId: string;
  role?: Role;
  roleType: 'ADMIN' | 'MANAGER' | 'CASHIER' | 'CUSTOM'; // Keep compatibility with original role
  privileges?: UserPrivileges;
  lastPasswordChange?: Date;
  failedLoginAttempts?: number;
  lockedUntil?: Date;
  twoFactorEnabled?: boolean;
  biometricEnabled?: boolean;
  sessionExpiry?: Date;
  currentShiftId?: string;
  pinCode?: string; // Encrypted PIN for quick access
}

// Session tracking for security
export interface UserSession {
  id: string;
  userId: string;
  user?: SecureUser;
  loginTime: Date;
  lastActivity: Date;
  ipAddress?: string;
  userAgent?: string;
  shiftId?: string;
  isActive: boolean;
  logoutTime?: Date;
  logoutReason?: 'USER' | 'TIMEOUT' | 'ADMIN' | 'SYSTEM';
}

// Shift management for cash drawer security
export interface CashShift {
  id: string;
  userId: string;
  user?: SecureUser;
  startTime: Date;
  endTime?: Date;
  openingCash: number;
  closingCash?: number;
  expectedCash?: number;
  cashVariance?: number;
  totalSales?: number;
  totalRefunds?: number;
  cashDrawerOpenings: number;
  isActive: boolean;
  notes?: string;
  verifiedBy?: string;
  verifier?: SecureUser;
}

export default Permission;
