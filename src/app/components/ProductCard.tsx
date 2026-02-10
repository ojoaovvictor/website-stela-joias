import { Product } from '../types/product';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  const discountPercent = product.discountPercent ?? 15;
  const discountedPrice = product.price * (1 - discountPercent / 100);

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-white"
    >
      {/* Imagem do Produto */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 mb-4">
        <ImageWithFallback
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Badge de Disponibilidade */}
        <div className="absolute top-4 right-4">
          <span className="bg-white/90 backdrop-blur-sm px-3 py-1 text-xs tracking-wider">
            {product.stockQuantity} {product.stockQuantity === 1 ? 'UNIDADE' : 'UNIDADES'}
          </span>
        </div>
      </div>

      {/* Informações do Produto */}
      <div className="space-y-2">
        <p className="text-xs text-gray-500 tracking-wider">{product.code}</p>
        <h3 className="text-lg text-gray-900 group-hover:text-gray-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-gray-600">{product.category}</p>
        <div className="flex items-center gap-3">
          <p className="text-xl text-gray-900 tracking-wide">
            R$ {discountedPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
          </p>
          <span className="text-xs text-green-700 border border-green-200 px-2 py-1 tracking-wider">
            {discountPercent}% OFF
          </span>
        </div>
        <p className="text-sm text-gray-400 line-through">
          R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </p>
      </div>
    </div>
  );
}
