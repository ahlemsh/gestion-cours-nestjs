import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
} from 'typeorm';

import type { Relation } from 'typeorm';

import { CoursEtudiant } from
  '../../inscriptions/entities/cours-etudiant.entity.js';

@Entity('etudiants')
export class Etudiant {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nom: string;

  @Column({ unique: true })
  email: string;

  @OneToMany(
    () => CoursEtudiant,
    inscription => inscription.etudiant
  )
  inscriptions: Relation<CoursEtudiant[]>;
}