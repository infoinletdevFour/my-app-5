import { Injectable, Logger, NotFoundException, BadRequestException, InternalServerErrorException, Inject } from '@nestjs/common';
import { FluxezService } from '../../fluxez/fluxez.service';
import * as crypto from 'crypto';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class OrderService {
  private readonly logger = new Logger(OrderService.name);

  constructor(
    private readonly fluxezService: FluxezService,
    private readonly eventEmitter: EventEmitter2
  ) {}

  /**
   * Find User Orders
   */
  async findUserOrders(userId?: string, filters?: any): Promise<any> {
    try {
      // WARNING: Logic type 'find_all' requires table_name but none was provided
      const orders = null;

      return orders;
    } catch (error) {
      this.handleError('find_user_orders', error);
    }
  }

  /**
   * Find Order Status History
   */
  async findOrderStatusHistory(userId?: string, orderId?: any): Promise<any> {
    try {
      const orderStatusHistory = await this.fluxezService.findMany('order_status_history', {});

      // Validate data structure for order-tracking component
      if (orderStatusHistory && Array.isArray(orderStatusHistory) && orderStatusHistory.length > 0) {
        const sampleItem = orderStatusHistory[0];
        const missingFields = ['id', 'user_id', 'status', 'total_amount', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: order-tracking] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return orderStatusHistory;
    } catch (error) {
      this.handleError('find_order_status_history', error);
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

      const orders = await this.fluxezService.findMany('orders', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      // Validate data structure for order-tracking component
      if (orders && Array.isArray(orders) && orders.length > 0) {
        const sampleItem = orders[0];
        const missingFields = ['id', 'user_id', 'status', 'total_amount', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: order-tracking] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return orders;
    } catch (error) {
      this.handleError('find_all', error);
    }
  }

  /**
   * Find One
   */
  async findOne(id?: string): Promise<any> {
    try {
      const orderResults = await this.fluxezService.findOne('orders', { id });
      const order = orderResults[0];

      if (!order) {
        throw new NotFoundException('Record not found');
      }

      return order;
    } catch (error) {
      this.handleError('find_one', error);
    }
  }

  /**
   * Create
   */
  async create(createDto?: any): Promise<any> {
    try {
      const orderResults = await this.fluxezService.insert('orders', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date()
      });
      const order = orderResults[0];

      // Emit creation event
      this.eventEmitter.emit('orders.created', {
        entity: 'orders',
        id: order.id
      });

      return order;
    } catch (error) {
      this.handleError('create', error);
    }
  }

  /**
   * Update
   */
  async update(id?: string, updateDto?: any): Promise<any> {
    try {
      const orderResults = await this.fluxezService.update('orders', { id: id }, { ...updateDto, updated_at: new Date() });
      const order = orderResults[0];

      if (!order) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('orders.updated', {
        entity: 'orders',
        id: id
      });

      return order;
    } catch (error) {
      this.handleError('update', error);
    }
  }

  /**
   * Delete
   */
  async delete(id?: string): Promise<any> {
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
      this.handleError('delete', error);
    }
  }


  // Event Handlers

  /**
   * Handle onTrackOrder event
   */
  async onTrackOrder(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('array_of_orders', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onTrackOrder',
        component_type: 'order-tracking',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('trackorder', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'trackorder'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onTrackOrder', error);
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
