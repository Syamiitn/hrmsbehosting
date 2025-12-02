import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { PostType } from '../entities/post.entity';

export class CreatePostDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(160)
  title: string;

  @IsString()
  @IsNotEmpty()
  content: string;

  @IsEnum(PostType)
  type: PostType;

  @Type(() => String)
  @IsString({ each: true })
  @IsArray()
  @ArrayMaxSize(100)
  departmentIds: string[]; // visibility scope
}
