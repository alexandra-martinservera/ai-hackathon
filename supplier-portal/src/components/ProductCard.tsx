import type { DabasProduct } from '../types/product';

interface ProductCardProps {
  product: DabasProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
      {product.imageUrl && (
        <div className="mb-4">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-48 object-contain rounded"
          />
        </div>
      )}
      
      <div className="space-y-3">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
          {product.brand && (
            <p className="text-sm text-gray-600 mt-1">Brand: {product.brand}</p>
          )}
        </div>

        {product.description && (
          <p className="text-gray-700">{product.description}</p>
        )}

        <div className="pt-4 border-t border-gray-200 space-y-2">
          <div className="flex justify-between">
            <span className="text-sm font-medium text-gray-600">GTIN:</span>
            <span className="text-sm text-gray-900 font-mono">{product.gtin}</span>
          </div>
          
          {product.manufacturer && (
            <div className="flex justify-between">
              <span className="text-sm font-medium text-gray-600">Manufacturer:</span>
              <span className="text-sm text-gray-900">{product.manufacturer}</span>
            </div>
          )}
          
          {product.category && (
            <div className="flex justify-between">
              <span className="text-sm font-medium text-gray-600">Category:</span>
              <span className="text-sm text-gray-900">{product.category}</span>
            </div>
          )}
          
          {product.netContent && (
            <div className="flex justify-between">
              <span className="text-sm font-medium text-gray-600">Net Content:</span>
              <span className="text-sm text-gray-900">{product.netContent}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
