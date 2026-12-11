import React, { useState } from 'react';
import { Globe, Coins, Menu, X } from 'lucide-react';
import { ASSETS } from '../config/assets';
import { CURRENCIES, type CurrencyCode } from '../config/currency';
import { LANGUAGE_OPTIONS } from '../locales';
import type { LanguageCode, TranslationSchema } from '../locales/types';

interface NavbarProps {
  t: TranslationSchema;
  lang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
  currency: CurrencyCode;
  onChangeCurrency: (currency: CurrencyCode) => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  t,
  lang,
  onChangeLang,
  currency,
  onChangeCurrency,
  activeSection,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'products', label: t.nav.products },
    { id: 'brands', label: t.nav.brands },
    { id: 'applications', label: t.nav.applications },
    { id: 'capabilities', label: t.nav.capabilities },
    { id: 'about', label: t.nav.about },
    { id: 'news', label: t.nav.news },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#home" className="logo-link" aria-label="PCD Home">
            <img src={ASSETS.logo.lightText} alt="PCD Global Electronic Components" className="logo-img" />
          </a>

          <nav className="desktop-nav" aria-label="Main Navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <label className="selector-group" title={t.nav.currencyLabel}>
              <Coins size={14} aria-hidden="true" />
              <select
                className="selector-select"
                aria-label={t.nav.currencyLabel}
                value={currency}
                onChange={(e) => onChangeCurrency(e.target.value as CurrencyCode)}
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code}
                  </option>
                ))}
              </select>
            </label>

            <label className="selector-group" title={t.nav.languageLabel}>
              <Globe size={14} aria-hidden="true" />
              <select
                className="selector-select"
                aria-label={t.nav.languageLabel}
                value={lang}
                onChange={(e) => onChangeLang(e.target.value as LanguageCode)}
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <a href="#rfq" className="btn btn-primary header-cta-desktop">
              {t.nav.requestQuote}
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle Menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <nav className="mobile-nav-list">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="mobile-nav-link"
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mobile-controls">
            <label className="selector-group">
              <Globe size={14} />
              <select
                className="selector-select"
                style={{ width: '100%' }}
                aria-label={t.nav.languageLabel}
                value={lang}
                onChange={(e) => onChangeLang(e.target.value as LanguageCode)}
              >
                {LANGUAGE_OPTIONS.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="selector-group">
              <Coins size={14} />
              <select
                className="selector-select"
                style={{ width: '100%' }}
                aria-label={t.nav.currencyLabel}
                value={currency}
                onChange={(e) => onChangeCurrency(e.target.value as CurrencyCode)}
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} ({c.symbol})
                  </option>
                ))}
              </select>
            </label>
          </div>

          <a href="#rfq" className="btn btn-primary" style={{ width: '100%' }} onClick={handleNavClick}>
            {t.nav.requestQuote}
          </a>
        </div>
      )}
    </>
  );
};
