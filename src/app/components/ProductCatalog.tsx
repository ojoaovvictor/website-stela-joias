import { useEffect, useState } from 'react';
import { Product } from '../types/product';
import { fetchProducts } from '../data/mockData';
import ProductCard from './ProductCard';
import { Loader2 } from 'lucide-react';

interface ProductCatalogProps {
  selectedCategory: string;
  onProductClick: (product: Product) => void;
}

export default function ProductCatalog({ selectedCategory, onProductClick }: ProductCatalogProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    try {
      // Aqui você substituirá pela chamada à API do seu sistema de gestão
      const data = await fetchProducts();
      setProducts(data);
    } catch (error) {
      console.error('Erro ao carregar produtos:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = selectedCategory === 'Todos'
    ? products
    : products.filter(product => product.category === selectedCategory);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  if (filteredProducts.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500 tracking-wider">
          NENHUM PRODUTO DISPONÍVEL NESTA CATEGORIA
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
      {filteredProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onClick={() => onProductClick(product)}
        />
      ))}
    </div>
  );
}
