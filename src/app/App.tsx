import { useState } from 'react';
import { Toaster } from './components/ui/sonner';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryIcons from './components/CategoryIcons';
import ProductCatalog from './components/ProductCatalog';
import ProductDetail from './components/ProductDetail';
import Footer from './components/Footer';
import { Product } from './types/product';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCatalog = () => {
    setSelectedProduct(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onCategoryChange={handleCategoryChange}
        selectedCategory={selectedCategory}
      />

      {selectedProduct ? (
        <ProductDetail
          product={selectedProduct}
          onBack={handleBackToCatalog}
        />
      ) : (
        <>
          <Hero />
          
          <CategoryIcons 
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
            <ProductCatalog
              selectedCategory={selectedCategory}
              onProductClick={handleProductClick}
            />
          </div>
        </>
      )}

      <Footer />

      <Toaster position="bottom-right" />
    </div>
  );
}
