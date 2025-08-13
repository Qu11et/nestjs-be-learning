import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { MoviesService } from './movies.service';
import { CreateMovieDto, UpdateMovieDto, MovieFilterDto } from './dto/movie.dto';

@ApiTags('Movies')
@Controller('movies')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Post()
  @ApiOperation({
    summary: 'Thêm phim yêu thích mới',
    description: 'Thêm một bộ phim vào danh sách phim yêu thích của user',
  })
  @ApiResponse({
    status: 201,
    description: 'Thêm phim thành công',
    schema: {
      example: {
        id: 1,
        title: 'Avengers: Endgame',
        director: 'Anthony Russo, Joe Russo',
        actors: ['Robert Downey Jr.', 'Chris Evans', 'Mark Ruffalo'],
        synopsis: 'Các siêu anh hùng Avengers tập hợp để đối phó với Thanos...',
        link: 'https://www.imdb.com/title/tt4154796/',
        genre: 'Action, Adventure, Drama',
        userId: 1,
      },
    },
  })
  async create(@Request() req, @Body() createMovieDto: CreateMovieDto) {
    return this.moviesService.create(req.user.userId, createMovieDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Lấy danh sách phim yêu thích',
    description: 'Lấy danh sách phim yêu thích của user với khả năng filter theo tên và thể loại',
  })
  @ApiQuery({
    name: 'title',
    required: false,
    description: 'Tìm kiếm theo tên phim',
    example: 'Avengers',
  })
  @ApiQuery({
    name: 'genre',
    required: false,
    description: 'Lọc theo thể loại',
    example: 'Action',
  })
  @ApiResponse({
    status: 200,
    description: 'Lấy danh sách thành công',
    schema: {
      example: [
        {
          id: 1,
          title: 'Avengers: Endgame',
          director: 'Anthony Russo, Joe Russo',
          actors: ['Robert Downey Jr.', 'Chris Evans', 'Mark Ruffalo'],
          synopsis: 'Các siêu anh hùng Avengers tập hợp để đối phó với Thanos...',
          link: 'https://www.imdb.com/title/tt4154796/',
          genre: 'Action, Adventure, Drama',
          userId: 1,
          createdAt: '2024-01-01T00:00:00.000Z',
          updatedAt: '2024-01-01T00:00:00.000Z',
        },
      ],
    },
  })
  async findAll(@Request() req, @Query() filterDto: MovieFilterDto) {
    return this.moviesService.findAll(req.user.userId, filterDto);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Lấy chi tiết một phim',
    description: 'Lấy thông tin chi tiết của một bộ phim cụ thể',
  })
  @ApiResponse({
    status: 200,
    description: 'Lấy chi tiết thành công',
    schema: {
      example: {
        id: 1,
        title: 'Avengers: Endgame',
        director: 'Anthony Russo, Joe Russo',
        actors: ['Robert Downey Jr.', 'Chris Evans', 'Mark Ruffalo'],
        synopsis: 'Các siêu anh hùng Avengers tập hợp để đối phó với Thanos...',
        link: 'https://www.imdb.com/title/tt4154796/',
        genre: 'Action, Adventure, Drama',
        userId: 1,
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Không tìm thấy phim',
  })
  async findOne(@Request() req, @Param('id') id: string) {
    return this.moviesService.findOne(req.user.userId, +id);
  }

  @Put(':id')
  @ApiOperation({
    summary: 'Cập nhật thông tin phim',
    description: 'Cập nhật thông tin của một bộ phim trong danh sách yêu thích',
  })
  @ApiResponse({
    status: 200,
    description: 'Cập nhật thành công',
  })
  @ApiResponse({
    status: 404,
    description: 'Không tìm thấy phim',
  })
  async update(
    @Request() req,
    @Param('id') id: string,
    @Body() updateMovieDto: UpdateMovieDto,
  ) {
    return this.moviesService.update(req.user.userId, +id, updateMovieDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Xóa phim khỏi danh sách yêu thích',
    description: 'Xóa một bộ phim khỏi danh sách phim yêu thích',
  })
  @ApiResponse({
    status: 200,
    description: 'Xóa thành công',
    schema: {
      example: {
        message: 'Xóa phim thành công',
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Không tìm thấy phim',
  })
  async remove(@Request() req, @Param('id') id: string) {
    return this.moviesService.remove(req.user.userId, +id);
  }
}