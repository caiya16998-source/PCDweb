import React from 'react';
import type { TranslationSchema } from '../locales/types';

interface NewsSectionProps {
  t: TranslationSchema;
}

export const NewsSection: React.FC<NewsSectionProps> = ({ t }) => {
  return (
    <section id="news" className="section section-white">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{t.news.eyebrow}</div>
          <h2 className="section-title">{t.news.title}</h2>
          <p className="section-subtitle">{t.news.subtitle}</p>
        </div>

        <div className="news-grid">
          {t.news.items.map((article) => (
            <article key={article.title} className="news-card">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--pcd-blue-600)' }}>
                    {article.category}
                  </span>
                  <span className="badge-demo">{t.news.demoBadge}</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.summary}</p>
              </div>
              <div style={{ paddingTop: 12, borderTop: '1px solid var(--pcd-border)', fontSize: 12, color: 'var(--pcd-text-muted)' }}>
                {t.news.readNote}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
