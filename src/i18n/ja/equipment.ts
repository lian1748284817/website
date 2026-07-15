import { machiningFacts } from '@data/machiningFacts';

export const equipment = {
  eyebrow: '設備紹介',
  title: '精密加工と安定した量産を支える設備体制',
  intro: `主力設備として850型CNCを${machiningFacts.equipment.cnc850Count}台、650型ドリリング・タッピング設備を${machiningFacts.equipment.drillTap650Count}台配置し、フライス、研削、サンドブラスト、洗浄、ヘアライン、レーザーマーキング、検査設備を備えています。`,
  summaryTitle: '設備・生産概要',
  summaryItems: [
    {
      label: '主力CNC設備',
      value: `${machiningFacts.equipment.confirmedCncMillingEquipmentCount}台`,
      description:
        '850型CNCと650型ドリリング・タッピング設備で構成しています。',
    },
    {
      label: '生産体制',
      value: 'CNC 2交代制',
      description: `約${machiningFacts.company.employeeCount}名で、試作、小ロット、量産計画に対応します。`,
    },
    {
      label: '主要工程',
      value: 'フライス / 穴・ねじ / 研削',
      description: '多面、穴位置、ねじ、合わせ面、精密治具部品に対応します。',
    },
    {
      label: '検査対応',
      value: '画像 / 高さ / 粗さ',
      description:
        'ノギス、マイクロメータ、ねじゲージ、ピンゲージ、ブロックゲージも使用します。',
    },
  ],
  categoriesTitle: '主要設備一覧',
  categoriesIntro:
    '以下は、提供資料のうち数量が明確で矛盾のない設備です。メーカー、完全な型式、ストローク、主軸仕様、実機写真は確認後に追加します。',
  parameterTitle: '設備・生産構成',
  parameters: [
    `850型CNC加工設備 ${machiningFacts.equipment.cnc850Count}台`,
    `650型ドリリング・タッピング設備 ${machiningFacts.equipment.drillTap650Count}台`,
    `汎用フライス ${machiningFacts.equipment.conventionalMillingCount}台`,
    `研削設備 ${machiningFacts.equipment.grindingCount}台`,
    `6140型汎用旋盤 ${machiningFacts.equipment.conventionalLathe6140Count}台`,
    'CNC生産は2交代制',
    `フライス加工サイズは約${machiningFacts.capabilities.millingReferenceMillimeters} mmまでを目安に評価`,
    '3軸・4軸加工を検討可能',
  ],
  inspectionTitle: '検査設備・品質対応',
  inspectionIntro:
    '寸法、穴位置、幾何関係、表面粗さ、硬さ、ねじなどを検査できます。検査方法と提出書類は図面・案件ごとに確認します。',
  inspectionItems: [
    `画像測定器 ${machiningFacts.equipment.visionMeasuringCount}台：輪郭、穴位置、拡大観察に使用`,
    '高さ測定器、高さゲージ、定盤用測定工具：高さ、平面、位置の確認に使用',
    '表面粗さ計、硬度計：表面状態と材料硬さの確認に使用',
    'ミツトヨ製ノギス・マイクロメータ、ねじ・ピン・プラグ・ブロックゲージなど',
  ],
  photoTitle: '設備・現場情報',
  photoIntro:
    '実際の設備カテゴリに基づいて構成しています。公開可能な現場写真は、ページ構成を変えずに差し替えできます。',
  photoItems: [
    {
      title: '850型CNC加工設備',
      description: `${machiningFacts.equipment.cnc850Count}台。精密フライス、多面、複雑形状を加工します。`,
    },
    {
      title: '650型ドリリング・タッピング設備',
      description: `${machiningFacts.equipment.drillTap650Count}台。穴位置、ねじ、ロット部品を加工します。`,
    },
    {
      title: 'フライス・研削設備',
      description: `汎用フライス${machiningFacts.equipment.conventionalMillingCount}台、研削設備${machiningFacts.equipment.grindingCount}台。`,
    },
    {
      title: '画像・高さ測定',
      description: `画像測定器${machiningFacts.equipment.visionMeasuringCount}台、高さ測定器、各種精密測定工具。`,
    },
    {
      title: '補助加工設備',
      description:
        '穴あけ、レーザーマーキング、サンドブラスト、超音波洗浄、ヘアライン設備。',
    },
    {
      title: '生産現場',
      description: `約${machiningFacts.company.workshopAreaSquareMeters}平方メートル。CNCは2交代制で稼働します。`,
    },
  ],
  confirmTitle: '設備情報について',
  confirmItems: [
    '公開数量は、明確で矛盾のない提供データを使用しています',
    'メーカー、完全な型式、ストローク、主軸仕様は設備ごとの確認が必要です',
    '加工可否は図面、工程、治具の検討により決定します',
    '重要寸法と案件要求に応じて検査工具を選定します',
    '写真公開前に図面や機密情報の写り込みを確認します',
  ],
  ctaTitle: '設備構成は図面検討を経て加工方案になります',
  ctaText:
    '図面をもとに、設備適合性、治具、工程順序、検査項目、納入計画を検討します。',
  equipmentPreview: [
    {
      category: 'CNC加工設備',
      name: '850型CNC加工設備',
      quantity: `${machiningFacts.equipment.cnc850Count}台`,
      purpose:
        '精密フライス、多面、ポケット、穴位置、治具部品の加工に使用します。',
    },
    {
      category: 'ドリリング・タッピング設備',
      name: '650型ドリリング・タッピング設備',
      quantity: `${machiningFacts.equipment.drillTap650Count}台`,
      purpose: '穴あけ、タップ、ロット品の効率的な加工に使用します。',
    },
    {
      category: '汎用加工設備',
      name: 'フライス・研削設備',
      quantity: '9台',
      purpose: '汎用フライス、平面、合わせ面、表面品質の仕上げに使用します。',
    },
    {
      category: '補助加工設備',
      name: '穴あけ、刻印、ブラスト、洗浄、ヘアライン',
      quantity: '各1台',
      purpose: '表示、表面準備、洗浄、外観仕上げを支援します。',
    },
    {
      category: '検査設備',
      name: '画像・高さ測定設備',
      quantity: '複数種類',
      purpose: '輪郭、穴位置、高さ、平面、位置を検査します。',
    },
    {
      category: '精密測定工具',
      name: 'ノギス、マイクロメータ、各種ゲージ',
      quantity: '複数セット',
      purpose: '一般寸法、ねじ、穴径、はめあいを検査します。',
    },
  ],
};
