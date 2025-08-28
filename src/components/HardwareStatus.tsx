'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { 
  Monitor, 
  Printer, 
  QrCode, 
  Usb, 
  Bluetooth, 
  Wifi, 
  CheckCircle, 
  XCircle,
  Settings,
  RefreshCw
} from 'lucide-react';
import { hardwareManager, HardwareDevice, ScannerDevice, PrinterDevice } from '@/lib/hardware-manager';

export default function HardwareStatus() {
  const [devices, setDevices] = useState<HardwareDevice[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Get initial devices
    setDevices(hardwareManager.getDevices());

    // Listen for device changes
    const handleStatusChange = (updatedDevices: HardwareDevice[]) => {
      setDevices(updatedDevices);
    };

    hardwareManager.onStatusChange(handleStatusChange);

    // Setup barcode scanner listener
    const handleScannerInput = (barcode: string) => {
      toast.success(`Barcode Scanned: ${barcode}`, {
        description: 'Product lookup or manual entry',
        duration: 3000,
      });
    };

    hardwareManager.onScannerInput(handleScannerInput);

    return () => {
      // Cleanup listeners would go here if available
      hardwareManager.removeScannerListener(handleScannerInput);
    };
  }, []);

  const handleRequestAccess = async (type: 'scanner' | 'printer') => {
    setIsLoading(true);
    try {
      const device = await hardwareManager.requestDeviceAccess(type);
      if (device) {
        toast.success(`${type === 'scanner' ? 'Scanner' : 'Printer'} Connected`, {
          description: `${device.name} is now available`,
        });
      }
    } catch (error: any) {
      console.error('Error requesting device access:', error);
      toast.error('Device Access Failed', {
        description: error.message || 'Could not connect to device',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleTestPrinter = async (printerId: string) => {
    try {
      const success = await hardwareManager.testPrinter(printerId);
      if (success) {
        toast.success('Printer Test Successful', {
          description: 'Printer is working correctly',
        });
      } else {
        toast.error('Printer Test Failed', {
          description: 'Please check printer connection',
        });
      }
    } catch (error: any) {
      toast.error('Printer Test Error', {
        description: error.message || 'Could not test printer',
      });
    }
  };

  const getDeviceIcon = (device: HardwareDevice) => {
    if (device.type === 'scanner') {
      return <QrCode className="h-5 w-5" />;
    }
    return <Printer className="h-5 w-5" />;
  };

  const getConnectionIcon = (device: HardwareDevice) => {
    if (device.type === 'printer') {
      const printer = device as PrinterDevice;
      switch (printer.interface) {
        case 'bluetooth':
          return <Bluetooth className="h-4 w-4" />;
        case 'wifi':
          return <Wifi className="h-4 w-4" />;
        case 'usb':
        default:
          return <Usb className="h-4 w-4" />;
      }
    }
    return <Usb className="h-4 w-4" />;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'connected':
        return (
          <Badge variant="default" className="bg-green-100 text-green-800 border-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            Connected
          </Badge>
        );
      case 'disconnected':
        return (
          <Badge variant="secondary" className="bg-gray-100 text-gray-800">
            <XCircle className="h-3 w-3 mr-1" />
            Disconnected
          </Badge>
        );
      case 'error':
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            Error
          </Badge>
        );
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const scanners = devices.filter(d => d.type === 'scanner') as ScannerDevice[];
  const printers = devices.filter(d => d.type === 'printer') as PrinterDevice[];
  const hardwareStatus = hardwareManager.getHardwareStatus();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">Hardware Status</h2>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => window.location.reload()}
          disabled={isLoading}
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Hardware Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <QrCode className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-2xl font-bold">{hardwareStatus.scanners}</p>
                <p className="text-sm text-muted-foreground">Barcode Scanners</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Printer className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-2xl font-bold">{hardwareStatus.printers}</p>
                <p className="text-sm text-muted-foreground">Thermal Printers</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Monitor className="h-8 w-8 text-purple-600" />
              <div>
                <p className="text-2xl font-bold">{hardwareStatus.connected}</p>
                <p className="text-sm text-muted-foreground">Connected Devices</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Scanner Devices */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-lg font-medium">Barcode Scanners</CardTitle>
          <Button 
            size="sm" 
            onClick={() => handleRequestAccess('scanner')}
            disabled={isLoading}
          >
            <Usb className="h-4 w-4 mr-2" />
            Connect Scanner
          </Button>
        </CardHeader>
        <CardContent>
          {scanners.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <QrCode className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No barcode scanners detected</p>
              <p className="text-sm">Connect a USB scanner or click "Connect Scanner" to add one</p>
            </div>
          ) : (
            <div className="space-y-4">
              {scanners.map((scanner) => (
                <div key={scanner.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getDeviceIcon(scanner)}
                    <div>
                      <h4 className="font-medium">{scanner.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {scanner.manufacturer} • Scan Mode: {scanner.scanMode}
                      </p>
                      {scanner.supportedFormats && (
                        <p className="text-xs text-muted-foreground">
                          Formats: {scanner.supportedFormats.join(', ')}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getConnectionIcon(scanner)}
                    {getStatusBadge(scanner.status)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Printer Devices */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-lg font-medium">Thermal Printers</CardTitle>
          <Button 
            size="sm" 
            onClick={() => handleRequestAccess('printer')}
            disabled={isLoading}
          >
            <Usb className="h-4 w-4 mr-2" />
            Connect Printer
          </Button>
        </CardHeader>
        <CardContent>
          {printers.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Printer className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No thermal printers detected</p>
              <p className="text-sm">Connect a USB printer or click "Connect Printer" to add one</p>
            </div>
          ) : (
            <div className="space-y-4">
              {printers.map((printer) => (
                <div key={printer.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getDeviceIcon(printer)}
                    <div>
                      <h4 className="font-medium">{printer.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {printer.manufacturer} • {printer.paperWidth}mm • {printer.dpi} DPI
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Type: {printer.printerType} • Interface: {printer.interface}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleTestPrinter(printer.id)}
                    >
                      <Settings className="h-4 w-4 mr-1" />
                      Test
                    </Button>
                    {getConnectionIcon(printer)}
                    {getStatusBadge(printer.status)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Hardware Detection Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-medium">Hardware Detection Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span>Web USB API Support:</span>
              <Badge variant={typeof navigator !== 'undefined' && (navigator as any).usb ? 'default' : 'secondary'}>
                {typeof navigator !== 'undefined' && (navigator as any).usb ? 'Supported' : 'Not Available'}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Web Serial API Support:</span>
              <Badge variant={typeof navigator !== 'undefined' && (navigator as any).serial ? 'default' : 'secondary'}>
                {typeof navigator !== 'undefined' && (navigator as any).serial ? 'Supported' : 'Not Available'}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Web Bluetooth API Support:</span>
              <Badge variant={typeof navigator !== 'undefined' && (navigator as any).bluetooth ? 'default' : 'secondary'}>
                {typeof navigator !== 'undefined' && (navigator as any).bluetooth ? 'Supported' : 'Not Available'}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Keyboard Scanner Detection:</span>
              <Badge variant="default">Active</Badge>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-blue-50 border-l-4 border-blue-400 rounded">
            <p className="text-sm text-blue-800">
              <strong>Tip:</strong> For USB devices, use Chrome or Edge with HTTPS for full hardware detection. 
              Keyboard-based scanners work in all browsers automatically.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
