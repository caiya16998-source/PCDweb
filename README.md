# PCD — Global Electronic Components Sourcing & Supply Platform

Official B2B RFQ & cross-border electronic components trading website for **Shenzhen Puchengda Electronics Co., Ltd. (深圳市普诚达电子有限公司 / Brand: PCD)**.

## Tech Stack
- **Frontend:** React 19, TypeScript, Vite, Lucide Icons, modular CSS (`src/styles/variables.css`, `src/styles/global.css`)
- **Backend:** Node.js, Express 5, Multer (BOM file upload validation), Nodemailer (SMTP email dispatch + DEMO MODE)
- **Internationalization:** 5 languages (`en`, `zh-CN`, `ja`, `ko`, `id`) + 6 reference currencies (`USD`, `EUR`, `JPY`, `KRW`, `IDR`, `SGD`)

---

## 1. Local Development & Running

```bash
# 1. Install dependencies
npm install

# 2. Optional: create .env from template (leave empty to test in DEMO MODE)
cp .env.example .env

# 3. Start both backend API (port 3001) and Vite frontend (port 5173)
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build & Single-Server Start
```bash
npm run build
npm start
```
In production mode (`npm start`), Express serves the built `dist/` frontend and `/api/rfq` on port `3001` (or `PORT` from `.env`).

---

## 2. Enabling Real Business Mailbox Delivery (Disabling DEMO MODE)

By default, when `BUSINESS_EMAIL` or `SMTP_*` variables are not set, the backend runs in **DEMO MODE** and explicitly informs users:
> `DEMO MODE — Inquiry is not yet delivered to the business mailbox.`

To enable live email notifications:
1. Copy `.env.example` to `.env`.
2. Fill in your confirmed business mailbox and SMTP credentials:
   ```env
   PORT=3001
   BUSINESS_EMAIL=sales@yourdomain.com
   SMTP_HOST=smtp.yourmailprovider.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=noreply@yourdomain.com
   SMTP_PASS=your_app_password_or_smtp_key
   SMTP_FROM="PCD RFQ <noreply@yourdomain.com>"
   MAX_BOM_FILE_SIZE_MB=10
   CRM_WEBHOOK_URL=
   ```
3. Restart the server (`npm run dev` or `npm start`). Credentials are read server-side only and are never exposed to frontend code.

---

## 3. Replacing Company Information & Contacts

Edit `src/config/company.ts`:
- Update `contact.businessEmail`, `contact.phone`, `contact.whatsapp`, `contact.companyAddress`, and `contact.wechat` with confirmed company details.
- Update `social.linkedin`, `social.x`, and `social.youtube` once official accounts are active.

---

## 4. Replacing Logo, Photos & Video Assets

All visual assets are decoupled from UI components via `src/config/assets.ts` and stored under `public/assets/`:
- **Logo:** Replace `public/assets/logo/pcd-logo.svg`, `pcd-logo-dark.svg`, and `favicon.svg` with your final trademark files.
- **Hero Visual:** Replace `public/assets/hero/hero-semiconductor.jpg` (or set `ASSETS.hero.videoUrl` for a compressed 16:9 MP4).
- **Applications & Quality Photos:** Replace files inside `public/assets/applications/`, `public/assets/products/`, and `public/assets/company/`.

---

## 5. Updating Brands & Product Catalog

- **Brands (`src/data/brands.ts`):** Add or remove confirmed brands in `BRAND_DIRECTORY`. Set `isSample: false` once verified against your official catalog. Keep `supplyType: 'independent-distribution'` unless official authorization agreements exist.
- **Sample Products (`src/data/products.ts`):** Replace `SAMPLE_PRODUCTS` or connect to a backend product database/API when ready.
- **Translations (`src/locales/*.ts`):** Update `en.ts`, `zh.ts`, `ja.ts`, `ko.ts`, and `id.ts` independently, or add new Southeast Asian language files in `src/locales/index.ts`.
