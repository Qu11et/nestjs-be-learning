import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsArray, ArrayMinSize, ArrayMaxSize, IsUrl, IsOptional } from 'class-validator';

export class CreateMovieDto {
  @ApiProperty({
    description: 'Tên phim',
    example: 'Avengers: Endgame',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    description: 'Đạo diễn',
    example: 'Anthony Russo, Joe Russo',
  })
  @IsString()
  @IsNotEmpty()
  director: string;

  @ApiProperty({
    description: 'Danh sách diễn viên (tối đa 3)',
    example: ['Robert Downey Jr.', 'Chris Evans', 'Mark Ruffalo'],
    type: [String],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(3)
  @IsString({ each: true })
  actors: string[];

  @ApiProperty({
    description: 'Kịch bản tóm tắt',
    example: 'Các siêu anh hùng Avengers tập hợp để đối phó với Thanos...',
  })
  @IsString()
  @IsNotEmpty()
  synopsis: string;

  @ApiProperty({
    description: 'Link phim',
    example: 'https://www.imdb.com/title/tt4154796/',
  })
  @IsUrl()
  link: string;

  @ApiProperty({
    description: 'Thể loại phim',
    example: 'Action, Adventure, Drama',
  })
  @IsString()
  @IsNotEmpty()
  genre: string;
}

export class UpdateMovieDto {
  @ApiProperty({
    description: 'Tên phim',
    example: 'Avengers: Endgame',
    required: false,
  })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({
    description: 'Đạo diễn',
    example: 'Anthony Russo, Joe Russo',
    required: false,
  })
  @IsString()
  @IsOptional()
  director?: string;

  @ApiProperty({
    description: 'Danh sách diễn viên (tối đa 3)',
    example: ['Robert Downey Jr.', 'Chris Evans', 'Mark Ruffalo'],
    type: [String],
    required: false,
  })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(3)
  @IsString({ each: true })
  @IsOptional()
  actors?: string[];

  @ApiProperty({
    description: 'Kịch bản tóm tắt',
    example: 'Các siêu anh hùng Avengers tập hợp để đối phó với Thanos...',
    required: false,
  })
  @IsString()
  @IsOptional()
  synopsis?: string;

  @ApiProperty({
    description: 'Link phim',
    example: 'https://www.imdb.com/title/tt4154796/',
    required: false,
  })
  @IsUrl()
  @IsOptional()
  link?: string;

  @ApiProperty({
    description: 'Thể loại phim',
    example: 'Action, Adventure, Drama',
    required: false,
  })
  @IsString()
  @IsOptional()
  genre?: string;
}

export class MovieFilterDto {
  @ApiProperty({
    description: 'Tìm kiếm theo tên phim',
    example: 'Avengers',
    required: false,
  })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiProperty({
    description: 'Lọc theo thể loại',
    example: 'Action',
    required: false,
  })
  @IsString()
  @IsOptional()
  genre?: string;
}