import React from 'react';
import { CheckCircle2, FolderOpen } from 'lucide-react';
import { ASSETS } from '../config/assets';
import type { TranslationSchema } from '../locales/types';

interface QualitySectionProps {
  t: TranslationSchema;
}

export const QualitySection: React.FC<QualitySectionProps> = ({ t }) => {
  return (
    <section id="quality" className="section section-tint">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{t.quality.eyebrow}</div>
          <h2 className="section-title">{t.quality.title}</h2>
          <p className="section-subtitle">{t.quality.subtitle}</p>
        </div>

        <div className="quality-layout">
          <div className="quality-visual">
            <div className="quality-img-wrap">
              <img
                src={ASSETS.company.qualitySupply}
                alt="ESD-safe component packaging and quality verification"
                loading="lazy"
              />
            </div>

            <div className="quality-slot">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 6 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14, color: 'var(--pcd-navy-900)' }}>
                  <FolderOpen size={16} color="var(--pcd-blue-600)" aria-hidden="true" />
                  <span>{t.quality.documentationSlotTitle}</span>
                </div>
                <span className="badge-demo">{t.quality.documentationSlotStatus}</span>
              </div>
              <p style={{ margin: 0, fontSize: 13, color: 'var(--pcd-text-muted)' }}>
                {t.quality.documentationSlotDesc}
              </p>
            </div>
          </div>

          <div className="quality-list">
            {t.quality.items.map((item) => (
              <article key={item.title} className="quality-item">
                <CheckCircle2
                  size={20}
                  color="var(--pcd-blue-600)"
                  style={{ flexShrink: 0, marginTop: 2 }}
                  aria-hidden="true"
                />
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
