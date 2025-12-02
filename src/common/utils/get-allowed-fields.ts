import { DataSource } from 'typeorm';

export function getAllowedFields(
  entity: Function,
  dataSource: DataSource,
): Record<string, string[]> {
  const metadata = dataSource.getMetadata(entity);
  const result: Record<string, string[]> = {};

  result[metadata.name.toLowerCase()] = metadata.columns.map(
    (col) => col.propertyName,
  );

  for (const rel of metadata.relations) {
    const relMeta = dataSource.getMetadata(rel.type);
    result[rel.propertyName] = relMeta.columns.map((col) => col.propertyName);
  }

  return result;
}
