

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Star, StarHalf, ShoppingCart, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  backgroundColor: string;
}

interface ProductGridProps {
  [key: string]: any; // Accept any prop for flexibility
  className?: string;
  gap?: string;
  showFilters?: boolean;
}

const ProductGridComponent: React.FC<ProductGridProps> = ({
  products,
  onProductClick,
  className
}) => {
  // Normalize data structure - handle both array and object with products property
  const productsList = Array.isArray(products)
    ? products
    : (products?.products || products?.items || []);

  const shopNowText = products?.shopNowText || '';

  const handleShopNow = (product: Product) => {
    if (onProductClick) {
      onProductClick(product);
    }
  };

  const ProductImage = ({ image, bg }: { image: string; bg: string }) => {
    return (
      <div className="w-full h-48 overflow-hidden rounded-t-lg">
        <img
          src={image}
          alt="Product"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
    );
  };

  return (
    <div className={cn("min-h-screen bg-white dark:bg-gray-900 transition-colors", className)}>
      <div className="p-4 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productsList.map((product: Product) => (
              <div key={product.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden group hover:shadow-md transition-shadow">
              <ProductImage image={product.image_url || product.image} bg={product.backgroundColor} />
              
              <div className="p-4 text-center">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                  {product.name}
                </h3>

                <div className="flex items-center justify-center space-x-2 mb-4">
                  {(product.original_price || product.originalPrice) && (
                    <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                      ${parseFloat(product.original_price || product.originalPrice).toFixed(2)}
                    </span>
                  )}
                  <span className="text-xl font-bold text-gray-900 dark:text-white">
                    ${parseFloat(product.price).toFixed(2)}
                  </span>
                </div>

                <Button
                  variant="outline"
                  className="w-full border-gray-800 dark:border-gray-600 text-gray-800 dark:text-gray-200 hover:bg-gray-800 hover:text-white dark:hover:bg-gray-700"
                  onClick={() => handleShopNow(product)}
                >
                  {shopNowText}
                </Button>
              </div>
            </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductGridComponent;
    