'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings, Bell, Shield, Fingerprint, CreditCard, ArrowLeft } from "lucide-react";
import BiometricSettings from "@/components/admin/biometric-settings";
import { toast } from "sonner";
import PosHeader from "@/components/pos/pos-header";
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth';

export default function CashierSettingsPage() {
  const [language, setLanguage] = useState('en');
  const [receiptFormat, setReceiptFormat] = useState('thermal');
  const router = useRouter();
  const { user } = useAuthStore();
  
  const handleSavePreferences = () => {
    toast.success("Settings saved successfully");
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <PosHeader />
      
      <div className="flex-1 overflow-auto">
        <div className="container mx-auto py-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold">Settings</h1>
              <p className="text-muted-foreground">
                Configure your POS preferences and options
              </p>
            </div>
            <Button 
              variant="outline" 
              onClick={() => router.push('/pos')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" /> Back to POS
            </Button>
          </div>

          <Tabs defaultValue="preferences" className="w-full">
            <TabsList className="grid grid-cols-3 mb-8">
              <TabsTrigger value="preferences">
                <Settings className="h-4 w-4 mr-2" />
                Preferences
              </TabsTrigger>
              <TabsTrigger value="security">
                <Shield className="h-4 w-4 mr-2" />
                Security
              </TabsTrigger>
              <TabsTrigger value="notifications">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </TabsTrigger>
            </TabsList>

            {/* Preferences Settings */}
            <TabsContent value="preferences" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Display Preferences</CardTitle>
                  <CardDescription>
                    Customize how the POS interface works for you
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="language">Language</Label>
                      <Select value={language} onValueChange={setLanguage}>
                        <SelectTrigger id="language">
                          <SelectValue placeholder="Select language" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="es">Spanish</SelectItem>
                          <SelectItem value="fr">French</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="theme">Theme</Label>
                      <Select defaultValue="system">
                        <SelectTrigger id="theme">
                          <SelectValue placeholder="Select theme" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="light">Light</SelectItem>
                          <SelectItem value="dark">Dark</SelectItem>
                          <SelectItem value="system">System</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="sound">Sound effects</Label>
                      <div className="text-sm text-muted-foreground">
                        Play sounds for actions like adding items and completing sales
                      </div>
                    </div>
                    <Switch id="sound" defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="quick-add">Quick add mode</Label>
                      <div className="text-sm text-muted-foreground">
                        Add items to cart with a single click instead of showing quantity dialog
                      </div>
                    </div>
                    <Switch id="quick-add" />
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button onClick={handleSavePreferences}>Save Preferences</Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Receipt Settings</CardTitle>
                  <CardDescription>
                    Configure receipt printing options
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="receipt-format">Receipt Format</Label>
                    <Select value={receiptFormat} onValueChange={setReceiptFormat}>
                      <SelectTrigger id="receipt-format">
                        <SelectValue placeholder="Select format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="thermal">Thermal Printer</SelectItem>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="both">Both</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cashier-note">Default Cashier Note</Label>
                    <Input 
                      id="cashier-note" 
                      placeholder="Thank you for your purchase!"
                      defaultValue="Thank you for shopping with us!"
                    />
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

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="show-discounts">Show discounts on receipt</Label>
                      <div className="text-sm text-muted-foreground">
                        Display applied discounts on customer receipts
                      </div>
                    </div>
                    <Switch id="show-discounts" defaultChecked />
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button onClick={handleSavePreferences}>Save Settings</Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Security Settings */}
            <TabsContent value="security" className="space-y-6">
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
                      <Label htmlFor="session-timeout">Session timeout</Label>
                      <div className="text-sm text-muted-foreground">
                        Automatically log out after period of inactivity
                      </div>
                    </div>
                    <Select defaultValue="30">
                      <SelectTrigger id="session-timeout" className="w-32">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="never">Never</SelectItem>
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="60">1 hour</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button onClick={() => toast.success("Password updated successfully")}>Update Password</Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Notifications Settings */}
            <TabsContent value="notifications" className="space-y-6">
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
                      <Label htmlFor="shift-reminders">Shift reminders</Label>
                      <div className="text-sm text-muted-foreground">
                        Receive reminders about your upcoming shifts
                      </div>
                    </div>
                    <Switch id="shift-reminders" defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="sales-goals">Sales goals notifications</Label>
                      <div className="text-sm text-muted-foreground">
                        Get notified when you reach sales milestones
                      </div>
                    </div>
                    <Switch id="sales-goals" defaultChecked />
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
                  <Button onClick={() => toast.success("Notification preferences saved")}>Save Preferences</Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
