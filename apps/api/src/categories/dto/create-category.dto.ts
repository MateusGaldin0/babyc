import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Baby Clothes' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 'baby-clothes' })
  @IsString()
  @IsNotEmpty()
  slug!: string;

  @ApiPropertyOptional({ example: 'Clothing for babies and toddlers' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ example: 'uuid-of-parent-category' })
  @IsString()
  @IsOptional()
  parentId?: string;
}
