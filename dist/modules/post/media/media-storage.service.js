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
exports.MediaStorageService = void 0;
const common_1 = require("@nestjs/common");
const fs_1 = require("fs");
const path = __importStar(require("path"));
const crypto_1 = require("crypto");
let MediaStorageService = class MediaStorageService {
    provider = process.env.POST_MEDIA_PROVIDER || 'local';
    localRoot = process.env.POST_MEDIA_LOCAL_ROOT ||
        path.resolve(process.cwd(), 'uploads', 'posts');
    sanitize(name) {
        return name.replace(/[^A-Za-z0-9._-]+/g, '_');
    }
    async ensureDir(dir) {
        await fs_1.promises.mkdir(dir, { recursive: true });
    }
    async save(buffer, mimeType, originalName) {
        if (this.provider === 's3')
            return this.saveS3(buffer, mimeType, originalName);
        const id = (0, crypto_1.randomUUID)();
        const dir = path.join(this.localRoot, id);
        await this.ensureDir(dir);
        const fileName = this.sanitize(originalName);
        const filePath = path.join(dir, fileName);
        await fs_1.promises.writeFile(filePath, buffer);
        const storageKey = path.relative(this.localRoot, filePath);
        return { storageKey };
    }
    async remove(storageKey) {
        if (this.provider === 's3' && storageKey.startsWith('s3://'))
            return this.removeS3(storageKey);
        const filePath = path.resolve(this.localRoot, storageKey);
        try {
            await fs_1.promises.unlink(filePath);
        }
        catch { }
    }
    async saveS3(buffer, mimeType, originalName) {
        const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
        const bucket = process.env.S3_BUCKET;
        const region = process.env.S3_REGION;
        const prefix = process.env.S3_PREFIX || 'posts/';
        if (!bucket || !region) {
            return this.save(buffer, mimeType, originalName);
        }
        const client = new S3Client({ region });
        const key = `${prefix}${(0, crypto_1.randomUUID)()}/${this.sanitize(originalName)}`;
        await client.send(new PutObjectCommand({
            Bucket: bucket,
            Key: key,
            Body: buffer,
            ContentType: mimeType,
        }));
        return {
            storageKey: `s3://${bucket}/${key}`,
            url: `https://${bucket}.s3.${region}.amazonaws.com/${key}`,
        };
    }
    async removeS3(storageKey) {
        const { S3Client, DeleteObjectCommand } = require('@aws-sdk/client-s3');
        const m = storageKey.match(/^s3:\/\/([^/]+)\/(.+)$/);
        if (!m)
            return;
        const bucket = m[1];
        const key = m[2];
        const region = process.env.S3_REGION;
        const client = new S3Client({ region });
        await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
    }
};
exports.MediaStorageService = MediaStorageService;
exports.MediaStorageService = MediaStorageService = __decorate([
    (0, common_1.Injectable)()
], MediaStorageService);
//# sourceMappingURL=media-storage.service.js.map