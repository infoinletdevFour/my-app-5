import { Injectable, Logger, NotFoundException, BadRequestException, InternalServerErrorException, Inject } from '@nestjs/common';
import { FluxezService } from '../../fluxez/fluxez.service';
import * as crypto from 'crypto';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class EarningService {
  private readonly logger = new Logger(EarningService.name);

  constructor(
    private readonly fluxezService: FluxezService,
    private readonly eventEmitter: EventEmitter2
  ) {}

  /**
   * Find Vendor Earnings
   */
  async findVendorEarnings(userId?: string, filters?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, ...whereConditions } = filters || {};
      const mergedConditions = { ...whereConditions, ...({ user_id: userId }) };

      const earnings = await this.fluxezService.findMany('orders', mergedConditions, { limit: limit || 10, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase(), select: ['id', 'order_number', 'total', 'status', 'created_at'] });

      return earnings;
    } catch (error) {
      this.handleError('find_vendor_earnings', error);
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

      const earnings = await this.fluxezService.findMany('earnings', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      return earnings;
    } catch (error) {
      this.handleError('find_all', error);
    }
  }

  /**
   * Find One
   */
  async findOne(userId?: string, id?: string): Promise<any> {
    try {
      const earningResults = await this.fluxezService.findOne('earnings', { id });
      const earning = earningResults[0];

      if (!earning) {
        throw new NotFoundException('Record not found');
      }

      return earning;
    } catch (error) {
      this.handleError('find_one', error);
    }
  }

  /**
   * Create
   */
  async create(userId?: string, createDto?: any): Promise<any> {
    try {
      const earningResults = await this.fluxezService.insert('earnings', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
      });
      const earning = earningResults[0];

      // Emit creation event
      this.eventEmitter.emit('earnings.created', {
        entity: 'earnings',
        id: earning.id
      });

      return earning;
    } catch (error) {
      this.handleError('create', error);
    }
  }

  /**
   * Update
   */
  async update(userId?: string, id?: string, updateDto?: any): Promise<any> {
    try {
      const earningResults = await this.fluxezService.update('earnings', { id: id }, { ...updateDto, updated_at: new Date(), ...(userId && { updated_by: userId }) });
      const earning = earningResults[0];

      if (!earning) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('earnings.updated', {
        entity: 'earnings',
        id: id
      });

      return earning;
    } catch (error) {
      this.handleError('update', error);
    }
  }

  /**
   * Delete
   */
  async delete(userId?: string, id?: string): Promise<any> {
    try {
      const deletedEarningResults = await this.fluxezService.delete('earnings', id);
      const deletedEarning = deletedEarningResults[0];

      if (!deletedEarning) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('earnings.deleted', {
        entity: 'earnings',
        id: id
      });

      return deletedEarning;
    } catch (error) {
      this.handleError('delete', error);
    }
  }


  // Event Handlers

  /**
   * Handle onLoadMore event
   */
  async onLoadMore(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('earnings', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onLoadMore',
        component_type: 'data-table',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('loadmore', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'loadmore'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onLoadMore', error);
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
