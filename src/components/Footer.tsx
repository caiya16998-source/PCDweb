import React, { useState } from 'react';
import { ASSETS } from '../config/assets';
import { COMPANY_CONFIG } from '../config/company';
import type { TranslationSchema } from '../locales/types';

interface FooterProps {
  t: TranslationSchema;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  const [showPrivacy, setShowPrivacy] = useState(false);

  const productLinks = [
    t.products.categories['integrated-circuits'].name,
    t.products.categories.microcontrollers.name,
    t.products.categories['power-management-ics'].name,
    t.products.categories['mosfets-igbts'].name,
    t.products.categories.capacitors.name,
  ];

  const appLinks = t.applications.items.slice(0, 5);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <img
              src={ASSETS.logo.lightText}
              alt="PCD Global Electronic Components"
              style={{ height: 36, width: 'auto', marginBottom: 14 }}
            />
            <p style={{ margin: '0 0 12px', fontSize: 13.5, lineHeight: 1.6, color: '#B6CCE4' }}>
              {t.footer.description}
            </p>
            <div style={{ fontSize: 12.5, color: '#8FB8E8' }}>
              {COMPANY_CONFIG.englishName} ({COMPANY_CONFIG.chineseName})
            </div>
          </div>

          <div>
            <h4 className="footer-heading">{t.footer.productsHeading}</h4>
            <ul className="footer-links">
              {productLinks.map((name) => (
                <li key={name}>
                  <a href="#products">{name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">{t.footer.applicationsHeading}</h4>
            <ul className="footer-links">
              {appLinks.map((item) => (
                <li key={item.id}>
                  <a href="#applications">{item.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">{t.footer.contactHeading}</h4>
            <ul className="footer-links">
              <li>
                <a href="#rfq">{t.nav.requestQuote}</a>
              </li>
              <li>
                <a href="#contact">{t.nav.contact}</a>
              </li>
              <li style={{ paddingTop: 8 }}>
                <strong style={{ color: '#ffffff', display: 'block', marginBottom: 4 }}>
                  {t.footer.socialHeading}
                </strong>
                <span style={{ color: '#8FB8E8', fontSize: 12.5 }}>{t.footer.socialPlaceholder}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t.footer.copyright}</span>
          <button
            type="button"
            className="footer-link-btn"
            onClick={() => setShowPrivacy(true)}
            style={{
              background: 'none',
              border: 'none',
              color: '#8FB8E8',
              cursor: 'pointer',
              fontSize: 13,
              padding: 0,
            }}
          >
            {t.footer.privacyPolicy}
          </button>
        </div>
      </div>

      {showPrivacy && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={t.footer.privacyModalTitle}>
          <div className="modal-card">
            <h3 style={{ margin: '0 0 12px', color: 'var(--pcd-navy-900)' }}>
              {t.footer.privacyModalTitle}
            </h3>
            <p style={{ margin: '0 0 20px', fontSize: 14, lineHeight: 1.65, color: 'var(--pcd-text)' }}>
              {t.footer.privacyModalBody}
            </p>
            <button type="button" className="btn btn-primary" onClick={() => setShowPrivacy(false)}>
              {t.footer.closeModal}
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};
