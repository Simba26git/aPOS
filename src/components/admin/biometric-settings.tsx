'use client';

import { useEffect, useState } from 'react';
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/auth';
import { Fingerprint, Check, AlertTriangle } from 'lucide-react';
import { toast } from 'sonner';

export default function BiometricSettings() {
  const { biometricEnabled, setBiometricEnabled } = useAuthStore();
  const [isSupported, setIsSupported] = useState<boolean | null>(null);
  const [isChecking, setIsChecking] = useState(true);

  // Check if biometric authentication is supported in the browser
  useEffect(() => {
    const checkBiometricSupport = async () => {
      setIsChecking(true);
      try {
        // Check if the browser supports WebAuthn
        if (window.PublicKeyCredential) {
          // Check if the device has biometric capabilities
          const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
          setIsSupported(available);
        } else {
          setIsSupported(false);
        }
      } catch (error) {
        console.error('Error checking biometric support:', error);
        setIsSupported(false);
      } finally {
        setIsChecking(false);
      }
    };

    checkBiometricSupport();
  }, []);

  const handleToggleBiometric = async (checked: boolean) => {
    if (checked && !isSupported) {
      toast.error("Your device doesn't support biometric authentication");
      return;
    }

    // If enabling, test biometric authentication first
    if (checked) {
      try {
        // Simulate testing biometric authentication
        toast.info("Testing biometric capability...");
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // In a real implementation, you would test actual biometric authentication here
        setBiometricEnabled(true);
        toast.success("Biometric login enabled successfully");
      } catch (error) {
        toast.error("Failed to enable biometric login");
      }
    } else {
      setBiometricEnabled(false);
      toast.info("Biometric login disabled");
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Fingerprint className="h-5 w-5" />
          Biometric Authentication
        </CardTitle>
        <CardDescription>
          Enable or disable fingerprint and face ID login
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="flex items-center justify-between space-y-2">
          <div className="space-y-0.5">
            <Label htmlFor="biometric-toggle">Use biometric login</Label>
            <div className="text-sm text-muted-foreground">
              {isChecking ? (
                "Checking device capabilities..."
              ) : isSupported ? (
                "Use your fingerprint or face ID to login securely"
              ) : (
                "Your device doesn't support biometric authentication"
              )}
            </div>
          </div>
          
          <Switch
            id="biometric-toggle"
            disabled={!isSupported || isChecking}
            checked={biometricEnabled}
            onCheckedChange={handleToggleBiometric}
          />
        </div>
        
        {isSupported === false && !isChecking && (
          <div className="mt-4 p-3 bg-amber-50 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300 rounded-md flex items-start gap-2">
            <AlertTriangle className="h-5 w-5 flex-shrink-0" />
            <div>
              <p className="font-medium">Biometric authentication not available</p>
              <p className="text-sm">Your device or browser doesn't support biometric authentication. You can still use password login.</p>
            </div>
          </div>
        )}
        
        {isSupported && biometricEnabled && (
          <div className="mt-4 p-3 bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-300 rounded-md flex items-start gap-2">
            <Check className="h-5 w-5 flex-shrink-0" />
            <div>
              <p className="font-medium">Biometric login is enabled</p>
              <p className="text-sm">You can now login using your fingerprint or face ID for faster access.</p>
            </div>
          </div>
        )}
      </CardContent>
      
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={() => setBiometricEnabled(false)} disabled={!biometricEnabled}>
          Disable
        </Button>
        <Button 
          onClick={() => handleToggleBiometric(true)}
          disabled={!isSupported || biometricEnabled}
        >
          Enable
        </Button>
      </CardFooter>
    </Card>
  );
}
