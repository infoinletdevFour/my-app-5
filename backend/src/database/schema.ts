/**
 * Database Schema Definition
 * Using Fluxez SDK's migration system
 */

export const schema = {
  cart: {
    columns: [
      { name: 'id', type: 'uuid', primaryKey: true, unique: true, default: null },
      { name: 'user_id', type: 'uuid', nullable: false, default: null },
      { name: 'created_at', type: 'timestamptz', nullable: false, default: null },
      { name: 'updated_at', type: 'timestamptz', nullable: false, default: null }
    ],
    indexes: [
      { name: 'idx_cart_user_id', columns: ['user_id'] }
    ]
  },
  cart_items: {
    columns: [
      { name: 'id', type: 'uuid', primaryKey: true, unique: true, default: null },
      { name: 'cart_id', type: 'uuid', nullable: false, default: null },
      { name: 'product_id', type: 'uuid', nullable: false, default: null },
      { name: 'quantity', type: 'integer', nullable: false, default: 1 },
      { name: 'price_at_add', type: 'numeric', nullable: false, default: null },
      { name: 'created_at', type: 'timestamptz', nullable: false, default: null },
      { name: 'updated_at', type: 'timestamptz', nullable: false, default: null }
    ],
    indexes: [
      { name: 'idx_cart_items_cart_id', columns: ['cart_id'] },
      { name: 'idx_cart_items_product_id', columns: ['product_id'] }
    ]
  },
  products: {
    columns: [
      { name: 'id', type: 'uuid', primaryKey: true, unique: true, default: null },
      { name: 'name', type: 'string', nullable: false, default: null },
      { name: 'description', type: 'text', nullable: true, default: null },
      { name: 'price', type: 'numeric', nullable: false, default: null },
      { name: 'original_price', type: 'numeric', nullable: true, default: null },
      { name: 'image_url', type: 'string', nullable: true, default: null },
      { name: 'rating', type: 'numeric', nullable: true, default: 0 },
      { name: 'reviews_count', type: 'integer', nullable: true, default: 0 },
      { name: 'in_stock', type: 'boolean', nullable: false, default: true },
      { name: 'category_id', type: 'uuid', nullable: true, default: null },
      { name: 'is_featured', type: 'boolean', nullable: true, default: false },
      { name: 'created_at', type: 'timestamptz', nullable: false, default: null },
      { name: 'updated_at', type: 'timestamptz', nullable: false, default: null },
      { name: 'images', type: 'jsonb', nullable: true, default: null },
      { name: 'specifications', type: 'jsonb', nullable: true, default: null },
      { name: 'stock', type: 'integer', nullable: false, default: null }
    ],
    indexes: [
      { name: 'idx_products_category_id', columns: ['category_id'] },
      { name: 'idx_products_is_featured', columns: ['is_featured'] },
      { name: 'idx_products_created_at', columns: ['created_at'] }
    ]
  },
  categories: {
    columns: [
      { name: 'id', type: 'uuid', primaryKey: true, unique: true, default: null },
      { name: 'name', type: 'string', nullable: false, default: null },
      { name: 'slug', type: 'string', nullable: false, unique: true, default: null },
      { name: 'parent_id', type: 'uuid', nullable: true, default: null },
      { name: 'created_at', type: 'timestamptz', nullable: false, default: null }
    ]
  },
  orders: {
    columns: [
      { name: 'id', type: 'uuid', primaryKey: true, unique: true, default: null },
      { name: 'user_id', type: 'uuid', nullable: false, default: null },
      { name: 'order_number', type: 'string', nullable: false, unique: true, default: null },
      { name: 'status', type: 'string', nullable: false, default: 'pending' },
      { name: 'subtotal', type: 'numeric', nullable: false, default: null },
      { name: 'shipping_cost', type: 'numeric', nullable: false, default: 0 },
      { name: 'tax', type: 'numeric', nullable: false, default: 0 },
      { name: 'discount', type: 'numeric', nullable: false, default: 0 },
      { name: 'total', type: 'numeric', nullable: false, default: null },
      { name: 'shipping_address', type: 'jsonb', nullable: false, default: null },
      { name: 'billing_address', type: 'jsonb', nullable: false, default: null },
      { name: 'payment_method', type: 'string', nullable: false, default: null },
      { name: 'payment_status', type: 'string', nullable: false, default: 'pending' },
      { name: 'notes', type: 'text', nullable: true, default: null },
      { name: 'created_at', type: 'timestamptz', nullable: false, default: null },
      { name: 'updated_at', type: 'timestamptz', nullable: false, default: null },
      { name: 'tracking_number', type: 'string', nullable: true, default: null },
      { name: 'estimated_delivery', type: 'timestamptz', nullable: true, default: null }
    ],
    indexes: [
      { name: 'idx_orders_user_id', columns: ['user_id'] },
      { name: 'idx_orders_status', columns: ['status'] },
      { name: 'idx_orders_order_number', columns: ['order_number'] },
      { name: 'idx_orders_created_at', columns: ['created_at'] }
    ]
  },
  order_items: {
    columns: [
      { name: 'id', type: 'uuid', primaryKey: true, unique: true, default: null },
      { name: 'order_id', type: 'uuid', nullable: false, default: null },
      { name: 'product_id', type: 'uuid', nullable: false, default: null },
      { name: 'quantity', type: 'integer', nullable: false, default: null },
      { name: 'price_at_order', type: 'numeric', nullable: false, default: null },
      { name: 'subtotal', type: 'numeric', nullable: false, default: null },
      { name: 'created_at', type: 'timestamptz', nullable: false, default: null }
    ],
    indexes: [
      { name: 'idx_order_items_order_id', columns: ['order_id'] },
      { name: 'idx_order_items_product_id', columns: ['product_id'] }
    ]
  },
  order_status_history: {
    columns: [
      { name: 'id', type: 'uuid', primaryKey: true, unique: true, default: null },
      { name: 'order_id', type: 'uuid', nullable: false, default: null },
      { name: 'status', type: 'string', nullable: false, default: null },
      { name: 'note', type: 'text', nullable: true, default: null },
      { name: 'created_at', type: 'timestamptz', nullable: false, default: null }
    ],
    indexes: [
      { name: 'idx_order_status_history_order_id', columns: ['order_id'] },
      { name: 'idx_order_status_history_created_at', columns: ['created_at'] }
    ]
  },
  product_filters: {
    columns: [
      { name: 'id', type: 'uuid', primaryKey: true, unique: true, default: null },
      { name: 'filter_type', type: 'string', nullable: false, default: null },
      { name: 'filter_name', type: 'string', nullable: false, default: null },
      { name: 'filter_values', type: 'jsonb', nullable: false, default: null }
    ]
  },
  shipping_methods: {
    columns: [
      { name: 'id', type: 'uuid', primaryKey: true, unique: true, default: null },
      { name: 'name', type: 'string', nullable: false, default: null },
      { name: 'description', type: 'text', nullable: true, default: null },
      { name: 'cost', type: 'numeric', nullable: false, default: null },
      { name: 'estimated_days', type: 'string', nullable: true, default: null },
      { name: 'active', type: 'boolean', nullable: false, default: true },
      { name: 'created_at', type: 'timestamptz', nullable: false, default: null }
    ],
    indexes: [
      { name: 'idx_shipping_methods_active', columns: ['active'] }
    ]
  },
  wishlists: {
    columns: [
      { name: 'id', type: 'uuid', primaryKey: true, unique: true, default: null },
      { name: 'user_id', type: 'uuid', nullable: false, default: null },
      { name: 'product_id', type: 'uuid', nullable: false, default: null },
      { name: 'created_at', type: 'timestamptz', nullable: false, default: null }
    ],
    indexes: [
      { name: 'idx_wishlists_user_id', columns: ['user_id'] },
      { name: 'idx_wishlists_product_id', columns: ['product_id'] }
    ]
  },
  recently_viewed: {
    columns: [
      { name: 'id', type: 'uuid', primaryKey: true, unique: true, default: null },
      { name: 'user_id', type: 'uuid', nullable: true, default: null },
      { name: 'product_id', type: 'uuid', nullable: false, default: null },
      { name: 'viewed_at', type: 'timestamptz', nullable: false, default: null }
    ],
    indexes: [
      { name: 'idx_recently_viewed_user_id', columns: ['user_id'] },
      { name: 'idx_recently_viewed_product_id', columns: ['product_id'] },
      { name: 'idx_recently_viewed_viewed_at', columns: ['viewed_at'] }
    ]
  },
  product_images: {
    columns: [
      { name: 'id', type: 'uuid', primaryKey: true, unique: true, default: null },
      { name: 'product_id', type: 'uuid', nullable: false, default: null },
      { name: 'image_url', type: 'string', nullable: false, default: null },
      { name: 'alt_text', type: 'string', nullable: true, default: null },
      { name: 'sort_order', type: 'integer', nullable: false, default: 0 },
      { name: 'is_primary', type: 'boolean', nullable: true, default: false },
      { name: 'created_at', type: 'timestamptz', nullable: false, default: null }
    ],
    indexes: [
      { name: 'idx_product_images_product_id', columns: ['product_id'] },
      { name: 'idx_product_images_sort_order', columns: ['sort_order'] }
    ]
  },};

export default schema;
