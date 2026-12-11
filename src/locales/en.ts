import type { TranslationSchema } from './types';

export const en: TranslationSchema = {
  langName: 'English',
  nav: {
    home: 'Home',
    products: 'Products',
    brands: 'Brands',
    applications: 'Applications',
    capabilities: 'Supply Capabilities',
    about: 'About Us',
    news: 'News',
    contact: 'Contact',
    requestQuote: 'Request a Quote',
    languageLabel: 'Language',
    currencyLabel: 'Currency',
  },
  hero: {
    badge: 'Shenzhen Puchengda Electronics Co., Ltd. · B2B Sourcing Platform',
    titleLine1: 'Reliable Components.',
    titleLine2: 'Global Supply.',
    subtitle: 'Your Trusted Partner for Electronic Components Sourcing and Supply.',
    description:
      'PCD focuses on electronic components sourcing and supply, connecting global customers with a wide range of semiconductor and electronic component solutions.',
    ctaExplore: 'Explore Products',
    ctaInquiry: 'Submit an Inquiry',
    marketsLabel: 'Serving Global B2B Markets',
    markets: ['United States', 'Europe', 'Japan', 'South Korea', 'Indonesia', 'Global Markets'],
    highlightCards: [
      {
        title: 'B2B RFQ Workflow',
        desc: 'Submit part numbers or BOM lists for direct procurement review and tailored quotation.',
      },
      {
        title: 'Multi-Category Sourcing',
        desc: 'Integrated circuits, microcontrollers, power semiconductors, and passive components.',
      },
      {
        title: 'Independent Trade Supply',
        desc: 'Transparent sourcing coordination for OEM/ODM manufacturers, EMS factories, and R&D teams.',
      },
    ],
  },
  products: {
    eyebrow: 'Core Product Categories',
    title: 'Electronic Components & Semiconductor Portfolio',
    subtitle:
      'Structured B2B product categories supporting production procurement, engineering prototyping, and BOM fulfillment.',
    allCategories: 'All Categories',
    viewProducts: 'Filter Samples',
    requestQuote: 'Request a Quote',
    categories: {
      'integrated-circuits': {
        name: 'Integrated Circuits (ICs)',
        desc: 'Analog, logic, interface, amplifier, and mixed-signal integrated circuits for industrial and commercial designs.',
      },
      microcontrollers: {
        name: 'Microcontrollers (MCUs)',
        desc: '8-bit, 16-bit, and 32-bit embedded microcontrollers for control, automation, and smart device architectures.',
      },
      'power-management-ics': {
        name: 'Power Management ICs',
        desc: 'DC-DC converters, LDO regulators, battery management ICs, and voltage supervisors.',
      },
      'memory-components': {
        name: 'Memory Components',
        desc: 'NOR/NAND Flash, EEPROM, SRAM, and DRAM modules for embedded and industrial storage.',
      },
      'diodes-rectifiers': {
        name: 'Diodes & Rectifiers',
        desc: 'Schottky, Zener, TVS protection, fast recovery, and bridge rectifier components.',
      },
      transistors: {
        name: 'Transistors',
        desc: 'Bipolar junction transistors (BJTs), small-signal switches, and Darlington arrays.',
      },
      'mosfets-igbts': {
        name: 'MOSFETs & IGBTs',
        desc: 'High-efficiency power MOSFETs and IGBT modules for switching power and motor drive systems.',
      },
      'power-semiconductors': {
        name: 'Power Semiconductors',
        desc: 'SiC/GaN devices, thyristors, and high-power semiconductor assemblies for energy conversion.',
      },
      capacitors: {
        name: 'Capacitors',
        desc: 'MLCC, aluminum electrolytic, tantalum, and film capacitors across commercial and industrial ratings.',
      },
      resistors: {
        name: 'Resistors',
        desc: 'Thick/thin film chip resistors, current-sense shunts, and precision resistor networks.',
      },
      inductors: {
        name: 'Inductors',
        desc: 'Shielded power inductors, ferrite beads, common-mode chokes, and RF coils.',
      },
      connectors: {
        name: 'Connectors',
        desc: 'Board-to-board, wire-to-board, FPC/FFC, and industrial I/O interconnect solutions.',
      },
      sensors: {
        name: 'Sensors',
        desc: 'Temperature, pressure, current, optical, and MEMS motion sensing components.',
      },
      'crystals-oscillators': {
        name: 'Crystals & Oscillators',
        desc: 'Quartz crystals, MEMS oscillators, TCXOs, and clock timing components.',
      },
      'other-components': {
        name: 'Other Electronic Components',
        desc: 'Relays, fuses, optocouplers, switches, and hard-to-find legacy electronic parts.',
      },
    },
    demoSectionTitle: 'Sample Component Inquiry Showcase',
    demoNotice:
      'SAMPLE / DEMO DATA — For layout and RFQ workflow demonstration only. Stock quantities and unit prices are provided exclusively upon formal quotation.',
    demoBadge: 'SAMPLE / DEMO',
    tableHeaders: {
      partNumber: 'Part Number',
      name: 'Component Description',
      brand: 'Brand (Sample)',
      package: 'Package',
      status: 'Supply Mode',
      action: 'Inquiry',
    },
    availabilityRfq: 'Quote Upon Inquiry',
  },
  brands: {
    eyebrow: 'Sourcing & Distribution Scope',
    title: 'Brand Supply Directory',
    subtitle:
      'PCD operates as an independent electronic components distributor and trade supplier, coordinating multi-brand sourcing according to customer BOM requirements.',
    complianceNote:
      'Notice: All listed brands are supplied through independent distribution and trade channels. PCD does not claim unverified authorized distributor or official agency status. Brand entries below are configurable sample slots pending verification against the official company catalog.',
    sampleBadge: 'CONFIGURABLE / SAMPLE',
    independentLabel: 'Independent Trade Supply',
    inquireBrand: 'Inquire Brand',
  },
  applications: {
    eyebrow: 'Industry Applications',
    title: 'Powering Global Electronics Manufacturing',
    subtitle:
      'Supporting procurement teams and engineering departments across key industrial, automotive, medical, and embedded technology sectors.',
    relatedComponentsLabel: 'Key Components',
    items: [
      {
        id: 'industrial-automation',
        title: 'Industrial Automation',
        desc: 'PLCs, servo drives, factory robotics, and industrial control systems requiring long-term component stability.',
        components: 'MCUs, IGBTs, Optocouplers, Industrial Connectors',
      },
      {
        id: 'automotive-electronics',
        title: 'Automotive Electronics',
        desc: 'Body control, battery management, lighting modules, and in-vehicle infotainment subsystems.',
        components: 'Power MOSFETs, CAN/LIN Transceivers, Sensors, MLCCs',
      },
      {
        id: 'consumer-electronics',
        title: 'Consumer Electronics',
        desc: 'High-volume production lines for home appliances, audio/video hardware, and personal electronics.',
        components: 'PMICs, Memory ICs, Chip Resistors, Capacitors',
      },
      {
        id: 'telecommunications',
        title: 'Telecommunications',
        desc: 'Network switches, base station hardware, optical transceivers, and enterprise routing equipment.',
        components: 'High-Speed ICs, RF Inductors, Oscillators, Power Modules',
      },
      {
        id: 'medical-electronics',
        title: 'Medical Electronics',
        desc: 'Diagnostic instruments, patient monitoring hardware, and laboratory analytical equipment.',
        components: 'Precision Amplifiers, Sensors, Low-Noise LDOs, MCUs',
      },
      {
        id: 'smart-devices',
        title: 'Smart Devices',
        desc: 'Connected smart home controllers, wearables, and intelligent commercial terminals.',
        components: 'Wireless SoCs, Sensors, Battery Management ICs, Crystals',
      },
      {
        id: 'power-electronics',
        title: 'Power Electronics',
        desc: 'Switching power supplies, inverters, UPS systems, and industrial energy conversion units.',
        components: 'SiC/GaN Devices, MOSFETs, Power Inductors, Rectifiers',
      },
      {
        id: 'iot-embedded',
        title: 'IoT & Embedded Systems',
        desc: 'Edge computing gateways, industrial telemetry nodes, and custom embedded PCB assemblies.',
        components: 'ARM MCUs, NOR Flash, Interface ICs, Connectors',
      },
    ],
  },
  capabilities: {
    eyebrow: 'Supply Capabilities',
    title: 'Focused B2B Sourcing & Trade Support',
    subtitle:
      'Structured procurement coordination tailored for manufacturers, EMS providers, and international component buyers.',
    configurableNote:
      'Service modules reflect PCD’s core trade and sourcing focus and are configured conservatively without unverified operational claims.',
    items: [
      {
        title: 'Multi-brand Component Sourcing',
        desc: 'Coordinated sourcing across active semiconductors and passive components based on your required manufacturer and part specifications.',
      },
      {
        title: 'Electronic Component Procurement',
        desc: 'Structured RFQ processing from initial part inquiry to commercial quotation and order coordination.',
      },
      {
        title: 'BOM Sourcing Support',
        desc: 'Consolidated Bill of Materials review to assist PCBA factories and engineering teams with multi-line component inquiries.',
      },
      {
        title: 'Alternative Part Sourcing',
        desc: 'Pin-to-pin and functional cross-reference support when primary part numbers face extended lead times or obsolescence.',
      },
      {
        title: 'Semiconductor Components Supply',
        desc: 'Dedicated focus on ICs, microcontrollers, power management, memory, and discrete power semiconductors.',
      },
      {
        title: 'Global Trade Support',
        desc: 'Cross-border business communication and export documentation coordination for international buyers.',
      },
    ],
  },
  whyChoose: {
    eyebrow: 'Why Choose PCD',
    title: 'A Professional Approach to Electronic Component Sourcing.',
    headline: 'Built for International B2B Procurement Clarity',
    intro:
      'We aim to connect customers with suitable electronic component sourcing solutions through professional communication, product selection and supply coordination.',
    companyProfileTitle: 'About Shenzhen Puchengda Electronics Co., Ltd.',
    companyProfileBody:
      'PCD is an electronic components trading and sourcing business based in Shenzhen, China. We focus on a broad range of semiconductor products and electronic components, serving the sourcing and procurement needs of global business customers. Our website is designed to connect manufacturers, distributors, engineering teams and procurement professionals with electronic component sourcing solutions. Customers are welcome to submit part numbers, quantities or BOM requirements for further business communication.',
    pillars: [
      {
        title: 'Product Range',
        desc: 'Coverage spanning integrated circuits, MCUs, power semiconductors, memory, and essential passive components.',
      },
      {
        title: 'Sourcing Solutions',
        desc: 'Practical RFQ and BOM review workflows designed around real manufacturing and engineering schedules.',
      },
      {
        title: 'Customer-focused Service',
        desc: 'Responsive, transparent communication on part specifications, packaging formats, and quotation status.',
      },
      {
        title: 'Global Business Orientation',
        desc: 'Tailored to serve procurement teams across the United States, Europe, Japan, South Korea, Indonesia, and beyond.',
      },
    ],
  },
  quality: {
    eyebrow: 'Quality & Delivery',
    title: 'Quality Awareness. Reliable Supply.',
    subtitle:
      'Disciplined information verification, packaging awareness, and clear communication throughout every stage of procurement.',
    items: [
      {
        title: 'Product Information Verification',
        desc: 'Cross-checking part numbers, manufacturer codes, package types, and datasheet specifications prior to quotation.',
      },
      {
        title: 'Supply Chain Coordination',
        desc: 'Structured coordination between sourcing channels and customer delivery schedules.',
      },
      {
        title: 'Packaging Requirements',
        desc: 'Attention to ESD protection, moisture-sensitive packaging, and standard reel/tray/tube handling.',
      },
      {
        title: 'Shipment Coordination',
        desc: 'Clear alignment on international logistics preferences, commercial invoicing, and dispatch updates.',
      },
      {
        title: 'Customer Communication',
        desc: 'Timely, factual status updates from initial RFQ receipt through order fulfillment.',
      },
    ],
    documentationSlotTitle: 'Quality Documentation & Inspection Gallery (Reserved)',
    documentationSlotDesc:
      'Dedicated space reserved for verified inspection reports, quality management files, and warehouse/logistics photography once officially published.',
    documentationSlotStatus: 'Pending Official Asset Upload',
  },
  news: {
    eyebrow: 'News & Insights',
    title: 'Industry Knowledge & Market Perspectives',
    subtitle:
      'Editorial sample articles covering semiconductor architecture, component selection, and global procurement practices.',
    demoBadge: 'DEMO / SAMPLE',
    readNote: 'Sample article summary — full editorial content configurable.',
    items: [
      {
        category: 'Semiconductor Industry',
        title: 'Semiconductor Industry Overview',
        summary:
          'An introductory look at how logic ICs, microcontrollers, memory, and discrete power devices form the backbone of modern industrial and commercial electronics.',
      },
      {
        category: 'Procurement Knowledge',
        title: 'Electronic Components Selection Guide',
        summary:
          'Key parameters procurement and engineering teams review during BOM sourcing: package footprint, voltage/thermal ratings, lifecycle status, and packaging format.',
      },
      {
        category: 'Technology Insights',
        title: 'Understanding Power Semiconductor Devices',
        summary:
          'Comparing MOSFETs, IGBTs, and wide-bandgap power semiconductors across switching frequency, efficiency, and industrial power conversion applications.',
      },
      {
        category: 'Market Trends',
        title: 'Global Electronic Components Market Trends',
        summary:
          'How multi-region sourcing strategies and proactive BOM planning help OEMs and EMS factories navigate shifting component lead times.',
      },
    ],
  },
  rfq: {
    eyebrow: 'Request for Quotation (RFQ)',
    title: "Let's Discuss Your Component Requirements.",
    subtitle:
      'Send us your part numbers, quantities or BOM requirements. Our team will review your inquiry and follow up.',
    demoModeBanner:
      'DEMO MODE — Business mailbox is not yet configured. Submissions validate the full workflow locally without delivering to a live mailbox.',
    workflowTitle: 'B2B Inquiry Process',
    workflowSteps: [
      '1. Submit part numbers, quantities, or upload your BOM file.',
      '2. Our sourcing team reviews specifications and availability.',
      '3. Receive a formal commercial quotation via email.',
      '4. Proceed with order and international shipment coordination.',
    ],
    currencyHintPrefix: 'Reference currency:',
    currencyReferenceNote:
      'Currency selection is for reference only and does not imply automated online payment or live exchange conversion.',
    requiredNote: '* Required fields',
    privacyPlaceholder:
      'Privacy Notice (Placeholder): Submitted contact and BOM details are used solely to review your component inquiry and prepare a quotation.',
    fields: {
      fullName: 'Full Name',
      companyName: 'Company Name',
      country: 'Country / Region',
      businessEmail: 'Business Email',
      partNumber: 'Part Number / Model',
      quantity: 'Quantity',
      brand: 'Brand',
      targetPrice: 'Target Price',
      deliveryDate: 'Required Delivery Date',
      phone: 'Phone / WhatsApp',
      bomFile: 'BOM File Upload',
      notes: 'Additional Requirements',
    },
    placeholders: {
      fullName: 'e.g. Alex Chen',
      companyName: 'e.g. Acme Industrial Systems Ltd.',
      country: 'e.g. United States / Germany / Japan',
      businessEmail: 'name@company.com',
      partNumber: 'e.g. STM32F407VGT6 or multiple part numbers',
      quantity: 'e.g. 5,000 pcs',
      brand: 'Optional preferred manufacturer',
      targetPrice: 'Optional target unit price',
      deliveryDate: 'Optional target date',
      phone: 'Optional direct phone or WhatsApp',
      notes: 'Package preference, RoHS requirement, date code expectations, or alternative part notes...',
    },
    bomHint: 'Supported formats: .xlsx, .xls, .csv, .pdf, .txt (Max 10MB)',
    bomSelected: 'Attached file:',
    bomClear: 'Remove',
    submitButton: 'Submit Inquiry',
    submittingButton: 'Submitting...',
    errors: {
      required: 'Please fill in all required fields marked with *.',
      invalidEmail: 'Please enter a valid business email address.',
      invalidFileType: 'Unsupported file type. Allowed: .xlsx, .xls, .csv, .pdf, .txt.',
      fileTooLarge: 'File size exceeds the 10MB maximum limit.',
      submitFailed: 'Unable to submit inquiry. Please check your connection or server status.',
    },
    successDemoTitle: 'DEMO MODE — Inquiry Validated Locally',
    successDemoBody:
      'DEMO MODE — Inquiry is not yet delivered to the business mailbox. Once BUSINESS_EMAIL and SMTP credentials are configured in .env, inquiries will be dispatched automatically.',
    successLiveTitle: 'Inquiry Submitted Successfully',
    successLiveBody:
      'Thank you. Your RFQ has been delivered to our business team for review. We will follow up via email.',
    inquiryRefLabel: 'Reference ID:',
    submitAnother: 'Submit Another Inquiry',
  },
  contact: {
    eyebrow: 'Contact Information',
    title: 'Connect with PCD',
    subtitle:
      'Verified direct contact channels will appear below as they are officially published. Please use the RFQ form above for immediate inquiries.',
    companyTitle: 'Shenzhen Puchengda Electronics Co., Ltd. (PCD)',
    labels: {
      email: 'Business Email',
      phone: 'Phone',
      whatsapp: 'WhatsApp',
      address: 'Company Address',
      wechat: 'WeChat',
    },
    pendingField: 'To be confirmed',
    targetAudiencesTitle: 'Who We Serve',
    targetAudiences: [
      'Electronic Manufacturers',
      'OEM / ODM Companies',
      'EMS Providers',
      'PCBA / SMT Factories',
      'Electronic Components Distributors',
      'Electronic Parts Traders',
      'R&D Companies & Engineering Teams',
      'Industrial Electronics Buyers',
    ],
  },
  footer: {
    description:
      'Global Electronic Components Sourcing & Supply — connecting international manufacturers, engineering teams, and procurement professionals.',
    productsHeading: 'Product Categories',
    applicationsHeading: 'Applications',
    contactHeading: 'Company & Contact',
    socialHeading: 'Channels',
    socialPlaceholder: 'Official social channels pending publication.',
    privacyPolicy: 'Privacy Policy (Placeholder)',
    privacyModalTitle: 'Privacy Policy (Placeholder)',
    privacyModalBody:
      'This is a pre-launch privacy policy placeholder for Shenzhen Puchengda Electronics Co., Ltd. (PCD). Before public launch, region-specific data protection, cookie, and RFQ data-handling terms will be finalized and published here.',
    closeModal: 'Close',
    copyright: '© 2026 PCD. All Rights Reserved.',
  },
};
