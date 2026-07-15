import { machiningFacts } from '@data/machiningFacts';

export const common = {
  siteName: `${machiningFacts.brand} 精密加工`,
  title: `${machiningFacts.companyNames.ja} | 精密CNC加工`,
  description:
    '東莞力凡機電科技有限公司は、精密CNC加工、フライス加工、研削加工、カスタム金属部品のOEM製造を行い、自動化、ドローン、映像、ロボット、医療、自動車分野に対応しています。',
  nav: {
    home: 'ホーム',
    about: '会社案内',
    capabilities: '加工能力',
    equipment: '設備紹介',
    cases: '加工実績',
    quality: '品質管理',
    contact: 'お問い合わせ',
  },
  cta: {
    inquiry: '図面を送って見積依頼',
    capabilities: '加工能力を見る',
    contact: 'お問い合わせ',
    cases: '加工実績を見る',
  },
  pageIntro: {
    about:
      'LIFANの会社概要、生産規模、対応業界、チーム経験、お取引の流れをご紹介します。',
    capabilities:
      'CNCフライス、3軸・4軸加工、研削、穴あけ・タップ、材料、表面処理、試作から量産までの対応力をご紹介します。',
    equipment:
      'CNC、ドリリング・タッピング、フライス、研削、補助加工、検査設備の構成をご紹介します。',
    cases:
      'ステンレス製精密治具やカメラ関連部品の事例を、材料、数量、加工課題、品質管理の観点から匿名でご紹介します。',
    quality:
      '図面確認、初品検査、工程内抜取検査、最終検査の流れと検査記録により品質を管理します。',
    contact:
      '図面、材料、数量、表面処理、希望納期をお送りいただければ、加工可否と工程を検討します。',
  },
  placeholders: {
    card: '公開審査済みの工場・設備写真は、準備が整い次第更新します。',
    footerNote: '精密部品加工とOEM製造に対応しています。',
    contactEmail: `メール：${machiningFacts.contact.email}`,
    contactPhone: `電話：${machiningFacts.contact.phoneDisplay}`,
    contactAddress: `工場所在地：${machiningFacts.company.location.ja}`,
  },
};
