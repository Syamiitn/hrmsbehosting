"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseUuidV7 = exports.isValidUuidV7 = exports.generateUuidV7 = void 0;
const uuidv7_1 = require("uuidv7");
const generateUuidV7 = () => (0, uuidv7_1.uuidv7)();
exports.generateUuidV7 = generateUuidV7;
const isValidUuidV7 = (uuid) => {
    const uuidV7Regex = /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidV7Regex.test(uuid);
};
exports.isValidUuidV7 = isValidUuidV7;
const parseUuidV7 = (uuid) => {
    if (!(0, exports.isValidUuidV7)(uuid)) {
        return null;
    }
    const hexParts = uuid
        .replace(/-/g, '')
        .match(/^([0-9a-f]{8})([0-9a-f]{4})(7[0-9a-f]{3})([89ab][0-9a-f]{3})([0-9a-f]{12})$/i);
    if (!hexParts) {
        return null;
    }
    const timestampHex = hexParts[1] + hexParts[2] + hexParts[3].substring(0, 3);
    const randomHex = hexParts[4] + hexParts[5];
    const timestamp = parseInt(timestampHex, 16);
    return { timestamp, random: randomHex };
};
exports.parseUuidV7 = parseUuidV7;
//# sourceMappingURL=uuid.util.js.map