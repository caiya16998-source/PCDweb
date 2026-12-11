import type { TranslationSchema } from './types';

export const id: TranslationSchema = {
  langName: 'Bahasa Indonesia',
  nav: {
    home: 'Beranda',
    products: 'Produk',
    brands: 'Merek',
    applications: 'Aplikasi',
    capabilities: 'Kapasitas Pasokan',
    about: 'Tentang Kami',
    news: 'Berita',
    contact: 'Kontak',
    requestQuote: 'Minta Penawaran',
    languageLabel: 'Bahasa',
    currencyLabel: 'Mata Uang',
  },
  hero: {
    badge: 'Shenzhen Puchengda Electronics Co., Ltd. · Platform Sourcing B2B',
    titleLine1: 'Reliable Components.',
    titleLine2: 'Global Supply.',
    subtitle: 'Mitra Terpercaya Anda untuk Sourcing dan Pasokan Komponen Elektronik.',
    description:
      'PCD berfokus pada pengadaan dan pasokan komponen elektronik, menghubungkan pelanggan global dengan berbagai solusi semikonduktor dan komponen elektronik.',
    ctaExplore: 'Jelajahi Produk',
    ctaInquiry: 'Kirim Permintaan',
    marketsLabel: 'Melayani Pasar B2B Global',
    markets: ['Amerika Serikat', 'Eropa', 'Jepang', 'Korea Selatan', 'Indonesia', 'Pasar Global'],
    highlightCards: [
      {
        title: 'Alur RFQ B2B',
        desc: 'Kirimkan nomor part, jumlah, atau daftar BOM untuk ditinjau dan dibuatkan penawaran resmi.',
      },
      {
        title: 'Sourcing Multi-Kategori',
        desc: 'Mencakup IC, mikrokontroler, semikonduktor daya, memori, dan komponen pasif.',
      },
      {
        title: 'Pasokan Perdagangan Independen',
        desc: 'Koordinasi pengadaan yang transparan bagi produsen OEM/ODM, pabrik EMS, dan tim R&D.',
      },
    ],
  },
  products: {
    eyebrow: 'Kategori Produk Utama',
    title: 'Portofolio Komponen Elektronik & Semikonduktor',
    subtitle:
      'Kategori produk B2B terstruktur untuk mendukung pengadaan produksi, pembuatan prototipe, dan pemenuhan BOM.',
    allCategories: 'Semua Kategori',
    viewProducts: 'Filter Sampel',
    requestQuote: 'Minta Penawaran',
    categories: {
      'integrated-circuits': {
        name: 'Integrated Circuits (ICs)',
        desc: 'IC analog, logika, antarmuka, amplifier, dan sinyal campuran untuk desain industri maupun komersial.',
      },
      microcontrollers: {
        name: 'Microcontrollers (MCUs)',
        desc: 'Mikrokontroler tertanam 8-bit, 16-bit, dan 32-bit untuk sistem kontrol, otomasi, dan perangkat pintar.',
      },
      'power-management-ics': {
        name: 'Power Management ICs',
        desc: 'Konverter DC-DC, regulator LDO, IC manajemen baterai, dan pengawas tegangan.',
      },
      'memory-components': {
        name: 'Komponen Memori',
        desc: 'NOR/NAND Flash, EEPROM, SRAM, dan DRAM untuk penyimpanan tertanam dan industri.',
      },
      'diodes-rectifiers': {
        name: 'Dioda & Penyearah',
        desc: 'Dioda Schottky, Zener, proteksi TVS, pemulihan cepat, dan penyearah jembatan.',
      },
      transistors: {
        name: 'Transistor',
        desc: 'Transistor BJT, sakelar sinyal kecil, dan rangkaian transistor Darlington.',
      },
      'mosfets-igbts': {
        name: 'MOSFET & IGBT',
        desc: 'MOSFET daya efisiensi tinggi dan modul IGBT untuk catu daya switching serta penggerak motor.',
      },
      'power-semiconductors': {
        name: 'Semikonduktor Daya',
        desc: 'Perangkat SiC/GaN, tiristor, dan modul semikonduktor daya tinggi untuk konversi energi.',
      },
      capacitors: {
        name: 'Kapasitor',
        desc: 'MLCC, elektrolitik aluminium, tantalum, dan kapasitor film untuk standar komersial dan industri.',
      },
      resistors: {
        name: 'Resistor',
        desc: 'Resistor chip film tebal/tipis, shunt pengukur arus, dan jaringan resistor presisi.',
      },
      inductors: {
        name: 'Induktor',
        desc: 'Induktor daya berpelindung, manik ferit, choke mode umum, dan koil RF.',
      },
      connectors: {
        name: 'Konektor',
        desc: 'Solusi interkoneksi board-to-board, wire-to-board, FPC/FFC, dan I/O industri.',
      },
      sensors: {
        name: 'Sensor',
        desc: 'Komponen sensor suhu, tekanan, arus, optik, dan sensor gerak MEMS.',
      },
      'crystals-oscillators': {
        name: 'Kristal & Osilator',
        desc: 'Kristal kuarsa, osilator MEMS, TCXO, dan komponen pewaktu sinyal.',
      },
      'other-components': {
        name: 'Komponen Elektronik Lainnya',
        desc: 'Relai, sekering, optocoupler, sakelar, serta komponen lama yang sulit ditemukan.',
      },
    },
    demoSectionTitle: 'Etalase Sampel Permintaan Komponen',
    demoNotice:
      'DATA SAMPLE / DEMO — Hanya untuk demonstrasi tata letak dan alur RFQ. Ketersediaan stok serta harga satuan diberikan secara eksklusif melalui penawaran resmi.',
    demoBadge: 'SAMPLE / DEMO',
    tableHeaders: {
      partNumber: 'Nomor Part',
      name: 'Deskripsi Komponen',
      brand: 'Merek (Sampel)',
      package: 'Kemasan',
      status: 'Mode Pasokan',
      action: 'Aksi',
    },
    availabilityRfq: 'Penawaran via RFQ',
  },
  brands: {
    eyebrow: 'Cakupan Sourcing & Distribusi',
    title: 'Direktori Pasokan Merek',
    subtitle:
      'PCD beroperasi sebagai distributor independen dan pemasok perdagangan komponen elektronik, mengoordinasikan pengadaan multi-merek sesuai kebutuhan BOM pelanggan.',
    complianceNote:
      'Pemberitahuan: Seluruh merek yang tercantum dipasok melalui jalur distribusi independen dan perdagangan umum. PCD tidak mengklaim status distributor resmi atau agen resmi yang belum terverifikasi. Daftar di bawah ini adalah slot sampel yang dapat dikonfigurasi.',
    sampleBadge: 'DAPAT DIKONFIGURASI / SAMPEL',
    independentLabel: 'Pasokan Perdagangan Independen',
    inquireBrand: 'Tanya Merek',
  },
  applications: {
    eyebrow: 'Aplikasi Industri',
    title: 'Mendukung Manufaktur Elektronik Global',
    subtitle:
      'Membantu tim pengadaan dan departemen teknik di sektor industri, otomotif, medis, telekomunikasi, dan sistem tertanam.',
    relatedComponentsLabel: 'Komponen Terkait',
    items: [
      {
        id: 'industrial-automation',
        title: 'Otomasi Industri',
        desc: 'PLC, penggerak servo, robotika pabrik, dan sistem kontrol industri yang membutuhkan stabilitas komponen.',
        components: 'MCU, IGBT, Optocoupler, Konektor Industri',
      },
      {
        id: 'automotive-electronics',
        title: 'Elektronik Otomotif',
        desc: 'Kontrol bodi kendaraan, sistem manajemen baterai (BMS), modul pencahayaan, dan infotainment.',
        components: 'MOSFET Daya, Transceiver CAN/LIN, Sensor, MLCC',
      },
      {
        id: 'consumer-electronics',
        title: 'Elektronik Konsumen',
        desc: 'Lini produksi volume tinggi untuk peralatan rumah tangga, perangkat audio/video, dan elektronik pribadi.',
        components: 'PMIC, IC Memori, Resistor Chip, Kapasitor',
      },
      {
        id: 'telecommunications',
        title: 'Telekomunikasi',
        desc: 'Switch jaringan, perangkat keras stasiun pangkalan, transceiver optik, dan router perusahaan.',
        components: 'IC Kecepatan Tinggi, Induktor RF, Osilator, Modul Daya',
      },
      {
        id: 'medical-electronics',
        title: 'Elektronik Medis',
        desc: 'Instrumen diagnostik, perangkat pemantauan pasien, dan peralatan analitik laboratorium.',
        components: 'Amplifier Presisi, Sensor, LDO Kebisingan Rendah, MCU',
      },
      {
        id: 'smart-devices',
        title: 'Perangkat Pintar',
        desc: 'Pengontrol rumah pintar, perangkat wearable, dan terminal komersial cerdas.',
        components: 'SoC Nirkabel, Sensor, IC Manajemen Baterai, Kristal',
      },
      {
        id: 'power-electronics',
        title: 'Elektronika Daya',
        desc: 'Catu daya switching, inverter, sistem UPS, dan unit konversi energi industri.',
        components: 'Perangkat SiC/GaN, MOSFET, Induktor Daya, Penyearah',
      },
      {
        id: 'iot-embedded',
        title: 'IoT & Sistem Tertanam',
        desc: 'Gateway komputasi tepi, node telemetri industri, dan rakitan PCBA tertanam khusus.',
        components: 'ARM MCU, NOR Flash, IC Antarmuka, Konektor',
      },
    ],
  },
  capabilities: {
    eyebrow: 'Kapasitas Pasokan',
    title: 'Dukungan Sourcing & Perdagangan B2B Terfokus',
    subtitle:
      'Koordinasi pengadaan terstruktur yang dirancang untuk produsen, penyedia EMS, dan pembeli komponen internasional.',
    configurableNote:
      'Modul layanan ini mencerminkan fokus perdagangan inti PCD dan disusun secara faktual tanpa klaim inventaris atau sertifikasi yang belum dikonfirmasi.',
    items: [
      {
        title: 'Sourcing Komponen Multi-Merek',
        desc: 'Pengadaan terkoordinasi untuk semikonduktor aktif dan komponen pasif sesuai spesifikasi pabrikan dan nomor part Anda.',
      },
      {
        title: 'Pengadaan Komponen Elektronik',
        desc: 'Pemrosesan RFQ terstruktur mulai dari permintaan awal hingga penawaran komersial dan koordinasi pesanan.',
      },
      {
        title: 'Dukungan Sourcing BOM',
        desc: 'Peninjauan Bill of Materials terpadu untuk membantu pabrik PCBA dan tim teknik dalam permintaan banyak item.',
      },
      {
        title: 'Sourcing Komponen Alternatif',
        desc: 'Dukungan pencarian referensi silang pin-to-pin maupun fungsional saat part utama mengalami waktu tunggu panjang.',
      },
      {
        title: 'Pasokan Komponen Semikonduktor',
        desc: 'Fokus khusus pada IC, mikrokontroler, manajemen daya, memori, dan semikonduktor daya diskrit.',
      },
      {
        title: 'Dukungan Perdagangan Global',
        desc: 'Komunikasi bisnis lintas negara dan koordinasi dokumen ekspor bagi pembeli internasional.',
      },
    ],
  },
  whyChoose: {
    eyebrow: 'Mengapa Memilih PCD',
    title: 'Pendekatan Profesional untuk Sourcing Komponen Elektronik.',
    headline: 'Dirancang untuk Kejelasan Pengadaan B2B Internasional',
    intro:
      'Kami bertujuan menghubungkan pelanggan dengan solusi sourcing komponen elektronik yang tepat melalui komunikasi profesional, pemilihan produk, dan koordinasi pasokan.',
    companyProfileTitle: 'Tentang Shenzhen Puchengda Electronics Co., Ltd.',
    companyProfileBody:
      'PCD adalah perusahaan perdagangan dan sourcing komponen elektronik yang berbasis di Shenzhen, Tiongkok. Kami berfokus pada berbagai produk semikonduktor dan komponen elektronik untuk memenuhi kebutuhan pengadaan pelanggan bisnis global. Pelanggan dipersilakan mengirimkan nomor part, jumlah, atau daftar BOM untuk komunikasi bisnis lebih lanjut.',
    pillars: [
      {
        title: 'Ragam Produk',
        desc: 'Cakupan yang meliputi sirkuit terpadu, MCU, semikonduktor daya, memori, dan komponen pasif utama.',
      },
      {
        title: 'Solusi Sourcing',
        desc: 'Alur kerja RFQ dan peninjauan BOM yang praktis sesuai jadwal manufaktur dan rekayasa.',
      },
      {
        title: 'Layanan Berfokus Pelanggan',
        desc: 'Komunikasi yang responsif dan transparan mengenai spesifikasi part, kemasan, dan status penawaran.',
      },
      {
        title: 'Orientasi Bisnis Global',
        desc: 'Siap melayani tim pengadaan di Amerika Serikat, Eropa, Jepang, Korea Selatan, Indonesia, dan negara lainnya.',
      },
    ],
  },
  quality: {
    eyebrow: 'Kualitas & Pengiriman',
    title: 'Kesadaran Kualitas. Pasokan Andal.',
    subtitle:
      'Verifikasi informasi yang cermat, perhatian terhadap kemasan, dan komunikasi yang jelas di setiap tahap pengadaan.',
    items: [
      {
        title: 'Verifikasi Informasi Produk',
        desc: 'Pemeriksaan silang nomor part, kode pabrikan, tipe kemasan, dan spesifikasi lembar data sebelum penawaran.',
      },
      {
        title: 'Koordinasi Rantai Pasok',
        desc: 'Penyelarasan terstruktur antara jalur pengadaan dan jadwal pengiriman pelanggan.',
      },
      {
        title: 'Persyaratan Kemasan',
        desc: 'Perhatian terhadap perlindungan ESD, kemasan sensitif kelembapan, serta penanganan reel/tray/tube standar.',
      },
      {
        title: 'Koordinasi Pengiriman',
        desc: 'Kejelasan terkait preferensi logistik internasional, faktur komersial, dan pembaruan pengiriman.',
      },
      {
        title: 'Komunikasi Pelanggan',
        desc: 'Pembaruan status yang tepat waktu dan faktual sejak penerimaan RFQ hingga pemenuhan pesanan.',
      },
    ],
    documentationSlotTitle: 'Galeri Dokumen Kualitas & Inspeksi (Cadangan)',
    documentationSlotDesc:
      'Ruang khusus yang disiapkan untuk mengunggah laporan inspeksi resmi, dokumen mutu, dan foto gudang/logistik perusahaan.',
    documentationSlotStatus: 'Menunggu Unggahan Aset Resmi',
  },
  news: {
    eyebrow: 'Berita & Wawasan',
    title: 'Pengetahuan Industri & Perspektif Pasar',
    subtitle:
      'Artikel contoh mengenai arsitektur semikonduktor, pemilihan komponen, dan praktik pengadaan global.',
    demoBadge: 'DEMO / SAMPEL',
    readNote: 'Ringkasan artikel contoh — konten lengkap dapat disesuaikan.',
    items: [
      {
        category: 'Industri Semikonduktor',
        title: 'Gambaran Umum Industri Semikonduktor',
        summary:
          'Pengenalan bagaimana IC logika, mikrokontroler, memori, dan perangkat daya diskrit membentuk fondasi elektronik industri modern.',
      },
      {
        category: 'Pengetahuan Pengadaan',
        title: 'Panduan Pemilihan Komponen Elektronik',
        summary:
          'Parameter utama yang ditinjau tim pengadaan dan teknik saat sourcing BOM: ukuran kemasan, peringkat tegangan/suhu, dan status siklus hidup.',
      },
      {
        category: 'Wawasan Teknologi',
        title: 'Memahami Perangkat Semikonduktor Daya',
        summary:
          'Membandingkan MOSFET, IGBT, dan semikonduktor daya wide-bandgap dalam frekuensi switching, efisiensi, dan konversi daya.',
      },
      {
        category: 'Tren Pasar',
        title: 'Tren Pasar Komponen Elektronik Global',
        summary:
          'Bagaimana strategi sourcing multi-wilayah dan perencanaan BOM proaktif membantu pabrik OEM dan EMS menghadapi dinamika waktu tunggu.',
      },
    ],
  },
  rfq: {
    eyebrow: 'Permintaan Penawaran (RFQ)',
    title: 'Mari Diskusikan Kebutuhan Komponen Anda.',
    subtitle:
      'Kirimkan nomor part, jumlah, atau kebutuhan BOM Anda. Tim kami akan meninjau permintaan Anda dan menindaklanjutinya.',
    demoModeBanner:
      'MODE DEMO — Email bisnis belum dikonfigurasi. Pengiriman hanya memvalidasi alur formulir secara lokal dan tidak terkirim ke kotak masuk bisnis.',
    workflowTitle: 'Proses Permintaan B2B',
    workflowSteps: [
      '1. Kirimkan nomor part, jumlah, atau unggah file BOM Anda.',
      '2. Tim sourcing meninjau spesifikasi dan jalur pasokan.',
      '3. Terima penawaran komersial resmi melalui email.',
      '4. Lanjutkan koordinasi pesanan dan pengiriman internasional.',
    ],
    currencyHintPrefix: 'Mata uang referensi:',
    currencyReferenceNote:
      'Pilihan mata uang hanya sebagai referensi dan tidak berarti situs mendukung pembayaran online atau konversi kurs langsung.',
    requiredNote: '* Wajib diisi',
    privacyPlaceholder:
      'Pemberitahuan Privasi (Placeholder): Data kontak dan BOM yang dikirimkan hanya digunakan untuk meninjau permintaan komponen dan menyiapkan penawaran.',
    fields: {
      fullName: 'Nama Lengkap',
      companyName: 'Nama Perusahaan',
      country: 'Negara / Wilayah',
      businessEmail: 'Email Bisnis',
      partNumber: 'Nomor Part / Model',
      quantity: 'Jumlah',
      brand: 'Merek',
      targetPrice: 'Harga Target',
      deliveryDate: 'Tanggal Pengiriman Diinginkan',
      phone: 'Telepon / WhatsApp',
      bomFile: 'Unggah File BOM',
      notes: 'Persyaratan Tambahan',
    },
    placeholders: {
      fullName: 'Contoh: Budi Santoso / Alex Chen',
      companyName: 'Contoh: PT Elektronik Industri Jaya',
      country: 'Contoh: Indonesia / Amerika Serikat / Jepang',
      businessEmail: 'nama@perusahaan.com',
      partNumber: 'Contoh: STM32F407VGT6 atau beberapa nomor part',
      quantity: 'Contoh: 5,000 pcs',
      brand: 'Opsional: pabrikan pilihan',
      targetPrice: 'Opsional: target harga satuan',
      deliveryDate: 'Opsional: target tanggal',
      phone: 'Opsional: telepon langsung atau WhatsApp',
      notes: 'Preferensi kemasan, persyaratan RoHS, ekspektasi date code, atau catatan part alternatif...',
    },
    bomHint: 'Format yang didukung: .xlsx, .xls, .csv, .pdf, .txt (Maks 10MB)',
    bomSelected: 'File terlampir:',
    bomClear: 'Hapus',
    submitButton: 'Kirim Permintaan',
    submittingButton: 'Mengirim...',
    errors: {
      required: 'Harap lengkapi semua kolom wajib yang bertanda *.',
      invalidEmail: 'Harap masukkan alamat email bisnis yang valid.',
      invalidFileType: 'Format file tidak didukung. Diizinkan: .xlsx, .xls, .csv, .pdf, .txt.',
      fileTooLarge: 'Ukuran file melebihi batas maksimum 10MB.',
      submitFailed: 'Gagal mengirim permintaan. Periksa koneksi atau status server Anda.',
    },
    successDemoTitle: 'MODE DEMO — Permintaan Divalidasi Secara Lokal',
    successDemoBody:
      'DEMO MODE — Inquiry is not yet delivered to the business mailbox. (Setelah BUSINESS_EMAIL dan kredensial SMTP dikonfigurasi di .env, permintaan akan dikirimkan secara otomatis.)',
    successLiveTitle: 'Permintaan Berhasil Dikirim',
    successLiveBody:
      'Terima kasih. RFQ Anda telah diteruskan ke tim bisnis kami untuk ditinjau. Kami akan menghubungi Anda melalui email.',
    inquiryRefLabel: 'ID Referensi:',
    submitAnother: 'Kirim Permintaan Lain',
  },
  contact: {
    eyebrow: 'Informasi Kontak',
    title: 'Hubungi PCD',
    subtitle:
      'Saluran kontak langsung yang telah terverifikasi akan ditampilkan di bawah setelah dipublikasikan secara resmi. Gunakan formulir RFQ di atas untuk permintaan segera.',
    companyTitle: 'Shenzhen Puchengda Electronics Co., Ltd. (PCD)',
    labels: {
      email: 'Email Bisnis',
      phone: 'Telepon',
      whatsapp: 'WhatsApp',
      address: 'Alamat Perusahaan',
      wechat: 'WeChat',
    },
    pendingField: 'Menunggu konfirmasi',
    targetAudiencesTitle: 'Pelanggan yang Kami Layani',
    targetAudiences: [
      'Produsen Elektronik',
      'Perusahaan OEM / ODM',
      'Penyedia EMS',
      'Pabrik PCBA / SMT',
      'Distributor Komponen Elektronik',
      'Pedagang Komponen Elektronik',
      'Perusahaan R&D & Tim Teknik',
      'Pembeli Elektronik Industri',
    ],
  },
  footer: {
    description:
      'Global Electronic Components Sourcing & Supply — menghubungkan produsen internasional, tim teknik, dan profesional pengadaan.',
    productsHeading: 'Kategori Produk',
    applicationsHeading: 'Aplikasi',
    contactHeading: 'Perusahaan & Kontak',
    socialHeading: 'Saluran Resmi',
    socialPlaceholder: 'Akun media sosial resmi menunggu publikasi.',
    privacyPolicy: 'Kebijakan Privasi (Placeholder)',
    privacyModalTitle: 'Kebijakan Privasi (Placeholder Pra-Peluncuran)',
    privacyModalBody:
      'Ini adalah placeholder kebijakan privasi pra-peluncuran untuk Shenzhen Puchengda Electronics Co., Ltd. (PCD). Sebelum peluncuran resmi, ketentuan perlindungan data dan cookie akan disesuaikan dengan regulasi pasar tujuan.',
    closeModal: 'Tutup',
    copyright: '© 2026 PCD. All Rights Reserved.',
  },
};
