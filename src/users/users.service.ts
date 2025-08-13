import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { UpdateUserProfileDto } from './dto/user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,

  ) {}

  async findById(id: number): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id },
      select: ['id', 'username', 'fullname', 'birthday', 'address', 'phoneNumber'],
    });

    if (!user) {
      throw new NotFoundException('Không tìm thấy user');
    }

    return user;
  }

  async updateProfile(id: number, updateUserProfileDto: UpdateUserProfileDto): Promise<User> {
    const user = await this.findById(id);
    
    Object.assign(user, updateUserProfileDto);
    
    if (updateUserProfileDto.birthday) {
      user.birthday = new Date(updateUserProfileDto.birthday);
    }

    const updatedUser = await this.userRepository.save(user);
    
    // Không trả về password
    const { password, ...result } = updatedUser;
    return result as User;
  }
}