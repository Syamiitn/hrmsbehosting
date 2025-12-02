import { uuidv7 } from 'uuidv7';

export const generateUuidV7 = (): string => uuidv7();

export const isValidUuidV7 = (uuid: string): boolean => {
  const uuidV7Regex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidV7Regex.test(uuid);
};

export const parseUuidV7 = (
  uuid: string,
): { timestamp: number; random: string } | null => {
  if (!isValidUuidV7(uuid)) {
    return null;
  }
  const hexParts = uuid
    .replace(/-/g, '')
    .match(
      /^([0-9a-f]{8})([0-9a-f]{4})(7[0-9a-f]{3})([89ab][0-9a-f]{3})([0-9a-f]{12})$/i,
    );
  if (!hexParts) {
    return null;
  }
  const timestampHex = hexParts[1] + hexParts[2] + hexParts[3].substring(0, 3);
  const randomHex = hexParts[4] + hexParts[5];
  const timestamp = parseInt(timestampHex, 16);
  return { timestamp, random: randomHex };
};
