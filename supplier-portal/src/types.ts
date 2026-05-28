export type ArticleCategory = string; // Any category from categories.xml

export interface CategoryRequirements {
  category: ArticleCategory;
  label: string;
  requiredFields: string[];
  description: string;
}

export interface ArticleField {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'select';
  required: boolean;
  options?: string[];
  placeholder?: string;
  hint?: string;
}

export interface QualityIssue {
  type: 'error' | 'warning';
  field: string;
  message: string;
}

export interface ArticleDraft {
  leverantorsArtikelnummer: string;
  category?: ArticleCategory;
  categoryDisplayName?: string; // Display name for the selected category
  artikelnamn: string;
  beskrivning: string;
  pris?: number;
  enhet?: string;
  lagerstatus?: string;
  bildUrl?: string;
  
  // Näringsvärden
  naringsvarden?: {
    energi?: string;
    protein?: string;
    fett?: string;
    kolhydrater?: string;
    salt?: string;
    fiber?: string;
  };
  
  // Allergi och ingredienser
  allergiinformation?: string;
  ingredienser?: string;
  
  // Ursprung och certifiering
  ursprungsland?: string;
  ekologisk?: boolean;
  
  // Förpackning
  forpackningsstorlek?: string;
  antalPerForpackning?: number;
  
  // Hållbarhet
  hallbarhetstid?: string;
  forvaringsinstruktion?: string;
  
  // Leverans
  minstaOrderkvantitet?: number;
  leveranstid?: string;
}

export interface PublishStatus {
  isReady: boolean;
  missingFields: string[];
  qualityIssues: QualityIssue[];
}
