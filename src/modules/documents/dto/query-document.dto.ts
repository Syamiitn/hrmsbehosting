import { Type } from "class-transformer";
import { IsIn, IsInt, IsOptional, IsString, IsUUID, isUUID, Min } from "class-validator";




export class QuerryDocumentDto {

    @IsOptional()
    @IsUUID()
    id?:string;

    @IsOptional()
    @IsString()
    documentId?: string;

    @IsOptional()
    @IsString()
    employeeId?: string;

    @IsOptional()
    @IsString()
    managerId?: string;

    @IsOptional()
    @IsString()
    hrId?: string;

    @IsOptional()
    @IsString()
    docCategory?: string;

    @IsOptional()
    @IsString()
    status?: string;

    @IsOptional()
    @IsString()
    search?: string;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    page?: number;

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    limit?: number;

    @IsOptional()
    @IsString()
    sortBy?: string;

    @IsOptional()
    @IsIn(['ASC', 'DESC', 'asc', 'desc'])
    sortOrder?: 'ASC' | 'DESC' | 'asc' | 'desc';
}