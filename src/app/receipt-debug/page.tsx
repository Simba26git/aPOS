'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useReceiptStore } from '@/stores/receipt';
import Link from 'next/link';

export default function ReceiptDebugPage() {
  const { settings, uploadLogo } = useReceiptStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const createTestLogo = () => {
    // Create a simple test logo (a colored rectangle as base64)
    const canvas = document.createElement('canvas');
    canvas.width = 200;
    canvas.height = 100;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return;
    
    // Draw a simple logo
    ctx.fillStyle = '#3B82F6';
    ctx.fillRect(0, 0, 200, 100);
    ctx.fillStyle = 'white';
    ctx.font = '20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('aPOS LOGO', 100, 60);
    
    const dataUrl = canvas.toDataURL('image/png');
    uploadLogo('front', dataUrl);
    alert('Test logo uploaded!');
  };

  if (!mounted) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">🔧 Receipt Debug & Test</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Current Receipt Settings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <strong>Front Logo Enabled:</strong> {settings.enableFrontLogo ? 'Yes' : 'No'}
                </div>
                <div>
                  <strong>Front Logo Present:</strong> {settings.frontLogo ? 'Yes' : 'No'}
                </div>
                <div>
                  <strong>Back Logo Enabled:</strong> {settings.enableBackLogo ? 'Yes' : 'No'}
                </div>
                <div>
                  <strong>Back Logo Present:</strong> {settings.backLogo ? 'Yes' : 'No'}
                </div>
                <div>
                  <strong>Receipt Width:</strong> {settings.receiptWidth}mm
                </div>
                <div>
                  <strong>Font Size:</strong> {settings.fontSize}
                </div>
                
                {settings.frontLogo && (
                  <div className="mt-4 p-3 bg-blue-50 rounded">
                    <strong>Front Logo Preview:</strong>
                    <img 
                      src={settings.frontLogo} 
                      alt="Front Logo" 
                      className="max-w-full h-20 object-contain mt-2"
                    />
                  </div>
                )}
                
                {settings.backLogo && (
                  <div className="mt-4 p-3 bg-green-50 rounded">
                    <strong>Back Logo Preview:</strong>
                    <img 
                      src={settings.backLogo} 
                      alt="Back Logo" 
                      className="max-w-full h-20 object-contain mt-2"
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button onClick={createTestLogo} className="w-full">
                  🖼️ Add Test Logo
                </Button>
                
                <Link href="/receipt-test">
                  <Button variant="outline" className="w-full">
                    📄 View Receipt Preview
                  </Button>
                </Link>
                
                <Link href="/admin/settings">
                  <Button variant="outline" className="w-full">
                    ⚙️ Receipt Settings
                  </Button>
                </Link>
                
                <Link href="/admin">
                  <Button variant="outline" className="w-full">
                    🏠 Admin Dashboard
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Debug Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-100 p-4 rounded font-mono text-sm">
              <pre>{JSON.stringify(settings, null, 2)}</pre>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
