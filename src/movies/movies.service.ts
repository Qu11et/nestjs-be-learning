import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movie } from './entities/movie.entity';
import { CreateMovieDto, UpdateMovieDto, MovieFilterDto } from './dto/movie.dto';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private movieRepository: Repository<Movie>,
  ) {}

  async create(userId: number, createMovieDto: CreateMovieDto): Promise<Movie> {
    const movie = this.movieRepository.create({
      ...createMovieDto,
      userId,
    });

    return await this.movieRepository.save(movie);
  }

  async findAll(userId: number, filterDto: MovieFilterDto): Promise<Movie[]> {
    const queryBuilder = this.movieRepository.createQueryBuilder('movie')
      .leftJoinAndSelect('movie.director', 'director'); // Include director information
    
    queryBuilder.where('movie.userId = :userId', { userId });

    if (filterDto.title) {
      queryBuilder.andWhere('movie.title ILIKE :title', {
        title: `%${filterDto.title}%`,
      });
    }

    if (filterDto.genre) {
      queryBuilder.andWhere('movie.genre ILIKE :genre', {
        genre: `%${filterDto.genre}%`,
      });
    }
    
    if (filterDto.directorId) {
      queryBuilder.andWhere('movie.directorId = :directorId', {
        directorId: filterDto.directorId,
      });
    }

    queryBuilder.orderBy('movie.createdAt', 'DESC');

    return await queryBuilder.getMany();
  }

  async findOne(userId: number, id: number): Promise<Movie> {
    const movie = await this.movieRepository.findOne({
      where: { id, userId },
      relations: ['director'], // Include director information
    });

    if (!movie) {
      throw new NotFoundException('Không tìm thấy phim');
    }

    return movie;
  }

  async update(userId: number, id: number, updateMovieDto: UpdateMovieDto): Promise<Movie> {
    const movie = await this.findOne(userId, id);
    
    Object.assign(movie, updateMovieDto);
    
    return await this.movieRepository.save(movie);
  }

  async remove(userId: number, id: number): Promise<{ message: string }> {
    const movie = await this.findOne(userId, id);
    
    await this.movieRepository.remove(movie);
    
    return { message: 'Xóa phim thành công' };
  }
}