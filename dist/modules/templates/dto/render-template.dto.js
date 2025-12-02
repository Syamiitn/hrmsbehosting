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
exports.RenderTemplateDto = exports.ExportFormat = void 0;
const openapi = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
var ExportFormat;
(function (ExportFormat) {
    ExportFormat["TEXT"] = "text";
    ExportFormat["HTML"] = "html";
    ExportFormat["PDF"] = "pdf";
    ExportFormat["DOCX"] = "docx";
})(ExportFormat || (exports.ExportFormat = ExportFormat = {}));
class RenderTemplateDto {
    data;
    exportAs;
    failOnMissing;
    static _OPENAPI_METADATA_FACTORY() {
        return { data: { required: true, type: () => Object }, exportAs: { required: false, enum: require("./render-template.dto").ExportFormat }, failOnMissing: { required: false, type: () => Boolean } };
    }
}
exports.RenderTemplateDto = RenderTemplateDto;
__decorate([
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Object)
], RenderTemplateDto.prototype, "data", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(ExportFormat),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], RenderTemplateDto.prototype, "exportAs", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], RenderTemplateDto.prototype, "failOnMissing", void 0);
//# sourceMappingURL=render-template.dto.js.map