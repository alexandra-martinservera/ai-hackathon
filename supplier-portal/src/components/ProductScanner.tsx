import { useState } from 'react';
import BarcodeScanner from './BarcodeScanner';
import ProductCard from './ProductCard';
import { fetchProductByGTIN } from '../services/dabasApi';
import type { DabasProduct } from '../types/product';

export default function ProductScanner() {
  const [isScanning, setIsScanning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState<DabasProduct | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleScanSuccess = async (gtin: string) => {
    console.log('Scanned GTIN:', gtin);
    setIsScanning(false);
    setLoading(true);
    setError(null);

    try {
      const productData = await fetchProductByGTIN(gtin);
      setProduct(productData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setError(`Could not fetch product information: ${errorMessage}. Check console for details.`);
      console.error('Full error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleScanError = (errorMessage: string) => {
    console.error('Scan error:', errorMessage);
  };

  const startNewScan = () => {
    setProduct(null);
    setError(null);
    setIsScanning(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Product Scanner
          </h1>
          <p className="text-gray-600">
            Scan a product barcode to view information from Dabas
          </p>
        </div>

        {!isScanning && !loading && !product && (
          <div className="text-center">
            <button
              onClick={startNewScan}
              className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition-colors"
            >
              Start Scanning
            </button>
          </div>
        )}

        {isScanning && (
          <div className="space-y-4">
            <BarcodeScanner
              onScanSuccess={handleScanSuccess}
              onScanError={handleScanError}
              isActive={isScanning}
            />
            <div className="text-center">
              <button
                onClick={() => setIsScanning(false)}
                className="text-gray-600 hover:text-gray-900 font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent"></div>
            <p className="mt-4 text-gray-600">Fetching product information...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">{error}</p>
            <button
              onClick={startNewScan}
              className="mt-3 text-red-600 hover:text-red-800 font-medium"
            >
              Try Again
            </button>
          </div>
        )}

        {product && (
          <div className="space-y-6">
            <ProductCard product={product} />
            <div className="text-center">
              <button
                onClick={startNewScan}
                className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition-colors"
              >
                Scan Another Product
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
