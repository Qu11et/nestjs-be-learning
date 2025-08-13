import { Controller, Get, Put, Body, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UsersService } from './users.service';
import { UpdateUserProfileDto } from './dto/user.dto';

@ApiTags('Users')
@Controller('users')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  @ApiOperation({
    summary: 'Lấy thông tin profile của user hiện tại',
    description: 'Trả về thông tin chi tiết của user đang đăng nhập',
  })
  @ApiResponse({
    status: 200,
    description: 'Lấy thông tin thành công',
    schema: {
      example: {
        id: 1,
        username: 'john_doe',
        fullname: 'Nguyễn Văn A',
        birthday: '1990-01-15',
        address: '123 Đường ABC, Quận XYZ, TP.HCM',
        phoneNumber: '+84901234567',
      },
    },
  })
  async getProfile(@Request() req) {
    return this.usersService.findById(req.user.userId);
  }

  @Put('profile')
  @ApiOperation({
    summary: 'Cập nhật thông tin profile',
    description: 'Cập nhật thông tin cá nhân của user đang đăng nhập',
  })
  @ApiResponse({
    status: 200,
    description: 'Cập nhật thành công',
    schema: {
      example: {
        id: 1,
        username: 'john_doe',
        fullname: 'Nguyễn Văn A',
        birthday: '1990-01-15',
        address: '123 Đường ABC, Quận XYZ, TP.HCM',
        phoneNumber: '+84901234567',
      },
    },
  })
  async updateProfile(
    @Request() req,
    @Body() updateUserProfileDto: UpdateUserProfileDto,
  ) {
    return this.usersService.updateProfile(req.user.userId, updateUserProfileDto);
  }
}