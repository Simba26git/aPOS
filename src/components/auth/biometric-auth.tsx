'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Fingerprint, ShieldCheck, AlertTriangle, X, Check } from 'lucide-react';
import { toast } from 'sonner';

interface BiometricAuthProps {
  onAuthenticated: () => void;
  onCancel: () => void;
}

export default function BiometricAuth({ onAuthenticated, onCancel }: BiometricAuthProps) {
  const [isSupported, setIsSupported] = useState<boolean | null>(null);
  const [status, setStatus] = useState<'idle' | 'authenticating' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Check if biometric authentication is supported in the browser
  useEffect(() => {
    const checkBiometricSupport = async () => {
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
      }
    };

    checkBiometricSupport();
  }, []);

  const handleBiometricAuth = async () => {
    // If biometrics are not supported, just skip this process
    if (!isSupported) {
      toast.error("Biometric authentication is not supported on this device.");
      return;
    }

    setStatus('authenticating');
    setErrorMessage(null);
    
    try {
      // This is a simulated biometric authentication for demo purposes
      // In a real implementation, you would use the WebAuthn API
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate a successful authentication
      const success = Math.random() > 0.2; // 80% success rate for demo
      
      if (success) {
        setStatus('success');
        toast.success("Biometric authentication successful!");
        await new Promise(resolve => setTimeout(resolve, 1000));
        onAuthenticated();
      } else {
        throw new Error("Fingerprint not recognized. Please try again.");
      }
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Authentication failed');
      toast.error(error instanceof Error ? error.message : 'Authentication failed');
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-lg">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl text-center">
          Biometric Authentication
        </CardTitle>
        <CardDescription className="text-center">
          {isSupported === null ? 
            "Checking biometric capabilities..." : 
            isSupported ? 
              "Use your fingerprint or face ID to login" : 
              "Biometric authentication is not supported on this device"
          }
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-4">
        <div 
          className={`p-6 rounded-full ${status === 'error' ? 'bg-red-100' : status === 'success' ? 'bg-green-100' : 'bg-blue-100'} transition-all`}
        >
          {status === 'error' ? (
            <AlertTriangle className="h-16 w-16 text-red-500" />
          ) : status === 'success' ? (
            <ShieldCheck className="h-16 w-16 text-green-500" />
          ) : (
            <Fingerprint className={`h-16 w-16 text-blue-600 ${status === 'authenticating' ? 'animate-pulse' : ''}`} />
          )}
        </div>

        {status === 'error' && (
          <div className="text-red-500 text-center">{errorMessage}</div>
        )}

        <div className="grid grid-cols-2 gap-4 w-full">
          <Button 
            variant="outline"
            onClick={onCancel}
            disabled={status === 'authenticating'}
            className="flex items-center justify-center"
          >
            <X className="mr-2 h-4 w-4" /> Cancel
          </Button>
          
          <Button 
            onClick={handleBiometricAuth}
            disabled={isSupported === false || status === 'authenticating'}
            className="flex items-center justify-center"
          >
            <Fingerprint className="mr-2 h-4 w-4" /> 
            {status === 'authenticating' ? 'Verifying...' : 'Authenticate'}
          </Button>
        </div>

        {!isSupported && isSupported !== null && (
          <div className="text-amber-600 bg-amber-50 p-3 rounded text-sm mt-4">
            Your device or browser doesn't support biometric authentication. You can still use password login.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
