import {
  IsOptional,
  IsString,
  MaxLength,
  Min,
  Matches,
} from 'class-validator';

export class UploadDocumentDto {
  @IsString()
  @IsOptional()
  @MaxLength(160)
  title?: string;

  @IsString()
  @IsOptional()
  @Matches(/^[0-9a-fA-F-]{36}$/)
  documentId?: string; // if provided, creates a new version

  @IsString()
  @IsOptional()
  ownerUserId?: string; // default from JWT if available

  @IsString()
  @IsOptional()
  employeeId?: string;

  @IsString()
  @IsOptional()
  docCategory?: string;

  @IsString()
  @IsOptional()
  status?: string;

  
}
