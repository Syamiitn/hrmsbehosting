import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { Enable2FADto } from './dto/enable-2fa.dto';
import { ResendOtpDto } from './dto/resend-otp.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ValidateResetDto } from './dto/validate-reset.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { Public } from '../../common/decorators/public.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('login')
  async login(@Body() dto: LoginDto) {
    try{
    return this.authService.login(dto.emailOrPhone, dto.password);
    }catch (error) {
      throw error;
    }
  }

  @Public()
  @Post('2fa/verify')
  async verify(@Body() dto: VerifyOtpDto) {
    try{
    const tokens = await this.authService.verifyLoginOtp(
      dto.challengeId,
      dto.code,
    );
    return tokens;
  }catch (error) {
      throw error;
    }
  }

  @Public()
  @Post('2fa/resend')
  async resend(@Body() dto: ResendOtpDto) {
    try{
    return this.authService.resendOtp(dto.challengeId);
    }catch (error) {
      throw error;
    }
  }

  // Password reset flow
  @Public()
  @Post('password/forgot')
  async forgot(@Body() dto: ForgotPasswordDto) {
    try{
    return this.authService.requestPasswordReset(dto.email);
    }catch (error) {
      throw error;
    }
  }

  @Public()
  @Post('password/validate')
  async validateReset(@Body() dto: ValidateResetDto) {
    try{
    return this.authService.validatePasswordResetToken(
      dto.challengeId,
      dto.code,
    );
  }catch (error) {
      throw error;
    }
  }

  @Public()
  @Post('password/reset')
  async reset(@Body() dto: ResetPasswordDto) {
    try{
    return this.authService.resetPassword(
      dto.challengeId,
      dto.code,
      dto.password,
    );
  }catch (error) {
      throw error;
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post('2fa/send')
  async sendEnable(@Req() req: any, @Body() dto: Enable2FADto) {
    try{
    // req.user is attached by guard strategy
    const user: any = req.user;
    return this.authService.sendEnable2fa(
      { id: user.sub, email: user.email, role: user.role } as any,
      dto.channel,
    );
  }catch (error) {
      throw error;
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post('2fa/confirm')
  async confirmEnable(@Body() dto: VerifyOtpDto) {
    try{
    return this.authService.confirmEnable2fa(dto.challengeId, dto.code);
    }catch (error) {
      throw error;
    }
  }

  @Public()
  @Post('refresh')
  async refresh(@Body('refreshToken') refreshToken: string) {
    try{
    return this.authService.refresh(refreshToken);
    }catch (error) {
      throw error;
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post('profile')
  async profile(@Req() req: any) {
    try{
    return { user: req.user };
    }catch (error) {
      throw error;
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post('logout')
  async logout(@Req() req: any) {
    try{
    const user: any = req.user;
    console.log(user,'from logout controller.............')
    return this.authService.logout(user.sub);
    }catch (error) {
      throw error;
    }
  }

  // Logout current access token only (blacklist by JWT jti)
  @UseGuards(JwtAuthGuard)
  @Post('logout/token')
  async logoutToken(@Req() req: any) {
    try{
    const user: any = req.user; // payload contains jti, exp
    return this.authService.revokeAccessToken(user.sub, user.jti, user.exp);
    }catch (error) {
      throw error;
    }
  }
}
