import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CoursEtudiant } from
  './entities/cours-etudiant.entity.js';

import { Etudiant } from
  '../etudiants/entities/etudiant.entity.js';

import { Cours } from
  '../cours/entities/cours.entity.js';

import { CreateInscriptionDto } from
  './dto/create-inscription.dto.js';

@Injectable()
export class InscriptionsService {

  constructor(

    @InjectRepository(CoursEtudiant)
    private readonly repo: Repository<CoursEtudiant>,

    @InjectRepository(Etudiant)
    private readonly etudiantRepo: Repository<Etudiant>,

    @InjectRepository(Cours)
    private readonly coursRepo: Repository<Cours>,
  ) {}

  // CREATE
  async create(dto: CreateInscriptionDto) {

    // Vérifier si l'étudiant existe
    const etudiant = await this.etudiantRepo
      .createQueryBuilder('etudiant')
      .where('etudiant.id = :id', {
        id: dto.etudiantId
      })
      .getOne();

    if (!etudiant) {
      throw new NotFoundException(
        'Etudiant introuvable'
      );
    }

    // Vérifier si le cours existe
    const cours = await this.coursRepo
      .createQueryBuilder('cours')
      .where('cours.id = :id', {
        id: dto.coursId
      })
      .getOne();

    if (!cours) {
      throw new NotFoundException(
        'Cours introuvable'
      );
    }

    // Vérifier si l'inscription existe déjà
    const inscription = await this.repo
      .createQueryBuilder('inscription')
      .where(
        'inscription.etudiantId = :etudiantId',
        { etudiantId: dto.etudiantId }
      )
      .andWhere(
        'inscription.coursId = :coursId',
        { coursId: dto.coursId }
      )
      .getOne();

    if (inscription) {
      throw new ConflictException(
        'Etudiant deja inscrit a ce cours'
      );
    }

    // Insérer l'inscription
    return this.repo
      .createQueryBuilder()
      .insert()
      .into(CoursEtudiant)
      .values(dto)
      .execute();
  }

  // READ ALL
  findAll() {

    return this.repo
      .createQueryBuilder('inscription')
      .leftJoinAndSelect(
        'inscription.etudiant',
        'etudiant'
      )
      .leftJoinAndSelect(
        'inscription.cours',
        'cours'
      )
      .getMany();
  }

  // READ ONE
  async findOne(id: number) {

    const inscription = await this.repo
      .createQueryBuilder('inscription')
      .leftJoinAndSelect(
        'inscription.etudiant',
        'etudiant'
      )
      .leftJoinAndSelect(
        'inscription.cours',
        'cours'
      )
      .where('inscription.id = :id', { id })
      .getOne();

    if (!inscription) {
      throw new NotFoundException(
        'Inscription introuvable'
      );
    }

    return inscription;
  }

  // DELETE
  async remove(id: number) {

    const result = await this.repo
      .createQueryBuilder()
      .delete()
      .from(CoursEtudiant)
      .where('id = :id', { id })
      .execute();

    if (!result.affected) {
      throw new NotFoundException(
        'Inscription introuvable'
      );
    }

    return result;
  }
}