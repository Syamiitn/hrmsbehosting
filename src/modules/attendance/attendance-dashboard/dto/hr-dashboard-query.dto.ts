import { Type ,Transform} from 'class-transformer';
import {
  IsArray,
  IsDateString,
  IsOptional,
  IsUUID,
} from 'class-validator';

export class HrAttendanceDashboardQueryDto {
  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;

  @Transform(({ value }) =>
  (Array.isArray(value) ? value : value?.split(','))?.filter(Boolean) ?? []
)

  @IsOptional()
  @IsArray()
  // @IsUUID('4', { each: true })
  departmentIds?: string[];

  @IsOptional()
  @IsUUID()
  hrUserId?: string;
}
