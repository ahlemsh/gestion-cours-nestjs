import { PartialType } from '@nestjs/swagger';
import { CreateInscriptionDto } from './create-inscription.dto.js';

export class UpdateInscriptionDto extends PartialType(
  CreateInscriptionDto
) {}