import { useArticle } from '../ArticleContext';
import heroImage from '../assets/hero.png';

const inspirationCards = [
  'Gladje och smak i fokus pa restaurang Oceana',
  'Gor din egen pasklilj',
  'Vart eget julbord',
];

export function LivePreview() {
  const { draft } = useArticle();
  const productImage = draft.bildUrl || heroImage;
  const details = [
    ['Varumarke', draft.artikelnamn || 'Ej angivet'],
    ['Enhet', draft.enhet || 'Ej angivet'],
    ['Forpackning', draft.forpackningsstorlek || 'Ej angivet'],
    ['Ursprungsland', draft.ursprungsland || 'Ej angivet'],
    ['Antal/fp', draft.antalPerForpackning ? String(draft.antalPerForpackning) : 'Ej angivet'],
    ['Artikelnummer', draft.leverantorsArtikelnummer || 'Ej angivet'],
  ];

  if (!draft.category || !draft.artikelnamn) {
    return (
      <div className="ms-card">
        <p className="ms-card-kicker">Produktpreview</p>
        <h2 className="ms-card-title mb-4 text-[30px]">Forhandsvisning</h2>
        <div className="py-12 text-center text-[#8a9587]">
          <svg className="mx-auto mb-4 h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          <p>Fyll i artikelnamn for att se forhandsvisning</p>
        </div>
      </div>
    );
  }

  return (
    <div className="ms-card overflow-hidden p-0">
      <div className="flex items-center justify-between border-b border-[#ddd4c3] px-6 py-5">
        <div>
          <p className="ms-card-kicker mb-2">Produktpreview</p>
          <h2 className="ms-card-title text-[30px]">martinservera.se</h2>
        </div>
        <span className="ms-chip">Live preview</span>
      </div>

      <div className="bg-[#fffdf8]">
        <div className="mx-auto max-w-6xl">
          <div className="border-b border-[#ede6d8] px-6 py-3 text-[11px] uppercase tracking-[0.12em] text-[#7a8976]">
            Start / Sortiment / {draft.categoryDisplayName || draft.category} / {draft.artikelnamn}
          </div>

          <div className="grid gap-8 p-6 lg:grid-cols-[0.95fr_1.05fr] lg:p-8">
            <div className="space-y-4">
              <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[28px] border border-[#e3dbc9] bg-[#f7f1e6]">
                {draft.ekologisk && (
                  <div className="absolute right-4 top-4 rounded-full bg-[#2d5a43] px-3 py-1 text-xs font-semibold text-white">
                    KRAV
                  </div>
                )}
                <img
                  src={productImage}
                  alt={draft.artikelnamn}
                  className="h-full w-full object-contain p-10"
                  onError={(e) => {
                    e.currentTarget.src = heroImage;
                  }}
                />
              </div>
              <div className="rounded-[22px] border border-[#d7decf] bg-[#edf4ed] p-4 text-sm text-[#46614e]">
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2d5a43]">Regional producent</div>
                <div className="mt-2 font-semibold text-[#1f3f2d]">Demo AB</div>
                <div className="mt-1">Visa mer fra denna avsandare</div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="text-xs uppercase tracking-[0.16em] text-[#8a9587]">
                Fryst | {draft.leverantorsArtikelnummer || 'Artikelnummer saknas'}
              </div>

              <div>
                <h1 className="text-3xl leading-tight text-[#213126] md:text-4xl">{draft.artikelnamn}</h1>
                {draft.forpackningsstorlek && (
                  <p className="mt-2 text-base text-[#61705d]">{draft.forpackningsstorlek}</p>
                )}
              </div>

              <p className="max-w-xl text-sm leading-7 text-[#536350]">
                {draft.beskrivning || 'Beskrivningen visas har och far samma redaktionella ton som i referensen.'}
              </p>

              <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
                <div>
                  <label className="ms-label">Logga in och kop</label>
                  <input type="text" className="ms-input" placeholder="Skriv antal eller kundnummer" readOnly />
                </div>
                <button className="ms-button-secondary whitespace-nowrap">Logga in</button>
              </div>

              {draft.lagerstatus && (
                <div>
                  <span
                    className={`
                      inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium
                      ${draft.lagerstatus === 'i-lager'
                        ? 'border-[#cfe0cf] bg-[#edf4ed] text-[#2d5a43]'
                        : 'border-[#e7d8aa] bg-[#fff7df] text-[#8a6720]'}
                    `}
                  >
                    {draft.lagerstatus === 'i-lager' && (
                      <>
                        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        I lager
                      </>
                    )}
                    {draft.lagerstatus === 'begransat' && (
                      <>
                        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        Begransat antal
                      </>
                    )}
                    {draft.lagerstatus === 'restnoterad' && 'Restnoterad'}
                    {draft.lagerstatus === 'sasongsvara' && 'Sasongsvara'}
                  </span>
                </div>
              )}

              <div className="rounded-[24px] border border-[#ddd4c3] bg-[#f7f3ea] p-5">
                {draft.pris ? (
                  <div className="space-y-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl text-[#213126] md:text-4xl">{draft.pris.toFixed(2)}</span>
                      <span className="text-lg text-[#61705d]">SEK</span>
                      {draft.enhet && <span className="text-sm text-[#7f8d7b]">/ {draft.enhet}</span>}
                    </div>
                    <p className="text-xs uppercase tracking-[0.12em] text-[#7f8d7b]">Pris exkl. moms</p>
                    {draft.antalPerForpackning && (
                      <p className="text-xs text-[#61705d]">
                        {draft.antalPerForpackning} {draft.enhet} per forpackning
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="text-sm text-[#7f8d7b]">Pris saknas i utkastet</div>
                )}
              </div>

              <div className="space-y-3">
                <div className="flex gap-3">
                  <input type="number" defaultValue="1" min="1" className="ms-input w-24 text-center" />
                  <button disabled={!draft.pris} className="ms-button-primary flex-1 rounded-[16px]">
                    Lagg i varukorg
                  </button>
                </div>
                {draft.minstaOrderkvantitet && (
                  <p className="text-xs text-[#7f8d7b]">
                    Minsta orderkvantitet: {draft.minstaOrderkvantitet} {draft.enhet}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="border-t border-[#ddd4c3]">
            <div className="px-6">
              <div className="flex gap-6 border-b border-[#ddd4c3] text-sm">
                <button className="border-b-2 border-[#2d5a43] px-1 py-3 font-semibold text-[#2d5a43]">Detaljer</button>
                <button className="px-1 py-3 font-medium text-[#7a8976]">Egenskaper</button>
                <button className="px-1 py-3 font-medium text-[#7a8976]">Hallbarhet</button>
              </div>
            </div>

            <div className="space-y-8 px-6 py-6">
              <section>
                <div className="mb-4 flex items-center justify-between border-b border-[#ddd4c3] pb-3">
                  <h3 className="text-xl text-[#213126]">Detaljer</h3>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#80907d]">Specifikation</span>
                </div>
                <div className="grid gap-x-10 gap-y-3 md:grid-cols-2">
                  {details.map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between border-b border-[#ece4d5] py-2 text-sm">
                      <span className="text-[#7c8a79]">{label}</span>
                      <span className="font-medium text-[#213126]">{value}</span>
                    </div>
                  ))}
                </div>
              </section>

              {draft.ingredienser && (
                <section>
                  <div className="mb-4 flex items-center justify-between border-b border-[#ddd4c3] pb-3">
                    <h3 className="text-xl text-[#213126]">Kompletterande information</h3>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#80907d]">Falkdata</span>
                  </div>
                  <p className="rounded-[20px] border border-[#ddd4c3] bg-[#f7f3ea] p-4 text-sm leading-7 text-[#536350]">
                    {draft.ingredienser}
                  </p>
                </section>
              )}

              {draft.allergiinformation && (
                <section className="rounded-[20px] border border-[#ead9a8] bg-[#fff6e0] p-4">
                  <div className="flex gap-3">
                    <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#a67617]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <h4 className="mb-1 text-sm font-semibold text-[#7f5a10]">Innehallsforteckning</h4>
                      <p className="text-sm text-[#886922]">{draft.allergiinformation}</p>
                    </div>
                  </div>
                </section>
              )}

              {/* <section>
                <div className="mb-4 flex items-center justify-between border-b border-[#ddd4c3] pb-3">
                  <h3 className="text-xl text-[#213126]">Inspiration</h3>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#80907d]">Editorial</span>
                </div>
                <div className="grid gap-4 md:grid-cols-3">
                  {inspirationCards.map((title) => (
                    <article key={title} className="overflow-hidden rounded-[20px] border border-[#ddd4c3] bg-white">
                      <img src={productImage} alt={title} className="h-32 w-full object-cover" />
                      <div className="p-4">
                        <div className="mb-2 text-[11px] uppercase tracking-[0.16em] text-[#80907d]">Inspiration</div>
                        <h4 className="text-lg leading-snug text-[#213126]">{title}</h4>
                        <p className="mt-2 text-sm leading-6 text-[#61705d]">
                          Liten redaktionell kortyta som speglar tonen i referenssidan.
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </section> */}
            </div>
          </div>

          <div className="border-t border-[#ddd4c3] bg-[#f7f3ea] px-6 py-3">
            <p className="text-center text-xs uppercase tracking-[0.12em] text-[#7f8d7b]">
              Forhandsvisning av hur produkten visas pa martinservera.se
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
