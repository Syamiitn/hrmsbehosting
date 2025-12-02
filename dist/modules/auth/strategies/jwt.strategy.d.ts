import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';
import { User } from '../../apex/user/entities/user.entity';
import { RevokedToken } from '../entities/revoked-token.entity';
declare const JwtStrategy_base: new (...args: any) => any;
export declare class JwtStrategy extends JwtStrategy_base {
    private readonly usersRepo;
    private readonly revokedRepo;
    constructor(config: ConfigService, usersRepo: Repository<User>, revokedRepo: Repository<RevokedToken>);
    validate(payload: any): Promise<any>;
}
export {};
