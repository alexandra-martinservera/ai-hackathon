import { ArticleProvider } from './ArticleContext';
import { CategorySelector } from './components/CategorySelector';
import { ArticleDraftForm } from './components/ArticleDraftForm';
import { QualityChecker } from './components/QualityChecker';
import { PublishStatus } from './components/PublishStatus';
import { LivePreview } from './components/LivePreview';

function App() {
  return (
    <ArticleProvider>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Leverantörsportal</h1>
                <p className="text-sm text-gray-600 mt-1">Skapa och publicera nya artiklar</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>Leverantör: Demo AB</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left column - Form sections */}
            <div className="lg:col-span-2 space-y-6">
              <CategorySelector />
              <ArticleDraftForm />
              <QualityChecker />
              <LivePreview />
            </div>

            {/* Right column - Sticky sidebar */}
            <div className="lg:col-span-1">
              <PublishStatus />
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="text-center text-sm text-gray-500">
              <p>Leverantörsportal POC - MVP Version</p>
              <p className="mt-1">
                Artiklar skapas och markeras som publiceringsklara i denna portalen.
                Publicering till e-handeln sker separat.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </ArticleProvider>
  );
}

export default App;
