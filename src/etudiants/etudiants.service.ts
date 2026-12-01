import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Etudiant } from './entities/etudiant.entity.js';
import { CreateEtudiantDto } from './dto/create-etudiant.dto.js';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto.js';

@Injectable()
export class EtudiantsService {

  constructor(
    @InjectRepository(Etudiant)
    private readonly repo: Repository<Etudiant>,
  ) {}

  // CREATE
  async create(dto: CreateEtudiantDto) {
    return this.repo
      .createQueryBuilder()
      .insert()
      .into(Etudiant)
      .values(dto)
      .execute();
  }

  // READ ALL
  findAll() {
    return this.repo
      .createQueryBuilder('etudiant')
      .leftJoinAndSelect(
        'etudiant.inscriptions',
        'inscription'
      )
      .leftJoinAndSelect(
        'inscription.cours',
        'cours'
      )
      .getMany();
  }

  // READ ONE
  async findOne(id: number) {

    const etudiant = await this.repo
      .createQueryBuilder('etudiant')
      .leftJoinAndSelect(
        'etudiant.inscriptions',
        'inscription'
      )
      .leftJoinAndSelect(
        'inscription.cours',
        'cours'
      )
      .where('etudiant.id = :id', { id })
      .getOne();

    if (!etudiant) {
      throw new NotFoundException(
        'Etudiant introuvable'
      );
    }

    return etudiant;
  }

  // UPDATE
  async update(id: number, dto: UpdateEtudiantDto) {

    await this.findOne(id);

    if (Object.keys(dto).length > 0) {
      await this.repo
        .createQueryBuilder()
        .update(Etudiant)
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
      .from(Etudiant)
      .where('id = :id', { id })
      .execute();

    if (!result.affected) {
      throw new NotFoundException(
        'Etudiant introuvable'
      );
    }

    return result;
  }
}