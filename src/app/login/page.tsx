'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Package, Eye, EyeOff, Fingerprint } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import BiometricAuth from '@/components/auth/biometric-auth';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useAuthSync } from '@/hooks/use-auth-sync';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showBiometric, setShowBiometric] = useState(false);
  const { login, loginWithBiometric, isLoading, error, biometricEnabled } = useAuthStore();
  const router = useRouter();
  
  // Use the auth sync hook to ensure cookies are updated when auth state changes
  useAuthSync();

  useEffect(() => {
    // We're not automatically showing biometric auth on page load anymore
    // User must explicitly click the biometric login button
    setShowBiometric(false);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login form submitted with email:", email);
    toast.info("Logging in...");
    
    try {
      // Login using the store's login function
      await login(email, password);
      
      // Check if login was successful by checking the store state
      const { isAuthenticated, user } = useAuthStore.getState();
      console.log("Auth state after login:", { isAuthenticated, user });
      
      if (isAuthenticated && user) {
        const destination = user.role === 'ADMIN' || user.role === 'MANAGER' ? '/admin' : '/pos';
        console.log("Login successful, redirecting to:", destination);
        toast.success(`Login successful! Redirecting to ${destination}...`);
        
        // Create simplified auth data to store in cookie
        const authData = {
          isAuthenticated,
          user: {
            id: user.id,
            role: user.role,
            email: user.email,
          },
        };
        
        // Store in cookie for middleware with expiration time (24 hours)
        document.cookie = `auth-token=${encodeURIComponent(JSON.stringify(authData))}; path=/; max-age=86400`;
        console.log("Auth cookie set:", authData);
        
        // Force redirect using window.location after a brief delay to show toast
        setTimeout(() => {
          window.location.href = destination;
        }, 1500);
      } else {
        console.error("Login didn't set authentication state properly");
        toast.error("Authentication failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Login error occurred");
    }
  };
  
  const handleBiometricSuccess = async () => {
    console.log("Biometric authentication initiated");
    toast.info("Verifying biometric login...");
    
    try {
      await loginWithBiometric();
      
      // Check if login was successful
      const { isAuthenticated, user } = useAuthStore.getState();
      console.log("Auth state after biometric login:", { isAuthenticated, user });
      
      if (isAuthenticated && user) {
        const destination = user.role === 'ADMIN' || user.role === 'MANAGER' ? '/admin' : '/pos';
        console.log("Biometric login successful, redirecting to:", destination);
        toast.success(`Biometric login successful! Redirecting to ${destination}...`);
        
        // Create simplified auth data to store in cookie
        const authData = {
          isAuthenticated,
          user: {
            id: user.id,
            role: user.role,
            email: user.email,
          },
        };
        
        // Store in cookie for middleware with expiration time (24 hours)
        document.cookie = `auth-token=${encodeURIComponent(JSON.stringify(authData))}; path=/; max-age=86400`;
        console.log("Auth cookie set for biometric login:", authData);
        
        // Use direct window location change instead of Next.js router
        setTimeout(() => {
          window.location.href = destination;
        }, 1500);
      } else {
        console.error("Biometric login didn't set authentication state properly");
        toast.error("Biometric authentication failed");
      }
    } catch (error) {
      console.error("Biometric login error:", error);
      toast.error("Biometric login error occurred");
    }
  };
  
  const handleCancelBiometric = () => {
    setShowBiometric(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {showBiometric ? (
          <BiometricAuth 
            onAuthenticated={handleBiometricSuccess} 
            onCancel={handleCancelBiometric}
          />
        ) : (
          <Card className="shadow-xl">
            <CardHeader className="text-center space-y-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto"
              >
                <Package className="h-8 w-8 text-white" />
              </motion.div>
              <CardTitle className="text-2xl font-bold">Welcome to aPOS</CardTitle>
              <p className="text-gray-600 dark:text-gray-400">
                Sign in to access your point of sale system
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-11 pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-red-600 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-md"
                >
                  {error}
                </motion.div>
              )}

              <Button
                type="submit"
                className="w-full h-11"
                disabled={isLoading || !email || !password}
              >
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Button>
            </form>

            {/* Demo credentials info */}
            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h3 className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-2">
                Demo Credentials
              </h3>
              <div className="space-y-2 text-xs text-blue-700 dark:text-blue-300">
                <div>
                  <strong>Admin:</strong> admin@pos.com / any password
                </div>
                <div>
                  <strong>Manager:</strong> manager@pos.com / any password
                </div>
                <div>
                  <strong>Cashier:</strong> any other email / any password
                </div>
              </div>
            </div>
          </CardContent>
          
          {/* Biometric option */}
          <div className="px-6 pb-6 pt-2 flex justify-center">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowBiometric(true)}
              className="flex items-center gap-2"
            >
              <Fingerprint className="h-4 w-4" />
              Use Biometric Login
            </Button>
          </div>
        </Card>
        )}
      </motion.div>
    </div>
  );
}
