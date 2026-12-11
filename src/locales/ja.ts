import type { TranslationSchema } from './types';

export const ja: TranslationSchema = {
  langName: '日本語',
  nav: {
    home: 'ホーム',
    products: '製品情報',
    brands: '取扱ブランド',
    applications: '適用分野',
    capabilities: '供給体制',
    about: '会社概要',
    news: '業界情報',
    contact: 'お問い合わせ',
    requestQuote: 'お見積り依頼',
    languageLabel: '言語',
    currencyLabel: '参考通貨',
  },
  hero: {
    badge: 'Shenzhen Puchengda Electronics Co., Ltd. · B2B電子部品調達プラットフォーム',
    titleLine1: 'Reliable Components.',
    titleLine2: 'Global Supply.',
    subtitle: '電子部品の調達・供給における信頼できるグローバルパートナー。',
    description:
      'PCDは半導体および電子部品の国際貿易・調達・供給に特化し、世界中の法人顧客に幅広い部品調達ソリューションを提供します。',
    ctaExplore: '製品カテゴリーを見る',
    ctaInquiry: '見積りを依頼する',
    marketsLabel: '主な対象市場',
    markets: ['米国', '欧州', '日本', '韓国', 'インドネシア', 'グローバル市場'],
    highlightCards: [
      {
        title: 'B2B RFQ 見積りワークフロー',
        desc: '型番・数量またはBOMリストをお送りいただければ、担当チームが内容を確認しお見積りします。',
      },
      {
        title: '幅広い部品カテゴリー',
        desc: 'ICチップ、MCU、パワー半導体、メモリから各種受動部品まで幅広く対応。',
      },
      {
        title: '独立系ディストリビューション',
        desc: 'OEM/ODMメーカー、EMS工場、研究開発チーム向けの透明性の高い調達支援。',
      },
    ],
  },
  products: {
    eyebrow: '主要製品カテゴリー',
    title: '電子部品・半導体ポートフォリオ',
    subtitle:
      '量産調達、試作開発、BOM一括調達を支援する体系的なB2B製品カテゴリー。',
    allCategories: 'すべて表示',
    viewProducts: 'サンプル表示',
    requestQuote: '見積り依頼',
    categories: {
      'integrated-circuits': {
        name: '集積回路 (ICs)',
        desc: '産業・商業機器向けのアナログ、ロジック、インターフェース、オペアンプおよびミックスドシグナルIC。',
      },
      microcontrollers: {
        name: 'マイクロコントローラ (MCUs)',
        desc: '制御、自動化、スマート機器設計向けの8ビット・16ビット・32ビット組込みMCU。',
      },
      'power-management-ics': {
        name: '電源管理IC (PMIC)',
        desc: 'DC-DCコンバータ、LDOレギュレータ、バッテリー管理IC、電圧監視IC。',
      },
      'memory-components': {
        name: 'メモリ部品',
        desc: '組込みおよび産業用ストレージ向けのNOR/NANDフラッシュ、EEPROM、SRAM、DRAM。',
      },
      'diodes-rectifiers': {
        name: 'ダイオード・整流器',
        desc: 'ショットキー、ツェナー、TVS保護ダイオード、ファストリカバリおよびブリッジ整流器。',
      },
      transistors: {
        name: 'トランジスタ',
        desc: 'バイポーラトランジスタ (BJT)、小信号スイッチ、ダーリントントランジスタアレイ。',
      },
      'mosfets-igbts': {
        name: 'MOSFET・IGBT',
        desc: 'スイッチング電源やモーター駆動システム向けの高効率パワーMOSFETおよびIGBT。',
      },
      'power-semiconductors': {
        name: 'パワー半導体',
        desc: '電力変換向けのSiC/GaNデバイス、サイリスタおよび高電力半導体モジュール。',
      },
      capacitors: {
        name: 'コンデンサ',
        desc: '商業・産業定格に対応したMLCC、アルミ電解、タンタル、フィルムコンデンサ。',
      },
      resistors: {
        name: '抵抗器',
        desc: '厚膜・薄膜チップ抵抗器、電流検出用シャント抵抗、高精度抵抗ネットワーク。',
      },
      inductors: {
        name: 'インダクタ',
        desc: 'シールドパワーインダクタ、フェライトビーズ、コモンモードチョーク、RFコイル。',
      },
      connectors: {
        name: 'コネクタ',
        desc: '基板対基板、電線対基板、FPC/FFC、産業用I/Oインターコネクト部品。',
      },
      sensors: {
        name: 'センサ',
        desc: '温度、圧力、電流、光学およびMEMSモーションセンシング部品。',
      },
      'crystals-oscillators': {
        name: '水晶振動子・発振器',
        desc: '水晶振動子、MEMS発振器、TCXOおよび各種クロックタイミング部品。',
      },
      'other-components': {
        name: 'その他電子部品',
        desc: 'リレー、ヒューズ、フォトカプラ、スイッチ、入手困難なレガシー電子部品。',
      },
    },
    demoSectionTitle: 'サンプル部品 見積りデモンストレーション',
    demoNotice:
      'SAMPLE / DEMO データ — レイアウトおよびRFQフロー確認用のサンプルです。実際の在庫状況・単価は正式なお見積り時にご案内します。',
    demoBadge: 'SAMPLE / DEMO',
    tableHeaders: {
      partNumber: '型番',
      name: '部品概要',
      brand: 'ブランド（サンプル）',
      package: 'パッケージ',
      status: '供給形態',
      action: '操作',
    },
    availabilityRfq: 'お見積りにて確認',
  },
  brands: {
    eyebrow: '調達・流通範囲',
    title: 'ブランド供給ディレクトリ',
    subtitle:
      'PCDは独立系電子部品ディストリビューターおよび貿易サプライヤーとして、お客様のBOM要件に応じたマルチブランド調達を調整します。',
    complianceNote:
      'ご注意：掲載ブランドはすべて独立流通・貿易ルートによる供給であり、未確認の正規代理店・公式パートナー資格を主張するものではありません。以下は公式カタログ確認前の設定可能なサンプル枠です。',
    sampleBadge: '設定可能 / サンプル',
    independentLabel: '独立系貿易供給',
    inquireBrand: 'ブランド照会',
  },
  applications: {
    eyebrow: '主な適用分野',
    title: '世界のエレクトロニクス製造を支える',
    subtitle:
      '産業自動化、車載電子、医療機器、通信、組込みシステム分野の調達・設計チームをサポートします。',
    relatedComponentsLabel: '主要関連部品',
    items: [
      {
        id: 'industrial-automation',
        title: '産業オートメーション',
        desc: '長期安定供給が求められるPLC、サーボドライブ、産業用ロボット、制御システム。',
        components: 'MCU、IGBT、フォトカプラ、産業用コネクタ',
      },
      {
        id: 'automotive-electronics',
        title: '車載エレクトロニクス',
        desc: 'ボディ制御、バッテリー管理システム (BMS)、車載照明、インフォテインメント機器。',
        components: 'パワーMOSFET、CAN/LINトランシーバ、センサ、MLCC',
      },
      {
        id: 'consumer-electronics',
        title: '民生用電子機器',
        desc: '家電製品、AV機器、パーソナルエレクトロニクスの量産製造ライン。',
        components: 'PMIC、メモリIC、チップ抵抗器、コンデンサ',
      },
      {
        id: 'telecommunications',
        title: '通信・ネットワーク機器',
        desc: 'ネットワークスイッチ、基地局ハードウェア、光トランシーバ、エンタープライズルータ。',
        components: '高速I/O IC、RFインダクタ、発振器、電源モジュール',
      },
      {
        id: 'medical-electronics',
        title: '医療用電子機器',
        desc: '診断装置、患者モニタリング機器、臨床・理化学分析機器。',
        components: '高精度アンプ、センサ、低ノイズLDO、MCU',
      },
      {
        id: 'smart-devices',
        title: 'スマートデバイス',
        desc: 'スマートホーム制御機器、ウェアラブル端末、インテリジェント商業端末。',
        components: '無線SoC、センサ、バッテリー管理IC、水晶部品',
      },
      {
        id: 'power-electronics',
        title: 'パワーエレクトロニクス',
        desc: 'スイッチング電源、インバータ、UPS装置、産業用電力変換システム。',
        components: 'SiC/GaNデバイス、MOSFET、パワーインダクタ、整流器',
      },
      {
        id: 'iot-embedded',
        title: 'IoT・組込みシステム',
        desc: 'エッジゲートウェイ、産業用テレメトリノード、カスタム組込みPCBA基板。',
        components: 'ARM MCU、NORフラッシュ、インターフェースIC、コネクタ',
      },
    ],
  },
  capabilities: {
    eyebrow: '供給能力',
    title: 'B2B電子部品調達と貿易サポート',
    subtitle:
      '製造業、EMSプロバイダー、国際バイヤー向けに最適化された調達コーディネーション。',
    configurableNote:
      '本セクションはPCDの貿易・調達事業方針に基づき構成されており、未確認の在庫・認証実績は掲載しておりません。',
    items: [
      {
        title: 'マルチブランド部品調達',
        desc: 'ご指定のメーカー・型番に基づき、能動半導体から受動部品まで横断的に調達を調整します。',
      },
      {
        title: '電子部品調達プロセス',
        desc: '初期の型番照会から正式見積り作成、発注調整まで一貫したRFQ対応を実施します。',
      },
      {
        title: 'BOM一括調達サポート',
        desc: 'PCBA工場や設計チームの複数品番にわたるBOMリスト確認と見積り作成を支援します。',
      },
      {
        title: '代替部品の提案支援',
        desc: '標準品目の長納期化や生産終了時に、ピン互換・機能互換の代替候補調査を支援します。',
      },
      {
        title: '半導体コンポーネント供給',
        desc: 'IC、MCU、電源管理、メモリ、ディスクリートパワー半導体の供給に注力しています。',
      },
      {
        title: 'グローバル貿易サポート',
        desc: '海外バイヤー向けの専門的な商務コミュニケーションおよび輸出手続きの調整を行います。',
      },
    ],
  },
  whyChoose: {
    eyebrow: 'PCDが選ばれる理由',
    title: '電子部品調達に対するプロフェッショナルなアプローチ。',
    headline: '国際B2B調達の透明性と確実性を重視',
    intro:
      '専門的なコミュニケーション、適切な製品選定、そして円滑な供給調整を通じて、お客様に最適な電子部品調達ソリューションをご提案します。',
    companyProfileTitle: 'Shenzhen Puchengda Electronics Co., Ltd. について',
    companyProfileBody:
      'PCD（深圳市普誠達電子有限公司）は、中国・深圳を拠点とする電子部品の国際貿易・調達企業です。幅広い半導体製品および電子部品を取り扱い、世界中の法人顧客の調達ニーズにお応えしています。電子機器メーカー、ディストリビューター、設計チーム、購買ご担当者様からの型番・数量・BOMリストでのお問い合わせを心よりお待ちしております。',
    pillars: [
      {
        title: '幅広い製品領域',
        desc: '集積回路、MCU、パワー半導体、メモリおよび主要受動部品まで幅広くカバー。',
      },
      {
        title: '実践的な調達ソリューション',
        desc: '実際の製造スケジュールや試作工程に即した柔軟なRFQ・BOM確認フロー。',
      },
      {
        title: '顧客本位のサービス',
        desc: '部品仕様、梱包形態、見積り進捗に関する迅速かつ正確な情報共有。',
      },
      {
        title: 'グローバルビジネス志向',
        desc: '米国、欧州、日本、韓国、インドネシアをはじめとする世界各地域の購買部門に対応。',
      },
    ],
  },
  quality: {
    eyebrow: '品質と配送',
    title: '品質意識と確実な供給体制。',
    subtitle:
      '調達のあらゆる段階において、正確な製品情報確認、適切な梱包管理、誠実なコミュニケーションを徹底します。',
    items: [
      {
        title: '製品情報の事前確認',
        desc: '見積り前に型番、メーカーコード、パッケージ形状、データシート仕様を精査します。',
      },
      {
        title: 'サプライチェーン調整',
        desc: '調達ルートとお客様の納入スケジュールとの計画的な連携を行います。',
      },
      {
        title: '梱包要件への配慮',
        desc: 'ESD静電気対策、防湿梱包、リール・トレイ・チューブ等の標準梱包形態に配慮します。',
      },
      {
        title: '国際出荷の調整',
        desc: '国際輸送条件、コマーシャルインボイス、出荷状況の明確な連絡を実施します。',
      },
      {
        title: '円滑な顧客コミュニケーション',
        desc: 'RFQ受領から出荷完了まで、事実に基づいたタイムリーな状況報告を行います。',
      },
    ],
    documentationSlotTitle: '品質文書・検査ギャラリー（予約枠）',
    documentationSlotDesc:
      '正式な検査報告書、品質管理資料、倉庫・物流写真を今後掲載するための専用スペースです。',
    documentationSlotStatus: '公式素材アップロード待ち',
  },
  news: {
    eyebrow: '業界情報',
    title: '半導体知識・市場インサイト',
    subtitle:
      '半導体アーキテクチャ、部品選定、グローバル調達の基礎を解説するサンプル記事です。',
    demoBadge: 'DEMO / サンプル',
    readNote: 'サンプル記事概要 — 公開時に正式な記事へ差し替え可能です。',
    items: [
      {
        category: '半導体業界',
        title: '半導体業界の概要',
        summary:
          'ロジックIC、マイクロコントローラ、メモリ、パワー半導体が現代の産業・民生機器をどのように支えているかを解説します。',
      },
      {
        category: '調達ノウハウ',
        title: '電子部品選定ガイド',
        summary:
          'BOM調達時に設計・購買部門が確認すべきパッケージ形状、定格電圧・温度、ライフサイクル、梱包仕様のポイント。',
      },
      {
        category: '技術インサイト',
        title: 'パワー半導体デバイスの基礎知識',
        summary:
          'MOSFET、IGBT、次世代ワイドバンドギャップ半導体におけるスイッチング周波数と電力変換効率の比較。',
      },
      {
        category: '市場動向',
        title: '世界の電子部品市場トレンド',
        summary:
          '複数地域からの調達戦略と計画的なBOM管理が、リードタイム変動への対応力を高める仕組みについて。',
      },
    ],
  },
  rfq: {
    eyebrow: 'お見積り依頼 (RFQ)',
    title: '電子部品の調達要件をお聞かせください。',
    subtitle:
      'ご希望の型番、数量、またはBOMリストをお送りください。担当チームが内容を確認のうえご連絡いたします。',
    demoModeBanner:
      'DEMO モード — 法人受信メールアドレスが未設定のため、送信テストはローカル検証モードで動作し、実際のメールボックスには配信されません。',
    workflowTitle: 'B2B お見積りの流れ',
    workflowSteps: [
      '1. 型番・数量の入力、またはBOMファイルをアップロード。',
      '2. 調達チームが仕様および供給ルートを確認。',
      '3. メールにて正式な商務お見積りを送付。',
      '4. ご発注および国際出荷の手配を進行。',
    ],
    currencyHintPrefix: '参考通貨：',
    currencyReferenceNote:
      '通貨選択は参考表示用であり、オンライン決済やリアルタイム為替換算を行うものではありません。',
    requiredNote: '* 必須項目',
    privacyPlaceholder:
      'プライバシー案内（仮）：ご入力いただいた連絡先およびBOM情報は、お見積り作成および商務連絡のみに使用いたします。',
    fields: {
      fullName: 'ご担当者名',
      companyName: '貴社名',
      country: '国・地域',
      businessEmail: '法人メールアドレス',
      partNumber: '部品型番 / モデル',
      quantity: '必要数量',
      brand: 'ご希望ブランド',
      targetPrice: '目標単価',
      deliveryDate: '希望納期',
      phone: '電話番号 / WhatsApp',
      bomFile: 'BOMファイル添付',
      notes: 'その他ご要望',
    },
    placeholders: {
      fullName: '例：山田 太郎 / Taro Yamada',
      companyName: '例：株式会社サンプルエレクトロニクス',
      country: '例：日本 / 米国 / ドイツ',
      businessEmail: 'name@company.co.jp',
      partNumber: '例：STM32F407VGT6 など',
      quantity: '例：5,000 pcs',
      brand: '任意：ご希望メーカー名',
      targetPrice: '任意：目標単価',
      deliveryDate: '任意：ご希望納期',
      phone: '任意：直通電話またはWhatsApp',
      notes: 'パッケージ指定、RoHS要件、デートコード条件、代替品可否など...',
    },
    bomHint: '対応形式：.xlsx, .xls, .csv, .pdf, .txt（最大 10MB）',
    bomSelected: '添付ファイル：',
    bomClear: '削除',
    submitButton: '見積りを送信する',
    submittingButton: '送信中...',
    errors: {
      required: '* の付いた必須項目をすべてご入力ください。',
      invalidEmail: '有効なメールアドレスをご入力ください。',
      invalidFileType: '未対応のファイル形式です（.xlsx, .xls, .csv, .pdf, .txt のみ対応）。',
      fileTooLarge: 'ファイルサイズが上限の 10MB を超えています。',
      submitFailed: '送信に失敗しました。通信環境またはサーバー状態をご確認ください。',
    },
    successDemoTitle: 'DEMO モード — ローカル検証完了',
    successDemoBody:
      'DEMO MODE — Inquiry is not yet delivered to the business mailbox.（デモモードのため実際の受信箱には送信されていません。.env に BUSINESS_EMAIL と SMTP を設定すると本送信が有効になります。）',
    successLiveTitle: 'お見積り依頼を受け付けました',
    successLiveBody:
      'お問い合わせありがとうございます。ご依頼内容は担当チームへ送信されました。追ってメールにてご連絡いたします。',
    inquiryRefLabel: '参照番号：',
    submitAnother: '新しい見積りを依頼する',
  },
  contact: {
    eyebrow: '連絡先情報',
    title: 'PCD へのお問い合わせ',
    subtitle:
      '公式に確認された直通連絡先は確定次第こちらに掲載されます。お急ぎのお見積りは上のRFQフォームをご利用ください。',
    companyTitle: 'Shenzhen Puchengda Electronics Co., Ltd. (PCD)',
    labels: {
      email: '法人メール',
      phone: '電話番号',
      whatsapp: 'WhatsApp',
      address: '所在地',
      wechat: 'WeChat',
    },
    pendingField: '確認中・公開準備中',
    targetAudiencesTitle: '主な取引先対象',
    targetAudiences: [
      '電子機器メーカー',
      'OEM / ODM 企業',
      'EMS 受託製造企業',
      'PCBA / SMT 実装工場',
      '電子部品ディストリビューター',
      '電子部品トレーダー',
      '研究開発機関・設計チーム',
      '産業用電子部品バイヤー',
    ],
  },
  footer: {
    description:
      'Global Electronic Components Sourcing & Supply — 世界の電子機器メーカー、設計チーム、購買プロフェッショナルをつなぐ調達パートナー。',
    productsHeading: '製品カテゴリー',
    applicationsHeading: '適用分野',
    contactHeading: '企業・連絡先',
    socialHeading: '公式チャネル',
    socialPlaceholder: '公式SNSアカウントは準備中です。',
    privacyPolicy: 'プライバシーポリシー（仮）',
    privacyModalTitle: 'プライバシーポリシー（公開前プレースホルダー）',
    privacyModalBody:
      '本内容は Shenzhen Puchengda Electronics Co., Ltd. (PCD) サイト公開前の仮記載です。正式公開前に対象地域の個人情報保護法制に準拠した規約を掲載します。',
    closeModal: '閉じる',
    copyright: '© 2026 PCD. All Rights Reserved.',
  },
};
