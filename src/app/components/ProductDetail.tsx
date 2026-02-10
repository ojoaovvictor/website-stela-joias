import { ArrowLeft, Package, ShoppingBag } from 'lucide-react';
import { Product } from '../types/product';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
}

export default function ProductDetail({ product, onBack }: ProductDetailProps) {
  const whatsappMessage = encodeURIComponent(
    `Olá! Gostaria de solicitar a encomenda do produto ${product.name} (${product.code}).`
  );
  const whatsappLink = `https://wa.me/55997291974?text=${whatsappMessage}`;
  const discountPercent = product.discountPercent ?? 15;
  const discountedPrice = product.price * (1 - discountPercent / 100);

  return (
    <div className="min-h-screen bg-white">
      {/* Botão Voltar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors group"
        >
          <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm tracking-wider">VOLTAR</span>
        </button>
      </div>

      {/* Conteúdo do Produto */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Galeria de Imagens */}
          <div className="space-y-4">
            <div className="aspect-[3/4] bg-gray-100 overflow-hidden">
              <ImageWithFallback
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Informações do Produto */}
          <div className="space-y-6">
            {/* Código */}
            <p className="text-sm text-gray-500 tracking-wider">{product.code}</p>

            {/* Nome */}
            <h1 className="text-4xl text-gray-900">
              {product.name}
            </h1>

            {/* Preço */}
            <div className="flex items-center gap-4">
              <p className="text-3xl text-gray-900 tracking-wide">
                R$ {discountedPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </p>
              <span className="text-sm text-green-700 border border-green-200 px-3 py-1 tracking-wider">
                {discountPercent}% OFF
              </span>
            </div>
            <p className="text-base text-gray-400 line-through">
              R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>

            {/* Categoria */}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Package className="h-4 w-4" />
              <span>Categoria: {product.category}</span>
            </div>

            {/* Disponibilidade */}
            <div className="bg-gray-50 p-4 border border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm tracking-wider text-gray-700">DISPONIBILIDADE</span>
                <span className="text-sm font-medium text-green-700">
                  {product.stockQuantity} {product.stockQuantity === 1 ? 'UNIDADE' : 'UNIDADES'} EM ESTOQUE
                </span>
              </div>
            </div>

            {/* Descrição */}
            <div className="space-y-3 pt-4">
              <h2 className="text-sm tracking-wider text-gray-900">DESCRIÇÃO</h2>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Especificações */}
            <div className="space-y-3 pt-4 border-t border-gray-200">
              <h2 className="text-sm tracking-wider text-gray-900">ESPECIFICAÇÕES</h2>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Material:</span>
                  <span className="text-gray-900">{product.material}</span>
                </div>
                {product.weight && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Peso:</span>
                    <span className="text-gray-900">{product.weight}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Botão de Encomenda */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-[#1a1f2e] text-white py-4 hover:bg-[#252b3f] transition-colors flex items-center justify-center gap-3 mt-8 shadow-lg"
            >
              <ShoppingBag className="h-5 w-5" />
              <span className="tracking-wider">SOLICITAR ENCOMENDA</span>
            </a>

            {/* Informação Adicional */}
            <p className="text-xs text-gray-500 text-center pt-4">
              Ao solicitar, você receberá um contato personalizado para finalizar sua compra
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
