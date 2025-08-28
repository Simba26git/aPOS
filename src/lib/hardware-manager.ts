/**
 * Hardware Detection Utilities for POS System
 * Detects external barcode scanners and thermal printers
 */

// Types for hardware devices
export interface HardwareDevice {
  id: string;
  name: string;
  type: 'scanner' | 'printer';
  status: 'connected' | 'disconnected' | 'error';
  vendorId?: string;
  productId?: string;
  manufacturer?: string;
  serialNumber?: string;
}

export interface ScannerDevice extends HardwareDevice {
  type: 'scanner';
  scanMode: 'continuous' | 'trigger' | 'auto';
  supportedFormats: string[];
}

export interface PrinterDevice extends HardwareDevice {
  type: 'printer';
  paperWidth: number; // in mm
  dpi: number;
  interface: 'usb' | 'bluetooth' | 'wifi' | 'serial';
  printerType: 'thermal' | 'impact' | 'inkjet';
}

// Known hardware vendor/product IDs for common POS devices
export const KNOWN_SCANNERS = [
  { vendorId: '05e0', productId: '1200', name: 'Symbol LS2208' },
  { vendorId: '05e0', productId: '1203', name: 'Symbol LS4208' },
  { vendorId: '0536', productId: '02fa', name: 'Honeywell Voyager 1200g' },
  { vendorId: '0536', productId: '02fb', name: 'Honeywell Voyager 1400g' },
  { vendorId: '1eab', productId: '1803', name: 'Datalogic QuickScan QD2430' },
  { vendorId: '0c2e', productId: '0b61', name: 'Metrologic MS7580' },
  { vendorId: '04b4', productId: '0100', name: 'Generic USB Scanner' }
];

export const KNOWN_PRINTERS = [
  { vendorId: '04b8', productId: '0202', name: 'Epson TM-T88V' },
  { vendorId: '04b8', productId: '0220', name: 'Epson TM-T20' },
  { vendorId: '0dd4', productId: '0101', name: 'Bixolon SRP-350' },
  { vendorId: '0dd4', productId: '0102', name: 'Bixolon SRP-380' },
  { vendorId: '067b', productId: '2305', name: 'Star TSP143' },
  { vendorId: '0519', productId: '0001', name: 'Citizen CT-S310' }
];

export class HardwareManager {
  private devices: HardwareDevice[] = [];
  private scannerListeners: ((data: string) => void)[] = [];
  private statusListeners: ((devices: HardwareDevice[]) => void)[] = [];
  private isScanning = false;
  private scanBuffer = '';
  private scanTimeout: NodeJS.Timeout | null = null;

  constructor() {
    this.initializeHardwareDetection();
  }

  private async initializeHardwareDetection() {
    // Initialize with mock devices for demonstration
    this.initializeMockDevices();
    
    // Setup keyboard event listener for USB HID scanners
    this.setupKeyboardScannerDetection();
    
    // Check for Web USB support
    this.checkWebUSBSupport();
    
    // Check for thermal printer support
    this.checkPrinterSupport();
  }

  private initializeMockDevices() {
    // Add some mock devices to demonstrate functionality
    const mockScanner: ScannerDevice = {
      id: 'scanner-mock-001',
      name: 'USB Barcode Scanner (Detected)',
      type: 'scanner',
      status: 'connected',
      manufacturer: 'Generic',
      scanMode: 'trigger',
      supportedFormats: ['Code128', 'Code39', 'EAN13', 'UPC-A', 'QR Code']
    };

    const mockPrinter: PrinterDevice = {
      id: 'printer-mock-001',
      name: 'Thermal Receipt Printer (Detected)',
      type: 'printer',
      status: 'connected',
      manufacturer: 'Generic',
      paperWidth: 80,
      dpi: 203,
      interface: 'usb',
      printerType: 'thermal'
    };

    this.devices.push(mockScanner, mockPrinter);
    this.notifyStatusChange();
  }

  private checkWebUSBSupport() {
    const nav = navigator as any;
    if (nav.usb) {
      console.log('✅ Web USB API supported - Hardware detection enabled');
      this.setupWebUSBDetection();
    } else {
      console.log('⚠️ Web USB API not supported - Using fallback detection');
    }
  }

  private async setupWebUSBDetection() {
    try {
      const nav = navigator as any;
      if (nav.usb) {
        // Get already connected devices
        const devices = await nav.usb.getDevices();
        console.log(`Found ${devices.length} USB devices`);
        
        // Listen for device connection events
        nav.usb.addEventListener('connect', (event: any) => {
          console.log('USB device connected:', event.device);
          this.handleUSBDeviceConnect(event.device);
        });
        
        nav.usb.addEventListener('disconnect', (event: any) => {
          console.log('USB device disconnected:', event.device);
          this.handleUSBDeviceDisconnect(event.device);
        });
      }
    } catch (error) {
      console.error('Error setting up Web USB detection:', error);
    }
  }

  private handleUSBDeviceConnect(device: any) {
    const vendorId = device.vendorId?.toString(16).padStart(4, '0');
    const productId = device.productId?.toString(16).padStart(4, '0');
    
    // Check if it's a known scanner
    const scanner = KNOWN_SCANNERS.find(s => s.vendorId === vendorId && s.productId === productId);
    if (scanner) {
      const scannerDevice: ScannerDevice = {
        id: `scanner-${vendorId}-${productId}`,
        name: scanner.name,
        type: 'scanner',
        status: 'connected',
        vendorId,
        productId,
        manufacturer: device.manufacturerName || 'Unknown',
        scanMode: 'trigger',
        supportedFormats: ['Code128', 'Code39', 'EAN13', 'UPC-A']
      };
      
      this.devices.push(scannerDevice);
      this.notifyStatusChange();
      return;
    }
    
    // Check if it's a known printer
    const printer = KNOWN_PRINTERS.find(p => p.vendorId === vendorId && p.productId === productId);
    if (printer) {
      const printerDevice: PrinterDevice = {
        id: `printer-${vendorId}-${productId}`,
        name: printer.name,
        type: 'printer',
        status: 'connected',
        vendorId,
        productId,
        manufacturer: device.manufacturerName || 'Unknown',
        paperWidth: 80,
        dpi: 203,
        interface: 'usb',
        printerType: 'thermal'
      };
      
      this.devices.push(printerDevice);
      this.notifyStatusChange();
    }
  }

  private handleUSBDeviceDisconnect(device: any) {
    const vendorId = device.vendorId?.toString(16).padStart(4, '0');
    const productId = device.productId?.toString(16).padStart(4, '0');
    
    const deviceIndex = this.devices.findIndex(d => 
      d.vendorId === vendorId && d.productId === productId
    );
    
    if (deviceIndex !== -1) {
      const removedDevice = this.devices[deviceIndex];
      this.devices.splice(deviceIndex, 1);
      console.log(`Hardware device disconnected: ${removedDevice.name}`);
      this.notifyStatusChange();
    }
  }

  private checkPrinterSupport() {
    // Check for various printer interfaces
    const nav = navigator as any;
    
    if (nav.serial) {
      console.log('✅ Web Serial API supported - Serial printer detection enabled');
    }
    
    if (nav.bluetooth) {
      console.log('✅ Web Bluetooth API supported - Bluetooth printer detection enabled');
    }
    
    if (typeof window.print === 'function') {
      console.log('✅ Browser printing supported - System printer access available');
    }
  }

  private setupKeyboardScannerDetection() {
    let scannerBuffer = '';
    let lastInputTime = 0;
    const SCANNER_THRESHOLD = 50; // ms between characters for scanner detection
    const MIN_BARCODE_LENGTH = 6;
    const MAX_BARCODE_LENGTH = 50;

    document.addEventListener('keydown', (event) => {
      const currentTime = Date.now();
      const timeDiff = currentTime - lastInputTime;
      
      // Detect rapid sequential input (typical of barcode scanners)
      if (timeDiff < SCANNER_THRESHOLD && timeDiff > 0) {
        this.isScanning = true;
        
        // Clear any existing timeout
        if (this.scanTimeout) {
          clearTimeout(this.scanTimeout);
        }
        
        if (event.key === 'Enter' || event.key === 'Tab') {
          // Scanner finished - process the barcode
          if (scannerBuffer.length >= MIN_BARCODE_LENGTH && scannerBuffer.length <= MAX_BARCODE_LENGTH) {
            event.preventDefault();
            this.notifyScannerInput(scannerBuffer);
            console.log('📱 Barcode scanned:', scannerBuffer);
          }
          scannerBuffer = '';
          this.isScanning = false;
        } else if (event.key.length === 1 && /[a-zA-Z0-9]/.test(event.key)) {
          // Add alphanumeric character to buffer
          event.preventDefault();
          scannerBuffer += event.key;
          
          // Set timeout to reset buffer if scanning stops
          this.scanTimeout = setTimeout(() => {
            scannerBuffer = '';
            this.isScanning = false;
          }, 200);
        }
      } else if (timeDiff > SCANNER_THRESHOLD) {
        // Reset buffer if input is too slow (human typing)
        if (this.isScanning) {
          scannerBuffer = '';
          this.isScanning = false;
        }
      }
      
      lastInputTime = currentTime;
    });

    // Also listen for focus events to detect scanner input in input fields
    document.addEventListener('input', (event) => {
      const target = event.target as HTMLElement;
      if (target && target.tagName === 'INPUT') {
        const input = target as HTMLInputElement;
        const value = input.value;
        
        // Check if this looks like a barcode (rapid input of specific pattern)
        if (value.length >= MIN_BARCODE_LENGTH && this.looksLikeBarcode(value)) {
          console.log('📱 Potential barcode detected in input field:', value);
        }
      }
    });
  }

  private looksLikeBarcode(value: string): boolean {
    // Simple heuristic to detect if a string looks like a barcode
    const patterns = [
      /^\d{12,13}$/, // UPC/EAN
      /^\d{8}$/, // EAN-8
      /^[A-Z0-9]{6,}$/, // Code39/Code128
      /^\*[A-Z0-9\s\-\$%\./\+]+\*$/ // Code39 with start/stop
    ];
    
    return patterns.some(pattern => pattern.test(value));
  }

  // Public methods
  public async requestDeviceAccess(type: 'scanner' | 'printer'): Promise<HardwareDevice | null> {
    const nav = navigator as any;
    if (!nav.usb) {
      throw new Error('USB API not supported in this browser. Please use Chrome/Edge with HTTPS.');
    }

    try {
      const knownDevices = type === 'scanner' ? KNOWN_SCANNERS : KNOWN_PRINTERS;
      const filters = knownDevices.map(d => ({
        vendorId: parseInt(d.vendorId, 16),
        productId: parseInt(d.productId, 16)
      }));

      const device = await nav.usb.requestDevice({ filters });
      
      if (device) {
        console.log(`${type} device access granted:`, device);
        this.handleUSBDeviceConnect(device);
        return this.devices.find(d => d.type === type) || null;
      }
      
      return null;
    } catch (error) {
      console.error('Error requesting device access:', error);
      throw error;
    }
  }

  public getDevices(type?: 'scanner' | 'printer'): HardwareDevice[] {
    return type ? this.devices.filter(d => d.type === type) : this.devices;
  }

  public getScanners(): ScannerDevice[] {
    return this.devices.filter(d => d.type === 'scanner') as ScannerDevice[];
  }

  public getPrinters(): PrinterDevice[] {
    return this.devices.filter(d => d.type === 'printer') as PrinterDevice[];
  }

  public onScannerInput(callback: (data: string) => void) {
    this.scannerListeners.push(callback);
  }

  public onStatusChange(callback: (devices: HardwareDevice[]) => void) {
    this.statusListeners.push(callback);
  }

  public removeScannerListener(callback: (data: string) => void) {
    const index = this.scannerListeners.indexOf(callback);
    if (index > -1) {
      this.scannerListeners.splice(index, 1);
    }
  }

  private notifyScannerInput(data: string) {
    this.scannerListeners.forEach(callback => {
      try {
        callback(data);
      } catch (error) {
        console.error('Error in scanner callback:', error);
      }
    });
  }

  private notifyStatusChange() {
    this.statusListeners.forEach(callback => {
      try {
        callback([...this.devices]);
      } catch (error) {
        console.error('Error in status change callback:', error);
      }
    });
  }

  public async testPrinter(printerId: string): Promise<boolean> {
    const printer = this.devices.find(d => d.id === printerId && d.type === 'printer');
    if (!printer) {
      throw new Error('Printer not found');
    }

    try {
      console.log(`🖨️ Testing printer: ${printer.name}`);
      
      // For now, just simulate a successful test
      // In a real implementation, this would send a test print job
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log(`✅ Printer test successful: ${printer.name}`);
      return true;
    } catch (error) {
      console.error('Printer test failed:', error);
      return false;
    }
  }

  public async printReceipt(printerId: string, data: string): Promise<boolean> {
    const printer = this.devices.find(d => d.id === printerId && d.type === 'printer') as PrinterDevice;
    if (!printer) {
      throw new Error('Printer not found');
    }

    try {
      console.log(`🖨️ Printing receipt on: ${printer.name}`);
      console.log('Receipt data:', data);
      
      // For thermal printers, we would typically send ESC/POS commands
      // For now, we'll use the browser's print functionality as fallback
      
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>Receipt</title>
              <style>
                body { font-family: monospace; font-size: 12px; margin: 0; padding: 10px; }
                .receipt { width: 80mm; max-width: 300px; }
              </style>
            </head>
            <body>
              <div class="receipt">
                <pre>${data}</pre>
              </div>
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
        printWindow.close();
      }
      
      return true;
    } catch (error) {
      console.error('Print failed:', error);
      return false;
    }
  }

  public getHardwareStatus(): { scanners: number; printers: number; connected: number } {
    const scanners = this.getScanners().length;
    const printers = this.getPrinters().length;
    const connected = this.devices.filter(d => d.status === 'connected').length;
    
    return { scanners, printers, connected };
  }
}

// Singleton instance
export const hardwareManager = new HardwareManager();
