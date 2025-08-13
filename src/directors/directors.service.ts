import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Director } from './entities/director.entity';
import { CreateDirectorDto, UpdateDirectorDto } from './dto/director.dto';

@Injectable()
export class DirectorsService {
  constructor(
    @InjectRepository(Director)
    private directorRepository: Repository<Director>,
  ) {}

  async create(createDirectorDto: CreateDirectorDto): Promise<Director> {
    const director = this.directorRepository.create(createDirectorDto);
    return await this.directorRepository.save(director);
  }

  async findAll(): Promise<Director[]> {
    return await this.directorRepository.find();
  }

  async findOne(id: number): Promise<Director> {
    const director = await this.directorRepository.findOne({
      where: { id },
    });

    if (!director) {
      throw new NotFoundException('Director not found');
    }

    return director;
  }

  async update(id: number, updateDirectorDto: UpdateDirectorDto): Promise<Director> {
    const director = await this.findOne(id);
    
    Object.assign(director, updateDirectorDto);
    
    if (updateDirectorDto.birthDate) {
      director.birthDate = new Date(updateDirectorDto.birthDate);
    }
    
    return await this.directorRepository.save(director);
  }

  async remove(id: number): Promise<{ message: string }> {
    const director = await this.findOne(id);
    
    await this.directorRepository.remove(director);
    
    return { message: 'Director deleted successfully' };
  }
}