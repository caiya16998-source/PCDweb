import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, FileUp, Info, Send, X } from 'lucide-react';
import type { CurrencyCode } from '../config/currency';
import type { TranslationSchema } from '../locales/types';

interface RfqSectionProps {
  t: TranslationSchema;
  currency: CurrencyCode;
  prefillPartNumber: string;
  prefillBrand: string;
}

interface RfqServerHealth {
  mode: 'demo' | 'live';
  mailConfigured: boolean;
}

const ALLOWED_EXT = ['.xlsx', '.xls', '.csv', '.pdf', '.txt'];
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const RfqSection: React.FC<RfqSectionProps> = ({
  t,
  currency,
  prefillPartNumber,
  prefillBrand,
}) => {
  const [serverMode, setServerMode] = useState<'demo' | 'live'>('demo');

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [country, setCountry] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [partNumber, setPartNumber] = useState('');
  const [quantity, setQuantity] = useState('');
  const [brand, setBrand] = useState('');
  const [targetPrice, setTargetPrice] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState(''); // Honeypot
  const [bomFile, setBomFile] = useState<File | null>(null);

  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    mode: 'demo' | 'live';
    inquiryId: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (prefillPartNumber) {
      setPartNumber(prefillPartNumber);
    }
    if (prefillBrand) {
      setBrand(prefillBrand);
    }
  }, [prefillPartNumber, prefillBrand]);

  useEffect(() => {
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: RfqServerHealth | null) => {
        if (data && data.mode) {
          setServerMode(data.mode);
        }
      })
      .catch(() => {
        setServerMode('demo');
      });
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg('');
    const file = e.target.files?.[0];
    if (!file) {
      setBomFile(null);
      return;
    }

    const lower = file.name.toLowerCase();
    const hasValidExt = ALLOWED_EXT.some((ext) => lower.endsWith(ext));
    if (!hasValidExt) {
      setErrorMsg(t.rfq.errors.invalidFileType);
      e.target.value = '';
      setBomFile(null);
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setErrorMsg(t.rfq.errors.fileTooLarge);
      e.target.value = '';
      setBomFile(null);
      return;
    }

    setBomFile(file);
  };

  const clearFile = () => {
    setBomFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (
      !fullName.trim() ||
      !companyName.trim() ||
      !country.trim() ||
      !businessEmail.trim() ||
      !partNumber.trim() ||
      !quantity.trim()
    ) {
      setErrorMsg(t.rfq.errors.required);
      return;
    }

    if (!EMAIL_REGEX.test(businessEmail.trim())) {
      setErrorMsg(t.rfq.errors.invalidEmail);
      return;
    }

    const formData = new FormData();
    formData.append('fullName', fullName.trim());
    formData.append('companyName', companyName.trim());
    formData.append('country', country.trim());
    formData.append('businessEmail', businessEmail.trim());
    formData.append('partNumber', partNumber.trim());
    formData.append('quantity', quantity.trim());
    formData.append('brand', brand.trim());
    formData.append('targetPrice', targetPrice.trim());
    formData.append('currency', currency);
    formData.append('deliveryDate', deliveryDate.trim());
    formData.append('phone', phone.trim());
    formData.append('notes', notes.trim());
    formData.append('websiteUrl', websiteUrl);
    if (bomFile) {
      formData.append('bomFile', bomFile);
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/rfq', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        setErrorMsg(data.message || t.rfq.errors.submitFailed);
      } else {
        setSubmitResult({
          mode: data.mode === 'live' ? 'live' : 'demo',
          inquiryId: data.inquiryId || 'PCD-LOCAL',
        });
      }
    } catch {
      setErrorMsg(t.rfq.errors.submitFailed);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitResult(null);
    setPartNumber('');
    setQuantity('');
    setBrand('');
    setTargetPrice('');
    setDeliveryDate('');
    setNotes('');
    clearFile();
  };

  return (
    <section id="rfq" className="section section-tint">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{t.rfq.eyebrow}</div>
          <h2 className="section-title">{t.rfq.title}</h2>
          <p className="section-subtitle">{t.rfq.subtitle}</p>
        </div>

        {serverMode === 'demo' && (
          <div className="notice-box notice-amber" style={{ marginBottom: 26 }}>
            <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <span>{t.rfq.demoModeBanner}</span>
          </div>
        )}

        <div className="rfq-layout">
          <aside className="rfq-sidebar">
            <div className="rfq-workflow-card">
              <h3>{t.rfq.workflowTitle}</h3>
              <ul className="rfq-steps">
                {t.rfq.workflowSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>

            <div className="notice-box notice-blue">
              <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <div>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>
                  {t.rfq.currencyHintPrefix} {currency}
                </div>
                <div>{t.rfq.currencyReferenceNote}</div>
              </div>
            </div>
          </aside>

          <div className="rfq-form-card">
            {submitResult ? (
              <div>
                <div
                  className={`notice-box ${submitResult.mode === 'demo' ? 'notice-amber' : ''}`}
                  style={
                    submitResult.mode === 'live'
                      ? {
                          backgroundColor: 'var(--pcd-success-bg)',
                          border: '1px solid var(--pcd-success-border)',
                          color: 'var(--pcd-success-text)',
                        }
                      : undefined
                  }
                >
                  {submitResult.mode === 'demo' ? (
                    <AlertTriangle size={22} style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <CheckCircle2 size={22} style={{ flexShrink: 0, marginTop: 2 }} />
                  )}
                  <div>
                    <h3 style={{ margin: '0 0 6px', fontSize: 17 }}>
                      {submitResult.mode === 'demo' ? t.rfq.successDemoTitle : t.rfq.successLiveTitle}
                    </h3>
                    <p style={{ margin: '0 0 10px' }}>
                      {submitResult.mode === 'demo' ? t.rfq.successDemoBody : t.rfq.successLiveBody}
                    </p>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>
                      {t.rfq.inquiryRefLabel} <span className="part-code">{submitResult.inquiryId}</span>
                    </div>
                  </div>
                </div>
                <button type="button" className="btn btn-primary" style={{ marginTop: 20 }} onClick={resetForm}>
                  {t.rfq.submitAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                  <span style={{ fontSize: 12.5, color: 'var(--pcd-text-muted)', fontWeight: 600 }}>
                    {t.rfq.requiredNote}
                  </span>
                  {serverMode === 'demo' && <span className="badge-demo">DEMO MODE</span>}
                </div>

                {/* Honeypot field for spam bots */}
                <div className="honeypot-field" aria-hidden="true">
                  <label htmlFor="websiteUrl">Website</label>
                  <input
                    id="websiteUrl"
                    name="websiteUrl"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                  />
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label" htmlFor="rfq-fullName">
                      {t.rfq.fields.fullName}
                      <span className="required-star">*</span>
                    </label>
                    <input
                      id="rfq-fullName"
                      type="text"
                      className="form-input"
                      placeholder={t.rfq.placeholders.fullName}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="rfq-companyName">
                      {t.rfq.fields.companyName}
                      <span className="required-star">*</span>
                    </label>
                    <input
                      id="rfq-companyName"
                      type="text"
                      className="form-input"
                      placeholder={t.rfq.placeholders.companyName}
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="rfq-country">
                      {t.rfq.fields.country}
                      <span className="required-star">*</span>
                    </label>
                    <input
                      id="rfq-country"
                      type="text"
                      className="form-input"
                      placeholder={t.rfq.placeholders.country}
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="rfq-email">
                      {t.rfq.fields.businessEmail}
                      <span className="required-star">*</span>
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      className="form-input"
                      placeholder={t.rfq.placeholders.businessEmail}
                      value={businessEmail}
                      onChange={(e) => setBusinessEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="rfq-partNumber">
                      {t.rfq.fields.partNumber}
                      <span className="required-star">*</span>
                    </label>
                    <input
                      id="rfq-partNumber"
                      type="text"
                      className="form-input"
                      placeholder={t.rfq.placeholders.partNumber}
                      value={partNumber}
                      onChange={(e) => setPartNumber(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="rfq-quantity">
                      {t.rfq.fields.quantity}
                      <span className="required-star">*</span>
                    </label>
                    <input
                      id="rfq-quantity"
                      type="text"
                      className="form-input"
                      placeholder={t.rfq.placeholders.quantity}
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="rfq-brand">
                      {t.rfq.fields.brand}
                    </label>
                    <input
                      id="rfq-brand"
                      type="text"
                      className="form-input"
                      placeholder={t.rfq.placeholders.brand}
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="rfq-targetPrice">
                      {t.rfq.fields.targetPrice} ({currency})
                    </label>
                    <input
                      id="rfq-targetPrice"
                      type="text"
                      className="form-input"
                      placeholder={t.rfq.placeholders.targetPrice}
                      value={targetPrice}
                      onChange={(e) => setTargetPrice(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="rfq-deliveryDate">
                      {t.rfq.fields.deliveryDate}
                    </label>
                    <input
                      id="rfq-deliveryDate"
                      type="date"
                      className="form-input"
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="rfq-phone">
                      {t.rfq.fields.phone}
                    </label>
                    <input
                      id="rfq-phone"
                      type="text"
                      className="form-input"
                      placeholder={t.rfq.placeholders.phone}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label className="form-label" htmlFor="rfq-bom">
                      {t.rfq.fields.bomFile}
                    </label>
                    <div className="bom-upload-box">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <FileUp size={18} color="var(--pcd-blue-600)" aria-hidden="true" />
                        <div>
                          <div style={{ fontSize: 13.5, fontWeight: 600 }}>
                            {bomFile ? `${t.rfq.bomSelected} ${bomFile.name}` : t.rfq.bomHint}
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <input
                          ref={fileInputRef}
                          id="rfq-bom"
                          type="file"
                          accept=".xlsx,.xls,.csv,.pdf,.txt"
                          onChange={handleFileChange}
                          style={{ fontSize: 12.5, maxWidth: 220 }}
                        />
                        {bomFile && (
                          <button
                            type="button"
                            className="text-action-btn"
                            onClick={clearFile}
                            style={{ color: '#A8071A' }}
                          >
                            <X size={14} /> {t.rfq.bomClear}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="form-group full-width">
                    <label className="form-label" htmlFor="rfq-notes">
                      {t.rfq.fields.notes}
                    </label>
                    <textarea
                      id="rfq-notes"
                      className="form-textarea"
                      placeholder={t.rfq.placeholders.notes}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="notice-box"
                    style={{
                      marginTop: 16,
                      backgroundColor: 'var(--pcd-error-bg)',
                      border: '1px solid var(--pcd-error-border)',
                      color: 'var(--pcd-error-text)',
                    }}
                  >
                    {errorMsg}
                  </div>
                )}

                <p style={{ margin: '16px 0', fontSize: 12.5, color: 'var(--pcd-text-muted)' }}>
                  {t.rfq.privacyPlaceholder}
                </p>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                  style={{ width: '100%', padding: '13px 24px', fontSize: 15 }}
                >
                  <Send size={16} aria-hidden="true" />
                  <span>{submitting ? t.rfq.submittingButton : t.rfq.submitButton}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
