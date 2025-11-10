import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Request, HttpStatus, UseGuards, Logger } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { VendorProfileService } from './vendor-profile.service';
import { QueryDto, VendorProfileDto, UpdateVendorProfileDto, VendorOrdersQueryDto } from './dto';


@ApiTags('vendor - Vendor Profile')
@Controller('vendor/vendor-profile')
export class VendorProfileController {
  private readonly logger = new Logger(VendorProfileController.name);

  constructor(
    private readonly vendorProfileService: VendorProfileService
  ) {}

  @ApiOperation({ summary: 'Get Vendor Profile' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully retrieved profile'
  })
  @ApiBearerAuth()
  @ApiQuery({ name: 'page', required: false, description: 'Page number', example: 1 })
  @ApiQuery({ name: 'limit', required: false, description: 'Items per page', example: 10 })
  @ApiQuery({ name: 'search', required: false, description: 'Search term' })
  @ApiQuery({ name: 'sort_by', required: false, description: 'Sort field' })
  @ApiQuery({ name: 'sort_order', required: false, description: 'Sort order', enum: ['ASC', 'DESC'] })
  @ApiQuery({ name: 'filters', required: false, description: 'Filter criteria' })
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async getVendorProfile(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_vendor_profile called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const vendor = await this.vendorProfileService.findVendorById(userId);

      return {
        success: true,
        message: 'Vendor Profile retrieved successfully',
        data: vendor
      };
    } catch (error) {
      this.logger.error('Error in get_vendor_profile:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Update Vendor Profile' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully updated profile'
  })
  @ApiBearerAuth()
  @ApiBody({ type: UpdateVendorProfileDto })
  @UseGuards(JwtAuthGuard)
  @Put('profile')
  async updateVendorProfile(@Request() req: any, @Body() updateDto: UpdateVendorProfileDto): Promise<any> {
    this.logger.log('update_vendor_profile called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const updatedVendor = await this.vendorProfileService.updateVendor(userId, updateDto);

      return {
        success: true,
        message: 'Vendor Profile updated successfully',
        data: updatedVendor
      };
    } catch (error) {
      this.logger.error('Error in update_vendor_profile:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Get Vendor Orders' })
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
  async getVendorOrders(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_vendor_orders called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const orders = await this.vendorProfileService.findOrdersByVendor(userId, query);

      return {
        success: true,
        message: 'Vendor Orders retrieved successfully',
        data: orders
      };
    } catch (error) {
      this.logger.error('Error in get_vendor_orders:', error);
      throw error;
    }

  }
}
