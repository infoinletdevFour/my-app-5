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
   * Find All Orders
   */
  async findAllOrders(userId?: string, filters?: any, pagination?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, ...whereConditions } = filters || {};
      const mergedConditions = { ...whereConditions, ...({  }) };

      const orders = await this.fluxezService.findMany('orders', mergedConditions, { limit: limit || 10, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase(), select: ['id', 'user_id', 'order_number', 'status', 'total', 'created_at'] });

      return orders;
    } catch (error) {
      this.handleError('find_all_orders', error);
    }
  }

  /**
   * Create Order
   */
  async createOrder(userId?: string, createDto?: any): Promise<any> {
    try {
      const newOrderResults = await this.fluxezService.insert('orders', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
      });
      const newOrder = newOrderResults[0];

      // Emit creation event
      this.eventEmitter.emit('orders.created', {
        entity: 'orders',
        id: newOrder.id
      });

      return newOrder;
    } catch (error) {
      this.handleError('create_order', error);
    }
  }

  /**
   * Update Order
   */
  async updateOrder(userId?: string, id?: string, updateDto?: any): Promise<any> {
    try {
      const updatedOrderResults = await this.fluxezService.update('orders', { id: id }, { ...updateDto, updated_at: new Date(), ...(userId && { updated_by: userId }) });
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
  async deleteOrder(userId?: string, id?: string): Promise<any> {
    try {
      // Bulk delete with where clause
      const deletedOrderResults = await this.fluxezService.findMany('orders', { id: id });
      for (const item of deletedOrderResults) {
        await this.fluxezService.delete('orders', item.id);
      }
      const deletedOrder = { deleted: deletedOrderResults.length };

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
   * Find All
   */
  async findAll(userId?: string, query?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, search, filters, ...whereConditions } = query || {};
      const filterConditions = filters ? (typeof filters === 'string' ? JSON.parse(filters) : filters) : {};
      const mergedConditions = { ...whereConditions, ...filterConditions, ...({  }) };

      const orders = await this.fluxezService.findMany('orders', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      return orders;
    } catch (error) {
      this.handleError('find_all', error);
    }
  }

  /**
   * Find One
   */
  async findOne(userId?: string, id?: string): Promise<any> {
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
  async create(userId?: string, createDto?: any): Promise<any> {
    try {
      const orderResults = await this.fluxezService.insert('orders', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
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
  async update(userId?: string, id?: string, updateDto?: any): Promise<any> {
    try {
      const orderResults = await this.fluxezService.update('orders', { id: id }, { ...updateDto, updated_at: new Date(), ...(userId && { updated_by: userId }) });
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
  async delete(userId?: string, id?: string): Promise<any> {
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
   * Handle onEdit event
   */
  async onEdit(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('orders', {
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
      const eventResults = await this.fluxezService.insert('orders', {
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
