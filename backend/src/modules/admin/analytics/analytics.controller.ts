import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Request, HttpStatus, UseGuards, Logger } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { AnalyticsService } from './analytics.service';
import { QueryDto, AnalyticsQueryDto } from './dto';


@ApiTags('admin - Analytics')
@Controller('admin/analytics')
export class AnalyticsController {
  private readonly logger = new Logger(AnalyticsController.name);

  constructor(
    private readonly analyticsService: AnalyticsService
  ) {}

  @ApiOperation({ summary: 'Get Analytics Data' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully retrieved data'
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
  async getAnalyticsData(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_analytics_data called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const analyticsData = await this.analyticsService.findAllAnalytics(userId, query);

      return {
        success: true,
        message: 'Analytics Data retrieved successfully',
        data: analyticsData
      };
    } catch (error) {
      this.logger.error('Error in get_analytics_data:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Get Analytics Summary' })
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
  async getAnalyticsSummary(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_analytics_summary called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const analyticsSummary = await this.analyticsService.getSummaryMetrics(userId);

      return {
        success: true,
        message: 'Analytics Summary retrieved successfully',
        data: analyticsSummary
      };
    } catch (error) {
      this.logger.error('Error in get_analytics_summary:', error);
      throw error;
    }

  }
}
