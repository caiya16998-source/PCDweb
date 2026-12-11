import React from 'react';
import { Info } from 'lucide-react';
import { BRAND_DIRECTORY } from '../data/brands';
import type { TranslationSchema } from '../locales/types';

interface BrandsSectionProps {
  t: TranslationSchema;
  onSelectBrandForRfq: (brand: string) => void;
}

export const BrandsSection: React.FC<BrandsSectionProps> = ({ t, onSelectBrandForRfq }) => {
  return (
    <section id="brands" className="section section-white">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{t.brands.eyebrow}</div>
          <h2 className="section-title">{t.brands.title}</h2>
          <p className="section-subtitle">{t.brands.subtitle}</p>
        </div>

        <div className="notice-box notice-blue">
          <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
          <span>{t.brands.complianceNote}</span>
        </div>

        <div className="brands-grid">
          {BRAND_DIRECTORY.map((brand) => (
            <article key={brand.id} className="brand-card">
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--pcd-blue-600)' }}>
                    {t.brands.independentLabel}
                  </span>
                  {brand.isSample && <span className="badge-demo">{t.brands.sampleBadge}</span>}
                </div>
                <h3>{brand.name}</h3>
                <p>{brand.focusArea}</p>
              </div>
              <button
                type="button"
                className="text-action-btn"
                onClick={() => onSelectBrandForRfq(brand.name)}
              >
                {t.brands.inquireBrand} →
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
