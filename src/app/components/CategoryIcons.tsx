import { Gem, Circle, Heart, Droplet, Link2, Watch } from 'lucide-react';

interface CategoryIconsProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function CategoryIcons({ selectedCategory, onCategoryChange }: CategoryIconsProps) {
  const categories = [
    {
      name: 'Todos',
      icon: Gem,
    },
    {
      name: 'Anéis',
      icon: Circle,
    },
    {
      name: 'Colares',
      icon: Heart,
    },
    {
      name: 'Brincos',
      icon: Droplet,
    },
    {
      name: 'Pulseiras',
      icon: Link2,
    },
    {
      name: 'Relógios',
      icon: Watch,
    }
  ];

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white py-12 px-4 border-t border-b border-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            const isSelected = selectedCategory === category.name;
            
            return (
              <button
                key={category.name}
                onClick={() => onCategoryChange(category.name)}
                className={`
                  group relative flex flex-col items-center justify-center p-5 md:p-6 
                  transition-all duration-300 ease-out rounded-lg
                  ${isSelected 
                    ? 'bg-[#1a1f2e] shadow-xl scale-105' 
                    : 'bg-white hover:bg-gray-50 border border-gray-200 hover:border-[#d4af37]/50 hover:shadow-md'
                  }
                `}
              >
                {isSelected && (
                  <div className="absolute inset-0 rounded-lg border-2 border-[#d4af37]"></div>
                )}
                <Icon 
                  className={`w-7 h-7 md:w-8 md:h-8 mb-2 transition-all duration-300 ${
                    isSelected 
                      ? 'text-[#d4af37]' 
                      : 'text-gray-400 group-hover:text-[#1a1f2e]'
                  }`} 
                  strokeWidth={isSelected ? 2 : 1.5}
                />
                <span className={`text-xs md:text-sm font-medium transition-colors duration-300 tracking-wide ${
                  isSelected 
                    ? 'text-white' 
                    : 'text-gray-600 group-hover:text-gray-900'
                }`}>
                  {category.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
