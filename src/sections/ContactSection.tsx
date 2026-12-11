import React from 'react';
import { Building2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/company';
import type { TranslationSchema } from '../locales/types';

interface ContactSectionProps {
  t: TranslationSchema;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ t }) => {
  const { contact } = COMPANY_CONFIG;

  const contactRows = [
    { icon: Mail, label: t.contact.labels.email, value: contact.businessEmail },
    { icon: Phone, label: t.contact.labels.phone, value: contact.phone },
    { icon: MessageCircle, label: t.contact.labels.whatsapp, value: contact.whatsapp },
    { icon: MapPin, label: t.contact.labels.address, value: contact.companyAddress },
    { icon: MessageCircle, label: t.contact.labels.wechat, value: contact.wechat },
  ];

  return (
    <section id="contact" className="section section-white">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{t.contact.eyebrow}</div>
          <h2 className="section-title">{t.contact.title}</h2>
          <p className="section-subtitle">{t.contact.subtitle}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Building2 size={20} color="var(--pcd-blue-600)" aria-hidden="true" />
              <h3 style={{ margin: 0, fontSize: 18, color: 'var(--pcd-navy-900)' }}>
                {t.contact.companyTitle}
              </h3>
            </div>
            <p style={{ margin: '6px 0 0', fontSize: 13.5, color: 'var(--pcd-text-muted)' }}>
              {COMPANY_CONFIG.chineseName} · {COMPANY_CONFIG.positioning}
            </p>

            <div className="contact-rows">
              {contactRows.map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.label} className="contact-row">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600, color: 'var(--pcd-navy-900)' }}>
                      <Icon size={15} color="var(--pcd-blue-600)" aria-hidden="true" />
                      {row.label}
                    </span>
                    <span style={{ color: row.value ? 'var(--pcd-text)' : 'var(--pcd-text-muted)', fontStyle: row.value ? 'normal' : 'italic' }}>
                      {row.value || t.contact.pendingField}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="contact-card">
            <h3 style={{ margin: 0, fontSize: 18, color: 'var(--pcd-navy-900)' }}>
              {t.contact.targetAudiencesTitle}
            </h3>
            <div className="audience-tags">
              {t.contact.targetAudiences.map((aud) => (
                <span key={aud} className="audience-tag">
                  {aud}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
