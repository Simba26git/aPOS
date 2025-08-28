'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Scan, 
  Settings, 
  Usb, 
  Bluetooth, 
  Camera, 
  Wifi,
  CheckCircle,
  XCircle,
  TestTube,
  Plus,
  Trash2
} from 'lucide-react';
import { toast } from 'sonner';
import { barcodeScanner, ScannerDevice, BarcodeConfig } from '@/lib/barcode-scanner';

export default function BarcodeScannerSettings() {
  const [devices, setDevices] = useState<ScannerDevice[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [lastScannedCode, setLastScannedCode] = useState<string>('');
  const [testMode, setTestMode] = useState(false);
  const [newDeviceName, setNewDeviceName] = useState('');
  const [newDeviceType, setNewDeviceType] = useState<ScannerDevice['type']>('USB_HID');

  useEffect(() => {
    // Load scanner devices
    setDevices(barcodeScanner.getDevices());
    
    // Set up barcode scan listener
    const unsubscribe = barcodeScanner.onScan((barcode, deviceId) => {
      setLastScannedCode(barcode);
      toast.success(`Barcode scanned: ${barcode}${deviceId ? ` (${deviceId})` : ''}`);
    });

    return unsubscribe;
  }, []);

  const handleStartListening = () => {
    barcodeScanner.startListening();
    setIsListening(true);
    toast.success('Barcode scanner listening started');
  };

  const handleStopListening = () => {
    barcodeScanner.stopListening();
    setIsListening(false);
    toast.success('Barcode scanner listening stopped');
  };

  const handleTestScanner = async (deviceId: string) => {
    const success = await barcodeScanner.testScanner(deviceId);
    if (success) {
      toast.success(`Scanner ${deviceId} test successful`);
    } else {
      toast.error(`Scanner ${deviceId} test failed`);
    }
  };

  const handleToggleDevice = (deviceId: string, connected: boolean) => {
    barcodeScanner.setDeviceConnected(deviceId, connected);
    setDevices(barcodeScanner.getDevices());
    toast.success(`Device ${deviceId} ${connected ? 'connected' : 'disconnected'}`);
  };

  const handleAddCustomDevice = () => {
    if (!newDeviceName.trim()) {
      toast.error('Please enter a device name');
      return;
    }

    const customDevice: Omit<ScannerDevice, 'isConnected'> = {
      id: `custom-${Date.now()}`,
      name: newDeviceName,
      type: newDeviceType,
      config: getDefaultConfigForType(newDeviceType)
    };

    barcodeScanner.addDevice(customDevice);
    setDevices(barcodeScanner.getDevices());
    setNewDeviceName('');
    toast.success(`Custom device "${newDeviceName}" added`);
  };

  const handleRemoveDevice = (deviceId: string) => {
    if (deviceId.startsWith('custom-')) {
      barcodeScanner.removeDevice(deviceId);
      setDevices(barcodeScanner.getDevices());
      toast.success('Custom device removed');
    } else {
      toast.error('Cannot remove built-in devices');
    }
  };

  const getDefaultConfigForType = (type: ScannerDevice['type']): BarcodeConfig => {
    switch (type) {
      case 'USB_HID':
        return { minLength: 4, maxLength: 128, timeout: 50 };
      case 'SERIAL':
        return { prefix: '\x02', suffix: '\x03', minLength: 4, maxLength: 128, timeout: 200 };
      case 'BLUETOOTH':
        return { suffix: '\r\n', minLength: 4, maxLength: 128, timeout: 150 };
      case 'WEDGE':
        return { suffix: 'Enter', minLength: 4, maxLength: 128, timeout: 100 };
      case 'CAMERA':
        return { minLength: 4, maxLength: 128, timeout: 0 };
      default:
        return { minLength: 4, maxLength: 128, timeout: 100 };
    }
  };

  const getDeviceIcon = (type: ScannerDevice['type']) => {
    switch (type) {
      case 'USB_HID':
        return <Usb className="h-4 w-4" />;
      case 'BLUETOOTH':
        return <Bluetooth className="h-4 w-4" />;
      case 'CAMERA':
        return <Camera className="h-4 w-4" />;
      case 'SERIAL':
        return <Wifi className="h-4 w-4" />;
      case 'WEDGE':
        return <Scan className="h-4 w-4" />;
      default:
        return <Scan className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (device: ScannerDevice) => {
    if (device.isConnected) {
      return (
        <Badge variant="default" className="bg-green-100 text-green-800">
          <CheckCircle className="h-3 w-3 mr-1" />
          Connected
        </Badge>
      );
    }
    return (
      <Badge variant="secondary">
        <XCircle className="h-3 w-3 mr-1" />
        Disconnected
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="devices" className="w-full">
        <TabsList>
          <TabsTrigger value="devices">Devices</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="test">Test</TabsTrigger>
        </TabsList>

        {/* Devices Tab */}
        <TabsContent value="devices" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Scanner Devices</h3>
              <p className="text-sm text-muted-foreground">
                Manage barcode scanner devices and their configurations
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={isListening ? "destructive" : "default"}
                onClick={isListening ? handleStopListening : handleStartListening}
              >
                <Scan className="h-4 w-4 mr-2" />
                {isListening ? 'Stop Listening' : 'Start Listening'}
              </Button>
            </div>
          </div>

          <div className="grid gap-4">
            {devices.map((device) => (
              <Card key={device.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        {getDeviceIcon(device.type)}
                      </div>
                      <div>
                        <h4 className="font-medium">{device.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          Type: {device.type}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(device)}
                      
                      <Switch
                        checked={device.isConnected}
                        onCheckedChange={(checked) => handleToggleDevice(device.id, checked)}
                      />
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleTestScanner(device.id)}
                      >
                        <TestTube className="h-4 w-4" />
                      </Button>
                      
                      {device.id.startsWith('custom-') && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleRemoveDevice(device.id)}
                          className="text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                  
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Min Length:</span>
                        <span className="ml-1">{device.config.minLength || 'N/A'}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Max Length:</span>
                        <span className="ml-1">{device.config.maxLength || 'N/A'}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Timeout:</span>
                        <span className="ml-1">{device.config.timeout}ms</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Suffix:</span>
                        <span className="ml-1">{device.config.suffix || 'None'}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Add Custom Device */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Add Custom Device</CardTitle>
              <CardDescription>
                Add a custom barcode scanner configuration
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Device Name</Label>
                  <Input
                    value={newDeviceName}
                    onChange={(e) => setNewDeviceName(e.target.value)}
                    placeholder="Enter device name"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Device Type</Label>
                  <select
                    className="w-full p-2 border rounded-md"
                    value={newDeviceType}
                    onChange={(e) => setNewDeviceType(e.target.value as ScannerDevice['type'])}
                  >
                    <option value="USB_HID">USB HID</option>
                    <option value="SERIAL">Serial</option>
                    <option value="BLUETOOTH">Bluetooth</option>
                    <option value="WEDGE">Keyboard Wedge</option>
                    <option value="CAMERA">Camera</option>
                  </select>
                </div>
              </div>
              <Button onClick={handleAddCustomDevice}>
                <Plus className="h-4 w-4 mr-2" />
                Add Device
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Global Scanner Settings</CardTitle>
              <CardDescription>
                Configure global barcode scanner behavior
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Switch defaultChecked />
                  <Label>Auto-start scanning on app load</Label>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Switch defaultChecked />
                  <Label>Play sound on successful scan</Label>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Switch />
                  <Label>Vibrate on successful scan (mobile)</Label>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Scanner timeout (ms)</Label>
                <Input type="number" defaultValue="100" min="0" max="1000" />
              </div>
              
              <div className="space-y-2">
                <Label>Duplicate scan prevention (ms)</Label>
                <Input type="number" defaultValue="1000" min="0" max="5000" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Test Tab */}
        <TabsContent value="test" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Scanner Test</CardTitle>
              <CardDescription>
                Test barcode scanning functionality
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  checked={testMode}
                  onCheckedChange={setTestMode}
                />
                <Label>Test Mode</Label>
              </div>
              
              {testMode && (
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-700 mb-2">
                    Test mode is active. Scan a barcode or enter one manually below:
                  </p>
                  <div className="space-y-2">
                    <Input 
                      placeholder="Enter test barcode..." 
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          const value = (e.target as HTMLInputElement).value;
                          if (value) {
                            barcodeScanner.triggerScan(value, 'manual-test');
                            (e.target as HTMLInputElement).value = '';
                          }
                        }
                      }}
                    />
                    <p className="text-xs text-muted-foreground">
                      Press Enter to simulate scan
                    </p>
                  </div>
                </div>
              )}
              
              {lastScannedCode && (
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-700 mb-1">Last scanned code:</p>
                  <p className="font-mono text-lg">{lastScannedCode}</p>
                </div>
              )}
              
              <div className="space-y-2">
                <h4 className="font-medium">Quick Test Codes</h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    '123456789012',
                    '7901234567890',
                    'ABC123DEF456',
                    '0012345678905'
                  ].map((code) => (
                    <Button
                      key={code}
                      variant="outline"
                      size="sm"
                      onClick={() => barcodeScanner.triggerScan(code, 'quick-test')}
                    >
                      {code}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
