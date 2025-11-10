import { Injectable, Logger, NotFoundException, BadRequestException, InternalServerErrorException, Inject } from '@nestjs/common';
import { FluxezService } from '../../fluxez/fluxez.service';
import * as crypto from 'crypto';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class SettingService {
  private readonly logger = new Logger(SettingService.name);

  constructor(
    private readonly fluxezService: FluxezService,
    private readonly eventEmitter: EventEmitter2
  ) {}

  /**
   * Find All Settings
   */
  async findAllSettings(userId?: string, filters?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, ...whereConditions } = filters || {};
      const mergedConditions = { ...whereConditions, ...({  }) };

      const settings = await this.fluxezService.findMany('system_settings', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase(), select: ['id', 'key', 'value', 'description'] });

      // Validate data structure for basic-contact-form component
      if (settings && Array.isArray(settings) && settings.length > 0) {
        const sampleItem = settings[0];
        const missingFields = ['id', 'name', 'email', 'message', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: basic-contact-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return settings;
    } catch (error) {
      this.handleError('find_all_settings', error);
    }
  }

  /**
   * Create Setting
   */
  async createSetting(userId?: string, createDto?: any): Promise<any> {
    try {
      const newSettingResults = await this.fluxezService.insert('system_settings', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
      });
      const newSetting = newSettingResults[0];

      // Emit creation event
      this.eventEmitter.emit('system_settings.created', {
        entity: 'system_settings',
        id: newSetting.id
      });

      return newSetting;
    } catch (error) {
      this.handleError('create_setting', error);
    }
  }

  /**
   * Update Setting
   */
  async updateSetting(userId?: string, id?: string, updateDto?: any): Promise<any> {
    try {
      const updatedSettingResults = await this.fluxezService.update('system_settings', { id: id }, { ...updateDto, updated_at: new Date(), ...(userId && { updated_by: userId }) });
      const updatedSetting = updatedSettingResults[0];

      if (!updatedSetting) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('system_settings.updated', {
        entity: 'system_settings',
        id: id
      });

      return updatedSetting;
    } catch (error) {
      this.handleError('update_setting', error);
    }
  }

  /**
   * Delete Setting
   */
  async deleteSetting(userId?: string, id?: string): Promise<any> {
    try {
      // Bulk delete with where clause
      const deletedSettingResults = await this.fluxezService.findMany('system_settings', { id: id });
      for (const item of deletedSettingResults) {
        await this.fluxezService.delete('system_settings', item.id);
      }
      const deletedSetting = { deleted: deletedSettingResults.length };

      // Emit deletion event
      this.eventEmitter.emit('system_settings.deleted', {
        entity: 'system_settings',
        id: id
      });

      return deletedSetting;
    } catch (error) {
      this.handleError('delete_setting', error);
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

      const settings = await this.fluxezService.findMany('settings', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      // Validate data structure for basic-contact-form component
      if (settings && Array.isArray(settings) && settings.length > 0) {
        const sampleItem = settings[0];
        const missingFields = ['id', 'name', 'email', 'message', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: basic-contact-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return settings;
    } catch (error) {
      this.handleError('find_all', error);
    }
  }

  /**
   * Find One
   */
  async findOne(userId?: string, id?: string): Promise<any> {
    try {
      const settingResults = await this.fluxezService.findOne('settings', { id });
      const setting = settingResults[0];

      if (!setting) {
        throw new NotFoundException('Record not found');
      }

      return setting;
    } catch (error) {
      this.handleError('find_one', error);
    }
  }

  /**
   * Create
   */
  async create(userId?: string, createDto?: any): Promise<any> {
    try {
      const settingResults = await this.fluxezService.insert('settings', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
      });
      const setting = settingResults[0];

      // Emit creation event
      this.eventEmitter.emit('settings.created', {
        entity: 'settings',
        id: setting.id
      });

      return setting;
    } catch (error) {
      this.handleError('create', error);
    }
  }

  /**
   * Update
   */
  async update(userId?: string, id?: string, updateDto?: any): Promise<any> {
    try {
      const settingResults = await this.fluxezService.update('settings', { id: id }, { ...updateDto, updated_at: new Date(), ...(userId && { updated_by: userId }) });
      const setting = settingResults[0];

      if (!setting) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('settings.updated', {
        entity: 'settings',
        id: id
      });

      return setting;
    } catch (error) {
      this.handleError('update', error);
    }
  }

  /**
   * Delete
   */
  async delete(userId?: string, id?: string): Promise<any> {
    try {
      const deletedSettingResults = await this.fluxezService.delete('settings', id);
      const deletedSetting = deletedSettingResults[0];

      if (!deletedSetting) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('settings.deleted', {
        entity: 'settings',
        id: id
      });

      return deletedSetting;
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
      const eventResults = await this.fluxezService.insert('settings', {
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
      const eventResults = await this.fluxezService.insert('settings', {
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

  /**
   * Handle form submission
   */
  async onSubmit(data: any, user?: any): Promise<any> {
    try {
      // Validate required fields
      this.validateData(data, ['name', 'email']);

      const submissionResults = await this.fluxezService.insert('create_setting', {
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
