import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Request, HttpStatus, UseGuards, Logger } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { ProductService } from './product.service';
import { QueryDto, GetProductsDto } from './dto';


@ApiTags('frontend - Products')
@Controller('products')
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
  @ApiQuery({ name: 'page', required: false, description: 'Page number', example: 1 })
  @ApiQuery({ name: 'limit', required: false, description: 'Items per page', example: 10 })
  @ApiQuery({ name: 'search', required: false, description: 'Search term' })
  @ApiQuery({ name: 'sort_by', required: false, description: 'Sort field' })
  @ApiQuery({ name: 'sort_order', required: false, description: 'Sort order', enum: ['ASC', 'DESC'] })
  @ApiQuery({ name: 'filters', required: false, description: 'Filter criteria' })
  @Get()
  async getProducts(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_products called');

    try {
      // Extract userId from request (optional for public endpoints)
      const userId = req.user?.sub || req.query?.user_id || req.query?.userId || req.body?.user_id || req.body?.userId;

      const arrayOfProducts = await this.productService.findProductsWithFilters(userId, query);

      return {
        success: true,
        message: 'Products retrieved successfully',
        data: arrayOfProducts
      };
    } catch (error) {
      this.logger.error('Error in get_products:', error);
      throw error;
    }

  }
}
