const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const port = Number(process.env.PORT || 3001);
const businessEmail = (process.env.BUSINESS_EMAIL || '').trim();
const smtpHost = (process.env.SMTP_HOST || '').trim();
const smtpPort = Number(process.env.SMTP_PORT || 587);
const smtpSecure = String(process.env.SMTP_SECURE || 'false').toLowerCase() === 'true';
const smtpUser = (process.env.SMTP_USER || '').trim();
const smtpPass = (process.env.SMTP_PASS || '').trim();
const smtpFrom = (process.env.SMTP_FROM || smtpUser || '').trim();
const maxBomFileSizeMb = Number(process.env.MAX_BOM_FILE_SIZE_MB || 10);
const crmWebhookUrl = (process.env.CRM_WEBHOOK_URL || '').trim();

const isMailConfigured = Boolean(businessEmail && smtpHost && smtpUser && smtpPass);
const isDemoMode = !isMailConfigured;

module.exports = {
  port,
  businessEmail,
  smtp: {
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    user: smtpUser,
    pass: smtpPass,
    from: smtpFrom,
  },
  maxBomFileSizeMb,
  crmWebhookUrl,
  isMailConfigured,
  isDemoMode,
};
