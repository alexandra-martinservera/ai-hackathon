import { useState, useEffect } from 'react';
import { useArticle } from '../ArticleContext';

interface Category {
  name: string;
  displayName: string;
  parent?: string;
}

export function CategorySelector() {
  const { draft, updateDraft } = useArticle();
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedPath, setSelectedPath] = useState<Category[]>([]);
  const [currentLevel, setCurrentLevel] = useState<Category[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isExpanded, setIsExpanded] = useState(true);

  useEffect(() => {
    fetch('/categories.json')
      .then((res) => res.json())
      .then((data: Category[]) => {
        setCategories(data);
        const topLevel = data.filter((c) => c.parent === 'Produktkatalog');
        setCurrentLevel(topLevel);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load categories:', err);
        setIsLoading(false);
      });
  }, []);

  // Expand selector when category is cleared (e.g., after form reset)
  // Collapse selector when category is set
  useEffect(() => {
    if (!draft.category) {
      setIsExpanded(true);
    } else {
      setIsExpanded(false);
    }
  }, [draft.category]);

  const handleSelectCategory = (category: Category) => {
    const children = categories.filter((c) => c.parent === category.name);

    if (children.length > 0) {
      setSelectedPath([...selectedPath, category]);
      setCurrentLevel(children);
      return;
    }

    updateDraft({
      category: category.name as any,
      categoryDisplayName: category.displayName,
    });
    
    // Collapse the selector after selecting a category
    setIsExpanded(false);
  };

  const handleGoBack = () => {
    if (selectedPath.length === 0) return;

    const newPath = selectedPath.slice(0, -1);
    setSelectedPath(newPath);

    if (newPath.length === 0) {
      setCurrentLevel(categories.filter((c) => c.parent === 'Produktkatalog'));
      return;
    }

    const parent = newPath[newPath.length - 1];
    setCurrentLevel(categories.filter((c) => c.parent === parent.name));
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);

    if (term.trim() === '') {
      if (selectedPath.length === 0) {
        setCurrentLevel(categories.filter((c) => c.parent === 'Produktkatalog'));
        return;
      }

      const parent = selectedPath[selectedPath.length - 1];
      setCurrentLevel(categories.filter((c) => c.parent === parent.name));
      return;
    }

    const filtered = categories.filter(
      (c) => c.displayName.toLowerCase().includes(term.toLowerCase()) && c.parent !== undefined,
    );
    setCurrentLevel(filtered.slice(0, 50));
  };

  if (isLoading) {
    return (
      <div className="ms-card">
        <p className="ms-card-kicker">Kategori</p>
        <h2 className="ms-card-title mb-4 text-[30px]">Välj kategori</h2>
        <div className="py-8 text-center text-[#6b7b68]">
          <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-[#2d5a43] border-t-transparent"></div>
          Laddar kategorier...
        </div>
      </div>
    );
  }

  return (
    <div className="ms-card">
      <p className="ms-card-kicker">Steg 1</p>
      <div className="mb-3 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[#213126]">Välj kategori</h2>
        </div>
        {draft.category && <span className="ms-chip">{draft.categoryDisplayName || draft.category}</span>}
      </div>

      {/* Collapsed view when category is selected */}
      {draft.category && !isExpanded ? (
        <div className="rounded-xl border border-[#7ca082] bg-gradient-to-br from-[#edf4ed] to-[#f6faf6] p-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#234536]">
                <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <div className="text-xs font-medium text-[#5f765f]">
                  Vald kategori
                </div>
                <div className="text-sm font-semibold text-[#234536]">
                  {draft.categoryDisplayName || draft.category}
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsExpanded(true)}
              className="rounded-full border border-[#d9d1c0] bg-white px-3 py-1.5 text-xs font-semibold text-[#234536] transition-all hover:border-[#234536] hover:bg-[#f8f4ea]"
            >
              Ändra
            </button>
          </div>
        </div>
      ) : (
        <>
          {selectedPath.length > 0 && (
        <div className="mb-2 flex flex-wrap items-center gap-1.5 text-xs text-[#687a66]">
          <button
            onClick={() => {
              setSelectedPath([]);
              setCurrentLevel(categories.filter((c) => c.parent === 'Produktkatalog'));
            }}
            className="font-semibold text-[#2d5a43] hover:underline"
          >
            Sortiment
          </button>
          {selectedPath.map((cat) => (
            <span key={cat.name} className="flex items-center gap-1">
              <svg className="h-3 w-3 text-[#a59b89]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span>{cat.displayName}</span>
            </span>
          ))}
        </div>
      )}

      <div className="mb-2">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Sök kategori..."
          className="w-full rounded-xl border border-[#cfc5b3] bg-[#fffdfa] px-3 py-2 text-sm text-[#213126] outline-none transition focus:border-[#56705b] focus:ring-2 focus:ring-[#dbe8da]"
        />
      </div>

      {selectedPath.length > 0 && searchTerm === '' && (
        <button
          onClick={handleGoBack}
          className="mb-2 flex items-center gap-1 text-xs font-medium text-[#536350] hover:text-[#213126]"
        >
          <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Tillbaka
        </button>
      )}

      <div className="grid max-h-64 grid-cols-1 gap-1.5 overflow-y-auto pr-1">
        {currentLevel.length === 0 ? (
          <div className="py-6 text-center text-sm text-[#8a9587]">Inga kategorier hittades</div>
        ) : (
          currentLevel.map((cat) => {
            const hasChildren = categories.some((c) => c.parent === cat.name);
            const isSelected = draft.category === cat.name;

            return (
              <button
                key={cat.name}
                onClick={() => handleSelectCategory(cat)}
                className={`
                  flex items-center justify-between rounded-xl border px-3 py-2 text-left transition-all
                  ${isSelected
                    ? 'border-[#7ca082] bg-[#edf4ed] shadow-sm'
                    : 'border-[#ddd4c3] bg-[#fffdf8] hover:border-[#93a78e] hover:bg-[#f6f1e7]'}
                `}
              >
                <span>
                  <span className="block text-sm font-semibold text-[#213126]">{cat.displayName}</span>
                  <span className="mt-0.5 block text-[10px] uppercase tracking-wider text-[#83917e]">
                    {hasChildren ? 'Fortsätt' : 'Slutkategori'}
                  </span>
                </span>
                {hasChildren && (
                  <svg className="h-4 w-4 text-[#7f8d7b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                )}
              </button>
            );
          })
        )}
      </div>
        </>
      )}
    </div>
  );
}
