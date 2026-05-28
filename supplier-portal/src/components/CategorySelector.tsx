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
    // Load categories from JSON
    fetch('/categories.json')
      .then(res => res.json())
      .then((data: Category[]) => {
        setCategories(data);
        // Start with top-level categories (those with parent "Produktkatalog")
        const topLevel = data.filter(c => c.parent === 'Produktkatalog');
        setCurrentLevel(topLevel);
        setIsLoading(false);
      })
      .catch(err => {
        console.error('Failed to load categories:', err);
        setIsLoading(false);
      });
  }, []);

  const handleSelectCategory = (category: Category) => {
    // Check if this category has children
    const children = categories.filter(c => c.parent === category.name);
    
    if (children.length > 0) {
      // Navigate deeper
      setSelectedPath([...selectedPath, category]);
      setCurrentLevel(children);
    } else {
      // Leaf category - select it
      updateDraft({ 
        category: category.name as any,
      });
    }
  };

  const handleGoBack = () => {
    if (selectedPath.length === 0) return;
    
    const newPath = selectedPath.slice(0, -1);
    setSelectedPath(newPath);
    
    if (newPath.length === 0) {
      // Go back to root
      const topLevel = categories.filter(c => c.parent === 'Produktkatalog');
      setCurrentLevel(topLevel);
    } else {
      // Show children of the new current category
      const parent = newPath[newPath.length - 1];
      const children = categories.filter(c => c.parent === parent.name);
      setCurrentLevel(children);
    }
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    if (term.trim() === '') {
      // Reset to current navigation level
      if (selectedPath.length === 0) {
        const topLevel = categories.filter(c => c.parent === 'Produktkatalog');
        setCurrentLevel(topLevel);
      } else {
        const parent = selectedPath[selectedPath.length - 1];
        const children = categories.filter(c => c.parent === parent.name);
        setCurrentLevel(children);
      }
    } else {
      // Filter categories
      const filtered = categories.filter(c => 
        c.displayName.toLowerCase().includes(term.toLowerCase()) &&
        c.parent !== undefined // Exclude root
      );
      setCurrentLevel(filtered.slice(0, 50)); // Limit results
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Välj kategori</h2>
        <div className="text-center py-8 text-gray-500">
          <div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-2"></div>
          Laddar kategorier...
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Välj kategori</h2>
      
      {/* Breadcrumb */}
      {selectedPath.length > 0 && (
        <div className="mb-4 flex items-center gap-2 text-sm flex-wrap">
          <button
            onClick={() => {
              setSelectedPath([]);
              const topLevel = categories.filter(c => c.parent === 'Produktkatalog');
              setCurrentLevel(topLevel);
            }}
            className="text-primary-600 hover:underline"
          >
            Sortiment
          </button>
          {selectedPath.map((cat) => (
            <span key={cat.name} className="flex items-center gap-2">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="text-gray-700">{cat.displayName}</span>
            </span>
          ))}
        </div>
      )}

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Sök kategori..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      {/* Back button */}
      {selectedPath.length > 0 && searchTerm === '' && (
        <button
          onClick={handleGoBack}
          className="mb-4 flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Tillbaka
        </button>
      )}

      {/* Category list */}
      <div className="grid grid-cols-1 gap-2 max-h-96 overflow-y-auto">
        {currentLevel.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            Inga kategorier hittades
          </div>
        ) : (
          currentLevel.map((cat) => {
            const hasChildren = categories.some(c => c.parent === cat.name);
            const isSelected = draft.category === cat.name;
            
            return (
              <button
                key={cat.name}
                onClick={() => handleSelectCategory(cat)}
                className={`
                  p-3 rounded-lg border-2 transition-all text-left flex items-center justify-between
                  ${isSelected
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                  }
                `}
              >
                <span className="font-medium text-gray-900">{cat.displayName}</span>
                {hasChildren && (
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                )}
              </button>
            );
          })
        )}
      </div>

      {draft.category && (
        <div className="mt-4 p-4 bg-primary-50 border border-primary-200 rounded-lg">
          <div className="flex items-start gap-2">
            <svg className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <div>
              <div className="text-sm font-medium text-primary-900">
                Vald kategori: {categories.find(c => c.name === draft.category)?.displayName || draft.category}
              </div>
              <div className="text-sm text-primary-700 mt-1">
                Du kan ändra kategori när som helst innan du slutför.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
