import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Request, HttpStatus, UseGuards, Logger } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { DashboardService } from './dashboard.service';
import { QueryDto, AnalyticsQueryDto, OrderQueryDto, ProductQueryDto, UserQueryDto } from './dto';


@ApiTags('admin - Dashboard')
@Controller('admin/dashboard')
export class DashboardController {
  private readonly logger = new Logger(DashboardController.name);

  constructor(
    private readonly dashboardService: DashboardService
  ) {}

  @ApiOperation({ summary: 'Get Analytics' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully retrieved analytics'
  })
  @ApiBearerAuth()
  @ApiQuery({ name: 'page', required: false, description: 'Page number', example: 1 })
  @ApiQuery({ name: 'limit', required: false, description: 'Items per page', example: 10 })
  @ApiQuery({ name: 'search', required: false, description: 'Search term' })
  @ApiQuery({ name: 'sort_by', required: false, description: 'Sort field' })
  @ApiQuery({ name: 'sort_order', required: false, description: 'Sort order', enum: ['ASC', 'DESC'] })
  @ApiQuery({ name: 'filters', required: false, description: 'Filter criteria' })
  @UseGuards(JwtAuthGuard)
  @Get('analytics')
  async getAnalytics(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_analytics called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const analytics = await this.dashboardService.getOverview(userId);

      return {
        success: true,
        message: 'Analytics retrieved successfully',
        data: analytics
      };
    } catch (error) {
      this.logger.error('Error in get_analytics:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Get Recent Orders' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully retrieved orders'
  })
  @ApiBearerAuth()
  @ApiQuery({ name: 'page', required: false, description: 'Page number', example: 1 })
  @ApiQuery({ name: 'limit', required: false, description: 'Items per page', example: 10 })
  @ApiQuery({ name: 'search', required: false, description: 'Search term' })
  @ApiQuery({ name: 'sort_by', required: false, description: 'Sort field' })
  @ApiQuery({ name: 'sort_order', required: false, description: 'Sort order', enum: ['ASC', 'DESC'] })
  @ApiQuery({ name: 'filters', required: false, description: 'Filter criteria' })
  @UseGuards(JwtAuthGuard)
  @Get('orders')
  async getRecentOrders(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_recent_orders called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const orders = await this.dashboardService.findAllOrders(userId, query);

      return {
        success: true,
        message: 'Recent Orders retrieved successfully',
        data: orders
      };
    } catch (error) {
      this.logger.error('Error in get_recent_orders:', error);
      throw error;
    }

  }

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
  @Get('products')
  async getProducts(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_products called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const products = await this.dashboardService.findAllProducts(userId, query);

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

  @ApiOperation({ summary: 'Get Users' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully retrieved users'
  })
  @ApiBearerAuth()
  @ApiQuery({ name: 'page', required: false, description: 'Page number', example: 1 })
  @ApiQuery({ name: 'limit', required: false, description: 'Items per page', example: 10 })
  @ApiQuery({ name: 'search', required: false, description: 'Search term' })
  @ApiQuery({ name: 'sort_by', required: false, description: 'Sort field' })
  @ApiQuery({ name: 'sort_order', required: false, description: 'Sort order', enum: ['ASC', 'DESC'] })
  @ApiQuery({ name: 'filters', required: false, description: 'Filter criteria' })
  @UseGuards(JwtAuthGuard)
  @Get('users')
  async getUsers(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_users called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const users = await this.dashboardService.findAllUsers(userId, query);

      return {
        success: true,
        message: 'Users retrieved successfully',
        data: users
      };
    } catch (error) {
      this.logger.error('Error in get_users:', error);
      throw error;
    }

  }
}
