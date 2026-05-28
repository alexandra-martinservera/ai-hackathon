import { useArticle } from '../ArticleContext';
import type { ArticleDraft } from '../types';

interface FieldConfig {
  key: keyof ArticleDraft;
  required: boolean;
  conditional?: (draft: ArticleDraft) => boolean;
}

export function FormProgress() {
  const { draft } = useArticle();

  // Define all form fields with their requirements
  const fields: FieldConfig[] = [
    { key: 'leverantorsArtikelnummer', required: true },
    { key: 'artikelnamn', required: true },
    { key: 'beskrivning', required: true },
    { key: 'enhet', required: true },
    { 
      key: 'lagerstatus', 
      required: true,
      conditional: (d) => d.category === 'mejeri' || d.category === 'frukt-gront'
    },
    { 
      key: 'allergiinformation', 
      required: true,
      conditional: (d) => d.category === 'mejeri' || d.category === 'bageri'
    },
    { 
      key: 'ursprungsland', 
      required: true,
      conditional: (d) => d.category === 'kott-chark' || d.category === 'frukt-gront'
    },
    { key: 'bildUrl', required: false },
    { key: 'ingredienser', required: false },
  ];

  // Filter fields based on current category
  const relevantFields = fields.filter(field => {
    if (field.conditional) {
      return field.conditional(draft);
    }
    return true;
  });

  // Count filled fields
  const filledCount = relevantFields.filter(field => {
    const value = draft[field.key];
    if (value === undefined || value === null) return false;
    if (typeof value === 'string') return value.trim().length > 0;
    if (typeof value === 'number') return true;
    return false;
  }).length;

  const totalCount = relevantFields.length;

  // Required fields only
  const requiredFields = relevantFields.filter(f => f.required);
  const filledRequiredCount = requiredFields.filter(field => {
    const value = draft[field.key];
    if (value === undefined || value === null) return false;
    if (typeof value === 'string') return value.trim().length > 0;
    if (typeof value === 'number') return true;
    return false;
  }).length;

  // Calculate percentage based on required fields only
  const percentage = requiredFields.length > 0 
    ? Math.round((filledRequiredCount / requiredFields.length) * 100) 
    : 0;

  const isComplete = filledRequiredCount === requiredFields.length;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#d9d1c0] bg-[#fffdf8]/95 backdrop-blur-sm shadow-[0_-4px_24px_-8px_rgba(36,49,38,0.15)]">
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Progress info */}
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#234536] to-[#2d5743] shadow-sm">
              <span className="text-sm font-bold text-white">{percentage}%</span>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#5f765f]">
                Formulärframsteg
              </p>
              <p className="text-xs text-[#61705d]">
                {isComplete ? (
                  <span className="font-medium text-[#234536]">✓ Alla obligatoriska fält ifyllda</span>
                ) : (
                  <>
                    {filledRequiredCount} av {requiredFields.length} obligatoriska
                    {totalCount > requiredFields.length && (
                      <span className="text-[#8a9389]"> • {filledCount}/{totalCount} totalt</span>
                    )}
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="relative h-1.5 flex-1 max-w-md overflow-hidden rounded-full bg-[#d9d1c0]/40">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#234536] to-[#2d5743] transition-all duration-500 ease-out"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
