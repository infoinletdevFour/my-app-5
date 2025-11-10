import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  variant?: string;
  metadata?: Record<string, any>;
}

interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  incrementQuantity: (id: string) => void;
  decrementQuantity: (id: string) => void;
  getItemQuantity: (id: string) => number;
  hasItem: (id: string) => boolean;
}

const calculateTotal = (items: CartItem[]): number => {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

const calculateItemCount = (items: CartItem[]): number => {
  return items.reduce((sum, item) => sum + item.quantity, 0);
};

const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      itemCount: 0,

      addItem: (item) => {
        set((state) => {
          const existingItem = state.items.find((i) => i.id === item.id);

          let newItems: CartItem[];
          if (existingItem) {
            // Update quantity if item exists
            newItems = state.items.map((i) =>
              i.id === item.id
                ? { ...i, quantity: i.quantity + (item.quantity || 1) }
                : i
            );
          } else {
            // Add new item
            newItems = [
              ...state.items,
              { ...item, quantity: item.quantity || 1 } as CartItem,
            ];
          }

          return {
            items: newItems,
            total: calculateTotal(newItems),
            itemCount: calculateItemCount(newItems),
          };
        });
      },

      removeItem: (id) => {
        set((state) => {
          const newItems = state.items.filter((item) => item.id !== id);
          return {
            items: newItems,
            total: calculateTotal(newItems),
            itemCount: calculateItemCount(newItems),
          };
        });
      },

      updateQuantity: (id, quantity) => {
        set((state) => {
          if (quantity <= 0) {
            // Remove item if quantity is 0 or negative
            const newItems = state.items.filter((item) => item.id !== id);
            return {
              items: newItems,
              total: calculateTotal(newItems),
              itemCount: calculateItemCount(newItems),
            };
          }

          const newItems = state.items.map((item) =>
            item.id === id ? { ...item, quantity } : item
          );

          return {
            items: newItems,
            total: calculateTotal(newItems),
            itemCount: calculateItemCount(newItems),
          };
        });
      },

      clearCart: () => {
        set({ items: [], total: 0, itemCount: 0 });
      },

      incrementQuantity: (id) => {
        const item = get().items.find((i) => i.id === id);
        if (item) {
          get().updateQuantity(id, item.quantity + 1);
        }
      },

      decrementQuantity: (id) => {
        const item = get().items.find((i) => i.id === id);
        if (item) {
          get().updateQuantity(id, Math.max(0, item.quantity - 1));
        }
      },

      getItemQuantity: (id) => {
        const item = get().items.find((i) => i.id === id);
        return item ? item.quantity : 0;
      },

      hasItem: (id) => {
        return get().items.some((i) => i.id === id);
      },
    }),
    {
      name: 'shopping-cart-storage',
      partialize: (state) => ({
        items: state.items,
      }),
      // Recalculate total and itemCount on rehydration
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.total = calculateTotal(state.items);
          state.itemCount = calculateItemCount(state.items);
        }
      },
    }
  )
);

export const useCart = () => {
  const store = useCartStore();

  return {
    items: store.items,
    total: store.total,
    itemCount: store.itemCount,
    addItem: store.addItem,
    removeItem: store.removeItem,
    updateQuantity: store.updateQuantity,
    clearCart: store.clearCart,
    incrementQuantity: store.incrementQuantity,
    decrementQuantity: store.decrementQuantity,
    getItemQuantity: store.getItemQuantity,
    hasItem: store.hasItem,
  };
};

// Helper functions for API integration
export const createCartItemFromProduct = (product: any): Omit<CartItem, 'quantity'> => {
  return {
    id: product.id || product._id || String(product.productId),
    name: product.name || product.title || 'Product',
    price: parseFloat(product.price) || 0,
    image: product.image || product.thumbnail || product.imageUrl,
    variant: product.variant || product.selectedVariant,
    metadata: {
      sku: product.sku,
      category: product.category,
      ...product.metadata,
    },
  };
};
