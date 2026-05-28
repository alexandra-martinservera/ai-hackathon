export interface DabasProduct {
  gtin: string;
  name: string;
  description?: string;
  brand?: string;
  manufacturer?: string;
  imageUrl?: string;
  category?: string;
  netContent?: string;
}

export interface ScanResult {
  gtin: string;
  product?: DabasProduct;
  error?: string;
}
