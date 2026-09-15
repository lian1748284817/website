import { machiningFacts } from '@data/machiningFacts';

const drawingFormatLabel =
  machiningFacts.capabilities.drawingFormats.join('、');

export const capabilities = {
  eyebrow: '加工能力',
  title: '図面検討から精密加工まで、試作・量産に対応',
  intro: `CNCフライス、3軸・4軸加工、研削、穴あけ・タップ、各種表面処理に対応します。通常納期は${machiningFacts.capabilities.normalLeadTimeDays}日を目安とし、材料、形状、数量、品質要求に基づいて個別に検討します。`,
  overviewTitle: '対応能力',
  overviewIntro: `図面支給加工と現物サンプルからの検討に対応します。最小${machiningFacts.capabilities.minimumOrderQuantity}個から、小ロット試作、1万個以上の量産案件まで個別に評価します。`,
  processTitle: '主な加工工程',
  processNote: `フライス加工サイズは${machiningFacts.capabilities.millingReferenceMillimeters} mmまで、安定公差は${machiningFacts.capabilities.stableToleranceMillimeters} mmを参考値として検討します。最終的な対応可否は材料、形状、治具、寸法配置、検査方法により決定します。`,
  reviewTitle: '見積・図面検討項目',
  reviewItems: [
    '材料規格、数量、用途、希望納期',
    '重要寸法、公差、幾何公差、合わせ面、外観面',
    '表面処理、熱処理、洗浄、梱包、表示要件',
    `図面形式は${drawingFormatLabel}に対応。その他形式は技術担当へご確認ください`,
  ],
  materialTitle: '材料・表面処理',
  materialIntro:
    '提供資料で確認できた常用材料と手配可能な後処理です。材質、色、膜厚、硬度、外観基準は図面とともに確認します。',
  materialGroups: [
    {
      title: 'アルミニウム',
      items: ['6061', '7075', 'アルマイト', 'サンドブラスト / ヘアライン'],
    },
    {
      title: 'ステンレス',
      items: ['304', '316', '不動態化', '研磨'],
    },
    {
      title: '手配可能な後処理',
      items: ['めっき', '黒染め / 酸化処理', '熱処理', '塗装 / 粉体塗装'],
    },
    {
      title: 'その他材料',
      items: ['SKD11', 'DC53', '45号鋼', '440C など'],
    },
  ],
  productionTitle: '生産形態・公開仕様',
  productionModes: [
    {
      title: '単品・試作加工',
      description: `最小${machiningFacts.capabilities.minimumOrderQuantity}個から、形状確認、組立確認、補修部品、新製品試作に対応します。`,
    },
    {
      title: '小ロット生産',
      description:
        '50、100、1,000個などを対象に、図面版数、初品承認、工程内の安定性を管理します。',
    },
    {
      title: '量産',
      description:
        '1万個以上の案件も、設備計画、初品確認、工程内抜取、最終検査に基づき検討します。',
    },
    {
      title: '公差・表面粗さ',
      description: `安定公差は${machiningFacts.capabilities.stableToleranceMillimeters} mm、CNC面粗さはRa ${machiningFacts.capabilities.cncRoughnessRa}、研削はRa ${machiningFacts.capabilities.grindingRoughnessRaRange}を参考値として評価します。`,
    },
  ],
  boundaryTitle: '加工能力に関する注記',
  boundaryItems: [
    '公差と粗さは材料、形状、検査条件により決まります',
    '最大サイズは評価目安であり、全軸方向を保証するものではありません',
    '表面処理は工程、色、膜厚、外観基準により決まります',
    '納期は材料、数量、工程、設備計画により変わります',
    'お客様名、図面、寸法、専有構造は機密情報として管理します',
  ],
  ctaTitle: '図面があれば、より正確な加工可否を判断できます',
  ctaText:
    '材料、数量、図面、表面処理、希望納期をご提示ください。加工工程、設備適合性、検査項目、納入計画を検討します。',
  capabilities: [
    {
      title: 'CNCフライス加工',
      description:
        'プレート、筐体、ブラケット、治具、ポケット、多穴部品に対応します。',
    },
    {
      title: '3軸 / 4軸加工',
      description: '多面、斜め穴、曲面、複雑形状に対応します。',
    },
    {
      title: '精密研削',
      description: '平面、合わせ面、表面品質が要求される部品に対応します。',
    },
    {
      title: '穴あけ / タップ',
      description: '穴位置、ねじ、ロット部品を効率的に加工します。',
    },
    {
      title: '図面支給 / 現物加工',
      description: '図面またはサンプルから材料、形状、工程、検査を検討します。',
    },
    {
      title: '試作から量産まで',
      description: '単品、小ロット試作、1万個以上の量産案件を検討します。',
    },
  ],
  capabilityCards: [
    {
      title: 'CNCフライス加工',
      description: `850型CNC設備を使用し、${machiningFacts.capabilities.millingReferenceMillimeters} mmまでの加工サイズを目安に、多面、ポケット、穴位置、治具部品を検討します。`,
    },
    {
      title: '3軸・4軸加工',
      description:
        '3軸・4軸の工程設計により、複雑部品の再位置決めによる累積誤差を抑えます。',
    },
    {
      title: '精密研削',
      description: `${machiningFacts.equipment.grindingCount}台の研削設備を配置し、Ra ${machiningFacts.capabilities.grindingRoughnessRaRange}を目安に表面品質を検討します。`,
    },
    {
      title: '穴あけ・タップ加工',
      description: `${machiningFacts.equipment.drillTap650Count}台の650型設備により、穴、ねじ、ロット部品を効率的に加工します。`,
    },
    {
      title: '表面処理',
      description:
        'サンドブラスト、ヘアライン、超音波洗浄、レーザーマーキングと各種表面処理手配に対応します。',
    },
    {
      title: '柔軟な生産体制',
      description:
        '単品試作、小ロット、量産のいずれも、図面版数管理と初品承認から開始します。',
    },
  ],
};
