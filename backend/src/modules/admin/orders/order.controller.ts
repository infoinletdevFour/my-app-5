import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Request, HttpStatus, UseGuards, Logger } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { OrderService } from './order.service';
import { QueryDto, OrderQueryDto, CreateOrderDto, UpdateOrderDto } from './dto';


@ApiTags('admin - Orders')
@Controller('admin/orders')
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

      const orders = await this.orderService.findAllOrders(userId, query, { page: query?.page, limit: query?.limit });

      return {
        success: true,
        message: 'Orders retrieved successfully',
        data: orders
      };
    } catch (error) {
      this.logger.error('Error in get_orders:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Create Order' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully created order'
  })
  @ApiBearerAuth()
  @ApiBody({ type: CreateOrderDto })
  @UseGuards(JwtAuthGuard)
  @Post()
  async createOrder(@Request() req: any, @Body() createDto: CreateOrderDto): Promise<any> {
    this.logger.log('create_order called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const newOrder = await this.orderService.createOrder(userId, createDto);

      return {
        success: true,
        message: 'Order created successfully',
        data: newOrder
      };
    } catch (error) {
      this.logger.error('Error in create_order:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Update Order' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully updated order'
  })
  @ApiBearerAuth()
  @ApiBody({ type: UpdateOrderDto })
  @ApiParam({ name: 'id', description: 'Resource ID' })
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async updateOrder(@Request() req: any, @Param('id') id: string, @Body() updateDto: UpdateOrderDto): Promise<any> {
    this.logger.log('update_order called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const updatedOrder = await this.orderService.updateOrder(userId, id, updateDto);

      return {
        success: true,
        message: 'Order updated successfully',
        data: updatedOrder
      };
    } catch (error) {
      this.logger.error('Error in update_order:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Delete Order' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully deleted order'
  })
  @ApiBearerAuth()
  @ApiParam({ name: 'id', description: 'Resource ID' })
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async deleteOrder(@Request() req: any, @Param('id') id: string): Promise<any> {
    this.logger.log('delete_order called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const deletedOrder = await this.orderService.deleteOrder(userId, id);

      return {
        success: true,
        message: 'Order deleted successfully',
        data: deletedOrder
      };
    } catch (error) {
      this.logger.error('Error in delete_order:', error);
      throw error;
    }

  }
}
