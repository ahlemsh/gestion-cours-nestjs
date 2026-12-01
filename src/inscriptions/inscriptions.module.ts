import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { InscriptionsService } from './inscriptions.service.js';
import { InscriptionsController } from './inscriptions.controller.js';

import { CoursEtudiant } from
  './entities/cours-etudiant.entity.js';

import { Etudiant } from
  '../etudiants/entities/etudiant.entity.js';

import { Cours } from
  '../cours/entities/cours.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CoursEtudiant,
      Etudiant,
      Cours
    ])
  ],

  controllers: [InscriptionsController],

  providers: [InscriptionsService],
})
export class InscriptionsModule {}