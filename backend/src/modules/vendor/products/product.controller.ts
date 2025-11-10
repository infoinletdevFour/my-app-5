import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Request, HttpStatus, UseGuards, Logger } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { ProductService } from './product.service';
import { QueryDto, ProductQueryDto, CreateProductDto, UpdateProductDto } from './dto';


@ApiTags('vendor - Products')
@Controller('vendor/products')
export class ProductController {
  private readonly logger = new Logger(ProductController.name);

  constructor(
    private readonly productService: ProductService
  ) {}

  @ApiOperation({ summary: 'Get Products' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully retrieved products'
  })
  @ApiBearerAuth()
  @ApiQuery({ name: 'page', required: false, description: 'Page number', example: 1 })
  @ApiQuery({ name: 'limit', required: false, description: 'Items per page', example: 10 })
  @ApiQuery({ name: 'search', required: false, description: 'Search term' })
  @ApiQuery({ name: 'sort_by', required: false, description: 'Sort field' })
  @ApiQuery({ name: 'sort_order', required: false, description: 'Sort order', enum: ['ASC', 'DESC'] })
  @ApiQuery({ name: 'filters', required: false, description: 'Filter criteria' })
  @UseGuards(JwtAuthGuard)
  @Get()
  async getProducts(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_products called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const products = await this.productService.findVendorProducts(userId, query);

      return {
        success: true,
        message: 'Products retrieved successfully',
        data: products
      };
    } catch (error) {
      this.logger.error('Error in get_products:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Create Product' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully created product'
  })
  @ApiBearerAuth()
  @ApiBody({ type: CreateProductDto })
  @UseGuards(JwtAuthGuard)
  @Post()
  async createProduct(@Request() req: any, @Body() createDto: CreateProductDto): Promise<any> {
    this.logger.log('create_product called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const newProduct = await this.productService.createProduct(userId, createDto);

      return {
        success: true,
        message: 'Product created successfully',
        data: newProduct
      };
    } catch (error) {
      this.logger.error('Error in create_product:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Update Product' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully updated product'
  })
  @ApiBearerAuth()
  @ApiBody({ type: UpdateProductDto })
  @ApiParam({ name: 'id', description: 'Resource ID' })
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async updateProduct(@Request() req: any, @Param('id') id: string, @Body() updateDto: UpdateProductDto): Promise<any> {
    this.logger.log('update_product called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const updatedProduct = await this.productService.updateProduct(userId, id, updateDto);

      return {
        success: true,
        message: 'Product updated successfully',
        data: updatedProduct
      };
    } catch (error) {
      this.logger.error('Error in update_product:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Delete Product' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully deleted product'
  })
  @ApiBearerAuth()
  @ApiParam({ name: 'id', description: 'Resource ID' })
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async deleteProduct(@Request() req: any, @Param('id') id: string): Promise<any> {
    this.logger.log('delete_product called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const deletedProduct = await this.productService.deleteProduct(userId, id);

      return {
        success: true,
        message: 'Product deleted successfully',
        data: deletedProduct
      };
    } catch (error) {
      this.logger.error('Error in delete_product:', error);
      throw error;
    }

  }
}
