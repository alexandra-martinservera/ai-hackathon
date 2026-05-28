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
        <h2 className="ms-card-title mb-4 text-[30px]">Valj kategori</h2>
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
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="ms-card-title text-[30px]">Valj kategori</h2>
          <p className="ms-card-copy mt-2 max-w-2xl">
            Satt produktens plats i sortimentet. Previewn uppdateras direkt med ratt kategori och tonlage.
          </p>
        </div>
        {draft.category && <span className="ms-chip">{draft.categoryDisplayName || draft.category}</span>}
      </div>

      {selectedPath.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-[#687a66]">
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
            <span key={cat.name} className="flex items-center gap-2">
              <svg className="h-4 w-4 text-[#a59b89]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span>{cat.displayName}</span>
            </span>
          ))}
        </div>
      )}

      <div className="mb-4">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Sok kategori..."
          className="ms-input"
        />
      </div>

      {selectedPath.length > 0 && searchTerm === '' && (
        <button
          onClick={handleGoBack}
          className="mb-4 flex items-center gap-2 text-sm font-medium text-[#536350] hover:text-[#213126]"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Tillbaka
        </button>
      )}

      <div className="grid max-h-96 grid-cols-1 gap-2 overflow-y-auto pr-1">
        {currentLevel.length === 0 ? (
          <div className="py-8 text-center text-[#8a9587]">Inga kategorier hittades</div>
        ) : (
          currentLevel.map((cat) => {
            const hasChildren = categories.some((c) => c.parent === cat.name);
            const isSelected = draft.category === cat.name;

            return (
              <button
                key={cat.name}
                onClick={() => handleSelectCategory(cat)}
                className={`
                  flex items-center justify-between rounded-[18px] border px-4 py-4 text-left transition-all
                  ${isSelected
                    ? 'border-[#7ca082] bg-[#edf4ed] shadow-sm'
                    : 'border-[#ddd4c3] bg-[#fffdf8] hover:border-[#93a78e] hover:bg-[#f6f1e7]'}
                `}
              >
                <span>
                  <span className="block font-semibold text-[#213126]">{cat.displayName}</span>
                  <span className="mt-1 block text-xs uppercase tracking-[0.16em] text-[#83917e]">
                    {hasChildren ? 'Fortsatt navigering' : 'Valbar slutkategori'}
                  </span>
                </span>
                {hasChildren && (
                  <svg className="h-5 w-5 text-[#7f8d7b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                )}
              </button>
            );
          })
        )}
      </div>

      {draft.category && (
        <div className="mt-5 rounded-[20px] border border-[#cfe0cf] bg-[#edf4ed] p-4">
          <div className="flex items-start gap-2">
            <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#2d5a43]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <div>
              <div className="text-sm font-semibold text-[#1f3f2d]">
                Vald kategori: {categories.find((c) => c.name === draft.category)?.displayName || draft.category}
              </div>
              <div className="mt-1 text-sm text-[#46614e]">
                Du kan andra kategori nar som helst innan du slutfors.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
