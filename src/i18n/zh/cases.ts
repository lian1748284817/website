export const cases = {
  eyebrow: '案例展示',
  title: '通过匿名化案例展示精密夹具与摄像头零件加工经验',
  intro:
    '以下案例根据甲方提供的真实项目资料进行行业化、匿名化整理，不展示客户名称、原始图纸和敏感尺寸。重点说明材料、批量、加工难点和质量关注点。',
  guideTitle: '案例信息如何公开',
  guideIntro:
    '案例采用通用零件名称，并对客户、项目和敏感参数进行脱敏，让访客理解加工经验，同时保护客户资料。',
  guideItems: [
    {
      label: '行业场景',
      title: '影像、消费电子与精密装配',
      description: '用行业和用途说明经验范围，不出现客户或项目名称。',
    },
    {
      label: '材料信息',
      title: 'SUS420、SUS304 与不锈钢',
      description: '仅公开已提供的通用材料信息，存在疑问的牌号按大类表达。',
    },
    {
      label: '生产特点',
      title: '从数百件到万件级批量',
      description: '说明批量经验，不公开订单编号、价格和客户标准。',
    },
    {
      label: '质量关注',
      title: '毛刺、圆角、平面与平行关系',
      description: '保留可理解的加工重点，删除未经再次确认的极限数值。',
    },
  ],
  exampleTitle: '案例详情',
  exampleBadge: '真实项目脱敏整理',
  exampleCase: {
    title: '消费电子摄像头精密夹具',
    industryLabel: '行业',
    industry: '消费电子 / 影像设备',
    materialLabel: '材料',
    material: '不锈钢',
    processLabel: '工艺',
    process: '精密 CNC 加工',
    quantityLabel: '批量',
    quantity: '万件级',
    descriptionTitle: '项目概况',
    description:
      '该类夹具用于消费电子摄像头生产与装配场景，需要在重复批量中保持工作面、孔位和接触区域的一致性。',
    challengeTitle: '加工难点',
    challenge:
      '零件对微小毛刺和边缘完整性较敏感，需要合理安排刀具、加工顺序、去毛刺和清洁工序。',
    qualityTitle: '质检重点',
    quality:
      '首件确认后，在生产过程中检查关键接触面、孔位和边缘状态，并通过放大检查关注微小毛刺。',
  },
  cardsTitle: '代表性案例',
  cardsIntro:
    '当前先展示三项已完成脱敏的文字案例。获得可公开的零件照片后，可直接替换当前配图。',
  confirmTitle: '案例公开原则',
  confirmItems: [
    '不公开客户名称与项目名称',
    '不展示原始图纸、编号和敏感尺寸',
    '材料存在疑问时使用通用类别表述',
    '极限精度与全检要求不作为通用承诺',
    '零件照片公开前检查标识和专有结构',
  ],
  ctaTitle: '有类似零件？发送图纸进行工艺评估',
  ctaText:
    '案例用于说明加工经验，具体材料、结构、公差、批量和检验方式仍需根据您的图纸单独确认。',
  casePreview: [
    {
      title: '摄像头用 SUS420 精密零件',
      industry: '影像设备',
      material: 'SUS420',
      process: 'CNC 加工 + 磨削',
      feature: '万件级生产经验，重点关注细小圆角、边缘完整性和批量一致性。',
    },
    {
      title: '消费电子摄像头精密夹具',
      industry: '消费电子',
      material: '不锈钢',
      process: '精密 CNC 加工',
      feature: '万件级生产经验，重点控制微小毛刺、工作面和放大检查结果。',
    },
    {
      title: 'SUS304 非磁性精密夹具',
      industry: '精密装配',
      material: 'SUS304',
      process: 'CNC 加工 + 精密磨削',
      feature: '数百件级生产经验，重点控制平面、平行关系和工作面稳定性。',
    },
  ],
};
