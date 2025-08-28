'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  UserCheck, 
  UserX, 
  FileX, 
  AlertTriangle,
  Clock,
  Search,
  Filter
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils';

// Types of activity logs
export type ActivityType = 'LOGIN' | 'LOGOUT' | 'VOID' | 'LOW_STOCK';

// Activity log interface
export interface ActivityLog {
  id: string;
  type: ActivityType;
  userId: string;
  userName: string;
  userRole: string;
  timestamp: Date;
  details?: string;
  metadata?: Record<string, any>;
}

interface ActivityLogProps {
  logs?: ActivityLog[];
}

export default function ActivityLogComponent({ logs = [] }: ActivityLogProps) {
  const [filter, setFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Ensure timestamps are proper Date objects
  const normalizedLogs = logs.map(log => ({
    ...log,
    timestamp: new Date(log.timestamp)
  }));
  
  // Mock data if no logs are provided
  const mockLogs: ActivityLog[] = [
    {
      id: '1',
      type: 'LOGIN',
      userId: '1',
      userName: 'John Manager',
      userRole: 'MANAGER',
      timestamp: new Date('2025-08-11T08:25:43'),
      details: 'Logged in from 192.168.1.105'
    },
    {
      id: '2',
      type: 'LOGOUT',
      userId: '2',
      userName: 'Sarah Cashier',
      userRole: 'CASHIER',
      timestamp: new Date('2025-08-11T08:12:22'),
      details: 'Session ended after 8h 12m'
    },
    {
      id: '3',
      type: 'VOID',
      userId: '1',
      userName: 'John Manager',
      userRole: 'MANAGER',
      timestamp: new Date('2025-08-11T09:30:15'),
      details: 'Voided transaction #TX-20250811-0003',
      metadata: {
        transactionId: 'TX-20250811-0003',
        amount: 5200,
        items: 4
      }
    },
    {
      id: '4',
      type: 'LOGIN',
      userId: '3',
      userName: 'Robert Admin',
      userRole: 'ADMIN',
      timestamp: new Date('2025-08-11T07:50:02'),
      details: 'Logged in from 192.168.1.10'
    },
    {
      id: '5',
      type: 'LOW_STOCK',
      userId: 'system',
      userName: 'System',
      userRole: 'SYSTEM',
      timestamp: new Date('2025-08-11T06:00:00'),
      details: '3 products have low stock',
      metadata: {
        products: [
          { id: 'p1', name: 'Bread', currentStock: 2, threshold: 5 },
          { id: 'p2', name: 'Milk', currentStock: 3, threshold: 10 },
          { id: 'p3', name: 'Sugar', currentStock: 4, threshold: 5 }
        ]
      }
    },
    {
      id: '6',
      type: 'VOID',
      userId: '1',
      userName: 'John Manager',
      userRole: 'MANAGER',
      timestamp: new Date('2025-08-10T16:42:31'),
      details: 'Voided transaction #TX-20250810-0015',
      metadata: {
        transactionId: 'TX-20250810-0015',
        amount: 3800,
        items: 2
      }
    }
  ];
  
  // Use provided logs or mock data
  const allLogs = normalizedLogs.length > 0 ? normalizedLogs : mockLogs;
  
  // Filter logs based on type and search query
  const filteredLogs = allLogs.filter(log => {
    const matchesFilter = filter === 'ALL' || log.type === filter;
    const matchesSearch = 
      log.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.userRole.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });
  
  // Get icon based on activity type
  const getActivityIcon = (type: ActivityType) => {
    switch (type) {
      case 'LOGIN': return <UserCheck className="h-4 w-4 text-emerald-500" />;
      case 'LOGOUT': return <UserX className="h-4 w-4 text-amber-500" />;
      case 'VOID': return <FileX className="h-4 w-4 text-red-500" />;
      case 'LOW_STOCK': return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };
  
  // Get badge variant based on activity type
  const getActivityBadge = (type: ActivityType) => {
    switch (type) {
      case 'LOGIN': return <Badge className="bg-emerald-100 text-emerald-800">Login</Badge>;
      case 'LOGOUT': return <Badge className="bg-amber-100 text-amber-800">Logout</Badge>;
      case 'VOID': return <Badge className="bg-red-100 text-red-800">Void</Badge>;
      case 'LOW_STOCK': return <Badge className="bg-orange-100 text-orange-800">Low Stock</Badge>;
      default: return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <CardTitle>Activity Log</CardTitle>
            <CardDescription>Recent system activities and events</CardDescription>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-2">
            <Select
              value={filter}
              onValueChange={(value) => setFilter(value)}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Activities</SelectItem>
                <SelectItem value="LOGIN">Logins</SelectItem>
                <SelectItem value="LOGOUT">Logouts</SelectItem>
                <SelectItem value="VOID">Voids</SelectItem>
                <SelectItem value="LOW_STOCK">Low Stock Alerts</SelectItem>
              </SelectContent>
            </Select>
            
            <div className="flex gap-2">
              <Input
                placeholder="Search activities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-auto"
              />
              <Button size="icon" variant="ghost">
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {filteredLogs.length === 0 ? (
            <div className="text-center py-4 text-muted-foreground">
              No activity logs found
            </div>
          ) : (
            filteredLogs.map((log) => (
              <div key={log.id} className="flex items-start gap-4 p-3 border rounded-lg">
                <div className="mt-1">
                  {getActivityIcon(log.type)}
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{log.userName}</span>
                      {getActivityBadge(log.type)}
                    </div>
                    <div className="text-sm text-muted-foreground flex items-center">
                      <Clock className="h-3.5 w-3.5 mr-1" />
                      {formatDate(log.timestamp)} {new Date(log.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                  
                  <p className="text-sm">{log.details}</p>
                  
                  {log.type === 'VOID' && log.metadata && (
                    <div className="mt-2 text-sm text-muted-foreground bg-muted/50 p-2 rounded">
                      <div>Transaction: {log.metadata.transactionId}</div>
                      <div>Amount: ${(log.metadata.amount / 100).toFixed(2)}</div>
                      <div>Items: {log.metadata.items}</div>
                    </div>
                  )}
                  
                  {log.type === 'LOW_STOCK' && log.metadata && (
                    <div className="mt-2 text-sm">
                      <div className="text-orange-600 font-medium mb-1">Low stock items:</div>
                      <ul className="space-y-1 pl-5 list-disc">
                        {log.metadata.products.map((product: any) => (
                          <li key={product.id}>
                            {product.name}: <span className="font-medium">{product.currentStock}</span> remaining 
                            (threshold: {product.threshold})
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
