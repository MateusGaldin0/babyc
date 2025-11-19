import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsInt,
  Min,
  IsArray,
  IsOptional,
  IsBoolean,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Organic Cotton Baby Onesie' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 'organic-cotton-baby-onesie' })
  @IsString()
  @IsNotEmpty()
  slug!: string;

  @ApiProperty({
    example: 'Soft and comfortable organic cotton onesie for babies',
  })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({ example: 24.99 })
  @IsNumber()
  @IsPositive()
  price!: number;

  @ApiProperty({ example: 50 })
  @IsInt()
  @Min(0)
  stock!: number;

  @ApiProperty({ example: 'uuid-of-category' })
  @IsString()
  @IsNotEmpty()
  categoryId!: string;

  @ApiProperty({
    example: ['https://example.com/image1.jpg'],
    required: false,
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  images?: string[];

  @ApiProperty({ example: true, required: false, default: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
