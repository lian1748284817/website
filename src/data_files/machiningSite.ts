import heroImage from '@images/hero-image.avif';
import capabilitiesImage from '@images/features-image.avif';
import equipmentImage from '@images/automated-tools.avif';
import casesImage from '@images/product-image-main-1.avif';
import qualityImage from '@images/using-tools.avif';
import contactImage from '@images/construction-image.avif';

export type Locale = 'zh' | 'en' | 'ja';
export type RouteKey =
  | 'home'
  | 'about'
  | 'capabilities'
  | 'equipment'
  | 'cases'
  | 'quality'
  | 'contact';

export const locales: Locale[] = ['zh', 'en', 'ja'];

export const localeLabels: Record<Locale, string> = {
  zh: '中文',
  en: 'EN',
  ja: '日本語',
};

export const routeSegments: Record<Locale, Record<RouteKey, string>> = {
  zh: {
    home: '',
    about: 'about',
    capabilities: 'capabilities',
    equipment: 'equipment',
    cases: 'cases',
    quality: 'quality',
    contact: 'contact',
  },
  en: {
    home: '',
    about: 'about',
    capabilities: 'capabilities',
    equipment: 'equipment',
    cases: 'cases',
    quality: 'quality',
    contact: 'contact',
  },
  ja: {
    home: '',
    about: 'about',
    capabilities: 'capabilities',
    equipment: 'equipment',
    cases: 'cases',
    quality: 'quality',
    contact: 'contact',
  },
};

export function getLocaleFromPath(pathname: string): Locale {
  const firstSegment = pathname.split('/').filter(Boolean)[0];
  return locales.includes(firstSegment as Locale) ? (firstSegment as Locale) : 'zh';
}

export function getRouteKeyFromPath(pathname: string): RouteKey {
  const [, maybeLocale, maybeSegment] = pathname.split('/');
  const locale = locales.includes(maybeLocale as Locale)
    ? (maybeLocale as Locale)
    : 'zh';
  const segment = locales.includes(maybeLocale as Locale)
    ? maybeSegment || ''
    : maybeLocale || '';

  const match = Object.entries(routeSegments[locale]).find(
    ([, routeSegment]) => routeSegment === segment
  );

  return (match?.[0] as RouteKey | undefined) || 'home';
}

export function pathFor(locale: Locale, route: RouteKey): string {
  const segment = routeSegments[locale][route];
  return `/${locale}${segment ? `/${segment}` : ''}/`;
}

const sharedImages = {
  hero: heroImage,
  capabilities: capabilitiesImage,
  equipment: equipmentImage,
  cases: casesImage,
  quality: qualityImage,
  contact: contactImage,
};

export const siteContent = {
  zh: {
    siteName: '精密加工企业',
    title: '精密加工企业官网',
    description:
      '面向国内与海外客户的精密 CNC 加工企业展示网站，展示加工能力、设备、案例、质量控制与询价联系方式。',
    nav: {
      home: '首页',
      about: '关于我们',
      capabilities: '加工能力',
      equipment: '设备展示',
      cases: '案例展示',
      quality: '质量控制',
      contact: '联系我们',
    },
    cta: {
      inquiry: '发送图纸询价',
      capabilities: '查看加工能力',
      contact: '联系我们',
      cases: '查看案例',
    },
    home: {
      heroTitle: '精密 CNC 加工与高质量定制金属零件',
      heroSubtitle:
        '以真实设备、稳定工艺和清晰质量流程，服务自动化、机械设备、汽车零部件及其他精密制造需求。',
      advantagesTitle: '核心优势',
      capabilitiesTitle: '加工能力预览',
      equipmentTitle: '设备能力预览',
      casesTitle: '代表性案例预览',
      qualityTitle: '质量控制摘要',
      contactTitle: '发送图纸或需求，获取加工评估',
    },
    advantages: [
      '技术能力覆盖 CNC 铣削、车削与复杂结构件加工',
      '从图纸确认到最终检验的清晰质量流程',
      '以真实设备、车间与案例建立客户信任',
      '支持中文、英文、日文沟通与询价',
    ],
    capabilities: [
      'CNC 铣削',
      'CNC 车削',
      '车铣复合',
      '多轴加工',
      '材料与后处理',
      '小批量与批量生产',
    ],
    capabilityCards: [
      {
        title: 'CNC 铣削',
        description: '适用于板类、壳体、支架和复杂型腔零件的精密加工。',
      },
      {
        title: 'CNC 车削',
        description: '适用于轴类、套筒类、连接件和回转体零件的稳定加工。',
      },
      {
        title: '车铣复合',
        description: '用于减少装夹次数，提升复杂零件的一致性与加工效率。',
      },
      {
        title: '多轴加工',
        description: '用于复杂曲面、斜孔、异形结构等高要求零件，能力待确认后细化。',
      },
      {
        title: '材料与后处理',
        description: '材料、热处理、表面处理等范围需根据实际供应能力确认。',
      },
      {
        title: '小批量与批量生产',
        description: '支持样件、小批量和批量订单的加工展示，具体范围待确认。',
      },
    ],
    equipment: ['CNC 加工中心', 'CNC 车床', '检测设备', '通用量具'],
    equipmentPreview: [
      {
        category: '加工设备',
        name: 'CNC 加工中心',
        quantity: '数量待确认',
        purpose: '用于铣削、钻孔、攻牙和复杂结构件加工。',
      },
      {
        category: '加工设备',
        name: 'CNC 车床',
        quantity: '数量待确认',
        purpose: '用于轴类、套类和回转体零件加工。',
      },
      {
        category: '检测设备',
        name: '三坐标 / 高度规 / 粗糙度仪',
        quantity: '配置待确认',
        purpose: '用于尺寸、形位、表面质量等检测展示。',
      },
    ],
    cases: ['铝合金自动化设备零件', '不锈钢精密连接件', '复杂结构机加工件'],
    casePreview: [
      {
        title: '铝合金自动化设备零件',
        industry: '自动化设备',
        material: '铝合金',
        process: 'CNC 铣削',
        feature: '结构复杂、外观和装配面要求明确。',
      },
      {
        title: '不锈钢精密连接件',
        industry: '机械设备',
        material: '不锈钢',
        process: 'CNC 车削',
        feature: '尺寸稳定性和表面处理要求待确认。',
      },
      {
        title: '复杂结构机加工件',
        industry: '通用制造',
        material: '材料待确认',
        process: '多工序加工',
        feature: '多面加工、装夹方案和检测重点需结合图纸确认。',
      },
    ],
    qualitySteps: ['图纸确认', '首件检验', '过程抽检', '最终检验'],
    qualityWorkflow: [
      {
        step: '01',
        title: '图纸确认',
        description: '加工前确认图纸、材料、关键尺寸、公差和表面要求。',
      },
      {
        step: '02',
        title: '首件检验',
        description: '首件加工后检查关键尺寸，必要时调整工艺参数。',
      },
      {
        step: '03',
        title: '过程抽检',
        description: '批量加工过程中进行抽检，及时发现并处理偏差。',
      },
      {
        step: '04',
        title: '最终检验',
        description: '发货前检查尺寸、外观、数量和包装，记录方式待确认。',
      },
    ],
    pageIntro: {
      about:
        '这里用于介绍公司定位、工厂能力、服务理念、团队与车间照片。正式上线前需要替换为真实公司信息。',
      capabilities:
        '这里用于说明公司可提供的加工工艺、材料范围、生产特点与后处理能力。未确认能力保持占位表达。',
      equipment:
        '这里用于展示加工设备和检测设备。设备型号、数量、品牌、行程和精度需要由企业确认后填写。',
      cases:
        '这里用于展示代表性加工案例，按行业、材料和工艺组织。案例描述应避免泄露客户名称、图纸和敏感尺寸。',
      quality:
        '这里用于解释质量控制流程，用简单可信的行业表述展示图纸确认、过程检验和最终检验。',
      contact:
        '这里用于承接询价。第一版展示文件上传入口和图纸格式提示，但不实现真实后端上传。',
    },
    placeholders: {
      card:
        '占位内容。正式上线前请替换为已确认的公司、设备、案例或质量信息。',
      uploadTitle: '图纸 / 文件上传占位',
      uploadNote:
        '第一版暂不实现真实文件上传。上线前可引导客户通过邮箱发送图纸，后续如需要再接入后端上传。',
      footerNote: '当前为占位内容，等待企业资料确认后替换。',
      contactEmail: '邮箱：待确认',
      contactPhone: '电话：待确认',
      contactAddress: '地址：待确认',
    },
  },
  en: {
    siteName: 'Precision Machining',
    title: 'Precision Machining Company Website',
    description:
      'A multilingual display website for a precision CNC machining company, presenting capabilities, equipment, cases, quality control, and inquiry paths.',
    nav: {
      home: 'Home',
      about: 'About',
      capabilities: 'Capabilities',
      equipment: 'Equipment',
      cases: 'Cases',
      quality: 'Quality',
      contact: 'Contact',
    },
    cta: {
      inquiry: 'Send Drawings',
      capabilities: 'View Capabilities',
      contact: 'Contact Us',
      cases: 'View Cases',
    },
    home: {
      heroTitle: 'Precision CNC machining for custom metal parts',
      heroSubtitle:
        'A clear factory presentation for machining capability, real equipment, representative work, and practical drawing-based inquiries.',
      advantagesTitle: 'Core Advantages',
      capabilitiesTitle: 'Capabilities Preview',
      equipmentTitle: 'Equipment Preview',
      casesTitle: 'Representative Cases',
      qualityTitle: 'Quality Summary',
      contactTitle: 'Send drawings or requirements for review',
    },
    advantages: [
      'CNC milling, turning, and complex machined components',
      'A clear quality workflow from drawing review to final inspection',
      'Trust built through real equipment, workshop visuals, and cases',
      'Chinese, English, and Japanese inquiry communication',
    ],
    capabilities: [
      'CNC Milling',
      'CNC Turning',
      'Mill-Turn Machining',
      'Multi-Axis Machining',
      'Materials & Finishing',
      'Small-Batch & Batch Production',
    ],
    capabilityCards: [
      {
        title: 'CNC Milling',
        description:
          'For plates, housings, brackets, cavities, and precision structural parts.',
      },
      {
        title: 'CNC Turning',
        description:
          'For shafts, sleeves, connectors, and rotational components with stable output.',
      },
      {
        title: 'Mill-Turn Machining',
        description:
          'Reduces setups and supports consistency for complex machined components.',
      },
      {
        title: 'Multi-Axis Machining',
        description:
          'For complex surfaces, angled holes, and special structures once capability is confirmed.',
      },
      {
        title: 'Materials & Finishing',
        description:
          'Material and post-processing ranges should be confirmed before public launch.',
      },
      {
        title: 'Small-Batch & Batch Production',
        description:
          'Supports prototype, small-batch, and batch production presentation after confirmation.',
      },
    ],
    equipment: ['CNC Machining Centers', 'CNC Lathes', 'Inspection Equipment', 'Measuring Tools'],
    equipmentPreview: [
      {
        category: 'Machining',
        name: 'CNC Machining Centers',
        quantity: 'Quantity pending',
        purpose: 'Used for milling, drilling, tapping, and complex structural parts.',
      },
      {
        category: 'Machining',
        name: 'CNC Lathes',
        quantity: 'Quantity pending',
        purpose: 'Used for shafts, sleeves, and rotational components.',
      },
      {
        category: 'Inspection',
        name: 'CMM / Height Gauge / Roughness Tester',
        quantity: 'Configuration pending',
        purpose: 'Used to present dimensional, geometric, and surface-quality checks.',
      },
    ],
    cases: ['Aluminum automation component', 'Stainless precision connector', 'Complex structural machined part'],
    casePreview: [
      {
        title: 'Aluminum automation component',
        industry: 'Automation',
        material: 'Aluminum',
        process: 'CNC Milling',
        feature: 'Complex structure with clear appearance and assembly requirements.',
      },
      {
        title: 'Stainless precision connector',
        industry: 'Machinery',
        material: 'Stainless Steel',
        process: 'CNC Turning',
        feature: 'Dimensional stability and surface requirements pending confirmation.',
      },
      {
        title: 'Complex structural machined part',
        industry: 'General Manufacturing',
        material: 'Pending',
        process: 'Multi-Process Machining',
        feature: 'Multi-side machining and inspection points should be confirmed by drawing.',
      },
    ],
    qualitySteps: ['Drawing Review', 'First Article Check', 'In-Process Sampling', 'Final Inspection'],
    qualityWorkflow: [
      {
        step: '01',
        title: 'Drawing Review',
        description:
          'Confirm drawings, material, key dimensions, tolerances, and surface requirements before machining.',
      },
      {
        step: '02',
        title: 'First Article Check',
        description:
          'Check key dimensions after the first part and adjust process parameters when needed.',
      },
      {
        step: '03',
        title: 'In-Process Sampling',
        description:
          'Perform sampling during batch machining to detect and correct deviations promptly.',
      },
      {
        step: '04',
        title: 'Final Inspection',
        description:
          'Check dimensions, appearance, quantity, and packaging before shipment.',
      },
    ],
    pageIntro: {
      about:
        'This page will introduce the company, factory positioning, service philosophy, team, and workshop photos once confirmed.',
      capabilities:
        'This page will describe machining processes, material range, production characteristics, and post-processing capabilities without unsupported claims.',
      equipment:
        'This page will present machining and inspection equipment. Brand, model, quantity, travel, and precision values require confirmation.',
      cases:
        'This page will present representative machining cases organized by industry, material, and process while protecting customer privacy.',
      quality:
        'This page will explain a credible quality-control workflow covering drawing review, process inspection, and final inspection.',
      contact:
        'This page will support inquiries. Version one shows a drawing upload entry and file-format guidance without backend upload handling.',
    },
    placeholders: {
      card:
        'Placeholder content. Replace with confirmed company, equipment, case, or quality information before launch.',
      uploadTitle: 'Drawing / file upload placeholder',
      uploadNote:
        'Upload handling is intentionally not implemented in version one. The final site should guide customers to send drawings by email until a backend is added.',
      footerNote: 'Placeholder content pending confirmation.',
      contactEmail: 'Email: To be confirmed',
      contactPhone: 'Phone: To be confirmed',
      contactAddress: 'Address: To be confirmed',
    },
  },
  ja: {
    siteName: '精密加工企業',
    title: '精密加工企業サイト',
    description:
      '精密 CNC 加工会社向けの多言語コーポレートサイト。加工能力、設備、実績、品質管理、お問い合わせ導線を表示します。',
    nav: {
      home: 'ホーム',
      about: '会社案内',
      capabilities: '加工能力',
      equipment: '設備紹介',
      cases: '実績紹介',
      quality: '品質管理',
      contact: 'お問い合わせ',
    },
    cta: {
      inquiry: '図面を送る',
      capabilities: '加工能力を見る',
      contact: 'お問い合わせ',
      cases: '実績を見る',
    },
    home: {
      heroTitle: '高品質なカスタム金属部品の精密 CNC 加工',
      heroSubtitle:
        '実際の設備、安定した加工技術、明確な品質管理フローにより、国内外のお客様の加工相談に対応します。',
      advantagesTitle: '主な強み',
      capabilitiesTitle: '加工能力',
      equipmentTitle: '設備概要',
      casesTitle: '代表実績',
      qualityTitle: '品質管理',
      contactTitle: '図面や要求事項を送って相談する',
    },
    advantages: [
      'CNC フライス、旋盤、複雑形状部品の加工に対応',
      '図面確認から最終検査までの明確な品質管理',
      '実設備、工場写真、実績紹介による信頼形成',
      '中国語、英語、日本語での問い合わせ対応',
    ],
    capabilities: [
      'CNC フライス',
      'CNC 旋盤',
      '複合加工',
      '多軸加工',
      '材料と表面処理',
      '小ロットと量産対応',
    ],
    capabilityCards: [
      {
        title: 'CNC フライス',
        description: 'プレート、筐体、ブラケット、複雑なポケット形状の加工に対応します。',
      },
      {
        title: 'CNC 旋盤',
        description: 'シャフト、スリーブ、接続部品など回転体部品の安定加工に適しています。',
      },
      {
        title: '複合加工',
        description: '段取り回数を減らし、複雑部品の一貫性と加工効率を高めます。',
      },
      {
        title: '多軸加工',
        description: '複雑曲面、斜め穴、特殊形状などは能力確認後に詳細化します。',
      },
      {
        title: '材料と表面処理',
        description: '対応材料、熱処理、表面処理の範囲は実際の対応能力に合わせて確認します。',
      },
      {
        title: '小ロットと量産対応',
        description: '試作、小ロット、量産対応の範囲は確認済み情報に基づき掲載します。',
      },
    ],
    equipment: ['CNC マシニングセンター', 'CNC 旋盤', '検査設備', '測定工具'],
    equipmentPreview: [
      {
        category: '加工設備',
        name: 'CNC マシニングセンター',
        quantity: '台数確認中',
        purpose: 'フライス、穴あけ、タップ、複雑構造部品の加工に使用します。',
      },
      {
        category: '加工設備',
        name: 'CNC 旋盤',
        quantity: '台数確認中',
        purpose: 'シャフト、スリーブ、回転体部品の加工に使用します。',
      },
      {
        category: '検査設備',
        name: '三次元測定機 / ハイトゲージ / 粗さ測定器',
        quantity: '構成確認中',
        purpose: '寸法、幾何公差、表面品質の検査紹介に使用します。',
      },
    ],
    cases: ['アルミ自動化設備部品', 'ステンレス精密接続部品', '複雑形状の切削加工部品'],
    casePreview: [
      {
        title: 'アルミ自動化設備部品',
        industry: '自動化設備',
        material: 'アルミ',
        process: 'CNC フライス',
        feature: '複雑構造で、外観面と組付け面の要求があります。',
      },
      {
        title: 'ステンレス精密接続部品',
        industry: '機械設備',
        material: 'ステンレス',
        process: 'CNC 旋盤',
        feature: '寸法安定性と表面要求は確認後に記載します。',
      },
      {
        title: '複雑形状の切削加工部品',
        industry: '一般製造',
        material: '確認中',
        process: '複数工程加工',
        feature: '多面加工、段取り、検査ポイントは図面確認後に整理します。',
      },
    ],
    qualitySteps: ['図面確認', '初品検査', '工程内検査', '最終検査'],
    qualityWorkflow: [
      {
        step: '01',
        title: '図面確認',
        description: '加工前に図面、材料、重要寸法、公差、表面要求を確認します。',
      },
      {
        step: '02',
        title: '初品検査',
        description: '初品加工後に重要寸法を確認し、必要に応じて加工条件を調整します。',
      },
      {
        step: '03',
        title: '工程内検査',
        description: '量産加工中に抜き取り検査を行い、偏差を早期に発見します。',
      },
      {
        step: '04',
        title: '最終検査',
        description: '出荷前に寸法、外観、数量、梱包を確認します。',
      },
    ],
    pageIntro: {
      about:
        '会社概要、工場の位置づけ、サービス方針、チーム、工場写真を掲載するページです。正式情報は確認後に差し替えます。',
      capabilities:
        '加工工程、対応材料、生産特性、後処理能力を説明するページです。未確認の能力は断定しません。',
      equipment:
        '加工設備と検査設備を紹介するページです。メーカー、型式、台数、ストローク、精度は確認後に掲載します。',
      cases:
        '業界、材料、加工方法ごとに代表実績を紹介するページです。顧客名、図面、機密寸法は掲載しません。',
      quality:
        '図面確認、工程検査、最終検査を中心に、信頼できる品質管理フローを説明するページです。',
      contact:
        '問い合わせ用ページです。第一版では図面アップロード欄の表示とファイル形式案内のみを行い、実アップロードは実装しません。',
    },
    placeholders: {
      card:
        '仮の内容です。公開前に、確認済みの会社情報、設備情報、実績、品質情報へ差し替えてください。',
      uploadTitle: '図面 / ファイルアップロード欄（仮）',
      uploadNote:
        '第一版では実際のアップロード機能は実装しません。バックエンドを追加するまでは、メールで図面を送付する案内にします。',
      footerNote: '現在は仮情報です。企業情報の確認後に差し替えます。',
      contactEmail: 'メール：確認中',
      contactPhone: '電話：確認中',
      contactAddress: '住所：確認中',
    },
  },
} as const;

export const pageImages = sharedImages;
