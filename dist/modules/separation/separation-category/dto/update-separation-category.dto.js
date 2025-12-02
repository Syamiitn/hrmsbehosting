"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateSeparationCategoryDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_separation_category_dto_1 = require("./create-separation-category.dto");
class UpdateSeparationCategoryDto extends (0, mapped_types_1.PartialType)(create_separation_category_dto_1.CreateSeparationCategoryDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateSeparationCategoryDto = UpdateSeparationCategoryDto;
//# sourceMappingURL=update-separation-category.dto.js.map