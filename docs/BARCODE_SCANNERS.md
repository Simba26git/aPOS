# Barcode Scanner Integration

This POS system supports comprehensive barcode scanner integration with multiple device types and automatic detection capabilities.

## Supported Scanner Types

### 1. Keyboard Wedge Scanners
- **Description**: Most common type that emulates keyboard input
- **Brands**: Honeywell, Symbol/Zebra, Datalogic, Code Corp
- **Configuration**: Automatic detection based on rapid key sequences ending with Enter
- **Setup**: Simply plug in and scan - no additional setup required

### 2. USB HID Scanners
- **Description**: Direct USB communication via HID protocol
- **Brands**: Honeywell Voyager, Symbol LS2208, Datalogic QuickScan
- **Configuration**: Requires WebHID API support (Chrome, Edge)
- **Setup**: Connect USB scanner and grant permissions when prompted

### 3. Serial/RS232 Scanners
- **Description**: Traditional serial communication
- **Brands**: Older Motorola/Symbol scanners, industrial scanners
- **Configuration**: STX/ETX protocol with configurable prefix/suffix
- **Setup**: Requires Web Serial API support and proper cable/adapter

### 4. Bluetooth Scanners
- **Description**: Wireless Bluetooth connectivity
- **Brands**: Honeywell Granit, Symbol CS4070, Socket Mobile
- **Configuration**: Pairs as keyboard or custom profile
- **Setup**: Pair device in system settings, then enable in POS

### 5. Camera-Based Scanners
- **Description**: Uses device camera with barcode detection libraries
- **Technology**: QuaggaJS, ZXing, or similar libraries
- **Configuration**: Configurable camera quality and detection algorithms
- **Setup**: Grant camera permissions when prompted

## Supported Barcode Formats

- UPC-A/UPC-E (Universal Product Code)
- EAN-8/EAN-13 (European Article Number)
- Code 39
- Code 128
- ITF (Interleaved 2 of 5)
- Codabar
- QR Codes (with camera scanners)
- Data Matrix (with camera scanners)

## Configuration

### Admin Panel Configuration
1. Navigate to **Admin → Settings → Scanners**
2. View all detected/configured scanner devices
3. Enable/disable specific scanners
4. Test scanner functionality
5. Add custom scanner configurations

### Scanner Settings
- **Minimum Length**: Minimum barcode length (default: 4)
- **Maximum Length**: Maximum barcode length (default: 128)
- **Timeout**: Time between characters for detection (default: 100ms)
- **Prefix/Suffix**: Scanner-specific start/end characters
- **Character Filtering**: Allowed character patterns

## Usage

### POS Screen
- Scanners automatically work when the POS screen is active
- Scanned products are automatically added to cart
- Audio/visual feedback on successful scans
- Error notifications for unknown barcodes

### Inventory Management
- Scan barcodes to quickly find products in inventory
- Scan button activates scanner for search
- Automatic product lookup and highlighting

### Product Management
- Scan existing products to edit details
- Generate barcodes for new products
- Verify barcode uniqueness

## Programming Integration

### Using the Barcode Hook
```typescript
import { useBarcode } from '@/hooks/use-barcode';

function MyComponent() {
  const { startListening, stopListening } = useBarcode({
    onScan: (barcode, deviceId) => {
      console.log(`Scanned: ${barcode} from ${deviceId}`);
    },
    autoStart: true
  });

  return (
    <button onClick={startListening}>
      Start Scanning
    </button>
  );
}
```

### Direct Scanner Access
```typescript
import { barcodeScanner } from '@/lib/barcode-scanner';

// Listen for scans
const unsubscribe = barcodeScanner.onScan((barcode, deviceId) => {
  console.log('Barcode scanned:', barcode);
});

// Start/stop listening
barcodeScanner.startListening();
barcodeScanner.stopListening();

// Manual scan trigger (for testing)
barcodeScanner.triggerScan('123456789012', 'test-device');
```

## Device-Specific Setup

### Honeywell Scanners
1. Factory reset: Scan "Factory Defaults" barcode
2. Set to USB HID or Keyboard Wedge mode
3. Configure suffix to send Enter key
4. Test with configuration barcodes

### Symbol/Zebra Scanners
1. Use Symbol scanner utility for configuration
2. Set data format to include/exclude check digits
3. Configure preamble/postamble as needed
4. Set interface to USB HID

### Datalogic Scanners
1. Use Datalogic Aladdin configuration software
2. Set reading mode and sensitivity
3. Configure data editing and formatting
4. Test with sample barcodes

### Socket Mobile Scanners
1. Download Socket Mobile Companion app
2. Configure scanner settings via app
3. Set to keyboard emulation mode
4. Pair with device Bluetooth

## Troubleshooting

### Scanner Not Detected
- Check USB connection and drivers
- Verify scanner is in correct mode (HID/Wedge)
- Test scanner with notepad application
- Check browser compatibility for WebHID/Serial APIs

### Incorrect Barcode Reading
- Clean scanner lens and mirror
- Adjust scanning distance and angle
- Check ambient lighting conditions
- Verify barcode quality and print

### Multiple Character Input
- Reduce scanner timeout settings
- Check for electromagnetic interference
- Verify scanner configuration
- Test with different barcode types

### Bluetooth Connection Issues
- Re-pair the scanner device
- Check battery level
- Verify Bluetooth compatibility
- Clear browser Bluetooth cache

## Best Practices

1. **Regular Testing**: Test all scanners daily during opening procedures
2. **Backup Methods**: Always have manual input available as backup
3. **Clean Equipment**: Regularly clean scanner lenses and surfaces
4. **Battery Management**: Monitor wireless scanner battery levels
5. **Configuration Backup**: Save scanner configurations for easy restore
6. **Staff Training**: Train staff on proper scanning techniques

## Security Considerations

- Scanner input is validated against expected barcode patterns
- Malicious input is filtered and blocked
- Scanner permissions require user approval
- Network scanners should use encrypted connections
- Regular security updates for scanner firmware

## Performance Optimization

- Scanners auto-start listening only in POS context
- Background scanning is disabled in admin panels
- Timeout settings optimized for different scanner types
- Multiple device support without performance impact
- Efficient barcode validation and lookup algorithms
