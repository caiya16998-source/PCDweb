export interface CompanyContactConfig {
  businessEmail: string;
  phone: string;
  whatsapp: string;
  companyAddress: string;
  wechat: string;
}

export interface CompanyConfig {
  brandName: string;
  englishName: string;
  chineseName: string;
  positioning: string;
  referenceStoreUrl: string;
  contact: CompanyContactConfig;
  social: {
    linkedin: string;
    x: string;
    youtube: string;
  };
  copyrightYear: number;
}

/**
 * Central company configuration.
 * Unconfirmed contact details are intentionally left blank ("") so no unverified
 * or fabricated contact information is displayed on the live site.
 */
export const COMPANY_CONFIG: CompanyConfig = {
  brandName: 'PCD',
  englishName: 'Shenzhen Puchengda Electronics Co., Ltd.',
  chineseName: '深圳市普诚达电子有限公司',
  positioning: 'Global Electronic Components Sourcing & Supply',
  referenceStoreUrl: 'https://pcddz.114ic.com/',
  contact: {
    businessEmail: '', // Pending confirmation
    phone: '', // Pending confirmation
    whatsapp: '', // Pending confirmation
    companyAddress: '', // Pending confirmation (Shenzhen, China)
    wechat: '', // Pending confirmation
  },
  social: {
    linkedin: '',
    x: '',
    youtube: '',
  },
  copyrightYear: 2026,
};
