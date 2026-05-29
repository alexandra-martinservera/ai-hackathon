import { useArticle } from '../ArticleContext';

interface PublishStatusProps {
  onPublishSuccess?: (articleName: string) => void;
}

export function PublishStatus({ onPublishSuccess }: PublishStatusProps) {
  const { publishStatus, draft, resetDraft } = useArticle();

  if (!draft.category) {
    return null;
  }

  const handlePublish = () => {
    if (publishStatus.isReady) {
      const articleName = draft.artikelnamn;
      if (onPublishSuccess) {
        onPublishSuccess(articleName);
      }
      // Reset the form after publishing
      resetDraft();
    }
  };

  return (
    <div className="ms-card border-[#cfd8cf] bg-[#f8fbf8]">
      <p className="ms-card-kicker">Steg 4</p>
      <h2 className="ms-card-title mb-4 text-[28px]">Publiceringsstatus</h2>

      <div className="mb-6">
        {publishStatus.isReady ? (
          <div className="flex items-center gap-3 rounded-[20px] border border-[#cfe0cf] bg-[#edf4ed] p-4">
            <svg className="h-6 w-6 flex-shrink-0 text-[#2d5a43]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <div>
              <div className="font-semibold text-[#1f3f2d]">Redo att publicera!</div>
              <div className="text-sm text-[#46614e]">Alla krav är uppfyllda</div>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3 rounded-[20px] border border-[#ddd4c3] bg-[#f6f1e7] p-4">
            <svg className="h-6 w-6 flex-shrink-0 text-[#8b8f84]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <div>
              <div className="font-semibold text-[#213126]">Ej publiceringsklar</div>
              <div className="text-sm text-[#5e6f5d]">
                {publishStatus.missingFields.length > 0 && `${publishStatus.missingFields.length} fält saknas. `}
                {publishStatus.qualityIssues.filter((i) => i.type === 'error').length > 0 &&
                  `${publishStatus.qualityIssues.filter((i) => i.type === 'error').length} fel måste åtgärdas.`}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <button onClick={handlePublish} disabled={!publishStatus.isReady} className="ms-button-primary w-full">
          {publishStatus.isReady ? 'Markera som publiceringsklar' : 'Komplettera artikeln'}
        </button>

        <div className="ms-muted-divider pt-4">
          <div className="space-y-2 text-xs text-[#647562]">
            <div className="flex justify-between">
              <span>Obligatoriska fält:</span>
              <span className="font-semibold text-[#314438]">
                {publishStatus.missingFields.length === 0 ? '✓ Klart' : `${publishStatus.missingFields.length} kvar`}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Kvalitetskontroll:</span>
              <span className="font-semibold text-[#314438]">
                {publishStatus.qualityIssues.filter((i) => i.type === 'error').length === 0
                  ? '✓ Godkänd'
                  : `${publishStatus.qualityIssues.filter((i) => i.type === 'error').length} fel`}
              </span>
            </div>
            {publishStatus.qualityIssues.filter((i) => i.type === 'warning').length > 0 && (
              <div className="flex justify-between text-[#8a6720]">
                <span>Förbättringar:</span>
                <span className="font-semibold">
                  {publishStatus.qualityIssues.filter((i) => i.type === 'warning').length} förslag
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
