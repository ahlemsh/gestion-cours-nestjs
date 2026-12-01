import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';

import type { Relation } from 'typeorm';

import { Etudiant } from
  '../../etudiants/entities/etudiant.entity.js';

import { Cours } from
  '../../cours/entities/cours.entity.js';

@Entity('cours_etudiant')
@Unique(['etudiantId', 'coursId'])
export class CoursEtudiant {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  date: string;

  @ManyToOne(
    () => Etudiant,
    etudiant => etudiant.inscriptions,
    {
      nullable: false,
      onDelete: 'CASCADE',
    }
  )
  @JoinColumn({ name: 'etudiantId' })
  etudiant: Relation<Etudiant>;

  @Column()
  etudiantId: number;

  @ManyToOne(
    () => Cours,
    cours => cours.inscriptions,
    {
      nullable: false,
      onDelete: 'CASCADE',
    }
  )
  @JoinColumn({ name: 'coursId' })
  cours: Relation<Cours>;

  @Column()
  coursId: number;
}