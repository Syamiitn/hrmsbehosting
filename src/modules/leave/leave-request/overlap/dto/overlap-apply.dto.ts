import { IsArray, IsIn, ValidateNested, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class SegmentApplyDto {
  @IsString()
  start: string;

  @IsString()
  end: string;
}

export class OverlapApplyDto {
  @IsIn(['split', 'trim', 'reject'])
  action: 'split' | 'trim' | 'reject';

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SegmentApplyDto)
  segments: SegmentApplyDto[];
}
