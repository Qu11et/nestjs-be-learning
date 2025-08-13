import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsDateString } from 'class-validator';

export class CreateDirectorDto {
  @ApiProperty({
    description: 'Tên đạo diễn',
    example: 'Christopher Nolan',
  })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Tiểu sử đạo diễn',
    example: 'Christopher Nolan là một đạo diễn người Anh-Mỹ nổi tiếng với các bộ phim như Inception, Interstellar...',
    required: false,
  })
  @IsOptional()
  @IsString()
  biography?: string;

  @ApiProperty({
    description: 'Ngày sinh',
    example: '1970-07-30',
    required: false,
  })
  @IsOptional()
  @IsDateString()
  birthDate?: string;
}

export class UpdateDirectorDto {
  @ApiProperty({
    description: 'Tên đạo diễn',
    example: 'Christopher Nolan',
    required: false,
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({
    description: 'Tiểu sử đạo diễn',
    example: 'Christopher Nolan là một đạo diễn người Anh-Mỹ nổi tiếng với các bộ phim như Inception, Interstellar...',
    required: false,
  })
  @IsOptional()
  @IsString()
  biography?: string;

  @ApiProperty({
    description: 'Ngày sinh',
    example: '1970-07-30',
    required: false,
  })
  @IsOptional()
  @IsDateString()
  birthDate?: string;
}