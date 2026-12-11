const nodemailer = require('nodemailer');
const config = require('../config/env');

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function buildInquiryEmailHtml(inquiry) {
  const rows = [
    ['Inquiry ID', inquiry.inquiryId],
    ['Full Name', inquiry.fullName],
    ['Company Name', inquiry.companyName],
    ['Country / Region', inquiry.country],
    ['Business Email', inquiry.businessEmail],
    ['Part Number / Model', inquiry.partNumber],
    ['Quantity', inquiry.quantity],
    ['Brand', inquiry.brand || 'Not specified'],
    ['Target Price', inquiry.targetPrice ? `${inquiry.targetPrice} (${inquiry.currency || 'USD'})` : 'Not specified'],
    ['Required Delivery Date', inquiry.deliveryDate || 'Not specified'],
    ['Phone / WhatsApp', inquiry.phone || 'Not specified'],
    ['Additional Requirements', inquiry.notes || 'None'],
    ['BOM Attachment', inquiry.bomFileName || 'None'],
    ['Submitted At (UTC)', inquiry.receivedAt],
  ];

  const tableRows = rows
    .map(
      ([label, value]) =>
        `<tr>
          <td style="padding:10px 14px;border:1px solid #d9e2ec;background:#f5f8fc;font-weight:600;color:#0b1f3a;width:220px;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border:1px solid #d9e2ec;color:#172b45;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join('');

  return `
    <div style="font-family:Inter,Arial,sans-serif;max-width:680px;margin:0 auto;color:#172b45;">
      <div style="background:#0b1f3a;color:#ffffff;padding:20px 24px;border-radius:8px 8px 0 0;">
        <h2 style="margin:0;font-size:18px;">New B2B Component RFQ — PCD</h2>
        <p style="margin:6px 0 0;font-size:13px;color:#8fb8e8;">Shenzhen Puchengda Electronics Co., Ltd.</p>
      </div>
      <div style="padding:20px 24px;border:1px solid #d9e2ec;border-top:none;border-radius:0 0 8px 8px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${tableRows}
        </table>
      </div>
    </div>
  `;
}

async function sendInquiryNotification(inquiry, file) {
  if (config.isDemoMode) {
    return {
      success: true,
      mode: 'demo',
      deliveredToMailbox: false,
      message: 'DEMO MODE — Inquiry is not yet delivered to the business mailbox.',
      inquiryId: inquiry.inquiryId,
      receivedAt: inquiry.receivedAt,
    };
  }

  const transporter = nodemailer.createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    secure: config.smtp.secure,
    auth: {
      user: config.smtp.user,
      pass: config.smtp.pass,
    },
  });

  const attachments = file
    ? [
        {
          filename: file.originalname,
          content: file.buffer,
          contentType: file.mimetype,
        },
      ]
    : [];

  const info = await transporter.sendMail({
    from: config.smtp.from,
    to: config.businessEmail,
    replyTo: inquiry.businessEmail,
    subject: `[PCD RFQ ${inquiry.inquiryId}] ${inquiry.partNumber} (${inquiry.quantity}) - ${inquiry.companyName}`,
    html: buildInquiryEmailHtml(inquiry),
    attachments,
  });

  // Optional CRM webhook forwarding hook
  if (config.crmWebhookUrl) {
    try {
      await fetch(config.crmWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(inquiry),
      });
    } catch (crmErr) {
      console.warn('[CRM Webhook] Non-blocking forwarding error:', crmErr.message);
    }
  }

  return {
    success: true,
    mode: 'live',
    deliveredToMailbox: true,
    messageId: info.messageId,
    inquiryId: inquiry.inquiryId,
    receivedAt: inquiry.receivedAt,
  };
}

module.exports = {
  sendInquiryNotification,
};
