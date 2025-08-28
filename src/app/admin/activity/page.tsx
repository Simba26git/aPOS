'use client';

import { useState } from 'react';
import { useActivityStore } from '@/stores/activity';
import ActivityLogComponent from '@/components/admin/activity-log';
import { useAuthStore } from '@/stores/auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Download, Filter, RefreshCcw } from 'lucide-react';

export default function ActivityPage() {
  const { logs } = useActivityStore();
  const { user } = useAuthStore();
  const [filter, setFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState<{ start?: string; end?: string }>({});

  // Only admin can access this page
  if (!user || user.role !== 'ADMIN') {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
          <p className="text-muted-foreground mb-4">
            You do not have permission to view this page.
          </p>
        </div>
      </div>
    );
  }

  // Filter logs based on selected filters
  const filteredLogs = logs.filter((log) => {
    // Filter by type if not ALL
    if (filter !== 'ALL' && log.type !== filter) {
      return false;
    }

    // Filter by search query
    if (
      searchQuery &&
      !log.userName.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !log.details?.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }

    // Filter by date range
    if (dateRange.start && new Date(log.timestamp) < new Date(dateRange.start)) {
      return false;
    }
    
    if (dateRange.end) {
      const endDate = new Date(dateRange.end);
      endDate.setHours(23, 59, 59, 999); // End of day
      if (new Date(log.timestamp) > endDate) {
        return false;
      }
    }

    return true;
  });

  // Handle exporting logs as CSV
  const exportLogs = () => {
    if (filteredLogs.length === 0) return;

    const headers = ['Type', 'User', 'Role', 'Date/Time', 'Details'];
    const csvContent = [
      headers.join(','),
      ...filteredLogs.map((log) => [
        log.type,
        log.userName,
        log.userRole,
        new Date(log.timestamp).toLocaleString(),
        `"${log.details?.replace(/"/g, '""') || ''}"`,
      ].join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `activity_log_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Activity Log</h1>
        <Button variant="outline" size="sm" onClick={exportLogs}>
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All Activities</SelectItem>
                  <SelectItem value="LOGIN">Logins</SelectItem>
                  <SelectItem value="LOGOUT">Logouts</SelectItem>
                  <SelectItem value="VOID">Voided Transactions</SelectItem>
                  <SelectItem value="LOW_STOCK">Inventory Alerts</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by user or details"
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="flex gap-2">
              <Input
                type="date"
                placeholder="Start date"
                value={dateRange.start || ''}
                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              />
              <Input
                type="date"
                placeholder="End date"
                value={dateRange.end || ''}
                onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => setDateRange({})}
                title="Reset date filters"
              >
                <RefreshCcw className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <ActivityLogComponent logs={filteredLogs} />
    </div>
  );
}
