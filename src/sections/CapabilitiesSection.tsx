import React from 'react';
import { Briefcase, Cpu, FileSpreadsheet, Globe, Layers, RefreshCw } from 'lucide-react';
import type { TranslationSchema } from '../locales/types';

interface CapabilitiesSectionProps {
  t: TranslationSchema;
}

const CAP_ICONS = [Layers, Briefcase, FileSpreadsheet, RefreshCw, Cpu, Globe];

export const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({ t }) => {
  return (
    <section id="capabilities" className="section section-dark">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{t.capabilities.eyebrow}</div>
          <h2 className="section-title">{t.capabilities.title}</h2>
          <p className="section-subtitle">{t.capabilities.subtitle}</p>
        </div>

        <div className="capabilities-grid">
          {t.capabilities.items.map((item, idx) => {
            const Icon = CAP_ICONS[idx % CAP_ICONS.length];
            return (
              <article key={item.title} className="capability-card">
                <div
                  className="icon-box"
                  style={{ backgroundColor: 'rgba(54, 169, 255, 0.16)', color: '#36A9FF' }}
                  aria-hidden="true"
                >
                  <Icon size={22} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            );
          })}
        </div>

        <p style={{ marginTop: 28, fontSize: 13, color: '#8FB8E8' }}>{t.capabilities.configurableNote}</p>
      </div>
    </section>
  );
};
