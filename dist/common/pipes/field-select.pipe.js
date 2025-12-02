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
Object.defineProperty(exports, "__esModule", { value: true });
exports.FieldSelectPipe = void 0;
const common_1 = require("@nestjs/common");
let FieldSelectPipe = class FieldSelectPipe {
    allowed;
    constructor(allowed) {
        this.allowed = allowed;
    }
    transform(value) {
        if (!value)
            return {};
        const requested = value
            .split(',')
            .map((f) => f.trim())
            .filter(Boolean);
        const result = {};
        for (const field of requested) {
            const parts = field.split('.');
            const alias = parts.slice(0, -1).join('.');
            const column = parts.at(-1);
            const base = parts[0];
            const allowedFields = this.allowed[base];
            if (!allowedFields || !allowedFields.includes(column))
                continue;
            if (!result[alias])
                result[alias] = [];
            result[alias].push(column);
        }
        const totalRequested = requested.length;
        const totalValid = Object.values(result).reduce((acc, arr) => acc + arr.length, 0);
        if (totalRequested && totalValid === 0) {
            throw new common_1.BadRequestException('No valid fields requested');
        }
        return result;
    }
};
exports.FieldSelectPipe = FieldSelectPipe;
exports.FieldSelectPipe = FieldSelectPipe = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [Object])
], FieldSelectPipe);
//# sourceMappingURL=field-select.pipe.js.map