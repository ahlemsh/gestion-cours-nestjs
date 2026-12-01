import { ApiProperty } from '@nestjs/swagger';

import {
  IsInt,
  IsPositive,
  IsNotEmpty,
  IsDateString,
  Matches,
} from 'class-validator';

export class CreateInscriptionDto {

  @ApiProperty({
    description: "Identifiant de l'étudiant",
    example: 1,
    type: Number,
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  etudiantId!: number;

  @ApiProperty({
    description: 'Identifiant du cours',
    example: 1,
    type: Number,
    minimum: 1,
  })
  @IsInt()
  @IsPositive()
  coursId!: number;

  @ApiProperty({
    description: "Date d'inscription au cours",
    example: '2026-12-01',
    type: String,
    format: 'date',
  })
  @IsNotEmpty()
  @IsDateString({ strict: true })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'La date doit respecter le format YYYY-MM-DD',
  })
  date!: string;
}