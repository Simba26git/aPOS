'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Store, 
  Settings, 
  Receipt, 
  DollarSign, 
  Users, 
  Package,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Globe
} from 'lucide-react';
import { useBusinessSettingsStore } from '@/stores/business-settings';
import { useReceiptStore } from '@/stores/receipt';
import { useCurrencyFormatter, useDateTimeFormatter } from '@/hooks/use-system-sync';
import { toast } from 'sonner';

export default function SystemIntegrationDemo() {
  const { settings: businessSettings } = useBusinessSettingsStore();
  const { settings: receiptSettings, syncWithBusinessSettings } = useReceiptStore();
  const { formatCurrency } = useCurrencyFormatter();
  const { formatDateTime } = useDateTimeFormatter();

  const handleTestIntegration = () => {
    syncWithBusinessSettings();
    toast.success('All systems synchronized successfully!');
  };

  const integrationStatus = [
    {
      name: 'Business Settings',
      icon: Store,
      status: 'active',
      description: 'Central configuration for all business operations',
      details: [
        `Store: ${businessSettings.storeName}`,
        `Currency: ${businessSettings.currency}`,
        `Tax Rate: ${businessSettings.taxRate}%`,
        `Theme: ${businessSettings.theme}`
      ]
    },
    {
      name: 'Receipt System',
      icon: Receipt,
      status: receiptSettings.storeName === businessSettings.storeName ? 'synced' : 'pending',
      description: 'Receipt generation with business branding',
      details: [
        `Store Name: ${receiptSettings.storeName}`,
        `Front Logo: ${receiptSettings.enableFrontLogo ? 'Enabled' : 'Disabled'}`,
        `Back Logo: ${receiptSettings.enableBackLogo ? 'Enabled' : 'Disabled'}`,
        `Width: ${receiptSettings.receiptWidth}mm`
      ]
    },
    {
      name: 'Currency System',
      icon: DollarSign,
      status: 'active',
      description: 'Unified currency formatting across the platform',
      details: [
        `Currency: ${businessSettings.currency}`,
        `Sample: ${formatCurrency(123.45)}`,
        `Tax Rate: ${businessSettings.taxRate}%`,
        `Auto-calculation: Enabled`
      ]
    },
    {
      name: 'Theme System',
      icon: Settings,
      status: 'active',
      description: 'Consistent theming and branding',
      details: [
        `Theme: ${businessSettings.theme}`,
        `Primary Color: ${businessSettings.primaryColor}`,
        `Applied globally: Yes`,
        `Maintenance Mode: ${businessSettings.maintenanceMode ? 'Active' : 'Disabled'}`
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">System Integration Status</h2>
          <p className="text-muted-foreground">
            Real-time view of how admin settings affect the entire system
          </p>
        </div>
        <Button onClick={handleTestIntegration}>
          <Globe className="h-4 w-4 mr-2" />
          Test Integration
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {integrationStatus.map((system) => (
          <Card key={system.name}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <system.icon className="h-5 w-5" />
                  {system.name}
                </div>
                <Badge 
                  variant={system.status === 'active' ? 'default' : system.status === 'synced' ? 'secondary' : 'destructive'}
                  className="flex items-center gap-1"
                >
                  {system.status === 'active' || system.status === 'synced' ? (
                    <CheckCircle2 className="h-3 w-3" />
                  ) : (
                    <AlertCircle className="h-3 w-3" />
                  )}
                  {system.status}
                </Badge>
              </CardTitle>
              <CardDescription>{system.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {system.details.map((detail, index) => (
                  <div key={index} className="text-sm text-muted-foreground">
                    • {detail}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Integration Features</CardTitle>
          <CardDescription>
            How changes in business settings automatically propagate throughout the system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium flex items-center gap-2">
                <Store className="h-4 w-4" />
                Store Information
              </h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>✓ Appears on all receipts</li>
                <li>✓ Used in POS interface</li>
                <li>✓ Shows in admin panels</li>
                <li>✓ Email signatures</li>
              </ul>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-medium flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Currency & Tax
              </h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>✓ All price displays</li>
                <li>✓ Receipt calculations</li>
                <li>✓ Sales reports</li>
                <li>✓ Tax calculations</li>
              </ul>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-medium flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Theme & Branding
              </h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>✓ System-wide theme</li>
                <li>✓ Color consistency</li>
                <li>✓ Logo placement</li>
                <li>✓ Maintenance mode</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>System Status</CardTitle>
          <CardDescription>Current system configuration</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">{businessSettings.storeName}</div>
              <div className="text-sm text-muted-foreground">Store Name</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">{businessSettings.currency}</div>
              <div className="text-sm text-muted-foreground">Currency</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">{businessSettings.taxRate}%</div>
              <div className="text-sm text-muted-foreground">Tax Rate</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600 capitalize">{businessSettings.theme}</div>
              <div className="text-sm text-muted-foreground">Theme</div>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t">
            <div className="text-sm text-muted-foreground">
              Last updated: {formatDateTime(new Date())}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
