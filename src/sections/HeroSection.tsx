import React from 'react';
import { ArrowRight, Globe2 } from 'lucide-react';
import { ASSETS } from '../config/assets';
import type { TranslationSchema } from '../locales/types';

interface HeroSectionProps {
  t: TranslationSchema;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ t }) => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-media" aria-hidden="true">
        <img src={ASSETS.hero.mainImage} alt="Semiconductor wafer and precision integrated circuit" />
      </div>
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="hero-content">
          <div className="hero-badge">
            <Globe2 size={14} aria-hidden="true" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="hero-title">
            {t.hero.titleLine1} <span className="hero-title-accent">{t.hero.titleLine2}</span>
          </h1>

          <p className="hero-subtitle">{t.hero.subtitle}</p>
          <p className="hero-description">{t.hero.description}</p>

          <div className="hero-cta-row">
            <a href="#products" className="btn btn-primary">
              <span>{t.hero.ctaExplore}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a href="#rfq" className="btn btn-secondary-dark">
              <span>{t.hero.ctaInquiry}</span>
            </a>
          </div>

          <div className="hero-markets">
            <span className="hero-markets-label">{t.hero.marketsLabel}:</span>
            {t.hero.markets.map((market) => (
              <span key={market} className="market-pill">
                {market}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-highlights">
          {t.hero.highlightCards.map((card) => (
            <div key={card.title} className="hero-highlight-card">
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
