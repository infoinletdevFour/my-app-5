

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart, ShoppingCart, Share2, Star, Truck, RefreshCw, Shield, ZoomIn, Check, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProductDetailPageProps {
  [key: string]: any; // Accept any prop for flexibility
  className?: string;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ products, className, onAddToCart, onAddToWishlist, onShare, onSubmitReview }) => {
  // Default demo product data
  const defaultProduct = {
    id: '1',
    name: 'Premium Product',
    price: 99.99,
    originalPrice: 149.99,
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800', 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800'],
    description: 'High-quality product with amazing features',
    longDescription: 'This is a detailed description of our premium product. It features top-notch quality and exceptional craftsmanship.',
    brand: 'Premium Brand',
    category: 'Electronics',
    sku: 'PROD-001',
    rating: 4.5,
    reviewCount: 128,
    discount: 33,
    badge: 'Bestseller',
    inStock: true,
    stockCount: 50,
    variants: { colors: ['Black', 'White', 'Blue'], sizes: ['S', 'M', 'L', 'XL'] },
    features: ['Feature 1', 'Feature 2', 'Feature 3'],
    specifications: { Weight: '1.5 kg', Dimensions: '30x20x10 cm', Material: 'Premium Quality' },
    shipping: { freeShipping: true, estimatedDays: '3-5', returnPolicy: '30 days' }
  };

  const productData = products || {};
  const product = productData.product || products?.product || '' || defaultProduct;

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  const addToCartText = products?.addToCartText || '' || 'Add to Cart';
  const addToWishlistText = products?.addToWishlistText || ([] as any[]) || 'Add to Wishlist';
  const shareText = products?.shareText || '' || 'Share';
  const quantityLabel = products?.quantityLabel || '' || 'Quantity';
  const sizeLabel = products?.sizeLabel || '' || 'Size';
  const colorLabel = products?.colorLabel || '' || 'Color';
  const inStockText = products?.inStockText || '' || 'In Stock';
  const outOfStockText = products?.outOfStockText || '' || 'Out of Stock';
  const onlyLeftText = products?.onlyLeftText || '' || 'Only';
  const leftInStockText = products?.leftInStockText || '' || 'left in stock';
  const freeShippingText = products?.freeShippingText || '' || 'Free Shipping';
  const returnsText = products?.returnsText || '' || 'Easy Returns';
  const warrantyText = products?.warrantyText || '' || '1 Year Warranty';
  const descriptionTab = products?.descriptionTab || '' || 'Description';
  const specificationsTab = products?.specificationsTab || '' || 'Specifications';
  const shippingTab = products?.shippingTab || '' || 'Shipping';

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
          <Star key={`full-${i}`} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        ))}
        {hasHalf && <Star key="half" className="w-4 h-4 fill-yellow-400/50 text-yellow-400" />}
        {Array(emptyStars).fill(0).map((_, i) => (
          <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
        ))}
      </>
    );
  };

  const productId = product.id || products?.id || products?._id || '1';
  const name = product.name || products?.name || '' || 'Product Name';
  const price = product.price || products?.price || '' || 99.99;
  const originalPrice = product.originalPrice || products?.originalPrice || '' || null;
  const images = product.images || products?.images || ([] as any[]) || ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'];
  const description = product.description || products?.description || '' || 'Product description';
  const longDescription = product.longDescription || products?.longDescription || '' || description;
  const brand = product.brand || products?.brand || '' || 'Brand Name';
  const category = product.category || products?.category || '' || 'Category';
  const sku = product.sku || products?.sku || '' || 'SKU-001';
  const productRating = product.rating || products?.rating || '' || 4.5;
  const reviewCount = product.reviewCount || products?.reviewCount || '' || 0;
  const discount = product.discount || products?.discount || '' || 0;
  const badge = product.badge || products?.badge || '' || '';
  const inStock = product.inStock !== undefined ? product.inStock : (products?.inStock || '' || true);
  const stockCount = product.stockCount || products?.stockCount || '' || 10;
  const variants = product.variants || products?.variants || '' || { colors: [], sizes: [] };
  const features = product.features || products?.features || ([] as any[]) || [];
  const specifications = product.specifications || products?.specifications || '' || {};
  const shipping = product.shipping || products?.shipping || '' || {};

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart({
        productId,
        quantity,
        color: variants.colors[selectedColor],
        size: variants.sizes[selectedSize]
      });
    }
  };

  const handleAddToWishlist = () => {
    setIsWishlisted(!isWishlisted);
    if (onAddToWishlist) {
      onAddToWishlist({ productId, wishlisted: !isWishlisted });
    }
  };

  const handleShare = () => {
    if (onShare) {
      onShare({ productId, name, image: images[selectedImage] });
    }
  };

  const handleImageNavigation = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      setSelectedImage((prev) => (prev > 0 ? prev - 1 : images.length - 1));
    } else {
      setSelectedImage((prev) => (prev < images.length - 1 ? prev + 1 : 0));
    }
  };

  return (
    <>
<div className="product-detail-container p-6 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 min-h-screen">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* Image Gallery */}
          <div>
            <div className="image-gallery-container h-96 md:h-[500px] group shadow-xl rounded-xl">
              <img
                src={images[selectedImage] || '/api/placeholder/800/800'}
                alt={name}
                className="main-image"
              />
              <div className="zoom-indicator opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                <ZoomIn className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </div>
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => handleImageNavigation('prev')}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full hover:bg-white transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleImageNavigation('next')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full hover:bg-white transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className="thumbnail-grid">
                {images.map((img: any, idx: number) => (
                  <div
                    key={idx}
                    className={`thumbnail ${selectedImage === idx ? 'active' : ''}`}
                    onClick={() => setSelectedImage(idx)}
                  >
                    <img
                      src={img || '/api/placeholder/200/200'}
                      alt={`${name} ${idx + 1}`}
                      className="w-full h-20 object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              {badge && <Badge className="mb-2 bg-blue-600 dark:bg-blue-500 text-white font-semibold shadow-sm">{badge}</Badge>}
              <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900 dark:text-white">{name}</h1>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                {brand && <span className="font-medium text-gray-900 dark:text-gray-100">{brand}</span>}
                {category && <span>• {category}</span>}
                {sku && <span>• SKU: {sku}</span>}
              </div>
            </div>

            {productRating && (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {getRatingStars(productRating)}
                </div>
                <span className="font-semibold">{productRating}</span>
                {reviewCount && (
                  <span className="text-gray-500">({reviewCount} reviews)</span>
                )}
              </div>
            )}

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-4xl font-bold text-gray-900 dark:text-white">{formatPrice(price)}</span>
                {originalPrice && originalPrice > price && (
                  <>
                    <span className="text-xl line-through text-gray-400 dark:text-gray-500">{formatPrice(originalPrice)}</span>
                    <Badge variant="outline" className="bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-700 font-semibold">
                      Save {discount}%
                    </Badge>
                  </>
                )}
              </div>
              <div className="flex items-center gap-2">
                {inStock ? (
                  <Badge variant="outline" className="text-green-600 dark:text-green-400 border-green-200 dark:border-green-700 bg-green-50 dark:bg-green-900/20">
                    <Check className="w-3 h-3 mr-1" />
                    {inStockText}
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-red-600 dark:text-red-400 border-red-200 dark:border-red-700 bg-red-50 dark:bg-red-900/20">
                    {outOfStockText}
                  </Badge>
                )}
                {stockCount && stockCount < 10 && (
                  <span className="text-sm text-orange-600 dark:text-orange-400 font-medium">
                    {onlyLeftText} {stockCount} {leftInStockText}
                  </span>
                )}
              </div>
            </div>

            <Separator />

            {/* Variant Selection */}
            {variants.colors && variants.colors.length > 0 && (
              <div>
                <label className="font-medium mb-2 block">{colorLabel}</label>
                <div className="flex gap-2">
                  {variants.colors.map((color: any, idx: number) => (
                    <div
                      key={idx}
                      className={`color-swatch ${selectedColor === idx ? 'selected' : ''} ${!color.available ? 'opacity-50 cursor-not-allowed' : ''}`}
                      style={{ backgroundColor: color.hex }}
                      onClick={() => color.available && setSelectedColor(idx)}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {variants.sizes && variants.sizes.length > 0 && (
              <div>
                <label className="font-medium mb-2 block">{sizeLabel}</label>
                <div className="flex gap-2">
                  {variants.sizes.map((size: any, idx: number) => (
                    <div
                      key={idx}
                      className={`variant-option ${selectedSize === idx ? 'selected' : ''} ${!size.available ? 'unavailable' : ''}`}
                      onClick={() => size.available && setSelectedSize(idx)}
                    >
                      {size.name}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div>
              <label className="font-medium mb-2 block">{quantityLabel}</label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                className="flex-1 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold shadow-md hover:shadow-xl transition-all focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                size="lg"
                onClick={handleAddToCart}
                disabled={!inStock}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                {addToCartText}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 shadow-sm hover:shadow-md transition-all focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                onClick={handleAddToWishlist}
              >
                <Heart className={`w-5 h-5 transition-all ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600 dark:text-gray-400'}`} />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 shadow-sm hover:shadow-md transition-all focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                onClick={handleShare}
              >
                <Share2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </Button>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-3 gap-4 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-white dark:bg-gray-700 rounded-lg flex items-center justify-center mb-3 shadow-sm">
                  <Truck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">{freeShippingText}</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-white dark:bg-gray-700 rounded-lg flex items-center justify-center mb-3 shadow-sm">
                  <RefreshCw className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">{returnsText}</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-white dark:bg-gray-700 rounded-lg flex items-center justify-center mb-3 shadow-sm">
                  <Shield className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">{warrantyText}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <Card className="shadow-xl border-gray-200 dark:border-gray-800">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="w-full grid grid-cols-3 bg-gray-100 dark:bg-gray-800">
              <TabsTrigger value="description" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 data-[state=active]:text-blue-600 dark:data-[state=active]:text-blue-400 font-semibold">{descriptionTab}</TabsTrigger>
              <TabsTrigger value="specifications" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 data-[state=active]:text-blue-600 dark:data-[state=active]:text-blue-400 font-semibold">{specificationsTab}</TabsTrigger>
              <TabsTrigger value="shipping" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 data-[state=active]:text-blue-600 dark:data-[state=active]:text-blue-400 font-semibold">{shippingTab}</TabsTrigger>
            </TabsList>
            <CardContent className="mt-6 text-gray-900 dark:text-gray-100">
              <TabsContent value="description" className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-2">About this product</h3>
                  <p className="text-gray-600">{longDescription || description}</p>
                </div>
                {features && features.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Key Features</h3>
                    <ul className="space-y-2">
                      {features.map((feature: any, idx: number) => (
                        <li key={idx} className="flex items-start">
                          <Check className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </TabsContent>
              <TabsContent value="specifications">
                {Object.keys(specifications).length > 0 ? (
                  <div className="grid md:grid-cols-2 gap-4">
                    {Object.entries(specifications).map(([key, value]: [string, any]) => (
                      <div key={key} className="flex justify-between py-2 border-b">
                        <span className="font-medium">{key}</span>
                        <span className="text-gray-600">{value}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No specifications available.</p>
                )}
              </TabsContent>
              <TabsContent value="shipping" className="space-y-3">
                {shipping.standard && <p className="text-gray-600"><strong>Standard:</strong> {shipping.standard}</p>}
                {shipping.express && <p className="text-gray-600"><strong>Express:</strong> {shipping.express}</p>}
                {shipping.returns && <p className="text-gray-600"><strong>Returns:</strong> {shipping.returns}</p>}
                {shipping.warranty && <p className="text-gray-600"><strong>Warranty:</strong> {shipping.warranty}</p>}
              </TabsContent>
            </CardContent>
          </Tabs>
        </Card>
      </div>
    </>
  );
};

export default ProductDetailPage;
    