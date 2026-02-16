import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Truck, ShieldCheck } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | undefined>(undefined);

  useEffect(() => {
    // Scroll to top when product changes
    window.scrollTo(0, 0);
    
    const found = MOCK_PRODUCTS.find(p => p.id === id);
    setProduct(found);
  }, [id]);

  if (!product) {
    return <div className="text-center py-20">Product not found</div>;
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-16 lg:items-start">
          {/* Image */}
          <div className="flex flex-col-reverse">
            <div className="aspect-square w-full overflow-hidden rounded-2xl bg-gray-100 object-cover shadow-lg">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Info */}
          <div className="mt-10 px-4 sm:mt-16 sm:px-0 lg:mt-0">
            <div className="mb-6">
                <span className="inline-flex items-center rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700 mb-2">
                  {product.category}
                </span>
                <h1 className="text-4xl font-bold tracking-tight text-gray-900">{product.name}</h1>
                
                <div className="mt-3 flex items-center">
                    <div className="flex items-center">
                        {[0, 1, 2, 3, 4].map((rating) => (
                        <Star
                            key={rating}
                            className={`h-5 w-5 ${
                            product.rating > rating ? 'text-yellow-400 fill-current' : 'text-gray-200'
                            }`}
                        />
                        ))}
                    </div>
                    <p className="ml-3 text-sm text-gray-500">{product.rating} out of 5 stars</p>
                    <p className="ml-2 text-sm text-gray-400">({product.reviews} reviews)</p>
                </div>
            </div>

            <div className="mt-6">
              <h3 className="sr-only">Description</h3>
              <p className="text-base text-gray-700 leading-relaxed">{product.description}</p>
            </div>

            <div className="mt-8 flex items-end gap-4">
                <p className="text-4xl font-bold tracking-tight text-gray-900">₹{product.price.toLocaleString('en-IN')}</p>
                <p className="text-sm text-gray-500 mb-1">INR</p>
            </div>

            <div className="mt-10 flex gap-x-6">
              <button
                onClick={() => addToCart(product)}
                className="flex max-w-xs flex-1 items-center justify-center rounded-xl border border-transparent bg-gray-900 px-8 py-4 text-base font-medium text-white hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-gray-50 transition-all shadow-xl shadow-gray-200 hover:shadow-primary-500/30"
              >
                Add to cart
              </button>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-x-4 border-t border-gray-200 pt-10 text-sm">
                <div className="flex items-center gap-2 text-gray-500">
                    <Truck className="w-5 h-5 text-gray-400" />
                    <span>Free shipping worldwide</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                    <ShieldCheck className="w-5 h-5 text-gray-400" />
                    <span>2 year warranty included</span>
                </div>
            </div>
          </div>
        </div>


      </div>
    </div>
  );
};

export default ProductDetails;