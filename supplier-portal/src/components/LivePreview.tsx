import { useArticle } from '../ArticleContext';

export function LivePreview() {
  const { draft } = useArticle();

  if (!draft.category || !draft.artikelnamn) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Förhandsvisning</h2>
        <div className="text-center py-12 text-gray-400">
          <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          <p>Fyll i artikelnamn för att se förhandsvisning</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900">
          Förhandsvisning - martinservera.se
        </h2>
        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">Live preview</span>
      </div>
      
      <div className="border border-gray-200 rounded-lg bg-white overflow-hidden">
        {/* Martin & Servera style product page */}
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb mockup */}
          <div className="px-6 py-3 border-b border-gray-100 text-xs text-gray-500">
            Start / Sortiment / {draft.category} / {draft.artikelnamn}
          </div>

          <div className="grid md:grid-cols-2 gap-8 p-6">
            {/* Left: Product Image */}
            <div className="space-y-4">
              <div className="aspect-square bg-white border border-gray-200 rounded-lg flex items-center justify-center overflow-hidden relative">
                {draft.ekologisk && (
                  <div className="absolute top-4 right-4 bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    KRAV
                  </div>
                )}
                {draft.bildUrl ? (
                  <img 
                    src={draft.bildUrl} 
                    alt={draft.artikelnamn}
                    className="w-full h-full object-contain p-8"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="text-center p-8">
                    <svg className="w-32 h-32 mx-auto text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-sm text-gray-400 mt-4">Produktbild saknas</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Product Info */}
            <div className="space-y-5">
              {/* Article number */}
              <div className="text-sm text-gray-500">
                Art.nr: <span className="font-medium text-gray-700">{draft.leverantorsArtikelnummer}</span>
              </div>

              {/* Product name */}
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                  {draft.artikelnamn}
                </h1>
                {draft.forpackningsstorlek && (
                  <p className="text-gray-600 mt-1">{draft.forpackningsstorlek}</p>
                )}
              </div>

              {/* Stock status */}
              {draft.lagerstatus && (
                <div>
                  <span className={`
                    inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium
                    ${draft.lagerstatus === 'i-lager' 
                      ? 'bg-green-50 text-green-700 border border-green-200' 
                      : 'bg-yellow-50 text-yellow-700 border border-yellow-200'}
                  `}>
                    {draft.lagerstatus === 'i-lager' && (
                      <>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        I lager
                      </>
                    )}
                    {draft.lagerstatus === 'begransat' && (
                      <>
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        Begränsat antal
                      </>
                    )}
                    {draft.lagerstatus === 'restnoterad' && 'Restnoterad'}
                    {draft.lagerstatus === 'sasongsvara' && 'Säsongsvara'}
                  </span>
                </div>
              )}

              {/* Price box */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                {draft.pris ? (
                  <div className="space-y-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl md:text-4xl font-bold text-gray-900">
                        {draft.pris.toFixed(2)}
                      </span>
                      <span className="text-lg text-gray-600">SEK</span>
                      {draft.enhet && (
                        <span className="text-sm text-gray-500">/ {draft.enhet}</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">Pris exkl. moms</p>
                    {draft.antalPerForpackning && (
                      <p className="text-xs text-gray-600">
                        {draft.antalPerForpackning} {draft.enhet} per förpackning
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="text-gray-400">Pris saknas</div>
                )}
              </div>

              {/* Add to cart */}
              <div className="space-y-3">
                <div className="flex gap-3">
                  <input
                    type="number"
                    defaultValue="1"
                    min="1"
                    className="w-24 px-3 py-2 border border-gray-300 rounded-md text-center"
                  />
                  <button 
                    disabled={!draft.pris}
                    className={`
                      flex-1 py-3 px-6 rounded-md font-semibold text-base transition-all
                      ${draft.pris 
                        ? 'bg-green-600 text-white hover:bg-green-700 shadow-sm hover:shadow-md' 
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }
                    `}
                  >
                    Lägg i varukorg
                  </button>
                </div>
                {draft.minstaOrderkvantitet && (
                  <p className="text-xs text-gray-500">
                    Minsta orderkvantitet: {draft.minstaOrderkvantitet} {draft.enhet}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Tabs section */}
          <div className="border-t border-gray-200">
            <div className="px-6">
              <div className="flex gap-6 border-b border-gray-200">
                <button className="py-3 px-1 text-sm font-medium text-primary-600 border-b-2 border-primary-600">
                  Produktinformation
                </button>
                <button className="py-3 px-1 text-sm font-medium text-gray-500 hover:text-gray-700">
                  Näringsvärden
                </button>
                <button className="py-3 px-1 text-sm font-medium text-gray-500 hover:text-gray-700">
                  Leverans
                </button>
              </div>
            </div>

            <div className="px-6 py-6 space-y-6">
              {/* Description */}
              {draft.beskrivning && (
                <div>
                  <h3 className="text-base font-semibold text-gray-900 mb-3">
                    Produktbeskrivning
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {draft.beskrivning}
                  </p>
                </div>
              )}

              {/* Product details table */}
              <div>
                <h3 className="text-base font-semibold text-gray-900 mb-3">
                  Produktdetaljer
                </h3>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <tbody className="divide-y divide-gray-200">
                      {draft.ursprungsland && (
                        <tr className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium text-gray-600 w-1/3">Ursprungsland</td>
                          <td className="px-4 py-3 text-gray-900">{draft.ursprungsland}</td>
                        </tr>
                      )}
                      {draft.enhet && (
                        <tr className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium text-gray-600">Enhet</td>
                          <td className="px-4 py-3 text-gray-900">{draft.enhet}</td>
                        </tr>
                      )}
                      {draft.forpackningsstorlek && (
                        <tr className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium text-gray-600">Förpackningsstorlek</td>
                          <td className="px-4 py-3 text-gray-900">{draft.forpackningsstorlek}</td>
                        </tr>
                      )}
                      {draft.ekologisk && (
                        <tr className="hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium text-gray-600">Certifiering</td>
                          <td className="px-4 py-3 text-gray-900">
                            <span className="inline-flex items-center gap-1">
                              <span className="inline-block w-4 h-4 bg-green-600 rounded-full"></span>
                              KRAV-märkt / Ekologisk
                            </span>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Ingredients */}
              {draft.ingredienser && (
                <div>
                  <h3 className="text-base font-semibold text-gray-900 mb-3">
                    Ingredienser
                  </h3>
                  <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg border border-gray-200">
                    {draft.ingredienser}
                  </p>
                </div>
              )}

              {/* Allergens */}
              {draft.allergiinformation && (
                <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg">
                  <div className="flex gap-3">
                    <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <h4 className="font-semibold text-amber-900 text-sm mb-1">Allergiinformation</h4>
                      <p className="text-sm text-amber-800">{draft.allergiinformation}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer note */}
          <div className="bg-gray-50 border-t border-gray-200 px-6 py-3">
            <p className="text-xs text-gray-500 text-center">
              Förhandsvisning av hur produkten visas på martinservera.se
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
