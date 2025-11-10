import { Injectable, Logger, NotFoundException, BadRequestException, InternalServerErrorException, Inject } from '@nestjs/common';
import { FluxezService } from '../../fluxez/fluxez.service';
import * as crypto from 'crypto';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class HomeService {
  private readonly logger = new Logger(HomeService.name);

  constructor(
    private readonly fluxezService: FluxezService,
    private readonly eventEmitter: EventEmitter2
  ) {}

  /**
   * Find All Products
   */
  async findAllProducts(filters?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, ...whereConditions } = filters || {};
      const mergedConditions = { ...whereConditions, ...({ is_featured: "filters.is_featured" }) };

      const productList = await this.fluxezService.findMany('products', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase(), select: ['id', 'name', 'price', 'image_url', 'is_featured'] });

      // Validate data structure for alert-banner component
      if (productList && Array.isArray(productList) && productList.length > 0) {
        const sampleItem = productList[0];
        const missingFields = ['id', 'type', 'message', 'active'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: alert-banner] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for alert-banner component
      if (productList && Array.isArray(productList) && productList.length > 0) {
        const sampleItem = productList[0];
        const missingFields = ['alert_id', 'user_id', 'dismissed_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: alert-banner] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for product-grid component
      if (productList && Array.isArray(productList) && productList.length > 0) {
        const sampleItem = productList[0];
        const missingFields = ['id', 'name', 'price', 'image_url', 'stock', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-grid] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for basic-contact-form component
      if (productList && Array.isArray(productList) && productList.length > 0) {
        const sampleItem = productList[0];
        const missingFields = ['id', 'name', 'email', 'message', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: basic-contact-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return productList;
    } catch (error) {
      this.handleError('find_all_products', error);
    }
  }

  /**
   * Find All Categories
   */
  async findAllCategories(filters?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, ...whereConditions } = filters || {};
      const mergedConditions = { ...whereConditions, ...({  }) };

      const categoryList = await this.fluxezService.findMany('categories', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase(), select: ['id', 'name', 'slug'] });

      // Validate data structure for alert-banner component
      if (categoryList && Array.isArray(categoryList) && categoryList.length > 0) {
        const sampleItem = categoryList[0];
        const missingFields = ['id', 'type', 'message', 'active'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: alert-banner] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for alert-banner component
      if (categoryList && Array.isArray(categoryList) && categoryList.length > 0) {
        const sampleItem = categoryList[0];
        const missingFields = ['alert_id', 'user_id', 'dismissed_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: alert-banner] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for product-grid component
      if (categoryList && Array.isArray(categoryList) && categoryList.length > 0) {
        const sampleItem = categoryList[0];
        const missingFields = ['id', 'name', 'price', 'image_url', 'stock', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-grid] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for basic-contact-form component
      if (categoryList && Array.isArray(categoryList) && categoryList.length > 0) {
        const sampleItem = categoryList[0];
        const missingFields = ['id', 'name', 'email', 'message', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: basic-contact-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return categoryList;
    } catch (error) {
      this.handleError('find_all_categories', error);
    }
  }

  /**
   * Get Alerts
   */
  async getAlerts(filters?: any, pagination?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, ...whereConditions } = filters || {};
      const mergedConditions = { ...whereConditions, ...({ active: true }) };

      const alerts = await this.fluxezService.findMany('alerts', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase() });

      // Validate data structure for alert-banner component
      if (alerts && Array.isArray(alerts) && alerts.length > 0) {
        const sampleItem = alerts[0];
        const missingFields = ['id', 'type', 'message', 'active'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: alert-banner] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for alert-banner component
      if (alerts && Array.isArray(alerts) && alerts.length > 0) {
        const sampleItem = alerts[0];
        const missingFields = ['alert_id', 'user_id', 'dismissed_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: alert-banner] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for product-grid component
      if (alerts && Array.isArray(alerts) && alerts.length > 0) {
        const sampleItem = alerts[0];
        const missingFields = ['id', 'name', 'price', 'image_url', 'stock', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-grid] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for basic-contact-form component
      if (alerts && Array.isArray(alerts) && alerts.length > 0) {
        const sampleItem = alerts[0];
        const missingFields = ['id', 'name', 'email', 'message', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: basic-contact-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return alerts;
    } catch (error) {
      this.handleError('getAlerts', error);
    }
  }

  /**
   * Find Products With Filters
   */
  async findProductsWithFilters(userId?: string, filters?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, ...whereConditions } = filters || {};
      const mergedConditions = { ...whereConditions };

      const products = await this.fluxezService.findMany('products', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'ASC').toLowerCase() });

      // Validate data structure for alert-banner component
      if (products && Array.isArray(products) && products.length > 0) {
        const sampleItem = products[0];
        const missingFields = ['id', 'type', 'message', 'active'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: alert-banner] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for alert-banner component
      if (products && Array.isArray(products) && products.length > 0) {
        const sampleItem = products[0];
        const missingFields = ['alert_id', 'user_id', 'dismissed_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: alert-banner] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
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

      // Validate data structure for basic-contact-form component
      if (products && Array.isArray(products) && products.length > 0) {
        const sampleItem = products[0];
        const missingFields = ['id', 'name', 'email', 'message', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: basic-contact-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return products;
    } catch (error) {
      this.handleError('find_products_with_filters', error);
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
  async submitContactForm(createDto?: any): Promise<any> {
    try {
      const contactSubmissionsResults = await this.fluxezService.insert('contact_submissions', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date()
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
  async findAll(query?: any): Promise<any> {
    try {
      // Separate filter conditions from pagination/sort params
      const { page, limit, sort_by, sort_order, search, filters, ...whereConditions } = query || {};
      const filterConditions = filters ? (typeof filters === 'string' ? JSON.parse(filters) : filters) : {};
      const mergedConditions = { ...whereConditions, ...filterConditions, ...({  }) };

      const homes = await this.fluxezService.findMany('homes', mergedConditions, { limit: limit || 20, orderBy: sort_by || 'created_at', order: (sort_order || 'desc').toLowerCase() });

      // Validate data structure for alert-banner component
      if (homes && Array.isArray(homes) && homes.length > 0) {
        const sampleItem = homes[0];
        const missingFields = ['id', 'type', 'message', 'active'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: alert-banner] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for alert-banner component
      if (homes && Array.isArray(homes) && homes.length > 0) {
        const sampleItem = homes[0];
        const missingFields = ['alert_id', 'user_id', 'dismissed_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: alert-banner] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for product-grid component
      if (homes && Array.isArray(homes) && homes.length > 0) {
        const sampleItem = homes[0];
        const missingFields = ['id', 'name', 'price', 'image_url', 'stock', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: product-grid] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      // Validate data structure for basic-contact-form component
      if (homes && Array.isArray(homes) && homes.length > 0) {
        const sampleItem = homes[0];
        const missingFields = ['id', 'name', 'email', 'message', 'created_at'].filter(field => !(field in sampleItem));
        if (missingFields.length > 0) {
          this.logger.warn(`[Component: basic-contact-form] Missing required fields in data: ${missingFields.join(', ')}. Component may not display correctly.`);
          this.logger.warn(`Available fields: ${Object.keys(sampleItem).join(', ')}`);
        }
      }

      return homes;
    } catch (error) {
      this.handleError('find_all', error);
    }
  }

  /**
   * Find One
   */
  async findOne(id?: string): Promise<any> {
    try {
      const homeResults = await this.fluxezService.findOne('homes', { id });
      const home = homeResults[0];

      if (!home) {
        throw new NotFoundException('Record not found');
      }

      return home;
    } catch (error) {
      this.handleError('find_one', error);
    }
  }

  /**
   * Create
   */
  async create(createDto?: any): Promise<any> {
    try {
      const homeResults = await this.fluxezService.insert('homes', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date()
      });
      const home = homeResults[0];

      // Emit creation event
      this.eventEmitter.emit('homes.created', {
        entity: 'homes',
        id: home.id
      });

      return home;
    } catch (error) {
      this.handleError('create', error);
    }
  }

  /**
   * Update
   */
  async update(id?: string, updateDto?: any): Promise<any> {
    try {
      const homeResults = await this.fluxezService.update('homes', { id: id }, { ...updateDto, updated_at: new Date() });
      const home = homeResults[0];

      if (!home) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('homes.updated', {
        entity: 'homes',
        id: id
      });

      return home;
    } catch (error) {
      this.handleError('update', error);
    }
  }

  /**
   * Delete
   */
  async delete(id?: string): Promise<any> {
    try {
      const deletedHomeResults = await this.fluxezService.delete('homes', id);
      const deletedHome = deletedHomeResults[0];

      if (!deletedHome) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('homes.deleted', {
        entity: 'homes',
        id: id
      });

      return deletedHome;
    } catch (error) {
      this.handleError('delete', error);
    }
  }

  /**
   * Update Product
   */
  async updateProduct(id?: string, updateDto?: any): Promise<any> {
    try {
      const updatedProductResults = await this.fluxezService.update('products', { id: id }, { ...updateDto, updated_at: new Date() });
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
  async deleteProduct(id?: string): Promise<any> {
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
  async createProduct(createDto?: any): Promise<any> {
    try {
      const newProductResults = await this.fluxezService.insert('products', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date()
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
   * Update Category
   */
  async updateCategory(id?: string, updateDto?: any): Promise<any> {
    try {
      const updatedCategoryResults = await this.fluxezService.update('categories', { id: id }, { ...updateDto, updated_at: new Date() });
      const updatedCategory = updatedCategoryResults[0];

      if (!updatedCategory) {
        throw new NotFoundException('Record not found for update');
      }

      // Emit update event
      this.eventEmitter.emit('categories.updated', {
        entity: 'categories',
        id: id
      });

      return updatedCategory;
    } catch (error) {
      this.handleError('update_category', error);
    }
  }

  /**
   * Delete Category
   */
  async deleteCategory(id?: string): Promise<any> {
    try {
      const deletedCategoryResults = await this.fluxezService.delete('categories', id);
      const deletedCategory = deletedCategoryResults[0];

      if (!deletedCategory) {
        throw new NotFoundException('Record not found for deletion');
      }

      // Emit deletion event
      this.eventEmitter.emit('categories.deleted', {
        entity: 'categories',
        id: id
      });

      return deletedCategory;
    } catch (error) {
      this.handleError('delete_category', error);
    }
  }

  /**
   * Create Category
   */
  async createCategory(createDto?: any): Promise<any> {
    try {
      const newCategoryResults = await this.fluxezService.insert('categories', {
        ...createDto,
        id: createDto.id || crypto.randomUUID(),
        created_at: new Date(),
        updated_at: new Date()
      });
      const newCategory = newCategoryResults[0];

      // Emit creation event
      this.eventEmitter.emit('categories.created', {
        entity: 'categories',
        id: newCategory.id
      });

      return newCategory;
    } catch (error) {
      this.handleError('create_category', error);
    }
  }


  // Event Handlers

  /**
   * Handle onProductClick event
   */
  async onProductClick(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('products', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onProductClick',
        component_type: 'product-grid',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('productclick', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'productclick'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onProductClick', error);
    }
  }

  /**
   * Add item to cart
   */
  async onAddToCart(dto: any, user: any): Promise<any> {
    try {
      // Check product availability
      const productResults = await this.fluxezService.findOne('products', { id: dto.productId });
      const product = productResults[0];

      if (!product) {
        throw new NotFoundException('Product not found');
      }

      if (!product.in_stock || product.stock_quantity < (dto.quantity || 1)) {
        throw new BadRequestException('Product not available in requested quantity');
      }

      // Check if item already exists in cart
      const existingResults = await this.fluxezService.findOne('cart_items', {
        user_id: user.id,
        product_id: dto.productId,
        variant: dto.variant || null
      });
      const existingItem = existingResults[0];

      let result;
      if (existingItem) {
        // Update existing cart item quantity
        const updateResults = await this.fluxezService.update('cart_items',
          { id: existingItem.id },
          {
            quantity: existingItem.quantity + (dto.quantity || 1),
            updated_at: new Date()
          }
        );
        result = updateResults[0];
      } else {
        // Create new cart item
        const insertResults = await this.fluxezService.insert('cart_items', {
          id: crypto.randomUUID(),
          user_id: user.id,
          product_id: dto.productId,
          quantity: dto.quantity || 1,
          variant: dto.variant,
          price: product.price,
          metadata: dto.metadata,
          created_at: new Date(),
          updated_at: new Date()
        });
        result = insertResults[0];
      }

      // Get updated cart totals
      const cartResults = await this.fluxezService.findMany('cart_items', { user_id: user.id });
      const cartTotal = cartResults.reduce((sum, item) => sum + (item.price * item.quantity), 0);

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('addtocart', {
        room: user ? `user_${user.id}` : 'public',
        data: result,
        timestamp: new Date(),
        userId: user?.id,
        event: 'addtocart'
      });
    }

      return {
        success: true,
        message: 'Item added to cart successfully',
        data: {
          cartItem: result,
          cartTotal,
          cartCount: cartResults.length
        }
      };
    } catch (error) {
      this.handleError('onAddToCart', error);
    }
  }

  /**
   * Handle onCategoryClick event
   */
  async onCategoryClick(data: any, user?: any): Promise<any> {
    try {
      // Log the event
      const eventResults = await this.fluxezService.insert('categories', {
        id: crypto.randomUUID(),
        user_id: user?.id,
        event_type: 'onCategoryClick',
        component_type: 'data-table',
        data,
        created_at: new Date()
      });

      
    // Emit realtime event
    if (this.eventEmitter) {
      this.eventEmitter.emit('categoryclick', {
        room: user ? `user_${user.id}` : 'public',
        data: eventResults[0],
        timestamp: new Date(),
        userId: user?.id,
        event: 'categoryclick'
      });
    }

      return {
        success: true,
        message: 'Event processed successfully',
        data: eventResults[0]
      };
    } catch (error) {
      this.handleError('onCategoryClick', error);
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
