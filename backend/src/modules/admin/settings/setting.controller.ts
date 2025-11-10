import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Request, HttpStatus, UseGuards, Logger } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { SettingService } from './setting.service';
import { QueryDto, SettingsQueryDto, CreateSettingDto, UpdateSettingDto } from './dto';


@ApiTags('admin - Settings')
@Controller('admin/settings')
export class SettingController {
  private readonly logger = new Logger(SettingController.name);

  constructor(
    private readonly settingService: SettingService
  ) {}

  @ApiOperation({ summary: 'Get Settings' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully retrieved settings'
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
  async getSettings(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_settings called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const settings = await this.settingService.findAllSettings(userId, query);

      return {
        success: true,
        message: 'Settings retrieved successfully',
        data: settings
      };
    } catch (error) {
      this.logger.error('Error in get_settings:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Create Setting' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully created setting'
  })
  @ApiBearerAuth()
  @ApiBody({ type: CreateSettingDto })
  @UseGuards(JwtAuthGuard)
  @Post()
  async createSetting(@Request() req: any, @Body() createDto: CreateSettingDto): Promise<any> {
    this.logger.log('create_setting called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const newSetting = await this.settingService.createSetting(userId, createDto);

      return {
        success: true,
        message: 'Setting created successfully',
        data: newSetting
      };
    } catch (error) {
      this.logger.error('Error in create_setting:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Update Setting' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully updated setting'
  })
  @ApiBearerAuth()
  @ApiBody({ type: UpdateSettingDto })
  @ApiParam({ name: 'id', description: 'Resource ID' })
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async updateSetting(@Request() req: any, @Param('id') id: string, @Body() updateDto: UpdateSettingDto): Promise<any> {
    this.logger.log('update_setting called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const updatedSetting = await this.settingService.updateSetting(userId, id, updateDto);

      return {
        success: true,
        message: 'Setting updated successfully',
        data: updatedSetting
      };
    } catch (error) {
      this.logger.error('Error in update_setting:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Delete Setting' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully deleted setting'
  })
  @ApiBearerAuth()
  @ApiParam({ name: 'id', description: 'Resource ID' })
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async deleteSetting(@Request() req: any, @Param('id') id: string): Promise<any> {
    this.logger.log('delete_setting called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const deletedSetting = await this.settingService.deleteSetting(userId, id);

      return {
        success: true,
        message: 'Setting deleted successfully',
        data: deletedSetting
      };
    } catch (error) {
      this.logger.error('Error in delete_setting:', error);
      throw error;
    }

  }
}
