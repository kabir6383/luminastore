import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Star } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden">
      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-full text-xs font-semibold text-gray-900 shadow-sm">
            {product.category}
        </div>
      </Link>
      
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-auto">
            <Link to={`/product/${product.id}`}>
                <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors line-clamp-2">
                    {product.name}
                </h3>
            </Link>
            <div className="flex items-center mb-3">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="ml-1 text-sm font-medium text-gray-600">{product.rating}</span>
                <span className="mx-1 text-gray-300">•</span>
                <span className="text-sm text-gray-400">{product.reviews} reviews</span>
            </div>
        </div>
        
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
          <p className="text-xl font-bold text-gray-900">₹{product.price.toLocaleString('en-IN')}</p>
          <button
            onClick={() => addToCart(product)}
            className="inline-flex items-center justify-center p-2.5 rounded-xl bg-gray-900 text-white hover:bg-primary-600 transition-colors shadow-lg shadow-gray-200 hover:shadow-primary-500/30"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;