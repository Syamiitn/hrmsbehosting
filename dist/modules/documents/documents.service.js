"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const document_entity_1 = require("./entities/document.entity");
const document_version_entity_1 = require("./entities/document-version.entity");
const storage_service_1 = require("./storage/storage.service");
const audit_log_entity_1 = require("../apex/audit-log/entities/audit-log.entity");
let DocumentsService = class DocumentsService {
    docRepo;
    verRepo;
    auditRepo;
    storage;
    constructor(docRepo, verRepo, auditRepo, storage) {
        this.docRepo = docRepo;
        this.verRepo = verRepo;
        this.auditRepo = auditRepo;
        this.storage = storage;
    }
    allowedMime(mime) {
        const allowed = [
            'application/pdf',
            'text/plain',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/vnd.ms-excel',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'application/zip',
            'application/json',
        ];
        if (mime.startsWith('image/'))
            return true;
        return allowed.includes(mime);
    }
    async log(actorId, action, entityId, message, metadata, isSuccess = true) {
        try {
            const log = this.auditRepo.create({
                actorId: actorId ?? null,
                action,
                entityName: 'Document',
                entityId,
                message: message ?? null,
                metadata: metadata ?? null,
                isSuccess,
                isActive: true,
            });
            await this.auditRepo.save(log);
        }
        catch { }
    }
    ensureAccess(user, doc) {
        const role = user?.role;
        const userId = user?.sub;
        const isOwner = doc.ownerUserId && userId && doc.ownerUserId === userId;
        const isAdmin = role === 'admin' || role === 'ADMIN' || role === 'Admin';
        if (!isOwner && !isAdmin) {
            throw new common_1.ForbiddenException('Access denied');
        }
    }
    async upload(opts) {
        const size = opts.buffer?.length ?? 0;
        const max = Number(process.env.DOCS_MAX_BYTES ?? 20 * 1024 * 1024);
        if (size <= 0 || size > max)
            throw new common_1.BadRequestException('File size invalid or exceeds limit');
        if (!this.allowedMime(opts.mimeType))
            throw new common_1.BadRequestException('Unsupported file type');
        const saved = await this.storage.save(opts.buffer, opts.mimeType, opts.originalName);
        if (opts.documentId) {
            const doc = await this.docRepo.findOne({
                where: { id: opts.documentId },
            });
            if (!doc)
                throw new common_1.NotFoundException('Document not found');
            this.ensureAccess(opts.actor, doc);
            const nextVer = (await this.verRepo.count({ where: { documentId: doc.id } })) + 1;
            const ver = this.verRepo.create({
                documentId: doc.id,
                version: nextVer,
                title: opts.title ?? doc.title,
                mimeType: opts.mimeType,
                size: String(size),
                storageKey: saved.storageKey,
                checksum: saved.checksum,
                createdByUserId: opts.ownerUserId ?? opts.actor?.sub ?? null,
            });
            const savedVer = (await this.verRepo.save(ver));
            doc.mimeType = opts.mimeType;
            doc.size = String(size);
            doc.title = opts.title ?? doc.title;
            doc.currentVersion = nextVer;
            await this.docRepo.save(doc);
            await this.log(opts.actor?.sub, 'document.upload_version', doc.id, `Uploaded v${nextVer}`, { mimeType: opts.mimeType, size });
            return { document: doc, version: savedVer };
        }
        const title = opts.title ?? opts.originalName;
        const doc = this.docRepo.create({
            title,
            mimeType: opts.mimeType,
            size: String(size),
            ownerUserId: opts.ownerUserId ?? opts.actor?.sub ?? null,
            storageProvider: process.env.STORAGE_PROVIDER ||
                document_entity_1.StorageProvider.LOCAL,
            currentVersion: 1,
            isActive: true,
            employee: { id: opts.employeeId },
            docCategory: opts.docCategory,
        });
        const savedDoc = await this.docRepo.save(doc);
        const ver = this.verRepo.create({
            documentId: savedDoc.id,
            version: 1,
            title,
            mimeType: opts.mimeType,
            size: String(size),
            storageKey: saved.storageKey,
            checksum: saved.checksum,
            createdByUserId: opts.ownerUserId ?? opts.actor?.sub ?? null,
        });
        const savedVer = await this.verRepo.save(ver);
        await this.log(opts.actor?.sub, 'document.upload', savedDoc.id, 'Uploaded v1', { mimeType: opts.mimeType, size });
        return { document: savedDoc, version: savedVer };
    }
    async getDocument(id, actor) {
        const doc = await this.docRepo.findOne({ where: { id } });
        if (!doc)
            throw new common_1.NotFoundException('Document not found');
        if (actor)
            this.ensureAccess(actor, doc);
        return doc;
    }
    async listVersions(id, actor) {
        await this.getDocument(id, actor);
        return this.verRepo.find({
            where: { documentId: id },
            order: { version: 'ASC' },
        });
    }
    async stream(id, version, actor) {
        const doc = await this.getDocument(id, actor);
        const ver = version
            ? await this.verRepo.findOne({ where: { documentId: id, version } })
            : await this.verRepo.findOne({
                where: { documentId: id, version: doc.currentVersion },
            });
        if (!ver)
            throw new common_1.NotFoundException('Document version not found');
        try {
            const stream = await this.storage.stream(ver.storageKey);
            return { stream, mimeType: ver.mimeType, fileName: ver.title };
        }
        catch (e) {
            throw new common_1.InternalServerErrorException('Failed to read document');
        }
    }
    async remove(id, actor) {
        const doc = await this.getDocument(id);
        this.ensureAccess(actor, doc);
        const versions = await this.verRepo.find({ where: { documentId: id } });
        for (const v of versions) {
            try {
                await this.storage.remove(v.storageKey);
            }
            catch { }
        }
        await this.docRepo.delete(id);
        await this.log(actor?.sub, 'document.delete', id, 'Deleted document');
    }
    async removeVersion(id, version, actor) {
        const doc = await this.getDocument(id);
        this.ensureAccess(actor, doc);
        const ver = await this.verRepo.findOne({
            where: { documentId: id, version },
        });
        if (!ver)
            throw new common_1.NotFoundException('Document version not found');
        await this.verRepo.delete({ documentId: id, version });
        try {
            await this.storage.remove(ver.storageKey);
        }
        catch { }
        if (doc.currentVersion === version) {
            const remain = await this.verRepo.find({
                where: { documentId: id },
                order: { version: 'DESC' },
            });
            doc.currentVersion = remain[0]?.version ?? 0;
            await this.docRepo.save(doc);
        }
        await this.log(actor?.sub, 'document.delete_version', id, `Deleted v${version}`);
    }
    async rollback(id, targetVersion, actor) {
        const doc = await this.getDocument(id);
        this.ensureAccess(actor, doc);
        const ver = await this.verRepo.findOne({
            where: { documentId: id, version: targetVersion },
        });
        if (!ver)
            throw new common_1.NotFoundException('Target version not found');
        doc.currentVersion = targetVersion;
        doc.mimeType = ver.mimeType;
        doc.size = ver.size;
        doc.title = ver.title;
        await this.docRepo.save(doc);
        await this.log(actor?.sub, 'document.rollback', id, `Rolled back to v${targetVersion}`);
        return doc;
    }
    async reupload(opts) {
        console.log(opts, 111111111111111111111111);
        const size = opts.buffer?.length ?? 0;
        const max = Number(process.env.DOCS_MAX_BYTES ?? 20 * 1024 * 1024);
        if (size <= 0 || size > max)
            throw new common_1.BadRequestException('File size invalid or exceeds limit');
        if (!this.allowedMime(opts.mimeType))
            throw new common_1.BadRequestException('Unsupported file type');
        const doc = await this.docRepo.findOne({ where: { id: opts.documentId } });
        if (!doc)
            throw new common_1.NotFoundException('Document not found');
        if (doc.status !== document_entity_1.DocumentStatus.REJECTED)
            throw new common_1.BadRequestException('Only rejected documents can be reuploaded');
        const saved = await this.storage.save(opts.buffer, opts.mimeType, opts.originalName);
        const nextVer = (await this.verRepo.count({ where: { documentId: doc.id } })) + 1;
        const ver = this.verRepo.create({
            documentId: doc.id,
            version: nextVer,
            title: opts.title ?? doc.title,
            mimeType: opts.mimeType,
            size: String(size),
            storageKey: saved.storageKey,
            checksum: saved.checksum,
            createdByUserId: opts.actor?.sub ?? null,
        });
        const savedVer = await this.verRepo.save(ver);
        doc.mimeType = opts.mimeType;
        doc.size = String(size);
        doc.title = opts.title ?? doc.title;
        doc.currentVersion = nextVer;
        doc.status = document_entity_1.DocumentStatus.PENDING;
        await this.docRepo.save(doc);
        await this.log(opts.actor?.sub, 'document.reupload', doc.id, `Reuploaded v${nextVer}`, { mimeType: opts.mimeType, size });
        return { document: doc, version: savedVer };
    }
    async findAll(query) {
        try {
            const page = query.page ?? 1;
            const limit = query.limit ?? 20;
            const skip = (page - 1) * limit;
            const qb = this.docRepo
                .createQueryBuilder('docs')
                .leftJoin('docs.employee', 'emp')
                .leftJoin('emp.personalDetails', 'pd')
                .leftJoin('employee_job_details', 'ejd', 'ejd.employeeId = emp.id')
                .leftJoin('document_versions', 'dv', 'dv.documentId = docs.id AND dv.version = docs.currentVersion')
                .select([
                'docs.id AS id',
                'docs.title AS title',
                'docs.docCategory AS docCategory',
                'docs.mimeType AS mimeType',
                'docs.size AS size',
                'docs.currentVersion AS currentVersion',
                'docs.status AS status',
                'docs.isActive AS isActive',
                'docs.createdAt AS createdAt',
                'docs.updatedAt AS updatedAt',
                'emp.id AS employeeId',
                'pd.firstName AS firstName',
                'pd.lastName AS lastName',
                'pd.profilePicUrl AS profilePicUrl',
            ])
                .skip(skip)
                .limit(limit);
            if (query.documentId)
                qb.andWhere('docs.id = :documentId', { documentId: query.documentId });
            if (query.employeeId)
                qb.andWhere('emp.id = :employeeId', { employeeId: query.employeeId });
            if (query.managerId)
                qb.andWhere('ejd.managerId = :managerId', { managerId: query.managerId });
            if (query.hrId)
                qb.andWhere('ejd.hrId = :hrId', { hrId: query.hrId });
            if (query.docCategory)
                qb.andWhere('LOWER(docs.docCategory) = LOWER(:cat)', {
                    cat: query.docCategory,
                });
            if (query.status)
                qb.andWhere('LOWER(docs.status) = LOWER(:status)', {
                    status: query.status,
                });
            if (query.search) {
                const term = `%${query.search.toLowerCase()}%`;
                qb.andWhere('(LOWER(docs.title) LIKE :term OR LOWER(pd.firstName) LIKE :term OR LOWER(pd.lastName) LIKE :term)', { term });
            }
            qb.orderBy(query.sortBy ?? 'docs.createdAt', (query.sortOrder ?? 'DESC').toUpperCase());
            const results = await qb.getRawMany();
            return results.map((r) => ({
                id: r.id,
                title: r.title,
                docCategory: r.docCategory,
                mimeType: r.mimeType,
                size: r.size,
                status: r.status,
                currentVersion: r.currentVersion,
                createdAt: r.createdAt,
                updatedAt: r.updatedAt,
                isActive: r.isActive,
                employee: {
                    id: r.employeeId,
                    firstName: r.firstName,
                    lastName: r.lastName,
                    profilePicUrl: r.profilePicUrl,
                },
            }));
        }
        catch (err) {
            console.error('SQL Error in documents.findAll:', err);
            throw new common_1.InternalServerErrorException('Failed to fetch documents');
        }
    }
    async updateDocument(id, dto, actor) {
        const doc = await this.docRepo.findOne({ where: { id } });
        if (!doc)
            throw new common_1.NotFoundException('Document not found');
        if (actor)
            this.ensureAccess(actor, doc);
        if (dto.title !== undefined)
            doc.title = dto.title;
        if (dto.docCategory !== undefined)
            doc.docCategory = dto.docCategory;
        if (dto.status !== undefined)
            doc.status = dto.status;
        if (dto.isActive !== undefined)
            doc.isActive = dto.isActive;
        await this.docRepo.save(doc);
        await this.log(actor?.sub, 'document.update', doc.id, 'Document updated', dto);
        return {
            message: 'Document updated successfully',
            document: doc,
        };
    }
};
exports.DocumentsService = DocumentsService;
exports.DocumentsService = DocumentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(document_entity_1.Document)),
    __param(1, (0, typeorm_1.InjectRepository)(document_version_entity_1.DocumentVersion)),
    __param(2, (0, typeorm_1.InjectRepository)(audit_log_entity_1.AuditLog)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        storage_service_1.StorageService])
], DocumentsService);
//# sourceMappingURL=documents.service.js.map