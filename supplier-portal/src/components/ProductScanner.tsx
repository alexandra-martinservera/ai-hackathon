import { useState } from 'react';
import BarcodeScanner from './BarcodeScanner';
import ProductCard from './ProductCard';
import { fetchProductByGTIN } from '../services/dabasApi';
import type { DabasProduct } from '../types/product';
import { useArticle } from '../ArticleContext';

export default function ProductScanner() {
  const { updateDraft } = useArticle();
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

  const useProductData = () => {
    if (!product) {
      console.log('No product data available');
      return;
    }

    console.log('Using product data:', product);

    // Map Dabas product data to article draft fields
    const draftUpdates: any = {
      leverantorsArtikelnummer: product.gtin,
      artikelnamn: product.name,
      beskrivning: product.description || '',
      bildUrl: product.imageUrl,
      forpackningsstorlek: product.netContent,
    };

    // Set category if available (e.g., "10460" for Kaffe)
    if (product.category) {
      draftUpdates.category = product.category;
      draftUpdates.categoryDisplayName = 'Kaffe';
    }

    console.log('Updating draft with:', draftUpdates);
    updateDraft(draftUpdates);

    // Close the product view after using data
    setProduct(null);
  };

  return (
    <div className="space-y-4">
      {!isScanning && !loading && !product && (
        <div className="rounded-[24px] bg-[#f8f4ea] p-8 text-center">
          <button
            onClick={startNewScan}
            className="rounded-full bg-[#234536] px-8 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#f5f1e8] shadow-sm transition-all hover:bg-[#2d5843] hover:shadow-md"
          >
            Starta skanning
          </button>
        </div>
      )}

      {isScanning && (
        <div className="space-y-4">
          <div className="overflow-hidden rounded-[24px] bg-[#fffdf8]">
            <BarcodeScanner
              onScanSuccess={handleScanSuccess}
              onScanError={handleScanError}
              isActive={isScanning}
            />
          </div>
          <div className="text-center">
            <button
              onClick={() => setIsScanning(false)}
              className="text-sm font-medium text-[#5d6f5a] transition-colors hover:text-[#234536]"
            >
              Avbryt
            </button>
          </div>
        </div>
      )}

      {loading && (
        <div className="rounded-[24px] bg-[#f8f4ea] py-12 text-center">
          <div className="mx-auto inline-block h-12 w-12 animate-spin rounded-full border-4 border-[#234536] border-t-transparent"></div>
          <p className="mt-4 text-sm text-[#5d6f5a]">Hämtar produktinformation...</p>
        </div>
      )}

      {error && (
        <div className="rounded-[20px] border border-[#e8b4b8] bg-[#fef5f5] p-5">
          <p className="text-sm leading-6 text-[#8b3a3e]">{error}</p>
          <button
            onClick={startNewScan}
            className="mt-3 text-sm font-medium text-[#c7454d] transition-colors hover:text-[#8b3a3e]"
          >
            Försök igen
          </button>
        </div>
      )}

      {product && (
        <div className="space-y-4">
          <ProductCard product={product} />
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              onClick={useProductData}
              className="rounded-full bg-[#234536] px-6 py-2.5 text-sm font-semibold uppercase tracking-[0.16em] text-[#f5f1e8] shadow-sm transition-all hover:bg-[#2d5843] hover:shadow-md"
            >
              Använd produktdata
            </button>
            <button
              onClick={startNewScan}
              className="rounded-full border border-[#234536] bg-transparent px-6 py-2.5 text-sm font-semibold uppercase tracking-[0.16em] text-[#234536] shadow-sm transition-all hover:bg-[#234536]/5"
            >
              Skanna nästa
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
