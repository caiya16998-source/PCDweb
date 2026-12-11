import type { ProductCategoryId } from '../data/products';

export type LanguageCode = 'en' | 'zh-CN' | 'ja' | 'ko' | 'id';

export interface TranslationSchema {
  langName: string;
  nav: {
    home: string;
    products: string;
    brands: string;
    applications: string;
    capabilities: string;
    about: string;
    news: string;
    contact: string;
    requestQuote: string;
    languageLabel: string;
    currencyLabel: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    description: string;
    ctaExplore: string;
    ctaInquiry: string;
    marketsLabel: string;
    markets: string[];
    highlightCards: {
      title: string;
      desc: string;
    }[];
  };
  products: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allCategories: string;
    viewProducts: string;
    requestQuote: string;
    categories: Record<ProductCategoryId, { name: string; desc: string }>;
    demoSectionTitle: string;
    demoNotice: string;
    demoBadge: string;
    tableHeaders: {
      partNumber: string;
      name: string;
      brand: string;
      package: string;
      status: string;
      action: string;
    };
    availabilityRfq: string;
  };
  brands: {
    eyebrow: string;
    title: string;
    subtitle: string;
    complianceNote: string;
    sampleBadge: string;
    independentLabel: string;
    inquireBrand: string;
  };
  applications: {
    eyebrow: string;
    title: string;
    subtitle: string;
    relatedComponentsLabel: string;
    items: {
      id: string;
      title: string;
      desc: string;
      components: string;
    }[];
  };
  capabilities: {
    eyebrow: string;
    title: string;
    subtitle: string;
    configurableNote: string;
    items: {
      title: string;
      desc: string;
    }[];
  };
  whyChoose: {
    eyebrow: string;
    title: string;
    headline: string;
    intro: string;
    companyProfileTitle: string;
    companyProfileBody: string;
    pillars: {
      title: string;
      desc: string;
    }[];
  };
  quality: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      title: string;
      desc: string;
    }[];
    documentationSlotTitle: string;
    documentationSlotDesc: string;
    documentationSlotStatus: string;
  };
  news: {
    eyebrow: string;
    title: string;
    subtitle: string;
    demoBadge: string;
    readNote: string;
    items: {
      category: string;
      title: string;
      summary: string;
    }[];
  };
  rfq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    demoModeBanner: string;
    workflowTitle: string;
    workflowSteps: string[];
    currencyHintPrefix: string;
    currencyReferenceNote: string;
    requiredNote: string;
    privacyPlaceholder: string;
    fields: {
      fullName: string;
      companyName: string;
      country: string;
      businessEmail: string;
      partNumber: string;
      quantity: string;
      brand: string;
      targetPrice: string;
      deliveryDate: string;
      phone: string;
      bomFile: string;
      notes: string;
    };
    placeholders: {
      fullName: string;
      companyName: string;
      country: string;
      businessEmail: string;
      partNumber: string;
      quantity: string;
      brand: string;
      targetPrice: string;
      deliveryDate: string;
      phone: string;
      notes: string;
    };
    bomHint: string;
    bomSelected: string;
    bomClear: string;
    submitButton: string;
    submittingButton: string;
    errors: {
      required: string;
      invalidEmail: string;
      invalidFileType: string;
      fileTooLarge: string;
      submitFailed: string;
    };
    successDemoTitle: string;
    successDemoBody: string;
    successLiveTitle: string;
    successLiveBody: string;
    inquiryRefLabel: string;
    submitAnother: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    companyTitle: string;
    labels: {
      email: string;
      phone: string;
      whatsapp: string;
      address: string;
      wechat: string;
    };
    pendingField: string;
    targetAudiencesTitle: string;
    targetAudiences: string[];
  };
  footer: {
    description: string;
    productsHeading: string;
    applicationsHeading: string;
    contactHeading: string;
    socialHeading: string;
    socialPlaceholder: string;
    privacyPolicy: string;
    privacyModalTitle: string;
    privacyModalBody: string;
    closeModal: string;
    copyright: string;
  };
}
