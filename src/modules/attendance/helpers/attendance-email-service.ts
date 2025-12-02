import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import * as sgMail from '@sendgrid/mail';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter: nodemailer.Transporter | null = null;
  private driver: 'smtp' | 'sendgrid' | 'console';
  private sendgridReady = false;

  constructor(private readonly config: ConfigService) {
    this.driver = this.config.get<'smtp' | 'sendgrid' | 'console'>(
      'mail.driver',
      'console',
    );

    if (this.driver === 'smtp') {
      this.transporter = nodemailer.createTransport({
        host: this.config.get<string>('mail.host'),
        port: this.config.get<number>('mail.port'),
        secure: false,
        auth: {
          user: this.config.get<string>('mail.user'),
          pass: this.config.get<string>('mail.pass'),
        },
      });
    }

    if (this.driver === 'sendgrid') {
      const key = this.config.get<string>('mail.sendgridApiKey');
      if (key) {
        sgMail.setApiKey(key);
        this.sendgridReady = true;
      }
    }
  }

  // -------------------------------------------------------------
  // 🎯 SEND EMAIL FOR ATTENDANCE CORRECTION APPROVED/REJECTED
  // -------------------------------------------------------------
  async sendCorrectionStatusUpdate(
    to: string,
    details: {
      correctionId: string;
      status: string | null;
      approverRole: string | null;
      approverName?: string | null;
      employeeName: string;
      requestedClockInTime: string | null;
      requestedClockOutTime: string | null;
      date: string | null;
    },
  ): Promise<void> {
    const from = this.config.get<string>('mail.from');

    // ---- FIX: Null-safe handling ----
    const safeStatus = details.status ?? 'N/A';
    const safeRole = details.approverRole ?? 'N/A';
    const requestedClockInTime = details.requestedClockInTime ?? 'N/A';
    const requestedClockOutTime = details.requestedClockOutTime ?? 'N/A';
    const date = details.date ?? 'N/A';

    const safeApproverName = details.approverName ?? '';

    const subject =
      details.status === 'APPROVED'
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
        <li><strong>Reviewed By:</strong> ${safeRole}${
          safeApproverName ? ' - ' + safeApproverName : ''
        }</li>
      </ul>

      <p>If you have further questions, please contact your HR.</p>
      <p>Best regards,<br/>SogoDesk HRMS</p>
    `;

    // Console Driver
    if (this.driver === 'console') {
      this.logger.log(
        `[MAIL:console] To=${to} Subject="${subject}" Body=${text}`,
      );
      return;
    }

    // SendGrid Driver
    if (this.driver === 'sendgrid') {
      if (!this.sendgridReady) {
        this.logger.error('SendGrid not initialized; cannot send email');
        return;
      }
      await sgMail.send({ to, from, subject, text, html } as any);
      return;
    }

    // SMTP Driver
    if (!this.transporter) {
      this.logger.error('SMTP transporter not initialized; cannot send email');
      return;
    }

    await this.transporter.sendMail({ from, to, subject, text, html });
    this.logger.log(`[MAIL:smtp] To=${to} Subject="${subject}"`);
  }

  //send late arrival notice
 async sendLateArrivalNotice(dto: {
  employeeId?: string;
  employeeName?: string;
  employeeEmail?: string;
  departmentId?: string;
  departmentName?: string;
  lateCount?: number;
}): Promise<void> {
  const { employeeEmail, employeeName, employeeId, departmentId, departmentName, lateCount } = dto;

  if (!employeeEmail) {
    this.logger.error(`Cannot send late arrival notice. Email missing for employee ${employeeName}`);
    return;
  }

  const fromEmail = this.config.get<string>('mail.from') ?? 'no-reply@yourdomain.com';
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
      await sgMail.send({ to: employeeEmail, from: fromEmail, subject, html } as any);
      this.logger.log(`Late arrival notice sent to ${employeeName} (${employeeEmail}) via SendGrid`);
      return;
    }

    if (!this.transporter) {
      this.logger.error('SMTP transporter not initialized; cannot send email');
      return;
    }

    await this.transporter.sendMail({ from: fromEmail, to: employeeEmail, subject, html });
    this.logger.log(`Late arrival notice sent to ${employeeName} (${employeeEmail}) via SMTP`);
  } catch (error) {
    this.logger.error(`Failed to send late arrival notice to ${employeeName}: ${error.message}`);
  }
}


}
