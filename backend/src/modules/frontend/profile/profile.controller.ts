import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Request, HttpStatus, UseGuards, Logger } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { ProfileService } from './profile.service';
import { QueryDto, UserProfileDto, OrderHistoryDto, WishlistDto } from './dto';


@ApiTags('frontend - Profile')
@Controller('profile')
export class ProfileController {
  private readonly logger = new Logger(ProfileController.name);

  constructor(
    private readonly profileService: ProfileService
  ) {}

  @ApiOperation({ summary: 'Get User Profile' })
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
  @Get('users/profile')
  async getUserProfile(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_user_profile called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const user = await this.profileService.findUserProfile(userId);

      return {
        success: true,
        message: 'User Profile retrieved successfully',
        data: user
      };
    } catch (error) {
      this.logger.error('Error in get_user_profile:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Get Order History' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully retrieved history'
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
  async getOrderHistory(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_order_history called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const orders = await this.profileService.findUserOrders(userId, query);

      return {
        success: true,
        message: 'Order History retrieved successfully',
        data: orders
      };
    } catch (error) {
      this.logger.error('Error in get_order_history:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Get Wishlist' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully retrieved wishlist'
  })
  @ApiBearerAuth()
  @ApiQuery({ name: 'page', required: false, description: 'Page number', example: 1 })
  @ApiQuery({ name: 'limit', required: false, description: 'Items per page', example: 10 })
  @ApiQuery({ name: 'search', required: false, description: 'Search term' })
  @ApiQuery({ name: 'sort_by', required: false, description: 'Sort field' })
  @ApiQuery({ name: 'sort_order', required: false, description: 'Sort order', enum: ['ASC', 'DESC'] })
  @ApiQuery({ name: 'filters', required: false, description: 'Filter criteria' })
  @UseGuards(JwtAuthGuard)
  @Get('wishlist')
  async getWishlist(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_wishlist called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const arrayOfWishlistItems = await this.profileService.findUserWishlist(userId);

      return {
        success: true,
        message: 'Wishlist retrieved successfully',
        data: arrayOfWishlistItems
      };
    } catch (error) {
      this.logger.error('Error in get_wishlist:', error);
      throw error;
    }

  }
}
