import { NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { ConfigService } from '@nestjs/config';
export declare class CurrentUserMiddleware implements NestMiddleware {
    private readonly config;
    constructor(config: ConfigService);
    use(req: Request, _res: Response, next: NextFunction): void;
}
