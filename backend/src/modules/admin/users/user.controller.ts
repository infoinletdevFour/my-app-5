import { Controller, Get, Post, Put, Delete, Patch, Body, Param, Query, Request, HttpStatus, UseGuards, Logger } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags, ApiBearerAuth, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { UserService } from './user.service';
import { QueryDto, UserQueryDto, CreateUserDto, UpdateUserDto } from './dto';


@ApiTags('admin - Users')
@Controller('admin/users')
export class UserController {
  private readonly logger = new Logger(UserController.name);

  constructor(
    private readonly userService: UserService
  ) {}

  @ApiOperation({ summary: 'Get Users' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully retrieved users'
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
  async getUsers(@Request() req: any, @Query() query: QueryDto): Promise<any> {
    this.logger.log('get_users called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const users = await this.userService.findAllUsers(userId, query);

      return {
        success: true,
        message: 'Users retrieved successfully',
        data: users
      };
    } catch (error) {
      this.logger.error('Error in get_users:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Create User' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully created user'
  })
  @ApiBearerAuth()
  @ApiBody({ type: CreateUserDto })
  @UseGuards(JwtAuthGuard)
  @Post()
  async createUser(@Request() req: any, @Body() createDto: CreateUserDto): Promise<any> {
    this.logger.log('create_user called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const newUser = await this.userService.createUser(userId, createDto);

      return {
        success: true,
        message: 'User created successfully',
        data: newUser
      };
    } catch (error) {
      this.logger.error('Error in create_user:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Update User' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully updated user'
  })
  @ApiBearerAuth()
  @ApiBody({ type: UpdateUserDto })
  @ApiParam({ name: 'id', description: 'Resource ID' })
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async updateUser(@Request() req: any, @Param('id') id: string, @Body() updateDto: UpdateUserDto): Promise<any> {
    this.logger.log('update_user called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const updatedUser = await this.userService.updateUser(userId, id, updateDto);

      return {
        success: true,
        message: 'User updated successfully',
        data: updatedUser
      };
    } catch (error) {
      this.logger.error('Error in update_user:', error);
      throw error;
    }

  }

  @ApiOperation({ summary: 'Delete User' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Successfully deleted user'
  })
  @ApiBearerAuth()
  @ApiParam({ name: 'id', description: 'Resource ID' })
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async deleteUser(@Request() req: any, @Param('id') id: string): Promise<any> {
    this.logger.log('delete_user called');

    try {
      const userId = req.user?.sub;
      if (!userId) {
        throw new Error('User not authenticated');
      }

      const deletedUser = await this.userService.deleteUser(userId, id);

      return {
        success: true,
        message: 'User deleted successfully',
        data: deletedUser
      };
    } catch (error) {
      this.logger.error('Error in delete_user:', error);
      throw error;
    }

  }
}
