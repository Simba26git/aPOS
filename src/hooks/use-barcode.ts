import { useEffect, useRef } from 'react';
import { barcodeScanner } from '@/lib/barcode-scanner';

interface UseBarcodeOptions {
  enabled?: boolean;
  onScan?: (barcode: string, deviceId?: string) => void;
  onError?: (error: Error) => void;
  autoStart?: boolean;
}

export function useBarcode({
  enabled = true,
  onScan,
  onError,
  autoStart = true
}: UseBarcodeOptions = {}) {
  const onScanRef = useRef(onScan);
  const onErrorRef = useRef(onError);

  // Update refs when callbacks change
  useEffect(() => {
    onScanRef.current = onScan;
    onErrorRef.current = onError;
  });

  useEffect(() => {
    if (!enabled) return;

    // Set up scan listener
    const unsubscribe = barcodeScanner.onScan((barcode, deviceId) => {
      try {
        onScanRef.current?.(barcode, deviceId);
      } catch (error) {
        onErrorRef.current?.(error as Error);
      }
    });

    // Auto-start listening if requested
    if (autoStart) {
      barcodeScanner.startListening();
    }

    return () => {
      unsubscribe();
    };
  }, [enabled, autoStart]);

  return {
    startListening: () => barcodeScanner.startListening(),
    stopListening: () => barcodeScanner.stopListening(),
    triggerScan: (barcode: string, deviceId?: string) => 
      barcodeScanner.triggerScan(barcode, deviceId),
    getDevices: () => barcodeScanner.getDevices(),
    getConnectedDevices: () => barcodeScanner.getConnectedDevices()
  };
}

export default useBarcode;
