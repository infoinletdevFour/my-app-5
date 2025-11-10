import { Injectable, Logger, NotFoundException, BadRequestException, InternalServerErrorException, Inject } from '@nestjs/common';
import { FluxezService } from '../../fluxez/fluxez.service';
import * as crypto from 'crypto';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class ProfileService {
  private readonly logger = new Logger(ProfileService.name);

  constructor(
    private readonly fluxezService: FluxezService,
    private readonly eventEmitter: EventEmitter2
  ) {}

  /**
   * Find User Profile
   */
  async findUserProfile(userId?: string): Promise<any> {
    try {
      const resultResults = await this.fluxezService.findOne('users', { id: userId });
      const result = resultResults[0];

      return result;
    } catch (error) {
      this.handleError('find_user_profile', error);
    }
  }

  /**
   * Find User Orders
   */
  async findUserOrders(userId?: string, filters?: any, pagination?: any): Promise<any> {
    try {
      // WARNING: Logic type 'find_all' requires table_name but none was provided
      const result = null;

      return result;
    } catch (error) {
      this.handleError('find_user_orders', error);
    }
  }

  /**
   * Find User Wishlist
   */
  async findUserWishlist(userId?: string): Promise<any> {
    try {
      // WARNING: Logic type 'find_all' requires table_name but none was provided
      const result = null;

      return result;
    } catch (error) {
      this.handleError('find_user_wishlist', error);
    }
  }

  /**
   * Find Profile By User Id
   */
  async findProfileByUserId(userId?: string): Promise<any> {
    try {
      // TODO: Implement find logic
      const profiles = null;

      return profiles;
    } catch (error) {
      this.handleError('find_profile_by_user_id', error);
    }
  }

  /**
   * Update User Profile
   */
  async updateUserProfile(userId?: string, profileData?: any): Promise<any> {
    try {
      const profilesResults = await this.fluxezService.update('profiles', { user_id: userId }, { updated_at: new Date(), ...(userId && { updated_by: userId }) });
      const profiles = profilesResults[0];

      if (!profiles) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('profiles.updated', {
        entity: 'profiles',
        id: userId
      });

      return profiles;
    } catch (error) {
      this.handleError('update_user_profile', error);
    }
  }

  /**
   * Add Wishlist Item
   */
  async addWishlistItem(userId?: string, productId?: any): Promise<any> {
    try {
      const wishlistsResults = await this.fluxezService.insert('wishlists', {
        ...productId,
        id: productId.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date(),
        ...(userId && { created_by: userId })
      });
      const wishlists = wishlistsResults[0];

      // Emit creation event
      this.eventEmitter.emit('wishlists.created', {
        entity: 'wishlists',
        id: wishlists.id
      });

      return wishlists;
    } catch (error) {
      this.handleError('add_wishlist_item', error);
    }
  }

  /**
   * Delete Wishlist Item
   */
  async deleteWishlistItem(userId?: string, productId?: any): Promise<any> {
    try {
      const wishlistsResults = await this.fluxezService.delete('wishlists', userId);
      const wishlists = wishlistsResults[0];

      if (!wishlists) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('wishlists.deleted', {
        entity: 'wishlists',
        id: userId
      });

      return wishlists;
    } catch (error) {
      this.handleError('delete_wishlist_item', error);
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

      const profiles = await this.fluxezService.findMany('profiles', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      // Validate data structure for wishlist component
      if (profiles && Array.isArray(profiles) && profiles.length > 0) {
        const sampleItem = profiles[0];
        const missingFields = ['id', 'user_id', 'product_id', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: wishlist] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return profiles;
    } catch (error) {
      this.handleError('find_all', error);
    }
  }

  /**
   * Find One
   */
  async findOne(id?: string): Promise<any> {
    try {
      const profileResults = await this.fluxezService.findOne('profiles', { id });
      const profile = profileResults[0];

      if (!profile) {
        throw new NotFoundException('Record not found');
      }

      return profile;
    } catch (error) {
      this.handleError('find_one', error);
    }
  }

  /**
   * Create
   */
  async create(createDto?: any): Promise<any> {
    try {
      const profileResults = await this.fluxezService.insert('profiles', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date()
      });
      const profile = profileResults[0];

      // Emit creation event
      this.eventEmitter.emit('profiles.created', {
        entity: 'profiles',
        id: profile.id
      });

      return profile;
    } catch (error) {
      this.handleError('create', error);
    }
  }

  /**
   * Update
   */
  async update(id?: string, updateDto?: any): Promise<any> {
    try {
      const profileResults = await this.fluxezService.update('profiles', { id: id }, { ...updateDto, updated_at: new Date() });
      const profile = profileResults[0];

      if (!profile) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('profiles.updated', {
        entity: 'profiles',
        id: id
      });

      return profile;
    } catch (error) {
      this.handleError('update', error);
    }
  }

  /**
   * Delete
   */
  async delete(id?: string): Promise<any> {
    try {
      const deletedProfileResults = await this.fluxezService.delete('profiles', id);
      const deletedProfile = deletedProfileResults[0];

      if (!deletedProfile) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('profiles.deleted', {
        entity: 'profiles',
        id: id
      });

      return deletedProfile;
    } catch (error) {
      this.handleError('delete', error);
    }
  }


  // Event Handlers

  /**
   * Handle onUpdateProfile event
   */
  async onUpdateProfile(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('user', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onUpdateProfile',
        component_type: 'user-profile',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('updateprofile', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'updateprofile'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onUpdateProfile', error);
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
        component_type: 'order-history-list',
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
   * Handle onRemoveFromWishlist event
   */
  async onRemoveFromWishlist(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('wishlists', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onRemoveFromWishlist',
        component_type: 'wishlist',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('removefromwishlist', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'removefromwishlist'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onRemoveFromWishlist', error);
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
