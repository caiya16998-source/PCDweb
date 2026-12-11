import type { TranslationSchema } from './types';

export const ko: TranslationSchema = {
  langName: '한국어',
  nav: {
    home: '홈',
    products: '제품 소개',
    brands: '취급 브랜드',
    applications: '적용 분야',
    capabilities: '공급 역량',
    about: '회사 소개',
    news: '업계 동향',
    contact: '문의하기',
    requestQuote: '견적 요청',
    languageLabel: '언어',
    currencyLabel: '참고 통화',
  },
  hero: {
    badge: 'Shenzhen Puchengda Electronics Co., Ltd. · B2B 전자부품 소싱 플랫폼',
    titleLine1: 'Reliable Components.',
    titleLine2: 'Global Supply.',
    subtitle: '신뢰할 수 있는 글로벌 전자부품 소싱 및 공급 파트너.',
    description:
      'PCD는 반도체 및 전자부품의 국제 무역, 공급 및 소싱에 집중하며 전 세계 기업 고객에게 폭넓은 전자부품 조달 솔루션을 연결합니다.',
    ctaExplore: '제품 카테고리 보기',
    ctaInquiry: '견적 문의하기',
    marketsLabel: '주요 서비스 시장',
    markets: ['미국', '유럽', '일본', '한국', '인도네시아', '글로벌 시장'],
    highlightCards: [
      {
        title: 'B2B RFQ 견적 프로세스',
        desc: '파트넘버, 수량 또는 BOM 리스트를 제출하시면 검토 후 공식 견적을 회신드립니다.',
      },
      {
        title: '다품목 부품 소싱',
        desc: 'IC 칩, MCU, 전력 반도체, 메모리 및 각종 수동 소자를 폭넓게 지원합니다.',
      },
      {
        title: '독립 유통 및 무역 공급',
        desc: 'OEM/ODM 제조사, EMS 공장 및 R&D 엔지니어링 팀을 위한 투명한 조달 지원.',
      },
    ],
  },
  products: {
    eyebrow: '핵심 제품 카테고리',
    title: '전자부품 및 반도체 포트폴리오',
    subtitle:
      '양산 조달, 시제품 개발 및 BOM 일괄 소싱을 지원하는 체계적인 B2B 제품 분류.',
    allCategories: '전체 보기',
    viewProducts: '샘플 필터',
    requestQuote: '견적 요청',
    categories: {
      'integrated-circuits': {
        name: '집적회로 (ICs)',
        desc: '산업 및 상업용 설계를 위한 아날로그, 로직, 인터페이스, 증폭기 및 혼성신호 IC.',
      },
      microcontrollers: {
        name: '마이크로컨트롤러 (MCUs)',
        desc: '제어, 자동화 및 스마트 디바이스 아키텍처를 위한 8/16/32비트 임베디드 MCU.',
      },
      'power-management-ics': {
        name: '전력관리 IC (PMIC)',
        desc: 'DC-DC 컨버터, LDO 레귤레이터, 배터리 관리 IC 및 전압 감시 소자.',
      },
      'memory-components': {
        name: '메모리 부품',
        desc: '임베디드 및 산업용 스토리지를 위한 NOR/NAND Flash, EEPROM, SRAM, DRAM.',
      },
      'diodes-rectifiers': {
        name: '다이오드 및 정류기',
        desc: '쇼트키, 제너, TVS 보호 다이오드, 고속 복구 및 브리지 정류 소자.',
      },
      transistors: {
        name: '트랜지스터',
        desc: '바이폴라 접합 트랜지스터(BJT), 소신호 스위치 및 달링턴 어레이.',
      },
      'mosfets-igbts': {
        name: 'MOSFET 및 IGBT',
        desc: '스위칭 전원 및 모터 드라이브 시스템을 위한 고효율 전력 MOSFET 및 IGBT.',
      },
      'power-semiconductors': {
        name: '전력 반도체',
        desc: '에너지 변환용 SiC/GaN 소자, 사이리스터 및 고전력 반도체 모듈.',
      },
      capacitors: {
        name: '커패시터',
        desc: '상업 및 산업용 정격을 충족하는 MLCC, 알루미늄 전해, 탄탈 및 필름 커패시터.',
      },
      resistors: {
        name: '저항기',
        desc: '후막/박막 칩 저항기, 전류 감지 션트 저항 및 정밀 저항 네트워크.',
      },
      inductors: {
        name: '인덕터',
        desc: '차폐형 전력 인덕터, 페라이트 비드, 공통 모드 초크 및 RF 코일.',
      },
      connectors: {
        name: '커넥터',
        desc: '보드 대 보드, 와이어 대 보드, FPC/FFC 및 산업용 I/O 인터커넥트.',
      },
      sensors: {
        name: '센서',
        desc: '온도, 압력, 전류, 광학 및 MEMS 모션 센싱 부품.',
      },
      'crystals-oscillators': {
        name: '크리스탈 및 발진기',
        desc: '수정 진동자, MEMS 발진기, TCXO 및 클럭 타이밍 부품.',
      },
      'other-components': {
        name: '기타 전자부품',
        desc: '릴레이, 퓨즈, 포토커플러, 스위치 및 수급이 어려운 레거시 부품.',
      },
    },
    demoSectionTitle: '샘플 부품 견적 시연',
    demoNotice:
      'SAMPLE / DEMO 데이터 — 화면 구성 및 RFQ 워크플로우 시연용입니다. 실제 재고 및 단가는 공식 견적을 통해서만 제공됩니다.',
    demoBadge: 'SAMPLE / DEMO',
    tableHeaders: {
      partNumber: '파트넘버',
      name: '부품 설명',
      brand: '브랜드 (샘플)',
      package: '패키지',
      status: '공급 방식',
      action: '문의',
    },
    availabilityRfq: '견적 문의 시 확인',
  },
  brands: {
    eyebrow: '소싱 및 유통 범위',
    title: '브랜드 공급 디렉토리',
    subtitle:
      'PCD는 독립 전자부품 유통 및 무역 공급업체로서 고객의 BOM 요구사항에 맞춰 멀티 브랜드 소싱을 조율합니다.',
    complianceNote:
      '안내: 표시된 모든 브랜드는 독립 유통 및 무역 채널을 통해 공급되며, 확인되지 않은 공식 대리점 또는 공식 파트너 자격을 주장하지 않습니다. 아래 항목은 공식 카탈로그 확인 전 구성 가능한 샘플 슬롯입니다.',
    sampleBadge: '구성 가능 / 샘플',
    independentLabel: '독립 무역 공급',
    inquireBrand: '브랜드 문의',
  },
  applications: {
    eyebrow: '산업 적용 분야',
    title: '글로벌 전자 제조 산업을 지원합니다',
    subtitle:
      '산업 자동화, 자동차 전장, 의료기기, 통신 및 임베디드 시스템 분야의 구매·개발 팀을 지원합니다.',
    relatedComponentsLabel: '주요 관련 부품',
    items: [
      {
        id: 'industrial-automation',
        title: '산업 자동화',
        desc: '장기적인 부품 안정성이 요구되는 PLC, 서보 드라이브, 산업용 로봇 및 제어 시스템.',
        components: 'MCU, IGBT, 포토커플러, 산업용 커넥터',
      },
      {
        id: 'automotive-electronics',
        title: '자동차 전장',
        desc: '차체 제어, 배터리 관리 시스템(BMS), 차량용 조명 및 인포테인먼트 모듈.',
        components: '전력 MOSFET, CAN/LIN 트랜시버, 센서, MLCC',
      },
      {
        id: 'consumer-electronics',
        title: '소비자 가전',
        desc: '가전제품, 오디오/비디오 하드웨어 및 개인용 전자기기 대량 생산 라인.',
        components: 'PMIC, 메모리 IC, 칩 저항기, 커패시터',
      },
      {
        id: 'telecommunications',
        title: '통신 장비',
        desc: '네트워크 스위치, 기지국 하드웨어, 광 트랜시버 및 기업용 라우팅 장비.',
        components: '고속 인터페이스 IC, RF 인덕터, 발진기, 전원 모듈',
      },
      {
        id: 'medical-electronics',
        title: '의료용 전자기기',
        desc: '진단 장비, 환자 모니터링 하드웨어 및 임상·실험실 분석 기기.',
        components: '정밀 증폭기, 센서, 저잡음 LDO, MCU',
      },
      {
        id: 'smart-devices',
        title: '스마트 디바이스',
        desc: '스마트 홈 컨트롤러, 웨어러블 기기 및 지능형 상업용 단말기.',
        components: '무선 SoC, 센서, 배터리 관리 IC, 크리스탈',
      },
      {
        id: 'power-electronics',
        title: '전력 전자',
        desc: '스위칭 전원장치, 인버터, UPS 시스템 및 산업용 전력 변환 장치.',
        components: 'SiC/GaN 소자, MOSFET, 전력 인덕터, 정류기',
      },
      {
        id: 'iot-embedded',
        title: 'IoT 및 임베디드 시스템',
        desc: '엣지 게이트웨이, 산업용 텔레메트리 노드 및 맞춤형 임베디드 PCBA.',
        components: 'ARM MCU, NOR Flash, 인터페이스 IC, 커넥터',
      },
    ],
  },
  capabilities: {
    eyebrow: '공급 역량',
    title: '체계적인 B2B 소싱 및 무역 지원',
    subtitle:
      '제조기업, EMS 파트너 및 글로벌 부품 바이어를 위한 맞춤형 조달 커뮤니케이션.',
    configurableNote:
      '본 서비스 모듈은 PCD의 핵심 무역 및 소싱 방향에 따라 보수적으로 구성되었으며 미확인 인증·재고 수치를 포함하지 않습니다.',
    items: [
      {
        title: '멀티 브랜드 부품 소싱',
        desc: '요청하신 제조사 및 파트넘버 사양에 맞춰 능동 반도체와 수동 부품을 통합 조달합니다.',
      },
      {
        title: '전자부품 조달 프로세스',
        desc: '초기 단품 문의부터 공식 상업 견적 및 발주 조율까지 표준화된 RFQ 대응을 제공합니다.',
      },
      {
        title: 'BOM 소싱 지원',
        desc: 'PCBA 공장 및 엔지니어링 팀의 다품목 BOM 리스트 검토와 통합 견적을 지원합니다.',
      },
      {
        title: '대체 부품 소싱 지원',
        desc: '기존 부품의 리드타임 연장 또는 단종 시 핀 호환 및 기능 대체품 검토를 지원합니다.',
      },
      {
        title: '반도체 부품 공급',
        desc: 'IC, 마이크로컨트롤러, 전력관리, 메모리 및 디스크리트 전력 반도체 공급에 집중합니다.',
      },
      {
        title: '글로벌 무역 지원',
        desc: '해외 바이어를 위한 전문적인 영문/다국어 비즈니스 소통 및 수출 서류 협업을 제공합니다.',
      },
    ],
  },
  whyChoose: {
    eyebrow: '왜 PCD인가',
    title: '전자부품 소싱에 대한 전문적인 접근 방식.',
    headline: '글로벌 B2B 구매를 위한 명확하고 신뢰할 수 있는 소통',
    intro:
      '전문적인 커뮤니케이션, 정확한 제품 선정, 그리고 안정적인 공급 조율을 통해 고객에게 적합한 전자부품 소싱 솔루션을 연결합니다.',
    companyProfileTitle: 'Shenzhen Puchengda Electronics Co., Ltd. 소개',
    companyProfileBody:
      'PCD(선전 푸청다 일렉트로닉스)는 중국 선전에 기반을 둔 전자부품 국제 무역 및 소싱 기업입니다. 폭넓은 반도체 제품 및 전자부품 분야에 집중하며 전 세계 기업 고객의 소싱과 조달 수요를 지원하고 있습니다. 파트넘버, 수량 또는 BOM 요구사항을 제출해 주시면 성실히 검토하여 회신드리겠습니다.',
    pillars: [
      {
        title: '폭넓은 제품군',
        desc: '집적회로, MCU, 전력 반도체, 메모리 및 핵심 수동 소자 전반을 아우릅니다.',
      },
      {
        title: '실용적인 소싱 솔루션',
        desc: '실제 생산 일정과 엔지니어링 개발 주기에 맞춘 효율적인 RFQ 및 BOM 검토.',
      },
      {
        title: '고객 중심 서비스',
        desc: '부품 사양, 포장 형태 및 견적 진행 상황에 대한 신속하고 투명한 안내.',
      },
      {
        title: '글로벌 비즈니스 지향',
        desc: '미국, 유럽, 일본, 한국, 인도네시아 및 전 세계 구매팀을 위한 B2B 대응.',
      },
    ],
  },
  quality: {
    eyebrow: '품질 및 납품',
    title: '품질 의식과 안정적인 공급.',
    subtitle:
      '조달의 모든 단계에서 철저한 부품 정보 확인, 포장 관리 의식, 명확한 납품 소통을 지향합니다.',
    items: [
      {
        title: '제품 정보 검증',
        desc: '견적 전 파트넘버, 제조사 코드, 패키지 유형 및 데이터시트 사양을 교차 확인합니다.',
      },
      {
        title: '공급망 조율',
        desc: '소싱 채널과 고객사의 납품 일정이 원활히 맞물리도록 체계적으로 조율합니다.',
      },
      {
        title: '포장 요구사항 준수',
        desc: 'ESD 정전기 방지, 방습 포장 및 표준 릴/트레이/튜브 취급 기준을 유의합니다.',
      },
      {
        title: '국제 선적 조율',
        desc: '국제 물류 조건, 상업 송장 및 발송 진행 상황을 명확하게 공유합니다.',
      },
      {
        title: '지속적인 고객 소통',
        desc: '초기 RFQ 접수부터 최종 출하까지 사실에 기반한 적시 업데이트를 제공합니다.',
      },
    ],
    documentationSlotTitle: '품질 문서 및 검사 갤러리 (예약 영역)',
    documentationSlotDesc:
      '향후 공식 검증된 검사 보고서, 품질 관리 문서 및 물류 현장 사진을 업로드하기 위해 예약된 공간입니다.',
    documentationSlotStatus: '공식 자료 업로드 대기 중',
  },
  news: {
    eyebrow: '업계 동향',
    title: '반도체 및 조달 인사이트',
    subtitle:
      '반도체 구조, 부품 선정 기준 및 글로벌 소싱 트렌드를 다루는 샘플 아티클입니다.',
    demoBadge: 'DEMO / 샘플',
    readNote: '샘플 기사 요약 — 정식 오픈 시 실제 콘텐츠로 교체 가능합니다.',
    items: [
      {
        category: '반도체 산업',
        title: '반도체 산업 개요',
        summary:
          '로직 IC, 마이크로컨트롤러, 메모리 및 전력 반도체가 현대 산업·상업용 전자기기의 핵심 기반을 이루는 방식을 살펴봅니다.',
      },
      {
        category: '조달 지식',
        title: '전자부품 선정 가이드',
        summary:
          'BOM 소싱 시 구매 및 설계 팀이 확인해야 할 패키지 규격, 전압·온도 정격, 수명 주기 및 포장 형태.',
      },
      {
        category: '기술 인사이트',
        title: '전력 반도체 소자의 이해',
        summary:
          '스위칭 주파수, 효율 및 산업용 전력 변환 응용 분야에서의 MOSFET, IGBT, 와이드 밴드갭 소자 비교.',
      },
      {
        category: '시장 동향',
        title: '글로벌 전자부품 시장 트렌드',
        summary:
          '다지역 소싱 전략과 선제적 BOM 계획이 OEM 및 EMS 공장의 리드타임 변동 대응에 미치는 영향.',
      },
    ],
  },
  rfq: {
    eyebrow: '견적 요청 (RFQ)',
    title: '부품 조달 요구사항을 알려주세요.',
    subtitle:
      '파트넘버, 필요 수량 또는 BOM 파일을 보내주시면 담당 팀이 검토 후 회신드리겠습니다.',
    demoModeBanner:
      'DEMO 모드 — 기업 수신 이메일이 아직 설정되지 않았습니다. 제출 시 로컬 검증만 수행되며 실제 메일함으로 발송되지 않습니다.',
    workflowTitle: 'B2B 견적 진행 절차',
    workflowSteps: [
      '1. 파트넘버, 수량 입력 또는 BOM 파일 업로드.',
      '2. 소싱 팀의 사양 확인 및 공급 가능 여부 검토.',
      '3. 이메일을 통한 공식 상업 견적서 회신.',
      '4. 발주 확정 및 국제 물류·선적 조율.',
    ],
    currencyHintPrefix: '참고 통화:',
    currencyReferenceNote:
      '통화 선택은 참고 표시용이며 온라인 자동 결제나 실시간 환율 정산을 의미하지 않습니다.',
    requiredNote: '* 필수 입력 항목',
    privacyPlaceholder:
      '개인정보 안내(임시): 제출된 연락처 및 BOM 정보는 견적 검토 및 비즈니스 회신 목적으로만 사용됩니다.',
    fields: {
      fullName: '담당자 성함',
      companyName: '회사명',
      country: '국가 / 지역',
      businessEmail: '기업 이메일',
      partNumber: '파트넘버 / 모델명',
      quantity: '요청 수량',
      brand: '선호 브랜드',
      targetPrice: '목표 단가',
      deliveryDate: '희망 납기일',
      phone: '전화번호 / WhatsApp',
      bomFile: 'BOM 파일 첨부',
      notes: '추가 요청사항',
    },
    placeholders: {
      fullName: '예: 김민수 / Min-su Kim',
      companyName: '예: (주)샘플일렉트로닉스',
      country: '예: 대한민국 / 미국 / 일본',
      businessEmail: 'name@company.com',
      partNumber: '예: STM32F407VGT6 등',
      quantity: '예: 5,000 pcs',
      brand: '선택 사항: 선호 제조사',
      targetPrice: '선택 사항: 목표 단가',
      deliveryDate: '선택 사항: 희망 납기',
      phone: '선택 사항: 직통 전화 또는 WhatsApp',
      notes: '패키지 사양, RoHS 요구사항, 데이트 코드 또는 대체품 허용 여부 등...',
    },
    bomHint: '지원 형식: .xlsx, .xls, .csv, .pdf, .txt (최대 10MB)',
    bomSelected: '첨부된 파일:',
    bomClear: '삭제',
    submitButton: '견적 요청 제출',
    submittingButton: '제출 중...',
    errors: {
      required: '* 표시된 필수 항목을 모두 입력해 주세요.',
      invalidEmail: '유효한 기업 이메일 주소를 입력해 주세요.',
      invalidFileType: '지원하지 않는 파일 형식입니다 (.xlsx, .xls, .csv, .pdf, .txt만 허용).',
      fileTooLarge: '파일 크기가 10MB 제한을 초과했습니다.',
      submitFailed: '요청을 제출하지 못했습니다. 네트워크 또는 서버 상태를 확인해 주세요.',
    },
    successDemoTitle: 'DEMO 모드 — 로컬 검증 완료',
    successDemoBody:
      'DEMO MODE — Inquiry is not yet delivered to the business mailbox. (.env에 BUSINESS_EMAIL 및 SMTP 설정을 완료하면 실제 메일 발송이 활성화됩니다.)',
    successLiveTitle: '견적 요청이 성공적으로 접수되었습니다',
    successLiveBody:
      '감사합니다. 요청하신 내용이 담당 팀 메일로 전달되었으며, 검토 후 이메일로 회신드리겠습니다.',
    inquiryRefLabel: '접수 번호:',
    submitAnother: '새 견적 요청 작성',
  },
  contact: {
    eyebrow: '연락처 정보',
    title: 'PCD 비즈니스 문의',
    subtitle:
      '공식 확인된 직통 연락처는 확정 후 아래에 게시됩니다. 빠른 견적 문의는 상단 RFQ 양식을 이용해 주세요.',
    companyTitle: 'Shenzhen Puchengda Electronics Co., Ltd. (PCD)',
    labels: {
      email: '비즈니스 이메일',
      phone: '전화번호',
      whatsapp: 'WhatsApp',
      address: '회사 주소',
      wechat: 'WeChat',
    },
    pendingField: '확인 중 (추후 공개)',
    targetAudiencesTitle: '주요 고객 대상',
    targetAudiences: [
      '전자제품 제조사',
      'OEM / ODM 기업',
      'EMS 위탁생산 기업',
      'PCBA / SMT 공장',
      '전자부품 유통사',
      '전자부품 트레이더',
      'R&D 연구기관 및 엔지니어링 팀',
      '산업용 전자부품 구매 담당자',
    ],
  },
  footer: {
    description:
      'Global Electronic Components Sourcing & Supply — 전 세계 전자 제조사, 엔지니어링 팀 및 구매 전문가를 연결합니다.',
    productsHeading: '제품 카테고리',
    applicationsHeading: '적용 분야',
    contactHeading: '기업 및 연락처',
    socialHeading: '공식 채널',
    socialPlaceholder: '공식 소셜 계정은 추후 공개 예정입니다.',
    privacyPolicy: '개인정보 처리방침 (임시)',
    privacyModalTitle: '개인정보 처리방침 (출시 전 임시 안내)',
    privacyModalBody:
      '본 내용은 Shenzhen Puchengda Electronics Co., Ltd. (PCD) 웹사이트 정식 출시 전 임시 안내문입니다. 정식 오픈 전 주요 시장 규정에 맞춘 개인정보 및 쿠키 정책이 게시될 예정입니다.',
    closeModal: '닫기',
    copyright: '© 2026 PCD. All Rights Reserved.',
  },
};
