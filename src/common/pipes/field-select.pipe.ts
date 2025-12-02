import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

export interface JoinMap {
  [path: string]: string[]; // e.g., 'employee.manager' → ['name']
}

@Injectable()
export class FieldSelectPipe implements PipeTransform {
  constructor(private readonly allowed: Record<string, string[]>) {}

  transform(value: string | undefined): JoinMap {
    if (!value) return {};

    const requested = value
      .split(',')
      .map((f) => f.trim())
      .filter(Boolean);
    const result: JoinMap = {};

    for (const field of requested) {
      const parts = field.split('.');
      const alias = parts.slice(0, -1).join('.');
      const column = parts.at(-1)!;

      const base = parts[0];
      const allowedFields = this.allowed[base];
      if (!allowedFields || !allowedFields.includes(column)) continue;

      if (!result[alias]) result[alias] = [];
      result[alias].push(column);
    }

    const totalRequested = requested.length;
    const totalValid = Object.values(result).reduce(
      (acc, arr) => acc + arr.length,
      0,
    );

    if (totalRequested && totalValid === 0) {
      throw new BadRequestException('No valid fields requested');
    }

    return result;
  }
}
