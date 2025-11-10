

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Heart, ShoppingCart, Trash2, Share2, Star, Package, MoveRight, Plus } from 'lucide-react';

interface WishlistProps {
  [key: string]: any; // Accept any prop for flexibility
  className?: string;
}

const Wishlist: React.FC<WishlistProps> = ({ wishlists, className, onRemoveFromWishlist, onAddToCart }) => {
  const wishlistData = wishlists || {};
  const wishlist = wishlistData.wishlist || wishlists?.wishlist || ([] as any[]);

  const [items, setItems] = useState(wishlist.items || []);

  const addToCartText = wishlists?.addToCartText || '';
  const removeText = wishlists?.removeText || '';
  const shareWishlistText = wishlists?.shareWishlistText || ([] as any[]);
  const emptyWishlistTitle = wishlists?.emptyWishlistTitle || ([] as any[]);
  const emptyWishlistDescription = wishlists?.emptyWishlistDescription || ([] as any[]);
  const browseProductsText = wishlists?.browseProductsText || ([] as any[]);
  const itemsText = wishlists?.itemsText || ([] as any[]);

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

  const removeItem = (itemId: number) => {
    setItems(items.filter((item: any) => item.id !== itemId));
    console.log('Removed item:', itemId);
  };

  const addToCart = (item: any) => {
    console.log('Adding to cart:', item);
  };

  const shareWishlist = () => {
    console.log('Sharing wishlist');
  };

  const viewDetails = (item: any) => {
    console.log('Viewing details:', item);
  };

  return (
    <>
<div className="wishlist-container p-6">
        <div className="wishlist-header flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">My Wishlist</h1>
            <p className="text-gray-600 mt-1">{items.length} {itemsText}</p>
          </div>
          {items.length > 0 && (
            <Button onClick={shareWishlist} variant="outline">
              <Share2 className="w-4 h-4 mr-2" />
              {shareWishlistText}
            </Button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="empty-state">
            <Heart className="empty-icon" />
            <h2 className="text-2xl font-semibold mb-2">{emptyWishlistTitle}</h2>
            <p className="text-gray-600 mb-6">{emptyWishlistDescription}</p>
            <Button>{browseProductsText}</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item: any) => (
              <Card key={item.id} className="wishlist-item">
                <div className="item-image-container h-64" onClick={() => viewDetails(item)}>
                  {item.discount && (
                    <Badge className="item-badge">-{item.discount}%</Badge>
                  )}
                  <img
                    src={item.image || '/api/placeholder/300/300'}
                    alt={item.name}
                    className="item-image cursor-pointer hover:scale-105 transition-transform"
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2 truncate">{item.name}</h3>
                  {item.brand && (
                    <p className="text-sm text-gray-600 mb-2">{item.brand}</p>
                  )}
                  {item.rating && (
                    <div className="flex items-center gap-1 mb-3">
                      {getRatingStars(item.rating)}
                      <span className="text-sm text-gray-500 ml-1">
                        {item.rating} ({item.reviewCount})
                      </span>
                    </div>
                  )}
                  <div className="price-container mb-4">
                    <span className="text-xl font-bold">{formatPrice(item.price)}</span>
                    {item.originalPrice && item.originalPrice > item.price && (
                      <span className="original-price">{formatPrice(item.originalPrice)}</span>
                    )}
                  </div>
                  {!item.inStock && (
                    <Badge variant="outline" className="text-red-600 mb-3">
                      Out of Stock
                    </Badge>
                  )}
                  <div className="item-actions">
                    <Button
                      className="flex-1"
                      onClick={() => addToCart(item)}
                      disabled={!item.inStock}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      {addToCartText}
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => removeItem(item.id)}
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Wishlist;
    