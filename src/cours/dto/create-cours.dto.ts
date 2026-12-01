import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';

import {
  IsString,
  IsNotEmpty,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateCoursDto {

  @ApiProperty({
    description: 'Titre du cours',
    example: 'NestJS',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  titre!: string;

  @ApiPropertyOptional({
    description: 'Description du cours',
    example: 'Developpement Backend avec NestJS',
  })
  @IsOptional()
  @IsString()
  description?: string;
}