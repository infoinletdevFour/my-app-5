import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Request, HttpStatus, UseGuards, Logger } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { HomeService } from './home.service';
import { QueryDto, ProductQueryDto, CategoryQueryDto } from './dto';


@ApiTags('frontend - Home')
@Controller('home')
export class HomeController {
  private readonly logger = new Logger(HomeController.name);

  constructor(
    private readonly homeService: HomeService
  ) {}

  @ApiOperation({ summary: 'Get Featured Products' })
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
  @Get('products?is_featured=true')
  async getFeaturedProducts(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_featured_products called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const products = await this.homeService.findAllProducts(query);

      return {
        success: true,
        message: 'Featured Products retrieved successfully',
        data: products
      };
    } catch (error) {
      this.logger.error('Error in get_featured_products:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Get Categories' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully retrieved categories'
  })
  @ApiBearerAuth()
  @ApiQuery({ name: 'page', required: false, description: 'Page number', example: 1 })
  @ApiQuery({ name: 'limit', required: false, description: 'Items per page', example: 10 })
  @ApiQuery({ name: 'search', required: false, description: 'Search term' })
  @ApiQuery({ name: 'sort_by', required: false, description: 'Sort field' })
  @ApiQuery({ name: 'sort_order', required: false, description: 'Sort order', enum: ['ASC', 'DESC'] })
  @ApiQuery({ name: 'filters', required: false, description: 'Filter criteria' })
  @UseGuards(JwtAuthGuard)
  @Get('categories')
  async getCategories(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_categories called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const categories = await this.homeService.findAllCategories(query);

      return {
        success: true,
        message: 'Categories retrieved successfully',
        data: categories
      };
    } catch (error) {
      this.logger.error('Error in get_categories:', error);
      throw error;
    }

  }
}
