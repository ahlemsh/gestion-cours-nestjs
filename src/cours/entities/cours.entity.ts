import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
} from 'typeorm';

import type { Relation } from 'typeorm';

import { CoursEtudiant } from
  '../../inscriptions/entities/cours-etudiant.entity.js';

@Entity('cours')
export class Cours {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  titre: string;

  @Column({ nullable: true, type: 'text' })
  description: string | null;

  @OneToMany(
    () => CoursEtudiant,
    inscription => inscription.cours
  )
  inscriptions: Relation<CoursEtudiant[]>;
}