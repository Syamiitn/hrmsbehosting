"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateAssetAssignmentDto = void 0;
const openapi = require("@nestjs/swagger");
const mapped_types_1 = require("@nestjs/mapped-types");
const create_asset_assignment_dto_1 = require("./create-asset-assignment.dto");
class UpdateAssetAssignmentDto extends (0, mapped_types_1.PartialType)(create_asset_assignment_dto_1.CreateAssetAssignmentDto) {
    static _OPENAPI_METADATA_FACTORY() {
        return {};
    }
}
exports.UpdateAssetAssignmentDto = UpdateAssetAssignmentDto;
//# sourceMappingURL=update-asset-assignment.dto.js.map