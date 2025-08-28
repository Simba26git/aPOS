'use client';

import { useState } from 'react';
import { useAuthStore } from '@/stores/auth';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  PackageSearch,
  Users, 
  ShoppingCart, 
  BarChart3, 
  Clock,
  Receipt,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  FileText,
  LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface ManagerSidebarProps {
  className?: string;
}

const sidebarItems = [
  {
    title: 'Dashboard',
    href: '/admin',
    icon: LayoutDashboard,
  },
  {
    title: 'Inventory',
    href: '/admin/inventory',
    icon: PackageSearch,
  },
  {
    title: 'POS',
    href: '/pos',
    icon: ShoppingCart,
  },
  {
    title: 'Sales',
    href: '/admin/sales',
    icon: CreditCard,
  },
  {
    title: 'Staff',
    href: '/admin/staff',
    icon: Users,
  },
  {
    title: 'Reports',
    href: '/admin/reports',
    icon: BarChart3,
  },
  {
    title: 'Transactions',
    href: '/admin/transactions',
    icon: Receipt,
  },
];

export default function ManagerSidebar({ className }: ManagerSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { logout, user } = useAuthStore();

  return (
    <div className={cn(
      "relative flex flex-col bg-gradient-to-b from-emerald-800 to-emerald-900 text-white border-r transition-all duration-300",
      collapsed ? "w-16" : "w-64",
      className
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-emerald-700">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="text-emerald-800 font-bold text-sm">M</span>
            </div>
            <span className="font-semibold text-lg">Manager Panel</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8 p-0 text-white hover:bg-emerald-700"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-1">
        {sidebarItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive 
                  ? "bg-white text-emerald-900" 
                  : "text-emerald-100 hover:bg-emerald-700 hover:text-white",
                collapsed && "justify-center"
              )}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              {!collapsed && <span>{item.title}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-emerald-700">
        <div className={cn(
          "flex items-center space-x-3 text-sm text-emerald-100",
          collapsed && "justify-center"
        )}>
          <div className="w-8 h-8 bg-emerald-700 rounded-full flex items-center justify-center">
            <span className="text-xs font-medium">{user?.name?.[0] || 'M'}</span>
          </div>
          {!collapsed && (
            <div>
              <div className="font-medium">{user?.name || 'Manager'}</div>
              <div className="text-xs">{user?.email || 'manager@pos.com'}</div>
            </div>
          )}
        </div>
        <Button
          variant="ghost"
          onClick={() => logout()}
          className={cn(
            "flex items-center mt-4 w-full text-emerald-100 hover:bg-emerald-700 hover:text-white",
            collapsed && "justify-center"
          )}
        >
          <LogOut className="h-4 w-4 mr-2" />
          {!collapsed && <span>Log out</span>}
        </Button>
      </div>
    </div>
  );
}
