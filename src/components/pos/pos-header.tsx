'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LogOut, 
  Settings, 
  User, 
  Building, 
  Wifi, 
  WifiOff,
  Bell,
  Shield,
  Lock as LockClosed
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ThemeToggle } from '@/components/theme-toggle';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export default function PosHeader() {
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const [currentTime, setCurrentTime] = useState(new Date())
  const [isOnline] = useState(true)

  const handleLogout = () => {
    logout();
    router.push('/login');
  };
  
  const handleLockScreen = () => {
    router.push('/pos/lock');
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((word) => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="flex h-16 items-center justify-between px-4">
        {/* Left side - Logo and Branch */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Building className="h-4 w-4" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">Modern POS</h1>
              <p className="text-xs text-muted-foreground">Main Branch</p>
            </div>
          </div>
        </div>

        {/* Center - Status indicators and quick access */}
        <div className="flex items-center space-x-2">
          <Badge variant={isOnline ? 'default' : 'destructive'} className="text-xs">
            {isOnline ? (
              <>
                <Wifi className="mr-1 h-3 w-3" />
                Online
              </>
            ) : (
              <>
                <WifiOff className="mr-1 h-3 w-3" />
                Offline
              </>
            )}
          </Badge>
          
          {/* Quick Security Access for Admin/Manager */}
          {(user?.role === 'ADMIN' || user?.role === 'MANAGER') && (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => router.push('/admin/security')}
              className="text-xs"
            >
              <Shield className="mr-1 h-3 w-3" />
              Security
            </Button>
          )}
        </div>

        {/* Right side - Theme toggle, notifications, and user menu */}
        <div className="flex items-center space-x-2">
          {/* Notifications */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative"
            onClick={() => {
              // Add notification functionality here
              toast.info('Notifications feature coming soon!');
            }}
          >
            <Bell className="h-4 w-4" />
            <Badge 
              variant="destructive" 
              className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs"
            >
              3
            </Badge>
          </Button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="" alt={user?.name} />
                  <AvatarFallback>{getInitials(user?.name || 'User')}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <div className="flex items-center justify-start gap-2 p-2">
                <div className="flex flex-col space-y-1 leading-none">
                  <p className="font-medium">{user?.name}</p>
                  <p className="w-[200px] truncate text-sm text-muted-foreground">
                    {user?.email}
                  </p>
                  <Badge variant="secondary" className="w-fit text-xs">
                    {user?.role}
                  </Badge>
                </div>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push('/pos/profile')}>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              {user?.role === 'ADMIN' && (
                <DropdownMenuItem onClick={() => router.push('/admin')}>
                  <Shield className="mr-2 h-4 w-4" />
                  <span>Admin Panel</span>
                </DropdownMenuItem>
              )}
              {(user?.role === 'ADMIN' || user?.role === 'MANAGER') && (
                <DropdownMenuItem onClick={() => router.push('/admin/security')}>
                  <LockClosed className="mr-2 h-4 w-4" />
                  <span>Security & Permissions</span>
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onClick={() => router.push('/pos/settings')}>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleLockScreen}>
                <LockClosed className="mr-2 h-4 w-4" />
                <span>Lock Screen</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </motion.header>
  );
}
