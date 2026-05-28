import { useState } from 'react';
import { ArticleProvider } from './ArticleContext';
import { CategorySelector } from './components/CategorySelector';
import { ArticleDraftForm } from './components/ArticleDraftForm';
import ProductScanner from './components/ProductScanner';
import { QualityChecker } from './components/QualityChecker';
import { PublishStatus } from './components/PublishStatus';
import { LivePreview } from './components/LivePreview';
import { FormProgress } from './components/FormProgress';
import { Toast } from './components/Toast';

const topLinks = ['Produkter', 'Inspiration', 'Recept', 'Utbildningar'];
const utilityLinks = ['Kontakt', 'Sortiment', 'Hjalpcenter'];

function App() {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handlePublishSuccess = (articleName: string) => {
    setToastMessage(`Artikel "${articleName}" är nu publiceringsklar!`);
    setShowToast(true);
  };

  return (
    <ArticleProvider>
      <div className="min-h-screen bg-[#f4efe5] text-[#243126]">
        <div className="border-b border-[#d8d0bf] bg-[#ede4d2] text-[11px] uppercase tracking-[0.16em] text-[#5e6f5d]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-4">
              {topLinks.map((link) => (
                <span key={link}>{link}</span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-4 text-[#738370]">
              {utilityLinks.map((link) => (
                <span key={link}>{link}</span>
              ))}
            </div>
          </div>
        </div>

        <header className="sticky top-0 z-20 border-b border-[#d8d0bf] bg-[#f8f4ea]/95 backdrop-blur">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-5 py-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5f765f]">
                  martin&servera leverantor
                </p>
                <h1 className="text-3xl text-[#213126] sm:text-4xl">Leverantorsportal</h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#61705d]">
                  Skapa en produktsida som ligger visuellt nara martinservera.se med samma lugna typografi,
                  ljusa produktytor och grona handelsmarkorer.
                </p>
              </div>
              <div className="flex items-center gap-3 self-start rounded-full border border-[#d6cfbf] bg-[#fffdf8] px-4 py-3 text-sm text-[#41513f] shadow-sm">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-[#6f806d]">Inloggad leverantor</div>
                  <div className="font-semibold">Demo AB</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          {/* <section className="mb-8 overflow-hidden rounded-[32px] border border-[#d9d1c0] bg-[#f8f4ea] shadow-[0_24px_80px_-42px_rgba(36,49,38,0.6)]">
            <div className="grid gap-8 px-6 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-10">
              <div className="flex flex-col justify-center">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5f765f]">
                  Produktlayout inspirerad av martinservera.se
                </p>
                <h2 className="max-w-xl text-4xl leading-none text-[#213126] sm:text-5xl">
                  Bygg en artikelvy som kanns redaktionell, tydlig och kopplad till sortimentet.
                </h2>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-[#5d6f5a] sm:text-base">
                  Formularet till vanster driver all data, medan forhandsvisningen till hoger efterliknar
                  produktbildens luftiga uppslag, detaljsektioner och grona call to action-ytor.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="ms-chip">Ljus editorial layout</span>
                  <span className="ms-chip">Grona handelsaccenter</span>
                  <span className="ms-chip">Produktfokus i forsta hand</span>
                </div>
              </div>
              <div className="relative flex items-center justify-center">
                <div className="absolute inset-y-6 left-8 right-0 rounded-[28px] bg-[#e7dcc9]" />
                <img
                  src={heroImage}
                  alt="Produktinspiration"
                  className="relative max-h-[320px] w-full max-w-md rounded-[24px] object-cover shadow-[0_24px_60px_-32px_rgba(36,49,38,0.55)]"
                />
              </div>
            </div>
          </section> */}

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)]">
            <div className="space-y-6">
              <section className="overflow-hidden rounded-[28px] border border-[#d9d1c0] bg-[#fffdf8] shadow-[0_18px_40px_-30px_rgba(36,49,38,0.45)]">
                <div className="border-b border-[#e4dccb] px-6 py-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5f765f]">
                    Streckkodsskanner
                  </p>
                  <h2 className="mt-2 text-2xl text-[#213126]">Skanna in artikel med kamera</h2>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#61705d]">
                    Starta kameran, lasa av artikelns GTIN och hamta produktinformation innan du fyller i resten av utkastet.
                  </p>
                </div>
                <div className="px-2 py-2 sm:px-3 sm:py-3">
                  <ProductScanner />
                </div>
              </section>
              <CategorySelector />
              <ArticleDraftForm />
              <QualityChecker />
            </div>

            <div className="space-y-6">
              <LivePreview />
              <div className="sticky top-24">
                <PublishStatus onPublishSuccess={handlePublishSuccess} />
              </div>
            </div>
          </div>
        </main>

        <footer className="mt-16 bg-[#234536] text-[#f5f1e8]">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#b5c7b2]">
                martin&servera supplier flow
              </p>
              <h2 className="text-3xl text-[#f8f4ec]">Ett enklare steg mellan artikelutkast och publiceringsklar produkt.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#d8e0d5]">
                Portalen samlar kategori, innehall, kvalitetskontroll och produktpreview i samma arbetsyta.
                Publicering till e-handeln sker fortfarande separat efter markering som klar.
              </p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8d5c5]">Snabboversikt</div>
              <div className="mt-4 space-y-3 text-sm text-[#edf2eb]">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span>Artikelutkast</span>
                  <span>Levande preview</span>
                </div>
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span>Kvalitetskontroll</span>
                  <span>Inbyggda regler</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Status</span>
                  <span>Redo for handoff</span>
                </div>
              </div>
            </div>
          </div>
        </footer>

        {/* Sticky progress footer */}
        <FormProgress />

        {/* Toast notification */}
        {showToast && (
          <Toast message={toastMessage} onClose={() => setShowToast(false)} />
        )}
      </div>
    </ArticleProvider>
  );
}

export default App;
