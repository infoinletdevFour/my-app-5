import { Injectable, Logger, NotFoundException, BadRequestException, InternalServerErrorException, Inject } from '@nestjs/common';
import { FluxezService } from '../../fluxez/fluxez.service';
import * as crypto from 'crypto';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class CartService {
  private readonly logger = new Logger(CartService.name);

  constructor(
    private readonly fluxezService: FluxezService,
    private readonly eventEmitter: EventEmitter2
  ) {}

  /**
   * Find Cart Items
   */
  async findCartItems(userId?: string, pagination?: any): Promise<any> {
    try {
      const result = await this.fluxezService.findMany('cart_items', { user_id: userId });

      // Validate data structure for shopping-cart component
      if (result && Array.isArray(result) && result.length > 0) {
        const sampleItem = result[0];
        const missingFields = ['id', 'user_id', 'product_id', 'quantity', 'created_at', 'updated_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: shopping-cart] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for shopping-cart component
      if (result && Array.isArray(result) && result.length > 0) {
        const sampleItem = result[0];
        const missingFields = ['id', 'name', 'price', 'stock', 'image_url'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: shopping-cart] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for basic-contact-form component
      if (result && Array.isArray(result) && result.length > 0) {
        const sampleItem = result[0];
        const missingFields = ['id', 'name', 'email', 'message', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: basic-contact-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for checkout-steps component
      if (result && Array.isArray(result) && result.length > 0) {
        const sampleItem = result[0];
        const missingFields = ['id', 'user_id', 'total_amount', 'status', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: checkout-steps] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for checkout-steps component
      if (result && Array.isArray(result) && result.length > 0) {
        const sampleItem = result[0];
        const missingFields = ['id', 'order_id', 'product_id', 'quantity', 'price'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: checkout-steps] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return result;
    } catch (error) {
      this.handleError('find_cart_items', error);
    }
  }

  /**
   * Calculate Cart Summary
   */
  async calculateCartSummary(userId?: string): Promise<any> {
    try {
      // TODO: Implement find logic
      const result = null;

      return result;
    } catch (error) {
      this.handleError('calculate_cart_summary', error);
    }
  }

  /**
   * Find User Cart
   */
  async findUserCart(userId?: string): Promise<any> {
    try {
      // TODO: Implement find logic
      const cart = null;

      return cart;
    } catch (error) {
      this.handleError('find_user_cart', error);
    }
  }

  /**
   * Add Cart Item
   */
  async addCartItem(cartId?: any, productId?: any, quantity?: any): Promise<any> {
    try {
      const cartItemsResults = await this.fluxezService.insert('cart_items', {
        ...cartId,
        id: cartId.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date()
      });
      const cartItems = cartItemsResults[0];

      // Emit creation event
      this.eventEmitter.emit('cart_items.created', {
        entity: 'cart_items',
        id: cartItems.id
      });

      return cartItems;
    } catch (error) {
      this.handleError('add_cart_item', error);
    }
  }

  /**
   * Update Cart Item Quantity
   */
  async updateCartItemQuantity(userId?: string, cartItemId?: any, quantity?: any): Promise<any> {
    try {
      const cartItemsResults = await this.fluxezService.update('cart_items', { user_id: userId }, { updated_at: new Date(), ...(userId && { updated_by: userId }) });
      const cartItems = cartItemsResults[0];

      if (!cartItems) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('cart_items.updated', {
        entity: 'cart_items',
        id: cartItemId
      });

      return cartItems;
    } catch (error) {
      this.handleError('update_cart_item_quantity', error);
    }
  }

  /**
   * Delete Cart Item
   */
  async deleteCartItem(userId?: string, cartItemId?: any): Promise<any> {
    try {
      const cartItemsResults = await this.fluxezService.delete('cart_items', cartItemId);
      const cartItems = cartItemsResults[0];

      if (!cartItems) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('cart_items.deleted', {
        entity: 'cart_items',
        id: cartItemId
      });

      return cartItems;
    } catch (error) {
      this.handleError('delete_cart_item', error);
    }
  }

  /**
   * Submit Contact Form
   */
  async submitContactForm(createDto?: any): Promise<any> {
    try {
      const contactSubmissionsResults = await this.fluxezService.insert('contact_submissions', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date()
      });
      const contactSubmissions = contactSubmissionsResults[0];

      // Emit creation event
      this.eventEmitter.emit('contact_submissions.created', {
        entity: 'contact_submissions',
        id: contactSubmissions.id
      });

      return contactSubmissions;
    } catch (error) {
      this.handleError('submitContactForm', error);
    }
  }

  /**
   * Get Checkout Data
   */
  async getCheckoutData(filters?: any): Promise<any> {
    try {
      // Get cart items with product details
      const cartItems_items = await this.fluxezService.findMany('cart_items',
        {}
      );

      // Load product details for each cart item
      for (const item of cartItems_items) {
        const productResults = await this.fluxezService.findOne('products', { id: item.product_id });
        item.product = productResults[0];
      }

      // Calculate cart summary
      const cartItems_subtotal = cartItems_items.reduce((sum, item) => {
        return sum + (item.quantity * (item.product?.price || 0));
      }, 0);

      const cartItems = {
        items: cartItems_items,
        itemCount: cartItems_items.length,
        subtotal: cartItems_subtotal,
        shipping: cartItems_subtotal > 100 ? 0 : 10,
        tax: cartItems_subtotal * 0.08,
        discount: 0,
        total: cartItems_subtotal + (cartItems_subtotal > 100 ? 0 : 10) + (cartItems_subtotal * 0.08)
      };

      return cartItems;
    } catch (error) {
      this.handleError('getCheckoutData', error);
    }
  }

  /**
   * Place Order
   */
  async placeOrder(createDto?: any): Promise<any> {
    try {
      const ordersResults = await this.fluxezService.insert('orders', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date()
      });
      const orders = ordersResults[0];

      // Emit creation event
      this.eventEmitter.emit('orders.created', {
        entity: 'orders',
        id: orders.id
      });

      return orders;
    } catch (error) {
      this.handleError('placeOrder', error);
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

      const carts = await this.fluxezService.findMany('carts', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      // Validate data structure for shopping-cart component
      if (carts && Array.isArray(carts) && carts.length > 0) {
        const sampleItem = carts[0];
        const missingFields = ['id', 'user_id', 'product_id', 'quantity', 'created_at', 'updated_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: shopping-cart] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for shopping-cart component
      if (carts && Array.isArray(carts) && carts.length > 0) {
        const sampleItem = carts[0];
        const missingFields = ['id', 'name', 'price', 'stock', 'image_url'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: shopping-cart] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for basic-contact-form component
      if (carts && Array.isArray(carts) && carts.length > 0) {
        const sampleItem = carts[0];
        const missingFields = ['id', 'name', 'email', 'message', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: basic-contact-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for checkout-steps component
      if (carts && Array.isArray(carts) && carts.length > 0) {
        const sampleItem = carts[0];
        const missingFields = ['id', 'user_id', 'total_amount', 'status', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: checkout-steps] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for checkout-steps component
      if (carts && Array.isArray(carts) && carts.length > 0) {
        const sampleItem = carts[0];
        const missingFields = ['id', 'order_id', 'product_id', 'quantity', 'price'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: checkout-steps] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return carts;
    } catch (error) {
      this.handleError('find_all', error);
    }
  }

  /**
   * Find One
   */
  async findOne(id?: string): Promise<any> {
    try {
      const cartResults = await this.fluxezService.findOne('carts', { id });
      const cart = cartResults[0];

      if (!cart) {
        throw new NotFoundException('Record not found');
      }

      return cart;
    } catch (error) {
      this.handleError('find_one', error);
    }
  }

  /**
   * Create
   */
  async create(createDto?: any): Promise<any> {
    try {
      const cartResults = await this.fluxezService.insert('carts', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date()
      });
      const cart = cartResults[0];

      // Emit creation event
      this.eventEmitter.emit('carts.created', {
        entity: 'carts',
        id: cart.id
      });

      return cart;
    } catch (error) {
      this.handleError('create', error);
    }
  }

  /**
   * Update
   */
  async update(id?: string, updateDto?: any): Promise<any> {
    try {
      const cartResults = await this.fluxezService.update('carts', { id: id }, { ...updateDto, updated_at: new Date() });
      const cart = cartResults[0];

      if (!cart) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('carts.updated', {
        entity: 'carts',
        id: id
      });

      return cart;
    } catch (error) {
      this.handleError('update', error);
    }
  }

  /**
   * Delete
   */
  async delete(id?: string): Promise<any> {
    try {
      const deletedCartResults = await this.fluxezService.delete('carts', id);
      const deletedCart = deletedCartResults[0];

      if (!deletedCart) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('carts.deleted', {
        entity: 'carts',
        id: id
      });

      return deletedCart;
    } catch (error) {
      this.handleError('delete', error);
    }
  }


  // Event Handlers

  /**
   * Handle onUpdateQuantity event
   */
  async onUpdateQuantity(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('cartItems', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onUpdateQuantity',
        component_type: 'shopping-cart',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('updatequantity', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'updatequantity'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onUpdateQuantity', error);
    }
  }

  /**
   * Handle onRemoveItem event
   */
  async onRemoveItem(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('cartItems', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onRemoveItem',
        component_type: 'shopping-cart',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('removeitem', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'removeitem'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onRemoveItem', error);
    }
  }

  /**
   * Process checkout
   */
  async onCheckout(dto: any, user: any): Promise<any> {
    try {
      // Get cart items
      const cartResults = await this.fluxezService.findMany('cart_items', { user_id: user.id });

      if (cartResults.length === 0) {
        throw new BadRequestException('Cart is empty');
      }

      // Calculate totals
      const subtotal = cartResults.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const shipping = subtotal > 100 ? 0 : 10; // Free shipping over $100
      const tax = subtotal * 0.08; // 8% tax
      const total = subtotal + shipping + tax;

      // Create order
      const orderResults = await this.fluxezService.insert('orders', {
        id: crypto.randomUUID(),
        user_id: user.id,
        subtotal,
        shipping,
        tax,
        total,
        status: 'pending',
        payment_method: dto.paymentMethod,
        shipping_address: dto.shippingAddress,
        billing_address: dto.billingAddress || dto.shippingAddress,
        coupon_code: dto.couponCode,
        created_at: new Date(),
        updated_at: new Date()
      });
      const order = orderResults[0];

      // Create order items
      for (const cartItem of cartResults) {
        await this.fluxezService.insert('order_items', {
          id: crypto.randomUUID(),
          order_id: order.id,
          product_id: cartItem.product_id,
          quantity: cartItem.quantity,
          price: cartItem.price,
          variant: cartItem.variant,
          created_at: new Date()
        });
      }

      // Clear cart - delete each item individually
      for (const item of cartResults) {
        await this.fluxezService.delete('cart_items', item.id);
      }

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('checkout', {
        room: user ? `user_${user.id}` : 'public',
        data: order,
        timestamp: new Date(),
        userId: user?.id,
        event: 'checkout'
      });
    }

      return {
        success: true,
        message: 'Order placed successfully',
        data: {
          order,
          orderNumber: order.id,
          total
        }
      };
    } catch (error) {
      this.handleError('onCheckout', error);
    }
  }

  /**
   * Handle onApplyCoupon event
   */
  async onApplyCoupon(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('coupon', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onApplyCoupon',
        component_type: 'basic-contact-form',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('applycoupon', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'applycoupon'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onApplyCoupon', error);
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
