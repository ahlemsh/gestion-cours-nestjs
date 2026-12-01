import { ApiProperty } from '@nestjs/swagger';

import {
  IsString,
  IsEmail,
  IsNotEmpty,
  MaxLength,
} from 'class-validator';

export class CreateEtudiantDto {

  @ApiProperty({
    description: "Nom de l'étudiant",
    example: 'Ali Ben Ali',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nom!: string;

  @ApiProperty({
    description: "Adresse email de l'étudiant",
    example: 'ali@example.com',
    format: 'email',
  })
  @IsEmail()
  @IsNotEmpty()
  email!: string;
}