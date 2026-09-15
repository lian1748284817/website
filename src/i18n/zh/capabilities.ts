import { drawingFormatLabel, machiningFacts } from '@data/machiningFacts';

export const capabilities = {
  eyebrow: '加工能力',
  title: '从图纸评审到精密加工，覆盖样件与批量制造',
  intro: `力凡机电提供 CNC 铣削、三轴与四轴加工、磨削、钻孔攻牙及配套后处理。常规订单参考交期为 ${machiningFacts.capabilities.normalLeadTimeDays} 天，具体方案根据材料、结构、数量和质量要求评估。`,
  overviewTitle: '能力总览',
  overviewIntro: `公司支持来图加工与来样评估，最小订单量可从 ${machiningFacts.capabilities.minimumOrderQuantity} 件起，并可承接小批量试制和万件级批量订单。`,
  processTitle: '主要加工工艺',
  processNote: `铣削工件尺寸可参考 ${machiningFacts.capabilities.millingReferenceMillimeters} mm；稳定公差可参考 ${machiningFacts.capabilities.stableToleranceMillimeters} mm。最终能力需结合材料、结构、装夹、尺寸分布和检测方式确认。`,
  reviewTitle: '报价与图纸评审重点',
  reviewItems: [
    '材料牌号、订单数量、用途和期望交期',
    '关键尺寸、公差、形位要求、装配面和外观面',
    '表面处理、热处理、清洁、包装和标识要求',
    `图纸格式可使用 ${drawingFormatLabel}；其他格式可联系工程师确认`,
  ],
  materialTitle: '材料与后处理',
  materialIntro:
    '以下为资料中已确认的常做材料与可配套后处理。具体牌号、颜色、膜厚、硬度和外观标准应在报价前随图纸确认。',
  materialGroups: [
    {
      title: '铝合金',
      items: ['6061', '7075', '阳极氧化', '喷砂 / 拉丝'],
    },
    {
      title: '不锈钢',
      items: ['304', '316', '钝化', '抛光'],
    },
    {
      title: '配套后处理',
      items: ['电镀', '发黑 / 氧化', '热处理', '喷涂 / 粉末涂装'],
    },
    {
      title: '其它材料',
      items: ['SKD11', 'DC53', '45号钢', '440C 等'],
    },
  ],
  productionTitle: '生产方式与公开参数',
  productionModes: [
    {
      title: '样件与单件加工',
      description: `最小订单量可从 ${machiningFacts.capabilities.minimumOrderQuantity} 件起，适合结构验证、装配验证、维修替换和新产品试制。`,
    },
    {
      title: '小批量试制',
      description:
        '支持 50、100、1000 件等小批量评估，重点控制图纸版本、首件确认和过程一致性。',
    },
    {
      title: '批量生产',
      description:
        '可评估万件级批量订单，通过设备排产、首件确认、过程抽检和最终检验控制交付。',
    },
    {
      title: '精度与表面',
      description: `稳定公差可参考 ${machiningFacts.capabilities.stableToleranceMillimeters} mm；CNC 表面粗糙度可参考 Ra ${machiningFacts.capabilities.cncRoughnessRa}，磨削可评估 Ra ${machiningFacts.capabilities.grindingRoughnessRaRange}。`,
    },
  ],
  boundaryTitle: '能力说明',
  boundaryItems: [
    '公差与粗糙度需结合材料、结构和检测条件确认',
    '最大尺寸为评估参考，不代表所有方向均可达到',
    '后处理由工艺、颜色、膜厚和外观要求共同决定',
    '交期取决于材料、批量、工序与设备排产',
    '客户图纸、名称、尺寸和专有结构按保密要求处理',
  ],
  ctaTitle: '发送图纸后，我们可以给出更准确的加工判断',
  ctaText:
    '请提供材料、数量、图纸、表面处理和期望交期。项目工程师会评估加工工艺、设备匹配、检测重点与交付计划。',
  capabilities: [
    {
      title: 'CNC 铣削',
      description: '用于板类、壳体、支架、夹具、型腔和多孔零件。',
    },
    {
      title: '三轴 / 四轴加工',
      description: '用于多面、斜孔、曲面和复杂结构零件。',
    },
    {
      title: '精密磨削',
      description: '用于平面、配合面及表面质量要求较高的零件。',
    },
    {
      title: '钻孔 / 攻牙',
      description: '用于孔系、螺纹和批量零件的高效加工。',
    },
    {
      title: '来图 / 来样加工',
      description: '根据客户图纸或样品评估材料、结构、工艺和检测。',
    },
    {
      title: '样件到批量生产',
      description: '覆盖单件、小批量试制和万件级批量订单评估。',
    },
  ],
  capabilityCards: [
    {
      title: 'CNC 铣削',
      description: `配置 850 型 CNC 加工设备，铣削工件尺寸可参考 ${machiningFacts.capabilities.millingReferenceMillimeters} mm，适用于多面、型腔、孔系和夹具类零件。`,
    },
    {
      title: '三轴与四轴加工',
      description:
        '支持三轴和四轴工艺评估，通过合理装夹减少多次定位造成的累积误差。',
    },
    {
      title: '精密磨削',
      description: `配置 ${machiningFacts.equipment.grindingCount} 台磨削设备，磨削表面粗糙度可评估 Ra ${machiningFacts.capabilities.grindingRoughnessRaRange}。`,
    },
    {
      title: '钻孔与攻牙',
      description: `配置 ${machiningFacts.equipment.drillTap650Count} 台 650 型钻攻设备，用于孔系、螺纹及批量零件加工。`,
    },
    {
      title: '表面处理',
      description:
        '配置喷砂、拉丝、超声波清洗和激光打标设备，并可配套多种表面处理。',
    },
    {
      title: '柔性生产',
      description:
        '支持单件样品、小批量试制和批量生产，以图纸版本和首件确认为生产起点。',
    },
  ],
};
