'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import ReceiptPreview from '@/components/receipt/receipt-preview';
import { useReceiptStore } from '@/stores/receipt';

// Sample data for testing - simplified to avoid type issues
const sampleSale = {
  id: 'sale-1',
  saleNumber: 'TXN-2025-001',
  items: [
    {
      id: 'item-1',
      product: {
        id: 'prod-1',
        name: 'Premium Coffee ☕',
        price: 4.99,
        barcode: '123456789012'
      },
      quantity: 2,
      unitPrice: 4.99,
      lineTotal: 9.98
    },
    {
      id: 'item-2',
      product: {
        id: 'prod-2',
        name: 'Chocolate Croissant 🥐',
        price: 3.50,
        barcode: '123456789013'
      },
      quantity: 1,
      unitPrice: 3.50,
      lineTotal: 3.50
    },
    {
      id: 'item-3',
      product: {
        id: 'prod-3',
        name: 'Organic Apple 🍎',
        price: 1.25,
        barcode: '123456789014'
      },
      quantity: 3,
      unitPrice: 1.25,
      lineTotal: 3.75
    }
  ],
  subtotal: 17.23,
  taxAmount: 1.38,
  discountAmount: 2.00,
  total: 16.61,
  createdAt: new Date(),
  user: {
    id: 'user-1',
    name: 'John Cashier'
  },
  payments: [
    {
      id: 'payment-1',
      method: 'CASH',
      amount: 20.00
    }
  ]
} as any; // Using 'as any' to bypass type checking for demo

export default function ReceiptTestPage() {
  const { settings } = useReceiptStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">Loading receipt preview...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">🧾 Beautiful Receipt Preview</h1>
          <p className="text-xl text-gray-600">Test your receipt design with logos and customizations</p>
          <div className="mt-4">
            <Button 
              onClick={() => window.location.href = '/admin/settings'} 
              size="lg"
              className="mr-4"
            >
              ⚙️ Edit Receipt Settings
            </Button>
            <Button 
              onClick={() => window.location.href = '/admin'} 
              variant="outline"
              size="lg"
            >
              📊 Back to Admin
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Receipt Settings Summary */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>📋 Current Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Receipt Width:</span>
                    <span className="font-bold">{settings.receiptWidth}mm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Font Size:</span>
                    <span className="font-bold capitalize">{settings.fontSize}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Front Logo:</span>
                    <span className={`font-bold ${settings.enableFrontLogo ? 'text-green-600' : 'text-red-600'}`}>
                      {settings.enableFrontLogo ? '✅ Enabled' : '❌ Disabled'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Back Logo:</span>
                    <span className={`font-bold ${settings.enableBackLogo ? 'text-green-600' : 'text-red-600'}`}>
                      {settings.enableBackLogo ? '✅ Enabled' : '❌ Disabled'}
                    </span>
                  </div>
                </div>

                {settings.enableFrontLogo && settings.frontLogo && (
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="font-medium text-blue-800 mb-2">🖼️ Front Logo</div>
                    <img 
                      src={settings.frontLogo} 
                      alt="Front Logo" 
                      className="max-w-full h-20 object-contain mx-auto rounded shadow-sm"
                    />
                    <div className="text-xs text-blue-600 mt-2 text-center">
                      {settings.frontLogoPosition} • {settings.frontLogoWidth}% width
                    </div>
                  </div>
                )}

                {settings.enableBackLogo && settings.backLogo && (
                  <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="font-medium text-green-800 mb-2">🖼️ Back Logo</div>
                    <img 
                      src={settings.backLogo} 
                      alt="Back Logo" 
                      className="max-w-full h-16 object-contain mx-auto rounded shadow-sm"
                    />
                    <div className="text-xs text-green-600 mt-2 text-center">
                      {settings.backLogoPosition} • {settings.backLogoWidth}% width
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>� Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm text-gray-600 space-y-2">
                  <div>• Upload high-quality logos (PNG/JPG)</div>
                  <div>• Center logos for professional look</div>
                  <div>• Front logo: 40-60% width works best</div>
                  <div>• Back logo: great for QR codes</div>
                  <div>• Test print before going live</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Receipt Preview */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>🧾 Live Receipt Preview</CardTitle>
                <p className="text-sm text-gray-600">
                  This shows exactly how your receipt will look with current settings
                </p>
              </CardHeader>
              <CardContent className="flex justify-center">
                <div className="border-2 border-dashed border-gray-300 p-6 rounded-lg bg-gray-50">
                  <ReceiptPreview 
                    sale={sampleSale}
                    businessInfo={{
                      name: 'aPOS Modern Store',
                      address: '123 Business Street, City, State 12345',
                      phone: '+1 (555) 123-4567',
                      email: 'contact@apos.com'
                    }}
                    printMode={false}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {(!settings.enableFrontLogo && !settings.enableBackLogo) && (
          <div className="mt-8">
            <Card className="border-amber-200 bg-amber-50">
              <CardContent className="p-6 text-center">
                <div className="text-amber-800">
                  <h3 className="font-bold text-lg mb-2">�️ No Logos Configured</h3>
                  <p className="mb-4">Upload logos in the receipt settings to see them on your receipts!</p>
                  <Button 
                    onClick={() => window.location.href = '/admin/settings'} 
                    className="bg-amber-600 hover:bg-amber-700"
                  >
                    Add Logos Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
