

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart, ShoppingCart, Eye, Star, Check, Plus, Share2, Shield, Truck, RefreshCw } from 'lucide-react';

interface ProductCardProps {
  products?: any;
  products?: any;
  className?: string;
  onAddToCart?: (product: any) => void;
  onProductClick?: (product: any) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ products: dataProp, products: productsProp, className }) => {
  const productData = dataProp || {};
  // Support both product (single) and products (array) props
  const products = productsProp || productData.products || (dataProp ? [dataProp] : null) || products?.products || ([] as any[]);

  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [wishlist, setWishlist] = useState<any[]>([]);

  const addToCartText = products?.addToCartText || '';
  const outOfStockText = products?.outOfStockText || '';

  const formatPrice = (price: number | string) => {
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2}).format(numPrice);
  };
  const getRatingStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

    return (
      <>
        {Array(fullStars).fill(0).map((_, i) => (
          <Star key={`full-${i}`} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
        ))}
        {hasHalf && <Star key="half" className="w-3 h-3 fill-yellow-400/50 text-yellow-400" />}
        {Array(emptyStars).fill(0).map((_, i) => (
          <Star key={`empty-${i}`} className="w-3 h-3 text-gray-300" />
        ))}
      </>
    );
  };

  const toggleWishlist = (productId: any) => {
    setWishlist(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
    console.log('Wishlist toggled for product:', productId);
  };

  const addToCart = (product: any) => {
    console.log('Adding to cart:', product);
  };

  const quickView = (product: any) => {
    console.log('Quick view:', product);
  };

  return (
    <>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4">
        {products.map((product: any) => {
          const productId = products?.id || products?._id;
          const name = products?.name || '';
          const price = products?.price || '';
          const originalPrice = products?.originalPrice || '';
          const image = products?.image || '';
          const description = products?.description || '';
          const productRating = products?.rating || '';
          const reviewCount = products?.reviewCount || '';
          const discount = products?.discount || '';
          const badge = products?.badge || '';
          const inStock = products?.inStock || '';

          return (
            <Card
              key={productId}
              className="product-card hover:shadow-xl cursor-pointer"
              onMouseEnter={() => setHoveredProduct(productId)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <div className="product-image-container h-64 bg-gray-100">
                {badge && (
                  <Badge className="product-badge bg-red-500 text-white">
                    {badge}
                  </Badge>
                )}
                <img
                  src={image || '/api/placeholder/300/300'}
                  alt={name}
                  className="product-image hover:scale-110"
                />
                {hoveredProduct === productId && (
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center gap-2 product-actions">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(productId);
                      }}
                      className="action-button"
                    >
                      <Heart
                        className={`w-4 h-4 ${wishlist.includes(productId) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
                      />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product);
                      }}
                      className="action-button"
                    >
                      <ShoppingCart className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        quickView(product);
                      }}
                      className="action-button"
                    >
                      <Eye className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                )}
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2 truncate">{name}</h3>
                {description && (
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{description}</p>
                )}
                {productRating && (
                  <div className="flex items-center gap-1 mb-3">
                    {getRatingStars(productRating)}
                    <span className="text-sm text-gray-500">
                      {productRating} {reviewCount && `(${reviewCount})`}
                    </span>
                  </div>
                )}
                <div className="price-container mb-3">
                  <span className="text-xl font-bold">{formatPrice(price)}</span>
                  {originalPrice && originalPrice > price && (
                    <>
                      <span className="original-price">{formatPrice(originalPrice)}</span>
                      {discount && (
                        <span className="discount-percentage">-{discount}%</span>
                      )}
                    </>
                  )}
                </div>
                <Button
                  className="w-full"
                  onClick={() => addToCart(product)}
                  disabled={!inStock}
                >
                  {inStock ? addToCartText : outOfStockText}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </>
  );
};

export default ProductCard;
    