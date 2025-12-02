"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllowedFields = getAllowedFields;
function getAllowedFields(entity, dataSource) {
    const metadata = dataSource.getMetadata(entity);
    const result = {};
    result[metadata.name.toLowerCase()] = metadata.columns.map((col) => col.propertyName);
    for (const rel of metadata.relations) {
        const relMeta = dataSource.getMetadata(rel.type);
        result[rel.propertyName] = relMeta.columns.map((col) => col.propertyName);
    }
    return result;
}
//# sourceMappingURL=get-allowed-fields.js.map