import { Injectable, Logger, NotFoundException, BadRequestException, InternalServerErrorException, Inject } from '@nestjs/common';
import { FluxezService } from '../../fluxez/fluxez.service';
import * as crypto from 'crypto';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class DashboardService {
  private readonly logger = new Logger(DashboardService.name);

  constructor(
    private readonly fluxezService: FluxezService,
    private readonly eventEmitter: EventEmitter2
  ) {}

  /**
   * Get Overview
   */
  async getOverview(userId?: string): Promise<any> {
    try {
      // TODO: Implement find logic
      const overview = null;

      return overview;
    } catch (error) {
      this.handleError('get_overview', error);
    }
  }

  /**
   * Find All Orders
   */
  async findAllOrders(userId?: string, filters?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, ...whereConditions } = filters || {};
      const mergedConditions = { ...whereConditions, ...({  }) };

      const orders = await this.fluxezService.findMany('orders', mergedConditions, { limit: limit || 10, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase(), select: ['id', 'order_number', 'user_id', 'status', 'total', 'created_at'] });

      // Validate data structure for analytics-cards component
      if (orders && Array.isArray(orders) && orders.length > 0) {
        const sampleItem = orders[0];
        const missingFields = ['id', 'metric_name', 'metric_value', 'date'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: analytics-cards] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return orders;
    } catch (error) {
      this.handleError('find_all_orders', error);
    }
  }

  /**
   * Find All Products
   */
  async findAllProducts(userId?: string, filters?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, ...whereConditions } = filters || {};
      const mergedConditions = { ...whereConditions, ...({  }) };

      const products = await this.fluxezService.findMany('products', mergedConditions, { limit: limit || 10, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase(), select: ['id', 'name', 'price', 'in_stock', 'category_id', 'created_at'] });

      // Validate data structure for analytics-cards component
      if (products && Array.isArray(products) && products.length > 0) {
        const sampleItem = products[0];
        const missingFields = ['id', 'metric_name', 'metric_value', 'date'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: analytics-cards] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return products;
    } catch (error) {
      this.handleError('find_all_products', error);
    }
  }

  /**
   * Find All Users
   */
  async findAllUsers(userId?: string, filters?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, ...whereConditions } = filters || {};
      const mergedConditions = { ...whereConditions, ...({  }) };

      const users = await this.fluxezService.findMany('users', mergedConditions, { limit: limit || 10, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase(), select: ['id', 'username', 'email', 'role', 'created_at'] });

      // Validate data structure for analytics-cards component
      if (users && Array.isArray(users) && users.length > 0) {
        const sampleItem = users[0];
        const missingFields = ['id', 'metric_name', 'metric_value', 'date'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: analytics-cards] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return users;
    } catch (error) {
      this.handleError('find_all_users', error);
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
   * Update Product
   */
  async updateProduct(userId?: string, id?: string, updateDto?: any): Promise<any> {
    try {
      const updatedProductResults = await this.fluxezService.update('products', { id: id }, { ...updateDto, updated_at: new Date(), ...(userId && { updated_by: userId }) });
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
  async deleteProduct(userId?: string, id?: string): Promise<any> {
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
  async createProduct(userId?: string, createDto?: any): Promise<any> {
    try {
      const newProductResults = await this.fluxezService.insert('products', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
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

  /**
   * Update User
   */
  async updateUser(userId?: string, id?: string, updateDto?: any): Promise<any> {
    try {
      const updatedUserResults = await this.fluxezService.update('users', { id: id }, { ...updateDto, updated_at: new Date(), ...(userId && { updated_by: userId }) });
      const updatedUser = updatedUserResults[0];

      if (!updatedUser) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('users.updated', {
        entity: 'users',
        id: id
      });

      return updatedUser;
    } catch (error) {
      this.handleError('update_user', error);
    }
  }

  /**
   * Delete User
   */
  async deleteUser(userId?: string, id?: string): Promise<any> {
    try {
      const deletedUserResults = await this.fluxezService.delete('users', id);
      const deletedUser = deletedUserResults[0];

      if (!deletedUser) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('users.deleted', {
        entity: 'users',
        id: id
      });

      return deletedUser;
    } catch (error) {
      this.handleError('delete_user', error);
    }
  }

  /**
   * Create User
   */
  async createUser(userId?: string, createDto?: any): Promise<any> {
    try {
      const newUserResults = await this.fluxezService.insert('users', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
      });
      const newUser = newUserResults[0];

      // Emit creation event
      this.eventEmitter.emit('users.created', {
        entity: 'users',
        id: newUser.id
      });

      return newUser;
    } catch (error) {
      this.handleError('create_user', error);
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
   * Handle onDeleteOrder event
   */
  async onDeleteOrder(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('orders', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onDeleteOrder',
        component_type: 'data-table',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('deleteorder', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'deleteorder'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onDeleteOrder', error);
    }
  }

  /**
   * Handle onEditProduct event
   */
  async onEditProduct(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('products', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onEditProduct',
        component_type: 'data-table',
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
      const eventResults = await this.fluxezService.insert('products', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onDeleteProduct',
        component_type: 'data-table',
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

  /**
   * Handle onEditUser event
   */
  async onEditUser(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('users', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onEditUser',
        component_type: 'data-table',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('edituser', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'edituser'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onEditUser', error);
    }
  }

  /**
   * Handle onDeleteUser event
   */
  async onDeleteUser(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('users', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onDeleteUser',
        component_type: 'data-table',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('deleteuser', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'deleteuser'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onDeleteUser', error);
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
