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
        <div className="space-y-6 p-6">

          <div className="grid gap-4 sm:grid-cols-3">
            {/* Scanner - Active */}
            <button
              onClick={startNewScan}
              className="group relative overflow-hidden rounded-2xl border-2 border-[#234536] bg-gradient-to-br from-[#f8f4ea] to-[#fffdf8] p-6 text-center transition-all hover:shadow-lg hover:scale-[1.02]"
            >
              <div className="mb-4 flex justify-center">
                <div className="rounded-full bg-[#234536] p-4 transition-transform group-hover:scale-110">
                  <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
                  </svg>
                </div>
              </div>
              <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#234536]">
                Skanna streckkod
              </h4>
              <p className="text-xs leading-relaxed text-[#5d6f5a]">
                Läs av GTIN med kamera och hämta produktdata automatiskt
              </p>
            </button>

            {/* Image Upload - Coming Soon */}
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#d9d1c0] bg-gradient-to-br from-[#f8f4ea] to-[#fffdf8] p-6 text-center opacity-60">
              <div className="absolute right-2 top-2">
                <span className="rounded-full bg-[#8a9389] px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-white">
                  Kommer snart
                </span>
              </div>
              <div className="mb-4 flex justify-center">
                <div className="rounded-full bg-[#d9d1c0] p-4">
                  <svg className="h-8 w-8 text-[#5f765f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#5f765f]">
                Ladda upp bild
              </h4>
              <p className="text-xs leading-relaxed text-[#70816f]">
                Fotografera produkten och låt AI extrahera information
              </p>
            </div>

            {/* Text Description - Coming Soon */}
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#d9d1c0] bg-gradient-to-br from-[#f8f4ea] to-[#fffdf8] p-6 text-center opacity-60">
              <div className="absolute right-2 top-2">
                <span className="rounded-full bg-[#8a9389] px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-white">
                  Kommer snart
                </span>
              </div>
              <div className="mb-4 flex justify-center">
                <div className="rounded-full bg-[#d9d1c0] p-4">
                  <svg className="h-8 w-8 text-[#5f765f]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
              </div>
              <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#5f765f]">
                Beskriv produkten
              </h4>
              <p className="text-xs leading-relaxed text-[#70816f]">
                Skriv en text så genererar AI artikeldata
              </p>
            </div>
          </div>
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
