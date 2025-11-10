import { Injectable, Logger, NotFoundException, BadRequestException, InternalServerErrorException, Inject } from '@nestjs/common';
import { FluxezService } from '../../fluxez/fluxez.service';
import * as crypto from 'crypto';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(
    private readonly fluxezService: FluxezService,
    private readonly eventEmitter: EventEmitter2
  ) {}

  /**
   * Find All Users
   */
  async findAllUsers(userId?: string, filters?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, ...whereConditions } = filters || {};
      const mergedConditions = { ...whereConditions, ...({  }) };

      const userList = await this.fluxezService.findMany('users', mergedConditions, { limit: limit || 10, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase(), select: ['id', 'name', 'email', 'role'] });

      // Validate data structure for basic-contact-form component
      if (userList && Array.isArray(userList) && userList.length > 0) {
        const sampleItem = userList[0];
        const missingFields = ['id', 'name', 'email', 'message', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: basic-contact-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return userList;
    } catch (error) {
      this.handleError('find_all_users', error);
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
      // Bulk delete with where clause
      const deletedUserResults = await this.fluxezService.findMany('users', { id: id });
      for (const item of deletedUserResults) {
        await this.fluxezService.delete('users', item.id);
      }
      const deletedUser = { deleted: deletedUserResults.length };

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
   * Submit Contact Form
   */
  async submitContactForm(userId?: string, createDto?: any): Promise<any> {
    try {
      const contactSubmissionsResults = await this.fluxezService.insert('contact_submissions', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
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
   * Find All
   */
  async findAll(userId?: string, query?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, search, filters, ...whereConditions } = query || {};
      const filterConditions = filters ? (typeof filters === 'string' ? JSON.parse(filters) : filters) : {};
      const mergedConditions = { ...whereConditions, ...filterConditions, ...({  }) };

      const users = await this.fluxezService.findMany('users', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      // Validate data structure for basic-contact-form component
      if (users && Array.isArray(users) && users.length > 0) {
        const sampleItem = users[0];
        const missingFields = ['id', 'name', 'email', 'message', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: basic-contact-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return users;
    } catch (error) {
      this.handleError('find_all', error);
    }
  }

  /**
   * Find One
   */
  async findOne(userId?: string, id?: string): Promise<any> {
    try {
      const userResults = await this.fluxezService.findOne('users', { id });
      const user = userResults[0];

      if (!user) {
        throw new NotFoundException('Record not found');
      }

      return user;
    } catch (error) {
      this.handleError('find_one', error);
    }
  }

  /**
   * Create
   */
  async create(userId?: string, createDto?: any): Promise<any> {
    try {
      const userResults = await this.fluxezService.insert('users', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
      });
      const user = userResults[0];

      // Emit creation event
      this.eventEmitter.emit('users.created', {
        entity: 'users',
        id: user.id
      });

      return user;
    } catch (error) {
      this.handleError('create', error);
    }
  }

  /**
   * Update
   */
  async update(userId?: string, id?: string, updateDto?: any): Promise<any> {
    try {
      const userResults = await this.fluxezService.update('users', { id: id }, { ...updateDto, updated_at: new Date(), ...(userId && { updated_by: userId }) });
      const user = userResults[0];

      if (!user) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('users.updated', {
        entity: 'users',
        id: id
      });

      return user;
    } catch (error) {
      this.handleError('update', error);
    }
  }

  /**
   * Delete
   */
  async delete(userId?: string, id?: string): Promise<any> {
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
      const eventResults = await this.fluxezService.insert('users', {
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
      const eventResults = await this.fluxezService.insert('users', {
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
