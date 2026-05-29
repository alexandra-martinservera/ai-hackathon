import type { DabasProduct } from '../types/product';

interface ProductCardProps {
  product: DabasProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[#d9d1c0] bg-[#fffdf8] shadow-[0_12px_32px_-24px_rgba(36,49,38,0.4)]">
      {product.imageUrl && (
        <div className="border-b border-[#e4dccb] bg-[#f8f4ea] p-6">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="mx-auto h-48 w-full max-w-sm rounded-[16px] object-contain"
          />
        </div>
      )}
      
      <div className="space-y-4 p-6">
        <div>
          {product.brand && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5f765f]">
              {product.brand}
            </p>
          )}
          <h3 className="mt-2 text-xl text-[#213126]">{product.name}</h3>
        </div>

        {product.description && (
          <p className="text-sm leading-6 text-[#5d6f5a]">{product.description}</p>
        )}

        <div className="space-y-2.5 rounded-[16px] border border-[#e4dccb] bg-[#f8f4ea] p-4">
          <div className="flex items-start justify-between gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6f806d]">GTIN</span>
            <span className="font-mono text-sm text-[#213126]">{product.gtin}</span>
          </div>
          
          {product.manufacturer && (
            <div className="flex items-start justify-between gap-3 border-t border-[#e4dccb] pt-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6f806d]">Tillverkare</span>
              <span className="text-right text-sm text-[#213126]">{product.manufacturer}</span>
            </div>
          )}
          
          {product.category && (
            <div className="flex items-start justify-between gap-3 border-t border-[#e4dccb] pt-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6f806d]">Kategori</span>
              <span className="text-right text-sm text-[#213126]">{product.category}</span>
            </div>
          )}
          
          {product.netContent && (
            <div className="flex items-start justify-between gap-3 border-t border-[#e4dccb] pt-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6f806d]">Nettovikt</span>
              <span className="text-sm text-[#213126]">{product.netContent}</span>
            </div>
          )}
        </div>

        <div className="rounded-[16px] border border-[#c8dac5] bg-[#f0f6ef] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5f765f]">
            Kommer fyllas i automatiskt
          </p>
          <ul className="mt-2 space-y-1 text-sm text-[#5d6f5a]">
            <li>• Leverantörens artikelnummer (GTIN)</li>
            <li>• Artikelnamn</li>
            <li>• Beskrivning</li>
            {product.imageUrl && <li>• Produktbild</li>}
            {product.netContent && <li>• Förpackningsstorlek</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}
