import { PartialType } from '@nestjs/swagger';
import { CreateEtudiantDto } from './create-etudiant.dto.js';

export class UpdateEtudiantDto extends PartialType(
  CreateEtudiantDto
) {}