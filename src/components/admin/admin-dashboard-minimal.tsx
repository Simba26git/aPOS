'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuthStore } from '@/stores/auth';
import { useActivityStore } from '@/stores/activity';
import { formatDate } from '@/lib/utils';

export default function AdminDashboard() {
  const { user } = useAuthStore();
  const { logs } = useActivityStore();
  
  // Test recent logs
  const recentLogs = logs.slice(0, 2);
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Welcome back, {user?.name || 'Admin'}
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Test Card</CardDescription>
            <CardTitle className="text-2xl font-bold">$100.00</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="text-sm text-muted-foreground">
              {recentLogs.length} recent logs found
            </div>
            {recentLogs.map((log, index) => (
              <div key={index} className="text-xs mt-1">
                {log.id ? `Log ID: ${log.id}` : 'No ID'} - {log.type || 'No type'}
                {log.timestamp && (
                  <div>Time: {formatDate(new Date(log.timestamp))}</div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
