import { useArticle } from '../ArticleContext';

export function ArticleDraftForm() {
  const { draft, updateDraft } = useArticle();

  if (!draft.category) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Artikelinformation</h2>
      
      <div className="space-y-6">
        {/* Leverantörens artikelnummer */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Leverantörens artikelnummer <span className="text-error-500">*</span>
          </label>
          <input
            type="text"
            value={draft.leverantorsArtikelnummer}
            onChange={(e) => updateDraft({ leverantorsArtikelnummer: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="t.ex. LV-12345"
          />
          <p className="mt-1 text-sm text-gray-500">
            Ditt interna artikelnummer som identifierar produkten
          </p>
        </div>

        {/* Artikelnamn */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Artikelnamn <span className="text-error-500">*</span>
          </label>
          <input
            type="text"
            value={draft.artikelnamn}
            onChange={(e) => updateDraft({ artikelnamn: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="t.ex. Ekologisk Mjölk 3%"
          />
        </div>

        {/* Beskrivning */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Beskrivning <span className="text-error-500">*</span>
          </label>
          <textarea
            value={draft.beskrivning}
            onChange={(e) => updateDraft({ beskrivning: e.target.value })}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="Beskriv produkten i detalj. Inkludera smak, användningsområden, och andra relevanta egenskaper..."
          />
          <p className="mt-1 text-sm text-gray-500">
            {draft.beskrivning.length} tecken (minst 20 tecken rekommenderas)
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pris */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pris (SEK) <span className="text-error-500">*</span>
            </label>
            <input
              type="number"
              step="0.01"
              value={draft.pris || ''}
              onChange={(e) => updateDraft({ pris: parseFloat(e.target.value) || undefined })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="0.00"
            />
          </div>

          {/* Enhet */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enhet <span className="text-error-500">*</span>
            </label>
            <select
              value={draft.enhet || ''}
              onChange={(e) => updateDraft({ enhet: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Välj enhet...</option>
              <option value="st">Styck (st)</option>
              <option value="kg">Kilogram (kg)</option>
              <option value="g">Gram (g)</option>
              <option value="l">Liter (l)</option>
              <option value="ml">Milliliter (ml)</option>
              <option value="förp">Förpackning</option>
            </select>
          </div>
        </div>

        {/* Conditional fields based on category */}
        {(draft.category === 'mejeri' || draft.category === 'frukt-gront') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Lagerstatus <span className="text-error-500">*</span>
            </label>
            <select
              value={draft.lagerstatus || ''}
              onChange={(e) => updateDraft({ lagerstatus: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Välj status...</option>
              <option value="i-lager">I lager</option>
              <option value="begransat">Begränsat antal</option>
              <option value="restnoterad">Restnoterad</option>
              <option value="sasongsvara">Säsongsvara</option>
            </select>
          </div>
        )}

        {(draft.category === 'mejeri' || draft.category === 'bageri') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Allergiinformation <span className="text-error-500">*</span>
            </label>
            <textarea
              value={draft.allergiinformation || ''}
              onChange={(e) => updateDraft({ allergiinformation: e.target.value })}
              rows={2}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="t.ex. Innehåller mjölk. Kan innehålla spår av nötter."
            />
          </div>
        )}

        {(draft.category === 'kott-chark' || draft.category === 'frukt-gront') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ursprungsland <span className="text-error-500">*</span>
            </label>
            <input
              type="text"
              value={draft.ursprungsland || ''}
              onChange={(e) => updateDraft({ ursprungsland: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="t.ex. Sverige"
            />
          </div>
        )}

        {/* Optional: Bild-URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bild-URL (valfritt)
          </label>
          <input
            type="text"
            value={draft.bildUrl || ''}
            onChange={(e) => updateDraft({ bildUrl: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="https://exempel.se/produkt.jpg"
          />
          <p className="mt-1 text-sm text-gray-500">
            Länk till produktbild (valfritt för MVP)
          </p>
        </div>

        {/* Ingredienser (för livsmedel) */}
        {(draft.category === 'livsmedel' || draft.category === 'mejeri' || draft.category === 'bageri') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ingredienser (valfritt)
            </label>
            <textarea
              value={draft.ingredienser || ''}
              onChange={(e) => updateDraft({ ingredienser: e.target.value })}
              rows={2}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="MJÖLK, salt, löpe, mjölksyrakultur..."
            />
          </div>
        )}

        {/* Förpackningsstorlek */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Förpackningsstorlek (valfritt)
            </label>
            <input
              type="text"
              value={draft.forpackningsstorlek || ''}
              onChange={(e) => updateDraft({ forpackningsstorlek: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="t.ex. 1 liter, 500g"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Antal per förpackning (valfritt)
            </label>
            <input
              type="number"
              value={draft.antalPerForpackning || ''}
              onChange={(e) => updateDraft({ antalPerForpackning: parseInt(e.target.value) || undefined })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="12"
            />
          </div>
        </div>

        {/* Ekologisk */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="ekologisk"
            checked={draft.ekologisk || false}
            onChange={(e) => updateDraft({ ekologisk: e.target.checked })}
            className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
          />
          <label htmlFor="ekologisk" className="text-sm font-medium text-gray-700">
            Ekologisk produkt
          </label>
        </div>
      </div>
    </div>
  );
}
