import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsDateString, IsPhoneNumber } from 'class-validator';

export class UpdateUserProfileDto {
  @ApiProperty({
    description: 'Họ và tên đầy đủ',
    example: 'Nguyễn Văn A',
    required: false,
  })
  @IsString()
  @IsOptional()
  fullname?: string;

  @ApiProperty({
    description: 'Ngày sinh (YYYY-MM-DD)',
    example: '1990-01-15',
    required: false,
  })
  @IsDateString()
  @IsOptional()
  birthday?: string;

  @ApiProperty({
    description: 'Địa chỉ',
    example: '123 Đường ABC, Quận XYZ, TP.HCM',
    required: false,
  })
  @IsString()
  @IsOptional()
  address?: string;

  @ApiProperty({
    description: 'Số điện thoại',
    example: '+84901234567',
    required: false,
  })
  @IsString()
  @IsOptional()
  phoneNumber?: string;
}