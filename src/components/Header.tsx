import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Category } from '../types';

interface HeaderProps {
  categories: Category[];
  selectedCategory: string | null;
  onCategorySelect: (slug: string | null) => void;
}

export default function Header({ categories, selectedCategory, onCategorySelect }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onCategorySelect(null)}>
            <ShoppingBag className="h-8 w-8 text-gray-900" />
            <span className="text-2xl font-bold text-gray-900">THREADS</span>
          </div>

          <nav className="hidden md:flex space-x-8">
            <button
              onClick={() => onCategorySelect(null)}
              className={`text-sm font-medium transition-colors ${
                selectedCategory === null
                  ? 'text-gray-900 border-b-2 border-gray-900'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => onCategorySelect(category.slug)}
                className={`text-sm font-medium transition-colors ${
                  selectedCategory === category.slug
                    ? 'text-gray-900 border-b-2 border-gray-900'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {category.name}
              </button>
            ))}
          </nav>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-900" />
            ) : (
              <Menu className="h-6 w-6 text-gray-900" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-3">
            <button
              onClick={() => {
                onCategorySelect(null);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left px-3 py-2 text-base font-medium ${
                selectedCategory === null
                  ? 'text-gray-900 bg-gray-100'
                  : 'text-gray-600'
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  onCategorySelect(category.slug);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 text-base font-medium ${
                  selectedCategory === category.slug
                    ? 'text-gray-900 bg-gray-100'
                    : 'text-gray-600'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
