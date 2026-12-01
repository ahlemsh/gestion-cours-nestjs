import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Cours } from './entities/cours.entity.js';
import { CreateCoursDto } from './dto/create-cours.dto.js';
import { UpdateCoursDto } from './dto/update-cours.dto.js';

@Injectable()
export class CoursService {

  constructor(
    @InjectRepository(Cours)
    private readonly repo: Repository<Cours>,
  ) {}

  // CREATE
  async create(dto: CreateCoursDto) {
    return this.repo
      .createQueryBuilder()
      .insert()
      .into(Cours)
      .values(dto)
      .execute();
  }

  // READ ALL
  findAll() {
    return this.repo
      .createQueryBuilder('cours')
      .leftJoinAndSelect(
        'cours.inscriptions',
        'inscription'
      )
      .leftJoinAndSelect(
        'inscription.etudiant',
        'etudiant'
      )
      .getMany();
  }

  // READ ONE
  async findOne(id: number) {

    const cours = await this.repo
      .createQueryBuilder('cours')
      .leftJoinAndSelect(
        'cours.inscriptions',
        'inscription'
      )
      .leftJoinAndSelect(
        'inscription.etudiant',
        'etudiant'
      )
      .where('cours.id = :id', { id })
      .getOne();

    if (!cours) {
      throw new NotFoundException(
        'Cours introuvable'
      );
    }

    return cours;
  }

  // UPDATE
  async update(id: number, dto: UpdateCoursDto) {

    await this.findOne(id);

    if (Object.keys(dto).length > 0) {
      await this.repo
        .createQueryBuilder()
        .update(Cours)
        .set(dto)
        .where('id = :id', { id })
        .execute();
    }

    return this.findOne(id);
  }

  // DELETE
  async remove(id: number) {

    const result = await this.repo
      .createQueryBuilder()
      .delete()
      .from(Cours)
      .where('id = :id', { id })
      .execute();

    if (!result.affected) {
      throw new NotFoundException(
        'Cours introuvable'
      );
    }

    return result;
  }
}