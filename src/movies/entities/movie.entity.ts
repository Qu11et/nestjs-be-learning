import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Director } from '../../directors/entities/director.entity';

@Entity('movies')
export class Movie {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  // Remove the string director field
  // @Column()
  // director: string;

  // Add relationship to Director entity
  @ManyToOne(() => Director, (director) => director.movies)
  @JoinColumn({ name: 'directorId' })
  director: Director;

  @Column()
  directorId: number;

  @Column('text', { array: true })
  actors: string[];

  @Column('text')
  synopsis: string;

  @Column()
  link: string;

  @Column()
  genre: string;

  @ManyToOne(() => User, (user) => user.movies)
  user: User;

  @Column()
  userId: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}