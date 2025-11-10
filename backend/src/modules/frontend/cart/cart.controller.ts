import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Request, HttpStatus, UseGuards, Logger } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { CartService } from './cart.service';
import { QueryDto, CartQueryDto, CartSummaryDto } from './dto';


@ApiTags('frontend - Cart')
@Controller('cart')
export class CartController {
  private readonly logger = new Logger(CartController.name);

  constructor(
    private readonly cartService: CartService
  ) {}

  @ApiOperation({ summary: 'Get Cart Items' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully retrieved items'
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
  async getCartItems(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_cart_items called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const cartItems = await this.cartService.findCartItems(userId, { page: query?.page, limit: query?.limit });

      return {
        success: true,
        message: 'Cart Items retrieved successfully',
        data: cartItems
      };
    } catch (error) {
      this.logger.error('Error in get_cart_items:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Get Cart Summary' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully retrieved summary'
  })
  @ApiBearerAuth()
  @ApiQuery({ name: 'page', required: false, description: 'Page number', example: 1 })
  @ApiQuery({ name: 'limit', required: false, description: 'Items per page', example: 10 })
  @ApiQuery({ name: 'search', required: false, description: 'Search term' })
  @ApiQuery({ name: 'sort_by', required: false, description: 'Sort field' })
  @ApiQuery({ name: 'sort_order', required: false, description: 'Sort order', enum: ['ASC', 'DESC'] })
  @ApiQuery({ name: 'filters', required: false, description: 'Filter criteria' })
  @UseGuards(JwtAuthGuard)
  @Get('summary')
  async getCartSummary(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_cart_summary called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const cartSummary = await this.cartService.calculateCartSummary(userId);

      return {
        success: true,
        message: 'Cart Summary retrieved successfully',
        data: cartSummary
      };
    } catch (error) {
      this.logger.error('Error in get_cart_summary:', error);
      throw error;
    }

  }
}
