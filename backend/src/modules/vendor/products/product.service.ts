import { Injectable, Logger, NotFoundException, BadRequestException, InternalServerErrorException, Inject } from '@nestjs/common';
import { FluxezService } from '../../fluxez/fluxez.service';
import * as crypto from 'crypto';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class ProductService {
  private readonly logger = new Logger(ProductService.name);

  constructor(
    private readonly fluxezService: FluxezService,
    private readonly eventEmitter: EventEmitter2
  ) {}

  /**
   * Find Vendor Products
   */
  async findVendorProducts(userId?: string, filters?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, ...whereConditions } = filters || {};
      const mergedConditions = { ...whereConditions, ...({ vendor_id: userId }) };

      const products = await this.fluxezService.findMany('products', mergedConditions, { limit: limit || 10, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase(), select: ['id', 'name', 'price', 'in_stock', 'image_url'] });

      // Validate data structure for product-card component
      if (products && Array.isArray(products) && products.length > 0) {
        const sampleItem = products[0];
        const missingFields = ['id', 'name', 'price', 'image_url'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-card] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return products;
    } catch (error) {
      this.handleError('find_vendor_products', error);
    }
  }

  /**
   * Create Product
   */
  async createProduct(userId?: string, createDto?: any): Promise<any> {
    try {
      const newProductResults = await this.fluxezService.insert('products', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
      });
      const newProduct = newProductResults[0];

      // Emit creation event
      this.eventEmitter.emit('products.created', {
        entity: 'products',
        id: newProduct.id
      });

      return newProduct;
    } catch (error) {
      this.handleError('create_product', error);
    }
  }

  /**
   * Update Product
   */
  async updateProduct(userId?: string, id?: string, updateDto?: any): Promise<any> {
    try {
      const updatedProductResults = await this.fluxezService.update('products', { id: id, vendor_id: userId }, { ...updateDto, updated_at: new Date(), ...(userId && { updated_by: userId }) });
      const updatedProduct = updatedProductResults[0];

      if (!updatedProduct) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('products.updated', {
        entity: 'products',
        id: id
      });

      return updatedProduct;
    } catch (error) {
      this.handleError('update_product', error);
    }
  }

  /**
   * Delete Product
   */
  async deleteProduct(userId?: string, id?: string): Promise<any> {
    try {
      // Bulk delete with where clause
      const deletedProductResults = await this.fluxezService.findMany('products', { id: id, vendor_id: userId });
      for (const item of deletedProductResults) {
        await this.fluxezService.delete('products', item.id);
      }
      const deletedProduct = { deleted: deletedProductResults.length };

      // Emit deletion event
      this.eventEmitter.emit('products.deleted', {
        entity: 'products',
        id: id
      });

      return deletedProduct;
    } catch (error) {
      this.handleError('delete_product', error);
    }
  }

  /**
   * Add To Cart
   */
  async addToCart(createDto?: any, userId?: string): Promise<any> {
    try {
      // Check if item already exists in cart
      const result_0_existingResults = await this.fluxezService.findOne('cart_items', {
        user_id: userId,
        product_id: createDto.product_id
      });
      const result_0_existingItem = result_0_existingResults[0];

      let result_0;
      if (result_0_existingItem) {
        // Increment quantity
        const result_0_updateResults = await this.fluxezService.update('cart_items', { id: result_0_existingItem.id }, {
          quantity: result_0_existingItem.quantity + (createDto.quantity || 1),
          updated_at: new Date()
        });
        result_0 = result_0_updateResults[0];
      } else {
        // Create new cart item
        const result_0_insertResults = await this.fluxezService.insert('cart_items', {
          ...createDto,
          id: crypto.randomUUID(),
          user_id: userId,
          quantity: createDto.quantity || 1,
          created_at: new Date(),
          updated_at: new Date()
        });
        result_0 = result_0_insertResults[0];
      }
      // Emit realtime event
      this.eventEmitter.emit('cart_updated', {
        room: `user_${userId}`,
        data: { status: "success" },
        timestamp: new Date(),
        userId: userId
      });

      const updatedCart = { event: 'cart_updated', emitted: true };

      return updatedCart;
    } catch (error) {
      this.handleError('add_to_cart', error);
    }
  }

  /**
   * Query Table Data
   */
  async queryTableData(userId?: string, filters?: any, pagination?: any, tableName?: any, sort?: any): Promise<any> {
    try {
      // Custom logic for dynamic
      const dynamic = await this.fluxezService.findMany('dynamic', filters || {});

      return dynamic;
    } catch (error) {
      this.handleError('query_table_data', error);
    }
  }

  /**
   * Toggle Wishlist
   */
  async toggleWishlist(userId?: string, filters?: any): Promise<any> {
    try {
      // Custom logic for wishlist_items
      const wishlistItems = await this.fluxezService.findMany('wishlist_items', filters || {});

      return wishlistItems;
    } catch (error) {
      this.handleError('toggleWishlist', error);
    }
  }

  /**
   * Find All
   */
  async findAll(userId?: string, query?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, search, filters, ...whereConditions } = query || {};
      const filterConditions = filters ? (typeof filters === 'string' ? JSON.parse(filters) : filters) : {};
      const mergedConditions = { ...whereConditions, ...filterConditions, ...({  }) };

      const products = await this.fluxezService.findMany('products', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      // Validate data structure for product-card component
      if (products && Array.isArray(products) && products.length > 0) {
        const sampleItem = products[0];
        const missingFields = ['id', 'name', 'price', 'image_url'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-card] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return products;
    } catch (error) {
      this.handleError('find_all', error);
    }
  }

  /**
   * Find One
   */
  async findOne(userId?: string, id?: string): Promise<any> {
    try {
      const productResults = await this.fluxezService.findOne('products', { id });
      const product = productResults[0];

      if (!product) {
        throw new NotFoundException('Record not found');
      }

      return product;
    } catch (error) {
      this.handleError('find_one', error);
    }
  }

  /**
   * Create
   */
  async create(userId?: string, createDto?: any): Promise<any> {
    try {
      const productResults = await this.fluxezService.insert('products', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
      });
      const product = productResults[0];

      // Emit creation event
      this.eventEmitter.emit('products.created', {
        entity: 'products',
        id: product.id
      });

      return product;
    } catch (error) {
      this.handleError('create', error);
    }
  }

  /**
   * Update
   */
  async update(userId?: string, id?: string, updateDto?: any): Promise<any> {
    try {
      const productResults = await this.fluxezService.update('products', { id: id }, { ...updateDto, updated_at: new Date(), ...(userId && { updated_by: userId }) });
      const product = productResults[0];

      if (!product) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('products.updated', {
        entity: 'products',
        id: id
      });

      return product;
    } catch (error) {
      this.handleError('update', error);
    }
  }

  /**
   * Delete
   */
  async delete(userId?: string, id?: string): Promise<any> {
    try {
      const deletedProductResults = await this.fluxezService.delete('products', id);
      const deletedProduct = deletedProductResults[0];

      if (!deletedProduct) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('products.deleted', {
        entity: 'products',
        id: id
      });

      return deletedProduct;
    } catch (error) {
      this.handleError('delete', error);
    }
  }

  /**
   * Find All Products
   */
  async findAllProducts(userId?: string, query?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, search, filters, ...whereConditions } = query || {};
      const filterConditions = filters ? (typeof filters === 'string' ? JSON.parse(filters) : filters) : {};
      const mergedConditions = { ...whereConditions, ...filterConditions, ...({  }) };

      const products = await this.fluxezService.findMany('products', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      // Validate data structure for product-card component
      if (products && Array.isArray(products) && products.length > 0) {
        const sampleItem = products[0];
        const missingFields = ['id', 'name', 'price', 'image_url'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-card] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return products;
    } catch (error) {
      this.handleError('find_all_products', error);
    }
  }


  // Event Handlers

  /**
   * Handle onEdit event
   */
  async onEdit(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('products', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onEdit',
        component_type: 'data-table',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('edit', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'edit'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onEdit', error);
    }
  }

  /**
   * Handle onDelete event
   */
  async onDelete(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('products', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onDelete',
        component_type: 'data-table',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('delete', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'delete'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onDelete', error);
    }
  }

  /**
   * Add item to cart
   */
  async onAddToCart(dto: any, user: any): Promise<any> {
    try {
      // Check product availability
      const productResults = await this.fluxezService.findOne('products', { id: dto.productId });
      const product = productResults[0];

      if (!product) {
        throw new NotFoundException('Product not found');
      }

      if (!product.in_stock || product.stock_quantity < (dto.quantity || 1)) {
        throw new BadRequestException('Product not available in requested quantity');
      }

      // Check if item already exists in cart
      const existingResults = await this.fluxezService.findOne('cart_items', {
        user_id: user.id,
        product_id: dto.productId,
        variant: dto.variant || null
      });
      const existingItem = existingResults[0];

      let result;
      if (existingItem) {
        // Update existing cart item quantity
        const updateResults = await this.fluxezService.update('cart_items',
          { id: existingItem.id },
          {
            quantity: existingItem.quantity + (dto.quantity || 1),
            updated_at: new Date()
          }
        );
        result = updateResults[0];
      } else {
        // Create new cart item
        const insertResults = await this.fluxezService.insert('cart_items', {
          id: crypto.randomUUID(),
          user_id: user.id,
          product_id: dto.productId,
          quantity: dto.quantity || 1,
          variant: dto.variant,
          price: product.price,
          metadata: dto.metadata,
          created_at: new Date(),
          updated_at: new Date()
        });
        result = insertResults[0];
      }

      // Get updated cart totals
      const cartResults = await this.fluxezService.findMany('cart_items', { user_id: user.id });
      const cartTotal = cartResults.reduce((sum, item) => sum + (item.price * item.quantity), 0);

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('addtocart', {
        room: user ? `user_${user.id}` : 'public',
        data: result,
        timestamp: new Date(),
        userId: user?.id,
        event: 'addtocart'
      });
    }

      return {
        success: true,
        message: 'Item added to cart successfully',
        data: {
          cartItem: result,
          cartTotal,
          cartCount: cartResults.length
        }
      };
    } catch (error) {
      this.handleError('onAddToCart', error);
    }
  }

  // Helper methods
  private handleError(operation: string, error: any): never {
    this.logger.error(`${operation} failed:`, error);
    throw new InternalServerErrorException(`${operation} failed`);
  }

  private validateData(data: any, requiredFields: string[]): void {
    for (const field of requiredFields) {
      if (!data[field]) {
        throw new BadRequestException(`Missing required field: ${field}`);
      }
    }
  }
}
