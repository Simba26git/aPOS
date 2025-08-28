'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Users } from 'lucide-react';
import { useAuthStore } from '@/stores/auth';
import { useProductStore } from '@/stores/product';
import { useSalesStore } from '@/stores/sales';
import { useActivityStore } from '@/stores/activity';

export default function AdminDashboard() {
  const { user } = useAuthStore();
  const { products } = useProductStore();
  const { sales } = useSalesStore();
  const { logs } = useActivityStore();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Testing with Stores</h1>
      <Card>
        <CardHeader>
          <CardTitle>Store Test</CardTitle>
          <CardDescription>Testing store connections</CardDescription>
        </CardHeader>
        <CardContent>
          <p>User: {user?.name || 'Not logged in'}</p>
          <p>Products: {products.length}</p>
          <p>Sales: {sales.length}</p>
          <p>Logs: {logs.length}</p>
          <Link href="/admin/inventory">
            <Button variant="outline">
              <Users className="h-4 w-4 mr-2" />
              Test Button
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
