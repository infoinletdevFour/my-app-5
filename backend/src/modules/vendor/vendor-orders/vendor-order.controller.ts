import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Request, HttpStatus, UseGuards, Logger } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { VendorOrderService } from './vendor-order.service';
import { QueryDto, OrderQueryDto, UpdateOrderStatusDto } from './dto';


@ApiTags('vendor - Vendor Orders')
@Controller('vendor/vendor-orders')
export class VendorOrderController {
  private readonly logger = new Logger(VendorOrderController.name);

  constructor(
    private readonly vendorOrderService: VendorOrderService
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
  @Get('orders')
  async getOrders(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_orders called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const orders = await this.vendorOrderService.findVendorOrders(userId, query);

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

  @ApiOperation({ summary: 'Update Order Status' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully updated status'
  })
  @ApiBearerAuth()
  @ApiBody({ type: UpdateOrderStatusDto })
  @ApiParam({ name: 'id', description: 'Resource ID' })
  @UseGuards(JwtAuthGuard)
  @Put('orders/:id/status')
  async updateOrderStatus(@Request() req: any, @Param('id') id: string, @Body() updateDto: UpdateOrderStatusDto): Promise<any> {
    this.logger.log('update_order_status called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const updatedOrder = await this.vendorOrderService.updateOrderStatus(userId, id, updateDto);

      return {
        success: true,
        message: 'Order Status updated successfully',
        data: updatedOrder
      };
    } catch (error) {
      this.logger.error('Error in update_order_status:', error);
      throw error;
    }

  }
}
