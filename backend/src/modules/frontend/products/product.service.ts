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
   * Find All Products
   */
  async findAllProducts(filters?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, ...whereConditions } = filters || {};
      const mergedConditions = { ...whereConditions, ...({  }) };

      const productList = await this.fluxezService.findMany('products', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase(), select: ['id', 'name', 'price', 'image_url', 'rating', 'reviews_count', 'in_stock'] });

      // Load related data from categories
      if (productList && Array.isArray(productList)) {
        for (const item of productList) {
          if (item.category_id) {
            const categoryResults = await this.fluxezService.findMany('categories', {
              'id': item.category_id
            });
            const category = categoryResults[0];

            // Store full related object
            item.categories = category;

            // Flatten all fields from related object to parent for component compatibility
            if (category) {
              Object.keys(category).forEach(key => {
                // Don't overwrite id field
                if (key !== 'id' && key !== 'category_id') {
                  item[key] = category[key];
                }
              });
            } else {
              this.logger.warn(`Related data not found: categories for category_id=${item.category_id}`);
            }
          }
        }
      }

      // Validate data structure for product-grid component
      if (productList && Array.isArray(productList) && productList.length > 0) {
        const sampleItem = productList[0];
        const missingFields = ['id', 'name', 'price', 'image_url', 'stock', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-grid] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for product-filter-sidebar component
      if (productList && Array.isArray(productList) && productList.length > 0) {
        const sampleItem = productList[0];
        const missingFields = ['id', 'name', 'slug'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-filter-sidebar] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for product-filter-sidebar component
      if (productList && Array.isArray(productList) && productList.length > 0) {
        const sampleItem = productList[0];
        const missingFields = ['id', 'name', 'slug'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-filter-sidebar] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return productList;
    } catch (error) {
      this.handleError('find_all_products', error);
    }
  }

  /**
   * Find Products With Filters
   */
  async findProductsWithFilters(userId?: string, filters?: any): Promise<any> {
    try {
      // Custom logic for unknown
      const arrayOfProducts = await this.fluxezService.findMany('unknown', filters || {});

      return arrayOfProducts;
    } catch (error) {
      this.handleError('find_products_with_filters', error);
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
   * Find Product By Id
   */
  async findProductById(userId?: string, id?: string): Promise<any> {
    try {
      // TODO: Implement find logic
      const products = null;

      return products;
    } catch (error) {
      this.handleError('find_product_by_id', error);
    }
  }

  /**
   * Perform Search
   */
  async performSearch(query?: any, type?: any, page?: any, limit?: any): Promise<any> {
    try {
      // Custom logic for search_history
      const searchHistory = await this.fluxezService.findMany('search_history', query || {});

      return searchHistory;
    } catch (error) {
      this.handleError('perform_search', error);
    }
  }

  /**
   * Get Product Filters
   */
  async getProductFilters(categoryId?: any): Promise<any> {
    try {
      // Custom logic for products
      const products = await this.fluxezService.findMany('products', {});

      return products;
    } catch (error) {
      this.handleError('get_product_filters', error);
    }
  }

  /**
   * Find All
   */
  async findAll(query?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, search, filters, ...whereConditions } = query || {};
      const filterConditions = filters ? (typeof filters === 'string' ? JSON.parse(filters) : filters) : {};
      const mergedConditions = { ...whereConditions, ...filterConditions, ...({  }) };

      const products = await this.fluxezService.findMany('products', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      // Validate data structure for product-grid component
      if (products && Array.isArray(products) && products.length > 0) {
        const sampleItem = products[0];
        const missingFields = ['id', 'name', 'price', 'image_url', 'stock', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-grid] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for product-filter-sidebar component
      if (products && Array.isArray(products) && products.length > 0) {
        const sampleItem = products[0];
        const missingFields = ['id', 'name', 'slug'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-filter-sidebar] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for product-filter-sidebar component
      if (products && Array.isArray(products) && products.length > 0) {
        const sampleItem = products[0];
        const missingFields = ['id', 'name', 'slug'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-filter-sidebar] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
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
  async findOne(id?: string): Promise<any> {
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
  async create(createDto?: any): Promise<any> {
    try {
      const productResults = await this.fluxezService.insert('products', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date()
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
  async update(id?: string, updateDto?: any): Promise<any> {
    try {
      const productResults = await this.fluxezService.update('products', { id: id }, { ...updateDto, updated_at: new Date() });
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
  async delete(id?: string): Promise<any> {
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
   * Update Product
   */
  async updateProduct(id?: string, updateDto?: any): Promise<any> {
    try {
      const updatedProductResults = await this.fluxezService.update('products', { id: id }, { ...updateDto, updated_at: new Date() });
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
  async deleteProduct(id?: string): Promise<any> {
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
      this.handleError('delete_product', error);
    }
  }

  /**
   * Create Product
   */
  async createProduct(createDto?: any): Promise<any> {
    try {
      const newProductResults = await this.fluxezService.insert('products', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date()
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


  // Event Handlers

  /**
   * Handle onProductClick event
   */
  async onProductClick(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('array_of_products', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onProductClick',
        component_type: 'product-grid',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('productclick', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'productclick'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onProductClick', error);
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

  /**
   * Handle onSearch event
   */
  async onSearch(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('events', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onSearch',
        component_type: 'search-bar',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('search', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'search'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onSearch', error);
    }
  }

  /**
   * Handle onFilterChange event
   */
  async onFilterChange(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('events', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onFilterChange',
        component_type: 'product-filter-sidebar',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('filterchange', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'filterchange'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onFilterChange', error);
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
