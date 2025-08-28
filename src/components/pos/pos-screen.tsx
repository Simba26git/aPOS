'use client';

import { useState, useEffect } from 'react';
import { Shield, Users, Monitor } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import PosHeader from './pos-header';
import SearchBar from './search-bar';
import CategoryTabs from './category-tabs';
import ProductGrid from './product-grid';
import CartSidebar from './cart-sidebar';
import PaymentModal from './payment-modal';
import { useProductStore } from '@/stores/product';
import { useCartStore } from '@/stores/cart';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'next/navigation';
import { initializePOSData } from '@/lib/pos-data';
import { useBarcode } from '@/hooks/use-barcode';
import { hardwareManager } from '@/lib/hardware-manager';
import { toast } from 'sonner';

export default function POSScreen() {
  const [showPayment, setShowPayment] = useState(false);
  const [hardwareStatus, setHardwareStatus] = useState({ scanners: 0, printers: 0, connected: 0 });
  const { getProductByBarcode, products } = useProductStore();
  const { addItem } = useCartStore();
  const { user } = useAuthStore();
  const router = useRouter();

  // Initialize data on first load
  useEffect(() => {
    if (products.length === 0) {
      initializePOSData();
    }
  }, [products.length]);

  // Setup hardware manager listeners
  useEffect(() => {
    // Get initial hardware status
    setHardwareStatus(hardwareManager.getHardwareStatus());

    // Listen for hardware changes
    const handleStatusChange = () => {
      setHardwareStatus(hardwareManager.getHardwareStatus());
    };

    hardwareManager.onStatusChange(handleStatusChange);

    // Listen for barcode scanner input
    const handleScannerInput = (barcode: string) => {
      handleBarcodeDetected(barcode, 'Hardware Scanner');
    };

    hardwareManager.onScannerInput(handleScannerInput);

    return () => {
      // Cleanup listeners if available
      hardwareManager.removeScannerListener(handleScannerInput);
    };
  }, []);

  const handleBarcodeDetected = (barcode: string, deviceId?: string) => {
    const product = getProductByBarcode(barcode);
    if (product) {
      addItem(product, 1);
      toast.success(`Product added: ${product.name}${deviceId ? ` (scanned via ${deviceId})` : ''}`);
    } else {
      toast.error(`Product not found for barcode: ${barcode}`);
    }
  };

  // Set up barcode scanner
  useBarcode({
    onScan: handleBarcodeDetected,
    autoStart: true
  });

  const handleCheckout = () => {
    setShowPayment(true);
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <PosHeader />
      
      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex flex-col p-6 overflow-hidden">
          {/* Search Bar */}
          <div className="mb-6">
            <SearchBar onBarcodeDetected={handleBarcodeDetected} />
          </div>

          {/* Hardware Status Card */}
          {hardwareStatus.connected > 0 && (
            <div className="mb-6">
              <Card className="border-green-200 bg-green-50/50">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-green-700">
                    <Monitor className="h-5 w-5" />
                    Hardware Status
                    <Badge variant="outline" className="ml-auto bg-green-100 text-green-800">
                      {hardwareStatus.connected} Connected
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-green-600">
                      Scanners: {hardwareStatus.scanners} • Printers: {hardwareStatus.printers}
                    </span>
                    {(user?.role === 'ADMIN' || user?.role === 'MANAGER') && (
                      <Button 
                        onClick={() => router.push('/admin/hardware')}
                        size="sm"
                        variant="outline"
                        className="border-green-300 text-green-700 hover:bg-green-100"
                      >
                        Manage Hardware
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Security Management Card - Show for Admin/Manager */}
          {(user?.role === 'ADMIN' || user?.role === 'MANAGER') && (
            <div className="mb-6">
              <Card className="border-indigo-200 bg-indigo-50/50">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-indigo-700">
                    <Shield className="h-5 w-5" />
                    Security & Permissions
                    <Badge variant="outline" className="ml-auto">
                      {user.role}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-indigo-600 mb-3">
                    Manage user permissions and access control for your POS system
                  </p>
                  <Button 
                    onClick={() => router.push('/admin/security')}
                    size="sm"
                    className="bg-indigo-600 hover:bg-indigo-700"
                  >
                    <Users className="h-4 w-4 mr-2" />
                    Manage Permissions
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Category Tabs */}
          <div className="mb-6">
            <CategoryTabs />
          </div>

          {/* Product Grid */}
          <div className="flex-1 overflow-y-auto">
            <ProductGrid />
          </div>
        </div>

        {/* Cart Sidebar */}
        <div className="border-l bg-card">
          <CartSidebar onCheckout={handleCheckout} />
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        open={showPayment}
        onClose={() => setShowPayment(false)}
      />
    </div>
  );
}
