import { machiningFacts } from '@data/machiningFacts';

export const home = {
  heroTitle: '精密CNC加工とカスタム金属部品のOEM製造',
  heroSubtitle:
    '図面検討、精密加工、表面処理、品質検査まで一貫して対応し、自動化、ドローン、映像、ロボット、医療、自動車などの分野のFortune Global 500企業へ、安定かつ効率的な精密部品加工サービスを提供します。',
  capabilitiesTitle: '加工能力',
  equipmentTitle: '設備・生産体制',
  casesTitle: '代表的な加工実績',
  qualityTitle: '明確で実行可能な品質管理工程',
  contactTitle: '図面・材料・数量を送付して加工可否を確認',
  advantages: [
    `850型CNCと650型ドリリング・タッピング設備を合計${machiningFacts.equipment.confirmedCncMillingEquipmentCount}台保有`,
    '3軸・4軸、研削、穴あけ、タップ加工に対応',
    '図面確認、初品検査、工程内抜取、最終検査',
    `約${machiningFacts.company.employeeCount}名の体制で、試作から量産まで対応`,
  ],
  capabilityCards: [
    {
      title: 'CNCフライス加工',
      description:
        'プレート、筐体、ブラケット、治具、複雑形状に対応し、800×500 mmまでの加工サイズを図面に基づき検討します。',
    },
    {
      title: '3軸・4軸加工',
      description:
        '多面、穴位置、曲面、複雑形状を加工し、再段取りによる誤差の低減を図ります。',
    },
    {
      title: '精密研削',
      description:
        '平面、合わせ面、表面品質が要求される部品の仕上げ加工に対応します。',
    },
    {
      title: '穴あけ・タップ加工',
      description:
        '650型設備により、穴加工、ねじ加工、ロット品を安定して生産します。',
    },
    {
      title: '材料・表面処理',
      description:
        '6061・7075アルミ、304・316ステンレスを中心に、各種表面処理を手配できます。',
    },
    {
      title: '試作から量産まで',
      description: `${machiningFacts.capabilities.minimumOrderQuantity}個から対応し、小ロット試作や1万個以上の量産案件も個別に検討します。`,
    },
  ],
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
      purpose: '穴あけ、タップ、ロット品の効率的で安定した加工に使用します。',
    },
    {
      category: '検査設備・測定工具',
      name: '画像測定器、高さ測定器、精密測定工具',
      quantity: '複数種類',
      purpose: '寸法、位置、表面粗さ、硬さ、ねじなどの検査に使用します。',
    },
  ],
  casePreview: [
    {
      title: 'カメラ向けSUS420精密部品',
      industry: '映像機器',
      material: 'SUS420',
      process: 'CNC加工 + 研削',
      feature: '微小R、エッジ品質、量産での安定性を重視します。',
    },
    {
      title: '民生カメラ用精密治具',
      industry: '電子機器',
      material: 'ステンレス',
      process: '精密CNC加工',
      feature: '微細バリ、接触面、拡大検査結果を重点管理します。',
    },
    {
      title: 'SUS304非磁性精密治具',
      industry: '精密組立',
      material: 'SUS304',
      process: 'CNC加工 + 精密研削',
      feature: '平行度、平面度、作業面の安定性を重点管理します。',
    },
  ],
  qualityWorkflow: [
    {
      step: '01',
      title: '図面確認',
      description: '図面版数、材料、数量、重要寸法、表面処理を確認します。',
    },
    {
      step: '02',
      title: '初品検査',
      description: '重要寸法と外観を確認し、承認後に継続生産します。',
    },
    {
      step: '03',
      title: '工程内抜取検査',
      description: '寸法変化、工具状態、バリ、傷を生産中に確認します。',
    },
    {
      step: '04',
      title: '最終検査',
      description: '出荷前に寸法、外観、数量、梱包を確認します。',
    },
  ],
};
