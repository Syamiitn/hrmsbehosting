"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.StorageService = void 0;
const common_1 = require("@nestjs/common");
const fs_1 = require("fs");
const path = __importStar(require("path"));
const crypto_1 = require("crypto");
const document_entity_1 = require("../entities/document.entity");
let StorageService = class StorageService {
    provider = process.env.STORAGE_PROVIDER || document_entity_1.StorageProvider.LOCAL;
    localRoot = process.env.DOCS_LOCAL_ROOT ||
        path.resolve(process.cwd(), 'uploads', 'documents');
    async save(buffer, mimeType, originalName) {
        if (this.provider === document_entity_1.StorageProvider.S3) {
            return this.saveToS3(buffer, mimeType, originalName);
        }
        return this.saveToLocal(buffer, originalName);
    }
    async stream(storageKey) {
        if (this.provider === document_entity_1.StorageProvider.S3 &&
            storageKey.startsWith('s3://')) {
            return this.streamFromS3(storageKey);
        }
        const filePath = path.resolve(this.localRoot, storageKey);
        const stream = (await import('fs')).createReadStream(filePath);
        return stream;
    }
    async remove(storageKey) {
        if (this.provider === document_entity_1.StorageProvider.S3 &&
            storageKey.startsWith('s3://')) {
            await this.removeFromS3(storageKey);
            return;
        }
        const filePath = path.resolve(this.localRoot, storageKey);
        try {
            await fs_1.promises.unlink(filePath);
        }
        catch (e) {
        }
    }
    async ensureDir(dir) {
        await fs_1.promises.mkdir(dir, { recursive: true });
    }
    sanitizeName(name) {
        return name.replace(/[^A-Za-z0-9._-]+/g, '_');
    }
    async saveToLocal(buffer, originalName) {
        const id = (0, crypto_1.randomUUID)();
        const dir = path.join(this.localRoot, id);
        await this.ensureDir(dir);
        const fileName = this.sanitizeName(originalName);
        const filePath = path.join(dir, fileName);
        await fs_1.promises.writeFile(filePath, buffer);
        const checksum = (0, crypto_1.createHash)('sha256').update(buffer).digest('hex');
        const storageKey = path.relative(this.localRoot, filePath);
        return { storageKey, checksum };
    }
    async saveToS3(buffer, mimeType, originalName) {
        const bucket = process.env.S3_BUCKET;
        const region = process.env.S3_REGION;
        const keyPrefix = process.env.S3_PREFIX || 'documents/';
        if (!bucket || !region) {
            return this.saveToLocal(buffer, originalName);
        }
        const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
        const client = new S3Client({ region });
        const key = `${keyPrefix}${(0, crypto_1.randomUUID)()}/${this.sanitizeName(originalName)}`;
        await client.send(new PutObjectCommand({
            Bucket: bucket,
            Key: key,
            Body: buffer,
            ContentType: mimeType,
        }));
        const checksum = (0, crypto_1.createHash)('sha256').update(buffer).digest('hex');
        return { storageKey: `s3://${bucket}/${key}`, checksum };
    }
    async streamFromS3(storageKey) {
        const m = storageKey.match(/^s3:\/\/([^/]+)\/(.+)$/);
        if (!m)
            throw new Error('Invalid s3 storageKey');
        const bucket = m[1];
        const key = m[2];
        const region = process.env.S3_REGION;
        const { S3Client, GetObjectCommand } = require('@aws-sdk/client-s3');
        const client = new S3Client({ region });
        const res = await client.send(new GetObjectCommand({ Bucket: bucket, Key: key }));
        return res.Body;
    }
    async removeFromS3(storageKey) {
        const m = storageKey.match(/^s3:\/\/([^/]+)\/(.+)$/);
        if (!m)
            return;
        const bucket = m[1];
        const key = m[2];
        const region = process.env.S3_REGION;
        const { S3Client, DeleteObjectCommand } = require('@aws-sdk/client-s3');
        const client = new S3Client({ region });
        await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
    }
};
exports.StorageService = StorageService;
exports.StorageService = StorageService = __decorate([
    (0, common_1.Injectable)()
], StorageService);
//# sourceMappingURL=storage.service.js.map