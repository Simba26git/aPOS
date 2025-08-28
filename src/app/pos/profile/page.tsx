'use client';

import React, { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ProfileImageUpload } from '@/components/ui/profile-image-upload';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuthStore } from '@/stores/auth';
import { Fingerprint, Lock, User, Mail, BellRing, ArrowLeft } from 'lucide-react';
import BiometricAuth from '@/components/auth/biometric-auth';
import { toast } from 'sonner';
import PosHeader from '@/components/pos/pos-header';
import { useRouter } from 'next/navigation';

export default function CashierProfilePage() {
  const { user, biometricEnabled, setBiometricEnabled, setUser } = useAuthStore();
  const [showBiometricDialog, setShowBiometricDialog] = useState(false);
  const router = useRouter();

  const handleSetupBiometric = async () => {
    if (!biometricEnabled) {
      setShowBiometricDialog(true);
    } else {
      setBiometricEnabled(false);
      toast.success("Biometric login disabled");
    }
  };

  const handleBiometricSuccess = () => {
    setBiometricEnabled(true);
    setShowBiometricDialog(false);
    toast.success("Biometric login enabled successfully");
  };

  const handleSaveProfile = () => {
    toast.success("Profile updated successfully");
  };

  const handleSavePassword = () => {
    toast.success("Password updated successfully");
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <PosHeader />

      <div className="flex-1 overflow-auto">
        <div className="container mx-auto py-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold">Your Profile</h1>
              <p className="text-muted-foreground">
                Manage your account details and preferences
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
          
          <div className="grid md:grid-cols-[300px_1fr] gap-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col items-center space-y-3">
                  <ProfileImageUpload
                    currentImage={user?.profileImage}
                    userName={user?.name}
                    onChange={(url) => {
                      if (user) setUser({ ...user, profileImage: url });
                    }}
                  />
                  <div className="text-center space-y-1">
                    <CardTitle>{user?.name || 'User'}</CardTitle>
                    <CardDescription>{user?.email || 'user@example.com'}</CardDescription>
                    <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground hover:bg-primary/80">
                      {user?.role || 'User'}
                    </div>
                  </div>
                </div>
              </CardHeader>
            </Card>
            
            <Tabs defaultValue="account" className="w-full">
              <TabsList className="grid grid-cols-3 mb-6">
                <TabsTrigger value="account">
                  <User className="h-4 w-4 mr-2" />
                  Account
                </TabsTrigger>
                <TabsTrigger value="security">
                  <Lock className="h-4 w-4 mr-2" />
                  Security
                </TabsTrigger>
                <TabsTrigger value="notifications">
                  <BellRing className="h-4 w-4 mr-2" />
                  Notifications
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="account" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Profile Information</CardTitle>
                    <CardDescription>
                      Update your account profile information
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" defaultValue={user?.name || ''} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="display-name">Display Name</Label>
                        <Input id="display-name" defaultValue={user?.name?.split(' ')[0] || ''} />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" defaultValue={user?.email || ''} />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="role">Role</Label>
                      <Input id="role" disabled value={user?.role || ''} />
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-end">
                    <Button onClick={handleSaveProfile}>Save Changes</Button>
                  </CardFooter>
                </Card>
              </TabsContent>
              
              <TabsContent value="security" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Fingerprint className="h-5 w-5" />
                      Biometric Authentication
                    </CardTitle>
                    <CardDescription>
                      Enable or disable biometric login for your account
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="biometric">Use biometric login</Label>
                        <div className="text-sm text-muted-foreground">
                          Use your fingerprint or face ID to login to your account
                        </div>
                      </div>
                      <Switch 
                        id="biometric" 
                        checked={biometricEnabled}
                        onCheckedChange={handleSetupBiometric}
                      />
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Password</CardTitle>
                    <CardDescription>
                      Change your password
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="current-password">Current Password</Label>
                      <Input id="current-password" type="password" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="new-password">New Password</Label>
                      <Input id="new-password" type="password" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">Confirm New Password</Label>
                      <Input id="confirm-password" type="password" />
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-end">
                    <Button onClick={handleSavePassword}>Update Password</Button>
                  </CardFooter>
                </Card>
              </TabsContent>
              
              <TabsContent value="notifications" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Notification Preferences</CardTitle>
                    <CardDescription>
                      Configure which notifications you receive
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
                        <Label htmlFor="sales-report">Daily sales summary</Label>
                        <div className="text-sm text-muted-foreground">
                          Receive daily summary of your sales
                        </div>
                      </div>
                      <Switch id="sales-report" defaultChecked />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="security-alerts">Security alerts</Label>
                        <div className="text-sm text-muted-foreground">
                          Get notified about important security events
                        </div>
                      </div>
                      <Switch id="security-alerts" defaultChecked />
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-end">
                    <Button onClick={() => toast.success("Notification preferences saved")}>
                      Save Preferences
                    </Button>
                  </CardFooter>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
      
      <Dialog open={showBiometricDialog} onOpenChange={setShowBiometricDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Setup Biometric Authentication</DialogTitle>
            <DialogDescription>
              Use your fingerprint or face ID to secure your account.
            </DialogDescription>
          </DialogHeader>
          <BiometricAuth
            onAuthenticated={handleBiometricSuccess}
            onCancel={() => setShowBiometricDialog(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
