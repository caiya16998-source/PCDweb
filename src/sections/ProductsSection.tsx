import React, { useState } from 'react';
import {
  Activity,
  AlertCircle,
  BatteryCharging,
  Boxes,
  Cable,
  Cpu,
  Database,
  GitCommitHorizontal,
  Layers,
  Microchip,
  Minus,
  Radar,
  Radio,
  Sliders,
  Waves,
  Zap,
} from 'lucide-react';
import { PRODUCT_CATEGORIES, SAMPLE_PRODUCTS, type ProductCategoryId } from '../data/products';
import type { TranslationSchema } from '../locales/types';

interface ProductsSectionProps {
  t: TranslationSchema;
  onSelectForRfq: (partNumber: string, brand?: string) => void;
}

const ICON_MAP: Record<string, React.FC<{ size?: number }>> = {
  Cpu,
  Microchip,
  Zap,
  Database,
  GitCommitHorizontal,
  Activity,
  Sliders,
  BatteryCharging,
  Layers,
  Minus,
  Waves,
  Cable,
  Radar,
  Radio,
  Boxes,
};

export const ProductsSection: React.FC<ProductsSectionProps> = ({ t, onSelectForRfq }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProductCategoryId>('all');

  const filteredSamples =
    selectedCategory === 'all'
      ? SAMPLE_PRODUCTS
      : SAMPLE_PRODUCTS.filter((item) => item.categoryId === selectedCategory);

  const handleFilterClick = (catId: ProductCategoryId) => {
    setSelectedCategory(catId);
    const showcase = document.getElementById('sample-products-showcase');
    if (showcase) {
      showcase.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <section id="products" className="section section-tint">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">{t.products.eyebrow}</div>
          <h2 className="section-title">{t.products.title}</h2>
          <p className="section-subtitle">{t.products.subtitle}</p>
        </div>

        <div className="categories-grid">
          {PRODUCT_CATEGORIES.map((cat) => {
            const IconComponent = ICON_MAP[cat.iconName] || Cpu;
            const catCopy = t.products.categories[cat.id];
            return (
              <article key={cat.id} className="category-card">
                <div className="category-card-top">
                  <div className="icon-box" aria-hidden="true">
                    <IconComponent size={22} />
                  </div>
                  <div>
                    <h3>{catCopy.name}</h3>
                    <p>{catCopy.desc}</p>
                  </div>
                </div>
                <div className="category-card-actions">
                  <button
                    type="button"
                    className="text-action-btn"
                    onClick={() => handleFilterClick(cat.id)}
                  >
                    {t.products.viewProducts}
                  </button>
                  <button
                    type="button"
                    className="text-action-btn"
                    onClick={() => onSelectForRfq(catCopy.name)}
                  >
                    {t.products.requestQuote} →
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Sample / Demo Product Showcase */}
        <div id="sample-products-showcase" className="demo-showcase">
          <div className="demo-showcase-header">
            <h3>{t.products.demoSectionTitle}</h3>
            <span className="badge-demo">{t.products.demoBadge}</span>
          </div>

          <div className="notice-box notice-amber">
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
            <span>{t.products.demoNotice}</span>
          </div>

          <div className="filter-pills">
            <button
              type="button"
              className={`filter-pill ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              {t.products.allCategories}
            </button>
            {(['microcontrollers', 'power-management-ics', 'mosfets-igbts', 'memory-components', 'capacitors', 'inductors'] as ProductCategoryId[]).map(
              (catId) => (
                <button
                  key={catId}
                  type="button"
                  className={`filter-pill ${selectedCategory === catId ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(catId)}
                >
                  {t.products.categories[catId].name}
                </button>
              )
            )}
          </div>

          <div className="table-scroll">
            <table className="rfq-table">
              <thead>
                <tr>
                  <th>{t.products.tableHeaders.partNumber}</th>
                  <th>{t.products.tableHeaders.name}</th>
                  <th>{t.products.tableHeaders.brand}</th>
                  <th>{t.products.tableHeaders.package}</th>
                  <th>{t.products.tableHeaders.status}</th>
                  <th>{t.products.tableHeaders.action}</th>
                </tr>
              </thead>
              <tbody>
                {filteredSamples.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <span className="part-code">{item.partNumber}</span>
                    </td>
                    <td>{item.productName}</td>
                    <td>{item.brand}</td>
                    <td>{item.packageType}</td>
                    <td>
                      <span className="badge-demo">{t.products.availabilityRfq}</span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-outline"
                        style={{ padding: '6px 12px', fontSize: 12.5 }}
                        onClick={() => onSelectForRfq(item.partNumber, item.brand)}
                      >
                        {t.products.requestQuote}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
