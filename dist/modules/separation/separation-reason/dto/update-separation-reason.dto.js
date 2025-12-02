"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateSeparationReasonDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_separation_reason_dto_1 = require("./create-separation-reason.dto");
class UpdateSeparationReasonDto extends (0, mapped_types_1.PartialType)(create_separation_reason_dto_1.CreateSeparationReasonDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateSeparationReasonDto = UpdateSeparationReasonDto;
//# sourceMappingURL=update-separation-reason.dto.js.map