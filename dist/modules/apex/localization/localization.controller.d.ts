import { LocalizationService } from './localization.service';
import { CreateLocalizationDto } from './dto/create-localization.dto';
import { UpdateLocalizationDto } from './dto/update-localization.dto';
import { QueryLocalizationDto } from './dto/query-localization.dto';
export declare class LocalizationController {
    private readonly service;
    constructor(service: LocalizationService);
    create(dto: CreateLocalizationDto): Promise<import("./entities/localization.entity").Localization>;
    findAll(query: QueryLocalizationDto): Promise<import("./entities/localization.entity").Localization[]>;
    findOne(id: string): Promise<import("./entities/localization.entity").Localization>;
    update(id: string, dto: UpdateLocalizationDto): Promise<import("./entities/localization.entity").Localization>;
    remove(id: string): Promise<void>;
}
