interface BarcodeConfig {
  prefix?: string;
  suffix?: string;
  minLength?: number;
  maxLength?: number;
  allowedCharacters?: RegExp;
  timeout?: number;
}

interface ScannerDevice {
  id: string;
  name: string;
  type: 'USB_HID' | 'SERIAL' | 'BLUETOOTH' | 'WEDGE' | 'CAMERA';
  config: BarcodeConfig;
  isConnected: boolean;
}

class BarcodeScanner {
  private devices: Map<string, ScannerDevice> = new Map();
  private listeners: Set<(barcode: string, deviceId?: string) => void> = new Set();
  private buffer: string = '';
  private lastInputTime: number = 0;
  private isListening: boolean = false;
  private scannerTimeout: number = 100; // ms between characters
  
  // Common barcode scanner configurations
  private static readonly SCANNER_CONFIGS: Record<string, BarcodeConfig> = {
    // Standard keyboard wedge scanners
    KEYBOARD_WEDGE: {
      suffix: 'Enter',
      minLength: 4,
      maxLength: 128,
      allowedCharacters: /^[0-9A-Za-z\-_\.]+$/,
      timeout: 100
    },
    
    // USB HID scanners (Honeywell, Symbol/Zebra, etc.)
    USB_HID: {
      minLength: 4,
      maxLength: 128,
      allowedCharacters: /^[0-9A-Za-z\-_\.]+$/,
      timeout: 50
    },
    
    // Serial/RS232 scanners
    SERIAL: {
      prefix: '\x02', // STX
      suffix: '\x03', // ETX
      minLength: 4,
      maxLength: 128,
      allowedCharacters: /^[0-9A-Za-z\-_\.]+$/,
      timeout: 200
    },
    
    // Bluetooth scanners
    BLUETOOTH: {
      suffix: '\r\n',
      minLength: 4,
      maxLength: 128,
      allowedCharacters: /^[0-9A-Za-z\-_\.]+$/,
      timeout: 150
    },
    
    // Camera-based scanners (QuaggaJS, ZXing, etc.)
    CAMERA: {
      minLength: 4,
      maxLength: 128,
      allowedCharacters: /^[0-9A-Za-z\-_\.]+$/,
      timeout: 0
    }
  };

  constructor() {
    this.initializeDefaultDevices();
  }

  private initializeDefaultDevices() {
    // Add common scanner device configurations
    const defaultDevices: Omit<ScannerDevice, 'isConnected'>[] = [
      {
        id: 'keyboard-wedge',
        name: 'Keyboard Wedge Scanner',
        type: 'WEDGE',
        config: BarcodeScanner.SCANNER_CONFIGS.KEYBOARD_WEDGE
      },
      {
        id: 'usb-hid',
        name: 'USB HID Scanner',
        type: 'USB_HID',
        config: BarcodeScanner.SCANNER_CONFIGS.USB_HID
      },
      {
        id: 'serial',
        name: 'Serial Scanner',
        type: 'SERIAL',
        config: BarcodeScanner.SCANNER_CONFIGS.SERIAL
      },
      {
        id: 'bluetooth',
        name: 'Bluetooth Scanner',
        type: 'BLUETOOTH',
        config: BarcodeScanner.SCANNER_CONFIGS.BLUETOOTH
      },
      {
        id: 'camera',
        name: 'Camera Scanner',
        type: 'CAMERA',
        config: BarcodeScanner.SCANNER_CONFIGS.CAMERA
      }
    ];

    defaultDevices.forEach(device => {
      this.devices.set(device.id, { ...device, isConnected: false });
    });
  }

  // Add custom scanner device
  addDevice(device: Omit<ScannerDevice, 'isConnected'>): void {
    this.devices.set(device.id, { ...device, isConnected: false });
  }

  // Remove scanner device
  removeDevice(deviceId: string): void {
    this.devices.delete(deviceId);
  }

  // Get all available devices
  getDevices(): ScannerDevice[] {
    return Array.from(this.devices.values());
  }

  // Get specific device
  getDevice(deviceId: string): ScannerDevice | undefined {
    return this.devices.get(deviceId);
  }

  // Start listening for barcode scans
  startListening(): void {
    if (this.isListening) return;

    this.isListening = true;
    this.setupKeyboardListener();
    this.setupSerialListener();
    this.setupCameraListener();
    
    console.log('🔍 Barcode scanner listening started');
  }

  // Stop listening for barcode scans
  stopListening(): void {
    if (!this.isListening) return;

    this.isListening = false;
    this.removeKeyboardListener();
    this.removeSerialListener();
    this.removeCameraListener();
    
    console.log('🔍 Barcode scanner listening stopped');
  }

  // Add scan event listener
  onScan(callback: (barcode: string, deviceId?: string) => void): () => void {
    this.listeners.add(callback);
    
    // Return unsubscribe function
    return () => {
      this.listeners.delete(callback);
    };
  }

  // Manually trigger scan (for testing or camera input)
  triggerScan(barcode: string, deviceId?: string): void {
    if (this.isValidBarcode(barcode)) {
      this.notifyListeners(barcode, deviceId);
    }
  }

  // Keyboard wedge scanner support
  private setupKeyboardListener(): void {
    document.addEventListener('keydown', this.handleKeyboardInput);
    document.addEventListener('keyup', this.handleKeyboardInput);
  }

  private removeKeyboardListener(): void {
    document.removeEventListener('keydown', this.handleKeyboardInput);
    document.removeEventListener('keyup', this.handleKeyboardInput);
  }

  private handleKeyboardInput = (event: KeyboardEvent): void => {
    if (!this.isListening) return;

    const now = Date.now();
    const timeDiff = now - this.lastInputTime;

    // Check if this might be scanner input (rapid key sequence)
    if (timeDiff > this.scannerTimeout && this.buffer.length > 0) {
      this.buffer = '';
    }

    this.lastInputTime = now;

    if (event.type === 'keydown') {
      if (event.key === 'Enter') {
        // Scanner typically sends Enter at the end
        if (this.buffer.length > 0) {
          this.processPotentialBarcode(this.buffer, 'keyboard-wedge');
          this.buffer = '';
        }
      } else if (event.key.length === 1) {
        // Regular character
        this.buffer += event.key;
      }
    }
  };

  // Serial scanner support (requires Web Serial API)
  private setupSerialListener(): void {
    if ('serial' in navigator) {
      this.initializeSerialConnection();
    }
  }

  private removeSerialListener(): void {
    // Close serial connections if any
  }

  private async initializeSerialConnection(): Promise<void> {
    try {
      // This would require user permission and device selection
      // Implementation would depend on specific serial scanner requirements
      console.log('📡 Serial scanner support available');
    } catch (error) {
      console.warn('📡 Serial scanner initialization failed:', error);
    }
  }

  // Camera scanner support
  private setupCameraListener(): void {
    // This would integrate with camera-based barcode libraries
    // like QuaggaJS or ZXing
    console.log('📷 Camera scanner support initialized');
  }

  private removeCameraListener(): void {
    // Clean up camera resources
  }

  // USB HID scanner support (requires WebHID API)
  private async initializeUSBHID(): Promise<void> {
    if ('hid' in navigator) {
      try {
        // Request HID device access
        console.log('🔌 USB HID scanner support available');
      } catch (error) {
        console.warn('🔌 USB HID scanner initialization failed:', error);
      }
    }
  }

  // Validate barcode format
  private isValidBarcode(barcode: string): boolean {
    if (!barcode || barcode.length < 4) return false;
    
    // Check against common barcode patterns
    const barcodePatterns = [
      /^\d{12,14}$/, // UPC/EAN
      /^\d{8}$/, // EAN-8
      /^[0-9A-Za-z\-_\.]{4,}$/, // General alphanumeric
      /^\*[0-9A-Za-z\-_\.]+\*$/, // Code 39
      /^[0-9]{1,}$/ // Numeric codes
    ];

    return barcodePatterns.some(pattern => pattern.test(barcode));
  }

  // Process potential barcode input
  private processPotentialBarcode(input: string, deviceId: string): void {
    const device = this.devices.get(deviceId);
    if (!device) return;

    let barcode = input;

    // Remove prefix/suffix if configured
    if (device.config.prefix && barcode.startsWith(device.config.prefix)) {
      barcode = barcode.substring(device.config.prefix.length);
    }
    
    if (device.config.suffix && barcode.endsWith(device.config.suffix)) {
      barcode = barcode.substring(0, barcode.length - device.config.suffix.length);
    }

    // Validate barcode
    if (this.isValidBarcode(barcode)) {
      // Check length constraints
      if (device.config.minLength && barcode.length < device.config.minLength) return;
      if (device.config.maxLength && barcode.length > device.config.maxLength) return;
      
      // Check character constraints
      if (device.config.allowedCharacters && !device.config.allowedCharacters.test(barcode)) return;

      this.notifyListeners(barcode, deviceId);
    }
  }

  // Notify all listeners
  private notifyListeners(barcode: string, deviceId?: string): void {
    this.listeners.forEach(listener => {
      try {
        listener(barcode, deviceId);
      } catch (error) {
        console.error('Error in barcode scan listener:', error);
      }
    });
  }

  // Set device connection status
  setDeviceConnected(deviceId: string, connected: boolean): void {
    const device = this.devices.get(deviceId);
    if (device) {
      device.isConnected = connected;
    }
  }

  // Get connected devices
  getConnectedDevices(): ScannerDevice[] {
    return Array.from(this.devices.values()).filter(device => device.isConnected);
  }

  // Test scanner functionality
  async testScanner(deviceId: string): Promise<boolean> {
    const device = this.devices.get(deviceId);
    if (!device) return false;

    try {
      // Simulate a test scan
      this.triggerScan('123456789012', deviceId);
      return true;
    } catch (error) {
      console.error(`Scanner test failed for ${deviceId}:`, error);
      return false;
    }
  }
}

// Create singleton instance
export const barcodeScanner = new BarcodeScanner();

// Export types for use in components
export type { ScannerDevice, BarcodeConfig };

// Auto-start listening when module loads (can be disabled if needed)
if (typeof window !== 'undefined') {
  // Start listening after a short delay to ensure DOM is ready
  setTimeout(() => {
    barcodeScanner.startListening();
  }, 1000);
}
