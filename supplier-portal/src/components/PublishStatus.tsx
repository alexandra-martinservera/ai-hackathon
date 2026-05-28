import { useArticle } from '../ArticleContext';

export function PublishStatus() {
  const { publishStatus, draft } = useArticle();

  if (!draft.category) {
    return null;
  }

  const handlePublish = () => {
    if (publishStatus.isReady) {
      alert(`Artikeln "${draft.artikelnamn}" är nu publiceringsklar!\n\nLeverantörens artikelnummer: ${draft.leverantorsArtikelnummer}\n\nNästa steg skulle vara att skicka denna till e-handelsplattformen.`);
    }
  };

  return (
    <div className="sticky top-4 bg-white rounded-lg shadow-lg border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Publiceringsstatus</h2>
      
      <div className="mb-6">
        {publishStatus.isReady ? (
          <div className="flex items-center gap-3 p-4 bg-success-50 border border-success-200 rounded-lg">
            <svg className="w-6 h-6 text-success-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <div>
              <div className="font-semibold text-success-900">Redo att publicera!</div>
              <div className="text-sm text-success-700">Alla krav är uppfyllda</div>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3 p-4 bg-gray-50 border border-gray-200 rounded-lg">
            <svg className="w-6 h-6 text-gray-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <div>
              <div className="font-semibold text-gray-900">Ej publiceringsklar</div>
              <div className="text-sm text-gray-600">
                {publishStatus.missingFields.length > 0 && `${publishStatus.missingFields.length} fält saknas. `}
                {publishStatus.qualityIssues.filter(i => i.type === 'error').length > 0 && 
                  `${publishStatus.qualityIssues.filter(i => i.type === 'error').length} fel måste åtgärdas.`}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <button
          onClick={handlePublish}
          disabled={!publishStatus.isReady}
          className={`
            w-full py-3 px-4 rounded-lg font-semibold transition-all
            ${publishStatus.isReady
              ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-md hover:shadow-lg'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }
          `}
        >
          {publishStatus.isReady ? 'Markera som publiceringsklar' : 'Komplettera artikeln'}
        </button>

        <div className="pt-3 border-t border-gray-200">
          <div className="text-xs text-gray-500 space-y-1">
            <div className="flex justify-between">
              <span>Obligatoriska fält:</span>
              <span className="font-medium">
                {publishStatus.missingFields.length === 0 ? '✓ Klart' : `${publishStatus.missingFields.length} kvar`}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Kvalitetskontroll:</span>
              <span className="font-medium">
                {publishStatus.qualityIssues.filter(i => i.type === 'error').length === 0 
                  ? '✓ Godkänd' 
                  : `${publishStatus.qualityIssues.filter(i => i.type === 'error').length} fel`}
              </span>
            </div>
            {publishStatus.qualityIssues.filter(i => i.type === 'warning').length > 0 && (
              <div className="flex justify-between text-warning-600">
                <span>Förbättringar:</span>
                <span className="font-medium">
                  {publishStatus.qualityIssues.filter(i => i.type === 'warning').length} förslag
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
