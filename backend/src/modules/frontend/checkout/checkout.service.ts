import { Injectable, Logger, NotFoundException, BadRequestException, InternalServerErrorException, Inject } from '@nestjs/common';
import { FluxezService } from '../../fluxez/fluxez.service';
import * as crypto from 'crypto';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class CheckoutService {
  private readonly logger = new Logger(CheckoutService.name);

  constructor(
    private readonly fluxezService: FluxezService,
    private readonly eventEmitter: EventEmitter2
  ) {}

  /**
   * Get Order Summary
   */
  async getOrderSummary(userId?: string, cartId?: any): Promise<any> {
    try {
      // TODO: Implement find logic
      const result = null;

      return result;
    } catch (error) {
      this.handleError('get_order_summary', error);
    }
  }

  /**
   * Create Order
   */
  async createOrder(userId?: string, createDto?: any): Promise<any> {
    try {
      const resultResults = await this.fluxezService.insert('orders', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
      });
      const result = resultResults[0];

      // Emit creation event
      this.eventEmitter.emit('orders.created', {
        entity: 'orders',
        id: result.id
      });

      return result;
    } catch (error) {
      this.handleError('create_order', error);
    }
  }

  /**
   * Process Checkout
   */
  async processCheckout(createDto?: any, userId?: string): Promise<any> {
    try {
      this.validateData(createDto, ['user_id', 'total', 'status']);
            const result_0Results = await this.fluxezService.insert('orders', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date()
      });
      const result_0 = result_0Results[0];
      this.validateData(createDto, ['order_id', 'product_id', 'quantity', 'price']);
            const result_1Results = await this.fluxezService.insert('order_items', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date()
      });
      const result_1 = result_1Results[0];
      // Bulk delete with where clause
      const result_2Results = await this.fluxezService.findMany('cart_items', { user_id: userId });
      for (const item of result_2Results) {
        await this.fluxezService.delete('cart_items', item.id);
      }
      const result_2 = { deleted: result_2Results.length };
      // Emit realtime event
      this.eventEmitter.emit('order_placed', {
        room: 'admin',
        data: { status: "success" },
        timestamp: new Date(),
        userId: userId
      });

      const orderConfirmation = { event: 'order_placed', emitted: true };

      // Emit creation event
      this.eventEmitter.emit('orders.created', {
        entity: 'orders',
        id: result_0.id
      });

      return orderConfirmation;
    } catch (error) {
      this.handleError('process_checkout', error);
    }
  }

  /**
   * Create Order From Cart
   */
  async createOrderFromCart(userId?: string, orderData?: any): Promise<any> {
    try {
      // Custom logic for orders
      const orders = await this.fluxezService.findMany('orders', {});

      return orders;
    } catch (error) {
      this.handleError('create_order_from_cart', error);
    }
  }

  /**
   * Calculate Shipping Cost
   */
  async calculateShippingCost(userId?: string, shippingAddress?: any, items?: any): Promise<any> {
    try {
      // Custom logic for orders
      const orders = await this.fluxezService.findMany('orders', {});

      return orders;
    } catch (error) {
      this.handleError('calculate_shipping_cost', error);
    }
  }

  /**
   * Find User Addresses
   */
  async findUserAddresses(userId?: string): Promise<any> {
    try {
      const shippingAddresses = await this.fluxezService.findMany('shipping_addresses', {});

      // Validate data structure for checkout-form component
      if (shippingAddresses && Array.isArray(shippingAddresses) && shippingAddresses.length > 0) {
        const sampleItem = shippingAddresses[0];
        const missingFields = ['id', 'user_id', 'total_amount', 'status', 'shipping_address', 'billing_address', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: checkout-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for checkout-form component
      if (shippingAddresses && Array.isArray(shippingAddresses) && shippingAddresses.length > 0) {
        const sampleItem = shippingAddresses[0];
        const missingFields = ['id', 'order_id', 'product_id', 'quantity', 'price', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: checkout-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for shipping-address-form component
      if (shippingAddresses && Array.isArray(shippingAddresses) && shippingAddresses.length > 0) {
        const sampleItem = shippingAddresses[0];
        const missingFields = ['id', 'user_id', 'street', 'city', 'state', 'country', 'postal_code'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: shipping-address-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for payment-method component
      if (shippingAddresses && Array.isArray(shippingAddresses) && shippingAddresses.length > 0) {
        const sampleItem = shippingAddresses[0];
        const missingFields = ['id', 'user_id', 'type', 'last4', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: payment-method] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return shippingAddresses;
    } catch (error) {
      this.handleError('find_user_addresses', error);
    }
  }

  /**
   * Create Address
   */
  async createAddress(userId?: string, addressData?: any): Promise<any> {
    try {
      const shippingAddressesResults = await this.fluxezService.insert('shipping_addresses', {
        ...addressData,
        id: addressData.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
      });
      const shippingAddresses = shippingAddressesResults[0];

      // Emit creation event
      this.eventEmitter.emit('shipping_addresses.created', {
        entity: 'shipping_addresses',
        id: shippingAddresses.id
      });

      return shippingAddresses;
    } catch (error) {
      this.handleError('create_address', error);
    }
  }

  /**
   * Find User Payment Methods
   */
  async findUserPaymentMethods(userId?: string): Promise<any> {
    try {
      const paymentMethods = await this.fluxezService.findMany('payment_methods', {});

      // Validate data structure for checkout-form component
      if (paymentMethods && Array.isArray(paymentMethods) && paymentMethods.length > 0) {
        const sampleItem = paymentMethods[0];
        const missingFields = ['id', 'user_id', 'total_amount', 'status', 'shipping_address', 'billing_address', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: checkout-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for checkout-form component
      if (paymentMethods && Array.isArray(paymentMethods) && paymentMethods.length > 0) {
        const sampleItem = paymentMethods[0];
        const missingFields = ['id', 'order_id', 'product_id', 'quantity', 'price', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: checkout-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for shipping-address-form component
      if (paymentMethods && Array.isArray(paymentMethods) && paymentMethods.length > 0) {
        const sampleItem = paymentMethods[0];
        const missingFields = ['id', 'user_id', 'street', 'city', 'state', 'country', 'postal_code'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: shipping-address-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for payment-method component
      if (paymentMethods && Array.isArray(paymentMethods) && paymentMethods.length > 0) {
        const sampleItem = paymentMethods[0];
        const missingFields = ['id', 'user_id', 'type', 'last4', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: payment-method] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return paymentMethods;
    } catch (error) {
      this.handleError('find_user_payment_methods', error);
    }
  }

  /**
   * Create Payment Method
   */
  async createPaymentMethod(userId?: string, paymentData?: any): Promise<any> {
    try {
      const paymentMethodsResults = await this.fluxezService.insert('payment_methods', {
        ...paymentData,
        id: paymentData.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
      });
      const paymentMethods = paymentMethodsResults[0];

      // Emit creation event
      this.eventEmitter.emit('payment_methods.created', {
        entity: 'payment_methods',
        id: paymentMethods.id
      });

      return paymentMethods;
    } catch (error) {
      this.handleError('create_payment_method', error);
    }
  }

  /**
   * Remove Payment Method
   */
  async removePaymentMethod(userId?: string, paymentMethodId?: any): Promise<any> {
    try {
      const paymentMethodsResults = await this.fluxezService.delete('payment_methods', paymentMethodId);
      const paymentMethods = paymentMethodsResults[0];

      if (!paymentMethods) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('payment_methods.deleted', {
        entity: 'payment_methods',
        id: paymentMethodId
      });

      return paymentMethods;
    } catch (error) {
      this.handleError('remove_payment_method', error);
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

      const checkouts = await this.fluxezService.findMany('checkouts', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      // Validate data structure for checkout-form component
      if (checkouts && Array.isArray(checkouts) && checkouts.length > 0) {
        const sampleItem = checkouts[0];
        const missingFields = ['id', 'user_id', 'total_amount', 'status', 'shipping_address', 'billing_address', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: checkout-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for checkout-form component
      if (checkouts && Array.isArray(checkouts) && checkouts.length > 0) {
        const sampleItem = checkouts[0];
        const missingFields = ['id', 'order_id', 'product_id', 'quantity', 'price', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: checkout-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for shipping-address-form component
      if (checkouts && Array.isArray(checkouts) && checkouts.length > 0) {
        const sampleItem = checkouts[0];
        const missingFields = ['id', 'user_id', 'street', 'city', 'state', 'country', 'postal_code'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: shipping-address-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for payment-method component
      if (checkouts && Array.isArray(checkouts) && checkouts.length > 0) {
        const sampleItem = checkouts[0];
        const missingFields = ['id', 'user_id', 'type', 'last4', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: payment-method] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return checkouts;
    } catch (error) {
      this.handleError('find_all', error);
    }
  }

  /**
   * Find One
   */
  async findOne(id?: string): Promise<any> {
    try {
      const checkoutResults = await this.fluxezService.findOne('checkouts', { id });
      const checkout = checkoutResults[0];

      if (!checkout) {
        throw new NotFoundException('Record not found');
      }

      return checkout;
    } catch (error) {
      this.handleError('find_one', error);
    }
  }

  /**
   * Create
   */
  async create(createDto?: any): Promise<any> {
    try {
      const checkoutResults = await this.fluxezService.insert('checkouts', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date()
      });
      const checkout = checkoutResults[0];

      // Emit creation event
      this.eventEmitter.emit('checkouts.created', {
        entity: 'checkouts',
        id: checkout.id
      });

      return checkout;
    } catch (error) {
      this.handleError('create', error);
    }
  }

  /**
   * Update
   */
  async update(id?: string, updateDto?: any): Promise<any> {
    try {
      const checkoutResults = await this.fluxezService.update('checkouts', { id: id }, { ...updateDto, updated_at: new Date() });
      const checkout = checkoutResults[0];

      if (!checkout) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('checkouts.updated', {
        entity: 'checkouts',
        id: id
      });

      return checkout;
    } catch (error) {
      this.handleError('update', error);
    }
  }

  /**
   * Delete
   */
  async delete(id?: string): Promise<any> {
    try {
      const deletedCheckoutResults = await this.fluxezService.delete('checkouts', id);
      const deletedCheckout = deletedCheckoutResults[0];

      if (!deletedCheckout) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('checkouts.deleted', {
        entity: 'checkouts',
        id: id
      });

      return deletedCheckout;
    } catch (error) {
      this.handleError('delete', error);
    }
  }

  /**
   * Update Order
   */
  async updateOrder(id?: string, updateDto?: any): Promise<any> {
    try {
      const updatedOrderResults = await this.fluxezService.update('orders', { id: id }, { ...updateDto, updated_at: new Date() });
      const updatedOrder = updatedOrderResults[0];

      if (!updatedOrder) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('orders.updated', {
        entity: 'orders',
        id: id
      });

      return updatedOrder;
    } catch (error) {
      this.handleError('update_order', error);
    }
  }

  /**
   * Delete Order
   */
  async deleteOrder(id?: string): Promise<any> {
    try {
      const deletedOrderResults = await this.fluxezService.delete('orders', id);
      const deletedOrder = deletedOrderResults[0];

      if (!deletedOrder) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('orders.deleted', {
        entity: 'orders',
        id: id
      });

      return deletedOrder;
    } catch (error) {
      this.handleError('delete_order', error);
    }
  }

  /**
   * Find All Orders
   */
  async findAllOrders(query?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, search, filters, ...whereConditions } = query || {};
      const filterConditions = filters ? (typeof filters === 'string' ? JSON.parse(filters) : filters) : {};
      const mergedConditions = { ...whereConditions, ...filterConditions, ...({  }) };

      const orders = await this.fluxezService.findMany('orders', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      // Validate data structure for checkout-form component
      if (orders && Array.isArray(orders) && orders.length > 0) {
        const sampleItem = orders[0];
        const missingFields = ['id', 'user_id', 'total_amount', 'status', 'shipping_address', 'billing_address', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: checkout-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for checkout-form component
      if (orders && Array.isArray(orders) && orders.length > 0) {
        const sampleItem = orders[0];
        const missingFields = ['id', 'order_id', 'product_id', 'quantity', 'price', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: checkout-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for shipping-address-form component
      if (orders && Array.isArray(orders) && orders.length > 0) {
        const sampleItem = orders[0];
        const missingFields = ['id', 'user_id', 'street', 'city', 'state', 'country', 'postal_code'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: shipping-address-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for payment-method component
      if (orders && Array.isArray(orders) && orders.length > 0) {
        const sampleItem = orders[0];
        const missingFields = ['id', 'user_id', 'type', 'last4', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: payment-method] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return orders;
    } catch (error) {
      this.handleError('find_all_orders', error);
    }
  }

  /**
   * Update Order From Cart
   */
  async updateOrderFromCart(id?: string, updateDto?: any): Promise<any> {
    try {
      const updatedOrderFromCartResults = await this.fluxezService.update('order_from_carts', { id: id }, { ...updateDto, updated_at: new Date() });
      const updatedOrderFromCart = updatedOrderFromCartResults[0];

      if (!updatedOrderFromCart) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('order_from_carts.updated', {
        entity: 'order_from_carts',
        id: id
      });

      return updatedOrderFromCart;
    } catch (error) {
      this.handleError('update_order_from_cart', error);
    }
  }

  /**
   * Delete Order From Cart
   */
  async deleteOrderFromCart(id?: string): Promise<any> {
    try {
      const deletedOrderFromCartResults = await this.fluxezService.delete('order_from_carts', id);
      const deletedOrderFromCart = deletedOrderFromCartResults[0];

      if (!deletedOrderFromCart) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('order_from_carts.deleted', {
        entity: 'order_from_carts',
        id: id
      });

      return deletedOrderFromCart;
    } catch (error) {
      this.handleError('delete_order_from_cart', error);
    }
  }

  /**
   * Find All Order From Carts
   */
  async findAllOrderFromCarts(query?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, search, filters, ...whereConditions } = query || {};
      const filterConditions = filters ? (typeof filters === 'string' ? JSON.parse(filters) : filters) : {};
      const mergedConditions = { ...whereConditions, ...filterConditions, ...({  }) };

      const orderFromCarts = await this.fluxezService.findMany('order_from_carts', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      // Validate data structure for checkout-form component
      if (orderFromCarts && Array.isArray(orderFromCarts) && orderFromCarts.length > 0) {
        const sampleItem = orderFromCarts[0];
        const missingFields = ['id', 'user_id', 'total_amount', 'status', 'shipping_address', 'billing_address', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: checkout-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for checkout-form component
      if (orderFromCarts && Array.isArray(orderFromCarts) && orderFromCarts.length > 0) {
        const sampleItem = orderFromCarts[0];
        const missingFields = ['id', 'order_id', 'product_id', 'quantity', 'price', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: checkout-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for shipping-address-form component
      if (orderFromCarts && Array.isArray(orderFromCarts) && orderFromCarts.length > 0) {
        const sampleItem = orderFromCarts[0];
        const missingFields = ['id', 'user_id', 'street', 'city', 'state', 'country', 'postal_code'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: shipping-address-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for payment-method component
      if (orderFromCarts && Array.isArray(orderFromCarts) && orderFromCarts.length > 0) {
        const sampleItem = orderFromCarts[0];
        const missingFields = ['id', 'user_id', 'type', 'last4', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: payment-method] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return orderFromCarts;
    } catch (error) {
      this.handleError('find_all_order_from_carts', error);
    }
  }

  /**
   * Update Address
   */
  async updateAddress(id?: string, updateDto?: any): Promise<any> {
    try {
      const updatedAddressResults = await this.fluxezService.update('addresses', { id: id }, { ...updateDto, updated_at: new Date() });
      const updatedAddress = updatedAddressResults[0];

      if (!updatedAddress) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('addresses.updated', {
        entity: 'addresses',
        id: id
      });

      return updatedAddress;
    } catch (error) {
      this.handleError('update_address', error);
    }
  }

  /**
   * Delete Address
   */
  async deleteAddress(id?: string): Promise<any> {
    try {
      const deletedAddressResults = await this.fluxezService.delete('addresses', id);
      const deletedAddress = deletedAddressResults[0];

      if (!deletedAddress) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('addresses.deleted', {
        entity: 'addresses',
        id: id
      });

      return deletedAddress;
    } catch (error) {
      this.handleError('delete_address', error);
    }
  }

  /**
   * Find All Addresses
   */
  async findAllAddresses(query?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, search, filters, ...whereConditions } = query || {};
      const filterConditions = filters ? (typeof filters === 'string' ? JSON.parse(filters) : filters) : {};
      const mergedConditions = { ...whereConditions, ...filterConditions, ...({  }) };

      const addresses = await this.fluxezService.findMany('addresses', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      // Validate data structure for checkout-form component
      if (addresses && Array.isArray(addresses) && addresses.length > 0) {
        const sampleItem = addresses[0];
        const missingFields = ['id', 'user_id', 'total_amount', 'status', 'shipping_address', 'billing_address', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: checkout-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for checkout-form component
      if (addresses && Array.isArray(addresses) && addresses.length > 0) {
        const sampleItem = addresses[0];
        const missingFields = ['id', 'order_id', 'product_id', 'quantity', 'price', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: checkout-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for shipping-address-form component
      if (addresses && Array.isArray(addresses) && addresses.length > 0) {
        const sampleItem = addresses[0];
        const missingFields = ['id', 'user_id', 'street', 'city', 'state', 'country', 'postal_code'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: shipping-address-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for payment-method component
      if (addresses && Array.isArray(addresses) && addresses.length > 0) {
        const sampleItem = addresses[0];
        const missingFields = ['id', 'user_id', 'type', 'last4', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: payment-method] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return addresses;
    } catch (error) {
      this.handleError('find_all_addresses', error);
    }
  }

  /**
   * Update Payment Method
   */
  async updatePaymentMethod(id?: string, updateDto?: any): Promise<any> {
    try {
      const updatedPaymentMethodResults = await this.fluxezService.update('payment_methods', { id: id }, { ...updateDto, updated_at: new Date() });
      const updatedPaymentMethod = updatedPaymentMethodResults[0];

      if (!updatedPaymentMethod) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('payment_methods.updated', {
        entity: 'payment_methods',
        id: id
      });

      return updatedPaymentMethod;
    } catch (error) {
      this.handleError('update_payment_method', error);
    }
  }

  /**
   * Delete Payment Method
   */
  async deletePaymentMethod(id?: string): Promise<any> {
    try {
      const deletedPaymentMethodResults = await this.fluxezService.delete('payment_methods', id);
      const deletedPaymentMethod = deletedPaymentMethodResults[0];

      if (!deletedPaymentMethod) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('payment_methods.deleted', {
        entity: 'payment_methods',
        id: id
      });

      return deletedPaymentMethod;
    } catch (error) {
      this.handleError('delete_payment_method', error);
    }
  }

  /**
   * Find All Payment Methods
   */
  async findAllPaymentMethods(query?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, search, filters, ...whereConditions } = query || {};
      const filterConditions = filters ? (typeof filters === 'string' ? JSON.parse(filters) : filters) : {};
      const mergedConditions = { ...whereConditions, ...filterConditions, ...({  }) };

      const paymentMethods = await this.fluxezService.findMany('payment_methods', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      // Validate data structure for checkout-form component
      if (paymentMethods && Array.isArray(paymentMethods) && paymentMethods.length > 0) {
        const sampleItem = paymentMethods[0];
        const missingFields = ['id', 'user_id', 'total_amount', 'status', 'shipping_address', 'billing_address', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: checkout-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for checkout-form component
      if (paymentMethods && Array.isArray(paymentMethods) && paymentMethods.length > 0) {
        const sampleItem = paymentMethods[0];
        const missingFields = ['id', 'order_id', 'product_id', 'quantity', 'price', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: checkout-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for shipping-address-form component
      if (paymentMethods && Array.isArray(paymentMethods) && paymentMethods.length > 0) {
        const sampleItem = paymentMethods[0];
        const missingFields = ['id', 'user_id', 'street', 'city', 'state', 'country', 'postal_code'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: shipping-address-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for payment-method component
      if (paymentMethods && Array.isArray(paymentMethods) && paymentMethods.length > 0) {
        const sampleItem = paymentMethods[0];
        const missingFields = ['id', 'user_id', 'type', 'last4', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: payment-method] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return paymentMethods;
    } catch (error) {
      this.handleError('find_all_payment_methods', error);
    }
  }


  // Event Handlers

  /**
   * Handle form submission
   */
  async onSubmit(data: any, user?: any): Promise<any> {
    try {
      // Validate required fields
      this.validateData(data, ['name', 'email']);

      const submissionResults = await this.fluxezService.insert('payment_methods', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        form_data: data,
        status: 'submitted',
        ip_address: data.ipAddress,
        user_agent: data.userAgent,
        created_at: new Date(),
        updated_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('submit', {
        room: user ? `user_${user.id}` : 'public',
        data: submissionResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'submit'
      });
    }

      return {
        success: true,
        message: 'Form submitted successfully',
        data: submissionResults[0]
      };
    } catch (error) {
      this.handleError('onSubmit', error);
    }
  }

  /**
   * Handle onViewOrder event
   */
  async onViewOrder(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('orderSummary', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onViewOrder',
        component_type: 'order-summary',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('vieworder', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'vieworder'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onViewOrder', error);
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
