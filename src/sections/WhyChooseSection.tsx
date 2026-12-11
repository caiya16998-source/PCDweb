import React from 'react';
import { Compass, Globe, Headphones, PackageCheck } from 'lucide-react';
import type { TranslationSchema } from '../locales/types';

interface WhyChooseSectionProps {
  t: TranslationSchema;
}

const PILLAR_ICONS = [PackageCheck, Compass, Headphones, Globe];

export const WhyChooseSection: React.FC<WhyChooseSectionProps> = ({ t }) => {
  return (
    <section id="about" className="section section-white">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{t.whyChoose.eyebrow}</div>
          <h2 className="section-title">{t.whyChoose.title}</h2>
          <p className="section-subtitle">{t.whyChoose.intro}</p>
        </div>

        <div className="why-layout">
          <div className="company-profile-card">
            <span
              style={{
                display: 'inline-block',
                fontSize: 12,
                fontWeight: 700,
                color: 'var(--pcd-blue-600)',
                marginBottom: 8,
              }}
            >
              {t.whyChoose.headline}
            </span>
            <h3>{t.whyChoose.companyProfileTitle}</h3>
            <p>{t.whyChoose.companyProfileBody}</p>
          </div>

          <div className="pillars-grid">
            {t.whyChoose.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <article key={pillar.title} className="pillar-card">
                  <div className="icon-box" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h4>{pillar.title}</h4>
                  <p>{pillar.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
