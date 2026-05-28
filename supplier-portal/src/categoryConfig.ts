import type { CategoryRequirements, ArticleCategory } from './types';

export const CATEGORIES: CategoryRequirements[] = [
  {
    category: 'livsmedel',
    label: 'Livsmedel (Allmänt)',
    requiredFields: ['leverantorsArtikelnummer', 'artikelnamn', 'beskrivning', 'pris', 'enhet'],
    description: 'Grundläggande livsmedelsartikel'
  },
  {
    category: 'mejeri',
    label: 'Mejeri',
    requiredFields: ['leverantorsArtikelnummer', 'artikelnamn', 'beskrivning', 'pris', 'enhet', 'lagerstatus', 'allergiinformation'],
    description: 'Mejeriprodukter (mjölk, ost, yoghurt, etc.)'
  },
  {
    category: 'kott-chark',
    label: 'Kött & Chark',
    requiredFields: ['leverantorsArtikelnummer', 'artikelnamn', 'beskrivning', 'pris', 'enhet', 'ursprungsland'],
    description: 'Kött, charkuterier och styckningsdetaljer'
  },
  {
    category: 'frukt-gront',
    label: 'Frukt & Grönt',
    requiredFields: ['leverantorsArtikelnummer', 'artikelnamn', 'beskrivning', 'pris', 'enhet', 'ursprungsland', 'lagerstatus'],
    description: 'Färska frukter och grönsaker'
  },
  {
    category: 'bageri',
    label: 'Bageri',
    requiredFields: ['leverantorsArtikelnummer', 'artikelnamn', 'beskrivning', 'pris', 'enhet', 'allergiinformation'],
    description: 'Bröd, bakverk och konditorivaror'
  }
];

export function getCategoryRequirements(category: ArticleCategory): CategoryRequirements {
  return CATEGORIES.find(c => c.category === category)!;
}
