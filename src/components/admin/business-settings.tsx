'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { 
  Store, 
  Building2, 
  Globe, 
  CreditCard, 
  Palette,
  Settings,
  Shield,
  Bell,
  Database,
  AlertTriangle
} from 'lucide-react';
import { toast } from 'sonner';
import { useBusinessSettingsStore } from '@/stores/business-settings';
import { useReceiptStore } from '@/stores/receipt';

interface BusinessSettingsProps {
  className?: string;
}

export default function BusinessSettings({ className }: BusinessSettingsProps) {
  const { 
    settings, 
    updateSettings,
    updateStoreName,
    updateStoreInfo,
    updateBusinessDetails,
    updateTheme,
    updatePOSSettings,
    toggleMaintenanceMode,
    getFormattedCurrency
  } = useBusinessSettingsStore();
  
  const { syncWithBusinessSettings } = useReceiptStore();
  
  const [formData, setFormData] = useState(settings);
  
  // Sync form data with store settings
  useEffect(() => {
    setFormData(settings);
  }, [settings]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = (section: string) => {
    updateSettings(formData);
    syncWithBusinessSettings(); // Sync with receipt settings
    toast.success(`${section} settings saved successfully`);
  };

  const handleQuickUpdate = (field: string, value: any) => {
    updateSettings({ [field]: value });
    syncWithBusinessSettings();
    toast.success('Setting updated');
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Store Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Store className="h-5 w-5" />
            Store Information
            {settings.maintenanceMode && (
              <Badge variant="destructive" className="ml-2">
                <AlertTriangle className="h-3 w-3 mr-1" />
                Maintenance Mode
              </Badge>
            )}
          </CardTitle>
          <CardDescription>
            Basic information about your store that appears on receipts and throughout the system
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="storeName">Store Name</Label>
              <Input
                id="storeName"
                value={formData.storeName}
                onChange={(e) => handleInputChange('storeName', e.target.value)}
                placeholder="Enter your store name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="storeEmail">Email Address</Label>
              <Input
                id="storeEmail"
                type="email"
                value={formData.storeEmail}
                onChange={(e) => handleInputChange('storeEmail', e.target.value)}
                placeholder="contact@yourstore.com"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="storePhone">Phone Number</Label>
              <Input
                id="storePhone"
                value={formData.storePhone}
                onChange={(e) => handleInputChange('storePhone', e.target.value)}
                placeholder="+1 (555) 123-4567"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="storeWebsite">Website</Label>
              <Input
                id="storeWebsite"
                value={formData.storeWebsite}
                onChange={(e) => handleInputChange('storeWebsite', e.target.value)}
                placeholder="www.yourstore.com"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="storeAddress">Store Address</Label>
            <Textarea
              id="storeAddress"
              value={formData.storeAddress}
              onChange={(e) => handleInputChange('storeAddress', e.target.value)}
              placeholder="Enter your complete store address"
              rows={3}
            />
          </div>
          
          <Button onClick={() => handleSave('Store Information')}>
            Save Store Information
          </Button>
        </CardContent>
      </Card>

      {/* Business Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Business Details
          </CardTitle>
          <CardDescription>
            Legal and tax information for your business
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="businessRegNumber">Business Registration Number</Label>
              <Input
                id="businessRegNumber"
                value={formData.businessRegNumber}
                onChange={(e) => handleInputChange('businessRegNumber', e.target.value)}
                placeholder="Enter registration number"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="taxNumber">Tax Identification Number</Label>
              <Input
                id="taxNumber"
                value={formData.taxNumber}
                onChange={(e) => handleInputChange('taxNumber', e.target.value)}
                placeholder="Enter tax ID"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <Select
                value={formData.currency}
                onValueChange={(value) => handleInputChange('currency', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD - US Dollar</SelectItem>
                  <SelectItem value="EUR">EUR - Euro</SelectItem>
                  <SelectItem value="GBP">GBP - British Pound</SelectItem>
                  <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                  <SelectItem value="AUD">AUD - Australian Dollar</SelectItem>
                  <SelectItem value="ZWL">ZWL - Zimbabwean Dollar</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="taxRate">Tax Rate (%)</Label>
              <Input
                id="taxRate"
                type="number"
                min="0"
                max="100"
                step="0.1"
                value={formData.taxRate}
                onChange={(e) => handleInputChange('taxRate', parseFloat(e.target.value) || 0)}
                placeholder="8.5"
              />
            </div>
          </div>
          
          <Button onClick={() => handleSave('Business Details')}>
            Save Business Details
          </Button>
        </CardContent>
      </Card>

      {/* System Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            System Settings
          </CardTitle>
          <CardDescription>
            Configure system-wide preferences and operational settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Theme Settings */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Palette className="h-4 w-4" />
              <Label className="text-sm font-medium">Appearance</Label>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Theme</Label>
                <p className="text-sm text-muted-foreground">Choose your preferred color scheme</p>
              </div>
              <Select
                value={formData.theme}
                onValueChange={(value: 'light' | 'dark' | 'system') => {
                  handleInputChange('theme', value);
                  updateTheme(value);
                }}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="dark">Dark</SelectItem>
                  <SelectItem value="system">System</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Separator />

          {/* POS Settings */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              <Label className="text-sm font-medium">POS Configuration</Label>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto Logout</Label>
                  <p className="text-sm text-muted-foreground">Automatically logout inactive users</p>
                </div>
                <Switch
                  checked={formData.enableAutoLogout}
                  onCheckedChange={(checked) => handleQuickUpdate('enableAutoLogout', checked)}
                />
              </div>
              
              {formData.enableAutoLogout && (
                <div className="flex items-center justify-between">
                  <Label>Auto logout after (minutes)</Label>
                  <Input
                    type="number"
                    min="5"
                    max="120"
                    value={formData.autoLogoutMinutes}
                    onChange={(e) => handleQuickUpdate('autoLogoutMinutes', parseInt(e.target.value) || 30)}
                    className="w-20"
                  />
                </div>
              )}
              
              <div className="flex items-center justify-between">
                <div>
                  <Label>Cash Drawer</Label>
                  <p className="text-sm text-muted-foreground">Enable cash drawer integration</p>
                </div>
                <Switch
                  checked={formData.enableCashDrawer}
                  onCheckedChange={(checked) => handleQuickUpdate('enableCashDrawer', checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto Print Receipts</Label>
                  <p className="text-sm text-muted-foreground">Automatically print receipts after sales</p>
                </div>
                <Switch
                  checked={formData.printReceiptsAutomatically}
                  onCheckedChange={(checked) => handleQuickUpdate('printReceiptsAutomatically', checked)}
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Security Settings */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <Label className="text-sm font-medium">Security</Label>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Biometric Authentication</Label>
                  <p className="text-sm text-muted-foreground">Enable fingerprint login</p>
                </div>
                <Switch
                  checked={formData.enableBiometric}
                  onCheckedChange={(checked) => handleQuickUpdate('enableBiometric', checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label>Manager Approval Required</Label>
                  <p className="text-sm text-muted-foreground">Require manager approval for large transactions</p>
                </div>
                <Switch
                  checked={formData.requireManagerApproval}
                  onCheckedChange={(checked) => handleQuickUpdate('requireManagerApproval', checked)}
                />
              </div>
              
              {formData.requireManagerApproval && (
                <div className="flex items-center justify-between">
                  <Label>Approval limit ({formData.currency})</Label>
                  <Input
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.managerApprovalLimit}
                    onChange={(e) => handleQuickUpdate('managerApprovalLimit', parseFloat(e.target.value) || 100)}
                    className="w-32"
                  />
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* System Control */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4" />
              <Label className="text-sm font-medium">System Control</Label>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>Maintenance Mode</Label>
                <p className="text-sm text-muted-foreground">
                  {settings.maintenanceMode ? 'System is in maintenance mode' : 'System is operational'}
                </p>
              </div>
              <Button
                variant={settings.maintenanceMode ? "destructive" : "outline"}
                onClick={toggleMaintenanceMode}
              >
                {settings.maintenanceMode ? 'Exit Maintenance' : 'Enter Maintenance'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notifications
          </CardTitle>
          <CardDescription>
            Configure when and how you receive notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Email Notifications</Label>
                <p className="text-sm text-muted-foreground">Receive notifications via email</p>
              </div>
              <Switch
                checked={formData.enableEmailNotifications}
                onCheckedChange={(checked) => handleQuickUpdate('enableEmailNotifications', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>Low Stock Alerts</Label>
                <p className="text-sm text-muted-foreground">Get notified when inventory is low</p>
              </div>
              <Switch
                checked={formData.enableLowStockNotifications}
                onCheckedChange={(checked) => handleQuickUpdate('enableLowStockNotifications', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>Sales Report Emails</Label>
                <p className="text-sm text-muted-foreground">Receive daily sales reports via email</p>
              </div>
              <Switch
                checked={formData.enableSalesReportEmails}
                onCheckedChange={(checked) => handleQuickUpdate('enableSalesReportEmails', checked)}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
