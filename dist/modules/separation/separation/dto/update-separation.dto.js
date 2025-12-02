"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateSeparationDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_separation_dto_1 = require("./create-separation.dto");
class UpdateSeparationDto extends (0, mapped_types_1.PartialType)(create_separation_dto_1.CreateSeparationDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateSeparationDto = UpdateSeparationDto;
//# sourceMappingURL=update-separation.dto.js.map