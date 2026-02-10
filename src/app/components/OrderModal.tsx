import { X } from 'lucide-react';
import { useState } from 'react';
import { Product } from '../types/product';
import { toast } from 'sonner';

interface OrderModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export default function OrderModal({ product, isOpen, onClose }: OrderModalProps) {
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    message: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Aqui você enviaria os dados para seu sistema de gestão
    console.log('Solicitação de encomenda:', {
      productId: product.id,
      productName: product.name,
      ...formData
    });

    // Simulação de sucesso
    toast.success('Solicitação enviada com sucesso! Entraremos em contato em breve.', {
      duration: 5000,
    });

    setFormData({
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      message: ''
    });
    
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl tracking-wider">SOLICITAR ENCOMENDA</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Conteúdo */}
        <div className="p-6">
          {/* Produto Info */}
          <div className="mb-6 pb-6 border-b border-gray-200">
            <p className="text-sm text-gray-500 mb-1">{product.code}</p>
            <h3 className="text-lg mb-2">{product.name}</h3>
            <p className="text-xl text-gray-900">
              R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </p>
          </div>

          {/* Formulário */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="customerName" className="block text-sm text-gray-700 mb-2 tracking-wide">
                NOME COMPLETO *
              </label>
              <input
                type="text"
                id="customerName"
                name="customerName"
                required
                value={formData.customerName}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="customerEmail" className="block text-sm text-gray-700 mb-2 tracking-wide">
                E-MAIL *
              </label>
              <input
                type="email"
                id="customerEmail"
                name="customerEmail"
                required
                value={formData.customerEmail}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="customerPhone" className="block text-sm text-gray-700 mb-2 tracking-wide">
                TELEFONE *
              </label>
              <input
                type="tel"
                id="customerPhone"
                name="customerPhone"
                required
                value={formData.customerPhone}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm text-gray-700 mb-2 tracking-wide">
                MENSAGEM (OPCIONAL)
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-gray-900 transition-colors resize-none"
                placeholder="Observações sobre a encomenda..."
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors tracking-wide"
              >
                CANCELAR
              </button>
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-gray-900 text-white hover:bg-gray-800 transition-colors tracking-wide"
              >
                ENVIAR SOLICITAÇÃO
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
