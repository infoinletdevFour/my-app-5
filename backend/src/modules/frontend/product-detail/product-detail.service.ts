import { Injectable, Logger, NotFoundException, BadRequestException, InternalServerErrorException, Inject } from '@nestjs/common';
import { FluxezService } from '../../fluxez/fluxez.service';
import * as crypto from 'crypto';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class ProductDetailService {
  private readonly logger = new Logger(ProductDetailService.name);

  constructor(
    private readonly fluxezService: FluxezService,
    private readonly eventEmitter: EventEmitter2
  ) {}

  /**
   * Find Product By Id
   */
  async findProductById(productId?: any): Promise<any> {
    try {
      // TODO: Implement find logic
      const result = null;

      return result;
    } catch (error) {
      this.handleError('find_product_by_id', error);
    }
  }

  /**
   * Find Product Reviews
   */
  async findProductReviews(productId?: any, page?: any, limit?: any): Promise<any> {
    try {
      const result = await this.fluxezService.findMany('order_items', { product_id: "productId" }, { select: ['id', 'product_id', 'quantity', 'price_at_order'] });

      // Validate data structure for product-detail-page component
      if (result && Array.isArray(result) && result.length > 0) {
        const sampleItem = result[0];
        const missingFields = ['id', 'name', 'description', 'price', 'image_url', 'stock'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-detail-page] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for product-detail-page component
      if (result && Array.isArray(result) && result.length > 0) {
        const sampleItem = result[0];
        const missingFields = ['id', 'product_id', 'user_id', 'rating', 'comment', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-detail-page] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return result;
    } catch (error) {
      this.handleError('find_product_reviews', error);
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
   * Find All
   */
  async findAll(query?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, search, filters, ...whereConditions } = query || {};
      const filterConditions = filters ? (typeof filters === 'string' ? JSON.parse(filters) : filters) : {};
      const mergedConditions = { ...whereConditions, ...filterConditions, ...({  }) };

      const productDetails = await this.fluxezService.findMany('product_details', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      // Validate data structure for product-detail-page component
      if (productDetails && Array.isArray(productDetails) && productDetails.length > 0) {
        const sampleItem = productDetails[0];
        const missingFields = ['id', 'name', 'description', 'price', 'image_url', 'stock'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-detail-page] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for product-detail-page component
      if (productDetails && Array.isArray(productDetails) && productDetails.length > 0) {
        const sampleItem = productDetails[0];
        const missingFields = ['id', 'product_id', 'user_id', 'rating', 'comment', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-detail-page] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return productDetails;
    } catch (error) {
      this.handleError('find_all', error);
    }
  }

  /**
   * Find One
   */
  async findOne(id?: string): Promise<any> {
    try {
      const productDetailResults = await this.fluxezService.findOne('product_details', { id });
      const productDetail = productDetailResults[0];

      if (!productDetail) {
        throw new NotFoundException('Record not found');
      }

      return productDetail;
    } catch (error) {
      this.handleError('find_one', error);
    }
  }

  /**
   * Create
   */
  async create(createDto?: any): Promise<any> {
    try {
      const productDetailResults = await this.fluxezService.insert('product_details', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date()
      });
      const productDetail = productDetailResults[0];

      // Emit creation event
      this.eventEmitter.emit('product_details.created', {
        entity: 'product_details',
        id: productDetail.id
      });

      return productDetail;
    } catch (error) {
      this.handleError('create', error);
    }
  }

  /**
   * Update
   */
  async update(id?: string, updateDto?: any): Promise<any> {
    try {
      const productDetailResults = await this.fluxezService.update('product_details', { id: id }, { ...updateDto, updated_at: new Date() });
      const productDetail = productDetailResults[0];

      if (!productDetail) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('product_details.updated', {
        entity: 'product_details',
        id: id
      });

      return productDetail;
    } catch (error) {
      this.handleError('update', error);
    }
  }

  /**
   * Delete
   */
  async delete(id?: string): Promise<any> {
    try {
      const deletedProductDetailResults = await this.fluxezService.delete('product_details', id);
      const deletedProductDetail = deletedProductDetailResults[0];

      if (!deletedProductDetail) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('product_details.deleted', {
        entity: 'product_details',
        id: id
      });

      return deletedProductDetail;
    } catch (error) {
      this.handleError('delete', error);
    }
  }


  // Event Handlers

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
   * Handle onToggleWishlist event
   */
  async onToggleWishlist(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('products', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onToggleWishlist',
        component_type: 'product-detail-page',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('togglewishlist', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'togglewishlist'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onToggleWishlist', error);
    }
  }

  /**
   * Handle onWriteReview event
   */
  async onWriteReview(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('products', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onWriteReview',
        component_type: 'product-detail-page',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('writereview', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'writereview'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onWriteReview', error);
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
