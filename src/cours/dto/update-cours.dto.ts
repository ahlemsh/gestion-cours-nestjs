import { PartialType } from '@nestjs/swagger';
import { CreateCoursDto } from './create-cours.dto.js';

export class UpdateCoursDto extends PartialType(
  CreateCoursDto
) {}