import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { DirectorsService } from './directors.service';
import { CreateDirectorDto, UpdateDirectorDto } from './dto/director.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';

@ApiTags('directors')
@Controller('directors')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class DirectorsController {
  constructor(private readonly directorsService: DirectorsService) {}

  @Post()
  @ApiOperation({ summary: 'Tạo đạo diễn mới' })
  @ApiResponse({ status: 201, description: 'Đạo diễn được tạo thành công.' })
  create(@Body() createDirectorDto: CreateDirectorDto) {
    return this.directorsService.create(createDirectorDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lấy tất cả đạo diễn' })
  @ApiResponse({ status: 200, description: 'Danh sách đạo diễn.' })
  findAll() {
    return this.directorsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Lấy thông tin một đạo diễn' })
  @ApiResponse({ status: 200, description: 'Thông tin đạo diễn.' })
  @ApiResponse({ status: 404, description: 'Không tìm thấy đạo diễn.' })
  findOne(@Param('id') id: string) {
    return this.directorsService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Cập nhật thông tin đạo diễn' })
  @ApiResponse({ status: 200, description: 'Đạo diễn được cập nhật thành công.' })
  @ApiResponse({ status: 404, description: 'Không tìm thấy đạo diễn.' })
  update(@Param('id') id: string, @Body() updateDirectorDto: UpdateDirectorDto) {
    return this.directorsService.update(+id, updateDirectorDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Xóa đạo diễn' })
  @ApiResponse({ status: 200, description: 'Đạo diễn được xóa thành công.' })
  @ApiResponse({ status: 404, description: 'Không tìm thấy đạo diễn.' })
  remove(@Param('id') id: string) {
    return this.directorsService.remove(+id);
  }
}