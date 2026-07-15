import { machiningFacts } from '@data/machiningFacts';

export const about = {
  eyebrow: 'LIFANについて',
  title: '精密機械加工に特化したOEMメーカー',
  intro: `${machiningFacts.companyNames.ja}は${machiningFacts.company.foundedYear}年に設立され、コアチームは20年以上の業界経験を有しています。図面検討、精密CNC加工、研削、表面処理手配、品質検査まで、国内外のお客様に一貫したサービスを提供します。`,
  proofTitle: '会社概要',
  proofPoints: [
    {
      label: '設立',
      value: `${machiningFacts.company.foundedYear}年`,
      description: '東莞を拠点に、国内外のお客様向けOEM加工を行っています。',
    },
    {
      label: '生産工場',
      value: `約${machiningFacts.company.workshopAreaSquareMeters} m²`,
      description:
        'CNC、ドリリング・タッピング、フライス、研削、補助加工設備を配置しています。',
    },
    {
      label: '人員体制',
      value: `約${machiningFacts.company.employeeCount}名`,
      description: 'CNCは2交代制で、試作、小ロット、量産に対応します。',
    },
    {
      label: 'コアチーム経験',
      value: `${machiningFacts.company.teamExperienceYears}年`,
      description: '高要求の精密部品と輸出向け納入に長年携わっています。',
    },
  ],
  positioningTitle: '事業領域',
  positioningBody:
    'LIFANは、図面と個別仕様に基づく精密機械加工会社です。自動化設備、ドローン、映像機器、ロボット、医療機器、自動車などの用途に対応し、設備、生産工程、検査記録を通じて安定した精密部品を供給します。',
  confirmTitle: 'サービス・生産概要',
  confirmItems: [
    '図面支給加工および現物サンプルからの検討',
    '単品試作、小ロット、量産に対応',
    'CNC生産は2交代制',
    '中国語・英語・日本語のウェブ情報とお問い合わせ対応',
  ],
  principlesTitle: 'サービス方針',
  principles: [
    {
      title: '図面から始める',
      description:
        '見積前に図面版数、材料、数量、重要寸法、表面処理、納期を確認し、認識差を減らします。',
    },
    {
      title: '品質を中心に考える',
      description:
        '初品、工程内抜取、最終検査を実施し、案件に応じて寸法・検査記録を提出します。',
    },
    {
      title: '実行可能な納期を守る',
      description:
        '材料、工程、設備負荷、数量を踏まえて納期を設定し、通常案件は7～15日を目安とします。',
    },
  ],
  workshopTitle: '工場・生産概要',
  workshopIntro:
    '東莞市道滘鎮の約1,000平方メートルの工場に、CNC、ドリリング・タッピング、フライス、研削、表面準備、検査設備を配置しています。',
  workshopItems: [
    {
      title: '生産工場',
      description: '約1,000平方メートル。CNCは2交代制で稼働します。',
    },
    {
      title: '加工設備',
      description:
        '850型CNC 5台と650型ドリリング・タッピング設備11台を主力としています。',
    },
    {
      title: '検査・品質',
      description: '画像測定、高さ、粗さ、硬さ、各種精密測定工具を使用します。',
    },
  ],
  flowTitle: 'お取引の流れ',
  flow: [
    '図面、材料、数量、表面処理条件を送付',
    '公差、形状、設備適合性、検査項目を検討',
    '加工工程、見積、納期、品質資料を確認',
    '試作または量産を手配し、検査・納入',
  ],
  ctaTitle: '図面や部品のご相談はありますか？',
  ctaText: `${machiningFacts.capabilities.drawingFormats.join('、')}形式の図面を、材料、数量、表面処理、希望納期とともに${machiningFacts.contact.email}へお送りください。`,
};
