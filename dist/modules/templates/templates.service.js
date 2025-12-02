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
exports.TemplatesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const template_entity_1 = require("./entities/template.entity");
const render_template_dto_1 = require("./dto/render-template.dto");
const audit_log_entity_1 = require("../apex/audit-log/entities/audit-log.entity");
let TemplatesService = class TemplatesService {
    repo;
    auditRepo;
    constructor(repo, auditRepo) {
        this.repo = repo;
        this.auditRepo = auditRepo;
    }
    placeholderRegex = /\{\{\s*([a-zA-Z0-9_\.]+)\s*\}\}/g;
    parsePlaceholders(content) {
        const found = new Set();
        for (const m of content.matchAll(this.placeholderRegex)) {
            if (m[1])
                found.add(m[1]);
        }
        return Array.from(found);
    }
    requiredByCategory(cat) {
        switch (cat) {
            case template_entity_1.TemplateCategory.EMAIL:
                return ['recipient_name', 'app_name'];
            case template_entity_1.TemplateCategory.OTP:
                return ['otp_code', 'otp_expiry_minutes'];
            case template_entity_1.TemplateCategory.SMS:
                return ['app_name'];
            default:
                return [];
        }
    }
    ensurePlaceholders(category, content, custom) {
        const placeholders = this.parsePlaceholders(content);
        const required = [...this.requiredByCategory(category), ...(custom ?? [])];
        const missing = required.filter((r) => !placeholders.includes(r));
        if (missing.length) {
            throw new common_1.BadRequestException(`Missing required placeholders: ${missing.join(', ')}`);
        }
    }
    async log(actorId, action, id, message, metadata) {
        try {
            const log = this.auditRepo.create({
                actorId: actorId ?? null,
                action,
                entityName: 'Template',
                entityId: id,
                message: message ?? null,
                metadata: metadata ?? null,
                isSuccess: true,
                isActive: true,
            });
            await this.auditRepo.save(log);
        }
        catch { }
    }
    ensureWriteAccess(actor, tpl) {
        const role = actor?.role;
        const userId = actor?.sub;
        const isAdmin = role === 'admin' ||
            role === 'ADMIN' ||
            role === 'Admin' ||
            role === 'manager' ||
            role === 'MANAGER';
        if (!isAdmin) {
            if (!tpl || !tpl.ownerUserId || tpl.ownerUserId !== userId)
                throw new common_1.ForbiddenException('Insufficient permissions');
        }
    }
    async create(dto, actor) {
        this.ensurePlaceholders(dto.category, dto.content, dto.requiredPlaceholders);
        const entity = this.repo.create({
            ...dto,
            ownerUserId: dto.ownerUserId ?? actor?.sub ?? null,
        });
        const saved = (await this.repo.save(entity));
        await this.log(actor?.sub, 'template.create', saved.id);
        return saved;
    }
    async findAll(query) {
        const where = [];
        const base = {};
        if (query.category)
            base.category = query.category;
        if (query.format)
            base.format = query.format;
        if (typeof query.isActive === 'boolean')
            base.isActive = query.isActive;
        if (query.ownerUserId)
            base.ownerUserId = query.ownerUserId;
        if (query.search) {
            const term = `%${query.search}%`;
            where.push({ name: (0, typeorm_2.Like)(term) });
            where.push({ code: (0, typeorm_2.Like)(term) });
            where.push({ content: (0, typeorm_2.Like)(term) });
        }
        const orderBy = query.sortBy ?? 'createdAt';
        const orderDir = (query.sortOrder ?? 'DESC');
        const options = {
            where: where.length ? where.map((w) => ({ ...w, ...base })) : base,
            order: { [orderBy]: orderDir },
        };
        if (query.page && query.limit) {
            options.skip = (query.page - 1) * query.limit;
            options.take = query.limit;
        }
        return this.repo.find(options);
    }
    async findOne(id) {
        const tpl = await this.repo.findOne({ where: { id } });
        if (!tpl)
            throw new common_1.NotFoundException('Template not found');
        return tpl;
    }
    async update(id, dto, actor) {
        const existing = await this.findOne(id);
        this.ensureWriteAccess(actor, existing);
        if (dto.content || dto.category || dto.requiredPlaceholders) {
            this.ensurePlaceholders(dto.category ?? existing.category, dto.content ?? existing.content, dto.requiredPlaceholders ?? existing.requiredPlaceholders ?? undefined);
        }
        const entity = await this.repo.preload({ id, ...dto });
        if (!entity)
            throw new common_1.NotFoundException('Template not found');
        const saved = await this.repo.save(entity);
        await this.log(actor?.sub, 'template.update', id);
        return saved;
    }
    async remove(id, actor) {
        const existing = await this.findOne(id);
        this.ensureWriteAccess(actor, existing);
        await this.repo.delete(id);
        await this.log(actor?.sub, 'template.delete', id);
    }
    getDeep(obj, path) {
        return path
            .split('.')
            .reduce((acc, key) => (acc != null ? acc[key] : undefined), obj);
    }
    renderContent(tpl, data, failOnMissing) {
        const missing = [];
        const rendered = tpl.content.replace(this.placeholderRegex, (_m, p1) => {
            const v = this.getDeep(data, String(p1));
            if (v === undefined || v === null) {
                if (failOnMissing)
                    missing.push(String(p1));
                return '';
            }
            return String(v);
        });
        if (missing.length)
            throw new common_1.BadRequestException(`Missing data for placeholders: ${missing.join(', ')}`);
        return rendered;
    }
    async export(tpl, content, target) {
        const baseName = `${tpl.code}-${Date.now()}`;
        const desired = target ??
            (tpl.format === template_entity_1.TemplateFormat.HTML
                ? render_template_dto_1.ExportFormat.HTML
                : render_template_dto_1.ExportFormat.TEXT);
        if (desired === render_template_dto_1.ExportFormat.TEXT) {
            return {
                buffer: Buffer.from(content, 'utf-8'),
                contentType: 'text/plain; charset=utf-8',
                fileName: `${baseName}.txt`,
            };
        }
        if (desired === render_template_dto_1.ExportFormat.HTML) {
            const html = tpl.format === template_entity_1.TemplateFormat.HTML
                ? content
                : `<pre>${content.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])}</pre>`;
            return {
                buffer: Buffer.from(html, 'utf-8'),
                contentType: 'text/html; charset=utf-8',
                fileName: `${baseName}.html`,
            };
        }
        if (desired === render_template_dto_1.ExportFormat.PDF) {
            try {
                const PDFDocument = require('pdfkit');
                const doc = new PDFDocument();
                const chunks = [];
                doc.on('data', (c) => chunks.push(c));
                doc.on('error', () => { });
                doc.text(content, { width: 500 });
                doc.end();
                await new Promise((resolve) => doc.on('end', resolve));
                const buf = Buffer.concat(chunks);
                return {
                    buffer: buf,
                    contentType: 'application/pdf',
                    fileName: `${baseName}.pdf`,
                };
            }
            catch (e) {
                return {
                    buffer: Buffer.from(content, 'utf-8'),
                    contentType: 'text/plain; charset=utf-8',
                    fileName: `${baseName}.txt`,
                };
            }
        }
        if (desired === render_template_dto_1.ExportFormat.DOCX) {
            try {
                const docx = require('docx');
                const { Document: D, Packer, Paragraph, TextRun } = docx;
                const paragraphs = content
                    .split(/\r?\n/)
                    .map((line) => new Paragraph({ children: [new TextRun(line)] }));
                const d = new D({
                    sections: [{ properties: {}, children: paragraphs }],
                });
                const buf = await Packer.toBuffer(d);
                return {
                    buffer: buf,
                    contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                    fileName: `${baseName}.docx`,
                };
            }
            catch (e) {
                return {
                    buffer: Buffer.from(content, 'utf-8'),
                    contentType: 'text/plain; charset=utf-8',
                    fileName: `${baseName}.txt`,
                };
            }
        }
        throw new common_1.BadRequestException('Unsupported export format');
    }
};
exports.TemplatesService = TemplatesService;
exports.TemplatesService = TemplatesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(template_entity_1.Template)),
    __param(1, (0, typeorm_1.InjectRepository)(audit_log_entity_1.AuditLog)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], TemplatesService);
//# sourceMappingURL=templates.service.js.map