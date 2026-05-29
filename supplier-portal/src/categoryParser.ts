export interface Category {
  name: string;
  displayName: string;
  parent?: string;
  children?: Category[];
}

export interface CategoryTree {
  [key: string]: Category;
}

// Pre-parsed category tree from categories.xml
// This would normally be parsed from the XML file, but for POC we'll include the structure directly
export const categoryTree: CategoryTree = {
  'Produktkatalog': {
    name: 'Produktkatalog',
    displayName: 'Sortiment',
    children: []
  }
};

// Flattened list for search/selection
export const allCategories: Category[] = [];

export function buildCategoryPath(categoryName: string, tree: CategoryTree): string[] {
  const path: string[] = [];
  let current = tree[categoryName];
  
  while (current) {
    path.unshift(current.displayName);
    if (current.parent) {
      current = tree[current.parent];
    } else {
      break;
    }
  }
  
  return path;
}
