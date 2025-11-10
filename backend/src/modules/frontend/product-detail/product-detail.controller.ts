import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Request, HttpStatus, UseGuards, Logger } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { ProductDetailService } from './product-detail.service';
import { ProductQueryDto, ReviewQueryDto } from './dto';


@ApiTags('frontend - Product Detail')
@Controller('product-detail')
export class ProductDetailController {
  private readonly logger = new Logger(ProductDetailController.name);

  constructor(
    private readonly productDetailService: ProductDetailService
  ) {}

  @ApiOperation({ summary: 'Get Product' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully retrieved product'
  })
  @ApiBearerAuth()
  @ApiParam({ name: 'id', description: 'Resource ID' })
  @UseGuards(JwtAuthGuard)
  @Get('products/:id')
  async getProduct(@Request() req: any, @Param('id') id: string, @Query() query: ProductQueryDto): Promise<any> {
    this.logger.log('get_product called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const productWithFullDetails = await this.productDetailService.findProductById(id);

      return {
        success: true,
        message: 'Product found successfully',
        data: productWithFullDetails
      };
    } catch (error) {
      this.logger.error('Error in get_product:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Get Product Reviews' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully retrieved reviews'
  })
  @ApiBearerAuth()
  @ApiParam({ name: 'id', description: 'Resource ID' })
  @UseGuards(JwtAuthGuard)
  @Get('products/:id/reviews')
  async getProductReviews(@Request() req: any, @Param('id') id: string, @Query() query: ReviewQueryDto): Promise<any> {
    this.logger.log('get_product_reviews called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const reviews = await this.productDetailService.findProductReviews(query?.productId);

      return {
        success: true,
        message: 'Product Reviews found successfully',
        data: reviews
      };
    } catch (error) {
      this.logger.error('Error in get_product_reviews:', error);
      throw error;
    }

  }
}
