import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Request, HttpStatus, UseGuards, Logger } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { EarningService } from './earning.service';
import { QueryDto, EarningsQueryDto } from './dto';


@ApiTags('vendor - Earnings')
@Controller('vendor/earnings')
export class EarningController {
  private readonly logger = new Logger(EarningController.name);

  constructor(
    private readonly earningService: EarningService
  ) {}

  @ApiOperation({ summary: 'Get Earnings' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully retrieved earnings'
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
  async getEarnings(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_earnings called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const earnings = await this.earningService.findVendorEarnings(userId, query);

      return {
        success: true,
        message: 'Earnings retrieved successfully',
        data: earnings
      };
    } catch (error) {
      this.logger.error('Error in get_earnings:', error);
      throw error;
    }

  }
}
