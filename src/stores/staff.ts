'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'MANAGER' | 'CASHIER';
  phone?: string;
  isActive: boolean;
  avatar?: string;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

interface StaffStore {
  staff: StaffMember[];
  addStaffMember: (member: Omit<StaffMember, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateStaffMember: (id: string, updates: Partial<StaffMember>) => void;
  deleteStaffMember: (id: string) => void;
  toggleStaffStatus: (id: string) => void;
  getStaffById: (id: string) => StaffMember | undefined;
  getActiveStaff: () => StaffMember[];
}

export const useStaffStore = create<StaffStore>()(
  persist(
    (set, get) => ({
      staff: [
        {
          id: '1',
          name: 'Admin User',
          email: 'admin@pos.com',
          role: 'ADMIN',
          phone: '+1 (555) 123-4567',
          isActive: true,
          createdAt: new Date('2024-01-01'),
          updatedAt: new Date(),
        },
        {
          id: '2',
          name: 'John Manager',
          email: 'manager@pos.com',
          role: 'MANAGER',
          phone: '+1 (555) 234-5678',
          isActive: true,
          lastLogin: new Date(),
          createdAt: new Date('2024-02-01'),
          updatedAt: new Date(),
        },
        {
          id: '3',
          name: 'Jane Cashier',
          email: 'cashier@pos.com',
          role: 'CASHIER',
          phone: '+1 (555) 345-6789',
          isActive: true,
          lastLogin: new Date(Date.now() - 24 * 60 * 60 * 1000), // Yesterday
          createdAt: new Date('2024-03-01'),
          updatedAt: new Date(),
        },
      ],

      addStaffMember: (memberData) => {
        const newMember: StaffMember = {
          ...memberData,
          id: Date.now().toString(),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        set((state) => ({
          staff: [...state.staff, newMember],
        }));
      },

      updateStaffMember: (id, updates) => {
        set((state) => ({
          staff: state.staff.map((member) =>
            member.id === id
              ? { ...member, ...updates, updatedAt: new Date() }
              : member
          ),
        }));
      },

      deleteStaffMember: (id) => {
        set((state) => ({
          staff: state.staff.filter((member) => member.id !== id),
        }));
      },

      toggleStaffStatus: (id) => {
        set((state) => ({
          staff: state.staff.map((member) =>
            member.id === id
              ? { ...member, isActive: !member.isActive, updatedAt: new Date() }
              : member
          ),
        }));
      },

      getStaffById: (id) => {
        return get().staff.find((member) => member.id === id);
      },

      getActiveStaff: () => {
        return get().staff.filter((member) => member.isActive);
      },
    }),
    {
      name: 'staff-store',
    }
  )
);
