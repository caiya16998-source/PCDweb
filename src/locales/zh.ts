import type { TranslationSchema } from './types';

export const zhCN: TranslationSchema = {
  langName: '简体中文',
  nav: {
    home: '首页',
    products: '产品中心',
    brands: '合作品牌',
    applications: '应用场景',
    capabilities: '供应能力',
    about: '关于我们',
    news: '行业资讯',
    contact: '联系我们',
    requestQuote: '立即询价',
    languageLabel: '语言',
    currencyLabel: '参考币种',
  },
  hero: {
    badge: '深圳市普诚达电子有限公司 · 全球 B2B 电子元器件寻源平台',
    titleLine1: '可靠元器件，',
    titleLine2: '全球化供应。',
    subtitle: '您值得信赖的电子元器件寻源与供应链合作伙伴。',
    description:
      'PCD 专注于电子元器件的国际贸易、供应与寻源服务，连接全球客户与广泛的半导体及电子元器件解决方案。',
    ctaExplore: '浏览产品类别',
    ctaInquiry: '提交询价需求',
    marketsLabel: '重点服务全球 B2B 市场',
    markets: ['美国', '欧洲', '日本', '韩国', '印度尼西亚', '全球市场'],
    highlightCards: [
      {
        title: 'B2B RFQ 询价流程',
        desc: '提交型号、数量或 BOM 清单，由专业团队评估并反馈正式商务报价。',
      },
      {
        title: '多品类元器件覆盖',
        desc: '涵盖集成电路 IC、微控制器 MCU、功率半导体及各类被动元器件。',
      },
      {
        title: '独立分销与贸易供应',
        desc: '面向 OEM/ODM 制造商、EMS 工厂及研发团队提供透明高效的采购协同。',
      },
    ],
  },
  products: {
    eyebrow: '核心产品分类',
    title: '电子元器件与半导体产品体系',
    subtitle:
      '面向批量生产采购、工程打样与 BOM 配套的专业 B2B 元器件分类体系。',
    allCategories: '全部类别',
    viewProducts: '筛选示例',
    requestQuote: '申请报价',
    categories: {
      'integrated-circuits': {
        name: '集成电路 (ICs)',
        desc: '面向工业与商业电子设计的模拟、逻辑、接口、放大器及混合信号集成电路。',
      },
      microcontrollers: {
        name: '微控制器 (MCUs)',
        desc: '用于控制、自动化与智能设备架构的 8 位、16 位及 32 位嵌入式微控制器。',
      },
      'power-management-ics': {
        name: '电源管理芯片 (PMIC)',
        desc: 'DC-DC 转换器、LDO 稳压器、电池管理芯片及电压监控器件。',
      },
      'memory-components': {
        name: '存储器件',
        desc: '用于嵌入式与工业存储的 NOR/NAND Flash、EEPROM、SRAM 与 DRAM。',
      },
      'diodes-rectifiers': {
        name: '二极管与整流器',
        desc: '肖特基二极管、稳压管、TVS 保护器件、快恢复及整流桥器件。',
      },
      transistors: {
        name: '晶体管',
        desc: '双极型晶体管 (BJT)、小信号开关管及达林顿晶体管阵列。',
      },
      'mosfets-igbts': {
        name: 'MOSFET 与 IGBT',
        desc: '适用于开关电源与电机驱动系统的高效功率 MOSFET 及 IGBT 器件。',
      },
      'power-semiconductors': {
        name: '功率半导体',
        desc: '用于电能转换的 SiC/GaN 器件、晶闸管及大功率半导体组件。',
      },
      capacitors: {
        name: '电容器',
        desc: '满足商业与工业额定要求的 MLCC、铝电解、钽电容及薄膜电容。',
      },
      resistors: {
        name: '电阻器',
        desc: '厚膜/薄膜贴片电阻、电流采样电阻及精密电阻网络。',
      },
      inductors: {
        name: '电感器',
        desc: '屏蔽功率电感、磁珠、共模扼流圈及射频电感线圈。',
      },
      connectors: {
        name: '连接器',
        desc: '板对板、线对板、FPC/FFC 及工业 I/O 互连解决方案。',
      },
      sensors: {
        name: '传感器',
        desc: '温度、压力、电流、光学及 MEMS 运动传感元器件。',
      },
      'crystals-oscillators': {
        name: '晶振与振荡器',
        desc: '石英晶体、MEMS 振荡器、TCXO 及高精度时钟时序器件。',
      },
      'other-components': {
        name: '其他电子元器件',
        desc: '继电器、保险丝、光耦、开关及各类紧缺或停产配套元器件。',
      },
    },
    demoSectionTitle: '示例型号询价展示',
    demoNotice:
      'SAMPLE / DEMO 数据 — 仅用于界面布局与询价流程演示。真实供货状态与单价仅通过正式询盘报价提供。',
    demoBadge: 'SAMPLE / DEMO',
    tableHeaders: {
      partNumber: '器件型号',
      name: '器件描述',
      brand: '品牌（示例）',
      package: '封装形式',
      status: '供应模式',
      action: '操作',
    },
    availabilityRfq: '询价确认',
  },
  brands: {
    eyebrow: '寻源与分销范围',
    title: '经营品牌展示',
    subtitle:
      'PCD 作为独立电子元器件分销商与贸易供应商，依据客户 BOM 需求协调多品牌元器件寻源与供应。',
    complianceNote:
      '合规声明：当前全部品牌按独立分销与贸易供应方式处理，不宣称未经证实的官方授权代理或原厂合作资质。因公开店铺暂未完成在线核验，以下品牌槽位为可配置示例，后续可按实际经营目录增删。',
    sampleBadge: '可配置 / 示例',
    independentLabel: '独立贸易供应',
    inquireBrand: '品牌询价',
  },
  applications: {
    eyebrow: '行业应用场景',
    title: '服务全球电子制造与工业创新',
    subtitle:
      '为工业控制、汽车电子、医疗设备、通信与嵌入式系统领域的采购与研发团队提供元器件支持。',
    relatedComponentsLabel: '常用配套器件',
    items: [
      {
        id: 'industrial-automation',
        title: '工业自动化',
        desc: '对器件稳定性要求严苛的 PLC、伺服驱动器、工业机器人及自动化控制系统。',
        components: 'MCU、IGBT、光耦、工业连接器',
      },
      {
        id: 'automotive-electronics',
        title: '汽车电子',
        desc: '车身控制、电池管理系统 (BMS)、车灯模组及车载信息系统。',
        components: '功率 MOSFET、CAN/LIN 收发器、传感器、车规 MLCC',
      },
      {
        id: 'consumer-electronics',
        title: '消费电子',
        desc: '面向家用电器、音视频硬件及个人电子产品的大批量制造产线。',
        components: '电源管理 IC、存储芯片、贴片电阻、电容',
      },
      {
        id: 'telecommunications',
        title: '通信设备',
        desc: '网络交换机、通信基站硬件、光模块及企业级路由设备。',
        components: '高速接口 IC、射频电感、晶振、电源模块',
      },
      {
        id: 'medical-electronics',
        title: '医疗电子',
        desc: '诊断检测仪器、患者监护硬件及实验室分析设备。',
        components: '精密放大器、传感器、低噪声 LDO、MCU',
      },
      {
        id: 'smart-devices',
        title: '智能终端设备',
        desc: '智能家居控制器、可穿戴设备及商业智能终端硬件。',
        components: '无线 SoC、传感器、电池管理芯片、晶体',
      },
      {
        id: 'power-electronics',
        title: '电力电子',
        desc: '开关电源、逆变器、UPS 不间断电源及工业电能转换装置。',
        components: 'SiC/GaN 器件、MOSFET、功率电感、整流器',
      },
      {
        id: 'iot-embedded',
        title: '物联网与嵌入式系统',
        desc: '边缘计算网关、工业遥测节点及定制化嵌入式 PCBA 组件。',
        components: 'ARM MCU、NOR Flash、接口芯片、连接器',
      },
    ],
  },
  capabilities: {
    eyebrow: '供应能力',
    title: '专注 B2B 寻源与跨境贸易协同',
    subtitle:
      '为制造企业、EMS 工厂及国际采购商打造的规范化寻源与商务对接服务。',
    configurableNote:
      '以下模块基于 PCD 核心电子元器件贸易定位配置，不宣传未经核实的库存或认证承诺。',
    items: [
      {
        title: '多品牌元器件寻源',
        desc: '根据客户指定的原厂品牌与器件型号，统筹协调有源半导体及无源器件的寻源采购。',
      },
      {
        title: '电子元器件采购配套',
        desc: '从初期型号询价到正式商务报价及订单协同的标准化 RFQ 响应流程。',
      },
      {
        title: 'BOM 配单寻源支持',
        desc: '协助 PCBA 工厂及研发工程团队进行多料号 BOM 清单的汇总评估与报价。',
      },
      {
        title: '替代料号寻源',
        desc: '在主选型号交期延长或面临停产时，协助提供引脚兼容或功能替代型号的寻源参考。',
      },
      {
        title: '半导体器件供应',
        desc: '重点覆盖集成电路、微控制器、电源管理、存储芯片及分立功率器件。',
      },
      {
        title: '全球贸易与出口支持',
        desc: '面向海外采购商提供专业英文/多语种商务沟通与跨境发运协同。',
      },
    ],
  },
  whyChoose: {
    eyebrow: '为什么选择 PCD',
    title: '以专业严谨的方法开展电子元器件寻源。',
    headline: '为国际 B2B 采购提供清晰可靠的沟通体验',
    intro:
      '我们致力于通过专业的商务沟通、产品选型支持与供应链协同，为客户匹配合适的电子元器件寻源解决方案。',
    companyProfileTitle: '关于深圳市普诚达电子有限公司 (PCD)',
    companyProfileBody:
      'PCD（深圳市普诚达电子有限公司）是一家立足中国深圳的电子元器件贸易与寻源企业。我们专注于广泛的半导体产品及电子元器件业务，服务全球商业客户的寻源与采购需求。本网站旨在连接电子制造商、分销商、工程团队与专业采购人员，欢迎客户随时提交器件型号、需求数量或 BOM 清单，与我们展开进一步商务沟通。',
    pillars: [
      {
        title: '产品覆盖广泛',
        desc: '覆盖集成电路、微控制器、功率半导体、存储及各类核心被动元器件。',
      },
      {
        title: '务实寻源方案',
        desc: '围绕实际生产排期与研发打样节奏设计的 RFQ 与 BOM 评估流程。',
      },
      {
        title: '以客户为中心',
        desc: '针对器件规格、包装形式与报价进展提供及时、透明、实事求是的沟通反馈。',
      },
      {
        title: '全球化商业视野',
        desc: '重点面向美国、欧洲、日本、韩国、印度尼西亚及其他国际市场提供 B2B 服务。',
      },
    ],
  },
  quality: {
    eyebrow: '品质与交付',
    title: '品质意识，稳健交付。',
    subtitle:
      '在采购寻源的每一个环节坚持严谨的型号核验、规范的包装防护意识与清晰的交付沟通。',
    items: [
      {
        title: '产品信息核验',
        desc: '报价前仔细核对器件型号、原厂编码、封装规格与技术手册参数。',
      },
      {
        title: '供应链协同调度',
        desc: '围绕客户交期要求开展寻源渠道与交付计划的有序衔接。',
      },
      {
        title: '包装防护规范',
        desc: '注重静电防护 (ESD)、潮敏包装要求及标准卷盘/托盘/管装处理。',
      },
      {
        title: '国际发运协调',
        desc: '明确对齐国际物流方式、商业单证及发运节点通知。',
      },
      {
        title: '全流程客户沟通',
        desc: '从收到询盘到完成交付，保持真实、准时的进度同步。',
      },
    ],
    documentationSlotTitle: '质量文件与物流实景预留区',
    documentationSlotDesc:
      '此区域预留用于后续上传经公司正式确认的检测报告、质量管理文件及仓库物流实景照片。',
    documentationSlotStatus: '待上传正式企业素材',
  },
  news: {
    eyebrow: '行业资讯',
    title: '半导体与采购知识洞察',
    subtitle:
      '涵盖半导体器件概览、元器件选型与全球供应链趋势的示例专栏文章。',
    demoBadge: 'DEMO / 示例',
    readNote: '示例文章摘要 — 后续可替换为企业正式发布的行业资讯。',
    items: [
      {
        category: '半导体行业',
        title: '半导体行业概览',
        summary:
          '介绍逻辑芯片、微控制器、存储器与分立功率器件如何构成现代工业与商业电子系统的核心基础。',
      },
      {
        category: '采购知识',
        title: '电子元器件选型指南',
        summary:
          '采购与工程团队在 BOM 寻源过程中重点核查的参数：封装尺寸、耐压与温度等级、生命周期状态及包装形式。',
      },
      {
        category: '技术洞察',
        title: '认识功率半导体器件',
        summary:
          '对比 MOSFET、IGBT 及宽禁带功率半导体在开关频率、能效与工业电能转换场景中的特点。',
      },
      {
        category: '市场趋势',
        title: '全球电子元器件市场趋势',
        summary:
          '探讨跨区域寻源策略与前瞻性 BOM 规划如何帮助 OEM 与 EMS 工厂应对交期波动。',
      },
    ],
  },
  rfq: {
    eyebrow: '在线询价 (RFQ)',
    title: '欢迎沟通您的电子元器件采购需求。',
    subtitle:
      '请向我们发送您的器件型号、需求数量或 BOM 清单，我们的团队将及时评估并跟进报价。',
    demoModeBanner:
      'DEMO 模式 — 当前尚未配置真实企业接收邮箱。提交操作将在本地完成表单校验与流程测试，不会发送至真实业务邮箱。',
    workflowTitle: 'B2B 询价业务流程',
    workflowSteps: [
      '1. 提交器件型号、数量或上传 BOM 文件。',
      '2. 寻源团队核对规格并评估供货渠道。',
      '3. 通过邮件向您反馈正式商务报价。',
      '4. 确认合作后推进订单与国际发运协同。',
    ],
    currencyHintPrefix: '当前参考币种：',
    currencyReferenceNote:
      '币种切换仅作参考显示，不代表网站已开通在线收款或实时汇率结算。',
    requiredNote: '* 为必填项',
    privacyPlaceholder:
      '隐私提示（占位）：您提交的联系信息与 BOM 资料仅用于评估本次元器件询价与准备报价方案。',
    fields: {
      fullName: '联系人姓名',
      companyName: '公司名称',
      country: '国家 / 地区',
      businessEmail: '企业邮箱',
      partNumber: '器件型号 / 料号',
      quantity: '需求数量',
      brand: '指定品牌',
      targetPrice: '目标单价',
      deliveryDate: '要求交期',
      phone: '电话 / WhatsApp',
      bomFile: 'BOM 清单上传',
      notes: '补充要求说明',
    },
    placeholders: {
      fullName: '例如：张伟 / Alex Chen',
      companyName: '例如：深圳智造科技有限公司',
      country: '例如：中国 / 美国 / 德国 / 日本',
      businessEmail: 'name@company.com',
      partNumber: '例如：STM32F407VGT6 或多个料号',
      quantity: '例如：5,000 pcs',
      brand: '选填，优先品牌名称',
      targetPrice: '选填，目标采购单价',
      deliveryDate: '选填，期望交货日期',
      phone: '选填，联系电话或 WhatsApp',
      notes: '请填写封装要求、环保要求、批次年份或替代料接受情况等...',
    },
    bomHint: '支持格式：.xlsx, .xls, .csv, .pdf, .txt（最大 10MB）',
    bomSelected: '已选择文件：',
    bomClear: '移除',
    submitButton: '提交询价',
    submittingButton: '正在提交...',
    errors: {
      required: '请填写所有带 * 的必填字段。',
      invalidEmail: '请输入有效的企业电子邮箱地址。',
      invalidFileType: '不支持的文件格式，仅允许 .xlsx, .xls, .csv, .pdf, .txt。',
      fileTooLarge: '文件大小超过 10MB 限制。',
      submitFailed: '提交失败，请检查网络连接或后端服务状态。',
    },
    successDemoTitle: 'DEMO 模式 — 询盘已在本地完成校验',
    successDemoBody:
      'DEMO MODE — Inquiry is not yet delivered to the business mailbox.（演示模式：询盘尚未发送至真实企业邮箱。请在 .env 中配置 BUSINESS_EMAIL 与 SMTP 参数后启用正式发送。）',
    successLiveTitle: '询价提交成功',
    successLiveBody:
      '感谢您的询盘，您的采购需求已成功发送至我司业务邮箱，团队将尽快通过邮件与您联系。',
    inquiryRefLabel: '询盘参考号：',
    submitAnother: '继续提交新询价',
  },
  contact: {
    eyebrow: '联系方式',
    title: '联系 PCD 业务团队',
    subtitle:
      '经正式确认的直接联系方式将在核实后公布于下方；如需立即询价，请使用上方 RFQ 询价表单。',
    companyTitle: '深圳市普诚达电子有限公司 (PCD)',
    labels: {
      email: '业务邮箱',
      phone: '联系电话',
      whatsapp: 'WhatsApp',
      address: '公司地址',
      wechat: '微信 (WeChat)',
    },
    pendingField: '待公司确认补充',
    targetAudiencesTitle: '核心服务客户群体',
    targetAudiences: [
      '电子产品制造商',
      'OEM / ODM 研发制造企业',
      'EMS 电子制造服务商',
      'PCBA / SMT 贴片加工厂',
      '电子元器件分销商',
      '电子元器件贸易商',
      '研发机构与工程团队',
      '工业电子采购专业人员',
    ],
  },
  footer: {
    description:
      '全球电子元器件寻源与供应链合作伙伴 — 连接国际电子制造商、工程团队与专业采购人员。',
    productsHeading: '核心产品分类',
    applicationsHeading: '应用场景',
    contactHeading: '企业与联系',
    socialHeading: '社交媒体',
    socialPlaceholder: '官方社交账号待确认公布。',
    privacyPolicy: '隐私政策（占位）',
    privacyModalTitle: '隐私政策（上线前占位说明）',
    privacyModalBody:
      '此内容为深圳市普诚达电子有限公司 (PCD) 网站上线前的隐私政策占位说明。正式上线前将结合目标市场法规完善数据保护、Cookie 及询盘信息处理条款。',
    closeModal: '关闭',
    copyright: '© 2026 PCD. All Rights Reserved.',
  },
};
