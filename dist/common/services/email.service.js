"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var EmailService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nodemailer = __importStar(require("nodemailer"));
const sgMail = __importStar(require("@sendgrid/mail"));
let EmailService = EmailService_1 = class EmailService {
    config;
    logger = new common_1.Logger(EmailService_1.name);
    transporter = null;
    driver;
    sendgridReady = false;
    constructor(config) {
        this.config = config;
        this.driver = this.config.get('mail.driver', 'console');
        if (this.driver === 'smtp') {
            this.transporter = nodemailer.createTransport({
                host: this.config.get('mail.host'),
                port: this.config.get('mail.port'),
                secure: this.config.get('mail.secure'),
                auth: {
                    user: this.config.get('mail.user'),
                    pass: this.config.get('mail.pass'),
                },
            });
        }
        else if (this.driver === 'sendgrid') {
            const key = this.config.get('mail.sendgridApiKey');
            if (!key) {
                this.logger.error('SENDGRID_API_KEY not configured; emails will not be sent');
            }
            else {
                try {
                    sgMail.setApiKey(key);
                    this.sendgridReady = true;
                }
                catch (e) {
                    this.logger.error('Failed to init SendGrid', e);
                }
            }
        }
    }
    async sendOtp(to, code) {
        const from = this.config.get('mail.from');
        const subject = 'Your verification code';
        const text = `Your verification code is: ${code}`;
        const html = `<p>Your verification code is: <b>${code}</b></p>`;
        if (this.driver === 'console') {
            this.logger.log(`[MAIL:console] To=${to} Subject="${subject}" Body=${text}`);
            return;
        }
        if (this.driver === 'sendgrid') {
            if (!this.sendgridReady) {
                this.logger.error('SendGrid not initialized; cannot send email');
                return;
            }
            await sgMail.send({ to, from, subject, text, html });
            return;
        }
        if (!this.transporter) {
            this.logger.error('SMTP transporter not initialized; cannot send email');
            return;
        }
        await this.transporter.sendMail({ from, to, subject, text, html });
        this.logger.log(`[MAIL:smtp] To=${to} Subject="${subject}" Body=${text}`);
    }
    async sendPasswordReset(to, link) {
        const from = this.config.get('mail.from');
        const subject = 'Password reset request';
        const text = `Click the link to reset your password: ${link}`;
        const html = `<p>Click the link to reset your password:</p><p><a href="${link}">${link}</a></p>`;
        if (this.driver === 'console') {
            this.logger.log(`[MAIL:console] To=${to} Subject="${subject}" Link=${link}`);
            return;
        }
        if (this.driver === 'sendgrid') {
            if (!this.sendgridReady) {
                this.logger.error('SendGrid not initialized; cannot send email');
                return;
            }
            await sgMail.send({ to, from, subject, text, html });
            return;
        }
        if (!this.transporter) {
            this.logger.error('SMTP transporter not initialized; cannot send email');
            return;
        }
        await this.transporter.sendMail({ from, to, subject, text, html });
        this.logger.log(`[MAIL:smtp] To=${to} Subject="${subject}" Link=${link}`);
    }
    async sendPasswordResetSuccess(to) {
        const from = this.config.get('mail.from');
        const subject = 'Your password was reset';
        const text = 'Your password has been reset successfully. If you did not request this change, please contact support immediately.';
        const html = `<p>Your password has been reset successfully.</p><p>If you did not request this change, please contact support immediately.</p>`;
        if (this.driver === 'console') {
            this.logger.log(`[MAIL:console] To=${to} Subject="${subject}" Body=${text}`);
            return;
        }
        if (this.driver === 'sendgrid') {
            if (!this.sendgridReady) {
                this.logger.error('SendGrid not initialized; cannot send email');
                return;
            }
            await sgMail.send({ to, from, subject, text, html });
            return;
        }
        if (!this.transporter) {
            this.logger.error('SMTP transporter not initialized; cannot send email');
            return;
        }
        await this.transporter.sendMail({ from, to, subject, text, html });
        this.logger.log(`[MAIL:smtp] To=${to} Subject="${subject}"`);
    }
    async sendOnboardingSuccess(to, details) {
        const from = this.config.get('mail.from');
        const subject = 'Welcome to SogoDesk HRMS – Your Onboarding Is Complete';
        const text = `Dear ${details.employeeName},

Congratulations and welcome aboard!

Your onboarding has been successfully completed. Here are your details:
- Employee Code: ${details.employeeCode}
- Job Title: ${details.jobTitle ?? 'Not Assigned'}
- Department: ${details.department ?? 'Not Assigned'}
- Reporting Manager: ${details.reportingManager ?? 'Not Assigned'}
- Joining Date: ${details.joiningDate}

You can now log in to the SogoDesk HRMS application using the following credentials:
- Username: ${to}
- Temporary Password: ${details.temporaryPassword}

Please change your password after your first login. If you have any questions, feel free to reach out to HR.

Best regards,
HR Team`;
        const html = `
    <p>Dear ${details.employeeName},</p>
    <p>Congratulations and welcome aboard!</p>
    <p>Your onboarding has been successfully completed. Here are your details:</p>
    <ul>
      <li><strong>Employee Code:</strong> ${details.employeeCode}</li>
      <li><strong>Job Title:</strong> ${details.jobTitle ?? 'Not Assigned'}</li>
      <li><strong>Department:</strong> ${details.department ?? 'Not Assigned'}</li>
      <li><strong>Reporting Manager:</strong> ${details.reportingManager ?? 'Not Assigned'}</li>
      <li><strong>Joining Date:</strong> ${details.joiningDate}</li>
    </ul>
    <p>You can now log in to the <strong>SogoDesk HRMS</strong> application using the following credentials:</p>
    <ul>
      <li><strong>Username:</strong> ${to}</li>
      <li><strong>Temporary Password:</strong> ${details.temporaryPassword}</li>
    </ul>
    <p>Please change your password after your first login.</p>
    <p>Best regards,<br/>HR Team</p>
  `;
        if (this.driver === 'console') {
            this.logger.log(`[MAIL:console] To=${to} Subject="${subject}" Body=${text}`);
            return;
        }
        if (this.driver === 'sendgrid') {
            if (!this.sendgridReady) {
                this.logger.error('SendGrid not initialized; cannot send email');
                return;
            }
            await sgMail.send({ to, from, subject, text, html });
            return;
        }
        if (!this.transporter) {
            this.logger.error('SMTP transporter not initialized; cannot send email');
            return;
        }
        await this.transporter.sendMail({ from, to, subject, text, html });
        this.logger.log(`[MAIL:smtp] To=${to} Subject="${subject}"`);
    }
    async sendNewEmployeeAnnouncement(recipients, details) {
        const from = this.config.get('mail.from');
        const subject = `🎉 Welcome ${details.employeeName} to SogoDesk!`;
        const text = `We’re excited to welcome ${details.employeeName} to SogoDesk!

Here are their details:
- Employee Code: ${details.employeeCode}
- Job Title: ${details.jobTitle ?? 'Not Assigned'}
- Department: ${details.department ?? 'Not Assigned'}
- Reporting Manager: ${details.reportingManager ?? 'Not Assigned'}
- Joining Date: ${details.joiningDate}
- Work Location: ${details.workLocation ?? 'Not Assigned'}

Let’s give them a warm welcome and help them feel at home!`;
        const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
      <h2 style="color: #2c3e50;">👋 Meet Our New Member – ${details.employeeName}</h2>
      ${details.photoUrl ? `<img src="${details.photoUrl}" alt="Photo of ${details.employeeName}" style="width:160px; border-radius:8px; margin-bottom:16px;" />` : ''}
      <p>We’re excited to welcome <strong>${details.employeeName}</strong> to <strong>SogoDesk</strong>! They’ve joined us as a <strong>${details.jobTitle ?? 'Not Assigned'}</strong> in the <strong>${details.department ?? 'Not Assigned'}</strong> team.</p>
      <p>
        📅 <strong>Joining Date:</strong> ${details.joiningDate}<br/>
        🧑‍💼 <strong>Reporting Manager:</strong> ${details.reportingManager ?? 'Not Assigned'}<br/>
        📍 <strong>Work Location:</strong> ${details.workLocation ?? 'Not Assigned'}
      </p>
      <p>Let’s give them a warm welcome and help them feel at home. Feel free to reach out and say hello!</p>
      <p style="margin-top: 24px;">Welcome aboard, ${details.employeeName}! 🚀</p>
    </div>
  `;
        const sendTasks = recipients.map(to => {
            if (this.driver === 'console') {
                this.logger.log(`[MAIL:console] To=${to} Subject="${subject}" Body=${text}`);
                return Promise.resolve();
            }
            if (this.driver === 'sendgrid') {
                if (!this.sendgridReady) {
                    this.logger.error('SendGrid not initialized; cannot send email');
                    return Promise.resolve();
                }
                return sgMail.send({ to, from, subject, text, html });
            }
            if (!this.transporter) {
                this.logger.error('SMTP transporter not initialized; cannot send email');
                return Promise.resolve();
            }
            return this.transporter.sendMail({ from, to, subject, text, html });
        });
        const results = await Promise.allSettled(sendTasks);
        results.forEach((result, index) => {
            const to = recipients[index];
            if (result.status === 'fulfilled') {
                this.logger.log(`[MAIL] Sent to ${to}`);
            }
            else {
                this.logger.error(`[MAIL] Failed to send to ${to}: ${result.reason}`);
            }
        });
    }
};
exports.EmailService = EmailService;
exports.EmailService = EmailService = EmailService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], EmailService);
//# sourceMappingURL=email.service.js.map