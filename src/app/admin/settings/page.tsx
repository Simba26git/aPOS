'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings, Bell, Shield, Fingerprint, CreditCard, Globe, Printer, Scan, Building2 } from "lucide-react";
import BiometricSettings from "@/components/admin/biometric-settings";
import ReceiptSettings from "@/components/admin/receipt-settings";
import BarcodeScannerSettings from "@/components/admin/barcode-scanner-settings";
import BusinessSettings from "@/components/admin/business-settings";
import SystemIntegrationDemo from "@/components/admin/system-integration-demo";
import { toast } from "sonner";
import { useAuthStore } from "@/stores/auth";
import ManagerDashboard from "@/components/manager/manager-dashboard";

export default function SettingsPage() {
  const { user } = useAuthStore();
  
  // Return manager dashboard for manager users on other admin pages
  if (user?.role === 'MANAGER' && window.location.pathname !== '/admin/settings') {
    return <ManagerDashboard />;
  }
  
  const handleSaveGeneral = () => {
    toast.success("General settings saved successfully");
  };

  const handleSaveNotifications = () => {
    toast.success("Notification settings saved successfully");
  };

  // Check if user is manager to apply custom styling
  const isManager = user?.role === 'MANAGER';

  return (
    <div className={`container mx-auto py-6 space-y-6 ${isManager ? 'manager-dashboard' : ''}`}>
      <div className="flex flex-col gap-2">
        <h1 className={`text-3xl font-bold ${isManager ? 'text-emerald-800' : ''}`}>
          {isManager ? 'Manager Settings' : 'Settings'}
        </h1>
        <p className="text-muted-foreground">
          Manage your account settings and application preferences
        </p>
      </div>

      <Tabs defaultValue="business" className="w-full">
        <TabsList className="grid grid-cols-7 mb-8">
          <TabsTrigger value="business">
            <Building2 className="h-4 w-4 mr-2" />
            Business
          </TabsTrigger>
          <TabsTrigger value="integration">
            <Globe className="h-4 w-4 mr-2" />
            Integration
          </TabsTrigger>
          <TabsTrigger value="receipts">
            <Printer className="h-4 w-4 mr-2" />
            Receipts
          </TabsTrigger>
          <TabsTrigger value="scanners">
            <Scan className="h-4 w-4 mr-2" />
            Scanners
          </TabsTrigger>
          <TabsTrigger value="security">
            <Shield className="h-4 w-4 mr-2" />
            Security
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="h-4 w-4 mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="general">
            <Settings className="h-4 w-4 mr-2" />
            General
          </TabsTrigger>
        </TabsList>

        {/* Business Settings */}
        <TabsContent value="business">
          <BusinessSettings />
        </TabsContent>

        {/* System Integration */}
        <TabsContent value="integration">
          <SystemIntegrationDemo />
        </TabsContent>

        {/* General Settings */}
        <TabsContent value="general">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Store Information</CardTitle>
                <CardDescription>
                  Update your store details and contact information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="store-name">Store Name</Label>
                    <Input id="store-name" defaultValue="aPOS Store" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="store-email">Email</Label>
                    <Input id="store-email" type="email" defaultValue="contact@apos.com" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="store-phone">Phone</Label>
                    <Input id="store-phone" defaultValue="+1 (555) 123-4567" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="currency">Default Currency</Label>
                    <Select defaultValue="usd">
                      <SelectTrigger id="currency">
                        <SelectValue placeholder="Select currency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="usd">USD ($)</SelectItem>
                        <SelectItem value="eur">EUR (€)</SelectItem>
                        <SelectItem value="gbp">GBP (£)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" defaultValue="123 Main St, Anytown, USA" />
                </div>
              </CardContent>
              <CardFooter className="flex justify-end">
                <Button onClick={handleSaveGeneral}>Save Changes</Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Receipt Settings</CardTitle>
                <CardDescription>
                  Customize how receipts are printed and displayed
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="receipt-header">Receipt Header</Label>
                  <Input id="receipt-header" defaultValue="Thank you for shopping with us!" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="receipt-footer">Receipt Footer</Label>
                  <Input id="receipt-footer" defaultValue="Come back soon!" />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="auto-print">Auto-print receipt</Label>
                    <div className="text-sm text-muted-foreground">
                      Automatically print receipt after each sale
                    </div>
                  </div>
                  <Switch id="auto-print" defaultChecked />
                </div>
              </CardContent>
              <CardFooter className="flex justify-end">
                <Button variant="outline" className="mr-2">Preview</Button>
                <Button onClick={handleSaveGeneral}>Save Changes</Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>

        {/* Receipt Settings */}
        <TabsContent value="receipts">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Printer className="h-5 w-5" />
                  Receipt Configuration
                </CardTitle>
                <CardDescription>
                  Configure receipt logos, layout, and content settings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ReceiptSettings />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Barcode Scanner Settings */}
        <TabsContent value="scanners">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scan className="h-5 w-5" />
                  Barcode Scanner Configuration
                </CardTitle>
                <CardDescription>
                  Configure barcode scanner devices and settings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <BarcodeScannerSettings />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security">
          <div className="grid gap-6">
            <BiometricSettings />
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Password Settings
                </CardTitle>
                <CardDescription>
                  Update your password and security preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input id="current-password" type="password" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="new-password">New Password</Label>
                    <Input id="new-password" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm New Password</Label>
                    <Input id="confirm-password" type="password" />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="2fa">Two-factor authentication</Label>
                    <div className="text-sm text-muted-foreground">
                      Add an extra layer of security to your account
                    </div>
                  </div>
                  <Switch id="2fa" />
                </div>
              </CardContent>
              <CardFooter className="flex justify-end">
                <Button onClick={() => toast.success("Password updated successfully")}>Update Password</Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>

        {/* Notifications Settings */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>
                Choose what notifications you want to receive
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="low-stock">Low stock alerts</Label>
                  <div className="text-sm text-muted-foreground">
                    Notify when products are running low
                  </div>
                </div>
                <Switch id="low-stock" defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="sales-report">Daily sales reports</Label>
                  <div className="text-sm text-muted-foreground">
                    Receive daily summary of sales
                  </div>
                </div>
                <Switch id="sales-report" defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="new-orders">New order notifications</Label>
                  <div className="text-sm text-muted-foreground">
                    Get notified when new orders are placed
                  </div>
                </div>
                <Switch id="new-orders" defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="system-updates">System updates</Label>
                  <div className="text-sm text-muted-foreground">
                    Notify about system updates and maintenance
                  </div>
                </div>
                <Switch id="system-updates" />
              </div>
            </CardContent>
            <CardFooter className="flex justify-end">
              <Button onClick={handleSaveNotifications}>Save Preferences</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* System Settings */}
        <TabsContent value="system">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Printer className="h-5 w-5" />
                  Printer Setup
                </CardTitle>
                <CardDescription>
                  Configure your receipt printer settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="printer">Default Printer</Label>
                  <Select defaultValue="thermal">
                    <SelectTrigger id="printer">
                      <SelectValue placeholder="Select printer" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="thermal">Thermal Printer</SelectItem>
                      <SelectItem value="laser">Laser Printer</SelectItem>
                      <SelectItem value="inkjet">Inkjet Printer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="paper-size">Paper Size</Label>
                  <Select defaultValue="80mm">
                    <SelectTrigger id="paper-size">
                      <SelectValue placeholder="Select paper size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="58mm">58mm Roll</SelectItem>
                      <SelectItem value="80mm">80mm Roll</SelectItem>
                      <SelectItem value="a4">A4 Sheet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button variant="outline" className="w-full">
                  Test Print
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Methods
                </CardTitle>
                <CardDescription>
                  Configure accepted payment methods
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Cash payments</Label>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Credit/Debit Cards</Label>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Mobile Payments</Label>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Store Credit</Label>
                  </div>
                  <Switch />
                </div>
              </CardContent>
              <CardFooter className="flex justify-end">
                <Button onClick={() => toast.success("Payment settings saved")}>Save Changes</Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
