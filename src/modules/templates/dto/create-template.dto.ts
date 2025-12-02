import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import { TemplateCategory, TemplateFormat } from '../entities/template.entity';

export class CreateTemplateDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  name: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(60)
  @Matches(/^[A-Za-z0-9_.-]+$/)
  code: string;

  @IsEnum(TemplateCategory)
  category: TemplateCategory;

  @IsEnum(TemplateFormat)
  @IsOptional()
  format?: TemplateFormat;

  @IsString()
  @IsNotEmpty()
  content: string;

  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(50)
  @IsOptional()
  tags?: string[];

  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(50)
  @IsOptional()
  requiredPlaceholders?: string[];

  @IsString()
  @IsOptional()
  ownerUserId?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
