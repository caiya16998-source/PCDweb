export type ProductCategoryId =
  | 'integrated-circuits'
  | 'microcontrollers'
  | 'power-management-ics'
  | 'memory-components'
  | 'diodes-rectifiers'
  | 'transistors'
  | 'mosfets-igbts'
  | 'power-semiconductors'
  | 'capacitors'
  | 'resistors'
  | 'inductors'
  | 'connectors'
  | 'sensors'
  | 'crystals-oscillators'
  | 'other-components';

export interface ProductCategoryMeta {
  id: ProductCategoryId;
  iconName: string;
}

export interface SampleProductItem {
  id: string;
  productName: string;
  partNumber: string;
  brand: string;
  categoryId: ProductCategoryId;
  packageType: string;
  datasheetUrl: string;
  availability: 'RFQ';
  isDemo: true;
}

export const PRODUCT_CATEGORIES: ProductCategoryMeta[] = [
  { id: 'integrated-circuits', iconName: 'Cpu' },
  { id: 'microcontrollers', iconName: 'Microchip' },
  { id: 'power-management-ics', iconName: 'Zap' },
  { id: 'memory-components', iconName: 'Database' },
  { id: 'diodes-rectifiers', iconName: 'GitCommitHorizontal' },
  { id: 'transistors', iconName: 'Activity' },
  { id: 'mosfets-igbts', iconName: 'Sliders' },
  { id: 'power-semiconductors', iconName: 'BatteryCharging' },
  { id: 'capacitors', iconName: 'Layers' },
  { id: 'resistors', iconName: 'Minus' },
  { id: 'inductors', iconName: 'Waves' },
  { id: 'connectors', iconName: 'Cable' },
  { id: 'sensors', iconName: 'Radar' },
  { id: 'crystals-oscillators', iconName: 'Radio' },
  { id: 'other-components', iconName: 'Boxes' },
];

/**
 * Sample / Demo product entries for interface demonstration only.
 * Marked explicitly with isDemo: true. No real-time inventory or pricing is fabricated.
 */
export const SAMPLE_PRODUCTS: SampleProductItem[] = [
  {
    id: 'demo-1',
    productName: '32-bit ARM Cortex-M4 MCU (Sample)',
    partNumber: 'SAMPLE-MCU-32F407',
    brand: 'Sample Brand A',
    categoryId: 'microcontrollers',
    packageType: 'LQFP-100',
    datasheetUrl: '#rfq',
    availability: 'RFQ',
    isDemo: true,
  },
  {
    id: 'demo-2',
    productName: 'Synchronous Buck Converter IC (Sample)',
    partNumber: 'SAMPLE-PMIC-54331',
    brand: 'Sample Brand B',
    categoryId: 'power-management-ics',
    packageType: 'SOIC-8',
    datasheetUrl: '#rfq',
    availability: 'RFQ',
    isDemo: true,
  },
  {
    id: 'demo-3',
    productName: 'N-Channel Power MOSFET 100V (Sample)',
    partNumber: 'SAMPLE-MOS-041N10',
    brand: 'Sample Brand C',
    categoryId: 'mosfets-igbts',
    packageType: 'TO-220 / D2PAK',
    datasheetUrl: '#rfq',
    availability: 'RFQ',
    isDemo: true,
  },
  {
    id: 'demo-4',
    productName: 'Serial NOR Flash Memory 128Mb (Sample)',
    partNumber: 'SAMPLE-MEM-25Q128',
    brand: 'Sample Brand D',
    categoryId: 'memory-components',
    packageType: 'SOIC-8 / WSON-8',
    datasheetUrl: '#rfq',
    availability: 'RFQ',
    isDemo: true,
  },
  {
    id: 'demo-5',
    productName: 'Multilayer Ceramic Capacitor 10uF 25V (Sample)',
    partNumber: 'SAMPLE-CAP-0805X5R',
    brand: 'Sample Brand E',
    categoryId: 'capacitors',
    packageType: '0805 SMD',
    datasheetUrl: '#rfq',
    availability: 'RFQ',
    isDemo: true,
  },
  {
    id: 'demo-6',
    productName: 'Shielded SMD Power Inductor 4.7uH (Sample)',
    partNumber: 'SAMPLE-IND-0630-4R7',
    brand: 'Sample Brand F',
    categoryId: 'inductors',
    packageType: 'SMD 6.6x6.6mm',
    datasheetUrl: '#rfq',
    availability: 'RFQ',
    isDemo: true,
  },
];
