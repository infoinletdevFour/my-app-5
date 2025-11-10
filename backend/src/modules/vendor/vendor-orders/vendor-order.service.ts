import { Injectable, Logger, NotFoundException, BadRequestException, InternalServerErrorException, Inject } from '@nestjs/common';
import { FluxezService } from '../../fluxez/fluxez.service';
import * as crypto from 'crypto';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class VendorOrderService {
  private readonly logger = new Logger(VendorOrderService.name);

  constructor(
    private readonly fluxezService: FluxezService,
    private readonly eventEmitter: EventEmitter2
  ) {}

  /**
   * Find Vendor Orders
   */
  async findVendorOrders(userId?: string, filters?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, ...whereConditions } = filters || {};
      const mergedConditions = { ...whereConditions, ...({ user_id: userId }) };

      const orders = await this.fluxezService.findMany('orders', mergedConditions, { limit: limit || 10, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase(), select: ['id', 'order_number', 'status', 'total', 'created_at'] });

      return orders;
    } catch (error) {
      this.handleError('find_vendor_orders', error);
    }
  }

  /**
   * Update Order Status
   */
  async updateOrderStatus(userId?: string, id?: string, updateDto?: any): Promise<any> {
    try {
      const updatedOrderResults = await this.fluxezService.update('orders', { id: id, user_id: userId }, { ...updateDto, updated_at: new Date(), ...(userId && { updated_by: userId }) });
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
      this.handleError('update_order_status', error);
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

      const vendorOrders = await this.fluxezService.findMany('vendor_orders', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      return vendorOrders;
    } catch (error) {
      this.handleError('find_all', error);
    }
  }

  /**
   * Find One
   */
  async findOne(userId?: string, id?: string): Promise<any> {
    try {
      const vendorOrderResults = await this.fluxezService.findOne('vendor_orders', { id });
      const vendorOrder = vendorOrderResults[0];

      if (!vendorOrder) {
        throw new NotFoundException('Record not found');
      }

      return vendorOrder;
    } catch (error) {
      this.handleError('find_one', error);
    }
  }

  /**
   * Create
   */
  async create(userId?: string, createDto?: any): Promise<any> {
    try {
      const vendorOrderResults = await this.fluxezService.insert('vendor_orders', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
      });
      const vendorOrder = vendorOrderResults[0];

      // Emit creation event
      this.eventEmitter.emit('vendor_orders.created', {
        entity: 'vendor_orders',
        id: vendorOrder.id
      });

      return vendorOrder;
    } catch (error) {
      this.handleError('create', error);
    }
  }

  /**
   * Update
   */
  async update(userId?: string, id?: string, updateDto?: any): Promise<any> {
    try {
      const vendorOrderResults = await this.fluxezService.update('vendor_orders', { id: id }, { ...updateDto, updated_at: new Date(), ...(userId && { updated_by: userId }) });
      const vendorOrder = vendorOrderResults[0];

      if (!vendorOrder) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('vendor_orders.updated', {
        entity: 'vendor_orders',
        id: id
      });

      return vendorOrder;
    } catch (error) {
      this.handleError('update', error);
    }
  }

  /**
   * Delete
   */
  async delete(userId?: string, id?: string): Promise<any> {
    try {
      const deletedVendorOrderResults = await this.fluxezService.delete('vendor_orders', id);
      const deletedVendorOrder = deletedVendorOrderResults[0];

      if (!deletedVendorOrder) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('vendor_orders.deleted', {
        entity: 'vendor_orders',
        id: id
      });

      return deletedVendorOrder;
    } catch (error) {
      this.handleError('delete', error);
    }
  }


  // Event Handlers

  /**
   * Handle onViewOrder event
   */
  async onViewOrder(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('orders', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onViewOrder',
        component_type: 'data-table',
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

  /**
   * Handle onUpdateStatus event
   */
  async onUpdateStatus(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('orders', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onUpdateStatus',
        component_type: 'data-table',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('updatestatus', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'updatestatus'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onUpdateStatus', error);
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
