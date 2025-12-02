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
var MailService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nodemailer = __importStar(require("nodemailer"));
const sgMail = __importStar(require("@sendgrid/mail"));
let MailService = MailService_1 = class MailService {
    config;
    logger = new common_1.Logger(MailService_1.name);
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
                secure: false,
                auth: {
                    user: this.config.get('mail.user'),
                    pass: this.config.get('mail.pass'),
                },
            });
        }
        if (this.driver === 'sendgrid') {
            const key = this.config.get('mail.sendgridApiKey');
            if (key) {
                sgMail.setApiKey(key);
                this.sendgridReady = true;
            }
        }
    }
    async sendCorrectionStatusUpdate(to, details) {
        const from = this.config.get('mail.from');
        const safeStatus = details.status ?? 'N/A';
        const safeRole = details.approverRole ?? 'N/A';
        const requestedClockInTime = details.requestedClockInTime ?? 'N/A';
        const requestedClockOutTime = details.requestedClockOutTime ?? 'N/A';
        const date = details.date ?? 'N/A';
        const safeApproverName = details.approverName ?? '';
        const subject = details.status === 'APPROVED'
            ? `Your Attendance Correction Request Has Been Approved`
            : `Your Attendance Correction Request Has Been Rejected`;
        const text = `Dear ${details.employeeName},

Your attendance correction request has been ${safeStatus.toUpperCase()}.

Here are the details:
- Correction ID: ${details.correctionId}
- Date: ${date}
- Requested Clock In Time: ${requestedClockInTime}
- Requested Clock Out Time: ${requestedClockOutTime}
- Reviewed By: ${safeRole}${safeApproverName ? ' - ' + safeApproverName : ''}

If you have any questions, please contact the HR team.

Best regards,
SogoDesk HRMS`;
        const html = `
      <p>Dear ${details.employeeName},</p>

      <p>Your attendance correction request has been 
      <strong style="color:${details.status === 'APPROVED' ? 'green' : 'red'};">
        ${safeStatus.toUpperCase()}
      </strong>.</p>

      <p><strong>Correction Details:</strong></p>
      <ul>
        <li><strong>Correction ID:</strong> ${details.correctionId}</li>
        <li><strong>Date:</strong> ${date}</li>
        <li><strong>Requested Clock In Time:</strong> ${requestedClockInTime}</li>
        <li><strong>Requested Clock Out Time:</strong> ${requestedClockOutTime}</li>
        <li><strong>Reviewed By:</strong> ${safeRole}${safeApproverName ? ' - ' + safeApproverName : ''}</li>
      </ul>

      <p>If you have further questions, please contact your HR.</p>
      <p>Best regards,<br/>SogoDesk HRMS</p>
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
    async sendLateArrivalNotice(dto) {
        const { employeeEmail, employeeName, employeeId, departmentId, departmentName, lateCount } = dto;
        if (!employeeEmail) {
            this.logger.error(`Cannot send late arrival notice. Email missing for employee ${employeeName}`);
            return;
        }
        const fromEmail = this.config.get('mail.from') ?? 'no-reply@yourdomain.com';
        const subject = `Late Arrival Notice - ${employeeName ?? ''}`;
        const html = `
    <div style="font-family: Arial, sans-serif;">
      <h3>Late Arrival Notice</h3>

      <p>Dear <strong>${employeeName ?? 'Employee'}</strong>,</p>

      <p>
        This is an official notice from the HR Department regarding your repeated late arrivals. Our attendance system has recorded 
        <strong>${lateCount ?? 0}</strong> late marks for you this month.
      </p>

      <p>
        <strong>Employee Code:</strong> ${employeeId ?? '-'} <br>
        <strong>Department:</strong> ${departmentName ?? '-'}
      </p>

      <p>
        Please ensure punctuality going forward, as repeated late entries may affect your appraisal and overall performance evaluation.
      </p>

      <p>
        Regards,<br>
        <strong>HR Department</strong>
      </p>
    </div>
  `;
        try {
            if (this.driver === 'console') {
                this.logger.log(`[MAIL:console] To=${employeeEmail} Subject="${subject}" Body=${html}`);
                return;
            }
            if (this.driver === 'sendgrid') {
                if (!this.sendgridReady) {
                    this.logger.error('SendGrid not initialized; cannot send email');
                    return;
                }
                await sgMail.send({ to: employeeEmail, from: fromEmail, subject, html });
                this.logger.log(`Late arrival notice sent to ${employeeName} (${employeeEmail}) via SendGrid`);
                return;
            }
            if (!this.transporter) {
                this.logger.error('SMTP transporter not initialized; cannot send email');
                return;
            }
            await this.transporter.sendMail({ from: fromEmail, to: employeeEmail, subject, html });
            this.logger.log(`Late arrival notice sent to ${employeeName} (${employeeEmail}) via SMTP`);
        }
        catch (error) {
            this.logger.error(`Failed to send late arrival notice to ${employeeName}: ${error.message}`);
        }
    }
};
exports.MailService = MailService;
exports.MailService = MailService = MailService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], MailService);
//# sourceMappingURL=attendance-email-service.js.map