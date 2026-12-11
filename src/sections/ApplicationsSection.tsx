import React from 'react';
import { ASSETS } from '../config/assets';
import type { TranslationSchema } from '../locales/types';

interface ApplicationsSectionProps {
  t: TranslationSchema;
}

const APP_IMAGE_MAP: Record<string, string> = {
  'industrial-automation': ASSETS.applications.industrialAutomation,
  'automotive-electronics': ASSETS.applications.automotiveElectronics,
  'consumer-electronics': ASSETS.applications.consumerElectronics,
  telecommunications: ASSETS.applications.telecommunications,
  'medical-electronics': ASSETS.applications.medicalElectronics,
  'smart-devices': ASSETS.applications.smartDevices,
  'power-electronics': ASSETS.applications.powerElectronics,
  'iot-embedded': ASSETS.applications.iotEmbedded,
};

export const ApplicationsSection: React.FC<ApplicationsSectionProps> = ({ t }) => {
  return (
    <section id="applications" className="section section-tint">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{t.applications.eyebrow}</div>
          <h2 className="section-title">{t.applications.title}</h2>
          <p className="section-subtitle">{t.applications.subtitle}</p>
        </div>

        <div className="applications-grid">
          {t.applications.items.map((item) => (
            <article key={item.id} className="app-card">
              <div className="app-card-img">
                <img
                  src={APP_IMAGE_MAP[item.id] || ASSETS.products.overview}
                  alt={item.title}
                  loading="lazy"
                />
              </div>
              <div className="app-card-body">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <div className="app-components-tag">
                  <strong>{t.applications.relatedComponentsLabel}:</strong> {item.components}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
