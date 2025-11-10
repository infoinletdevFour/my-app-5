import { Injectable, Logger, NotFoundException, BadRequestException, InternalServerErrorException, Inject } from '@nestjs/common';
import { FluxezService } from '../../fluxez/fluxez.service';
import * as crypto from 'crypto';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class DashboardService {
  private readonly logger = new Logger(DashboardService.name);

  constructor(
    private readonly fluxezService: FluxezService,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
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

      const products = await this.fluxezService.findMany('products', mergedConditions, { limit: limit || 10, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase(), select: ['id', 'name', 'price', 'image_url', 'in_stock'] });

      // Validate data structure for analytics-cards component
      if (products && Array.isArray(products) && products.length > 0) {
        const sampleItem = products[0];
        const missingFields = ['id', 'metric_name', 'metric_value', 'date'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: analytics-cards] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for product-grid component
      if (products && Array.isArray(products) && products.length > 0) {
        const sampleItem = products[0];
        const missingFields = ['id', 'name', 'price', 'image_url', 'stock', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-grid] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return products;
    } catch (error) {
      this.handleError('find_vendor_products', error);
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
   * Find Vendor Orders
   */
  async findVendorOrders(userId?: string, filters?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, ...whereConditions } = filters || {};
      const mergedConditions = { ...whereConditions, ...({ vendor_id: userId }) };

      const orders = await this.fluxezService.findMany('orders', mergedConditions, { limit: limit || 10, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase(), select: ['id', 'order_number', 'status', 'total', 'created_at'] });

      // Validate data structure for analytics-cards component
      if (orders && Array.isArray(orders) && orders.length > 0) {
        const sampleItem = orders[0];
        const missingFields = ['id', 'metric_name', 'metric_value', 'date'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: analytics-cards] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for product-grid component
      if (orders && Array.isArray(orders) && orders.length > 0) {
        const sampleItem = orders[0];
        const missingFields = ['id', 'name', 'price', 'image_url', 'stock', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-grid] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return orders;
    } catch (error) {
      this.handleError('find_vendor_orders', error);
    }
  }

  /**
   * Get Vendor Analytics
   */
  async getVendorAnalytics(userId?: string, filters?: any): Promise<any> {
    try {
      // Try to get from cache
      const result_0 = await this.cacheManager.get('get_vendor_analytics_cache');
      if (result_0) {
        this.logger.debug('Cache hit for key: get_vendor_analytics_cache');
        return result_0;
      }
      // TODO: Implement find logic
      const result_1 = null;
      // Set cache
      await this.cacheManager.set('get_vendor_analytics_cache', result_0, 600 * 1000);
      const analytics = { cached: true, key: 'get_vendor_analytics_cache', ttl: 600 };

      return analytics;
    } catch (error) {
      this.handleError('get_vendor_analytics', error);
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
   * Find All
   */
  async findAll(userId?: string, query?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, search, filters, ...whereConditions } = query || {};
      const filterConditions = filters ? (typeof filters === 'string' ? JSON.parse(filters) : filters) : {};
      const mergedConditions = { ...whereConditions, ...filterConditions, ...({  }) };

      const dashboards = await this.fluxezService.findMany('dashboards', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      // Validate data structure for analytics-cards component
      if (dashboards && Array.isArray(dashboards) && dashboards.length > 0) {
        const sampleItem = dashboards[0];
        const missingFields = ['id', 'metric_name', 'metric_value', 'date'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: analytics-cards] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for product-grid component
      if (dashboards && Array.isArray(dashboards) && dashboards.length > 0) {
        const sampleItem = dashboards[0];
        const missingFields = ['id', 'name', 'price', 'image_url', 'stock', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-grid] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return dashboards;
    } catch (error) {
      this.handleError('find_all', error);
    }
  }

  /**
   * Find One
   */
  async findOne(userId?: string, id?: string): Promise<any> {
    try {
      const dashboardResults = await this.fluxezService.findOne('dashboards', { id });
      const dashboard = dashboardResults[0];

      if (!dashboard) {
        throw new NotFoundException('Record not found');
      }

      return dashboard;
    } catch (error) {
      this.handleError('find_one', error);
    }
  }

  /**
   * Create
   */
  async create(userId?: string, createDto?: any): Promise<any> {
    try {
      const dashboardResults = await this.fluxezService.insert('dashboards', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
      });
      const dashboard = dashboardResults[0];

      // Emit creation event
      this.eventEmitter.emit('dashboards.created', {
        entity: 'dashboards',
        id: dashboard.id
      });

      return dashboard;
    } catch (error) {
      this.handleError('create', error);
    }
  }

  /**
   * Update
   */
  async update(userId?: string, id?: string, updateDto?: any): Promise<any> {
    try {
      const dashboardResults = await this.fluxezService.update('dashboards', { id: id }, { ...updateDto, updated_at: new Date(), ...(userId && { updated_by: userId }) });
      const dashboard = dashboardResults[0];

      if (!dashboard) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('dashboards.updated', {
        entity: 'dashboards',
        id: id
      });

      return dashboard;
    } catch (error) {
      this.handleError('update', error);
    }
  }

  /**
   * Delete
   */
  async delete(userId?: string, id?: string): Promise<any> {
    try {
      const deletedDashboardResults = await this.fluxezService.delete('dashboards', id);
      const deletedDashboard = deletedDashboardResults[0];

      if (!deletedDashboard) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('dashboards.deleted', {
        entity: 'dashboards',
        id: id
      });

      return deletedDashboard;
    } catch (error) {
      this.handleError('delete', error);
    }
  }


  // Event Handlers

  /**
   * Handle onViewSales event
   */
  async onViewSales(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('analytics', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onViewSales',
        component_type: 'analytics-cards',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('viewsales', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'viewsales'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onViewSales', error);
    }
  }

  /**
   * Handle onViewOrderDetails event
   */
  async onViewOrderDetails(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('orders', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onViewOrderDetails',
        component_type: 'data-table',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('vieworderdetails', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'vieworderdetails'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onViewOrderDetails', error);
    }
  }

  /**
   * Handle onUpdateOrderStatus event
   */
  async onUpdateOrderStatus(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('orders', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onUpdateOrderStatus',
        component_type: 'data-table',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('updateorderstatus', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'updateorderstatus'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onUpdateOrderStatus', error);
    }
  }

  /**
   * Handle onEditProduct event
   */
  async onEditProduct(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('array_of_products', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onEditProduct',
        component_type: 'product-grid',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('editproduct', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'editproduct'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onEditProduct', error);
    }
  }

  /**
   * Handle onDeleteProduct event
   */
  async onDeleteProduct(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('array_of_products', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onDeleteProduct',
        component_type: 'product-grid',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('deleteproduct', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'deleteproduct'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onDeleteProduct', error);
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
