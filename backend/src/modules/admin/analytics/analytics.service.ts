import { Injectable, Logger, NotFoundException, BadRequestException, InternalServerErrorException, Inject } from '@nestjs/common';
import { FluxezService } from '../../fluxez/fluxez.service';
import * as crypto from 'crypto';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class AnalyticsService {
  private readonly logger = new Logger(AnalyticsService.name);

  constructor(
    private readonly fluxezService: FluxezService,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
    private readonly eventEmitter: EventEmitter2
  ) {}

  /**
   * Find All Analytics
   */
  async findAllAnalytics(userId?: string, filters?: any): Promise<any> {
    try {
      // Try to get from cache
      const result_0 = await this.cacheManager.get('find_all_analytics_cache');
      if (result_0) {
        this.logger.debug('Cache hit for key: find_all_analytics_cache');
        return result_0;
      }
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, ...whereConditions } = filters || {};
      const mergedConditions = { ...whereConditions, ...({ created_at: { 'gte': "filters.start_date", 'lte': "filters.end_date" } }) };

      const result_1 = await this.fluxezService.findMany('orders', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase(), select: ['id', 'user_id', 'total', 'created_at'] });

      // Validate data structure for analytics-cards component
      if (result_1 && Array.isArray(result_1) && result_1.length > 0) {
        const sampleItem = result_1[0];
        const missingFields = ['id', 'metric_name', 'metric_value', 'date'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: analytics-cards] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }
      // Set cache
      await this.cacheManager.set('find_all_analytics_cache', result_0, 600 * 1000);
      const analyticsData = { cached: true, key: 'find_all_analytics_cache', ttl: 600 };

      return analyticsData;
    } catch (error) {
      this.handleError('find_all_analytics', error);
    }
  }

  /**
   * Get Summary Metrics
   */
  async getSummaryMetrics(userId?: string): Promise<any> {
    try {
      // TODO: Implement aggregate logic
      const analyticsSummary = null;

      return analyticsSummary;
    } catch (error) {
      this.handleError('get_summary_metrics', error);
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
   * Get Analytics Cards
   */
  async getAnalyticsCards(userId: string, query: any = {}): Promise<any> {
    try {
      // TODO: Implement aggregate logic
      const analytics = null;

      return analytics;
    } catch (error) {
      this.handleError('getAnalyticsCards', error);
    }
  }

  /**
   * Find One
   */
  async findOne(userId?: string, id?: string): Promise<any> {
    try {
      const analyticsResults = await this.fluxezService.findOne('analytics', { id });
      const analytics = analyticsResults[0];

      if (!analytics) {
        throw new NotFoundException('Record not found');
      }

      return analytics;
    } catch (error) {
      this.handleError('find_one', error);
    }
  }

  /**
   * Create
   */
  async create(userId?: string, createDto?: any): Promise<any> {
    try {
      const analyticsResults = await this.fluxezService.insert('analytics', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
      });
      const analytics = analyticsResults[0];

      // Emit creation event
      this.eventEmitter.emit('analytics.created', {
        entity: 'analytics',
        id: analytics.id
      });

      return analytics;
    } catch (error) {
      this.handleError('create', error);
    }
  }

  /**
   * Update
   */
  async update(userId?: string, id?: string, updateDto?: any): Promise<any> {
    try {
      const analyticsResults = await this.fluxezService.update('analytics', { id: id }, { ...updateDto, updated_at: new Date(), ...(userId && { updated_by: userId }) });
      const analytics = analyticsResults[0];

      if (!analytics) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('analytics.updated', {
        entity: 'analytics',
        id: id
      });

      return analytics;
    } catch (error) {
      this.handleError('update', error);
    }
  }

  /**
   * Delete
   */
  async delete(userId?: string, id?: string): Promise<any> {
    try {
      const deletedAnalyticsResults = await this.fluxezService.delete('analytics', id);
      const deletedAnalytics = deletedAnalyticsResults[0];

      if (!deletedAnalytics) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('analytics.deleted', {
        entity: 'analytics',
        id: id
      });

      return deletedAnalytics;
    } catch (error) {
      this.handleError('delete', error);
    }
  }

  /**
   * Update Analytics
   */
  async updateAnalytics(userId?: string, id?: string, updateDto?: any): Promise<any> {
    try {
      const updatedAnalyticsResults = await this.fluxezService.update('analytics', { id: id }, { ...updateDto, updated_at: new Date(), ...(userId && { updated_by: userId }) });
      const updatedAnalytics = updatedAnalyticsResults[0];

      if (!updatedAnalytics) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('analytics.updated', {
        entity: 'analytics',
        id: id
      });

      return updatedAnalytics;
    } catch (error) {
      this.handleError('update_analytics', error);
    }
  }

  /**
   * Delete Analytics
   */
  async deleteAnalytics(userId?: string, id?: string): Promise<any> {
    try {
      const deletedAnalyticsResults = await this.fluxezService.delete('analytics', id);
      const deletedAnalytics = deletedAnalyticsResults[0];

      if (!deletedAnalytics) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('analytics.deleted', {
        entity: 'analytics',
        id: id
      });

      return deletedAnalytics;
    } catch (error) {
      this.handleError('delete_analytics', error);
    }
  }

  /**
   * Create Analytics
   */
  async createAnalytics(userId?: string, createDto?: any): Promise<any> {
    try {
      const newAnalyticsResults = await this.fluxezService.insert('analytics', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
      });
      const newAnalytics = newAnalyticsResults[0];

      // Emit creation event
      this.eventEmitter.emit('analytics.created', {
        entity: 'analytics',
        id: newAnalytics.id
      });

      return newAnalytics;
    } catch (error) {
      this.handleError('create_analytics', error);
    }
  }


  // Event Handlers

  /**
   * Handle onLoadMore event
   */
  async onLoadMore(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('analytics_data', {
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
