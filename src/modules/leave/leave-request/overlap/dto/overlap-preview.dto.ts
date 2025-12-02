import { IsArray, IsIn, IsOptional, ValidateNested, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class SegmentDto {
  @IsString()
  start: string;

  @IsString()
  end: string;
}

export class OverlapPreviewDto {
  @IsOptional()
  @IsIn(['split', 'trim', 'reject'])
  action?: 'split' | 'trim' | 'reject';

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SegmentDto)
  segments?: SegmentDto[];
}
