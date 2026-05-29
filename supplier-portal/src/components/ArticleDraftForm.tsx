import { useArticle } from '../ArticleContext';

export function ArticleDraftForm() {
  const { draft, updateDraft } = useArticle();

  return (
    <div className="ms-card">
      <p className="ms-card-kicker">Steg 2</p>
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="ms-card-title text-[30px]">Artikelinformation</h2>
          <p className="ms-card-copy mt-2 max-w-2xl">
            {draft.category 
              ? 'Fyll i samma produktdetaljer som ska kunna leva på produktsidan: namn, beskrivning, förpackning och ursprung.'
              : 'Välj en kategori ovan eller skanna en produkt för att börja.'
            }
          </p>
        </div>
        {draft.categoryDisplayName && <span className="ms-chip">{draft.categoryDisplayName}</span>}
      </div>

      <div className="space-y-6">
        <div>
          <label className="ms-label">
            Leverantorens artikelnummer <span className="text-[#b2463f]">*</span>
          </label>
          <input
            type="text"
            value={draft.leverantorsArtikelnummer}
            onChange={(e) => updateDraft({ leverantorsArtikelnummer: e.target.value })}
            className="ms-input"
            placeholder="t.ex. LV-12345"
          />
          <p className="ms-hint">Ditt interna artikelnummer som identifierar produkten</p>
        </div>

        <div>
          <label className="ms-label">
            Artikelnamn <span className="text-[#b2463f]">*</span>
          </label>
          <input
            type="text"
            value={draft.artikelnamn}
            onChange={(e) => updateDraft({ artikelnamn: e.target.value })}
            className="ms-input"
            placeholder="t.ex. Ekologisk Mjolk 3%"
          />
        </div>

        <div>
          <label className="ms-label">
            Beskrivning <span className="text-[#b2463f]">*</span>
          </label>
          <textarea
            value={draft.beskrivning}
            onChange={(e) => updateDraft({ beskrivning: e.target.value })}
            rows={4}
            className="ms-input min-h-[132px] resize-y"
            placeholder="Beskriv produkten i detalj. Inkludera smak, användningsområden, och andra relevanta egenskaper..."
          />
          <p className="ms-hint">{draft.beskrivning.length} tecken (minst 20 tecken rekommenderas)</p>
        </div>

        <div>
          <label className="ms-label">
            Enhet <span className="text-[#b2463f]">*</span>
          </label>
          <select
            value={draft.enhet || ''}
            onChange={(e) => updateDraft({ enhet: e.target.value })}
            className="ms-input"
          >
            <option value="">Välj enhet...</option>
            <option value="st">Styck (st)</option>
            <option value="kg">Kilogram (kg)</option>
            <option value="g">Gram (g)</option>
            <option value="l">Liter (l)</option>
            <option value="ml">Milliliter (ml)</option>
            <option value="forp">Förpackning</option>
          </select>
        </div>

        {(draft.category === 'mejeri' || draft.category === 'frukt-gront') && (
          <div>
            <label className="ms-label">
              Lagerstatus <span className="text-[#b2463f]">*</span>
            </label>
            <select
              value={draft.lagerstatus || ''}
              onChange={(e) => updateDraft({ lagerstatus: e.target.value })}
              className="ms-input"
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
            <label className="ms-label">
              Allergiinformation <span className="text-[#b2463f]">*</span>
            </label>
            <textarea
              value={draft.allergiinformation || ''}
              onChange={(e) => updateDraft({ allergiinformation: e.target.value })}
              rows={2}
              className="ms-input min-h-[92px] resize-y"
              placeholder="t.ex. Innehåller mjölk. Kan innehålla spår av nötter."
            />
          </div>
        )}

        {(draft.category === 'kott-chark' || draft.category === 'frukt-gront') && (
          <div>
            <label className="ms-label">
              Ursprungsland <span className="text-[#b2463f]">*</span>
            </label>
            <input
              type="text"
              value={draft.ursprungsland || ''}
              onChange={(e) => updateDraft({ ursprungsland: e.target.value })}
              className="ms-input"
              placeholder="t.ex. Sverige"
            />
          </div>
        )}

        <div>
          <label className="ms-label">Bild-URL (valfritt)</label>
          <input
            type="text"
            value={draft.bildUrl || ''}
            onChange={(e) => updateDraft({ bildUrl: e.target.value })}
            className="ms-input"
            placeholder="https://exempel.se/produkt.jpg"
          />
          <p className="ms-hint">Länk till produktbild (valfritt för MVP)</p>
        </div>

        {(draft.category === 'livsmedel' || draft.category === 'mejeri' || draft.category === 'bageri') && (
          <div>
            <label className="ms-label">Ingredienser (valfritt)</label>
            <textarea
              value={draft.ingredienser || ''}
              onChange={(e) => updateDraft({ ingredienser: e.target.value })}
              rows={2}
              className="ms-input min-h-[92px] resize-y"
              placeholder="MJÖLK, salt, löpe, mjölksyrakultur..."
            />
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label className="ms-label">Förpackningsstorlek (valfritt)</label>
            <input
              type="text"
              value={draft.forpackningsstorlek || ''}
              onChange={(e) => updateDraft({ forpackningsstorlek: e.target.value })}
              className="ms-input"
              placeholder="t.ex. 1 liter, 500g"
            />
          </div>

          <div>
            <label className="ms-label">Antal per förpackning (valfritt)</label>
            <input
              type="number"
              value={draft.antalPerForpackning || ''}
              onChange={(e) => updateDraft({ antalPerForpackning: parseInt(e.target.value) || undefined })}
              className="ms-input"
              placeholder="12"
            />
          </div>
        </div>

        <div className="rounded-[20px] border border-[#ddd4c3] bg-[#f6f1e7] p-4">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="ekologisk"
              checked={draft.ekologisk || false}
              onChange={(e) => updateDraft({ ekologisk: e.target.checked })}
              className="ms-checkbox"
            />
            <label htmlFor="ekologisk" className="text-sm font-semibold text-[#314438]">
              Ekologisk produkt
            </label>
          </div>
          <p className="ms-hint">Visas i previewn som en grön certifieringsmärkning i produktbilden och detaljlistan.</p>
        </div>
      </div>
    </div>
  );
}
