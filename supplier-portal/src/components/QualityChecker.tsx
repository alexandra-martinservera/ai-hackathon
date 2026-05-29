import { useArticle } from '../ArticleContext';

export function QualityChecker() {
  const { publishStatus } = useArticle();
  const { qualityIssues, missingFields } = publishStatus;

  const errors = qualityIssues.filter((i) => i.type === 'error');
  const warnings = qualityIssues.filter((i) => i.type === 'warning');

  if (errors.length === 0 && warnings.length === 0 && missingFields.length === 0) {
    return null;
  }

  return (
    <div className="ms-card">
      <p className="ms-card-kicker">Steg 3</p>
      <h2 className="ms-card-title mb-5 text-[30px]">Kvalitetskontroll</h2>

      {missingFields.length > 0 && (
        <div className="mb-4 rounded-[20px] border border-[#ebc8c4] bg-[#fff2ef] p-4">
          <div className="flex items-start gap-2">
            <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#b2463f]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <div className="flex-1">
              <div className="mb-2 text-sm font-semibold text-[#7b2f2a]">
                Obligatoriska fält saknas ({missingFields.length})
              </div>
              <ul className="space-y-1 text-sm text-[#9a433e]">
                {missingFields.map((field, idx) => (
                  <li key={idx}>• {field}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {errors.length > 0 && (
        <div className="mb-4 rounded-[20px] border border-[#ebc8c4] bg-[#fff8f6] p-4">
          <div className="flex items-start gap-2">
            <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#b2463f]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <div className="flex-1">
              <div className="mb-2 text-sm font-semibold text-[#7b2f2a]">Blockerande fel ({errors.length})</div>
              <ul className="space-y-2 text-sm text-[#8f4640]">
                {errors.map((issue, idx) => (
                  <li key={idx}>
                    <span className="font-medium">{getFieldLabel(issue.field)}:</span> {issue.message}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {warnings.length > 0 && (
        <div className="rounded-[20px] border border-[#e9dbaf] bg-[#fff8e7] p-4">
          <div className="flex items-start gap-2">
            <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#a67617]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <div className="flex-1">
              <div className="mb-2 text-sm font-semibold text-[#7f5a10]">Förbättringsförslag ({warnings.length})</div>
              <ul className="space-y-2 text-sm text-[#886922]">
                {warnings.map((issue, idx) => (
                  <li key={idx}>
                    <span className="font-medium">{getFieldLabel(issue.field)}:</span> {issue.message}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function getFieldLabel(field: string): string {
  const labels: Record<string, string> = {
    beskrivning: 'Beskrivning',
    artikelnamn: 'Artikelnamn',
    pris: 'Pris',
  };
  return labels[field] || field;
}
