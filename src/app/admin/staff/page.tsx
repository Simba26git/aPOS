'use client';

import { useState } from 'react';
import { useAuthStore } from '@/stores/auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { 
  UserPlus,
  Search,
  Mail,
  Phone,
  Shield,
  CheckCircle,
  XCircle,
  MoreHorizontal,
  CalendarClock
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { formatDate } from '@/lib/utils';
import ManagerDashboard from '@/components/manager/manager-dashboard';
import { toast } from 'sonner';

// Sample staff data
const mockStaff = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@example.com',
    role: 'MANAGER',
    avatar: null,
    phone: '+263 771 234 567',
    isActive: true,
    lastLogin: new Date('2025-08-10T14:30:00'),
    createdAt: new Date('2024-05-15T09:00:00'),
    branch: { id: '1', name: 'Main Branch' }
  },
  {
    id: '2',
    name: 'Mary Johnson',
    email: 'mary.johnson@example.com',
    role: 'CASHIER',
    avatar: null,
    phone: '+263 772 345 678',
    isActive: true,
    lastLogin: new Date('2025-08-11T09:15:00'),
    createdAt: new Date('2024-06-20T10:00:00'),
    branch: { id: '1', name: 'Main Branch' }
  },
  {
    id: '3',
    name: 'Robert Williams',
    email: 'robert.williams@example.com',
    role: 'CASHIER',
    avatar: null,
    phone: '+263 773 456 789',
    isActive: true,
    lastLogin: new Date('2025-08-11T08:30:00'),
    createdAt: new Date('2024-07-05T14:00:00'),
    branch: { id: '1', name: 'Main Branch' }
  },
  {
    id: '4',
    name: 'Sarah Brown',
    email: 'sarah.brown@example.com',
    role: 'CASHIER',
    avatar: null,
    phone: '+263 774 567 890',
    isActive: false,
    lastLogin: new Date('2025-08-01T15:45:00'),
    createdAt: new Date('2024-05-25T11:30:00'),
    branch: { id: '2', name: 'Downtown Branch' }
  },
  {
    id: '5',
    name: 'Michael Davis',
    email: 'michael.davis@example.com',
    role: 'ADMIN',
    avatar: null,
    phone: '+263 775 678 901',
    isActive: true,
    lastLogin: new Date('2025-08-11T07:50:00'),
    createdAt: new Date('2024-04-10T08:15:00'),
    branch: { id: '1', name: 'Main Branch' }
  }
];

export default function StaffPage() {
  const { user } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [staff, setStaff] = useState(mockStaff);
  
  // Return manager dashboard for manager users on other admin pages
  if (user?.role === 'MANAGER' && window.location.pathname !== '/admin/staff') {
    return <ManagerDashboard />;
  }
  
  // Handle staff activation/deactivation
  const handleToggleStaffStatus = (staffId: string) => {
    const staffMember = staff.find(s => s.id === staffId);
    if (!staffMember) return;
    
    const newStatus = !staffMember.isActive;
    
    setStaff(prev => prev.map(s => 
      s.id === staffId ? { ...s, isActive: newStatus } : s
    ));
    
    toast.success(
      newStatus 
        ? `✅ ${staffMember.name} has been activated` 
        : `⚠️ ${staffMember.name} has been deactivated`
    );
  };
  
  // Filter staff based on search
  const filteredStaff = staff.filter(staffMember => 
    staffMember.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    staffMember.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    staffMember.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    staffMember.branch.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  // Get staff statistics
  const totalActive = staff.filter(staffMember => staffMember.isActive).length;
  const activeToday = staff.filter(staffMember => {
    if (!staffMember.lastLogin) return false;
    const today = new Date();
    const loginDate = new Date(staffMember.lastLogin);
    return loginDate.toDateString() === today.toDateString();
  }).length;
  
  // Role color mapping
  const roleColors = {
    'ADMIN': 'blue',
    'MANAGER': 'emerald',
    'CASHIER': 'amber'
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-emerald-800">Staff Management</h1>
          <p className="text-muted-foreground">Manage your store personnel</p>
        </div>
        <Button className="bg-emerald-600 hover:bg-emerald-700">
          <UserPlus className="mr-2 h-4 w-4" /> Add Staff Member
        </Button>
      </div>
      
      {/* Staff overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="manager-dashboard-card">
          <CardHeader className="pb-2">
            <CardDescription>Total Staff</CardDescription>
            <CardTitle className="text-2xl font-bold">{staff.length}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Active: {totalActive}</span>
              <span className="text-muted-foreground">Inactive: {staff.length - totalActive}</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="manager-dashboard-card">
          <CardHeader className="pb-2">
            <CardDescription>Active Today</CardDescription>
            <CardTitle className="text-2xl font-bold">{activeToday}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground">
              {((activeToday / totalActive) * 100).toFixed(0)}% of active staff
            </div>
          </CardContent>
        </Card>
        
        <Card className="manager-dashboard-card">
          <CardHeader className="pb-2">
            <CardDescription>Staff by Role</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {['ADMIN', 'MANAGER', 'CASHIER'].map(role => {
                const count = mockStaff.filter(staff => staff.role === role).length;
                const percentage = (count / mockStaff.length) * 100;
                const color = roleColors[role as keyof typeof roleColors];
                
                return (
                  <div key={role} className="flex items-center text-sm">
                    <Badge className={`bg-${color}-100 text-${color}-800 mr-2`}>
                      {role}
                    </Badge>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`bg-${color}-500 h-2 rounded-full`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="ml-2">{count}</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Staff table */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle>Staff Directory</CardTitle>
            <div className="flex w-full max-w-sm items-center space-x-2">
              <Input
                placeholder="Search staff..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border-emerald-200 focus:border-emerald-500"
              />
              <Button type="submit" size="icon" className="bg-emerald-600 hover:bg-emerald-700">
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader className="bg-emerald-50">
                <TableRow>
                  <TableHead>Staff Member</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Branch</TableHead>
                  <TableHead>Last Login</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStaff.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8">
                      <p className="text-muted-foreground">No staff members found.</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredStaff.map((staff) => {
                    const color = roleColors[staff.role as keyof typeof roleColors];
                    const initials = staff.name
                      .split(' ')
                      .map(n => n[0])
                      .join('')
                      .toUpperCase();
                    
                    return (
                      <TableRow key={staff.id}>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <Avatar>
                              <AvatarImage src={staff.avatar || undefined} />
                              <AvatarFallback>{initials}</AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium">{staff.name}</div>
                              <div className="flex items-center text-sm text-muted-foreground">
                                <Mail className="h-3 w-3 mr-1" /> {staff.email}
                              </div>
                              {staff.phone && (
                                <div className="flex items-center text-sm text-muted-foreground">
                                  <Phone className="h-3 w-3 mr-1" /> {staff.phone}
                                </div>
                              )}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={`bg-${color}-100 text-${color}-800`}>
                            <Shield className="h-3 w-3 mr-1" /> {staff.role}
                          </Badge>
                        </TableCell>
                        <TableCell>{staff.branch.name}</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <CalendarClock className="h-3 w-3 mr-1 text-muted-foreground" />
                            <div>
                              {staff.lastLogin ? (
                                <>
                                  <div className="text-sm">{formatDate(staff.lastLogin)}</div>
                                  <div className="text-xs text-muted-foreground">
                                    {new Date(staff.lastLogin).toLocaleTimeString()}
                                  </div>
                                </>
                              ) : (
                                <span className="text-sm text-muted-foreground">Never</span>
                              )}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          {staff.isActive ? (
                            <Badge 
                              className="bg-emerald-100 text-emerald-800 border-emerald-200 cursor-pointer hover:bg-emerald-200"
                              onClick={() => handleToggleStaffStatus(staff.id)}
                            >
                              <CheckCircle className="h-3 w-3 mr-1" /> Active
                            </Badge>
                          ) : (
                            <Badge 
                              variant="outline" 
                              className="text-muted-foreground cursor-pointer hover:bg-gray-100"
                              onClick={() => handleToggleStaffStatus(staff.id)}
                            >
                              <XCircle className="h-3 w-3 mr-1" /> Inactive
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem onClick={() => toast.info("Edit Details functionality coming soon")}>
                                Edit Details
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => toast.info("Reset Password functionality coming soon")}>
                                Reset Password
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => toast.info("View Activity functionality coming soon")}>
                                View Activity
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              {staff.isActive ? (
                                <DropdownMenuItem 
                                  className="text-red-600"
                                  onClick={() => handleToggleStaffStatus(staff.id)}
                                >
                                  Deactivate Account
                                </DropdownMenuItem>
                              ) : (
                                <DropdownMenuItem 
                                  className="text-emerald-600"
                                  onClick={() => handleToggleStaffStatus(staff.id)}
                                >
                                  Activate Account
                                </DropdownMenuItem>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
