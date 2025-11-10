import { Injectable, Logger, NotFoundException, BadRequestException, InternalServerErrorException, Inject } from '@nestjs/common';
import { FluxezService } from '../../fluxez/fluxez.service';
import * as crypto from 'crypto';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class VendorProfileService {
  private readonly logger = new Logger(VendorProfileService.name);

  constructor(
    private readonly fluxezService: FluxezService,
    private readonly eventEmitter: EventEmitter2
  ) {}

  /**
   * Find Vendor By Id
   */
  async findVendorById(userId?: string): Promise<any> {
    try {
      const vendorResults = await this.fluxezService.findOne('vendors', { id: userId });
      const vendor = vendorResults[0];

      return vendor;
    } catch (error) {
      this.handleError('find_vendor_by_id', error);
    }
  }

  /**
   * Update Vendor
   */
  async updateVendor(userId?: string, updateDto?: any): Promise<any> {
    try {
      const updatedVendorResults = await this.fluxezService.update('vendors', { id: userId }, { ...updateDto, updated_at: new Date(), ...(userId && { updated_by: userId }) });
      const updatedVendor = updatedVendorResults[0];

      if (!updatedVendor) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('vendors.updated', {
        entity: 'vendors',
        id: userId
      });

      return updatedVendor;
    } catch (error) {
      this.handleError('update_vendor', error);
    }
  }

  /**
   * Find Orders By Vendor
   */
  async findOrdersByVendor(userId?: string, filters?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, ...whereConditions } = filters || {};
      const mergedConditions = { ...whereConditions, ...({ vendor_id: userId }) };

      const orders = await this.fluxezService.findMany('orders', mergedConditions, { limit: limit || 10, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase() });

      // Validate data structure for basic-contact-form component
      if (orders && Array.isArray(orders) && orders.length > 0) {
        const sampleItem = orders[0];
        const missingFields = ['id', 'name', 'email', 'message', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: basic-contact-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return orders;
    } catch (error) {
      this.handleError('find_orders_by_vendor', error);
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
   * Find User Orders
   */
  async findUserOrders(userId?: string, filters?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, ...whereConditions } = filters || {};
      const mergedConditions = { ...whereConditions };

      const orders = await this.fluxezService.findMany('orders', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase() });

      // Validate data structure for basic-contact-form component
      if (orders && Array.isArray(orders) && orders.length > 0) {
        const sampleItem = orders[0];
        const missingFields = ['id', 'name', 'email', 'message', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: basic-contact-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return orders;
    } catch (error) {
      this.handleError('find_user_orders', error);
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

      const vendorProfiles = await this.fluxezService.findMany('vendor_profiles', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      // Validate data structure for basic-contact-form component
      if (vendorProfiles && Array.isArray(vendorProfiles) && vendorProfiles.length > 0) {
        const sampleItem = vendorProfiles[0];
        const missingFields = ['id', 'name', 'email', 'message', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: basic-contact-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return vendorProfiles;
    } catch (error) {
      this.handleError('find_all', error);
    }
  }

  /**
   * Find One
   */
  async findOne(userId?: string, id?: string): Promise<any> {
    try {
      const vendorProfileResults = await this.fluxezService.findOne('vendor_profiles', { id });
      const vendorProfile = vendorProfileResults[0];

      if (!vendorProfile) {
        throw new NotFoundException('Record not found');
      }

      return vendorProfile;
    } catch (error) {
      this.handleError('find_one', error);
    }
  }

  /**
   * Create
   */
  async create(userId?: string, createDto?: any): Promise<any> {
    try {
      const vendorProfileResults = await this.fluxezService.insert('vendor_profiles', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
      });
      const vendorProfile = vendorProfileResults[0];

      // Emit creation event
      this.eventEmitter.emit('vendor_profiles.created', {
        entity: 'vendor_profiles',
        id: vendorProfile.id
      });

      return vendorProfile;
    } catch (error) {
      this.handleError('create', error);
    }
  }

  /**
   * Update
   */
  async update(userId?: string, id?: string, updateDto?: any): Promise<any> {
    try {
      const vendorProfileResults = await this.fluxezService.update('vendor_profiles', { id: id }, { ...updateDto, updated_at: new Date(), ...(userId && { updated_by: userId }) });
      const vendorProfile = vendorProfileResults[0];

      if (!vendorProfile) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('vendor_profiles.updated', {
        entity: 'vendor_profiles',
        id: id
      });

      return vendorProfile;
    } catch (error) {
      this.handleError('update', error);
    }
  }

  /**
   * Delete
   */
  async delete(userId?: string, id?: string): Promise<any> {
    try {
      const deletedVendorProfileResults = await this.fluxezService.delete('vendor_profiles', id);
      const deletedVendorProfile = deletedVendorProfileResults[0];

      if (!deletedVendorProfile) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('vendor_profiles.deleted', {
        entity: 'vendor_profiles',
        id: id
      });

      return deletedVendorProfile;
    } catch (error) {
      this.handleError('delete', error);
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

      const submissionResults = await this.fluxezService.insert('vendor', {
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
      const eventResults = await this.fluxezService.insert('orders', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onViewOrder',
        component_type: 'order-history-list',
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
