import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  onCategoryChange: (category: string) => void;
  selectedCategory: string;
}

export default function Header({ onCategoryChange, selectedCategory }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = ['Todos', 'Anéis', 'Colares', 'Brincos', 'Pulseiras', 'Relógios'];

  return (
    <header className="bg-[#1a1f2e] border-b border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Logo e Navigation */}
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button 
            onClick={() => onCategoryChange('Todos')}
            className="flex-shrink-0 transition-opacity hover:opacity-80 cursor-pointer"
          >
            <h1 className="text-2xl tracking-[0.2em] text-white font-light">
              STELA <span className="font-normal">JOIAS</span>
            </h1>
          </button>

          {/* Menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-white" />
            ) : (
              <Menu className="h-6 w-6 text-white" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2 bg-[#1a1f2e]">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  onCategoryChange(category);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 text-sm tracking-wider transition-colors ${
                  selectedCategory === category
                    ? 'text-white bg-[#252b3f]'
                    : 'text-gray-300 hover:text-white hover:bg-[#252b3f]'
                }`}
              >
                {category.toUpperCase()}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
