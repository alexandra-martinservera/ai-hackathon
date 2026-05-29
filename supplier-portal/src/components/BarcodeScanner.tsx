import { useEffect, useRef } from 'react';
import { Html5Qrcode, Html5QrcodeSupportedFormats } from 'html5-qrcode';

interface BarcodeScannerProps {
  onScanSuccess: (decodedText: string) => void;
  onScanError?: (error: string) => void;
  isActive: boolean;
}

export default function BarcodeScanner({ 
  onScanSuccess, 
  onScanError,
  isActive 
}: BarcodeScannerProps) {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const isScanning = useRef(false);
  const isStopping = useRef(false);
  const hasScanned = useRef(false);

  useEffect(() => {
    if (!isActive) {
      stopScanner();
      return;
    }

    // Reset scan flag when starting new scan
    hasScanned.current = false;

    const startScanner = async () => {
      if (isScanning.current || isStopping.current) return;

      try {
        const scanner = new Html5Qrcode('reader', {
          formatsToSupport: [
            Html5QrcodeSupportedFormats.EAN_13,
            Html5QrcodeSupportedFormats.EAN_8,
            Html5QrcodeSupportedFormats.UPC_A,
            Html5QrcodeSupportedFormats.UPC_E,
            Html5QrcodeSupportedFormats.CODE_128,
            Html5QrcodeSupportedFormats.QR_CODE,
          ],
        });

        scannerRef.current = scanner;

        await scanner.start(
          { facingMode: 'environment' }, // Use back camera
          {
            fps: 10,
            qrbox: { width: 300, height: 200 },
          },
          async (decodedText: string) => {
            // Prevent multiple scans
            if (hasScanned.current) {
              return;
            }
            hasScanned.current = true;
            
            // Stop scanner first to prevent multiple scans
            await stopScanner();
            // Then trigger callback
            onScanSuccess(decodedText);
          },
          (errorMessage: string) => {
            // Ignore frequent scan errors
            if (onScanError && !errorMessage.includes('NotFoundException')) {
              onScanError(errorMessage);
            }
          }
        );

        isScanning.current = true;
      } catch (error) {
        console.error('Error starting scanner:', error);
        isScanning.current = false;
        isStopping.current = false;
        if (onScanError) {
          onScanError('Failed to start camera. Please check permissions.');
        }
      }
    };

    startScanner();

    return () => {
      stopScanner();
    };
  }, [isActive, onScanSuccess, onScanError]);

  const stopScanner = async () => {
    if (scannerRef.current && isScanning.current && !isStopping.current) {
      isStopping.current = true;
      try {
        await scannerRef.current.stop();
        scannerRef.current.clear();
      } catch (error) {
        console.error('Error stopping scanner:', error);
      } finally {
        isScanning.current = false;
        isStopping.current = false;
        hasScanned.current = false;
      }
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div id="reader" className="rounded-lg overflow-hidden shadow-lg"></div>
    </div>
  );
}
