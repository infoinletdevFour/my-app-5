import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Request, HttpStatus, UseGuards, Logger } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { CheckoutService } from './checkout.service';
import { QueryDto, OrderSummaryDto, CreateOrderDto } from './dto';


@ApiTags('frontend - Checkout')
@Controller('checkout')
export class CheckoutController {
  private readonly logger = new Logger(CheckoutController.name);

  constructor(
    private readonly checkoutService: CheckoutService
  ) {}

  @ApiOperation({ summary: 'Get Order Summary' })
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
  @Get('orders/summary')
  async getOrderSummary(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_order_summary called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const orderSummary = await this.checkoutService.getOrderSummary(userId, query?.cartId);

      return {
        success: true,
        message: 'Order Summary retrieved successfully',
        data: orderSummary
      };
    } catch (error) {
      this.logger.error('Error in get_order_summary:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Submit Order' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully created order'
  })
  @ApiBearerAuth()
  @ApiBody({ type: CreateOrderDto })
  @UseGuards(JwtAuthGuard)
  @Post('orders')
  async submitOrder(@Request() req: any, @Body() createDto: any): Promise<any> {
    this.logger.log('submit_order called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const newOrder = await this.checkoutService.createOrder(userId, createDto);

      return {
        success: true,
        message: 'Submit Order created successfully',
        data: newOrder
      };
    } catch (error) {
      this.logger.error('Error in submit_order:', error);
      throw error;
    }

  }
}
