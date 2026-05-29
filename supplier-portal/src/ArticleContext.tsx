import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { ArticleDraft, PublishStatus, QualityIssue } from './types';

interface ArticleContextType {
  draft: ArticleDraft;
  updateDraft: (updates: Partial<ArticleDraft>) => void;
  publishStatus: PublishStatus;
  resetDraft: () => void;
}

const ArticleContext = createContext<ArticleContextType | undefined>(undefined);

const INITIAL_DRAFT: ArticleDraft = {
  leverantorsArtikelnummer: '',
  artikelnamn: '',
  beskrivning: '',
};

export function ArticleProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<ArticleDraft>(INITIAL_DRAFT);

  const updateDraft = (updates: Partial<ArticleDraft>) => {
    console.log('ArticleContext: updateDraft called with:', updates);
    setDraft(prev => {
      const newDraft = { ...prev, ...updates };
      console.log('ArticleContext: new draft state:', newDraft);
      return newDraft;
    });
  };

  const resetDraft = () => {
    setDraft(INITIAL_DRAFT);
  };

  // Calculate publish status
  const publishStatus = calculatePublishStatus(draft);

  return (
    <ArticleContext.Provider value={{ draft, updateDraft, publishStatus, resetDraft }}>
      {children}
    </ArticleContext.Provider>
  );
}

export function useArticle() {
  const context = useContext(ArticleContext);
  if (!context) {
    throw new Error('useArticle must be used within ArticleProvider');
  }
  return context;
}

function calculatePublishStatus(draft: ArticleDraft): PublishStatus {
  const missingFields: string[] = [];
  const qualityIssues: QualityIssue[] = [];

  // Base required fields
  if (!draft.leverantorsArtikelnummer.trim()) {
    missingFields.push('Leverantörens artikelnummer');
  }
  if (!draft.artikelnamn.trim()) {
    missingFields.push('Artikelnamn');
  }
  if (!draft.beskrivning.trim()) {
    missingFields.push('Beskrivning');
  }

  // Category-specific requirements - simplified for XML categories
  if (draft.category) {
    // Basic required fields for all categories
    const baseRequiredFields = ['enhet'];
    
    baseRequiredFields.forEach(field => {
      const value = draft[field as keyof ArticleDraft];
      if (value === undefined || value === null || (typeof value === 'string' && !value.trim())) {
        const label = getFieldLabel(field);
        if (!missingFields.includes(label)) {
          missingFields.push(label);
        }
      }
    });
  }

  // Quality checks
  if (draft.beskrivning && draft.beskrivning.length < 20) {
    qualityIssues.push({
      type: 'error',
      field: 'beskrivning',
      message: 'Beskrivningen måste vara minst 20 tecken för att ge kunder tillräcklig information'
    });
  }

  if (draft.artikelnamn && draft.artikelnamn.length < 3) {
    qualityIssues.push({
      type: 'error',
      field: 'artikelnamn',
      message: 'Artikelnamnet är för kort'
    });
  }

  if (draft.beskrivning && draft.beskrivning.length > 500) {
    qualityIssues.push({
      type: 'warning',
      field: 'beskrivning',
      message: 'Beskrivningen är mycket lång. Överväg att korta ner för bättre läsbarhet.'
    });
  }

  if (draft.pris && draft.pris <= 0) {
    qualityIssues.push({
      type: 'error',
      field: 'pris',
      message: 'Priset måste vara större än 0'
    });
  }

  const blockingIssues = qualityIssues.filter(i => i.type === 'error');
  const isReady = missingFields.length === 0 && blockingIssues.length === 0 && !!draft.category;

  return {
    isReady,
    missingFields,
    qualityIssues
  };
}

function getFieldLabel(field: string): string {
  const labels: Record<string, string> = {
    leverantorsArtikelnummer: 'Leverantörens artikelnummer',
    artikelnamn: 'Artikelnamn',
    beskrivning: 'Beskrivning',
    pris: 'Pris',
    enhet: 'Enhet',
    lagerstatus: 'Lagerstatus',
    allergiinformation: 'Allergiinformation',
    ursprungsland: 'Ursprungsland',
  };
  return labels[field] || field;
}
