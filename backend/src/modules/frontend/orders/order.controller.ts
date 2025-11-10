import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Request, HttpStatus, UseGuards, Logger } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { OrderService } from './order.service';
import { QueryDto, GetOrdersDto } from './dto';


@ApiTags('frontend - Orders')
@Controller('orders')
export class OrderController {
  private readonly logger = new Logger(OrderController.name);

  constructor(
    private readonly orderService: OrderService
  ) {}

  @ApiOperation({ summary: 'Get Orders' })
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
  @Get()
  async getOrders(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_orders called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const arrayOfOrders = await this.orderService.findUserOrders(userId, query);

      return {
        success: true,
        message: 'Orders retrieved successfully',
        data: arrayOfOrders
      };
    } catch (error) {
      this.logger.error('Error in get_orders:', error);
      throw error;
    }

  }
}
