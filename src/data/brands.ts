export interface BrandEntry {
  id: string;
  name: string;
  focusArea: string;
  supplyType: 'independent-distribution';
  isSample: boolean;
}

/**
 * Configurable Brand Directory.
 * Per project compliance rules:
 * - No unverified "Authorized Distributor" or "Official Partner" claims.
 * - No unverified third-party brand logos; text-only display until official assets are confirmed.
 * - Reference store https://pcddz.114ic.com/ was unreachable during build, so entries below
 *   serve as configurable sample slots to be replaced with verified brands.
 */
export const BRAND_DIRECTORY: BrandEntry[] = [
  {
    id: 'brand-slot-1',
    name: 'TI / Analog & Power (Sample Slot)',
    focusArea: 'Power Management & Signal Chain ICs',
    supplyType: 'independent-distribution',
    isSample: true,
  },
  {
    id: 'brand-slot-2',
    name: 'ST / MCU & Power (Sample Slot)',
    focusArea: 'Microcontrollers & Power Semiconductors',
    supplyType: 'independent-distribution',
    isSample: true,
  },
  {
    id: 'brand-slot-3',
    name: 'Infineon / Power Devices (Sample Slot)',
    focusArea: 'MOSFETs, IGBTs & Industrial Power',
    supplyType: 'independent-distribution',
    isSample: true,
  },
  {
    id: 'brand-slot-4',
    name: 'NXP / Embedded & Interface (Sample Slot)',
    focusArea: 'MCUs, Automotive & Interface ICs',
    supplyType: 'independent-distribution',
    isSample: true,
  },
  {
    id: 'brand-slot-5',
    name: 'onsemi / Discrete & Power (Sample Slot)',
    focusArea: 'Diodes, Transistors & Power Modules',
    supplyType: 'independent-distribution',
    isSample: true,
  },
  {
    id: 'brand-slot-6',
    name: 'Murata / Passive Components (Sample Slot)',
    focusArea: 'MLCC Capacitors, Inductors & Filters',
    supplyType: 'independent-distribution',
    isSample: true,
  },
  {
    id: 'brand-slot-7',
    name: 'TDK / Magnetics & Passives (Sample Slot)',
    focusArea: 'Inductors, Capacitors & Sensors',
    supplyType: 'independent-distribution',
    isSample: true,
  },
  {
    id: 'brand-slot-8',
    name: 'Vishay / Passives & Discretes (Sample Slot)',
    focusArea: 'Resistors, Diodes & Optoelectronics',
    supplyType: 'independent-distribution',
    isSample: true,
  },
];
