/**
 * Centralized visual asset registry.
 * Replace files in /public/assets/... or update paths here without rewriting page components.
 */
export const ASSETS = {
  logo: {
    lightText: '/assets/logo/pcd-logo.svg',
    darkText: '/assets/logo/pcd-logo-dark.svg',
    favicon: '/assets/logo/favicon.svg',
  },
  hero: {
    mainImage: '/assets/hero/hero-semiconductor.jpg',
    // Optional: set a local compressed MP4 path in /public/assets/videos/ when available
    videoUrl: '',
  },
  products: {
    overview: '/assets/products/components-overview.jpg',
  },
  applications: {
    industrialAutomation: '/assets/applications/industrial-automation.jpg',
    automotiveElectronics: '/assets/applications/automotive-electronics.jpg',
    consumerElectronics: '/assets/products/components-overview.jpg',
    telecommunications: '/assets/applications/telecommunications.jpg',
    medicalElectronics: '/assets/applications/medical-electronics.jpg',
    smartDevices: '/assets/hero/hero-semiconductor.jpg',
    powerElectronics: '/assets/applications/power-electronics.jpg',
    iotEmbedded: '/assets/applications/telecommunications.jpg',
  },
  company: {
    qualitySupply: '/assets/company/quality-supply.jpg',
  },
} as const;
