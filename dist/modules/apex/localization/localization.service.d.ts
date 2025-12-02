import { Repository } from 'typeorm';
import { Localization } from './entities/localization.entity';
import { CreateLocalizationDto } from './dto/create-localization.dto';
import { UpdateLocalizationDto } from './dto/update-localization.dto';
import { QueryLocalizationDto } from './dto/query-localization.dto';
import { OrganizationLocalizationMappingService } from '../mapping/organization-localization/organization-localization-mapping.service';
export declare class LocalizationService {
    private readonly repo;
    private readonly orgJobMappingService;
    constructor(repo: Repository<Localization>, orgJobMappingService: OrganizationLocalizationMappingService);
    private ensureUniqueCountry;
    private sanitizePayload;
    create(dto: CreateLocalizationDto): Promise<Localization>;
    findAll(query?: QueryLocalizationDto): Promise<Localization[]>;
    findOne(id: string): Promise<Localization>;
    update(id: string, dto: UpdateLocalizationDto): Promise<Localization>;
    remove(id: string): Promise<void>;
}
