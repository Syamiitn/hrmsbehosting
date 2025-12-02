import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { Enable2FADto } from './dto/enable-2fa.dto';
import { ResendOtpDto } from './dto/resend-otp.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ValidateResetDto } from './dto/validate-reset.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(dto: LoginDto): Promise<{
        accessToken: string;
        refreshToken: string;
        requires2FA: boolean;
    }>;
    verify(dto: VerifyOtpDto): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    resend(dto: ResendOtpDto): Promise<{
        challengeId: string;
    }>;
    forgot(dto: ForgotPasswordDto): Promise<{
        ok: true;
    }>;
    validateReset(dto: ValidateResetDto): Promise<{
        valid: true;
    }>;
    reset(dto: ResetPasswordDto): Promise<{
        success: true;
    }>;
    sendEnable(req: any, dto: Enable2FADto): Promise<{
        challengeId: string;
    }>;
    confirmEnable(dto: VerifyOtpDto): Promise<{
        success: boolean;
    }>;
    refresh(refreshToken: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    profile(req: any): Promise<{
        user: any;
    }>;
    logout(req: any): Promise<{
        success: true;
    }>;
    logoutToken(req: any): Promise<{
        success: true;
    }>;
}
