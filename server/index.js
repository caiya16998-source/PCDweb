const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const crypto = require('crypto');
const fs = require('fs');
const config = require('./config/env');
const { sendInquiryNotification } = require('./email/mailer');

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

const ALLOWED_EXTENSIONS = new Set(['.xlsx', '.xls', '.csv', '.pdf', '.txt']);
const MAX_FILE_BYTES = config.maxBomFileSizeMb * 1024 * 1024;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_BYTES,
    files: 1,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return cb(new Error('INVALID_FILE_TYPE'));
    }
    cb(null, true);
  },
});

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    mode: config.isDemoMode ? 'demo' : 'live',
    mailConfigured: config.isMailConfigured,
    maxBomFileSizeMb: config.maxBomFileSizeMb,
    allowedBomExtensions: Array.from(ALLOWED_EXTENSIONS),
  });
});

app.post('/api/rfq', (req, res) => {
  upload.single('bomFile')(req, res, async (uploadErr) => {
    if (uploadErr) {
      if (uploadErr.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          success: false,
          code: 'FILE_TOO_LARGE',
          message: `BOM file exceeds the ${config.maxBomFileSizeMb}MB limit.`,
        });
      }
      if (uploadErr.message === 'INVALID_FILE_TYPE') {
        return res.status(400).json({
          success: false,
          code: 'INVALID_FILE_TYPE',
          message: 'Unsupported BOM file type. Allowed formats: .xlsx, .xls, .csv, .pdf, .txt.',
        });
      }
      return res.status(400).json({
        success: false,
        code: 'UPLOAD_ERROR',
        message: 'Failed to process uploaded BOM file.',
      });
    }

    const body = req.body || {};

    // Honeypot anti-spam trap: bots often fill hidden fields
    if (body.websiteUrl && String(body.websiteUrl).trim().length > 0) {
      return res.status(400).json({
        success: false,
        code: 'SPAM_DETECTED',
        message: 'Inquiry rejected by anti-spam protection.',
      });
    }

    const fullName = String(body.fullName || '').trim();
    const companyName = String(body.companyName || '').trim();
    const country = String(body.country || '').trim();
    const businessEmail = String(body.businessEmail || '').trim();
    const partNumber = String(body.partNumber || '').trim();
    const quantity = String(body.quantity || '').trim();

    if (!fullName || !companyName || !country || !businessEmail || !partNumber || !quantity) {
      return res.status(400).json({
        success: false,
        code: 'MISSING_REQUIRED_FIELDS',
        message: 'Please complete all required inquiry fields.',
      });
    }

    if (!EMAIL_REGEX.test(businessEmail)) {
      return res.status(400).json({
        success: false,
        code: 'INVALID_EMAIL',
        message: 'Please provide a valid business email address.',
      });
    }

    const inquiry = {
      inquiryId: `PCD-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      fullName,
      companyName,
      country,
      businessEmail,
      partNumber,
      quantity,
      brand: String(body.brand || '').trim(),
      targetPrice: String(body.targetPrice || '').trim(),
      currency: String(body.currency || 'USD').trim(),
      deliveryDate: String(body.deliveryDate || '').trim(),
      phone: String(body.phone || '').trim(),
      notes: String(body.notes || '').trim(),
      bomFileName: req.file ? req.file.originalname : '',
      receivedAt: new Date().toISOString(),
    };

    try {
      const result = await sendInquiryNotification(inquiry, req.file);
      return res.status(200).json(result);
    } catch (err) {
      console.error('[RFQ Error]', err);
      return res.status(500).json({
        success: false,
        code: 'MAIL_SEND_FAILED',
        message: 'Failed to dispatch inquiry email. Please verify SMTP server configuration.',
      });
    }
  });
});

// Serve built frontend in production
const distPath = path.resolve(process.cwd(), 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(config.port, '0.0.0.0', () => {
  console.log(
    `[PCD Server] Running on http://localhost:${config.port} | Mode: ${
      config.isDemoMode ? 'DEMO MODE (BUSINESS_EMAIL not configured)' : 'LIVE MAIL MODE'
    }`
  );
});
